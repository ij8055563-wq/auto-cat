#!/usr/bin/env node
/* =====================================================================
   Batch 16a (2026-12-20): the first twenty of fifty crypto, Solana,
   wallet, exchange, bridge and security error answers that take /qa/
   from two hundred to two hundred and fifty.

   These twenty stay on Solana and its tools: priority fees and compute
   units, Jito bundles, pump.fun and Raydium, Solflare, SPL token burn
   and close, wrapped SOL, Anchor discriminators, associated token
   accounts, lookup tables, versioned transactions, compressed NFTs,
   freeze authority warnings, lagging RPC nodes, the Memo program,
   stake pool withdrawals and Jupiter limit orders.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-priority-fee-too-low",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · fees",
    question: "Why is my Solana transaction not landing even with a priority fee?",
    shortQ: "A priority fee is a bid, not a guarantee, and it is priced per compute unit",
    title: "Solana Priority Fee Too Low: Why a Transaction Won't Land | AutoCat",
    desc: "A Solana priority fee is compute unit limit times compute unit price in micro-lamports. Set both from a simulation and recent fees instead of guessing.",
    keywords: "solana priority fee too low, solana transaction not landing, setcomputeunitprice, setcomputeunitlimit, micro lamports, solana fee too low, priority fee calculation, solana transaction dropped",
    lede: "On Solana the base fee is fixed at 5,000 lamports per signature. Everything that decides whether your transaction is scheduled soon is the priority fee — a per-compute-unit bid paid to the leader. When a swap or transfer sits unconfirmed with a perfectly valid blockhash, the bid or the compute limit attached to it is usually the reason.",
    short: [
      { b: "The fee is a product, not a number.", t: "Priority fee = compute unit limit × compute unit price, where the price is quoted in micro-lamports (1 micro-lamport = 0.000001 lamports) and the fee is charged on the limit, not on the compute actually used." },
      { b: "Request both budget instructions.", t: "A transaction without <code>ComputeBudgetProgram.setComputeUnitLimit</code> gets the 200,000-CU default; without <code>setComputeUnitPrice</code> its price is zero and it competes as a legacy transaction." },
      { b: "Measure before you bid.", t: "Simulate to read the compute units the transaction really consumes, add a margin, and read recent prioritization fees for the writable accounts involved instead of copying a number from a tweet." }
    ],
    blocks: [
      {
        h: "How the fee is actually calculated",
        p: [
          "Every transaction has a compute budget measured in compute units (CU). The runtime multiplies the transaction's CU limit by the price you set in micro-lamports per CU and divides by 1,000,000 to get lamports. The result is added to the 5,000-lamport base fee per signature. Because the multiplier is the limit, a transaction that requests 1,400,000 CU at the same price pays seven times what a 200,000-CU request pays, even if it uses only 80,000 CU.",
          "A useful sanity check is to multiply before you send: 200,000 CU × 50,000 micro-lamports = 10,000,000,000 micro-lamports ÷ 1,000,000 = 10,000 lamports on top of the 5,000-lamport base fee. A price of 0 means no priority fee at all, which still lands on an idle cluster and can sit for minutes on a busy one."
        ],
        table: {
          head: ["CU limit", "Price (micro-lamports/CU)", "Priority fee", "Total fee for 1 signer"],
          rows: [
            ["200,000", "0", "0 lamports", "5,000 lamports"],
            ["200,000", "10,000", "2,000 lamports", "7,000 lamports"],
            ["200,000", "50,000", "10,000 lamports", "15,000 lamports"],
            ["400,000", "50,000", "20,000 lamports", "25,000 lamports"]
          ]
        },
        note: "The numbers are arithmetic, not a recommended bid. What lands depends on the leader and the other transactions queued for the same slots."
      },
      {
        h: "Setting the two instructions in code",
        p: [
          "With <code>@solana/web3.js</code> the two budget instructions go at the front of the message. Simulate first with the planned instructions, read <code>unitsConsumed</code> from the simulation, then set a limit about ten to twenty percent higher so a small state change cannot push the transaction over its budget."
        ],
        code: {
          lines: [
            "import { ComputeBudgetProgram, TransactionMessage, VersionedTransaction } from \"@solana/web3.js\";",
            "",
            "// 1. simulate the bare instructions to measure compute",
            "const sim = await connection.simulateTransaction(tx);",
            "const units = sim.value.unitsConsumed ?? 200_000;",
            "const limit = Math.ceil(units * 1.15);",
            "",
            "// 2. ask the cluster what recent fees looked like for the writable accounts",
            "const fees = await connection.getRecentPrioritizationFees({ lockedWritableAccounts: [poolAddress] });",
            "const prices = fees.map(f => f.prioritizationFee).sort((a, b) => a - b);",
            "const typical = prices[Math.floor(prices.length * 0.75)] ?? 0;",
            "",
            "// 3. attach both instructions (price is micro-lamports per CU)",
            "const budget = [",
            "  ComputeBudgetProgram.setComputeUnitLimit({ units: limit }),",
            "  ComputeBudgetProgram.setComputeUnitPrice({ microLamports: Math.max(typical, 1_000) })",
            "];"
          ]
        }
      },
      {
        h: "Why a higher fee sometimes still does not land",
        ul: [
          "<b>The blockhash expired.</b> A blockhash is valid for about 150 blocks (roughly 60 to 90 seconds). Re-sign with a fresh blockhash before raising the fee, because an expired transaction is rejected however much it bids.",
          "<b>The bid is below the local market.</b> Prioritization fees are per leader and per account. A price that looks high on average can be far below what a hot mint's pool account is attracting in the next few slots.",
          "<b>The transaction is too large or fails simulation.</b> A transaction over 1,232 bytes, or one that would revert, is not helped by a fee. Run <code>simulateTransaction</code> and read the logs first.",
          "<b>The RPC is dropping it.</b> A public endpoint may rate-limit <code>sendTransaction</code>. Check the signature with <code>getSignatureStatuses</code> and submit through a stake-weighted or Jito route when needed."
        ],
        warn: "Do not blindly multiply the price by ten after one failed attempt. Every retry with the same blockhash can be deduplicated by signature; change the blockhash, or use a fresh transaction, and cap the per-transaction fee you are willing to pay."
      },
      {
        h: "Checking what happened to the signature",
        p: [
          "Before resubmitting, ask the cluster whether the signature is already known. <code>getSignatureStatuses([sig], { searchTransactionHistory: true })</code> returns <code>null</code> for a transaction the node has never seen and a status object with <code>confirmationStatus</code> for one that landed or is still processed. A status of <code>processed</code> that never moves to <code>confirmed</code> usually means the block was skipped or the transaction is in a fork that lost; re-sign with a fresh blockhash.",
          "You can also inspect what the fee was actually charged from a confirmed transaction's meta: <code>meta.fee</code> is the total fee in lamports and <code>meta.computeUnitsConsumed</code> is the compute used. Comparing those two against your requested limit explains why a transaction felt expensive without landing."
        ],
        code: {
          lines: [
            "const [status] = (await connection.getSignatureStatuses([sig], { searchTransactionHistory: true })).value;",
            "status?.confirmationStatus   // \"processed\" | \"confirmed\" | \"finalized\" | undefined",
            "status?.err                  // null when it succeeded",
            "",
            "const tx = await connection.getTransaction(sig, { maxSupportedTransactionVersion: 0 });",
            "tx?.meta?.fee                // total lamports charged",
            "tx?.meta?.computeUnitsConsumed"
          ]
        }
      }
    ],
    faq: [
      { q: "What is a normal priority fee on Solana?", a: "There is no fixed normal. Quiet periods accept a zero or very small price, while contested mints and launch windows can price ordinary swaps at tens of thousands of micro-lamports per compute unit. Read <code>getRecentPrioritizationFees</code> for the writable accounts in your transaction at the moment you send rather than reusing an old number." },
      { q: "Is a priority fee the same as a Jito tip?", a: "No. The priority fee goes through the normal scheduler and is paid to the leader from the fee payer's balance. A Jito tip is a separate transfer to a Jito tip account inside a bundle, paid only if the bundle lands. They can be used together, but one does not replace the other." },
      { q: "Why did my transaction pay a fee and still fail?", a: "Solana charges the base fee and the priority fee for a transaction that is included in a block even when the instructions revert. The fee is paid for the compute the transaction was allocated; a failed swap therefore still costs the base fee plus the priority fee for the limit you set." },
      { q: "Can I set a maximum fee so a retry cannot overpay?", a: "Yes. Compute the worst-case total (5,000 base + limit × price ÷ 1,000,000) in your code and refuse to sign above a cap, or use a service that accepts a max fee parameter. The runtime charges the limit you send, so the cap is enforced by what you put in the transaction." },
      { q: "Does raising the compute unit limit increase the fee?", a: "At a fixed price, yes: the fee is the limit times the price. Set the limit from simulation with a small margin instead of leaving the default 200,000 when the transaction needs more, and do not request a large limit 'just in case' on a cheap transaction." }
    ],
    links: [
      { h: "/dev/priority-fee.html", t: "Calculate a Solana priority fee", d: "Enter a compute unit limit and price to see the fee in lamports and SOL, and check the cap before you sign." },
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "How the priority fee formula works", d: "The multiplication, the default 200,000 CU limit and why the fee is charged on the limit rather than the units used." },
      { h: "/qa/solana-priority-fee-to-validator-simd-0096.html", t: "Who receives the priority fee after SIMD-0096", d: "What changed when the full priority fee started going to the validator, and what it means for transaction costs." },
      { h: "/guides/solana-jito-mev-protection-guide.html", t: "Jito bundles and MEV protection explained", d: "When a bundle and a tip do something a priority fee cannot, and how landing works inside a Jito block engine." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-compute-unit-limit-exceeded",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · compute budget",
    question: "What does “exceeded maximum computation units” mean on Solana?",
    shortQ: "The transaction or one instruction ran out of its compute budget",
    title: "Solana “Exceeded Maximum Computation Units” Fix | AutoCat",
    desc: "Solana gives a transaction 200,000 compute units unless you request more, up to 1.4 million. Here is how to read the simulation log and set the right limit.",
    keywords: "solana exceeded maximum computation units, compute budget exceeded, setcomputeunitlimit, 200000 compute units, 1400000 compute units, solana simulation failed, program failed to complete, unitsConsumed",
    lede: "Solana meters every instruction in compute units so a block can be scheduled deterministically. The number is not a timeout and not a fee by itself: it is a budget you declare before the transaction runs. When the declared budget is too small the transaction fails during simulation or execution with a message about compute units, even though the same instructions would succeed with a larger limit.",
    short: [
      { b: "Default is 200,000 CU per transaction.", t: "Without a budget instruction the runtime gives the whole transaction 200,000 compute units, no matter how many instructions it contains." },
      { b: "The ceiling is 1,400,000 CU.", t: "<code>ComputeBudgetProgram.setComputeUnitLimit</code> can request up to 1,400,000 CU, and the requested number is what the priority fee multiplies." },
      { b: "Simulate to read unitsConsumed.", t: "A simulation returns the compute the transaction actually used. Set the limit slightly above it rather than sending the maximum on every transaction." }
    ],
    blocks: [
      {
        h: "Reading the failure message",
        p: [
          "There are two similar-looking failures that mean different things. A log line such as <code>Program ... consumed 200000 of 200000 compute units</code> followed by <code>Program ... failed: exceeded maximum number of instructions</code> or <code>Program failed to complete</code> means the program ran out of budget. A message like <code>exceeded maximum number of instructions allowed</code> can also appear when a loop in the program exceeds the per-program instruction cap; requesting more compute units is the first thing to try, and a program that cannot finish inside 1,400,000 CU needs fewer accounts or different logic."
        ],
        code: {
          lines: [
            "// typical simulation log when the limit is too small",
            "Program ComputeBudget111111111111111111111111111111 invoke [1]",
            "Program ComputeBudget111111111111111111111111111111 success",
            "Program YourProgram1111111111111111111111111111111 invoke [1]",
            "Program YourProgram1111111111111111111111111111111 consumed 200000 of 200000 compute units",
            "Program YourProgram1111111111111111111111111111111 failed: out of compute units",
            "",
            "// the simulation response carries the number too",
            "sim.value.err          // { InstructionError: [2, \"ComputationalBudgetExceeded\"] }",
            "sim.value.unitsConsumed // 200000"
          ]
        }
      },
      {
        h: "How to raise the limit correctly",
        p: [
          "The budget instruction must be one of the first instructions in the message. Simulation with no budget instruction tells you how many units the work needs up to the 200,000 default; if it fails at 200,000, add a limit instruction of 400,000 or 600,000 and simulate again, then narrow the value to about ten to twenty percent above the reported <code>unitsConsumed</code>.",
          "Every signature adds roughly 6,000 CU of verification cost, and each instruction has a small fixed overhead. A transaction with several instructions should leave room for the signatures as well as the program logic."
        ],
        code: {
          lines: [
            "import { ComputeBudgetProgram } from \"@solana/web3.js\";",
            "",
            "const tx = new Transaction().add(",
            "  ComputeBudgetProgram.setComputeUnitLimit({ units: 300_000 }),",
            "  ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 5_000 }),",
            "  ...yourInstructions",
            ");",
            "",
            "const sim = await connection.simulateTransaction(tx);",
            "console.log(sim.value.unitsConsumed, sim.value.err);",
            "// re-build with Math.ceil(unitsConsumed * 1.15) once it succeeds"
          ]
        },
        note: "Requesting more compute does not by itself make a transaction expensive on an idle cluster, but with a priority fee it does: fee = limit × price. Use the smallest limit that reliably fits."
      },
      {
        h: "What eats compute inside a transaction",
        ul: [
          "<b>Account lookups and deserialization.</b> Each account passed to a program is loaded from the account store and checked; a transaction with 30 accounts spends a visible slice of budget before any logic runs.",
          "<b>Token and DEX instructions.</b> A swap through several pools crosses multiple programs and can easily consume 150,000 to 400,000 CU. Routing through an aggregator does not change the budget rules.",
          "<b>CPI depth and logging.</b> Cross-program invocations add overhead, and verbose log output costs compute as well. A program that logs per iteration can run out sooner.",
          "<b>Signature verification and transaction size.</b> More signers and a larger message cost compute even before the first instruction executes."
        ],
        warn: "If a transaction fails with 1,400,000 CU requested, do not keep raising the number. Split the work into two transactions, reduce the accounts, or check whether a program is looping on bad input."
      },
      {
        h: "When it is not a compute unit problem",
        p: [
          "A transaction can fail at simulation for a different reason with a confusing log: insufficient lamports for rent, a slippage error inside a swap, an account already initialized, or a signature verification failure. Read the innermost error line rather than the last line. The simulation's <code>err</code> field names the failing instruction index and the error code; the error catalog on this site maps the common codes such as 6001 (slippage) and 0x1 (insufficient funds).",
          "After the transaction is sent, a confirmed transaction that failed still paid its fee. <code>meta.computeUnitsConsumed</code> tells you how much of the limit was actually used and is the fastest way to compare the real cost against the limit you set."
        ]
      }
    ],
    faq: [
      { q: "What is the maximum compute unit limit on Solana?", a: "A transaction can request up to 1,400,000 compute units through <code>ComputeBudgetProgram.setComputeUnitLimit</code>. Without the instruction the transaction gets 200,000. The requested limit is also the number the priority fee is charged on." },
      { q: "Why does my transaction use exactly 200,000 compute units?", a: "Exactly 200,000 is the default limit, not a coincidence. The transaction hit the declared budget and was stopped there. Add the budget instruction, simulate to find the real need and request a little more." },
      { q: "Does a higher compute limit cost more SOL?", a: "Only if you also set a priority fee, because the fee is the limit multiplied by the price in micro-lamports. With no price instruction the base fee stays 5,000 lamports per signature regardless of the limit, though the transaction still has to fit in a block." },
      { q: "Why does the error say “exceeded maximum number of instructions” instead of compute units?", a: "Both are budget failures reported by the runtime. One names the instruction cap the program reached, the other the compute units consumed. In practice the fix is the same: request more compute (up to 1.4 million), reduce the work, or split the transaction." },
      { q: "Can simulation pass and the real transaction still run out of compute?", a: "Yes, because state can change between the simulation and execution. That is why the usual advice is to add ten to twenty percent margin to the simulated number instead of setting the limit to the exact value." }
    ],
    links: [
      { h: "/errors/compute-budget-exceeded.html", t: "Compute Budget Exceeded on Solana", d: "The error page with the limit hierarchy, the fee consequence and the exact instruction that raises the budget." },
      { h: "/dev/priority-fee.html", t: "Priority fee calculator", d: "Check the lamport cost of a compute unit limit before you raise it." },
      { h: "/qa/solana-computebudget-instruction-tags.html", t: "The four ComputeBudget instruction tags", d: "SetComputeUnitLimit, SetComputeUnitPrice, RequestHeapFrame and SetLoadedAccountsDataSizeLimit, and the bytes behind each." },
      { h: "/qa/solana-program-failed-to-complete-out-of-compute.html", t: "Program failed to complete: out of compute", d: "How to tell a budget failure from a program panic when the logs look alike." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-jito-tip-not-landed",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Jito",
    question: "Why didn't my Jito bundle land even though I paid a tip?",
    shortQ: "A Jito bundle lands whole in one slot or not at all, and the tip is paid only when it lands",
    title: "Jito Bundle Not Landing: Tip Size, Slot and Status Checks | AutoCat",
    desc: "Jito bundles are atomic groups of up to five transactions. A tip below the slot's market, an expired blockhash or a failed simulation keeps the whole bundle out.",
    keywords: "jito bundle not landing, jito tip too low, jito bundle status, sendbundle, jito tip account, jito bundle failed, solana mev bundle, jito getbundlestatuses",
    lede: "A Jito tip is not a fee paid to the cluster; it is a transfer inside one of your own transactions, sent to a Jito tip account, as part of a bundle that a block engine forwards to a validator. If the bundle is not included, no tip is paid — but the transaction also did not happen. Knowing which of the two states you are in starts with the bundle's status rather than with raising the tip.",
    short: [
      { b: "A bundle is all or nothing.", t: "A Jito bundle holds one to five transactions executed atomically and in order in the same slot; if one fails or the bundle is not selected, none of them lands." },
      { b: "The tip is a transfer, not a fee field.", t: "The tip is the last instruction of the last transaction, a SOL transfer to a Jito tip account; it is paid only when the bundle is included in a block." },
      { b: "Status first, then size.", t: "Query <code>getBundleStatuses</code> with the bundle id before changing anything; a bundle that never reached the block engine was rejected earlier than the tip." }
    ],
    blocks: [
      {
        h: "What the block engine does with a bundle",
        p: [
          "The Jito block engine accepts a bundle over its JSON-RPC endpoint (mainnet block engine URLs are published by Jito and change between regions). It simulates the transactions in order, checks they fit a block and forwards the bundle to the validator building the next slot. The validator picks the bundle with the highest tip, or none if a normal transaction pays more for the same block space. A rejection happens before inclusion: malformed bundle, more than five transactions, a transaction that fails simulation, or a tip that does not pay enough.",
          "Because the tip is a plain System Program transfer, the wallet must have enough SOL for the tip plus the base and priority fees. The tip account must be one of Jito's current eight tip accounts; sending SOL to an old or random address does not count as a tip."
        ],
        code: {
          lines: [
            "// build a one-transaction bundle whose last instruction is the tip",
            "import { SystemProgram, PublicKey, Transaction } from \"@solana/web3.js\";",
            "",
            "const TIP_ACCOUNTS = [",
            "  \"96gYZGLnJYVFmbjzopPSU6QiEV5fGqZNyN9nmNhvrZU5\",",
            "  \"HFqU5x63VTqvQss8hp11i4wVV8bD44PvwucfZ2bU7gRe\",",
            "  \"Cw8CFyM9FkoMi7K7Crf6HNQqf4uEMzpKw6QNghXLvLkY\"",
            "  // ... the full list is published by Jito and rotates",
            "];",
            "const tipAccount = new PublicKey(TIP_ACCOUNTS[Math.floor(Math.random() * TIP_ACCOUNTS.length)]);",
            "",
            "tx.add(SystemProgram.transfer({ fromPubkey: payer, toPubkey: tipAccount, lamports: tipLamports }));"
          ]
        }
      },
      {
        h: "Why a paid tip can still miss the slot",
        table: {
          head: ["Symptom", "What it usually means", "What to check"],
          rows: [
            ["Bundle never in a block", "Tip below the winning bid for that slot, or bundle arrived after leader selection", "Compare tip with recent landed tips; send earlier in the slot window"],
            ["Simulation failed on the engine", "An instruction reverts with current state, or blockhash is stale", "Run simulateTransaction locally with the same blockhash and read logs"],
            ["Bundle status found but not landed", "Validator was not the leader or the bundle was outbid", "Query getBundleStatuses and retry with a new bundle id"],
            ["\"Bundle cannot be forwarded\"", "Endpoint congestion or rate limiting", "Use another block engine URL and back off"],
            ["Landed but tip paid twice", "The bundle was sent twice with the same transactions", "Deduplicate by signature; a bundle id is not a signature"]
          ]
        },
        note: "Jito's minimum accepted tip is small (around 1,000 lamports), but the minimum that lands during a contested mint is set by other bundles in the same slot. Treat the minimum as a floor, not a bid."
      },
      {
        h: "Reading the bundle status",
        p: [
          "After sending, keep the bundle id returned by <code>sendBundle</code>. <code>getBundleStatuses</code> on the block engine reports whether the bundle has been stored, forwarded and included, and the latest slot. A bundle that does not appear may have been dropped, and re-sending the identical bundles does not create new signatures — build a fresh transaction with a fresh blockhash if you retry."
        ],
        code: {
          lines: [
            "// read the bundle status from the same block engine that accepted it",
            "const res = await fetch(JITO_BLOCK_ENGINE, {",
            "  method: \"POST\",",
            "  headers: { \"Content-Type\": \"application/json\" },",
            "  body: JSON.stringify({",
            "    jsonrpc: \"2.0\", id: 1, method: \"getBundleStatuses\", params: [[bundleId]]",
            "  })",
            "}).then(r => r.json());",
            "",
            "// value[0].confirmation_status  \"processed\" | \"confirmed\" | \"finalized\"",
            "// value[0].err                  null or the transaction error",
            "// value[0].transactions         the signatures that made up the bundle"
          ]
        }
      },
      {
        h: "Tips, priority fees and atomicity",
        ul: [
          "<b>A tip is not a priority fee.</b> The tip buys a place in a Jito bundle; a priority fee buys a place in the normal leader scheduler. Sending both is normal for a fast swap, but a zero priority fee inside a bundle is fine when the tip does the work.",
          "<b>Atomic means one failure sinks all.</b> A bundle of a swap and a back-run is useful only if every transaction succeeds in sequence. A slippage failure in the first transaction means the tip transaction never executes either.",
          "<b>Tip only on success is built in.</b> Because the tip is an instruction in the last transaction, it is charged only if the bundle is included. You cannot owe a tip for a bundle that never landed.",
          "<b>Do not send the tip alone.</b> A transfer to a tip account outside a bundle is just a transfer: it pays the validator nothing beyond the normal fee and is gone."
        ],
        warn: "Never paste a private key into a Jito dashboard or a third-party bundle builder. The block engine only needs signed transactions; it never needs your seed phrase."
      }
    ],
    faq: [
      { q: "How large should a Jito tip be?", a: "It depends on the slot and the accounts you are competing for. A common starting point for an ordinary swap is 1,000 to 10,000 lamports when the network is quiet, and far more during a launch. Read recent landed bundles or use a tip API rather than guessing, and remember the tip is only paid if the bundle lands." },
      { q: "Why did Jito say the bundle was not found?", a: "The block engine you queried does not know this bundle id. That can mean the send went to a different region, the bundle was dropped before forwarding, or the id was read from the wrong response. Query the same endpoint that accepted the bundle and keep the response id." },
      { q: "Does a Jito bundle need a priority fee?", a: "No. A bundle's place comes from the tip, and the transactions inside still pay the base fee. Many routers attach a small priority fee as well in case the bundle falls back to the normal scheduler, but the bundle route itself is driven by the tip." },
      { q: "Can a Jito bundle be included in part?", a: "No. A bundle is atomic: either every transaction in it executes in order in the same block or none does. That is why a bundle is used for a swap plus a follow-up action that must happen together." },
      { q: "Why is the tip transfer the last instruction?", a: "The block engine reads the tip from the last instruction of the last transaction to calculate the bundle's bid. A tip placed earlier, or sent as a separate transaction outside the bundle, is not counted and may simply be lost." }
    ],
    links: [
      { h: "/guides/solana-jito-mev-protection-guide.html", t: "Jito bundles and MEV protection", d: "How bundles, tips and the block engine fit together, and when a bundle gives you something a priority fee cannot." },
      { h: "/qa/solana-jito-tip-vs-priority-fee.html", t: "Jito tip against priority fee", d: "The two payment routes compared: who receives each, when each is charged and how they affect landing." },
      { h: "/errors/jito-bundle-not-landed.html", t: "Jito bundle not landed", d: "The error page for a bundle that was accepted but never included, with the usual causes in order." },
      { h: "/dev/priority-fee.html", t: "Priority fee calculator", d: "Work out the base and priority fee part of the bundle's cost before adding the tip." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "pumpfun-bonding-curve-migration-paused",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · pump.fun",
    question: "Why is a pump.fun token stuck on the bonding curve or its migration paused?",
    shortQ: "Migration is automatic; it can pause when the launchpad or its DEX is handling a backlog",
    title: "pump.fun Migration Paused or Stuck on the Bonding Curve | AutoCat",
    desc: "A pump.fun token leaves the bonding curve when its curve fills. If migration is paused or pending, the curve state, the launchpad status and the DEX pool tell you where it stands.",
    keywords: "pump.fun migration paused, pumpfun bonding curve stuck, pumpfun migration failed, pump.fun token not migrating, pumpfun complete bonding curve, pump swap migration, pumpfun graduated",
    lede: "On pump.fun a token starts on a bonding curve contract and graduates when the curve's reserve is filled. Graduation is not a button the creator presses: the launchpad's migration authority moves the remaining liquidity into a DEX pool. When a token sits at the top of its curve, or the migration button does nothing, the question is whether the curve is actually complete and which side of the migration is waiting.",
    short: [
      { b: "The curve has to be complete first.", t: "A token stays on the bonding curve until its curve account records the complete flag; a token whose reserve is not filled is simply still on the curve, not stuck." },
      { b: "Migration is run by the launchpad.", t: "The migration authority, not the holder, creates the pool and moves liquidity. If the launchpad pauses migrations or the DEX is congested, the token waits in a complete state." },
      { b: "Check state on-chain, not in chat.", t: "Read the bonding curve account, the token's largest accounts and the DEX pool address; a pool that exists and holds liquidity means migration already happened." }
    ],
    blocks: [
      {
        h: "What graduation actually changes",
        p: [
          "Before graduation a pump.fun token trades only against the bonding curve program. The curve holds the SOL reserve and the token reserve, and price follows a deterministic formula. When the reserve reaches the threshold, the curve account is marked complete and further buys on the curve are disabled. The migration authority then creates a liquidity pool on the launchpad's DEX (pump.fun moved new migrations to PumpSwap, its own AMM, rather than Raydium) and deposits the remaining SOL and tokens there, burning the LP tokens or locking them according to the launchpad's current policy.",
          "The timing is a transaction, not an instant. The migration is submitted as one or more Solana transactions by the launchpad's service. A queue, a paused migration flag, a failed transaction that needs a retry or a DEX program upgrade can all leave a graduated token with no pool for a while."
        ],
        code: {
          lines: [
            "// read the token's largest accounts to see where the supply sits",
            "const largest = await connection.getTokenLargestAccounts(mint);",
            "for (const a of largest.value.slice(0, 5)) {",
            "  console.log(a.address, a.uiAmountString, a.owner);",
            "}",
            "",
            "// the bonding curve PDA is derived from the mint and the pump.fun program",
            "// [\"bonding-curve\", mint.toBuffer()] under the program id published by pump.fun",
            "const [curve] = PublicKey.findProgramAddressSync(",
            "  [Buffer.from(\"bonding-curve\"), mint.toBuffer()],",
            "  PUMP_PROGRAM_ID",
            ");",
            "const info = await connection.getAccountInfo(curve);",
            "// parse the curve account with the program's IDL: complete flag, virtual reserves"
          ]
        }
      },
      {
        h: "Reasons a migration can be pending",
        table: {
          head: ["State", "What it looks like", "What to do"],
          rows: [
            ["Curve not complete", "Buys still fill on the curve; no pool exists", "This is normal. The token is still trading on the curve."],
            ["Complete, no pool", "Curve flag is set, curve buys rejected, DEX pool absent", "Wait for the migration transaction; check the launchpad's status page and the migration authority's recent transactions."],
            ["Migration paused", "Launchpad announces a pause or the migration instruction is guarded", "No holder action unlocks it; a creator cannot force a pause off."],
            ["Pool created, thin liquidity", "Pool exists but reserves are tiny or one-sided", "Check whether the LP is locked and whether the pool is the official one."],
            ["Migration failed and retried", "Failed migration transactions in the authority's history", "Wait for the retry; the curve state stays complete."]
          ]
        },
        note: "A creator cannot 'unpause' migration by calling a function, and no legitimate support channel will ask you to send SOL to release a token. Anyone offering that is running a scam."
      },
      {
        h: "How to verify where a token really is",
        ul: [
          "<b>Curve account.</b> Parse the bonding curve account from the pump.fun program: the fields include the virtual token and SOL reserves and a complete flag. A completed curve's reserves are frozen.",
          "<b>Token accounts.</b> <code>getTokenLargestAccounts</code> shows the curve's token account, the pool's vault and the fee accounts. When a pool exists, the pool vault normally holds the largest share of the supply.",
          "<b>DEX pool.</b> Search the mint on the launchpad's DEX or a DEX aggregator. If an official pool holds the token, the trade route has moved and the bonding curve is no longer the venue.",
          "<b>Holders.</b> A curve that still holds most of the supply is not graduated. A curve whose token account is nearly empty and a pool that holds the rest is graduated, whatever a social post says."
        ]
      },
      {
        h: "What a paused migration means for price and exits",
        p: [
          "While the curve is complete and the pool is not yet created, the token has no public order book on either venue. Holders may see a price on a chart that reads the curve's virtual reserve, but a sell instruction sent to the curve program will be rejected because the curve is closed. The only route is to wait for the pool and then trade there, with slippage and fees set for a low-liquidity pool.",
          "A common confusion is that a chart shows a large market cap and the wallet shows no sell route. That combination usually means the chart is still extrapolating from the curve while the actual sell venue has not opened. Check the pool address rather than the chart's label."
        ],
        warn: "Migration does not guarantee a buyer after graduation. A token can graduate into a pool with very little real demand and fall sharply on the first sells; the pause is a question about mechanics, not a safety signal."
      }
    ],
    faq: [
      { q: "Can I force a pump.fun token to migrate?", a: "No. The bonding curve program's migration instruction is signed by the launchpad's migration authority, not by holders. A holder can only wait for the authority to submit the migration transaction; sending SOL to anyone who promises to force it is a scam." },
      { q: "Why can't I sell a token that has completed its curve?", a: "Once the curve is complete the bonding curve program stops accepting trades, and until the pool exists there is nowhere to sell. After the pool is live, sell through the DEX or an aggregator with slippage that suits the pool's liquidity." },
      { q: "How long does pump.fun migration take?", a: "Normally seconds to a few minutes once the curve completes, because the launchpad's service submits the pool creation automatically. During congestion or a launchpad pause it can take longer, and the delay is visible as a complete curve with no pool." },
      { q: "Does a completed bonding curve mean the token is safe?", a: "No. Graduation only changes the venue. A token can have an active mint authority, concentrated holders, low liquidity or a freeze authority; check those properties separately before buying." },
      { q: "Where did pump.fun migrate tokens go, Raydium or PumpSwap?", a: "pump.fun initially migrated graduated tokens to Raydium and later launched PumpSwap, its own AMM, for new migrations. Which venue a particular token went to depends on when it graduated, so look for the pool on both rather than assuming." }
    ],
    links: [
      { h: "/glossary/raydium-migration.html", t: "What migration means for a launchpad token", d: "Bonding curve graduation, liquidity movement and the pool that opens afterwards." },
      { h: "/glossary/bonding-curve.html", t: "Bonding curve, defined", d: "The virtual reserve formula that sets a launchpad token's price before graduation." },
      { h: "/glossary/pumpfun-king-of-the-hill.html", t: "pump.fun king of the hill", d: "The curve milestone before graduation and what changes for a token that reaches it." },
      { h: "/scan/", t: "Scan the token's authorities and holders", d: "Read mint and freeze authority, holder concentration and liquidity without connecting a wallet." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "raydium-lp-remove-liquidity-failed",
    group: "solana",
    date: "2026-12-20",
    tag: "Raydium · liquidity",
    question: "Why does removing liquidity from a Raydium pool fail?",
    shortQ: "Most failures are the wrong LP amount, a price that moved, or a CLMM position that must be closed first",
    title: "Raydium Remove Liquidity Failed: Causes and Fixes | AutoCat",
    desc: "Raydium withdrawals fail on LP balance, slippage, minimum liquidity, or because a CLMM position needs collect and close. Here is how to read each case.",
    keywords: "raydium remove liquidity failed, raydium lp withdraw error, raydium slippage exceeded, raydium clmm close position, raydium insufficient liquidity, raydium burn lp tokens, raydium withdraw liquidity",
    lede: "On Raydium, liquidity is represented by LP tokens for constant-product pools and by a position NFT for concentrated-liquidity pools. Removing liquidity burns the pool tokens or closes the position and returns the two assets at the pool's current ratio. A failure is usually one of four things: the number is not a balance you hold, the minimum out is above what the pool can give, the pool is below its minimum liquidity, or you are using the constant-product withdrawal flow on a CLMM position.",
    short: [
      { b: "You must hold the LP tokens or the position.", t: "A constant-product withdrawal burns LP tokens from your wallet; a CLMM withdrawal acts on a position NFT and requires the position to be owned by the signer." },
      { b: "\"Slippage\" is the minimum out.", t: "The withdrawal takes a minimum token and minimum SOL out. If the pool ratio moved after you loaded the page, the instruction fails rather than giving you less than the minimum." },
      { b: "Close the position to get everything.", t: "In a CLMM, decreasing liquidity leaves fees and any residual tokens in the position; closing it returns the rent and the remainder." }
    ],
    blocks: [
      {
        h: "Constant-product pools (AMM v4)",
        p: [
          "A v4 pool holds two vaults and tracks LP mint supply. Removing liquidity calls the AMM program's <code>remove_liquidity</code> (or a variant with one side as SOL). The instruction needs the LP amount in base units, a minimum amount of each asset, and the pool, LP mint and vault accounts. The most common rejection is not a program bug: it is asking to burn more LP tokens than the wallet holds, often because the wallet display rounds up or the LP tokens sit in another account or were staked elsewhere.",
          "The second common failure is the minimum-out check. The minimums are computed from the pool's reserves at the moment the transaction executes, so a large pending swap in the same pool can make the ratio miss your minimum. Retrying with a fresh quote or a slightly wider minimum resolves it; a single-sided withdrawal against an imbalanced pool needs a wider tolerance still."
        ],
        code: {
          lines: [
            "// check what LP you actually hold before building the withdrawal",
            "const lpBalance = await connection.getTokenAccountBalance(lpTokenAccount);",
            "console.log(lpBalance.value.amount, lpBalance.value.decimals);",
            "",
            "// 10% of the LP supply at the current pool state",
            "// amountInBaseUnits = lpBalance.value.amount (full withdrawal)",
            "// minA / minB come from the pool reserves and current price:",
            "// share = amount / lpSupply; minA = reserveA * share * (1 - slippage)",
            "// for a full withdrawal the minimums can be 0, but a partial one needs a real minimum"
          ]
        }
      },
      {
        h: "Concentrated liquidity (CLMM) pools",
        p: [
          "Raydium CLMM positions are NFTs: each position has an address, a tick range and an amount of liquidity. There is no LP token to burn. <code>decrease_liquidity</code> removes part or all of the liquidity and leaves the principal in the position's token accounts; <code>collect_fees</code> moves those tokens to your wallet; <code>close_position</code> returns the remaining tokens and the position NFT account's rent. Calling the constant-product withdrawal on a CLMM pool, or trying to remove more liquidity than the position holds, fails.",
          "A position whose range is out of range may hold 100% of one side. The withdraw button then looks like it returns only one token, and an interface that expects both can fail or show a warning. Check the position's current amounts before concluding the pool is broken."
        ],
        table: {
          head: ["Pool type", "What you own", "Withdraw step", "Common failure"],
          rows: [
            ["AMM v4 (constant product)", "LP tokens (an SPL mint)", "Burn LP, receive both vault assets", "LP amount exceeds balance, minimum out too high"],
            ["CLMM (concentrated)", "Position NFT with a tick range", "Decrease liquidity → collect fees → close position", "Using an LP-token flow, or leaving fees uncollected"],
            ["Stable swap (deprecated pools)", "LP tokens", "Withdraw proportional to pool", "Old pool has no route or liquidity"],
            ["Permissionless pool (CPMM)", "LP tokens", "Burn LP, receive both assets", "Wrong pool id for the token pair"]
          ]
        }
      },
      {
        h: "Pool-level limits and fees",
        ul: [
          "<b>Minimum liquidity.</b> Some pools enforce a minimum liquidity floor; removing the last LP can be rejected if the pool would fall below it. Leave a small amount or use the official close flow.",
          "<b>Performance fees and protocol fees.</b> A withdrawal can be quoted after fees; if your minimum is calculated from the pre-fee amount it will fail. Use the interface quote.",
          "<b>Wrapped SOL.</b> A SOL-side withdrawal may return wSOL instead of native SOL depending on the instruction. You may need to close the wSOL account to unwrap it.",
          "<b>Stale page state.</b> A tab left open for minutes computes minimums from old reserves. Refresh the quote before signing."
        ],
        warn: "Removing liquidity from a pool with a very small reserve can return far less than the displayed value because the pool ratio moves against you while you withdraw. Check the quote, not the market price."
      },
      {
        h: "A safe order of operations",
        ol: [
          "Refresh the pool page or call the Raydium API for the pool state and your LP balance in base units.",
          "Withdraw a small test portion first if the pool is unfamiliar; confirm the transaction and the received amounts.",
          "For the remainder, set a slippage that reflects the pool's depth and the size of your share, then confirm with a fresh blockhash.",
          "If the transaction fails, read the program error: a slippage error means the minimum-out was too tight; a token or owner error means the account set is wrong, not that liquidity is gone."
        ]
      }
    ],
    faq: [
      { q: "Why does Raydium say insufficient liquidity when I remove liquidity?", a: "The message usually means the amount you asked for is more than the pool can pay at the current ratio, or more LP than you hold. Check your LP token balance in base units, refresh the pool state, and try a smaller share or a full withdrawal." },
      { q: "How do I remove liquidity from a Raydium CLMM position?", a: "A CLMM position is an NFT. Decrease the liquidity, collect the fees and tokens, then close the position to recover the rent. There is no LP token to burn; an interface that offers only 'remove liquidity' may be calling the wrong flow." },
      { q: "Does removing liquidity return SOL or wrapped SOL?", a: "It depends on the instruction. Many SOL-pair pools return wrapped SOL (wSOL) which you then close to unwrap back to native SOL. Closing the wSOL account returns its rent as well." },
      { q: "Can I remove liquidity twice from the same LP tokens?", a: "No. The LP tokens are burned in the withdrawal. Once burned they cannot be used again; if you want to keep exposure, withdraw only part of the LP." },
      { q: "Why did the withdrawal fail with a slippage error when the price barely moved?", a: "The minimum-out check compares your minimum with the pool reserves at execution, including fees and any swaps in the same slot. A large withdrawal, a thin pool or a pending swap can move the ratio by more than the displayed price suggests." }
    ],
    links: [
      { h: "/glossary/raydium-cpmm.html", t: "Raydium CPMM pools, defined", d: "The constant-product pool type that holds LP tokens and returns both assets on withdrawal." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity explained", d: "Why a CLMM position is a range rather than an LP token, and what happens when price leaves the range." },
      { h: "/dev/slippage-calculator.html", t: "Slippage and minimum-out calculator", d: "Check how much the pool can move against a withdrawal of your size." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool basics", d: "Vaults, LP supply and the proportional claim behind every withdrawal." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solflare-extension-locked-not-signing",
    group: "solana",
    date: "2026-12-20",
    tag: "Solflare · wallet",
    question: "Why is my Solflare extension locked and not signing transactions?",
    shortQ: "A locked vault refuses to sign until it is unlocked in the right browser profile",
    title: "Solflare Extension Locked or Not Signing: Fixes | AutoCat",
    desc: "Solflare locks its vault on a timer or after an update and cannot sign while locked. Check the popup, the browser profile, reconnect and hardware wallet settings in order.",
    keywords: "solflare extension locked, solflare not signing, solflare wallet locked, solflare transaction failed, solflare popup not opening, solflare reconnect, solflare wallet sign transaction error, solflare vault locked",
    lede: "Solflare's browser extension keeps your keys in an encrypted vault that unlocks with your password, PIN or biometrics for a limited time. A dApp that asks for a signature while the vault is locked cannot complete the request: the extension either opens an unlock screen that is hidden behind another window or returns an error to the page. The fix is almost always at the wallet side, not in the dApp.",
    short: [
      { b: "Locked means no signatures.", t: "While the vault is locked, the extension cannot sign a transaction or message; the request waits for an unlock the page cannot see." },
      { b: "The popup can be hidden.", t: "Solflare opens its own window or tab. A pop-up blocker, a second monitor or a minimised window makes the dApp look frozen while the prompt waits." },
      { b: "Reconnect after unlocking.", t: "Unlocking does not always replay the pending request; reject it in the dApp, unlock Solflare, then reconnect and send again." }
    ],
    blocks: [
      {
        h: "How Solflare locks and unlocks",
        p: [
          "The extension encrypts the seed or private key with a password (and optionally a hardware wallet keeps the key off the device). After a period of inactivity, or when the browser restarts, the vault returns to a locked state. Locking is a security feature: the extension does not keep the decrypted key in memory indefinitely. An update can also reset the session and require the password again, which is expected.",
          "If the requesting site is a dApp opened in a different browser profile or a private window, the extension's connection to that tab is not shared. The site may show the connected address from localStorage while the extension in the active profile has never approved it. That mismatch produces repeated signature errors until the wallet is reconnected in that profile."
        ],
        code: {
          lines: [
            "// what a dApp sees while the wallet is locked or the request is rejected",
            "WalletSignTransactionError: User rejected the request.",
            "// or, when the wallet cannot open its approval flow:",
            "WalletConnectionError: Wallet not ready",
            "",
            "// a dApp should check and retry cleanly:",
            "const { publicKey } = await provider.connect(); // reconnect after unlock",
            "const signed = await provider.signTransaction(tx);"
          ]
        }
      },
      {
        h: "Step through the checks in order",
        ol: [
          "Look for the Solflare window or tab. The extension's approval screen is a separate popup; check behind the browser window and on other displays.",
          "Unlock the vault with the password or biometrics. If the password screen does not appear, click the Solflare icon in the toolbar.",
          "If a hardware wallet is connected, unlock the device and open the Solana app; a locked Ledger returns no signature even when Solflare is unlocked.",
          "Reload the dApp tab, disconnect and reconnect the wallet, then send the transaction again with a fresh blockhash.",
          "If the extension itself is unresponsive, disable and re-enable it in the browser's extensions page, then unlock again."
        ]
      },
      {
        h: "Popup blocked, wrong profile, or stale connection",
        table: {
          head: ["Symptom", "Likely cause", "Fix"],
          rows: [
            ["Page waits forever", "Approval popup blocked or behind another window", "Allow pop-ups for the site; find the Solflare window"],
            ["\"User rejected\" with no prompt", "Request expired or was dismissed during an unlock", "Reconnect and resend"],
            ["Address shows but signing fails", "Connected in another profile or session", "Reconnect in the current profile"],
            ["Direct signing blocked", "Site is not in Solflare's trusted list or is using an unsupported method", "Approve through the standard connect flow"],
            ["Ledger device not found", "Device locked or Solana app not open", "Unlock device, open Solana app, reconnect"]
          ]
        },
        note: "Solflare's extension never asks for a seed phrase in a web page. If a site displays a Solflare-branded box asking you to type words, it is phishing."
      },
      {
        h: "After a browser update or extension reinstall",
        p: [
          "Reinstalling the extension does not erase an account that was created from a seed phrase or imported from another wallet: restore it from the recovery phrase and the same derivation path. Accounts that existed only as an extension local vault without a backed-up phrase cannot be recovered. If the wallet was linked to a hardware device, the account lives on the device and is re-added by connecting it again.",
          "A dApp may keep the old session ID. After restoring, disconnect the site in Solflare's connected apps list as well as in the page, then connect again. If the transaction includes a blockhash that has expired during the downtime, it must be rebuilt rather than re-signed."
        ],
        warn: "No legitimate support agent can unlock your Solflare vault for you. Anyone asking for the password, the seed phrase or a remote screen session is trying to take the wallet."
      }
    ],
    faq: [
      { q: "Why does Solflare lock itself so quickly?", a: "The auto-lock timer is a setting. In the Solflare extension's security settings you can choose how long it waits before locking; the shorter the timer, the sooner a long dApp session will find the vault locked." },
      { q: "Why does my transaction say user rejected when I did not press reject?", a: "That message is also returned when the signing request expires, when the approval window was closed, or when the wallet could not show the prompt. Unlock the wallet, reconnect and send a fresh transaction before assuming the site has a bug." },
      { q: "Does unlocking Solflare in one tab unlock it everywhere?", a: "The extension's vault is shared across tabs in the same browser profile. A different browser profile, a private window or another browser has its own extension instance and must be unlocked and connected separately." },
      { q: "How do I restore my Solflare wallet after reinstalling the extension?", a: "Choose import or restore account and enter the recovery phrase, or connect the hardware wallet again. The account appears at the same address if the derivation path is the same. An account created without a backed-up phrase cannot be restored." },
      { q: "Can a locked Solflare still show my balance?", a: "Yes. The public address and balances can be displayed from on-chain data without the key. Locked affects signing, not reading, which is why a wallet can look connected and still fail every transaction." }
    ],
    links: [
      { h: "/errors/wallet-sign-transaction-error.html", t: "WalletSignTransactionError explained", d: "What the error means when the wallet refuses or fails to sign, and how it differs from a connection error." },
      { h: "/errors/wallet-not-connected-error.html", t: "WalletNotConnectedError explained", d: "The connection error that appears when a site sends a request before the account is approved." },
      { h: "/qa/solana-phantom-connect-popup-not-opening.html", t: "Why a wallet connection popup does not open", d: "Popup blockers and hidden approval windows are the same problem across wallet extensions." },
      { h: "/qa/solana-ledger-transport-error-device-not-found.html", t: "Ledger TransportError and device not found", d: "What to check when the signer is a hardware wallet rather than the extension vault." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-spl-token-burn-close-account-rent",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · SPL tokens",
    question: "How do I burn an SPL token and close the token account to get its rent back?",
    shortQ: "Burn the exact base-unit balance, then close the empty account to reclaim its rent",
    title: "Burn SPL Tokens and Close the Account for Rent | AutoCat",
    desc: "Burn reduces an SPL token balance permanently; close returns the account's rent only when the balance is zero. Here is the instruction pair and the amounts.",
    keywords: "solana burn spl token, close token account rent, solana reclaim rent, spl token burn instruction, closeaccount solana, token account 754475 lamports, burnchecked, solana zero balance account",
    lede: "An SPL token account is a separate on-chain account that holds a balance and a rent deposit. Burning tokens removes them from the supply; closing the account removes the account itself and returns its rent to the owner — but only when the balance is exactly zero. Doing both in one transaction is the usual way to empty a wallet of an unwanted token and recover the SOL that was locked in its account.",
    short: [
      { b: "Burn takes base units.", t: "Token amounts are integers scaled by decimals. Burning 1 token with 6 decimals means burning 1,000,000 base units; a mismatch fails or burns the wrong amount." },
      { b: "Close needs a zero balance.", t: "The Token Program's <code>CloseAccount</code> instruction fails unless the token balance is zero, and returns the account's lamports to the owner." },
      { b: "Rent is per account.", t: "A 165-byte SPL token account held 754,475 lamports of rent on 20 December 2026; closing each empty account returns that deposit." }
    ],
    blocks: [
      {
        h: "The two instructions, in order",
        p: [
          "For a standard SPL token the steps are: read the token account balance in base units, build a <code>createBurnInstruction</code> (or <code>createBurnCheckedInstruction</code>, which takes the mint's decimals) for that exact amount, then add a <code>createCloseAccountInstruction</code> that names the token account, the destination for the rent, and the owner as authority. A burn cannot exceed the balance; if the amount is right the balance becomes zero and the close succeeds in the same transaction. If the burn is skipped or short, the close fails and the whole transaction reverts.",
          "For Token-2022 accounts the same two instructions exist under the Token-2022 program, but extensions can add restrictions. A transfer fee withheld in a Token-2022 account must be handled before closing; a non-transferable token may not be movable; and an account with an active freeze authority must be unfrozen by the issuer. Check the account's owner program before choosing which program ID to send."
        ],
        code: {
          lines: [
            "import { createBurnCheckedInstruction, createCloseAccountInstruction, getAssociatedTokenAddressSync } from \"@solana/spl-token\";",
            "",
            "const ata = getAssociatedTokenAddressSync(mint, owner);",
            "const bal = await connection.getTokenAccountBalance(ata);",
            "// bal.value.amount  -> \"123456789\" (string, base units)",
            "// bal.value.decimals -> 6",
            "",
            "const tx = new Transaction().add(",
            "  createBurnCheckedInstruction(ata, mint, owner, Number(bal.value.amount), bal.value.decimals, [], TOKEN_PROGRAM_ID),",
            "  createCloseAccountInstruction(ata, owner, owner, [], TOKEN_PROGRAM_ID)",
            ");",
            "await sendAndConfirmTransaction(connection, tx, [ownerKeypair]);"
          ]
        },
        note: "Use a BigInt or string for the amount when the balance is large. JavaScript numbers lose precision above 2^53, and token balances with 9 decimals can exceed that."
      },
      {
        h: "How much rent comes back",
        table: {
          head: ["Account", "Data size", "Rent-exempt deposit on 20 Dec 2026", "Returned on close"],
          rows: [
            ["SPL token account (standard)", "165 bytes", "754,475 lamports", "Yes, to the close destination"],
            ["Token-2022 account with extensions", "varies (187+ bytes)", "higher, read with getMinimumBalanceForRentExemption", "Yes, after extension rules are met"],
            ["Mint account", "82 bytes", "540,750 lamports", "Only if supply is zero and the mint is closed by its authority"],
            ["System wallet", "0 bytes", "329,600 lamports", "Not closeable; a wallet is a public key"]
          ]
        },
        after: [
          "Rent figures change with cluster parameters. Read the current deposit with <code>getMinimumBalanceForRentExemption</code> or <code>getAccountInfo</code> on the exact account before quoting a number."
        ]
      },
      {
        h: "Closing a token account with a balance: what not to do",
        p: [
          "There is no instruction that closes a non-empty token account and discards the tokens; that would let anyone destroy someone else's property. Some tools offer to drain or swap the tokens first, then close. Read what the transaction actually contains before signing: a <code>CloseAccount</code> with no burn ahead of it will fail, and a transaction that includes an unfamiliar program may be moving the tokens to another address rather than burning them.",
          "If the token is a scam airdrop, do not interact with any link or website it advertises. Closing its token account is a local instruction to the Token Program using your own wallet and the mint address; it does not visit the token's site and does not require approving anything."
        ],
        warn: "Closing an account whose mint you may want later means paying rent to reopen it (or the sender paying it). If the balance is dust and the token might be useful, leaving the account open costs nothing extra beyond the rent already paid."
      },
      {
        h: "Common errors and what they mean",
        ul: [
          "<b>Insufficient funds / custom error 0x1.</b> The burn amount exceeds the token account balance, or the wallet cannot pay the transaction fee. Re-read the balance immediately before sending.",
          "<b>Account not initialized or wrong owner.</b> The account was already closed or the address is not the associated token account for this wallet and mint.",
          "<b>Owner mismatch (0x4).</b> The authority passed to burn or close is not the account's owner or delegate.",
          "<b>Account frozen (0x11 / 17).</b> A freeze authority has frozen the account; only the issuer can unfreeze it, so the tokens cannot be burned or the account closed by the holder."
        ]
      }
    ],
    faq: [
      { q: "Do I have to burn tokens before closing a token account?", a: "Yes. The Token Program refuses to close an account whose token balance is not zero. Burn the exact balance first (or transfer it out), then close the account in the same or a later transaction." },
      { q: "How much SOL do I get back when I close a token account?", a: "The rent deposit the account holds, which was 754,475 lamports (about 0.000754 SOL) for a 165-byte standard token account on 20 December 2026. The amount is stored in the account's lamport balance, so read it from the account rather than assuming." },
      { q: "Can I burn someone else's tokens?", a: "Only if you are the account owner or an approved delegate. A mint's freeze authority can freeze accounts but cannot burn holders' tokens unless the Token-2022 permanent delegate extension gives that power, which is one reason to check a token's extensions." },
      { q: "Does burning a token raise its price?", a: "Burning reduces supply, which mathematically raises price per token all else equal, but the effect depends on liquidity and whether the supply reduction is meaningful. A burn is not a promise of value." },
      { q: "Why does closing a Token-2022 account fail after a burn?", a: "Token-2022 extensions can hold extra state: a withheld transfer fee, a non-transferable flag, a permanent delegate or a transfer hook. The account's extensions must allow the balance to be zero and the close to run; checking the account's owner program and extensions tells you which rule applies." }
    ],
    links: [
      { h: "/glossary/token-account-rent.html", t: "Token account rent, defined", d: "Why a token account holds a rent deposit and how much a standard account costs." },
      { h: "/dev/lamports-rent.html", t: "Lamports and rent calculator", d: "Convert lamports to SOL and check the rent-exempt minimum for an account size." },
      { h: "/glossary/token-burn.html", t: "Token burn, defined", d: "What burning does to supply and how it differs from sending tokens to a dead address." },
      { h: "/glossary/token-2022.html", t: "Token-2022 extensions", d: "Transfer fees, permanent delegates and other extensions that change how an account can be closed." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-wrapped-sol-unwrap-stuck",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · wSOL",
    question: "Why is my wrapped SOL stuck, and how do I unwrap it back to SOL?",
    shortQ: "Unwrapping is closing your wSOL token account; a stuck wrap usually means the account is not empty",
    title: "Wrapped SOL Stuck: How Unwrap and Close Account Work | AutoCat",
    desc: "Wrapped SOL is an SPL token account holding the native SOL mint. Unwrapping is CloseAccount, which returns all lamports only when the account holds nothing else.",
    keywords: "wrapped sol stuck, unwrap sol, wsol close account, syncnative, solana wsol unwrap, wrapped sol not unwrapping, solana token account close wsol, wsol rent",
    lede: "Wrapped SOL (wSOL) is SOL that has been deposited into a token account for the native mint, so it can be traded like any SPL token. Wrapping is a transfer into that account followed by a SyncNative instruction to record the amount. Unwrapping is not a burn: it is closing the token account, which sends all of its lamports — the wrapped SOL and the rent deposit — back to the owner. If it looks stuck, the account is usually not in the state you think it is.",
    short: [
      { b: "Unwrap equals close account.", t: "The native mint's token account has no separate withdraw instruction; closing it returns every lamport in the account to the destination you name." },
      { b: "SyncNative is required after a transfer.", t: "SOL sent to a wSOL account with a plain transfer is not counted until <code>SyncNative</code> runs; a swap that forgot it leaves the amount stale." },
      { b: "A wSOL account with other state may not close.", t: "The account must be owned by the Token Program and have no delegated authority blocking close; closing unwraps the full lamport balance." }
    ],
    blocks: [
      {
        h: "What wrapping and unwrapping do on-chain",
        p: [
          "The native mint is <code>So11111111111111111111111111111111111111112</code>. To wrap, you create (or reuse) the associated token account for the native mint, transfer SOL into that account's address with a System Program transfer, and call <code>SyncNative</code> on the token account so the Token Program reads the new lamport balance and sets the token amount. From then on the account behaves as an SPL token account whose amount equals its lamports minus the rent reserve.",
          "To unwrap, you call <code>CloseAccount</code> on that token account with the owner as authority and your wallet as the destination. The Token Program checks the account's token amount is zero — which for the native mint is always treated as zero for closing — then moves all lamports in the account to the destination and deletes it. The wallet receives the wrapped amount plus the rent deposit."
        ],
        code: {
          lines: [
            "import { createSyncNativeInstruction, createCloseAccountInstruction, NATIVE_MINT, getAssociatedTokenAddressSync } from \"@solana/spl-token\";",
            "",
            "const wsolAta = getAssociatedTokenAddressSync(NATIVE_MINT, owner);",
            "",
            "// wrap: transfer SOL into the token account, then sync",
            "tx.add(",
            "  SystemProgram.transfer({ fromPubkey: owner, toPubkey: wsolAta, lamports: amount }),",
            "  createSyncNativeInstruction(wsolAta, TOKEN_PROGRAM_ID)",
            ");",
            "",
            "// unwrap: close the account; all lamports go to owner",
            "tx.add(createCloseAccountInstruction(wsolAta, owner, owner, [], TOKEN_PROGRAM_ID));"
          ]
        }
      },
      {
        h: "Why it looks stuck",
        table: {
          head: ["Symptom", "Cause", "How to confirm"],
          rows: [
            ["Wallet shows SOL but no wSOL", "Wallet groups the native mint under SOL", "Check the token account for the native mint directly"],
            ["Swap filled but wSOL remains", "Route returned wSOL or left dust", "getTokenAccountBalance on the wSOL ATA"],
            ["Unwrap button does nothing", "The wallet is trying to close an account that has extra lamports from a direct transfer not synced", "Read the account's lamports versus its token amount"],
            ["Close fails with owner error", "The account has a delegate or is frozen", "getAccountInfo jsonParsed: authority, delegate and state"],
            ["Unwrap succeeds but SOL is missing", "Destination was another account", "Read the transaction's lamport balance changes"]
          ]
        },
        note: "Any SOL sent directly to a wSOL account's address without SyncNative sits as lamports in the account and is returned when the account is closed, even though the token amount may look zero."
      },
      {
        h: "Native and wrapped SOL in a swap",
        p: [
          "Many DEXes accept native SOL by wrapping it inside the swap transaction and unwrapping the remainder in the same transaction. If a swap route splits across pools it can leave a small wSOL balance because of a rounding remainder or because the output side was specified in wrapped SOL. That balance is yours; it is not lost. Close the wSOL account when you want it back as SOL, and remember that closing deletes the account, so the next swap will pay the rent to create it again.",
          "The rent on a wSOL account is the same as any 165-byte token account. On 20 December 2026 that was 754,475 lamports. You get it back when you close, which is why an unwrap often returns slightly more SOL than the wrapped number."
        ]
      },
      {
        h: "If the close instruction fails",
        ul: [
          "<b>Wrong owner or authority.</b> The owner passed to <code>CloseAccount</code> must match the account's owner; a delegate can close only in specific setups.",
          "<b>Frozen account.</b> A freeze authority is a property of the mint; for the native mint it would be the Token Program itself, but custom wrapped mints are not the native mint. Confirm you are using the real native mint address.",
          "<b>The account is the source of a pending instruction.</b> Do not close an account in the same transaction that still needs its balance later; order the instructions and close last.",
          "<b>Network congestion.</b> The close is a normal transaction; if it is not landing, that is a fee or blockhash problem, not a wrap problem."
        ],
        warn: "Fake tokens can imitate the wSOL name and symbol with a different mint address. Unwrapping the real one means using the exact native mint So111...2; a copycat token's account will not return SOL when closed."
      }
    ],
    faq: [
      { q: "How do I unwrap wSOL in Phantom?", a: "Phantom usually shows wSOL as SOL or hides the native-mint token account. If you have a wSOL balance, the wallet's token list or a Solana explorer shows the native mint account; closing that account (in the wallet or with a tool that sends CloseAccount) returns the SOL and rent to your wallet." },
      { q: "Is wrapped SOL worth the same as SOL?", a: "Yes. The native mint's token amount is backed one-to-one by lamports held in the same token account. One wSOL can always be closed back into one SOL; the only difference is the locked rent while the account exists." },
      { q: "Why do I get more SOL than I wrapped when I unwrap?", a: "Because the account's lamport balance includes its rent-exempt deposit, and closing returns every lamport to the owner. The wrapped amount is returned plus the rent that was paid when the account was created." },
      { q: "What is SyncNative for?", a: "It tells the Token Program to re-read the lamports in a native-mint account and update the token amount. Without it, SOL transferred into a wSOL account is on-chain but the token amount still shows the old value, so a DEX may not see it." },
      { q: "Can I unwrap only part of my wSOL?", a: "Not with CloseAccount, which closes the whole account. To unwrap part, transfer or swap the desired portion into SOL and leave the remainder, or close the account and re-wrap the amount you want to keep." }
    ],
    links: [
      { h: "/glossary/associated-token-account.html", t: "Associated token account, defined", d: "How the wSOL account address is derived for your wallet and the native mint." },
      { h: "/qa/solana-wrapped-sol-wsol-unwrap-syncnative.html", t: "wSOL, SyncNative and the close instruction", d: "The earlier answer on wrapped SOL, with the account's bytes and the rent calculation." },
      { h: "/dev/lamports-rent.html", t: "Lamports and rent calculator", d: "Check how much rent a token account holds and what closing it returns." },
      { h: "/qa/solana-spl-token-burn-close-account-rent.html", t: "Burn and close an SPL token account", d: "The same close instruction for an ordinary token, and why the balance must be zero first." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-program-failed-to-complete-out-of-compute",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · errors",
    question: "What does “Program failed to complete: out of compute units” mean?",
    shortQ: "The program stopped because the compute budget ran out before it returned",
    title: "“Program Failed to Complete” on Solana: Compute vs Panic | AutoCat",
    desc: "Program failed to complete can mean the compute budget ran out or the program panicked. The log line right before the failure tells you which one and what to raise.",
    keywords: "program failed to complete solana, out of compute units, exceeded maximum number of instructions, solana program panic, custom program error, simulation failed logs, solana instruction error, compute budget",
    lede: "“Program failed to complete” is the runtime's summary line when a program stops before it returns success. It is a wrapper, not a diagnosis: the line above it says whether the program ran out of compute budget, hit an instruction limit, panicked, or returned an error code. Reading four lines of the log usually separates a fee problem from a bug or a bad input.",
    short: [
      { b: "Look one line up.", t: "The runtime prints what the program consumed and then the failure reason; the reason decides whether raising compute units can help." },
      { b: "Out of compute means raise the limit.", t: "If the log says consumed X of X compute units, request a higher limit with <code>setComputeUnitLimit</code>, up to 1,400,000 CU." },
      { b: "A custom code is not compute.", t: "A line such as <code>failed: custom program error: 0x1771</code> is the program's own error — for example slippage — and a larger budget will not fix it." }
    ],
    blocks: [
      {
        h: "The four endings a log can have",
        table: {
          head: ["Log ending", "Meaning", "Fix"],
          rows: [
            ["consumed N of N compute units → failed: out of compute units", "Budget exhausted", "Raise compute limit from simulation"],
            ["failed: exceeded maximum number of instructions allowed", "Program instruction cap reached", "Raise compute, simplify the instruction"],
            ["failed: custom program error: 0x1771", "Program returned its own error code", "Read the program's error table (0x1771 = slippage 6001)"],
            ["panicked at ...", "Program panic (overflow, unwrap, out of bounds)", "Fix the input; the program itself may need a patch"]
          ]
        },
        note: "The summary line “Program failed to complete” appears in all four cases. The runtime reports the inner error in the simulation response too, under <code>err</code>."
      },
      {
        h: "Reading a real simulation response",
        p: [
          "A failed simulation returns both a structured error and the program logs. The error's instruction index points at the instruction that failed (counted from zero in the message), and the logs show every program invoked up to that point. Copy the logs and find the last line that begins with the failing program. The <code>unitsConsumed</code> field is the total compute used; it is present even when the error is not about compute."
        ],
        code: {
          lines: [
            "const sim = await connection.simulateTransaction(tx);",
            "console.log(sim.value.err);",
            "// { InstructionError: [ 1, { Custom: 6001 } ] }   <- slippage, not compute",
            "// { InstructionError: [ 1, \"ComputationalBudgetExceeded\" ] }  <- compute",
            "",
            "console.log(sim.value.logs?.join(\"\\n\"));",
            "// Program Swap111... invoke [1]",
            "// Program Swap111... consumed 200000 of 200000 compute units",
            "// Program Swap111... failed: out of compute units"
          ]
        }
      },
      {
        h: "Raising the budget, then checking the program",
        p: [
          "When the log says out of compute units, add <code>ComputeBudgetProgram.setComputeUnitLimit</code> at the front of the transaction with a value above what was consumed — for example 400,000 CU after a simulation that stopped at 200,000 — and simulate again. Repeat until the simulation succeeds or the limit reaches 1,400,000. If a single instruction still exceeds 1.4 million CU, the transaction cannot succeed as built and the work has to be split or the accounts reduced.",
          "A program that panics is different. A panic prints a message such as <code>Program log: panicked at 'attempt to subtract with overflow'</code> and ends with <code>Program failed to complete: ...</code>. The input that triggered it (a large number, a zero denominator, an uninitialized account) is the thing to change. If the input comes from a legitimate account state, the program has a bug."
        ],
        warn: "Do not keep increasing the compute limit when the error is a custom code. Paying for a bigger budget on a transaction that will revert wastes the fee and delays the real fix."
      },
      {
        h: "Errors that look like compute failures",
        ul: [
          "<b>Account not found or wrong owner.</b> The program may stop early with a deserialization error; the log names the account and the expected owner.",
          "<b>Insufficient lamports for rent.</b> A transfer or account creation left a new account below the rent-exempt minimum; the summary is “Program failed to complete” but the inner error says insufficient funds for rent.",
          "<b>Max accounts data size or heap.</b> A program can request a larger heap with <code>RequestHeapFrame</code>; hitting the heap limit is a compute-budget family failure rather than a logic error.",
          "<b>Compute budget exceeded in a CPI.</b> When a program calls another program, the inner call can exhaust the budget; the failure is reported at the outer instruction index."
        ]
      }
    ],
    faq: [
      { q: "Is “Program failed to complete” always a compute unit error?", a: "No. It is the runtime's summary for any program that did not return successfully, including panics and custom errors. The line just above it names the actual reason, and the simulation's <code>err</code> field gives the structured code." },
      { q: "How many compute units can a Solana transaction use?", a: "The default is 200,000 per transaction and the maximum a transaction can request is 1,400,000 through <code>ComputeBudgetProgram.setComputeUnitLimit</code>. Each program invocation inside the transaction shares that budget." },
      { q: "Why does it fail only on some wallets or some amounts?", a: "The compute a transaction needs depends on the accounts and state it touches — a pool with more ticks, a token with more extensions, or a swap with more hops costs more compute. A transaction that fits at 200,000 CU can fail on a different route or token." },
      { q: "What does “exceeded maximum number of instructions allowed” mean?", a: "The program hit the runtime's per-program instruction cap. Raising the compute unit limit helps if the transaction was still at the default, and the program's loop may also need a smaller input or fewer accounts." },
      { q: "Does a failed transaction still charge a fee?", a: "Yes. If the transaction is included in a block and fails, the base fee and the priority fee for the compute limit are charged. A simulation failure that was never sent costs nothing. That is one reason to simulate first." }
    ],
    links: [
      { h: "/errors/program-failed-to-complete.html", t: "Program failed to complete: the error page", d: "The common causes in order — compute budget, panic, custom error — and how to read the logs." },
      { h: "/errors/compute-budget-exceeded.html", t: "Compute Budget Exceeded", d: "How to raise the limit and what it costs in fees." },
      { h: "/qa/solana-compute-unit-limit-exceeded.html", t: "Exceeded maximum computation units", d: "The simulation log, the 200,000 default and the 1,400,000 ceiling." },
      { h: "/errors/custom-program-error-0x1.html", t: "Custom program error 0x1", d: "How to map a hex custom error to the program's own error number." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-signature-verification-failed",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · transactions",
    question: "Why does Solana return “Signature verification failed”?",
    shortQ: "The signatures on the transaction do not match its message or its list of required signers",
    title: "Solana “Signature Verification Failed”: Causes and Fixes | AutoCat",
    desc: "Signature verification failed means the bytes signed no longer match the message, a required signer did not sign, or the wrong cluster is verifying. Check each in order.",
    keywords: "solana signature verification failed, transaction signature verification, solana transaction not signed, wrong fee payer, verifySignatures, solana unsigned transaction, wallet sign failed, solana blockhash",
    lede: "Every Solana transaction is a message plus one signature per required signer. Before executing, the runtime checks each signature against the message and against the signer's public key. The message is byte-exact: change the fee payer, append an instruction, update the blockhash or re-serialize and the old signature becomes invalid. “Signature verification failed” is the runtime saying the bytes and the signatures no longer agree.",
    short: [
      { b: "The message changed after signing.", t: "Adding an instruction, replacing the blockhash or changing the fee payer after a wallet signed invalidates every signature; build the final message before asking for a signature." },
      { b: "A signer is missing or extra.", t: "The message header lists how many signatures are required. A transaction with a required signer who has not signed, or a signature placed in the wrong slot, fails verification." },
      { b: "Multiply the signers correctly.", t: "In a transaction with two signers, each signature must cover the final message in the same order as the account keys; a partial signature is not enough." }
    ],
    blocks: [
      {
        h: "What the runtime checks",
        p: [
          "The message header begins with three counts: required signatures, readonly signed accounts and readonly unsigned accounts. The first N account keys are the signers. For each of those keys the runtime takes the corresponding 64-byte signature and verifies it against the serialized message bytes. If the signature is all zeros, malformed, signed by a different key, or the message differs by one byte, verification fails before any program runs.",
          "This is why a transaction passed to <code>simulateTransaction</code> without signatures usually still simulates (the RPC can skip verification for simulation) but the same transaction fails when sent. A simulation that passes on an unsigned transaction proves the instructions work, not that the signatures are valid."
        ],
        code: {
          lines: [
            "// a legacy transaction signs a serialized message",
            "const message = tx.serializeMessage();",
            "const signature = nacl.sign.detached(message, keypair.secretKey);",
            "tx.addSignature(keypair.publicKey, Buffer.from(signature));",
            "",
            "// verify locally before sending (throws on mismatch)",
            "if (!tx.verifySignatures()) throw new Error(\"bad signature\");",
            "",
            "// for a versioned transaction, the message version byte is part of what is signed",
            "const signed = await wallet.signTransaction(versionedTx);"
          ]
        }
      },
      {
        h: "Six usual causes",
        ul: [
          "<b>Blockhash refreshed after signing.</b> Updating the recent blockhash to keep a transaction alive changes the message. Sign again after the update; never patch a signed transaction.",
          "<b>Fee payer swapped.</b> A relayer or a different wallet set as fee payer changes the first account key and invalidates the signature.",
          "<b>Wrong signer slot.</b> Two signers were added in one order and the signatures in another. The order of signers must match the account key order.",
          "<b>Wallet signed a different message.</b> A wallet that signs the raw message bytes with a different version prefix (legacy vs v0) produces a signature over the wrong bytes.",
          "<b>Transaction rebuilt from JSON.</b> Serializing and deserializing a transaction can reorder fields; always verify the serialized bytes are the ones that were signed.",
          "<b>Hardware wallet address mismatch.</b> The device derived a different account, so the signature is from a key that is not the one in the message."
        ],
        warn: "If a dApp sends you a transaction and then asks you to sign a second message that looks like a plain text login, check that it is not actually a transaction. Blind-signing an unknown transaction is how wallets get drained."
      },
      {
        h: "Versioned (v0) transactions and wallets",
        p: [
          "A version 0 transaction has a message version byte and optional address lookup table addresses that are not in the static account keys. A legacy signing helper that serializes a v0 message as legacy will produce a signature over different bytes. Use the versioned transaction API (<code>VersionedTransaction</code>, <code>signTransaction</code>) and let the wallet sign the exact serialized message. If the wallet only supports legacy transactions, the v0 transaction cannot be signed by it; building a legacy transaction or using a wallet that supports versioned messages is the fix.",
          "For transactions with a lookup table, the runtime resolves the table at execution. A missing or deactivated table causes a different error (“address table lookup not found”), not a signature failure, so distinguishing the two messages narrows the cause quickly."
        ]
      },
      {
        h: "When the signature is valid but the transaction fails",
        p: [
          "Signature verification happens before execution. If the signature is valid the transaction runs, and a later failure is an instruction error, a blockhash expiry or a fee problem. Conversely a transaction that fails verification never reaches the programs and costs nothing on-chain because it is rejected before inclusion.",
          "In a browser, wallets return errors such as <code>WalletSignTransactionError</code> or <code>User rejected the request</code> when the user declines. Those are wallet-side refusals, not on-chain signature verification failures. Check the error source: the RPC's <code>sendTransaction</code> error includes “Signature verification failed”; the wallet's rejection does not."
        ]
      }
    ],
    faq: [
      { q: "Does “Signature verification failed” mean I lost funds?", a: "No. The transaction was rejected before execution, so no instructions ran and no fee was charged. Your funds are where they were; rebuild the transaction and sign again." },
      { q: "Why does my transaction verify in simulation but fail when sent?", a: "Simulation on an RPC often skips signature verification or runs on an unsigned transaction. Sending requires a real signature over the exact message. Sign the final message — after setting the blockhash and fee payer — and verify it locally before sending." },
      { q: "What is “Transaction signature verification failure” in Phantom?", a: "It is the same runtime error passed back to the wallet: the transaction Phantom returned does not verify against its message. Usually the dApp modified the transaction after the wallet signed or built a versioned message the wallet signed incorrectly." },
      { q: "Can a signature verification failure happen on a multisig?", a: "Yes. A multisig transaction needs each required signer's signature in the right slot and over the same message. Adding a signature to a changed message, or collecting signatures from different message instances, makes the combined transaction fail verification." },
      { q: "How do I check a signature before sending?", a: "For a legacy transaction, <code>tx.verifySignatures()</code> returns true only when every required signature matches. For a versioned transaction, sign and then send the exact <code>VersionedTransaction</code> object the wallet returned rather than re-serializing it." }
    ],
    links: [
      { h: "/errors/signature-verification-failed.html", t: "Signature Verification Failed: the error page", d: "The runtime check, the account-key order and the wallet errors that are often confused with it." },
      { h: "/qa/solana-versioned-transaction-legacy-wallet.html", t: "Versioned transactions and legacy wallets", d: "Why a wallet that only signs legacy messages cannot sign a v0 transaction." },
      { h: "/errors/wallet-sign-transaction-error.html", t: "WalletSignTransactionError", d: "The wallet-side refusal, which is different from an on-chain signature check." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "Blockhash expiry and re-signing", d: "Why refreshing a blockhash changes the message and requires a new signature." }
    ]
  }
];
