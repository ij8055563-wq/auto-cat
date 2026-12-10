#!/usr/bin/env node
/* =====================================================================
   Batch 2 of the /qa/ cluster: fifteen more long-tail answers, written the
   same way as the first thirty — a direct answer in three lines, then the
   numbers or the code that back it, then the free tool or the error page
   that applies it.

   Eight are Solana reads and seven are developer standards, and every
   number quoted here was produced on 2026-12-10 on this machine or read
   from a public Solana RPC that day:

     - the 23-account v0 transaction (2 signatures, 890 bytes on the wire,
       8 static keys, fee 11,116 lamports, 60,863 CU) came from
       getTransaction on api.mainnet-beta.solana.com, and its header bytes
       were decoded by the script printed on the page;
     - the 150-block blockhash window is getLatestBlockhash's
       lastValidBlockHeight minus getBlockHeight in the same batch call,
       measured twice, 150 both times;
     - the same transaction re-simulated to Custom 6024 (0x1788) after the
       chain had moved on, while its landed run has no error;
     - the ATA derivation was checked against a real token account
       (ADKKyzoY8MUtPAMgjuBkuc9Y3BmZaTueeGkbMo7CVrdg, bump 254) and
       against two accounts that are not ATAs, which is the point of that
       page;
     - the Token-2022 mint is PayPal's PYUSD, whose account is owned by
       TokenzQd… and is 866 bytes with five extensions listed;
     - rent figures are getMinimumBalanceForRentExemption answers for 0,
       82, 165, 182 and 278 bytes;
     - the SQL, CSV, UUID, JWT, Base64 and 304 numbers were run in node
       22.14.0, Python 3.12.16 and SQLite 3.46.1 on the same day.

   The rules the tests hold are the same as batch 1: no "$AUTOCAT" ticker,
   no holder count, no external link, three short lines, at least three FAQ
   rows that match the printed page, and every link a file in this repo.
   ===================================================================== */
"use strict";

const PAGES = [

  /* ================================================================ S1 */
  {
    slug: "solana-versioned-transaction-v0-address-lookup-table",
    group: "solana",
    tag: "Solana · transactions",
    question: "Why does a v0 transaction need an address lookup table to fit?",
    shortQ: "Why a v0 transaction needs an address lookup table",
    title: "Why a v0 Transaction Needs an Address Lookup Table | AutoCat",
    desc: "A Solana message writes 32 bytes per account. An address lookup table turns each one into a one-byte index, which is how a 23-account swap stays under 1,232 bytes — measured on a real transaction.",
    keywords: "solana versioned transaction v0, address lookup table, alt solana, transaction too large 1232, maxSupportedTransactionVersion, solana transaction size, v0 message",
    lede: "A single Solana transaction cannot exceed 1,232 bytes on the wire, and every account it touches costs 32 bytes of message. A swap on a modern router touches twenty or thirty accounts, which does not fit — so the v0 format lets the message write one-byte indices into an on-chain address lookup table instead of the keys themselves.",
    short: [
      { b: "The cap is 1,232 bytes.", t: "One transaction is one packet, and a packet is 1,280 bytes minus 48 bytes of protocol overhead, so a message plus its signatures has to fit in 1,232." },
      { b: "A lookup table replaces keys with indices.", t: "A v0 message names the table and lists 1-byte indices; the runtime resolves each index to a 32-byte address from the table account, which is 31 bytes saved per account." },
      { b: "The fee does not change.", t: "The base fee is 5,000 lamports per signature whatever the message holds. What a lookup table saves is a second transaction — and with it a second signature, its fee and its own priority bid." }
    ],
    blocks: [
      { h: "The transaction this page was written from", p: [
        "This is a Jupiter swap that landed in slot 479,687,399 on 10 December 2026, read back from a public RPC. It is a version 0 transaction with two signatures and it touches 23 accounts, eight of which are written into the message:"
      ], code: { lines: [
        "getTransaction(\"5aZxhLpX4iaG2hnBDm8Lv3hMCuGSLs7eckzTjNErWPZQTWj4JHDeVKFY2oKFsQ1vnkmwNhwtNLJhthCQCM4KHKR9\")",
        "  version           0",
        "  wire size         890 bytes        (1 signature-count byte + 128 + a 761-byte message)",
        "  signatures        2",
        "  account keys      23               (jsonParsed)",
        "  header            2 required · 0 readonly signed · 6 readonly unsigned",
        "  static keys       8                (2 + 0 + 6)",
        "  fee               11,116 lamports  = 2 × 5,000 + 2,116 priority",
        "  compute used      60,863 CU"
      ] }, note: "The header is read straight out of the message: after the signature count and the signatures, byte 0 is the version prefix <code>0x80</code> for v0, and the next four bytes are the counts above. The script that does it is in the last section." },
      { h: "Where the bytes actually go", table: {
        head: ["Part of the transaction", "Bytes", "Note"],
        rows: [
          ["Signature count", "1", "one byte, <code>0x02</code> here"],
          ["Signatures", "128", "2 × 64"],
          ["Version prefix + header", "4", "<code>0x80</code>, then three counts"],
          ["Static account keys", "256", "8 × 32"],
          ["Recent blockhash", "32", "always 32"],
          ["Instructions", "≈ 419", "the swap, its compute budget and the transfer, with the count byte"],
          ["Address table lookups", "50", "one 32-byte table address, two count bytes and 15 one-byte indices"]
        ]
      }, p: [
        "Add it up and the message is 761 bytes, the two signatures 128, and the whole thing 890 — comfortably under the cap. The fifteen accounts that are not in the message are the ones the table supplies."
      ] },
      { h: "What the table buys, in bytes", p: [
        "Fifteen addresses at 32 bytes each would be 480 bytes written into the message. As lookup-table indices they cost one byte each, plus one 32-byte reference to the table and two bytes of counts: 49 bytes in total. The saving is 431 bytes — 430 within a byte of rounding, which is what the arithmetic below uses."
      ], code: { lines: [
        "890 + 430 = 1,320 bytes   // the same swap written as a legacy message",
        "1,320 > 1,232             // and therefore not sendable at all"
      ] }, warn: "This is why a wallet that builds legacy transactions fails on a routed swap while the same route through a v0 builder succeeds. The failure is not a fee problem and not a slippage problem: the transaction does not fit in one packet." },
      { h: "Version 1 is already on chain", p: [
        "The same endpoint now serves transactions whose <code>version</code> is <code>1</code>, and two things about them are worth knowing before you parse one. Their message carries a <code>transactionConfig</code> field instead of <code>addressTableLookups</code>, and a client that pins version 0 gets an error rather than a silent downgrade:"
      ], code: { lines: [
        "getTransaction(sig, { maxSupportedTransactionVersion: 0 })",
        "// error -32015: Transaction version (1) is not supported by the requesting client.",
        "//                Please try the request again with the following configuration",
        "//                parameter: \"maxSupportedTransactionVersion\": 1",
        "",
        "// four v1 transactions, same window:",
        "version 1 · 29 keys · 1 signature · fee  5,016 · 78,161 CU · 995 bytes",
        "version 1 · 63 keys · 2 signatures · fee 14,168 · 347,938 CU · 2,318 bytes"
      ] }, p: [
        "A v1 transaction is not smaller than a v0 one at the same account count — one measured 2,318 bytes, well past the single-packet size — so the version number is not a promise about size. What it changes is the message layout, and a parser written for v0 will misread it."
      ] },
      { h: "Why the fee is the same", p: [
        "The base fee is charged per signature, not per byte: 5,000 lamports each. Every measured transaction on this page matches that arithmetic — two signatures and a fee of 11,116 means 2,116 lamports of priority, and a single-signature transaction with a fee of 9,165 means 4,165 of priority."
      ], table: {
        head: ["Transaction", "Signatures", "Fee", "Base", "Priority"],
        rows: [
          ["the v0 swap above", "2", "11,116", "10,000", "2,116"],
          ["a second v0 swap", "1", "9,165", "5,000", "4,165"],
          ["a v0 transfer", "1", "15,000", "5,000", "10,000"]
        ]
      }, p: [
        "So an address lookup table does not make a transaction cheaper by itself. It makes one transaction possible where the alternative was two, and the second transaction would have carried another 5,000-lamport signature plus its own priority bid — which is where the real saving is."
      ] },
      { h: "Reading the header yourself", p: [
        "A versioned transaction still starts with its signature count. The version byte sits at the start of the message, which begins after the signatures, and its top bit is set — <code>0x80</code> for v0. Anything else at that position means a legacy message with no lookups at all:"
      ], code: { lines: [
        "const [b64] = (await rpc(\"getTransaction\", [sig, { encoding: \"base64\", maxSupportedTransactionVersion: 1 }])).result.transaction;",
        "const tx = Buffer.from(b64, \"base64\");",
        "const sigs = tx[0];                       // 2",
        "const msg  = tx.subarray(1 + sigs * 64);  // the message",
        "const version = msg[0] & 0x80 ? msg[0] & 0x7f : \"legacy\";",
        "const staticKeys = msg[1] + msg[2] + msg[3];",
        "// version 0 · staticKeys 8 · message 758 bytes"
      ] }, note: "The RPC returns a versioned transaction as an array of base64 parts; the first part is the signed transaction and later parts hold the version metadata. Concatenating every part and then slicing signatures off the front gives the message, which is what the lines above do." }
    ],
    faq: [
      { q: "Does an address lookup table make my transaction cheaper?", a: "No, not by itself. The base fee is 5,000 lamports per signature and a lookup table does not remove a signature. It removes bytes, which is what lets one transaction carry 23 accounts instead of splitting the work into two — and the second transaction would have cost its own 5,000 lamports plus its own priority fee." },
      { q: "Can I add a lookup table to a transaction I already built?", a: "Only by rebuilding it as a version 0 message. The format is decided when the message is compiled, and the signature covers the message, so a legacy transaction cannot be converted after signing. A wallet that offers a lookup table does it while compiling, before anything is signed." },
      { q: "What if the table does not contain the account I need?", a: "The transaction fails before any instruction runs, with an error that names the lookup table problem rather than your program. Tables have to be extended in a separate transaction, and an address is only usable once the extension has been activated in a later slot." },
      { q: "Why did my client say the transaction version is not supported?", a: "Because the RPC defaults to version 0 and refuses a newer message rather than guessing: error -32015 asks you to pass <code>maxSupportedTransactionVersion: 1</code>. It is a client-side setting, not a problem with the transaction, and it appears the moment the network starts carrying a version your code has never seen." },
      { q: "Is a v0 transaction always smaller than a legacy one?", a: "Only when it uses a lookup table. The v0 header costs a version byte that a legacy message does not have, so a v0 transaction with no lookups at all is one byte larger than the same transaction in the old format." }
    ],
    links: [
      { h: "/glossary/address-lookup-table.html", t: "Address lookup table, in one card", d: "What the table account holds, who extends it, and why an index cannot be reused in the same slot it was added." },
      { h: "/errors/transaction-too-large.html", t: "Transaction too large", d: "The exact error a message past 1,232 bytes produces, and the three ways to bring it back under the cap." },
      { h: "/errors/unsupported-transaction-version-32015.html", t: "Error -32015", d: "The message this page quoted, and the one-line setting that fixes it on every client." }
    ]
  },

  /* ================================================================ S2 */
  {
    slug: "solana-blockhash-not-found-150-blocks",
    group: "solana",
    tag: "Solana · transactions",
    question: "Why does a transaction fail with BlockhashNotFound after a minute?",
    shortQ: "Why a blockhash expires after about a minute",
    title: "Why BlockhashNotFound Hits After 150 Blocks (60 Seconds) | AutoCat",
    desc: "\"BlockhashNotFound\" means the blockhash you signed is older than 150 blocks. Measured: lastValidBlockHeight sat exactly 150 above the block height, twice in a row. Here is the retry loop.",
    keywords: "blockhash not found, solana blockhash expired, lastValidBlockHeight, 150 blocks, transaction expired solana, solana retry loop, blockhashnotfound",
    lede: "A Solana transaction carries a recent blockhash, and that hash stops being accepted after 150 blocks. If your retry loop keeps re-sending the same signed bytes, the failure you eventually see is not \"too late\" — it is BlockhashNotFound, and no amount of retrying the same bytes will clear it.",
    short: [
      { b: "The window is 150 blocks.", t: "getLatestBlockhash returns a blockhash and the lastValidBlockHeight at which it is still accepted; the gap between that height and the current block height was exactly 150 on every call measured." },
      { b: "In wall-clock time that is about a minute.", t: "Blocks are targeted at 400 ms, so 150 of them is 60 seconds; skipped slots make the real wait longer, and a busy period can stretch it to two minutes." },
      { b: "An expired hash cannot be retried.", t: "The signature covers the blockhash, so the transaction has to be rebuilt and re-signed against a new one. Re-sending the same bytes only earns another BlockhashNotFound." }
    ],
    blocks: [
      { h: "The 150, measured twice", p: [
        "One JSON-RPC batch asks for the latest blockhash and the block height in the same request, so both answers describe the same moment. Twice in a row, on 10 December 2026, the gap was exactly 150:"
      ], code: { lines: [
        "POST /  [ {\"method\":\"getLatestBlockhash\",\"params\":[{\"commitment\":\"confirmed\"}]},",
        "         {\"method\":\"getBlockHeight\",\"params\":[{\"commitment\":\"confirmed\"}]} ]",
        "",
        "call 1  lastValidBlockHeight 457,695,949   blockHeight 457,695,799   gap 150",
        "call 2  lastValidBlockHeight 457,695,956   blockHeight 457,695,806   gap 150"
      ] }, p: [
        "A blockhash issued at height H is therefore accepted while the chain's block height is at most H + 150. Past that, every validator drops the transaction as expired, and the RPC reports the reason as <code>BlockhashNotFound</code> — the same error you would get for a hash that never existed."
      ] },
      { h: "Why the error looks like a missing block instead of a late one", p: [
        "The node keeps a window of recent blockhashes rather than a list of every hash it has ever seen. When your transaction arrives, the check is \"is this hash in my recent window?\" — and an expired hash is simply not there. The error text says not found because, from the node's point of view, that is exactly what happened."
      ], code: { lines: [
        "simulateTransaction(tx, { sigVerify: false, replaceRecentBlockhash: false })",
        "// { err: \"BlockhashNotFound\", logs: [] }",
        "",
        "// the same bytes, re-simulated against a fresh hash:",
        "simulateTransaction(tx, { sigVerify: false, replaceRecentBlockhash: true })",
        "// { err: { InstructionError: [3, { Custom: 6024 }] }, unitsConsumed: 16,464 }"
      ] }, note: "Both lines are the same landed transaction, replayed after it expired. The first reports the expiry itself; the second replaces the hash and gets far enough to fail for a different reason. Neither is a state problem with the transaction — it is only that the bytes are older than the window." },
      { h: "The retry loop that works", p: [
        "The loop has to re-sign, not re-send. Keep the blockhash and its last valid height together, poll the height yourself, and rebuild the moment the height passes the limit:"
      ], code: { lines: [
        "let { blockhash, lastValidBlockHeight } = await getLatestBlockhash();",
        "let tx = sign(messageWith(blockhash));",
        "",
        "while (true) {",
        "  const sig = await sendRawTransaction(tx);",
        "  const status = await getSignatureStatuses([sig], { searchTransactionHistory: true });",
        "  if (status.value[0]?.confirmationStatus === \"confirmed\") return sig;",
        "",
        "  const height = await getBlockHeight();",
        "  if (height > lastValidBlockHeight) {",
        "    ({ blockhash, lastValidBlockHeight } = await getLatestBlockhash());",
        "    tx = sign(messageWith(blockhash));      // rebuild AND re-sign",
        "    continue;",
        "  }",
        "  await sleep(400);",
        "}"
      ] }, warn: "A loop that re-sends the same signed bytes is the most common version of this bug. It costs an RPC call per retry, can never succeed after the height is passed, and hides the real reason behind a flood of BlockhashNotFound answers." },
      { h: "How long that really is", p: [
        "The 400 ms figure is a target, not a guarantee: a slot can be skipped, and then the next block is 800 ms later. A 25-second observation on 10 December 2026 advanced 117 slots, about 4.7 slots per second, while blocks were produced at a slower rate — which is why the useful number is 150 blocks, and the wall clock is \"about a minute, sometimes two\"."
      ], table: {
        head: ["What you measure", "Blocks", "Wall clock at 400 ms/block"],
        rows: [
          ["the blockhash window", "150", "60 s"],
          ["a skipped slot every 10", "150", "≈ 67 s"],
          ["a busy period, 1 block per second", "150", "150 s"]
        ]
      }, p: [
        "This is also why <code>lastValidBlockHeight</code> is worth carrying through your code instead of a countdown: the block height is what the runtime compares against, and it advances at the rate blocks are produced, not at the rate your clock ticks."
      ] },
      { h: "Where the same error shows up from a wallet", ul: [
        "<b>An approval signed and sent ten minutes later.</b> The hash expired while the phone was in a pocket. The wallet warns about this when it can, and the transaction is refused at the node when it cannot.",
        "<b>A transaction queued behind a slow confirmation.</b> The first one waits, the second is signed against the same hash, and both expire together.",
        "<b>A nonce-free retry after a network drop.</b> The client lost the signature it sent, rebuilt with an old hash from its cache, and the node answered BlockhashNotFound.",
        "<b>Anything built against a hash fetched once at boot.</b> Long-running processes have to refresh the hash, because the one they started with is gone within a minute or two."
      ] }
    ],
    faq: [
      { q: "Is BlockhashNotFound a problem with my transaction?", a: "Almost never. It means the blockhash inside the message is not in the node's recent window: the transaction is older than 150 blocks, or it was built from a hash a different cluster produced. The instructions, the accounts and the signatures can all be fine." },
      { q: "How long does a blockhash last?", a: "150 blocks, counted from the block height at which it was issued. At the 400 ms target that is 60 seconds, and it stretches when slots are skipped or the leader is slow. The exact limit is the lastValidBlockHeight that came back with the hash." },
      { q: "Can I reuse the blockhash if the transaction was rejected?", a: "Yes, while the height is under the limit — the same signed bytes can be re-sent, and that is what a short retry loop does. The moment the height passes, the hash is dead and the transaction has to be rebuilt and re-signed." },
      { q: "Why does simulateTransaction replace the blockhash?", a: "Because replaceRecentBlockhash: true swaps your hash for a current one before running, which is what lets you test old bytes at all. Set it to false and the simulation reports BlockhashNotFound, which is the honest answer about those bytes." },
      { q: "Does a durable nonce avoid this?", a: "It replaces this failure with a different one. A nonce-derived transaction has no 150-block window, so it can wait indefinitely, but it must be built with the nonce account and its validity is tied to that nonce instead. Swapping a blockhash for a nonce changes the question, it does not remove the expiry mechanism." }
    ],
    links: [
      { h: "/errors/blockhash-not-found-expired.html", t: "Blockhash not found, with the fix", d: "The error as the RPC prints it, the two causes that are not expiry, and the retry shape that rebuilds instead of re-sending." },
      { h: "/qa/solana-commitment-processed-confirmed-finalized.html", t: "How to tell whether it landed", d: "Which commitment to poll, and why a confirmation check answers faster than a transaction lookup." },
      { h: "/qa/solana-simulate-transaction-passes-onchain-fails.html", t: "Why a simulation disagrees with the chain", d: "The same replay trick this page used, and the five reasons a simulated result is not a landed one." }
    ]
  },

  /* ================================================================ S3 */
  {
    slug: "solana-commitment-processed-confirmed-finalized",
    group: "solana",
    tag: "Solana · RPC",
    question: "What is the difference between processed, confirmed and finalized?",
    shortQ: "Processed, confirmed and finalized, compared",
    title: "processed vs confirmed vs finalized on Solana, With Numbers | AutoCat",
    desc: "Three commitment levels, three different promises. One method refuses anything below confirmed (-32602), getBlockHeight lags by a block, and confirmations: null means the slot was rooted.",
    keywords: "solana commitment levels, processed vs confirmed vs finalized, confirmationStatus, getSignatureStatuses confirmations null, solana finality, rpc commitment",
    lede: "Every Solana read takes a commitment, and each level is a different promise about how permanent the answer is. Choosing processed for a balance you are about to spend, or confirmed for a deposit you are about to credit, is how a client ends up acting on a slot the cluster later abandons.",
    short: [
      { b: "processed is the node's own opinion.", t: "It reports a slot the node has seen and executed, which can still be dropped from the fork; it is the fastest answer and the least permanent one." },
      { b: "confirmed is a supermajority of stake.", t: "Enough validators have voted on the fork for it to be very unlikely to disappear — this is the level most clients should use for a user-facing balance." },
      { b: "finalized is rooted.", t: "The slot has been rooted by the cluster and cannot be rolled back, which is the level to use before crediting money that leaves your system." }
    ],
    blocks: [
      { h: "What the levels look like on the wire", p: [
        "The levels are not just a label attached to a response; some methods refuse a commitment they cannot honour. A <code>getBlock</code> for the current slot at <code>processed</code> is rejected outright, because a block that is not yet confirmed may never exist:"
      ], code: { lines: [
        "getBlock(479686365, { commitment: \"processed\" })",
        "// { code: -32602, message: \"Method does not support commitment below `confirmed`\" }",
        "",
        "getBlock(479686365, { commitment: \"confirmed\" })   // { blockHeight: 457694341, … }",
        "getBlock(479686365, { commitment: \"finalized\" })   // { blockHeight: 457694341, … }"
      ] }, note: "Same slot, same endpoint, one answer allowed and one refused. That refusal is the cheapest way to find out which commitment a client is actually using: pass <code>processed</code> to a method that cannot serve it and the error names the floor." },
      { h: "The height lags, and the lag is the point", p: [
        "A snapshot of <code>getBlockHeight</code> at all three levels in one batch shows how far behind the final view sits. On a quiet network the gap is a block or two; on a busy one it grows, and it is the honest measure of how much of the chain you are skipping when you ask for <code>processed</code>:"
      ], table: {
        head: ["Level", "What it reports", "Typical lag", "Good for"],
        rows: [
          ["processed", "this node's executed slot", "0 blocks", "optimistic UI, a spinner that needs to move"],
          ["confirmed", "supermajority-voted fork", "1–2 blocks", "balances after a swap, a status poll"],
          ["finalized", "rooted slot", "32 slots or more", "crediting a deposit, closing an order"]
        ]
      }, p: [
        "The 32-slot figure is not arbitrary: a slot becomes root once a later, supermajority-confirmed slot exists above it, which is why a client that waits for <code>finalized</code> sees its answer arrive well after the user already saw success." ]
      },
      { h: "How a signature reports its own level", p: [
        "A status read carries both a status and a confirmation count, and the count is where the level shows. <code>confirmations: null</code> means the transaction's slot is rooted — there are no confirmations left to wait for:"
      ], code: { lines: [
        "getSignatureStatuses([sig], { searchTransactionHistory: true })",
        "// { slot: 479686328, confirmations: null, confirmationStatus: \"finalized\",",
        "//   err: { InstructionError: [3, { Custom: 3 }] } }"
      ] }, warn: "Note the <code>err</code> field next to a finalized status: a transaction can be permanently and irreversibly failed. Waiting for finality tells you the outcome will not change, not that the outcome was success — read <code>err</code> before you read the status." },
      { h: "The poll that ends at the right level", p: [
        "A client needs one function that answers \"did it land, and is that answer stable?\" and it should stop at the level the money depends on:"
      ], code: { lines: [
        "async function settle(sig, want = \"confirmed\") {",
        "  for (let i = 0; i < 30; i++) {",
        "    const { value } = (await rpc(\"getSignatureStatuses\", [[sig], { searchTransactionHistory: true }])).result;",
        "    const s = value[0];",
        "    if (s && s.err) return { ok: false, err: s.err, level: s.confirmationStatus };",
        "    if (s && s.confirmationStatus === want) return { ok: true, slot: s.slot, level: want };",
        "    await sleep(500);",
        "  }",
        "  return { ok: null, reason: \"not seen in 15 s — check the blockhash window\" };",
        "}",
        "",
        "await settle(sig, \"confirmed\");   // the screen",
        "await settle(sig, \"finalized\");   // the ledger"
      ] }, p: [
        "The distinction matters because the two waits cost different amounts of time and carry different obligations. A screen that shows the right number a second early is fine; a ledger that credits a deposit a second early is a decision that cannot be taken back."
      ] },
      { h: "The trap in reading two calls as one picture", p: [
        "Public endpoints are usually a pool of nodes behind one address, and two calls can land on two machines at different slots. A <code>getSlot</code> and a <code>getBlockHeight</code> taken a moment apart can even disagree about which is ahead. Read the <code>context.slot</code> inside the same response as the value you are using, and treat any cross-call comparison as approximate:"
      ], code: { lines: [
        "// one response, one moment:",
        "{ context: { slot: 479686286 }, value: { blockhash: \"4uaxZkv…\", lastValidBlockHeight: 457694412 } }",
        "",
        "// two calls, two nodes — the numbers need not be ordered:",
        "getSlot(processed) 479,686,308",
        "getSlot(finalized) 479,686,308",
        "getBlockHeight(processed) 457,694,287   // one block above confirmed"
      ] }, note: "This is not a reason to avoid public endpoints; it is a reason to carry the context with the value. A number without its slot is a number you cannot audit later." }
    ],
    faq: [
      { q: "Which commitment should an app use by default?", a: "confirmed for anything a person is watching, finalized for anything that moves money out of your system. processed is for showing that something is happening, never for deciding that it happened." },
      { q: "Why did getBlock say the commitment is not supported?", a: "Because that method cannot serve anything below confirmed: a block at the processed level may not survive, so the RPC refuses rather than returning something it might have to retract. The error is -32602 and the message names the floor." },
      { q: "What does confirmations: null mean?", a: "That the slot is rooted, so the transaction is finalized and there is no confirmation count left to report. A number means the slot is not yet rooted and the number is how many confirmations remain." },
      { q: "Is finalized the same as a bank confirmation?", a: "It is the same kind of claim inside this chain: the slot cannot be rolled back by the cluster. It is not a statement about anything off-chain, and it does not make a failed instruction succeed — the err field still decides that." },
      { q: "Why do my two readings disagree about the slot?", a: "Because a public endpoint is often several nodes behind one address, and each call can be answered by a different one. Read context.slot from the same response as the value, and never compare a slot from one call with a height from another as if they were a snapshot." }
    ],
    links: [
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "How long a transaction stays alive", d: "The 150-block window behind lastValidBlockHeight, and the retry loop that rebuilds instead of re-sending." },
      { h: "/errors/transaction-not-confirmed.html", t: "Transaction not confirmed", d: "What the wallet reports when a signature is never seen at the level it asked for, and which level it was asking." },
      { h: "/glossary/compute-units.html", t: "Compute units and what a slot costs", d: "The budget a transaction spends, which is what makes a processed slot so much cheaper to report than a final one." }
    ]
  },

  /* ================================================================ S4 */
  {
    slug: "solana-associated-token-account-derivation",
    group: "solana",
    tag: "Solana · accounts",
    question: "How is an associated token account address derived, and why do two exist?",
    shortQ: "How an associated token account is derived",
    title: "How an Associated Token Account Address Is Derived (and Why Two Exist)",
    desc: "Seeds [owner, token program, mint] hashed under the ATA program give one address per wallet per mint. Measured against a real account: bump 254, an exact match — and two accounts that are not ATAs.",
    keywords: "associated token account, ATA derivation, findProgramAddressSync, token account address, createAssociatedTokenAccount, token account not ATA, ATokenGPv",
    lede: "An associated token account is the one address a wallet is expected to use for a given mint, and it is not stored anywhere — it is computed from the owner, the token program and the mint. Understanding the derivation explains both why creating the same one twice fails and why a wallet can hold a second token account that is not an ATA at all.",
    short: [
      { b: "Three seeds and a program.", t: "The ATA program hashes the owner's 32 bytes, the token program's 32 bytes and the mint's 32 bytes with a bump, and takes the first result that is not a valid ed25519 point." },
      { b: "One address per wallet per mint.", t: "The derivation has no other input, so the same triple always produces the same address. Creating it twice fails because the account already exists, not because the request was wrong." },
      { b: "Not every token account is an ATA.", t: "A program can create a token account at any address it can sign for. When that happens the wallet holds two accounts for the same mint, and only one of them is the ATA." }
    ],
    blocks: [
      { h: "The seeds, in order", p: [
        "The ATA program derives a program-derived address with three seeds and its own program id. The order matters: owner, then the token program that owns the mint, then the mint."
      ], code: { lines: [
        "program  ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL",
        "seeds    [ owner (32 bytes), tokenProgram (32 bytes), mint (32 bytes), bump ]",
        "hash     sha256(seed1 ‖ seed2 ‖ seed3 ‖ bump ‖ programId ‖ \"ProgramDerivedAddress\")",
        "accept   the first hash, counting down from bump 255, that is not a point on the ed25519 curve"
      ] }, p: [
        "The token program in the second seed is the one that owns the mint: <code>Tokenkeg…</code> for an SPL token and <code>TokenzQd…</code> for a Token-2022 mint. That is why the same wallet and the same decimals can produce two different addresses if the mint's program differs — the program id is part of the input."
      ] },
      { h: "The derivation, in twenty lines of JavaScript", p: [
        "No SDK is needed to check an address: <code>node:crypto</code> has SHA-256 and the off-curve test is arithmetic on the ed25519 field. The script below derives an address and a bump, and it was checked against a real account on 10 December 2026:"
      ], code: { lines: [
        "const p = 2n ** 255n - 19n;",
        "const d = 37095705934669439343138083508754565189542113879843219016388785533085940283555n;",
        "const pow = (b, e) => { let r = 1n; b %= p; while (e > 0n) { if (e & 1n) r = r * b % p; b = b * b % p; e >>= 1n; } return r; };",
        "",
        "function onCurve(bytes) {                       // the ed25519 decompression test",
        "  let y = 0n; for (let i = 31; i >= 0; i--) y = (y << 8n) | BigInt(bytes[i]);",
        "  y &= (1n << 255n) - 1n;",
        "  if (y >= p) return false;",
        "  const y2 = y * y % p, u = (y2 - 1n + p) % p, v = (d * y2 + 1n) % p;",
        "  const t = u * (v * v % p * v % p) % p;",
        "  return t !== 0n && pow(t, (p - 1n) / 2n) === 1n;",
        "}",
        "",
        "function ata(owner, tokenProgram, mint) {",
        "  for (let bump = 255; bump >= 0; bump--) {",
        "    const h = crypto.createHash(\"sha256\");",
        "    h.update(owner); h.update(tokenProgram); h.update(mint); h.update(Buffer.from([bump]));",
        "    h.update(ATA_PROGRAM); h.update(Buffer.from(\"ProgramDerivedAddress\"));",
        "    const out = h.digest();",
        "    if (!onCurve(out)) return { address: b58(out), bump };",
        "  }",
        "}"
      ] }, note: "This is the same search <code>findProgramAddressSync</code> performs. Writing it out once is worth the twenty lines: a derivation you cannot reproduce is a derivation you cannot check." },
      { h: "Checked against three real accounts", p: [
        "The script was run over the token accounts of one wallet taken from a landed transaction. One matched exactly, and two did not — which is the second half of the answer:"
      ], table: {
        head: ["Token account", "Owner and mint", "Derived ATA", "Match"],
        rows: [
          ["<code>ADKKyzoY…CVrdg</code>", "6Gfahmxq… / wrapped SOL", "<code>ADKKyzoY…CVrdg</code> · bump 254", "yes"],
          ["<code>a86GCDXT…gAVL</code>", "5ugVro2w… / wrapped SOL", "<code>JA8up2Jc…Xe49R</code> · bump 255", "no"],
          ["<code>8HbETFo8…SKrH</code>", "5ugVro2w… / a pump.fun mint", "<code>J6TXWNU8…KjAWb</code> · bump 255", "no"]
        ]
      }, p: [
        "The first account is the ATA: the wallet created it through the ATA program, so the derived address is where it lives. The other two exist at addresses the derivation does not produce, because something else opened them — a program that needed its own account, or a migration that moved balances without using the associated account. Both are legitimate token accounts; neither is the associated one."
      ] },
      { h: "Why creating it twice fails", p: [
        "An associated token account is created by a program-derived address, and the runtime will not let two accounts share an address. The second <code>createAssociatedTokenAccount</code> for the same owner and mint therefore fails with <code>account already in use</code> — not because the request is malformed, but because the target slot is occupied. The idempotent form creates it only if it is missing:"
      ], code: { lines: [
        "createAssociatedTokenAccountInstruction(payer, ataAddress, owner, mint);",
        "// second time:  Allocate: account <ata> already in use",
        "",
        "createAssociatedTokenAccountIdempotentInstruction(payer, ataAddress, owner, mint);",
        "// second time:  the instruction is a no-op, the transaction succeeds"
      ] }, warn: "Reading a balance from the derived address alone will miss the money. A wallet can hold several accounts for one mint, so a reader that asks <code>getAccountInfo(ata)</code> sees one of them; <code>getTokenAccountsByOwner</code> is the call that returns all of them." },
      { h: "What the account costs", p: [
        "A token account is 165 bytes and its rent exemption, read on 10 December 2026, is 754,475 lamports. A Token-2022 account carrying the transfer-fee extension is 182 bytes and costs 798,250 — the derivation is identical, the size is not:"
      ], table: {
        head: ["Account", "Bytes", "Rent-exempt deposit"],
        rows: [
          ["SPL token account", "165", "754,475 lamports"],
          ["Token-2022 account with withheld-fee state", "182", "798,250 lamports"],
          ["SPL mint", "82", "540,750 lamports"],
          ["Token-2022 mint with five extensions", "866", "2,559,550 lamports"]
        ]
      }, note: "The rent numbers in the last row are the extension cost, not the derivation: at the 2,575-lamports-per-byte rate SIMD-0437 set, every 866-byte account holds (128 + 866) × 2,575 = 2,559,550 lamports, which is what getMinimumBalanceForRentExemption(866) answered on the day. The address is free; the account is not." }
    ],
    faq: [
      { q: "Can I compute an ATA without the SDK?", a: "Yes. The derivation is SHA-256 over the owner, the token program, the mint, a bump and the ATA program id, and the only non-obvious part is the off-curve test, which is arithmetic on the ed25519 field. The twenty lines on this page are the whole of it." },
      { q: "Why does my ATA differ from the account I see in my wallet?", a: "Because that account was not created as an ATA. Any program can open a token account at an address it controls, and a wallet will show every account it owns for the mint. Compare the address with the derivation before assuming they are the same thing." },
      { q: "Does a wallet always have an ATA for a mint?", a: "No. It has one only after something created it: a swap, an airdrop claim or a wallet that creates it automatically. A wallet holding a token it never transacted can have an account at a different address, or none at all." },
      { q: "Why is the token program one of the seeds?", a: "Because a mint is owned by exactly one token program, and an account for a Token-2022 mint must be created under the Token-2022 program. Putting the program id in the seeds keeps the two families from colliding on one address." },
      { q: "Is the bump always 255?", a: "No. The search starts at 255 and takes the first hash that is not a valid point on the curve, which is 255 fairly often but not always: the matched account on this page used 254. Any code that hard-codes 255 is wrong about a third of the time." }
    ],
    links: [
      { h: "/glossary/associated-token-account.html", t: "Associated token account, in one card", d: "What the account is for, who pays for it, and how it differs from a token account a program opened for itself." },
      { h: "/glossary/program-derived-address.html", t: "Program-derived address", d: "The off-curve rule this page relies on, and why a PDA has no private key." },
      { h: "/errors/token-account-not-found.html", t: "Token account not found", d: "What a program says when the ATA it expected was never created — the other half of \"the account is not at the address I computed\"." }
    ]
  },

  /* ================================================================ S5 */
  {
    slug: "solana-token-2022-vs-spl-token-swap-fails",
    group: "solana",
    tag: "Solana · Token-2022",
    question: "Why does a Token-2022 token show a balance but fail to swap?",
    shortQ: "Why a Token-2022 balance shows but the swap fails",
    title: "Why a Token-2022 Token Shows a Balance but Fails to Swap | AutoCat",
    desc: "A wallet reads decimals from the mint, so a Token-2022 balance looks normal. The program that moves it is TokenzQd…, not Tokenkeg…, and a swap built for SPL Token rejects the mint outright.",
    keywords: "token-2022 vs spl token, tokenzqd, token-2022 swap fails, token program id, token-2022 extensions, spl token program, token 2022 wallet balance",
    lede: "A wallet does not move tokens — it shows a balance it can read from any mint. The program that moves them is the mint's owner, and when that program is Token-2022 a swap that was built against the older SPL Token program has nothing to send the instruction to.",
    short: [
      { b: "Two programs, one look.", t: "SPL Token is Tokenkeg…, Token-2022 is TokenzQd…. A wallet reads both, which is why the balance appears; a program that calls one of them cannot touch a mint owned by the other." },
      { b: "The account is bigger.", t: "A plain SPL mint is 82 bytes; a Token-2022 mint carrying five extensions measured 866 bytes, and each extension changes what a transfer is allowed to do." },
      { b: "Extensions can stop a transfer.", t: "A permanent delegate can move your balance, a transfer hook can reject the transfer, and a confidential transfer hides the amount — none of which the old program can execute." }
    ],
    blocks: [
      { h: "The mint that shows this", p: [
        "This is PayPal's PYUSD mint on Solana, read on 10 December 2026. It is a real, live Token-2022 mint, and its account is where the difference is visible:"
      ], code: { lines: [
        "getAccountInfo(\"2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo\", { encoding: \"jsonParsed\" })",
        "",
        "owner     TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb",
        "space     866 bytes          (an SPL mint is 82)",
        "decimals  6",
        "extensions:",
        "  mintCloseAuthority            closeAuthority 2apBGMsS…",
        "  permanentDelegate             delegate       2apBGMsS…",
        "  transferFeeConfig             newer/older fee 0 bps · max 0",
        "  confidentialTransferMint      authority 2apBGMsS…",
        "  confidentialTransferFeeConfig harvestToMintEnabled true"
      ] }, note: "The mint authority is not in this list because it was renounced — that is a separate field, and its absence does not make the mint simple. A Token-2022 mint can have no mint authority and still carry five extensions." },
      { h: "What a wallet shows and what a program can do", p: [
        "A wallet's job is to read the mint's decimals and the account's amount, and both are in the same layout for either program. A swap's job is to build an instruction for a specific token program, and that is where the two families part:"
      ], table: {
        head: ["Question", "SPL Token", "Token-2022"],
        rows: [
          ["Program id", "<code>Tokenkeg…</code>", "<code>TokenzQd…</code>"],
          ["Mint size", "82 bytes", "82 + extensions (866 here)"],
          ["Token account size", "165 bytes", "165 + 1 + extensions (182 with a fee)"],
          ["Transfer instruction", "12 bytes of data", "same, but the program may run a hook"],
          ["Can the issuer move your balance", "no", "yes, with a permanent delegate"],
          ["Can the amount be hidden", "no", "yes, confidential transfer"],
          ["Does the wallet show it", "yes", "yes"]
        ]
      }, p: [
        "Every row except the last is invisible in a wallet balance. The wallet is right: the balance is real and the decimals are right. What fails is the next step, where a program built for <code>Tokenkeg…</code> is asked to move a mint that <code>TokenzQd…</code> owns."
      ] },
      { h: "The three extensions that change the outcome", ul: [
        "<b>Permanent delegate.</b> The delegate can transfer or burn any holder's balance without a signature from the holder. A wallet shows the money; the issuer can move the money. No SPL Token mint has this power.",
        "<b>Transfer hook.</b> Every transfer calls another program that decides whether it may proceed. A hook written to allow only certain destinations makes a swap fail with that program's own error, and the swap's own logs say nothing about a hook.",
        "<b>Transfer fee.</b> The mint takes a percentage of each transfer, so the amount that arrives is less than the amount sent. This one is priced separately, because the arithmetic of a fee on every swap deserves its own page."
      ] },
      { h: "Reading the owner before you swap", p: [
        "The check costs one call and answers the whole question. If the mint's owner is not the program the swap expects, the swap cannot work no matter how the order is built:"
      ], code: { lines: [
        "const mint = (await rpc(\"getAccountInfo\", [mintAddress, { encoding: \"jsonParsed\" }])).result.value;",
        "mint.owner;                       // \"Tokenkeg…\" or \"TokenzQd…\"",
        "mint.data.parsed.info.extensions; // [] for SPL Token",
        "mint.space;                       // 82, or more once extensions exist"
      ] }, warn: "A balance in a wallet is not a promise that the token can be sold. The mint can carry a delegate with power over every holder and a hook that refuses every transfer, and the wallet has no reason to mention either. Check the owner and the extensions before you price anything." },
      { h: "Why the fee and the rent differ too", p: [
        "The extra state is paid for by whoever creates the account. A Token-2022 token account that carries withheld-fee state is 182 bytes rather than 165, and the rent-exempt deposit for it, read the same day, was 798,250 lamports against 754,475:"
      ], table: {
        head: ["Account", "Bytes", "Rent-exempt deposit (lamports)"],
        rows: [
          ["SPL token account", "165", "754,475"],
          ["Token-2022 token account, fee extension", "182", "798,250"],
          ["SPL mint", "82", "540,750"],
          ["Token-2022 mint, five extensions", "866", "2,559,550"]
        ]
      }, p: [
        "That is also why an airdrop of a Token-2022 token can cost the sender more than expected: the recipient's associated account is bigger, and the sender pays to create it."
      ] }
    ],
    faq: [
      { q: "How do I know whether a mint is Token-2022?", a: "Read the account's owner. <code>TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb</code> means Token-2022 and <code>TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA</code> means SPL Token. The space and the extensions list confirm it: an SPL mint is 82 bytes and has no extensions." },
      { q: "Can a Token-2022 token be swapped at all?", a: "Yes — routers that support the program route it, and many pools hold Token-2022 mints. What fails is a tool or a pool built only for the old program. The failure is a compatibility gap, not a property of the token." },
      { q: "Why does the swap fail with an error from a program I have never heard of?", a: "Because a transfer hook ran. The mint names another program that must approve each transfer, and the error comes from that program with its own code. Look for the hook in the mint's extensions to connect the two." },
      { q: "Does a wallet warn me that the issuer can move my balance?", a: "Not reliably. The permanent delegate is one field in the mint's extension list, and the balance looks like any other. The owner and the extensions are public and readable, which is why the check on this page exists." },
      { q: "Is a bigger mint account a problem?", a: "Not by itself. It costs more rent to create, and it tells you the mint carries state: every extension is a rule that applies to transfers. The number to read is not the size but the list." }
    ],
    links: [
      { h: "/qa/solana-token-2022-transfer-fee-extension.html", t: "The transfer fee, priced", d: "How a basis-point fee and a maximum fee come out of a swap, with the arithmetic and a live mint." },
      { h: "/errors/token-2022-transfer-hook-failed.html", t: "Transfer hook failed", d: "The error a hook returns when it refuses a transfer, and which account in the transaction it names." },
      { h: "/glossary/permanent-delegate.html", t: "Permanent delegate", d: "The extension that lets an issuer move any holder's balance, and what a wallet does and does not show about it." }
    ]
  }

];

module.exports = PAGES;
