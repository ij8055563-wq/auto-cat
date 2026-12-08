// Merge the three sources into one view model, then draw it.

import { readFileSync } from 'node:fs';
import { c, fmtUsd, fmtPrice, fmtInt, fmtPct, isNum, row, rule, shorten } from './format.js';

// Read (not import) the JSON so the same file works on Node 18 and 20+.
const scanSlugs = JSON.parse(readFileSync(new URL('../data/scan-slugs.json', import.meta.url), 'utf8'));

const SITE = 'https://autocatsol.com';
const TERMINAL = `${SITE}/ai.html`;
const TOKEN_2022 = 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb';

const SOLANA = 'solana';

function pairKey(pair) {
  return pair.pairAddress || `${pair.dexId}:${pair.baseToken?.address}:${pair.quoteToken?.address}`;
}

/** Sort helper: deepest liquidity first. */
function byLiquidity(a, b) {
  return (b.liquidity?.usd ?? 0) - (a.liquidity?.usd ?? 0);
}

// A mint/freeze authority of `null` means revoked — that is different from the
// field being absent, so ?? cannot be used to fall back here.
function authorityState(rug, key) {
  if (!rug || typeof rug !== 'object') return 'unknown';
  const candidates = [rug, rug.token];
  for (const source of candidates) {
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

export function buildScan({ mint, symbol, name, source, jupiter, alternatives, dexPairs, rug, rugError, dexError, elapsedMs }) {
  const solanaPairs = (dexPairs || []).filter((p) => p?.chainId === SOLANA);
  const seen = new Set();
  const basePairs = [];
  for (const pair of solanaPairs.sort(byLiquidity)) {
    if (pair.baseToken?.address !== mint) continue;
    const key = pairKey(pair);
    if (seen.has(key)) continue;
    seen.add(key);
    basePairs.push(pair);
  }

  const best = basePairs[0] || null;
  const totalLiquidity = basePairs.reduce((sum, p) => sum + (p.liquidity?.usd ?? 0), 0);
  const totalVolume = basePairs.reduce((sum, p) => sum + (p.volume?.h24 ?? 0), 0);
  const dexes = [...new Set(basePairs.map((p) => p.dexId).filter(Boolean))];

  const marketCaps = basePairs.map((p) => p.marketCap).filter(isNum);
  const fdvs = basePairs.map((p) => p.fdv).filter(isNum);
  // The deepest pool's market cap is the most reliable; max() picks up
  // pools that report an inflated supply for wrapped/double-counted tokens.
  let marketCap = isNum(best?.marketCap) ? best.marketCap : marketCaps.length ? Math.max(...marketCaps) : null;
  let marketCapSource = marketCap ? 'dexscreener' : null;
  if (marketCap === null && isNum(jupiter?.mcap) && jupiter.mcap > 0) {
    marketCap = jupiter.mcap;
    marketCapSource = 'jupiter';
  }

  let price = isNum(Number(best?.priceUsd)) ? Number(best.priceUsd) : null;
  if (price === null && isNum(jupiter?.usdPrice)) price = jupiter.usdPrice;

  const rugMeta = rug?.tokenMeta || {};
  const displaySymbol = best?.baseToken?.symbol || rugMeta.symbol || symbol || mint.slice(0, 6);
  const displayName = best?.baseToken?.name || rugMeta.name || name || null;

  const markets = Array.isArray(rug?.markets) ? rug.markets : [];
  // RugCheck lists every pool the mint touches. Weight the locked LP USD by
  // pool USD across those pools — this reproduces RugCheck's own aggregate
  // lpLockedPct (verified against /report/summary on BONK: 22.95%).
  let lpLockedPct = null;
  {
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
  }

  const topHolders = Array.isArray(rug?.topHolders) ? rug.topHolders : [];
  const topHolderPct = isNum(topHolders[0]?.pct) ? topHolders[0].pct : null;

  const risks = (Array.isArray(rug?.risks) ? [...rug.risks] : [])
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
    .map((r) => ({
      name: r.name || 'Risk',
      description: r.description || '',
      level: r.level || 'warn',
      score: r.score ?? null,
    }));

  const rawScore = isNum(rug?.score_normalised) ? rug.score_normalised : isNum(rug?.score) ? rug.score : null;
  const rugged = rug?.rugged === true;
  const level = rugError ? 'unknown' : riskLevel(rawScore, rugged);

  const transferFeePct = isNum(rug?.transferFee?.pct) ? rug.transferFee.pct : null;
  const tokenProgram = rug?.tokenProgram || null;

  const slug = String(displaySymbol).toLowerCase().replace(/[^a-z0-9._-]/g, '');
  const scanPage = slug && scanSlugs.includes(slug) ? `${SITE}/scan/${slug}.html` : null;

  return {
    ok: true,
    mint,
    symbol: displaySymbol,
    name: displayName,
    chain: SOLANA,
    resolvedFrom: source,
    resolverMatchedSymbol: source === 'mint' ? null : symbol,
    price: {
      usd: price,
      change24h: isNum(best?.priceChange?.h24) ? best.priceChange.h24 : null,
      change1h: isNum(best?.priceChange?.h1) ? best.priceChange.h1 : null,
    },
    marketCap,
    marketCapSource,
    fdv: isNum(best?.fdv) ? best.fdv : fdvs.length ? Math.max(...fdvs) : null,
    volume24h: basePairs.length && totalVolume > 0 ? totalVolume : null,
    liquidityUsd: basePairs.length && totalLiquidity > 0 ? totalLiquidity : null,
    pairs: basePairs.length,
    dexes,
    bestPair: best
      ? { dexId: best.dexId || null, pairAddress: best.pairAddress || null, quote: best.quoteToken?.symbol || null, url: best.url || null }
      : null,
    authorities: {
      mint: authorityState(rug, 'mintAuthority'),
      freeze: authorityState(rug, 'freezeAuthority'),
    },
    risk: {
      score: rawScore,
      level,
      rugged,
      risks,
      lpLockedPct,
      topHolderPct,
      holders:
        isNum(rug?.totalHolders) && rug.totalHolders > 0
          ? rug.totalHolders
          : isNum(jupiter?.holderCount) && jupiter.holderCount > 0
            ? jupiter.holderCount
            : null,
      transferFeePct,
      tokenProgram: tokenProgram === TOKEN_2022 ? 'token-2022' : tokenProgram ? 'spl-token' : null,
      verified: Boolean(jupiter?.isVerified),
    },
    alternatives: alternatives || [],
    links: { terminal: TERMINAL, scanPage, dexscreener: best?.url || null, rugcheck: `https://rugcheck.xyz/tokens/${mint}` },
    sources: {
      dexScreener: dexError ? { ok: false, error: dexError } : { ok: true },
      rugCheck: rugError ? { ok: false, error: rugError } : { ok: true },
      jupiter: jupiter ? { ok: true } : { ok: false },
    },
    elapsedMs,
  };
}

// ---------------- rendering ----------------

const LEVEL_BADGE = {
  low: () => c.bgGreen('LOW RISK'),
  medium: () => c.bgYellow('MEDIUM RISK'),
  high: () => c.bgRed('HIGH RISK'),
  unknown: () => c.grey('[risk n/a]'),
};

const LEVEL_COLOUR = { low: c.green, medium: c.yellow, high: c.red, unknown: c.grey };

function riskBar(score) {
  if (!isNum(score)) return '';
  const filled = Math.max(0, Math.min(20, Math.round((score / 100) * 20)));
  const colour = score >= 70 ? c.red : score >= 30 ? c.yellow : c.green;
  return colour('■'.repeat(filled)) + c.grey('□'.repeat(20 - filled));
}

function signedColour(value) {
  if (!isNum(value)) return c.grey;
  if (value > 0) return c.green;
  if (value < 0) return c.red;
  return c.grey;
}

function authorityText(state) {
  if (state === 'revoked') return `${c.green('revoked')} ${c.green('✓')}`;
  if (state === 'active') return `${c.brightRed('ACTIVE')} ${c.red('⚠')}`;
  return c.grey('unknown');
}

function dash(value) {
  return value === null || value === undefined ? c.grey('n/a') : value;
}

export function render(model, { version = '1.0.0' } = {}) {
  const out = [];
  const head = `${c.bold(c.cyan('autocat-scan'))} ${c.grey(`v${version}`)} ${c.grey('·')} ${c.grey('solana on-chain scan')}`;
  const timing = model.elapsedMs != null ? c.grey(`${(model.elapsedMs / 1000).toFixed(2)}s`) : '';
  out.push('');
  out.push(`  ${head}${' '.repeat(Math.max(1, 46 - head.replace(/\u001b\[[0-9;]*m/g, '').length))}${timing}`);
  out.push(rule());

  const titleBits = [c.bold(c.white(shorten(model.symbol, 14)))];
  if (model.name && model.name.toLowerCase() !== String(model.symbol).toLowerCase()) {
    titleBits.push(c.grey(shorten(model.name, 34)));
  }
  if (model.risk.verified) titleBits.push(c.cyan('verified'));
  out.push(`  ${titleBits.join('  ')}`);
  out.push(`  ${c.grey(model.mint)}`);
  const inputLabel = String(model.resolvedFrom === 'mint' ? model.mint : model.resolverMatchedSymbol ?? '');
  if (model.resolvedFrom !== 'mint' && inputLabel && inputLabel.replace(/^\$/, '').toUpperCase() !== String(model.symbol).replace(/^\$/, '').toUpperCase()) {
    out.push(`  ${c.grey(`resolved from “${inputLabel}”`)}`);
  }
  out.push('');

  // Price block
  const change = isNum(model.price.change24h)
    ? `${signedColour(model.price.change24h)(`${model.price.change24h > 0 ? '▲' : model.price.change24h < 0 ? '▼' : '–'} ${fmtPct(model.price.change24h)}`)} ${c.grey('24h')}`
    : c.grey('24h n/a');
  out.push(row('Price', `${c.bold(fmtPrice(model.price.usd) ?? c.grey('n/a'))}   ${change}`));
  out.push(
    row(
      'Market cap',
      model.marketCap
        ? `${fmtUsd(model.marketCap)}${model.marketCapSource === 'jupiter' ? c.grey(' (Jupiter)') : ''}`
        : c.grey('n/a'),
    ),
  );
  if (model.fdv && model.marketCap && Math.abs(model.fdv - model.marketCap) / model.marketCap > 0.05) {
    out.push(row('FDV', fmtUsd(model.fdv)));
  }
  out.push(
    row(
      '24h volume',
      `${fmtUsd(model.volume24h) ?? c.grey('n/a')}${model.pairs ? c.grey(`   ${model.pairs} pair${model.pairs === 1 ? '' : 's'}`) : ''}`,
    ),
  );
  out.push(
    row(
      'Liquidity',
      `${fmtUsd(model.liquidityUsd) ?? c.grey('n/a')}${model.liquidityUsd && model.dexes.length ? c.grey(`   ${model.dexes.slice(0, 3).join(' · ')}`) : ''}`,
    ),
  );
  out.push(row('Holders', fmtInt(model.risk.holders) ?? c.grey('n/a')));
  out.push('');

  // Contract safety block
  out.push(row('Mint authority', authorityText(model.authorities.mint)));
  out.push(row('Freeze authority', authorityText(model.authorities.freeze)));
  out.push(row('LP locked', model.risk.lpLockedPct != null ? `${model.risk.lpLockedPct.toFixed(1)}%` : c.grey('n/a')));
  out.push(row('Top holder', model.risk.topHolderPct != null ? `${model.risk.topHolderPct.toFixed(2)}%` : c.grey('n/a')));
  if (isNum(model.risk.transferFeePct) && model.risk.transferFeePct > 0) {
    out.push(row('Transfer fee', c.yellow(`${model.risk.transferFeePct}% (Token-2022)`)));
  }
  out.push('');

  // Risk block
  const scoreText = isNum(model.risk.score) ? `${c.bold(String(Math.round(model.risk.score)))} ${c.grey('/ 100')}` : c.grey('n/a');
  out.push(row('Risk score', `${scoreText}  ${riskBar(model.risk.score)}  ${LEVEL_BADGE[model.risk.level]()}`));
  if (model.risk.rugged) {
    out.push(`  ${c.brightRed('✖ RugCheck flags this token as rugged')}`);
  }
  for (const risk of model.risk.risks.slice(0, 4)) {
    const icon = risk.level === 'danger' ? c.red('✖') : c.yellow('⚠');
    const text = risk.description ? `${risk.name} — ${risk.description}` : risk.name;
    out.push(`  ${icon} ${c.grey(shorten(text, 66))}`);
  }
  if (!model.risk.risks.length && !model.risk.rugged) {
    out.push(`  ${c.green('✓')} ${c.grey('no open risks reported by RugCheck')}`);
  }
  if (model.risk.tokenProgram === 'token-2022') {
    out.push(`  ${c.grey('· Token-2022 mint (extension-capable)')}`);
  }
  if (!model.sources.dexScreener.ok) {
    out.push(`  ${c.yellow('!')}market data unavailable: ${c.grey(shorten(model.sources.dexScreener.error, 60))}`);
  }
  if (!model.sources.rugCheck.ok) {
    out.push(`  ${c.yellow('!')}RugCheck unavailable for this mint: ${c.grey(shorten(model.sources.rugCheck.error, 50))}`);
  }
  for (const alt of model.alternatives.slice(0, 2)) {
    out.push(`  ${c.grey(`· other token with this ticker: ${alt.symbol} ${shorten(alt.mint, 44)}`)}`);
  }
  if (model.resolvedFrom !== 'mint' && model.alternatives.length) {
    out.push(`  ${c.grey('  pass the mint address to scan an exact token')}`);
  }

  out.push('');
  out.push(rule());
  out.push(row('Full 176-tool report', c.cyan(TERMINAL), { labelWidth: 21 }));
  if (model.links.scanPage) {
    out.push(row(`${shorten(String(model.symbol), 16)} scan page`, c.cyan(model.links.scanPage), { labelWidth: 21 }));
  }
  out.push(
    row(
      'Sources',
      c.grey(`DexScreener · RugCheck${model.sources.jupiter.ok ? ' · Jupiter' : ''} — free public APIs, no key`),
      { labelWidth: 21 },
    ),
  );
  out.push('');
  return out.join('\n');
}

export { LEVEL_COLOUR };
