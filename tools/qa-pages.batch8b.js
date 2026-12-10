#!/usr/bin/env node
/* =====================================================================
   Batch 8b (2026-12-10): the other five Solana answers, taking the
   cluster from eighty-five to ninety.

   Read from mainnet the same day: one block (479,706,568) for the anchor
   discriminators and the failure census, getLeaderSchedule for the epoch
   assignment count, getRecentPrioritizationFees for the fee sample, and
   getBlock with and without maxSupportedTransactionVersion for the
   version 1 answer.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-anchor-instruction-discriminator-8-bytes",
    group: "solana",
    tag: "Solana · Anchor",
    question: "How does an Anchor program know which instruction was called?",
    shortQ: "The eight bytes that name an Anchor instruction",
    title: "Anchor's 8-Byte Instruction Discriminator, Verified | AutoCat",
    desc: "The first eight bytes of Anchor instruction data are sha256(\"global:name\") cut to eight. In one block, three of five distinct prefixes matched a public name exactly.",
    keywords: "anchor instruction discriminator, 8 byte discriminator sha256 global, anchor program instruction data, anchor instruction fallback not found 101, anchor account discriminator, decode anchor instruction",
    lede: "An Anchor program receives an instruction as bytes and has to decide, in the first few of them, which of its functions was meant. It does that with a hash: the first eight bytes of <code>sha256(\"global:\" + name)</code>. Not a table, not an ordinal — which is why the prefix changes when you rename a function, and why a decoder cannot guess it from the payload.",
    short: [
      { b: "Eight bytes, then Borsh arguments.", t: "Everything after the discriminator is the instruction's arguments in Borsh order. The discriminator itself has no length field: it is always the first eight bytes." },
      { b: "It is a hash, so it can be computed.", t: "<code>sha256(\"global:route\")</code> starts <code>e5 17 cb 97 7a e3 ad 2a</code>, and that prefix appeared on 29 instructions in one block — an exact match." },
      { b: "Account data uses the same idea, differently.", t: "An account's discriminator is <code>sha256(\"account:Name\")</code> cut to eight and stored as its first eight bytes, which is why a wrong one fails with 3002 rather than a parse error." },
    ],
    blocks: [
      {
        h: "The derivation, in one line",
        p: [
          "Anchor documents the scheme and it is short enough to reimplement: hash the UTF-8 string <code>global:&lt;snake_case_name&gt;</code> with SHA-256, keep the first eight bytes. Three of the five distinct prefixes in block 479,706,568 matched a known Jupiter v6 name when computed here with Node's crypto module.",
        ],
        code: {
          lines: [
            "const crypto = require(\"node:crypto\");",
            "const d = name => crypto.createHash(\"sha256\").update(\"global:\" + name).digest(\"hex\").slice(0, 16);",
            "",
            "d(\"route\")                      -> e517cb977ae3ad2a",
            "d(\"set_token_ledger\")           -> e455b9704e4f4d02",
            "d(\"route_with_token_ledger\")    -> 96564774a75d0e68",
            "d(\"Route\")                      -> 6a2f8b0e2b2b8d4c   // capital R: a different function",
          ],
        },
      },
      {
        h: "What the block contained",
        p: [
          "Every top-level instruction to <code>JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4</code> in the block was grouped by its first eight bytes. Five distinct prefixes, 61 instructions:",
        ],
        table: {
          head: ["First 8 bytes", "Name it derives from", "Instructions", "Data length"],
          rows: [
            ["<code>e517cb977ae3ad2a</code>", "<code>route</code>", "29", "62–141 bytes"],
            ["<code>bb64facc31c4af14</code>", "not in the public IDL", "23", "62 bytes"],
            ["<code>e455b9704e4f4d02</code>", "<code>set_token_ledger</code>", "4", "8 bytes"],
            ["<code>96564774a75d0e68</code>", "<code>route_with_token_ledger</code>", "4", "36 bytes"],
            ["<code>d19853937cfed8e9</code>", "not in the public IDL", "1", "46 bytes"],
          ],
        },
        note: "The two unmatched prefixes are not a mistake in the hash: they belong to instructions the deployed program accepts but the published IDL does not list, or to a name this page's candidate list did not try. A prefix either matches a name you can compute or it does not — there is no near miss.",
      },
      {
        h: "Why not an instruction index?",
        p: [
          "An ordinal would let a program insert a function in the middle and silently change what every client sends. A hash of the name keeps the encoding stable when the enum grows, at the cost of eight bytes per instruction and one rule: renaming a function breaks every caller.",
        ],
        warn: "That is the failure behind <code>AnchorError ... InstructionFallbackNotFound (101)</code>: the program's dispatch table has no entry for the prefix it received, which means the client sent a name the program does not have — usually an old build of the client against a new build of the program, or the reverse.",
      },
      {
        h: "Reading a route instruction by hand",
        p: [
          "After the eight bytes comes the Borsh argument list in the order the struct declares it. For <code>route</code>, the first byte is the number of swaps in the plan, and the next 32 bytes are the in-amount and the quoted-out amount as <code>u64</code>s:",
        ],
        code: {
          lines: [
            "e5 17 cb 97 7a e3 ad 2a   discriminator: global:route",
            "03                        route_plan length = 3",
            "00 00 00 00 b1 01 64 00   ...",
            "01 7a c0 c7 bd 97 00 00   in_amount   (u64, little-endian)",
            "00 00 00 00 00 00 00 00   quoted_out_amount",
            "...                       slippage_bps (u16), platform_fee_bps (u8)",
          ],
        },
        note: "The payload length is the check that catches a wrong guess: a route instruction is not eight bytes long, and a <code>set_token_ledger</code> one is exactly eight — no arguments at all.",
      },
      {
        h: "The account discriminator is a different string",
        p: [
          "Anchor stores <code>sha256(\"account:&lt;Name&gt;\")[0..8]</code> in the first eight bytes of every account it creates, followed by a version byte. A reader that checks it catches an account of the wrong type before deserializing it, which is what error 3002 reports. Instruction prefixes and account prefixes never collide because the strings differ by one word.",
        ],
      },
    ],
    faq: [
      { q: "Can I decode an Anchor instruction without the IDL?", a: "You can read the discriminator and length without it, and you can match the discriminator against names you guess and hash. You cannot read the arguments reliably, because their order and types come from the program's struct definition rather than from the bytes." },
      { q: "Why does renaming a function break clients?", a: "Because the name is the input to the hash. The program's dispatch table is built from the current names at compile time, so a client still sending the old prefix gets no match and the program returns the instruction-fallback error rather than an argument error." },
      { q: "Is eight bytes enough to avoid a collision?", a: "For a program's own instruction set, yes by a wide margin: a collision needs two of its function names to hash to the same 64-bit prefix. Across the whole ecosystem, two unrelated programs could share a prefix, which is why the discriminator is only meaningful together with the program ID." },
      { q: "What are the zeros after the discriminator in an account?", a: "The account version byte and then the fields. Anchor reserves eight discriminator bytes plus one version byte at the front of an account, so the first field of your struct starts at offset 9, not at 0." },
    ],
    links: [
      { h: "/errors/anchor-instruction-fallback-not-found-101.html", t: "Error 101, explained", d: "The fallback error a mismatched discriminator produces, and how to tell it from a bad argument." },
      { h: "/errors/anchor-account-discriminator-mismatch-3002.html", t: "Error 3002", d: "The account-side check, where the prefix is a different hash of a different string." },
      { h: "/errors/invalid-instruction-data.html", t: "When the payload is the problem", d: "The error that follows a correct discriminator with arguments that do not parse." },
      { h: "/qa/solana-instruction-error-index.html", t: "Which instruction failed", d: "Reading the index in an InstructionError when the failing call is one of five." },
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-getleaderschedule-432000-assignments",
    group: "solana",
    tag: "Solana · epochs",
    question: "Why does getLeaderSchedule return 432,000 slot entries?",
    shortQ: "Why the leader schedule is 432,000 entries long",
    title: "getLeaderSchedule: 627 Validators, 432,000 Slots | AutoCat",
    desc: "The schedule is one entry per slot in the epoch, not one per validator: 627 identities shared 432,000 slots, each in runs of four, and the argument is an epoch number.",
    keywords: "getleaderschedule 432000, solana leader schedule slots per epoch, leader schedule identity, getleaderschedule invalid params current, four consecutive slots leader, solana epoch 432000 slots",
    lede: "The method answers with an object whose keys are validator identities and whose values are slot indices — and the total of those arrays is 432,000, the number of slots in an epoch. It is a timetable, not a ranking: to find who led a slot you scan the arrays, and to find what a validator earned you count four-slot runs.",
    short: [
      { b: "One entry per slot, grouped by leader.", t: "627 identities held 432,000 slot assignments between them on the epoch read here. The array for each identity lists every slot it leads, not a count." },
      { b: "Leaders get four consecutive slots.", t: "A validator's list reads 7900, 7901, 7902, 7903, then 30880 and on — runs of four, one rotation apart, and every count is a multiple of four." },
      { b: "\"current\" is not a valid argument.", t: "Passing the string <code>\"current\"</code> answers <code>-32602</code> with a message about an untagged enum; the epoch is a number or <code>null</code>, and <code>null</code> means the current one." },
    ],
    blocks: [
      {
        h: "The two calls, and why one fails",
        p: [
          "The CLI accepts <code>current</code> as a convenience and turns it into a number before it sends anything. The RPC method takes an epoch or <code>null</code>, so the string reaches the parameter parser and is rejected there:",
        ],
        code: {
          lines: [
            "getLeaderSchedule [\"current\"]",
            "  -> {\"code\":-32602,\"message\":\"Invalid params: data did not match any",
            "      variant of untagged enum RpcLeaderScheduleConfigWrapper.\"}",
            "",
            "getLeaderSchedule [null]",
            "  -> 627 identities, 432,000 slot indices in total",
          ],
        },
      },
      {
        h: "What the schedule looks like",
        p: [
          "The first identity in the response, and the four-slot rhythm that repeats through it. The gap between the end of one run and the start of the next is the rotation, not a random jump:",
        ],
        code: {
          lines: [
            "11AMA4mnNbsrPQeuoNN7uiZVJZtqEzQHrTfa5vnbcjk   116 slots",
            "  7900 7901 7902 7903",
            "  30880 30881 30882 30883",
            "  53860 53861 53862 53863",
            "  ...                                  29 runs of 4 = 116",
            "",
            "627 identities, 432,000 assignments, every count a multiple of 4",
          ],
        },
        note: "432,000 is not a coincidence and not a cap: it is the number of slots in an epoch, and the schedule is one entry for every one of them. A validator's share is its stake's share of the epoch, rounded to whole four-slot runs.",
      },
      {
        h: "The distribution",
        p: [
          "627 identities and 432,000 slots is an average of 689 slots each — 172 runs. The actual distribution is very uneven, because the assignment follows stake:",
        ],
        table: {
          head: ["Slots in the epoch", "Runs of four", "Identities"],
          rows: [
            ["164", "41", "12"],
            ["140", "35", "13"],
            ["100", "25", "12"],
            ["88", "22", "11"],
            ["72", "18", "11"],
            ["56", "14", "12"],
          ],
        },
        warn: "The six rows above cover 71 of the 627 identities. Most validators hold a much smaller share, and a validator with 4 slots is one run in the whole epoch — which is why a single missed block costs it a quarter of its income.",
      },
      {
        h: "What it is good for, and what it is not",
        p: [
          "The schedule is the right source for \"who is due to produce block N\" and for attributing a slot to an operator. It is the wrong source for \"how much did this validator earn\", because a scheduled slot is not a produced block and the schedule is published before the epoch runs.",
        ],
        ul: [
          "<b>Forward use</b> — a wallet or an explorer maps a slot to the identity that was due to produce it, and a missing block to the same identity.",
          "<b>Backward use</b> — a missed-slot study joins the produced blocks against this schedule and counts the difference.",
          "<b>Not a producer list</b> — identities that never land a block still appear, and an identity that lands every block appears with the same 4-slot runs as one that lands none.",
        ],
      },
      {
        h: "The epoch you are asking about",
        p: [
          "With <code>null</code> the answer is the current epoch, and the epoch number comes from <code>getEpochInfo</code>, which also gives <code>slotsInEpoch</code> and <code>slotIndex</code>. Passing an epoch number asks for a future or past one, and a future epoch beyond the schedule horizon returns <code>null</code> rather than an empty object.",
        ],
      },
    ],
    faq: [
      { q: "Why four consecutive slots per leader?", a: "It is a protocol constant (NUM_CONSECUTIVE_LEADER_SLOTS = 4): a leader produces four blocks in a row so that the next leader has time to receive and verify the previous ones. The schedule is built from that granularity, which is why every per-validator count divides by four." },
      { q: "Can I get the schedule for one validator only?", a: "Yes, with the second parameter: <code>[null, { \"identity\": \"&lt;pubkey&gt;\" }]</code> returns just that identity's array. The filter is a convenience on the response, not a different computation, and an identity with no slots in the epoch is absent rather than empty." },
      { q: "Does a scheduled slot mean the validator produced a block?", a: "No. The schedule says who was due. Whether the block exists is a separate question answered by getBlock, and a skipped slot is one where the scheduled leader produced nothing — which getBlockTime reports as a null rather than a time." },
      { q: "How far ahead is the schedule known?", a: "For the current epoch and the next, because the schedule is computed from stake at the epoch boundary. Asking for an epoch beyond that returns null; a client that needs a timetable for next month has to wait for the boundary." },
    ],
    links: [
      { h: "/qa/solana-epochinfo-slotindex-432000.html", t: "Where the 432,000 comes from", d: "getEpochInfo's slotIndex and slotsInEpoch, and how to read progress through an epoch." },
      { h: "/qa/solana-getslot-vs-getblockheight-skipped-slots.html", t: "Slots that produced nothing", d: "Why the slot counter runs ahead of the block height, and by how much in one measured pair." },
      { h: "/dev/timestamp-converter.html", t: "Slots to time", d: "Turn a slot into a timestamp with the 400 ms target the epoch arithmetic assumes." },
      { h: "/glossary/program-derived-address.html", t: "The addresses a leader signs for", d: "What a validator's identity is, and why the vote account is a different key." },
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-getrecentprioritizationfees-zero-median",
    group: "solana",
    tag: "Solana · Fees",
    question: "Why does getRecentPrioritizationFees return mostly zero?",
    shortQ: "Why the fee sample is mostly zero, and what to do with it",
    title: "getRecentPrioritizationFees: 129 of 150 Slots at Zero | AutoCat",
    desc: "A 150-slot sample read 0 in 129 slots, 131,414 micro-lamports at the 90th percentile and 2,791,912 at the top — and the same call returned 150 zeros minutes later.",
    keywords: "getrecentprioritizationfees zero, solana priority fee sample, micro lamports per compute unit, recent prioritization fees percentile, solana fee estimate, prioritization fee median 0",
    lede: "The method answers with 150 slots and one number each, in micro-lamports per compute unit. Two thirds of those numbers are often zero, which makes the median useless and the 90th percentile useful: the distribution is not a price, it is a record of what cleared. The sample below also moved to all zeros within minutes, which is the other thing to know before you build a bid on it.",
    short: [
      { b: "150 slots, one number each.", t: "The response is a list of <code>{ slot, prioritizationFee }</code>, one per slot, covering the most recent 150 slots. There is no percentile and no average: you compute both." },
      { b: "Micro-lamports, not lamports.", t: "A value of <code>131,414</code> is 0.131414 lamports per compute unit. Multiply by a million before adding it to a lamport budget, or the bid comes out a thousand times too small." },
      { b: "Zero is a real answer.", t: "129 of the 150 slots in the sample read 0, because most slots clear without a priority fee — the transactions in block 479,706,568 paid a median of 5,450 lamports, of which 450 was priority." },
    ],
    blocks: [
      {
        h: "The sample, as it came back",
        p: [
          "One call with two accounts passed in, at 06:57 UTC on 10 December 2026, covering slots 479,707,267 to 479,707,416:",
        ],
        code: {
          lines: [
            "getRecentPrioritizationFees [[BONK mint, USDC mint]]",
            "",
            "entries        150        (one per slot, 479,707,267 .. 479,707,416)",
            "zeros          129        (86%)",
            "median              0",
            "90th percentile 131,414   micro-lamports per CU = 0.131414 lamports/CU",
            "maximum       2,791,912   micro-lamports per CU = 2.791912 lamports/CU",
          ],
        },
        note: "Sorted, the list is 129 zeros followed by a short tail. An estimator that takes the mean returns a number no transaction paid, and one that takes the median returns zero — which is why the 90th percentile is the field people actually use.",
      },
      {
        h: "The same call, four minutes later",
        p: [
          "The minutes after the first sample returned 150 entries and every one of them was 0, with the account list and without it. Nothing about the method changed: the window had simply moved to slots where the RPC reported no priority fee at all.",
        ],
        warn: "A single call is a sample of 150 chances, not a price. Treat the output as a floor when it is zero and as a distribution when it is not, and never as a guarantee that a transaction at that price will land.",
      },
      {
        h: "Reading it against what the chain charged",
        p: [
          "The block analysed elsewhere on this site is a useful cross-check, because it has the real fees. Its 523 transactions paid a median of 5,450 lamports and a maximum of 4,505,421 — the priority component of those is up to 4,500,000 lamports for a transaction, while the fee sample's top was 2.79 lamports per CU. Both are true: one is per transaction, the other per unit of budget.",
        ],
        table: {
          head: ["Number", "Unit", "What it describes"],
          rows: [
            ["<code>131,414</code>", "micro-lamports per CU", "the 90th percentile of the slot sample"],
            ["<code>1,000,000</code>", "micro-lamports per CU", "one lamport per unit — a common bid in the block"],
            ["<code>5,450</code>", "lamports per transaction", "the median fee charged in the block"],
            ["<code>4,505,421</code>", "lamports per transaction", "the largest fee charged in the block"],
          ],
        },
      },
      {
        h: "A bid that uses the sample",
        p: [
          "Take the 90th percentile, multiply by the limit the transaction will ask for, and add the base fee. The result is a lamport total, which is the only unit a wallet can show:",
        ],
        code: {
          lines: [
            "const fees = (await rpc(\"getRecentPrioritizationFees\", [[]])).result;",
            "const sorted = fees.map(f => f.prioritizationFee).sort((a, b) => a - b);",
            "const p90 = sorted[Math.floor(sorted.length * 0.9)];    // 131414",
            "",
            "const limit = 200_000;",
            "const priority = Math.ceil(limit * p90 / 1_000_000);    // 26,283 lamports",
            "const total = 5_000 + priority;                          // 31,283 lamports",
          ],
        },
      },
      {
        h: "Why the account parameter exists",
        p: [
          "The method accepts a list of accounts, and the idea is that a fee sample for the accounts your transaction will write is more relevant than a global one, because contention is per account. The response shape does not change: 150 entries either way. In the two calls made here the window was the same 150 slots and both were zero, so the parameter changed nothing that could be measured — but the shape it returns is still 150 slots, not 150 accounts.",
        ],
      },
    ],
    faq: [
      { q: "Is the value per compute unit or per transaction?", a: "Per compute unit, in micro-lamports. To get lamports for your transaction, multiply by the compute-unit limit and divide by a million, then round up; adding the raw value to a lamport total underestimates the bid by six orders of magnitude." },
      { q: "Why is the median zero so often?", a: "Because most transactions clear without any priority fee at all. In the block measured, the median fee was 5,450 lamports against a 5,000 floor, so the typical priority bid was a few hundred lamports — and in many slots the RPC's sample reports nothing above zero." },
      { q: "Can I rely on it for a bot that must land?", a: "No. It describes what cleared, not what will; a block with a 4.5 million lamport bid in it shows how far above the sample the top of the market can sit. Use it as a floor and keep a retry that raises the bid rather than a single fixed number." },
      { q: "Why did the same call return all zeros?", a: "Because the window moved. The method covers the most recent 150 slots, and four minutes is about 600 slots, so the second call was reading a different set of blocks entirely — none of which reported a priority fee to the endpoint." },
    ],
    links: [
      { h: "/dev/priority-fee.html", t: "Turn micro-lamports into lamports", d: "The multiplication, the rounding and the base fee, in one screen." },
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "The arithmetic the bid feeds", d: "Why the limit, not the usage, is what the price multiplies." },
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Sampling without a 429", d: "How to pace read-heavy calls to a public endpoint, which the fee sample is." },
      { h: "/errors/rpc-429-rate-limit.html", t: "When the endpoint says no", d: "The per-method throttle that answers 429 while other methods keep working." },
    ],
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-version1-transaction-config",
    group: "solana",
    tag: "Solana · transactions",
    question: "What is a version 1 Solana transaction?",
    shortQ: "Version 1: the fee moved into the message",
    title: "Version 1 Transactions: 251 of 523 in One Block | AutoCat",
    desc: "Half the transactions in a December 2026 block were version 1: no ComputeBudget instruction, a transactionConfig in the message, and a priorityFee in lamports rather than per unit.",
    keywords: "solana version 1 transaction, transaction version 1 not supported 32015, maxSupportedTransactionVersion 1, transactionConfig priorityFee, compute unit limit in message, solana v1 transaction format",
    lede: "A block read on 10 December 2026 refused to load until the request said it could handle version 1 — and then half its transactions turned out to be version 1. The format is not a small revision: the fee instruction is gone, replaced by four fields inside the message, and a client that only knows version 0 sees the whole block as unsupported rather than as partially new.",
    short: [
      { b: "Version 1 carries its fee in the message.", t: "No <code>ComputeBudget</code> instruction: <code>message.transactionConfig</code> holds <code>computeUnitLimit</code>, <code>heapSize</code>, <code>loadedAccountsDataSizeLimit</code> and <code>priorityFee</code>, the last in lamports." },
      { b: "The fee is base plus that number.", t: "Every one of the 251 version 1 transactions matched <code>meta.fee = 5,000 × signatures + priorityFee</code> exactly — no per-unit ceiling arithmetic at all." },
      { b: "An old request fails on the whole block.", t: "<code>getBlock</code> with <code>maxSupportedTransactionVersion: 0</code> answered <code>-32015</code> for a block that held version 1 transactions, instead of returning the rest." },
    ],
    blocks: [
      {
        h: "The block that would not load",
        p: [
          "The first request for slot 479,706,568 asked for version 0, which is what every client sent for years. The endpoint refused the block outright, and the message names the parameter:",
        ],
        code: {
          lines: [
            "getBlock [479706568, { transactionDetails: \"full\",",
            "                      maxSupportedTransactionVersion: 0 }]",
            "",
            "-> {\"code\":-32015,\"message\":\"Transaction version (1) is not supported by",
            "    the requesting client. Please try the request again with the following",
            "    configuration parameter: \\\"maxSupportedTransactionVersion\\\"\"}",
            "",
            "the same call with maxSupportedTransactionVersion: 1",
            "-> 523 transactions   (legacy 158, version 0 114, version 1 251)",
          ],
        },
      },
      {
        h: "What is inside one",
        p: [
          "The message keeps the three-byte header, the account list and the instruction list, and adds one object. The fee that was charged follows from it, and nothing else does:",
        ],
        code: {
          lines: [
            "\"message\": {",
            "  \"accountKeys\": [ ... ],",
            "  \"header\": { \"numRequiredSignatures\": 1, ... },",
            "  \"instructions\": [ { \"programIdIndex\": 2, \"accounts\": [0,1], \"data\": \"...\" } ],",
            "  \"recentBlockhash\": \"7M4RUPzRNMacqPmeX37VviU1BPNNr2MpjpiTBgkZb99y\",",
            "  \"transactionConfig\": {",
            "    \"computeUnitLimit\": 286641,",
            "    \"heapSize\": null,",
            "    \"loadedAccountsDataSizeLimit\": 13529869,",
            "    \"priorityFee\": 5924",
            "  }",
            "}",
            "",
            "meta.fee 10,924 = 5,000 base + 5,924 priority",
          ],
        },
        note: "<code>priorityFee</code> is lamports for the whole transaction, not micro-lamports per unit: a 516,301 bid on a 516,301-unit limit produced a 521,301 lamport fee, where a version 0 transaction with the same numbers would have paid 5,000 + 516,301 at a price of 1,000,000.",
      },
      {
        h: "The instructions that are still there",
        p: [
          "Seven version 1 transactions in the block also carried ComputeBudget instructions — two each, with no accounts — and were charged from the config regardless. That is the tell that a builder wrote the old way and the runtime ignored it.",
        ],
        table: {
          head: ["Version", "Transactions", "With a ComputeBudget instruction", "With transactionConfig"],
          rows: [
            ["legacy", "158", "137", "0"],
            ["0", "114", "110", "0"],
            ["1", "251", "<b>7</b>", "<b>251</b>"],
          ],
        },
      },
      {
        h: "What a decoder has to change",
        p: [
          "Three things, and they are the three that break quietly rather than loudly:",
        ],
        ul: [
          "<b>The fee source</b> — read <code>transactionConfig.priorityFee</code> when it is present, and do not reconstruct from instructions that are not there.",
          "<b>The version field</b> — <code>version</code> is <code>undefined</code> for legacy, <code>0</code> for version 0 and <code>1</code> for version 1; a check for truthiness treats legacy as 0 and misses the distinction.",
          "<b>The request</b> — <code>maxSupportedTransactionVersion: 1</code> on every getBlock and getTransaction, or the block with a single version 1 transaction is refused whole.",
        ],
        warn: "This is not a matter of a rare transaction. Half of the block — 251 of 523 — was version 1 on the day it was read, so a client that asks for version 0 misses half the chain and reports the fault as a node error.",
      },
      {
        h: "Who is producing them",
        p: [
          "The version 1 transactions in the block were ordinary: swaps through two aggregators, transfers, token-account closes, four of them carrying a memo instruction. Nothing identifies them as special in the instruction list — the difference is entirely in the message wrapper and the fee.",
        ],
      },
    ],
    faq: [
      { q: "Does version 1 replace version 0?", a: "No. All three forms are in the same block: 158 legacy, 114 version 0 and 251 version 1, and a client has to handle whichever arrives. The version field is per transaction, not per slot." },
      { q: "Why is the fee in the message now?", a: "Because the fee is a property of the transaction being signed: putting it in the message means the signer authorises the exact amount, and the runtime does not have to derive it from an instruction whose order relative to the others it had to define." },
      { q: "Is priorityFee per compute unit?", a: "No. It is a total in lamports for the transaction, and the measured block confirms it: every version 1 transaction reconciled as 5,000 × signatures plus that number. Multiplying it by a compute-unit limit overstates the bid by orders of magnitude." },
      { q: "What should maxSupportedTransactionVersion be in a bot?", a: "As high as the client understands, and at least 1. Passing 0 does not degrade gracefully: the whole block or transaction is refused with -32015, including the legacy transactions in it that the client could have read." },
    ],
    links: [
      { h: "/errors/unsupported-transaction-version-32015.html", t: "The -32015 error in full", d: "Every shape of the error, and the parameter that answers it." },
      { h: "/qa/solana-versioned-transaction-v0-address-lookup-table.html", t: "What version 0 added", d: "The address lookup table that made the version field necessary." },
      { h: "/qa/solana-computebudget-instruction-tags.html", t: "The instruction it replaced", d: "The four tags version 0 wrote and version 1 moved into the message." },
      { h: "/qa/solana-base-fee-5000-lamports-signature.html", t: "The base half of the fee", d: "Why 5,000 lamports is still added under the new format." },
    ],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-failed-transaction-census",
    group: "solana",
    tag: "Solana · failures",
    question: "How many Solana transactions in a block actually fail?",
    shortQ: "238 of 523 failed: a block's failure census",
    title: "238 of 523 Transactions Failed in One Block | AutoCat",
    desc: "In block 479,706,568, 45.5% of transactions failed, the top error was slippage 6001 on an aggregator, and the failures still paid 3,922,065 lamports in fees.",
    keywords: "solana failed transaction rate, custom program error 0x1771 6001, solana block failure count, instruction error index, slippage failure rate, jupiter failed transactions",
    lede: "A block is not a list of successes. In the one read for this page, 238 of 523 transactions failed — 45.5% — and the failure is in the metadata of each, with an instruction index and a program error. The census is a better picture of what the chain is doing than any success count, because the failures are where the slippage, the stale quotes and the exhausted budgets go.",
    short: [
      { b: "45.5% failed in one block.", t: "238 of 523 transactions carried a non-empty <code>meta.err</code>. The version 1 transactions failed most often — 126 of 251 — and the legacy ones least, 69 of 158." },
      { b: "Slippage is the top error.", t: "<code>InstructionError[1] { Custom: 6001 }</code> appeared 31 times, and the code appears 62 times anywhere in the block. The program's log spells it <code>0x1771</code>, which is the same number." },
      { b: "A failure still pays.", t: "The 238 failed transactions paid 3,922,065 lamports between them, about a third of the block's total fees. A retry loop is not free: it pays 5,000 lamports per signature every time." },
    ],
    blocks: [
      {
        h: "The census",
        p: [
          "Block 479,706,568, 523 transactions, counted by the error in <code>meta.err</code>. The index in an <code>InstructionError</code> is the position of the instruction that failed, and the program named below is the one at that index:",
        ],
        table: {
          head: ["Error", "Count", "What it was"],
          rows: [
            ["<code>[1, {Custom: 6001}]</code>", "31", "slippage, from an aggregator route"],
            ["<code>[4, {Custom: 6003}]</code>", "16", "a program's own check, four instructions in"],
            ["<code>[0, {Custom: 56}]</code>", "14", "a program's own check on the first call"],
            ["<code>[3, {Custom: 6001}]</code>", "13", "slippage again, deeper in the call"],
            ["<code>[0, {Custom: 7113}]</code>", "12", "another program's code 7113"],
            ["<code>[4, {Custom: 7}]</code>", "10", "code 7"],
            ["<code>[4, {Custom: 100}]</code>", "10", "code 100"],
            ["<code>[4, ComputationalBudgetExceeded]</code>", "8", "the compute limit ran out"],
          ],
        },
        note: "That is eight kinds out of far more: 238 failures spread over a long tail of custom codes. The one thing every row has in common is the shape — an index and a code — not the cause.",
      },
      {
        h: "By transaction version",
        p: [
          "The failure rate is not the same across the three formats, which matters if you are reading a sample of one kind:",
        ],
        table: {
          head: ["Version", "Transactions", "Failed", "Failure rate"],
          rows: [
            ["legacy", "158", "69", "43.7%"],
            ["0", "114", "43", "37.7%"],
            ["1", "251", "126", "50.2%"],
          ],
        },
      },
      {
        h: "One failure, read from the log",
        p: [
          "The metadata of a failed transaction holds the index, the code and the program's own log lines. This one failed on its fourth instruction with 6001, and the log says the same thing in hex:",
        ],
        code: {
          lines: [
            "signature 2JJidYQGEzHyYddWiSGQcDmumpatPswPH2oEua1KNrnxpz7yopjKDj6y9WnWJzSLb8xjeczRimdvJmAuDfaGMyuo",
            "meta.err  {\"InstructionError\":[3,{\"Custom\":6001}]}",
            "log       Program L2TExMFKdjpN9kozasaurPirfHy9P8sbXoAN1qA3S95 failed: custom program error: 0x1771",
            "",
            "0x1771 = 6001   the slippage tolerance was exceeded",
          ],
        },
      },
      {
        h: "The programs that failed most",
        p: [
          "Attributing each failure to the program at the failing index gives a short list. It is not a ranking of bad programs — these are the programs doing the most work, and the work is competitive:",
        ],
        code: {
          lines: [
            "JUP6LkbZbjS1jKKwapdHNy74zcZ3tLUZoi5QNyVTaV4   50 failures",
            "6KZqtwtRGfu2nHgJGr5wUnC9aPMztNvFeVNGEfKMNdqA   40",
            "L2TExMFKdjpN9kozasaurPirfHy9P8sbXoAN1qA3S95   15",
            "BiSoNHVpsVZW2F7rx2eQ59yQwKxzU5NvBcmKshCSUypi   13",
            "whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc    12",
          ],
        },
      },
      {
        h: "What the number means for a reader",
        p: [
          "A 45% failure rate is not a sick chain; it is a chain where most traffic is an attempt to arbitrage or to swap through a quote that expires in a few hundred milliseconds. The successful 285 transactions are the ones whose quote held.",
        ],
        warn: "Do not compute volume or activity from a block by counting transactions. Counting 523 as 523 events overstates what happened by the failure rate, and counting fees as revenue for the sender's intent inverts it: the failures are the cost of trying.",
      },
    ],
    faq: [
      { q: "Is a 45% failure rate normal?", a: "For a block with this much aggregator traffic, yes. The rate is a property of what is being attempted rather than of the health of the cluster, and it swings with the number of competing swaps in flight — a block with fewer quotes held open would show a lower one." },
      { q: "Does a failed transaction change any balances?", a: "Only the fee payer's, for the fee. The instructions are rolled back, so a failed swap leaves the token accounts as they were; the 5,000 lamports per signature plus the priority fee are gone." },
      { q: "How do I tell my transaction failed rather than did not land?", a: "A landed-and-failed transaction has a signature you can fetch with getTransaction and a non-null meta.err. A transaction that never landed has no signature in any block, and getSignatureStatuses returns null for it — the two look the same in a wallet and are different bugs." },
      { q: "Why is the error a number and not a message?", a: "Because the program defines its own codes and the runtime only knows them as numbers; the text lives in the program's source. The log line carries the same number in hex, which is how 6001 and 0x1771 are recognised as one thing." },
    ],
    links: [
      { h: "/errors/slippage-tolerance-exceeded-6001.html", t: "6001, in detail", d: "The most common failure in the block, and the two ways a quote can move past the tolerance." },
      { h: "/qa/solana-instruction-error-index.html", t: "Reading the index", d: "Why the number in the bracket is the instruction and not the account." },
      { h: "/errors/compute-budget-exceeded.html", t: "The eighth error", d: "What ComputationalBudgetExceeded means and how much limit to add." },
      { h: "/qa/solana-base-fee-5000-lamports-signature.html", t: "What a failure costs", d: "The base fee every attempt pays, measured on the same block." },
    ],
  },
];
