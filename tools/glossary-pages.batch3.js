/* =====================================================================
   Glossary batch 3 — terms 41 to 60 of the /glossary/ cluster.

   Same block language and the same rules as the first two files:
     - no holder count is ever stated
     - no profit promise, no "guaranteed", no "100x"
     - every term names the limit of its own check
     - every page ends with the shared not-financial-advice box

   Subject mix for this batch: DeFi accounting (TVL, impermanent loss,
   concentrated liquidity, pools), wallet hygiene (approvals, renounced
   authorities, vanity keys, addresses), execution (aggregators, order
   books, stop losses, DCA) and token mechanics (decimals, burns, supply
   concentration, migration, airdrop farming, bridges).
   ===================================================================== */
"use strict";

const TERMS3 = [
  /* ==================================================================
     41 · TVL
     ================================================================== */
  {
    slug: "total-value-locked",
    term: "Total Value Locked (TVL)",
    short: "TVL",
    title: "TVL on Solana: What Total Value Locked Counts and Hides",
    desc: "TVL is the dollar value of tokens sitting in a protocol's pools. What it counts twice, how a token's own price pumps it, and how to read it without being fooled.",
    keywords: "total value locked, tvl meaning, solana tvl, what is tvl crypto, tvl vs liquidity, defi tvl explained",
    eyebrow: "Glossary 41 · DeFi accounting",
    h1: "Total value locked",
    lede: "TVL is the headline number of DeFi: how much money is sitting in a protocol. It is also the easiest number on a dashboard to inflate without a single new depositor, because it is a price times a balance, and both halves move. Reading TVL well means knowing which tokens are being counted and whether anyone still wants to trade against them.",
    definition: "Total value locked is the summed market value of all assets deposited in a protocol's pools or smart contracts, calculated as each token balance multiplied by its current price and added together.",
    quick: {
      head: "If you only check one thing, check what the TVL is made of",
      lines: [
        "<b>TVL is a balance times a price.</b> Half of it can rise because the token got more expensive, with nobody depositing anything.",
        "<b>A two-sided pool counts both tokens.</b> A $1M pool holding SOL and a memecoin reports the memecoin side at its market price, which may be the price the pool itself sets.",
        "<b>TVL is not depth.</b> Locked value says what sits there; depth at your size and the LP owner say whether you can use it.",
        "<b>Falling TVL is a flow, not a mood.</b> Read it next to the price chart to see whether people left or the token fell.",
      ],
    },
    sections: [
      {
        h2: "What the number is actually made of",
        blocks: [
          { p: "Every protocol dashboard computes TVL the same way in principle: for each pool, read the balance of each token, multiply by a price from an oracle or an exchange, and add the pools up. Nothing about that requires the protocol to check whether the price is real, whether the balance is one wallet's, or whether the pool is still being traded." },
          { p: "That is why TVL is best read as an accounting figure rather than a measure of safety. It answers one question well — how much value is parked here at today's prices — and it answers several others badly, including how much of that value could actually be withdrawn, and by whom." },
          { ul: [
            "<b>Both sides of a pool count.</b> An automated market maker pool holds two tokens. A $500k pool with $250k of SOL and $250k of a memecoin reports $500k of TVL, even though only the SOL side has a deep market.",
            "<b>Prices come from somewhere.</b> A thin pool's own last trade can set the price used to value the whole pool, so a small buy can lift reported TVL above what anyone could sell for.",
            "<b>Deposits can be one wallet.</b> Protocol TVL does not care whether ten thousand people or two market makers supplied the liquidity.",
            "<b>Incentives count.</b> Tokens paid to depositors inflate the balances being valued, so a farm can report growing TVL while the underlying demand is only the subsidy.",
          ] },
        ],
      },
      {
        h2: "Why TVL rises without new money",
        blocks: [
          { p: "Suppose a protocol holds 100,000 SOL and its own governance token, and the governance token doubles. Reported TVL can jump by a third while every balance is unchanged. The protocol looks like it attracted capital when in fact its treasury got more expensive on paper." },
          { p: "The reverse is worse for readers. When a protocol's token falls 80%, TVL collapses even if not one depositor left. Anyone reading the drop as a bank run draws the wrong conclusion, and anyone reading the rise as adoption draws the wrong one too. The fix is simple: look at the token balances, not only the dollar line." },
          { note: "A useful habit is to divide TVL by market capitalisation. A protocol whose TVL is larger than its own market cap is usually either genuinely useful or heavily incentivised, and the fee line tells you which." },
        ],
      },
      {
        h2: "TVL versus the numbers that decide your trade",
        blocks: [
          { p: "For a trader, TVL is a context number, not a decision number. The numbers that decide a trade are depth at your size, the fee you pay, the price impact of your order and who owns the LP position." },
          { table: { head: ["Number", "What it answers", "What it cannot"], rows: [
            ["TVL", "How much value is parked in the protocol", "Whether you can withdraw your size"],
            ["Pool depth", "What your order would move", "Whether the LP will stay"],
            ["Volume", "Whether anyone is trading", "Whether the trades are wash trades"],
            ["Fees earned", "Whether the activity pays depositors", "Whether it pays you after divergence"],
          ] } },
          { p: "A pool can have high TVL and no volume, which means depositors earn nothing; or low TVL and heavy volume, which means fees but also brutal slippage. Those two facts are invisible in the TVL line and obvious in the other two columns." },
        ],
      },
      {
        h2: "How to read a TVL number in a minute",
        blocks: [
          { ol: [
            "<b>Open the pool list, not the headline.</b> Most dashboards let you sort pools by TVL. The distribution matters more than the total: one pool holding most of it is one decision away from vanishing.",
            "<b>Check the token mix.</b> If most of the TVL is the protocol's own token, the number is a bet on that token, not on deposits.",
            "<b>Compare 7-day balances, not the dollar line.</b> Balances falling means people left. Balances flat with a falling dollar line means the price moved.",
            "<b>Read the fee line next to it.</b> TVL without fees is storage; TVL with fees is a business.",
          ] },
        ],
      },
      {
        h2: "What TVL cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the contract can be upgraded to take the deposits, whether an admin key can pause withdrawals, or whether the LP tokens are held by one address that could pull the pool. Those are separate reads on the program account and the LP mint." },
          { p: "It also cannot tell you about the future. Locked value is a snapshot of what has not been withdrawn yet, and on a chain where a single transaction can withdraw everything, that snapshot ages quickly." },
          { warn: "A protocol's TVL is the number its own marketing quotes. When you compare two protocols, compare the same measurement on the same day from a neutral source, and prefer balances over dollars." },
        ],
      },
    ],
    verify: {
      name: "Check a protocol's TVL properly",
      intro: "Four reads that turn a headline number into something you can use.",
      steps: [
        ["Sort the pools", "Open the protocol's pool table and sort by size. Note how much of the total sits in the largest pool and whether that pool is a pair with a stable asset."],
        ["Read the token mix", "Check how much of the value is the protocol's own token. A large share means the TVL moves with that token's price rather than with deposits."],
        ["Compare balances over seven days", "Look at token balances, not the dollar figure. Falling balances are withdrawals; a falling dollar figure with flat balances is price."],
        ["Read fees and LP ownership", "Add the fee line and the share of the LP held by the largest holder. High TVL, no fees and one LP holder is a number waiting to be withdrawn."],
      ],
    },
    tools: [
      ["176-tool terminal", "Pool depth, volume and LP ownership next to the TVL line", "https://autocatsol.com/"],
      ["Liquidity depth", "The number that decides your fill, not the headline", "/glossary/liquidity-depth.html"],
      ["Liquidity pool", "What the TVL is actually counting", "/glossary/liquidity-pool.html"],
      ["Wash trading", "Why volume next to TVL can be manufactured", "/glossary/wash-trading.html"],
    ],
    related: ["liquidity-depth", "liquidity-pool", "wash-trading"],
    faq: [
      ["Does high TVL mean a protocol is safe?", "No. TVL measures how much value sits in the pools at current prices; it says nothing about whether the program can be upgraded, who holds the admin keys, or whether one LP can withdraw the whole pool. Safety reads are the program's upgrade authority and the LP ownership, and both are separate from the dollar figure."],
      ["Why did TVL drop when nobody withdrew?", "Because TVL is priced. If the assets in the pools fell in value, the dollar figure falls with them even though every token balance is unchanged. Compare balances over time to separate a price move from a withdrawal."],
      ["Is TVL the same as liquidity?", "No. TVL is how much value is locked; liquidity is how much of it your order can trade against before the price moves badly. A pool can be large in TVL and thin for your size if most of the value is in a token nobody is buying."],
      ["Can TVL be faked?", "It can be inflated in several ordinary ways: counting both sides of a pool, valuing a thin pool at its own last price, counting incentivised deposits, or counting the protocol's own token. Outright fraud is possible too, but most inflated TVL needs no fraud at all — only a generous definition."],
    ],
  },

  /* ==================================================================
     42 · Impermanent loss
     ================================================================== */
  {
    slug: "impermanent-loss",
    term: "Impermanent Loss",
    short: "Impermanent loss",
    title: "Impermanent Loss on Solana: The LP Cost Nobody Quotes",
    desc: "Impermanent loss is what a liquidity provider loses against simply holding. How it is calculated, what typical price moves cost, and when fees actually cover it.",
    keywords: "impermanent loss, impermanent loss formula, lp impermanent loss solana, what is impermanent loss, divergence loss, liquidity provider risk",
    eyebrow: "Glossary 42 · LP economics",
    h1: "Impermanent loss",
    lede: "Providing liquidity looks like earning fees for doing nothing. It is really selling a call on one side of the pair and a put on the other: the pool sells whichever token is going up and buys whichever is going down, automatically, at a price set by the curve. Impermanent loss is the gap between what that leaves you with and what you would have had by simply holding both tokens.",
    definition: "Impermanent loss is the difference in value between a liquidity position and simply holding the same tokens unpooled, caused by the pool rebalancing as the price ratio moves.",
    quick: {
      head: "If you only check one thing, compare the fees with the divergence",
      lines: [
        "<b>It is not a loss until you withdraw</b> — the name means the gap widens and narrows with the price and only becomes real when you exit.",
        "<b>A 50% price move costs about 5.7%</b> against holding, a 4x move about 20%, and it gets worse the further the ratio travels.",
        "<b>Fees have to beat that number</b>, not just look like a percentage yield on the dashboard.",
        "<b>On memecoins the price move usually wins</b>, because a token can double and halve inside a day while the pool collects a fraction of a percent per trade.",
      ],
    },
    sections: [
      {
        h2: "What is actually happening inside the pool",
        blocks: [
          { p: "A constant-product pool holds two tokens and keeps the product of their balances roughly fixed. When someone buys token A, they add token B and take token A out; the pool's ratio shifts and so does the price. The provider's share of the pool is unchanged in percentage terms, but the composition behind that share has changed." },
          { p: "If token A rose in price, the pool sold A on the way up, so you end up holding less A and more B than you started with. If A fell, the pool bought A on the way down, so you end up holding more of the loser. Either way your bag is worth less than if you had done nothing, because the pool systematically trades against the direction that turns out to be right." },
          { note: "The word impermanent is honest but unhelpful: the loss is unrealised while the price is away from your entry, and it becomes permanent the moment you withdraw. Waiting for the price to return is a strategy with no guarantee." },
        ],
      },
      {
        h2: "The size of the gap for common moves",
        blocks: [
          { p: "For a constant-product pool the loss against holding depends only on how far the price ratio moved, not on which direction, and not on the size of the pool. These are the numbers worth memorising, because they let you judge a yield quote in seconds." },
          { table: { head: ["Price move of one token", "Loss vs simply holding"], rows: [
            ["±10%", "≈ 0.1%"],
            ["±25%", "≈ 0.6%"],
            ["±50%", "≈ 2.0%"],
            ["2x or 0.5x", "≈ 5.7%"],
            ["4x or 0.25x", "≈ 20.0%"],
            ["10x or 0.1x", "≈ 42.5%"],
          ] } },
          { p: "A pool paying 40% a year sounds generous until you notice that a single 4x move in one week costs 20%. That is why the honest comparison for a liquidity position is not the yield number but fees earned minus the divergence at the price where you expect to exit." },
        ],
      },
      {
        h2: "Where the loss shows up on Solana",
        blocks: [
          { p: "On a constant-product pool such as Raydium CPMM the calculation above is the whole story, plus fees. Concentrated liquidity changes the shape: a narrow range earns more per dollar but goes out of range quickly, and once out of range the position is entirely in the losing token — the loss is not impermanent at all, it is a full conversion." },
          { p: "Meteora DLMM bins behave the same way in practice: bins below the price hold one token, bins above hold the other, and a price that runs leaves your capital in the side that did not run. The dashboard may still show the position's dollar value, which is not the same as its value against holding." },
          { ul: [
            "<b>Fees accrue in both tokens</b> and are usually small per trade: a 0.25% fee on a pool means you need a lot of volume through your share to cover a 5.7% divergence.",
            "<b>Token incentives are paid in the protocol's token</b>, which can fall faster than the divergence it was meant to offset.",
            "<b>Withdrawal slippage is a separate cost</b>: pulling a large share of a thin pool moves the price against you on the way out.",
          ] },
        ],
      },
      {
        h2: "How to decide whether a position is worth it",
        blocks: [
          { ol: [
            "<b>Write down the exit price you expect.</b> Not a range, a number where you would actually withdraw.",
            "<b>Compute the divergence at that price.</b> Use the table above; interpolate rather than guess.",
            "<b>Estimate fees to that point from volume, not from the advertised APR.</b> Your share of fees is your share of the pool times the volume through it.",
            "<b>Subtract, and compare with simply holding.</b> If the number is negative, the position is a bet on the token staying in a narrow range, and that is a different trade from earning yield.",
          ] },
          { fine: "Most dashboards quote APR from a trailing window. A pool that earned 300% last week because of one launch may earn 4% next week, and the divergence cost is fixed by the price path, not by the volume." },
        ],
      },
      {
        h2: "What the calculation leaves out",
        blocks: [
          { p: "It cannot tell you the price path, only the endpoints. A token that goes up 3x and back to flat cost you divergence twice if you were rebalanced along the way, because the pool bought high on the way down as well. Two positions with the same entry and exit can have very different realised losses depending on the road between them." },
          { p: "It also cannot price the risk that the pool itself is compromised: a burned LP is not the same as a locked one, and an upgradeable pool program can change the rules under your position. Those are contract reads, not arithmetic." },
          { warn: "Never treat a high APR as compensation for a token you would not hold. If the yield is paid in the token you are already exposed to, you are being paid in the thing you are betting on, which is not diversification." },
        ],
      },
    ],
    verify: {
      name: "Price an LP position before you enter",
      intro: "Four numbers that decide whether the fees are worth the divergence.",
      steps: [
        ["Find the fee tier and volume", "Open the pool and note the fee percentage and the 24-hour volume. Your fee income is your share of the pool multiplied by that volume and the fee."],
        ["Write your exit price", "Decide the price at which you would withdraw. Divergence is only meaningful against a planned exit, not against an infinite horizon."],
        ["Compute the divergence", "Compare the entry ratio with the exit ratio and read the loss against holding from the table. A 2x move is about 5.7%, a 4x about 20%."],
        ["Check the range or the bin layout", "On a concentrated pool, confirm whether your exit price is inside the range. Out of range, the position is one token and the risk is no longer impermanent."],
      ],
    },
    tools: [
      ["176-tool terminal", "Pool fees, volume and depth beside the position", "https://autocatsol.com/"],
      ["Concentrated liquidity", "Why a narrow range loses differently", "/glossary/concentrated-liquidity.html"],
      ["Raydium CPMM", "The constant-product pool where the table applies exactly", "/glossary/raydium-cpmm.html"],
      ["Liquidity depth", "The exit cost on top of the divergence", "/glossary/liquidity-depth.html"],
    ],
    related: ["concentrated-liquidity", "raydium-cpmm", "liquidity-pool"],
    faq: [
      ["Is impermanent loss always a loss?", "Against holding the two tokens, yes: for any price move away from your entry ratio the position is worth less than the unpooled bag. Against your entry in dollar terms it can still be a profit if both tokens rose, which is why the comparison has to be stated carefully. Fees can cover the gap, and sometimes exceed it, but they do not change the direction of the divergence."],
      ["How do I calculate impermanent loss?", "Compare the price ratio now with the ratio when you entered, take the square root of that change, and the loss against holding is 2·√k/(1+k) − 1 where k is the ratio change. In practice the table matters more than the formula: 2x costs about 5.7%, 4x about 20%, 10x about 42%."],
      ["Do stablecoin pools have impermanent loss?", "Much less, because the ratio barely moves — a depeg is the exception, and it is exactly when a stable pool's providers find out they were holding the weaker asset. Fees in a stable pool are small, so a single depeg can wipe out a year of them."],
      ["Does a concentrated position have impermanent loss?", "It has more of it per dollar, faster. Concentrating liquidity earns a larger share of fees inside the range and converts entirely to the losing token once the price leaves the range, at which point the loss stops being impermanent and becomes the full divergence of holding one side."],
    ],
  },

  /* ==================================================================
     43 · Concentrated liquidity
     ================================================================== */
  {
    slug: "concentrated-liquidity",
    term: "Concentrated Liquidity",
    short: "Concentrated liquidity",
    title: "Concentrated Liquidity: Ranges, Bins and the Real Risk",
    desc: "Concentrated liquidity puts an LP's capital in a price range instead of across the whole curve. What that earns, what it costs when the price leaves, and how to read it.",
    keywords: "concentrated liquidity, clmm solana, orca whirlpool range, meteora dlmm bins, concentrated liquidity risk, lp price range",
    eyebrow: "Glossary 43 · LP mechanics",
    h1: "Concentrated liquidity",
    lede: "A concentrated position says one thing: I will provide liquidity only between these two prices. Inside that range your capital works many times harder than in a full-range pool, earning a larger share of the fees. Outside it, you hold one token and earn nothing, which is the part the yield figure never shows.",
    definition: "Concentrated liquidity is a liquidity provision model where capital is deployed inside a chosen price range rather than across the entire curve, so the same deposit earns more fees inside the range and stops earning outside it.",
    quick: {
      head: "If you only check one thing, check where the price is against your range",
      lines: [
        "<b>A range is a bet on a price band</b>. Wider earns less per dollar and lasts longer; narrower earns more and breaks sooner.",
        "<b>Out of range means one token.</b> Below the range you hold only the quote asset; above it, only the base asset.",
        "<b>On Solana the two common shapes are ticks and bins</b>: Orca Whirlpools use tick ranges, Meteora DLMM uses discrete bins with their own fee behaviour.",
        "<b>Rebalancing is a trade</b>, with fees and slippage, and it usually happens after the price has already moved.",
      ],
    },
    sections: [
      {
        h2: "How a range changes the curve",
        blocks: [
          { p: "A full-range constant-product pool spreads one deposit across every price from zero to infinity, which means almost all of it sits at prices nobody will ever trade at. Concentrating liquidity keeps the same curve but only along a segment, so the deposit is dense where the price actually is." },
          { p: "Inside the range the position behaves like a much larger full-range pool: it earns the fee share of that larger size and takes the divergence of that larger size. Outside the range, the position has converted entirely into one asset and sits idle until the price returns or the provider rebalances." },
          { note: "The honest way to read a concentrated position is as three numbers: the range, the current price relative to it, and the fee rate. The first two decide whether the position is still a liquidity position at all." },
        ],
      },
      {
        h2: "Two implementations you will meet on Solana",
        blocks: [
          { table: { head: ["Model", "Where", "What matters"], rows: [
            ["Tick ranges", "Orca Whirlpools, Raydium CLMM", "A continuous curve inside a range; out of range is a flat conversion"],
            ["Discrete bins", "Meteora DLMM", "Each bin holds one side; prices step between bins and fees can differ by bin"],
            ["Full range", "Raydium CPMM, most new launch pools", "No range to leave; divergence applies across the whole curve"],
          ] } },
          { p: "Ticks and bins fail differently. With a tick range, a price that crosses the edge leaves you in one asset and the position stops earning until it comes back. With bins, the price moves bin by bin and the active bin carries the fees, so a position spread across many bins earns on only the bins near the price at any moment." },
          { p: "Neither model protects you from the underlying direction. Concentrating does not reduce the total divergence at a given exit price; it changes the timing of when you feel it and how much fee income you collect on the way." },
        ],
      },
      {
        h2: "What concentration really earns",
        blocks: [
          { p: "A position ten times narrower than full range earns roughly ten times the fee share for the same deposit while the price stays inside. That sounds like free leverage on yield, and the cost is that the position reaches the edge of its range after a much smaller price move." },
          { p: "For a memecoin that moves 20% in an hour, a 5% range is out of range almost immediately; the provider then holds the losing side and watches the fee line stop. The APR on the dashboard was computed while the position was in range, often from a window that no longer describes the market." },
          { ul: [
            "<b>Fee income is proportional to time in range</b>, not to the range's profitability at entry.",
            "<b>Divergence is proportional to the price move</b>, whether or not you were in range for it.",
            "<b>Rebalancing realises the divergence.</b> Each reset is a sale of the winner and a purchase of the loser, plus fees.",
          ] },
        ],
      },
      {
        h2: "Reading a concentrated position in a minute",
        blocks: [
          { ol: [
            "<b>Find the range and the current price.</b> If the price is outside the range, the position is not earning and the decision left is exit or hold.",
            "<b>Check how long it has been out of range.</b> A position out of range for days is a directional bet with a fee story attached.",
            "<b>Read the fee tier and the volume through the active bins or ticks.</b> Volume elsewhere in the pool does not pay you.",
            "<b>Compare with the full-range pool for the same pair.</b> If the concentrated pool's extra yield is smaller than the extra divergence, the range is a worse trade than it looks.",
          ] },
        ],
      },
      {
        h2: "What it does not solve",
        blocks: [
          { p: "Concentration does not make a thin pool deep for a trader. It makes the depth lopsided: a large order can cross the whole range and find nothing behind it, which is why price impact in concentrated pools can jump abruptly once an order exhausts the dense band." },
          { p: "It also does not fix the risks outside the curve: an LP that can be pulled, a program that can be upgraded, a Token-2022 fee applied to your withdrawals. Those are reads on the pool and mint accounts, not on the range." },
          { warn: "If a yield number is quoted without the range, it is not a yield you can compare. Ask for the range, the time in range, and whether the position was rebalanced — otherwise the figure describes a market that may have already ended." },
        ],
      },
    ],
    verify: {
      name: "Check a concentrated position before you copy it",
      intro: "Four reads that separate an in-range yield from a directional hold.",
      steps: [
        ["Read the range and the price", "Open the pool and compare the position's lower and upper bound with the current price. Note whether it is in range, and by how much."],
        ["Check the time in range", "Look at the pool's price history over the position's life. If the price spent most of the period outside the range, the quoted yield is not the yield you would have earned."],
        ["Read fees where the price is", "For bins, check the active bin's fee and volume; for ticks, check the fee tier and the volume through the current tick. Volume at prices far from the price pays nothing."],
        ["Compare with full range", "Put the same deposit in the full-range pool for the same pair and compare the fee income with the divergence at your exit price. Take the better of the two, not the louder APR."],
      ],
    },
    tools: [
      ["176-tool terminal", "Pool depth and price bands beside the live price", "https://autocatsol.com/"],
      ["Impermanent loss", "The divergence a narrow range amplifies", "/glossary/impermanent-loss.html"],
      ["Meteora DLMM", "The bin model and its fee behaviour", "/glossary/meteora-dlmm.html"],
      ["Orca Whirlpool", "The tick-range model on Solana", "/glossary/orca-whirlpool.html"],
    ],
    related: ["impermanent-loss", "meteora-dlmm", "orca-whirlpool"],
    faq: [
      ["Is concentrated liquidity more profitable than full range?", "Only while the price stays inside the range. Inside, the same deposit earns a larger fee share; outside, it earns nothing and holds one asset. Over a full cycle the comparison comes down to fees collected minus divergence at your exit, and for volatile tokens the divergence usually dominates."],
      ["What happens when the price leaves my range?", "Your position converts entirely into the asset on the far side: below the range you hold only the quote token, above it only the base token. It stops earning fees and does not rebalance itself. Coming back into range restores both the split and the fee income."],
      ["What is the difference between Orca Whirlpools and Meteora DLMM?", "Both concentrate liquidity, but Whirlpools use a continuous curve restricted to a tick range, while DLMM divides the price into discrete bins that each hold one side of the pair. In practice Whirlpools feel like a narrow full-range pool and DLMM feels like a ladder of small pools, with the active bin collecting the trades."],
      ["Should I set a wide or narrow range?", "It depends on which cost you would rather pay. Narrow ranges earn more per dollar for as long as the price cooperates and force you to rebalance — realising divergence — when it does not. Wide ranges earn less and need less attention. A range chosen without an exit price in mind is a bet, not a yield strategy."],
    ],
  },

  /* ==================================================================
     44 · Liquidity pool
     ================================================================== */
  {
    slug: "liquidity-pool",
    term: "Liquidity Pool",
    short: "Liquidity pool",
    title: "Liquidity Pool on Solana: The Account Behind Every Swap",
    desc: "A liquidity pool is a program-owned account holding two tokens that anyone can trade against. What its fields say, who owns it, and what a pool cannot promise.",
    keywords: "liquidity pool, what is a liquidity pool, solana liquidity pool, amm pool, lp token, pool reserves explained",
    eyebrow: "Glossary 44 · AMM basics",
    h1: "Liquidity pool",
    lede: "Every swap on a Solana AMM is a trade against an account, not against a person. That account holds two tokens, belongs to a program, and has an owner list you can read. Understanding the pool as an account — rather than as a feature of a website — is what makes depth, fees and exit risk readable before you trade.",
    definition: "A liquidity pool is a program-owned account that holds two or more tokens and lets anyone trade against those reserves at a price set by a formula, with liquidity providers holding a claim on the reserves.",
    quick: {
      head: "If you only check one thing, read the pool account, not the chart",
      lines: [
        "<b>A pool is an account with two balances.</b> Its reserves, its fee setting and its LP supply are public fields.",
        "<b>The price comes from the formula</b>, not from a quoted market: your order moves the price by how large it is against the reserves.",
        "<b>The LP holds the claim.</b> Whoever owns the LP tokens can withdraw the reserves, so the LP holder is the pool's real owner.",
        "<b>Anyone can open one.</b> A pool existing says nothing about the token; it only says someone deposited both sides.",
      ],
    },
    sections: [
      {
        h2: "What a pool is, in account terms",
        blocks: [
          { p: "On Solana a pool is not a contract that holds your money in the EVM sense. It is a set of accounts owned by a program: one account for the pool's state, two token accounts for the reserves, and often a mint for the LP tokens that represent shares of those reserves." },
          { p: "The program enforces the pricing rule. When you swap, you send token A to the pool's A account, the program sends token B from the pool's B account, and it updates the pool state. Nobody on the other side agreed to your trade; the formula did." },
          { note: "Because the reserves are ordinary token accounts, everything about them is public: balances, owner program, and the LP mint that claims them. A site that shows a price without those fields is showing you a rendering, not the market." },
        ],
      },
      {
        h2: "The fields that decide your trade",
        blocks: [
          { table: { head: ["Field", "Where to read it", "Why it matters"], rows: [
            ["Reserve balances", "The pool's two token accounts", "Depth: what your size will move"],
            ["Fee setting", "Pool state or fee config account", "What every swap pays, and whether it can change"],
            ["LP mint supply", "The pool's LP mint", "How a share converts into reserves"],
            ["LP token holders", "Token accounts of the LP mint", "Who can withdraw the reserves"],
            ["Program owner", "The pool account's owner", "Which pool type you are actually reading"],
          ] } },
          { p: "The most commonly skipped field is the last one. Several programs can own a pool for the same pair, and they behave differently: a constant-product pool, a concentrated range, a bin ladder. Reading the owner tells you which model you are trading against and where its edge cases are." },
        ],
      },
      {
        h2: "Liquidity providers and the LP token",
        blocks: [
          { p: "Depositing both tokens mints LP tokens proportional to your share of the reserves. Withdrawing burns them and returns your share, which by then holds a different mix than you deposited. That mix change is the divergence, and the LP token is simply the receipt." },
          { p: "Two consequences follow. First, the pool's depth is only as stable as the LP holders' intentions: an LP that is one address can be withdrawn in a single transaction, and the depth your trade relied on disappears. Second, a \"burned LP\" is not a locked LP — sending LP tokens to an address nobody controls removes the withdrawal path, while locking them in a program keeps it under someone's control until a date." },
          { ul: [
            "<b>Read the LP holders</b> before trusting depth. One holder is one decision.",
            "<b>Read whether the LP can be burned again</b> if the pool mints more supply: a new deposit mints new LP tokens, which dilutes a burn.",
            "<b>Check the fee recipient</b>: some pools route a share of fees to a treasury address, which is a permanent cost to traders and providers.",
          ] },
        ],
      },
      {
        h2: "How a pool is created, and what that implies",
        blocks: [
          { p: "On a permissionless program anyone can create a pool for any pair at any opening price. The creator chooses the ratio of the first deposit, which sets the opening price, and pays the rent for the accounts. That is the entire listing process." },
          { p: "So the existence of a pool proves only that someone put both tokens in at some ratio. It does not prove the token has a team, a supply cap, a burned mint authority or holders who are not one wallet. The pool is the market; the token is a separate read." },
          { fine: "On a new pair, the first pool is often created by the deployer minutes after the mint. Its opening ratio is therefore the deployer's own price, and every later trade is measured against it." },
        ],
      },
      {
        h2: "What a pool cannot do",
        blocks: [
          { p: "It cannot refuse a trade, but it can make one ruinous: a small reserve means a large order crosses the curve and fills at a terrible average price. That is a market limit, not a permission." },
          { p: "It cannot guarantee an exit either. If the LP is withdrawn, the reserves go to zero and swaps revert; if a Token-2022 fee applies, your withdrawal pays it; if the token has a freeze authority, your account can be frozen while the pool stays intact." },
          { warn: "A pool with large reserves and a single LP holder is a liquidity offer, not liquidity. Treat it as available only while that holder chooses to leave it there." },
        ],
      },
    ],
    verify: {
      name: "Read a pool before you trade it",
      intro: "Four fields, all public, that decide what a swap actually costs.",
      steps: [
        ["Open the pool account", "From the pair page, find the pool address and open it on an explorer. Confirm the program that owns it and which pool type that program implements."],
        ["Read both reserves", "Note the balance of each token. Compare your intended size with the reserve on the side you are buying from: that ratio is your price impact before fees."],
        ["Read the fee and who receives it", "Check the fee percentage and any treasury or protocol share. A fee that can be changed by an authority is a cost that is not fixed."],
        ["Read the LP holders", "Open the LP mint's largest accounts. One holder means one withdrawal decision; a burn address means the path is closed; a lock program means it reopens on a date."],
      ],
    },
    tools: [
      ["176-tool terminal", "Reserves, depth ladder and LP ownership in one read", "https://autocatsol.com/"],
      ["Liquidity depth", "Reserves translated into your fill", "/glossary/liquidity-depth.html"],
      ["LP burn", "Burned versus locked, and what each closes", "/glossary/lp-burn.html"],
      ["Raydium CPMM", "The most common pool type on new Solana pairs", "/glossary/raydium-cpmm.html"],
    ],
    related: ["liquidity-depth", "lp-burn", "raydium-cpmm"],
    faq: [
      ["What is the difference between a pool and an exchange?", "An exchange matches your order against another person's order on an order book. A pool matches your order against a formula and its own reserves, so the counterparty is the liquidity providers collectively. Prices on a pool are therefore always a function of size, which is why price impact exists."],
      ["Can I lose more than I deposited in a pool?", "As a trader, only through price movement — a token can go to zero and your bag with it. As a provider, the risk is divergence plus contract risk: the position can end up entirely in a worthless token, and a compromised pool program can take the reserves outright. Neither case is a margin call; both are losses you can hold all the way down."],
      ["What does LP burned mean?", "It means the LP tokens that claim the pool's reserves were sent to an address no one can sign for, so the reserves cannot be withdrawn by the provider. It does not mean the token is safe, and on pools that mint new LP tokens when liquidity is added, a later deposit can dilute the burn."],
      ["Why does a pool show two prices?", "Because the pool prices in a ratio between two tokens and the site quotes each side in dollars. If one side is thin, its dollar price can be moved by a small trade while the other side's price barely changes, and the two quotes disagree. That disagreement is an arbitrage signal and a warning about depth."],
    ],
  },

  /* ==================================================================
     45 · Cross-chain bridge
     ================================================================== */
  {
    slug: "cross-chain-bridge",
    term: "Cross-Chain Bridge",
    short: "Cross-chain bridge",
    title: "Cross-Chain Bridge: How Assets Reach Solana and What Can Go Wrong",
    desc: "A bridge moves value between chains by locking, burning or attesting. How bridged SOL and wrapped tokens work, where the trust sits, and how to check a bridged mint.",
    keywords: "cross chain bridge, solana bridge, wormhole solana, wrapped token, bridged sol, bridge risk, how do bridges work crypto",
    eyebrow: "Glossary 45 · Bridged assets",
    h1: "Cross-chain bridge",
    lede: "A bridge is the seam between two ledgers that cannot see each other. Something has to hold the asset on one chain and issue a claim on the other, and that something is a set of contracts and validators you did not choose. Every bridged token on Solana carries that trust with it.",
    definition: "A cross-chain bridge is a protocol that moves value between blockchains by locking or burning an asset on the source chain and minting or releasing a representation of it on the destination chain, with validators or contracts attesting that the movement happened.",
    quick: {
      head: "If you only check one thing, check who controls the bridged mint",
      lines: [
        "<b>Bridged tokens are claims, not the asset.</b> Wormhole-wrapped SOL is a token on Solana that a bridge promises to redeem.",
        "<b>The trust sits with the attestation</b>: a validator set or contract that decides when to mint on the destination.",
        "<b>The mint authority is the tell.</b> Whoever can mint the wrapped token can dilute it, and that is usually the bridge program, not a person.",
        "<b>Native is not the same word as safe</b>. Native SOL has no bridge risk; a bridged asset inherits the bridge's.",
      ],
    },
    sections: [
      {
        h2: "What a bridge actually does",
        blocks: [
          { p: "Chains do not share state. A bridge solves that by separating the asset from its representation: on the source chain the asset is locked in a contract or burned, and on the destination chain a token is minted or released by a program that trusts an attestation saying the first step happened." },
          { p: "Two models dominate. In lock-and-mint, the original asset sits in a custody account and a wrapped token circulates on the other side. In burn-and-mint, the asset is destroyed on the source and recreated natively on the destination, which only works when the bridge also controls issuance there." },
          { note: "Either way, the wrapped token's value depends on someone honouring the claim. When a bridge is compromised, the wrapped tokens usually keep trading for a while before the market reprices them, which is the window where most of the loss lands on people who did not know they were holding a claim." },
        ],
      },
      {
        h2: "Where the risk actually sits",
        blocks: [
          { table: { head: ["Layer", "What it is", "How it fails"], rows: [
            ["Custody", "Assets locked on the source chain", "Keys or a contract exploit drain the backing"],
            ["Attestation", "Validators or a light client confirming the transfer", "A quorum is compromised and mints without backing"],
            ["Issuance", "The wrapped mint on the destination", "Mint authority abused, or a fake mint copies the name"],
            ["Redemption", "The path back to the native asset", "Paused, throttled or priced at a discount"],
          ] } },
          { p: "Most bridge losses are attestation failures rather than token bugs: enough signers approve a transfer that never happened, and the destination mints against nothing. For a holder of the wrapped token, the failure looks like a sudden depeg, and for a trader it looks like a token whose price has stopped tracking the asset it claims to represent." },
          { p: "Fake wrapped tokens are the smaller but more common problem. Anyone can mint a token called wSOL with the same logo; the real one has a known mint address, a known mint authority and a known program." },
        ],
      },
      {
        h2: "How to check a bridged asset",
        blocks: [
          { ol: [
            "<b>Start from the mint address, never the name.</b> Copy the address from the bridge's own documentation or the destination explorer's verified list.",
            "<b>Read the mint and freeze authorities.</b> A live mint authority under a bridge program is normal; under a plain wallet it is not.",
            "<b>Check the supply against the source chain.</b> The wrapped supply should equal the locked or burned amount, minus fees. A mismatch is the whole story.",
            "<b>Watch the peg, not the chart.</b> Compare the wrapped price with the native price on a deep venue. A persistent discount is the market pricing redemption risk.",
          ] },
        ],
      },
      {
        h2: "Bridging into a memecoin trade",
        blocks: [
          { p: "Most Solana memecoin traders meet bridges in two places: moving SOL from another chain to trade, and buying a token whose liquidity is paired with a bridged asset. The first is a fee and time cost; the second is a risk you are paid nothing extra for." },
          { p: "A pool paired against a bridged stablecoin is only as stable as that bridge. During a bridge incident, the pool's quote side depegs and every price quoted in it is wrong, in the direction that makes the token look cheaper than it is." },
          { warn: "Never bridge to claim an airdrop from an unsolicited message. A bridge URL in a DM is the most common way wallets are drained, and the transaction that drains is signed, not injected." },
        ],
      },
      {
        h2: "What a bridge check cannot prove",
        blocks: [
          { p: "It cannot prove that the validators are honest or that the custody contract is not upgradeable. Those are governance reads on the bridge itself, and on most bridges they are a multisig you cannot see into." },
          { p: "It also cannot price the risk. A bridged asset can trade at parity for months and lose most of its value in an afternoon, which is why holding one as collateral is a different decision from holding it for an hour to make a trade." },
          { fine: "If you do not need the bridge, do not hold its receipt. Swap back to the native asset when the reason for bridging is over; the premium you pay for native is usually the cost of not having a claim." },
        ],
      },
    ],
    verify: {
      name: "Check a bridged token before you buy it",
      intro: "Four reads that separate a real wrapped asset from a copy and a claim from the asset.",
      steps: [
        ["Take the mint from the source", "Copy the wrapped mint address from the bridge's documentation or the destination explorer's verified token list. Do not search by name or symbol."],
        ["Read the authorities", "Open the mint and note the mint authority and freeze authority. Confirm the mint authority is the bridge program, not a personal wallet."],
        ["Compare supplies", "Check the wrapped supply on Solana against the locked or burned amount reported on the source chain. Persisting mismatch means the peg is not fully backed."],
        ["Check the peg on a deep venue", "Compare the wrapped price with the native price on the deepest available pair. A persistent discount means the market is charging for redemption risk."],
      ],
    },
    tools: [
      ["176-tool terminal", "Mint authorities and pool depth for the wrapped asset", "https://autocatsol.com/"],
      ["Liquidity pool", "What a bridged quote side does to pool prices", "/glossary/liquidity-pool.html"],
      ["Authority renounced", "Reading what a mint can still do", "/glossary/authority-renounced.html"],
      ["Address poisoning", "The fake-address trick that follows a real bridge", "/glossary/address-poisoning.html"],
    ],
    related: ["liquidity-pool", "authority-renounced", "address-poisoning"],
    faq: [
      ["Is bridged SOL the same as SOL?", "No. Native SOL is the chain's own asset and needs no one's promise to be worth something. Bridged or wrapped SOL is a token on Solana that a bridge contract promises to redeem for SOL on another chain. It trades at parity most of the time, and the difference appears exactly when the promise is in doubt."],
      ["What happens if a bridge is hacked?", "The wrapped token usually depegs quickly, and the redemption path is paused or priced at a fraction. Holders of the wrapped asset take the loss in the market rather than through any insurance, because on-chain bridges rarely carry recoverable reserves. This is why bridging is a transaction, not a place to store value."],
      ["How do I know a wrapped token is the real one?", "Use the mint address, never the name or logo. The genuine wrapped mint is published in the bridge's documentation and appears in the destination explorer's verified list; a copy will have a different address and usually a mint authority held by a plain wallet."],
      ["Do I need a bridge to buy Solana memecoins?", "No. If you already hold SOL on Solana you can trade without touching a bridge. Bridging only comes into it when your starting asset is on another chain, and in that case the cheapest route is usually a centralised exchange withdrawal to Solana rather than a bridge transaction."],
    ],
  },
];

module.exports = { TERMS3 };
