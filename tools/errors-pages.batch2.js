/* =====================================================================
   Batch 2 of the /errors/ cluster: ten more Solana messages people type
   into a search box verbatim — five that a trader sees in a wallet and
   five that a developer sees in a program log.

     Simulation / wallet:  transaction-simulation-failed, token-account-not-found,
                           transaction-not-confirmed, signature-verification-failed,
                           address-lookup-table-not-found
     Runtime / program:    invalid-account-data, program-failed-to-complete,
                           no-record-of-prior-credit, incorrect-program-id,
                           anchor-constraint-seeds-2006

   Same shape as the first ten (see tools/errors-pages.data.js for the
   field list) and the same rules: free public data only, no wallet, no
   promise of profit, no holder count, and every page says what its
   explanation cannot prove.

   The builder, the hub, the sitemap, the guides card and the tests read
   the merged list from tools/errors-pages.data.js, so this file can be
   read or replaced on its own.
   ===================================================================== */
"use strict";

const ERRORS2 = [

  /* ======================= 11 · simulation ======================= */
  {
    slug: "transaction-simulation-failed",
    code: "SIM",
    short: "Transaction simulation failed",
    title: "Transaction Simulation Failed on Solana: Read the Inner Error",
    desc: "What \"Transaction simulation failed: Error processing Instruction\" means on Solana — which instruction failed, what the inner program error says, and why nothing was charged.",
    keywords: "transaction simulation failed, error processing instruction, solana simulation failed phantom, simulateTransaction solana, solana preflight failure, transaction simulation failed jupiter",
    eyebrow: "Error 11 · Wallet preflight",
    h1: "Transaction simulation failed — your wallet stopped it before the chain saw it",
    lede: "The sentence is a container, not a diagnosis. Phantom, Solflare and Backpack simulate every transaction against the current state before they ask you to sign, and when the simulation returns an error the wallet prints this line instead of sending anything. Behind it sits the real message: an instruction index and the program error that instruction produced. This page shows how to get to that inner error, which of the ten earlier pages it belongs to, and why a simulation that fails costs you nothing at all.",
    definition: "Transaction simulation failed means the wallet ran the transaction against the current bank state with simulateTransaction and the run returned an error, so the wallet refused to send it. No fee is charged and no account changes; the error field of the simulation response carries the instruction index and the program error that must be read next.",
    quick: {
      head: "The wallet replayed the transaction for free and it broke — the inner error is the real message",
      lines: [
        "<b>What you see:</b> \"Transaction simulation failed: Error processing Instruction 0: custom program error: 0x1\" — the number after \"Instruction\" is the position in the message, not the error code.",
        "<b>Nothing was sent:</b> simulation runs on an RPC node with no state change and no fee. The blockhash is still unused, so the same bytes can be sent once the cause is fixed.",
        "<b>The inner error decides the page:</b> 0x1 is an amount, 6001 a price, AccountNotInitialized a missing token account, InvalidAccountData the wrong account type.",
        "<b>Ask for the logs:</b> the wallet shows one line; <code>simulateTransaction</code> with <code>innerInstructions</code> and <code>logs</code> returns the whole trace, including which program said no."
      ]
    },
    sections: [
      {
        h2: "What the wallet actually ran",
        blocks: [
          { p: "A wallet does not hand your transaction to the cluster first. It builds the message, runs <code>simulateTransaction</code> on an RPC endpoint, reads <code>err</code> from the response, and only sends the bytes when that field is null. The simulation executes every instruction against the bank the node holds at that moment, in the same order, with the same accounts — so a failure here is a real failure, just an unpaid one." },
          { p: "That is why the message says \"simulation failed\" and not \"transaction failed\". There is no signature to look up, no explorer link to open and no fee line in your history. The transaction never existed on chain; it existed for a few milliseconds inside a node's runtime." },
          { ul: [
            "<b>No state change.</b> Transfers, swaps and account creations inside the simulation are rolled back in the same slot they were tried.",
            "<b>No fee.</b> The 5,000 lamports per signature are charged on a landed transaction, not on a simulation.",
            "<b>No expiry, yet.</b> The blockhash in the message is still unspent, which is why a corrected transaction can reuse it within its window.",
            "<b>One caveat:</b> some wallets simulate and send in the same call, so a failure that appears after you signed may already be the send path. Check the signature in the explorer before assuming nothing happened."
          ] }
        ]
      },
      {
        h2: "Reading the instruction index and the inner error",
        blocks: [
          { p: "The line after the colon has two parts. <code>Error processing Instruction 3</code> names the fourth instruction in the message, counting from zero — on a Jupiter route that is usually a swap step, on a mint it is usually the token program call. The rest of the line is that instruction's own error, and the instruction's program id decides what it means." },
          { table: {
            head: ["Inner error you see", "What it means", "Page to read"],
            rows: [
              ["custom program error: 0x1", "An amount is short — lamports or tokens.", "0x1"],
              ["custom program error: 0x1771 / 6001", "The pool could not fill inside your slippage.", "Slippage 6001"],
              ["AccountNotInitialized", "The token account does not exist yet.", "AccountNotInitialized"],
              ["InvalidAccountData / failed to deserialize", "The account is the wrong type or the wrong program's.", "InvalidAccountData"],
              ["Program failed to complete", "The program ran out of compute or panicked.", "Program failed to complete"],
              ["IncorrectProgramId", "Token vs Token-2022, or the wrong program was invoked.", "IncorrectProgramId"],
              ["AnchorError ... 2006 ConstraintSeeds", "The PDA does not match the seeds the program derives.", "ConstraintSeeds 2006"]
            ]
          } },
          { p: "If the line stops at \"Error processing Instruction 0\" with no inner error, the failure is at the message level: a missing signature, a fee payer with no lamports, a blockhash the node does not know. Those are the errors that never reach a program at all." }
        ]
      },
      {
        h2: "How to get the full simulation log",
        blocks: [
          { p: "Every RPC endpoint exposes the same method the wallet used, and it returns far more than the wallet shows. Build the same transaction, then call <code>simulateTransaction</code> with the encoded message and three flags: <code>sigVerify: false</code> so an unsigned message still runs, <code>replaceRecentBlockhash: true</code> so an expired blockhash does not mask the real error, and <code>innerInstructions: true</code> with <code>commitment: \"processed\"</code>." },
          { ul: [
            "<b><code>err</code></b> — the same object the wallet printed, in structured form: instruction index plus the program error.",
            "<b><code>logs</code></b> — the program's own <code>msg!</code> lines. This is where a router says which pool it rejected and how far the price moved.",
            "<b><code>unitsConsumed</code></b> — the compute actually used, which is the number to set in <code>setComputeUnitLimit</code> with a margin.",
            "<b><code>accounts</code></b> — post-simulation account state for the addresses you asked about, which tells you whether the account you thought held the token really did.",
            "<b><code>innerInstructions</code></b> — the cross-program calls the outer instruction made. On aggregator routes the failing call is almost always in here, one level deeper than the index suggests."
          ] },
          { note: "A simulation is a snapshot. Between the simulation and the send, another trader can move the pool, a blockhash can expire, and a token account you rely on can be closed. A transaction that simulates cleanly can still fail on landing, and one that fails in simulation can succeed a slot later for exactly the same reason." }
        ]
      },
      {
        h2: "The five causes behind most simulation failures",
        blocks: [
          { ol: [
            "<b>A balance that is one fee short.</b> The largest single cause: the amount plus 5,000 lamports per signature plus the rent for any account the transaction creates exceeds the payer's lamports. Read the 0x1 page for the arithmetic.",
            "<b>A price that moved inside the tolerance.</b> Quote and fill are computed a slot apart; a thin pool and a size that is large for it produce 6001 before anything is signed.",
            "<b>A token account that does not exist.</b> A wallet that has never held a mint has no associated token account, so a transfer into it needs a create instruction in the same transaction — and the rent for that account.",
            "<b>The wrong program for the mint.</b> A Token-2022 mint sent through a program that only speaks SPL Token fails at the first instruction that touches it, usually as IncorrectProgramId or InvalidAccountData.",
            "<b>A stale or wrong blockhash.</b> Building a transaction offline and sending it minutes later, or pointing a devnet-built message at mainnet, fails before any program runs."
          ] },
          { p: "Three of those five are visible before a signature: the balance, the mint's owner program and the slippage setting. The other two need the simulation log, which is why the log — not the wallet's one-line summary — is the thing worth learning to read." }
        ]
      },
      {
        h2: "What a simulation cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the token is worth the trade. A rug with a live mint authority and one wallet holding most of the supply simulates perfectly: the swap is arithmetically valid, the pool is deep enough and the fee is covered. Simulation answers \"would this transaction execute\", never \"should it\"." },
          { p: "It also cannot promise the next attempt lands. Simulations run at a commitment level that is usually newer than the state a leader will execute against, so the number of failures that survive a clean simulation is not zero — it is just smaller than the number that never get sent." },
          { warn: "A simulation that passes is not a safety check. Wallet drainers and malicious mints are built to simulate cleanly, because the theft happens in the instruction you approved. Read what the transaction asks for — the program, the amount, the authority — before you treat a green simulation as permission." }
        ]
      }
    ],
    fix: {
      name: "Get from \"simulation failed\" to the real error in four steps",
      intro: "Read the line, then ask the node for the log. The wallet's summary is the table of contents; the simulation response is the chapter.",
      steps: [
        ["Read the instruction index and the program", "In the wallet's error, note the number after \"Instruction\" and open the transaction details if the wallet exposes the program id. Instruction 0 on a swap is usually the compute or the wrap, not the pool."],
        ["Re-simulate with logs and inner instructions", "Call simulateTransaction with sigVerify false, replaceRecentBlockhash true, innerInstructions true and commitment processed. Read err first, then the last few logs lines — the program that failed prints just above them."],
        ["Match the inner error to its page", "0x1, 6001, AccountNotInitialized, InvalidAccountData, IncorrectProgramId, ConstraintSeeds and Program failed to complete each have their own page in this dictionary. The program id tells you which of them applies."],
        ["Change one thing and simulate again", "Add lamports, lower the size, create the token account, switch to the matching token program or rebuild with a fresh blockhash. Re-simulate before signing; a second identical failure means the fix targeted the wrong instruction."]
      ]
    },
    tools: [
      ["Pre-trade 8-point gate", "The checks a transaction passes before it is built: balance, authorities, pool depth and the exit, in the order a simulation fails them.", "/#scanPanel"],
      ["RugCheck panel", "Mint owner program, decimals and authorities — the three facts that decide which token program and which rent apply.", "/#scanPanel"],
      ["Pool-depth ladder", "What your size does to the fill, so the transaction you build is one the pool can absorb rather than one 6001 rejects.", "/#whale-cluster"],
      ["Live token scans", "Worked reads on real mints, each naming the public feed behind every number.", "/scan/"]
    ],
    faq: [
      ["What does \"Transaction simulation failed\" mean on Solana?", "Your wallet ran the transaction against a node's current state before sending it, and the run returned an error. Nothing was sent, no fee was charged and no account changed. The rest of the line names the instruction that failed and the program error it returned, which is the part that tells you what to fix."],
      ["Does a failed simulation cost me anything?", "No. Simulation executes on the RPC node and rolls back in the same slot: there is no signature, no fee and no history entry. You pay only when a transaction lands — including when it lands and fails, which is a different case from a simulation that never reached the cluster."],
      ["Why does the transaction fail in simulation but work when I retry?", "Because the simulation and the fill read different states. The quote was taken a slot earlier, another trade moved the pool, or the token account you needed was created in between. Retrying helps when the price moved back; it does not help when the shortfall is your balance or the account type."],
      ["Is a clean simulation proof the transaction is safe?", "No. Simulation proves the instructions execute against current state, nothing more. A malicious transfer, a drainer approval or a honeypot that only blocks sells will simulate without complaint. Read the program and the amount you are authorising before you sign."]
    ],
    related: ["program-failed-to-complete", "token-account-not-found", "custom-program-error-0x1"]
  },

  /* ======================= 12 · TokenAccountNotFound ======================= */
  {
    slug: "token-account-not-found",
    code: "TANF",
    short: "TokenAccountNotFoundError",
    title: "TokenAccountNotFoundError on Solana: Create the Token Account",
    desc: "Why a Solana script or wallet returns TokenAccountNotFoundError, how the associated token account is derived, and the one instruction plus 0.000754475 SOL that fixes it.",
    keywords: "tokenaccountnotfounderror, solana token account not found, create associated token account, spl token getaccount error, solana ata not found, getorcreateassociatedtokenaccount",
    eyebrow: "Error 12 · Token accounts",
    h1: "TokenAccountNotFoundError — the account has not been created yet",
    lede: "On Solana a balance is not a field on your wallet. It is an account of its own, owned by the token program, holding the mint and the amount. TokenAccountNotFoundError is what the SPL Token client says when that account does not exist for the address you asked about — which is normal for a wallet that has never held the mint, and misleading when it holds the tokens in a different account than the one the code looked up.",
    definition: "TokenAccountNotFoundError is thrown by the @solana/spl-token client when getAccount or getAssociatedTokenAccount finds no account at the derived associated token address. It means the account was never created, not that the token was lost: creating it costs 0.000754475 SOL of rent for the 165-byte account.",
    quick: {
      head: "There is no token account at that address yet — nothing was lost, nothing exists to hold",
      lines: [
        "<b>What you see:</b> <code>TokenAccountNotFoundError</code> from <code>getAccount</code>, <code>getOrCreateAssociatedTokenAccount</code> mid-path, or a wallet message that the account \"could not be found\".",
        "<b>Where the address comes from:</b> the associated token address is a PDA of the wallet, the token program and the mint — one deterministic address per wallet per mint.",
        "<b>The fix is one instruction:</b> create the account, funded with its rent-exempt minimum of 0.000754475 SOL, in the same transaction that uses it.",
        "<b>The trap:</b> a zero balance is not a missing account. The account can exist and hold nothing, and it can be closed and reclaimed, which looks identical to the code."
      ]
    },
    sections: [
      {
        h2: "Why a token balance lives in its own account",
        blocks: [
          { p: "The Solana account model has no place to store a token amount on a wallet. A wallet is a system account that holds lamports and can sign. To hold a token it needs a second account, owned by the token program, whose 165 bytes carry the mint address, the owner, the amount and a couple of flags. That account is what a balance actually is." },
          { p: "The associated token account (ATA) is a convention on top: the token program derives one address per wallet per mint from the owner, the token program id and the mint, so nobody has to remember which of several accounts to use. Libraries call it \"associated\" because the derivation is deterministic — the same three inputs always produce the same address." },
          { ul: [
            "<b>Created, empty</b> — the account exists with amount 0. A swap into it works; a transfer out of it fails on the token program's own insufficient-funds code, not on this error.",
            "<b>Never created</b> — the address is valid but no account exists there. This is the error on this page.",
            "<b>Closed</b> — someone reclaimed the rent, which deletes the account. If a balance was still in it, it could not have been closed, so this is safe to recreate.",
            "<b>A different account</b> — the wallet holds the token in a non-associated account made by an old tool. The ATA is empty or missing while the balance sits elsewhere."
          ] }
        ]
      },
      {
        h2: "The rent is the part people miss",
        blocks: [
          { p: "Creating the account is not free and not automatic: the new 165-byte account must be funded with its rent-exempt minimum, 0.000754475 SOL, which stays locked inside it until the account is closed. On a swap into a wallet that has never held the mint, the dApp or the router adds a create-account instruction and the rent comes out of your SOL — which is why the first buy of a new token can fail with 0x1 when the wallet looked funded." },
          { table: {
            head: ["Who pays", "When", "What it costs"],
            rows: [
              ["The sender, on a transfer", "The recipient has no account and the transaction creates it", "0.000754475 SOL of rent, locked in the new account"],
              ["The router, on a swap", "The output mint is new to your wallet", "The same rent, plus the extra instruction and its compute"],
              ["Nobody, on a read", "A script only calls getAccount", "Nothing — the call fails with this error instead"],
              ["You, on a close", "The account is empty and you reclaim it", "You get the 0.000754475 SOL back; the account stops existing"]
            ]
          } },
          { note: "A transaction that creates the account should use the idempotent variant of the instruction — <code>createAssociatedTokenAccountIdempotent</code>. Retried or raced transactions otherwise fail on the second create with \"account already in use\", which looks like a different bug on the same line of code." }
        ]
      },
      {
        h2: "Finding the address the code is actually reading",
        blocks: [
          { p: "The error names an address. Compare it before changing anything: most of these reports come from code that derived an address from a different owner than the one that holds the tokens — a program-derived address instead of a user, a curve address in a custody flow, or a token program id that is Token-2022 where the caller assumed SPL Token." },
          { ul: [
            "<b><code>getAssociatedTokenAddress(mint, owner, tokenProgram, allowOwnerOffCurve)</code></b> — the fourth argument matters. A PDA owner needs <code>allowOwnerOffCurve: true</code>, or the derivation throws instead of returning the address that exists.",
            "<b>Token-2022</b> — a mint owned by <code>TokenzQd…</code> has its own set of associated accounts under that program id. Deriving with the SPL Token id produces a valid address where nothing will ever exist.",
            "<b>Non-associated accounts</b> — <code>getTokenAccountsByOwner</code> returns every account for a mint, associated or not. If the balance lives in one of those, the fix is to use that address, not to create a new account."
          ] },
          { p: "One explorer read answers it: open the mint, open the holders or the token accounts for the wallet, and see whether an account exists, what owns it and what it holds. The RPC call behind that view is <code>getTokenAccountsByOwner</code> with the mint filter, and it returns an empty list rather than an error — which is the cleaner signal for code that has to branch on existence." }
        ]
      },
      {
        h2: "Creating the account correctly",
        blocks: [
          { ol: [
            "Derive the address with the mint's real owner program — <code>Tokenkeg…</code> or <code>TokenzQd…</code>, read from the mint account, never assumed.",
            "Add the idempotent create instruction before the instruction that uses the account, funded by a payer that can cover 754,475 lamports plus the transfer.",
            "Keep the same payer for create and use. A different fee payer mid-transaction is a different balance to check, and it is a common cause of a create that reverts.",
            "Send once, then read the account back with <code>getAccount</code> to confirm the owner and the amount before the next step of whatever pipeline you are running."
          ] },
          { p: "In a wallet, none of this is manual: Phantom and Solflare add the create instruction for you, and the only visible cost is a slightly larger fee. The error appears when a tool skips that instruction — an airdrop script, a claim page, a bot that assumed the account already existed because the recipient had traded the token before." }
        ]
      },
      {
        h2: "What this error does not mean",
        blocks: [
          { p: "It does not mean the tokens were stolen, that the mint is fake, or that the wallet is broken. A wallet that has never held a mint has no account for it, by design; the derived address is valid and empty. If a page tells you otherwise and offers to \"recover\" the balance for a fee, that is a scam script — there is nothing to recover until an account exists." },
          { p: "It also says nothing about the token's risk. A brand-new mint with a live mint authority produces exactly this error on the first buy. Check the contract before you fund the account, not after." },
          { warn: "Never paste a private key or seed phrase into a page that promises to create or fix a token account. Creating an account is a public instruction signed by your wallet — no website needs your secret to do it, and any that asks is taking the wallet rather than fixing the account." }
        ]
      }
    ],
    fix: {
      name: "Create the missing token account in four steps",
      intro: "Confirm the mint's owner program, derive the address the same way, then create it once with the idempotent instruction.",
      steps: [
        ["Read the mint's owner program", "Call getAccountInfo on the mint and read its owner field: Tokenkeg… is SPL Token, TokenzQd… is Token-2022. The associated account must be derived under the same program id."],
        ["Derive the associated address", "Use getAssociatedTokenAddress with the mint, the real owner and that program id, and allowOwnerOffCurve when the owner is a PDA. Compare it with the address in the error before going further."],
        ["Check whether it exists already", "getAccount and getTokenAccountsByOwner answer this without throwing: an empty list means no account, a returned account means the balance is somewhere the code did not look."],
        ["Create it idempotently and fund the rent", "Send createAssociatedTokenAccountIdempotent from a payer that holds at least 0.000754475 SOL more than the transfer, then re-read the account to confirm the owner and amount."]
      ]
    },
    tools: [
      ["RugCheck panel", "Mint address, owner program, decimals and authorities on one screen — the three facts that decide which account to derive.", "/#scanPanel"],
      ["Pre-trade 8-point gate", "Balance and account checks in the order a transaction needs them, including the rent a first buy will cost.", "/#scanPanel"],
      ["Live token scans", "One page per popular mint with its decimals and holder structure, so a new token account is not the first surprise.", "/scan/"],
      ["30 Telegram commands", "Ask the bot for a mint's authorities and decimals from chat before a script creates an account for it.", "https://t.me/autocat_sol_ai_bot?start=web_scan"]
    ],
    faq: [
      ["What is TokenAccountNotFoundError?", "It is the error the SPL Token JavaScript client throws when it asks the cluster for a token account at a derived address and finds nothing there. It usually comes from getAccount or from the middle of getOrCreateAssociatedTokenAccount, and it means the account has not been created yet rather than that a balance is missing."],
      ["Did I lose my tokens if the account is not found?", "No. A token account that does not exist could not be holding anything, so there is nothing to lose. The common confusion is a zero balance: that account exists and holds nothing, which is a different state and returns a different error — usually the token program's own insufficient funds code."],
      ["How much SOL does it cost to create a token account?", "0.000754475 SOL for the standard 165-byte account, held as rent-exempt minimum and returned to you when the account is closed. Token-2022 accounts with extensions are larger and cost proportionally more, and the transaction that creates one also pays its own network fee."],
      ["Can a token account be recreated after it is closed?", "Yes, at the same derived address, for the same rent. Closing only works on an account holding zero tokens, so a closed account proves the balance was already moved out. Use the idempotent create instruction so a retry after a race does not fail on an account that appeared in between."]
    ],
    related: ["account-not-initialized", "insufficient-lamports-for-rent", "incorrect-program-id"]
  },

  /* ======================= 13 · InvalidAccountData ======================= */
  {
    slug: "invalid-account-data",
    code: "IAD",
    short: "InvalidAccountData",
    title: "InvalidAccountData on Solana: The Account Is the Wrong Type",
    desc: "What InvalidAccountData and \"failed to deserialize account\" mean on Solana, how to read the owner, the length and the discriminator, and the mismatch that fixes it.",
    keywords: "invalidaccountdata, solana failed to deserialize account, accountdidnotdeserialize 3003, account data too small, solana wrong account owner, anchor discriminator mismatch",
    eyebrow: "Error 13 · Account shape",
    h1: "InvalidAccountData — the account is not the shape the program expected",
    lede: "Every account on Solana is bytes plus an owner. A program reads those bytes through a layout it wrote down in advance: a discriminator, then fields in a fixed order. InvalidAccountData is that layout being violated — the account is the wrong kind, the wrong size, owned by the wrong program, or still all zeros. It is one of the few errors whose cause can be proven before you change a line, because the owner and the length of an account are public.",
    definition: "InvalidAccountData is a Solana program error meaning the account passed to an instruction does not hold data the program can use: the length is too short, the bytes do not match the expected layout, or the account belongs to another program. Anchor apps report the same failure as AccountDidNotDeserialize (3003) or a discriminator mismatch (3002).",
    quick: {
      head: "The bytes are the wrong shape — wrong owner, wrong size, or never initialised",
      lines: [
        "<b>What you see:</b> <code>InvalidAccountData</code>, or a log line ending <code>failed to deserialize account</code>. Anchor apps print <code>AccountDidNotDeserialize</code> (3003) or <code>AccountDiscriminatorMismatch</code> (3002) for the same problem.",
        "<b>Three checks settle it:</b> the account's owner must be the program that was meant to write it, its length must be at least the layout's size, and the first eight bytes must be the discriminator the program expects.",
        "<b>All zeros is not a valid account:</b> an account that was funded but never initialised deserialises into nothing. That is AccountNotInitialized, not corruption.",
        "<b>Most real causes are wiring:</b> a mint passed where a token account was expected, Token-2022 where SPL Token was assumed, or an account from devnet inside a mainnet transaction."
      ]
    },
    sections: [
      {
        h2: "What a program means by valid account data",
        blocks: [
          { p: "A Solana program receives accounts by reference: a 32-byte key, an owner program, lamports, data bytes and an executable flag. The runtime guarantees the bytes exist, not what they mean. The program casts the data to its own struct and reads fields at fixed offsets, so valid is entirely the program's definition — which is why the same account can be valid for one program and invalid for the next." },
          { p: "Three properties decide it. The owner program is the only writer allowed to touch the data, and most programs assert it. The length has to be at least the size of the layout. And for Anchor, the first eight bytes are a discriminator derived from the account type's name, so a token account's bytes read as an app struct fail before any field is touched." },
          { table: {
            head: ["Shape of the account", "What the program sees", "Likely error"],
            rows: [
              ["Owned by another program", "Data written by someone else", "InvalidAccountData or InvalidAccountOwner"],
              ["Right owner, data all zeros", "Created but never initialised", "UninitializedAccount / AccountNotInitialized"],
              ["Right owner, shorter than the layout", "A truncated or old-version read", "InvalidAccountData / AccountDataTooSmall"],
              ["Right owner, wrong type, same size", "A different struct read as this one", "InvalidAccountData or Anchor 3002"],
              ["A mint where a token account was expected", "Mint layout read as a balance", "InvalidAccountData"]
            ]
          } }
        ]
      },
      {
        h2: "Reading the three facts yourself",
        blocks: [
          { p: "One RPC call answers all three if you ask for the right fields. <code>getAccountInfo</code> returns the owner, the lamports, the data length and the base64 data; <code>getAccountInfo</code> with <code>jsonParsed</code> goes further for the standards it knows, decoding a mint or a token account into named fields. If the owner is not the program in the error, you have the answer already and no amount of retrying will change it." },
          { ul: [
            "<b>Owner</b> — <code>Tokenkeg…</code> for SPL Token accounts, <code>TokenzQd…</code> for Token-2022, the program id itself for a program-owned account, <code>1111…1111</code> for a bare system account.",
            "<b>Length</b> — 165 bytes for a token account, 82 for a mint, 8 plus the fields for an Anchor account, 0 for an account that was funded and never written.",
            "<b>First bytes</b> — for Anchor, compare the 8-byte discriminator with the one the program derives from the account name; a mismatch means a different account type, not a corrupted one.",
            "<b>Cluster</b> — the same key can be a valid account on devnet and nothing on mainnet. A wrong endpoint produces exactly these errors."
          ] },
          { p: "In practice the fastest read is an explorer: the token page for a mint, the account page for a token account, and the owner line above the data. Anything that says the account is owned by a program you did not expect is the root cause, and the fix is to pass the account the program wrote rather than to relax the check." }
        ]
      },
      {
        h2: "Why a mint and a token account get mixed up",
        blocks: [
          { p: "Both are owned by the token program and neither has a type byte at the front, so nothing inside the account says which one it is: the program decides from the instruction it is in. The length is the one difference it can check, and it is not the same — a mint is 82 bytes, a token account 165. Pass a mint where a token account was expected and the account is 83 bytes short of the layout, so a program that compares lengths fails at once with this error instead of a wrong number. A program that skips the check reads whatever sits at those offsets — part of an authority key where it expects the balance — and reports the same error at the first field it validates. Either way the trace looks like corruption when it is only wiring." },
          { p: "Token-2022 makes it worse in a useful way: those accounts carry extensions after the base layout, so the length is longer and the offsets shift. A program compiled against the base layout reads the right fields but a shorter account, and a program that requires a fixed length rejects the extension it did not know about. Both end here, and both are fixed by reading the account's owner and length before guessing." },
          { ul: [
            "<b>Check what the instruction names:</b> a <code>transfer</code> takes token accounts, a <code>mintTo</code> takes a mint and a token account, a swap takes pool accounts and both sides' token accounts.",
            "<b>Check the decimals last:</b> decimals live in the mint, so code that reads decimals from a token account has already mixed the two up.",
            "<b>Look at the account list in the explorer:</b> Solscan prints the account type for standard layouts, which is the fastest way to see a mint sitting where a token account should be."
          ] }
        ]
      },
      {
        h2: "The five mismatches behind it",
        blocks: [
          { ol: [
            "<b>Token vs Token-2022.</b> The mint is owned by TokenzQd and the instruction goes to the SPL Token program, or the reverse. Every account derived under one program id is invisible to the other.",
            "<b>Mint passed as token account.</b> The mint is 82 bytes and the token-account layout is 165, but both are owned by the token program, so nothing turns the account away at the transaction boundary; the mismatch surfaces inside the program, usually at the first field it reads.",
            "<b>Uninitialised account.</b> The account exists with rent in it but nobody wrote the discriminator. The program reads zeros. The correct handling is to initialise it, which is a different instruction, not a different account.",
            "<b>A stale layout.</b> The program was upgraded with a new struct and the account was written under the old one. A version byte and a migration instruction are the fix; re-sending the transaction is not.",
            "<b>An account from another program id.</b> Forked code deployed under a new program id still derives PDAs under the id it was compiled with, so the accounts it expects are owned by the old program."
          ] },
          { p: "Each of those is provable in a minute with the owner and the length. What is not provable from outside is intent: an account can be the right shape and still belong to a malicious program that writes whatever it likes into it." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says the account is the wrong shape, not that the transaction was malicious, the token is a scam, or the wallet is compromised. A perfectly honest token fails this way on the first attempt at a new pool, and the same error appears in a honeypot that only blocks the sell side — the difference is which instruction was executing." },
          { warn: "If a support message asks you to try a tool that 'fixes' an account by sending your key to a program you have not read, stop. Account data is public; a program that needs your secret to repair it is taking the wallet, not the bytes." }
        ]
      }
    ],
    fix: {
      name: "Prove which account is wrong in four steps",
      intro: "Read the owner, the length and the discriminator before changing code — one of the three will not match the program that raised the error.",
      steps: [
        ["Read the account's owner", "Call getAccountInfo on the address in the error and compare the owner field with the program id that failed. Tokenkeg, TokenzQd, the program itself or the system program — anything unexpected is the bug."],
        ["Compare the length with the layout", "A token account is 165 bytes and a mint 82; an Anchor account is 8 plus its fields. A zero-length or short account has never been written, which is an initialisation problem rather than a type problem."],
        ["Check the discriminator for Anchor programs", "Decode the first eight bytes and compare them with the discriminator of the account type the instruction declares. A mismatch means the wrong account type was passed, even when the owner and length agree."],
        ["Fix the wiring, then simulate once", "Pass the account the program actually wrote, use the mint's real owner program, or initialise the account first. Simulate with logs so the next failure, if any, names a different instruction."]
      ]
    },
    tools: [
      ["RugCheck panel", "Mint address, owner program, decimals and authorities — the fields that decide which token program an account belongs to.", "/#scanPanel"],
      ["Pre-trade 8-point gate", "Runs the checks in the order a program makes them, so an account-shape failure is caught before a transaction is built.", "/#scanPanel"],
      ["Glossary", "Account, owner, discriminator and program-derived address, each defined in one paragraph with what a trader should check.", "/glossary/"],
      ["Live token scans", "Real mints with their owner program and structure stated, so a Token-2022 surprise is visible before it reaches a script.", "/scan/"]
    ],
    faq: [
      ["What does InvalidAccountData mean on Solana?", "The program could not read the account it was given: the bytes do not match the layout it expects, the account is shorter than that layout, or the account is owned by a different program. It is a type error at the bytes level, and the owner field plus the data length usually name the culprit in one read."],
      ["Why does the same code work in devnet and fail on mainnet with InvalidAccountData?", "The account at that address is a different account on each cluster, and often one of them was never created. Programs and token accounts are per-cluster, so a key that holds a mint on devnet can be an empty address on mainnet. Point the client at the cluster the accounts were made for, or create them there."],
      ["Is InvalidAccountData the same as AccountNotInitialized?", "No, but they are neighbours. An account that was funded and never initialised holds zeros, and initialising is a separate instruction. InvalidAccountData is about the shape of data that exists; AccountNotInitialized is about the absence of initialisation. A program can report either depending on where it checks first."],
      ["Can a malicious token cause InvalidAccountData?", "Yes. A Token-2022 mint can carry extensions a program does not expect, and a fake mint can be owned by a program that imitates the token program without implementing it. The error itself is neutral; the owner program and the mint authority are what tell you whether the account is honest."]
    ],
    related: ["account-not-initialized", "incorrect-program-id", "token-account-not-found"]
  },

  /* ======================= 14 · ProgramFailedToComplete ======================= */
  {
    slug: "program-failed-to-complete",
    code: "PFC",
    short: "Program failed to complete",
    title: "Program Failed to Complete on Solana: Compute and Panics",
    desc: "Why a Solana program returns Program failed to complete — the compute limit, a panic in the program, or a runtime fault — and how unitsConsumed from a simulation names the fix.",
    keywords: "program failed to complete, solana compute budget exceeded, exceeded maximum number of instructions, bpf program panicked, setcomputeunitlimit, solana program failed",
    eyebrow: "Error 14 · Program runtime",
    h1: "Program failed to complete — it ran out of room, not out of permission",
    lede: "This is the runtime's wrapper for a program that started and never returned: it consumed its compute limit, panicked, or hit a fault the loader could not recover from. The wording suggests a crash, and half the time it is one — but on Solana the common case is arithmetic about budget, not a bug. The simulation reports the compute the program actually used, and that single number separates a limit that needs raising from a program that genuinely cannot finish.",
    definition: "Program failed to complete is a Solana runtime error raised when an invoked program does not return normally: its compute units run out, it panics, or it faults. The transaction's other instructions are rolled back and the fee is still charged, and the program's own logs above the error say which of those happened.",
    quick: {
      head: "The program stopped mid-run — compute limit, panic, or a runtime fault",
      lines: [
        "<b>What you see:</b> <code>Program failed to complete</code>, sometimes followed by <code>exceeded maximum number of instructions to execute</code> or <code>SBF program panicked</code>. It names the program, not the instruction.",
        "<b>Read unitsConsumed:</b> a simulation returns the compute the run used. Used near the limit means raise it; used far below the limit means the program panicked.",
        "<b>Raising the limit is the cheap fix:</b> <code>setComputeUnitLimit</code> accepts up to 1.4 million units per transaction, with the price paid in priority fee.",
        "<b>A panic is the program's own:</b> the log line above the error carries its message, and no limit makes an assertion true."
      ]
    },
    sections: [
      {
        h2: "What the runtime is reporting",
        blocks: [
          { p: "Solana programs run inside a deterministic virtual machine with a metered budget. Every instruction costs compute units: a simple transfer a few hundred, a token account creation a few thousand, a swap through two pools tens of thousands, a full aggregator route more. When the budget is exhausted the VM stops the program and the runtime reports that it failed to complete — the program did not return an error of its own, because it never got to return anything." },
          { p: "The same wrapper covers two other endings. A panic — an unwrap on None, an assertion, an out-of-bounds index — aborts the program and produces this error with the panic message in the log. And a runtime fault, such as an illegal memory access or a stack overflow from deep recursion, also ends here. The three look identical in the wallet and completely different in the logs, which is why the logs are the first place to look." },
          { ul: [
            "<b>The fee is still charged.</b> The transaction landed, so it paid 5,000 lamports per signature plus its priority fee, then rolled back its state changes.",
            "<b>Nothing partial survives.</b> Accounts written by instructions that succeeded before the failing one are reverted with it.",
            "<b>The inner instructions matter.</b> A router that fails here usually failed inside a pool program one level down; the log names that program id."
          ] }
        ]
      },
      {
        h2: "Telling a budget problem from a panic",
        blocks: [
          { p: "Simulate the transaction and read two fields: <code>unitsConsumed</code> and the tail of <code>logs</code>. If the last log line is the program's own message — <b>panicked at</b>, <b>assertion failed</b>, a custom string — the program decided to stop and the compute budget is irrelevant. If the logs simply end, with no message from the program, and <code>unitsConsumed</code> sits at or near the limit in force, the budget ran out." },
          { table: {
            head: ["Log tail", "unitsConsumed", "Diagnosis"],
            rows: [
              ["Ends with no program message", "At or within a few percent of the limit", "Compute exhausted — raise the limit"],
              ["\"panicked at ...\" or \"assertion failed\"", "Well below the limit", "The program refused; read its message"],
              ["\"exceeded maximum number of instructions\"", "At the limit", "Legacy wording for the same budget stop"],
              ["\"Program <id> consumed X of Y compute units\"", "X close to Y", "The console line that confirms the arithmetic"],
              ["Nothing from the program at all", "Zero or near zero", "The instruction never reached it — check the index and the account list"]
            ]
          } },
          { p: "The default limit is 200,000 units per transaction, shared by every instruction in it. A single swap can exceed that: the route, the token transfers, the account creations and the price checks all spend from the same purse, so adding one instruction can push a transaction that worked yesterday over the line." }
        ]
      },
      {
        h2: "Setting the limit from the measurement",
        blocks: [
          { p: "Do not guess a round number. Simulate the exact transaction with <code>replaceRecentBlockhash: true</code>, read <code>unitsConsumed</code>, and set <code>setComputeUnitLimit</code> to that value with a margin of roughly ten to twenty percent — enough for a slot of drift in pool state, not so much that you pay priority fee on compute you will never use." },
          { ol: [
            "Build the transaction without a compute limit instruction and simulate it; the default 200,000 applies.",
            "If it fails with this error, simulate again with the limit raised to the maximum the cluster accepts, 1,400,000 units, and read <code>unitsConsumed</code> from the now-complete run.",
            "Set the limit to that number plus a margin, and put the instruction first in the message so it applies to everything after it.",
            "Re-simulate with the final message and confirm the run completes and the units reported are the ones you budgeted."
          ] },
          { note: "Priority fee is priced per compute unit, so a limit of 1.4 million costs more than a limit of 300,000 at the same micro-lamport price. Measuring the real usage is not tidiness; it is the difference between paying for what the transaction needs and paying for the ceiling." }
        ]
      },
      {
        h2: "When raising the limit will not help",
        blocks: [
          { ul: [
            "<b>A panic inside the program.</b> An assertion that fails on a price, a division by zero on an empty pool, an unwrap on a missing account. The message is in the log; the fix is in the program or in the input that made the assertion false.",
            "<b>An account list that exceeded the transaction limit.</b> A route with too many accounts fails earlier, usually as transaction too large rather than here, but a program that loops over accounts can exhaust its budget before it finishes the loop.",
            "<b>A Token-2022 extension the program does not implement.</b> A transfer hook that calls another program doubles the compute cost, sometimes past what the caller allowed for.",
            "<b>An old program compiled for a smaller budget.</b> Programs written before compute units were priced the way they are now can need a limit their authors never set."
          ] },
          { p: "AutoCat's pre-trade gate cannot set a compute limit for a wallet, and it does not try: what it can do is tell you that the route you are about to take is a long one, with a pool that is thin and a token whose transfer carries an extra hook — the three features that most often turn into this error after the quote looked fine." }
        ]
      },
      {
        h2: "What it does not tell you",
        blocks: [
          { p: "It says nothing about whether the transaction was worth sending. A token with a live mint authority and a pool a thousand dollars deep completes perfectly once you raise the limit; the limit was never the risk. Read the contract and the depth, and treat this error as a cost of routing rather than a judgement on the trade." },
          { warn: "Repeating a transaction that failed here costs the fee every time. Two identical failures mean the measurement has to change before the next send, not the number of sends." }
        ]
      }
    ],
    fix: {
      name: "Fix Program failed to complete in four steps",
      intro: "Measure first: the units a simulation reports decide whether the answer is a bigger limit or a different transaction.",
      steps: [
        ["Simulate and read the log tail", "Call simulateTransaction with logs, inner instructions and replaceRecentBlockhash true. The last few lines name the program that stopped and whether it printed a message of its own."],
        ["Read unitsConsumed against the limit", "Near the limit means compute exhaustion; far below it means the program panicked. The distinction decides everything that follows."],
        ["Set the limit to the measurement plus a margin", "Add a setComputeUnitLimit instruction as the first instruction, at the simulated usage plus ten to twenty percent, capped at 1,400,000 units per transaction."],
        ["If it still fails, read the program's message", "A panic message points at the input, not the budget: a price, a pool state, an account the program expected to be initialised. Fix that, then simulate once more before signing."]
      ]
    },
    tools: [
      ["Pool-depth ladder", "A route through a thin pool is a long route; this shows what your size does to the fill before you pay for the compute.", "/#whale-cluster"],
      ["RugCheck panel", "Token-2022 extensions, mint and freeze authority on one screen — the features that add compute to a transfer.", "/#scanPanel"],
      ["Glossary", "Compute units, priority fee, transfer hook and Token-2022, defined with what each one costs a transaction.", "/glossary/"],
      ["30 Telegram commands", "Ask the bot for a mint's authorities and structure while a transaction is failing, without loading the full terminal.", "https://t.me/autocat_sol_ai_bot?start=web_scan"]
    ],
    faq: [
      ["What does Program failed to complete mean on Solana?", "An invoked program did not return: it exhausted its compute budget, panicked, or faulted in the runtime. The runtime reports the wrapper and the program's own logs above it say which. The transaction's state changes are rolled back and its fee is still charged, because the transaction did land."],
      ["How many compute units can a Solana transaction use?", "A transaction may request up to 1,400,000 compute units, and the default when no limit instruction is present is 200,000 shared by every instruction. Raising the limit also raises the priority fee at a fixed price per unit, so the useful number is the one a simulation reports for your transaction plus a small margin."],
      ["Does raising the compute limit always fix it?", "No. It fixes exhaustion, which is the common case for swaps and mints. It does nothing for a panic, where the program printed its own message and stopped on purpose, and nothing for a wrong account or a missing signature — those fail before compute is spent."],
      ["Why does my transfer fail only for one token?", "Usually a Token-2022 extension. A transfer hook invokes a second program on every transfer, a transfer fee takes an amount out in flight, and both add compute plus an account the caller must supply. The same wallet sending an SPL Token transfer does not pay that cost."]
    ],
    related: ["compute-budget-exceeded", "invalid-account-data", "transaction-simulation-failed"]
  },

  /* ======================= 15 · no record of a prior credit ======================= */
  {
    slug: "no-record-of-prior-credit",
    code: "NRC",
    short: "No record of a prior credit",
    title: "\"Found No Record of a Prior Credit\": Solana's Empty Wallet Error",
    desc: "What \"Attempt to debit an account but found no record of a prior credit\" means on Solana, why a wallet that shows a balance still throws it, and the four checks that settle it.",
    keywords: "found no record of a prior credit, attempt to debit an account, solana empty wallet error, system program insufficient lamports, solana airdrop not received, devnet mainnet wrong cluster",
    eyebrow: "Error 15 · System Program",
    h1: "No record of a prior credit — the account being debited was never funded",
    lede: "This sentence is the System Program being polite about an empty account. A debit would take the balance below zero, and the runtime adds that there is no record of the account ever having been credited — so the wallet you are sending from has never held lamports on this cluster, or the transaction is signed by a different key than the one holding them. It is the most common error of a first transaction and the least mysterious once you read which account it names.",
    definition: "\"Attempt to debit an account but found no record of a prior credit\" is the System Program's insufficient-lamports error. It is returned when a transfer, account creation or fee payment would debit an account that has no lamports on this cluster; the account either was never funded or is not the account that was funded.",
    quick: {
      head: "The payer or the source account has never been credited on the cluster you are sending to",
      lines: [
        "<b>What you see:</b> <code>Attempt to debit an account but found no record of a prior credit</code> in the transaction log, usually at instruction 0 — the fee payment or the first transfer.",
        "<b>Usual cause:</b> a new wallet with no SOL, a devnet airdrop that never arrived, or a mainnet transaction signed by a key that was only ever funded on devnet.",
        "<b>Second cause:</b> the keypair is not the one you funded — a freshly generated key, a different account index on a hardware wallet, or a base58 typo that still parsed.",
        "<b>Check before you send:</b> the balance of the exact address that will sign, on the cluster in the RPC URL. A balance on one cluster says nothing about the other."
      ]
    },
    sections: [
      {
        h2: "Where the sentence comes from",
        blocks: [
          { p: "The System Program handles lamports: transfers, account creation, assignment, nonces. Before it moves anything it compares the debit with the balance of the account named in the instruction. When the balance is short it returns an error, and the runtime prints the long sentence rather than a number because the System Program's codes predate the custom-error convention that later programs use." },
          { p: "Because it is instruction 0 in most transactions — the fee payment — the message often reads like a complaint about the transaction as a whole. It is not. It names one account, and the account is almost always the fee payer, which is the first signer in the message." },
          { ul: [
            "<b>A new wallet</b> that has never received SOL: nothing to debit, so any transaction fails before its own instructions run.",
            "<b>A wallet that is exactly empty</b> after a send-max: the last transaction took everything, the account may have been purged, and the next transfer starts from nothing.",
            "<b>A different keypair</b> than the one funded — a re-generated key, a wrong derivation path, or a copied address belonging to someone else.",
            "<b>The wrong cluster</b>: the address holds SOL on mainnet and nothing on devnet, or the reverse, and the RPC decides which world the balance lives in."
          ] }
        ]
      },
      {
        h2: "Devnet, mainnet and the airdrop that did not arrive",
        blocks: [
          { p: "Every developer meets this error within the first hour, usually after a <code>requestAirdrop</code> that answered 200. The devnet faucet accepts the request, queues it, and sometimes drops it — rate limited by IP or by the address. A 200 from the faucet means the request was accepted, not that lamports landed, and the client is then pointed at a wallet that is still empty." },
          { ol: [
            "Call <code>getBalance</code> on the address before building a transaction, and log the cluster from the RPC URL next to the number.",
            "After an airdrop, poll <code>getSignatureStatuses</code> for the airdrop signature until it is confirmed — a queued airdrop has a signature like any other transaction.",
            "Wait out the faucet's rate limit rather than hammering it; repeated requests from one IP are the usual reason nothing arrives.",
            "Confirm the CLI or client is on the cluster you think: a config file left pointing at mainnet explains a devnet wallet that suddenly has nothing."
          ] },
          { note: "On a real network nobody can airdrop to you. A wallet with no SOL needs SOL sent from an exchange or another wallet before it can pay a fee, and no support channel can do it for free — an offer to do so is a scam." }
        ]
      },
      {
        h2: "When the wallet visibly has a balance",
        blocks: [
          { p: "This is the case that sends people to support forums. The wallet shows 2 SOL and the transaction insists the account has no credit. The gap is almost always identity: the app signed with a key that is not the one the wallet displays, or the address in the transaction is not the address you checked." },
          { ul: [
            "<b>Hardware wallets</b> expose several accounts per seed. The app may have taken account 0 while you funded account 1, and both look like the same wallet in two places.",
            "<b>Generated keypairs</b> in a script are new every time the script runs, unless the key is loaded from a file. The funded one sits unused while a fresh one signs.",
            "<b>Base58 lookalikes</b> are a real hazard: two addresses that differ in one character are both valid and both exist, and only one holds the balance.",
            "<b>Wrapped SOL</b> is not lamports. A wallet holding 2 SOL of wSOL in a token account has 0.002 lamports for a fee, which is why a swap can fail here while the balance looks full."
          ] },
          { p: "One read settles it: open the explorer for the address that signed the failed transaction and look at the lamport balance there. If that page is empty, the question is not why the transaction failed but which key you funded." }
        ]
      },
      {
        h2: "The transfer that left nothing behind",
        blocks: [
          { p: "Send-max is the second common path. A wallet that sends its entire balance cannot pay the fee for the send, so wallets subtract it for you — and some tools subtract only the base fee, then add a priority fee on top, which puts the account a fraction of a lamport short. The transaction that fails charges the fee, the retry charges it again, and the balance that was supposed to be zero becomes a small negative-shaped problem." },
          { p: "The habit that avoids it: keep a buffer of at least 0.01 SOL in any wallet you sign from, and close empty token accounts to reclaim their rent-exempt deposit before the final sweep rather than after it. Each closed token account returns 0.000754475 SOL, which is often exactly the fee the last transaction needed." }
        ]
      },
      {
        h2: "What this error does not mean",
        blocks: [
          { p: "It does not mean the network is down, the wallet is banned, or the transaction was rejected for its contents. The instruction was never evaluated: the System Program stopped at the debit. Nothing was transferred, nothing was created, and only a landed attempt would cost a fee." },
          { p: "It also says nothing about the token you were about to buy. A rug and a blue chip produce the same sentence when the wallet is empty, which is why the check is on the account and not on the asset." },
          { warn: "Do not paste a private key into a page that offers to top up or unlock an account. Lamports move only when someone sends a transfer; there is no repair instruction and no authority that can create a balance." }
        ]
      }
    ],
    fix: {
      name: "Fix the empty-account error in four steps",
      intro: "Identify the account the System Program tried to debit, confirm its balance on the right cluster, then fund the right key.",
      steps: [
        ["Read the instruction index", "The error points at an instruction, and on a normal transaction it is 0 — the fee payment. That account is the first signer of the message, which is the address to check."],
        ["Check its balance on the cluster in use", "Call getBalance on that address against the RPC you are sending to, and write down the cluster. A devnet balance is invisible on mainnet, and that is the most common surprise."],
        ["Confirm the key is the funded key", "Compare the public key that signed with the address you funded, character by character. Hardware wallet account index, a regenerated keypair and a lookalike address all present as an empty account."],
        ["Fund it, keep a buffer, and send once", "Transfer SOL plus a margin for the fee and any rent the transaction creates — 0.01 SOL covers a normal transaction with room to retry poorly."]
      ]
    },
    tools: [
      ["Pre-trade 8-point gate", "Balance, authorities and exit checks in the order a transaction needs them, so an empty account is caught before a signature.", "/#scanPanel"],
      ["RugCheck panel", "Mint decimals and authorities beside the price, so the token side of a failed first buy is read before the wallet side is blamed.", "/#scanPanel"],
      ["Glossary", "Lamports, rent-exempt minimum and wrapped SOL, defined with the number each one adds to a transaction.", "/glossary/"],
      ["Live token scans", "Real mints with their structure stated, useful when a swap fails and the question is whether the token or the wallet caused it.", "/scan/"]
    ],
    faq: [
      ["What does \"Attempt to debit an account but found no record of a prior credit\" mean?", "The System Program was asked to take lamports from an account that has none on this cluster. It is the program's insufficient-lamports error, phrased for an account that was never funded at all. Nothing was transferred and nothing was created; the transaction stopped at its first debit."],
      ["Why does this happen right after a devnet airdrop?", "The faucet accepts the request and delivers it later, and it can drop it under rate limiting. A 200 response means the request was queued, not that lamports landed. Poll the airdrop signature until it is confirmed and call getBalance before building anything."],
      ["My wallet shows SOL — why is the account empty?", "Because the transaction signed with a different key than the one you funded. Hardware wallets expose multiple accounts per seed, scripts generate a new keypair on every run, and two base58 addresses can differ by one character and both exist. Check the balance of the exact address that signed."],
      ["Can this error happen with a funded wallet?", "Yes, when the only balance is wrapped SOL held in a token account. wSOL is a token, not lamports, so the wallet can show a full balance and still have nothing to pay a fee with. Unwrap it, or keep a small lamport balance alongside it."]
    ],
    related: ["custom-program-error-0x1", "insufficient-lamports-for-rent", "transaction-simulation-failed"]
  },

  /* ======================= 16 · not confirmed ======================= */
  {
    slug: "transaction-not-confirmed",
    code: "NCF",
    short: "Transaction not confirmed",
    title: "Solana Transaction Not Confirmed in 30 Seconds: What to Check",
    desc: "\"Transaction was not confirmed in 30.00 seconds\" and exceeded retries on Solana: how to check the signature, why it may still land, and when to rebuild with a fresh blockhash.",
    keywords: "transaction was not confirmed in 30.00 seconds, solana transaction not confirmed, exceeded maximum retries solana, transactionexpiredblockheightexceedederror, phantom transaction pending, solana priority fee dropped transaction",
    eyebrow: "Error 16 · Confirmation",
    h1: "Not confirmed in 30 seconds — the transaction may still be alive",
    lede: "Unlike every other page in this dictionary, this message does not say the transaction failed. It says the wallet stopped waiting. The bytes were sent, a leader may or may not have included them, and the blockhash that makes them valid lasts another half-minute or so. What you do in that window decides whether you get your swap or a double fill, which is why the first step is to look up the signature rather than to press send again.",
    definition: "\"Transaction was not confirmed in 30.00 seconds\" is a client-side timeout, not a chain error: the wallet gave up polling for a confirmation while the transaction may still be pending. On Solana a transaction stays valid until its blockhash expires, roughly 150 blocks, so the outcome is unknown until the signature status or the expiry is checked.",
    quick: {
      head: "The wallet stopped waiting; the chain has not answered yet either way",
      lines: [
        "<b>What you see:</b> <code>Transaction was not confirmed in 30.00 seconds. It is unknown if it succeeded or failed.</code> — sometimes followed by <code>Exceeded maximum retries</code> from the RPC.",
        "<b>Still valid:</b> a blockhash lasts about 150 blocks, so the same signature can land after the wallet gave up. Check it before sending anything new.",
        "<b>Three outcomes:</b> confirmed, failed, or expired. <code>getSignatureStatuses</code> tells you which, and only the third means the transaction is gone.",
        "<b>The fix is not a second swap:</b> it is a fresh blockhash, a higher priority fee, or waiting for the expiry — chosen after reading the status."
      ]
    },
    sections: [
      {
        h2: "A timeout is not a failure",
        blocks: [
          { p: "Confirming a transaction is polling. The wallet asks an RPC whether a signature is confirmed, every second or so, until a deadline it set — thirty seconds in the message above. When the deadline arrives the wallet reports what it knows, which is that it does not know, and stops asking. The transaction itself has no idea the wallet left; it is a signed message waiting for a leader to include it or for its blockhash to age out." },
          { p: "That leaves three states, and they need three different responses. Confirmed means the swap happened and the wallet's summary was simply slower than the slot. Failed means a leader included it and an instruction returned an error — the fee was charged and the error is in the explorer. Expired means no leader included it and the blockhash aged out, so the message can never land and a rebuild is safe." },
          { ul: [
            "<b>Check, don't resend:</b> <code>getSignatureStatuses</code> with <code>searchTransactionHistory: true</code> returns the confirmation status and the error for a signature, or null when the cluster has never seen it.",
            "<b>Know the deadline:</b> <code>getLatestBlockhash</code> returns <code>lastValidBlockHeight</code> with the blockhash, and the gap between that and the current height is the real expiry — not the thirty seconds in the message.",
            "<b>One intent, one signature:</b> building a second transaction for the same swap while the first is alive can fill both, and the second fill is the one you did not want."
          ] }
        ]
      },
      {
        h2: "Why a transaction sits in the queue",
        blocks: [
          { ol: [
            "<b>Priority fee too low.</b> When a block is full, validators order by fee per compute unit. A transaction paying the base fee in a busy slot waits behind everyone who paid more, and may wait past its blockhash.",
            "<b>The blockhash was already old.</b> A transaction built from a cached blockhash starts with less than the full window, and sometimes with none. Build immediately before sending.",
            "<b>The RPC did not forward it.</b> Some endpoints accept a send and drop it under load. <code>sendTransaction</code> with <code>skipPreflight: false</code> at least tells you when simulation failed, but a 200 from the RPC is not a promise of delivery.",
            "<b>The account is locked by another transaction.</b> Two transactions touching the same writable account cannot land in the same slot, so a congested bot wallet serialises its own sends.",
            "<b>Insufficient fee on a large transaction.</b> A route with a high compute limit needs a priority fee scaled to it, or it prices itself out of every block."
          ] },
          { p: "The retry line, <code>Exceeded maximum retries</code>, comes from the RPC layer rather than the wallet: the endpoint resent the bytes on a schedule and stopped. It is the same situation with a different narrator, and it still does not say the transaction failed." }
        ]
      },
      {
        h2: "The decision in the thirty-second window",
        blocks: [
          { table: {
            head: ["Status you read", "What it means", "What to do"],
            rows: [
              ["Confirmed, no error", "It landed; the wallet was slow", "Nothing — read the balance or the token account"],
              ["Confirmed with an error", "A leader ran it and an instruction failed", "The fee was paid; open the explorer and read the error"],
              ["Null, height below lastValidBlockHeight", "Still could land", "Wait; do not build a second transaction for the same intent"],
              ["Null, height past lastValidBlockHeight", "Expired and unsendable", "Rebuild with a fresh blockhash and a higher priority fee"],
              ["Null and never seen by the RPC", "It may have gone to another endpoint", "Ask the explorer too — it queries a different set of nodes"]
            ]
          } },
          { note: "A wallet that shows the swap as pending is not lying. The pending state is the honest one: the signature exists, the outcome does not. Leave the page open until the status resolves rather than starting a second swap in another tab." }
        ]
      },
      {
        h2: "Making the next attempt land first",
        blocks: [
          { ul: [
            "<b>Raise the priority fee, not the compute limit.</b> The fee is what buys position in a block; the limit only caps how much compute the transaction may use.",
            "<b>Set the limit from a simulation.</b> A limit of 1.4 million units at a fixed price per unit is a large fee for a transaction that needs 60,000, which is the opposite of what you want under congestion.",
            "<b>Send to a healthy endpoint.</b> A public RPC under load is a common cause of both this timeout and the 429 on the page beside it. A dedicated endpoint changes the odds more than any client setting.",
            "<b>Rebuild rather than resubmit.</b> A fresh blockhash resets the window; resubmitting the same bytes with the same expired blockhash can only fail.",
            "<b>Use a durable nonce only when you must.</b> A nonce makes a signature valid indefinitely, which is right for a cold signer and wrong for a trade that should expire."
          ] },
          { p: "AutoCat's read of a token is static and it will not tell you whether your swap landed — what it does tell you is how deep the pool is, which is the number that decides whether a slip from the first attempt to the second is a rounding error or a loss." }
        ]
      },
      {
        h2: "What the message does not say",
        blocks: [
          { p: "It does not say the transaction failed, and it does not say it succeeded — the phrase \"unknown if it succeeded or failed\" is literal. Treating it as a failure is how people end up with two fills of the same swap at two different prices, and treating it as a success is how people miss that an instruction returned an error after landing." },
          { warn: "If a token page says your transaction succeeded and shows a balance you cannot find, check the signature in an explorer before believing either. The chain's answer is the only one that counts." }
        ]
      }
    ],
    fix: {
      name: "Resolve an unconfirmed transaction in four steps",
      intro: "Look up the signature, read the height against the expiry, then choose: wait, read the error, or rebuild once with a higher fee.",
      steps: [
        ["Copy the signature from the wallet", "Every wallet keeps it under the pending transaction, and the explorer the wallet links to already has it. A signature exists even when the confirmation does not."],
        ["Read the status and the height", "getSignatureStatuses with searchTransactionHistory true gives the confirmation status and any error. Compare the current block height with the lastValidBlockHeight the blockhash came with."],
        ["Wait if it can still land", "Below the last valid height, the same signature may still be included. Sending a second transaction for the same intent in this window risks both filling."],
        ["Rebuild once it expires, with a higher priority fee", "New blockhash, simulated compute limit, a fee that reflects the congestion, and one send. Read the new signature the same way rather than trusting the wallet's spinner."]
      ]
    },
    tools: [
      ["Pool-depth ladder", "How far a second fill would slip, which is the number that decides whether waiting is cheaper than retrying.", "/#whale-cluster"],
      ["Pre-trade 8-point gate", "The checks to run once the transaction does land, so a confirmed swap is followed by a real read of what you now hold.", "/#scanPanel"],
      ["Glossary", "Blockhash, last valid block height, priority fee and commitment level, each defined in a paragraph.", "/glossary/"],
      ["30 Telegram commands", "Ask the bot for a mint's depth and authorities while a wallet is stuck on a spinner.", "https://t.me/autocat_sol_ai_bot?start=web_scan"]
    ],
    faq: [
      ["Did my Solana transaction fail if it was not confirmed in 30 seconds?", "Not necessarily. That message is a client-side timeout: the wallet stopped polling while the transaction could still be valid. It can land after the wallet gives up, and it can be included with an error. Only the signature status, or the blockhash expiring, decides the outcome."],
      ["How long does a Solana transaction stay valid?", "Until the blockhash in its message expires, which is about 150 blocks — roughly a minute to ninety seconds at current slot times. The precise deadline is the lastValidBlockHeight returned with the blockhash by getLatestBlockhash, so a transaction built from a cached blockhash starts with less than the full window."],
      ["Should I resend the transaction if it is not confirmed?", "Check the signature first. If it can still land, resending risks two fills of the same intent. If it has expired, rebuild with a fresh blockhash and a higher priority fee rather than resubmitting the same bytes, which can only fail on the old blockhash."],
      ["Why does my wallet show the swap as pending for minutes?", "Because the outcome is genuinely unknown to the wallet: the signature is out, no leader has included it yet, and it will not include it if the fee is too low for the current block. A higher priority fee, or a different RPC endpoint, is what shortens that wait."]
    ],
    related: ["blockhash-not-found-expired", "rpc-429-rate-limit", "slippage-tolerance-exceeded-6001"]
  },

  /* ======================= 17 · SignatureVerificationFailed ======================= */
  {
    slug: "signature-verification-failed",
    code: "SVF",
    short: "Signature verification failed",
    title: "Signature Verification Failed on Solana: Why the Bytes Did Not Match",
    desc: "What signature verification failed means on Solana, the five ways a signed message stops matching its signature, and how to tell it apart from a missing signature.",
    keywords: "signature verification failed, solana signature verification failed phantom, missing required signature solana, multisig partial sign, solana signed transaction rejected, transaction signature mismatch",
    eyebrow: "Error 17 · Signing",
    h1: "Signature verification failed — the message changed after it was signed",
    lede: "A signature covers the exact bytes of a message, not the intent behind it. Change one byte after signing — a blockhash, a fee, an instruction — and the signature no longer verifies, even though every account and amount inside it looks right. This error is the runtime saying the maths did not match, and the useful work is finding which side moved: the message that changed, or the key that did not belong to the account it signed for.",
    definition: "Signature verification failed means the runtime checked a signature against the message bytes and the public key, and the check did not hold. The message was modified after signing, was signed by a different key than the account it claims, or is missing a signature the message requires.",
    quick: {
      head: "One of the two sides changed — the message after signing, or the key that signed it",
      lines: [
        "<b>What you see:</b> <code>signature verification failed</code> before any program runs, or a wallet refusing to send with the same wording. Nothing was executed and nothing was charged.",
        "<b>Message changed:</b> a new blockhash, an added priority-fee instruction, or a dApp that rebuilt the transaction after your approval invalidates the old signature.",
        "<b>Key mismatch:</b> the signature came from a different key than the message names — a hardware wallet account index, a re-generated keypair, or the wrong wallet connected.",
        "<b>Missing signature:</b> a multisig needs m of n and got fewer. That is a different message — <code>missing required signature</code> — but it is solved in the same place."
      ]
    },
    sections: [
      {
        h2: "What a Solana signature actually covers",
        blocks: [
          { p: "A transaction is a message plus signatures. The message is serialised bytes: a header, the list of account keys, a recent blockhash and the compiled instructions. Each required signature is computed over those bytes and nothing else. The runtime does not read your intent, the wallet's display, or the amount you thought you approved — it recomputes the signature over the bytes it received and compares.</p>" },
          { p: "That makes this error both strict and narrow. Strict, because a single changed byte anywhere in the message invalidates every signature in it. Narrow, because it happens before any instruction executes: no token moves, no account is created, and on a pre-submission check no fee is paid." },
          { ul: [
            "<b>The header</b> declares how many signatures are required and how many of the accounts are read-only.",
            "<b>The account keys</b> are an ordered list; reordering them changes the message and therefore the signature.",
            "<b>The blockhash</b> is inside the signed bytes, which is why refreshing it means signing again.",
            "<b>The instructions</b> are compiled in order with indexes into the account list, so one added instruction renumbers everything after it."
          ] }
        ]
      },
      {
        h2: "The five ways it happens",
        blocks: [
          { ol: [
            "<b>A dApp rebuilt the transaction after approval.</b> Many interfaces add a priority-fee instruction, a create-account step, or a fresh blockhash after the user has signed. The result is valid in every field and signed by nobody.",
            "<b>A partial signature was added to a different message.</b> With two signers, each must sign the same bytes. Signing a copy that differs by one instruction produces two signatures for two messages.",
            "<b>The signing key is not the account in the message.</b> A hardware wallet with several accounts per seed, a wallet where the wrong account is selected, or a script that loads the wrong key file.",
            "<b>A multisig is short of signatures.</b> A 2-of-3 account needs two; one signature is correctly formed and correctly useless. The runtime's wording for this is usually <code>missing required signature</code>.",
            "<b>The transaction was sent to another cluster.</b> Devnet and mainnet have different blockhashes and different accounts, so a signature over a devnet message verifies nowhere on mainnet."
          ] },
          { p: "There is a sixth, less common path: a client that serialises a transaction, then re-serialises it with a different signature array order. The check is on the mapping between key and signature, not just on the set of signatures, so a reordered array fails even when every signature is present." }
        ]
      },
      {
        h2: "Telling it apart from a missing signature",
        blocks: [
          { table: {
            head: ["Message", "What it means", "Where to look"],
            rows: [
              ["signature verification failed", "A signature does not match the message or the key", "The bytes signed vs the bytes sent; the key vs the account"],
              ["missing required signature", "A required signer did not sign at all", "The header's required count vs the number of signatures"],
              ["Transaction signature verification failure", "Same check, older client wording", "The same two questions"],
              ["Wallet refuses to sign", "The wallet detected a mismatch first", "Whether the dApp altered the message after approval"],
              ["Unauthorized / not connected", "No wallet session, not a signature problem", "The connection, not the cryptography"]
            ]
          } },
          { p: "Both variants end the same way: count the required signers in the message header, compare with the signatures attached, then confirm each signature came from the key at the matching position. A quick decode of the message shows all three without a wallet." }
        ]
      },
      {
        h2: "The habit that prevents it",
        blocks: [
          { ul: [
            "<b>Sign last.</b> Build the complete message — compute limit, priority fee, every instruction — and sign once, immediately before sending.",
            "<b>Do not refresh a blockhash on a signed transaction.</b> Get a new blockhash and sign again; a refreshed hash under an old signature fails this check every time.",
            "<b>Read what you sign.</b> A dApp that shows one thing and signs another is a drainer pattern; the signature is over the bytes, so the bytes are what matter.",
            "<b>For multisig, collect on the same message.</b> Serialise once, hand the same base64 to each signer, and add signatures without re-encoding the message.",
            "<b>Confirm the cluster.</b> The same key on two clusters produces two valid signatures for two different messages, and only one of them is accepted where you are sending."
          ] },
          { p: "AutoCat never asks for a signature, which is the cheapest protection available: a read of a token needs no wallet, so a page that wants one to show you a score is asking for something the score does not require." }
        ]
      },
      {
        h2: "What it does not tell you",
        blocks: [
          { p: "It says nothing about whether the transaction was safe to sign. A drainer can produce a perfectly valid signature over a message that transfers everything you hold, and it will verify. The check that matters happens before the signature, when you read which program is being called and what authority you are granting." },
          { warn: "A message that asks you to sign a transaction you cannot read, or to approve a token account with unlimited allowance for an unknown program, is the attack. This error never protects you from that — only refusing does." }
        ]
      }
    ],
    fix: {
      name: "Fix a failed signature check in four steps",
      intro: "Decide which side moved: decode the message, count the signers, then compare the key that signed with the key the message names.",
      steps: [
        ["Decode the message and count the signers", "The header's first byte is how many signatures are required. Compare it with the signatures attached. Fewer signatures than required is a collection problem, not a cryptographic one."],
        ["Confirm the message was not changed after signing", "Check whether the blockhash, the priority-fee instruction or an account creation differs from what you approved. If any of them changed, the fix is to sign the final message again."],
        ["Confirm the signing key", "Compare the signer's public key with the account at that position in the message. Hardware wallet account index and a stale keypair are the two usual mismatches."],
        ["Rebuild, sign once, send once", "Build the complete message with a fresh blockhash, sign it without further edits, and send it to the cluster it was built for. Do not reuse a signed transaction across clusters."]
      ]
    },
    tools: [
      ["Pre-trade 8-point gate", "The read to do before you sign anything: which program, which authority, which amount — the three questions a signature cannot answer.", "/#scanPanel"],
      ["RugCheck panel", "Mint and freeze authorities, so an approval request can be judged against the token it touches.", "/#scanPanel"],
      ["Glossary", "Signature, blockhash, multisig and partial signing, each defined with what a failed check means.", "/glossary/"],
      ["Live token scans", "Mints with their authorities stated, so a signature request on an unknown token is not a blind approval.", "/scan/"]
    ],
    faq: [
      ["What does signature verification failed mean on Solana?", "The runtime recomputed a signature over the message bytes and it did not match the public key in that position. It happens before any instruction runs, so nothing is executed or charged. The message was either changed after signing, signed by a different key than the account it names, or sent to a cluster that never saw the blockhash in it."],
      ["Why does Phantom say signature verification failed after I approved?", "Because the site rebuilt the transaction between your approval and the send — adding a priority fee, a create-account step or a new blockhash. The signature covers the exact bytes, so a rebuild needs a second signature. Approving again usually fixes it, and a site that asks repeatedly for different bytes deserves a second look."],
      ["Is signature verification failed the same as missing required signature?", "No. Missing required signature means a required signer did not sign at all — common with multisig accounts and partial signing flows. Signature verification failed means a signature exists but does not match. Both are pre-execution failures, and both are diagnosed by counting signers and comparing keys."],
      ["Can a drainer produce a valid signature?", "Yes. The signature is over the message, and a drainer's message is a legitimate transaction that transfers your assets. Nothing in the signature check judges intent: the only defence is reading the program being called and the authority being granted before you approve."]
    ],
    related: ["address-lookup-table-not-found", "transaction-not-confirmed", "incorrect-program-id"]
  },

  /* ======================= 18 · AddressLookupTableNotFound ======================= */
  {
    slug: "address-lookup-table-not-found",
    code: "ALT",
    short: "Address lookup table not found",
    title: "Address Lookup Table Not Found: Fix a Versioned Solana Transaction",
    desc: "Why a Solana v0 transaction fails with an address lookup table not found error, how to check a table's state and cluster, and when to rebuild without one.",
    keywords: "address lookup table not found, failed to load address lookup table, solana versioned transaction error, addresslookuptablenotfound, v0 transaction failed, lookup table deactivated",
    eyebrow: "Error 18 · Versioned transactions",
    h1: "Address lookup table not found — the table it points at is not there",
    lede: "A v0 transaction does not carry every account key. It names one or more lookup tables, and the table holds the keys: thirty-four bytes per transaction replaced by a handful, which is how a route with forty accounts fits under 1,232. When a table cannot be loaded, the transaction cannot be decompiled into accounts at all — so the error arrives before any instruction, and the fix is about which table, which cluster, and which state.",
    definition: "An address lookup table not found error means a versioned (v0) transaction references a lookup table account that the cluster cannot return: the table does not exist at that address, was deactivated or closed, lives on another cluster, or was never included by the client that built the transaction.",
    quick: {
      head: "The v0 message points at a table the cluster cannot load",
      lines: [
        "<b>What you see:</b> <code>Failed to load address lookup table</code>, <code>AddressLookupTableNotFound</code>, or a wallet saying the transaction loads a table it cannot find.",
        "<b>Why tables exist:</b> a v0 message lists table addresses and indexes instead of full 32-byte keys, so a 40-account route fits in the 1,232-byte packet.",
        "<b>The table has a state:</b> activated, deactivating, deactivated or uninitialised. A deactivated table cannot be used by a new transaction.",
        "<b>Two fixes:</b> load the real table with the client before sending, or rebuild the transaction as a legacy message if it fits without one."
      ]
    },
    sections: [
      {
        h2: "What a lookup table is for",
        blocks: [
          { p: "A Solana transaction has a hard size limit of 1,232 bytes, and every account key costs 32 of them. A simple transfer uses a handful; an aggregator route through several pools can need forty. Without a way to compress keys, those routes simply cannot be expressed — which is why versioned transactions arrived with address lookup tables." },
          { p: "A table is an on-chain account holding a list of addresses. A v0 message references the table and stores one-byte indexes into it, so forty keys become forty indexes plus one table address. The runtime reads the table, resolves the indexes into account keys, and runs the transaction as if it had been written out in full." },
          { ul: [
            "<b>Created once</b> — the table account is funded with rent and owned by the lookup table program.",
            "<b>Extended</b> — addresses are appended over one or more transactions until the table holds what the app needs.",
            "<b>Frozen, optionally</b> — no further addresses may be added, which lets apps rely on a fixed layout.",
            "<b>Deactivated, then closed</b> — a table can be retired, and after its cool-down period the rent comes back to whoever closes it."
          ] }
        ]
      },
      {
        h2: "The four reasons a table cannot be loaded",
        blocks: [
          { table: {
            head: ["Cause", "How it looks", "Fix"],
            rows: [
              ["Wrong cluster", "The table exists on mainnet and the client sends to devnet", "Point the client at the cluster the table was created on"],
              ["Never created", "The address is valid base58 and has no account", "Create and extend the table, or compile without one"],
              ["Deactivated or closed", "The account is missing or in a retired state", "Use an active table, or rebuild without a lookup table"],
              ["Not loaded by the client", "The message compiles but the send fails", "Fetch the table account and pass it to the compiler before sending"]
            ]
          } },
          { p: "The last one is a programming error rather than a chain state problem. Compiling a v0 message needs the table accounts themselves, because the compiler has to know which address sits at which index. A client that writes the lookup addresses into the message without fetching the table first produces a message that no node can resolve." }
        ]
      },
      {
        h2: "Reading a table's state",
        blocks: [
          { p: "One <code>getAccountInfo</code> on the table address tells you whether it exists, and the parsed data tells you its state and its contents. A missing account is a wrong address or a wrong cluster; an account whose state is deactivated is a retired table; an account whose address list does not contain the keys the message expects is the wrong table for this route." },
          { ol: [
            "Fetch the table address from the message's <code>addressTableLookups</code> and call <code>getAccountInfo</code> against the cluster you are sending to.",
            "Confirm the owner is the lookup table program and the state is activated; a deactivating or deactivated table cannot be used by a new transaction.",
            "Read the stored addresses and check that the indexes the message uses point at the accounts you expect — an off-by-one produces a valid transaction against the wrong accounts.",
            "If the table is fine, confirm the account list at send time includes it; a v0 message without its table accounts fails before simulation."
          ] },
          { note: "A deactivated table is not an error you can code around. Deactivation is permanent, the cool-down only delays the close, and the rent returns to the table's authority — so the correct response is a new table or no table at all." }
        ]
      },
      {
        h2: "When to drop the table entirely",
        blocks: [
          { p: "A lookup table is an optimisation, not a requirement. If the transaction fits in 1,232 bytes without one, a legacy message is simpler and has one less moving part: no table to load, no state to check, no cluster mismatch. Wallets and explorers handle both, and a legacy transaction is readable in every tool that has ever been written for Solana." },
          { ul: [
            "<b>Count the keys.</b> Thirty-two bytes per key plus the instruction data is the budget; a simple swap usually fits, a route through three pools rarely does.",
            "<b>Try the legacy compile first</b> in new code, and fall back to v0 with a table only when serialisation overflows.",
            "<b>Keep one table per app per cluster</b> and cache its address, rather than creating tables per session — every new table is rent and another thing to get wrong.",
            "<b>Test the expiry path.</b> A table that is deactivated by its owner breaks every client that hardcoded it, so the client should be able to rebuild without one."
          ] },
          { p: "Explorers need a version flag to read v0 transactions at all — <code>maxSupportedTransactionVersion: 0</code> on <code>getTransaction</code>. A tool that shows a v0 transaction as empty is asking for that flag, not reporting a missing transaction." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the trade. A table that loads perfectly can route through a pool with no depth; a table that fails to load says only that the message cannot be assembled. The token's authorities and the pool's depth are still separate reads, and neither is affected by how the keys were compressed." },
          { warn: "A transaction you cannot decode is a transaction you cannot read. If a site asks you to approve one that your explorer shows as an unresolved table, wait for a readable version rather than signing blind." }
        ]
      }
    ],
    fix: {
      name: "Fix a missing lookup table in four steps",
      intro: "Check that the table exists, is active and lives on the cluster you are sending to; if it is any of those things, the table is not the problem.",
      steps: [
        ["Read the table address from the message", "A v0 message lists its tables in addressTableLookups. That address is what the client tried to resolve, and it is the one to query."],
        ["Query it on the right cluster", "getAccountInfo on that address against the RPC you are sending to. No account means a wrong cluster or a table that was never created."],
        ["Check the state and the addresses", "An activated table with the expected addresses is usable; deactivating or deactivated is retired. Compare the indexes in the message with the list to rule out an off-by-one."],
        ["Load the table or rebuild without one", "Pass the fetched table account to the v0 compiler before sending, or compile a legacy message when the transaction fits in 1,232 bytes. Then simulate once to confirm the accounts resolve."]
      ]
    },
    tools: [
      ["Glossary", "Address lookup table, versioned transaction and account keys, each defined with what breaks when one is missing.", "/glossary/"],
      ["Pre-trade 8-point gate", "What to read about the token once the transaction does resolve, in the order a failed route usually breaks.", "/#scanPanel"],
      ["Pool-depth ladder", "A long route is usually a thin pool; this shows what your size does to the fill across it.", "/#whale-cluster"],
      ["Live token scans", "Mints with their structure and depth stated, so a routing failure is not confused with a token problem.", "/scan/"]
    ],
    faq: [
      ["What is an address lookup table on Solana?", "An on-chain account that holds a list of addresses, used by versioned (v0) transactions to replace 32-byte keys with one-byte indexes. It exists because a transaction has a hard 1,232-byte limit and a multi-pool route can need more account keys than that leaves room for."],
      ["Why does my transaction say the lookup table was not found?", "The v0 message names a table the cluster cannot return: the table is on another cluster, was never created at that address, or was deactivated and closed. It fails before simulation because the message cannot be turned into an account list without the table."],
      ["Can a deactivated lookup table be used again?", "No. Deactivation is permanent; the cool-down period only delays when the account can be closed and its rent reclaimed. A client that hardcoded a table address has to move to a new table, or rebuild as a legacy transaction that needs none."],
      ["Do I need a lookup table for every Solana transaction?", "No. A simple transfer or a swap through one pool fits in a legacy message. Tables are for routes with many accounts, and every table adds state to check: an address, a cluster, an activation status and a set of indexes that must match the message."]
    ],
    related: ["transaction-too-large", "transaction-simulation-failed", "signature-verification-failed"]
  },

  /* ======================= 19 · IncorrectProgramId ======================= */
  {
    slug: "incorrect-program-id",
    code: "IPI",
    short: "IncorrectProgramId",
    title: "IncorrectProgramId on Solana: Token vs Token-2022, and Other Mix-Ups",
    desc: "What IncorrectProgramId means on Solana, why a Token-2022 mint breaks SPL Token code, and the one account read that names which program owns what.",
    keywords: "incorrectprogramid, solana incorrect program id, token 2022 spl token mismatch, invalid program id solana, spl token incorrect program id, anchor account owned by wrong program",
    eyebrow: "Error 19 · Program identity",
    h1: "IncorrectProgramId — an account does not belong to the program that was called",
    lede: "Solana has two token programs, several loaders, and a habit of forking code under a new program id. Every one of those creates an account that looks right and belongs to someone else. IncorrectProgramId is the runtime refusing to let one program operate on another's accounts — the most common form of it since Token-2022 arrived, and the easiest of the errors in this dictionary to diagnose, because the owner of an account is a single public field.",
    definition: "IncorrectProgramId is a Solana program error raised when an account passed to an instruction is not owned by the program that must operate on it, or when the program id in an instruction does not match the executable program account. It most often means a Token-2022 account was sent through the SPL Token program, or the reverse.",
    quick: {
      head: "The account belongs to a different program than the one being called",
      lines: [
        "<b>What you see:</b> <code>IncorrectProgramId</code> in the log, sometimes as <code>Program id mismatch</code> from a client library. Anchor apps often print <code>AccountOwnedByWrongProgram</code> (3007) instead.",
        "<b>The token case:</b> a mint owned by <code>TokenzQd…</code> (Token-2022) sent to the <code>Tokenkeg…</code> program. Both token programs have their own associated accounts, and neither sees the other's.",
        "<b>The fork case:</b> code deployed under a new program id still derives addresses under the id it was built with, so the accounts it expects are owned by the old deployment.",
        "<b>One read decides it:</b> the owner field of the account, next to the program id the instruction names."
      ]
    },
    sections: [
      {
        h2: "What the runtime is checking",
        blocks: [
          { p: "Every instruction names a program id, and every program account on Solana is an executable account owned by a loader. When the runtime processes an instruction it resolves the program id to an account, confirms that account is executable, and invokes it. A program that then calls another program — a cross-program invocation — makes the same check one level down, on the program account it passes." },
          { p: "IncorrectProgramId is what surfaces when an account in that role is not the program the code assumed: a data account in the program slot, an address that is not executable at all, or an account owned by a different program than the instruction requires. For the token programs the check is explicit — each instruction asserts that the mint, the token account and the owner belong to its own program id." },
          { ul: [
            "<b>Two token programs</b> exist on mainnet: SPL Token at <code>TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA</code> and Token-2022 at <code>TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb</code>.",
            "<b>Two loaders</b> deploy programs: the BPF loader upgradeable and the loader v4 for newer deployments. A program account owned by neither is not executable.",
            "<b>Forks get new ids,</b> and the addresses derived inside the code do not follow the new id unless the code is rebuilt with it."
          ] }
        ]
      },
      {
        h2: "The Token-2022 case, which is most of them",
        blocks: [
          { p: "Token-2022 is a second token program with the same instruction set and optional extensions on top. A mint created under it is owned by TokenzQd, and every account derived for it — including the associated token account — is derived with that program id. Pass any of those to a program that calls spl_token and the first instruction touching it fails here." },
          { table: {
            head: ["What you did", "Why it fails", "Fix"],
            rows: [
              ["Created an ATA under spl_token for a Token-2022 mint", "The derived address belongs to the other program", "Derive with the mint's owner program, not a constant"],
              ["Sent a Token-2022 transfer to spl_token", "The token account is not owned by spl_token", "Route the instruction to the mint's program id"],
              ["Used a tool that supports only SPL Token", "Its instructions hardcode Tokenkeg", "Use a Token-2022 aware tool, or accept that it cannot"],
              ["Passed a mint where a token account was expected", "Same length, wrong owner expectations", "Check the account role, not just the bytes"]
            ]
          } },
          { p: "The habit that prevents all four: read the mint's owner program once at the start of any pipeline and pass that program id through. Hardcoding <code>Tokenkeg</code> works for every token minted before Token-2022 and quietly breaks on the ones minted after." }
        ]
      },
      {
        h2: "The fork and upgrade case",
        blocks: [
          { p: "A program's program-derived addresses are functions of its own program id. Deploy the same source under a second id and every PDA moves, while the accounts the first deployment created stay owned by the first. A client pointed at the new deployment will derive an address where nothing exists, or find an account owned by the old program, and get this error about halfway through a flow that looked configured." },
          { p: "Upgrades do not change the program id, so an upgrade alone cannot cause this. The cases that do are a redeploy to a new keypair, a fork with a changed program id, and a test environment where the program is deployed fresh on every run. In the last one the program id changes every time and any address baked into a config file is stale by definition." }
        ]
      },
      {
        h2: "Reading the owner and the executable flag",
        blocks: [
          { ol: [
            "Fetch the account the error names with <code>getAccountInfo</code> and read its <code>owner</code> field and its <code>executable</code> flag.",
            "Compare the owner with the program id in the instruction. They must match for a token account, and the program account itself must be executable.",
            "For a mint, keep the owner program id in a variable and pass it to every derive and every instruction that follows.",
            "For a program, confirm the address is the deployment you meant — a fresh test deployment has a different id on every run."
          ] },
          { note: "An explorer shows the owner in one line. If it reads TokenzQd and your code says Tokenkeg, stop: no amount of retrying, resizing or fee increase will change the answer." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It does not mean the token is malicious, or that the wallet is compromised. A legitimate Token-2022 mint produces this error on every tool that has not been updated, and a tool that cannot handle it is limited rather than unsafe. Conversely, a program that accepts every account without checking its owner is a different kind of risk — one this error exists to prevent." },
          { warn: "A site that asks you to approve a token account under a program id you do not recognise is asking you to trust an unknown program with a real asset. Read the id, compare it with the two token programs, and walk away from anything else." }
        ]
      }
    ],
    fix: {
      name: "Fix IncorrectProgramId in four steps",
      intro: "Read the owner of the account, compare it with the program id in the instruction, then route every call through the owner.",
      steps: [
        ["Read the account's owner", "getAccountInfo on the address in the error returns the owner field. Tokenkeg is SPL Token, TokenzQd is Token-2022, and anything else is a program or a system account."],
        ["Compare with the program id the instruction names", "A mismatch is the whole error. For a token flow, the mint, the token accounts and the owner must all belong to the same token program."],
        ["Pass the owner program id through the flow", "Derive associated accounts and build instructions with the mint's real owner instead of a hardcoded constant. One variable removes the entire class of bug."],
        ["If it is a program mismatch, check the deployment", "A PDA derived under one program id cannot be operated on by another. Confirm the client and the program are talking about the same deployment before rebuilding anything."]
      ]
    },
    tools: [
      ["RugCheck panel", "Shows the mint's owner program, decimals and authorities together, which is exactly the question this error asks.", "/#scanPanel"],
      ["Glossary", "Token-2022, program id, associated token account and program-derived address, each defined in a paragraph.", "/glossary/"],
      ["Pre-trade 8-point gate", "The checks that catch a Token-2022 mint before a tool built for SPL Token fails halfway through a trade.", "/#scanPanel"],
      ["Live token scans", "One page per mint with its structure stated, so a Token-2022 surprise is visible before a transaction is built.", "/scan/"]
    ],
    faq: [
      ["What does IncorrectProgramId mean on Solana?", "An account passed to an instruction is not owned by the program that is supposed to operate on it, or the program account in that slot is not the executable program expected. The runtime refuses before any state change, and the account's owner field names the mismatch in one read."],
      ["Why does my Token-2022 token fail with IncorrectProgramId?", "Most code for Solana tokens was written against the SPL Token program and hardcodes its program id. A Token-2022 mint and its accounts live under a different program id, so those instructions reject them. Derive the accounts and build the instructions with the mint's real owner program."],
      ["Is IncorrectProgramId dangerous?", "No. It is a pre-execution check that prevents one program from operating on another's accounts — the opposite of dangerous. It appears on legitimate tokens whenever a tool is out of date, and a tool that does not check account owners is the bigger risk."],
      ["Can an upgrade cause IncorrectProgramId?", "Not on its own: an upgrade keeps the program id, so derived addresses stay valid. Redeploying the same code under a new program id, or running tests that deploy a fresh program every time, changes every derived address and leaves existing accounts owned by the old deployment."]
    ],
    related: ["invalid-account-data", "account-owned-by-wrong-program", "token-account-not-found"]
  },

  /* ======================= 20 · ConstraintSeeds 2006 ======================= */
  {
    slug: "anchor-constraint-seeds-2006",
    code: "2006",
    short: "AnchorError 2006 ConstraintSeeds",
    title: "AnchorError 2006 ConstraintSeeds: The PDA Does Not Match the Seeds",
    desc: "How to fix AnchorError 2006 ConstraintSeeds on Solana: which seed list diverged, why the bump matters, and the three checks that find the mismatch in a minute.",
    keywords: "anchorerror 2006, constraintseeds, anchor error constraint seeds, anchor pda mismatch, findprogramaddress bump, anchor seeds constraint violated, solana anchor 2006",
    eyebrow: "Error 20 · Anchor programs",
    h1: "AnchorError 2006 ConstraintSeeds — the account is not the PDA the program derives",
    lede: "Anchor's seeds constraint is a one-line claim: this account is the program-derived address you get from these seeds, in this order, with this bump. Code 2006 is that claim being false. The account exists, is the right type and is passed in the right place — it simply is not the address the declared seeds produce, which makes this one of the few errors where the correct value can be computed and compared before a single line is changed.",
    definition: "AnchorError 2006 ConstraintSeeds means a #[account(seeds = [...], bump)] constraint failed on Solana: the account key passed to the instruction does not equal the program-derived address computed from the declared seeds, in order, with the declared or canonical bump, under the program's own id.",
    quick: {
      head: "The account passed in is a valid account, just not the PDA those seeds produce",
      lines: [
        "<b>What you see:</b> <code>AnchorError caused by account: vault. Error Code: ConstraintSeeds. Error Number: 2006. Error Message: A seeds constraint was violated.</code>",
        "<b>Compute the address:</b> <code>PublicKey.findProgramAddressSync(seeds, programId)</code> with the same seed list, in the same order, gives the only key that passes the constraint.",
        "<b>Bump matters:</b> a bump passed in as an argument can be non-canonical. <code>bump</code> alone means the first valid bump, and that is what the constraint checks.",
        "<b>Program id matters:</b> the derivation uses the program that declares the constraint, so a localnet deploy and a mainnet deploy produce different PDAs from identical seeds."
      ]
    },
    sections: [
      {
        h2: "What the constraint checks",
        blocks: [
          { p: "Anchor's <code>#[account(seeds = [...], bump)]</code> is an assertion evaluated when the instruction starts. It takes the seeds written in the declaration, adds a bump byte, hashes them with the program id, and compares the result with the public key of the account passed. If they differ, the instruction returns error 2006 and names the account by its declaration name." },
          { p: "Nothing about the account's data or its owner is being questioned here. A different, real, correctly-initialised account fails this check exactly like a forged one — which is why the fix is almost always on the client side, in how the address was derived." },
          { ul: [
            "<b>The seeds</b> — their order, their encoding, and which account or constant each comes from.",
            "<b>The bump</b> — canonical by default; an instruction-provided value is checked against the derivation, not trusted.",
            "<b>The program id</b> — the deploy-time id of the program that declares the constraint, not a constant in the client.",
            "<b>The seeds' accounts</b> — when a seed is another account's key, a different account with the same name gives a different PDA."
          ] }
        ]
      },
      {
        h2: "The three mismatches, in order of frequency",
        blocks: [
          { ol: [
            "<b>Seed order or value.</b> <code>[b\"vault\", user.key().as_ref(), mint.key().as_ref()]</code> and <code>[b\"vault\", mint, user]</code> are two different addresses. A client that builds the list in a different order derives a valid PDA that the program never accepts.",
            "<b>Seed encoding.</b> A string seed is bytes, not a number; <code>id.to_le_bytes()</code>, <code>id.to_be_bytes()</code> and <code>id.to_string().as_bytes()</code> are three addresses. Anchor's <code>pubkey::Pubkey</code> seeds are 32 raw bytes, and a base58 string as bytes is 44 of them.",
            "<b>Bump.</b> Passing a bump back from a previous derivation that was not the canonical one produces an address the constraint rejects. Use <code>bump</code> in the constraint and read <code>account.bump</code> if it must be stored."
          ] },
          { table: {
            head: ["Symptom", "Likely cause", "Check"],
            rows: [
              ["Fails only for some users", "A seed taken from a different account per user", "Compare the seed account the client uses with the one the program reads"],
              ["Fails on mainnet, works on localnet", "Program id differs between deployments", "Derive with the deployed id, not a local constant"],
              ["Fails after a rename", "A seed literal was edited in one place", "Search the literal on both sides"],
              ["Fails with a stored bump", "The stored bump is not canonical", "Re-derive with findProgramAddress and compare"],
              ["Works in one instruction, fails in another", "The two declarations have different seeds", "Read both attribute lists side by side"]
            ]
          } }
        ]
      },
      {
        h2: "Computing the right address",
        blocks: [
          { p: "The address that satisfies the constraint is computable: <code>PublicKey.findProgramAddressSync([Buffer.from(\"vault\"), user.toBuffer(), mint.toBuffer()], program.programId)</code>. Run it with the seeds in the declared order and the deployed program id, and compare the result with the address the client is passing. If they differ, the client is the bug." },
          { ol: [
            "Read the declaration in the program source and write the seeds down in order, with each seed's type.",
            "Recreate the byte array exactly: <code>Buffer.from</code> for strings, <code>toBuffer()</code> for public keys, explicit byte order for numbers.",
            "Use the program id the program is actually deployed under — <code>anchor keys list</code> in an Anchor workspace prints it.",
            "Compare the derived address with the passed one, character by character, before looking anywhere else in the transaction."
          ] },
          { note: "A client that derives with a different program id produces a valid-looking PDA that no cluster will accept. This is the single most common cause of a test suite that passes locally and fails against a devnet deployment." }
        ]
      },
      {
        h2: "When the account is deliberately different",
        blocks: [
          { p: "Sometimes the program is right and the design was wrong: an instruction that must accept a treasury vault owned by a multisig, or an account created before a seed scheme changed. Anchor offers explicit escapes — <code>bump = provided_bump</code> with a manual check, <code>seeds::program = other_program</code>, or dropping the constraint and validating the account in the handler — and each one moves the check into code you now own." },
          { p: "Before using any of them, ask whether the constraint is the thing preventing an unauthorised account from being passed. A vault PDA is safe because only the program can sign for it; remove the seed check and the instruction will happily operate on an account an attacker chose." }
        ]
      },
      {
        h2: "What this error does not tell you",
        blocks: [
          { p: "It says nothing about the token, the pool or the trade. It is a builder's error, seen in development and in clients that hardcode addresses, and a program that returns it is working as designed — the fail-closed behaviour is the point. A user-facing dApp that shows it has a client bug, not a chain problem." },
          { warn: "A wallet prompt asking you to sign a transaction that returns 2006 is failing safely. Do not paste a private key into any 'PDA repair' tool: addresses cannot be repaired, and a program that needs your secret to try is taking the wallet." }
        ]
      }
    ],
    fix: {
      name: "Fix AnchorError 2006 in four steps",
      intro: "Derive the address the program expects, with the declared seeds and the deployed program id, and compare it with what the client passed.",
      steps: [
        ["Read the failing constraint", "The error names the account by its declaration, so open that #[account(...)] line and list the seeds in order with their types. This is the specification the client has to match."],
        ["Rebuild the seed bytes exactly", "Strings as Buffer.from, public keys as toBuffer, numbers with the byte order the program used. A seed that is 32 bytes on one side and 44 on the other derives a different address."],
        ["Derive with the deployed program id", "findProgramAddressSync with those seeds and the program id the program is actually deployed under. Compare the result with the account the client sends, in full."],
        ["Use the canonical bump or store it correctly", "Prefer the bump Anchor derives. If a bump must be stored, store the one findProgramAddress returned and pass it back unchanged rather than recomputing it in the client."]
      ]
    },
    tools: [
      ["Glossary", "Program-derived address, bump seed and program id, each defined with what a mismatch looks like on chain.", "/glossary/"],
      ["Pre-trade 8-point gate", "For the user-facing side: the checks to run when a dApp transaction fails before any token logic executes.", "/#scanPanel"],
      ["RugCheck panel", "Authorities and decimals, so a program-side failure is not blamed on the token it touches.", "/#scanPanel"],
      ["Live token scans", "Real mints as worked examples, useful when the account a program derives depends on a mint's key.", "/scan/"]
    ],
    faq: [
      ["What is AnchorError 2006 ConstraintSeeds?", "Anchor's seeds constraint failing: the account passed to an instruction is not the program-derived address that the declared seeds, in their declared order and bump, produce under the program's id. The account can be a perfectly real account and still fail, because the constraint compares keys rather than data."],
      ["How do I find the right PDA for an Anchor seed list?", "Call findProgramAddressSync with the seeds in the exact order and encoding the declaration uses, plus the deployed program id. The first value it returns is the canonical bump; the address is the only key that satisfies the constraint, so comparing it with the client's address settles the question."],
      ["Why does the same seed list give a different address in localnet and mainnet?", "Because the derivation includes the program id, and an Anchor workspace deploys under different ids per cluster unless the id is fixed in Anchor.toml. The same seeds plus a different program id produce a different PDA, which is why a local test that passes can fail against the deployed program."],
      ["Can a non-canonical bump ever pass ConstraintSeeds?", "Only if the constraint explicitly checks a provided bump instead of the canonical one, and the provided value still derives the account. Anchor's plain bump uses the first valid bump, so a client that stored a bump from an older derivation can produce an address the constraint rejects even though it worked before."]
    ],
    related: ["incorrect-program-id", "invalid-account-data", "account-owned-by-wrong-program"]
  }
];

module.exports = { ERRORS2 };
