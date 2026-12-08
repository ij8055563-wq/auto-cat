// Offline unit tests for the merge/render logic — no network needed.
// Run with: node --test test/smoke.test.js

import test from 'node:test';
import assert from 'node:assert/strict';

import { buildScan, render } from '../lib/report.js';
import { setColour } from '../lib/format.js';

const MINT = 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263';

const pair = (over = {}) => ({
  chainId: 'solana',
  dexId: 'orca',
  pairAddress: 'pool1',
  baseToken: { address: MINT, symbol: 'BONK', name: 'Bonk' },
  quoteToken: { address: 'So11111111111111111111111111111111111111112', symbol: 'SOL' },
  priceUsd: '0.0000019',
  marketCap: 170_000_000,
  fdv: 171_000_000,
  volume: { h24: 1000 },
  liquidity: { usd: 200_000 },
  priceChange: { h24: -2.5, h1: 0.4 },
  ...over,
});

const rugBase = (over = {}) => ({
  mintAuthority: null,
  freezeAuthority: null,
  score: 1,
  score_normalised: 7,
  rugged: false,
  risks: [],
  totalHolders: 2_000_000,
  topHolders: [{ pct: 10 }],
  tokenProgram: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA',
  markets: [],
  ...over,
});

test('market cap comes from the deepest pool, not the highest reported value', () => {
  const inflated = pair({ pairAddress: 'pool2', marketCap: 9_000_000_000, liquidity: { usd: 500 } });
  const model = buildScan({
    mint: MINT,
    symbol: 'BONK',
    name: 'Bonk',
    source: 'mint',
    dexPairs: [inflated, pair()],
    rug: rugBase(),
    elapsedMs: 1200,
  });
  assert.equal(model.marketCap, 170_000_000);
  assert.equal(model.liquidityUsd, 200_500);
  assert.equal(model.pairs, 2);
});

test('LP locked % is liquidity-weighted across RugCheck markets', () => {
  const model = buildScan({
    mint: MINT,
    symbol: 'BONK',
    name: 'Bonk',
    source: 'mint',
    dexPairs: [pair()],
    rug: rugBase({
      markets: [
        { mintA: 'So11111111111111111111111111111111111111112', mintB: MINT, lp: { baseUSD: 75, quoteUSD: 25, lpLockedUSD: 100 } },
        { mintA: MINT, mintB: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', lp: { baseUSD: 900, quoteUSD: 100, lpLockedUSD: 0 } },
        { mintA: 'x', mintB: 'y', lp: { baseUSD: 5000, quoteUSD: 5000, lpLockedUSD: 10000 } },
      ],
    }),
    elapsedMs: 900,
  });
  // 100 locked of 1100 tracked USD across pools that involve this mint.
  assert.equal(Math.round(model.risk.lpLockedPct), 9);
});

test('authorities, rugged flag and high-risk level', () => {
  const model = buildScan({
    mint: MINT,
    symbol: 'SCAM',
    name: 'Scam',
    source: 'mint',
    dexPairs: [pair()],
    rug: rugBase({
      mintAuthority: '9AhKqLR67hwapvG8SA2JFXaCshXc9nALJjpKaHZrsbkw',
      freezeAuthority: null,
      score: 90,
      score_normalised: 85,
      rugged: true,
      risks: [
        { name: 'Low Liquidity', description: 'Thin pool', level: 'danger', score: 20 },
        { name: 'Mutable metadata', description: 'Editable', level: 'warn', score: 40 },
      ],
    }),
    elapsedMs: 800,
  });
  assert.equal(model.authorities.mint, 'active');
  assert.equal(model.authorities.freeze, 'revoked');
  assert.equal(model.risk.level, 'high');
  assert.equal(model.risk.risks[0].name, 'Mutable metadata'); // sorted by score
});

test('falls back to Jupiter price and market cap when there are no pairs', () => {
  const model = buildScan({
    mint: MINT,
    symbol: 'NEW',
    name: 'New Token',
    source: 'jupiter',
    jupiter: { usdPrice: 0.5, mcap: 12345, holderCount: 42, isVerified: true },
    dexPairs: [],
    rug: rugBase({ totalHolders: 0 }),
    elapsedMs: 700,
  });
  assert.equal(model.price.usd, 0.5);
  assert.equal(model.marketCap, 12345);
  assert.equal(model.marketCapSource, 'jupiter');
  assert.equal(model.risk.holders, 42);
  assert.equal(model.pairs, 0);
});

test('render degrades gracefully when RugCheck is down', () => {
  setColour('off');
  const model = buildScan({
    mint: MINT,
    symbol: 'BONK',
    name: 'Bonk',
    source: 'mint',
    dexPairs: [pair()],
    rug: null,
    rugError: 'HTTP 429',
    elapsedMs: 600,
  });
  assert.equal(model.risk.level, 'unknown');
  assert.equal(model.authorities.mint, 'unknown');
  const text = render(model, { version: '1.0.0' });
  assert.match(text, /RugCheck unavailable/);
  assert.match(text, /https:\/\/autocatsol\.com\/ai\.html/);
  assert.ok(!text.includes('\u001b['), 'plain output when colour is off');
});
