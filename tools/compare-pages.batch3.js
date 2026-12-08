/* =====================================================================
   Batch 3 of the /compare/ cluster: pages 21 to 25.

     autocat-vs-solscan            — the explorer vs a graded risk read
     autocat-vs-jupiter-terminal   — an embeddable swap widget vs a read
     autocat-vs-solsniffer         — one honeypot score vs the reads under it
     autocat-vs-nansen             — paid wallet labels vs free Solana reads
     autocat-vs-trojan             — a Telegram sniper vs the check before it

   Same shape and rules as the first twenty (see tools/compare-pages.data.js):
   no holder-count claims, no competitor price numbers, competitors credited
   where they are strong, and everything AutoCat claims is a tool that
   exists on autocatsol.com.

   Read through the same export, so the builder, the hub, the home-page
   footer chips, the sitemap and the tests all see one list.
   ===================================================================== */
"use strict";

const PAGES3 = [
  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-solscan",
    key: "Solscan",
    title: "AutoCat vs Solscan: Explorer Data vs a Free Risk Read",
    desc: "Solscan shows you the chain; AutoCat turns the same public data into a risk score, a bundle read and a slippage number. What each does best, side by side.",
    keywords: "solscan vs autocat, solscan alternative, free solana explorer tools, solscan token page, solana token risk score free, autocat solscan",
    eyebrow: "Comparison · Explorer vs research desk",
    h1: "Solscan shows the chain. AutoCat grades what it shows.",
    lede: "Solscan is where most Solana traders end up when they want to know whether something is real: the token page, the holder list, the transfer history, the pool that backs the price. It is an explorer, and it is honest about that — it presents the chain and lets you draw the conclusion. This page is about the conclusion: which of those facts decide whether a token can hurt you, and which tool puts them in one place with a verdict attached.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "Keep Solscan open for the raw chain. Open AutoCat when you need a verdict, not a record.",
    verdict: [
      "<b>Solscan</b> is the reference explorer for Solana: token pages, holders, transfers, DeFi activity and NFTs, readable without an account and without a wallet.",
      "<b>AutoCat</b> reads the same public data through RugCheck, DexScreener, GeckoTerminal and a public RPC, then compresses it into a 0–100 risk score, a bundle read and a slippage estimate for your size.",
      "Neither replaces the other. An explorer answers \"what happened\"; AutoCat answers \"what happens if I buy this\" — and only AutoCat answers without asking you to connect anything."
    ],
    rows: [
      ["What it is", "Explorer: raw on-chain records", "Research desk: graded risk read"],
      ["Price", "Free to view", "Free — all 176 tools"],
      ["Account", "Optional, for saved views", "None"],
      ["Wallet connection", "Not needed to read", "Never asked"],
      ["Token page", "Mint, supply, decimals, authorities", "Same fields plus a risk score and grade"],
      ["Transfer and transaction history", "Yes — the core product", "Not a full history; the failed and risky patterns instead"],
      ["Holder list", "Yes, paginated", "Top holders with pool addresses removed"],
      ["Contract risk", "Shows the authorities, no verdict", "RugCheck score, flags and a sentence"],
      ["Slippage for your size", "No", "Depth ladder and slippage simulator"],
      ["Can it move funds", "No — read only", "No — read only"]
    ],
    strengthHead: "Where Solscan is still the better tool",
    strength: [
      "An explorer is a different instrument and Solscan is a good one. When a transaction fails, Solscan is where the inner instructions are expanded and the program id sits next to the error; when a wallet you do not recognise sends you a token, Solscan is where you see where that token came from. It has the receipts, all of them, in the order they happened.",
      "The token page is the part traders use most: mint and freeze authority, supply, decimals, holder list and the pools the token trades in, on one screen, with every number linking onwards to the transaction that produced it. Nothing is summarised, which is exactly the point — an explorer that graded tokens would be an explorer you could not audit."
    ],
    limitsHead: "Where the record stops",
    limits: [
      "A list of holders is not a holder analysis. Solscan shows the addresses and the amounts; it does not tell you that eleven of the top twenty were funded by the same wallet in the same block, that the pool address is sitting in the list as if it were a person, or that the largest holder has been selling into every candle for an hour. Those are the facts that decide a trade, and they need a computation the explorer does not run.",
      "It also does not tell you what your own order will do. The pool is visible, its depth is visible, and the price impact of a specific size is still arithmetic you have to do — which is where most retail losses start, because the answer is not intuitive at small liquidity."
    ],
    toolsHead: "What AutoCat adds to the same public data",
    toolsIntro: "Five reads that start where the token page stops. Every one of them is a free card in the terminal, and each names the public feed behind the number.",
    tools: [
      ["Risk score and grade", "RugCheck's score, flags and one plain sentence, sitting beside the mint and freeze authority the explorer shows separately."],
      ["Bundle X-ray", "Groups the earliest buyers by shared funding source and slot, so a holder list becomes a story about who arrived together."],
      ["Pool-stripped concentration", "Recomputes the top-holder share with the liquidity pool removed, which is the number that means something for a memecoin."],
      ["Depth ladder and slippage", "What a specific size does to the average fill, in percent, before you enter it into a wallet."],
      ["Pre-trade 8-point gate", "Authorities, concentration, bundle share, depth and the exit, checked in the order a trade fails rather than the order a page displays."]
    ],
    stepsHead: "Explorer, then verdict, in three steps",
    steps: [
      ["Get the mint from Solscan", "Copy the contract address from the token page — the same address AutoCat will read. No wallet, no account, no extension."],
      ["Paste it into the terminal", "Open autocatsol.com and drop the address into the scan box. The score, the authorities and the bundle read come back in a few seconds."],
      ["Read both, then decide", "Use Solscan when you need the transaction behind a number, and AutoCat when you need to know what the number means for the size you are about to trade."]
    ],
    faq: [
      ["Is AutoCat a Solscan alternative?", "Only for one job. Solscan is an explorer: it shows the chain, all of it, without a verdict. AutoCat reads the same public data and grades it — a risk score, a bundle read, a slippage number for your size. Most people use both, and neither needs a wallet."],
      ["Does AutoCat show transaction history like Solscan?", "Not as a full record. AutoCat surfaces the patterns that matter before a trade — bundled early buyers, fresh wallets, authority state, pool depth — and links the mint to an explorer when the underlying transaction needs reading. Solscan remains the place to read any individual transaction."],
      ["Is Solscan free?", "Viewing Solscan is free and needs no account. It also offers a paid API for programmatic access to its indexed data, which is a different product from the explorer pages a trader reads. AutoCat's tools are free because they call public APIs from your browser rather than an index it maintains."],
      ["Can a risk score replace reading the chain?", "No. A score compresses a handful of measurable facts — authorities, concentration, liquidity, bundle share — and cannot see intent, off-chain promises or a wallet that plans to sell tomorrow. Use the score to decide what to check, then check it."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-jupiter-terminal",
    key: "Jupiter Terminal",
    title: "AutoCat vs Jupiter Terminal: Swap Widget or Free Check",
    desc: "Jupiter Terminal is an embeddable swap widget that routes your order. AutoCat is the free read that tells you whether the token deserves the order — no wallet needed.",
    keywords: "jupiter terminal vs autocat, jupiter terminal embed, solana swap widget, jupiter aggregator alternative, check token before swap, free solana swap research",
    eyebrow: "Comparison · Execution vs research",
    h1: "Jupiter Terminal executes the swap. AutoCat checks the token first.",
    lede: "Jupiter Terminal is the open-source swap widget a lot of Solana sites embed: a few lines of script, a route from the aggregator, a wallet prompt and a fill. It is the smoothest way to trade on Solana from inside another page, and it does exactly one thing well. The gap it leaves is the one that costs money — a router is built to find liquidity, not to tell you whether the token you are routing into can be minted, frozen or dumped on you.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "Terminal for the order. AutoCat for the three seconds before it.",
    verdict: [
      "<b>Jupiter Terminal</b> is the aggregator's swap widget: embeddable, open source, routing across Solana's pools, with a wallet prompt when you press the button.",
      "<b>AutoCat</b> places no orders at all. It reads the mint, the authorities, the bundle and the pool, and prints a score — the check that should happen before a Terminal is given a wallet.",
      "A widget that routes well and a page that reads honestly are complementary: one answers \"how do I fill this\", the other \"should I\"."
    ],
    rows: [
      ["What it is", "Embeddable swap widget + router", "Read-only research terminal"],
      ["Wallet needed", "Yes, to swap", "Never"],
      ["Can it place a trade", "Yes — that is the product", "No — read only"],
      ["Routing across DEXes", "Yes, Jupiter's aggregator", "Shows the pools and the route's depth, does not route"],
      ["Price impact shown", "Yes, at quote time", "Yes, as a depth ladder for your size"],
      ["Contract risk score", "No", "Yes — RugCheck score, flags, authorities"],
      ["Bundle and holder forensics", "No", "Bundle X-ray, funding trace, clusters"],
      ["Account", "None for the widget itself", "None"],
      ["Embeddable on your site", "Yes, the point of it", "Not as a widget; pages are public and static"],
      ["Who pays", "The integrator may add a platform fee", "Nobody — free public data"]
    ],
    strengthHead: "Where Jupiter Terminal is the right tool",
    strength: [
      "If you are building a Solana page and you want your users to be able to trade from it, Jupiter Terminal is the shortest path there. It is open source, it inherits the aggregator's routing, and it handles the wallet adapter plumbing that otherwise takes a week. The widget also gives an integrator a place to state a fee, which is a legitimate business model rather than a trick.",
      "The routing itself is the real product. Splitting an order across several pools to reduce price impact is not something a reader should do by hand, and the aggregator does it against live state in one request. For a size that is large relative to a single pool, that routing can be the difference between a fill and a rejection."
    ],
    limitsHead: "Where execution stops",
    limits: [
      "A router optimises the fill; it does not audit the token. A mint with a live mint authority, a freeze authority held by a stranger, a bundle of eleven wallets that bought in the first slot — all of them route perfectly. The widget is not being careless; judging a token is simply not what a swap widget is for.",
      "The wallet prompt is also the moment of risk. Every embedded Terminal is a request for a signature, and the difference between an honest integrator and a drainer is the message behind the button, not the widget's styling. That message is worth reading before it is approved, and reading it is a skill the widget cannot teach."
    ],
    toolsHead: "The check AutoCat runs before a Terminal is useful",
    toolsIntro: "Four reads that take seconds and answer the question the widget does not ask. No wallet, nothing to install.",
    tools: [
      ["RugCheck panel", "Mint and freeze authority, LP state and decimals, with the score and the reason in one sentence."],
      ["Bundle X-ray", "The earliest buyers grouped by funding source, so a launch that looked organic is visible as one wallet in eleven costumes."],
      ["Depth ladder", "What your size does at each level of the pool, which is the honest version of the price-impact number a quote shows."],
      ["Pre-trade 8-point gate", "The eight checks in the order a trade fails them, from authority to exit, on one screen."],
      ["Net-ROI calculator", "Fee, priority fee, price impact and the round trip, so the trade that looked profitable at quote is measured after costs."]
    ],
    stepsHead: "Check, then swap, in three steps",
    steps: [
      ["Read the mint first", "Paste the contract address into the free terminal before it goes near a wallet. Authorities, bundle and depth come back in about three seconds."],
      ["Size the order against the pool", "Use the depth ladder to pick an amount the pool can absorb, rather than raising slippage until the route accepts it."],
      ["Then open the Terminal and sign once", "With the token read and the size chosen, the widget's job is mechanical: route, fill, confirm. One signature, not three retries at a worse price."]
    ],
    faq: [
      ["What is Jupiter Terminal?", "It is Jupiter's embeddable swap widget: an open-source component a site can drop in so its visitors can swap Solana tokens without leaving the page. It uses the Jupiter aggregator for routing, asks the visitor's wallet to sign, and can carry a fee set by the site that embedded it."],
      ["Does AutoCat use Jupiter?", "AutoCat reads Jupiter's public price and routing data as one of its sources, alongside RugCheck, DexScreener, GeckoTerminal and a public Solana RPC. It does not route orders or ask for a signature — the execution side of a trade stays in whatever wallet or widget you choose."],
      ["Can I embed AutoCat on my site?", "AutoCat is a public static site, so linking to it is free and needs no key. There is no embeddable widget, and the tools read public APIs from the visitor's browser when the page opens. If you want a swap widget, that is Jupiter Terminal's job."],
      ["If the router accepts the swap, is the token safe?", "No. Routing only asks whether liquidity exists to fill the order. Mint authority, freeze authority, bundled supply and a pool that can be pulled are separate facts, and a token can pass every routing check while being unsellable an hour later."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-solsniffer",
    key: "SolSniffer",
    title: "AutoCat vs SolSniffer: Honeypot Score vs the Full Read",
    desc: "SolSniffer gives a Solana token one sniff score. AutoCat shows the score, the authorities, the bundle and the pool depth behind it — free, with no wallet or account.",
    keywords: "solsniffer vs autocat, solsniffer alternative, solana honeypot checker free, solana token audit score, free rug check solana, solsniffer sniff score",
    eyebrow: "Comparison · Two checkers",
    h1: "SolSniffer gives a number. AutoCat shows what is under it.",
    lede: "SolSniffer does one thing a lot of people want: paste a Solana contract, get a sniff score that folds the honeypot risk into a single figure. It is fast, it is free to try and it has become a standard first click. The question this page answers is what that number is made of, and where a trader still has to look once the score says a token is clean.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "Both are checkers. One compresses to a score; the other shows the parts.",
    verdict: [
      "<b>SolSniffer</b> is built around a single score per token, with the honeypot question at its centre: can this token be sold, and what in the contract says otherwise.",
      "<b>AutoCat</b> shows the same contract facts separately — mint and freeze authority, LP state, holder concentration with the pool removed, bundle share — and adds the depth that decides what a sell costs.",
      "A score is a good reason to look. It is a bad reason to stop, and neither tool pretends otherwise."
    ],
    rows: [
      ["What it is", "Token safety score", "Research terminal with a graded read"],
      ["Price", "Free to use, paid API tiers", "Free — all 176 tools"],
      ["Account", "Optional", "None"],
      ["Wallet connection", "Not needed to check", "Never asked"],
      ["Single number per token", "Yes — the core product", "Yes, plus the inputs beside it"],
      ["Honeypot / sell check", "The focus", "Covered by the authority and LP reads"],
      ["Mint and freeze authority", "Folded into the score", "Shown as its own line, with the state"],
      ["Bundle and fresh-wallet forensics", "Limited", "Bundle X-ray and funding trace"],
      ["Pool depth at your size", "No", "Depth ladder and slippage simulator"],
      ["What the check cannot see", "Stated as a limit of the score", "Stated per tool, next to the feed it used"]
    ],
    strengthHead: "Where SolSniffer is the better first click",
    strength: [
      "The product exists because a score is faster than a table. Someone who has been sent a contract in a group chat needs an answer before the chat scrolls, and one number with a colour is that answer. The honeypot question in particular is worth leading with: a token you cannot sell is the loss that hurts most, and most checkers make you infer it rather than state it.",
      "It also gives an API, which means the same check can run inside someone else's bot or dashboard. That is a different kind of product from a page a person reads, and a fair one — a score is easy to consume programmatically, which is exactly why bots use it."
    ],
    limitsHead: "Where one number runs out",
    limits: [
      "A score cannot tell you which part of the check failed or how badly. Two tokens can score the same for opposite reasons — one with a live mint authority, one with a thin pool — and the number does not say which risk you are taking. Reading the inputs takes a minute more and is the difference between knowing a token is risky and knowing how it will hurt you.",
      "It also cannot answer the second-order questions. How much of the supply arrived in one bundle, how old the wallets are, what your own sell would do to the price, whether the pool can be pulled by an authority that still exists — each of those needs a separate read, and the score is the reason to go and find it rather than a substitute."
    ],
    toolsHead: "The parts behind the score, free in AutoCat",
    toolsIntro: "Four reads that a single number hides. Each one is a card in the free terminal, and each one states the public source of the figure it prints.",
    tools: [
      ["RugCheck panel", "Score, flags and one sentence from RugCheck, next to the mint authority, freeze authority and LP state as separate lines."],
      ["Bundle X-ray", "Early buyers grouped by shared funding source and slot — the supply question a honeypot score does not ask."],
      ["Pool-stripped concentration", "Top-holder share with the pool address removed, which is the number that matters for a memecoin's float."],
      ["Depth ladder", "What a sell of your size does to the average price, so can-I-sell becomes what-does-selling-cost at last."],
      ["Pre-trade 8-point gate", "Authorities, concentration, bundle, depth and the exit, all in one pass, in the order a trade fails."]
    ],
    stepsHead: "Two checks, one minute",
    steps: [
      ["Run the score", "Paste the mint into whichever checker you trust first. A bad score is a reason to stop reading; a good one is a reason to keep going."],
      ["Open the parts", "Bring the same contract to AutoCat and read the authority, concentration, bundle and depth lines separately, so the risk has a shape rather than a number."],
      ["Decide with the exit in mind", "Size the position against the depth ladder. A token that passes every contract check and has a shallow pool is still a loss if you need to leave quickly."]
    ],
    faq: [
      ["Is SolSniffer the same as AutoCat?", "They are both token checkers but they answer differently. SolSniffer leads with a single sniff score, which is fast to read and useful in a chat. AutoCat keeps the score and shows the inputs separately — authorities, bundle, concentration, depth — so a trader can see which risk they are actually taking. Both can be used without a wallet."],
      ["What does a SolSniffer score actually measure?", "It folds contract and market facts into one figure — typically authority state, liquidity, holder patterns and whether the token can be sold. The exact inputs are described on SolSniffer's own site, and they can change. The number is a summary, so the useful move is to read the inputs for the specific risk you care about."],
      ["Can a token pass a honeypot check and still lose my money?", "Yes. Passing the sell check means the token can be sold now, not that the price will hold. A live mint authority can inflate supply, the largest holder can sell in one transaction, and the pool can be pulled by whoever holds the LP. Those are separate facts and each one has a line in a full check."],
      ["Do I need to connect a wallet to check a token?", "No, in either tool. Reading a contract address is a public lookup: the mint, its authorities, its holders and its pools are all on chain. A wallet is only needed to trade, and any checker that asks for one before showing a score is asking for something the score does not require."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-nansen",
    key: "Nansen",
    title: "AutoCat vs Nansen: Free Solana Reads or Paid Labels",
    desc: "Nansen labels wallets and sells the dataset. AutoCat reads Solana mints, bundles and pool depth for free in the browser. What each is for, and where they overlap.",
    keywords: "nansen vs autocat, nansen alternative free, solana smart money tracking free, wallet labels solana, nansen solana, free on chain analytics solana",
    eyebrow: "Comparison · Analytics vs a read",
    h1: "Nansen labels the wallets. AutoCat reads the mint in front of you.",
    lede: "Nansen built its reputation on a labelled wallet graph: this address is a fund, that one is a market maker, these are profitable traders moving into a token before it moves. It is a serious dataset, priced accordingly. AutoCat answers a narrower question with free public feeds — what does this contract, its holders and its pool look like right now — and the honest comparison is about scope rather than quality.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "Nansen for who is moving. AutoCat for what you are buying.",
    verdict: [
      "<b>Nansen</b> sells labelled intelligence across several chains: entities, smart-money flows, token and wallet dashboards, with paid tiers behind most of it.",
      "<b>AutoCat</b> is Solana-only and free: the mint's authorities, the bundle behind the launch, the concentration with the pool stripped out, the depth at your size.",
      "If the question is <b>which wallet is accumulating</b>, Nansen is built for it. If the question is <b>can this token hurt me</b>, AutoCat answers in seconds and costs nothing."
    ],
    rows: [
      ["What it is", "Multi-chain labelled analytics", "Solana research terminal"],
      ["Chains", "Several, Solana included", "Solana only"],
      ["Wallet labels and entities", "Yes — the core product", "No entity labels; funding groups and birth clusters instead"],
      ["Smart-money flow", "Yes, on paid tiers", "Whale and cluster views from public data"],
      ["Price to read a token", "Free tier is limited; deeper views are paid", "Free, every tool"],
      ["Account needed", "Yes", "No"],
      ["Wallet connection", "Not needed to read", "Never asked"],
      ["Contract risk score", "Not the focus", "RugCheck score, flags, authorities"],
      ["Pool depth at your size", "Not the focus", "Depth ladder and slippage simulator"],
      ["API", "Paid", "None — the site is the product"]
    ],
    strengthHead: "Where Nansen is worth the subscription",
    strength: [
      "Labels are the part nobody else does as thoroughly. Knowing that three of the early buyers are wallets a fund has used before, or that a cluster of fresh addresses was funded by an entity that has launched nine tokens this month, is information you cannot derive from a mint address alone. That work — maintaining the entity graph, cleaning it, keeping it current — is expensive, and it is the reason a paid plan is a fair purchase for a professional desk.",
      "The multi-chain view is the other half. A trader who follows flow across chains needs one vocabulary for wallets and tokens; stitching that together from four explorers is a job in itself, and Nansen's dashboards do it in a way that is consistent from day to day."
    ],
    limitsHead: "Where the labels stop",
    limits: [
      "A label describes a wallet, not a trade. Knowing that an address belongs to a fund says nothing about whether its position in this particular token is a hedge, a mistake or a market-making inventory, and a smart-money tag is a history rather than a forecast. The most expensive mistake in analytics is reading a label as an intention.",
      "The depth question also sits outside it. Even with perfect labels, nobody tells you that your sell of a given size will move this pool by nine percent, because that is a calculation against current liquidity rather than a property of a wallet. On a thin memecoin that calculation is the whole trade."
    ],
    toolsHead: "What AutoCat answers without a subscription",
    toolsIntro: "Four reads built for the question a trader has at the moment of buying, each on free public data, each free to open.",
    tools: [
      ["RugCheck panel", "Authorities, LP state and decimals, with the score and the sentence that explains it."],
      ["Bundle X-ray", "The launch's early buyers grouped by funding source — a cheap version of the entity question, scoped to one mint."],
      ["Wallet funding tracer", "Follows the SOL behind an early wallet back to where it came from, which is how a cluster gets a common ancestor."],
      ["Depth ladder", "What your size does to the fill, level by level, before the trade is built."],
      ["Net-ROI calculator", "Fees, priority fee, impact and the round trip, so a trade that looked good at quote is measured after costs."]
    ],
    stepsHead: "A free pass in three steps",
    steps: [
      ["Start with the mint", "Drop the contract address into the free terminal. Authorities, bundle share and depth come back without an account or a wallet."],
      ["Trace the wallets that matter", "Use the funding tracer on the earliest buyer and on the largest holder, and see whether they share a source."],
      ["Size the position against the pool", "Read the depth ladder before choosing an amount, then take the whole picture to whatever paid tool you use for flow."]
    ],
    faq: [
      ["Is there a free alternative to Nansen for Solana?", "For the token-level question, yes: AutoCat reads authorities, bundles, concentration and pool depth from free public data with no account. Nansen's labelled entity graph and multi-chain flow views are a different product with real costs behind them, and no free tool replicates that dataset."],
      ["Does Nansen cover Solana?", "Yes, Solana is among the chains Nansen covers, with token and wallet views. Coverage of individual features and which plan includes them changes over time, so check Nansen's own site for the current scope rather than relying on a comparison page."],
      ["What does AutoCat use instead of wallet labels?", "Public chain structure: which wallets were funded by the same source, which were born in the same window, which bought in the same slot as the deployer. It is not a name for a wallet, it is a relationship between wallets — enough to see a bundle, not enough to say who is behind it."],
      ["Can I use both?", "That is the sensible way. Use a paid analytics tool when the question is who is moving and why, and use AutoCat for the contract and depth read before the trade. The two answer different questions, and neither replaces the other."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-trojan",
    key: "Trojan Bot",
    title: "AutoCat vs Trojan Bot: Check a Mint Before You Snipe",
    desc: "Trojan Bot is a Telegram sniper that trades for you. AutoCat is the free read that happens before it — mint authority, bundle, pool depth, no wallet needed.",
    keywords: "trojan bot vs autocat, trojan bot review, solana telegram sniper, is trojan bot safe, check token before sniping, solana sniper bot alternative",
    eyebrow: "Comparison · Sniper vs a read",
    h1: "Trojan Bot trades in a chat. AutoCat checks what the bot is buying.",
    lede: "A Telegram sniper compresses a trade into two taps: paste a contract, press buy, get a fill in the next slot. That speed is the product, and it is also why the check that used to happen in a browser stops happening at all. This page is not an argument against the bot — it is an argument for spending the ten seconds before it, on the one thing the bot cannot tell you: whether the token you are about to snipe can be sold again.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "The bot for the fill. AutoCat for the ten seconds before it.",
    verdict: [
      "<b>Trojan Bot</b> is a Solana trading bot inside Telegram: sniping at launch, quick buy and sell, copy trading and limit orders, with a wallet the bot sets up for you.",
      "<b>AutoCat</b> places no orders. It reads the mint's authorities, the bundle behind the launch and the depth of the pool — the three facts that decide whether a fast entry has a fast exit.",
      "Speed and safety are not opposites; they are sequential. The check takes seconds and tells you whether the trade is worth making at all."
    ],
    rows: [
      ["What it is", "Telegram trading bot", "Read-only research terminal"],
      ["Wallet needed", "Yes — the bot creates one", "Never"],
      ["Can it trade", "Yes, including sniping at launch", "No — read only"],
      ["Speed", "Next-slot execution", "About three seconds for a score"],
      ["Contract risk score", "Not its job", "RugCheck score, flags, authorities"],
      ["Bundle and fresh-wallet check", "No", "Bundle X-ray and funding trace"],
      ["Pool depth at your size", "Not shown before a snipe", "Depth ladder and slippage simulator"],
      ["Where the key lives", "Created by the bot; exportable", "No key is ever requested"],
      ["Cost to use", "A fee on trades", "Free"],
      ["Account", "A Telegram account", "None"]
    ],
    strengthHead: "Where a Telegram sniper earns its place",
    strength: [
      "A launch that is worth entering is often worth entering in the first seconds, and a browser cannot do that. The bot holds a funded wallet, a pre-built transaction and a route, so a paste-and-buy is one round trip on a chat app that is already open on the phone. For anyone who trades launches from a group chat, that is the difference between getting a position and watching one.",
      "The surrounding features are practical too: copy trading from a wallet you follow, limit orders that do not need the screen open, and a stream of new pairs that doubles as a screener. It is a well-shaped product for a specific job, which is why it has the audience it has."
    ],
    limitsHead: "What a sniper cannot check",
    limits: [
      "A bot that must fill in the next slot cannot spend the slot reading a contract. Mint authority, freeze authority, a bundle of eleven wallets that bought in slot one, a pool with three hundred dollars in it — none of that is in the path between the paste and the buy, and all of it decides whether the position can be exited.",
      "The wallet is also a different risk surface. A key created inside a bot is convenient and it is a key somebody else's infrastructure has held. Exporting it to a wallet you control is the standard advice, and it is worth doing before the balance is large rather than after."
    ],
    toolsHead: "The check that fits before a snipe",
    toolsIntro: "Four reads that take about ten seconds in total. Open them on the phone browser, then go back to the chat and press buy — or do not.",
    tools: [
      ["RugCheck panel", "Mint authority, freeze authority and LP state as three lines, with the score and a sentence saying why."],
      ["Bundle X-ray", "Whether the first buyers arrived together — the single fact that most often explains a launch that dumps a minute after it pumps."],
      ["Depth ladder", "What the pool holds, and what a sell of your size returns; a snipe into a shallow pool is a position you cannot leave."],
      ["26 Telegram commands", "The same reads as chat commands, so the check happens in the app where the buy happens."],
      ["Fast Trade & Snipe desks", "If the check passes and you want a bot, the four desks on this page are the ones we can describe without inventing a number."]
    ],
    stepsHead: "Ten seconds between the paste and the buy",
    steps: [
      ["Paste the mint into AutoCat", "A phone browser is enough. No wallet, no sign-in, and the score with the authorities comes back in a few seconds even on a launch that is minutes old."],
      ["Read the three lines that matter", "Freeze or mint authority still live, a bundle share that is most of the supply, a pool with no depth — any one of them is a reason to let this launch go."],
      ["Then trade on the desk you already use", "With the token read, the bot's job is speed. Size it against the depth you just saw rather than against the balance in the wallet."]
    ],
    faq: [
      ["Is Trojan Bot safe to use?", "It is an established Solana trading bot with a real product behind it, and like any bot it concentrates two risks: a wallet key held in someone else's infrastructure, and a flow fast enough to skip the check. Export the key to a wallet you control and read the mint before you size a position, and both risks shrink."],
      ["Do I need a bot to snipe a Solana launch?", "No, but a bot is faster than a browser, and at launch speed is the product. The alternative is entering after the first minute at a price you can see — which is often the better trade, because the first minute is when the bundle sells."],
      ["Does AutoCat trade or connect to a bot?", "No. It is read-only: no wallet, no signature, no order. The referral desks on this page are links to the bots themselves; AutoCat earns a commission if you sign up, and nothing about a score can be bought."],
      ["What should I check before buying a brand-new token?", "Three things in order: can it be frozen or minted by someone else, did most of the supply arrive in one bundle, and is there enough pool depth to sell what you are buying. AutoCat prints all three from public data, and a bot will not tell you any of them."]
    ]
  }
];

const SHORT3 = {
  "autocat-vs-solscan": ["Solscan", "Explorer vs risk read"],
  "autocat-vs-jupiter-terminal": ["Jupiter Terminal", "Swap widget vs a check"],
  "autocat-vs-solsniffer": ["SolSniffer", "Score vs the parts"],
  "autocat-vs-nansen": ["Nansen", "Labels vs a free read"],
  "autocat-vs-trojan": ["Trojan Bot", "Check before a snipe"]
};

module.exports = { PAGES3, SHORT3 };
