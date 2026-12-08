#!/usr/bin/env node
// autocat-scan — a 3-second Solana token scan in your terminal.
// Data: DexScreener + RugCheck (+ Jupiter for ticker lookup). Free, public, no API key.
// https://autocatsol.com/ai.html

import { readFileSync } from 'node:fs';
import { setColour } from '../lib/format.js';
import { resolveToken } from '../lib/resolve.js';
import { dexTokenPairs, rugReport } from '../lib/api.js';
import { buildScan, render } from '../lib/report.js';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

const HELP = `
  autocat-scan ${pkg.version} — scan any Solana token in your terminal, in about 3 seconds.

  Usage
    autocat-scan <MINT_OR_TICKER> [options]

  Examples
    autocat-scan SOL
    autocat-scan BONK
    autocat-scan DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263
    autocat-scan $WIF --json

  Options
    -j, --json        machine-readable JSON (no colours, no banner)
        --no-color    plain text output
        --color       force colours even when piped
    -h, --help        this help
    -v, --version     version

  What it shows
    price · market cap · 24h volume · liquidity · holder count
    mint & freeze authority · LP locked % · top-holder concentration
    RugCheck risk score (0–100) with the open risk list

  Exit codes
    0  scan completed
    1  token not found / network error
    2  scan completed but the token is high risk (score ≥ 70 or flagged rugged)

  This is on-chain data, not financial advice.
  Full report: https://autocatsol.com/ai.html
`;

function parseArgs(argv) {
  const options = { json: false, colour: 'auto', token: null, help: false, version: false };
  const positional = [];
  for (const arg of argv) {
    if (arg === '-h' || arg === '--help') options.help = true;
    else if (arg === '-v' || arg === '--version') options.version = true;
    else if (arg === '-j' || arg === '--json') options.json = true;
    else if (arg === '--no-color' || arg === '--no-colour') options.colour = 'off';
    else if (arg === '--color' || arg === '--colour') options.colour = 'on';
    else if (arg.startsWith('-') && arg !== '-') {
      const error = new Error(`Unknown option: ${arg}`);
      error.code = 'BAD_ARGS';
      throw error;
    } else positional.push(arg);
  }
  if (positional.length > 1) {
    const error = new Error('Scan one token at a time.');
    error.code = 'BAD_ARGS';
    throw error;
  }
  options.token = positional[0] ?? null;
  return options;
}

function startSpinner(label) {
  if (!process.stderr.isTTY) return () => {};
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let i = 0;
  const timer = setInterval(() => {
    process.stderr.write(`\r\u001b[2m  ${frames[i++ % frames.length]} ${label}\u001b[22m\u001b[K`);
  }, 90);
  return () => {
    clearInterval(timer);
    process.stderr.write('\r\u001b[K');
  };
}

async function scan(token) {
  const started = Date.now();
  const stopSpinner = startSpinner('scanning on-chain data…');
  try {
    const resolved = await resolveToken(token);
    const [dexResult, rugResult] = await Promise.allSettled([
      dexTokenPairs(resolved.mint),
      rugReport(resolved.mint),
    ]);

    const dexPairs = dexResult.status === 'fulfilled' ? dexResult.value : [];
    const rug = rugResult.status === 'fulfilled' ? rugResult.value : null;

    return buildScan({
      ...resolved,
      dexPairs,
      rug,
      dexError: dexResult.status === 'rejected' ? readable(dexResult.reason) : null,
      rugError: rugResult.status === 'rejected' ? readable(rugResult.reason) : null,
      elapsedMs: Date.now() - started,
    });
  } finally {
    stopSpinner();
  }
}

function readable(error) {
  if (!error) return 'unknown error';
  return String(error.message || error).replace(/\s*\(https?:\/\/[^)]*\)/, '');
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(`\n  ✖ ${error.message}\n  Run "autocat-scan --help" for usage.\n\n`);
    process.exitCode = 1;
    return;
  }

  if (options.help || (!options.token && !options.version)) {
    process.stdout.write(HELP);
    return;
  }
  if (options.version) {
    process.stdout.write(`${pkg.version}\n`);
    return;
  }

  if (options.json) setColour('off');
  else if (options.colour === 'off') setColour('off');
  else if (options.colour === 'on') setColour('on');

  let model;
  try {
    model = await scan(options.token);
  } catch (error) {
    const hint =
      error.code === 'NOT_FOUND'
        ? 'Try a mint address (e.g. DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263) or another ticker.'
        : error.code === 'NO_INPUT'
          ? 'Pass a ticker or mint: autocat-scan BONK'
          : 'Check your connection — the scan needs api.dexscreener.com and api.rugcheck.xyz.';
    if (options.json) {
      process.stdout.write(`${JSON.stringify({ ok: false, error: error.message, code: error.code ?? null }, null, 2)}\n`);
    } else {
      const notes = Array.isArray(error.notes) && error.notes.length ? `\n  ${error.notes.join('\n  ')}` : '';
      process.stderr.write(`\n  ✖ ${error.message}\n  ${hint}${notes}\n\n`);
    }
    process.exitCode = 1;
    return;
  }

  if (options.json) {
    process.stdout.write(`${JSON.stringify(model, null, 2)}\n`);
  } else {
    process.stdout.write(`${render(model, { version: pkg.version })}\n`);
  }

  const highRisk = model.risk.level === 'high';
  process.exitCode = highRisk ? 2 : 0;
}

main().catch((error) => {
  process.stderr.write(`\n  ✖ Unexpected error: ${error?.stack || error}\n\n`);
  process.exitCode = 1;
});
