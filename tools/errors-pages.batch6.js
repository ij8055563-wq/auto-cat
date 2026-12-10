/* =====================================================================
   Batch 6 of the /errors/ cluster: ten messages that reach a developer
   before the chain does — the RPC layer, the program runtime and the
   instruction-card layout. Written for the queries an English-speaking
   developer types with a stack trace in hand, not for token buyers.

     Submission:   already-processed (AlreadyProcessed, -32002 preflight)
     Anchor:       anchor-instruction-fallback-not-found-101
     Runtime:      instruction-error-arithmetic-overflow,
                   instruction-error-reentrancy-not-allowed,
                   instruction-error-account-not-executable
     JSON-RPC:     json-rpc-method-not-found-32601,
                   json-rpc-invalid-params-32602,
                   block-not-available-for-slot-32004,
                   unsupported-transaction-version-32015,
                   transaction-history-not-available-32011

   Every code, message and rule on these ten pages was read on
   10 December 2026 from a primary source rather than remembered:

     AlreadyProcessed  TransactionError::AlreadyProcessed in
                       anza-xyz/solana-sdk transaction-error/src/lib.rs,
                       Display arm "This transaction has already been
                       processed"; the -32002 preflight wrapper is
                       JSON_RPC_SERVER_ERROR_SEND_TRANSACTION_PREFLIGHT_FAILURE
                       in anza-xyz/agave rpc-client-api/src/custom_error.rs.
     101               ErrorCode::InstructionFallbackNotFound = 101 in
                       solana-foundation/anchor lang/error/src/lib.rs,
                       msg "The instruction discriminator did not match any
                       instruction, and no fallback function is defined"
                       (older releases: "Fallback functions are not
                       supported"); ERROR_CODE_OFFSET 6000 in the same file.
                   All runtime variants and their doc strings from
                   anza-xyz/solana-sdk instruction-error/src/lib.rs and
                   program-error/src/lib.rs (ArithmeticOverflow,
                   ReentrancyNotAllowed, AccountNotExecutable).
     -32601 / -32602   JSON-RPC 2.0 reserved codes; the six account-scan
                       methods already removed from Agave's development
                       branch, the processed-commitment rejection and the
                       Agave v5.0 / RPC 2.0 plan read from Solana
                       Foundation's "RPC 2.0 and Agave RPC Removal"
                       (December 2026) and agave PR 17068 / 17045.
     -32001/-32004/-32007/-32009/-32014/-32011/-32015
                       RpcCustomError arms in the custom_error.rs above,
                       including the literal message strings quoted here.

   Reentrancy rule (direct A->A allowed, indirect A->B->A refused) read
   from Solana's CPI Execution and Privileges docs, step 10 and the
   privilege table.

   Same shape as the first fifty-five (see tools/errors-pages.data.js for
   the field list) and the same rules: free public data only, no wallet,
   no promise of profit, no holder count, and every page says what its
   explanation cannot prove.
   ===================================================================== */
"use strict";

const ERRORS6 = [
  {
    slug: "already-processed",
    code: "Processed",
    short: "Already processed",
    eyebrow: "Error 56 · Submission",
    title: "Already processed: why resending a Solana transaction is refused",
    desc: "AlreadyProcessed means the signature you sent is already in the bank's record, so the runtime will not run those exact bytes twice. How to read the status, and what a rebuild costs.",
    keywords: "transaction has already been processed, alreadyprocessed solana, solana duplicate transaction, sendtransaction already processed, -32002 already processed, solana resend same transaction, solana double swap",
    h1: "Already processed — the chain has seen these exact bytes, so it will not run them again",
    lede: "A transaction's identity on Solana is its first signature, and the runtime keeps a record of every signature it has processed. Send the same signed transaction twice and the second copy is refused before any program sees it. That refusal comes back as AlreadyProcessed, inside a message that reads like a failure — a red wallet screen and the words This transaction has already been processed. Most of the time it is the opposite of a failure, because it says the first copy is in a block already; but only a status query can tell you whether that first copy succeeded or failed.",
    definition: "AlreadyProcessed is the Solana transaction error returned when a submitted transaction carries a signature the bank has already processed, so the runtime refuses to execute the same signed message a second time.",
    quick: {
      head: "The first copy was seen, the second was not needed — resolve the signature before you rebuild anything",
      lines: [
        "<b>What you see:</b> <code>Transaction simulation failed: This transaction has already been processed</code>, usually inside a wallet or web3.js send error.",
        "<b>What it means:</b> this signed message is already on record. No program ran on the duplicate, and the duplicate paid no fee.",
        "<b>What to do first:</b> call <code>getSignatureStatuses</code> with that signature. A null <code>err</code> means the transaction succeeded; a non-null one means it failed on chain.",
        "<b>What not to do:</b> rebuild and resend before you know the result. A new blockhash makes a new signature, and that is how one swap becomes two."
      ]
    },
    sections: [
      {
        h2: "What the runtime is actually rejecting",
        blocks: [
          { p: "A transaction is identified by its first signature, and a signature is a function of the whole signed message: the account list, every instruction and the recent blockhash. Two sends of the same signed bytes therefore carry the same identity, and the bank's record of processed signatures is what stops them executing twice." },
          { p: "The rejection is not a program error. No instruction is attempted on the second copy, no compute is spent on it, and only the first copy's fee was ever charged. The RPC reports it as a preflight failure — code -32002, the send-transaction preflight failure — because the simulation that runs before sending is what noticed the duplicate." },
          { ul: [
            "<b>Same bytes, same signature.</b> A retry that resends a signed transaction unchanged cannot become a second transaction, however many times it is sent.",
            "<b>A new blockhash makes a new transaction.</b> Change the blockhash and the signature changes, which is exactly why a careless rebuild after this error can execute the same effect twice.",
            "<b>A record, not a verdict.</b> The bank knows the signature; it never says in this error whether that transaction succeeded."
          ] }
        ]
      },
      {
        h2: "The same reply, from four places",
        blocks: [
          { p: "The underlying error is one value, but the text you see depends on which layer caught it. Matching on the wording alone is unreliable; the signature is the identifier that never changes." },
          { table: {
            head: ["Where you see it", "What it says", "What is happening"],
            rows: [
              ["RPC, from sendTransaction", "Transaction simulation failed: This transaction has already been processed (-32002)", "The node's preflight found the signature in its record and returned it instead of forwarding the bytes again."],
              ["web3.js", "SendTransactionError: failed to send transaction: ...", "The RPC's preflight error wrapped in the client's send error; the signature is still the one in your transaction."],
              ["A wallet", "Transaction already processed, on a red screen", "The wallet shows the send as failed, which reads like a failed trade when it is a duplicate of a send."],
              ["A test suite", "the second identical call throws", "Both calls reused the blockhash the provider set, so the two messages, and therefore the two signatures, were identical."]
            ]
          } },
          { note: "This is the error behind most reports of a double swap: the wallet says failed, the user retries, and the retry is a genuinely different transaction with the same effect." }
        ]
      },
      {
        h2: "Reading the real outcome in one call",
        blocks: [
          { p: "getSignatureStatuses answers what the error cannot. Pass the signature and a commitment, then read confirmationStatus and err for that entry." },
          { ol: [
            "Take the signature from the send error or your own client log before you change anything.",
            "Call getSignatureStatuses with it. A null err at confirmed or finalized means the transaction executed and succeeded.",
            "A non-null err means it executed and failed: read the instruction index and the program error, not the duplicate message.",
            "A status stuck at processed with no confirmation is usually a fork that dropped it, not a transaction still running.",
            "A null entry means this node has not seen the signature; ask a second endpoint before concluding anything."
          ] },
          { fine: "A status query is cheaper than any rebuild, and it is the only step that turns this message into a fact." }
        ]
      },
      {
        h2: "Why identical sends keep colliding",
        blocks: [
          { p: "The window is the recent blockhash. A blockhash stays usable for roughly 150 slots — about a minute — and everything signed inside that window can share it." },
          { ul: [
            "<b>Provider defaults.</b> A client that sets the blockhash once and sends twice produces one signature twice; Anchor's provider and many retry helpers do exactly this unless configured otherwise.",
            "<b>Retry loops that resend the same bytes.</b> Resending is deliberately idempotent on Solana: the network will not turn it into a second transaction for you.",
            "<b>Two processes, one job.</b> A cron job and an operator clicking send can build the same instruction set against the same blockhash.",
            "<b>Load-balanced endpoints.</b> Different backend nodes share the chain's record, so the duplicate is caught wherever it lands."
          ] }
        ]
      },
      {
        h2: "Making the next attempt a different transaction",
        blocks: [
          { p: "If a second attempt is meant to be a second transaction, change its identity on purpose:" },
          { ul: [
            "<b>Fetch a fresh blockhash</b> immediately before building. It is the cheapest way to make a different signature.",
            "<b>Add something unique</b> — a memo instruction with a timestamp, or a one-lamport transfer to yourself — when a test needs two sends of the same intent.",
            "<b>Use a durable nonce</b> for offline or pre-signed flows, where advancing the nonce changes the identity deliberately.",
            "<b>Treat this error as terminal in retry code.</b> Retrying cannot help; only resolving can."
          ] },
          { warn: "Never treat it as success without the status query, and never retry it with a fresh blockhash until you know what the first copy did." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot say which attempt landed, what the first transaction cost, or whether the record it matched is the one you wanted. Nor can it see a duplicate that was signed differently: if a retry did pick up a new blockhash, the chain holds two transactions, both valid, and this error will never appear." },
          { fine: "The message is a duplicate notice, not an outcome. One status call per signature is the discipline that keeps the two apart." }
        ]
      }
    ],
    fix: {
      name: "Resolve the signature in four steps",
      intro: "Read first, build second — the order matters more here than for any other error in this set, because the wrong order costs money twice.",
      steps: [
        ["Capture the signature", "Copy it from the send error, the wallet's transaction detail or your own log before anything is rebuilt or signed again."],
        ["Query its status", "Call getSignatureStatuses on the signature and read err and confirmationStatus; this is the only authoritative answer to whether it ran."],
        ["Branch on the result", "A null err is a finished transaction: report success. A non-null err is a finished failure: read the instruction index and the program error."],
        ["Rebuild only to change the intent", "If you need a different action, fetch a fresh blockhash and sign a new message; if you need the same action again, there is nothing to send."],
        ["Make retries distinguishable", "In code that retries, resend the same signature and poll status instead of rebuilding, so one intent can never become two transactions."]
      ]
    },
    tools: [
      ["Send-transaction errors", "The wrapper this message usually arrives in, and what its logs do and do not contain.", "/errors/send-transaction-error.html"],
      ["Confirmation and retries", "How polling and resending relate to a signature that has not confirmed yet.", "/errors/transaction-not-confirmed.html"],
      ["JSON formatter", "Paste a getSignatureStatuses response and read the nested value and err as a tree, in the browser.", "/dev/"],
      ["Glossary", "Signature, blockhash, commitment and confirmation status defined in one place.", "/glossary/"]
    ],
    faq: [
      ["Why does Solana say my transaction was already processed when my wallet shows it failed?", "Because the wallet reports the send as failed while the chain reports the first copy as seen. The signature is what the chain tracks, so the duplicate is refused before any program runs. Query getSignatureStatuses for that signature: if err is null and the status is confirmed or finalized, the transaction succeeded and only the display failed."],
      ["Can I resend a signed transaction safely?", "Yes — resending the identical signed bytes is idempotent. The network either has it already or takes it once, and one signature can never execute twice. What is not safe is rebuilding and sending again without checking, because a new blockhash produces a new signature and therefore a second transaction that can execute the same effect."],
      ["Why do two identical calls in my Anchor test hit this?", "The provider sets a recent blockhash and both calls can reuse it inside the same slot window, so the messages are identical and so are the signatures. Adding a memo or a one-lamport transfer, or fetching a fresh blockhash between the calls, makes the second one a different transaction and lets the program decide the outcome."],
      ["Does the duplicate cost a fee?", "No. The fee is charged to the first transaction that is processed; the duplicate is rejected during preflight or discarded later without executing, so it pays nothing. Only the original paid its 5,000 lamports per signature plus whatever priority fee it set."]
    ],
    related: ["transaction-not-confirmed", "send-transaction-error", "blockhash-not-found-expired"]
  },

  {
    slug: "anchor-instruction-fallback-not-found-101",
    code: "101",
    short: "InstructionFallbackNotFound",
    eyebrow: "Error 57 · Anchor",
    title: "AnchorError 101: the instruction discriminator matched nothing",
    desc: "Anchor error 101, InstructionFallbackNotFound, means the first eight bytes of instruction data matched no handler. Why stale clients and wrong program ids produce it, and how to check.",
    keywords: "instructionfallbacknotfound, anchor error 101, anchorerror 101, fallback functions are not supported, anchor instruction discriminator, anchor idl stale client, wrong program id anchor",
    h1: "InstructionFallbackNotFound — an eight-byte key that opens no door in the program",
    lede: "Every Anchor instruction begins with eight bytes that name it, and the program reads those bytes before it looks at a single account. When none of the program's instructions has that name, Anchor has nothing to call and returns error 101, InstructionFallbackNotFound. The cause is almost never the accounts you passed or the signer you used: it is a client and a program that disagree about which instruction this is — a stale IDL, a renamed handler, or a program id pointing at a different deployment.",
    definition: "InstructionFallbackNotFound (Anchor error 101) is returned when the program reads the first eight bytes of the instruction and finds no instruction whose discriminator matches, so there is no handler to call.",
    quick: {
      head: "The client and the deployed program disagree about the instruction's name — fix the id or the IDL, not the accounts",
      lines: [
        "<b>What you see:</b> an AnchorError naming <code>InstructionFallbackNotFound</code> and <code>Error Number: 101</code>, or in older releases the text <code>Fallback functions are not supported</code>.",
        "<b>What matched:</b> the first eight bytes of the instruction data — the discriminator — matched no instruction in the program that ran.",
        "<b>Usual cause:</b> a client built against another IDL version or another program id, or an instruction assembled by hand without a discriminator.",
        "<b>What it is not:</b> not a missing account and not a signing problem. Nothing was deserialized, so no constraint could have run."
      ]
    },
    sections: [
      {
        h2: "How an Anchor instruction is addressed",
        blocks: [
          { p: "Anchor derives an instruction's discriminator from its name: the first eight bytes of sha256 over the string global: followed by the snake_case instruction name. The generated client writes those eight bytes at the front of the instruction data, and the program compares them against its own table of handlers before anything else happens." },
          { p: "That is why this family of errors separates so cleanly by number. 100 means the data was too short to carry a discriminator at all, 101 means it carried one that matched no handler, and 102 means the handler was found and the rest of the data failed to deserialize. Each points at a different half of the client." },
          { table: {
            head: ["Code", "Anchor message", "What the program found"],
            rows: [
              ["100", "Instruction discriminator not provided", "No eight bytes at the front of the data."],
              ["101", "The instruction discriminator did not match any instruction, and no fallback function is defined", "Eight bytes, and no handler under that name."],
              ["102", "The program could not deserialize the given instruction", "The handler was found; the arguments after the discriminator did not parse."]
            ]
          } }
        ]
      },
      {
        h2: "The four ways the key stops fitting",
        blocks: [
          { ul: [
            "<b>A renamed handler.</b> Anchor derives the discriminator from the name, so renaming initialize to create_vault changes the key even if the body is untouched. A client from before the rename sends the old one.",
            "<b>A stale IDL.</b> The client was generated from an IDL that is older than the deployed program, so it knows instructions the program no longer has.",
            "<b>A different program id.</b> The call went to another Anchor program on the same cluster — a devnet build, an older deployment, or a program with nothing to do with yours.",
            "<b>Hand-built instruction data.</b> A client that serialises arguments with borsh but never writes the eight-byte discriminator looks exactly like this error, because the first argument's bytes are read as a name."
          ] },
          { p: "A relayer or proxy can also produce it by rewriting or truncating instruction data, which is worth ruling out when the same call works when sent directly." }
        ]
      },
      {
        h2: "Checking the two eight-byte values",
        blocks: [
          { p: "The error is decidable, which makes it one of the better ones: you hold both values, and they either match or they do not." },
          { ol: [
            "Read the program id from the log line Program <id> invoke [1] rather than from your configuration, since that is the program that actually ran.",
            "Compare it with the id in your client and with the one in declare_id! and Anchor.toml; a mismatch between those three is the whole bug.",
            "Base58-decode the instruction data you sent and keep its first eight bytes.",
            "Hash global: followed by the snake_case name you meant to call, keep the first eight bytes of the digest, and compare the two arrays.",
            "If they differ, the names differ; if they match, the call reached the wrong program."
          ] },
          { note: "anchor idl fetch against a deployed program gives you the IDL the chain holds, which is usually the shortest path from a working call to a broken one." }
        ]
      },
      {
        h2: "Why the accounts cannot be the problem",
        blocks: [
          { p: "Anchor resolves the handler before it validates a single account, so no constraint, owner check or signer check has run when 101 is returned. Adding an account, reordering accounts or switching a signer changes nothing." },
          { ul: [
            "<b>101 is about the door,</b> not about who is allowed through it.",
            "<b>Constraint errors start at 2000</b> and account errors at 3000, and those numbers mean the handler was already found.",
            "<b>Logs naming an account</b> belong to constraint failures; on 101 there is no account to name."
          ] }
        ]
      },
      {
        h2: "Fixing it without redeploying",
        blocks: [
          { p: "Most of the time the program is correct and the client is behind, so the repair happens on the client side." },
          { ul: [
            "<b>Regenerate the client</b> from the deployed program's IDL rather than from the copy in the repository, which may have been built before the last deploy.",
            "<b>Pin the id in one place</b> so the provider, declare_id! and the client constant cannot drift apart.",
            "<b>Keep names stable.</b> Renaming an instruction is a breaking change for every client even when the semantics are identical; add a new one instead.",
            "<b>Add a test that asserts the discriminator</b> for your most important instruction, so a rename cannot pass CI unnoticed."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which instruction you meant, which is why the comparison above is manual. It cannot prove the program is the one you think it is either: another Anchor program that also lacks a handler by that name returns the same 101, and the message is identical." },
          { warn: "A 101 from an id you do not recognise is not a client bug at all — it is the signal that the call is aimed at the wrong program, and no client change will fix the address." }
        ]
      }
    ],
    fix: {
      name: "Match the client to the program in four steps",
      intro: "Two ids and two eight-byte values settle it; everything else is guessing.",
      steps: [
        ["Read the program id from the logs", "The invoke line names the program that actually ran, which is not always the one in your config."],
        ["Compare the three ids", "Client constant, declare_id! and the deployed program should be one value; a devnet build on mainnet is the common miss."],
        ["Compare the discriminators", "Base58-decode your instruction data, hash global:<instruction>, and compare the first eight bytes of each."],
        ["Rebuild the client from the deployed IDL", "Fetch the IDL the chain holds and regenerate the client, so names and argument layouts come from the same source."],
        ["Guard the rename", "Keep the failure from returning silently by asserting the discriminator of your main instruction in a test."]
      ]
    },
    tools: [
      ["Program does not exist", "When the id is not deployed on this cluster at all, and how that read differs from 101.", "/errors/program-does-not-exist.html"],
      ["Instruction data errors", "102 and the runtime's own InvalidInstructionData, the neighbours of this error.", "/errors/invalid-instruction-data.html"],
      ["Account discriminator mismatch", "The same idea one layer up: the eight bytes on an account that do not match the account type.", "/errors/anchor-account-discriminator-mismatch-3002.html"],
      ["Glossary", "Instruction, discriminator, IDL and program id defined.", "/glossary/"]
    ],
    faq: [
      ["What does AnchorError 101 InstructionFallbackNotFound mean?", "It means the eight-byte discriminator at the front of your instruction data matched none of the program's instructions, so Anchor had no handler to call. It is a naming disagreement between client and program, not an account or signature problem: the program rejects the instruction before it looks at any account."],
      ["Why did this start after I renamed an instruction?", "Anchor computes the discriminator from the instruction's name, so a rename changes the bytes the client must send. A client generated before the rename still sends the old discriminator and lands on 101. Regenerate the client from the new IDL, or keep the old name and add a new instruction instead."],
      ["Is 101 the same as 102?", "No. 101 means no handler matched the discriminator, so nothing was parsed. 102 means the handler was found and the arguments after the discriminator failed to deserialize, which points at an argument layout mismatch rather than a name. They are usually fixed in different places."],
      ["Can a manually built instruction get 101?", "Yes. Anchor's discriminator is not part of borsh serialisation, so a client that writes only the borsh-encoded arguments produces data whose first eight bytes are arbitrary argument bytes. The program reads them as a name and finds nothing."]
    ],
    related: ["program-does-not-exist", "invalid-instruction-data", "anchor-account-discriminator-mismatch-3002"]
  },

  {
    slug: "instruction-error-arithmetic-overflow",
    code: "Arith",
    short: "Arithmetic overflow",
    eyebrow: "Error 58 · Runtime",
    title: "ArithmeticOverflow: the program's own sum did not fit its type",
    desc: "Solana's ArithmeticOverflow variant is a program reporting that an arithmetic operation went past its type's limit. Where it comes from, why Anchor shows 6000+ instead, and the fix.",
    keywords: "arithmeticoverflow, solana arithmetic overflow, program arithmetic overflowed, instructionerror arithmeticoverflow, checked_add solana, math overflow anchor, u64 overflow token amount",
    h1: "Arithmetic overflow — the number that was computed is not a number the type can hold",
    lede: "ArithmeticOverflow is a runtime verdict about arithmetic your program did. It says an operation exceeded the range of its type, so the instruction stopped rather than storing a wrapped value that looks plausible and is wrong. Where it lands in the logs depends on how the program was written: a program that returns the runtime variant prints Program arithmetic overflowed, an Anchor program with its own error enum prints a custom code in the 6000s, and an overflow check that panics prints something else again.",
    definition: "ArithmeticOverflow is a Solana InstructionError variant meaning the program reported that an arithmetic operation exceeded the range of its type, so the instruction stopped instead of continuing with a wrapped value.",
    quick: {
      head: "One bug, three different messages — find which one your program is emitting before you change the arithmetic",
      lines: [
        "<b>What you see:</b> <code>Program arithmetic overflowed</code>, or <code>{&quot;InstructionError&quot;:[0,&quot;ArithmeticOverflow&quot;]}</code> in a simulation result.",
        "<b>Where it comes from:</b> a program returning <code>ProgramError::ArithmeticOverflow</code> after a checked operation failed.",
        "<b>What Anchor shows instead:</b> its own custom code in the 6000 block, for example MathOverflow 6018, because the program maps the failure to its own error enum.",
        "<b>What it is not:</b> a Rust panic from an overflow-checked operator, which normally surfaces as ProgramFailedToComplete rather than this variant."
      ]
    },
    sections: [
      {
        h2: "One variant, three different messages",
        blocks: [
          { p: "The runtime has a single ArithmeticOverflow variant, but a program has three ways to report bad arithmetic, and only one of them produces that variant's exact text." },
          { table: {
            head: ["How the program fails", "What the logs show", "What it is called"],
            rows: [
              ["Returns ProgramError::ArithmeticOverflow", "Program arithmetic overflowed", "InstructionError ArithmeticOverflow, this page"],
              ["Maps the failure to its own error enum", "AnchorError ... Error Number: 6018", "Custom(u32) in the 6000 block, a different code"],
              ["Panics on an overflow-checked operator", "Program failed to complete", "ProgramFailedToComplete, with the panic line in the logs"]
            ]
          } },
          { p: "All three are the same class of bug, and that is the useful part: whatever the message, look for arithmetic on amounts before you look anywhere else." }
        ]
      },
      {
        h2: "Where the numbers come from",
        blocks: [
          { p: "On-chain amounts are integers. A token amount is a u64 of raw units, so a mint with six decimals stores one token as 1000000, and a mint with nine decimals stores it as 1000000000. Multiply by a price in lamports and the product reaches the u64 ceiling far sooner than most people expect." },
          { table: {
            head: ["Calculation", "Typical type", "Where it breaks"],
            rows: [
              ["Token amount with decimals", "u64 raw units", "Supply times price, before any division by decimals"],
              ["Lamport balance change", "u64 lamports", "Adding a fee or rent to a balance near the maximum"],
              ["Signed difference", "i64", "Subtracting a larger value from a smaller one in a signed type"],
              ["Price with a basis-point fee", "u64 or u128", "Multiplying before dividing by 10,000 rounds up past the type"],
              ["Liquidity or reserve product", "u128", "Two u64 reserves multiplied, then compared or divided"]
            ]
          } },
          { note: "Division before multiplication avoids most of these, at the cost of precision; widening to u128 avoids the rest, at the cost of a conversion check." }
        ]
      },
      {
        h2: "Reading it in a simulation",
        blocks: [
          { p: "The InstructionError index in the simulation result tells you which instruction failed, counting from zero in the transaction you built. If your instruction is the failing one, the overflow is in the program it invoked; if an inner instruction failed, the log shows the invoke depth." },
          { ul: [
            "<b>Instruction index first.</b> It narrows the search to one instruction before you read any code.",
            "<b>Then the program id</b> from the invoke line, so you know whose arithmetic overflowed.",
            "<b>Then the log lines just before the failure,</b> which is where a program that logs its operands has already told you the answer.",
            "<b>Consumed compute</b> hints at how far the program got; a failure after a large fraction of the budget rarely comes from the first line of the handler."
          ] }
        ]
      },
      {
        h2: "Checked arithmetic as a policy, not a patch",
        blocks: [
          { p: "Rust's operators do not check in release builds unless the profile says so, and Solana programs are built in release. Anchor's workspace template sets overflow-checks = true, which turns an overflowing operator into a panic; the panic is caught by the runtime as ProgramFailedToComplete, which is honest but hard to attribute. Explicit checked methods give a better message because you choose it." },
          { ul: [
            "<b>checked_add, checked_sub, checked_mul, checked_div</b> return an Option, so the compiler forces you to decide what a failure means.",
            "<b>and_then chains</b> keep a multi-step formula readable without a nest of matches.",
            "<b>u128 intermediates</b> for products of two u64 values, converted back with try_from and an explicit error.",
            "<b>Bounds before arithmetic</b> are cheaper than arithmetic after: rejecting an absurd amount at the entry point removes most overflow paths."
          ] },
          { warn: "Saturating arithmetic is for counters, not balances. A balance that silently stops at the maximum is a different kind of wrong, and a harder one to see." }
        ]
      },
      {
        h2: "Making the failure legible next time",
        blocks: [
          { p: "An overflow that produces a named error with its operands in the log is a five-minute fix. The same overflow with a bare variant can cost an afternoon, because the variant does not say which expression produced it." },
          { ol: [
            "Define an error variant for arithmetic that carries a name for the operation, not just overflow.",
            "Log the two operands and the type's limit just before returning it, using the program's own log macro.",
            "Add boundary tests at zero, one, the maximum and the supply cap, since overflow bugs live at the edges.",
            "Property-test the formula against a u128 reference implementation so a new factor cannot silently break it."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It does not name the expression, the operands or the type. It also does not say whether a wider type would have produced a correct answer or a correct-looking wrong one: a product that does not fit is a real signal that the formula needs reordering, not just a bigger box." },
          { fine: "Everything in the transaction is rolled back when this happens, so there is no half-applied state to clean up — only a fee to account for." }
        ]
      }
    ],
    fix: {
      name: "Turn an overflow into a diagnosis in four steps",
      intro: "Locate the instruction, then the expression, then the type — in that order, because the message names none of them.",
      steps: [
        ["Find the failing instruction index", "The simulation result carries it; map it to the instruction you built and to the program whose code ran."],
        ["Search that handler for arithmetic", "Addition, subtraction and multiplication on amounts, and every cast between u64, i64 and u128."],
        ["Replace the operator with a checked method", "Map None to a named error so the next failure says which operation overflowed instead of only that something did."],
        ["Widen or bound the inputs", "Use a u128 intermediate for products and reject amounts outside the supply at the entry point."],
        ["Add the boundary test", "Zero, one, maximum and supply cap, asserting the error rather than a panic."]
      ]
    },
    tools: [
      ["Custom program error 0x1770", "How Anchor's 6000 block works, so a 6018 MathOverflow reads as a program error rather than a runtime one.", "/errors/custom-program-error-0x1770.html"],
      ["Program failed to complete", "Where an overflow-checked operator that panics appears instead of this variant.", "/errors/program-failed-to-complete.html"],
      ["Slippage exceeded 6001", "The other custom code that shows up in the same swap logs, often next to a math failure.", "/errors/slippage-tolerance-exceeded-6001.html"],
      ["Guides", "Longer walkthroughs on building, signing and testing Solana programs.", "/guides/"]
    ],
    faq: [
      ["Why does my Anchor program show MathOverflow 6018 instead of ArithmeticOverflow?", "Because the program defines its own error enum and maps the failed operation to it. Anchor assigns those codes from 6000 upward, so the message is Custom(u32) rather than the runtime variant. The bug is the same arithmetic overflow; only the number you match on is different."],
      ["Does overflow-checks = true in Cargo.toml prevent this error?", "It changes it rather than preventing it. With overflow checks on, an overflowing operator panics, and the runtime reports ProgramFailedToComplete with the panic line in the logs. Checked methods that return an error give you a better message, because you choose the code and can log the operands."],
      ["Can a token amount really overflow a u64?", "The type can hold up to about 18.4 quintillion raw units, which is large but not out of reach once decimals and a price multiply together. Nine-decimal mints and basis-point fee math are where it happens; a u128 intermediate for the product and a checked conversion back is the usual fix."],
      ["Is anything left half-done after this failure?", "No. A failed instruction rolls back its account changes, and a failed transaction rolls back every instruction in it. The fee for the attempt is still charged, and any accounts created earlier in the same transaction are gone with the rest."]
    ],
    related: ["custom-program-error-0x1770", "program-failed-to-complete", "slippage-tolerance-exceeded-6001"]
  },

  {
    slug: "instruction-error-reentrancy-not-allowed",
    code: "Reentry",
    short: "Reentrancy not allowed",
    eyebrow: "Error 59 · Runtime",
    title: "Reentrancy not allowed: A cannot call B that calls A back",
    desc: "ReentrancyNotAllowed is Solana's CPI rule: a program may re-enter itself directly, but not through another program. How the invoke chain proves it, and how to restructure the call.",
    keywords: "reentrancynotallowed, reentrancy not allowed solana, cross-program invocation reentrancy, solana cpi reentrancy, program calls itself solana, transfer hook reentrancy",
    h1: "Reentrancy not allowed — a program was reached again while it was still running",
    lede: "Cross-program invocation builds a stack of programs inside one instruction, and Solana restricts what may be pushed onto it. A program may call itself directly, and it may recurse that way within the depth limit, but it may not be reached again through another program: A calling B that calls A is refused at the moment B tries to invoke A. The refusal is ReentrancyNotAllowed, and it is one of the few errors where the logs show the entire cause — the invoke chain is right there, one line per frame.",
    definition: "ReentrancyNotAllowed is a Solana InstructionError returned when a CPI pushes a program that is already on the instruction stack but is not the immediate caller, so a program was reached again indirectly.",
    quick: {
      head: "The call came back to a program that has not finished — restructure the path, not the accounts",
      lines: [
        "<b>What you see:</b> <code>Cross-program invocation reentrancy not allowed for this instruction</code>.",
        "<b>The rule:</b> direct self-recursion A to A is allowed; indirect reentrancy A to B to A is refused.",
        "<b>How to confirm:</b> read the invoke chain in the logs. <code>invoke [1]</code> A, <code>invoke [2]</code> B, <code>invoke [3]</code> A is exactly this shape.",
        "<b>The fix:</b> do the second half before the call, or move it into a program that is not already on the stack."
      ]
    },
    sections: [
      {
        h2: "The rule, exactly",
        blocks: [
          { p: "Each CPI pushes a frame onto the instruction stack, and the push enforces one condition: the program being entered may already be on the stack only if the program at the top of it is the same program. Direct recursion passes because A is the immediate caller of A. Anything reached through a third program fails, however short the chain." },
          { ul: [
            "<b>A to A is allowed,</b> and A to A to A is allowed, until the depth limit stops it.",
            "<b>A to B to A is refused</b> at the third push, with this error.",
            "<b>Depth is a different limit.</b> A chain that is not reentrant can still fail with CallDepth when it nests too far; the two errors point at different design problems."
          ] },
          { note: "The rule is enforced by the runtime, not by your program, so no account layout or signer arrangement can make an indirect re-entry legal." }
        ]
      },
      {
        h2: "The shapes that hit it",
        blocks: [
          { p: "Reentrancy almost always arrives with a design that looks reasonable on a whiteboard: a program that wants to be notified when something finishes." },
          { ul: [
            "<b>A callback pattern.</b> A asks B to do work and B calls A back to settle. The settle step is the third frame.",
            "<b>A router.</b> A route or vault program invokes a pool, and the pool invokes the same route program to record volume.",
            "<b>A transfer hook that points home.</b> A program initiates a Token-2022 transfer whose hook is itself, so the token program invokes the hook inside the initiating program's own frame.",
            "<b>An escrow that calls its parent.</b> A marketplace escrow releases funds by calling back into the marketplace that created it."
          ] }
        ]
      },
      {
        h2: "Reading the invoke chain",
        blocks: [
          { p: "The program log is a stack trace with indentation by depth, which makes this the most diagnosable runtime error in the set." },
          { ol: [
            "Find the line that failed, which names the program and the reason.",
            "Walk upwards to the invoke lines and note the depth in brackets for each program id.",
            "Find the program id that appears twice at different depths; that is the one that re-entered.",
            "Check the instruction index to know which top-level instruction started the chain.",
            "Compare consumed compute per frame to see how far each program got before the refusal."
          ] },
          { fine: "A refused push costs the compute spent so far in the transaction but changes no account state, because the whole instruction fails." }
        ]
      },
      {
        h2: "Restrategising without changing the outcome",
        blocks: [
          { p: "The constraint is on the call graph, not on what the programs do, so the repair is almost always a rearrangement." },
          { ul: [
            "<b>Compute before you call.</b> If the second half only needs data, calculate it before the CPI and write it afterwards in the same frame.",
            "<b>Split into two instructions.</b> Two transactions or two instructions in one transaction are separate stacks, and the state between them is visible to both.",
            "<b>Use a third program as the settlement layer.</b> A program that is not on the stack can be called by both sides without re-entry.",
            "<b>Make the hook a separate program.</b> A transfer hook that only reads and validates is a different program from the one initiating the transfer, and that is what the design expects."
          ] },
          { warn: "Splitting one atomic step into two transactions gives up atomicity: the first can succeed and the second can fail. If the two halves must succeed together, keep them in one instruction and move the work instead." }
        ]
      },
      {
        h2: "What it costs, and what it does not",
        blocks: [
          { p: "This error is reported after the transaction reached a block and the runtime began executing it, so the fee is charged and the compute spent up to the refusal is consumed. Nothing partial survives: the instruction's account changes are rolled back with it." },
          { ul: [
            "<b>No state change.</b> The re-entered program never started, so it wrote nothing.",
            "<b>A real fee.</b> Unlike a preflight rejection, this one was processed before it failed.",
            "<b>Partly spent compute.</b> Which matters on a congested cluster where the limit is the scarce resource."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It names the mechanism, not your intention: the logs show which program re-entered and from where, but not why the design wanted it. Nor does it tell you whether removing the re-entry preserves the behaviour you intended — that is a design decision the chain cannot make for you." },
          { fine: "What it does prove is that two of your programs or clients disagree about who owns the second half of an operation, which is worth fixing even when a workaround exists." }
        ]
      }
    ],
    fix: {
      name: "Untangle the call path in four steps",
      intro: "The logs already contain the whole diagram; the work is deciding which frame to delete.",
      steps: [
        ["Read the invoke chain", "List the program ids by depth and find the one that appears twice; that is the re-entered program."],
        ["Name the second half", "Decide which part of the re-entered program's work had to happen inside the callback, and whether it needs the callback's data at all."],
        ["Move the work or the caller", "Compute before the CPI, or move the second half into a program that is not on the stack, or into a following instruction."],
        ["Keep atomicity on purpose", "If both halves must be atomic, keep them in one instruction and rearrange the programs rather than the transactions."],
        ["Test the path, not just the result", "Assert the invoke order in a test, because a passing result can still hide a callback that only works by accident."]
      ]
    },
    tools: [
      ["Call depth exceeded", "The other stack limit: too many nested invocations rather than a repeat of the same program.", "/errors/call-depth-exceeded.html"],
      ["Privilege escalation", "The neighbour error when a CPI tries to widen what the caller passed.", "/errors/privilege-escalation-error.html"],
      ["Transfer hook failed", "The Token-2022 hook path where a hook that points back at the caller produces this error.", "/errors/token-2022-transfer-hook-failed.html"],
      ["Guides", "Longer guides on CPI, account types and program structure.", "/guides/"]
    ],
    faq: [
      ["What does Cross-program invocation reentrancy not allowed mean?", "It means program B tried to invoke program A while A was already on the instruction stack, and A was not B's immediate caller. Solana allows a program to call itself directly but refuses to let a program be reached again through a third program, so the push onto the stack is rejected and the whole instruction fails."],
      ["Is a program allowed to call itself with a CPI?", "Yes, when it is the immediate caller. A calling A is a direct recursion and passes the runtime check, and deeper chains of the form A to A to A are allowed until the depth limit. What fails is A calling B and B calling A, which is indirect reentrancy."],
      ["Can this come from a Token-2022 transfer hook?", "Yes. The token program invokes the hook inside the frame of whichever program started the transfer, so a hook program that is the same program that initiated it is exactly the A to B to A shape. A hook deployed as its own program avoids it."],
      ["Does a failed reentrancy cost anything?", "The transaction was processed before it failed, so the fee is charged and the compute spent up to the refusal is consumed. Account changes from the instruction are rolled back, so the cost is the fee and the attempt rather than any half-applied state."]
    ],
    related: ["call-depth-exceeded", "privilege-escalation-error", "token-2022-transfer-hook-failed"]
  },

  {
    slug: "instruction-error-account-not-executable",
    code: "NotExec",
    short: "Account not executable",
    eyebrow: "Error 60 · Runtime",
    title: "Account not executable: the CPI target holds no code",
    desc: "InstructionError AccountNotExecutable means an account passed as a program is not executable on this cluster. How wrong ids, wrong clusters and the ProgramData account produce it.",
    keywords: "accountnotexecutable, account not executable solana, instruction expected an executable account, solana cpi program id wrong, programdata account not executable, solana program not deployed executable",
    h1: "Account not executable — the address is real, the code behind it is not",
    lede: "A Solana address is just a public key; whether it holds a wallet, a token account, a program or nothing at all depends on what the ledger has at that address. When an instruction or a CPI expects a program and gets an account that is not executable, the runtime stops with AccountNotExecutable before running any of the caller's next work. The address usually turns out to be one of five things, and only one of them is a deployment that never happened.",
    definition: "AccountNotExecutable is a Solana InstructionError returned when an instruction or CPI expects a program account and the account it was given is not executable, so there is no code to run.",
    quick: {
      head: "The account exists and cannot be run — check the cluster, the address and which of the two program accounts you passed",
      lines: [
        "<b>What you see:</b> <code>The instruction expected an executable account</code>, usually as <code>{&quot;InstructionError&quot;:[0,&quot;AccountNotExecutable&quot;]}</code>.",
        "<b>What the runtime checked:</b> the account's executable flag and its owner, before the target program's code would have started.",
        "<b>The common miss:</b> the program's ProgramData address instead of the program address, or a program id from another cluster.",
        "<b>What to do:</b> read <code>executable</code> and <code>owner</code> from getAccountInfo for the exact address you pass."
      ]
    },
    sections: [
      {
        h2: "What the runtime checks before any code runs",
        blocks: [
          { p: "Every account carries an executable flag and an owner. A program account is executable and owned by a loader; a data account is neither. When an instruction names a program, or a program passes a program account to a CPI, the runtime reads that flag first and refuses the call if it is false." },
          { ul: [
            "<b>Executable means there is bytecode to run,</b> not that the address is a program's public key in your config.",
            "<b>Owner matters too.</b> An executable account must be owned by one of the loaders to be invoked.",
            "<b>The refusal is immediate,</b> so nothing inside the target program is attempted and its logs are empty."
          ] }
        ]
      },
      {
        h2: "The five ways an address ends up without code",
        blocks: [
          { table: {
            head: ["What you passed", "Why it is not executable", "How to tell"],
            rows: [
              ["A program id from another cluster", "The deployment exists on devnet, not on mainnet, or the reverse", "getAccountInfo returns null on this cluster, or executable false for an unrelated account"],
              ["A truncated or mistyped id", "It decodes to an address with no program at it", "The address in your config is not the one in the deployed program's keypair file"],
              ["The ProgramData account", "It holds bytecode and is not executable itself", "executable false, owner is the upgradeable loader, data starts with the loader header"],
              ["A wallet or token account", "A client mapped accounts to the wrong positions", "The address is one you also pass as a signer or a token account"],
              ["A program that was closed", "Its owner was set back to the system program and its data cleared", "executable false and lamports returned; the deployment is gone, not paused"]
            ]
          } },
          { note: "The first three are configuration; the last two are code. Which one you have decides whether you edit a constant or a mapping function." }
        ]
      },
      {
        h2: "Two accounts for one program",
        blocks: [
          { p: "A program deployed with the upgradeable loader has two addresses, and only one of them is invocable. Confusing them is the single most common cause of this error in CI pipelines, because both addresses look like a program id and both are returned by tooling." },
          { table: {
            head: ["Address", "Executable", "Owner", "What it is"],
            rows: [
              ["The program address", "true", "The upgradeable loader", "The address you invoke and the one clients use"],
              ["The ProgramData address", "false", "The upgradeable loader", "Where the bytecode and upgrade authority are stored"],
              ["A loader-v2 program", "true", "The BPF loader v2", "A frozen deployment with no separate data address"]
            ]
          } },
          { fine: "invoke takes the program address, and the runtime follows the loader to the data account itself; you never pass ProgramData by hand." }
        ]
      },
      {
        h2: "Confirming in one call",
        blocks: [
          { p: "getAccountInfo for the exact address you pass settles it in one request, and the two fields you need are in the response." },
          { ol: [
            "Request the account with base64 or jsonParsed encoding and read value.executable and value.owner.",
            "A null value means there is no account at that address on this cluster at all, which is a different problem from not executable.",
            "Compare the owner with the loader ids your cluster uses; an executable account owned by something else is not invocable.",
            "Check the cluster for the RPC endpoint, the wallet and the program in the same breath, because two of the three being right is the usual state."
          ] },
          { note: "solana program show prints the program id, the owner, the data address and the authority from one command, which is faster than three RPC calls by hand." }
        ]
      },
      {
        h2: "When the error arrives from inside a CPI",
        blocks: [
          { p: "If your instruction passes a program account to another program, the failing instruction index points at yours while the refusal happened deeper. The invoke chain in the logs shows the caller and the frame that failed, and the target program has no logs of its own because it never ran." },
          { ul: [
            "<b>Empty target logs</b> are the tell: a program that started and failed would have printed something.",
            "<b>Check the account you forwarded,</b> not the one your instruction took: a CPI can be pointed at the wrong position by a client.",
            "<b>Validate before you invoke.</b> Checking executable and owner at the top of your handler turns a runtime error into a clear program error of your own."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the program exists on another cluster, whether it was upgraded, or whether the code behind a valid program account is the version you wrote. It says one thing only: this address, on this cluster, is not something the runtime can run." },
          { warn: "An address that worked yesterday and not today is worth checking for a closed or redeployed program, because a deployment can be closed and re-created at a different address without any client change." }
        ]
      }
    ],
    fix: {
      name: "Point the instruction at code in four steps",
      intro: "Read the two fields the runtime read, then find which of the five cases you are in.",
      steps: [
        ["Read executable and owner", "getAccountInfo on the exact address in the instruction; a null value is a different case from executable false."],
        ["Check the cluster", "The RPC endpoint, the wallet and the program id must belong to the same cluster; a devnet id on mainnet is the classic mismatch."],
        ["Separate program from ProgramData", "If the address is the upgradeable loader's data account, replace it with the program address that clients invoke."],
        ["Check the account mapping", "If the address is a wallet or token account, the client put it in the program's position; fix the mapping, not the program."],
        ["Validate in the handler", "Assert executable and owner before your own CPI, so a wrong address becomes your error with your message."]
      ]
    },
    tools: [
      ["Incorrect program id", "The neighbour error when the id is right but the program disagrees about its own address.", "/errors/incorrect-program-id.html"],
      ["Program does not exist", "What you see when there is no account at the address at all.", "/errors/program-does-not-exist.html"],
      ["Call depth exceeded", "The other CPI-side stop: nesting too deep rather than aiming at nothing.", "/errors/call-depth-exceeded.html"],
      ["Glossary", "Program account, ProgramData, loader and upgrade authority defined.", "/glossary/"]
    ],
    faq: [
      ["What does AccountNotExecutable mean on Solana?", "It means an instruction or a cross-program invocation named an account as a program, and that account's executable flag is false, so the runtime had no code to run. The account can exist and hold data; it simply is not invocable, and the check happens before the target program would have started."],
      ["Why is my program address not executable?", "Three answers cover almost every case: the program is deployed on a different cluster than the endpoint you are using, the address is the upgradeable loader's ProgramData account rather than the program address, or the program was closed and its account reset. getAccountInfo on the exact address tells you which."],
      ["Is the ProgramData address the same as the program address?", "No. With the upgradeable loader the program address is executable and is what you invoke, while ProgramData is a separate, non-executable account holding the bytecode and the upgrade authority. Both look like program ids in tooling, which is why passing the wrong one produces this error."],
      ["Can this error come from a program I did not write?", "Yes. If your instruction passes a program account to another program, the refusal can happen inside that call while the failing instruction index still points at yours. The target's empty logs and the invoke chain in your logs are how you tell the two apart."]
    ],
    related: ["incorrect-program-id", "program-does-not-exist", "call-depth-exceeded"]
  },

  {
    slug: "json-rpc-method-not-found-32601",
    code: "-32601",
    short: "Method not found",
    eyebrow: "Error 61 · JSON-RPC",
    title: "Method not found: the endpoint does not serve that call",
    desc: "Solana's -32601 Method not found is a routing answer from JSON-RPC, not a chain error: a misspelt method, an endpoint that disables it, or a read that is leaving Agave.",
    keywords: "method not found solana, -32601 solana, solana rpc method not found, getprogramaccounts method not found, agave rpc removal, json rpc method not found, solana rpc method unsupported",
    h1: "-32601 Method not found — the call arrived, and the endpoint had nothing by that name",
    lede: "Method not found is the one RPC error that says nothing at all about the chain. The request reached a JSON-RPC endpoint, was understood as a request, and asked for a method that endpoint does not register. Nothing was read, nothing was written, no account was inspected and no fee exists to pay. That makes it the easiest error in this set to diagnose and one of the easiest to mishandle, because the same code arrives for a typo, for a method a provider disables, and for a read that a node has stopped serving by design.",
    definition: "Method not found (-32601) is the JSON-RPC error returned when a request reaches the endpoint but the method name it asks for is not registered there, so no chain state is read or written.",
    quick: {
      head: "The method name is not registered on this endpoint — nothing about the chain was asked or answered",
      lines: [
        "<b>What you see:</b> <code>{&quot;code&quot;:-32601,&quot;message&quot;:&quot;Method not found&quot;}</code>, with HTTP 200 or a gateway 404 depending on what sits in front of the node.",
        "<b>What it means:</b> the endpoint does not implement that method. It is not an empty result and not a missing account.",
        "<b>Usual causes:</b> a misspelt or wrongly cased method, a method only some providers serve, or a node configured without the data that method needs.",
        "<b>Why it matters in 2026:</b> the RPC 2.0 split moves 31 of Agave's 54 read methods out of the validator, and a node past the change answers the ones it lost with exactly this code."
      ]
    },
    sections: [
      {
        h2: "The code belongs to JSON-RPC, not to Solana",
        blocks: [
          { p: "JSON-RPC reserves a small block of error codes for the protocol itself, and every Solana endpoint inherits them. The server codes Solana adds start at -32001 and describe transaction, block and health conditions; the protocol codes describe the request." },
          { table: {
            head: ["Code", "Message", "Who owns it"],
            rows: [
              ["-32700", "Parse error", "The body was not valid JSON"],
              ["-32600", "Invalid request", "Valid JSON, but not a JSON-RPC request object"],
              ["-32601", "Method not found", "This page: the method is not registered here"],
              ["-32602", "Invalid params", "The method exists and the parameters do not fit it"],
              ["-32603", "Internal error", "The node failed while handling a valid call"],
              ["-32001 to -32022", "Server codes", "Solana-specific conditions such as block, slot and health errors"]
            ]
          } },
          { note: "Because -32601 comes from the protocol layer, its HTTP status is not fixed: a node often answers 200 with an error object, while a gateway in front of it may answer 404 or 410." }
        ]
      },
      {
        h2: "What an endpoint actually registers",
        blocks: [
          { p: "A Solana node does not serve every method in the API documentation. What it answers depends on its version, its configuration and what the operator enabled, and providers layer their own choices on top: heavy account scans, transaction history and indexed queries are the three that disappear first." },
          { ul: [
            "<b>Heavy methods.</b> getProgramAccounts and its relatives scan state and are often disabled or limited on shared endpoints.",
            "<b>History methods.</b> getTransaction and getSignaturesForAddress need a node that kept the ledger you are asking about.",
            "<b>Provider-only methods.</b> A method from one provider's documentation does not exist at another provider's endpoint, however similar the products look.",
            "<b>Deprecated names.</b> Old aliases such as getConfirmedSignaturesForAddress2 disappear from nodes while clients keep calling them."
          ] },
          { p: "A disabled method usually looks like an absent one rather than a forbidden one, which is why -32601 is often a permissions story wearing a naming costume." }
        ]
      },
      {
        h2: "The 2026 split: reads leaving the validator",
        blocks: [
          { p: "Until now one Agave validator answered every JSON-RPC request itself. The RPC 2.0 plan moves the reads to two services — Cloudbreak for account state and Superbank for ledger history — and leaves the 23 methods that need a live node, such as sendTransaction and simulateTransaction, on Agave. Agave v5.0 is expected in January 2027 and has no release candidate yet, so this is a migration to prepare for rather than an outage to blame." },
          { ul: [
            "<b>31 of 54 standard methods</b> are planned to move out of the validator.",
            "<b>Six account-scan methods</b> — getProgramAccounts, getTokenAccountsByOwner, getTokenAccountsByDelegate, getSupply, getLargestAccounts and getTokenLargestAccounts — are already removed from Agave's development branch.",
            "<b>A router keeps your URL,</b> so an app behind a hosted provider keeps calling the same method names and needs no code change.",
            "<b>Self-hosted nodes change,</b> because a validator upgraded without Cloudbreak and Superbank simply stops answering the moved reads.",
            "<b>solana-test-validator follows Agave,</b> so local tests can fail on methods that still work on a hosted endpoint."
          ] },
          { note: "A validator that no longer serves a method is not registered for it, so the answer is the standard protocol error rather than a message about migration." }
        ]
      },
      {
        h2: "Deciding whether it is you or the endpoint",
        blocks: [
          { p: "Three quick probes separate a client mistake from an endpoint that does not serve what you need." },
          { ol: [
            "Call getHealth and getSlot on the same endpoint: if both answer, it speaks JSON-RPC and the problem is the method, not the connection.",
            "Copy the method name from the endpoint's own documentation rather than your memory; method names are case-sensitive strings, not identifiers.",
            "Send the same call to a second provider. If one answers and the other does not, you have found a capability difference rather than a bug.",
            "Check the provider's changelog and status page for a method that was retired, and check your node's version and feature flags if you run it."
          ] },
          { fine: "A batch request is a fast test: send your method next to getSlot and the response order tells you which one failed." }
        ]
      },
      {
        h2: "Treating it as an error, not as empty",
        blocks: [
          { p: "The dangerous version of this error is the one that gets swallowed. A service that reads an absent method as an absent result will report a wallet with no deposits, a token with no holders or a transaction that never happened." },
          { ul: [
            "<b>Distinguish null, empty and error.</b> A null account, an empty array and an error object are three different answers, and only two of them are data.",
            "<b>Fail loudly in deposit detection.</b> An exchange or a treasury that treats -32601 as zero balance is one configuration change away from a serious accounting error.",
            "<b>Alert on the code,</b> not on the text, so a provider rewording its message cannot hide a lost capability."
          ] },
          { warn: "Do not retry -32601. It is deterministic for a given endpoint and method, so a retry loop only adds load to a call that will never succeed." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It says nothing about whether the account exists, whether the transaction is in a block, or whether the data is available somewhere else. It also does not distinguish a typo from a capability: the code is identical for both, and only the documentation or a second endpoint separates them." },
          { fine: "The one thing it does tell you with certainty is that nothing was executed, which makes it the safest error in this dictionary to investigate." }
        ]
      }
    ],
    fix: {
      name: "Find the right door in four steps",
      intro: "Check the name, then the endpoint, then the provider — each step rules out a whole category.",
      steps: [
        ["Check the method name", "Compare it character by character with the RPC documentation; case matters and so does the spelling of a deprecated alias."],
        ["Probe the endpoint", "getHealth and getSlot prove the endpoint speaks JSON-RPC, which moves the problem from the connection to the method."],
        ["Ask what the provider serves", "Heavy scans and history methods are the usual absentees; the provider's docs and changelog name them before you debug any code."],
        ["Self-hosted: check version and config", "A node upgraded past Agave v5.0 without Cloudbreak and Superbank will refuse the methods it moved."],
        ["Replace the call, not the retry", "Use an endpoint that serves the method, or a different method that answers the same question, such as signatures by address instead of a program-wide scan."]
      ]
    },
    tools: [
      ["Invalid params -32602", "The other protocol-level rejection: the method exists and the parameters do not fit it.", "/errors/json-rpc-invalid-params-32602.html"],
      ["403 forbidden", "When the endpoint knows the method and refuses you anyway, which is a key or a policy rather than a name.", "/errors/rpc-403-forbidden.html"],
      ["429 rate limit", "The other refusal that is not about the chain: too many calls rather than an unknown method.", "/errors/rpc-429-rate-limit.html"],
      ["JSON formatter", "Paste a request or response and read the error object and its data field as a tree, in the browser.", "/dev/"]
    ],
    faq: [
      ["Why does my Solana RPC say Method not found when the method exists in the docs?", "Because documentation describes the API, not your endpoint. A node serves a subset depending on its version, configuration and provider policy, and heavy scans or history methods are the ones most often absent. Probe with getHealth to prove the endpoint works, then check the provider's supported-method list for that exact name."],
      ["Does -32601 mean the account or transaction does not exist?", "No. It means the endpoint has nothing registered under that method name, so it never looked anything up. A missing account is a null result from a method that answered, and a transaction outside a node's history is either a null result or a different server code about history. Treating -32601 as empty data is how deposit detection breaks."],
      ["Why did getProgramAccounts stop answering for me?", "Two likely reasons. Many shared endpoints disable the scan entirely, and on the RPC 2.0 path the six account-scan methods have already been removed from Agave's development branch, where they now move to Cloudbreak behind a router. A hosted provider may need to index the program you query, which shows up as a different code when the index is missing."],
      ["Is -32601 returned with an HTTP error status?", "Not consistently. A node commonly returns HTTP 200 with a JSON-RPC error object, while a CDN or gateway in front of it may answer 404 or 410 for the same condition. Read the JSON body rather than the status line, and alert on the numeric code so a proxy change cannot hide the failure."]
    ],
    related: ["json-rpc-invalid-params-32602", "rpc-403-forbidden", "rpc-429-rate-limit"]
  },

  {
    slug: "json-rpc-invalid-params-32602",
    code: "-32602",
    short: "Invalid params",
    eyebrow: "Error 62 · JSON-RPC",
    title: "Invalid params: the call arrived, the values did not fit",
    desc: "Solana's -32602 Invalid params is rejected before the node reads state: a bad pubkey, a parameter in the wrong slot, an object where an array belongs, or processed commitment.",
    keywords: "invalid params solana, -32602 solana, solana rpc invalid params, invalid param invalid, base58 pubkey rpc error, processed commitment -32602, solana json rpc params array",
    h1: "-32602 Invalid params — nothing was looked up, so nothing about the chain was answered",
    lede: "Invalid params is the second of JSON-RPC's protocol errors, and it is the more informative one: the endpoint understood the method, started to read the parameters, and found something it could not use. A public key that is not 32 bytes of base58, an object where a positional array belongs, a configuration object in the wrong slot, or a commitment the endpoint will not serve at all. Because the rejection happens before any lookup, the answer describes your request and never the chain.",
    definition: "Invalid params (-32602) is the JSON-RPC error returned when a request is well-formed JSON but a parameter is missing, mistyped or out of range, so the endpoint rejects it before doing any work.",
    quick: {
      head: "The method exists and the parameter set does not — fix the request shape, not the account",
      lines: [
        "<b>What you see:</b> <code>{&quot;code&quot;:-32602,&quot;message&quot;:&quot;Invalid params&quot;}</code>, often with a message naming the parameter that failed.",
        "<b>What it means:</b> the endpoint validated the call and refused it before reading state. No account was consulted.",
        "<b>The four shapes:</b> a pubkey that is not 32 bytes of base58, params as an object instead of an array, a config object in the wrong position, or a commitment value the endpoint does not serve.",
        "<b>Why it surprises people in 2026:</b> RPC 2.0 reads reject <code>processed</code> by default, and clients that default to processed start getting -32602 instead of data."
      ]
    },
    sections: [
      {
        h2: "Where in the pipe the rejection happens",
        blocks: [
          { p: "Every JSON-RPC call passes three stages: parse the body, validate the method and its parameters, then execute. -32700 and -32600 fail the first, -32601 fails the method half of the second, and -32602 fails the parameter half of the second. Execution has not begun at any of these points." },
          { ul: [
            "<b>No account is read,</b> so a valid and an invalid address produce the same error if the address is malformed.",
            "<b>No fee exists,</b> because no transaction was submitted.",
            "<b>The response may carry the offending value</b> in its data field, which is the fastest way to see which parameter the endpoint disliked."
          ] }
        ]
      },
      {
        h2: "Four shapes of a bad parameter",
        blocks: [
          { table: {
            head: ["Parameter", "What the method expects", "What people send"],
            rows: [
              ["Public key", "Base58 for exactly 32 bytes", "A 43 or 44 character string with a typo, a base64 value, or an empty string"],
              ["params", "A positional array, even for one value", "An object, or the value on its own without the array"],
              ["Configuration", "An object in the second slot for most read methods", "The configuration in the third slot, or its fields flattened into the array"],
              ["Commitment", "One of processed, confirmed, finalized", "finalised, recent, a number, or processed on a method that refuses it"],
              ["Numbers", "JSON numbers within the method's range", "Strings that look like numbers, or a float where an integer is required"]
            ]
          } },
          { note: "A base58 string can be the right length and still decode to the wrong byte count, which is why client-side key parsing is the cheapest guard." }
        ]
      },
      {
        h2: "The one that is not your mistake: processed",
        blocks: [
          { p: "On the RPC 2.0 path, most reads served from Cloudbreak reject processed commitment by default with -32602, and only a short list of account reads accept it under a module that has to be enabled. Anchor's environment providers open a processed connection, so an app that worked for years can start failing this way when a provider migrates." },
          { ul: [
            "<b>Ask for confirmed,</b> which is what most indexers and wallets already treat as settled.",
            "<b>Create your own Connection</b> at confirmed and pass it to the provider rather than relying on the default.",
            "<b>Expect the same rule on account scans,</b> where processed is refused outright rather than downgraded."
          ] },
          { warn: "A provider can also be configured to silently serve confirmed when you ask for processed, so a passing test does not prove the endpoint accepted your commitment value." }
        ]
      },
      {
        h2: "Reading the error's own hint",
        blocks: [
          { p: "Solana's parameter errors usually name the value in the message, for instance saying that a string is not a valid public key or that a commitment could not be parsed. That message is more useful than the numeric code, so log the whole error object rather than its code." },
          { ol: [
            "Log the exact request body and the exact response body together, so the parameter can be matched to the value that was sent.",
            "Validate keys and signatures in the client before sending, using the library's own parser rather than a length check.",
            "Build params through a typed SDK where one exists; hand-built arrays are where slot mistakes happen.",
            "Print the request as JSON when a call fails in a test, because a wrapper library may have changed the shape without changing your code."
          ] }
        ]
      },
      {
        h2: "Why it can look like an outage",
        blocks: [
          { p: "When every call fails at once, the instinct is to blame the provider. -32602 is worth checking against your own last change first, because a library upgrade that reshapes params fails exactly this way and exactly this uniformly." },
          { ul: [
            "<b>A wrapper that adds a parameter</b> can break every call in an app without a line of application code changing.",
            "<b>A commitment string from configuration</b> can be a value a node no longer accepts, which turns a config edit into a global failure.",
            "<b>A proxy that rewrites the body</b> can convert an array into an object, and the error appears only behind that proxy."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether an address exists, whether an account has data, or whether a transaction is in a block: none of that was read. It also cannot distinguish a valid pubkey for the wrong cluster from an invalid one, because both are simply strings to the parameter validator." },
          { fine: "A syntactically perfect request that names a nonexistent account returns null from the method, never -32602 — that difference is how you tell the two apart." }
        ]
      }
    ],
    fix: {
      name: "Repair the request in four steps",
      intro: "The endpoint has already told you which stage failed; the work is matching the value to the parameter.",
      steps: [
        ["Log the full request and response", "Keep the exact body and the full error object, including its data field, so the rejected parameter can be identified."],
        ["Validate keys and signatures client-side", "Parse with a public key type that rejects wrong lengths, rather than checking string length or trusting a copy and paste."],
        ["Check the positional shape", "Params must be an array; the configuration object goes in the slot the method documents, and commitment belongs inside it."],
        ["Use a commitment the endpoint serves", "Ask for confirmed rather than processed on reads, and create your own connection instead of inheriting a provider default."],
        ["Pin the request in a test", "Assert the serialised params for your most important call, so a library upgrade cannot reshape them silently."]
      ]
    },
    tools: [
      ["Method not found -32601", "When the name rather than the parameters is the problem.", "/errors/json-rpc-method-not-found-32601.html"],
      ["Network request failed", "When the call does not reach the endpoint at all, which is earlier in the pipe than this error.", "/errors/network-request-failed.html"],
      ["403 forbidden", "When the endpoint understands the call and refuses it on policy grounds.", "/errors/rpc-403-forbidden.html"],
      ["JSON formatter", "Paste a request body and check that params is an array with the values in the slots you meant.", "/dev/"]
    ],
    faq: [
      ["What does -32602 Invalid params mean on a Solana RPC?", "It means the endpoint understood the method and rejected the parameters before reading any state. Common causes are a public key that is not 32 bytes of base58, params sent as an object instead of an array, a configuration object in the wrong position, or a commitment value the method does not accept."],
      ["Why did my reads start returning -32602 after nothing changed in my code?", "Because something else changed: a provider migrating to the RPC 2.0 stack rejects processed commitment for most reads, and a client that defaults to processed starts failing that way. An SDK upgrade can also reshape params. Ask for confirmed and build your own connection rather than inheriting the provider's default commitment."],
      ["Is -32602 the same as an invalid public key error?", "Often. A string that is not base58 for exactly 32 bytes cannot be parsed as an address, and the endpoint reports that as an invalid parameter. Note that a well-formed address for an account that does not exist is not an error at all: the method answers with null."],
      ["Can -32602 happen with valid JSON?", "Yes, and that is the point of the code. The body parsed as JSON and as a JSON-RPC request; what failed was the parameter set for that method. -32700 covers unparseable JSON and -32600 covers a valid document that is not a request object."]
    ],
    related: ["json-rpc-method-not-found-32601", "network-request-failed", "rpc-403-forbidden"]
  },

  {
    slug: "block-not-available-for-slot-32004",
    code: "-32004",
    short: "Block not available",
    eyebrow: "Error 63 · JSON-RPC",
    title: "Block not available for slot: asking for a block too early",
    desc: "Solana's -32004 means the slot you asked for is not a block this node can return: not yet confirmed, skipped, or gone from storage. What each neighbouring code means.",
    keywords: "block not available for slot, -32004 solana, solana getblock error, solana block not available, slot was skipped, block cleaned up, solana block history rpc",
    h1: "Block not available for slot — the slot number is real and the block behind it is not there",
    lede: "Solana assigns a slot roughly every 400 milliseconds, and a slot is not the same thing as a block: a leader can skip its slot, and no block is produced for it. Ask a node for a block by slot number and there are then three honest answers — it is too recent to be confirmed, it was never produced, or it is older than this node keeps. They arrive as four different codes, and telling them apart is the whole diagnosis.",
    definition: "Block not available for slot (-32004) is the Solana RPC error returned when a getBlock-family request names a slot the node has no block for, either because no block was produced or because the node cannot serve that slot.",
    quick: {
      head: "The slot exists in the ledger's numbering, the block for it is not available here — check which of the four codes you got",
      lines: [
        "<b>What you see:</b> <code>{&quot;code&quot;:-32004,&quot;message&quot;:&quot;Block not available for slot 123456789&quot;}</code>.",
        "<b>Most common cause:</b> the slot is too recent. A block is readable once the node has it confirmed, not the moment its slot begins.",
        "<b>Second most common:</b> the slot was skipped and no block ever existed for it, which is a normal part of Solana's slot numbering.",
        "<b>What to do:</b> wait and ask again at confirmed commitment, or find a nearby slot that does have a block."
      ]
    },
    sections: [
      {
        h2: "Slots and blocks are not the same series",
        blocks: [
          { p: "A slot is a scheduling opportunity handed to a leader. If that leader is late, offline or partitioned, the slot passes without a block, and the following slot's number simply continues. So a slot number proves nothing about whether a block exists at it, and a client that assumes one block per slot will hit this error on healthy clusters." },
          { ul: [
            "<b>Skips are normal.</b> A few percent of slots in a period can produce no block at all.",
            "<b>A block becomes readable before it is final.</b> Which is why commitment matters more than waiting for a fixed time.",
            "<b>Old blocks leave a node.</b> Validators keep a limited ledger window, and history beyond it is a different service's job."
          ] }
        ]
      },
      {
        h2: "Which of the four codes you actually got",
        blocks: [
          { p: "Solana distinguishes the cases on the server side, and each one has its own message. Reading the message is faster than guessing from the number." },
          { table: {
            head: ["Code", "Literal message", "What it tells you"],
            rows: [
              ["-32004", "Block not available for slot N", "No block is available at that slot on this node right now"],
              ["-32007", "Slot N was skipped, or missing due to ledger jump to recent snapshot", "The slot produced no block, so none will ever appear"],
              ["-32009", "Slot N was skipped, or missing in long-term storage", "The slot is outside what this node keeps in long-term storage"],
              ["-32014", "Block status not yet available for slot N", "The node is still deciding the block's status; retry shortly"],
              ["-32001", "Block N cleaned up, does not exist on node. First available block: M", "The block aged out, and the message names the oldest block the node still has"]
            ]
          } },
          { note: "-32001 is the most useful of the five because it names the floor: compare your slot with that number and you know whether waiting could ever help." }
        ]
      },
      {
        h2: "Asking at the right commitment",
        blocks: [
          { p: "A block read is a claim about a block's contents, and the node will not make that claim before it has the block. Requesting the newest slot you saw in a status response is the usual way to arrive one step too early." },
          { ol: [
            "Read the slot from a confirmed or finalized response rather than from a processed one.",
            "Ask for the block at confirmed commitment, which is the earliest point at which its contents are stable enough to serve.",
            "If the request still fails, wait a slot or two rather than retrying in a tight loop; the block is arriving, not missing.",
            "Treat -32014 as a retry signal and -32007 as a permanent answer."
          ] }
        ]
      },
      {
        h2: "Finding a slot that has a block",
        blocks: [
          { p: "The ledger offers ways to enumerate produced blocks instead of guessing slot numbers, which is how an indexer should walk history." },
          { ul: [
            "<b>Ask for a range.</b> The block-listing methods return the slots in a range that actually produced blocks.",
            "<b>Walk from a known block.</b> Start at a finalized slot and move outward, so every step lands on a block.",
            "<b>Use signatures as anchors.</b> A confirmed transaction tells you its slot, which is a block the node can serve, at least while it is inside its window."
          ] },
          { fine: "A backfill job that assumes consecutive blocks will spend most of its retries on slots that never produced one." }
        ]
      },
      {
        h2: "When the node is the wrong node",
        blocks: [
          { p: "A node's ledger window is a configuration choice. A provider that serves recent blocks well may have nothing from a month ago, and no amount of retrying changes that." },
          { ul: [
            "<b>Recent is cheap, history is not.</b> Most endpoints keep days, not years, and block reads outside the window fail rather than return empty.",
            "<b>Long-term storage is a separate service.</b> The -32009 message names it because the answer lives there rather than in the validator.",
            "<b>Check the node's version and flags</b> before assuming a bug, especially on a node you run yourself."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether your transaction was in that block, whether the block will appear later, or whether the slot was skipped by design or by failure. It says one thing: this node cannot hand you a block for that number." },
          { warn: "Do not turn a block read failure into a confirmation failure. A transaction can be confirmed in a block you cannot fetch, and a status query is the right tool for that question." }
        ]
      }
    ],
    fix: {
      name: "Get the block you meant in four steps",
      intro: "Decide first whether the slot can ever have a block, then whether this node can serve it.",
      steps: [
        ["Read the message, not just the code", "-32004, -32007, -32009, -32014 and -32001 each describe a different situation with their own literal text."],
        ["Ask at confirmed commitment", "The newest slot you have seen may not be readable yet; request the block once the network has it confirmed."],
        ["Confirm the slot produced a block", "List blocks in the range or step from a finalized slot, so you never ask for a slot that was skipped."],
        ["Compare with the node's oldest block", "The -32001 message names the first available block; older requests need a history service rather than a retry."],
        ["Separate block reads from transaction status", "Use getSignatureStatuses for transaction questions and block reads only for block contents."]
      ]
    },
    tools: [
      ["Blockhash not found", "The read-side error that comes from the same slot timing, one step further along.", "/errors/blockhash-not-found-expired.html"],
      ["Node is behind", "When the endpoint's head is stale, block and slot answers disagree in the same way.", "/errors/node-is-behind.html"],
      ["RPC 504 timeout", "When the block request is slow rather than unavailable.", "/errors/solana-rpc-504-gateway-timeout.html"],
      ["Transaction history not available", "The other history-side refusal, and how it differs from a missing block.", "/errors/transaction-history-not-available-32011.html"]
    ],
    faq: [
      ["What does Block not available for slot mean on Solana?", "It means the node has no block it can return for that slot. The slot may be too recent to be confirmed, may have been skipped so that no block exists, or may be older than the node's ledger window. The server codes -32004, -32007, -32009 and -32014 distinguish those cases and their messages say which one you hit."],
      ["Why does the slot exist if there is no block for it?", "Because slots and blocks are different series. A slot is a leader's scheduling opportunity, and when that leader does not produce a block the slot is skipped while numbering continues. Roughly a few percent of slots can be skipped in a period, so assuming one block per slot will fail on a healthy cluster."],
      ["Can waiting fix -32004?", "Sometimes. If the slot is recent, waiting one or two slots and asking again at confirmed commitment works, because the block is arriving. If the message says the slot was skipped, waiting will never help: no block exists for it and none will be created."],
      ["Does this error mean my transaction was not in that block?", "No. It means the node could not give you the block, so you have learned nothing about the transactions inside it. Ask getSignatureStatuses for the signature you care about; a confirmed status proves a block contains it even when you cannot fetch that block from this endpoint."]
    ],
    related: ["blockhash-not-found-expired", "node-is-behind", "solana-rpc-504-gateway-timeout"]
  },

  {
    slug: "unsupported-transaction-version-32015",
    code: "-32015",
    short: "Unsupported transaction version",
    eyebrow: "Error 64 · JSON-RPC",
    title: "Transaction version (0) is not supported by the requesting client",
    desc: "The -32015 error is a read-side complaint about maxSupportedTransactionVersion: the versioned transaction may have landed fine, and one parameter makes the data readable.",
    keywords: "transaction version 0 is not supported, -32015 solana, maxsupportedtransactionversion, solana versioned transaction rpc, gettransaction v0, unsupported transaction version, legacy transaction solana",
    h1: "Transaction version (0) is not supported — the data exists and your request cannot describe it",
    lede: "This message reads like a refusal to process a transaction, and it is nothing of the kind. It comes from the read side: you asked a node for a block or a transaction, the response would have contained a version 0 transaction, and your request did not say it could accept one. The node answers with the exact parameter it wants rather than guessing, which makes this one of the few RPC errors that can be fixed by copying a line out of the message itself.",
    definition: "UnsupportedTransactionVersion (-32015) is the Solana RPC error returned when a response would contain a versioned transaction and the request did not declare which transaction versions it can accept.",
    quick: {
      head: "A read error, not a send error — the transaction may already be confirmed, and one parameter makes it readable",
      lines: [
        "<b>What you see:</b> <code>Transaction version (0) is not supported by the requesting client. Please try the request again with the following configuration parameter: &quot;maxSupportedTransactionVersion&quot;: 0</code>.",
        "<b>What it means:</b> the call was a read, and the node cannot return versioned data to a client that has not said it can parse it.",
        "<b>The fix:</b> pass <code>maxSupportedTransactionVersion: 0</code> in the configuration of getBlock or getTransaction.",
        "<b>What it is not:</b> a wallet rejecting a versioned transaction, which happens before signing and carries the wallet's own error."
      ]
    },
    sections: [
      {
        h2: "Two transaction formats on one chain",
        blocks: [
          { p: "A legacy transaction names every account address in the message. A version 0 transaction can instead refer to addresses held in a lookup table, so the message carries the table and indices rather than the addresses. The two are both valid on chain, and both can be in any block, which is why a reader has to say which of them it understands." },
          { table: {
            head: ["Format", "How addresses are stored", "What a reader needs"],
            rows: [
              ["Legacy", "All account keys in the message", "Nothing beyond the signature or slot"],
              ["Version 0", "Keys plus optional lookup table references", "maxSupportedTransactionVersion set to 0 or higher"],
              ["Version 0 without a table", "All keys, in the versioned layout", "The same parameter, because the format is still versioned"]
            ]
          } }
        ]
      },
      {
        h2: "Why the node will not guess",
        blocks: [
          { p: "The parameter is a capability declaration. A client that does not understand versioned messages would misread lookup table references as account indices and print a transaction that never existed. Rather than return data a client might silently corrupt, the node refuses and names the parameter that fixes it." },
          { ul: [
            "<b>It is per request,</b> not per session, so one call without it fails while its neighbours succeed.",
            "<b>It is not about the transaction you sent.</b> Your own transaction's format is your client's business; this is about the data coming back.",
            "<b>It appears on block reads as well,</b> because one versioned transaction in a block makes the whole response versioned."
          ] }
        ]
      },
      {
        h2: "Which calls need it",
        blocks: [
          { p: "The parameter belongs to the methods that return a transaction or a block's transactions. Status methods return an enum and a slot, so they are unaffected." },
          { ul: [
            "<b>getTransaction</b> with a signature, where the configuration object carries the version limit.",
            "<b>getBlock</b> when transactions are included, since any one of them can be version 0.",
            "<b>getBlock with transaction details</b> set to none avoids the problem by returning signatures only.",
            "<b>Subscription streams</b> can carry versioned transactions too, so the parser behind them needs the same capability."
          ] },
          { note: "The message names the exact JSON you need, so the fastest fix is to read it and add the field rather than to search the docs." }
        ]
      },
      {
        h2: "The transaction probably succeeded",
        blocks: [
          { p: "This is the most expensive misreading of the error: a script that treats it as a failed send and rebuilds can execute the same swap twice. The transaction landed; only your attempt to read it failed." },
          { ol: [
            "Check the signature with getSignatureStatuses, which does not need the version parameter.",
            "A confirmed status with a null err means the transaction is done and successful.",
            "Only then decide whether you still need the full transaction body, and add the parameter to fetch it.",
            "Never resend on the strength of this error alone."
          ] },
          { warn: "A version mismatch on the read path and a confirmation problem look identical in a dashboard that counts errors rather than reading them." }
        ]
      },
      {
        h2: "Clients, versions and defaults",
        blocks: [
          { p: "Whether a request includes the parameter depends on the client library, not on the endpoint. Libraries that predate versioned transactions build the call without it, and a library upgrade can therefore change which error you see even when your code has not moved." },
          { ul: [
            "<b>Set it explicitly</b> in every call that returns transactions, rather than relying on a default a future version might change.",
            "<b>Set it to 0</b> rather than to a higher number unless a later format exists that you actually need.",
            "<b>Check parsers downstream</b> of the RPC: a client that accepts the response still has to read lookup tables correctly."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It says nothing about whether the transaction succeeded, who signed it or whether the lookup table it used is still live. It is a statement about the shape of the response your request can accept, and nothing else." },
          { fine: "One useful thing it does tell you: the transaction you are reading is a versioned one, which means a client that only understands legacy messages would have shown you the wrong accounts." }
        ]
      }
    ],
    fix: {
      name: "Read the transaction in four steps",
      intro: "Add the parameter the message names, and check the signature before concluding anything else.",
      steps: [
        ["Confirm the transaction's real outcome", "getSignatureStatuses needs no version parameter; a confirmed status with a null err settles success."],
        ["Add maxSupportedTransactionVersion", "Put it in the configuration object of getBlock or getTransaction, set to 0 unless you need a later format."],
        ["Check that your parser understands the format", "An accepted response still has to be decoded with lookup tables in mind, or the account list will be misread."],
        ["Stop treating it as a send failure", "Remove it from retry logic: no resend is warranted, and rebuilding can duplicate the transaction."],
        ["Set the parameter explicitly everywhere", "A default that changes with a library upgrade is how this error returns six months later."]
      ]
    },
    tools: [
      ["Address lookup table not found", "The send-side neighbour: a versioned transaction whose table reference does not resolve.", "/errors/address-lookup-table-not-found.html"],
      ["Transaction too large", "The size problem versioned transactions and lookup tables exist to solve.", "/errors/transaction-too-large.html"],
      ["Transaction history not available", "The other read-side refusal, where the node cannot serve the record at all.", "/errors/transaction-history-not-available-32011.html"],
      ["Glossary", "Versioned transaction, lookup table and legacy transaction defined.", "/glossary/"]
    ],
    faq: [
      ["What does Transaction version (0) is not supported mean?", "It means the node was about to return a version 0 transaction and your request did not declare that it can accept versioned data. The fix is to add maxSupportedTransactionVersion to the configuration of the read call, exactly as the message says. It is not a refusal to process the transaction."],
      ["Did my transaction fail because of this error?", "No. This is a read-path error, so it tells you nothing about the transaction's result. Query getSignatureStatuses for the signature: a confirmed status with a null err means the transaction succeeded, and only the fetch of its details was refused."],
      ["Which methods need maxSupportedTransactionVersion?", "The ones that return transactions: getTransaction, getBlock when transaction details are included, and any subscription stream that carries transactions. Status methods return an enum and a slot rather than a transaction, so they are not affected."],
      ["Is this the same as a wallet refusing a versioned transaction?", "No. A wallet that cannot handle versioned messages fails before signing, with its own error and no RPC involvement. This error comes from a node answering a read, which is why the two appear in completely different places in a stack trace."]
    ],
    related: ["address-lookup-table-not-found", "transaction-too-large", "transaction-history-not-available-32011"]
  },

  {
    slug: "transaction-history-not-available-32011",
    code: "-32011",
    short: "Transaction history not available",
    eyebrow: "Error 65 · JSON-RPC",
    title: "Transaction history is not available from this node",
    desc: "Solana's -32011 says the endpoint keeps no history for that request: which nodes run without it, how it differs from a null result, and where the record still lives.",
    keywords: "transaction history is not available, -32011 solana, solana rpc history, getsignaturesforaddress old transaction, gettransaction null solana, solana archive node, rpc without history",
    h1: "Transaction history is not available — the node was never asked to keep it",
    lede: "A Solana validator keeps a window of ledger history, and how wide that window is depends on how it was started and what its operator decided to store. Ask it about a transaction outside the window and it may answer null, or it may answer that history is not available from this node at all. The second answer is a configuration statement: nothing is wrong with the chain, nothing is wrong with your request, and the record you want lives somewhere this endpoint is not.",
    definition: "Transaction history is not available (-32011) is a Solana RPC error meaning this node cannot serve the requested historical record, typically because it runs without transaction history or has pruned what you asked for.",
    quick: {
      head: "The endpoint keeps no history for that request — change the source of the data, not the query",
      lines: [
        "<b>What you see:</b> <code>{&quot;code&quot;:-32011,&quot;message&quot;:&quot;Transaction history is not available from this node&quot;}</code>.",
        "<b>What it means:</b> the request was valid and this node is not configured, or no longer able, to serve that part of the ledger.",
        "<b>How it differs from null:</b> null means the node looked and had no such record; this error means the node does not serve records of that kind.",
        "<b>What to do:</b> ask a provider or your own index that keeps history, and store the signatures you create so you never need to ask twice."
      ]
    },
    sections: [
      {
        h2: "What a node keeps, and what it does not",
        blocks: [
          { p: "A validator's RPC service reads from the ledger it holds, and the ledger has a retention policy. Recent slots are in memory and on disk; older ones are dropped unless the operator writes them somewhere permanent. Running a node as a validator does not by itself make it an archive." },
          { ul: [
            "<b>History can be switched off</b> at startup, which is common on nodes that exist to serve current state rather than the past.",
            "<b>Retention is finite</b> even when history is on, so a query that worked last month can fail this month against the same endpoint.",
            "<b>Long-term storage is a separate service,</b> and a shared endpoint usually relies on one rather than on the validator's own disk."
          ] }
        ]
      },
      {
        h2: "Not found, not available, and gone",
        blocks: [
          { p: "Three different answers look similar in a log and mean three different things. Choosing the wrong one sends you looking in the wrong place." },
          { table: {
            head: ["Answer", "What it means", "What to do next"],
            rows: [
              ["null from getTransaction", "The node serves history and has no record under that signature", "Check the signature and the commitment; the transaction may not exist"],
              ["-32011", "This node does not serve history of that kind at all", "Use an endpoint or index that does"],
              ["-32001 or -32009", "The block or slot aged out of what this node keeps", "Compare with the node's oldest block and move to a history service"],
              ["An empty array", "The query ran and matched nothing in range", "A real answer: adjust the range or filters"]
            ]
          } },
          { note: "The empty array is the only one of the four that is data, which is why services that map every failure to empty produce silent accounting errors." }
        ]
      },
      {
        h2: "Which calls run into it",
        blocks: [
          { p: "The methods that read the past are the ones affected; methods that read the present are not." },
          { ul: [
            "<b>Transaction lookups</b> by signature, and any loop over many signatures.",
            "<b>Signature lists</b> for an address, which are the usual way an indexer pages through history.",
            "<b>Block reads for old slots,</b> which fail with their own neighbouring codes rather than this one.",
            "<b>Unaffected:</b> balance and account reads, simulation and send, and the health and slot methods."
          ] }
        ]
      },
      {
        h2: "The 2026 split puts history in its own service",
        blocks: [
          { p: "On the RPC 2.0 path that Agave v5.0 is preparing for, ledger history moves to Superbank, a service fed from a validator's stream and queried through a router behind the same endpoint URL. A hosted provider handles that for you; a node you run yourself does not, and the read simply is not registered once the validator upgrades." },
          { ul: [
            "<b>History methods move,</b> while send and simulate stay on the validator, so submission code keeps working unchanged.",
            "<b>Local tests are affected,</b> because the test validator is built from Agave and drops the moved methods.",
            "<b>The routing is invisible to your code</b> when a provider does it, which is why the same call can start working again after a provider migration without any change on your side."
          ] }
        ]
      },
      {
        h2: "Reaching the record another way",
        blocks: [
          { p: "The record itself is not lost; only this endpoint's access to it is. Four routes reach it." },
          { ol: [
            "Use an endpoint whose product includes history, and confirm the retention window before you build on it.",
            "Page with before and until cursors on the signature-list methods rather than asking for a range the node cannot bound.",
            "Run your own index fed from a validator stream or a warehouse, which is what production indexers do for exactly this reason.",
            "Store the signatures your own programs create, with the slot and the result, so your own audit never depends on someone else's retention policy."
          ] },
          { fine: "An explorer is a fine manual check and a poor dependency: it answers a person looking at one transaction, not a service reading thousands." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the transaction exists, whether it succeeded, or whether it will be available somewhere else tomorrow. It is a statement about this node's configuration and retention, not about the chain." },
          { warn: "Do not interpret it as absence of evidence in a dispute. A record you cannot fetch is not a record that never existed, and the distinction matters in any audit." }
        ]
      }
    ],
    fix: {
      name: "Get to the history in four steps",
      intro: "Decide whether you need the chain's past or just your own, then pick the source that keeps it.",
      steps: [
        ["Read which answer you got", "null, an empty array, -32011 and -32001 are four different facts; only one of them says the record is missing."],
        ["Check the endpoint's retention", "Providers publish what they keep; compare it with the age of the record you need before debugging the query."],
        ["Move the read to a source with history", "A history-serving endpoint, an archive provider, or your own index built from a stream."],
        ["Page instead of ranging", "Signature-list methods work with cursors, which keeps each request inside what the source can serve."],
        ["Keep your own record", "Store signatures, slots and results as you create them, so the question stops depending on anyone's retention."]
      ]
    },
    tools: [
      ["Block not available for slot", "The block-side refusal, with the codes that say whether the gap is timing or retention.", "/errors/block-not-available-for-slot-32004.html"],
      ["Transaction not confirmed", "When the record you are looking for may not exist yet rather than having aged out.", "/errors/transaction-not-confirmed.html"],
      ["RPC 504 timeout", "When a history query is slow rather than unavailable.", "/errors/solana-rpc-504-gateway-timeout.html"],
      ["Guides", "Longer guides on reading chain data and building an index.", "/guides/"]
    ],
    faq: [
      ["What does Transaction history is not available from this node mean?", "It means the endpoint cannot serve the historical record you asked for, usually because it runs without transaction history or has a retention window shorter than the age of your query. The request is valid. The node is simply not a source for that part of the ledger."],
      ["How is -32011 different from getTransaction returning null?", "null means the node serves history and has no record under that signature, so the transaction may not exist or may be under a different signature. -32011 means the node does not serve history of that kind at all, so the null-versus-exists question was never asked."],
      ["Why did a query that worked last month stop working?", "Because retention is finite and configuration changes. A node prunes older ledger data, providers move methods between services, and a validator upgraded onto the RPC 2.0 path stops serving history from the validator itself. Check the source's window before you check your query."],
      ["Can I get the record from somewhere else?", "Yes. Ask an endpoint whose product includes history, page through the signature lists with cursors, run your own index fed from a validator stream, or rely on signatures you stored yourself. For a single manual check an explorer is enough, but not as a dependency for a service."]
    ],
    related: ["block-not-available-for-slot-32004", "transaction-not-confirmed", "solana-rpc-504-gateway-timeout"]
  }
];

module.exports = { ERRORS6 };
