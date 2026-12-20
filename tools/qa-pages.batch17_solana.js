#!/usr/bin/env node
/* =====================================================================
   Batch 17a (2026-12-20): ten more Solana answers — the DeFi, NFT, oracle
   and wallet-tooling edges people meet after the basics: Raydium CLMM
   ranges, Orca Whirlpool tick arrays, Kamino vaults, MarginFi health,
   Jito and Marinade unstake timing, Pyth staleness, Metaplex Core
   freezes, Tensor bid pools and Magic Eden listings. Together with the
   other three batch-17 files this is the fifty pages from 250 to 300.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-raydium-clmm-position-out-of-range",
    group: "solana",
    date: "2026-12-20",
    tag: "Raydium · CLMM",
    question: "What does “position is out of range” mean on a Raydium CLMM pool?",
    shortQ: "A concentrated-liquidity position earns fees only while the pool price stays between its two ticks",
    title: "Raydium CLMM Position Out of Range: What It Means | AutoCat",
    desc: "A Raydium CLMM position goes out of range when the pool price leaves the tick interval you chose, so it stops earning fees and holds only one token.",
    keywords: "raydium clmm out of range, position out of range raydium, concentrated liquidity tick range, raydium clmm fees, clmm position one token, raydium concentrated liquidity impermanent loss, tick lower upper raydium",
    lede: "A concentrated-liquidity position is a bet on a price range. Unlike a classic AMM position that spreads your tokens from zero to infinity, a Raydium CLMM position is active only between the tick boundaries you pick. When the pool price moves past either boundary the position is out of range: it earns no fees, and every bit of its value is sitting in a single token.",
    short: [
      { b: "The range is two ticks.", t: "A CLMM position is defined by a lower and an upper tick; the pool price in tick space has to stay between them for the position to trade." },
      { b: "Out of range means one token.", t: "Above the upper tick the position is 100% quote (for example USDC); below the lower tick it is 100% base token; neither side earns fees while it sits there." },
      { b: "It is not a loss until you swap back.", t: "Out of range only means the position stopped doing its job. Comparing its value with simply holding the two tokens shows how much impermanent loss the move cost." }
    ],
    blocks: [
      {
        h: "How a tick range turns into a position",
        p: [
          "Raydium CLMM (and every Uniswap v3-style pool) does not price in dollars but in ticks: one tick is a 1.0001× step in price. A 0.25% fee pool only allows ticks at a spacing of 60, so the price levels a position can use are 0, 60, 120 and so on. A position deposited between tick 180,000 and tick 190,000 is a narrow bucket of liquidity compared with a full-range position, and its share of every swap that crosses it is much larger.",
          "Inside the range the position holds a mix of both tokens. The exact split depends on where the current price sits between the two ticks: near the lower bound it is almost all base token, near the upper bound almost all quote. The pool's <code>sqrtPriceX64</code> moves with each swap, and once it leaves the range the position's liquidity is no longer touched by trades."
        ],
        code: {
          lines: [
            "// price from a tick (tick is a signed integer)",
            "const price = Math.pow(1.0001, tick);",
            "const humanPrice = price * Math.pow(10, decimalsA - decimalsB);",
            "",
            "// Raydium SDK: a 0.25% pool has tick spacing 60",
            "// tickLower and tickUpper must be multiples of the spacing",
            "const tickLower = Math.floor(currentTick / 60) * 60 - 60 * 10;",
            "const tickUpper = Math.floor(currentTick / 60) * 60 + 60 * 10;",
            "",
            "// the position page shows: in range / out of range",
            "const inRange = currentTick >= tickLower && currentTick < tickUpper;"
          ]
        }
      },
      {
        h: "What the position is worth out of range",
        table: {
          head: ["Where the price is", "What the position holds", "Fees", "What you can do"],
          rows: [
            ["Below tickLower", "100% base token", "None until price returns", "Withdraw, or wait and collect no fees"],
            ["Between the ticks", "Both tokens, ratio follows price", "Earned on every crossing swap", "Harvest fees or rebalance"],
            ["Above tickUpper", "100% quote token", "None until price returns", "Withdraw and either hold the quote or re-enter a higher range"],
            ["Price returns into range", "Both tokens again", "Resumes automatically", "Nothing — the position reactivates by itself"]
          ]
        },
        p: [
          "The table is why a position above its range feels like being sold: the base token was gradually swapped for quote on the way up, exactly as the ticks dictated. If the price keeps rising you hold the quote and miss the top; if it falls back into the range the position buys the base back at a higher price than it sold. That round trip is the concentrated-liquidity version of impermanent loss."
        ]
      },
      {
        h: "Rebalancing without guessing",
        p: [
          "Rebalancing means withdrawing the position, swapping part of the single token back to the pair and depositing a new range around the current tick. It realises the impermanent loss and costs swap fees, pool fees and two Solana transaction fees, so a narrow range that goes out of range often is expensive. Wider ranges earn less per trade but go out of range rarely; the right width is a trade-off between fee share and how often you are willing to rebalance.",
          "Before moving a position, check the swap impact on the pool you are about to re-enter. A narrow range in a thin pool can be moved by a single large order, which pushes the price out of your range in the same block you entered it. A slippage estimate from pool depth tells you how much room the position really has."
        ],
        ul: [
          "<b>Check the spacing.</b> A tick that is not a multiple of the pool's tick spacing is rejected by the program; the Raydium interface rounds it for you, a script must do it itself.",
          "<b>Watch the pool fee tier.</b> A 0.25% pool and a 1% pool of the same pair have different tick spacings and very different fee income.",
          "<b>Account for both token accounts.</b> Opening a position touches the position NFT and the pool vaults; keep a little SOL for rent and transaction fees.",
          "<b>Compare against holding.</b> If you would not hold the 100% quote or 100% base the range turns into, the position is too narrow for you."
        ],
        warn: "A position that is out of range has not been liquidated and its tokens are still yours. Do not sign a “recovery” transaction from a stranger who offers to fix an out-of-range position — withdrawing is a normal action inside Raydium's own interface."
      }
    ],
    faq: [
      { q: "Does an out-of-range Raydium CLMM position still earn fees?", a: "No. Fees are paid only to liquidity that the swap actually crosses. When the pool price is above the upper tick or below the lower tick, the position's liquidity is not in the active range and earns nothing until the price comes back." },
      { q: "Why does my CLMM position hold only one token?", a: "That is the definition of being out of range. Above the upper tick all the base token has been swapped for quote; below the lower tick all the quote has been swapped for base. The position becomes active with both tokens again when the price re-enters the range." },
      { q: "Can I change the range of an existing Raydium CLMM position?", a: "Not in place. You withdraw the position, which returns the tokens and any uncollected fees, then create a new position with new ticks. The Raydium interface has a rebalance button that bundles the withdraw, swap and deposit into one flow." },
      { q: "What is impermanent loss for a concentrated position?", a: "It is the difference between the value of the position and the value of simply holding the tokens you deposited. A narrow range amplifies both fee income and impermanent loss, because the position buys and sells more aggressively as the price moves across its ticks." },
      { q: "Is a full-range position the same as an old Raydium AMM position?", a: "Economically close. A full-range CLMM position covers the whole price curve like a constant-product pool, earns a share of every swap, and never goes out of range, but it needs a much larger deposit to earn the same dollars as a narrow active range." }
    ],
    links: [
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity, defined", d: "Why a CLMM position is a tick range instead of a share of the whole curve, and how the range changes fee share." },
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss, defined", d: "The difference between the position's value and holding the tokens, and why a narrow range magnifies it." },
      { h: "/glossary/raydium-cpmm.html", t: "Raydium CPMM, defined", d: "The classic constant-product pool on Raydium — the full-range alternative to a CLMM position." },
      { h: "/dev/slippage-calculator.html", t: "Slippage & price impact calculator", d: "Estimate how far a swap moves a pool before you deposit into a narrow range around the current price." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-orca-whirlpool-tick-array-error",
    group: "solana",
    date: "2026-12-20",
    tag: "Orca · Whirlpool",
    question: "Why does Orca Whirlpool return “TickArrayNotFound” or a tick-array error?",
    shortQ: "Whirlpool stores prices in fixed tick arrays of 88 ticks, and the array for each price level a swap crosses has to be initialized and passed in",
    title: "Orca Whirlpool TickArrayNotFound: Cause and Fix | AutoCat",
    desc: "Orca Whirlpool swaps load the 88-tick arrays they cross. TickArrayNotFound or TickArraySequenceInvalid means an array is missing, uninitialized or in the wrong order.",
    keywords: "orca whirlpool tick array not found, tickarraynotfound orca, whirlpool tick array sequence invalid, orca clmm tick array, whirlpool swap error, orca tick array initialized, solana tick array pda",
    lede: "An Orca Whirlpool is a concentrated-liquidity pool, and its prices live in tick arrays: fixed blocks of 88 ticks each. A swap does not read one global price — it walks the arrays that sit between the current price and the price its input can reach. If any of those arrays is missing, not initialized, or given in the wrong order, the program stops with a tick-array error.",
    short: [
      { b: "Tick arrays are 88 ticks each.", t: "Whirlpool's tick spacing (for example 64 for the 0.30% pool) divides those 88-tick arrays into the price levels a swap can touch." },
      { b: "Missing array means not initialized.", t: "<code>TickArrayNotFound</code> means the array for a price level the swap would cross has no account yet — nobody has traded or opened a position in that price band." },
      { b: "Sequence errors come from the order.", t: "<code>TickArraySequenceInvalid</code> or <code>TickArrayIndexOutOfBounds</code> means the arrays you passed do not chain from the current tick in the right direction." }
    ],
    blocks: [
      {
        h: "How a Whirlpool swap walks tick arrays",
        p: [
          "Every Whirlpool has a <code>tickCurrentIndex</code>. A swap's quote splits the route into segments, each one inside one tick array; the program loads the array for the current price and moves to the next one only when the swap crosses the array boundary. Because Solana transactions must list every account they touch, the client has to pass up to three tick arrays (the limit in the program's account list) in the order the swap will walk them.",
          "Each tick array address is a PDA derived from the Whirlpool address and the array's start tick index. An array exists only after someone initializes it — a trade or a position that reaches that price band does it. A fresh pool can have the current array initialized and nothing further out, which is exactly when a large swap hits <code>TickArrayNotFound</code>."
        ],
        code: {
          lines: [
            "// @orca-so/whirlpools-sdk: ask the SDK for a quote,",
            "// which returns the tick arrays the swap needs, in order",
            "const quote = await swapQuoteByInputToken(",
            "  whirlpool,                // fetched with fetchWhirlpool(connection, poolAddress)",
            "  mintA,                    // the input mint, token A or B",
            "  new BN(amountIn),         // raw amount, not uiAmount",
            "  Percentage.fromFraction(1, 100), // 1% slippage",
            "  programId,",
            "  fetcher",
            ");",
            "",
            "// build the transaction with exactly those arrays",
            "// (tickArray0, tickArray1, tickArray2 are in quote.tickArrayXXX)",
            "const tx = await swapQuoteToSwapTx(whirlpoolsClient, quote, {",
            "  slippageTolerance: Percentage.fromFraction(1, 100),",
            "  authority,",
            "  // the SDK fetches and initializes missing arrays automatically",
            "  // if you enable the init option; a raw instruction does not",
            "});"
          ]
        }
      },
      {
        h: "The tick-array errors and what each one means",
        table: {
          head: ["Error name", "Usual cause", "Fix"],
          rows: [
            ["TickArrayNotFound", "The array the swap would cross was never initialized", "Initialize the array (the SDK can do it in the same transaction) or use a smaller swap that stays inside initialized arrays"],
            ["TickArraySequenceInvalid", "Arrays passed out of order or from another Whirlpool", "Let the quote function return the array addresses and pass them in its order; never reuse an array from a different pool"],
            ["TickArrayIndexOutOfBounds", "The start index does not match the Whirlpool's tick spacing or is not a multiple of 88 × spacing", "Derive the array with the SDK's PDA helper instead of building the seed string by hand"],
            ["AccountNotInitialized / 3012", "The array account is passed but its data is empty", "Initialize it first; an empty account has no ticks to read"],
            ["Insufficient liquidity or amount out too low", "The tick array is fine but the price impact exceeds your slippage", "Raise the slippage allowance or reduce the swap size"]
          ]
        },
        note: "The exact numeric codes differ between Whirlpool program versions; read the error name from the program log (<code>Error Code: TickArrayNotFound. Error Number: …</code>) instead of relying on a number from an old post."
      },
      {
        h: "Why a large swap fails when small ones work",
        p: [
          "A small swap stays inside the array that contains the current tick, so it only needs one account and that one is already initialized. A large swap can reach past 88 ticks into an array that no position has ever touched. The program cannot initialize an account in the middle of a swap — it has to exist before the instruction runs — so the error is not about your balance or slippage but about the missing price level.",
          "The Orca SDK's swap instructions accept a flag that adds an initialize-tick-array instruction ahead of the swap for each missing array. A hand-built transaction that copies an old swap template does not have that instruction, which is the usual reason a script fails where the website succeeds. If you are calling the program directly, add the init instructions for every array the quote names that does not exist yet, in the same transaction and before the swap."
        ],
        ul: [
          "<b>Fetch a fresh quote.</b> Prices and ticks move every slot; arrays returned for an old quote may no longer chain to the current tick.",
          "<b>Use the Whirlpool's tick spacing.</b> A 2% pool, a 0.30% pool and a 0.01% pool have different spacing, so the same tick index maps to different array boundaries.",
          "<b>Keep the array order.</b> The first array is the one holding the current tick, the second is the next array the price will reach, and the third is one beyond that.",
          "<b>Do not lower slippage to dodge the error.</b> A smaller quote simply reaches fewer arrays; it does not fix a wrong address or a missing initialization."
        ]
      }
    ],
    faq: [
      { q: "What is a Whirlpool tick array?", a: "It is an account that stores 88 consecutive ticks of liquidity data for one Whirlpool. A swap reads the arrays its price range crosses; the program's instruction account list allows up to three of them, so an extreme price move needs the next arrays to be initialized in advance." },
      { q: "Why does the Orca app work but my script gets TickArrayNotFound?", a: "The app and the official SDK check which arrays the quote touches and add initialize-tick-array instructions for any that do not exist yet. A script that builds the swap instruction by hand without those init instructions fails as soon as the swap reaches an uninitialized array." },
      { q: "How do I fix TickArraySequenceInvalid?", a: "Pass the tick arrays in the exact order the quote returned: the array containing the current tick first, then the next array in the swap's direction. A common mistake is to compute addresses yourself with the wrong seed encoding or to pass arrays fetched for another Whirlpool." },
      { q: "Does initializing a tick array cost anything?", a: "It opens a small rent-exempt account, so the transaction needs a little extra SOL, and the account stays allocated. The SDK's auto-init option includes the rent in the transaction; once initialized, later swaps reuse the array at no additional rent." },
      { q: "Can a swap cross more than three tick arrays?", a: "No single Whirlpool swap instruction accepts at most three tick arrays. A swap large enough to cross more than that has to be split into several swaps, or it will not fit the program's account list." }
    ],
    links: [
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool, defined", d: "The concentrated-liquidity pool that stores its prices in tick arrays, and how its tick spacing differs by fee tier." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity, defined", d: "Why prices live in discrete ticks and ranges instead of a single constant-product curve." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "How the minimum output you set decides how far a swap may cross before it reverts." },
      { h: "/dev/slippage-calculator.html", t: "Slippage & price impact calculator", d: "Estimate the price impact of a trade on a concentrated pool from its depth before you size it." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-kamino-vault-withdraw-paused",
    group: "solana",
    date: "2026-12-20",
    tag: "Kamino · lending",
    question: "Why is my Kamino vault withdrawal paused or delayed?",
    shortQ: "A Kamino vault can stop accepting withdrawals when its liquidity is lent out, during a cooldown, or while the vault is paused for an upgrade",
    title: "Kamino Vault Withdrawal Paused or Delayed: Causes | AutoCat",
    desc: "Kamino vault withdrawals can stall when a reserve is fully utilized, a vault cooldown is running, or the vault is paused. Here is how to tell which one you hit.",
    keywords: "kamino vault withdraw paused, kamino withdrawal delayed, kamino lent liquidity withdraw, kamino cooldown withdraw, kamino reserve utilization, kamino vault paused, solana lending withdraw stuck",
    lede: "Kamino is a lending and vault protocol: deposits go into reserves that borrowers draw from, and the vault holds a claim on those reserves. A withdrawal is therefore paid from whatever liquidity is idle at that moment. When borrowers have taken almost all of it, or when a vault's own cooldown or pause is active, the withdraw either waits or refuses until the condition clears.",
    short: [
      { b: "Lent-out liquidity cannot be withdrawn at once.", t: "If a reserve's utilization is near 100%, there is almost no idle token to pay withdrawals; you have to wait for borrowers to repay or repay part of the debt yourself." },
      { b: "Some vaults have a cooldown.", t: "A vault with a withdrawal cooldown makes you queue a request, waits the cooldown period, then lets you claim; the button shows pending during the wait." },
      { b: "A pause is an admin action.", t: "A vault or reserve can be paused for maintenance or a migration. Deposits and withdrawals stop until the pause is lifted; nothing is lost, it is just not processed." }
    ],
    blocks: [
      {
        h: "Reading the supply view before you withdraw",
        p: [
          "Every Kamino reserve exposes how much liquidity is available and how much is borrowed. Utilization is borrowed ÷ (borrowed + available). At 80% there is room for most withdrawals; at 99% a withdrawal larger than the idle liquidity simply has nothing to take. The on-chain account fields and Kamino's app both show these numbers, and the transaction fails with an insufficient-liquidity error instead of queuing.",
          "The fix is to withdraw what is idle, wait for repayment, or — if you are in a hurry and know what you are doing — borrow the missing amount, withdraw, and close the borrow in the same flow. That last path costs interest and fees and can itself fail if the borrow cap is reached."
        ],
        table: {
          head: ["Symptom", "What it is", "What clears it"],
          rows: [
            ["“Insufficient liquidity” on withdraw", "Reserve is almost fully utilized", "Borrowers repay, or withdraw only the available part"],
            ["Withdraw button shows a cooldown timer", "Vault has a withdrawal cooldown", "Wait the cooldown, then claim the queued amount"],
            ["Vault shows paused / deposits disabled", "Admin pause for upgrade or migration", "Wait for the pause to be lifted; check the vault's page"],
            ["Transaction simulates but fails on chain", "State changed between simulate and send", "Refresh the quote and retry with a fresh blockhash"],
            ["Claim says nothing to claim", "Cooldown request was not created or was already claimed", "Check the transaction history for the request"]
          ]
        }
      },
      {
        h: "Cooldown vaults and how to claim",
        p: [
          "A cooldown changes the withdraw into two steps. First you request a withdrawal; the vault records your shares and the time. During the cooldown the shares still sit in the vault and the vault's value can move with interest. After the cooldown ends you claim, which burns the shares and transfers the underlying. If you sell your vault shares during the cooldown, the queued request belongs to the shares you no longer hold.",
          "The claim itself is a normal Solana transaction. If it fails, the usual causes are an expired blockhash in a stale UI tab, a wallet that switched accounts, or a token account for the underlying that has not been created yet. Refresh the vault page, reconnect the wallet and try the claim again before assuming the vault is paused."
        ],
        code: {
          lines: [
            "// a reserve's liquidity, read from the Klend program",
            "// reserve.liquidity.availableAmount / totalSupply",
            "const available = reserve.liquidity.availableAmount;",
            "const borrowed = reserve.liquidity.borrowedAmountSf; // scaled fraction",
            "const utilization = Number(borrowed) / (Number(available) + Number(borrowed));",
            "",
            "// the withdraw instruction will fail if amount > available",
            "// (minus protocol fees and any flash-loan reserve)",
            "const canWithdrawNow = amountRaw <= available;"
          ]
        },
        note: "Interest accrues while you wait, so a delayed withdrawal is not frozen value — the claim is for the share balance at claim time, which may be slightly more or less than the preview showed."
      },
      {
        h: "What a pause is and is not",
        p: [
          "Lending protocols keep an admin escape hatch: a reserve or a vault can be paused to stop deposits and withdrawals while an oracle is broken, a market is being migrated, or a bug is patched. A pause is visible in the app as a banner and in the account state as a paused flag. Unlike a rug, the funds stay in the vault accounts; the pause changes who can move them and when, not where they are.",
          "If the pause lasts longer than expected, read the protocol's status page or governance forum rather than sending more transactions. Sending a withdrawal repeatedly while paused just burns fees. If you had borrowed against the vault position, remember that the loan keeps accruing interest during the pause — repay or add collateral so a liquidation does not arrive before the pause lifts."
        ],
        ul: [
          "<b>Check which vault you are in.</b> Kamino has lending reserves and curated vaults; a paused reserve does not pause a vault that does not use it.",
          "<b>Do not revoke the share token.</b> Closing the associated token account for the vault share while a cooldown claim is pending can strand the claim.",
          "<b>Keep SOL for fees and rent.</b> A claim needs a transaction fee and may need to create the underlying token account.",
          "<b>Watch the oracle.</b> A paused reserve is often waiting on a stale price feed; a fresh publish usually precedes the unpause."
        ]
      }
    ],
    faq: [
      { q: "Why can't I withdraw from a Kamino reserve right now?", a: "Most often the reserve is almost fully utilized: almost all of its token is borrowed, so there is no idle liquidity to hand out. The withdraw fails or is limited to the available amount until borrowers repay or new deposits arrive." },
      { q: "What is a Kamino withdrawal cooldown?", a: "Some vaults require a two-step exit: request a withdrawal, wait a cooldown period set by the vault, then claim. The shares stay in the vault and keep earning during the cooldown; the claim burns them and sends the underlying token." },
      { q: "Is my money lost if a Kamino vault is paused?", a: "No. A pause stops deposits and withdrawals while the admin resolves an oracle, migration or bug issue; the funds remain in the vault accounts. Check the protocol's status and governance announcements for when the pause is lifted." },
      { q: "Can I withdraw if availability is lower than my deposit?", a: "You can withdraw only up to the idle liquidity in one transaction. Withdraw what is available and try again after repayments, or split the deposit across several attempts as liquidity returns." },
      { q: "Does interest still accrue while my withdrawal is queued?", a: "Yes. During a cooldown the vault shares are still yours and still represent a claim on the vault, so the underlying value moves with the vault's interest and losses until the claim is executed." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How deposits, borrows and utilization fit together in a lending protocol like Kamino." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "Why a pool can hold claims larger than the idle tokens it can pay out today." },
      { h: "/qa/crypto-aave-health-factor-liquidation-threshold.html", t: "Aave health factor and liquidation", d: "The same borrow-and-collateral arithmetic on EVM lending markets, with the health-factor formula." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "What the numbers mean when a swap or withdrawal routes through thin liquidity." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-marginfi-health-factor-borrow-limit",
    group: "solana",
    date: "2026-12-20",
    tag: "MarginFi · risk",
    question: "How do MarginFi health factor and borrow limits work on Solana?",
    shortQ: "MarginFi weights each collateral and liability by its asset config; when the risk-adjusted collateral value falls to the weighted liability value the account can be liquidated",
    title: "MarginFi Health Factor and Borrow Limits Explained | AutoCat",
    desc: "MarginFi computes a health factor from risk-weighted collateral and liabilities. Below 1.0 the account can be liquidated; borrow limits cap each asset and each account.",
    keywords: "marginfi health factor, marginfi borrow limit, marginfi liquidation, marginfi collateral weight, marginfi weighted assets, marginfi risk weight, solana lending health factor, marginfi isolated pool",
    lede: "MarginFi is a lending protocol on Solana built around shared pools. A user deposits collateral and borrows other assets from the pool. Whether the account is safe is not a simple dollar comparison: each asset carries a risk weight for the collateral side and a liability weight for the borrow side, and the health factor is the ratio of the two weighted values.",
    short: [
      { b: "Health is a ratio.", t: "Health = Σ(collateral value × collateral weight) ÷ Σ(liability value × liability weight). At 1.0 the account is at its limit; below 1.0 liquidators can act." },
      { b: "Weights differ by asset.", t: "A volatile token has a lower collateral weight than SOL or USDC, so the same dollars posted as collateral support less borrowing." },
      { b: "Borrow limits are per asset and per account.", t: "A pool caps how much of each asset can be borrowed and how much one account can take, and the account's own health cap stops the borrow earlier." }
    ],
    blocks: [
      {
        h: "The health factor formula with numbers",
        p: [
          "Suppose an account deposits $10,000 of SOL as collateral. If SOL's collateral weight is 0.80, its risk-adjusted collateral is $8,000. The account borrows $6,000 of USDC; the USDC liability weight is 1.0, so the weighted liability is $6,000. Health is 8,000 ÷ 6,000 = 1.333. A 30% fall in SOL's price reduces the collateral to $5,600 risk-adjusted and the health to 0.933 — the account is now liquidatable.",
          "MarginFi uses a weighted-assets ratio in its program rather than a single number stored on the account, and the app shows it as the health factor. Because each asset's price comes from an oracle and each weight comes from the bank's config, both can change without any action by the borrower: an oracle update or a governance change to a weight moves health."
        ],
        code: {
          lines: [
            "// rough health calculation, the same shape the program uses",
            "// collateralWeight and liabilityWeight come from the bank config",
            "const weightedAssets = positions.reduce((sum, p) =>",
            "  sum + p.collateralValue * p.collateralWeight, 0);",
            "const weightedLiabilities = positions.reduce((sum, p) =>",
            "  sum + p.liabilityValue * p.liabilityWeight, 0);",
            "",
            "const health = weightedLiabilities === 0",
            "  ? Infinity",
            "  : weightedAssets / weightedLiabilities;",
            "",
            "// health < 1 means liquidators may repay part of the debt",
            "// and seize collateral plus a liquidation fee"
          ]
        }
      },
      {
        h: "Borrow limits: pool, bank, account",
        table: {
          head: ["Limit", "Where it is set", "What it stops"],
          rows: [
            ["Pool / bank deposit and borrow caps", "Bank config in the MarginFi group", "New deposits or borrows once the bank reaches its cap, often while a new asset is being onboarded"],
            ["Account borrow limit", "Account's own risk parameters (initial vs maintenance)", "A borrow that would push the account below its initial health threshold (health around 1.0 or above, depending on the config)"],
            ["Isolated pool limits", "The group the account belongs to", "Collateral in one group cannot back a loan in another; check which group you deposited into"],
            ["Oracle and weight updates", "Program config and governance", "A lower collateral weight or a price move reduces health without a transaction from the borrower"]
          ]
        },
        note: "MarginFi's initial health threshold differs from the maintenance threshold: an action such as a new borrow is checked against the higher initial requirement, while liquidation only triggers below the maintenance threshold."
      },
      {
        h: "Liquidation and how to stay out of it",
        p: [
          "When health falls below 1, a liquidator can repay part of the liability and receive the equivalent collateral plus a liquidation bonus defined by the bank. The account keeps its other positions; it is not wiped in one go. Repeated liquidations continue for as long as health stays under 1, which is why a fast-moving asset can be drained quickly in a sharp move.",
          "The practical controls are: keep a buffer (target health well above 1.0, for example 1.5–2.0), prefer stable collateral for stable borrows, and watch the oracle price of the collateral asset rather than the account's dollar value alone. Adding collateral or repaying debt raises health immediately; removing collateral or borrowing more lowers it."
        ],
        ul: [
          "<b>Check the group.</b> MarginFi accounts live in a group (a pool); two accounts with the same wallet in different groups have separate health.",
          "<b>Stable borrows are not risk-free.</b> A stablecoin borrow still carries a liability weight and its own price; a depeg changes the liability value.",
          "<b>Set a health alert.</b> A price alert on the collateral asset gives you time to add margin before health reaches 1.",
          "<b>Health never sleeps.</b> It can change while you are offline: oracle updates, interest accrual and weight changes all move it."
        ]
      }
    ],
    faq: [
      { q: "What health factor does MarginFi liquidate at?", a: "Liquidation becomes possible when the weighted-assets to weighted-liabilities ratio falls below 1.0 (the maintenance threshold). New borrows are checked against a higher initial threshold, so an account that just borrowed sits with health above 1." },
      { q: "How is MarginFi health different from Aave's health factor?", a: "Same idea, different formula: Aave divides collateral × liquidation threshold by total debt; MarginFi weights both the collateral and the liability per bank. Both become liquidatable below 1.0, and both move with oracle prices and protocol parameters." },
      { q: "Why is my MarginFi borrow failing with a limit error?", a: "The bank's borrow cap may be full, or the new borrow would take your account below the initial health requirement. Check the bank's remaining borrow cap and raise health by adding collateral or repaying other debt first." },
      { q: "What is a MarginFi group, and why does it matter?", a: "A group is an isolated pool with its own banks and risk settings. Collateral deposited in one group cannot back a borrow in another, and each group's caps and weights are separate." },
      { q: "Does interest change my health factor?", a: "Yes. Borrowed amounts accrue interest, which raises the liability over time, while supplied collateral also earns interest. The net effect depends on the rates on each side; on a stable borrow against a volatile collateral the liability usually grows faster in dollar terms than the collateral." }
    ],
    links: [
      { h: "/qa/crypto-aave-health-factor-liquidation-threshold.html", t: "Aave health factor and liquidation", d: "The EVM lending market's health-factor arithmetic, with the liquidation threshold and LTV numbers." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How supplied and borrowed value are counted across a lending protocol's pools." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "Why a liquidation or a large repayment can fill at a worse price than the screen shows." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-jito-sol-unstake-delayed-ticket",
    group: "solana",
    date: "2026-12-20",
    tag: "Jito · staking",
    question: "Why is my Jito SOL unstake delayed or still showing a ticket?",
    shortQ: "A delayed Jito SOL unstake deactivates stake accounts through Solana's stake program, so the SOL arrives only after the epoch boundary",
    title: "Jito SOL Unstake Delayed or Pending Ticket: Why | AutoCat",
    desc: "Jito SOL has an instant unstake when the pool has idle SOL and a delayed unstake that deactivates stake accounts. The delayed path pays out at the epoch boundary.",
    keywords: "jito sol unstake delayed, jito sol unstake ticket, jitosol unstake pending, jito stake pool withdraw delay, solana unstake epoch, jito sol instant unstake, jito sol cooldown",
    lede: "Jito SOL is a stake-pool token: each Jito SOL is a claim on the stake pool's stake accounts plus its idle SOL reserve. Swapping it out for SOL through a DEX is immediate but at the market price. The pool's own unstake is different — an instant unstake uses idle SOL if there is enough, and a delayed unstake has to deactivate stake accounts, which in Solana's stake program takes effect only at an epoch boundary.",
    short: [
      { b: "Instant vs delayed.", t: "The pool can pay instantly out of idle SOL when its reserve is large enough for your amount; otherwise the request becomes a delayed unstake ticket that waits for stake deactivation." },
      { b: "Deactivation lands at the epoch boundary.", t: "Stake accounts deactivate at the end of the current epoch, so the wait is anything from a few hours to about two days, not a fixed timer." },
      { b: "The ticket is claimable.", t: "After the epoch in which the stake deactivated, the ticket can be claimed for SOL; if you forget to claim, the SOL waits in the pool for you." }
    ],
    blocks: [
      {
        h: "The two unstake paths in the Jito stake pool",
        p: [
          "The Jito stake pool keeps a small reserve of SOL to pay withdrawals without touching stake. An instant unstake swaps your Jito SOL claim against that reserve and pays out immediately — often with a small fee that compensates the pool for jumping the queue. When the reserve is short, the program creates a delayed unstake ticket and deactivates enough stake accounts to cover it.",
          "A delayed unstake is processed in the epoch the request arrives. The stake accounts deactivated at that boundary release their SOL after the deactivation is complete; the pool then makes the SOL available to the ticket holder. A request made just after an epoch boundary waits for the next one, which is why two users requesting an hour apart can see waits that differ by a day."
        ],
        table: {
          head: ["Path", "When it pays", "Typical use"],
          rows: [
            ["DEX swap (Jito SOL to SOL)", "Same transaction, at the market price", "A quick exit; pays the DEX fee and price impact instead of waiting"],
            ["Instant unstake in the pool", "Same transaction, while the idle SOL reserve covers it", "Smaller amounts when the pool has liquidity; a pool fee may apply"],
            ["Delayed unstake ticket", "After the epoch boundary where the stake deactivates", "Large amounts or when the reserve is empty; you wait for the stake queue"],
            ["Direct stake account unstake", "After the epoch boundary", "When you hold the stake account itself rather than the pool token"]
          ]
        }
      },
      {
        h: "Reading a pending ticket",
        p: [
          "A ticket records the amount of Jito SOL you gave up and the epoch in which it was created. Until that epoch ends and the pool finalizes the deactivation, the ticket is not claimable. The Jito site lists the tickets under your wallet and shows the claim button once the SOL is ready. The underlying stake accounts belong to the pool, not to you, so the ticket — not a stake account in your wallet — is what you claim.",
          "If the ticket shows claimable but the claim transaction fails, the usual causes are a stale page, a wallet on a different account, or a missing SOL balance for the transaction fee. Reconnect and retry; claim fees are small and the claim does not depend on the stake pool's current exchange rate, because the amount was fixed when the ticket was created."
        ],
        code: {
          lines: [
            "// epoch info from the Solana RPC: which epoch are we in?",
            "const epoch = await connection.getEpochInfo();",
            "console.log(epoch.epoch, \"slotIndex\", epoch.slotIndex, \"/\", epoch.slotsInEpoch);",
            "",
            "// a stake deactivation requested in epoch N completes at the",
            "// boundary into epoch N+1; time left is roughly:",
            "const slotsLeft = epoch.slotsInEpoch - epoch.slotIndex;",
            "// ~0.4 s per slot on mainnet",
            "const minutesLeft = Math.round(slotsLeft * 0.4 / 60);"
          ]
        }
      },
      {
        h: "Why your SOL has not arrived yet",
        ul: [
          "<b>Requested just after the boundary.</b> The deactivation only counts for the current epoch if the request lands before the boundary; otherwise it is processed in the next epoch.",
          "<b>Epoch is longer than you think.</b> A Solana epoch is 432,000 slots, roughly two days; a request at the start of an epoch waits nearly the whole epoch.",
          "<b>Ticket not claimed.</b> After deactivation the SOL is claimable from the ticket; it is not sent to your wallet automatically.",
          "<b>Staked through a third party.</b> If the Jito SOL sat inside another protocol (lending, liquidity pool), unstaking it there first adds that protocol's own cooldown.",
          "<b>Wrong network or account.</b> The ticket belongs to the wallet that requested it; a second wallet or the wrong cluster shows no ticket."
        ],
        warn: "Do not send your Jito SOL or a screenshot of a ticket to anyone who promises to speed up an unstake. The wait is set by the Solana stake program's epoch boundary and cannot be shortened by a third party."
      }
    ],
    faq: [
      { q: "How long does a Jito SOL delayed unstake take?", a: "Until the end of the epoch in which the request was processed (plus the time for the pool to finalize), which is up to about two days. The epoch is 432,000 slots; the remaining time is the slots left in the current epoch times roughly 0.4 seconds." },
      { q: "What is the difference between instant unstake and delayed unstake?", a: "An instant unstake is paid immediately from the stake pool's idle SOL reserve and is limited by how much reserve the pool holds. A delayed unstake deactivates stake accounts and pays out after the epoch boundary, with no limit from the reserve." },
      { q: "Do I have to claim my Jito SOL unstake ticket?", a: "Yes. Once the epoch ends and the pool finalizes the deactivation, the ticket shows a claim action. The SOL is not pushed to your wallet; you have to sign the claim transaction." },
      { q: "Can I sell Jito SOL on a DEX instead of unstaking?", a: "Yes. Jito SOL trades on Solana DEXs, so swapping it is instant. You sell at the market price and pay the pool fee and price impact, which is often cheaper than waiting if the amount is small and the pool is deep." },
      { q: "Why does the Jito unstake show a ticket instead of SOL?", a: "The ticket is the delayed-unstake receipt: it records the Jito SOL you burned and the epoch that will pay it. The SOL appears in the pool's claimable balance when the stake accounts deactivate at the epoch boundary." }
    ],
    links: [
      { h: "/qa/solana-stake-pool-withdraw-delay.html", t: "Why a Solana stake pool withdrawal takes long", d: "The stake-pool withdrawal mechanics every pool shares, including the epoch boundary." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Solana unstake deactivation epoch", d: "How the stake program deactivates a stake account and when the SOL is actually released." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "How a pool's idle reserve pays instant withdrawals while the rest stays staked." },
      { h: "/errors/transaction-expired-nonce.html", t: "Transaction expired or blockhash not found", d: "What to check when the claim transaction fails to land after you press claim." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-marinade-msol-delayed-unstake",
    group: "solana",
    date: "2026-12-20",
    tag: "Marinade · staking",
    question: "Why does Marinade mSOL take days to unstake, and where is my SOL?",
    shortQ: "Marinade's delayed unstake sells its share of stake accounts and pays out when they deactivate at the epoch boundary, usually one to two epochs",
    title: "Marinade mSOL Delayed Unstake: Why It Takes Days | AutoCat",
    desc: "mSOL can be swapped instantly or unstaked through Marinade. A delayed unstake deactivates stake accounts and pays SOL after the epoch boundary, one to two epochs later.",
    keywords: "marinade msol unstake delayed, msol unstake time, marinade unstake epoch, marinade msol instant unstake, msol to sol delay, marinade delayed unstake claim, solana msol unstake",
    lede: "mSOL is Marinade's liquid staking token: its price in SOL grows with staking rewards. To turn mSOL back into plain SOL you have two choices — swap it on a DEX or use Marinade's own unstake. Marinade's unstake has an instant swap leg against its liquidity and a delayed leg that deactivates real stake accounts. The delayed leg is the one that takes days, because Solana's stake program releases deactivated stake only at an epoch boundary.",
    short: [
      { b: "Instant unstake uses liquidity.", t: "Marinade keeps a SOL liquidity reserve and can swap your mSOL for SOL instantly up to what the reserve can cover, with a small fee." },
      { b: "Delayed unstake waits for an epoch.", t: "The rest is a delayed unstake: the share of stake accounts is unstaked and deactivated, paid out when the epoch ends — typically one to two epochs, up to about two days." },
      { b: "The unstaked SOL waits for you.", t: "After the epoch boundary the SOL is claimable in Marinade's interface under the delayed unstake ticket; it is not sent automatically." }
    ],
    blocks: [
      {
        h: "Where the delay comes from",
        p: [
          "Marinade stakes SOL across many validator stake accounts. When you unstake more mSOL than the instant liquidity can serve, Marinade has to deactivate stake accounts to free the SOL. In Solana's stake program, a deactivation request takes effect at the epoch boundary: the stake stays active until the epoch ends and the SOL becomes withdrawable only afterwards. One epoch is 432,000 slots, about two days, so the delay is the time left in the current epoch plus the deactivation bookkeeping.",
          "That is also why the wait is not a fixed number of days. A request at the start of an epoch waits almost the whole epoch; a request minutes before a boundary is processed much sooner. The Marinade UI shows a countdown to the epoch end and the ticket's status rather than a promise in hours."
        ],
        table: {
          head: ["Route", "When you get SOL", "Cost / note"],
          rows: [
            ["Swap mSOL on a DEX", "Immediately", "Market price, DEX fee and price impact; may be the best option for small amounts"],
            ["Marinade instant unstake", "Immediately while liquidity covers it", "A small fee; limited by Marinade's SOL liquidity reserve"],
            ["Marinade delayed unstake", "After the epoch boundary", "No slippage, but you wait; ticket is claimed in the Marinade app"],
            ["Selling mSOL for SOL in a lending market", "Immediately", "You borrow against mSOL instead of unstaking; interest accrues and liquidation risk exists"]
          ]
        }
      },
      {
        h: "Claiming the delayed unstake ticket",
        p: [
          "When you create a delayed unstake, Marinade records the ticket for your wallet. While the epoch is running the ticket shows pending; once the stake deactivates, the interface offers a claim button. The claim transaction moves the SOL to your wallet and closes the ticket account. If the claim fails, check that the wallet is on the same account and that it holds a little SOL for the transaction fee.",
          "If you transfer or sell your mSOL after creating a ticket, the ticket still pays you the amount it recorded — it is no longer tied to mSOL balances — but you cannot also swap that same mSOL. A common mistake is to request a delayed unstake and then spend the mSOL in a DEX swap, which double-uses the claim until the pool's accounting catches up; the second action simply fails or, worse, leaves the ticket short."
        ],
        code: {
          lines: [
            "// how long the current epoch has left (mainnet ~0.4 s per slot)",
            "const { epoch, slotIndex, slotsInEpoch } = await connection.getEpochInfo();",
            "const leftHours = ((slotsInEpoch - slotIndex) * 0.4 / 3600).toFixed(1);",
            "console.log(\"epoch\", epoch, \"ends in about\", leftHours, \"hours\");",
            "",
            "// a delayed unstake requested now is processed at the end of",
            "// this epoch; the SOL releases after deactivation completes"
          ]
        }
      },
      {
        h: "Why mSOL is not 1 SOL, and what your unstake is worth",
        p: [
          "mSOL is worth more than 1 SOL over time: the exchange rate rises as staking rewards accrue. When you request a delayed unstake, the ticket records the amount of SOL at the exchange rate of the moment of the request (minus the unstake fee), and the claim pays that fixed amount after the epoch. Swapping mSOL on a DEX instead gives whatever the market price is, which normally tracks the exchange rate closely but can differ in a stressed pool.",
          "If you only need SOL for a few hours, bridging the wait with a DEX swap and buying mSOL back later costs two spreads. If you are exiting for good, the delayed unstake avoids slippage in a thin pool. Compare the DEX quote against the Marinade exchange rate before choosing."
        ],
        ul: [
          "<b>Check the epoch before you request.</b> Minutes before a boundary the wait is shortest.",
          "<b>Do not use mSOL twice.</b> Once a delayed unstake ticket is open, that mSOL is committed to the ticket.",
          "<b>Keep SOL for the claim fee.</b> The claim is a transaction; a wallet with zero SOL cannot claim.",
          "<b>Watch the validator set.</b> If Marinade is rebalancing stake, a ticket can wait for the pool to move stake between validators."
        ]
      }
    ],
    faq: [
      { q: "How long does a Marinade delayed unstake take?", a: "It is paid after the epoch boundary at which the stake accounts finish deactivating, usually within one or two epochs (about two to four days at most). Solana epochs are 432,000 slots, roughly two days each, and the exact wait depends on when in the epoch you requested." },
      { q: "What is the difference between Marinade instant and delayed unstake?", a: "Instant unstake swaps mSOL for SOL immediately against Marinade's liquidity reserve, up to the reserve's size and with a small fee. Delayed unstake deactivates stake accounts and pays after the epoch boundary with no slippage." },
      { q: "Where is my SOL after I request a delayed unstake?", a: "It is still staked until the epoch boundary. Marinade tracks your share in a ticket; after deactivation finishes, the SOL is claimable in the Marinade app under your wallet. You must sign the claim transaction." },
      { q: "Can I cancel a Marinade delayed unstake?", a: "Once the ticket is created the stake has been scheduled for deactivation and cannot be called back. If the ticket is still being processed, you can often cancel it from the Marinade interface before the epoch boundary, which returns mSOL instead of SOL." },
      { q: "Is it faster to sell mSOL on a DEX?", a: "Yes, a DEX swap is immediate. Whether it is cheaper depends on the pool depth and the spread: for large amounts or thin liquidity, the delayed unstake's wait can cost less than the price impact of an immediate sale." }
    ],
    links: [
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Solana unstake deactivation epoch", d: "Why every unstake on Solana waits for an epoch boundary and how the 432,000-slot epoch works." },
      { h: "/qa/solana-stake-pool-withdraw-delay.html", t: "Why a Solana stake pool withdrawal takes long", d: "The shared mechanics of liquid-staking unstakes: deactivation, tickets and the epoch queue." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "The idle SOL reserve that lets an instant unstake pay before the epoch ends." },
      { h: "/qa/solana-jito-sol-unstake-delayed-ticket.html", t: "Jito SOL delayed unstake ticket", d: "The same delayed-unstake design in Jito's stake pool, and how its ticket is claimed." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-pyth-oracle-price-stale-error",
    group: "solana",
    date: "2026-12-20",
    tag: "Pyth · oracle",
    question: "What does a stale price from a Pyth oracle mean on Solana?",
    shortQ: "Pyth flags a price as stale when its publish time is older than the staleness threshold or its confidence is too wide, so a program rejects it",
    title: "Pyth Oracle Stale Price on Solana: Meaning and Fix | AutoCat",
    desc: "A Pyth price account stores the price, confidence and publish time. StalePrice means the publish time is too old or confidence too wide for the program's rule.",
    keywords: "pyth stale price solana, pyth oracle stale, staleprice error pyth, pyth confidence interval, pyth price update v2 publish time, solana oracle error, pyth getprice no older than",
    lede: "Pyth's Solana price feeds are accounts on chain, not a live connection. Each update writes a price, a confidence interval, an exponent and a publish time. A program that reads the account decides for itself whether the number is fresh enough; when the publish time is older than the program's maximum age, or the confidence band is too wide, the program stops with a stale-price error instead of lending against an old number.",
    short: [
      { b: "Stale means too old.", t: "The feed's <code>publish_time</code> is compared with the current on-chain time (<code>Clock.unix_timestamp</code>); past the allowed age the price is stale." },
      { b: "Confidence is part of the price.", t: "Pyth also publishes a confidence interval. A very wide band means the publishers disagree, and many programs treat that like staleness." },
      { b: "Someone has to push the update.", t: "Solana price accounts are updated by transactions; if no crank or user has posted a fresh Pyth update, the account simply stays at its last publish time." }
    ],
    blocks: [
      {
        h: "What is inside a Pyth price account",
        p: [
          "A Pyth pull-oracle price update account on Solana (the PriceUpdateV2 layout used by current SDKs) stores the feed id, the price, the confidence, the exponent, the publish time and the posted slot. The price is an integer with an exponent: a price of 12345678 with exponent −8 is 0.12345678. The publish time is the timestamp Pyth's publishers attached to the aggregate, not the time the Solana transaction landed.",
          "A program reading the account checks two things before using the number: the age (<code>Clock.unix_timestamp − publish_time</code> must be under its maximum staleness) and the confidence ratio (confidence ÷ |price| must be under its limit). The Pyth SDK on Solana exposes <code>getPriceNoOlderThan(priceFeed, maxAge)</code>, which fails if either the feed is not fresh enough or its confidence is too wide."
        ],
        code: {
          lines: [
            "// @pythnetwork/pyth-solana-receiver + pyth-sdk-solana",
            "const price = priceFeed.getPriceNoOlderThan(60); // 60 seconds max age",
            "// throws if publish_time is older than 60 s, or price <= 0",
            "",
            "// read the raw fields to see why it was rejected",
            "const raw = priceFeed.getPriceUnchecked();",
            "console.log({",
            "  price: raw.price,",
            "  conf: raw.conf,",
            "  expo: raw.expo,",
            "  publishTime: new Date(raw.publishTime * 1000).toISOString(),",
            "});",
            "const age = Math.floor(Date.now() / 1000) - raw.publishTime;"
          ]
        }
      },
      {
        h: "Why updates stop arriving",
        table: {
          head: ["Cause", "What you see", "Fix"],
          rows: [
            ["No one posted a fresh update", "publish_time stops moving while the rest of the chain is live", "Post a Pyth update (the SDK or Hermes API gives the signed payload); keepers usually do it every few seconds"],
            ["Publisher outage or market closed", "Updates arrive but the price or publish time lags", "Use a feed for a market that is always open, or raise the program's max age if appropriate"],
            ["Wide confidence after a shock", "getPriceNoOlderThan rejects even a recent publish time", "Wait for the band to narrow; programs that allow it can use the price with a wider safety margin"],
            ["Reading the wrong account", "Feed id mismatch or zeroed pandas", "Compare the feed id in the account with the official one from Pyth's catalog"],
            ["Stale in simulation only", "Simulation passes locally when using a cached account", "Simulate against the same slot the transaction will land in, or refresh the account right before"],
            ["Devnet / local validator", "Pyth accounts do not exist or never update", "Use the cluster's own feed addresses or post updates yourself in tests"]
          ]
        }
      },
      {
        h: "Designing around staleness",
        p: [
          "Lending protocols set a maximum age tuned to each feed — seconds for major pairs, longer for less liquid assets — and refuse to liquidate or borrow on an old number. If you are building a program that consumes Pyth, pick a max age that is longer than a normal update gap but short for the asset's volatility, and treat <code>StalePrice</code> as a retry, not as a zero price. Returning zero or the last good value after a stale read is how an attacker drains a market.",
          "On the client side, the common failure is simulating a transaction against an older account snapshot. The simulation reads a fresh account and passes while the transaction, built with a stale price account passed as a remaining account, fails on chain. Refresh the price update in the same transaction — Pyth's receiver program can verify a fresh Hermes update — so the account is new when your instruction reads it."
        ],
        ul: [
          "<b>Never treat stale as zero.</b> Zero price plus a stale timestamp is exactly the input an oracle-manipulation attack wants.",
          "<b>Check the feed id.</b> A valid price account for another asset looks fresh but belongs to the wrong market.",
          "<b>Check the exponent.</b> Different feeds use different exponents; a price used without applying the exponent is off by a factor of ten or more.",
          "<b>Watch the confidence, not only the age.</b> A freshly published price with a confidence as wide as the price is not usable.",
          "<b>Keep a fallback.</b> A secondary oracle or a circuit breaker is safer than pinned last-known price."
        ]
      }
    ],
    faq: [
      { q: "What does StalePrice mean in Pyth?", a: "The price account's publish_time is older than the maximum age the consuming program accepts, so the program refuses to use the number. The feed itself is fine; it just has not been updated recently enough for that program's rule." },
      { q: "How often does a Pyth price feed update on Solana?", a: "Pyth publishers aggregate continuously, but the on-chain account only changes when a transaction posts a price update. Most active feeds are pushed every few seconds by keepers or by users who include an update in their own transaction." },
      { q: "Why does my transaction fail with a stale price when it simulated fine?", a: "The simulation may have used a fresh account snapshot while the transaction carried an older price account address or stale update data. Include the latest signed update from Hermes in the same transaction, or refresh the price account right before the instruction." },
      { q: "What is the confidence interval in a Pyth price?", a: "It is the width around the price within which the publishers think the true price lies. A wide confidence means disagreement or low liquidity; many protocols reject reads where confidence is large relative to the price." },
      { q: "How do I get a fresh Pyth price update?", a: "Request the latest signed price update for the feed id from the Pyth Hermes API, then post it to Solana through the Pyth receiver program in the same transaction as your instruction. The SDK's helper builds that transaction for you." }
    ],
    links: [
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator, defined", d: "How on-chain prices are assembled from pools and oracles before a swap or a loan is priced." },
      { h: "/errors/transaction-simulation-failed.html", t: "Transaction simulation failed", d: "How to read a simulation error to see whether a stale-price check is what rejected your instruction." },
      { h: "/qa/solana-simulate-transaction-passes-onchain-fails.html", t: "Simulation passes but the transaction fails on chain", d: "The common stale-account causes, including oracle accounts that changed between simulation and landing." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-metaplex-core-nft-freeze",
    group: "solana",
    date: "2026-12-20",
    tag: "Metaplex · Core",
    question: "Why is my Metaplex Core NFT frozen, and how is Core different from Token Metadata?",
    shortQ: "A Metaplex Core asset is one account whose plugins can freeze transfers; the FreezeDelegate or PermanentFreezeDelegate plugin blocks moves until the delegate thaws it",
    title: "Metaplex Core NFT Frozen: Freeze Plugin and Metadata | AutoCat",
    desc: "Metaplex Core stores an NFT and its plugins in one asset account instead of mint, metadata and edition accounts. A freeze plugin blocks transfers until thawed.",
    keywords: "metaplex core frozen, metaplex core nft freeze, core freeze delegate plugin, permanent freeze delegate, metaplex core vs token metadata, core asset frozen thaw, solana nft frozen can't transfer",
    lede: "Metaplex Core is the newer Metaplex NFT standard on Solana. Where the original Token Metadata program spread an NFT across a mint account, a metadata account and a master edition account, Core puts the whole asset in a single account and attaches behaviour through plugins. One of those plugins is the freeze, which is why a Core NFT can look normal in a wallet and still refuse to move.",
    short: [
      { b: "One asset account, not three.", t: "A Core asset has no SPL mint and no separate metadata account; its owner, name, URI and plugins live in one account owned by the Core program." },
      { b: "Freeze is a plugin.", t: "<code>FreezeDelegate</code> lets its delegate freeze and thaw the asset; <code>PermanentFreezeDelegate</code> can never be removed and has a frozen flag set by its authority." },
      { b: "Thaw needs the right authority.", t: "An owner cannot unfreeze alone: the freeze delegate, the update authority (for permanent freeze) or a collection-level authority has to sign the thaw." }
    ],
    blocks: [
      {
        h: "Token Metadata vs Core, account by account",
        table: {
          head: ["Part", "Token Metadata (old)", "Metaplex Core (new)"],
          rows: [
            ["Token", "An SPL mint with supply 1", "No mint; the asset account is the NFT"],
            ["Metadata", "A separate Metadata PDA", "Fields inside the asset account"],
            ["Edition", "A MasterEdition or Edition account", "Not needed"],
            ["Behaviour", "Limited to the program's own rules", "Plugins (royalties, attributes, freeze, burn, transfer hooks)"],
            ["Transfer", "SPL token transfer with program checks", "Core transfer instruction that runs the plugins"],
            ["Freeze", "Freeze authority on the mint", "FreezeDelegate / PermanentFreezeDelegate plugin"]
          ]
        },
        note: "Because Core has no SPL mint, a tool that expects an SPL token address will not find one. Wallets that support Core read the asset account directly; older wallets may not list Core NFTs at all."
      },
      {
        h: "The two freeze plugins",
        p: [
          "<b>FreezeDelegate</b> is an ordinary plugin with an authority and a frozen flag. The authority can set frozen to true to stop transfers and false to allow them again. A marketplace escrow or a lending vault uses it to lock collateral: while an NFT backs a loan, the asset is frozen so the borrower cannot sell it out from under the protocol. When you repay, the protocol thaws it.",
          "<b>PermanentFreezeDelegate</b> is created at mint time and has an authority that can only change the frozen flag — it cannot be removed from the asset. A collection can use it to keep listings in one place: every asset in the collection stays frozen until the collection authority thaws it for a sale. If you buy into such a collection, the collection authority still holds the thaw switch."
        ],
        code: {
          lines: [
            "// mpl-core: read an asset's plugins with the Umi client",
            "const asset = await fetchAsset(umi, assetAddress);",
            "console.log(asset.owner);",
            "console.log(asset.plugins); // may include freezeDelegate / permanentFreezeDelegate",
            "",
            "// thawing an asset with the FreezeDelegate plugin",
            "await thawAssetV1(umi, {",
            "  asset: assetAddress,",
            "  authority: thawAuthority,",
            "}).sendAndConfirm(umi);",
            "",
            "// a permanent freeze needs the plugin's authority:",
            "await thawCollectionV1(umi, { collection, authority }).sendAndConfirm(umi);"
          ]
        }
      },
      {
        h: "Why your transfer is rejected and what to do",
        ul: [
          "<b>Read the plugin first.</b> Fetch the asset and look for <code>freezeDelegate</code> with <code>frozen: true</code> or a <code>permanentFreezeDelegate</code>; the authority listed there is the one who can thaw.",
          "<b>Marketplace escrow is not lost.</b> If the asset was listed with an escrow freeze, cancelling the listing or asking the escrow to release thaws it.",
          "<b>Collection-level rules.</b> In a Core collection the collection can require certain plugins; a thaw may need the collection's authority rather than the asset's.",
          "<b>Borrowed collateral.</b> An NFT used as loan collateral stays frozen until the loan is repaid; the lending protocol's page has the repayment action.",
          "<b>A frozen asset still has value.</b> Freezing blocks transfer, not ownership or sale agreements; it should not be treated as a loss, but verify who holds the thaw before buying."
        ],
        warn: "If a stranger's “support” account asks you to sign a thaw that names them as the new authority, stop. A thaw never changes ownership; any transaction that sets a new delegate or update authority is a transfer or a takeover, not a thaw."
      }
    ],
    faq: [
      { q: "How can I tell if a Metaplex Core NFT is frozen?", a: "Fetch the asset account with the Core SDK or the Metaplex explorer and check its plugins for freezeDelegate with frozen true, or a permanentFreezeDelegate set frozen. The plugin also names the delegate authority that can thaw it." },
      { q: "Who can unfreeze a Core NFT?", a: "The authority stored in the FreezeDelegate plugin, or for a permanent freeze the permanent delegate authority (often the collection authority). The owner alone cannot thaw an asset frozen by someone else." },
      { q: "What is the difference between Metaplex Core and Token Metadata?", a: "Core stores an asset and its plugins in one account and needs no SPL mint or edition account. Token Metadata uses an SPL mint plus a metadata PDA and an edition account, with a fixed set of rules rather than plugins." },
      { q: "Why doesn't my wallet show my Core NFT?", a: "Older wallets only look for SPL token accounts. A Core asset has no mint, so a wallet that has not added Core support will not list it even though the asset exists at its address. Check it in the Metaplex explorer or a Core-aware marketplace." },
      { q: "Can a permanent freeze be removed?", a: "No. PermanentFreezeDelegate is chosen at mint time and cannot be removed from the asset; its authority can only change whether the asset is frozen. Read it before buying into a collection that uses it." }
    ],
    links: [
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority, defined", d: "Who controls the name, image and rules of an NFT, in Core's plugin model and Token Metadata's authority field." },
      { h: "/glossary/freeze-authority.html", t: "Freeze authority, defined", d: "The same freeze power on an SPL token mint, and why it matters for a token as much as for an NFT." },
      { h: "/qa/solana-nft-compressed-cnft-not-showing.html", t: "Why a compressed NFT is not showing", d: "Another Metaplex standard whose assets a wallet may not read; what cNFTs store and how to check them." },
      { h: "/qa/solana-token-freeze-authority-warning.html", t: "What the freeze authority warning means", d: "How a freeze authority on a fungible token can block transfers and what the warning checks." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-tensor-bid-pool-insufficient-sol",
    group: "solana",
    date: "2026-12-20",
    tag: "Tensor · NFT market",
    question: "Why does Tensor say I have insufficient SOL to place a bid pool or buy now?",
    shortQ: "Tensor locks the bid, marketplace and royalty fees and account rent in escrow, so the wallet needs more SOL than the bid price alone",
    title: "Tensor Insufficient SOL for Bid Pool or Buy Now | AutoCat",
    desc: "A Tensor bid pool or buy-now locks the price plus marketplace fees, creator royalties, transaction fees and rent. The wallet needs the full amount in SOL.",
    keywords: "tensor insufficient sol, tensor bid pool failed, tensor buy now insufficient funds, tensor escrow sol, metaplex royalty fees tensor, solana nft buy failed sol, tensor bid pool locked",
    lede: "On Tensor, a “bid pool” deposits SOL into an escrow program so the order can fill without the wallet being online. A “buy now” pays the seller in the same transaction and settles royalties and fees. Both need the full amount in liquid SOL before the transaction is signed, and the number Tensor shows for the item is only the largest part of it.",
    short: [
      { b: "The bid is held in escrow.", t: "A bid pool transfers the bid amount into Tensor's escrow program; the SOL leaves your wallet until you cancel the bid and it is refunded." },
      { b: "Fees and royalties are on top.", t: "Marketplace fee, the collection's creator royalty and transaction fees are added, plus rent for any new accounts the transaction opens." },
      { b: "All of it must be SOL, not just tokens.", t: "The wallet needs native SOL for the transfer and fees; wSOL, USDC or an NFT does not cover the escrow deposit." }
    ],
    blocks: [
      {
        h: "Where the required SOL goes",
        table: {
          head: ["Line", "Paid by", "Notes"],
          rows: [
            ["Bid / item price", "Buyer, into escrow or to the seller", "The number shown on the bid or buy button"],
            ["Marketplace fee", "Buyer", "A percentage Tensor sets per collection or program; shown in the breakdown before signing"],
            ["Creator royalty", "Buyer", "Set by the collection's royalty configuration; some collections are 0%, others several percent"],
            ["Transaction fee", "Buyer", "A Solana fee plus whatever priority fee the wallet adds"],
            ["Rent / token account", "Buyer", "A small SOL deposit for any account the purchase opens, partly refundable when it is closed"],
            ["Existing bid pool balance", "—", "If you already have SOL in the same bid pool, a new bid may reuse it or need the difference"]
          ]
        },
        note: "The exact fee and royalty percentages are printed in Tensor's checkout breakdown. Treat the final total, not the headline price, as the amount you must hold."
      },
      {
        h: "Reading the wallet balance correctly",
        p: [
          "A wallet's native SOL balance is not all spendable: every token account costs rent-exempt SOL, and the wallet account itself must keep its own rent-exempt minimum. A wallet showing 0.90 SOL with 0.85 SOL already spent on token accounts may only have a few hundredths free. The system program's transfer fails with “insufficient funds” when the amount plus the fee exceeds the free balance, and that is often the message behind “insufficient SOL” on Tensor.",
          "Closing unused token accounts returns their rent. A wallet with dozens of empty token accounts can recover a meaningful amount of SOL before placing a bid. The Lamports & Rent calculator shows what an account's rent-exempt deposit is, so you can estimate how much a purchase reserves."
        ],
        code: {
          lines: [
            "// free SOL is the balance minus what rent-exempt accounts need",
            "const balance = await connection.getBalance(owner.publicKey); // lamports",
            "",
            "// every empty token account keeps ~0.00203928 SOL of rent locked",
            "// (the exact amount comes from getMinimumBalanceForRentExemption)",
            "const minRent = await connection.getMinimumBalanceForRentExemption(165);",
            "console.log(\"rent per token account:\", minRent / 1e9, \"SOL\");",
            "",
            "// a bid of 1 SOL plus 5% fees needs ~1.05 SOL plus tx fee plus rent",
            "const needLamports = Math.ceil(1.05 * 1e9) + 5000;"
          ]
        }
      },
      {
        h: "Fixes, in order",
        ul: [
          "<b>Add SOL for the fees.</b> Top up the wallet to the headline price plus fees, royalties and a little extra for rent and transaction fees.",
          "<b>Close empty token accounts.</b> Each closed token account returns its rent; Tensor's wallet view and most Solana wallets offer a close-empty-accounts tool.",
          "<b>Cancel old bids.</b> SOL in an existing bid pool counts as Tensor balance but not as wallet SOL; cancelling and waiting for the refund returns it.",
          "<b>Use fewer items per transaction.</b> Sweeping several NFTs in one transaction needs all their prices and fees in one balance; sweeping one at a time can succeed where a batch fails.",
          "<b>Raise the priority fee only after the balance is sufficient.</b> A low fee causes a dropped transaction, not an insufficient-SOL error; adding fee cannot fix a short balance."
        ],
        warn: "A bid pool is a real escape of SOL from your wallet until cancelled. If a wallet shows SOL missing after a bid, check Tensor's “My bids” page for an active bid before assuming it was lost."
      }
    ],
    faq: [
      { q: "Why does Tensor need more SOL than the bid I typed?", a: "The bid is the largest part. Tensor adds the marketplace fee, the collection's creator royalty, the Solana transaction fee, a possible priority fee and rent for accounts the transaction opens, and the wallet must hold the full amount plus its own rent-exempt reserve." },
      { q: "Is SOL in a Tensor bid pool still in my wallet?", a: "No. A bid pool moves the SOL into Tensor's escrow program so the bid can fill while your wallet is offline. It is returned when you cancel the bid or when the bid fills and the seller is paid." },
      { q: "How do I get the SOL back from a Tensor bid?", a: "Open the Tensor bids page and cancel the bid. The escrow program returns the SOL to the wallet that placed it; if the transaction fails, check for the cancel link in your transaction history on Solscan." },
      { q: "Can I buy an NFT with USDC on Tensor?", a: "Tensor has listings in SOL and in SPL tokens depending on the collection and marketplace settings. A bid pool or a SOL-denominated buy still needs native SOL for the escrow, the fees and the transaction." },
      { q: "Why did my Tensor purchase fail with a slippage or price error?", a: "A buy-now transaction fails if the listing was sold or cancelled first, if the price changed, or if the blockhash expired before it landed. Refresh the listing and retry; that is a different error from insufficient SOL." }
    ],
    links: [
      { h: "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html", t: "Why you cannot send your full SOL balance", d: "The rent-exempt minimum every wallet and token account must keep, and how it limits what is spendable." },
      { h: "/dev/lamports-rent.html", t: "Lamports & rent calculator", d: "Turn lamports into SOL and look up the rent-exempt deposit for an account size." },
      { h: "/qa/solana-phantom-transaction-dropped-unconfirmed.html", t: "Phantom transaction dropped unconfirmed", d: "What a dropped transaction means when the wallet did have enough balance but the fee or blockhash let it down." },
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority, defined", d: "Who sets the royalty configuration a marketplace reads before it adds creator royalties to your total." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-magic-eden-listing-expired",
    group: "solana",
    date: "2026-12-20",
    tag: "Magic Eden · NFT market",
    question: "Why did my Magic Eden NFT listing expire or not sell?",
    shortQ: "A Magic Eden Solana listing is a signed off-chain order with an expiry; once it expires, the NFT moves or the price changes, the order can no longer fill",
    title: "Magic Eden Listing Expired or Not Selling: Why | AutoCat",
    desc: "Magic Eden listings are signed orders with an expiry date. A listing can expire, be invalidated by transferring the NFT, or fail because the escrow or approval is gone.",
    keywords: "magic eden listing expired, magic eden nft not selling, magic eden cancel listing, magic eden solana listing expiry, magic eden escrow, nft listing not filling, magic eden listing invalid",
    lede: "On Solana, a Magic Eden listing is not an on-chain escrow of your NFT in most cases. It is a signed message that says “I will sell this asset at this price before this date”, and the marketplace's settlement program checks it when a buyer appears. That design makes listing free and instant, but it also gives a listing a shelf life and several ways to become unfillable without the NFT leaving your wallet.",
    short: [
      { b: "Listings have an expiry.", t: "When you list, you choose how long the order is valid. After that block time the signed order is rejected at settlement and the listing shows as expired." },
      { b: "Moving the NFT voids the order.", t: "Transferring, burning or changing the asset after signing invalidates the settlement; the listing may still appear on screen until the marketplace refreshes." },
      { b: "The approval or escrow must be there.", t: "Some listings rely on a delegate approval or escrow account. Revoking it, or having it used by another sale, makes the order fail." }
    ],
    blocks: [
      {
        h: "How a Solana listing settles",
        p: [
          "For a standard Solana NFT the seller's wallet signs an order containing the asset address, the price, the expiry and the seller's public key. A buyer's transaction then calls the marketplace program, which verifies the signature, transfers the asset from the seller to the buyer, pays the seller the price minus fees and royalties, and marks the order as filled or cancelled in an on-chain or off-chain registry.",
          "A Core or Token Metadata asset may use an escrow or a delegate approval instead: the seller approves a program-controlled account to move the asset, and the listing points to it. Either way, the order is only as good as the conditions it was signed with — expiry, price, asset state and the approval.",
          "Magic Eden also runs on Bitcoin, Ethereum and Polygon. A Bitcoin Ordinals listing is an on-chain PSBT signed with the inscription's key, and an Ethereum listing is a Seaport-style order; those settle on their own chains with their own expiries and fees. A listing on the wrong network will never appear as fillable on Solana."
        ],
        table: {
          head: ["Why a listing is not filling", "What to check", "What to do"],
          rows: [
            ["The expiry passed", "Listing shows expired or the order's expiry timestamp is in the past", "Relist the asset with a new duration"],
            ["The NFT was moved or burned", "The asset owner no longer matches the seller", "Relist from the wallet that currently holds it"],
            ["The delegate approval was revoked", "Token Metadata / Core approval or delegate is gone", "Re-approve or relist through the current flow"],
            ["The price is far above the collection floor", "Compare with the collection's recent sales", "Lower the price or accept a collection offer instead"],
            ["Wrong network", "Magic Eden shows Bitcoin / ETH / Polygon assets in another tab", "Switch to the Solana tab and relist from the Solana wallet"],
            ["A marketplace fee or royalty setting changed", "The buyer's total changed and the order check failed", "Relist so the order carries the current fees"]
          ]
        }
      },
      {
        h: "Re-listing and cancelling the old order",
        p: [
          "Relisting is usually a single signature that replaces the old order. If the old listing has not expired and still appears, cancel it first so a buyer cannot fill the old price; cancelling on Solana is a small transaction or a signature that marks the order cancelled, depending on the program. Some cancelled orders stay in the wallet's “signed messages” history and cost nothing to leave there.",
          "If your wallet shows no listing but the marketplace still lists the item, the wallet app may be hiding the signed message. Open the Magic Eden profile page for the asset, cancel from there, and refresh the page. If the buyer's transaction fails at settlement, the error usually names the check that failed — expired order, seller mismatch or approval missing — which tells you which condition to fix."
        ],
        code: {
          lines: [
            "// check the asset's current owner and delegate before relisting",
            "const acc = await connection.getAccountInfo(assetAddress);",
            "const meta = await fetchMetadata(connection, assetAddress); // Token Metadata",
            "// for a classic SPL NFT the mint is the asset, owner of the token account is the holder:",
            "const largest = await connection.getTokenLargestAccounts(mint);",
            "console.log(\"owner of supply:\", largest.value[0].address.toBase58());",
            "",
            "// the listing's expiry is a timestamp in the signed order;",
            "// an order whose expiry is earlier than the current block time",
            "// can no longer settle, even if the marketplace has not hidden it yet"
          ]
        }
      },
      {
        h: "Getting a sale when the listing is not the problem",
        ul: [
          "<b>Accept an offer instead.</b> A collection offer is a buyer's order against any asset in the set; you accept it as the seller with one signature and it settles at once.",
          "<b>Check the collection verification.</b> Unverified assets in a verified collection often do not appear in collection offers or floor views.",
          "<b>Watch the floor, not your price.</b> Listings far above the best ask sit unfilled; that is price, not a bug.",
          "<b>List at a shorter duration in a falling market.</b> A long expiry leaves you exposed to a floor that drops below your price with no easy way to reprice unless you cancel.",
          "<b>Keep a little SOL.</b> Relisting or cancelling may need a transaction fee; a wallet at zero SOL cannot sign the cancel."
        ]
      }
    ],
    faq: [
      { q: "Why does Magic Eden say my listing is expired?", a: "Solana listings carry an expiry timestamp chosen when you list, usually a duration such as a day, a week or a month. After that block time the signed order can no longer settle, so the marketplace marks it expired and the asset stays in your wallet." },
      { q: "Can an unexpired listing fail because the NFT moved?", a: "Yes. If the asset was transferred, burned or sold elsewhere after the listing was signed, the settlement's owner check fails. Cancel the old order and relist from the wallet that now holds the asset." },
      { q: "Do Magic Eden listings lock my NFT?", a: "On Solana they usually do not: the listing is a signed order and the NFT stays in your wallet, sometimes with a delegate approval. Escrow listings exist for some flows, in which case the asset sits in a program account until the listing is cancelled or filled." },
      { q: "How do I cancel a listing that no longer shows in my wallet?", a: "Open the asset's page on Magic Eden, use the cancel action there, and sign the message or transaction it asks for. Cancelling marks the order cancelled even if your wallet's own activity list has forgotten it." },
      { q: "Why doesn't my Bitcoin Ordinals or Ethereum listing show on Magic Eden Solana?", a: "Magic Eden has separate markets per chain. A Bitcoin inscription is listed and settled on Bitcoin, and an Ethereum NFT through an Ethereum order; the Solana tab only reads Solana assets and Solana wallets." }
    ],
    links: [
      { h: "/qa/solana-nft-compressed-cnft-not-showing.html", t: "Why a compressed NFT is not showing", d: "How Metaplex compressed NFTs store ownership on chain, and why some wallets and marketplaces miss them." },
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority, defined", d: "The key that controls an NFT's metadata and royalty settings a marketplace reads at settlement." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "Blockhash not found after 150 blocks", d: "What an expired blockhash means for the transaction that tries to cancel or settle a listing too late." },
      { h: "/glossary/authority-renounced.html", t: "Authority renounced, defined", d: "When an authority is burned, and why that can make some approvals or listings impossible to re-create." }
    ]
  }
];
