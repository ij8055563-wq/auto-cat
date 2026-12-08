# autocat-scan-action

**Free Solana token check for pull requests.** Part of the [AutoCat](https://autocatsol.com)
repo, living in [`action/`](.) — a public GitHub Action, no clone and no build step! Every Solana mint address that a PR or push adds —
in the diff, the PR text or a commit message — is scanned with [DexScreener](https://dexscreener.com)
and [RugCheck](https://rugcheck.xyz) and reported in the job summary: price, liquidity, mint and
freeze authority, LP lock, top holder and the RugCheck risk score.

Zero dependencies, no API key, no wallet, no build step. Read-only. It runs on the runner's Node 24
(`using: node24` — GitHub-hosted runners stopped carrying Node 20 in September 2026).

[![node](https://img.shields.io/badge/node-24-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](package.json)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![apis](https://img.shields.io/badge/APIs-DexScreener%20%2B%20RugCheck-9945FF)](https://autocatsol.com/ai.html)

```
## 🐙 Solana token scan — 1 token in 1.4s

| Token | Price | Liquidity | Mint authority | Freeze authority | RugCheck risk |
| --- | --- | --- | --- | --- | --- |
| **Bonk**<br>`DezXAZ…pPB263` | $0.0000019<br><sub>-1.15% 24h</sub> | $664.8K | revoked ✓ | revoked ✓ | **7**/100 · LOW |

✅ No active mint authority, no active freeze authority and no high-risk flag on the scanned tokens.
```

## Quick start

`.github/workflows/solana-check.yml` — copy these ten lines and you are done:

```yaml
name: Solana token check
on: pull_request
permissions: { contents: read, pull-requests: read }
jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: ij8055563-wq/auto-cat/action@action-v1
        with: { fail-on-mint-authority: "true" }
```

Open a PR that adds a token address and the report appears under **Summary** on the run page. Every
finding is also written as a `::warning::` annotation, so it shows up in the Files-changed view next
to the run.

`@action-v1` is a fixed tag, so a job keeps the code it was written against; `@main` always runs
the latest commit of the action. A `pull_request` from a fork needs `pull-requests: read` for the
exact diff — without it the action falls back to `git diff`.

Scanning a fixed list instead of the diff — a cron audit of the mints your product hard-codes:

```yaml
on: { schedule: [{ cron: "0 0 * * 1" }] }
steps:
  - uses: ij8055563-wq/auto-cat/action@action-v1
    with:
      tokens: DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263, EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
```

## What it checks

| Field | Source | Why a PR reviewer cares |
| --- | --- | --- |
| Mint authority | Solana RPC (the mint account) | still active → the owner can mint unlimited supply and dilute or rug holders |
| Freeze authority | Solana RPC (the mint account) | still active → the owner can freeze holder accounts |
| Risk score 0–100 + open flags | RugCheck | heuristic screen, plus the flags themselves |
| LP locked % | RugCheck (pool-weighted) | unlocked liquidity can be pulled at any moment |
| Top holder % | RugCheck | concentration is where most rugs hide |
| Price, market cap, 24h volume, liquidity, pairs | DexScreener | whether the token has a real market at all |
| Holder count | RugCheck | whether anyone holds it |

Anything that is not a listed Solana token is reported separately as *not a listed token* instead of
being silently dropped, so a typo in a mint address in your config does not slip through — the mint
account itself says whether the address exists and whether it is an SPL mint.

## Inputs

| Input | Default | Description |
| --- | --- | --- |
| `tokens` | `''` | Mint addresses to scan, separated by commas, spaces or newlines. Empty means “scan what the change touched”. |
| `fail-on-mint-authority` | `'false'` | `false` never fails · `true` fails the job when a scanned token still has an active mint authority · `strict` also fails when the authority could not be read. |
| `max-tokens` | `'5'` | How many distinct mints to scan per run (1–25). The rest are counted as skipped. Keeps a giant lockfile diff from hammering the free APIs. |
| `diff` | `''` | Extra diff to scan: a path to a `.diff`/`.patch` file in the workspace, or the diff text itself. Only added lines are read. |
| `allowlist` | `''` | Mints that are known and expected (USDC, USDT, wrapped SOL…). Still scanned and reported, but never fail the run. |
| `scan-changes` | `'true'` | Read the diff, PR title/body and commit messages of the run that triggered the workflow. |

Mint addresses only — tickers such as `BONK` are ambiguous and are rejected in the `tokens` input
(use the mint). Base58 strings of 32–44 characters are the only thing considered; known Solana
program addresses (system program, SPL Token, Token-2022, ATA, Metaplex, …) are filtered out.

### Stablecoins keep their mint authority

USDC and USDT on Solana both have an **active mint and freeze authority** — that is how the issuer
mints and redeems, and RugCheck still scores them `1/100 LOW`. So `fail-on-mint-authority: true`
fails on them by design. If your repository mentions stablecoins, list them in `allowlist`
(or keep the gate at `false`):

```yaml
with:
  fail-on-mint-authority: "true"
  allowlist: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v, Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB
```

The gate is for token lists where a mint authority is never acceptable — memecoin payoff configs,
token registries, airdrop lists.

## Outputs

| Output | Example | Description |
| --- | --- | --- |
| `scanned` | `1` | Number of addresses scanned (including the ones that turned out not to be a listed token) |
| `mints` | `DezXAZ…pPB263` | Comma-separated mints that were scanned |
| `active-mint-authority` | `…` | Mints whose mint authority is still active |
| `high-risk` | `…` | Mints graded high risk (score ≥ 70 or flagged rugged) |

```yaml
- id: scan
  uses: ij8055563-wq/auto-cat/action@action-v1
- if: steps.scan.outputs.active-mint-authority != ''
  run: echo "::error::a token in this change still has a mint authority"
```

## How the diff is found

1. `GITHUB_TOKEN` → `GET /repos/{repo}/pulls/{n}` (or `/commits/{sha}`) with the `v3.diff` media type.
   Exact PR diff, works on a shallow checkout and on fork PRs.
2. `git diff` — the merge base for a `pull_request` event, `before..after` for a push, then
   `HEAD^..HEAD` and `git show HEAD`.
3. Only added (`+`) lines are read, so a plain `git diff` from anywhere works.

If none of that is available the action says so in the summary and still scans the PR title, body
and commit messages. Give it `tokens` or `diff` to check something specific.

## Run it locally

```bash
git clone --depth 1 https://github.com/ij8055563-wq/auto-cat.git
node auto-cat/action/index.js DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263
```

With no arguments it reads the `INPUT_*` environment variables like the runner does; the report
goes to `$GITHUB_STEP_SUMMARY` when set and to stdout otherwise. To check a diff file:

```bash
node index.js --help
INPUT_DIFF=changes.diff node index.js
```

## How it works

Zero dependencies — Node's built-in `fetch` only, about 1 KB of runtime code per scan.

1. Extract every base58 32–44 char candidate from the added lines, PR text and `tokens` input and
   drop known program addresses.
2. For each mint, call three free endpoints in parallel (three mints at a time):
   `api.dexscreener.com/latest/dex/tokens/{mint}`, `api.rugcheck.xyz/v1/tokens/{mint}/report`, and
   `getAccountInfo` on a Solana RPC for the mint account itself.
3. The authorities come from the mint account — an 82-byte read of the chain, not a third party's
   cache; RugCheck is the fallback if the public RPC is rate-limited (override the endpoint with the
   `SOLANA_RPC_URL` environment variable). Market numbers come from DexScreener, risk, LP and holder
   numbers from RugCheck, merged with the same rules as the [`autocat-scan` CLI](https://github.com/ij8055563-wq/auto-cat/tree/main/cli): the deepest
   pool sets the price, volume and liquidity are summed over every Solana pair, LP lock is weighted
   by pool USD.
4. Render the markdown table and details, write the job summary, set the outputs, annotate findings.

A scan is typically **0.4–2 s per token** against the live APIs. No key, no signup, no rate-limit
account — the free endpoints are public; `max-tokens` caps how many calls one run makes.

## Tests

```bash
cd action
node test.js
```

Eleven tests, 100 assertions, about 10 s: diff extraction (added lines only, dedupe, file labels,
program filter, 45-char base58 run), input parsing, SPL mint-account decoding, a **live BONK scan**,
the `fail-on-mint-authority` threshold, markdown rendering, the summary/output wiring with a stubbed
network, the allowlist, a `diff` file input, and a real `git` push event plus the PR fallback in a
throwaway repository.

## Privacy and safety

The action reads token mint addresses and public on-chain data. It never asks for a wallet, a seed
phrase or a private key, holds no funds and cannot sign anything. The only network calls are
DexScreener and RugCheck for the mint you gave it (plus the GitHub API for your own diff). The
report is written only to the workspace and the job summary.

## Disclaimer

Public on-chain data for informational purposes only. Not financial advice, not an audit and not a
guarantee: a low risk score does not mean a token is safe. A green check does not make a token
legitimate — read the address.

## License

MIT © AutoCat — [autocatsol.com](https://autocatsol.com) · [@autocat_ai](https://x.com/autocat_ai)
