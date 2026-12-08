/* =====================================================================
   Glossary batch 6 — terms 56 to 60.

   Supply and wallet forensics plus two Solana account-model terms:
   holder concentration, stop losses, order-book DEXes, vanity addresses
   and program-derived addresses.
   ===================================================================== */
"use strict";

const TERMS6 = [
  /* ==================================================================
     56 · Holder concentration
     ================================================================== */
  {
    slug: "holder-concentration",
    term: "Holder Concentration",
    short: "Holder concentration",
    title: "Holder Concentration: Reading the Distribution Behind the Float",
    desc: "Holder concentration is how much supply sits with the largest wallets. Which wallets to exclude, why the pool is not a holder, and what a concentrated float means for your exit.",
    keywords: "holder concentration, top holders solana, token distribution check, supply concentration, top 10 holders meaning, solana holder analysis",
    eyebrow: "Glossary 56 · Supply forensics",
    h1: "Holder concentration",
    lede: "Every token page shows a holder list. The number that matters is not how many wallets there are but how much supply the largest few control once the pool, the exchanges and the market makers are taken out. That adjusted figure is what tells you how many sellers stand between you and your exit.",
    definition: "Holder concentration is the share of a token's circulating supply held by its largest wallets, measured after excluding accounts that are not free to sell, such as liquidity pools and exchange vaults.",
    quick: {
      head: "If you only check one thing, take the pool out of the top-holder list",
      lines: [
        "<b>The pool is not a holder.</b> Its balance is liquidity, and counting it makes every token look concentrated.",
        "<b>Exchange vaults are pooled customer funds</b>, not one person's position, though they can be sold at any moment.",
        "<b>What remains after those exclusions is the overhang</b>: wallets that can sell into your buy.",
        "<b>Count wallets in time as well as in size.</b> Ten wallets funded in one batch are one hand, not ten holders.",
      ],
    },
    sections: [
      {
        h2: "Why the raw list misleads",
        blocks: [
          { p: "The holder list is sorted by balance, and the largest balance is almost always a pool's token account. The second largest is often an exchange's vault holding customer deposits. On a new token, those two can be most of the supply, so the list looks terrifying while the free float is spread among hundreds of wallets." },
          { p: "The opposite distortion is more dangerous. A token can show many holders because a bundle split one position across dust wallets, so the count looks healthy while one group controls the supply. Concentration is a question about control, not about how many addresses exist." },
          { note: "The two numbers worth writing down are the top-five share excluding the pool, and the largest single wallet that is not a pool or exchange. Everything else is commentary." },
        ],
      },
      {
        h2: "Which accounts to exclude",
        blocks: [
          { table: { head: ["Account", "Exclude?", "Why"], rows: [
            ["The AMM pool's token account", "Yes", "It is liquidity, and its balance is sold only through trading"],
            ["Exchange deposit vaults", "Yes, but note them", "Customer funds, sellable at any time but not one person's decision"],
            ["Lock or vesting programs", "Yes, with the unlock date", "Not sellable until the program releases them"],
            ["Burn addresses", "Yes", "No key exists, so the balance cannot move"],
            ["Everything else", "No", "These are the wallets that decide your exit"],
          ] } },
          { p: "The exceptions are the interesting cases. A locked allocation is not a seller today but becomes one on a date; an exchange vault is not one holder but is a permanent source of sell pressure. Excluding them from the concentration number without noting them hides the risk you most need to date." },
        ],
      },
      {
        h2: "Concentration and the exit",
        blocks: [
          { p: "Concentration matters because it converts into selling. A wallet holding 8% of supply in a token with a deep pool can exit over time; the same wallet in a shallow pool is most of the sell side. The question is not the percentage alone but the percentage measured against depth." },
          { ul: [
            "<b>Compute the exit</b>: take the top wallet's share of supply, multiply by the price, and compare it with the pool's SOL side. If it is more than a few percent, that one seller can move the price materially.",
            "<b>Check the wallet's history</b>: has it sold part of this position before? A wallet that has been trimming is a wallet that will trim again.",
            "<b>Check the wallet's funding</b>: a top holder funded by the deployer is part of the launch, not a buyer who chose the token.",
          ] },
          { p: "A concentrated token is not uninvestable. It is a token where the exit is controlled by somebody else's decision, which is a different risk profile from a distributed float and should change your size rather than only your mood." },
        ],
      },
      {
        h2: "How a bundle hides in the list",
        blocks: [
          { p: "Splitting a position across twenty wallets produces a holder list with no large holders and a supply that one group controls. The signals that expose it are the ones a funding trace reads: the same first fee payer, the same buy sizes, buys in the same slot, and transfers between the wallets after the launch." },
          { p: "That is why concentration should be read alongside the cluster view. The top-five number answers how much one wallet holds; the cluster view answers how much one hand holds. On a bundled launch the second number can be five times the first." },
          { fine: "AutoCat prints both: the top-holder share with the pool excluded, and the insider networks with their remaining holdings. The gap between them is the bundling." },
        ],
      },
      {
        h2: "What concentration cannot tell you",
        blocks: [
          { p: "It cannot tell you when a holder will sell. A concentrated float can sit for months, and a distributed float can sell all at once in a panic. Concentration is a measure of potential, not of intent." },
          { p: "It also cannot see off-chain arrangements. Tokens held by a market maker under an agreement, or borrowed for a campaign, appear as ordinary wallets. The number is a reading of the chain, and the chain does not record promises." },
          { warn: "Never treat a low concentration number as safety on its own. A token with a wide float and an open mint authority can be diluted into the same distribution in one transaction." },
        ],
      },
    ],
    verify: {
      name: "Measure the concentration that matters",
      intro: "Four reads that turn a holder list into an exit estimate.",
      steps: [
        ["Open the holder list", "Sort by balance and identify the top accounts. Mark which are pools, exchange vaults, lock programs or burn addresses."],
        ["Exclude and recount", "Remove the pools and burns, note the exchange vaults separately, and compute the top-five share of what remains. That is the free float's concentration."],
        ["Read the largest free wallet", "Open its history: first funding, buy timing, and whether it has sold before. A deployer-funded wallet is part of the launch."],
        ["Compare with depth", "Translate the largest wallet's holding into a sell size and compare it with the pool's SOL side. If one sale moves the price materially, size your position for that."],
      ],
    },
    tools: [
      ["176-tool terminal", "Top holders, insider networks and pool depth", "https://autocatsol.com/"],
      ["Bundler", "How one hand becomes many holders", "/glossary/bundler.html"],
      ["Liquidity depth", "The other half of the exit calculation", "/glossary/liquidity-depth.html"],
      ["Insider wallet", "The top holders that came with the launch", "/glossary/insider-wallet.html"],
    ],
    related: ["bundler", "liquidity-depth", "insider-wallet"],
    faq: [
      ["Should the liquidity pool count as a holder?", "No. The pool's token account holds liquidity, and that balance is only sold through trades at the pool's price. Including it makes every token look concentrated and hides the wallets that can actually dump. List it, then exclude it from the concentration number."],
      ["What is a healthy top-holder percentage?", "There is no universal number, because it depends on depth. A top-five share of 25% in a token with a deep pool can be absorbed; 25% in a $30k pool is most of the sell side. The useful test is whether the largest holders' positions are large relative to the pool, not whether the percentage crosses a line."],
      ["Why do exchange wallets appear as top holders?", "Because exchanges hold customer deposits in a small number of vault accounts. That balance belongs to many people and can be withdrawn or sold at any time, so it is real sell pressure but not one person's decision. Note it separately rather than treating it as a whale."],
      ["Can concentration change after I buy?", "Yes, with every trade. Holders sell, new wallets buy, and a bundle can move tokens between its own wallets without changing the total it controls. Re-read the list before you exit rather than relying on the reading you took at entry."],
    ],
  },

  /* ==================================================================
     57 · Stop loss
     ================================================================== */
  {
    slug: "stop-loss",
    term: "Stop Loss",
    short: "Stop loss",
    title: "Stop Loss on Solana: Why the Button Is Not a Resting Order",
    desc: "A stop loss is a conditional exit. On an AMM there is no resting order to hold it, so something has to watch the price. What actually executes, and where it fails.",
    keywords: "stop loss solana, stop loss crypto, automatic sell solana, stop loss bot, trailing stop solana, limit order vs stop loss",
    eyebrow: "Glossary 57 · Trading method",
    h1: "Stop loss",
    lede: "A stop loss is a rule: sell if the price falls to here. On an exchange the rule rests in a matching engine. On a Solana AMM it does not — something has to watch the price and send a transaction, and that something can be late, expensive or absent.",
    definition: "A stop loss is a pre-set instruction to exit a position once the price falls to a chosen level, executed either by an exchange, an on-chain program with a price condition, or an off-chain service that watches the market.",
    quick: {
      head: "If you only check one thing, find out who executes the stop",
      lines: [
        "<b>On an AMM, nothing rests.</b> The pool has no order book, so a stop needs a keeper, a conditional program or your own hand.",
        "<b>Execution is not free</b>: a stop that fires in a fast market pays slippage and priority fees at the worst moment.",
        "<b>A stop that is visible can be run</b>: a price level everyone knows is a level bots trade toward.",
        "<b>A stop is a plan, not a guarantee</b>; on a token that gaps, the fill is wherever the pool is next.",
      ],
    },
    sections: [
      {
        h2: "What a stop loss actually is on Solana",
        blocks: [
          { p: "A stop loss is not a mechanism; it is an intention with a price in it. What turns it into an action is one of three things: an on-chain program that escrows your tokens and lets anyone trigger the sale at a verifiable price, an off-chain keeper that watches and submits the swap, or you, watching and pressing sell." },
          { p: "The first is the closest to a real conditional order and exists on Solana in a few designs. The second is what most trading bots sell, and it depends on the service's uptime, its polling interval and its transaction landing. The third is the most reliable and the least practical." },
          { note: "Before trusting a stop, ask what happens if the price moves through your level in one candle. A keeper that checks every ten seconds will fill somewhere below the level; an on-chain condition will fill at the first price that satisfies it, which may also be below." },
        ],
      },
      {
        h2: "Why the fill is worse than the level",
        blocks: [
          { p: "A stop is a market order once triggered: it takes whatever liquidity is there. On a thin pool, the act of selling moves the price down as it fills, so the average fill is below the trigger. On a crowded exit, everyone's stop fires at once and the pool absorbs them in sequence." },
          { p: "During a fast move the gap is wider than the slippage setting you chose, and the transaction reverts instead of filling. That is the worst outcome: the stop fires, the trade fails, the fee is paid and the position is still open and lower." },
          { ul: [
            "<b>Use a slippage limit wide enough to fill</b> in the volatility you expect, or accept the revert.",
            "<b>Set priority fees high enough to land</b>, because the moment a stop is needed is the moment the chain is busy.",
            "<b>Prefer partial exits</b>: selling half at the level and half later reduces the impact of a single bad fill.",
          ] },
        ],
      },
      {
        h2: "The level everyone can see",
        blocks: [
          { p: "A stop at an obvious round number is a level other traders know about. Market makers and bots can push the price toward clustered stops to trigger them and buy the resulting sells, which is a legitimate strategy and a cost you pay for using a predictable rule." },
          { p: "That does not make stops useless; it makes their placement part of the risk. A level a few percent away from a round number, or a rule based on structure rather than a single price, is harder to trade against." },
          { fine: "On a token with a $40k pool, any stop large enough to matter is visible to anyone reading the chain, because the position itself is visible. There is no private exit on a public ledger." },
        ],
      },
      {
        h2: "Stops, trailing stops and take profits",
        blocks: [
          { table: { head: ["Rule", "What it does", "Failure mode"], rows: [
            ["Fixed stop", "Sells at a chosen price", "Gaps through it; fills lower"],
            ["Trailing stop", "Raises the level as the price rises", "Whipsaws on volatility, sells the flat part"],
            ["Take profit", "Sells at a target", "Leaves the rest of a run on the table"],
            ["Time stop", "Exits after a set period", "Ignores whether the thesis played out"],
            ["Break-even stop", "Exits at entry after a rise", "Triggered by noise on a volatile pair"],
          ] } },
          { p: "All of them are the same mechanism with a different rule. The choice between them matters less than whether the mechanism can execute: a perfect rule with a keeper that misses is worse than a rough rule executed by hand." },
        ],
      },
      {
        h2: "What a stop cannot protect you from",
        blocks: [
          { p: "It cannot protect you from a sell block. If the token's freeze authority is used or a transfer hook rejects your sell, no stop fires because the transfer itself fails. The permission is checked before the price is." },
          { p: "It cannot protect you from a pool withdrawal. If the LP leaves, there is no liquidity to sell into and the transaction fails or fills at a ruinous price. A stop presumes a market; the market can end." },
          { warn: "A stop loss on a token you would not otherwise hold is not risk management, it is a bet with an exit plan. The plan is worth having, and it does not change what the bet is." },
        ],
      },
    ],
    verify: {
      name: "Test a stop before you rely on it",
      intro: "Four checks, all of which can be done on a small size.",
      steps: [
        ["Identify the executor", "Read whether the stop is an on-chain condition, a keeper or manual. If the interface does not say, assume a keeper and check its documentation."],
        ["Measure the latency", "Place a small stop at a level the price will reach and time the fill against the trigger. The difference is the latency cost in price and seconds."],
        ["Check the failure path", "Ask what happens if the sell reverts: does the service retry, raise priority fees, or leave the position open? A stop that silently fails is worse than none."],
        ["Read the pool depth at your size", "Simulate the sell at the trigger price. If the position is large against the pool, the stop's real level is lower than the one you set."],
      ],
    },
    tools: [
      ["$10,000 paper arena", "Test stop rules without a loss", "https://autocatsol.com/#arena"],
      ["176-tool terminal", "Depth and impact for the sell a stop would send", "https://autocatsol.com/"],
      ["Slippage", "The setting that decides fill or revert", "/glossary/slippage.html"],
      ["Limit vs market", "Why a stop is a market order in disguise", "/glossary/limit-order-vs-market.html"],
    ],
    related: ["slippage", "limit-order-vs-market", "price-impact"],
    faq: [
      ["Can I set a real stop loss on a Solana token?", "Only through a mechanism that watches the price. An AMM pool has no order book, so nothing rests there. On-chain conditional programs and off-chain keepers both exist and both execute after the price has moved, which means the fill is below the level you set."],
      ["Why did my stop loss not execute?", "The most common reasons are a reverted swap — slippage too tight, or the pool moved — and a keeper that was not running or was too slow. Freeze authorities and transfer hooks also block the sale itself. Read the failed transaction before changing the level."],
      ["Is a stop loss better than a limit order?", "They answer different questions. A limit order names the price you are willing to trade at and may never fill; a stop loss guarantees an attempt to exit and does not guarantee a price. For risk management you want the attempt; for entry you want the price."],
      ["Do stop losses work on memecoins?", "They fire, but the fill is unreliable because the pool is thin and the move that triggers them is the move that empties the liquidity. Partial exits and smaller positions are more reliable than a tight stop on a token with a small pool."],
    ],
  },

  /* ==================================================================
     58 · Order book DEX
     ================================================================== */
  {
    slug: "order-book-dex",
    term: "Order-Book DEX",
    short: "Order-book DEX",
    title: "Order-Book DEX on Solana: OpenBook, Depth and What It Still Does",
    desc: "An order-book DEX lets orders rest on chain instead of against a pool. What OpenBook is, why AMMs took most of the volume, and when a real book matters.",
    keywords: "order book dex, openbook solana, serum dex, clob solana, on chain order book, order book vs amm",
    eyebrow: "Glossary 58 · Market structure",
    h1: "Order-book DEX",
    lede: "An order-book DEX is a central limit order book where every bid and ask is an on-chain account. It is the only kind of Solana market where an order can wait for a price instead of trading against a formula — which is why professional flow still uses one, even though most retail volume never touches it.",
    definition: "An order-book DEX is a decentralised exchange that keeps a central limit order book on chain, where makers place resting orders and takers trade against the best available price.",
    quick: {
      head: "If you only check one thing, read the depth on both sides",
      lines: [
        "<b>Orders rest</b>: a bid stays in the book until it is filled or cancelled, unlike a pool where every trade is immediate.",
        "<b>Depth is visible before you trade</b>, side by side, in a way a pool's curve only implies.",
        "<b>The book can be empty</b>. An AMM always quotes; a book quotes only where makers are present.",
        "<b>On Solana the book is a program</b>, and its market accounts are public, so the whole book is auditable.",
      ],
    },
    sections: [
      {
        h2: "What an order book is on chain",
        blocks: [
          { p: "A central limit order book program holds, for each market, a set of accounts representing bids and asks, usually as a tree or a slab of price levels. Makers deposit the asset and place an order; takers cross the spread and the program settles both sides atomically." },
          { p: "On Solana the best-known implementation is OpenBook, which grew out of Serum after its stewardship changed. Markets exist for SOL, major tokens and some memecoins, and the book's accounts can be read directly rather than inferred from a pool's reserves." },
          { note: "A book and an AMM are not rivals so much as different tools: the book is where a resting price can exist, the pool is where an immediate trade always can." },
        ],
      },
      {
        h2: "Why AMMs took the volume",
        blocks: [
          { p: "A pool needs no counterparty. On a new token there are no makers, so a book is empty and a pool is the only market that can exist at launch. That is why almost every memecoin trades on a pool: liquidity provision is passive and permissionless, while market making is active and capital-hungry." },
          { p: "Pools also hide the mechanics from the user. A swap has one number and one confirmation; a book order has a price, a size, a side and a queue position. For most retail flow that simplicity is the product." },
          { ul: [
            "<b>Pool fees</b> are a flat percentage per trade; <b>book fees</b> can differ for makers and takers.",
            "<b>Pool depth</b> is whatever the LP deposited; <b>book depth</b> is whatever makers are willing to rest.",
            "<b>Pool price</b> is a formula; <b>book price</b> is the last crossing, which can sit away from the pool price.",
          ] },
        ],
      },
      {
        h2: "When the book matters",
        blocks: [
          { p: "For a large trade in a liquid pair, the book tells you what you are actually crossing: each level's size and price, in order. A pool gives you an average price that hides the same information inside a curve. If you are choosing between venues, the book is the more honest of the two." },
          { p: "The book also matters for arbitrage. When the book's price and a pool's price diverge, someone can trade between them, and that activity is what keeps the two roughly aligned. A pool with no book nearby is priced only by its own curve." },
          { fine: "For memecoins, the book is usually irrelevant because there is no market for them. Reading a book that does not exist is a common way to conclude a token has no liquidity when the truth is that its market is a pool." },
        ],
      },
      {
        h2: "Reading a book in a minute",
        blocks: [
          { ol: [
            "<b>Open the market account</b> for the pair and read the bids and asks. Note the best price on each side and the spread between them.",
            "<b>Add up the depth within your slippage tolerance.</b> That sum is what your order can fill before it moves the price.",
            "<b>Look for walls and gaps</b>: a large order at one level can be withdrawn at any moment, and a gap means the next price is far away.",
            "<b>Compare with the pool.</b> If the pool quotes better, the book is not the venue; if the book is deeper, the pool's impact was the thing to avoid.",
          ] },
        ],
      },
      {
        h2: "What a book cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the resting orders will stay. A maker can cancel at any time, and a wall that looks like support can disappear as your order approaches it. Unlike a pool, the book's depth has no deposit behind it." },
          { p: "It also cannot tell you the token is safe. A book market can be created for a token with an open mint authority, and the orders above your buy are other people's exits, not a promise of value." },
          { warn: "On a thin book, a market order can cross several levels and fill far worse than the best quote. Always price the whole order, not the top of the book." },
        ],
      },
    ],
    verify: {
      name: "Read an order book before you trade it",
      intro: "Four reads on the market account, all public.",
      steps: [
        ["Open the market", "Find the market address for the pair and open it on an explorer or a book viewer. Confirm which program owns it."],
        ["Read the best bid and ask", "Note the spread. A wide spread is a cost you pay on entry and exit, before any price move."],
        ["Sum the depth to your limit", "Add the sizes at each level within the move you are willing to accept. That is your real capacity at that price."],
        ["Compare with the pool quote", "Price the same size against the deepest pool. Take whichever venue fills better after fees, and note that the book's depth can vanish while the pool's cannot be withdrawn mid-trade."],
      ],
    },
    tools: [
      ["176-tool terminal", "Pool depth and price impact beside the book", "https://autocatsol.com/"],
      ["Limit vs market", "The order types a book makes possible", "/glossary/limit-order-vs-market.html"],
      ["Liquidity pool", "The venue most memecoins actually use", "/glossary/liquidity-pool.html"],
      ["Wash trading", "Why book volume needs reading, not counting", "/glossary/wash-trading.html"],
    ],
    related: ["limit-order-vs-market", "liquidity-pool", "wash-trading"],
    faq: [
      ["Is there an order-book DEX on Solana?", "Yes. OpenBook is the main central limit order book program, descended from Serum, and several interfaces trade against it. Most memecoin volume does not go through it because new tokens have no makers to fill a book."],
      ["Why do new tokens not trade on an order book?", "Because a book needs makers who are willing to rest capital at a price. A new token has no such market makers, so the only way to trade it is against a pool that someone deposited. That is why launchpads and AMMs are where new tokens live."],
      ["What is the difference between a limit order on a book and in a wallet?", "On a book the order is a resting account that anyone can trade against, and it fills even if you are offline. In a wallet it is usually a keeper watching the price off chain, which fills only if the service is running and beats other trades to the pool."],
      ["Can I see who placed an order?", "The order account has an owner address, so the wallet that placed it is visible, though a maker may use many wallets. The size and price are public. What is not public is intent, which is why a wall is evidence and not a promise."],
    ],
  },

  /* ==================================================================
     59 · Vanity address
     ================================================================== */
  {
    slug: "vanity-address",
    term: "Vanity Address",
    short: "Vanity address",
    title: "Vanity Address: Pretty Prefixes and the Key You Did Not Generate",
    desc: "A vanity address is a Solana address with a chosen prefix or suffix, found by brute force. Why a generated-for-you address is a custody risk and how to check one.",
    keywords: "vanity address, solana vanity address, vanity keypair, custom solana address, vanity address safe, address generator risk",
    eyebrow: "Glossary 59 · Wallet security",
    h1: "Vanity address",
    lede: "A vanity address is an ordinary keypair whose public key happens to start or end with letters you chose. Generating one is brute force: try keys until one matches. The mechanics are harmless, and the market around them is not, because whoever generates a keypair knows its private key unless they delete it.",
    definition: "A vanity address is a cryptocurrency address containing a chosen sequence of characters, produced by generating keypairs until one has the desired pattern in its public key.",
    quick: {
      head: "If you only check one thing, generate the key yourself",
      lines: [
        "<b>The address is not special</b>: it is a normal keypair whose public key has a pattern. It has no extra permissions.",
        "<b>Length costs time</b>: each extra character multiplies the work, so long patterns are either slow or expensive.",
        "<b>A service that generated your key knows it</b>, unless it proves it deleted it — and it cannot prove that.",
        "<b>Patterns are a phishing surface</b>: an address that starts with four familiar characters is easy to fake with a different ending.",
      ],
    },
    sections: [
      {
        h2: "How a vanity address is made",
        blocks: [
          { p: "A Solana address is a base58 encoding of a 32-byte public key. Generating a keypair is cheap, so the way to get a chosen pattern is to generate many and keep the one that matches. Each additional matching character multiplies the expected number of attempts by about 58." },
          { p: "That arithmetic is why a two or three character prefix is a moment's work and a six character prefix is a project. Tools do this locally, in a browser or a CLI, and there is nothing wrong with the technique: the output is a normal keypair." },
          { note: "The private key is produced at the same moment as the public key. A generator that runs on someone else's server has both, and the only question is whether it kept a copy." },
        ],
      },
      {
        h2: "Where the risk actually is",
        blocks: [
          { p: "If you generate the keypair yourself and never expose the seed, a vanity address is exactly as safe as any other. The technique adds no permission and no attack surface." },
          { p: "If a service generates it for you, the service had the private key. That is a custody decision disguised as a branding decision, and no amount of attestation changes the fact that the key existed somewhere else. The safe version of the service is one that runs in your browser and never transmits the key, which is checkable by reading the page's code or by disconnecting the network during generation." },
          { ul: [
            "<b>Self-generated, key never leaves the device</b>: normal risk.",
            "<b>Browser-generated with the page's own code</b>: normal risk if the page is genuine and not a lookalike.",
            "<b>Service-generated and emailed or shown to you</b>: the service has your key.",
            "<b>Bought or gifted address</b>: assume the seller has the key.",
          ] },
        ],
      },
      {
        h2: "The phishing angle",
        blocks: [
          { p: "Vanity addresses are useful to scammers for the opposite reason they are useful to owners: people recognise the start of an address and stop reading the end. A generator can produce an address that shares a four or five character prefix with a wallet you send to regularly, and a poisoned history entry can then make your next transfer land in the wrong place." },
          { p: "That is address poisoning, and vanity generation makes it cheap. The defence is mechanical: copy addresses from a saved contact, check the last four characters as well as the first four, and never pick an address out of a transaction history." },
          { fine: "If you use a vanity address yourself, know that your friends are reading a pattern, which makes both the legitimate address and the fake one easier to confuse. The pattern is a convenience for you and a hint for anyone copying it." },
        ],
      },
      {
        h2: "Checking a vanity address before you use it",
        blocks: [
          { ol: [
            "<b>Read the whole address, not the pattern.</b> Copy it from the source and compare the first four and last four characters with what you expect.",
            "<b>Ask who generated it.</b> If the answer is a service, treat the wallet as shared custody and keep nothing of value in it.",
            "<b>Check the wallet is fresh.</b> An address with existing history that you did not create is not yours, however nice the pattern.",
            "<b>Test with a small transfer.</b> A trivial amount confirms the address and the chain before the real one." ] },
        ],
      },
      {
        h2: "What a vanity address does not do",
        blocks: [
          { p: "It does not add security, reputation or legitimacy. A token deployer with a vanity mint address has spent compute on branding, not on safety, and a project that advertises a pretty address is telling you what it values." },
          { p: "It does not make transfers safe from poisoning either. The pattern that helps you recognise an address is the same pattern a copy uses, so recognition is exactly the habit to avoid relying on." },
          { warn: "Never import a keypair you did not generate into a wallet holding real funds. The pattern is public and permanent, the key is not, and a leaked vanity key is a wallet anyone can open." },
        ],
      },
    ],
    verify: {
      name: "Check a vanity address before you trust it",
      intro: "Four checks that take a minute and cover the realistic failures.",
      steps: [
        ["Compare both ends", "Read the first four and last four characters against your saved record. Matching the prefix alone is what a poisoning attack relies on."],
        ["Ask how the key was made", "If someone else generated it, assume they hold the key. Keep only an amount you would hand over, and move anything real to a key you generated yourself."],
        ["Check the history", "Open the address on an explorer. Existing transactions you did not send mean it is not a fresh wallet and someone else has used it."],
        ["Send a test amount", "Transfer a trivial amount first and confirm it arrives. It costs a fee and catches a wrong address before the real transfer."],
      ],
    },
    tools: [
      ["176-tool terminal", "Wallet and token reads before you move funds", "https://autocatsol.com/"],
      ["Address poisoning", "The attack that exploits a familiar prefix", "/glossary/address-poisoning.html"],
      ["Blind signing", "The other way a wallet gets emptied", "/glossary/blind-signing.html"],
      ["Fresh wallet", "Why a new address is not automatically safe", "/glossary/fresh-wallet.html"],
    ],
    related: ["address-poisoning", "blind-signing", "fresh-wallet"],
    faq: [
      ["Are vanity addresses safe?", "A vanity address you generated yourself with a tool that never transmitted the key is as safe as any other wallet. One generated by a service is only as safe as that service's promise to delete the key, which you cannot verify. The pattern changes nothing about the cryptography."],
      ["How long does it take to generate a vanity address?", "A one or two character prefix takes seconds on a laptop; each additional character multiplies the expected work by roughly 58. A six character prefix is hours of compute, and longer patterns are usually sold as a service — which is where the custody question starts."],
      ["Can a vanity address be stolen?", "Only if someone has the private key. The address itself is public and cannot be stolen; a key generated by a third party can be used by that third party at any time, which is why a bought address should never hold funds."],
      ["Why do scammers use vanity addresses?", "Because people recognise the beginning of an address and stop reading. A generated address sharing a prefix with one you use can sit in your transaction history and be picked by mistake on your next transfer. The defence is to copy from a saved list and read both ends."],
    ],
  },

  /* ==================================================================
     60 · Program-derived address
     ================================================================== */
  {
    slug: "program-derived-address",
    term: "Program-Derived Address (PDA)",
    short: "Program-derived address",
    title: "Program-Derived Address: The Vault No Person Can Sign For",
    desc: "A program-derived address is an address computed from a program id and seeds, with no private key. How pools hold funds, why a PDA cannot be drained by a wallet, and what to read.",
    keywords: "program derived address, pda solana, solana pda explained, program owned account, solana vault address, pda vs keypair",
    eyebrow: "Glossary 60 · Solana internals",
    h1: "Program-derived address",
    lede: "A program-derived address is an address that no one holds a key for. It is computed from a program's id and some seeds, and only that program can sign for it, because the runtime accepts its signature by construction. This is how a pool can hold funds that no administrator can simply withdraw.",
    definition: "A program-derived address is a Solana account address derived deterministically from a program id and a set of seeds, which has no corresponding private key and can only be signed for by the program that derived it.",
    quick: {
      head: "If you only check one thing, look at who owns the vault",
      lines: [
        "<b>No private key exists</b>, so no wallet can sign a transfer out of a PDA; the program does it with a derived signature.",
        "<b>PDAs are how programs hold assets</b>: pool reserves, vaults, escrows and token accounts are usually PDAs.",
        "<b>The security is the program's</b>, not the address's: if the program can be upgraded to move funds, the PDA moves with it.",
        "<b>A PDA address is a vault address, not a person</b>: checking that a pool's authority is a PDA is a real safety signal, checking its balance is not.",
      ],
    },
    sections: [
      {
        h2: "How a PDA is computed",
        blocks: [
          { p: "A program derives an address by hashing its own program id together with a list of seeds the program chooses. If the result is a valid ed25519 public key, the program hashes again with a bump seed until it finds one that is not. The final result is an address off the ed25519 curve, which is why no private key can exist for it." },
          { p: "Because the derivation is deterministic, anyone can compute the same address from the program id and the seeds. That is how a pool's reserve account can be found without a registry: the seeds are known, the program is known, and the address follows." },
          { note: "The runtime lets a program sign for its own PDAs during an invocation. No transaction can carry that signature from outside, so a PDA is only spendable through the program's own instructions." },
        ],
      },
      {
        h2: "Why this matters for a trader",
        blocks: [
          { p: "Every AMM pool you trade against holds its reserves in PDAs, and its authority over the LP mint is usually a PDA too. That is a structural difference from a wallet-owned pool: there is no key to phish and no owner who can click withdraw." },
          { p: "It also shapes what a \"locked\" or \"burned\" LP means. Sending LP tokens to a PDA with no instruction to withdraw them is effectively a burn; sending them to a program that can release them on a schedule is a lock. The address type tells you which is possible." },
          { table: { head: ["Account type", "Who can move the funds", "Typical use"], rows: [
            ["Wallet-owned", "Whoever holds the private key", "Personal funds, hot wallets, some LP positions"],
            ["PDA", "Only the owning program's instructions", "Pool reserves, vaults, escrows, LP mint authority"],
            ["Multisig", "A threshold of signers through a program", "Treasuries, admin keys"],
            ["Token account owned by a PDA", "The program that owns the wallet", "Pool token reserves"],
          ] } },
        ],
      },
      {
        h2: "The security is in the program",
        blocks: [
          { p: "A PDA removes the risk of a stolen key and replaces it with the risk of a program that can be told to pay out. If the program has an upgrade authority in a single wallet, that wallet can deploy code that transfers the PDA's tokens, and the PDA will sign because the program asked." },
          { p: "So the useful reads are two: is the vault a PDA (no key), and does the owning program have a live upgrade authority? The first is a check on key custody; the second is the check that actually decides whether the funds can move." },
          { ul: [
            "<b>Program upgrade authority set to none</b>: the code is fixed and the PDA's rules are as deployed.",
            "<b>Upgrade authority held by a multisig</b>: the rules can change with enough signatures.",
            "<b>Upgrade authority held by one wallet</b>: the rules can change at that wallet's discretion.",
          ] },
        ],
      },
      {
        h2: "Reading a PDA on an explorer",
        blocks: [
          { ol: [
            "<b>Look at the owner field</b> of the vault account. A program id means it is program-controlled; a system-program wallet address with a keypair is not.",
            "<b>Check whether the address is on the ed25519 curve</b>. Explorers and tools usually label PDAs; a derived address has no key and cannot be imported into a wallet.",
            "<b>Read the owning program's upgrade authority</b> and its last deployment. That tells you who can change what the vault does.",
            "<b>Trace the instructions that touch it.</b> A vault that only moves on deposit and withdraw instructions is doing what it says; one that moves on an admin instruction has a switch." ] },
        ],
      },
      {
        h2: "What a PDA cannot promise",
        blocks: [
          { p: "It cannot promise the program is correct. A bug in the instruction that pays out is a bug the PDA will sign for, and upgradeable programs can introduce one later. The absence of a key removes one failure mode, not all of them." },
          { p: "It cannot promise the funds are there. A vault's balance is whatever the program's accounting says, and a program with a broken invariant can owe more than it holds. That is a solvency question, not an address question." },
          { warn: "\"The funds are in a smart contract\" is not a safety claim on Solana any more than elsewhere. Ask which program, who can upgrade it and what instructions can move the balance." },
        ],
      },
    ],
    verify: {
      name: "Check a vault before you deposit",
      intro: "Four reads on the account and the program that owns it.",
      steps: [
        ["Read the owner of the vault", "Open the vault account and note its owner. A program id means program-controlled; a wallet means someone holds the key."],
        ["Confirm it is a PDA", "Check whether the address appears on the ed25519 curve or is labelled as derived. A PDA cannot be imported into a wallet, which is the point."],
        ["Read the program's upgrade authority", "Open the program account and check the upgrade authority. None means fixed code; a wallet or multisig means the rules can change."],
        ["Read the instructions that move it", "Look at the program's instruction set and recent transactions. Deposits and withdrawals by users are expected; admin withdrawals are the switch to look for."],
      ],
    },
    tools: [
      ["176-tool terminal", "Program and account reads beside the pool", "https://autocatsol.com/"],
      ["Liquidity pool", "How a pool's accounts are structured", "/glossary/liquidity-pool.html"],
      ["LP burn", "Burning to a PDA versus locking in a program", "/glossary/lp-burn.html"],
      ["Authority renounced", "What a revoked program authority means", "/glossary/authority-renounced.html"],
    ],
    related: ["liquidity-pool", "lp-burn", "authority-renounced"],
    faq: [
      ["What is a PDA in simple terms?", "An address that a program can create and sign for but no person can. It is computed from the program's id and some seeds, so it is reproducible and has no private key. Programs use them to hold funds and mint authorities that no wallet can take."],
      ["Can a PDA be hacked?", "Not by stealing a key, because there is none. The exposure is the program: a bug in its instructions, or an upgrade authority that deploys code which pays out. When you see a pool drained, the cause is almost always the program rather than the address."],
      ["How do I know an account is a PDA?", "Explorers usually label derived accounts, and you can check whether the address is on the ed25519 curve. Another tell is that the address appears as the authority of a pool's token accounts: pool reserves are almost always PDAs of the AMM program."],
      ["Does a PDA make a token safer?", "No. It makes the vault's custody structural rather than key-based, which removes a class of theft but says nothing about the token's supply, distribution or pool. Read the mint and the holders separately."],
    ],
  },
];

module.exports = { TERMS6 };
