#!/usr/bin/env node
/* =====================================================================
   Batch 3 of the /qa/ cluster: the fee comparison, the simulation
   disagreement and the program-account scan. Same shape and rules as
   tools/qa-pages.batch2.js; the numbers are from 10 December 2026 and
   every Solana figure was read from a public RPC that day.
   ===================================================================== */
"use strict";

const PAGES = [

  /* ================================================================ S6 */
  {
    slug: "solana-jito-tip-vs-priority-fee",
    group: "solana",
    tag: "Solana · fees",
    question: "Do I need a Jito tip, a priority fee, or both?",
    shortQ: "Jito tip and priority fee, compared",
    title: "Jito Tip vs Priority Fee: Which One, and When | AutoCat",
    desc: "A tip is a transfer inside the transaction; a priority fee is part of the fee. Jito enforces a 1,000-lamport minimum, runs its auction in 50 ms ticks, and the eight tip accounts are readable.",
    keywords: "jito tip vs priority fee, jito bundle tip, solana priority fee, jito tip accounts, minimum tip 1000 lamports, jito bundle not landed",
    lede: "Both payments make a transaction more likely to land, and they go to different places by different routes. A priority fee is part of the transaction's fee and the leader collects it; a Jito tip is a SOL transfer inside the transaction, addressed to one of eight accounts, and it is what the block engine's auction measures.",
    short: [
      { b: "A priority fee is a fee.", t: "It is computed from the compute-unit price and the limit you set, and it is paid by any transaction that gets included in a block — no block engine involved." },
      { b: "A tip is a transfer.", t: "It is an instruction that moves SOL to one of eight Jito tip accounts, and Jito's minimum for a bundle is 1,000 lamports; its auction ranks bundles by tip per compute unit." },
      { b: "A swap that needs both needs both.", t: "The priority fee buys inclusion in a block and the tip buys selection in the auction, so a bundle with a tip and no fee still competes — just not on the same axis." }
    ],
    blocks: [
      { h: "The eight accounts, read from the chain", p: [
        "A tip has to go to one of eight fixed addresses, which <code>getTipAccounts</code> returns. They are ordinary accounts and reading them is a single call — here are their balances and their owner on 10 December 2026:"
      ], code: { lines: [
        "getMultipleAccounts([ …the eight tip accounts… ], { encoding: \"base64\" })",
        "",
        "96gYZGLnJYVFmbjzopPSU6QiEV5fGqZNyN9nmNhvrZU5   369,928 lamports   owner T1pyya…",
        "HFqU5x63VTqvQss8hp11i4wVV8bD44PvwucfZ2bU7gRe   350,200 lamports   owner T1pyya…",
        "Cw8CFyM9FkoMi7K7Crf6HNQqf4uEMzpKw6QNghXLvLkY   360,200 lamports   owner T1pyya…",
        "ADaUMid9yfUytqMBgopwjb2DTLSokTSzL1zt6iGPaS49   352,200 lamports   owner T1pyya…",
        "DfXygSm4jCyNCybVYYK6DwvWqjKee8pbDmJGcLWNDXjh   353,920 lamports   owner T1pyya…",
        "ADuUkR4vqLUMWXxW9gh6D6L8pMSawimctcNZ5pGwDcEt   351,844 lamports   owner T1pyya…",
        "DttWaMuVvTiduZRnguLF7jNxTgiMBZ1hyAumKUiL2KRL   358,011 lamports   owner T1pyya…",
        "3AVi9Tg9Uo68tJfuvoKvqKNWKkC5wPdSSdeBnizKZ6jT   366,092 lamports   owner T1pyya…"
      ] }, note: "All eight are owned by one program, <code>T1pyya…</code>, and hold eight bytes of data rather than being plain system accounts. That is what makes a transfer to one of them recognisable: the destination and its owner are both fixed and do not change between bundles." },
      { h: "What the two payments buy", table: {
        head: ["", "Priority fee", "Jito tip"],
        rows: [
          ["What it is", "a fee, priced per compute unit", "a SOL transfer instruction"],
          ["Who receives it", "the leader that includes the block", "one of eight tip accounts, read by the block engine"],
          ["Minimum", "no floor, zero is valid", "1,000 lamports for a bundle"],
          ["What it competes on", "fee per compute unit inside a block", "tip per compute unit inside a 50 ms auction"],
          ["Paid if the transaction never lands", "no", "no"],
          ["Paid if the instruction reverts", "yes, for an included transaction", "only if that transaction landed"]
        ]
      }, p: [
        "The last two rows are why the question keeps coming back. Neither payment is a guarantee and neither is refunded because the trade did not work: the fee is the price of being included and the tip is the price of being selected."
      ] },
      { h: "What a bundle promises, and what it does not", p: [
        "A bundle is up to five transactions that execute in order, in one slot, all or nothing: if any transaction in it fails, none of them is committed. Jito's documentation states that a tip is required for a bundle to be considered and that the auction runs in 50 ms ticks, ranking bundles by requested tip per compute unit."
      ], code: { lines: [
        "sendBundle([tx1, tx2], { encoding: \"base64\" })   // maximum of five",
        "// -> a bundle id: the SHA-256 of the bundle's signatures",
        "getBundleStatuses([bundleId])                      // null until it lands",
        "",
        "sendTransaction(tx, { encoding: \"base64\", bundleOnly: true })  // a one-transaction bundle"
      ] }, warn: "A bundle that does not win the auction does not exist as far as the chain is concerned, and nothing retries its transactions for you. If the same bytes are also sent through the ordinary path they can land on their own — and then the tip inside them executes, because it is part of the transaction rather than a separate conditional payment." },
      { h: "Choosing, in practice", ul: [
        "<b>An ordinary transfer or a mint.</b> A priority fee is enough: there is no auction to enter and no ordering to protect.",
        "<b>A swap where being late is the risk.</b> Both: the fee for the block, the tip for the bundle lane. The tip is small next to the slippage of a bad fill.",
        "<b>A transaction that must not be front-run.</b> The bundle path is the point — atomic ordering inside one slot is what a tip buys, and a priority fee alone cannot promise it.",
        "<b>A failed simulation and a low tip.</b> The tip is not the problem. A transaction that fails inside a bundle fails the same way outside one."
      ] },
      { h: "The numbers a fee leaves behind", p: [
        "Three measured transactions from the same quiet hour. The base fee is 5,000 lamports per signature, so whatever is left over is the priority part:"
      ], table: {
        head: ["Transaction", "Signatures", "Compute used", "Fee", "Priority part"],
        rows: [
          ["two-signature routed swap", "2", "171,102", "12,377", "2,377"],
          ["one-signature swap", "1", "106,268", "9,165", "4,165"],
          ["one-signature transfer", "1", "76,205", "15,000", "10,000"]
        ]
      }, p: [
        "Read the middle column with care: the compute a transaction uses is not what the priority fee is charged on. The charge is the price you set multiplied by the limit you set, which is why a generous limit costs more than the work it covers — a point the priority-fee pages make with the formula."
      ] }
    ],
    faq: [
      { q: "Can I replace a priority fee with a bigger tip?", a: "Up to a point, and only on the bundle path. A tip is what the block engine's auction measures, so a large tip in a bundle competes there; a transaction that goes through the ordinary path never sees that auction, and only the priority fee matters to the leader that includes it." },
      { q: "What is the smallest tip that works?", a: "Jito enforces 1,000 lamports as the minimum for a bundle, and says in the same paragraph that the minimum is often not enough during high demand. The floor is a floor; the clearing price is whatever the auction decides at that tick." },
      { q: "Do I get the tip back if the bundle does not land?", a: "There is nothing to get back: the tip is a transfer inside the transaction, so it only moves if the transaction is committed. A bundle that loses the auction leaves the chain unchanged, and no fee is charged for a transaction that never landed." },
      { q: "Why did my bundle never appear?", a: "The usual reasons are a tip under the floor, a transaction that failed inside the bundle (all or nothing), or a bundle that lost the auction. getBundleStatuses returns null until it lands, so a null is not proof of failure either — check the slot status and the tip you bid." },
      { q: "Does Jito see my transaction before it lands?", a: "Yes. A bundle is sent to the block engine, which relays it to the leader. That is the trade: the engine can order it, and it also sees it. A transaction you would not show a third party belongs on the ordinary path with a priority fee." }
    ],
    links: [
      { h: "/guides/solana-jito-mev-protection-guide.html", t: "MEV protection, end to end", d: "What a bundle protects against, which transfers are exposed without one, and how ordering inside a slot is decided." },
      { h: "/qa/solana-priority-fee-to-validator-simd-0096.html", t: "Who keeps the priority fee", d: "Where the fee goes since SIMD-0096 and what is still burned — the other half of this comparison." },
      { h: "/errors/jito-bundle-not-landed.html", t: "Bundle not landed", d: "The three reasons a bundle disappears between the block engine and the block, and what to log before retrying." }
    ]
  },

  /* ================================================================ S7 */
  {
    slug: "solana-simulate-transaction-passes-onchain-fails",
    group: "solana",
    tag: "Solana · simulation",
    question: "Why does a simulation pass when the same transaction fails on-chain?",
    shortQ: "Why a simulation disagrees with the chain",
    title: "Why simulateTransaction Disagrees With the Chain | AutoCat",
    desc: "A landed transaction replayed a minute later simulated to Custom 6024 with 16,464 CU where it had used 60,863. A simulation runs against today's state, which is why it can be right and wrong.",
    keywords: "simulateTransaction, transaction simulation failed, custom program error 6024, solana simulate vs send, unitsConsumed, sigVerify false",
    lede: "simulateTransaction runs your instructions against the accounts as they are at that moment and reports what would happen if they ran now. It is the most useful check a client has, and it is not a promise: the state it read is already a block old, and the transaction you send will execute against a later one.",
    short: [
      { b: "A simulation is a rehearsal against current state.", t: "The runtime executes the message on today's accounts and returns the result, with no fee and no commitment — nothing it does is written anywhere." },
      { b: "State moves between the rehearsal and the show.", t: "A pool balance or an account's owner can change in the slots between your simulation and your send, and the same bytes then fail for a reason the simulation never saw." },
      { b: "Two flags change what is being tested.", t: "replaceRecentBlockhash hides an expired blockhash and sigVerify: false skips the signature check, so both can turn a failure the chain would report into a passing simulation." }
    ],
    blocks: [
      { h: "The replay that shows both sides", p: [
        "This transaction landed at slot 479,687,399 on 10 December 2026 with no error, consuming 60,863 compute units and paying 11,116 lamports. Re-simulating the identical bytes minutes later gave a failure, and the reason is the state, not the bytes:"
      ], code: { lines: [
        "// the landed run, read back from the block",
        "getTransaction(sig, { encoding: \"jsonParsed\", maxSupportedTransactionVersion: 1 })",
        "// { err: null, meta: { computeUnitsConsumed: 60,863, fee: 11,116 } }",
        "",
        "// the same bytes, simulated again with a fresh blockhash",
        "simulateTransaction(b64(sig), { sigVerify: false, replaceRecentBlockhash: true })",
        "// { err: { InstructionError: [3, { Custom: 6024 }] },",
        "//   unitsConsumed: 16,464,",
        "//   logs: [ \"Program log: Instruction: RouteV2\",",
        "//           \"Program JUP6LkbZ… consumed 1145 of 73932 compute units\",",
        "//           \"Program JUP6LkbZ… failed: custom program error: 0x1788\" ] }"
      ] }, note: "0x1788 is 6024 in decimal, and the failure is at instruction 3 of a route that had filled a minute earlier. The pool moved, the quote the transaction carried was no longer executable at its limit, and the router said so. Nothing about the signed bytes had changed." },
      { h: "The same bytes, without a fresh blockhash", code: { lines: [
        "simulateTransaction(b64(sig), { sigVerify: false, replaceRecentBlockhash: false })",
        "// { err: \"BlockhashNotFound\", logs: [] }"
      ] }, p: [
        "That is the second half of the confusion. A transaction older than 150 blocks cannot be simulated at all unless the hash is replaced, because the simulation walks the same expiry check the validator would. If your tool replaces the hash by default, a dead transaction looks alive."
      ] },
      { h: "Five reasons a simulation and the chain disagree", ol: [
        "<b>The state it read is gone.</b> The most common one by far: a price, a pool reserve or an authority changed between the rehearsal and the block that included the transaction.",
        "<b>The blockhash expired in between.</b> The simulation replaced it, the send did not, and the node answers BlockhashNotFound within a minute of the rehearsal.",
        "<b>The signatures were skipped.</b> With <code>sigVerify: false</code> a message with a missing or wrong signer simulates cleanly and fails the moment the leader checks it — which is exactly the class of bug the flag was added to help you find in the instructions.",
        "<b>The compute limit differs.</b> A simulation without a compute-budget instruction runs under the maximum budget; the real transaction carries the limit you set, and a limit under what the program needs ends in ComputeBudgetExceeded.",
        "<b>The account list differs.</b> A re-signed transaction with a different fee payer, a different writable set or a lookup table that changed produces a different message — so the simulation you ran was of another transaction."
      ] },
      { h: "unitsConsumed is not the cost", p: [
        "The replay above reports 16,464 compute units against the 60,863 the landed run used, and neither number is the price of the transaction. A simulation that fails at instruction 3 stops early, so its unit count describes only the instructions it reached. The fee is charged on the limit you set, not on either number:"
      ], table: {
        head: ["Number", "What it counts", "Where it comes from"],
        rows: [
          ["unitsConsumed (simulation)", "compute the rehearsal reached", "simulateTransaction, may stop at an error"],
          ["computeUnitsConsumed (landed)", "compute the real run used", "getTransaction meta"],
          ["the fee's compute part", "price × limit, whether used or not", "the compute-budget instruction you sent"]
        ]
      }, p: [
        "So a simulation is a good check of the instruction and account wiring, and a poor predictor of the exact cost. Use it to find an error before you sign; read the block afterwards for what it cost."
      ] },
      { h: "What to do with the answer", ul: [
        "<b>Read the logs, not just err.</b> The failing instruction index and the program's own message are in <code>logs</code>; <code>err</code> alone sends you looking in the wrong place.",
        "<b>Simulate the bytes you will send.</b> Same message, same payer, same limit — a simulation of a differently-built message tests a different transaction.",
        "<b>Treat a pass as \"not obviously wrong\".</b> The state will move; that is what slippage limits, refreshed quotes and a retry loop are for.",
        "<b>Never treat a fail as final.</b> A quote that had expired by the time you simulated can be rebuilt; the replay above failed for a reason that did not exist when it landed."
      ], warn: "The dangerous direction is a simulation that passes because it is not testing what you think. Write down which encoding, which commitment and which flags you used, so a pass can be read later as evidence of something specific." }
    ],
    faq: [
      { q: "Does a simulation cost anything?", a: "No. It returns a result and writes nothing, so no fee is charged and no account changes. That is also why it cannot reserve a price or hold a slot in a pool: the state it saw is free for anyone else to change a moment later." },
      { q: "Why does the simulation succeed and the sent transaction fail with slippage?", a: "Because the pool state changed between the two. The simulation quoted the reserves at simulation time; by the time the transaction executed, the price had moved past the limit the transaction carried. A tighter retry loop or a wider limit changes the size of the window, not its existence." },
      { q: "Should I set replaceRecentBlockhash to true?", a: "Only when you are testing old bytes on purpose. For a transaction you are about to send, set it to false so an expired blockhash is reported rather than hidden — that is a real failure the chain would report right after you." },
      { q: "What does sigVerify: false actually skip?", a: "The signature check. The message is still decoded and the instructions still run, which is why it is useful for testing a client that has not signed yet — and why it cannot tell you whether the signatures you are about to send are the right ones." },
      { q: "Is a simulation of the same transaction deterministic?", a: "In the same slot against the same state, yes. Against a later slot, no, and that is the whole answer: the inputs include account state that other transactions change every few hundred milliseconds." }
    ],
    links: [
      { h: "/errors/transaction-simulation-failed.html", t: "Transaction simulation failed", d: "The wallet's version of this message, which part of it is the program's own error, and where the real cause is printed." },
      { h: "/errors/custom-program-error-0x1770.html", t: "Custom program errors, decoded", d: "How 0x1788 becomes 6024 becomes a plain sentence — the same conversion this page used." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "The blockhash that expired", d: "Why the same replay reports BlockhashNotFound when the hash is not replaced, and how long you have." }
    ]
  },

  /* ================================================================ S8 */
  {
    slug: "solana-getprogramaccounts-dataslice-memcmp",
    group: "solana",
    tag: "Solana · RPC",
    question: "Why does getProgramAccounts return half a gigabyte?",
    shortQ: "Why getProgramAccounts is so large, and the fix",
    title: "Why getProgramAccounts Blows Up, and What dataSlice Does | AutoCat",
    desc: "One scan of a popular mint exceeded Node's 512 MB string limit and the endpoint then answered 413 for every retry. dataSlice, memcmp and dataSize are what keep the reply small enough to use.",
    keywords: "getProgramAccounts, gpa solana, dataSlice memcmp, solana 413 data allowance, getProgramAccounts timeout, getTokenAccountsByOwner, account scan",
    lede: "getProgramAccounts is the one Solana call that can answer with every account a program owns, and the answer is measured in hundreds of megabytes long before it is measured in rows. The filters exist to shrink that answer before it leaves the node: dataSize picks a shape, memcmp picks a value, and dataSlice throws away the bytes you were never going to read.",
    short: [
      { b: "The reply is the problem, not the query.", t: "An unfiltered scan returns every account of a program; for the token program that is millions of accounts, and the client is the part that dies first." },
      { b: "Filter on the node, not in your loop.", t: "dataSize and memcmp are applied before the accounts are serialised, so a filtered scan returns tens of rows instead of millions." },
      { b: "dataSlice trims each row.", t: "A token account is 165 bytes but a screen usually needs the first 72 — mint, owner and amount — and asking for those three fields cuts the reply by more than half." }
    ],
    blocks: [
      { h: "What the call did", p: [
        "This is a scan for one mint's token accounts, filtered to the 165-byte account shape and asking for only the first 32 bytes of each. The reply was larger than the largest string Node can hold, and every retry after it was refused:"
      ], code: { lines: [
        "getProgramAccounts(\"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA\", {",
        "  encoding: \"base64\",",
        "  filters: [{ dataSize: 165 }, { memcmp: { offset: 0, bytes: \"DezXAZ8z…B263\" } }],",
        "  dataSlice: { offset: 0, length: 32 }",
        "})",
        "",
        "// Error: Cannot create a string longer than 0x1fffffe8 characters   (512 MB)",
        "// then, on every retry:",
        "// { code: 413, message: \"You have used your data allowance\" }"
      ] }, warn: "Both failures are worth separating. The first is the client: Node cannot hold a 512 MB response as one string, so the SDK throws before any row is parsed. The second is the endpoint: a public RPC caps how much account data one address may pull in a period, and answers 413 rather than a shortened list." },
      { h: "Why one million rows is 350 megabytes", p: [
        "The arithmetic is boring and it explains everything. JSON is a text format, base64 inflates 3 bytes into 4, and every row carries its address and its own object:"
      ], table: {
        head: ["Part of one row", "Bytes"],
        rows: [
          ["the 32-byte address, in base58", "44"],
          ["165 bytes of account data, in base64", "220"],
          ["the JSON keys, quotes and braces", "≈ 90"],
          ["one row", "≈ 354"],
          ["1,000,000 rows", "≈ 354 MB"]
        ]
      }, p: [
        "That is for the full account. With <code>dataSlice: { offset: 0, length: 32 }</code> the data part falls from 220 characters to 44, so the same million rows are about 178 MB — a big cut that is still far too much. The filter, not the slice, is what makes a scan usable."
      ] },
      { h: "Filtering before anything is serialised", p: [
        "Both filters run on the account bytes on the node. <code>dataSize: 165</code> keeps the token-account shape and drops mints, multisigs and every other account the program owns; <code>memcmp</code> compares the raw bytes at an offset with the bytes you name — a base58 string, decoded by the node, not a string comparison:"
      ], code: { lines: [
        "// a token account's layout, and the offsets worth filtering on",
        "0    mint              32 bytes",
        "32   owner             32 bytes",
        "64   amount             8 bytes",
        "72   delegate          COption<Pubkey>",
        "108  state              1 byte    (1 = initialized)",
        "109  isNative           COption<u64>",
        "",
        "filters: [",
        "  { dataSize: 165 },                                  // shape",
        "  { memcmp: { offset: 0,  bytes: mint  } },            // this mint",
        "  { memcmp: { offset: 32, bytes: owner } },            // this owner",
        "  { memcmp: { offset: 108, bytes: base58(\"01\") } }     // initialized only"
      ] }, note: "<code>bytes</code> takes base58 text, so a two-byte comparison is written as the base58 of those two bytes — <code>0x01</code> alone is <code>2</code> in base58. The list is capped at four filters and every one of them is applied to every candidate account, so the cheapest, most selective filter goes first." },
      { h: "dataSlice: the fields you actually read", p: [
        "A token account is 165 bytes and most readers use three fields. Asking for <code>{ offset: 0, length: 72 }</code> returns mint, owner and amount exactly, and the rest — the delegate option, the state byte, the native flag, the close authority — never leaves the node:"
      ], code: { lines: [
        "dataSlice: { offset: 0, length: 72 }   // mint + owner + amount",
        "// 72 bytes instead of 165: 96 base64 characters instead of 220",
        "",
        "dataSlice: { offset: 64, length: 8 }   // the amount alone",
        "// for a balance sweep where the address came from somewhere else"
      ] }, p: [
        "The slice does not change the row count, so it is never a substitute for a filter. It is what you use once the filter has done its work, and it is also a way to make reasoning about a reply possible: 72 bytes per row can be parsed with a fixed offset instead of a layout you have to remember."
      ] },
      { h: "The route that does not scan at all", p: [
        "When the question is \"what does this wallet hold\", there is an indexed call for it. <code>getTokenAccountsByOwner</code> returns the accounts of one owner, optionally for one mint, and the node answers it from an index rather than by walking the program:"
      ], code: { lines: [
        "getTokenAccountsByOwner(owner, { mint }, { encoding: \"jsonParsed\" })",
        "getTokenAccountsByOwner(owner, { programId: \"Tokenkeg…\" }, { encoding: \"jsonParsed\" })",
        "",
        "getProgramAccounts(TOKEN, { filters: [ … ] })   // walks the program"
      ] }, ul: [
        "<b>One wallet, one mint.</b> <code>getTokenAccountsByOwner</code> with a mint filter — exact, small and fast.",
        "<b>One wallet, every token.</b> <code>getTokenAccountsByOwner</code> with the program id.",
        "<b>Every holder of a mint.</b> A filtered <code>getProgramAccounts</code>, on an endpoint whose data allowance allows it, with <code>dataSlice</code> for the fields you need.",
        "<b>Every account a program owns.</b> Not on a free public endpoint. This is the call that needs a provider with an index, and the one that will otherwise answer 413."
      ] }
    ],
    faq: [
      { q: "What does error 413 mean on a Solana RPC?", a: "\"You have used your data allowance\" is a quota answer, not a rate limit in the per-second sense: the endpoint has decided this address has pulled too much account data in the window it tracks. Waiting a little often clears it, and a request that returns 413 will not be shortened for you — reduce the rows or change the question." },
      { q: "Why did my client throw instead of returning rows?", a: "Because the response was larger than the largest string the JavaScript engine can build, about 512 MB. The SDK reads the body as text before it parses JSON, so the failure comes from the string limit rather than from your code. Smaller filters are the only fix on the client side." },
      { q: "Can I sort or paginate getProgramAccounts?", a: "Not server-side. The call has no ordering, offset or page parameter, and the reply is the whole matching set. Paging is done by narrowing filters, or by using a provider that documents a paged account index." },
      { q: "Is dataSlice cheaper on the node as well as the wire?", a: "It is cheaper on the wire, which is what the quota measures. The node still finds and reads every matching account before slicing, so a scan that matches a million accounts costs a million account reads on the node whether you slice or not — another reason to filter first." },
      { q: "Does memcmp compare text or bytes?", a: "Bytes. You write the value as base58 and the node decodes it, so a comparison of one byte is a one-character base58 string and a 32-byte key is the usual 43 or 44 characters. A comparison written as plain text will simply never match." }
    ],
    links: [
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Batching reads without a 429", d: "The other limit you meet on the same endpoint, and the batch shape that paces itself against the remaining quota." },
      { h: "/errors/json-rpc-invalid-params-32602.html", t: "Error -32602", d: "What a malformed filter or a fifth memcmp returns, and which part of the params object the message points at." },
      { h: "/glossary/token-account-rent.html", t: "What an account costs to hold", d: "The 165-byte shape, the rent it must hold, and why the account's size is what a scan has to pay for." }
    ]
  }

];

module.exports = PAGES;
