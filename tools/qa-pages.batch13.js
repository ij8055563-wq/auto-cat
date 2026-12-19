#!/usr/bin/env node
/* =====================================================================
   Batch 13 (2026-12-20): answers one to five of the ten that take /qa/
   from one hundred and thirty to one hundred and forty — the Solana and
   crypto errors people actually hit.

   Every number on these pages was read or run on 20 December 2026:
   getMinimumBalanceForRentExemption on api.mainnet-beta.solana.com
   (0 -> 329,600; 82 -> 540,750; 165 -> 754,475 lamports), the native
   mint and a wrapped-SOL token account through getAccountInfo and
   getTokenAccountsByOwner, BONK's Metaplex metadata account through
   getProgramAccounts and its JSON through arweave.net, and the PDA and
   ATA addresses recomputed in Node v22.14.0 (sha256 + ed25519 on-curve
   check) to match what the RPC returned. Keypair sizes and base58 lengths
   come from 2,000 random tweetnacl keypairs in the same Node.

   The brief's ten suggested topics were almost all already pages in the
   /errors/ cluster (blockhash, slippage 0x1771, ATA not initialized,
   RPC 429, compute budget, simulation failed, freeze authority), so they
   were replaced by ten that had no page: the 64-byte keypair file, wSOL,
   AccountLoadedTwice, the rent-exempt wallet minimum, the missing
   Metaplex metadata account, the dropped Phantom transaction, USDT on the
   wrong network, a missing exchange memo or tag, MetaMask's nonce errors
   and the BIP-39 checksum.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-keypair-json-64-bytes-vs-32-seed",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · keypairs",
    question: "Why does my Solana keypair JSON have 64 numbers when the seed is 32 bytes?",
    shortQ: "A Solana keypair JSON is 64 bytes, not 32",
    title: "Solana Keypair JSON Is 64 Bytes: Seed + Public Key | AutoCat",
    desc: "A Solana id.json or exported secret key is 64 bytes: the 32-byte seed followed by the 32-byte public key. Pass 32 bytes to fromSeed, 64 to fromSecretKey.",
    keywords: "solana keypair json 64 bytes, bad secret key size, keypair fromSecretKey 64, keypair fromSeed 32, solana id.json format, export private key array, provided secretKey is invalid, solana keypair json array numbers, solana keygen id.json",
    lede: "The file holds 64 numbers and the seed you were handed is 32 bytes, and both are right. A Solana secret key is the 32-byte ed25519 seed with its 32-byte public key appended, so the whole thing is 64 bytes; the first half alone is what regenerates it. Which half you pass to which function is the entire error.",
    short: [
      { b: "The secret key is 64 bytes; the seed is 32.", t: "<code>solana-keygen new</code> writes <code>id.json</code> as a JSON array of 64 numbers: bytes 0–31 are the seed, bytes 32–63 are the public key." },
      { b: "<code>fromSecretKey</code> wants all 64; <code>fromSeed</code> wants the first 32.", t: "<code>Keypair.fromSecretKey</code> throws <code>bad secret key size</code> for a 32-byte input, and <code>Keypair.fromSeed</code> throws <code>bad seed size</code> for a 64-byte one." },
      { b: "The Base58 length tells them apart before decoding.", t: "Across 2,000 random keys a 32-byte seed came out 43 or 44 characters and a 64-byte secret key 87 or 88." }
    ],
    blocks: [
      {
        h: "What is inside the 64-byte array",
        p: [
          "An ed25519 secret key in the Solana tooling is not a 32-byte number with hidden extras: it is the seed followed by the public key the seed produces. <code>Keypair.fromSeed(seed)</code> builds a 64-byte array by copying the seed into bytes 0–31 and the derived public key into bytes 32–63, which is why a freshly generated key splits exactly in half."
        ],
        code: {
          lines: [
            "const kp = Keypair.fromSeed(seed);          // seed: 32 bytes",
            "kp.secretKey.length                          // 64",
            "kp.secretKey.slice(0, 32)  equals seed       // true  (the seed)",
            "kp.secretKey.slice(32, 64) equals kp.publicKey.toBytes()  // true",
            "",
            "// solana-keygen new --outfile id.json writes the same 64 bytes as JSON:",
            "// [74, 152, 65, 70, ...  32 numbers ... , 55, 126, 29, 62]",
            "//  ^ bytes 0-31: seed                          ^ bytes 32-63: public key"
          ]
        },
        note: "The public half at bytes 32–63 is the address you already share. It is the first 32 bytes, the seed, that sign and must never be shown to anyone."
      },
      {
        h: "The two errors, reproduced",
        p: [
          "Running the checks from <code>@solana/web3.js</code> and tweetnacl on Node v22.14.0 gives one line per mismatch. <code>fromSecretKey</code> rejects anything whose <code>byteLength</code> is not 64 before looking at the contents; <code>fromSeed</code> rejects anything that is not 32."
        ],
        code: {
          lines: [
            "Keypair.fromSecretKey(seed32)       // Error: bad secret key size",
            "Keypair.fromSeed(secretKey64)       // Error: bad seed size",
            "",
            "Keypair.fromSecretKey(key64)        // ok: 64 bytes",
            "Keypair.fromSeed(seed32)            // ok: 32 bytes, derives the same keypair",
            "",
            "// web3.js also validates the pair after the length check:",
            "// bytes 32-63 must equal getPublicKey(bytes 0-31), or it throws",
            "// Error: provided secretKey is invalid"
          ]
        },
        warn: "A 64-number array whose last 32 bytes are from a different key passes the length check and fails the derivation check with <code>provided secretKey is invalid</code>. That is what a half-overwritten or hand-merged backup looks like."
      },
      {
        h: "Why yours looks like 64 numbers or 88 characters",
        p: [
          "The same 64 bytes turn up in two spellings. A Solana CLI keypair file is a JSON array of 64 integers; many wallets and libraries show the identical bytes as one Base58 string. Length alone separates the three things people confuse:"
        ],
        table: {
          head: ["What it is", "Bytes", "Base58 characters", "What it does"],
          rows: [
            ["Seed", "32", "43 or 44", "Regenerates the keypair with <code>fromSeed</code>"],
            ["Public key (address)", "32", "43 or 44", "Receives funds; cannot sign"],
            ["Secret key / <code>id.json</code>", "64", "87 or 88", "Signs; seed and public key together"]
          ]
        },
        after: [
          "Measured over 2,000 random keypairs, the 32-byte string was 44 characters 1,899 times and 43 characters 101 times; the 64-byte string was 88 characters 1,580 times and 87 characters 420 times. A 44-character string is not automatically a seed — a public address is also 32 bytes — so never treat the Base58 length as proof of which one you hold."
        ]
      },
      {
        h: "Reading either form safely",
        p: [
          "If you have the JSON array, convert it to a <code>Uint8Array</code> and hand it to <code>fromSecretKey</code>. If a wallet gave you a Base58 string that decodes to 32 bytes, that is the seed and it goes to <code>fromSeed</code>. Decode first and let the decoded length choose the function:"
        ],
        code: {
          lines: [
            "import fs from \"node:fs\";",
            "import bs58 from \"bs58\";",
            "import { Keypair } from \"@solana/web3.js\";",
            "",
            "const id = Uint8Array.from(JSON.parse(fs.readFileSync(\"id.json\", \"utf8\")));",
            "const kp1 = id.length === 64 ? Keypair.fromSecretKey(id) : Keypair.fromSeed(id);",
            "",
            "const raw = bs58.decode(seedOrKeyText);          // 32 or 64 bytes",
            "const kp2 = raw.length === 64 ? Keypair.fromSecretKey(raw) : Keypair.fromSeed(raw);",
            "",
            "console.log(kp1.publicKey.toBase58(), kp2.publicKey.toBase58());"
          ]
        },
        note: "A 44-character public address also decodes to 32 bytes. <code>fromSeed</code> on an address silently produces some other keypair with a different address — so confirm the printed public key matches the wallet you meant to restore before you use it."
      },
      {
        h: "The mistakes that look like this error",
        ul: [
          "<b>Passing the string, not the bytes.</b> <code>Keypair.fromSecretKey(\"[74,152,...]\")</code> is a 300-character string; parse the JSON first and wrap it in <code>Uint8Array.from</code>.",
          "<b>One number lost in a copy.</b> 63 entries give <code>bad secret key size</code>; a trailing comma is fine in <code>JSON.parse</code>, a missing bracket is not.",
          "<b>A hex dump pasted as if it were bytes.</b> Text <code>\"4a984146…\"</code> is 128 characters of hex, not 64 bytes; decode the hex before the length check.",
          "<b>Two backups merged.</b> Replacing bytes 32–63 with a new public key does not make a new keypair — the seed still derives the old public key and web3.js answers <code>provided secretKey is invalid</code>."
        ]
      }
    ],
    faq: [
      { q: "Why is my Solana private key 64 bytes instead of 32?", a: "Because the Solana tooling stores an ed25519 keypair, not a bare seed: the 32-byte seed comes first and the 32-byte public key is appended. <code>Keypair.fromSeed</code> takes the 32-byte half and builds the same 64-byte array; <code>Keypair.fromSecretKey</code> expects the full 64." },
      { q: "What does the error bad secret key size mean?", a: "It is the exact error text from <code>Keypair.fromSecretKey</code> (and tweetnacl) when the input's byte length is not 64. The usual cause is a 32-byte seed passed to the wrong function; use <code>Keypair.fromSeed</code> for 32 bytes, or concatenate the seed with its derived public key." },
      { q: "What is the error provided secretKey is invalid?", a: "The length was 64, so the first check passed, but bytes 32–63 do not match the public key derived from bytes 0–31. The array was edited, truncated and refilled, or built from two different keys. Recover the original backup rather than patching the tail." },
      { q: "Can I back up only the 32-byte seed?", a: "Yes — the seed regenerates the 64-byte keypair, which is why wallets can restore from a 32-byte value. It is also the half that can sign, so treat it exactly as the full secret: never paste it into a website, chat or recovery form." },
      { q: "Why is a Solana address 44 characters?", a: "A 32-byte public key written in Base58 is usually 44 characters and sometimes 43, because Base58 is a variable-length encoding. A 64-byte secret key is 87 or 88 characters for the same reason. Length narrows the guess but the decoded byte count is what settles it." }
    ],
    links: [
      { h: "/dev/base58.html", t: "Decode Base58 to bytes", d: "Paste a seed, secret key or address and read its byte length in your browser — nothing is uploaded." },
      { h: "/qa/solana-base58-no-checksum-pitfalls.html", t: "Why a Base58 address has no checksum", d: "One wrong character in a Solana address lands on another valid 32-byte key, which is why length checks are not enough." },
      { h: "/qa/solana-setauthority-drainer-signature-check.html", t: "What a leaked key allows", d: "A SetAuthority instruction signed with your key hands over a token account; the seed is the only secret that matters." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-wrapped-sol-wsol-unwrap-syncnative",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · wSOL",
    question: "What is wrapped SOL (wSOL), and why does a swap ask for a token account?",
    shortQ: "Wrapped SOL is SOL held in a token account for the native mint",
    title: "Wrapped SOL (wSOL): What It Is and How to Unwrap It | AutoCat",
    desc: "Wrapped SOL is SOL held in a 165-byte SPL token account for the native mint. Wrapping is a transfer plus SyncNative; unwrapping is CloseAccount.",
    keywords: "wrapped sol, wsol, syncnative, solana native mint, unwrap sol, closeaccount wsol, So11111111111111111111111111111111111111112, wsol token account, swap needs wsol, rentExemptReserve, isNative solana",
    lede: "A swap router needs both sides of a trade to be tokens, and SOL is not one — so it keeps a token account whose only backing is the SOL inside it. That is wrapped SOL: mint So111…1112, nine decimals, one 165-byte account per wallet. The two instructions that move value in and out, a System transfer followed by SyncNative and a CloseAccount to unwrap, are the usual source of \"why is my wSOL zero\".",
    short: [
      { b: "wSOL is SOL parked in a token account.", t: "The native mint <code>So11111111111111111111111111111111111111112</code> is the SPL Token program's token for SOL; its accounts are 165 bytes, report <code>isNative: true</code> and use 9 decimals." },
      { b: "Wrapping is a transfer plus SyncNative.", t: "Send lamports to the token account with a System transfer, then run <code>SyncNative</code> (tag 17, byte <code>0x11</code>) so the token amount is set from the lamports the account now holds." },
      { b: "Unwrapping is CloseAccount.", t: "<code>CloseAccount</code> (tag 9, byte <code>0x09</code>) sends every lamport, rent included, to your wallet; for the native mint it succeeds even while the account holds a balance." }
    ],
    blocks: [
      {
        h: "The account, read off mainnet",
        p: [
          "A wrapped SOL account looks like any other token account to the token program. This one is the Binance hot wallet's associated token account for the native mint, read with <code>getTokenAccountsByOwner</code> on 20 December 2026; the address is reproducible from the owner, the Token program and the native mint (derived bump 254):"
        ],
        code: {
          lines: [
            "pubkey  umiAsegEDQeKMAfqPhqNxxYDsXo8fuhQy7HHE7viKud",
            "owner   5tzFkiKscXHK5ZXCGbXZxdw7gTjjD1mBwuoFbhUvuAi9   (the wallet)",
            "lamports            3,002,506,840",
            "space               165",
            "isNative            true",
            "rentExemptReserve   2,039,280   (the rent recorded when it was opened)",
            "tokenAmount.amount  3,000,367,559  = 3.000367559 wSOL",
            "decimals            9",
            "state               initialized"
          ]
        },
        after: [
          "The same call on the native mint itself returns <code>decimals: 9</code>, <code>mintAuthority: null</code>, <code>freezeAuthority: null</code> and <code>supply: \"0\"</code>. Do not read that zero as \"no wrapped SOL exists\": the native mint does not maintain a supply figure, and the lamports live in the token accounts, not in the mint."
        ]
      },
      {
        h: "Why the token amount is not the lamports",
        p: [
          "A native account has one extra rule: its spendable token amount is the lamports above its rent-exempt reserve. The <code>rentExemptReserve</code> field is written into the account the day it is opened and never moves after that, which is why this account still names 2,039,280 — the original rent — while the current rent-exempt minimum for a 165-byte account is 754,475 lamports. Anything above the reserve is balance; the reserve itself is a deposit that comes back when the account is closed."
        ],
        note: "The reserve field and today's rent are different numbers. The first is a record of what the account paid when it was created; the second is what a new account would cost now. Both are true at the same time."
      },
      {
        h: "The instruction bytes",
        p: [
          "The SPL Token program numbers its instructions in enum order, and the whole instruction is a one-byte tag followed by whatever fields that variant has. The four that matter for wrapped SOL:"
        ],
        table: {
          head: ["Tag", "Hex", "Instruction", "Data after the tag", "Accounts"],
          rows: [
            ["<code>1</code>", "<code>0x01</code>", "InitializeAccount", "none", "account, mint, owner, rent sysvar"],
            ["<code>3</code>", "<code>0x03</code>", "Transfer", "amount <code>u64</code> little-endian (8 bytes)", "source, destination, owner"],
            ["<code>9</code>", "<code>0x09</code>", "CloseAccount", "none", "account, destination, owner"],
            ["<code>17</code>", "<code>0x11</code>", "SyncNative", "none", "the native account"]
          ]
        },
        after: [
          "So a <code>SyncNative</code> instruction's data is the single byte <code>11</code>, and a <code>CloseAccount</code>'s is <code>09</code>. <code>SyncNative</code> has one job: set the token account's amount from its underlying lamports. A plain System transfer to a wSOL account moves the SOL but leaves the token amount where it was until that instruction runs."
        ]
      },
      {
        h: "Wrap and unwrap in code",
        p: [
          "With <code>@solana/spl-token</code> the wrap is three instructions in one transaction — create the associated token account idempotently, transfer lamports, then sync — and the unwrap is one:"
        ],
        code: {
          lines: [
            "import {",
            "  NATIVE_MINT, getAssociatedTokenAddressSync,",
            "  createAssociatedTokenAccountIdempotentInstruction,",
            "  createSyncNativeInstruction, createCloseAccountInstruction",
            "} from \"@solana/spl-token\";",
            "",
            "const wsol = getAssociatedTokenAddressSync(NATIVE_MINT, owner);",
            "",
            "// wrap 1 SOL",
            "new Transaction().add(",
            "  createAssociatedTokenAccountIdempotentInstruction(payer, wsol, owner, NATIVE_MINT),",
            "  SystemProgram.transfer({ fromPubkey: owner, toPubkey: wsol, lamports: 1_000_000_000 }),",
            "  createSyncNativeInstruction(wsol)",
            ");",
            "",
            "// unwrap everything, rent included",
            "new Transaction().add(createCloseAccountInstruction(wsol, owner, owner));"
          ]
        },
        note: "The idempotent create is what stops a second wrap from failing with \"account already in use\" when the token account is already there. Without <code>createSyncNativeInstruction</code> the lamports arrive and the token balance stays at whatever it was."
      },
      {
        h: "Why the swap fails",
        ul: [
          "<b>Transfer done, SyncNative forgotten.</b> The account holds the lamports but its amount field is still 0, so the router sees no wSOL and reports an insufficient balance while the SOL is visibly sitting in the token account.",
          "<b>No token account yet.</b> A wallet that has never held wSOL has no associated account for the native mint; the wrap has to create it (rent 754,475 lamports today) before the transfer.",
          "<b>Closing a non-native account with a balance.</b> <code>CloseAccount</code> only allows a non-native account to close when its token amount is zero; the native mint is the exception, and that exception is exactly what unwrapping relies on.",
          "<b>Comparing SOL and wSOL as one balance.</b> Native SOL is what the wallet shows; wSOL is a separate token balance until <code>CloseAccount</code> turns it back into SOL. A swap that spends one does not touch the other."
        ]
      }
    ],
    faq: [
      { q: "Is wrapped SOL the same as SOL?", a: "It is the same value in a different container. One wSOL is backed one-to-one by one lamport in the token account, and the only way out is to close the account, which returns the lamports to the owner. The token exists so programs that only speak SPL Token can hold and transfer SOL." },
      { q: "Why does my wallet show wSOL with a balance of 3.000367559?", a: "Because a native account's amount is its lamports minus the rent-exempt reserve recorded at creation. The measured Binance account showed 3,002,506,840 lamports and a token amount of 3,000,367,559; the reserve field, 2,039,280, is the old rent, and the extra lamports above it are the spendable balance." },
      { q: "What does SyncNative do if I already have the SOL in the account?", a: "It rewrites the token account's amount field to equal lamports minus the reserve. Without it, a System transfer to the account raises lamports only: the token program still reports the old amount, so a swap asking for your wSOL sees none." },
      { q: "Can I unwrap wSOL with a Burn?", a: "No. The token program's <code>Burn</code> does not support the native mint; its own documentation says to use <code>CloseAccount</code> instead. <code>CloseAccount</code> sends all of the account's lamports to the destination you pass and then closes the account, so the reserve comes back too." },
      { q: "How much does a wrapped SOL account cost?", a: "One 165-byte token account at today's rate of 2,575 lamports per byte: <code>(128 + 165) × 2,575 = 754,475 lamports</code> (0.000754475 SOL), measured with <code>getMinimumBalanceForRentExemption(165)</code> on 20 December 2026. Closing the account returns all of it." }
    ],
    links: [
      { h: "/glossary/associated-token-account.html", t: "Associated token accounts, defined", d: "How the one address a wallet owns for a mint is derived, and why the wSOL account is just one of them." },
      { h: "/dev/lamports-rent.html", t: "Convert lamports and price rent", d: "Check what a wSOL account's deposit is worth in SOL and what the rent-exempt minimum is for any size." },
      { h: "/qa/solana-rent-2575-lamports-simd-0437.html", t: "Why rent is 754,475 lamports now", d: "SIMD-0437 cut the rate in steps, and an account opened years ago still records the old reserve." },
      { h: "/qa/solana-token-account-165-byte-layout.html", t: "The 165 bytes of a token account", d: "Where the mint, owner, amount and the native reserve flag sit in the account data." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-account-loaded-twice-duplicate-account-keys",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · transaction errors",
    question: "Why does Solana reject my transaction with \"Account loaded twice\"?",
    shortQ: "AccountLoadedTwice: a pubkey appears twice in the message keys",
    title: "AccountLoadedTwice on Solana: Duplicate Account Keys Fix",
    desc: "AccountLoadedTwice means the resolved account-key list holds the same pubkey twice — usually a v0 lookup table repeating a static key. Instructions may reuse a key; the message may not.",
    keywords: "account loaded twice solana, AccountLoadedTwice, duplicate account keys solana, address lookup table duplicate key, v0 transaction duplicate, TooManyAccountLocks, solana transaction error, account_keys duplicate, lookup table static key",
    lede: "The transaction names the same account twice and the runtime refuses it before running a single instruction: 0 compute units, no fee, no state change. The rule is narrower than it sounds — an instruction may reference one account as often as it likes; it is the message's combined key list that must have no duplicates, and a version-0 lookup table is the usual place the second copy comes from.",
    short: [
      { b: "The error names the message, not the instruction.", t: "<code>TransactionError::AccountLoadedTwice</code> is raised when a pubkey appears twice in the account-key list after address-table lookups are resolved." },
      { b: "v0 lookup tables are the usual cause.", t: "If an address is in the static keys and also loaded from a lookup table — or two tables both return it — the runtime scans <code>K = S || LW || LR</code> and rejects the first duplicate." },
      { b: "The check happens before execution and costs nothing.", t: "Simulation returns <code>AccountLoadedTwice</code> with <code>unitsConsumed: 0</code> after <code>TooManyAccountLocks</code> is ruled out (<code>|K| > 128</code>), so no program ran and no fee was charged." }
    ],
    blocks: [
      {
        h: "What the error actually checks",
        p: [
          "The Solana SDK defines the variant with its own documentation: \"A <code>Pubkey</code> appears twice in the transaction's <code>account_keys</code>. Instructions can reference <code>Pubkey</code>s more than once but the message must contain a list with no duplicate keys.\" The client-facing text is <code>Account loaded twice</code>, and a simulation returns it as a bare error name with no logs and no compute spent:"
        ],
        code: {
          lines: [
            "simulateTransaction(tx, { sigVerify: false, replaceRecentBlockhash: true })",
            "// { err: \"AccountLoadedTwice\", logs: [], unitsConsumed: 0 }",
            "",
            "// in a meta.err once a transaction is looked up:",
            "// \"AccountLoadedTwice\"   (TransactionError, not an InstructionError)"
          ]
        }
      },
      {
        h: "The order the runtime checks",
        p: [
          "For a version-0 message the complete key vector is <code>K = S || LW || LR</code>: static keys, then writable lookup addresses, then readonly lookup addresses. The protocol specification fixes the order of the two admission checks, and it matters when a transaction is both too large and duplicated:"
        ],
        table: {
          head: ["Order", "Check", "Condition", "Error returned"],
          rows: [
            ["1", "Lock count", "<code>|K| > 128</code>", "<code>TooManyAccountLocks</code>"],
            ["2", "Duplicate scan", "first key in <code>K</code> seen twice", "<code>AccountLoadedTwice</code>"],
            ["3", "Execution", "—", "programs run (0 CU if never reached)"]
          ]
        },
        after: [
          "The duplicate scan covers static and loaded addresses in the same pass, so a key that is static and also comes back from a lookup table is caught exactly like a key listed twice in the static list. Neither is reached before address lookup resolution has finished."
        ]
      },
      {
        h: "Where the duplicate comes from",
        ul: [
          "<b>A static key that is also in the lookup table.</b> The fee payer, a signer, or a program id placed in an address lookup table: signers must stay static, so the address only has to be removed from the lookup entry.",
          "<b>Two lookup tables listing the same address.</b> Version-0 messages can reference several tables; if two of them return the same pubkey for different indices, the resolved list contains it twice.",
          "<b>A hand-built message.</b> Pushing keys into a message or a lookup-table array without a dedupe call is the legacy form of the same bug — <code>account_keys</code> is simply not allowed to repeat.",
          "<b>A table extended twice.</b> The Address Lookup Table program appends on <code>ExtendLookupTable</code> without checking for duplicates, so the same address can sit at index 3 and index 40 and be selected twice by the compiler."
        ]
      },
      {
        h: "Finding the duplicate in a v0 transaction",
        p: [
          "Resolve the lookups locally and compare the two lists before sending. In <code>@solana/web3.js</code> the lookup table state holds the addresses by index, and a <code>Set</code> finds the repeat in one pass:"
        ],
        code: {
          lines: [
            "const res = await connection.getAddressLookupTable(tableKey);",
            "const loaded = res.value.state.addresses.map(a => a.toBase58());",
            "const statics = message.staticAccountKeys.map(k => k.toBase58());",
            "",
            "const seen = new Set(statics);",
            "for (const a of loaded) {",
            "  if (seen.has(a)) console.log(\"duplicate:\", a);",
            "  seen.add(a);",
            "}",
            "",
            "// fix: drop the duplicate's lookup index (an AddressLookupTableAccount",
            "// built with only the indices you still need), or drop it from the table."
          ]
        },
        note: "Keep the static copy of a signer and drop the lookup copy: a signature can only come from a static key. For a non-signer, either copy can go as long as the instruction indices are recompiled by the transaction builder."
      },
      {
        h: "What is not this error",
        p: [
          "Passing the same account twice inside one instruction is perfectly legal — an Anchor instruction with <code>payer</code> and <code>authority</code> set to the same wallet references one key by index two times. A duplicate in the instruction's account list is not a duplicate in the message. Likewise, two different instructions using the same pool or mint is the normal case, not an error. If the failure text mentions an instruction index and a custom code, the message passed sanitization and this is not the error you have."
        ]
      }
    ],
    faq: [
      { q: "Do repeated accounts inside one instruction cause AccountLoadedTwice?", a: "No. The SDK documentation says instructions can reference a pubkey more than once; the rule is only that the message's <code>account_keys</code> list has no duplicate entries. A duplicated instruction account already points at a single key by index." },
      { q: "Does a transaction that fails with AccountLoadedTwice cost a fee?", a: "No. The duplicate is found when the message is loaded, before any instruction executes, and the simulation returns <code>unitsConsumed: 0</code> with empty logs. No program ran and the signature is not processed." },
      { q: "Which error wins when the transaction also has too many accounts?", a: "The protocol fixes the order: a resolved key count above 128 is rejected as <code>TooManyAccountLocks</code> first, and the duplicate scan runs afterwards. A transaction that tripped both reports the lock count, not the duplicate." },
      { q: "Why did this only start when I switched to versioned transactions?", a: "Legacy messages have one key list, and the transaction builder dedupes it. A version-0 message adds addresses from lookup tables after the static list is fixed, and the builder that compiled the message does not check a loaded address against the static keys or against another table." },
      { q: "How do I fix it fastest?", a: "Stop selecting the duplicate index in the lookup table and recompile the message; if the key is a signer, it must stay static, so remove it from the table instead. For a legacy message, dedupe the keys before signing." }
    ],
    links: [
      { h: "/glossary/address-lookup-table.html", t: "Address lookup tables, defined", d: "What a lookup table account holds, how indices resolve, and why a loaded key sits after the static keys." },
      { h: "/qa/solana-versioned-transaction-v0-address-lookup-table.html", t: "Why a v0 transaction needs a lookup table", d: "The 1,232-byte packet size and how lookup tables make room for more accounts." },
      { h: "/qa/solana-v0-loaded-addresses-index-mapping.html", t: "Mapping index 44 to the right account", d: "Static keys first, then writable and readonly lookup addresses in the order the message lists them." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-cannot-send-full-sol-balance-rent-exempt",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · wallets",
    question: "Why can't I send my whole SOL balance from Phantom or another wallet?",
    shortQ: "Wallets hold back a rent-exempt minimum, not a fee",
    title: "Why You Can't Send All Your SOL: Rent-Exempt Minimum | AutoCat",
    desc: "A SOL send must leave the wallet either empty or above its rent-exempt minimum — 329,600 lamports today. Phantom's Max still holds back the older 890,880.",
    keywords: "can't send all sol phantom, solana rent exempt minimum wallet 329600, 890880 lamports, insufficient funds solana send max, phantom max sol balance, rent-exempt minimum 0 bytes, solana wallet minimum balance, insufficient funds for rent",
    lede: "The balance says 2 SOL and the send fails, or Max quietly leaves a little behind. Neither is a fee. Solana will not let an account sit between 0 and its rent-exempt minimum, and clients carry their own idea of what that minimum is — which is why two numbers, 329,600 and 890,880 lamports, decide what you can actually send.",
    short: [
      { b: "A wallet must end empty or rent-exempt.", t: "The runtime rejects any transaction that leaves an account with lamports above zero but below its rent-exempt minimum; draining it to exactly 0 is allowed." },
      { b: "Today a 0-byte wallet needs 329,600 lamports.", t: "<code>getMinimumBalanceForRentExemption(0)</code> on mainnet answered 329,600 on 20 December 2026 — <code>(128 + 0) × 2,575</code> after SIMD-0437 step 3. The original figure was 890,880." },
      { b: "Phantom's Max still keeps 890,880 back.", t: "The browser extension's Max sends the balance minus the network fee (5,000 lamports) and minus the old 890,880 reserve, so about 0.00089 SOL stays in the wallet." }
    ],
    blocks: [
      {
        h: "Measured on mainnet today",
        p: [
          "The minimum is a multiplication the cluster will do for you. These three answers came from <code>getMinimumBalanceForRentExemption</code> on <code>api.mainnet-beta.solana.com</code> on 20 December 2026:"
        ],
        code: {
          lines: [
            "params [0]    -> 329600    wallet / system account (0 data bytes)",
            "params [82]   -> 540750    mint account (82 data bytes)",
            "params [165]  -> 754475    SPL token account (165 data bytes)",
            "",
            "329,600 / (128 + 0)   = 2,575 lamports per byte",
            "540,750 / (128 + 82)  = 2,575",
            "754,475 / (128 + 165) = 2,575"
          ]
        },
        after: [
          "The 128 bytes are the account's own metadata and are charged for every account, even one with no data. A wallet is the smallest account on Solana, which is why its minimum is the smallest number in the table."
        ]
      },
      {
        h: "The two numbers people see",
        table: {
          head: ["Account", "Data", "Charged bytes", "At 6,960 (before Sep 2026)", "At 2,575 (today)"],
          rows: [
            ["Wallet", "0 B", "128", "890,880", "329,600"],
            ["Mint", "82 B", "210", "1,461,600", "540,750"],
            ["Token account / ATA", "165 B", "293", "2,039,280", "754,475"]
          ]
        },
        after: [
          "Guides written before September 2026 quote the right column as if it were fixed: \"leave 0.00089 SOL in your wallet\" is 890,880 lamports, the original rate. SIMD-0437 lowered the rate in steps to 2,575 on 9 December 2026, so the chain now asks for 329,600. Both numbers are real — one is the rule today, the other is still in the clients."
        ]
      },
      {
        h: "Why Phantom's Max is short by more than the chain asks",
        p: [
          "Phantom is not taking a cut. Its browser extension (version 26.31.0, checked in October 2026) checks a send against the original 890,880 lamports rather than the current minimum, so <b>Max</b> sends your balance minus that amount and minus the network fee. The difference between the client's reserve and the chain's minimum — 561,280 lamports, 0.00056128 SOL — stays in your wallet, untouched, and the mobile app may differ from the extension."
        ],
        note: "The fee is separate and much smaller: 5,000 lamports per signature (0.000005 SOL), the base fee every Solana transaction pays. The reserve is not a fee and is not spent; it remains part of your balance."
      },
      {
        h: "The rule the runtime enforces",
        p: [
          "A transaction may leave an account at exactly 0 lamports, or at or above its rent-exempt minimum, but not in between. Break the rule and the simulation fails with the fee payer named as account (0):"
        ],
        code: {
          lines: [
            "\"Transaction results in an account (0) with insufficient funds for rent\"",
            "",
            "// allowed:   balance after the tx = 0",
            "// allowed:   balance after the tx >= 329,600  (for a 0-byte wallet)",
            "// rejected:  1 .. 329,599 lamports left behind",
            "",
            "// Phantom status screen shows the same failure as:",
            "// \"Insufficient funds for rent\""
          ]
        },
        after: [
          "Two everyday sends hit it: leaving a sliver in your own wallet, and sending a tiny amount to a brand-new address. A new account that has never held SOL must receive at least its minimum — 329,600 lamports today — or be left at zero; 0.0001 SOL to a fresh address fails on the same rule."
        ]
      },
      {
        h: "Getting the rest out",
        ul: [
          "<b>Empty the wallet with a hand-built transaction.</b> Draining to exactly 0 is allowed by the runtime: send <code>balance − 5,000 lamports</code> (the fee) and leave nothing. Wallets that reserve a minimum will not offer it, so it takes a small script or the CLI.",
          "<b>Close empty token accounts.</b> Each token account you no longer use holds its own deposit (754,475 lamports at today's rate, more if opened earlier). Closing it returns the whole balance to your wallet; the wallet minimum is unaffected.",
          "<b>Keep the 329,600 in place if you want the wallet to stay funded.</b> Leaving the minimum keeps the account rent-exempt without closing it; leaving 0 closes the account, and the address has to be funded to its minimum again before it can hold SOL.",
          "<b>Add a margin for priority fees.</b> A congested transaction can pay more than 5,000 lamports. Phantom's own guide suggests keeping about 0.02 SOL on Solana for fees, well above either reserve."
        ]
      }
    ],
    faq: [
      { q: "Is the rent-exempt minimum a fee?", a: "No. It is a refundable deposit that keeps the account on the network; nothing is deducted over time and it stays part of the balance. The only actual charge is the 5,000-lamport base fee per signature plus any priority fee." },
      { q: "Why does Phantom keep 0.00089 SOL when the network only needs 0.00033?", a: "The browser extension checks its sends against the original 890,880-lamport wallet minimum rather than today's 329,600. Its Max subtracts that reserve and the network fee, so the difference stays in your wallet. The chain would accept a send that left 329,600." },
      { q: "Can a Solana account be drained to exactly zero?", a: "Yes. The runtime accepts a transaction that leaves an account at 0 lamports; it only rejects the range between 0 and the rent-exempt minimum. Most wallet UIs refuse to build it, so emptying takes a transaction built by hand or the CLI." },
      { q: "Why did sending 0.0001 SOL to a new address fail?", a: "A brand-new account has no rent-exempt deposit yet. A transfer that leaves it with some lamports but fewer than 329,600 — the minimum for a 0-byte account today — is rejected as insufficient funds for rent. Send at least the minimum, or do not send to it at all." },
      { q: "Do I get the deposit back when I close a token account?", a: "Yes, the whole balance of the account goes to the destination you name, including the deposit. A token account opened at the old rate can return more than today's 754,475, because it was funded at the higher rate." }
    ],
    links: [
      { h: "/dev/lamports-rent.html", t: "SOL and rent calculator", d: "Convert lamports to SOL and check the rent-exempt minimum for a wallet, a mint or a token account." },
      { h: "/qa/solana-rent-2575-lamports-simd-0437.html", t: "Why rent is 754,475 lamports today", d: "The six rates of SIMD-0437, the date each step reached mainnet, and what an old account still holds." },
      { h: "/guides/solana-token-account-rent-and-closing.html", t: "Audit and reclaim token account rent", d: "Which accounts are worth closing, what closing returns, and how to price a hundred of them." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-token-metadata-missing-phantom-metaplex",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · token metadata",
    question: "Why does my Solana token show as \"Unknown\" with no name or logo in Phantom?",
    shortQ: "A token shows Unknown when its Metaplex metadata is missing or broken",
    title: "Token Shows \"Unknown\" in Phantom: Metaplex Metadata Fix",
    desc: "Phantom reads name and symbol from the Metaplex metadata PDA and the logo from the JSON at its uri. A missing account, dead URI or missing image field leaves Unknown.",
    keywords: "phantom token unknown, solana token no name no logo, metaplex metadata account, token metadata pda seeds, metadata uri json image, phantom token not showing, spl token metadata name symbol uri, token-2022 metadata extension, metadata account 679 bytes",
    lede: "Phantom can see the balance and still have nothing to call it. The name, symbol and logo come from one chain: a Metaplex metadata account derived from the mint, which holds the first two on-chain and a <code>uri</code> that must lead to a JSON file holding the third. Break any link and the wallet falls back to \"Unknown\".",
    short: [
      { b: "Name and symbol live in a PDA; the logo lives in a JSON file.", t: "The metadata account is derived from <code>[\"metadata\", program_id, mint]</code> and holds <code>name</code> (up to 32 bytes), <code>symbol</code> (10) and <code>uri</code> (200); the JSON at that URI holds the <code>image</code>." },
      { b: "Phantom reads on-chain fields first.", t: "If the metadata account exists, Phantom prefers its name and symbol over the JSON's and takes the logo from <code>image</code>; with no account and no legacy token-list entry, it shows <code>Unknown</code>." },
      { b: "A URI that returns HTML, an error or a picture is broken.", t: "The link must return JSON with <code>name</code>, <code>symbol</code> and <code>image</code>; a gateway error page or an image URL leaves the token named but logo-less." }
    ],
    blocks: [
      {
        h: "The lookup chain Phantom follows",
        p: [
          "Phantom's developer documentation lays out the order it checks, and each step is a place a token can lose its display:"
        ],
        ol: [
          "<b>The Metaplex Token Metadata account.</b> Phantom derives the metadata address from the mint and looks for name, symbol and <code>uri</code> there. The on-chain name and symbol win over whatever the JSON says.",
          "<b>The JSON at <code>uri</code>.</b> Phantom follows the link and reads the logo from <code>image</code>. The response has to be JSON, not an image, an HTML page or a timeout.",
          "<b>The Token-2022 metadata extension.</b> A Token-2022 mint can carry name, symbol and <code>uri</code> on the mint itself; Phantom reads them and still follows the <code>uri</code> for the logo.",
          "<b>The old Solana Labs token list.</b> If there is no metadata account, Phantom falls back to this list, which is deprecated and not open to new tokens. After that there is only <code>Unknown</code>."
        ],
        note: "Trust and safety is a separate filter on top: a token with perfect metadata can still be hidden or shown with a warning. Fixing metadata does not override that."
      },
      {
        h: "One real metadata account, decoded",
        p: [
          "The metadata account for BONK (mint <code>DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263</code>) was fetched with <code>getProgramAccounts</code> on the Token Metadata program <code>metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s</code>, filtering on the mint at offset 33. It returned one account:"
        ],
        code: {
          lines: [
            "pubkey   FDZZbyY9XGpL3CNKUZxLk3wFTTQYL3TkDiDzqxrizcPN",
            "owner    metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s",
            "space    679 bytes      lamports 2,078,025",
            "",
            "// recomputed in Node from [\"metadata\", programId, mint]:",
            "// PDA bump 250 -> FDZZbyY9XGpL3CNKUZxLk3wFTTQYL3TkDiDzqxrizcPN  (matches)",
            "",
            "key              4 (Metadata)",
            "name             \"Bonk\"",
            "symbol           \"Bonk\"",
            "uri              \"https://arweave.net/QPC6FYdUn-3V8ytFNuoCS85S2tHAuiDblh6u3CIZLsw\"",
            "sellerFeeBps     0",
            "creators         None",
            "primarySaleDone  true",
            "isMutable        true",
            "tokenStandard    2 (Fungible)"
          ]
        }
      },
      {
        h: "The byte layout at the front",
        p: [
          "The metadata account starts with fixed-size fields, then the three strings as a 4-byte little-endian length plus a padded buffer. The padding is part of the size, which is why a \"Bonk\" name still occupies 32 bytes:"
        ],
        table: {
          head: ["Offset", "Bytes", "Field"],
          rows: [
            ["0", "1", "key discriminant (<code>4</code> = Metadata)"],
            ["1", "32", "update authority"],
            ["33", "32", "mint"],
            ["65", "4", "name length (<code>u32</code> LE; here 32)"],
            ["69", "32", "name, zero-padded"],
            ["101", "4", "symbol length (here 10)"],
            ["105", "10", "symbol, zero-padded"],
            ["115", "4", "uri length (here 200)"],
            ["119", "200", "uri, zero-padded"],
            ["319", "2", "seller fee basis points (<code>u16</code> LE)"]
          ]
        },
        after: [
          "The fixed part ends at 319 (<code>65 + 4 + 32 + 4 + 10 + 4 + 200</code>). After it come the optional creators list, the two flags, the edition nonce, token standard, collection and uses, followed by zero padding to the 679-byte length. The 32-byte name and 10-byte symbol limits are enforced by the program at creation, not by the wallet."
        ]
      },
      {
        h: "The JSON at the URI",
        p: [
          "Following the <code>uri</code> on 20 December 2026 returned this, which is all a wallet needs to draw the token — the fields match the on-chain name and symbol and the <code>image</code> is a second Arweave URL:"
        ],
        code: {
          lines: [
            "{",
            "  \"name\": \"Bonk\",",
            "  \"symbol\": \"Bonk\",",
            "  \"image\": \"https://arweave.net/hQiPZOsRZXGXBJd_82PhVdlM_hACsT_q6wqwf5cSY7I\",",
            "  \"description\": \"The Official Bonk Inu token\",",
            "  \"creator\": { \"name\": \"DEXLAB MINTING LAB\", \"site\": \"https://www.dexlab.space\" }",
            "}"
          ]
        },
        note: "The Metaplex fungible standard also allows <code>properties.files</code> and <code>attributes</code>, but the fields Phantom requires are name, symbol and image. A JSON served as <code>text/html</code>, an HTML error page, or a URI that points straight at the PNG is the most common cause of a token that has a name but no logo."
      },
      {
        h: "What can and cannot be fixed",
        table: {
          head: ["What Phantom shows", "Where the chain breaks", "Who can fix it"],
          rows: [
            ["<code>Unknown</code>, no name", "No metadata account", "The mint authority, by creating metadata; impossible once mint authority is revoked"],
            ["Name, no logo", "URI empty, dead, or not JSON", "The update authority, by updating the URI"],
            ["Name from on-chain, different logo", "URI points at the wrong JSON", "The update authority"],
            ["Naming is right but the token is hidden", "Trust and safety filter", "Nobody by metadata; not a metadata fault"],
            ["Name and logo frozen wrong", "<code>isMutable: false</code>", "Nobody — locked metadata cannot be updated"]
          ]
        },
        after: [
          "The order matters for a new token: create the metadata account while you still hold mint authority, then revoke it. After the mint authority is revoked, a token that never had a metadata account cannot be given one, because the Metaplex program only accepts metadata creation from the current mint authority. Updating a URI after the fact needs the update authority and a mutable metadata account."
        ]
      },
      {
        h: "Checking any mint in one call",
        p: [
          "The filter is the mint at offset 33 (one key byte plus the 32-byte update authority). If the array comes back empty, no Metaplex metadata account exists for that mint:"
        ],
        code: {
          lines: [
            "curl https://api.mainnet-beta.solana.com -X POST -H 'content-type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getProgramAccounts\",\"params\":[",
            "    \"metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s\",",
            "    {\"encoding\":\"base64\",\"filters\":[{\"memcmp\":{\"offset\":33,",
            "      \"bytes\":\"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263\"}}]}]}'",
            "",
            "// result[0].account.data[0] -> base64 decode -> fields at the offsets above"
          ]
        },
        note: "The public endpoint limits <code>getProgramAccounts</code>; if it answers 429, call <code>getAccountInfo</code> on the PDA instead (seeds <code>[\"metadata\", programId, mint]</code>), which is a single-account read."
      }
    ],
    faq: [
      { q: "Why does Phantom show my token as Unknown?", a: "It means Phantom found no Metaplex metadata account for the mint and no entry in the deprecated Solana Labs token list, so it has a balance but no name, symbol or logo. The usual cause is a token minted without metadata; creating the account fixes it only while the mint authority is still held." },
      { q: "My token shows a name but no logo — is the metadata account missing?", a: "No: the name comes from the on-chain metadata account, so the account exists. The break is further down — the <code>uri</code> is empty, unreachable, returns HTML instead of JSON, or the JSON's <code>image</code> field is missing or dead. Only the update authority can change the URI." },
      { q: "Can I add metadata after revoking the mint authority?", a: "No. The Token Metadata program accepts the creation of a metadata account only from the current mint authority, so a token that never had one and whose mint authority is revoked cannot receive one. Create metadata first, then revoke." },
      { q: "How big can the name, symbol and URI be?", a: "The program caps them at 32 bytes for <code>name</code>, 10 bytes for <code>symbol</code> and 200 bytes for <code>uri</code>, each stored as a 4-byte length followed by a zero-padded buffer. The logo itself lives off-chain at the URI, not in the account." },
      { q: "Does Token-2022 work the same way?", a: "A Token-2022 mint can store name, symbol and URI in a metadata extension on the mint itself instead of a Metaplex account. Phantom reads those fields and still follows the URI for the image, so the JSON rules are identical." }
    ],
    links: [
      { h: "/scan/", t: "Read a token's on-chain state free", d: "Supply, authorities and holder distribution through public RPC in your browser — no wallet, no key, no sign-up." },
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority, defined", d: "Who may change a token's name, symbol or URI after launch — and why isMutable false ends it." },
      { h: "/qa/solana-mint-authority-revoked-check.html", t: "Check a mint authority without a wallet", d: "Read the mint's authority fields straight from the account to see whether metadata can still be created or changed." },
      { h: "/qa/solana-token-2022-account-type-byte-165.html", t: "Token-2022 metadata on the mint", d: "Why a Token-2022 account is longer than 165 bytes and where its extensions live." }
    ]
  }
];
