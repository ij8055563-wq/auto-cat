/* =====================================================================
   Editorial data for the /compare/ SEO cluster.

   Five comparison pages answer the searches a Solana trader types when a
   free tool hits a paywall or a wallet prompt:
     bubblemaps-alternative, birdeye-free-alternative, rugcheck-vs-autocat,
     dexscreener-tools-alternative, gmgn-vs-autocat.

   Rules for this copy (checked in tests/compare-pages.test.js):
     · No holder-count claims for any token, $AUTOCAT included.
     · No competitor price numbers — plan names only, with a "check their
       site" line, because plan pricing moves and this page must not age.
     · Competitors are credited where they are strong; the comparison is
       about scope, not about pretending they are bad.
     · Everything AutoCat claims is a tool that exists on autocatsol.com.

   Consumed by tools/build-compare-pages.js and tools/build-scan-pages.js
   (the sitemap keeps these URLs when the scan cluster is rebuilt).
   ===================================================================== */
"use strict";

const LAST_CHECKED = "8 December 2026";
const TODAY = "2026-12-08";

const PAGES = [
  /* ------------------------------------------------------------------ */
  {
    slug: "bubblemaps-alternative",
    key: "Bubblemaps",
    title: "Bubblemaps Alternative: Free Bundle & Whale Cluster Map",
    desc: "A free Bubblemaps alternative for Solana: bundle and sniper cluster maps, wallet funding traces and 176 free tools, with no wallet and no sign-up.",
    keywords: "bubblemaps alternative, free bubblemaps, solana wallet cluster map, bundle detector solana, whale cluster map, free solana analysis",
    eyebrow: "Comparison · Free alternative",
    h1: "A free Bubblemaps alternative for Solana",
    lede: "Bubblemaps made the wallet bubble map a household tool for people who buy memecoins, and its free tier is genuinely useful. Where it stops is the question the map raises: who funded those wallets, when were they born, and how much of the supply do they still hold? AutoCat runs a bubble map of its own next to a bundle X-ray, a funding tracer and 168 more free tools — in the browser, with no wallet and no sign-up.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "Keep Bubblemaps for the picture. Open AutoCat when the picture is only the first question.",
    verdict: [
      "<b>Bubblemaps</b> is the best-known visual graph of which Solana wallets are connected, with a real free tier and paid Pro tooling on top.",
      "<b>AutoCat</b> shows the same holder bubbles and adds the forensics underneath: bundle X-ray, wallet-birth clusters, funding traces, pool depth and a RugCheck contract read.",
      "Neither asks what you plan to do with the answer. Only AutoCat never asks for a wallet to give it."
    ],
    tableHead: ["What you need", "Bubblemaps", "AutoCat (free)"],
    rows: [
      ["Price", "Free tier; paid Pro", "Free — all 176 tools"],
      ["Account", "Free account for saved maps", "None"],
      ["Wallet connection", "Not needed to view maps", "Never asked"],
      ["Holder bubble map", "Yes — the core product", "Yes — interactive canvas map"],
      ["Wallet-to-wallet links", "Yes", "Yes — funding and birth clusters"],
      ["Same-block bundle detection", "Cluster graph view", "Bundle X-ray + bundler forensics"],
      ["Price, volume, 24h tape", "Limited token stats", "DexScreener price, volume, tape"],
      ["Contract risk score", "Not the focus", "RugCheck score, flags, authorities"],
      ["Slippage for your size", "No", "Slippage simulator + depth ladder"],
      ["Saved reads / export", "Paid plan", "One-click report, free"]
    ],
    strengthHead: "Where Bubblemaps is still the better tool",
    strength: [
      "Bubblemaps earned its place honestly. Before it, the question \"are these holders one person?\" meant opening a block explorer a dozen times and losing the thread somewhere in the middle. Its map turns a holder list into a picture in one click, and the picture travels: people paste screenshots into group chats because the shape of a cluster is easier to argue about than a table of addresses.",
      "The free tier is not a demo. For a first pass on a token nobody has heard of, the visual graph is faster than reading a holder table, and the multi-chain coverage means the same habit works away from Solana. If a picture of connected wallets is the whole of what you need, there is no reason to install anything else."
    ],
    limitsHead: "Where the map stops",
    limits: [
      "A cluster tells you that wallets are linked. It does not tell you how they were funded, how old they are, whether they bought in the same slot as the deployer, or how much they have already sold into the chart you are looking at. Those are the questions that decide whether a bundle is still a threat or a bundle that already exited — and they need a different read than the graph.",
      "The deeper tooling — saved maps, alerts, the heavier cluster analysis — sits behind a paid plan. That is a fair business, but it puts a monthly card between a retail reader and the data that would tell them the most. Nothing about that data is secret; it is public chain history, read slowly."
    ],
    toolsHead: "What AutoCat adds, for nothing",
    toolsIntro: "Five reads that start where the bubble map stops. Each one is a card in the free terminal, and each one names the public feed it used.",
    tools: [
      ["Bundle X-ray", "Groups the earliest buyers by shared funding source and slot, then prints how much of the supply landed in wallets that arrived together.", "Open at /#bubblePanel"],
      ["Wallet-birth cluster detector", "Finds wallets created in the same short window from the same source — the signature of a bundle prepared before launch rather than after."],
      ["Wallet funding tracer", "Follows the SOL that paid for an early wallet back to where it came from, so a cluster becomes a nameable group instead of a colour."],
      ["Whale-exit simulator", "Models the price impact if the top wallets sell together — the question a bubble map makes you ask but cannot answer."],
      ["Bubble map + contract read", "The holder map sits beside RugCheck's score, mint and freeze authority and LP status on the same page, so supply behaviour and contract risk are read together."]
    ],
    stepsHead: "The same check in three steps",
    steps: [
      ["Paste the mint", "Open the terminal at autocatsol.com and drop the contract address into the scan box. No wallet, no account, nothing to connect."],
      ["Open the map, then the forensics", "The bubble panel at /#bubblePanel draws holders and clusters; the bundle X-ray and funding tracer sit beside it with the same mint loaded."],
      ["Read the two answers together", "The map says who is connected. The forensics say whether they are still holding, and the depth ladder says what happens if they are not."]
    ],
    faq: [
      ["Is there a free alternative to Bubblemaps?",
        "Yes. AutoCat's bubble map, bundle X-ray and wallet funding tracer are free and need no account. Bubblemaps itself has a free tier; the practical difference is the ceiling — AutoCat has no paid tier to hit, because every tool reads free public data (Solana RPC, DexScreener, RugCheck, Jupiter and GeckoTerminal)."],
      ["Does AutoCat need my wallet?",
        "No. AutoCat is read-only. It never asks for a wallet, a signature or a seed phrase, and it cannot move funds. You paste a contract address and it reads public chain data — that is the whole interaction."],
      ["Can I use Bubblemaps and AutoCat together?",
        "That is the sensible way to use both. Use Bubblemaps when you want the clearest single picture of who is connected, then bring the mint to AutoCat for the funding trace, the bundle split, the depth ladder and the RugCheck report. The addresses are the same; the reads are different."],
      ["Does a tight cluster on the map mean the token is a rug?",
        "No. A cluster means wallets are related — it does not say they bought together, that they are still holding, or that they intend to sell. A bundled launch can run for weeks; a clean-looking distribution can be one person using fresh wallets. Treat the map as a reason to check further, not a verdict."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "birdeye-free-alternative",
    key: "Birdeye",
    title: "Birdeye Free Alternative: 176 Free Solana Tools",
    desc: "Birdeye's deepest analytics sit in paid plans. AutoCat gives 176 free Solana tools — rug checks, whale clusters, pool depth and slippage — with no account or wallet.",
    keywords: "birdeye free alternative, birdeye pricing alternative, free solana token analytics, solana token data free, autocat 176 tools",
    eyebrow: "Comparison · Free alternative",
    h1: "A free alternative to Birdeye's paid analytics",
    lede: "Birdeye is a serious data product. Its token pages, trade feeds and API are what professional desks pay for, and a retail trader gets a real free tier to look at. AutoCat answers the narrower question a retail trader actually has before a swap — can this contract hurt me, and what does my own order do to the pool? — with 176 free tools that need no account, no API key and no wallet.",
    badges: ["No API key", "No account", "176 tools · $0"],
    verdictHead: "Birdeye for depth and data access. AutoCat for the three-second read before a trade.",
    verdict: [
      "<b>Birdeye</b> is broad and professional: multi-chain token and pool analytics, trade history, wallet views and an API used by dashboards and bots.",
      "<b>AutoCat</b> is deliberately narrow and free: 176 browser and Telegram tools for the safety and impact questions around one Solana token.",
      "If you need programmatic data at scale, a paid Birdeye plan is the right purchase. If you need to know whether to touch a token, AutoCat costs nothing."
    ],
    tableHead: ["What you need", "Birdeye", "AutoCat (free)"],
    rows: [
      ["Price", "Free tier + paid Pro / API plans", "Free — every tool"],
      ["Account", "Free account for saved views and alerts", "None"],
      ["API access", "Paid plans", "No API — browser + Telegram bot"],
      ["Chains covered", "Multi-chain", "Solana only, by design"],
      ["Token chart and trades", "Yes — deep history", "Yes — live DexScreener feed"],
      ["Holder analytics", "Yes", "Concentration, clusters, funding traces"],
      ["Contract risk", "Partial", "RugCheck score, flags, authorities"],
      ["Bundle and sniper detection", "Not the focus", "Bundle X-ray + forensics desk"],
      ["Slippage and depth", "No simulator", "Slippage simulator + depth ladder"],
      ["Paper trading", "No", "$10,000 paper arena"]
    ],
    strengthHead: "Where Birdeye is worth paying for",
    strength: [
      "Birdeye's value is breadth and plumbing. One token page collects price, pools, trades and history across many chains, and the same data is offered as an API that other products build on. That is a different job from a consumer dashboard, and it is priced like one, because keeping multi-chain indexers fed is expensive.",
      "For a trader who wants historical depth, saved views, alerts or a feed into their own tooling, Birdeye is a reasonable monthly line item. Nothing in AutoCat replaces an API, and this page will not pretend otherwise: AutoCat has no key, no endpoint and no SLA. It is a set of desks a person clicks."
    ],
    limitsHead: "Where the free tier runs out",
    limits: [
      "The parts of Birdeye a trader reaches for under time pressure — alerting, exports, longer history, API calls — are metered by plan. That is normal for a data business, and it means the free view is a view, not a toolkit you can lean on every day.",
      "What neither the free tier nor the paid plans do is answer the two questions that cost retail traders the most money: are the early wallets one group, and what does my size do to the pool when I sell? Those are not data-feed problems. They are read problems, and they need a simulator, not another chart."
    ],
    toolsHead: "The 176 free tools that cover the retail question",
    toolsIntro: "Every desk below is free, wallet-free and in the same terminal. None of them needs an API key.",
    tools: [
      ["3-second rug check", "RugCheck's score and flags, mint and freeze authority and LP status for any Solana mint, printed with the feed it came from."],
      ["Bundle X-ray and forensics", "Groups early buyers by funding source and slot, so a launch that looks distributed can be read as one wallet with twenty haircuts."],
      ["Whale clusters and exit impact", "Holder concentration, wallet clusters and a sell-impact simulator for the top wallets — the question behind the liquidity number."],
      ["Pool-depth ladder and slippage", "Shows how much the pool absorbs at each price level and what a given order size costs, before the trade instead of after."],
      ["Net-ROI calculator and 8-point gate", "Fees, priority costs and slippage in one number, then eight pre-trade checks that must pass before the desk calls a setup clean."],
      ["24 Telegram commands and a paper arena", "The same reads in the @autocat_sol_ai_bot, plus a $10,000 paper arena to test a routine without risking a cent."]
    ],
    stepsHead: "How to use it instead of a paid plan",
    steps: [
      ["Start with the contract", "Paste the mint into autocatsol.com. The rug check and the market panel fill in from RugCheck and DexScreener — no sign-up screen appears."],
      ["Add the wallet layer", "Open the bundle X-ray and whale cluster panels. These are the two reads a chart subscription does not give you at any price."],
      ["Size the trade, then stop", "Run the depth ladder and slippage simulator for the amount you were about to spend. If the number is worse than the setup, the setup was not real."]
    ],
    faq: [
      ["Is there a free alternative to Birdeye?",
        "For Solana token safety and trade sizing, yes — AutoCat's 176 tools are free and need no account. For multi-chain data or an API, no: AutoCat is Solana-only and offers no API, so a paid Birdeye plan remains the honest answer for programmatic use."],
      ["Does AutoCat have an API?",
        "No. AutoCat is a browser terminal and a Telegram bot, not a data service. Everything it shows comes from free public feeds that are themselves documented and callable, but AutoCat does not resell them and does not issue keys."],
      ["Is free public data good enough to make a decision?",
        "For the questions AutoCat asks, yes — with limits it prints. Free feeds cover price, liquidity, trades, holder distribution and contract permissions. They do not cover off-chain agreements, future unlocks or intent, and the pages say so rather than filling the gap with a score."],
      ["What does AutoCat cost?",
        "Nothing. There is no paid tier, no trial and no credit card. The site carries ads and referral links to trading desks; using those links does not change your fee, and every tool stays free either way."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "rugcheck-vs-autocat",
    key: "RugCheck",
    title: "RugCheck vs AutoCat: Contract Risk vs Full Rug Check",
    desc: "RugCheck answers the contract question. AutoCat prints that same report and adds price, tape, bundles, whale clusters and slippage — 176 free tools, no wallet.",
    keywords: "rugcheck vs autocat, solana rug check, rugcheck alternative, free solana rug check, contract risk solana, rug pull checker",
    eyebrow: "Comparison · Rug check",
    h1: "RugCheck vs AutoCat: the same report, plus everything after it",
    lede: "RugCheck is the reference for one question: can this contract hurt me? AutoCat does not compete with that answer. It prints RugCheck's public report, unedited, and puts the market layer that decides most losses next to it — price, tape, bundle clusters, whale exits and the slippage your own order will pay.",
    badges: ["Uses RugCheck's API", "No wallet", "176 tools · $0"],
    verdictHead: "For contract risk alone, RugCheck is enough. For the other half of a rug check, open AutoCat.",
    verdict: [
      "<b>RugCheck</b> is free, fast and contract-level: a risk score, mint and freeze authority, LP status, holder graph and every flag it finds.",
      "<b>AutoCat</b> reads the same public report and adds the market and wallet layer — the part a clean contract score says nothing about.",
      "The honest comparison is not which is better. It is which question you are asking, and most people asking \"is this a rug?\" are asking both at once."
    ],
    tableHead: ["The question", "RugCheck", "AutoCat (free)"],
    rows: [
      ["Price", "Free", "Free — all 176 tools"],
      ["Account", "None", "None"],
      ["Risk score", "Yes — its own", "Yes — RugCheck's, printed as-is"],
      ["Mint / freeze authority", "Yes", "Yes, on the same card"],
      ["LP lock and burn", "Yes", "Yes — LP verifier desk"],
      ["Holder and insider graph", "Yes", "Yes, plus a cluster read"],
      ["Price, volume, 24h tape", "Not the focus", "DexScreener price, volume, tape"],
      ["Bundle and sniper X-ray", "Partial — graph signals", "Full bundle desk, funding trace"],
      ["Sell impact of top wallets", "No", "Whale-exit simulator"],
      ["Slippage for your size", "No", "Slippage simulator + depth ladder"],
      ["Paper trading", "No", "$10,000 arena, real prices"]
    ],
    strengthHead: "What RugCheck does better than anyone",
    strength: [
      "RugCheck answers the contract question with a clarity nobody else matches. Its report says whether supply can still be printed, whether accounts can be frozen, whether the LP is locked or burned, which wallets its transfer graph links and what risk score all of that adds up to. It is free, it is fast, and its API is public — which is why AutoCat uses it rather than rebuilding it badly.",
      "If your only concern is the contract, stop at RugCheck. You do not need a second opinion on a mint authority that is already revoked, and you should be suspicious of any tool that claims to improve on a report it is actually reading."
    ],
    limitsHead: "What a clean contract score cannot tell you",
    limits: [
      "A permissive contract is one way to lose money. It is not the most common one. Most losses on Solana come from supply: a bundle that was prepared before launch, early wallets that are still holding, a top ten that sells into the first green candle. A token can pass every contract check and still fall sixty percent, because the contract was never the problem.",
      "RugCheck is honest about this — its flags describe the contract, not the price. AutoCat's value is that it does not stop at the score. It takes the same report and asks the next questions with it loaded."
    ],
    toolsHead: "The second half of the check, free",
    toolsIntro: "Four desks that pick up where a contract report ends. Same mint, same page, no wallet.",
    tools: [
      ["Market panel", "Price, 24h change with 1h and 6h context, volume, pool depth, market cap and the buy/sell split — the tape that says whether anyone is still trading."],
      ["Bundle X-ray", "Shows how much of supply landed in wallets that share a funding source or slot, and whether those wallets have sold."],
      ["Whale-exit simulator", "Models the impact of the top wallets leaving together, so concentration stops being a percentage and becomes a number in dollars."],
      ["LP lock verifier and Token-2022 audit", "Checks that liquidity is locked or burned and reads Token-2022 extensions — transfer fees, permanent delegates, freeze authority — in plain language."],
      ["8-point pre-trade gate", "Contract, liquidity, concentration, bundle, momentum, execution cost, exit depth and dilution, graded together before anything looks clean."]
    ],
    stepsHead: "How to combine them",
    steps: [
      ["RugCheck first", "Get the score and the flags. If the mint authority is live or the LP is unlocked, the rest of the read rarely matters."],
      ["Bring the same mint to AutoCat", "The terminal prints RugCheck's report and loads the market panel, bundle X-ray and whale clusters for that exact address."],
      ["Size the exit before the entry", "Run the depth ladder and slippage simulator for the position you are considering. A clean contract with no exit is still a trap."]
    ],
    faq: [
      ["Is AutoCat better than RugCheck?",
        "No, and it does not try to be. AutoCat reads RugCheck's public report for contract risk. The two do different jobs: RugCheck is the contract specialist, AutoCat is the full read around one token. If you only need the contract question, RugCheck alone is the right tool."],
      ["Does AutoCat replace a rug check?",
        "It includes one. Every scan on autocatsol.com prints RugCheck's score, every flag, mint and freeze authority, LP status and the holder graph, with the source named. What it adds is the market and wallet layer a contract report never covers."],
      ["What does RugCheck not show?",
        "It does not price the risk. Its report cannot tell you what the top holders are doing, whether the early buyers are one group, what your order size would slip, or what happens to the price if the largest wallets sell. Those need trade and depth data, which is a different feed."],
      ["Which should I open first?",
        "RugCheck's score, because a live mint authority ends the conversation faster than any chart. If the contract is clean, open AutoCat for the bundle, whale and slippage reads — that is where most of the remaining risk lives on a fair launch."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dexscreener-tools-alternative",
    key: "DexScreener",
    title: "DexScreener Tools Alternative: Bundles, Slippage & Whales",
    desc: "DexScreener shows the chart. AutoCat adds what the chart leaves out — bundle X-ray, whale clusters, a pool-depth ladder, slippage math and 176 free tools.",
    keywords: "dexscreener alternative tools, dexscreener bundle detector, solana slippage calculator, pool depth ladder, free solana chart analysis",
    eyebrow: "Comparison · Companion screen",
    h1: "A DexScreener companion: the analysis the chart leaves out",
    lede: "DexScreener is where most Solana trades begin, and it is free. What it does not show is who bought the first block, which wallets are actually one person, what your size does to the pool, or what happens when the top ten sell. AutoCat is a free second screen for exactly those questions — read-only, no wallet, no sign-up.",
    badges: ["Reads DexScreener's feed", "No wallet", "176 tools · $0"],
    verdictHead: "Keep DexScreener for price. Open AutoCat for the questions price does not answer.",
    verdict: [
      "<b>DexScreener</b> is the fastest free chart across DEXes: pairs, liquidity, trades, filters and alerts, with no account in the way.",
      "<b>AutoCat</b> is a companion, not a replacement — it reads DexScreener's public feed for price and adds bundles, clusters, depth and slippage.",
      "One shows you what happened to the price. The other tells you who is likely to make it happen next."
    ],
    tableHead: ["On the chart / off it", "DexScreener", "AutoCat (free)"],
    rows: [
      ["Price and candles", "Yes — its core", "Yes — reads DexScreener"],
      ["Pairs, liquidity, volume", "Yes", "Yes, with a depth ladder"],
      ["24h buy/sell trades", "Yes", "Yes — the tape cell"],
      ["Contract risk score", "No", "RugCheck score, flags, authorities"],
      ["Bundle and sniper wallets", "No", "Bundle X-ray, first-buyer split"],
      ["Wallet clusters and funding", "No", "Bubble map + funding tracer"],
      ["Slippage for your size", "No", "Slippage simulator"],
      ["Sell impact of top wallets", "No", "Whale-exit simulator"],
      ["Pre-trade gate", "No", "8-point gate"],
      ["Paper trading", "No", "$10,000 paper arena"]
    ],
    strengthHead: "Why DexScreener is still the first tab",
    strength: [
      "DexScreener won the default tab because it does the simple thing perfectly: pick a pair, see the price, see whether liquidity is real, and find the same token on every DEX that lists it. The chart loads fast, the filters are deep enough for screening, and none of it requires an account. AutoCat reads the same public data rather than trying to redraw it.",
      "For watching a chart, setting a price alert or scanning new pools, there is nothing to fix. This page is not an argument to close the tab. It is an argument for a second one, because the chart answers \"what is the price\" and a trader buying a memecoin usually needs three other answers first."
    ],
    limitsHead: "What a chart cannot show",
    limits: [
      "A liquidity figure is not depth. A pool can show a healthy total and still move five percent on a modest sell, because the liquidity is spread thin across a range or parked in a single position about to be pulled. DexScreener shows the total; it does not simulate your order against the curve.",
      "A chart also cannot see ownership. Twenty fresh wallets buying the first minute look like organic demand. A cluster appears only when you group those wallets by funding source and birth time, and a bundle appears only when you check which of them bought in the same slot. None of that is visible in candles, and all of it decides what happens when the chart goes green."
    ],
    toolsHead: "The off-chart reads, free",
    toolsIntro: "Five desks built for the questions a price chart cannot answer. All read-only, all wallet-free.",
    tools: [
      ["Bundle X-ray", "Splits the first buyers into wallets that arrived together and wallets that did not, then prints how much supply each group still holds."],
      ["Pool-depth ladder", "Lays the deepest pool out by price level, so \"$400k liquidity\" becomes \"your size moves the price this much\"."],
      ["Slippage simulator", "Runs a buy or sell at your size against live depth and shows the fill you would actually get, fees included."],
      ["Whale clusters and exit impact", "Groups top holders by shared funding, then models what the price does if they leave in one go."],
      ["Contract security card", "RugCheck's score and flags, mint and freeze authority, LP lock and Token-2022 extensions on the same screen as the chart read."]
    ],
    stepsHead: "The two-tab routine",
    steps: [
      ["Find the token on DexScreener", "Use the chart you already trust: pick the deepest pair and note the mint address."],
      ["Paste the mint into AutoCat", "The market panel mirrors the price and tape; the bundle, cluster and depth desks load for the same address."],
      ["Check the exit before the entry", "Run the slippage simulator at the size you plan to sell, not the size you plan to buy. Most surprises live on the way out."]
    ],
    faq: [
      ["Is there a free DexScreener alternative?",
        "Not for charts — DexScreener is already free and good at that. What is missing from it is analysis: bundle detection, wallet clusters, depth ladders and slippage math. AutoCat provides those free, and it reads DexScreener's own public feed, so the two agree on price."],
      ["Why did my order slip more than the chart's liquidity suggested?",
        "Because displayed liquidity is a total, not a curve. Your order walks the pool's price levels, and a thin range near the current price absorbs very little before the price moves. A depth ladder shows those levels directly, and a slippage simulator prices your exact size against them."],
      ["Can AutoCat tell me whether a token is bundled?",
        "It can show you the evidence: which early wallets share a funding source, which were created in the same window, which bought in the same slot, and how much supply they still hold. That is stronger than a yes-or-no badge, but it is still evidence, not a verdict — a bundle can be harmless and a clean distribution can be one person."],
      ["Does AutoCat cost anything or need a wallet?",
        "No and no. All 176 tools are free, there is no account and no wallet connection, and the site cannot move funds. It is funded by ads and referral links to trading desks; your fee on those desks is unchanged."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gmgn-vs-autocat",
    key: "GMGN",
    title: "GMGN vs AutoCat: Wallet-Free Solana Research Terminal",
    desc: "GMGN is a trading terminal that starts with a wallet. AutoCat is a free 176-tool research desk with no wallet and no sign-up — then trade on GMGN, Trojan, OKX or Bybit.",
    keywords: "gmgn vs autocat, gmgn alternative, wallet free solana terminal, solana research tool no wallet, gmgn smart money, free solana trading tools",
    eyebrow: "Comparison · Research vs execution",
    h1: "GMGN vs AutoCat: execute there, research here",
    lede: "The two get compared because both put smart-money data in front of a Solana trader. They answer different questions. GMGN is built to trade: connect a wallet and it will snipe, copy and track. AutoCat is built to read: 176 tools, no wallet, no sign-up, and nothing in it can execute a trade. That difference is the whole comparison.",
    badges: ["No wallet", "No sign-up", "Read-only", "176 tools · $0"],
    verdictHead: "If you are about to trade, GMGN. If you are deciding whether to, AutoCat.",
    verdict: [
      "<b>GMGN</b> is a wallet-connected terminal: smart-money tracking, copy trading, sniping and fast execution in one place.",
      "<b>AutoCat</b> is a read-only desk: bundles, clusters, contract risk and slippage, checked before a wallet is ever connected.",
      "Use AutoCat for the decision and your desk of choice for the order — GMGN, Trojan, OKX Web3 and Bybit are one tap away on every page."
    ],
    tableHead: ["What you need", "GMGN", "AutoCat (free)"],
    rows: [
      ["Price", "Free interface; trade fees apply", "Free — no trading at all"],
      ["Wallet", "Required to do anything", "Never asked"],
      ["Sign-up", "The wallet is the account", "None"],
      ["Trading and sniping", "Yes — the product", "No — read-only by design"],
      ["Smart-money tracking", "Yes", "Public wallet flow and clusters"],
      ["Bundle detection", "Yes", "Bundle X-ray + funding trace"],
      ["Contract risk report", "Partial", "RugCheck score, flags, authorities"],
      ["Slippage and exit depth", "Partial", "Simulator + pool-depth ladder"],
      ["Paper trading", "No", "$10,000 paper arena"],
      ["Referral links to desks", "—", "Trojan, GMGN, OKX, Bybit"]
    ],
    strengthHead: "Where GMGN wins",
    strength: [
      "GMGN's execution layer is the reason people use it. Once a wallet is connected, smart-money labels, copy trading and sniping turn a read into an order without leaving the screen, and the speed matters on a launch that lives for minutes. For a trader whose edge is reaction time, that is worth the wallet connection.",
      "Its wallet tracking is also genuinely good: following labelled wallets and seeing what they buy is a legitimate research method. AutoCat reads public flow too, but it will not place the order that follows the wallet — and on a fast launch, that gap is the whole product."
    ],
    limitsHead: "Where a wallet-first terminal costs you",
    limits: [
      "Everything on GMGN begins with a connection. That is a real risk surface: a signature is a permission, an approval can outlive the trade, and the habit of connecting a wallet to look at a chart is exactly the habit drainers rely on. A trader who wants to answer \"is this token safe?\" should be able to do it without exposing a balance.",
      "There is also a structural pull toward action. A terminal built for execution measures itself in fills, and its default screen is a buy button. Sometimes the most valuable read is the one that ends with \"not this one\" — and that read is easier to make on a page that cannot trade."
    ],
    toolsHead: "The wallet-free first pass",
    toolsIntro: "Five reads to run before any wallet is connected, all free and all in the browser.",
    tools: [
      ["Contract check", "RugCheck's score, flags, mint and freeze authority and LP status for the exact mint, printed with its source."],
      ["Bundle X-ray", "Groups the first buyers by shared funding and slot, then shows how much supply the group still holds."],
      ["Whale clusters and exit impact", "Concentration, wallet clusters and a sell-impact simulator for the largest holders."],
      ["Slippage and depth ladder", "Prices your order against live depth, so the entry and the exit are judged on the same numbers."],
      ["Paper arena", "A $10,000 virtual account on live prices to test a routine before it costs anything — no wallet, no deposit."]
    ],
    stepsHead: "Research here, trade there",
    steps: [
      ["Read before you connect", "Paste the mint into autocatsol.com and run the contract, bundle, cluster and depth reads. No wallet prompt appears."],
      ["Decide, including \"no\"", "The 8-point gate grades the setup. If it fails, the read cost you nothing and no approval was signed."],
      ["Take the order to your desk", "If it passes, open the desk you already trade on from the ⚡ Fast Trade bar — Trojan, GMGN, OKX Web3 or Bybit — and execute there."]
    ],
    faq: [
      ["Is AutoCat a trading bot?",
        "No. AutoCat cannot place, sign or route an order. It has no wallet connection, no key and no execution path; the 176 tools are read-only desks that display public data. The referral links open trading desks, and the trade happens there, under your own wallet."],
      ["Why does AutoCat refuse to connect a wallet?",
        "Because reading does not require it. Every figure AutoCat shows comes from free public feeds, so a wallet would add risk without adding information. Not asking for one also means there is nothing on the site to phish and no approval to revoke."],
      ["Can I use AutoCat and GMGN together?",
        "Yes, and that is the intended flow. AutoCat is the pre-trade read — contract, bundle, clusters, depth — and GMGN or another desk is the execution. AutoCat's referral bar links GMGN, Trojan, OKX Web3 and Bybit directly, so the hand-off is one click."],
      ["Does AutoCat take a cut of my trade?",
        "No. AutoCat does not touch the trade. Some outbound links are referral links, which may pay the site a commission; they do not change the fee you pay the desk, and every tool on autocatsol.com stays free whether you use them or not."]
    ]
  }
];

/* Short labels for the hub, related block and footer chips. */
const SHORT = {
  "bubblemaps-alternative": ["Bubblemaps", "Free bubble and bundle map"],
  "birdeye-free-alternative": ["Birdeye", "Free 176-tool alternative"],
  "rugcheck-vs-autocat": ["RugCheck", "Contract risk vs full check"],
  "dexscreener-tools-alternative": ["DexScreener", "The off-chart reads"],
  "gmgn-vs-autocat": ["GMGN", "Research without a wallet"]
};

module.exports = { PAGES, SHORT, LAST_CHECKED, TODAY };
