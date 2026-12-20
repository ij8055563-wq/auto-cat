#!/usr/bin/env node
/* =====================================================================
   Batch 16b (2026-12-20): the remaining ten Solana answers — Anchor
   account discriminators, ATA creation, address lookup tables, versioned
   transactions, compressed NFTs, freeze authority warnings, lagging RPC
   nodes, the Memo program, stake pool withdrawals and Jupiter limit
   orders. Together with batch16_solana.js this is the twenty Solana
   pages of the fifty.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 11 */
  {
    slug: "solana-anchor-account-discriminator-mismatch",
    group: "solana",
    date: "2026-12-20",
    tag: "Anchor · accounts",
    question: "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
    shortQ: "The account’s first eight bytes do not name the account type the program expected",
    title: "Anchor AccountDiscriminatorMismatch (3002) Fix | AutoCat",
    desc: "Anchor stores an account type as the first eight bytes of sha256(\"account:Name\"). Error 3002 means those bytes belong to another type, or the account is empty.",
    keywords: "anchor account discriminator mismatch, anchor 3002, accountdiscriminatormismatch, anchor error 3002, solana anchor account type, sha256 account discriminator, anchor account not initialized, anchor fetch account error",
    lede: "Anchor keeps account types apart with an eight-byte discriminator at the start of every account it owns. It is the first eight bytes of the SHA-256 hash of the string “account:” followed by the struct name. When a program deserializes an account it checks those bytes first; error 3002, AccountDiscriminatorMismatch, means the bytes it read belong to a different account type — or the account is empty or owned by another program.",
    short: [
      { b: "Eight bytes name the type.", t: "For a struct <code>Vault</code>, the discriminator is <code>sha256(\"account:Vault\")[0..8]</code>; every Anchor account starts with it." },
      { b: "3002 is a type mismatch.", t: "<code>AccountDiscriminatorMismatch</code> means the account passed to an instruction (or fetched) carries a different discriminator than the type the code expects." },
      { b: "Empty or wrong-owner accounts fail too.", t: "An uninitialized account, a system-owned account at the same address, or a Token account fed into a program account slot will not carry the expected eight bytes." }
    ],
    blocks: [
      {
        h: "How Anchor computes the discriminator",
        p: [
          "Anchor's account serialization writes the discriminator first, then the borsh-encoded fields. The discriminator is deterministic and public: anyone can compute it for a given struct name. The program uses it in <code>try_from_slice_unchecked</code> and the generated client uses it when fetching an account with <code>program.account.vault.fetch(address)</code>. If the eight bytes at offset 0 do not match, the generated client throws <code>AnchorError 3002 AccountDiscriminatorMismatch</code> before reading the rest of the data."
        ],
        code: {
          lines: [
            "import crypto from \"crypto\";",
            "",
            "function discriminator(name) {",
            "  return crypto.createHash(\"sha256\").update(\"account:\" + name).digest().subarray(0, 8);",
            "}",
            "",
            "discriminator(\"Vault\").toString(\"hex\");",
            "// e.g. 1f2c...  first 8 bytes of the account data must equal this",
            "",
            "// read an account's first 8 bytes with the raw RPC",
            "const acc = await connection.getAccountInfo(pubkey);",
            "acc.data.subarray(0, 8).toString(\"hex\");  // compare",
            "acc.owner.toBase58();                      // must be the Anchor program id"
          ]
        }
      },
      {
        h: "The four ways a program sees 3002",
        ul: [
          "<b>Wrong account passed.</b> The client passed the authority, a config account or a different PDA where the instruction expected the vault. The fix is the account list, not the data.",
          "<b>Account not initialized.</b> The address is correct but no <code>initialize</code> instruction has run, so the account is system-owned and its data is empty. An empty account's first eight bytes are zeros, which match no discriminator.",
          "<b>Wrong program owns it.</b> An Anchor program only deserializes accounts its own program id owns. A token account or an account created by another program can sit at the address but does not carry the type's bytes.",
          "<b>Struct renamed or layout changed.</b> An upgrade that renamed the struct changes its discriminator. Old accounts still carry the previous type's bytes and a new client's fetch fails with 3002."
        ],
        warn: "Never work around 3002 by writing the discriminator into an account you do not own. Account data can only be written by the program that owns the account, and an instruction that skips the check is usually a security bug."
      },
      {
        h: "PDA addresses: wrong seeds look like the wrong type",
        p: [
          "A program-derived address is the hash of seeds plus the program id and a bump. If the client derives the vault PDA with a different seed string, a different authority or a different order, it gets a valid address that has never been initialized. Calling <code>program.account.vault.fetch</code> on that address returns 3002 or “Account does not exist” depending on the client version, while the real vault sits at another address. Log the derived address and compare it with the one the program logs in its instruction.",
          "In TypeScript the seeds are byte-exact: <code>Buffer.from(\"vault\")</code> and <code>Buffer.from(\"Vault\")</code> are different seeds, and a number seed must be encoded little-endian as an 8-byte buffer with <code>new BN(n).toArrayLike(Buffer, \"le\", 8)</code>."
        ]
      },
      {
        h: "Checking an account without the Anchor client",
        p: [
          "Reading with <code>getAccountInfo</code> and comparing the first eight bytes is enough to tell a wrong-type account from an uninitialized one. If the owner is the System Program, the account has not been initialized; if the owner is the program and the bytes match another struct's discriminator, the wrong account was passed; if the owner is a different program, it is not an Anchor account at all.",
          "The Anchor IDL names the account types and their fields. A mismatch after a program upgrade is diagnosed by comparing the IDL hash used by the client with the on-chain program's declared types; rebuilding the client from the current IDL usually resolves it."
        ]
      }
    ],
    faq: [
      { q: "What is error 3002 in Anchor?", a: "AccountDiscriminatorMismatch: the first eight bytes of the account's data do not equal the discriminator of the account type the program or client expected. It is usually a wrong account address, an uninitialized account or an account owned by another program." },
      { q: "How is the Anchor account discriminator calculated?", a: "Take sha256 of the UTF-8 string “account:” followed by the exact struct name, then keep the first eight bytes. The same algorithm is used for instruction discriminators with the prefix “global:” and for events with “event:”." },
      { q: "Why does my Anchor fetch work in tests but fail on mainnet?", a: "The tests usually run against a fresh validator with the account initialized by the test's own setup. On mainnet the PDA may not have been initialized yet, or the account address was derived from different seeds. Check the owner and the first eight bytes on mainnet." },
      { q: "Can an account have the right discriminator and still fail to deserialize?", a: "Yes. After the discriminator Anchor reads the borsh fields; a layout change, truncated data or an uninitialized optional field can produce an “AccountDidNotDeserialize” (3003) error instead, which means the type was right and the contents were not." },
      { q: "Does an Anchor account close delete the discriminator?", a: "Closing an account returns its lamports and sets the account to absent. A later query sees no account rather than a zeroed one; the address can be reinitialized with a fresh discriminator." }
    ],
    links: [
      { h: "/errors/anchor-account-discriminator-mismatch-3002.html", t: "Anchor 3002 AccountDiscriminatorMismatch", d: "The error page with the discriminator formula, the account types that cause it and the PDA checks." },
      { h: "/errors/anchor-account-did-not-deserialize-3003.html", t: "Anchor 3003 AccountDidNotDeserialize", d: "The next error after a valid discriminator: the bytes matched the type but the fields did not parse." },
      { h: "/errors/account-not-initialized.html", t: "AccountNotInitialized (3012)", d: "What the client reports when the account exists in name but was never initialized." },
      { h: "/glossary/program-derived-address.html", t: "Program-derived address, defined", d: "How seeds and bumps produce a PDA, and why a tiny seed difference gives a different address." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "solana-ata-already-exists-init-if-needed",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · token accounts",
    question: "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
    shortQ: "An associated token account has one fixed address, so a second create collides with the first",
    title: "Solana “Account Already In Use” and init_if_needed | AutoCat",
    desc: "An ATA address is derived from the wallet and mint, so creating it twice fails with account already in use. Use the idempotent instruction or init_if_needed.",
    keywords: "solana account already in use, associated token account already exists, init_if_needed anchor, createassociatedtokenaccount idempotent, ata already exists error, solana token account create failed, account in use 0x0",
    lede: "An associated token account (ATA) is not a random address: it is derived from the wallet, the token mint and the token program. That determinism is what makes it convenient — anyone can find where your USDC lives — and it is also why creating the same one twice fails. The address already has an account, so the create instruction's “must not exist” check returns “account already in use”.",
    short: [
      { b: "One mint, one wallet, one address.", t: "The ATA is a PDA of the wallet, the Token Program (or Token-2022) and the mint, so every correct client derives the same address." },
      { b: "Create is not idempotent.", t: "<code>createAssociatedTokenAccount</code> fails if the account exists; the idempotent variant succeeds and does nothing when it already exists." },
      { b: "init_if_needed is the Anchor version.", t: "Anchor's <code>#[account(init_if_needed, payer = ...)]</code> skips initialization when the account is already initialized, but it has a reinitialization hazard to handle." }
    ],
    blocks: [
      {
        h: "The instruction that already does this",
        p: [
          "The SPL Token program has an idempotent create instruction: <code>createAssociatedTokenAccountIdempotent</code> and the instruction builder <code>createAssociatedTokenAccountIdempotentInstruction</code>. It checks whether the account exists and, if it does, returns success without touching it. In Anchor the same behaviour is spelled <code>#[account(init_if_needed, payer = payer, associated_token::mint = mint, associated_token::authority = owner)]</code>. Both are safe to call on every transaction, which is why a swap router can include the create for the wSOL account without asking whether it is already there."
        ],
        code: {
          lines: [
            "import { getAssociatedTokenAddressSync, createAssociatedTokenAccountIdempotentInstruction, TOKEN_PROGRAM_ID } from \"@solana/spl-token\";",
            "",
            "const ata = getAssociatedTokenAddressSync(mint, owner);",
            "const info = await connection.getAccountInfo(ata);",
            "// info === null  -> create it",
            "// info !== null  -> reuse it (do not send createAssociatedTokenAccount)",
            "",
            "// or let the instruction itself be safe to repeat:",
            "const ix = createAssociatedTokenAccountIdempotentInstruction(payer, ata, owner, mint, [], TOKEN_PROGRAM_ID);"
          ]
        }
      },
      {
        h: "Why the error happens",
        table: {
          head: ["Error", "Where it comes from", "What to do"],
          rows: [
            ["Account already in use (0x0)", "System Program create_account, or token create when the address exists", "Use the existing account or the idempotent instruction"],
            ["Associated address does not match", "Address derived with the wrong program (Token vs Token-2022)", "Use the mint's owner program in the derivation"],
            ["Insufficient funds for rent", "Payer cannot cover 754,475 lamports", "Fund the payer or use the existing account"],
            ["Anchor 3014 AccountAlreadyInitialized", "init constraint on an account that is already initialized", "Use init_if_needed only where re-entry is intended"]
          ]
        },
        note: "The same address can exist under Token Program or Token-2022 only if the mint belongs to that program; a mint has one owner for its whole life."
      },
      {
        h: "What init_if_needed does and does not protect",
        p: [
          "Anchor's <code>init_if_needed</code> runs the associated token account check: if the account exists and is initialized, the instruction continues without reallocating or charging rent again; if it does not, Anchor creates it with the payer as funder. It is convenient for a swap, where the user may or may not already hold a token account. The hazard is reinitialization: an instruction that resets fields or authorities on every call can be replayed if the account already exists, so initializing logic must be gated on whether the account was newly created.",
          "For plain associated token accounts created by the Token Program's idempotent instruction, the account holds only a token balance and an owner, so there is no program state to reset. The reinitialization concern applies to custom Anchor accounts that store configuration, not to a token account created by the standard program."
        ],
        warn: "Do not use a plain <code>init</code> in a retryable client without handling the 0x0 error. A user who already has a token account will fail the whole transaction, including the swap that follows it."
      },
      {
        h: "Creating a token account for a new holder",
        p: [
          "If the account genuinely does not exist, someone has to pay the rent. The standard pattern is for the sender or the dApp's fee payer to create the recipient's ATA in the same transaction as the transfer, then transfer the tokens into it. An exchange doing this pays 754,475 lamports for a standard token account; the rent belongs to the account and returns to the owner if the account is ever closed.",
          "For Token-2022 mints the derived address uses the Token-2022 program id, not the classic SPL Token id. Deriving with the wrong program gives an address that looks valid but will never be created by the Token-2022 instruction, which surfaces as a mismatch or an uninitialized account error rather than “already in use”."
        ]
      }
    ],
    faq: [
      { q: "Why does createAssociatedTokenAccount fail if the account already exists?", a: "The instruction is designed to create one account at a derived address and to fail if something is already there, so a caller cannot silently overwrite an account. Use the idempotent variant when the account may already exist." },
      { q: "Is init_if_needed safe for an associated token account?", a: "For a standard token account yes: it only holds a balance and an owner, and the idempotent result is identical to reusing it. For a custom Anchor account that stores authorities or configuration, gate any initialization logic so a repeated call cannot reset state." },
      { q: "How do I know if I need Token Program or Token-2022 for the ATA?", a: "Read the mint account: its owner program is the one that owns the mint (Tokenkeg... for classic SPL, TokenzQd... for Token-2022). Derive the ATA with that same program id." },
      { q: "What is the difference between an ATA and a regular token account?", a: "A regular token account can live at any address and is derived randomly by the creator. An ATA has a fixed address derived from the wallet, mint and token program, which makes it discoverable by anyone without asking the wallet for a list." },
      { q: "Who owns the rent in an associated token account?", a: "The account's owner — the wallet whose address was used in the derivation — can close the account when its balance is zero and receive the rent deposit. A dApp that paid the rent cannot reclaim it." }
    ],
    links: [
      { h: "/glossary/associated-token-account.html", t: "Associated token account, defined", d: "The derivation, the 165-byte layout and why every client finds the same address." },
      { h: "/qa/solana-associated-token-account-derivation.html", t: "How the ATA address is derived", d: "The seeds, the program id and the difference between the two token programs." },
      { h: "/errors/account-already-in-use.html", t: "Account already in use (0x0)", d: "The System Program error behind a duplicate create, and when it appears for other account types." },
      { h: "/qa/solana-spl-token-burn-close-account-rent.html", t: "Close a token account and reclaim rent", d: "What the account holds and how to get its rent back after the balance is zero." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "solana-alt-lookup-table-not-found",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · lookup tables",
    question: "What does “AddressTableLookupNotFound” or “lookup table not found” mean on Solana?",
    shortQ: "A versioned transaction names a lookup table account that the runtime cannot load for that slot",
    title: "Address Lookup Table Not Found on Solana: Fixes | AutoCat",
    desc: "A v0 transaction can only load lookup tables that exist, are active, and are not deactivated. A missing, unactivated or wrong-cluster table fails resolution before execution.",
    keywords: "address lookup table not found, solana alt not found, addresslookuplookupnotfound, solana v0 transaction lookup table, lookup table deactivated, solana address table lookup, getaddresslookuptable, alt creation activation slot",
    lede: "A version 0 Solana transaction can keep its account list short by pointing at an address lookup table: on-chain accounts that store dozens of public keys each. The runtime resolves those references from the table when the transaction executes. If the table address in the message does not exist at that moment, has been deactivated, or lives on another cluster, resolution fails before any instruction runs.",
    short: [
      { b: "The table must exist on-chain.", t: "The lookup table address in the message is a normal Solana account. If it was never created or was closed, the runtime has nothing to resolve." },
      { b: "Activation is not instant.", t: "A newly created table is inactive until the slot after its creation; addresses added later also wait one slot before they are usable." },
      { b: "Deactivated tables stop resolving.", t: "After a table is deactivated, it cannot be used by new transactions; wait for its cooldown or rebuild with a fresh table." }
    ],
    blocks: [
      {
        h: "How the runtime resolves a lookup table",
        p: [
          "A v0 message has two lists of lookup references, one for writable and one for readonly addresses. Each reference is a 32-byte table address plus a list of indices. At execution the runtime loads each table account, checks its owner is the Address Lookup Table program, checks its state, and reads the public keys at the indices. Those keys are appended to the transaction's account list after the static keys. If any table is missing, deactivated or the index is out of range, the transaction fails with an error such as “AddressTableLookupNotFound” or “address table lookup not found”.",
          "This is a different error from “Account loaded twice” (the same key appearing as both a static key and a lookup key) and from a stale blockhash. Knowing which one the RPC returned tells you whether the table address, the table state or the message itself needs fixing."
        ],
        code: {
          lines: [
            "// fetch a lookup table account and inspect its state",
            "const res = await connection.getAddressLookupTable(new PublicKey(tableAddress));",
            "const table = res.value;",
            "if (!table) {",
            "  console.log(\"no table account at this address\");",
            "} else {",
            "  console.log(\"addresses:\", table.state.addresses.length);",
            "  console.log(\"deactivationSlot:\", table.state.deactivationSlot.toString());",
            "  console.log(\"lastExtendedSlot:\", table.state.lastExtendedSlot.toString());",
            "}",
            "",
            "// build a v0 transaction that references it",
            "const messageV0 = new TransactionMessage({",
            "  payerKey: payer.publicKey,",
            "  recentBlockhash,",
            "  instructions",
            "}).compileToV0Message([table]);"
          ]
        }
      },
      {
        h: "Why a table you just created is not found",
        table: {
          head: ["State", "What the message does", "Fix"],
          rows: [
            ["Table created, not yet active", "The first slot after creation has not passed", "Send the transaction in a later slot; simulate after a wait"],
            ["Address added, slot not passed", "The extended address is not usable yet", "Wait one slot or use an address already in the table"],
            ["Table deactivated", "The table's deactivationSlot is set", "Do not use it for new transactions; wait for close and create a new table"],
            ["Wrong cluster", "Devnet table address sent to mainnet", "Use the cluster's own table address"],
            ["Index out of range", "Lookup index beyond addresses.length", "Rebuild the message from the current table state"]
          ]
        },
        note: "A lookup table is per cluster and per creator. A table fetched from a mainnet RPC cannot be used in a devnet transaction, even at the same address bytes."
      },
      {
        h: "Building and using a table safely",
        ol: [
          "Create the table with the Address Lookup Table program's create instruction, sign with the authority, and record the returned table address.",
          "Extend it with up to 20 or so addresses per instruction (for example the pool, vaults and common token accounts your transactions touch), then wait a slot after the extension.",
          "Build the v0 message with the table, simulate on the same cluster and check the resolved account list has the length you expect.",
          "On a missing-table error, compare the table address in the message with the address the RPC returns from <code>getAddressLookupTable</code>; do not retry blindly with the same message."
        ]
      },
      {
        h: "When to use a legacy transaction instead",
        p: [
          "Lookup tables save bytes on transactions with many accounts, such as complex swaps or multi-instruction routing. For a simple transfer or a two-instruction transaction, a legacy message already fits inside the 1,232-byte packet limit, and dropping the table removes a dependency on on-chain state that can change between build and execution. A wallet or dApp that cannot sign v0 messages has the same conclusion: use a legacy transaction or a smaller instruction set.",
          "A table that is being deactivated by its authority can also be used by existing transactions only within its cooldown rules. If the table is shared by others, its authority's actions can break your transactions; for production flows, prefer your own table or legacy messages."
        ],
        warn: "Never guess a lookup table address from a blog post or a screenshot. Always build the table reference from the transaction's own table account, and confirm on the cluster you are sending to."
      }
    ],
    faq: [
      { q: "What error does a missing lookup table produce?", a: "The runtime reports an address table lookup failure, commonly “AddressTableLookupNotFound” or “address table lookup not found”, before any instruction runs. The simulation's error field names the lookup that failed; the transaction costs nothing because it never executed." },
      { q: "Why is my newly created lookup table not active?", a: "An address lookup table becomes usable in the slot after its creation, and addresses added by an extend instruction are usable from the slot after that extend. Wait one slot and simulate again." },
      { q: "Can a deactivated lookup table still be used?", a: "No new transaction can use a deactivated table. Deactivation is reversible only within the same epoch before the cooldown completes; after that the table can be closed and the rent reclaimed." },
      { q: "Do lookup tables reduce fees?", a: "They reduce transaction size, which can let a transaction with more accounts fit in the packet limit. They do not reduce the base fee or the compute the instructions need; the priority fee still follows the compute limit and price." },
      { q: "Why does my v0 transaction fail with a legacy wallet?", a: "A legacy wallet only deserializes the legacy message format. A v0 message has a version byte and lookup references the legacy parser does not understand, so the wallet rejects the transaction before signing. Use a wallet that supports versioned transactions or fall back to legacy messages." }
    ],
    links: [
      { h: "/errors/address-lookup-table-not-found.html", t: "Address Lookup Table Not Found", d: "The error page with table state, activation slots and the v0 message fields." },
      { h: "/glossary/address-lookup-table.html", t: "Address lookup table, defined", d: "What a table stores, how a transaction references it and why it saves bytes." },
      { h: "/qa/solana-versioned-transaction-v0-address-lookup-table.html", t: "Versioned transactions and lookup tables", d: "The v0 message format and how the static and lookup account lists combine." },
      { h: "/qa/solana-account-loaded-twice-duplicate-account-keys.html", t: "AccountLoadedTwice", d: "The other error a lookup table can cause when a key appears in both static and lookup lists." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "solana-versioned-transaction-legacy-wallet",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · wallets",
    question: "Why does my wallet reject a versioned (v0) transaction?",
    shortQ: "A legacy-only wallet cannot parse the v0 message format, so it cannot sign it",
    title: "Versioned Transaction Rejected by a Legacy Wallet | AutoCat",
    desc: "Version 0 transactions have a version byte and lookup table references older wallets do not parse. Here is how to detect the mismatch and what to send instead.",
    keywords: "solana versioned transaction legacy wallet, wallet cannot sign v0, unsupported transaction version, versioned transaction error, wallet rejected transaction, solana v0 message, phantom solflare v0, serialize versioned transaction",
    lede: "Solana has two transaction message formats: the original legacy format and version 0, which adds a version byte and address lookup table references. A wallet or signer that only understands the legacy parser will refuse a v0 transaction with an error about the version or a deserialization failure. The chain itself accepts both; the mismatch is between the dApp's message and the wallet's parser.",
    short: [
      { b: "v0 has a version byte.", t: "A versioned message starts with a byte whose high bit marks the version; a legacy parser reads that byte as part of the account count and fails or misreads the message." },
      { b: "Lookup tables need v0.", t: "A transaction that uses a lookup table must be v0. If the wallet cannot sign v0, the transaction has to be rebuilt without the table." },
      { b: "The error is local, not on-chain.", t: "The rejection happens in the wallet before a signature exists; the cluster never sees the transaction and nothing is charged." }
    ],
    blocks: [
      {
        h: "What a wallet checks before signing",
        p: [
          "A Solana wallet receives a serialized transaction and deserializes it to show the user what they are approving. The standard web3.js and wallet-adapter APIs have two paths: <code>signTransaction</code> for legacy transactions and <code>signTransaction</code> on a <code>VersionedTransaction</code> for v0. Wallets that have not implemented the versioned path either throw an error such as “unsupported transaction version” / “Transaction version is not supported” or fail to parse the bytes. Others support v0 but not a particular lookup table configuration.",
          "The dApp notices the rejection as a wallet error, often wrapped as <code>WalletSignTransactionError</code> or a generic signing failure. It can look like the user rejected the request, but the user never saw an approval screen."
        ],
        code: {
          lines: [
            "// a v0 transaction, signed through a wallet that supports versioned messages",
            "const messageV0 = new TransactionMessage({",
            "  payerKey: wallet.publicKey,",
            "  recentBlockhash,",
            "  instructions",
            "}).compileToV0Message([lookupTable]);",
            "const vtx = new VersionedTransaction(messageV0);",
            "const signed = await wallet.signTransaction(vtx);",
            "await connection.sendTransaction(signed);",
            "",
            "// fallback: if the wallet cannot sign v0, compile a legacy message",
            "const legacy = new Transaction({ feePayer: wallet.publicKey, recentBlockhash }).add(...instructions);"
          ]
        }
      },
      {
        h: "Telling the rejection apart from other failures",
        table: {
          head: ["Message", "Where it comes from", "Meaning"],
          rows: [
            ["Unsupported transaction version", "Wallet or web3.js parser", "The signer only handles legacy messages"],
            ["Transaction version not supported", "Wallet adapter", "Same; rebuild legacy or use a v0-capable wallet"],
            ["Failed to deserialize transaction", "Wallet parser", "The bytes contain a version or lookup table it cannot read"],
            ["User rejected the request", "User or approval timeout", "The user saw the prompt and declined or it expired"],
            ["UnsupportedTransactionVersion (32015)", "RPC or runtime", "The cluster rejected a version it does not support; check the cluster and the message bytes"]
          ]
        },
        note: "A wallet that shows the approval screen and then errors is a different case from one that errors before showing anything. Log where the error is thrown to see which happened."
      },
      {
        h: "Making the transaction compatible",
        ul: [
          "<b>Rebuild as legacy if it fits.</b> If the transaction without lookup tables is under 1,232 bytes, a legacy message with the same instructions can be signed by any wallet.",
          "<b>Reduce instructions or accounts.</b> Combine setup instructions, drop unused accounts or split the flow into two transactions.",
          "<b>Use a wallet that signs v0.</b> Modern versions of Phantom, Solflare, Backpack and hardware wallets with updated Solana apps support versioned transactions. Ask the user to update or switch.",
          "<b>Check the cluster.</b> Some RPC providers return error -32015 for a version the node does not accept; ensure the endpoint is up to date."
        ],
        warn: "Do not re-serialize a signed v0 transaction into a legacy buffer to force it through. Changing the message after signing invalidates the signature and the transaction will fail signature verification."
      },
      {
        h: "Versioned transactions with hardware wallets",
        p: [
          "A hardware wallet signs the message bytes the host sends it. Older Solana apps on Ledger or Trezor could only parse the legacy message layout; sending a v0 message produced a device error or a garbled approval display. Updated Solana apps support versioned transactions and show the resolved accounts, though a lookup table's contents may still be summarized. If a device refuses a v0 transaction, update its Solana app and the host wallet first, and fall back to legacy only when the transaction truly fits without a lookup table.",
          "Compressed NFT operations and many DeFi routes are built on v0 messages with lookup tables, so a legacy-only signer will block those workflows entirely. In that case the fallback is not a different message format but a different signer."
        ]
      }
    ],
    faq: [
      { q: "What is a versioned transaction on Solana?", a: "A transaction whose message uses the newer format — version 0 — with a version byte and optional address lookup table references. Legacy transactions have no version byte and cannot reference lookup tables." },
      { q: "Why does my transaction fail with “unsupported transaction version”?", a: "The wallet or parser that received it only understands legacy messages. Rebuild the transaction as legacy if it fits the size limit, or use a wallet version that supports v0." },
      { q: "What is error 32015 UnsupportedTransactionVersion?", a: "An RPC or runtime error that the transaction's version is not supported by the node. On a v0 transaction this points at the endpoint or cluster configuration rather than the wallet; check that the RPC accepts versioned transactions." },
      { q: "Can a legacy transaction use an address lookup table?", a: "No. Lookup table references only exist in the v0 message format. A transaction that needs to shrink below the size limit through a table must be v0 and needs a signer that can sign v0." },
      { q: "Do all Phantom and Solflare versions support v0?", a: "Current versions do. Older extension builds and some hardware integrations did not. If one user reports the error while others succeed, compare wallet and extension versions first." }
    ],
    links: [
      { h: "/errors/unsupported-transaction-version-32015.html", t: "UnsupportedTransactionVersion (32015)", d: "The RPC-side error for a version the node will not accept, and how it differs from a wallet parser rejection." },
      { h: "/qa/solana-versioned-transaction-v0-address-lookup-table.html", t: "Versioned transactions and lookup tables", d: "What changes in the v0 message and why it exists." },
      { h: "/qa/solana-alt-lookup-table-not-found.html", t: "Lookup table not found", d: "The error that appears after a v0 transaction reaches the chain with a missing table." },
      { h: "/errors/wallet-sign-transaction-error.html", t: "WalletSignTransactionError", d: "How the wallet adapter reports a signing refusal or parser failure." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "solana-nft-compressed-cnft-not-showing",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · NFTs",
    question: "Why isn't my compressed NFT (cNFT) showing in my wallet or on Solscan?",
    shortQ: "A compressed NFT lives in a Merkle tree, not in an SPL token account, so only DAS-aware tools can list it",
    title: "Compressed NFT Not Showing: Merkle Tree and DAS Indexing | AutoCat",
    desc: "cNFTs are stored as leaves in a Bubblegum tree and read through the DAS API. Wallets that only list SPL token accounts cannot see them without an indexer.",
    keywords: "compressed nft not showing, cnft phantom not showing, solana compressed nft missing, bubblegum merkle tree, das api getassetsbyowner, cnft solscan, compressed nft wallet support, solana nft metadata",
    lede: "A compressed NFT is not an SPL token with a token account. It is a leaf in an on-chain Merkle tree managed by the Bubblegum program, with the full metadata stored off-chain and indexed by a DAS-enabled RPC. A wallet that builds its NFT list by calling getTokenAccountsByOwner will never see it; a DAS-aware wallet or explorer queries an indexer instead.",
    short: [
      { b: "Compressed is not an SPL token.", t: "There is no per-NFT mint account or token account. One Merkle tree account holds thousands of compressed NFTs as leaves." },
      { b: "Reading requires the DAS API.", t: "<code>getAssetsByOwner</code> and <code>getAsset</code> return metadata, ownership and proof, served by a DAS-enabled RPC provider." },
      { b: "Wallet support varies.", t: "Wallets and explorers that do not query DAS will show the collection or nothing; trying a DAS-aware viewer is the fastest check." }
    ],
    blocks: [
      {
        h: "How a cNFT is stored",
        p: [
          "Bubblegum stores each compressed NFT as a leaf hash in a tree account. The leaf hash commits to the owner, the metadata hash and other fields; updating the NFT means replacing the leaf and updating the tree's root through a Merkle proof. The collection, name, image and attributes live in the metadata JSON, often on Arweave or IPFS, and a DAS indexer maps the tree and leaf to that metadata.",
          "Because the NFT does not exist as an SPL mint, an address that looks like a wallet's NFT list is built from the indexer's records. On Solana the DAS API is served at the RPC provider that runs an indexer — not by the standard JSON-RPC node. Calling a plain RPC with <code>getAssetsByOwner</code> returns method not found."
        ],
        code: {
          lines: [
            "// a DAS-enabled RPC answers this; a plain node does not implement it",
            "const res = await fetch(DAS_RPC, {",
            "  method: \"POST\",",
            "  headers: { \"Content-Type\": \"application/json\" },",
            "  body: JSON.stringify({",
            "    jsonrpc: \"2.0\", id: \"1\", method: \"getAssetsByOwner\",",
            "    params: { ownerAddress: walletAddress, page: 1, limit: 100 }",
            "  })",
            "}).then(r => r.json());",
            "",
            "res.result.items.forEach(a => console.log(a.id, a.content?.metadata?.name));"
          ]
        }
      },
      {
        h: "Why a wallet does not show it",
        table: {
          head: ["Tool", "How it reads NFTs", "Why a cNFT can be missing"],
          rows: [
            ["Plain RPC getTokenAccountsByOwner", "SPL token accounts only", "cNFT has no token account"],
            ["Wallet without DAS integration", "Token list or curated index", "Tree leaves are not in its source"],
            ["Solscan standard tab", "May need the compressed tab or DAS index", "Indexing lag or different tab"],
            ["Explorer with DAS", "getAssetsByOwner", "Should list it; check the right owner"],
            ["Marketplace without cNFT support", "Token accounts", "Cannot see or trade compressed assets"]
          ]
        },
        note: "If the NFT was received in a transfer, the owner recorded on the leaf is the new owner only after the transfer transaction is confirmed and indexed. There can be a delay while the indexer catches up."
      },
      {
        h: "Verifying ownership on-chain",
        p: [
          "A DAS indexer is a convenience; the tree account is the source of truth. The tree's authority and creator can be read with <code>getAccountInfo</code> on the tree address and parsing the Bubblegum tree account. The DAS asset record includes the tree address, leaf index and the proof; a transfer or burn consumes the current proof and produces a new leaf. If a wallet shows nothing but the DAS API returns the asset with you as owner, the wallet's discovery is the problem, not the NFT.",
          "An NFT's metadata can also be changed or frozen by a metadata update authority. If a DAS response shows the asset with a different name than expected, that is a metadata update, not a missing NFT."
        ]
      },
      {
        h: "What to do if you were sent a compressed NFT you did not expect",
        p: [
          "Compressed NFTs are cheap to create and can be sent to any wallet, so unsolicited cNFTs are common. Receiving one is harmless by itself: an NFT does not grant spending authority over your tokens or SOL. Never visit a link in an NFT's metadata or description or connect a wallet to a site promising to 'unlock' or 'claim' an airdrop attached to it. If you want to get rid of it, use a DAS-aware tool to burn the asset; a burn is a normal transaction you sign, not a website approval."
        ],
        warn: "A wallet that refuses to display a cNFT is not holding your assets hostage. The asset is on-chain in the tree; a DAS viewer will show the same owner and content."
      }
    ],
    faq: [
      { q: "How do I see my compressed NFTs on Solana?", a: "Use a wallet or explorer that queries the DAS API — for example a DAS-enabled RPC with <code>getAssetsByOwner</code>, or a viewer that supports compressed NFTs. A plain RPC's token account call will not return them." },
      { q: "Why doesn't Phantom show my compressed NFT?", a: "Phantom's support for compressed NFTs depends on its indexer and version. If the DAS API returns the asset owned by your address but Phantom shows nothing, update the wallet or check its compressed-NFT settings, or use a DAS viewer to confirm the asset." },
      { q: "Do compressed NFTs have a mint address?", a: "No. A cNFT is identified by its tree address and leaf index rather than an SPL mint. The DAS asset id is derived from those, which is why tools keyed on mint addresses cannot find it." },
      { q: "Can a compressed NFT be transferred to any wallet?", a: "Yes. A transfer updates the leaf owner and is signed by the current owner's wallet. The receiving wallet needs DAS support to display it, but ownership on-chain does not depend on the wallet's display." },
      { q: "Is a compressed NFT safe to receive?", a: "Receiving any NFT or token does not give the sender access to your funds. The risk is in following links or signing approvals the NFT advertises. Ignore unsolicited claims and never enter a seed phrase on a site linked from an NFT." }
    ],
    links: [
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority", d: "Who can change an NFT's name, image and attributes, and what that means for a compressed asset." },
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrop, defined", d: "How unsolicited tokens and NFTs are used as bait, and why receiving one is not a risk by itself." },
      { h: "/scan/", t: "Read a Solana account's token holdings", d: "Check what a wallet holds through a free browser scan without connecting a wallet." },
      { h: "/glossary/token-decimals.html", t: "How SPL token accounts work", d: "The token-account model that compressed NFTs deliberately avoid." }
    ]
  },

  /* ------------------------------------------------------------------ 16 */
  {
    slug: "solana-token-freeze-authority-warning",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · token safety",
    question: "What does the “freeze authority is active” warning mean when buying a Solana token?",
    shortQ: "The issuer can freeze your token account and stop you selling, so the token is a honeypot risk",
    title: "Solana Freeze Authority Warning: What It Means | AutoCat",
    desc: "A token with a live freeze authority lets its issuer freeze any holder's token account, blocking transfers and sales. Read the mint account before buying.",
    keywords: "solana freeze authority warning, token freeze authority active, solana token freeze warning, honeypot freeze authority, revoke freeze authority solana, mint account freeze authority, phantom freeze authority, solana token can't sell",
    lede: "An SPL token mint has two authorities: a mint authority that can create new supply and a freeze authority that can freeze any token account for that mint. When the freeze authority is still set, the person holding it can lock your account at any time, and a frozen account cannot send or sell its tokens. Wallets and scanners warn about it because it is the most common mechanism behind a Solana honeypot.",
    short: [
      { b: "Freeze authority can lock your account.", t: "The freeze authority can call <code>FreezeAccount</code> on any token account for the mint; a frozen account cannot transfer tokens out until unfrozen." },
      { b: "Active is not always malicious.", t: "Regulated stablecoins such as USDC keep a freeze authority for compliance. The warning tells you the power exists, not that it will be used." },
      { b: "Check the mint, not the website.", t: "Read the mint account with <code>getAccountInfo</code> and <code>jsonParsed</code>; the freeze authority field is either an address or <code>null</code>." }
    ],
    blocks: [
      {
        h: "Where the warning comes from",
        p: [
          "When a wallet builds a swap or a transfer for an SPL token, it can read the mint's account. The 82-byte mint layout stores the mint authority option at offset 0 and the freeze authority option at offset 46 (with a 4-byte option tag before each 32-byte key). If the freeze authority option is set, the wallet or a scanner can show a warning such as “Freeze authority is active — the issuer can freeze your tokens” before the user signs. The warning is a property of the token's contract, not of the specific trade.",
          "For Token-2022 mints, the same authority concept exists and extensions add more controls: a permanent delegate can transfer or burn tokens from any account, and a transfer hook can restrict transfers. A Token-2022 token with a permanent delegate carries a similar or stronger warning."
        ],
        code: {
          lines: [
            "// read the mint with jsonParsed to see both authorities",
            "const mintInfo = await connection.getParsedAccountInfo(mint);",
            "const info = mintInfo.value.data.parsed.info;",
            "info.mintAuthority    // null or a public key",
            "info.freezeAuthority  // null or a public key",
            "info.supply           // string in base units",
            "info.decimals",
            "",
            "// a mint with neither authority set is the usual 'renounced' state",
            "// for Token-2022, also read info.extensions"
          ]
        }
      },
      {
        h: "What the freeze authority can and cannot do",
        table: {
          head: ["Action", "Freeze authority", "Mint authority"],
          rows: [
            ["Freeze a holder's token account", "Yes", "No"],
            ["Unfreeze an account", "Yes", "No"],
            ["Mint new tokens", "No", "Yes"],
            ["Move tokens out of a holder's account", "No", "No (a permanent delegate can in Token-2022)"],
            ["Revoke the authority", "Yes, by setting to null", "Yes, by setting to null"]
          ]
        },
        note: "Revoking is one-way: once a freeze authority is set to null it cannot be restored. A token whose authority is still an active wallet has not been renounced."
      },
      {
        h: "Legitimate reasons to keep a freeze authority",
        p: [
          "USDC and USDT on Solana have a freeze authority held by the issuer. That power is used for sanctions and law enforcement, and it is a documented part of how those stablecoins work. Other legitimate tokens may keep an authority during a launch or for compliance. The presence of the authority therefore does not prove a scam; it tells you who can stop your transfer and under what conditions. For a memecoin or a new launch with no such explanation, an active freeze authority is a reason not to hold a large position.",
          "A common trick is to revoke the freeze authority after launch to look safe while keeping a mint authority, or the other way round. Check both fields separately. A token with a live mint authority can be diluted without limit even if holders cannot be frozen."
        ]
      },
      {
        h: "What to do if a token you hold has changed its authorities",
        p: [
          "Authorities can be changed by whoever holds them. A token that had no freeze authority yesterday can have one today if the authority was never actually null, or if a program upgrade and a migration move the mint to a new contract. Compare the mint address and the authority fields, not the token name or the website. If a new token has your old balance only through a migration and the new mint has a freeze authority, the new token has the power the old one did not.",
          "Frozen yourself? Only the freeze authority can unfreeze the account. A wallet cannot bypass it. If the issuer is unreachable or refuses, the tokens in that account cannot be sold or moved."
        ],
        warn: "A warning that is active is a reason to check the authority address and the token's history, not a guarantee of a rug. Equally, a revoked authority does not make a token safe: holder concentration, liquidity and minting history still matter."
      }
    ],
    faq: [
      { q: "How do I check if a Solana token has a freeze authority?", a: "Call <code>getParsedAccountInfo</code> on the mint address and read <code>info.freezeAuthority</code>. A public key means the authority is active; <code>null</code> means it is revoked. The same response shows the mint authority and supply." },
      { q: "Can I still sell a token with an active freeze authority?", a: "Yes, as long as the issuer has not frozen your account. The authority is a capability, not an automatic freeze. The risk is that the issuer can freeze your account at any time and then you cannot move or sell the tokens." },
      { q: "Is USDC a honeypot because it has a freeze authority?", a: "No. Regulated stablecoins keep a freeze authority for compliance and sanctions, disclosed in their terms. The same property is risky on an anonymous memecoin with no such explanation. Judge the token and its issuer, not just the field." },
      { q: "What is the difference between freeze authority and mint authority?", a: "Freeze authority locks individual token accounts, stopping transfers out. Mint authority creates new tokens, diluting holders. Either one alone is a warning; a token with both and no plan to revoke them is controlled by its issuer." },
      { q: "Can a freeze authority be revoked later?", a: "The current freeze authority can sign a SetAuthority instruction to set it to null, which is permanent. If it is a multisig or a program-owned address, the revocation requires that signer. Until it happens, the authority is active." }
    ],
    links: [
      { h: "/glossary/freeze-authority.html", t: "Freeze authority, defined", d: "What the authority can do, where it sits in the 82-byte mint and how to check it." },
      { h: "/guides/how-to-check-solana-token-honeypot.html", t: "How to check a Solana token for honeypot traps", d: "Authorities, transfer restrictions and holder checks that decide whether a token can be sold." },
      { h: "/qa/solana-freeze-authority-honeypot-risk.html", t: "Why an active freeze authority is a honeypot risk", d: "The earlier answer on how a freeze authority stops a sale and how it is abused." },
      { h: "/scan/", t: "Scan a token's authorities and holders", d: "A free browser read of mint and freeze authority without connecting a wallet." }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  {
    slug: "solana-rpc-node-behind-slots",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · RPC",
    question: "What does “Node is behind” or a stale slot from a Solana RPC mean?",
    shortQ: "The RPC endpoint you reached is lagging behind the cluster and its answers describe an older chain state",
    title: "Solana RPC “Node Is Behind”: Why a Slot Is Stale | AutoCat",
    desc: "A load-balanced RPC pool can send you to a node that lags the cluster. Its getSlot, blockhash and account reads are old, so transactions expire or fail simulation.",
    keywords: "solana node is behind, solana rpc behind slots, node is behind error, solana rpc stale slot, solana getslot behind, solana rpc lag, solana blockhash not found rpc, solana health check",
    lede: "A Solana RPC endpoint is often a pool of nodes behind a load balancer. Most respond from the same recent slot, but a node that has fallen behind can still answer requests with state from seconds or minutes earlier. The transaction it builds uses an old blockhash, the accounts it returns are stale, and the cluster rejects the result. “Node is behind” is the RPC telling you that its view of the chain is not current.",
    short: [
      { b: "The slot tells you the lag.", t: "Compare <code>getSlot</code> with the cluster's current slot from another endpoint or a public explorer; a gap of hundreds of slots means the node is behind." },
      { b: "A stale blockhash expires early.", t: "A blockhash from a lagging node may already be near the end of its 150-block life, so the transaction fails with BlockhashNotFound sooner than expected." },
      { b: "Switch endpoints, do not retry forever.", t: "A retry to the same lagging node returns the same stale state; use a healthy endpoint or a provider with a health-checked load balancer." }
    ],
    blocks: [
      {
        h: "Recognising a lagging node",
        p: [
          "The RPC exposes several health signals. <code>getHealth</code> returns “ok” or an error string. <code>getSlot</code> returns the node's current slot. <code>getBlockHeight</code> returns the processed block height, which advances even when slots are skipped. Compare these against a second provider: if one endpoint reports slot 352,100,000 while another reports 352,100,800, the first is about 800 slots behind (several minutes). A node can also be behind only for certain accounts if it is catching up on a fork.",
          "The JSON-RPC error for a lagging node is often code -32005 (“Node is behind”) or a message saying the node is behind by N slots. Some providers return “Node is unhealthy” from <code>getHealth</code>. A node that is behind may still answer <code>getAccountInfo</code> with old lamports and still accept <code>sendTransaction</code>, which then fails at the cluster."
        ],
        code: {
          lines: [
            "// compare two endpoints on the same cluster",
            "const [a, b] = await Promise.all([",
            "  fetchA(\"getSlot\").then(r => r.result),",
            "  fetchB(\"getSlot\").then(r => r.result)",
            "]);",
            "console.log(a, b, \"gap\", Math.abs(a - b));",
            "",
            "// health string and version",
            "// getHealth    -> \"ok\" or an error message",
            "// getVersion   -> { solana-core: \"...\", feature-set: ... }",
            "",
            "// the blockhash a lagging node hands you is already old",
            "const { blockhash, lastValidBlockHeight } = await lagging.getLatestBlockhash();"
          ]
        }
      },
      {
        h: "What a lagging node breaks",
        table: {
          head: ["Symptom", "Why a lagging node causes it", "What to check"],
          rows: [
            ["BlockhashNotFound", "The node's latest blockhash is already expired on the cluster", "Compare getSlot; refetch the blockhash from a healthy endpoint"],
            ["Transaction simulation fails with missing accounts", "The node does not yet see an account created moments ago", "Read the account from the healthy endpoint"],
            ["Balance appears unchanged", "The node serves pre-transfer state", "Query with commitment finalized or another RPC"],
            ["Node is behind error", "The node itself reports the lag", "Fail over to another node"],
            ["Slot numbers jump backwards", "Load balancer rotates between nodes at different heights", "Use one pinned node for a build-and-send sequence"]
          ]
        },
        note: "Building a transaction on one node and sending it through another is a common cause of mismatched blockhash errors. Pin one healthy endpoint for the whole flow."
      },
      {
        h: "How to avoid building on stale state",
        ul: [
          "<b>Pin the endpoint.</b> Fetch the blockhash, simulate and send through the same provider for one transaction. A load balancer that rotates per request can mix states.",
          "<b>Read the slot with the blockhash.</b> If <code>getSlot</code> immediately after <code>getLatestBlockhash</code> is more than a few slots behind a reference, refetch.",
          "<b>Ask for the right commitment.</b> <code>confirmed</code> or <code>finalized</code> reduce the chance of reading a fork state, though processed is faster for simulations.",
          "<b>Use a provider with health checks.</b> Public endpoints are shared and rate limited; paid endpoints run health-checked pools and a dedicated node usually does not lag."
        ],
        warn: "Do not treat a lagging node's balance as proof of a failed transaction. Wait for the transaction signature status on a healthy endpoint before resending; a resend with a fresh blockhash is a second transaction."
      },
      {
        h: "Diagnosing a transaction that may have landed",
        p: [
          "If a transaction was sent while an endpoint was lagging, the signature may be on-chain even though the lagging node reports it unknown. Query <code>getSignatureStatuses</code> with <code>searchTransactionHistory: true</code> on another endpoint and, once it reports confirmed or finalized, stop retrying. If the signature is not found and its blockhash's last valid block height has passed, the transaction can no longer land and is safe to rebuild.",
          "The block height in the error can be checked against <code>getBlockHeight</code>. When “block height exceeded” is reported for a transaction whose blockhash came from a lagging node, the true cause is often the old blockhash rather than cluster congestion."
        ]
      }
    ],
    faq: [
      { q: "What does “Node is behind” mean on Solana?", a: "The RPC node you reached is behind the cluster and cannot give you current state. It may return old slots, old balances or old blockhashes. Switch to a healthy endpoint rather than retrying the same node." },
      { q: "How do I check if my Solana RPC is behind?", a: "Call <code>getSlot</code> and compare it with a second RPC or a public explorer. <code>getHealth</code> returns “ok” or an error. A gap of more than a handful of slots means lag; hundreds of slots means the node is minutes behind." },
      { q: "Why do I get BlockhashNotFound with a fresh blockhash?", a: "The blockhash came from a lagging node and was already near expiry. Compare the slot of the endpoint that gave it with a healthy endpoint; fetch the blockhash again from the healthy one and re-sign." },
      { q: "Are public Solana RPC endpoints reliable enough for trading?", a: "They are fine for reading and testing but are rate limited, shared and occasionally lagging. For transactions that must land, use a stake-weighted or paid provider and pin one endpoint for fetch, simulate and send." },
      { q: "Can a node be behind only for some accounts?", a: "Yes, during catch-up or when the node's accounts index is updating, some accounts may reflect older state while others are current. Treat any inconsistent read as a signal to switch endpoints and confirm with signature status." }
    ],
    links: [
      { h: "/errors/node-is-behind.html", t: "Node is behind: the error page", d: "The RPC error, the health signals and the switch-the-endpoint fix." },
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 rate limits", d: "When the endpoint is healthy but refusing requests, and how to back off without losing transactions." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "Blockhash not found and the 150-block window", d: "Why a blockhash expires and how a lagging node shortens its useful life." },
      { h: "/errors/solana-rpc-504-gateway-timeout.html", t: "Solana RPC 504 gateway timeout", d: "The other RPC-side failure where the request never reached or left the node." }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  {
    slug: "solana-memo-program-invalid-utf8",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · memo",
    question: "Why does a Solana Memo program transaction fail with “Invalid UTF-8” or invalid instruction data?",
    shortQ: "The Memo program accepts only UTF-8 text, and an exchange memo may be an ASCII number or tag",
    title: "Solana Memo Program Invalid UTF-8: Causes and Fixes | AutoCat",
    desc: "The Solana Memo program requires a UTF-8 byte string and has a 566-byte practical limit inside a 1,232-byte transaction. Here is how to encode and size it.",
    keywords: "solana memo invalid utf8, memo program error, invalid instruction data solana, solana memo utf8, memo program bytes, solana deposit memo, solana memo too large, memo instruction data",
    lede: "The Memo program records arbitrary text on Solana without changing any account state. It is used for exchange deposit tags, on-chain notes and payment references. The program's one rule is that the instruction data must be valid UTF-8, and the transaction must still fit in 1,232 bytes. Most failures come from bytes that are not UTF-8, a memo that is too long, or a memo placed in a transaction whose signer or accounts do not fit.",
    short: [
      { b: "UTF-8 is mandatory.", t: "The Memo program validates the instruction data as UTF-8; random bytes, a private key, a binary signature or a non-UTF-8 encoding are rejected." },
      { b: "Text is bytes, not characters.", t: "ASCII is one byte per character, Korean and most CJK are three bytes, many emoji are four. A memo is limited by bytes in the packet." },
      { b: "Exchanges expect their exact memo.", t: "A deposit memo must be the characters the exchange gave you — usually digits or a tag — with no extra spaces or prefix text." }
    ],
    blocks: [
      {
        h: "What the Memo program checks",
        p: [
          "The Memo program has two versions: Memo v1 (Memo1UhkJRfHyvLMcVucJwxXeuD728EqVDDwQDxFMNo) and Memo v2 (MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr). Both read the instruction data as a UTF-8 string and record it in the transaction logs. If the bytes are not valid UTF-8, the program returns an error such as “Invalid UTF-8” or “invalid instruction data”. The account list must include at least one signer; the memo is signed by whoever signs the transaction.",
          "Because a memo is just instruction data, it can be attached to a transfer in the same transaction (for an exchange deposit) or sent alone. An exchange deposit's memo is verified by the exchange from the transaction logs on the deposit address; the wording is fixed by the exchange."
        ],
        code: {
          lines: [
            "import { TransactionInstruction, PublicKey } from \"@solana/web3.js\";",
            "",
            "const MEMO_V2 = new PublicKey(\"MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr\");",
            "const text = \"123456789\";                 // the exchange's deposit tag, exactly",
            "const data = Buffer.from(text, \"utf8\");   // never Buffer.from(text, \"hex\") or a raw key",
            "",
            "const memoIx = new TransactionInstruction({",
            "  programId: MEMO_V2,",
            "  keys: [{ pubkey: signer.publicKey, isSigner: true, isWritable: false }],",
            "  data",
            "});",
            "tx.add(memoIx);"
          ]
        }
      },
      {
        h: "Byte budget inside one transaction",
        p: [
          "A Solana transaction packet is 1,232 bytes including signatures, message header and account keys. A simple one-signer, one-instruction memo has room for roughly 566 bytes of memo data after the header, signatures and program id. Korean text takes three bytes per syllable, so a 100-character Korean memo is 300 bytes, and emoji can be four bytes each. A memo near the limit can fail with “Transaction too large” before it even reaches the program."
        ],
        table: {
          head: ["Memo", "Characters", "UTF-8 bytes", "Fits in a simple memo transaction?"],
          rows: [
            ["Exchange tag 123456789", "9", "9", "Yes"],
            ["Reference with an ASCII UUID", "36", "36", "Yes"],
            ["Korean sentence", "100", "300", "Yes, with other instructions still to check"],
            ["Long Korean note", "200", "600", "No — exceeds the practical limit"],
            ["Emoji string", "100", "400", "Usually yes alone, no with a swap"]
          ]
        },
        note: "The Memo program itself has no fixed character limit; the limit is the packet size of the transaction carrying it."
      },
      {
        h: "Invalid UTF-8 in practice",
        ul: [
          "<b>Binary data passed as a memo.</b> A transaction signature, a key or an encrypted blob is not text. If you want to commit to bytes, include a base64 or hex string instead (it is ASCII).",
          "<b>Wrong encoding at the source.</b> A program that encodes text with a legacy single-byte charset can emit invalid sequences. Encode explicitly as UTF-8.",
          "<b>Truncated multi-byte character.</b> Slicing a byte array to fit a size limit can cut a three-byte Korean character in half; the remaining bytes are not valid UTF-8.",
          "<b>Null bytes or control characters.</b> Some indexers and wallets display them oddly; they are valid UTF-8 but can break tools downstream."
        ],
        warn: "Never put a seed phrase, private key or password in a memo. Memo data is public on-chain and permanent; anyone reading the transaction can see it."
      },
      {
        h: "Memo vs transfer instruction data",
        p: [
          "A System Program transfer's instruction data is a 12-byte binary struct (instruction index plus lamports), not text. Adding a memo to a transfer means adding a separate Memo program instruction to the same transaction; you cannot append text to the transfer's own data. An exchange that requires a memo will look for the Memo instruction in the transaction that credits its deposit address.",
          "If a deposit arrived without the memo, the exchange can sometimes credit it manually from the transaction signature and the sender's proof. Send them the signature, the amount and the deposit address; do not send the seed phrase or a screen-sharing session."
        ]
      }
    ],
    faq: [
      { q: "Why did my Solana memo transaction fail with invalid UTF-8?", a: "The bytes you put in the Memo program's instruction data were not valid UTF-8 text. That happens with raw binary data, a wrong text encoding or a multi-byte character cut in half. Encode the memo explicitly as UTF-8." },
      { q: "How long can a Solana memo be?", a: "The Memo program does not set a character limit, but a transaction is capped at 1,232 bytes. After signatures, header and program id, a simple memo transaction has room for about 566 bytes of text — fewer Korean characters than ASCII ones." },
      { q: "Which Memo program ID should I use?", a: "Memo v2 is MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr and Memo v1 is Memo1UhkJRfHyvLMcVucJwxXeuD728EqVDDwQDxFMNo. Exchanges publish what they accept; most current wallets use v2." },
      { q: "Can I put a memo on an SPL token transfer?", a: "Yes, as a separate Memo program instruction in the same transaction. The token transfer instruction's own data is binary and cannot carry the memo; the exchange reads the Memo instruction from the transaction logs." },
      { q: "Does a memo cost extra?", a: "The Memo program uses a small amount of compute and no extra base fee beyond the signature. It does add bytes to the transaction, which counts toward the 1,232-byte limit." }
    ],
    links: [
      { h: "/qa/solana-memo-utf8-bytes-1232-limit.html", t: "The 1,232-byte packet and memo limits", d: "How many ASCII and Korean characters fit in a transaction after the header and signature." },
      { h: "/errors/transaction-too-large.html", t: "Transaction too large (1,232 bytes)", d: "What to do when the memo and the instructions no longer fit in one packet." },
      { h: "/errors/invalid-instruction-data.html", t: "Invalid instruction data", d: "The general error for instruction bytes a program cannot parse, including a non-UTF-8 memo." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit missing its memo or tag", d: "What happens when a deposit arrives without the memo the exchange required." }
    ]
  },

  /* ------------------------------------------------------------------ 19 */
  {
    slug: "solana-stake-pool-withdraw-delay",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · staking",
    question: "Why is my Solana stake pool withdrawal taking so long?",
    shortQ: "A stake pool can pay from its reserve instantly only up to the reserve; the rest waits for an epoch boundary",
    title: "Solana Stake Pool Withdrawal Delay Explained | AutoCat",
    desc: "Stake pool withdrawals use pool tokens. Instant withdrawal draws on the pool's SOL reserve for a fee; larger amounts wait for stake deactivation at an epoch boundary.",
    keywords: "solana stake pool withdrawal delay, stake pool withdraw sol, spl stake pool withdraw, solana epoch boundary unstake, stake pool instant withdraw, solana staking deactivating, stake pool reserve, epoch 432000 slots",
    lede: "A stake pool (the SPL Stake Pool program) holds many delegated stake accounts and issues pool tokens representing a share. Withdrawing SOL means burning pool tokens and asking the pool for SOL. The pool can pay immediately only from its liquid SOL reserve; anything beyond that must come from deactivating stake, and a stake account cannot be deactivated and withdrawn until the epoch boundary.",
    short: [
      { b: "Instant withdrawal is limited by the reserve.", t: "The pool keeps a SOL reserve and a small fee for instant withdrawals; once the reserve is thin, larger withdrawals are queued for the next epoch." },
      { b: "Stake deactivates at the epoch boundary.", t: "Delegated stake stays active until the end of the epoch in which it was deactivated, then its lamports become withdrawable." },
      { b: "An epoch is roughly 2 to 3 days.", t: "Mainnet epochs are 432,000 slots, about two days at typical slot times, so a large withdrawal can take one epoch or more." }
    ],
    blocks: [
      {
        h: "How a stake pool pays a withdrawal",
        p: [
          "The stake pool holds a reserve of liquid SOL (the reserve stake account) plus delegated stake accounts. When a user burns pool tokens to withdraw, the pool can pay from the reserve immediately and charge a withdrawal fee. If the requested SOL is larger than the reserve, the pool deactivates some of its stake accounts for the amount and the withdrawal becomes claimable only after those accounts reach the epoch boundary and are withdrawn from the stake program.",
          "The stake pool program tracks the total pool tokens, the reserve, and each validator stake account. A user's withdrawal is not a personal stake account they can deactivate themselves; the pool manages deactivation in chunks. This is why a large withdrawal shows as pending for a day or more while a small one is immediate."
        ],
        code: {
          lines: [
            "// read a stake pool's state with @solana/spl-token's stake pool helpers",
            "import { StakePoolLayout } from \"@solana/spl-token\";",
            "",
            "const account = await connection.getAccountInfo(stakePoolAddress);",
            "const pool = StakePoolLayout.decode(account.data);",
            "// pool.reserveStake           -> the liquid SOL reserve",
            "// pool.totalLamports          -> total SOL managed",
            "// pool.poolTokenSupply        -> outstanding pool tokens",
            "// pool.lastUpdateEpoch         -> when the pool last rebalanced",
            "",
            "// instant withdrawal is capped by the reserve minus the reserve's rent",
            "// larger withdrawals deactivate stake and settle after the epoch boundary"
          ]
        }
      },
      {
        h: "Epoch timing",
        table: {
          head: ["Stage", "What happens", "How long"],
          rows: [
            ["Withdraw request within reserve", "Paid from the reserve minus fee", "Same transaction"],
            ["Withdraw request above reserve", "Pool deactivates stake for the shortfall", "Until epoch boundary"],
            ["Stake deactivated", "Stake account is inactive at the boundary", "One epoch (432,000 slots, ~2 days)"],
            ["Pool withdraws from stake account", "Lamports return to the reserve; user claim becomes payable", "Next pool update after the boundary"]
          ]
        },
        note: "Epoch length is a slot count (432,000), so wall-clock time varies with slot time. A skipped-slot stretch can make an epoch longer than two days."
      },
      {
        h: "What you can do instead",
        ul: [
          "<b>Check the reserve first.</b> If your requested SOL fits under the pool's reserve, the withdrawal should complete immediately in the same transaction.",
          "<b>Split the withdrawal.</b> Two smaller withdrawals that each fit the reserve can be faster than one large one that forces deactivation, though both pay the fee.",
          "<b>Use liquid staking tokens differently.</b> If you hold a liquid staking token, a DEX pool may offer an instant exit at market price with slippage. That is a swap, not a stake pool withdrawal, and has its own price risk.",
          "<b>Stake directly instead.</b> Delegating your own SOL keeps the stake account in your control, but unstaking it yourself still waits for the epoch boundary."
        ],
        warn: "A high withdrawal fee or a thin reserve is not a sign the pool is insolvent. Check the pool's total lamports against pool token supply and the validator list before drawing conclusions."
      },
      {
        h: "When a withdrawal looks stuck for more than an epoch",
        p: [
          "If more than one full epoch has passed and the claim still is not payable, check whether the pool actually deactivated stake: read the pool's validator list and the stake accounts' activation state. A pool that has not updated since the last epoch boundary may need a permissionless update instruction that anyone can send. Some pools have a management authority that must refresh the pool state; an update is a normal transaction.",
          "Also confirm you are looking at the right pool. There are multiple stake pools and liquid staking tokens with different programs and fee structures. A withdrawal submitted to one pool cannot be claimed from another, even with the same token symbol."
        ]
      }
    ],
    faq: [
      { q: "Why is my stake pool withdrawal pending?", a: "A stake pool pays instantly only from its SOL reserve and charges a fee for that. If your withdrawal is larger than the reserve, the pool has to deactivate delegated stake, which becomes withdrawable at the next epoch boundary — about two days." },
      { q: "How long is one Solana epoch?", a: "Mainnet epochs are 432,000 slots. At typical slot times that is about two days, though slot timing varies and an epoch can run slightly longer." },
      { q: "Can I withdraw my stake pool tokens instantly?", a: "Up to the pool's liquidity reserve, yes, for an instant-withdrawal fee. The exact cap is the reserve balance minus rent and any pending reservations; a large withdrawal will exceed it." },
      { q: "Is a stake pool withdrawal the same as unstaking SOL?", a: "No. Unstaking your own delegated stake deactivates your stake account and waits for an epoch boundary. A stake pool withdrawal burns pool tokens; the pool may pay instantly from its reserve or deactivate the pool's stake on your behalf." },
      { q: "Why did I receive less SOL than expected from a stake pool?", a: "The pool charges a withdrawal fee (higher for instant withdrawals), and pool tokens trade at the pool's exchange rate rather than a fixed SOL amount. Read the pool state and fee schedule before withdrawing." }
    ],
    links: [
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Unstake deactivation and the epoch boundary", d: "The Activating and Deactivating states for a directly delegated stake account and when it can be withdrawn." },
      { h: "/qa/solana-epochinfo-slotindex-432000.html", t: "Epochs are 432,000 slots", d: "How getEpochInfo reports the slot index inside an epoch and how to estimate the boundary." },
      { h: "/glossary/associated-token-account.html", t: "Pool tokens are SPL tokens", d: "How a stake pool issues a liquid token against delegated SOL and where the exit routes are." },
      { h: "/glossary/token-decimals.html", t: "Pool token decimals and amounts", d: "Why a pool token balance and its SOL value need the pool's exchange rate to compare." }
    ]
  },

  /* ------------------------------------------------------------------ 20 */
  {
    slug: "solana-jupiter-limit-order-not-filling",
    group: "solana",
    date: "2026-12-20",
    tag: "Jupiter · limit orders",
    question: "Why isn't my Jupiter limit order filling?",
    shortQ: "A limit order fills only when a keeper sees the market cross your price and you have enough balance for the whole order",
    title: "Jupiter Limit Order Not Filling: Price, Keeper and Balance | AutoCat",
    desc: "A Jupiter limit order sits on-chain until a keeper triggers it at your price. Wrong price direction, too small an amount or an unfunded taker account keeps it open.",
    keywords: "jupiter limit order not filling, jupiter limit order pending, jupiter limit order expired, solana limit order not executing, jupiter limit order cancelled, jupiter limit order keeper, limit order solana, jupiter dca limit",
    lede: "A Jupiter limit order is an on-chain order account: you lock the input token and name the price you are willing to sell at (or buy at). A keeper watches the market and calls the order's fill instruction when the oracle price meets your trigger. An order that sits open is usually not a bug: the market has not touched the trigger, the trigger is on the wrong side, or the order cannot be filled with the balance it has.",
    short: [
      { b: "Sell orders fill at or above the target.", t: "For a sell order the market price has to reach the price you set; setting a sell price far above the current market means waiting, not failing." },
      { b: "The order must stay funded.", t: "The input tokens are held by the order's taker account. Swapping or moving that balance can leave the order unable to fill, and the interface may cancel it." },
      { b: "Keepers pay the transaction fee.", t: "Keepers are third parties; an order with tiny size or a fee larger than the gain may not be worth triggering, so very small orders can sit longer." }
    ],
    blocks: [
      {
        h: "How the order is stored",
        p: [
          "The limit order program creates an order account holding the input tokens, the maker, the input and output mints, the trigger price and the order direction. The price is expressed in the input mint's terms per output unit (or the reverse depending on the interface) and is compared with an on-chain oracle feed. When the price condition is met, a keeper calls the fill instruction, the program swaps through the trade accounts to produce the output, and the proceeds go to the maker's output account. Before the trigger is met, nothing happens by design.",
          "The order can also have a max taker fee and a maker fee, and the fill transaction needs the associated token accounts for input and output. A fill that would leave the maker with less than the target or lose the fee is rejected, and the keeper moves on."
        ],
        code: {
          lines: [
            "// the client side: create the order (simplified)",
            "// input: 1,000 USDC      output: SOL      trigger: 150 USDC per SOL or better",
            "const order = await jupLimit.createOrder({",
            "  maker: wallet.publicKey,",
            "  inputMint: USDC_MINT,",
            "  outputMint: NATIVE_MINT,",
            "  makingAmount: 1_000_000_000n,   // 1,000 USDC with 6 decimals",
            "  takingAmount: 6_666_666_666n,   // 1,000 / 150 SOL with 9 decimals",
            "});",
            "",
            "// orders are visible per owner; a pending order has an unfilled state",
            "// after a fill, the order account is closed and the proceeds are in the output ATA"
          ]
        }
      },
      {
        h: "Why an order does not fill",
        table: {
          head: ["Reason", "What to look at", "Fix"],
          rows: [
            ["Trigger not reached", "Compare trigger with the live oracle price and chart", "Wait, or cancel and set a reachable price"],
            ["Wrong direction", "A sell trigger above market is a take-profit, not a fill", "Check whether you meant a buy or sell order"],
            ["Insufficient balance in the taker account", "Order account may be empty after a cancel or partial fill", "Cancel and create a new order with funded tokens"],
            ["Market illiquid at the trigger", "No route or price impact too high", "Use a larger slippage or a more liquid pair"],
            ["Order expired or cancelled", "The order account is closed", "Create a new order; expired funds return to your wallet"]
          ]
        },
        note: "A fill is a swap through the order's route. A price that is crossed only briefly can be missed if no keeper fills it in that slot."
      },
      {
        h: "Keeper economics and very small orders",
        p: [
          "Keepers are not the Jupiter team's dedicated servers alone; the program is permissionless and anyone can fill a profitable order. The keeper pays the Solana transaction fee and the priority fee to include the fill, so an order whose expected gain is smaller than that cost can remain untouched even when its price is met. The program's own tracking endpoints mark such orders as open. If you need a small order filled, using a more liquid pair, increasing the amount or closing it and swapping through the aggregator is usually faster.",
          "The trigger time matters too: an order whose price is touched only in a brief spike may be sandwiched by faster bots and the keeper may not get a fill through at your limit. A limit order is not guaranteed to execute at exactly the trigger; it executes at the oracle price the keeper sees, which can be slightly better or worse within the order's slippage settings."
        ]
      },
      {
        h: "Checking order status and getting funds back",
        p: [
          "The Jupiter limit order API or the interface lists orders for a wallet with their status, remaining amount, trigger and created time. A closed order's input tokens that were not filled are returned to the maker's token account; check the wallet's input token balance as well as the order list. If a transaction to cancel fails, it is usually a blockhash or fee issue, not a locked order: the cancel instruction is signed by the maker and returns the remaining funds.",
          "Do not confuse a limit order with a dollar-cost averaging (DCA) order. A DCA order is a separate program that splits a swap over time regardless of price; it fills on a schedule and has its own cancellation. If your order is not filling but it was set up as DCA, the schedule and the time between fills are what you should look at."
        ],
        warn: "Anyone offering to 'fill' or 'unlock' your limit order through a website or a Telegram bot asking for your seed phrase is a scam. Cancelling or creating an order only requires a wallet signature."
      }
    ],
    faq: [
      { q: "Why is my Jupiter limit order still pending?", a: "A limit order fills only when the market price reaches your trigger and the order has enough balance and a route. If the price has not crossed, the order is waiting; if it has crossed and nothing filled, check the order direction, its size and whether the order account is still funded." },
      { q: "Do Jupiter limit orders expire?", a: "Orders can be cancelled or expire depending on the program version and the interface settings; a closed order returns the unfilled tokens to your wallet. Check the order's status rather than assuming funds are locked forever." },
      { q: "What is the difference between a limit order and a DCA order on Jupiter?", a: "A limit order waits for a price you set and fills when the market reaches it. A DCA order splits a swap into scheduled buys over time regardless of price. They are separate programs with separate order accounts." },
      { q: "Can I cancel a Jupiter limit order?", a: "Yes, the maker can sign a cancel instruction. Any unfilled input tokens return to the maker's token account and the order account is closed, which also returns its rent." },
      { q: "Why did my limit order fill at a different price than my trigger?", a: "The order fills at the oracle price the keeper sees when it executes, not at a fixed price. Slippage settings and the route at that moment decide the final amount, which can differ slightly from the trigger." }
    ],
    links: [
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order against market order", d: "How a resting order differs from an immediate swap and what triggers a fill." },
      { h: "/glossary/jito-tip.html", t: "Jito tip and transaction landing", d: "The fee a keeper or your own transaction may need to land during a busy slot." },
      { h: "/dev/slippage-calculator.html", t: "Slippage calculator", d: "Check the minimum output a swap can accept at your limit price." },
      { h: "/qa/solana-jito-tip-not-landed.html", t: "Why a transaction with a fee does not land", d: "The landing side of a fill, when the price is met but the transaction misses the slot." }
    ]
  }
];
