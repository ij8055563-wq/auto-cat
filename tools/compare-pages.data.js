/* =====================================================================
   Editorial data for the /compare/ SEO cluster (thirty pages).

   Two groups, because the searches are different shapes:

   Competitor-first (a paid tool hit a paywall or a wallet prompt):
     bubblemaps-alternative, birdeye-free-alternative, rugcheck-vs-autocat,
     dexscreener-tools-alternative, gmgn-vs-autocat,
     autocat-vs-photon, autocat-vs-bullx, autocat-vs-axiom.

   AutoCat-first and three-way (someone is choosing between desks):
     autocat-vs-rugcheck, autocat-vs-birdeye-free, autocat-vs-dexscreener,
     autocat-vs-bubblemaps, trojan-vs-gmgn-vs-maestro,
     okx-web3-vs-phantom-vs-solflare, bybit-vs-okx-solana-fees.

   A page with `cols` compares those columns with each other and leaves
   AutoCat out of the table (it is not a bot, a wallet or an exchange); the
   free read sits in its own section. Every other page keeps the
   "X vs AutoCat" two-column layout.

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

/* Three dates, because they are three different facts. LAST_CHECKED is what
   the reader is told the copy was read on; TODAY stays the day the cluster
   was first published and is what datePublished reports; MODIFIED is the
   day this file last changed the pages, and it is what dateModified and the
   sitemap's lastmod report. Keeping them apart is the point: a page that
   says "checked today" while its markup was last touched a week ago is the
   mismatch a reviewer notices first. */
const LAST_CHECKED = "11 December 2026";
const TODAY = "2026-12-08";
const MODIFIED = "2026-12-11";

const PAGES = [
  /* ------------------------------------------------------------------ */
  {
    slug: "bubblemaps-alternative",
    key: "Bubblemaps",
    title: "Bubblemaps Alternative: Free Bundle Cluster Map",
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
      ["26 Telegram commands and a paper arena", "The same reads in the @autocat_sol_ai_bot, plus a $10,000 paper arena to test a routine without risking a cent."]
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
    title: "RugCheck vs AutoCat: Free Full Rug Check (2026)",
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
    title: "DexScreener Alternative: Free Bundles & Slippage",
    desc: "DexScreener shows the chart. AutoCat adds what the chart leaves out — bundle X-ray, whale clusters, a pool-depth ladder, slippage math and 176 free tools, no wallet.",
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
    title: "GMGN vs AutoCat: Wallet-Free Solana Research",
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
  },

  /* ==================================================================
     AutoCat-first: the same four tools, asked from the other side.
     Searchers type "autocat vs rugcheck" as often as the reverse; these
     pages answer that order without repeating the competitor-first copy.
     ================================================================== */

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-rugcheck",
    key: "RugCheck",
    relatedHead: "AutoCat vs RugCheck",
    title: "AutoCat vs RugCheck: Free Solana Rug Check (2026)",
    desc: "AutoCat prints RugCheck's contract report and adds bundle, whale-exit and slippage reads. An honest look at which free Solana rug checker to open first.",
    keywords: "autocat vs rugcheck, free solana rug checker, solana contract risk checker, rugcheck score, rug check tool comparison",
    eyebrow: "Comparison · Rug checker",
    h1: "AutoCat vs RugCheck: the free rug checker, compared",
    lede: "RugCheck answers one question better than anyone else: can this contract take your money? AutoCat reads that same public report and keeps going — bundles, whale exits, pool depth and the slippage your own sell would pay. Both are free, so this page is not about price. It is about how far a check should go before you press buy.",
    badges: ["Reads RugCheck's API", "No wallet", "176 tools · $0"],
    verdictHead: "RugCheck for the contract. AutoCat for the contract and the exit.",
    verdict: [
      "<b>RugCheck</b> is the cleaner answer to the contract question: one free report with the authorities, the LP state, the holder graph and every flag behind the score.",
      "<b>AutoCat</b> prints that report unedited and adds the trade and wallet layer — bundle split, funding traces, depth, slippage and a sell-impact number.",
      "Open RugCheck when you want a second eye on one mint. Open AutoCat when the mint is about to get your money and the contract is only half of the risk."
    ],
    rows: [
      ["Price", "Free", "Free — all 176 tools"],
      ["Account or wallet", "None", "None"],
      ["Risk score", "Its own, with flags", "RugCheck's score, printed unedited"],
      ["Mint and freeze authority", "Yes", "Yes, same values"],
      ["LP burn and lock", "Yes", "Yes — LP verifier desk"],
      ["Holder and insider graph", "Yes — its focus", "Yes, plus a cluster read"],
      ["Price, volume, buy/sell tape", "Not covered", "DexScreener feed"],
      ["Bundle and first-slot split", "Graph signals only", "Bundle X-ray + funding trace"],
      ["Sell impact of top wallets", "Not covered", "Whale-exit simulator"],
      ["Slippage at your own size", "Not covered", "Depth ladder + simulator"],
      ["Paper trading", "Not covered", "$10,000 paper arena"],
      ["Time per mint", "One report, fastest", "A few seconds more, five reads"]
    ],
    strengthHead: "Why RugCheck is still the reference",
    strength: [
      "RugCheck's report is the one every other Solana checker is measured against, and it earns that. Open a mint and it prints both authorities, the LP state, the holder graph and a score with every flag that moved it. It is fast, it is free, and its API is public — which is why AutoCat reads it instead of rebuilding a worse version.",
      "If the contract is the only thing you are worried about, RugCheck is enough and a second tab is wasted time. A revoked mint authority and a burned LP are facts, not opinions, and no other page makes them more true."
    ],
    limitsHead: "Where a score stops being the answer",
    limits: [
      "A contract score is a statement about code, not about people. It cannot see that the first eleven buyers share one funding wallet, that the deployer still holds a slice, or that the pool is thin enough for a modest sell to move the price ten percent. Those are the losses that happen on tokens which pass every contract check.",
      "The other limit is scope. RugCheck tells you the risk and stops; it does not price the exit, model the crowd, or tell you what your own order does to the chart. Those questions need trade and depth data, and a score built from contract state cannot answer them however it is presented."
    ],
    toolsHead: "Five reads that continue past the score",
    toolsIntro: "Same mint, same page, no wallet. These are the desks a contract report never reaches.",
    tools: [
      ["Market panel", "Price, 24h change with 1h and 6h context, volume, pool depth and the buy/sell split, read from DexScreener's public feed."],
      ["Bundle X-ray", "Groups the earliest buyers by shared funder and slot, then prints how much supply that group still holds."],
      ["Whale-exit simulator", "Models the price impact if the top wallets sell together, so concentration becomes a dollar figure instead of a percentage."],
      ["Pool-depth ladder and slippage", "Lays the deepest pool out by price level and prices your exact order size against it, fees included."],
      ["8-point pre-trade gate", "Contract, liquidity, concentration, bundle, momentum, execution cost, exit depth and dilution, graded together before a setup looks clean."]
    ],
    stepsHead: "One mint, three steps",
    steps: [
      ["Read the contract first", "Open RugCheck or paste the mint into AutoCat. If the mint authority is live or the LP is unlocked, stop — the rest of the read rarely changes that answer."],
      ["Add the crowd", "With a clean contract, open the bundle X-ray and whale clusters for the same mint. This is what a contract report cannot see and what most rugs actually use."],
      ["Price the exit", "Run the depth ladder at the size you plan to sell. A clean contract with no exit is still a trap, and the simulator is the only place that shows it before you buy."]
    ],
    faq: [
      ["Is AutoCat a RugCheck alternative?",
        "It is a companion more than a replacement. AutoCat calls RugCheck's public API and prints the score, the flags, the authorities and the LP state unchanged, then adds the market and wallet layer around them. If all you want is the contract answer, RugCheck's own page is the shortest route to it."],
      ["Why does AutoCat show RugCheck's score instead of its own?",
        "Because a second opinion on the same on-chain facts would be theatre. RugCheck's scoring is public, documented and widely read; re-deriving it would either copy it or disagree for no reason. AutoCat's contribution is the data a contract score cannot include: who bought, who is still holding, and what a sell would cost."],
      ["Does RugCheck check bundles and snipers?",
        "Its holder graph links wallets that transferred to each other, which is a real signal, and the score can flag insider concentration. What it does not do is split the first buyers by funding source and slot, or say how much of a bundle is still unsold. That is a trade-history read, and it sits in AutoCat's bundle desk."],
      ["Which should I trust more, the score or the chart?",
        "Neither on its own. The score describes what the contract permits; the chart describes what people did with that permission. A high score with a bundle still holding twenty percent of supply is not a safe token, and a low score on a token nobody is selling is often just an old launch nobody uses."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-birdeye-free",
    key: "Birdeye",
    relatedHead: "AutoCat vs Birdeye",
    title: "AutoCat vs Birdeye: What the Free Tier Covers",
    desc: "Birdeye puts its deepest analytics behind paid plans; AutoCat is free but Solana-only with no API. A straight comparison of what each free tier really covers.",
    keywords: "autocat vs birdeye, birdeye free tier, birdeye alternative free, free solana token analytics, solana token data free",
    eyebrow: "Comparison · Free tier",
    h1: "AutoCat vs Birdeye: what the free tier really covers",
    lede: "Birdeye is a data business, and a good one: multi-chain token pages, trade history and an API that professional desks pay for. AutoCat is the opposite shape — one chain, no API, no plan, every tool free. The useful question is smaller than \"which is better\": for the read a retail trader makes before a swap, what does each free tier actually hand you?",
    badges: ["No API key", "No account", "176 tools · $0"],
    verdictHead: "Birdeye when the data is the product. AutoCat when the answer is.",
    verdict: [
      "<b>Birdeye</b> gives breadth: many chains, deep history, saved views and an API that other products are built on. The free tier is a real view of that depth.",
      "<b>AutoCat</b> gives one answer per question on Solana — contract risk, bundle, concentration, depth, slippage — and gives all of it away, because none of it needs a paid indexer.",
      "Paying for Birdeye makes sense if you sell data or build on it. If you just need to know whether to touch a token, the free desk already covers it."
    ],
    rows: [
      ["Plan model", "Free tier, then paid plans", "No plans — everything free"],
      ["Account needed", "Yes, for saved views", "None"],
      ["API access", "Paid plans", "No API, by design"],
      ["Chains", "Multi-chain", "Solana only"],
      ["Token chart and trades", "Deep, with history", "Live DexScreener feed"],
      ["Holder analytics", "Yes", "Concentration, clusters, funding traces"],
      ["Contract risk", "Partial", "RugCheck score, flags, authorities"],
      ["Bundle and sniper detection", "Not the focus", "Bundle X-ray + forensics desk"],
      ["Slippage for your size", "Not covered", "Simulator + depth ladder"],
      ["Wallet tracking", "Yes, on paid tiers", "Public flow, no wallet needed"],
      ["Paper trading", "Not covered", "$10,000 paper arena"],
      ["Cost to a retail reader", "Free tier, then a subscription", "$0"]
    ],
    strengthHead: "Where Birdeye is worth the subscription",
    strength: [
      "Birdeye's value is plumbing. One token page collects price, pools, trades and history across many chains, and the same data is offered as an API that dashboards and bots build on. Keeping multi-chain indexers fed is expensive, and the pricing reflects that honestly.",
      "For anyone who wants historical depth, alerts, exports or a feed into their own tooling, a paid Birdeye plan is a reasonable monthly line. Nothing in AutoCat replaces an API, and this page will not pretend otherwise: AutoCat has no key, no endpoint and no uptime promise. It is a set of desks a person clicks."
    ],
    limitsHead: "Where the free tier runs out",
    limits: [
      "The parts a trader reaches for under time pressure — alerts, longer history, exports, API calls — are metered by plan. That is normal, and it means the free view stays a view rather than a daily toolkit. The paywall is not a flaw; it is where a data business has to put its line.",
      "What no data tier answers is the two questions that cost retail traders most: are these early wallets one hand, and what does my sell do to the pool? A feed shows the numbers; it does not read them. That is why AutoCat is built as checks with a verdict rather than another chart with more lines."
    ],
    toolsHead: "The free tier, as a set of checks",
    toolsIntro: "Five desks that answer the retail question without an account, an API key or a wallet.",
    tools: [
      ["Rug check", "RugCheck's score and flags, mint and freeze authority and LP status for any Solana mint, with the source named."],
      ["Bundle X-ray", "Splits the first buyers into wallets that arrived together and wallets that did not, then shows the supply each group still holds."],
      ["Whale clusters and exit impact", "Concentration, shared funding and a sell-impact simulator for the largest holders."],
      ["Depth ladder and slippage", "Shows what the pool absorbs at each price level and what your exact order size costs, fees included."],
      ["Net-ROI calculator", "Trading fees, priority cost and slippage in one number, so a two percent move stops looking like a win."],
      ["Paper arena", "A $10,000 virtual account on live prices to test a routine without a deposit."]
    ],
    stepsHead: "Using the free desk instead of a plan",
    steps: [
      ["Paste the mint", "Open autocatsol.com and drop the contract address into the scan box. No sign-up screen appears and nothing asks for a key."],
      ["Read risk, then ownership", "The rug card prints the contract state; the bundle and cluster desks show who owns the float. Those two together answer most pre-trade questions."],
      ["Size the trade and stop", "Run the depth ladder and the net-ROI calculator for the amount you were about to spend. If the number is worse than the setup, the setup was not real."]
    ],
    faq: [
      ["Is Birdeye's free tier enough for a retail trader?",
        "For charts, pools and a first look at a token, yes — it is a real product, not a demo. It runs out where retail traders actually lose money: alerts on a moving token, bundle forensics, and the slippage your own size would pay. Those are separate reads, and they are what AutoCat gives away."],
      ["Does AutoCat have an API like Birdeye?",
        "No. AutoCat is a browser terminal and a Telegram bot, not a data service. Everything it shows comes from free public feeds that are themselves documented and callable, but AutoCat does not resell them, does not issue keys and does not promise uptime. If you need programmatic access, Birdeye's API plans are the right product."],
      ["Which is better for someone new to Solana?",
        "AutoCat, because there is no account to create and every check prints what it read and what it cannot prove. A beginner with a paid analytics tier tends to trust a chart they do not yet know how to read; a beginner with a checklist learns the four questions that matter."],
      ["Can I run both?",
        "Yes, and many people do. Birdeye for history, cross-chain context and alerts; AutoCat for the contract, bundle, depth and exit read on the Solana mint in front of you. They disagree on nothing, because both read the same public chain."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-dexscreener",
    key: "DexScreener",
    relatedHead: "AutoCat vs DexScreener",
    title: "AutoCat vs DexScreener: Free Depth and Slippage",
    desc: "DexScreener shows the chart; AutoCat turns the same feed into a free depth ladder and a slippage number. What each does well, and why most traders keep both tabs open.",
    keywords: "autocat vs dexscreener, dexscreener slippage, solana pool depth, dexscreener alternative analysis, solana exit liquidity",
    eyebrow: "Comparison · Chart vs exit",
    h1: "AutoCat vs DexScreener: the chart, and the exit behind it",
    lede: "Every Solana trade starts on a chart, and for most people that chart is DexScreener. It is free, it is fast, and it shows the price honestly. What it does not show is what your own order does to that price, who owns the float, or what happens when the top wallets leave. AutoCat reads the same public feed and answers those; it is a second screen, not a replacement.",
    badges: ["Reads DexScreener's feed", "No wallet", "176 tools · $0"],
    verdictHead: "Keep DexScreener for the price. Open AutoCat for the cost of getting out.",
    verdict: [
      "<b>DexScreener</b> is the best free chart on Solana: pairs, liquidity, trades and filters across every DEX, with no account in the way.",
      "<b>AutoCat</b> turns that same feed into decisions — depth ladder, slippage at your size, bundle split, whale-exit impact and a pre-trade gate.",
      "One tells you what happened to the price. The other tells you what your trade will cost before you make it."
    ],
    rows: [
      ["Price and candles", "Yes — its core", "Yes — same public feed"],
      ["Pairs, liquidity, volume", "Yes", "Yes, plus a depth ladder"],
      ["Buy/sell tape", "Yes", "Yes — the tape cell"],
      ["Pool depth by price level", "Total only", "Ladder, level by level"],
      ["Slippage at your size", "Not covered", "Simulator with fees"],
      ["Sell impact of top wallets", "Not covered", "Whale-exit simulator"],
      ["Contract risk", "Not covered", "RugCheck score, flags, authorities"],
      ["Bundle and sniper split", "Not covered", "Bundle X-ray + funding trace"],
      ["Price alerts", "Yes, an account helps", "Not a chart — no alerts"],
      ["Paper trading", "Not covered", "$10,000 paper arena"],
      ["Chains", "Many", "Solana only"]
    ],
    strengthHead: "Why the chart stays open",
    strength: [
      "DexScreener won the default tab by doing the simple thing perfectly: pick a pair, see the price, check that liquidity is real, and find the same token on every DEX that lists it. The chart loads fast, the filters are deep enough to screen new pools, and none of it needs an account. AutoCat reads the same data rather than trying to redraw it.",
      "For watching a chart or setting a price alert there is nothing to fix, and this page is not an argument to close the tab. It is an argument for a second one, because a chart answers \"what is the price\" and a memecoin buyer usually needs three other answers first."
    ],
    limitsHead: "What a price chart cannot show",
    limits: [
      "Liquidity is a total, not a curve. A pool can display a healthy figure and still move five percent on a modest sell, because the liquidity sits thin across a range or in one position about to be pulled. The chart shows the total; it does not walk your order through the curve.",
      "A chart also cannot see ownership. Twenty fresh wallets buying in the first minute look like demand. A cluster appears only when those wallets are grouped by funding source and birth time, and a bundle only when you check which of them bought in the same slot. None of that is visible in candles, and all of it decides what happens when the chart turns green."
    ],
    toolsHead: "The off-chart reads, free",
    toolsIntro: "Five desks for the questions price cannot answer. All read-only, all wallet-free.",
    tools: [
      ["Pool-depth ladder", "Lays the deepest pool out by price level, so a liquidity headline becomes a number you can trade against."],
      ["Slippage simulator", "Runs a buy or sell at your size against live depth and shows the fill you would get, fees included."],
      ["Whale clusters and exit impact", "Groups top holders by shared funding, then models the price if they leave in one go."],
      ["Bundle X-ray", "Shows which early wallets arrived together and how much of the supply they still hold."],
      ["Contract security card", "RugCheck's score and flags, mint and freeze authority and LP lock on the same screen as the chart read."]
    ],
    stepsHead: "The two-tab routine",
    steps: [
      ["Find the token on DexScreener", "Use the chart you already trust. Pick the deepest pair and copy the mint address."],
      ["Paste the mint into AutoCat", "The market panel mirrors price and tape from the same feed; the depth, bundle and cluster desks load for that address."],
      ["Price the sell, not the buy", "Run the slippage simulator at the size you plan to exit. Most surprises on Solana live on the way out, not the way in."]
    ],
    faq: [
      ["Is AutoCat a replacement for DexScreener?",
        "No. AutoCat has no full charting screen and no price alerts; it reads DexScreener's public feed for price and tape. The two are complements: chart for direction and timing, AutoCat for depth, ownership and the cost of your own order."],
      ["Why did my order slip more than the liquidity number suggested?",
        "Because displayed liquidity is a total, not a curve. Your order walks the pool's price levels, and a thin range near the current price absorbs very little before the price moves. A depth ladder shows those levels directly, and a slippage simulator prices your exact size against them."],
      ["Can AutoCat tell me if a token is bundled?",
        "It shows the evidence: which early wallets share a funding source, which were created in the same window, which bought in the same slot, and how much supply remains. That is stronger than a badge, and still evidence rather than a verdict — a bundle can be harmless and a clean distribution can be one person."],
      ["Does AutoCat need a wallet or an account?",
        "Neither. Every tool is free, there is no sign-up, and the site cannot move funds. It is funded by ads and referral links to trading desks; your fee at those desks does not change, and the tools stay free either way."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-bubblemaps",
    key: "Bubblemaps",
    relatedHead: "AutoCat vs Bubblemaps",
    title: "AutoCat vs Bubblemaps: Free Bundle X-Ray (2026)",
    desc: "Bubblemaps draws the cluster; AutoCat asks who funded it and what is left. A fair comparison of visual maps and free bundle forensics on Solana.",
    keywords: "autocat vs bubblemaps, bubblemaps alternative free, solana wallet cluster, bundle forensics, wallet funding trace, bubble map solana",
    eyebrow: "Comparison · Map vs forensics",
    h1: "AutoCat vs Bubblemaps: the map, and the forensics under it",
    lede: "A bubble map answers the question everyone asks first: are these holders one person? Bubblemaps made that picture mainstream, and its free tier is genuinely useful. The question it leaves is the one that decides the trade — who funded those wallets, when were they born, and how much do they still hold? AutoCat draws the same map and then runs the trace.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "Bubblemaps for the clearest picture. AutoCat when the picture raises the next question.",
    verdict: [
      "<b>Bubblemaps</b> is the best-known visual graph of connected wallets, with a real free tier, multi-chain coverage and paid tooling on top.",
      "<b>AutoCat</b> shows holders and clusters as well as a bundle X-ray, wallet-birth clusters, funding traces and the sell-impact of the group.",
      "Use the map to see the shape. Use the trace to find out whether the shape is still dangerous."
    ],
    rows: [
      ["Price", "Free tier; paid plan on top", "Free — all 176 tools"],
      ["Account", "Free account for saved maps", "None"],
      ["Wallet connection", "Not needed to view", "Never asked"],
      ["Holder bubble map", "Yes — the core product", "Yes — interactive canvas"],
      ["Wallet-to-wallet links", "Yes", "Yes — funding and birth clusters"],
      ["Funding source of an early wallet", "Partial", "Full funding trace"],
      ["Same-slot bundle split", "Cluster view", "Bundle X-ray, slot by slot"],
      ["Amount the cluster still holds", "Not the focus", "Printed next to the cluster"],
      ["Sell impact of the cluster", "Not covered", "Whale-exit simulator"],
      ["Contract risk", "Not the focus", "RugCheck score, flags, authorities"],
      ["Slippage for your size", "Not covered", "Depth ladder + simulator"]
    ],
    strengthHead: "Where Bubblemaps is still the better tool",
    strength: [
      "Bubblemaps earned its place honestly. Before it, \"are these holders one person?\" meant opening a block explorer a dozen times and losing the thread halfway. Its map turns a holder list into a picture in one click, and the picture travels: people paste screenshots into group chats because the shape of a cluster is easier to argue about than a table of addresses.",
      "The free tier is not a demo. For a first pass on an unknown token the visual graph is faster than reading a holder table, and multi-chain coverage means the same habit works away from Solana. If a picture of connected wallets is all you need, there is no reason to open anything else."
    ],
    limitsHead: "Where the map stops",
    limits: [
      "A cluster says wallets are linked. It does not say how they were funded, how old they are, whether they bought in the deployer's slot, or how much they have already sold into the chart you are looking at. Those answers separate a bundle that is still a threat from one that already exited, and they need a different read than a graph.",
      "Deeper tooling — saved maps, alerts, heavier cluster analysis — sits behind a paid plan. That is a fair business, but it puts a card between a retail reader and the data that would tell them the most. None of that data is secret; it is public chain history, read slowly."
    ],
    toolsHead: "What AutoCat adds, for nothing",
    toolsIntro: "Five reads that start where the bubble map stops. Each is a card in the free terminal, and each names the public feed behind it.",
    tools: [
      ["Bubble map", "Holders drawn as bubbles, sized by balance, with the links AutoCat can prove from transfers and funding."],
      ["Wallet-birth cluster detector", "Finds wallets created in the same short window from the same source — a bundle prepared before launch rather than after."],
      ["Wallet funding tracer", "Follows the SOL that paid for an early wallet back to where it came from, so a colour becomes a nameable group."],
      ["Bundle X-ray", "Groups the earliest buyers by shared funder and slot and prints how much supply the group still holds."],
      ["Whale-exit simulator", "Models what the price does if the cluster sells together — the question the map raises and cannot answer."]
    ],
    stepsHead: "Map, trace, price",
    steps: [
      ["Paste the mint and open the map", "Drop the address into autocatsol.com; the bubble panel draws holders and clusters without asking for a wallet."],
      ["Trace the wallets that worry you", "Take the tightest cluster and run the funding trace and birth check. Shared funder plus same window is a much stronger signal than a line on a graph."],
      ["Price the group's exit", "Feed the cluster into the sell-impact simulator. A third of supply in one hand is a different fact when it is written in dollars of price impact."]
    ],
    faq: [
      ["Is there a free alternative to Bubblemaps?",
        "Yes — AutoCat's bubble map, bundle X-ray and funding tracer are free and need no account. Bubblemaps also has a free tier; the practical difference is the ceiling. AutoCat has no paid tier to hit, because every read comes from free public data: Solana RPC, DexScreener, RugCheck, Jupiter and GeckoTerminal."],
      ["Does a tight cluster mean the token is a rug?",
        "No. A cluster means wallets are related; it does not mean they bought together, that they are still holding, or that they intend to sell. A bundled launch can run for weeks, and a clean-looking distribution can be one person using fresh wallets. Treat the map as a reason to check further, not a verdict."],
      ["How does AutoCat know two wallets are connected?",
        "By following the SOL. Every Solana wallet that receives its first lamport from the same address, or is created in the same slot from the same payer, is a link that can be shown rather than guessed. AutoCat prints the transaction it used, so the reader can check the reasoning instead of trusting a line."],
      ["Can I use both tools together?",
        "That is the sensible way. Use Bubblemaps when you want the cleanest single picture of who is connected, then bring the mint to AutoCat for the funding trace, the bundle split, the depth ladder and the RugCheck report. The addresses are the same; the reads are different."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-photon",
    key: "Photon",
    title: "AutoCat vs Photon: Free Research Before the Trade",
    desc: "Photon is built for speed and earns on the trade; AutoCat is free, wallet-free research. What each is for, and the order that keeps fees from eating the edge.",
    keywords: "autocat vs photon, photon solana alternative, free solana research tool, photon fees, solana sniper terminal, pre-trade check",
    eyebrow: "Comparison · Research vs speed",
    h1: "AutoCat vs Photon: research first, speed second",
    lede: "Photon is a trading terminal: connect a wallet, watch launches, snipe and sell in one screen, and pay the desk for the trade. AutoCat is the page you open before that, and it costs nothing. They are not competitors so much as an order of operations, and getting the order right is most of the saving.",
    badges: ["No wallet", "Read-only", "176 tools · $0"],
    verdictHead: "Photon to execute. AutoCat to decide whether executing is worth it.",
    verdict: [
      "<b>Photon</b> is fast where speed matters: new pairs, one-click buys, presets and a wallet already connected when the launch appears.",
      "<b>AutoCat</b> is the check that keeps you out of the wrong launch: contract state, bundle, concentration, depth and the slippage your size would pay.",
      "Read free, then trade paid. The reverse order is how fees and bundles get paid out of your balance."
    ],
    rows: [
      ["Price to use", "Trading fee per order", "Free — no order to place"],
      ["Wallet", "Required", "Never asked"],
      ["Sign-up", "Wallet is the account", "None"],
      ["Buy and sell execution", "Yes — the product", "No — read only"],
      ["New-pair feed", "Yes, fast", "Token scans, refreshed on demand"],
      ["Contract risk", "Limited", "RugCheck score, flags, authorities"],
      ["Bundle and sniper split", "Basic holder view", "Bundle X-ray + funding trace"],
      ["Slippage at your size", "Estimated in the order box", "Ladder + simulator, before the order"],
      ["Sell impact of top wallets", "Not covered", "Whale-exit simulator"],
      ["Paper trading", "No", "$10,000 paper arena"],
      ["What it costs to look", "Nothing until you trade", "Nothing, ever"]
    ],
    strengthHead: "Where Photon wins",
    strength: [
      "Photon's edge is reaction time. Launches on Solana live for minutes, and a terminal that already holds a funded wallet, a preset buy amount and a sell button turns a read into an order without a single tab switch. For a trader whose strategy is entry speed, that is the whole product and it is worth the fee.",
      "It also keeps the loop tight: watch, buy, set a target, sell, all on one screen with live position values. AutoCat has nothing like that and does not want to; it cannot place an order, and pretending otherwise would make it a worse tool."
    ],
    limitsHead: "What speed does not include",
    limits: [
      "A trading terminal is optimised for the order, not for the decision. Its default screen assumes you have already decided; the contract, the bundle and the exit are somebody else's problem until the price is already moving. On a launch bought in the first slot, that is exactly when the decision needed to be made.",
      "The wallet is always connected, which is convenient and is also a standing permission. A read that needs no wallet keeps the balance out of reach while you think, and it keeps the habit of connecting separate from the habit of looking."
    ],
    toolsHead: "The free read before the order",
    toolsIntro: "Five checks that cost nothing and run before any wallet is connected to a desk.",
    tools: [
      ["Contract check", "RugCheck's score, flags, mint and freeze authority and LP status for the exact mint, with the source printed."],
      ["Bundle X-ray", "Shows how much supply landed in wallets that share a funder or slot, and whether they have sold."],
      ["Slippage and depth ladder", "Prices your intended size against live depth, so entry and exit are judged on the same numbers."],
      ["Whale-exit simulator", "Models the price if the largest holders leave together, which is what a fast entry usually walks into."],
      ["8-point pre-trade gate", "Contract, liquidity, concentration, bundle, momentum, cost, exit depth and dilution, graded before the order."]
    ],
    stepsHead: "Read here, trade there",
    steps: [
      ["See the launch anywhere", "Find it on a scan feed, a Telegram call or Photon's own list. Copy the mint address."],
      ["Run the free read", "Paste the mint into AutoCat. If the gate fails, no order is placed, no fee is paid and no wallet was exposed."],
      ["Take the good ones to Photon", "If it passes, open the desk from the ⚡ Fast Trade bar and execute there with the size the simulator said the pool can absorb."]
    ],
    faq: [
      ["Is AutoCat an alternative to Photon?",
        "Only for the research half. Photon executes trades and AutoCat cannot place, sign or route an order at all. If you need to buy, Photon or another desk does that; if you need to know whether to buy, AutoCat is free and needs no wallet."],
      ["Does AutoCat charge anything?",
        "No. There is no plan, no trial and no card. The site carries ads and referral links to trading desks; the links do not change the fee you pay at the desk, and every tool stays free whether you use them or not."],
      ["Why check before a fast launch if the price is moving?",
        "Because the checks take seconds and the loss takes the whole position. A contract read, a bundle split and a slippage number are three facts you can hold while the chart moves; without them, speed only gets you into a token you cannot leave."],
      ["Will AutoCat ever connect a wallet?",
        "No. Every figure comes from free public feeds, so a wallet connection would add risk without adding information. Not asking for one also means there is nothing on the site to phish and no approval to revoke after a bad launch."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-bullx",
    key: "BullX",
    title: "AutoCat vs BullX: Free Research, No Wallet",
    desc: "BullX is a fast multi-chain terminal that starts at a wallet. AutoCat is the free, read-only check you can run before connecting anything to anything.",
    keywords: "autocat vs bullx, bullx alternative, wallet free solana terminal, bullx access, solana research before trading, free solana tools",
    eyebrow: "Comparison · Check before connecting",
    h1: "AutoCat vs BullX: check first, connect later",
    lede: "BullX is a trading terminal with a reputation for speed, built around a connected wallet and a busy launch feed. That is a fine product for someone who has already decided to trade. AutoCat is the free page that answers the question before the wallet comes out — contract, bundle, concentration, depth — and it never asks to connect.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "BullX is the cockpit. AutoCat is the pre-flight check.",
    verdict: [
      "<b>BullX</b> puts a multi-chain launch feed, charts and execution in one place, and its speed is the reason people keep it open all day.",
      "<b>AutoCat</b> answers the safety and cost questions with public data, in the browser, with no wallet and no account to create.",
      "Use AutoCat to decide, BullX to act — and skip the launches that fail the check rather than paying to find out."
    ],
    rows: [
      ["Price to use", "Trading fee per order", "Free — nothing to trade"],
      ["Wallet", "Required", "Never asked"],
      ["Account / access", "Wallet or invite", "None"],
      ["Chains", "Multi-chain", "Solana only, by design"],
      ["Launch feed and charts", "Yes — the draw", "Token scans on demand"],
      ["Execution and presets", "Yes", "No — read only"],
      ["Contract risk", "Limited", "RugCheck score, flags, authorities"],
      ["Bundle and sniper split", "Basic", "Bundle X-ray + funding trace"],
      ["Slippage at your size", "In the order box", "Simulator + depth ladder"],
      ["Sell impact of top wallets", "Not covered", "Whale-exit simulator"],
      ["Paper trading", "No", "$10,000 paper arena"]
    ],
    strengthHead: "Where BullX is the right desk",
    strength: [
      "BullX's appeal is density: one screen with launches, charts, holder counts and a buy button, across more than one chain, tuned so that a trade takes two clicks. Once a strategy works, that speed is the difference between the price you saw and the price you get.",
      "Access has at times been invite or waitlist shaped, which is its own signal — it is built for people who trade a lot, and it behaves like it. For them the fee is a cost of doing business, not an obstacle."
    ],
    limitsHead: "Where a wallet-first terminal costs you",
    limits: [
      "Everything begins with a connection, and a connection is a permission. An approval can outlive the trade, and the habit of connecting a wallet to look at a token is exactly the habit drainers depend on. A trader who only wants to answer \"is this safe?\" should be able to do it without exposing a balance.",
      "A terminal also measures itself in fills, so its default screen is a buy button. Some of the most valuable reads end in \"not this one\", and that read is easier to make on a page that structurally cannot trade."
    ],
    toolsHead: "The wallet-free first pass",
    toolsIntro: "Five reads to run before connecting anything, all free and all in the browser.",
    tools: [
      ["Contract check", "RugCheck's score and flags, mint and freeze authority and LP status for the exact mint."],
      ["Bundle X-ray", "Groups the first buyers by funder and slot and shows how much supply the group still holds."],
      ["Whale clusters and exit impact", "Concentration, shared funding and what the top wallets would do to the price if they left."],
      ["Depth ladder and slippage", "Your order size against the real pool curve, with fees, before any wallet is connected."],
      ["Paper arena", "A $10,000 virtual account on live prices to test a routine without a deposit."]
    ],
    stepsHead: "Before the wallet comes out",
    steps: [
      ["Copy the mint from the feed", "Wherever you saw the launch, copy the contract address rather than opening the terminal yet."],
      ["Run the four free checks", "Contract, bundle, clusters and depth. If the setup fails the 8-point gate, close the tab and keep the wallet closed."],
      ["Trade on the desk you chose", "If it passes, open BullX or another desk from the ⚡ Fast Trade bar with a size the depth ladder says the pool can take."]
    ],
    faq: [
      ["Does AutoCat replace BullX?",
        "No. AutoCat cannot trade, has no launch feed and covers Solana only. BullX executes orders across chains. The comparison is about order: a free read that needs no wallet, then a trade on whichever desk fits your strategy."],
      ["Is it safe to connect a wallet to a trading terminal?",
        "That depends on the terminal and on what you approve. Keep the trading wallet separate from savings, revoke approvals you no longer use, and read what a signature actually authorises. AutoCat avoids the question by never asking for a connection at all."],
      ["Why does AutoCat not simply add trading?",
        "Because holding a key and asking for signatures would change what the site is. A read-only page can be used on any device, cannot be drained, and gives an honest \"no\" without a buy button next to it. Execution belongs on a desk built for it."],
      ["What does the free check actually catch?",
        "Live mint or freeze authority, unlocked LP, a bundle still holding supply, a top ten that would crush the price on exit, and slippage your size would pay. It will not catch a plan made off-chain or a team that waits a month; the pages say so instead of implying otherwise."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-axiom",
    key: "Axiom",
    title: "AutoCat vs Axiom: Free Research vs Trading App",
    desc: "Axiom bundles discovery, charts and execution behind a wallet. AutoCat's 176 free tools answer the safety questions without one. How the two fit together.",
    keywords: "autocat vs axiom, axiom solana alternative, axiom trading terminal, wallet free solana research, solana pre-trade check, axiom fees",
    eyebrow: "Comparison · Read vs execute",
    h1: "AutoCat vs Axiom: the read before the terminal",
    lede: "Axiom is a Solana trading terminal: discovery, charts, wallet tracking and execution in one product, behind a connected wallet. AutoCat is the read-only desk that answers the questions Axiom's screens raise but cannot settle — is the contract clean, is the float one hand, what does my sell cost? One is built for the trade, the other for the decision.",
    badges: ["No wallet", "Read-only", "176 tools · $0"],
    verdictHead: "Axiom for the order. AutoCat for the reason to place it.",
    verdict: [
      "<b>Axiom</b> is a serious execution product: fast charts, wallet and smart-money tracking, and a trading flow that does not leave the screen.",
      "<b>AutoCat</b> is free and read-only: contract risk, bundle forensics, clusters, depth and slippage, with no key and nothing to sign.",
      "Axiom tells you what the market is doing. AutoCat tells you what this token would cost you — before the wallet is connected."
    ],
    rows: [
      ["Price to use", "Trading fee per order", "Free"],
      ["Wallet", "Required", "Never asked"],
      ["Sign-up", "Wallet is the account", "None"],
      ["Charts and discovery", "Yes — the product", "Token scans, not a charting suite"],
      ["Trading and presets", "Yes", "No — read only"],
      ["Wallet / smart-money tracking", "Yes", "Public flow and clusters"],
      ["Contract risk", "Partial", "RugCheck score, flags, authorities"],
      ["Bundle and sniper split", "Basic", "Bundle X-ray + funding trace"],
      ["Slippage at your size", "In the order form", "Simulator + depth ladder"],
      ["Sell impact of top wallets", "Not covered", "Whale-exit simulator"],
      ["Paper trading", "Not covered", "$10,000 paper arena"]
    ],
    strengthHead: "Where Axiom is the better product",
    strength: [
      "Axiom's case is integration. Discovery, charts, wallet labels and execution live in one place, so a trader who knows the routine never has to copy an address between tabs. Its tracking of labelled wallets is genuinely useful, and the speed of the flow is the point of paying per trade.",
      "For someone trading several times a day, that density is worth more than any single feature. AutoCat will not replace it, and it does not try: there is no chart, no order form and no ambition to hold a key."
    ],
    limitsHead: "What a terminal leaves to the reader",
    limits: [
      "A terminal shows you what it has, which is price, liquidity and flow. It does not audit the contract for you, split a bundle by funder, or tell you the dollar cost of the top wallets leaving together. Those answers are a different kind of work, and on most terminals they are left as an exercise.",
      "The wallet is also always on. Convenient, and a standing permission: an approval signed during a fast trade can remain after the position is closed. A read that needs no wallet keeps the two habits — looking and signing — from merging into one."
    ],
    toolsHead: "The free questions before an order",
    toolsIntro: "Five desks that answer what a trading screen assumes you already know.",
    tools: [
      ["Rug check", "RugCheck's score, flags, mint and freeze authority and LP status, printed with the feed it came from."],
      ["Bundle X-ray", "Which early wallets arrived together, and how much of the supply they still hold."],
      ["Wallet funding tracer", "Follows the SOL behind an early wallet so a cluster becomes a group you can name."],
      ["Depth ladder and slippage", "What the pool absorbs at each level and what your order size actually pays."],
      ["8-point pre-trade gate", "Eight checks graded together, so \"looks fine\" becomes a list of things that passed or did not."]
    ],
    stepsHead: "Decide, then execute",
    steps: [
      ["Start from the mint, not the screen", "Copy the contract address from wherever you found it. No wallet prompt appears on AutoCat at any point."],
      ["Pass the gate or stop", "Contract, bundle, clusters, depth and the net-ROI calculator. A failed gate costs nothing and signs nothing."],
      ["Execute on Axiom or another desk", "Take the passing setups to the desk you trust from the ⚡ Fast Trade bar, with the size the depth ladder supports."]
    ],
    faq: [
      ["Is AutoCat competing with Axiom?",
        "Only on the research half, and not very hard: AutoCat cannot trade at all. Axiom is an execution terminal; AutoCat is a read-only set of checks. Most people who use both read on AutoCat and trade on a desk like Axiom."],
      ["Does AutoCat show charts?",
        "Not as a charting suite. It shows price, 24h change with shorter context, volume, pool depth and the buy/sell tape from DexScreener's public feed, plus token scans. For candles and drawing tools, a charting desk is the right place."],
      ["What can AutoCat see that a terminal cannot?",
        "The contract's permissions, the funding history of early wallets, the bundle split by slot, and the modelled impact of a holder exit. Those come from contract state and older transactions rather than live flow, which is why a trading screen usually skips them."],
      ["Do I need to pay for anything on AutoCat?",
        "No. Every one of the 176 tools is free, there is no account and no card. Ads and referral links keep it running; the links do not change what you pay at the desk and nothing on the site can move funds."]
    ]
  },

  /* ==================================================================
     Three-way pages. `cols` compares the named products with each other;
     AutoCat is not a bot, a wallet or an exchange, so it stays out of the
     table and the free read gets its own section instead.
     ================================================================== */

  /* ------------------------------------------------------------------ */
  {
    slug: "trojan-vs-gmgn-vs-maestro",
    key: "Trojan vs GMGN vs Maestro",
    relatedHead: "Trojan · GMGN · Maestro",
    cols: ["Trojan Bot", "GMGN", "Maestro"],
    tableTitle: "Three Solana Telegram bots, side by side",
    faqHead: "Trojan, GMGN and Maestro: questions people ask",
    crumbLast: "Trojan vs GMGN vs Maestro",
    title: "Trojan vs GMGN vs Maestro: Bots, Fees, 2026",
    desc: "Three Telegram bots for Solana trading compared on chains, wallet model, sniping and copy trading — plus the free checks to run before you fund one of them.",
    keywords: "trojan vs gmgn vs maestro, solana telegram trading bot, best solana sniper bot, trojan bot fees, gmgn bot, maestro bot comparison",
    eyebrow: "Comparison · Telegram bots",
    h1: "Trojan vs GMGN vs Maestro: which bot, and what to check first",
    lede: "These three do the same job in the same place: a Telegram chat where a message buys a token before the chart has finished drawing. The differences are in chains, wallet model and how much of the decision the bot makes for you. What none of them does is check the token — and that is the part that costs people the most.",
    badges: ["3 bots compared", "No wallet needed here", "176 tools · $0"],
    verdictHead: "All three can trade. None of them will tell you not to.",
    verdict: [
      "<b>Trojan</b> is the Solana-first bot most people meet first: sniping, copy trading and presets in a chat window, with a fee discount through a referral code.",
      "<b>GMGN</b> pairs its bot with a web terminal and smart-money labels, which makes it the strongest of the three for tracking who is buying.",
      "<b>Maestro</b> covers the most chains and the most bot commands, which suits someone who trades the same way on several networks."
    ],
    rows: [
      ["Where it runs", "Telegram only", "Telegram and a web terminal", "Telegram only"],
      ["Chains", "Solana first", "Solana and other chains", "Multi-chain, Solana included"],
      ["Snipe a new launch", "Yes", "Yes", "Yes"],
      ["Copy trading", "Yes", "Yes", "Yes"],
      ["Preset buy/sell and TP/SL", "Yes", "Yes", "Yes"],
      ["Portfolio and PnL view", "In chat", "Web dashboard", "In chat"],
      ["Smart-money wallet labels", "Limited", "Yes — its strength", "Limited"],
      ["Holder and bundle view", "Basic", "Holder list and chart", "Basic"],
      ["Contract risk (mint, freeze, LP)", "Not covered", "Partial", "Not covered"],
      ["How the wallet is held", "Bot wallet; import or generate", "Bot wallet in the terminal", "Bot wallet; import or generate"],
      ["Fee", "Per trade; check the bot", "Per trade; check the terminal", "Per trade; check the bot"]
    ],
    strengthHead: "What each bot is actually best at",
    strength: [
      "Trojan's advantage is focus. It does Solana sniping and copy trading in a chat, with a short command set most people learn in an afternoon, and the referral discount makes the per-trade fee easier to accept. If your whole routine happens in Telegram, nothing about it feels like a workaround.",
      "GMGN's advantage is context. The same account sees labelled wallets, a real chart and holder data in the web terminal, so \"this wallet bought\" comes with a history of what that wallet usually does. Maestro's advantage is reach: more chains and more commands, which matters if you run one routine across Solana and EVM networks instead of learning a bot per chain."
    ],
    limitsHead: "The three risks the bots share",
    limits: [
      "First, the wallet. Every bot trades from a wallet it holds or imports, which means the key or the signing right lives somewhere you do not fully control. Fund it with trading capital only, never with savings, and treat the bot's own security as part of your position size.",
      "Second, the decision. A bot is a buy button with a queue behind it; it will execute on a token whose mint authority is live as happily as on a clean one. Third, the fee: per-trade percentages are small per trade and large per month, and they are charged whether or not the token was worth buying."
    ],
    toolsHead: "The check to run before you fund a bot",
    toolsIntro: "Four free reads on autocatsol.com that answer what a bot will not. No wallet, no sign-up, no trade.",
    tools: [
      ["Contract check", "RugCheck's score and flags, mint and freeze authority and LP status for the mint you are about to snipe."],
      ["Bundle X-ray", "Shows whether the first buyers are one group and how much of the supply that group still holds."],
      ["Depth ladder and slippage", "What the pool absorbs at your size — the number a sniper buy ignores until the fill comes back."],
      ["Whale-exit simulator", "What the price does if the top wallets leave together, before the bot buys into their exit."]
    ],
    stepsHead: "Before the first command",
    steps: [
      ["Read the mint on AutoCat", "Paste the contract into the free terminal. Contract, bundle, depth and clusters load without a wallet or a bot."],
      ["Fund a trading wallet, not your main one", "Whatever bot you pick, give it a wallet with only the capital you can lose, and check what the bot can do with it."],
      ["Set the preset from the depth, not from the chart", "Size the buy to what the pool can absorb and the sell to what it can return. The bot will not do that arithmetic for you."]
    ],
    faq: [
      ["Which of the three has the lowest fees?",
        "They all charge a percentage per trade and they change their schedules, so the only honest answer is to read each bot's current fee message before funding it. Watch for the parts that are easy to miss: a fee on the buy, a fee on the sell, and a separate charge for snipes or copy trades."],
      ["Is it safe to import a wallet into a Telegram bot?",
        "It is a real transfer of risk. Whoever holds the key can move the balance, and a bot is a third party with a chat interface. Use a fresh wallet funded with trading capital only, never a wallet that holds savings or NFTs, and keep a separate wallet for anything you want to keep."],
      ["Can I copy trade with all three?",
        "Yes, all three offer copy trading in some form: follow a wallet and mirror its buys. The difference is in the data behind the recommendation — GMGN labels wallets and shows history, the other two lean on the wallet you paste in — so the quality of the wallet you copy matters more than the bot."],
      ["What should I check on a token before a bot buys it?",
        "Mint and freeze authority, LP lock or burn, whether the early buyers are one funded group, how much that group still holds, and what your sell would slip. That is four free reads on AutoCat; a bot will skip all four and buy anyway."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "okx-web3-vs-phantom-vs-solflare",
    key: "OKX Web3 vs Phantom vs Solflare",
    relatedHead: "OKX Web3 · Phantom · Solflare",
    cols: ["OKX Web3", "Phantom", "Solflare"],
    tableTitle: "Three Solana wallets, side by side",
    faqHead: "OKX Web3, Phantom and Solflare: questions people ask",
    crumbLast: "OKX Web3 vs Phantom vs Solflare",
    title: "OKX Web3 vs Phantom vs Solflare: Wallets (2026)",
    desc: "Three Solana wallets compared on chains, hardware support, in-wallet swaps and the security questions worth asking before you fund one — plus a free pre-trade read.",
    keywords: "okx web3 vs phantom vs solflare, best solana wallet, phantom alternative, solflare wallet, solana wallet comparison, okx wallet solana",
    eyebrow: "Comparison · Wallets",
    h1: "OKX Web3 vs Phantom vs Solflare: which wallet, and why",
    lede: "All three hold SOL, sign transactions and swap tokens, and all three keep the keys on your side. The difference is what surrounds the keys: how many chains, which hardware wallets, how much is built into the app, and how much of the security model you can see. Pick for the routine you actually have, not for the longest feature list.",
    badges: ["3 wallets compared", "No wallet needed here", "176 tools · $0"],
    verdictHead: "Phantom for most Solana users. Solflare for Solana natives. OKX for one wallet across everything.",
    verdict: [
      "<b>Phantom</b> is the default for a reason: clean interface, broad dApp support and a mobile app that does not fight you.",
      "<b>Solflare</b> is built around Solana staking and governance and is the pick if Solana is most of what you do.",
      "<b>OKX Web3</b> makes sense if you already use OKX and want one wallet across many chains and one exchange in the same app."
    ],
    rows: [
      ["Where it runs", "Extension, mobile, web portal", "Extension, mobile", "Extension, mobile"],
      ["Chains", "Solana plus many networks", "Solana plus EVM networks", "Solana plus EVM networks"],
      ["Solana swap built in", "Yes — aggregator routing", "Yes", "Yes"],
      ["Hardware wallet signing", "Ledger", "Ledger and other supported devices", "Ledger"],
      ["Native SOL staking", "Yes", "Yes", "Yes — a focus"],
      ["NFT view and transfer", "Yes", "Yes", "Yes"],
      ["dApp browser and WalletConnect", "Yes", "Yes", "Yes"],
      ["Multiple accounts in one app", "Yes", "Yes", "Yes"],
      ["Exchange account in the same app", "Yes — OKX", "No", "No"],
      ["Wallet-level swap fee", "Check current schedule", "Check current schedule", "Check current schedule"],
      ["Contract or bundle read inside", "No", "No", "No"]
    ],
    strengthHead: "What each wallet does better",
    strength: [
      "Phantom won the default slot by being legible: one screen per job, a clear approval prompt, and enough dApp coverage that almost nothing on Solana fails to connect. It is the wallet you can hand to someone who has never held a token and not lose an afternoon to it.",
      "Solflare is the one that feels built by people who stake: staking, validator choice and governance sit in the main flow rather than in a submenu, and the extension is comfortable with multiple accounts. OKX Web3 is the opposite bet — one wallet for every chain, attached to an exchange account, which is convenient if OKX is already where your funds live."
    ],
    limitsHead: "What no wallet does for you",
    limits: [
      "A wallet is a key holder, not an analyst. It will sign a swap on a token with a live mint authority as happily as on a clean one, and it will show a balance move without explaining why. None of the three tells you whether the float is one hand or what your sell would cost.",
      "The security model is also yours to run. Seed phrase offline, approvals reviewed, a separate wallet for experiments, and a habit of reading what a signature actually authorises. A wallet can prompt you; it cannot decide for you."
    ],
    toolsHead: "The check before you fund any of them",
    toolsIntro: "Free reads on autocatsol.com that need no wallet at all — useful precisely because the wallet is not connected yet.",
    tools: [
      ["Rug check", "Contract state, mint and freeze authority and LP status for any Solana mint, with the source named."],
      ["Bundle X-ray", "Whether the early buyers are one funded group, and how much of the supply they still hold."],
      ["Whale clusters", "Which top holders are connected and what their combined balance means for the price."],
      ["Slippage and depth", "What your swap would cost at your size, before the wallet asks you to approve it."]
    ],
    stepsHead: "Wallet, then read, then swap",
    steps: [
      ["Pick the wallet for your routine", "One chain and staking: Solflare. Everything on Solana with the fewest surprises: Phantom. One wallet across many chains and an exchange: OKX Web3."],
      ["Keep the research wallet-free", "Do the contract, bundle and depth reads on AutoCat before connecting. The wallet stays closed while you decide."],
      ["Approve one thing at a time", "Swap, then check the approval list, then revoke what you no longer use. A wallet connection can outlive the trade it was made for."]
    ],
    faq: [
      ["Which Solana wallet is the safest?",
        "All three are non-custodial and store keys on your device, so the difference is mostly in what you do with them: a hardware wallet for large balances, a separate wallet for experiments, and no seed phrase typed into a chat. No wallet is safer than another if the phrase is stored in a screenshot."],
      ["Can I use the same seed phrase in two wallets?",
        "You can import it, but then one compromise affects both, and it becomes harder to tell which app caused it. A cleaner setup is one wallet per purpose: a cold wallet for savings, a hot wallet for trading, and a throwaway for new dApps."],
      ["Do these wallets check whether a token is a scam?",
        "They can warn about known malicious dApps and show token warnings, but they do not audit the mint you are buying. None of the three shows mint authority, bundle status or your sell impact. That is a separate read, which is why AutoCat exists."],
      ["Does AutoCat need a wallet connection?",
        "No, and it never asks. Every figure comes from free public feeds, so the site can be used on a borrowed laptop or a phone with nothing installed. There is no key on the site and nothing to revoke afterwards."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bybit-vs-okx-solana-fees",
    key: "Bybit vs OKX",
    relatedHead: "Bybit · OKX · Binance",
    cols: ["Bybit", "OKX", "Binance"],
    tableTitle: "Three exchanges, side by side on Solana",
    faqHead: "Bybit, OKX and Binance: questions people ask",
    crumbLast: "Bybit vs OKX vs Binance",
    title: "Bybit vs OKX vs Binance: Solana Fees (2026)",
    desc: "Maker, taker, funding and withdrawal: how the three big exchanges charge for Solana trading in 2026, and how to work out your own real cost in five minutes.",
    keywords: "bybit vs okx fees, solana trading fees comparison, bybit sol fee, okx sol fee, binance sol fee, cheapest exchange solana",
    eyebrow: "Comparison · Exchange fees",
    h1: "Bybit vs OKX vs Binance: what a SOL trade really costs",
    lede: "The headline fee is the smallest part of the bill. Between maker and taker rates, VIP tiers, funding on perpetuals and the withdrawal fee at the end, two exchanges that look identical on a comparison site can cost different amounts for the same round trip. This page compares structure, not just numbers, and shows the arithmetic you can run on your own sizes.",
    badges: ["No numbers that age", "Fee structure", "176 tools · $0"],
    verdictHead: "Compare the structure, then the tier you would actually be in.",
    verdict: [
      "<b>Bybit</b> is straightforward: clear tiers by 30-day volume, deep SOL spot and perpetual markets, and a welcome offer through an invite code.",
      "<b>OKX</b> adds a token-holding discount on top of volume tiers and a Web3 wallet in the same app, which suits people who trade on-chain and on-exchange.",
      "<b>Binance</b> has the deepest SOL liquidity of the three, which usually shows up in spread rather than in the published fee."
    ],
    rows: [
      ["SOL spot pairs", "SOL/USDT, SOL/USDC, SOL/BTC", "SOL/USDT, SOL/USDC, SOL/BTC", "SOL/USDT, SOL/USDC, SOL/BTC"],
      ["SOL perpetual futures", "Yes, USDT-margined", "Yes, USDT and coin-margined", "Yes, USDT and coin-margined"],
      ["Spot fee model", "Tier by 30-day volume", "Tier by volume and token holdings", "Tier by volume and token holdings"],
      ["Futures fee model", "Tier by volume", "Tier by volume and holdings", "Tier by volume and holdings"],
      ["Funding interval", "Every 8 hours, per market", "Every 8 hours, per market", "Every 8 hours, per market"],
      ["Withdrawal fee on SOL", "Network fee, varies by load", "Network fee, varies by load", "Network fee, varies by load"],
      ["Deposit network", "Solana (SPL)", "Solana (SPL)", "Solana (SPL)"],
      ["Referral or invite discount", "Welcome offer via invite", "Fee discount via invite", "Code-based discount"],
      ["Copy trading", "Yes — a focus", "Yes", "Yes"],
      ["API and bot access", "Yes", "Yes", "Yes"],
      ["Where the fee is published", "Fee schedule page", "Fee schedule page", "Fee schedule page"]
    ],
    strengthHead: "How to read the fee difference yourself",
    strength: [
      "The mistake is comparing the base taker rate for an account that will never stay at base. Every one of the three moves you down a tier as 30-day volume grows, and two of them also give a discount for holding their own token. The fee that matters is the one on the row your volume would put you in — and it changes again the month your volume doubles or stops.",
      "For Solana specifically, spread and depth often matter more than the published rate. A pair with a tighter book can save more than a fee tier does on a large order, and a perp with better funding can cost less to hold for a week than the cheaper taker fee saves on entry. Look at the book and the funding history, not only the schedule."
    ],
    limitsHead: "What the headline number leaves out",
    limits: [
      "A round trip pays the fee twice. At a 0.10 percent taker rate, a $2,000 buy and sell costs about $4; at 0.60 percent, the same trip costs about $24. Neither figure includes the spread you cross twice or the funding you pay if the position is a perp held overnight — the two costs that most often turn a small win into a loss.",
      "Withdrawals add the last line. Moving SOL back to a wallet or to a trading terminal costs a network fee that varies with chain load, and moving it between exchanges can cost more than the trade saved. Count the full path from bank to token and back, not just the order."
    ],
    toolsHead: "Free tools for the on-chain half",
    toolsIntro: "The exchange fee is only the first cost. These desks price the rest, and need no account at all.",
    tools: [
      ["Net-ROI calculator", "Trading fee, priority cost and slippage in one number, so a two percent move stops looking like profit."],
      ["Slippage simulator", "What your buy or sell actually fills at, at your size, against live pool depth."],
      ["Pool-depth ladder", "How much the pool absorbs at each price level — the on-chain equivalent of order-book depth."],
      ["Rug check", "Contract risk for the token you are about to move off the exchange and into a wallet."]
    ],
    stepsHead: "Work out your own cost in three steps",
    steps: [
      ["Find your tier, not the base tier", "Open each exchange's fee page and read the row your 30-day volume would put you in. Write down maker and taker for spot and for perps separately."],
      ["Price the full round trip", "Add the fee twice, the spread once each way, funding for as long as you plan to hold, and the withdrawal fee at the end."],
      ["Check the on-chain leg on AutoCat", "If the plan is to move SOL on-chain, run the depth ladder and slippage simulator first. The exchange fee can be the cheapest part of the trip."]
    ],
    faq: [
      ["Which exchange has the lowest Solana fees?",
        "It depends on your volume and whether you hold their token, because all three discount by tier and two by holdings. Rather than a single winner, compare the tier you would sit in this month, then check the spread on the SOL pair you actually trade — on large orders, spread often outweighs the published difference."],
      ["Are maker or taker fees what I pay?",
        "Both, depending on how the order fills. A limit order that rests in the book is usually the cheaper maker rate; a market order that takes liquidity pays the taker rate. A strategy that only ever uses market orders should compare taker rows and ignore the maker column."],
      ["What does funding cost on a SOL perpetual?",
        "Funding is paid between longs and shorts every interval, usually every eight hours, at a rate set by the market. It can be a cost or a credit, and it compounds over a hold. On a position held for days it can exceed the trading fee, so check the funding history of that contract before choosing where to trade."],
      ["Can I trade Solana on these exchanges without a Korean bank account?",
        "Availability and deposit methods differ by country and change with regulation. Check the exchange's own deposit page for your country rather than a comparison article, and note that trading through a referral link does not change your eligibility. AutoCat lists these desks as links only; it does not handle funds."]
    ]
  },

];

/* Short labels for the hub, related block and footer chips. The chip label
   is what the home-page footer shows, so two pages about the same product
   need two different chips; the related block uses the page's own
   `relatedHead` instead. */
const SHORT = {
  "bubblemaps-alternative": ["Bubblemaps", "Free bubble and bundle map"],
  "birdeye-free-alternative": ["Birdeye", "Free 176-tool alternative"],
  "rugcheck-vs-autocat": ["RugCheck", "Contract risk vs full check"],
  "dexscreener-tools-alternative": ["DexScreener", "The off-chart reads"],
  "gmgn-vs-autocat": ["GMGN", "Research without a wallet"],
  "autocat-vs-rugcheck": ["RugCheck: full read", "The score and the exit"],
  "autocat-vs-birdeye-free": ["Birdeye: free tier", "What the free plan covers"],
  "autocat-vs-dexscreener": ["DexScreener: depth", "Chart vs exit cost"],
  "autocat-vs-bubblemaps": ["Bubblemaps: bundles", "Map vs forensics"],
  "autocat-vs-photon": ["Photon", "Research before speed"],
  "autocat-vs-bullx": ["BullX", "Check before connecting"],
  "autocat-vs-axiom": ["Axiom", "Read vs execute"],
  "trojan-vs-gmgn-vs-maestro": ["Trojan·GMGN·Maestro", "Three Telegram bots"],
  "okx-web3-vs-phantom-vs-solflare": ["OKX·Phantom·Solflare", "Three Solana wallets"],
  "bybit-vs-okx-solana-fees": ["Bybit·OKX·Binance", "What a SOL trade costs"]
};

/* Batch 2 — pages 16 to 20: three-way DEX, checker, bot and wallet
   comparisons plus the two-way launchpad page. Read through the same
   export so the builder, the hub, the home-page footer chips and the
   tests all see one list. */
const { PAGES2, SHORT2 } = require("./compare-pages.batch2.js");

/* Batch 3 — pages 21 to 25: the explorer, the embedded swap widget, the
   honeypot score, the paid analytics dataset and the Telegram sniper. */
const { PAGES3, SHORT3 } = require("./compare-pages.batch3.js");

/* Batch 4 — pages 26 to 30: the multi-chain chart, the free DEX terminal,
   the wallet tracker, and two Telegram desks (Banana Gun, BONKbot). */
const { PAGES4, SHORT4 } = require("./compare-pages.batch4.js");

/* Batch 5 — page 31: DEXTools asked from the other direction, so the pair
   with the "dextools-alternative" page of batch 4 is complete. */
const { PAGES5, SHORT5 } = require("./compare-pages.batch5.js");

module.exports = {
  PAGES: PAGES.concat(PAGES2, PAGES3, PAGES4, PAGES5),
  SHORT: Object.assign({}, SHORT, SHORT2, SHORT3, SHORT4, SHORT5),
  LAST_CHECKED,
  TODAY,
  MODIFIED
};
