/* =====================================================================
   Batch 5 of the /errors/ cluster: five messages that finish the
   dictionary at fifty-five, written because the tenth short video sent
   people to /errors/ for 0x1770 and the cluster had no page for it.

     Custom codes:     custom-program-error-0x1770 (0x1770 = 6000, the
                       first error a program defines itself)
     Anchor accounts:  anchor-account-did-not-deserialize-3003
     Token program:    token-error-0x4-owner-mismatch
     Program loading:  program-does-not-exist (ProgramAccountNotFound)
     Signing:          unknown-signer-error (web3.js, before any send)

   Every code on these five pages was read on 10 December 2026 from a
   primary source rather than remembered:

     0x1770  Anchor's ERROR_CODE_OFFSET (6000) in anchor-lang-error
             1.2.2 src error.rs; the 6000 slot of the published Jupiter
             v6, pump.fun, PumpSwap, Raydium CPMM/CLMM, Orca Whirlpools
             and Meteora error lists.
     3003    ErrorCode 3000-block of the same anchor-lang-error source
             ("3003 - Failed to deserialize the account", 0xbbb).
     0x4     And 17 in the TokenError enum of spl-token-interface 3.0.0
             ("Owner does not match."), whose variant order starts
             0 NotRentExempt, 1 InsufficientFunds, 2 InvalidMint,
             3 MintMismatch, 4 OwnerMismatch.
     PRG     the ProgramAccountNotFound simulation result quoted in the
             RPC answers on solana.stackexchange (unitsConsumed 0, no
             logs) and Anchor's keys-sync guidance in the same threads.
     SIGN    the stack trace of Transaction._addSignature in
             @solana/web3.js ("unknown signer: <pubkey>") reproduced in
             three separate solana.stackexchange questions.

   Same shape as the first fifty (see tools/errors-pages.data.js for the
   field list) and the same rules: free public data only, no wallet, no
   promise of profit, no holder count, and every page says what its
   explanation cannot prove.

   The builder, the hub, the sitemap, the guides card and the tests read
   the merged list from tools/errors-pages.data.js, so this file can be
   read or replaced on its own.
   ===================================================================== */
"use strict";

const ERRORS5 = [

  /* ======================= 51 · 0x1770 / 6000 ======================= */
  {
    slug: "custom-program-error-0x1770",
    code: "0x1770",
    short: "Custom program error 6000",
    title: "Custom Program Error 0x1770 (6000): Which Program Said No",
    desc: "Custom program error 0x1770 is decimal 6000, the first error a program defines for itself. Find the failing program, read its IDL, and see what 6000 names there.",
    keywords: "custom program error 0x1770, 6000 solana error, 0x1770 jupiter, 0x1770 pump fun, anchor error 6000, custom error offset, 0x1770 raydium, solana transaction failed 0x1770",
    eyebrow: "Error 51 · Custom code",
    h1: "Custom program error: 0x1770 — the program's own first error",
    lede: "0x1770 is hexadecimal for 6000, and 6000 is where a program's own error list begins. It is not a framework complaint: no Anchor rule produced it. The program you called returned the first variant of the enum its developers wrote, and only that program's list can say which condition that variant names. This page shows where the number comes from, how to read the program id and the error table out of a failed transaction, and what 6000 means in the routers and launchpads people hit it on.",
    definition: "Custom program error 0x1770 is error code 6000 returned by a Solana program. Anchor numbers a program's own #[error_code] variants from 6000, so 6000 is the first variant (index 0) of that program's list, and the same number names a different condition in every program that defines one.",
    quick: {
      head: "6000 is the first error the called program wrote for itself",
      lines: [
        "<b>0x1770 = 6000.</b> One is hex, the other decimal; explorers print the hex, the error list stores the decimal.",
        "<b>Not an Anchor error.</b> Anchor's own codes stop below 6000, so nothing in the framework raised this — the program's handler did.",
        "<b>The program id is the key.</b> 6000 is EmptyRoute in Jupiter v6, NotAuthorized in pump.fun and NotApproved in Raydium CPMM.",
        "<b>The log line names it.</b> Anchor prints <code>Error Code</code>, <code>Error Number</code> and the message just before the failure."
      ]
    },
    sections: [
      {
        h2: "0x1770 and 6000 are the same number",
        blocks: [
          { p: "A Solana program error is reported as <code>Custom(n)</code>, where n is a 32-bit integer, and explorers print that integer in hexadecimal. 0x1770 is 6000 in decimal, so the red screen saying <code>custom program error: 0x1770</code> and the IDL entry saying <code>code: 6000</code> are one and the same code. Seeing both is not two bugs." },
          { p: "The number has a fixed meaning as a starting point. Anchor keeps a constant, <code>ERROR_CODE_OFFSET</code>, whose value is 6000 and whose doc comment reads \"the starting point for user defined error codes\". The <code>#[error_code]</code> macro numbers the variants of the enum it is attached to from that offset, in declaration order: the first variant is 6000, the second 6001, and so on. So 6000 is not \"the first error\" in general — it is variant zero of the particular program that failed." },
          { p: "That is also why 6000 sits above every framework code. Anchor reserves its own ranges below the offset: 100 for instruction decoding, 1000 for the old IDL instructions, 2000 for constraints, 3000 for accounts, 4100 for miscellaneous state, 5000 for retired codes. Anything from 6000 up belongs to the program, not to Anchor." },
          { note: "A program can move the starting point with <code>#[error_code(offset = ...)]</code>, so arithmetic on the decimal is a hint rather than a proof. The program's published error list is the final word, and the log line usually names the code for you before you need it." }
        ]
      },
      {
        h2: "What 6000 names in the programs people hit it on",
        blocks: [
          { p: "The same code appears in logs from very different programs, and it means something different in each. These are the 6000 entries of the published error lists read on 10 December 2026:" },
          { table: {
            head: ["Program", "6000 is", "What the name points at"],
            rows: [
              ["Jupiter Aggregator v6 (JUP6Lkb…TaV4)", "EmptyRoute", "The router could not assemble a path for the request, so there was nothing to execute"],
              ["Jupiter Aggregator v4", "EmptyRoute", "The same condition in the previous router"],
              ["pump.fun bonding curve (6EF8rrec…F6P)", "NotAuthorized", "A signer or owner in the account list is not the one the instruction expects"],
              ["PumpSwap AMM", "FeeBasisPointsExceedsMaximum", "A configuration write asked for a fee above the program's cap"],
              ["Raydium CPMM (CPMMoo8…P1C)", "NotApproved", "The pool, or the operation on it, is not in the approved state"],
              ["Raydium CLMM", "NotApproved", "The same permission flag in the concentrated-liquidity program"],
              ["Orca Whirlpools", "InvalidEnum", "A value in the instruction could not be converted to a valid enum variant"],
              ["Meteora DLMM", "InvalidStartBinIndex", "The bin index the instruction starts from is outside the position"],
              ["Meteora CP AMM and Dynamic Bonding Curve", "MathOverflow", "A checked arithmetic step overflowed, usually from an amount or a client that is out of date"]
            ]
          } },
          { p: "None of those rows is a framework rule. Each is the first thing that program's developers decided to complain about, which is why a router puts \"no route\" first and a launchpad puts \"not authorized\" first: those are the failures they see most." },
          { fine: "Programs upgrade and add errors, and a reordering of the enum shifts every number after it. The list above is a starting point for reading a log, not a substitute for the IDL of the program in front of you." }
        ]
      },
      {
        h2: "Where the number sits in a failed transaction",
        blocks: [
          { p: "A failed transaction's logs are a nested call list. Each <code>Program &lt;id&gt; invoke [n]</code> line opens a level, and the level that failed closes with <code>Program &lt;id&gt; failed: custom program error: 0x1770</code>. The id on that line is the program whose table you need — often not the program your client called, but a pool or token program two levels down." },
          { p: "Anchor adds a line of its own immediately before the failure:" },
          { ul: [
            "<code>AnchorError thrown in programs/&lt;name&gt;/src/lib.rs:36. Error Code: AmountTooBig. Error Number: 6000. Error Message: …</code>",
            "<code>Program log: Instruction: Swap</code> — the handler that was running, named as the program wrote it.",
            "<code>Program &lt;id&gt; consumed 137842 of 400000 compute units</code> — how far the handler got before it returned."
          ] },
          { p: "That first line is the whole answer when it is present: the variant name, the decimal number and the developer's own message. When it is absent, the program is either not Anchor or was built without the custom error implementation, and the hex code is all the logs give you." },
          { warn: "Read the instruction index carefully. It is zero-based, and a transaction usually carries two compute-budget instructions first, so \"Error processing Instruction 2\" is often the first application instruction, not the third." }
        ]
      },
      {
        h2: "Looking it up in the program's IDL",
        blocks: [
          { p: "An Anchor program's IDL carries an <code>errors</code> array — the same enum, published as JSON, with a <code>code</code>, a <code>name</code> and a <code>msg</code> for each variant. Finding the 6000 entry takes about four steps." },
          { ol: [
            "Take the program id from the <code>failed:</code> log line, not from the interface you were using.",
            "Fetch the IDL: <code>anchor idl fetch &lt;program-id&gt; --provider.cluster mainnet</code>, or the IDL tab of the program's page in an explorer, or a published copy in the program's repository.",
            "Open <code>errors[]</code> and find the object with <code>\"code\": 6000</code>. Its <code>name</code> is the variant and its <code>msg</code> is the developer's sentence.",
            "No IDL on chain? Read the source: the <code>#[error_code]</code> enum in declaration order, starting at 6000 unless the attribute sets an offset."
          ] },
          { p: "Raydium's CPMM and CLMM programs do not publish an on-chain IDL; their error list lives in the program source, where <code>NotApproved</code> is the first variant of the <code>#[error_code]</code> enum. A program that was upgraded after your client was generated is the other common reason a lookup fails: the IDL bundled in the client describes an older enum than the one running on chain." },
          { note: "The command-line tools are optional. A simulation with <code>connection.simulateTransaction</code> returns the same logs for free, and the Anchor error line with them, so a code can be identified before any real transaction is built." }
        ]
      },
      {
        h2: "What the common 6000s actually ask of you",
        blocks: [
          { p: "Once the program is known, the name usually states the condition plainly. Four of the frequent ones read like this." },
          { ul: [
            "<b>Jupiter, EmptyRoute.</b> The router could not build a path between the two mints for the amount asked. In practice that is a quote older than the pool, a mint the aggregator does not route, or a platform-fee account missing from the swap request. Re-quote and retry; if it persists, the token has no route at that size.",
            "<b>pump.fun, NotAuthorized.</b> One of the accounts passed is not the signer or owner the instruction expects — a wallet that is not the curve's creator or authority, a token account whose owner differs, or a PDA handed over without the program signing for it.",
            "<b>Raydium CPMM, NotApproved.</b> The program's own approval flag is off for that pool or that operation. This is a state on the program's side; no signature from a client changes it.",
            "<b>PumpSwap, FeeBasisPointsExceedsMaximum.</b> A configuration instruction asked for a fee above the cap the program enforces. It is an integration or admin error, not a trader's error."
          ] },
          { p: "The pattern is that the code names the condition and the account list names the culprit. A simulation that prints the account list beside the log line is worth more than any amount of reading the code number in isolation." }
        ]
      },
      {
        h2: "What 0x1770 cannot tell you",
        blocks: [
          { p: "It does not say which account was wrong, how much was involved, or which pool was used. A custom code is one integer; the evidence is the log line and the instruction's account list, and no amount of arithmetic recovers what the program did not write down." },
          { p: "It says nothing about the token. A swap that fails with 6000 was refused by a program before it settled, and that refusal is about a route, a permission or a parameter — not a verdict on whether the mint is safe. Authorities, LP state and holder concentration are separate checks with separate answers." },
          { p: "And it is not a signal that the program is broken. Programs return their first error for ordinary reasons dozens of times a minute: a stale quote is an EmptyRoute, an outdated client is a MathOverflow. Reading the number as damage is how a normal refusal turns into a support thread." },
          { fine: "A failed simulation costs nothing; a transaction that reaches the chain and fails costs the network fee — 5,000 lamports per signature plus the priority fee — while every account stays as it was." }
        ]
      }
    ],
    fix: {
      name: "Decode 0x1770 in five steps",
      intro: "Find the program before you look up the number; the number alone has fifty meanings.",
      steps: [
        ["Find the failing program", "Read the innermost Program <id> failed: line in the logs. That id, not the one your client called, is the program whose error table applies."],
        ["Look for the Anchor error line", "Anchor prints Error Code, Error Number and Error Message one line above the failure. If it is there, the variant is already named and the lookup is finished."],
        ["Fetch the IDL and find 6000", "anchor idl fetch <program-id>, open errors[], and read the entry with code 6000. Fall back to the source enum in declaration order when no IDL is published."],
        ["Map the name to your account list", "The variant names the condition; the instruction's accounts name the culprit. Compare signer, owner and mint fields against what the program expects."],
        ["Simulate before you resend", "simulateTransaction returns the same logs for free. Change one thing at a time — a fresh quote, the right authority, a missing fee account — and re-simulate until the code changes."]
      ]
    },
    tools: [
      ["Error hub", "Every message this site decodes, grouped by what the runtime or program was checking.", "/errors/"],
      ["Solana glossary", "Custom error, program id, IDL and CPI defined in one line each, the vocabulary of this page.", "/glossary/"],
      ["Live token scans", "%SCANS% tokens with pool depth and tape, for the pools a failed swap was pointed at.", "/scan/"],
      ["Free terminal", "Read a mint's authorities and pool state before rebuilding a swap — no wallet, no sign-up.", "/#scanPanel"]
    ],
    faq: [
      ["What is custom program error 0x1770 on Solana?", "0x1770 is hexadecimal for 6000, the first code in the error list a program defines for itself. Anchor numbers a program's own #[error_code] variants from 6000, so 6000 is variant zero of that program's enum. It is not one of Anchor's framework errors, which all sit below 6000."],
      ["Is 0x1770 the same as the slippage error 6001?", "No. 6001 is 0x1771, the next slot, and slippage is what Jupiter and pump.fun happen to put there. 6000 is the slot before it: EmptyRoute on Jupiter v6, NotAuthorized on pump.fun, NotApproved on Raydium CPMM. A custom code only means something with a program id beside it."],
      ["How do I find out what 6000 means for the program I called?", "Read the program logs first: Anchor prints Error Code, Error Number 6000 and the developer's message just before the failure. Without that line, fetch the program's IDL with anchor idl fetch and read errors[] for code 6000, or count the variants of the #[error_code] enum in the program's source in declaration order."],
      ["Does a transaction that fails with 0x1770 cost anything?", "Only the network fee, and only if the transaction reached the chain: 5,000 lamports per signature plus whatever priority fee it set. The program returned before it wrote to any account, so no token moved and no pool state changed. A simulation produces the same logs without sending anything."]
    ],
    related: ["slippage-tolerance-exceeded-6001", "pumpfun-transaction-failed", "jupiter-no-route-found"]
  },

  /* ======================= 52 · Anchor 3003 ======================= */
  {
    slug: "anchor-account-did-not-deserialize-3003",
    code: "3003",
    short: "AccountDidNotDeserialize (3003)",
    title: "AnchorError 3003 AccountDidNotDeserialize: Layout Mismatch Fix",
    desc: "Anchor's 3003 AccountDidNotDeserialize means the account's data would not parse into the struct: a changed layout, an account that is too short, or a writer that is not this program.",
    keywords: "accountdidnotdeserialize, anchor 3003, anchorerror 3003, failed to deserialize the account, 0xbbb, anchor account layout changed, anchor migration, borsh deserialize error solana",
    eyebrow: "Error 52 · Anchor account",
    h1: "AccountDidNotDeserialize (3003): the account no longer fits its struct",
    lede: "Anchor checks an account in three layers, and 3003 is the third: the account exists, the bytes at its head are this program's discriminator, and then the body will not parse. Nothing was written, nothing was read past the failure point, and the fix is nearly always about layout — a field that was added to the struct, an account that was never resized, or a client built against a different version of the program.",
    definition: "AccountDidNotDeserialize is Anchor error 3003 (0xbbb), with the message \"Failed to deserialize the account\". The account is owned by the program and passed the earlier checks, but its data could not be parsed into the struct the instruction asked for, so the instruction stopped before any state changed.",
    quick: {
      head: "The label matched and the body did not",
      lines: [
        "<b>3003 = 0xbbb = \"Failed to deserialize the account\".</b> It is Anchor's own code, not the program's.",
        "<b>Three checks, three codes:</b> 3001 no discriminator, 3002 wrong discriminator, 3003 the data itself will not parse.",
        "<b>Usual cause:</b> the struct changed and the accounts were never resized or migrated, so the bytes are shorter or shaped differently than the code expects.",
        "<b>The account is not lost.</b> Anchor stopped before writing, so the bytes are exactly as they were — which is what makes a migration possible."
      ]
    },
    sections: [
      {
        h2: "3003 is the body, not the label",
        blocks: [
          { p: "Every Anchor account starts with an eight-byte discriminator, a hash of the account type's name. When an instruction receives an <code>Account&lt;'info, T&gt;</code>, Anchor does three things in order: look for a discriminator at all (3001 <code>AccountDiscriminatorNotFound</code>), compare it with the one T expects (3002 <code>AccountDiscriminatorMismatch</code>), then deserialise the rest of the bytes into T (3003 <code>AccountDidNotDeserialize</code>)." },
          { p: "So 3003 says something specific: the account is the right kind of account, and the body is wrong. That narrows the search enormously. The account is not a token account passed in the wrong slot, it is not an unrelated account with zeroed data, and the program does own it — otherwise the earlier checks would have fired." },
          { p: "The exception is the unchecked path. <code>try_deserialize_unchecked</code>, and the <code>#[account(zero)]</code> and zero-copy paths, skip or shorten the discriminator check, so a size mismatch can surface as 3003 without the label ever being compared. If the account was created in the same transaction, that is the usual shape of it." },
          { note: "0xbbb is 3003 in hexadecimal. Explorers print the hex, Anchor's error enum stores the decimal, and the log line prints both as \"Error Code: AccountDidNotDeserialize. Error Number: 3003\"." }
        ]
      },
      {
        h2: "Why an account stops fitting its struct",
        blocks: [
          { p: "Anchor serialises with borsh, which is positional: field one, then field two, with no names and no lengths for primitives. A struct that gains, loses or reorders a field is a different byte layout even if it keeps the same name and the same discriminator, and the accounts already on chain still hold the old layout." },
          { ul: [
            "<b>A field was added or removed.</b> The common one. The program is upgraded, the account was created under the old struct, and the discriminator still matches because the type is still called the same thing.",
            "<b>The account was never resized.</b> An account created at 8 + 32 bytes cannot hold a struct that now needs 8 + 64. The <code>realloc</code> constraint has to be added, and it has to run before the account is written.",
            "<b>The account is too short for its own type.</b> A <code>create_account</code> with a hand-computed size, or a copy that truncated the tail, leaves a body that ends in the middle of a field.",
            "<b>A different writer touched the account.</b> A script, another program, or an admin tool wrote bytes at the body offset without knowing the layout.",
            "<b>An enum gained a variant.</b> Borsh stores the variant index first; an index the new code no longer knows is a deserialisation failure, not a default.",
            "<b>Fixed-size arrays and strings changed length.</b> A <code>[u8; 32]</code> that became <code>[u8; 16]</code>, or a string field whose max length moved, shifts every field after it."
          ] },
          { p: "All six produce the same sentence in the logs, which is why the useful debugging step is not reading the code again but measuring the account: its data length, its discriminator, and the layout the running program was compiled with." }
        ]
      },
      {
        h2: "Reading the failing account out of the logs",
        blocks: [
          { p: "Anchor names the account in its error context when it can. The log line looks like <code>AnchorError caused by account: pool. Error Code: AccountDidNotDeserialize. Error Number: 3003.</code>, and the line above it gives the source location of the constraint that fired. That name is the account to measure." },
          { ol: [
            "Take the account's address from the program's account list in the transaction, not from your client variables.",
            "<code>getAccountInfo</code> it and note <code>data.length</code> and the first eight bytes; 8 + the borsh size of the struct is what the running program expects.",
            "Compare with the struct in the program version that is actually deployed: <code>solana program show &lt;id&gt;</code> gives the programdata account, and an explorer shows the last upgrade slot.",
            "Simulate with the same accounts and read the logs — a simulation reproduces 3003 for free and prints the same account name."
          ] },
          { table: {
            head: ["Symptom in the data", "Most likely cause", "Fix"],
            rows: [
              ["Length shorter than 8 + struct size", "Field added, account never reallocated", "Add or fix the realloc constraint and migrate"],
              ["Length longer, tail reads as garbage", "Field removed or shrunk", "Migrate with a version-aware reader, then realloc"],
              ["Correct length, parse fails mid-body", "Enum variant or array length changed", "Version the account; write a migration instruction"],
              ["All zeroes after the discriminator", "Created but never initialised", "Initialise it, or create it with the current struct"],
              ["Parse fails only on accounts older than a date", "Program upgraded without a migration", "One-off migration instruction, then keep the layout"]
            ]
          } }
        ]
      },
      {
        h2: "Fixing a layout change without losing data",
        blocks: [
          { p: "The order matters, because the obvious fix — deploy the new code and hope — is the one that turns a development error into a production one. Existing accounts keep their bytes after an upgrade; only new accounts get the new layout." },
          { ol: [
            "<b>Version the account.</b> Put a one-byte version at the head of the body, or keep a separate version account, before the layout needs to change a second time.",
            "<b>Read old, write new.</b> A migration instruction that deserialises the old layout, computes the new one, reallocs to the new size and writes it, all in one transaction, is the safe shape.",
            "<b>Realloc before writing.</b> Anchor's <code>realloc</code> constraint (with <code>realloc::payer</code> and <code>realloc::zero = false</code> where appropriate) grows the account first; writing past the end is a different error and a worse one.",
            "<b>For zero-copy accounts, keep the size exact.</b> <code>#[account(zero)]</code> plus <code>bytemuck</code> requires the account's data length to match the struct exactly, alignment included; a padded struct that is one byte short fails at 3003 with no other hint."
          ] },
          { p: "In development the cheapest version of this is to close and recreate the account, which is fine while the only reader is a test. In production the migration instruction is the whole job, and it is best written in the same release as the struct change rather than after it." }
        ]
      },
      {
        h2: "3001, 3002 and 3003: which one you actually have",
        blocks: [
          { table: {
            head: ["Code", "Name", "What it means", "Typical cause"],
            rows: [
              ["3001", "AccountDiscriminatorNotFound", "Nothing at the head of the data looks like a discriminator", "A zeroed or uninitialised account, or a System Program account passed in the slot"],
              ["3002", "AccountDiscriminatorMismatch", "A discriminator is there, but it belongs to another type", "Two account types in one program passed in the wrong order"],
              ["3003", "AccountDidNotDeserialize", "Right type, body will not parse", "Layout changed, account not resized, foreign writer, enum variant"]
            ]
          } },
          { p: "The three are often confused in support threads because the user-visible result is identical: a failed transaction with no state change. The distinction is worth keeping, because only 3003 points at the layout. A 3002 is an argument-order bug; a 3001 is usually an account that was never created or a client that passed the wrong address." },
          { note: "There is also a plain-text <code>InvalidAccountData</code> that comes from the runtime rather than Anchor. It has its own page here, and it appears when the loader or a system instruction finds data it cannot use at all — a different layer from this one." }
        ]
      },
      {
        h2: "What 3003 does not mean",
        blocks: [
          { p: "It does not mean the account is corrupt beyond repair. Anchor stopped at the parse, so nothing was half-written; the bytes are the old valid layout, which is exactly what a migration reads." },
          { p: "It does not mean the program was hacked or the account was tampered with, though a foreign writer is one cause. Most of the time it is your own previous version of the program, still running on accounts it created." },
          { p: "And it says nothing about the token behind the account. If the account holds an amount, a curve or a pool, that state is as it was; the refusal is about how the bytes are laid out, not about whether the value is correct or the trade is wise." },
          { fine: "A simulation reproduces 3003 with the real account list and prints the account Anchor named, so the measurement can be done before a single lamport is spent." }
        ]
      }
    ],
    fix: {
      name: "Fix AnchorError 3003 in four steps",
      intro: "Measure the account first: its length, its discriminator and the layout of the deployed program.",
      steps: [
        ["Find the account Anchor named", "The log says AnchorError caused by account: <name>. Map that name to the address in the instruction's account list, not to the client variable that looks similar."],
        ["Measure length and head", "getAccountInfo gives the data length and the first eight bytes. Compare 8 + the borsh size of the struct with what is on chain; a mismatch explains the parse failure."],
        ["Identify the deployed layout", "Check the program's last upgrade and the IDL or source that matches it. An upgraded program with old accounts is the most common version of this error."],
        ["Migrate, then keep the layout stable", "Write an instruction that reads the old layout, reallocs to the new size and writes the new layout, and version the account so the next change does not repeat this."]
      ]
    },
    tools: [
      ["Error hub", "The other Anchor account errors — 3001, 3002, 3012, 3007 — beside this one.", "/errors/"],
      ["Solana glossary", "Discriminator, borsh, account layout and realloc in one line each.", "/glossary/"],
      ["Guides", "The longer guides on account validation and how a program reads state.", "/guides/"],
      ["Live token scans", "%SCANS% accounts read from free public data, as an example of pinning a layout before reading it.", "/scan/"]
    ],
    faq: [
      ["What is AnchorError 3003 AccountDidNotDeserialize?", "It is Anchor's error 3003, printed as 0xbbb, with the message \"Failed to deserialize the account\". The account passed the owner and discriminator checks, and then its data could not be parsed into the struct the instruction declared, so the instruction stopped before writing anything."],
      ["Why did 3003 start after I added a field to my struct?", "Because Anchor serialises with borsh, which is positional. Every account created before the change still holds the old layout, and the discriminator still matches because the type kept its name. The accounts need to be resized and rewritten by a migration, not just re-deployed code."],
      ["What is the difference between 3002 and 3003?", "3002 AccountDiscriminatorMismatch means the eight bytes at the head of the data belong to a different account type, usually two types passed in the wrong order. 3003 means the type is right and the body failed to parse, which points at the layout rather than at the argument order."],
      ["Does redeploying the program fix it?", "No. An upgrade changes what the program expects; it does not rewrite the accounts that already exist, and it cannot recover fields that were never stored. The fix is an instruction that reads the old layout, reallocs the account to the new size and writes the new layout."]
    ],
    related: ["anchor-account-discriminator-mismatch-3002", "account-not-initialized", "invalid-account-data"]
  },

  /* ======================= 53 · SPL Token 0x4 ======================= */
  {
    slug: "token-error-0x4-owner-mismatch",
    code: "0x4",
    short: "Token OwnerMismatch (0x4)",
    title: "Custom Program Error 0x4: SPL Token OwnerMismatch Fix",
    desc: "Custom program error 0x4 is the token program's OwnerMismatch: the authority you signed with is not the token account's owner. Find the account, the owner and the fix.",
    keywords: "custom program error 0x4, solana token error 0x4, owner mismatch spl token, token account owner does not match, 0x4 phantom, associated token account wrong owner, spl token authority mismatch",
    eyebrow: "Error 53 · Token program",
    h1: "Custom program error 0x4 — the owner field does not match",
    lede: "The token program keeps one field called owner in every token account, and it is the only thing that decides who may move the money. Error 0x4 is that field disagreeing with the authority the instruction brought: the account is fine, the amount is fine, and the signature is valid — it belongs to somebody else. This page shows where the field lives, the five shapes the mismatch takes in practice, and how to read the right owner out of the account instead of guessing at the code.",
    definition: "OwnerMismatch is SPL Token error 4, printed as custom program error: 0x4, meaning \"Owner does not match\". The authority the instruction supplied is neither the token account's owner nor a delegate with an allowance, so the transfer, approve, burn or close is refused before any balance changes.",
    quick: {
      head: "You signed for an account you do not own",
      lines: [
        "<b>0x4 is token error 4, OwnerMismatch.</b> The fifth slot of the enum, below it: 0 NotRentExempt, 1 InsufficientFunds, 2 InvalidMint, 3 MintMismatch.",
        "<b>The owner field is not the wallet that signs the fee.</b> It is the address recorded inside the token account when it was created.",
        "<b>Read it, do not guess:</b> a parsed token account prints <code>info.owner</code>, and that address is the one that has to sign.",
        "<b>PDAs cannot sign from a client.</b> A vault owned by a program is moved by the program, through invoke_signed."
      ]
    },
    sections: [
      {
        h2: "0x4 is the token program's fifth slot",
        blocks: [
          { p: "The SPL Token program's error enum is short and fixed, and its order is the code: 0 <code>NotRentExempt</code>, 1 <code>InsufficientFunds</code>, 2 <code>InvalidMint</code>, 3 <code>MintMismatch</code>, 4 <code>OwnerMismatch</code> — \"Owner does not match\". 0x4 in a log is that fifth entry, and it is one of the most common program errors on Solana because every wallet, pool and launchpad eventually passes the wrong authority." },
          { p: "It is worth separating it from its neighbours, because the messages are terse and the causes are not alike. 0x1 is a balance problem: the account does not hold enough of the token. 0x3 is a mint problem: the token account belongs to a different mint than the instruction named. 0x4 is an authority problem: the account is the right token, holds enough, and the signature does not come from its owner." },
          { note: "The same number appears in Token-2022's base error set, because Token-2022 kept the original twenty token errors and added extension errors above them. A 0x4 from either token program is read the same way." }
        ]
      },
      {
        h2: "The owner field is the whole authority system",
        blocks: [
          { p: "A token account stores a mint, an owner, an amount, and an optional delegate with a delegated amount. There is no list of permitted signers and no roles: the <code>owner</code> address is the authority, and everything else in the authority system is derived from it." },
          { ul: [
            "<b>Transfer, Burn, CloseAccount, FreezeAccount, ThawAccount, SetAuthority</b> require the account's owner to sign, unless a delegate has been approved for that account.",
            "<b>Approve</b> requires the owner (or an existing delegate) to sign, and writes a delegated amount that the delegate may then spend.",
            "<b>A delegate</b> may transfer and burn up to its allowance, but it cannot close the account, change the owner or mint.",
            "<b>SetAuthority</b> can move the owner to a new address; after that, the old owner is a stranger to the account."
          ] },
          { p: "The rule that catches people is that the owner is not necessarily the wallet paying the fee, and it is not necessarily the wallet that owns the associated token account's derived address. An ATA is derived from the owner, so two different owners give two different accounts for the same mint — and creating the account for the wrong one succeeds, silently, until the first transfer." }
        ]
      },
      {
        h2: "Five shapes the mismatch takes in practice",
        blocks: [
          { ol: [
            "<b>The ATA was created for another wallet.</b> <code>getOrCreateAssociatedTokenAccount(connection, payer, mint, owner)</code> takes the owner as its fourth argument; passing the payer because it was handy creates an account the payer does not own. The transfer then fails with 0x4 on an account the UI calls \"yours\".",
            "<b>The authority is a PDA.</b> Pool vaults, escrow accounts and bonding curves hold token accounts owned by a program address. No client keypair can sign for one; the program must sign with <code>invoke_signed</code> and the seeds, and a client passing the user's wallet as authority gets 0x4 from the token program.",
            "<b>A delegate was never approved.</b> Passing a delegate address as authority without an <code>Approve</code> first fails at the owner check, and passing it after the allowance is spent fails the same way with the same code.",
            "<b>The owner was changed and the client was not.</b> After <code>SetAuthority</code> with <code>AuthorityType::AccountOwner</code>, the previous owner is no longer the authority, and any script still signing with it gets 0x4 on an account it used to control.",
            "<b>Two accounts, one wallet.</b> A wallet can own several token accounts for one mint; signing with the right wallet but the wrong account address moves the wrong balance — or, if that account belongs to someone else in a pool, fails here."
          ] },
          { p: "Five shapes, one sentence in the logs, which is why the next section is the important one: read the account's owner field before touching any code." }
        ]
      },
      {
        h2: "Reading the owner before changing anything",
        blocks: [
          { p: "A parsed token account answers the question directly. Instead of a byte array, <code>getParsedAccountInfo</code> returns the mint, the owner, the amount and the delegate, and the owner is the address that has to sign." },
          { ol: [
            "Fetch the account the instruction used, not the one the interface displayed: <code>getParsedAccountInfo(tokenAccount)</code>.",
            "Read <code>value.data.parsed.info.owner</code> and compare it, character for character, with the public key your code signs with.",
            "If they differ, check <code>info.delegate</code> and <code>info.delegatedAmount</code>: an approved delegate can move funds, so a mismatch of owner is not always fatal.",
            "For an ATA, derive it again — <code>getAssociatedTokenAddress(mint, owner)</code> — and confirm the address in the transaction is the one that derivation gives."
          ] },
          { note: "The error names no account. The instruction index tells you which instruction failed, and the token program's own account list at that index tells you which token account was involved; a simulation prints both." }
        ]
      },
      {
        h2: "0x4 inside an Anchor program",
        blocks: [
          { p: "Anchor validates token accounts before the program's handler runs, so an authority mismatch is often reported as a constraint rather than as a token error. <code>#[account(token::authority = authority.key())]</code> compares the token account's owner with the <code>authority</code> account at entry and fails as <code>ConstraintTokenOwner</code>, Anchor error 2015, \"A token owner constraint was violated\"." },
          { p: "If the log instead shows <code>custom program error: 0x4</code> from the Token program id, the CPI reached the token program and was refused there: either the constraint was absent, or it checked a different account from the one the CPI passed. Both are worth fixing on the Anchor side — the constraint gives a named error with the account in the context, which is far easier to read than a bare 0x4." },
          { warn: "Redeploying with a constraint does not change existing instructions that build the CPI by hand. The account list is the contract; the constraint only checks what that list contains." }
        ]
      },
      {
        h2: "What 0x4 does not mean",
        blocks: [
          { p: "It is not a frozen account — that is 17, <code>AccountFrozen</code>, and it has its own page here. It is not an insufficient balance (0x1), not a mint mismatch (0x3) and not an uninitialised account (a plain <code>UninitializedState</code>, 10). The distinctions matter because each one has a different fix and only one of them is about who signed." },
          { p: "It does not mean the transfer was attempted with the wrong amount, and it does not mean the token is unsafe. A 0x4 is a refusal by the token program about authority; the token's mint and freeze authorities, its LP state and its holder distribution are separate questions with separate answers." },
          { p: "It also does not mean your key is invalid. The signature verified; it simply belongs to an address the account does not list as owner. That is a different failure from <code>Signature verification failed</code>, which never reaches the token program at all." },
          { fine: "Nothing moved: the token program checks the authority before any balance change, so a transaction that fails with 0x4 costs only the network fee." }
        ]
      }
    ],
    fix: {
      name: "Fix token error 0x4 in four steps",
      intro: "Find the token account, read its owner, and decide whether the fix is a different signer or a delegate.",
      steps: [
        ["Identify the token account", "Use the instruction index from the error, then the token program's account list at that index. The account that failed is the one whose owner field matters."],
        ["Read its owner field", "getParsedAccountInfo returns info.owner for a parsed token account. Compare that address with the public key your code signs with — they must be identical."],
        ["Choose the right authority", "Sign with the recorded owner, approve a delegate first if a third party must move funds, or sign with the PDA's seeds inside the program when the owner is a program address."],
        ["Re-derive the account if it is an ATA", "getAssociatedTokenAddress(mint, owner) must give the address in the transaction. If it does not, the account was created for a different owner and the transfer will fail again."]
      ]
    },
    tools: [
      ["Wallet X-ray", "Which token accounts a wallet actually owns, so an authority is read from the account and not assumed.", "/#scanPanel"],
      ["Error hub", "Token error 17 (frozen), 0x1 (insufficient) and 0x3 (mint mismatch) beside this one.", "/errors/"],
      ["Solana glossary", "Token account, owner, delegate, associated token account and authority defined.", "/glossary/"],
      ["Live token scans", "%SCANS% tokens with their mint and freeze authorities read from free public data.", "/scan/"]
    ],
    faq: [
      ["What does custom program error 0x4 mean on Solana?", "0x4 is the SPL Token program's fifth error, OwnerMismatch, whose message is \"Owner does not match\". The authority passed to the instruction is not the token account's recorded owner and is not an approved delegate, so the token program refused before changing any balance."],
      ["Why does my own token account fail with 0x4?", "Most often the account was created for a different owner than the wallet that signs. getOrCreateAssociatedTokenAccount takes the owner as an argument, and an ATA built for the wrong one still appears in the wallet's list of accounts for that mint while refusing every transfer from this wallet."],
      ["How do I transfer tokens out of an account a program owns?", "You cannot sign for it from a client: the owner field is a program address, so the program must call the token program itself with invoke_signed and the correct seeds. A client that passes a wallet as the authority gets 0x4 even when that wallet created the vault."],
      ["Is 0x4 the same error as AnchorError 2015?", "No, though they describe the same condition. 2015 ConstraintTokenOwner is Anchor's validation failing before the call; 0x4 is the token program refusing the call itself. A constraint gives a named error with the account attached, which is easier to debug than a bare 0x4."]
    ],
    related: ["token-mint-mismatch", "account-frozen-error", "incorrect-program-id"]
  },

  /* ======================= 54 · program not found ======================= */
  {
    slug: "program-does-not-exist",
    code: "PRG",
    short: "ProgramAccountNotFound",
    title: "Attempt to Load a Program That Does Not Exist: Solana Fix",
    desc: "Transaction simulation failed with Attempt to load a program that does not exist: the program id has no executable account on this cluster. How to find which one, and why.",
    keywords: "attempt to load a program that does not exist, programaccountnotfound, transaction simulation failed program does not exist, anchor keys sync, anchor deploy program id mismatch, solana devnet program not found",
    eyebrow: "Error 54 · Program loading",
    h1: "Attempt to load a program that does not exist",
    lede: "The transaction named a program, and the cluster it was sent to has nothing at that address. No instruction ran, no account was touched, and the simulation result carries an empty log and zero compute units — the loader stopped before the first program could start. The cause is almost never the program's code: it is a program id from another cluster, a deploy that wrote a different address than the client uses, or a local validator that was never given the program.",
    definition: "ProgramAccountNotFound is the runtime's answer when a transaction references a program id with no executable account on the target cluster. The RPC reports it as simulation error -32002 with the message \"Attempt to load a program that does not exist\", and the payload names ProgramAccountNotFound.",
    quick: {
      head: "Nothing is deployed at that address on this cluster",
      lines: [
        "<b>The payload names it:</b> <code>err: \"ProgramAccountNotFound\"</code>, <code>unitsConsumed: 0</code>, no logs — the loader failed before any program ran.",
        "<b>First suspect: cluster.</b> A mainnet program id sent to devnet, or a devnet program sent to mainnet, has no account to load.",
        "<b>Second suspect: your own id.</b> <code>declare_id!</code>, <code>Anchor.toml</code> and the deployed address must be the same; <code>anchor keys sync</code> fixes the common drift.",
        "<b>Third: localnet.</b> A bare validator only has the built-in programs — anything else has to be loaded or dumped into it."
      ]
    },
    sections: [
      {
        h2: "What the runtime could not find",
        blocks: [
          { p: "A compiled transaction carries a list of program ids, one per instruction. Before executing anything, the loader resolves each of them to an executable account. When one has no account at all, there is nothing to run, and the whole transaction is rejected at simulation with <code>Transaction simulation failed: Attempt to load a program that does not exist</code>." },
          { p: "The response shape is distinctive: JSON-RPC error code -32002, <code>data.err</code> equal to <code>ProgramAccountNotFound</code>, and — the part that confirms it — <code>unitsConsumed: 0</code> with empty logs. A transaction that failed inside a program always consumed some compute units and wrote logs. Zero units means the failure happened before the first program was entered." },
          { note: "The message says load, not call. This is the loader's failure, not a program's refusal, which is why no custom error code accompanies it and why the error cannot be found in any program's error table." }
        ]
      },
      {
        h2: "The cluster is wrong before the code is",
        blocks: [
          { p: "The same program id means different things on different clusters, and an id that is famous on mainnet can be empty on devnet. This is the most common cause by a wide margin." },
          { ul: [
            "<b>Mainnet ids in a devnet client.</b> Production programs — Metaplex's metadata program, Jupiter's aggregator, most token launch pads — may not be deployed, or deployed at a different address, on devnet or testnet.",
            "<b>Devnet ids in a mainnet client.</b> The reverse, and quieter, because the mainnet transaction fails the same way with the same message.",
            "<b>Localnet with a remote id.</b> A validator running on 127.0.0.1 only knows the built-in programs and whatever was loaded into it.",
            "<b>Two endpoints, one wallet.</b> <code>Connection</code> pointing at devnet while <code>Anchor.toml</code> says localnet sends a transaction to a cluster where the program was never deployed."
          ] },
          { p: "The check is one command per id: <code>solana program show &lt;program-id&gt; --url &lt;cluster-url&gt;</code> prints the program account, its authority and its last deploy slot, or says it cannot find the account. Doing it for the id in the transaction answers the question in seconds, without reading any code." }
        ]
      },
      {
        h2: "Your own program: declare_id against the deployed address",
        blocks: [
          { p: "The second cluster of causes is your own program, and it has a specific shape: the client is calling an address that is not the address the deploy wrote to. Anchor's program id appears in three places — <code>declare_id!</code> in the program source, the <code>[programs.*]</code> section of <code>Anchor.toml</code>, and the keypair Anchor used at deploy — and all three have to agree." },
          { ol: [
            "Run <code>anchor keys list</code> to see the program id each program is built with, and compare it with the id in the error.",
            "Run <code>anchor keys sync</code>, which writes the keypair's address into <code>declare_id!</code> and <code>Anchor.toml</code>, then rebuild and deploy.",
            "Confirm the deploy landed at the id the client uses: <code>solana program show &lt;program-id&gt;</code> on the same cluster the connection points at.",
            "If the program was deployed from a different machine or a different target folder, its keypair may be a different one; the deployed address is the truth, not the one in your local file."
          ] },
          { p: "The reported cases are almost all this: a deploy that succeeded under one address while the tests called another, a deleted <code>target/</code> folder that regenerated a keypair, or an <code>Anchor.toml</code> still listing an old id under <code>[programs.localnet]</code>. The fix is a sync and a redeploy, not a code change." }
        ]
      },
      {
        h2: "Localnet has only what you put in it",
        blocks: [
          { p: "A test validator starts with the built-in programs — System, the SPL token programs, the associated token account program — and nothing else. Any program your instruction calls that is not built in has to exist in that validator, or the loader fails exactly here." },
          { ul: [
            "<b>Load at start:</b> <code>solana-test-validator --bpf-program &lt;program-id&gt; program.so --reset</code> loads a compiled program under a given id.",
            "<b>Load from Anchor:</b> a <code>[[test.genesis]]</code> entry with <code>address</code> and <code>program</code> in <code>Anchor.toml</code> loads it for <code>anchor test</code> without a hand-built validator command.",
            "<b>Copy from a cluster:</b> <code>solana program dump -u m &lt;program-id&gt; program.so</code> fetches a mainnet program so the local validator can host it.",
            "<b>Deploy your own first:</b> <code>anchor deploy --provider.cluster localnet</code>; a test suite that runs before the deploy calls an address that is not there yet."
          ] },
          { note: "The built-in token program is the exception worth remembering: it is present on every validator, so a missing token program is never this error — it is a wrong program id." }
        ]
      },
      {
        h2: "Confirming which program is missing",
        blocks: [
          { ol: [
            "Read the transaction's <code>programIdIndex</code> list — the ids the message actually references, not the ones your code names.",
            "Query each: <code>getAccountInfo(programId)</code> returning null means no account at all; an account whose owner is not a loader and whose <code>executable</code> flag is false is not a program either.",
            "Check the cluster of the connection object against the cluster you deployed to, and against <code>Anchor.toml</code>.",
            "<code>solana program show &lt;program-id&gt;</code> is the shortest confirmation: it either prints the program or reports that it does not exist."
          ] },
          { p: "The distinction between \"no account\" and \"account that is not executable\" is worth making, because they point at different fixes: the first is a missing deploy or a wrong cluster, the second is an account occupying the address that was never a program — occasionally a keypair address reused for something else." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It does not tell you which instruction referenced the missing id when there are several, and it does not tell you the cluster — the RPC you sent to already knows, but the message does not name it. Both are read from the client and the transaction, not from the error." },
          { p: "It does not mean your program has a bug, an account problem or a fee problem. Nothing was executed, so no account state, no token and no authority was involved at all." },
          { p: "And it does not mean the program was removed from the chain in general. It means it is not at that address on that cluster right now — which is a statement about one id and one endpoint." },
          { fine: "With preflight simulation on, nothing is sent and nothing is charged. With preflight off the transaction can land and fail, and then the network fee applies like any other failed transaction." }
        ]
      }
    ],
    fix: {
      name: "Fix ProgramAccountNotFound in four steps",
      intro: "Check the cluster before the code; most of these are one id pointed at the wrong endpoint.",
      steps: [
        ["Read the id and the endpoint", "Take the program id from the transaction's message and the cluster from the Connection object and Anchor.toml. A mismatch between the two is the whole error in most cases."],
        ["Ask the cluster for the program", "solana program show <program-id> --url <cluster>. No account means the program is not deployed there; an account that is not executable means something else owns the address."],
        ["Sync your own ids", "anchor keys sync rewrites declare_id! and Anchor.toml from the keypair, then rebuild and deploy, so the client and the chain agree on one address."],
        ["Load it into localnet", "For a local validator, add --bpf-program or a [[test.genesis]] entry, or dump the program from the cluster it lives on, and restart the validator with --reset."]
      ]
    },
    tools: [
      ["Guides", "The longer guides on deployment, program ids and running a local validator.", "/guides/"],
      ["Dev tools", "Browser tools for the small jobs around a deploy — the hub with every free tool listed.", "/dev-tools/"],
      ["Solana glossary", "Program id, programdata, deploy and executable account defined.", "/glossary/"],
      ["Error hub", "IncorrectProgramId, Program failed to complete and the other runtime refusals beside this one.", "/errors/"]
    ],
    faq: [
      ["What does \"Attempt to load a program that does not exist\" mean?", "It is the runtime's ProgramAccountNotFound result: one of the program ids in the transaction has no executable account on the cluster it was sent to, so the loader stopped before any instruction ran. That is why the simulation shows zero compute units and no logs."],
      ["Why does it happen on devnet but not on mainnet?", "Because the two clusters host different programs. A production id such as a Metaplex or aggregator program may not be deployed on devnet, or deployed at a different address, so the same client that works on mainnet finds nothing to load."],
      ["Does anchor keys sync fix this error?", "It fixes the version caused by a program id mismatch: Anchor writes the keypair's address into declare_id! and Anchor.toml, so the client, the build and the deploy all use one address. It does nothing for a cluster mismatch or a program that was never deployed."],
      ["Am I charged when this happens?", "With preflight simulation on, nothing is sent, so nothing is charged. With preflight disabled the transaction can land and fail with the same reason, and then the network fee is charged as for any landed transaction."]
    ],
    related: ["incorrect-program-id", "program-failed-to-complete", "network-request-failed"]
  },

  /* ======================= 55 · unknown signer ======================= */
  {
    slug: "unknown-signer-error",
    code: "SIGN",
    short: "unknown signer",
    title: "Solana unknown signer: the keypair has no signature slot",
    desc: "Error: unknown signer means web3.js was handed a keypair the message does not mark as a signer. Compare the instruction flags with the keypairs you pass.",
    keywords: "unknown signer solana, error unknown signer, web3.js unknown signer, walletsendtransactionerror unknown signer, anchor signer vs uncheckedaccount, transaction partialsign error, solana sign transaction wrong signer",
    eyebrow: "Error 55 · Signing",
    h1: "unknown signer — the keypair has no slot to sign",
    lede: "This one is thrown by the client library, not by the chain. A transaction is a message plus a list of signatures, and the message decides which addresses need one by marking accounts as signers. Hand web3.js a keypair for an address that no instruction marks as a signer and it has nowhere to put the signature, so it refuses before anything is sent. The fix is in how the instruction was built, and the two lists you need to compare are both already in the transaction object.",
    definition: "unknown signer is an @solana/web3.js error raised while signing: a keypair was passed for an address that appears in no instruction's signer list, so the compiled message has no signature slot for it and the library refuses with the address in the message.",
    quick: {
      head: "The message does not ask for that signature",
      lines: [
        "<b>It is client-side.</b> <code>Transaction._addSignature</code> throws it before a request is made, so nothing reached the network and nothing was charged.",
        "<b>Signing follows the flags.</b> Only accounts with <code>isSigner: true</code> in the instruction's keys get a slot in the message.",
        "<b>Usually an account type.</b> Anchor's <code>Signer&lt;'info&gt;</code> sets that flag; <code>UncheckedAccount</code> and <code>AccountInfo</code> do not, whatever the client passes.",
        "<b>PDAs never sign from a client.</b> A program address is signed by the program, with <code>invoke_signed</code> and its seeds."
      ]
    },
    sections: [
      {
        h2: "Signing follows the compiled message",
        blocks: [
          { p: "When a transaction is compiled, the runtime reads every instruction's key list and collects the accounts that must sign into the message header. The <code>signatures</code> array is built from exactly those accounts, in that order. Signing is then a lookup: find the slot whose public key matches the keypair, write 64 bytes into it." },
          { p: "If the lookup finds nothing, web3.js throws <code>Error: unknown signer: &lt;base58 address&gt;</code> from <code>Transaction._addSignature</code>, the function behind <code>sign</code> and <code>partialSign</code>. The address in the message is the keypair you passed, which is the useful part: it tells you which key has no slot, and the fix is to stop passing it or to make the instruction mark it." },
          { note: "The error is not a failed signature. A signature that does not verify is <code>Signature verification failed</code>, which happens after the transaction is sent; this one happens before it exists as bytes on the wire." }
        ]
      },
      {
        h2: "Why the flag is missing",
        blocks: [
          { p: "The signer flag comes from the program, not from the client's intentions. A client can only pass accounts; whether an account is a signer is decided by what the program declares when the instruction is built." },
          { ul: [
            "<b>Anchor's account type.</b> A field declared as <code>Signer&lt;'info&gt;</code> is marked as a signer in the IDL and in every instruction built from it. <code>AccountInfo</code>, <code>UncheckedAccount</code> and <code>Account&lt;'info, T&gt;</code> are not, so a client that passes a keypair for one of those has an extra keypair and no slot.",
            "<b>A program upgrade changed the struct.</b> The IDL the client was generated against said signer; the deployed program says otherwise, or the reverse. Either way the transaction is built from the stale list.",
            "<b>The keypair is for a derived address.</b> A PDA has no private key, and no client can produce its signature. Passing a wallet that happens to equal a PDA's address is never the fix.",
            "<b>The fee payer was not added.</b> The payer signs by definition, but if the transaction was assembled from instructions and the payer was never set, the keypair passed for it has no slot either.",
            "<b>The signer is only needed by an inner instruction.</b> The compiled message carries the outer instruction's flags; a key that a CPI will need is not automatically a signer at the top level."
          ] },
          { p: "In every case the mismatch is between two lists that both exist in the client: the accounts the instruction marks as signers, and the keypairs handed to <code>sign</code> or <code>partialSign</code>." }
        ]
      },
      {
        h2: "The three shapes it is reported in",
        blocks: [
          { ol: [
            "<b>Plain web3.js.</b> <code>Error: unknown signer: &lt;address&gt;</code> with a stack trace through <code>Transaction._addSignature</code>, <code>_partialSign</code> and <code>partialSign</code>. This is the backend or test case signing with the wrong keypair.",
            "<b>Through a wallet.</b> <code>WalletSendTransactionError: unknown signer: &lt;address&gt;</code> appears when the transaction requires a signature the connected wallet does not hold — a shop or authority key from a server — and the wallet rejects it before signing. The wrapper is the wallet's; the underlying message is the same.",
            "<b>Through Anchor's provider.</b> <code>provider.sendAndConfirm(tx, [keypair])</code> forwards the keypairs to <code>partialSign</code>, so an account that the IDL does not mark as a signer produces the same error inside <code>AnchorProvider</code>, one frame deeper."
          ] },
          { p: "The wrapper matters when you search for the message: the same failure is quoted as a web3.js error, a Phantom error and an Anchor provider error, and all three are the same missing signer slot." }
        ]
      },
      {
        h2: "Finding the mismatch in one run",
        blocks: [
          { p: "Both halves are recoverable from the transaction object, and printing them side by side usually ends the investigation immediately." },
          { ol: [
            "<b>Expected signers:</b> flatten the instructions' keys and keep the ones with <code>isSigner: true</code>, then deduplicate the pubkeys.",
            "<b>Provided signers:</b> the keypairs you passed, mapped to <code>publicKey.toBase58()</code>.",
            "<b>Compare.</b> The address in the error appears in the second list and not in the first, or the first list contains an address you never provided — which is the other failure, a missing signature.",
            "<b>Re-simulate.</b> With the right keypairs, a simulation runs the transaction for free and shows whether the accounts are also correct."
          ] },
          { p: "For an Anchor client the IDL is the faster source: each account in the instruction has an <code>isSigner</code> and <code>isMut</code>, and the accounts object you build has to line up with it name for name. A mismatch usually shows as one account passed in the wrong field rather than as a missing signer." }
        ]
      },
      {
        h2: "The fixes, in order of how often they apply",
        blocks: [
          { ul: [
            "<b>Stop passing the extra keypair.</b> If no instruction asks it to sign, it does not belong in the signer list. This is the fix for a test that passes a data account as a signer, and for a client that signs with the payer twice.",
            "<b>Make the account a signer in the program.</b> If the account really must sign — an authority, a creator, a new keypair-created account — declare it as <code>Signer&lt;'info&gt;</code>, redeploy, and regenerate the IDL the client uses.",
            "<b>Sign PDAs inside the program.</b> Pass the PDA as an account and let the program call the token or system program with <code>invoke_signed</code> and its seeds; a client keypair for a PDA does not exist.",
            "<b>Collect signatures in the right order.</b> For a partially signed transaction, build it once, sign with the keys that exist, serialize with <code>requireAllSignatures: false</code>, and add the remaining signatures where they are available."
          ] },
          { note: "If the error came through a wallet, the wallet is only the messenger. The transaction was built with an authority the connected account cannot provide, and the fix is on the build side." }
        ]
      },
      {
        h2: "What unknown signer does not mean",
        blocks: [
          { p: "It does not mean the keypair or the private key is wrong. Nothing verified it — the library only checked whether the message has a slot with that address." },
          { p: "It does not mean a transaction failed. Nothing was sent, so no fee was paid and no account changed; the error exists precisely because the library stopped before serialising." },
          { p: "And it does not mean the program rejected you. A program that receives an instruction without a signature it needs answers with a runtime error about the missing signer, which is a different message, page and fix." },
          { fine: "Both halves of the comparison are in the transaction object, so the diagnosis costs nothing and needs no wallet, no RPC call and no simulation." }
        ]
      }
    ],
    fix: {
      name: "Clear unknown signer in four steps",
      intro: "Compare the message's signer list with the keypairs you pass; one of them has no counterpart.",
      steps: [
        ["Read the address in the error", "The message names the keypair with no slot. Find it in your code — it is the account you passed as a signer, not the one you meant to sign with."],
        ["Print the expected signers", "Flatten the transaction's instructions, keep keys with isSigner true, and deduplicate. That list is what the message will ask for."],
        ["Print the provided keypairs", "Map the keypairs you passed to their public keys and compare. An address in one list and not the other is the whole diagnosis."],
        ["Fix the build, not the signature", "Drop the extra keypair, or declare the account as a Signer in the program and redeploy with a fresh IDL, or sign the PDA inside the program with invoke_signed."]
      ]
    },
    tools: [
      ["Wallet X-ray", "Which accounts a wallet has signed for and how often, useful when a transaction asks for a key it never used.", "/#scanPanel"],
      ["Guides", "The longer guides on transaction building, signing and Anchor account types.", "/guides/"],
      ["Solana glossary", "Signer, fee payer, PDA, partial sign and compiled message defined.", "/glossary/"],
      ["Error hub", "Signature verification failed, MissingRequiredSignature and the other signing errors beside this one.", "/errors/"]
    ],
    faq: [
      ["What does \"Error: unknown signer\" mean on Solana?", "It is an @solana/web3.js error thrown while signing: a keypair was passed for an address that no instruction marks as a signer, so the compiled message has no signature slot for it. Nothing was sent, so no fee was charged and no state changed."],
      ["Why does my transaction fail with unknown signer when I partial sign?", "Because partialSign signs by slot: it looks for the keypair's address in the message's signer list and throws when it is not there. The account you passed is either not a signer in the instruction, or the instruction was built from an IDL that no longer matches the deployed program."],
      ["How do I fix WalletSendTransactionError: unknown signer?", "That wrapper comes from the wallet, which cannot produce a signature for an authority the connected account does not hold. Build the transaction so the connected wallet is the only required signer, or have the server add its signature first and send the partially signed transaction for the wallet to complete."],
      ["Can a program address be signed from a client?", "No. A program-derived address has no private key, so no client keypair can sign for it. The program signs with invoke_signed and its seeds, and the client only passes the account; a client that tries to sign for a PDA gets unknown signer every time."]
    ],
    related: ["missing-required-signature", "signature-verification-failed", "wallet-sign-transaction-error"]
  }
  /* END-OF-BATCH5 */
];

module.exports = { ERRORS5 };
