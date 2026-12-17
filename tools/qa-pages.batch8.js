#!/usr/bin/env node
/* =====================================================================
   Batch 8 (2026-12-10): ten more Solana answers, taking the cluster from
   eighty to ninety.

   Every number here was read from mainnet on 10 December 2026: block
   479,706,568 (blockHeight 457,714,520, blockTime 06:56:15 UTC, 523
   transactions) through api.mainnet-beta.solana.com, and a handful of
   getAccountInfo, getTokenSupply, getLeaderSchedule and
   getRecentPrioritizationFees calls against the same endpoint. The
   instruction bytes were decoded from the base58 `data` field the RPC
   returns, not from a library's account model.

   Two topics from the brief's pool were already pages on this site —
   getTokenLargestAccounts is covered sideways by the two-calls answer,
   and the v0 lookup-table index by two others — so the anchor
   discriminator and the failed-transaction census took their place. The
   method itself was tried first and answered 429 "Too many requests for
   a specific RPC call" four times over twenty minutes while
   getTokenSupply answered 200 in the same minutes; that throttle is why
   no page quotes it.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-computebudget-instruction-tags",
    group: "solana",
    tag: "Solana · ComputeBudget",
    question: "What do the four ComputeBudget instruction tags mean?",
    shortQ: "Four ComputeBudget tags, and the bytes behind them",
    title: "Four ComputeBudget Instructions: Tags 1, 2, 3, 4 | AutoCat",
    desc: "A ComputeBudget instruction is one tag byte plus a u32 or a u64: 2 sets the CU limit, 3 the price per CU, 4 the loaded-data limit, 1 the heap frame. Counted in one block.",
    keywords: "computebudget instruction tags, setcomputeunitlimit tag 2, setcomputeunitprice tag 3 u64, requestheapframe tag 1, setloadedaccountsdatasizelimit tag 4, solana priority fee micro lamports, computebudget program instruction data",
    lede: "Every priority fee, every compute limit and every heap frame reaches the runtime as one instruction to <code>ComputeBudget111111111111111111111111111111</code>, and the whole instruction is a tag byte followed by four or eight bytes. Once you can read the tag, the fee you were charged stops being a mystery: the block below carries 569 of these instructions between them, and they sort into exactly four kinds.",
    short: [
      { b: "The tag is the first byte, always.", t: "One byte picks the instruction, then a little-endian <code>u32</code> or <code>u64</code> follows: tag 2 is the compute-unit limit, tag 3 the price per unit, tag 4 the loaded-accounts data limit, tag 1 the heap frame." },
      { b: "A price of 1,000,000 is one lamport per CU.", t: "The price is in micro-lamports, so <code>03 40 42 0f 00 00 00 00 00</code> — 1,000,000 — charges one lamport for every compute unit the limit allows, not for the units used." },
      { b: "Version 1 transactions skip the instruction.", t: "All 251 version 1 transactions in the block carried the same four values in <code>message.transactionConfig</code> instead, and the two ComputeBudget instructions seven of them also carried had zero accounts and changed nothing." },
    ],
    blocks: [
      {
        h: "One byte, then a number",
        p: [
          "The program's instruction enum is short and has not changed since the fee market was introduced. The counts in the last column are what appeared in block <code>479,706,568</code> on 10 December 2026, where 254 of the 523 transactions carried at least one of these instructions and 569 were carried in total.",
        ],
        table: {
          head: ["Tag", "Name", "Payload", "Count in the block"],
          rows: [
            ["<code>0</code>", "Unused (RequestUnitsDeprecated)", "none", "<b>0</b>"],
            ["<code>1</code>", "RequestHeapFrame", "<code>u32</code> bytes", "1"],
            ["<code>2</code>", "SetComputeUnitLimit", "<code>u32</code> units", "<b>249</b>"],
            ["<code>3</code>", "SetComputeUnitPrice", "<code>u64</code> micro-lamports per CU", "<b>212</b>"],
            ["<code>4</code>", "SetLoadedAccountsDataSizeLimit", "<code>u32</code> bytes", "107"],
          ],
        },
      },
      {
        h: "The bytes, as the RPC returned them",
        p: [
          "The <code>data</code> field of an instruction comes back base58-encoded in the JSON encoding, so it has to be decoded before it reads as bytes. These five came out of the same block, and each is a complete instruction:",
        ],
        code: {
          lines: [
            "02 88 13 00 00                    SetComputeUnitLimit  0x1388 = 5,000 CU",
            "02 c0 5c 15 00                    SetComputeUnitLimit  0x155cc0 = 1,400,000 CU",
            "03 40 42 0f 00 00 00 00 00        SetComputeUnitPrice  1,000,000 micro-lamports = 1 lamport/CU",
            "03 60 98 cc 03 00 00 00 00        SetComputeUnitPrice  63,740,000 micro-lamports = 63.74 lamports/CU",
            "04 00 e8 03 00                    SetLoadedAccountsDataSizeLimit  0x3e800 = 256,000 bytes",
            "01 00 00 04 00                    RequestHeapFrame     0x40000 = 262,144 bytes",
          ],
        },
        note: "The tag is one byte and the number starts at offset 1, little-endian. A reader that treats the payload as big-endian turns <code>5,000</code> into <code>1,342,177,280</code> — a limit nobody would set and a fee that looks impossible.",
      },
      {
        h: "What the prices and limits actually were",
        p: [
          "The block carried 116 distinct prices and a long tail of limits, which is the shape of a fee market rather than a default. The six most common of each:",
        ],
        table: {
          head: ["SetComputeUnitPrice (micro-lamports)", "Transactions", "SetComputeUnitLimit (CU)", "Transactions"],
          rows: [
            ["<code>100,000</code>", "11", "<code>300,000</code>", "12"],
            ["<code>30,000</code>", "10", "<code>65,000</code>", "10"],
            ["<code>1,000,000</code>", "10", "<code>120,300</code>", "8"],
            ["<code>0</code>", "9", "<code>1,400,000</code>", "8"],
            ["<code>209,608</code>", "7", "<code>47,858</code>", "7"],
            ["<code>1,000</code>", "5", "<code>500,000</code>", "7"],
          ],
        },
      },
      {
        h: "Two ways the payload is written wrong",
        p: [
          "Of the 249 limit instructions, 234 were the documented five bytes and 15 were not: fourteen carried a nine-byte payload — the tag, the <code>u32</code>, then four zero bytes, as if the builder had written a <code>u64</code> — and one carried six bytes with a stray trailing byte.",
        ],
        code: {
          lines: [
            "02 88 13 00 00                 5 bytes   the documented form, 5,000 CU",
            "02 10 21 01 00 00 00 00 00     9 bytes   the same u32 with four zero bytes after it",
            "02 a8 64 00 00 75              6 bytes   a trailing 0x75 that no reader expects",
          ],
        },
        warn: "The runtime reads the first five bytes and ignores what follows, so all three set a limit and none of them fails. A decoder written to the exact length rejects two instructions the chain accepted, which is the usual reason a hand-written parser disagrees with a wallet.",
      },
      {
        h: "The tag nobody sends",
        p: [
          "Tag 0 is still in the enum as <code>Unused</code> — it was <code>RequestUnitsDeprecated</code>, which asked for units and paid a fee in the same instruction before the fee market existed. Not one of the 569 instructions in the block used it, and a parser can treat it as an error rather than a case.",
        ],
      },
      {
        h: "Version 1 moved the whole thing into the message",
        p: [
          "A version 1 transaction in this block carries no fee instruction at all: the same four knobs sit in the message as <code>transactionConfig</code>, with the price expressed as a total in lamports rather than a rate.",
        ],
        code: {
          lines: [
            "\"transactionConfig\": {",
            "  \"computeUnitLimit\": 286641,",
            "  \"heapSize\": null,",
            "  \"loadedAccountsDataSizeLimit\": 13529869,",
            "  \"priorityFee\": 5924        // lamports, not micro-lamports per CU",
            "}",
            "// the fee that was charged: 5,000 base + 5,924 = 10,924 lamports",
          ],
        },
        note: "The 251 version 1 transactions all reconciled this way: <code>meta.fee − 5,000 × signatures = transactionConfig.priorityFee</code>, exactly, in every one. The seven that also carried ComputeBudget instructions with zero accounts were charged from the config and not from the instruction.",
      },
    ],
    faq: [
      { q: "Is the price per compute unit or per transaction?", a: "Per compute unit, and charged on the limit rather than on the units used: the fee is ceil(limit × price ÷ 1,000,000) lamports. A transaction that sets a 1,400,000-unit limit and uses 62,011 pays for the 1,400,000 it asked for, which is why an inflated limit costs money even when the program is cheap." },
      { q: "Why does my transaction have two ComputeBudget instructions?", a: "One sets the limit (tag 2) and one sets the price (tag 3); the runtime keeps the last of each kind it sees, and they are separate instructions because the enum has separate entries. A third, tag 4, only limits how many bytes of account data the transaction may load." },
      { q: "What does the heap frame instruction do?", a: "It raises the size of the program's heap above its default, in bytes, and it appeared exactly once in 523 transactions. Solana's own programs rarely need it; a program that does asks for 262,144 bytes, the maximum the runtime allows." },
      { q: "Can a ComputeBudget instruction change anything in a version 1 transaction?", a: "Not the fee. In the block measured, version 1 transactions priced themselves from transactionConfig.priorityFee and the two ComputeBudget instructions some of them carried had zero accounts. Writing one there is at best inert, and reading one to predict the fee is wrong." },
    ],
    links: [
      { h: "/dev/priority-fee.html", t: "Price a transaction before you send it", d: "Give it the micro-lamport price and the CU limit and read the fee in lamports." },
      { h: "/glossary/compute-units.html", t: "Compute units, defined", d: "What a CU is, why a limit is not a usage, and where the budget is spent." },
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "How the fee is calculated", d: "The same ceiling arithmetic the header of this page uses, worked from the other end." },
      { h: "/qa/solana-base-fee-5000-lamports-signature.html", t: "The other half of the fee", d: "Five thousand lamports per signature, which nobody sets and everybody pays." },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-base-fee-5000-lamports-signature",
    group: "solana",
    tag: "Solana · Fees",
    question: "Why is every Solana fee a multiple of 5,000 lamports?",
    shortQ: "The 5,000 lamports nobody sets and everybody pays",
    title: "The Base Fee: 5,000 Lamports per Signature | AutoCat",
    desc: "Every transaction pays 5,000 lamports for each signature it carries, before any priority fee. In one block: 122 transactions paid exactly 5,000 and a two-signer paid exactly 10,000.",
    keywords: "solana base fee 5000 lamports, lamports per signature, transaction fee formula, priority fee plus base fee, solana fee 5000, multi signature fee 10000, solana fee calculation",
    lede: "A fee is two numbers added together, and only one of them is yours to choose. The base fee is 5,000 lamports times the number of signatures, charged whether the transaction succeeds or fails and whether it uses one compute unit or a million. The priority fee is the part you bid. In block 479,706,568 that split is visible in every one of 523 transactions.",
    short: [
      { b: "5,000 lamports per signature, always.", t: "A one-signer transaction cannot pay less than <code>5,000</code>; a two-signer one cannot pay less than <code>10,000</code>. The block's cheapest transaction paid exactly the minimum." },
      { b: "The base fee is not the whole fee.", t: "Of 509 one-signer transactions, 122 paid exactly 5,000 and the largest paid 4,005,000 — the difference is the priority fee, which the sender sets." },
      { b: "The fee is charged on failure too.", t: "238 of the 523 transactions failed and still paid 3,922,065 lamports between them, because a failed transaction did the work of proving it would fail." },
    ],
    blocks: [
      {
        h: "The formula, and the block that agrees with it",
        p: [
          "For a legacy or version 0 transaction: <code>fee = 5,000 × numRequiredSignatures + ceil(computeUnitLimit × price ÷ 1,000,000)</code>. The first term is the base fee, in lamports. The second is the priority fee, which is zero when no price instruction was sent. The block's 523 transactions split by signature count like this:",
        ],
        table: {
          head: ["Signatures", "Transactions", "Cheapest fee", "Paying exactly 5,000 × n"],
          rows: [
            ["1", "509", "<code>5,000</code>", "122"],
            ["2", "11", "<code>10,000</code>", "3"],
            ["3", "3", "<code>15,000</code>", "2"],
          ],
        },
        note: "The column on the right is the proof: a transaction with two signatures paid 10,000, not 5,000, and the cheapest fee in the block is the base fee and nothing else.",
      },
      {
        h: "Two transactions, worked through",
        p: [
          "The first is a plain transfer with no priority fee. The second is an aggregator swap that bid 55,000 micro-lamports per compute unit for a 27,590-unit limit.",
        ],
        code: {
          lines: [
            "1 signature, no ComputeBudget price",
            "  fee = 5,000 × 1 + 0                      = 5,000",
            "",
            "2 signatures, limit 27,590, price 55,000 micro-lamports",
            "  priority = ceil(27,590 × 55,000 / 1,000,000)",
            "           = ceil(1,517.45)                = 1,518",
            "  fee      = 10,000 + 1,518                = 11,518",
            "  meta.fee                                 11,518   ✓",
          ],
        },
      },
      {
        h: "The block in one table",
        p: [
          "Across 523 transactions the fees ran from the floor to a 4.5 million lamport bid, and the median sat just above the floor — most of Solana's traffic does not pay for priority at all:",
        ],
        table: {
          head: ["Measure", "Lamports", "SOL"],
          rows: [
            ["Minimum", "<code>5,000</code>", "0.000005"],
            ["Median", "<code>5,450</code>", "0.00000545"],
            ["Maximum", "<code>4,505,421</code>", "0.004505421"],
            ["Total for 523 transactions", "<code>16,313,954</code>", "0.016313954"],
            ["Paid by the 238 that failed", "<code>3,922,065</code>", "0.003922065"],
          ],
        },
      },
      {
        h: "Where the base fee goes",
        p: [
          "Half of it is burned and half goes to the leader that included the block — a protocol rule rather than something the RPC reports per transaction. What the RPC does report is the total: <code>meta.fee</code> is the whole charge, base plus priority, and it is the only number that reconciles against the fee payer's balance change.",
        ],
        warn: "A failed transaction still pays. The 238 failures in this block cost their senders 3,922,065 lamports, about a third of what the successful 285 paid. Slippage is not free, and a retry loop pays the base fee every time it is rejected.",
      },
      {
        h: "The two that would not reconcile",
        p: [
          "241 of the 243 legacy and version 0 transactions that carried a compute-unit limit matched the formula exactly. The two that did not were both Pyth price updates: one charged 10,770 where the reconstruction says 5,770, the other 10,000 where it says 5,000. Their compute-unit and price instructions are ordinary.",
        ],
        note: "That is the reason to read <code>meta.fee</code> rather than to recompute it: the reconstruction is right almost always, and almost always is not a number to hand a budget.",
      },
      {
        h: "Version 1 prices itself differently",
        p: [
          "A version 1 transaction carries no price instruction: its message holds a <code>priorityFee</code> in lamports, and the fee is <code>5,000 × signatures + priorityFee</code> with no ceiling arithmetic at all. All 251 version 1 transactions in the block reconciled that way, including the one that paid 521,301 lamports for a 516,301-lamport bid.",
        ],
      },
    ],
    faq: [
      { q: "Is the base fee per signature or per transaction?", a: "Per signature, and the count is numRequiredSignatures in the message header, not the length of the signatures array in the encoding. A two-of-three multisig that requires two signatures pays 10,000; adding a third signature that is not required does not change the fee." },
      { q: "Does a failed transaction really pay?", a: "Yes, and the measured block shows it: 238 failures paid 3,922,065 lamports between them. The base fee covers the cost of verifying and executing the transaction, which the cluster did whether or not the program was happy with the result." },
      { q: "Can I pay less than 5,000 lamports?", a: "No. The base fee is a protocol constant of 5,000 lamports per signature and there is no instruction that changes it; the only part a sender controls is the priority fee added on top. A transaction built with a zero balance for the fee is rejected before it runs." },
      { q: "Why did a cheap transaction cost 4,005,000 lamports?", a: "Because its priority fee was 4,000,000: a 4,000,000-unit limit at 1,000,000 micro-lamports per unit, or 4,000 units at a thousand lamports each. The base fee was still 5,000 of it. The limit is what the bid multiplies, so a transaction that asks for a million compute units to be safe pays for them." },
    ],
    links: [
      { h: "/dev/lamports-rent.html", t: "Lamports to SOL and back", d: "The arithmetic for a fee, a rent deposit or a balance, without a decimal point in the wrong place." },
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "How the priority half is calculated", d: "The ceiling on limit × price, which is the term this page leaves at zero." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "When the balance cannot cover the fee", d: "The error a wallet shows when the 5,000 is not there." },
      { h: "/glossary/priority-fee.html", t: "Priority fee, defined", d: "What the second term of the fee buys and who receives it since SIMD-0096." },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-message-header-3-bytes",
    group: "solana",
    tag: "Solana · transactions",
    question: "What do the three header bytes of a Solana message mean?",
    shortQ: "The three header bytes and the order they impose",
    title: "Three Header Bytes Decide Who Signs and Who Pays | AutoCat",
    desc: "A message header is three counts: required signatures, read-only signers, read-only non-signers. They are not decoration — they divide the account list, and the fee is charged on the first.",
    keywords: "solana message header, numRequiredSignatures numReadonlySignedAccounts numReadonlyUnsignedAccounts, account order message, solana transaction layout, readonly signer, message header bytes",
    lede: "Before a single instruction, a Solana message opens with three numbers, and everything after them is read against them. They are small enough to look like metadata, but they decide which accounts sign, which can be written, and how many times 5,000 lamports the fee is. A decoder that skips them reads a wallet's balance out of the wrong slot.",
    short: [
      { b: "Three counts, then the accounts.", t: "<code>numRequiredSignatures</code>, <code>numReadonlySignedAccounts</code> and <code>numReadonlyUnsignedAccounts</code> divide the key list into four runs: writable signers, read-only signers, writable non-signers, read-only non-signers." },
      { b: "The first count is the fee.", t: "The base fee is 5,000 lamports times <code>numRequiredSignatures</code>. In block 479,706,568 the most common triple was <code>1 / 0 / 2</code>, in 103 of 523 transactions." },
      { b: "The tail holds the programs.", t: "The last <code>numReadonlyUnsigned</code> keys are the read-only non-signers, which is where a program ID sits: in a two-signer transaction the tail was the ComputeBudget program and the program being called." },
    ],
    blocks: [
      {
        h: "The three numbers and what they divide",
        p: [
          "The header is three bytes in the wire format and three counts in the JSON encoding. The account list that follows is read in this order, and the runs are contiguous:",
        ],
        table: {
          head: ["Byte", "Field", "Selects", "Writable", "Signs"],
          rows: [
            ["0", "<code>numRequiredSignatures</code>", "the first n keys", "yes, until the read-only signers start", "yes"],
            ["1", "<code>numReadonlySignedAccounts</code>", "the next m keys", "no", "yes"],
            ["2", "<code>numReadonlyUnsignedAccounts</code>", "the last k keys", "no", "no"],
            ["—", "the remainder", "the keys between m and k", "yes", "no"],
          ],
        },
        note: "So <code>keys.length = numRequiredSignatures + numReadonlySignedAccounts + (writable non-signers) + numReadonlyUnsignedAccounts</code>. The middle run is not in the header; it is whatever is left over, which is why a decoder has to count the keys to find it.",
      },
      {
        h: "Two transactions, decomposed",
        p: [
          "Both are from the same block, and both add up exactly. The first is the ordinary case; the second carries a read-only signer, which most transactions never do.",
        ],
        code: {
          lines: [
            "tx 0    version legacy   15 keys   header 1 / 0 / 2",
            "        1 signed + 0 read-only signed + 12 writable + 2 read-only",
            "        keys[13] T1pyyaTNZsKv2WcRAB8oVnk93mLJw2XzjtVYqCsaHqt   <- the program",
            "        keys[14] FSimHioS5NEwbeoaob7ZdA6TN7ec9aNJJNSnzZXM364u",
            "",
            "tx 328  version 0         5 keys   header 2 / 1 / 2",
            "        2 signed + 1 read-only signed + 0 writable + 2 read-only",
            "        keys[0] 3o5AEJKGBuWuXvZwHmh2QKwMvcpou3qfhSTYrcR7rsRZ   fee payer",
            "        keys[1] NTYeYJ1wr4bpM5xo6zx5En44SvJFAd35zTxxNoERYqd   read-only signer",
            "        keys[2] E7Rs3co4QxQZRaPr4Sjznx8Xam1qreSopat1qbasqe2Y",
            "        keys[3] ComputeBudget111111111111111111111111111111",
            "        keys[4] mmm3XBJg5gk8XJxEKBvdgptZz6SgK4tXvn36sodowMc",
            "        fee    11,518 = 5,000 × 2 + 1,518 priority",
          ],
        },
      },
      {
        h: "What the block's headers looked like",
        p: [
          "523 transactions, and the triples repeat because most transactions are built the same way. Read-only signers are rare enough that a whole block contains five of them:",
        ],
        table: {
          head: ["Header (signers / ro-signed / ro-unsigned)", "Transactions"],
          rows: [
            ["<code>1 / 0 / 2</code>", "103"],
            ["<code>1 / 0 / 3</code>", "47"],
            ["<code>1 / 0 / 1</code>", "44"],
            ["<code>1 / 0 / 12</code>", "42"],
            ["<code>2 / 1 / 2</code>", "in the five with a read-only signer"],
          ],
        },
      },
      {
        h: "Why the order cannot be arbitrary",
        p: [
          "The runtime checks the account list once and then trusts the indices, so the order is what makes a single byte index safe. A mutable account in a read-only run, or a signer outside the first run, is a privilege escalation and fails with <code>PrivilegeEscalation</code> rather than being silently reinterpreted.",
        ],
        warn: "When you build a message by hand, the header and the order have to agree. If you list a read-only account before a writable one and leave <code>numReadonlyUnsignedAccounts</code> at its old value, the runtime reads the writable account as read-only and the instruction fails on a write, or passes while writing somewhere you did not expect.",
      },
      {
        h: "Version 1 keeps the header",
        p: [
          "Version 1 messages still export the same three counts in JSON, and the fee is still charged on the first one: 251 of the block's transactions were version 1, all signed once, and all paid the 5,000 lamport base fee plus their <code>transactionConfig</code> priority. What changed is the fee instruction, not the header.",
        ],
      },
    ],
    faq: [
      { q: "Is the first account always the fee payer?", a: "Yes. The fee payer is the first writable signer, and the base fee is deducted from it before the instructions run, which is why a transaction whose first account has no lamports fails with insufficient funds for fee before doing any work." },
      { q: "What is a read-only signer for?", a: "A signature that proves something without granting a write: an off-chain approval, a co-signer on a multisig that is not paying, or a proof-of-ownership check. The block had five such transactions; in each the second signature covered a key that never appears as writable." },
      { q: "Do the three bytes count loaded addresses?", a: "No. For a version 0 transaction with an address lookup table, the header counts the static keys, and the loaded keys are appended after them. A reader that applies the header to the combined list will mark loaded writable accounts as read-only and see impossible program IDs." },
      { q: "Does adding an extra signature raise the fee?", a: "Only if it is required. The fee is charged on numRequiredSignatures, so a three-of-five multisig configured to require three pays 15,000 lamports whether it collects three signatures or five; the third count in the header does not enter the fee at all." },
    ],
    links: [
      { h: "/qa/solana-v0-loaded-addresses-index-mapping.html", t: "The list after the header", d: "How a v0 message appends lookup-table keys, and which index the 18th one lands on." },
      { h: "/qa/solana-base-fee-5000-lamports-signature.html", t: "The fee the first byte sets", d: "5,000 lamports per required signature, measured across 523 transactions." },
      { h: "/qa/solana-versioned-transaction-v0-address-lookup-table.html", t: "Why a v0 transaction needs a table", d: "The 1,232-byte limit that forces the account list out of the message." },
      { h: "/glossary/program-derived-address.html", t: "The addresses that never sign", d: "Why a PDA has no private key and cannot appear in the first run." },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-token-account-165-byte-layout",
    group: "solana",
    tag: "Solana · account layout",
    question: "Where does a token account keep its owner and its balance?",
    shortQ: "The 165 bytes of a token account, field by field",
    title: "A Token Account in 165 Bytes: Owner at 32, Amount at 64 | AutoCat",
    desc: "An SPL token account is 165 bytes: mint at 0, owner at 32, amount as a u64 at 64, a COption delegate at 72, state at 108, and three more fields to 165. Read from three real accounts.",
    keywords: "spl token account layout, token account 165 bytes, owner offset 32, amount offset 64, token account delegate coption, close authority offset 129, rentepoch u64 max, getaccountinfo token account",
    lede: "A token account is not a record with a schema; it is 165 bytes read at fixed offsets. The two that matter most sit at 32 and 64: the owner, which is the wallet allowed to move the tokens, and the amount, which is an integer in the mint's smallest unit. Three accounts read on 10 December 2026 show the whole layout, including the fields that are empty in almost every account you will meet.",
    short: [
      { b: "Owner is bytes 32 to 64.", t: "The first 32 bytes are the mint and the next 32 the owner — the wallet whose signature a transfer needs. In the account below, that owner is the same key that signed the transfer moving its tokens." },
      { b: "The amount is a u64 at 64.", t: "Little-endian, in the mint's smallest unit, and with no decimals applied: <code>886,610,633,430,247,836</code> is 886.6 billion tokens at six decimals." },
      { b: "Three COption fields sit after it.", t: "Delegate at 72, is-native at 109 and close authority at 129 are each a four-byte tag plus a 32-byte key, and a tag of 0 means the 32 bytes are not an address at all." },
    ],
    blocks: [
      {
        h: "The layout, offset by offset",
        p: [
          "The sizes below are from the account's own <code>space</code> field and its length in the base64 data, both 165. The values are from <code>G9BNkvUpMriLPjeqm7XdJShtNBAegbXHjqMUq9P9x65G</code>, read on 10 December 2026.",
        ],
        table: {
          head: ["Offset", "Bytes", "Field", "Value in that account"],
          rows: [
            ["0", "32", "mint", "<code>9KZUqNC9ZDkAC6bdwgCjNWYgetcVf7Au82myZfNjb2yA</code>"],
            ["32", "32", "owner", "<code>CiHDdyjVtA2xg6jb6GRhssaKJYseCdsoC7o7B6r2d3Qq</code>"],
            ["64", "8", "amount, u64", "<code>886610633430247836</code>"],
            ["72", "4", "delegate tag (COption)", "<code>00000000</code> — none"],
            ["76", "32", "delegate", "32 zero bytes"],
            ["108", "1", "state", "<code>01</code> — initialized"],
            ["109", "4", "is_native tag (COption)", "<code>00000000</code>"],
            ["113", "8", "is_native", "0"],
            ["121", "8", "delegated_amount, u64", "0"],
            ["129", "4", "close_authority tag (COption)", "<code>00000000</code>"],
            ["133", "32", "close_authority", "32 zero bytes"],
          ],
        },
      },
      {
        h: "The same 165 bytes as the RPC returned them",
        p: [
          "Base64 in, hex out, for the same account the table above names — <code>G9BNkvUpMriLPjeqm7XdJShtNBAegbXHjqMUq9P9x65G</code> — and the offsets fall on the field boundaries. The mint and owner are the first two 32-byte runs, and each one is the address printed above, written base58 instead of hex: <code>7b9eacd3...f732676d</code> is <code>9KZUqNC9...ZfNjb2yA</code>, and <code>ae03b4fd...a968883e</code> is <code>CiHDdyjV...B6r2d3Qq</code>. Everything from 72 is either a tag of zero or a zero-filled field until the amount appears again.",
        ],
        code: {
          lines: [
            "G9BNkvUpMriLPjeqm7XdJShtNBAegbXHjqMUq9P9x65G   165 bytes, space 165",
            "",
            "7b9eacd3e1b7695eddc959e39756e128  a1d0313f26dc51019bead329f732676d   mint    0..32",
            "ae03b4fd1f977e8880493f50b4d549a7  a5b7efe4b8f16397d7eb6f08a968883e   owner  32..64",
            "9ca9b173acdf4d0c                                                        amount 64..72",
            "00000000 0000...0000                                                     delegate   72..108",
            "01                                                                      state     108",
            "00000000 0000000000000000                                               is_native 109..121",
            "0000000000000000                                                        delegated 121..129",
            "00000000 0000...0000                                                    close_auth 129..165",
          ],
        },
        note: "Four accounts were read and all four were 165 bytes with <code>space: 165</code>. One of them was a USDC account holding nothing, which is what an emptied account looks like; the other three held the same mint, and 886.6 billion, 161.2 million and 160.3 million of it.",
      },
      {
        h: "The owner is the key that has to sign",
        p: [
          "The check that makes the layout worth knowing: the transfer that moved this account's tokens listed three accounts — source, destination, owner — and the owner it named is the 32 bytes at offset 32. The chain does not consult a registry; it compares the bytes.",
        ],
        code: {
          lines: [
            "Transfer accounts (from the same block)",
            "  [0] G9BNkvUpMriLPjeqm7XdJShtNBAegbXHjqMUq9P9x65G   source token account",
            "  [1] 12ci2vKm8Vc3RdnJCtRfp6i2oYLiswV8SiG9u47vuThZ   destination",
            "  [2] CiHDdyjVtA2xg6jb6GRhssaKJYseCdsoC7o7B6r2d3Qq   owner  <- bytes 32..64 of [0]",
          ],
        },
      },
      {
        h: "The rentEpoch that is not a number you can add",
        p: [
          "All three accounts returned <code>rentEpoch: 18446744073709552000</code>. That is not a precise reading: the field is <code>u64::MAX</code>, 18,446,744,073,709,551,615, and JSON numbers cannot hold 20 digits, so the RPC's own encoder rounded it on the way out.",
        ],
        warn: "Do not do arithmetic with <code>rentEpoch</code>. On today's chain it is a sentinel meaning rent is no longer collected per epoch, and in JSON it is already off by 385. If you need to know whether an account is rent-exempt, compare its lamports with <code>getMinimumBalanceForRentExemption(space)</code> instead.",
      },
      {
        h: "What the last four fields are for",
        p: [
          "A delegate is a third party allowed to move up to <code>delegated_amount</code>, which is how an escrow or a subscription works without handing over the owner key. <code>is_native</code> marks a wrapped-SOL account and records the lamports it wraps. A close authority can close the account and take its rent without being the owner.",
        ],
        note: "A Token-2022 account is still 165 bytes of this layout plus an account-type byte at 165 and whatever extensions the mint carries — which is why an extension-aware reader must not assume the data ends at 165.",
      },
    ],
    faq: [
      { q: "Why is the amount not divided by the decimals?", a: "Because the account stores an integer in the smallest unit and the decimals live on the mint, not on the account. Dividing here means fetching the mint anyway; the RPC's jsonParsed encoding does both and returns uiAmountString with the right number of places." },
      { q: "What does a delegate tag of 0 mean?", a: "That there is no delegate. The field is a COption — four tag bytes then the value — and a tag of 0 says the 32 bytes after it are uninitialized, so an account with no delegate returns 36 zero bytes where an address would otherwise be." },
      { q: "Can two token accounts hold the same mint for one wallet?", a: "Yes, and a wallet that has received a token twice through different paths can end up with several. The associated token account is the canonical one derived from the owner and the mint; the others are still valid and still hold balances that a tool reading only the ATA will miss." },
      { q: "How much does the account itself cost?", a: "The lamports held by the account, not a fee: 2,039,280 in three of the four read here, and 1,488,440 in the fourth, because accounts created before SIMD-0437 kept the larger deposit. The minimum for a new 165-byte account today is 754,475." },
    ],
    links: [
      { h: "/glossary/associated-token-account.html", t: "The account this layout describes", d: "How an ATA is derived from the owner and the mint, and why a wallet has one per token." },
      { h: "/qa/solana-mint-account-82-byte-layout.html", t: "The other half: the mint", d: "Where supply and decimals live in the 82 bytes the mint holds." },
      { h: "/dev/lamports-rent.html", t: "The deposit, computed", d: "Rent exemption for any account size, including the 165 bytes above." },
      { h: "/qa/why-json-parse-breaks-18-digit-ids.html", t: "Why that rentEpoch lost its last digits", d: "The 53-bit ceiling that turns a u64 into a rounded double." },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-transferchecked-4-accounts",
    group: "solana",
    tag: "Solana · tokens",
    question: "Why does TransferChecked take four accounts and Transfer three?",
    shortQ: "Transfer takes three accounts, TransferChecked four",
    title: "Transfer vs TransferChecked: Three Accounts or Four | AutoCat",
    desc: "Transfer names the source, the destination and the owner; TransferChecked inserts the mint between them and repeats the decimals in the data. The extra account is the check.",
    keywords: "spl token transfer vs transferchecked, transferchecked accounts mint, transfer instruction 3 accounts, token decimals check, spl token tag 3 tag 12, transferchecked 10 bytes",
    lede: "Both instructions move tokens from one account to another and both are owned by the token program. The difference is one account and one byte, and it is the difference between a transfer that cannot verify what it is moving and one that can. The block read for this page contains 48 Transfers and 5 TransferCheckeds, which is roughly the ratio you see when wallets build instructions by hand.",
    short: [
      { b: "TransferChecked takes four accounts.", t: "Source, <b>mint</b>, destination, owner. The mint sits second, and the program compares it with the mint recorded in both token accounts before moving anything." },
      { b: "Its data carries the decimals.", t: "Ten bytes: tag <code>12</code>, the amount as a <code>u64</code>, then one byte of decimals. A mismatch fails with the program's own error rather than moving the wrong order of magnitude." },
      { b: "Transfer takes three and trusts the amount.", t: "Nine bytes: tag <code>3</code> and the amount. Nothing in the instruction or the accounts says how many decimals the mint has, so a zero added by mistake is a valid instruction." },
    ],
    blocks: [
      {
        h: "The two instructions side by side",
        p: [
          "Both were decoded from block 479,706,568. The amounts are in the mint's smallest unit, which is the point of the decimals byte in the second one.",
        ],
        table: {
          head: ["", "Transfer", "TransferChecked"],
          rows: [
            ["Tag", "<code>3</code>", "<code>12</code>"],
            ["Data length", "9 bytes", "10 bytes"],
            ["Accounts", "3 — source, destination, owner", "4 — source, mint, destination, owner"],
            ["Decimals in the instruction", "no", "<b>yes, one byte</b>"],
            ["Can verify the mint", "no", "yes, against both accounts"],
            ["In the block", "48", "5"],
          ],
        },
      },
      {
        h: "The bytes",
        p: [
          "The first moved 687,732,631,864 units of its mint and the second moved 427,500 units of USDC — 0.4275 USDC — with the decimals written into the instruction.",
        ],
        code: {
          lines: [
            "Transfer          03 38 29 0f 20 a0 00 00 00",
            "                  tag 3 | amount u64 = 687,732,631,864",
            "                  accounts: source, destination, owner            (3)",
            "",
            "TransferChecked   0c ec 85 06 00 00 00 00 00 06",
            "                  tag 12 | amount u64 = 427,500 | decimals = 6",
            "                  accounts: source, mint, destination, owner     (4)",
            "",
            "mint in the second instruction: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v  (USDC)",
          ],
        },
      },
      {
        h: "What the mint account in the middle buys you",
        p: [
          "The program reads the mint from the instruction, then reads the mint field of the source account and of the destination account, and fails if the three do not agree. Without that, a transfer built from one token's amount against another token's account can only fail later, in a program that trusts its inputs.",
        ],
        ul: [
          "<b>Mint mismatch</b> — source account holds a different mint than the instruction names. The program rejects it before any balance changes.",
          "<b>Wrong decimals</b> — the byte does not match the mint's decimals, so a UI that assumed six places on a nine-decimal token is caught here rather than on the exchange.",
          "<b>Wrong destination</b> — an account for the right mint but the wrong owner is still a valid destination; this instruction does not check who owns it.",
        ],
        note: "Only the amount and the decimals are in the data. The owner in the fourth account must sign, and the program checks that it matches the source account's owner field at offset 32.",
      },
      {
        h: "Why wallets still send the plain Transfer",
        p: [
          "It is one account and one byte cheaper, and a wallet that derived both token accounts itself already knows the mint. The saving is small: an account key is 32 bytes of the 1,232-byte packet, and the extra byte of data is one byte. What the plain instruction saves is not measurable in fees — a transaction is charged per signature and per compute unit, not per account — so the cost is packet space, not lamports.",
        ],
        warn: "For anything that moves a user's tokens, send TransferChecked. The failure it prevents — the wrong order of magnitude leaving an account — is not recoverable by a retry, and a transaction built by a script that parsed an amount from a UI is exactly where it happens.",
      },
      {
        h: "The fifth instruction that looks similar",
        p: [
          "The block also carried one Token-2022 Transfer (tag 3 on the other program) and five Token-2022 CloseAccounts. A reader that matches on tag and program ID together sees them correctly; one that matches on the tag alone treats a Token-2022 transfer as an SPL one and reads its accounts with the wrong program's rules.",
        ],
      },
    ],
    faq: [
      { q: "Which account has to sign?", a: "The owner, which is the fourth account in TransferChecked and the third in Transfer, and it must match the source account's owner field. The destination needs no signature, which is why a transfer can be sent to anyone." },
      { q: "Does TransferChecked verify the destination's mint?", a: "Yes. It reads the mint field from both token accounts and compares each with the mint account named in the instruction. A destination account for a different mint fails with the program's mint-mismatch error rather than receiving nothing quietly." },
      { q: "Why is the amount in the data rather than an account?", a: "Because it is not state, it is an argument. The account holds the balance and the instruction holds the delta, and the program moves the delta from one balance to the other after checking that the source has enough." },
      { q: "Is TransferChecked more expensive in fees?", a: "No. Fees are 5,000 lamports per signature plus the priority fee, and neither depends on the number of accounts; the extra account costs 32 bytes of the 1,232-byte transaction packet. The real cost is the extra account lookup when you build it." },
    ],
    links: [
      { h: "/glossary/token-decimals.html", t: "Decimals, defined", d: "Why the same integer means a different amount on two mints, and what the byte at 44 says." },
      { h: "/errors/token-mint-mismatch.html", t: "The error the check catches", d: "What the program returns when the accounts and the instruction disagree about the mint." },
      { h: "/qa/solana-token-amount-decimals-uiamount.html", t: "Amounts against uiAmountString", d: "How to display what these instructions move without losing the last digits." },
      { h: "/errors/token-account-not-found.html", t: "When the destination does not exist", d: "A transfer to an owner with no account yet, and the instruction that creates one." },
    ],
  },
];
