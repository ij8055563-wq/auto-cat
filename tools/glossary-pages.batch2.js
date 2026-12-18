/* =====================================================================
   Glossary batch 2 — terms 21 to 40 of the /glossary/ cluster.

   Same block language and the same rules as tools/glossary-pages.data.js:
     - no holder count is ever stated
     - no profit promise, no "guaranteed", no "100x"
     - every term names the limit of its own check
     - every page ends with the shared not-financial-advice box

   Kept in its own file so the first twenty terms stay readable; the
   builder, the guides hub and the scan sitemap all read the merged list
   exported by tools/glossary-pages.data.js.
   ===================================================================== */
"use strict";

const TERMS2 = [
  /* ==================================================================
     21 · Raydium CPMM
     ================================================================== */
  {
    slug: "raydium-cpmm",
    term: "Raydium CPMM",
    short: "Raydium CPMM",
    title: "Raydium CPMM Pools: What the Free Pool Data Shows",
    desc: "What a Raydium CPMM pool is, how it differs from the older order-book AMM, and the pool fields that decide your fees, slippage and exit.",
    keywords: "raydium cpmm, raydium constant product pool, raydium cpmm vs amm, raydium pool fee, raydium liquidity pool check, what is cpmm solana",
    eyebrow: "Glossary 21 · AMM mechanics",
    h1: "Raydium CPMM",
    lede: "A Raydium CPMM pool is an ordinary constant-product pool that anyone can open without an order book behind it. That one change — no market to create first — is why most new Solana tokens end up in a CPMM pool, and why the pool account, not the token page, is where you read what a trade will actually cost.",
    definition: "Raydium CPMM is Raydium's permissionless constant-product pool program: two tokens in one pool, priced by x·y=k, openable by anyone with no order book, as opposed to Raydium's older AMM that routed liquidity through an OpenBook market.",
    quick: {
      head: "If you only check one thing, check the pool your trade will land in",
      lines: [
        "<b>CPMM means constant product.</b> Two reserves, one formula, no order book: the price moves with every trade, and the size of the move depends on how big your order is relative to the reserves.",
        "<b>Anyone can open one.</b> No listing, no approval, no market account. So a CPMM pool exists for tokens nobody vetted, and the pool's own numbers are the only vetting there is.",
        "<b>The pool account is public.</b> Its two reserves, its LP supply, its fee config and its LP holder are readable before you buy, for free, in about a minute.",
        "<b>A deep-looking pool can still be one wallet's.</b> Depth says how much you can trade; the LP holder says who can take that depth away.",
      ],
    },
    sections: [
      {
        h2: "What a Raydium CPMM pool is, precisely",
        blocks: [
          { p: "A constant-product market maker holds two tokens and prices them with one rule: the product of the two reserves stays roughly constant, so buying one token pushes its price up while the other falls. There is no counterparty waiting on the other side of your trade. You are trading against the pool itself, and the pool's reserves move as a result." },
          { p: "Raydium's CPMM program is that model, opened to everyone. Before it existed, opening a Raydium pool meant creating an OpenBook market first — an order book with its own accounts, its own maker requirements and its own cost — and then pointing the AMM at it. A CPMM pool needs neither. You pick a token pair, set the opening price by depositing both tokens in the ratio you want, pay the rent for the pool's accounts, and the pool is live." },
          { p: "That convenience is the whole point and the whole risk. The absence of an approval step means a CPMM pool can exist for a token minted an hour ago by a wallet with no history. Nothing about the pool asserts that the token is good. The pool asserts two things only: what is in it, and what the formula will do to your order." },
          { note: "When someone says a token \"has Raydium liquidity\", ask which program owns the pool. Raydium runs more than one pool type, and the owner on the pool account is what tells you whether you are reading a CPMM pool, an older AMM pool, or something else entirely." },
        ],
      },
      {
        h2: "How a CPMM pool differs from the older Raydium AMM",
        blocks: [
          { p: "The older Raydium AMM kept a foot in both worlds: liquidity sat in an OpenBook order book as well as in the AMM curve, so a trade could fill against resting orders before it ever touched the curve. That design gave tighter fills on large pairs and a very different risk profile when the order book emptied — liquidity could vanish without the AMM's reserves changing at all." },
          { p: "A CPMM pool has no order book to empty. Its liquidity is exactly its reserves, and its price is exactly the ratio of them. That makes the pool honest and simple to read: reserves in, price out. It also makes it merciless about size, because the only thing standing between your order and a bad fill is the reserve depth printed on the account." },
          { p: "The practical difference for a trader is where the numbers come from. On an order-book-backed pool you have to check book depth, because a market can look deep on the AMM side and be hollow on the book. On a CPMM pool you check one thing: the reserves, and how your order compares to them." },
        ],
      },
      {
        h2: "What the pool account tells you",
        blocks: [
          { p: "Every CPMM pool is an account with a small, readable state: which two mints it holds, the vault addresses that hold the actual tokens, the LP mint that represents ownership of the pool, the fee configuration, and the opening time. Open the pool in any explorer and the fields are there, unedited." },
          { ul: [
            "<b>The two reserves</b> are the entire price. Divide one by the other and you have the pool's spot price, before fees.",
            "<b>The LP mint's supply</b> is how the pool's ownership is divided. One LP token is a claim on a proportional slice of both reserves — not a fixed number of tokens.",
            "<b>Who holds the LP mint</b> is who can withdraw the pool. Burned means nobody can; a single wallet means that wallet can take the whole pool out in one transaction.",
            "<b>The fee config</b> is the take per trade, split between liquidity providers and the protocol. It is set when the pool is created and printed on the account, so there is no need to guess from a blog post.",
          ] },
          { p: "One more field matters on a new pool: when it was created, and by whom. A pool opened four minutes ago with one deposit and no trades since is a launch, not a market. That context is not in the account itself, but the account's first transactions are, and they are one click away." },
        ],
      },
      {
        h2: "How to read a CPMM pool before you trade it",
        blocks: [
          { p: "Start with the quote, not the chart. Paste the mint into a free terminal and find the pool with the most liquidity for the pair you want — a token can have several pools, and the one your trade routes through is the only one that matters. Then read four numbers in this order: depth, fee, LP holder, and the price impact of your own size." },
          { p: "Depth is the reserve on the side you are selling into. If you are buying the token with SOL, your trade pushes against the SOL side, and the ratio of your SOL to that reserve is what sets the fill. A pool holding a few thousand dollars cannot absorb a five-figure order without moving the price by tens of percent, and that movement is not slippage in the tolerance sense — it is the price you actually get." },
          { p: "Fee is the smaller number and the easier one to read: it is taken on every leg, in and out, so a round trip pays it twice. On a pool with a low fee, the fee is rarely the reason a trade loses money; the depth is." },
          { fine: "Free sources: the pool account on Solscan for reserves, LP mint and holder; DexScreener for a second opinion on depth and for the price history of that pool; AutoCat for the same pool with the price-impact ladder already computed for the size you type." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["LP supply held by one wallet", "That wallet can withdraw the entire pool", "Highest — check this before depth"],
            ["Depth under a few thousand dollars", "Your own order is the slippage", "High at any size worth trading"],
            ["Pool created minutes ago, one deposit, no trades", "A launch, not yet a market", "High — you are the first real buyer"],
            ["Several pools for one token, one tiny and one deep", "Routing matters; the tiny pool is bait for bad quotes", "Medium — confirm which pool fills you"],
            ["Fee config at the top of the range", "Every round trip loses that much before price moves", "Medium — matters for scalping, little for holding"],
            ["Reserves one-sided after a large sell", "The pool has been drained toward one side", "Medium — price is now hypersensitive"],
          ] } },
          { fine: "A pool is not a verdict. A burned LP and deep reserves remove the two worst outcomes — a withdrawal and a fill you cannot stomach — and leave every ordinary risk in place, starting with the fact that nobody may want the token after you." },
        ],
      },
    ],
    verify: {
      name: "Check a Raydium CPMM pool in four steps",
      intro: "All four steps use public data and cost nothing. Do them in order: a pool that fails step one does not need the rest.",
      steps: [
        ["Find the pool your trade would use", "Paste the mint into a free terminal or open the token on DexScreener and look at its pairs. Pick the pool with the most liquidity in the pair you want, then open that pool's address in an explorer so you are reading the account, not a summary of it."],
        ["Read the reserves and the spot price", "On the pool account, find the two vault balances. Divide them for the spot price and note the size of the reserve you would trade into. If that reserve is small relative to your order, the price impact is the answer, and no other check changes it."],
        ["Read the LP mint and who holds it", "Take the LP mint address from the pool account, open it, and look at its supply and its largest holders. Supply held by a burn address is gone forever; supply in one wallet is a withdrawal waiting for a reason."],
        ["Read the fee and your own price impact", "Read the fee config on the pool, then put your actual size into the terminal's price-impact ladder. Compare the result with the slippage tolerance your wallet will use. If the tolerance is tighter than the impact, your transaction will fail rather than fill, and you will pay the network fee to learn that."],
      ],
    },
    tools: [
      ["176-tool terminal", "Paste a mint and read its pool, depth and fee on one screen", "https://autocatsol.com/"],
      ["Liquidity depth", "How much a pool can absorb before the price moves", "/glossary/liquidity-depth.html"],
      ["AMM slippage guide", "The constant-product formula with worked numbers", "/guides/calculate-amm-slippage-before-selling.html"],
      ["DexScreener vs AutoCat", "What each free view of a pool shows and hides", "/compare/dexscreener-tools-alternative.html"],
    ],
    related: ["liquidity-depth", "price-impact", "slippage"],
    faq: [
      ["Is a Raydium CPMM pool safer than the older Raydium AMM?", "Not inherently. The CPMM design removes one failure mode — an order book hollowing out under the AMM — and adds another kind of exposure: the pool is permissionless, so it can exist for a token with no history, no listing and one depositor. Safety comes from the pool's LP holder and depth, not from which Raydium program owns it."],
      ["Who can create a Raydium CPMM pool?", "Anyone, with a wallet and the two tokens. There is no application, no review and no minimum beyond the rent and the initial deposit. That is the feature: a launch does not need a market maker or an exchange listing. It also means the existence of a pool proves nothing about the token inside it."],
      ["Why did my CPMM trade fill at a much worse price than the quote?", "Because the quote was the spot price and your trade was large relative to the reserves. On a constant-product pool the fill price is the average along the curve your order walks, so a large order against a thin reserve pays far more than the ratio you saw on screen. Check the price impact for your size, not the headline price."],
      ["How do I know if a CPMM pool's liquidity is locked?", "Read the LP mint and its holders. If the supply sits in a burn address, the pool can never be redeemed and the liquidity is permanent. If it sits in a wallet, it is not locked no matter what a website says — and if it sits in a lock contract you have never read, the lock is only as good as that contract and its owner."],
    ],
  },

  /* ==================================================================
     22 · Meteora DLMM
     ================================================================== */
  {
    slug: "meteora-dlmm",
    term: "Meteora DLMM",
    short: "Meteora DLMM",
    title: "Meteora DLMM: Bins, Dynamic Fees and What It Costs You",
    desc: "What a Meteora DLMM pool is, how price bins and dynamic fees change a trade, and how to read the active bin, fee and depth for free.",
    keywords: "meteora dlmm, what is dlmm, meteora dynamic fee, dlmm bins explained, meteora liquidity pool check, dlmm vs constant product",
    eyebrow: "Glossary 22 · AMM mechanics",
    h1: "Meteora DLMM",
    lede: "Meteora's DLMM is a pool where liquidity is stacked in discrete price bins instead of spread along a curve, and the fee rises with volatility. For a trader it means one useful thing and one dangerous thing: inside a bin the price does not move as you buy, and between bins it can jump further than a constant-product pool would have.",
    definition: "Meteora DLMM (Dynamic Liquidity Market Maker) is a Solana AMM that holds liquidity in discrete price bins and charges a base fee plus a variable fee that rises with recent volatility, instead of pricing along one continuous curve.",
    quick: {
      head: "If you only check one thing, check which bin your order will cross",
      lines: [
        "<b>Bins are steps, not a curve.</b> Each bin holds liquidity for a narrow price range. Trades fill inside the active bin at one price, then move to the next.",
        "<b>Fees move.</b> A base fee plus a variable fee that climbs with volatility, so the same trade costs more in a fast market than a quiet one.",
        "<b>Thin bins are cliffs.</b> If the next bin is nearly empty, your order jumps the gap and pays the far side's price.",
        "<b>Liquidity can sit far from the price.</b> Providers choose ranges, so a pool can look large on paper and still be empty where you are trading.",
      ],
    },
    sections: [
      {
        h2: "What a DLMM pool is, precisely",
        blocks: [
          { p: "A constant-product pool answers one question — how much does the price move when I buy — with a formula that spreads the move smoothly across the whole reserve. A DLMM answers it with a staircase. Liquidity is placed into bins, each bin representing a fixed, narrow price interval, and the pool's active bin is wherever the current price sits." },
          { p: "Inside the active bin, trades execute at one price until that bin's liquidity is used up. Then the price steps to the adjacent bin and continues. The result is a pool that behaves like an order book made of small, self-refilling levels, with no counterparty behind them — the liquidity is deposited by providers who chose the ranges they wanted to cover." },
          { p: "The second half of the design is the fee. A DLMM pool charges a base fee set when the pool is created, plus a variable fee driven by a volatility accumulator: when price moves quickly between bins, the variable component rises toward a maximum, and it decays back as the market quiets. The intention is to pay providers for the risk of being traded against during a spike." },
          { note: "Because both the bin layout and the fee are pool state, both are public. You do not have to trust a description of a DLMM pool — the active bin, the bin step, the base fee and the current variable fee are all readable before you trade." },
        ],
      },
      {
        h2: "How bins change what a trade costs",
        blocks: [
          { p: "On a curve, every trade moves the price a little, and the average fill is the area under the curve. On a staircase, a trade either fits inside the active bin or it does not. If it fits, you get almost exactly one price — which is why small trades on a well-populated DLMM pool can beat a constant-product pool on price impact. If it does not fit, you cross into the next bin, and the price you get is the weighted average across every bin your order touches." },
          { p: "The danger is the gap. Providers choose their bins, so a pool can have a dense active bin and almost nothing two steps away. A buy that empties the active bin then crosses a near-empty bin and lands in the next populated one at a much worse price. The screen still shows a healthy total liquidity number, because the total includes bins far from the current price." },
          { p: "Round trips pay the fee twice, and on a DLMM the second leg often happens while the variable fee is elevated — the same volatility that tempted you in raises the cost of getting out. That asymmetry is worth reading before a fast trade, not after." },
        ],
      },
      {
        h2: "What a DLMM pool shows on chain",
        blocks: [
          { ul: [
            "<b>The active bin and bin step.</b> The active bin id tells you where the price is; the bin step, in basis points, tells you how far one step is.",
            "<b>The bin arrays.</b> Liquidity is stored in arrays of bins covering price ranges. Reading them tells you whether the bins around the price are full or hollow.",
            "<b>The fee parameters.</b> Base fee factor, max fee and the volatility settings are on the pool account, along with the fee the pool is charging right now.",
            "<b>The position accounts.</b> Providers' positions are separate accounts naming their bin ranges. Their size is how much is really parked near the price.",
          ] },
          { p: "AutoCat's terminal reads the bin arrays around the active bin and prints a depth ladder in bins rather than in a single reserve figure, which is closer to how the pool actually fills an order. The same numbers are on the pool account if you want to read them raw." },
        ],
      },
      {
        h2: "How to read a DLMM pool before you trade it",
        blocks: [
          { p: "Take the mint, find its deepest pool, and open the pool account. Read the active bin and the bin step first: those two numbers tell you where the price is and how coarse the staircase is. A wide bin step means fewer, larger steps — cheaper to cross when full, more punishing when empty." },
          { p: "Then read the bins your order would touch. Compare your size with the liquidity in the active bin and the two beside it. If emptying the active bin leaves a hollow next door, size down or expect the jump. This is the check that a single total-liquidity number hides." },
          { p: "Finally read the fee the pool is charging now, not the base fee it was created with. In a quiet market the variable component is small; during a spike it can be several times larger, and it applies to both legs of a round trip." },
          { fine: "Free sources: the pool account on any explorer for bins, bin step and fee parameters; DexScreener for the pool's price history and rough depth; AutoCat for the bin-level depth ladder and the current fee with its source named." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["Active bin nearly empty, next bins hollow", "Your order jumps the gap", "Highest — this is the DLMM-specific risk"],
            ["Variable fee near its maximum", "You are trading in a volatility spike and paying for it", "High for round trips"],
            ["Large total liquidity, all far from the price", "The number is real, the depth where you trade is not", "High — check bins, not totals"],
            ["LP positions concentrated in one provider", "One withdrawal can empty the range", "Medium — read the position accounts"],
            ["Bin step unusually wide for the pair", "Coarse pricing; big steps between fills", "Medium"],
            ["Pool opened minutes ago with a single position", "A launch; the staircase has one step", "Medium — expect the jump"],
          ] } },
          { fine: "A DLMM pool's numbers describe a shape, not a safety level. Even a perfectly populated ladder only tells you what your order would pay right now, against the liquidity that has chosen to be there." },
        ],
      },
    ],
    verify: {
      name: "Check a Meteora DLMM pool in four steps",
      intro: "Read the pool as a staircase: where the price is, what is on the next step, and what the fee is charging right now.",
      steps: [
        ["Find the pool and its active bin", "Paste the mint into a free terminal or open the token on DexScreener to find its DLMM pools, then open the deepest one's address in an explorer. Note the active bin id and the bin step: together they are the current price and the size of one step."],
        ["Read the liquidity in the bins around the price", "Use the terminal's bin ladder or read the bin arrays on the account. The question is not total liquidity but how many bins your order would cross and how full the first three are. A hollow bin next to the active one is the whole risk in one number."],
        ["Read the fee the pool is charging now", "Open the pool's fee parameters and compare the current fee with the base fee. A large gap means the volatility component is active, which is exactly when a round trip costs the most."],
        ["Size the order against the ladder", "Put your actual size through the terminal's price-impact view and compare the fill with the spot price. If the difference is larger than the slippage tolerance the pool and your wallet allow, the transaction will revert; if it is within tolerance, that is the price you are agreeing to."],
      ],
    },
    tools: [
      ["176-tool terminal", "Bin-level depth, active bin and live fee for any pool", "https://autocatsol.com/"],
      ["Price impact", "The difference between the quote and your fill", "/glossary/price-impact.html"],
      ["Liquidity depth", "Why a total figure can be misleading", "/glossary/liquidity-depth.html"],
      ["pump.fun graduation guide", "Where a graduated token's pool comes from", "/guides/pumpfun-graduation-migration-guide.html"],
    ],
    related: ["orca-whirlpool", "raydium-cpmm", "price-impact"],
    faq: [
      ["What does DLMM stand for in Meteora?", "Dynamic Liquidity Market Maker. The dynamic part is the fee: a base fee plus a variable fee that rises with recent price volatility between bins and decays when the market is quiet. The market maker part is the bin structure, which holds liquidity at discrete prices rather than along a curve."],
      ["Is a DLMM pool better than a constant-product pool?", "For a small trade against a populated active bin it can be, because the fill barely moves. For a large trade it depends entirely on what sits in the next bins, and a constant-product pool with real depth can be the safer shape. The pool type is not the answer; the ladder around your size is."],
      ["Why is my DLMM fee different from the fee shown on the pool page?", "Because the pool page usually quotes the base fee. The fee actually charged includes the variable component driven by the volatility accumulator, which changes with the market. Read the current fee on the pool account or in a tool that names the live number, not the creation-time setting."],
      ["Can liquidity providers withdraw while I am trading?", "Yes. Their positions are their own accounts and can be removed at any time the pool allows. That is why a ladder read is a snapshot: it tells you what your order would pay now, not what it would pay in the minute it takes you to sign."],
    ],
  },

  /* ==================================================================
     23 · Orca Whirlpool
     ================================================================== */
  {
    slug: "orca-whirlpool",
    term: "Orca Whirlpool",
    short: "Whirlpool",
    title: "Orca Whirlpools: Concentrated Liquidity and Your Fill",
    desc: "What an Orca Whirlpool is, how concentrated ranges and tick spacing decide a fill, and the four free fields to read before you swap.",
    keywords: "orca whirlpool, what is a whirlpool orca, orca concentrated liquidity, orca pool fee tier, orca swap slippage, tick spacing solana",
    eyebrow: "Glossary 23 · AMM mechanics",
    h1: "Orca Whirlpool",
    lede: "An Orca Whirlpool is a concentrated-liquidity pool: providers deposit into a price range they choose, so liquidity piles up where they expect trading and does not exist where they do not. That makes a Whirlpool the tightest place to trade and the emptiest, depending on which side of a range you land.",
    definition: "An Orca Whirlpool is a Solana concentrated-liquidity AMM pool: providers choose price ranges inside a tick system, and each pool carries its own fee tier, so depth and cost depend on where the price sits relative to those ranges.",
    quick: {
      head: "If you only check one thing, check that the price is inside a funded range",
      lines: [
        "<b>Ranges, not a curve.</b> Liquidity exists only inside the intervals providers picked. Outside them the pool is empty.",
        "<b>Ticks set the resolution.</b> Tick spacing decides how finely a range can be placed, and therefore how smoothly price moves.",
        "<b>Fee tier is per pool.</b> The same pair can have several Whirlpools at different fees; the cheapest one may not be the one that fills you.",
        "<b>A range that ends is a cliff.</b> When price leaves the funded band, the next liquidity can be far away and your fill jumps to it.",
      ],
    },
    sections: [
      {
        h2: "What a Whirlpool is, precisely",
        blocks: [
          { p: "Concentrated liquidity starts from a complaint about constant-product pools: most of the capital in them is parked at prices nobody trades at. A pool holding a token between two and three dollars keeps liquidity ready at one dollar and at five, and both are wasted. Concentrating lets a provider say \"my capital only works between two and three\", which raises the fee yield inside that band and removes liquidity everywhere else." },
          { p: "Orca implements this with ticks and tick spacing. A position is a pair of tick boundaries plus an amount, and the pool pays that position fees only while the price is inside its range. Tick spacing is the pool's grid size: a pool with a fine spacing lets positions hug the price closely, and a pool with a coarse spacing forces wider, chunkier bands." },
          { p: "The consequence for a trader is that a Whirlpool's price does not move like a curve. While you trade inside a funded band, the pool behaves like a curve with a large reserve. When your order exhausts that band, you cross into the next funded band or into nothing, and the price can move further in one transaction than a constant-product pool of the same total size would have." },
          { note: "A Whirlpool also carries a fee tier chosen at creation. The same pair often exists at several tiers, and a low-fee pool with no depth is worse than a higher-fee pool that fills you." },
        ],
      },
      {
        h2: "How concentrated ranges show up on chain",
        blocks: [
          { ul: [
            "<b>The pool account</b> holds the two mints, the current tick, tick spacing, fee tier and the vaults that hold the tokens.",
            "<b>Positions</b> are separate accounts, each naming a tick range and an amount. Some front ends represent them as transferable tokens, which is why a position can look like an NFT in a wallet.",
            "<b>The tick arrays</b> store the liquidity that begins or ends at each tick. Reading them around the current tick tells you how deep the band you are in really is.",
            "<b>The fee growth figures</b> are how the pool tracks what each position has earned; they tell you whether a range is being actively traded.",
          ] },
          { p: "For a trader, the useful pair of numbers is the distance from the current price to the end of the funded band, and the liquidity waiting on the other side of it. Orca's own UI shows a range chart for providers; a free terminal can show the same thing as a depth ladder for a buyer." },
        ],
      },
      {
        h2: "How a range squeeze costs you money",
        blocks: [
          { p: "Suppose a pool has a fat band of liquidity twenty basis points around the price and nothing beyond it. A small buy fills at almost no impact — better than a curve would give. A larger buy consumes the band, then walks into whatever is next, and the average fill can be several percent worse than the quote. The total liquidity number never changed between those two trades." },
          { p: "The other pattern is a moving hole. Providers withdraw or rebalance ranges as price approaches their boundary, so a band that was full an hour ago can be thin now. On a fast pair that means the depth you measured is stale by the time your transaction lands, which is a reason to keep a margin between your expected impact and your slippage tolerance." },
          { p: "Round trips make it worse. You buy through the band, the price ends above it, and your exit happens with the band now behind you. The fee is paid twice and the second leg is the one where the ranges have moved." },
        ],
      },
      {
        h2: "How to read a Whirlpool before you swap",
        blocks: [
          { p: "Find every Whirlpool for the pair, not just the first one. Compare the fee tier and the liquidity inside the band around the current price, not the pool's total. A 0.30% pool with a funded band a hundred basis points wide usually beats a 0.01% pool with nothing near the price." },
          { p: "Then read the band's edges. If the price is close to one end of the funded range, you are one trade away from the cliff, and your own order may be the trade that finds it. That is checkable for free: the current tick, the tick spacing and the tick arrays are all in the account." },
          { fine: "Free sources: the pool account on an explorer for current tick, spacing and fee tier; Orca's own pool page for a range chart; AutoCat for a ladder that prints the filled band and the gap after it, with the fee tier named." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["Price near the edge of the funded band", "The next step is a cliff", "Highest — size down or wait"],
            ["Big total liquidity, thin band around the price", "The number is real but not where you trade", "High"],
            ["Several pools for the pair at different fees", "Routing decides your cost, not the headline tier", "Medium"],
            ["Positions clustered and one provider dominant", "One withdrawal changes the fill", "Medium"],
            ["Coarse tick spacing on a low-price token", "Chunky steps, larger jumps per trade", "Low to medium"],
            ["Fee tier chosen far below the pair's norm", "Cheap fees, usually compensating for thin depth", "Low — check the band first"],
          ] } },
          { fine: "A populated band is not a guarantee of a good fill either: it describes the liquidity present when you looked, and positions can leave before your transaction is confirmed." },
        ],
      },
    ],
    verify: {
      name: "Check an Orca Whirlpool in four steps",
      intro: "Four readings, in order, from the pool account and the band around the current price.",
      steps: [
        ["List the pair's Whirlpools and their fee tiers", "Open the token on DexScreener or a free terminal and note every Orca pool for the pair you want. Write down each pool's fee tier and address; a swap routes to one of them and the fee is part of the price."],
        ["Find the current tick and the tick spacing", "On the pool account, read the current tick and the tick spacing. The tick tells you where the price is on the grid; the spacing tells you how coarse the grid is and therefore how far a single band can extend."],
        ["Read the liquidity inside the band", "Read the tick arrays around the current tick, or use a terminal's ladder, and note how much liquidity sits between the price and the end of the funded range. Compare that with your order size: if your order is a large share of the band, expect the jump."],
        ["Confirm the impact and tolerance", "Run your size through a price-impact view and compare the fill with the spot price and with the slippage tolerance in your wallet. A tolerance below the impact produces a failed transaction and a fee; a tolerance far above it produces a fill you did not intend."],
      ],
    },
    tools: [
      ["176-tool terminal", "Pools, bands and price impact for any Solana mint", "https://autocatsol.com/"],
      ["Raydium CPMM", "The pool type most new tokens land in first", "/glossary/raydium-cpmm.html"],
      ["Meteora DLMM", "The other concentrated design, read in bins", "/glossary/meteora-dlmm.html"],
      ["AMM slippage guide", "Worked numbers for a fill through a range", "/guides/calculate-amm-slippage-before-selling.html"],
    ],
    related: ["meteora-dlmm", "raydium-cpmm", "liquidity-depth"],
    faq: [
      ["What is the difference between an Orca Whirlpool and a normal AMM pool?", "A normal constant-product pool spreads its liquidity across every price. A Whirlpool only holds liquidity inside the ranges providers chose, which makes it deeper near the price and empty away from it. For a trader that means better fills while you stay inside a funded band, and a much worse fill when your order leaves it."],
      ["Why does Orca have several pools for the same pair?", "Because each pool is created with one fee tier and one tick spacing, and different providers want different settings. A stable pair suits a very low fee and a fine grid; a volatile memecoin may suit a higher fee. Several pools therefore coexist, and the one that fills your trade is decided by routing, not by which one looks best on a list."],
      ["Does concentrated liquidity make a token safer?", "No. It changes how the price moves, not who controls the token. Mint and freeze authority, the LP holder, the deployer's remaining supply and the token program's extensions are all still the questions that decide whether you can sell. A Whirlpool with a tidy band can sit under a mint authority that can print supply tomorrow."],
      ["How do I know if the price is about to leave the funded range?", "Read the current tick against the range boundaries in the position accounts or the tick arrays. If the price sits near an edge and your order is a meaningful share of the band's liquidity, you are the one who pushes it out. There is no free source that predicts this; there is only reading the band and sizing your order honestly."],
    ],
  },

  /* ==================================================================
     24 · pump.fun King of the Hill
     ================================================================== */
  {
    slug: "pumpfun-king-of-the-hill",
    term: "pump.fun King of the Hill",
    short: "King of the Hill",
    title: "pump.fun King of the Hill: What the Crown Does Not Mean",
    desc: "What King of the Hill means on pump.fun, what happens to a token at the top of the curve, and the free checks before you buy the crown.",
    keywords: "pumpfun king of the hill, pump fun kotc, pumpfun graduation, king of the hill meaning, pumpfun bonding curve top, pump fun crown token",
    eyebrow: "Glossary 24 · Launch flow",
    h1: "King of the Hill",
    lede: "King of the Hill is a label pump.fun puts on the token that has climbed furthest up its bonding curve without graduating yet. It is a position in a queue, not a verdict on the token, and the queue has been the most expensive place on Solana to mistake a label for a reason.",
    definition: "King of the Hill is pump.fun's label for the token currently closest to completing its bonding curve, shown with a crown at the top of the launch feed; it means high progress toward graduation, not safety, quality or a promise of migration.",
    quick: {
      head: "If you only check one thing, check how far the curve actually is",
      lines: [
        "<b>The crown is a position.</b> It marks the token nearest graduation at that moment, and another token can take it within minutes.",
        "<b>The curve is the pool.</b> Before graduation the price comes from the bonding curve, so progress and price are the same number seen two ways.",
        "<b>Graduation changes the venue.</b> The token moves to a real pool, and the curve's guarantee of a buyer ends at that boundary.",
        "<b>The label is not a check.</b> Nothing about it reads the mint, the holders or the deployer's other wallets.",
      ],
    },
    sections: [
      {
        h2: "What King of the Hill means, precisely",
        blocks: [
          { p: "pump.fun launches every token onto a bonding curve: a contract that sells the token along a rising price path and holds the SOL it collects. As buyers push a token up the curve, its market value approaches the threshold at which the launchpad considers it ready for a real market. The token nearest that threshold is shown at the top of the feed with a crown, and that is what King of the Hill names." },
          { p: "The important part is what the label is not. It does not mean the token passed a check, has a team, has a community or will graduate. It means that at the moment the page was rendered, this token had the highest curve progress. Another launch can overtake it, and a token can sit near the top of the curve for hours while nobody buys." },
          { p: "The threshold and the destination have both changed more than once. The launchpad has at different times migrated graduated tokens to an external AMM and later to its own pool, and the market value that triggers graduation has been adjusted. Read the token's own curve and pool rather than a remembered number from an article." },
          { note: "If you are buying a crown token, you are buying curve progress. The question that matters is whether the buyers behind that progress are still there or already sold into it." },
        ],
      },
      {
        h2: "How the crown and the curve show up on chain",
        blocks: [
          { ul: [
            "<b>The curve account</b> holds the token reserve, the SOL reserve and the progress toward the graduation threshold. Progress is computed from those reserves, not stored as an opinion.",
            "<b>The deployer</b> is the wallet that created the mint, usually also the first buyer. Its remaining holdings and its sells are in its transaction history.",
            "<b>The trade list</b> shows who bought on the way up. A curve that climbed on many small buys is a different object from one that jumped on a handful of large ones.",
            "<b>The migration event</b>, when it happens, is a transaction that moves the remaining reserves into a pool. After that the curve no longer prices the token.",
          ] },
          { p: "Once migrated, the token's risk profile changes shape: the curve's built-in bid is gone, and the price is now whatever the new pool's reserves say. That is why a token can graduate and fall in the same hour — the mechanism that made it rise stops existing at the boundary." },
        ],
      },
      {
        h2: "What the crown costs people",
        blocks: [
          { p: "The crown attracts buyers who were not there for the climb. They arrive at the top of a curve where every earlier buyer is in profit, and their buy is the exit liquidity those buyers needed. That is not unique to pump.fun; it is the structure of any launch where the visible signal arrives after the opportunity." },
          { p: "The second cost is the migration itself. A graduated token often gaps in price as the curve's reserve is moved into a pool and the pool's opening price is set by the migration mechanics. Traders who expected the curve's price to continue sometimes find the new pool quoting something else, with much thinner depth than the curve had." },
          { p: "The third is attention. A crown token is the most-watched token on the launchpad for as long as it holds the crown, which makes it the easiest place for a coordinated group to sell into new buyers. The label does half the marketing for anyone who wants to distribute a position." },
        ],
      },
      {
        h2: "How to check a crown token before buying",
        blocks: [
          { p: "Start with the curve account: how much SOL is in it, how far the token is from graduation, and how much of the token supply the curve still holds. A curve near its threshold with thin SOL reserves has been climbed by few buyers, and the remaining distance is expensive." },
          { p: "Then read the buyers. Sort the trade list by size and look at the largest early buys: are those wallets still holding, and were they funded from one source? A curve whose climb came from one cluster is a distribution in progress, whatever the crown says." },
          { p: "Finally, read the mint itself. A pump.fun launch normally has a fixed supply and no mint authority, but you do not have to assume it — the mint account says whether an authority is open, and the token program says whether any extension can block a sale." },
          { fine: "Free sources: pump.fun's own token page for curve progress; Solscan for the curve account, the deployer and the trade list; AutoCat for the bundle and funding view of the earliest buyers." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["Crown token whose early buys came from one cluster", "The climb was manufactured for buyers like you", "Highest"],
            ["Curve near graduation with almost no SOL in it", "Few real buyers; the distance was paid by one wallet", "High"],
            ["Deployer still holding a large share", "They sell into the graduation, not before it", "High"],
            ["Trade list dominated by buys in the first slot", "Bundled launch, not an organic climb", "High"],
            ["Crown held for hours with no new buys", "The label is the only thing still moving", "Medium"],
            ["Just migrated, pool depth far below the curve's", "The bid that supported the price is gone", "Medium — read the new pool"],
          ] } },
          { fine: "The crown is a UI state, and UI states change. Nothing in the label speaks to who holds the token or what they will do at the top." },
        ],
      },
    ],
    verify: {
      name: "Check a King of the Hill token in four steps",
      intro: "Read the curve, the buyers, the deployer and the mint — in that order, before the crown moves to another token.",
      steps: [
        ["Read the curve account", "Open the token's pump.fun page and its curve account on Solscan. Note the SOL reserve, the token reserve and how far the token is from the graduation threshold. A curve close to the top with little SOL in it was climbed by very few buyers."],
        ["Read who climbed it", "Open the trade list and sort by size. Look at the ten largest early buys: are those wallets still holding, and do their first transactions trace back to one funder? A cluster that bought the climb is the group that will sell it."],
        ["Read the deployer wallet", "Find the mint's creator and open its holdings and history. What it still holds is supply that will be sold into graduation or after; what it already sold tells you which pattern this launch is following."],
        ["Read the mint and its program", "Open the mint account and confirm the supply, the mint authority and the freeze authority. If the mint belongs to the Token-2022 program, list the extensions so a transfer hook or delegate cannot surprise you at the exit."],
      ],
    },
    tools: [
      ["176-tool terminal", "Curve progress, bundle view and contract flags in one screen", "https://autocatsol.com/"],
      ["Bonding curve", "How the curve prices a token before graduation", "/glossary/bonding-curve.html"],
      ["Dev sell", "What the deployer's remaining supply means", "/glossary/dev-sell.html"],
      ["pump.fun graduation guide", "What changes at the migration boundary", "/guides/pumpfun-graduation-migration-guide.html"],
    ],
    related: ["bonding-curve", "dev-sell", "cto-community-takeover"],
    faq: [
      ["Is King of the Hill the same as a graduated token?", "No. King of the Hill is the token closest to graduation but not yet there. Graduation is the event where the curve's reserves move into a real pool. A crown token can lose the crown, stall near the threshold, or be overtaken by a launch that reaches it first."],
      ["What happens to the price when a pump.fun token graduates?", "The curve stops pricing it and a pool does. That change of mechanism is where a lot of the risk sits: the curve provided a built-in buyer at a deterministic price, and the pool provides only the liquidity someone deposited. Some graduations continue up; many hand the last curve buyers a much thinner market than they expected."],
      ["Do pump.fun tokens have a mint authority that can print more?", "A standard launch mints a fixed supply and revokes the authority, but that is a property of the launch, not a promise from the label. Read the mint account: it shows whether a mint authority is open and, on Token-2022 mints, which extensions are attached. A crown tells you nothing about either field."],
      ["Why do so many buyers lose money on crown tokens?", "Because the crown is visible after the climb, so the buyers it attracts are buying from the people who caused the climb. The early wallets are in profit at that point, the curve is near its top and the remaining distance is expensive. The label makes the exit look like a trend."],
    ],
  },
  /* ==================================================================
     25 · CTO (community takeover)
     ================================================================== */
  {
    slug: "cto-community-takeover",
    term: "CTO (Community Takeover)",
    short: "CTO",
    title: "CTO on Solana: What a Community Takeover Really Means",
    desc: "What a community takeover is on a Solana memecoin, what actually changes on chain when one happens, and how to verify the claims for free.",
    keywords: "cto crypto, community takeover solana, what is a cto token, cto meaning memecoin, abandoned token revival, community takeover check",
    eyebrow: "Glossary 25 · Launch flow",
    h1: "CTO (community takeover)",
    lede: "A community takeover is what happens when the people who launched a token walk away and a group of holders decides to keep it alive: new socials, new treasury, new promises. Sometimes it is a genuine revival. Often it is the same supply changing hands under a friendlier story.",
    definition: "A community takeover (CTO) is the informal revival of an abandoned or rugged Solana token by its holders, who take over the community channels and usually the treasury while the original deployer's supply and authorities decide what is actually possible.",
    quick: {
      head: "If you only check one thing, check who holds the supply the dev left behind",
      lines: [
        "<b>A CTO is a story, not a transaction.</b> The takeover happens in chat and on X. What decides the token's fate is still on chain.",
        "<b>The dev's supply does not disappear.</b> If the original wallet still holds a large share, the new team is running a token someone else can dump.",
        "<b>A new treasury is a new trust question.</b> Money sent to a takeover wallet has no escrow and no recourse.",
        "<b>Verify the ending, not the announcement.</b> Burned LP, revoked authorities and a distributed holder base are checkable; the announcement is not.",
      ],
    },
    sections: [
      {
        h2: "What a community takeover is, precisely",
        blocks: [
          { p: "A launch goes wrong: the developer sells, deletes the channel, or simply stops posting. The token still exists, the pool still exists, and a group of holders who bought early has an interest in keeping it alive. They announce a takeover — new Telegram, new X account, sometimes a new website — and ask the community to treat the token as a fresh start." },
          { p: "On chain, almost nothing has changed. There is no ownership of a token to transfer. The mint, the pool and the supply are exactly where they were, controlled by whoever controlled them before, unless specific transactions say otherwise. A CTO is therefore not an event you can verify; it is a set of claims you can check one by one." },
          { p: "What a CTO can genuinely change: the liquidity, if the new team deposits into or locks a pool; the authorities, if they hold them and revoke them; the social surface, which is entirely off chain; and the treasury, which is whatever wallet they convince people to send money to." },
          { note: "The question is never \"is this a real CTO\". It is \"what does the new team control, and what does the old deployer still control\". Both answers are on chain." },
        ],
      },
      {
        h2: "What to check on chain after a takeover announcement",
        blocks: [
          { ul: [
            "<b>The deployer's remaining supply.</b> Find the wallet that created or first bought the mint and read its token holdings. If it still holds a large share, the takeover has not taken over the thing that matters.",
            "<b>The LP.</b> A CTO that burns or locks the LP has removed the withdrawal risk. A CTO that says the LP is safe has told you nothing you can check.",
            "<b>Mint and freeze authority.</b> Read the mint account. If either authority is open and held by the old team, the new team cannot promise anything about supply or selling.",
            "<b>The treasury wallet.</b> If donations were asked for, look at the wallet. Is it a single key or a multisig, who signed its first transaction, and where the money went.",
          ] },
          { p: "Two of those four can be fixed only by the people holding the keys. That is the structural limit of a CTO: a new group can rebuild a community around a token, but it cannot revoke an authority it does not hold, and it cannot take supply out of a wallet it does not own." },
        ],
      },
      {
        h2: "Why CTOs attract the wrong kind of buyer",
        blocks: [
          { p: "A CTO story is emotionally well suited to a token that has already fallen. Holders are down, the narrative explains why, and the takeover offers a reason to add rather than sell. That is a powerful shape for anyone who wants to distribute supply they still hold." },
          { p: "The pattern repeats: a token rugs, the price collapses, a \"community\" appears with polished graphics and a treasury address, the price bounces on the announcement, and the original supply — or supply bought cheap during the collapse — sells into the bounce. The people who bought the revival are the exit." },
          { p: "That does not make every takeover a scam. Some are run by holders with real positions and real work, and the token does continue. The point is that the announcement cannot distinguish the two cases, and the on-chain checks can narrow it: who holds the supply, who can withdraw the pool, who holds the authorities." },
        ],
      },
      {
        h2: "How to check a CTO properly",
        blocks: [
          { p: "Read the mint and the pool first, before the socials. If the top holder is the original deployer and the LP is still in one wallet, the takeover is a marketing layer on an unchanged risk. If the top holders are distributed, the LP is burned and both authorities are revoked, the token has the same structural safety as any other — which is to say, none of the rug mechanics, and every bit of the ordinary market risk." },
          { p: "Then read the treasury and the ask. A takeover that wants nothing from you is a takeover you can evaluate later. A takeover that wants SOL, or a buy to \"prove support\", or a signature on a claim site, is asking for something no community can give back." },
          { fine: "Free sources: Solscan for holders, authorities and the LP wallet; the pool account for who can withdraw; AutoCat for a single view that groups top holders by funding and flags an open authority." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["Takeover announced, original wallet still top holder", "The new team does not control the supply it is promoting", "Highest"],
            ["LP still in one wallet after the takeover", "The withdrawal risk never left", "High"],
            ["Mint or freeze authority still open", "Supply and selling are still someone's switch", "High"],
            ["Treasury is a fresh single-key wallet", "Donations have no escrow and no recourse", "High"],
            ["New socials, brand-new accounts, no history", "The takeover has no track record to check", "Medium"],
            ["Price bounce on the announcement only", "The news was the liquidity", "Medium"],
          ] } },
          { fine: "A verified takeover removes specific mechanical risks and adds a social one: the new group's promises are now part of the price, and promises are the part that cannot be checked on chain." },
        ],
      },
    ],
    verify: {
      name: "Check a community takeover in four steps",
      intro: "Four readings that separate a takeover that changed something from one that changed its logo.",
      steps: [
        ["Find the original deployer and what it still holds", "Open the mint on Solscan, find the creating transaction and the wallet that paid for it, then read that wallet's token accounts. What it still holds is supply that will be sold into any revival it did not pay for."],
        ["Read the LP and who holds it", "Find the token's main pool, take its LP mint, and read the holders. Supply in a burn address means the pool can never be withdrawn. Supply in a wallet means the takeover did not touch the exit risk."],
        ["Read the mint's authorities and the token program", "On the mint account, check mint authority and freeze authority — revoked or open, and held by whom. If the mint is Token-2022, list the extensions so a transfer hook or permanent delegate is not hiding under a new logo."],
        ["Read the treasury if one is named", "Open the treasury wallet's first transaction and its recent ones. A fresh wallet funded by one address and controlled by one key is not a treasury; a multisig with named signers is a different object. Look at where any SOL that arrived has gone."],
      ],
    },
    tools: [
      ["176-tool terminal", "Top holders grouped by funding, authorities, LP state", "https://autocatsol.com/"],
      ["Rug pull", "The mechanics a takeover is supposed to end", "/glossary/rug-pull.html"],
      ["LP burn", "What burned liquidity does and does not fix", "/glossary/lp-burn.html"],
      ["Solana rug pull check", "The longer checklist to run on a revived token: authorities, LP, holders and exit", "/guides/solana-rugpull-check.html"],
    ],
    related: ["pumpfun-king-of-the-hill", "dev-sell", "fresh-wallet"],
    faq: [
      ["Is a community takeover a good thing for a token?", "It can be, if it actually changes the on-chain facts: burned or locked LP, revoked authorities, and a supply that the old deployer no longer controls. Without those, a takeover changes the story and leaves the mechanics alone, and the mechanics are what decide whether you can sell."],
      ["Can a new team revoke a mint authority they do not hold?", "No. Revoking an authority requires the key that currently holds it. If the original deployer kept the mint authority, a takeover team can ask for it, buy it or work around it, but it cannot revoke it. Read the mint account to see who holds it now, not what the announcement says."],
      ["Is a CTO treasury safe to send money to?", "It is a wallet, not an escrow. Whatever you send is controlled by whoever holds the keys, with no contract enforcing its use and no way to reclaim it. Before sending anything, read the wallet: single key or multisig, who signed its first transaction, and what happened to previous deposits."],
      ["How do I tell a real revival from a distribution?", "Look at who sells into the bounce. Open the trade list after the announcement and sort by size: if the sellers are the wallets that bought during the collapse or the wallets the deployer funded, the revival is the exit. If the sellers are ordinary early holders taking profit and the supply is spreading, the picture is different."],
    ],
  },

  /* ==================================================================
     26 · Insider wallet
     ================================================================== */
  {
    slug: "insider-wallet",
    term: "Insider Wallet",
    short: "Insider wallet",
    title: "Insider Wallets on Solana: How to Spot One for Free",
    desc: "What an insider wallet is on a Solana launch, the four on-chain traces that give one away, and how to read them with free public data.",
    keywords: "insider wallet solana, insider trading memecoin, how to spot insider wallets, first slot buyer, solana wallet forensics free",
    eyebrow: "Glossary 26 · Wallet forensics",
    h1: "Insider wallet",
    lede: "An insider wallet is one that bought a token because it knew something the market did not: that the launch was coming, when the pool would open, or what would be announced. You cannot read intent on chain, but you can read the four traces intent leaves.",
    definition: "An insider wallet is an address that acquired a new Solana token ahead of public information — funded by the deployer, created just before the launch, or buying in the launch slot — so its position reflects access rather than analysis.",
    quick: {
      head: "If you only check one thing, check who funded the first buyers",
      lines: [
        "<b>Insiders are visible by their timing.</b> A wallet that bought in the launch slot, before any organic flow, was prepared in advance.",
        "<b>Funding is the fingerprint.</b> Wallets created in a batch from one address belong to one person, whatever they are named.",
        "<b>What matters is what they still hold.</b> An insider who sold has already taken their edge out; one who is holding is your exit.",
        "<b>Being early is not proof of knowledge.</b> A sniper bot with no information looks identical on chain — and both are selling into you.",
      ],
    },
    sections: [
      {
        h2: "What an insider wallet is, precisely",
        blocks: [
          { p: "Every launch creates an asymmetry. Some wallets know the mint before it is public, know the exact slot the pool opens, or know that an announcement is coming. Others learn about the token when the feed shows it. The first group buys at a price the second group cannot, and the difference is not skill — it is access." },
          { p: "On chain, that access shows up as preparation. A wallet that will buy in the launch slot has to exist before the launch, be funded before the launch, and be able to sign before the launch. Those three steps leave records, and the records are public. That is the whole method: read backwards from the buy to the preparation." },
          { p: "Insiders are not only the deployer. A launch can be shared with friends, a paid group, or a set of wallets belonging to one operator. The deployer's own wallet is the easiest one to find; the interesting ones are the wallets it funded minutes before the mint." },
          { note: "Insider buying is not illegal in the way the phrase suggests in equities — memecoin launches have no disclosure regime. The point is not legality, it is that an insider position is a known seller above your entry." },
        ],
      },
      {
        h2: "The four traces an insider leaves",
        blocks: [
          { ul: [
            "<b>Launch-slot buys.</b> Transactions that land in the same slot as the pool's first trade were signed before the pool existed. There is no reaction time in them.",
            "<b>Funding from the deployer or from one shared source.</b> Take the earliest incoming SOL transfer of each early wallet and compare. The same funder means the same operator.",
            "<b>Fresh wallets.</b> An address whose first transaction is the launch buy, or a transfer minutes before it, was created for the purpose.",
            "<b>Identical settings.</b> The same priority fee, the same compute limit and the same slippage across several wallets is a script with a config file.",
          ] },
          { p: "One trace is weak, two together are strong, and all four are conclusive enough to trade on. AutoCat's bundle X-ray does the grouping automatically: it clusters first buyers by shared funding and by slot, then prints each cluster's remaining holding." },
        ],
      },
      {
        h2: "What an insider position costs you",
        blocks: [
          { p: "An insider's profit comes from selling to later buyers. If the cluster bought 20% of supply at launch and still holds 18%, then every rally has a seller waiting above it, and the amount they can extract is roughly their share of the pool's depth. A thin pool with a large insider share cannot absorb the exit without a collapse." },
          { p: "That is why the number to carry is the remaining supply, not the number of wallets. Fifty wallets holding a total of 1% are noise. Two wallets holding 15% are the trade. This is also why an insider check has to be done again after a rally: the cluster may have started selling." },
          { p: "The subtle cost is timing. Insiders exit into strength, which means the candle that looks like a breakout is often the candle where the distribution happens. Buying after a vertical move on a token with a live insider cluster is buying the exit." },
        ],
      },
      {
        h2: "How to check a launch for insider wallets",
        blocks: [
          { p: "Open the token's earliest transactions and take the first ten buyers. For each, find its first incoming SOL transfer and its first transaction. Group them: same funder, same minute, same slot, same amounts. Then, for each group, add up what it still holds as a share of supply." },
          { p: "Follow the funder one step further. If the shared source is the deployer's wallet, the cluster is the launch team. If it is an exchange withdrawal address, the trace stops — a fresh wallet funded from an exchange can be anyone, and that limit is worth stating plainly rather than guessing." },
          { fine: "Free sources: Solscan for slots, first transfers and token holdings; DexScreener for the pool's opening time; AutoCat for the cluster view with remaining supply already summed, plus the same limits printed next to it." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["A dozen wallets bought in the launch slot", "Prepared buys, not reactions", "Highest"],
            ["All those wallets funded by the deployer", "One operator behind the cluster", "Highest"],
            ["Cluster still holds a large share of supply", "A wall above every rally", "High"],
            ["Wallets created minutes before the mint", "Built for this launch and nothing else", "High"],
            ["Identical priority fee and size across wallets", "One script, one config", "Medium — corroborates the rest"],
            ["Funder is an exchange withdrawal", "The trace ends; access is unproven either way", "Informational — say so, do not guess"],
          ] } },
          { fine: "The check fails in one direction more than the other: a clean funding trace does not prove the buyers were uninformed, and an untraceable one does not prove they were. Read it as evidence about preparation, not about knowledge." },
        ],
      },
    ],
    verify: {
      name: "Check a launch for insider wallets in four steps",
      intro: "Work backwards from the first buys to the wallets that were prepared for them.",
      steps: [
        ["Take the first ten buyers", "Open the token on Solscan, go to its earliest transactions and list the wallets that bought first, with their slot numbers. Note which ones share a slot — those transactions were signed before the pool opened."],
        ["Trace each wallet's first SOL", "For each buyer, open its transaction history and find the first incoming transfer of SOL. Group wallets by the address that funded them. A single funder for several first buyers is the cluster's stem."],
        ["Check whether those wallets are fresh", "A wallet whose first transaction is the launch buy, or a transfer minutes before it, was created for this launch. Count how many of the first buyers fit that description."],
        ["Add up what the cluster still holds", "Read each wallet's token accounts for this mint and sum the holdings. Compare with total supply. That percentage is the overhang above your entry — and repeat the sum after any rally, because insiders exit into strength."],
      ],
    },
    tools: [
      ["176-tool terminal", "First buyers clustered by funding and slot", "https://autocatsol.com/"],
      ["Fresh wallet", "The wallet pattern insiders are built on", "/glossary/fresh-wallet.html"],
      ["Bundler", "When the launch itself was assembled in one slot", "/glossary/bundler.html"],
      ["Bundle detection guide", "The method, step by step, in long form", "/guides/how-to-spot-solana-bundler.html"],
    ],
    related: ["fresh-wallet", "bundler", "dev-sell"],
    faq: [
      ["How can I tell if a wallet is an insider?", "Look at preparation, not at the wallet's name or its social claims. An insider wallet was funded before the launch, often by the deployer or by another fresh wallet, and its first trade is the launch buy. Three of those facts together are strong evidence; one alone is weak."],
      ["Is buying in the first slot always insider trading?", "No. Sniper bots buy in the first slot with no information at all — they watch for new pools and fire automatically. From the outside a sniper and an insider look the same, and both sell into later buyers, so the practical conclusion is the same even though the mechanism differs."],
      ["What if the early wallets were funded from an exchange?", "Then the funding trail stops and you cannot tell who is behind them. That is a real limit of public data, not a reason to assume innocence or guilt. Fall back on what those wallets do next: if they hold and then sell in a coordinated way, the coordination is still visible."],
      ["Do insider wallets always dump?", "No, but they have the option and a price at which it is rational. A cluster that bought at the bottom of the curve and still holds most of its position has a large unrealised gain and no lock-up. Treat that as a known seller rather than a partner."],
    ],
  },

  /* ==================================================================
     27 · Fresh wallet
     ================================================================== */
  {
    slug: "fresh-wallet",
    term: "Fresh Wallet",
    short: "Fresh wallet",
    title: "Fresh Wallets on Solana: What a New Wallet Hides",
    desc: "What a fresh wallet is on Solana, why launches are full of them, what the first transaction reveals, and where the trail honestly stops.",
    keywords: "fresh wallet solana, new wallet crypto, burner wallet meaning, fresh wallet cluster, solana wallet age check, wallet first transaction",
    eyebrow: "Glossary 27 · Wallet forensics",
    h1: "Fresh wallet",
    lede: "A fresh wallet is an address with almost no history — created, funded and used for one purpose, then usually abandoned. On a Solana launch, fresh wallets are how one position becomes twenty, and the only thing separating them from real buyers is how recently they were born.",
    definition: "A fresh wallet is a Solana address whose history begins immediately before the activity in question, typically created and funded in one batch, so that a single holder can appear as several independent participants.",
    quick: {
      head: "If you only check one thing, check the wallet's first transaction",
      lines: [
        "<b>Age is the signal.</b> A wallet born ten minutes before a launch did not find the token by browsing.",
        "<b>The first funder is the parent.</b> Follow the first incoming SOL transfer; fresh wallets are almost always funded from one address.",
        "<b>Fresh is not proof.</b> Privacy-minded traders, airdrop farmers and bots all use new wallets for honest reasons.",
        "<b>What matters is the group.</b> One fresh wallet is a person; thirty funded together are a position.",
      ],
    },
    sections: [
      {
        h2: "What a fresh wallet is, precisely",
        blocks: [
          { p: "A wallet on Solana costs nothing to create and nothing to hold. That is the design and it is a good one, but it means the count of wallets is not a count of people. A fresh wallet is one that exists for a single purpose: a launch buy, a claim, a vote, a transfer — and often nothing after it." },
          { p: "Launches produce them by the hundred. A team that wants a large early position cannot buy it from one wallet without being seen, so it creates twenty, funds them from one source, and buys with each. To a holder list sorted by size, that looks like twenty modest buyers. To a funding graph, it is one line." },
          { p: "The same tool is used honestly. Traders who do not want their main wallet linked to a memecoin trade use a burner. Airdrop farmers use new wallets per task. Bots generate them per run. Freshness alone says nothing about intent — only about preparation." },
          { note: "The useful question is not \"is this wallet fresh\" but \"was it funded with others, in one batch, for this token\". Freshness becomes evidence when it repeats." },
        ],
      },
      {
        h2: "What a fresh wallet's history shows",
        blocks: [
          { ul: [
            "<b>Its first transaction.</b> If it is the token buy, the wallet was created for the buy. If it is an incoming SOL transfer, the timing of that transfer is the tell.",
            "<b>The funding amount.</b> Round amounts, identical amounts across wallets and just-enough amounts for one trade are script patterns.",
            "<b>Its siblings.</b> Wallets funded in the same minute by the same address, sometimes in one batch transaction, are one operator.",
            "<b>Its afterlife.</b> A wallet that bought and never returned is a position still held; one that emptied into the same address as its siblings is a distribution.",
          ] },
          { p: "AutoCat's bundle and cluster views group wallets by funding source and first-slot timing, then print the group's combined holding. That is more useful than any single wallet's age, because a group is what can move a pool." },
        ],
      },
      {
        h2: "Where the trail honestly stops",
        blocks: [
          { p: "If the first SOL came from a centralised exchange's withdrawal address, the trail ends there. The exchange knows who withdrew, you do not, and nothing in public data recovers it. Many clusters are funded exactly this way, which is why a clean-looking funding graph is not proof of innocence." },
          { p: "The opposite limit matters too: a wallet can be old, funded from a verified exchange, and still belong to the team. History is not identity. Some operators use aged wallets with plausible histories precisely because fresh wallets are now a known flag." },
          { p: "So the honest conclusion from a fresh-wallet check is narrow: it can show that a group of buyers was assembled in advance. It cannot show who assembled them or what they intend, and it cannot see the wallets funded from an exchange." },
        ],
      },
      {
        h2: "How to check a launch for fresh-wallet clusters",
        blocks: [
          { p: "Take the first twenty buyers and for each one read its first transaction. Sort them into three piles: wallet born for this buy, wallet funded shortly before, wallet with real prior history. Then look for batches inside the first pile — the same funder, the same amount, the same minute." },
          { p: "For each batch, sum the remaining holdings. That number, as a share of supply, is the part of the launch that was assembled rather than discovered. It is also the part most likely to sell into a rally." },
          { fine: "Free sources: Solscan for a wallet's full transaction history and for batch funding transactions; DexScreener for launch timing; AutoCat for the grouped view with combined holdings and the funding source labelled, including when the source is an exchange." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["Twenty first buyers, all funded in one minute", "One operator bought the launch", "Highest"],
            ["Identical funding amounts, just enough for one buy", "A script with a per-wallet budget", "High"],
            ["First transaction is the token buy itself", "Wallet created for this launch", "High"],
            ["Wallets funded from one fresh wallet's first transfer", "A two-hop cluster trying to look organic", "High"],
            ["Batch funding in a single transaction", "One signature, many wallets", "Medium — and definitively one owner"],
            ["Funder is a known exchange withdrawal address", "Trail ends; identity unknown", "Informational"],
          ] } },
          { fine: "Clustering finds preparation. It does not find people, and it never sees the wallets funded outside the chain's view." },
        ],
      },
    ],
    verify: {
      name: "Check a launch for fresh wallets in four steps",
      intro: "Sort the first buyers by age and funding, then add up what each batch still holds.",
      steps: [
        ["List the first twenty buyers", "Open the token on Solscan and list the wallets in its earliest buy transactions with their slots. Note the time of the first trade so you can judge how quickly the rest followed."],
        ["Read each wallet's first transaction", "For each buyer, open its history and look at the very first record. A buy of this token as the first transaction, or an incoming transfer minutes before it, marks the wallet as created for the purpose."],
        ["Group by funder and batch", "Note the address that sent each wallet its first SOL, and whether several transfers share a transaction or a slot. A single batch transaction funding many wallets is one signature and therefore one owner."],
        ["Sum the remaining holdings per group", "Read each wallet's balance for this mint and total it per group. Compare with supply. That is the assembled share of the launch, and it is the overhang you would be buying under."],
      ],
    },
    tools: [
      ["176-tool terminal", "Wallets grouped by first funder, holdings summed", "https://autocatsol.com/"],
      ["Insider wallet", "When preparation implies prior knowledge", "/glossary/insider-wallet.html"],
      ["Sybil cluster", "The same idea applied to many wallets at once", "/glossary/sybil-cluster.html"],
      ["Cluster check guide", "A worked method for tracing one operator", "/guides/check-solana-wallet-sybil-cluster.html"],
    ],
    related: ["insider-wallet", "sybil-cluster", "bundler"],
    faq: [
      ["Is a fresh wallet always suspicious?", "No. Anyone who wants a meme trade separated from their main wallet, any bot and any airdrop farmer creates new addresses as a matter of course. A fresh wallet becomes meaningful when several of them share a funder, a timing and an amount — that pattern is about assembly, not about age."],
      ["Can I find out who owns a fresh wallet?", "Usually not. If the first SOL came from an exchange withdrawal address, only the exchange knows the customer, and that information is not public. You can establish that wallets were funded together; you cannot establish whose they are."],
      ["What does batch funding in one transaction mean?", "That one signature created the funding for many wallets, which means one key controlled the transaction. It is the strongest single piece of evidence that a group of buyers is one operator, stronger than matching amounts or timing, because it is a single signed action."],
      ["Do fresh wallets affect the price even after I buy?", "Yes, through their remaining holdings. If the assembled group still holds a large share, every rise gives it a place to sell. If it sold during the launch, the overhang is gone and what remains is ordinary market risk — which is still risk, just a different shape."],
    ],
  },

  /* ==================================================================
     28 · Compute units
     ================================================================== */
  {
    slug: "compute-units",
    term: "Compute Units",
    short: "Compute units",
    title: "Compute Units on Solana: CU Limits, Priority Fees, Fails",
    desc: "What compute units are on Solana, how the CU limit and price set your priority fee, and why a trade fails with a compute budget error.",
    keywords: "compute units solana, cu limit solana, compute budget exceeded, priority fee micro lamports, set compute unit price, solana transaction fee",
    eyebrow: "Glossary 28 · Execution cost",
    h1: "Compute units",
    lede: "Compute units are how Solana measures work. Every instruction costs CU, every transaction declares a limit, and the price you set per CU is what a validator is paid to include it. Understanding that triple is the difference between a fee that buys inclusion and a fee that buys a failed transaction.",
    definition: "A compute unit (CU) is Solana's unit of execution work: each transaction sets a CU limit, each instruction consumes CU up to that limit, and the priority fee is the price in micro-lamports you pay per CU.",
    quick: {
      head: "If you only check one thing, check that the limit is above what the transaction actually uses",
      lines: [
        "<b>CU is work, not money.</b> The fee is the CU limit multiplied by the price per CU, so an inflated limit raises the fee you pay even when the transaction uses less.",
        "<b>The limit must be enough.</b> If the program runs out of declared CU, the transaction fails — and you still pay the base fee.",
        "<b>Priority fee is a price, not a tip.</b> Micro-lamports per CU is a bid for block space; the same bid competes differently with a different limit.",
        "<b>Every swap is a guess at CU.</b> Wallets estimate; a busy route with more accounts and hops needs more, and the estimate can be low.",
      ],
    },
    sections: [
      {
        h2: "What a compute unit is, precisely",
        blocks: [
          { p: "Solana's runtime meters execution in compute units so that validators can bound the work a block requires. Each instruction consumes CU as it runs — a token transfer costs a fixed amount, a swap through several pools costs more, a program that loops costs more still. The transaction carries a declared limit, and execution stops if the meter reaches it." },
          { p: "Every transaction has an upper bound on that limit, and a block has a larger shared budget. When demand exceeds the block's budget, validators choose which transactions to include, and the ordering signal is the priority fee: a price per CU, denominated in micro-lamports, that you attach to the transaction." },
          { p: "The arithmetic that surprises people: the priority fee is price multiplied by limit, not price multiplied by work actually done. Declaring a limit of 1.4 million CU at a price of 10,000 micro-lamports commits 14,000 lamports of priority fee if the transaction lands, whether it used all of that headroom or a tenth of it. Over-declaring is not free." },
          { note: "The base fee is separate: 5,000 lamports per signature, charged whether the transaction succeeds or fails. Compute budget failures therefore cost money, which is why the limit is worth reading rather than trusting." },
        ],
      },
      {
        h2: "Why a transaction fails with a compute budget error",
        blocks: [
          { p: "The common failure is a limit set too low. Wallets simulate a transaction to estimate CU, and the estimate is usually close — but a swap route can change between the simulation and the send, adding a hop or an account and pushing usage past the declared limit. The program runs out, the transaction reverts, and nothing is executed." },
          { p: "The second failure is exceeding the per-transaction maximum. A badly composed transaction — many accounts, several instructions, a program doing more than it needs to — cannot fit, and raising the limit is not allowed beyond the cap. The fix is a different transaction, not a bigger number." },
          { p: "The third is subtler: a limit raised to make a trade land can make it expensive enough that the fee exceeds what the trade is worth. On a small trade the priority fee is a large percentage of the position, and a busy block can price it out entirely." },
        ],
      },
      {
        h2: "What a compute budget looks like in a transaction",
        blocks: [
          { ul: [
            "<b>ComputeBudget instructions</b> sit at the front of the transaction: one sets the unit limit, another sets the unit price. Their presence is how you can tell a wallet or bot took fee control seriously.",
            "<b>The limit field</b> is the number the runtime enforces. Compare it with the CU the transaction actually consumed — explorers show both on a landed transaction.",
            "<b>The price field</b> is micro-lamports per CU. Multiply by the limit and divide by a million to get lamports of priority fee.",
            "<b>The signature count</b> is the base fee: 5,000 lamports each, so a multi-signer transaction costs more before any priority is added.",
          ] },
          { p: "Reading both fields on a few of your own transactions is the fastest way to learn the real cost of trading. Most people pay far more priority fee than they think, because their wallet left the limit at the default maximum." },
        ],
      },
      {
        h2: "How to check and set CU before you trade",
        blocks: [
          { p: "Simulate first. A simulation returns the CU the transaction consumed on current state; add a margin of ten to thirty percent rather than setting the maximum, and set the limit to that. A tighter limit lowers the fee at the same price per CU and reduces the chance of overpaying for a trade that used half the headroom." },
          { p: "Then look at what the network is paying. Priority fees move with congestion; a quiet block needs almost nothing and a contested one needs a real bid. Paying yesterday's number into today's congestion is how a trade sits unconfirmed until its blockhash expires." },
          { fine: "Free sources: any explorer for the CU limit, CU consumed and priority fee of a landed transaction; the terminal's own fee panel for the current range on Solana; AutoCat for a fee read that names its source and the slot it was taken from." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["Limit at the maximum with a low price per CU", "The fee is bigger than it looks", "High — multiply before you send"],
            ["Repeated compute budget failures", "The estimate is systematically low for the route", "High — raise the limit with a margin"],
            ["Priority fee several times yesterday's", "Congestion; the trade may still not land", "Medium"],
            ["Near-zero priority fee in a busy block", "Cheap and unconfirmed, then expired", "Medium"],
            ["Several extra instructions in one transaction", "CU shared across them; room for the swap shrinks", "Medium"],
            ["Multi-signature transaction on a small trade", "Base fee multiplied before priority is added", "Low"],
          ] } },
          { fine: "CU settings are a cost decision, not a safety one. They decide whether the trade happens and what it costs, never whether the token is worth trading." },
        ],
      },
    ],
    verify: {
      name: "Read a transaction's compute budget in four steps",
      intro: "Four numbers on a landed transaction that explain the fee you actually paid.",
      steps: [
        ["Open a recent transaction of your own", "Take any swap you sent from your wallet and open it in an explorer. Find the compute budget instructions at the top of the instruction list; they name the limit and the price the wallet used."],
        ["Compare limit with consumed CU", "The transaction view shows CU consumed against the limit. A large gap means you paid priority fee on headroom you never used; a gap near zero means the next similar trade may fail."],
        ["Multiply out the priority fee", "Take the price in micro-lamports per CU, multiply by the limit, divide by one million. Add 5,000 lamports per signature for the base fee. That total is what the transaction cost before any trade fees."],
        ["Set the next trade with a margin", "Simulate the swap, take the CU it reports, add a margin and use that as the limit at the current network price. If it fails twice at the same margin, the route changed and the whole transaction needs rebuilding, not a larger limit."],
      ],
    },
    tools: [
      ["176-tool terminal", "Current Solana fee and CU range, with the slot named", "https://autocatsol.com/"],
      ["Priority fee", "How the bid for block space is priced", "/glossary/priority-fee.html"],
      ["Compute budget exceeded", "The error this page explains, in the error dictionary", "/errors/compute-budget-exceeded.html"],
      ["Jito bundle", "When the tip replaces the priority fee auction", "/glossary/jito-bundle.html"],
    ],
    related: ["priority-fee", "jito-bundle", "jito-tip"],
    faq: [
      ["What is a compute unit in simple terms?", "A unit of work. Every instruction in a Solana transaction consumes some, the transaction declares how many it may use, and the fee you pay for block space is a price per unit. It is the metering behind both the limit and the fee."],
      ["Why did my transaction fail with a compute budget error?", "Either the declared limit was below what the instructions actually needed, or the transaction needed more than the per-transaction maximum allows. The first is fixed by a higher limit with a margin; the second only by building a smaller transaction, for example by splitting the work or choosing a simpler route."],
      ["Does a higher CU limit mean my transaction is faster?", "No. The limit is a ceiling, not a speed. Inclusion is bought by the price per CU and by the tip if you use a bundle service. Raising only the limit raises the fee at a given price and changes nothing about when the transaction lands."],
      ["Do failed transactions cost anything?", "Yes: the base fee of 5,000 lamports per signature is charged when a transaction is included and fails, and priority fees are also charged for the compute actually consumed on failure in most cases. That is why repeated failures on a thin trade can cost more than the trade was worth."],
    ],
  },
  /* ==================================================================
     29 · Jito bundle
     ================================================================== */
  {
    slug: "jito-bundle",
    term: "Jito Bundle",
    short: "Jito bundle",
    title: "Jito Bundles on Solana: Atomic Execution and Their Limits",
    desc: "What a Jito bundle is, how up to five transactions land atomically, what the tip buys, and which protection a bundle does not provide.",
    keywords: "jito bundle, what is a jito bundle, solana atomic transaction, jito tip, mev protection solana, bundle landing rate",
    eyebrow: "Glossary 29 · Execution cost",
    h1: "Jito bundle",
    lede: "A Jito bundle is a group of up to five Solana transactions that land together or not at all, submitted through Jito's block engine with a tip attached. It is the closest thing to ordering control a normal trader can buy — and it protects against exactly one class of loss.",
    definition: "A Jito bundle is an ordered set of up to five Solana transactions executed atomically in one slot through Jito's block engine, paid for with a SOL tip that is transferred only if the bundle lands.",
    quick: {
      head: "If you only check one thing, check what the bundle is protecting you from",
      lines: [
        "<b>Atomic means together or not at all.</b> If one transaction in the bundle fails, none of the others execute.",
        "<b>It buys ordering, not price.</b> A bundle keeps an attacker's transaction from being inserted between yours; it does not improve the pool you trade against.",
        "<b>The tip is the bid.</b> Paid in SOL to a Jito tip account, only when the bundle is included, and it competes with everyone else's tips.",
        "<b>Not landing costs nothing but time.</b> The bundle can be dropped, and the pool may have moved by the time you retry.",
      ],
    },
    sections: [
      {
        h2: "What a Jito bundle is, precisely",
        blocks: [
          { p: "Solana's normal path puts your transaction into a mempool and lets a leader order it against everything else. That ordering is what makes a sandwich possible: someone sees your swap, buys in front of it, and sells behind it. A bundle changes the ordering question by submitting your transactions together, in a fixed sequence, directly to a block engine that builds blocks with them." },
          { p: "The bundle holds up to five transactions, executed in order, atomically. If any one fails, the whole bundle is discarded — nothing executes. That property is what makes a bundle useful for strategies that must not half-happen, such as a buy followed by a sell, or a two-leg arbitrage." },
          { p: "The price of inclusion is a tip: a SOL transfer to a Jito tip account, included as the final transaction in the bundle. The tip is only paid if the bundle lands, which is why it is often described as pay-for-success. In practice, the tip is a bid in an auction and a low bid simply does not land." },
          { note: "A bundle is a delivery mechanism. It has no opinion about what you are buying, and it cannot stop a token from going to zero." },
        ],
      },
      {
        h2: "What a bundle actually protects against",
        blocks: [
          { p: "The protection is against insertion. If your swap is inside a bundle that lands in a slot, no other transaction can be placed between the transactions of that bundle. A searcher cannot back-run your buy within the same bundle, and if the whole bundle is atomic, a front-run that would make your second leg fail kills the first leg too." },
          { p: "That is a real protection and it is the reason bundles exist. It is also narrower than the marketing suggests. A bundle does not remove the price impact of your own order, does not stop someone from buying before your bundle in an earlier slot, and does not make a thin pool deep. Slippage on your own size is untouched." },
          { p: "The other cost is the tip itself. On a small trade the tip can be a meaningful percentage of the position, and it is paid in addition to the base fee, priority fee and trading fees. For a trade whose edge is a few percent, the tip plus fees can consume the edge before the price moves." },
        ],
      },
      {
        h2: "How a bundle shows up on chain",
        blocks: [
          { ul: [
            "<b>The transactions share a slot</b> and land consecutively. A bundle that half-executed is not a bundle — atomicity means all or nothing.",
            "<b>The tip transfer is the last instruction</b> of the last transaction, sent to one of Jito's tip accounts. Its size is the bid that bought inclusion.",
            "<b>The bundle id</b> is visible through Jito's own explorer, which shows whether the bundle landed and which slot it occupied.",
            "<b>The failure mode is absence.</b> A bundle that did not land leaves no trace on chain, only a record with the block engine.",
          ] },
          { p: "Reading a bundle is how you learn what a trade really cost: the tip is often larger than the priority fee it replaces, and it is the number most often left out of a fee comparison." },
        ],
      },
      {
        h2: "How to use a bundle without overpaying",
        blocks: [
          { p: "Decide first whether you need one. If your risk is a sandwich on a large swap in a thin pool, a bundle is the right tool. If your risk is that the token is bad or the pool is shallow, a bundle solves nothing and costs a tip." },
          { p: "Then size the tip against the trade. Look up what bundles are paying in the current slot — the block engine publishes landing rates against tip size — and compare that with the value of the protection. A tip larger than the slippage you are trying to avoid is a donation." },
          { fine: "Free sources: Jito's explorer for bundle landing data and tip distributions; Solscan for the tip transfer in a landed transaction; AutoCat for the same liquidity and slippage view the bundle will trade into, so you know whether ordering is even the problem." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["A tip larger than the slippage it protects", "You paid more than the risk", "High — recompute before sending"],
            ["Bundle used on a deep, liquid pair", "Ordering was never the risk", "Medium — wasted cost"],
            ["Repeated bundles that never land", "The tip is below the market", "Medium — raise it or stop"],
            ["A bundle sold as \"MEV-proof\"", "It protects ordering, not price or token quality", "Informational — read the claim closely"],
            ["Bundle wrapping a two-leg trade with no hedge", "Atomicity means both legs fail together, including your exit", "Medium"],
            ["Tip paid in a token rather than SOL", "Not a Jito tip; check what the service is actually doing", "High"],
          ] } },
          { fine: "Bundles are an execution choice. They change who can stand in front of you, never what is behind you." },
        ],
      },
    ],
    verify: {
      name: "Check a bundle and its cost in four steps",
      intro: "Four readings on Jito's explorer and the landed transaction, before you trust a bundle with a trade.",
      steps: [
        ["Confirm the bundle landed as one unit", "Open the bundle id on Jito's explorer and check its slot and status. A landed bundle shows every transaction in the same slot, in order. If only part of your strategy appears on chain, the bundle did not execute as one."],
        ["Find the tip transfer", "Open the last transaction of the bundle and find the SOL transfer to a Jito tip account. That amount is what inclusion cost, and it is separate from the priority fee and trading fees."],
        ["Compare tip with the risk you are avoiding", "Estimate what a sandwich or a failed second leg would have cost — usually a few percent of position size on a bad fill — and compare. A tip above that estimate is a cost with no matching benefit."],
        ["Check the pool your bundle trades into", "Read the pool's depth and the price impact of your size. If the impact is the dominant cost, ordering is not your problem and a bundle cannot help; if the pool is deep and your risk is insertion, the bundle earns its tip."],
      ],
    },
    tools: [
      ["176-tool terminal", "Depth, impact and fee before you buy ordering", "https://autocatsol.com/"],
      ["Jito tip", "The tip itself, and how it is priced", "/glossary/jito-tip.html"],
      ["MEV sandwich", "The attack a bundle is meant to stop", "/glossary/mev-sandwich.html"],
      ["Jito and MEV guide", "The long version, with worked examples", "/guides/solana-jito-mev-protection-guide.html"],
    ],
    related: ["jito-tip", "mev-sandwich", "compute-units"],
    faq: [
      ["Does a Jito bundle guarantee my transaction lands?", "No. A bundle is submitted to a block engine and included if the leader accepts it and the tip is competitive. It can be dropped, and the pool can move before you retry. Bundles raise the chance of landing in a chosen order; they do not guarantee inclusion."],
      ["Is a Jito bundle the same as MEV protection?", "It protects against one kind of MEV: an attacker inserting a transaction between yours inside the same bundle or slot. It does not protect against your own price impact, against a bad token, or against someone trading ahead of your bundle in an earlier slot. Calling it MEV protection is shorthand, not a guarantee."],
      ["Do I pay the tip if the bundle fails?", "The tip transfer is part of the bundle, so if the bundle does not land, the transfer does not happen. You still pay the base fee and any priority fee for transactions that were included and failed, but the tip itself is conditional on inclusion."],
      ["Why is my bundle landing rate so low?", "Usually the tip is below what the current slot is paying, or the bundle conflicts with a state change in the block. Landing rates are published against tip size for a reason: a bundle is an auction bid, and being outbid looks identical to a broken tool from the outside."],
    ],
  },

  /* ==================================================================
     30 · Transfer hook
     ================================================================== */
  {
    slug: "transfer-hook",
    term: "Transfer Hook",
    short: "Transfer hook",
    title: "Token-2022 Transfer Hooks: What Runs on Every Transfer",
    desc: "What a Token-2022 transfer hook is, how it can block a sale, where its authority sits, and how to read it on the mint before you buy.",
    keywords: "token 2022 transfer hook, transfer hook solana, transfer hook blocked, solana token cant sell, token extension hook check",
    eyebrow: "Glossary 30 · Token control",
    h1: "Transfer hook",
    lede: "A transfer hook is a Token-2022 extension that runs an external program every time the token moves. It exists for allowlists, royalties and compliance, and it can also refuse your transfer — which makes it the quietest way to build a token that only some people can sell.",
    definition: "A transfer hook is a Token-2022 mint extension that names a program executed on every transfer of that mint, with an authority that can change the program, letting the issuer add rules that can reject a transfer.",
    quick: {
      head: "If you only check one thing, check whether the mint has a transfer hook at all",
      lines: [
        "<b>It runs on every transfer.</b> Not on mint, not on the pool, on the movement of the token between accounts — including your sell.",
        "<b>It can reject.</b> The hook program decides whether the transfer proceeds, so a hook that requires an allowlist is a hook that can block you.",
        "<b>There is an authority.</b> The hook's authority can point the mint at a different program, so the rules can change after you buy.",
        "<b>Legacy SPL tokens cannot have one.</b> This is a Token-2022 feature, so the first question is which program owns the mint.",
      ],
    },
    sections: [
      {
        h2: "What a transfer hook is, precisely",
        blocks: [
          { p: "Token-2022 lets a mint attach extensions that change how the token behaves. Most are self-contained — a transfer fee, a permanent delegate, a freeze authority — but the transfer hook is different: it names an external program, and the token program calls that program on every transfer to ask whether the transfer may proceed." },
          { p: "The extension stores two things on the mint: the hook program's address and an authority. The authority matters more than it first appears. It can update the mint to point at a different program, which means the rules you read today are not necessarily the rules that will apply to your exit." },
          { p: "Hooks are not inherently hostile. Allowlists are a legitimate compliance tool, and royalty enforcement is a real use. But the mechanism is a gate: the hook decides, on every transfer, whether the sender may move the token. A hook that returns success for the team's wallets and failure for everyone else is a token that can be bought but not sold." },
          { note: "The hook also brings extra accounts into the transaction. Token-2022 resolves those through an extra-account metas list stored under a program-derived address for the mint, which is why hook transactions are larger and cost more CU." },
        ],
      },
      {
        h2: "How a hook shows up on chain",
        blocks: [
          { ul: [
            "<b>The extension list on the mint</b> names TransferHook, with the hook program id and the authority. If it is absent, there is no hook.",
            "<b>The extra-account metas account</b> at the derived address holds the additional accounts the hook needs. Its presence tells you the hook is wired, not merely declared.",
            "<b>The hook program itself</b> has its own owner and, often, an upgrade authority. A hook program someone can upgrade can change its rules without touching the mint.",
            "<b>Transfer transactions</b> from other holders show whether transfers succeed. A token whose recent sells are all failures is the pattern to look for.",
          ] },
          { p: "AutoCat's terminal reads the extension list and prints the hook program and its upgrade authority next to the mint, so the answer to \"can this token block me\" comes before the price chart does." },
        ],
      },
      {
        h2: "Why a hook is worse than a freeze authority",
        blocks: [
          { p: "A freeze authority is visible in the same way, but it is a single switch with a well-understood meaning: an account can be frozen and then cannot send or receive. A hook can be conditional. It can allow the first ten sells and reject the eleventh. It can allow sells below a size and reject the exit that matters. It can allow anyone whose wallet appears on a list that the issuer maintains off chain." },
          { p: "That conditionality is why a hook is the harder risk to price. With a freeze authority you check one field. With a hook you have to read someone else's program, and even then the program can be upgraded or its list changed. What you are trusting is not a field but a developer and an authority." },
          { p: "The practical consequence: if you cannot read the hook program, treat an open hook authority as a sell risk. Not a certainty — many tokens with hooks trade normally — but a risk that belongs next to the price you are paying." },
        ],
      },
      {
        h2: "How to check a mint for a transfer hook",
        blocks: [
          { p: "Open the mint on an explorer and look at the token program first. If it is the legacy SPL token program, stop: there are no extensions and no hook. If it is Token-2022, read the extensions list and look for TransferHook." },
          { p: "If the extension is there, note the hook program and its authority, then open the program. Is it upgradeable, and who holds the upgrade authority? Read what the program does on a transfer, and check whether its allowlist is on chain or off. Then read recent transfers of the same mint: successful sells by wallets that are not obviously the team are the only evidence that the gate opens." },
          { fine: "Free sources: Solscan's token-2022 extension view for the mint; the program account for upgrade authority; the token's transfer history for recent successes and failures; AutoCat for the extension list with the hook and authority named in one screen." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["TransferHook on the mint with an open authority", "The rules can change after you buy", "Highest"],
            ["Hook program is upgradeable by a single wallet", "The gate can be rewritten at will", "High"],
            ["Recent transfers by non-team wallets fail", "The gate is already closed to outsiders", "High"],
            ["Hook wired to an allowlist maintained off chain", "You cannot see whether you are on it", "High"],
            ["Hook on a token promoted as a normal memecoin", "The risk was not disclosed", "Medium — read before buying"],
            ["Hook and a transfer fee together", "Two costs on every move, one of them optional", "Medium"],
          ] } },
          { fine: "A hook does not make a token a scam and a hook-free token is not safe. It is one permission among several, and it is the one most often left out of a token's marketing." },
        ],
      },
    ],
    verify: {
      name: "Check a mint for a transfer hook in four steps",
      intro: "Mint, extension, program, behaviour — in that order, all free.",
      steps: [
        ["Identify the token program", "Open the mint account and read its owner. The legacy SPL token program has no extensions, so there is nothing further to check. Token-2022 is where a hook can exist."],
        ["Read the extension list", "On the mint's Token-2022 view, list every extension. Note TransferHook specifically: its program id and its authority. Also note a transfer fee, a permanent delegate or a freeze authority while you are there, because they combine."],
        ["Open the hook program", "Read the program account's owner and upgrade authority, then the program's instructions if any explorer exposes them. An upgradeable program with one authority means the rules are a promise, not a constraint."],
        ["Read recent transfers", "Look at the token's recent transfer transactions from wallets that are not the deployer. Successful sells by ordinary holders are the only public evidence that the hook lets people out; a run of failures is the opposite evidence and much louder."],
      ],
    },
    tools: [
      ["176-tool terminal", "Extension list, hook authority and flags in one screen", "https://autocatsol.com/"],
      ["Token-2022", "The program that makes extensions possible", "/glossary/token-2022.html"],
      ["Freeze authority", "The simpler sell-block next door to this one", "/glossary/freeze-authority.html"],
      ["Token-2022 risks guide", "The long version with a worked example", "/guides/token-2022-freeze-authority-risks.html"],
    ],
    related: ["token-2022", "permanent-delegate", "freeze-authority"],
    faq: [
      ["Can a transfer hook stop me from selling?", "Yes. The hook program runs on every transfer and can reject it. Whether it will depends on the program and on its rules, which is why an open hook authority with an unreadable program is treated as a sell risk rather than a technical detail."],
      ["How is a transfer hook different from a freeze authority?", "A freeze authority freezes an account, which blocks both sending and receiving and is visible as one switch. A transfer hook evaluates each transfer and can allow some and reject others, so it can be selective in ways a freeze cannot. The hook is also upgradeable through its authority, which freeze is not."],
      ["Do all Token-2022 tokens have transfer hooks?", "No. Extensions are chosen per mint. Many Token-2022 mints have nothing more than metadata or a transfer fee, and no hook at all. The only way to know is to read the mint's extension list, which any explorer shows."],
      ["Is a token with a transfer hook a scam?", "Not necessarily. Hooks are used for legitimate compliance, allowlists and royalty enforcement. The question is whether you can see the rule and whether the authority holding it is a person you would trust with your exit. If you cannot read it, price the risk in rather than assume it away."],
    ],
  },

  /* ==================================================================
     31 · Metadata update authority
     ================================================================== */
  {
    slug: "metadata-update-authority",
    term: "Metadata Update Authority",
    short: "Update authority",
    title: "Metadata Update Authority: The Right to Rename a Token",
    desc: "What the metadata update authority can change on a Solana token, how a bait-and-switch works, and how to read isMutable for free.",
    keywords: "metadata update authority, solana token metadata mutable, metaplex update authority, token name changed scam, isMutable solana token",
    eyebrow: "Glossary 31 · Token control",
    h1: "Metadata update authority",
    lede: "The metadata update authority can change a token's name, symbol, logo and links after you buy it. It is the one permission that lets everything you verified about a token's identity be replaced with something else, and it is readable in a single field.",
    definition: "The metadata update authority is the address allowed to modify a Solana token's on-chain metadata — name, symbol, image URI, socials, creators — and to set the metadata immutable, so an open authority can rebrand a token after purchase.",
    quick: {
      head: "If you only check one thing, check whether the metadata is mutable at all",
      lines: [
        "<b>Two fields decide it:</b> the update authority and the isMutable flag. Immutable metadata cannot be renamed by anyone, including the team.",
        "<b>A rename is a bait-and-switch.</b> You checked the token's name, logo and links; those can all be replaced with a different project's.",
        "<b>The authority can be transferred.</b> An update authority can hand the right to another wallet, so a revoked-looking setup can come back.",
        "<b>Token-2022 has its own metadata.</b> Newer mints can carry metadata in a mint extension with its own update authority — check both.",
      ],
    },
    sections: [
      {
        h2: "What the metadata update authority is, precisely",
        blocks: [
          { p: "A Solana token mint holds supply and decimals. It does not hold a name. What you see in a wallet — the token's name, its ticker, its logo, the website and social links — lives in a separate metadata account, historically one created under the Metaplex token metadata program." },
          { p: "That account names an update authority and a mutable flag. With an open authority and mutable metadata, the holder of that address can rewrite the name, the symbol, the URI that points at the image and any of the attachment links. Then they can set the metadata immutable, or not." },
          { p: "Two consequences follow. The first is identity: everything you think you verified by looking at a token's name is a field someone can edit. The second is credit: a project can rename a dead token into the name of a live one, or into a name that looks like a legitimate project, and catch buyers who search by ticker." },
          { note: "Token-2022 mints can carry metadata in the mint's own metadata extension instead. That has a separate update authority field inside the mint. If you check only the Metaplex account you will miss it, and if you check only the mint you will miss the other." },
        ],
      },
      {
        h2: "How the bait-and-switch works",
        blocks: [
          { p: "The setup is cheap: launch a token with harmless metadata, build a small chart, then change the name and image to something people are already searching for. The old holders now own a token whose identity changed under them, and new buyers arrive believing they found the real thing." },
          { p: "A variant targets the token's own community: the metadata is changed to a new name and a new Telegram link, and the community is told the project rebranded. The supply, the pool and the holders are unchanged. Whoever holds the update authority has just performed a CTO without changing a single wallet." },
          { p: "The third variant is the retirement. A token becomes immutable and popular, and later the same operator launches a new mint with the old name and copies the logo URI. Checking the mint address, not the name, is the only defence — and it is the reason every check page here starts from the mint." },
        ],
      },
      {
        h2: "What the field does not tell you",
        blocks: [
          { p: "An immutable metadata account does not make the token honest. The image URI can point to content that changes at the source, so an immutable token can still show a different picture tomorrow if the URI is hosted somewhere editable. The on-chain field fixes the string, not the file it names." },
          { p: "An open authority does not mean a rename is coming. Most live projects keep metadata mutable for a while to fix typos and links, and many never touch it. The permission is a risk, not a verdict — but it is a permission that changes what the name means." },
          { p: "Nor does the authority tell you who holds it. If the update authority is a wallet with no history, its identity is unknown; if it is a multisig, the risk is shared. Read the address, not the badge on a website." },
        ],
      },
      {
        h2: "How to check metadata authority for free",
        blocks: [
          { p: "Open the mint on an explorer and find its metadata account. Read three fields: the update authority, whether the metadata is mutable, and the URI. Then open the URI and see what it points at — an immutable token pointing at a decentralised store is a different object from one pointing at a web host anyone can edit." },
          { p: "Check the authority's other tokens too. A wallet that is the update authority for a dozen mints launched in a week is an operator, not a project. That pattern is visible in its token accounts and is often more informative than the metadata of any single token." },
          { fine: "Free sources: Solscan's token metadata view for the metaplex account; the metadata URI for the image and socials; the update authority's token list for the operator pattern; AutoCat for the metadata fields and the mint's Token-2022 extensions side by side." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["Metadata mutable, update authority is a fresh wallet", "Identity can change and its holder is unknown", "High"],
            ["Name or symbol recently changed", "A rebrand or a bait-and-switch; the two look alike", "High — check the mint address"],
            ["Metadata URI on an editable host", "The image can change even after immutability", "Medium"],
            ["One wallet is update authority for many mints", "An operator running a series of launches", "Medium"],
            ["Metadata says immutable but a Token-2022 extension has its own authority", "Two metadata paths, one unchecked", "Medium — read both"],
            ["Name matches a well-known token, mint does not", "A copy aimed at search traffic", "Highest — the mint is the token"],
          ] } },
          { fine: "Metadata is the label, not the product. Every check on this site starts from the mint address for exactly this reason." },
        ],
      },
    ],
    verify: {
      name: "Check a token's metadata authority in four steps",
      intro: "Four fields, all free, in the order that catches a rename before it catches you.",
      steps: [
        ["Start from the mint, never the name", "Copy the mint address from a source you trust and open it directly. Names and tickers are metadata; the mint address is the only identifier that cannot be changed by an update authority."],
        ["Read the metadata account", "On an explorer, open the token's metadata: note the update authority, the isMutable flag and the URI. If isMutable is false, nobody can rename this account; if it is open, note who holds the authority."],
        ["Check for a second metadata path", "If the mint is Token-2022, open its extension list and look for a metadata extension with its own update authority. A mint can have both paths, and the unchecked one is the one that will be used."],
        ["Read the authority's footprint", "Open the update authority's wallet and list the mints it controls. Many mints launched close together by one wallet means an operator; a multisig with named signers is a different risk. Neither is a guarantee, but the pattern is checkable."],
      ],
    },
    tools: [
      ["176-tool terminal", "Mint, metadata fields and extensions on one screen", "https://autocatsol.com/"],
      ["Token-2022", "Where the second metadata authority lives", "/glossary/token-2022.html"],
      ["Fake airdrop", "The other identity trick buyers fall for", "/glossary/fake-airdrop.html"],
      ["Rug pull", "The mechanics a rename is usually hiding", "/glossary/rug-pull.html"],
    ],
    related: ["token-2022", "rug-pull", "fake-airdrop"],
    faq: [
      ["What can the metadata update authority change?", "The name, the symbol, the URI that points at the logo and description, the attached social links, and the creator list, depending on the metadata program. It can also set the metadata immutable, which permanently ends its own power over that account."],
      ["How can a token's name change after I buy it?", "Because the name is not part of the mint. It lives in a metadata account with an update authority and a mutable flag. If the authority is open, its holder can write a new name and image, and every wallet and chart will show the new one."],
      ["Does immutable metadata mean the token is safe?", "No. It means the metadata account cannot be renamed. The URI it points to can still resolve to different content if the host allows edits, the mint's authorities can still be open, and the pool can still be withdrawn. Immutability fixes one field."],
      ["Why does the same ticker appear on several mints?", "Because tickers are not unique. Anyone can create a mint with any symbol and copy a logo URI. That is why the mint address — not the name, not the ticker, not the logo — is the identifier to check and to share."],
    ],
  },

  /* ==================================================================
     32 · Token account rent
     ================================================================== */
  {
    slug: "token-account-rent",
    term: "Token Account Rent",
    short: "Account rent",
    title: "Token Account Rent: The 0.00075 SOL You Can Get Back",
    desc: "What token account rent is on Solana, why every token holder pays it, how much it costs, and how closing empty accounts gets it back.",
    keywords: "solana token account rent, rent exempt solana, close token account rent, solana account rent cost, rent reclaim solana, ata rent",
    eyebrow: "Glossary 32 · On-chain data",
    h1: "Token account rent",
    lede: "Every token account on Solana holds a small deposit to keep the network from storing data for free. It is about 0.00075 SOL per account — trivial once, and less trivial across a wallet full of dead positions that nobody ever closes.",
    definition: "Token account rent is the rent-exempt SOL deposit a token account must hold, around 0.00075 SOL for a standard 165-byte SPL account, refunded to the owner when the account is closed.",
    quick: {
      head: "If you only check one thing, check how many empty token accounts you are still paying for",
      lines: [
        "<b>It is a deposit, not a fee.</b> The lamports sit in the account and come back when the account is closed.",
        "<b>Every mint means a new account.</b> One per token per wallet, so a wallet that touched fifty memecoins holds fifty deposits.",
        "<b>Token-2022 accounts cost more.</b> Extensions make the account larger, and rent scales with size.",
        "<b>Closing is free money and a smaller footprint.</b> Empty accounts can be closed and the deposit reclaimed at any time.",
      ],
    },
    sections: [
      {
        h2: "What account rent is, precisely",
        blocks: [
          { p: "Solana charges for permanent storage through rent. An account must hold enough lamports to be rent-exempt, a threshold based on its size and a nominal annual rate, and an account that holds the threshold pays nothing further. A standard SPL token account is 165 bytes, which puts its rent-exempt minimum at about 0.00075 SOL." },
          { p: "That deposit is not spent. It stays in the account as lamports, and when the account is closed the balance returns to the owner. So the cost of holding a token is not the deposit itself but the fact that it is locked while the account exists — and the fact that nobody bothers to close accounts they have forgotten." },
          { p: "Token-2022 changes the arithmetic. Extensions add bytes to the account, and rent scales with size, so a mint with several extensions costs more per holder account than a legacy token. That difference is small per account and worth knowing when a token's tooling creates accounts on your behalf." },
          { note: "Associated token accounts are the usual case: a deterministic account per mint, created the first time you receive that token, and closed only if someone chooses to close it." },
        ],
      },
      {
        h2: "Where the deposit goes and how it comes back",
        blocks: [
          { ul: [
            "<b>Creation.</b> When a token account is first created, the payer funds the rent-exempt minimum. If a service creates it for you, that service paid and you may owe it nothing — or the cost may be bundled into a fee.",
            "<b>Holding.</b> While the account exists, the lamports are locked in it. They are visible as its balance, separate from the token's balance.",
            "<b>Closing.</b> An account with zero token balance can be closed, which returns the lamports to the owner and frees the account. Some wallets and tools expose a single button for all empty accounts.",
            "<b>Dust in the account.</b> To close an account you must empty it, so a few leftover base units can keep a deposit locked indefinitely.",
          ] },
          { p: "The aggregate number is what makes this worth a page. A trader who has touched a hundred tokens holds roughly 0.2 SOL in deposits, scattered across accounts they cannot see in a token list because the balances are zero." },
        ],
      },
      {
        h2: "Why rent matters beyond the pennies",
        blocks: [
          { p: "Rent is a cost of interacting, and it shows up in places people do not expect. A tool that creates a new token account per operation is charging you rent each time, which is a real cost of using it. A wallet that never closes empty accounts slowly accumulates locked SOL that looks like a missing balance." },
          { p: "Rent also explains some transaction failures. A transaction that creates an account without funding the rent-exempt minimum fails with an insufficient-lamports-for-rent error, and the message does not always say which account. Reading the transaction's account list, and each account's size, explains it." },
          { p: "For a project, rent is a design decision: whether holders' accounts are created once, whether empty ones are closed, and whether the deposit is paid by the user or the project. For a holder, it is a small refund waiting for a minute of attention." },
        ],
      },
      {
        h2: "How to check and reclaim token account rent",
        blocks: [
          { p: "List your token accounts and their balances, then look for accounts holding zero of the token but a rent deposit of about 0.00075 SOL. Each of those is reclaimable. Do not close an account that holds a position you still want, and be careful with accounts someone else may need to send to — a closed account can be recreated, but only by whoever pays for it." },
          { p: "Then check the size of accounts for Token-2022 mints: an account with extensions holds more lamports, so its reclaim value is higher and its creation cost was too. Explorers show the account's size and its lamport balance side by side, which is the whole calculation." },
          { fine: "Free sources: Solscan's wallet view for token accounts and their lamport balances; any wallet that lists empty accounts with a close action; AutoCat for a read of your wallet's accounts with the rent total summed, using public data only." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["Dozens of empty token accounts", "Locked deposits across dead positions", "Low — free money, take it when convenient"],
            ["A tool creating a new account per action", "You pay rent each time", "Medium — check what it charges"],
            ["Insufficient lamports for rent on a transfer", "The receiving account's deposit is not funded", "High for that transaction"],
            ["Token-2022 accounts much larger than 165 bytes", "Extensions; higher deposit and higher creation cost", "Low"],
            ["Dust left in accounts you want to close", "The deposit stays locked until the balance is zero", "Low"],
            ["A wallet showing less SOL than you expect", "Some of it is rent, spread across accounts", "Informational"],
          ] } },
          { fine: "Rent is not a risk, it is bookkeeping. It never makes a bad trade good and never makes a good one bad — it just sits there until someone closes the account." },
        ],
      },
    ],
    verify: {
      name: "Check your token account rent in four steps",
      intro: "Find the locked deposits, separate the reclaimable from the needed, and take back what is free.",
      steps: [
        ["List every token account in the wallet", "Use an explorer's token account view rather than a token list, because zero balances are hidden in most token lists. You want the accounts, their sizes and their lamport balances."],
        ["Separate empty from held", "An account holding zero of its token but about 0.00075 SOL is reclaimable. An account holding a position stays. Note any account holding dust: it cannot be closed until the dust is moved or burned."],
        ["Read the size of Token-2022 accounts", "Compare each account's size with 165 bytes. Larger accounts carry extensions and a larger deposit, which also tells you the token has extensions worth reading before you trade it again."],
        ["Close the empty ones and confirm the return", "Use a wallet feature or a tool that closes empty accounts, then confirm the lamports arrived and the accounts are gone. Recheck after a busy trading week; the list refills quickly."],
      ],
    },
    tools: [
      ["176-tool terminal", "Wallet accounts, sizes and rent in one view", "https://autocatsol.com/"],
      ["Associated token account", "Why one account exists per mint per wallet", "/glossary/associated-token-account.html"],
      ["Insufficient lamports for rent", "The error this deposit causes", "/errors/insufficient-lamports-for-rent.html"],
      ["Token-2022", "Why some accounts are bigger than others", "/glossary/token-2022.html"],
    ],
    related: ["associated-token-account", "token-2022", "priority-fee"],
    faq: [
      ["How much is rent for a Solana token account?", "About 0.00075 SOL for a standard 165-byte SPL token account, which is the rent-exempt minimum at Solana's rent rate for that size. Token-2022 accounts with extensions are larger and hold proportionally more. The exact figure is printed on the account, so read it rather than trusting a constant."],
      ["Do I get the rent back?", "Yes, when the account is closed. The lamports are a deposit held in the account, and closing an empty account returns them to the owner. The catch is that the account must hold zero tokens first, so any dust has to be moved or burned."],
      ["What happens if an account is not rent-exempt?", "An account below the rent-exempt threshold is charged rent over time, and if its balance runs down it can be purged from the ledger. In practice wallets and programs always fund the exempt minimum at creation, because a purged token account would take its token balance with it."],
      ["Is closing token accounts safe?", "For an empty account you no longer expect to receive that token into, yes. It can be recreated later by anyone who pays the deposit. The risks are closing an account that still holds a position, or one that something else expects to exist — so check the balance, not just the name."],
    ],
  },
  /* ==================================================================
     33 · Price impact
     ================================================================== */
  {
    slug: "price-impact",
    term: "Price Impact",
    short: "Price impact",
    title: "Price Impact on Solana: Why Your Fill Is Not the Quote",
    desc: "What price impact is, how it differs from slippage tolerance, how to compute it from pool reserves, and when it decides a trade.",
    keywords: "price impact solana, price impact vs slippage, how to calculate price impact, solana swap price impact, constant product price impact",
    eyebrow: "Glossary 33 · Execution cost",
    h1: "Price impact",
    lede: "Price impact is the distance between the price a pool quotes and the average price your own order fills at. It is not a fee, not a tolerance and not something a better wallet avoids: it is the pool reacting to your size, and on a thin memecoin pool it is usually the largest cost in the trade.",
    definition: "Price impact is the change in a pool's price caused by your own order: the difference between the spot price before the trade and the average fill price, growing with order size relative to pool reserves.",
    quick: {
      head: "If you only check one thing, check the impact of your size, not the price on the chart",
      lines: [
        "<b>Your order moves the price.</b> On a constant-product pool, selling Δx into reserves of x moves the price by roughly Δx/(x+Δx).",
        "<b>Tolerance is not impact.</b> Slippage tolerance is what you allow; price impact is what your order actually causes. A tolerance above the impact fills you at your own bad price.",
        "<b>Depth is the only cure.</b> A better router finds deeper pools; nothing finds liquidity that is not there.",
        "<b>It is paid twice on a round trip.</b> Buying moves the price up, and you sell into the pool you just moved.",
      ],
    },
    sections: [
      {
        h2: "What price impact is, precisely",
        blocks: [
          { p: "An automated market maker has no order book and no counterparty. When you buy, you take tokens out of the pool and put SOL in, so the ratio of the two reserves changes and the price changes with it. Price impact is that change, measured against the price before you traded." },
          { p: "For a constant-product pool the arithmetic is exact and public. If the pool holds x of the token you are selling and y of the token you are buying, selling an amount Δx returns Δy = y·Δx/(x+Δx), before fees. The average price you received is Δy/Δx, and the gap between that and y/x is your impact — approximately Δx/(x+Δx) as a fraction." },
          { p: "That formula is the reason small trades on deep pools feel free and large trades on thin pools feel like robbery. At 1% of the reserve, impact is about 1%. At 10% of the reserve, it is about 9%. At 50%, it is about 33% and no fee or setting changes it." },
          { note: "On concentrated pools — Orca Whirlpools, Meteora DLMM — impact is not one formula. It is whatever the liquidity in the bands your order crosses says, which is why those pools need a depth ladder rather than a single reserve number." },
        ],
      },
      {
        h2: "Price impact versus slippage versus fees",
        blocks: [
          { p: "Three costs are routinely confused. Price impact is caused by your order and is determined by the pool's depth. Slippage is the difference between the expected price and the executed price, which includes impact plus any price movement between quoting and landing. Slippage tolerance is the maximum you permit before the transaction reverts." },
          { p: "Fees are separate again: the pool's fee is taken on the amount, on each leg. On a thin pool the fee is usually the smaller number. Losing 8% to impact on a 0.25% fee pool is a normal outcome for a large trade; the fee was never the problem." },
          { p: "The setting that hurts most is a tolerance wide enough to swallow a bad fill. Wallets default to something between half a percent and a few percent. On a memecoin with shallow liquidity, a 5% tolerance means the pool can fill you 5% worse than quoted and the transaction still succeeds. A tolerance should be slightly above your measured impact, not far above it." },
        ],
      },
      {
        h2: "How impact shows up in a transaction",
        blocks: [
          { ul: [
            "<b>The quote</b> is the pool's spot price at the moment of quotation, not the price you will get.",
            "<b>The minimum received field</b> is the floor the transaction accepts, computed from the quote and your tolerance. It is the number that decides whether the swap reverts.",
            "<b>The fill</b> is visible in the token balance change on the transaction. Compare it with the quote and with the pool's price afterwards; the difference is the impact plus the fee.",
            "<b>The pool afterwards</b> has different reserves and a different price, because you changed them. That is the definition, not a side effect.",
          ] },
          { p: "Reading your own fills this way teaches more than any calculator: after five or six trades on a pool you know what a given size costs, and the number stops being a surprise." },
        ],
      },
      {
        h2: "How to measure price impact before you trade",
        blocks: [
          { p: "For a constant-product pool, read the reserves and compute: impact ≈ your size ÷ (their reserve + your size). For a concentrated pool, use a depth ladder that crosses bins or ticks. Either way, the number to use is for your whole position, including the exit if you plan to sell into the same pool." },
          { p: "Then compare impact with your edge. If you believe the token can move 20% and the round trip costs 12% in impact and fees, the trade needs to be right by a wide margin. That comparison — not the chart — is the honest reason most fast trades on thin pools lose." },
          { fine: "Free sources: pool reserves on any explorer; DexScreener for a second depth reading; AutoCat's ladder for the impact of the size you type, with the pool's fee applied and the source named." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["Impact above a few percent for your size", "The pool is thin relative to your order", "Highest — size down or skip"],
            ["Tolerance far above measured impact", "You have authorised a fill you did not intend", "High"],
            ["Quote moves sharply between refresh and send", "Depth is being consumed by others too", "High"],
            ["Same token, several pools, one much deeper", "Routing matters more than the token", "Medium"],
            ["Round trip planned on the same pool", "You pay impact twice, in opposite directions", "Medium"],
            ["A \"no slippage\" claim on a thin pool", "Either a lie or a limit order in disguise", "Informational — read the mechanism"],
          ] } },
          { fine: "Impact is arithmetic, not opinion. It can be computed from public reserves before you sign, and it does not care how good the story is." },
        ],
      },
    ],
    verify: {
      name: "Measure price impact in four steps",
      intro: "Four readings that turn \"the price looks fine\" into a number you can compare with your edge.",
      steps: [
        ["Find the pool that would fill you", "Paste the mint into a terminal or open it on DexScreener and pick the pool with the most liquidity in the pair you want. Impact is a property of that pool, not of the token."],
        ["Read the reserve you trade into", "On the pool account, read the balance of the asset you are selling. That reserve is the denominator of the impact calculation; a small reserve means a large fraction and a large impact."],
        ["Compute for your whole size", "For a constant-product pool use size ÷ (reserve + size). For a concentrated pool use a ladder across the bands. Include the exit if you plan to sell into the same pool, because the round trip pays it twice."],
        ["Compare with the tolerance and the edge", "Set the slippage tolerance slightly above the measured impact and far below what would ruin the trade. If the impact plus fees is a large share of the move you expect, the trade is a bet that the pool's depth will change — which is a different bet from the one you thought you were making."],
      ],
    },
    tools: [
      ["176-tool terminal", "Impact ladder for the size you type, on free data", "https://autocatsol.com/"],
      ["Liquidity depth", "The reserve behind the impact number", "/glossary/liquidity-depth.html"],
      ["Slippage", "Tolerance, execution gap and how they differ", "/glossary/slippage.html"],
      ["AMM slippage guide", "The formula with worked numbers", "/guides/calculate-amm-slippage-before-selling.html"],
    ],
    related: ["liquidity-depth", "slippage", "limit-order-vs-market"],
    faq: [
      ["What is the difference between price impact and slippage?", "Price impact is what your own order does to the pool's price, and it is predictable from the reserves. Slippage is the total gap between the expected and executed price, which includes your impact plus whatever else moved the price before your transaction landed. Tolerance is the cap you set on slippage."],
      ["How do I calculate price impact?", "On a constant-product pool, impact ≈ your size ÷ (the reserve you trade into + your size). Selling 10 SOL into a 90 SOL reserve is about 10% impact before fees. On concentrated pools the number depends on the bands your order crosses, so read a ladder rather than one reserve."],
      ["Can I avoid price impact with a better tool?", "You can reduce it by routing to deeper pools or splitting an order in time, but you cannot remove it. Impact exists because the pool has finite liquidity. A tool that claims zero price impact on a thin pool is either quoting a limit order that may never fill or misleading you."],
      ["Why is my exit so much worse than my entry?", "Because you are selling into the pool your buy helped move, and the depth on the other side is usually thinner. That asymmetry — a round trip paying impact twice and paying the fee twice — is the main structural reason fast trading on thin pools is hard to make profitable."],
    ],
  },

  /* ==================================================================
     34 · FDV dilution
     ================================================================== */
  {
    slug: "fdv-dilution",
    term: "FDV Dilution",
    short: "FDV dilution",
    title: "FDV Dilution: Why a Low Market Cap Can Still Be Expensive",
    desc: "What FDV dilution means on Solana, how unlocks and supply growth change the price you are paying, and how to read supply for free.",
    keywords: "fdv dilution, what is fdv, fully diluted valuation solana, token unlock dilution, circulating vs total supply, fdv vs market cap",
    eyebrow: "Glossary 34 · Supply control",
    h1: "FDV dilution",
    lede: "FDV dilution is the gap between the price you pay for a token today and the price its whole supply implies. A token can look cheap on market cap and be expensive on fully diluted valuation, and the difference is supply that has not been sold yet.",
    definition: "FDV dilution is the effect of supply that exists or will exist but is not circulating: valuing every token at today's price gives the fully diluted valuation, and each new token that enters circulation dilutes the price unless demand grows to absorb it.",
    quick: {
      head: "If you only check one thing, check who holds the supply that is not circulating",
      lines: [
        "<b>FDV is price × total supply.</b> Market cap is price × circulating supply. The ratio between them is what you pay for.",
        "<b>Unlocks are supply sold on a schedule.</b> A large unlock is a known seller with a known date, and the market usually prices it before the date.",
        "<b>Memecoins have almost no dilution — until the mint authority prints.</b> For a fixed-supply launch, FDV and market cap are the same number, so dilution comes from a permission, not a vesting table.",
        "<b>Cheap on market cap is not cheap.</b> A low cap with a high FDV is a token whose price has to absorb a lot of future selling.",
      ],
    },
    sections: [
      {
        h2: "What FDV dilution is, precisely",
        blocks: [
          { p: "Market capitalisation is the price multiplied by the tokens that can trade now. Fully diluted valuation is the price multiplied by all the tokens that will ever exist. When the two differ, the difference is supply that is locked, vesting, held by a treasury or not yet minted — supply that will eventually compete with yours." },
          { p: "Dilution is the mechanism by which that supply changes the price. If a token has 100 million circulating at a $10 million cap and another 900 million due over two years, then every new token sold into the market either finds new demand or pushes the price down. The FDV of $100 million is the valuation the market would have to support to keep the price flat through the schedule." },
          { p: "This matters most in the place it is least discussed. Memecoins launched from a fixed-supply bonding curve have no vesting and no treasury, so their FDV equals their market cap and the usual dilution analysis is irrelevant. What replaces it is a permission: an open mint authority can print new supply, which is dilution with no schedule at all." },
          { note: "Two numbers, read together, tell the story: the ratio of FDV to market cap, and whether a mint authority is open. The first describes scheduled dilution; the second describes unscheduled dilution." },
        ],
      },
      {
        h2: "How dilution actually reaches the price",
        blocks: [
          { p: "An unlock is not an instant sale; it is the moment a holder becomes able to sell. The price impact depends on whether that holder wants to. Venture allocations often do, team allocations sometimes do, and treasuries usually sell slowly. What the market can price in advance is the size of the overhang, not the decision." },
          { p: "Emissions are the other route: a token that pays rewards in itself creates new supply continuously, and the yield is partly a transfer from holders to those who sell the reward. A high annual emission rate is dilution with a friendly name, and it is why some tokens with strong usage still fall." },
          { p: "For a fixed-supply memecoin the dilution risk is concentrated in a handful of wallets: the deployer, a bundle, a cluster of early buyers. That is dilution in the sense that matters to your price — not new tokens, but existing tokens arriving at the same pool you are holding in." },
        ],
      },
      {
        h2: "What supply data can and cannot tell you",
        blocks: [
          { ul: [
            "<b>Total supply is on the mint.</b> It is a single field, always public, and on a fixed-supply token it never changes unless an authority mints.",
            "<b>Circulating supply is an opinion.</b> The mint does not track it. Aggregators publish estimates, and the definition of circulating varies by provider and by project.",
            "<b>Vesting schedules are off chain.</b> A document, a blog post, a tokenomics chart — nothing on Solana enforces them unless they are held in a program that can be read.",
            "<b>Holder concentration is on chain.</b> It is the practical measure of who can sell into you, whether or not the supply is technically circulating.",
          ] },
          { p: "So the honest method is: read total supply and the mint authority from the mint, read top holders from the token's largest accounts, and treat any circulating figure as an estimate from a named source rather than a fact." },
        ],
      },
      {
        h2: "How to check dilution before you buy",
        blocks: [
          { p: "First, decide which kind of token you are looking at. If it has a fixed supply and no mint authority, scheduled dilution does not exist and concentration is the whole story. If it has a vesting schedule, find the next unlock date and size; if it has emissions, find the rate; if it has an open mint authority, treat every holder as exposed to arbitrary dilution." },
          { p: "Then compare the numbers you were quoted with what you can verify. A project claiming a $2 million market cap at a $200 million FDV is asking you to believe that a hundredfold supply increase will find buyers. That may be true; it is not a small claim, and the ratio belongs in the decision." },
          { fine: "Free sources: the mint account for total supply and mint authority; Solscan for the largest token accounts; the project's own documentation for a vesting schedule, read as a claim; AutoCat for FDV, market cap and holder concentration on one screen with the supply source named." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["FDV many times market cap", "Future supply must find buyers at today's price", "Highest for a long hold"],
            ["Open mint authority on a \"fixed supply\" token", "Dilution with no schedule and no notice", "Highest"],
            ["Large unlock within weeks", "A known seller above your entry", "High"],
            ["Team or treasury share held in one wallet", "One decision sells the overhang", "High"],
            ["High emission rate paid in the token itself", "Holders fund the yield by dilution", "Medium"],
            ["Circulating supply figure with no method", "An estimate presented as a fact", "Informational — ask who computed it"],
          ] } },
          { fine: "The valuation you pay is the number of tokens that exist, not the number that trade today. Everything else is a schedule for the gap." },
        ],
      },
    ],
    verify: {
      name: "Check FDV dilution in four steps",
      intro: "Supply first, then the schedule, then the holders, then the ratio you are actually paying.",
      steps: [
        ["Read total supply and the mint authority", "Open the mint account. Total supply is exact; the mint authority field tells you whether supply can grow outside any schedule. If the authority is open, dilution is unlimited and no tokenomics document changes that."],
        ["Find the circulating figure and its source", "Take the market cap from an aggregator and note which supply figure it used. Compare it with total supply to get the ratio. If the provider does not publish its method, treat the number as an estimate."],
        ["Look for the next unlock or emission", "For a token with a schedule, find the next unlock date and size, from the project's documentation and any on-chain vesting account. For an emitting token, find the rate. For a fixed-supply memecoin, skip to holders — there is no schedule."],
        ["Read the largest holders", "Open the token's largest accounts and note the share held by the deployer, the treasury and any cluster you can identify. That concentration is the dilution that can happen without a date: it arrives whenever those wallets choose."],
      ],
    },
    tools: [
      ["176-tool terminal", "FDV, market cap and top holders with sources", "https://autocatsol.com/"],
      ["Market cap vs FDV", "The definition and the worked example", "/glossary/market-cap-vs-fdv.html"],
      ["Mint authority", "Unscheduled dilution in one field", "/glossary/mint-authority.html"],
      ["Dev sell", "The overhang that has a face", "/glossary/dev-sell.html"],
    ],
    related: ["market-cap-vs-fdv", "mint-authority", "dev-sell"],
    faq: [
      ["What does FDV dilution mean in plain terms?", "It means the price you pay today is for a small share of a supply that will be much larger later. If only ten percent of the tokens circulate, the valuation implied by today's price covers all of them, and the other ninety percent will need buyers or the price will fall."],
      ["Do memecoins have FDV dilution?", "Usually not in the vesting sense: a fixed-supply launch has no locked allocation, so FDV equals market cap. What memecoins have instead is concentration and, occasionally, an open mint authority. Both can dilute you, one by selling existing supply and one by creating new supply."],
      ["Is a low market cap with a high FDV a bad buy?", "Not automatically, but it is a specific bet: that demand will grow fast enough to absorb the scheduled supply. Some projects do exactly that. The mistake is treating a low market cap as cheap without looking at the supply behind it, because that is where the dilution hides."],
      ["Where can I find a token's unlock schedule?", "Usually only in the project's documentation, which is a claim rather than a record. If vesting is enforced by an on-chain program, the vesting account can be read and its schedule is a fact. Anything else should be treated as the team's description of its own intentions."],
    ],
  },

  /* ==================================================================
     35 · Address poisoning
     ================================================================== */
  {
    slug: "address-poisoning",
    term: "Address Poisoning",
    short: "Address poisoning",
    title: "Address Poisoning on Solana: The Lookalike in Your History",
    desc: "How address poisoning works on Solana, why a lookalike address appears in your transaction history, and the free checks that stop it.",
    keywords: "address poisoning solana, lookalike address scam, wallet address poisoning, solana dust attack address, copy paste address scam",
    eyebrow: "Glossary 35 · Wallet safety",
    h1: "Address poisoning",
    lede: "Address poisoning is a wallet attack that never touches your keys. The attacker sends a tiny transfer from an address that starts and ends like one you use, so the lookalike appears in your history — and the next time you copy an address from that history, you may copy theirs.",
    definition: "Address poisoning is a scam in which an attacker sends a near-zero transfer from an address whose first and last characters match a wallet you transact with, planting a lookalike in your history so that a copied address later sends funds to the attacker.",
    quick: {
      head: "If you only check one thing, check the full address, not its first four characters",
      lines: [
        "<b>It targets copying, not signing.</b> Nothing is stolen by the transfer; the theft happens when you paste the wrong address.",
        "<b>The match is cosmetic.</b> Attackers generate addresses with the same first and last characters, sometimes the same few in the middle.",
        "<b>Your history is the attack surface.</b> A recent-recipients list is exactly what the attacker wants you to trust.",
        "<b>A test transfer is the countermeasure.</b> Send a small amount first, confirm it arrives at the right wallet, then send the rest.",
      ],
    },
    sections: [
      {
        h2: "What address poisoning is, precisely",
        blocks: [
          { p: "A Solana address is a base58 string, and wallets display it in shortened form: the first few characters, an ellipsis, the last few. That shortening is what the attack exploits. An attacker can generate addresses whose visible prefix and suffix match a target address, because generating keys is free and fast." },
          { p: "Then the attacker sends a token transfer — often a worthless token, sometimes zero of a real one — from the lookalike to your wallet. Your wallet records the sender as a recent address. If you later copy a recipient from your history rather than from a saved contact, the list may show two entries that look identical, and the wrong one is next to a real transfer you recognise." },
          { p: "The amount is irrelevant to the attacker. They do not want the transfer to succeed in any economically meaningful sense; they want a row in your history with a name-shaped string that looks like the one you trust. In that sense address poisoning is a social attack that uses the chain as a noticeboard." },
          { note: "Receiving a transfer cannot drain a Solana wallet. Only signing can. So the whole defence sits at the moment you paste an address, not at the moment a token arrives." },
        ],
      },
      {
        h2: "How the attack is constructed",
        blocks: [
          { ul: [
            "<b>Prefix and suffix matching.</b> The attacker grinds keypairs until the base58 string shares the first and last four to six characters with the target. Wallets that shorten to that width show a perfect match.",
            "<b>A real incoming transfer.</b> A transfer from the lookalike to you is what puts it in your history and makes your wallet offer it as a recipient.",
            "<b>Timing around a real payment.</b> The attacker watches addresses that receive regular transfers and plants the lookalike just before a scheduled payment, when you are most likely to use history.",
            "<b>Repeated planting.</b> Several lookalikes from different generated addresses raise the chance one is picked, and each looks equally plausible.",
          ] },
          { p: "Because the attacker sends rather than requests, there is no phishing link and no permission to approve. It works even on people who never sign anything unfamiliar, which is what makes it worth knowing about." },
        ],
      },
      {
        h2: "What to check before you send",
        blocks: [
          { p: "Compare the full address, character by character, against a source you control: a saved contact, a previous transaction where you know the direction, or a message from the recipient you can verify out of band. A wallet's recent-recipient list is the least trustworthy place to read an address from, precisely because the attacker can write to it." },
          { p: "Watch the middle of the string too. Some wallets shorten to six and six, and some show a middle fragment on hover; attackers can match those patterns as well. The only reliable comparison is the whole string." },
          { p: "For any payment of size, send a test amount first — an amount small enough to lose — and confirm with the recipient that it arrived. Then send the rest to the same address from your own history of that confirmed transfer, not from the recipient list." },
        ],
      },
      {
        h2: "What to do if a lookalike appears in your history",
        blocks: [
          { p: "Nothing has been taken. The transfer you received is a token you can ignore or hide; there is no need to interact with it, and interacting with a hostile token can itself be the trap on other chains. On Solana the act of receiving is harmless, so the correct response is to stop trusting the list." },
          { p: "Then clean the surface: save the real addresses as contacts so they are labelled, and delete or ignore the suspicious rows. If your wallet allows it, prefer addresses with an attached label, because a label is a property of your wallet that the attacker cannot write." },
          { fine: "Free sources: any explorer to open the lookalike address and see its history, which usually shows a string of small transfers to other wallets; a wallet that labels saved contacts; a block explorer's full-address view for the character-by-character comparison." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["An unknown token transfer from an address that looks like one you know", "A planted lookalike", "Highest — stop copying from history"],
            ["Two recent recipients with the same first and last characters", "One is poison; compare the whole string", "Highest"],
            ["A zero-amount transfer from a new address", "The purest form of the attack; no economic purpose", "High"],
            ["A small transfer arriving just before a scheduled payment", "Timed planting", "High"],
            ["Recipient list offering an address you never used", "Written by someone else's transfer", "Medium"],
            ["Wallet shows few characters and no label", "Shortening gives the attack room", "Medium — use labels"],
          ] } },
          { fine: "The attack has no on-chain signature beyond an ordinary transfer, so no tool can flag it for you. The defence is procedural: verify the full address, and test before sending." },
        ],
      },
    ],
    verify: {
      name: "Defend against address poisoning in four steps",
      intro: "Four habits, each free, that remove the attack's only opportunity: the moment you copy an address.",
      steps: [
        ["Compare the whole string with a trusted source", "Open the recipient's address from a source you control — a saved contact, a signed message, or a transaction you already verified — and compare every character. Do not compare the shortened form; that is the part designed to match."],
        ["Never copy from the recent-recipients list", "Treat a wallet's history as an untrusted input. An attacker can add an entry by sending you a token, and the entry will look exactly like the one you want to use."],
        ["Send a test amount first", "For any payment worth protecting, send a small amount, confirm arrival with the recipient through a separate channel, then send the remainder to the same address using the transaction you just confirmed as the source."],
        ["Label the addresses you trust", "Save real counterparties as contacts with names your wallet shows next to the address. A label lives in your wallet and cannot be planted by a transfer, so a labelled address is distinguishable from a lookalike even when the characters match."],
      ],
    },
    tools: [
      ["176-tool terminal", "Look up any address and its transfer history", "https://autocatsol.com/"],
      ["Blind signing", "The other way a wallet is drained without keys", "/glossary/blind-signing.html"],
      ["Fake airdrop", "The companion trick: tokens that arrive with a story", "/glossary/fake-airdrop.html"],
      ["Rug pull", "Exit risk at the token level, not the wallet level", "/glossary/rug-pull.html"],
    ],
    related: ["blind-signing", "fake-airdrop", "honeypot"],
    faq: [
      ["Can address poisoning steal funds without me signing anything?", "No. Receiving a transfer cannot move your tokens. The theft requires you to send to the lookalike address, which means the attacker's job is to make you copy the wrong string. That is why the defence is about copying, not about signing."],
      ["Why are the first and last characters of the address the same?", "Because base58 addresses are displayed shortened, and attackers generate keypairs until the shortened display matches a target. Generating addresses is free, so matching four or five characters at each end is cheap. The middle of the string is where the two differ, and the middle is what a shortened display hides."],
      ["Does a zero-value transfer do anything to my wallet?", "It writes a row in your history. That is the whole effect. It does not approve anything, does not create a delegate and does not let the sender move your funds. Treat it as spam mail addressed to your wallet."],
      ["How do I remove a poisoned address from my wallet?", "Most wallets let you hide or delete a recent recipient, and you should save the real address as a named contact so it is visually distinct. Deleting the row does not stop the attacker planting another, so the lasting fix is to stop using history as a source of addresses."],
    ],
  },

  /* ==================================================================
     36 · Blind signing
     ================================================================== */
  {
    slug: "blind-signing",
    term: "Blind Signing",
    short: "Blind signing",
    title: "Blind Signing on Solana: Signing What You Cannot Read",
    desc: "What blind signing is on Solana, which instructions drain a wallet, why simulation is not enough, and the four checks before any signature.",
    keywords: "blind signing crypto, blind signing solana, malicious transaction signature, phantom approval scam, solana sign message drain, token delegate approval",
    eyebrow: "Glossary 36 · Wallet safety",
    h1: "Blind signing",
    lede: "Blind signing is approving a transaction or a message whose effect you cannot read. On Solana a signature is total: one approval can hand over a token account, close it, or set an authority, and no wallet can undo it afterwards. The signature is the only gate, and it is the part nobody reads.",
    definition: "Blind signing is signing a transaction or off-chain message without understanding the instructions it contains, which on Solana can grant a delegate control of a token account, move tokens, or authorise a login that a phishing site then uses.",
    quick: {
      head: "If you only check one thing, check what the transaction does to your token accounts",
      lines: [
        "<b>A signature is total.</b> There is no chargeback and no support line. Whatever the instructions say is what happens.",
        "<b>The dangerous instructions are small.</b> Approve a delegate, set an authority, close an account: each is one instruction and each can cost everything in that account.",
        "<b>Simulation shows the result, not the intent.</b> A wallet's preview is a good check and a weak one at the same time, because a hostile site can make a harmless-looking result.",
        "<b>Messages are signatures too.</b> Signing text to \"log in\" can be the whole attack when the site uses it elsewhere.",
      ],
    },
    sections: [
      {
        h2: "What blind signing is, precisely",
        blocks: [
          { p: "Every state change on Solana happens because someone signed. A wallet is not a guardian standing between you and the chain; it is a signer that presents what it is about to sign and then signs whatever you approve. Blind signing means approving while that presentation is unread, unreadable or misleading." },
          { p: "The most common form is not exotic at all: a site asks you to sign a transaction with six instructions, the wallet shows a summary line, and you press approve because the site said it was a swap. Among those instructions might be one that delegates your token account to an address the site controls." },
          { p: "The second form is an off-chain message. Signing arbitrary text is used legitimately for logins, but the same signature can authenticate actions elsewhere if a hostile site obtains it. The wallet warning says the message is not a transaction; what it does not say is that the site may use it as one." },
          { note: "There is no free way to see intent. There is a free way to see effect: decode the instructions and simulate. That is what the four steps below do." },
        ],
      },
      {
        h2: "The instructions that matter on Solana",
        blocks: [
          { ul: [
            "<b>Approve.</b> Grants a delegate authority over a token account. A delegate can transfer or burn those tokens without your signature again.",
            "<b>SetAuthority.</b> Changes the owner or close authority of an account. A new owner needs no further permission from you.",
            "<b>CloseAccount.</b> Closes a token account and sends the lamports to whoever is named. On a full account it is a drain dressed as housekeeping.",
            "<b>TransferChecked and Transfer.</b> The plain transfer. On a hostile site it is rarely the only instruction in the transaction.",
            "<b>Off-chain message signatures.</b> No instructions at all, which is why they are the hardest to judge and the easiest to reuse.",
          ] },
          { p: "A hostile transaction usually combines a small legitimate-looking action with one of the first three. The swap you wanted happens, and something else happens with it. That is why reading one instruction and stopping is not reading." },
        ],
      },
      {
        h2: "Why simulation helps and where it stops",
        blocks: [
          { p: "Modern Solana wallets simulate a transaction and show balance changes: what leaves your account and what arrives. That is a genuinely strong check, because it turns intent into arithmetic. If a swap preview shows your tokens leaving and nothing arriving, the effect is clear regardless of what the site called it." },
          { p: "The limit is that simulation shows the immediate result. An approve instruction changes no balances at the moment of signing; the drain happens later, when the delegate acts. A simulation of an approval looks like nothing at all, which is exactly why approvals are the preferred tool for drainers." },
          { p: "The second limit is the account set. A transaction can include accounts you did not expect, and a wallet shows them folded. On a transaction that matters, expand everything." },
        ],
      },
      {
        h2: "How to avoid blind signing",
        blocks: [
          { p: "Before approving anything that touches a token account, read the instructions by name. If you see Approve, SetAuthority or CloseAccount and you did not intend it, reject — even if the site says it needs it for a quote. Quotes do not need approvals; the request for one is the signal." },
          { p: "Then read the simulation's balance changes and the full account list. If either surprises you, stop and open the site in a new tab to check its domain. A phishing site imitates a known interface and asks for exactly the approval that interface never needs." },
          { fine: "Free sources: the wallet's own simulation preview; an explorer's instruction decoder for any transaction you already sent, which is how you learn what a normal one looks like; AutoCat's read-only token checker for confirming an approval or a delegate never existed on the account you care about." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["An approval request while you only wanted a quote", "Nothing legitimate needs it", "Highest — reject"],
            ["A \"login\" that asks for a transaction, not a message", "Login does not need a transaction", "Highest"],
            ["Simulation shows no balance change on a request to sign", "Often an approval; the drain is later", "High"],
            ["Close or set-authority instruction you did not ask for", "A drain dressed as housekeeping", "High"],
            ["Wallet shows a folded account list", "You cannot see what the transaction touches", "Medium — expand it"],
            ["Site domain differs by a character from the real one", "Phishing clone", "High — close the tab"],
          ] } },
          { fine: "Rejecting costs nothing and can be retried. Signing cannot be retried, reversed or appealed, which is the entire asymmetry." },
        ],
      },
    ],
    verify: {
      name: "Check a signature request in four steps",
      intro: "Four readings before pressing approve, in the order that catches the dangerous instructions.",
      steps: [
        ["Read the instruction names", "Expand the transaction in your wallet and read each instruction: transfer, approve, set authority, close account, and which program each belongs to. If a name is unfamiliar, look it up before signing rather than after."],
        ["Check for Approve, SetAuthority, CloseAccount", "These three grant or remove control without moving a balance, which is why they are the drainer's tools. If one appears and you did not intend it, reject the transaction. A quote, a swap and a mint do not require them."],
        ["Read the simulation's balance changes", "Look at what leaves your wallet and what arrives. If your tokens leave with nothing in return, the transaction is a transfer however it was labelled. If nothing changes, ask why a signature is needed at all."],
        ["Compare the site and the request", "Check the domain against the real service, then check that what the site is asking for matches what its real interface asks for. A prompt that appears on a site you reached from a DM or an airdrop link is the classic case."],
      ],
    },
    tools: [
      ["176-tool terminal", "Confirm an approval or delegate on any token account", "https://autocatsol.com/"],
      ["Permanent delegate", "What a delegate can do once approved", "/glossary/permanent-delegate.html"],
      ["Address poisoning", "The attack that needs no signature", "/glossary/address-poisoning.html"],
      ["Fake airdrop", "How the hostile site usually arrives", "/glossary/fake-airdrop.html"],
    ],
    related: ["address-poisoning", "fake-airdrop", "permanent-delegate"],
    faq: [
      ["What does blind signing mean on a wallet?", "It means approving a transaction or message without being able to read what it does. Wallets show a summary and sometimes a simulation, but the signature itself authorises whatever instructions are in the transaction — including ones the summary folds away."],
      ["Can a wallet drain happen without an approval?", "Yes, through a transfer or a close-account instruction that you signed as part of a transaction you thought was something else. An approval is only the most common mechanism, not the only one. The signature is the single point where all of them are stopped."],
      ["Is signing a message dangerous on Solana?", "It can be. Signing text for a login is normal, but a hostile site can reuse that signature to authenticate as you wherever the same scheme is accepted. If a site asks you to sign a message and you cannot see why, decline; a real login usually offers a clear explanation."],
      ["How do I revoke a delegate I approved?", "Use a token approval revoker that builds the instruction for you — the standard one is a revoke instruction on the token account. Check the account afterwards to confirm the delegate field is empty, and if a permanent delegate is attached to the mint itself, note that no revoke can remove it."],
    ],
  },
  /* ==================================================================
     37 · Fake airdrop
     ================================================================== */
  {
    slug: "fake-airdrop",
    term: "Fake Airdrop",
    short: "Fake airdrop",
    title: "Fake Airdrops on Solana: Why the Free Token Is the Bait",
    desc: "How fake airdrops work on Solana, why receiving one costs nothing, and the claim-site signals that turn a free token into a wallet drain.",
    keywords: "fake airdrop solana, solana airdrop scam, free token in wallet scam, airdrop claim site drain, how to check a solana airdrop",
    eyebrow: "Glossary 37 · Wallet safety",
    h1: "Fake airdrop",
    lede: "A fake airdrop is a token that arrives in your wallet unrequested, usually with a name and a link designed to make you go and claim more. The token itself is harmless on Solana. The site it points at is the attack, and the claim button is the signature request.",
    definition: "A fake airdrop is an unsolicited token or NFT sent to a Solana wallet to lure the holder to a claim site, where the real attack — an approval, a transfer or a seed-phrase request — takes place.",
    quick: {
      head: "If you only check one thing, check what the claim site asks you to sign",
      lines: [
        "<b>Receiving is free and harmless.</b> A transfer into your wallet cannot move your funds; only a signature can.",
        "<b>The token is the advertisement.</b> Its name, logo and metadata link are written by the sender to look like a real project.",
        "<b>Claiming is the attack.</b> The site asks for an approval, a transfer or a recovery phrase, and one of those is the drain.",
        "<b>Real airdrops do not need your keys.</b> A genuine distribution sends tokens; it does not need a signature to give them to you.",
      ],
    },
    sections: [
      {
        h2: "What a fake airdrop is, precisely",
        blocks: [
          { p: "An airdrop is a distribution: a project sends tokens to wallets it wants to reward. It requires nothing from the recipient, because a transfer on Solana only needs the sender's signature. That asymmetry is the fact the whole scam is built on — a real airdrop never needs you to do anything, and a fake one needs you to do something urgently." },
          { p: "The pattern: a token arrives in your wallet with a name like a known project, sometimes with a logo and a description pointing at a site. The amount is chosen to be interesting — thousands of units of something that appears valuable. A link in the metadata or the token name says claim or migrate or verify before a deadline." },
          { p: "The site is the attack surface. It asks you to connect a wallet, then to sign something: an approval that grants the site control of a token account, a transfer that sends your real tokens, or a message that is reused elsewhere. Some simply ask for a seed phrase in a form designed to look like a wallet restore." },
          { note: "On Solana, holding a hostile token is not itself dangerous. The danger begins when you interact with the site the token advertises, and ends when you reject the signature." },
        ],
      },
      {
        h2: "How a fake airdrop is built to look real",
        blocks: [
          { ul: [
            "<b>Metadata is free to write.</b> The name, symbol and image come from a URI the sender controls, so a token can display any project's name and logo.",
            "<b>The contract can be pristine.</b> No mint authority, no freeze, no extensions — because the token is not the trap, the site is. A clean contract check proves nothing here.",
            "<b>The amount is chosen to motivate.</b> A number that looks like a windfall but is not large enough to raise obvious suspicion.",
            "<b>The claim site mirrors a real interface.</b> Same layout, same fonts, a domain one character off, and a countdown that manufactures urgency.",
          ] },
          { p: "The mirroring is why the domain is the check. A token that names a real project is not evidence that the site is that project's. Type the project's known address yourself or reach it from a source you already trust, and see whether it announces a distribution at all." },
        ],
      },
      {
        h2: "The three requests behind a claim button",
        blocks: [
          { p: "An approval. The site asks you to approve a token account or a delegate so it can \"verify\" or \"unlock\" the drop. Once approved, the delegate can move that token whenever it likes, without another prompt. This is the most common version and the least visible." },
          { p: "A transfer. The site builds a transaction that sends your existing tokens to an address while showing you a claim screen. The simulation reveals it if the wallet runs one: your balance goes down, not up." },
          { p: "A phrase. No signature at all — a form asks for your twelve or twenty-four words, or a screenshot of them. Nothing on chain can undo this, and no wallet will ever need the phrase to send you tokens." },
        ],
      },
      {
        h2: "How to handle an airdrop you did not expect",
        blocks: [
          { p: "First, do nothing. The token can sit in the account indefinitely; it damages nothing by existing. If you want your wallet tidy, most wallets let you hide a token, which removes it from view without any interaction that could be a signature." },
          { p: "If you are curious about the project, search for it independently rather than through the link in the token. Read whether the project has announced a distribution, where, and whether the token's mint address matches what the project publishes. Address mismatch ends the enquiry." },
          { fine: "Free sources: the token's mint and metadata on any explorer, which shows the sender, the metadata URI and the authorities; the project's own official account for any announcement; AutoCat's read-only token check for the mint's flags, with no wallet connection asked for or needed." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["An unexpected token with a claim link in its metadata", "The classic lure", "Highest — do not open the link"],
            ["Any request for a recovery phrase", "No legitimate airdrop ever needs one", "Highest"],
            ["An approval requested to \"unlock\" tokens", "Delegate access, not a claim", "High"],
            ["A countdown or deadline on a claim site", "Manufactured urgency", "High"],
            ["A domain one character off a known project", "A clone", "High"],
            ["Tokens that arrive in a batch with several others", "A bulk distribution to harvested addresses", "Medium — ignore them all"],
          ] } },
          { fine: "The mint can be clean and the airdrop still false. Judge the site and the request, not the contract of the token you were given." },
        ],
      },
    ],
    verify: {
      name: "Check an unexpected airdrop in four steps",
      intro: "Four readings that decide whether the token is a gift or an advertisement, without signing anything.",
      steps: [
        ["Do not open the link in the token", "Open an explorer and read the token from its mint address instead. The metadata URI, the sender and the authorities are all visible there, and reading them requires no wallet connection."],
        ["Compare the mint with what the project publishes", "Find the project's official account or site from a source you trust, and compare the advertised mint address with the one in your wallet. A different mint is a different token, whatever it is called."],
        ["Check whether the project announced a distribution", "Look for the announcement on the project's own channels, with a date and a method. A distribution that exists only in a token's metadata is a distribution that exists only in a scammer's head."],
        ["If you still want to claim, read the signature first", "Open the claim site, and before approving anything read the instruction names and the simulated balance changes. Assume any approval request is a drain and any request for a phrase is the end of the conversation."],
      ],
    },
    tools: [
      ["176-tool terminal", "Read any mint's flags without connecting a wallet", "https://autocatsol.com/"],
      ["Blind signing", "What a claim button actually asks for", "/glossary/blind-signing.html"],
      ["Address poisoning", "The other attack that starts with an arrival", "/glossary/address-poisoning.html"],
      ["Metadata update authority", "Why a token's name and logo prove nothing", "/glossary/metadata-update-authority.html"],
    ],
    related: ["address-poisoning", "blind-signing", "honeypot"],
    faq: [
      ["Can I be drained just by receiving a token on Solana?", "No. Receiving requires no signature from you, and a transfer into your wallet cannot move anything out. A drain needs you to sign a transaction or reveal a phrase, which is why every fake airdrop ends with a claim site rather than with the token itself."],
      ["How do I know if an airdrop is real?", "Check the mint address against the project's own published address and look for an announcement from the project's own channels, not from the token. A real distribution needs nothing from you: the tokens simply arrive, and there is no site to visit and no deadline to beat."],
      ["Should I burn or hide an unwanted token?", "Hiding is enough and has no downside. Burning is also harmless if your wallet builds it properly, but it means signing a transaction for a token you do not care about — a small chance of an error for no benefit. Hide it and move on."],
      ["What if the airdrop token has an open mint authority or a transfer hook?", "Then it is interesting as a token but still not the attack: those fields affect transfers of that token, not the rest of your wallet. Note them, do not interact, and remember that a clean mint proves nothing either — the trap in a fake airdrop is always the site."],
    ],
  },

  /* ==================================================================
     38 · Associated token account
     ================================================================== */
  {
    slug: "associated-token-account",
    term: "Associated Token Account",
    short: "Token account (ATA)",
    title: "Associated Token Accounts: Where Your Solana Tokens Live",
    desc: "What an associated token account is, how its address is derived, why every mint needs one, and what to check when a balance looks wrong.",
    keywords: "associated token account, ata solana, where are solana tokens stored, token account vs wallet, create ata rent, solana ata derivation",
    eyebrow: "Glossary 38 · On-chain data",
    h1: "Associated token account",
    lede: "Your Solana wallet does not hold tokens. It holds SOL, and for each token it holds a separate account at a deterministic address derived from your wallet and the mint. That account is the associated token account, and most confusing balances are really a question about which one you are looking at.",
    definition: "An associated token account (ATA) is the standard token account for a given wallet and mint, derived deterministically from the owner, the token program and the mint, so every token a wallet holds lives in its own account at a predictable address.",
    quick: {
      head: "If you only check one thing, check the token program before the address",
      lines: [
        "<b>Tokens live in accounts, not in the wallet.</b> One account per mint, per owner, per token program.",
        "<b>The address is derived, not assigned.</b> Anyone can compute it from your wallet and the mint, which is why exchanges and airdrops can send without asking.",
        "<b>Legacy and Token-2022 mints get different accounts.</b> The token program is part of the derivation, so the same mint under a different program is a different address.",
        "<b>Each account holds rent.</b> About 0.00075 SOL, refunded when the account is closed empty.",
      ],
    },
    sections: [
      {
        h2: "What an associated token account is, precisely",
        blocks: [
          { p: "Solana keeps state in accounts, and an account is owned by exactly one program. A wallet owns SOL directly. A token balance cannot live in that wallet account, because the wallet is owned by the system program and the token program cannot write to it. So tokens live in token accounts, and the wallet is the authority over them." },
          { p: "An associated token account is the standard way to place one. Its address is a program-derived address computed from three inputs: the owner's address, the token program and the mint. Because the derivation is deterministic, the address for any wallet and mint can be computed by anyone without asking, and that is the property that makes receiving tokens effortless." },
          { p: "This is why a token can appear in your wallet without your involvement. The sender derives your ATA, creates it if it does not exist (paying the rent), and transfers into it. No permission from you is needed, which is convenient and is also the mechanical basis of dust and fake-airdrop spam." },
          { note: "Token-2022 mints produce different ATAs from legacy mints, because the token program is part of the derivation. A wallet holding the same nominal token from both programs has two different accounts." },
        ],
      },
      {
        h2: "Why the derivation matters in practice",
        blocks: [
          { ul: [
            "<b>Receiving needs no approval.</b> The address is computable, so a sender does not need your consent to put a token in front of you.",
            "<b>One account per mint.</b> A wallet with fifty tokens has fifty token accounts, each with its own rent deposit and its own balance field.",
            "<b>Closing frees the deposit.</b> Empty accounts can be closed, and the lamports return to the owner — which is why a tidy wallet has slightly more SOL than a cluttered one.",
            "<b>Wrong-program lookups.</b> A tool that derives a legacy ATA for a Token-2022 mint will show a balance of zero and conclude you hold nothing.",
          ] },
          { p: "The last point explains a common confusion: a wallet showing a token as missing while an explorer shows it present is often a tool reading the wrong account, not a lost balance. Balances cannot be lost by an address being wrong; the tokens are wherever the mint's accounts say." },
        ],
      },
      {
        h2: "What an ATA shows you about a token",
        blocks: [
          { p: "Because each account carries state, an ATA is a small record: its owner, its mint, its amount, its delegate and its state (initialised or frozen). Reading an account's fields is how you answer questions a token list cannot, such as whether a delegate has been approved on your balance or whether the account is frozen." },
          { p: "It also makes concentration checkable. The largest token accounts for a mint are the top holders, and each account names its owner. That is the basis of every holder-concentration and cluster check on this site: the supply is not hidden in a summary, it is distributed across accounts you can enumerate." },
          { p: "For Token-2022 accounts, the account itself can carry extensions too, which changes its size and, occasionally, its behaviour. A larger token account is the first hint that the mint is not a plain SPL token." },
        ],
      },
      {
        h2: "How to check an ATA for free",
        blocks: [
          { p: "Open your wallet's token account list in an explorer rather than a token view. Each row is an account: its address, the mint, the amount, the rent balance and the delegate. Confirm the mint matches the token you think you are looking at, and note the token program it belongs to." },
          { p: "Then check the delegate field. An account with a delegate is an account someone else can move, and that approval persists until revoked. If you never approved one, revoke it and treat the approval as evidence that something you signed was not what it appeared to be." },
          { fine: "Free sources: any explorer's token account view for the account fields; the ATA derivation is public and reproducible, so any tool that shows the derived address can be checked by hand; AutoCat for a wallet read that lists accounts with mint, amount, program and rent." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["A token balance with a delegate set", "Someone else can move that balance", "Highest — revoke if you did not approve it"],
            ["A token account marked frozen", "The mint's freeze authority acted on it", "High — you cannot send"],
            ["Balance present on an explorer, missing in a wallet", "Wrong account or wrong token program being read", "Medium — check the mint and program"],
            ["Many empty accounts with rent", "Locked deposits worth reclaiming", "Low"],
            ["Account size well above 165 bytes", "Token-2022 extensions on the account", "Medium — read them"],
            ["An ATA that changes address after a mint upgrade", "Different token program, different derivation", "Informational"],
          ] } },
          { fine: "The ATA is plumbing: it tells you where a balance is and who can move it. It says nothing about whether the token is worth holding." },
        ],
      },
    ],
    verify: {
      name: "Check a token account in four steps",
      intro: "Four fields on the account itself, which answer questions a token list cannot.",
      steps: [
        ["Open the token account, not the token list", "In an explorer, use the token account view for your wallet. You want the account address, its mint, its amount, its rent balance and its delegate field — the token list view hides most of these."],
        ["Confirm the mint and the token program", "Check that the account's mint is the token you meant and note which program owns the account. A Token-2022 mint's account is a different address from the legacy one, which is why a tool can report zero for a balance that exists."],
        ["Read the delegate and the state", "A delegate on the account means someone else can move the balance. A frozen state means the freeze authority has stopped transfers. Both are fields you can read before you need them, and both are worth knowing about before a trade rather than after."],
        ["Reclaim the rent on empty ones", "Accounts holding zero of their token but about 0.00075 SOL can be closed, returning the deposit. Do it after the balances are zero, and keep accounts you still expect to receive into."],
      ],
    },
    tools: [
      ["176-tool terminal", "Accounts with mint, program, rent and delegate", "https://autocatsol.com/"],
      ["Token account rent", "The deposit each account holds", "/glossary/token-account-rent.html"],
      ["Token-2022", "Why some accounts differ by program", "/glossary/token-2022.html"],
      ["Freeze authority", "What a frozen account state means", "/glossary/freeze-authority.html"],
    ],
    related: ["token-account-rent", "token-2022", "freeze-authority"],
    faq: [
      ["Where are my Solana tokens actually stored?", "In token accounts, one per mint per wallet per token program. Your wallet holds the authority over those accounts and the SOL balance; it does not hold the tokens themselves. That is why a token can arrive without your approval and why closing an empty account is a separate action."],
      ["Can someone send me a token without my permission?", "Yes. The associated token account's address is derived from your wallet and the mint, so any sender can compute it, create it if needed and transfer into it. Receiving is never a permission you grant, which is why unsolicited tokens are possible at all."],
      ["Why does a wallet show zero for a token I definitely have?", "Usually because it is reading the wrong account — most often a legacy SPL token account when the mint belongs to Token-2022, or the reverse. Open the mint in an explorer, see which program owns it, then look at the corresponding token account for your wallet."],
      ["Do I need a new token account for every token?", "Yes, one per mint. That is why a wallet that has touched many memecoins holds many accounts, each with about 0.00075 SOL of rent. Empty ones can be closed to reclaim the deposit, which is worth doing occasionally on an active wallet."],
    ],
  },

  /* ==================================================================
     39 · Wash trading
     ================================================================== */
  {
    slug: "wash-trading",
    term: "Wash Trading",
    short: "Wash trading",
    title: "Wash Trading on Solana: How Fake Volume Is Manufactured",
    desc: "How wash trading works on Solana DEX pools, the on-chain traces that expose it, and what fake volume does to a price you might trade.",
    keywords: "wash trading solana, fake volume dex, how to spot wash trading, solana volume manipulation, dexscreener volume fake, unique traders check",
    eyebrow: "Glossary 39 · Market forensics",
    h1: "Wash trading",
    lede: "Wash trading is buying and selling to yourself to create the appearance of a market. On Solana it costs real fees on every round trip, which is exactly why the trace is readable: false volume has to be paid for, and the wallets paying for it leave a pattern.",
    definition: "Wash trading is trading in which the buyer and the seller are the same party, used on Solana DEX pools to inflate volume, trade count and the appearance of demand without any change in who owns the supply.",
    quick: {
      head: "If you only check one thing, count the unique wallets behind the volume",
      lines: [
        "<b>Volume is not demand.</b> Two wallets can trade the same tokens back and forth all day and every screen will report a busy market.",
        "<b>It costs money to fake.</b> Every round trip pays the pool fee and network fees, so sustained wash volume has a budget and a shape.",
        "<b>The wallets are traceable.</b> Self-trades come from a cluster funded together, and the funding is public.",
        "<b>What it does to you is narrower than it looks:</b> it changes your reason to buy, not the pool's depth or the token's supply.",
      ],
    },
    sections: [
      {
        h2: "What wash trading is, precisely",
        blocks: [
          { p: "A trade has two sides. In a wash trade, one party controls both: wallet A sells to wallet B, then wallet B sells back, and the pool records two trades and a volume figure while ownership barely moves. Repeat across a handful of wallets and a chart looks alive." },
          { p: "The purpose is attention. Volume and trade counts feed rankings on aggregators and screeners, and those rankings feed buyers. A token that appears to be trading heavily gets looked at; a token with honest thin volume does not. Wash trading buys that glance." },
          { p: "It also costs. Each round trip pays the pool fee on both legs plus network fees, and on a pool with a meaningful fee that adds up fast. That cost is the vulnerability of the technique: fake volume requires a budget, and a budget concentrated in a few wallets is visible." },
          { note: "Wash trading does not change the supply, the authorities or the liquidity. It changes the story the numbers tell about demand, and the story is what a buyer acts on." },
        ],
      },
      {
        h2: "How wash trading looks on chain",
        blocks: [
          { ul: [
            "<b>Repeated round trips between the same wallets.</b> Wallet A buys, wallet B sells, then the reverse — often within the same slot or a few seconds.",
            "<b>Volume far above unique traders.</b> A pool with thousands of trades and a dozen distinct wallets is not a busy market, it is a loop.",
            "<b>Identical sizes.</b> Round amounts that return to the starting balance are a script restoring its inventory.",
            "<b>Shared funding.</b> The wallets on both sides of the loop were funded from one source, often in one batch, often shortly before the volume began.",
            "<b>A fee bill with no holder growth.</b> The token pays fees and network costs every day while its holder count and depth stay flat.",
          ] },
          { p: "AutoCat's wallet-cluster view groups pool traders by shared funding and prints how much of the volume a single cluster accounts for. That percentage is the honest version of the volume number." },
        ],
      },
      {
        h2: "Why the ranking effect matters more than the price effect",
        blocks: [
          { p: "Wash trading does not directly move the price far, because the trades cancel. Its effect is on the ranking and on the reader. A token that appears in a volume-sorted list gets buyers who never would have found it, and those buyers are the actual liquidity the operator wanted." },
          { p: "That is why the check belongs before the chart: if the volume is a loop, the buyers arriving from the ranking are the exit. The operator's cost per day is a marketing expense, and the return comes from a small number of real buyers who take the bait." },
          { p: "There is a second-order effect on honest measurement. Volume-based filters are how many traders screen out illiquid tokens. Once volume can be bought, that filter selects for tokens whose operators can afford to buy volume — which is a different set from the ones with real interest." },
        ],
      },
      {
        h2: "How to check a pool for wash trading",
        blocks: [
          { p: "Take the pool's trade list and count distinct wallets over the last few hours, then compare that with the volume. Then look for pairs: two wallets trading back and forth, each returning to roughly the same balance. A handful of such pairs accounting for most of the volume is the finding." },
          { p: "Follow the wallets to their funding. If the traders on both sides of the loop were funded from one address, or from one batch transaction, the loop is operated by one party and the volume is theirs. That is the same funding trace used for launch bundles, applied to a pool instead of a curve." },
          { fine: "Free sources: DexScreener's trade list for sizes and timing; Solscan for each wallet's funding and balance history; AutoCat for the cluster view of a pool's traders with the volume share per cluster computed from public trades." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["High volume, a dozen distinct wallets", "A loop, not a market", "Highest"],
            ["Same two wallets on both sides of most trades", "Self-trading with two accounts", "Highest"],
            ["Round-trip sizes that restore the starting balance", "A script managing inventory", "High"],
            ["Traders funded in one batch", "One operator running the volume", "High"],
            ["Volume rising while holders and depth stay flat", "Attention bought, nothing built", "High"],
            ["Most volume inside a few seconds each day", "A scheduled round of trades, not organic flow", "Medium"],
          ] } },
          { fine: "Fake volume is a claim about demand, and it is the one claim a buyer most wants to believe. Read the wallets, not the number." },
        ],
      },
    ],
    verify: {
      name: "Check a pool for wash trading in four steps",
      intro: "Four readings that turn a volume number into a count of people.",
      steps: [
        ["Count distinct wallets behind the volume", "Open the pool's trade list over a recent window and count unique wallets against the number of trades. A high trade count with very few wallets is the signature of a loop rather than a market."],
        ["Look for pairs trading back and forth", "Sort the trades by wallet and look for two addresses alternating buy and sell with similar sizes. A pair that returns to its starting balances repeatedly is one party moving tokens between its own accounts."],
        ["Trace the funding of those wallets", "Open each of the busiest wallets and find its first SOL transfer. Shared funders, or one batch transaction, establish that both sides of the loop belong to the same operator."],
        ["Compare volume with holders and depth", "Check whether holder count and pool depth grew alongside the volume. A token whose volume rose while both stayed flat bought attention, not a market — and the buyers it attracts are the exit."],
      ],
    },
    tools: [
      ["176-tool terminal", "Pool traders clustered by funding, volume share summed", "https://autocatsol.com/"],
      ["Sybil cluster", "The wallet pattern behind manufactured activity", "/glossary/sybil-cluster.html"],
      ["Liquidity depth", "The number wash trading does not change", "/glossary/liquidity-depth.html"],
      ["Cluster check guide", "How to trace one operator across many wallets", "/guides/check-solana-wallet-sybil-cluster.html"],
    ],
    related: ["liquidity-depth", "bundler", "sybil-cluster"],
    faq: [
      ["Is wash trading illegal on Solana?", "Manipulating a market is regulated in most jurisdictions when a financial instrument is involved, but memecoin pools sit in a grey area and enforcement against anonymous wallets is rare. For a trader the practical point is not legality but that the volume figure you are reading may describe nobody's demand."],
      ["Does wash trading move the price?", "Not much on its own, because the trades cancel. It moves the ranking, and the ranking moves buyers. The damage is done when real buyers arrive believing the volume and become the liquidity that the operator sells into."],
      ["How much does it cost to fake volume?", "The pool fee on both legs of every round trip, plus network and priority fees per transaction. On a pool with a 1% fee, a hundred thousand dollars of wash volume costs about a thousand dollars in pool fees alone before network costs. That cost is why the technique appears on new launches with a budget, not everywhere."],
      ["Can a volume screen avoid wash trading?", "Only partly. Filters based on volume or trade count can be gamed by definition. Filters based on unique traders, holder growth and pool depth are harder to fake because they cost more to manufacture and leave a funding trace. Read those alongside volume, never volume alone."],
    ],
  },

  /* ==================================================================
     40 · Limit order vs market order
     ================================================================== */
  {
    slug: "limit-order-vs-market",
    term: "Limit Order vs Market Order",
    short: "Limit vs market",
    title: "Limit Order vs Market Order on Solana: Which One Fills",
    desc: "The difference between a limit and a market order on Solana, where a limit order actually rests, and why an unfilled limit is not a free option.",
    keywords: "limit order vs market order, solana limit order, jupiter limit order, limit order dex solana, market order slippage, maker taker fee solana",
    eyebrow: "Glossary 40 · Trading mechanics",
    h1: "Limit order vs market order",
    lede: "A market order takes whatever price is available now. A limit order names its price and waits. On Solana the second half of that sentence is the interesting part, because an AMM has nowhere to wait — so an on-chain limit order is either resting on an order book or held by a keeper, and the difference decides whether it exists when the price arrives.",
    definition: "A market order executes immediately against available liquidity at the best price the pool offers; a limit order specifies a price and executes only at that price or better, which on Solana requires an order book or an off-chain keeper to hold it until then.",
    quick: {
      head: "If you only check one thing, check who is holding your limit order while it waits",
      lines: [
        "<b>Market order = certainty of execution, no certainty of price.</b> You pay the pool's curve plus your own impact.",
        "<b>Limit order = certainty of price, no certainty of execution.</b> The price may never come, or may touch and leave without filling you.",
        "<b>An AMM has no resting liquidity.</b> A limit order on an AMM pool is either an order-book order or a conditional order a keeper will execute later.",
        "<b>Maker and taker fees differ.</b> The side that provides liquidity sometimes pays less, which changes a limit order's economics.",
      ],
    },
    sections: [
      {
        h2: "What the two orders are, precisely",
        blocks: [
          { p: "A market order asks for execution now. It walks whatever liquidity is available — on a pool, that means along the curve or through the bins — and the average price it gets is worse than the quoted price by the price impact of its own size. You know it will happen; you do not know exactly at what price until it does." },
          { p: "A limit order names a maximum price for a buy, or a minimum for a sell, and does nothing until the market reaches it. If the market never reaches it, nothing happens. If the market touches it briefly, whether you fill depends on where your order was held and whether it was visible to whoever traded at that moment." },
          { p: "On a centralised exchange both orders live in one matching engine, so the distinction is about price and queue position. On Solana the distinction is structural: an AMM has no order book at all, so a limit order cannot simply sit in the pool. Something has to hold it." },
          { note: "There are three ways to hold one: an on-chain order book, a program that escrows your tokens against a condition, or an off-chain keeper that watches the price and submits a transaction for you. Each fails differently." },
        ],
      },
      {
        h2: "Where a Solana limit order actually lives",
        blocks: [
          { ul: [
            "<b>On an order book.</b> A central limit order book program holds your order as an account with a price and a size. It is visible to everyone, it can be partially filled, and it exists whether or not anyone is watching. Order-book liquidity is the only kind that can be hit by a taker without a keeper.",
            "<b>With a keeper.</b> A service watches the price and submits a swap when your condition is met. The order exists in the service's database, not on chain, so it fills only if the keeper is running, has funds and is not beaten to the pool by someone else.",
            "<b>In a program with a condition.</b> Some designs escrow your tokens in an account that anyone can execute against once the price condition is verifiable on chain. This is closer to a real resting order, and it still depends on someone executing it.",
          ] },
          { p: "The practical question for a trader is the same in all three cases: if the price touches my level for two seconds, do I get filled? On an order book, probably. With a keeper, maybe — if its poll interval is short and its transaction lands in time. That is why keeper-based limit orders on fast memecoins fill worse in reality than in the interface." },
        ],
      },
      {
        h2: "What an unfilled limit order costs",
        blocks: [
          { p: "The obvious cost is opportunity: the price moves away and the trade never happens. The subtler cost is that the interface makes an unfilled order feel like a free option, when it is really a bet that the price will come back to a level you already decided was good." },
          { p: "There are also direct costs. On an order book, placing an order usually requires an account with rent, and cancelling refunds it — so a wallet littered with live orders holds deposits. With a keeper, the service may charge on execution, and an order that never executes may still consume your attention and your unlocked funds." },
          { p: "And there is a selection problem. If your limit order fills, it is often because informed flow decided to sell to you — the price reached your level because something changed. The fills you get are not a random sample of the price path, which is why a strategy of always resting bids on a falling token can look disciplined and still lose." },
        ],
      },
      {
        h2: "How to choose between them",
        blocks: [
          { p: "Choose a market order when execution matters more than a percent: entering a position before an event, exiting something you no longer want, or trading a size the pool can absorb. Pay the impact knowingly rather than hoping for a better level that never arrives." },
          { p: "Choose a limit order when the level is genuinely your price and you are content not to trade. Then check the mechanism: is the order visible on chain, can it be partially filled, who executes it, and what happens to it if the market gaps past your level. An order that turns into a market order at execution time is a market order with extra steps." },
          { fine: "Free sources: the pool's trade history to see whether price touched similar levels and how long it stayed; the order book program's account view to see resting depth; AutoCat's price-impact ladder to price the market order you would otherwise place." },
        ],
      },
      {
        h2: "Red flags at a glance",
        blocks: [
          { table: { head: ["What you see", "What it usually means", "How urgent"], rows: [
            ["A \"limit order\" with no on-chain order account", "A keeper holds it; it may never execute", "Highest for a price-sensitive trade"],
            ["Order fills at a worse price than the limit", "It was a conditional market order, not a limit", "High"],
            ["Resting order on a pool with no order book", "The mechanism cannot exist as described", "High"],
            ["Order accounts left open after cancellation", "Rent locked per order", "Low"],
            ["Limit order on a token with 20% daily swings", "The level will be touched and passed without you", "Medium"],
            ["Maker rebate promised on an AMM swap", "Not a maker trade; read the fee schedule", "Informational"],
          ] } },
          { fine: "The order type is a claim about the mechanism. Check that the mechanism exists before trusting the label on the button." },
        ],
      },
    ],
    verify: {
      name: "Check a limit order before you place it",
      intro: "Four questions that decide whether your price will exist when the market gets there.",
      steps: [
        ["Ask where the order will live", "Read the interface's documentation or the program it interacts with. An order book place means an order account exists on chain; a keeper means a database and a server. If the interface does not say, treat it as a keeper order."],
        ["Check the fee on each side", "Compare the fee you pay as a taker with the fee you would pay resting. On an order book the maker side may be cheaper or free; on an AMM there is no maker side at all, so a limit order executed by a keeper pays the taker fee plus whatever the service charges."],
        ["Test with a size you do not mind", "Place one small order at a level the price is likely to touch and watch what happens: did it fill at your price, at a worse one, or not at all. One experiment teaches more than any interface description."],
        ["Price the alternative market order", "Run your size through a price-impact view to see what a market order would have cost. A limit order that avoids 3% of impact but fills one trade in five may be a worse deal than paying the 3% you can measure."],
      ],
    },
    tools: [
      ["176-tool terminal", "Price impact and pool depth for the market-order side", "https://autocatsol.com/"],
      ["Price impact", "The cost a market order pays knowingly", "/glossary/price-impact.html"],
      ["Slippage", "The tolerance that decides whether it reverts", "/glossary/slippage.html"],
      ["MEV sandwich", "What can happen to a market order in a thin pool", "/glossary/mev-sandwich.html"],
    ],
    related: ["slippage", "price-impact", "mev-sandwich"],
    faq: [
      ["Can I place a real limit order on a Solana AMM pool?", "Not in the sense an exchange means. An AMM has no order book to rest in, so a limit order has to be held by an order-book program, an escrow program with a condition, or an off-chain keeper. What most interfaces sell as a limit order on an AMM pool is a conditional market order executed by a keeper."],
      ["Why did my limit order fill at a price worse than my limit?", "Because it was not a resting order. A keeper saw the price cross your level, built a swap and sent it, and by the time it landed the pool had moved. On a fast pair that gap can be larger than the difference the limit was meant to protect."],
      ["Is a market order always worse than a limit order?", "No. A market order always executes, and executing at a known cost is often better than waiting for a level that may never come. On a deep pool the impact of a market order is small; on a thin one both orders cost something, and the choice is between measurable impact and uncertain execution."],
      ["Do limit orders pay a lower fee on Solana?", "On an order book, maker and taker fees can differ, and the resting side may be cheaper. On an AMM pool every fill is a taker fill against the pool, so the pool fee applies regardless of how the order was placed — plus the keeper's own cost if a service executes it for you."],
    ],
  },
];

module.exports = { TERMS2 };
