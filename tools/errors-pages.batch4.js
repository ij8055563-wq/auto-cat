/* =====================================================================
   Batch 4 of the /errors/ cluster: the last twenty messages, the ones
   that finish the dictionary at fifty.

     Runtime and CPI:      invalid-instruction-data, missing-required-signature,
                           not-enough-account-keys, unbalanced-instruction,
                           account-borrow-failed, invalid-seeds,
                           call-depth-exceeded, privilege-escalation-error
     Token-2022:           token-2022-non-transferable,
                           token-2022-transfer-fee-withheld,
                           token-2022-transfer-hook-failed, token-mint-mismatch
     Trading venues:       pumpfun-transaction-failed, jupiter-no-route-found
     RPC and network:      network-request-failed, node-is-behind,
                           rpc-403-forbidden, transaction-expired-nonce
     Wallet and Anchor:    wallet-not-ready-error, anchor-error-account-space-2019

   Same shape as the first thirty (see tools/errors-pages.data.js for the
   field list) and the same rules: free public data only, no wallet, no
   promise of profit, no holder count, and every page says what its
   explanation cannot prove.

   The builder, the hub, the sitemap, the guides card and the tests read
   the merged list from tools/errors-pages.data.js, so this file can be
   read or replaced on its own.
   ===================================================================== */
"use strict";

const ERRORS4 = [

  /* ======================= 31 · runtime: data ======================= */
  {
    slug: "invalid-instruction-data",
    code: "IID",
    short: "InvalidInstructionData",
    title: "Invalid instruction data on Solana: the program rejected your bytes",
    desc: "Why a Solana transaction fails with invalid instruction data — a stale IDL, a Token-2022 call sent to the old token program, a truncated payload — and how to read it.",
    keywords: "invalid instruction data solana, InstructionError InvalidInstructionData, error processing instruction 0 invalid instruction data, anchor InstructionDidNotDeserialize, solana instruction data error, spl token invalid instruction",
    eyebrow: "Error 31 · Runtime",
    h1: "InvalidInstructionData — the program could not read the instruction",
    lede: "Every program starts by deserialising the bytes it was handed, and this error is that step failing. Nothing was validated, nothing was written: the program looked at the payload, could not map it onto the instruction it knows, and returned before it touched an account. That is why the message names no amount, no authority and no price — there is nothing to name yet. The fix is almost always on the client side, in the bytes it built, so this page starts with the two facts you need to read first: which instruction index failed, and which program id judged it.",
    definition: "InvalidInstructionData is a runtime InstructionError raised when a program cannot deserialise the bytes in an instruction: the accounts and the program are fine, but the data does not match any instruction that program accepts, so execution stops before the program body runs.",
    quick: {
      head: "The payload did not parse — read the instruction index and the program id before changing anything",
      lines: [
        "<b>What you see:</b> <code>Transaction simulation failed: Error processing Instruction 0: invalid instruction data</code>, sometimes with no other detail. In an explorer the failed instruction is expanded and its data is shown as base58 or hex.",
        "<b>The program is named in the log,</b> not in the toast. A Solana wallet prints only the sentence; the program id that returned it is one line above in the simulation logs.",
        "<b>Nothing was spent.</b> The failure happened before the program body, so no state changed and no token moved; only the simulation was refused, or a landed transaction's fee.",
        "<b>Anchor says it differently:</b> a program built with Anchor reports error 102, <code>InstructionDidNotDeserialize</code>, which is the same condition wearing the framework's name."
      ]
    },
    sections: [
      {
        h2: "What the runtime means by invalid instruction data",
        blocks: [
          { p: "A Solana instruction has three parts: the program id to call, the accounts it may touch, and an opaque byte array usually called the data. The runtime does not know or care what that array means. Only the program does, and the first thing a program does with it is decode it — a one-byte tag in the System and SPL Token programs, an eight-byte discriminator in Anchor, a Borsh struct in a custom program." },
          { p: "This error is that decode failing. The runtime has already resolved every account, checked ownership and moved compute to the program; the program then returns <code>InstructionError::InvalidInstructionData</code> and the whole transaction is rolled back. Compare it with the neighbouring errors: <code>InvalidAccountData</code> is about an account's contents, <code>NotEnoughAccountKeys</code> is about a missing account, and this one is about the bytes in the instruction itself." },
          { ul: [
            "<b>No tag.</b> A call with empty or one-byte data reaches a program that expects a discriminator plus arguments.",
            "<b>Wrong length.</b> A struct decoded with Borsh fails when the buffer is shorter or longer than the fields it declares.",
            "<b>Wrong shape.</b> The bytes parse, but the values are out of range — a decimals value above 255, an amount that overflows, an enum variant the program does not have."
          ] },
          { fine: "The message is generic on purpose: a program does not reveal its internal layout in an error string, because the layout is the interface it chose to document." }
        ]
      },
      {
        h2: "The causes that account for almost all of them",
        blocks: [
          { p: "Five situations produce this error often enough to check first. Each leaves a different fingerprint, which is why the table is ordered by how quickly you can rule it out." },
          { table: {
            head: ["Cause", "What the log shows", "Fix"],
            rows: [
              ["Stale client after a program upgrade", "The program id matches the dApp, no account error, and it worked yesterday.", "Rebuild against the current IDL or SDK; a discriminator or argument list that changed makes every old client fail."],
              ["Token-2022 instruction sent to the old token program", "Program log names the SPL Token program, and the mint is a Token-2022 mint.", "Call the Token-2022 program id for that mint, or use a library that reads the mint's owner first."],
              ["Bytes for one instruction sent to another", "The program id in the log is not the program the dApp's UI named.", "Check the route: a router that hands a swap payload to the wrong AMM fails exactly here."],
              ["Truncated or hand-assembled payload", "Data in the explorer is visibly shorter than the IDL's fields.", "Build the instruction through the SDK rather than concatenating buffers."],
              ["An argument the program rejects by variant", "Parses cleanly, fails on the value — often a bps or decimals field.", "Clamp the value to the declared range and read the program's own error for it."]
            ]
          } },
          { note: "A program that fails on an argument value will usually have a dedicated custom error for it (a number such as 6003 in Anchor). Seeing this generic message instead means the failure was before that check — in the decode, not in the logic." }
        ]
      },
      {
        h2: "Read the instruction index before the message",
        blocks: [
          { p: "The index in <code>Error processing Instruction 2</code> is a zero-based position in the transaction's instruction list. A transaction with three instructions that fails at index 2 succeeded at 0 and 1 in simulation, which is a strong hint about which part of your code built the bad bytes." },
          { ol: [
            "Copy the signature and open it in an explorer. Failed simulated transactions have no signature; in that case copy the log block from the wallet or from your own <code>simulateTransaction</code> call.",
            "Find the line that names the program id the runtime was executing when the error came back. It sits directly above the error line in the log stream.",
            "Expand that instruction and compare its data with the current IDL: discriminator first, then each argument in order, then any trailing accounts.",
            "If the data matches the IDL, the IDL is not the deployed one. Compare the program's deployed hash or upgrade time against the version your client was built from."
          ] },
          { p: "For an Anchor program the equivalent error is code 102, and it carries the program's own message: <code>AnchorError ... Error Code: InstructionDidNotDeserialize</code>. Seeing that means the eight-byte discriminator did not match any instruction in the program's dispatch table — usually a client built before the instruction was renamed." }
        ]
      },
      {
        h2: "Rebuilding the call without guessing",
        blocks: [
          { p: "The bytes are deterministic, so this error can be reproduced offline. Building the same instruction twice and comparing the buffers is faster than reading logs for an hour." },
          { ol: [
            "Regenerate the instruction from the current SDK or IDL and log its data as hex next to the failing payload; the first differing byte tells you which field is wrong.",
            "Simulate the rebuilt transaction with <code>simulateTransaction</code> before sending, so the answer costs nothing and arrives with logs.",
            "Check the program's owner and upgrade authority: a program that was upgraded after your client was published is the most common stale-client story on Solana.",
            "If the mint is Token-2022, confirm the program id used for the transfer — the two token programs accept different extension-bearing instructions."
          ] },
          { fine: "A failed simulation is free. Iterating on <code>simulateTransaction</code> until the logs are clean is cheaper than sending and reading the explorer, and it leaves no half-made state behind." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the token you were touching. A program can accept perfectly-formed data and still be a bad trade, and the inverse is true here: a good trade fails with this error because the client is one version out of date." },
          { warn: "Do not paste a private key into a page that offers to \"re-encode\" a failing transaction. No legitimate repair needs it, and the payload is not the secret — the account that signs it is." }
        ]
      }
    ],
    fix: {
      name: "Clear InvalidInstructionData in four steps",
      intro: "Find the instruction index and program id, compare the payload with the current interface, then rebuild instead of patching bytes.",
      steps: [
        ["Read the index and the program id", "The error line names an instruction position and the log line above it names the program that judged the data. Note both before changing code, because they decide which interface to compare against."],
        ["Compare the payload with the current IDL", "Dump the failing instruction's data as hex and rebuild the same call from the deployed program's IDL or the latest SDK. The first differing byte is the field that changed."],
        ["Check for a program upgrade", "If the payload matches your client but the program disagrees, the program moved and the client did not. Compare the upgrade time with your build date and regenerate."],
        ["Simulate before sending", "Rebuild the transaction, run simulateTransaction, and read its logs. Iterate until the simulation returns clean, then send once."]
      ]
    },
    tools: [
      ["Glossary", "Instruction, discriminator and account meta defined, so the payload you are comparing has names for its parts.", "/glossary/"],
      ["RugCheck panel", "Authorities and mint state in one read, useful when the failing call is the first transfer of a token you just bought.", "/#scanPanel"],
      ["Live token scans", "Written reads of mints, including Token-2022 ones, so a program-id mismatch can be checked against the mint's actual owner.", "/scan/"],
      ["Guides", "The longer method for reading a transaction's instructions and logs without a wallet.", "/guides/"]
    ],
    faq: [
      ["What does invalid instruction data mean on Solana?", "It means the program could not deserialise the bytes it was given, so it returned before executing anything. The accounts were resolved and the program was called; the payload did not match an instruction it knows. It is a client-side build problem in almost every case, not a chain problem."],
      ["Is anything charged when this error appears in a wallet?", "If the transaction never left the wallet, nothing: the failure came from a simulation the wallet ran. If a transaction with the same error landed on chain, the fee was charged and every state change was rolled back, so the balance moved by the network fee only."],
      ["Why does the error name no amount or account?", "Because the program had not decoded the argument that would name one. A generic deserialisation failure cannot describe the data it failed to understand, which is why the instruction index and the program id in the log carry all the diagnostic value."],
      ["Can a correct client still hit this error?", "Yes, in one case: a program upgrade between the moment your transaction was built and the moment it landed. The bytes were valid for the old program and are not for the new one, which is why rebuilding from the current IDL is the fix rather than retrying the same payload."]
    ],
    related: ["invalid-account-data", "incorrect-program-id", "not-enough-account-keys"]
  },

  /* ======================= 32 · runtime: signatures ======================= */
  {
    slug: "missing-required-signature",
    code: "MRS",
    short: "MissingRequiredSignature",
    title: "MissingRequiredSignature: a signer the transaction never carried",
    desc: "Why Solana returns missing required signature for an instruction — unsigned new accounts, half-signed multisigs, PDAs without invoke_signed — and the four-step fix.",
    keywords: "missing required signature solana, InstructionError MissingRequiredSignature, missing required signature for instruction, solana partial sign transaction, multisig missing signature, pda signer invoke_signed",
    eyebrow: "Error 32 · Signatures",
    h1: "MissingRequiredSignature — the account had to sign and did not",
    lede: "This is the runtime's own check, and it is precise: one of the accounts an instruction marked as a signer has no matching signature in the transaction. It is not a bad signature and not a changed message — those are different errors — it is a signature that was never asked for. In development it is nearly always a missing <code>isSigner</code>, a second signer that was never added to the transaction, or a program-derived address used as a signer without <code>invoke_signed</code>. In a wallet it is usually a multisig where one key was not connected.",
    definition: "MissingRequiredSignature is a runtime InstructionError raised when an instruction's account list marks an account as a signer but the transaction carries no signature from that account, so the instruction cannot be executed.",
    quick: {
      head: "One account was marked signer and never signed — find it, then decide who should have signed",
      lines: [
        "<b>What you see:</b> <code>Transaction simulation failed: Error processing Instruction 0: missing required signature for instruction</code>. The instruction index is in the message; the account is not.",
        "<b>Not the same as a forged signature:</b> <code>Signature verification failed</code> means a signature exists and does not match the message. This error means the message asked for a signer and got none.",
        "<b>Not the same as Anchor 2002:</b> <code>ConstraintSigner</code> is a program-level check on an account you passed; this error is the runtime refusing to run the instruction at all.",
        "<b>Count the signers:</b> the message header says how many signatures it requires, and the transaction carries exactly that many. Comparing the header with the signer list names the missing key."
      ]
    },
    sections: [
      {
        h2: "How the runtime decides an account must sign",
        blocks: [
          { p: "Every instruction lists its accounts with two flags: writable and signer. The runtime collects the union of all signer flags across the transaction, compares it with the signatures attached, and refuses the transaction if any required signature is absent. The check is per account rather than per instruction, so a key that signs once satisfies every instruction that marks it." },
          { p: "That design is why the error can appear in a transaction whose first instruction succeeded in simulation: the runtime validates the whole message before executing anything, so a missing signature is caught before instruction 0 runs — which is also why you never pay for this one when it is caught at signing time." },
          { ul: [
            "<b>The fee payer</b> always signs: it is the first signature and the only one the network charges.",
            "<b>New accounts</b> created in a transaction must sign for themselves, unless the program uses a PDA as the new address.",
            "<b>Authority accounts</b> — a token's mint authority, a nonce account's authority, an owner moving tokens — must sign where the program checks <code>is_signer</code>.",
            "<b>PDAs never sign.</b> A program signs for its own derived address with <code>invoke_signed</code>; a client cannot produce that signature."
          ] }
        ]
      },
      {
        h2: "The four situations behind it",
        blocks: [
          { table: {
            head: ["Situation", "Where it happens", "Fix"],
            rows: [
              ["A new account is created but not signed", "Client creating a token account or a program account for someone", "Add the new keypair to the transaction's signers, or create the account with a PDA."],
              ["A multisig needs M of N and N was not reached", "Squads, SPL Token multisigs, program upgrade authorities", "Collect the remaining signature before sending; a partially signed transaction is not a transaction yet."],
              ["A PDA is used as a signer from the client", "Program tests and CPI-heavy dApps", "Use the program's own instruction, which signs with invoke_signed; the client can only pass the PDA as a non-signer account."],
              ["The IDL marks an account signer the client passes without signing", "Anchor clients built by hand", "Pass the keypair to the method or mark it correctly in the instruction's account meta."]
            ]
          } },
          { p: "In an Anchor client the mistake is usually visible in the method call: <code>.accounts({ owner })</code> where the IDL declares <code>owner</code> as a signer, but no signer was attached to the provider. The error comes from the runtime rather than Anchor, because Anchor's own constraint check never runs — the instruction was never executed." }
        ]
      },
      {
        h2: "Finding which account is missing without a debugger",
        blocks: [
          { p: "The message does not name the account, but the transaction message does, and the arithmetic is simple." },
          { ol: [
            "Deserialise the message and read the header: <code>numRequiredSignatures</code> is the count the runtime will enforce.",
            "List the account keys at positions 0 to that count minus one. Those are the required signers, in order, with the fee payer first.",
            "Compare that list against the signatures you actually gathered. The gap is the missing key, and it is usually the one whose keypair you left behind.",
            "Ask why the flag is set: if the account is a PDA, the client should not be signing at all; if it is a new account, it must sign unless the program creates it with seeds."
          ] },
          { note: "A transaction can be signed by more keys than it requires in some flows — that is legal and simply adds signatures. What is never legal is fewer." }
        ]
      },
      {
        h2: "Partially signed transactions and offline signers",
        blocks: [
          { p: "Solana supports signing in stages: <code>partialSign</code> adds one signature to an existing message, and the transaction can travel between machines until the signature count is met. This is how multisig web apps and hardware-wallet flows work, and it is also where this error most often appears in production." },
          { ul: [
            "<b>The message must not be rebuilt between rounds.</b> Any change to the blockhash, the instructions or the account order invalidates the signatures already collected.",
            "<b>Serialise with <code>requireAllSignatures: false</code></b> after a partial sign, or the serialiser will refuse the half-signed transaction before it reaches the next signer.",
            "<b>Watch the blockhash window.</b> A signature round that takes longer than about a minute produces a stale message, and the next signature applies to a transaction that can no longer land.",
            "<b>PDAs inside a multisig-controlled program</b> still do not sign: the program signs for them when it runs, on the final, fully-signed send."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It is a structural error: it proves only that the instruction's account flags did not match the signatures. It says nothing about whether the program would have accepted the call, whether the amounts are right or whether the token is worth buying." },
          { warn: "An unexpected request to add a signer is worth reading before you approve it. Drainer sites ask for a signature on a separate, innocuous-looking transaction to make the next one succeed; a wallet that reports a missing signature has stopped a chain of approvals that was not fully shown to you." }
        ]
      }
    ],
    fix: {
      name: "Clear MissingRequiredSignature in four steps",
      intro: "Read the required signer list from the message header, add the key that is absent, and keep the message stable while it is signed.",
      steps: [
        ["Read the signer count", "Deserialise the message and take numRequiredSignatures; the account keys before that index are the keys the runtime demands a signature from, fee payer first."],
        ["Name the missing key", "Compare that list with the signatures collected. The account present in the header and absent from the signatures is the one to add, and its keypair is what the client is missing."],
        ["Decide who signs a PDA", "If the missing signer is a program-derived address, no client can sign it: the program must sign with invoke_signed when it creates or transfers for that address."],
        ["Keep the message intact between signers", "Partial-sign with requireAllSignatures false, do not rebuild the message between rounds, and finish before the blockhash expires or start again from a fresh one."]
      ]
    },
    tools: [
      ["Glossary", "Signer, account meta and program-derived address defined, with the difference between a signature and a seed-derived approval.", "/glossary/"],
      ["Pre-trade 8-point gate", "What to check on a token before you sign an approval a site hands you, so the signer you are about to add is one you understand.", "/#scanPanel"],
      ["Wallet X-ray", "Which accounts a wallet has signed for and when, useful when a multisig round has gone missing a signature.", "/#scanPanel"],
      ["Guides", "The longer walk through transaction messages, headers and the signing flow.", "/guides/"]
    ],
    faq: [
      ["Why do I get missing required signature on Solana?", "Because an instruction marked an account as a signer and the transaction carries no signature from that account. The runtime validates the whole message before executing, so it stops immediately. The message header lists the required signers; comparing it with the signatures you collected names the missing key."],
      ["How is this different from Signature verification failed?", "Signature verification failed means a signature exists for every required key but one does not match the message — usually because the message was altered or encoded differently after signing. Missing required signature means there was nothing to verify: the key never signed at all."],
      ["Can a program account sign a transaction?", "Not with a keypair. A program-derived address has no private key; the program signs on its behalf with invoke_signed inside its own execution. A client that tries to make a PDA a transaction signer will always hit this error, which is why atomic creation of PDA-owned accounts is done by the program."],
      ["Does a failed signature cost anything?", "Not when the failure is caught before sending: no transaction reached a leader, so nothing was charged. A transaction that landed but was rejected by this check is not possible, because the check happens before execution — the cost case is a stale blockhash after the signing round, not the missing signature itself."]
    ],
    related: ["signature-verification-failed", "anchor-constraint-signer-2002", "wallet-sign-transaction-error"]
  },

  /* ======================= 33 · runtime: accounts ======================= */
  {
    slug: "not-enough-account-keys",
    code: "NEAK",
    short: "NotEnoughAccountKeys",
    title: "NotEnoughAccountKeys: the instruction asked for an account you did not send",
    desc: "What NotEnoughAccountKeys means on Solana, why a CPI or an Anchor client hits it, and how to compare an instruction's account list with the program's IDL.",
    keywords: "not enough account keys solana, InstructionError NotEnoughAccountKeys, error processing instruction 0 not enough account keys, anchor missing account, cpi not enough account keys, solana account list error",
    eyebrow: "Error 33 · Accounts",
    h1: "NotEnoughAccountKeys — the instruction read past the accounts it was given",
    lede: "A program declares how many accounts each instruction takes. When it asks the runtime for account number four and the instruction only carried three, the runtime returns this error before the program body runs. Nothing is wrong with the accounts you did send; one is missing. The list is positional, so the practical work is comparing the program's declared order with the order your client built, and the usual culprits are an Anchor method that omitted an optional account, a client built from an older IDL, and a CPI that forwarded fewer accounts than the callee declares.",
    definition: "NotEnoughAccountKeys is a runtime InstructionError raised when a program requests an account index that the instruction does not provide, meaning the account list passed to it is shorter than the program's instruction requires.",
    quick: {
      head: "The account list is short — count it against the program's declared order",
      lines: [
        "<b>What you see:</b> <code>Error processing Instruction 1: not enough account keys given to the instruction</code>. It is a runtime error, so the program's own code never ran.",
        "<b>Order, not identity:</b> the program reads accounts by position. A list of the right accounts in the wrong order can look correct and still fail on the first missing index.",
        "<b>Common in CPIs:</b> when program A calls program B, A must forward every account B declares — a wrapper that forwards three of four fails here, not in B's code.",
        "<b>Anchor's face of it:</b> an Anchor method called with <code>.accountsPartial({})</code> and one required account omitted usually surfaces as this runtime error rather than a constraint error."
      ]
    },
    sections: [
      {
        h2: "Why an account list can be short",
        blocks: [
          { p: "An instruction's accounts are a flat, ordered list of keys with flags. Programs index into it: the SPL Token transfer reads the source at index 0, the destination at 1 and the authority at 2. If the list holds two entries, the program's third read is out of range and the runtime returns this error instead of letting the program panic." },
          { p: "That indirection is deliberate. The runtime resolves keys to accounts once per transaction, and the list lets a program accept different account shapes without changing its interface. The cost is that a missing optional-looking account is indistinguishable from a missing required one: the runtime only knows the list is too short." },
          { ul: [
            "<b>Every instruction has a minimum,</b> and some have a maximum. The program's documentation or IDL states the order; the client is responsible for matching it.",
            "<b>Address lookup tables</b> compress keys, and an instruction cannot reference a key its transaction did not include — a lookup table that misses a key produces a short list at execution time.",
            "<b>CPIs inherit the caller's accounts.</b> A program cannot forward an account it was not given, so the outermost transaction must carry every account the deepest call needs."
          ] }
        ]
      },
      {
        h2: "The three places it appears",
        blocks: [
          { table: {
            head: ["Where", "What it looks like", "What to check"],
            rows: [
              ["An Anchor client", "The method throws before any custom error, with the runtime message.", "The IDL's accounts block for that instruction: every entry, in order, including the ones the program marks optional."],
              ["A hand-built transaction", "Works in the program's own tests, fails from a script.", "The order and count in the client against the program's declared list; a test that used a helper to build accounts hides this."],
              ["A CPI inside a program", "A program that works alone fails when called by another program.", "The wrapper's account struct: it must declare and forward every account the callee's instruction expects."]
            ]
          } },
          { note: "Anchor's <code>3012 AccountNotInitialized</code> and this error are often confused. 3012 means the account exists in the list but is empty; this one means the position was never there." }
        ]
      },
      {
        h2: "Counting accounts against the program's contract",
        blocks: [
          { p: "There is no shortcut that beats counting, but there is a cheap way to make the count meaningful: ask what each position is for." },
          { ol: [
            "Open the IDL or the program's source and write down the account names in declaration order for the failing instruction.",
            "Write down the keys your client passed, in the same order, and align the two columns. The first position with no client key is the one the runtime complained about.",
            "If the count matches but execution still fails, the order is wrong — a swapped pair produces a different error later, usually an owner or constraint failure, because the program reads the wrong account.",
            "For a CPI, repeat the exercise inside the wrapper: the wrapper's own account struct must contain the union of everything the callee needs."
          ] },
          { fine: "A transaction that fails here cost nothing but the simulation; it is one of the few errors where a fast retry with the corrected list is entirely free." }
        ]
      },
      {
        h2: "When the account exists but is not in the list",
        blocks: [
          { p: "The list is built from the transaction's account keys, and those keys can come from an address lookup table. A key that is in the table's account but not loaded into the message is simply absent, and the failure is reported as a short list rather than as a lookup problem." },
          { ul: [
            "<b>Lookup tables are resolved at send time,</b> so a table that was extended after the transaction was built does not help it. Rebuild the message to pick up new entries.",
            "<b>Writable accounts cannot be loaded from a table</b> in some client versions. If the missing key also has to be writable, it must be a static key in the message.",
            "<b>Wallet-built transactions</b> can drop an account a dApp intended if the dApp passed it as a separate instruction's account and the wallet reconstructed the message; verify the built message, not the dApp's intent."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It proves only that a position was missing. It does not tell you whether the accounts you did pass were the right ones, whether the amounts were sensible, or whether the program would have accepted the call with a complete list." },
          { warn: "If a site asks you to add an account you do not recognise to fix a failing transaction, read what the account is first. An extra account that turns out to be an authority is a common way to hand over control while appearing to repair an error." }
        ]
      }
    ],
    fix: {
      name: "Clear NotEnoughAccountKeys in four steps",
      intro: "Compare the program's declared account order with the list you built, then fix the earliest position that is missing.",
      steps: [
        ["Read the failing instruction index", "The message names the position in the transaction. Everything before it executed in simulation, so the bug is in that instruction's account list and not in the earlier ones."],
        ["List the program's declared accounts", "Take the order from the IDL or source for that instruction, including entries marked optional; optional in the IDL still means a slot in the list when the program reads by index."],
        ["Align your keys against that order", "Write both lists side by side and find the first gap. Fix the gap rather than appending keys at the end, because the remaining positions shift."],
        ["Rebuild and simulate", "Rebuild the transaction with the complete list, run simulateTransaction, and confirm the failure moved or disappeared before sending anything."]
      ]
    },
    tools: [
      ["Glossary", "Instruction, account meta and address lookup table, the three pieces this error is about.", "/glossary/"],
      ["Pre-trade 8-point gate", "The account-level checks worth running on a token before you spend a transaction on it.", "/#scanPanel"],
      ["Live token scans", "Mints with their owner programs stated, so a token-account mismatch is visible before it becomes an account-count problem.", "/scan/"],
      ["Guides", "The longer method for reading what an instruction actually asks for.", "/guides/"]
    ],
    faq: [
      ["What does not enough account keys mean on Solana?", "It means the program requested an account at a position the instruction did not provide. Programs read accounts by index, so a list that is one entry short fails at the read. Nothing is wrong with the accounts present; the runtime simply refuses before the program body runs."],
      ["Why does my Anchor call fail with this instead of an Anchor error?", "Because the runtime rejects the instruction before Anchor's handler runs, so the framework's own constraint checks never execute. An omitted required account in the accounts struct is the usual cause, and the compiler cannot catch it when the client passes accounts dynamically."],
      ["Is anything charged when the account list is too short?", "No. The runtime fails the instruction before execution and no state changes, so a simulated attempt is free and a landed transaction of this shape does not exist — the check happens on the message, not after a partial execution."],
      ["Can an address lookup table cause it?", "Yes, indirectly. Keys are loaded from the table into the message at send time, and a key the table cannot supply is absent from the account list. The reported error is a short list, which is why the lookup table's contents are worth checking alongside the client's account order."]
    ],
    related: ["account-not-initialized", "address-lookup-table-not-found", "invalid-instruction-data"]
  },
  /* ======================= 34 · runtime: lamports ======================= */
  {
    slug: "unbalanced-instruction",
    code: "UNB",
    short: "UnbalancedInstruction",
    title: "UnbalancedInstruction: lamports that appeared or vanished in one call",
    desc: "Why Solana returns unbalanced instruction when a program moves lamports without a matching debit and credit — direct lamport edits, closed accounts, fee skims.",
    keywords: "unbalanced instruction solana, InstructionError UnbalancedInstruction, sum of account balances do not match, solana lamport balance error, program moved lamports, solana account balance mismatch",
    eyebrow: "Error 34 · Lamports",
    h1: "UnbalancedInstruction — the sum did not survive the instruction",
    lede: "The runtime takes the total of every writable account's lamports before an instruction and again after it. Nothing in a transaction may create or destroy lamports, so the two totals must be identical. This error means they were not: a program dropped lamports into one account without taking them from another, or took them without a destination. It is a program bug rather than a user mistake, and it is a useful one — the runtime catches the accounting error before the state is committed, so the only thing that fails is the transaction itself.",
    definition: "UnbalancedInstruction is a runtime InstructionError raised when the total lamports across a transaction's accounts differ before and after an instruction, meaning a program credited or debited an account without a matching entry on the other side.",
    quick: {
      head: "Lamports were credited without a matching debit, or the reverse — the program's accounting is wrong",
      lines: [
        "<b>What you see:</b> <code>Error processing Instruction 0: unbalanced instruction</code>, or in a log the sentence <code>The sum of account balances before and after instruction do not match</code>.",
        "<b>It is the runtime's audit,</b> and it runs per instruction. A program that plays with lamports outside the System program's transfer is caught here rather than being allowed to mint value.",
        "<b>Both directions fail:</b> a credit with no debit and a debit with no credit produce the same message, so the sign of the difference is not in the error.",
        "<b>Nothing persists.</b> The instruction is rolled back; a landed transaction of this kind only costs the fee that carried it."
      ]
    },
    sections: [
      {
        h2: "Why the runtime checks a sum at all",
        blocks: [
          { p: "Lamports are the unit of SOL, and Solana has no inflation at the instruction level: a transaction cannot make new ones. The runtime enforces that invariant cheaply by summing every writable account's balance before an instruction executes and comparing it with the sum after. Any difference means the program moved value from nowhere or into nowhere." },
          { p: "This is not a substitute for access control, which is a separate check. A program that moves lamports from an account it should not touch can still pass the sum: the check only proves that the total is conserved, not that the right account paid." },
          { ul: [
            "<b>Debit and credit must be in the same instruction.</b> Splitting a move across two instructions makes each one unbalanced on its own.",
            "<b>Bank transfers use the System program,</b> which maintains the pair internally; a program that edits <code>lamports</code> directly takes on the obligation to keep the sum.",
            "<b>Fees are outside the check:</b> the network fee is taken from the fee payer before execution, not by the instruction being audited."
          ] }
        ]
      },
      {
        h2: "The causes in programs",
        blocks: [
          { table: {
            head: ["Cause", "What it looks like in code", "Fix"],
            rows: [
              ["A direct lamport credit with no debit", "<code>to.lamports += amount</code> without <code>from.lamports -= amount</code>, or the debit fails a check the credit skipped.", "Route the move through the System program's transfer, or perform both edits with checked arithmetic in one place."],
              ["Closing an account without emptying it", "Closing sets the owner and zeroes data but leaves a balance, or the reverse: balance moved, data kept.", "Use the program's close instruction or Anchor's close constraint, which handles the whole account."],
              ["A fee skim to an account that was not passed", "The program wants to send a share to a treasury and treats a missing account as zero.", "Require the destination account in the instruction and fail early if it is absent, rather than skipping the credit."],
              ["Arithmetic overflow on a large amount", "An unchecked addition wraps, so the credit is smaller or larger than the debit.", "Use checked_add and checked_sub and return a custom error instead of wrapping."],
              ["Rent handling on a realloc", "Growing an account without funding the extra rent, so the balance no longer covers what it holds.", "Transfer the rent delta in the same instruction or use a helper that does."]
            ]
          } },
          { note: "A program that credits a token account's lamports directly, for example to pay rent on someone else's behalf, still has to debit itself in the same instruction. Goodwill does not bypass the sum." }
        ]
      },
      {
        h2: "Reading the failure from the log",
        blocks: [
          { p: "The message does not say which account or which direction, so the log and the program's own checks are what narrow it down." },
          { ol: [
            "Note the instruction index: it tells you which of the program's entry points is responsible, which is usually enough to recognise the code path.",
            "List the accounts that instruction was given and their flags. A credit to an account that was not marked writable is a common shape, because the runtime refuses the write and the program carries on.",
            "Reproduce in a local validator with logging around the two balance reads. The difference is visible immediately when you print the total before and after.",
            "Check whether the program relied on the System program's transfer and instead wrote lamports by hand. Migrating to the system transfer removes the whole class."
          ] },
          { fine: "This error is a feature: the alternative would be a chain where a buggy program could quietly create SOL, so the check fails closed." }
        ]
      },
      {
        h2: "What it means for a trader rather than a developer",
        blocks: [
          { p: "If a wallet or a swap venue shows this error, the pool's program is doing something the runtime rejects, and the transaction did not execute. Your balance is unchanged apart from the network fee if it landed." },
          { ul: [
            "<b>Retrying will not help</b> until the program is upgraded or the route changes, because the imbalance is deterministic.",
            "<b>A route through one pool failing while another works</b> points at that pool's program rather than the token.",
            "<b>A token whose transfers always fail this way</b> is one the venue cannot handle; check the mint's owner and extensions before trying again."
          ] },
          { warn: "Do not accept an offer to 'white-list' a token or a wallet to get past a program error. Nothing in this error is about permission on your account; it is arithmetic inside somebody's program, and a request framed as an access fix is a common social-engineering shape." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It says the totals did not match, and nothing about intent, the amounts involved, or which side was short. It also cannot tell you whether the transaction would otherwise have been a good trade — only that its accounting did not close." },
          { fine: "Because the check happens after the program returns, a program can still have spent compute and written other state inside the instruction before failing here; all of it is rolled back with the error." }
        ]
      }
    ],
    fix: {
      name: "Clear UnbalancedInstruction in four steps",
      intro: "Find the instruction that moves lamports and confirm every credit in it has a matching debit in the same instruction.",
      steps: [
        ["Locate the lamport move", "Read the failing instruction's accounts and its purpose. If it touches SOL at all, it is the candidate; instructions that only read token accounts are not."],
        ["Replace direct edits with a transfer", "Use the System program's transfer instruction or a helper that performs the debit and the credit together, so the pair cannot drift apart."],
        ["Make the pair atomic under failure", "If the debit can fail on a balance check, fail the whole instruction rather than continuing with the credit skipped. Return a custom error instead of a partial write."],
        ["Fund what you grow", "For a realloc or a new account, move the rent delta in the same instruction, so the post-instruction sum covers the account's new size."]
      ]
    },
    tools: [
      ["Glossary", "Lamport, rent and account balance defined, the three numbers this check compares.", "/glossary/"],
      ["Wallet X-ray", "A wallet's recent transactions with values, useful for proving that a failed swap left the balance untouched.", "/#scanPanel"],
      ["RugCheck panel", "Token owner program and extensions, so a failing transfer can be separated from a failing pool.", "/#scanPanel"],
      ["Guides", "The longer explanation of how Solana hands out and takes back lamports inside a transaction.", "/guides/"]
    ],
    faq: [
      ["What does unbalanced instruction mean on Solana?", "The runtime summed every writable account's lamports before and after an instruction and the two totals differed. A program credited or debited an account without the matching entry on the other side, which would create or destroy SOL, so the instruction is rejected and rolled back."],
      ["Did I lose SOL if I saw this error?", "No, apart from the network fee if the transaction reached a leader. The instruction is rejected before its state changes are committed, so the balances you held before it are the balances after it. A simulation shows the same error at no cost at all."],
      ["Why does a token transfer hit this when I send it?", "Because the token's own program or the pool around it is doing lamport accounting the runtime rejects. The token account balance is not what this check looks at; it looks at SOL across the transaction. If a venue always fails this way for one mint, the mint or that pool's program is the problem rather than your wallet."],
      ["Can it be caused by an overflow in the amount?", "Yes. An unchecked subtraction that wraps turns a small debit into a huge credit, so the total no longer matches. Checked arithmetic with a custom error turns that case into a clean program error instead of an imbalance, which is why audits look for unchecked lamport maths."]
    ],
    related: ["custom-program-error-0x1", "insufficient-lamports-for-rent", "program-failed-to-complete"]
  },

  /* ======================= 35 · runtime: borrow ======================= */
  {
    slug: "account-borrow-failed",
    code: "ABF",
    short: "AccountBorrowFailed",
    title: "AccountBorrowFailed: the same account borrowed twice in one call",
    desc: "Why Solana returns AccountBorrowFailed — a mutable borrow held across a CPI, two references to one account, a re-entrant call — and how to restructure the borrow.",
    keywords: "account borrow failed solana, InstructionError AccountBorrowFailed, failed to borrow a reference to account data, solana account already borrowed, anchor borrow failed, solana cpi borrow error",
    eyebrow: "Error 35 · Borrowing",
    h1: "AccountBorrowFailed — the data was already borrowed somewhere else",
    lede: "Solana hands program code a reference-counted view of account data. One mutable reference at a time is the rule, and this error is that rule being broken: a program asked for a second mutable borrow of an account it was still holding, or of an account its own code is inside somewhere deeper. It almost always appears in code that opens a borrow, then makes a call — a CPI, a helper that borrows the same account — before dropping it. The message names no account, so the work is finding which borrow was still alive.",
    definition: "AccountBorrowFailed is a runtime InstructionError raised when a program asks for a mutable borrow of account data that is already mutably borrowed, which the runtime refuses rather than allowing two live writers to the same bytes.",
    quick: {
      head: "A mutable reference was still alive when another was requested — close it before the call",
      lines: [
        "<b>What you see:</b> <code>Error processing Instruction 0: failed to borrow a reference to account data</code>. It is the runtime's RefCell refusing, not the program's logic.",
        "<b>Typical shape:</b> <code>let data = account.data.borrow_mut();</code> followed by a CPI or a helper on the same account before <code>data</code> goes out of scope.",
        "<b>Duplicated accounts count:</b> passing the same account twice in one instruction gives two views of one buffer, and a mutable borrow of each conflicts.",
        "<b>Assign the serialised data, not the borrow:</b> read what you need into owned values, drop the borrow, then call."
      ]
    },
    sections: [
      {
        h2: "How account borrowing works on Solana",
        blocks: [
          { p: "Each account in the message is backed by one buffer in memory, wrapped in a reference cell that counts borrows. A program may take many shared references to it or exactly one mutable reference, never both at once and never two mutable ones. The rule exists because two live writers to one buffer is undefined behaviour, and a blockchain cannot tolerate that." },
          { p: "The immediately practical consequence is that the borrow is scoped to the code that holds it, not to the instruction. A borrow that is still in scope when a CPI runs into the same account is a conflict, and so is a borrow kept alive across a function that also borrows." },
          { ul: [
            "<b>Anchor hides most of it</b> by giving you <code>&mut ctx.accounts.x</code>, but the underlying borrow lasts as long as the struct field is borrowed.",
            "<b>CPIs borrow through the runtime,</b> so a program that holds a mutable borrow of an account and then calls another program that touches it fails here rather than inside the callee.",
            "<b>Read-only accounts can still conflict</b> if the program asks for a mutable borrow of them, because the runtime does not grant mutability the message did not declare."
          ] }
        ]
      },
      {
        h2: "The code shapes that produce it",
        blocks: [
          { table: {
            head: ["Shape", "Why it conflicts", "Fix"],
            rows: [
              ["A borrow held across a CPI", "The outer borrow is live while the callee asks for its own view of the same account.", "Copy the values you need into local variables, end the borrow with a scope, then make the call."],
              ["The same account passed twice", "Two account entries resolve to one buffer, so a mutable borrow of each is a double borrow.", "Pass it once, or borrow one and read the other with a shared borrow."],
              ["A helper that borrows what the caller already holds", "Both live at once because neither call has returned.", "Make the helper take a value rather than the account, or pass the serialised data by reference."],
              ["Recursion or a callback into the same program", "A nested invocation touches an account the outer frame still owns.", "Restructure so the nested path receives owned data, or use a single entry point that does the work once."]
            ]
          } },
          { note: "A borrow that fails does not corrupt anything: the runtime refuses it, the program ends, and the transaction rolls back. The failure mode is a clean error rather than a half-written account." }
        ]
      },
      {
        h2: "Restructuring the borrow, not patching the error",
        blocks: [
          { p: "Wrapping the second borrow in <code>try_borrow_mut</code> turns a panic into an error and changes nothing else: the conflict is still there. The fix is to shorten the first borrow so it ends before the second begins." },
          { ol: [
            "Find every place the account's data is borrowed in the failing code path, including helpers called in the middle.",
            "Read the fields you need into local values inside the smallest possible scope, and let the borrow end there.",
            "Do the CPI or the helper call afterwards, using those values, so no borrow is alive during it.",
            "If the account must be written both before and after the call, borrow, write, drop, call, then borrow again — never hold one across."
          ] },
          { fine: "In Anchor, <code>AccountInfo</code> and typed accounts behave the same way; <code>&mut ctx.accounts.pool</code> kept across a CPI is the classic version of this bug." }
        ]
      },
      {
        h2: "When it is not your code",
        blocks: [
          { p: "A user sees this error from a program they did not write, which means the venue or token program has the bug. The transaction did not execute, so nothing moved except the fee if it landed." },
          { ul: [
            "<b>One route failing and another working</b> localises it to that pool's program version, not to the token.",
            "<b>Every transfer of one mint failing</b> suggests a token program extension interacting with the pool, rather than the wallet.",
            "<b>It is deterministic,</b> so retrying the same route with the same accounts will fail identically until the program is changed."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It does not name the account, the function or the borrow that was still alive, and it says nothing about whether the instruction would have succeeded otherwise. Debug logging around each borrow is the only reliable way to narrow it, which is why the fix is structural." },
          { warn: "If a dApp asks for an extra account to get around a borrow failure, read that account's role before approving: an account added to the same call is a second view of the same state, and the change in behaviour can be a change in what the program is allowed to touch." }
        ]
      }
    ],
    fix: {
      name: "Clear AccountBorrowFailed in four steps",
      intro: "Shorten the first borrow until it ends before the second starts, rather than guarding the second one.",
      steps: [
        ["Find the outermost borrow", "Search the failing path for borrow_mut or a mutable account reference and note where it goes out of scope relative to any CPI or helper call on the same account."],
        ["Copy the values out", "Read the fields you need into owned local variables inside a small scope so the borrow ends as soon as the values exist."],
        ["Call with values, not borrows", "Perform the CPI or helper with those local values, then re-borrow the account only after the call returns if a write is still needed."],
        ["Check for duplicate accounts", "If the same key appears twice in the instruction, pass it once; a second entry is a second view of one buffer and a second mutable borrow of it always conflicts."]
      ]
    },
    tools: [
      ["Glossary", "Account data and instruction defined, with what a borrow means in a program that runs inside the runtime.", "/glossary/"],
      ["Pre-trade 8-point gate", "A quick account-level read of a token before you spend a transaction on a venue whose program may be the problem.", "/#scanPanel"],
      ["Live token scans", "Real mints as worked examples, so a failing transfer can be compared with other tokens on the same pool.", "/scan/"],
      ["Guides", "The longer tour of how a Solana program sees the accounts it is given.", "/guides/"]
    ],
    faq: [
      ["What does AccountBorrowFailed mean in Solana?", "A program asked for a mutable borrow of account data that was already mutably borrowed. The runtime keeps one live reference at a time and refuses the second, so the instruction ends with this error rather than letting two writers touch the same bytes."],
      ["Why does it happen only sometimes?", "Because it depends on the code path taken. A borrow that ends before a conditional CPI is harmless when the condition is false and fatal when it is true, so the same program can succeed on one route and fail on another with identical accounts."],
      ["Does it cost money?", "Only the network fee of a transaction that landed. The instruction is rejected at the borrow, so no account data was written and no token moved. A simulation shows the same error for free, which is the cheapest way to confirm the shape of the bug."],
      ["Can a wallet fix it by retrying?", "No. The conflict is in the program's own flow and is deterministic for the same accounts and route. A different route, a different venue or a program upgrade is what changes the outcome; a retry of the same transaction fails the same way."]
    ],
    related: ["transaction-simulation-failed", "program-failed-to-complete", "call-depth-exceeded"]
  },

  /* ======================= 36 · runtime: seeds ======================= */
  {
    slug: "invalid-seeds",
    code: "ISD",
    short: "InvalidSeeds",
    title: "InvalidSeeds on Solana: a PDA seed that cannot derive an address",
    desc: "Why Solana returns invalid seeds or max seed length exceeded — a seed over 32 bytes, more than sixteen seeds, a base58 string used as bytes, the wrong program id.",
    keywords: "invalid seeds solana, InstructionError InvalidSeeds, max seed length exceeded, solana pda seeds too long, findProgramAddress error, create with seed invalid seeds, program derived address error",
    eyebrow: "Error 36 · Seeds",
    h1: "InvalidSeeds — the seed list cannot produce a valid address",
    lede: "A program-derived address is a hash of seeds plus the program id, and the derivation has hard limits: no seed longer than 32 bytes, no more than sixteen seeds, and the result must not land on the ed25519 curve. When a client or program asks the runtime to create an account at such a derived address and the inputs break one of those rules, the answer is this error. The most common shape is not exotic at all: a 32-byte public key encoded as base58 is 44 characters, so passing the string instead of the bytes is already over the limit.",
    definition: "InvalidSeeds is a runtime InstructionError raised when a program-derived address cannot be derived from the seeds supplied — a seed over 32 bytes, more than sixteen seeds, non-canonical inputs or a bump that does not produce an off-curve address.",
    quick: {
      head: "Seeds are bytes, each at most 32, and at most sixteen of them — check the encoding first",
      lines: [
        "<b>What you see:</b> <code>Error processing Instruction 0: invalid seeds</code>, or the sibling <code>max seed length exceeded</code> when a single seed is too long.",
        "<b>Bytes, not strings:</b> a base58-encoded key is 32 bytes as bytes and 44 as text. Passing the text is the single most common cause.",
        "<b>Limits are per seed and per list:</b> 32 bytes per seed, sixteen seeds, and the derived address must be off the ed25519 curve.",
        "<b>The program id is part of the hash:</b> the same seeds under devnet and mainnet ids give different addresses, which looks like invalid seeds when the bump is hard-coded."
      ]
    },
    sections: [
      {
        h2: "What the derivation actually does",
        blocks: [
          { p: "A program-derived address is found by hashing the seeds, a bump byte and the program id, then checking whether the result is a valid ed25519 public key. If it is, the bump is decremented and the hash repeated from 255 downward until the result falls off the curve. The address that comes out has no private key, which is exactly why it is safe for a program to own accounts at it." },
          { p: "Every input to that hash is constrained. A seed is a byte slice of at most 32 bytes; a list is at most sixteen seeds; the program id is part of the input whether the caller thinks about it or not. Break a constraint and the derivation cannot run, which is this error." },
          { ul: [
            "<b>Bump 255 downward:</b> the canonical bump is the first that works. A bump value from elsewhere can still fail, which is why storing the bump is safer than recomputing it.",
            "<b>Off-curve is the point:</b> an address that is on the curve has a private key, and the runtime refuses to use it for a PDA because anyone could sign for it.",
            "<b>created_with_seed is a different path:</b> the System program can create an account at an address derived from a base key, a seed string and an owner, with its own rule that the seed is at most 32 bytes."
          ] }
        ]
      },
      {
        h2: "The four causes worth checking first",
        blocks: [
          { table: {
            head: ["Cause", "Symptom", "Fix"],
            rows: [
              ["A base58 string passed where bytes are expected", "Works in tests with short literals, fails with real keys.", "Decode to bytes with the public key type before using it as a seed; never pass the display string."],
              ["More than sixteen seeds", "Fails only when a list grows with an optional element.", "Hash or concatenate into one seed of at most 32 bytes, or index the extra data inside the account instead."],
              ["A bump that does not derive the account", "Fails on one cluster and not another, or after a redeploy.", "Store the canonical bump at creation and pass it back unchanged rather than recomputing from memory."],
              ["The wrong program id", "Fails for every user except the developer's local validator.", "Derive with the deployed program id; an IDL or a constant that still holds the localnet id is the usual culprit."]
            ]
          } },
          { note: "Anchor's 2006 ConstraintSeeds looks similar and is not this error: 2006 means the account you passed is not the address the seeds derive, while InvalidSeeds means the derivation itself was refused." }
        ]
      },
      {
        h2: "Making a derivation that cannot drift",
        blocks: [
          { p: "The derivation is deterministic, so a mismatch is always reproducible offline. Printing the derived address and comparing it with the account's key settles the question in one line." },
          { ol: [
            "Derive the address with the exact seeds, in order, encoded identically to the program, plus the deployed program id.",
            "Print the address next to the account you are passing and the bump you are using; the three together show which input changed.",
            "If the program stores the bump, read it back from the account instead of recomputing; store it as a single byte at creation.",
            "Keep long or unbounded data out of the seed list: derive from a fixed key plus an index, and store the rest in the account's data."
          ] },
          { fine: "A PDA that works on localnet and fails on mainnet is almost always the program id, because the derivation includes it and a workspace deploys under different ids per cluster." }
        ]
      },
      {
        h2: "What it means when you are not the developer",
        blocks: [
          { p: "From a wallet, this error means the dApp built a create or initialise instruction whose derivation the runtime refused. The transaction did not execute, and the fee was charged only if it landed." },
          { ul: [
            "<b>No retry will fix it:</b> the seeds are part of the message, so the same transaction fails identically.",
            "<b>A dApp that works for other users</b> and fails for you usually derives something from your wallet address; a length or encoding assumption breaks on your key.",
            "<b>Nothing was created:</b> the account at that address does not exist yet, which is why a later attempt can still succeed if the dApp is fixed."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It does not name the seed or the limit that was broken, so the inputs have to be checked by hand. It also says nothing about the account's purpose: a correct derivation can still initialise an account with the wrong owner, which fails later with a different error." },
          { warn: "Seeds are public by design — anyone who knows the program id and the seed list can derive the address. Do not put anything secret in a seed and expect it to stay unknown." }
        ]
      }
    ],
    fix: {
      name: "Clear InvalidSeeds in four steps",
      intro: "Confirm the encoding of each seed, the count, the bump and the program id, in that order — each one is cheaper to rule out than the next.",
      steps: [
        ["Decode every seed to bytes", "Check that each seed arrives as a byte slice of 32 or fewer bytes. A base58 display string is 43 to 44 characters and fails the length rule before anything else is considered."],
        ["Count the seeds", "Sixteen is the ceiling for the list. If the list grows with optional data, fold that data into one fixed-length seed or move it into the account."],
        ["Use the stored canonical bump", "Derive once at creation and store the bump. A bump recomputed from an assumption or copied from another cluster can fail to reproduce the account."],
        ["Derive against the deployed program id", "Print the derived address next to the account you pass. A localnet id left in a constant is the most common reason a derivation that works in tests fails on mainnet."]
      ]
    },
    tools: [
      ["Glossary", "Program-derived address, bump seed and program id, each defined with what a mismatch looks like on chain.", "/glossary/"],
      ["Pre-trade 8-point gate", "The checks to run when a dApp's transaction fails before any token logic executes.", "/#scanPanel"],
      ["RugCheck panel", "Authorities and mints, so a program-side failure is not blamed on the token it touches.", "/#scanPanel"],
      ["Live token scans", "Real mints as worked examples, useful when the account a program derives depends on a mint's key.", "/scan/"]
    ],
    faq: [
      ["What does invalid seeds mean on Solana?", "The inputs to a program-derived address could not be hashed into a valid one: a seed was longer than 32 bytes, the list was longer than sixteen, or the derivation did not produce an off-curve address. It is a rule violation in the inputs rather than a wrong account."],
      ["Why does max seed length exceeded appear instead?", "It is the same family with a narrower diagnosis: one seed exceeded 32 bytes, usually because a public key was passed as base58 text. The fix is the same — decode to bytes before using it as a seed."],
      ["How is this different from AnchorError 2006?", "2006 ConstraintSeeds compares an account you passed with the address the program derives and finds them different. InvalidSeeds is the runtime refusing the derivation itself. One is a mismatch of accounts, the other is a rejected computation."],
      ["Does a failed derivation cost anything?", "No. The runtime refuses the instruction before it executes, so no account was created or changed. If the transaction landed the network fee is charged, and the account at the derived address still does not exist, so a corrected attempt can create it later."]
    ],
    related: ["anchor-constraint-seeds-2006", "account-not-initialized", "address-lookup-table-not-found"]
  },
  /* ======================= 37 · token-2022: non-transferable ======================= */
  {
    slug: "token-2022-non-transferable",
    code: "T22N",
    short: "NonTransferable",
    title: "Token-2022 non-transferable: the token that cannot be sold",
    desc: "What the Token-2022 non-transferable extension means, why a swap of such a mint reverts, and how to see the extension on a mint before you buy.",
    keywords: "token-2022 non-transferable, NonTransferable token extension, solana token cannot be transferred, token 2022 soulbound, why can't i sell my token solana, token extension non transferable",
    eyebrow: "Error 37 · Token-2022",
    h1: "NonTransferable — a mint whose tokens can only be minted and burned",
    lede: "This one is not a fault but a setting. A Token-2022 mint can carry the non-transferable extension, and when it does, the token program itself refuses every transfer between accounts: tokens can be minted to a wallet and burned from it, and nothing else. A pool cannot accept it, a swap that would move it reverts, and a wallet that tries to send it fails with a token program error that names no obvious cause. For a trader the question is therefore not how to fix it but how to see it, because it is visible on the mint before any money moves.",
    definition: "NonTransferable is the Token-2022 rule that a mint carrying the non-transferable extension cannot move tokens between accounts: transfers are rejected by the token program, while minting and burning remain allowed.",
    quick: {
      head: "The mint forbids transfers — it is a setting on the mint, not a wallet or pool problem",
      lines: [
        "<b>What you see:</b> a swap or send fails with an error from the token program naming <code>NonTransferable</code>, while the same wallet holds the tokens and sees a balance.",
        "<b>Mint and burn still work:</b> the mint authority can issue more and any holder can burn, so a balance can change without a transfer ever succeeding.",
        "<b>Pools cannot list it:</b> a liquidity pool that accepted the mint cannot move it, so a market for it either does not exist or never fills.",
        "<b>It is visible on the mint:</b> the extension list on the mint account shows it, and that costs one read before you buy rather than one failed swap after."
      ]
    },
    sections: [
      {
        h2: "What the extension does to a transfer",
        blocks: [
          { p: "Token-2022 mints and accounts can carry extensions: extra data that changes how the program behaves for that mint. Non-transferable is one of them, and it is the simplest to describe — every instruction that would move tokens from one account to another is refused, whether it is a plain transfer, a transfer checked, or a transfer performed inside a program's own CPI." },
          { p: "The refusal comes from the token program before any balance changes, so a failed transfer leaves both accounts exactly as they were. That is why a wallet can show a balance that has never moved and a pool can show reserves it cannot distribute." },
          { ul: [
            "<b>Mint and burn are exempt</b> because they do not move an existing balance between accounts.",
            "<b>The extension belongs to the mint,</b> so every token account of that mint inherits the rule; there is no per-wallet opt-out.",
            "<b>Adding it later requires the mint's owner to be immutable,</b> because a mutable owner could add a restriction and then remove it, which would make the promise meaningless."
          ] }
        ]
      },
      {
        h2: "Why it appears in a market at all",
        blocks: [
          { p: "The legitimate uses are receipts and credentials: a proof of participation that should be held rather than traded, a game item bound to one account. The illegitimate use is the shape that matters for a trader — a token that can be sold to you but not by you." },
          { table: {
            head: ["What you see", "What it means", "What to do"],
            rows: [
              ["A buy fills, a sell reverts", "The mint allows the pool to receive but the transfer out is refused, or the buy was a mint rather than a swap.", "Treat the position as unmarketable and check the mint's extensions before any further buy."],
              ["A wallet cannot send the token", "The wallet is working correctly; the token program refused the transfer.", "Nothing to repair in the wallet. Burn it if you want it gone from the balance."],
              ["A pool exists with reserves", "The reserves were placed by a mint, not by a transfer in, or the pool is broken.", "Reserves are not liquidity if the token cannot move; do not read them as exit depth."]
            ]
          } },
          { note: "A token that can be bought but not sold is one of the oldest rug shapes. The extension makes it explicit on chain, which is why reading the mint is worth more than reading the chart." }
        ]
      },
      {
        h2: "Seeing it before you buy",
        blocks: [
          { p: "The extension list is part of the mint account, so it is a single read and does not require a wallet or a transaction." },
          { ol: [
            "Open the mint in an explorer and read its extensions; a Token-2022 mint shows a list beside the supply and the authorities.",
            "If non-transferable is present, no amount of slippage or priority fee will make a swap out of it succeed — stop there.",
            "Check who can mint: a mint with a live mint authority and a non-transferable rule is a receipt factory rather than a market.",
            "If the mint is not Token-2022 at all, this rule does not apply; a plain SPL token has no extensions and its transfers fail for other reasons."
          ] },
          { fine: "The same read also shows transfer fees and hooks, the two other extensions that change what a transfer costs or whether it succeeds." }
        ]
      },
      {
        h2: "When you already hold one",
        blocks: [
          { p: "There is no fix that makes the token transferable: the rule is on the mint, and only the mint's owner could have prevented it. What is possible is to get the balance out of the way." },
          { ul: [
            "<b>Burn it</b> if you want the balance gone; burning is allowed and costs a transaction fee.",
            "<b>Do not pay anyone who offers to unlock it.</b> The extension cannot be removed, and a service claiming otherwise is taking payment for nothing.",
            "<b>Record it as a loss</b> rather than a position; a holding that cannot be sold has no exit depth and should not be counted in a portfolio's value."
          ] },
          { warn: "Offers to buy a non-transferable token are offers to send you SOL for a token you cannot send. If such a trade is proposed, the transfer will fail after you have paid, and the payment will not come back." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It says nothing about the token's other properties: a transferable mint can still have a freeze authority, a live mint authority, a transfer fee or a hook. The absence of this one extension is not a clean bill of health." },
          { fine: "A non-transferable mint is sometimes legitimate, and that is exactly why it is worth checking rather than assuming: the same setting serves a receipt and a trap, and only the mint's other authorities tell them apart." }
        ]
      }
    ],
    fix: {
      name: "Handle a non-transferable mint in four steps",
      intro: "Confirm the extension on the mint, stop trying to transfer, and remove the balance from your portfolio's value.",
      steps: [
        ["Read the mint's extensions", "Open the mint account and look for the non-transferable extension in Token-2022. One read settles whether any transfer can ever succeed."],
        ["Stop retrying the transfer", "No slippage, fee or route change makes the token program accept it. Each retry is a fee spent to learn the same thing."],
        ["Burn if you want it gone", "Burning is permitted; the mint's rule only blocks movement between accounts. Confirm the burn on chain rather than trusting a UI message."],
        ["Write the position off", "A holding with no transferable exit has no market value. Count it as zero rather than at the last traded price, which was set when someone could still move it."]
      ]
    },
    tools: [
      ["Glossary", "Token-2022, extension and mint authority defined, with what each one changes for a holder.", "/glossary/"],
      ["RugCheck panel", "Authorities and mint state in one read, the fastest way to see whether a mint carries extensions that block a sale.", "/#scanPanel"],
      ["Live token scans", "Written reads of mints, including Token-2022 ones, with the checks that matter before a buy.", "/scan/"],
      ["Guides", "The longer guide to Token-2022 extensions and what each one means for a holder.", "/guides/"]
    ],
    faq: [
      ["Why can't I sell a Token-2022 token?", "Because the mint carries the non-transferable extension, which makes the token program refuse every transfer between accounts. Your wallet and the pool are working; the rule is on the mint. The balance is real and can be burned, but it cannot be moved to another account."],
      ["Can the non-transferable setting be removed?", "Not by a holder, and not by the mint's owner after the fact in the normal case: the extension is designed so that adding it requires the mint's owner to be immutable, precisely to prevent a restriction being lifted later. Anyone offering to unlock it for a fee is selling nothing."],
      ["How could a token like this be sold to me?", "The tokens reached you by a mint rather than a transfer, or the pool accepted a mint and cannot pay out. Either way the buy can succeed while the sell cannot, which is why the mint's extension list is worth reading before the first purchase rather than after."],
      ["Does burning one cost anything unusual?", "No. A burn is an ordinary transaction with an ordinary fee, and it reduces the supply. It does not recover value; it removes an unmarketable balance, which is useful for accounting rather than for money."]
    ],
    related: ["account-frozen-error", "token-2022-transfer-fee-withheld", "token-2022-transfer-hook-failed"]
  },

  /* ======================= 38 · token-2022: transfer fee ======================= */
  {
    slug: "token-2022-transfer-fee-withheld",
    code: "T22F",
    short: "TransferFee",
    title: "Token-2022 transfer fee: the balance you receive is smaller",
    desc: "Why a Token-2022 transfer delivers less than the amount sent, how the fee is withheld and harvested, and why pools and slippage maths break on fee-bearing mints.",
    keywords: "token-2022 transfer fee, transfer fee extension solana, token 2022 fee withheld, withdraw withheld authority, solana token transfer less than sent, token 2022 fee bps",
    eyebrow: "Error 38 · Token-2022",
    h1: "The transfer fee extension — a transfer that quietly sends less",
    lede: "A Token-2022 mint can charge a fee on every transfer, set in basis points with an absolute cap. The fee is not taken from the sender's instruction amount: the instruction says to move a certain number of tokens, and the destination receives that number minus the fee, with the difference held as a withheld amount on the receiving account until an authority collects it. That single behaviour explains a family of confusing failures — a swap that reverts on a slippage check, a balance that is smaller than the transfer said, a pool that refuses a mint outright.",
    definition: "The Token-2022 transfer fee extension makes every transfer of a mint charge a fee in basis points, capped by a maximum, which is withheld inside the destination token account rather than delivered, so the received balance is smaller than the amount transferred.",
    quick: {
      head: "The mint takes a cut of every transfer — the instruction amount and the received amount differ",
      lines: [
        "<b>What you see:</b> a transfer succeeds but the destination holds less than the amount; a swap reverts on slippage even though the price moved little.",
        "<b>Two numbers, not one:</b> the fee has a rate in basis points and an absolute maximum, so small transfers pay the rate and large ones pay the cap.",
        "<b>It is withheld, not burned:</b> the fee sits in the receiving account's withheld amount until the mint's withdraw authority claims it.",
        "<b>Check the extension first:</b> the fee is readable on the mint before you trade, and a pool that lists a fee-bearing mint usually prices it in."
      ]
    },
    sections: [
      {
        h2: "How the fee is applied",
        blocks: [
          { p: "The extension stores a fee configuration on the mint: an older and a newer rate, each with a maximum, plus the authorities allowed to set them and to withdraw. When a transfer executes, the token program calculates the fee from the current rate, caps it at the maximum, credits the destination with the remainder and records the fee as withheld on that destination account." },
          { p: "Nothing about the sender's instruction changes: it still names an amount, and the sender's balance falls by that amount. The asymmetry appears only at the destination, which is why a wallet showing both sides can look wrong while every instruction succeeded." },
          { ul: [
            "<b>Rate and cap both apply.</b> A one percent rate with a cap of ten tokens means a thousand-token transfer pays ten rather than ten percent of the amount.",
            "<b>The withheld fee is not yours</b> once it is withheld; it belongs to the withdraw authority, which claims it with a dedicated instruction.",
            "<b>Rate changes need time:</b> the newer rate only takes effect after a delay, so a fee cannot be raised in the same slot as a sell."
          ] }
        ]
      },
      {
        h2: "The failures it produces",
        blocks: [
          { table: {
            head: ["Symptom", "Why", "What to do"],
            rows: [
              ["A swap reverts on slippage", "The route quoted without the fee, so the delivered amount misses the minimum out.", "Leave room for the fee in the slippage setting, or route through a venue that accounts for it."],
              ["The received balance is short", "The fee was withheld on the destination account.", "Read the withheld amount on the token account; the difference is not lost, it is payable to the authority."],
              ["A pool rejects the mint", "The pool's program does not support fee-bearing transfers, or refuses the mint at listing.", "Treat it as no market rather than a bug on your side."],
              ["A program's transfer fails", "The program asserts an exact received amount that the fee breaks.", "Use a transfer-checked instruction with a minimum, or a program built for fee mints."]
            ]
          } },
          { note: "A fee-bearing mint and a slippage error look identical in a wallet. The tell is that the failure happens on the transfer of the token rather than on the pool's price check, and the mint's extensions confirm it." }
        ]
      },
      {
        h2: "Reading the fee before you trade",
        blocks: [
          { p: "The configuration is part of the mint account, so the rate and the cap are one read away and need no wallet." },
          { ol: [
            "Open the mint and look for the transfer fee configuration in the extensions list.",
            "Read the current rate in basis points and the maximum fee; the effective cost of your size is the smaller of the two.",
            "Check who can change the rate and who can withdraw: a live fee authority on a memecoin is a way to tax every sell.",
            "Compare the fee with the trade's expected gain. A two percent fee on each side is four percent round trip before any price movement."
          ] },
          { fine: "Withheld fees are visible per token account, which is why a balance that looks short is often correct to the lamport once the withheld amount is added back." }
        ]
      },
      {
        h2: "When the fee is the whole business model",
        blocks: [
          { p: "A mint authority that keeps the fee authority can tax every transfer indefinitely, and the tax lands on whoever moves the token — usually the seller. That is a legitimate design for some tokens and a trap for a market where only one side moves." },
          { warn: "A rate that looks small per transfer compounds across a route with several hops, and each hop is a transfer. Check the hop count before assuming the fee is one payment." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It says what the transfer costs, not what the token is worth, and it is silent on the other extensions on the same mint — a hook, a freeze authority or a transfer restriction can each change the outcome independently." },
          { fine: "A fee-bearing mint is not automatically a scam, and a fee-free one is not automatically safe; both statements are about a mechanism rather than about intent." }
        ]
      }
    ],
    fix: {
      name: "Handle a Token-2022 transfer fee in four steps",
      intro: "Read the rate and cap on the mint, price the fee into the trade, and treat a rejected pool as a market you cannot use.",
      steps: [
        ["Read the fee configuration", "The rate in basis points and the maximum fee are stored on the mint. The smaller of the two applied to your size is what the transfer actually costs."],
        ["Price it per hop", "A route with several transfers pays the fee several times. Add the total to the slippage setting or reduce the size so the expected output still clears the minimum."],
        ["Check the withheld amount", "If the destination holds less than expected, read its withheld figure. The fee is payable to the withdraw authority rather than gone, and that difference explains the balance."],
        ["Check who can change it", "A live fee authority can raise the rate within its configured bounds. On a token you intend to hold, that authority is part of the risk you are taking."]
      ]
    },
    tools: [
      ["Glossary", "Token-2022, extension and basis point, defined so a fee configuration reads as numbers rather than jargon.", "/glossary/"],
      ["RugCheck panel", "Mint authorities and extensions in one read, including who can change fees and who can withdraw them.", "/#scanPanel"],
      ["Live token scans", "Written reads of mints with supply and authority checks, useful before buying a fee-bearing token.", "/scan/"],
      ["Guides", "The longer guide to Token-2022 extensions and how each one changes a transfer.", "/guides/"]
    ],
    faq: [
      ["Why did I receive less than I sent on a Token-2022 transfer?", "Because the mint carries the transfer fee extension. The instruction moved the amount you named, and the token program withheld a fee from the destination side, so the receiving account holds the amount minus the fee until the withdraw authority collects it."],
      ["Where does the withheld fee go?", "It stays inside the destination token account as a withheld amount until the mint's withdraw authority claims it with a dedicated instruction. It is not burned and not automatically returned, so a token account's spendable balance and its total can differ."],
      ["Why does a swap of this token revert on slippage?", "Because the quote was built without the fee, so the delivered amount is below the minimum out the transaction demands. Either leave room in the slippage setting for the fee or use a venue that prices fee-bearing mints into its route."],
      ["Can the fee be changed after I buy?", "The mint's fee authority can change the rate within the limits the extension stores, and the change takes effect after a delay rather than immediately. Whether that authority still exists, and who holds it, is visible on the mint before you trade."]
    ],
    related: ["token-2022-non-transferable", "token-2022-transfer-hook-failed", "token-mint-mismatch"]
  },

  /* ======================= 39 · token-2022: transfer hook ======================= */
  {
    slug: "token-2022-transfer-hook-failed",
    code: "T22H",
    short: "TransferHook",
    title: "Token-2022 transfer hook failed: the program behind the token said no",
    desc: "Why a Token-2022 transfer fails in a hook program, how to read the hook's own error from the logs, and why some hooks are allowlists that block a wallet.",
    keywords: "token-2022 transfer hook, transfer hook failed solana, TransferHook extension, token 2022 custom program error transfer, solana transfer hook allowlist, token extension hook program",
    eyebrow: "Error 39 · Token-2022",
    h1: "TransferHook — every transfer calls another program, and it refused",
    lede: "The transfer hook extension attaches a program to a mint. From then on, the token program calls that program on every transfer, and if the hook fails the transfer fails with it. The error you see is therefore not the token program's: it is a custom error from somebody else's code, which is why it often looks unrelated to what you were doing. Hooks are used for compliance lists, royalties and game rules, and an allowlist hook will refuse a wallet it does not know — a refusal that is indistinguishable, from the outside, from a broken pool.",
    definition: "A Token-2022 transfer hook is a program the mint attaches to itself so that every transfer invokes it; when that program returns an error or runs out of compute, the token program fails the transfer with the hook's error rather than with one of its own.",
    quick: {
      head: "The mint's hook program ran and failed — read its logs, not the token program's",
      lines: [
        "<b>What you see:</b> a transfer or swap fails with a custom program error whose program id is neither the pool nor the token program, and the log shows an inner invocation of the hook.",
        "<b>The hook decides:</b> it can check an allowlist, a royalty payment, a game state or nothing at all. When it says no, the transfer cannot proceed.",
        "<b>Compute is tight:</b> the hook runs inside the same budget as the transfer, so a complex hook can fail with a compute error on a route that worked before.",
        "<b>It belongs to the mint:</b> every token account of that mint is subject to the same hook, including the pool's."
      ]
    },
    sections: [
      {
        h2: "What the runtime does with a hooked mint",
        blocks: [
          { p: "When a mint has the transfer hook extension, the token program's transfer instructions invoke the hook program with a fixed set of accounts: the source, the mint, the destination, the authority, and any extra accounts the hook declares. The hook executes, returns success or an error, and the token program either continues the transfer or fails it." },
          { p: "The nesting explains the shape of the failure. A transfer is now two program invocations deep, so its compute cost is higher and its error can come from a program the user has never heard of. The logs show the sequence: the token program, then the hook, then the error at the hook's frame." },
          { ul: [
            "<b>Extra accounts are required,</b> and a client that does not pass them fails before the hook runs, often with an account-count error.",
            "<b>Hooks can be conditional:</b> one that passes for an ordinary wallet can fail for a program-owned account, which is how a pool gets refused while a person succeeds.",
            "<b>An allowlist hook is a closed market:</b> if your wallet is not on it, no amount of retrying changes the answer."
          ] }
        ]
      },
      {
        h2: "Reading which program refused you",
        blocks: [
          { p: "The failed instruction's log stream names every program invoked. The hook is the innermost one before the error, and its id is the answer to who refused." },
          { ol: [
            "Open the transaction in an explorer and expand the failed instruction; the inner instructions are nested under it.",
            "Find the deepest invocation and note its program id — if it is not the token program and not the pool, it is the hook.",
            "Look for a message beside the error: a well-built hook returns a readable custom error such as an authorisation or a limit.",
            "Read the hook's own documentation or source for that program id; an allowlist or a royalty gate will state what it requires."
          ] },
          { fine: "A hook that fails with a compute error rather than a custom one usually means the route was too expensive for the budget, not that the transfer was forbidden." }
        ]
      },
      {
        h2: "Why pools and wallets differ",
        blocks: [
          { table: {
            head: ["Who is transferring", "Why the hook may say no", "What it looks like"],
            rows: [
              ["Your wallet", "Not on the hook's allowlist, or a required proof account is missing.", "Every send fails, every receive into your account from elsewhere may also fail."],
              ["A pool", "The pool's vault is a program-owned account the hook does not recognise.", "The market cannot settle; buys and sells fail on the same mint."],
              ["A program's CPI", "The hook needs accounts the calling program did not forward.", "One route fails while a direct transfer works."],
              ["Anyone", "The hook ran out of compute on a longer route.", "Intermittent failures that depend on the route rather than the wallet."]
            ]
          } },
          { note: "A hooked mint whose hook never passes for a pool is functionally untradeable, which is another way of saying the extension can be used as a lock — the same lock, with more moving parts, as non-transferable." }
        ]
      },
      {
        h2: "What a holder can actually do",
        blocks: [
          { p: "The hook belongs to the mint, so a holder cannot disable it. What can be done is limited to finding out whether the refusal is about you or about the route." },
          { ul: [
            "<b>Try a direct transfer</b> to a second wallet you control. If that works, the hook allows you and the pool's accounts are the problem.",
            "<b>Try a different venue</b> with the same mint. A hook that fails for one pool's vault can pass for another's.",
            "<b>Ask the hook's operator</b> if there is one; an allowlist with a process is a legitimate feature, and an allowlist without one is a lock.",
            "<b>Do not sign anything offered as a way around it</b> — an extra account or a second transaction that unblocks a transfer is the standard shape of a drain."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It reports that a hook refused, not why in policy terms, and it is silent about every other extension on the mint. A hook that passes today can refuse tomorrow, because the hook's behaviour is somebody else's code and its allowlist is off-chain state." },
          { warn: "A mint whose transfers depend on a program that can be changed by one key is a mint whose market can be closed by one key. That is worth knowing before size rather than after." }
        ]
      }
    ],
    fix: {
      name: "Diagnose a failed transfer hook in four steps",
      intro: "Find the hook program in the logs, decide whether it refused you or the route, and stop retrying what cannot change.",
      steps: [
        ["Find the innermost program", "Expand the failed instruction in an explorer and read the nested invocations. The deepest program before the error is the hook, and its id identifies the rule that refused you."],
        ["Separate wallet from route", "Send the token to a second wallet you control. A direct transfer that works means the hook allows you and the pool or program accounts are what it refuses."],
        ["Add the hook's accounts", "If the failure is an account-count or data error rather than a refusal, the client did not pass the extra accounts the hook declares; rebuild the instruction with them."],
        ["Raise the compute, or take a shorter route", "A hook that fails on a long route with a compute error passes on a direct transfer. Fewer hops, not more retries, is the fix."]
      ]
    },
    tools: [
      ["Glossary", "Token-2022, extension and transfer defined, with how a nested invocation reads in a log.", "/glossary/"],
      ["RugCheck panel", "Mint extensions and authorities, so a hook can be seen before a trade rather than after a failure.", "/#scanPanel"],
      ["Live token scans", "Written reads of mints with their owner programs and checks stated.", "/scan/"],
      ["Guides", "The longer guide to the Token-2022 extensions and what each one means for a trader.", "/guides/"]
    ],
    faq: [
      ["What is a transfer hook on Solana?", "A Token-2022 extension that names a program, which the token program calls on every transfer of that mint. The hook can inspect accounts and return an error, and its error fails the transfer. Compliance lists, royalties and game rules are the usual reasons to attach one."],
      ["Why does the error come from a program I do not recognise?", "Because the hook is that program. The token program invoked it, the hook refused, and the runtime reports the innermost error. The failed instruction's log shows the nesting, and the deepest invocation before the error is the hook's program id."],
      ["Can a hook block only some wallets?", "Yes. A hook is arbitrary code, so it can allow one wallet and refuse another, or allow a person and refuse a program-owned vault. An allowlist hook with no process to join is effectively a lock on the mint's market."],
      ["Is the transfer lost when the hook fails?", "No. The failure happens before the transfer completes, so both balances stay as they were and the only cost is the network fee of a transaction that landed. A simulation shows the same refusal without any fee at all."]
    ],
    related: ["token-2022-non-transferable", "token-2022-transfer-fee-withheld", "program-failed-to-complete"]
  },

  /* ======================= 40 · tokens: mint mismatch ======================= */
  {
    slug: "token-mint-mismatch",
    code: "MINT",
    short: "MintMismatch",
    title: "Mint mismatch: the token account is not the mint you asked about",
    desc: "What a mint mismatch error means on Solana — a token account paired with the wrong mint in a transfer, a pool or an associated account — and how to check it in one read.",
    keywords: "mint mismatch solana, TokenError MintMismatch, error mint mismatch spl token, anchor constraint token mint 2014, associated token account wrong mint, solana token account mint mismatch",
    eyebrow: "Error 40 · Tokens",
    h1: "Mint mismatch — the account holds a different token than the instruction says",
    lede: "A token account stores the mint it belongs to, and every transfer names both an amount and a mint. This error is the token program comparing the two and finding they differ: the account you passed holds a different token than the mint parameter of the instruction. It is the most literal error in the dictionary, and it is almost always a wiring mistake — a USDC account used with a BONK mint, an associated account derived from the wrong mint, a pool whose vault belongs to another pair, or a client that filled the mint from a stale quote.",
    definition: "MintMismatch is a token program error raised when the mint passed to an instruction does not match the mint recorded in the token account, so the transfer or approval would act on a different token than the one named.",
    quick: {
      head: "The account's mint and the instruction's mint disagree — read the account before changing the call",
      lines: [
        "<b>What you see:</b> a transfer or an approval fails with a mint mismatch message from the token program, usually with no amount mentioned.",
        "<b>It guards the wrong-token case:</b> without the check, a transfer naming one mint could drain an account of another, which is why the token program refuses rather than guessing.",
        "<b>Associated accounts are derived from the mint,</b> so a wrong mint parameter addresses an account that may not exist or may hold something else.",
        "<b>Anchor says 2014</b> when a constraint compares a declared mint with the account's, which is the same disagreement with a different decorator."
      ]
    },
    sections: [
      {
        h2: "Where the two mints come from",
        blocks: [
          { p: "A token account is a small data structure: an owner, a mint, an amount and a few flags. The mint field is fixed at creation and cannot be changed, which is what makes it a reliable identity for the token an account holds. An instruction that moves tokens names the mint as a separate parameter so the program can check that the account it is about to debit is the one the caller believes." },
          { p: "Two sources therefore have to agree: the mint field inside each token account, and the mint passed in the instruction. When they do not, the program refuses with this error and no balance changes. The check costs nothing and prevents a whole class of theft, which is why it appears in every transfer variant." },
          { ul: [
            "<b>Associated token accounts</b> have their address derived from the owner and the mint, so two different mints give two different accounts — one of which probably does not exist.",
            "<b>Pools hold vaults per mint,</b> and a route that mixes a vault from one pair into another produces this error inside the pool's program.",
            "<b>Token-2022 and Token accounts cannot be swapped:</b> the program ids differ, so the failure usually appears as an owner mismatch before it reaches this check."
          ] }
        ]
      },
      {
        h2: "The mistakes that produce it",
        blocks: [
          { table: {
            head: ["Mistake", "How it happens", "Fix"],
            rows: [
              ["A copy-pasted mint from another token", "A client built from a template keeps the sample mint in one place.", "Read the mint from the token account rather than from configuration, or assert both are equal before sending."],
              ["An associated account derived from the wrong mint", "The derivation is correct for the mint the code used, which is not the one in the instruction.", "Derive from the account's own mint field; one read prevents the mismatch."],
              ["A stale quote or route", "A swap was built for one pair and signed after the wallet changed token.", "Rebuild the transaction when the selected token changes, instead of reusing the previous quote."],
              ["The wrong vault in a pool", "A hand-built transaction passes the other side's vault.", "Use the pool's own account list from its program, not a hand-assembled set."],
              ["Two tokens with the same symbol", "The ticker and the mint are different things; only the mint identifies a token.", "Search by mint address, never by symbol."]
            ]
          } },
          { note: "A mint address is the only identity a token has. Two tokens can share a name, a symbol and even a logo, and only the address tells them apart." }
        ]
      },
      {
        h2: "Checking it in one read",
        blocks: [
          { p: "The token account's mint is public data, so the disagreement can be seen before a transaction is built." },
          { ol: [
            "Open the token account in an explorer and read its mint field; compare it with the mint in the instruction or the dApp's UI.",
            "For an associated account, derive the address from the owner and the mint you intend to move, and check that it is the account you passed.",
            "For a swap, confirm the pool's vault mints match the pair; a route that names a token the pool does not hold cannot settle.",
            "When a token has a symbol twin, confirm the address on the site you are trading from against the one in your wallet."
          ] },
          { fine: "Because the check is cheap and the account is public, there is no reason to learn this error a second time on the same token." }
        ]
      },
      {
        h2: "When it is not your mistake",
        blocks: [
          { p: "A dApp that fails this way for every user has a wiring bug: the mint in its instruction and the account it derives are from different sources, usually after a token selector was added to a template that assumed one token." },
          { ul: [
            "<b>One token failing on a dApp</b> and others working points at a per-token configuration error rather than the wallet.",
            "<b>A pool failing on one side of a pair</b> suggests its vault list is wrong or the mint was replaced by a fork, which is worth knowing before trading there.",
            "<b>Nothing was moved,</b> so the failure is safe; it is a wrong address rather than a wrong amount."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
  blocks: [
          { p: "It proves only that two mints differ. It does not say which one is the token you wanted, and it says nothing about either token's authorities or supply — a correct mint can still be a bad one to hold." },
          { warn: "A token whose address differs from the one you verified, even by a character, is a different token. Drainer sites rely on exactly this: a link that swaps the mint in a transfer you were about to sign." }
        ]
      }
    ],
    fix: {
      name: "Clear a mint mismatch in four steps",
      intro: "Read the mint from the account, compare it with the mint the instruction names, and rebuild from the account rather than from configuration.",
      steps: [
        ["Read the token account's mint", "The mint field on the account is the identity of what it holds. Copy it before comparing anything, because the account is the source of truth."],
        ["Compare with the instruction", "Put the account's mint beside the mint parameter in the instruction or the dApp's UI. A single differing character is a different token, not a formatting problem."],
        ["Re-derive associated accounts", "If the account is an associated token account, derive it from the owner and the mint you mean to move; the derived address is the only one that can hold that mint."],
        ["Rebuild rather than retry", "A transaction built for one mint cannot be corrected by retrying it. Rebuild with the right mint and simulate before sending."]
      ]
    },
    tools: [
      ["Glossary", "Mint, token account and associated token account defined, with why the address rather than the symbol identifies a token.", "/glossary/"],
      ["RugCheck panel", "Authorities and mint state for a given mint, so the token you verified is the token in the instruction.", "/#scanPanel"],
      ["Live token scans", "Written reads of mints by address, which is the only search that returns one token rather than a name.", "/scan/"],
      ["Guides", "The longer guide to token accounts and the checks worth running before a transfer.", "/guides/"]
    ],
    faq: [
      ["What does mint mismatch mean on Solana?", "The token account you passed belongs to a different mint than the one named in the instruction. The token program compares the account's mint field with the instruction's mint parameter and refuses the transfer, so no balance changes and nothing is lost."],
      ["Why does it happen with a copy of a token I already hold?", "Because two tokens can share a name, a symbol and a logo and still be different mints. Your wallet's account holds one address and the dApp is naming another, which is exactly the situation the check exists to stop."],
      ["How is this different from an account owned by the wrong program?", "Ownership is about which program controls the account's data; the mint is about which token the account holds. A Token-2022 account passed to the old token program fails on ownership, while a correctly owned account holding a different mint fails here."],
      ["Does a failed transfer still cost a fee?", "Only if the transaction landed. The check runs inside the token program before any balance changes, so the instruction is rejected and rolled back. A simulation reproduces it for free, which is the cheapest way to confirm you have the right mint."]
    ],
    related: ["account-owned-by-wrong-program", "incorrect-program-id", "token-account-not-found"]
  },
  /* ======================= 41 · venues: pump.fun ======================= */
  {
    slug: "pumpfun-transaction-failed",
    code: "PUMP",
    short: "pump.fun failed",
    title: "pump.fun transaction failed: the six causes behind one error toast",
    desc: "Why a pump.fun buy or sell fails with one generic toast — curve slippage, a graduated token, an expired blockhash, a priority fee that lost the race — and how to tell them apart.",
    keywords: "pump fun transaction failed, pumpfun buy failed, pump.fun slippage error, pumpfun transaction error solana, pump fun sell failed, pumpfun custom program error 0x1771, pumpfun graduated token",
    eyebrow: "Error 41 · Trading venue",
    h1: "pump.fun failed — one toast, six different failures",
    lede: "The venue shows the same sentence for every unsuccessful trade, so the toast is not the diagnosis. Behind it are a handful of distinct conditions: the price moved past the slippage you set, the token left the bonding curve between your click and your signature, the blockhash expired while you waited for the priority fee to be competitive, the wallet could not cover the amount plus fee, the curve refused the size, or the transaction never reached a leader at all. Each one leaves a different trace in the logs and each has a different fix — which is why the useful move is reading the signature rather than pressing the button again.",
    definition: "A pump.fun transaction failure is the venue's generic error for any buy or sell its interface could not complete: the on-chain reason is in the transaction logs, and it is one of slippage, graduation, an expired blockhash, insufficient funds, a size the curve rejects, or a send that never landed.",
    quick: {
      head: "The toast is not the reason — the signature is",
      lines: [
        "<b>What you see:</b> a short failure notice in the interface, sometimes with a signature and sometimes with nothing. Without a signature there is nothing to diagnose.",
        "<b>Most common:</b> slippage on the curve. The price a bonding curve offers changes with every trade, so a quote is stale within a slot.",
        "<b>Second most common:</b> the token graduated between your quote and your send, so the instruction now targets a curve that no longer trades.",
        "<b>Then the plumbing:</b> an expired blockhash, a fee that lost the race, or a wallet balance that could not cover the amount plus the fee and rent."
      ]
    },
    sections: [
      {
        h2: "Why one message covers so much",
        blocks: [
          { p: "A trading interface on Solana builds a transaction, asks a wallet to sign it and sends it to an RPC. Any of those steps can fail, and the interface collapses all of them into one notice because the user-facing question is whether the trade happened. The chain's own answer is in the logs, and it is precise: an instruction index, a program id and a code." },
          { p: "This is not a defect of the venue so much as a consequence of how many ways a Solana trade can fail without the token being at fault. Treat the notice as \"the trade did not execute\" and nothing more." },
          { ul: [
            "<b>No signature shown</b> means the failure was local: the wallet refused, the balance was short, or the RPC rejected the send.",
            "<b>A signature shown</b> means a transaction exists; whether it landed is a separate question from whether it succeeded.",
            "<b>A simulated failure</b> costs nothing and tells you the reason in its logs, which is why the details matter more than the retry."
          ] }
        ]
      },
      {
        h2: "The six causes, in the order to check them",
        blocks: [
          { table: {
            head: ["Cause", "How to recognise it", "Fix"],
            rows: [
              ["Slippage on the curve", "Logs show the slippage code — the same 0x1771 that pools return — on the buy or sell instruction.", "Widen the tolerance for the size, or trade smaller; a curve moves on every fill."],
              ["The token graduated", "The curve program refuses because the mint no longer trades there; the venue now routes elsewhere.", "Reload the token page so the interface builds the right instruction for its current venue."],
              ["Expired blockhash", "The error names a blockhash rather than an amount.", "Rebuild and sign again; the quote has to be refreshed anyway."],
              ["Fee too low to land", "A signature exists and never confirms; the explorer shows nothing or a drop.", "Raise the priority fee and resend a fresh transaction rather than the old bytes."],
              ["Balance short", "The wallet refuses before signing, or the error names a lamport shortfall.", "Leave room for the fee, the rent of a new token account and the priority fee on top of the amount."],
              ["Size the curve rejects", "The instruction fails on an amount check, usually on a very large buy or a sell of the whole position.", "Split the order; a curve's reserves cap what one trade can absorb."]
            ]
          } },
          { note: "Two of these six leave no signature at all, which is why \"did it even send?\" is the first question and not the last." }
        ]
      },
      {
        h2: "Slippage on a bonding curve is not slippage on a pool",
        blocks: [
          { p: "An AMM pool quotes from reserves that only change when someone trades. A bonding curve is the same idea with a formula, and its price moves with every purchase — including the ones that land in the same slot as yours. That is why a tolerance that is comfortable on a liquid pool can be far too tight here." },
          { ol: [
            "Quote, then look at how much the price changed in the last few seconds; on a fast curve the answer is a large fraction of a percent.",
            "Set the tolerance from that observation rather than from a default, and remember that a wide tolerance means accepting a worse fill, not a better one.",
            "On a sell, the curve's depth limits the price you can exit at; splitting the order usually beats widening the tolerance.",
            "When the failure repeats with a wider tolerance, the cause is not slippage any more — read the logs again rather than widening further."
          ] },
          { fine: "A tolerance wide enough to always fill is a tolerance wide enough to be filled at a price you would not have accepted. The setting is a limit, not a formality." }
        ]
      },
      {
        h2: "What graduating does to a pending trade",
        blocks: [
          { p: "A token leaves its curve when it reaches the venue's threshold, and from that moment the curve program no longer trades it. A transaction built seconds earlier targets the old venue and fails on the old program's check." },
          { ul: [
            "<b>Reloading fixes it</b> because the interface rebuilds the route against the new venue; retrying the old transaction never will.",
            "<b>The token is not broken,</b> the market moved; a graduated token trades on a pool with different depth and different slippage.",
            "<b>Old quotes expire at the same moment,</b> so the price you saw is not the price the new venue offers either."
          ] }
        ]
      },
      {
        h2: "What the failure does not tell you",
        blocks: [
          { p: "None of these failures says anything about the token's quality, and a clean fill says nothing either. A trade can succeed on a token whose mint authority is live, whose holders are one cluster of fresh wallets, and whose liquidity is a single position about to be withdrawn." },
          { warn: "A venue's interface is not a risk assessment. The checks that matter — mint and freeze authority, holder concentration, whether the liquidity is locked — are all readable before the trade, and none of them appear in the success or failure of a swap." }
        ]
      }
    ],
    fix: {
      name: "Diagnose a failed pump.fun trade in four steps",
      intro: "Find the signature, read the failing instruction, and only then decide whether the fix is a setting, a reload or a smaller size.",
      steps: [
        ["Look for a signature", "If the interface gives one, open it and read the logs. If it gives none, the failure was local and the wallet or the RPC has the reason, not the chain."],
        ["Read the failing instruction", "A slippage code on the curve instruction, a blockhash error, or a refusal from the curve program are three different fixes and they are distinguishable in one glance."],
        ["Reload when the market moved", "A graduated token or a stale quote needs a rebuilt transaction. Retrying the same bytes can only fail the same way or land at a price nobody quoted."],
        ["Size and fund the order properly", "Leave room for fee, priority fee and any new token account's rent, and split an order the curve cannot absorb rather than widening the tolerance until it fills."]
      ]
    },
    tools: [
      ["Glossary", "Bonding curve, slippage and priority fee defined, the three terms this failure is usually about.", "/glossary/"],
      ["RugCheck panel", "Authorities, holder concentration and liquidity state for the mint, the checks a venue's toast does not do.", "/#scanPanel"],
      ["Live token scans", "Written reads of live mints with the checks that matter before a trade.", "/scan/"],
      ["Guides", "The longer guide to bonding curves, graduation and reading a trade's failure from the logs.", "/guides/"]
    ],
    faq: [
      ["Why did my pump.fun buy fail?", "Most often the price moved past the slippage tolerance while the transaction was being signed and sent, because a bonding curve reprices on every fill. The second most common cause is the token graduating between quote and send, which invalidates the instruction entirely."],
      ["Did I lose money when the trade failed?", "If no signature exists, nothing at all. If a transaction landed and failed, the network fee and any priority fee were spent and every state change was rolled back, so the token balance is as it was. Confirm the outcome by signature rather than by the interface's message."],
      ["Should I just raise the slippage until it works?", "Only up to the price you are actually willing to pay. A tolerance wide enough to always fill is also wide enough to be filled badly, and on a thin curve the difference between the quote and the fill can be most of the position's upside. If a wider tolerance still fails, the cause was never slippage."],
      ["Why does the same trade work in another wallet?", "Because the failure is usually timing rather than access: a different wallet sends at a different moment with a different priority fee, so it either lands before the price moves or after. Nothing about your wallet is blocked by the venue."]
    ],
    related: ["slippage-tolerance-exceeded-6001", "blockhash-not-found-expired", "jupiter-no-route-found"]
  },

  /* ======================= 42 · venues: jupiter ======================= */
  {
    slug: "jupiter-no-route-found",
    code: "JUP",
    short: "No route",
    title: "Jupiter: could not find any route — what no route actually means",
    desc: "Why Jupiter quotes fail with no route found — no pool, a mint too new, decimals or amount, a Token-2022 fee mint, a blocked token — and which of them is fixable.",
    keywords: "jupiter could not find any route, jupiter no routes found, jupiter swap failed no route, jupiter token not tradable, solana aggregator no route, jupiter quote error insufficient liquidity",
    eyebrow: "Error 42 · Trading venue",
    h1: "Could not find any route — the aggregator found no market to cross",
    lede: "An aggregator does not hold liquidity; it searches pools and returns a path. This error means the search came back empty, and the interesting part is why: the mint has no pool, the pool holds too little for the size, the token is excluded from routing, the amount is expressed in the wrong decimals, or the input and output are the same token. Jupiter's quote endpoint usually says which of those it is — the interface only says no route — so the diagnosis is one API response away.",
    definition: "A no-route result from Jupiter means the aggregator could not build a path between the input and output mints for the requested amount: no pool exists, liquidity is below the size, the token is not routable, or the request itself is malformed.",
    quick: {
      head: "No path exists for this pair at this size — the question is whether the pair or the size is the problem",
      lines: [
        "<b>What you see:</b> <code>Could not find any route</code> in a wallet or on a site that quotes through Jupiter, usually with no other detail.",
        "<b>Check the pair first:</b> a mint with no pool for the other side has no route at any size, and a brand-new token often has none for its first minutes.",
        "<b>Then the size:</b> a pool holding a few hundred dollars returns no route for a four-figure order because the price impact would exceed the limit.",
        "<b>Then the request:</b> raw amounts in the wrong decimals, the same mint on both sides, or an excluded token produces the same message."
      ]
    },
    sections: [
      {
        h2: "What a route is",
        blocks: [
          { p: "A route is a sequence of pools that converts the input token into the output token, with the amount at each hop computed from that pool's reserves. The aggregator compares many routes and returns the best one that fits the constraints: price impact, slippage and the accounts the wallet can sign for." },
          { p: "No route therefore means no candidate passed. That can be because no candidate exists — the pair has no pool — or because every candidate was rejected, which is a very different situation and usually a size or a settings problem." },
          { ul: [
            "<b>The request is in raw amounts:</b> the quote API takes the smallest unit, so a request for one token means one lamport of it unless decimals are applied.",
            "<b>Two mints, not two symbols:</b> the same token on both sides is a zero-value swap and is refused.",
            "<b>Impact limits are part of the quote:</b> a route through a shallow pool can be rejected before it is returned, even though a pool exists."
          ] }
        ]
      },
      {
        h2: "Which reason you got",
        blocks: [
          { p: "The quote endpoint returns a machine-readable reason next to the failure, and it is worth reading before changing any setting." },
          { table: {
            head: ["Reason", "What it means", "What actually helps"],
            rows: [
              ["No route for the pair", "No pool connects the input and output mints.", "Check the mint on a pool explorer; a token with no pool cannot be bought through any aggregator."],
              ["Liquidity below the size", "Pools exist but none can absorb the order within the impact limit.", "Trade a smaller amount, or split; raising slippage does not create depth."],
              ["Token not tradable", "The mint is excluded from routing, often for a restriction or a fee model the aggregator will not price.", "Use a venue that handles that mint directly, and check its extensions first."],
              ["Invalid amount", "Decimals not applied, or an amount of zero.", "Multiply by ten to the mint's decimals; confirm the mint's decimals from the mint account."],
              ["Same input and output", "The pair is the token with itself.", "Pick a different output mint; this is a UI state, not a market condition."]
            ]
          } },
          { note: "Slippage tolerance is not the setting that fixes a no-route result. It changes the acceptance of a path, not the existence of one." }
        ]
      },
      {
        h2: "The cases that resolve themselves",
        blocks: [
          { p: "A token's first minutes are the most common no-route period, because a pool may exist before an aggregator has indexed it. That is time rather than configuration." },
          { ol: [
            "Reload the quote after a minute; indexing a new pool is the usual delay and it needs nothing from you.",
            "If the mint is Token-2022 with a transfer fee or a hook, expect aggregators to be slower or to exclude it; route directly through the pool that lists it.",
            "If the token just graduated from a launch venue, confirm which pool it now trades in and quote against that venue.",
            "If the pair has never traded, no amount of waiting creates a market — the token has no exit until someone provides liquidity."
          ] },
          { fine: "A token with no route is a token with no market, and that is worth knowing before spending anything on it rather than after." }
        ]
      },
      {
        h2: "What to check on the token while you wait",
        blocks: [
          { p: "The minutes spent waiting for an index are the best moment to read the mint, because nothing else is happening." },
          { ul: [
            "<b>Authorities:</b> a live mint authority can issue more supply at any time, and a live freeze authority can stop transfers.",
            "<b>Holder concentration:</b> a pool is not a holder base; a handful of wallets holding most of the supply is the shape that ends a market.",
            "<b>Liquidity state:</b> whether the position is locked or burned, and whether it can be withdrawn by one key.",
            "<b>Extensions:</b> a transfer fee or a hook changes what a route costs, and a non-transferable mint has no route by design."
          ] }
        ]
      },
      {
        h2: "What no route cannot tell you",
        blocks: [
          { p: "It says nothing about the token's safety, and a route existing says nothing either. Plenty of tokens with liquid pools are traps with good plumbing, and the absence of a route is often the only honest signal a brand-new token gives." },
          { warn: "A site that offers to \"enable routing\" for a token in exchange for an approval or a fee is not doing anything an aggregator can do. Routing is a function of pools that exist, not of permission." }
        ]
      }
    ],
    fix: {
      name: "Resolve a no-route result in four steps",
      intro: "Read the reason from the quote response, then decide whether it is the pair, the size or the request.",
      steps: [
        ["Read the reason, not the toast", "Query the quote endpoint directly or open the response in the network panel. The reason distinguishes no pool, insufficient liquidity, a non-tradable token and a malformed amount."],
        ["Confirm the mint has a pool", "Check the mint on a pool explorer. If no pool exists for the pair, no aggregator can route it and the token has no market yet."],
        ["Apply decimals and size", "Send raw amounts with the mint's decimals applied, and reduce the size until the quote returns. A quote that appears at a smaller size is a depth limit rather than a routing failure."],
        ["Route directly for special mints", "For a Token-2022 mint with a fee or a hook, quote against the pool that lists it; an aggregator that will not price the extension is not broken, it is declining."]
      ]
    },
    tools: [
      ["Glossary", "Route, price impact and decimals defined, the three things a quote response is talking about.", "/glossary/"],
      ["RugCheck panel", "Authorities, holder concentration and liquidity state for the mint you are trying to route.", "/#scanPanel"],
      ["Live token scans", "Written reads of live mints with pools and checks stated, useful when a token has no route yet.", "/scan/"],
      ["Guides", "The longer guide to aggregator routing, price impact and slippage maths.", "/guides/"]
    ],
    faq: [
      ["Why does Jupiter say it could not find any route?", "Because no path between the two mints passed its constraints. Either no pool connects them, or every pool's liquidity was too small for the amount within the impact limit, or the token is excluded from routing, or the request itself was malformed."],
      ["Does raising slippage fix a no-route error?", "No. Slippage decides whether a path's price is acceptable, not whether a path exists. If there is no pool, or the pool is far too shallow, the result stays the same at any tolerance. A smaller size or a different token is what changes it."],
      ["Why did a route appear later?", "Because aggregators index pools on their own schedule. A token's first minutes can have a pool that no router knows about yet, and a reload after a short wait usually finds it. A token whose pool never gets indexed is usually one the aggregator declines to price."],
      ["Can a token have liquidity but no route?", "Yes. Liquidity in a pool the aggregator will not price — because of an extension, a restriction or a listing policy — leaves the token routable only through that pool directly. The depth exists; the route through the aggregator does not."]
    ],
    related: ["slippage-tolerance-exceeded-6001", "pumpfun-transaction-failed", "token-2022-transfer-fee-withheld"]
  },

  /* ======================= 43 · network ======================= */
  {
    slug: "network-request-failed",
    code: "NET",
    short: "Network request failed",
    title: "Network request failed in Phantom: Failed to fetch, and what it means",
    desc: "Why a wallet or dApp shows network request failed or Failed to fetch on Solana — a dead RPC, CORS, an ad-blocker, a captive portal — and how to prove nothing was sent.",
    keywords: "network request failed phantom, failed to fetch solana, solana rpc cors error, network request failed solana wallet, fetch failed web3.js, solana dapp cannot reach rpc",
    eyebrow: "Error 43 · Network",
    h1: "Network request failed — the call never reached a node",
    lede: "This error is not from the chain at all. It means an HTTP request left the page or the wallet and did not come back: no node answered, the browser blocked the call, or the endpoint refused it before Solana was involved. That is why it has no instruction index and no program id. The good news is that it also means nothing was sent — a wallet that cannot reach a node cannot broadcast a transaction — so the state you are diagnosing is a connection rather than a balance.",
    definition: "Network request failed, or Failed to fetch in a browser, means an HTTP request to a Solana RPC endpoint did not complete, so no node processed it and no transaction was sent.",
    quick: {
      head: "A request died in transit — nothing reached a node and nothing was signed into the chain",
      lines: [
        "<b>What you see:</b> Phantom's <code>Network request failed</code>, or in a console <code>TypeError: Failed to fetch</code> from web3.js or a dApp's fetch call.",
        "<b>Three layers can fail:</b> the endpoint (down, wrong URL, rejected key), the network (offline, captive portal, VPN), the browser (CORS, mixed content, an extension blocking the domain).",
        "<b>Nothing was broadcast:</b> a send that never reached an RPC is not a pending transaction, so there is no signature to look up and no fee to worry about.",
        "<b>It repeats because it is deterministic:</b> the same blocked request fails on every retry until the layer that blocked it changes."
      ]
    },
    sections: [
      {
        h2: "The three layers and how they read",
        blocks: [
          { p: "A wallet or a dApp does not talk to Solana directly; it calls an RPC over HTTPS. That call has a DNS lookup, a TLS handshake, an HTTP request and a response — and any of those can fail for reasons that have nothing to do with the blockchain." },
          { table: {
            head: ["Layer", "Typical message", "What it points at"],
            rows: [
              ["Endpoint", "Failed to fetch, 404, 401, 403 from the RPC host", "Wrong URL, a revoked key, or a path that does not exist on that provider."],
              ["Connection", "Failed to fetch with no status, timeout", "Offline, a captive portal, a VPN that drops the host, or the provider being down."],
              ["Browser policy", "Blocked by CORS policy, mixed content warning", "The endpoint does not allow the page's origin, or an HTTPS page called an HTTP endpoint."],
              ["Client extension", "Request blocked, net::ERR_BLOCKED_BY_CLIENT", "An ad-blocker or privacy extension matched the RPC domain."]
            ]
          } },
          { note: "A RPC that answers with an error is a working connection — 429 and 504 both prove the request arrived. This error is the opposite case: no answer at all." }
        ]
      },
      {
        h2: "Proving that nothing was sent",
        blocks: [
          { p: "The difference between this error and a failed transaction is worth being certain about, because it decides whether you need to check a balance at all." },
          { ol: [
            "Open the wallet's activity list. A transaction that was sent appears there with a signature even if it later failed.",
            "If the interface offered no signature, there is nothing to look up; a send that never reached an endpoint cannot exist on chain.",
            "A network error after the wallet asked for a signature can still mean the send failed before broadcast, which the activity list settles.",
            "Do not resend blindly from a second device while the first may have succeeded — check the activity list before building a second transaction."
          ] },
          { fine: "An RPC that never answered cannot have landed a transaction, so this is the one failure in this dictionary with no on-chain cost at all." }
        ]
      },
      {
        h2: "Fixing it in the order that costs least",
        blocks: [
          { ul: [
            "<b>Reload the page</b> first: a stale service worker or a dropped connection is common and costs one tap.",
            "<b>Switch the wallet's RPC endpoint</b> if the wallet lets you choose one. A single provider's outage looks identical to a local network problem from inside the app.",
            "<b>Turn off the blocker</b> for the site and the RPC domain, then retry; if it works, allowlist the domain rather than leaving the blocker off.",
            "<b>Leave the in-app browser</b> for X or Telegram and open the link in a normal browser tab, because a webview inherits its host's restrictions.",
            "<b>Check the provider's status page</b> before changing anything else; a known outage needs waiting, not configuring."
          ] },
          { warn: "Be careful with \"custom RPC\" links from strangers. An endpoint controls what your wallet reads and can lie about balances; use the provider's own dashboard or the wallet's built-in choice." }
        ]
      },
      {
        h2: "For a dApp rather than a wallet",
        blocks: [
          { p: "If you are building the page, the error is in your client and the browser console has the detail. The three fixes that cover most cases are an endpoint that allows your origin, a fallback endpoint when the first fails, and a send path that distinguishes a transport failure from a chain failure." },
          { ul: [
            "<b>CORS is a server decision:</b> the RPC must allow the origin your page is served from; a proxy on your own domain avoids the whole issue for a static site.",
            "<b>Fallbacks are not optional:</b> one free endpoint is one outage away from a page that cannot read anything.",
            "<b>Retry only idempotent reads:</b> retrying a failed send can duplicate a transaction if the first one actually reached a node."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you anything about the chain, the token or the transaction, because no node was reached to ask. Every conclusion about the market during this error is a conclusion about the local connection." },
          { fine: "The absence of an answer is not evidence of failure on Solana; it is evidence about a request that never arrived." }
        ]
      }
    ],
    fix: {
      name: "Clear a network request failure in four steps",
      intro: "Separate the endpoint from the connection from the browser, in that order, and prove nothing was sent before retrying.",
      steps: [
        ["Check the activity list", "A transaction that reached a node has a signature there. If there is none, nothing was sent and a retry is safe; if there is one, check its status before building a second."],
        ["Test the endpoint", "Open the RPC URL in a browser tab or run a single getHealth call against it. An answer means the endpoint is alive and the block is on this side."],
        ["Remove the local blocker", "Retry with the ad-blocker off for the site, without a VPN, and outside an in-app browser. A request that works in one of those combinations names the layer that refused it."],
        ["Fall back to a working endpoint", "Switch the wallet's RPC choice or the dApp's endpoint. A provider outage is the one case where the fix is a different provider rather than a setting."]
      ]
    },
    tools: [
      ["Glossary", "RPC endpoint, slot and blockhash defined, so a transport failure is not confused with a chain failure.", "/glossary/"],
      ["Live token scans", "Static pages that read free public data once per view — the shape that works when a live socket does not.", "/scan/"],
      ["30 Telegram commands", "One answer per request through chat, a useful fallback when the browser cannot reach an endpoint.", "https://t.me/autocat_sol_ai_bot?start=web_scan"],
      ["Guides", "The longer guide to RPC endpoints, rate limits and what each transport error means.", "/guides/"]
    ],
    faq: [
      ["What does network request failed mean in Phantom?", "Phantom could not complete an HTTP request to the RPC or the service it uses. No node answered, so no transaction was sent and no balance changed. It is a connection problem between the app and a server, not a problem with your wallet or the chain."],
      ["Is it the same as a failed transaction?", "No. A failed transaction has a signature and appears in the chain's history; a network failure has neither because the request never arrived. The activity list distinguishes them in one look, which is why it is the first check before any retry."],
      ["Why does Failed to fetch appear only on one site?", "Because the request is made to a specific endpoint and that endpoint decides which origins it allows. A site served from an address the RPC does not permit is blocked by the browser's CORS rule, while another site using a different endpoint works fine."],
      ["Can an ad-blocker cause it?", "Yes. Blocklists include RPC and analytics domains, and a blocked request surfaces as a bare network failure with no status code. Allowing the site and the endpoint domain, rather than disabling the blocker entirely, is the durable fix."]
    ],
    related: ["rpc-429-rate-limit", "solana-rpc-504-gateway-timeout", "node-is-behind"]
  },

  /* ======================= 44 · network: stale node ======================= */
  {
    slug: "node-is-behind",
    code: "BEHIND",
    short: "Node is behind",
    title: "Node is behind: when the RPC you trust is the stale one",
    desc: "What a node-is-behind or node-is-unhealthy answer from a Solana RPC means, why it causes blockhash and balance errors, and how to check a slot against a second source.",
    keywords: "node is behind solana, solana rpc node is unhealthy, node is behind by slots, solana getHealth error, rpc behind by slots, solana stale rpc blockhash",
    eyebrow: "Error 44 · Network",
    h1: "Node is behind — the endpoint answered, and its answer was old",
    lede: "Solana's health check has one job: compare the node's latest slot with the cluster's and report the difference. When the gap is large the node is unhealthy, and a client using it sees the consequences everywhere — a blockhash that expires before it can be used, a balance that is a minute out of date, a transaction built against a slot that has already passed. The error is honest about being the endpoint's problem, which makes it rare among RPC errors: there is nothing to fix in the transaction, only a node to replace.",
    definition: "Node is behind is the response a Solana RPC gives getHealth when its latest processed slot lags the cluster beyond the allowed threshold, meaning it is answering from stale state and any data or blockhash it returns may be out of date.",
    quick: {
      head: "The endpoint answered from old state — replace the endpoint, do not rebuild the transaction",
      lines: [
        "<b>What you see:</b> a JSON-RPC error such as <code>Node is behind by N slots</code>, or an unhealthy status from a health check, from a wallet or a script.",
        "<b>How it is measured:</b> the node's highest processed slot is compared with the cluster's; a gap beyond the threshold makes the node unhealthy.",
        "<b>What it causes downstream:</b> blockhashes that are already near expiry, balances that lag, and simulation results that disagree with what you see elsewhere.",
        "<b>One endpoint, one answer:</b> a load-balanced provider can route you to a lagging node and a healthy one in alternating requests, which looks like intermittent corruption."
      ]
    },
    sections: [
      {
        h2: "What the health check compares",
        blocks: [
          { p: "Solana produces a slot roughly every 400 milliseconds, and every node processes them at its own pace. A node that is catching up after an outage, or one that is overloaded, falls behind the cluster's head. The health check compares the node's highest slot with the cluster's and returns an error once the difference exceeds a threshold." },
          { p: "That threshold is a judgement about when stale data becomes misleading rather than a technical limit. A node a few slots behind is normal; one behind by thousands is serving state that is minutes old." },
          { ul: [
            "<b>Behind is not down.</b> The node answers every request; its answers are just old, which is worse in some ways because nothing fails loudly.",
            "<b>Load balancing hides it.</b> Two backend nodes behind one hostname, one healthy and one not, gives alternating correct and stale answers.",
            "<b>Recovery after an outage</b> is the usual cause: a provider that went down returns to service behind and catches up over tens of minutes."
          ] }
        ]
      },
      {
        h2: "The errors it produces elsewhere",
        blocks: [
          { table: {
            head: ["What you see", "Why the lag causes it", "What to check"],
            rows: [
              ["Blockhash not found", "A blockhash fetched from a stale node is already past the usable window when the transaction is sent to a current one.", "Fetch the blockhash from a node you have health-checked, or from the same endpoint that will send."],
              ["A balance that disagrees with an explorer", "The node's account state is older than the head.", "Compare the slot the answer came from; a stale node names an older slot."],
              ["A simulation that fails on accounts that exist", "The node has not yet processed the slot that created them.", "Simulate against a healthy endpoint, then send through the same one."],
              ["Intermittent successes", "Requests alternate between a healthy and a lagging backend.", "Pin a single endpoint, or move provider."]
            ]
          } },
          { note: "This is why a blockhash error can be somebody else's fault: the transaction is correct and the hash was already old when it arrived." }
        ]
      },
      {
        h2: "Checking a node in one call",
        blocks: [
          { p: "The health check is a single request and needs no key on a public endpoint, which makes it the cheapest diagnostic in the set." },
          { ol: [
            "Call getHealth on the endpoint and read whether it returns ok or an error naming a slot gap.",
            "Call getSlot on the same endpoint and compare it with a second provider's; a difference of a few slots is normal and a difference of thousands is not.",
            "If the endpoint is behind, stop using it for sends: a transaction built on stale state is a transaction that will fail for a reason that looks unrelated.",
            "Record which endpoint produced which number when you report a problem to a provider; a slot comparison is the evidence they need."
          ] },
          { fine: "A wallet that lets you choose an endpoint is also a wallet that lets you escape a lagging one, and doing so takes fewer steps than rebuilding a transaction." }
        ]
      },
      {
        h2: "When a provider is the problem rather than a node",
        blocks: [
          { p: "Free public endpoints are shared by everyone using them, and a busy period can leave them behind more often than a paid tier. That is a capacity property rather than a fault, and it is worth knowing when a free endpoint works all morning and fails all evening." },
          { ul: [
            "<b>Rate limits and lag are different:</b> a 429 means too many requests, a health error means the node itself is behind. One is solved by slowing down, the other by moving.",
            "<b>A 504 is also different:</b> the edge waited on its own node. A health error is the node telling you the answer will be old before it gives it.",
            "<b>Two endpoints are a design requirement</b> for anything that runs unattended, because a single endpoint is a single point of stale truth."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It says the node is behind, not by how much time in human terms, and not which of the other results you received were stale. If a batch of reads straddled the moment the node caught up, some answers are older than others and only their slots say which." },
          { warn: "A balance read from a lagging node can show funds that have already moved. Before acting on a large balance change, confirm it on a second endpoint or an explorer rather than trusting one stale answer." }
        ]
      }
    ],
    fix: {
      name: "Handle a stale node in four steps",
      intro: "Confirm the lag with two slots, then move the endpoint rather than adjusting anything about the transaction.",
      steps: [
        ["Ask the node how it feels", "Call getHealth against the endpoint. A slot-gap error is the node's own admission, and it settles whether the problem is here or on your side."],
        ["Compare slots across two providers", "Call getSlot on the suspect endpoint and on a second one. A gap of thousands of slots means the first is not usable for sends."],
        ["Move the endpoint", "Switch the wallet's or the app's RPC choice to a healthy provider, then rebuild the transaction so the blockhash comes from the node that will send it."],
        ["Retry only after the move", "Rebuilding against a stale endpoint reproduces the same blockhash and the same failure. The order is endpoint first, transaction second."]
      ]
    },
    tools: [
      ["Glossary", "Slot, RPC endpoint and blockhash defined, the three numbers a health check is comparing.", "/glossary/"],
      ["30 Telegram commands", "Ask for one number at a time from chat, useful when a browser endpoint is the thing that is lagging.", "https://t.me/autocat_sol_ai_bot?start=web_scan"],
      ["Wallet X-ray", "A wallet's recent transactions, so a balance that disagrees with an explorer can be checked against what actually landed.", "/#scanPanel"],
      ["Guides", "The longer guide to RPC endpoints, slots and how state is read from a cluster that is always moving.", "/guides/"]
    ],
    faq: [
      ["What does node is behind mean on Solana?", "The RPC's highest processed slot lags the cluster's by more than the health threshold, so its answers are old. Nothing is wrong with your request; the node is catching up or overloaded, and the fix is a different endpoint."],
      ["Why do I get blockhash not found when the node is behind?", "Because the blockhash came from a stale node and was already past its usable window when a current node received it. The transaction is correctly built and the hash is genuinely old, which is why rebuilding against a healthy endpoint is the fix."],
      ["Does a health error mean the endpoint is down?", "No, it means the endpoint is answering with old state. That is often worse, because requests succeed and the data is quietly out of date rather than failing. Check the slot rather than assuming an answer is current."],
      ["Is a paid endpoint always healthy?", "No, but a dedicated one is less likely to fall behind during busy periods because it is not sharing capacity with every user of a free tier. Two providers rather than one is the reliable pattern, whatever the tier."]
    ],
    related: ["blockhash-not-found-expired", "solana-rpc-504-gateway-timeout", "rpc-403-forbidden"]
  },

  /* ======================= 45 · network: forbidden ======================= */
  {
    slug: "rpc-403-forbidden",
    code: "403",
    short: "403 Forbidden",
    title: "403 Forbidden from a Solana RPC: the key, the domain or the block",
    desc: "Why a Solana RPC returns 403 Forbidden — a missing or revoked key, a wrong network path, a domain allowlist, a region block — and how to tell it from a 429.",
    keywords: "solana rpc 403 forbidden, rpc 403 error solana, helius 403, quicknode 403, solana rpc access denied, rpc key invalid forbidden, solana rpc blocked request",
    eyebrow: "Error 45 · Network",
    h1: "403 Forbidden — the request was understood and refused",
    lede: "A 403 is an answer, not a silence: the endpoint received the request, decided the caller was not allowed, and said so. That makes it a different family from a 429, which asks you to slow down, and from a 504, which means the provider's own node did not answer in time. A 403 is about identity and permission — a key that is missing, revoked or for another network, an origin the provider does not allow, a region it does not serve, or a path that does not exist on that host.",
    definition: "A 403 Forbidden from a Solana RPC means the provider refused the request before processing it: the API key, the origin, the region or the endpoint path was not acceptable, so no node was asked anything.",
    quick: {
      head: "The endpoint refused you — fix the credential or the origin, not the transaction",
      lines: [
        "<b>What you see:</b> an HTTP 403 in the network panel or in a wallet's error, often with a provider-specific message such as access forbidden or invalid API key.",
        "<b>403 is permission, 429 is pace:</b> the first will never pass by retrying, the second will pass after waiting.",
        "<b>The four usual causes:</b> a missing key, a key revoked or rotated, a key for another network, and a domain or region the provider does not allow.",
        "<b>No transaction was sent,</b> so there is nothing on chain to look up and no fee to worry about."
      ]
    },
    sections: [
      {
        h2: "Where the refusal happens",
        blocks: [
          { p: "Managed RPC providers put an authentication and policy layer in front of their nodes: an edge that checks the key, the origin header, the region and the path, and only then forwards to a node. That edge returns the 403, which is why the response has no chain data in it and why the error names no slot." },
          { p: "Two consequences follow. First, the request never reached Solana, so nothing about the chain is in question. Second, the reason is in the response headers and body rather than in the logs, which is where to read it." },
          { ul: [
            "<b>Keys are per network.</b> A mainnet key on a devnet path is a mismatch and is refused, and the reverse is too.",
            "<b>Keys are per host.</b> A key issued for one provider's domain does not work on another's, however similar the URL looks.",
            "<b>Keys are per project</b> and can be rotated, so a key that worked last month can be revoked today without any change on your side."
          ] }
        ]
      },
      {
        h2: "The causes in order of frequency",
        blocks: [
          { table: {
            head: ["Cause", "What the response usually says", "What to do"],
            rows: [
              ["No key at all", "Access forbidden, or 401 on providers that separate the two", "Add the key to the URL or the header in the form the provider documents."],
              ["Revoked or rotated key", "Invalid API key, project not found", "Issue a new key in the provider dashboard and replace it wherever the old one is embedded."],
              ["Wrong network path", "Forbidden on a path that looks right", "Check the network segment of the URL: mainnet, devnet and testnet are different hosts or paths."],
              ["Origin not allowed", "Forbidden only from a browser, fine from curl", "Add the site's origin to the provider's allowlist, or proxy through your own domain."],
              ["Region blocked", "Forbidden with no detail at all", "Use a provider or a region that serves your location; a sanctioned region will not pass on retry."],
              ["Path or method not available", "Forbidden or 404 on one method", "Some providers disable heavy methods such as getProgramAccounts on lower tiers."]
            ]
          } },
          { note: "The same request from curl and from a browser can return different results, and that difference is the allowlist rather than the key. When curl works and the page does not, the origin is the answer." }
        ]
      },
      {
        h2: "Telling 403 from its neighbours",
        blocks: [
          { p: "Four statuses cover almost every RPC failure, and each one has a different fix. Reading the number rather than the message saves the most time." },
          { ul: [
            "<b>403</b> — identity or origin refused. Retrying changes nothing.",
            "<b>429</b> — too many requests. Backoff works, and the limit may be per second or per month.",
            "<b>504</b> — the edge waited on its own node. The operation may still have completed.",
            "<b>401</b> — authentication missing, on providers that distinguish it from a forbidden resource."
          ] },
          { fine: "A provider's free tier can return 403 for a method rather than for the key, which is why a page that reads one endpoint cleanly can fail on a single heavy call." }
        ]
      },
      {
        h2: "If it is your site rather than your wallet",
        blocks: [
          { p: "A browser sends an Origin header that a server-side script does not, so a key that works in a terminal can fail in a page. That is the single most common 403 for a static site, and the fix is configuration rather than code." },
          { ol: [
            "Reproduce with curl from a machine that is not the browser. If curl succeeds, the request is fine and the origin is the difference.",
            "Add the site's exact origin to the provider's allowlist, including scheme and any subdomain you serve from.",
            "Use a server-side proxy if the provider will not allowlist a static site; the key then stays out of the page as well.",
            "Confirm the network and the method in the same test call, because a wrong network path fails even with a perfect key."
          ] },
          { warn: "A key embedded in a public page is a key anyone can read. Allowlisting the origin limits the damage; a proxy is what actually keeps the key out of the JavaScript bundle." }
        ]
      },
      {
        h2: "What a 403 cannot tell you",
        blocks: [
          { p: "It says nothing about the chain, the token or the account you asked about, because the request was refused before any node saw it. Any conclusion about the market drawn from a 403 is a conclusion about a credential." },
          { fine: "A 403 is a clean failure: the request was refused, nothing was sent and nothing was spent. The cost is the time it takes to find which of the six causes applies." }
        ]
      }
    ],
    fix: {
      name: "Clear a 403 from an RPC in four steps",
      intro: "Reproduce outside the browser, confirm the key and the network, then fix the origin or the tier",
      steps: [
        ["Reproduce with curl", "Send the same call from a terminal. Success there and failure in the browser isolates the Origin header; failure in both isolates the key or the path."],
        ["Check the key and the network", "Confirm the key exists in the dashboard, was not rotated, and belongs to the network in the URL. A mainnet key on a devnet path is refused just as firmly as a missing one."],
        ["Fix the allowlist or the tier", "Add the site's origin if the provider gates on it, and check whether the failing method is one the tier permits. Heavy account scans are often the first to go."],
        ["Keep the key out of the page", "Move the call behind a small proxy so the key is not shipped to every visitor. An allowlist limits abuse; a proxy prevents the leak."]
      ]
    },
    tools: [
      ["Glossary", "RPC endpoint and API key defined, with what each layer in front of a node does.", "/glossary/"],
      ["Live token scans", "Static pages that read free public data once per view, the pattern that needs no key and no origin allowlist.", "/scan/"],
      ["30 Telegram commands", "A chat interface that asks a provider once per request, useful when a browser key is the problem.", "https://t.me/autocat_sol_ai_bot?start=web_scan"],
      ["Guides", "The longer guide to endpoints, keys and the HTTP errors an RPC returns.", "/guides/"]
    ],
    faq: [
      ["Why does my Solana RPC return 403 Forbidden?", "The provider's edge refused the request before any node processed it: a missing, revoked or wrong-network key, an origin it does not allow, a region it does not serve, or a method its tier disables. It is a permission answer, so retrying the same request cannot change it."],
      ["How is 403 different from 429?", "429 means the provider counted your requests and asked you to slow down; waiting and backing off fixes it. 403 means the request itself was not acceptable, so no amount of waiting helps until the key, origin or path changes."],
      ["Why does it fail in the browser but work from a terminal?", "Because a browser sends an Origin header and a terminal call does not. Providers that gate on origin allowlist only the sites registered in their dashboard, so an unregistered page is refused even with a valid key."],
      ["Does a 403 mean my wallet is blocked?", "No. The refusal is about the endpoint and the request, not about an account on chain. No transaction was sent and no state changed; switching the endpoint or fixing the key is the entire fix."]
    ],
    related: ["rpc-429-rate-limit", "network-request-failed", "node-is-behind"]
  },
  /* ======================= 46 · network: durable nonce ======================= */
  {
    slug: "transaction-expired-nonce",
    code: "NONCE",
    short: "Nonce used",
    title: "Nonce has already been used: durable nonce transactions are one-shot",
    desc: "Why a durable nonce transaction fails with an expired nonce — two transactions on one nonce, an advanced account, the wrong authority — and how to build a safe signed batch.",
    keywords: "nonce has already been used solana, durable nonce error, TransactionExpiredNonceInvalidError, advance nonce account, solana nonce expired, offline transaction nonce",
    eyebrow: "Error 46 · Durable nonce",
    h1: "A used nonce — the transaction was valid once, and that once has passed",
    lede: "A durable nonce replaces the blockhash with a stored value that does not expire, which is how a transaction can be signed on one machine and sent days later. The price of that is a rule: each nonce is consumed by a successful transaction, so two transactions built on the same nonce cannot both land. The second one fails, and if the nonce account was advanced by something else — a settlement, a retry, a recovery tool — a transaction you hold never had a chance.",
    definition: "A used-nonce failure means the durable nonce in the transaction is no longer the value stored in the nonce account: another transaction consumed it, so this one is rejected rather than aged out.",
    quick: {
      head: "The nonce moved forward without this transaction — one nonce, one landing",
      lines: [
        "<b>What you see:</b> a rejection naming the nonce or the nonce account, or <code>TransactionExpiredNonceInvalidError</code> from web3.js, on a transaction that was signed correctly.",
        "<b>A nonce is a counter,</b> not a timestamp. It has no expiry window; it has exactly one use, and the account's stored value is the proof.",
        "<b>The usual cause is a copy:</b> two transactions built from the same nonce account at the same value, or a retry of one that already landed.",
        "<b>Reading fixes it:</b> the nonce account's current value is public, and a transaction built on that value is the only one that can land next."
      ]
    },
    sections: [
      {
        h2: "How a durable nonce replaces a blockhash",
        blocks: [
          { p: "A normal transaction carries a recent blockhash and stays valid for roughly a minute. A durable nonce transaction carries a value stored in a nonce account instead, and the first instruction advances that account, publishing the next value. The result is a transaction with no time limit, which is what allows a signature collected offline to be valid whenever it is finally sent." },
          { p: "The synchronisation is the whole safety mechanism. Two transactions using the same stored value would both be valid, so the runtime accepts the first and rejects the second — the account has already moved on. That rejection is this error." },
          { ul: [
            "<b>Advance is an instruction,</b> not a side effect: the transaction must include it before the work, and it must come from the nonce account's authority.",
            "<b>The authority is a key,</b> so anyone holding it can advance the nonce and invalidate your pending transaction.",
            "<b>The stored value is readable,</b> which makes the correct nonce knowable at any moment rather than guessable."
          ] }
        ]
      },
      {
        h2: "The ways a nonce gets consumed",
        blocks: [
          { table: {
            head: ["Cause", "What happened", "Fix"],
            rows: [
              ["Two transactions built on one nonce", "The first landed, the second is now invalid.", "Read the current nonce before building each transaction; never reuse a stored value for a second send."],
              ["A retry after a timeout", "The first send actually landed, so the retry is a second transaction on a spent nonce.", "Check the signature status before retrying; a nonce makes a duplicate send look like an expiry rather than a double spend."],
              ["Another party advanced the nonce", "A settlement service, a recovery tool or a second signer moved it on.", "Treat the nonce account's value as shared state and re-read it before signing."],
              ["The wrong nonce account", "The transaction points at an account that is not the one you think.", "Confirm the account's authority and stored value; a valid nonce on a different account does not help."],
              ["The authority signed twice in a batch", "Two presigned payloads were created from one advance.", "Advance once per payload and keep a ledger of which value each payload was signed with."]
            ]
          } },
          { note: "A durable nonce does not make a transaction idempotent. It makes it valid indefinitely and single-use, which is a different promise and a stricter one." }
        ]
      },
      {
        h2: "Building a presigned transaction correctly",
        blocks: [
          { p: "The workflow is: read the nonce account's value, build the transaction with the advance instruction first and that value as the blockhash, sign, deliver. Each of those steps can go wrong in a way that looks like this error later." },
          { ol: [
            "Read the nonce account and record its current value and authority; do not reuse a value from memory or from an earlier file.",
            "Build the transaction with the advance instruction first, the stored value as the blockhash, and the maximum blockheight set for a durable nonce.",
            "Sign once and store the signature alongside the nonce value so you can tell which payloads share a nonce.",
            "Before sending any payload, check its signature's status; a payload that already landed is the most common reason a second one fails."
          ] },
          { fine: "One nonce, one payload. If a batch needs five payloads, it needs five advances and a bookkeeping of which value each one used." }
        ]
      },
      {
        h2: "When the transaction is not yours",
        blocks: [
          { p: "If a service hands you a durable nonce transaction to sign, the same rules apply and the risk moves: whoever holds the nonce authority can invalidate it, and whoever sees the signed payload can land it without you." },
          { warn: "A signed durable nonce transaction is a bearer instrument — anyone who has the bytes can submit them. Treat a payload you have signed but not sent as a live transfer, not as a draft." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It does not say whether the transaction that consumed the nonce was yours, who sent it, or whether the value you built against was already stale when you signed. The nonce account's history and the consumed signature answer those, and both require looking rather than reasoning." },
          { fine: "Nothing was spent: a transaction rejected on a spent nonce never executed, so its fee was not charged and no instruction ran." }
        ]
      }
    ],
    fix: {
      name: "Clear a used nonce in four steps",
      intro: "Read the current nonce, check whether the last payload landed, then build exactly one transaction on the value you read.",
      steps: [
        ["Read the nonce account", "The stored value and its authority are public. The value you read now is the only one a new transaction can use."],
        ["Check the previous payload", "Look up the signature of the transaction you already held. If it landed, the nonce worked as designed and no retry is needed; if it never landed, the nonce was consumed elsewhere."],
        ["Confirm the authority", "Verify that your signer is the nonce account's authority and that the transaction references the right nonce account. A valid value from a different account is still the wrong nonce."],
        ["Rebuild one payload per nonce", "Build with the advance instruction first and the value you just read, sign, and send once. For a batch, advance and rebuild per payload rather than cloning one."]
      ]
    },
    tools: [
      ["Glossary", "Nonce, blockhash and authority defined, with why one expires and the other does not.", "/glossary/"],
      ["Wallet X-ray", "A wallet's recent sends, the fastest way to see whether an earlier payload landed before building another.", "/#scanPanel"],
      ["Pre-trade 8-point gate", "The checks worth running before you sign a transaction you cannot send immediately.", "/#scanPanel"],
      ["Guides", "The longer guide to transaction lifetimes, blockhashes and durable nonces.", "/guides/"]
    ],
    faq: [
      ["What does nonce has already been used mean?", "The durable nonce in your transaction is no longer the value stored in the nonce account, because another transaction consumed it. A nonce is single-use: the account holds the next value, and only a transaction built on that value can land."],
      ["Does a durable nonce transaction expire?", "Not by time — that is the whole point. It becomes invalid when the nonce is consumed, which happens when a transaction using it succeeds or when the account's authority advances it. A payload can sit for a week and still be valid, as long as the value is untouched."],
      ["Why did the second of two identical transactions fail?", "Because both were built on the same nonce value and only one can consume it. The first landed, the second was rejected with this error. Build each payload from a fresh read of the nonce account, and give each its own advance."],
      ["Is a signed but unsent nonce transaction safe to keep?", "It is not a draft. Anyone holding the signed bytes can submit them, and they stay valid until the nonce moves. Keep a signed payload as you would keep a signed cheque, and treat its nonce value as spent from the moment it exists."]
    ],
    related: ["blockhash-not-found-expired", "transaction-not-confirmed", "send-transaction-error"]
  },

  /* ======================= 47 · wallet ======================= */
  {
    slug: "wallet-not-ready-error",
    code: "WNR",
    short: "WalletNotReadyError",
    title: "WalletNotReadyError: the wallet is not installed in this browser",
    desc: "Why a Solana site throws WalletNotReadyError even though the wallet is on your phone — extension missing, wrong browser, an in-app webview — and what actually connects.",
    keywords: "walletnotreadyerror, wallet not ready error solana, wallet adapter not installed, phantom not detected browser, solana connect wallet error, wallet not ready mobile",
    eyebrow: "Error 47 · Wallet",
    h1: "WalletNotReadyError — there is nothing in this browser to connect to",
    lede: "This error comes from the site's wallet adapter, not from the wallet: the adapter looked for the provider object a wallet injects into the page, found none, and refused to open a connection. The wallet on your phone is irrelevant to that search, which is why the error is so often reported by someone holding a wallet. It appears when the extension is not installed in this browser, when a mobile in-app browser has no extensions at all, when the page loaded before the extension did, or when two wallets are competing for the same slot.",
    definition: "WalletNotReadyError is thrown by a Solana wallet adapter when the wallet it was asked to connect is not available in the current page — no extension, no injected provider, or a provider that had not loaded yet.",
    quick: {
      head: "The browser has no provider for that wallet — the wallet app on your phone cannot help",
      lines: [
        "<b>What you see:</b> a connect button that does nothing, or <code>WalletNotReadyError</code> in the console of a site that lists Phantom, Solflare or Backpack.",
        "<b>It is a detection result,</b> not a permission: the adapter checks for an injected object and stops when there is none. Nothing was requested from you, so nothing was refused.",
        "<b>In-app browsers have no extensions,</b> so a link opened inside X, Telegram or Discord cannot connect a browser wallet, however many wallets are installed.",
        "<b>A reload often fixes it</b> when the extension loaded after the page, which is the one case where nothing needs installing."
      ]
    },
    sections: [
      {
        h2: "What the adapter is looking for",
        blocks: [
          { p: "A browser wallet works by injecting an object into every page. The adapter's job is to notice it, expose it as a connect option and hand the site a public key when asked. If the object is absent, the adapter has nothing to call, and that absence is the error." },
          { p: "Nothing about the wallet's contents matters at this stage. Balances, accounts and networks are all behind the connection, and the connection cannot start without a provider in the page." },
          { ul: [
            "<b>Detection is per page load.</b> An extension installed while a tab is open is not seen by that tab until it reloads.",
            "<b>Some wallets only inject on demand,</b> so a site that checks too early sees nothing; the adapter's built-in discovery handles this, a hard-coded check does not.",
            "<b>A mobile browser can still work</b> through a deeplink or WalletConnect, which is a different connection path rather than a provider in the page."
          ] }
        ]
      },
      {
        h2: "The situations that produce it",
        blocks: [
          { table: {
            head: ["Situation", "Why the provider is missing", "What to do"],
            rows: [
              ["Desktop without the extension", "No wallet installed in that browser profile.", "Install it for that browser and reload; a second browser profile is a separate environment."],
              ["A link opened inside X or Telegram", "A webview has no extensions and usually no deeplink handling.", "Copy the address into a normal browser tab, or use the wallet's own in-app browser."],
              ["Firefox on Android", "Extensions of this kind are not supported in that browser.", "Use a wallet's own app with WalletConnect, or a browser that supports the wallet."],
              ["Two wallets on one page", "Both inject, one wins the slot, and the adapter asked for the other.", "Disable one extension, or choose the wallet in the site's list rather than letting it auto-detect."],
              ["Extension updated mid-session", "The old provider object was invalidated.", "Reload the page; the new extension injects a fresh provider."]
            ]
          } },
          { note: "A site that lists a wallet it cannot detect is not broken: the list is the same for everyone, and the adapter disables what is not present." }
        ]
      },
      {
        h2: "The mobile answer, which is not a browser extension",
        blocks: [
          { p: "On a phone the wallet is an app, and a website connects to it either through a deeplink that brings the app forward or through a relay protocol such as WalletConnect. Neither needs a provider injected into the page, which is why a site can work on mobile and still throw this error on desktop — and the reverse." },
          { ol: [
            "Prefer opening the site in a normal mobile browser and letting it offer a deeplink to the app, rather than inside a social app's webview.",
            "If the site offers WalletConnect, scan its QR with the wallet's own scanner; that path bypasses extension detection entirely.",
            "For a desktop, copy the WalletConnect link into the wallet app if it supports it, instead of hunting for a browser the extension supports.",
            "If a wallet's in-app browser offers the page, using it is the shortest mobile path: the app is already the provider."
          ] },
          { warn: "Never enter a seed phrase into a site to 'enable' a wallet connection. No legitimate connection needs it, and this error is a detection result that a seed phrase cannot change." }
        ]
      },
      {
        h2: "If you are building the page",
        blocks: [
          { ul: [
            "<b>Use the adapter's detection</b> rather than reading <code>window.phantom</code> directly, so a wallet that injects late is still found.",
            "<b>Catch this error and show a per-wallet message</b> with a link to install, instead of a generic failure; users read the difference between not installed and refused.",
            "<b>Offer a mobile path</b> — deeplink or WalletConnect — because a browser-only integration leaves every phone user at an error.",
            "<b>Re-check after a reload or a visibility change,</b> since a returning user may have installed the wallet in another tab."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It says nothing about your accounts, your balance or the site's intentions, because no connection exists to ask. It also cannot tell you whether the site is safe; a site that cannot detect a wallet has not been evaluated at all." },
          { fine: "The reassuring part: nothing was signed and nothing was shared. A missing provider is the state before any permission request." }
        ]
      }
    ],
    fix: {
      name: "Clear WalletNotReadyError in four steps",
      intro: "Get a provider into the page, or take a connection path that does not need one.",
      steps: [
        ["Reload the page", "The most common case is an extension that loaded after the page. A reload lets the adapter see the provider and costs one tap."],
        ["Confirm the wallet is installed here", "Check the browser's extension list for the wallet you chose. A different browser or a second profile is a separate environment with nothing installed."],
        ["Leave the in-app browser", "Open the site's address in a normal browser tab or in the wallet's own in-app browser. A webview inside a social app cannot host a browser-extension wallet."],
        ["Use the mobile path", "On a phone, connect through the wallet app's deeplink or WalletConnect. That path does not depend on a provider being injected into the page."]
      ]
    },
    tools: [
      ["Glossary", "Wallet, provider and signature defined, with what a connection actually asks for.", "/glossary/"],
      ["1-click bookmarklet", "A scan that opens from a bookmark with an address filled in — no wallet, no connection, no extension.", "/bookmarklet.html"],
      ["Chrome extension v1.0", "A 46 KB extension that finds the token address in the tab you are on; useful when a wallet cannot connect.", "https://github.com/ij8055563-wq/auto-cat/releases/tag/ext-v1.0"],
      ["Guides", "The longer guide to connecting a wallet and what a connection does and does not share.", "/guides/"]
    ],
    faq: [
      ["What does WalletNotReadyError mean?", "The site's wallet adapter could not find the wallet's provider in the page, so it had nothing to open a connection with. It is a detection result, not a refusal: nothing was requested from you and nothing was shared."],
      ["Why does it fail when Phantom is installed on my phone?", "Because a browser page connects to an extension in that browser, not to an app on the phone. On mobile the connection has to go through a deeplink or WalletConnect, and an in-app browser inside a social app can do neither reliably."],
      ["Why does the site show the wallet in its list if it cannot connect?", "Because the list is static and the adapter disables what it cannot detect. That is why the error appears when you press a wallet the page does not have, rather than the site failing to load."],
      ["Does reconnecting ever expose my funds?", "No. A connection shares a public address at most; it cannot move anything without a signature you approve. The risk is in what you sign afterwards, not in the connection, and this error stops before even that."]
    ],
    related: ["wallet-not-connected-error", "wallet-sign-transaction-error", "network-request-failed"]
  },

  /* ======================= 48 · anchor: space ======================= */
  {
    slug: "anchor-error-account-space-2019",
    code: "2019",
    short: "ConstraintSpace",
    title: "AnchorError 2019 ConstraintSpace: the account is the wrong size",
    desc: "What AnchorError 2019 ConstraintSpace means — a declared space that does not match the account, a struct that grew, a realloc that never ran — and how to size an account once.",
    keywords: "anchor 2019, ConstraintSpace anchor, AnchorError space constraint violated, anchor account space error, anchor account size mismatch, anchor realloc space, solana account space too small",
    eyebrow: "Error 48 · Anchor",
    h1: "AnchorError 2019 ConstraintSpace — the declaration and the bytes disagree",
    lede: "Anchor lets an instruction declare how many bytes an account should occupy. The runtime check behind this error compares that declaration with the account's actual length, and 2019 means they differ. In practice it is one of three things: a struct gained a field and the space constant was not updated, an initialisation computed its size without the eight-byte discriminator, or an account was expected to have been reallocated by an earlier instruction and was not.",
    definition: "AnchorError 2019 ConstraintSpace means an account's actual data length does not match the space an Anchor constraint declares for it, so the instruction is rejected before it can read or write the account.",
    quick: {
      head: "The declared size and the account's length differ — count the bytes, including the discriminator",
      lines: [
        "<b>What you see:</b> <code>AnchorError ... Error Code: ConstraintSpace. Error Number: 2019. Error Message: A space constraint was violated.</code>",
        "<b>Eight bytes are easy to forget:</b> every Anchor account starts with an eight-byte discriminator, so a struct of 40 bytes needs 48 plus any length prefix.",
        "<b>It is a length check,</b> not a data check: the account's contents are not examined, only its size against the declaration.",
        "<b>Growing a struct breaks old accounts:</b> existing accounts keep their old length, so a new field needs a migration rather than a redeploy."
      ]
    },
    sections: [
      {
        h2: "What the constraint compares",
        blocks: [
          { p: "An Anchor account type has a known serialized size. The framework exposes that as a constant, and an instruction that creates an account asks the System program for exactly that many bytes. A constraint can also assert the size of an account that already exists, and that assertion is what fails here." },
          { p: "The comparison is between the declaration and the account's length field, so the error is precise in one sense — the numbers differ — and unhelpful in another, since it prints neither of them." },
          { ul: [
            "<b>Discriminator:</b> eight bytes at the front that identify the account type; they count toward the length and are not part of your struct.",
            "<b>Dynamic fields:</b> a <code>String</code> or <code>Vec</code> stores a four-byte length plus its bytes, so the size depends on the content, not just the type.",
            "<b>Realloc:</b> an account can be resized later, and the constraint after that resize passes while the same constraint before it fails."
          ] }
        ]
      },
      {
        h2: "The three ways it happens",
        blocks: [
          { table: {
            head: ["Cause", "How it looks", "Fix"],
            rows: [
              ["A field was added without updating space", "Creation fails for every new account after a deploy.", "Recompute the space constant from the struct and add the discriminator; a helper that serialises a default instance gives the exact number."],
              ["The discriminator was left out", "The account is eight bytes short and creation fails immediately.", "Add eight to the computed size; the framework needs room for the type tag before your data."],
              ["An old account never migrated", "Existing accounts work until a constraint checks their new expected size.", "Add a migration that reallocs and re-serialises, or accept both sizes in the constraint during a transition."],
              ["A dynamic field exceeded the reserved space", "Creation succeeds for small content and fails later, or a write is rejected.", "Reserve a maximum rather than an exact size, and enforce the limit in the instruction that writes."]
            ]
          } },
          { note: "This is the Anchor cousin of <code>AccountNotInitialized</code>: 3012 means the account has no data, 2019 means it has data of the wrong length." }
        ]
      },
      {
        h2: "Computing a size you can trust",
        blocks: [
          { p: "Guessing at a size is where this error comes from, and the framework already knows the answer if you ask it rather than counting fields in your head." },
          { ol: [
            "Serialize a default instance and add eight bytes; that number is the account's minimum, and it is what the serialiser will actually write.",
            "For a dynamic field, choose a maximum and reserve it, and write a check that refuses content beyond it — a reserved size is a promise the program has to keep.",
            "Print both numbers when debugging: the space you requested and the length the account ended up with. The difference is usually exactly eight.",
            "If the account already exists at the wrong size, plan a realloc-plus-migrate instruction rather than a redeploy that strands it."
          ] },
          { fine: "An account created at the wrong size is not recoverable by retrying: the bytes are already on chain and only a migration can change them." }
        ]
      },
      {
        h2: "Why it shows up after an upgrade",
        blocks: [
          { p: "A program upgrade changes the code but not the accounts it already owns. Every account created before the upgrade keeps its length, so a constraint that expects the new size fails for the old ones while new accounts work — a split that looks like a bug in one cluster and not another." },
          { ul: [
            "<b>Version the account,</b> with a field that says which layout it holds, so one program can serve both during a migration.",
            "<b>Migrate in place:</b> a realloc plus a re-serialise keeps the address, which matters because other accounts may hold it as a key.",
            "<b>Do not relax the constraint permanently</b> to paper over the gap; accept both sizes explicitly and remove the exception when the migration is done."
          ] }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It reports a size disagreement and nothing else: not whether the contents are valid, not which side is wrong, and not whether the account was ever initialised properly. A correct size with the wrong data fails somewhere else." },
          { fine: "Renaming the constant and reusing it in both places is the durable fix; a literal number in two files is how this error comes back a year later." }
        ]
      }
    ],
    fix: {
      name: "Clear ConstraintSpace in four steps",
      intro: "Compare the declared space with the account's actual length, then fix the number or migrate the account.",
      steps: [
        ["Print both numbers", "Log the space the instruction requested and the length the account has. The difference is the whole diagnosis, and it is usually eight bytes or one field."],
        ["Compute from the type", "Serialize a default instance and add eight for the discriminator. Replace hand-counted literals with that value so the declaration and the layout cannot drift."],
        ["Reserve for dynamic fields", "Choose a maximum for strings and vectors, reserve it at creation and enforce it on every write, so the account never needs to grow."],
        ["Migrate existing accounts", "For accounts already on chain at the old size, add a realloc and re-serialise instruction, accept both sizes during the transition, and keep the address unchanged."]
      ]
    },
    tools: [
      ["Glossary", "Account, rent and discriminator defined, the three facts this constraint is about.", "/glossary/"],
      ["Pre-trade 8-point gate", "The account-level checks worth running before a dApp transaction fails on a size you did not choose.", "/#scanPanel"],
      ["RugCheck panel", "Mint authorities and extensions, so a program-side size error is not blamed on the token it touches.", "/#scanPanel"],
      ["Guides", "The longer guide to Anchor account layouts and the constraints that check them.", "/guides/"]
    ],
    faq: [
      ["What is AnchorError 2019?", "ConstraintSpace: an account's data length does not match the space an Anchor constraint declares. The framework compares the declaration with the account's actual size and rejects the instruction. It prints neither number, so the check is a quick print of both."],
      ["Why is my account eight bytes short?", "Because every Anchor account begins with an eight-byte discriminator that identifies its type, and that space has to be reserved on top of the struct's serialized size. A size computed from the struct alone is short by exactly that tag."],
      ["Can I fix it by deleting and recreating the account?", "Only if nothing references its address. If other accounts or clients treat it as a key, the address has to survive, which means reallocating and re-serialising in place rather than creating a new account."],
      ["Does this error cost anything?", "Only the fee of a transaction that landed. The constraint runs before the instruction body, so no data was written. A simulation reproduces it for free, which is how most of these are found during development."]
    ],
    related: ["account-not-initialized", "invalid-account-data", "account-already-in-use"]
  },

  /* ======================= 49 · runtime: CPI depth ======================= */
  {
    slug: "call-depth-exceeded",
    code: "CPI",
    short: "Call depth",
    title: "Exceeded maximum call depth: the CPI limit is four levels deep",
    desc: "Why Solana returns exceeded maximum call depth — programmer-to-program calls nested past four levels, routers inside routers — and how to flatten a chain that is too deep.",
    keywords: "exceeded maximum call depth solana, InstructionError CallDepth, solana cpi depth limit, program to program invocation depth, solana invoke error depth, router inside router solana",
    eyebrow: "Error 49 · CPI",
    h1: "CallDepth — the fifth program in the chain was not allowed to run",
    lede: "Programs on Solana call each other, and the runtime caps how deep that nest can go: four levels of invocation, with the transaction's own instruction as the first. This error is the fifth level being refused, which makes it a structural limit rather than a permission — nothing is wrong with the program that asked, it simply asked from too far inside. It shows up in routers that call other routers, in token programs whose extensions call a hook that calls a pool, and in any design where each layer is a separate program for elegance rather than necessity.",
    definition: "CallDepth is a runtime InstructionError raised when a program-to-program invocation would exceed the maximum nesting depth, so the call is refused before the target program executes.",
    quick: {
      head: "Four levels is the ceiling — the chain has to be flattened, not retried",
      lines: [
        "<b>What you see:</b> <code>Error processing Instruction 0: exceeded maximum call depth</code>, often on a route that works for one pair and fails for another.",
        "<b>Count the hops:</b> the transaction's instruction is level one, the program it calls is two, and each further CPI adds one. The fifth is refused.",
        "<b>Extensions count:</b> a Token-2022 transfer hook is a level of its own, so a pool that CPIs a hooked transfer can reach the cap sooner than its own code suggests.",
        "<b>Routers multiply it:</b> an aggregator calling an AMM that calls a helper that calls a token program is already four before anything unusual happens."
      ]
    },
    sections: [
      {
        h2: "What the depth counts",
        blocks: [
          { p: "When a transaction names a program, the runtime executes it at the first level. If that program invokes another, the second runs at level two, and so on. The limit exists because each level needs its own stack frame, compute accounting and account locks, and an unbounded nest would let one transaction consume the network's capacity for everyone." },
          { p: "The accounting is what makes the error surprising: a program that looks self-contained can be deeper than it seems because a library it calls invokes a helper program, and the token program's own extensions add invocations on the transfer path." },
          { ul: [
            "<b>Direct instructions are level one,</b> so the budget is three CPIs deep, not four.",
            "<b>A transfer hook is an invocation</b> from the token program, and a hook that calls anything else is a further level.",
            "<b>Depth is not compute:</b> a shallow chain can still run out of compute, and a deep one can fail here with compute to spare."
          ] }
        ]
      },
      {
        h2: "Where the chain gets too long",
        blocks: [
          { table: {
            head: ["Pattern", "Depth", "What to change"],
            rows: [
              ["A router that calls another router", "Transaction, router A, router B, pool, token = five.", "Call the pool directly from the first router, or use a venue that does not nest."],
              ["A pool with a helper program", "Pool, helper, token, hook = five on a hooked mint.", "Inline the helper's logic in the pool, or avoid the hooked mint on that venue."],
              ["A vault wrapper around a vault", "Each wrapper is one level, and they never inline.", "Flatten the wrapper into the program that owns the funds."],
              ["Recursive distribution", "The program calls itself once per recipient.", "Loop inside one invocation rather than recursing per item."]
            ]
          } },
          { note: "The same route can pass for one token and fail for another, because the token program's extensions add invocations on the transfer path." }
        ]
      },
      {
        h2: "Reading the depth from a log",
        blocks: [
          { p: "The log stream shows each invocation in order, and the nesting is visible in the sequence of program ids." },
          { ol: [
            "Open the failed transaction and read the program invocations in order; each new program id starts a level.",
            "Find the id that appears after the fourth level, which is the program the runtime refused to run.",
            "Look for a hook or a router in that position; those are the two shapes that consume a level without appearing in the interface.",
            "Compare with the same route on a mint without extensions, which often works and confirms the depth rather than the logic as the cause."
          ] },
          { fine: "Because the error arrives before the refused program runs, its own logs are absent — which is itself a clue that the failure is depth and not its logic." }
        ]
      },
      {
        h2: "If you cannot change the program",
        blocks: [
          { ul: [
            "<b>Take a shorter route:</b> a direct pool rather than a router, or a different aggregator whose path is one hop shorter.",
            "<b>Change the mint:</b> a hooked or fee-bearing mint adds levels; the same trade on a plain token often fits.",
            "<b>Split the transaction:</b> two transactions each within the limit, when the operations do not need to be atomic.",
            "<b>Ask the venue:</b> a pool that exceeds the limit for ordinary transfers is a venue bug, and reporting it is more useful than retrying."
          ] },
          { warn: "Do not accept an offer to 'raise the limit' for a fee. The depth cap is part of the runtime and is not sold, and any service claiming to change it is describing something it cannot do." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It does not name the depth reached or the program that was refused, so the log has to be read rather than interpreted. It also says nothing about whether the trade would have been good, only that the call chain was too long." },
          { fine: "A design that needs five levels is usually a design that can be three; the limit is a useful pressure toward simpler composition." }
        ]
      }
    ],
    fix: {
      name: "Clear a call depth failure in four steps",
      intro: "Count the levels from the log, then remove one — usually a router or a hook rather than your own code.",
      steps: [
        ["Count the invocations", "Read the program ids in the failed transaction in order. The transaction's instruction is level one and every CPI adds one; the refused program sits after the fourth."],
        ["Find the avoidable level", "A router inside a router, a helper program that could be inlined, or a token extension on the mint. One of them is usually removable without changing the trade's intent."],
        ["Take a shorter route", "Use the pool directly rather than through a second router, or trade a mint without a hook. The same trade with one fewer hop fits within the limit."],
        ["Split when atomicity is not required", "Two transactions, each inside the limit, are a legitimate answer when the operations do not have to succeed together."]
      ]
    },
    tools: [
      ["Glossary", "CPI, invocation and program id defined, with how a nested call reads in a log.", "/glossary/"],
      ["RugCheck panel", "Mint extensions, so a hook that adds a level to every transfer is visible before a route is chosen.", "/#scanPanel"],
      ["Live token scans", "Written reads of mints with their extensions stated, useful when a route fails on one token and not another.", "/scan/"],
      ["Guides", "The longer guide to program composition and the runtime's limits.", "/guides/"]
    ],
    faq: [
      ["What is the maximum call depth on Solana?", "Four levels of invocation, counting the transaction's own instruction as the first. A program that invokes another reaches level two, each further CPI adds one, and a fifth is refused with this error."],
      ["Why does the same swap work for one token and fail for another?", "Because the token's extensions add invocations. A Token-2022 transfer hook is a program call inside the transfer, so a route that fits for a plain token can exceed the limit for a hooked one without any change in the venue."],
      ["Can the limit be raised?", "No, not per transaction or per program. It is part of the runtime's resource model. A design that needs more levels has to be restructured into fewer: fewer wrappers, direct pool calls, or a hook-free mint."],
      ["Is anything charged when the depth is exceeded?", "Only the fee of a transaction that landed. The refused program never ran, so no state changed. A simulation shows the same error for free and is the cheapest way to confirm the depth before changing a route."]
    ],
    related: ["program-failed-to-complete", "compute-budget-exceeded", "privilege-escalation-error"]
  },

  /* ======================= 50 · runtime: privilege ======================= */
  {
    slug: "privilege-escalation-error",
    code: "PRIV",
    short: "PrivilegeEscalation",
    title: "PrivilegeEscalation: an instruction tried to widen an account's rights",
    desc: "Why Solana returns PrivilegeEscalation — a CPI asking for a signer or writable flag the caller did not have, a PDA signer without invoke_signed — and the fix.",
    keywords: "privilege escalation solana, InstructionError PrivilegeEscalation, instruction changed privileges, solana cpi signer privilege, readonly account writable error, invoke_signed pda signer error",
    eyebrow: "Error 50 · Privileges",
    h1: "PrivilegeEscalation — a call asked for more than the caller held",
    lede: "Every account in a transaction arrives with two flags: whether it is writable and whether it signed. A program cannot grant itself either one. When a program invokes another and passes an account as writable that the outer instruction had as read-only, or as a signer that never signed, the runtime refuses with this error. It is a boundary rather than a bug in most cases — the runtime is preventing a program from widening its own permissions through a callee — and it is usually a missing flag on the outer instruction or a PDA that should have been signed with invoke_signed.",
    definition: "PrivilegeEscalation is a runtime InstructionError raised when a program-to-program invocation passes an account with a writable or signer privilege the caller did not itself hold, refusing to let a program gain rights by delegating.",
    quick: {
      head: "The callee was handed more authority than the caller had — narrow the call or widen the outer instruction",
      lines: [
        "<b>What you see:</b> <code>Error processing Instruction 0: instruction changed privileges</code>, usually on a CPI inside a program rather than at the top level.",
        "<b>Two flags:</b> writable and signer. A CPI may only pass accounts with flags the outer instruction already carried; a read-only account cannot be made writable by the inner call.",
        "<b>PDAs are the classic case:</b> a program cannot make an account a signer unless it is a PDA it derives and signs with invoke_signed.",
        "<b>It fails before the callee runs,</b> so the callee's logs are missing and its logic is not the problem."
      ]
    },
    sections: [
      {
        h2: "Why privileges cannot be delegated upward",
        blocks: [
          { p: "Solana's account model is built on the idea that a program can only act with what the transaction granted. If a program could call another with a writable flag on an account it received as read-only, the read-only marking would mean nothing: any program could escalate through a willing callee. So the runtime compares the flags on every CPI against the flags the caller held, and refuses any widening." },
          { p: "Signer privilege works the same way. An account is a signer only if a signature for it is in the transaction, or if the program signs for a PDA it derives. A program cannot simply declare an account a signer in an invocation." },
          { ul: [
            "<b>Widening is refused;</b> narrowing is allowed. A CPI can pass a writable account as read-only, and a signer as a non-signer, without any error.",
            "<b>A PDA signs through the program,</b> not through the transaction: <code>invoke_signed</code> with the seeds is what grants it.",
            "<b>The outer instruction is the ceiling,</b> so a client that marks an account read-only caps every program in the chain that touches it."
          ] }
        ]
      },
      {
        h2: "The shapes that produce it",
        blocks: [
          { table: {
            head: ["Shape", "What is happening", "Fix"],
            rows: [
              ["A CPI passes an account as writable that the caller received read-only", "The program assumes it can write an account the transaction did not mark writable.", "Mark the account writable in the outer instruction; a program cannot widen it from inside."],
              ["A CPI marks an account as a signer", "A program passed a signer flag it never held, hoping the callee would accept it.", "Use invoke_signed with the PDA's seeds, or have the client include the signature."],
              ["A PDA passed as a transaction signer", "A client tried to make a derived address sign by naming it.", "The program signs with invoke_signed; the client cannot, and should not try."],
              ["A fee payer marked read-only", "The first account must be writable because it pays, and a hand-built message said otherwise.", "Build the message so the fee payer is writable; the runtime will not fix the header for you."],
              ["An inner instruction that touches a new account", "An account created inside a CPI has to exist in the outer account list with the right flags.", "Include the account in the outer instruction, writable and with its owner, so the callee inherits the privilege."]
            ]
          } },
          { note: "This error almost always appears in a program's own tests first, because a hand-written test that forgets a writable flag is exactly this condition." }
        ]
      },
      {
        h2: "Reading it from the log",
        blocks: [
          { p: "The refused invocation leaves no logs of its own, which narrows the search to the frame that made the call." },
          { ol: [
            "Read the program invocations up to the failure; the last one to produce logs is the caller.",
            "Compare its account list with the callee's expected flags: the disagreement is the account whose privilege changed.",
            "Check the outer instruction's account metas for that same key, since the outer set is the ceiling.",
            "If the account is a PDA, confirm whether the code uses invoke_signed and whether the seeds match the derived address."
          ] },
          { fine: "Adding a writable flag to the outer instruction is often the whole fix, and it costs nothing but a rebuilt transaction." }
        ]
      },
      {
        h2: "What it means when you see it in a wallet",
        blocks: [
          { p: "From outside, this is a venue's bug: its program built a CPI whose flags exceeded what the transaction granted. Nothing on your side was wrong, and nothing was executed." },
          { ul: [
            "<b>No amount of retrying helps</b> unless the program changes or the client marks the account writable on a rebuild.",
            "<b>A route that fails here on one mint</b> usually means the token's program expects a flag the venue does not set.",
            "<b>Nothing was signed away;</b> the error is the runtime refusing to let a program gain rights, which is the outcome you want."
          ] },
          { warn: "A site that responds by asking for a fresh approval or a new signature to 'fix privileges' is asking you to grant something the previous transaction did not. Read the transaction rather than approving a second time." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It says a privilege was widened and nothing about what the callee would have done with it. It also cannot tell you whether the widening was a client omission or a program trying something it should not — both produce the same refusal." },
          { fine: "This is one of the errors that is good news: the runtime's account model stopped a program from acquiring rights the transaction never granted." }
        ]
      }
    ],
    fix: {
      name: "Clear PrivilegeEscalation in four steps",
      intro: "Find the account whose flag changed, then fix it on the outer instruction or sign the PDA properly.",
      steps: [
        ["Find the caller", "The refused callee produces no logs, so the last program to log is the one that made the call. Its account list is where the widened flag is."],
        ["Compare flags with the outer instruction", "The original instruction is the ceiling. An account marked read-only there cannot be passed writable in a CPI, and one that never signed cannot be made a signer."],
        ["Widen the outer instruction", "If the account genuinely needs to be writable, mark it so when the transaction is built. This is a client change, and it is usually the entire fix."],
        ["Sign PDAs with invoke_signed", "For a derived address, the program must sign with the seeds rather than declaring the account a signer. A client can never supply that signature."]
      ]
    },
    tools: [
      ["Glossary", "Signer, writable account and program-derived address defined, the three parts of this check.", "/glossary/"],
      ["Pre-trade 8-point gate", "What to read about a transaction before granting it write access to an account.", "/#scanPanel"],
      ["Wallet X-ray", "Which accounts a wallet has signed for and how often, useful when a transaction asks for a privilege it did not have before.", "/#scanPanel"],
      ["Guides", "The longer guide to account flags, CPI and how privileges flow through a call chain.", "/guides/"]
    ],
    faq: [
      ["What does PrivilegeEscalation mean on Solana?", "A program invoked another and passed an account with a writable or signer privilege the caller did not hold. The runtime refuses to let a program gain rights by delegating, so the call fails before the callee executes."],
      ["Why can a CPI not mark an account writable?", "Because the outer instruction is the ceiling. If a read-only account could become writable inside a CPI, the read-only marking would be meaningless and any program could escalate through another. The client has to mark it writable when it builds the transaction."],
      ["How do I fix it in an Anchor program?", "Check the account struct: a field declared without mut cannot be written even if the callee wants it. Mark it mutable in the constraint and in the client's account list, and for a PDA use invoke_signed with the correct seeds."],
      ["Does the failure cost anything?", "Only the network fee of a transaction that landed. The refusal happens before the callee runs, so no account was written. A simulation reproduces it without any cost, which is how it is usually caught in development."]
    ],
    related: ["missing-required-signature", "anchor-constraint-mut-2000", "account-owned-by-wrong-program"]
  }
  /* END-OF-BATCH4 */
];

module.exports = { ERRORS4 };
