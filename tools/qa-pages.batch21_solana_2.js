#!/usr/bin/env node
/* =====================================================================
   Batch 21b (2026-12-20): ten more Solana answers — cancelling Jupiter
   DCA and limit orders, cancelling stale Squads proposals, executing an
   SPL Governance proposal, a new pair missing from DexScreener, Kamino
   Lend borrow limits, Meteora DLMM swap slippage, Solflare and Phantom
   forgotten passwords, and a stake account stuck behind a lockup.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 11 */
  {
    slug: "solana-jupiter-dca-cancel-refund-sol",
    group: "solana",
    date: "2026-12-20",
    tag: "Jupiter · DCA",
    question: "How do I cancel a Jupiter DCA order and get my SOL and tokens back?",
    shortQ: "A Jupiter DCA order keeps the unspent input token in its own DCA account and sends each filled cycle's output straight to your wallet; closing the order withdraws the remaining input and returns the account rent, but only the wallet that created the order can close it and it needs a little SOL for the transaction fee",
    title: "How to Cancel a Jupiter DCA Order and Get SOL Back | AutoCat",
    desc: "A Jupiter DCA order holds unspent input in its own account and sends filled output to your wallet. Close the order from the creating wallet to get the rest back and reclaim rent.",
    keywords: "jupiter dca cancel, jupiter dca close order, jupiter dca withdraw sol, jupiter dca refund, jupiter dca account rent, jupiter dca stopped working, jupiter dca stuck",
    lede: "A Jupiter DCA (dollar-cost averaging) order is a small on-chain account that holds the input token you committed and executes swaps on a schedule. Each time a cycle fills, the output token is sent to your wallet and the input spent leaves the DCA account. Whatever has not been spent stays inside that account until you close the order — it does not sit in your wallet balance, which is why the SOL or USDC 'disappears' from the wallet view when the order is opened.",
    short: [
      { b: "The input waits inside the DCA account.", t: "When you open a DCA order the whole input amount leaves your wallet and is held by the order. Each filled cycle spends a slice of it and sends the bought token to you." },
      { b: "Close the order to get the rest.", t: "Cancelling and closing withdraws the unspent input back to the owner's wallet and closes the account, returning its rent deposit." },
      { b: "Only the owner wallet can close it.", t: "The close transaction must be signed by the wallet that created the DCA. A different wallet will not see the order or be allowed to close it." }
    ],
    blocks: [
      {
        h: "Where your funds are while an order is open",
        p: [
          "Opening a DCA order creates a DCA account owned by your wallet. The account stores the input mint, the output mint, the amount per cycle, the interval and the remaining input. The Jupiter DCA program (with its keeper) runs the cycles. Output tokens are transferred to the owner's associated token account each time a cycle fills; the input balance in the DCA account goes down by the slice spent.",
          "Because the input lives in the DCA account, your wallet's token balance does not include it. A wallet UI that values only wallet token accounts will show less SOL than you started with — the difference is still yours, inside the order.",
          "If the order has completed every cycle, the account may simply be left open with zero remaining input plus its rent deposit. Closing it still returns that rent."
        ],
        table: {
          head: ["Order state", "Input left in the order", "How to get it back"],
          rows: [
            ["Active with cycles remaining", "All unspent slices", "Close the order to stop the schedule and withdraw the remainder"],
            ["Paused or no longer filling", "The remainder is still in the account", "Close the order from the creating wallet"],
            ["Completed all cycles", "Zero, plus the rent deposit", "Close the order to reclaim the rent"],
            ["Order not visible in the app", "Still on chain under the owner", "Reconnect the creating wallet, or look up the DCA account on an explorer"],
            ["Close transaction fails", "Needs the owner signature and SOL for fees", "Use the same wallet and leave a small SOL balance"]
          ]
        }
      },
      {
        h: "Closing the order",
        p: [
          "In the Jupiter DCA interface open your DCA orders, pick the order and choose close (sometimes shown as cancel). The transaction returns any remaining input to your wallet and closes the DCA account, refunding its rent. If the interface is not listing the order, the same action is a program instruction — <code>closeDcaAccount</code> in the DCA SDK — sent from the owner wallet with the DCA account address and the owner's token accounts."
        ],
        code: {
          lines: [
            "// Jupiter DCA SDK (pseudocode): close an order and take back the input",
            "import { closeDcaAccount } from '@jup-ag/dca-sdk';",
            "",
            "const dca = new DcaClient(connection, 'confirmed');",
            "const accounts = await dca.getDcaAccountsV2({ user: owner.publicKey });",
            "",
            "for (const a of accounts) {",
            "  // a closes the order, returns unspent input and refunds rent",
            "  await closeDcaAccount(connection, owner, a.publicKey);",
            "}",
            "",
            "// keep SOL in the owner wallet for the network fee"
          ]
        }
      },
      {
        h: "Why a DCA refund looks smaller than expected",
        p: [
          "Only the input that has not been spent comes back. If several cycles filled before you closed the order, those slices were already swapped, and the output token is in your wallet (check the output token's balance and the wallet's swap history). The price you got for those slices is the price at the time each cycle filled, not the price when you opened or closed the order.",
          "Part of the input might also have been used for the keeper fee per cycle. Fees per cycle are part of the DCA design: the keeper that runs the swap is paid for it. The account's rent is separate and is refunded when the account is closed."
        ],
        ul: [
          "<b>Check the output token balance.</b> Filled cycles pay out in the other token, not in the input.",
          "<b>Compare with the DCA order history.</b> Each cycle shows the input spent and the output received.",
          "<b>Copy the DCA account address before closing.</b> It makes the transaction easy to find on an explorer.",
          "<b>Leave SOL for the close transaction.</b> The fee is small but the wallet must hold it."
        ],
        warn: "Closing a DCA order cancels the remaining schedule. If the price later becomes attractive, you will not get those cycles; that is the trade-off for taking the remaining input back now."
      }
    ],
    faq: [
      { q: "How do I cancel a Jupiter DCA order?", a: "Open the Jupiter DCA interface with the wallet that created the order, select the order and close it. The close transaction withdraws any unspent input to your wallet and closes the DCA account, returning its rent." },
      { q: "Why did my SOL disappear when I opened a DCA order?", a: "The input amount is held inside the DCA account, not in your wallet token balance. Filled cycles spend it in slices and send the output token to your wallet; the remaining input comes back when you close the order." },
      { q: "Why can't I see my DCA order?", a: "DCA orders are tied to the wallet that created them. Reconnect that wallet and check the DCA tab; if the app still does not list it, look up the DCA account address on a Solana explorer." },
      { q: "Why is my DCA refund less than the amount I put in?", a: "Some cycles may already have filled and swapped a slice into the output token, and each cycle pays a keeper fee. Check the output token balance and the order's cycle history; the unspent remainder plus the rent is what the close transaction returns." }
    ],
    links: [
      { h: "/qa/solana-jupiter-dca-order-skipped.html", t: "Jupiter DCA order skipped", d: "Why a DCA cycle can be skipped and what it means for the order." },
      { h: "/glossary/dollar-cost-averaging.html", t: "Dollar-cost averaging, defined", d: "The strategy behind a DCA order and what the schedule is buying." },
      { h: "/qa/solana-jupiter-swap-insufficient-sol-rent.html", t: "Jupiter: insufficient SOL for rent", d: "Why a swap or order can fail when the wallet is short of SOL." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "solana-jupiter-limit-order-cancel-refund",
    group: "solana",
    date: "2026-12-20",
    tag: "Jupiter · Limit",
    question: "How do I cancel a Jupiter limit order, and why didn't I get all my tokens back?",
    shortQ: "A Jupiter limit order holds the token you are selling in an order account until a keeper fills it or you cancel; cancel returns the unfilled remainder and the rent, while any part already filled was swapped into the buy token in your wallet, so a partial fill makes the refund look smaller than the original order",
    title: "Jupiter Limit Order Cancel and Refund: Why You Got Less Back | AutoCat",
    desc: "A Jupiter limit order locks the sell token in an order account. Cancelling returns the unfilled part and rent; a smaller refund usually means part of the order already filled or fees were taken.",
    keywords: "jupiter limit order cancel, jupiter limit order refund, jupiter limit order stuck, jupiter limit order partial fill, jupiter limit order tokens missing, jupiter limit order rent, jupiter dbo cancel",
    lede: "A Jupiter limit order is a conditional swap: you lock the token you want to sell in an order account with a target price, and a keeper fills it when the market meets that price. Until then the token is not in your wallet, and when you cancel, the transaction returns whatever is left in the account — not necessarily the whole original amount, because a partially filled order has already traded part of it.",
    short: [
      { b: "The sell token is locked, not gone.", t: "Opening a limit order moves the sell amount into an order account owned by your wallet. It stays there until a fill or a cancel." },
      { b: "Part fills are normal.", t: "A large order can fill in several slices. Each slice pays you the buy token into your wallet and reduces what remains in the order." },
      { b: "Cancel returns the remainder plus rent.", t: "The cancel transaction sends the unfilled sell token back and closes the order account, returning its rent; the filled portion is already in the buy token." }
    ],
    blocks: [
      {
        h: "What sits inside a limit order",
        p: [
          "The order account records the input (sell) mint and amount, the output (buy) mint, the limit price and the owner. Jupiter's limit-order program uses a keeper network to watch prices and execute swaps when the market crosses your price. Because execution is done by keepers, the price you get can differ slightly from the trigger price, and a large order may be filled in more than one transaction.",
          "When the whole order fills, the buy token lands in your wallet and the order account may remain open with zero balance until it is closed. Closing it is what returns the rent deposit."
        ],
        table: {
          head: ["Order state", "Where the sell token is", "What cancelling does"],
          rows: [
            ["Open, not filled", "All of it in the order account", "Returns the full sell amount plus rent"],
            ["Partially filled", "The unfilled remainder in the account", "Returns the remainder plus rent; the filled part is in the buy token"],
            ["Fully filled", "Nothing left in the account", "Closes the account and returns the rent"],
            ["Expired or cancelled by you", "Moves back to your wallet on cancel", "Same as open: remainder plus rent"],
            ["Order not listed in the app", "Still on chain under the owner", "Reconnect the owner wallet or look up the order account address"]
          ]
        }
      },
      {
        h: "Cancelling from the interface or the SDK",
        p: [
          "In the Jupiter limit-order interface, open the orders tab, select the order and choose cancel. The transaction needs the owner's signature and a little SOL for the fee. If the interface does not list the order (for example after an app update or because the wallet was re-imported), the same action is the program's cancel/close instruction sent with the order account address."
        ],
        code: {
          lines: [
            "// Jupiter Limit Order SDK (pseudocode): cancel one order",
            "import { JupiterLimitOrder } from '@jup-ag/limit-order-sdk';",
            "",
            "// the order account is the address shown when the order was created",
            "const order = await limitOrder.getOrder(orderAccount);",
            "console.log(order.maker, order.inputMint, order.inputAmount, order.filled);",
            "",
            "// cancel closes the order account and returns the unfilled input",
            "// plus the account's rent to the maker wallet",
            "const tx = await limitOrder.cancelOrder({",
            "  order: orderAccount,",
            "  maker: owner.publicKey,",
            "});",
            "",
            "// sign with the maker wallet, keep a little SOL for the fee"
          ]
        }
      },
      {
        h: "Reconciling the numbers",
        p: [
          "Add up both sides before assuming something was lost: the sell token you got back, the buy token in your wallet from the fills, and the rent returned to SOL. The order history on the interface or the explorer shows each fill transaction with the input and output amounts. A price gap between your limit and the fill comes from the swap route the keeper used at execution time.",
          "If the cancel transaction fails, the usual reasons are that the order was already fully filled and closed, that a different wallet is connected (only the owner can cancel), or that the wallet lacks SOL for the fee. Refresh the order list before retrying so you are not cancelling an order that no longer exists."
        ],
        ul: [
          "<b>Check fills first.</b> A smaller refund is usually a partial fill, with the rest in the buy token.",
          "<b>Look for the rent.</b> Closing the order account returns its rent to your SOL balance.",
          "<b>Use the owner wallet.</b> Only the maker of the order can cancel it.",
          "<b>Refresh the list before retrying.</b> An order that filled and closed shows as gone, not pending."
        ],
        warn: "A limit order does not guarantee the exact price you typed: the keeper executes when the market reaches your condition, and the executed price can slip within the route. Check the fill history rather than the trigger price."
      }
    ],
    faq: [
      { q: "How do I cancel a Jupiter limit order?", a: "Open the Jupiter limit-order interface with the wallet that placed the order, select the order and choose cancel. The transaction needs the owner's signature and a small SOL fee and returns the unfilled sell token plus the account rent." },
      { q: "Why did I get less back than I put in a limit order?", a: "Part of the order was probably already filled: the filled slices were swapped into the buy token in your wallet. The cancel returns only the unfilled remainder plus the rent; check the order's fill history to see both sides." },
      { q: "Why can't I see my limit order?", a: "Limit orders belong to the wallet that placed them. Reconnect that wallet and refresh the orders tab; if it still does not show, look up the order account address on a Solana explorer." },
      { q: "Does cancelling a limit order cost anything?", a: "The network fee for the cancel transaction, a few thousand lamports. The rent deposit of the order account is returned when the account is closed, so cancelling does not otherwise reduce the amount you get back." }
    ],
    links: [
      { h: "/qa/solana-jupiter-limit-order-not-filling.html", t: "Jupiter limit order not filling", d: "Why a limit order may stay open even after the price touches the target." },
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order vs market order", d: "How a price condition differs from an immediate swap." },
      { h: "/qa/solana-jupiter-dca-order-skipped.html", t: "Jupiter DCA order skipped", d: "Another Jupiter automated order type and why a cycle can be skipped." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "solana-squads-multisig-cancel-proposal-expired",
    group: "solana",
    date: "2026-12-20",
    tag: "Squads · Multisig",
    question: "How do I cancel or close an expired proposal in Squads multisig, and why won't it disappear?",
    shortQ: "A Squads v4 proposal is closed only by a transaction from a multisig member with the right permission: active or approved proposals can be cancelled and then closed to reclaim rent, while executed or rejected ones need closing separately, and a proposal whose expiry has passed can be cancelled by a member instead of executed",
    title: "Squads Multisig: Cancel or Close an Expired Proposal | AutoCat",
    desc: "In Squads v4, cancelling a proposal needs a member signature and the right permission, and closing reclaims rent. Expired proposals can be cancelled; executed ones need a close transaction.",
    keywords: "squads multisig cancel proposal, squads proposal expired, squads close proposal rent, squads multisig stuck transaction, squads v4 cancel, squads proposal status, squads multisig reject",
    lede: "Squads v4 stores each multisig transaction as a proposal with a status: active, approved, executed, rejected or cancelled. Proposals do not vanish on their own when they pass their expiry time; they stay on chain holding rent until a member sends a transaction that cancels, rejects or closes them. A proposal that looks stuck in the UI is usually waiting for one of those actions, or for a member whose permissions the action requires.",
    short: [
      { b: "Expiry blocks execution, not existence.", t: "Once a proposal's expiry time passes it can no longer be executed, but it stays in the multisig's list until a member cancels and closes it." },
      { b: "Cancel and close are transactions.", t: "Cancelling moves an active or approved proposal to cancelled; closing removes a finished proposal and returns its rent to the multisig." },
      { b: "Permissions decide who can do it.", t: "The connected wallet has to be a member of that multisig with permission to vote or execute; a non-member or a view-only wallet can open the page but not act." }
    ],
    blocks: [
      {
        h: "The states a proposal moves through",
        p: [
          "An active proposal collects approvals until it reaches the threshold. At threshold it becomes approved and can be executed, usually within a time window set by the multisig config. If it is not executed before its expiry, it can no longer run; a member can cancel it and then close it. An executed proposal can be closed as well, which only reclaims the rent.",
          "A proposal that has already been rejected or cancelled can be closed by a member. If the UI shows a proposal as expired but the cancel button is disabled, check which wallet is connected, whether it is a member and whether the proposal is actually in a different multisig (multisig addresses can look alike but are distinct)."
        ],
        table: {
          head: ["Proposal state", "Can it execute?", "What a member can do"],
          rows: [
            ["Active, below threshold", "No", "Approve, reject or cancel it"],
            ["Approved, before expiry", "Yes", "Execute, or cancel it"],
            ["Approved, after expiry", "No", "Cancel it, then close it to reclaim rent"],
            ["Executed", "Already ran", "Close it to reclaim rent"],
            ["Rejected or cancelled", "No", "Close it to reclaim rent"]
          ]
        }
      },
      {
        h: "Cancelling and closing from the app",
        p: [
          "Open the multisig in the Squads app, go to the transaction or proposals list, select the expired or stale proposal and choose cancel (or close once it is in a final state). The transaction is signed by the connected member. After the cancel confirms, a close action removes the proposal and returns the rent to the multisig's vault SOL balance.",
          "If the app does not offer the button, the proposal can be acted on with the Squads program's instructions from a script or another Squads-compatible interface. The multisig address, the proposal index and the member key are what identify it."
        ],
        code: {
          lines: [
            "# on the Squads v4 program, a proposal is identified by:",
            "#   multisig address + proposal index",
            "",
            "# states to check on the proposal account:",
            "#   status        -> active | approved | executed | rejected | cancelled",
            "#   approved      -> list of member keys",
            "#   transactionIndex / expiry",
            "",
            "# a member sends:",
            "#   cancel   -> active/approved proposal becomes cancelled",
            "#   close    -> finished proposal account is closed, rent returned",
            "",
            "# confirm the multisig address before acting: a wrong multisig",
            "# is a different set of members and a different vault"
          ]
        }
      },
      {
        h: "Why the cancel or close will not go through",
        p: [
          "The most common reasons are a wallet that is not a member, a member without permission for that action, a proposal already in a final state (an executed proposal has nothing to cancel; close it instead), or a mismatch between the multisig shown in the URL and the one the wallet belongs to. If approvals were collected but the threshold is no longer met because a member was removed, the proposal cannot execute and should be cancelled.",
          "Also remember that cancelling or closing a proposal does not undo a transaction that already executed. If the approved transaction already ran, its effects are on chain; closing the proposal only removes the record and returns rent."
        ],
        ul: [
          "<b>Confirm the multisig address.</b> A lookalike multisig has different members and a different vault.",
          "<b>Check the proposal's state.</b> Cancel only works on active or approved; executed and rejected proposals are closed instead.",
          "<b>Have a member with the right permission sign.</b> A non-member wallet cannot act.",
          "<b>Closing returns rent.</b> It is not a refund of the transaction's contents, only the account's rent deposit."
        ],
        warn: "Removing a member or changing the threshold does not retroactively cancel proposals that already executed. Check the multisig's transaction history before assuming a proposal is the only thing left to fix."
      }
    ],
    faq: [
      { q: "How do I cancel an expired Squads proposal?", a: "Connect a wallet that is a member of the multisig, open the proposal in the Squads app and choose cancel. An expired proposal can be cancelled by a member and then closed to reclaim its rent." },
      { q: "Why is the cancel button disabled?", a: "The connected wallet may not be a member with permission for that action, the proposal may already be executed or cancelled, or the multisig address in the page may not be the one your wallet belongs to." },
      { q: "Why does the proposal not disappear after expiry?", a: "Expiry only stops the proposal from executing. It stays on chain until a member sends a cancel and close transaction, which removes it and returns its rent." },
      { q: "Can a cancelled proposal be executed later?", a: "No. Cancelling moves the proposal to cancelled, which cannot be executed. If the transaction's action is still needed, a member has to create a new proposal." }
    ],
    links: [
      { h: "/qa/solana-squads-multisig-threshold-execute.html", t: "Squads multisig threshold execute", d: "Why a proposal with enough approvals still will not execute." },
      { h: "/qa/crypto-safe-multisig-threshold-not-met.html", t: "Safe multisig threshold not met", d: "The same threshold and owner question on an EVM multisig." },
      { h: "/glossary/program-derived-address.html", t: "Program-derived address", d: "How PDAs like a multisig vault are derived and why the address matters." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "solana-spl-governance-proposal-execute-failed",
    group: "solana",
    date: "2026-12-20",
    tag: "SPL Governance · DAO",
    question: "Why did my SPL Governance proposal fail to execute after the vote passed?",
    shortQ: "An SPL Governance proposal executes only after the vote passes quorum and the voting period ends, during a later holding or cool-down period, and the underlying instruction can still fail on chain if an account it touches changed; the Realms page shows the state and the execution transaction shows the real error",
    title: "SPL Governance Proposal Fails to Execute After Passing | AutoCat",
    desc: "SPL Governance needs the vote to pass quorum, then a holding period before execution. The instruction itself can still fail on chain if an account changed or the wrong authority signs.",
    keywords: "spl governance proposal execute failed, realms proposal execute error, spl governance holding period, realms vote passed but not executed, solana dao proposal execute, spl governance quorum, realms execute transaction failed",
    lede: "SPL Governance (the program behind Realms) separates voting from execution. A proposal is a list of instructions that the DAO's governance PDA will sign later. Passing the vote does not run them: the proposal first has to reach the succeed state after the voting period, often wait out a hold-up period, and then be executed by a signer in a separate transaction. If execution fails, the problem is usually that one of the instructions reverted on chain or that the proposal is not in an executable state yet.",
    short: [
      { b: "Passed is not executed.", t: "After votes close, the proposal becomes succeeded; it still needs an execute transaction from a council or community member, often after a holding period." },
      { b: "The instructions can revert.", t: "Execution runs the proposal's instructions for real. If a destination account closed, a balance is short, or authority changed, that instruction fails." },
      { b: "Check the state code first.", t: "Executing a proposal that is still voting, defeated, cancelled or already executed is rejected before any instruction runs." }
    ],
    blocks: [
      {
        h: "The lifecycle of an SPL Governance proposal",
        p: [
          "A proposal starts in draft, is signed off, goes to voting for the configured period, and then counts toward the realm's quorum and the governing token's vote weight. If it passes, it moves to succeeded. Many governance configs add a hold-up period after voting during which a governance authority, typically the council, can veto. Only after that does the proposal allow execution.",
          "The transaction that executes it calls the governance program's <code>executeTransaction</code> instruction, which invokes the proposal's instructions one by one with the governance PDA as signer. The executor pays the transaction fee. The instruction can be permissionless or limited to the governance's community/council depending on the realm's config."
        ],
        table: {
          head: ["State on Realms", "What it means", "What to do"],
          rows: [
            ["Voting", "The voting period is still open", "Wait for it to close"],
            ["Succeeded", "Quorum and approval met, vote closed", "Execute once any holding period has passed"],
            ["Executing / Execution failed", "An instruction in the proposal reverted", "Read the transaction's instruction error; fix the target and put up a new proposal"],
            ["Defeated", "Did not meet quorum or approval", "No execution; create a new proposal"],
            ["Executed", "Already ran", "Nothing more to do"],
            ["Cancelled / Vetoed", "A governance authority cancelled it", "Check the realm's rules and re-propose"]
          ]
        }
      },
      {
        h: "Reading the execution failure",
        p: [
          "When the execute transaction is sent but fails, an explorer shows the instruction error at the instruction index the governance program reached. That is the real cause: for example, a treasury account does not exist, a token account owner does not match, an instruction needs a signer the PDA cannot supply, or the target program rejected the call for its own reason. Because the governance program wraps each instruction, the outer error often points at an inner instruction number."
        ],
        code: {
          lines: [
            "# 1. confirm the proposal state before retrying execution",
            "#    (Realms proposal page, or the proposal account on an explorer)",
            "",
            "# 2. open the failed execute transaction and read:",
            "#      - Error: InstructionError / custom program error",
            "#      - the instruction index that failed",
            "#      - logs: 'Program log: ...' lines just before the error",
            "",
            "# 3. common causes:",
            "#      - a treasury token account was closed or changed",
            "#      - the instruction asks for a signer that is not the governance PDA",
            "#      - the target program paused or its state moved on",
            "",
            "# 4. a failed execution does not consume the proposal:",
            "#    fix the cause and execute again, or make a new proposal"
          ]
        }
      },
      {
        h: "When you need a new proposal",
        p: [
          "If the proposal's instructions themselves are wrong — a hard-coded address, an amount larger than the treasury now holds, or a parameter that the target program no longer accepts — the same execute transaction will keep failing. SPL Governance proposals are immutable once voting starts, so the fix is a new proposal with corrected instructions, and the old one is left to be cancelled.",
          "If the state is still succeeded and nothing in the instructions is wrong, retry the execution with a wallet that has the right authority (some realms restrict execution to council members) and enough SOL for the fee. A fresh transaction uses fresh account data, which resolves the stale-account cases."
        ],
        ul: [
          "<b>Check the state on Realms.</b> Voting, succeeded and executed are three different situations.",
          "<b>Read the inner instruction error.</b> The failed instruction index is the real problem.",
          "<b>Check the target account.</b> A closed treasury or changed authority blocks execution.",
          "<b>Re-propose if the instructions are wrong.</b> A proposal's instructions cannot be edited in place."
        ],
        warn: "An execution failure does not mean the treasury funds moved. The whole transaction reverted, so nothing was paid; verify balances before and after on an explorer."
      }
    ],
    faq: [
      { q: "Why can't I execute my SPL Governance proposal after it passed?", a: "The proposal may still be in its voting period or a hold-up period, or the connected wallet does not have the authority the realm requires to execute. Check the state on Realms and wait for the holding period to pass." },
      { q: "Why does the execute transaction fail on chain?", a: "One of the proposal's instructions reverted when it ran for real — a treasury account changed, the authority is wrong, or the target program rejected it. The failed instruction index in the explorer's error is the instruction to inspect." },
      { q: "Can I edit a proposal that failed to execute?", a: "No. A proposal's instructions are fixed when voting starts. If the instructions themselves are wrong, create a new proposal with the corrected instructions; the old one can be cancelled." },
      { q: "Did any funds move when execution failed?", a: "No. The execution transaction reverted as a whole, so the governance instructions did not take effect. Check the treasury balance on an explorer to confirm." }
    ],
    links: [
      { h: "/qa/solana-spl-governance-realm-vote-weight.html", t: "SPL Governance realm vote weight", d: "How voting weight is counted and why a vote may not count." },
      { h: "/errors/instruction-error-account-not-executable.html", t: "InstructionError: account not executable", d: "What this instruction error means when a target is not a program." },
      { h: "/glossary/program-derived-address.html", t: "Program-derived address", d: "How the governance PDA signs instructions without a private key." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "solana-dexscreener-new-pair-not-showing",
    group: "solana",
    date: "2026-12-20",
    tag: "DexScreener · Indexing",
    question: "How long does DexScreener take to list a new Solana pair, and why isn't my token showing?",
    shortQ: "DexScreener discovers Solana pairs automatically from the DEX factories it indexes, so there is no listing form; a new token shows up once a real pool exists on an indexed DEX and has been picked up, and a token that stays missing usually has no liquidity pool yet, is on an unindexed venue, or is being searched by the wrong mint",
    title: "New Solana Pair Not Showing on DexScreener: Why and How Long | AutoCat",
    desc: "DexScreener indexes Solana pairs automatically once a pool exists on an indexed DEX. A missing token usually has no pool yet, a very new pool, or was searched by the wrong mint.",
    keywords: "dexscreener new pair not showing, dexscreener new token list time, dexscreener pair not indexed, dexscreener solana token missing, dexscreener pair address, dexscreener no pairs found, token not on dexscreener",
    lede: "DexScreener is an index, not an exchange: it reads pool and swap events from DEX programs on each chain and builds a market page for every pair it sees. On Solana that means a token needs a real, on-chain liquidity pool on a DEX it indexes before there is anything to show. There is no form that creates a listing; the market appears when the pool does and the indexer next scans it.",
    short: [
      { b: "A pool has to exist first.", t: "A freshly minted token with no pool is not on any DEX, so there is nothing for DexScreener to index; create the pool on a DEX or graduate the launchpad curve first." },
      { b: "Indexing is automatic but not instant.", t: "New pools are usually picked up within minutes, but indexing can lag during busy periods; the page appears at dexscreener.com/solana/<pair-address>." },
      { b: "Search by the right mint or pair.", t: "Searching a ticker can match a different token; paste the mint address, and if you want a specific market, the pair address from the DEX." }
    ],
    blocks: [
      {
        h: "What DexScreener needs to see",
        p: [
          "A DexScreener market page is tied to a pair address: the pool account created by the DEX program (Raydium, Orca, Meteora, pump.fun's pool or whichever venue you used). The indexer watches the DEX's on-chain program for new pool accounts and swaps, then reads the reserves to compute price, liquidity and volume. A token with no pool, or a pool with no liquidity, has no market to display.",
          "A launchpad coin that is still trading on its bonding curve may or may not have its own DexScreener page depending on the launchpad; once it graduates into an AMM pool, there is a pair address and the market is a normal DEX pair. A coin that was only minted and sent to wallets has no pair at all."
        ],
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["'No pairs found' for the mint", "No liquidity pool exists yet", "Create or add liquidity on a DEX, or wait for launchpad graduation"],
            ["Token page exists but no chart", "Pool is too new or has no swaps yet", "Wait for indexing and a first trade"],
            ["A different token with the same ticker", "Ticker collision", "Search by the mint address, not the symbol"],
            ["Pool exists on the DEX but not on DexScreener", "Indexing lag or DEX not indexed", "Wait a little; check the pair on the DEX itself and in a wallet"],
            ["Token info or socials missing", "Token metadata is not filled in on DexScreener", "Updating token info is a separate, paid action; the market already exists"]
          ]
        }
      },
      {
        h: "Finding the pool address",
        p: [
          "The DEX's own interface shows the pool address after you create or open the market. With that address you can open the market page directly at <code>dexscreener.com/solana/&lt;pair-address&gt;</code>, and you can also look it up on a Solana explorer. Searching by mint also lists every pair the mint trades in, which is useful when a token has several pools with different quote tokens."
        ],
        code: {
          lines: [
            "# search by mint (not ticker) on a DEX screen:",
            "#   https://dexscreener.com/solana/<MINT>",
            "",
            "# the pair address is the pool account created by the DEX;",
            "# open the market directly with it:",
            "#   https://dexscreener.com/solana/<PAIR_ADDRESS>",
            "",
            "# confirm on chain that the pool actually exists and holds liquidity:",
            "#   - the DEX UI's pool page",
            "#   - a Solana explorer looking at the pool account's token balances"
          ]
        }
      },
      {
        h: "What does not create a listing",
        p: [
          "Paying for a DexScreener 'token info update' or boost changes how an existing market is displayed; it does not create a pair and will not make a token with no pool appear. Sending the token to many wallets, minting a huge supply, or posting links does not create a market either. The only thing that creates a DexScreener pair is a pool on a DEX program the indexer reads.",
          "If the pool is real and the market still does not appear after a while, check that you created it on a supported DEX network (Solana mainnet, not devnet) and that the pool has liquidity. A pool on devnet or a fork will never show on the mainnet index."
        ],
        ul: [
          "<b>Create a real pool.</b> No pool means no pair and no DexScreener page.",
          "<b>Search by mint.</b> Tickers are shared by copycats and never identify a token uniquely.",
          "<b>Do not pay for a listing that cannot exist.</b> Token info updates and boosts only decorate an existing market.",
          "<b>Check the network.</b> Devnet pools are not indexed on the mainnet site."
        ],
        warn: "A token page on DexScreener is not an endorsement. Anyone can create a pool for any mint; the page shows the market, not whether the token is safe, locked or owned by an honest team."
      }
    ],
    faq: [
      { q: "How long does DexScreener take to list a new Solana token?", a: "There is no listing application. DexScreener indexes pools automatically from the DEXs it follows. Once a real pool exists and the indexer scans it, the market usually appears within minutes, though busy periods can add a delay." },
      { q: "Why does DexScreener say no pairs found?", a: "The token does not have a liquidity pool on a DEX that DexScreener indexes yet. A freshly minted token with no pool has nothing to index; create a pool or wait for a launchpad migration." },
      { q: "Does paying to update token info list my token?", a: "No. The paid token info update changes the description, logo and socials shown on an existing market page. It does not create a pool or a pair; without a pool there is no page to update." },
      { q: "Why does my token show a different price than the DEX?", a: "A mint can have several pools with different liquidity and quote tokens. DexScreener shows the market of the pair you opened; check you are on the pool you actually traded in." }
    ],
    links: [
      { h: "/qa/solana-dexscreener-token-info-update-paid.html", t: "DexScreener token info update paid", d: "What the paid token info update changes and why it is separate from listing." },
      { h: "/qa/solana-raydium-cpmm-pool-create-fee.html", t: "Raydium CPMM pool creation fee", d: "What it costs to create a Raydium pool and why creation can fail." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "What a DEX pool is and how its reserves set the price." }
    ]
  },

  /* ------------------------------------------------------------------ 16 */
  {
    slug: "solana-kamino-lend-borrow-capacity-exceeded",
    group: "solana",
    date: "2026-12-20",
    tag: "Kamino · Lend",
    question: "Why can't I borrow on Kamino Lend even with enough collateral?",
    shortQ: "Kamino Lend (KLend) limits a borrow by the collateral's loan-to-value, the reserve's borrow cap and available liquidity, and the obligation's health; depositing collateral does not by itself enable borrowing until the obligation is refreshed and its LTV supports the amount, and the reserve also has to be allowed to lend",
    title: "Kamino Lend: Can't Borrow Even With Enough Collateral | AutoCat",
    desc: "Kamino Lend borrows are limited by collateral LTV, the reserve's borrow cap and available liquidity, and oracle freshness. Enough collateral in dollars is not enough if the cap or LTV is hit.",
    keywords: "kamino lend cannot borrow, kamino lend borrow limit, kamino ltv borrow capacity, kamino lend reserve cap, kamino lend borrow failed, kamino obligation health, kamino lend liquidity",
    lede: "Kamino Lend is a lending market where each reserve has its own liquidity, loan-to-value and caps. Borrowing is not simply a matter of having collateral worth more than the loan: the protocol checks the obligation's health against the collateral's LTV, the amount against the reserve's borrow cap and the liquidity actually available, and the oracle prices the obligation uses. Any one of those can block a borrow that looks fine in dollar terms.",
    short: [
      { b: "LTV, not just value, sets the limit.", t: "Each collateral asset has its own loan-to-value and liquidation threshold; the maximum borrow is the collateral value times its LTV, minus existing debt." },
      { b: "Reserves have caps and thin liquidity.", t: "A reserve can stop new borrowing at its cap or when its available liquidity is low, even if your collateral is large." },
      { b: "The obligation must be healthy and fresh.", t: "Oracle prices need to be current; a stale price or a borrow that pushes health below the limit is rejected before the loan opens." }
    ],
    blocks: [
      {
        h: "What decides the maximum you can borrow",
        p: [
          "Kamino Lend tracks each user's positions in an obligation account: deposits of collateral and debt in one or more reserves. The maximum borrow is calculated from the obligation's deposit value using each deposit's LTV. A stablecoin collateral usually has a high LTV, a volatile token a lower one, and some assets cannot be used as collateral at all.",
          "On top of the personal LTV, each reserve has protocol parameters: a borrow limit, a deposit limit and a utilization curve. If the reserve has hit its borrow cap or its available liquidity (deposits minus borrows) is small, a new borrow is refused regardless of the user's collateral."
        ],
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["Borrow fails with a health or LTV error", "The requested amount exceeds collateral value x LTV", "Deposit more or higher-LTV collateral, or borrow less"],
            ["Reserve shows 'borrow cap reached'", "The protocol reached the reserve's borrow limit", "Use another reserve or wait for the cap to be raised or repaid"],
            ["Reserve has no liquidity", "Most of the reserve is already borrowed", "Wait for repayments or use a different market"],
            ["Borrow fails right after a deposit", "Obligation refreshed against a stale or falling price", "Refresh, check the oracle and retry with a smaller amount"],
            ["Collateral does not count", "The asset is not enabled as collateral", "Check the reserve settings; some reserves are borrow-only"]
          ]
        }
      },
      {
        h: "Reading the numbers before you sign",
        p: [
          "In the Kamino app the deposit row shows the asset's LTV; the obligation panel shows the loan-to-value used, the liquidation threshold and the health factor. A borrow is allowed while the resulting LTV stays below the limit and the health factor stays above 1. Because prices move, the app also shows a liquidation price; if that is close to the current price, the borrow is fragile even when it is allowed.",
          "If you are integrating with the program, the reserve account holds the caps and the obligation account holds the deposits and debt. Quote the borrow on chain first and read the error: KLend's error codes name which condition failed."
        ],
        code: {
          lines: [
            "# what a KLend borrow checks, in plain terms:",
            "#   newDebtValue <= sum(collateralValue_i * ltv_i)",
            "#   newDebtValue <= reserve.borrowLimit (cap)",
            "#   amount <= reserve.availableLiquidity",
            "#   health factor after the borrow > 1",
            "",
            "# in the app:",
            "#   Deposit row   -> loan-to-value (LTV) of that collateral",
            "#   Borrow panel  -> max borrow and resulting health factor",
            "#   Reserve page  -> borrow cap, utilization, available liquidity",
            "",
            "# prices come from the reserve's oracle; a stale oracle",
            "# can make a borrow fail even when the math looks fine"
          ]
        }
      },
      {
        h: "Why a borrow fails even with 'enough' dollars",
        p: [
          "The most common misunderstanding is comparing the dollar value of the collateral to the dollar value of the loan without applying the LTV. A collateral with a 60% LTV can only support a loan of 60% of its value, and the liquidation threshold is a little higher, so a loan right at the LTV limit leaves almost no room for price movement. A second cause is a reserve at its borrow cap: the protocol deliberately limits exposure to an asset even when users want more.",
          "Finally, an obligation that already has debt is checked as a whole. Adding a new borrow can push the combined LTV over the limit even if the new amount looks small on its own. Repay part of the existing debt or deposit more collateral first."
        ],
        ul: [
          "<b>Multiply by LTV.</b> Collateral dollars are not borrow dollars.",
          "<b>Check the reserve cap and liquidity.</b> A capped reserve cannot lend more.",
          "<b>Refresh before borrowing.</b> A stale oracle or falling price blocks the borrow.",
          "<b>Watch the health factor.</b> Borrowing up to the line leaves no room for a price drop."
        ],
        warn: "Borrowing near the maximum LTV puts the collateral at risk of liquidation on a small move in price. Liquidation sells the collateral and charges a penalty; keep a buffer rather than borrowing the last dollar the LTV allows."
      }
    ],
    faq: [
      { q: "Why can't I borrow on Kamino Lend with enough collateral?", a: "Collateral value is multiplied by the asset's loan-to-value to get the borrow limit. A loan above that limit is refused, and so is a loan when the reserve has reached its borrow cap, has no available liquidity, or the oracle price is stale." },
      { q: "What is the loan-to-value on Kamino Lend?", a: "Each collateral reserve has its own LTV set by the market. The maximum borrow is the value of each collateral deposit times its LTV, summed across the obligation, minus the existing debt." },
      { q: "Why does Kamino say the reserve has no liquidity?", a: "Most of that reserve's deposits are already borrowed. New borrowing needs available liquidity in the reserve, so it waits for repayments or a change in the reserve parameters." },
      { q: "Why did my borrow fail right after I deposited collateral?", a: "The obligation may have been priced against a stale oracle, or the new borrow pushed the combined LTV over the limit. Refresh the obligation, check that the collateral is enabled and retry with a smaller amount." }
    ],
    links: [
      { h: "/qa/solana-kamino-lend-withdraw-liquidity-error.html", t: "Kamino Lend withdraw liquidity error", d: "The other side of the same reserve: why a withdrawal can fail for lack of liquidity." },
      { h: "/qa/solana-marginfi-health-factor-borrow-limit.html", t: "MarginFi health factor borrow limit", d: "How another Solana lender checks the health factor when you borrow." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What TVL measures and what it does not say about a lending market's liquidity." }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  {
    slug: "solana-meteora-dlmm-swap-slippage-exceeded",
    group: "solana",
    date: "2026-12-20",
    tag: "Meteora · DLMM",
    question: "Why does a Meteora DLMM swap fail with slippage exceeded, and how do I set it?",
    shortQ: "A Meteora DLMM pool prices a swap across discrete liquidity bins and adds a dynamic fee when volatility rises, so a quote can move between simulation and execution; a slippage tolerance set too low for the bins being crossed, or a large swap against thin bins, fails with slippage exceeded",
    title: "Meteora DLMM Swap Slippage Exceeded: Why and How to Set It | AutoCat",
    desc: "Meteora DLMM swaps cross discrete bins and add a volatile dynamic fee, so quotes move fast. A low slippage tolerance, thin bins or a large order causes the swap to fail with slippage exceeded.",
    keywords: "meteora dlmm slippage exceeded, meteora swap failed slippage, meteora dlmm dynamic fee, meteora dlmm swap slippage setting, meteora dlmm price impact, meteora bin liquidity, solana dlmm swap error",
    lede: "Meteora DLMM is a liquidity book: instead of one continuous curve, liquidity sits in discrete price bins, and a swap walks through those bins from the current price. The quote therefore depends on how much liquidity is sitting in the next few bins, and the pool adds a variable fee that rises with volatility. A swap that looked fine in the quote can cost more by the time it executes, and the program rejects it when the extra cost passes your slippage tolerance.",
    short: [
      { b: "Swaps walk through bins.", t: "Each bin has its own liquidity and price; a large swap moves through several bins and the average price gets worse with each one." },
      { b: "The fee moves with volatility.", t: "DLMM's dynamic fee rises when price volatility increases, so the quote you saw a moment ago may carry a higher fee at execution." },
      { b: "Slippage is the tolerance.", t: "The program fails the swap if the output falls below the minimum you set; on thin or volatile pools a typical 0.5% setting is simply too tight." }
    ],
    blocks: [
      {
        h: "Why a DLMM quote moves faster than an AMM quote",
        p: [
          "In a constant-product AMM the price is a smooth function of the reserves. In a DLMM the price is the current active bin, and the quote only looks at liquidity in the bins the swap will cross. If the next bins are thin, a modest swap can cross several of them, and the price impact is larger than the pool's total TVL would suggest. Between the quote in your wallet and the transaction landing, someone else can also take the liquidity in the active bin.",
          "On top of the bin pricing, DLMM charges a base fee plus a variable fee that scales with the recent volatility of the pool. In a quiet pool the variable fee is small; in a fast-moving one it can add a noticeable percentage to the cost."
        ],
        table: {
          head: ["What happens", "Why", "What to do"],
          rows: [
            ["Swap fails with slippage exceeded", "Output fell below your minimum out", "Raise tolerance a little or split the swap"],
            ["Quote differs from the wallet's preview", "Bins moved between quote and execution", "Refresh the quote right before signing"],
            ["Large swap has big price impact", "The swap is crossing thin bins", "Split into smaller swaps or use an aggregator route"],
            ["Fee looks higher than the pool's base fee", "Dynamic fee rose with volatility", "Wait for calm or accept the cost; check the pool's fee info"],
            ["Works in small size, fails in large", "The last bins crossed are too thin", "Check the pool's depth around the current price"]
          ]
        }
      },
      {
        h: "Setting slippage and reading a DLMM quote",
        p: [
          "For a major pair with deep bins, a fraction of a percent is reasonable. For a long-tail token or a pool that is actively moving, 1% or more may be needed simply to land the transaction; that is not free money, it is the maximum price move you are willing to accept. A better answer for a large order is often to split it or route through a DEX aggregator that can combine DLMM bins with other pools.",
          "In the SDK, a swap takes an <code>allowedSlippage</code> parameter and computes the minimum out from the quote. The quote itself shows the bin arrays it touches and the fee breakdown."
        ],
        code: {
          lines: [
            "// Meteora DLMM SDK (pseudocode): quote then swap with slippage",
            "const quote = await dlmm.swapQuote(",
            "  amountIn,",
            "  inputMint,",
            "  slippageBps,        // e.g. 100 = 1%",
            "  true                // swap for exact in",
            ");",
            "",
            "// quote shows the bins crossed, fees and minOut:",
            "console.log(quote.consumedIn, quote.outAmount, quote.minOutAmount,",
            "            quote.fee, quote.priceImpact);",
            "",
            "// if priceImpact is larger than you expected, lower the amount",
            "// or split it instead of widening slippage indefinitely"
          ]
        }
      },
      {
        h: "When slippage is not the real problem",
        p: [
          "If the swap fails even with a very high tolerance, the issue is likely elsewhere: the input token account does not exist or holds less than the amount, the token has a transfer fee so the pool receives less than expected and the bin calculation fails, or the pool is paused. A token with Token-2022 transfer fees or a transfer hook is a common cause of DLMM swaps reverting regardless of slippage.",
          "Check the wallet's token balance, the token's authorities and transfer-fee settings, and whether the pool has had recent swaps. If other people are trading the pool successfully right now, your issue is size or slippage; if nobody is, the pool itself may be stale or the route should go through another venue."
        ],
        ul: [
          "<b>Refresh the quote just before signing.</b> Bins move between the preview and the transaction.",
          "<b>Split large orders.</b> A single swap across many bins pays a worse average price.",
          "<b>Raise slippage carefully.</b> It is the most you accept, not a setting that improves the price.",
          "<b>Check transfer fees and hooks.</b> Token-2022 extensions can break the pool's expected amounts."
        ],
        warn: "Slippage tolerance protects you from a bad execution only up to the limit you set. A very high tolerance lets a sandwich or a sudden bin shift fill your order at a much worse price."
      }
    ],
    faq: [
      { q: "Why does my Meteora DLMM swap fail with slippage exceeded?", a: "The price moved between the quote and execution — usually because the swap crossed thin bins or the dynamic fee rose with volatility — and the output fell below your minimum. Refresh the quote, raise tolerance modestly, or split the swap." },
      { q: "What slippage should I use on Meteora DLMM?", a: "Start around 0.5% for deep major pairs and consider 1% or more for volatile or thin pools, but treat it as the maximum loss you accept. For large orders, splitting or routing through an aggregator is usually better than a wide tolerance." },
      { q: "What is the Meteora DLMM dynamic fee?", a: "It is a variable fee that rises with the pool's recent price volatility, added to the base fee. In a fast market the swap costs more than the base fee alone suggests." },
      { q: "Why does a DLMM swap fail even with high slippage?", a: "Check the token: a Token-2022 transfer fee or transfer hook changes the amount the pool receives and can make the swap revert. Also confirm the wallet has enough of the input token and the token account exists." }
    ],
    links: [
      { h: "/qa/solana-meteora-dlmm-bin-out-of-range.html", t: "Meteora DLMM bin out of range", d: "What bin ranges mean for a liquidity position rather than a swap." },
      { h: "/dev/slippage-calculator.html", t: "Slippage and price impact calculator", d: "Estimate the cost of a swap and the tolerance it needs from pool depth." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "Why the executed price differs from the quoted one." }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  {
    slug: "solana-solflare-forgot-password-reset",
    group: "solana",
    date: "2026-12-20",
    tag: "Solflare · Recovery",
    question: "I forgot my Solflare wallet password — how do I reset it or get my funds back?",
    shortQ: "Solflare does not store your password and has no email reset; the password only unlocks the encrypted wallet on your device, so recovery means importing your secret recovery phrase into a fresh Solflare install and setting a new password, and a burner wallet with no seed phrase cannot be recovered without its exported private key",
    title: "Solflare Forgot Password: How to Reset and Recover Funds | AutoCat",
    desc: "Solflare has no password reset: its password only unlocks the local encrypted wallet. Restore with your secret recovery phrase in a fresh install, or reconnect a hardware wallet.",
    keywords: "solflare forgot password, solflare reset password, solflare password recovery, solflare wallet locked forgot password, solflare seed phrase restore, solflare burner wallet password, solflare import wallet",
    lede: "Solflare is a non-custodial wallet: the keys are encrypted on your device with the password you chose, and Solflare the company never receives that password. There is no password-reset email and no server-side recovery. What restores access is the secret recovery phrase (or, for a hardware wallet, the device itself) — importing it into a fresh wallet sets a new password on the same accounts.",
    short: [
      { b: "There is no reset link.", t: "No email or support ticket can reset a Solflare password, because Solflare does not hold it or your keys; anyone offering to reset it is a scammer." },
      { b: "The seed phrase restores access.", t: "Reinstall Solflare, choose import wallet, enter the 12 or 24-word secret recovery phrase and set a new password; the same accounts return." },
      { b: "A burner wallet is different.", t: "Solflare's burner wallet is generated without a seed phrase; if the password is lost and the private key was not exported, its funds cannot be recovered." }
    ],
    blocks: [
      {
        h: "Why the password cannot be reset",
        p: [
          "The password you set in Solflare encrypts the wallet vault stored in the extension or the browser. The decryption happens locally with that password; there is no copy on a Solflare server to compare against. If the password is gone, the only way back into the same accounts is the key material behind them — the secret recovery phrase for a seed-based wallet, or the hardware device for a hardware wallet.",
          "That is also why no legitimate support channel can 'unlock' a wallet: whoever holds the seed phrase controls the funds, and a company that could reset the password could take the funds. Any site, DM or 'recovery specialist' that asks for a fee to reset a Solflare password is a second scam waiting to happen."
        ],
        table: {
          head: ["Wallet type", "How to recover", "What is needed"],
          rows: [
            ["Seed phrase wallet", "Reinstall and import the secret recovery phrase", "The 12 or 24 words, in order, written down offline"],
            ["Hardware wallet (Ledger, Trezor)", "Reconnect the device in Solflare", "The device and its PIN (the Solflare password is recreated)"],
            ["Solflare burner wallet", "Only if the private key was exported", "The exported private key; otherwise unrecoverable"],
            ["Imported private key wallet", "Re-import the private key", "The exported private key from the original wallet"],
            ["Web wallet in a browser", "Import the seed in the extension or a fresh browser profile", "The seed phrase; clear the old site data first"]
          ]
        }
      },
      {
        h: "Restoring with the secret recovery phrase",
        p: [
          "Use a clean install: if the extension is still unlocked, first open Settings and note the wallet addresses; then remove and reinstall the extension (or use a different browser) so an old state cannot get in the way. Choose 'Import wallet', enter the recovery phrase in the exact order, and set a new password. The accounts are derived from the phrase; if the restored address list is empty, check that you entered the words in order and did not mix in a passphrase you may have added.",
          "Before moving any funds, write the new password down somewhere safe and confirm the restored address matches the one you had. If the old wallet had multiple accounts, Solflare should list them; if a wallet is missing, it may be on a different derivation index and can usually be added from the account menu."
        ],
        code: {
          lines: [
            "1. keep the old extension or browser profile untouched for now",
            "2. reinstall Solflare (or open it in a clean browser profile)",
            "3. choose Import wallet -> Secret recovery phrase",
            "4. type all 12 or 24 words in the original order",
            "5. set a new password (this encrypts the restored wallet)",
            "6. verify the restored address equals the old address",
            "7. only then move anything or delete the old profile",
            "",
            "# never type the seed phrase into a website, chat, or 'recovery'",
            "# form that asks for it outside the wallet's own import screen"
          ]
        }
      },
      {
        h: "What to do if you do not have the seed phrase",
        p: [
          "If the wallet was a standard Solflare wallet and the seed phrase was never backed up, the funds are not recoverable — not by Solflare and not by anyone else. The same is true for a burner wallet unless you exported its private key before losing access. A Ledger or Trezor user does not need the Solflare password at all: reconnect the hardware wallet and enter the device PIN.",
          "If you believe the seed was written down somewhere, check your offline copies and password manager (for the seed, not the wallet password) before concluding it is lost. Typing possible seed phrases into online 'checkers' is dangerous: those sites collect them."
        ],
        ul: [
          "<b>Use the wallet's own import screen.</b> No web form or DM should ever see the seed phrase.",
          "<b>Verify the restored address.</b> Match it to the old address before moving funds.",
          "<b>Hardware wallet: reconnect the device.</b> The Solflare password is not the device PIN.",
          "<b>Burner wallet: export the private key early.</b> After a lost password there may be nothing to recover."
        ],
        warn: "No legitimate service can reset a Solflare password or recover a wallet for a fee. Anyone who claims otherwise, or asks for the seed phrase to prove ownership, is attempting to steal your funds."
      }
    ],
    faq: [
      { q: "How do I reset my Solflare password?", a: "There is no password reset in Solflare. Reinstall Solflare, choose import wallet, enter your secret recovery phrase and set a new password. The phrase restores the same accounts; the old password is not needed." },
      { q: "Can Solflare support recover my wallet?", a: "No. Solflare does not hold your keys or your password. Support cannot unlock a wallet or recover funds; only the secret recovery phrase or a hardware device can. Anyone offering a paid recovery is a scammer." },
      { q: "What happens to a Solflare burner wallet if I forget the password?", a: "A burner wallet has no seed phrase. If you did not export its private key beforehand, losing the password means losing access to its funds; there is no recovery path." },
      { q: "Will my Ledger still work if I forgot the Solflare password?", a: "Yes. Reconnect the Ledger in a fresh Solflare install and enter the device PIN. The Solflare password is only the local encryption of the software wallet, not the hardware wallet's PIN." }
    ],
    links: [
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why an import can show different accounts and how derivation paths work." },
      { h: "/qa/solana-solflare-burner-wallet-create.html", t: "Solflare burner wallet", d: "How a burner wallet is created and why it has no seed phrase." },
      { h: "/glossary/fresh-wallet.html", t: "Fresh wallet, defined", d: "What a clean wallet is and when to move funds to one." }
    ]
  },

  /* ------------------------------------------------------------------ 19 */
  {
    slug: "solana-phantom-forgot-password-reset",
    group: "solana",
    date: "2026-12-20",
    tag: "Phantom · Recovery",
    question: "I forgot my Phantom wallet password — can I reset it without my seed phrase?",
    shortQ: "Phantom has no email or support password reset: the password only unlocks the wallet on your device, so the way back is the secret recovery phrase imported into a fresh Phantom install, or reconnecting a hardware wallet; without the seed phrase or device the encrypted wallet cannot be opened by anyone",
    title: "Phantom Forgot Password: Reset, Seed Phrase Recovery | AutoCat",
    desc: "Phantom cannot reset a forgotten password by email or support. The secret recovery phrase imported into a clean install sets a new password and restores the same accounts.",
    keywords: "phantom forgot password, phantom reset password, phantom wallet locked, phantom seed phrase restore, phantom password recovery, phantom wallet without seed phrase, phantom change password",
    lede: "Phantom is non-custodial: your secret recovery phrase derives the keys, and the password you chose only encrypts those keys on the device where Phantom runs. Phantom has no account server that could reset the password. If you still have the wallet unlocked you can change the password in settings; if you are locked out, the recovery phrase is the way back in.",
    short: [
      { b: "No email reset exists.", t: "Phantom cannot send a reset link or unlock a wallet from support; no one at Phantom holds your keys or your password." },
      { b: "The seed phrase is the key.", t: "Import your 12 or 24-word secret recovery phrase into a fresh Phantom install, set a new password and the same accounts reappear." },
      { b: "Hardware wallets do not need it.", t: "If the account is a Ledger or Trezor connected through Phantom, reconnect the device and enter its PIN; the Phantom password is not the device PIN." }
    ],
    blocks: [
      {
        h: "Why there is no way to reset the password remotely",
        p: [
          "Phantom encrypts the secret recovery phrase and private keys in local storage with a key derived from your password. When you unlock the wallet, that password decrypts the vault on your device. Nothing about the password is sent to Phantom, so there is no record to reset and no recovery email to send.",
          "This design is intentional: whoever can reset the password could open every wallet. It also means any message, pop-up or support agent asking for the seed phrase, or asking you to install a 'password reset' extension, is an attempt to drain the wallet."
        ],
        table: {
          head: ["Situation", "What works", "What does not"],
          rows: [
            ["Wallet is unlocked, want a new password", "Settings -> Security & Privacy -> Change password", "Nothing — this needs the old password only"],
            ["Locked out, have the seed phrase", "Reinstall Phantom -> Import wallet -> secret recovery phrase", "Waiting, or asking support to unlock it"],
            ["Locked out, no seed phrase", "Nothing on the wallet side", "Any paid 'recovery' service"],
            ["Ledger or Trezor account", "Reconnect the hardware wallet", "Importing Phantom's seed (it is not the hardware seed)"],
            ["Watching-only address", "Re-add the address as watch-only", "It never had a password or keys to recover"]
          ]
        }
      },
      {
        h: "Restoring access with the recovery phrase",
        p: [
          "Use a clean browser profile or after reinstalling Phantom so an old locked state does not interfere. Choose 'Import wallet' and enter the secret recovery phrase in order. Set a new password, then compare the restored address with the one you had before sending or receiving anything. If the wallet had several accounts, check the account switcher; accounts derived at other indices may need to be added.",
          "Write the new password down and store the seed phrase offline. If the old device is still available and unlocked, an easier path is to change the password in settings and confirm the seed phrase backup in the same menu."
        ],
        code: {
          lines: [
            "# if the wallet is still unlocked:",
            "#   Settings -> Security & Privacy -> Change password",
            "#   (uses the old password; no seed phrase is needed)",
            "",
            "# if locked out:",
            "1. reinstall Phantom or open it in a clean browser profile",
            "2. choose Import wallet -> Secret recovery phrase",
            "3. enter the 12 or 24 words in order",
            "4. set a new password",
            "5. check the recovered address matches the old one",
            "",
            "# never type the seed phrase into a website, DM or extension",
            "# that is not the official Phantom wallet itself"
          ]
        }
      },
      {
        h: "When the seed phrase is gone",
        p: [
          "Without the seed phrase, a standard Phantom wallet cannot be recovered — the encryption is strong and Phantom has nothing to reset. A burner or watch-only entry is not the same as a seed wallet; only the seed phrase or an exported private key restores a wallet. If the account came from a hardware wallet, the keys are on the device, so Phantom's own seed is irrelevant.",
          "Be extremely careful with 'seed phrase checker' sites or recovery agents. Typing a candidate phrase into a website can hand a real wallet to a thief, and a phrase that was never backed up rarely turns up online. Check offline notes, paper backups and any password manager entry that stored the phrase itself."
        ],
        ul: [
          "<b>Change the password in settings if you are still unlocked.</b> It is one step and needs no seed.",
          "<b>Restore from the seed in a clean install.</b> Confirm the address before moving funds.",
          "<b>Hardware wallet: reconnect the device.</b> Do not import Phantom's seed for a hardware account.",
          "<b>Never use a seed checker site.</b> It is the most common way a recovered seed is stolen."
        ],
        warn: "Phantom support will never ask for your secret recovery phrase, password or a remote screen-share to unlock your wallet. Any such request is a phishing attempt."
      }
    ],
    faq: [
      { q: "Can I reset my Phantom password without the seed phrase?", a: "No. The password encrypts the wallet locally and Phantom does not store it. If you are still unlocked you can change the password in settings; if you are locked out, only the secret recovery phrase or the hardware device can restore the wallet." },
      { q: "How do I restore Phantom with my secret recovery phrase?", a: "Reinstall Phantom or open it in a clean browser profile, choose Import wallet and enter the 12 or 24 words in order. Then set a new password and check that the restored address matches your old one." },
      { q: "Why can't Phantom support unlock my wallet?", a: "Phantom is non-custodial: it does not hold your keys or password. Anyone claiming they can unlock it, especially for a fee or after asking for the seed phrase, is attempting to steal your funds." },
      { q: "I used a Ledger with Phantom and forgot the password. What now?", a: "Reconnect the Ledger in Phantom and enter the device PIN. The Phantom password only protects the software wallet on the browser; the hardware wallet's keys stay on the device." }
    ],
    links: [
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why an imported phrase can show different accounts and how derivation works." },
      { h: "/qa/solflare-extension-locked-not-signing.html", t: "Solflare extension locked, not signing", d: "What a locked wallet looks like when a dApp asks for a signature." },
      { h: "/glossary/fresh-wallet.html", t: "Fresh wallet, defined", d: "What a clean wallet is and why to move funds to one after exposure." }
    ]
  },

  /* ------------------------------------------------------------------ 20 */
  {
    slug: "solana-stake-account-lockup-custodian-withdraw",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Stake Lockup",
    question: "Why can't I withdraw from a Solana stake account because of a lockup or custodian?",
    shortQ: "A native Solana stake account can carry a lockup (a unix timestamp and an epoch) plus a custodian key, and while the lockup is active a withdrawal needs the custodian's signature; `solana stake-account` shows the lockup, and splitting or merging keeps it, so the lockup has to expire or the custodian has to sign",
    title: "Solana Stake Account Lockup or Custodian Blocks Withdrawal | AutoCat",
    desc: "A Solana stake account can be locked until a timestamp or epoch, with a custodian who must sign withdrawals. Splits and merges carry the lockup, so check it with solana stake-account.",
    keywords: "solana stake account lockup, solana stake custodian withdraw, solana stake account locked, solana stake merge lockup, solana stake-account command, solana withdraw stake custodian, stake account lockup epoch",
    lede: "Solana's native stake program lets a stake account carry a lockup: a timestamp, an epoch, or both, during which funds cannot be withdrawn without the custodian's approval. Lockups come from vesting products, custodial staking services, presales and some CLI workflows. A locked stake account can still show a balance and even be active and earning rewards; the restriction appears when you try to withdraw or move it.",
    short: [
      { b: "The lockup belongs to the account.", t: "A lockup is stored on the stake account itself as a unix timestamp, an epoch and a custodian address; it is not a setting in your wallet." },
      { b: "Withdrawal needs the custodian.", t: "While the lockup is active, a withdraw instruction must be signed by the custodian as well as the staker authority; the owner alone cannot take the SOL out." },
      { b: "Splits and merges keep it.", t: "Splitting a stake account copies the lockup to the new account, and merging accounts requires compatible lockups; moving SOL around does not clear the restriction." }
    ],
    blocks: [
      {
        h: "Reading the lockup on a stake account",
        p: [
          "The stake account's state includes the staker authority, the withdrawer authority (they can differ), the delegated validator, the activation epoch and the lockup. The lockup has a unix timestamp, an epoch and a custodian address. The lockup is considered expired only when both its timestamp is in the past and its epoch has been reached; until then, withdrawals require the custodian's signature.",
          "The system default for a self-created stake account is a zero lockup with the custodian set to the withdrawer — so nothing feels locked. A non-zero lockup or a custodian that is not your wallet is the sign something else set the account up: a vesting contract, a staking service, an airdrop lock, or an earlier `set-lockup` call."
        ],
        table: {
          head: ["Lockup state", "Can you deactivate?", "Can you withdraw?"],
          rows: [
            ["No lockup (zero)", "Yes", "Yes, after the deactivation epoch"],
            ["Lockup timestamp/epoch in the future", "Usually yes", "No, unless the custodian signs the withdrawal"],
            ["Lockup expired (time and epoch passed)", "Yes", "Yes"],
            ["Custodian is a program or another wallet", "You can ask", "Only the custodian can approve the withdraw"],
            ["Merging two accounts with different lockups", "n/a", "Merge is rejected unless lockups are compatible"]
          ]
        }
      },
      {
        h: "Inspecting the account and the custodian",
        p: [
          "The CLI prints the lockup fields directly. If a custodian address is set to something other than your wallet, identify what it belongs to — it may be the service that sold or staked the account. There is no way to unilaterally change the custodian of a locked account; the authority or custodian can update the lockup, and the program's rules allow setting an expired lockup only in limited cases."
        ],
        code: {
          lines: [
            "# shows the validator, activation epoch, authorities and lockup:",
            "solana stake-account <STAKE_ACCOUNT_ADDRESS>",
            "",
            "# look for the two authorities:",
            "#   Stake Authority    -> controls delegation and deactivation",
            "#   Withdraw Authority -> controls withdrawals",
            "#   Lockup Timestamp   -> unix seconds (0 = none)",
            "#   Lockup Epoch       -> epoch number (0 = none)",
            "#   Custodian          -> must sign withdrawals while locked",
            "",
            "# epoch clock for the lockup epoch comparison:",
            "solana epoch-info",
            "",
            "# withdraw from a locked account will be rejected unless the",
            "# custodian co-signs; there is no wallet override for it"
          ]
        }
      },
      {
        h: "What you can do while the account is locked",
        p: [
          "Deactivation is usually allowed even while a lockup is active: the stake can be undelegated so it stops earning and its SOL becomes inactive after the deactivation epoch. The withdrawal is the step the lockup blocks. If the custodian is a service you have an account with, ask them to sign the withdrawal or to release the lockup; if it is a vesting contract, the contract usually exposes a claim that releases the lockup at the scheduled time.",
          "Do not send the stake account or its seed to anyone promising to 'unlock' it. A custodian is a public key, and the only way around its signature is the program's own lockup expiry. Merging accounts with different lockups fails for the same reason: the program will not let a merge bypass a lockup."
        ],
        ul: [
          "<b>Check the lockup fields first.</b> The stake account shows the timestamp, epoch and custodian.",
          "<b>Deactivation is not withdrawal.</b> You can often deactivate while locked but cannot take the SOL out.",
          "<b>The custodian must sign.</b> If it is a service or contract, use its claim or support process.",
          "<b>Splitting or merging will not clear a lockup.</b> The lockup travels with the account."
        ],
        warn: "A stake account whose withdraw authority or custodian you do not control cannot be moved by a wallet just because it appears in a list. Never share your seed phrase or stake account keypair with a 'lockup removal' service."
      }
    ],
    faq: [
      { q: "How do I check if my Solana stake account is locked?", a: "Run solana stake-account <address> (or view the account on an explorer). Look at the lockup timestamp, lockup epoch and custodian fields. A non-zero timestamp or epoch in the future, or a custodian that is not your wallet, means the account is locked." },
      { q: "Why does my stake account need a custodian to withdraw?", a: "The stake program requires both the withdraw authority and the custodian to sign a withdrawal while the lockup is active. Lockups are typically created by vesting products, custodial services or launch agreements." },
      { q: "Can I merge or split a locked stake account to get around the lockup?", a: "No. A split copies the lockup to the new account and a merge requires compatible lockups. The restriction is stored on the account and travels with the SOL." },
      { q: "How is a stake lockup released?", a: "It expires when both its unix timestamp has passed and its epoch has been reached, or the custodian or authority updates the lockup under the program's rules. If the custodian is a service or vesting contract, use that service's claim or release process." }
    ],
    links: [
      { h: "/qa/solana-stake-account-rent-unstake-withdraw.html", t: "Stake account rent and withdrawal", d: "How the rent reserve and unstaked balance add up when withdrawing." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Solana unstake deactivation epoch", d: "Why deactivation takes effect only at an epoch boundary." },
      { h: "/errors/insufficient-lamports-for-rent.html", t: "Insufficient lamports for rent", d: "What the rent error means when an account needs a minimum balance." }
    ]
  }
];
