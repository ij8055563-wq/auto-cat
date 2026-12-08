/* =====================================================================
   Wave A (051–075) · /compare/ 25 → 30 — batch 4 data, five pages.

   Source of truth for every competitor fact below (read on 2026-12-08):

     DEXTools      info.dextools.io (plan table: FREE / STANDARD / PREMIUM),
                   info.dextools.io/crypto-glossary/dextscore/ (1–99),
                   www.dextools.io meta description (charts, history, token info)
     GeckoTerminal www.geckoterminal.com (pool tables: security score, holders,
                   net buys, liquidity; 222 chains), geckoterminal.com/dex-api,
                   support.coingecko.com (free API 30 calls/min, paid plans)
     Cielo         cielo.finance (wallet tracking, agents, copy rules, router),
                   docs.cielo.finance/wallet-tracking/subscribe (Free / Pro / Whale,
                   250 EVM + 50 Solana wallets free, 23 chains)
     Banana Gun    bananagun.io (Telegram bot, Banana Pro terminal, Banana Predict,
                   ten chains, anti-rug, fee per trade, no subscription)
     BONKbot       bonkbot.io (Telegram bot, Telemetry terminal, Jupiter routing),
                   docs.bonkbot.io/fee-structure (fee per successful swap, free setup),
                   docs.bonkbot.io/safety-and-security/how-to-trade-safely/mint-authority
                   (its own docs send readers to RugCheck/Birdeye for the authority check)

   Copy rules (same as the rest of the cluster):
     · No competitor price numbers — plan names only; the page carries the
       checked date and says to confirm on the vendor's site.
     · No holder counts, no profit promises, no "100x".
     · Competitors are credited where they are strong.
     · Every AutoCat claim is a tool that exists on autocatsol.com.
   ===================================================================== */
"use strict";

const PAGES4 = [
  /* ------------------------------------------------------------------ */
  {
    slug: "dextools-alternative",
    key: "DEXTools",
    title: "DEXTools Alternative: A Free Solana Read, No Wallet",
    desc: "A free DEXTools alternative for Solana: the DEXTscore is a composite, so AutoCat prints the parts — mint authority, bundle, pool depth — with no wallet or sign-up.",
    keywords: "dextools alternative, free dextools, dextscore, dextools vs autocat, free solana token analysis, check token without wallet, dextools pricing alternative",
    eyebrow: "Comparison · Free alternative",
    relatedHead: "DEXTools: the multi-chain chart",
    h1: "A free alternative to DEXTools for the Solana read",
    lede: "DEXTools built the pattern most charting apps still follow: a live feed of new pairs, a pair explorer, a chart and a score next to the ticker. It is a mature product on more than a hundred chains, and its free tier is real. What it does not do is take one mint apart — which wallets arrived together, who funded them, what a sell of your size does to the pool. That is the read AutoCat exists for, and it costs nothing and asks for no wallet.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "DEXTools for the chart and the score. AutoCat for the reasons behind the score.",
    verdict: [
      "<b>DEXTools</b> is a multi-chain trading app: live new pairs, pair explorer, multichart, alerts and a DEXTscore from 1 to 99, with Free, Standard and Premium tiers.",
      "<b>AutoCat</b> reads one Solana mint properly: RugCheck score with the flags that moved it, mint and freeze authority, the bundle behind the launch, and a depth ladder for your size.",
      "A composite score tells you something is off. It rarely tells you what — and the what is the part you can act on."
    ],
    rows: [
      ["What it is", "Multi-chain charting and trading app", "Read-only Solana research terminal"],
      ["Plans", "Free · Standard · Premium", "Free — every tool, no paid tier"],
      ["Wallet", "Connected for trading, positions and alerts", "Never asked"],
      ["Networks", "Multi-chain, Solana included", "Solana only"],
      ["New pairs and pair explorer", "Yes — the core of the app", "Mint scan, plus the live token scans"],
      ["Token score", "DEXTscore, a 1–99 composite", "RugCheck score and the flags behind it"],
      ["Holder concentration", "Holder tab with the top wallets", "Bubble map and bundle split"],
      ["Bundle and fresh-wallet trace", "Not a separate read", "Bundle X-ray and funding trace"],
      ["Exit cost at your size", "Liquidity figure on the pair page", "Depth ladder and slippage simulator"],
      ["Alerts", "Desktop alerts; more on the paid tiers", "None — a read on demand"]
    ],
    strengthHead: "Where DEXTools still earns its place",
    strength: [
      "DEXTools is one of the few tools that works the same way on Solana, Ethereum, Base and a long tail of smaller chains. If you trade across chains, one interface and one habit is worth a lot: the new-pairs feed, the multichart and the pair explorer all behave the way you already learned them, and the mobile apps mean the same screen travels with you.",
      "The DEXTscore is also doing something honest. It rolls contract, liquidity, holder, pool and tax checks into one number so a hundred pairs can be triaged in a minute, and DEXTools publishes what feeds it. For a first pass across many chains, that is genuinely faster than opening a contract on an explorer."
    ],
    limitsHead: "Where a composite score stops",
    limits: [
      "An average hides its worst input. A token can be strong on socials, activity and audit links while its holder distribution is one wallet and its liquidity is unlocked for tomorrow — the number stays respectable and the risk is exactly where the average cannot see it. Reading the parts is the work; the score only tells you which token deserves the work.",
      "DEXTools is also a trading app first. The wallet connection, the portfolio, the alerts and the deeper analytics all point at execution, and the tier that removes ads and adds alert channels is a subscription. Nothing about that is unfair — it is just a different product from a read you can do before you own anything."
    ],
    toolsHead: "The parts behind the score, free",
    toolsIntro: "Five reads that answer the question a 1–99 badge raises. Each one is a card in the free terminal and names the public feed it used.",
    tools: [
      ["RugCheck panel", "Score, flags, mint authority, freeze authority and LP state on one line each, so the reason behind a low number is visible rather than inferred."],
      ["Bundle X-ray", "Groups the earliest buyers by shared funder and slot and prints how much of the supply arrived together — the input no composite score can weight for you."],
      ["Wallet-birth cluster detector", "Finds wallets created in the same short window from the same source, which is what a prepared bundle looks like before the launch."],
      ["Depth ladder and slippage", "What the pool holds at each price level and what a sell of your size returns, instead of a single liquidity figure."],
      ["Whale-exit simulator", "Models the price impact if the top wallets sell together, so a concentration warning becomes a number you can judge."]
    ],
    stepsHead: "Three steps from a DEXTools pair to a decision",
    steps: [
      ["Copy the mint, not the ticker", "On the DEXTools pair page, copy the contract address. Tickers repeat; the mint does not."],
      ["Read the score, then the parts", "Paste it into autocatsol.com. RugCheck's score, the flags, both authorities and the bundle split load in a few seconds, with no wallet."],
      ["Size against the exit, not the entry", "Use the depth ladder to see what your intended position returns if you sell. If the answer is worse than the entry, the chart was the wrong question."]
    ],
    faq: [
      ["Is there a free alternative to DEXTools?",
        "For Solana research, yes. AutoCat runs 176 free tools in the browser — RugCheck contract risk, bundle and funding forensics, pool depth and slippage — with no account, no API key and no wallet. DEXTools itself has a free tier that covers charts, pair explorer and a limited number of hot pairs; the difference is scope, not price."],
      ["What is the DEXTscore and should I trust it?",
        "It is DEXTools' own 1–99 rating, built from contract, liquidity, holder, pool and tax signals plus external audit references. It is a useful triage filter and it is not a verdict: the inputs are averaged, so a strong total can sit on a weak component, and a brand-new token scores low partly because there is no history to score. Open the audit panel, or check the same mint on AutoCat, before acting on the number."],
      ["Do I need to connect a wallet to use DEXTools?",
        "For charts and the pair explorer you can browse without one, but the app is built around a connected wallet: positions, favourites, trading and the wallet-level analytics all assume it. AutoCat never asks — it has no trading, so there is nothing for a signature to authorise."],
      ["Can I use both?",
        "That is the sensible way. Use DEXTools to find a pair across chains and to keep your charts in one place, then bring the mint to AutoCat for the parts a composite cannot show: who funded the first buyers, whether the authorities are still live, and what your size does to the pool on the way out."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-geckoterminal",
    key: "GeckoTerminal",
    title: "AutoCat vs GeckoTerminal: Pool Chart vs Contract Read",
    desc: "GeckoTerminal is free and shows the pool: price, liquidity, holders, net buys. AutoCat reads the mint itself — authorities, bundle, exit cost — with no wallet needed.",
    keywords: "geckoterminal vs autocat, geckoterminal alternative, geckoterminal security score, free dexscreener alternative, check solana token risk free, pool data solana",
    eyebrow: "Comparison · Chart vs a read",
    relatedHead: "GeckoTerminal: the free chart",
    h1: "GeckoTerminal shows the pool. AutoCat reads the token.",
    lede: "GeckoTerminal is the strongest free charting terminal in DeFi: every pool, every chain, a security badge, holders, net buys and market cap per holder, all without an account. As a way to find and follow a market it is hard to beat, and it costs nothing. The gap is the token inside the pool — who can still mint it, whether the first buyers arrived as a group, and what your own sell would do to the price. Those live one layer below the chart.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "The chart for finding the market. AutoCat for what the market is made of.",
    verdict: [
      "<b>GeckoTerminal</b> is CoinGecko's free DEX terminal: pools, charts, liquidity, volume, a security badge and holder data across hundreds of chains, with an API that is free to start.",
      "<b>AutoCat</b> starts where a pool page stops: RugCheck score and flags, mint and freeze authority, the bundle behind the launch, and the depth ladder for a specific sell size.",
      "If a pool looks interesting, the chart told you so. Whether it can be exited is a separate read."
    ],
    rows: [
      ["What it is", "Free DEX charting terminal", "Read-only Solana research terminal"],
      ["Plans", "Free web app; paid API plans", "Free — no paid tier"],
      ["Account", "None to browse; one for watchlists", "None"],
      ["Networks", "Pools across hundreds of chains", "Solana only"],
      ["New and trending pools", "Yes — the whole first screen", "Mint scan and the live token scans"],
      ["Security score", "Badge on pools and token pages", "RugCheck score with its flags"],
      ["Holder data", "Holder count and net buys per pool", "Holder map and bundle split"],
      ["Mint and freeze authority", "Shown as risk flags", "Printed as three named fields"],
      ["Bundle and funding trace", "No", "Bundle X-ray and funding trace"],
      ["Exit cost at your size", "Liquidity and volume figures", "Depth ladder and slippage simulator"]
    ],
    strengthHead: "Where GeckoTerminal is the better screen",
    strength: [
      "Nothing free comes close for discovery. GeckoTerminal lists pools rather than tokens, which is the honest unit: a token with three pools has three different exits, and the table shows each one with its own liquidity and volume. Sort by age, filter by chain, watch net buys flip negative before the price does — that is a working desk, not a demo.",
      "It also refuses to hide its arithmetic. The security badge, the market cap per holder column and the API that exposes the same pool and OHLCV data are all public and documented, and CoinGecko's paid plans raise the limits rather than unlocking a different truth. For a reader who wants to check the claim, everything is one link away."
    ],
    limitsHead: "Where the pool page stops",
    limits: [
      "A pool is a container, not a contract. The security badge summarises what a scanner can see; it does not tell you which wallets bought in the deployer's slot, how they were funded, or what share of supply is still sitting in them. Those are the facts that decide whether the liquidity on the chart will still be there when you sell.",
      "Liquidity is also the wrong number on its own. A pool with a healthy headline figure can be a cliff for your size once you account for price impact and the reserves at each level, and a chart cannot do that sum for you. It shows depth as one figure because that is what a table can show, not because it answers the question."
    ],
    toolsHead: "Five reads the pool table cannot show",
    toolsIntro: "The same free terminal, pointed at one mint instead of one pool.",
    tools: [
      ["RugCheck panel", "Score, flags and both authorities in named fields, so a risk badge becomes a list of specific reasons."],
      ["Bundle X-ray", "Whether the first buyers share a funder or a slot, and how much supply that group still holds."],
      ["Wallet funding tracer", "Follows the SOL behind an early wallet to the source, so a cluster becomes a group rather than a colour."],
      ["Depth ladder", "Reserves at each price level and what a sell of your exact size returns, rather than a single liquidity figure."],
      ["8-point pre-trade gate", "The checks in the order they matter before a swap, so a promising chart has somewhere to fail honestly."]
    ],
    stepsHead: "From a GeckoTerminal pool to a read",
    steps: [
      ["Take the mint from the pool page", "On the pool, open the token and copy the contract address — not the pair name, which can be shared by impostors."],
      ["Run the mint through AutoCat", "The score, the authorities, the bundle share and the holder map come back in seconds, in the browser, with nothing to connect."],
      ["Compare the exit with the entry", "The depth ladder turns the pool's liquidity into what your position would actually return if you sold it."]
    ],
    faq: [
      ["Is GeckoTerminal free?",
        "The web app is free and needs no account. Its API is free to start with a rate limit, and on-chain DEX data also sits inside CoinGecko's paid API plans for higher limits and commercial use. AutoCat is free with no tier above it, because it reads the same public feeds a browser can reach."],
      ["What does the GeckoTerminal security score actually measure?",
        "It is a summary badge for a token or pool, built from automated checks such as sellability, contract behaviour and liquidity state. Useful as a filter, and worth opening rather than trusting: the badge compresses several signals into one figure, and the specific failure — a live mint authority, a honeypot path, a thin pool — is what changes your decision."],
      ["Do I need a wallet for either?",
        "No. GeckoTerminal is read-only and AutoCat has no trading at all, so neither needs a connection, a signature or a seed phrase. That matters because a wallet connection is the one step on these sites that can be abused; with neither, the worst outcome of a wrong paste is a wasted minute."],
      ["Can AutoCat replace GeckoTerminal?",
        "No, and it should not try. GeckoTerminal is a multi-chain market screen with history, sorting and an API; AutoCat is a Solana risk read with no charts to speak of. Use the terminal to find the pool and AutoCat to decide whether the token in it can be bought and sold on terms you accept."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-cielo",
    key: "Cielo",
    title: "AutoCat vs Cielo: Wallet Alerts vs the Token Read",
    desc: "Cielo tracks wallets and copies them with rules. AutoCat reads the token those wallets buy: RugCheck score, authorities, bundle, exit cost — no account, no wallet.",
    keywords: "cielo vs autocat, cielo wallet tracker alternative, free wallet tracking solana, copy trading alerts solana, check token before copying a wallet, cielo pricing alternative",
    eyebrow: "Comparison · Alerts vs a read",
    relatedHead: "Cielo: wallet alerts and copy",
    h1: "Cielo tells you what a wallet did. AutoCat reads what it bought.",
    lede: "Cielo answers a question that used to need a spreadsheet: what is this wallet doing, and can I do it too? It tracks wallets across more than twenty chains, sends an alert the moment one moves, and its agents will copy a wallet with your size, filters and exits — on Solana, in Telegram, without you watching. What no tracker can do is read the contract on the other side of the copy.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "Cielo for the wallet's next move. AutoCat for the token that move buys.",
    verdict: [
      "<b>Cielo</b> is a wallet tracker and copy-trading desk: labelled wallets, realised and unrealised PnL, alerts in Telegram and Discord, and agents that repeat a wallet's trades with your rules on top.",
      "<b>AutoCat</b> does not watch anyone. It reads the mint a wallet just bought — authorities, bundle, holder concentration, exit cost — and says in one screen whether following that trade is a decision you would make on your own.",
      "A good wallet can still buy a token nobody can sell. That risk sits in the contract, not in the wallet's history."
    ],
    rows: [
      ["What it is", "Wallet tracker with copy-trading agents", "Read-only token research"],
      ["Plans", "Free · Pro · Whale", "Free — no paid tier"],
      ["Account", "Web app plus Telegram and Discord bots", "None"],
      ["Chains", "Wallets tracked across more than twenty chains", "Solana only"],
      ["Alerts", "Telegram, Discord and a live feed", "None — a read on demand"],
      ["Copy trading", "Agents with your size, filters and exits", "None — no order can be placed"],
      ["Wallet history", "Labels, realised and unrealised PnL, replay", "Holder map, bundles, funding traces"],
      ["Contract risk read", "Not the product", "RugCheck score, authorities, LP state"],
      ["Exit cost at your size", "Sell rules, no depth model", "Depth ladder and slippage simulator"],
      ["What it asks of you", "An account, a plan for alerts, a wallet to trade", "A contract address"]
    ],
    strengthHead: "Where Cielo does something AutoCat cannot",
    strength: [
      "Following smart money is a real edge when it is done carefully, and Cielo makes it mechanical: filter wallets by PnL and win rate, replay the last few days of their trades against your own size, then let an agent repeat them with stop loss, take profit tiers, a trailing stop and a time limit already set. The replay is the part that deserves credit — it treats a wallet's record as something to test rather than something to believe.",
      "The delivery is right too. An alert in the chat you already have open is worth more than a dashboard, and the free tier tracks a meaningful number of wallets on both EVM and Solana. For a reader whose question is what this wallet does next, that is the product, and it is priced like a real one."
    ],
    limitsHead: "What a wallet's history cannot tell you",
    limits: [
      "A tracker reports the past of an address. It says nothing about the token being bought: whether the mint authority is still live, whether the supply arrived in one bundle, whether the pool is deep enough for the copy to exit. A wallet with a strong record can be right about direction and still be trapped by a contract — and the copy inherits the trap, not the record.",
      "Copying also changes the trade. Your entry is later than the wallet's, your size is not its size, and the exit is a rule rather than a judgement. Cielo lets you set those rules, which is honest, but it cannot know what the pool does when several copied positions try to leave through the same thin liquidity."
    ],
    toolsHead: "The read before you copy a wallet",
    toolsIntro: "Five free checks that take the token apart before an alert becomes a position.",
    tools: [
      ["RugCheck panel", "Score, flags, mint and freeze authority and LP state for the mint the wallet just bought."],
      ["Bundle X-ray", "Whether the launch was bought as a group, and how much of the supply those wallets still hold."],
      ["Holder map", "The distribution behind the chart, so a copied position is sized against supply rather than against a story."],
      ["Depth ladder and slippage", "What the pool returns for a sell of your size, which is the number a copy cannot see before it happens."],
      ["Net-ROI calculator", "Fees, priority and price impact modelled together, so the copied trade's real cost is visible before the click."]
    ],
    stepsHead: "An alert, then three checks",
    steps: [
      ["Copy the mint from the alert", "The Cielo alert carries the token; take the contract address from it rather than from a chart link."],
      ["Read the mint before you follow", "Paste it into autocatsol.com. Authorities, bundle share and holder concentration load in a few seconds, with no account."],
      ["Check what the exit would cost", "The depth ladder says what your size returns on the way out. If that number is worse than the entry looked, the wallet's record is not the relevant fact."]
    ],
    faq: [
      ["Is there a free alternative to Cielo?",
        "Not for the same job — Cielo's free tier is already the wallet-tracking product, with limits on wallets, alerts and bot slots, and AutoCat does not track wallets at all. What is free is the other half of the decision: reading the token a tracked wallet bought. AutoCat does that with 176 free tools and no account."],
      ["Does AutoCat need my wallet or an account?",
        "Neither. It is read-only: no wallet connection, no signature, no sign-up, and no order path. You paste a contract address and it reads public chain data. Cielo, by contrast, needs an account and a funded wallet before copy trading does anything at all."],
      ["Is copy trading on Cielo safe?",
        "It is a real risk, managed rather than removed. You are trusting a wallet's past to repeat, entering later than it did, at a size it did not choose, and the token it buys can still be unsellable or thin. Cielo's replay and exit rules reduce the damage of a bad copy; they do not read the contract. Run the mint through a checker before you let an agent size it."],
      ["Which should I use first?",
        "If your problem is finding trades, start with Cielo and treat its alerts as candidates. If your problem is not getting trapped, start with AutoCat on the tokens you were already going to buy. Most readers need the second more often than they admit, and it is the one that costs nothing to run on every alert."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-banana-gun",
    key: "Banana Gun",
    title: "AutoCat vs Banana Gun: The Check Before the Snipe",
    desc: "Banana Gun snipes, copies and takes profit in a chat. AutoCat is the free read before the buy — authorities, bundle, pool depth, no wallet, no sign-up.",
    keywords: "banana gun vs autocat, banana gun alternative, solana sniper bot check, anti rug bot, check token before sniping, banana gun review",
    eyebrow: "Comparison · Bot vs a read",
    h1: "Banana Gun fills the order. AutoCat checks what the order is for.",
    lede: "Banana Gun is one of the most complete desks in the market: a Telegram bot for sniping and copying, a web terminal for charts and multicharts, and prediction markets on top, all behind a wallet the bot sets up for you. Its anti-rug does something most bots do not — it watches pending transactions and tries to leave before a malicious one lands. What it cannot do is spend the ten seconds before the buy reading the contract, which is exactly the ten seconds AutoCat exists for.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "The bot for the entry. AutoCat for whether the entry can be exited.",
    verdict: [
      "<b>Banana Gun</b> is a trading ecosystem in a chat: sniping, limit orders, copy trading and DCA across ten chains, a web terminal with multicharts, and MEV protection, with a fee on each trade instead of a subscription.",
      "<b>AutoCat</b> places nothing. It reads the mint's authorities, the bundle behind the launch and the depth of the pool, and prints them in one screen before the bot has anything to fill.",
      "Anti-rug protection is a seatbelt, not a decision. The decision is made before the order exists."
    ],
    rows: [
      ["What it is", "Telegram bot, web terminal, prediction markets", "Read-only Solana research terminal"],
      ["Plans", "No subscription — a fee on each trade", "Free — no paid tier"],
      ["Wallet", "Created inside the bot; exportable", "Never asked"],
      ["What it can do", "Sniping, limit orders, copy trading, DCA", "Read only — no order can be placed"],
      ["Chains", "Ten chains in the bot", "Solana only"],
      ["Anti-rug protection", "Watches contracts and pending tx, tries to exit first", "Score and authorities before you buy"],
      ["Bundle and fresh-wallet read", "Not shown", "Bundle X-ray and funding trace"],
      ["Exit cost at your size", "Routing finds the fill; depth is not modelled for you", "Depth ladder and slippage simulator"],
      ["Setup to first trade", "A Telegram account and a funded wallet", "A contract address"],
      ["Where the key lives", "With the bot's infrastructure until you export it", "No key exists to hold"]
    ],
    strengthHead: "Where Banana Gun is genuinely good",
    strength: [
      "The honest description of a sniper is that it decides a trade in the slot it happens, and Banana Gun is built for that: pre-built transactions, custom routing, MEV protection and a wallet that is ready before you are. Add limit orders that fire without the screen open, DCA entries and copy trading, and the coverage is wider than most competitors at the same stage of the market.",
      "The anti-rug attempt deserves a specific mention. Watching pending transactions for a tax change or a liquidity pull and trying to get out first is a real defence, and it is closer to how these launches actually turn than a static score is. It is also the kind of feature a bot can only offer because it holds a funded wallet in the same block — which is the trade-off the whole product rests on."
    ],
    limitsHead: "What the second before the buy is worth",
    limits: [
      "A sniper cannot pause. Mint authority, freeze authority, a bundle of fresh wallets that took most of the supply, a pool holding a few hundred dollars — the information exists before the order, but not in the path between the paste and the buy. If the launch is bad, the anti-rug has to catch it after your money is in, and the fastest exit is still an exit at a worse price.",
      "The wallet model is the second cost. A key created inside a bot is a key that has lived in someone else's infrastructure, and the standard advice — export it to a wallet you control before the balance is large — is advice given for a reason. None of that is an argument against the bot; it is the bill for the speed."
    ],
    toolsHead: "The ten seconds before the bot buys",
    toolsIntro: "Five free reads that fit between copying the mint and pressing buy.",
    tools: [
      ["RugCheck panel", "Score, flags, mint authority, freeze authority and LP state — the four facts an anti-rug can only react to after the fact."],
      ["Bundle X-ray", "Whether the first buyers arrived as one group, and how much supply that group still holds."],
      ["Depth ladder", "What the pool returns for a sell of your size, so a snipe is sized against the exit rather than the chart."],
      ["Wallet funding tracer", "Where the deployer's SOL came from and which early wallets it funded — the pattern behind most first-minute dumps."],
      ["24 Telegram commands", "The same reads as chat commands, so the check happens in the app where the buy happens."]
    ],
    stepsHead: "Check, then snipe — in that order",
    steps: [
      ["Paste the mint into AutoCat", "A phone browser is enough. No wallet, no sign-in, and the score with both authorities comes back in seconds, even on a launch that is minutes old."],
      ["Read the three lines that end most trades", "Live mint or freeze authority, a bundle holding most of the supply, a pool with no depth. Any one is a reason to let the launch go."],
      ["Then trade on the desk you already use", "With the token read, the bot's job is speed. Size against the depth you just saw, and export the key once the balance matters."]
    ],
    faq: [
      ["Is Banana Gun better than AutoCat?",
        "They are not competitors. Banana Gun executes — snipes, limits, copies and DCA — and AutoCat cannot place an order at all. The comparison that matters is whether the trade is worth making, and that question is cheaper to answer before the buy, on a page that asks for nothing."],
      ["Does Banana Gun's anti-rug make a check unnecessary?",
        "No. Anti-rug is reactive: it watches contracts and pending transactions and tries to exit when a deployer does something malicious. That helps after your money is in, at whatever price the exit finds. Reading the mint before the buy is the only point at which you can still choose not to play, and it costs seconds."],
      ["Do I need to give AutoCat my wallet to compare?",
        "Never. AutoCat is read-only and has no trading path, so a wallet would add risk without adding a feature. Banana Gun needs a funded wallet because its product is execution; that is the trade-off, and it is worth knowing which of the two you actually need before you fund one."],
      ["What should I check before a launch snipe?",
        "In order: can a third party still mint or freeze the token, did the earliest buyers arrive together and how much do they hold, and is there enough pool depth to sell what you plan to buy. AutoCat prints all three from public data. A bot will not, because none of them fit in the slot between the paste and the fill."]
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "autocat-vs-bonkbot",
    key: "BONKbot",
    title: "AutoCat vs BONKbot: Read a Mint Before the Chat Buys",
    desc: "BONKbot buys in Telegram in one tap. AutoCat is the free read behind the tap: RugCheck score, mint authority, bundle, pool depth — no wallet, no account.",
    keywords: "bonkbot vs autocat, bonkbot alternative, is bonkbot safe, check token before buying bonkbot, solana telegram bot risk, bonkbot fee",
    eyebrow: "Comparison · Bot vs a read",
    relatedHead: "BONKbot: the chat bot",
    h1: "BONKbot buys in the chat. AutoCat reads the mint behind it.",
    lede: "BONKbot is the bot that taught Solana to trade from a chat: paste a pump.fun, DexScreener or Birdeye link, press a button, own the token in the next block. It has since grown a web terminal, limit orders with partial fills and a rewards system, and its own documentation is unusually straight about the risks — it walks readers through mint authority, freeze authority and burnt liquidity, and points them at a checker to confirm each one. That check is the part AutoCat does in one screen.",
    badges: ["No wallet", "No sign-up", "176 tools · $0"],
    verdictHead: "BONKbot for the tap. AutoCat for the ten seconds before it.",
    verdict: [
      "<b>BONKbot</b> is a Solana trading bot in Telegram with a web terminal on the side: one-tap buys, auto buy, limit orders and presets, with Jupiter-based routing and MEV protection.",
      "<b>AutoCat</b> is the read the bot's own documentation describes — mint authority, freeze authority, LP state — plus the bundle and the depth the docs leave out.",
      "The bot will fill the order either way. Only one of the two is free to say no."
    ],
    rows: [
      ["What it is", "Solana Telegram bot and web terminal", "Read-only Solana research terminal"],
      ["Plans", "Free to set up — a fee on each successful swap", "Free — no paid tier"],
      ["Wallet", "A bot wallet you fund with SOL", "Never asked"],
      ["What it can do", "Buy and sell, auto buy, limit orders, presets", "Read only — no order can be placed"],
      ["Chains", "Solana only", "Solana only"],
      ["Safety guidance", "Its docs cover mint, freeze and burnt LP", "The same three checks, printed per mint"],
      ["Contract read before a buy", "Not a gate in the chat", "RugCheck score, flags, authorities"],
      ["Bundle and fresh-wallet read", "Not shown", "Bundle X-ray and funding trace"],
      ["Exit cost at your size", "Slippage settings, no depth ladder", "Depth ladder and slippage simulator"],
      ["Setup", "A Telegram account and SOL in a bot wallet", "A contract address"]
    ],
    strengthHead: "Where BONKbot is still the right tool",
    strength: [
      "The product is a single idea executed well: the shortest possible path from seeing a token to owning it. A link from a chart or a launchpad becomes a position without a wallet popup, a swap screen or a confirmation dialog, and the surrounding furniture — presets for buy amounts, auto buy for launches you expect, limit orders with partial fills, MEV protection and a web terminal for when a chat is too small — is built around that one gesture rather than bolted on.",
      "Its documentation is worth reading even if you never use the bot. It explains mint authority, freeze authority and burnt liquidity in plain language and tells readers to confirm each on a checker, which is more honest than most products of its size. A bot that tells you how to check it is a bot its team thought about."
    ],
    limitsHead: "What one tap skips",
    limits: [
      "The gap is not speed, it is the pause. A one-tap buy is also a one-tap decision, and the three facts that decide whether the position can be exited — live authorities, a bundled launch, a shallow pool — sit outside the chat. The bot's docs say so; the chat cannot enforce it, and a preset that buys without a look is a preset that will eventually buy the wrong mint.",
      "The wallet is the other half. A bot wallet is convenient and it is a key in someone else's infrastructure until you export it. That is a manageable risk, but it is a risk taken on every session, and it is the reason the standard advice is to keep the balance small and the export early."
    ],
    toolsHead: "The three checks the docs describe, in one screen",
    toolsIntro: "Five free reads that take about ten seconds, in the same browser you would use to open the bot's link.",
    tools: [
      ["RugCheck panel", "Mint authority, freeze authority and LP state as named fields with the score and a sentence saying why."],
      ["Bundle X-ray", "Whether the earliest buyers share a funder or a slot, and how much of the supply they still hold — the input no bot chat shows."],
      ["Depth ladder and slippage", "What the pool holds at each level and what a sell of your size returns, so the tap is sized against the exit."],
      ["Wallet funding tracer", "Where the deployer's SOL came from and which wallets it seeded before the launch."],
      ["Pre-trade checklist", "The eight checks in the order that matters, printable as a habit rather than a one-off read."]
    ],
    stepsHead: "Paste, read, then tap",
    steps: [
      ["Take the mint out of the link", "A pump.fun or chart link carries the contract address. Copy the address itself; tickers are shared by impostors."],
      ["Run it through AutoCat", "Authorities, bundle share, holder map and depth load in seconds, in the browser, with no wallet and no sign-up."],
      ["Tap with the exit in mind", "If the depth says your size cannot leave, the bot's speed is not the constraint — the pool is. Trade on the desk you use, sized to what the pool can return."]
    ],
    faq: [
      ["Is BONKbot safe to use?",
        "It is an established bot with a long record and unusually clear documentation, and like any bot it concentrates two risks: a wallet key held in someone else's infrastructure, and a flow fast enough to skip the check. Export the key to a wallet you control, keep the trading balance small, and read the mint before you size a position — all three are cheap."],
      ["Does AutoCat trade or connect to BONKbot?",
        "No. AutoCat is read-only: no wallet, no signature, no order, no integration with any bot. It reads public Solana data and prints the score, the authorities and the depth. If you decide to trade, the bot is your desk; AutoCat is the page you closed before opening it."],
      ["What do mint authority and freeze authority mean?",
        "Mint authority is the power to create more of the token, which dilutes what you hold. Freeze authority is the power to freeze a holder's account so it cannot sell. If either is still live, the holder of that key can change the supply or block your exit. AutoCat prints both per mint, and they are the first two lines to read on any new token."],
      ["Why check a token if the bot fills in one second?",
        "Because the fill is not the risk — the exit is. A token you cannot sell is a loss at any entry price, and the checks that reveal it take seconds on a page that does not need a wallet. The bot's own documentation makes the same argument; it just cannot make it at the moment of the tap."]
    ]
  }
];

const SHORT4 = {
  "dextools-alternative": ["DEXTools", "Chart vs the token read"],
  "autocat-vs-geckoterminal": ["GeckoTerminal", "Pools vs the mint"],
  "autocat-vs-cielo": ["Cielo", "Alerts vs the mint"],
  "autocat-vs-banana-gun": ["Banana Gun", "Check before a snipe"],
  "autocat-vs-bonkbot": ["BONKbot", "Read before the chat buys"]
};

module.exports = { PAGES4, SHORT4 };
