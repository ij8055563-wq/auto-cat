#!/usr/bin/env node
/* =====================================================================
   Batch 17d (2026-12-20): the last fifteen crypto answers — wallet and
   signature edges (Rabby simulation, Safe threshold and nonce, EIP-1559
   base fee, EIP-712 domain), Ethereum staking and restaking waits (exit
   queue, Lido, EigenLayer), Pendle maturity, Hyperliquid's Arbitrum
   bridge, TON Jetton wallets, Bitcoin Ordinals dust and RBF, the
   setApprovalForAll NFT drainer and exchange API key IP whitelists.
   Pages 36–50 of the fifty from 250 to 300.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 36 */
  {
    slug: "crypto-rabby-wallet-simulation-mismatch",
    group: "crypto",
    date: "2026-12-20",
    tag: "Rabby · simulation",
    question: "Why does Rabby's simulation show a different result from what happens on-chain?",
    shortQ: "Rabby runs an eth_call against the latest block, so a transaction that lands later, reads block data, or interacts with a proxy or fee token can behave differently from the preview",
    title: "Rabby Simulation Mismatch: Why the Preview Differs | AutoCat",
    desc: "Rabby simulates a transaction with eth_call at the latest block. State changes, block-based logic, token fees and MEV between preview and execution make the real result differ.",
    keywords: "rabby simulation mismatch, rabby wallet simulation wrong, rabby pre-execution simulation, metamask simulation failed, eth_call simulation differs, wallet simulation inaccurate, rabby balance change wrong, transaction simulation vs actual",
    lede: "Rabby's pre-execution panel simulates a transaction before you sign it and shows the expected balance changes and warnings. The simulation is an <code>eth_call</code> run against the node's current state — a prediction, not a promise. When the real transaction is mined a block or more later, the state it reads can be different, and some contracts are built to behave differently from what a simulation sees.",
    short: [
      { b: "A simulation reads one block.", t: "Rabby executes the call at the latest state it has; the transaction lands later, after other people's transactions changed the same pools and balances." },
      { b: "Some logic reads the block.", t: "Contracts that branch on <code>block.timestamp</code>, <code>block.number</code>, gas, or a pending oracle update do something else in the real block." },
      { b: "Simulation errors are informative, not fatal.", t: "A failed simulation means the call reverted at that state; a successful one does not guarantee the same next block will accept it." }
    ],
    blocks: [
      {
        h: "Why the preview and the chain disagree",
        table: {
          head: ["Cause", "Example", "What you see"],
          rows: [
            ["State changed before mining", "Someone else swapped in the same pool first", "Price impact and output differ from the preview"],
            ["Block data", "A contract that unlocks on a timestamp or reads block.number", "Simulation before the boundary reverts, the real tx after it succeeds (or the reverse)"],
            ["Oracle update", "Lending or a perp uses a price feed updated each block", "Borrow limit or liquidation check differs"],
            ["Proxy / implementation upgrade", "The contract is a proxy whose implementation changed", "Preview used the old implementation"],
            ["Fee-on-transfer or rebasing token", "The token takes a fee on transfer or changes balances", "Preview shows the nominal amount; the wallet receives less"],
            ["MEV / sandwich", "A searcher fronts your swap", "Simulation was clean; execution got sandwiched"],
            ["Gas-dependent contract", "Contract uses gasleft() or refunds", "Out-of-gas or a branch change at execution"],
            ["Pending transactions in mempool", "State includes transactions not yet mined", "Rabby's preview may be at latest, not pending, so the pool is already different"]
          ]
        }
      },
      {
        h: "How Rabby's panel is produced",
        p: [
          "Rabby builds the transaction, calls <code>eth_call</code> (often with state overrides to set your balance for the call) and decodes the return and the traced token transfers to draw the balance-change preview. The warnings about malicious contracts, unlimited approvals and pending changes come from this simulation plus contract lists. Because it is an off-chain call, it never includes the effect of transactions that will be ordered ahead of yours in the actual block.",
          "That is why the panel is a safety aid, not a guarantee. A clean preview does not mean zero slippage; a red preview may be a false alarm when the only problem is a timestamp boundary you are about to cross. Read the decoded calldata and the recipient as well as the coloured preview."
        ],
        code: {
          lines: [
            "// the simulation is essentially an eth_call at the latest block:",
            "const result = await provider.call({",
            "  from: account,",
            "  to: tx.to,",
            "  data: tx.data,",
            "  value: tx.value,",
            "  blockTag: \"latest\",",
            "});",
            "",
            "// to see whether the call is still valid just before sending,",
            "// simulate again at the pending block or after the next block arrives;",
            "// a tx with a slippage guard (amountOutMin) reverts instead of filling badly"
          ]
        }
      },
      {
        h: "Making the preview match reality better",
        ul: [
          "<b>Set slippage limits.</b> A swap with <code>amountOutMin</code> set reverts rather than fill at a much worse price than the preview.",
          "<b>Simulate right before signing.</b> Re-open the panel or re-simulate after the block changes if you waited.",
          "<b>Read the decoded call.</b> The preview can miss a token transfer the trace does not decode; the function name, recipient and amount are in the decoded calldata.",
          "<b>Beware fee-on-transfer tokens.</b> The received amount is less than the nominal; the preview may not model the token's own fee.",
          "<b>Don't sign a blind request because the preview is green.</b> A drainer can have a clean simulation on one path and a different calldata in the transaction you actually sign."
        ],
        warn: "A simulation panel is generated by the wallet on your machine, but a phishing site can simulate one transaction and switch the calldata before you sign. Always check the transaction's <code>to</code> address and decoded action in the wallet prompt."
      }
    ],
    faq: [
      { q: "Why does Rabby simulation show a different outcome than my transaction?", a: "The simulation runs at the latest block state, while the transaction is mined later. Price movement, other people's transactions, block-based contract logic and oracle updates between the two make the real result differ." },
      { q: "Does a failed Rabby simulation mean the transaction will fail?", a: "Not always. A contract that checks a timestamp or a block number may revert in the simulation and succeed in the next block, or vice versa. Read the revert reason in the simulation to tell a real problem from a boundary." },
      { q: "Is Rabby simulation safe to trust for a swap?", a: "It is a useful warning about malicious contracts and approval changes, but it cannot predict MEV or price movement in the same block. Use it with a slippage limit on the swap so the transaction reverts instead of filling at a bad price." },
      { q: "Why does MetaMask say “simulation failed” but the transaction works?", a: "A simulation failure is the eth_call reverting at the current state — often an allowance, balance or block-based condition. If you understand the call and the condition will pass at execution, it can still succeed; if you do not, don't ignore it." },
      { q: "What does Rabby show for a token with a transfer fee?", a: "The preview may show the nominal transfer amount without the token's own fee, so the actual received amount is lower. Check the token's transfer-fee setting or the contract's transfer logic before relying on the number." }
    ],
    links: [
      { h: "/errors/transaction-simulation-failed.html", t: "Transaction simulation failed", d: "What a reverted eth_call means and how to read the revert reason before signing." },
      { h: "/qa/solana-simulate-transaction-passes-onchain-fails.html", t: "Simulation passes but transaction fails on chain", d: "The Solana version of the same gap: state changes between simulate and landing." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The tolerance that turns a simulated price change into a revert instead of a bad fill." },
      { h: "/glossary/mev-sandwich.html", t: "MEV sandwich, defined", d: "How another trader's transactions placed ahead of yours change the price you actually get." }
    ]
  },

  /* ------------------------------------------------------------------ 37 */
  {
    slug: "crypto-safe-multisig-threshold-not-met",
    group: "crypto",
    date: "2026-12-20",
    tag: "Safe · multisig",
    question: "Why can't a Safe multisig transaction execute — what does “threshold not met” mean?",
    shortQ: "A Safe executes only with at least the threshold number of valid owner signatures over the exact transaction; fewer, duplicate or non-owner signatures are rejected as threshold not met",
    title: "Safe Multisig Threshold Not Met: Causes and Fix | AutoCat",
    desc: "A Safe transaction needs the configured threshold of distinct owner signatures over the exact transaction hash. Missing, duplicate or stale signatures leave it unexecutable.",
    keywords: "safe threshold not met, gnosis safe threshold not met, safe multisig signatures required, safe execTransaction threshold, safe multisig not enough signatures, safe nonce signature invalid, safe owner signature wrong",
    lede: "A Safe (formerly Gnosis Safe) is a smart-contract wallet: funds and calls are made only when the contract accepts a set of owner signatures that meets its threshold. “Threshold not met” means the transaction you are trying to execute carries fewer valid signatures than the Safe requires — or the signatures it has do not actually match the transaction being executed.",
    short: [
      { b: "The threshold is set on the Safe.", t: "A 2-of-3 Safe needs two distinct owner signatures for every transaction; a 3-of-5 needs three. The number is visible in the Safe's settings." },
      { b: "Signatures are over one hash.", t: "Owners sign the transaction's hash, which includes the Safe address, chain ID, nonce and calldata; a changed field makes existing signatures invalid." },
      { b: "Duplicates and non-owners do not count.", t: "Two signatures from the same owner, or from an address that is no longer an owner, leave the count below the threshold." }
    ],
    blocks: [
      {
        h: "How the Safe counts signatures",
        p: [
          "A Safe transaction is executed through <code>execTransaction</code> with a concatenated <code>signatures</code> bytes blob. The contract expects owner signatures sorted by owner address in ascending order, each 65 bytes (r, s, v) with v 27/28 — or an approved hash with v 1 and an empty r/s pair, or a contract signature with v 0 for a smart-contract owner. It recovers each signer, checks the signers are distinct, are in ascending order and are owners at execution time, and requires the count to be at least <code>getThreshold()</code>.",
          "Because all of that happens in the contract, the transaction can exist with one signature in a queue and simply not be executable yet. The Safe Transaction Service shows “awaiting confirmations”; the execution button only works once the collected signatures meet the threshold. Changing the nonce, the chain, or any field of the transaction changes the hash and throws the old signatures away."
        ],
        code: {
          lines: [
            "// read the threshold and owners from the Safe",
            "const threshold = await safe.getThreshold();      // e.g. 2n",
            "const owners = await safe.getOwners();",
            "",
            "// a transaction's hash binds Safe, chainId, nonce, calldata:",
            "const txHash = await safe.getTransactionHash(",
            "  to, value, data, operation, safeTxGas, baseGas, gasPrice,",
            "  gasToken, refundReceiver, nonce",
            ");",
            "",
            "// signatures passed to execTransaction must be:",
            "// - from distinct owners, sorted by owner address ascending",
            "// - over exactly this txHash, at this nonce and chain",
            "// - at least threshold of them"
          ]
        }
      },
      {
        h: "Why your transaction says threshold not met",
        table: {
          head: ["Cause", "What happened", "Fix"],
          rows: [
            ["Too few confirmations", "Only one owner has signed a 2-of-3", "Ask the remaining owners to confirm the same queued transaction"],
            ["Duplicate signer", "The same owner signed twice by mistake or two devices", "Remove the duplicate; the count needs distinct owners"],
            ["Non-owner signed", "An owner was removed after signing, or the signer is not in the owner list", "Check the current owner list; collect a signature from a current owner"],
            ["Transaction fields changed", "Nonce, calldata or gas fields edited after signing", "Create a new transaction and collect fresh signatures"],
            ["Wrong chain", "Signatures collected on one chain, executed on another", "The chain ID is in the hash; re-sign on the right chain"],
            ["Signature order", "Signatures passed unsorted (manual execution)", "Sort by owner address ascending or let the Safe SDK build the blob"],
            ["Threshold raised", "Owners changed the threshold from 2 to 3 after signing", "Collect one more owner signature"]
          ]
        }
      },
      {
        h: "Executing and changing the threshold",
        p: [
          "For day-to-day use the Safe apps or SDK collect signatures and submit the transaction once enough are gathered; you do not concatenate the blob by hand. A hardware-wallet owner signs the Safe transaction hash rather than a normal Ethereum transaction, so the device screen shows a hash or typed data — check the Safe address and nonce match the queued transaction before approving.",
          "Changing the threshold itself is a Safe transaction: it needs the current threshold of signatures, so a 2-of-3 can move to 3-of-5 only with two owners' approval (and adding or removing owners follows the same rule). If owners are added or removed while a transaction is pending, the pending signatures may no longer match the owner set and will need to be collected again."
        ],
        ul: [
          "<b>Check the nonce first.</b> A queued transaction with a nonce already used by another transaction can never execute; see the Safe nonce page.",
          "<b>Confirm on the right Safe.</b> A wallet can be an owner of several Safes; the signature prompt should name the Safe address.",
          "<b>Use the Safe app to build the blob.</b> Hand-concatenated signatures in the wrong order fail even when the owners signed correctly.",
          "<b>Hardware owners.</b> Ledger/Trezor sign the Safe transaction hash through the Safe app; the device shows a hash prompt, not a transfer."
        ]
      }
    ],
    faq: [
      { q: "What does “threshold not met” mean on a Safe?", a: "The transaction has fewer valid, distinct owner signatures than the Safe's threshold requires, or the signatures do not match the exact transaction being executed. A 2-of-3 Safe needs two different current owners to sign the same transaction." },
      { q: "Why does the Safe execution button stay disabled even after someone signed?", a: "The signature count is still below the threshold, or the signatures were made over a different transaction (different nonce or calldata). Open the queued transaction and check how many owners have confirmed it and that the fields have not changed." },
      { q: "Can the same owner sign twice to meet a 2-of-3 threshold?", a: "No. The Safe contract requires distinct owner signatures; a duplicate is not counted and a transaction containing duplicate owners will revert. Another current owner has to sign." },
      { q: "Why did my Safe signature become invalid after I edited the transaction?", a: "The signature is over the transaction's hash, which includes the Safe address, chain ID, nonce and calldata. Changing any field produces a different hash, so the previous signatures no longer apply." },
      { q: "How do I change a Safe's threshold or owners?", a: "With a Safe transaction: the change is executed through the Safe's own settings module with the current threshold of signatures. While that change is pending, other queued transactions may need to be re-signed if the owner set changes." }
    ],
    links: [
      { h: "/errors/wallet-sign-transaction-error.html", t: "Wallet sign transaction error", d: "What an owner's wallet reports when the Safe signature request fails or is rejected." },
      { h: "/qa/crypto-gnosis-safe-nonce-out-of-order.html", t: "Safe nonce out of order", d: "Why an otherwise fully signed Safe transaction can still be stuck behind an earlier nonce." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What the hardware owner sees when it signs a Safe transaction hash it cannot decode." },
      { h: "/qa/crypto-metamask-pending-transaction-cancel-nonce.html", t: "Cancel a stuck pending transaction", d: "The single-account version of the same nonce problem, and how a replacement works." }
    ]
  },

  /* ------------------------------------------------------------------ 38 */
  {
    slug: "crypto-gnosis-safe-nonce-out-of-order",
    group: "crypto",
    date: "2026-12-20",
    tag: "Safe · nonce",
    question: "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
    shortQ: "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a lost earlier transaction blocks the queue",
    title: "Safe Nonce Out of Order: Why Transactions Get Stuck | AutoCat",
    desc: "Every Safe has one sequential nonce for all owners. A transaction at nonce N can only execute after N-1, so a dropped or canceled earlier transaction blocks everything behind it.",
    keywords: "safe nonce out of order, gnosis safe nonce, safe transaction stuck nonce, safe pending transaction nonce, safe replace transaction, safe skip nonce, multisig nonce queue, safe execTransaction nonce",
    lede: "A smart-contract Safe has a single nonce counter that all its transactions share, much like an EOA's nonce but managed per Safe. <code>execTransaction</code> requires the transaction's nonce to equal the Safe's current nonce exactly. That strict order keeps multisig history unambiguous — and it is why one transaction that never executes blocks every later transaction queued behind it.",
    short: [
      { b: "One nonce for the whole Safe.", t: "Every transaction — a transfer, a contract call, an owner change — takes the next number. There is no per-owner nonce." },
      { b: "N waits for N-1.", t: "A transaction with nonce 7 cannot execute until nonce 6 has executed on chain; the contract rejects a skipped nonce." },
      { b: "Fix the front of the queue.", t: "Execute, replace or cancel the lowest pending nonce; the ones behind it can then run in order." }
    ],
    blocks: [
      {
        h: "How the queue gets stuck",
        p: [
          "Suppose a 2-of-3 Safe has nonce 5 pending with one signature, and someone creates a new transaction at nonce 6 and collects two signatures. Nonce 6 is fully signed but cannot run: the Safe's on-chain nonce is still 5. If nonce 5's second owner lost the device or the transaction was abandoned, everything at 6 and above waits behind it until nonce 5 is dealt with.",
          "Common causes for the front-of-queue transaction to stall: only one owner confirmed it and the others are unavailable; it was created on the wrong chain; an owner was removed so its signature no longer counts; or the transaction was replaced in the Safe UI (the app can create a new transaction at the same nonce, which invalidates the old one). The Safe Transaction Service shows the nonce of each transaction and marks the tail as “queued”."
        ],
        table: {
          head: ["Situation", "What the queue does", "How to clear it"],
          rows: [
            ["Nonce 5 has 1 of 2 signatures", "Nonce 6+ queued and unexecutable", "Get the second owner to confirm nonce 5, then execute both"],
            ["Nonce 5 was abandoned", "The queue is blocked", "Create a replacement transaction at nonce 5 (e.g. a harmless call or a cancel) with the threshold signatures"],
            ["An owner signed nonce 5 then was removed", "Nonce 5's signatures no longer meet threshold", "Re-sign nonce 5 by current owners, or replace it at the same nonce"],
            ["Transactions signed on the wrong chain", "Signatures do not match the chain's hash", "Reject the queued tx and create a new one on the right chain"],
            ["Nonce 5 executed on another device", "Nonce 6 now becomes the current nonce", "Refresh the queue; the later transactions can execute in order"]
          ]
        }
      },
      {
        h: "Reading and replacing a transaction at a nonce",
        p: [
          "The Safe SDK exposes the current nonce with <code>safe.nonce()</code>. A transaction at that nonce is the only one that can execute next. To replace an abandoned nonce, create a new transaction with the same nonce in the Safe apps (the interface offers to replace a transaction in the queue) and collect the threshold of signatures; both transactions share a nonce, so only one of them can ever execute and the first to be executed wins. A transaction with the same nonce and no state change — calling the Safe itself with no-op data — is a common way to burn a stuck nonce, though it still needs the threshold of owners.",
          "You cannot simply “delete” a nonce or make the contract skip it: the nonce is part of the Safe's storage and only increments when a transaction executes. If you need to cancel without sending anything meaningful, a self-call that changes nothing is the usual approach; its gas is paid from the Safe's balance."
        ],
        code: {
          lines: [
            "// what nonce will the next transaction use?",
            "const nonce = await safe.nonce();",
            "",
            "// list the queued transactions from the Safe Transaction Service:",
            "const queued = await safeService.getPendingTransactions(safeAddress);",
            "queued.results.forEach(t => {",
            "  console.log(t.nonce, t.confirmations.length, \"confirms\", t.safeTxHash);",
            "});",
            "",
            "// build a replacement at the same nonce (no-op self call):",
            "const tx = await safe.createTransaction({",
            "  transactions: [{ to: safeAddress, value: 0, data: \"0x\" }],",
            "  options: { nonce: Number(nonce) },",
            "});"
          ]
        }
      },
      {
        h: "Avoiding a nonce jam next time",
        ul: [
          "<b>Don't queue far ahead.</b> Collect the signatures for the oldest pending nonce first; later ones cannot run before it anyway.",
          "<b>Cancel stale queued transactions.</b> Reject transactions you no longer intend so co-owners are not confused about which one to sign.",
          "<b>Check the nonce in the signing prompt.</b> The Safe app shows the nonce; a transaction created offline days ago may be several nonces behind.",
          "<b>Keep owner access current.</b> A removed owner cannot provide the missing signature; update the owner list before it is needed in an emergency.",
          "<b>Use the same Safe on the same chain.</b> A Safe address exists on every EVM chain with an independent nonce; a transaction signed for one chain does not count on another."
        ]
      }
    ],
    faq: [
      { q: "Why can't my Safe transaction execute even though it has enough signatures?", a: "A Safe executes strictly by nonce. If the Safe's current nonce is lower than your transaction's nonce, an earlier transaction is still pending and blocks the queue until it executes or is replaced." },
      { q: "How do I unblock a Safe nonce?", a: "Find the transaction at the Safe's current nonce and either collect the remaining signatures and execute it, or replace it with another transaction at the same nonce (a no-op self-call works) signed by the threshold of owners." },
      { q: "Can two Safe transactions share a nonce?", a: "Yes, you can create a replacement with the same nonce, but only one of them can ever execute — whichever is executed first increments the nonce and invalidates the other." },
      { q: "Is the Safe nonce shared across owners and chains?", a: "Across owners, yes: one nonce per Safe contract. Across chains, no: the same Safe address on another chain has its own separate nonce." },
      { q: "What happens to queued transactions after a stuck nonce is cleared?", a: "They become executable in nonce order as long as they still have the threshold of valid signatures from current owners; if an owner changed since signing, some may need to be re-signed." }
    ],
    links: [
      { h: "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html", t: "MetaMask nonce too low", d: "How a normal account's nonce behaves and why a transaction with a used nonce is rejected." },
      { h: "/qa/crypto-metamask-pending-transaction-cancel-nonce.html", t: "Cancel or speed up a stuck transaction", d: "Replacing a pending transaction at the same nonce on a single account." },
      { h: "/qa/crypto-safe-multisig-threshold-not-met.html", t: "Safe threshold not met", d: "The signature-side reason a Safe transaction cannot execute." },
      { h: "/qa/crypto-eip-1559-max-fee-below-base-fee.html", t: "Max fee below base fee", d: "Another reason a pending transaction never lands even when its signatures are fine." }
    ]
  },

  /* ------------------------------------------------------------------ 39 */
  {
    slug: "crypto-eip-1559-max-fee-below-base-fee",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · gas",
    question: "Why is my Ethereum transaction rejected with “max fee per gas less than block base fee”?",
    shortQ: "EIP-1559 requires maxFeePerGas to be at least the block's base fee; a manually set or stale max fee that falls below a rising base fee is rejected or never mined",
    title: "Ethereum “Max Fee Per Gas Less Than Block Base Fee” | AutoCat",
    desc: "An EIP-1559 transaction pays at least the block base fee. If its maxFeePerGas is below the current base fee the node rejects it; raise the fee or wait for base fee to fall.",
    keywords: "max fee per gas less than block base fee, ethereum base fee, eip-1559 maxfeepergas, replacement transaction underpriced, metamask gas fee, base fee spike, priority fee max fee formula, pending transaction underpriced",
    lede: "Ethereum's EIP-1559 splits a transaction fee into a base fee every block burns and a priority tip to the validator. Your transaction carries two caps: <code>maxFeePerGas</code>, the most you will pay per unit of gas in total, and <code>maxPriorityFeePerGas</code>, the most of that which goes to the validator. The node rejects the transaction when <code>maxFeePerGas</code> is below the block's base fee, because no tip configuration can make it pay the mandatory minimum.",
    short: [
      { b: "Base fee is a per-block minimum.", t: "Every block sets a base fee from how full the previous blocks were. A transaction must set maxFeePerGas at or above it to be accepted." },
      { b: "Your cap was set before the base fee rose.", t: "A wallet that lets you type a flat gas price, a stale estimate, or a replacement sent too low leaves maxFeePerGas under the current base fee." },
      { b: "The fix is a live estimate.", t: "Set maxFeePerGas above the current base fee plus the tip — wallets usually use 2× base fee + priority — or wait for a quieter block when the base fee drops." }
    ],
    blocks: [
      {
        h: "The fee fields and the check",
        p: [
          "A type-2 transaction includes <code>maxFeePerGas</code> and <code>maxPriorityFeePerGas</code>. The effective fee per gas paid is <code>min(maxFeePerGas, baseFee + maxPriorityFeePerGas)</code>, and the validator receives the part above the base fee. The mempool node rejects a transaction whose <code>maxFeePerGas</code> is less than the block's base fee for the block it would be included in: nothing about raising the tip can fix a cap that is below the base fee.",
          "The base fee moves every block: it rises when blocks are more than half full and falls when they are emptier. During a spike — a popular mint, a liquidation cascade — a transaction sent at yesterday's estimate can drop below the base fee within a block. That is the usual scenario behind the error: not a wallet bug but a cap that no longer clears the floor."
        ],
        code: {
          lines: [
            "// read the latest block and a priority-fee suggestion",
            "const block = await provider.getBlock(\"latest\");",
            "const baseFee = block.baseFeePerGas;            // wei per gas",
            "const priority = await provider.send(\"eth_maxPriorityFeePerGas\", []);",
            "",
            "// a cap that survives a few blocks of base-fee growth:",
            "const maxFeePerGas = baseFee * 2n + BigInt(priority);",
            "const tx = { to, data, maxFeePerGas, maxPriorityFeePerGas: BigInt(priority) };",
            "",
            "// the node's check is effectively: maxFeePerGas >= nextBlock.baseFee",
            "// effective fee = min(maxFeePerGas, baseFee + maxPriorityFeePerGas)"
          ]
        }
      },
      {
        h: "Error messages and what each one means",
        table: {
          head: ["Message", "Meaning", "Fix"],
          rows: [
            ["max fee per gas less than block base fee", "maxFeePerGas below the current base fee", "Re-estimate with the current base fee; raise maxFeePerGas"],
            ["replacement transaction underpriced", "A speed-up/cancel at the same nonce raised the fee by too little", "Bump both fees by at least the wallet/node minimum (commonly 10%+ over the pending tx)"],
            ["transaction underpriced", "Fee below the node's minimum (often legacy gas price floor)", "Raise the fee to the suggested level"],
            ["insufficient funds for gas * price + value", "Balance cannot cover gas at the cap", "Lower the cap or add ETH; the wallet reserves maxFeePerGas × gasLimit"],
            ["already known / nonce too low", "Same transaction already sent or nonce already used", "Check the pending list; do not resend"],
            ["stuck pending for a long time", "maxFeePerGas too close to the base fee in a busy period", "Speed up by replacing at the same nonce with a higher cap"]
          ]
        }
      },
      {
        h: "Choosing a fee that will land",
        p: [
          "Wallets estimate by reading the latest base fee, the pending base fee and recent tips. The “market” or “fast” setting often sets <code>maxFeePerGas</code> at about twice the base fee plus a priority tip, giving room for several blocks of base-fee growth. A manually typed gas price from a gas tracker's number is the usual way people set a cap that is instantly too low, because the tracker's number is for the current block and the base fee can rise by up to 12.5% per block.",
          "If the transaction is already pending with a low cap, speed it up with a replacement at the same nonce. Ethereum nodes accept a replacement only if the new fees are higher than the old ones by the replacement bump (wallets enforce a minimum); the replacement also needs its own maxFeePerGas above the current base fee. If the transaction is not replaceable (some wallets or hardware flows), wait until the base fee falls below your cap or cancel by sending a 0-value transaction to yourself at the same nonce."
        ],
        ul: [
          "<b>Base fee is burned.</b> The validator only gets the priority fee; a higher priority tip does not lower the base fee you must pay.",
          "<b>Legacy gas price transactions</b> exist too: they pay a single gas price that must also clear the base fee, and many tools show them alongside type-2.",
          "<b>Gas limit is separate.</b> A low gas limit causes out-of-gas; a low gas cap causes the error here. Keep enough limit for the call.",
          "<b>L2s have the same idea with lower numbers.</b> Arbitrum, Optimism and Base use an L2 base fee plus an L1 data fee, so the same error can appear with much smaller values."
        ]
      }
    ],
    faq: [
      { q: "What does “max fee per gas less than block base fee” mean?", a: "Your transaction's maxFeePerGas is lower than the current block's base fee, which every transaction must cover. The node rejects it; raise maxFeePerGas above the current base fee plus a tip." },
      { q: "How do I set maxFeePerGas for EIP-1559?", a: "Read the latest block's base fee and a recent priority fee, then set maxFeePerGas above base fee + priority — many wallets use about 2× base fee + priority for a few blocks of headroom. Leave the priority tip separate." },
      { q: "Why did the error appear after my transaction was pending?", a: "The base fee rose above your cap while the transaction waited. Speed it up with a replacement at the same nonce with a higher maxFeePerGas, or cancel it." },
      { q: "Does raising the priority fee fix a max fee that is too low?", a: "No. The effective fee is min(maxFeePerGas, baseFee + maxPriorityFeePerGas). If maxFeePerGas is below the base fee, the transaction cannot pay the mandatory minimum no matter how large the priority tip is." },
      { q: "What is “replacement transaction underpriced”?", a: "You sent another transaction with the same nonce (a speed-up or cancel) but its fees were not higher than the original by enough to meet the node's replacement rule. Increase both fees — typically 10% or more above the pending transaction." }
    ],
    links: [
      { h: "/qa/crypto-metamask-gas-estimation-failed.html", t: "MetaMask gas estimation failed", d: "Why a dApp's transaction cannot be estimated and how to read the revert behind it." },
      { h: "/qa/crypto-metamask-pending-transaction-cancel-nonce.html", t: "Cancel or speed up a pending transaction", d: "Replacing a stuck transaction at the same nonce with higher fees." },
      { h: "/qa/crypto-ethereum-transaction-out-of-gas.html", t: "Ethereum transaction out of gas", d: "The other gas failure: a gas limit too low for the call, distinct from a fee cap below the base fee." },
      { h: "/dev/priority-fee.html", t: "Priority fee & compute unit calculator", d: "The Solana fee formula for comparison: compute limit times price, in SOL." }
    ]
  },

  /* ------------------------------------------------------------------ 40 */
  {
    slug: "crypto-eip-712-typed-data-domain-mismatch",
    group: "crypto",
    date: "2026-12-20",
    tag: "EIP-712 · signatures",
    question: "What does an EIP-712 typed data domain mismatch mean when a signature is rejected?",
    shortQ: "An EIP-712 signature is bound to a domain — name, version, chainId and verifyingContract — and a contract rejects it if its own domain separator differs from the one the wallet signed",
    title: "EIP-712 Typed Data Domain Mismatch: Cause and Fix | AutoCat",
    desc: "EIP-712 signatures include a domain separator of name, version, chainId, verifyingContract and salt. Any difference from the contract's separator makes permit or order signatures invalid.",
    keywords: "eip-712 domain mismatch, eip712 domain separator, signTypedData_v4 invalid signature, permit signature invalid domain, metamask typed data chainId, verifyingContract mismatch, eip-712 signature rejected, domain separator chain id",
    lede: "EIP-712 lets a wallet show a structured message — a permit, an order, a vote — and sign a hash of it. The hash includes a domain separator: the application's name, version, the chain ID and the verifying contract address. A smart contract checks the signature against its own domain separator. If the dApp's typed data used a different chain, contract address or version from the one the contract computes, the recovered signer will not match and the signature is rejected or the recovered address is wrong.",
    short: [
      { b: "The domain is part of the signature.", t: "EIP-712 hashes <code>keccak256(domainTypehash, name, version, chainId, verifyingContract, salt)</code> into the digest; the signature covers it." },
      { b: "One field off invalidates it.", t: "A wallet on the wrong network signs with a different chainId, or a dApp signs for a different verifyingContract than the one calling <code>permit</code>, and the contract recovers a different address." },
      { b: "Compare the contract's separator.", t: "Call <code>DOMAIN_SEPARATOR()</code> (or read the contract's constants) and compare with what the dApp passes to <code>eth_signTypedData_v4</code>." }
    ],
    blocks: [
      {
        h: "The domain fields",
        p: [
          "EIP-712 defines a <code>EIP712Domain</code> struct with up to five fields: <code>name</code>, <code>version</code>, <code>chainId</code>, <code>verifyingContract</code> and <code>salt</code>. A token's permit typically uses name (the token name), version (commonly “1”), chainId and the token contract address. A DEX order may use the exchange contract as verifyingContract. The contract computes the same struct from its own storage or constants and hashes it into every digest it verifies.",
          "When a dApp sends <code>eth_signTypedData_v4</code> with domain fields that do not match the contract, the wallet signs a perfectly valid signature over the wrong domain. On chain, <code>ecrecover</code> returns an address that is not the owner, so the contract rejects with an invalid-signature or permit error — not because the owner's key is wrong but because the hash differed."
        ],
        code: {
          lines: [
            "// what a token's permit verifies (EIP-2612 shape)",
            "const domain = {",
            "  name: \"USD Coin\",",
            "  version: \"2\",              // check the token's actual version()",
            "  chainId: 1,                 // 1 mainnet, 8453 Base, 42161 Arbitrum ...",
            "  verifyingContract: \"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48\",",
            "};",
            "const types = { Permit: [",
            "  { name: \"owner\", type: \"address\" },",
            "  { name: \"spender\", type: \"address\" },",
            "  { name: \"value\", type: \"uint256\" },",
            "  { name: \"nonce\", type: \"uint256\" },",
            "  { name: \"deadline\", type: \"uint256\" },",
            "] };",
            "// the wallet signs over: keccak256(0x1901 ‖ domainSeparator ‖ structHash)"
          ]
        }
      },
      {
        h: "Why a domain mismatch happens",
        table: {
          head: ["Mismatch", "Typical cause", "How to spot it"],
          rows: [
            ["chainId", "Wallet is on Ethereum mainnet while the dApp targets Base; or vice versa", "The wallet prompt shows the domain chain; compare with the network you are on"],
            ["verifyingContract", "dApp signed for a router but the spender is a different contract, or an upgrade changed the address", "Read the spender in the permit and the contract address you are calling"],
            ["name / version", "Token's on-chain name or version string changed; cached dApp constants", "Call the contract's name() and version() or read its DOMAIN_SEPARATOR()"],
            ["salt", "A contract using a salt for a multi-instance domain", "Read the contract's domain definition; the dApp must pass the same salt"],
            ["Stale cached page", "The dApp's frontend was built for an older deployment", "Reload the dApp or check its deployment address against the official docs"],
            ["Hardware wallet typed-data display", "The device has an older EIP-712 parser for nested structs", "Update firmware; some hardware wallets reject arrays/nested structs the dApp signs"]
          ]
        }
      },
      {
        h: "Debugging a rejected permit or order",
        p: [
          "The fastest check is on chain: call the contract's <code>DOMAIN_SEPARATOR()</code> if it exposes one (EIP-2612 tokens do), or compute the separator from its name, version, chain ID and address. Compare the 32-byte hash with the one the dApp's typed data produces. If they differ, read which field differs: chainId is the most common, then version (a token that reports version “1” while the dApp uses “2”), then the contract address.",
          "If the domain matches, look at the struct itself: the nonce (permits use the owner's current <code>nonces(owner)</code>), the deadline (an expired deadline gives a different error but often the same front-end message) and the amount. A signature collected on chain A cannot be replayed on chain B precisely because the chain ID is in the domain — which is the protection EIP-712 gives, and also why a network switch requires a fresh signature."
        ],
        ul: [
          "<b>Sign on the right network.</b> Switch the wallet to the chain the dApp targets before opening the signing prompt.",
          "<b>Check the deadline.</b> An expired permit is rejected separately from a domain mismatch; both can look like “invalid signature” in a UI.",
          "<b>Use eth_signTypedData_v4.</b> Older v1/v3 formats or a raw personal_sign of JSON are not EIP-712 and will not verify as a permit.",
          "<b>Re-sign after a contract upgrade.</b> A new deployment has a new verifyingContract; signatures over the old one are dead."
        ]
      }
    ],
    faq: [
      { q: "What is an EIP-712 domain separator?", a: "It is the hash of the domain fields — name, version, chainId, verifyingContract and optional salt — that is combined with the message hash to make the signed digest. A contract computes the same separator and recovers the signer from it." },
      { q: "Why is my permit signature invalid?", a: "Most often the signed domain does not match the token contract: wrong chainId, wrong version string or a different verifyingContract. A wrong nonce or an expired deadline also invalidates a permit." },
      { q: "Does changing networks invalidate an EIP-712 signature?", a: "Yes. The chainId is part of the domain, so a signature made on one chain does not verify on another. Sign again after switching to the correct network." },
      { q: "How do I check the domain a contract expects?", a: "Call DOMAIN_SEPARATOR() on the contract if it exposes one (EIP-2612 tokens do), or call name(), version() and read the contract address and chain ID. Compare the resulting hash with the typed data the dApp passes." },
      { q: "Why does my hardware wallet reject a typed data signature?", a: "Some older hardware firmware cannot parse arrays or nested structs in EIP-712 typed data, so it refuses to sign what it cannot show. Update the firmware or sign on a device that supports the struct." }
    ],
    links: [
      { h: "/qa/crypto-uniswap-permit2-signature-error.html", t: "Uniswap Permit2 signature error", d: "The Permit2 flow's expiry, nonce and signature checks and why one of them fails." },
      { h: "/glossary/token-approval.html", t: "Token approval, defined", d: "Allowances and permits: how a signature lets a contract move tokens, and how it differs from an approve transaction." },
      { h: "/qa/crypto-metamask-unrecognized-chain-id.html", t: "MetaMask unrecognized chain ID", d: "Why a wallet on the wrong network also breaks signatures that include the chain ID." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What a wallet shows when it cannot decode the data it is asked to sign." }
    ]
  },

  /* ------------------------------------------------------------------ 41 */
  {
    slug: "crypto-eth-validator-exit-queue-days",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · staking",
    question: "How long is the Ethereum validator exit queue, and where does my ETH go after exiting?",
    shortQ: "Ethereum limits how many validators can exit per epoch; after your exit epoch a fixed withdrawability delay passes and a sweep sends the 32 ETH to your withdrawal address",
    title: "Ethereum Validator Exit Queue: How Long and Where ETH Goes | AutoCat",
    desc: "Ethereum's exit queue is capped by the churn limit. After the exit epoch the validator waits the withdrawability delay and the sweep, then the 32 ETH goes to its withdrawal address.",
    keywords: "ethereum validator exit queue, eth exit queue time, validator exit churn limit, ethereum withdrawal delay, validator withdrawable epoch, 32 eth exit, eth staking unstake time, ethereum validator sweep",
    lede: "Exiting an Ethereum validator is a two-part wait. First the validator has to reach its exit epoch: the chain limits how many validators can leave per epoch, so when many operators exit at once the queue grows. After the exit epoch the protocol still waits a fixed number of epochs before the stake is withdrawable, and then the automatic sweep pays it out. The ETH is never lost in the queue — it is still staked and earning until the exit epoch passes.",
    short: [
      { b: "The exit queue is a churn limit.", t: "Only a limited number of validators can enter or leave per epoch (the churn limit), so the exit time depends on how many validators are ahead of you." },
      { b: "Withdrawability adds a fixed delay.", t: "After the exit epoch a validator becomes withdrawable at a fixed epoch offset (256 epochs, about 27 hours), then the sweep sends the balance." },
      { b: "The 32 ETH goes to a withdrawal address.", t: "With a 0x01 or 0x02 credential the full balance is sent to the withdrawal address set in the deposit/credentials; without one it cannot be withdrawn automatically." }
    ],
    blocks: [
      {
        h: "The path from exit request to ETH in your wallet",
        table: {
          head: ["Stage", "What happens", "Rough timing"],
          rows: [
            ["Exit request (voluntary exit or consolidation)", "Signed by the validator's withdrawal or signing key; enters the exit queue", "Immediate"],
            ["Waits for the exit epoch", "The chain processes exits at the churn limit each epoch", "Depends on the queue — hours to days or longer in a rush"],
            ["Exit epoch → withdrawable epoch", "Validator is no longer active; protocol waits 256 epochs before withdrawal", "About 27 hours (256 × 6.4 min)"],
            ["Withdrawal sweep", "The protocol sweeps validators and sends the balance to the withdrawal address", "Usually within hours to a day depending on the sweep position"],
            ["Done", "ETH arrives at the withdrawal address; the validator is gone", "—"]
          ]
        },
        note: "While in the exit queue the validator is still active and earning rewards (and can still be slashed until it exits), so the wait is not dead time for the staker. Epochs are 6.4 minutes, 32 slots each."
      },
      {
        h: "Why the queue can be long, and when",
        p: [
          "The churn limit is computed from the number of active validators: a small base number per epoch that grows with the validator set. When a few operators ask to exit, the wait is short — often a few hours. When a large event pushes many validators to exit at once (a staking service shutting down, a major restaking unwind, a regulatory shock), the queue becomes visible on the public exit-queue trackers and can stretch to days or weeks. There is no way to jump it by paying more: the limit is a protocol rule.",
          "The same churn limit applies to activations, which is why an entry queue also grows after a bull-market staking rush. Exits and activations share the churn budget, so a large entering queue can slow exits too. Trackers show the current exit waiting time from the actual chain state rather than a fixed estimate."
        ],
        code: {
          lines: [
            "// the delay between exit epoch and withdrawable epoch is the",
            "// protocol constant MIN_VALIDATOR_WITHDRAWABILITY_DELAY = 256 epochs",
            "// 256 * 6.4 minutes = 1638.4 minutes = ~27.3 hours",
            "const withdrawableDelayHours = 256 * 6.4 / 60;",
            "console.log(withdrawableDelayHours.toFixed(1), \"hours after the exit epoch\");",
            "",
            "// a validator with a 0x00 (BLS) credential cannot be withdrawn",
            "// automatically; it needs a one-time 0x00 -> 0x01 change message"
          ]
        }
      },
      {
        h: "Withdrawal credentials and the common mistakes",
        ul: [
          "<b>0x00 credential.</b> A validator deposited with the old BLS withdrawal credential cannot withdraw automatically; send a signed “change withdrawal credentials to 0x01” message with the withdrawal key (staking CLI does it).",
          "<b>Wrong withdrawal address.</b> The 0x01 address is fixed at deposit/change time; the sweep sends the ETH there, not to the address that signed the exit.",
          "<b>Liquid staking tokens.</b> If you hold stETH or rETH rather than a validator, you are not in the validator exit queue at all — the pool's own withdrawal rules apply.",
          "<b>Consolidation / switching to compounding (0x02).</b> A consolidation or a partial withdrawal has its own queue and rules; the 32 ETH exit is the full-exit path.",
          "<b>Exit still needs the right key.</b> A voluntary exit message is signed by the validator's signing key; the withdrawal address alone cannot force an exit while the validator is active."
        ]
      }
    ],
    faq: [
      { q: "How long does the Ethereum validator exit queue take?", a: "It depends on how many validators are exiting ahead of you and the churn limit, which scales with the active validator set. In quiet periods it is hours; during a mass exit it can be days or longer. The 256-epoch withdrawability delay (~27 hours) comes after the exit epoch." },
      { q: "Where does my 32 ETH go when a validator exits?", a: "To the validator's withdrawal address set in its withdrawal credentials (0x01 or 0x02). The protocol's withdrawal sweep sends the full balance there automatically after the withdrawable epoch." },
      { q: "Can I speed up the exit queue by paying a higher fee?", a: "No. The churn limit is a consensus rule, not a fee market. No tip or higher gas moves a validator ahead in the exit queue." },
      { q: "Does an exiting validator still earn rewards?", a: "Yes, until its exit epoch. It remains active and earns consensus rewards while waiting in the queue, and remains subject to slashing until it exits." },
      { q: "Why can't my validator withdraw automatically?", a: "It likely has a 0x00 BLS withdrawal credential from an old deposit. Change it to a 0x01 credential pointing at an Ethereum address you control, then the sweep can send the ETH." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How staked ETH is counted and why a queued exit is still staked value." },
      { h: "/qa/crypto-lido-steth-withdrawal-queue-time.html", t: "Lido stETH withdrawal queue time", d: "If you hold stETH instead of a validator: the pool's own queue and claim process." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "Why a liquid staking token can be sold instantly while the underlying validators wait in the queue." },
      { h: "/qa/crypto-eigenlayer-restaking-7-day-escrow.html", t: "EigenLayer 7-day withdrawal escrow", d: "The extra escrow a restaked validator waits through after leaving." }
    ]
  },

  /* ------------------------------------------------------------------ 42 */
  {
    slug: "crypto-lido-steth-withdrawal-queue-time",
    group: "crypto",
    date: "2026-12-20",
    tag: "Lido · stETH",
    question: "Why does a Lido stETH withdrawal take days, and how do I claim my ETH?",
    shortQ: "Lido's withdrawal is a queue: you request a withdrawal, the request is finalized when Lido oracles report the next time, and you then claim ETH against the withdrawal NFT",
    title: "Lido stETH Withdrawal Queue: Time and How to Claim | AutoCat",
    desc: "Lido stETH withdrawals go through a queue finalized by Lido's oracle reports. After finalization you claim ETH with the withdrawal NFT; the wait depends on demand and the exit queue.",
    keywords: "lido steth withdrawal time, lido withdrawal queue, steth unstake how long, lido withdrawal request claim, lido withdrawal nft, steth to eth delay, lido oracle report withdrawal, lido claim eth",
    lede: "Lido's stETH is a liquid staking token backed by a large set of Ethereum validators. Since the Shapella upgrade, holding stETH can be redeemed for ETH through Lido's own withdrawal queue rather than only through a DEX. You request a withdrawal, Lido puts the request in a queue, its oracle network finalizes a batch, and then you claim your ETH with the withdrawal NFT that represents your place in the queue.",
    short: [
      { b: "Request, finalize, claim.", t: "Step one creates a withdrawal request and an NFT; step two, Lido's oracle finalization, sets how much ETH the request is worth; step three is your claim." },
      { b: "The wait is the exit queue plus oracle rounds.", t: "Lido has to free ETH from its buffers or exit validators through Ethereum's own exit queue, and it finalizes requests in oracle report batches, so a request can take hours to days." },
      { b: "Selling stETH is instant.", t: "A DEX swap of stETH or wstETH for ETH is immediate at the market price; the withdrawal queue trades speed for getting exactly 1 ETH per stETH." }
    ],
    blocks: [
      {
        h: "The three steps of a Lido withdrawal",
        p: [
          "In the Lido app (or the WithdrawalQueue contract directly) you request a withdrawal of stETH or wstETH. The contract burns your stETH, assigns your request a position in the queue and mints a withdrawal NFT to your address. The request is not yet worth a fixed amount of ETH: the amount is set when a Lido oracle report finalizes the batch, using the protocol's stETH/ETH rate at that moment. Until then the request is pending and the NFT cannot be claimed.",
          "When an oracle report finalizes your batch, the NFT's claimable amount is set. If Lido has enough ETH in its withdrawal buffer, it pays immediately; if not, validators have to exit, which depends on Ethereum's exit queue. Claiming burns the NFT and sends the ETH to your address. You can claim in the Lido app or by calling <code>claimWithdrawal</code> on the WithdrawalQueue contract for the request id."
        ],
        table: {
          head: ["Step", "What you have", "What to do"],
          rows: [
            ["Request submitted", "A pending withdrawal NFT / request id", "Wait for an oracle report to finalize the batch"],
            ["Batch finalized", "NFT with a claimable ETH amount", "Claim from the Lido app or with claimWithdrawal(requestId)"],
            ["Claimed", "ETH in your wallet", "Nothing; the NFT is burned"],
            ["Want out sooner", "stETH/wstETH before requesting", "Sell on a DEX for ETH, accepting the market rate and fees"]
          ]
        }
      },
      {
        h: "What decides the wait",
        p: [
          "Lido finalizes withdrawal requests in batches around its oracle reporting rounds. Requests created before a report that finalizes them move first; a request made just after a report waits for the next. Finalization itself depends on the protocol being able to pay: the withdrawal buffer, stETH held by the protocol, and validator exits when the buffer is short. During a large queue, the exit churn from Ethereum's consensus layer adds the same multi-day wait described in the validator exit answer.",
          "The final claimable amount is not necessarily exactly the stETH you requested: the request's share is valued at the exchange rate when the batch is finalized, which normally differs only slightly from 1:1. Lido's app shows the request's status and the oracle round it is waiting on; trackers show the current queue length."
        ],
        code: {
          lines: [
            "// Lido WithdrawalQueue: request, check, claim (etherscan ABI)",
            "// requestWithdrawals(amounts, owner) -> requestIds",
            "// finalizeWithdrawalRequest is done by Lido oracles",
            "// claimWithdrawal(requestId) sends ETH to the NFT owner",
            "",
            "// a request's status can be read:",
            "// getWithdrawalStatus([requestId]) -> { amountOfStETH, amountOfETH, owner, timestamp, isFinalized, isClaimed }",
            "// claimable when isFinalized && !isClaimed"
          ]
        }
      },
      {
        h: "Selling vs withdrawing",
        ul: [
          "<b>DEX swap is instant but not 1:1.</b> stETH trades near ETH but can depeg in stress; the swap returns the market rate minus fees and slippage.",
          "<b>Withdrawal is at the protocol rate.</b> You give up speed and the queue wait, in exchange for the protocol's exchange rate at finalization and no market slippage.",
          "<b>wstETH is the wrapped form.</b> It does not rebase; when you request a withdrawal with wstETH, Lido unwraps the equivalent stETH.",
          "<b>Keep the NFT.</b> The withdrawal request is an NFT in the same wallet that requested it; transferring it transfers the right to claim.",
          "<b>Claim fees.</b> The claim transaction costs gas; keep a little ETH in the withdrawing address."
        ]
      }
    ],
    faq: [
      { q: "How long does a Lido stETH withdrawal take?", a: "The request is finalized by Lido's oracle reports and paid when Lido has ETH available from its buffer or from validator exits. In quiet periods it can finish within a day or two; in a large queue it follows Ethereum's exit churn and can take longer." },
      { q: "What is a Lido withdrawal NFT?", a: "When you request a withdrawal, Lido burns your stETH and mints a withdrawal NFT that records the request id and owner. After an oracle finalizes the batch, the NFT carries the claimable ETH amount and is burned when you claim." },
      { q: "How do I claim my ETH from a finalized Lido withdrawal?", a: "Open the Lido app's withdrawal page with the wallet holding the NFT, or call claimWithdrawal(requestId) on Lido's WithdrawalQueue contract. The ETH is sent to the NFT's owner and the NFT is burned." },
      { q: "Is it faster to sell stETH than to withdraw?", a: "Yes. A DEX swap is immediate, but it fills at the market price, which can be below the protocol rate, and pays fees and slippage. The withdrawal queue is slower but uses the protocol's exchange rate." },
      { q: "Why is my Lido withdrawal request still pending?", a: "The batch has not been finalized by an oracle report yet, or Lido is waiting for ETH from validator exits. The Lido withdrawal page shows the request status and the oracle round it is waiting on." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How staked ETH, stETH supply and the Lido buffer relate to the withdrawal queue." },
      { h: "/qa/crypto-eth-validator-exit-queue-days.html", t: "Ethereum validator exit queue", d: "The consensus-layer exit wait behind Lido's validator exits, and the 256-epoch delay." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "Where stETH can be swapped instantly while the withdrawal queue waits." },
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss, defined", d: "What a stETH/ETH pool LP carries if the peg moves before a withdrawal finalizes." }
    ]
  },

  /* ------------------------------------------------------------------ 43 */
  {
    slug: "crypto-eigenlayer-restaking-7-day-escrow",
    group: "crypto",
    date: "2026-12-20",
    tag: "EigenLayer · restaking",
    question: "Why is my restaked ETH locked in an EigenLayer 7-day withdrawal escrow?",
    shortQ: "EigenLayer holds withdrawn shares for a protocol-set withdrawal delay — 7 days on mainnet — so slashing and operator faults can still be resolved before the stake leaves",
    title: "EigenLayer 7-Day Withdrawal Delay and Escrow Explained | AutoCat",
    desc: "EigenLayer queues withdrawals and holds the shares through a withdrawal delay of about 7 days before they can be claimed. Slashing risk runs through the escrow period.",
    keywords: "eigenlayer withdrawal delay, eigenlayer 7 day escrow, eigenlayer unstake how long, eigenlayer completequeuedwithdrawal, eigenlayer withdrawal stuck, restaking withdrawal period, eigenlayer slash, eigenlayer queued withdrawal",
    lede: "EigenLayer restaking lets staked ETH or liquid staking tokens secure additional services (AVSs) under slashing rules. Because a fault might be discovered after a staker tries to leave, EigenLayer does not release the stake at once. A withdrawal is queued, the shares sit in escrow for a protocol-defined withdrawal delay — 7 days on mainnet at the time of writing — and only then can they be claimed.",
    short: [
      { b: "Withdrawals are queued, not instant.", t: "You call <code>queueWithdrawals</code>, which burns the restaked shares and creates a queued withdrawal with a release time and a delay." },
      { b: "The delay is about 7 days.", t: "EigenLayer's withdrawal delay on mainnet is set by protocol parameters (currently around 7 days); it gives AVSs a window to slash for faults before funds leave." },
      { b: "Claim after the delay.", t: "Once the delay passes, <code>completeQueuedWithdrawal</code> sends the underlying tokens or shares back to you; until then they are escrowed." }
    ],
    blocks: [
      {
        h: "The queue and claim flow",
        p: [
          "Restaking deposits are shares in a strategy (for example an LST strategy) allocated to one or more operators. To take stake out, the staker queues a withdrawal through the DelegationManager: the contract records the shares, the strategies, the staker and the release time (block time plus the withdrawal delay), and burns the active shares. The queued withdrawal can be completed by the staker once the delay passes; completing it returns the underlying tokens according to the current share value, less any slashing applied during the wait.",
          "There is also a “withdraw as shares” option: complete the queued withdrawal into strategy shares rather than the underlying token, which can be useful for reallocating without crossing the token interface. Either way, the escrow period is the same: the stake is not in your wallet, and it is not earning AVS rewards while queued."
        ],
        table: {
          head: ["Stage", "What holds your stake", "Can you cancel?"],
          rows: [
            ["Deposited / delegated", "The strategy contract, earning where the operator earns", "Undelegate or queue a withdrawal"],
            ["Queued withdrawal (escrow)", "The DelegationManager's queued withdrawal", "Some paths allow cancelling before the release time, which returns shares to the strategy (re-subject to allocation)"],
            ["Delay elapsed", "Claimable", "Complete the withdrawal to receive tokens or shares"],
            ["Completed", "Your wallet", "—"]
          ]
        }
      },
      {
        h: "Why the delay is a security feature",
        p: [
          "EigenLayer's guarantee to an AVS is that stake can be slashed if the operator misbehaves. If a staker could withdraw in the same block as a fault, an operator could steal and exit before the slash executes. The withdrawal delay forces the stake to remain slashable for a window after the exit request, long enough for the AVS's proofs and dispute process. That is why the delay is a protocol parameter that AVSs rely on, not a queue backlog like a validator exit.",
          "Slashing rules were introduced on mainnet by EigenLayer upgrades; before an AVS has slashing enabled, the delay is still enforced by the core protocol. If governance changes the delay, it can lengthen — a withdrawal queued under the old delay might be subject to the new minimum, so the release time in the queued withdrawal record is the authoritative value."
        ],
        code: {
          lines: [
            "// DelegationManager (EigenLayer core), simplified flow",
            "// 1. queueWithdrawals(queuedWithdrawalParams) -> withdrawal roots",
            "//    each param: { strategies: [...], shares: [...], withdrawer: you }",
            "// 2. read the queued withdrawal: startBlock, delay (blocks) -> releaseBlock",
            "// 3. after releaseBlock: completeQueuedWithdrawal(withdrawal, tokens, middlewareTimesIndex, receiveAsTokens)",
            "// releaseBlock = startBlock + delay (delay is in blocks, ~7 days on mainnet at 12 s)"
          ]
        }
      },
      {
        h: "Common reasons it feels stuck",
        ul: [
          "<b>You queued the withdrawal but did not complete it.</b> The delay ending does not send tokens; you must sign <code>completeQueuedWithdrawal</code> after the release block.",
          "<b>LST depeg or share value changed.</b> Completing returns the underlying per share, which can differ from the ETH number shown at deposit.",
          "<b>Strategy slashed during the wait.</b> Shares are reduced by the slashing before the claim; the withdrawal you get back is smaller than queued.",
          "<b>Different delegator / withdrawer.</b> The withdrawer set when queueing must be the one to complete; another wallet cannot claim it.",
          "<b>LST withdrawal queue behind it.</b> Completing returns stETH or another LST, not ETH; turning that into ETH goes through that token's own withdrawal queue (for example Lido's)."
        ]
      }
    ],
    faq: [
      { q: "How long does an EigenLayer withdrawal take?", a: "The queued withdrawal is escrowed for the protocol's withdrawal delay, about 7 days on mainnet, and then you must claim it with completeQueuedWithdrawal. It is not a backlog; it is a security window during which the stake stays slashable." },
      { q: "Why is EigenLayer's withdrawal delay 7 days?", a: "To give AVSs time to detect and prove an operator's fault and slash the stake before it leaves. Without the delay, a staker and operator could exit before a slash executes." },
      { q: "Does my EigenLayer withdrawal complete automatically after 7 days?", a: "No. After the delay ends the withdrawal becomes claimable, but you have to sign completeQueuedWithdrawal to receive the tokens or shares." },
      { q: "Can I cancel a queued EigenLayer withdrawal?", a: "Some queued withdrawals can be cancelled before the release time, returning the shares to the strategy. Check the DelegationManager's status for the withdrawal before assuming the option is available." },
      { q: "Why did I get less than I queued in EigenLayer?", a: "The withdrawal is denominated in strategy shares; slashing during the delay or a change in share value reduces what the shares redeem for. Also confirm the tokens you received are the underlying LST and not ETH." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How restaked value is counted across strategies and why escrowed stake is still TVL." },
      { h: "/qa/crypto-eth-validator-exit-queue-days.html", t: "Ethereum validator exit queue", d: "The consensus-layer exit and withdrawability wait that the underlying stake follows." },
      { h: "/qa/crypto-lido-steth-withdrawal-queue-time.html", t: "Lido stETH withdrawal queue", d: "If your restaked asset is stETH, the queue that turns it into ETH." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "Why a restaked position cannot be sold while queued, unlike a liquid token." }
    ]
  },

  /* ------------------------------------------------------------------ 44 */
  {
    slug: "crypto-pendle-pt-yt-maturity-redemption",
    group: "crypto",
    date: "2026-12-20",
    tag: "Pendle · yield",
    question: "What happens to Pendle PT and YT at maturity, and how do I redeem them?",
    shortQ: "At maturity a Pendle PT redeems for the underlying yield-bearing asset at the fixed rate and YT expires worthless; redeem in Pendle's app after the expiry date",
    title: "Pendle PT and YT at Maturity: Redemption Explained | AutoCat",
    desc: "Pendle splits yield into principal (PT) and yield (YT). At maturity PT redeems for the underlying at the locked rate, YT is worth zero, and you redeem through Pendle's app.",
    keywords: "pendle pt yt maturity, pendle redeem pt, pendle yt expires worthless, pendle redemption after maturity, pendle pt yt explained, pendle fixed yield, pendle maturity date, pendle redeem how",
    lede: "Pendle takes a yield-bearing asset and splits it into two tokens with separate prices: Principal Token (PT), which redeems for the underlying asset at a fixed rate at maturity, and Yield Token (YT), which captures all the yield the asset earns until maturity. They trade separately before maturity. On the maturity date the market stops, PT is redeemed for the underlying, and YT — which has no principal left — is worth nothing.",
    short: [
      { b: "PT pays the principal at maturity.", t: "One PT redeems for one unit of the underlying yield-bearing asset (for example 1 wstETH or 1 sUSDe) at expiry, whatever the market price did." },
      { b: "YT is the yield only.", t: "YT pays the yield accrued on the underlying until maturity; after maturity there is no more yield stream, so YT expires with no redemption value." },
      { b: "Redeem after the expiry date.", t: "In Pendle's app, after maturity you redeem PT (and any remaining SY) for the underlying; PT can still be redeemed later — there is no rush — but trading stops." }
    ],
    blocks: [
      {
        h: "How the split works",
        p: [
          "Pendle wraps a yield-bearing token into SY (Standardized Yield) and splits a unit of SY into a PT and a YT. PT trades at a discount to the underlying: buying PT at 0.95 means you get 1 unit at maturity, which is a fixed yield of about 5.3% if you hold to expiry. YT trades for the value of the future yield: if the asset's yield rises, YT becomes more valuable; if yield falls, less. Before maturity both tokens trade on Pendle's AMMs and can be bought or sold at market prices.",
          "At maturity the PT/YT market stops trading and the PT's redemption value is exactly the underlying it references. If the underlying is a liquid staking token, the PT redeems into that token (for example wstETH), not directly into ETH; turning it into ETH is a separate step (DEX swap or a withdrawal queue). For assets with a rebasing or exchange-rate mechanic, the PT redemption is in the underlying asset's units at its then-current rate."
        ],
        table: {
          head: ["Token", "Before maturity", "At / after maturity"],
          rows: [
            ["PT", "Trades at a discount; price moves toward the redemption value", "Redeems for the underlying at the fixed rate; can be redeemed later"],
            ["YT", "Trades for the expected future yield; prices move with yield expectations", "Expires with no redemption value; no need to do anything"],
            ["SY", "Wrapped yield-bearing asset; can be unwrapped", "Unwrap to the underlying any time"],
            ["LP (PT + SY)", "Provides liquidity, earns pool incentives", "Market closed; withdraw liquidity to get PT and SY back, then redeem PT"]
          ]
        }
      },
      {
        h: "Redeeming in the Pendle app",
        p: [
          "After the expiry timestamp the Pendle app shows the expired market and a redeem action: you choose PT (and any SY) and redeem to the underlying asset. The transaction burns the PT and transfers the underlying to your wallet. If you provided liquidity to the market, withdraw your LP position first — it returns PT and SY — and then redeem the PT part.",
          "There is no deadline that voids PT; it stays redeemable through Pendle's contracts after maturity. If a market shows that PT cannot be redeemed, check that you are on the right chain and using the current app; a token with the same name on another chain or an old PT from a different market is not redeemable in this one. Keep a little gas in the wallet for the redeem transaction."
        ],
        code: {
          lines: [
            "// rough fixed yield implied by a PT price before maturity",
            "// daysLeft = expiry - now (in years)",
            "const yearsLeft = 90 / 365;",
            "const ptPrice = 0.95;          // in units of the underlying",
            "const fixedApy = Math.pow(1 / ptPrice, 1 / yearsLeft) - 1;",
            "console.log((fixedApy * 100).toFixed(1) + \"% APY to maturity\");",
            "",
            "// at maturity: 1 PT -> 1 underlying (before any token-level fees)",
            "// YT balance after maturity has no redemption value"
          ]
        }
      },
      {
        h: "What holders often get wrong",
        ul: [
          "<b>YT bought before expiry is worthless after.</b> If you hold YT past maturity it simply expires; sell it before expiry if you do not want that.",
          "<b>PT redemption is in the underlying, not in ETH.</b> Redeeming a wstETH PT gives wstETH; swap or unstake separately.",
          "<b>PT price approaches 1 before expiry.</b> Its discount shrinks as time passes, so the fixed yield is earned by holding to maturity, not by trading in and out.",
          "<b>LP withdrawal comes first.</b> If you are an LP, withdraw the LP position to get PT and SY back, then redeem the PT.",
          "<b>Check the expiry date and time zone.</b> Maturity is a UTC timestamp; the app shows it in local time."
        ]
      }
    ],
    faq: [
      { q: "What happens to Pendle YT at maturity?", a: "YT represents only the yield stream until maturity. After maturity there is no more yield to claim, so YT expires with zero redemption value. Sell it before expiry if you do not plan to hold to zero." },
      { q: "How do I redeem Pendle PT after maturity?", a: "Open Pendle's app on the expired market and use the redeem action to burn PT for the underlying asset. If you held LP tokens, withdraw the liquidity first to receive PT and SY, then redeem." },
      { q: "Does Pendle PT expire if I don't redeem right away?", a: "No. PT stays redeemable through Pendle's contracts after maturity; there is no deadline that voids it. Trading in the market stops at expiry, but redemption remains open." },
      { q: "What is the difference between Pendle PT and YT?", a: "PT pays the principal — one PT redeems for the underlying at maturity. YT pays the yield the underlying earns until maturity. They trade separately before expiry and their prices move in opposite directions with yield expectations." },
      { q: "Is Pendle PT a guaranteed return?", a: "If you hold PT to maturity and the issuer of the underlying asset honours its redemption, the fixed rate is locked by the redemption mechanics. The risk is the underlying asset itself (depeg, issuer failure, smart-contract risk), not the PT price on the market." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How yield markets and their TVL are counted, and why PT's redemption is backed by the underlying." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "The Pendle AMM pool where PT and YT trade before maturity." },
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss, defined", d: "What an LP in a PT/SY pool carries as the PT price converges to its redemption value." },
      { h: "/qa/crypto-wrapped-eth-weth-unwrap-gas.html", t: "WETH vs ETH: unwrap", d: "Why redeeming for a wrapped asset like wstETH is one more step before plain ETH." }
    ]
  },

  /* ------------------------------------------------------------------ 45 */
  {
    slug: "crypto-hyperliquid-usdc-arbitrum-bridge",
    group: "crypto",
    date: "2026-12-20",
    tag: "Hyperliquid · bridge",
    question: "How do I bridge USDC from Arbitrum to Hyperliquid, and why is my deposit missing?",
    shortQ: "Hyperliquid's native bridge accepts USDC on Arbitrum One through its own bridge contract; USDC sent on another chain or by a plain transfer to a Hyperliquid address will not be credited",
    title: "Hyperliquid USDC Deposit from Arbitrum: Missing Funds | AutoCat",
    desc: "Hyperliquid deposits are USDC on Arbitrum sent through the Hyperliquid bridge contract. Sending on Ethereum, Base or by plain transfer leaves the deposit uncredited.",
    keywords: "hyperliquid deposit missing, hyperliquid usdc arbitrum bridge, hyperliquid bridge usdc, hyperliquid deposit not credited, hyperliquid usdc network, hyperliquid withdraw arbitrum, hyperliquid bridge contract, hyperliquid spot perp usdc",
    lede: "Hyperliquid is its own Layer 1 for perpetual and spot trading, and its trading collateral is USDC. To fund it you deposit USDC from Arbitrum One through Hyperliquid's bridge contract: the bridge locks the USDC on Arbitrum and credits the same amount to your Hyperliquid account. The bridge only supports that route — USDC sent on Ethereum mainnet, Base or by a direct transfer to a Hyperliquid-looking address does not arrive indoors.",
    short: [
      { b: "Arbitrum One USDC only.", t: "The native bridge takes USDC on Arbitrum (chain ID 42161) through the Hyperliquid bridge contract and credits your Hyperliquid account, usually within a few minutes." },
      { b: "Use the bridge, not a transfer.", t: "Sending USDC straight to an address without calling the bridge does not credit the trading account; the deposit must go through the bridge contract shown in the Hyperliquid app." },
      { b: "Check the address and network.", t: "The destination is your Hyperliquid wallet address (same as your Arbitrum address), the token is USDC on Arbitrum, and the amount must clear the bridge's minimum." }
    ],
    blocks: [
      {
        h: "The deposit route, step by step",
        p: [
          "Open the Hyperliquid app, go to the deposit screen and choose the Arbitrum route. It shows the bridge contract address and your Hyperliquid account address. You approve USDC if needed and send the amount to the bridge contract with the deposit function, or use the app's button which builds that transaction. The bridge receives the USDC on Arbitrum and credits your Hyperliquid account — the same account address you use for trading — after the Arbitrum transaction is confirmed and the bridge processes the deposit.",
          "A plain ERC-20 transfer of USDC to the bridge contract (or to an arbitrary address) without the deposit call is not a valid deposit. Some wallets let you send to a contract address directly; the bridge needs its own function call with the depositor and amount so it knows whose Hyperliquid account to credit. Using the app's deposit button or the official SDK avoids this."
        ],
        table: {
          head: ["What you did", "What happens", "How to recover"],
          rows: [
            ["Deposited via the app/bridge from Arbitrum", "Credited to your Hyperliquid perp account after confirmation", "Wait for the confirmation; check the deposit history"],
            ["Sent USDC on Ethereum or Base to the bridge address", "Not a valid deposit on the bridge's Arbitrum contract", "Contact Hyperliquid support with the tx hash; there is no automatic credit"],
            ["Plain transfer on Arbitrum without the deposit call", "USDC sits at the contract, not attributed to your account", "Open a support ticket with the transaction details"],
            ["Deposit below the minimum", "Bridge may not process a tiny deposit or it is uneconomical", "Deposit above the minimum shown in the app"],
            ["USDC vs USDC.e", "Bridged USDC (USDC.e) is a different token on Arbitrum", "Use native USDC on Arbitrum, the token the app names"],
            ["Withdrawal shows on Arbitrum but wallet is on another chain", "Withdrawal is an Arbitrum USDC transfer", "Switch the wallet to Arbitrum to see the USDC"]
          ]
        }
      },
      {
        h: "Reading the deposit on Arbitrum",
        p: [
          "Every deposit is an Arbitrum transaction calling the Hyperliquid bridge. On Arbiscan you can see the USDC transfer from your address to the bridge and the call data. The Hyperliquid app's deposit history matches that transaction to the credit in your account. If the Arbitrum transaction is confirmed but the credit is not showing, check whether the transaction really called the bridge's deposit function and whether the token is the native USDC address the app specifies.",
          "Withdrawals go the other way: you request a withdrawal in Hyperliquid, it sends USDC on Arbitrum to your address (subject to the withdrawal fee and a minimum), and the funds appear at your Arbitrum wallet. If you do not see a withdrawal, check the Arbitrum explorer for the outgoing transfer from the bridge to your address before contacting support."
        ],
        code: {
          lines: [
            "// Arbitrum USDC (native) is the token Hyperliquid uses;",
            "// its address is shown in the Hyperliquid deposit screen — copy it",
            "// from there rather than from a block explorer search result.",
            "",
            "// a real deposit is an Arbitrum transaction to the bridge",
            "// contract with a deposit call (depositor, amount, ...), not a",
            "// bare ERC-20 transfer. Use the app's deposit button or the SDK."
          ]
        }
      },
      {
        h: "Why USDC only and why Arbitrum",
        p: [
          "Hyperliquid settles trading collateral in USDC so that margin, funding and PnL are in one unit across perps and spot. The native bridge is deployed on Arbitrum One because it is where the ecosystem's USDC liquidity is and where withdrawals are fast and cheap; the Hyperliquid chain then holds a bridged representation of that USDC. You do not trade with ETH or SOL as collateral on Hyperliquid; you convert to USDC first.",
          "If you hold USDC on another chain (Ethereum mainnet, Base, Optimism), the path is to bridge it to Arbitrum USDC first with a standard bridge, then deposit from Arbitrum to Hyperliquid. A cross-chain bridge directly to Hyperliquid's bridge contract is not how it works — the deposit step is the Arbitrum transaction."
        ],
        ul: [
          "<b>Copy the bridge address from the app.</b> A search-result address can be a lookalike of a deployed bridge contract.",
          "<b>Approve once.</b> The first deposit needs an ERC-20 approval for USDC to the bridge contract; later deposits reuse it.",
          "<b>Keep some ETH on Arbitrum.</b> The deposit transaction pays Arbitrum gas in ETH.",
          "<b>Watch the minimum.</b> The app shows a minimum deposit and a withdrawal fee; amounts below the minimum may not be credited.",
          "<b>Withdraw back to Arbitrum.</b> The withdrawal comes back as USDC on Arbitrum; you then bridge it elsewhere if you need another chain."
        ]
      }
    ],
    faq: [
      { q: "Which network does Hyperliquid use for USDC deposits?", a: "Arbitrum One. You deposit USDC on Arbitrum through Hyperliquid's bridge contract, and it is credited to your Hyperliquid account. USDC on Ethereum, Base or another chain is not accepted directly by the bridge." },
      { q: "Why is my Hyperliquid USDC deposit not showing?", a: "Common causes: the USDC was sent on the wrong chain, it was a plain ERC-20 transfer without the bridge's deposit call, the token was USDC.e instead of native USDC, the amount was below the minimum, or the Arbitrum transaction is still pending." },
      { q: "How long does a Hyperliquid deposit take?", a: "Once the Arbitrum transaction is confirmed, the credit usually appears within a few minutes. Delays follow Arbitrum congestion; check the deposit history in the Hyperliquid app and the transaction on Arbiscan." },
      { q: "Can I deposit directly from Ethereum mainnet to Hyperliquid?", a: "The Hyperliquid bridge itself is on Arbitrum. Bridge your USDC from Ethereum to Arbitrum first with a standard bridge, then deposit from Arbitrum to Hyperliquid." },
      { q: "What is the Hyperliquid withdrawal fee?", a: "Hyperliquid charges a withdrawal fee in USDC (shown in the app when you withdraw) and sends the USDC on Arbitrum. The exact fee is displayed before you confirm; small withdrawals can be uneconomical." }
    ],
    links: [
      { h: "/qa/crypto-usdc-erc20-vs-native-bridge.html", t: "Native USDC against bridged USDC.e", d: "Why the token address matters on Arbitrum and how to tell native USDC from a bridged version." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a bridge contract locks a token on one chain and credits an account on the destination." },
      { h: "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html", t: "Arbitrum's 7-day challenge period", d: "The canonical Arbitrum exit to Ethereum that takes a week, unlike Hyperliquid's fast Arbitrum bridge." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "ETH on another network not showing", d: "The same per-network confusion: a balance exists on the chain the funds were sent to." }
    ]
  },

  /* ------------------------------------------------------------------ 46 */
  {
    slug: "crypto-ton-jetton-wallet-not-deployed",
    group: "crypto",
    date: "2026-12-20",
    tag: "TON · Jetton",
    question: "Why does my TON wallet say the Jetton wallet is not deployed, and can I still receive or send?",
    shortQ: "Every Jetton holder has their own Jetton wallet contract on TON; it is deployed by the first transfer to it, so a new holder may see “not deployed” until it is initialized",
    title: "TON Jetton Wallet Not Deployed: Receive and Send | AutoCat",
    desc: "TON Jettons use a per-owner Jetton wallet contract. It deploys on the first incoming transfer; until then it shows as not deployed. Sending needs TON for gas and storage.",
    keywords: "ton jetton wallet not deployed, ton wallet uninitialized, jetton wallet address ton, tonkeeper jetton not showing, ton jetton transfer not deployed, ton jetton gas ton, ton jettons explained",
    lede: "TON is an account-based chain with a different token model from Ethereum. A Jetton (TON's token standard) is owned by a Jetton wallet contract created for each holder's address. One Jetton master defines the token; each holder's balance lives in a separate small contract derived from the master and the holder's address. Until that contract is deployed, the holder has no Jetton wallet to hold a balance.",
    short: [
      { b: "Each holder has a Jetton wallet contract.", t: "The address is derived from the Jetton master and your TON address — not from the token name. The first incoming transfer deploys it and pays its small storage deposit." },
      { b: "“Not deployed” means no first transfer yet.", t: "A wallet or explorer shows the Jetton wallet as uninitialized until someone sends you the token; until then the displayed balance is zero." },
      { b: "Sending needs TON for gas.", t: "A Jetton transfer is a message to your Jetton wallet contract, paid in TON; the wallet also needs a tiny TON storage deposit, so keep a little TON in the same wallet." }
    ],
    blocks: [
      {
        h: "How a Jetton wallet comes to exist",
        p: [
          "TON's Jetton standard has two contracts: a Jetton master that stores total supply and metadata, and a Jetton wallet contract per owner. The wallet address is computed from the master's address and the owner's TON address; anyone can derive it. When someone sends you a Jetton for the first time, their transfer message reaches your address and the master's wallet code is deployed there with your balance. The sender pays the forward fee and the storage deposit for the new contract.",
          "In a TON wallet like Tonkeeper, an undeployed Jetton wallet shows up as the token with a zero balance or simply is not listed until the first transfer. Some explorers show the contract address with a “not deployed” status. That is normal for a holder who has never received the token, and it is not a missing token or a wallet bug."
        ],
        code: {
          lines: [
            "// derive a holder's Jetton wallet address (TEP-74 style) without a node",
            "// the master contract stores the wallet code and a data prefix;",
            "// the address is the hash of the wallet code + owner address",
            "// Tonkeeper / toncenter API: /jetton/wallets?owner=<ton-address>&jetton=<master>",
            "",
            "// first transfer to a holder: the sender's transaction deploys",
            "// the recipient's Jetton wallet and credits the balance;",
            "// the recipient needs a TON wallet address (not just an address book entry)"
          ]
        }
      },
      {
        h: "Receiving and sending",
        table: {
          head: ["Action", "What happens", "What you need"],
          rows: [
            ["First time receiving a Jetton", "The sender's transfer deploys your Jetton wallet and credits it", "Nothing from you; the sender pays the deployment fee"],
            ["Receiving more later", "The existing wallet contract is credited", "Nothing"],
            ["Sending a Jetton", "Your wallet sends a message to your Jetton wallet contract, which transfers to the recipient's", "A little TON for gas and storage in the same wallet"],
            ["Sending to a brand-new holder", "Your transfer deploys their Jetton wallet too", "A bit more TON attached for the forward fee"],
            ["Wallet shows token as not deployed", "No incoming transfer has reached that address", "Check the Jetton wallet address derived from the master and your address"]
          ]
        },
        note: "TON charges storage rent for contracts; a Jetton wallet with a tiny TON balance can be frozen and its data removed if left unpaid for long enough. Keep a few TON in the wallet that holds Jettons."
      },
      {
        h: "Why a transfer fails or the token seems missing",
        ul: [
          "<b>No TON for gas.</b> A Jetton transfer message is paid in TON; a wallet holding only Jettons cannot send them.",
          "<b>Wrong master address.</b> A token with the same name and ticker may be a different Jetton master; check the address against the project's official one.",
          "<b>Comment or memo on an exchange deposit.</b> Exchange deposits of TON Jettons need the memo/tag the exchange gives; a missing memo can delay or lose the credit.",
          "<b>Self-destruct / frozen wallet.</b> An empty Jetton wallet contract can be cleaned up by the network; the tokens remain in the master's accounting and reappear on the next transfer if they were not burned.",
          "<b>Explorer shows an empty address.</b> The TON address you are looking at may be the owner address, not the Jetton wallet address; derive the wallet address from the master."
        ]
      }
    ],
    faq: [
      { q: "What does “Jetton wallet not deployed” mean on TON?", a: "You have not received that Jetton yet. Each holder's Jetton balance lives in a dedicated Jetton wallet contract derived from the master and the owner's address; the first incoming transfer deploys it. Until then it appears uninitialized." },
      { q: "Can I receive a Jetton if my wallet is not deployed?", a: "Yes. The sender's first transfer to you deploys your Jetton wallet contract and credits the balance; you do not need to deploy anything yourself." },
      { q: "Why can't I send a TON Jetton?", a: "Most often the wallet does not have enough TON to pay the transfer message and storage. A Jetton transfer is a TON transaction; keep some TON in the same wallet." },
      { q: "Why does Tonkeeper not show my Jetton?", a: "If the Jetton has never been transferred to that address, there is no wallet contract to show. After the first transfer it appears; check the Jetton master address matches the official token." },
      { q: "Do TON Jetton transfers to an exchange need a memo?", a: "Yes. Exchanges credit a TON Jetton deposit by the memo/tag shown on the deposit screen; the comment carries the account identifier. A missing memo can leave the deposit uncredited or delayed." }
    ],
    links: [
      { h: "/qa/crypto-ton-tonkeeper-comment-missing.html", t: "TON deposit comment missing", d: "Why a TON or Jetton deposit without the memo is not credited, and how exchanges recover it." },
      { h: "/qa/crypto-tron-trc20-bandwidth-insufficient.html", t: "Tron TRC-20 bandwidth insufficient", d: "Another chain whose tokens need a separate resource (bandwidth/energy) to transfer." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a token that lives on one chain is represented and credited on another." },
      { h: "/qa/crypto-aptos-sequence-number-too-old.html", t: "Aptos sequence number too old", d: "Another account-based chain's transaction model, with its own nonce rule." }
    ]
  },

  /* ------------------------------------------------------------------ 47 */
  {
    slug: "crypto-btc-ordinals-brc20-dust-utxo",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin · Ordinals",
    question: "What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?",
    shortQ: "Bitcoin rejects outputs below the dust threshold, and an Ordinals inscription lives on one specific satoshi in a UTXO, so spending or splitting it carelessly can strand the inscription or fail the minimum-output rule",
    title: "Bitcoin Ordinals and BRC-20 Dust UTXO Errors | AutoCat",
    desc: "A dust UTXO is an output below Bitcoin's dust limit (about 546 sat for legacy, lower for SegWit/Taproot). Inscription-bearing UTXOs must be managed with Ordinals-aware wallets.",
    keywords: "bitcoin dust utxo, ordinals dust output, brc-20 transaction failed, bitcoin dust limit 546, ordinals inscription utxo, ordinals wallet send inscription, bitcoin transaction dust error, brc-20 transfer bitcoin",
    lede: "Bitcoin wallets refuse to create an output smaller than the dust limit — the amount below which the output costs more to spend than it is worth. Ordinals and BRC-20 add a second wrinkle: an inscription is attached to one specific satoshi sitting in one specific UTXO. A transaction that treats that UTXO like ordinary change can burn the inscription as a fee, send it to an exchange, or produce a dust output the network rejects.",
    short: [
      { b: "Dust is below the spend cost.", t: "The node's dust threshold depends on the output's script type (commonly 546 satoshi for P2PKH, lower for SegWit and Taproot); an output below it is rejected as dust." },
      { b: "An inscription rides one satoshi.", t: "Ordinal-aware wallets track which UTXO holds the inscription. Spending it as a normal input to pay fees or as change moves or destroys the inscription." },
      { b: "Use an Ordinals-aware wallet.", t: "Wallets that understand inscriptions separate the inscribed UTXO from the fee/change UTXOs; a plain Bitcoin wallet does not and can burn the inscription." }
    ],
    blocks: [
      {
        h: "The dust limit by output type",
        table: {
          head: ["Output script", "Dust threshold (approx.)", "Why it differs"],
          rows: [
            ["P2PKH (legacy, 1…)", "546 satoshi", "The classic threshold encoded in Bitcoin Core"],
            ["P2SH (3…)", "540 satoshi", "Similar input/output sizes"],
            ["P2WPKH (bc1q…, SegWit v0)", "294 satoshi", "Smaller witness output, cheaper to spend"],
            ["P2WSH (bc1q… 32-byte program)", "330 satoshi", "Larger witness script"],
            ["P2TR (bc1p…, Taproot)", "330 satoshi", "Taproot output size"],
            ["Any output below its threshold", "Rejected by the node", "Invalid transaction: dust output"]
          ]
        },
        note: "The exact threshold is computed by the node from the output's script length at the current relay fee; the values above are the common defaults at 3 sat/vB dust relay fee."
      },
      {
        h: "How an Ordinals transaction differs from a normal send",
        p: [
          "Ordinals numbering assigns every satoshi a number, and an inscription is attached to one satoshi inside a UTXO. An Ordinals-aware wallet keeps the inscribed UTXO in a separate “inscriptions” bucket, builds transactions whose first output returns the inscription to your own address, and uses other UTXOs to pay fees and create change. A normal wallet sees only balances: it may pick the inscription UTXO as an input to pay a fee, which sends the inscription along with the fee or to the change address — burning it or losing track of it.",
          "BRC-20 tokens are managed by an indexer that reads Ordinals inscription content (mint/transfer JSON). A BRC-20 transfer involves creating an inscription and then doing a “transfer” inscription; the UTXO holding the inscribed satoshi has to stay intact until the transfer is indexed. Splitting balance into a tiny change output below dust causes the broadcast to fail before the indexer ever sees it."
        ],
        code: {
          lines: [
            "// ordinals-aware wallet flow (simplified):",
            "// 1. list UTXOs and flag those containing inscriptions (sat ranges)",
            "// 2. never use an inscribed UTXO as a fee input unless you mean to spend it",
            "// 3. first output: inscription back to your own ordinals address",
            "// 4. other outputs: payment recipient and change, each above the dust limit",
            "// 5. fee: from non-inscribed UTXOs only",
            "",
            "// check that output value >= dust for its script before broadcasting:",
            "// P2PKH 546, P2WPKH 294, P2TR 330 (approximate defaults)"
          ]
        }
      },
      {
        h: "Common failures and what they mean",
        ul: [
          "<b>“dust” / “min relay fee not met”.</b> An output is below the dust limit or the fee rate is below the relay minimum; raise the output above dust or the fee rate.",
          "<b>Inscription sent to an exchange.</b> Exchanges do not recover inscribed sats; the inscription is at their deposit address and they treat it as ordinary bitcoin.",
          "<b>Inscription burned as fee.</b> If the inscribed UTXO paid the fee, the satoshi goes to the miner's fee output; it is unrecoverable.",
          "<b>BRC-20 transfer not indexed.</b> The transfer inscription has to be revealed and the satoshi has to remain at the address; moving it before the indexer reads it makes the transfer invalid.",
          "<b>Wallet shows a single balance.</b> A normal wallet hides which UTXO is inscribed; use an Ordinals-aware wallet to see and move inscriptions safely."
        ],
        warn: "Never send an Ordinals inscription to an exchange deposit address or use a “consolidate UTXOs” tool on a wallet that holds inscriptions. Either can burn the inscription as a fee; there is no undo on Bitcoin."
      }
    ],
    faq: [
      { q: "What is the Bitcoin dust limit?", a: "The minimum value an output must carry to be relayed, computed from its script type and the relay fee: commonly 546 satoshi for P2PKH legacy, 294 for P2WPKH and 330 for P2TR. A smaller output is rejected as dust." },
      { q: "Why did my Ordinals transaction fail with a dust error?", a: "The transaction created an output below the dust threshold, often a tiny change output left after paying for an inscription or a fee. Raise the change above dust or use an Ordinals-aware wallet that builds the outputs properly." },
      { q: "Can I spend the UTXO that holds an inscription?", a: "Yes, but only deliberately. Moving an inscribed UTXO moves the inscription with it; using it as a fee input can burn the inscription. Ordinals-aware wallets keep inscribed UTXOs apart from normal funding UTXOs." },
      { q: "What happens if I send an inscription to an exchange?", a: "The exchange credits the bitcoin value to your account but does not recover or return the inscription; it is held at the deposit address as ordinary bitcoin. Treat inscriptions as unspendable for exchange deposits." },
      { q: "Why is my BRC-20 transfer not recognised?", a: "The BRC-20 indexer reads the transfer inscription and the satoshi's location. If the inscription was not revealed correctly, was moved, or was created by a wallet that does not follow the BRC-20 format, the indexer does not count the transfer." }
    ],
    links: [
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "What a low-fee unconfirmed transaction needs, from fee bumping to child-pays-for-parent." },
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Crypto sent to the wrong address", d: "Why Bitcoin and other on-chain transfers cannot be reversed, and the few routes that exist." },
      { h: "/qa/crypto-btc-rbf-replace-by-fee-stuck.html", t: "Bitcoin RBF replace-by-fee", d: "How to replace an unconfirmed transaction with one that pays a higher fee." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "A lookalike address in your history that can redirect a txid copy-paste." }
    ]
  },

  /* ------------------------------------------------------------------ 48 */
  {
    slug: "crypto-btc-rbf-replace-by-fee-stuck",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin · RBF",
    question: "How does Replace-by-Fee (RBF) unstick a Bitcoin transaction, and why is RBF not available?",
    shortQ: "RBF lets you replace an unconfirmed transaction with a higher-fee one using the same inputs, only if the original signals replaceability via its input sequence numbers",
    title: "Bitcoin RBF Replace-by-Fee: Unstick a Transaction | AutoCat",
    desc: "Bitcoin RBF replaces an unconfirmed tx with a higher-fee version sharing its inputs. The original must signal replaceability (nSequence below 0xfffffffe); otherwise use CPFP.",
    keywords: "bitcoin rbf, replace by fee bitcoin, bitcoin transaction stuck rbf, rbf not available, nsequence replaceable, bip 125 rbf, bitcoin cpfp vs rbf, bump fee bitcoin, bitcoin unconfirmed transaction",
    lede: "When a Bitcoin transaction sits unconfirmed because its fee rate is too low, there are two ways out: replace it with a higher-fee transaction (RBF) or add a child transaction that pays enough for both (CPFP). RBF only works if the original transaction opted in — its inputs' sequence numbers signal replaceability — and only if you still have the wallet that can spend the same inputs.",
    short: [
      { b: "RBF reuses the inputs.", t: "A replacement pays the same inputs to the same or updated outputs with a higher fee; nodes drop the old tx from their mempool and relay the new one." },
      { b: "The original has to signal RBF.", t: "BIP-125 opt-in is an input's <code>nSequence</code> below <code>0xfffffffe</code>; a transaction with all sequence numbers at the final value is not replaceable under the standard rule." },
      { b: "CPFP works without RBF.", t: "If RBF is unavailable, a child transaction spending the unconfirmed output at a high fee makes miners include the parent-plus-child package." }
    ],
    blocks: [
      {
        h: "What RBF availability depends on",
        table: {
          head: ["Condition", "Why it matters", "How to check"],
          rows: [
            ["Inputs signal replaceable (nSequence < 0xfffffffe)", "BIP-125 opt-in RBF", "Decode the tx: look at each input's sequence; 0xffffffff is final, not replaceable"],
            ["You control the wallet that signed it", "The replacement needs the same private keys", "Original wallet's “bump fee” / “increase fee” option"],
            ["Replacement pays a higher absolute fee", "Nodes require the new fee rate to beat the old and pay for its own bandwidth", "Wallet computes the minimum bump; you can raise it further"],
            ["Original not already confirmed", "Once mined it cannot be replaced", "Check a mempool explorer for the txid"],
            ["Full-RBF / node policy", "Some nodes accept replacements that do not opt in; not guaranteed", "Don't rely on it; opt-in is the standard path"]
          ]
        },
        note: "Sequence numbers are in the raw transaction; wallets that show a single “fee” field may mark the transaction as replaceable or not. A wallet that offers a “bump fee” button only does so when its own inputs were built RBF-signaling."
      },
      {
        h: "RBF and CPFP side by side",
        p: [
          "RBF replaces the stuck transaction: the old one disappears from mempools that see the replacement, and miners can only include the new one. It is clean when you want to correct the fee or even the recipient (a replacement can change outputs, which is why accepting a zero-conf payment has risk). CPFP leaves the old transaction in place and adds a child that spends an output of the stuck transaction with a very high fee. Miners see the package fee — parent plus child — and include both, so CPFP works even when the parent cannot be replaced, as long as the child itself can pay enough.",
          "CPFP is the usual route when the stuck transaction came from an exchange, a hardware wallet without RBF, or a service that built it with final sequence numbers. The catch is that you need an output you can spend: if the stuck transaction pays everything to a recipient and returns no change to you, there is nothing for you to spend in a child, and you have to wait or ask the recipient to do the CPFP."
        ],
        code: {
          lines: [
            "// decode a raw transaction to check RBF signaling (bitcoin-cli)",
            "// bitcoin-cli decoderawtransaction <hex>",
            "// look at vin[].sequence:",
            "//   0xfffffffe / 0xffffffff  -> not signaling opt-in RBF (final)",
            "//   lower (e.g. 0xfffffffd)  -> signaling replaceability",
            "",
            "// with the wallet: bump the fee, which builds a replacement",
            "// with the same inputs and a higher fee rate (new txid).",
            "// Minimum new fee rate: old fee rate + incremental relay fee (1 sat/vB)"
          ]
        }
      },
      {
        h: "Why “RBF not available” appears",
        ul: [
          "<b>No sequence signaling.</b> The wallet built the transaction with final sequence numbers; the standard RBF rule does not allow replacing it.",
          "<b>The transaction is already confirmed.</b> Check the txid on a block explorer; a confirmed transaction cannot be replaced.",
          "<b>Not your wallet.</b> A transaction sent from an exchange or another person's wallet can only be replaced by that wallet.",
          "<b>Lightning or batch withdrawals.</b> Exchanges batch many users into one transaction; it cannot be replaced by an individual user.",
          "<b>Hardware wallet firmware.</b> Some hardware wallets build non-RBF transactions or cannot sign a replacement; CPFP is the fallback."
        ]
      }
    ],
    faq: [
      { q: "What is Replace-by-Fee (RBF) in Bitcoin?", a: "A wallet feature that replaces an unconfirmed transaction with a new one that pays the same inputs at a higher fee. Nodes that accept the replacement drop the original; the new transaction gets a new txid." },
      { q: "Why is RBF not available for my transaction?", a: "The most common reason is the original transaction did not signal replaceability — its inputs' sequence numbers are final. It may also already be confirmed or have been built by a wallet or exchange you cannot sign for." },
      { q: "What is CPFP and when should I use it?", a: "Child-Pays-For-Parent: a new transaction that spends an unconfirmed output from your stuck transaction with a high fee. Miners include the parent-plus-child package, so it works even when the parent is not replaceable, provided you have an output to spend." },
      { q: "Does RBF change the recipient of a transaction?", a: "A replacement can change outputs, which is why zero-confirmation payments are risky for merchants. The replacement still spends the same inputs and pays a higher fee; the recipient you send it to is whatever the new transaction says." },
      { q: "How much higher must the replacement fee be?", a: "The replacement must pay a higher absolute fee and a fee rate above the original by at least the incremental relay fee (typically 1 sat/vB), plus the bandwidth cost of the new transaction's size. Wallets calculate the minimum and let you set a higher rate." }
    ],
    links: [
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "Why a transaction stays unconfirmed and the options: wait, RBF or CPFP." },
      { h: "/qa/crypto-metamask-pending-transaction-cancel-nonce.html", t: "Cancel or speed up a pending transaction", d: "The EVM equivalent: a replacement at the same nonce with higher fees." },
      { h: "/qa/crypto-btc-ordinals-brc20-dust-utxo.html", t: "Bitcoin Ordinals dust UTXOs", d: "Why an inscription UTXO must not be used as a fee input when you build a replacement." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The general idea of a fee or price moving against you before a transaction settles." }
    ]
  },

  /* ------------------------------------------------------------------ 49 */
  {
    slug: "crypto-wallet-drainer-setapprovalforall-nft",
    group: "crypto",
    date: "2026-12-20",
    tag: "Wallet · drainer",
    question: "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
    shortQ: "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint or airdrop and then moves all your NFTs",
    title: "setApprovalForAll NFT Drainer: Revoke and Check | AutoCat",
    desc: "setApprovalForAll(operator, true) lets one address move all your NFTs in a collection. Drainer sites abuse it; revoke by calling setApprovalForAll(operator, false).",
    keywords: "setapprovalforall drainer, nft approval drainer, revoke setapprovalforall, nft approval scam, metamask set approval for all, erc721 isApprovedForAll, revoke nft approval, fake mint drainer",
    lede: "The ERC-721 and ERC-1155 standards include a convenient flag: an owner can call <code>setApprovalForAll(operator, true)</code> once and let a marketplace or game transfer any of the owner's NFTs in that collection without a new approval per token. A drainer site abuses that convenience. A fake airdrop, mint or “claim” page asks you to approve an operator it controls, then calls <code>transferFrom</code> on every NFT you own in that collection.",
    short: [
      { b: "One approval covers the whole collection.", t: "<code>setApprovalForAll</code> is per collection and per operator: once true, that operator can move any token you own in that collection, including future ones." },
      { b: "The signature is a transaction.", t: "Approving is an on-chain transaction (gas paid), not a free signature; a site that says “no gas, just sign to verify” is asking for something else." },
      { b: "Revoke by setting false.", t: "Call <code>setApprovalForAll(operator, false)</code> from the same wallet, or use a revocation tool; then check <code>isApprovedForAll(owner, operator)</code>." }
    ],
    blocks: [
      {
        h: "How the drain works",
        p: [
          "The site presents a normal-looking mint or claim. The transaction it asks you to sign calls <code>setApprovalForAll</code> on an NFT collection — often a popular one you hold, not the fake project's own contract — with the operator address set to an address the attacker controls. Once that transaction confirms, a second transaction from the attacker calls the collection's <code>transferFrom</code> for each of your token ids, moving them to the attacker's address to sell. The approval remains until revoked, so any NFT you receive in that collection later is also at risk.",
          "The same trap exists in ERC-1155 with <code>setApprovalForAll</code> and in ERC-20 with <code>approve(spender, max)</code>. A drainer may chain several approvals in one transaction, or use <code>permit</code> signatures that cost no gas to the attacker. The tell is the decoded transaction: an approval call to a contract you did not choose, or an operator address you do not recognise."
        ],
        code: {
          lines: [
            "// check a known approval from the contract's public view function",
            "const approved = await nftContract.isApprovedForAll(owner, operator);",
            "",
            "// revoke: send a transaction from the owner wallet",
            "await nftContract.setApprovalForAll(operator, false);",
            "",
            "// on a collection where the drainer operator is unknown, enumerate",
            "// past ApprovalForAll events for your address to see every operator:",
            "// event ApprovalForAll(address indexed owner, address indexed operator, bool approved)",
            "// then revoke each operator with approved == true"
          ]
        }
      },
      {
        h: "Finding every approval you gave",
        table: {
          head: ["Standard", "Approval", "Where it is stored"],
          rows: [
            ["ERC-721 (NFTs)", "setApprovalForAll(operator, true)", "The NFT contract's operatorApprovals mapping"],
            ["ERC-721 per token", "approve(tokenId, to)", "The token's approved address; cleared on transfer"],
            ["ERC-1155 (editions)", "setApprovalForAll(operator, true)", "The ERC-1155 contract's operatorApprovals"],
            ["ERC-20 (tokens)", "approve(spender, amount)", "The token's allowance mapping"],
            ["Permit / Permit2", "Off-chain signature, settled on use", "The token's nonce and allowance once used"]
          ]
        },
        note: "Revocation tools read ApprovalForAll and Approval events for your address across chains. Listings on marketplaces often rely on approvals; revoking may cancel an active listing, which you can relist later."
      },
      {
        h: "What to do right after you approved a drainer",
        ul: [
          "<b>Revoke the operator first.</b> Call <code>setApprovalForAll(operator, false)</code> in the same wallet before anything else; every block counts if the drainer has not yet moved the NFTs.",
          "<b>Move the NFTs.</b> If the NFTs are still there and the drainer's transaction is pending, transfer them to a fresh wallet you control (a transfer clears per-token approval but not the operator for the collection — revoke too).",
          "<b>Do not pay a “recovery” fee.</b> A site that asks you to approve again to “restore” your NFTs is the drainer returning; revocation is free except gas.",
          "<b>Check other chains.</b> The same wallet address on another chain may have approvals from earlier sessions; check each chain you used.",
          "<b>Treat the wallet as exposed if you signed a permit.</b> A permit signature can be used later; move assets to a new wallet and stop using the old one for anything valuable."
        ],
        warn: "Revoking needs a transaction and gas from the wallet that owns the NFT. No legitimate tool can revoke an approval for you from your old address without your signature — anyone offering to “do it for you” with your seed phrase is stealing it."
      }
    ],
    faq: [
      { q: "What does setApprovalForAll do?", a: "It is an ERC-721/ERC-1155 function that lets one operator transfer any of your tokens in that collection until you set the approval back to false. Marketplaces and games use it so you do not approve each NFT separately." },
      { q: "Is setApprovalForAll always a scam?", a: "No. Marketplaces like OpenSea and Blur ask for it to list your NFTs. It is a scam when the operator is an address you do not know or the site is a fake mint or claim; read the operator address and the collection before signing." },
      { q: "How do I revoke an NFT approval?", a: "From the same wallet call setApprovalForAll(operator, false) on the NFT contract, or use a revocation tool that scans your ApprovalForAll events. Check with isApprovedForAll(owner, operator) afterwards that it returns false." },
      { q: "Can a drained NFT be recovered?", a: "Usually not. Once the attacker transfers the NFT to their wallet and sells it, it cannot be reversed. If the drainer's transaction is still pending, revoking the approval or moving the NFT to another wallet can stop it." },
      { q: "Why did a site ask me to approve with no gas?", a: "A gasless request is a signature, not an approval — for example a permit or an order to a marketplace. Drainers use off-chain permit signatures that can be submitted later. If you cannot read what the message authorises, do not sign." }
    ],
    links: [
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Revoke unlimited token approvals", d: "The ERC-20 side of the same problem: max approvals and how to check and revoke them." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "How a lookalike address tricks you into sending an asset to the attacker's wallet." },
      { h: "/glossary/token-approval.html", t: "Token approval, defined", d: "What an allowance lets a spender do, and the difference between a transaction and a signature." },
      { h: "/qa/crypto-fake-airdrop-nft-burn-scam.html", t: "Fake airdrop NFT burn scam", d: "The related scam that asks you to “burn” an NFT or approve a contract to claim a reward." }
    ]
  },

  /* ------------------------------------------------------------------ 50 */
  {
    slug: "crypto-exchange-api-key-ip-whitelist-error",
    group: "crypto",
    date: "2026-12-20",
    tag: "Exchange · API",
    question: "Why does my exchange API key fail with an IP whitelist or valid-permission error?",
    shortQ: "An exchange API key is checked against its IP whitelist, its permissions and its signature; a request from a new IP, a missing permission or a wrong timestamp returns an authorization error",
    title: "Exchange API Key IP Whitelist and Permission Errors | AutoCat",
    desc: "Exchange APIs reject requests from IPs not on the key's whitelist or with permissions the key lacks. Check the egress IP, the key's permissions, the passphrase and the timestamp.",
    keywords: "binance api key ip whitelist, exchange api invalid api key ip permissions, binance -2015, okx api key ip whitelist, bybit api key ip error, kucoin api signature invalid, api key permission denied, exchange api egress ip",
    lede: "Exchange APIs protect keys with several checks at once: the key must exist and be active, the request must come from an allowed IP, the key must have the permission the endpoint needs, the signature must be valid and the timestamp must be close to the server's clock. A failure in any one of them comes back as an authorization error, and the message usually names which check failed — though not always in the first line.",
    short: [
      { b: "IP whitelist.", t: "If the key has an IP whitelist, the request's source IP must be on it. A server with a changing outbound IP (cloud, home connection) breaks this as soon as the IP changes." },
      { b: "Permissions.", t: "Each key has permissions — read-only, spot trade, futures trade, withdraw — and each endpoint requires one; a read-only key cannot place an order." },
      { b: "Signature and timestamp.", t: "The request is signed with the API secret and carries a timestamp and a passphrase (for OKX and KuCoin); a wrong secret, missing passphrase or clock drift returns signature or expired-timestamp errors." }
    ],
    blocks: [
      {
        h: "Which check failed: common error codes",
        table: {
          head: ["Exchange", "Code / message", "Meaning"],
          rows: [
            ["Binance", "-2015 Invalid API-key, IP, or permissions for action", "IP not whitelisted, key disabled, or the endpoint needs a permission the key lacks"],
            ["Binance", "-1021 Timestamp outside recvWindow", "Server clock differs from your machine's clock by more than recvWindow"],
            ["Binance", "-2014 API-key format invalid", "Wrong key string or extra spaces/line break"],
            ["OKX", "50112 / API key invalid or IP not in whitelist", "IP mismatch or key not active"],
            ["OKX", "50113 Invalid Sign / 50102 Timestamp expired", "Signature wrong (include the passphrase) or timestamp outside the window"],
            ["Bybit", "10003 / 10004 API key invalid or permission denied", "Key has no permission for the endpoint or the IP is not allowed"],
            ["KuCoin", "400003 / 400004 Invalid KC-API-SIGN or passphrase", "Signature or API passphrase wrong; the clock skew check is also here"],
            ["Any", "IP not allowed / forbidden IP", "Source IP changed or the whitelist was left empty after an update"]
          ]
        }
      },
      {
        h: "Checking the egress IP and fixing the whitelist",
        p: [
          "The IP the exchange sees is your server's outbound IP, not your laptop's. Ask the machine (or the function/server) that makes the request what its public IP is — <code>curl -s https://ifconfig.me</code> from inside that environment — and add exactly that to the key's IP whitelist in the exchange's API management page. A cloud instance behind a NAT gateway uses the gateway's IP; a container platform may rotate it. For a server that needs a stable IP, use a static IP or a fixed NAT; for a home connection, set a static public IP or accept that a reconnect may change it.",
          "After editing the whitelist, give it a minute to propagate and re-test with a simple signed read endpoint (for example the account balance). If the error persists, compare the IP from the exchange's own API-key page or its request log, if offered, with what the server reports. A whitelist entry with a typo or an IPv6 format when the server is IPv4 (or the reverse) is a common miss."
        ],
        code: {
          lines: [
            "// find the egress IP from the machine that sends the request",
            "// curl -s https://ifconfig.me      (or https://api.ipify.org)",
            "",
            "// Binance signed request sketch (HMAC SHA256 over queryString + timestamp)",
            "const ts = Date.now();",
            "const qs = `timestamp=${ts}&recvWindow=5000`;",
            "const sig = crypto.createHmac(\"sha256\", apiSecret).update(qs).digest(\"hex\");",
            "// send: X-MBX-APIKEY: apiKey  +  query ?qs&signature=sig",
            "",
            "// OKX also needs the passphrase in the header:",
            "// OK-ACCESS-KEY, OK-ACCESS-SIGN, OK-ACCESS-TIMESTAMP, OK-ACCESS-PASSPHRASE"
          ]
        }
      },
      {
        h: "Permissions, passphrases and clocks",
        ul: [
          "<b>Least privilege.</b> Give the key only the permission the strategy needs; a read-only key for monitoring, trade permission without withdrawal. Many exchanges require a fresh key for withdrawal permission and an IP whitelist for it.",
          "<b>Withdrawal is special.</b> Withdrawal permission is often disabled by default and some exchanges require the key to be IP-whitelisted and the account to have 2FA; a withdrawal call failing on permission may be this.",
          "<b>Passphrase.</b> OKX and KuCoin keys come with an API passphrase set at creation; it is not the login password and cannot be recovered. If it is lost, delete the key and create a new one.",
          "<b>Timestamp.</b> Sync the server's clock (NTP) and keep the timestamp within the exchange's recvWindow; a container with a drifting clock fails on -1021 even with a perfect key.",
          "<b>Key state.</b> A key can be auto-disabled after a password change, an account security hold or suspicious API activity; re-enable or create a new one in API management."
        ],
        warn: "Never paste an API key or secret into a website or a chat to “test” it. A key with trade or withdrawal permission is as valuable as a password; store it in a secrets manager and whitelist only the server's IP."
      }
    ],
    faq: [
      { q: "Why does my exchange API key say IP not whitelisted?", a: "The request came from an IP that is not on the key's whitelist — for example a server whose outbound IP changed or a local machine on a different connection. Find the machine's egress IP, add it in the exchange's API management page and allow a minute for it to apply." },
      { q: "What does Binance -2015 mean?", a: "“Invalid API-key, IP, or permissions for action”: the key is disabled, the request IP is not whitelisted, or the endpoint requires a permission (for example spot trading or futures) that the key does not have." },
      { q: "Why is my API signature invalid on OKX or KuCoin?", a: "The signature is wrong, the API passphrase is missing or wrong, or the timestamp is outside the allowed window. Both exchanges require the passphrase in a header and a timestamp close to server time." },
      { q: "Can I add an IP whitelist to an existing key that has no whitelist?", a: "Most exchanges let you edit the key's IP list in API management; some require deleting and recreating the key, especially for withdrawal permission. Check the exchange's API page — the change may also require 2FA confirmation." },
      { q: "Why does my key stop working after I changed my password?", a: "Many exchanges disable or restrict API keys when the account password, 2FA or a security setting changes, as a precaution against account takeover. Re-enable the key or create a new one in API management." }
    ],
    links: [
      { h: "/qa/crypto-kucoin-trading-password-reset.html", t: "KuCoin trading password reset", d: "A security change that can also disable or restrict API keys and withdrawals." },
      { h: "/qa/crypto-bybit-2fa-lost-reset.html", t: "Bybit 2FA lost or reset", d: "Account security reset flow on another exchange, and its effect on keys and withdrawals." },
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance withdrawal network congestion", d: "A withdrawal-side API error that is about the network, not the key." },
      { h: "/qa/crypto-okx-unified-account-margin-ratio.html", t: "OKX unified account margin ratio", d: "The trading-side check an API order can fail on even with a valid key." }
    ]
  }
];
