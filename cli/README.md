# autocat-scan

**Scan any Solana token in your terminal in about 3 seconds.** Price, market cap, 24h volume,
liquidity, mint & freeze authority, LP locked, top-holder concentration and the RugCheck risk
score — in one command, with no API key, no signup and no dependencies.

[![release](https://img.shields.io/badge/release-cli--v1.0-2ea44f)](https://github.com/ij8055563-wq/auto-cat/releases/tag/cli-v1.0)
[![source](https://img.shields.io/badge/source-auto--cat%2Fcli-181717?logo=github)](https://github.com/ij8055563-wq/auto-cat/tree/main/cli)
[![node](https://img.shields.io/badge/node-%3E%3D18.17-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](package.json)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![solana](https://img.shields.io/badge/chain-solana-9945FF)](https://solana.com)

```
  autocat-scan v1.0.0 · solana on-chain scan    1.47s
  ──────────────────────────────────────────────────────────────
  Bonk
  DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263

  Price             $0.00000193   ▼ -1.15% 24h
  Market cap        $169.8M
  24h volume        $665.5K   30 pairs
  Liquidity         $664.8K   orca · meteora · raydium
  Holders           2,129,186

  Mint authority    revoked ✓
  Freeze authority  revoked ✓
  LP locked         23.0%
  Top holder        10.40%

  Risk score        7 / 100  ■□□□□□□□□□□□□□□□□□□□   LOW RISK
  ⚠ Mutable metadata — Token metadata can be changed by the owner

  ──────────────────────────────────────────────────────────────
  Full 176-tool report https://autocatsol.com/ai.html
  Bonk scan page       https://autocatsol.com/scan/bonk.html
  Sources              DexScreener · RugCheck · Jupiter — free public APIs, no key
```

## Run it

Node 18.17+ only. No install, no API key, no dependencies — pick whichever line you like:

```bash
# 1. one-off run straight from the release tarball — 14 KB, nothing left installed
npx https://github.com/ij8055563-wq/auto-cat/releases/download/cli-v1.0/autocat-scan-1.0.0.tgz BONK

# 2. install the `autocat-scan` command globally
npm i -g https://github.com/ij8055563-wq/auto-cat/releases/download/cli-v1.0/autocat-scan-1.0.0.tgz
autocat-scan SOL

# 3. straight from the AutoCat repo (this folder is cli/)
git clone --depth 1 https://github.com/ij8055563-wq/auto-cat.git
node auto-cat/cli/bin/autocat-scan.js $WIF

# 4. or link the checkout as a command
cd auto-cat/cli && npm link && autocat-scan DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263

# 5. always the latest main, no tag — npm fetches the site repo first, so it starts slowest
npx github:ij8055563-wq/auto-cat BONK
```

Measured on 9 December 2026 (Node 22.14.0, npm 10.9.2, Linux): line 1 took 11 s on its first run —
a 14 KB download plus a 1.58 s BONK scan — and 4.3 s on the next one; line 2 installs in 3 s;
line 5 took 100 s the first time, because npm clones the whole site repository (54 MB of checkout,
84 MB with history) before anything runs, and 30 s after that while it re-checks the branch. The
scan itself is the same on every line: 0.6–1.6 s against the live APIs.

`autocat-scan` lives in the AutoCat site repository under
[`cli/`](https://github.com/ij8055563-wq/auto-cat/tree/main/cli) and is released as
[`cli-v1.0`](https://github.com/ij8055563-wq/auto-cat/releases/tag/cli-v1.0). It is **not on the npm
registry**: `npx autocat-scan` answers 404, so run one of the five lines above.

## What you get

| Field | Source | Why it matters |
| --- | --- | --- |
| Price, 24h change | DexScreener | the deepest pool, not the thinnest one |
| Market cap / FDV | DexScreener | deepest pool first, Jupiter fallback for native SOL |
| 24h volume, liquidity | DexScreener | totalled across every Solana pair the mint trades in |
| Holder count, top holder | RugCheck / Jupiter | concentration is where most rugs hide |
| Mint & freeze authority | RugCheck | if either is still active, the supply or your wallet can be frozen |
| LP locked % | RugCheck | liquidity-weighted across the pools the mint touches |
| Risk score 0–100 | RugCheck | plus the open risk list, danger items first |

Ticker input (`BONK`, `$WIF`, `SOL`) is resolved to a mint with Jupiter's token search and
cross-checked on DexScreener; if several tokens share the ticker the scan says so and you can
pass the mint address for an exact match.

## Options

```
-j, --json        machine-readable JSON (no colours, no banner)
    --no-color    plain text output (also honours NO_COLOR)
    --color       force colours even when piped
-h, --help        usage
-v, --version     version
```

Exit codes: `0` scan completed · `1` token not found or network error · `2` scan completed
but the token is high risk (score ≥ 70 or flagged rugged). Handy in shell pipelines:

```bash
autocat-scan "$MINT" --json | jq '.risk.score, .authorities'
autocat-scan "$MINT" >/dev/null || echo "high risk or unknown token"
```

## How it works

Zero dependencies — Node's built-in `fetch` only.

1. **Resolve** the input to a mint (Jupiter token search, DexScreener search as fallback).
2. **Fetch in parallel**: `api.dexscreener.com/latest/dex/tokens/{mint}` and
   `api.rugcheck.xyz/v1/tokens/{mint}/report`.
3. **Merge**: deepest pool sets the price and market cap; volume and depth are summed over
   Solana pairs; authorities, holders, LP lock and risk score come from RugCheck.
4. **Render** with ANSI colours, or emit JSON with `--json`.

If one source is down, the scan still prints what the other one returned and says what is
missing. No wallet, no signature, no data leaves your machine beyond the token mint.

## Why this exists

Reading a token safely usually means five tabs: chart, explorer, holder list, LP page, rug
checker. `autocat-scan` puts the five numbers that decide most memecoin outcomes into one
screen you can read in a terminal, a CI log or an SSH session.

Deeper analysis — whale flow, insider networks, sniper wallets and the other 175 checks — is
the free 176-tool terminal at **[autocatsol.com/ai.html](https://autocatsol.com/ai.html)**.
Per-token scan pages live at [autocatsol.com/scan](https://autocatsol.com/scan/).

## Tests

```bash
cd cli
node --test test/smoke.test.js
```

Five tests, 18 assertions, about 100 ms. The suite runs offline against fixtures (no network) and
covers the merge rules, the liquidity-weighted LP calculation, authority states, the Jupiter
fallback and plain-text rendering. Pass the file rather than the folder — `node --test test/`
works on Node 20 but fails on Node 22.

## Disclaimer

Public on-chain data for informational purposes only. Not financial advice, not an audit and
not a guarantee: a low risk score does not mean a token is safe, and RugCheck's heuristics are
one input among many. Always verify the mint address yourself.

## License

MIT © AutoCat — [autocatsol.com](https://autocatsol.com) · [@autocat_ai](https://x.com/autocat_ai)
