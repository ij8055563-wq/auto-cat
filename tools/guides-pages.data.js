/* =====================================================================
   Editorial data for the /guides/ long-tail SEO cluster.

   Five guides, each one a question a Solana trader actually types into
   Google before buying something they are unsure about. Every page is
   static HTML built by tools/build-guides-pages.js; nothing here is live
   data, so nothing here can age into a wrong price.

   Rules the builder enforces:
     - no holder count is ever stated (the site never publishes one)
     - no profit promise, no "guaranteed", no "100x"
     - every guide names AutoCat's own limits
     - every guide ends with the same not-financial-advice box

   Blocks understood by the builder:
     {p}  {h3}  {ul:[…]}  {ol:[…]}  {note}  {warn}  {fine}
     {table:{head:[…], rows:[[…]]}}
   Inline HTML (<a>, <b>, <code>) is allowed inside block text and list
   items; it is written here, not fetched from anywhere.
   ===================================================================== */
"use strict";

const TODAY = "2026-12-08";

const GUIDES = [
  /* ==================================================================
     1 · Bundler detection
     ================================================================== */
  {
    slug: "how-to-spot-solana-bundler",
    key: "Bundler detection",
    short: ["Spot a Solana bundler", "Six on-chain signals, in the order they show up"],
    title: "How to Spot a Solana Bundler: 6 On-Chain Signals",
    desc: "Six on-chain signals that expose a Solana bundle — same-slot buys, shared funders, identical bags, insider networks, first sells and LP — and how to check each one free.",
    keywords: "how to spot solana bundler, solana bundle check, bundled wallets solana, solana sniper wallets, bundle detection solana, solana token launch bundle",
    eyebrow: "Guide 01 · Launch forensics",
    h1: "How to spot a Solana bundler",
    lede: "A bundle is how a launch team takes a large share of a token without any single wallet looking large. It is not illegal, it is not always a scam, and it is almost always invisible on a price chart. This guide is the six signals that expose one, in the order they become visible, and what each signal can and cannot prove.",
    badges: ["6 signals", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, check who paid the fees",
      lines: [
        "<b>A bundle</b> is one coordinated buy, split across many wallets, usually in the launch slot — so the holders list looks healthy while one hand controls the supply.",
        "<b>A sniper</b> is a single bot buying early. Normal. A bundle is the same idea at scale, with the supply hidden from the holder count.",
        "<b>The cheapest tell</b> is the first fee payer of each early wallet. Wallets funded from one address in one batch were made by one person.",
        "<b>The number that matters</b> is not how many wallets were bundled but how much of that supply is <em>still held</em>.",
      ],
    },
    sections: [
      {
        h2: "What a bundle is, and what it is not",
        blocks: [
          { p: "Solana confirms a new pool and lets anyone trade in the same ~400ms slot. A launch team can prepare twenty signed buy transactions and fire them together, so all twenty land in the first slot or two. On chain this looks like twenty separate buyers who all happened to be early. In practice it is one position split twenty ways." },
          { p: "Three different things get called \"bundling\", and they are not equally dangerous:" },
          { ul: [
            "<b>A sniper</b> — one wallet, usually a bot, that buys in the first slots and sells into the first wave. Common on every permissionless launchpad. One sniper is a cost of doing business.",
            "<b>A bundle</b> — many wallets bought in one coordinated transaction or slot, funded from one source. This is how a team holds a large share while the holder list shows small bags.",
            "<b>A cluster</b> — wallets that are not from the same transaction but are funded, traded or withdrawn together over hours. Harder to prove, and the one most rug reports are really describing.",
          ] },
          { p: "None of the three proves intent. Teams bundle to stop snipers eating their first candle; that is a legitimate reason. What a bundle guarantees is that supply sits with people who paid a fraction of your price, and who can exit before you." },
          { note: "The useful question is never \"was this bundled?\" — assume something was. It is \"how much of the bundle is still holding?\" A bundle that already sold is an overhang that is gone. A bundle still sitting at 8% of supply is a wall above your entry." },
        ],
      },
      {
        h2: "Signal 1 — buys that share one slot",
        blocks: [
          { p: "Open the token's transaction list and sort by time. Solana packs one slot roughly every 400ms, so the block is labelled per transaction. If a dozen wallets bought in the slot of the pool's first trade, they were signed in advance and fired together. That is a bundle with very few exceptions." },
          { p: "What to look for: several buys with the same slot number, all above the minimum size, all before any organic-looking trade. What it proves: coordination at launch. What it does not prove: that those wallets are still holding." },
          { fine: "Explorer tip: the transaction detail shows both the slot and the block time. Two transactions 200ms apart in different slots can still be one bundle; the giveaway is identical slot numbers, not identical seconds." },
        ],
      },
      {
        h2: "Signal 2 — one wallet paid all the fees",
        blocks: [
          { p: "Every wallet needs SOL to pay transaction fees. Bundle wallets are usually created in one batch, from one source, minutes before launch. Reading the first fee payer of each early holder's earliest transaction exposes the stem — sometimes literally the same address, sometimes a fresh wallet that was funded from the same place." },
          { p: "This is the strongest single signal, because funding is expensive to hide at scale. A team that wants each wallet to look independent has to fund each from a different source, at a different time, from a different amount — and most do not bother." },
          { p: "AutoCat's bundle X-ray does this automatically: it groups the first buyers by shared funding and by slot, then prints the group's remaining holding as a share of supply. The <a href=\"/#bubblePanel\">bubble map</a> draws the same relationship as lines between wallets, which is easier to read than a table when there are thirty of them." },
        ],
      },
      {
        h2: "Signal 3 — bags that are suspiciously equal",
        blocks: [
          { p: "Organic holders buy different sizes at different times, because they are people with different budgets and different moments of excitement. Bundle wallets are usually funded with the same amount and buy the same size. A run of wallets holding 1.86%, 1.87%, 1.88% of supply is a signature, not a coincidence." },
          { table: {
            head: ["Holder pattern", "What it usually means", "Confidence"],
            rows: [
              ["Bags within 1–2% of each other, adjacent in time", "One funder, one buy size", "High"],
              ["Round numbers of tokens (1,000,000 exactly)", "Scripted buy, not a human", "High"],
              ["Wildly different sizes, spread over hours", "Organic, or a patient cluster", "Low"],
              ["One huge wallet plus many dust wallets", "Airdrop or dusting, not a bundle", "Medium"],
            ],
          } },
          { p: "Equal bags alone are weak evidence. Combined with a shared funder they are conclusive enough to act on." },
        ],
      },
      {
        h2: "Signal 4 — insider networks and their remaining share",
        blocks: [
          { p: "RugCheck builds a transfer and trade graph between top holders and returns networks, each with an original amount and a current holding. The gap between those two numbers is the most useful figure on the whole report:" },
          { ul: [
            "<b>Network took 9%, holds 0.4% now</b> — the bundle already exited. For a new buyer this is usually good news: the overhang is gone.",
            "<b>Network took 9%, holds 8.6% now</b> — the overhang is intact and sitting above your entry. On a token that has already run, that is the trade you are buying into.",
            "<b>Network took 2%, holds 2%</b> — a small team allocation, priced in. Not a reason to pass on its own.",
          ] },
          { p: "Read the direction, not the count. A report that flags forty insider wallets sounds terrifying and may describe a launch that already distributed; a report that flags three wallets can describe a team still holding a third of the float." },
        ],
      },
      {
        h2: "Signal 5 — when the first sells happen",
        blocks: [
          { p: "A bundle does not have to dump immediately. The pattern that hurts buyers is a bundle that holds through the first run, lets organic money lift the price, and starts selling into the second wave. On the tape this looks like strong buy pressure for an hour followed by steady sells from wallets that never appeared in any \"sold\" column before." },
          { p: "Check the seller side, not just the buyer side. For each of the early wallets, open its recent transactions: has it sold any of this token, and at what price? A wallet that bought at launch and sold 30% into a 40% run is telling you its exit plan in advance." },
          { note: "AutoCat's <a href=\"/#devExitPanel\">Early Sniper &amp; Dev Exit Tracker</a> reads the creator's own recent transactions instead of a single balance, because a 0% dev bag means nothing if it was 0% before the pump." },
        ],
      },
      {
        h2: "Signal 6 — supply, pool and the cost of your exit",
        blocks: [
          { p: "The last signal is not about the bundle at all: it is whether you could get out if you wanted to. Two numbers decide that." },
          { table: {
            head: ["Measure", "Healthy", "Dangerous"],
            rows: [
              ["Top-5 holders excluding the pool", "Under ~20–25%", "Over ~50%"],
              ["Liquidity ÷ market cap", "~5% or more", "Under ~2%"],
              ["Your exit size ÷ pool depth on the sell side", "Under 1%", "Over 5%"],
            ],
          } },
          { p: "A bundled token with deep liquidity and an already-exited bundle is a very different bet from a bundled token with a $40K pool and a team still holding. The first is a crowded trade; the second is a queue where you are last." },
        ],
      },
      {
        h2: "What these signals cannot prove",
        blocks: [
          { ul: [
            "<b>Attribution.</b> Shared funding is strong evidence of coordination, not proof of identity. The same person can also fund twenty wallets through twenty hops.",
            "<b>A patient split.</b> A team can buy from wallets funded weeks earlier, over ten minutes, with no same-slot burst at all. Nothing in public data catches that reliably.",
            "<b>Intent.</b> A wallet that looks like a sniper may be a market maker providing exit liquidity — same effect on your entry, different business model.",
            "<b>The future.</b> Every signal above is about supply that exists now. None of it says when, or whether, it will be sold.",
          ] },
          { warn: "Use the signals as a filter, not a verdict. If the funding trace is loud and the insider overhang is still large, buying is a bet that the group will be patient. Sometimes that pays. It is still a bet." },
        ],
      },
    ],
    howto: {
      name: "How to check a Solana token for a bundle",
      description: "Six checks, cheapest first, using free public data and no wallet connection.",
      totalTime: "PT5M",
      steps: [
        { name: "Paste the mint", text: "Open the AutoCat terminal with the contract address. The scan card returns the contract risk, the holder concentration and the bundle X-ray for that exact mint." },
        { name: "Read the first slot", text: "In the bundle X-ray, check how many buys landed in the pool's first slots. A burst of wallets in one slot is a bundle." },
        { name: "Trace the fee payer", text: "Look at the funding trace: which address paid the fees for those wallets. One funder means one hand." },
        { name: "Compare the bags", text: "Check whether the early wallets hold near-identical amounts. Equal bags plus a shared funder is conclusive enough to act on." },
        { name: "Read the insider overhang", text: "Open the RugCheck network figures and compare original amount with current holding. The remaining share is the wall above your entry." },
        { name: "Check the exit", text: "Compare your intended size with the sell-side pool depth, and the top-5 concentration excluding the pool. If you could not sell half of it in one order, size down or pass." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "Every number above comes from a free public feed and is printed on the page with its source. No wallet, no sign-up, nothing to install.",
    tools: [
      ["Bundle X-ray", "Groups the first buyers by shared slot and shared funder, then shows what the group still holds.", "/#scanPanel"],
      ["Whale cluster map", "Draws shared stems between wallets so a bundle reads as a shape instead of a table.", "/#bubblePanel"],
      ["Dev exit tracker", "Reads the creator's recent transactions, not just its balance, so a fake 0% bag is visible.", "/#devExitPanel"],
      ["Concentration panel", "Top-5 and top-10 shares with the pool removed, which is the number that decides how fast you can exit.", "/#whale-cluster"],
    ],
    faq: [
      ["Is a bundled token always a scam?", "No. Many legitimate launches bundle to stop snipers from taking the first candle, and a bundle that has already sold its supply is often a healthier setup than a token with no early concentration at all. What a bundle does guarantee is that supply was concentrated with people whose entry price is far below yours. Whether that is a scam depends on what those wallets do next, which no public feed can tell you in advance."],
      ["Can I detect a bundle on DexScreener?", "DexScreener shows the chart, the transactions and the pool depth, which is enough for signal 1 if you sort the first transactions by slot. It does not group wallets by funder or compute insider networks — those need a token-level report such as RugCheck's, which AutoCat prints next to the chart on the same page."],
      ["What is the difference between a bundle and sniping?", "A sniper is one wallet buying in the first slots, hoping to sell into the first wave of organic buyers. A bundle is one coordinated transaction that buys from many wallets at once, so the supply is split across holders. A single sniper is normal on every launchpad; a bundle is how a team hides a large position inside a healthy-looking holder list."],
      ["How much insider supply is too much?", "There is no universal threshold, only a relationship between the overhang and the depth of the pool. A group holding 8% of supply in a token with $500K of liquidity can be absorbed; the same 8% in a token with $30K of liquidity is most of the exit. Compare the remaining insider share with what one sell of that size would do to the price, and size your position so the answer cannot end your account."],
    ],
    seeAlso: ["solana-whale-wallet-tracking-free", "calculate-amm-slippage-before-selling", "token-2022-freeze-authority-risks"],
  },

  /* ==================================================================
     2 · Token-2022 freeze authority
     ================================================================== */
  {
    slug: "token-2022-freeze-authority-risks",
    key: "Token-2022 authorities",
    short: ["Token-2022 freeze risks", "Why a new token standard can freeze your bag"],
    title: "Token-2022 Freeze Authority Risks: What to Check First",
    desc: "Token-2022 adds extensions that SPL tokens never had — freeze authority, permanent delegate, transfer hooks and fees. What each one can do to your tokens, and how to check.",
    keywords: "token-2022 freeze authority, token 2022 risks, permanent delegate solana, transfer hook token 2022, solana token extensions, freeze authority check",
    eyebrow: "Guide 02 · Token standards",
    h1: "Token-2022 freeze authority risks",
    lede: "Token-2022 is the newer Solana token program, and it is strictly more powerful than the original — which is the point and also the problem. A Token-2022 mint can carry extensions that the original standard could never express: an authority that can freeze your account, a delegate that can move your tokens, a fee that can change. This guide explains each one in plain terms and shows how to check a mint before you buy it.",
    badges: ["Extension table", "176 tools · $0", "How to check", "Free public data"],
    quick: {
      head: "Authority is a permission, and permissions outlive the trade",
      lines: [
        "<b>Freeze authority</b> lets its holder stop your token account from sending — you can buy and not sell.",
        "<b>Permanent delegate</b> is a Token-2022 extension that can move tokens out of your account at any time, and it cannot be revoked for tokens already issued.",
        "<b>Transfer hooks and fees</b> run code and take a cut on every transfer, and some of them can be changed later by an authority.",
        "<b>Checking is free</b>: the mint account lists every extension and who controls it. RugCheck flags most of them; the explorer shows all of them.",
      ],
    },
    sections: [
      {
        h2: "Two token programs, one ticker",
        blocks: [
          { p: "Solana has two token programs. The original (the SPL Token program) has a small fixed feature set: mint authority, freeze authority, decimals, supply. Almost every token you have traded uses it. The newer Token-2022 program (also called Token Extensions) keeps all of that and adds optional modules that change how a token behaves." },
          { p: "Most Token-2022 tokens are perfectly ordinary. The extensions exist for real reasons: regulated assets need a freeze switch, reward tokens need interest accrual, games need non-transferable items, and anyone issuing a token with a fee needs a fee that cannot be dodged. The risk is not the standard. The risk is a specific extension in the hands of a specific authority — and the fact that a buyer looking at a chart cannot see any of it." },
          { p: "On both programs, the rule is the same: you cannot tell from the price, the market cap or the holder list. You have to read the mint account." },
        ],
      },
      {
        h2: "The extensions that can hurt a buyer",
        blocks: [
          { table: {
            head: ["Extension", "What it can do", "How much it should worry you"],
            rows: [
              ["<b>Freeze authority</b>", "Freeze a token account, so its owner cannot transfer or sell. On Token-2022 it can also start new accounts frozen by default.", "High if held by a live wallet — you can buy and not sell"],
              ["<b>Permanent delegate</b>", "A single address can move or burn tokens from any account, forever, with no signature from you.", "Very high — this is custodial, not self-custody"],
              ["<b>Transfer fee</b>", "Takes a percentage on every transfer, sent to a fee authority. The rate can often be raised up to a cap.", "Medium — a cost, and a way to make exits expensive"],
              ["<b>Transfer hook</b>", "Runs a program on every transfer, which can reject the transfer or add conditions.", "Medium to high — permits allow-lists and blocks"],
              ["<b>Mint close authority</b>", "Can close the mint account. Mostly housekeeping.", "Low on its own"],
              ["<b>Default account state</b>", "New token accounts are created frozen until the authority thaws them.", "High — you may not be able to receive or sell at all"],
              ["<b>Non-transferable</b>", "The token cannot be transferred by anyone, ever.", "Fatal for trading — soulbound by design"],
              ["<b>Confidential transfer</b>", "Hides amounts and balances.", "Low risk to you; makes analysis harder"],
            ],
          } },
          { p: "Two of these deserve their own paragraph: freeze authority and permanent delegate. Everything else changes the economics of a transfer; those two remove your control of the asset." },
        ],
      },
      {
        h2: "Freeze authority: the switch that stops your exit",
        blocks: [
          { p: "A mint's freeze authority can freeze any token account for that mint. A frozen account can still receive, but its owner cannot send — which means you can be holding a token that no one will buy from you because the transfer reverts. On the original token program this is a single boolean: the authority exists or it was revoked, and revocation is permanent." },
          { p: "Token-2022 keeps the same idea but adds the default account state extension: new accounts can be created frozen and only thawed by the authority. A token with that extension asks its holders to be whitelisted before they can sell. If the team's thaw process is manual, your exit depends on a person answering." },
          { p: "Revoking the freeze authority is the fix, and on both programs it is irreversible — once revoked, no one can freeze again. That is why \"freeze authority: revoked\" is one of the first things a rug report prints, and why a live freeze authority on a token with no regulated purpose is a red flag rather than a neutral fact." },
          { note: "Revoked is the safe read on the original program. On Token-2022, also check whether a default account state extension was added before the authority was revoked: a mint whose new accounts start frozen and whose authority is gone has no way to thaw them." },
        ],
      },
      {
        h2: "Permanent delegate: the extension with no undo",
        blocks: [
          { p: "Permanent delegate is the one extension that changes what ownership means. A single address is granted the right to transfer or burn tokens from <em>any</em> token account of that mint, without the account owner's signature, at any time. It is designed for regulated assets — clawbacks, court orders, compliance — and it is exactly as powerful as it sounds." },
          { p: "The reason it matters more than the freeze authority is that it cannot be removed for tokens already issued. A team can revoke a freeze authority at any point; a permanent delegate stays until the mint itself is closed, and a delegated transfer of your balance looks, on chain, like an ordinary transfer." },
          { p: "If a token you are considering carries a permanent delegate controlled by a wallet the team holds, treat the token as a custodial claim on that team. That can still be a trade — you are trusting an intermediary — but it is not the same instrument as a self-custodied SPL token, and it should not be sized like one." },
        ],
      },
      {
        h2: "Transfer fees and hooks: the exit tax",
        blocks: [
          { p: "A transfer fee takes a percentage of every transfer and pays it to a fee authority. Token-2022 caps the fee rate and lets an authority change it within that cap, which means the number you checked may not be the number you pay later." },
          { p: "A transfer hook runs a program on every transfer of the token. Legitimate uses are allow-lists for regulated assets and reward accounting. Abusive uses are the same mechanism: a hook that refuses transfers from wallets that are not on a list is a honeypot that passes every static check, and a hook that calls an external program can be changed by whoever controls it." },
          { ul: [
            "<b>Fee on both sides</b> — a 5% fee is 10% round trip, before slippage. On a memecoin that is most of a good trade.",
            "<b>Fee cap, not fee rate</b> — if the authority can raise the fee to 10%, the risk is 10%, not the 1% you saw.",
            "<b>Hook plus fee</b> — the combination is where exits get genuinely expensive, and it is invisible on a chart.",
          ] },
        ],
      },
      {
        h2: "How to check a mint in two minutes",
        blocks: [
          { ol: [
            "<b>Open the token's page on a block explorer</b> (Solana Explorer or Solscan) and look at the mint account. The owner program tells you which standard you are dealing with: the SPL Token program or Token-2022.",
            "<b>Read the extensions list.</b> If there are none, the mint is a plain token and the only questions are the mint and freeze authorities. If there are, read every row: the extension, its value and its authority.",
            "<b>Check the authorities.</b> Mint authority, freeze authority and any extension authority should be either revoked or a documented, timelocked or multisig address. A bare wallet holding a freeze authority is a person, not a process.",
            "<b>Cross-check with a free risk report.</b> RugCheck's public report prints the freeze authority, the mint authority and the flags it can see. AutoCat prints that report next to the chart, and its <a href=\"/#scanPanel\">scan card</a> shows the authority fields for the exact mint.",
            "<b>Do a live test.</b> If the pool is deep enough, buy a small amount and immediately try to sell it. A token you cannot sell is a token you cannot sell, and no static check replaces that test.",
          ] },
          { p: "The CLI equivalent, if you prefer a terminal: <code>spl-token display &lt;MINT&gt;</code> prints the mint's extensions and authorities in one block. It reads the same chain data the explorer shows, so it needs no account and no key." },
        ],
      },
      {
        h2: "What a clean check does not mean",
        blocks: [
          { ul: [
            "<b>It does not mean the price can go up.</b> A token with every authority revoked and zero extensions is only a token that cannot be modified. Its price is decided by who is buying.",
            "<b>It does not cover the pool.</b> A clean mint next to a pool the deployer controls is a rug with good paperwork. Check the LP: burned or locked is the healthy read.",
            "<b>It does not freeze the extensions.</b> An extension controlled by a live authority can change after you check it. Read who holds the authority, not just what it currently says.",
            "<b>It does not apply to wrapped or bridged tokens.</b> A \"token\" that is a claim on another chain inherits that bridge's risks, which no Solana mint check can see.",
          ] },
          { warn: "The practical rule: a live freeze authority, a default-frozen account state or a permanent delegate are reasons to treat the token as a custodial product. If the team is not regulated and does not explain them, that is not a risk you are being compensated for." },
        ],
      },
    ],
    howto: {
      name: "How to check Token-2022 extensions on a mint",
      description: "Read a mint account, list its extensions, and decide whether the authorities are acceptable.",
      totalTime: "PT2M",
      steps: [
        { name: "Open the mint account", text: "Search the contract address on Solana Explorer or Solscan and open the mint. The owner program distinguishes the original SPL Token program from Token-2022." },
        { name: "List the extensions", text: "Read every extension on the mint: freeze authority, permanent delegate, transfer fee, transfer hook, default account state, non-transferable, confidential transfer." },
        { name: "Identify each authority", text: "For each extension, note which address controls it. A revoked or timelocked authority is a very different risk from a wallet that can change the value tomorrow." },
        { name: "Cross-check the risk report", text: "Compare with a free report such as RugCheck's, which prints the mint and freeze authority and raises flags for the extensions it can parse." },
        { name: "Test the exit", text: "If the pool allows it, buy a small amount and sell it immediately. A freeze or transfer hook shows up here and nowhere else." },
      ],
    },
    toolsHead: "Where AutoCat prints this",
    toolsIntro: "AutoCat is read-only and free, and it prints the mint's authority fields exactly as the public risk report gives them — no wallet, no sign-up.",
    tools: [
      ["Authority panel", "Mint authority and freeze authority for the exact mint, printed next to the score.", "/#scanPanel"],
      ["Risk flags", "The flags RugCheck raises for the mint, unedited, including extension-related ones.", "/#scanPanel"],
      ["Pool depth", "Liquidity against market cap, which is how you find out whether the exit exists at all.", "/#whale-cluster"],
      ["Sell-impact simulator", "What a sell of your size would do to the price in the current pool.", "/#whale-cluster"],
    ],
    faq: [
      ["Is Token-2022 less safe than the original token program?", "Not by itself. The program is audited and most Token-2022 tokens use none of the powerful extensions. The difference is optionality: the original standard cannot express a permanent delegate or a default-frozen account, and Token-2022 can. A mint with no extensions behaves like an ordinary token; a mint with a live authority holds a permission that the original standard could not grant."],
      ["Can a freeze authority be revoked later?", "Yes, and revocation is irreversible — once the freeze authority is set to none, no one can freeze an account for that mint again. That is why the safest tokens show the freeze authority as revoked. The exception is a mint with a default account state extension: if accounts are created frozen and the authority is revoked, there is no way left to thaw them."],
      ["How do I know a token is Token-2022?", "Open the mint account on an explorer. The owner program field names the program: Token-2022 has its own program id, and the page lists an extensions section that the original program never shows. In the CLI, spl-token display prints the program and the extensions for the mint."],
      ["Does a permanent delegate mean I will be robbed?", "No — it means a named address can move your tokens without your signature. Regulated issuers use it for clawbacks, and some games use it for inventory. The risk is governance: if that address is a team wallet with no published policy, your balance depends on their behaviour, which is a different kind of holding from a self-custodied token."],
    ],
    seeAlso: ["how-to-spot-solana-bundler", "calculate-amm-slippage-before-selling", "paper-trading-solana-memecoins"],
  },

  /* ==================================================================
     3 · Free whale wallet tracking
     ================================================================== */
  {
    slug: "solana-whale-wallet-tracking-free",
    key: "Whale tracking",
    short: ["Track whale wallets free", "A watchlist routine with no paid API"],
    title: "How to Track Solana Whale Wallets for Free (2026)",
    desc: "A free method for tracking Solana whale wallets: which public sources to use, how to group wallets into one hand, how to read net flow, and the trap in every whale alert.",
    keywords: "solana whale tracker free, track solana whale wallets, solana smart money free, whale wallet alerts solana, solana top holders free",
    eyebrow: "Guide 03 · Wallet research",
    h1: "How to track Solana whale wallets for free",
    lede: "Whale tracking looks like a paid product because the good dashboards charge for alerts. The underlying data is public: every transfer, every balance, every funding source. What the paid tools sell is the sorting and the alerts, and you can rebuild both with free pages and ten minutes a day. This is the routine, including the part where the alerts are wrong.",
    badges: ["Zero cost", "176 tools · $0", "Free public data", "10 min/day"],
    quick: {
      head: "Track the wallet, not the alert",
      lines: [
        "<b>Every Solana balance and transfer is public.</b> A paid tool is a convenience layer over the same RPC and the same explorer pages.",
        "<b>Group before you follow.</b> Ten wallets that share a funder are one position; following them separately triples your position without warning.",
        "<b>Watch net flow, not single trades.</b> One buy is noise; a cluster's net change over a day is a decision.",
        "<b>Assume every \"whale bought\" alert is a market maker</b> until the wallet's history says otherwise.",
      ],
    },
    sections: [
      {
        h2: "What is actually free",
        blocks: [
          { p: "Five public sources cover almost everything a paid tracker does, and none of them needs an account for the parts that matter." },
          { table: {
            head: ["Source", "What it gives you", "Limits"],
            rows: [
              ["DexScreener", "Price, volume, pool depth, transactions and 24h buy/sell split for a token", "No wallet grouping; one pool at a time"],
              ["Solscan / Solana Explorer", "Any wallet's balances, transfers and full transaction history", "Manual reading; no alerts"],
              ["RugCheck", "Top holders, insider networks with original and current amounts, authorities", "Token-level, not a live watchlist"],
              ["Solana RPC (public endpoint)", "getTokenLargestAccounts, getTokenAccountsByOwner, getSignaturesForAddress", "Rate-limited; you write the query"],
              ["AutoCat", "Whale clusters, sell-impact simulation and a watchlist of the tokens you care about", "Read-only; it cannot alert you outside the page"],
            ],
          } },
          { p: "That list is not a downgrade from a paid terminal. It is the same data the paid terminal is showing, minus the interface. What you give up is speed and notification; what you keep is the ability to check any wallet that matters without a subscription." },
        ],
      },
      {
        h2: "Step 1 — define a whale by supply, not by dollars",
        blocks: [
          { p: "A $40,000 buy is a whale in a $200,000 token and a rounding error in a $200M one. Size means nothing until it is expressed as a share of the float, with the liquidity pool removed." },
          { p: "The working definition: a wallet that holds, outside the pool, more than roughly 1% of circulating supply. On a small launch that is the top five wallets; on a large token it may be a dozen. Write the threshold down per token and do not move it after the price moves." },
          { note: "RugCheck and AutoCat both print top holders with the pool excluded. If you are reading a raw holder list that includes the pool address, every token looks concentrated, because the pool is usually the largest holder of all." },
        ],
      },
      {
        h2: "Step 2 — group the wallets before you follow them",
        blocks: [
          { p: "This is the step almost every free method skips, and it is the one that decides whether the tracking means anything. Ten wallets holding 0.8% each look like ten independent buyers. If all ten were funded from one address in one batch, they are one 8% position with ten exits." },
          { ul: [
            "<b>Shared funder.</b> Open the earliest transaction of each wallet and read the fee payer or the first SOL transfer in. Same source, same hand.",
            "<b>Same-slot activity.</b> Buys or sells in the same slot are coordinated. Humans do not click in the same 400ms.",
            "<b>Mirror trading.</b> Two wallets that buy and sell the same token within the same minute, repeatedly, are one strategy — often a wash trade.",
            "<b>Withdrawal address.</b> Wallets that periodically send profits to the same exchange deposit address or the same cold wallet belong together.",
          ] },
          { p: "AutoCat's <a href=\"/#bubblePanel\">bubble map</a> draws these relationships as stems between bubbles, and the <a href=\"/#whale-cluster\">concentration panel</a> prints what the largest group holds as one number. That number, not the wallet count, is the size of the overhang." },
        ],
      },
      {
        h2: "Step 3 — read net flow, not individual trades",
        blocks: [
          { p: "A single buy tells you a wallet acted. It does not tell you whether the same wallet sold twice that amount an hour earlier, or whether the \"buy\" was one leg of a wash trade. Net flow over a window does." },
          { table: {
            head: ["Window", "What net inflow means", "What it cannot tell you"],
            rows: [
              ["5 minutes", "Someone is accumulating right now, often a bot or a sniper", "Whether it is the same hand as the wallets selling"],
              ["1 hour", "A position is being built or a run is being bought into", "Whether the buyer is the team topping up a bundle"],
              ["24 hours", "Real accumulation, if it survives the noise", "The entry price of the wallets that are still holding"],
              ["7 days", "The best read available on whether smart money stayed", "Anything about intent"],
            ],
          } },
          { p: "Two practical rules. First, compare buys with sells in the same window: a token with heavy buying and heavier selling is distributing, whatever the chart says. Second, look at who is selling — an insider network exiting into strength is the single most useful signal on this list." },
        ],
      },
      {
        h2: "Step 4 — build the 10-minute daily routine",
        blocks: [
          { ol: [
            "<b>Two minutes:</b> the tokens on your watchlist, in a fixed order. Price, volume, pool depth, 24h buy/sell split. Nothing else.",
            "<b>Three minutes:</b> the largest holders of each. Did any group's share move by more than a fifth? A group that went from 9% to 7% sold into strength.",
            "<b>Three minutes:</b> one wallet you have not read before. Open its last twenty transactions, find its funder, decide whether it belongs to a group you already track.",
            "<b>Two minutes:</b> write the numbers down. A spreadsheet with four columns — date, token, top-group share, net flow — is worth more than any dashboard, because it shows direction.",
          ] },
          { p: "Alerts are the one thing this routine cannot replace. If you need to know within a minute, a browser tab refresh is not a monitor, and a paid alert service is a fair purchase. If you need to know within a day, this routine is the same information for nothing." },
        ],
      },
      {
        h2: "The trap in every whale alert",
        blocks: [
          { p: "Most \"whale bought\" alerts are true statements that mean less than they appear to:" },
          { ul: [
            "<b>It might be the other half of a wash trade.</b> Two wallets trading the same tokens produce volume, trade counts and apparent accumulation. If the wash index is high, distrust the alert.",
            "<b>It might be a market maker.</b> A wallet that buys and sells constantly is providing liquidity, not expressing a view. Its entry is not a signal about price direction.",
            "<b>It might be a bridge or an exchange.</b> Tokens moving into a wallet can be an internal transfer, a deposit address, or a bot restocking. Inflow is not the same as a buy.",
            "<b>It might be the team.</b> The wallet that bought $40K may be one of twenty funded from the same source at launch — the same bundle you are trying to detect.",
            "<b>It might already be sold.</b> Alerts fire on the buy. Nothing tells you the wallet that just bought is the one that sold 100% of the same token two hours ago.",
          ] },
          { warn: "The honest summary: whale tracking tells you where risk sits and how big the overhang is. It does not tell you where the price is going, and anyone selling it as a signal is selling something the data cannot support." },
        ],
      },
      {
        h2: "What free tracking cannot do",
        blocks: [
          { ul: [
            "<b>It cannot name people.</b> Clusters are evidence of coordination, not identity.",
            "<b>It cannot see off-chain intent.</b> A wallet can be preparing to dump for reasons no chain shows.",
            "<b>It cannot fix thin liquidity.</b> Knowing the overhang does not make your exit cheaper; check that separately with the sell-impact simulator.",
            "<b>It cannot replace the chart.</b> Flow is measured in tokens; your result is measured in dollars at the price you can actually get.",
          ] },
        ],
      },
    ],
    howto: {
      name: "How to track a Solana whale wallet for free",
      description: "Build a watchlist and a daily read from free public sources, with no API key and no wallet.",
      totalTime: "PT10M",
      steps: [
        { name: "Open the token page", text: "Load the token on a free explorer or DexScreener page and note the deepest pool, the 24h volume and the buy/sell split." },
        { name: "List the top holders", text: "Use RugCheck or AutoCat's concentration panel to see holders with the liquidity pool excluded, and keep only wallets above your supply threshold." },
        { name: "Find each wallet's funder", text: "Open the earliest transaction of each holder and read who paid the fee or sent the first SOL. Wallets that share a source are one hand." },
        { name: "Group the wallets", text: "Record the groups and their combined share of supply. A group's share is the number to track, not each wallet." },
        { name: "Measure net flow", text: "Compare buys and sells for the group over 5m, 1h and 24h. A group whose share is falling is exiting; a group whose share is rising is accumulating." },
        { name: "Keep a daily log", text: "Write date, token, top-group share and net flow into one sheet each day. Direction over a week is the read; a single day is noise." },
      ],
    },
    toolsHead: "Free panels that do the grouping",
    toolsIntro: "AutoCat groups wallets by shared funding and prints the combined share, so you do not have to trace thirty fee payers by hand.",
    tools: [
      ["Whale cluster map", "Bubbles sized by holding with shared stems between wallets funded from the same place.", "/#bubblePanel"],
      ["Concentration panel", "Top holders with the pool removed, plus what the largest cluster holds as one number.", "/#whale-cluster"],
      ["Sell-impact simulator", "Puts a dollar figure on the overhang: what a group's exit would do to the price.", "/#whale-cluster"],
      ["Watchlist", "A short list of tokens refreshed on the page, so the daily routine takes minutes.", "/#watchlist"],
    ],
    faq: [
      ["Is there a completely free Solana whale tracker?", "Yes, in the sense that the data is free: Solscan and Solana Explorer show any wallet's full history, DexScreener shows the tape, RugCheck shows holder networks, and the public Solana RPC serves the same account queries a paid tool uses. What free pages do not give you is grouping and alerts. AutoCat does the grouping on the page for free; alerts are the part that normally costs money."],
      ["What counts as a whale wallet on Solana?", "A working definition is a wallet holding more than about 1% of circulating supply with the liquidity pool excluded. Dollar amounts are misleading because the same $40K is a large position in a small token and nothing in a large one. Pick a share threshold per token and keep it fixed so your watchlist does not silently change as the price moves."],
      ["Why do ten whale wallets sometimes act together?", "Usually because one person created them: wallets funded from one address in one batch, buying in the same slot, in near-identical sizes. That is a bundle or a cluster, and it behaves like one position with ten exits. Grouping wallets by their first funder is the fastest way to see it, and it changes the size of the risk you are measuring."],
      ["Can whale tracking predict a price move?", "No. It measures where supply sits and whether the wallets holding it are adding or leaving. That is a risk measurement, not a forecast: a large group that is still holding can sit for weeks, and a small group can dump into a thin pool and take the price with it. Use it to size a position and to know what could hit you, not to time an entry."],
    ],
    seeAlso: ["how-to-spot-solana-bundler", "calculate-amm-slippage-before-selling", "paper-trading-solana-memecoins"],
  },

  /* ==================================================================
     4 · AMM slippage
     ================================================================== */
  {
    slug: "calculate-amm-slippage-before-selling",
    key: "Slippage math",
    short: ["Calculate AMM slippage", "The number to work out before you buy"],
    title: "How to Calculate AMM Slippage Before You Sell",
    desc: "The constant-product formula behind Solana AMM slippage, a worked example with real pool numbers, and how to size an exit you can actually get out of.",
    keywords: "calculate amm slippage, solana slippage calculator, price impact solana, raydium slippage, sell impact calculator, constant product slippage",
    eyebrow: "Guide 04 · Execution math",
    h1: "How to calculate AMM slippage before you sell",
    lede: "Most traders check slippage after the fact, on the confirmation screen, when the number is already the result. Price impact is arithmetic and you can do it in your head before you buy: pool depth in, size in, cost out. This guide gives the formula, a worked example, and the table you can keep beside the chart.",
    badges: ["Formula", "176 tools · $0", "Worked example", "Free calculators"],
    quick: {
      head: "Price impact ≈ size ÷ (size + half the pool)",
      lines: [
        "<b>Impact</b> is the difference between the quoted price and the average price your order gets. It is caused by the pool, not by the venue.",
        "<b>The formula</b> for a constant-product pool: impact = S / (S + L/2), where S is your trade in dollars and L is total pool liquidity in dollars.",
        "<b>A $2,000 sell into a $200,000 pool</b> costs about 1.96%. A $20,000 sell into the same pool costs about 16.7%.",
        "<b>Slippage tolerance is not impact.</b> One is a limit you set; the other is a cost you pay whether you set a limit or not.",
      ],
    },
    sections: [
      {
        h2: "Impact, tolerance and fees are three different numbers",
        blocks: [
          { p: "The word \"slippage\" gets used for all three, which is why exits surprise people." },
          { table: {
            head: ["Term", "What it is", "Who decides it"],
            rows: [
              ["<b>Price impact</b>", "How much your own order moves the pool price. A cost, not a setting.", "The pool's depth and your size"],
              ["<b>Slippage tolerance</b>", "The worst price you will accept before the transaction reverts. A limit, not a cost.", "You, in the swap settings"],
              ["<b>LP / protocol fee</b>", "A percentage taken from the trade, usually 0.25–1% on Solana AMMs.", "The pool"],
              ["<b>Priority fee</b>", "What you pay validators to land the transaction. Fixed in SOL, not a percentage.", "The network, at that moment"],
            ],
          } },
          { p: "A swap that " + "\"slipped 6%\" usually means the impact was 5% and the fee was 1%. A swap that failed with a slippage error means the impact exceeded the tolerance you set — the trade was blocked, not executed badly." },
        ],
      },
      {
        h2: "The formula, for a constant-product pool",
        blocks: [
          { p: "Nearly every Solana AMM pool uses the constant-product rule: reserves of token (X) and quote (Y) must satisfy X × Y = k. Selling an amount <code>a</code> of the token adds it to the reserve and takes quote out:" },
          { p: "<code>quote out = Y × a ÷ (X + a)</code>" },
          { p: "Divide by <code>a</code> to get the average price you receive, and compare it with the spot price <code>Y ÷ X</code>. The result simplifies neatly: the price impact as a fraction is" },
          { p: "<code>impact = a ÷ (X + a)</code>" },
          { p: "In dollar terms, with total pool liquidity <code>L</code>, the quote side is about <code>L ÷ 2</code>, so selling <code>S</code> dollars of tokens costs roughly:" },
          { p: "<code>impact ≈ S ÷ (S + L ÷ 2)</code>" },
          { note: "The same formula works in reverse for a buy. Buying <code>S</code> dollars into a pool of liquidity <code>L</code> costs about the same impact, because the pool does not care which side you take." },
        ],
      },
      {
        h2: "A worked example with real numbers",
        blocks: [
          { p: "Take a token with $200,000 of liquidity in its deepest pool — a normal size for a memecoin that has been alive for a few hours. That means roughly $100,000 of SOL on the quote side." },
          { table: {
            head: ["Your sell", "Impact = S ÷ (S + 100,000)", "You receive"],
            rows: [
              ["$500", "500 ÷ 100,500 = 0.50%", "≈ $497.52"],
              ["$2,000", "2,000 ÷ 102,000 = 1.96%", "≈ $1,960.78"],
              ["$5,000", "5,000 ÷ 105,000 = 4.76%", "≈ $4,761.90"],
              ["$10,000", "10,000 ÷ 110,000 = 9.09%", "≈ $9,090.91"],
              ["$20,000", "20,000 ÷ 120,000 = 16.67%", "≈ $16,666.67"],
              ["$50,000", "50,000 ÷ 150,000 = 33.33%", "≈ $33,333.33"],
            ],
          } },
          { p: "Add the pool fee — 0.25% on most Raydium pools, 1% on pump.fun's bonding curve — and the real exit is a little worse than the table. The shape is what matters: the cost is not linear. Doubling your size more than doubles the cost, and the last 10% of a position is always the most expensive 10%." },
        ],
      },
      {
        h2: "Run it backwards: the largest exit that fits your rule",
        blocks: [
          { p: "The more useful direction is the other one. Decide the worst impact you will accept, then solve for size:" },
          { p: "<code>S ≤ impact × (L ÷ 2) ÷ (1 − impact)</code>" },
          { p: "With <code>L = $200,000</code>:" },
          { table: {
            head: ["Max acceptable impact", "Largest sell"],
            rows: [
              ["1%", "$1,010"],
              ["2%", "$2,041"],
              ["5%", "$5,263"],
              ["10%", "$11,111"],
            ],
          } },
          { p: "That is the number to write down before you buy. If your typical position is $3,000 and you will not accept more than 2% impact on the exit, this pool cannot hold your trade — you either size down, split the exit across time, or accept that the token is too thin for your size." },
          { warn: "Splitting does not beat the math. A $10,000 exit in five $2,000 clips pays roughly 1.96% five times, about 9.8% in total — the same as one order, plus five chances to be front-run. Splitting helps against reactions to your own order; it does not make a thin pool deep." },
        ],
      },
      {
        h2: "The trap: market cap is not liquidity",
        blocks: [
          { p: "The most common expensive mistake is reading market cap as if it were pool depth. They are different numbers with different behaviour, and the gap between them is where exits get stuck." },
          { ul: [
            "<b>A token up 10× with unchanged liquidity</b> now has an impact cost ten times higher at the same dollar size. The pool did not grow with the price.",
            "<b>A token with $2M market cap and $20K liquidity</b> is 1% depth. Selling $2,000 costs about 17%: half the pool's quote side.",
            "<b>Liquidity ÷ market cap</b> is the ratio to watch. Above ~5% is workable for small sizes; under ~2% means the exit is the trade.",
            "<b>Only the deepest pool counts.</b> A token with six pools and $30K in each does not have $180K of depth you can use in one order without routing.",
          ] },
          { note: "AutoCat's <a href=\"/#whale-cluster\">sell-impact simulator</a> runs exactly this calculation against the live pool, and the <a href=\"/#whale-cluster\">depth ladder</a> prints how much each successive 1% of price movement can absorb." },
        ],
      },
      {
        h2: "Five things that make the real exit worse than the formula",
        blocks: [
          { ul: [
            "<b>Impact moves the price as you sell.</b> The formula assumes one order into one pool. A large sell through a router that splits across pools can be better — or worse, if the second pool is thinner.",
            "<b>The pool changes while you sign.</b> Between quote and confirmation, other people trade. That is what slippage tolerance is for, and it is why 1% tolerance fails on volatile pairs.",
            "<b>Fees are charged on the way in and out.</b> A 1% pool fee plus 0.5% priority fee is a 3% round trip before the price moves at all.",
            "<b>A honeypot cannot be sold at any price.</b> Freeze authority, a transfer hook or a sell-block in the token contract make every calculation above irrelevant. Check the mint before you check the math.",
            "<b>Exit liquidity leaves before you do.</b> LPs withdraw when volume spikes. The pool you priced at is not guaranteed to be there when the candle turns.",
          ] },
        ],
      },
    ],
    howto: {
      name: "How to calculate Solana AMM slippage before selling",
      description: "Estimate price impact from pool liquidity and your size, then size the exit so the cost stays inside your rule.",
      totalTime: "PT3M",
      steps: [
        { name: "Find the pool's liquidity", text: "Open the token on DexScreener or AutoCat and read the liquidity of the deepest pool in US dollars — not the market cap." },
        { name: "Halve it", text: "For a constant-product pool, the quote side is about half the total liquidity. That is the number your sell trades against." },
        { name: "Apply the formula", text: "Impact ≈ size ÷ (size + liquidity ÷ 2). For a $2,000 sell into $200,000 of liquidity: 2,000 ÷ 102,000 = 1.96%." },
        { name: "Add the fees", text: "Add the pool fee (0.25–1%) and your priority fee. The sum is the real round-trip cost before any price movement." },
        { name: "Check the reverse", text: "Decide the worst impact you will accept, then solve size ≤ impact × (liquidity ÷ 2) ÷ (1 − impact). If your position is larger, size down before you buy." },
        { name: "Confirm the exit exists", text: "Check the mint's freeze authority and transfer extensions. A sell-block makes the arithmetic irrelevant." },
      ],
    },
    toolsHead: "The free calculators on the site",
    toolsIntro: "The simulator runs the formula above against the live pool — no wallet, no sign-up, and the pool it used is printed next to the number.",
    tools: [
      ["Sell-impact simulator", "Enter a size and see the average price, the impact and the dollar cost against the current pool.", "/#whale-cluster"],
      ["Depth ladder", "How much each 1% of price movement can absorb, so you can see where your order falls.", "/#whale-cluster"],
      ["Net-ROI calculator", "Adds the entry fee, the exit fee and the priority fee to the trade, so the break-even is the real one.", "/#scanPanel"],
      ["Pre-trade gate", "Eight checks, including the exit, before the trade is worth taking.", "/#scanPanel"],
    ],
    faq: [
      ["What is a normal slippage on Solana?", "For a small trade in a deep pool, price impact under 1% is normal and the pool fee (0.25–1%) dominates. On memecoins with a few hundred thousand dollars of liquidity, 2–5% for a $2,000–$5,000 order is common. Anything above 10% means you are the exit liquidity: the pool is too thin for the size, and the trade needs to be smaller or skipped."],
      ["Why did my swap fail with a slippage error?", "Because the average price the pool would have given you was worse than the slippage tolerance you set. The transaction reverted before it filled, so you paid a network fee and nothing else. Raising the tolerance makes it fill — at a price you already decided was unacceptable. The better fix is a smaller size or a deeper pool."],
      ["Does slippage apply when I buy as well as when I sell?", "Yes, and it is usually larger on the way out because you are pushing the price down against holders who are watching. A buy of $2,000 into $200,000 of liquidity costs about the same 1.96% as a sell, but the sell often happens when volume is spiking and the pool is thinner, so the realised cost is higher."],
      ["How do I avoid slippage on Solana?", "You cannot avoid it; you can only size for it. Four things help: trade pools with liquidity of at least 5% of market cap, keep each order under about 1% of the pool, use limit orders or split exits if the venue supports them, and check that the token can be sold at all before you buy. No setting removes the cost of taking liquidity out of a pool."],
    ],
    seeAlso: ["how-to-spot-solana-bundler", "solana-whale-wallet-tracking-free", "paper-trading-solana-memecoins"],
  },

  /* ==================================================================
     5 · Paper trading
     ================================================================== */
  {
    slug: "paper-trading-solana-memecoins",
    key: "Paper trading",
    short: ["Paper trade memecoins", "A 30-day plan that builds a habit, not a fantasy"],
    title: "Paper Trading Solana Memecoins: A 30-Day Plan",
    desc: "A four-week paper-trading plan for Solana memecoins: live prices, fixed sizing, written exits, an expectancy sheet and the frictions most simulators hide.",
    keywords: "paper trading solana, solana memecoin simulator, paper trading plan, practice crypto trading free, memecoin risk management, paper arena",
    eyebrow: "Guide 05 · Practice",
    h1: "Paper trading Solana memecoins: a 30-day plan",
    lede: "Paper trading usually teaches nothing, because it is played as a game: buy something, watch it go up, feel clever. The two things that decide real outcomes — position size and exit discipline — are exactly the two things the game skips. This is a four-week plan that uses live prices and forces both, so the month produces evidence about your own behaviour instead of a fantasy balance.",
    badges: ["30 days", "176 tools · $0", "Live prices", "$0 risk"],
    quick: {
      head: "A simulator only counts if you would keep the rules with real money",
      lines: [
        "<b>Size first.</b> No single position may be able to end the account. In a $10,000 paper account, $200–$500 per position is a working range.",
        "<b>Write the exit before the entry.</b> Three numbers: first partial, final target, and the level that proves the thesis wrong.",
        "<b>Track expectancy, not wins.</b> A 30% win rate can be excellent; an 80% win rate with total losses is fatal.",
        "<b>Simulate the frictions.</b> Fees, slippage and failed transactions are most of the difference between a paper result and a real one.",
      ],
    },
    sections: [
      {
        h2: "Why most paper trading teaches nothing",
        blocks: [
          { p: "Three habits ruin it, and all three feel natural:" },
          { ul: [
            "<b>Unlimited size.</b> With no real money, positions get large enough that a single win looks like skill. Size is the skill, and the simulator has been set up so it never matters.",
            "<b>No exits.</b> Positions are held until they are obviously winning, then closed in the imagination. Real trading is mostly deciding when to take something off a position that is still moving.",
            "<b>Perfect fills.</b> The simulator fills at the quoted price, at any size, every time. Real exits into a thin pool cost 5–20%, and the lesson lives in that gap.",
          ] },
          { note: "The fix is not more discipline. It is a structure: fixed sizing, written exits, a journal, and a weekly review where the numbers decide whether the month worked." },
        ],
      },
      {
        h2: "Week 1 — mechanics and a fixed size",
        blocks: [
          { p: "Spend the first week doing small, boring trades with a written ticket for each one. The goal is not profit. The goal is that by day seven, opening and closing a position follows the same three steps every time." },
          { table: {
            head: ["Account", "Max per position", "Max total exposure", "Why"],
            rows: [
              ["$1,000", "$20–$50", "$100–$200", "Even ten zeros leave 80% of the account"],
              ["$10,000", "$200–$500", "$1,000–$2,000", "Big enough to matter, small enough to repeat"],
              ["$100,000", "$2,000–$5,000", "$10,000–$20,000", "Liquidity, not conviction, becomes the constraint"],
            ],
          } },
          { p: "Those ranges are illustrative, not recommendations. The rule underneath them is what matters: no single position may be able to end your ability to trade. Pick your number on day one and do not change it because a trade is going well." },
          { ul: [
            "<b>Ticket before entry:</b> token, mint, size, reason, first target, final target, invalidation level.",
            "<b>Entry only at the price you wrote.</b> If it moves 20% while you are deciding, the trade is gone. That is part of the exercise.",
            "<b>Close on the plan, not on the feeling.</b> Reaching a target is a mechanical exit, not a decision to revisit.",
          ] },
        ],
      },
      {
        h2: "Week 2 — exits, including the boring ones",
        blocks: [
          { p: "The second week adds one rule: every position must be closed by a ladder, not by a feeling. A ladder is a set of pre-written partial exits — for example 40% at 2×, 35% at 5×, 25% at 10× — and the whole point is that you do not get to renegotiate it while the price moves." },
          { table: {
            head: ["Scenario", "What the ladder does", "What the untrained hand does"],
            rows: [
              ["Up 2×, then flat for a day", "Sells 40%, keeps a runner with a stop at break-even", "Holds everything, gives it back"],
              ["Up 8×, then −30% in an hour", "Has already sold 75%, runner is not the account", "Watches a good trade become a bad one"],
              ["Down 40% on day one", "Exits at the invalidation level, records the loss", "Adds to it because the chart \"looks cheap\""],
            ],
          } },
          { p: "A rule that is easier to keep: write the ladder in the ticket before entry, and treat a deviation as a journal entry, not a do-over. The habit is what compounds; the profit is a by-product." },
          { warn: "In the simulator, take the partials even when it feels wrong — especially when it feels wrong. Most traders never learn to sell a winner because paper trading let them hold every winner to the top." },
        ],
      },
      {
        h2: "Week 3 — frictions, and one real exit",
        blocks: [
          { p: "This is the week the simulator stops lying. For every trade, adjust the fill by the frictions a real order would have paid:" },
          { ol: [
            "<b>Fees:</b> deduct the pool fee (0.25–1%) on entry and exit, plus a priority fee in SOL.",
            "<b>Impact:</b> price the fill against the pool's liquidity, using impact ≈ size ÷ (size + liquidity ÷ 2). A $2,000 order into $200,000 of liquidity costs about 2%.",
            "<b>Failed transactions:</b> count one in twenty entries and one in ten exits as reverted — a fee paid for nothing.",
            "<b>Time:</b> a real exit cannot always happen at the moment you decide. Assume a five-minute delay and re-price the exit at whatever the chart shows then.",
          ] },
          { p: "Then review week 1 to week 3 side by side. The number that usually changes is the average win: paper trades shrink by the frictions, and a strategy that looked like a 3× average becomes a 2.4× one. That is the honest number, and it is the one to plan around." },
        ],
      },
      {
        h2: "Week 4 — expectancy and the honest review",
        blocks: [
          { p: "The last week is mostly arithmetic. Win rate alone says almost nothing; the relationship between average win and average loss decides everything." },
          { table: {
            head: ["Metric", "How to compute it", "What it tells you"],
            rows: [
              ["<b>Win rate</b>", "wins ÷ closed positions", "How often you are right — meaningless on its own"],
              ["<b>Average win / average loss</b>", "mean gain ÷ mean loss", "Whether being right pays for being wrong"],
              ["<b>Expectancy</b>", "(win rate × avg win) − (loss rate × avg loss)", "The per-trade edge. Positive is the only thing that compounds"],
              ["<b>Max drawdown</b>", "largest peak-to-trough fall", "What you must be able to sit through without changing the plan"],
              ["<b>Rule adherence</b>", "trades that followed the ticket ÷ all trades", "Whether the result came from the system or from improvising"],
            ],
          } },
          { p: "A worked example: 12 trades, 5 wins averaging +180%, 7 losses averaging −45%. Expectancy = (0.42 × 180) − (0.58 × 45) = 75.6 − 26.1 = +49.5% per trade. That is a strong month — and the same win rate with an average loss of −120% is a losing strategy. Same skill, different risk control." },
          { note: "AutoCat's <a href=\"/#arena\">paper arena</a> starts a virtual $10,000 account on live prices, so the entries and exits are the real ones and the loss is not. It is free, it needs no wallet, and it keeps the trade log you need for the review." },
        ],
      },
      {
        h2: "The weekly review, in five questions",
        blocks: [
          { ol: [
            "How many trades did I take, and how many followed the written ticket?",
            "What was my expectancy this week, and what drove it — one trade or the process?",
            "Which position was my worst decision, and which signal did I ignore?",
            "Which rule did I break most often, and why that one?",
            "What one rule will I keep next week with no exceptions?",
          ] },
          { p: "Write the answers down. After a month you will have something most traders never get: evidence about your own behaviour, collected while mistakes were free." },
        ],
      },
      {
        h2: "What paper trading cannot teach",
        blocks: [
          { ul: [
            "<b>The feeling of real size.</b> A $500 paper loss and a $500 real loss are different events. The simulator can train the routine, not the nerve.",
            "<b>Liquidity you cannot get.</b> Unless you price the frictions in, the simulator will let you exit a position that a real pool would not have absorbed.",
            "<b>Rug mechanics.</b> A token that freezes your account or blocks sells cannot be paper-traded into a lesson; check the mint before entry, and count a blocked exit as a total loss in the journal.",
            "<b>Patience over weeks.</b> A month is enough to test a routine, not enough to prove an edge.",
          ] },
        ],
      },
    ],
    howto: {
      name: "How to paper trade Solana memecoins in 30 days",
      description: "A four-week routine using live prices, fixed sizing, written exits and a weekly expectancy review.",
      totalTime: "P30D",
      steps: [
        { name: "Pick an account size and a per-trade cap", text: "Use a virtual account such as $10,000 and cap each position at 2–5% of it. Write the cap down and do not change it during a trade." },
        { name: "Write a ticket before every entry", text: "Token, mint, size, reason, first target, final target and invalidation level. If the ticket cannot be written, the trade is not a trade." },
        { name: "Use live prices", text: "Enter and exit at the price the pool is quoting at that moment, not at a remembered one. The delay is part of the lesson." },
        { name: "Exit on a ladder", text: "Take partials at the written levels, including the first one. The habit of taking something off a winner is the skill being trained." },
        { name: "Price in the frictions", text: "Deduct pool fees, priority fees and price impact from every fill, and count a share of transactions as failed." },
        { name: "Review expectancy weekly", text: "Compute win rate, average win and loss, expectancy, max drawdown and rule adherence every week, and keep the one rule you broke least." },
      ],
    },
    toolsHead: "Practice on the free arena",
    toolsIntro: "Live prices, a virtual balance, and no wallet anywhere near it — the arena exists to make the mistakes free.",
    tools: [
      ["Paper arena", "A $10,000 virtual account on live Solana prices, no wallet and no deposit.", "/#arena"],
      ["Pre-trade gate", "The eight checks to run before a ticket is written, including the exit.", "/#scanPanel"],
      ["Sell-impact simulator", "Prices the exit before the entry, so the paper fill is the fill you would really get.", "/#whale-cluster"],
      ["Slippage and fees", "Adds the round-trip cost to every trade, which is where most paper results go wrong.", "/#scanPanel"],
    ],
    faq: [
      ["Does paper trading actually help?", "It helps with process and hurts with confidence. A simulator is excellent for drilling sizing, written exits and journaling, because those are habits and habits are trainable. It is bad at teaching risk tolerance, because a paper loss costs nothing. Use it to build the routine, then start with real size small enough that a total loss is survivable."],
      ["How much should I risk per memecoin trade?", "A common range is 2–5% of the account per position, with total memecoin exposure under 20%. The principle behind the numbers matters more than the numbers: no single position should be able to end your ability to trade. If a position size makes you check the chart every few minutes, it is too large whether or not the maths says it is fine."],
      ["Why does my paper result look better than my real one?", "Almost always frictions. Paper fills ignore the pool fee, the priority fee and price impact, and they assume the exit is available at the price you saw. Pricing a $2,000 exit into a $200,000 pool costs about 2% before fees; adding those numbers to a month of paper trades usually removes most of the gap."],
      ["Is there a free Solana paper trading simulator?", "Yes. AutoCat's paper arena runs a virtual $10,000 account on live Solana prices, with no wallet and no sign-up, and it keeps the trade log you need for a weekly expectancy review. A spreadsheet and a live chart is the zero-tool version: the price you could have filled at, written down at the moment you would have clicked."],
    ],
    seeAlso: ["calculate-amm-slippage-before-selling", "how-to-spot-solana-bundler", "solana-whale-wallet-tracking-free"],
  },
];

module.exports = { GUIDES, TODAY, LAST_CHECKED: "8 December 2026" };
