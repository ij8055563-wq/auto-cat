/* =====================================================================
   Wave B (2026-12-09) · /compare/ 30 → 31 — the pair page for the
   DEXTools comparison.

   Why it exists: /compare/autocat-vs-dextools.html was quoted in a draft
   and tried in Search Console's live test before it was ever built, and the
   answer was 404. This is the other direction of the "dextools-alternative"
   page that already lives in batch 4, so a reader who types either name
   lands on a page written for that name.

   Source of truth for every competitor fact below (read on 2026-12-08 and
   re-checked on 2026-12-09):

     DEXTools   info.dextools.io (plan table: FREE / STANDARD / PREMIUM),
                info.dextools.io/crypto-glossary/dextscore/ (1–99),
                www.dextools.io (charts, pair explorer, new-pairs feed,
                multichart, wallet tracker, DEXT token)

   Copy rules (same as the rest of the cluster):
     · No competitor price numbers — plan names only.
     · No holder counts, no profit promises, no "100x".
     · DEXTools is credited where it is strong.
     · Every AutoCat claim is a tool that exists on autocatsol.com.
   ===================================================================== */
"use strict";

const PAGES5 = [
  {
    slug: "autocat-vs-dextools",
    key: "DEXTools",
    title: "AutoCat vs DEXTools: The Mint Read Behind the Chart",
    desc: "DEXTools charts a token across a hundred chains and folds its checks into one DEXTscore. AutoCat prints the parts — authorities, bundle, exit cost — free, with no wallet.",
    keywords: "autocat vs dextools, dextools comparison, dextools alternative solana, dextscore explained, free solana token check, solana contract authority, check token without wallet",
    eyebrow: "Comparison · Score vs the parts",
    relatedHead: "DEXTools: the multi-chain chart",
    h1: "AutoCat vs DEXTools: the chart, and the mint under it",
    lede: "DEXTools is the app that taught a generation of traders to read a pair instead of a tweet: a live feed of new pools, a pair explorer, charts across more than a hundred chains and a score next to the ticker. Its free tier is a working product, not a demo. This page is about the layer below it — the mint itself, the wallets that arrived first, and what your own sell would do to a pool this thin. That read is free here and asks for no wallet.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "DEXTools to find it and chart it. AutoCat to take the mint apart.",
    verdict: [
      "<b>DEXTools</b> is a multi-chain trading app: new pairs, pair explorer, multichart, wallet tracker, alerts and a DEXTscore between 1 and 99, on Free, Standard and Premium plans.",
      "<b>AutoCat</b> is a read-only Solana desk: RugCheck's score with the flags that moved it, mint and freeze authority as named fields, the bundle behind the launch, and a depth ladder for a specific sell size.",
      "A composite score tells you a token is worth a second look. It does not tell you what to look at — that is the part this page is for."
    ],
    rows: [
      ["What it is", "Multi-chain charting and trading app", "Read-only Solana research terminal"],
      ["Plans", "Free · Standard · Premium", "Free — every tool, no paid tier"],
      ["Wallet", "Connected for trading, positions and alerts", "Never asked"],
      ["Networks", "Multi-chain, Solana included", "Solana only"],
      ["Charting", "Yes — the core of the product", "None; a chart link opens the pool"],
      ["Token score", "DEXTscore, a 1–99 composite", "RugCheck score and the flags behind it"],
      ["Mint and freeze authority", "Inside the audit panel", "Three named rows per mint"],
      ["Bundle and fresh-wallet trace", "Not a separate read", "Bundle X-ray and funding trace"],
      ["Exit cost at your size", "Liquidity figure on the pair", "Depth ladder and slippage simulator"],
      ["Paper trading", "Not covered", "$10,000 paper arena"]
    ],
    strengthHead: "Where DEXTools is the better product",
    strength: [
      "DEXTools' case is breadth and habit. One interface covers Solana, Ethereum, Base and a long tail of smaller chains, and the things a trader does twenty times a day — scan the new-pairs feed, open a pair, keep four charts in one window, set an alert — behave the same everywhere. If you trade across chains, that consistency is worth more than any single check.",
      "The DEXTscore is also an honest piece of engineering. It rolls contract, liquidity, holder, pool and tax signals into one number so that a hundred pairs can be triaged in a minute, and DEXTools publishes which inputs feed it. For a first pass across many chains, no free read is faster."
    ],
    limitsHead: "What a composite score cannot carry",
    limits: [
      "An average hides its worst input. A token can score respectably on activity and audit links while its float sits in a handful of wallets funded from one source, and the number will not move: those are facts about older transactions, not about the pair's current state. Reading them is separate work, and it is the work that decides whether the liquidity on the chart will still be there when you sell.",
      "DEXTools is also built around a wallet and around the trade. Positions, favourites, alerts and the deeper analytics all assume a connection, and the plans that remove ads and widen alert channels are subscriptions. None of that is unfair — it is simply a different product from a page you can open before you own anything, with nothing to sign."
    ],
    toolsHead: "The parts behind the score, free",
    toolsIntro: "Five cards in the free terminal that answer the question a 1–99 badge raises. Each names the public feed it read.",
    tools: [
      ["RugCheck panel", "Score, every flag, mint authority, freeze authority and LP state as separate rows, so a low number has a visible reason instead of an inferred one."],
      ["Bundle X-ray", "Groups the earliest buyers by shared funder and slot and prints how much of the supply arrived together — the input no composite can weight for you."],
      ["Wallet funding tracer", "Follows the SOL behind an early wallet to where it came from, so a colour on a chart becomes a group you can describe."],
      ["Depth ladder and slippage", "Reserves at each price level and what a sell of your exact size returns, instead of a single liquidity figure on a pair page."],
      ["8-point pre-trade gate", "Eight checks in the order that matters, graded together, so \"looks fine\" turns into a list of things that passed or did not."]
    ],
    stepsHead: "From a DEXTools pair to a decision",
    steps: [
      ["Copy the mint, not the ticker", "On the DEXTools pair page, copy the contract address. Tickers repeat across mints and chains; the address does not."],
      ["Read the parts, not the average", "Paste it into autocatsol.com. RugCheck's score, both authorities, the bundle split and the pool depth load in seconds, in the browser, with no wallet and no sign-up."],
      ["Size against the exit", "Use the depth ladder to see what your intended position returns if you sell. If that number is worse than the entry, the chart was answering a different question."]
    ],
    faq: [
      ["Is AutoCat a DEXTools alternative?",
        "For Solana research, partly: AutoCat runs 176 free tools in the browser — RugCheck contract risk, bundle and funding forensics, pool depth and slippage — with no account, no API key and no wallet. It has no charts and no trading, so it is not a replacement for DEXTools' pair explorer. The two sit on either side of a decision: chart there, check here."],
      ["What is the DEXTscore, and how should I read it?",
        "It is DEXTools' own 1–99 rating built from contract, liquidity, holder, pool and tax signals plus external audit references. Treat it as triage: it tells you which token deserves a closer read. Because its inputs are averaged, a strong total can sit on a weak component, and a brand-new token scores low largely for having no history to score."],
      ["Does AutoCat need a wallet?",
        "No, at no point. There is no trading, no signature and no account, so there is nothing for a connection to authorise. Every figure comes from free public feeds — DexScreener, RugCheck, GeckoTerminal and Solana RPC — read in your browser, and the page prints which feed produced each number."],
      ["Which one should I use first on a new token?",
        "Whatever you already have open. If a pair came from DEXTools, copy the mint out of it and run the free checks before you size anything: the authorities, the bundle behind the first buyers and the depth for your size are three answers a chart does not carry. Then go back to the chart with a reason instead of a hunch."]
    ]
  }
];

const SHORT5 = {
  "autocat-vs-dextools": ["DEXTools: score", "The parts behind it"]
};

module.exports = { PAGES5, SHORT5 };
