# AutoCat ($AUTOCAT) — Free Solana AI Terminal

**176+ free tools for reading Solana on-chain data in your browser: whale flow, a holder cluster bubble map, an early sniper & dev exit tracker, a wallet win-rate X-Ray, a live whale & price alert radar, a strategy backtester, a 3-second rug check, a wallet funding tracer, an accumulation-versus-distribution score, an organic-versus-wash split, an alert rule builder, 1v1 token battles and a $10K paper-trading arena.**

No paywall. No sign-up. No wallet connection. Every number comes from free public APIs and is read client-side.

The same reads also run in a terminal — **`autocat-scan` CLI v1.0.0**, one command, zero dependencies — inside an AI client through **`autocat-mcp`**, a free read-only MCP server for Claude Desktop, Cursor and Windsurf — and behind the page sits a static site of **2495 indexed pages**.

**[▶ Open the live 176-tool terminal → autocatsol.com](https://autocatsol.com/)**

[![Live](https://img.shields.io/badge/live-176%20tools%20%C2%B7%20autocatsol.com-14F195?style=flat-square)](https://autocatsol.com/)
[![1-second demo](https://img.shields.io/badge/demo-1%E2%80%91second%20AI%20scan-5AC8FA?style=flat-square)](https://autocatsol.com/ai.html)
[![Bookmarklet](https://img.shields.io/badge/install-1%E2%80%91click%20bookmarklet-FFD66E?style=flat-square)](https://autocatsol.com/bookmarklet.html)
[![CLI](https://img.shields.io/badge/cli-autocat--scan%20v1.0.0%20%C2%B7%200%20deps-2EA44F?style=flat-square)](https://autocatsol.com/cli.html)
[![Chrome extension](https://img.shields.io/badge/chrome%20extension-v1.0.0%20%C2%B7%20no%20permissions-4285F4?style=flat-square)](https://autocatsol.com/ext/privacy.html)
[![GitHub Action](https://img.shields.io/badge/github%20action-solana--scan%20v1%20%C2%B7%200%20deps-2088FF?style=flat-square)](action)
[![Chain](https://img.shields.io/badge/chain-Solana-9945FF?style=flat-square)](https://solscan.io/token/D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump)
[![Languages](https://img.shields.io/badge/languages-7-FFD66E?style=flat-square)](https://autocatsol.com/)
[![Privacy](https://img.shields.io/badge/privacy-no%20account%20%C2%B7%20no%20wallet%20connect-7C749B?style=flat-square)](https://autocatsol.com/privacy.html)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

## Two doors for people who are not developers

Neither one asks for a wallet, an account or a single line of code:

- **[🧸 Easy tools — autocatsol.com/easy/](https://autocatsol.com/easy/)** — 12 everyday jobs written in plain words: shrink a photo, make a QR code, count characters, split a bill, generate a password, convert units, work out a date, a percentage, a loan, a BMI, a time zone or a tip. Each one runs inside the tab and nothing is uploaded.
- **[🤖 @autocat_sol_ai_bot on Telegram](https://t.me/autocat_sol_ai_bot)** — paste a coin's address into a chat and it answers with one colour and one sentence: 🟢 no known red flag · 🟡 the maker still holds a lever · 🔴 do not buy from this screen. Free, 30 commands, no wallet connection.

## Five ways in — every one free, none needs a wallet

| Way in | What it is | Open it |
| --- | --- | --- |
| **▶ Live 176-tool terminal** | The whole toolkit on one static page: 152 browser desks plus the bot's 30 Telegram commands. Paste a CA or a wallet and the read is drawn in front of you. | [autocatsol.com](https://autocatsol.com/) |
| **⚡ 1-second demo** | `/ai.html` — a short, policy-clean tour of the 61 AI research and data-analytics tools. One input, one press, the answer, then the full terminal is one click away. | [autocatsol.com/ai.html](https://autocatsol.com/ai.html) |
| **🔖 1-click bookmarklet** | A one-line JavaScript bookmarklet: drag it to your bookmarks bar, press it on any token page (DexScreener, pump.fun, Solscan…) and the free scan opens with that address filled in. No extension, no install. | [autocatsol.com/bookmarklet.html](https://autocatsol.com/bookmarklet.html) |
| **🧩 Chrome extension v1.0.0** | **AutoCat Quick Tools** — a 380-pixel popup, Manifest V3, **`"permissions": []` — it asks for nothing**, zero network code, zero storage, zero data collected. JSON format/minify/sort, UTF-8-safe Base64, Unix time, and a Solana contract address that opens the free scan. | [Policy /ext/privacy.html](https://autocatsol.com/ext/privacy.html) |
| **⌨️ `autocat-scan` CLI v1.0.0** | The terminal way in: `npx https://github.com/ij8055563-wq/auto-cat/releases/download/cli-v1.0/autocat-scan-1.0.0.tgz $MINT` runs it off the 14 KB release tarball with nothing left installed, `npm i -g` the same tarball makes it a command, and `npx github:ij8055563-wq/auto-cat $MINT` always runs main. Price, market cap, 24h volume, liquidity, holders, mint & freeze authority, LP locked, top holder and RugCheck's 0–100 risk score in one screen; `--json` for pipelines and exit codes for scripts. Zero dependencies — Node 18.17+ and nothing else. | [autocatsol.com/cli.html](https://autocatsol.com/cli.html) · [`cli/`](cli) |

## MCP server — ask Claude Desktop, Cursor or Windsurf about a Solana token

**`autocat-mcp`** is a free, read-only Solana MCP server: add one block to the client's config and the AI reads the chain itself instead of guessing. Three tools — `scan_solana_token` (price, market cap, FDV, liquidity, volume, holders, mint & freeze authority, LP locked, top holder, RugCheck score with every open flag), `get_autocat_tools_info` (the 176-tool suite, the ten Live 19 suites, the CLI, the widget and the badge) and `check_solana_error_hint` (50 decoded Solana errors, each with the fix). Zero dependencies, no API key, no sign-up, no wallet, MIT — every tool is annotated `readOnlyHint: true`, so it cannot sign, send or move anything. Setup for all five client paths, a real BONK reply and the raw JSON-RPC shape are on [/mcp.html](https://autocatsol.com/mcp.html); the server itself is in [`mcp/`](mcp).

Install line — the `mcp-v1.0` release tarball, no clone and no `npm install` (`autocat-mcp` is not on the npm registry yet):

```json
{ "mcpServers": { "autocat": { "command": "npx", "args": ["-y", "https://github.com/ij8055563-wq/auto-cat/releases/download/mcp-v1.0/autocat-mcp-1.0.0.tgz"] } } }
```

## GitHub Action — catch the rug in the pull request that adds it

`autocat-scan-action` is the same read wired into CI. Every Solana mint address a pull request or push
adds — in the diff, the PR text or a commit message — is scanned with DexScreener and RugCheck, and
the answer lands in the job summary as a table: price, liquidity, mint & freeze authority, LP locked,
top holder and the RugCheck risk score. Zero dependencies, no API key, no wallet, read-only;
`fail-on-mint-authority: "true"` turns an active mint authority into a red check.

`.github/workflows/solana-check.yml` — ten lines, in any repository that touches a mint:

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

The source is in [`action/`](action) with its own MIT LICENSE and its own tests; the tag is
[`action-v1`](https://github.com/ij8055563-wq/auto-cat/releases/tag/action-v1) and `@main` always runs
the latest commit. The landing page — the ten-line workflow to copy, a real BONK summary, the
`fail-on-mint-authority` gate and the stablecoin allowlist, each shown as it actually output — is
[/action.html](https://autocatsol.com/action.html). Inputs, outputs, the stablecoin allowlist and the
diff fallbacks are in [`action/README.md`](action/README.md).

## The 176 tools, by category

**176 = 24 Telegram command cards + 52 classic browser desks + 100 Live 19 suite tools.** The bot's menu lists 30 commands: the six with no desk card — `/invite`, `/invites`, `/tools`, `/ca`, `/site` and `/faq` — are invite mechanics and site doors rather than desks. The categories below are the navigation the site uses, so the table doubles as a map of the page.

| Category | What it answers | Representative tools |
| --- | --- | --- |
| 🔍 **On-chain contract & scan** | Can this mint take my money, and what does the contract itself allow? | AI Scanner 2.0 (0–100 score, S–F grade, one sentence), Bundle X-Ray, dev history & rug radar, Token Authority & LP Lock deep audit, Token-2022 extension audit, dilution & FDV unlock radar, wash-trade detector |
| 🐋 **Whale & wallet behaviour** | Who is holding, who funded them, and are they buying or leaving? | Whale & smart-money flow ($500+ prints), holder cluster bubble map, wallet win-rate & dump-habit X-ray, wallet funding tracer, wallet link tracer, copy-trader finder, sybil & airdrop clusters, smart-money timeline, diamond-vs-paper-hands index |
| ⚔️ **Radars & launches** | What just opened, what is about to graduate, what is moving now? | New pool sniper, graduating race, hot pool radar & theme heatmap, early sniper & dev exit tracker, whale & price alert radar (30-second checks), large-sell radar, post-graduation gems |
| 📊 **Signals (Live 20)** | What is the tape saying across timeframes, and where is the risk line? | Smart Money Entry, Multi-Timeframe Momentum, Liquidity & Rug Warning (seven checks), Breakout & Volume Spike, Take-Profit / Risk Zone |
| 💧 **Liquidity & execution math** | What does my own order do to the pool, and what will the exit cost? | Exit liquidity ($100 / $500 / $2,000 sell), slippage & price-impact simulator, whale exit & break-even simulator, MEV / sandwich scanner, multi-DEX liquidity & arbitrage radar, five-token risk matrix, priority fee & congestion, volatility-aware DCA planner, take-profit ladder |
| 🎮 **Simulators & research** | How would this have gone, and where is the receipt? | $10K paper-trading arena, 1:1 token battle, strategy backtester & TP/SL lab, AI trade journal, one-click research report (.md / .json), fear & greed, upside simulator |
| 🧪 **Live 19 lab (100 tools)** | Ten searchable suites of ten, one CA lighting all of them. | 🔬 Token forensics · 💧 Liquidity & pool depth · 📈 Momentum & volume · 🐋 Whale & wallet behaviour · 🛡️ Security & contract guard · 🧮 Trading & execution math · 🎯 Valuation & mcap targets · ⚡ Solana network & microstructure · 🧯 Portfolio & risk control · 📤 Export, alerts & benchmarks |
| 🤖 **Telegram bot (30 commands)** | The same reads in chat, no browser. | `/check`, `/analyze`, `/signal`, `/whale`, `/meta`, `/graduating`, `/wallet`, `/rent`, `/trending`, `/call`, `/ask`, `/links` |

## The static site behind the terminal — 2495 pages

`sitemap.xml` lists **2495 pages**, all static, no build step:

| Family | Pages | What it is |
| --- | --- | --- |
| `/scan/` | 289 + hub | One page per token with the reads for that mint, plus the searchable scan index |
| `/glossary/` | 60 + hub | Solana term by term, from bonding curve to Token-2022 |
| `/errors/` | 120 + hub | Explorer, wallet, RPC and Anchor error messages in plain language, plus the browser, build and cron messages the `/dev/` tools answer and the errno layer under them (ENOEXEC, ENOTDIR, EROFS, EXDEV, EADDRNOTAVAIL, ENETUNREACH, SQLITE_BUSY, ENOSPC, EPIPE, EMFILE) |
| `/compare/` | 31 + hub | Head-to-head tool comparisons |
| `/alternatives/` | 115 + hub | Free alternatives for the jobs where the incumbent asks you to upload, sign up or hold an API key — PDF, JSON, timestamp, regex, Base64, diff, images, QR, JWT, cron, SQL, UUID, Markdown, word count, CSV, password, time zone, units, BMI, UTM, date, colour, FDV, Base58, priority fee, percentage, loan payment, compound interest, tip split, Pomodoro timer, slippage, Solana rent, file checksum, WebP, PDF page removal, JSON minify, JSON diff, cron builder, character limit, image to Base64, Markdown to HTML, MB to GB, TDEE, colour shades, vCard QR, regex replace, SQL minify, UTM decode, current time in a city, loan payoff, date to epoch, URL encode, text SHA-256, image resize, random string, JWT expiry, exact age, market cap, percent off, doubling time, SOL to lamports, compute unit limit, 50-minute timer, rent split, slippage tolerance, keyword density, email regex, UUID validation, PNG to JPG, SMS QR, a Solana address check, base58 keypair bytes, pyeong, a patch export, the current epoch, splitting a PDF into pages, VAT added or removed, a due date 280 days out, Excel cells to JSON, an APR as an APY, a diff past its whitespace, a ten-minute timer, a QR code on a tagged link, keys sorted before a comparison, a six-digit PIN, a calorie deficit, a cron time zone, a car payment, a tab-separated file, a Bearer token, a pool fee tier, a diluted stock market cap, the tip basis, a lamport in dollars, a markdown cheat sheet you can paste into, a PDF page extraction, an ISO 8601 date, a phone-number pattern, an every-five-minutes cron, a weight range for a height, the UTM parameter list, a token unlock, a five-minute timer, UTC to KST and a Solana transaction fee |
| `/guides/` | 47 + hub | Long-form research guides and developer workflows |
| `/ko/ /ja/ /zh/ /es/ /fr/ /de/ /pt/ /tr/ /vi/ /id/ /hi/ /tl/guides/` | 93 | the same guides translated across twelve languages (90 pages), plus six Korean developer guides |
| `/qa/` | 1600 + hub | One page per question, answered in three lines and then shown with the code, the number or the measured output behind it: cron fields, 401 against 403, JSON precision, JWT and alg:none, CSV quoting, NULL sorting, HTTP ranges, exit codes, errno, signals, regex backtracking, prototype pollution, Buffer pools, path resolution, pipelines, git reset, WAL checkpoints, dict iteration, JSON escapes, symlink targets, a shallow Object.freeze, a require cache, shallow against deep copy, an empty bash array, a stash without -u, UNIQUE columns full of NULLs, Expect: 100-continue, hard links after rm, write() returning false, Solana and crypto wallet errors, and thirty Chrome, Edge and Windows errors: ERR_CONNECTION_TIMED_OUT, ERR_SSL_PROTOCOL_ERROR, DNS_PROBE_FINISHED_NXDOMAIN, STATUS_ACCESS_VIOLATION, Aw Snap, Your connection is not private, ERR_CACHE_MISS, ERR_TOO_MANY_REDIRECTS, WebGL, microphone/camera permissions, a failed download, a corrupted extension, localStorage quota, ERR_CONNECTION_RESET, the Korean IME and full-width characters, a stuck Ctrl key, 0x80070005, 0x80070002, 0x800f0922, SFC/DISM, the FAT32 4 GB limit, a file in use, 0xc000007b, 0xc0000142, SmartScreen, the User Profile Service, printer 0x0000011b, 0x800704cf and a write-protected disk, then Phantom and Ledger, MetaMask, exchanges, Bitcoin, DEX, L2 bridge, approval, hardware wallet, seed-phrase and security errors |
| `/cheatsheets/` | 40 + hub | One page per subject for a developer long-tail search: TypeScript, Python, curl, Linux, Git, Docker, SQL, Bash, cron, regex, JWT, Base64, time, HTTP, SemVer, ISO 8601, CSV, shell quoting, jq, OpenSSH, Docker Compose, journalctl, OpenSSL x509, tar and gzip, psql, chmod, sed, find and xargs, HTTP security headers, nginx config, awk, grep, sort/uniq/cut, git rebase and bisect, ssh tunnelling, ffmpeg, venv and pip, IPv4 subnets, npm, redis-cli — the tables, the traps, and the free tool that applies each one |
| Top level | 9 | the terminal, about, contact, bookmarklet, `/cli.html`, the guides hub, privacy, terms and the whitepaper |
| `/badge/` | 1 | the embeddable "checked by AutoCat" badge for other sites |

---

## One search box, and the tools you already used

Two small first-party files sit in front of the site's thousand pages. Neither
needs an account, a cookie, a request or a third party, and both are
progressive: with the script blocked, every page is exactly what it was.

**`/assets/js/tool-search.js` — the box at the top of `/`, `/dev/` and
`/easy/`.** One rounded bar, centred in the hero on the home page and under the
opening line on the two hubs, with `🤖 Ask Bot` beside it (the free Telegram bot,
opened in a new tab). Typing three letters of a job lists up to eight matching
pages from the 1,005 this site serves — the title, the kind of page, and the
address it opens — with the keyboard (↑ ↓, Enter, Esc) or the finger. The index
is embedded in the file, so the first keystroke is answered from memory rather
than from a request: `tools/build-search-index.js` writes it from `sitemap.xml`
and each page's own `<title>`, and `--check` fails the suite if it drifts. A
finished tool page (`/dev/…`) outranks an article that mentions the same word,
and the ten localised editions come back only when nothing English matches.

**`/assets/js/pin-recent.js` — My toolbox.** Open any of the 32 `/dev/` tool
pages and it joins `Recent` (six, newest first); press `☆ Save` on the page, or
`★` on a card on `/dev/`, and it joins `Saved` (eight) and stays. On `/`,
`/dev/` and `/easy/` both rows print as chips under the search box — and are not
printed at all until one of them has something in it, so a first visit looks
exactly as it did before. Everything lives in two localStorage keys on the
device (`autocat_recent_tools`, `autocat_fav_tools`); the single key the old
2026-12-10 strip used (`autocat.tools.v1`) is read once, merged and removed, so
nobody loses a star. The chips link the canonical, extension-free address
(`/dev/pdf-merge`, not `.html`).

All of it is one line of HTML per page, added by `tools/patch-my-toolbox.js`
(idempotent, `--check`): `tool-search.js` + `pin-recent.js` on the three hubs,
`pin-recent.js` on the 32 hand-written tool pages. `tests/my-toolbox-search.test.js`
holds the behaviour down — it runs both files in a headless DOM, types into the
box and presses the star.

---

## What it does

AutoCat is a static site — the terminal page, 2495 indexed pages around it, a Telegram bot and the `autocat-scan` CLI — that turns public Solana data into a readable receipt for any token or wallet. You paste a contract address or a wallet address; the page fetches the public report, the market tape and the on-chain history, and draws it.

| Tool | What you get |
| --- | --- |
| 🔍 **AI Scanner 2.0** | A 0–100 score, S–F grade and one plain sentence from RugCheck + DexScreener + GeckoTerminal in ~3 seconds |
| 🧊 **Bundle X-Ray** | Same-slot buy bursts, top-10 concentration and an insider/bundle badge |
| 🕸️ **Holder Cluster Bubble Map** | RugCheck's insider graph plus a public-RPC funder read, drawn as an interactive map of who holds with whom |
| 🎯 **Early Sniper & Dev Exit Tracker** | The dev's remaining bag vs. its last transactions, what RugCheck's insider networks took at launch and still hold, and buy/sell pressure on 5m / 1h / 24h |
| 🧠 **Wallet Win-Rate & Dump Habit X-Ray** | Any wallet's closed positions, win rate, median hold, quick flips and realized SOL — graded **Diamond / Flipper / Dumper / Fresh** |
| 🕵️ **Dev History & Rug Radar** | Serial-deployer detection from the creator's other mints |
| 🐋 **Whale & Smart-Money Flow** | $500+ prints, buy/sell pressure per window, holder concentration with the pool stripped out |
| 🎯 **Take-Profit Ladder** | Entry cap + size → three sells per target, priced from the live supply |
| 💧 **Exit Liquidity** | What a $100 / $500 / $2,000 sell actually does to the pool |
| 🛡️ **Survival & Graduation Odds** | A 7-day survival read from LP locks, authorities, holders and wash index |
| 🔎 **Wash-Trade Detector** | Organic vs. bot volume, cross-checked against real prints |
| ⚡ **New Pool Sniper** | Pools that opened minutes ago, filtered on mint, freeze and liquidity |
| 🏁 **Graduating Race** | pump.fun curves at 80–95% bonded, drawn as a live race |
| 🔥 **Hot Pool Radar & Theme Heatmap** | Where the volume and the money rotation are right now |
| 📡 **Smart Money Timeline** | Every swap a wallet makes, read from the transaction itself |
| 🛡️ **Wallet Audit** | Frozen accounts, live mint/freeze authority, dead markets, dust rent |
| 🔗 **Wallet Link Tracer** | Two wallets, one shared funder? A High / Medium / Low verdict |
| 💎 **Post-Graduation Gems** | Graduated tokens still alive, filtered on cap, liquidity and real 1h tape |
| 🔔 **Whale & Price Alert Radar** | Price breakouts, volume surges, block-size fills and dev exits, checked every 30s with a top toast, a browser notification and a dated log — the list saved in your browser |
| 🧪 **Strategy Backtester & TP/SL Lab** | Your size, one entry or 3× DCA, a take-profit and a stop walked candle by candle over real GeckoTerminal OHLCV — return, final value, max drawdown and the equity curve |
| 🕵️ **Copy-Trader Finder** | Any wallet's last transactions scored on win rate, hold time and sample size, one tap to save it to a copy list |
| 🔓 **Dilution & FDV Unlock Radar** | Total supply and mint/freeze authorities from the chain against FDV and market cap — a 0–100 dilution score |
| 💧 **Slippage & Price Impact Simulator** | Constant-product impact from the real pool liquidity, the slippage to sign and how many slices a big order needs |
| 📊 **Five-Token Risk Matrix** | 1h / 6h / 24h moves, volume-to-liquidity ratios and cap share side by side, with a concentration score and a direction-agreement grid |
| 🤖 **AI Trade Journal** | Log closed trades or import a wallet X-Ray: win rate, win/loss ratio, best and worst, and a review that names overtrading and missed stops |
| 🕵️ **Bundler & Fresh-Wallet Forensics** | The launch pool read transaction by transaction: same/consecutive-slot buy clusters, fresh-wallet share, a shared funder and a 0–100 bundle risk |
| 🔓 **Token Authority & LP Lock Deep Audit** | Mint/freeze authority, mutable metadata, transfer fee, permanent delegate and hook from the mint itself, plus LP lock, top-10 concentration and the creator bag — a 0–100 safety score |
| ⚡ **MEV / Sandwich Scanner** | Pool depth against turnover, average fill and short volatility — a Low/Med/High exposure score and the slippage a front-run would try to take |
| 🌊 **Multi-DEX Liquidity & Arbitrage Radar** | Every Solana pool for one mint with price, liquidity, 24h volume, the gap against the cheapest pool and the best buy → sell route after fees |
| 🧮 **Whale Exit & Break-Even Simulator** | Real top holders against real pool reserves under x·y=k: each holder's sell impact, the top-five exit, and the price your own buy must reach to break even |
| ⚡ **Priority Fee &amp; Congestion** | Normal / Fast / Turbo from the RPC's recent fees at 200k CU, with live TPS and a congestion band |
| 🎯 **Sybil &amp; Airdrop Clusters** | Top wallets grouped by when each first touched the chain — a same-90-second birth cluster and its supply share |
| 📈 **Perp Funding &amp; Overheat** | Annualised funding and long-account share for SOL and the big memes, scored into one heat |
| 🔄 **Multi-DEX Pool Share &amp; Arbitrage** | Every pool's dollar share, the widest price gap and what survives a 0.6% round trip |
| 🛡️ **Token-2022 Extension Audit** | Transfer fee, permanent delegate, transfer hook, frozen default state and close authority read off the mint |
| 🔥 **Viral &amp; Trade Velocity** | 5m/1h/6h/24h tape converted to per-hour rates, acceleration multiples and a 0–100 score |
| 💎 **Diamond vs Paper Hands** | Buy/sell dollar balance, turnover and fill size against pool depth → a 0–100 hands index |
| ⏱️ **Volatility-Aware DCA Planner** | 3–5 tranches spaced by realized hourly volatility, with the weighted average entry |
| 🌐 **Beta vs SOL** | Hourly beta, correlation and R² against SOL's deepest pool |
| 📋 **One-Click Research Report** | Every read on one page: copy the markdown or save .md / .json |
| ⚔️ **1:1 Token Battle** | Two CAs, five axes, one winner |
| 🎮 **$10K Paper Arena** | Virtual USDC, live BTC / SOL / $AUTOCAT prices, a leaderboard, zero risk — and a **40-tick mini chart** of the coin you picked (a neon price line, the area under it, your average entry as a dashed line, and a silence longer than 90 seconds breaking the line instead of drawing across it) |
| 🤖 **Telegram bot** | The same reads in chat: `/check`, `/signal`, `/wallet`, `/whale`, `/graduating` and more |

Plus the supporting panels: Fear & Greed, an upside simulator, a raid-ment generator, a signal scorecard that grades the bot's own calls, and a no-login watchlist.

And one thing for the people who only want one answer: a ten-question **FAQ** (free or not, wallet or not, where the data comes from, what `unknown` means, the CA and the official channels, the bot, phone vs desktop, accuracy, the `/scan` pages, impersonators), with a **Copy CA** button under the contract-address answer and a 🐱 button in its footer that opens `@autocat_sol_ai_bot` in Telegram. The floating **🐱 AI helper** that used to sit in the bottom-right corner — a client-side intent engine over the page's own tool index — was removed on 2026-12-18 at the owner's request; the search bar at the top of `/`, `/dev/` and `/easy/` is the one door now, with its 🤖 Ask Bot button beside it.

## Seven languages

The whole page — navigation, panels and generated copy — ships in **English, Korean, 日本語, 中文, Español, Tiếng Việt and Bahasa Indonesia**. The choice is remembered in `localStorage`; `?lang=ko` deep-links it.

## How it works

- **Client-side only.** The page is static HTML + vanilla JavaScript. There is no backend for the tools, no database of users, no account.
- **Free public data.** [RugCheck](https://rugcheck.xyz) reports and insider graphs, [DexScreener](https://dexscreener.com) pairs and trades, [GeckoTerminal](https://www.geckoterminal.com) pools, [Jupiter](https://jup.ag) holdings, public Solana RPC nodes, and Alternative.me's Fear & Greed index.
- **Honest gaps.** When a free feed rate-limits, blocks or simply has no data, the panel says so and names the missing field. It never prints a made-up zero.
- **Nothing signed.** No wallet is connected, no private key is requested, no transaction is ever signed by the page.

## Contract & official links

- **CA:** `D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump` — the only official address. Verify it in the footer of the site and in the bot's `/links`.
- **Site:** https://autocatsol.com/
- **Telegram bot:** https://t.me/autocat_sol_ai_bot
- **Community:** https://t.me/autocat_sol · https://x.com/autocat_ai
- **Guides:** [AI & On-Chain Research Guides](https://autocatsol.com/guides/) — whale flow, a 12-point rug checklist, bundle/sniper detection, paper-trading risk
- **1-second demo:** https://autocatsol.com/ai.html
- **1-click bookmarklet:** https://autocatsol.com/bookmarklet.html
- **Chrome extension v1.0.0 (AutoCat Quick Tools):** https://autocatsol.com/ext/privacy.html — `"permissions": []`, no network code, no storage, no data collected; the earlier v1.0 build is still on the [ext-v1.0 release](https://github.com/ij8055563-wq/auto-cat/releases/tag/ext-v1.0)
- **CLI `autocat-scan` v1.0.0:** https://autocatsol.com/cli.html — source in [`cli/`](cli), release [cli-v1.0](https://github.com/ij8055563-wq/auto-cat/releases/tag/cli-v1.0), MIT, zero dependencies
- **License:** [MIT](LICENSE)
- **Legal:** [Privacy Policy](https://autocatsol.com/privacy.html) · [Terms of Service](https://autocatsol.com/terms.html)

## Repo layout

```
index.html          the whole terminal (one page, no build step)
assets/js/          the desk scripts the terminal loads (live4 … live20, arena, suites)
assets/js/tool-search.js   the top search box and its 1,005-page index (built by tools/build-search-index.js)
assets/js/pin-recent.js    My toolbox — recent and saved tools, localStorage only
assets/img/         the home art, served as WebP
ai.html             the 1-second demo / AI research entry
cli.html            the autocat-scan CLI page
cli/                autocat-scan v1.0.0 — bin, lib, tests, its own MIT LICENSE
mcp.html            the autocat-mcp install sheet (Claude Desktop · Cursor · Windsurf)
mcp/                autocat-mcp v1.0.0 — stdio server, three tools, its own MIT LICENSE
action/             autocat-scan-action v1.0.0 — the GitHub Action (node24), its own MIT LICENSE
action.html         the GitHub Action landing (ten-line workflow, a real job summary, the gate)
bookmarklet.html    the free 1-click check bookmarklet (one line of JS, no extension)
bookmarklet.css     the styles that page adds
whitepaper.html     the project whitepaper
guides.html         the research guide hub (the 42 guides live in guides/)
about.html · contact.html · privacy.html · terms.html   the trust pages
legal.css           shared style for the static pages
ext/                the Chrome Web Store privacy policy for the extension (/ext/privacy.html)
scan/ · glossary/ · errors/ · compare/ · guides/ · alternatives/   the generated pages
ko/ ja/ zh/ es/ fr/ de/ pt/ tr/ vi/ id/guides/   the translated guides
i18n/               the six translation dictionaries the terminal loads
badge/              the embeddable "checked by AutoCat" badge page
sitemap.xml · robots.txt · rss.xml · llms.txt · version.json   crawl, feed and build stamps
_headers            Cloudflare Pages response headers — noindex on the three repository files
_redirects          Cloudflare Pages redirects — one 308 from the old guides.html to /guides/
tests/              node test suite (no dependencies)
LICENSE             MIT
```

## Run it locally

```bash
git clone https://github.com/ij8055563-wq/auto-cat.git
cd auto-cat
python3 -m http.server 8080
# open http://localhost:8080
```

The tools call public APIs from your browser, so they need an internet connection — no keys, no config.

## Tests

The maths lives in marked blocks inside `index.html` and `assets/js/*.js`; the test suite cuts those blocks out and feeds them the shapes the real APIs return.

```bash
node --test tests/*.test.js     # all 115 files, 126 tests; ~40 s, no network, no dependencies
node tests/arena-chart.test.js   # one file on its own
node --test                      # that suite plus the CLI's and the MCP server's own: 133 in all
```

**115 test files, 126 tests.** They cover the tool maths (`live11`–`live20`, `whale-cluster`), the paper-trading mini chart (`arena-chart`), `live19-smart-search` (the `#l19Search` box: stop-words, Korean particles, bilingual synonyms, edit-distance typos, `/dev/` and `/easy/` pages in the pool, ✨ Best match reasons, example chips and Enter-to-open, run against the shipped script and a stub DOM), `live19-ai-qa` (the same box's Gemini AI Q&A: the ✨ Ask AI button and #l19Ai answer card, questions routed on Enter while plain tool queries still open the #1 tool, HTML-escaped answers with Related pages buttons from the local matches and 420 `/qa/` + `/errors/` pages, the 6 s timeout and the fallback to local results on 503/502/bad JSON/bot-worker reply, the pages.dev second endpoint, and no token in the shipped script), `api-ask-function` (the `functions/api/ask.js` Pages Function proxy: env.GEMINI_RELAY_TOKEN sent only as `X-Relay-Auth` to the relay `/ask`, validation, 503 when unset, 502/504 on relay failures, CORS for autocatsol.com/www/pages.dev, the 30-per-minute per-IP throttle), and every page family: `/scan/`, `/glossary/`, `/errors/`, `/compare/`, `/guides/` and the 96 translated guides, `/cheatsheets/` (the hub and its fifty-one sheets, each one checked for the head a search result reads, the three-line answer, the FAQPage that asks exactly what the page prints, and the tool it links), the trust pages, `/bot.html`, `/mcp.html`, the sitemap's 2495 URLs and the one page kept out of them on purpose (`action.html`), the i18n split, the WebP assets, the OG cards, the FAQ and the removal of the old floating helper, `home-scans-collapse`, which holds the home page's folded 279-scan row, and `scan-ca-deeplink`, which runs the `/scan/` hub's `?ca=`/`?mint=` handoff against a fake location: a 32–44 character base58 mint goes to `/?ca=` with its fragment kept and nothing else forwarded, anything else (a ticker, 31 or 45 characters, the base58-excluded `0`, `O` and `l`, a protocol-relative host or an absolute URL) leaves the grid alone, and the handoff is a same-origin path through `location.replace` rather than an assigned `href`. `dev-uuid-hash-v1` is the 2026-12-12 fix to the UUID reader on `/dev/uuid-hash.html`: its v1 `time_low` was built with a signed `<<`, so any v1 whose first byte was `0x80` or more lost 2^32 ticks (429,496.7 ms) — the test lifts the served engine out and reads fixtures at `0x00`, `0x66`, `0x7f`, `0x80`, `0xc3` and `0xff`, two of them from Python's `uuid.uuid1()`, back to the exact millisecond, plus a signed-shift control that proves those fixtures are the ones the old code broke over a two-year BigInt sweep, and a v7/v4 writer-reader round trip. `dev-tool-edge-cases` is the 2026-12-12 pass over four of those tools at the value a careful reader types: exactly 1 SOL printed as `1. SOL` because `toFixed`'s trailing zeros were stripped and the bare point left behind; Base58's decode cap of 512 characters sitting below the 699–700 its own encoder writes for 512 bytes, so the page refused its own output above 375 bytes; a size typed at the slippage page's own `maxSize` landing 1e-16 over the tolerance and being reported over it, with a total cost from 99.995% up printing `100.00%` on a trade that still returned something; and the FDV page printing `24,000,000% of total supply` without a word when the three supply fields were entered in different units. Each check lifts the served engine out of the HTML and runs it with a stub DOM, including the FDV page opened on the mismatched figures, where the warning has to be visible without a keystroke. `ext-privacy` holds the Chrome extension policy page against the package in `drafts/autocat-chrome-ext`: the four zeros, no analytics, no ad frame, no referral link, and a manifest that still declares no permission. `alternatives-pages` is the 2026-12-12 cluster guard: the one hundred and fifteen no-upload alternative pages and their hub against their data file — table shape and the rows that carry a vendor's published cap, the tool CTA resolving to a real `/dev/` page, the FAQPage schema asking exactly what the page prints, and the cluster inside sitemap.xml, llms.txt and the home footer row. `alternatives-batch5` is the guard for the ten pages added when the cluster doubled: their slugs on disk and self-canonical, no two of the twenty-five sharing a title, description or keyword, an account row on every new page whose own column says the account is never asked for, at least one source outside autocatsol.com in every sources block, the CTA opening the tool the data names, and the hub matrix carrying one existing file per page. `alternatives-batch7` is the same guard for the ten pages that took the cluster to forty-five — the second job on a tool that already served one: every slug in the data and on disk, no two of the forty-five sharing a title, description or keyword, an account row whose own column says the account is never asked for, an outside source with the check date in every sources block, the CTA and the tool card naming the same file, each tool then serving two or three jobs, and the hub matrix carrying forty-five rows with forty-five distinct job names. `alternatives-batch8` is the guard for the ten pages that took the cluster to fifty-five — the next question on a tool that already answered one: no two of the fifty-five sharing a title, description or keyword, an account row whose own column says the account is never asked for, two outside sources with the check date in every sources block, the CTA and the tool card naming the same file, no tool carrying a fourth job and every matrix row on a shared tool naming a different one, and the hub matrix, ItemList and llms.txt at fifty-five with the file inside both its raw and gzip budgets. `alternatives-batch9` was the guard for the ten pages that took the cluster to sixty-five — the next question on each of ten tools that had answered one: no two of the sixty-five sharing a title, description or keyword, an account row whose own column says the account is never asked for, two outside sources with the check date in every sources block, the CTA and the tool card naming the same file, each of the ten tools now carrying exactly two jobs while the three that already carried a third keep it, and the hub matrix, ItemList and llms.txt at sixty-five with the file inside both its raw and gzip budgets. `alternatives-batch10` is the guard for the ten pages that took the cluster to seventy-five — JSON to CSV, a percent change, a height in feet and inches, reading time, business days, a passphrase from the EFF list, a Wi-Fi code, a GFM table, a WCAG contrast check and a loan schedule: the same guards as batch nine, with the tool cap read on the whole cluster and the third-job arithmetic scoped to the pages that existed when the batch shipped. It also pinned the llms.txt format at that batch: seventy-five labelled links would have run 625 bytes past the raw 24 KB budget, so the section became one absolute URL per line (24,138 raw and 7,913 gzipped at the time). `alternatives-batch11` is the guard for the ten pages that took the cluster to eighty-five — keyword density in a draft, an email regex against real addresses, a UUID read for its version and variant, a PNG turned into a JPG, an SMS behind a QR code, a Solana address checked against the 32-byte rule, a base58 keypair turned into its 64 bytes, pyeong against square metres, a diff exported as a patch, and the epoch time right now: the same guards as batch ten, read on all eighty-five, with the tool ceiling raised to four jobs (five tools sit at four, eleven at three) because the four-job pages each answer a different search. It also pins the second llms.txt change: at eighty-five absolute URLs the list would have sat 401 bytes under the raw cap with nothing left for a later batch, so the section is now the hub URL plus one relative path per page — 22,848 raw and 7,964 gzipped against the 24,576 and 8,192 caps, with every path opening a page that carries its own title, description and schema. `alternatives-batch12` is the guard for the ten pages that took the cluster to ninety-five — splitting a PDF into one file per page, a VAT rate added or taken back out, the 280-day due date, the cells copied out of Excel, an APR turned into an APY, a diff that ignores whitespace, a ten-minute countdown, a QR code on a tagged link, keys sorted before a comparison and a six-digit PIN: the same guards again, read on all ninety-five, with the tool ceiling unchanged at four jobs (nine tools sit at four, thirteen at three, ten at two), and llms.txt's relative-path section measured at 23,277 raw and 8,071 gzipped against its 24,576 and 8,192 caps. `alternatives-batch13` is the guard for the ten pages that took the cluster to one hundred and five — a calorie deficit once maintenance is known, the hour a cron job fires in, the car payment behind a quoted month, a tab or a semicolon where the CSV page expects a comma, a Bearer token pasted with its prefix, what a pool's fee tier costs on your size, a diluted market cap from a share count, the tip basis above the tip arithmetic, a lamport in dollars and a markdown cheat sheet you can paste into: the same guards again, read on all one hundred and five, with the tool ceiling unchanged at four jobs (twelve tools sit at four, seventeen at three, three at two), and llms.txt's section compressed a third time — one absolute URL per page, then one relative path per page, then at one hundred and five pages a single comma-separated line of slugs under the hub URL, measured at 21,783 raw and 8,063 gzipped against the 24,576 and 8,192 caps, with every page still named the once. `generators-sync` pins the parts of the page templates a rebuild would otherwise undo (the folded footer row, the `/easy/` door in every nav, `rel="sponsored"` on the four referral desks, and the two hub FAQ blocks against the questions the pages print). `internal-circulation` holds the footer line every page family shares: one `ft-more` row that links the week 50 report, the bot, the CLI, the MCP server, the GitHub Action and the holder tools, generated by `tools/footer-more.js` in the reader's own language. `internal-link-audit` is the 2026-12-11 whole-site audit turned into a gate: from the file tree alone, with no browser and no network, it re-checks all 902 served pages — every internal href and every `#fragment`, every canonical, every og:image, hreflang and asset reference, and the sitemap's 909 URLs — in about two seconds, so a builder that writes a dead link, a broken social image or a sitemap row that disagrees with its page fails the suite instead of shipping. Its two canonical exceptions (`404.html`, `embed.html`) and the one indexable page kept out of the sitemap (`ai.html`) are stated in the file and re-checked there. `affiliate-coverage` holds the 2026-12-11 placement round: every one of the 902 served pages carries the four referral desks (Trojan → GMGN → OKX → Bybit, `rel="sponsored noopener noreferrer"`, target `_blank`, the `Referral` tag and the commission sentence in the page's own language) or it is one of four written exceptions — `ai.html`, which the Meta review sees and `referral-bar` keeps referral-free, `embed.html`, whose widget travels into other people's pages, `whitepaper.html`, whose footer shell and no-expectation-of-return disclaimer the desks would undercut, and `ext/privacy.html`, the Chrome Web Store policy a reviewer opens, which must not carry a commercial link. It also checks that the block is styled wherever it prints (legal.css, a cluster stylesheet, or the self-contained tool pages' own `<style>`) so a rebuild cannot ship an unstyled card. `analytics-events` is the other half of `ga4-tag`: instead of asking whether the tag is on the page, it pulls the Meta pixel block out of the four campaign landing pages (`/ai.html`, `/dev/`, `/easy/`, `/dev/pdf-merge.html`) and runs it in a stub DOM, so the six events the 15 December campaign is judged on — `PageView`, `ViewContent`, `Lead`, `ScanRun`, `BotOpen` and the `ToolRun` hook — are counted, named and parameter-checked on every commit; a renamed event, a dropped `eventID`, a click path that stops catching its button, or a GA4 event name the spec does not define fails here rather than in Events Manager after the spend (181 checks, `drafts/meta-ga4-event-spec-1211.md` is the table it pins). Since 2026-12-18 the block rides every one of the 33 `/dev/` pages (the four landings included), so the carrier set is asserted as the landings plus `/dev/`, every carrier exposes the `acToolRun`/`acScanRun` hooks, and each of the 31 tool pages under `/dev/` also carries the tool-run reporter: it fires one `ToolRun` per page view — the page's own path as `content_name` — when the reader has typed, picked or pressed inside `<main>` and the page then stayed quiet for 700 ms, and never on load; a hub that only lists tools stays out. `dev-tools-defects` is the 2026-12-12 pass over eight `/dev/` tools at the value a reader actually types — the linked-image syntax `[![alt](img)](url)` that built an `<a>` inside an `<a>` and left the rest of the line as stray text, a pomodoro block whose length could be rewritten under a paused timer (and a midnight that took the task list with it), a chart axis label that read `$1000K` where it meant `$1.0M`, a tip rounding step larger than the share it was rounding with no warning, a capitalised `UTM_SOURCE` written beside `utm_source` without a word, `24-1-1` read as the year 24, `1,5` read as 15, and `1. Buy milk. 2. Call mom.` counted as four sentences. Each engine is lifted out of the served HTML and run in a plain VM; the file also parses every inline script on the eight pages, which is how it holds the repair of `/dev/markdown-preview.html` itself: the sponsor row's injection had landed inside that page's export template string literal, ending the whole UI block with a SyntaxError and leaving the tool dead on the live site since the injection commit, so the template is one string again and the card and its stylesheet sit in the body where the other `/dev/` pages carry them. `dev-bmi-loan-defects` is the 2026-12-12 pass over the two calculators whose answer contradicted itself. On `/dev/bmi-calorie-calculator.html` the healthy weight range stopped at BMI 24.9 while the category was judged on the raw value under 25, so 170 cm and 72.0 kg read "Healthy weight" with "Lose 0.0 kg to reach BMI 24.9" two lines below; every band is now read on the BMI the card prints (one decimal), the range is built inward from those same edges, and the test sweeps 71 heights × 121 weights to prove the category and the range advice can never disagree, that both printed range ends are healthy and one tenth of a kilogram beyond them is not, and that a weight a hair over the edge is told "less than 0.1 kg" rather than "0.0 kg". Its energy equation branched on `sex === 'female'` alone, so `'other'` or an empty choice took the male `+5`; `bmr` and `floorFor` now return null for any sex the equation has no form for, the page keeps the BMI it can still compute and names the choice it is waiting for. And a row whose arithmetic fell under the 1,200 / 1,500 kcal floor was only tagged while still printing 407 or 682 kcal as a target; the row now prints the floor with its arithmetic beside it, and a sweep of 161 TDEE values × both floors checks that no number under the floor is ever offered. On `/dev/loan-calculator.html` the extra monthly payment passed validation and then vanished on an equal-principal schedule, whose principal slice was the fixed P ÷ n whatever the extra said (and the field was hidden on that tab); the extra is now added to that month's principal, the savings note covers both methods, the field stays on screen, and the test pins 280 payments instead of 360 on 250,000 at 6.5% with 200 extra, the 54,503.12 it saves, a monotonic fall in months and interest across seven extra amounts, the one-payment close when the extra passes the balance, and the unchanged fixed-payment case (265 payments, 97,618.44 saved). `dev-diff-b64-uuid-qr-edges` is the 2026-12-12 pass over four more tools that disagreed with themselves. `/dev/diff-checker.html` reported a file saved with a trailing newline and the same file saved without one as "No differences — the two texts match" at 100%, and its patch said nothing; the final newline is now one marker row in the result (git's `\ No newline at end of file`, hung under the last line of the side that lacks it, in both views, in the copied patch and inside the hunk at any context width), counted in the statistics and in the similarity score, so the same two lines read 66.7% and a 1,000-line file with one terminator difference reads 99.9%. The test pins the engine and the booted page both ways round, the CRLF case that must stay identical, and a change at the end that keeps the marker between the old line and the new one. `/dev/base64-url.html` accepted `YQ=Q=`: every `=` was skipped wherever it sat, so a corrupted string decoded to the wrong bytes with no word; padding is now legal only as the last one or two characters and its length has to match the data, while the unpadded `aGVsbG8` — which the page could decode but its own auto-detection called ordinary text — is recognised and named ("padding omitted"), with URL-safe values and plain words still told apart. `/dev/uuid-hash.html` judged one value two ways in the compare box: a hyphen-free UUID was "MD5 (hex, 128 bits)" and the same UUID with its hyphens "not a hash", a 20-byte Base64 digest was an anonymous "Base64 (20 bytes)" where the hex was a SHA-1, and the hex and Base64 spellings of one SHA-256 compared as "Different"; both spellings now read as 128 bits of hex, the algorithm comes from the digest length in either format (20 bytes SHA-1, 32 SHA-256, 64 SHA-512), a `sha256:` prefix that disagrees with the length is called out, and the comparison turns both spellings back into their bytes, so the page's own hex and Base64 output of one hash compare identical through a stub `crypto.subtle`. `/dev/qr-generator.html` answered every payload over 2,953 bytes with level L's ceiling whatever level was chosen, and blanked the Capacity readout while it did; the ceiling now belongs to the level (L 2,953 · M 2,331 · Q 1,663 · H 1,273), the message and the hint name it and point at L, the Capacity and Level readouts show it beside the byte count, and each level is pinned at its exact ceiling and one byte over. `dev-image-color-pdf-utm-unit-edges` is the 2026-12-12 pass over five more tools that answered an edge with silence. `/dev/image-compressor.html`: `Number('')` is 0, so a quality box the reader had cleared fell to the bottom of the range and encoded at 10 — the smallest file the slider can make — where an empty box means the default 80, which is what `clampQuality` now returns while a typed 0 stays the floor; and a duplicate of a name that already ended in a counter was given a second one, so two `photo-2.jpg` files left as `photo-2.jpg` and `photo-2-2.jpg` rather than `photo-2` and `photo-3`. `/dev/color-converter.html`: `contrastRatio()` read the channels and ignored alpha, so `#00000000` on white — text that cannot be seen — measured 21:1, the ratio of black on white; each side is now blended onto what sits behind it (the background onto the white page first, a translucent text colour onto that background) before either is measured, so transparent-on-white is 1:1, half-transparent black on white is 4.0:1, an opaque pair is unchanged and `readableOn('#00000000')` is black. `/dev/pdf-merge.html`: `1-99` on a five-page file was clamped to 1-5 with no word, `1-3, 2-4` copied pages 2 and 3 twice, and `10-20` was met with "Those pages are outside this file"; a range that runs past the last page now says `1-99 runs past page 5, so only 1-5 is taken.` under the box while it is typed, a page that appears twice is copied once with `Pages 2-3 came up more than once, so each is copied once.`, and a range outside the file is named with the page count the file actually has. `/dev/utm-builder.html`: `https://user:pw@example.com/` was rebuilt without the sign-in and nothing said so; `parseUrl` keeps the userinfo apart, `buildUrl` still leaves it out (a campaign URL is pasted into ads and emails), and the checks panel now says it was left out, with the password masked as `user:••••@`. `/dev/unit-converter.html`: `-5 GB` converted to `-4.657 GiB` and a full table of negative sizes; a data size is a magnitude, so a negative byte count is now an error line with an empty table, while every other category keeps its sign — `-40 °C` is still `-40 °F` and a negative length converts as before. The file lifts all five engines out of the served HTML and runs them in a plain VM, boots the unit converter's own UI against a stub DOM to read the error where it prints, and re-checks that every inline script on the five pages still parses. `dev-sql-password-timestamp-edges` is the 2026-12-12 pass over three more tools at the value a reader types. On `/dev/sql-formatter.html` PostgreSQL's escape string `E'line1\nline2'` was tokenized as the word `E` and a string, so the formatter printed `E 'line1\nline2'` — a literal the server does not read the same way — and `U&'d\0061t'` came out as `U & 'd\0061t'`, a bitwise AND; a prefixed literal (`E'…'`, `e'…'`, `B'…'`, `X'…'`, `N'…'`, `U&'…'`) is now one token whose prefix stays attached, in the pretty output, the one-line output and the token list, while a column named `e` is still a column. The window frame had the same problem from the other side: `unbounded`, `preceding`, `following`, `current`, `range`, `groups` and `exclude` were missing from the keyword list while `BETWEEN`, `AND` and `ROW` around them were uppercased, so a frame printed `ROWS BETWEEN unbounded preceding AND current ROW`; the whole frame vocabulary is now formatted like the rest of the clause and follows `keywordCase`. On `/dev/password-generator.html` a length the engine cannot read — `'abc'` — became `NaN`, `NaN` failed both bounds checks (`NaN < 1` and `NaN > 512` are false), the fill loop never ran, and `generate()` returned `{ok: true, password: ''}`; a length `Number()` cannot read is now refused with its own message and hint, while `''`, `null` and `undefined` still mean the default 20 and `'20'`, `3.7`, `0` and `513` behave as before. On `/dev/timestamp-converter.html` a 19-digit nanosecond value went through `Number()`, so `…123456789` came back as `…123000000` in the Nanoseconds box, and the box was filled with `String(ms * 1e6)`, which for a date past the year 33,658 switches to `8.64e+21` — output the page's own input refused, and a 20–22 digit ns count was answered with "not a timestamp in any unit"; an integer is now read exactly through `BigInt` (the four readouts count the same nanoseconds, all as plain digits), a 17+ digit count is nanoseconds up to the date range, and the page's own output is accepted when it is typed back in. The test lifts all three engines out of the served HTML, boots the timestamp page against a stub DOM to read the box where the reader sees it, re-checks that every inline script on the three pages still parses, and sweeps the round trip over real Go `UnixNano` values, the end of the date range and 20–22 digit counts. `guides-batch8` is the guard for the ten developer guides that took the cluster to forty-two — a diff read before it is committed, a query formatted without being rewritten, a contrast ratio composited through alpha, a password counted in bits, a checksum verified before a file runs, a README previewed, a regex tried against a hostile string, a UUID version chosen, a photo re-encoded and a unit converted exactly. Every page has to exist, be self-canonical, sit in the sitemap, the hub, `/guides.html` and the home footer row, hand its job to a `/dev/` page that is really on disk, share no slug with `/qa/`, `/errors/`, `/cheatsheets/`, `/alternatives/` or `/dev/`, and carry the A-ADS unit once. It also pins the arithmetic the same release resynced: 120 error pages in the home roadmap and the six i18n packs, 51 cheat sheets and 42 guides in each of the twelve language roots (47 from 2026-12-17), 1000 sitemap URLs (1019 from the same commit), no surviving `18 cheat sheets`, `110 error pages`, `32 guides` or `969`, and llms.txt at forty-two guides with no new deep links and inside its 8,192-byte gzip budget. `guides-batch9` is the 2026-12-17 guard for the five audit guides that took the cluster to forty-seven — the breadcrumb `aria-current` that names the wrong page on 701 of 1,252 links, 25 media-query breakpoints with no `prefers-color-scheme` and no pointer query, a DOM budget counted in elements (625,488 of them) with 2,831 empty pairs, the 962 `aria-label` `div`s a validator refused, and a URL design with 726 `.html` rows and 24 slashes sitting in one sitemap. It reads each page as the live tree does: a self-canonical URL with no extension, one `pre` block per code sample, four FAQ questions against the same four the JSON-LD asks, the four `/dev/` and `/guides/` pages each tool card names, no `href` to a page that is not on disk, and the arithmetic the same release moved — 47 guides in the hub's ItemList, the dozen language roots, llms.txt and the home footer, and 1,005 URLs in the sitemap. `easy-quick-try` is the 2026-12-15 guard over the instant try bar that now sits under the `/easy/` h1: one press makes a 16-character password from the browser's own random source (the pool leaves out `I`, `l`, `1`, `O` and `0`), twenty presses make twenty different ones and twenty `ToolRun` events and nothing on load, a browser with no random source gets no password and no event rather than an empty box, the three pills open photo, QR and word count as `Lead` rather than a use, and the page still fetches nothing, still carries its five script blocks and its twelve cards, and still reads in both languages on a 320px phone. The widget script is pulled out of the page and run in a stub DOM, so the press is executed rather than read. `noindex-headers` is the 2026-12-17 guard over `_headers`: the three addresses the deploy tree carries as paperwork rather than pages — `/README.md` (the build notes, served as text/markdown), `/LICENSE` and `/CNAME` — each get `X-Robots-Tag: noindex, nofollow`, no other path is listed, nothing carries a wildcard or a rule on `/`, none of the three is a sitemap URL, and the same three are the ones robots.txt blocks, so a deploy that drops the file, widens it over a real page, or drifts away from robots.txt fails here instead of in a search result. `llms-full` is the 2026-12-17 guard over the four plain-text parts of the site an AI crawler reads instead of crawling a thousand pages: `llms-full.txt` and its three continuations have to hold all 1,005 pages in order, each block a `## title`, the page's canonical URL, its description and its `<main>` text, split only on page boundaries and under the per-part byte cap, every URL a sitemap address, no leaked markup, and the builder deterministic — `node tools/build-llms-full.js --check` has to reproduce the four files byte for byte, so a page edit that forgets to rebuild fails here rather than shipping a stale copy.

No dependencies — plain `node`.

`action/` carries its own suite: `node action/test.js` (11 tests, 100 assertions, one live BONK scan,
~10 s).

## License

[MIT](LICENSE) © 2026 AutoCat — free to use, copy, modify and redistribute with the copyright notice. `cli/` carries the same MIT licence in its own file.

## Disclaimer

$AUTOCAT is a memecoin created for entertainment. It has no intrinsic value, no expectation of financial return and no promise of utility. Nothing on this site is financial, investment, legal or tax advice. Crypto assets are extremely volatile and you can lose everything you put in. Always verify the contract address and do your own research. See the [Terms of Service](https://autocatsol.com/terms.html).

---

Built by a cat. Obviously. 🐱
