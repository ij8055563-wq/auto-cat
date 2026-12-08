#!/usr/bin/env node
'use strict';

/**
 * autocat-scan-action test suite.
 *
 *   node test.js
 *
 * Covers, in order: mint extraction from a diff (added lines only, dedupe,
 * file labels, program deny-list, base58 lookarounds), input parsing, a live
 * BONK scan against DexScreener + RugCheck, the fail-on-mint-authority
 * threshold, markdown rendering, the action's GITHUB_STEP_SUMMARY / outputs
 * wiring with a stubbed network, and a real `git` push-event run.
 */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');

const action = require('./index.js');

const BONK = 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263';
const USDC = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
const WSOL = 'So11111111111111111111111111111111111111112';
const SYSTEM = '11111111111111111111111111111111';
const FAKE_MINT = `AUTCAT${'1'.repeat(38)}`; // 44 base58 chars
const FAKE_AUTHORITY = `Auth${'2'.repeat(40)}`;

let passed = 0;
let failed = 0;
let assertions = 0;
const failures = [];

async function test(name, fn) {
  process.stdout.write(`\n● ${name}\n`);
  try {
    await fn();
    passed += 1;
    process.stdout.write('  ✓ passed\n');
  } catch (error) {
    failed += 1;
    failures.push({ name, error });
    process.stdout.write(`  ✖ ${error.message}\n`);
  }
}

function check(condition, message) {
  assertions += 1;
  assert.ok(condition, message);
}

function equal(actual, expected, message) {
  assertions += 1;
  assert.deepEqual(actual, expected, message);
}

function tmpDir(prefix = 'autocat-action-') {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

const jsonResponse = (body) => ({
  ok: true,
  status: 200,
  json: async () => body,
  text: async () => JSON.stringify(body),
});

const AUTH_BYTES = Buffer.alloc(32, 7);
const AUTH_ADDRESS = action.base58Encode(AUTH_BYTES);

/** Build an 82-byte SPL mint account whose authorities the RPC stub returns. */
function mintAccountData({ mintAuthority = null, freezeAuthority = null } = {}) {
  const buffer = Buffer.alloc(82);
  buffer.writeUInt32LE(mintAuthority ? 1 : 0, 0);
  if (mintAuthority) mintAuthority.copy(buffer, 4);
  buffer.writeBigUInt64LE(1000000000n, 36);
  buffer.writeUInt8(6, 44);
  buffer.writeUInt8(1, 45);
  buffer.writeUInt32LE(freezeAuthority ? 1 : 0, 46);
  if (freezeAuthority) freezeAuthority.copy(buffer, 50);
  return buffer.toString('base64');
}

function rpcResponse({ mintAuthority = null, freezeAuthority = null, owner = 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA', exists = true } = {}) {
  return jsonResponse({
    jsonrpc: '2.0',
    id: 1,
    result: {
      context: { slot: 1 },
      value: exists
        ? {
            data: [mintAccountData({ mintAuthority, freezeAuthority }), 'base64'],
            executable: false,
            lamports: 1461600,
            owner,
            space: 82,
          }
        : null,
    },
  });
}

function pairFixture(mint, overrides = {}) {
  return {
    chainId: 'solana',
    dexId: 'raydium',
    pairAddress: `PAIR${'3'.repeat(40)}`,
    baseToken: { address: mint, symbol: 'TST', name: 'Test Token' },
    quoteToken: { address: WSOL, symbol: 'SOL' },
    priceUsd: '0.00123',
    priceChange: { h24: 4.2, h1: 0.3 },
    liquidity: { usd: 250000 },
    volume: { h24: 120000 },
    marketCap: 1230000,
    fdv: 1230000,
    url: 'https://dexscreener.com/solana/pair',
    ...overrides,
  };
}

function rugFixture(mint, mintAuthority, overrides = {}) {
  return {
    mint,
    tokenProgram: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
    tokenMeta: { name: 'Test Token', symbol: 'TST', mutable: true },
    mintAuthority,
    freezeAuthority: null,
    score: 60,
    score_normalised: 42,
    rugged: false,
    risks: [{ name: 'Low liquidity', level: 'warn', score: 30, description: 'Thin pool' }],
    markets: [{ mintA: mint, mintB: WSOL, lp: { baseUSD: 80000, quoteUSD: 20000, lpLockedUSD: 50000 } }],
    topHolders: [{ pct: 12.5 }, { pct: 5.1 }],
    totalHolders: 999,
    lpLockedPct: 50,
    ...overrides,
  };
}

function stubFetch({ mint, mintAuthority, rpc = {} }) {
  const real = global.fetch;
  global.fetch = async (url) => {
    const target = String(url);
    if (target.includes('dexscreener.com')) return jsonResponse({ schemaVersion: '1.0.0', pairs: [pairFixture(mint)] });
    if (target.includes('rugcheck.xyz')) return jsonResponse(rugFixture(mint, mintAuthority));
    if (target.includes('solana.com') || target.includes('rpc')) return rpcResponse(rpc);
    throw new Error(`unexpected request in test: ${target}`);
  };
  return () => {
    global.fetch = real;
  };
}

function readIfExists(file) {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch {
    return '';
  }
}

const DIFF = [
  'diff --git a/app/config/tokens.ts b/app/config/tokens.ts',
  'index 3b18e1f..5c2f9aa 100644',
  '--- a/app/config/tokens.ts',
  '+++ b/app/config/tokens.ts',
  '@@ -1,3 +1,5 @@',
  `-const old = '${USDC}';`,
  `+const bonk = '${BONK}';`,
  `+const wrapped = '${WSOL}';`,
  `+const system = '${SYSTEM}';`,
  `+const tooLong = '${BONK}X';`,
  ' const context = "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU";',
  'diff --git a/README.md b/README.md',
  '--- a/README.md',
  '+++ b/README.md',
  '@@ -10,0 +11,1 @@',
  `+Pay to ${BONK}`,
  '',
].join('\n');

// ---------------------------------------------------------------- test 1

async function testExtraction() {
  const { list, rejected } = action.collectCandidates([{ label: 'changes', text: DIFF, kind: 'diff' }]);
  const mints = list.map((entry) => entry.mint);
  equal(mints.sort(), [BONK, WSOL].sort(), 'only the two added mints are extracted');
  check(!mints.includes(USDC), 'a removed line is not scanned');
  check(!mints.includes(SYSTEM), 'the system program is filtered out');
  check(!mints.includes(`${BONK}X`), 'a 45-char base58 run is not cut down to a fake mint');
  check(!mints.includes('7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU'), 'an unchanged context line is not scanned');
  equal(rejected.length, 0, 'no rejected values in a diff');
  const bonk = list.find((entry) => entry.mint === BONK);
  equal(bonk.where, ['changes:app/config/tokens.ts', 'changes:README.md'], 'both files are recorded once each');
  process.stdout.write(`    extracted ${mints.length} mints from a 2-file diff, where=${JSON.stringify(bonk.where)}\n`);
}

// ---------------------------------------------------------------- test 2

async function testInputParsing() {
  const parsed = action.parseMintList(`  ${BONK} ,\n${BONK}; BONK 0xdeadbeef ${SYSTEM} `);
  equal(parsed.accepted, [BONK], 'a mint repeated three times is deduped, tickers and hex are rejected');
  equal(parsed.rejected, ['BONK', '0xdeadbeef'], 'non-mint values are reported');
  const text = action.scanText(new Map(), JSON.stringify({ payout: BONK, note: 'BONK' }), 'json');
  equal([...text.keys()], [BONK], 'a mint pasted inside JSON is found');
}

async function testMintAccountDecoding() {
  equal(action.base58Encode(Buffer.alloc(32, 0)), '11111111111111111111111111111111', 'base58 of 32 zero bytes is the system program id');
  const revoked = action.parseMintAccount(mintAccountData({}));
  equal(revoked.mintAuthority, null, 'option 0 decodes as a revoked mint authority');
  equal(revoked.freezeAuthority, null, 'option 0 decodes as a revoked freeze authority');
  equal(revoked.decimals, 6, 'decimals are read from offset 44');

  const active = action.parseMintAccount(mintAccountData({ mintAuthority: AUTH_BYTES, freezeAuthority: AUTH_BYTES }));
  equal(active.mintAuthority, AUTH_ADDRESS, 'option 1 decodes to the authority address');
  equal(active.freezeAuthority, AUTH_ADDRESS, 'the freeze authority is read from offset 50');
  equal(action.parseMintAccount('AAAA'), null, 'an 82-byte account is required');

  const real = global.fetch;
  global.fetch = async () => rpcResponse({ mintAuthority: AUTH_BYTES, owner: 'BPFLoaderUpgradeab1e11111111111111111111111' });
  try {
    const notMint = await action.fetchMintAccount(FAKE_MINT);
    equal(notMint.notMint, true, 'an account owned by another program is not a mint');
  } finally {
    global.fetch = real;
  }
  global.fetch = async () => rpcResponse({ exists: false });
  try {
    const missing = await action.fetchMintAccount(FAKE_MINT);
    equal(missing.exists, false, 'a missing account is reported as not existing');
  } finally {
    global.fetch = real;
  }
}

// ---------------------------------------------------------------- test 3

let bonkResult = null;

async function testLiveBonk() {
  const started = Date.now();
  bonkResult = await action.scanMint(BONK, { timeout: 25000 });
  const wall = Date.now() - started;
  check(bonkResult.notFound === false, 'BONK resolves as a listed token');
  check(/bonk/i.test(String(bonkResult.symbol)), `symbol is Bonk, got ${bonkResult.symbol}`);
  equal(bonkResult.mintAuthority, 'revoked', 'BONK mint authority is revoked');
  equal(bonkResult.freezeAuthority, 'revoked', 'BONK freeze authority is revoked');
  check(typeof bonkResult.riskScore === 'number', 'RugCheck returned a numeric risk score');
  check(bonkResult.liquidityUsd > 0, 'liquidity is populated');
  check(bonkResult.pairs > 0, 'at least one Solana pair was found');
  check(bonkResult.priceUsd > 0, 'price is populated');
  check(bonkResult.holders > 0, 'holder count is populated');
  check(['rpc', 'rugcheck'].includes(bonkResult.authoritySource), `authorities came from ${bonkResult.authoritySource}`);
  process.stdout.write(
    `    BONK live: $${bonkResult.priceUsd} · liq $${Math.round(bonkResult.liquidityUsd)} · risk ${bonkResult.riskScore}/100 · ${bonkResult.pairs} pairs · authorities via ${bonkResult.authoritySource} · APIs ${wall}ms\n`,
  );
}

// ---------------------------------------------------------------- test 4

async function testFailThreshold() {
  const revoked = action.buildModel({
    mint: FAKE_MINT,
    dexPairs: [pairFixture(FAKE_MINT)],
    rug: rugFixture(FAKE_MINT, null),
    dexError: null,
    rugError: null,
  });
  const active = action.buildModel({
    mint: FAKE_MINT,
    dexPairs: [pairFixture(FAKE_MINT)],
    rug: rugFixture(FAKE_MINT, FAKE_AUTHORITY),
    dexError: null,
    rugError: null,
  });
  const unknown = action.buildModel({
    mint: FAKE_MINT,
    dexPairs: [pairFixture(FAKE_MINT)],
    rug: null,
    dexError: null,
    rugError: new Error('HTTP 503 for https://api.rugcheck.xyz/v1/tokens/x/report'),
  });
  const unlisted = action.buildModel({
    mint: FAKE_MINT,
    dexPairs: [],
    rug: null,
    dexError: null,
    rugError: new Error('HTTP 400 for https://api.rugcheck.xyz/v1/tokens/x/report'),
  });

  equal(active.mintAuthority, 'active', 'a non-null mintAuthority reads as active');
  equal(revoked.mintAuthority, 'revoked', 'a null mintAuthority reads as revoked');
  equal(unknown.mintAuthority, 'unknown', 'a failed RugCheck reads as unknown');
  equal(unlisted.notFound, true, 'an address with no market and no report is notFound');

  equal(action.decideExit([revoked], 'true'), 0, 'revoked authority passes with fail-on-mint-authority: true');
  equal(action.decideExit([active], 'true'), 1, 'active authority fails the job');
  equal(action.decideExit([active], 'false'), 0, 'fail-on-mint-authority: false never fails');
  equal(action.decideExit([active], ''), 0, 'an empty mode never fails');
  equal(action.decideExit([unknown], 'true'), 0, 'an unreadable authority does not fail by default');
  equal(action.decideExit([unknown], 'strict'), 1, 'strict mode fails when the authority is unreadable');
  equal(action.decideExit([unlisted], 'strict'), 0, 'an address that is not a token is never a failure');
  equal(action.decideExit([revoked, active, unknown], 'true'), 1, 'one active token is enough to fail');
  equal(action.decideExit([active], 'true', new Set([FAKE_MINT])), 0, 'an allow-listed token never fails, even with an active authority');
  equal(action.decideExit([active], 'strict', new Set()), 1, 'the same token fails without the allowlist');
  equal(action.decideExit([unknown], 'strict', new Set([FAKE_MINT])), 0, 'the allowlist also covers an unreadable authority');

  const rpcAccount = { exists: true, notMint: false, mintAuthority: null, freezeAuthority: null, decimals: 6 };
  const rpcWins = action.buildModel({
    mint: FAKE_MINT,
    dexPairs: [pairFixture(FAKE_MINT)],
    rug: rugFixture(FAKE_MINT, FAKE_AUTHORITY),
    rpcAccount,
  });
  equal(rpcWins.mintAuthority, 'revoked', 'the mint account wins over a stale RugCheck authority');
  equal(rpcWins.authoritySource, 'rpc', 'the source of the authority is recorded');

  const notMint = action.buildModel({
    mint: FAKE_MINT,
    dexPairs: [],
    rug: null,
    rpcAccount: { exists: true, owner: 'BPFLoaderUpgradeab1e11111111111111111111111', notMint: true },
    rugError: new Error('HTTP 400 for https://api.rugcheck.xyz/v1/tokens/x/report'),
  });
  equal(notMint.notFound, true, 'an account that is not a mint is not a listed token');
  check(notMint.reason.includes('not an SPL token mint'), 'the reason names the problem');
}

// ---------------------------------------------------------------- test 5

async function testRender() {
  check(bonkResult, 'live BONK result is available');
  const markdown = action.renderMarkdown([bonkResult, { ...bonkResult, mint: FAKE_MINT, symbol: 'Ghost', notFound: true, where: ['PR body'] }], {
    elapsedMs: 1400,
    omitted: 2,
    rejected: [{ value: 'BONK', where: 'tokens input' }],
    failMode: 'true',
  });
  check(markdown.includes('## 🐙 Solana token scan — 1 token in 1.4s'), 'header names the token count and time');
  check(markdown.includes('| Token | Price | Liquidity | Mint authority | Freeze authority | RugCheck risk |'), 'table header is present');
  check(/revoked ✓/.test(markdown), 'revoked authorities are marked');
  check(markdown.includes('DezXAZ…pPB263'), 'the mint is shortened in the table');
  check(markdown.includes(BONK), 'the full mint appears in the detail section');
  check(markdown.includes('<details>'), 'detail section is collapsible');
  check(markdown.includes('Not a listed Solana token (1)'), 'unlisted addresses are listed separately');
  check(markdown.includes('2 more mint addresses were found and skipped'), 'the max-tokens overflow is reported');
  check(markdown.includes('autocatsol.com/ai.html'), 'the tool link is in the footer');
  check(markdown.includes('fail-on-mint-authority: true'), 'the failure mode is echoed in the footer');

  const activeMarkdown = action.renderMarkdown(
    [
      action.buildModel({
        mint: FAKE_MINT,
        dexPairs: [pairFixture(FAKE_MINT)],
        rug: rugFixture(FAKE_MINT, FAKE_AUTHORITY),
      }),
    ],
    { elapsedMs: 900, failMode: 'true' },
  );
  check(activeMarkdown.includes('🔴 **Active mint authority**'), 'an active mint authority is called out as a finding');
  check(activeMarkdown.includes('**ACTIVE** ⚠'), 'the table marks the active authority');

  const allowMarkdown = action.renderMarkdown(
    [
      action.buildModel({
        mint: FAKE_MINT,
        dexPairs: [pairFixture(FAKE_MINT)],
        rug: rugFixture(FAKE_MINT, FAKE_AUTHORITY),
      }),
    ],
    { elapsedMs: 900, failMode: 'true', allowlist: new Set([FAKE_MINT]) },
  );
  check(allowMarkdown.includes('Allow-listed, never fails the run'), 'an allow-listed token is marked in the summary');
  check(!allowMarkdown.includes('🔴 **Active mint authority**'), 'an allow-listed token is not reported as a finding');

  const empty = action.renderMarkdown([], { diffStatus: 'no diff' });
  check(empty.includes('no mint addresses found'), 'an empty run says so');
}

// ---------------------------------------------------------------- test 6

async function testActionWiring() {
  const dir = tmpDir();
  const summaryFile = path.join(dir, 'summary.md');
  const outputFile = path.join(dir, 'output.txt');
  fs.writeFileSync(summaryFile, '');
  fs.writeFileSync(outputFile, '');

  const restore = stubFetch({ mint: FAKE_MINT, mintAuthority: null });
  let result;
  try {
    result = await action.main(
      {
        'INPUT_TOKENS': FAKE_MINT,
        'INPUT_FAIL-ON-MINT-AUTHORITY': 'true',
        'INPUT_MAX-TOKENS': '5',
        'INPUT_SCAN-CHANGES': 'false',
        GITHUB_STEP_SUMMARY: summaryFile,
        GITHUB_OUTPUT: outputFile,
      },
      { log: () => {} },
    );
  } finally {
    restore();
  }

  const summary = readIfExists(summaryFile);
  const outputs = readIfExists(outputFile);
  equal(result.code, 0, 'a revoked token does not fail the job');
  equal(result.results.length, 1, 'one token was scanned');
  check(summary.includes('## 🐙 Solana token scan — 1 token'), 'the report was appended to GITHUB_STEP_SUMMARY');
  check(summary.includes(FAKE_MINT), 'the scanned mint is in the summary');
  check(outputs.includes('scanned=1'), 'the scanned output is set');
  check(outputs.includes(`mints=${FAKE_MINT}`), 'the mints output is set');
  check(outputs.includes('active-mint-authority=\n'), 'no active mint authority is reported');
  process.stdout.write(`    summary ${summary.length} bytes · outputs ${JSON.stringify(outputs.trim().split('\n'))}\n`);
}

// ---------------------------------------------------------------- test 7

async function testActiveAuthorityRun() {
  const dir = tmpDir();
  const summaryFile = path.join(dir, 'summary.md');
  const outputFile = path.join(dir, 'output.txt');
  fs.writeFileSync(summaryFile, '');
  fs.writeFileSync(outputFile, '');

  const restore = stubFetch({ mint: FAKE_MINT, mintAuthority: FAKE_AUTHORITY, rpc: { mintAuthority: AUTH_BYTES } });
  let result;
  try {
    result = await action.main(
      {
        'INPUT_TOKENS': FAKE_MINT,
        'INPUT_FAIL-ON-MINT-AUTHORITY': 'true',
        'INPUT_SCAN-CHANGES': 'false',
        GITHUB_STEP_SUMMARY: summaryFile,
        GITHUB_OUTPUT: outputFile,
      },
      { log: () => {} },
    );
  } finally {
    restore();
  }

  const summary = readIfExists(summaryFile);
  const outputs = readIfExists(outputFile);
  equal(result.code, 1, 'an active mint authority fails the job');
  check(summary.includes('🔴 **Active mint authority**'), 'the summary explains the failure');
  check(outputs.includes(`active-mint-authority=${FAKE_MINT}`), 'the active-mint-authority output is set');

  const dir2 = tmpDir();
  const summaryFile2 = path.join(dir2, 'summary.md');
  fs.writeFileSync(summaryFile2, '');
  const three = [FAKE_MINT, WSOL, USDC].join(',');
  const restore2 = stubFetch({ mint: FAKE_MINT, mintAuthority: null });
  let capped;
  try {
    capped = await action.main(
      { 'INPUT_TOKENS': three, 'INPUT_MAX-TOKENS': '1', 'INPUT_SCAN-CHANGES': 'false', GITHUB_STEP_SUMMARY: summaryFile2 },
      { log: () => {} },
    );
  } finally {
    restore2();
  }
  const summary2 = readIfExists(summaryFile2);
  equal(capped.results.length, 1, 'max-tokens caps the number of scans');
  equal(capped.meta.omitted, 2, 'the skipped addresses are counted');
  check(summary2.includes('2 more mint addresses were found and skipped'), 'the cap is explained in the summary');

  // The same active token, now allow-listed: the report still shows it, the job passes.
  const dir3 = tmpDir();
  const summaryFile3 = path.join(dir3, 'summary.md');
  fs.writeFileSync(summaryFile3, '');
  const restore3 = stubFetch({ mint: FAKE_MINT, mintAuthority: FAKE_AUTHORITY, rpc: { mintAuthority: AUTH_BYTES } });
  let allowedRun;
  try {
    allowedRun = await action.main(
      {
        'INPUT_TOKENS': FAKE_MINT,
        'INPUT_FAIL-ON-MINT-AUTHORITY': 'true',
        'INPUT_ALLOWLIST': FAKE_MINT,
        'INPUT_SCAN-CHANGES': 'false',
        GITHUB_STEP_SUMMARY: summaryFile3,
      },
      { log: () => {} },
    );
  } finally {
    restore3();
  }
  const summary3 = readIfExists(summaryFile3);
  equal(allowedRun.code, 0, 'the allowlist keeps a stablecoin-style token from failing the job');
  check(summary3.includes('Allow-listed, never fails the run'), 'the allowlist is visible in the summary');
}

// ---------------------------------------------------------------- test 8

async function testPushEventWithGit() {
  const repo = tmpDir('autocat-action-repo-');
  const git = (...args) => execFileSync('git', args, { cwd: repo, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  git('init', '--quiet', '--initial-branch', 'main');
  git('config', 'user.email', 'test@example.com');
  git('config', 'user.name', 'AutoCat Test');

  fs.mkdirSync(path.join(repo, 'src'), { recursive: true });
  fs.writeFileSync(path.join(repo, 'src', 'tokens.ts'), 'export const tokens = [];\n');
  git('add', '.');
  git('commit', '--quiet', '-m', 'init');
  const before = git('rev-parse', 'HEAD').trim();

  fs.writeFileSync(
    path.join(repo, 'src', 'tokens.ts'),
    `export const tokens = [\n  '${BONK}',\n];\n`,
  );
  git('add', '.');
  git('commit', '--quiet', '-m', 'feat: add the BONK token address');
  const after = git('rev-parse', 'HEAD').trim();

  const dir = tmpDir();
  const eventFile = path.join(dir, 'event.json');
  const summaryFile = path.join(dir, 'summary.md');
  fs.writeFileSync(eventFile, JSON.stringify({ before, after, ref: 'refs/heads/main', head_commit: { message: 'feat: add the BONK token address' } }));
  fs.writeFileSync(summaryFile, '');

  const run = spawnSync(process.execPath, [path.join(__dirname, 'index.js')], {
    cwd: repo,
    encoding: 'utf8',
    timeout: 60000,
    env: {
      ...process.env,
      INPUT_TOKENS: '',
      'INPUT_SCAN-CHANGES': 'true',
      'INPUT_FAIL-ON-MINT-AUTHORITY': 'false',
      'INPUT_MAX-TOKENS': '5',
      GITHUB_EVENT_PATH: eventFile,
      GITHUB_STEP_SUMMARY: summaryFile,
      GITHUB_OUTPUT: '',
      GITHUB_TOKEN: '',
      GITHUB_REPOSITORY: '',
    },
  });

  const summary = readIfExists(summaryFile);
  equal(run.status, 0, `the action exits 0 on a clean push (stderr: ${run.stderr.trim()})`);
  check(summary.includes('src/tokens.ts'), 'the file the mint was added to is named');
  check(summary.includes(BONK), 'the mint added in the commit was scanned');
  check(/revoked ✓/.test(summary), 'BONK reports its revoked authority from the live API');
  process.stdout.write(`    exit ${run.status} · summary ${summary.length} bytes · stdout ${run.stdout.split('\n')[0]}\n`);

  // A pull_request payload whose base/head commits are not fetched must fall back to HEAD^..HEAD.
  const prEventFile = path.join(dir, 'pr-event.json');
  const prSummary = path.join(dir, 'pr-summary.md');
  fs.writeFileSync(
    prEventFile,
    JSON.stringify({
      pull_request: { number: 7, title: 'add token', body: '', base: { sha: 'a'.repeat(40) }, head: { sha: 'b'.repeat(40) } },
    }),
  );
  fs.writeFileSync(prSummary, '');
  const prRun = spawnSync(process.execPath, [path.join(__dirname, 'index.js')], {
    cwd: repo,
    encoding: 'utf8',
    timeout: 60000,
    env: {
      ...process.env,
      INPUT_TOKENS: '',
      GITHUB_EVENT_PATH: prEventFile,
      GITHUB_STEP_SUMMARY: prSummary,
      GITHUB_TOKEN: '',
      GITHUB_REPOSITORY: '',
    },
  });
  const prSummaryText = readIfExists(prSummary);
  equal(prRun.status, 0, 'a PR event still exits 0 when only the local history is available');
  check(prSummaryText.includes(BONK), 'the fallback diff (HEAD^..HEAD) is scanned for a PR event');
}

async function testDiffInput() {
  const dir = tmpDir();
  const diffFile = path.join(dir, 'changes.diff');
  const summaryFile = path.join(dir, 'summary.md');
  fs.writeFileSync(
    diffFile,
    ['--- a/tokens.json', '+++ b/tokens.json', '@@ -1 +1 @@', `-{}
+{"mint":"${FAKE_MINT}"}`, ''].join('\n'),
  );
  fs.writeFileSync(summaryFile, '');

  const restore = stubFetch({ mint: FAKE_MINT, mintAuthority: null });
  let result;
  try {
    result = await action.main(
      {
        'INPUT_TOKENS': '',
        'INPUT_DIFF': diffFile,
        'INPUT_SCAN-CHANGES': 'false',
        GITHUB_STEP_SUMMARY: summaryFile,
      },
      { log: () => {} },
    );
  } finally {
    restore();
  }
  const summary = readIfExists(summaryFile);
  equal(result.results.length, 1, 'a diff file passed through the diff input is scanned');
  equal(result.results[0].mint, FAKE_MINT, 'the mint in the added line is the one scanned');
  check(summary.includes('diff:changes.diff'), 'the diff file name is recorded as the source');
}

// ---------------------------------------------------------------- test 9

async function testActionYml() {
  const yml = fs.readFileSync(path.join(__dirname, 'action.yml'), 'utf8');
  check(/using:\s*'node24'/.test(yml), "action.yml runs on the runner's node24");
  check(/main:\s*'index\.js'/.test(yml), 'action.yml points at index.js');
  for (const input of ['tokens', 'fail-on-mint-authority', 'max-tokens']) {
    check(new RegExp(`\\n  ${input}:`).test(yml), `action.yml declares the ${input} input`);
  }
  for (const output of ['scanned', 'mints', 'active-mint-authority', 'high-risk']) {
    check(new RegExp(`\\n  ${output}:`).test(yml), `action.yml declares the ${output} output`);
  }
  const readme = fs.readFileSync(path.join(__dirname, 'README.md'), 'utf8');
  const workflow = readme.match(/```yaml\n([\s\S]*?)```/);
  check(workflow, 'README has a yaml workflow block');
  const lines = workflow ? workflow[1].trim().split('\n').filter((line) => line.trim() && !line.trim().startsWith('#')) : [];
  equal(lines.length, 10, 'the copy-paste workflow is 10 lines');
  check(workflow[1].includes('uses: ij8055563-wq/auto-cat/action@action-v1'), 'the workflow uses the published action');
}

// ------------------------------------------------------------------- run

(async () => {
  process.stdout.write(`autocat-scan-action v${action.VERSION} — test suite\n`);
  await test('1. mint extraction from a diff', testExtraction);
  await test('2. tokens input parsing', testInputParsing);
  await test('2b. SPL mint account decoding', testMintAccountDecoding);
  await test('3. live BONK scan (DexScreener + RugCheck)', testLiveBonk);
  await test('4. fail-on-mint-authority threshold', testFailThreshold);
  await test('5. markdown report', testRender);
  await test('6. action wiring: summary, outputs, exit 0', testActionWiring);
  await test('7. active mint authority fails · max-tokens caps', testActiveAuthorityRun);
  await test('8. push event → git diff → live scan', testPushEventWithGit);
  await test('8b. diff file input', testDiffInput);
  await test('9. action.yml and README workflow', testActionYml);

  process.stdout.write(`\n${'─'.repeat(64)}\n`);
  process.stdout.write(`${passed} passed · ${failed} failed · ${assertions} assertions\n`);
  if (failed) {
    for (const failure of failures) process.stdout.write(`\n✖ ${failure.name}\n${failure.error.stack}\n`);
    process.exitCode = 1;
  }
})();
