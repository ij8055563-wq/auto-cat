/* =====================================================================
   Batch 7 of the /errors/ cluster: five messages from the layer that
   runs between the wallet and the chain — the runtime that loads a
   transaction, the Anchor constraint that never passed, the JSON-RPC
   server that broke on its own work, and the ownership rule a program
   breaks by writing someone else's account.

     Transaction load:  sanitize-failure,
                        max-loaded-accounts-data-size-exceeded
     Anchor:            anchor-constraint-raw-2003
     JSON-RPC:          json-rpc-internal-error-32603
     Runtime:           external-account-data-modified

   Every code, message and limit on these five pages was read on
   10 December 2026 from a primary source rather than remembered:

     SanitizeFailure        TransactionError::SanitizeFailure in
                            anza-xyz/solana-sdk transaction-error/src/lib.rs,
                            Display arm "Transaction failed to sanitize
                            accounts offsets correctly", with the doc comment
                            that account locks are not taken for that
                            transaction; the From<SanitizeError> and
                            From<SanitizeMessageError> impls in the same file
                            decide which lookup-table failures surface as
                            this variant.
     MaxLoadedAccounts…     TransactionError::MaxLoadedAccountsDataSizeExceeded,
                            Display "Transaction exceeded max loaded accounts
                            data size cap"; the cap
                            MAX_LOADED_ACCOUNTS_DATA_SIZE_BYTES = 64 * 1024 *
                            1024 in anza-xyz/agave
                            program-runtime/src/execution_budget.rs; the check
                            itself in svm/src/account_loader.rs (saturating
                            add of data_size, error when the running total
                            passes the requested limit); the neighbouring
                            InvalidLoadedAccountsDataSizeLimit message; and
                            ComputeBudgetInstruction::SetLoadedAccountsDataSizeLimit
                            (discriminator 4, u32 bytes) in
                            solana-sdk compute-budget-interface/src/lib.rs.
     2003                   ErrorCode::ConstraintRaw = 2003, msg "A raw
                            constraint was violated", ERROR_CODE_OFFSET = 6000
                            and #[error_code(offset = 0)] on the built-in
                            list, all in solana-foundation/anchor
                            lang/error/src/lib.rs; the log format strings in
                            AnchorError::log (account, source and the
                            Left/Right compared values).
     -32603                 JSON-RPC 2.0 reserved internal-error code, and the
                            Error::internal_error() paths in anza-xyz/agave
                            rpc/src/rpc.rs where a lookup that should have
                            found a value did not.
     EADM                   InstructionError::ExternalAccountDataModified,
                            Display "instruction modified data of an account
                            it does not own", in
                            anza-xyz/solana-sdk instruction-error/src/lib.rs,
                            next to ExternalAccountLamportSpend and
                            ModifiedProgramId.

   Same shape as the first sixty-five (see tools/errors-pages.data.js for
   the field list) and the same rules: free public data only, no wallet,
   no promise of profit, no holder count, and every page says what its
   explanation cannot prove.
   ===================================================================== */
"use strict";

const ERRORS7 = [
  /* ======================= 66 · Sanitize failure ======================= */
  {
    slug: "sanitize-failure",
    code: "Sanitize",
    short: "Transaction failed to sanitize",
    eyebrow: "Error 66 · Transaction load",
    title: "Sanitize failure: the message points at an account it lacks",
    desc: "Transaction failed to sanitize accounts offsets correctly means the message indexes an account it does not carry: how to find the mismatched index and rebuild the transaction.",
    keywords: "failed to sanitize accounts offsets correctly, sanitize failure solana, transaction sanitize error, solana invalid account index, versioned transaction lookup table mismatch, solana message account keys, sanitize_failure",
    h1: "Transaction failed to sanitize accounts offsets correctly — the message indexes an account it does not list",
    lede: "Before a Solana node runs a single instruction it reads the message as a set of pointers: each instruction names its accounts by index into one list, and every byte of instruction data sits at an offset inside that data buffer. Sanitization is the pass that checks those pointers land inside the list. When one does not, the runtime answers with SanitizeFailure, whose full sentence is Transaction failed to sanitize accounts offsets correctly. Nothing was executed, no program was called and no account was read, because the message was never accepted as runnable. The repair is almost always in the code that assembled the message, not in the chain.",
    definition: "SanitizeFailure is the Solana transaction error raised when a message fails the structural checks that run before execution — an instruction index, an account index or a data offset that points outside the arrays the message carries.",
    quick: {
      head: "The message was rejected as malformed before any program ran — fix the assembly, not the chain",
      lines: [
        "<b>What you see:</b> <code>Transaction simulation failed: Transaction failed to sanitize accounts offsets correctly</code>, or a bare <code>SanitizeFailure</code> in a web3.js send error.",
        "<b>What it means:</b> an instruction in the message names an account by a number the account list does not have, so the runtime refused the whole message.",
        "<b>Where it comes from:</b> a hand-built message, a lookup table that resolved to fewer addresses than expected, or a client and node that disagree about the message format.",
        "<b>What it is not:</b> an insufficient balance, a bad program id or a missing account. Every one of those errors needs a message that sanitized first."
      ]
    },
    sections: [
      {
        h2: "What sanitization actually checks",
        blocks: [
          { p: "A Solana message is a flat structure: a header, a list of account keys, a recent blockhash, a list of instructions. Each instruction stores the indexes of its accounts rather than the addresses themselves, and its data is a byte array measured from its own start. Sanitization walks that structure and proves every index and every offset lands inside the arrays it refers to, so that later code can trust the numbers without re-checking them." },
          { ul: [
            "<b>Account indexes</b> must point into the message's account list, including the read-only addresses a lookup table contributes.",
            "<b>Instruction data offsets</b> must describe a length that stays inside the data buffer.",
            "<b>The header</b> must agree with the list: the number of required signatures and read-only accounts has to fit the keys that follow.",
            "<b>The overall shape</b> must be a message the runtime knows, which is why an unsupported transaction version surfaces at a neighbouring check rather than here."
          ] },
          { p: "A transaction that fails this pass never reaches the loader, so nothing is looked up: no lamports are read, no program account is fetched and no fee is charged for compute. That is the useful part of the error. It rules out every state problem in this dictionary in one line, and points at the code that built the bytes." },
          { note: "Agave's own comment on the variant adds a second consequence: because account locks were never taken for this transaction, the runtime does not unlock anything for it either. The failure happens before the lock set exists." }
        ]
      },
      {
        h2: "Four ways a message stops lining up",
        blocks: [
          { p: "The error text says offsets, but the mismatch is usually one step earlier: the client thought an address would be at index 9 and the runtime only has eight addresses. These are the four shapes that produce it in practice." },
          { table: {
            head: ["Cause", "What went wrong", "What it looks like"],
            rows: [
              ["Lookup table resolved short", "A versioned transaction references an address that the table did not return, so the assembled key list is shorter than the indexes assume.", "Fails only on versioned transactions; works with a legacy message built from the same instructions."],
              ["Hand-built message", "Instruction account indexes written by hand, or copied from a build with a different account order.", "Fails immediately and identically on every run, with no state involved."],
              ["Header and keys disagree", "A required signature or read-only flag count edited without editing the key list, common in tests that patch a message.", "Fails before simulation reports anything about balances."],
              ["Serialized bytes edited", "A signed transaction modified after signing, or a base64 blob truncated in transit.", "Often paired with a signature or version error, depending on which check reads first."]
            ]
          } },
          { p: "A fifth case belongs in the list only because it looks like this one: a client library and a node on different message layouts. A field added in a newer version shifts every offset after it, and the node reads a length where the client wrote an index. The error text is identical, so the version pair is the first thing to print." }
        ]
      },
      {
        h2: "The lookup table is the usual suspect",
        blocks: [
          { p: "Legacy messages carry every address inline, so their key list is fixed at build time and mismatches are rare. Versioned messages move addresses into an address lookup table and reference them by index into the table. That indirection is where most of these failures come from, because the table is fetched at a moment that matters." },
          { ol: [
            "Fetch the lookup table account, read its addresses, and compare the count with what the message expects after its inline keys.",
            "Check the table's own slot history: an address added to the table in a later slot is not visible to a message built against an earlier one.",
            "Build the message and the table read from the same fetch, not from a cache that can age between the read and the send.",
            "If the table is invalid rather than short — wrong owner, wrong data — expect a lookup-table error instead of this one, because the loader reports those separately."
          ] },
          { warn: "A message that sanitizes in a test and fails in production usually built its keys from a different table state. Print the resolved address count in both places before changing any instruction." }
        ]
      },
      {
        h2: "Telling it apart from its neighbours",
        blocks: [
          { table: {
            head: ["Message", "Layer", "What it tells you"],
            rows: [
              ["Transaction failed to sanitize accounts offsets correctly", "Structure, before load", "The message is malformed; nothing was read."],
              ["Transaction contains an invalid instruction", "Structure, before load", "The instruction data itself does not parse."],
              ["Unsupported transaction version", "Version negotiation", "The message format is not one this node accepts."],
              ["Transaction simulation failed", "Execution, against state", "The message ran and a program returned an error."]
            ]
          } },
          { p: "The order matters when a client shows one line. A malformed message cannot produce a simulation result, so a wallet that reports a simulation failure has already passed sanitization — the problems are in different layers even when the same transaction triggers both symptoms after a partial fix." }
        ]
      },
      {
        h2: "Rebuilding without guessing",
        blocks: [
          { p: "Because the check is structural, the answer is a reproducible build rather than a retry. The goal is a message whose account list and instruction indexes are produced by one function in one pass." },
          { ul: [
            "<b>Rebuild from the instructions,</b> not from a serialized message kept in a variable; let the library derive the key list from the instructions it is given.",
            "<b>Compile the message last,</b> after every account is known, so a late lookup-table read cannot land after the indexes were computed.",
            "<b>Log the key count next to the highest index</b> any instruction uses. A mismatch is visible as one number larger than the other.",
            "<b>Keep a legacy fallback</b> for the rare case where table resolution is the problem: a legacy message with more inline addresses avoids the indirection entirely, at the cost of size."
          ] },
          { fine: "A single-key transaction that fails here is almost always a truncated or hand-edited base64 blob, because a builder that derived its own indexes cannot produce this shape." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the accounts exist, whether the payer has funds, or whether any program would have accepted the instruction, because none of that was checked. It also cannot tell you which instruction is at fault: the message is judged as a whole, and the runtime does not name the index that failed." },
          { p: "That is why the fix starts with the builder. A message that sanitizes is not necessarily correct — a wrong account in the right slot passes this check and fails later with an instruction error from the program that received it." },
          { fine: "If the same build sanitizes on one machine and not on another, compare the client library versions before comparing anything else; a message layout difference reproduces exactly this way." }
        ]
      }
    ],
    fix: {
      name: "Make the message and its indexes one build",
      intro: "The check is structural and deterministic, so the repair is to rebuild from instructions and compare two numbers.",
      steps: [
        ["Print the message, not the sent bytes", "Log the compiled message's account key count and the highest account index used by any instruction; one number larger than the other names the fault immediately."],
        ["Rebuild from instructions", "Compile the message after every account and lookup table is known, and let the library derive the key list instead of assembling indexes by hand."],
        ["Pin the library versions", "Print the client library and the node version together when the failure appears on one machine only; a message layout difference looks exactly like a bad index."],
        ["Re-read the lookup table for each build", "Fetch the table in the same pass that compiles the message, so an address added or a cache aged between two reads cannot shrink the resolved list."],
        ["Fall back to a legacy message", "If the table resolution is what fails, build the same instructions as a legacy message and confirm it sanitizes, which separates a table problem from a builder problem."]
      ]
    },
    tools: [
      ["Invalid instruction data", "The neighbouring structural check: the message is fine and the instruction data does not parse.", "/errors/invalid-instruction-data.html"],
      ["Unsupported transaction version", "When the message format, rather than its offsets, is what the node refuses.", "/errors/unsupported-transaction-version-32015.html"],
      ["Lookup table not found", "When the versioned message cannot find the table it references at all.", "/errors/address-lookup-table-not-found.html"],
      ["JSON formatter", "Paste a serialized message or a simulation reply and read its fields as a tree, in the browser.", "/dev/"]
    ],
    faq: [
      ["What does Transaction failed to sanitize accounts offsets correctly mean?", "It means the runtime read the message and found an account index or a data offset that points outside the arrays the message carries, so it refused the message before loading any account. The transaction never executed: no program ran, no balance was read and no compute was spent. The fault is in the code that assembled the message, whether it was a lookup table that resolved short, a hand-built index list or a client on a different message layout."],
      ["Why does it happen only with versioned transactions?", "Because only a versioned message uses a lookup table to supply part of its account list. If the table returns fewer addresses than the message expects, the compiled index list is shorter than the indexes the instructions use. Legacy messages carry every address inline, so their list cannot come up short this way, and the same instructions built as a legacy message usually sanitize."],
      ["Was I charged a fee for this failure?", "No compute ran, so there is no fee for execution. If the transaction never reached a leader it costs nothing at all; if a wallet sent it and the runtime rejected it at this stage, no instructions were processed. Treat the error as free to repeat, and fix the build rather than resending the same bytes."],
      ["Can a valid transaction produce this error after signing?", "Yes, if the bytes were altered after signing: a truncated base64 blob, a manually patched message, or a serialized transaction edited to change a fee. In that case expect a signature or version complaint next to this one, because the edit changes the message that the signature covers. Rebuild and re-sign rather than repairing the blob."]
    ],
    related: ["unsupported-transaction-version-32015", "invalid-instruction-data", "address-lookup-table-not-found"]
  },

  /* ======================= 67 · Max loaded accounts data ======================= */
  {
    slug: "max-loaded-accounts-data-size-exceeded",
    code: "MLA",
    short: "Loaded accounts data cap exceeded",
    eyebrow: "Error 67 · Transaction load",
    title: "Max loaded accounts data exceeded: the 64 MiB read cap",
    desc: "Transaction exceeded max loaded accounts data size cap means one transaction tried to read more account data than its 64 MiB budget allows — what counts, and how to split it.",
    keywords: "max loaded accounts data size exceeded, transaction exceeded max loaded accounts data size cap, solana 64 mib limit, setloadedaccountsdatasizelimit, solana transaction too many accounts, loaded accounts data size limit, solana swap simulation failed cap",
    h1: "Transaction exceeded max loaded accounts data size cap — one transaction tried to read more than 64 MiB of accounts",
    lede: "Solana caps two different things that people confuse: how much compute a transaction may spend, and how much account data it may read. The second cap is the quieter one, and this is the error it produces. Every account a transaction loads counts toward a single transaction-wide budget — the accounts the instructions name, the program accounts behind each invocation, and the accounts those programs pull in themselves during cross-program calls. The default budget is 64 MiB. Ask for more than that and the loader stops with Transaction exceeded max loaded accounts data size cap, before any instruction runs.",
    definition: "MaxLoadedAccountsDataSizeExceeded is the transaction error raised while loading accounts when the total data size of every account the transaction touches exceeds the transaction-wide loaded accounts data size limit, which defaults to 64 MiB.",
    quick: {
      head: "It is a read budget, not a packet size — the transaction was too wide, not too long",
      lines: [
        "<b>What you see:</b> <code>Transaction simulation failed: Transaction exceeded max loaded accounts data size cap</code>, usually on a large swap, a batch transfer or a program with big state accounts.",
        "<b>What it means:</b> the sum of every account's data the transaction would load passed the limit — 64 MiB by default (67,108,864 bytes).",
        "<b>What counts:</b> every distinct account loaded once, including program accounts and the accounts a cross-program call adds, not just the ones your instructions name.",
        "<b>The two repairs:</b> touch fewer and smaller accounts, or raise the limit with the compute budget instruction that sets it — and split the work when neither is enough."
      ]
    },
    sections: [
      {
        h2: "Two budgets, and this is the other one",
        blocks: [
          { p: "A transaction carries a compute budget measured in compute units and an account budget measured in bytes. The first one is famous because wallets surface it constantly; the second appears only when a transaction is unusually wide. They are separate: a transaction can sit far under 200,000 compute units and still fail here, because it asked the loader to bring in more data than the byte budget allows." },
          { table: {
            head: ["Budget", "Unit", "Set by", "Exceeded error"],
            rows: [
              ["Compute", "compute units", "First instruction or the default", "Program failed to complete / compute budget exceeded"],
              ["Account data", "bytes", "SetLoadedAccountsDataSizeLimit or the 64 MiB default", "This page"],
              ["Packet size", "bytes of the serialised transaction", "Fixed at 1232 bytes", "Transaction too large"]
            ]
          } },
          { p: "The three failures look similar in a wallet and mean completely different things. A packet that is too large cannot even be submitted; a compute budget that runs out means instructions executed and were rolled back; this one means the accounts were never loaded, so no instruction started." }
        ]
      },
      {
        h2: "What actually counts toward the budget",
        blocks: [
          { p: "The loader adds the data length of each account as it loads it and compares the running total with the limit the transaction requested. Because loading is keyed by address, the same account loaded twice is counted once, which is why a transaction that names the same pool five times is cheaper here than one that names five pools." },
          { ul: [
            "<b>The accounts your instructions name</b>, including read-only ones, each counted at full data length.",
            "<b>The program accounts behind every invocation</b>, because a program has to be loaded to run, and a large program is a large read.",
            "<b>Accounts added by cross-program calls</b>, which the called program names and the loader still has to fetch.",
            "<b>Token and mint accounts</b>, which are small individually and add up in a batch: a transfer of forty mints loads forty token accounts and forty mints."
          ] },
          { p: "The practical consequence is that a transaction's width is set by the state it reads, not by the number of instructions you wrote. One instruction into a program with a few kilobytes of state can cost less than a single instruction that touches a hundred token accounts." },
          { note: "The running total is kept in a saturating counter: a single account larger than four gigabytes is treated as over the limit rather than overflowing. It is a rare case, but it is one of the paths that produce this error without any arithmetic of yours being wrong." }
        ]
      },
      {
        h2: "The instruction that sets the limit",
        blocks: [
          { p: "The compute budget program can set this limit explicitly with SetLoadedAccountsDataSizeLimit, the fourth instruction variant, which takes one u32 of bytes. A zero is rejected with its own message — LoadedAccountsDataSizeLimit set for transaction must be greater than 0 — so a client that passes an uninitialised variable gets that error rather than this one." },
          { ol: [
            "Build the local figure first: sum the data length of every account the transaction touches, including programs and cross-program accounts.",
            "If the sum is close to the default, set the limit explicitly to a value above it — 64 MiB (67,108,864 bytes) is the figure Agave's own source describes as the total a transaction may load.",
            "Send the instruction as part of the same transaction, ahead of the instructions it covers, because the limit applies when accounts are loaded.",
            "Simulate before sending; the error appears at load time, so a simulation is enough to prove the figure fits."
          ] },
          { warn: "Raising the limit does not make a wide transaction cheap. A transaction that loads 60 MiB of accounts pays for that in load time on every block it is tried, so a split is usually better than a raise." }
        ]
      },
      {
        h2: "Where people meet it",
        blocks: [
          { p: "This is not a beginner error. It shows up in code that already works, once an input gets larger than the test case." },
          { ul: [
            "<b>Multi-hop swaps</b> routed across several pools, each with its own accounts and often its own program.",
            "<b>Batch transfers and airdrops</b> that put forty or a hundred token accounts into one transaction.",
            "<b>Programs with large state</b>, such as an order book or a registry that stores everything in a handful of accounts.",
            "<b>Deep cross-program calls</b>, where each called program brings its own accounts and its own program account into the same budget."
          ] },
          { p: "The same transaction under a different route often passes, which is why the error can look intermittent: the router chose a longer path, or a pool was created that the route now prefers." }
        ]
      },
      {
        h2: "Splitting the work",
        blocks: [
          { p: "When the sum genuinely exceeds the cap, the transaction has to become two. The design question is what boundary is safe: a split inside a swap changes prices between the halves, while a split between independent transfers changes nothing." },
          { ol: [
            "Group instructions that must be atomic — a swap and its slippage check — and keep them together.",
            "Move independent actions into their own transactions: airdrops in batches of twenty, claims per mint.",
            "Check the atomic group's own size before splitting it; a single swap over the cap needs a different route, not a smaller one.",
            "Order the split so a failure in the second transaction leaves state you can see, rather than a half-applied plan you cannot."
          ] },
          { fine: "A batch that fails at this cap also costs the fee of the attempt, so measure the account sum once in the builder rather than discovering the width through repeated failures." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which account tipped the total, how far over the limit the transaction was, or whether raising the limit would be enough. The error is a single line with a single meaning: the sum passed the limit. It also says nothing about whether the transaction would have succeeded had it fit — a transaction that loads too much and one that would have failed for a program reason look identical here." },
          { p: "And it cannot tell you the limit that was in effect, because the message is the same whether the default applied or an instruction set it. The transaction's own compute budget instruction is the only record, which is why it is worth logging what your builder set." },
          { fine: "If a transaction is near the cap, prefer fewer accounts over a higher limit: the second makes the failure rarer and the confirmation slower." }
        ]
      }
    ],
    fix: {
      name: "Measure the width, then shrink or split",
      intro: "Sum what the transaction loads, compare it with the cap, and choose between a higher limit and a narrower transaction.",
      steps: [
        ["Sum the accounts the transaction touches", "Add the data length of every account your instructions name, every program invoked and every account a cross-program call adds; token batches are the usual total."],
        ["Compare with 64 MiB", "The default limit is 67,108,864 bytes. A sum under it that still fails means an instruction lowered it — read the compute budget instructions in the transaction."],
        ["Set the limit explicitly when it is close", "Add SetLoadedAccountsDataSizeLimit with a value above your measured sum, ahead of the instructions, and simulate to confirm the load passes."],
        ["Split independent work", "Airdrops and claims go in batches in separate transactions; keep only the actions that must be atomic — a swap and its checks — in one."],
        ["Re-route rather than shrink a swap", "A single swap over the cap needs a shorter route or a different pool, not a smaller amount, because the accounts it reads do not change with size."]
      ]
    },
    tools: [
      ["Compute budget exceeded", "The other budget: units spent during execution rather than bytes loaded before it.", "/errors/compute-budget-exceeded.html"],
      ["Transaction too large", "The fixed 1232-byte packet limit, which is about how long the transaction is rather than how wide.", "/errors/transaction-too-large.html"],
      ["Sanitize failure", "The structural check that runs before loading, when the message's own indexes do not line up.", "/errors/sanitize-failure.html"],
      ["Slippage and depth", "Check whether a route is worth splitting: pool depth at your size, per hop.", "/scan/"]
    ],
    faq: [
      ["What does Transaction exceeded max loaded accounts data size cap mean?", "It means the transaction would load more account data than its transaction-wide budget allows. The loader adds the data length of every account it fetches — the ones your instructions name, the program accounts behind each call and the accounts a cross-program call adds — and stops when the running total passes the limit. The default limit is 64 MiB, or 67,108,864 bytes. No instruction executes, so nothing is transferred or swapped."],
      ["How is this different from compute budget exceeded?", "Compute units are spent while instructions execute, and the error arrives after some work has been done. Loaded accounts data is counted before execution begins, when accounts are fetched. A transaction can fail this one with a tiny compute budget or fail the compute one while loading almost nothing, because the two budgets measure unrelated things."],
      ["Can I just raise the limit?", "You can set it with the compute budget instruction SetLoadedAccountsDataSizeLimit, which takes a byte count and rejects zero. The default is 64 MiB and Agave's own source describes that as the total a transaction may load, so raising the limit helps a transaction that asked for less than it needs but does not make an arbitrarily wide transaction runnable. Splitting is usually the better fix."],
      ["Why does my batch work with ten tokens and fail with forty?", "Because each token pair loads a token account and a mint, and often a pool and a program as well. Ten pairs fit comfortably; forty of them can pass the cap even though every individual account is small and the transaction still fits in 1232 bytes if there are no signatures to add. Batch in twenties and measure rather than guessing."]
    ],
    related: ["compute-budget-exceeded", "transaction-too-large", "sanitize-failure"]
  },

  /* ======================= 68 · Anchor 2003 ======================= */
  {
    slug: "anchor-constraint-raw-2003",
    code: "2003",
    short: "AnchorError 2003 ConstraintRaw",
    eyebrow: "Error 68 · Anchor constraint",
    title: "Anchor 2003 ConstraintRaw: a constraint returned false",
    desc: "AnchorError 2003 ConstraintRaw (0x7d3) is the catch-all constraint failure: which account failed, how to read the log, and the neighbours 2004, 2006 and 2012.",
    keywords: "anchorerror 2003, constraintraw, a raw constraint was violated, anchor constraint error, error number 2003, 0x7d3, anchor custom program error 2003, anchor constraint expression false",
    h1: "AnchorError 2003 ConstraintRaw — a constraint expression evaluated to false",
    lede: "Anchor checks accounts before your handler runs, and most of those checks have their own number: 2000 for a mutability rule, 2002 for a missing signature, 2006 for a seed that did not derive. ConstraintRaw is the number for every check that does not: the ones you write yourself as constraint = some_expression. When that expression evaluates false, the program never reaches your code and the transaction fails with custom program error 0x7d3, which the Anchor log spells out as Error Code: ConstraintRaw. Error Number: 2003. This page is about reading that line and finding the account it names.",
    definition: "ConstraintRaw (Anchor error 2003) is returned when a constraint expression written in an accounts struct evaluates to false, so the account validation fails before the instruction handler is entered.",
    quick: {
      head: "Your own `constraint =` expression said no — the log names the account, the expression is in your struct",
      lines: [
        "<b>What you see:</b> <code>custom program error: 0x7d3</code> from the transaction, and <code>AnchorError caused by account: &lt;name&gt;. Error Code: ConstraintRaw. Error Number: 2003.</code> in the program log.",
        "<b>What it means:</b> a <code>constraint =</code> expression on that account returned false, so validation stopped before your handler ran.",
        "<b>Where the answer is:</b> the account name in the log plus the <code>Left:</code> and <code>Right:</code> values Anchor prints for a comparison, both inside the program log block.",
        "<b>What it is not:</b> a missing signature (2002), a wrong owner (2004) or an address that does not match (2012). Those have their own numbers."
      ]
    },
    sections: [
      {
        h2: "Where 2003 sits in Anchor's error list",
        blocks: [
          { p: "Anchor's built-in codes are a fixed list, and the constraint block occupies 2000 to 2019. Each entry describes a rule the derive macro generates from your accounts struct. 2003 is the one reserved for the constraint you wrote by hand, which makes it both the most common and the least specific member of the block." },
          { table: {
            head: ["Number", "Name", "What failed"],
            rows: [
              ["2000", "ConstraintMut", "An account marked mut was passed read-only."],
              ["2001", "ConstraintHasOne", "A has_one relationship between two accounts did not hold."],
              ["2002", "ConstraintSigner", "An account marked as a signer did not sign."],
              ["2003", "ConstraintRaw", "This page: a constraint expression of your own returned false."],
              ["2004", "ConstraintOwner", "An account's owner did not match the declared owner."],
              ["2006", "ConstraintSeeds", "A PDA derived from the declared seeds did not match the account given."],
              ["2012", "ConstraintAddress", "An account's address did not match the declared address."],
              ["2019", "ConstraintSpace", "The account's data was too small for the declared space on init."]
            ]
          } },
          { p: "Numbers between those are reserved for related rules: associated-token and close constraints at 2009 to 2011, token mint and owner constraints from 2014. If the log says 2004 when you expected 2003, the failure moved to owner checking, which is a different repair." }
        ]
      },
      {
        h2: "Reading the log, line by line",
        blocks: [
          { p: "The program log carries more than the number. Anchor prints a single line naming where the error came from, and then, for constraints that compare two values, the two values themselves." },
          { ul: [
            "<b>The name line:</b> AnchorError caused by account: pool. Error Code: ConstraintRaw. Error Number: 2003. Error Message: A raw constraint was violated.",
            "<b>Or the source line:</b> AnchorError thrown in programs/amm/src/lib.rs:88 — used when the check is not attached to one account.",
            "<b>The comparison:</b> Left: and Right:, printed for pubkey comparisons and for numeric ones, which is the fastest way to see which value was wrong.",
            "<b>The program id:</b> in the instruction error, telling you which program's constraints were being checked when it stopped."
          ] },
          { p: "A rejection with no Left and Right is a constraint that returned a plain boolean — an is-active flag, a threshold, a comparison the macro could not print. In that case the expression itself is the only description of what failed, and the account name tells you which struct field owns it." }
        ]
      },
      {
        h2: "Why the number is 2003 and not 8003",
        blocks: [
          { p: "Anchor has two error spaces. Its own list is declared with an offset of zero, so those codes travel as-is: ConstraintRaw is 2003, which is 0x7d3 on the wire. The #[error_code] enum you write in your program starts at 6000 — 0x1770 — which is why a custom 0x0 shows up as 6000 and a custom 0x65 as 6101." },
          { p: "The split explains a common confusion: 0x7d3 and 0x1770 are both Anchor errors, one built in and one yours, and only the first is a constraint. When a transaction shows 0x7d3, the fix is in the accounts struct; when it shows 0x1773 or higher from your program, the fix is in the handler that returned it." },
          { note: "Anchor's log gives the names precisely because the numbers alone are ambiguous between a built-in and a program's own enum. Grep the log for Error Number before grepping the source." }
        ]
      },
      {
        h2: "The five constraints people actually write",
        blocks: [
          { p: "ConstraintRaw is generic because the expression is yours. In practice the failures cluster into a handful of shapes, and each one has a characteristic Left and Right." },
          { ol: [
            "A numeric bound: fee_bps < MAX_FEE, amount <= remaining, threshold > 0. The comparison is printed, so the failed side is visible.",
            "A relationship between two accounts: vault.mint == mint.key(), authority == config.admin, pool.token_a != pool.token_b.",
            "A state flag: !pool.paused, market.is_open, account.status == Status::Active. No values are printed because there is nothing to compare.",
            "A length or count: accounts.len() <= MAX_ACCOUNTS, remaining_accounts.len() == expected.",
            "A value derived from instruction data: amount >= min_out, deadline >= clock.unix_timestamp — the argument the client sent is the suspect, not the account."
          ] },
          { warn: "A constraint that reads a clock value makes the same transaction pass or fail depending on when it lands, which is how a mainnet failure can look unreproducible in a local test." }
        ]
      },
      {
        h2: "Making the next failure louder",
        blocks: [
          { p: "Once the cause is known, the useful change is to stop producing 2003 for that case. Anchor lets a constraint carry its own error: the @ form attaches an error code to the expression, so the same rejection reports your named error instead of ConstraintRaw." },
          { ul: [
            "<b>Attach a specific code</b> to constraints that carry business meaning — a paused market, an amount over a cap — so operations can read the failure without the log.",
            "<b>Keep the generic check</b> for programming mistakes that should not happen in production, where 2003 is the correct alarm.",
            "<b>Return a typed error from the handler</b> when the check needs the accounts anyway; validation errors and handler errors are different signals, and mixing them hides which one fired."
          ] },
          { fine: "A constraint that fails on the client's own arguments is better checked in the handler, where the error can name the field and the value the client sent." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you what the constraint means or whether the value was ever right: it only reports that a boolean was false. For constraints with no comparison it does not tell you which side of the expression was wrong, and for a constraint that reads state it does not tell you what the state was when the transaction was built." },
          { p: "It also cannot tell you whether the account was the right one. A constraint that passes on the wrong account is not this error; it is a different failure further into the handler, or none at all." },
          { fine: "Read the account name before reading your code. The same expression often appears in two structs, and the log tells you which one was being checked." }
        ]
      }
    ],
    fix: {
      name: "From the log to the expression in four steps",
      intro: "The account name and the compared values are in the log; the expression is in the struct they belong to.",
      steps: [
        ["Grep the number, then read the name", "Error Number: 2003 confirms the family; the AnchorError caused by account line names the struct field whose constraint returned false."],
        ["Take the Left and Right values", "When both are printed, compare them with what the client sent; the difference is usually an argument parsed from instruction data rather than a wrong account."],
        ["Check the expression's inputs", "Re-read the constraint with the accounts it touches: a state read returns the state at simulation time, and a clock read changes between attempts."],
        ["Attach a named error to the check", "Move business rules onto the @ form of the constraint so the next rejection says why, not just 2003, and leave 2003 for genuine mistakes."],
        ["Reproduce with the same arguments", "Simulate with the exact instruction data from the failed transaction; a constraint that passes with a hand-made test amount hides the value the caller actually sent."]
      ]
    },
    tools: [
      ["ConstraintSeeds 2006", "The neighbouring constraint: a PDA derived from seeds did not match the account passed.", "/errors/anchor-constraint-seeds-2006.html"],
      ["ConstraintMut 2000", "The account was passed read-only where the struct required mut.", "/errors/anchor-constraint-mut-2000.html"],
      ["ConstraintSigner 2002", "The account was marked as a signer and did not sign.", "/errors/anchor-constraint-signer-2002.html"],
      ["Simulation failed", "When the wallet stops before sending and the program log is the only place the real code appears.", "/errors/transaction-simulation-failed.html"]
    ],
    faq: [
      ["What is AnchorError 2003 ConstraintRaw?", "It is Anchor's catch-all constraint failure. The program's derive-generated account validation evaluated a constraint expression in your accounts struct and it returned false, so the handler was never entered. On the wire it is custom program error 0x7d3, which is 2003 in decimal, and the program log spells it out as Error Code: ConstraintRaw. Error Number: 2003."],
      ["How do I find which constraint failed?", "Read the program log rather than the transaction error. Anchor prints AnchorError caused by account: <name> with the code, number and message, and for comparisons it prints Left: and Right: values. The account name maps to one field in one accounts struct, and the constraint on that field is the one that returned false."],
      ["Why 2003 and not 8003, if Anchor adds 6000?", "Because Anchor's built-in list is declared with an offset of zero, so those codes are used as they are — 2003 travels as 0x7d3. The 6000 offset applies to #[error_code] enums that you write, which start at 6000 (0x1770) and count up from there. Both are Anchor errors and the log names either one."],
      ["Can the same transaction pass and fail with 2003?", "Yes, when the constraint reads something that changes: a clock value, a state flag another transaction can flip, or an account balance another caller can move. A constraint that reads the clock is the common case in tests, because a locally built transaction can carry a deadline that has already passed on chain."]
    ],
    related: ["anchor-constraint-seeds-2006", "anchor-constraint-mut-2000", "account-owned-by-wrong-program"]
  },

  /* ======================= 69 · -32603 ======================= */
  {
    slug: "json-rpc-internal-error-32603",
    code: "-32603",
    short: "Internal error (-32603)",
    eyebrow: "Error 69 · JSON-RPC",
    title: "-32603 Internal error: the server broke on a valid call",
    desc: "Solana's -32603 Internal error is the JSON-RPC server's own failure: the call was valid, the node could not finish it. What it covers, and how to tell it from -32602.",
    keywords: "internal error solana, -32603 solana rpc, json rpc internal error, phantom internal error, solana rpc internal error retry, 32603 rpc error, solana gettransaction internal error",
    h1: "-32603 Internal error — the request was valid and the server could not finish its own work",
    lede: "The other JSON-RPC codes accuse the request. -32700 says the body was not JSON, -32600 says it was not a request, -32601 says the method is unknown and -32602 says the parameters do not fit. -32603 accuses the server. The request passed every check the protocol makes, the method exists, the parameters fit, and then something inside the node failed while answering: a lookup that should have found a value did not, a conversion failed, a store was unreadable at that moment. There is nothing to fix in your request. What matters is knowing which server said it, because three different ones can use this code.",
    definition: "Internal error (-32603) is the JSON-RPC protocol code for a failure inside the server while handling an otherwise valid request, so the answer says nothing about the chain and nothing about the request's syntax.",
    quick: {
      head: "Your request was fine — the endpoint failed while answering it, so the question is which endpoint",
      lines: [
        "<b>What you see:</b> <code>{&quot;code&quot;:-32603,&quot;message&quot;:&quot;Internal error&quot;}</code>, sometimes with a <code>data</code> string naming the internal step that failed.",
        "<b>What it means:</b> the method and parameters were accepted and the server could not complete its own work — usually a transient condition rather than a permanent one.",
        "<b>Three servers, one code:</b> a validator's JSON-RPC, a hosted provider's gateway and a wallet provider all use -32603 for their own internal failures.",
        "<b>What to do:</b> retry once with backoff, check <code>getHealth</code> and the provider's status, and read the <code>data</code> field — never treat it as an empty result."
      ]
    },
    sections: [
      {
        h2: "The protocol's last resort",
        blocks: [
          { p: "JSON-RPC 2.0 reserves -32603 for an internal error, meaning a failure on the server side that its own API could not describe more precisely. Every implementation is expected to answer with it rather than invent a code, so a browser wallet, a validator and a hosted indexer can each produce the same number for completely unrelated faults." },
          { table: {
            head: ["Code", "Message", "Whose fault"],
            rows: [
              ["-32700", "Parse error", "The body was not JSON"],
              ["-32600", "Invalid request", "Valid JSON, but not a request object"],
              ["-32601", "Method not found", "The method is not registered on that endpoint"],
              ["-32602", "Invalid params", "The method exists and the parameters do not fit"],
              ["-32603", "Internal error", "The server failed while handling a valid call"],
              ["-32002 to -32022", "Solana server codes", "Chain conditions the node can name: preflight, block, slot, health"]
            ]
          } },
          { p: "The distinction that matters in practice: every code above -32603 can be fixed by changing the request or the endpoint's capabilities, while -32603 can only be waited out, retried elsewhere, or reported to whoever runs the server." }
        ]
      },
      {
        h2: "Three different servers answer with it",
        blocks: [
          { p: "The same number arrives from three layers, and the repair differs for each. Reading the shape of the error, and knowing what you called, is how you tell them apart." },
          { ul: [
            "<b>A validator's JSON-RPC.</b> Agave raises an internal error from its own handlers when a value it expected to exist was absent or a conversion failed — the kind of fault that should not happen and therefore reports nothing useful.",
            "<b>A hosted provider's gateway.</b> A router in front of the node returns -32603 for a timeout or a shard failure on its own side, often with an HTTP 5xx status beside it.",
            "<b>A wallet provider.</b> Phantom documents -32603 as something that went wrong inside the wallet, so the request never reached a node at all."
          ] },
          { note: "Check whether the call left your machine. A wallet-origin -32603 has no transaction signature to look up, while a node-origin one for sendTransaction may have landed anyway." }
        ]
      },
      {
        h2: "What the node was doing when it gave up",
        blocks: [
          { p: "Agave's RPC handlers raise this code where a lookup that must succeed did not, or where a value could not be converted into the shape the method promises. The pattern is consistent: the request was understood, the data should have been there, and it was not — a block that the ledger says exists but the store could not return, or an account read that failed mid-request." },
          { ol: [
            "Read the <code>data</code> field when there is one; it usually names the internal step, which is the difference between a transient read failure and a reproducible bug.",
            "Call <code>getHealth</code> on the same endpoint. A node behind its own tip answers with a different code, and a node that answers healthy and still fails this call is a different problem.",
            "Repeat the exact call once. A condition that clears on the second attempt is transient; one that fails identically every time is reproducible and worth a report with the request body.",
            "Send the same call to a second provider. When one answers and the other does not, you have found a provider-side fault rather than a chain condition."
          ] },
          { warn: "Do not put -32603 in the same retry class as -32601 or -32602. Those are deterministic for a given endpoint and will never succeed, while this one often will, once." }
        ]
      },
      {
        h2: "The dangerous version: read as empty data",
        blocks: [
          { p: "The failure mode that costs money is a service that treats an error object as an empty answer. A balance check that reads -32603 as zero, or a deposit watcher that reads it as no transaction, turns a provider hiccup into an accounting event." },
          { ul: [
            "<b>Separate null, empty and error.</b> A null result, an empty array and an error object are three different answers, and only two of them are data.",
            "<b>Fail closed on reads that move money.</b> A treasury or exchange should stop rather than assume zero when the endpoint cannot answer.",
            "<b>Alert on the code,</b> not the message text, so a provider rewording its error cannot hide the difference."
          ] },
          { p: "For sendTransaction specifically, an internal error is not proof that nothing was sent. The transaction may have reached a leader before the endpoint failed to build its response, so look up the signature — it is the first signature of the signed transaction, which you already have." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the account exists, what a transaction's status is, or whether your request was in any way wrong, because the failure happened after the request passed validation. It also does not distinguish a node problem from a gateway problem: the same code arrives for both, and only the HTTP status, the provider's status page and a second endpoint separate them." },
          { fine: "The one thing it tells you with certainty is that the server did not answer the question you asked — so any number you substitute for that answer is invented." }
        ]
      }
    ],
    fix: {
      name: "Separate the server from the request",
      intro: "Nothing in the request needs changing until you know which server failed; four steps do that.",
      steps: [
        ["Read the data field", "The error object often names the internal step that failed; that string is the difference between a transient read and a reproducible bug worth reporting."],
        ["Retry once with backoff", "This code is frequently transient, so one retry after a short wait either answers or proves the failure repeats."],
        ["Probe health and a second endpoint", "getHealth on the same host and the same call on another provider separate a node fault from a provider fault."],
        ["Look up the signature for sends", "For sendTransaction, an internal error does not mean the transaction was not sent; check the signature status before rebuilding anything."],
        ["Report with the request body", "If it repeats identically, send the exact method, params and timestamp to the provider; an internal error with no detail is only diagnosable with that record."]
      ]
    },
    tools: [
      ["Invalid params -32602", "The neighbouring protocol code, where the parameters rather than the server are at fault.", "/errors/json-rpc-invalid-params-32602.html"],
      ["Method not found -32601", "When the endpoint does not register the method you asked for.", "/errors/json-rpc-method-not-found-32601.html"],
      ["Node is behind", "When the endpoint answers, but from an older slot than the one you asked about.", "/errors/node-is-behind.html"],
      ["JSON formatter", "Paste the error object and read its code, message and data fields as a tree.", "/dev/"]
    ],
    faq: [
      ["What does -32603 Internal error mean on a Solana RPC?", "It is the JSON-RPC code for a failure inside the server while handling a valid request. The body parsed, the method exists and the parameters fit; what failed was the node's own work, such as a lookup that returned nothing when it should have returned a block or an account. Nothing about the request needs changing, and the error says nothing about chain state."],
      ["Should I retry a -32603?", "Once, with a short backoff. Unlike -32601 and -32602, which are deterministic for a given endpoint and method, this code often clears on a second attempt because the condition behind it was a transient read or a provider shard restarting. A failure that repeats identically every time is reproducible and belongs in a report with the request body."],
      ["Phantom shows an internal error — is that the same thing?", "Not the same server. Phantom documents -32603 as something that went wrong inside the wallet, which means the request may never have reached a node. There is no signature to look up and no chain state behind the error, so the fix is on the wallet side: update it, reload the page and try again."],
      ["Does an internal error mean my transaction was not sent?", "Not for sendTransaction. The endpoint can fail while composing its response after the transaction reached a leader, so the send may have succeeded with no answer coming back. Look up the signature — the first one in the signed transaction you already hold — before rebuilding, or a rebuild with a fresh blockhash can execute the same swap twice."]
    ],
    related: ["json-rpc-invalid-params-32602", "json-rpc-method-not-found-32601", "solana-rpc-504-gateway-timeout"]
  },

  /* ======================= 70 · ExternalAccountDataModified ======================= */
  {
    slug: "external-account-data-modified",
    code: "EADM",
    short: "ExternalAccountDataModified",
    eyebrow: "Error 70 · Runtime",
    title: "ExternalAccountDataModified: data written by a foreign program",
    desc: "InstructionError ExternalAccountDataModified means an instruction changed data in an account owned by another program: the runtime rule, the usual causes and the CPI that fixes it.",
    keywords: "externalaccountdatamodified, instruction modified data of an account it does not own, solana instruction error, account ownership rule solana, solana program wrote foreign account, external account lamport spend, cpi owner check",
    h1: "ExternalAccountDataModified — an instruction changed data in an account it does not own",
    lede: "Solana has one ownership rule that holds everywhere: only the program that owns an account may change that account's data. The runtime does not trust a program to follow it; after every instruction it compares the accounts against the state they started from and rolls the whole transaction back if a program wrote outside its own property. ExternalAccountDataModified is that check firing. The message reads like a formality, but the diagnosis is concrete: your instruction, or a program it called, wrote into an account whose owner is somebody else — usually a token account written without going through the token program.",
    definition: "ExternalAccountDataModified is the instruction error raised when the runtime finds that a program modified the data of an account it does not own, so the transaction is rolled back along with every instruction in it.",
    quick: {
      head: "Only the owner may write an account's data — a foreign write was detected and rolled back",
      lines: [
        "<b>What you see:</b> <code>InstructionError [n, {&quot;ExternalAccountDataModified&quot;:null}]</code>, or a wallet line ending in <code>instruction modified data of an account it does not own</code>.",
        "<b>What it means:</b> during instruction n, a program changed the data bytes of an account whose owner field names another program.",
        "<b>The usual cause:</b> writing a token account, mint or other program's state directly instead of asking the owning program to do it through a cross-program call.",
        "<b>The scope:</b> the whole transaction is rolled back, including instructions that ran correctly before the offending one."
      ]
    },
    sections: [
      {
        h2: "The rule, and when it is checked",
        blocks: [
          { p: "An account carries two things a program can change: its lamports and its data. The runtime lets any program add lamports to an account, but spending them, or touching the data at all, is reserved to the owner. Every instruction therefore runs with a before-and-after record, and the posted checks run after each instruction returns — not when the write happens." },
          { ul: [
            "<b>Data writes</b> are compared byte-wise for every account the instruction marked writable, and a change to a foreign account is this error.",
            "<b>Lamport spends</b> from a foreign account are a separate error, ExternalAccountLamportSpend.",
            "<b>Writable flags</b> are checked as well: if the account was passed read-only, the error is ReadonlyDataModified instead.",
            "<b>The check is per instruction,</b> so the index in the error names the instruction that returned, not necessarily the one that first attempted the write."
          ] },
          { p: "Because the check compares what the account looked like before the instruction with what it looks like after, a program cannot hide a write by restoring the bytes it changed — but it also cannot make a legitimate change to a foreign account look legitimate by asking for it politely. The owner has to do the writing." }
        ]
      },
      {
        h2: "Five ways a program ends up writing someone else's account",
        blocks: [
          { table: {
            head: ["Cause", "What the code does", "The repair"],
            rows: [
              ["Direct token account write", "Sets amount or state bytes on a token account instead of calling the token program.", "CPI into the token program's instruction for the change you want."],
              ["Mint written by a custom program", "Updates supply or authority fields on a mint it does not own.", "Use the token program, or own the mint by creating it from your own program."],
              ["Foreign state account mutated", "Writes a struct into another program's config or registry account.", "Add an instruction to that program, or store your own copy in your own account."],
              ["Zero-copy write after a CPI", "Keeps a mutable reference to an account the callee already wrote, then modifies it again.", "Reorder: CPI first, then reload the account and write only what you own."],
              ["Parallel account aliasing", "Two accounts in the instruction resolve to the same address, so a write lands on a foreign one.", "Validate the addresses are distinct before writing."]
            ]
          } },
          { p: "The first two account for most real failures. Both come from treating an account as a data structure you may edit, when on Solana it is a file that belongs to another program and accepts edits only through that program's instructions." }
        ]
      },
      {
        h2: "The two errors that sit beside it",
        blocks: [
          { p: "This error is one of three in the same family, and the runtime picks the one that matches what was changed. Reading which one appeared tells you what to look for in the code." },
          { ul: [
            "<b>ExternalAccountLamportSpend:</b> the instruction moved lamports out of a foreign account — the common form is a program trying to pay from an account it does not own.",
            "<b>ModifiedProgramId:</b> the instruction rewrote the owner field, which no program may do to an account it does not own.",
            "<b>ExternalAccountDataModified:</b> this page; the data bytes changed, the owner did not."
          ] },
          { note: "An error that names a different account than the one you expected is usually an aliasing bug: two parameters resolved to the same address and the write landed where the other parameter lived." }
        ]
      },
      {
        h2: "Why the cross-program call is the answer, not a workaround",
        blocks: [
          { p: "The obvious shortcut — grant yourself the write by changing the account's owner first — is exactly what ModifiedProgramId refuses. The designed path is a cross-program call: your program invokes the owner's instruction with the accounts it needs, and the owner writes its own data while your program waits." },
          { ol: [
            "Identify the owner from the account: a token account's owner is the token program id, a wallet's is the system program, a PDA's is whichever program created it.",
            "Build a CPI instruction for that owner with the data it expects, rather than the bytes you wanted to write.",
            "Pass the same account through as writable in your own instruction so the callee's write is permitted.",
            "After the CPI returns, re-read the account if you need the new value; your in-memory copy is stale."
          ] },
          { warn: "A program cannot make a foreign account writable on its own. Only the transaction's caller grants writability, so a missing writable flag surfaces as a privilege error before it ever gets here." }
        ]
      },
      {
        h2: "Reading which instruction failed",
        blocks: [
          { p: "The error carries an instruction index, and the program log carries a per-instruction trace, but neither names the account. In a transaction with several instructions into the same program, the index is what tells you which call to open." },
          { ul: [
            "<b>Start from the index</b> in the instruction error; count from zero across the whole transaction, including compute budget instructions.",
            "<b>Read the program log for that invocation's</b> account list and its last log line before the failure.",
            "<b>Simulate with one instruction at a time</b> if the index is ambiguous; the failure is deterministic and reproduces without any state change."
          ] },
          { fine: "If it only fails when two instructions are in the same transaction, the cause is aliasing rather than a write in either of them alone." }
        ]
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which account was written, what bytes changed, or whether the write was intentional. It also cannot tell you whether the transaction would otherwise have succeeded: everything is rolled back, so no partial effect remains to inspect." },
          { p: "And it cannot tell you that the owning program rejected the change — this error means the owner was never asked. A write that went through the owner program and was refused comes back as that program's own error code instead." },
          { fine: "A local test that passes and a mainnet run that fails this way usually differ in account order, not in code: print the resolved addresses in both." }
        ]
      }
    ],
    fix: {
      name: "Write through the owner, not around it",
      intro: "Find the account, find its owner, and replace the direct write with that owner's instruction.",
      steps: [
        ["Find the instruction index", "The error names the instruction that returned; count from zero across the transaction and open that call's log block."],
        ["Name the accounts that instruction wrote", "Compare the before-and-after state in simulation output, or log the writable accounts and their owners at entry when you control the program."],
        ["Replace the write with a CPI", "Send the owner's own instruction — the token program for a token account, the system program for a wallet — and let it change the data."],
        ["Reload after the call", "Your in-memory copy of an account is stale once the callee writes it; re-read before using the value or you will write back the old bytes."],
        ["Check for aliasing", "If the failure names an unexpected account, verify that the addresses in the instruction are distinct; two parameters resolving to one address produces this error."]
      ]
    },
    tools: [
      ["AccountOwnedByWrongProgram", "When the account is owned by a different program than the instruction expected, before any write.", "/errors/account-owned-by-wrong-program.html"],
      ["Privilege escalation", "When a program asks to write an account the transaction did not mark writable.", "/errors/privilege-escalation-error.html"],
      ["AccountBorrowFailed", "When the same account is borrowed twice inside one instruction, which often precedes an unexpected write.", "/errors/account-borrow-failed.html"],
      ["Unbalanced instruction", "The neighbouring rolled-back check: lamports in did not equal lamports out.", "/errors/unbalanced-instruction.html"]
    ],
    faq: [
      ["What does ExternalAccountDataModified mean?", "It means the runtime found that a program changed the data of an account owned by a different program. Solana allows only the owner to modify an account's data, and the check runs after each instruction, comparing the account with its state before that instruction. The transaction is rolled back entirely, and the error carries the index of the instruction that returned."],
      ["How is it different from AccountOwnedByWrongProgram?", "AccountOwnedByWrongProgram fires when the account owner does not match what the instruction expects, which is a precondition check. ExternalAccountDataModified fires after the instruction ran, because the data actually changed on a foreign account. One is the wrong account being passed in; the other is a write that should have gone through the owner."],
      ["Can my program write a token account directly?", "No. Token accounts and mints belong to the token program, so changes go through its instructions: transfer, mint to, burn, approve, set authority. Writing the account bytes yourself produces exactly this error, and the runtime restores the account when it rolls the transaction back, so nothing partial is left behind."],
      ["Why does the error name an account I never passed?", "Usually because two accounts in the instruction resolved to the same address. The write intended for one landed on the other, which belongs to a different program, and the runtime reports the account by position rather than by the name you used. Validate that the addresses are distinct before writing anything."]
    ],
    related: ["account-owned-by-wrong-program", "privilege-escalation-error", "unbalanced-instruction"]
  }
];

module.exports = { ERRORS7 };
