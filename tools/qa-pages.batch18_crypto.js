#!/usr/bin/env node
/* =====================================================================
   Batch 18c (2026-12-20): fifteen more crypto answers — perp order fees,
   dYdX v4 deposits, Ethena's USDe cooldown, the Sky/USDS migration,
   Curve 3pool imbalance, 1inch Fusion expiry, CoW Swap pending orders,
   Polymarket's USDC.e collateral, zkSync Era withdrawals, Starknet
   account deployment, the Scroll, Linea and Blast claims, and Circle
   CCTP from Solana to Base. Together with batch 18d this is the thirty
   crypto pages from 320 to 350.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "crypto-gmx-v2-order-execution-fee",
    group: "crypto",
    date: "2026-12-20",
    tag: "GMX · Fees",
    question: "What is the GMX V2 order execution fee, and why was my swap charged an extra fee?",
    shortQ: "GMX V2 charges a keeper execution fee on every order on top of the swap or position fee; you send it in ETH with the order, a keeper pays the gas to execute, and the unused part is returned",
    title: "GMX V2 Order Execution Fee Explained | AutoCat",
    desc: "On GMX V2 every order pays a keeper execution fee on top of the swap or position fee. It pays a decentralised keeper to execute the order, and the excess is returned or refunded on cancel.",
    keywords: "gmx v2 execution fee, gmx order execution fee, gmx v2 fee breakdown, gmx keeper fee, gmx v2 swap fee, gmx v2 position fee, gmx order cancelled refund, gmx arbitrum execution fee eth",
    lede: "GMX V2 does not fill your order inside your transaction. You submit an order into a vault, and a separate keeper network executes it a moment later against the oracle price. The <b>execution fee</b> attached to the order is what pays that keeper's gas — and it is charged whether the trade later makes or loses money, separate from the swap or position fee.",
    short: [
      { b: "The execution fee is the keeper's gas.", t: "GMX V2 orders are two-step: you create an order in the OrderVault and send an execution fee in the chain's native token (ETH on Arbitrum, AVAX on Avalanche) so a keeper can pay the gas to execute it." },
      { b: "It is on top of the trading fee.", t: "A swap pays a swap fee and a position pays a position fee (plus borrowing while open); the execution fee is a third, separate line that goes to the keeper." },
      { b: "Unused fee comes back.", t: "Only the gas the keeper actually spends is consumed; the remainder is refunded to the order's user, and a cancelled order returns the execution fee." }
    ],
    blocks: [
      {
        h: "How GMX V2 splits a trade's cost",
        table: {
          head: ["Fee", "Charged on", "Paid in", "Who gets it"],
          rows: [
            ["Execution fee", "Every create/update/cancel order", "ETH (Arbitrum) or AVAX", "The keeper that executes"],
            ["Swap fee", "A swap order's size", "The collateral token", "The GMX pool"],
            ["Position fee", "Opening and closing a position", "The collateral token", "The GMX pool"],
            ["Borrowing fee", "Open position, per hour", "The collateral token", "The GMX pool"],
            ["Price impact", "Order size vs. pool balance", "The collateral token", "The pool, positive or negative"]
          ]
        },
        code: {
          lines: [
            "// creating an order on GMX V2 (ethers v6, simplified)",
            "const fee = await exchangeRouter.creationFee(); // not this one",
            "const execFee = await exchangeRouter.estimateExecutionFee();",
            "",
            "await exchangeRouter.createOrder({",
            "  addresses: { receiver, cancellationReceiver: receiver,",
            "               callbackContract: ZeroAddress, uiFeeReceiver: ZeroAddress,",
            "               market, initialCollateralToken, swapPath: [] },",
            "  numbers: { sizeDeltaUsd, initialCollateralDeltaAmount,",
            "             acceptablePrice, triggerPrice, minOutputAmount,",
            "             executionFee: execFee, callbackGasLimit: 0 },",
            "  orderType: 2, // MarketIncrease",
            "  decreasePositionSwapType: 0,",
            "  isLong: true, shouldUnwrapNativeToken: false, referralCode: ethers.ZeroHash",
            "}, { value: execFee });",
            "",
            "// execFee is paid in ETH/AVAX with the tx; the keeper's",
            "// actual gas is deducted and the rest refunded to receiver"
          ]
        }
      },
      {
        h: "Why the fee looks bigger than a normal transaction",
        p: [
          "A plain swap sends one transaction and pays its own gas. A GMX V2 order pays gas twice: once for the transaction you send (to create the order) and once for the keeper's transaction (inside the execution fee). If the order is large or the market is busy, the keeper may also need more gas, and the estimate is built to cover the worst case.",
          "On top of that the swap fee, position fee and price impact are real costs of trading on an AMM-style pool. A round trip — open then close — pays two position fees and two execution fees, plus borrowing for the time held. On a small trade those fixed costs can dwarf the price move you are trading."
        ]
      },
      {
        h: "When you get the execution fee back",
        ul: [
          "<b>Unused execution fee.</b> After the keeper executes, the difference between the fee you sent and the gas actually used is refunded to the receiver wallet.",
          "<b>Cancelled order.</b> If the order is cancelled (price not acceptable, oracle stale, keeper could not execute), the execution fee is returned to the cancellation receiver.",
          "<b>Failed transaction.</b> If your create-order transaction itself reverts, the value you sent comes back in that transaction; you only pay the network gas of the revert.",
          "<b>Not the same as price impact.</b> Price impact is the pool-balance cost of your size; it depends on the opposite side of the pool and is separate from any fee."
        ]
      }
    ],
    faq: [
      { q: "Why does GMX V2 charge an execution fee if I already pay gas?", a: "Your transaction only creates the order. A separate keeper sends the transaction that executes it against the current oracle price and pays that transaction's gas; the execution fee you attach funds that keeper transaction." },
      { q: "Is the GMX execution fee refunded?", a: "The part not spent on the keeper's gas is refunded to your receiver wallet after the order executes, and the whole execution fee is returned if the order is cancelled. The gas spent on the keeper's transaction is not refunded." },
      { q: "Does a larger execution fee make my GMX order fill faster?", a: "It has to be enough to cover the keeper's gas at execution time; beyond that, GMX orders are executed as keepers process them and the fee is not a priority auction like Solana's priority fee." }
    ],
    links: [
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The price tolerance an order accepts when it is created and executed later." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "The pool that funds the position and collects the swap and position fees." },
      { h: "/glossary/order-book-dex.html", t: "Order-book DEX, defined", d: "How a perp venue that fills against a book differs from a pool-based GMX order." },
      { h: "/qa/crypto-dydx-v4-usdc-ibc-deposit.html", t: "dYdX v4 USDC deposit", d: "Getting collateral onto another perp venue whose chain has its own deposit rules." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "crypto-dydx-v4-usdc-ibc-deposit",
    group: "crypto",
    date: "2026-12-20",
    tag: "dYdX · IBC",
    question: "Why didn't my USDC deposit arrive on dYdX v4, or why does it say the IBC transfer failed?",
    shortQ: "dYdX v4 is its own Cosmos chain and takes USDC bridged over IBC from Noble, not an ERC-20 transfer from Ethereum or Arbitrum; a withdrawal from an exchange on the wrong network, a wrong channel or a missing memo leaves the funds off your trading account",
    title: "dYdX v4 USDC Deposit Missing or IBC Failed | AutoCat",
    desc: "The dYdX v4 chain takes USDC bridged over IBC from Noble via CCTP. A transfer from an exchange on the wrong network, a wrong channel or a bad memo is not credited to your trading account.",
    keywords: "dydx v4 usdc deposit not showing, dydx deposit missing, dydx v4 ibc transfer failed, dydx noble usdc, dydx chain deposit network, dydx withdraw usdc noble, dydx v4 subaccount deposit, dydx cctp deposit",
    lede: "dYdX v4 is not a contract on Ethereum: it is its own Cosmos SDK chain (dYdX Chain) where trading collateral is USDC arriving over IBC from Noble. That makes the deposit path different from every Ethereum perp: you do not send USDC to an ERC-20 contract, and an exchange withdrawal has to pick the dYdX or Noble network, not Arbitrum or Ethereum.",
    short: [
      { b: "Collateral arrives over IBC from Noble.", t: "The canonical path is USDC on Noble → IBC transfer to your dydx1 address; the dYdX front end bridges from Ethereum or other chains through CCTP and Noble for you." },
      { b: "An exchange withdrawal needs the right network.", t: "Withdrawing from Binance, Bybit or Coinbase to dYdX must use the dYdX (or Noble) network and the dydx1 address; an Arbitrum or Ethereum ERC-20 withdrawal cannot land on the chain." },
      { b: "Check the subaccount and the memo.", t: "Funds land in subaccount 0 by default; a deposit routed with a memo for another subaccount, or a transfer that skipped the IBC hop, has to be traced on the explorer and routed back." }
    ],
    blocks: [
      {
        h: "The three legs of a dYdX v4 deposit",
        p: [
          "USDC starts on Ethereum (or another chain). Circle's CCTP burns it there and mints native USDC on Noble, which is an IBC-enabled Cosmos chain that is a member of Circle's ecosystem. A second step transfers that USDC from Noble to dYdX Chain over IBC, where it is credited to your dydx1 subaccount as collateral.",
          "The dYdX front end hides all three legs behind a deposit button. The failure people hit is doing only the first leg themselves: bridging USDC to Noble and stopping, or withdrawing to the dYdX address on a network the exchange does not even support because the address looks bech32 rather than hex."
        ],
        code: {
          lines: [
            "// addresses look like:",
            "// dYdX Chain:  dydx1...   (your trading account / subaccount 0)",
            "// Noble:       noble1...  (intermediate chain)",
            "// Ethereum:    0x...      (source)",
            "",
            "// canonical deposit flow:",
            "// 1. USDC -> CCTP burn on source chain (or any bridge to Noble)",
            "// 2. USDC minted on Noble (noble1... address)",
            "// 3. IBC transfer Noble -> dYdX Chain, receiver = your dydx1...",
            "",
            "// to trace a missing deposit:",
            "// - check the source tx on the chain explorer",
            "// - check minted USDC on Noble for your address",
            "// - check the IBC transfer status on Mintscan / Ping.pub",
            "// - funds on Noble can still be IBC-transferred to dYdX"
          ]
        }
      },
      {
        h: "Where each mistake leaves the money",
        table: {
          head: ["What you did", "Where the funds are", "How to recover"],
          rows: [
            ["Withdrew on Arbitrum or Ethereum to a 0x address", "Still on that chain (dYdX addresses are dydx1, not 0x)", "Use the dYdX Bridge Portal from that chain with the right wallet"],
            ["Bridged USDC to Noble and stopped", "On Noble at your noble1 address", "IBC-transfer it from Noble to your dydx1 address"],
            ["Sent to a dydx1 address from a chain without IBC support", "The sending chain never processed it (unsupported network)", "Contact the exchange's support with the tx id"],
            ["IBC transfer timed out", "Refunded to the sender on the source chain after the timeout", "Check the source address balance; the refund is automatic"],
            ["Deposit credited to subaccount 0, not the one you traded in", "Subaccount 0", "Transfer between subaccounts inside the dYdX UI"]
          ]
        }
      },
      {
        h: "Withdrawing back out",
        p: [
          "The withdrawal runs the path in reverse: dYdX → Noble over IBC → CCTP to Ethereum (or the portal's supported chain). A withdrawal to an exchange must use the exchange's dYdX or Noble deposit address if it lists one; sending to an address on the wrong network strands the USDC.",
          "Because dYdX v4 is a Cosmos chain, the address is a bech32 string starting with <code>dydx1</code>. An exchange withdrawal screen that only accepts 0x addresses does not support dYdX Chain — in that case bridge through the official portal to a chain the exchange supports, then withdraw."
        ]
      }
    ],
    faq: [
      { q: "Can I send USDC from MetaMask directly to dYdX v4?", a: "Not as an ERC-20 transfer. dYdX v4 is its own chain with dydx1 addresses. Use the dYdX Bridge Portal, which bridges USDC from Ethereum or another chain through CCTP and Noble and credits your dYdX account." },
      { q: "Why did my exchange withdrawal to dYdX not arrive?", a: "Most likely the exchange does not support a direct dYdX Chain withdrawal or you picked a network like Arbitrum. Exchanges usually require a bridge through a supported chain to get USDC onto dYdX." },
      { q: "What is a subaccount on dYdX v4?", a: "A numbered trading account inside the same dydx1 address. Your collateral sits in a subaccount (0 is the default); moving funds between subaccounts is an on-chain transaction within dYdX. The bridge credits subaccount 0." }
    ],
    links: [
      { h: "/qa/crypto-cosmos-ibc-timeout-refund.html", t: "Cosmos IBC timeout refund", d: "What happens when an IBC transfer does not finish in time and where the refund goes." },
      { h: "/qa/crypto-usdc-erc20-vs-native-bridge.html", t: "USDC.e vs native USDC bridge", d: "Why the same ticker can be a different token on each chain." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a burn-and-mint bridge moves stablecoins between chains." },
      { h: "/qa/crypto-circle-cctp-attestation-pending.html", t: "Circle CCTP attestation pending", d: "The attestation wait behind a CCTP deposit that has not minted yet." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "crypto-ethena-usde-cooldown-7-days",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethena · USDe",
    question: "Why does Ethena USDe redemption take 7 days, and can I get out sooner?",
    shortQ: "Redeeming USDe directly with Ethena starts a cooldown of about seven days while the backing stables and hedge are unwound; until it finishes the claim sits as a pending withdrawal, while selling USDe on a DEX is immediate at the market price",
    title: "Ethena USDe 7-Day Cooldown: Why and How to Exit | AutoCat",
    desc: "Redeeming USDe directly with Ethena starts a cooldown of roughly seven days while the backing is unstaked. Selling USDe on a DEX is immediate but at the market price and pool depth.",
    keywords: "ethena usde cooldown, usde redeem 7 days, ethena usde withdrawal pending, usde unstake sUSDe cooldown, ethena usde redemption time, usde instant redeem, ethena cooldown period, susde unstake time",
    lede: "USDe is Ethena's synthetic dollar, backed by staked Ethereum, perpetual hedges and short-dated stables rather than a bank account. When you redeem USDe straight to Ethena's facility, it does not send dollars immediately: it starts a cooldown of about seven days while the backing is unwound. That delay is the cost of getting par; a DEX sale skips the queue but takes the market's price.",
    short: [
      { b: "Direct redemption has a cooldown.", t: "Ethena's redeem and unstake flows place a request in a roughly seven-day cooldown; when it ends you claim the USDC or USDT backing the USDe you sent." },
      { b: "A DEX sale is immediate.", t: "USDe trades on Curve, Uniswap and other pools; selling there pays out in the same block, at a price that can be below $1 when the market is stressed." },
      { b: "sUSDe follows the same clock.", t: "sUSDe is the staked wrapper; unstaking it to USDe and redeeming both run through the cooldown, and only one of them may be active at a time."
      }
    ],
    blocks: [
      {
        h: "Why unwinding takes days",
        p: [
          "USDe's backing is not idle cash. Part is liquid stables, part is staked ETH (or liquid staking tokens) and part is a short perpetual hedge that has to be closed in size. Selling size into those markets at once would move them against the protocol, so Ethena processes redemptions through a cooldown and unwinds the backing at a controlled pace.",
          "During the cooldown the request is recorded on-chain and the USDe is held by the redemption contract. When the cooldown expires you claim the underlying stablecoin; if you do not claim immediately it waits for you, and while it waits it earns no yield."
        ],
        code: {
          lines: [
            "// direct redeem (Ethena app) - simplified flow",
            "// 1. approve the redemption contract for USDe",
            "// 2. request redeem(amount) -> cooldown starts (~7 days)",
            "// 3. after cooldown: claim() -> USDC or USDT to your wallet",
            "",
            "// sUSDe path:",
            "// unstake sUSDe -> USDe (also subject to cooldown)",
            "// then the USDe redemption cooldown",
            "// check the app for the current cooldown duration",
            "",
            "// instant exit: sell USDe/sUSDe on a DEX pool at market price",
            "// price = pool ratio, not guaranteed $1.00"
          ]
        }
      },
      {
        h: "The three exits compared",
        table: {
          head: ["Route", "Time", "Price", "When it makes sense"],
          rows: [
            ["Redeem with Ethena", "~7-day cooldown + claim", "Par (the backing amount)", "You can wait and want the full dollar value"],
            ["Sell USDe on a DEX", "Seconds", "Market price (can be < $1)", "You need out now, or the premium covers the gap"],
            ["Sell sUSDe on a DEX", "Seconds", "Market price of sUSDe", "You hold the staked wrapper and want liquidity now"],
            ["Hold through a stress event", "—", "Risks depeg", "Only if you accept the protocol's collateral risk"]
          ]
        }
      },
      {
        h: "What to watch if you are in the queue",
        ul: [
          "<b>Do not start a second request.</b> Submitting again does not speed up the first; it can split the queue and confuse which claim is ready.",
          "<b>Claim after the cooldown.</b> A finished cooldown does not pay itself; open the Ethena app and claim the withdrawal to your wallet.",
          "<b>Check the pool price before choosing.</b> If USDe is trading at $0.99 on a deep pool, selling loses 1% but is instant; the cooldown costs time, not a fee.",
          "<b>Cooldown duration is a setting.</b> Ethena has changed the cooldown length before; read the current number in the app rather than relying on an old screenshot."
        ]
      }
    ],
    faq: [
      { q: "Is the Ethena cooldown exactly seven days?", a: "It has been about seven days for direct USDe redemptions, but it is a protocol parameter and can be adjusted. Check the current cooldown shown in the Ethena app before counting on a date." },
      { q: "Can I sell USDe instantly without the cooldown?", a: "Yes, on a DEX pool. The sale settles in one transaction at the market price, which can be slightly below or above $1 depending on the pool; the cooldown only applies to redeeming directly with Ethena at par." },
      { q: "Does the cooldown apply to sUSDe too?", a: "Yes. Unstaking sUSDe to USDe goes through its own cooldown, and redeeming that USDe with Ethena starts the redemption cooldown. Selling sUSDe on a DEX avoids both for a market price." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What USDe's backing and the staked wrapper count as value." },
      { h: "/qa/crypto-stablecoin-depeg-curve-slippage.html", t: "Stablecoin depeg and curve slippage", d: "What a stressed $1 stablecoin does to a pool's price and your exit." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The gap between the $1 peg and the price a DEX sale actually gets." },
      { h: "/dev/slippage-calculator.html", t: "Slippage & price impact calculator", d: "Estimate what selling your USDe size into a pool would return." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "crypto-makerdao-sky-usds-upgrade",
    group: "crypto",
    date: "2026-12-20",
    tag: "MakerDAO · Sky",
    question: "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
    shortQ: "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at 1:24,000, while a DEX swap or an sDAI conversion at the savings rate gives a different number",
    title: "DAI to USDS Upgrade on Sky: How It Works | AutoCat",
    desc: "Sky (MakerDAO's rebrand) lets you convert DAI to USDS and sDAI to sUSDS through its official converter at 1:1. A DEX swap or sDAI conversion at the savings rate explains a number that is not 1:1.",
    keywords: "makerdao sky usds upgrade, dai to usds, convert dai usds, mkr to sky 24000, sdai to usds rate, sky money migration, usds converter, makerdao rebrand usds",
    lede: "MakerDAO became Sky, and its old tokens were given upgraded versions: DAI became USDS, the savings token sDAI became sUSDS, and MKR converts to SKY. The conversion is a contract call, not a trade, and the rate depends on which token you are holding — DAI converts 1:1, sDAI converts at its accumulated savings rate, and MKR has its own fixed ratio.",
    short: [
      { b: "DAI → USDS is 1:1.", t: "Sky's official migration contract swaps each DAI for one USDS, and one sDAI for sUSDS at the sDAI exchange rate, with no market price involved." },
      { b: "MKR → SKY is 1:24,000.", t: "One MKR converts to 24,000 SKY through the official converter; a DEX trade of MKR for SKY follows the market and can give a different amount." },
      { b: "DEX swaps are not the migration.", t: "Buying USDS with DAI on a DEX is a trade at the pool price — usually close to $1 but not guaranteed — while the converter is the fixed-rate official path." }
    ],
    blocks: [
      {
        h: "What converts to what",
        table: {
          head: ["Old token", "New token", "Official rate", "Where"],
          rows: [
            ["DAI", "USDS", "1 DAI = 1 USDS", "Sky migration contract on Ethereum"],
            ["sDAI", "sUSDS", "1 sDAI = 1 sUSDS (at the DSR exchange rate)", "Sky migration contract"],
            ["MKR", "SKY", "1 MKR = 24,000 SKY", "Sky migration contract"],
            ["USDS held", "sUSDS", "Deposit into the Sky Savings Rate", "Sky app (not a migration)"]
          ]
        },
        code: {
          lines: [
            "// the official path is app.sky.money -> Upgrade",
            "// 1. connect the wallet that holds DAI / sDAI / MKR",
            "// 2. approve the migration contract",
            "// 3. call upgrade: DAI -> USDS at 1:1",
            "//           sDAI -> sUSDS at the sDAI exchange rate",
            "//           MKR  -> SKY at 1 : 24,000",
            "",
            "// check the contract and token addresses on the Sky app;",
            "// do not paste an address from a DM or a search advert.",
            "",
            "// a DEX swap DAI -> USDS is a normal trade:",
            "// amountOut = pool price x amountIn - fee - price impact"
          ]
        }
      },
      {
        h: "Why the number on screen was not 1:1",
        p: [
          "Converting sDAI gives more USDS than the sDAI amount because sDAI is worth more than 1 DAI: its value has grown with the Dai Savings Rate. The converter gives sUSDS at that rate, not at a raw 1:1 token count. If you expected 1 sDAI to give 1 USDS, the rate is the explanation.",
          "A DEX swap of DAI for USDS, or of MKR for SKY, is a trade against a pool: the amount out is the pool's price times the amount in minus fee and price impact. The official converter is the only place the fixed rate applies. If you swapped on a DEX during a volatile moment you get the market's number, which may be above or below the official ratio."
        ]
      },
      {
        h: "After the upgrade",
        ul: [
          "<b>USDS replaces DAI's role.</b> USDS is the Sky stablecoin backed by the same vaults and reserves; DAI can still exist and convert, but new features are built around USDS.",
          "<b>Savings moved to sUSDS.</b> The Dai Savings Rate is now the Sky Savings Rate paid to sUSDS; depositing USDS into sUSDS is a deposit, not a migration.",
          "<b>SKY is the governance token.</b> Staking SKY covers the same governance role MKR had, at the converted amount.",
          "<b>Check the app's contract.</b> Only convert through the official Sky app or its published contract; lookalike “upgrade” sites are a common phishing target."
        ],
        warn: "There is no deadline that makes DAI vanish and no website that will “unlock” your upgrade for a fee. An upgrade is a contract call you sign yourself in your wallet."
      }
    ],
    faq: [
      { q: "Is 1 DAI always worth exactly 1 USDS?", a: "Through Sky's official converter yes — 1 DAI upgrades to 1 USDS. On a DEX the amount is the pool price and can differ slightly; sDAI converts to sUSDS at its savings-rate exchange value, not one token for one token." },
      { q: "How much SKY do I get for my MKR?", a: "One MKR converts to 24,000 SKY through the official migration contract. A DEX trade of MKR for SKY follows the market, so it can give a different amount and adds slippage." },
      { q: "Do I have to upgrade my DAI?", a: "No deadline forces it, but the ecosystem's new features and savings products are built for USDS and sUSDS. If you keep DAI you still hold a convertible token, not a lost one." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "The vaults and reserves behind the DAI / USDS stablecoin." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How USDS extends to other chains through Sky's bridge." },
      { h: "/qa/crypto-stablecoin-depeg-curve-slippage.html", t: "Stablecoin depeg and curve slippage", d: "What moves a $1 stablecoin off par in a pool." },
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Revoke an unlimited token approval", d: "Why the migration contract approval should be limited and can be revoked afterwards." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "crypto-curve-3pool-imbalance-slippage",
    group: "crypto",
    date: "2026-12-20",
    tag: "Curve · 3pool",
    question: "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
    shortQ: "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along that side, so a one-sided trade moves the price well past the 0.01% base fee",
    title: "Curve 3pool Imbalance and Slippage: What to Expect | AutoCat",
    desc: "Curve's 3pool charges low slippage only while its three stables are balanced. When one coin fills the pool, one-sided swaps pay the imbalance penalty, which can dwarf the 0.01% base fee.",
    keywords: "curve 3pool imbalance, curve 3pool slippage, curve 3pool fee, curve stable swap slippage, curve 3pool depeg, usdc usdt dai pool imbalance, curve 3pool price impact, curve stablecoin swap high slippage",
    lede: "Curve's 3pool holds DAI, USDC and USDT and prices them with the StableSwap invariant instead of a constant-product curve. The promise is a 0.01% fee and almost no slippage for a swap between stables — but only while the three balances are close to their targets. When users have piled one stable into the pool, the math tilts the price against the crowded side, and a swap can cost far more than the fee.",
    short: [
      { b: "The fee is flat, slippage is not.", t: "3pool charges a 0.01% swap fee, but the StableSwap invariant adds a slippage term that grows as the pool's balances move away from their target ratio." },
      { b: "The crowded side pays.", t: "If USDC is oversupplied in the pool, selling more USDC for DAI or USDT pays a bigger slippage; the scarce stable is expensive to buy and cheap to sell." },
      { b: "A depeg turns into slippage.", t: "When one stable trades below $1 outside the pool, traders dump it into 3pool and the imbalance grows, so a later swap pays both the depeg and the slippage." }
    ],
    blocks: [
      {
        h: "How the imbalance shows up in a quote",
        p: [
          "3pool has three token balances and a target ratio of roughly one third each. The invariant is flat near the target — that is what makes a stable swap cheap — and steepens as one balance grows. A 100,000 USDC → USDT swap in a balanced pool returns nearly 100,000 USDT minus the 0.01% fee; the same swap when USDC is 60% of the pool returns noticeably less, and the difference is the slippage the quote shows.",
          "The pool also publishes a <b>virtual price</b> for its LP token, which is the value of one LP share relative to the pool's initial $1. When the pool collects fees, the virtual price rises; it is a check on the pool's value, not the price of a swap."
        ],
        code: {
          lines: [
            "// Curve 3pool quote (simplified via the on-chain view method)",
            "// pool: 0xbEbc44782C7dB0a1A60Cb6fe97d0b483032FF1C7",
            "// coins: [DAI, USDC, USDT]",
            "",
            "const quote = await pool.get_dy(0, 1, amountIn);",
            "// 1 USDC -> USDT, balanced pool: ~0.9999 USDT",
            "// same trade, USDC oversupplied: below 0.999",
            "",
            "// compare the fee to the total loss:",
            "const fee = amountIn * 0.0001; // 0.01%",
            "const slippage = amountIn - quote;",
            "console.log({ fee, slippage, totalLossPct: slippage / amountIn * 100 });",
            "",
            "// a large totalLossPct is imbalance, not the fee"
          ]
        }
      },
      {
        h: "What causes the pool to become imbalanced",
        table: {
          head: ["Cause", "Which side gets heavy", "Effect on your swap"],
          rows: [
            ["A stable depegs on other venues", "The depegged stable is dumped into 3pool", "Selling the depegged coin pays a big slippage; buying it is cheap"],
            ["Large one-sided deposits or withdrawals", "The deposited coin fills its side", "Swapping that coin out pays more slippage"],
            ["Yield chasing", "Users withdraw one stable to earn elsewhere", "The withdrawn stable becomes scarce and expensive in the pool"],
            ["Normal arbitrage", "Small imbalance restored quickly", "Little effect; the fee dominates"]
          ]
        }
      },
      {
        h: "What to do before a large stable swap",
        ul: [
          "<b>Read the quote's total loss, not just the fee.</b> The difference between amount in and <code>get_dy</code> is fee plus slippage; if it is more than a few basis points the pool is imbalanced.",
          "<b>Split or wait.</b> A smaller trade suffers less slippage, and arbitrageurs usually push the pool back toward balance within hours unless a depeg is real.",
          "<b>Compare pools.</b> A stable can also swap on Uniswap v3, a Curve metapool or a different Curve pool; the best price is not always 3pool.",
          "<b>If one coin has depegged, check what you are selling.</b> Selling the healthy coin to buy the depegged one can look cheap but carries the depeg risk; the pool is showing that risk in its price."
        ]
      }
    ],
    faq: [
      { q: "What is the fee on Curve 3pool?", a: "3pool's base swap fee is 0.01% (1 basis point). The number the quote actually charges can be higher because of imbalance slippage, which is not a fee but the price impact of the pool's current balances." },
      { q: "Why does a balanced pool give almost no slippage?", a: "StableSwap is designed to behave like a constant-sum curve near the target balance, so a small swap between stables trades at nearly 1:1 with only the fee. Away from the target the curve steepens sharply." },
      { q: "Should I avoid 3pool when it is imbalanced?", a: "For a large swap, check the quote against another pool — an imbalanced 3pool can still be the cheapest route for some pairs, but a fair comparison needs the total loss, not just the fee." }
    ],
    links: [
      { h: "/dev/slippage-calculator.html", t: "Slippage & price impact calculator", d: "Put your trade size against pool depth and see the price impact before signing." },
      { h: "/qa/crypto-stablecoin-depeg-curve-slippage.html", t: "Stablecoin depeg and curve slippage", d: "What a stressed stablecoin does to a Curve pool's price." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "Why the gap between price and execution grows with size and imbalance." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "How an AMM invariant sets the price of a swap." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "crypto-1inch-fusion-order-expired",
    group: "crypto",
    date: "2026-12-20",
    tag: "1inch · Fusion",
    question: "Why did my 1inch Fusion order expire or not get filled?",
    shortQ: "A 1inch Fusion order is a gasless intent a market maker fills within an auction window; if no resolver can fill it at a profit inside your slippage and deadline, the order expires unfilled and costs no gas",
    title: "1inch Fusion Order Expired or Unfilled: Why | AutoCat",
    desc: "1inch Fusion lets resolvers fill your swap inside an auction expiring in minutes. An order stays unfilled when price moves past your limit, liquidity is thin or the deadline is too short.",
    keywords: "1inch fusion order expired, 1inch fusion not filled, 1inch fusion failed, 1inch gasless swap expired, 1inch resolver, 1inch fusion slippage, 1inch fusion vs classic, 1inch order deadline",
    lede: "1inch Fusion is a gasless swap: instead of you sending a transaction, you sign an order and a competition of resolvers tries to fill it during a short auction. If nobody can fill it profitably within your limit, the order simply expires. “Expired” is not a failed transaction — no gas was spent on-chain — but it means your swap did not happen.",
    short: [
      { b: "Fusion is an off-chain order.", t: "You sign an order with a limit price and a deadline; resolvers fill it on-chain and pay the gas themselves, taking the spread between your limit and the fill as their reward." },
      { b: "The auction is short.", t: "The order is live only for the preset auction window (minutes). If the price does not let a resolver beat your minimum, nothing fills before the deadline and the order expires." },
      { b: "Nothing is charged when it expires.", t: "A gasless order that is never filled costs no gas and no 1inch fee; you only need to approve the token if you have not already given the router an allowance." }
    ],
    blocks: [
      {
        h: "What a resolver needs to fill your order",
        p: [
          "A resolver is a market maker with its own liquidity and gas strategy. When your Fusion order appears, the resolver compares your limit against the market: if it can buy the token cheaper than your limit, fill your order, and keep the difference after gas and its own fee, it will. If your limit is below the market or the pool is too thin to fill without moving the price, it waits for a better moment that never comes before the deadline.",
          "The order carries your slippage (the gap from the reference quote), the auction duration and a deadline. The shorter the auction, the less time a resolver has to find a route; the tighter the slippage, the fewer fills clear your minimum."
        ],
        code: {
          lines: [
            "// what a Fusion order contains (conceptually):",
            "{",
            "  makerAsset: USDC,",
            "  takerAsset: SOL_OR_ERC20,",
            "  makerAmount: 1000e6,          // sell",
            "  takingAmount: ...,             // min receive (limit)",
            "  makerTraits: { auctionStart, auctionEnd, nonce },",
            "  signature: '0x...'             // signed by your wallet",
            "}",
            "",
            "// status outcomes:",
            "// - filled:         a resolver executed it",
            "// - expired:        auction ended with no fill",
            "// - cancelled:      you cancelled the order",
            "// no gas is spent by you on an expired order"
          ]
        }
      },
      {
        h: "Why your order did not fill",
        table: {
          head: ["Reason", "What it looks like", "What to change"],
          rows: [
            ["Price moved past your limit", "Order sits until deadline, then expired", "Widen slippage or re-quote when the market is calmer"],
            ["Auction window too short", "Instant expire on a volatile pair", "Use a longer Fusion preset or the classic swap"],
            ["Thin liquidity / huge size", "Resolvers cannot route the size at your limit", "Split the order or lower the size"],
            ["Token not approved", "Wallet asks for an approval and the order never starts", "Approve the token (best a limited amount)"],
            ["Network busy / gas high", "Resolvers need a bigger spread", "Wait, or use a route with lower gas"]
          ]
        }
      },
      {
        h: "Fusion or the classic swap",
        p: [
          "Fusion is convenient when you want a gasless, MEV-protected fill and are willing to sign an order instead of sending a transaction. A classic 1inch swap sends one transaction yourself: it pays gas and can be seen in the mempool, but it fills at the quote it returns rather than waiting for a resolver.",
          "If a Fusion order expires, check whether you have a standing token approval to the 1inch router. The approval is the only state left behind by an expired order; it is safe to keep a limited allowance and revoke it later if you stop using 1inch."
        ]
      }
    ],
    faq: [
      { q: "Do I lose gas when a 1inch Fusion order expires?", a: "No. Fusion is gasless for the maker: the resolver pays the gas of the fill. An expired order simply did not execute, and the only on-chain cost is any approval you gave the router before the order." },
      { q: "Why does 1inch Fusion keep expiring on a new token?", a: "A new token's price moves faster than the auction window and resolvers cannot fill inside your slippage at a profit. Try a wider slippage, a longer auction, a smaller size, or the classic swap." },
      { q: "Can I cancel a Fusion order after signing?", a: "Yes, an unfilled Fusion order can be cancelled off-chain from the 1inch UI before a resolver fills it. Cancelling costs no gas; the order simply ends." }
    ],
    links: [
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator, defined", d: "How an aggregator splits a swap across pools and where a resolver fits in." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The tolerance that decides whether a resolver can clear your limit." },
      { h: "/glossary/mev-sandwich.html", t: "MEV sandwich, defined", d: "Why a private, resolver-filled order avoids the public mempool." },
      { h: "/qa/crypto-uniswapv2router-expired-deadline.html", t: "Uniswap EXPIRED deadline", d: "The other kind of expired swap — a transaction that reverted on-chain." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "crypto-cowswap-mev-protection-pending",
    group: "crypto",
    date: "2026-12-20",
    tag: "CoW Swap · MEV",
    question: "Why is my CoW Swap order pending so long, and is it stuck?",
    shortQ: "A CoW Swap order rests off-chain and is settled in a batch auction when a solver matches it; pending means no solver has settled it yet at your limit, and you can cancel for free until it is filled",
    title: "CoW Swap Order Pending Too Long: What It Means | AutoCat",
    desc: "CoW Swap is an intent-based batch auction: your signed order waits off-chain until a solver includes it in a settlement. A pending order is not a stuck transaction; you can cancel it for free.",
    keywords: "cowswap order pending, cow swap stuck pending, cowswap order not filled, cowswap cancel order, cow swap mev protection, cowswap validto expired, cowswap solver, cowswap pending too long",
    lede: "CoW Swap does not send a swap transaction on your behalf. You sign an order off-chain and it joins CoW Protocol's auction, where solvers compete to settle a batch of orders at the best prices. Your order stays <b>pending</b> until a solver includes it in a settlement. That wait is normal, and unlike a pending Ethereum transaction it costs no gas and can be cancelled for free.",
    short: [
      { b: "Pending is off-chain, not on-chain.", t: "A pending CoW Swap order is waiting in the order book, not in the mempool. No gas is spent until a solver settles it, and no wallet transaction is blocking anything." },
      { b: "A solver settles at your limit.", t: "Your order has a limit price (quote minus slippage) and a valid-to date; a solver includes it only when it can fill at or better than your limit inside a batch." },
      { b: "Free to cancel.", t: "A signed cancellation or the UI's cancel button removes an unfilled order at no cost; once a solver has settled it, it is final." }
    ],
    blocks: [
      {
        h: "How a CoW Swap order gets filled",
        p: [
          "The order is signed off-chain with your wallet and posted to CoW Protocol's order book. Every few seconds a new auction runs: solvers look at the open orders, find matching liquidity, and submit a settlement transaction that executes a batch of trades at once. If your order cannot be included at a price better than your limit, it stays open for the next auction.",
          "The valid-to timestamp is the order's deadline. Until then it can be filled at any time; after it, the order expires. Unlike an AMM swap, there is no “failed transaction” — a mismatch simply means no settlement includes the order."
        ],
        code: {
          lines: [
            "// a CoW Swap order (off-chain, signed by the maker):",
            "{",
            "  sellToken: '0x...', buyToken: '0x...',",
            "  sellAmount: '1000000', buyAmount: '...', // limit price",
            "  validTo: 1790000000,                       // deadline",
            "  feeAmount: '0',",
            "  kind: 'sell', partiallyFillable: false,",
            "  signature: '0x...'",
            "}",
            "",
            "// status from the CoW API:",
            "// GET https://api.cow.fi/mainnet/api/v1/orders/<uid>",
            "// { status: 'open' | 'fulfilled' | 'cancelled' | 'expired' }",
            "",
            "// cancel off-chain: sign a cancellation for the order uid"
          ]
        }
      },
      {
        h: "Why a pending order stays pending",
        table: {
          head: ["Reason", "What it means", "Fix"],
          rows: [
            ["Limit is below the current market", "No solver can beat your buyAmount", "Cancel and re-order with a fresh quote"],
            ["Large size against thin pools", "A solver cannot fill it without moving the price past your limit", "Split the order into smaller pieces"],
            ["Partly fillable order", "Fills piece by piece as liquidity appears", "Wait, or set partiallyFillable off for a single fill"],
            ["Gas spike on the chain", "Settlement costs more than the solver's gain", "Wait or widen the limit slightly"],
            ["Valid-to passed", "Order expires and is dropped", "Place a new order"]
          ]
        }
      },
      {
        h: "Why CoW Swap is called MEV-protected",
        p: [
          "Because the order is not in the public mempool, there is nothing for a searcher to sandwich: the solver settles the batch and your trade fills at or above your limit. That protection is the point of the batch auction, and it holds whether the order is pending for ten seconds or ten minutes.",
          "If the order is pending longer than you expect, check the limit and the size first rather than sending a second order. Two overlapping orders can both fill, doubling the position you intended."
        ]
      }
    ],
    faq: [
      { q: "Is a pending CoW Swap order costing me gas?", a: "No. A CoW Swap order is signed off-chain; the solver pays the gas of the settlement. A pending order costs nothing, and a cancelled order costs nothing either until it is settled." },
      { q: "How long does a CoW Swap order take?", a: "Often seconds once a solver can include it, but it can stay pending for minutes or until its valid-to deadline if the price has moved past your limit or the size is large. It fills only when a solver can beat your limit." },
      { q: "Can I cancel a pending CoW Swap order?", a: "Yes. Sign the cancellation in the CoW Swap UI (or a signed cancellation message) and the order is removed at no gas cost. An order that has already been settled in a batch cannot be cancelled." }
    ],
    links: [
      { h: "/glossary/mev-sandwich.html", t: "MEV sandwich, defined", d: "The attack a private, batch-settled order avoids." },
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator, defined", d: "How routes are compared and how a solver differs from a router." },
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order vs market order", d: "Why a resting order can wait indefinitely for its price." },
      { h: "/qa/crypto-1inch-fusion-order-expired.html", t: "1inch Fusion order expired", d: "The same off-chain intent model on another aggregator." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "crypto-polymarket-usdc-e-vs-native",
    group: "crypto",
    date: "2026-12-20",
    tag: "Polymarket · USDC",
    question: "Why can't I deposit to Polymarket with native USDC, or why must I use USDC.e?",
    shortQ: "Polymarket settles on Polygon in bridged USDC.e, not Circle's native USDC; a deposit sent as native USDC or on another chain is not collateral until it is bridged or swapped into USDC.e",
    title: "Polymarket USDC vs USDC.e: Why Deposits Fail | AutoCat",
    desc: "Polymarket settles on Polygon in bridged USDC.e. Deposits sent as Circle's native USDC or on Ethereum, Base or Solana do not become trading collateral until converted to USDC.e.",
    keywords: "polymarket usdc vs usdc.e, polymarket deposit usdc not showing, polymarket usdc.e collateral, polymarket native usdc, polymarket deposit wrong token, polymarket polygon usdc, polymarket balance not updating, polymarket withdraw usdc",
    lede: "Polymarket is a prediction market that runs on Polygon and settles its markets in USDC. The catch is which USDC: the collateral contract expects the bridged <b>USDC.e</b> token on Polygon, not Circle's newer native USDC. A deposit of native USDC — or a deposit sent on Ethereum, Base or Solana — can arrive on-chain and still not show as tradable balance until it is converted.",
    short: [
      { b: "Polymarket uses USDC.e on Polygon.", t: "The collateral is the bridged USDC token at 0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174 on Polygon, not native USDC at 0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359." },
      { b: "The network matters too.", t: "Sending USDC on Ethereum, Arbitrum, Base or Solana to a Polymarket address does not land on Polygon; use Polymarket's own deposit flow or bridge on Polygon." },
      { b: "The bridge converts for you.", t: "Polymarket's deposit bridge accepts USDC from several chains and delivers USDC.e on Polygon; using it avoids having to find the right token yourself." }
    ],
    blocks: [
      {
        h: "Two USDC tokens on one chain",
        table: {
          head: ["Token", "Contract on Polygon", "What it is", "Polymarket collateral?"],
          rows: [
            ["USDC.e (bridged)", "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174", "USDC bridged from Ethereum before native USDC launched", "Yes"],
            ["Native USDC", "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", "Circle's native issue on Polygon", "No — convert to USDC.e first"],
            ["USDC on Ethereum / Base / Solana", "other chains", "Same ticker, another chain", "No — bridge or deposit via Polymarket"]
          ]
        },
        code: {
          lines: [
            "// check which token a balance is on Polygon:",
            "// USDC.e:   0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
            "// native:   0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359",
            "",
            "// in a wallet on Polygon, both can show as USDC;",
            "// read the contract address of the token you hold.",
            "",
            "// to convert native USDC to USDC.e:",
            "// - swap on a Polygon DEX (check the pool has both tokens)",
            "// - or deposit native USDC through Polymarket's bridge,",
            "//   which handles the conversion for you",
            "",
            "// never send USDC from another chain straight to the",
            "// USDC.e contract address"
          ]
        }
      },
      {
        h: "Where a stuck deposit is",
        p: [
          "If you sent native USDC on Polygon to your Polymarket wallet, the tokens are in your proxy wallet on Polygon as native USDC — they are not lost, but Polymarket's balance shows only USDC.e collateral. Swap them to USDC.e on a Polygon DEX from that wallet or use Polymarket's deposit converter.",
          "If you sent USDC on another chain to a Polymarket address, the funds are on that chain in your wallet, not on Polygon. Bridge them to Polygon as USDC.e through a bridge or Polymarket's deposit flow; a cross-chain bridge that outputs native USDC needs a second swap on Polygon."
        ]
      },
      {
        h: "Depositing without the confusion",
        ul: [
          "<b>Use Polymarket's deposit button.</b> It shows the address, the network and the token it expects; the bridge handles the conversion from other chains.",
          "<b>On Polygon, hold USDC.e.</b> Check the contract address in your wallet before sending, not just the ticker.",
          "<b>Withdrawals come out in USDC.e on Polygon.</b> If you want another chain or native USDC, bridge or swap after the withdrawal.",
          "<b>Never send from another chain directly to the collateral contract.</b> A transfer to a contract you do not control is not recoverable by support."
        ]
      }
    ],
    faq: [
      { q: "What token does Polymarket use on Polygon?", a: "Bridged USDC (USDC.e) at 0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174. Polymarket's balance counts that token as collateral; native USDC must be converted to USDC.e before it can trade." },
      { q: "Did I lose my USDC if Polymarket doesn't show it?", a: "Usually not. Native USDC deposited on Polygon sits in your proxy wallet and can be swapped; USDC sent on another chain is on that chain. Neither is visible as collateral until it becomes USDC.e on Polygon." },
      { q: "Can I withdraw USDC to Ethereum or Solana?", a: "Withdrawing takes out USDC.e on Polygon. From there Polymarket's withdrawal bridge or a cross-chain bridge can move it to another chain and convert to native USDC, at bridge fees and wait times." }
    ],
    links: [
      { h: "/qa/crypto-usdc-erc20-vs-native-bridge.html", t: "USDC.e vs native USDC bridge", d: "Why the same USDC ticker is a different contract on each chain." },
      { h: "/qa/crypto-polygon-matic-pol-migration-stuck.html", t: "Polygon POL migration stuck", d: "The other Polygon token change people run into in a wallet." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How USDC moves between chains and which token comes out." },
      { h: "/qa/crypto-solana-to-base-usdc-cctp.html", t: "Solana to Base USDC with CCTP", d: "Moving native USDC between chains through Circle's burn-and-mint bridge." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "crypto-zksync-era-withdrawal-delay",
    group: "crypto",
    date: "2026-12-20",
    tag: "zkSync Era · Bridge",
    question: "Why does a zkSync Era withdrawal to Ethereum take hours or days?",
    shortQ: "A zkSync Era withdrawal must wait for the L2 batch to be proven and executed on Ethereum, which can take hours to about a day; after that a separate claim transaction on L1 pays gas to release the funds",
    title: "zkSync Era Withdrawal Delay: How Long, and Why | AutoCat",
    desc: "Moving ETH or tokens from zkSync Era to Ethereum requires the L2 state to finalize on L1. The standard withdrawal takes hours to about a day, and a final claim transaction costs L1 gas.",
    keywords: "zksync era withdrawal how long, zksync withdrawal delay, zksync era bridge withdrawal stuck, zksync finalize withdrawal gas, zksync era l1 claim, zksync fast withdrawal, zksync withdraw pending, zksync era to ethereum time",
    lede: "zkSync Era is a zero-knowledge rollup: every L2 transaction is batched and the batch's validity proof is posted to Ethereum before the L1 contract accepts the L2 state. Withdrawing to Ethereum is the reverse of depositing, so the money leaves the L2 immediately but cannot be spent on L1 until the proof is committed. The wait is the proof and finality time, not the network being down.",
    short: [
      { b: "The L2 batch must prove on L1.", t: "A withdrawal is included in an L2 batch whose proof has to be executed on Ethereum; until then the L1 bridge contract does not recognise the withdrawal as final." },
      { b: "There is an L1 claim to pay.", t: "Once the batch is final, claiming the funds on Ethereum is a transaction that needs L1 ETH for gas — often the step people miss." },
      { b: "Fast bridges are a different route.", t: "Third-party “fast withdrawal” bridges front you the funds for a fee instead of waiting; the official bridge has no fee beyond gas but makes you wait." }
    ],
    blocks: [
      {
        h: "What happens from Withdraw to ETH landing",
        ol: [
          "You send the withdraw transaction on zkSync Era — the balance leaves your L2 account and enters the bridge.",
          "The batch containing it is committed, then proven and executed on Ethereum; this is the long wait (hours, historically up to about a day, depending on the proving schedule).",
          "The withdrawal becomes final on L1; the zkSync bridge portal shows it as ready to claim.",
          "You send the claim (finalize) transaction on Ethereum and pay its L1 gas; the ETH or token is released to your L1 address."
        ],
        code: {
          lines: [
            "// zkSync Era L2 withdraw (ethers + zksync-ethers, simplified)",
            "const wallet = new Wallet(PRIVATE_KEY, zkProvider);",
            "const tx = await wallet.withdraw({",
            "  token: ETH_ADDRESS,",
            "  amount: parseEther('0.5'),",
            "  to: l1Address,",
            "});",
            "await tx.wait(); // funds leave L2 here",
            "",
            "// check L1 finalization (the bridge portal does this for you):",
            "// GET https://bridge-api.zksync.io/bridge/withdrawals?address=<l1Address>",
            "// status: pending -> finalized once the proof is executed",
            "",
            "// then claim on L1 (pays Ethereum gas):",
            "const claimTx = await zkProvider.finalizeWithdrawal(",
            "  tx.hash, l1Signer",
            ");",
            "await claimTx.wait();"
          ]
        }
      },
      {
        h: "Why your withdrawal is still pending",
        table: {
          head: ["Stage", "What it means", "What to do"],
          rows: [
            ["Withdraw sent on L2", "Funds have left the L2 account", "Record the L2 transaction hash"],
            ["Batch committed", "The batch is on L1 but not proven", "Wait; the proof schedule decides"],
            ["Batch proven and executed", "Withdrawal is final", "Open the bridge portal and claim on L1"],
            ["Ready to claim but nothing happens", "The claim transaction needs L1 ETH", "Add ETH on Ethereum to the claiming address"],
            ["Claim failed with gas error", "Gas limit or price below what the proof needs", "Retry the claim from the bridge portal, which estimates it"],
            ["Reported completed but funds not seen", "Claimed to a different L1 address", "Check the <code>to</code> address you set in the L2 withdrawal"]
          ]
        }
      },
      {
        h: "Using a fast bridge, and what it costs",
        p: [
          "A fast bridge pays you on Ethereum from its own liquidity before the zkSync batch finalizes, then pockets the official withdrawal when it settles. You get the money faster, but you pay a fee (a spread on the amount) and you trust that bridge with your claim. For a large withdrawal or a long proving delay, the fee can be worth it.",
          "The official bridge's wait depends on the proving schedule and is not a fixed number of hours. Do not “retry” an L2 withdrawal because the L1 balance has not appeared — the withdrawal is already in the batch and the claim will release it once the batch proves."
        ]
      }
    ],
    faq: [
      { q: "How long does a zkSync Era withdrawal take to Ethereum?", a: "The L2 withdrawal is immediate but the funds only become claimable on L1 after the batch containing it is proven and executed on Ethereum. Depending on the proving schedule that is hours to roughly a day; the L1 claim transaction then takes one block." },
      { q: "Why do I need ETH on Ethereum to claim a zkSync withdrawal?", a: "Claiming is a separate transaction on Ethereum that verifies the proof for your withdrawal. It costs L1 gas, paid in ETH on Ethereum, even though the withdrawal itself came from zkSync Era." },
      { q: "Is there a faster way to withdraw from zkSync Era?", a: "Yes: third-party fast bridges upfront the funds on L1 for a fee and settle the official withdrawal later. They trade a fee for time and require trusting the bridge." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a rollup bridge locks, proves and releases funds between L2 and L1." },
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal 7 days", d: "A different rollup's withdrawal wait and why it is measured in days." },
      { h: "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html", t: "Arbitrum 7-day challenge period", d: "The optimistic rollup version of the same L1 claim wait." },
      { h: "/qa/crypto-scroll-l2-bridge-claim-gas.html", t: "Scroll bridge claim gas", d: "Another L2 whose withdrawal waits on an L1 claim with its own gas." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "crypto-starknet-braavos-argent-deploy",
    group: "crypto",
    date: "2026-12-20",
    tag: "Starknet · Braavos",
    question: "Why does my Starknet account show “deploy” or fail in Braavos or Argent?",
    shortQ: "A Starknet account is a contract that must be deployed on-chain before it can act; an address funded before deployment holds the tokens, but the first transaction has to pay the deploy and fee from that same balance",
    title: "Starknet Braavos / Argent Account Deploy Needed | AutoCat",
    desc: "On Starknet a wallet address is a contract address. Braavos and Argent accounts must be deployed, and need enough ETH or STRK on the address to pay that fee before a transfer or swap can go through.",
    keywords: "starknet account not deployed, braavos deploy account, argent x starknet deploy, starknet deploy account fee, starknet account contract, braavos account not deployed, argent deploy failed starknet, starknet transfer before deploy",
    lede: "Starknet does not have the Ethereum model of an externally owned account that exists without code. Every Starknet account is a contract (Braavos and Argent X each ship their own account contract), and it has to be deployed on-chain before it can sign for itself. A fresh wallet address can receive tokens before it is deployed, but acting with them requires the deploy and its fee.",
    short: [
      { b: "The account is a contract.", t: "A Starknet address is a contract address derived from class hash, constructor calldata and salt; until a deploy_account transaction runs, nothing is there to validate a signature." },
      { b: "The first transaction pays the deploy.", t: "Braavos and Argent bundle the deploy into your first action, and the fee for both the deploy and the action comes from ETH or STRK already sitting on that address." },
      { b: "A funded-but-undeployed address still holds funds.", t: "Tokens sent to the address before deployment are at that address permanently; once deployed with the same parameters, the wallet controls and can move them." }
    ],
    blocks: [
      {
        h: "Why a fresh Starknet wallet needs a deploy",
        p: [
          "On Starknet every transaction's signature is validated by account code. The address is computed ahead of time from the account class hash, the constructor calldata (usually the public key) and a salt; it is deterministic, so a sender can transfer tokens to it before the contract exists. But the account cannot send anything until the <code>deploy_account</code> transaction creates the contract at that address.",
          "Braavos and Argent handle this transparently: the first time you try to send or swap from an undeployed account, the wallet submits a deploy and the action together (or a deploy first), asking you to confirm the fee. The error people see is “account not deployed” or an “insufficient max fee” when the address holds tokens but not enough ETH or STRK to pay for the deploy."
        ],
        code: {
          lines: [
            "// what a Starknet account address is made of:",
            "// address = hash(class_hash, constructor_calldata, salt, deployer_address)",
            "",
            "// first action on a fresh Braavos/Argent account:",
            "// 1. sender transfers tokens to the counterfactual address (ok)",
            "// 2. wallet builds deploy_account + transfer/swap",
            "// 3. fee is paid in ETH (or STRK on v3 transactions)",
            "// 4. contract is deployed and the action executes",
            "",
            "// if the address has tokens but no fee token:",
            "// send a small amount of ETH or STRK to the same address,",
            "// then retry the first transaction"
          ]
        }
      },
      {
        h: "Reading the error the wallet prints",
        table: {
          head: ["Message", "Meaning", "Fix"],
          rows: [
            ["Account not deployed", "The address has no contract yet", "Let the wallet deploy on the first transaction and pay its fee"],
            ["Insufficient max fee", "Not enough ETH/STRK for deploy + fee", "Send ETH or STRK to the address"],
            ["Invalid signature / validation failed", "Wrong wallet, wrong account class or wrong network", "Check the account is the same one that owns the address"],
            ["Deploy failed: class hash not declared", "The wallet's account class is not on this network", "Update the wallet and switch to the right Starknet network"],
            ["Funds received but not visible", "Tokens are at the undeployed address", "Deploy the account with the exact same parameters the sender used"]
          ]
        }
      },
      {
        h: "What to do before funding a new Starknet wallet",
        ul: [
          "<b>Deploy first, then receive.</b> Make the first transaction (deploy) on an address you will use, so later transfers land on a live account.",
          "<b>Leave a fee balance.</b> Keep a small ETH or STRK balance on the account for future transaction fees; a wallet full of USDC cannot pay its own fee if the protocol does not accept that token.",
          "<b>Keep the same seed and wallet.</b> The counterfactual address is derived from the account class and the key; restoring the same seed in the same wallet type gives the same address.",
          "<b>Watch the network.</b> Starknet mainnet and Sepolia have different classes and fees; an address funded on one network is not funded on the other."
        ]
      }
    ],
    faq: [
      { q: "Can I send tokens to a Starknet address that is not deployed yet?", a: "Yes. The address is deterministic, so a transfer to it is valid and held there. You cannot move those tokens until the account contract is deployed at that address with the same parameters." },
      { q: "How much does deploying a Braavos or Argent account cost?", a: "It is a Starknet transaction fee paid in ETH or STRK, priced by the network at the time. The wallet shows the estimate before you confirm; a few dollars is usually enough, and the first transfer may include the deploy fee." },
      { q: "Why does my Braavos account say not deployed when I already have tokens?", a: "Receiving tokens does not deploy the account contract. The first outgoing action or an explicit deploy transaction creates it; make sure the address also holds enough ETH or STRK to pay that deploy fee." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How ETH and tokens reach Starknet and what the bridge credits." },
      { h: "/qa/crypto-ton-jetton-wallet-not-deployed.html", t: "TON Jetton wallet not deployed", d: "Another chain where an undeployed account can receive but not act." },
      { h: "/qa/crypto-sui-gas-object-locked.html", t: "Sui gas object locked", d: "A different account model with its own first-use fee problem." },
      { h: "/qa/crypto-aptos-sequence-number-too-old.html", t: "Aptos sequence number too old", d: "How the account model decides which transaction can run next." }
    ]
  },

  /* ------------------------------------------------------------------ 11 */
  {
    slug: "crypto-scroll-l2-bridge-claim-gas",
    group: "crypto",
    date: "2026-12-20",
    tag: "Scroll · Bridge",
    question: "Why can't I claim my Scroll bridge withdrawal, or why does it say insufficient gas?",
    shortQ: "A Scroll withdrawal is proved on L1 by a relayer after the batch finalizes, and the claim transaction on Ethereum costs gas; if the fee is too low or no ETH sits in the claiming account, the claim cannot land",
    title: "Scroll Bridge Claim Failed or No Gas: How to Fix | AutoCat",
    desc: "Claiming a Scroll withdrawal on Ethereum needs a finalized batch, a valid proof and ETH for gas. “Insufficient gas” means too little L1 ETH or a gas limit under what the proof needs.",
    keywords: "scroll bridge claim gas, scroll withdrawal insufficient gas, scroll bridge claim failed, scroll l2 withdrawal pending, scroll claim withdrawal eth, scroll bridge stuck, scroll withdrawal proof, scroll finalize withdrawal",
    lede: "Scroll is a zkEVM rollup: a withdrawal from Scroll to Ethereum is included in an L2 batch that has to be finalized on L1, and then claimed with a Merkle proof. Scroll's bridge runs relayers that usually submit the proof for you, but the final claim is an Ethereum transaction and it needs gas. “Insufficient gas” on the claim is about the L1 account, not about Scroll.",
    short: [
      { b: "Finalization comes first.", t: "A withdrawal waits for its Scroll batch to be finalized on Ethereum; until then the proof is not accepted and no claim can succeed." },
      { b: "The claim is an L1 transaction.", t: "Relaying the proof to the Scroll bridge contract on Ethereum costs Ethereum gas, paid in ETH by whoever sends the claim — the relayer, or you if you claim manually." },
      { b: "Insufficient gas means L1 ETH.", t: "If the claim is sent from your Ethereum address with too little ETH, or with a gas limit below the proof's cost, the transaction reverts before releasing the funds." }
    ],
    blocks: [
      {
        h: "What the claim transaction does",
        p: [
          "The withdrawal on Scroll stores the amount, the token and the recipient in the L2 message queue. When the batch is finalized on Ethereum, the relayer takes that message and its Merkle proof and calls the L1 scroll messenger contract, which verifies the proof against the finalized state root and releases the ETH or token to the recipient.",
          "The relayer pays the L1 gas for this. In practice the bridge UI shows a claimable withdrawal and often claims it automatically; when it asks you or when the claim fails, the transaction is your own Ethereum transaction and its fee and gas limit are yours to set."
        ],
        code: {
          lines: [
            "// claiming a Scroll withdrawal on L1 (simplified)",
            "const claim = await scrollMessenger.relayMessageWithProof(",
            "  from, to, value, nonce, message, proof",
            ");",
            "await claim.wait(); // pays Ethereum gas",
            "",
            "// what to check before the claim:",
            "// 1. the withdrawal's batch is finalized on L1",
            "//    (Scroll bridge UI shows 'Finalized' / claimable)",
            "// 2. the claiming address has enough ETH on Ethereum",
            "//    for the proof call (commonly ~hundreds of thousands of gas)",
            "// 3. the gas limit estimated by the bridge is used, not a fixed 21,000",
            "",
            "// the recipient in the withdrawal is whoever receives the funds"
          ]
        }
      },
      {
        h: "Why a claim is not going through",
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["Withdrawal says pending", "Batch not finalized yet", "Wait for finalization; Scroll finality takes hours"],
            ["Claim reverts with out of gas", "Gas limit set below the proof call", "Let the bridge estimate the gas and retry"],
            ["Wallet says insufficient funds", "Claiming address has no ETH on Ethereum", "Send ETH to the claiming address or use a relayer"],
            ["Withdrawal not listed", "Wrong network or wrong address", "Check the address you withdrew to and that the wallet is on mainnet"],
            ["Claimed but funds not visible", "Recipient differs from the wallet you are viewing", "Look at the withdrawal's recipient address on the explorer"]
          ]
        }
      },
      {
        h: "Relayer vs manual claim",
        p: [
          "Scroll's official bridge runs relayers that claim withdrawals automatically after finalization. They are not guaranteed to include every withdrawal at once; if a claim has been claimable for a while, the bridge UI's manual claim button sends the same proof transaction from your wallet.",
          "A manual claim is safe to send more than once at most once: after a successful claim the message is marked in the L1 messenger and a second attempt reverts as already executed. Check the withdrawal's status on the bridge UI before sending a second claim."
        ]
      }
    ],
    faq: [
      { q: "Why does claiming a Scroll withdrawal need ETH?", a: "The claim is a transaction on Ethereum that submits a Merkle proof to the Scroll bridge contract. Ethereum charges gas for it in ETH, so the account sending the claim must hold ETH on mainnet." },
      { q: "How long does a Scroll withdrawal take?", a: "It waits for the L2 batch containing the withdrawal to be finalized on Ethereum, which takes hours rather than seconds. After that the relayer or your manual claim can release the funds in one L1 transaction." },
      { q: "Is the claim transaction safe to retry?", a: "Yes if it reverted. A claim that already succeeded marks the message executed on L1, so a second one reverts; check the withdrawal's status on the Scroll bridge before resubmitting." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a rollup bridge proves L2 state on L1 before releasing funds." },
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal 7 days", d: "The optimistic-rollup version of the same L1 claim wait." },
      { h: "/qa/crypto-zksync-era-withdrawal-delay.html", t: "zkSync Era withdrawal delay", d: "Why a ZK rollup's withdrawal waits for a proof and an L1 claim." },
      { h: "/qa/crypto-linea-bridge-manual-claim.html", t: "Linea bridge manual claim", d: "Another zkEVM bridge whose withdrawal can be claimed manually with a proof." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "crypto-linea-bridge-manual-claim",
    group: "crypto",
    date: "2026-12-20",
    tag: "Linea · Bridge",
    question: "How do I manually claim a Linea withdrawal after it is ready?",
    shortQ: "A Linea withdrawal to Ethereum has to be finalized on L1 and then claimed; the official bridge shows a claim button once the message is finalized, and the Linea explorer can submit the Merkle proof manually when the automatic claim did not run",
    title: "Linea Bridge Withdrawal: How to Claim Manually | AutoCat",
    desc: "Linea withdrawals wait for finalization on Ethereum, then need a claim that verifies the Merkle proof. If the bridge did not claim for you, the Linea explorer lets you submit the proof and pay gas.",
    keywords: "linea bridge manual claim, linea withdrawal claim, linea bridge withdrawal pending, linea claim withdrawal gas, linea message finalized, linea bridge stuck withdrawal, linea explorer claim, linea l2 to l1 time",
    lede: "Linea is a zkEVM rollup, and a withdrawal to Ethereum only becomes spendable after the L2 batch is finalized on L1 and a claim transaction verifies the withdrawal against the finalized state root. The official Linea bridge normally handles that claim for you, but a withdrawal can sit as “ready to claim” if the automatic relayer did not pick it up — and the manual claim is the same proof transaction, sent from your own wallet.",
    short: [
      { b: "Withdrawal then finalization then claim.", t: "Sending the withdraw on Linea is one step; the batch has to finalize on Ethereum and then a claim on L1 verifies the message proof and releases the funds." },
      { b: "The claim pays L1 gas.", t: "The claim is an Ethereum transaction, so the claiming address needs ETH for gas; the bridge estimates the gas limit for the proof call." },
      { b: "Manual claim uses the same proof.", t: "The official bridge's claim button or the Linea explorer's withdrawal page submits the Merkle proof you already own; you do not need a third-party bridge to finish." }
    ],
    blocks: [
      {
        h: "The steps of a manual claim",
        ol: [
          "Open the official Linea bridge (or the Linea explorer) and connect the Ethereum address that made the withdrawal.",
          "Find the withdrawal under the claimable list; it shows the amount, the token and whether the message is finalized.",
          "Press <b>Claim</b>. The wallet opens an Ethereum transaction that calls the Linea message service with the withdrawal's Merkle proof.",
          "Confirm and pay the L1 gas. When it confirms, the ETH or token is released to the recipient address."
        ],
        code: {
          lines: [
            "// the L1 side of a Linea withdrawal:",
            "// messageService.claimMessage(",
            "//   _from, _to, _fee, _value, _feeRecipient,",
            "//   _calldata, _nonce, _proof",
            "// )",
            "",
            "// data the explorer shows for a withdrawal:",
            "// - message hash",
            "// - message nonce",
            "// - Merkle proof (array of sibling hashes)",
            "// - finalized? yes/no",
            "",
            "// do not send ETH directly to the contract;",
            "// use the bridge / explorer Claim button which encodes the proof"
          ]
        }
      },
      {
        h: "What blocks the manual claim",
        table: {
          head: ["Message", "What it means", "Fix"],
          rows: [
            ["Not finalized yet", "The Linea batch has not been finalized on L1", "Wait for finalization; the claim button stays disabled"],
            ["Insufficient funds for gas", "Claiming address has no ETH on Ethereum", "Fund the claiming address with ETH"],
            ["Claim reverted: already claimed", "The bridge already claimed this message", "Check the recipient's balance and the claim transaction"],
            ["Proof not found", "Wrong address or wrong network selected", "Use the same Ethereum address and mainnet"],
            ["Transaction pending a long time", "L1 gas price too low", "Speed up or wait; do not send a second claim until it resolves"]
          ]
        }
      },
      {
        h: "How long the wait is",
        p: [
          "Linea finalizes L2 batches on Ethereum after their proof is verified; the wait is hours, not seconds, and is set by the protocol's finalization schedule rather than by the bridge. Once a withdrawal is marked finalized, the claim is a single L1 transaction.",
          "If you need the money earlier, a third-party fast bridge can front it on L1 for a fee; that is a separate service with its own contract, not the official claim. The official manual claim costs only Ethereum gas and the bridge's own claim path."
        ]
      }
    ],
    faq: [
      { q: "Why hasn't my Linea withdrawal arrived on Ethereum yet?", a: "A withdrawal is only released after its batch is finalized on L1 and a claim verifies the proof. Until the bridge marks it finalized the claim is not available; after that the claim is one Ethereum transaction." },
      { q: "Can I claim a Linea withdrawal from a different address?", a: "The claim transaction can be sent by anyone who holds the proof, but the funds go to the recipient set in the withdrawal. Use the same wallet to avoid confusion, and check the recipient before claiming." },
      { q: "Does the manual claim cost extra?", a: "No service fee beyond the Ethereum gas of the claim transaction. The same proof is used whether the official bridge's relayer submits it or you do; you pay the gas only when you send it yourself." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a rollup's L1 message service verifies a proof before releasing funds." },
      { h: "/qa/crypto-scroll-l2-bridge-claim-gas.html", t: "Scroll bridge claim gas", d: "The same finalize-then-claim step on another zkEVM rollup." },
      { h: "/qa/crypto-zksync-era-withdrawal-delay.html", t: "zkSync Era withdrawal delay", d: "How long a ZK rollup withdrawal takes and why an L1 claim is needed." },
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal 7 days", d: "The optimistic-rollup version of an L1 withdrawal wait." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "crypto-blast-eth-yield-claim-gas",
    group: "crypto",
    date: "2026-12-20",
    tag: "Blast · Yield",
    question: "Why can't I claim my Blast ETH yield or gas revenue, and what gas does it need?",
    shortQ: "Blast pays native ETH yield from staked L1 ETH to bridged ETH/WETH balances and shares gas revenue with contracts; claiming is a transaction on Blast that needs ETH for gas, and yield stops while the balance is not bridged",
    title: "Blast ETH Yield / Gas Claim Failed: Why | AutoCat",
    desc: "Blast distributes native ETH yield from staked L1 ETH to bridged balances, plus a share of gas revenue to contracts. A claim needs ETH for gas on Blast, and a balance moved out stops earning.",
    keywords: "blast eth yield claim, blast gas revenue claim, blast claim failed gas, blast yield not showing, blast weth yield, blast l2 yield claim button, blast native yield, blast points gold claim",
    lede: "Blast is an Ethereum L2 that pays native yield: ETH bridged to Blast is staked on L1 and the staking yield comes back to the bridged ETH or WETH, and the chain shares part of its gas revenue with contracts. The yield is not a separate token you redeem elsewhere — it accrues to the balance and a claim is a transaction on Blast that costs Blast ETH gas.",
    short: [
      { b: "Yield accrues to the bridged ETH.", t: "ETH or WETH held on Blast earns the L1 staking rate, so the balance grows in place; moving it out of the bridge or into a contract that does not count ends the earning." },
      { b: "Gas revenue is shared with contracts.", t: "Blast rebates a share of the gas its contracts use; a dApp or contract claims that share from the Blast protocol rather than each user claiming it." },
      { b: "The claim needs Blast ETH.", t: "Claiming is a transaction on Blast and pays gas in ETH on Blast; a wallet with WETH but zero ETH on the Blast chain cannot send the claim." }
    ],
    blocks: [
      {
        h: "What Blast is paying and to whom",
        table: {
          head: ["Yield source", "Who earns it", "How it is claimed"],
          rows: [
            ["L1 staking yield on bridged ETH", "Holders of bridged ETH / WETH on Blast", "Accrues to the WETH balance; a claim transaction can withdraw accrued yield"],
            ["Stablecoin yield (USDB)", "Holders of Blast's USDB", "Accrues to the USDB balance via the native yield rate"],
            ["Gas revenue share", "Smart contracts deployed on Blast", "The contract (or its owner) calls the Blast claim"],
            ["Points / Gold", "Users and dApps", "Not ETH; claimed or distributed by Blast's own schedule"]
          ]
        },
        code: {
          lines: [
            "// Blast WETH on Blast (native yield wrapper) - simplified",
            "// read accrued yield:",
            "const accrued = await blastWeth.getYield(account);",
            "",
            "// claim the accrued ETH yield (pays Blast gas):",
            "const tx = await blastWeth.claimYield(account, account);",
            "await tx.wait();",
            "",
            "// for a contract claiming gas revenue:",
            "// Blast.redeemGasRevenue() / claimGasRevenue()",
            "// the contract needs ETH on Blast to pay the claim gas",
            "",
            "// if the wallet has WETH but 0 ETH on Blast:",
            "// unwrap a little WETH -> ETH first, then claim"
          ]
        }
      },
      {
        h: "Why the claim button fails or does nothing",
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["Claim says insufficient gas", "Zero ETH on Blast for the transaction fee", "Bridge or unwrap a little ETH on Blast"],
            ["No yield to claim", "Balance is not in a yield-bearing form (e.g. moved to a contract)", "Check the asset is ETH/WETH or USDB on Blast"],
            ["Claim reverts", "Not the account that owns the yield, or already claimed", "Read the accrued amount first; claim from the owning account"],
            ["Wallet is on Ethereum mainnet", "The claim is a Blast transaction", "Switch the wallet network to Blast"],
            ["Gas revenue not claimable", "Gas share belongs to the contract, not the user wallet", "The contract owner has to call the claim from its admin"]
          ]
        }
      },
      {
        h: "Moving funds without losing the yield",
        p: [
          "The yield only accrues while the ETH is bridged on Blast. Bridging it back to Ethereum through the Blast bridge stops the native yield, and bridging out itself has the usual L2-to-L1 wait. If you are just rebalancing, unwrap WETH to ETH on Blast and use it there rather than bridging out and back.",
          "Blast's gas revenue sharing is a contract-level feature: a dApp's contract can claim the gas its users spent, while individual users do not claim gas revenue for their own transactions. Confusing the two is a common reason a “claim” button appears to do nothing for a personal wallet."
        ]
      }
    ],
    faq: [
      { q: "How do I claim my Blast ETH yield?", a: "If you hold native-yield ETH or WETH on Blast, the yield accrues to that balance and is claimable through the Blast WETH wrapper's claim function (the Blast app's claim button). The claim is a transaction on Blast and needs ETH on Blast for gas." },
      { q: "Why does my Blast claim fail with insufficient gas?", a: "Because the claim is sent on the Blast chain and pays gas in ETH there. A wallet holding only WETH or USDB has no ETH to pay the fee; unwrap a small amount of WETH or bridge a little ETH to Blast." },
      { q: "Can I claim Blast gas revenue as a user?", a: "The gas revenue share is paid to the contracts that use Blast gas, not to each user's wallet. A dApp or contract owner claims it from the contract; individual users only earn native yield on their bridged balances." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How ETH is bridged to an L2 and why the bridge is what earns the yield." },
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal 7 days", d: "Bridging ETH back from an OP Stack L2 to Ethereum." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How bridged ETH and its accrued yield are counted." },
      { h: "/qa/crypto-metamask-insufficient-funds-for-gas.html", t: "Insufficient funds for gas", d: "The wallet error behind a claim with no ETH for the fee." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "crypto-solana-to-base-usdc-cctp",
    group: "crypto",
    date: "2026-12-20",
    tag: "CCTP · Solana → Base",
    question: "How do I move USDC from Solana to Base with CCTP, and why did it fail?",
    shortQ: "Circle's CCTP burns USDC on Solana and mints native USDC on Base after a Circle attestation; a transfer fails when the destination domain is not Base, the mint recipient is not a 32-byte Base address, or the attestation has not been fetched",
    title: "Solana to Base USDC via CCTP: Steps and Errors | AutoCat",
    desc: "CCTP moves native USDC by burning it at the source and minting at the destination after Circle attests. A Solana to Base transfer needs the right domain, a 32-byte recipient and the attestation.",
    keywords: "solana to base usdc cctp, circle cctp solana base, solana usdc to base bridge, cctp domain solana base, cctp burn mint recipient, circle attestation usdc, solana usdc bridge base, cctp v2 solana",
    lede: "Circle's Cross-Chain Transfer Protocol (CCTP) moves USDC between chains without a locked wrapper: it burns USDC on the source chain, Circle's attester signs a message, and the destination chain mints the same amount of native USDC. Solana is CCTP domain 5 and Base is domain 6. The two chains have different address formats, so the recipient on Base must be passed as a 32-byte value.",
    short: [
      { b: "Burn on Solana, mint on Base.", t: "You call CCTP's TokenMessenger on Solana with the amount and the destination domain 6; after the attestation, MessageTransmitter on Base mints native USDC to the recipient." },
      { b: "The recipient is bytes32.", t: "A Base address is 20 bytes; CCTP takes it left-padded to 32 bytes. Passing a Solana address or an unpadded value mints to the wrong address or fails." },
      { b: "Attestation comes in between.", t: "After the Solana burn confirms, Circle's attester signs the message; the mint on Base can only run once that attestation is fetched from Circle's Iris API." }
    ],
    blocks: [
      {
        h: "The steps of a Solana → Base CCTP transfer",
        ol: [
          "On Solana, approve USDC to the CCTP TokenMessenger and call <code>depositForBurn</code> with amount, destination domain 6 (Base), mintRecipient (Base address padded to 32 bytes) and the Solana USDC mint.",
          "Wait for the Solana burn transaction to confirm and for Circle's attester to sign the message; fetch the message and attestation from the Iris API by the burn transaction hash.",
          "On Base, call the CCTP MessageTransmitter <code>receiveMessage(message, attestation)</code> from the wallet that will pay Base gas; the native USDC is minted to the recipient.",
          "If you used a fast-transfer option (CCTP v2), a fee applies and the attestation arrives after a shorter finality threshold."
        ],
        code: {
          lines: [
            "// CCTP domains",
            "// Ethereum: 0   Avalanche: 1   Optimism: 2   Arbitrum: 3",
            "// Solana:   5   Base: 6        Polygon: 7",
            "",
            "// 1) Solana: depositForBurn (Anchor / web3.js, simplified)",
            "//    amount, destinationDomain = 6,",
            "//    mintRecipient = 0x000000000000000000000000<20-byte Base address>,",
            "//    burnToken = EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v (USDC)",
            "",
            "// 2) fetch attestation from Circle Iris:",
            "// GET https://iris-api.circle.com/v2/messages/5?transactionHash=<solana tx sig>",
            "",
            "// 3) Base: MessageTransmitter.receiveMessage(message, attestation)",
            "//    mints native USDC on Base to mintRecipient"
          ]
        }
      },
      {
        h: "Why the transfer fails at each stage",
        table: {
          head: ["Stage", "Failure", "Cause and fix"],
          rows: [
            ["Solana burn", "Transaction failed / custom error", "USDC mint wrong, amount below fee, or mintRecipient not 32 bytes"],
            ["Solana burn", "Succeeded but no message on Iris", "Wait for finality; lookup by the exact transaction signature"],
            ["Attestation", "Still pending", "Solana finality + Circle attesting; re-poll the Iris API"],
            ["Base mint", "Invalid message / already used", "Message already minted; check recipient on Base, don't resubmit"],
            ["Base mint", "Recipient is wrong", "mintRecipient was not the 32-byte padded Base address"],
            ["Base mint", "No funds for gas", "The claiming Base address needs ETH for the mint transaction"]
          ]
        }
      },
      {
        h: "The difference between standard and fast",
        p: [
          "CCTP v2 separates <b>standard</b> transfers (free, wait for source-chain finality — minutes on Ethereum, seconds to a minute on Solana, then Circle signs) from <b>fast</b> transfers (a small bps fee, attested after a lower finality threshold, so the mint arrives sooner). The fee for a fast transfer comes out of the amount; a tiny transfer can lose a noticeable share to it.",
          "If the USDC is already on Solana and you need it on Base, CCTP is one route; a general bridge may be cheaper for small amounts or for tokens other than native USDC. Either way, the destination address must be a Base address — a Solana address is never a valid CCTP mint recipient on Base."
        ]
      }
    ],
    faq: [
      { q: "What are the CCTP domain numbers for Solana and Base?", a: "Solana is CCTP domain 5 and Base is domain 6. The source chain is the one you burn on; the destination domain is the chain whose MessageTransmitter mints the USDC." },
      { q: "Why did my CCTP transfer from Solana to Base fail?", a: "Usually the mintRecipient was not the 32-byte left-padded Base address, the USDC mint was wrong, or the attestation had not been fetched yet. The burn on Solana can succeed while the mint on Base still waits for Circle's attestation." },
      { q: "Does CCTP keep my USDC as a bridged token?", a: "No. CCTP burns USDC on the source chain and mints native USDC on the destination, so the USDC you receive on Base is Circle's native Base USDC, not a bridged wrapper." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How burn-and-mint differs from a liquidity-pool bridge." },
      { h: "/qa/crypto-circle-cctp-attestation-pending.html", t: "CCTP attestation pending", d: "Why the mint waits on Circle's signed attestation after the burn confirms." },
      { h: "/qa/crypto-usdc-erc20-vs-native-bridge.html", t: "USDC.e vs native USDC bridge", d: "Which USDC token you get on each chain and why the contract matters." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "Base network ETH not showing", d: "Checking the right network and token contract on Base." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "crypto-circle-cctp-attestation-pending",
    group: "crypto",
    date: "2026-12-20",
    tag: "Circle CCTP",
    question: "Why is my Circle CCTP attestation still pending, and how long does it take?",
    shortQ: "After the source-chain burn, Circle's attester watches the chain and signs an attestation; it usually appears in minutes but waits for source finality or a risk check, and nothing can mint until it does",
    title: "Circle CCTP Attestation Pending: How Long It Takes | AutoCat",
    desc: "CCTP's attestation is Circle's signed proof that USDC was burned on the source chain. It appears after source finality and Circle's risk checks; a pending attestation blocks the mint.",
    keywords: "circle cctp attestation pending, cctp attestation how long, iris api attestation pending, cctp message not attested, circle usdc transfer pending, cctp v2 attestation time, cctp mint stuck, circle iris api v2 messages",
    lede: "CCTP is a burn-and-mint bridge, so there is a gap between the burn on the source chain and the mint on the destination: Circle's attester has to observe the burn, wait for the source chain to reach finality, run its risk checks and sign a message saying the burn is real. That signed message is the attestation. Until it exists, the destination has nothing to verify against.",
    short: [
      { b: "The attester waits for finality.", t: "Circle's attester does not sign on the first confirmation; it waits for the source chain's finality threshold (seconds to a minute on Solana, minutes on Ethereum)." },
      { b: "Fast vs standard changes the wait.", t: "Standard transfers wait for full finality and are free; CCTP v2 fast transfers attest earlier at a lower finality threshold for a small bps fee." },
      { b: "A pending attestation is not a lost burn.", t: "The USDC was burned and the message hash exists; when the attestation flips to complete, the same message can be minted on the destination at any later time." }
    ],
    blocks: [
      {
        h: "Where to look up an attestation",
        p: [
          "Circle runs a public API — the Iris API — that indexes CCTP messages by source domain and transaction hash (or by nonce). A message starts as pending, then becomes complete with <code>message</code> and <code>attestation</code> strings. The destination mint takes exactly those two values.",
          "If the API says the message does not exist at all, check the transaction hash and the source domain; a burn that reverted never produced a message. If the burn succeeded and the message is still pending, the attester simply has not signed it yet."
        ],
        code: {
          lines: [
            "// CCTP v2 (Iris API) lookup by source domain and tx hash:",
            "// GET https://iris-api.circle.com/v2/messages/<domain>?transactionHash=<hash>",
            "",
            "// response shape (simplified):",
            "{",
            "  \"messages\": [{",
            "    \"id\": \"0x...\",",
            "    \"status\": \"pending\" | \"complete\",",
            "    \"message\": \"0x...\",",
            "    \"attestation\": \"0x...\"",
            "  }]",
            "}",
            "",
            "// domains: Ethereum 0, Avalanche 1, Optimism 2, Arbitrum 3,",
            "// Solana 5, Base 6, Polygon 7",
            "",
            "// when status is complete:",
            "// destination MessageTransmitter.receiveMessage(message, attestation)"
          ]
        }
      },
      {
        h: "Why an attestation is still pending",
        table: {
          head: ["State", "Meaning", "What to do"],
          rows: [
            ["pending (recent burn)", "Source chain not yet at Circle's finality threshold", "Wait; Solana is usually under a minute, Ethereum roughly 13 minutes"],
            ["pending for much longer", "Risk check or attester backlog", "Keep polling the Iris API; do not re-burn the USDC"],
            ["not found by tx hash", "Wrong hash or wrong source domain, or the burn reverted", "Confirm the burn succeeded on the source explorer"],
            ["complete, but mint fails", "Wrong destination, used message, or no gas", "Mint from the receiver with gas; each message mints once"],
            ["Fast transfer pending", "Fast attestation still needs its lower finality threshold", "Wait, or the fee was not included if the quote required it"]
          ]
        }
      },
      {
        h: "What not to do while it is pending",
        ul: [
          "<b>Do not burn again.</b> A second burn is a second message and a second USDC spent; the first one still exists and can be minted when attested.",
          "<b>Do not trust a “speed up” service.</b> Only Circle's attester can sign; nobody can mint without a valid attestation, and a site claiming to rush it is a scam.",
          "<b>The message can wait.</b> There is no expiry that loses the funds; a complete attestation can be submitted to the destination chain days later.",
          "<b>Keep the burn transaction hash.</b> It is the key to the lookup; without it the message is hard to find by hand."
        ]
      }
    ],
    faq: [
      { q: "How long does a Circle CCTP attestation take?", a: "Usually from under a minute on Solana to roughly 15 minutes from Ethereum, because the attester waits for source-chain finality. A risk check or attester backlog can hold it pending longer; a CCTP v2 fast transfer attests earlier for a fee." },
      { q: "Is my USDC lost while the attestation is pending?", a: "No. The USDC was burned on the source chain and the message exists in Circle's index; when the attestation completes, the same message mints native USDC on the destination chain whenever you submit it." },
      { q: "How do I look up a CCTP attestation?", a: "Query Circle's Iris API with the source domain and the burn transaction hash (the v2 messages endpoint). A pending status means wait; a complete status gives you the message and attestation to submit on the destination chain." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How burn-and-mint bridges prove a source-chain burn before minting." },
      { h: "/qa/crypto-solana-to-base-usdc-cctp.html", t: "Solana to Base USDC with CCTP", d: "The exact domain numbers and recipient format for a Solana to Base transfer." },
      { h: "/qa/crypto-usdc-erc20-vs-native-bridge.html", t: "USDC.e vs native USDC bridge", d: "Why a CCTP mint gives native USDC while older bridges mint a wrapped token." },
      { h: "/qa/crypto-cosmos-ibc-timeout-refund.html", t: "Cosmos IBC timeout refund", d: "What happens when another cross-chain message times out instead of attesting." }
    ]
  }
];
