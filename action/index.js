#!/usr/bin/env node
'use strict';

/**
 * autocat-scan-action — free Solana token safety check for CI.
 *
 * Finds Solana mint addresses in a pull request / push (diff, PR text, commit
 * messages), or in an explicit list, scans each one with DexScreener + RugCheck
 * (free, public, key-less APIs) and writes a markdown report to the GitHub job
 * summary. Zero dependencies, no wallet, read-only.
 *
 *   index.js                       run as a GitHub Action (INPUT_* env vars)
 *   node index.js BONK <mint>      run locally; the report goes to stdout
 *
 * https://autocatsol.com/ai.html
 */

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const VERSION = '1.0.0';
const SITE = 'https://autocatsol.com';
const TOOL_URL = `${SITE}/ai.html`;
const USER_AGENT = `autocat-scan-action/${VERSION} (+${TOOL_URL})`;

const ENDPOINTS = {
  dexToken: 'https://api.dexscreener.com/latest/dex/tokens/',
  rugReport: 'https://api.rugcheck.xyz/v1/tokens/',
  githubApi: 'https://api.github.com',
};

const DEFAULT_RPC = 'https://api.mainnet-beta.solana.com';
const TOKEN_PROGRAMS = new Set([
  'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA', // SPL Token
  'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb', // Token-2022
]);

const DEFAULT_MAX_TOKENS = 5;
const MAX_TOKENS_CEILING = 25;
const CONCURRENCY = 3;
const DIFF_CHAR_LIMIT = 4 * 1024 * 1024;

// ---------------------------------------------------------------- extraction

const B58 = '1-9A-HJ-NP-Za-km-z';
const MINT_RE = new RegExp(`(?<![${B58}])[${B58}]{32,44}(?![${B58}])`, 'g');
const MINT_EXACT_RE = new RegExp(`^[${B58}]{32,44}$`);

// Addresses that pass the base58 length test but are programs, sysvars or
// precompiles — never a tradable mint. Skipping them keeps the report honest
// and saves the two API calls.
const KNOWN_PROGRAMS = new Set([
  '11111111111111111111111111111111', // System Program
  'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA', // SPL Token
  'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb', // Token-2022
  'ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL', // Associated Token Account
  'ComputeBudget111111111111111111111111111111',
  'BPFLoaderUpgradeab1e11111111111111111111111',
  'BPFLoader2111111111111111111111111111111111',
  'metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s', // Metaplex Token Metadata
  'Stake11111111111111111111111111111111111111',
  'Config1111111111111111111111111111111111111',
  'Feature111111111111111111111111111111111111',
  'SysvarRent111111111111111111111111111111111',
  'SysvarC1ock11111111111111111111111111111111',
  'Ed25519SigVerify111111111111111111111111111',
  'KeccakSecp256k11111111111111111111111111111',
  'Secp256k1Program1111111111111111111111111111',
]);

/**
 * Pull every mint-looking base58 string out of free text.
 * @returns {Map<string, {mint: string, where: string[]}>}
 */
function scanText(map, text, label) {
  if (!text) return map;
  for (const match of String(text).matchAll(MINT_RE)) {
    addCandidate(map, match[0], label);
  }
  return map;
}

/** Scan only the added lines of a diff, remembering which file each came from. */
function scanDiff(map, diff, label) {
  if (!diff) return map;
  let file = null;
  for (const raw of String(diff).slice(0, DIFF_CHAR_LIMIT).split(/\r?\n/)) {
    if (raw.startsWith('+++ ')) {
      const target = raw.slice(4).trim();
      file = target === '/dev/null' ? null : target.replace(/^b\//, '');
      continue;
    }
    if (raw.startsWith('--- ') || raw.startsWith('diff --git ') || raw.startsWith('index ')) continue;
    if (!raw.startsWith('+')) continue;
    const content = raw.slice(1);
    const where = file ? `${label}:${file}` : label;
    for (const match of content.matchAll(MINT_RE)) addCandidate(map, match[0], where);
  }
  return map;
}

function addCandidate(map, mint, where) {
  if (KNOWN_PROGRAMS.has(mint)) return;
  const entry = map.get(mint) || { mint, where: [] };
  if (where && !entry.where.includes(where) && entry.where.length < 4) entry.where.push(where);
  map.set(mint, entry);
}

/** Split the `tokens` input into exact mint addresses, keeping bad values aside. */
function parseMintList(value) {
  const accepted = [];
  const rejected = [];
  for (const raw of String(value || '').split(/[\s,;]+/)) {
    const token = raw.trim().replace(/^[`"']+|[`"']+$/g, '');
    if (!token) continue;
    if (MINT_EXACT_RE.test(token)) {
      if (!accepted.includes(token) && !KNOWN_PROGRAMS.has(token)) accepted.push(token);
    } else {
      rejected.push(token);
    }
  }
  return { accepted, rejected };
}

/**
 * @param {Array<{label: string, text: string, kind: 'text'|'diff'|'list'}>} sources
 */
function collectCandidates(sources) {
  const map = new Map();
  const rejected = [];
  for (const source of sources) {
    if (!source || !source.text) continue;
    if (source.kind === 'list') {
      const { accepted, rejected: bad } = parseMintList(source.text);
      for (const mint of accepted) addCandidate(map, mint, source.label);
      for (const value of bad) rejected.push({ value, where: source.label });
    } else if (source.kind === 'diff') {
      scanDiff(map, source.text, source.label);
    } else {
      scanText(map, source.text, source.label);
    }
  }
  return { list: [...map.values()], rejected };
}

// -------------------------------------------------------------------- http

class HttpError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(url, { timeout = 12000, retries = 1, headers = {}, as = 'json' } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: { accept: as === 'json' ? 'application/json' : '*/*', 'user-agent': USER_AGENT, ...headers },
      });
      if (!response.ok) throw new HttpError(`HTTP ${response.status} for ${url}`, response.status);
      return as === 'json' ? await response.json() : await response.text();
    } catch (error) {
      lastError = error;
      const retryable =
        error.name === 'AbortError' ||
        error.status === 429 ||
        (error.status >= 500 && error.status < 600);
      if (!retryable || attempt === retries || error.status === 400 || error.status === 404) {
        throw normalise(error, url, timeout);
      }
      await sleep(500 + attempt * 400);
    } finally {
      clearTimeout(timer);
    }
  }
  throw normalise(lastError, url, timeout);
}

function normalise(error, url, timeout = 12000) {
  if (error instanceof HttpError) return error;
  if (error.name === 'AbortError') return new HttpError(`Timed out after ${Math.round(timeout / 1000)}s: ${url}`, null);
  return new HttpError(`${error.message} (${url})`, null);
}

const getJson = (url, options) => request(url, { ...options, as: 'json' });
const getText = (url, options) => request(url, { ...options, as: 'text' });

async function postJson(url, body, { timeout = 8000, retries = 1 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const response = await fetch(url, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'content-type': 'application/json', accept: 'application/json', 'user-agent': USER_AGENT },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new HttpError(`HTTP ${response.status} for ${url}`, response.status);
      return await response.json();
    } catch (error) {
      lastError = error;
      const retryable = error.name === 'AbortError' || error.status === 429 || (error.status >= 500 && error.status < 600);
      if (!retryable || attempt === retries) throw normalise(error, url, timeout);
      await sleep(400 + attempt * 300);
    } finally {
      clearTimeout(timer);
    }
  }
  throw normalise(lastError, url, timeout);
}

const dexTokenPairs = (mint, options) => getJson(ENDPOINTS.dexToken + encodeURIComponent(mint), options);
const rugReport = (mint, options) => getJson(ENDPOINTS.rugReport + encodeURIComponent(mint) + '/report', options);

function isNotFoundError(error) {
  if (!error) return false;
  if (error.status === 400 || error.status === 404) return true;
  // Errors that crossed a boundary (or a stub) may only carry the message.
  return /not\s*found/i.test(String(error.message)) || /\bHTTP 40[04]\b/.test(String(error.message));
}

// ------------------------------------------------------------ mint account

const B58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

/** Base58 encode 32 bytes — used to print the authority address. */
function base58Encode(bytes) {
  let value = 0n;
  for (const byte of bytes) value = value * 256n + BigInt(byte);
  let out = '';
  while (value > 0n) {
    out = B58_ALPHABET[Number(value % 58n)] + out;
    value /= 58n;
  }
  for (const byte of bytes) {
    if (byte !== 0) break;
    out = '1' + out;
  }
  return out;
}

/**
 * Decode an SPL mint account (82 bytes, Token-2022 shares the same head).
 * layout: mintAuthorityOption u32 · mintAuthority 32 · supply u64 · decimals u8 ·
 *         isInitialized u8 · freezeAuthorityOption u32 · freezeAuthority 32
 */
function parseMintAccount(base64) {
  const buffer = Buffer.from(String(base64 || ''), 'base64');
  if (buffer.length < 82) return null;
  const mintOption = buffer.readUInt32LE(0);
  const freezeOption = buffer.readUInt32LE(46);
  return {
    mintAuthority: mintOption === 1 ? base58Encode(buffer.subarray(4, 36)) : null,
    freezeAuthority: freezeOption === 1 ? base58Encode(buffer.subarray(50, 82)) : null,
    decimals: buffer.readUInt8(44),
  };
}

/** Read the mint account from Solana JSON-RPC. The chain is the authority on authorities. */
async function fetchMintAccount(mint, { timeout = 8000, rpcUrl = process.env.SOLANA_RPC_URL || DEFAULT_RPC } = {}) {
  const data = await postJson(
    rpcUrl,
    { jsonrpc: '2.0', id: 1, method: 'getAccountInfo', params: [mint, { encoding: 'base64' }] },
    { timeout },
  );
  if (data?.error) throw new HttpError(`RPC error: ${data.error.message || 'unknown'}`, null);
  const account = data?.result?.value;
  if (!account) return { exists: false };
  const parsed = parseMintAccount(Array.isArray(account.data) ? account.data[0] : account.data);
  if (!parsed) return { exists: true, owner: account.owner || null, notMint: true };
  return {
    exists: true,
    owner: account.owner || null,
    notMint: account.owner ? !TOKEN_PROGRAMS.has(account.owner) : false,
    ...parsed,
  };
}

// ------------------------------------------------------------- token model

const isNum = (value) => typeof value === 'number' && Number.isFinite(value);
const byLiquidity = (a, b) => (b.liquidity?.usd ?? 0) - (a.liquidity?.usd ?? 0);

// `null` means the authority is revoked, which is not the same as the field
// being absent — so `??` cannot be used to fall back here.
function authorityState(rug, key) {
  if (!rug || typeof rug !== 'object') return 'unknown';
  for (const source of [rug, rug.token]) {
    if (!source || typeof source !== 'object') continue;
    if (!Object.prototype.hasOwnProperty.call(source, key)) continue;
    const value = source[key];
    if (value === null || value === 'null') return 'revoked';
    if (value === undefined || value === '') return 'unknown';
    return 'active';
  }
  return 'unknown';
}

function riskLevel(score, rugged) {
  if (rugged) return 'high';
  if (!isNum(score)) return 'unknown';
  if (score >= 70) return 'high';
  if (score >= 30) return 'medium';
  return 'low';
}

/**
 * Merge DexScreener and RugCheck into the view model the report renders.
 * Same rules as the autocat-scan CLI: deepest pool wins the price, volume and
 * liquidity are summed across every Solana pair, LP lock is weighted by pool USD.
 */
function buildModel({ mint, dexPairs, rug, rpcAccount, dexError, rugError, rpcError, elapsedMs }) {
  const pairs = (Array.isArray(dexPairs) ? dexPairs : []).filter((pair) => pair?.chainId === 'solana');
  const seen = new Set();
  const basePairs = [];
  for (const pair of [...pairs].sort(byLiquidity)) {
    if (pair.baseToken?.address !== mint) continue;
    const key = pair.pairAddress || `${pair.dexId}:${pair.baseToken?.address}:${pair.quoteToken?.address}`;
    if (seen.has(key)) continue;
    seen.add(key);
    basePairs.push(pair);
  }

  const best = basePairs[0] || null;
  const liquidityUsd = basePairs.reduce((sum, pair) => sum + (pair.liquidity?.usd ?? 0), 0);
  const volume24h = basePairs.reduce((sum, pair) => sum + (pair.volume?.h24 ?? 0), 0);
  const dexes = [...new Set(basePairs.map((pair) => pair.dexId).filter(Boolean))];
  const marketCaps = basePairs.map((pair) => pair.marketCap).filter(isNum);

  const rugMeta = rug?.tokenMeta || {};
  const symbol = best?.baseToken?.symbol || rugMeta.symbol || null;
  const name = best?.baseToken?.name || rugMeta.name || null;

  let lpLockedPct = null;
  const markets = Array.isArray(rug?.markets) ? rug.markets : [];
  let poolUsd = 0;
  let lockedUsd = 0;
  for (const market of markets) {
    if (mint !== market?.mintA && mint !== market?.mintB) continue;
    const lp = market?.lp || {};
    const usd = (lp.baseUSD ?? 0) + (lp.quoteUSD ?? 0);
    if (!isNum(usd) || usd <= 0) continue;
    poolUsd += usd;
    lockedUsd += lp.lpLockedUSD ?? 0;
  }
  if (poolUsd > 0) lpLockedPct = (lockedUsd / poolUsd) * 100;
  else if (isNum(rug?.lpLockedPct)) lpLockedPct = rug.lpLockedPct;

  const topHolders = Array.isArray(rug?.topHolders) ? rug.topHolders : [];
  const risks = (Array.isArray(rug?.risks) ? [...rug.risks] : [])
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
    .slice(0, 4)
    .map((risk) => ({ name: risk.name || 'Risk', level: risk.level || 'warn', description: risk.description || '' }));

  const score = isNum(rug?.score_normalised) ? rug.score_normalised : isNum(rug?.score) ? rug.score : null;
  const rugged = rug?.rugged === true;

  const priced = basePairs.length > 0;
  const rugAnswered = Boolean(rug && typeof rug === 'object' && (rug.mint || rug.tokenMeta || isNum(rug.score)));
  const rugMissing = Boolean(rugError && isNotFoundError(rugError));

  // The mint account is the source of truth for the authorities; RugCheck is the
  // fallback when the RPC is rate-limited (it is a public endpoint).
  const rpcKnown = Boolean(rpcAccount && rpcAccount.exists && !rpcAccount.notMint && 'mintAuthority' in rpcAccount);
  const mintAuthority = rpcKnown ? (rpcAccount.mintAuthority ? 'active' : 'revoked') : authorityState(rug, 'mintAuthority');
  const freezeAuthority = rpcKnown ? (rpcAccount.freezeAuthority ? 'active' : 'revoked') : authorityState(rug, 'freezeAuthority');

  const rpcSaysMissing = Boolean(rpcAccount && rpcAccount.exists === false);
  const rpcSaysNotMint = Boolean(rpcAccount && rpcAccount.notMint);
  const notFound = !priced && !rugAnswered && (rpcSaysMissing || rpcSaysNotMint || rugMissing || (!dexError && !rugError && !rpcError));
  const reason = rpcSaysNotMint
    ? 'the account exists on-chain but is not an SPL token mint'
    : rpcSaysMissing
      ? 'no account at this address on Solana'
      : 'no Solana market on DexScreener and no RugCheck report';

  return {
    mint,
    symbol,
    name,
    notFound,
    reason,
    priceUsd: isNum(Number(best?.priceUsd)) ? Number(best.priceUsd) : null,
    change24h: isNum(best?.priceChange?.h24) ? best.priceChange.h24 : null,
    marketCap: isNum(best?.marketCap) ? best.marketCap : marketCaps.length ? Math.max(...marketCaps) : null,
    liquidityUsd: priced && liquidityUsd > 0 ? liquidityUsd : null,
    volume24h: priced && volume24h > 0 ? volume24h : null,
    pairs: basePairs.length,
    dexes,
    bestPair: best ? { dexId: best.dexId || null, url: best.url || null } : null,
    holders: isNum(rug?.totalHolders) && rug.totalHolders > 0 ? rug.totalHolders : null,
    topHolderPct: isNum(topHolders[0]?.pct) ? topHolders[0].pct : null,
    lpLockedPct,
    mintAuthority,
    freezeAuthority,
    mintAuthorityAddress: rpcKnown ? rpcAccount.mintAuthority : null,
    freezeAuthorityAddress: rpcKnown ? rpcAccount.freezeAuthority : null,
    authoritySource: rpcKnown ? 'rpc' : rug ? 'rugcheck' : null,
    decimals: rpcKnown ? rpcAccount.decimals : null,
    riskScore: score,
    riskLevel: rugError && !rugAnswered ? 'unknown' : riskLevel(score, rugged),
    rugged,
    risks,
    tokenProgram:
      rug?.tokenProgram === 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb'
        ? 'Token-2022'
        : rug?.tokenProgram
          ? 'SPL Token'
          : null,
    dexError,
    rugError,
    rpcError,
    elapsedMs,
  };
}

/** Scan one mint. Never throws: a failed source becomes an error field. */async function scanMint(mint, { timeout = 12000 } = {}) {
  const started = Date.now();
  const [dexResult, rugResult, rpcResult] = await Promise.allSettled([
    dexTokenPairs(mint, { timeout: Math.min(timeout, 8000) }),
    rugReport(mint, { timeout }),
    fetchMintAccount(mint, { timeout: Math.min(timeout, 8000) }),
  ]);
  return buildModel({
    mint,
    dexPairs: dexResult.status === 'fulfilled' ? dexResult.value?.pairs : [],
    rug: rugResult.status === 'fulfilled' ? rugResult.value : null,
    rpcAccount: rpcResult.status === 'fulfilled' ? rpcResult.value : null,
    dexError: dexResult.status === 'rejected' ? readable(dexResult.reason) : null,
    rugError: rugResult.status === 'rejected' ? readable(rugResult.reason) : null,
    rpcError: rpcResult.status === 'rejected' ? readable(rpcResult.reason) : null,
    elapsedMs: Date.now() - started,
  });
}

function readable(error) {
  if (!error) return 'unknown error';
  return String(error.message || error).replace(/\s*\(https?:\/\/[^)]*\)/, '');
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next;
      next += 1;
      out[index] = await fn(items[index], index);
    }
  });
  await Promise.all(workers);
  return out;
}

// --------------------------------------------------------------- deciding

/**
 * @param {Array} results
 * @param {'false'|'true'|'strict'} mode
 * @param {Set<string>} [allowlist] mints that are known and accepted (stablecoins, wrapped SOL…):
 *   they are still scanned and reported, but never fail the job.
 * @returns {0|1}
 */
function decideExit(results, mode, allowlist = new Set()) {
  const value = String(mode ?? 'false').trim().toLowerCase();
  if (value === '' || value === 'false' || value === '0' || value === 'no' || value === 'off') return 0;
  const scanned = results.filter((result) => !result.notFound && !allowlist.has(result.mint));
  const active = scanned.filter((result) => result.mintAuthority === 'active');
  if (active.length) return 1;
  if ((value === 'strict' || value === 'true-strict') && scanned.some((result) => result.mintAuthority === 'unknown')) {
    return 1;
  }
  return 0;
}

// --------------------------------------------------------------- rendering

const nf = new Intl.NumberFormat('en-US');

function trimZeros(n) {
  if (!Number.isFinite(n)) return 'n/a';
  const fixed = Math.abs(n) >= 100 ? n.toFixed(1) : n.toFixed(2);
  return fixed.replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
}

function fmtUsd(value) {
  if (!isNum(value)) return '—';
  const absolute = Math.abs(value);
  if (absolute >= 1e9) return `$${trimZeros(value / 1e9)}B`;
  if (absolute >= 1e6) return `$${trimZeros(value / 1e6)}M`;
  if (absolute >= 1e3) return `$${trimZeros(value / 1e3)}K`;
  if (absolute >= 1) return `$${value.toFixed(2)}`;
  return `$${fmtPriceBody(value)}`;
}

function fmtPriceBody(value) {
  const absolute = Math.abs(value);
  if (absolute === 0) return '0';
  if (absolute >= 0.01) return value.toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
  const decimals = Math.min(12, Math.max(4, 2 - Math.floor(Math.log10(absolute))));
  return value.toFixed(decimals);
}

const fmtPrice = (value) => (isNum(value) ? `$${fmtPriceBody(value)}` : '—');
const fmtInt = (value) => (isNum(value) ? nf.format(Math.round(value)) : '—');
const fmtPct = (value) => (isNum(value) ? `${value > 0 ? '+' : ''}${value.toFixed(2)}%` : '—');

const shortMint = (mint) => `${mint.slice(0, 6)}…${mint.slice(-6)}`;

function tokenName(result) {
  const symbol = String(result.symbol || '').replace(/[|<>{}\[\]\r\n]/g, ' ').replace(/`/g, '').trim();
  return symbol || 'Unknown token';
}

function cleanLabel(value) {
  return String(value || '').replace(/[|<>{}\[\]\r\n]/g, ' ').replace(/`/g, '').trim();
}

function authorityCell(state) {
  if (state === 'revoked') return 'revoked ✓';
  if (state === 'active') return '**ACTIVE** ⚠';
  return 'unknown';
}

function riskCell(result) {
  if (!isNum(result.riskScore)) return '—';
  const score = Math.round(result.riskScore);
  const label = { low: 'LOW', medium: 'MEDIUM', high: 'HIGH', unknown: '—' }[result.riskLevel] || '—';
  return `**${score}**/100 · ${label}`;
}

function renderMarkdown(results, meta = {}) {
  const tokens = results.filter((result) => !result.notFound);
  const unknown = results.filter((result) => result.notFound);
  const elapsed = isNum(meta.elapsedMs) ? `${(meta.elapsedMs / 1000).toFixed(1)}s` : '—';
  const lines = [];

  if (!results.length) {
    lines.push('## 🐙 Solana token scan — no mint addresses found');
    lines.push('');
    lines.push('Nothing in this change looks like a Solana mint address, so there was nothing to scan.');
    lines.push('');
    if (meta.diffStatus) lines.push(`> ${meta.diffStatus}`);
    lines.push(footer(meta));
    return `${lines.join('\n')}\n`;
  }

  if (tokens.length) {
    lines.push(`## 🐙 Solana token scan — ${tokens.length} token${tokens.length === 1 ? '' : 's'} in ${elapsed}`);
  } else {
    lines.push(`## 🐙 Solana token scan — ${unknown.length} address${unknown.length === 1 ? '' : 'es'}, none of them a listed token`);
  }
  lines.push('');

  if (tokens.length) {
    lines.push('| Token | Price | Liquidity | Mint authority | Freeze authority | RugCheck risk |');
    lines.push('| --- | --- | --- | --- | --- | --- |');
    for (const result of tokens) {
      const change = isNum(result.change24h) ? `<br><sub>${fmtPct(result.change24h)} 24h</sub>` : '';
      lines.push(
        `| **${tokenName(result)}**<br>\`${shortMint(result.mint)}\` | ${fmtPrice(result.priceUsd)}${change} | ${fmtUsd(result.liquidityUsd)} | ${authorityCell(result.mintAuthority)} | ${authorityCell(result.freezeAuthority)} | ${riskCell(result)} |`,
      );
    }
    lines.push('');

    const findings = [];
    for (const result of tokens) {
      const who = `**${tokenName(result)}** (\`${shortMint(result.mint)}\`)`;
      const allowed = meta.allowlist instanceof Set ? meta.allowlist.has(result.mint) : false;
      if (result.mintAuthority === 'active' && !allowed) {
        findings.push(`🔴 **Active mint authority** — ${who} can still mint more supply at any time.`);
      }
      if (result.freezeAuthority === 'active' && !allowed) {
        findings.push(`🟠 **Active freeze authority** — ${who} can freeze holder accounts.`);
      }
      if (result.rugged) {
        findings.push(`🔴 **Flagged as rugged** by RugCheck — ${who}.`);
      } else if (result.riskLevel === 'high') {
        findings.push(`🔴 **High risk ${Math.round(result.riskScore)}/100** on RugCheck — ${who}.`);
      } else if (result.riskLevel === 'medium') {
        findings.push(`🟡 **Medium risk ${Math.round(result.riskScore)}/100** on RugCheck — ${who}.`);
      }
    }
    if (!findings.length) {
      findings.push('✅ No active mint authority, no active freeze authority and no high-risk flag on the scanned tokens.');
    }
    lines.push(...findings);
    if (meta.allowlist instanceof Set && meta.allowlist.size) {
      lines.push('');
      lines.push(`_Allow-listed, never fails the run: ${[...meta.allowlist].map((mint) => `\`${shortMint(mint)}\``).join(', ')}._`);
    }
    lines.push('');

    lines.push('<details>');
    lines.push('<summary>Per-token detail</summary>');
    lines.push('');
    for (const result of tokens) {
      lines.push(`#### ${tokenName(result)} — \`${result.mint}\``);
      lines.push('');
      if (result.name && String(result.name).toLowerCase() !== String(result.symbol || '').toLowerCase()) {
        lines.push(`*${cleanLabel(result.name)}*`);
        lines.push('');
      }
      lines.push(
        `- Market: ${fmtPrice(result.priceUsd)} (${fmtPct(result.change24h)} 24h) · market cap ${fmtUsd(result.marketCap)} · 24h volume ${fmtUsd(result.volume24h)} · liquidity ${fmtUsd(result.liquidityUsd)}${result.pairs ? ` in ${result.pairs} pair${result.pairs === 1 ? '' : 's'}${result.dexes.length ? ` (${result.dexes.slice(0, 3).join(', ')})` : ''}` : ''}`,
      );
      const authText = (state, address) =>
        state === 'active' && address ? `**active** (\`${address.slice(0, 6)}…\`)` : `**${state}**`;
      const source = result.authoritySource === 'rpc' ? ' · read from the mint account' : result.authoritySource === 'rugcheck' ? ' · from RugCheck' : '';
      lines.push(
        `- Safety: mint authority ${authText(result.mintAuthority, result.mintAuthorityAddress)} · freeze authority ${authText(result.freezeAuthority, result.freezeAuthorityAddress)} · LP locked ${isNum(result.lpLockedPct) ? `${result.lpLockedPct.toFixed(1)}%` : '—'} · top holder ${isNum(result.topHolderPct) ? `${result.topHolderPct.toFixed(2)}%` : '—'} · ${result.tokenProgram || 'SPL Token'}${source}`,
      );
      lines.push(`- Holders: ${fmtInt(result.holders)}`);
      if (result.risks.length) {
        lines.push(`- RugCheck flags: ${result.risks.map((risk) => `${risk.level === 'danger' ? '⛔' : '⚠'} ${risk.name}`).join(' · ')}`);
      }
      const where = result.where?.length ? result.where.join(', ') : 'tokens input';
      lines.push(`- Found in: ${where}`);
      lines.push(
        `- Links: [RugCheck](https://rugcheck.xyz/tokens/${result.mint}) · [DexScreener](${result.bestPair?.url || `https://dexscreener.com/solana/${result.mint}`}) · [AutoCat report](${TOOL_URL})`,
      );
      for (const [label, error] of [
        ['DexScreener', result.dexError],
        ['RugCheck', result.rugError],
        ['Solana RPC', result.rpcError],
      ]) {
        if (!error) continue;
        lines.push(`- ⚠ ${label} unavailable for this mint: ${error}`);
      }
      lines.push('');
    }
    lines.push('</details>');
    lines.push('');
  }

  if (unknown.length) {
    lines.push(`### Not a listed Solana token (${unknown.length})`);
    lines.push('');
    for (const result of unknown) {
      const where = result.where?.length ? ` Found in ${result.where.join(', ')}.` : '';
      const why = result.reason ? ` ${result.reason}.` : '';
      lines.push(`- \`${result.mint}\` —${why}${where}`);
    }
    lines.push('');
  }

  if (meta.omitted > 0) {
    lines.push(`> ${meta.omitted} more mint address${meta.omitted === 1 ? ' was' : 'es were'} found and skipped — raise \`max-tokens\` to scan them.`);
    lines.push('');
  }
  if (meta.rejected?.length) {
    const sample = meta.rejected.slice(0, 3).map((entry) => `\`${entry.value}\``).join(', ');
    lines.push(`> Skipped ${meta.rejected.length} value${meta.rejected.length === 1 ? '' : 's'} in the \`tokens\` input that ${meta.rejected.length === 1 ? 'is' : 'are'} not a mint address: ${sample}.`);
    lines.push('');
  }
  if (meta.diffStatus) {
    lines.push(`> ${meta.diffStatus}`);
    lines.push('');
  }

  lines.push(footer(meta));
  return `${lines.join('\n')}\n`;
}

function footer(meta = {}) {
  const failMode = String(meta.failMode ?? 'false').toLowerCase();
  const failNote = failMode === 'false' || failMode === '' ? '' : ` · fail-on-mint-authority: ${failMode}`;
  return `<sub>autocat-scan-action v${VERSION} · DexScreener + RugCheck + Solana RPC, free public data, no key, no wallet${failNote} · on-chain data, not financial advice · <a href="${TOOL_URL}">176 more free Solana tools</a></sub>`;
}

function renderConsole(results, meta = {}) {
  const lines = [];
  const tokens = results.filter((result) => !result.notFound);
  const elapsed = isNum(meta.elapsedMs) ? `${(meta.elapsedMs / 1000).toFixed(2)}s` : '—';
  lines.push(`autocat-scan ${results.length} address${results.length === 1 ? '' : 'es'} in ${elapsed}`);
  for (const result of tokens) {
    const risk = isNum(result.riskScore) ? `${Math.round(result.riskScore)}/100 ${String(result.riskLevel).toUpperCase()}` : 'risk n/a';
    const allowed = meta.allowlist instanceof Set && meta.allowlist.has(result.mint) ? ' · allow-listed' : '';
    lines.push(
      `  ${tokenName(result)}  ·  mint authority ${result.mintAuthority}  ·  freeze ${result.freezeAuthority}  ·  ${risk}${allowed}  ·  ${result.mint}`,
    );
  }
  for (const result of results.filter((entry) => entry.notFound)) {
    lines.push(`  (not a listed token) ${result.mint}`);
  }
  return lines.join('\n');
}

// ------------------------------------------------------------------ github

function getInput(name, env = process.env) {
  const upper = String(name).toUpperCase();
  for (const key of [`INPUT_${upper}`, `INPUT_${upper.replace(/[ -]/g, '_')}`]) {
    if (env[key] !== undefined) return String(env[key]).trim();
  }
  return '';
}

function getBoolInput(name, fallback, env = process.env) {
  const raw = getInput(name, env).toLowerCase();
  if (raw === '') return fallback;
  return raw === 'true' || raw === '1' || raw === 'yes' || raw === 'on';
}

function clampTokens(value) {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  if (!Number.isFinite(parsed) || parsed < 1) return DEFAULT_MAX_TOKENS;
  return Math.min(parsed, MAX_TOKENS_CEILING);
}

function setOutput(name, value, env = process.env, log = console.log) {
  const file = env.GITHUB_OUTPUT;
  const text = String(value ?? '');
  if (!file) {
    log(`[output] ${name}=${text}`);
    return;
  }
  if (text.includes('\n')) {
    const delimiter = `EOF_${Math.random().toString(36).slice(2)}`;
    fs.appendFileSync(file, `${name}<<${delimiter}\n${text}\n${delimiter}\n`);
  } else {
    fs.appendFileSync(file, `${name}=${text}\n`);
  }
}

function writeSummary(markdown, env = process.env) {
  const file = env.GITHUB_STEP_SUMMARY;
  if (!file) {
    process.stdout.write(`${markdown}\n`);
    return false;
  }
  fs.appendFileSync(file, `${markdown}\n`);
  return true;
}

function command(name, message, properties = '', log = console.log) {
  const safe = String(message).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
  log(`::${name}${properties ? ` ${properties}` : ''}::${safe}`);
}

function readEvent(env = process.env) {
  const eventPath = env.GITHUB_EVENT_PATH;
  if (!eventPath) return null;
  try {
    return JSON.parse(fs.readFileSync(eventPath, 'utf8'));
  } catch {
    return null;
  }
}

async function diffFromApi(event, env) {
  const repo = env.GITHUB_REPOSITORY;
  const token = env.GITHUB_TOKEN || env.GITHUB_API_TOKEN;
  if (!repo || !token || !event) return null;
  let url = null;
  let label = null;
  if (event.pull_request?.number) {
    url = `${ENDPOINTS.githubApi}/repos/${repo}/pulls/${event.pull_request.number}`;
    label = `PR #${event.pull_request.number} diff`;
  } else if (event.after && /^[0-9a-f]{40}$/i.test(event.after)) {
    url = `${ENDPOINTS.githubApi}/repos/${repo}/commits/${event.after}`;
    label = `commit ${event.after.slice(0, 7)} diff`;
  }
  if (!url) return null;
  try {
    const text = await getText(url, {
      timeout: 10000,
      retries: 0,
      headers: { accept: 'application/vnd.github.v3.diff', authorization: `Bearer ${token}` },
    });
    return text && text.trim() ? { label, text, kind: 'diff' } : null;
  } catch {
    return null;
  }
}

function diffFromGit(event, cwd = process.cwd()) {
  const attempts = [];
  const base = event?.pull_request?.base?.sha;
  const head = event?.pull_request?.head?.sha;
  if (base && head) attempts.push(['diff', '--no-color', '--unified=0', `${base}...${head}`]);
  if (event?.before && event?.after && !/^0+$/.test(event.before)) attempts.push(['diff', '--no-color', '--unified=0', event.before, event.after]);
  attempts.push(['diff', '--no-color', '--unified=0', 'HEAD^', 'HEAD']);
  attempts.push(['show', '--format=', '--no-color', '--unified=0', 'HEAD']);

  for (const args of attempts) {
    try {
      const text = execFileSync('git', args, {
        cwd,
        encoding: 'utf8',
        timeout: 15000,
        maxBuffer: 32 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      if (text && text.trim()) return { label: 'changes', text, kind: 'diff' };
    } catch {
      /* try the next form */
    }
  }
  return null;
}

function eventTextSources(event) {
  const sources = [];
  const pr = event?.pull_request;
  if (pr?.title) sources.push({ label: 'PR title', text: pr.title, kind: 'text' });
  if (pr?.body) sources.push({ label: 'PR body', text: pr.body, kind: 'text' });
  if (event?.head_commit?.message) sources.push({ label: 'commit message', text: event.head_commit.message, kind: 'text' });
  if (Array.isArray(event?.commits)) {
    for (const commit of event.commits.slice(0, 20)) {
      if (commit?.message) sources.push({ label: `commit ${String(commit.id || '').slice(0, 7)}`, text: commit.message, kind: 'text' });
    }
  }
  return sources;
}

function resolveDiffInput(value, cwd = process.cwd()) {
  if (!value) return null;
  if (value.length < 300) {
    const asPath = path.resolve(cwd, value);
    try {
      if (fs.existsSync(asPath) && fs.statSync(asPath).isFile()) {
        return { label: `diff:${path.basename(asPath)}`, text: fs.readFileSync(asPath, 'utf8'), kind: 'diff' };
      }
    } catch {
      /* fall through to inline text */
    }
  }
  return { label: 'diff input', text: value, kind: 'diff' };
}

// -------------------------------------------------------------------- main

async function main(env = process.env, options = {}) {
  const started = Date.now();
  const cwd = options.cwd || process.cwd();
  const log = options.log || console.log;
  const event = readEvent(env);

  const tokensInput = getInput('tokens', env);
  const diffInput = getInput('diff', env);
  const failMode = (getInput('fail-on-mint-authority', env) || 'false').toLowerCase();
  const allowlist = new Set(parseMintList(getInput('allowlist', env)).accepted);
  const maxTokens = clampTokens(getInput('max-tokens', env));
  const scanChanges = getBoolInput('scan-changes', true, env);

  const sources = [];
  if (tokensInput) sources.push({ label: 'tokens input', text: tokensInput, kind: 'list' });

  const diffSource = resolveDiffInput(diffInput, cwd);
  if (diffSource) sources.push(diffSource);

  let diffStatus = '';
  let changeSource = null;
  if (scanChanges) {
    sources.push(...eventTextSources(event));
    changeSource = (await diffFromApi(event, env)) || diffFromGit(event, cwd);
    if (changeSource) sources.push(changeSource);
    else if (event)
      diffStatus =
        'Could not read the diff of this run (no token permission and no local git history). The PR title, body and commit messages were scanned; pass `tokens` or `diff` to check more.';
  }

  const { list, rejected } = collectCandidates(sources);
  const capped = list.slice(0, maxTokens);
  const omitted = Math.max(0, list.length - capped.length);

  const scanned = capped.length
    ? await mapLimit(capped, CONCURRENCY, async (candidate) => {
        const result = await scanMint(candidate.mint);
        result.where = candidate.where;
        return result;
      })
    : [];

  const elapsedMs = Date.now() - started;
  const meta = {
    elapsedMs,
    omitted,
    rejected,
    diffStatus,
    failMode,
    allowlist,
    changeSource: changeSource ? changeSource.label : null,
  };

  if (diffStatus) log(`::notice title=No diff available::${diffStatus}`);
  for (const entry of rejected) log(`::warning title=Not a mint address::${entry.value} (from ${entry.where}) is not a base58 Solana mint address — skipped.`);

  for (const result of scanned) {
    if (result.notFound) {
      log(`::warning title=Unknown token::${result.mint} is not a listed Solana token (found in ${result.where.join(', ') || 'input'}).`);
      continue;
    }
    if (result.mintAuthority === 'active' && !allowlist.has(result.mint)) {
      log(
        `::warning title=Active mint authority::${tokenName(result)} (${result.mint}) still has an active mint authority — more supply can be minted at will.`,
      );
    }
    if (result.rugged || result.riskLevel === 'high') {
      log(
        `::warning title=High risk token::${tokenName(result)} (${result.mint}) scored ${isNum(result.riskScore) ? Math.round(result.riskScore) : 'n/a'}/100 on RugCheck${result.rugged ? ' and is flagged as rugged' : ''}.`,
      );
    }
    if (result.dexError && result.rugError) {
      log(`::warning title=Scan incomplete::${result.mint} could not be read from DexScreener or RugCheck (${result.dexError}).`);
    }
  }

  const markdown = renderMarkdown(scanned, meta);
  const wroteSummary = writeSummary(markdown, env);
  if (wroteSummary) {
    log(renderConsole(scanned, meta));
    log('report written to the job summary');
  }

  const mints = scanned.filter((result) => !result.notFound).map((result) => result.mint);
  const active = scanned.filter((result) => result.mintAuthority === 'active').map((result) => result.mint);
  const highRisk = scanned
    .filter((result) => !result.notFound && (result.rugged || result.riskLevel === 'high'))
    .map((result) => result.mint);
  setOutput('scanned', String(scanned.length), env, log);
  setOutput('mints', mints.join(','), env, log);
  setOutput('active-mint-authority', active.join(','), env, log);
  setOutput('high-risk', highRisk.join(','), env, log);

  const code = decideExit(scanned, failMode, allowlist);
  if (code !== 0) {
    const failing = scanned.filter(
      (result) =>
        !allowlist.has(result.mint) &&
        (result.mintAuthority === 'active' || (failMode === 'strict' && result.mintAuthority === 'unknown')),
    );
    const names = failing.map((result) => `${tokenName(result)} (${result.mint})`).join(', ');
    const why = failing.some((result) => result.mintAuthority === 'active')
      ? 'an active mint authority'
      : 'a mint authority that could not be read';
    command('error', `Solana token check failed: ${names} — ${why} (fail-on-mint-authority: ${failMode}).`, '', log);
    log(`fail-on-mint-authority: ${failMode} → failing the job`);
  }

  return { code, markdown, results: scanned, meta };
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  if (argv.includes('--help') || argv.includes('-h')) {
    process.stdout.write(
      [
        '',
        `  autocat-scan-action ${VERSION} — free Solana token safety check for CI`,
        '',
        '  node index.js <MINT> [<MINT> ...]      scan mint addresses and print the report',
        '  (no arguments)                         run as a GitHub Action, reading INPUT_* env vars',
        '',
        '  The report goes to $GITHUB_STEP_SUMMARY when set, otherwise to stdout.',
        `  Free public APIs, no key, no wallet. ${TOOL_URL}`,
        '',
      ].join('\n'),
    );
    process.exit(0);
  }
  const positional = argv.filter((arg) => !arg.startsWith('-'));
  if (positional.length && !process.env.INPUT_TOKENS) {
    process.env.INPUT_TOKENS = positional.join(',');
    // A local one-off scan should not silently pick up whatever git repo you run it in.
    if (process.env['INPUT_SCAN-CHANGES'] === undefined && process.env.INPUT_SCAN_CHANGES === undefined) {
      process.env['INPUT_SCAN-CHANGES'] = 'false';
    }
  }

  main()
    .then((result) => {
      process.exitCode = result.code;
    })
    .catch((error) => {
      command('error', `autocat-scan-action crashed: ${error?.stack || error}`);
      process.exitCode = 1;
    });
}

module.exports = {
  VERSION,
  main,
  scanMint,
  buildModel,
  decideExit,
  renderMarkdown,
  renderConsole,
  collectCandidates,
  parseMintList,
  scanDiff,
  scanText,
  parseMintAccount,
  base58Encode,
  fetchMintAccount,
  KNOWN_PROGRAMS,
};
