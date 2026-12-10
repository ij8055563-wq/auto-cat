/* =====================================================================
   Guide batch 3 — guides 16 to 20 of the /guides/ cluster.

     · what to pay in priority fees and Jito tips
     · reading a bonding curve before graduation
     · the signatures a wallet drainer needs
     · reading a token's holder distribution
     · stop loss and take profit without a bot
   ===================================================================== */
"use strict";

const GUIDES3 = [
  /* ==================================================================
     16 · Priority fee and Jito tip
     ================================================================== */
  {
    slug: "solana-priority-fee-and-jito-tip",
    key: "Priority fees and Jito tips",
    short: ["Set a priority fee", "And a Jito tip, without overpaying"],
    title: "What to Pay: Priority Fees & Jito Tips (2026)",
    desc: "A priority fee buys block space; a Jito tip buys a bundle slot. How each is priced, how to read what the network is paying now, and how to stop overpaying on every swap. Free read.",
    keywords: "solana priority fee, jito tip amount, compute unit price, solana transaction fee, how much priority fee, jito bundle tip",
    eyebrow: "Guide 16 · Execution cost",
    h1: "Priority fees and Jito tips: what to pay",
    lede: "Two different prices decide whether a Solana transaction lands. A priority fee bids for space in a block, and a Jito tip bids for a place in a bundle. Both are small in quiet markets and both can exceed the value of the trade in a launch, which is why the numbers deserve a method rather than a habit.",
    badges: ["2 fees", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, price the fee against the trade",
      lines: [
        "<b>Priority fee = compute unit price × compute unit limit</b>, so a complex route costs more at the same unit price.",
        "<b>The tip is separate from the fee</b>: a Jito bundle needs a tip to the block engine, and it is not the same as a priority fee.",
        "<b>The market changes by the second</b>: a fee that lands at midnight fails at the minute a launch opens.",
        "<b>The rule that survives</b>: never pay more in fees than the edge you are trading for.",
      ],
    },
    sections: [
      {
        h2: "What each fee buys",
        blocks: [
          { p: "A Solana transaction declares a compute budget: a limit in compute units and a price per unit in micro-lamports. The product is the priority fee, added to the base fee. Higher prices make a transaction more attractive to the leader that builds the block, which is the whole mechanism." },
          { p: "A Jito tip is different. Jito runs a block engine that accepts bundles: groups of transactions executed together, atomically, and passed to validators. The tip is a transfer to a Jito account inside the bundle, and it is how a searcher competes for inclusion in the bundle auction. A priority fee does not substitute for it." },
          { note: "Neither fee makes a transaction guaranteed. They change the probability of landing in the next block or bundle, and in congestion a transaction can still expire unfilled with the fee unpaid, because the fee is charged only when the transaction executes." },
        ],
      },
      {
        h2: "Reading the current price",
        blocks: [
          { p: "The network publishes recent priority fees per account and per program, and most RPC providers expose a fee estimate. The number you want is the one for the accounts your transaction touches, not the network-wide average, because congestion is local: a popular pool or a hot mint has a much higher fee market than a quiet program." },
          { ul: [
            "<b>Percentiles, not averages</b>: the fee that lands is near the top of the recent range, not the mean.",
            "<b>Per-program</b>: a launchpad or a hot AMM can be an order of magnitude above the rest of the network.",
            "<b>Time of day</b>: launches and US market hours move the number, and so does any large mint or claim event.",
          ] },
          { fine: "Set the compute unit limit from simulation, not from a template. A limit that is too low fails the transaction, and one that is far too high pays for units you never use." },
        ],
      },
      {
        h2: "Pricing a Jito tip",
        blocks: [
          { p: "A bundle tip competes in an auction against other bundles for the same slots. In quiet conditions a small tip lands; during a launch the auction clears far higher, and the tip can be a meaningful fraction of the trade. The useful frame is: what is landing this transaction worth to me, in basis points of the position?" },
          { table: { head: ["Situation", "Priority fee", "Jito tip"], rows: [
            ["Quiet market, simple swap", "Base fee plus a small unit price", "Not needed"],
            ["Busy market, simple swap", "Percentile of recent fees for the pool", "Optional"],
            ["Launch, small position", "High percentile", "Tip sized as a share of the position"],
            ["Launch, large position", "High percentile", "Auction may exceed the edge; size down instead"],
            ["Exit during a sell-off", "Enough to land, not to win", "Usually unnecessary; slippage is the binding cost"],
          ] } },
          { p: "The asymmetry that matters: a buy that fails costs a fee and no position, while a sell that fails leaves you holding a falling token. The exit is usually worth paying more for than the entry, and most people do the opposite." },
        ],
      },
      {
        h2: "A method instead of a habit",
        blocks: [
          { ol: [
            "<b>Simulate the transaction</b> and read its compute unit usage. Set the limit slightly above it.",
            "<b>Look up the fee market for the programs involved</b>, not the network average, and pick a high percentile for the urgency you have.",
            "<b>Decide the maximum you will pay</b> as a share of the position — a tenth of a percent for a normal trade, more for an exit that matters.",
            "<b>If the auction exceeds that maximum, do not raise it; reduce the size or wait.</b> A trade whose fee is a large share of its edge is a bad trade at any fill.",
          ] },
          { warn: "Fee estimators that read a network-wide average will underprice a hot program and overprice a quiet one. Read per-program data, or read the transaction you are copying." },
        ],
      },
      {
        h2: "What the fees cannot fix",
        blocks: [
          { p: "They cannot fix a bad route. If a swap reverts because a leg moved past the slippage limit, a higher fee only pays for the same failure sooner. Read the route before raising the bid." },
          { p: "They cannot fix a thin pool. On a pool where your order moves the price 8%, landing first does not change the impact; it changes who eats it." },
          { p: "They also cannot protect you from being the trade someone else is front-running. Paying more to land makes you a better target in the same auction, which is why the largest orders on thin pools are the ones where fee competition is least useful." },
        ],
      },
      {
        h2: "What it costs over a month",
        blocks: [
          { p: "Fees are the most under-counted cost in memecoin trading. A trader sending thirty transactions a day at a high percentile pays a real percentage of capital per month, and most of those transactions are entries that would have filled a block later at a fraction of the price." },
          { p: "The audit is simple: export your transaction history, add the fees, and compare them with the result. If fees are more than a few percent of the position, the fee policy is the strategy, and it is losing." },
          { fine: "A practical default: pay the median for entries you do not need immediately, the high percentile for exits, and nothing to Jito unless you are trading a launch where landing in the right slot is the entire edge." },
        ],
      },
    ],
    howto: {
      name: "Set a priority fee and a Jito tip that fit the trade",
      description: "Five steps from simulation to a capped bid, on free public data.",
      totalTime: "PT4M",
      steps: [
        { name: "Simulate the transaction", text: "Build the swap and simulate it. Note the compute units used and whether it succeeds; a failing simulation is a route or slippage problem, not a fee problem." },
        { name: "Read the fee market for the programs", text: "Look up recent priority fees for the pool or launchpad involved, not the network average, and pick a percentile that matches your urgency." },
        { name: "Set the compute unit limit", text: "Use a limit slightly above the simulated usage. A limit that is far too high pays for units you will never consume." },
        { name: "Decide the maximum", text: "Write the most you will pay as a share of the position. If the bid needed to land exceeds it, reduce the size rather than the cap." },
        { name: "Add a tip only when it buys something", text: "A Jito tip is for bundle inclusion. If you are not trading a launch or a slot-sensitive exit, the priority fee is the only bid you need." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "Fee data and pool state are public. The simulator tells you what the transaction will consume before you bid.",
    tools: [
      ["Swap simulator", "Compute units and success before you set a limit.", "/#scanPanel"],
      ["Pool depth ladder", "Whether landing first changes your fill at all.", "/#scanPanel"],
      ["Priority fee glossary term", "The mechanism in one page.", "/glossary/priority-fee.html"],
      ["Jito bundle glossary term", "How bundles differ from a single transaction.", "/glossary/jito-bundle.html"],
    ],
    faq: [
      ["How much should I tip Jito?", "As little as lands, and never more than the trade's edge. In quiet conditions a small tip is enough; during a launch the auction clears far higher and the tip can eat the position. Decide a maximum as a share of the trade before you bid, and if the auction exceeds it, resize instead."],
      ["Is a priority fee the same as a Jito tip?", "No. The priority fee is paid to the network through the compute budget and competes for block space. A Jito tip is a transfer inside a bundle and competes in the block engine's auction. A transaction can pay one, both or neither."],
      ["Why did my transaction fail even with a high fee?", "Because the fee buys inclusion probability, not correctness. A route leg that moved past slippage, a stale blockhash, a compute limit set too low, or a pool that changed state all fail regardless of what you paid. Read the error before raising the bid."],
      ["Do priority fees get refunded if the transaction fails?", "The fee is charged when the transaction executes, not when it is submitted. A transaction that never lands costs nothing in priority fee, though it may still have cost you time and a worse price. A transaction that lands and reverts pays the fee."],
    ],
    seeAlso: ["solana-jito-mev-protection-guide", "calculate-amm-slippage-before-selling", "read-pumpfun-bonding-curve-timing"],
  },

  /* ==================================================================
     17 · Bonding curve timing
     ================================================================== */
  {
    slug: "read-pumpfun-bonding-curve-timing",
    key: "Bonding curve timing",
    short: ["Read a bonding curve", "How close is graduation"],
    title: "Read a pump.fun Bonding Curve: Free Timing Read",
    desc: "A bonding curve sets the price and shows how close a launch is to completing. What its progress means, why graduation is not a buy signal, and what to read before migration. Free.",
    keywords: "pumpfun bonding curve, bonding curve progress, pumpfun graduation, when does pumpfun graduate, bonding curve explained, pumpfun migration timing",
    eyebrow: "Guide 17 · Launch mechanics",
    h1: "Reading a pump.fun bonding curve before it graduates",
    lede: "A launch curve is a pricing machine with a visible finish line. Progress tells you how much supply has been sold and how close the launch is to migrating into a pool — and almost everyone reads that number as a forecast when it is only a position.",
    badges: ["Curve mechanics", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, read who bought the curve",
      lines: [
        "<b>Progress is supply sold</b>, not demand remaining: a curve at 90% has already sold 90% of what it will sell.",
        "<b>Price rises along the curve</b>, so late buyers pay more for the same token than early ones.",
        "<b>Graduation moves the market to a pool</b>, where the depth — not the momentum — sets your exit.",
        "<b>A curve near completion is the most front-run moment</b> in the token's life, by bots that watch the same number.",
      ],
    },
    sections: [
      {
        h2: "What the curve is doing",
        blocks: [
          { p: "A bonding curve is a formula that sets the price as a function of supply sold. Early buyers pay a low price and each purchase raises it a little. The launch completes when the curve reaches its target, at which point the raised SOL and the remaining tokens go into a liquidity pool." },
          { p: "The curve is not a market in the sense a pool is: there is no counterparty and no bidding. It is a vending machine with a rising price, and the only question it answers is how much of the allocation is left to sell at what price." },
          { note: "That is why progress and price are the same fact seen twice. A curve at 80% has a price set by having sold 80%; there is no separate demand reading buried in it." },
        ],
      },
      {
        h2: "What progress actually tells you",
        blocks: [
          { table: { head: ["Progress", "What is true", "What people assume"], rows: [
            ["Under 20%", "Most of the allocation is unsold", "The launch is failing"],
            ["Around 50%", "Half the curve's supply is gone", "Momentum is building"],
            ["Over 80%", "Little supply left on the curve", "Graduation is imminent and therefore good"],
            ["Complete", "The launch sold out and moves to a pool", "The token has demand"],
          ] } },
          { p: "Every assumption in the right-hand column is a story about what happens next. The fact in the middle column is about what has already happened. A curve at 90% tells you that the remaining supply is small, which is a fact about scarcity on the curve and says nothing about whether anyone will buy after migration." },
        ],
      },
      {
        h2: "Why graduation is the most competitive minute",
        blocks: [
          { p: "The migration is announced by a transaction. Bots watching the curve see completion at the same moment the pool is created, and they can be in the first trades of the new market. Anyone trading on a website banner is at least a block behind." },
          { p: "The first pool is also at its thinnest. Its liquidity is the SOL the curve raised, which on a small launch can be tens of thousands of dollars — enough to price a token, not enough to absorb a crowd of sellers at once." },
          { ul: [
            "<b>Early curve buyers exit</b> into the first wave, and they paid a fraction of your price.",
            "<b>The pool's fee applies</b> where the curve had its own fee, and the numbers differ.",
            "<b>Depth, not momentum, is now the limit</b>, and it is the smallest it will ever be.",
          ] },
        ],
      },
      {
        h2: "What to read before you buy on a curve",
        blocks: [
          { ol: [
            "<b>Who holds the curve supply.</b> A launch where the early slots went to one cluster has a sell wall waiting at migration.",
            "<b>How much has been sold and at what average price.</b> The curve's price tells you what late buyers are paying relative to the first slot.",
            "<b>Whether the token has anything beyond the curve</b>: a site, a team, a plan. A curve is a launch mechanism, not a business.",
            "<b>What the pool will look like.</b> Estimate the raised SOL; that is roughly the depth your exit will land in.",
          ] },
          { fine: "The last step is the one that changes decisions. A token whose migrated pool will be $25k deep cannot absorb a $2,000 exit without moving 8%, and that is the number to compare with the upside you are buying." },
        ],
      },
      {
        h2: "The patterns worth recognising",
        blocks: [
          { p: "Curves that stall below half are the common case: the launch sold some supply, the chart went flat and the buyers moved on. Curves that race to completion in minutes are usually driven by a coordinated group that planned the slots in advance." },
          { p: "A curve that completes slowly, over hours, with a spread of buyers, is the rarer and healthier shape: the supply is distributed, the price discovery is less mechanical, and the migration is less of a cliff. It is also the least exciting to watch, which is why it gets less attention." },
          { warn: "Never treat the last few percent of a curve as a discount. The price is at its highest just before completion, and the buyers arriving to \"catch the graduation\" are the exit liquidity for everyone who bought earlier." },
        ],
      },
      {
        h2: "What the curve cannot tell you",
        blocks: [
          { p: "It cannot tell you the demand after migration, the team's intentions, or whether the pool will be deep enough to sell into. It is a supply schedule with a price attached, and supply schedules do not forecast anything." },
          { p: "It also cannot tell you whether the launch is honest. A curve can be bought by the deployer's own wallets to reach completion, which produces a sold-out launch and a concentrated float at the same time." },
          { fine: "Read the curve for what it is: a position in a queue. Then read the pool, the holders and the depth, because those are the market you will actually be in." },
        ],
      },
    ],
    howto: {
      name: "Read a pump.fun curve before you buy",
      description: "Five reads on the curve, the buyers and the pool that will exist after migration.",
      totalTime: "PT4M",
      steps: [
        { name: "Read the progress", text: "Note how much of the curve's supply has been sold and what the current price is. Progress is supply sold, not demand." },
        { name: "Read the early buyers", text: "Open the first transactions and see who bought the early slots. A cluster funded together is a sell wall at migration." },
        { name: "Estimate the pool", text: "The raised SOL becomes the pool's liquidity. Estimate it and ask whether your exit fits inside that depth." },
        { name: "Check the token's substance", text: "Look for a site, a team and a plan outside the launch page. A curve is a mechanism; it says nothing about what the token is for." },
        { name: "Decide the side of the seam", text: "If you would not hold the token at the migrated pool's depth, do not buy the curve. The migration does not add depth; it reveals it." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "The curve, its buyers and the pool that follows are all public. None of it needs a wallet.",
    tools: [
      ["Bundle X-ray", "Groups the early curve buyers by slot and funder.", "/#scanPanel"],
      ["Dev exit tracker", "Whether the creator has sold into the curve.", "/#devExitPanel"],
      ["Sell-impact simulator", "What the migrated pool will do to your exit size.", "/#scanPanel"],
      ["Migration glossary term", "What the handover changes mechanically.", "/glossary/raydium-migration.html"],
    ],
    faq: [
      ["Does a completed bonding curve mean the token will pump?", "No. Completion means the launch sold its allocation and moved to a pool. Prices after migration are set by that pool's depth and by who is selling, and early curve buyers are usually selling. Many completed launches lose most of their value within days."],
      ["When does a pump.fun token graduate?", "When the curve reaches its completion target, which is a fixed supply or raise depending on the launch configuration. Progress on the token's page is the share of that target sold. The exact number is a property of the launch, so read it on the page rather than assuming."],
      ["Is it better to buy on the curve or after migration?", "On the curve you buy at a price set by supply sold, with no pool depth to worry about and no exit until graduation. After migration you trade against a pool whose depth decides your exit. The curve is a simpler market and a worse exit; the choice depends on whether you can sell what you buy."],
      ["Why does the price jump at migration?", "Because the pricing mechanism changes. The curve's final price and the pool's opening ratio are set by different inputs, and the first trades in the pool move within it quickly. Bots watching the completion transaction are usually the first participants."],
    ],
    seeAlso: ["pumpfun-graduation-migration-guide", "how-to-spot-solana-bundler", "solana-priority-fee-and-jito-tip"],
  },

  /* ==================================================================
     18 · Wallet drainers
     ================================================================== */
  {
    slug: "solana-wallet-drainer-signatures",
    key: "Wallet drainer signatures",
    partner: "vpn",
    short: ["Spot a drainer signature", "The four things to never sign"],
    title: "Solana Wallet Drainers: Free Signature Checks",
    desc: "A drainer does not need your seed phrase, only one signature. The four request types that empty a Solana wallet, how to read them, and what to do after a mistake. Free check.",
    keywords: "solana wallet drainer, wallet drained solana, drainer signature, phantom drain, suspicious transaction solana, revoke after drain, solana scam signature",
    eyebrow: "Guide 18 · Wallet safety",
    h1: "Solana wallet drainers: the signatures that empty a wallet",
    lede: "Most Solana wallets are emptied without a seed phrase ever being typed. The attacker asks for one signature, dressed as a mint, a swap or a claim, and the transaction underneath does something else. The defence is not vigilance in general: it is knowing the four request types that can take everything and reading what the wallet shows you.",
    badges: ["4 request types", "176 tools · $0", "Free public data", "No sign-up"],
    quick: {
      head: "If you only check one thing, read the transaction before you sign",
      lines: [
        "<b>An approval</b> lets a delegate move a token later, silently, without another signature.",
        "<b>A transfer</b> moves the balance now, and no revoke undoes it.",
        "<b>A close-account</b> looks like cleanup and can be chained with other instructions.",
        "<b>A set-authority</b> hands over control of a mint or account — the request no legitimate site needs from a visitor.",
      ],
    },
    sections: [
      {
        h2: "How a drain actually happens",
        blocks: [
          { p: "A Solana transaction is a list of instructions, and a wallet shows you a summary of them. A drainer builds a transaction that looks like one thing at the summary level and does another at the instruction level: a \"mint\" that also contains an approve, or a \"claim\" that contains a transfer of every token account." },
          { p: "Once signed, the transaction is final. The attacker does not need to keep you on the site, does not need a second approval, and does not need your seed. On most chains this is a single approval; on Solana the equivalent is a delegate approval plus, often, a transfer of the tokens that were approved." },
          { note: "The signature is the product. Anything that asks for one before it has shown you what it does is the attack surface, whatever the page around it says." },
        ],
      },
      {
        h2: "The four request types",
        blocks: [
          { table: { head: ["Request", "What it can do", "Seen on a real site?"], rows: [
            ["Approve / delegate", "Let another address move a token, up to an amount", "Yes, for bots and lending"],
            ["Transfer", "Move a balance out now", "Only when you are actually sending"],
            ["CloseAccount", "Close a token account and return its rent", "Rarely, in wallet cleanup"],
            ["SetAuthority", "Change who controls a mint or token account", "Almost never from a website"],
          ] } },
          { p: "The first is the one that masquerades. A trading bot genuinely needs an approval to trade for you; a drainer asks for the same thing and then uses it whenever it likes. The difference is not the instruction, it is who is on the other side and whether you can revoke before they act." },
        ],
      },
      {
        h2: "The delivery routes",
        blocks: [
          { p: "Drainers arrive through a small number of channels: a reply under a post from an account impersonating a project, a paid search result for a wallet or a launch, a DM offering a whitelist or an airdrop, a fake mint page for a token you already hold, and a link in a Discord or Telegram group you joined." },
          { ul: [
            "<b>Impersonation replies</b>: the first reply under a real post, with a link and a support tone.",
            "<b>Paid ads</b>: a lookalike domain that differs by a character in the path or the TLD.",
            "<b>Airdrop claims</b>: \"connect and sign to receive\" is never how a real distribution works.",
            "<b>Fake mint pages</b>: a page that offers a token you already hold in a new form and asks for an approval." ,
          ] },
          { p: "The common thread is urgency and a reward. A drainer wants one signature before you read the transaction, so it offers a deadline, a limited allocation or a loss if you leave." },
        ],
      },
      {
        h2: "Reading a request in the wallet",
        blocks: [
          { ol: [
            "<b>Read the action words, not the headline.</b> Approval, transfer, close and set-authority are different risks; a summary that says \"confirm\" tells you nothing.",
            "<b>Open the details</b> and look at the token accounts touched. Many accounts in one request is a sweep, not a mint.",
            "<b>Watch the amount.</b> An approval for the maximum of a token you hold is a drainer default, not a convenience.",
            "<b>Check the destination.</b> A transfer to an address with no history, or a delegate that is not the program you are using, is the end of the transaction.",
          ] },
          { warn: "A wallet that cannot show you the instructions should not be used on a site you do not fully trust. The ability to read the transaction is the last line of defence, and it is worth choosing a wallet that provides it." },
        ],
      },
      {
        h2: "If you already signed",
        blocks: [
          { p: "Act in the first minutes. Revoke every open approval on the affected wallet, starting with the tokens that still hold value. A drainer often waits, so a revoke that lands before its next transaction stops it." },
          { ol: [
            "<b>Revoke the approvals</b> through the wallet's approvals screen or a direct Revoke instruction on each token account.",
            "<b>Move what is left</b> — SOL and any remaining tokens — to a wallet whose key was never exposed to the site.",
            "<b>Check for a SetAuthority</b> on any mint you created or control; that is the loss a revoke cannot fix.",
            "<b>Treat the old wallet as burned</b> for future use, and do not reuse the site that drained it.",
          ] },
          { fine: "There is no on-chain recovery. The transaction is final and no support channel will reverse it; anyone who offers to is running the second half of the scam." },
        ],
      },
      {
        h2: "The habits that actually help",
        blocks: [
          { p: "Use a dedicated wallet for anything unfamiliar, with a balance you would not miss. Approve with exact amounts when a site allows it. Revoke at the end of a session. Read the transaction summary, and if you cannot understand it, do not sign it." },
          { p: "None of those habits requires expertise in the instruction set; they require treating a signature as a transaction rather than a click. The attackers count on the click." },
          { fine: "If a prompt arrives by DM or from a reply, treat the link as hostile until the domain is verified from the project's own pinned channel — and even then, read the transaction before signing." },
        ],
      },
    ],
    howto: {
      name: "Audit a Solana wallet after a suspicious signature",
      description: "Four steps in the first minutes, in order of what can still be saved.",
      totalTime: "PT6M",
      steps: [
        { name: "Revoke open approvals", text: "Open the wallet's approvals screen or read the token accounts directly. Revoke every delegate, starting with the tokens that still hold value." },
        { name: "Move remaining funds", text: "Send SOL and any remaining tokens to a wallet whose key was never exposed. Do this before investigating; the attacker may be waiting." },
        { name: "Check for authority changes", text: "Look for a SetAuthority on any mint you control. If one happened, the mint is no longer yours and a revoke cannot reverse it." },
        { name: "Stop reusing the wallet", text: "Treat the address as compromised for future approvals and site connections, even after the approvals are cleared." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "Approvals and authorities are public account fields. None of these reads needs a signature.",
    tools: [
      ["Token account reader", "Delegates and authorities for a wallet's token accounts.", "/#scanPanel"],
      ["Approvals guide", "The step-by-step revoke procedure for Phantom and Solflare.", "/guides/how-to-revoke-solana-token-approvals.html"],
      ["Blind signing glossary term", "What a signature with no readable action costs.", "/glossary/blind-signing.html"],
      ["Address poisoning glossary term", "The lookalike-address trick that pairs with drainers.", "/glossary/address-poisoning.html"],
    ],
    faq: [
      ["Can a drainer take my seed phrase?", "A drainer does not need it. One approval or one transfer is enough to empty a wallet, and it does not require the key. Sites that ask for a seed phrase are running a different, cruder version of the same theft and should be closed immediately."],
      ["What happens if I reject the signature?", "Nothing. No transaction exists until you sign, and a rejected request leaves the wallet untouched. The risk is entirely in the signature you send, which is why reading it before approving is the whole defence."],
      ["Can I get funds back after being drained?", "No. Solana transactions are final and there is no chargeback or recovery process. Anyone contacting you afterwards offering to recover the funds is running a second scam aimed at the same wallet or a fee."],
      ["Are approvals the only drain vector?", "No. A transfer, a close-account instruction, a set-authority and a malicious token account all exist, and a single transaction can chain several. That is why the habit is to read the instructions rather than to memorise one dangerous instruction name."],
    ],
    seeAlso: ["how-to-revoke-solana-token-approvals", "how-to-spot-fake-solana-contract-address", "how-to-check-solana-token-honeypot"],
  },

  /* ==================================================================
     19 · Holder distribution
     ================================================================== */
  {
    slug: "read-solana-token-holder-distribution",
    key: "Holder distribution",
    short: ["Read the holder distribution", "Who can sell into your buy"],
    title: "Read a Solana Token's Holder Distribution Free",
    desc: "The holder list is not a health score. How to exclude pools and exchange vaults, spot a bundle behind many wallets, and turn the distribution into an exit estimate. Free read.",
    keywords: "solana holder distribution, top holders solana, token holder analysis, holder concentration check, who holds a solana token, supply distribution",
    eyebrow: "Guide 19 · Supply forensics",
    h1: "How to read a Solana token's holder distribution",
    lede: "Every token page has a holder list, and almost every reader draws the wrong conclusion from it: too few holders looks dangerous, many holders looks healthy. Both readings ignore the two things that matter — who controls the supply, and how much of it can be sold into your exit.",
    badges: ["Exit estimate", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, subtract the pool before you read the list",
      lines: [
        "<b>The pool is not a holder.</b> Its balance is liquidity and it is only sold through trades.",
        "<b>Exchange vaults are pooled customer funds</b>: real sell pressure, not one person's position.",
        "<b>Many wallets can be one hand</b>. Read the funding trace, not the address count.",
        "<b>Turn the distribution into a sell size</b> and compare it with the pool's depth. That is the whole point of reading it.",
      ],
    },
    sections: [
      {
        h2: "Why the count misleads in both directions",
        blocks: [
          { p: "A new token with a modest pool often shows two or three dominant accounts: the pool and an exchange vault. The rest is spread among small buyers. A reader counting wallets sees few holders and concludes the token is concentrated, when the float is actually spread and the two big accounts cannot be sold in one decision." },
          { p: "A bundled launch shows the opposite: hundreds of wallets, no large holder, and one group controlling the supply through twenty addresses that bought in the same slot. The count looks healthy and the control is total." },
          { note: "The count answers how many addresses exist. The questions that matter are who can sell, how much, and how much the pool can absorb." },
        ],
      },
      {
        h2: "The exclusions, and why each one matters",
        blocks: [
          { table: { head: ["Account", "Count it?", "Why"], rows: [
            ["AMM pool token account", "No", "Liquidity, sold only through the pool's curve"],
            ["Exchange deposit vault", "Note separately", "Customer funds, sellable at any time"],
            ["Lock or vesting program", "Note with a date", "Becomes sellable on release"],
            ["Burn address", "No", "No key exists; supply removed"],
            ["Everything else", "Yes", "These wallets decide your exit"],
          ] } },
          { p: "The exclusions are not cosmetic. A token whose pool holds 40% of supply looks extremely concentrated on the raw list and may have a float spread across hundreds of wallets. A token whose top wallet is an exchange vault looks like a whale and is really a queue of withdrawals." },
        ],
      },
      {
        h2: "Turning the list into an exit estimate",
        blocks: [
          { ol: [
            "<b>Compute the top-five share of the float</b>, after the exclusions. That is the concentration number worth comparing across tokens.",
            "<b>Take the largest free wallet</b> and multiply its holding by the price. That is one potential sell.",
            "<b>Compare it with the pool's SOL side.</b> If that sell is a large fraction of the pool, one wallet can move the price materially.",
            "<b>Repeat with the second and third wallets.</b> Three wallets each holding 5% of supply are three exits queued behind yours.",
          ] },
          { fine: "A useful summary is: how many wallets could sell an amount equal to a tenth of the pool, and do they look like one hand? Two numbers, both derived from public data." },
        ],
      },
      {
        h2: "Spotting the bundle behind the list",
        blocks: [
          { p: "A cluster of wallets bought in the same slot, funded from the same address, holding near-identical amounts, is one position. The holder list shows it as many holders and the cluster view shows it as one group with a combined share." },
          { ul: [
            "<b>Same-slot buys</b>: a dozen purchases in the launch slot, all above the minimum size.",
            "<b>Shared funder</b>: the first fee payer of each wallet traces to one address.",
            "<b>Equal bags</b>: amounts within a percent of each other, bought minutes apart.",
            "<b>Internal transfers</b>: tokens moving between the wallets after launch, which is the group rebalancing.",
          ] },
          { p: "The combined share is the number that matters, and it is usually much larger than the top single holder. On a bundled launch the group can hold a third of the float across wallets that each look small." },
        ],
      },
      {
        h2: "What the distribution does not tell you",
        blocks: [
          { p: "It does not tell you when anyone will sell. A concentrated float can sit for months and a distributed one can panic at once. Concentration is potential, not intent." },
          { p: "It does not tell you whether the token is good. A wide distribution with a burned LP and no demand is a well-spread token on its way to zero." },
          { warn: "Do not use the holder count as a proxy for legitimacy. It is the easiest number to grow, because a bundle can create as many holders as it likes for the cost of a few fees." },
        ],
      },
      {
        h2: "A reading order that works",
        blocks: [
          { p: "Start with the pool: depth and LP ownership. Then the holder list with exclusions, top-five share. Then the cluster view for the early wallets. Then the largest free wallet's history, to see whether it has been selling." },
          { p: "Four reads, all free, and together they answer the only question distribution can answer: if I buy here, who is on the other side of my exit, and how much of them are there?" },
          { fine: "AutoCat prints the top holders with the pool excluded and the insider networks with their remaining share on the same card, which is the fastest version of this sequence." },
        ],
      },
    ],
    howto: {
      name: "Read a Solana token's holder distribution",
      description: "Four reads that convert a holder list into an exit estimate.",
      totalTime: "PT5M",
      steps: [
        { name: "Identify the pool and vaults", text: "Open the holder list and mark the pool's token account, exchange vaults, lock programs and burn addresses. These are the accounts that are not free sellers." },
        { name: "Compute the adjusted top-five", text: "Remove the pool and burns, then compute the share held by the five largest remaining wallets. That is the concentration number to compare." },
        { name: "Read the early wallets", text: "Group the first buyers by funding source and slot. A cluster is one hand, and its combined share is the overhang you are buying under." },
        { name: "Compare with depth", text: "Turn the largest holdings into sell sizes and compare them with the pool's SOL side. If one wallet can move the price materially, size the position for that." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "Holders, clusters and depth are all public. The reading is free and takes a few minutes.",
    tools: [
      ["Concentration panel", "Top holders with the pool removed, and the top-ten share.", "/#whale-cluster"],
      ["Bundle X-ray", "Groups the early wallets by slot and funder and shows what they still hold.", "/#scanPanel"],
      ["Whale cluster map", "The same relationships drawn as a graph, easier to read at scale.", "/#bubblePanel"],
      ["Holder concentration term", "The definition and the exclusion rules.", "/glossary/holder-concentration.html"],
    ],
    faq: [
      ["Is a token with many holders safer?", "Not necessarily. A bundle can create hundreds of holders from one position, and a healthy launch can have a few hundred genuine buyers. The question is who controls the supply and how much of it can be sold at once, which the count does not answer."],
      ["Why is the biggest holder usually the liquidity pool?", "Because the pool holds the token side of its reserves, which on a new token is most of the tradeable supply. That balance is liquidity rather than a position, and it is only sold through trades at the pool price, so it should not be counted as concentration."],
      ["Should exchange wallets count as whales?", "They are real sell pressure, since customer deposits can be withdrawn and sold at any time, but they are not one person's decision. Note them separately: they tell you the token is listed somewhere, not that a single holder can dump."],
      ["How much concentration is too much?", "Enough that one holder's exit moves the price more than you would accept. That depends on the pool, not on a fixed percentage: 25% of supply in a deep pool can be absorbed, and 10% in a $30k pool cannot."],
    ],
    seeAlso: ["how-to-spot-solana-bundler", "market-cap-vs-fdv-dilution-trap", "how-to-check-solana-token-honeypot"],
  },

  /* ==================================================================
     20 · Stop loss and take profit
     ================================================================== */
  {
    slug: "solana-stop-loss-take-profit",
    key: "Stop loss and take profit",
    short: ["Stops and targets", "What actually executes on Solana"],
    title: "Stop Loss & Take Profit on Solana (Free)",
    desc: "An AMM has no resting orders, so every stop and target is executed by something. The three mechanisms, what each costs, and how to test one on a small size. Free to plan.",
    keywords: "stop loss solana, take profit solana, automatic sell solana, solana trading bot exit, limit order solana, exit plan memecoin",
    eyebrow: "Guide 20 · Exit discipline",
    h1: "Stop loss and take profit on Solana without a bot",
    lede: "An exit rule is easy to write and hard to execute, because Solana's pools have no order book to hold it. Something has to watch the price and send a transaction: a program, a service or you. This guide is what each option actually does, and how to test one before it matters.",
    badges: ["3 mechanisms", "176 tools · $0", "Free public data", "No wallet"],
    quick: {
      head: "If you only check one thing, find out who executes the exit",
      lines: [
        "<b>A pool has no resting order</b>, so a stop is a market order once triggered.",
        "<b>On-chain conditions</b> execute when anyone can prove the price; the fill is wherever the pool is.",
        "<b>Keepers</b> watch off chain and can be late, down or beaten to the pool.",
        "<b>Manual exits</b> are the most reliable and the least likely to happen when the market is moving.",
      ],
    },
    sections: [
      {
        h2: "Why exits are harder than entries",
        blocks: [
          { p: "An entry only needs a market to exist. An exit needs the market to still exist at the moment you want it: the pool must have depth, the token must be transferable, and the transaction must land. Every one of those is a condition a stop cannot control." },
          { p: "Entries also happen when you are calm and the chart is interesting. Exits happen when the chart is doing something unpleasant, which is exactly when the pool is thinnest and the network is busiest." },
          { note: "That asymmetry is why the mechanism matters more than the level. A slightly worse level with a working mechanism beats a perfect level that never fires." },
        ],
      },
      {
        h2: "The three mechanisms",
        blocks: [
          { table: { head: ["Mechanism", "How it fires", "Main failure"], rows: [
            ["On-chain conditional", "A program checks a price feed and executes", "The fill is at whatever the pool offers; feed lag"],
            ["Off-chain keeper", "A service watches and submits a swap", "Late, offline, or outbid; needs custody"],
            ["Manual", "You watch and sell", "You are asleep, or you hesitate"],
          ] } },
          { p: "The on-chain version is the closest to a real stop, and it still is not one: the program cannot hold a price, it can only act when the price is already there. The keeper version is what most bots sell, and its quality is the quality of its infrastructure. The manual version is the only one with no dependency and the only one that fails at 3 a.m." },
        ],
      },
      {
        h2: "What each exit really costs",
        blocks: [
          { p: "Every exit pays the pool fee, the priority fee and the price impact of its own size. On a thin pool the impact is the largest of the three, and it grows exactly when the exit is needed, because selling moves the price down as it fills." },
          { ul: [
            "<b>Slippage limit</b>: too tight and the exit reverts, paying a fee and leaving the position open.",
            "<b>Priority fee</b>: too low and the transaction misses the block while the price keeps falling.",
            "<b>Partial exits</b>: selling half at the level and half later spreads the impact and keeps a position if the level was noise.",
          ] },
          { fine: "A stop that fires into a $30k pool with a $3,000 position is not an exit at a price, it is a decision to take whatever the curve offers. Size the position so the exit is possible." },
        ],
      },
      {
        h2: "Designing a rule you can execute",
        blocks: [
          { ol: [
            "<b>Write the rule in one sentence</b>: the condition, the size and the mechanism. \"Sell half if the price closes below X, using the terminal manually, within an hour\" is executable; \"sell if it looks bad\" is not.",
            "<b>Check the mechanism first.</b> If it is a keeper, find out its polling interval and what it does on failure. If on-chain, find out where its price comes from.",
            "<b>Size for the exit.</b> Compare the position with the sell-side depth at the trigger price. If the exit is a large fraction of the pool, the rule is not implementable.",
            "<b>Paper-trade it.</b> Run the rule in a simulated account for a week and compare with what you would have done by hand. The gap is the value of the mechanism, measured.",
          ] },
        ],
      },
      {
        h2: "Take profit is the same problem",
        blocks: [
          { p: "A target has the same execution problem as a stop, with one advantage: you are selling into strength, when the pool is usually deeper and the priority fee competition is lower. And one disadvantage: the moment a target hits is often the moment a run begins, and the discipline that sets the target is the discipline that misses the rest." },
          { p: "The practical answer is scaling: sell a portion at the target, move the stop to break even on the rest, and accept that both decisions are approximations. A single all-or-nothing target converts a rule into a bet on one number." },
          { warn: "A take profit does not protect against a token that goes to zero before it triggers, and a stop does not protect against a token that gaps below it. Both are attempts to shape a distribution you cannot control." },
        ],
      },
      {
        h2: "What no exit rule can fix",
        blocks: [
          { p: "It cannot fix a sell block. A frozen account or a transfer hook rejects the transfer before the price matters. It cannot fix a withdrawn pool either: with no liquidity, there is nothing to sell into." },
          { p: "It cannot fix a position that was too large for the market. The exit rule is the second half of position sizing, and sizing is the part that decides whether an exit exists at all." },
          { fine: "Test the mechanism on a small position before you trust it with a large one. The cost of the test is a fee; the cost of discovering the failure during a real exit is the position." },
        ],
      },
    ],
    howto: {
      name: "Test an exit rule before you rely on it",
      description: "Five steps from writing the rule to trusting the mechanism.",
      totalTime: "PT10M",
      steps: [
        { name: "Write the rule in one sentence", text: "Name the condition, the size and the mechanism. A rule you cannot state in a sentence is not a rule, it is a mood." },
        { name: "Identify the executor", text: "Decide whether an on-chain program, a keeper or your own hand will execute. Read the documentation for anything you do not control." },
        { name: "Measure the failure path", text: "Find out what happens when the sell reverts or the keeper is late. A stop that silently fails is worse than no stop, because it changes how you size." },
        { name: "Compare with depth", text: "Simulate the sell at the trigger price. If your size is large against the pool, the realistic trigger is lower than the one you wrote." },
        { name: "Paper-trade the rule", text: "Run it in the simulated arena for a week and compare the result with a manual exit. The difference is the mechanism's real cost." },
      ],
    },
    toolsHead: "The free reads behind this guide",
    toolsIntro: "The simulator and the arena are the two places to test an exit without a position on the line.",
    tools: [
      ["Sell-impact simulator", "What your exit would fill at, before you need it.", "/#scanPanel"],
      ["$10,000 paper arena", "Run the rule for a week with no money at risk.", "https://autocatsol.com/#arena"],
      ["Stop loss glossary term", "The mechanism and its three implementations.", "/glossary/stop-loss.html"],
      ["Slippage glossary term", "The setting that decides fill or revert.", "/glossary/slippage.html"],
    ],
    faq: [
      ["Can I place a real stop loss on Solana?", "Only through a mechanism that watches the price: an on-chain conditional program, an off-chain keeper or your own hand. A pool has no order book, so nothing rests there. The closest to a real stop is an on-chain condition, and even that executes at the pool's price rather than holding your level."],
      ["Why did my stop loss not sell?", "The usual causes are a reverted swap — slippage too tight or the pool moved — and a keeper that was not running or was outbid. A frozen account or a transfer hook blocks the sale itself. Read the failed transaction before changing the rule."],
      ["Is a limit order better than a stop loss?", "They answer different questions. A limit order names the price you are willing to trade at and may never fill; a stop guarantees an attempt to exit and not a price. For protecting a position you want the attempt; for entering at a price you want the limit."],
      ["Should I take profit all at once?", "Scaling usually executes better: a portion at the target, a stop to break even on the rest. A single target turns the rule into a bet on one number, and on a thin pool the exit at that number may be far from it."],
    ],
    seeAlso: ["calculate-amm-slippage-before-selling", "paper-trading-solana-memecoins", "solana-priority-fee-and-jito-tip"],
  },
];

module.exports = { GUIDES3 };
