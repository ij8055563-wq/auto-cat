#!/usr/bin/env node
/* =====================================================================
   Batch 20a (2026-12-20): ten more Solana answers — Orca Whirlpool
   rewards, Raydium OpenBook markets, Kamino Lend liquidity, Drift
   subaccounts, MarginFi withdrawal health, Sanctum LST unstaking,
   Magic Eden escrow, Tensor collection bids, the Ledger 0x6985
   rejection and Sign in with Solana domain checks. Together with the
   other three batch-20 files this is the fifty pages from 400 to 450.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-orca-whirlpool-harvest-rewards-fail",
    group: "solana",
    date: "2026-12-20",
    tag: "Orca · Whirlpool",
    question: "Why does Orca Whirlpool show no rewards to harvest, or fail when I collect fees?",
    shortQ: "Whirlpool fees accrue only while your position is in range, and rewards are paid in a separate token account; an out-of-range position earns no fees, and a missing reward token account or a transferred position NFT makes harvest fail",
    title: "Orca Whirlpool: No Rewards to Harvest or Collect Fees Fails | AutoCat",
    desc: "Orca Whirlpool positions earn fees only while in range and pay rewards in their own token accounts. A failed harvest is usually an out-of-range position, no accrued reward or a missing token account.",
    keywords: "orca whirlpool harvest rewards, orca collect fees not working, orca position out of range fees, orca whirlpool reward token account, orca position nft not found, solana orca lp fees",
    lede: "An Orca Whirlpool position is an NFT that tracks a price range, the liquidity you put in it and the fees and rewards it has earned. Two different balances sit on it: swap fees in the two pool tokens, and any incentive rewards in a separate token. When one of them is zero or the collection instruction fails, the cause is almost always the position state or a missing token account rather than a lost deposit.",
    short: [
      { b: "Out of range means no fees.", t: "Whirlpool only charges swaps that pass through the current tick, so a position that sits entirely above or below the current price collects nothing until the price comes back into its range." },
      { b: "Rewards have their own account.", t: "Incentive rewards are paid in a reward token, not in the pool tokens; a harvest fails or shows zero when the position has earned no reward or the reward token account has not been created yet." },
      { b: "Check the position NFT is still yours.", t: "If the position NFT was moved to another wallet, closed or burned, the old wallet sees no position; refresh the position list in Orca after reconnecting the wallet that actually owns the mint." }
    ],
    blocks: [
      {
        h: "What the position is holding",
        p: [
          "Each Whirlpool position is a token account for a position mint, with a single NFT in it. The Whirlpool program stores the lower and upper tick, the liquidity and the fee-growth checkpoints that let it compute fees owed to that position. The Orca interface reads those on-chain fields and shows them as <i>Unclaimed fees</i> and <i>Rewards</i>.",
          "Fees are denominated in token A and token B of the pool. Rewards are denominated in whatever reward token the pool's incentive was funded with, which is why a popup can say 'nothing to harvest' while the fees row still shows a balance — or the other way round."
        ],
        table: {
          head: ["What you see", "What it means", "What to do"],
          rows: [
            ["Position shows Out of range and fees stay at 0", "The current tick is outside your lower..upper range", "Wait for the price to re-enter the range, or close and reopen a narrower range"],
            ["Harvest rewards fails or shows 0", "No reward is owed, or the reward token account does not exist", "Let the reward accrue over more swaps; Orca creates the token account on the first harvest"],
            ["Position not found after reconnect", "The NFT lives in a different wallet or was closed", "Reconnect the wallet that owns the position mint; check the NFT in a wallet or explorer"],
            ["Collect fees fails with slippage or math error", "The position has nothing to collect or the quote went stale", "Reload the page so the quote and tick data refresh, then retry"],
            ["Fees look lower than the pool's advertised APR", "APR is an annualised estimate that assumes the position stays in range", "Compare the fees actually earned on this position, not the advertised number"]
          ]
        }
      },
      {
        h: "Collecting fees and rewards from the SDK",
        p: [
          "The Whirlpools SDK builds two separate instructions: <code>collectFees</code> for the two pool tokens, and <code>collectRewards</code> for the incentive tokens. A wallet flow can send both in one transaction, which is why the interface asks for one approval and still lists two amounts."
        ],
        code: {
          lines: [
            "// @orca-so/whirlpools-sdk (pseudocode of the two calls)",
            "const position = await ctx.fetcher.getPosition(positionAddress);",
            "const { feeOwedA, feeOwedB } = position;",
            "if (feeOwedA.gt(0) || feeOwedB.gt(0)) {",
            "  await collectFees(ctx, positionAddress, authority);",
            "}",
            "",
            "// rewards are a different instruction and a different token",
            "await collectRewards(ctx, positionAddress, authority);",
            "",
            "// after a harvest, refetch before printing: the numbers are a snapshot",
            "const fresh = await ctx.fetcher.getPosition(positionAddress);"
          ]
        }
      },
      {
        h: "Why a harvest can fail even with rewards showing",
        p: [
          "The reward token account is an associated token account for your position's authority and the reward mint. If it never existed, the first harvest creates it, which needs a small amount of SOL for rent. A wallet with only a few thousand lamports left fails the transaction at that point.",
          "If the transaction was sent right after the page loaded, the position data it used may already be one slot old. The Whirlpool program checks the fee-growth checkpoints against the current pool state; a stale quote returns an error instead of paying out. Reloading the position page and experiencing a fresh quote fixes it."
        ],
        ul: [
          "<b>Keep a little SOL in the wallet.</b> Creating the reward token account costs rent even when the harvest pays nothing.",
          "<b>Refresh before harvesting.</b> Position data changes every swap in the pool; a stale snapshot is rejected.",
          "<b>Do not close a range just to harvest.</b> Closing also withdraws the liquidity; collect the fees first if you want to stay in the pool."
        ],
        warn: "APR shown by an LP interface is an estimate based on recent volume and the assumption that the position stays in range. A position that is frequently out of range can earn far less than the headline number."
      }
    ],
    faq: [
      { q: "Do Orca Whirlpool positions earn fees when out of range?", a: "No. Whirlpool only charges fees on swaps that cross the current tick, so a position whose range does not include the current price accrues no swap fees until the price returns into the range." },
      { q: "Why does harvest rewards say nothing to harvest?", a: "The position has not accrued any reward since the last harvest, or the pool's reward incentive has ended. Rewards are paid in the incentive token and only accrue while that incentive is active." },
      { q: "Why does collecting fees fail with an error after I just opened a position?", a: "The interface may be using a stale snapshot of the pool or the position. Reload the page so the tick and fee-growth data refresh, make sure the wallet has a little SOL for account rent, and try again." },
      { q: "How do I find a Whirlpool position that disappeared?", a: "A position is an NFT owned by a wallet. Check the wallet that actually holds the position mint, reconnect it in Orca, and look at the wallet's token accounts or an explorer to confirm the position is still open." }
    ],
    links: [
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool, defined", d: "How a concentrated-liquidity pool and its tick ranges work in plain terms." },
      { h: "/qa/solana-orca-whirlpool-tick-array-error.html", t: "Orca tick array error", d: "What the tick array error means when a swap or position crosses a tick boundary." },
      { h: "/qa/solana-raydium-clmm-position-out-of-range.html", t: "Raydium CLMM out of range", d: "The same range question on Raydium's concentrated-liquidity pools." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-raydium-openbook-market-not-found",
    group: "solana",
    date: "2026-12-20",
    tag: "Raydium · AMM v4",
    question: "Why does Raydium reject my pool creation with 'Invalid market' or market not found?",
    shortQ: "Raydium AMM v4 pools still need a live OpenBook market ID whose base and quote mints match the new pool, so a copied or closed market ID, a reversed base and quote, or a market on another program makes pool creation fail — CPMM pools skip the market entirely",
    title: "Raydium Invalid Market ID When Creating a Pool: Fix | AutoCat",
    desc: "Raydium AMM v4 requires a live OpenBook market whose base and quote mints match the pool. A closed market, reversed mints, wrong program or an old Serum ID gives Invalid market; CPMM needs no market.",
    keywords: "raydium invalid market, raydium market id not found, raydium create pool openbook market, raydium amm v4 market, raydium cpmm no market id, serum market deprecated openbook, raydium pool creation failed",
    lede: "Raydium has two pool families with different requirements. AMM v4 pools are built on an OpenBook order book, so they take a market ID at creation; CPMM pools are a plain constant-product pool with no order book. When the AMM v4 form says the market is invalid, the market account itself is the problem, not the token.",
    short: [
      { b: "AMM v4 needs an OpenBook market.", t: "The market must be initialized on the OpenBook program, be open and have a base mint and quote mint that match the tokens you are pairing." },
      { b: "Base and quote order matters.", t: "Swapping the two mints in the form against the market's own base and quote makes Raydium reject the ID as mismatched even though the market exists." },
      { b: "CPMM needs no market.", t: "If you only need a standard pool, create a CPMM pool instead; it asks for the two mints, amounts and fees, with no market ID at all." }
    ],
    blocks: [
      {
        h: "Which pool type asks for a market ID",
        table: {
          head: ["Pool type", "Market ID required", "What it is for"],
          rows: [
            ["Raydium AMM v4", "Yes, an OpenBook market", "Classic liquidity pool that also routes orders through an OpenBook book"],
            ["Raydium CPMM", "No", "Constant-product pool for any two SPL tokens; the simplest way to launch a pair"],
            ["Raydium CLMM", "No", "Concentrated-liquidity pool with price ranges"],
            ["Old Serum market ID", "Usually rejected", "Legacy markets on the deprecated Serum program are not accepted as OpenBook markets"]
          ]
        }
      },
      {
        h: "Checking a market ID before you paste it",
        p: [
          "An OpenBook market is an account owned by the OpenBook program. Its data begins with the market header, including the base mint and quote mint public keys. You can check those three facts without connecting a wallet: the account exists, its owner is the OpenBook program, and its two mints are the tokens you are pairing in the same order."
        ],
        code: {
          lines: [
            "# 1. does the account exist, and who owns it?",
            "solana account <MARKET_ID> --url mainnet-beta | head -20",
            "",
            "# owner should be the OpenBook program:",
            "#   srmqPvymJeFKQ4zGQed1GFppgkRHL9kaELCbyksJtPX   (OpenBook v1)",
            "",
            "# 2. read the base and quote mints from the market header (bytes 8..72)",
            "#    offset 0   discriminator / padding",
            "#    offset 8   account flags",
            "#    offset 16  own address",
            "#    offset 48  vault signer nonce",
            "#    offset 56  base mint (32 bytes)",
            "#    offset 88  quote mint (32 bytes)",
            "",
            "# 3. compare with the pool you are creating:",
            "#    base mint  == token you picked as base",
            "#    quote mint == token you picked as quote"
          ]
        }
      },
      {
        h: "The usual reasons a valid market is rejected",
        p: [
          "A market ID copied from an old tutorial or an old token launch often points at a Serum market. Serum was deprecated and its markets are no longer readable by the current OpenBook program, so the Raydium instruction fails when it tries to deserialize the account.",
          "A market whose order book has been closed, or one created with a different token than the pool you are launching, is rejected the same way. OpenBook v2 markets are a different program with a different account layout and are not a drop-in replacement for an AMM v4 market ID."
        ],
        ul: [
          "<b>Check the owner program.</b> OpenBook v1 is <code>srmqPvymJeFKQ4zGQed1GFppgkRHL9kaELCbyksJtPX</code>; anything else is not the market AMM v4 expects.",
          "<b>Match base and quote.</b> A reversed pair fails even when the market is healthy.",
          "<b>Consider CPMM.</b> Unless you specifically need the AMM v4 order book integration, a CPMM pool avoids the market step completely."
        ],
        note: "Pool creation also costs a small SOL fee for the pool account and token vaults. Keep some SOL in the wallet beyond the tokens you are depositing."
      }
    ],
    faq: [
      { q: "Why is my OpenBook market ID rejected by Raydium?", a: "Raydium AMM v4 accepts only a live OpenBook market whose base and quote mints match the pool. A market closed on the deprecated Serum program, a market with different mints, or a reversed base and quote is rejected as an invalid market." },
      { q: "Do Raydium CPMM pools need a market ID?", a: "No. A CPMM pool takes the two mint addresses, the amount of each token and the fee configuration. It has no OpenBook order book, so no market account is created or checked." },
      { q: "What program owns an OpenBook v1 market?", a: "The OpenBook v1 program at srmqPvymJeFKQ4zGQed1GFppgkRHL9kaELCbyksJtPX. A market account owned by any other program, including Serum or OpenBook v2, does not match the AMM v4 account layout." },
      { q: "Can I use the same market for two different pools?", a: "No. The market's base and quote mints are fixed, so it only pairs those two tokens. A different token pair needs a different market, or a CPMM pool." }
    ],
    links: [
      { h: "/glossary/raydium-cpmm.html", t: "Raydium CPMM, defined", d: "The constant-product pool type that needs no OpenBook market account." },
      { h: "/qa/solana-raydium-cpmm-pool-create-fee.html", t: "Raydium CPMM pool creation fee", d: "What creating a CPMM pool costs and why the fee is charged in SOL." },
      { h: "/qa/raydium-lp-remove-liquidity-failed.html", t: "Raydium remove liquidity failed", d: "Why a withdrawal from a Raydium pool can fail after the pool exists." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-kamino-lend-withdraw-liquidity-error",
    group: "solana",
    date: "2026-12-20",
    tag: "Kamino · Lend",
    question: "Why does Kamino Lend say 'Withdraw exceeds available liquidity' or fail to withdraw my deposit?",
    shortQ: "Kamino Lend lends your deposited SOL or USDC out to borrowers, so the reserve only holds the part that is not borrowed; a withdrawal larger than that available liquidity fails until borrowers repay or new deposits arrive, and a reserve that is paused or used as collateral can also block it",
    title: "Kamino Lend Withdrawal Exceeds Available Liquidity | AutoCat",
    desc: "Kamino Lend reserves lend deposits out, so a full withdrawal can fail when utilisation is near 100 percent. Withdraw the available part, wait for repayments, or free collateral you borrowed against.",
    keywords: "kamino lend withdraw failed, kamino withdraw exceeds available liquidity, kamino lend utilisation, kamino reserve paused withdraw, kamino lend borrow apy liquidity, solana kamino liquidity error",
    lede: "A Kamino Lend market is a set of reserves, one per asset. Each reserve holds a small amount of liquid tokens and lends the rest to borrowers. The interest rate rises as utilisation rises, which keeps the market balanced, but it also means a reserve at very high utilisation cannot pay out every depositor at the same instant.",
    short: [
      { b: "Withdrawals come from unborrowed funds.", t: "The reserve's available liquidity is its total supply minus outstanding borrows; a withdrawal larger than that cannot be paid from the vault right now." },
      { b: "Utilisation near 100% is the common cause.", t: "When nearly everything is borrowed the borrow rate spikes, borrowers repay or new deposits arrive, and liquidity returns for withdrawals." },
      { b: "Paused reserves or collateral debt also block it.", t: "A paused reserve rejects withdrawals, and a deposit you borrowed against can only be withdrawn down to the health factor your debt allows." }
    ],
    blocks: [
      {
        h: "Reading the reserve before you withdraw",
        table: {
          head: ["Field in the reserve", "What it means for a withdrawal"],
          rows: [
            ["available liquidity", "Tokens sitting in the vault that can leave right now"],
            ["total supply and borrowed amount", "The whole market; utilisation is borrowed divided by supply"],
            ["withdraw limit", "A reserve-level cap on how fast liquidity can leave after a sudden deposit"],
            ["reserve paused", "All operations stop until governance unpauses the market"],
            ["your obligation", "If you borrowed against this deposit, only the part above the health limit is withdrawable"]
          ]
        }
      },
      {
        h: "How to confirm what is actually available",
        p: [
          "The Kamino Lend API and the on-chain reserve account both report the reserve's liquidity. The interface shows 'Available to withdraw' under the input box; that number is computed from the reserve's available liquidity and your obligation, not from the balance you originally deposited."
        ],
        code: {
          lines: [
            "// Kamino Lend SDK: read a reserve before building the tx",
            "const reserve = await kamino.getReserveState(marketAddress, mintAddress);",
            "console.log('available liquidity', reserve.liquidityAvailable);",
            "console.log('total supply      ', reserve.liquidityTotalSupply);",
            "console.log('borrowed          ', reserve.liquidityBorrowed);",
            "console.log('paused            ', reserve.reserveConfig.paused);",
            "",
            "// withdraw only what the reserve can pay right now",
            "const maxOut = reserve.liquidityAvailable.mul(0.99); // leave a small buffer"
          ]
        }
      },
      {
        h: "When it is a health-factor problem instead",
        p: [
          "If you deposited collateral, borrowed another asset and then try to withdraw the collateral, the transaction fails a solvency check rather than a liquidity check. In that case the fix is to repay part of the loan, deposit more collateral, or let the price of the collateral move in your favour.",
          "A reserve can also be paused by the Kamino team during an incident or an upgrade. A paused reserve rejects deposits, borrows and withdrawals alike; the market page shows a paused banner and the unpause is announced by the protocol."
        ],
        ul: [
          "<b>Try a smaller amount.</b> The interface caps the input at the currently available amount; withdrawing that portion often succeeds immediately.",
          "<b>Separate supply from collateral.</b> If the asset is also your debt collateral, check the borrow health shown on the position before withdrawing.",
          "<b>Watch the pause banner.</b> A paused reserve will not clear by retrying; wait for the unpause notice."
        ],
        note: "A withdrawal failure does not cost you the deposit and does not change your position. The transaction simply does not execute and the VE fee is not spent."
      }
    ],
    faq: [
      { q: "Why can I not withdraw all of my Kamino Lend deposit at once?", a: "Most of the deposit is lent to borrowers, so the reserve holds only the available liquidity. A withdrawal larger than that available amount fails until borrowers repay or new deposits increase the liquidity." },
      { q: "What does high utilisation mean on Kamino Lend?", a: "Utilisation is the borrowed amount divided by total supply. When it approaches 100 percent, the reserve has little left to pay depositors and the borrow interest rate rises to attract repayments and new deposits." },
      { q: "Why does Kamino say a reserve is paused?", a: "The protocol can pause a reserve during an incident or an upgrade. While paused, every operation on that reserve, including withdrawals, is rejected until governance unpauses it." },
      { q: "Does a failed withdrawal change my deposit?", a: "No. A transaction that fails on the solvency or liquidity check is rolled back, so your deposit balance, your debt and your health stay exactly as they were." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "Why a lending market's TVL can be large while its available liquidity is small." },
      { h: "/qa/solana-kamino-vault-withdraw-paused.html", t: "Kamino vault withdraw paused", d: "The separate Kamino vault product and what a withdrawal pause does there." },
      { h: "/qa/solana-marginfi-health-factor-borrow-limit.html", t: "MarginFi health factor", d: "How a borrow limit works on another Solana lending market." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-drift-deposit-not-credited-account",
    group: "solana",
    date: "2026-12-20",
    tag: "Drift · Deposits",
    question: "Why is my USDC deposit to Drift not showing, and does my Drift account need to be initialised first?",
    shortQ: "Drift credits deposits to a per-user subaccount that must exist before the deposit instruction runs, so USDC sent without initialising the account, sent to the vault address directly, or sent to a different subaccount has no deposit record to show until the account is created and the deposit is made correctly",
    title: "Drift Protocol Deposit Not Showing: Account Init and Subaccounts | AutoCat",
    desc: "A Drift deposit needs an initialised user account and the deposit instruction; a transfer without them has no subaccount record. Create the account, check the subaccount ID and the vault.",
    keywords: "drift deposit not showing, drift initialize user account, drift subaccount deposit, drift usdc deposit missing, drift protocol vault address, drift deposit transaction failed, solana drift account init",
    lede: "Drift is a perpetuals exchange built on a central limit order book on Solana. Unlike a wallet transfer, a deposit is an accounting entry inside the Drift program: it moves USDC into the protocol vault and credits a named user account and subaccount. If the user account does not exist when the deposit instruction runs, there is nowhere to credit.",
    short: [
      { b: "A deposit credits a subaccount.", t: "Drift stores balances per authority and subaccount ID; the first deposit usually initialises subaccount 0, and later ones can open more, each with its own collateral balance." },
      { b: "Initialise before you deposit.", t: "When the user account does not exist yet, the wallet flow sends an initialise instruction together with the deposit; a bare transfer from a wallet has no such instruction." },
      { b: "A plain USDC transfer is not a deposit.", t: "Sending USDC directly to Drift's vault address from a wallet does not create a Drift deposit record; deposits go through the Drift program's deposit instruction." }
    ],
    blocks: [
      {
        h: "What a Drift deposit looks like on chain",
        p: [
          "The Drift program keeps a <b>User</b> account per authority (your wallet) and up to a fixed number of subaccounts inside it. A deposit instruction names the authority, the user account, the subaccount ID, the spot market for USDC and the token accounts on both sides. Only after that instruction executes does the Drift UI show the balance.",
          "The vault that holds the pooled USDC is a protocol-owned token account. Its address is well known, but a transfer into it from an ordinary wallet bypasses the deposit instruction and leaves no entry in your user account."
        ],
        table: {
          head: ["What happened", "What the UI shows", "What to do"],
          rows: [
            ["Deposit landed before the user account existed", "Deposit tx may show as failed or the balance is 0", "Run the initialise-and-deposit flow in Drift for the correct subaccount"],
            ["USDC sent straight to the vault address", "Nothing in your Drift account", "The protocol cannot attribute a bare transfer automatically; contact Drift support with the tx signature"],
            ["Deposited to a different subaccount ID", "Subaccount 0 looks empty", "Switch subaccounts in the Drift UI; each has its own balance"],
            ["Deposit tx still pending or dropped", "Balance unchanged", "Check the signature status in a Solana explorer and retry with fresh blockhash"],
            ["Deposited on the wrong network", "Funds not on Drift at all", "Check whether the USDC went to a mainnet or devnet vault address"]
          ]
        }
      },
      {
        h: "Building the initialise and deposit instructions",
        p: [
          "The Drift TypeScript SDK wraps both instructions. A wallet that has never used Drift needs <code>initializeUserInstruction</code> before <code>deposit</code>; the SDK helper can build them in one transaction. The deposit amount is in USDC base units (six decimals), so 100 USDC is 100,000,000."
        ],
        code: {
          lines: [
            "// @drift-labs/sdk (outline)",
            "const user = deriveUserAccount(driftClient.provider.wallet.publicKey, 0);",
            "const exists = await driftClient.getUserAccount(user);",
            "",
            "if (!exists) {",
            "  const initIx = await driftClient.getInitializeUserAccountIx(0);",
            "  const depIx  = await driftClient.getDepositIx(",
            "    new BN(100_000_000),      // 100 USDC, 6 decimals",
            "    spotMarketIndex,          // USDC spot market",
            "    user",
            "  );",
            "  // send [initIx, depIx] together with ComputeBudget and a fresh blockhash",
            "} else {",
            "  await driftClient.deposit(new BN(100_000_000), spotMarketIndex, user);",
            "}"
          ]
        }
      },
      {
        h: "Checking whether the deposit really landed",
        p: [
          "Open the transaction signature in Solscan and read the instructions: a real deposit contains the Drift program ID and a deposit instruction, not just a System or SPL Token transfer. The transaction log is the evidence of what was credited; the Drift UI reads the same state a few seconds later.",
          "If the transaction succeeded but the balance is still missing, confirm the subaccount shown in the interface matches the subaccount ID in the instruction. A deposit to subaccount 1 is invisible while you are looking at subaccount 0."
        ],
        ul: [
          "<b>Use the deposit button in Drift.</b> It builds the initialise instruction when the account is new.",
          "<b>Check the subaccount selector.</b> Each subaccount has a separate collateral balance.",
          "<b>Never send USDC to the vault address by hand.</b> It has no way to know which user account should be credited."
        ],
        warn: "If a bare transfer to the vault address did happen, do not send more to 'fix' it. Save the transaction signature and contact Drift support, because recovery needs a manual credit or a program-level refund."
      }
    ],
    faq: [
      { q: "Do I have to initialise a Drift account before depositing?", a: "Yes, a deposit needs an existing Drift user account and subaccount to credit. The Drift interface sends the initialise instruction together with the first deposit, so using the deposit button handles both steps." },
      { q: "Why is my Drift deposit showing zero after a successful transaction?", a: "Check the subaccount selected in the interface, the network, and the transaction instructions. A deposit to a different subaccount or on another cluster will not appear in the one you are looking at." },
      { q: "What happens if I send USDC directly to Drift's vault address?", a: "The transfer reaches the vault but creates no deposit record, because the deposit instruction is what credits a user subaccount. Save the transaction signature and contact Drift support for a manual recovery." },
      { q: "How much USDC do I need for a first Drift deposit?", a: "The deposit is denominated in USDC with six decimals, and the subaccount needs enough collateral to cover the position you plan to open. The interface shows the amount after any deposit fee before you sign." }
    ],
    links: [
      { h: "/glossary/stop-loss.html", t: "Stop-loss, defined", d: "The order type that closes a Drift position before a larger loss is allowed to build." },
      { h: "/qa/solana-drift-perp-margin-liquidation.html", t: "Drift perp margin and liquidation", d: "How Drift computes margin, maintenance and liquidation once a deposit is credited." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Exchange deposit not credited", d: "The same missing-credit question at a centralised exchange and how a memo tag causes it." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-marginfi-withdraw-collateral-health",
    group: "solana",
    date: "2026-12-20",
    tag: "MarginFi · Withdrawals",
    question: "Why can't I withdraw my collateral on MarginFi after borrowing?",
    shortQ: "MarginFi judges every withdrawal against one account-wide health factor, the weighted value of your assets divided by the weighted liabilities; a withdrawal that would push health below the maintenance threshold is rejected, so repay some debt or add collateral first",
    title: "MarginFi: Can't Withdraw Collateral After Borrowing | AutoCat",
    desc: "MarginFi rejects a collateral withdrawal that would leave the weighted asset value below the liability threshold. Repay part of the loan, add collateral, or keep a buffer above maintenance health.",
    keywords: "marginfi withdraw collateral failed, marginfi health factor withdraw, marginfi cannot withdraw after borrow, marginfi maintenance health, solana marginfi withdraw error, marginfi free collateral",
    lede: "MarginFi is a lending market where an account can supply several assets and borrow against them together. It does not check each asset separately; it computes two weighted totals — what your assets are worth as collateral, and what your liabilities cost — and requires the first to stay above the second with a safety margin. A withdrawal shrinks the first number, so a borrow makes some of your collateral untouchable until the debt shrinks.",
    short: [
      { b: "Health is account-wide.", t: "All your deposits and all your borrows in one MarginFi account are combined into a single health ratio; withdrawing any collateral lowers it." },
      { b: "The maintenance threshold blocks withdrawals.", t: "A transaction that would take weighted assets below the liability-weighted maintenance requirement fails before anything changes." },
      { b: "Repay or add collateral to free it.", t: "Paying down debt or supplying more collateral raises health; the collateral you can withdraw is the amount that still leaves health above the threshold." }
    ],
    blocks: [
      {
        h: "Health factor and free collateral",
        p: [
          "MarginFi weights each asset by its collateral factor and each liability by its liability weight. The account is healthy while the weighted assets exceed the weighted liabilities. The interface shows this as a health percentage and a <i>free collateral</i> figure: the value you could still borrow, or remove, without falling under the threshold.",
          "The withdraw instruction runs the same risk engine on chain. Even if the wallet's cached numbers look fine, a price change or an interest accrual in the seconds before signing can make the withdrawal fail."
        ],
        table: {
          head: ["Situation", "Why the withdrawal fails", "What to do"],
          rows: [
            ["Borrowed against this deposit", "Removing it would push weighted assets below liabilities", "Repay part of the loan first, then withdraw the released portion"],
            ["Price of the collateral fell", "Asset value shrinks and health drops with it", "Add collateral or repay debt to restore the buffer"],
            ["Borrowed asset price rose", "Liability weight grows and health drops", "Repay more of the expensive asset or add more collateral"],
            ["Withdrawing the last bit of an asset", "Rounding and weights leave a small shortfall", "Leave a small buffer rather than withdrawing the exact maximum"]
          ]
        }
      },
      {
        h: "Reading health before building a withdrawal",
        p: [
          "The MarginFi SDK exposes the account's computed health and the free collateral for each asset. Print the maintenance health before and after the withdrawal you are planning; the second number must stay above zero."
        ],
        code: {
          lines: [
            "// @mrgnlabs/marginfi-client-v2 (outline)",
            "const account = await marginfiClient.getMarginfiAccount();",
            "const health = account.computeHealthComponents();",
            "console.log('assets weighted      ', health.assets);",
            "console.log('liabilities weighted ', health.liabilities);",
            "",
            "// what this account could withdraw if it repaid nothing:",
            "const free = account.computeFreeCollateral();",
            "console.log('free collateral      ', free);",
            "",
            "// after a repayment, refetch the account before withdrawing:",
            "await marginfiClient.repay(amount, bankAddress, account);",
            "const after = await marginfiClient.getMarginfiAccount();"
          ]
        }
      },
      {
        h: "What a rejected withdrawal does and does not cost",
        p: [
          "A withdrawal rejected by the risk check is a failed transaction: the collateral stays where it is, the debt is unchanged and no value is lost. The only cost is the network fee, which a failed transaction may still spend if it lands on chain.",
          "If the account is already below maintenance health because of a sharp price move, it is in liquidation territory. In that state only repaying debt or adding collateral restores the position; withdrawals stay blocked until health recovers."
        ],
        ul: [
          "<b>Repay first.</b> Repaying the loan releases the collateral tied to it.",
          "<b>Leave a buffer.</b> Prices move between the quote and the signature; do not withdraw down to the exact limit.",
          "<b>Watch the health bar.</b> A health close to 100 percent leaves no room for any withdrawal."
        ],
        note: "Health factor is a risk measure, not a price prediction. A deposit with a high collateral weight can still be liquidated if the market moves fast enough."
      }
    ],
    faq: [
      { q: "Why can I not withdraw collateral that I supplied myself on MarginFi?", a: "Once you borrow against it, the supplied asset secures the loan. MarginFi rejects a withdrawal that would take the account's weighted assets below its liability threshold, so you must repay debt or add collateral first." },
      { q: "What is MarginFi free collateral?", a: "Free collateral is the value you could still borrow or withdraw from an account without falling below the maintenance health requirement. It grows when you repay debt or add collateral and shrinks when prices move against you." },
      { q: "Does a failed MarginFi withdrawal lose my funds?", a: "No. The transaction is rejected by the risk check and leaves your supplies and borrows unchanged. Only the network fee of the failed attempt may be spent." },
      { q: "How do I withdraw everything and close a MarginFi position?", a: "Repay all liabilities first, wait for the repayment to confirm, then withdraw each supplied asset in turn. With nothing borrowed, the health check no longer blocks the withdrawals." }
    ],
    links: [
      { h: "/qa/crypto-aave-health-factor-liquidation-threshold.html", t: "Aave health factor", d: "The same weighted-collateral rule on Aave, with the liquidation threshold explained." },
      { h: "/qa/solana-marginfi-health-factor-borrow-limit.html", t: "MarginFi health and borrow limit", d: "How the same health number caps what you can borrow in the first place." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What a lending market's TVL measures and what it does not promise." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-sanctum-lst-price-depeg",
    group: "solana",
    date: "2026-12-20",
    tag: "Sanctum · LSTs",
    question: "Why is my Sanctum LST worth less than SOL, and can I unstake it instantly?",
    shortQ: "An LST such as INF or bonkSOL trades at its own market price and can sit below the SOL amount it represents; Sanctum's instant unstake swaps it back at a quoted rate with a fee, while redeeming for the full underlying SOL waits for the stake to deactivate at the epoch boundary",
    title: "Sanctum LST Below SOL Price: Instant Unstake vs Delayed | AutoCat",
    desc: "A Sanctum LST can trade below its SOL backing when sellers outnumber buyers. Instant unstake pays a quoted rate and fee immediately; full redemption deactivates stake and waits for the epoch.",
    keywords: "sanctum lst depeg, sanctum instant unstake, inf price below sol, bonksol unstake, sanctum lst exchange rate, solana lst discount, sanctum router fee, solana liquid staking unstake time",
    lede: "A liquid staking token represents a claim on staked SOL, but it trades on a market of its own. When more people want out than in, the token's price can fall below the SOL value of the stake behind it. Sanctum runs a router that can swap an LST back to SOL immediately at a quoted rate, which is convenient but not always the same as redeeming the underlying stake for full value.",
    short: [
      { b: "Market price can be below backing.", t: "An LST like INF or bonkSOL is bought and sold on pools; its price is set by supply and demand and can trade at a discount to the SOL value of the staked assets." },
      { b: "Instant unstake is a swap with a quote.", t: "Sanctum's instant unstake route swaps the LST for SOL right away at the rate the pool offers and charges a small fee; the quote shows exactly how much SOL you will get." },
      { b: "Full redemption waits for the epoch.", t: "Redeeming the underlying stake deactivates it and pays out after the stake cooldown at the epoch boundary, which is the slower path to the full exchange rate." }
    ],
    blocks: [
      {
        h: "Instant unstake compared with delayed redemption",
        table: {
          head: ["Path", "How long", "Rate you get", "When to use it"],
          rows: [
            ["Instant unstake (Sanctum router)", "Seconds", "Current pool quote minus the router fee", "You want SOL now and accept the market rate"],
            ["Delayed redeem of the LST", "Until the next epoch boundary after deactivation", "The LST's exchange rate to SOL", "You are not in a hurry and want the full rate"],
            ["Sell on a DEX", "Seconds", "Market price, plus slippage and pool fees", "When the pool price is better than the instant-unstake quote"]
          ]
        }
      },
      {
        h: "Where the discount comes from",
        p: [
          "Staked SOL is locked: it cannot leave the validator until the epoch ends. An LST lets holders trade that locked claim, but whoever buys it is taking on the wait and the validator risk. If many holders want to exit at once, the pool price drops until buyers appear, and the token trades below the SOL value of its stake.",
          "Sanctum's router is designed to route an unstake through the deepest available liquidity, including other LSTs and the protocol's own pools. The quote it returns already reflects the current discount and its fee, so a large gap between the LST's listed exchange rate and the instant quote is normal in a stressed market."
        ],
        code: {
          lines: [
            "// Sanctum LST API / router quote (outline)",
            "const list = await fetch('https://sanctum-s-api.fly.dev/v1/sol-lst').then(r => r.json());",
            "// each LST has a mint, a symbol and a price in SOL; compare:",
            "//   exchange rate on chain (what the stake is worth in SOL)",
            "//   market price in SOL (what the pool pays today)",
            "",
            "// before unstaking, request a quote and print both numbers:",
            "//   amountIn  = your LST balance",
            "//   amountOut = quoted SOL from the router (already includes the fee)",
            "// do not sign if amountOut is far below the exchange-rate value you expected"
          ]
        }
      },
      {
        h: "Why a small discount is not a failure",
        p: [
          "LST prices move with the market. A discount of a fraction of a percent is normal and is paid for the liquidity of being able to exit without waiting. A large discount means the exit pool is thin or the market is stressed; in that case waiting for the delayed redeem may recover more, provided you are comfortable holding the LST through the wait.",
          "Check the exchange rate and the pool price separately. The exchange rate comes from the stake accounts the LST controls and does not change when the market price dips; the pool price is what someone will pay you right now."
        ],
        ul: [
          "<b>Compare three numbers:</b> the on-chain exchange rate, the pool price and the instant-unstake quote.",
          "<b>Watch the validator set.</b> An LST that spreads stake across many validators has less single-validator risk than one tied to a single operator.",
          "<b>Do not panic-sell into a thin pool.</b> Large market sells can move the price further against you."
        ],
        warn: "An instant-unstake quote is not a guarantee of the exchange rate. If the quote is far below the on-chain rate, the faster exit is simply selling at a discount."
      }
    ],
    faq: [
      { q: "Why is my Sanctum LST worth less than the SOL I staked?", a: "The LST trades on its own market. When sellers outnumber buyers the pool price falls below the SOL value of the stake, which is a market discount, not a change in the amount of SOL staked per token." },
      { q: "How long does Sanctum instant unstake take?", a: "It is a swap, so it completes in one transaction once you approve the quote. The rate is the pool quote minus the router fee, which can be below the LST's on-chain exchange rate." },
      { q: "Can I redeem an LST for the full SOL amount instead?", a: "Yes, through the delayed redemption path, which deactivates the underlying stake and pays out after the epoch boundary. It takes days rather than seconds but pays the exchange rate rather than the discounted pool price." },
      { q: "Does a depeg mean the LST is broken?", a: "Not by itself. A small discount is normal for a liquid staking token. A large discount shows the exit pool is thin or the market is stressed, and the on-chain exchange rate is the number to check for the underlying stake." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How staked value and pool liquidity differ in a liquid staking token." },
      { h: "/qa/solana-sanctum-lst-infinity-swap.html", t: "Sanctum INF swap", d: "How swapping between Sanctum LSTs works and where the quote comes from." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Solana unstake deactivation epoch", d: "Why native staked SOL takes an epoch to become withdrawable." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-magic-eden-nft-escrow-settlement",
    group: "solana",
    date: "2026-12-20",
    tag: "Magic Eden · Escrow",
    question: "Why didn't my Magic Eden NFT show up after purchase, or where is it held in escrow?",
    shortQ: "A Solana marketplace listing can move the NFT into a program-owned escrow account while it is for sale, so neither wallet holds it during the listing; after a confirmed sale the escrow releases it to the buyer, and until the transaction confirms the NFT stays in the escrow or the seller's wallet",
    title: "Magic Eden NFT Not Showing After Purchase: Escrow | AutoCat",
    desc: "An escrowed Magic Eden listing parks the NFT in a marketplace-owned account until sale. If it is missing, check the transaction, escrow and the wallet's hidden token accounts before assuming loss.",
    keywords: "magic eden nft not showing, magic eden escrow solana, magic eden listing escrow account, nft purchased not in wallet solana, magic eden settlement delay, solana nft escrow unlock, magic eden missing nft",
    lede: "On Solana an NFT is a token in a token account, and a marketplace can only sell it if it has the authority to move it. Magic Eden does that in one of two ways: the seller signs a listing that gives the marketplace programme authority, or the NFT is transferred into an escrow account controlled by the programme. In both cases the NFT can be visibly absent from every wallet during the sale.",
    short: [
      { b: "Escrow holds the NFT during listing.", t: "With an escrowed listing the NFT sits in a programme-owned token account, not in the seller's wallet, until the sale settles or the listing is cancelled." },
      { b: "Settlement follows the transaction.", t: "When the buyer's purchase transaction confirms, the escrow releases the NFT to the buyer's token account; a transaction that is still pending or failed leaves it where it was." },
      { b: "A missing NFT is usually indexing or a hidden token.", t: "Check the purchase signature on Solscan, then the wallet's token accounts; wallets and marketplaces can take a few seconds to index a new NFT." }
    ],
    blocks: [
      {
        h: "Where the NFT is at each stage",
        table: {
          head: ["Stage", "Who holds the NFT", "What you see in the wallet"],
          rows: [
            ["Listed, not sold", "Magic Eden escrow or the seller's wallet with delegated authority", "Seller may not see it in the wallet while escrowed"],
            ["Sale tx pending", "Still in escrow until the transaction confirms", "Neither side sees it change yet"],
            ["Sale confirmed", "Buyer's token account", "Buyer sees it after the wallet refreshes"],
            ["Listing cancelled", "Returned to the seller", "Seller sees it again once the cancel transaction confirms"],
            ["Listing expired", "Still in escrow until withdrawn", "Seller must cancel or withdraw the listing to get it back"]
          ]
        }
      },
      {
        h: "Checking the purchase transaction",
        p: [
          "The transaction signature is the proof of what happened. Open it in Solscan and look at the token balance changes: a successful purchase shows the NFT's mint leaving the escrow token account and arriving in the buyer's token account. A failed or dropped transaction shows no such change, and the NFT never left escrow.",
          "If the transaction succeeded, check the buyer wallet's token accounts directly rather than relying on the marketplace page. The NFT may be in a token account the wallet has hidden or flagged as spam, or the marketplace's own index may simply be a few seconds behind."
        ],
        code: {
          lines: [
            "# list the token accounts of a wallet for one NFT mint (read-only)",
            "solana spl-token accounts --owner <WALLET> --url mainnet-beta | grep <MINT>",
            "",
            "# or read the largest token accounts for the mint itself:",
            "curl -s https://api.mainnet-beta.solana.com -X POST -H 'content-type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getTokenLargestAccounts\",\"params\":[\"<MINT>\"]}'",
            "",
            "# then getAccountInfo on the largest token account and read its owner;",
            "# the token account's owner field is the wallet or the escrow program PDA"
          ]
        }
      },
      {
        h: "When the NFT is stuck in escrow",
        p: [
          "An expired listing can leave the NFT in escrow until the seller cancels or withdraws it. In Magic Eden, open the seller dashboard, find the listing under inactive or expired items, and use the cancel action; the transaction returns the NFT to the seller's wallet.",
          "If the marketplace interface no longer shows the listing, the escrow account can still be inspected on chain: a token account owned by the escrow programme whose owner field is the user's wallet or the listing PDA. Support can identify the listing from the original list transaction signature."
        ],
        ul: [
          "<b>Save the transaction signature.</b> It is the only unambiguous record of the listing or the purchase.",
          "<b>Refresh the wallet's token list.</b> Wallets cache token accounts and can hide new NFTs until a manual refresh.",
          "<b>Cancel expired listings.</b> An expired listing still holds the NFT in escrow until it is withdrawn."
        ],
        warn: "Never accept an offer to 'unlock' or 'recover' an escrowed NFT by visiting a link and connecting your wallet. Cancelling a listing is done inside the marketplace with your own signature."
      }
    ],
    faq: [
      { q: "Where does my NFT go when I list it on Magic Eden?", a: "Depending on the listing type it stays in your wallet with delegated authority or moves to a marketplace escrow account. In the escrowed case it is not visible in your wallet until the listing sells or is cancelled." },
      { q: "Why did my NFT not arrive after a Magic Eden purchase?", a: "First check the purchase transaction on Solscan. If it confirmed and shows the NFT arriving in your token account, refresh the wallet and look for hidden tokens; if it did not confirm, the NFT is still in escrow." },
      { q: "How do I get an expired Magic Eden listing back?", a: "Open the seller dashboard, find the expired listing and cancel it. The cancel transaction returns the NFT from escrow to your wallet, and you may need a little SOL for the fee." },
      { q: "Can a seller cancel a listing after someone buys it?", a: "No. Once the purchase transaction confirms, the sale is settled on chain. A cancel is only effective before the sale transaction executes." }
    ],
    links: [
      { h: "/qa/solana-nft-compressed-cnft-not-showing.html", t: "Compressed NFT not showing", d: "Why a compressed NFT can be missing from a wallet even when it exists on chain." },
      { h: "/qa/solana-magic-eden-listing-expired.html", t: "Magic Eden listing expired", d: "What an expired listing means and how to relist or recover the NFT." },
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority, defined", d: "Who can change an NFT's name, image and attributes, and why the escrow does not." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-tensor-collection-bid-nft-not-sold",
    group: "solana",
    date: "2026-12-20",
    tag: "Tensor · Collection bids",
    question: "Why did my Tensor collection bid not buy the NFT I expected, or why am I stuck with one I did not want?",
    shortQ: "A Tensor collection bid is a standing offer that any qualifying NFT in the collection can fill, so you can receive a different token than the one you pictured; a bid with no matching seller stays open and holds your SOL in escrow until it is cancelled or expires",
    title: "Tensor Collection Bid Bought a Different NFT or Stays Open | AutoCat",
    desc: "A Tensor collection bid accepts any NFT matching the collection and filters, so the one delivered may not be the one you imagined. Unfilled bids lock SOL in escrow until cancelled or expired.",
    keywords: "tensor collection bid, tensor bid bought different nft, tensor offer not filling, tensor cancel bid sol locked, tensor collection offer escrow, solana nft collection bid explained",
    lede: "Tensor offers two ways to buy without waiting for a seller: a trait or collection bid, and a specific NFT bid. A collection bid is not tied to one mint. It is a programme-level offer that says 'I will pay this much for any NFT in this collection that fits these filters', and any seller can accept it by transferring a matching NFT.",
    short: [
      { b: "A collection bid is not tied to one NFT.", t: "It applies to every NFT in the collection that meets the filters, so the seller decides which one fills it, not the bidder." },
      { b: "The bid holds your SOL in escrow.", t: "While the offer is open its funds sit in an escrow account; they are released to the seller on a fill, or returned when you cancel or the bid expires." },
      { b: "Trait filters narrow what can fill it.", t: "If you bid for a collection with a trait filter, only NFTs that match the filter can be accepted; a bid with no filter can be filled by the least valuable item in the collection." }
    ],
    blocks: [
      {
        h: "Collection bid against NFT bid",
        table: {
          head: ["Type", "What can fill it", "Where the SOL goes", "How to exit"],
          rows: [
            ["Collection bid, no filter", "Any NFT in the collection", "Escrow account until a seller accepts", "Cancel the bid to release the SOL"],
            ["Collection bid with trait filters", "Only NFTs matching the traits", "Escrow account until a seller accepts", "Cancel the bid"],
            ["Specific NFT bid", "Only the named mint", "Escrow account", "Cancel the bid"],
            ["Buy now purchase", "The named listing only", "Paid to the seller at once", "No exit after it confirms"]
          ]
        }
      },
      {
        h: "Why the NFT you got is not the one you pictured",
        p: [
          "With a collection bid, the interface may show the collection's floor NFT as an example, but that image is illustrative. The moment a seller transfers any qualifying item, the bid is filled at the price you set. If you meant one particular mint, you needed a specific NFT bid or a buy-now purchase.",
          "A trait filter only helps if the marketplace's filter engine and the on-chain bid agree on the traits. A bid created with broad or missing filters will accept the cheapest qualifying item as soon as a seller notices it."
        ],
        code: {
          lines: [
            "// check the bids your wallet has open (Tensor API, read-only)",
            "// GET https://api.tensor.so/graphql  with your wallet address as maker",
            "// look at:",
            "//   bid id, collection, price, escrow, filters",
            "",
            "// cancel a bid: the returned SOL goes back to the wallet",
            "// (constructor call via Tensor SDK or the marketplace Cancel button)",
            "//   tcomp.cancel_bid(owner, bidState, ...)",
            "",
            "// after a fill, the NFT arrives in your wallet; there is no undo",
            "// on-chain. If you did not want it, you would have to sell it again."
          ]
        }
      },
      {
        h: "Cancelling an open bid",
        p: [
          "While a bid is open, the funds are not in your wallet's spendable balance. They are in an escrow account the bid programme controls. Cancelling the bid before it is filled returns the full amount, minus the network fee of the cancel transaction.",
          "Some bids are set to expire automatically; an expired bid releases the funds without a cancel transaction. Check the bid's expiry in the marketplace before assuming the SOL is gone: it is locked, not lost."
        ],
        ul: [
          "<b>Use a specific NFT bid</b> when you have a particular mint in mind.",
          "<b>Add trait filters</b> to a collection bid if you care about the item's properties.",
          "<b>Cancel bids you no longer want.</b> An open collection bid can be filled at any moment while the collection floor moves."
        ],
        note: "A collection bid at the floor price will be filled first by the floor. Bidding below the floor simply leaves the offer open until someone sells into it or it expires."
      }
    ],
    faq: [
      { q: "Why did my Tensor collection bid buy a different NFT than I expected?", a: "A collection bid accepts any NFT in the collection that matches its filters. If you wanted one specific mint you needed a specific NFT bid; a collection bid can be filled by whichever qualifying item a seller chooses to transfer." },
      { q: "Where is my SOL while a Tensor bid is open?", a: "It sits in an escrow account controlled by the bid programme so the seller knows the offer can be paid. Cancelling the bid returns it to your wallet, and an expired bid releases it automatically." },
      { q: "Can I cancel a Tensor bid after it is filled?", a: "No. Once a seller accepts the bid the transaction settles on chain and the NFT is yours. You can only cancel a bid that has not been filled yet." },
      { q: "What happens when a Tensor bid expires?", a: "The bid can no longer be filled and its escrowed SOL is released back to the wallet. Some interfaces show it as expired before the release transaction has been confirmed, so allow a little time." }
    ],
    links: [
      { h: "/qa/solana-tensor-bid-pool-insufficient-sol.html", t: "Tensor bid pool and SOL", d: "Why a bid or pool action can fail when the wallet is short of SOL for fees or rent." },
      { h: "/qa/solana-magic-eden-listing-expired.html", t: "Magic Eden listing expired", d: "What happens to a listing after it expires and how to get the NFT back." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How escrowed bid funds and other locked value are counted." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-ledger-6985-denied-by-user",
    group: "solana",
    date: "2026-12-20",
    tag: "Ledger · Status 0x6985",
    question: "Why does Ledger show 'Transaction rejected' or status 6985 when I approve a Solana swap?",
    shortQ: "Status word 0x6985 means conditions of use were not satisfied — the Ledger app returned a rejection, usually because the request was declined on the device, could not be shown safely, or the Solana app is too old to parse the transaction, so check the device prompt and update the Solana app",
    title: "Ledger Solana Swap Fails With 6985 Denied by User | AutoCat",
    desc: "Ledger status 0x6985 is a rejection from the device app, not a network error. It can be a declined prompt, an unreadable transaction or an old Solana app. Check the device screen and app version.",
    keywords: "ledger 6985 solana, ledger denied by user 0x6985, ledger transaction rejected solana, ledger solana app error, phantom ledger 6985, solana ledger blind signing, ledger status word 6985",
    lede: "When a wallet asks a Ledger device to sign a Solana transaction, the Solana app on the device parses it, shows what it can and waits for a physical confirmation. If anything in that flow says no, the device answers with a status word instead of a signature. 0x6985 is the most common one, and its official meaning is 'conditions of use not satisfied' — the device declined the request.",
    short: [
      { b: "0x6985 is a device rejection.", t: "The Ledger returned a status word instead of a signature; the transaction never reached the network, so nothing was sent or swapped." },
      { b: "The device prompt is the first place to look.", t: "A 'Transaction rejected' or a 'denied' prompt means the approve button was not pressed, the prompt timed out, or the screen showed an unexpected action the user declined." },
      { b: "An outdated Solana app can reject valid transactions.", t: "If the app cannot parse the transaction's instructions or message version, it refuses to sign; updating the Ledger Solana app to the latest version fixes the parse." }
    ],
    blocks: [
      {
        h: "Common Ledger status words on Solana",
        table: {
          head: ["Status", "Meaning", "Usual cause"],
          rows: [
            ["0x6985", "Conditions of use not satisfied", "User declined, prompt timed out, or the app refused the transaction"],
            ["0x6d00", "Instruction not supported", "The Solana app is not open on the device, or the wrong app is active"],
            ["0x6e00", "Wrong CLA", "The wallet is talking to another Ledger app"],
            ["0x6a80", "Invalid data", "The transaction or message is malformed, or the app cannot parse it"],
            ["0x6982", "Security status not satisfied", "The device is locked and needs its PIN"]
          ]
        }
      },
      {
        h: "What to check on the device and in the wallet",
        p: [
          "First confirm the Solana app is open on the Ledger and the device is unlocked with its PIN. A wallet that sends the request while the Ethereum app is open receives 0x6e00 or 0x6d00 rather than a confirmation prompt.",
          "Then read the device screen carefully. On a Solana transaction the app shows the fee payer, the amount and the program it is calling where it can decode them. If the screen shows something unexpected, the right move is to reject it and find out why the wallet built it that way, rather than pressing approve."
        ],
        code: {
          lines: [
            "// Ledger status words as returned by @ledgerhq/errors",
            "// 0x6985  -> \"Conditions of use not satisfied\"   (Denied by user)",
            "// 0x6d00  -> \"Instruction not supported\"",
            "// 0x6e00  -> \"Wrong CLA\"",
            "// 0x6a80  -> \"Invalid data\"",
            "// 0x6982  -> \"Security status not satisfied\"",
            "",
            "// checking in a wallet log or an e2e test:",
            "if (/6985/i.test(err.message)) {",
            "  // device declined: nothing was signed and nothing was broadcast",
            "}",
            "",
            "// the fix order:",
            "// 1. open the Solana app on the Ledger and unlock it",
            "// 2. update Solana app to the latest version in Ledger Live",
            "// 3. retry and read the device screen before approving"
          ]
        }
      },
      {
        h: "When the transaction is unreadable to the app",
        p: [
          "Ledger's Solana app parses the transaction to display it. A transaction that uses a feature the installed app version does not know, such as a newer message version or a program's custom instruction, can be rejected outright or require blind signing to be enabled in the app settings.",
          "Blind signing means the device signs without showing the instruction details, so use it only for the wallet or program you expect. If a swap from a known aggregator fails until blind signing is on, the underlying issue is still an old app; updating it is the better fix."
        ],
        ul: [
          "<b>Open the Solana app first.</b> The device must be on the Solana app, unlocked, with no other app active.",
          "<b>Update the Solana app.</b> In Ledger Live, remove and reinstall or update the app to the latest version.",
          "<b>Watch the prompt timeout.</b> The device screen goes back to the dashboard after a short time and returns 0x6985 if nothing is pressed."
        ],
        warn: "If a site tells you to install a 'fix' or enter your recovery phrase to solve a Ledger error, it is a scam. Ledger support never asks for the 24 words."
      }
    ],
    faq: [
      { q: "What does Ledger status 0x6985 mean?", a: "0x6985 is 'conditions of use not satisfied'. The Solana app on the Ledger declined the request, usually because the prompt was rejected or timed out, or because the app could not parse the transaction. No signature was produced." },
      { q: "Did my swap happen when Ledger returned 6985?", a: "No. The device returned an error instead of a signature, so no signed transaction was produced and nothing was broadcast to Solana." },
      { q: "Why does Ledger reject a transaction the wallet says is valid?", a: "The device app parses and displays the transaction independently. An outdated Solana app or an unsupported message feature can make it refuse; update the app and retry while reading the device prompt." },
      { q: "Do I need blind signing enabled on Ledger for Solana?", a: "Some transactions require it when the app cannot decode the program instruction. Prefer updating the Solana app first, and enable blind signing only when you trust the wallet and the programme you are calling." }
    ],
    links: [
      { h: "/qa/solana-ledger-blind-signing-required.html", t: "Ledger blind signing required", d: "What blind signing is, when a Ledger asks for it, and the risk of leaving it on." },
      { h: "/qa/solana-ledger-transport-error-device-not-found.html", t: "Ledger TransportError", d: "When the wallet cannot reach the device at all rather than getting a rejection." },
      { h: "/qa/solana-ledger-solana-app-update-required.html", t: "Ledger Solana app update", d: "How an old app version causes failed transactions and how to update it in Ledger Live." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-sign-in-with-solana-siws-domain-mismatch",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Sign in with Solana",
    question: "Why does 'Sign in with Solana' fail verification or show the wrong domain?",
    shortQ: "Sign in with Solana is a signed plain-text message whose domain, address, nonce and issue time must match what the site expects; a domain that differs from the one the server checks, a reused or expired nonce, or a wallet that signed a different message makes verification fail even though the signature is valid",
    title: "Sign in with Solana Fails Verification or Domain Mismatch | AutoCat",
    desc: "SIWS verifies an ed25519 signature over a structured message. The domain, address, nonce and time must match the server's request exactly, or a valid wallet signature is still rejected.",
    keywords: "sign in with solana verification failed, siws domain mismatch, sign in with solana nonce, phantom signin verify, solana wallet sign message login, siws spec, sign in with solana server verify",
    lede: "Sign in with Solana, or SIWS, lets a wallet prove it controls an address by signing a readable message instead of sending a transaction. There is no gas and no on-chain record; the server checks an ed25519 signature over the exact text the user saw. Because the message is plain text, almost every failure is a mismatch between what the wallet signed and what the server rebuilt.",
    short: [
      { b: "The domain must match the site.", t: "The message includes the domain the wallet displayed; the server must check that it equals its own origin, or a signature harvested on one site could log in to another." },
      { b: "The nonce is single-use and time-bound.", t: "The server issues a nonce and an expiry; a reused nonce or an expired issuedAt window is rejected even with a correct signature." },
      { b: "Verify the exact bytes, not a rebuilt message.", t: "The server should verify the signature against the exact message string the wallet returned, and compare its parsed fields, rather than reconstructing a message and hoping the whitespace matches." }
    ],
    blocks: [
      {
        h: "What the signed message contains",
        table: {
          head: ["Field", "Example", "What the server checks"],
          rows: [
            ["domain", "app.example.com", "Equals the origin the request came from; no port or path mismatch"],
            ["address", "wallet base58 address", "Matches the account being logged in and is the signer"],
            ["statement", "Sign in to Example", "Optional, shown to the user; if present it must be the expected text"],
            ["uri", "https://app.example.com", "Site URI is consistent with the domain"],
            ["nonce", "random 8+ characters", "Stored server-side for this login attempt, single use, unexpired"],
            ["issuedAt / expirationTime", "ISO 8601 timestamps", "Now lies inside the allowed window, usually a few minutes"]
          ]
        }
      },
      {
        h: "Verifying in the server",
        p: [
          "A Solana signature is an ed25519 signature over the UTF-8 bytes of the message, made with the wallet's private key. The server decodes the address (base58), validates the message fields and verifies the signature against the returned message bytes. The nonce is consumed on success so it cannot be replayed.",
          "A common bug is checking the signature against a message the server formatted itself. The wallet may add a newline or phrase the statement slightly differently. Compare against the returned message bytes and check the fields you need."
        ],
        code: {
          lines: [
            "// server-side check (Node, tweetnacl / @noble/ed25519)",
            "import nacl from 'tweetnacl';",
            "import bs58 from 'bs58';",
            "",
            "function verifySiws({ message, signature, publicKey, expectedDomain, expectedNonce }) {",
            "  // 1. signature over the exact message bytes",
            "  const msg = new TextEncoder().encode(message);",
            "  const sig = bs58.decode(signature);",
            "  const pub = bs58.decode(publicKey);",
            "  if (!nacl.sign.detached.verify(msg, sig, pub)) return false;",
            "  // 2. parse and check the fields (domain, nonce, issuedAt, address)",
            "  // 3. consume the nonce so it cannot be replayed",
            "  return message.includes('Domain: ' + expectedDomain) &&",
            "         message.includes('Nonce: ' + expectedNonce);",
            "}"
          ]
        }
      },
      {
        h: "Why the wallet shows a different domain",
        p: [
          "The wallet displays the domain from the message the dApp sent. If the dApp is opened from a preview URL, an IPFS gateway or a different subdomain than the production server, the message says that origin, and the production server that checks its own domain rejects it.",
          "A dApp testing on localhost with a tunnel can also produce a domain that changes every time the tunnel restarts. The server should either accept that origin in development or the dApp should request the login from the same origin it will verify on."
        ],
        ul: [
          "<b>Sign and verify the same string.</b> Do not rebuild the message on the server; parse the returned message and check its fields.",
          "<b>Store nonces with an expiry.</b> One nonce per login attempt, deleted after a successful verification.",
          "<b>Match the origin exactly.</b> A preview URL or a www subdomain is a different domain to the verifier."
        ],
        note: "A signature that logs in proves control of the address at that moment. It is not a transaction and spends no SOL; never ask the user to approve a transaction when the site only needs a login."
      }
    ],
    faq: [
      { q: "Why does Sign in with Solana say verification failed when Phantom signed?", a: "The server probably rebuilt the message instead of verifying the exact message the wallet returned, or the domain and nonce fields did not match. Verify the returned bytes and compare every field the server depends on." },
      { q: "Does Sign in with Solana cost gas or send a transaction?", a: "No. It is an ed25519 signature over a text message, so nothing is broadcast and no SOL is spent. If a site asks you to approve a transaction to log in, that is not a plain SIWS login." },
      { q: "Why does the wallet show a different domain than the website?", a: "The message carries whatever domain the dApp put in it. A preview URL, IPFS gateway or different subdomain produces a different domain, which the production server then rejects as a mismatch." },
      { q: "Can a Sign in with Solana signature be reused?", a: "Not if the server enforces a single-use nonce with an expiry. Without that check a captured signature could log in again until the account's nonce changes." }
    ],
    links: [
      { h: "/qa/solana-walletconnect-session-expired-qr.html", t: "WalletConnect session expired", d: "How wallet pairing sessions expire and how to reconnect cleanly." },
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why the address that signs may differ from the one you expect after a restore." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What a wallet can show you about a request before you approve it." }
    ]
  }
];
