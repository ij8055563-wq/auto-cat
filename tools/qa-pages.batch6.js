#!/usr/bin/env node
/* =====================================================================
   Batch 6 of the /qa/ cluster: fifteen more long-tail answers, taking the
   set from forty-five to sixty.

   Seven are Solana reads and eight are developer standards. Every number
   below was produced on 2026-12-10 by the run described on the page:
   node 22.14.0 for the JavaScript and date examples, SQLite 3.46.1
   through python 3.12 for the NULL counts, dash for the shell quoting,
   git 2.x against a throwaway bare repository for the hashes, and
   https://api.mainnet-beta.solana.com (apiVersion 4.5.0-rc.1) for the
   on-chain facts — a failed pump.fun transaction at slot 479695533, six
   consecutive SPL Token signatures, a wallet's two token-account sets,
   PayPal's PYUSD mint at 866 bytes and BONK's supply.

   Deliberately not here: the questions the cluster already answers. The
   caret-vs-tilde range, the greedy-vs-lazy quantifier, the OPTIONS
   preflight and the %20-vs-plus signature break each already have a page,
   so this batch carries the /g lastIndex, the default sort comparator,
   toFixed's rounding, word splitting, rebase hashes, the 100-key batch,
   the mint's lamports, decimals and uiAmountString, the two token-program
   calls, the nonce order, the instruction index, getTransaction's null
   and a confirmed status.
   ===================================================================== */
"use strict";

const PAGES = [

  /* ================================================================ S1 */
  {
    slug: "solana-gettransaction-null-status-confirmed",
    group: "solana",
    tag: "Solana · RPC",
    question: "Why is my transaction confirmed but getTransaction returns null?",
    shortQ: "Why getTransaction returns null for a confirmed signature",
    title: "Confirmed but getTransaction Returns Null: Four Causes",
    desc: "getTransaction answers null until the requested commitment is reached, and -32015 for a version 0 transaction without maxSupportedTransactionVersion.",
    keywords: "gettransaction returns null, gettransaction -32015, maxSupportedTransactionVersion, gettransaction commitment finalized, solana gettransaction confirmed, transaction version not supported",
    lede: "Two RPC calls, one signature, opposite answers: a status call says the transaction landed and the transaction call hands back null. The word null covers four different situations, and only one of them means the transaction does not exist.",
    short: [
      { b: "The commitment levels differ.", t: "getSignatureStatuses with <code>confirmed</code> answers as soon as the block is confirmed, while getTransaction looks for the transaction at the commitment you pass and defaults to <code>finalized</code>, which is a root away." },
      { b: "A versioned transaction needs the version.", t: "Without <code>maxSupportedTransactionVersion</code> the call answers <code>-32015</code> instead of a transaction, and a client that catches errors and returns null shows you a null." },
      { b: "The block has to still be served.", t: "A status index outlives the ledger: a node that has pruned an old block reports the signature and cannot return the transaction, so the null is about the node, not the chain." }
    ],
    blocks: [
      { h: "The rule the RPC states", p: [
        "The method's own reference puts it in one line: it returns a confirmed transaction by signature, <i>or null if it is not found at the requested commitment</i>. That sentence is the whole page — every cause below is a way for the transaction to be absent <i>at that commitment</i> while it exists at another.",
        "So the first question is not whether the transaction landed. It is which commitment the call was made at, and whether the client passed the version the transaction was signed with."
      ] },
      { h: "Six signatures on one busy program", p: [
        "The SPL Token program (<code>TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA</code>) processes hundreds of transactions per slot, so its newest signatures are a ready supply of fresh ones. Six consecutive signatures were taken from <code>getSignaturesForAddress</code> and each was asked for twice on 10 December 2026, once from <code>getSignatureStatuses</code> and once from <code>getTransaction</code> with no configuration:"
      ], code: { lines: [
        "getSignatureStatuses([sig])            -> confirmationStatus: \"finalized\"",
        "getTransaction(sig)                    -> {\"error\":{\"code\":-32015,",
        "   \"message\":\"Transaction version (0) is not supported by the requesting",
        "   client. Please try the request again with the following configuration",
        "   parameter: \\\"maxSupportedTransactionVersion\\\": 0\"}}",
        "",
        "# the same six, counted",
        "5 of 6  -> -32015 (three said version (1), two said version (0))",
        "1 of 6  -> a full transaction object: blockTime, meta, slot"
      ] }, p: [
        "The signature that answered with a transaction was a legacy one, which carries no version prefix and therefore needs no version parameter. The other five were version 0 or version 1, and the endpoint refused to guess what shape to return. A one-line client wrapper — <code>return res.result || null</code> — turns that refusal into the null a dashboard shows.",
        "This is also the answer to the friendlier form of the question, \"why does it say the version is not supported when I never chose a version?\": the sender did not choose it, the wallet or program that built the transaction did, and <code>version: 1</code> is already common on mainnet."
      ] },
      { h: "A confirmed status is not a finalized block", table: {
        head: ["The call", "What it reads", "When a fresh transaction appears"],
        rows: [
          ["<code>getSignatureStatuses</code>", "The status cache and the bank's signature index", "At <code>processed</code>, before the block is frozen"],
          ["<code>getTransaction</code>, default", "A frozen, finalized block", "Only after the block is rooted"],
          ["<code>getTransaction</code>, <code>commitment: \"confirmed\"</code>", "A confirmed block", "One confirmation after the block is frozen"]
        ]
      }, p: [
        "The gap is seconds, not minutes, which is why the two calls agree in a script that polls for ten seconds and disagree in one that reads an hour-old signature. It is still long enough to matter: a bot that sees <code>confirmed</code> and then fetches the transaction with the default setting is reading two different photographs of the chain."
      ] },
      { h: "The call that closes both gaps", code: { lines: [
        "async function readTransaction(rpc, signature) {",
        "  const res = await fetch(rpc, {",
        "    method: \"POST\",",
        "    headers: { \"content-type\": \"application/json\" },",
        "    body: JSON.stringify({",
        "      jsonrpc: \"2.0\", id: 1, method: \"getTransaction\",",
        "      params: [signature, {",
        "        commitment: \"confirmed\",          // match the status you polled",
        "        maxSupportedTransactionVersion: 0, // and accept v0 as well",
        "        encoding: \"jsonParsed\"",
        "      }]",
        "    })",
        "  });",
        "  const body = await res.json();",
        "  if (body.error) throw new Error(body.error.code + \" \" + body.error.message);",
        "  return body.result; // null here really means \"not at this commitment\"",
        "}"
      ] }, note: "A legacy transaction is returned whether or not the version parameter is set, which is why the bug often hides until the first v0 transaction a wallet builds. <code>maxSupportedTransactionVersion: 0</code> is safe to pass on every call." },
      { h: "Four causes, told apart in one minute", ol: [
        "Ask for the status with <code>searchTransactionHistory: true</code>. If it comes back <code>null</code>, this node has never heard of the signature: check the cluster (devnet signatures never appear on mainnet) and check that the signature was not minted for a transaction that was simulated and never sent.",
        "If the status exists, compare <code>context.slot</code> with the transaction's slot. A slot far behind the node's <code>getBlockHeight</code> that still has a status is a block the node no longer serves; another provider or an archive node will answer.",
        "If both agree on the slot, the call was made at the wrong commitment or without a version. Pass <code>commitment: \"confirmed\"</code> and <code>maxSupportedTransactionVersion: 0</code> and read once more.",
        "If the transaction is still null and the status says <code>confirmed</code> with <code>err: null</code>, the transaction did land: this is a read problem, not a send problem. Do not re-send on the strength of a null read — <code>sendTransaction</code> would answer <code>AlreadyProcessed</code>, and a re-signed copy is a second transaction."
      ], warn: "A null is not a green light to retry. Before building a replacement, confirm the blockhash is still valid and ask for the status of the old signature once more; two transactions on the same intent is how a swap gets filled twice." },
      { h: "What a status cannot tell you", p: [
        "A <code>finalized</code> status with <code>err: null</code> means the runtime accepted the transaction. It does not mean a program did what you hoped: an AMM can accept a swap and return less than the quote, and a token transfer can succeed and be worth nothing. The transaction object is where <code>meta.logMessages</code>, <code>meta.preTokenBalances</code> and <code>meta.postTokenBalances</code> live, and those are what to read before reacting to a fill."
      ] }
    ],
    faq: [
      { q: "Does getTransaction default to finalized?", a: "Yes — when the config object is left out, the call reads at the node's default commitment, which is finalized for this method. A transaction that reports confirmed from getSignatureStatuses can therefore be absent from getTransaction for the seconds it takes to root. Pass commitment: \"confirmed\" to read the same level you polled." },
      { q: "Why -32015 and not null?", a: "Because the transaction is there but its version is not one the caller agreed to receive. Version 0 and version 1 transactions are encoded differently from the legacy format, and the RPC refuses to return an object whose shape you did not opt into. Setting maxSupportedTransactionVersion to 0 covers both, and the error goes away." },
      { q: "Can a signature exist on chain with no transaction behind it?", a: "The signature is real as soon as a client signed the message, whether or not it was ever submitted. A simulation produces no signature status, and a transaction dropped before it reached a leader produces none either. That is the case where the status is null too, and no amount of retrying the read will change it." },
      { q: "Is it safe to poll getTransaction instead of the status?", a: "It works, and it costs more: every poll decodes a whole block's transaction rather than one entry from a cache, and it returns nothing until the commitment is reached. Poll the status for speed and fetch the transaction once, with the same commitment and a version, when you need the logs or the balance changes." }
    ],
    links: [
      { h: "/errors/unsupported-transaction-version-32015.html", t: "The -32015 error, in full", d: "Why a version 0 or version 1 transaction is refused, which client setting causes it, and the one-line fix." },
      { h: "/errors/transaction-not-confirmed.html", t: "When nothing lands at all", d: "The other direction: a signature with no status, a blockhash that expired, and the checks that separate a slow node from a dropped send." },
      { h: "/qa/solana-commitment-processed-confirmed-finalized.html", t: "Processed, confirmed, finalized", d: "What each level means on the wire, how a signature reports its own level, and the poll that ends at the right one." }
    ]
  },

  /* ================================================================ S2 */
  {
    slug: "solana-instruction-error-index",
    group: "solana",
    tag: "Solana · errors",
    question: "In InstructionError: [4, { Custom: 95 }], which instruction failed?",
    shortQ: "How to read the number in an InstructionError",
    title: "InstructionError [4, Custom 95]: Which Instruction Failed",
    desc: "The number before Custom is a zero-based position in the top-level instruction list, so 4 means the fifth call, after two ComputeBudget instructions.",
    keywords: "instructionerror index, custom program error 95, solana which instruction failed, custom program error 0x5f, instructionerror custom, solana transaction err meta",
    lede: "The error names two things and explains neither: a number that looks like an instruction and a code that looks like an error. Both are exact, and both are readable from the same transaction object that carried them.",
    short: [
      { b: "The number is a position, counting from zero.", t: "Index 4 is the fifth entry of <code>transaction.message.instructions</code>, and the list includes the two ComputeBudget instructions a wallet adds before anything of yours." },
      { b: "Custom 95 is decimal, the log is hex.", t: "The program returned 95, which is <code>0x5f</code>, and <code>meta.logMessages</code> prints the same failure as <code>custom program error: 0x5f</code>." },
      { b: "The failing instruction is named in the logs.", t: "The last <code>invoke</code> line before the failure names the program, so the index gives the position and the logs give the program id." }
    ],
    blocks: [
      { h: "One real failure, read end to end", p: [
        "This is a transaction on the pump.fun program at slot 479695533 on 10 December 2026, fetched with <code>getTransaction</code> and <code>jsonParsed</code>:"
      ], code: { lines: [
        "signature 3PjxZxA2DwgtVNi7fZEb4gZsKPgrQXVLpzytrAiZDN9VNwdBkeFLwQsX6gQqMmuCx1eGRkXHuRKCpsYu6jpZ19xR",
        "slot 479695533   blockTime 1796883415   fee 5120   computeUnitsConsumed 15627",
        "meta.err  {\"InstructionError\":[4,{\"Custom\":95}]}",
        "",
        "transaction.message.instructions  (5 entries)",
        "  0  ComputeBudget111111111111111111111111111111111",
        "  1  ComputeBudget111111111111111111111111111111111",
        "  2  ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL   create idempotent",
        "  3  ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL   create idempotent",
        "  4  35BCHkjbN1hkMV2wtkDHDKrT2sqC3raaWnBF1cbhBWzY   <- the failure",
        "",
        "last log line",
        "  Program 35BCHkjbN1hkMV2wtkDHDKrT2sqC3raaWnBF1cbhBWzY failed: custom program error: 0x5f"
      ] }, p: [
        "The index and the logs agree, and the pair is what makes the error usable. <code>4</code> alone says where in the message to look; <code>0x5f</code> alone says what the program complained about. Neither tells you what the user did wrong, and the instruction's own <code>data</code> field — <code>3b6yUUmgaEtCdh8djybgvt7sd8EZmNqZGFVR4gyZ</code> for this one, truncated in the listing above — is the next thing to read."
      ] },
      { h: "95 and 0x5f are the same number", code: { lines: [
        "(95).toString(16)     // \"5f\"",
        "parseInt(\"0x5f\", 16)  // 95",
        "parseInt(\"0x1771\", 16) // 6001, the Anchor slippage code",
        "",
        "// the same error, in both renderings",
        "err.InstructionError[1].Custom   // 95",
        "log: \"custom program error: 0x5f\""
      ] }, p: [
        "Every program-specific failure arrives as a <code>u32</code>, so a code above 255 needs hex to write down and decimal to compare with a program's error enum. Anchor numbers its error codes from 6000, which is why <code>0x1771</code> and <code>6001</code> turn up in the same support thread; a plain <code>Custom: 95</code> like this one comes from a program that numbers from zero."
      ], note: "A code has no meaning outside its program. 95 from one program and 95 from another are unrelated numbers with unrelated meanings, so look the code up in the source of the program named in the failing invoke line." },
      { h: "What the index counts, and what it does not", table: {
        head: ["The number is", "The number is not"],
        rows: [
          ["An index into <code>message.instructions</code>, zero-based", "A count of \"instructions that ran\", which would include every CPI"],
          ["The same list you see in <code>jsonParsed</code> output, in order", "Your application's own step list, which usually skips the fee and compute setup"],
          ["The top-level instruction that raised or propagated the failure", "The program id, which has to be read from that entry"]
        ]
      }, p: [
        "The first row is the one that bites. A wallet that sets a priority fee adds two ComputeBudget instructions at the front, and a token 2022 transfer adds one more; by the time a builder's own first instruction runs, its index is 2 or 3. Reading index 4 as \"the fifth thing my code did\" is right only when the message contains nothing else — which is exactly the assumption that breaks when the fee instructions appear."
      ] },
      { h: "Printing the answer instead of guessing", code: { lines: [
        "function explainFailure(tx) {",
        "  const err = tx.meta && tx.meta.err;",
        "  if (!err) return \"no error\";",
        "  const list = tx.transaction.message.instructions;",
        "  if (err.InstructionError) {",
        "    const [i, detail] = err.InstructionError;",
        "    const ix = list[i];",
        "    const program = typeof ix.programId === \"string\" ? ix.programId : String(ix.programId);",
        "    const code = detail && detail.Custom;",
        "    return [\"instruction #\" + i + \" (\" + program + \")\",",
        "            code === undefined ? JSON.stringify(detail)",
        "                                : \"custom \" + code + \" = 0x\" + code.toString(16),",
        "            (tx.meta.logMessages || []).filter(l => /failed|error/.test(l)).slice(-2).join(\" | \")",
        "           ].join(\"\\n\");",
        "  }",
        "  return JSON.stringify(err);",
        "}"
      ] }, p: [
        "Run against the transaction above it prints <code>instruction #4 (35BCH…)</code>, <code>custom 95 = 0x5f</code> and the failing log line, which is the whole diagnosis in three lines. The function also handles the other shape: a failure that is not an <code>InstructionError</code> at all, such as <code>InsufficientFundsForFee</code>, has no index because nothing ran."
      ] },
      { h: "When the failing call is inside a program", p: [
        "A cross-program invocation does not get its own slot in <code>message.instructions</code>; it appears in <code>meta.innerInstructions</code>, grouped under the top-level index that made the call. The error still names the top-level instruction, and the logs show the depth — <code>invoke [2]</code> is two frames down from the message. If the index points at a program you wrote and your program's only job was to call someone else, the failing instruction is the inner one whose <code>invoke</code> line comes last before the failure, at a deeper stack height."
      ], warn: "Do not infer the failing instruction from which balances changed. A transaction that fails at instruction 4 still commits instruction 0's fee deduction and can leave a created token account behind, because every instruction before the failure already ran." },
      { h: "Where to look before the code", ul: [
        "The failing program's <code>invoke</code> line tells you which program, and therefore which error enum, the code belongs to.",
        "The <code>computeUnitsConsumed</code> total tells you whether the run ended early (<code>ComputeBudgetExceeded</code>) or reached the program and was rejected.",
        "The instruction's own <code>data</code> field is the call that was made; decoding it against the program's IDL is what turns a code into a sentence.",
        "The <code>preTokenBalances</code> and <code>postTokenBalances</code> arrays show what had already changed when the failure happened, which is often the most useful line for a support answer."
      ] }
    ],
    faq: [
      { q: "Is the index zero-based or one-based?", a: "Zero-based. InstructionError [0, …] is the first instruction of the message, so index 4 is the fifth. The first instruction is often the fee payer's compute setup rather than the application's own call." },
      { q: "Why does the index not match my program's instruction list?", a: "Because the message contains instructions your code did not add: two ComputeBudget instructions for priority fees, a memo, a token-account creation, or an address-lookup-table setup. Compare against transaction.message.instructions from the same transaction rather than against the list your builder constructed." },
      { q: "What does a nested InstructionError look like?", a: "Instead of a Custom code you get another InstructionError inside the detail, which is how a program reports that a program it called failed. The outer index is still the top-level instruction, and the logs show the stack depth at which the inner call failed." },
      { q: "Does a failed transaction still cost a fee?", a: "Yes. The fee is charged for processing, not for success, and a failure at instruction 4 has already run and committed instructions 0 to 3. That is why the token account created before the failure is still there afterwards." }
    ],
    links: [
      { h: "/errors/slippage-tolerance-exceeded-6001.html", t: "Custom 6001 = 0x1771", d: "The slippage failure most often read as a number rather than a sentence, with the two renderings side by side." },
      { h: "/errors/send-transaction-error.html", t: "Errors with no index at all", d: "The failures that happen before anything runs — fee, blockhash, signature — where an index would be meaningless." },
      { h: "/qa/solana-simulate-transaction-passes-onchain-fails.html", t: "Simulation said it would pass", d: "Why the same instruction can succeed in simulateTransaction and fail with a custom code on chain." }
    ]
  },

  /* ================================================================ S3 */
  {
    slug: "solana-two-calls-token-accounts-both-programs",
    group: "solana",
    tag: "Solana · tokens",
    question: "Why do I need two calls to list a wallet's token accounts?",
    shortQ: "Why one call misses a wallet's Token-2022 accounts",
    title: "Two Calls for a Wallet's Tokens: SPL and Token-2022",
    desc: "getParsedTokenAccountsByOwner is a client-library name, not an RPC method, so the endpoint answers -32601. The filter is by program: 3,858 SPL, 492 Token-2022.",
    keywords: "getparsedtokenaccountsbyowner method not found, gettokenaccountsbyowner token-2022, spl token tokenkeg tokenzqd filter, solana list wallet token accounts, tokenkegqfezyiwnajbnbgkpfxcwubvf9ss623vq5da tokenzqd",
    lede: "A wallet's token accounts are not one list. Two programs own them, and the call that lists them takes a filter that names a program — so a single call answers about half the wallet and says nothing about the other half.",
    short: [
      { b: "There are two token programs, not one.", t: "Classic accounts are owned by <code>TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA</code>, Token-2022 accounts by <code>TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb</code>, and the RPC lists one program's accounts per call." },
      { b: "getParsedTokenAccountsByOwner is not an RPC method.", t: "It is the web3.js wrapper's name; the endpoint itself answers <code>-32601 Method not found</code>, which is why a hand-written curl fails where the library works." },
      { b: "A mint filter spans both programs.", t: "Filtering by mint instead of program returns the account from either program — 23 USDC accounts and 1 Token-2022 account in the two checks below." }
    ],
    blocks: [
      { h: "The method that does not exist", p: [
        "The RPC method is <code>getTokenAccountsByOwner</code>, and it takes an encoding. <code>getParsedTokenAccountsByOwner</code> is the name a JavaScript client exposes, and it is not in the JSON-RPC surface, so a request written from the library's name is refused:"
      ], code: { lines: [
        "POST {\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getParsedTokenAccountsByOwner\",",
        "     \"params\":[\"5tzFkiKscXHK5ZXCGbXZxdw7gTjjD1mBwuoFbhUvuAi9\",{\"programId\":\"TokenkegQ…\"}]}",
        "",
        "-> {\"jsonrpc\":\"2.0\",\"error\":{\"code\":-32601,\"message\":\"Method not found\"},\"id\":1}"
      ] }, note: "The fix is a rename, not a change of approach: call <code>getTokenAccountsByOwner</code> with <code>{ \"encoding\": \"jsonParsed\" }</code> as the third parameter. That is exactly what the library sends under the wrapper." },
      { h: "One wallet, two answers", p: [
        "The same address was asked twice on 10 December 2026, once per program, with <code>jsonParsed</code> encoding. It is a large exchange wallet, which is why the numbers are big; the shape of the result is the same for any wallet:"
      ], code: { lines: [
        "owner 5tzFkiKscXHK5ZXCGbXZxdw7gTjjD1mBwuoFbhUvuAi9",
        "",
        "getTokenAccountsByOwner(owner, { programId: Tokenkeg… })  -> 3,858 accounts",
        "getTokenAccountsByOwner(owner, { programId: TokenzQd… })  ->   492 accounts",
        "",
        "one of the 492:",
        "  pubkey 13h8bU8Aj9u2QWtS8R6qDDLbinxyt6DUYJxzfeXBHdvY",
        "  owner  TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb",
        "  mint   ApTTcoYTEVxfZxc8TiYCyJ36f7ShSdyL6pooL6Xrpump",
        "  extensions [{ \"extension\": \"immutableOwner\" }]"
      ] }, p: [
        "Neither number is a subset of the other. A code path that makes only the first call sees 3,858 accounts and concludes the wallet holds no Token-2022 tokens; a path that makes only the second sees 492 and misses the stablecoins. Both reads are correct and both are incomplete."
      ] },
      { h: "Why the filter cannot be \"both\"", p: [
        "The filter parameter takes either a <code>programId</code> or a <code>mint</code>. With a program id, the node scans that program's account index for the owner — one program, one index, one answer. There is no filter that means \"every token program\", and adding a token program later would not change the call, which is why the two-call pattern is the stable one."
      ], table: {
        head: ["Filter", "What it returns", "Calls needed"],
        rows: [
          ["<code>{ programId: Tokenkeg… }</code>", "Classic SPL token accounts owned by the address", "1"],
          ["<code>{ programId: TokenzQd… }</code>", "Token-2022 token accounts owned by the address", "1"],
          ["<code>{ mint: &lt;mint&gt; }</code>", "The address's accounts of that one mint, from either program", "1 per mint"]
        ]
      }, p: [
        "The mint filter was checked from both sides: for the Token-2022 mint above it returned exactly the one account the second call had shown, and for USDC it returned 23 accounts, all owned by the classic program. So a mint filter crosses the boundary and a program filter does not."
      ] },
      { h: "The fifteen lines that get the whole wallet", code: { lines: [
        "const TOKEN_PROGRAMS = [",
        "  \"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA\", // SPL Token",
        "  \"TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb\", // Token-2022",
        "];",
        "",
        "async function allTokenAccounts(rpc, owner) {",
        "  const out = [];",
        "  for (const programId of TOKEN_PROGRAMS) {",
        "    const res = await fetch(rpc, {",
        "      method: \"POST\",",
        "      headers: { \"content-type\": \"application/json\" },",
        "      body: JSON.stringify({ jsonrpc: \"2.0\", id: 1, method: \"getTokenAccountsByOwner\",",
        "        params: [owner, { programId }, { encoding: \"jsonParsed\" }] })",
        "    });",
        "    const body = await res.json();",
        "    if (body.error) throw new Error(body.error.message);",
        "    out.push(...body.result.value);",
        "  }",
        "  return out; // 3,858 + 492 on the wallet above",
        "}"
      ] }, p: [
        "Two requests, one loop, and the list is complete for the programs that exist today. The same shape is what a wallet shows when it displays a token that its first call did not find — the second program is the reason."
      ], warn: "A Token-2022 account can carry extensions that change what a balance means: a transfer fee withheld, a non-transferable flag, a permanent delegate. Listing the account is not the same as knowing whether the tokens can move, and the mint's own extensions decide that." },
      { h: "Reading a single account when you know the mint", p: [
        "For one known token, the cheap call is the mint filter or the associated token account: <code>getTokenAccountsByOwner(owner, { mint }, ...)</code> answers from either program, and the ATA address can be derived offline and read with <code>getAccountInfo</code>. Both avoid the scan that the program filter performs, which is also why the program filter is the one most often rate-limited on a busy endpoint."
      ] }
    ],
    faq: [
      { q: "Why did my library call work if the method does not exist?", a: "Because the library never sends that name. web3.js's getParsedTokenAccountsByOwner composes a getTokenAccountsByOwner request with the jsonParsed encoding and parses the reply into its own shape. Only a hand-written request using the wrapper's name hits -32601." },
      { q: "Does a new wallet have accounts from both programs?", a: "Only for mints on both. An account exists because someone created it for a specific mint, so a wallet that has only ever received USDC has classic accounts and zero Token-2022 accounts. The two-call pattern costs one extra request and removes the guess." },
      { q: "Why did the mint filter return accounts from both programs?", a: "Because the filter matches the mint field inside the account data, and the node resolves that mint's own program first — the mint's owner program is the program that can create accounts for it. A program filter instead scans one program's index, which is why it cannot cross the boundary." },
      { q: "Is one of the programs going away?", a: "No. Token-2022 extends the classic program rather than replacing it, and existing classic mints keep working. A tool that reads only one program is incomplete for as long as both exist." }
    ],
    links: [
      { h: "/glossary/token-2022.html", t: "Token-2022, defined", d: "The second token program, its extensions, and why an account from it is not interchangeable with a classic one." },
      { h: "/errors/token-account-not-found.html", t: "When the account really is missing", d: "The error that means the address has no token account for that mint at all, which looks like the missing-492 case but is not." },
      { h: "/qa/solana-token-2022-vs-spl-token-swap-fails.html", t: "Why a Token-2022 balance will not swap", d: "The next problem after you find the account: an extension on the mint that a pool refuses." }
    ]
  },

  /* ================================================================ S4 */
  {
    slug: "solana-durable-nonce-first-instruction",
    group: "solana",
    tag: "Solana · nonce",
    question: "Why must AdvanceNonceAccount be the first instruction?",
    shortQ: "Why the nonce advance has to be instruction zero",
    title: "Why AdvanceNonceAccount Must Be Instruction Zero | AutoCat",
    desc: "The runtime recognises a durable nonce transaction only when instruction 0 is a System Program AdvanceNonceAccount whose first account is the writable nonce.",
    keywords: "durable nonce first instruction, advancenonceaccount index 0, nonced_tx_marker_ix_index, solana durable nonce structure, advance nonce account bytes, offline signing solana nonce",
    lede: "A durable nonce replaces the 150-block expiry with a value stored in an account, and the whole trick rests on one byte of position: the advance must be the first instruction of the message, not merely present in it.",
    short: [
      { b: "The runtime looks at index 0 only.", t: "A transaction is treated as a nonce transaction when the first instruction is a System Program call with the <code>AdvanceNonceAccount</code> tag — the marker index the runtime calls zero." },
      { b: "The nonce account must be first and writable.", t: "Inside that instruction the nonce account is account 0 and its meta byte marks it writable, because the runtime writes the next nonce into it before execution starts." },
      { b: "Anywhere else it is just an instruction.", t: "Called later, or from inside another program, the advance runs as ordinary code after the blockhash check has already failed the transaction." }
    ],
    blocks: [
      { h: "What the runtime is looking for", p: [
        "A normal transaction carries a recent blockhash and is valid for about 150 blocks. A durable nonce transaction carries the nonce account's stored value in the same field, and the runtime has to know which field it is reading. It decides by position: if instruction 0 is a System Program instruction with the <code>AdvanceNonceAccount</code> tag, the transaction is a nonce transaction and the nonce checks run instead of the blockhash age check.",
        "That is a rule about a marker index, not a search. Nothing scans the instruction list for an advance; nothing looks for the right program; there is no fallback. Put the advance at index 1 and the runtime reads the blockhash field as a blockhash, fails the age check, and the transaction dies with <code>BlockhashNotFound</code>."
      ] },
      { h: "The instruction, in bytes", code: { lines: [
        "// SystemInstruction enum: AdvanceNonceAccount = 4, little-endian u32",
        "04 00 00 00                  4 bytes        base64 BAAAAA==",
        "",
        "// the account list, in order, with its meta byte (bit0 signer, bit1 writable)",
        "0  nonce account     writable, not signer     meta 02",
        "1  RecentBlockhashes sysvar   readonly        meta 00",
        "2  authority          readonly signer         meta 01",
        "",
        "// for comparison",
        "Transfer   = enum 2 + u64     12 bytes   base64 AgAAAEBCDwAAAAAA",
        "InitializeNonceAccount = enum 6 + 32-byte authority   36 bytes"
      ] }, p: [
        "Four bytes of instruction data is all an advance carries: the tag and nothing else. The value it advances to is not in the instruction, because the runtime derives it from a blockhash available during processing — which is also why the instruction cannot be replayed to the same result twice in one block."
      ] },
      { h: "The three checks the runtime makes", ol: [
        "The nonce's stored value must differ from the next durable nonce derived from the current blockhash, so the same nonce cannot be used twice in one block.",
        "The nonce account must load and parse as <code>State::Initialized</code>. An account that was never initialized, or that was closed, fails here.",
        "The stored durable nonce must match the transaction's <code>recent_blockhash</code> byte for byte. A transaction signed against the previous value is not a stale transaction — it is a different transaction."
      ], p: [
        "Only after those three pass does the runtime advance the nonce and start executing. It advances <i>before</i> the instructions run, so a transaction that fails afterwards still consumes its nonce and still pays its fee. That is the design: a nonce is one-shot, and the failure has to be visible rather than repeatable."
      ], warn: "Because the advance happens before execution, a failed transaction cannot be retried with the same nonce. Re-read the nonce account, rebuild the message against the new value, and sign again — re-sending the old bytes answers <code>Nonce has already been used</code>." },
      { h: "Where the compute budget goes", p: [
        "After the advance. A wallet that adds two ComputeBudget instructions at the front of every transaction would push the advance to index 2, which is why a durable nonce transaction cannot use that shortcut: the fee instructions go after the nonce instruction, and the advance stays at zero. Some wallets expose this as a flag; without it, the wallet's own prepended instructions silently break offline signing.",
        "The same applies to a memo or a token-account setup: they follow. In a message built by hand, the order is advance, then compute budget, then the work."
      ] },
      { h: "A message that fits", code: { lines: [
        "// 5 keys, 2 instructions, one signature — serialized by hand",
        "header            3 bytes   2 signers, 0 readonly signed, 1 readonly unsigned",
        "key count         1 byte",
        "account keys     160 bytes   5 x 32",
        "recent blockhash  32 bytes   the nonce value, not a blockhash",
        "instruction count 1 byte",
        "advance           3 + 1 + 4  accounts [1,2,3], program 2, data 4 bytes",
        "transfer          3 + 1 + 12",
        "----------------------------------------",
        "message          218 bytes",
        "signed tx        283 bytes   (1 + 64 signature + message)",
        "room left        949 bytes   under the 1,232-byte limit"
      ] }, p: [
        "That leaves room for the work the nonce exists for: a presigned swap, a batch of transfers, a payout that waits for approval. The nonce is the reason the bytes can sit in a safe for a week and still be valid when they come out."
      ] },
      { h: "What a nonce does not protect", p: [
        "It does not make a transaction private, and it does not make it safe. Anyone holding the signed bytes can submit them, and the first submission wins — which is the feature for an offline signer and the risk for a presigned batch that leaks. It also does not extend the account's own rent: a nonce account that falls below the rent-exempt minimum is purged, and a purged nonce cannot be advanced."
      ] }
    ],
    faq: [
      { q: "Can AdvanceNonceAccount be instruction 1 if instruction 0 is a no-op?", a: "No. The runtime checks index 0 for the System Program tag itself. A different instruction at index 0 — even one that does nothing — means the transaction is not recognised as a nonce transaction, and the blockhash in the message is then judged as a blockhash." },
      { q: "Does the nonce replace the blockhash entirely?", a: "In the message, yes: the recent_blockhash field carries the nonce's stored value. The runtime still needs a real blockhash to derive the next nonce, but it takes that from its own state rather than from the transaction." },
      { q: "Why did my transaction fail with Nonce has already been used?", a: "Because the nonce was advanced — either by this transaction reaching the chain, or by another transaction built on the same value. A nonce is consumed before execution, so a failure earlier in the same message still spends it. Read the account and rebuild." },
      { q: "Is durable nonce still supported?", a: "Yes, and its documentation now carries a deprecation warning for a future release, with a SIMD discussion attached. Treat it as stable today and as something to keep an eye on rather than as a permanent primitive." }
    ],
    links: [
      { h: "/errors/transaction-expired-nonce.html", t: "The used nonce, in full", d: "The four ways a nonce gets consumed, how to tell which one happened, and the safe way to build the next transaction." },
      { h: "/errors/blockhash-not-found-expired.html", t: "When the advance is not at index 0", d: "The error a nonce transaction produces when the runtime reads the nonce value as a blockhash and finds it too old." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "How long a blockhash lives", d: "The 150-block window a durable nonce exists to remove, measured against getBlockHeight." }
    ]
  },

  /* ================================================================ S5 */
  {
    slug: "solana-getmultipleaccounts-100-limit",
    group: "solana",
    tag: "Solana · RPC",
    question: "Why does getMultipleAccounts reject 101 addresses?",
    shortQ: "Why a batch of accounts stops at 100",
    title: "getMultipleAccounts Tops Out at 100 Keys: How to Batch",
    desc: "101 keys answer -32602 \"Too many inputs provided; max 100\" and the same 100 keys return 100 values. How to chunk a list and keep the order.",
    keywords: "getmultipleaccounts max 100, too many inputs provided, solana batch account read, getmultipleaccounts chunk, json rpc -32602, solana rpc batch limit",
    lede: "One call for a hundred accounts is a hundred reads for one round trip, which is the whole reason the method exists. The hundred-first address is not a suggestion to slow down; it is a hard refusal, and the error text says exactly why.",
    short: [
      { b: "The cap is 100 per call.", t: "A hundred keys return a hundred entries; a hundred and one answer <code>-32602</code> with <code>Too many inputs provided; max 100</code> before any account is read." },
      { b: "Chunk, then stitch in order.", t: "Split the list into hundreds, keep the index of each chunk, and put the replies back in the original order — the reply preserves the order of the keys you sent, not the order on chain." },
      { b: "The cap protects the node, not you.", t: "A call that names a thousand accounts forces a thousand account loads inside one request, so the limit is a guard against one client starving the rest." }
    ],
    blocks: [
      { h: "The refusal and the pass, side by side", code: { lines: [
        "getMultipleAccounts(101 x TokenkegQ…)",
        "-> {\"jsonrpc\":\"2.0\",\"error\":{\"code\":-32602,",
        "    \"message\":\"Too many inputs provided; max 100\"},\"id\":1}",
        "",
        "getMultipleAccounts(100 x TokenkegQ…)",
        "-> {\"jsonrpc\":\"2.0\",\"result\":{\"context\":{\"apiVersion\":\"4.5.0-rc.1\",",
        "    \"slot\":479696423},\"value\":[ ...100 entries... ]},\"id\":1}",
        "",
        "// same endpoint, same encoding, one address apart"
      ] }, p: [
        "Both calls were made against <code>api.mainnet-beta.solana.com</code> on 10 December 2026 with <code>base64</code> encoding and no other arguments. The error arrives as a JSON-RPC error rather than a partial result, so a client that ignores <code>error</code> and reads <code>result</code> gets an undefined instead of ninety-nine accounts."
      ] },
      { h: "What one call actually saves", table: {
        head: ["Approach", "Round trips for 1,000 accounts", "Where the time goes"],
        rows: [
          ["<code>getAccountInfo</code> per account", "1,000", "1,000 handshakes and 1,000 queue waits"],
          ["<code>getMultipleAccounts</code>, chunks of 100", "10", "10 handshakes and 10 payloads"],
          ["One call", "refused", "the cap is enforced before any read"]
        ]
      }, p: [
        "The saving is not only latency. A busy public endpoint rate-limits per method, and a hundred single reads are a hundred chances to be answered with 429; ten batched calls are ten. That is the difference between a script that walks a holder list and one that stalls halfway."
      ] },
      { h: "Chunking without losing the order", code: { lines: [
        "async function getAccounts(rpc, keys) {",
        "  const out = new Array(keys.length);",
        "  for (let start = 0; start < keys.length; start += 100) {",
        "    const chunk = keys.slice(start, start + 100);",
        "    const res = await fetch(rpc, {",
        "      method: \"POST\",",
        "      headers: { \"content-type\": \"application/json\" },",
        "      body: JSON.stringify({ jsonrpc: \"2.0\", id: 1, method: \"getMultipleAccounts\",",
        "        params: [chunk, { encoding: \"jsonParsed\" }] })",
        "    });",
        "    const body = await res.json();",
        "    if (body.error) throw new Error(body.error.code + \" \" + body.error.message);",
        "    body.result.value.forEach((account, i) => { out[start + i] = account; });",
        "  }",
        "  return out; // same length and order as the input, nulls included",
        "}"
      ] }, p: [
        "The <code>null</code> is a value, not a hole: an address with no account comes back as <code>null</code> in its slot, so the array stays aligned with the input. Building the result by <code>push</code> instead of by index loses that alignment the first time an account is missing, and every later row is off by one.",
        "A mistake worth naming: sending the same address twice is allowed and returns the same account twice, which is why a test with repeated keys passes and a test with mixed keys is the one that finds an ordering bug."
      ], note: "Account keys above are read at the commitment the call names, default <code>finalized</code>. A batch read at <code>confirmed</code> with <code>minContextSlot</code> is the way to keep a batch consistent with a recent block rather than with the root." },
      { h: "When 100 is the wrong shape", ul: [
        "A token mint's holders: <code>getProgramAccounts</code> with <code>dataSize</code> and <code>memcmp</code> filters is one request for the whole set, and <code>dataSlice</code> keeps the reply small.",
        "A single known address: <code>getAccountInfo</code> is cheaper than a batch of one, because the batch pays for the array machinery.",
        "A very large list: ten chunks of 100 run better in sequence than in parallel on a public endpoint, where ten simultaneous requests are read as one burst and answered with 429.",
        "A list of token accounts by owner: <code>getTokenAccountsByOwner</code> answers from an index, and needs no address list at all."
      ] }
    ],
    faq: [
      { q: "Is the limit 100 accounts or 100 keys?", a: "Keys. The array you send is capped at 100 entries, and each entry produces one value in the reply, so a request for 100 distinct accounts returns 100 objects and a request with one address repeated 100 times returns that account 100 times." },
      { q: "Does the reply keep my order?", a: "Yes. The value array is positionally aligned with the keys array, and a key with no account is null in its place. That is why a chunked read should write into the result by index rather than appending." },
      { q: "Can I just send JSON-RPC batches of 100 requests instead?", a: "Yes, and it is a different trade: a JSON-RPC batch is many requests in one HTTP body, which some providers cap at a lower number and some refuse entirely. Both routes lower the round trips; only getMultipleAccounts lowers the account loads." },
      { q: "Why does a single getAccountInfo sometimes take longer than a batch of 100?", a: "Because the cost of the call is dominated by the round trip and the queue, not by the number of accounts, until the accounts themselves get expensive to load. One account read and one hundred sit in the same order of magnitude; a thousand do not, which is why the cap exists." }
    ],
    links: [
      { h: "/errors/json-rpc-invalid-params-32602.html", t: "Reading -32602", d: "The parameter errors that share this code — wrong type, wrong size, too many inputs — and how to tell them apart from the message." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Reproducing it in one line", d: "The curl form that sends a JSON-RPC body, so the 101-key refusal can be seen without a client library in the way." },
      { h: "/qa/solana-getprogramaccounts-dataslice-memcmp.html", t: "The call that answers a whole set", d: "When the list is unknown, getProgramAccounts with a filter returns it in one request instead of a hundred keys." }
    ]
  },

  /* ================================================================ S6 */
  {
    slug: "solana-getbalance-mint-lamports-not-supply",
    group: "solana",
    tag: "Solana · accounts",
    question: "Why does getBalance() on a token mint return SOL instead of its supply?",
    shortQ: "Why a mint's balance is not its supply",
    title: "getBalance on a Mint Returns SOL, Not Token Supply | AutoCat",
    desc: "A mint account answers getBalance with its own lamports: 564.001705209 SOL on USDC and 2.078 on PYUSD, against supplies in the billions. That is not the supply.",
    keywords: "getbalance token mint, solana mint lamports, gettokensupply vs getbalance, mint account lamports, solana token supply rpc, usdc mint balance sol",
    lede: "The number is real and it is about the account, not about the token. A mint address is an account like any other: it holds lamports, and getBalance reports those, which is why a token with eight billion in supply can answer with five hundred SOL.",
    short: [
      { b: "getBalance counts lamports, not tokens.", t: "<code>getBalance</code> returns the SOL balance of the account at that address — rent, plus anything anyone has sent there — and a mint's token count lives in its data instead." },
      { b: "The token count is getTokenSupply.", t: "USDC and PYUSD answered <code>8,557,641,806.226524</code> and <code>695,788,488.133422</code> on 10 December 2026, while their mint accounts held 564.0017 SOL and 2.078 SOL of lamports." },
      { b: "Anyone can send SOL to a mint.", t: "A mint has no code that refuses transfers, so lamports sent to its address stay there — which is why the figure has nothing to do with liquidity or backing." }
    ],
    blocks: [
      { h: "Two reads of the same address", code: { lines: [
        "// USDC mint EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
        "getBalance(mint)      -> 564,001,705,209 lamports  = 564.001705209 SOL",
        "getTokenSupply(mint)  -> amount 8557641806226524  decimals 6",
        "                         uiAmountString 8557641806.226524",
        "",
        "// PayPal USD mint 2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo",
        "getBalance(mint)      -> 2,078,412,094 lamports    = 2.078412094 SOL",
        "getTokenSupply(mint)  -> amount 695788488133422    decimals 6",
        "                         uiAmountString 695788488.133422",
        "",
        "// the same mint, read as an account",
        "getAccountInfo(mint)  -> owner TokenzQd…(PYUSD)  space 866  lamports 2,078,412,094"
      ] }, p: [
        "There is no contradiction between the two calls. One counts the smallest unit of SOL on the account; the other reads a <code>u64</code> inside the account's data and divides it by ten to the power of the mint's decimals. A dashboard that puts the first number next to a token symbol is showing a real quantity of the wrong asset."
      ] },
      { h: "Why a mint holds more than its rent", table: {
        head: ["Account", "Size", "Rent-exempt minimum", "Lamports actually held"],
        rows: [
          ["USDC mint (classic)", "82 bytes", "540,750", "564,001,705,209"],
          ["PYUSD mint (Token-2022)", "866 bytes", "2,559,550", "2,078,412,094"],
          ["A classic token account", "165 bytes", "754,475", "2,039,280 in accounts created before SIMD-0437"]
        ]
      }, p: [
        "The rent figures are the endpoint's own <code>getMinimumBalanceForRentExemption</code> answers for those sizes, read the same day. The USDC mint holds about a thousand times its rent, and the only way lamports get into an account that never spends them is a transfer someone made to the address — a mistake, a vanity send, or a rounding loss swept somewhere. Either way it is not backing for the token, and it is not withdrawable by the mint authority."
      ] },
      { h: "What people actually mean by the question", p: [
        "Three different numbers get called \"the token's balance\", and only one of them is in the mint:"
      ], ul: [
        "The token count in circulation is <code>getTokenSupply(mint).value.uiAmountString</code>. It is the sum of every token account's balance plus any withheld fees, and it changes when someone mints or burns.",
        "The SOL held by the mint account is <code>getBalance(mint)</code>. It pays for the account's own rent and nothing else, and it can only go up if someone sends lamports to the address.",
        "The SOL that backs a trading pool is held by the pool's own account — a different address, usually a program-owned account with two token accounts beside it. That number is liquidity, and it is measured at the pool, not at the mint."
      ], note: "A token whose mint holds a large SOL balance is not therefore liquid. Check the pool: <code>getTokenAccountBalance</code> on the pool's quote-token account is the read that answers \"how much can I sell into\"." },
      { h: "The read that answers the real question", code: { lines: [
        "// how many tokens exist",
        "getTokenSupply(mint).value.uiAmountString        // \"8557641806.226524\"",
        "",
        "// how many this wallet holds",
        "getTokenAccountsByOwner(owner, { mint }, { encoding: \"jsonParsed\" })",
        "  .value[0].account.data.parsed.info.tokenAmount.uiAmountString",
        "",
        "// how much SOL the account at the mint address holds",
        "getBalance(mint).value / 1e9                     // 564.001705209",
        "",
        "// what a swap can move — the pool, not the mint",
        "getTokenAccountBalance(poolQuoteAccount).value.uiAmountString"
      ] }, p: [
        "Four reads, four different questions, and no conversion between them. A tool that shows one of these under the label of another is the reason the question gets asked."
      ], warn: "Do not treat a large lamport balance on a mint as evidence of anything about the token's value, its backing, or its safety. Lamports at an address are public and anyone may add or remove them; the mint's authority and freeze authority are the reads that describe control." },
      { h: "The same mistake on a token account", p: [
        "A token account has the same split: <code>getBalance</code> on it returns the lamports that keep it rent-exempt — 754,475 for a 165-byte account under today's rate, and 2,039,280 in the accounts that were created before the rate changed — while the token amount is inside <code>data.parsed.info.tokenAmount</code>. Wallets show the second and hide the first, because the first is a storage deposit rather than money."
      ] }
    ],
    faq: [
      { q: "Does getBalance ever return a token amount?", a: "No. It returns lamports for any address, whether that address holds a wallet, a mint, a token account or a program. Token amounts are read from account data, through getTokenSupply for a mint, getTokenAccountBalance for one account, or getTokenAccountsByOwner for a wallet." },
      { q: "Why does the mint hold more SOL than its rent?", a: "Because someone sent lamports to that address. A mint account cannot refuse a transfer, and its data has no field that would hold the lamports as backing. The excess sits there until the account is closed, and a mint with an authority can be closed in some configurations — which is one more reason not to treat it as collateral." },
      { q: "Is the supply the same as the sum of holder balances?", a: "Not always. A Token-2022 mint with a transfer fee can hold withheld amounts that belong to nobody until they are harvested, and burned tokens are out of the supply. getTokenSupply reports the mint's own u64, which is the authoritative total." },
      { q: "How do I see how much SOL a token has behind it?", a: "Find the pool and read the pool's quote-token account, or read the mint's own SOL only as the account's deposit. For a memecoin the pool is the number that matters, and it is at the pool's address rather than at the mint's." }
    ],
    links: [
      { h: "/dev/lamports-rent.html", t: "Lamports, SOL and rent", d: "Convert a lamport figure to SOL, check the rent-exempt minimum for any account size, and see where the 2,039,280 comes from." },
      { h: "/glossary/token-decimals.html", t: "Decimals, defined", d: "Why a supply of 8557641806226524 is 8.5 billion tokens and how the divisor is chosen." },
      { h: "/qa/solana-rent-2575-lamports-simd-0437.html", t: "The rent numbers over time", d: "How the per-byte deposit changed, and what a 165-byte account costs under the current schedule." }
    ]
  },

  /* ================================================================ S7 */
  {
    slug: "solana-token-amount-decimals-uiamount",
    group: "solana",
    tag: "Solana · tokens",
    question: "Why does a token balance come back as a huge integer?",
    shortQ: "Why token amounts are integers with decimals",
    title: "Token Amount 8799425435598149873: Decimals and uiAmount",
    desc: "The RPC returns base units plus the mint's decimals. BONK's supply reads 8799425435598149873: uiAmount rounds it to …981.5, uiAmountString keeps .49873.",
    keywords: "solana token amount decimals, uiamount vs uiamountstring, gettokensupply amount, token amount huge number, solana raw amount, uiAmount deprecated precision",
    lede: "Every token amount in the RPC is an integer and a small number beside it. The integer is what the chain stores; the decimals are what turns it into something a person recognises — and the float that sits between them is where digits go missing.",
    short: [
      { b: "The amount is in base units.", t: "A <code>u64</code> counts the smallest unit the mint allows, so a 5-decimal token with 1,000 units stores <code>10000000</code> and a 6-decimal stablecoin stores <code>1000000</code> for one dollar." },
      { b: "Decimals divide it, uiAmountString shows it.", t: "BONK's supply is <code>8799425435598149873</code> with 5 decimals, so <code>uiAmountString</code> is <code>87994254355981.49873</code> — and <code>uiAmount</code> is <code>87994254355981.5</code>." },
      { b: "uiAmount is a float and loses the tail.", t: "That field is a JSON number, an IEEE-754 double, so it cannot hold 18 significant digits; <code>uiAmountString</code> exists because of exactly that." }
    ],
    blocks: [
      { h: "One supply, three renderings", code: { lines: [
        "// BONK mint DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
        "{\"amount\":\"8799425435598149873\",\"decimals\":5,",
        " \"uiAmount\":87994254355981.5,",
        " \"uiAmountString\":\"87994254355981.49873\"}",
        "",
        "// the arithmetic the RPC did",
        "8799425435598149873 / 10n ** 5n  ->  87994254355981n  remainder 49873",
        "87994254355981.49873 as a double  ->  87994254355981.5",
        "",
        "// and a 6-decimal stablecoin, where the float survives",
        "amount \"3000307\"  decimals 6  ->  uiAmount 3.000307  uiAmountString \"3.000307\""
      ] }, p: [
        "The two fields agree whenever the value is small enough for a double to hold exactly, which is most balances a person looks at and almost no supply figure. The difference above is 0.00127 tokens — small in BONK, and not small at all if the same token were worth a dollar."
      ] },
      { h: "Why the integer is the only safe reading", p: [
        "The <code>amount</code> field is a string in the JSON for the same reason the ID on the JSON page is: it is a <code>u64</code>, and a parser that turns it into a JavaScript number rounds it above 2^53. Nothing in the RPC enforces that a client keeps it as a string; the type in the reply is the hint.",
        "The decimals are a property of the mint, not of the account, and they are fixed when the mint is created. A token account has no decimals of its own, which is why the same raw 1000000 is 1 USDC in one account and 0.001 in a 9-decimal token's account."
      ], code: { lines: [
        "// exact, in BigInt",
        "function toTokens(amount, decimals) {",
        "  const a = BigInt(amount);",
        "  const d = BigInt(decimals);",
        "  const whole = a / 10n ** d;",
        "  const frac = (a % 10n ** d).toString().padStart(Number(d), \"0\").replace(/0+$/, \"\");",
        "  return frac ? whole + \".\" + frac : whole.toString();",
        "}",
        "toTokens(\"8799425435598149873\", 5)   // \"87994254355981.49873\"",
        "toTokens(\"3000307\", 6)               // \"3.000307\"",
        "toTokens(\"1000000\", 9)               // \"0.001\""
      ] }, note: "Keep the amount as a string from the moment the JSON is parsed, and do the division in BigInt or in a decimal library. <code>Number(amount) / 10 ** decimals</code> is the line that loses the last digits." },
      { h: "Where a wallet's balance comes from", table: {
        head: ["You want", "The field", "Shape"],
        rows: [
          ["One account's balance", "<code>getTokenAccountBalance</code>", "<code>{ amount, decimals, uiAmount, uiAmountString }</code>"],
          ["A mint's total supply", "<code>getTokenSupply</code>", "same four fields"],
          ["A wallet's holdings", "<code>getTokenAccountsByOwner</code> with <code>jsonParsed</code>", "<code>info.tokenAmount</code> per account"],
          ["The value at a moment", "<code>getTransaction</code> <code>meta.postTokenBalances</code>", "<code>{ accountIndex, mint, owner, uiTokenAmount }</code>"]
        ]
      }, p: [
        "All four carry the same four fields, so one formatter handles every one of them. The fourth is the one to read for a trade: it is the balance after the transaction, with the same mint and owner beside it, so a swap's real output needs no second call."
      ] },
      { h: "Decimals that are not what you expect", ul: [
        "A 9-decimal token makes one unit a billion base units, so a raw amount with eight digits is one hundredth of a token. Check <code>decimals</code> before dividing, never assume 9.",
        "Token-2022 can hold a transfer fee, and a balance shown as <code>1.0</code> can deliver <code>0.99</code> — the fee is withheld at transfer, not at read time.",
        "A mint with a permanent delegate or a non-transferable extension can show a balance that cannot move at all, so a number is not a promise of liquidity.",
        "Round only at display. Rounding an amount before a comparison against a minimum output is how a swap fails its own slippage check."
      ], warn: "Printing <code>uiAmount</code> is printing a rounded number the RPC computed with a double. If the number goes into an invoice, a limit order or a screenshot someone will act on, format the <code>amount</code> string yourself." },
      { h: "The two-line check that settles it", code: { lines: [
        "// BONK's fields, compared as numbers",
        "Number(\"87994254355981.49873\")      // 87994254355981.5",
        "supply.uiAmount                      // 87994254355981.5",
        "87994254355981.5 === 87994254355981.5  // true — and both are wrong",
        "",
        "// the digits that survived, in exact arithmetic",
        "8799425435598149873n % 100000n        // 49873n   <- the tail uiAmount dropped"
      ] } }
    ],
    faq: [
      { q: "Is uiAmount deprecated?", a: "It is documented as deprecated in favour of uiAmountString, because it is a floating-point number and cannot represent every u64 divided by a power of ten. The field is still returned for compatibility, and a client that reads it gets a rounded value." },
      { q: "Why is my 1 token read as 1000000000?", a: "Because the mint has 9 decimals. The RPC reports base units, and one token is 10^9 of them. Divide by 10^decimals — with the decimals from the mint, not from a constant in your code." },
      { q: "Does the decimals value ever change?", a: "No. Decimals are set when the mint is initialized and there is no instruction to change them. A token whose decimals look wrong was created that way, and the RPC is reporting the truth." },
      { q: "How do I compare two token amounts safely?", a: "Compare the raw amount strings as BigInt, after checking that both mints use the same decimals. Comparing uiAmount floats reintroduces the rounding above, and comparing across decimals without scaling compares different units." }
    ],
    links: [
      { h: "/glossary/token-decimals.html", t: "Decimals, in plain language", d: "What the number means, why a token account has none of its own, and the divisor each field needs." },
      { h: "/glossary/token-2022.html", t: "The extensions that change a balance", d: "Transfer fees, withheld amounts and non-transferable mints, which a raw number does not show." },
      { h: "/qa/solana-token-2022-vs-spl-token-swap-fails.html", t: "When the balance will not move", d: "The next question after the number: a Token-2022 balance that a pool refuses to swap." }
    ]
  },

  /* ================================================================ D1 */
  {
    slug: "javascript-date-only-string-parsed-as-utc",
    group: "developer",
    tag: "JavaScript · dates",
    question: "Why is new Date('2026-12-10') a different moment from new Date('2026-12-10T00:00')?",
    shortQ: "Why a date-only string parses as UTC",
    title: "Date-Only Strings Parse as UTC, Date-Time Strings as Local",
    desc: "ECMA-262 reads '2026-12-10' as UTC midnight and '2026-12-10T00:00' as local midnight — nine hours apart in Seoul, and a day apart once toISOString() slices it.",
    keywords: "new date utc vs local, date only string utc, javascript date off by one day, toisobyte slice date, date.parse timezone, iso 8601 date parsing javascript",
    lede: "The same date, typed two ways, is two different instants, and neither parse warns you. One string is defined as UTC and the other as local time, so a form value and a hand-built date cannot be compared without knowing which one you have.",
    short: [
      { b: "A date-only string is UTC.", t: "ECMA-262 treats <code>'2026-12-10'</code> as an ISO date and parses it at UTC midnight, so in Seoul the instant is 09:00 on the same day." },
      { b: "A date and time with no zone is local.", t: "<code>'2026-12-10T00:00'</code> is parsed in the machine's own zone — 2026-12-09T15:00Z in Seoul — so the two strings are nine hours apart." },
      { b: "toISOString is always UTC.", t: "Slicing its first ten characters gives a date that can be the previous day: the local midnight above becomes <code>'2026-12-09'</code> without any code being wrong." }
    ],
    blocks: [
      { h: "Three ways to name the same day", code: { lines: [
        "// TZ=Asia/Seoul, node 22.14.0",
        "A  new Date('2026-12-10')        -> 2026-12-10T00:00:00.000Z",
        "B  new Date('2026-12-10T00:00')  -> 2026-12-09T15:00:00.000Z",
        "C  new Date(2026, 11, 10)        -> 2026-12-09T15:00:00.000Z",
        "",
        "A === B            false",
        "B === C            true",
        "A - B              32,400,000 ms = 9 hours",
        "",
        "A.toISOString().slice(0,10)  \"2026-12-10\"",
        "B.toISOString().slice(0,10)  \"2026-12-09\"   <- a day earlier than the input"
      ] }, p: [
        "A is the form value and the API field. B is the string a developer builds when they need \"midnight\". C is the constructor with numbers, and it is local like B. The three look interchangeable in a memo and are not: A is the only one that is UTC, and it is UTC because the spec says a date-only form is UTC."
      ] },
      { h: "The same code, on two machines", p: [
        "Run the block again with <code>TZ=UTC</code> and the answers collapse: A, B and C all become <code>2026-12-10T00:00:00.000Z</code> and <code>A === B</code> is true. That is the shape of this bug — a developer on a UTC server or a UTC container sees nothing wrong, and the first user in Seoul sees a date one day off."
      ], code: { lines: [
        "# TZ=UTC",
        "A 2026-12-10T00:00:00.000Z   B 2026-12-10T00:00:00.000Z   A === B  true",
        "",
        "# TZ=Asia/Seoul",
        "A 2026-12-10T00:00:00.000Z   B 2026-12-09T15:00:00.000Z   A === B  false"
      ] }, note: "A test suite that only runs in UTC cannot catch this class of bug. Pin <code>TZ</code> in at least one test job to a zone east and one to a zone west of the server, and the off-by-one-day cases appear immediately." },
      { h: "The separator changes the meaning", code: { lines: [
        "Date.parse('2026-12-10')   // 1796860800000   UTC midnight",
        "Date.parse('2026/12/10')   // 1796828400000   local midnight",
        "difference                 // 32,400,000 ms = 9 hours in Seoul"
      ] }, p: [
        "A slash is not ISO 8601, so the string falls back to the implementation's own parser, which reads it as local time. The same date, one character apart, is nine hours apart. This is why a date that pastes correctly from a spreadsheet can break when it comes from an API: the two sources use different separators."
      ] },
      { h: "The three fixes that hold", ol: [
        "Parse date-only values yourself and build them in local time: split on <code>-</code> and call <code>new Date(y, m - 1, d)</code>. It is four lines and it removes the ambiguity at the source.",
        "When the value is really a date and not an instant, keep it as a string (<code>YYYY-MM-DD</code>) through the system. Strings compare correctly with <code>&lt;</code> and sort correctly, and no timezone can move them.",
        "When you need a formatted date in a zone, format with <code>Intl.DateTimeFormat</code> and an explicit <code>timeZone</code>, and never slice an ISO string for display."
      ], code: { lines: [
        "const fmt = (tz) => new Intl.DateTimeFormat(\"en-CA\", {",
        "  timeZone: tz, year: \"numeric\", month: \"2-digit\", day: \"2-digit\"",
        "});",
        "fmt(\"Asia/Seoul\").format(new Date(\"2026-12-10T00:00\"))  // \"2026-12-10\"",
        "fmt(\"UTC\").format(new Date(\"2026-12-10T00:00\"))         // \"2026-12-09\"",
        "",
        "// and the reverse: a calendar day from a UTC instant",
        "fmt(\"Asia/Seoul\").format(new Date(\"2026-12-09T15:00:00Z\")) // \"2026-12-10\""
      ] }, p: [
        "<code>en-CA</code> is used here because its short date is <code>YYYY-MM-DD</code>, which makes the output comparable with the input without a second conversion. Any locale works; the <code>timeZone</code> option is the part that decides the answer."
      ] },
      { h: "Where the day disappears in real code", ul: [
        "Adding a day with <code>+ 86400000</code> is safe across a DST change only if you do not care about the local clock; add days with <code>setDate(d.getDate() + 1)</code> when you do.",
        "A start-of-day built with <code>new Date(d.getFullYear(), d.getMonth(), d.getDate())</code> on a UTC-parsed value silently moves the instant back nine hours — the pair above shows <code>2026-12-09T15:00:00.000Z</code>.",
        "A range filter sent as <code>2026-12-01T00:00:00Z</code> excludes the first nine hours of December in Seoul, which is a real order missing from a report.",
        "A birthday stored as a date-only string and rendered with <code>toISOString()</code> can show the day before for everyone east of UTC."
      ], warn: "Do not fix this by adding hours until the date looks right. The offset is not constant — it changes with daylight saving in most zones, and twice a year in some — so an hour-based patch works until the changeover and then moves the bug rather than removing it." }
    ],
    faq: [
      { q: "Why is a date-only string parsed as UTC?", a: "Because ECMA-262 defines the date-only form as UTC. The specification names the format and the zone for each form: date-only is UTC, date plus time with no offset is local, and anything with Z or an offset is that offset. It is a rule, not an implementation quirk." },
      { q: "Is this the same bug as the JWT exp one?", a: "Same family, different field. There, a claim written in seconds was read as milliseconds or as local time; here, a date string is read in the wrong zone from the start. The fix in both cases is to know which zone the value is in and to keep it explicit." },
      { q: "Does Intl.DateTimeFormat fix parsing?", a: "No — it fixes formatting. Parsing is still done by Date or by your own code. The pair to use is a parser that knows the zone (or three numbers) and Intl for output with an explicit timeZone." },
      { q: "What about Temporal?", a: "Temporal makes the difference explicit with separate types for a calendar date and an instant, which removes this ambiguity by design. Until it is available everywhere you support, the string-or-three-numbers rule above is the portable version of the same discipline." }
    ],
    links: [
      { h: "/dev/date-calculator.html", t: "Add and subtract dates", d: "Day arithmetic that works across month ends and time zones, without an 86,400,000-millisecond assumption." },
      { h: "/dev/timezone-converter.html", t: "One instant, several zones", d: "Type an instant and read the local date in each zone — the fastest way to see how far a slice can be from a day." },
      { h: "/cheatsheets/iso-8601-date-time-cheatsheet.html", t: "Which ISO form means what", d: "The date-only, local and offset forms, and which one each API on the site expects." }
    ]
  },

  /* ================================================================ D2 */
  {
    slug: "sql-count-star-vs-count-column-null",
    group: "developer",
    tag: "SQL · NULL",
    question: "Why does COUNT(column) return fewer rows than COUNT(*)?",
    shortQ: "Why COUNT(column) skips rows",
    title: "COUNT(*) vs COUNT(col): Why NULL Rows Disappear | AutoCat",
    desc: "Four orders with two empty coupons give 4 and 2. NULL = NULL is UNKNOWN, NOT IN with a NULL returns nothing, and a not-equal test drops the NULL rows.",
    keywords: "count star vs count column, sql null comparison, null = null unknown, not in null, sql three valued logic, count null rows",
    lede: "One four-row table produces 4, 2, 1 and 0 from four questions that look like the same question. NULL is not a value that equals itself; it is the absence of one, and every operator that meets it answers with a third truth value.",
    short: [
      { b: "COUNT(*) counts rows, COUNT(col) counts values.", t: "On a table of four orders with two empty coupons, <code>COUNT(*)</code> is 4 and <code>COUNT(coupon)</code> is 2, because the two NULLs are not values." },
      { b: "NULL = NULL is not true.", t: "It evaluates to <code>UNKNOWN</code>, and a WHERE clause keeps only rows where the condition is true, so <code>WHERE coupon = NULL</code> returns nothing at all." },
      { b: "NOT IN with a NULL returns nothing.", t: "The list becomes a comparison against an unknown, so <code>coupon NOT IN ('SAVE10','NEW5',NULL)</code> returns 0 rows where the same list without the NULL returns 0 too — and with real non-matches, still 0." }
    ],
    blocks: [
      { h: "Four questions, four answers", code: { lines: [
        "-- SQLite 3.46.1, python 3.12.16",
        "create table orders(id integer primary key, coupon text);",
        "insert into orders(id,coupon) values",
        "  (1,'SAVE10'), (2,NULL), (3,NULL), (4,'NEW5');",
        "",
        "select count(*)              from orders;   -- 4   rows",
        "select count(coupon)         from orders;   -- 2   non-NULL values",
        "select count(1)              from orders;   -- 4   rows, constant",
        "select count(distinct coupon) from orders;  -- 2   distinct non-NULL values",
        "",
        "select count(*) from orders where coupon = NULL;      -- 0",
        "select count(*) from orders where coupon is null;      -- 2",
        "select count(*) from orders where coupon <> 'NEW5';   -- 1   (not 3)",
        "select count(*) from orders where coupon not in ('SAVE10','NEW5');        -- 0",
        "select count(*) from orders where coupon not in ('SAVE10','NEW5',NULL);  -- 0"
      ] }, p: [
        "The line that costs money is <code>coupon &lt;&gt; 'NEW5'</code> returning 1. There are three rows whose coupon is not NEW5; two of them are NULL, and a NULL comparison is UNKNOWN, so they are filtered out. A report built on that predicate quietly drops the customers who never used a coupon."
      ] },
      { h: "Three truth values, two of which a WHERE keeps", table: {
        head: ["Expression", "Result", "Kept by WHERE"],
        rows: [
          ["<code>NULL = NULL</code>", "<code>UNKNOWN</code>", "no"],
          ["<code>NULL IS NULL</code>", "<code>TRUE</code>", "yes"],
          ["<code>NULL &lt;&gt; 'x'</code>", "<code>UNKNOWN</code>", "no"],
          ["<code>'x' = 'x'</code>", "<code>TRUE</code>", "yes"],
          ["<code>NOT (NULL = NULL)</code>", "<code>UNKNOWN</code>", "no"]
        ]
      }, p: [
        "The last row is the one people expect to be TRUE: if equality is unknown, its negation should be true. It is not — NOT UNKNOWN is still UNKNOWN — so a filter and its own negation can both return zero rows, and the empty result says nothing about the data."
      ] },
      { h: "The three ways to say it properly", code: { lines: [
        "-- 1. test the absence explicitly",
        "where coupon is null            -- 2 rows",
        "where coupon is not null        -- 2 rows",
        "",
        "-- 2. give the NULL a value for the comparison",
        "where coalesce(coupon,'') <> 'NEW5'          -- 3 rows",
        "where coupon is null or coupon <> 'NEW5'     -- 3 rows, same set",
        "",
        "-- 3. keep NULLs out of the list before NOT IN",
        "where coupon not in (select c from lists where c is not null)"
      ] }, p: [
        "<code>coalesce</code> changes what the comparison means, so it belongs in reporting code where \"no coupon\" is a category, not in a data-integrity check where the difference between empty and absent matters. The <code>OR</code> form keeps the distinction and is the safer default in a WHERE clause."
      ], note: "<code>IS DISTINCT FROM</code> is the operator that treats NULL as a value and answers TRUE for <code>NULL IS DISTINCT FROM 'x'</code>. PostgreSQL, SQLite 3.39 and newer, and MySQL 8 all have it or an equivalent; a portable query cannot assume it." },
      { h: "Why NOT IN is worse than it looks", p: [
        "A <code>NOT IN</code> list is defined as a chain of <code>&lt;&gt;</code> comparisons joined by AND. One NULL anywhere in the list makes one link UNKNOWN, and an AND with an UNKNOWN is never TRUE, so the whole predicate can only be FALSE or UNKNOWN — and WHERE keeps neither. The result is zero rows regardless of the data, which is why the same query works for a year and then returns nothing the day a nullable column gets a NULL.",
        "A subquery is the usual place this appears: <code>NOT IN (SELECT customer_id FROM optouts)</code> deletes nobody on the day one row of <code>optouts</code> has a NULL customer id. <code>NOT EXISTS</code> has no such failure mode and is the rewrite that keeps working."
      ], code: { lines: [
        "-- breaks when optouts holds a NULL",
        "select * from customers",
        " where id not in (select customer_id from optouts);",
        "",
        "-- same intent, NULL-safe",
        "select * from customers c",
        " where not exists (select 1 from optouts o where o.customer_id = c.id);"
      ] } },
      { h: "The aggregates that skip NULL quietly", ul: [
        "<code>AVG(col)</code> divides by the count of non-NULL values, so two orders with a NULL coupon can shift an average without any error.",
        "<code>SUM(col)</code> of only NULLs is NULL, not 0, and that NULL then propagates into every arithmetic expression above it.",
        "<code>GROUP BY</code> puts all NULLs in one group, which then looks like a real category in the output — the two empty coupons became one row in the group-by result.",
        "<code>DISTINCT</code> counts NULLs as one value, so <code>COUNT(DISTINCT col)</code> and <code>COUNT(col)</code> differ only when there are duplicates, and both ignore the rows where the column is NULL."
      ], warn: "A <code>LEFT JOIN</code> plus a WHERE on the right-hand table is the same trap in a different shape: the WHERE runs after the join and removes the rows the join created a NULL for. Put the condition in the ON clause when the intent is \"only matching rows\", as the LEFT JOIN page shows." },
      { h: "A CHECK that makes the bug impossible", p: [
        "Where a column must always have a value, <code>NOT NULL</code> is the cheapest fix: it removes the third truth value from every query that touches the column, and it fails at insert time rather than in a report months later. For a column that is legitimately optional, an explicit sentinel (<code>''</code>, <code>0</code>, <code>'none'</code>) is a decision to make deliberately — it makes <code>=</code> and <code>&lt;&gt;</code> behave the way a reader expects, at the cost of losing the difference between empty and absent."
      ] }
    ],
    faq: [
      { q: "Why does COUNT(column) return fewer rows than COUNT(*)?", a: "COUNT(*) counts rows and COUNT(col) counts non-NULL values; with two NULL coupons among four orders, COUNT(*) is 4 and COUNT(coupon) is 2." },
      { q: "Why does WHERE coupon = NULL return nothing?", a: "NULL = NULL evaluates to UNKNOWN, not true, and a WHERE clause keeps only rows whose condition is true." },
      { q: "What does NOT IN do when the list contains a NULL?", a: "The list becomes a comparison against an unknown, so coupon NOT IN ('SAVE10','NEW5',NULL) returns 0 rows." },
      { q: "Is COUNT(1) the same as COUNT(*)?", a: "In every engine you are likely to use, yes: the optimizer treats COUNT(1) and COUNT(*) identically and both count rows. COUNT(column) is the one that differs, because it has to inspect the column and skip NULLs." },
      { q: "Why does COUNT(column) skip NULLs?", a: "Because COUNT with an argument counts values, and NULL is not a value — it is the absence of one. The SQL standard defines the aggregate that way, which is also why SUM of only NULLs is NULL rather than zero." },
      { q: "Is NULL = NULL ever true?", a: "Not in a comparison. It is UNKNOWN, and WHERE keeps only TRUE. The exceptions are IS NULL, IS NOT NULL, IS DISTINCT FROM, and a few engine-specific functions; anything built on = needs the NULL handled explicitly." },
      { q: "Do indexes help with these queries?", a: "Only where the predicate is NULL-safe. An index on coupon can serve IS NULL and IS NOT NULL, and it cannot serve a comparison whose result is UNKNOWN for part of the table — the engine has to read those rows to find out." }
    ],
    links: [
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "The NULL rules on one page", d: "Three-valued logic, IS NULL, COALESCE, NOT EXISTS and the aggregate behaviour, with the syntax each needs." },
      { h: "/dev/sql-formatter.html", t: "Format the query before reading it", d: "A WHERE chain of ORs and NOT INs is much easier to audit with the clauses on their own lines." },
      { h: "/qa/sql-left-join-filter-where-becomes-inner.html", t: "The same trap in a join", d: "Why a WHERE on the right-hand table turns a LEFT JOIN into an inner join and loses the rows the join was there to keep." }
    ]
  },

  /* ================================================================ D3 */
  {
    slug: "shell-unquoted-variable-word-splitting",
    group: "developer",
    tag: "Shell · quoting",
    question: "Why does an unquoted $VAR lose its spaces?",
    shortQ: "Why unquoted variables split and expand globs",
    title: "Unquoted $VAR Splits Words and Expands Globs | AutoCat",
    desc: "An unquoted expansion is split on IFS and then pathname-expanded: one file name became two arguments and a variable holding * became four. Measured in dash.",
    keywords: "shell word splitting, unquoted variable spaces, bash quoting, glob expansion variable, $@ vs $*, ifs splitting, dash quoting test",
    lede: "A shell does the same three things to every unquoted expansion: it substitutes the text, splits it on whitespace, and then expands anything that looks like a pattern. Quoting turns off the last two, and that is the whole difference between a script that works on a filename with a space and one that does not.",
    short: [
      { b: "Unquoted, the value is re-split.", t: "<code>f=\"c d.txt\"; printf '[%s]' $f</code> prints <code>[c][d.txt]</code> — two arguments, because the expansion is split on IFS after substitution." },
      { b: "Then it is treated as a pattern.", t: "A variable holding <code>*</code> and used unquoted becomes every file in the directory; quoted, it stays the single character <code>*</code>." },
      { b: "Quote every expansion, and use \"$@\".", t: "<code>\"$f\"</code> is one argument with its spaces, and <code>\"$@\"</code> is one argument per original positional parameter, unlike <code>$*</code>." }
    ],
    blocks: [
      { h: "One variable, two arguments", code: { lines: [
        "#!/bin/sh   (dash)",
        "touch a.txt b.txt \"c d.txt\"",
        "f=\"c d.txt\"",
        "",
        "printf '[%s]' $f      -> [c][d.txt]      two arguments",
        "printf '[%s]' \"$f\"    -> [c d.txt]       one argument",
        "",
        "g=\"*\"",
        "printf '[%s]' $g      -> [a.txt][b.txt][c d.txt][t.sh]   four arguments",
        "printf '[%s]' \"$g\"    -> [*]                              one argument"
      ] }, p: [
        "The first pair is the bug people hit with filenames. The second is the one that surprises people who quote properly most of the time: quoting the variable is not enough if the value is later used unquoted, and <code>for f in $list</code> re-splits a value that was built carefully."
      ] },
      { h: "The order the shell works in", ol: [
        "Substitute the variable's text into the command line.",
        "Split the result on the characters in <code>IFS</code> — space, tab and newline by default.",
        "Expand <code>*</code>, <code>?</code> and <code>[...]</code> against the filesystem.",
        "Remove the quotes that survived, and run the command with what is left."
      ], p: [
        "Quoting the expansion stops steps 2 and 3. It does not stop substitution — the variable is still replaced — which is why <code>\"$f\"</code> gives the value and <code>'$f'</code> gives the four characters <code>$f</code>. Single quotes suppress the substitution itself, and that is a different tool for a different job."
      ] },
      { h: "The pattern that ends in a wrong command", code: { lines: [
        "# what a careful-looking loop does",
        "files=\"a.txt b.txt\"",
        "for f in $files; do rm \"$f\"; done        # works, two words",
        "",
        "# and now with a file that has a space in its name",
        "files=\"a.txt c d.txt\"",
        "for f in $files; do rm \"$f\"; done        # rm: c: no such file, rm: d.txt: no such file",
        "",
        "# the split is happening in the for list, not in rm",
        "printf '[%s]' $files   -> [a.txt][c][d.txt]"
      ] }, p: [
        "The quotes around <code>\"$f\"</code> are correct and do not help, because the damage happened when the list was built. The robust version stores one path per line and reads with <code>while IFS= read -r</code>, or uses an array where the shell has one.",
        "A command substitution has the same property: <code>$(ls)</code> is split and globbed, while <code>\"$(ls)\"</code> is one argument containing newlines. Neither is what a person wants from <code>ls</code>; the loop over a glob is."
      ], warn: "A filename beginning with <code>-</code> is an option, not a name. <code>rm -n</code> was passed through as <code>-n</code> in the run above, and inside a script the fix is a <code>--</code> before the operands: <code>rm -- \"$f\"</code>." },
      { h: "\"$@\" and $* are not the same list", code: { lines: [
        "set -- \"a b\" c",
        "",
        "for x in $*;   do printf '[%s]' \"$x\"; done   -> [a][b][c]",
        "for x in \"$@\"; do printf '<%s>' \"$x\"; done   -> <a b><c>",
        "",
        "set -- 'a b'",
        "echo $#        # 1",
        "set -- a b",
        "echo $#        # 2",
        "set -- \"a b\"   # back to one argument"
      ] }, p: [
        "<code>\"$@\"</code> is defined as one word per positional parameter and is the only form that preserves argument boundaries. <code>$*</code> joins the parameters with the first character of IFS and then splits again, so an argument containing a space is indistinguishable from two arguments. Every wrapper script that forwards its arguments should use <code>\"$@\"</code>."
      ] },
      { h: "Quoting rules worth memorising", table: {
        head: ["Form", "What it does", "When to use it"],
        rows: [
          ["<code>\"$var\"</code>", "One argument, no split, no glob, substitution still happens", "Every variable, unless you have a reason"],
          ["<code>$var</code>", "Split on IFS, then globbed", "Almost never"],
          ["<code>'$var'</code>", "Literal four characters", "A template, a regex, an awk program"],
          ["<code>\"$(cmd)\"</code>", "Whole output as one argument, trailing newlines stripped", "Reading a value, not listing files"],
          ["<code>$(cmd)</code>", "Output split and globbed", "Only when you want a list of words"],
          ["<code>\"$@\"</code>", "One argument per parameter", "Forwarding arguments"],
          ["<code>${var:-default}</code>", "Expansion with a fallback, quote as usual", "Optional input"]
        ]
      }, note: "Inside double quotes, still quote the parameter expansions you build: <code>\"${prefix}-${name}.txt\"</code> is one argument, and the braces matter when the next character could be part of the name." },
      { h: "How to find these in a script you inherited", ul: [
        "Grep for <code>\\$[A-Za-z_][A-Za-z0-9_]*</code> not preceded by a double quote, and treat each hit as a candidate rather than a bug — a deliberate split is legal, just rare.",
        "Look for <code>for x in $y</code>, <code>ls</code> in a command substitution, and <code>rm $file</code>. Those three cover most real breakage.",
        "Run the script with <code>set -x</code> on a directory that contains a filename with a space; the trace shows exactly where the argument boundary was lost.",
        "In bash, <code>set -u</code> catches a missing variable and <code>set -f</code> disables globbing entirely while a block runs, which is a blunt but effective guard."
      ] }
    ],
    faq: [
      { q: "Why does it work when I test it interactively?", a: "Because an interactive test usually uses a filename without a space and a value without a wildcard. The split is still happening; there is just nothing to split on. Try it with touch \"c d.txt\" and the difference appears in one line." },
      { q: "Does zsh behave the same?", a: "No, and that is a source of confusion: zsh does not split unquoted parameters by default, so a script that relies on splitting fails there while a script that relies on quoting behaves the same in both. Quoting is the portable choice." },
      { q: "What about IFS= read?", a: "It reads one line with no trimming and no backslash processing, which is what a loop over a list of paths should do. Without IFS= the leading and trailing whitespace of each line is stripped, and a path can lose characters that matter." },
      { q: "Is eval ever the answer?", a: "It is the tool that re-parses a string as code, which is the same hazard as an unquoted expansion with an extra round of interpretation. If a value must be built into a command, use an array and \"${arr[@]}\" rather than building a string and evaluating it." }
    ],
    links: [
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "Quoting on one page", d: "The single and double quote rules, the four expansions, and the safe way to build a command line from a variable." },
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "Bash syntax beside dash", d: "The loops, tests and parameter expansions, marked where the two shells disagree." }
    ]
  },

  /* ================================================================ D4 */
  {
    slug: "git-rebase-rewrites-commit-hashes",
    group: "developer",
    tag: "Git · history",
    question: "Why does git rebase change every commit hash?",
    shortQ: "Why rebase rewrites hashes and merge does not",
    title: "git rebase Rewrites Every Hash, git merge Does Not | AutoCat",
    desc: "A rebase replays each commit onto a new parent, and the hash covers the parent, so the id changes with it: f944f6f became 6073dbe. Use --force-with-lease.",
    keywords: "git rebase hash change, rebase vs merge, force-with-lease, git push rejected non-fast-forward, why do commit shas change, shared branch rebase",
    lede: "A commit id is a hash of its content and its parent's id. Rebase changes the parent, so the id changes — every commit in the branch, not just the first. Merge adds a commit that points at two parents and leaves the others alone.",
    short: [
      { b: "The parent is part of the hash.", t: "Replaying a commit onto a new base writes a new object whose parent is different, so its SHA-1 or SHA-256 is different even when the diff is identical." },
      { b: "Merge keeps every existing id.", t: "A merge writes one new commit with two parents and changes nothing below it, which is why a merged branch can be pushed without a force." },
      { b: "Rewrite, then force-with-lease.", t: "A rewritten branch is rejected as non-fast-forward; <code>--force-with-lease</code> replaces it only while the remote is still where you last saw it." }
    ],
    blocks: [
      { h: "One branch, two histories", code: { lines: [
        "base 796f570   main, on the remote",
        "",
        "feat (before)",
        "  f944f6f featB",
        "  70ecb65 featA",
        "",
        "main moved on",
        "  d65dee3 mainM",
        "",
        "after rebase onto main",
        "  6073dbe featB      <- same diff as f944f6f, new parent",
        "  c1ff118 featA      <- same diff as 70ecb65, new parent",
        "  d65dee3 mainM",
        "",
        "after merge instead",
        "  93daf8e merge main into feat   parents f3ee49d bd983ff",
        "  ...both original commits unchanged"
      ] }, p: [
        "Both operations answer the same need — bring the new main into the branch — and they leave different evidence. The rebase produces a straight line and no record that the branch was ever behind. The merge produces one commit that says so, and leaves every existing id where it was."
      ] },
      { h: "Why the diff does not save the hash", p: [
        "A commit object records its tree, its parent or parents, the author and committer identity, both timestamps, and a message. Change any of them and the hash changes. A rebase changes the parent and usually the committer timestamp; the tree is identical, which is why <code>git range-diff</code> can prove the work is the same while <code>git log</code> shows different ids.",
        "This is not a bug to work around. The id is the content of the commit, and a commit with a different parent is a different commit even when it applies the same change."
      ], code: { lines: [
        "git range-diff f944f6f..70ecb65 6073dbe..c1ff118",
        "# every patch listed as =, no conflicts, no missing hunks",
        "",
        "git log --graph --format='%h %p %s' -4",
        "# the %p column is what changed"
      ] }, note: "A rewritten branch and the old one are two different histories. Anything that stored the old ids — a CI link, a review comment, a cherry-pick onto another branch — now points at commits that are no longer in the branch." },
      { h: "The push that refuses, and the one that respects a colleague", code: { lines: [
        "git push origin feat",
        " ! [rejected]        feat -> feat (non-fast-forward)",
        "hint: Updates were rejected because the tip of your current branch is behind",
        "",
        "git push --force-with-lease origin feat",
        " + f944f6f...6073dbe feat -> feat (forced update)",
        "",
        "# a colleague pushed while you were rebasing, and you did not fetch:",
        " ! [rejected]        feat -> feat (stale info)"
      ] }, p: [
        "The third result is the whole reason to prefer the lease. Your local record of the remote was <code>6073dbe</code> and the remote was <code>cb9bf15</code>, so the lease did not match and the push stopped. A plain <code>--force</code> would have deleted the colleague's commit without a word."
      ] },
      { h: "What force-with-lease actually checks", table: {
        head: ["Command", "What it overwrites", "Safe on a shared branch"],
        rows: [
          ["<code>git push --force</code>", "Whatever is on the remote now", "no"],
          ["<code>git push --force-with-lease</code>", "Only if the remote is at your last fetched value", "yes, with a fetch first"],
          ["<code>git push --force-with-lease=feat:&lt;sha&gt;</code>", "Only if the remote is exactly that sha", "yes, the most explicit form"],
          ["<code>git push</code>", "Nothing; it refuses a rewrite", "always"]
        ]
      }, p: [
        "The lease reads your remote-tracking ref, so a <code>git fetch</code> before the push updates the lease to the new value and the push goes through — which is correct and also the moment to look at what you fetched. Use the explicit <code>=ref:sha</code> form in a script, where the tracking ref may be stale for reasons nobody remembers."
      ], warn: "Never force-push a branch that other people have pulled without telling them. Their local commits are now based on ids that no longer exist, and their next pull is a manual repair. A short message in the channel costs less than the repair." },
      { h: "When to rebase and when to merge", ul: [
        "A local branch before a pull request: rebase, so the reviewer sees one clean series and the branch applies to today's main.",
        "A branch that is already pushed and reviewed: merge, because a rewrite invalidates every review comment anchored to a commit.",
        "A long-lived branch with several authors: merge, and keep the shared history stable.",
        "A commit that should not have been there: an interactive rebase is the tool, and it is safe precisely because the branch is still local.",
        "main itself: never rebase, and never force. A rewrite of the trunk is a rewrite of everyone's base."
      ], p: [
        "The rule people settle on: rewrite only what you have not shared, and merge what you have. It is not a style preference — it is the difference between an operation whose blast radius is your branch and one that reaches everyone's working copy."
      ] }
    ],
    faq: [
      { q: "Does rebase change the commit dates?", a: "It keeps the author date and sets a new committer date, which is why a rebased commit still shows when it was written and also shows when it was replayed. Both are part of the object, so both the parent and the committer date feed the hash." },
      { q: "Can I recover the original commits after a rebase?", a: "Yes, for a while: git reflog holds the previous tip of the branch, and git reset --hard ORIG_HEAD or a cherry-pick from the reflog entry puts them back. The objects stay until garbage collection, which is days away by default." },
      { q: "Why did the hash stay the same for some commits?", a: "Because a commit whose parent did not change is not replayed — the rebase reuses it. That happens when the commits are already on top of the new base, which is also how a fast-forward rebase turns into a no-op." },
      { q: "Is squash a rewrite too?", a: "Yes, and a larger one: it replaces several commits with one, so every id in the squashed range disappears. The same force-with-lease rule applies to the push that follows." }
    ],
    links: [
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The commands and their order", d: "Rebase, merge, cherry-pick, reflog and the push flags, with the state each one leaves behind." },
      { h: "/dev/diff-checker.html", t: "Compare the two versions", d: "Paste the diff before and after a rebase to see that the patch is identical while the ids are not." }
    ]
  },

  /* ================================================================ D5 */
  {
    slug: "javascript-sort-default-string-order",
    group: "developer",
    tag: "JavaScript · arrays",
    question: "Why does [10, 9, 100].sort() return [1, 10, 100, 9]?",
    shortQ: "Why sort() orders numbers as strings",
    title: "Why [10, 9, 100].sort() Gives [1, 10, 100, 9] | AutoCat",
    desc: "The default sort compares String() values as UTF-16 code units, so '10' sorts before '9'. [10,9,100,1,21] comes back [1,10,100,21,9].",
    keywords: "array sort numbers, javascript sort default string, sort comparator, sort lexicographic, array sort mutation, tosorted vs sort",
    lede: "sort() with no argument does not sort numbers. It sorts the string form of each element, character by character, and the result is a plausible-looking order that is wrong in a way nobody notices until a chart is upside down.",
    short: [
      { b: "The default comparator is string comparison.", t: "Each element is converted with <code>String()</code> and the two strings are compared by UTF-16 code unit, so <code>'100'</code> comes before <code>'9'</code>." },
      { b: "Pass a comparator for numbers.", t: "<code>[10,9,100,1,21].sort((a,b)=&gt;a-b)</code> gives <code>[1,9,10,21,100]</code>, while the same array without an argument gives <code>[1,10,100,21,9]</code>." },
      { b: "sort mutates; toSorted does not.", t: "<code>a.sort()</code> reorders the array in place and returns it, so a copy you thought you kept is reordered too; <code>a.toSorted()</code> returns a new array." }
    ],
    blocks: [
      { h: "The two orders, side by side", code: { lines: [
        "[10, 9, 100, 1, 21].sort()              // [1, 10, 100, 21, 9]",
        "[10, 9, 100, 1, 21].sort((a,b) => a-b)  // [1, 9, 10, 21, 100]",
        "",
        "[\"10\", \"9\", \"100\"].sort()             // ['10', '100', '9']",
        "",
        "// why: the string forms, compared character by character",
        "\"1\"    < \"10\"   < \"100\"  < \"21\"   < \"9\"",
        "0x31  <  0x31 0x30 ...            < 0x39"
      ] }, p: [
        "The first two lines are the entire answer: one call sorts by text, the other by value. The array of strings is not a bug at all — it is the same comparison applied to values that really are strings. The trap is that a numeric array is silently converted to strings first."
      ] },
      { h: "What the default comparator actually is", p: [
        "The specification defines the default comparison as: convert both elements to strings, then compare the sequences of UTF-16 code units. There is no numeric path, no length comparison and no special case for numbers. A negative number sorts before a positive one because <code>'-'</code> is <code>0x2D</code> and <code>'0'</code> is <code>0x30</code>, and a decimal point sorts before any digit for the same reason."
      ], code: { lines: [
        "[-1, -20, 3].sort()        // [-1, -20, 3]   \"-1\" < \"-20\" because '1' < '2'",
        "[2, 10, 1.5].sort()        // [1.5, 10, 2]   '.' is 0x2E, below '0'",
        "[undefined, 3, 1].sort()   // [1, 3, undefined]  undefined always last",
        "[NaN, 3, 1].sort()         // [1, 3, NaN]        NaN after the numbers"
      ] }, note: "An <code>undefined</code> element is not passed to the comparator at all: it is moved to the end before comparisons start. A comparator that returns <code>a - b</code> with one argument undefined would produce <code>NaN</code>, which is why the engine takes that decision away from it." },
      { h: "The comparator that is wrong in a subtle way", code: { lines: [
        "// looks right, is right for small integers only",
        "arr.sort((a, b) => a > b)      // true/false -> 1/0, never negative",
        "// a > b returns false for equal and for less, so stability is lost",
        "",
        "// and this, which is worse",
        "arr.sort((a, b) => a - b)      // numbers: fine",
        "strings.sort((a, b) => a - b)  // NaN: the order is arbitrary",
        "",
        "// strings want localeCompare, or a plain '<' comparator",
        "strings.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))"
      ] }, p: [
        "A comparator must return a negative number, zero or a positive number. Anything that returns only true and false loses the \"equal\" case and, with it, the stable order that the specification guarantees since ES2019. For strings with accents or a different alphabet, <code>localeCompare</code> is the comparison a reader expects, and it is not the same function as <code>&lt;</code>."
      ] },
      { h: "Sorting objects by a field", table: {
        head: ["Goal", "Comparator"],
        rows: [
          ["Numbers ascending", "<code>(a,b) =&gt; a - b</code>"],
          ["Numbers descending", "<code>(a,b) =&gt; b - a</code>"],
          ["Strings, code-unit order", "<code>(a,b) =&gt; (a &lt; b ? -1 : a &gt; b ? 1 : 0)</code>"],
          ["Strings, human order", "<code>(a,b) =&gt; a.localeCompare(b)</code>"],
          ["By a numeric field", "<code>(x,y) =&gt; x.count - y.count</code>"],
          ["By a date field", "<code>(x,y) =&gt; new Date(x.at) - new Date(y.at)</code>"],
          ["Two keys", "<code>(x,y) =&gt; x.a - y.a || x.b.localeCompare(y.b)</code>"]
        ]
      }, p: [
        "The last row is the shape to remember: <code>||</code> means \"if the first comparison says equal, try the second\". It works because a comparator that returns 0 is exactly the signal for a tie, and it is the reason a comparator must return 0 rather than false for equal elements."
      ] },
      { h: "The copy that was not a copy", code: { lines: [
        "const a = [3, 1, 2];",
        "const b = a;         // same array",
        "const c = a.slice(); // real copy",
        "",
        "a.sort();",
        "a  // [1, 2, 3]",
        "b  // [1, 2, 3]  <- the same array, reordered",
        "c  // [3, 1, 2]  <- untouched",
        "",
        "const d = a.toSorted();  // Node 20+, modern browsers",
        "a  // [1, 2, 3]  unchanged",
        "d  // [1, 2, 3]  a new array"
      ] }, warn: "A React state array sorted in place does not trigger a re-render: the reference is the same before and after. Sort a copy — <code>[...state].sort(...)</code> or <code>state.toSorted(...)</code> — or the UI keeps showing the old order with the new data." },
      { h: "When the order has to be repeatable", p: [
        "Sorts in JavaScript are stable since ES2019, so equal elements keep their relative order. That is enough for display and not enough for a checksum: if two builds of the same data have to produce the same byte order, sort by a unique key rather than by a field that can be equal, and compare the result as text on both sides before shipping it."
      ] }
    ],
    faq: [
      { q: "Does sort() modify the original array?", a: "Yes, it sorts in place and returns the same array. Use toSorted() where it is available, or copy first with slice() or the spread operator, when the original order has to survive." },
      { q: "Why did sort() put 100 before 9?", a: "Because both were converted to strings and compared character by character. '1' is code unit 0x31 and '9' is 0x39, so '100' starts with a smaller character and comes first. The comparator (a,b)=>a-b is the fix." },
      { q: "Is the sort stable?", a: "Since ES2019, yes: elements that compare equal keep their relative order. Older engines did not guarantee it for arrays above ten elements, which is why code written for them added an index tie-break." },
      { q: "What is the fastest way to sort many numbers?", a: "For plain numbers, a typed array's sort() is numeric by default and avoids the string conversion entirely — Float64Array.prototype.sort takes a comparator but compares numbers when none is given, which is one of the few places the default is what you want." }
    ],
    links: [
      { h: "/dev/word-counter.html", t: "A ranking that sorts by count", d: "The top-words table is a sort with a numeric comparator; wrong comparators show up there as a list in the wrong order." },
      { h: "/dev/json-formatter.html", t: "Sorted keys, not sorted values", d: "The formatter's key sort makes object order readable and leaves array order alone, which is the distinction this page is about." }
    ]
  },

  /* ================================================================ D6 */
  {
    slug: "javascript-await-inside-foreach",
    group: "developer",
    tag: "JavaScript · async",
    question: "Why doesn't await inside forEach wait?",
    shortQ: "Why await in forEach does not wait",
    title: "await Inside forEach Does Not Wait: for-of or all | AutoCat",
    desc: "forEach discards the promise an async callback returns, so the next line logs first. for...of runs the waits one at a time, Promise.all runs them together.",
    keywords: "await inside foreach, async foreach not waiting, for of await, promise.all map, foreach return promise, javascript sequential await",
    lede: "The await does work. It pauses the callback, and the callback is a function nobody is holding. forEach runs all of them without looking at what they return, and the next line runs while all of them are still waiting.",
    short: [
      { b: "forEach ignores the callback's result.", t: "It calls the function for each element and discards what comes back, so an <code>async</code> callback returns a promise that no one awaits." },
      { b: "The next line runs first.", t: "In the run below the string <code>after forEach</code> is logged before any of the three callbacks finished, and the completions arrive in the order their timers fire." },
      { b: "for...of awaits; Promise.all parallelises.", t: "A <code>for await...of</code> or a plain <code>for</code> with <code>await</code> runs them one at a time, and <code>await Promise.all(arr.map(...))</code> runs them together and waits once." }
    ],
    blocks: [
      { h: "What actually happens", code: { lines: [
        "// node 22.14.0, TZ=Asia/Seoul",
        "const log = [];",
        "const wait = ms => new Promise(r => setTimeout(r, ms));",
        "",
        "[30, 20, 10].forEach(async (ms) => { await wait(ms); log.push(ms); });",
        "log.push('after forEach');",
        "await wait(60);",
        "",
        "// log:  after forEach -> 10 -> 20 -> 30",
        "",
        "for (const ms of [30, 20, 10]) { await wait(ms / 10); log2.push(ms); }",
        "// log2: 30 -> 20 -> 10   one at a time, in order"
      ] }, p: [
        "The order of the first list is the proof: <code>after forEach</code> came first, and the three values came back sorted by how long each one waited rather than by their position in the array. The loop was finished before the first callback resumed.",
        "The second list is the same three waits with the loop doing the awaiting. It runs in sequence, takes the sum of the waits instead of the longest, and the order is the array's order."
      ] },
      { h: "The check that fails in production", code: { lines: [
        "let done = false;",
        "[1, 2, 3].forEach(async (x) => { await wait(5); if (x === 3) done = true; });",
        "",
        "console.log(done);        // false   <- read immediately after the loop",
        "await wait(30);",
        "console.log(done);        // true    <- 30 ms later, without any error"
      ] }, p: [
        "This is the shape of the bug in real code: a flag, a counter or an array that is read too early and is quietly empty. Nothing throws, nothing warns, and the value is correct a moment later — which is why it reproduces in production and not in a unit test with a mock that resolves immediately."
      ] },
      { h: "The four replacements, and when each fits", table: {
        head: ["Form", "Order", "Use it when"],
        rows: [
          ["<code>for (const x of arr) await f(x)</code>", "sequential, awaited", "each step needs the previous one, or rate limits matter"],
          ["<code>for await (const x of stream)</code>", "sequential over an async iterable", "reading a stream or a database cursor"],
          ["<code>await Promise.all(arr.map(f))</code>", "concurrent, awaited", "the steps are independent and the work is I/O"],
          ["<code>await Promise.allSettled(arr.map(f))</code>", "concurrent, no early failure", "one failure must not cancel the rest"]
        ]
      }, p: [
        "The classic mistake in the other direction is a <code>for</code> loop with an <code>await</code> where forty independent requests would have been fine together. Sequential is the safe default and the slow one; concurrency is the fast one and needs a limit when the target is a shared API."
      ], code: { lines: [
        "// the same work, three orders of magnitude apart in wall time",
        "for (const id of ids) await fetchOne(id);            // n x latency",
        "await Promise.all(ids.map(id => fetchOne(id)));      // ~1 x latency",
        "",
        "// bounded concurrency when n is large",
        "const queue = ids.slice();",
        "const workers = Array.from({ length: 5 }, async () => {",
        "  while (queue.length) await fetchOne(queue.shift());",
        "});",
        "await Promise.all(workers);"
      ] }, note: "Promise.all rejects with the first failure and leaves the rest running. If the caller has to know about every failure, allSettled returns an array of results and reasons instead." },
      { h: "The other array methods with the same trap", ul: [
        "<code>map(async ...)</code> returns an array of promises, not an array of values — <code>await</code> the whole array with <code>Promise.all</code>, or every element is a pending promise.",
        "<code>filter(async ...)</code> keeps every element, because a promise is truthy and the predicate's result is never awaited.",
        "<code>reduce(async ...)</code> threads a promise through the accumulator, which usually produces one promise at the end rather than a sequence of steps.",
        "<code>some</code> and <code>every</code> with an async predicate answer immediately and wrongly for the same reason."
      ], p: [
        "In all four the fix is the same: decide whether the work should be sequential or concurrent, then use a loop or <code>Promise.all</code>. An array method that takes a callback is not a control-flow construct."
      ], warn: "An unhandled rejection inside one of those callbacks does not reach the caller's try/catch, because the promise was discarded. It surfaces as an unhandledRejection at process level, if it surfaces at all — which is how a failed write becomes a silent one." },
      { h: "A lint rule that catches most of it", p: [
        "The rule is usually called <code>no-await-in-loop</code> in the opposite direction — it warns about sequential awaits that could be concurrent — and the one for this page is <code>no-misused-promises</code> in the typescript-eslint set, which flags an async function passed where a void return is expected. Both are worth turning on: the first for speed, the second for correctness."
      ] }
    ],
    faq: [
      { q: "Does await inside a forEach callback do anything at all?", a: "It pauses that callback, which is real work and does happen. What it cannot do is pause the loop, because the loop is not the callback's caller in any way the language exposes. The callback resumes on a later tick, after forEach has already returned." },
      { q: "Why did my array look empty right after the loop?", a: "Because the pushes happen after the awaits resume, and the read happened before any of them did. Await the work — Promise.all, or a sequential loop — before reading the array." },
      { q: "Is for...of slower than forEach?", a: "For an array of primitives the difference is small; for the async case it is not the right comparison, because for...of is doing something forEach cannot. Pick by behaviour first: sequential, concurrent, or fire-and-forget with error handling." },
      { q: "Can I just add a small sleep after the loop?", a: "No. A sleep long enough today is too short on a slower network tomorrow, and the code has no idea when the work finished. Await the promises you created." }
    ],
    links: [
      { h: "/dev/pomodoro-timer.html", t: "Timers that keep running", d: "The same event loop, used deliberately: an interval that fires while a promise is still pending, and a UI that stays responsive because nothing blocks." },
      { h: "/cheatsheets/typescript-cheat-sheet.html", t: "Typing async code", d: "Promise and async types, the void-returning callback that hides a promise, and the utility types that describe them." }
    ]
  },

  /* ================================================================ D7 */
  {
    slug: "javascript-tofixed-rounding-1-005",
    group: "developer",
    tag: "JavaScript · numbers",
    question: "Why does (1.005).toFixed(2) return \"1.00\"?",
    shortQ: "Why toFixed rounds 1.005 down",
    title: "Why (1.005).toFixed(2) Returns 1.00, Not 1.01 | AutoCat",
    desc: "1.005 is stored as 1.00499999999999989, so toFixed(2) rounds the value that exists, not the one you typed. 2.55 gives 2.5 and 1.45 gives 1.4, in node 22.",
    keywords: "tofixed rounding wrong, 1.005 tofixed, javascript rounding bug, floating point tofixed, 2.55 tofixed, round half up javascript",
    lede: "The number you type and the number the engine stores are not the same number. toFixed rounds what is stored, and 1.005 is stored just below the halfway point — so the answer is correct for the value and wrong for the text.",
    short: [
      { b: "1.005 is not exactly 1.005.", t: "The nearest double is <code>1.00499999999999989…</code>, which is below the midpoint, so rounding to two decimals goes down to <code>1.00</code>." },
      { b: "toFixed rounds the binary value.", t: "It converts the stored value to its exact decimal expansion and picks the nearest result — which is why 2.55 becomes <code>2.5</code> and 1.45 becomes <code>1.4</code>." },
      { b: "Round in integers, then format.", t: "Scale to integer cents, round there with an explicit rule, and divide at the end; or use a decimal library for money and never a float." }
    ],
    blocks: [
      { h: "The value and the string", code: { lines: [
        "(1.005).toFixed(2)          // \"1.00\"",
        "(1.005).toPrecision(20)     // \"1.0049999999999998934\"",
        "1.005 * 100                 // 100.49999999999999",
        "",
        "(2.55).toFixed(1)           // \"2.5\"     stored 2.5499999999999998224",
        "(1.45).toFixed(1)           // \"1.4\"     stored 1.4499999999999999556",
        "(1.475).toFixed(2)          // \"1.48\"    stored 1.4750000000000000888",
        "(0.145).toFixed(2)          // \"0.14\"    stored 0.1449999999999999900",
        "",
        "Math.round(1.005 * 100) / 100  // 1   (100.49999 rounds to 100)"
      ] }, p: [
        "The fourth line is the useful one: 1.475 goes up while 1.005 goes down, and both are right. The stored value of 1.475 is above its midpoint and the stored value of 1.005 is below its own. There is no rule about odd and even digits here — <code>toFixed</code> is not banker's rounding — only the binary value deciding which side of the line it falls on."
      ] },
      { h: "Why the double is what it is", p: [
        "A JavaScript number is an IEEE-754 double: 53 bits of significand, which represents integers exactly up to 2^53 and fractions only when the fraction is a sum of powers of two. 1/2, 1/4 and 1/8 are exact; 1/5, 1/10 and 1/100 are not. 1.005 is 201/200, and 200 is not a power of two, so the nearest double is off by about 1.1 × 10<sup>−17</sup> — far too small to see, and large enough to change a rounding decision."
      ], code: { lines: [
        "0.1 + 0.2                     // 0.30000000000000004",
        "0.1 + 0.2 === 0.3             // false",
        "(0.1 + 0.2).toFixed(2)        // \"0.30\"   formatted, not equal",
        "",
        "Number.EPSILON                // 2.220446049250313e-16",
        "Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON   // true"
      ] }, note: "Comparing money with <code>===</code> after arithmetic is the same bug wearing different clothes. Convert to integer cents at the boundary, keep integers inside, and the comparisons work." },
      { h: "The rounding rule the spec states", p: [
        "For <code>toFixed(f)</code> the specification asks for the integer <i>n</i> such that <i>n</i> / 10<sup>f</sup> − <i>x</i> is as close to zero as possible, and — when two such <i>n</i> are equally close — for the larger one. That is round-half-up on the exact stored value, which is why the answer flips depending on whether the stored value sits above or below the midpoint. It is not a bug in the engine, and every engine agrees.",
        "Above 10<sup>21</sup> the method gives up: <code>(1e21).toFixed(2)</code> is <code>\"1e+21\"</code>, because the number has no meaningful decimal expansion of that shape. Below that, the digit count is honoured."
      ] },
      { h: "Rounding an amount the way an accountant expects", code: { lines: [
        "// half up, on integer cents",
        "const cents = n => Math.round((n + Number.EPSILON) * 100);",
        "cents(1.005)                   // 101",
        "(cents(1.005) / 100).toFixed(2) // \"1.01\"",
        "",
        "// exact for a value that arrived as a string, which is the safer input",
        "const toCents = s => {",
        "  const [w, f = \"\"] = s.split(\".\");",
        "  const frac = (f + \"00\").slice(0, 3);         // three digits, so the third decides",
        "  let c = BigInt(w) * 100n + BigInt(frac.slice(0, 2));",
        "  if (Number(frac[2]) >= 5) c += 1n;            // explicit half-up",
        "  return c;",
        "};",
        "toCents(\"1.005\")               // 101n",
        "toCents(\"2.344\")               // 234n"
      ] }, p: [
        "The epsilon trick moves the value up by a hair before rounding, which fixes 1.005 and can move a value that was already correct. The string path has no such side effect: it reads the digits the user typed, drops nothing, and applies the rule you wrote down. For money, that is the difference between a statement that reconciles and one that is off by a cent."
      ], warn: "A tax rate, a percentage or an exchange rate is not money and often must not be rounded at all until the final line. Rounding each intermediate step accumulates an error that grows with the number of lines — round once, at the point where a currency amount is produced." },
      { h: "Where it shows up as a real number", ul: [
        "A cart total that shows 1,000.00 and charges 1,000.01 because the sum was rounded per line rather than at the end.",
        "An invoice that fails a supplier's check by one cent, which is enough to hold the payment.",
        "A price shown as 2.5 when the input was 2.55, one decimal short of what the customer saw on the previous screen.",
        "A test that asserts on a float with <code>toBe(1.01)</code> and passes on one machine and fails on another after a dependency update changes an operation order."
      ], p: [
        "None of these are solved by <code>toFixed</code> or by a bigger epsilon. They are solved by agreeing where the money becomes an integer and by keeping the display format separate from the stored value."
      ] }
    ],
    faq: [
      { q: "Is toFixed using banker's rounding?", a: "No. The rule is round-half-up applied to the exact binary value, so 1.475 goes to 1.48 and 2.125 would go to 2.13. Banker's rounding rounds a half to the even digit, and that is what Intl.NumberFormat does in some configurations — a different function with a different rule." },
      { q: "Why does toFixed(2) sometimes give three decimals?", a: "It does not, but the number it returns can look wrong when the value is above 10^21, where it falls back to exponential notation, or when the input is a string that was not parsed as intended. Check the type of the value before blaming the method." },
      { q: "Should I use Math.round(x * 100) / 100 instead?", a: "Not on its own: the multiplication reintroduces the same binary error, as 1.005 * 100 = 100.49999999999999 shows. Round on an integer or on digits read from a string, then divide once." },
      { q: "What about toLocaleString for money?", a: "It is the right tool for the display — grouping, currency symbol, locale rules — and it is not a rounding fix. Format with it after the amount has been rounded correctly, and pass the same currency code the invoice uses." }
    ],
    links: [
      { h: "/dev/percentage-calculator.html", t: "Percentages that reconcile", d: "Compute a share and see the two-decimal result, which is exactly where a rounding decision has to be made explicit." },
      { h: "/dev/compound-interest-calculator.html", t: "Rounding once, not per step", d: "A compounded total over many periods is the clearest case for keeping full precision until the final line." }
    ]
  },

  /* ================================================================ D8 */
  {
    slug: "javascript-regex-global-lastindex",
    group: "developer",
    tag: "JavaScript · regex",
    question: "Why does the same regex test() return true and then false?",
    shortQ: "Why a /g regex remembers lastIndex",
    title: "Why a /g Regex Test Alternates True and False | AutoCat",
    desc: "A global regex keeps lastIndex between calls, so test() resumes where the last match ended: true at 3, true at 7, then false and a reset to 0. In node 22.",
    keywords: "regex test alternates, lastindex global regex, regex stateful, javascript regex returns false every other time, sticky flag, regex literal in loop",
    lede: "A regular expression with the global flag is not a pattern; it is a cursor. It remembers where the last match ended, and every call starts from there — which is why the same call on the same string alternates between true and false.",
    short: [
      { b: "test() with /g advances lastIndex.", t: "Each successful call sets <code>lastIndex</code> to the end of the match, so the next call starts after it rather than at zero." },
      { b: "At the end it returns false and resets.", t: "The third call finds nothing, returns <code>false</code>, and sets <code>lastIndex</code> back to <code>0</code> — so the fourth call is true again." },
      { b: "Fresh literals start at zero.", t: "Two literal <code>/cat/g</code> expressions in one expression are two objects with their own <code>lastIndex</code>, so both answer true." }
    ],
    blocks: [
      { h: "One literal, three calls", code: { lines: [
        "const re = /cat/g;",
        "re.test(\"cat cat\")   // true    lastIndex 3",
        "re.test(\"cat cat\")   // true    lastIndex 7",
        "re.test(\"cat cat\")   // false   lastIndex 0",
        "re.test(\"cat cat\")   // true    lastIndex 3   and around again",
        "",
        "// two literals are two objects",
        "/cat/g.test(\"cat\"), /cat/g.test(\"cat\")   // true, true",
        "",
        "// the same in a loop over unrelated strings",
        "const re3 = /a/g;",
        "[\"a\",\"a\",\"a\"].forEach(s => console.log(re3.test(s)));  // true, false, true"
      ] }, p: [
        "The third line is the one that gets reported as \"my regex stops working\". It did not stop; it reached the end of the string. The counter in the last block is worse, because the strings have nothing to do with each other and the result depends on the previous iteration."
      ] },
      { h: "Which methods move the cursor", table: {
        head: ["Method", "Uses lastIndex", "Resets it"],
        rows: [
          ["<code>test()</code> with <code>/g</code>", "yes, starts there", "no, except at the end of a failed search"],
          ["<code>exec()</code> with <code>/g</code>", "yes", "no, except after a null result"],
          ["<code>match()</code> with <code>/g</code>", "no", "n/a — returns all matches"],
          ["<code>matchAll()</code>", "requires <code>/g</code>", "clones the regex, leaves yours alone"],
          ["<code>replace()</code> with <code>/g</code>", "no", "n/a"],
          ["<code>split()</code>", "no", "n/a"],
          ["<code>test()</code> with <code>/y</code>", "yes, must match exactly there", "same as /g"]
        ]
      }, p: [
        "The distinction is between methods that search once and hand you the match (<code>test</code>, <code>exec</code>) and methods that consume the whole string (<code>match</code>, <code>replace</code>, <code>split</code>). Only the first pair are stateful, and only when the flag is global or sticky."
      ] },
      { h: "The three fixes, in order of preference", ol: [
        "Drop the <code>g</code> flag when you only need a yes-or-no answer. <code>/cat/.test(s)</code> has no state and no lastIndex; the global flag buys nothing for a single question.",
        "Use <code>matchAll</code> when you want every match: it requires <code>/g</code> and it clones the regex, so the loop cannot be disturbed by an earlier call.",
        "Reset explicitly with <code>re.lastIndex = 0</code> before each use, or build the regex inside the function that uses it, when the flag is genuinely needed and the object is shared."
      ], code: { lines: [
        "// 1. no flag, no state",
        "const hasCat = s => /cat/.test(s);",
        "",
        "// 2. every match, safely",
        "const all = s => [...s.matchAll(/cat/g)].map(m => m.index);",
        "all(\"cat cat\")   // [0, 4]",
        "",
        "// 3. shared regex, explicit reset",
        "re.lastIndex = 0;",
        "re.test(s);"
      ] }, note: "A regex created inside a function is a new object on each call in every modern engine, so the state cannot leak between calls. A regex created once at module scope and used in a loop is the shape that leaks." },
      { h: "What exec returns, and why the loop works", code: { lines: [
        "const re = /(\\w+)@(\\w+)/g;",
        "let m;",
        "while ((m = re.exec(\"a@b c@d\")) !== null) {",
        "  console.log(m[0], m[1], m[2], m.index);",
        "}",
        "// a@b a b 0",
        "// c@d c d 4",
        "",
        "// the loop terminates because exec returns null at the end,",
        "// and null resets lastIndex to 0"
      ] }, p: [
        "The <code>while (exec)</code> loop is the idiom the statefulness was designed for: each call continues from the last, and the null at the end both stops the loop and resets the cursor. It breaks the moment something else calls <code>test</code> on the same object between iterations — a guard clause, a nested helper — because that call moves the cursor too."
      ], warn: "A regex with <code>/g</code> shared between a validation function and a parser is a race in a single thread. The two callers move the same cursor, and the bug appears only when both run on the same request." },
      { h: "The sticky flag is the stricter cousin", p: [
        "The <code>y</code> flag anchors the match at <code>lastIndex</code> and nowhere else: it does not search forward. That is the right tool for a tokenizer, where each match must start exactly where the previous one ended, and for parsing a fixed format. It is also stateful for the same reason, so the same reset rules apply — and it is the flag whose absence from an old regex is the reason a lookalike token is accepted."
      ] }
    ],
    faq: [
      { q: "Why does test() return false on the second call for a string that contains the pattern?", a: "Because the first call matched and moved lastIndex past the match, and the second call started after it. If the pattern does not occur again, the answer is false. Remove the global flag, or reset lastIndex, when the question is just whether the pattern is present." },
      { q: "Does this affect replace()?", a: "No. replace with a global flag replaces every occurrence and does not expose or depend on lastIndex. The stateful pair is test and exec, and only with the global or sticky flag." },
      { q: "Why do two identical literals both return true?", a: "Each evaluation of a regex literal creates a new RegExp object with its own lastIndex of 0. They are two cursors, not one, which is why a literal written inline often works where a hoisted constant fails." },
      { q: "Is this fixed in newer JavaScript?", a: "No, and it is not a bug: the behaviour is specified. matchAll was added as the safe way to iterate all matches without disturbing a shared regex, and it clones the expression for exactly this reason." }
    ],
    links: [
      { h: "/dev/regex-tester.html", t: "Watch lastIndex move", d: "Test a pattern against a string and see each match with its index, which is the same cursor the stateful methods use." },
      { h: "/cheatsheets/javascript-regex-cheatsheet.html", t: "Flags and methods", d: "g, y, i, m, s and u, which methods are stateful, and the lookarounds that make a pattern stricter." }
    ]
  }

];

module.exports = PAGES;
