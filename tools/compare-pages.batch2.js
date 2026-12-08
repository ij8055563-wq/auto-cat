/* =====================================================================
   Compare batch 2 — pages 16 to 20 of the /compare/ cluster.

   Five three-way (and one two-way) pages about products that are compared
   with each other rather than with AutoCat:
     · Raydium vs Jupiter vs Orca      — where a Solana swap actually goes
     · best free rug checker           — RugCheck vs DexScreener vs an explorer
     · Trojan vs Photon vs BullX       — three trading bots
     · Phantom vs Solflare vs Backpack — three wallets
     · Pump.fun vs Moonshot            — two launchpads

   Same rules as compare-pages.data.js: no holder counts, no competitor
   price numbers, plan and product names only, and AutoCat's free read is
   described in its own section rather than pretended into the table.
   ===================================================================== */
"use strict";

const PAGES2 = [
  /* ==================================================================
     16 · Raydium vs Jupiter vs Orca
     ================================================================== */
  {
    slug: "raydium-vs-jupiter-vs-orca",
    key: "Raydium",
    title: "Raydium vs Jupiter vs Orca: Which Solana DEX to Use",
    desc: "Raydium, Jupiter and Orca are not competitors in the same lane: one is a pool program, one is a router, one is a concentrated DEX. What each does and when to use it.",
    keywords: "raydium vs jupiter, jupiter vs orca, best solana dex, solana swap route, orca whirlpool vs raydium, jupiter aggregator",
    eyebrow: "Comparison · Three DEX models",
    crumbLast: "Raydium vs Jupiter vs Orca",
    relatedHead: "Raydium vs Jupiter vs Orca",
    h1: "Raydium vs Jupiter vs Orca",
    lede: "The question \"which Solana DEX should I use\" mixes three different things. Raydium runs pools, Jupiter routes orders between them, and Orca runs a different kind of pool. Most swaps on Solana touch at least two of the three, which is why the honest answer is not a winner but a division of labour.",
    badges: ["Three models", "176 tools · $0", "Free public data", "No wallet"],
    verdictHead: "One is a pool, one is a router, one is a concentrated pool",
    verdict: [
      "<b>Raydium</b> is where most new tokens get their first market: permissionless constant-product and concentrated pools that anyone can create.",
      "<b>Jupiter</b> is the router most wallets use: it splits an order across many pools to get a better price, and adds order types on top.",
      "<b>Orca</b> is a concentrated-liquidity DEX with a reputation for readable pools and a gentler interface, which suits majors and established pairs.",
    ],
    tableTitle: "The three side by side",
    tableHead: ["What you need", "Raydium", "Jupiter", "Orca"],
    cols: ["Raydium", "Jupiter", "Orca"],
    rows: [
      ["What it is", "An AMM and pool program", "An aggregator and router", "A concentrated-liquidity DEX"],
      ["Creates the market", "Yes — anyone can open a pool", "No — it finds existing pools", "Yes — pools with a price range"],
      ["Best at", "New tokens, deep launch pools", "Large orders across fragmented pools", "Majors and stable pairs in a range"],
      ["Route shown to you", "The one pool you chose", "The split across several pools", "The one Whirlpool you chose"],
      ["Fee you pay", "The pool's fee", "Each pool's fee on each leg", "The Whirlpool's fee tier"],
      ["Order types", "Swaps against the pool", "Swaps, plus limit and DCA tooling", "Swaps against the pool"],
      ["Reads you need", "Reserves, fee, LP owner", "Every pool in the route", "Range, fee tier, position state"],
      ["Works without the others", "Yes, for its own pools", "No — it needs pools to route through", "Yes, for its own pools"],
    ],
    strengthHead: "What each is genuinely good at",
    strength: [
      "Raydium's advantage is coverage of the long tail. Because anyone can open a pool, almost every new Solana token has a Raydium market within minutes of its mint, and that market is usually the deepest one available for weeks.",
      "Jupiter's advantage is arithmetic. When a pair is spread across several pools, splitting an order reduces the price impact of each leg, and the router does that automatically. It is also the default inside many wallets, which means most retail flow never chooses a venue at all.",
      "Orca's advantage is readability. Whirlpool positions have a range and a fee tier you can check in one screen, and the interface presents a pool in terms a person can act on rather than a wall of numbers.",
    ],
    limitsHead: "Where each stops",
    limits: [
      "Raydium pools are permissionless, which means the pool existing says nothing about the token. A Raydium market can be created for a mint with a live freeze authority and a single LP holder, and the pool will look exactly like a good one.",
      "Jupiter cannot create depth. If every pool for a token is thin, the best route is still thin, and the router's quote is an honest description of a bad market. It also hides the route behind a number unless you open it.",
      "Orca concentrates liquidity, which means a large order can cross the dense band and then find very little behind it. Price impact in a Whirlpool can jump abruptly near the edge of a range.",
    ],
    toolsHead: "What AutoCat adds to any of the three",
    toolsIntro: "AutoCat does not trade and does not route. It reads the pool a swap will land in, which is the part none of the three shows you in full.",
    tools: [
      ["Pool depth ladder", "Reserves and the price impact of your size, for the pool you are about to use.", "/#scanPanel"],
      ["LP ownership", "Who can withdraw the liquidity the quote is priced against.", "/glossary/lp-burn.html"],
      ["Route comparison", "The direct pool against the routed quote, on the same size.", "/guides/dexscreener-filters-for-solana.html"],
      ["Concentrated range check", "Whether an Orca position is in range or has converted to one asset.", "/glossary/concentrated-liquidity.html"],
    ],
    stepsHead: "Choose a venue in three steps",
    steps: [
      ["Quote the direct pool", "Pick the deepest single pool for the pair and note the output and impact. That is your baseline."],
      ["Quote the router", "Price the same size through Jupiter and open the route. Add up the pool fees on each leg and check any intermediate token's depth."],
      ["Take the readable one when the numbers are close", "If the routed price is better by less than the extra fees and complexity, the direct pool is the better trade because you can verify it."],
    ],
    faqHead: "Raydium, Jupiter and Orca: questions people ask",
    faq: [
      ["Is Jupiter better than Raydium?", "They do different jobs. Jupiter routes an order across pools, including Raydium's, to get a better average price. Raydium is one of the places it routes into. On a deep single pool the difference can be small; on a fragmented pair Jupiter usually wins on price and loses on simplicity."],
      ["Should I use Orca or Raydium for a new token?", "Orca is concentrated liquidity, which suits pairs with a predictable range. A new memecoin moves too far too fast for a narrow range, so the Raydium constant-product pool is usually the market with depth. Read the pool you would actually trade against."],
      ["Why do the three show different prices?", "Because they are pricing different things at different moments: Raydium quotes one pool's curve, Orca quotes a pool with a range, and Jupiter quotes an aggregate across many pools. Add the fees and the impact of your size and the differences usually narrow."],
      ["Does AutoCat route swaps?", "No. It is read-only: it shows pool depth, LP ownership, authorities and price impact, and it never asks for a wallet. The swap still happens in whichever venue you choose."],
    ],
  },

  /* ==================================================================
     17 · Best free rug checker
     ================================================================== */
  {
    slug: "best-free-solana-rug-checker",
    key: "RugCheck",
    title: "Best Free Solana Rug Checker: RugCheck and Two Others",
    desc: "RugCheck, DexScreener and a block explorer answer different parts of the same question. Which free checker to open, in what order, and what none of them can see.",
    keywords: "best free solana rug checker, rugcheck alternative, solana token checker free, check token safety solana, dexscreener token check, solana rug checker",
    eyebrow: "Comparison · Free checkers",
    crumbLast: "Best free rug checker",
    relatedHead: "Best free rug checker",
    h1: "Best free Solana rug checker",
    lede: "There is no single free tool that answers \"is this token a rug\". There are three that answer three different parts of it: a scoring service for permissions and concentration, a chart site for the market, and an explorer for the fields neither summarises. The best checker is the order you open them in.",
    badges: ["Three tools", "176 tools · $0", "Free public data", "No wallet"],
    verdictHead: "A score, a market and the raw fields",
    verdict: [
      "<b>RugCheck</b> is the fastest first pass: authorities, holder concentration, LP state and insider networks, summarised with a score you can sort by.",
      "<b>DexScreener</b> answers whether a market exists at all: pools, depth, volume and trades for the pair you are considering.",
      "<b>An explorer</b> is the source of truth for the fields the other two summarise, and the only place to read a delegate, a freeze flag or a Token-2022 extension directly.",
    ],
    tableTitle: "The three checkers compared",
    tableHead: ["What you need", "RugCheck", "DexScreener", "A block explorer"],
    cols: ["RugCheck", "DexScreener", "A block explorer"],
    rows: [
      ["What it is", "A token risk report and score", "A pair and chart explorer", "The chain itself, rendered"],
      ["Free", "Yes, with a public report", "Yes", "Yes"],
      ["Account needed", "No for the public report", "No", "No"],
      ["Authorities", "Summarised as flags", "Not shown", "The exact fields"],
      ["Holder concentration", "Yes, with insider networks", "Not shown", "Holders list, no grouping"],
      ["Pool depth", "Summarised", "Yes — the core product", "Reserves, per account"],
      ["Token-2022 extensions", "Flagged where supported", "Not shown", "Full extension list"],
      ["Best for", "A first pass in seconds", "Whether anyone trades it", "Verifying a single claim"],
    ],
    strengthHead: "What each is genuinely good at",
    strength: [
      "RugCheck's value is speed with structure: one page turns a mint into a list of risks with a comparable number, which is exactly what a first pass needs. The insider network section is the part most other free tools do not attempt.",
      "DexScreener's value is the market. It shows every pool for a token, their depth, their volume and their recent trades, which is the only way to see whether the thing you are about to check has a market worth checking.",
      "An explorer's value is that it cannot be wrong about a field. Authorities, delegates, extensions and account owners are printed as they are, with no scoring layer in between.",
    ],
    limitsHead: "Where each stops",
    limits: [
      "RugCheck summarises, and a summary cannot see demand. A token can score well and have no buyers, and the score ages the moment concentration changes. It also weights its inputs, so a second checker will disagree without either being wrong.",
      "DexScreener shows markets, not permissions. A pair can look deep and active while the mint's freeze authority is live, and nothing on the pair page will mention it.",
      "An explorer shows everything and organises nothing. It is the right tool for verifying a claim and the wrong tool for a first pass, because you have to know which of forty fields matters.",
    ],
    toolsHead: "What AutoCat adds to the free stack",
    toolsIntro: "AutoCat prints the RugCheck report next to the pair's depth and the bundle forensics, so the first three reads happen on one screen instead of three tabs.",
    tools: [
      ["Combined scan card", "Authorities, extensions, depth and impact for one mint.", "/#scanPanel"],
      ["Bundle X-ray", "Groups the early wallets and shows what the group still holds.", "/#scanPanel"],
      ["Live token scans", "151 worked examples, so you can see what a bad report looks like.", "/scan/"],
      ["Rug check score glossary term", "What the number includes and what it cannot.", "/glossary/rug-check-score.html"],
    ],
    stepsHead: "Run the three checks in this order",
    steps: [
      ["Open the pair first", "Find the token's deepest pool on a chart site. If there is no market, no further check matters: there is nothing to trade."],
      ["Open the report second", "Read the risk flags and the insider networks with their remaining holdings. A live freeze authority ends the analysis."],
      ["Verify the claim third", "Open the mint on an explorer and read the field the report summarised. Then compare the largest holder's position with the pool's depth."],
    ],
    faqHead: "Free rug checkers: questions people ask",
    faq: [
      ["Is a free rug checker accurate?", "It is accurate about the fields it reads and silent about the rest. Authorities, concentration and LP state are public and a good checker reports them correctly; demand, intent and future selling are not in any tool. Treat the score as a filter and the flags as facts."],
      ["Which free checker should I open first?", "The chart site, because a token with no pool is not a candidate. Then the risk report for permissions and concentration, then an explorer to verify the single field that would change your decision."],
      ["Do I need an account for any of them?", "Not for the public report of a mint, the pair pages or the explorer. Accounts appear when a service adds alerts, saved lists or an API, which are conveniences rather than requirements for a one-off check."],
      ["What does a rug checker miss that a trader should check?", "Depth at your own size, the LP owner, whether the token can be sold at all, and whether the supply you are pricing is the supply that will exist after an unlock. None of those are in a score."],
    ],
  },

  /* ==================================================================
     18 · Trojan vs Photon vs BullX
     ================================================================== */
  {
    slug: "trojan-vs-photon-vs-bullx",
    key: "Trojan",
    title: "Trojan vs Photon vs BullX: Three Solana Trading Bots",
    desc: "Trojan, Photon and BullX all trade Solana tokens fast. How they differ in venue, wallet model and the reads they give you before you connect.",
    keywords: "trojan vs photon, photon vs bullx, best solana trading bot, solana sniping bot comparison, trojan bot solana, bullx solana",
    eyebrow: "Comparison · Trading bots",
    crumbLast: "Trojan vs Photon vs BullX",
    relatedHead: "Trojan vs Photon vs BullX",
    h1: "Trojan vs Photon vs BullX",
    lede: "These three are the desks most Solana memetraders compare, and they are more similar than the comparison threads suggest: all three trade fast, all three hold your key or ask for a wallet, and all three show a chart and a buy button. The differences that matter are where they live, what the wallet model is, and how much you can read before you connect.",
    badges: ["Three desks", "176 tools · $0", "Free public data", "No wallet"],
    verdictHead: "Same job, different venue and custody",
    verdict: [
      "<b>Trojan</b> is a Telegram bot: the trade happens in a chat window, with the wallet generated or imported inside the bot.",
      "<b>Photon</b> is a trading terminal with a web and Telegram interface, built around fast pair discovery and sniping.",
      "<b>BullX</b> is a multi-chain terminal with a web interface, aimed at people who trade more than one chain from one screen.",
    ],
    tableTitle: "The three bots compared",
    tableHead: ["What you need", "Trojan", "Photon", "BullX"],
    cols: ["Trojan", "Photon", "BullX"],
    rows: [
      ["Where it runs", "Telegram chat", "Web terminal and Telegram", "Web terminal"],
      ["Wallet model", "Bot wallet or imported key", "Wallet connection or bot wallet", "Wallet connection"],
      ["Chains", "Solana", "Solana first, other chains added over time", "Multi-chain"],
      ["Sniping a launch", "Yes, via bot commands", "Yes, a core feature", "Yes, on supported chains"],
      ["Copy trading", "Yes, via bot", "Available in the terminal", "Available in the terminal"],
      ["What you see before connecting", "A bot interface and a fee note", "A pair list and a chart", "A pair list and a chart"],
      ["Who holds the key", "The bot, for its wallet", "You, or the bot for its wallet", "You, through the wallet connection"],
    ],
    strengthHead: "What each is genuinely good at",
    strength: [
      "Trojan's advantage is that it is a chat. There is no page to load, no chart to configure and no wallet extension to open on mobile, which is why it became the default for people trading from a phone.",
      "Photon's advantage is discovery speed: the terminal surfaces new pairs and lets you trade one in a few clicks, with the chart and the buy button on the same screen.",
      "BullX's advantage is breadth: one interface for several chains, with the same order flow, which suits anyone who does not want a different bot per ecosystem.",
    ],
    limitsHead: "Where each stops",
    limits: [
      "A bot wallet is custody. If the bot generated the wallet, the bot's operator can sign for it in principle; a referral link or a compromised operator is a risk you take for the convenience. Importing a key into a bot is the same trade in the other direction.",
      "None of the three is a research tool. The pair list and the chart show what happened; they do not show the mint's authorities, the LP owner or the holder concentration, which are the reads that decide whether a fast trade is a good one.",
      "All three charge for the speed, and the fee differs by product and changes over time. Compare the fee on your actual size rather than on the marketing page, and include priority fees, which dominate during a launch.",
    ],
    toolsHead: "The read that belongs before any of them",
    toolsIntro: "AutoCat is read-only and asks for no wallet. Its job is the two minutes before you open a bot, so the fast trade is also the informed one.",
    tools: [
      ["Mint and authority card", "Freeze, mint and update authority for the pair you are about to snipe.", "/#scanPanel"],
      ["Bundle X-ray", "Whether the launch slots went to one cluster.", "/#scanPanel"],
      ["Sell-impact simulator", "What the exit would fill at, before you buy on the way in.", "/#scanPanel"],
      ["Sniper bot glossary term", "What the bots on the other side are doing at launch.", "/glossary/sniper-bot.html"],
    ],
    stepsHead: "Compare them on your own trade",
    steps: [
      ["Write the wallet model down", "For each bot, note whether it generates a wallet or imports yours. That single difference decides how much you can lose to an operator rather than a market."],
      ["Check the venue", "A Telegram bot cannot show you the six fields a web terminal can. Pick the venue that shows what you will actually read at speed."],
      ["Price one real trade", "Compare the total cost of the same size on each: bot fee, priority fee, pool fee and slippage. The cheapest headline fee is rarely the cheapest trade."],
    ],
    faqHead: "Trojan, Photon and BullX: questions people ask",
    faq: [
      ["Which is fastest, Trojan, Photon or BullX?", "Speed depends on latency, priority fees and the route more than on the interface. All three land trades in the same seconds; the difference in practice is the fee you are willing to pay and the pool you are trading against. A bot cannot beat a thin pool."],
      ["Are bot wallets safe?", "A wallet generated by a bot is controlled by that bot's operator in the sense that the operator's software signs for it. That is a custody relationship. Use a dedicated wallet with a small balance, and never import a wallet that holds your long-term positions."],
      ["Do these bots check tokens for me?", "They show a chart, a pair list and sometimes a risk badge from a third party. None of them reads the mint's full permission set or the holder distribution in a way you can audit. Check the token separately before the trade."],
      ["Can I use a bot and AutoCat together?", "Yes, and that is the intended pairing: AutoCat for the readings and the exit simulation, the bot for the execution. AutoCat never asks for a wallet, so nothing connects the two."],
    ],
  },

  /* ==================================================================
     19 · Phantom vs Solflare vs Backpack
     ================================================================== */
  {
    slug: "phantom-vs-solflare-vs-backpack",
    key: "Phantom",
    title: "Phantom vs Solflare vs Backpack: Choosing a Solana Wallet",
    desc: "Phantom, Solflare and Backpack all hold Solana keys. How they differ on approvals, hardware support, multi-chain and what each shows when you sign.",
    keywords: "phantom vs solflare, backpack vs phantom, best solana wallet, solflare wallet, phantom wallet, solana wallet comparison",
    eyebrow: "Comparison · Wallets",
    crumbLast: "Phantom vs Solflare vs Backpack",
    relatedHead: "Phantom vs Solflare vs Backpack",
    h1: "Phantom vs Solflare vs Backpack",
    lede: "A Solana wallet is two things: a place your key lives and the interface that decides whether you understand what you are signing. The three most-compared wallets differ on both, and the second matters more than the first for anyone trading new tokens.",
    badges: ["Three wallets", "176 tools · $0", "Free public data", "No sign-up"],
    verdictHead: "Custody is the same; the signing screen is not",
    verdict: [
      "<b>Phantom</b> is the multi-chain default: the widest dApp support, a clean approvals screen and a mobile app most newcomers start with.",
      "<b>Solflare</b> is Solana-native, with staking, hardware-wallet support and a long history on this chain.",
      "<b>Backpack</b> is a wallet and an exchange, with its own take on transaction review and a design aimed at people who read what they sign.",
    ],
    tableTitle: "The three wallets compared",
    tableHead: ["What you need", "Phantom", "Solflare", "Backpack"],
    cols: ["Phantom", "Solflare", "Backpack"],
    rows: [
      ["Chains", "Solana plus other chains", "Solana first", "Solana plus an exchange"],
      ["Approvals screen", "Yes, with a revoke action", "Yes, with a revoke action", "Yes, in the wallet"],
      ["Hardware wallet", "Supported", "Supported, a long-standing feature", "Supported"],
      ["Staking in wallet", "Yes", "Yes, a core feature", "Available"],
      ["Transaction preview", "Summary of the action", "Summary with details", "Detailed review"],
      ["Mobile app", "Yes, mature", "Yes", "Yes"],
      ["Best for", "A first wallet with broad support", "Solana-native use and staking", "Reading what you sign"],
    ],
    strengthHead: "What each is genuinely good at",
    strength: [
      "Phantom's advantage is that everything supports it. A new site will list it first, a friend can walk you through it, and its approval screen is clear enough that a beginner can find the revoke button.",
      "Solflare's advantage is depth on one chain: staking, hardware support and a long record of Solana features appearing there first, with an interface built for people who stay on Solana.",
      "Backpack's advantage is the transaction review. It is designed around showing the instructions rather than only the headline, which is the habit that stops a drainer.",
    ],
    limitsHead: "Where each stops",
    limits: [
      "No wallet can protect you from a signature you chose to send. Phantom's clean summary still reduces a complex transaction to an action line, Solflare's detail is easy to skip, and Backpack's review is only useful if you read it.",
      "Multi-chain support cuts both ways: a wallet that holds five chains is a larger target and a larger blast radius when one site asks for a signature.",
      "None of them reads the token for you. A wallet shows a delegate and a destination; it does not tell you whether the mint can freeze you or whether the pool can absorb your sell.",
    ],
    toolsHead: "The check to run beside any of them",
    toolsIntro: "A wallet shows what you are signing. AutoCat shows what you are buying and what the exit looks like, with no wallet connection at all.",
    tools: [
      ["Revoke walkthrough", "The approvals procedure, step by step for Phantom and Solflare.", "/guides/how-to-revoke-solana-token-approvals.html"],
      ["Drainer signatures", "The four request types that empty a wallet.", "/guides/solana-wallet-drainer-signatures.html"],
      ["Token account reader", "Delegates and authorities printed for any wallet.", "/#scanPanel"],
      ["Blind signing glossary term", "Why an unreadable prompt is the whole risk.", "/glossary/blind-signing.html"],
    ],
    stepsHead: "Choose on what you will actually do",
    steps: [
      ["Decide the job", "A first wallet, a staking wallet and a wallet for unfamiliar sites are three different jobs. Most people need two of them, not one."],
      ["Check the approvals screen", "Open each candidate's approvals list before you fund it. If you cannot find the revoke action in a minute, the wallet will make hygiene hard."],
      ["Separate the balances", "Keep the wallet with real positions away from the sites you are testing. The wallet brand matters less than the balance it holds."],
    ],
    faqHead: "Phantom, Solflare and Backpack: questions people ask",
    faq: [
      ["Is Phantom safer than Solflare?", "Neither wallet changes the cryptography: both hold your key locally and both ask you to sign. The difference is the interface and the approval list, and the safer choice is the one whose signing screen you actually read. That is a personal answer, not a brand one."],
      ["Can I use more than one wallet?", "Yes, and you probably should. One wallet for holdings, one for unfamiliar sites, with separate keys, limits the damage from any single signature. The inconvenience is remembering which is which."],
      ["What is Backpack's exchange part?", "Backpack offers an exchange alongside the wallet, which means a custodial product next to a self-custody one. If you use both, know which balance is which: the exchange holds your assets, the wallet holds your key."],
      ["Do any of these wallets check a token's safety?", "Wallets show a warning for known malicious sites and a summary of the transaction, and none of them reads a mint's authorities or a pool's depth for you. That is a separate check, and it is free."],
    ],
  },

  /* ==================================================================
     20 · Pump.fun vs Moonshot
     ================================================================== */
  {
    slug: "pumpfun-vs-moonshot",
    key: "Pump.fun",
    title: "Pump.fun vs Moonshot: Where a Solana Launch Happens",
    desc: "Pump.fun and Moonshot both launch Solana tokens with a curve and a migration. How the two differ in curve, interface and what a buyer can read before the buy.",
    keywords: "pumpfun vs moonshot, moonshot app solana, pumpfun alternative, solana token launchpad, bonding curve launchpad, best launchpad solana",
    eyebrow: "Comparison · Launchpads",
    crumbLast: "Pump.fun vs Moonshot",
    relatedHead: "Pump.fun vs Moonshot",
    h1: "Pump.fun vs Moonshot",
    lede: "Both launch a token on a curve and hand it to a DEX when the curve completes. The differences are in the curve's shape, the interface around it and how much a buyer can see before the first purchase — and those differences decide what a launch feels like to trade.",
    badges: ["Two launchpads", "176 tools · $0", "Free public data", "No wallet"],
    verdictHead: "Same mechanism, different feel and different audience",
    verdict: [
      "<b>Pump.fun</b> is the web-first launchpad that made the curve a social object: a public feed of launches, a chat and a chart for every token.",
      "<b>Moonshot</b> is a mobile-first app that presents launches as a list to swipe through, with a simpler buy flow aimed at people who are not reading charts.",
      "Neither is safer. The curve is a pricing mechanism, and the token behind it is a separate check on both.",
    ],
    tableTitle: "The two launchpads compared",
    tableHead: ["What you need", "Pump.fun", "Moonshot"],
    cols: ["Pump.fun", "Moonshot"],
    rows: [
      ["Where it runs", "Web, with a public feed", "Mobile app, with a web presence"],
      ["Launch mechanism", "A bonding curve with a completion target", "A bonding curve into a listed market"],
      ["What a buyer sees", "Chart, curve progress, trades, chat", "A simple buy screen with a chart"],
      ["Migration", "Automatic to a DEX pool at completion", "Automatic listing at completion"],
      ["Fee on a trade", "A platform fee plus network costs", "A platform fee plus network costs"],
      ["Who launches", "Anyone, with no review", "Anyone, through the app"],
      ["Best for", "Watching and trading the launch curve", "A first buy with fewer screens"],
    ],
    strengthHead: "What each is genuinely good at",
    strength: [
      "Pump.fun's advantage is transparency of the mechanism: the curve's progress, the trades and the holders are on one page, so a buyer can see how much of the allocation is gone and who bought the early slots.",
      "Moonshot's advantage is reducing the surface. A launch is presented as a token to buy rather than a market to analyse, which is the right interface for someone who does not want to read a curve.",
    ],
    limitsHead: "Where each stops",
    limits: [
      "Neither shows the mint's full permission set next to the buy button. A live freeze authority, a Token-2022 extension or a concentrated float is not part of the launch page on either, and it is the part that decides whether the token can be sold.",
      "Permissionless means the launch itself is not a signal. Both platforms host tokens created by anyone, including tokens created to be sold to whoever arrives next.",
      "The curve measures supply sold, not demand after migration. A sold-out launch on either platform can lose most of its value in the pool within hours.",
    ],
    toolsHead: "The read that belongs before the buy",
    toolsIntro: "AutoCat reads the token and the pool the launch will migrate into, before you commit anything on either platform.",
    tools: [
      ["Mint and authority card", "Authorities and extensions for the mint the curve is selling.", "/#scanPanel"],
      ["Bundle X-ray", "Whether the first curve slots went to one cluster.", "/#scanPanel"],
      ["Migration glossary term", "What the handover to a pool changes.", "/glossary/raydium-migration.html"],
      ["Curve timing guide", "How to read progress without treating it as a forecast.", "/guides/read-pumpfun-bonding-curve-timing.html"],
    ],
    stepsHead: "Compare them on one launch",
    steps: [
      ["Find the token's mint", "Take the address from the launch page and open it separately. The ticker on a launch feed is not unique."],
      ["Read the early wallets", "On either platform, the first buys are visible. A cluster in the launch slot is the overhang you would be buying under."],
      ["Price the exit, not the entry", "Estimate the pool the launch will migrate into and check whether your size fits its depth. That number is the same on both platforms."],
    ],
    faqHead: "Pump.fun vs Moonshot: questions people ask",
    faq: [
      ["Is Moonshot safer than Pump.fun?", "Neither platform reviews the tokens launched on it, and both hand the token to a public market at completion. Safety comes from reading the mint and the pool, not from the launchpad's brand."],
      ["Do both migrate to the same place?", "Both move a completed launch to a DEX market, and the exact venue has changed over time as launchpads have moved between pool programs. Read the pool account's owner after migration rather than assuming."],
      ["Which has lower fees?", "Both charge a platform fee on trades plus network costs, and the numbers change. Compare on your actual size, including the priority fee, which usually dominates during a busy launch."],
      ["Can I use both?", "Yes. They are two front ends to the same idea, and the token addresses are what matter. A trader can watch one and buy on the other, and the checks are identical."],
    ],
  },
];

const SHORT2 = {
  "raydium-vs-jupiter-vs-orca": ["Raydium·Jupiter·Orca", "Three DEX models"],
  "best-free-solana-rug-checker": ["Best rug checker", "Three free checkers"],
  "trojan-vs-photon-vs-bullx": ["Trojan·Photon·BullX", "Three trading bots"],
  "phantom-vs-solflare-vs-backpack": ["Phantom·Solflare·Backpack", "Three wallets"],
  "pumpfun-vs-moonshot": ["Pump.fun·Moonshot", "Two launchpads"]
};

module.exports = { PAGES2, SHORT2 };
