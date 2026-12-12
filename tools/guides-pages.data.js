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

/* Three dates, because they are three different facts — the same split the
   /compare/ and /glossary/ clusters use. TODAY is the day the cluster went
   live and it is what datePublished reports; PUBLISHED is that same day in
   the form a reader sees; LAST_CHECKED is the day the copy was last read and
   it is what the disclaimers and the hero line say; MODIFIED is the day these
   pages were last edited, and it is what dateModified and the sitemap's
   lastmod report. */
const TODAY = "2026-12-08";
const PUBLISHED = "8 December 2026";
const LAST_CHECKED = "11 December 2026";
const MODIFIED = "2026-12-12";

const GUIDES = [
  /* ==================================================================
     1 · Bundler detection
     ================================================================== */
  {
    slug: "how-to-spot-solana-bundler",
    key: "Bundler detection",
    short: ["Spot a Solana bundler", "Six on-chain signals, in the order they show up"],
    title: "Spot a Solana Bundler: 6 Free On-Chain Checks",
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
    title: "Token-2022 Freeze Authority: Risks to Check (2026)",
    desc: "Token-2022 adds extensions that SPL tokens never had — freeze authority, permanent delegate, transfer hooks and fees. What each one can do to your tokens, and how to check all three free.",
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
    title: "Free AMM Slippage Check Before You Sell a Token",
    desc: "The constant-product formula behind AMM slippage, a worked example with real pool numbers, and how to size an exit you can actually get out of. Free, no wallet.",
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
    title: "Paper Trade Solana Memecoins Free: 30-Day Plan",
    desc: "A four-week paper-trading plan for Solana memecoins: live prices, fixed sizing, written exits, an expectancy sheet and the frictions most simulators hide. Free to run.",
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

  /* ---------------- 06 — sniper bots ---------------- */
  {
    slug: "solana-sniper-bot-detection",
    key: "Sniper bot detection",
    short: ["Spot sniper bots", "Who was in the launch slot, and what it cost them"],
    title: "How to Spot Solana Sniper Bots: Free Checks",
    desc: "How to tell a sniper bot from an early buyer in a Solana launch — launch-slot timestamps, priority fees, wallet age, funding and the sell pattern behind the buy. Free checks.",
    keywords: "solana sniper bot, sniper bot detection solana, solana launch sniper, first slot buyers solana, jito sniper bundle, solana new token sniper check",
    eyebrow: "Guide 06 · Execution forensics",
    h1: "How to spot a Solana sniper bot",
    lede: "Every new Solana token has an audience waiting in the first slot, and most of them are software. That is not automatically bad news: a sniper that buys and leaves in ninety seconds is a cost you can price in, while a sniper that is still holding half the float is a wall above your entry. This guide is how to tell the two apart from free public data, and where the evidence stops.",
    badges: ["4 signals", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, check the slot and the fee",
      lines: [
        "<b>A sniper</b> is software that buys in the first slots of a pool's life. It is normal, permitted, and present on almost every permissionless launch.",
        "<b>The launch slot is the tell.</b> Buys sharing the pool's first slot number, or the one after it, were signed before the token was tradeable by hand.",
        "<b>The fee is the second tell.</b> A buyer paying a priority fee or a Jito tip far above the network average paid to win a race, not to invest.",
        "<b>The number that matters</b> is not how many snipers bought — it is how much of that supply they still hold at your entry price."
      ]
    },
    sections: [
      {
        h2: "What a sniper bot actually does in the first slot",
        blocks: [
          { p: "A new pool's first trade is a moment, not a period. Solana produces a slot roughly every 400 milliseconds, and a pool's initialisation and the first swap can land inside the same one. A sniper is a program that already knows the mint address, already has a signed transaction, and fires it the instant liquidity exists." },
          { p: "Three kinds of participant show up in that window, and they behave differently afterwards:" },
          { ul: [
            "<b>Snipers</b> — buy in the first one to three slots, take profit into the first wave of organic buying, and are gone. They were always going to sell; the question is at whose expense.",
            "<b>Bundlers</b> — wallets bought as one coordinated hand, usually funded from one source, and often still holding. Bundle detection is its own guide; this page is about the software that races.",
            "<b>MEV searchers</b> — not buying the token for its story, but placing themselves between a large incoming order and the pool to take a slice of the price impact. Their trades look like snipes and are a different animal."
          ] },
          { p: "The practical difference between the three is what happens to the price after the first minute. A sniper's exit is a fixed cost: the supply comes back to the pool and the launch trades on. A bundle that never sells is a permanent overhang. A searcher is transient but will eat part of every large buy." },
          { note: "Useful framing: a sniper is a tax on the launch, a bundle is a mortgage on it. The tax is paid early and hurts less than people think. The mortgage is what you inherit when you buy at minute five." }
        ]
      },
      {
        h2: "Signal 1 — buys that share the launch slot",
        blocks: [
          { p: "Open the token's transaction list and read the slot numbers on the earliest trades. If several buys carry the same slot as the pool's first trade, those wallets were prepared in advance. There is no human workflow that produces four independent buys in 400 milliseconds." },
          { p: "What to record: the number of wallets in the launch slot, the size of each, and the total share of supply they hold. What it proves: coordination and foreknowledge. What it does not prove: that those wallets are still holding, or that whoever launched the token was involved — a sniper can be a stranger who watches the launchpad's API." },
          { table: {
            head: ["Pattern", "What it suggests", "How much weight to give it"],
            rows: [
              ["3–10 buys sharing the first slot, small sizes, all sold within 5 minutes", "A commercial sniper bot", "Low risk to you — priced in"],
              ["10+ buys in the first two slots, similar sizes, none sold", "An organised bundle with tokens still held", "High — treat the supply as insider supply"],
              ["One huge buy in the first slot, funded minutes earlier", "Project insider buying their own curve", "High — check the funder's history"],
              ["First buys 30–90 seconds after the pool opens", "Humans and slower bots", "Normal launch noise"]
            ]
          } },
          { fine: "Explorer tip: sort by slot rather than by time. Timestamps on a block explorer are rounded and a busy slot can carry dozens of transactions; the slot number is the only ordering Solana guarantees." }
        ]
      },
      {
        h2: "Signal 2 — the fee they paid to get there",
        blocks: [
          { p: "Every Solana transaction carries a priority fee: compute units multiplied by micro-lamports per unit. A normal swap on a calm day pays a few thousand lamports. A transaction engineered to land in the launch slot can pay a hundred times that, and if it was routed through a Jito bundle it also carries a tip transferred to a Jito tip account in the same atomic bundle." },
          { p: "This is the cleanest discriminator between a bot and an excited human, because a human has no way to set a fee that aggressive on a phone wallet, and no reason to. Read the earliest transactions' fee lines and the tip transfers, then compare them with the fee on a normal token trade that day." },
          { ul: [
            "<b>Fee far above the median</b> — the wallet paid to be early. Software.",
            "<b>A tip transfer to a Jito tip account inside the same transaction</b> — the trade arrived as a bundle: atomic, private until it landed, and ordered by a block engine rather than by the public queue.",
            "<b>Normal fee, early slot</b> — likely a launchpad bot watching a websocket, not a bundle sniper. Cheaper for them, and easier for you to follow."
          ] },
          { p: "AutoCat reads the earliest trades with their fees and flags wallets that both landed in the launch slot and paid an outlier fee, so the two signals are shown together instead of being two tabs you have to reconcile. The <a href=\"/#scanPanel\">scan panel</a> also shows the token's RugCheck flags beside them, because a sniper that is still holding matters much more when the mint can also be frozen." }
        ]
      },
      {
        h2: "Signal 3 — wallet age, funding and the shape of the bag",
        blocks: [
          { p: "Sniper wallets are consumables. They are created shortly before the launch, funded with a small round amount of SOL, used once or twice, and abandoned. A wallet whose entire history is one deposit, one buy of this token and one sell is a tool, not a trader." },
          { p: "Three things are worth recording about each launch-slot wallet, and they are all free to look up:" },
          { ol: [
            "<b>First fee payer.</b> Where did the SOL for the wallet's first transaction come from? A shared funder across the launch-slot wallets is the difference between ten strangers and one operator.",
            "<b>Wallet age at launch.</b> Funded minutes or hours earlier: purpose-built for this. Funded weeks earlier with a normal trading history: a person or a reused bot that has been working this launchpad for a while.",
            "<b>Bag size versus wallet balance.</b> A wallet that spends 92% of its balance on one buy is software executing a fixed instruction. A wallet that spends 5% behaves like a person who might add later — or panic."
          ] },
          { p: "The same checks that expose a bundle expose a sniper ring: one funder, identical top-ups, identical buy sizes. The difference is what they do next, which is the next signal." }
        ]
      },
      {
        h2: "Signal 4 — the sell pattern, which is where the money is",
        blocks: [
          { p: "Snipers sell in a shape. The first sell usually arrives within a minute or two of the first organic buy, sized to take profit without crashing the pool. Then a ladder of partial sells at fixed intervals or fixed price levels. If you plot the launch-slot wallets' sells on the token chart, they will cluster at moments that look random on the price line and identical in the transaction list." },
          { table: {
            head: ["Sell pattern", "Interpretation", "What it means for your entry"],
            rows: [
              ["Most launch wallets sold within 10 minutes", "Standard sniper round", "The overhang is gone; the launch is cleaner than it looks"],
              ["Launch wallets sold 20–40% and kept the rest", "Sniper with a thesis, or a soft bundle", "Assume driven supply above you"],
              ["Launch wallets never sold through the first hour", "Either a bundle, or a team holding its own float", "Size down or wait for a re-test"],
              ["Launch wallets bought more after the first dip", "They are running the token, not sniping it", "Treat the chart as managed"]
            ]
          } },
          { p: "This is the signal that changes a decision. A launch can be 60% sniper-bought and be perfectly tradeable, if the snipers left. A launch can be 8% bundle-bought and be a trap, because the 8% is a seller who never left and who knows the mint authority personally." },
          { note: "A useful habit: screenshot the launch-slot wallets at the moment you enter, then check them again when you are up. If the same wallets are still there and you are the exit liquidity, the price chart will not tell you." }
        ]
      },
      {
        h2: "What sniper detection cannot tell you",
        blocks: [
          { p: "It cannot tell you intent. A sniper bot is not evidence of a scam; most launchpads would say snipers are a normal part of price discovery, and some teams snipe their own launch precisely to stop strangers doing it first. The check tells you who is early and whether they are still there." },
          { p: "It also cannot see the trades that were never sent. A bundle that failed, a sniper that was outbid, an order cancelled before landing — none of that is on chain. Nor can it see a wallet that bought through a fresh intermediary on every trade, which is what a patient operator does." },
          { p: "Finally, it cannot price the risk for you. The output is a list of wallets, the size of their remaining bags and the price at which they were acquired. Turning that into a position size is a separate decision, and the free tools on this site will help you make it — but they will not make it for you." },
          { warn: "Not every early buy is a bot, and not every bot is a threat. The error that costs money in both directions is treating a launch-slot buy as proof of a rug, or treating a quiet first minute as proof of a clean launch." }
        ]
      }
    ],
    howto: {
      name: "How to check a Solana launch for sniper bots in five minutes",
      description: "Read the first slots, the fees, the funders and the sells, then decide whether the supply above you is leaving or staying.",
      totalTime: "PT5M",
      steps: [
        { name: "Open the token's earliest transactions", text: "Sort by slot, not by time, and find the slot in which the pool's first trade landed. Note every buy that shares it." },
        { name: "Count the launch-slot wallets", text: "Write down how many there were, what each bought, and what share of supply they took together. Ten wallets holding 6% is a different fact from ten holding 40%." },
        { name: "Read the fees on those trades", text: "Compare the priority fee and any Jito tip with a normal trade on the same day. A fee ten times the median is software that paid to win a race." },
        { name: "Trace each wallet's first funding", text: "Use the funding trace or a block explorer to see who paid the first fee. Shared funders turn a crowd into one operator." },
        { name: "Check what they still hold", text: "Compare the bought amount with the current balance. Supply that was sold is a cost already paid; supply still held is a seller waiting." },
        { name: "Set the entry rule before you buy", text: "Write the maximum insider share you will accept, the wallet list you will re-check, and the size that survives all of it being sold at once." }
      ]
    },
    toolsHead: "Read the launch slot for free",
    toolsIntro: "Four AutoCat views answer the sniper question from public data, with no wallet and no sign-up.",
    tools: [
      ["Bundle X-ray", "Groups the first buyers by shared slot and shared funder, then prints the group's remaining holding.", "/#bubblePanel"],
      ["Funding trace", "Walks each wallet's first fee payer back to the address that created it.", "/#scanPanel"],
      ["Whale and cluster map", "Draws the relationships between the top wallets so a ring is visible at a glance.", "/#whale-cluster"],
      ["RugCheck flags", "Mint and freeze authority, LP status and holder concentration, beside the launch data.", "/#scanPanel"]
    ],
    faq: [
      ["Is sniping on Solana illegal or against the rules?", "No. Buying a token as soon as liquidity exists is ordinary trading, and launchpads generally allow it. What is against some platforms' rules is using their private APIs or infrastructure to get the mint address early, and that is between the bot operator and the launchpad. From your side the question is not legality but exposure: how much supply sits with software that bought at a fraction of your price."],
      ["How do I tell a sniper from a normal early buyer?", "Three things together: the slot, the fee and the wallet's history. A normal early buyer is in a later slot, pays an ordinary priority fee, and has a wallet with a past — other tokens, other trades, a balance that predates the launch. A sniper is in the launch slot, overpays to be there, and has a wallet whose entire history is this one trade."],
      ["Does a sniper bot mean the token will rug?", "No. Most snipers are independent operators who never touch the mint and simply sell into the first wave. The rug risk lives in the mint: freeze authority, mint authority, a transfer hook or a permanent delegate on Token-2022, and in who holds enough supply to drain the pool. Snipers tell you about the launch; the mint tells you about the token."],
      ["What is a Jito bundle and why does it matter here?", "A Jito bundle is a group of transactions executed atomically and in order by Jito's block engine, with a tip paid to a Jito tip account. For a sniper it means landing before the public queue. For you it means a launch-slot trade may show no dramatic priority fee, only a tip transfer in the same transaction — so check both the fee line and the transfers before you conclude a trade was ordinary."]
    ],
    seeAlso: ["how-to-spot-solana-bundler", "check-solana-wallet-sybil-cluster", "solana-jito-mev-protection-guide"]
  },

  /* ---------------- 07 — pump.fun graduation ---------------- */
  {
    slug: "pumpfun-graduation-migration-guide",
    key: "pump.fun graduation",
    short: ["pump.fun graduation", "What the curve does when it fills, and after"],
    title: "pump.fun Graduation & Migration Checks (2026)",
    desc: "What pump.fun graduation really changes — where the bonding curve stands, who holds into migration, where the liquidity goes and what day one on a real pool looks like. Free reads.",
    keywords: "pumpfun graduation, pump fun migration, pumpfun bonding curve, pumpfun graduated token, pumpswap migration, pumpfun market cap graduated",
    eyebrow: "Guide 07 · Launch mechanics",
    h1: "pump.fun graduation: what actually happens at migration",
    lede: "Graduation is the moment a pump.fun token stops being a bonding curve and becomes a real pool, and it is the most mis-described event in the memecoin calendar. The curve filling does not make a token good, and it does not end the supply problem — it moves it. Here is what changes, in what order, and which numbers to check before and after.",
    badges: ["4 checks", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, check whether the curve is actually full",
      lines: [
        "<b>Graduation</b> is automatic: the bonding curve sells its allocation, the raised SOL seeds a pool, and trading moves to that pool with the remaining supply and the SOL as liquidity.",
        "<b>The percentage on the token page is the curve's progress</b>, not its quality. 97% is not a better token than 60%; it is a token closer to a different set of rules.",
        "<b>Migration changes the exit, not the supply.</b> The holders who were there before are the holders who arrive after, and their cost basis is far below the migrated price.",
        "<b>The dangerous hour is the one after migration</b>, when the new pool is thin enough to move and everyone who bought on the curve is finally able to sell into it."
      ]
    },
    sections: [
      {
        h2: "What graduation means on pump.fun",
        blocks: [
          { p: "A pump.fun token starts with no pool. It has a bonding curve: a program that sells tokens at a price that rises as supply is bought, and buys them back at a price that falls as supply is sold. There is no counterparty and no liquidity provider; the curve is the market." },
          { p: "As pump.fun has long documented, the design sells a fixed share of the supply on the curve and holds the rest for the migration. When the curve's remaining inventory is exhausted — the progress bar reaches 100% — the program stops selling, takes the SOL it collected, and seeds a real liquidity pool with the reserved supply and that SOL. From that moment the token trades against a pool, not against a program." },
          { p: "Both moving parts have changed during pump.fun's life: the amount of SOL that completes the curve has been adjusted more than once, and the destination pool has moved from an external AMM to pump.fun's own exchange. So the honest instruction is: read the threshold and the destination off the token's own page, not off a guide written months ago." },
          { note: "The word graduation implies a promotion. On chain it is a change of venue. The token has the same mint, the same authorities, the same holders and the same supply — only the mechanism that prices it is different." }
        ]
      },
      {
        h2: "Check 1 — where the curve really is",
        blocks: [
          { p: "The progress percentage on a launchpad page is a convenience. The numbers behind it are public, and they are the ones worth reading: how much of the curve allocation has been sold, how much SOL is in the curve's reserves, and what market capitalisation that implies at the current price." },
          { p: "Why it matters: a token at 96% has a very different risk profile from one at 40%, and not because it is better. At 96%, the buyers who matter are the ones deciding whether to hold through migration. At 40%, the interesting question is whether anyone will still be there when the curve gets close." },
          { table: {
            head: ["Curve progress", "What is actually happening", "The question to ask"],
            rows: [
              ["Under 40%", "Price discovery is thin and reversible", "Is there a reason for volume to arrive, or is this a launch that already failed?"],
              ["40–85%", "The middle, where most launches live and most die", "Is the buying concentrated in wallets that bought below 20%?"],
              ["85–99%", "A migration trade is forming", "Who is holding the 30% bought earlier, and will they sell into the new pool?"],
              ["100%, migrated", "A real pool with real liquidity and real sellers", "What does the pool absorb, and what is the insider share?" ]
            ]
          } },
          { fine: "A curve can sit at 99% for hours. That is not a bug: the last few percent is where buyers stop paying up, and it is the most common place for a launch to stall permanently." }
        ]
      },
      {
        h2: "Check 2 — who is holding into the migration",
        blocks: [
          { p: "This is the check that decides whether a graduated token is tradeable. Everyone who bought on the curve has a cost basis between the first curve price and the last one. At migration the price is whatever the pool says, and the cheapest holders are deciding whether to realise." },
          { p: "Read the holder list before migration and sort it by acquisition price, not by size. A wallet with 4% bought at 10% of the final price is a seller at the first sign of weakness; a wallet with 1% bought at 90% is a bagholder who will hold through the migration because selling is a loss." },
          { ul: [
            "<b>Insider share at migration.</b> If early wallets still hold a large combined share, the migrated pool is being asked to absorb a supply overhang it was not sized for.",
            "<b>Number of holders.</b> A graduation with a few hundred holders is a different market from one with a few thousand — the first has a handful of exit decisions, the second has a crowd.",
            "<b>Wallets that never sold on the curve.</b> They bought early and held through the whole rise. Some are believers; most are waiting for the pool."
          ] },
          { p: "A useful cross-check is the buy-side depth on the curve in the final hour: if the last 10% of the curve was bought by 30 new wallets, the post-migration holder base is broader than the first hour suggested. If it was bought by three, the migration is a private exit." }
        ]
      },
      {
        h2: "Check 3 — what happens to the liquidity at migration",
        blocks: [
          { p: "At migration the raised SOL and the reserved supply become a pool. The important questions are whether the pool's liquidity is actually locked or burned, whether the LP tokens exist as a supply you can inspect, and whether the mint that controls those LP tokens still has an authority that can print more." },
          { p: "On most launchpad migrations the LP is burned by design, which is the strongest version of the guarantee: the pool cannot be withdrawn by anyone, including the team. But burned LP is not the same as safe token. It means the liquidity stays; it does not mean the supply is distributed, the mint is revoked or the top holder is not the deployer." },
          { ul: [
            "<b>Burn by design</b> — the launchpad sends the LP tokens to an incinerator address. Verify the LP mint's supply against the burned balance rather than trusting a badge.",
            "<b>Locked</b> — the LP sits in a lock program with an unlock date. Useful, but the date is the whole story; check it.",
            "<b>Neither</b> — the LP is held by a wallet. That wallet can remove the pool at any moment, and no amount of chart reading changes it."
          ] },
          { p: "The <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">LP burn versus lock guide</a> walks through the on-chain check step by step. For a graduated pump.fun token the short version is: find the pool address, read the LP mint's supply, and see where the supply is." }
        ]
      },
      {
        h2: "Check 4 — the first day on the real pool",
        blocks: [
          { p: "The hour after migration is the thinnest the token's real market will ever be. The pool is large enough to look legitimate and small enough that a single insider selling 3% moves the price by double digits. Two things happen at once: curve buyers finally have an exit that is not the curve, and the price discovery that was mechanical becomes competitive." },
          { p: "What to watch in that window:" },
          { ol: [
            "<b>Pool depth against the insider share.</b> If the early wallets hold 20% and the pool holds $60,000 of SOL, their exit is 20% of the pool — price impact, not a trickle.",
            "<b>The first big sell and how it is absorbed.</b> A pool that absorbs a 5% sell and holds the level is being bought. One that gaps 30% and does not recover was never supported.",
            "<b>Volume that is not wash trading.</b> Migrated tokens attract volume bots to look alive. Unique traders and the ratio of buys to sells tell you more than the volume number.",
            "<b>Whether the deployer wallet is still holding.</b> If the deployer sold into the migration, that is the clearest statement anyone will make about the token."
          ] },
          { p: "AutoCat's <a href=\"/#whale-cluster\">cluster map</a> and sell-impact simulator are built for this exact hour: enter the size you are considering and see what the pool would pay you if you were wrong at the same moment you are buying." }
        ]
      },
      {
        h2: "Trading a graduation without pretending to know the future",
        blocks: [
          { p: "There are two honest ways to trade a graduation, and both are about mechanics rather than prophecy." },
          { ul: [
            "<b>Buy the curve, sell the migration.</b> Enter while the curve is still mechanical, accept that the price is set by a program, and exit into the pool's first liquidity. The risk is that the curve stalls at 96% forever and your entry has no exit.",
            "<b>Wait for the pool, buy the first pullback.</b> Skip the migration candle, let the curve buyers sell, and enter after the pool has shown it can absorb a real sell. The risk is that there is no pullback and you watch."
          ] },
          { p: "What is not honest is expecting the migration to create value. Nothing is created at migration: the same tokens, the same holders and the same SOL exist before and after, arranged differently. The pool makes the token tradeable by strangers. Whether that is good depends entirely on whether the strangers are buying or the insiders are selling." },
          { warn: "A graduated token is not a vetted token. Launchpads graduate tokens automatically; the program does not check the mint's authorities, the deployer's history or the holder distribution. Those checks are yours, and they take about five minutes on free public data." }
        ]
      }
    ],
    howto: {
      name: "How to check a pump.fun token before and after graduation",
      description: "Read the curve, the holder cost basis, the migrated pool and the first hour of real trading, in that order.",
      totalTime: "PT6M",
      steps: [
        { name: "Read the curve's real reserves", text: "Open the token page and note the sold share of the curve allocation, the SOL in the curve and the implied market cap — not just the progress percentage." },
        { name: "List the holders and their cost basis", text: "Sort the top holders by when they bought rather than by size. Early buyers are the sellers the migrated pool has to absorb." },
        { name: "Find the pool and its LP", text: "After migration, identify the pool address, read the LP mint's supply and confirm whether that supply is burned, locked, or sitting in a wallet." },
        { name: "Price the insider exit", text: "Enter the insider share as a sell size in the sell-impact simulator and see what it costs the pool. If it is a third of the depth, that is the ceiling on the chart." },
        { name: "Watch the first hour of pool trading", text: "Look for the first 5% sell and how the price recovers, whether the deployer is still holding, and whether volume comes from many wallets or a few." },
        { name: "Write the invalidation before entry", text: "Decide the price at which the thesis is wrong and the size that survives the insider share being sold in one go. Then buy only inside those numbers." }
      ]
    },
    toolsHead: "Check the curve, the pool and the exit for free",
    toolsIntro: "Migration changes the venue, so the checks change with it. These four views cover both sides of the event.",
    tools: [
      ["Sell-impact simulator", "Prices the insider exit against the new pool before you buy into it.", "/#whale-cluster"],
      ["Depth ladder", "Shows how much each 1% of price movement can absorb on the migrated pool.", "/#whale-cluster"],
      ["Bundle X-ray", "Groups the curve buyers by funder and slot, so the early block is visible as one hand or many.", "/#bubblePanel"],
      ["RugCheck flags", "Mint and freeze authority, LP status and top-holder concentration on the same screen.", "/#scanPanel"]
    ],
    faq: [
      ["What market cap does a pump.fun token graduate at?", "The completion threshold is set by pump.fun and has been changed more than once, so read it off the token page rather than from a guide. What is stable is the design: a fixed share of supply sells on the curve, the rest plus the raised SOL seeds the migrated pool, and the completion market cap is simply the curve's final price multiplied by supply. Anyone quoting an exact number without a date is quoting history."],
      ["Is a graduated token safer than one still on the curve?", "No. Graduation is automatic and says nothing about the mint, the deployer or the holders. What graduation does change is liquidity: a real pool with burned LP cannot be withdrawn by the team, which removes one specific rug mechanism. The others — mint authority, freeze authority, a permanent delegate, an insider overhang — survive migration untouched."],
      ["What happens to my tokens when the curve fills?", "Nothing. The mint and your balance are the same before and after; only the market you can sell into changes. Your wallet does not need to migrate anything, and anyone asking you to claim or migrate tokens by signing a transaction is not part of pump.fun's mechanics. The one thing that can change is the price you can get, because the pool's depth is different from the curve's."],
      ["Why does the price drop right after graduation?", "Because the people who bought cheapest finally have a pool deep enough to sell into, and the pool is at its thinnest. Curve buyers who sat through the last 40% of the rise take profit, the price impact of their sells is large relative to the new pool, and the chart prints a candle that looks like a rug and is usually just an exit. Whether it recovers depends on whether new buyers arrive to absorb it."]
    ],
    seeAlso: ["solana-lp-burn-vs-lock-check", "how-to-spot-solana-bundler", "calculate-amm-slippage-before-selling"]
  },

  /* ---------------- 08 — Jito and MEV ---------------- */
  {
    slug: "solana-jito-mev-protection-guide",
    key: "MEV protection",
    short: ["Jito, tips and MEV", "What a bundle protects, and what it does not"],
    title: "Jito Bundles & MEV: Protecting a Solana Trade (2026)",
    desc: "How sandwiching works on Solana, what a priority fee buys versus a Jito tip, how to route a trade through a bundle, and the slippage setting that gives you away. Free checks.",
    keywords: "solana mev protection, jito bundle, jito tip, solana sandwich attack, solana priority fee, solana mev sandwich, jito mev protection",
    eyebrow: "Guide 08 · Execution safety",
    h1: "Jito bundles and MEV: protecting a Solana trade",
    lede: "Solana has no public mempool in the Ethereum sense, and people repeat that as if it means there is no MEV. There is: transactions are forwarded to leaders and to block engines before they land, and the same information that makes a trade fast makes it visible to someone who can profit from being in front of it. This guide is what actually protects a trade, what only looks like protection, and which setting hands your exit to a stranger.",
    badges: ["3 mechanisms", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only change one thing, change how you set slippage",
      lines: [
        "<b>A sandwich</b> is a buy in front of your order and a sell behind it. The attacker's profit is bounded by your slippage tolerance: they can push the price up to exactly your limit.",
        "<b>A priority fee</b> buys compute priority in the leader's queue. It does not hide your transaction from anyone.",
        "<b>A Jito tip</b> buys inclusion in an atomic bundle executed by a block engine, which is private until it lands and cannot be partially front-run inside the bundle.",
        "<b>The dangerous habit</b> is setting slippage to 10–20% because a swap failed once. That number is not a fix; it is the size of the door."
      ]
    },
    sections: [
      {
        h2: "What a sandwich looks like on Solana",
        blocks: [
          { p: "A sandwich needs three things: a victim order large enough to move the price, an attacker who knows about it before it lands, and a victim who will accept the worse price. Remove any one and the attack is not worth running." },
          { p: "On Solana the middle condition is the interesting one. A swap is signed by your wallet and sent to an RPC, which forwards it to the current leader and, commonly, to a block engine. Anyone who sees it while it is still pending can submit a buy with a higher priority fee or a bigger tip, land before you, and sell immediately after your trade has pushed the price up." },
          { p: "You will not see the attack in your wallet history as an attack. You will see a fill at a worse average price than the quote you were shown, a token balance smaller than expected, and, if your slippage was tight, a failed transaction that cost a fee and did nothing else." },
          { note: "Small trades are not worth sandwiching. The economics only work when your order is large relative to the pool: a few thousand dollars into a thin memecoin pool is a target, a hundred dollars is not. The defence that costs nothing is size." }
        ]
      },
      {
        h2: "Priority fee, Jito tip, and what each one actually buys",
        blocks: [
          { p: "These two numbers are conflated constantly, and they do different jobs." },
          { table: {
            head: ["Mechanism", "What it buys", "What it does not do"],
            rows: [
              ["Priority fee (compute unit price)", "Position in the leader's processing queue relative to other transactions with lower fees", "Hide your transaction, or keep it out of a searcher's view"],
              ["Jito tip", "Inclusion in a bundle that a block engine executes atomically, in order, at the top of a block", "Guarantee inclusion; bundles that lose the auction do not land"],
              ["Higher slippage", "Your swap fills even when the price moved", "Protect you from the reason the price moved"],
              ["Private RPC or protected route", "Fewer eyes on the pending transaction", "Stop an attacker who is watching the pool itself"]
            ]
          } },
          { p: "A priority fee is priced per compute unit: compute units multiplied by micro-lamports per unit, and you set a cap on both. Paying a large priority fee makes your transaction land sooner in a busy slot, which is exactly what a sniper wants and almost never what a seller needs." },
          { p: "A Jito tip is a transfer to one of Jito's tip accounts inside the bundle. It is not a network fee: it goes to the block engine's validator and searcher ecosystem as payment for ordering. Bundles are limited to a handful of transactions, execute in order, and revert as a unit if any part fails." }
        ]
      },
      {
        h2: "How a bundle protects a trade",
        blocks: [
          { p: "The protection is atomicity and ordering, not secrecy in a vault. When your swap is in a bundle, the block engine executes the bundle's transactions in sequence with nothing inserted between them. A searcher cannot slip a buy in front of your swap and a sell behind it, because the bundle's slots are already allocated." },
          { p: "What this does not stop: someone trading the same pool a slot earlier based on public information, or the pool's own price moving because of ordinary flow. And it does not stop a bad fill. If the pool has already moved before your bundle is built, the bundle will faithfully execute at the worse price — or revert, if your slippage limit refuses it." },
          { ul: [
            "<b>Use it when the trade is large relative to the pool.</b> That is the case where a sandwich has economics.",
            "<b>Keep the tip proportionate.</b> A tip is a cost like any other. On a $200 trade, a tip larger than the expected impact is pure loss.",
            "<b>Set slippage from the pool's depth</b>, not from the last failure. The impact estimate in the <a href=\"/guides/calculate-amm-slippage-before-selling.html\">slippage guide</a> gives you the number the tolerance should cover."
          ] },
          { p: "AutoCat does not place orders and has no wallet, so it cannot route anything for you. What it can do is price the decision: the <a href=\"/#scanPanel\">net-ROI calculator</a> nets out entry fee, exit fee, priority fee and impact, so you can see whether the protection you are buying costs more than the exposure it removes." }
        ]
      },
      {
        h2: "The slippage setting that gives you away",
        blocks: [
          { p: "This is the part most people get wrong, and it is not subtle. Your slippage tolerance is a public promise: it says the price you are willing to accept. An attacker who can see your pending swap knows exactly how far they can push the pool before your transaction reverts, and that distance is their profit." },
          { p: "Setting 15% because a token once failed at 2% is the equivalent of leaving the door open because the lock was stiff. The correct response to a failed swap is smaller size, a deeper pool, or a route with better depth — not a wider door." },
          { table: {
            head: ["Slippage set", "What it tells an attacker", "When it is defensible"],
            rows: [
              ["0.5–1%", "Very little room", "Deep pools, small trades, calm markets"],
              ["2–3%", "Moderate room", "Thin memecoin pools, sized against the impact estimate"],
              ["5%", "A comfortable sandwich", "Only when the trade is small relative to the pool and you accept the cost"],
              ["10%+", "Take what you want", "Never as a habit; the expected loss exceeds the fee you are avoiding"]
            ]
          } },
          { fine: "Fee and slippage are different numbers and both are capped in the wallet. Raising the priority fee does not make a swap fill at a worse price; raising slippage does. When a swap reverts, check which limit was hit before changing either." }
        ]
      },
      {
        h2: "A protected trade, in order",
        blocks: [
          { p: "The sequence below is written for someone trading a memecoin with a pool in the low hundreds of thousands. Adjust the numbers, keep the order." },
          { ol: [
            "<b>Estimate impact first.</b> Size ÷ (size + liquidity ÷ 2). If that is above the rule you set, reduce size before doing anything else.",
            "<b>Check the mint.</b> Freeze authority, mint authority, Token-2022 extensions. A protected execution of a token that can be frozen is still a total loss.",
            "<b>Set slippage to the impact plus a small margin.</b> Not to your hope. If the swap fails at that number, the pool moved more than your own trade explains, and that is information.",
            "<b>Route through a bundle if the size justifies it.</b> Keep the tip small and explicit; it is a cost line, not a bet.",
            "<b>Send one trade, not five.</b> Each attempt is another public statement about your order and another fee.",
            "<b>Record the fill against the quote.</b> The gap between them is what execution actually cost you, and it is the number to improve next time."
          ] },
          { p: "The point of the routine is to convert an invisible risk into a line item. Once the cost of execution is a number, the decision about whether a trade is worth taking stops being a feeling." }
        ]
      },
      {
        h2: "What MEV protection cannot do",
        blocks: [
          { p: "It cannot make a thin pool deep. If your exit is 10% of the liquidity, the price impact is yours whether or not anyone sandwiches you, and no bundle changes that arithmetic." },
          { p: "It cannot protect a token whose mint can freeze your account or whose pool can be withdrawn. Those are contract and liquidity risks, and they are checked before execution, on chain, not routed around." },
          { p: "And it cannot make a losing trade a winner. The best it does is remove a cost that other people were quietly taking from you — which, over a hundred trades, is the difference between a strategy and a donation." },
          { warn: "Some wallets advertise MEV protection that is really just a private RPC endpoint plus a higher fee. Ask what it does with the transaction: hidden until it lands is protection, a queue position is speed, and the two are sold with the same words." }
        ]
      }
    ],
    howto: {
      name: "How to protect a Solana swap from a sandwich",
      description: "Price the impact, set the slippage from the pool's depth, and use a bundle only when the size makes a sandwich worth running.",
      totalTime: "PT4M",
      steps: [
        { name: "Measure the pool's depth", text: "Read the deepest pool's liquidity in dollars and halve it for the quote side, which is what your sell trades against." },
        { name: "Price your own impact", text: "Impact ≈ size ÷ (size + liquidity ÷ 2). If the result is above your rule, the trade is too big for this pool." },
        { name: "Set slippage from that number", text: "Use the impact plus a small margin, and treat a failure at that limit as information about the pool rather than a reason to widen it." },
        { name: "Check the mint before routing", text: "Freeze and mint authority, Token-2022 extensions and LP status. Protection from MEV is worthless on a token that can be frozen." },
        { name: "Route through a bundle when size justifies it", text: "Use a Jito bundle with an explicit tip for trades that are large relative to the pool, and skip it for small ones where the tip exceeds the risk." },
        { name: "Compare the fill with the quote", text: "Record the difference, including fees and tips, as the real execution cost. It is the number you can actually improve." }
      ]
    },
    toolsHead: "Price the execution before you send it",
    toolsIntro: "None of these place a trade. They price what a trade will cost so the protection can be judged against the exposure.",
    tools: [
      ["Sell-impact simulator", "Shows the average price and dollar cost of your exit against the current pool.", "/#whale-cluster"],
      ["Net-ROI calculator", "Adds entry fee, exit fee and priority fee to the trade so the break-even is the real one.", "/#scanPanel"],
      ["Pre-trade gate", "Eight checks including the mint's authorities, run before any execution decision.", "/#scanPanel"],
      ["Slippage and fees", "The estimate that should set your tolerance, with the formula shown.", "/guides/calculate-amm-slippage-before-selling.html"]
    ],
    faq: [
      ["Is a priority fee the same as a Jito tip?", "No. A priority fee is part of the Solana fee, priced per compute unit, and it buys your transaction a better place in the leader's processing queue. A Jito tip is a separate SOL transfer to a Jito tip account inside a bundle, and it buys inclusion in an atomically executed, ordered group of transactions. A tip can land your trade without a large priority fee, and a large priority fee can land a trade with no bundle at all."],
      ["Can my Solana swap really be sandwiched?", "Yes, though not the way Ethereum's public mempool makes it easy. A swap is visible to some parties before it lands, and an attacker who sees a large order can buy in front of it and sell after, keeping the difference up to your slippage tolerance. The attack is only worth running when your order is large relative to the pool, which is why position size is the cheapest protection there is."],
      ["What slippage should I set on a memecoin?", "Set it from the pool's depth, not from a fear of failure. Estimate the impact of your size against the quote side of the pool, add a small margin, and use that as the limit. On a pool with a few hundred thousand dollars of liquidity a 1–3% limit is common for a small trade; if your own trade needs 10%, the pool is too thin for that size and the right answer is a smaller trade."],
      ["Does a Jito bundle guarantee my transaction lands?", "No. Bundles compete in an auction each slot and only the winners are executed, so a bundle can miss entirely and cost you nothing. What the bundle guarantees, when it does land, is atomicity: its transactions run in order with nothing inserted between them, which is what removes a sandwich from inside your trade. A failed bundle is a non-event on chain, not a reverted transaction with a fee."]
    ],
    seeAlso: ["calculate-amm-slippage-before-selling", "solana-sniper-bot-detection", "how-to-spot-solana-bundler"]
  },

  /* ---------------- 09 — LP burn vs lock ---------------- */
  {
    slug: "solana-lp-burn-vs-lock-check",
    key: "LP burn vs lock",
    short: ["LP burned or locked", "The difference, and how to verify it on chain"],
    title: "LP Burned or Locked? Check Solana Liquidity Free",
    desc: "How to verify a Solana pool's LP on chain — burned supply versus a lock with an expiry, the mint authorities a badge never shows, and what neither check can prove. Free, no wallet.",
    keywords: "solana lp burned, solana lp locked, check lp lock solana, lp burn address solana, raydium lp lock check, solana liquidity check rug",
    eyebrow: "Guide 09 · Liquidity checks",
    h1: "LP burned or locked? How to check a Solana pool",
    lede: "Every rug report says one of two things about liquidity: the LP was burned, or the LP is locked. They are not the same promise, and neither one is a guarantee about the token. This guide is the difference in plain terms, the five-minute on-chain check that does not depend on a badge, and the specific traps that survive both words.",
    badges: ["4 checks", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, check who can still mint LP",
      lines: [
        "<b>LP tokens</b> are the shares of a pool. Whoever holds them can withdraw the pool's liquidity, in proportion to their share.",
        "<b>Burned</b> means the shares were sent to an address nobody controls. That is permanent and verifiable by reading supply.",
        "<b>Locked</b> means the shares are held by a program that releases them at a date. It is a contract with an expiry, not a burn.",
        "<b>The trap</b> is a live LP mint authority: burned supply plus a wallet that can mint new LP is a pool that can still be drained."
      ]
    },
    sections: [
      {
        h2: "LP tokens in one paragraph",
        blocks: [
          { p: "An automated market maker pool is a pot of two assets that anyone can trade against. Ownership of that pot is represented by a token: the LP mint. If you deposited 10% of the pot's value, you hold 10% of the LP supply, and you can redeem it for 10% of the pool at any time." },
          { p: "So the LP mint is the key to the pool. Whoever holds a large share of it can remove that share of the liquidity, which is exactly what a liquidity pull is. The entire vocabulary of burned and locked is about answering one question: who holds the key, and can they use it?" },
          { p: "Neither answer protects the token itself. Liquidity is one attack; the mint's freeze authority, an insider overhang and a Token-2022 transfer hook are others, and they are on different pages of the report." }
        ]
      },
      {
        h2: "Burned: irreversible and easy to verify",
        blocks: [
          { p: "Burning LP means sending the LP tokens to an address whose private key does not exist, so the tokens can never move again. On Solana the canonical destination is the incinerator address, 1nc1nerator11111111111111111111111111111111, and several launchpads burn there as part of migration." },
          { p: "Verifying a burn is arithmetic, not trust. Read the LP mint's total supply, read the balance held by the incinerator, and compare. If 100% of the supply sits at the burn address, the pool cannot be withdrawn by anyone. If 87% sits there, then 13% is somewhere else and that somewhere is what matters." },
          { ul: [
            "<b>Burned by design</b> — the launchpad does it at migration. Best case, and easy to see: the LP supply was minted and burned in the same flow.",
            "<b>Burned by the team later</b> — a manual burn, sometimes a year after launch. Fine, but check what happened before the burn.",
            "<b>Partially burned</b> — a share burned and a share held. The held share is the real answer, and it is often the team's own position."
          ] },
          { p: "A burn is the strongest statement a team can make about liquidity because it removes their own ability to act. It is also the easiest to misrepresent, because a burn of a second, tiny pool proves nothing about the pool people actually trade in." }
        ]
      },
      {
        h2: "Locked: a promise with an expiry date",
        blocks: [
          { p: "Locking means sending the LP tokens to a program that holds them and releases them on a schedule. It is a real constraint while it lasts, and it is only as good as three things: the unlock date, whether the lock can be cancelled early, and who controls the program." },
          { p: "Solana has several lock venues and they are not equivalent. Some are immutable programs with a fixed release date; some are admin-controlled vaults where the same team can retrieve the tokens; some are a wallet with a public promise and no program at all. A badge that says LP LOCKED does not distinguish between them." },
          { table: {
            head: ["What the report says", "What to check", "Risk left"],
            rows: [
              ["LP burned 100%", "LP supply equals the incinerator balance", "Only mint authority and the token's own authorities"],
              ["LP locked, date shown", "Program address, unlock timestamp, whether an admin can release early", "Early release; the date itself"],
              ["LP locked, no date shown", "What the lock program is and who owns it", "Unknown — treat as unlocked"],
              ["LP held by a wallet", "That wallet's history and its relation to the deployer", "Full pull available at any moment"]
            ]
          } },
          { note: "A lock that expires in three days is a scheduled risk, not a safety feature. If the unlock is inside your holding period, plan for it the way you would plan for a token unlock: know the date, and know the depth the pool will have left." }
        ]
      },
      {
        h2: "The on-chain check, step by step",
        blocks: [
          { p: "This is doable with a block explorer and no tools, in about five minutes. AutoCat shows the same numbers with a badge already interpreted, which is convenient but not a substitute for the reading." },
          { ol: [
            "<b>Find the pool that actually trades.</b> Not the token page's first pool — the one with the volume. A token can have three pools and a burn in the smallest.",
            "<b>Open the pool account and find its LP mint.</b> On an AMM the LP mint is a field of the pool state; the explorer labels it as the LP token.",
            "<b>Read the LP mint's supply.</b> Then read the balance held by the incinerator, and the balance held by any lock program or wallet.",
            "<b>Read the LP mint's authorities.</b> If the mint authority is still set, new LP can be minted and the pool can be drained regardless of what was burned.",
            "<b>Check the pool's share of the token's liquidity.</b> A burned LP in a pool holding 4% of the token's liquidity is a technicality; the other 96% is somewhere else."
          ] },
          { fine: "Explorer tip: the LP mint's supply and the incinerator's balance should match to the lamport. A badge rounds to a percentage and can hide a 2% remainder in a wallet, which on a $200,000 pool is $4,000 of exit liquidity that is not locked." }
        ]
      },
      {
        h2: "The traps a badge will not show you",
        blocks: [
          { p: "These are the cases where a page says burned or locked and the pool can still be pulled, or the label means less than it appears to." },
          { ul: [
            "<b>A live LP mint authority.</b> Burned supply proves the current LP cannot move. A mint authority means new LP can be created and sold into the pool, or the pool's accounting can be manipulated. Both authorities should be revoked.",
            "<b>A freeze authority on the LP mint.</b> It cannot un-burn tokens, but it can freeze a locker's LP, turning a lock into a permanent lock — or freeze a holder's share of a vault. It is a control surface that a well-run launch removes.",
            "<b>Concentrated liquidity.</b> On a CLMM pool, liquidity is a set of positions, often held as NFTs inside a range. A burn figure computed from an LP mint can be meaningless there, because the positions are not one fungible token.",
            "<b>Multiple pools.</b> Burning the LP of the pool with $8,000 in it says nothing about the pool with $800,000. Check the pool with the volume.",
            "<b>A lock that the locker can cancel.</b> Read the lock program, not the badge. If an admin key can release the tokens, it is an escrow with a promise."
          ] },
          { p: "AutoCat's RugCheck panel shows LP status next to the mint authorities for exactly this reason: the two facts only mean something together. A burned LP with a revoked mint is a different object from a burned LP with a live mint." }
        ]
      },
      {
        h2: "What an LP check proves and what it does not",
        blocks: [
          { p: "It proves one narrow, useful thing: whether the liquidity you are trading against can be removed by someone. That removes a specific rug mechanism, and it is worth checking every time, because it is cheap." },
          { p: "It does not prove the token is safe. With the pool locked forever, the top holder can still sell 30% of the supply into it, the mint can still be inflated if the mint authority is live, the token can still be frozen if the freeze authority is live, and the price can still go to zero because nobody wants it." },
          { p: "And it does not prove intent. Plenty of honest launches never lock LP because they want to add and remove liquidity as the market grows; plenty of dishonest ones lock it and rug through the mint instead. The check tells you which tool the team kept, and you can judge from that." },
          { warn: "A pool with burned LP and a live mint authority is not a safe pool. It is a pool that has been made to look safe. Read both authorities, every time." }
        ]
      }
    ],
    howto: {
      name: "How to verify a Solana pool's LP in five minutes",
      description: "Find the pool with the volume, read the LP supply, its holders and its authorities, and decide what the label actually means.",
      totalTime: "PT5M",
      steps: [
        { name: "Pick the pool that trades", text: "Use the pool with the volume, not the first one listed. Note its address and its liquidity in dollars." },
        { name: "Read the LP mint's total supply", text: "Open the pool account, find the LP mint, and note the total supply to the lamport rather than a percentage." },
        { name: "See where the supply sits", text: "Check the incinerator balance, any lock program balance and any wallet balance. The three should add to the supply." },
        { name: "Read the LP mint's authorities", text: "Mint authority and freeze authority. A live mint authority means new LP can be created, whatever was burned." },
        { name: "Check the lock's terms if it is locked", text: "Read the unlock timestamp and whether an admin can release early. A date inside your holding period is a scheduled risk." },
        { name: "Check the pool's share of liquidity", text: "Confirm this pool holds most of the token's liquidity. A burned LP in a side pool is a technicality." }
      ]
    },
    toolsHead: "Read the pool, not the badge",
    toolsIntro: "AutoCat prints the LP status and the mint authorities together, then prices the exit against the depth that is actually there.",
    tools: [
      ["RugCheck flags", "LP burned or locked, mint and freeze authority, and holder concentration on one panel.", "/#scanPanel"],
      ["Depth ladder", "How much the pool can absorb at each 1% of price movement.", "/#whale-cluster"],
      ["Sell-impact simulator", "What your exit would get against the liquidity that exists now.", "/#whale-cluster"],
      ["Token-2022 authority check", "Transfer fee, permanent delegate and freeze extensions that survive a burned LP.", "/guides/token-2022-freeze-authority-risks.html"]
    ],
    faq: [
      ["Is a locked LP as good as a burned LP?", "Usually not, and always less certain. Burned means the tokens are gone and the pool cannot be withdrawn by anyone. Locked means someone else holds them under a program's rules, so the strength of the guarantee depends on the program: who can release it, whether the release can be brought forward, and what happens if the program is upgraded. A lock with an immutable end date from an audited program is close to a burn; a wallet with a public promise is not."],
      ["Where do I find the LP mint for a Solana pool?", "Open the pool's account on a block explorer. An AMM pool's state includes its LP mint address, and the explorer labels the LP token on the pool page. From there you can read the mint's total supply, the token accounts holding it and the mint's authorities. If you cannot find an LP mint at all, the pool may be a concentrated-liquidity pool holding positions as NFTs, which needs a different check."],
      ["Can a team rug a token with burned LP?", "Yes, through the mint rather than the pool. If the mint authority is live they can create supply and sell it into the burned-LP pool; if the freeze authority is live on a Token-2022 token they can freeze holders; if one wallet holds 25% of supply it can sell that into the pool whenever it wants. Burning LP removes one of several ways to take the liquidity, and it is the cheapest one to check, not the only one that matters."],
      ["What percentage of LP is safe to consider locked?", "Read the number rather than rounding it. If 97% of the LP supply is at the incinerator and 3% is in a wallet, then 3% of the pool can be withdrawn at any time, which on a $200,000 pool is $6,000 of exit liquidity that is not locked. A pool is only fully locked or fully burned at 100%; anything less is a partial guarantee, and the remainder should be traced to a wallet you can identify."]
    ],
    seeAlso: ["token-2022-freeze-authority-risks", "pumpfun-graduation-migration-guide", "calculate-amm-slippage-before-selling"]
  },

  /* ---------------- 10 — sybil clusters ---------------- */
  {
    slug: "check-solana-wallet-sybil-cluster",
    key: "Sybil clusters",
    short: ["Find a sybil cluster", "One operator behind many wallets, traced for free"],
    title: "Solana Sybil Clusters, Traced: Free Wallet Map",
    desc: "How to find a Solana sybil cluster behind a token — shared funding trees, identical gas behaviour, wash trading between siblings and the timing that gives them away. Free read.",
    keywords: "solana sybil cluster, solana wash trading check, solana wallet cluster, solana fake volume, solana multiple wallets one person, solana wallet funding trace",
    eyebrow: "Guide 10 · Wallet forensics",
    h1: "How to find a Solana sybil cluster",
    lede: "A sybil cluster is one person wearing many wallets. It is how a launch fakes a holder base, how a trader fakes volume, and how a team holds a supply it says it does not hold. The give-away is never one wallet — it is the pattern between them. This guide is the four patterns that survive casual camouflage, and how much weight each one deserves.",
    badges: ["4 signals", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, check who funded the first fee",
      lines: [
        "<b>A sybil cluster</b> is many wallets controlled by one operator, used to look like many independent participants.",
        "<b>Funding is the weakest link.</b> Every wallet needs SOL for rent and fees, and the SOL has to come from somewhere.",
        "<b>Wash trading</b> between siblings inflates volume and maker counts, which is why volume alone is a bad signal of interest.",
        "<b>What it changes</b>: the real float is smaller than the holder list says, and the number of sellers who can exit at once is one."
      ]
    },
    sections: [
      {
        h2: "What a sybil cluster is on Solana",
        blocks: [
          { p: "Sybil means many identities, one actor. On Solana an identity is a keypair, and keypairs are free: a script can create a hundred wallets in a second. What is not free is funding them, because each one needs SOL for the token account rent and for transaction fees." },
          { p: "That cost is what makes the cluster findable. Creating wallets is trivial; making them look independent is expensive and tedious, and most operators do not bother beyond the first layer of obfuscation." },
          { p: "Clusters are used for four things, and the seriousness differs:" },
          { ul: [
            "<b>Fake holder distribution</b> — the same supply split across forty wallets so no single holder looks large. This is the one that changes your risk.",
            "<b>Wash trading</b> — siblings trading with each other to print volume and maker counts, so the token looks alive.",
            "<b>Airdrop and points farming</b> — many wallets farming a campaign. Mostly a cost to the project, not to you.",
            "<b>Raid parties and social coordination</b> — many accounts, mainly off chain. Little to do with the token's on-chain risk."
          ] },
          { note: "The useful question is not “is there a cluster?” — on a memecoin there usually is one somewhere. It is “does the cluster own the supply I am buying into?”" }
        ]
      },
      {
        h2: "Signal 1 — the funding tree",
        blocks: [
          { p: "Every Solana wallet's first transaction has a fee payer, and that wallet needed SOL before it could do anything. Follow the first incoming transfer and you find the parent. Follow the parent and you find the operator, or the exchange withdrawal that funded it." },
          { p: "A cluster looks like a tree: one root wallet, ten children funded in a batch minutes apart, and often a second layer of grandchildren created later to buy the token. The children rarely trade the same token from the same day; the grandchildren often do." },
          { table: {
            head: ["Funding shape", "What it suggests", "How much it matters"],
            rows: [
              ["Ten wallets funded from one address within an hour", "One operator, deliberate setup", "High"],
              ["Wallets funded from one exchange withdrawal address", "Could be one person or one exchange's hot wallet", "Low — check the amount and timing"],
              ["Each wallet funded from a different source, days apart", "Either organic or a careful operator", "Unknown — look at behaviour"],
              ["Wallets funded by each other in a chain", "Layering to hide a common origin", "High"],
              ["Rent paid by a third-party program", "A launch tool or airdrop service", "Medium — the tool is the operator"]
            ]
          } },
          { fine: "Exchange hot wallets fund thousands of unrelated users, so one shared exchange funder proves nothing. What to look at instead is the amount: forty wallets each receiving exactly the same round number within the same minute is not a crowd withdrawing from an exchange." }
        ]
      },
      {
        h2: "Signal 2 — identical gas behaviour",
        blocks: [
          { p: "Humans and independent bots differ in how they pay. A cluster usually shares one configuration: the same priority fee in micro-lamports, the same compute unit limit, the same tip, the same slippage, the same swap route. Read the fee lines on a dozen of the suspected wallets' transactions and compare them." },
          { p: "This is strong evidence because it is invisible to the operator: nobody thinks about their compute unit limit as a fingerprint, and changing it per wallet is tedious. Wallets that all pay 12,000 micro-lamports per unit with a 200,000 unit limit and a 0.5% slippage are running the same script with the same settings." },
          { ul: [
            "<b>Identical priority fees</b> across wallets at different times, especially odd numbers that no wallet UI would pick.",
            "<b>Identical Jito tips</b>, down to the lamport, which also suggests the same bundle infrastructure.",
            "<b>Identical slippage</b> — a cluster set to 1% will fail and retry together on the same candle.",
            "<b>Identical failed transactions</b> — the same reverted swaps at the same moment is a script hitting a limit, not a coincidence."
          ] },
          { p: "AutoCat's bundle X-ray prints the fee and slot for each early wallet side by side, which makes this comparison a matter of reading one column instead of opening thirty transactions." }
        ]
      },
      {
        h2: "Signal 3 — trading with yourself",
        blocks: [
          { p: "Wash trading on Solana is straightforward: wallet A buys, wallet B sells, the pool takes a fee each way, and the volume counter goes up. The token's price barely moves because the same size goes both ways, and the maker count rises because each wallet looks like an independent trader." },
          { p: "The tell is in the flows. Siblings tend to trade in matched sizes minutes apart, buy and sell the same amount repeatedly, and never hold a position for long. If a token's volume is large but the net position of the top wallets never changes, the volume is being manufactured." },
          { ol: [
            "<b>Compare volume with unique traders.</b> A million dollars of volume from forty wallets is a loop; from four thousand wallets it is a market.",
            "<b>Look at the buys and sells ratio per wallet.</b> A wallet with 40 buys and 40 sells of near-identical size is a wash trader, not a trader.",
            "<b>Check whether the same wallets appear on both sides of a trade.</b> On an AMM you cannot trade with a specific counterparty, but you can trade with a pool immediately after a sibling, which has the same effect on the chart."
          ] },
          { note: "Wash trading is not always sinister. Volume bots are sold openly as marketing, and a launch team using them is telling you the demand is manufactured. That is worth knowing before you read the volume chart as interest." }
        ]
      },
      {
        h2: "Signal 4 — timing fingerprints",
        blocks: [
          { p: "Wallets controlled by one script act at the same instant, because the script sends all the transactions together. In a transaction list sorted by slot, a cluster's trades sit in the same two or three slots, often with sequential signatures." },
          { p: "The timestamps are the second layer: a human buying in five wallets does it over minutes, on a phone, at different prices. A script does it in one slot, at one price. When forty wallets all bought inside 1.2 seconds, you are looking at one decision." },
          { ul: [
            "<b>Same-slot clusters</b> — many wallets, one or two slots. One operator, with very few exceptions.",
            "<b>Regular intervals</b> — trades every 30 seconds for an hour is a scheduler, not a person.",
            "<b>Synchronised exits</b> — a cluster that sells together is the same hand that bought together, and it is the hand that will leave first."
          ] },
          { p: "This is the signal that matters most at exit time. A token whose holder list is a third cluster wallets has two thirds of real holders and one seller holding everything the cluster owns." }
        ]
      },
      {
        h2: "Reading a cluster map without over-reading it",
        blocks: [
          { p: "A cluster map draws lines between wallets that transfer to each other, share a funder, or trade in the same slots. It is the fastest way to see a ring, and the easiest way to see rings that are not there." },
          { p: "Three things inflate a cluster map: exchange and bridge wallets (which connect thousands of strangers), the deployer paying rent for many users' token accounts, and a popular launch tool that funds every buyer's first transaction. All three create lines that mean “shared infrastructure”, not “shared owner”." },
          { p: "The discipline is to ask what a line proves. A direct SOL transfer from wallet A to wallet B proves A controlled funds that reached B. A shared funder that is an exchange proves nothing. A same-slot trade proves coordination at that moment, not ownership." },
          { p: "Layered evidence is what you act on: shared funder plus identical fees plus same-slot buys plus matched wash trades is one operator. Any one of those alone is a hint." },
          { warn: "Accusing a team of running sybils on the strength of a bubble map is a common and expensive mistake. Label your findings as what they are: shared funding, similar configuration, coordinated timing. Intent is not on chain." }
        ]
      }
    ],
    howto: {
      name: "How to check a Solana token for a sybil cluster",
      description: "Build the funding tree, compare gas settings, look for wash trades and timing, then weigh the evidence instead of the picture.",
      totalTime: "PT6M",
      steps: [
        { name: "Take the top wallets and their first fee payer", text: "For each of the top holders and the earliest buyers, follow the first incoming SOL transfer back one hop." },
        { name: "Group wallets by funder", text: "Sort them into groups that share a parent. Note the amount and timing of each funding — identical round amounts minutes apart are a batch." },
        { name: "Compare fee settings across the group", text: "Priority fee, compute limit, tip and slippage. Identical odd numbers across wallets are a shared script." },
        { name: "Look for wash trades", text: "For each wallet in the group, compare buys and sells. Matched sizes minutes apart with no lasting position are manufactured volume." },
        { name: "Check the timing", text: "Sort trades by slot. Wallets acting in the same one or two slots, repeatedly, are one decision maker." },
        { name: "Weigh the combined share", text: "Add up what the group holds together. That number, not the number of wallets, is the real concentration — and the size of the exit that can arrive at once." }
      ]
    },
    toolsHead: "Trace the cluster on free data",
    toolsIntro: "Four views that put the links, the fees and the sizes in one place so a ring is a reading, not a guess.",
    tools: [
      ["Cluster map", "Draws the top wallets as a graph of transfers, shared funders and same-slot trades.", "/#whale-cluster"],
      ["Funding trace", "Walks each wallet's first fee payer back to its source, one hop at a time.", "/#scanPanel"],
      ["Bundle X-ray", "Groups the first buyers by funder and slot and prints the group's remaining share.", "/#bubblePanel"],
      ["Sell-impact simulator", "Prices the group's combined holding as a single exit against the pool.", "/#whale-cluster"]
    ],
    faq: [
      ["What is a sybil cluster in crypto?", "A group of wallets controlled by one person or team, created to look like independent participants. On Solana, where wallets are free to create, the only real cost is funding each one with SOL for rent and fees. Clusters are used to fake holder distribution, manufacture trading volume, farm airdrops or hold supply without any single wallet appearing large."],
      ["How can I tell if a token's volume is wash trading?", "Compare volume with the number of unique traders, then read the individual wallets. A million dollars of volume from forty wallets that buy and sell matched sizes in short intervals is a loop, not a market. Real volume comes from many wallets with varied sizes and holding periods. On an AMM you cannot trade with a chosen counterparty, but trading immediately after a sibling wallet has the same effect on the chart."],
      ["Can two wallets share a funder and not be the same person?", "Yes, and this is the most common false positive. Exchange hot wallets, bridges and launch tools fund thousands of unrelated users, so a shared funder on its own proves nothing. What narrows it is the shape of the funding: identical round amounts sent to many wallets within the same minute, funded wallets that only ever trade the same token, and identical fee settings across all of them."],
      ["Does a cluster mean the token is a scam?", "No. Teams legitimately create wallets to hold treasury, provide liquidity or distribute tokens, and many launch tools fund buyers' first transactions. What a cluster changes is the real float: if a group of wallets that acts as one holds 30% of supply, the token has one large seller rather than thirty small ones, and the exit you can get is priced against that. That is a sizing decision, not a verdict."]
    ],
    seeAlso: ["how-to-spot-solana-bundler", "solana-sniper-bot-detection", "solana-lp-burn-vs-lock-check"]
  },
];

module.exports = { GUIDES: GUIDES.concat(require("./guides-pages.batch2.js").GUIDES2, require("./guides-pages.batch3.js").GUIDES3, require("./guides-pages.batch4.js").GUIDES4, require("./guides-pages.batch5.js").GUIDES5, require("./guides-pages.batch6.js").GUIDES6, require("./guides-pages.batch7.js").GUIDES7, require("./guides-pages.batch8.js").GUIDES8, require("./guides-pages.batch8b.js").GUIDES8B, require("./guides-pages.batch8c.js").GUIDES8C), TODAY, PUBLISHED, LAST_CHECKED, MODIFIED };
