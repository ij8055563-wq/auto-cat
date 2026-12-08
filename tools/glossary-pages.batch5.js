/* =====================================================================
   Glossary batch 5 — terms 51 to 55.

   Execution and token mechanics: dollar-cost averaging, DEX aggregators,
   address lookup tables, token decimals and burning supply.
   ===================================================================== */
"use strict";

const TERMS5 = [
  /* ==================================================================
     51 · Dollar-cost averaging
     ================================================================== */
  {
    slug: "dollar-cost-averaging",
    term: "Dollar-Cost Averaging (DCA)",
    short: "Dollar-cost averaging",
    title: "Dollar-Cost Averaging on Solana: When Fixed Buys Actually Help",
    desc: "DCA spreads a buy across time or price levels. What it does to your average cost, what the fees do to it on Solana, and when averaging down is a strategy or a habit.",
    keywords: "dollar cost averaging, dca crypto, dca solana, average cost basis, buy the dip strategy, dca bot solana",
    eyebrow: "Glossary 51 · Trading method",
    h1: "Dollar-cost averaging",
    lede: "Dollar-cost averaging means buying a fixed amount on a schedule instead of one large amount at a moment you have to choose. It removes the timing decision and replaces it with a cost: on a chain where every trade pays a fee and moves the price, the schedule has to be cheap enough for the averaging to survive.",
    definition: "Dollar-cost averaging is an investment method that divides a planned purchase into fixed amounts bought at set intervals or price levels, producing an average entry price instead of a single entry.",
    quick: {
      head: "If you only check one thing, check the cost per buy against the size of the buy",
      lines: [
        "<b>Averaging fixes the amount, not the outcome</b>: you still own the token's direction, just at a smoothed price.",
        "<b>Fees are per transaction</b>, so ten $20 buys cost proportionally more than one $200 buy.",
        "<b>Averaging down assumes the thesis still holds</b>; on a token whose mint authority is open, adding is doubling a mistake.",
        "<b>The schedule is a rule you follow without looking</b>, which is its main practical benefit and its main risk.",
      ],
    },
    sections: [
      {
        h2: "What DCA does to your cost",
        blocks: [
          { p: "Buying a fixed dollar amount at intervals gives you more tokens when the price is low and fewer when it is high, so the average price you pay is below the arithmetic average of the prices you saw. That is the whole mechanical benefit, and it exists whether or not the token goes up." },
          { p: "It is not a strategy with an edge; it is a way to avoid a decision. If the token ends lower than your first buy, averaging down lowers your loss per token without turning the position into a winner. If it ends higher, lump-sum buying would have done better. DCA trades expected return for less timing risk." },
          { note: "The comparison that matters is against the price path you actually got, not against the best possible entry. A DCA plan that bought a token on the way to zero has a beautiful average cost and a total loss." },
        ],
      },
      {
        h2: "What each buy costs on Solana",
        blocks: [
          { table: { head: ["Cost", "Size of the effect", "When it hurts most"], rows: [
            ["Pool fee", "A fixed percentage of each buy", "Small buys on a high-fee pool"],
            ["Priority fee", "A flat amount per transaction", "Many small buys during congestion"],
            ["Price impact", "Rises with size against the pool", "One large buy instead of several"],
            ["Slippage tolerance", "Sets the worst fill you accept", "Volatile pairs where the quote moves in seconds"],
            ["Withdrawal and rent", "Per token account created or closed", "Trading many different mints"],
          ] } },
          { p: "The structural tension is between impact and overhead. One large buy pays price impact once but hits the pool hard; many small buys keep impact low and pay a fee, a priority fee and often a created token account on every round. The right split is where the sum is smallest, and on a $30k pool that is often two or three buys rather than twenty." },
        ],
      },
      {
        h2: "Averaging down, and when it is not DCA",
        blocks: [
          { p: "Averaging down is DCA applied to a losing position: buying more to lower the average. It only makes sense if the reason you bought is still true. On a token, that means the authorities are still safe, the pool is still solvent, the team has not started selling, and the demand you expected is still plausible." },
          { p: "What makes it a habit rather than a strategy is that the average cost feels like progress. A position at a 40% loss averaged down to a 25% loss is still a loss, and it is now a larger one in dollars. The number improves while the outcome gets worse." },
          { ul: [
            "<b>Set the maximum before you start</b>: the total you will commit and the number of adds.",
            "<b>Add only on evidence</b>, not on price alone: a revoke, a burn, a distribution improvement.",
            "<b>Never add to a token whose mint or freeze authority is live</b>, because the reason for the drop may be the permission itself.",
          ] },
        ],
      },
      {
        h2: "Automating the schedule",
        blocks: [
          { p: "A DCA schedule on Solana needs something to send the transactions: a bot, a limit-order service with recurring buys, or a manual habit. Each has a failure mode. A bot needs a funded wallet and a key it can sign with, which is a custody decision; a service holds your instruction off chain; a manual habit depends on you being at a screen." },
          { p: "Whichever you choose, check what it does at a bad moment. Does it retry a failed swap, and does it retry with a bigger priority fee? Does it buy when the pool is thin or when the token has migrated? Does it stop if the price falls below a floor? A schedule without those answers is a machine for buying at whatever price happens to exist." },
          { fine: "Paper-trade the schedule first. Mirror the same amounts in a simulated account and compare the result with a single buy at the start; on most memecoins the difference is smaller than the fees and the answer arrives without a loss." },
        ],
      },
      {
        h2: "What DCA cannot fix",
        blocks: [
          { p: "It cannot fix a bad asset. Averaging into a token with an open mint authority is a slower route to the same dilution. Averaging into a pool whose LP is one wallet is a plan that depends on a stranger's patience." },
          { p: "It cannot fix a bad size. If your total position is more than the pool can absorb, the exit is the problem and no entry schedule changes it. Check the sell-side depth before you plan the buy side." },
          { warn: "Averaging is most emotionally attractive exactly when it is least justified: after a sharp fall, before any of the reason for the fall has been read. Read first; then decide whether the schedule is still the plan." },
        ],
      },
    ],
    verify: {
      name: "Plan a DCA schedule on Solana",
      intro: "Four numbers and one habit, before the first buy.",
      steps: [
        ["Set the total and the count", "Decide the total you will commit and divide it into a number of buys. Compare the sum of fees and priority fees with the total; if it is over a couple of percent, use fewer buys."],
        ["Price the impact of each buy", "Run one buy's size through a price-impact view against the actual pool. If each buy moves the price noticeably, your schedule is paying impact repeatedly."],
        ["Write the floor and the stop", "Decide the conditions under which you stop adding: a live authority, an LP withdrawal, a price below a level you can justify, or a date."],
        ["Check the mechanism", "If a bot or service executes the schedule, confirm who holds the key, what it does on failure and how it sets priority fees. If you execute manually, put the dates somewhere you will see them."],
      ],
    },
    tools: [
      ["$10,000 paper arena", "Test a schedule without spending", "https://autocatsol.com/#arena"],
      ["176-tool terminal", "Price impact and pool depth per buy", "https://autocatsol.com/"],
      ["Price impact", "The cost a buy pays against the pool", "/glossary/price-impact.html"],
      ["Stop loss", "The exit rule that pairs with an entry schedule", "/glossary/stop-loss.html"],
    ],
    related: ["price-impact", "stop-loss", "slippage"],
    faq: [
      ["Is DCA better than buying once?", "It depends on the path, which nobody knows in advance. A single buy wins if the price rises from your entry and loses if it falls; DCA reduces the variance of your entry price and pays more in fees. For volatile memecoins the fee and impact cost can be a meaningful share of the position, so the schedule needs to be coarse."],
      ["Does DCA work for memecoins?", "Mechanically yes, practically it depends on the asset surviving. A schedule into a token that loses most of its value produces a better average cost on a worse position. DCA is a timing tool, not a selection tool, and on memecoins selection is where the outcome is decided."],
      ["How much does a DCA bot cost on Solana?", "Prices vary and change, so check the bot's own site. What does not change is the cost structure: a percentage per executed buy, plus the network fee and priority fee for each transaction, plus the pool fee. On small buys those fixed costs can exceed the strategy's benefit, which is why a bot is best used with fewer, larger buys."],
      ["Should I average down on a token that fell 70%?", "Only if you can name what changed and what did not. If the fall came from the team selling, a live authority or an LP withdrawal, averaging down increases exposure to the same cause. If the fall came from a market-wide move and every check on the token is unchanged, averaging is a decision you can defend — with a maximum written down first."],
    ],
  },

  /* ==================================================================
     52 · DEX aggregator
     ================================================================== */
  {
    slug: "dex-aggregator",
    term: "DEX Aggregator",
    short: "DEX aggregator",
    title: "DEX Aggregator: How a Router Beats One Pool, and When It Does Not",
    desc: "An aggregator splits an order across pools and routes to get a better fill. How Jupiter routing works, what the route hides, and how to compare it with a direct swap.",
    keywords: "dex aggregator, jupiter aggregator, solana swap router, best swap route solana, jupiter vs raydium, aggregator slippage",
    eyebrow: "Glossary 52 · Execution",
    h1: "DEX aggregator",
    lede: "An aggregator is a router that looks across many pools and splits your order to get a better average price than any single pool would give. On Solana that is mostly Jupiter, and it is genuinely better for large orders — with a route you should read before you sign it.",
    definition: "A DEX aggregator is a protocol that finds and executes a trade across multiple liquidity sources, splitting the order between pools to improve the average price and reduce price impact.",
    quick: {
      head: "If you only check one thing, read the route before the quote",
      lines: [
        "<b>Splitting reduces impact</b>: two pools of equal size can fill an order better than either alone.",
        "<b>Every hop is a fee</b>: more pools means more pool fees, plus the aggregator's own cut if it charges one.",
        "<b>A route can include a token you did not ask for</b>: an intermediate hop adds a conversion and its fee.",
        "<b>The quote expires</b>: a route built two blocks ago can be worse than the one you saw.",
      ],
    },
    sections: [
      {
        h2: "What a router does",
        blocks: [
          { p: "Given a pair and a size, a router asks every source it knows for a quote: each pool, each market maker, each order book. It then solves for the combination that gives the best average output, which often means sending part of the order to one pool and part to another." },
          { p: "On a single deep pool, splitting earns little. On a fragmented pair with several small pools, splitting earns a lot, because each pool's impact is computed against its own reserves and the aggregate can absorb far more size than any one of them." },
          { note: "The router's value is highest exactly where the pair is fragmented — which on Solana means new tokens with several small pools, the same tokens where a bad route costs the most." },
        ],
      },
      {
        h2: "The route is the product",
        blocks: [
          { table: { head: ["Route element", "What it does to your fill", "What to check"], rows: [
            ["Direct pool", "One fee, one impact calculation", "The pool's depth and owner"],
            ["Split across pools", "Lower impact, more fees", "Whether each pool is real liquidity"],
            ["Intermediate hop", "Adds a conversion through a third token", "Whether the middle token has depth"],
            ["Order-book fill", "Rests against a real counterparty", "Whether the book is deep enough"],
            ["Aggregator fee", "A cut on top of pool fees", "Whether the interface charges one"],
          ] } },
          { p: "An intermediate hop is the one that surprises people. Routing through a token with a thin market can produce a quote that looks better in the output number and worse in reality, because the middle leg's depth is what your order will actually move. Read the route as a sequence of pools, not as one number." },
        ],
      },
      {
        h2: "Why a quote and a fill differ",
        blocks: [
          { p: "A quote is computed against the state of the pools at one point in time. Between the quote and the transaction landing, the pools can move: someone else's trade changes the reserves, a sniper front-runs your buy, or the block you built against is skipped. On a busy pair a two-block delay can be a percent." },
          { p: "That is what slippage tolerance is for: it lets the transaction revert if the fill would be worse than your limit. Setting it very tight means more failed transactions and fees paid for nothing; setting it very wide means the route can fill at a price you would not have accepted." },
          { ul: [
            "<b>Compute units and priority fees</b> rise with route complexity: a five-hop split transaction costs more to land.",
            "<b>Atomicity</b>: a split swap either fills every leg or none, so a thin leg can fail the whole trade.",
            "<b>MEV exposure</b> grows with size and with the number of pools the route exposes.",
          ] },
        ],
      },
      {
        h2: "When to route directly instead",
        blocks: [
          { p: "If one pool is deep enough that your order is a small fraction of it, a direct swap is simpler and cheaper: fewer accounts, fewer fees, less to read. The aggregator's advantage appears when your size is large relative to each pool, or when the pair is spread across several pools." },
          { p: "Direct swaps are also easier to verify. You know which pool you traded against, who owns its LP, and what its fee is. A five-hop route through an unfamiliar token is a set of assumptions you have not checked, even when the number on screen is better." },
          { fine: "A practical rule: compare the direct pool's quote with the router's quote on the same size. If the difference is less than the extra fees and complexity, take the direct pool and keep the readability." },
        ],
      },
      {
        h2: "What an aggregator cannot do",
        blocks: [
          { p: "It cannot create depth. If every pool for a token is small, the router's best route is still small, and your exit remains the limit. Aggregation improves the fill at a moment; it does not improve the market." },
          { p: "It cannot see intent. A route that looks optimal can be routed through a pool whose LP is about to withdraw, and the aggregator has no way to know that. Nor can it protect you from a token whose transfer is blocked after you buy." },
          { warn: "Never sign a route you have not looked at, especially one containing a token you have never heard of. The middle hop is where an unfamiliar mint enters your transaction, and it is the part of the route people skip." },
        ],
      },
    ],
    verify: {
      name: "Compare a route with a direct swap",
      intro: "Four comparisons on the same size, before you sign.",
      steps: [
        ["Get the direct quote", "Quote the swap against the deepest single pool for the pair and note the output, the fee and the impact."],
        ["Get the routed quote", "Quote the same size through the aggregator. Open the route and list the pools and any intermediate token it uses."],
        ["Price the hops", "Add up the pool fees on each leg and any aggregator fee. A route with three hops pays three fees; check that the better price survives them."],
        ["Check the intermediate token", "If the route converts through a third token, check that token's depth. A thin middle leg is where a good-looking quote becomes a bad fill."],
      ],
    },
    tools: [
      ["176-tool terminal", "Depth and impact per pool before you route", "https://autocatsol.com/"],
      ["Slippage", "The tolerance that decides a revert", "/glossary/slippage.html"],
      ["Price impact", "What each leg of a route costs", "/glossary/price-impact.html"],
      ["Liquidity depth", "Whether a direct pool is enough", "/glossary/liquidity-depth.html"],
    ],
    related: ["slippage", "price-impact", "liquidity-depth"],
    faq: [
      ["Is Jupiter always better than swapping directly?", "No. Jupiter usually finds a better price on large or fragmented orders, and on a deep single pool the difference can be smaller than the extra complexity. A direct swap is easier to verify and pays one pool's fee instead of several. Compare the two quotes on your actual size."],
      ["Why did my aggregated swap fail?", "Usually one leg of a split route moved beyond the slippage limit, and a split swap is atomic, so the whole transaction reverted. Congestion and priority fees are the other common cause: a complex route needs more compute units, and a low priority fee can leave it out of the block."],
      ["Does an aggregator charge a fee?", "Some interfaces add a platform fee on top of the pool fees, and some routes include a fee to a referral or integrator. The quote usually shows it as a line item or in the difference between the mid price and the executed price. If you cannot see it, compare the routed output with the pools' raw output."],
      ["What is an intermediate token in a route?", "A third token the router converts through to get a better total price — for example swapping token A to SOL and SOL to token B instead of trading A/B directly. It adds a fee and a depth dependency on that middle market, which is why the route is worth reading."],
    ],
  },

  /* ==================================================================
     53 · Address lookup table
     ================================================================== */
  {
    slug: "address-lookup-table",
    term: "Address Lookup Table (ALT)",
    short: "Address lookup table",
    title: "Address Lookup Table: Why Some Solana Swaps Fail to Fit",
    desc: "An address lookup table lets a Solana transaction reference many accounts in fewer bytes. What it enables, why routes fail without one, and what to check when a swap will not fit.",
    keywords: "address lookup table, alt solana, versioned transaction solana, transaction too large solana, solana account limit, lookup table explainer",
    eyebrow: "Glossary 53 · Solana internals",
    h1: "Address lookup table",
    lede: "Solana transactions have a size limit, and every account a transaction touches normally costs 32 bytes to name. An address lookup table replaces those names with one-byte indexes, which is how a complicated route fits into a block at all. When a swap will not build, this is usually why.",
    definition: "An address lookup table is an on-chain account that stores a list of addresses so a versioned transaction can reference each one by a single-byte index instead of a full 32-byte public key.",
    quick: {
      head: "If you only check one thing, know that the table is a dependency",
      lines: [
        "<b>It shrinks transactions</b>, letting a route touch dozens of accounts without exceeding the size limit.",
        "<b>It is a shared on-chain account</b>, created and extended by a program, with its own authority.",
        "<b>Entries can be deactivated</b>, and a transaction that depends on a deactivated entry fails to build or land.",
        "<b>It holds no funds</b>: a table is a naming shortcut, not a wallet or a vault.",
      ],
    },
    sections: [
      {
        h2: "Why transactions need one",
        blocks: [
          { p: "A Solana transaction lists every account it will read or write. Each entry in the old format is a full public key, 32 bytes, plus metadata. A simple transfer touches two accounts; a routed swap with a couple of splits can touch thirty, and the transaction exceeds the 1232-byte packet limit before it is signed." },
          { p: "Versioned transactions solve this with an address lookup table: the transaction lists a few table addresses, and each account inside the table is referenced by a byte. The table itself lives on chain, so the transaction carries the intent rather than the directory." },
          { note: "This is also why a swap that works in one wallet fails in another: the wallet has to support versioned transactions and resolve the tables the route names. Older tooling builds the same route in the legacy format and simply runs out of space." },
        ],
      },
      {
        h2: "What a table is and who controls it",
        blocks: [
          { table: { head: ["Property", "What it means for you"], rows: [
            ["Owner program", "The lookup table program; the table is a normal account of that program"],
            ["Authority", "An address that can extend or deactivate the table, often a program or a service"],
            ["Entries", "The addresses, each with a slot at which it was added"],
            ["Deactivation", "A one-way state change; a deactivated table cannot be used by new transactions"],
            ["Cost", "Rent for the account, usually paid by whoever created it"],
          ] } },
          { p: "A table holds no value, so it is not a target for theft in the usual sense. Its risk is availability: if the authority deactivates it, or if the entries it points at change ownership, transactions that rely on it stop working. Wallets and routers handle that by rebuilding the route with a fresh table." },
        ],
      },
      {
        h2: "How it shows up in a failing transaction",
        blocks: [
          { p: "The error usually arrives before signing: the wallet says the transaction is too large, or the simulation fails with an account error. Sometimes the transaction builds and fails on chain because an account referenced through the table is not the account the program expected." },
          { ul: [
            "<b>\"Transaction too large\"</b>: the route touches more accounts than the format allows. Wallet support for versioned transactions is the fix.",
            "<b>Account not found or wrong owner</b>: a table entry points at an account that has been closed or replaced.",
            "<b>Simulation succeeds, execution fails</b>: the pool state moved between simulation and landing, which is a slippage problem dressed as an account problem.",
          ] },
          { fine: "If a route consistently fails in one wallet and works in another, the difference is almost always transaction format support, not the pool." },
        ],
      },
      {
        h2: "What this means for a trader",
        blocks: [
          { p: "Not much day to day, and a great deal when a trade will not go through. The practical implications are: use a wallet that supports versioned transactions, expect complex routes to need one, and do not read a build failure as a signal about the token." },
          { p: "It also explains a cost difference. A route that needs a lookup table needs an extra account in the transaction, and the table's own creation or extension is a cost someone paid. That cost is visible in priority fee advice from routers: complex routes recommend higher fees because they use more compute." },
          { warn: "Never add a lookup table from a link someone sent you. A malicious table can point a familiar address at a different account than the one you expect, and the transaction you sign will be the one the table describes." },
        ],
      },
      {
        h2: "What it is not",
        blocks: [
          { p: "It is not a cache of balances and it does not make a transaction cheaper in fees. It reduces the bytes an account reference costs, which lets a larger transaction exist at all; the compute cost of the instructions is unchanged." },
          { p: "It is also not a security feature. A table can list any address, including a lookalike of a pool you trust, so the table's authority is part of the trust you extend when you sign a transaction built with it." },
          { fine: "For most trades the table is invisible plumbing. The one time it matters is the moment you are choosing between a wallet that works and a wallet that does not." },
        ],
      },
    ],
    verify: {
      name: "Diagnose a swap that will not build",
      intro: "Four checks in the order they usually explain the failure.",
      steps: [
        ["Read the error text", "A size or transaction-too-large error is a format problem. An account error is a table or pool problem. A slippage error is neither."],
        ["Try a smaller route", "Quote the same swap with no split, or a smaller size. If it builds, the issue is the number of accounts, not the token."],
        ["Check the wallet's format support", "Confirm the wallet can build versioned transactions and can resolve lookup tables. A swap that fails only in one wallet is usually this."],
        ["Check the pool actually exists", "If the route names a pool that has been closed or migrated, the account error is real and the fix is a fresh quote, not a bigger fee."],
      ],
    },
    tools: [
      ["176-tool terminal", "Pool and token state before you retry a failed route", "https://autocatsol.com/"],
      ["DEX aggregator", "Why routes touch so many accounts", "/glossary/dex-aggregator.html"],
      ["Compute units", "The other limit a complex transaction hits", "/glossary/compute-units.html"],
      ["Slippage", "The failure that looks like an account error", "/glossary/slippage.html"],
    ],
    related: ["dex-aggregator", "compute-units", "slippage"],
    faq: [
      ["Why does my Solana swap say the transaction is too large?", "Because the route touches more accounts than the legacy transaction format can name in 1232 bytes. A wallet that supports versioned transactions and address lookup tables can build the same route with one-byte account references. If yours cannot, use a simpler route or a different wallet."],
      ["Is an address lookup table safe?", "The table itself holds no funds, so there is nothing to steal from it. The risk is that a table can point at accounts you did not expect, which is why you should never accept a table from an unsolicited link. Tables built by the router you already use are part of the transaction you are reading."],
      ["Do lookup tables reduce fees?", "No. They reduce the size of the transaction, which is a hard limit rather than a price. The compute units the instructions use, and the priority fee you pay for a slot, are unaffected by how the accounts are referenced."],
      ["What happens if a lookup table is deactivated?", "Transactions built against it fail to build or fail on chain, and the router has to rebuild the route with a new table. A deactivation is a normal maintenance action by the table's authority, not a loss of funds."],
    ],
  },

  /* ==================================================================
     54 · Token decimals
     ================================================================== */
  {
    slug: "token-decimals",
    term: "Token Decimals",
    short: "Token decimals",
    title: "Token Decimals: Reading Supply and Balances Without Being Fooled",
    desc: "Decimals set how a mint's raw integer becomes a human amount. Why 9 and 6 are common, how a copy token uses them, and how to read supply correctly in one step.",
    keywords: "token decimals, spl token decimals, solana token supply, what are decimals crypto, token amount raw units, memecoin supply explained",
    eyebrow: "Glossary 54 · Token mechanics",
    h1: "Token decimals",
    lede: "A token's balance is an integer on chain. Decimals say where the decimal point goes. Almost every confusing supply figure — a token with a quadrillion units, a copy with a suspiciously tidy balance — comes from reading the integer as if the decimals were the same across mints.",
    definition: "Token decimals are the exponent that converts a mint's raw integer balance into a display amount, so a balance of 1000000000 with six decimals is one thousand tokens.",
    quick: {
      head: "If you only check one thing, read decimals before you read supply",
      lines: [
        "<b>Decimals are a field on the mint</b>, set when it is created, and different mints can use different values.",
        "<b>Nine is the common Solana default</b>; six is common for stablecoins and many launched tokens.",
        "<b>Supply is raw divided by ten to the decimals</b>, and the raw number is what contracts use.",
        "<b>A copy token often copies the name and the logo, and gets the decimals or the supply wrong.</b>",
      ],
    },
    sections: [
      {
        h2: "What the field does",
        blocks: [
          { p: "The token program stores balances as unsigned integers. A mint with six decimals treats 1,000,000 raw units as one token; a mint with nine treats 1,000,000,000 raw units as one. The decimals field is part of the mint account and is fixed at creation." },
          { p: "Wallets and explorers apply it automatically, which is why balances usually look right. The problem appears when you compare two sources: one prints raw units, another prints display amounts, and the same holding appears to differ by a factor of a million." },
          { note: "When a supply number looks absurd — quadrillions of a token with a $50k pool — the first thing to check is whether you are reading raw units. The second is whether the mint's decimals were set unusually high to make the raw number look large." },
        ],
      },
      {
        h2: "Why 9 and 6 dominate",
        blocks: [
          { p: "Nine decimals is the convention for tokens on Solana because SOL itself uses nine lamports per SOL, and the earliest tooling followed it. Six is common for tokens modelled on stablecoins, where the unit is meant to subdivide finely without exposing long integers." },
          { p: "The choice has no economic meaning on its own: supply times price is the market value regardless of how many units exist. What it changes is how the numbers read, and therefore how easy it is to mislead someone with a supply figure that looks small or large." },
          { table: { head: ["Decimals", "1,000,000 raw units is", "Common on"], rows: [
            ["0", "1,000,000 tokens", "Rare; whole-unit tokens"],
            ["6", "1 token", "Stablecoin-style mints, many launches"],
            ["9", "0.001 tokens", "Default Solana convention"],
            ["High (e.g. 18)", "0.000000000001 tokens", "Copied EVM conventions"],
          ] } },
        ],
      },
      {
        h2: "How a copy token uses decimals",
        blocks: [
          { p: "A fake token rarely bothers to match the real mint's decimals or supply. It picks a name, a symbol and a logo, and mints a supply that makes its market cap look plausible at whatever price it opens. A trader who checks only the ticker sees a familiar name; a trader who checks the mint sees a different program, a different decimals value and a different supply." },
          { p: "That is why the mint address is the identity of a token and the ticker is a label. Decimals are one of the cheapest ways to tell the two apart, because they are read in the same account as the address you already have." },
          { ul: [
            "<b>Compare the mint address</b> with the one on the project's own site or a verified list.",
            "<b>Compare the decimals and supply</b> with the values the market quotes for that token.",
            "<b>Compare the metadata update authority</b>: a copy often keeps a live authority so the logo can be changed to match a rebrand.",
          ] },
        ],
      },
      {
        h2: "Reading supply correctly",
        blocks: [
          { ol: [
            "<b>Open the mint</b> and read the supply field, which is in raw units.",
            "<b>Read decimals in the same account.</b> Divide the supply by ten to the power of decimals to get the display supply.",
            "<b>Multiply by the price per token</b>, not the price per raw unit, to get market cap. Getting this wrong produces a headline number that is off by orders of magnitude.",
            "<b>Compare with the pool</b>: the pool's reserves should be a plausible fraction of the display supply, not of the raw number.",
          ] },
          { fine: "If a dashboard shows a market cap that disagrees with your own calculation by a factor of a thousand, check decimals before concluding the dashboard is wrong. One of you is reading raw units." },
        ],
      },
      {
        h2: "What decimals cannot tell you",
        blocks: [
          { p: "They say nothing about how supply is distributed, whether the mint authority is open, or whether the token can be frozen. A perfectly ordinary decimals value is compatible with every scam in this glossary." },
          { p: "They also cannot be changed after creation, which is a small mercy: a token that could rescale its own decimals could change every displayed balance at once. The field being fixed is one of the few things about a mint that is guaranteed." },
          { warn: "Do not compare two tokens' supplies as if the number itself meant anything. Compare market value, holder distribution and pool depth; the unit count is a printing decision." },
        ],
      },
    ],
    verify: {
      name: "Read a token's supply without a mistake",
      intro: "Four steps that take a minute and prevent an order-of-magnitude error.",
      steps: [
        ["Open the mint account", "From the token's address on an explorer, open the mint and find the supply and decimals fields. Both are in the same account."],
        ["Divide by ten to the decimals", "A supply of 1,000,000,000,000 with six decimals is one million tokens; with nine decimals it is one thousand. Write the display number down."],
        ["Multiply by the price per token", "Use the token price, not the raw-unit price. Compare the result with the market cap shown on a chart; they should agree."],
        ["Compare with the pool", "Check that the pool's reserves are a sensible fraction of the display supply. A pool holding a thousandth of the raw supply is a warning about which number you are reading."],
      ],
    },
    tools: [
      ["176-tool terminal", "Supply, holders and pool in display units", "https://autocatsol.com/"],
      ["Market cap vs FDV", "The other number that is easy to misread", "/glossary/market-cap-vs-fdv.html"],
      ["Token burn", "What happens to supply when it is destroyed", "/glossary/token-burn.html"],
      ["Mint authority", "Who can change supply, if anyone", "/glossary/mint-authority.html"],
    ],
    related: ["market-cap-vs-fdv", "token-burn", "mint-authority"],
    faq: [
      ["Why does my wallet show a different balance than the explorer?", "One of them is showing raw units or applying a different decimals value, usually because the explorer is displaying the mint's raw supply somewhere nearby. Open the mint account and check decimals, then divide the raw balance yourself."],
      ["Can a token change its decimals?", "No. Decimals are fixed when the mint is created on the standard token program. That is why a copy token cannot become the real one by rescaling: its mint address, its decimals and its supply are all different from the start."],
      ["Does a high supply mean the token is a scam?", "No. Supply is a printing decision, and market value is supply times price. A token with a trillion units and a tiny price can have the same market value as one with a million units at a high price. What matters is distribution, authorities and pool depth."],
      ["What decimals do most Solana memecoins use?", "Six is common for launchpad tokens and nine is the chain's default convention. The value itself does not affect your trade; it only affects how the numbers are displayed, and therefore how easy it is to misread a supply figure."],
    ],
  },

  /* ==================================================================
     55 · Token burn
     ================================================================== */
  {
    slug: "token-burn",
    term: "Token Burn",
    short: "Token burn",
    title: "Token Burn: What Burning Supply Does and Does Not Prove",
    desc: "Burning destroys tokens, reducing supply permanently. What the burn instruction does on Solana, how burned LP differs from a burn of the token, and what a burn proves.",
    keywords: "token burn, burn token solana, what is a token burn, burned lp, supply burn meaning, solana burn address",
    eyebrow: "Glossary 55 · Token mechanics",
    h1: "Token burn",
    lede: "Burning is the only way to reduce a token's supply on purpose. It is verifiable, permanent and often announced as proof of commitment. It is also the most misunderstood line in a token's marketing, because burning supply does not create demand and burning LP is a different act entirely.",
    definition: "A token burn is the permanent destruction of tokens by sending them to an address nobody can sign for or by calling the token program's burn instruction, which reduces the mint's total supply.",
    quick: {
      head: "If you only check one thing, check which supply was burned",
      lines: [
        "<b>A burn is verifiable</b>: the mint's supply falls, and the transaction that did it is public.",
        "<b>Burning tokens is not burning liquidity</b>. One reduces supply; the other removes the LP's claim on the pool.",
        "<b>Burning cannot raise demand</b>. It raises price only if the remaining demand is unchanged and the float actually shrank.",
        "<b>A burn from a team wallet is a real cost to the team</b> — unless the team minted the supply itself, in which case the burn costs nothing.",
      ],
    },
    sections: [
      {
        h2: "Two ways tokens disappear",
        blocks: [
          { p: "The token program has a Burn instruction: the owner of a token account destroys a number of units from that account and the mint's supply decreases. This is the direct route and it requires the account's authority." },
          { p: "The other route is a transfer to an address whose private key does not exist or is unknown — a burn address. The tokens remain in a token account, but they can never move, so the circulating float falls while the mint's supply does not. Both are called burning and they differ in the one number people watch." },
          { note: "A burn address is not magic. Someone could hold the key to an address that looks like a burn address, which is why the conventional burn addresses are chosen so that no key exists. A team sending tokens to a vanity address it generated is not burning anything." },
        ],
      },
      {
        h2: "What a burn does to price",
        blocks: [
          { p: "Burning reduces supply. Price is set at the margin by buyers and sellers, so a burn only moves it if the remaining holders value the token more or if the reduction changes the float that can be sold. A burn of tokens the team had locked up but never intended to sell changes almost nothing except the supply figure." },
          { p: "The common sequence is: mint a large supply, sell a portion, burn the rest of the treasury, announce a smaller supply, and let holders infer scarcity. The team's cost is the difference between what it minted and what it sold, which for a launchpad deployer is zero." },
        ],
      },
      {
        h2: "Burning liquidity is a different act",
        blocks: [
          { table: { head: ["Burn type", "What disappears", "What it proves"], rows: [
            ["Token burn", "Supply in a wallet", "The team gave up those units"],
            ["LP burn", "The claim on the pool's reserves", "The pool cannot be withdrawn by the provider"],
            ["LP lock", "Nothing — the claim is time-locked", "The provider cannot withdraw until a date"],
            ["Pool creation burn", "A first deposit, often tiny", "Not much; the pool's depth is what matters"],
          ] } },
          { p: "Burning the LP is the meaningful version for a trader, because it removes the withdrawal risk that makes a pool unsafe. But it has a limit: if the pool mints new LP tokens when someone adds liquidity, a later deposit dilutes the burn, and if the pool program itself can be upgraded, the burn's protection is only as strong as the program." },
        ],
      },
      {
        h2: "How to verify a burn claim",
        blocks: [
          { ol: [
            "<b>Find the burn transaction</b>. The project's announcement usually links it; if it does not, treat the claim as unverified.",
            "<b>Read the mint's supply before and after</b>. A real burn lowers supply; a transfer to a burn address does not, and the announcement should say which it did.",
            "<b>Check the sender</b>. A burn from the deployer's own wallet is a real cost. A burn from a wallet minted seconds earlier is a display.",
            "<b>Check the burn address</b>. For the transfer version, confirm the address has no known key and appears on the project's own documentation rather than a screenshot.",
          ] },
        ],
      },
      {
        h2: "What a burn cannot do",
        blocks: [
          { p: "It cannot undo a distribution problem. If a few wallets hold most of the remaining float, burning the treasury makes their share larger, not smaller. A 20% burn on a token where three wallets hold 60% produces a token where three wallets hold 75%." },
          { p: "It cannot create an exit. Supply and liquidity are separate: the pool's depth decides what your sell costs, and a burn does not add a single token of liquidity." },
          { warn: "A burn announcement is marketing until you read the transaction. The verifiable part is one number on the mint; everything else in the post is a story about intent." },
        ],
      },
    ],
    verify: {
      name: "Check a burn announcement",
      intro: "Four reads on the transaction and the mint, about two minutes.",
      steps: [
        ["Open the mint's supply history", "Compare supply before and after the announced burn. A decrease is a real burn; an unchanged supply means a transfer to an address."],
        ["Open the burn transaction", "Read the sender and the amount. Note whether the sender is the deployer, the treasury or a wallet created for the announcement."],
        ["Confirm the destination", "For a transfer burn, check the address against the project's documentation and confirm it has no owner. For a burn instruction, the supply decrease is the proof."],
        ["Re-read the distribution", "Check the top holders with the pool excluded after the burn. If concentration rose, the burn shifted power rather than spreading it."],
      ],
    },
    tools: [
      ["176-tool terminal", "Supply, holders and LP state in one read", "https://autocatsol.com/"],
      ["LP burn", "The burn that actually protects a pool", "/glossary/lp-burn.html"],
      ["Token decimals", "Reading supply in display units", "/glossary/token-decimals.html"],
      ["Holder concentration", "What a burn can make worse", "/glossary/holder-concentration.html"],
    ],
    related: ["lp-burn", "token-decimals", "holder-concentration"],
    faq: [
      ["Does burning tokens increase the price?", "Only if demand stays the same and the float that could be sold actually shrinks. Burning tokens nobody was going to sell changes the supply figure and not the market. On most memecoins the announcement moves the price more than the burn does, and the move usually fades."],
      ["What is the difference between burning and locking liquidity?", "Burning sends the LP tokens to an address nobody can sign for, so the liquidity can never be withdrawn. Locking keeps them in a program that releases them on a date, so the withdrawal is delayed rather than removed. A burn is stronger, and both can be diluted if the pool mints new LP on later deposits."],
      ["Can a team burn tokens it never owned?", "A team that minted the supply owns it by definition, so burning its own unsold allocation costs it only the potential sale. That can still be a real commitment for a project with a treasury, and it is close to free for a deployer who minted on a launchpad and sold the float."],
      ["How do I know a burn address is really unspendable?", "Use the addresses published by the project or by established tools, and check that the address was not generated by the team with a known key. A burn address that looks random but was created by the deployer's own key generation is a holding address with better marketing."],
    ],
  },
];

module.exports = { TERMS5 };
