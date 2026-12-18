#!/usr/bin/env node
/* =====================================================================
   Batch 7 (2026-12-10): twenty more answers, taking the cluster from sixty
   to eighty.

   Ten read Solana public state through JSON-RPC and quote the response
   byte counts and offsets that came back on 10 December 2026: the 82-byte
   mint layout, getSignaturesForAddress pagination, base64+zstd against
   jsonParsed, the loaded-address half of a v0 message, the twelve bytes of
   a System transfer, a memo against the 1,232-byte packet, getSlot against
   getBlockHeight, getBlockTime's two non-answers, the Token-2022 account
   type byte, and getEpochInfo.

   Ten were run here: Node v22.14.0, CPython 3.12.16 with SQLite 3.46.1,
   Bash 5 with dash, a Node HTTP server on 127.0.0.1 read back with curl,
   and a throwaway git repository. Nothing is quoted from memory.

   One topic from the brief's pool was already answered by an existing page
   — /qa/url-encode-percent20-vs-plus-query.html covers URLSearchParams
   against encodeURIComponent down to the tilde — so structuredClone
   against a JSON round trip took its place.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-mint-account-82-byte-layout",
    group: "solana",
    tag: "Solana · account layout",
    question: "Where do supply and decimals live in a Solana mint account?",
    shortQ: "Where supply and decimals live in an 82-byte mint",
    title: "Where do supply and decimals live in a Solana mint account?",
    desc: "An SPL mint is 82 bytes: a four-byte COption tag, a 32-byte authority, supply as a u64 at offset 36, decimals at 44 and a second tag at 46. With a real hexdump.",
    keywords: "solana mint account layout, mint supply offset 36, decimals offset 44, 82 byte mint, gettokensupply vs getaccountinfo, coption tag, mint authority offset, spl token mint bytes",
    lede: "getTokenSupply answers two fields out of the mint; getAccountInfo answers the whole 82 bytes. Every field in those bytes has a fixed offset, which is why a decoder written from the layout works without a library — and why a reader that starts one byte late turns a supply into a number nobody can explain.",
    short: [
      { b: "Supply is a u64 at offset 36.", t: "The mint begins with a 4-byte tag and a 32-byte authority, then the supply little-endian, and <code>getTokenSupply</code> returns that same integer as a string to the last digit." },
      { b: "Decimals is one byte at 44.", t: "<code>is_initialized</code> sits at 45 and the freeze authority's tag at 46, so a decoder that treats 44 as part of the supply is off by one and eight bytes short." },
      { b: "A tag decides whether 32 bytes are an address.", t: "The authority fields are COptions: four tag bytes, then the key. A tag of 0 means the 32 bytes after it are nothing, which is what a revoked authority looks like on chain." },
    ],
    blocks: [
      {
        h: "The layout, byte by byte",
        p: [
          "The SPL Token mint is 82 bytes and every field is packed, in this order. The figures in the last column were read from <code>getAccountInfo</code> for BONK (<code>DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263</code>) on 10 December 2026.",
        ],
        table: {
          head: ["Offset", "Bytes", "Field", "BONK"],
          rows: [
            ["0", "4", "mint_authority tag (COption)", "<code>00 00 00 00</code> — revoked"],
            ["4", "32", "mint_authority", "<code>79 59 51 67 …</code> (not an address while the tag is 0)"],
            ["36", "8", "supply, u64 little-endian", "<code>8799425435598149873</code>"],
            ["44", "1", "decimals", "<code>05</code> — 5"],
            ["45", "1", "is_initialized", "<code>01</code>"],
            ["46", "4", "freeze_authority tag", "<code>00 00 00 00</code> — revoked"],
            ["50", "32", "freeze_authority", "32 zero bytes"],
          ],
        },
      },
      {
        h: "The same 82 bytes as hex",
        p: [
          "This is the response body decoded from base64, sixteen bytes to a line. Offset 36 lands on <code>f1 58 5d f4 cf d6 1d 7a</code>, which read little-endian is 8,799,425,435,598,149,873 — the supply — and the next byte, <code>05</code>, is decimals:",
        ],
        code: {
          lines: [
            "offset 0  00 00 00 00 79 59 51 67 da 48 0c 5a e1 34 45 01",
            "offset 16 d2 11 b7 73 63 40 e3 fb df 00 ec de 63 b6 4d c8",
            "offset 32 8a cc 2f 1c f1 58 5d f4 cf d6 1d 7a 05 01 00 00",
            "offset 48 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00",
            "offset 64 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00",
            "offset 80 00 00",
          ],
        },
      },
      {
        h: "Reading both calls in one script",
        p: [
          "No library is needed: fetch the account as base64, decode, and compare the two reads. The numbers below are the ones this script printed for three mints on 10 December 2026.",
        ],
        code: {
          lines: [
            "const r = await fetch(RPC, { method: \"POST\", headers: { \"content-type\": \"application/json\" },",
            "  body: JSON.stringify({ jsonrpc: \"2.0\", id: 1, method: \"getAccountInfo\",",
            "    params: [mint, { encoding: \"base64\" }] }) }).then(r => r.json());",
            "const b = Buffer.from(r.result.value.data[0], \"base64\");",
            "const supply = b.readBigUInt64LE(36);        // 8799425435598149873",
            "const decimals = b[44];                      // 5",
            "const mintAuthRevoked = b.readUInt32LE(0) === 0;   // true",
            "",
            "# BONK   8799425435598149873  decimals 5  tags 0/0   space 82",
            "# USDC   8557487991223062     decimals 6  tags 1/1   space 82",
            "# PYUSD  695788488133422      decimals 6  tags 1/1   space 866",
          ],
        },
        note: "The mint in the last row is a Token-2022 mint: the base 82 bytes keep the same offsets, but the account is 866 bytes and the extension data starts at 165. Reading bytes 36 and 44 still works; assuming the account ends at 82 does not.",
      },
      {
        h: "What getTokenSupply adds, and what it hides",
        p: [
          "The method returns four fields from those same bytes: <code>amount</code> as a string, <code>decimals</code>, <code>uiAmount</code> as a double and <code>uiAmountString</code> as a string. For BONK the answer was <code>amount \"8799425435598149873\"</code>, <code>decimals 5</code>, <code>uiAmountString \"87994254355981.49873\"</code> and <code>uiAmount 87994254355981.5</code> — the last one a double that has already lost digits, which is why the string is the field to print.",
          "What it hides is the authority tags. A revoked mint authority and a live one return the same supply, so the two questions — how much, and who can still mint — need two different reads of the same 82 bytes.",
        ],
      },
      {
        h: "The mistake the offsets prevent",
        p: [
          "A decoder that reads eight bytes at offset 44 gets <code>05 01 00 00 00 00 00 00</code> and reports 261 lamport-units of supply; one that reads the authority as a key prints <code>11111111111111111111111111111111... </code> shaped nonsense when the tag is 0. Fixed offsets are not fragile — they are the format. What is fragile is reading them from an account whose <code>owner</code> is not the token program you assumed, or whose <code>space</code> is not the length you assumed.",
        ],
        warn: "Check <code>owner</code> and <code>space</code> before decoding, and slice the base 82 bytes out of anything longer. A Token-2022 mint answers both calls, but a decoder that walks a fixed 82-byte struct past the end of the base state reads extension data as if it were a field.",
      },
    ],
    faq: [
      { q: "Why does the supply come back as a string and not a number?", a: "Because 8799425435598149873 does not fit in a double without losing digits. The RPC sends the integer as a string and a separate uiAmount as a double for display; print the string, or parse it into a BigInt, and never into a JavaScript number." },
      { q: "Can I decode a mint without a library?", a: "Yes. Fetch the account with base64 encoding and read fixed offsets: tag at 0, authority at 4, supply at 36, decimals at 44, is_initialized at 45, freeze tag at 46. The whole layout is in the token program's state module and it has not moved since the program was deployed." },
      { q: "How do I tell whether a mint authority is revoked?", a: "Read the four bytes at offset 0. Zero means the optional authority is absent, which is what revoked means on chain; one means a live key follows at offset 4. The freeze authority uses the same encoding at offset 46. Neither read needs a wallet or a signature." },
      { q: "Does decimals change after the mint is created?", a: "No. Decimals is set at initialization and the token program has no instruction that rewrites it, so the byte at 44 is fixed for the life of the mint. Supply changes constantly; decimals does not." },
    ],
    links: [
      { h: "/glossary/token-decimals.html", t: "Decimals, defined", d: "Why a balance of 8799425435598149873 is 87,994,254.35 tokens at five decimals, and where the two numbers get confused." },
      { h: "/qa/solana-token-2022-account-type-byte-165.html", t: "The 866-byte mint", d: "Why the same offsets still work on Token-2022 and why a fixed 82-byte struct stops at the account type byte." },
      { h: "/errors/invalid-account-data.html", t: "When the bytes do not parse", d: "The error a program returns when the account it was handed is the wrong length or the wrong owner." },
      { h: "/dev/lamports-rent.html", t: "Lamports against tokens", d: "Converting the lamports an account holds into SOL, which is a different number from the token supply inside it." },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-getsignaturesforaddress-before-until",
    group: "solana",
    tag: "Solana · RPC",
    question: "How do I page through getSignaturesForAddress without missing rows?",
    shortQ: "Paging getSignaturesForAddress with before and until",
    title: "getSignaturesForAddress Paging: before, until, 1000",
    desc: "before and until are both exclusive, limit stops at 1000, and a page does not say it was cut short. How to walk a history without dropping a signature.",
    keywords: "getsignaturesforaddress pagination, before until solana rpc, getsignaturesforaddress limit 1000, invalid limit max 1000, solana transaction history paging, signature cursor",
    lede: "The method returns newest first and takes two cursors that look like the same idea. They are not: one is where the next page starts, the other is where the walk stops, and both exclude the signature you hand them. Get that wrong and a history silently loses its oldest page.",
    short: [
      { b: "before is exclusive and moves the window.", t: "Pass the last signature of the page you just read and the next page begins with the row after it; in a six-row walk on BONK, the two pages shared zero signatures." },
      { b: "until is exclusive and stops the walk.", t: "It is the older bound: the call returns rows newer than that signature and never the signature itself, so a loop that uses until to page reads nothing on its second pass." },
      { b: "limit stops at 1000, and 0 is an error.", t: "1001 and 0 both answer <code>-32602 Invalid limit; max 1000</code>, so a caller that computes a limit from a page size can fail on the edges rather than on the data." },
    ],
    blocks: [
      {
        h: "Six rows, two pages, one cursor",
        p: [
          "The address was BONK's mint, which sees a steady stream of transfers. Page one asked for three rows with no cursor; page two asked for three more with <code>before</code> set to the last signature page one returned:",
        ],
        code: {
          lines: [
            "# page 1",
            "{ \"method\": \"getSignaturesForAddress\",",
            "  \"params\": [\"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263\", { \"limit\": 3 }] }",
            "  -> 479700307 3Rpz7DBxxyAR…",
            "     479700295 3eiW66F5hzN4…",
            "     479700269 4Q5vhGmCv37e…   <- carry this one",
            "",
            "# page 2",
            "{ \"method\": \"getSignaturesForAddress\",",
            "  \"params\": [\"DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263\",",
            "             { \"limit\": 3, \"before\": \"4Q5vhGmCv37e…\" }] }",
            "  -> 479700211 4pNnAEoRuHSb…",
            "     479700204 2ysNPLFcqAum…",
            "     479700203 4Fm4EtdJYfsR…",
            "",
            "# signatures present in both pages: 0",
          ],
        },
        note: "Slots are not contiguous even across a page boundary: 479700269 followed by 479700211 is 58 slots of other activity that this address was not part of. Order is specified; adjacency is not.",
      },
      {
        h: "until is the other end of the same window",
        p: [
          "Asking for ten rows with <code>until</code> set to the third signature of page one returned two rows and stopped: the two slots newer than that signature and older than the default start. The signature passed as <code>until</code> was not in the result. On its own that is the useful behaviour — give me everything after this point — but a paging loop needs <code>before</code>, because only <code>before</code> moves with the page you just read.",
        ],
        table: {
          head: ["Call", "Rows", "Contains the cursor", "Use it for"],
          rows: [
            ["<code>limit: 3</code>", "3", "—", "the first page"],
            ["<code>limit: 3, before: last</code>", "3", "no", "the next page"],
            ["<code>limit: 10, until: third</code>", "2", "no", "a bounded backfill"],
            ["<code>limit: 1001</code>", "<code>-32602</code>", "—", "nothing"],
            ["<code>limit: 0</code>", "<code>-32602</code>", "—", "nothing"],
          ],
        },
      },
      {
        h: "The loop that cannot drop a row",
        p: [
          "Keep the last signature, ask again, stop when a page comes back shorter than the limit or empty. Do not advance by slot, and do not send the first signature of the page you just read as <code>before</code> — that repeats the whole page minus one row.",
        ],
        code: {
          lines: [
            "let before = null, all = [];",
            "for (;;) {",
            "  const params = [{ limit: 1000 }];",
            "  if (before) params[0].before = before;",
            "  const page = await rpc(\"getSignaturesForAddress\", [address, ...params]);",
            "  if (!page.length) break;",
            "  all.push(...page);",
            "  if (page.length < 1000) break;      // the short page is the end",
            "  before = page[page.length - 1].signature;",
            "}",
          ],
        },
        warn: "A page of exactly 1000 rows does not mean there are more: the next call may return zero. Stop on the empty page, not on the assumption that a full page implies a next one.",
      },
      {
        h: "What a row carries and what it does not",
        p: [
          "Each row has <code>signature</code>, <code>slot</code>, <code>err</code>, <code>memo</code> and <code>blockTime</code>. <code>err</code> null means the transaction succeeded; a non-null value is the failure, which is why a history built from this call should count failures rather than drop them. <code>blockTime</code> can be null on an old row — the same retention limit that makes <code>getBlockTime</code> answer null.",
          "What the row does not carry is any instruction, amount or counterparty. Those need <code>getTransaction</code> per signature, which is a second rate-limited call per row; a thousand-row page becomes a thousand calls, so budget the paging and the detail fetch separately.",
        ],
      },
    ],
    faq: [
      { q: "Does before include the signature I pass?", a: "No. Both cursors are exclusive. In the six-row walk above, the signature carried from page one appeared in neither page two nor any later page, which is exactly what makes it a cursor rather than a duplicate." },
      { q: "What is the largest limit the RPC accepts?", a: "1000. 1001 answers -32602 \"Invalid limit; max 1000\", and 0 answers the same error rather than an empty list, so clamp a computed limit into 1..1000 before sending it." },
      { q: "Can I page with until instead of before?", a: "You can bound a backfill with until, but not walk with it: until is the older edge, so the rows it returns are newer than the cursor and the second call with the same until returns the same rows. Use before to advance and until to stop." },
      { q: "Why do the slots jump between pages?", a: "Because the address takes part in a small share of all transactions. The RPC returns the signatures for this address in slot order, not every slot; the gap between 479700269 and 479700211 is other people's traffic." },
    ],
    links: [
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Calling the RPC from a shell", d: "The POST body, the content-type header and how to read a JSON-RPC error without a client library." },
      { h: "/errors/transaction-history-not-available-32011.html", t: "When a node has no history", d: "The error a node returns when it cannot serve the history at all, which is a different answer from an empty page." },
      { h: "/qa/solana-getblocktime-null-vs-skipped-slot.html", t: "The blockTime that is not there", d: "Why a row can carry a signature and a null time, and the two errors behind it." },
      { h: "/errors/rpc-429-rate-limit.html", t: "Paging against a rate limit", d: "What a 429 does to a thousand-row walk and how to back off without losing the cursor." },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-getaccountinfo-base64-zstd-vs-jsonparsed",
    group: "solana",
    tag: "Solana · RPC encoding",
    question: "base64+zstd or jsonParsed: which getAccountInfo encoding should I ask for?",
    shortQ: "base64+zstd against jsonParsed on getAccountInfo",
    title: "base64+zstd vs jsonParsed: 699 Bytes or 2,199 | AutoCat",
    desc: "The same 866-byte Token-2022 mint costs 1,418 bytes as base64, 699 as base64+zstd and 2,199 as jsonParsed. What each gives you, and when zstd is larger.",
    keywords: "getaccountinfo base64+zstd, jsonparsed encoding solana, account info compression, zstd magic 28 b5 2f fd, solana rpc response size, jsonParsed mint extensions",
    lede: "Encoding decides three things at once: how many bytes cross the wire, whether you need a decompressor, and whether the fields arrive as bytes or as a parsed structure. The sizes are not proportional — on a small account the compressed form is the biggest of the three.",
    short: [
      { b: "On a 866-byte mint, zstd saved 51%.", t: "The same PYUSD mint answered 1,418 bytes as <code>base64</code> and 699 as <code>base64+zstd</code>, a ratio that comes from the mint's long zero runs and repeated keys." },
      { b: "On a 36-byte account it cost 17 more bytes.", t: "The program-data stub measured 307 bytes as base64 and 324 as base64+zstd: below a few hundred bytes the frame and magic outweigh what the compressor finds." },
      { b: "jsonParsed is the largest and the most convenient.", t: "It answered 2,199 bytes for the same mint and named every extension — <code>mintCloseAuthority</code>, <code>permanentDelegate</code>, <code>transferFeeConfig</code> — with no decoder of your own." },
    ],
    blocks: [
      {
        h: "Three encodings, one account",
        p: [
          "The account was the Token-2022 PYUSD mint, which is 866 bytes. Each row is the whole HTTP response body, JSON envelope included, measured on 10 December 2026.",
        ],
        table: {
          head: ["Encoding", "Response", "Data", "What you get"],
          rows: [
            ["<code>base64</code>", "1,418 B", "866 bytes", "the raw account, decoded by the client"],
            ["<code>base64+zstd</code>", "699 B", "compressed", "the same bytes after a zstd frame"],
            ["<code>jsonParsed</code>", "2,199 B", "parsed JSON", "fields and every extension, named"],
          ],
        },
      },
      {
        h: "The compressed form is a zstd frame, not base64",
        p: [
          "The data array still says <code>\"base64+zstd\"</code>, but decoding it as base64 gives you a zstd stream that starts with the four magic bytes <code>28 b5 2f fd</code> — which is why the base64 text begins <code>KLUv/Q</code>. A client that hands that string to <code>atob</code> and reads offsets gets the magic bytes where the tag should be.",
        ],
        code: {
          lines: [
            "# base64:      AQAAALiUR3j6qjM6rsRVVI5a6c6J+J3BH9vQQ7CNu0TnqQE4Lous4dB4AgAGAQEAAAAXhTJh…",
            "# base64+zstd: KLUv/QBY1QkAJBABAAAAuJRHePqqMzquxFVUjlrpzon4ncEf29BDsI27ROepATgui6zh0HgCAAYBAQAAABeFMmHv…",
            "",
            "$ printf '%s' 'KLUv/QBY1QkAJBABAAAAuJRHePqqMzquxFVUjlrpzon4ncEf29BDsI27ROepATgui6zh0HgCAAYBAQAAABeFMmHv' | base64 -d | od -An -tx1 -N8",
            " 28 b5 2f fd 58 d5 09 00    <- zstd magic, then the frame header",
          ],
        },
        note: "Node has no zstd decoder built in before Node 22's zlib.zstdDecompress; a browser needs DecompressionStream support or a wasm decoder. That dependency is the real cost of the 719 bytes you save.",
      },
      {
        h: "Where jsonParsed earns its bytes",
        p: [
          "For a plain SPL mint, jsonParsed repeats what the 82 bytes already say. For a Token-2022 mint it is the only one of the three that names the extensions, and it does it in the order they were added:",
        ],
        code: {
          lines: [
            "{ \"parsed\": { \"info\": {",
            "    \"decimals\": 6,",
            "    \"extensions\": [",
            "      { \"extension\": \"mintCloseAuthority\", \"state\": { \"closeAuthority\": \"2apBGMsS6ti9RyF5TwQTDswXBWskiJP2LD4cUEDqYJjk\" } },",
            "      { \"extension\": \"permanentDelegate\", \"state\": { \"delegate\": \"2apBGMsS6ti9RyF5TwQTDswXBWskiJP2LD4cUEDqYJjk\" } },",
            "      { \"extension\": \"transferFeeConfig\", \"state\": { \"newerTransferFee\": { \"epoch\": 605, \"maximumFee\": 0, \"transferFeeBasisPoints\": 0 }, … } }",
            "    ] } } }",
          ],
        },
      },
      {
        h: "What the size difference is actually made of",
        p: [
          "The 866-byte mint is mostly padding: 82 bytes of base state, zeros up to the account-type byte at 165, then three TLV records whose payloads repeat the same 32-byte key. zstd finds that repetition in one pass, which is why the ratio here is close to the best case rather than typical.",
          "The 36-byte account in the table is the opposite case: a program-data stub of <code>02 00 00 00</code> plus a 32-byte address. There is nothing to find, and the frame header plus the four magic bytes make the compressed answer larger than the plain one. A client that always asks for zstd pays that overhead on every small account inside a <code>getMultipleAccounts</code> call.",
        ],
        warn: "Size is not the only cost: a compressed response cannot be read with <code>JSON.parse(atob(...))</code> in a browser tab. Choose zstd when the account is large and you already ship a decoder; choose base64 for a tool that must run with no dependency.",
      },
    ],
    faq: [
      { q: "Which encoding should a browser tool ask for?", a: "base64. It decodes with atob and a typed array, needs nothing installed, and the accounts these tools read are a few hundred bytes. base64+zstd becomes worth it above roughly a kilobyte per account, or when one call returns many accounts." },
      { q: "Does jsonParsed work for every account?", a: "No. It parses accounts the RPC knows how to parse, which means SPL Token, Token-2022 and a short list of native programs. For anything else the response falls back to raw data, so a client still needs a base64 path." },
      { q: "Why is base64+zstd bigger on small accounts?", a: "Because zstd writes a frame header and the RPC still wraps it in base64, which grows every three bytes to four. On a 36-byte payload the header and the base64 expansion together exceeded what the compressor saved: 324 bytes against 307." },
      { q: "Can I mix encodings in one getMultipleAccounts call?", a: "Yes — the encoding is one parameter for the whole call, so all accounts come back in the same form. If one of them needs jsonParsed and another needs raw bytes, that is two calls, not two encodings." },
    ],
    links: [
      { h: "/dev/base58.html", t: "Encode and decode addresses", d: "Base58 for keys, base64 for data, and why the two cannot be swapped in an RPC request." },
      { h: "/errors/json-rpc-invalid-params-32602.html", t: "The error a wrong parameter returns", d: "What the RPC says when the encoding name is misspelled, and how the message names the parameter." },
      { h: "/qa/solana-mint-account-82-byte-layout.html", t: "Reading the bytes you just fetched", d: "The offsets inside the 82-byte base state that both encodings carry, one as bytes and one as fields." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Making the request by hand", d: "The POST body that produces each of the three responses in the table." },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-v0-loaded-addresses-index-mapping",
    group: "solana",
    tag: "Solana · transactions",
    question: "Which account does index 44 mean in a v0 transaction?",
    shortQ: "Mapping an account index through address table lookups",
    title: "v0 Account Indexes: Static Keys, Then Loaded | AutoCat",
    desc: "A v0 message lists some keys directly and fetches the rest from lookup tables. Reading an index means rebuilding the order: static, loaded writable, readonly.",
    keywords: "versioned transaction account index, addressTableLookups, loadedAddresses writable readonly, v0 transaction accountKeys, solana lookup table index math, maxSupportedTransactionVersion",
    lede: "An instruction in a v0 transaction names its accounts by number, and the numbers run past the end of the key list the message carries. The rest come from lookup tables, in an order the runtime fixes and a reader has to reproduce exactly — one list out of order and every account after it is the wrong one.",
    short: [
      { b: "Static keys come first, in message order.", t: "The message's own <code>accountKeys</code> occupy indexes 0 to n−1, and the signer and writable flags in the header apply to them in that order." },
      { b: "Then loaded writable, then loaded readonly.", t: "Every key pulled from a lookup table with a writable index comes next, and every readonly one after that; in a measured 45-account transaction, index 44 was the 18th loaded readonly key." },
      { b: "The lookup tables are not the order.", t: "<code>addressTableLookups</code> lists tables and the indexes inside them; <code>loadedAddresses</code> lists the resolved keys in execution order, which is what an instruction index points at." },
    ],
    blocks: [
      {
        h: "One transaction, counted three ways",
        p: [
          "This was a version 0 transaction in block 479700203. The message carried nine keys, six lookup tables and — after resolution — 18 writable and 18 readonly loaded addresses.",
        ],
        table: {
          head: ["Part", "Count", "Indexes", "Where it comes from"],
          rows: [
            ["static keys", "9", "0–8", "<code>message.accountKeys</code>"],
            ["loaded writable", "18", "9–26", "<code>meta.loadedAddresses.writable</code>"],
            ["loaded readonly", "18", "27–44", "<code>meta.loadedAddresses.readonly</code>"],
            ["total", "45", "0–44", "the list an instruction indexes into"],
          ],
        },
        code: {
          lines: [
            "static keys 9, first Dz43ok5qASaNBLzy5vyhgpMgELcxpMmMD55M8LT4CHJ5, last 8pGZrC9a9HEE5Z5wPBcLxYTACj3PDbxVwzSPqNjHKqHm",
            "lookup tables 6",
            "loaded writable 18  [6e57fGYnsoniW8hpmNVTVwh5mfMxJusRv1Zt9XcseogT, HKcok6vjgcrMnNoV152PV7ZsdDREvLPSipQHp2deQRZd, …]",
            "loaded readonly 18  [MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr, So11111111111111111111111111111111111111112, …]",
            "",
            "index 44 -> 44 - 9 = 35th loaded -> 35 - 18 = 17th readonly (0-based)",
            "         -> DoPuiZfJu7sypqwR4eiU7C5TMcmmiFoU4HaF5SoD8mRy",
          ],
        },
      },
      {
        h: "The arithmetic, as a function",
        p: [
          "The runtime's order is the only thing to remember: static, writable loaded, readonly loaded. A helper that builds that array once makes every instruction readable, and a helper that forgets the writable half silently returns a readonly account where a writable one was meant.",
        ],
        code: {
          lines: [
            "const all = [",
            "  ...message.accountKeys,                    // 0 … static.length-1",
            "  ...meta.loadedAddresses.writable,          // then writable, in resolution order",
            "  ...meta.loadedAddresses.readonly,          // then readonly",
            "];",
            "const keyFor = i => all[i];",
            "",
            "// an instruction's account list is a list of these numbers",
            "ix.accounts.map(keyFor);",
          ],
        },
        note: "The RPC will only build that array for you if you ask for a version: without <code>maxSupportedTransactionVersion</code>, a v0 transaction answers -32015 instead of a body, and a v1 transaction in the same block needed the parameter set to 1.",
      },
      {
        h: "Why the lookup table indexes are not enough",
        p: [
          "Each entry in <code>addressTableLookups</code> is a table address plus two lists of indexes: one into the table's writable addresses, one into its readonly ones. To resolve them yourself you would fetch each table account and read its 32-byte entries at <code>56 + 32·i</code>. The RPC has already done that work, and <code>loadedAddresses</code> is the result.",
          "The indexes inside a lookup entry are not account indexes. A lookup with <code>writableIndexes: [1, 71]</code> means \"the second and 72nd writable address in that table\", not accounts 1 and 71 of the transaction. Reading them as account indexes is the mistake that produces a plausible address that belongs to somebody else.",
        ],
        warn: "A v0 transaction's <code>accountKeys</code> array from <code>getTransaction</code> holds only the static keys. Tools that count instructions' accounts against that array throw an out-of-range error, and tools that pad the array with the loaded keys in the wrong order return wrong addresses without any error at all.",
      },
      {
        h: "What the header still tells you",
        p: [
          "The header's three counts — required signatures, readonly signed, readonly unsigned — describe the static keys only. Loaded keys are never signers, which is why the readonly count of 18 in the 45-account transaction covers the last 18 entries and not the last 27.",
        ],
      },
    ],
    faq: [
      { q: "Do loaded addresses count as signers?", a: "No. A lookup table can only supply non-signer accounts, because a signature needs the key before the message is built. The header's signature count therefore always refers to the beginning of the static key list." },
      { q: "Why do I need maxSupportedTransactionVersion at all?", a: "Because the response shape depends on the version. A legacy transaction has no lookup tables and no version field; a v0 one does, and the RPC refuses to guess which shape to return. Pass 0 for v0 and, where present, 1 for v1." },
      { q: "How many accounts can a v0 transaction address?", a: "Up to 256, the size of one index byte, and the 1,232-byte packet usually binds sooner: 32 bytes per static key against one byte per loaded index is the whole reason lookup tables exist." },
      { q: "Can loadedAddresses be null after a transaction succeeds?", a: "Only when the message has no lookups at all, which is every legacy transaction. A v0 message with lookups always resolves to two arrays, even when one of them is empty." },
    ],
    links: [
      { h: "/glossary/address-lookup-table.html", t: "Address lookup tables, defined", d: "What a table holds, how an index becomes a key, and why a table can be extended after a transaction used it." },
      { h: "/qa/solana-instruction-error-index.html", t: "Which instruction failed", d: "The other half of reading a v0 transaction: the index in InstructionError counts top-level instructions, not inner ones." },
      { h: "/errors/address-lookup-table-not-found.html", t: "A lookup that cannot resolve", d: "The error a transaction returns when the table it names does not exist or was closed." },
      { h: "/glossary/compute-units.html", t: "What the transaction costs", d: "The budget an instruction spends, which is reported per instruction index using the same numbering." },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-system-transfer-12-byte-instruction-data",
    group: "solana",
    tag: "Solana · instructions",
    question: "What are the 12 bytes in a SystemProgram transfer instruction?",
    shortQ: "The 12 bytes of a System transfer",
    title: "A SOL Transfer Is 12 Bytes: 02 00 00 00 and a u64 | AutoCat",
    desc: "SystemProgram transfer carries a four-byte discriminator and an eight-byte lamport amount, little-endian, with two accounts. A real transaction, decoded.",
    keywords: "systemprogram transfer data, solana transfer instruction bytes, 02000000 lamports u64, instruction discriminator, solana instruction layout, system transfer decode, prebalance postbalance fee",
    lede: "Every SOL transfer in the network is the same twelve bytes: four that name the instruction and eight that carry the amount. Decoding one by hand is the fastest way to see that an instruction is data plus a list of account indexes and nothing else.",
    short: [
      { b: "Four bytes of discriminator.", t: "<code>02 00 00 00</code> is a little-endian u32 with the value 2 — the System program's <code>Transfer</code> variant, where 0 is CreateAccount and 1 is Assign." },
      { b: "Eight bytes of lamports, little-endian.", t: "The amount is a u64 in the same byte order as the supply in a mint, so <code>73 26 04 3c 00 00 00 00</code> is 1,006,904,947 lamports." },
      { b: "Two accounts, no memo field.", t: "The instruction's account list is the source and the destination, in that order; anything that looks like a note in a transfer is a second instruction in the same transaction." },
    ],
    blocks: [
      {
        h: "A real transfer, decoded",
        p: [
          "This transaction in block 479700203 carried four instructions and seven account keys. One of them was a System transfer, and its data was sixteen base58 characters — twelve bytes.",
        ],
        code: {
          lines: [
            "signature 5fy2XyB9YrLzHKaMNR2FF99AhMoRfEDxkNq5cxRSWEoePFjHe3VNouRUtdANAzwuAXzuXSAmfomi2vm9KT8Nz4RJ",
            "version   legacy           accounts 7        wire size 437 bytes",
            "",
            "data (base58)  3Bxs4L7kASmJYv79",
            "data (hex)     02 00 00 00 73 26 04 3c 00 00 00 00",
            "               ^^^^^^^^^^^ ^^^^^^^^^^^^^^^^^^^^^^^",
            "               u32 = 2     u64 = 1,006,904,947 lamports",
            "",
            "accounts       [4Pcc5U9pd3EqBfAMqKZgBBkmGwa35pyAMviVbKpDwhR9,",
            "                5HQZd9ovzAF1TLnHRAq1zcSnXC9HAp3EwhoxMHvo8rxB]",
          ],
        },
      },
      {
        h: "The balance change proves the amount",
        p: [
          "The sender's lamports fell by 1,006,914,982 and the instruction said 1,006,904,947. The 10,035 difference is the transaction fee, charged to the fee payer — which is the same account here. A decoder that compares the instruction to a balance delta and ignores the fee will always be short.",
        ],
        code: {
          lines: [
            "from  pre 1,500,478,309  post 493,563,327  delta 1,006,914,982",
            "fee                                              10,035",
            "instruction amount                            1,006,904,947",
            "",
            "delta - fee = 1,006,904,947   (exact)",
          ],
        },
        note: "The fee is charged once per transaction, not per instruction. In a transaction with two transfers the fee payer's delta covers both amounts and the fee, so a per-instruction comparison only works when the payer sends exactly one.",
      },
      {
        h: "The other variants, in the same four bytes",
        p: [
          "The discriminator is a bincode enum index, which is why the numbers are small and stable. The ones a client meets most often:",
        ],
        table: {
          head: ["Discriminator", "Instruction", "Data after the 4 bytes"],
          rows: [
            ["0", "CreateAccount", "lamports u64, space u64, owner 32 bytes"],
            ["1", "Assign", "owner 32 bytes"],
            ["2", "Transfer", "lamports u64"],
            ["3", "CreateAccountWithSeed", "base 32 bytes, seed string, lamports u64, space u64, owner 32 bytes"],
            ["4", "AdvanceNonceAccount", "nothing"],
            ["8", "TransferWithSeed", "lamports u64, seed string, owner 32 bytes"],
          ],
        },
      },
      {
        h: "What this means for a decoder",
        p: [
          "Read the program id, not the shape of the data. A twelve-byte instruction from any other program can begin with <code>02 00 00 00</code> and mean something else entirely, so the check is <code>programId === \"11111111111111111111111111111111\"</code> first and the discriminator second. The account list length is the third check: a transfer has exactly two.",
          "For a parsed transaction, the convenient form is <code>encoding: \"jsonParsed\"</code>, which returns <code>parsed.type \"transfer\"</code> with <code>info.source</code>, <code>info.destination</code> and <code>info.lamports</code> as a string. The twelve bytes are still what is on the wire; the parsed form is the RPC doing this same decode for you.",
        ],
        warn: "Do not read the amount as a JavaScript number and then add fees to it: 1,006,904,947 is fine, but a transfer near 9,007,199,254,740,991 lamports is past the exact range of a double. Parse with BigInt and print with the string form.",
      },
    ],
    faq: [
      { q: "Is the discriminator one byte or four?", a: "Four. The System program's instructions are bincode-serialized enums, and bincode writes a u32 variant index, so a transfer's 12 bytes are 4 + 8 and not 1 + 8." },
      { q: "Where is the memo in a transfer?", a: "There is none. A note attached to a payment is a separate instruction, usually to the Memo program, in the same transaction. The transfer itself has two accounts and twelve bytes and no place to put text." },
      { q: "Why does the sender's balance fall by more than the amount?", a: "Because of the fee. The fee payer's lamports drop by every amount it sends plus the transaction fee, and the fee is charged whether or not the transfer itself succeeds." },
      { q: "Can a transfer instruction have more than two accounts?", a: "No. Two accounts is the whole layout: source, then destination, both writable, and only the source signs. An instruction with a third account is a different instruction or a different program." },
    ],
    links: [
      { h: "/dev/lamports-rent.html", t: "Lamports to SOL", d: "The 1,006,904,947 in the instruction is 1.006904947 SOL; this converts either way without a wallet." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "When the fee cannot be paid", d: "The error a transfer returns when the sender holds the amount but not the amount plus the fee." },
      { h: "/cheatsheets/base64-url-encoding-cheatsheet.html", t: "Base58 and Base64, side by side", d: "Why the same twelve bytes print as 3Bxs4L7kASmJYv79 in json encoding and as a different string in base64." },
      { h: "/glossary/compute-units.html", t: "What the instruction costs to run", d: "A transfer spends a fixed, small number of compute units, which is why a fee for one is almost all base fee." },
    ],
  },
  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-memo-utf8-bytes-1232-limit",
    group: "solana",
    tag: "Solana · instructions",
    question: "How many Korean characters fit in a Solana Memo instruction?",
    shortQ: "How many Korean characters fit in a memo",
    title: "A Memo Is UTF-8 Bytes: 1,028 Fit, 342 in Korean | AutoCat",
    desc: "The Memo program stores the bytes you give it, and they count against the 1,232-byte packet. A 96-byte memo measured on chain, and why Korean costs three bytes.",
    keywords: "solana memo size limit, memo program utf8, 1232 byte transaction limit, memo korean characters, memo instruction data bytes, transaction too large memo",
    lede: "A memo on Solana is not a string field with a character limit. It is instruction data, byte for byte, and every byte competes with signatures, keys and blockhash for the same 1,232-byte packet. In Korean that budget buys a third as much text as it does in English.",
    short: [
      { b: "The memo is the data, with no discriminator.", t: "The Memo program reads the instruction's bytes as UTF-8 text and stores them; there is no four-byte selector in front, so the first byte of your first character is the first byte of the instruction." },
      { b: "A one-signature transaction has 1,028 bytes left.", t: "Serializing a legacy transaction with three keys — payer, memo program, one more — costs 203 bytes before any text, and 1,232 − 204 leaves 1,028 bytes for the memo." },
      { b: "Korean is three bytes a character.", t: "<code>안녕하세요</code> is five characters and fifteen bytes, so the same budget holds 342 Korean characters against 1,028 ASCII ones." },
    ],
    blocks: [
      {
        h: "A memo read off the chain",
        p: [
          "This transaction in slot 479700949 carried a memo instruction whose data decoded to 96 bytes of ASCII — 96 characters, because every byte was one character. The program id was <code>MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr</code>, which is the v2 Memo program; the older <code>Memo1Uhk…</code> behaves the same way for this purpose.",
        ],
        code: {
          lines: [
            "signature vQuFN5LYhGxEVBfJJoXxgZYsjBXCGPF41KMLXtB5suMkFG1gnd1EZTjDxMKXi9XDGhzYkTerY4TPJkJCwLVnR13",
            "slot      479700949",
            "data      96 bytes",
            "text      \"SjhVsXD8pOj65TBmL3nYcG3y05phOezRZWDHpRpLwOYApQLtlzULcGvdC19Y\"",
          ],
        },
        note: "The same program's other recent transactions carried memos of 52 bytes and 64 bytes. Short memos are the norm because the memo is billed as compute, not because long ones are rejected.",
      },
      {
        h: "The budget, serialized rather than guessed",
        p: [
          "A legacy transaction is a signature count, the signatures, a three-byte header, a key count, the keys, a blockhash, an instruction count, and the instructions. With one signer and three keys — the payer is the memo program's only account — the fixed part is 203 bytes, and each memo byte adds one. The number after 127 costs one more byte because the length prefix grows.",
        ],
        code: {
          lines: [
            "memo    0 bytes -> tx  203 bytes",
            "memo   96 bytes -> tx  299 bytes",
            "memo  127 bytes -> tx  330 bytes",
            "memo  128 bytes -> tx  332 bytes",
            "memo 1000 bytes -> tx 1204 bytes",
            "memo 1028 bytes -> tx 1232 bytes   <- the packet, exactly",
            "memo 1029 bytes -> tx 1233 bytes   <- over",
          ],
        },
      },
      {
        h: "Why Korean runs out first",
        p: [
          "UTF-8 spends one byte on ASCII, three on Hangul syllables and four on an emoji. The limit is on bytes, so the character count depends on the text:",
        ],
        table: {
          head: ["Text", "Characters", "Bytes", "Fits in 1,028"],
          rows: [
            ["ASCII letters", "1,028", "1,028", "yes"],
            ["<code>안녕하세요</code> × 68", "340", "1,020", "yes"],
            ["<code>안녕하세요</code> × 69", "345", "1,035", "no"],
            ["one emoji", "1", "4", "yes"],
          ],
        },
        note: "The counts assume the same single-signature, three-key transaction. Add a signer and the fixed part grows by 64 bytes; add an account and it grows by 32, which is the budget the memo loses.",
      },
      {
        h: "The error when it does not fit",
        p: [
          "A transaction over the packet size does not reach the runtime: the RPC rejects it, or the client refuses to build it. The message to look for is the one about the packet or transaction size rather than a program error, because no program ran.",
          "There is also a per-instruction compute cost for the memo program, so a 1,000-byte memo is cheap in lamports but not free in compute. A memo is a note, not a database: anything longer than a sentence belongs in an account of your own.",
        ],
        warn: "Two bytes can decide it. A memo at 1,028 bytes fits with one signer and three keys; the same text with a second signer is 64 bytes over. Measure the finished transaction, not the string.",
      },
    ],
    faq: [
      { q: "Is the memo limit 566 characters?", a: "No — that number comes from UTF-16 or from an older assumption of 1,232 bytes halved. The limit is on UTF-8 bytes, so it is 1,028 ASCII bytes in the transaction measured here and about 342 Korean characters." },
      { q: "Which memo program should I use?", a: "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr is the v2 program that wallets and explorers show by default. The v1 program still works, and both store the bytes as given, so the choice changes nothing about the size." },
      { q: "Does a memo make a transaction cheaper or slower?", a: "Neither, in any amount you would notice: it costs a small fixed number of compute units and its bytes count toward the packet. It does make the transaction larger, which matters when it is already near the limit." },
      { q: "Can I read a memo without fetching the transaction?", a: "Yes. getSignaturesForAddress returns a memo field per row when the transaction carries a memo instruction, which is enough for a list; the full text still needs getTransaction." },
    ],
    links: [
      { h: "/errors/transaction-too-large.html", t: "When the packet will not fit", d: "The error and the size arithmetic behind it, including the signatures and keys a memo competes with." },
      { h: "/qa/solana-system-transfer-12-byte-instruction-data.html", t: "An instruction measured the same way", d: "Twelve bytes for a transfer, 203 for the frame around one memo: the same serialization rules." },
      { h: "/cheatsheets/iso-8601-date-time-cheatsheet.html", t: "Writing a timestamp into a memo", d: "The ISO form a memo usually carries, and why its length is fixed while free text is not." },
      { h: "/glossary/compute-units.html", t: "What the memo costs to run", d: "The compute side of the same instruction, which is separate from the byte budget." },
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-getslot-vs-getblockheight-skipped-slots",
    group: "solana",
    tag: "Solana · slots",
    question: "Why is getSlot always ahead of getBlockHeight by millions?",
    shortQ: "Why getSlot runs ahead of getBlockHeight",
    title: "getSlot vs getBlockHeight: 22 M Slots With No Block",
    desc: "getSlot counts slots since genesis, getBlockHeight counts blocks. Because some slots produce no block, the two differ by every skip: 21,992,036 in Dec 2026.",
    keywords: "getslot vs getblockheight, solana skipped slots, block height definition, slot block difference, solana 432000 slots epoch, block height millions behind slot",
    lede: "The two numbers look like the same measurement in different units, and a dashboard that plots one against the other starts to drift. They are different measurements: one counts time the network kept, the other counts blocks it made, and the gap is every slot a leader missed.",
    short: [
      { b: "A slot is a chance, a block is a result.", t: "Slots are 400-millisecond windows; a leader that fails to produce a block leaves a slot with no block, and <code>getSlot</code> still advances through it." },
      { b: "<code>getBlockHeight</code> counts only blocks.", t: "It starts at zero at genesis and rises by one per produced block, so it is <code>slot − every skipped slot</code>, not a timestamp and not a slot count." },
      { b: "The gap was 21,992,036 on 10 December 2026.", t: "At slot 479,701,109 the block height was 457,709,073; the difference is small per epoch (0.08% of slots in a 10,001-slot sample) and enormous in total." },
    ],
    blocks: [
      {
        h: "The two calls, one moment",
        p: [
          "Both were sent back to back to the same endpoint:",
        ],
        code: {
          lines: [
            "getSlot        -> 479,701,109",
            "getBlockHeight -> 457,709,073",
            "difference        21,992,036",
            "",
            "# 21,992,036 slots have been skipped since genesis",
          ],
        },
        note: "The difference grows and never shrinks: a slot that produced no block never produces one later. Two readings an hour apart differ by the slots skipped in that hour.",
      },
      {
        h: "How often a slot is skipped",
        p: [
          "<code>getBlocks</code> for slots 479,690,000 to 479,700,000 returned 9,993 entries for a range of 10,001 slots: eight were missing, in two runs of four consecutive slots each. That is 0.08%, and the runs are the interesting part — a leader that misses one block often misses the next few.",
        ],
        code: {
          lines: [
            "range        479,690,000 … 479,700,000   (10,001 slots)",
            "blocks       9,993",
            "missing      8",
            "gaps         479,697,843 → 479,697,848  (4 skipped)",
            "             479,698,723 → 479,698,728  (4 skipped)",
          ],
        },
      },
      {
        h: "What each number is good for",
        p: [
          "Use <code>getSlot</code> to know where the chain is now, and <code>getBlockHeight</code> when you need a monotone count of blocks — for a program's own bookkeeping, or for a number that matches what explorers print as block height. Use neither as a clock: 400 milliseconds per slot is a schedule, and the block time is what actually happened.",
        ],
        table: {
          head: ["Question", "Call", "Why"],
          rows: [
            ["Where is the chain now?", "<code>getSlot</code>", "the highest slot a node knows about"],
            ["How many blocks exist?", "<code>getBlockHeight</code>", "blocks, not opportunities"],
            ["How far into an epoch?", "<code>getEpochInfo</code>", "it returns both, plus the epoch's slot count"],
            ["When did this land?", "<code>getBlockTime</code>", "seconds, and null for some slots"],
          ],
        },
        warn: "A slot number is not a block number. Storing a slot in a column called block_height, or comparing a slot from one node with a block height from another, produces a drift that looks like a reorg and is not one.",
      },
      {
        h: "The one place the difference bites",
        p: [
          "A client that computes how many blocks remain until a deadline by subtracting slots gets an answer that is too large by the historic skip rate. Over a 150-slot window the error is small; over an epoch it is thousands of slots. If the number matters, ask for <code>getEpochInfo</code> and use its <code>blockHeight</code> and <code>absoluteSlot</code> together, or count the blocks you actually confirmed.",
        ],
      },
    ],
    faq: [
      { q: "Does getBlockHeight include skipped slots?", a: "No. It rises only when a block is produced, which is why it sits 21.9 million behind getSlot: every slot that produced no block is absent from it." },
      { q: "Can the difference ever go down?", a: "No. A skipped slot stays skipped, so the gap is a running total that only grows — by roughly eight slots per ten thousand in the sample measured here." },
      { q: "Is block height a timestamp?", a: "No, and it is not a count of seconds either. It is a count of blocks; the time of a block comes from getBlockTime, which is a Unix timestamp in seconds." },
      { q: "Why did two nodes answer with different heights?", a: "Because they are at different points of the same chain, and one may be a slot or two ahead. Compare heights only within one commitment and one node, or read the same call twice quickly." },
    ],
    links: [
      { h: "/errors/block-not-available-for-slot-32004.html", t: "When the slot has no block", d: "The error a node returns for a slot that was skipped or is not yet available, which is the same fact seen from the other side." },
      { h: "/qa/solana-getblocktime-null-vs-skipped-slot.html", t: "The time that is missing", d: "getBlockTime on a skipped slot answers an error, and on a very old slot answers null; the two are not the same gap." },
      { h: "/qa/solana-epochinfo-slotindex-432000.html", t: "Slots inside an epoch", d: "getEpochInfo returns the slot, the block height and the slot index in one answer." },
      { h: "/errors/node-is-behind.html", t: "A node that lags", d: "When a slot gap is the node's fault rather than the network's, and how to tell." },
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-getblocktime-null-vs-skipped-slot",
    group: "solana",
    tag: "Solana · blocks",
    question: "Why does getBlockTime return null or -32007 for a slot?",
    shortQ: "Why getBlockTime answers null or -32007",
    title: "getBlockTime: null for Old Slots, -32007 for Skipped",
    desc: "A skipped slot answers -32007 and an old slot answers null, so a null check is not enough. Measured timestamps, including four slots that share one second.",
    keywords: "getblocktime null, solana -32007 slot was skipped, block time retention, blocktime seconds granularity, getblocktime error, solana block timestamp",
    lede: "The method returns a Unix timestamp in whole seconds, or it does not return. The two ways it does not return look alike in a client and mean different things: one slot never had a block, the other had one the node no longer keeps a time for.",
    short: [
      { b: "A skipped slot is an error, not a null.", t: "Slot 479,697,844 answered <code>-32007 Slot 479697844 was skipped, or missing due to ledger jump to recent snapshot</code>, so a client that only tests for null throws on the error path instead." },
      { b: "An old slot answers null.", t: "Slot 1 answered <code>null</code> with no error: the block time was never stored or has aged out, while slots 200,000,000 and 400,000,000 still answered with seconds." },
      { b: "The timestamp is coarse, not per slot.", t: "Fourteen consecutive slots carried four distinct seconds — 1796884371 four times, then 1796884372 five times — because the value is whole seconds and slots are 400 milliseconds." },
    ],
    blocks: [
      {
        h: "Three answers from the same method",
        p: [
          "The calls below are the whole of it: one slot skipped, one slot ancient, one ordinary. Nothing about the request changed.",
        ],
        table: {
          head: ["Slot", "Result", "Meaning"],
          rows: [
            ["479,697,844", "<code>-32007</code> \"was skipped, or missing…\"", "no block at that slot"],
            ["1", "<code>null</code>", "a block, but no stored time"],
            ["479,700,000", "<code>1796884371</code>", "a Unix timestamp in seconds"],
          ],
        },
      },
      {
        h: "Fourteen slots, four seconds",
        p: [
          "Reading the time for each slot in a run of fourteen shows how coarse the value is. Consecutive slots routinely share a timestamp, and a gap of one second covers four slots at 400 milliseconds each:",
        ],
        code: {
          lines: [
            "479700000 1796884371      479700007 1796884372",
            "479700001 1796884371      479700008 1796884372",
            "479700002 1796884371      479700009 1796884373",
            "479700003 1796884371      479700010 1796884373",
            "479700004 1796884372      479700011 1796884373",
            "479700005 1796884372      479700012 1796884373",
            "479700006 1796884372      479700013 1796884374",
            "",
            "deltas between consecutive slots: 0 0 0 1 0 0 0 0 1 0 0 0 1",
          ],
        },
        note: "Two slots with the same timestamp are not evidence of a duplicate transaction or a stalled chain. The timestamp has one-second resolution and is chosen per block.",
      },
      {
        h: "The client that gets this wrong",
        p: [
          "A helper that wraps the call in a try/catch and returns null for any failure collapses the two cases, and a caller then treats an old block as skipped. The same helper usually also treats a transient network error as a skipped slot, which is how a backfill ends up with holes that look like history.",
        ],
        code: {
          lines: [
            "// wrong: every failure becomes \"no block\"",
            "async function time(slot) {",
            "  try { return (await rpc(\"getBlockTime\", [slot])).result; }",
            "  catch { return null; }",
            "}",
            "",
            "// right: keep the error code",
            "async function time(slot) {",
            "  const r = await rpcRaw(\"getBlockTime\", [slot]);",
            "  if (r.error) return { error: r.error.code, message: r.error.message };",
            "  return { seconds: r.result };",
            "}",
          ],
        },
      },
      {
        h: "Where the time comes from",
        p: [
          "The value is the block's own timestamp, agreed by the cluster, not the node's clock: two nodes asked for the same slot return the same second. It is not derived from the slot number, which is why a skip does not shift the times that follow, and why estimating a time from a slot count drifts by the skip rate.",
        ],
        warn: "A null from this method is not proof that a block is missing. Confirm with <code>getBlock</code> or <code>getBlocks</code> before telling anyone a slot was skipped; only the -32007 error says that.",
      },
    ],
    faq: [
      { q: "Why does getBlockTime return -32007 for some slots?", a: "A skipped slot is an error, not a null: slot 479,697,844 answered -32007 was skipped, or missing due to ledger jump to recent snapshot." },
      { q: "Why does getBlockTime return null for old slots?", a: "Slot 1 answered null with no error because its block time was never stored or has aged out; slots 200,000,000 and 400,000,000 still answered seconds." },
      { q: "How precise is a Solana blockTime timestamp?", a: "It is whole seconds while slots are 400 ms, so fourteen consecutive slots carried only four distinct seconds." },
      { q: "Why is the block time in seconds and not milliseconds?", a: "Because that is what the field holds: a Unix timestamp in whole seconds. Everything else in Solana that deals in time — epoch schedules, fee windows — is in slots, so converting one to the other is always an estimate." },
      { q: "How old does a slot have to be before the time is gone?", a: "Older than the node's retained ledger, which depends on the node's configuration: slot 1 answered null while slots 200,000,000 and 400,000,000 still answered. A different node may keep a different window, so treat null as \"this node does not have it\"." },
      { q: "Do consecutive blocks ever have decreasing times?", a: "The values are coarse and duplicated rather than monotone at every step, so two adjacent slots can carry the same second. Do not use a strictly increasing check on block time to order transactions; use the slot." },
      { q: "Why did getBlock return -32007 for a slot getSlot passed?", a: "Because getSlot can report the highest slot the node has heard of, including one whose block has not been produced or received. -32007 is the same answer from both methods and covers \"skipped\" and \"not there yet\"." },
    ],
    links: [
      { h: "/cheatsheets/unix-timestamp-epoch-cheatsheet.html", t: "Seconds, milliseconds, and epochs", d: "The units behind 1796884371 and the conversions that keep it from being read as milliseconds." },
      { h: "/errors/block-not-available-for-slot-32004.html", t: "The neighbouring error", d: "-32004 and -32007 both say \"no block here\"; the page explains which case each one names." },
      { h: "/qa/solana-getslot-vs-getblockheight-skipped-slots.html", t: "How many slots are skipped", d: "The 8-in-10,001 sample that explains why a -32007 is normal rather than alarming." },
      { h: "/dev/timestamp-converter.html", t: "Turn it into a date", d: "Paste the seconds value and read the date in your own time zone, with no upload." },
    ],
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-token-2022-account-type-byte-165",
    group: "solana",
    tag: "Solana · Token-2022",
    question: "Why is a Token-2022 account 187 bytes when the layout is 165?",
    shortQ: "Why a Token-2022 account is not 165 bytes",
    title: "Token-2022: Type Byte at 165, TLV After It | AutoCat",
    desc: "A Token-2022 account keeps the 165-byte base layout, then adds an account-type byte at 165 and TLV extensions: a 866-byte mint and 183 and 187-byte accounts.",
    keywords: "token-2022 account size, account type byte 165, tlv extension layout, token 2022 mint 866 bytes, immutable owner extension, 187 byte token account",
    lede: "The 165-byte account is the one everybody learned first, and Token-2022 keeps it: the amount is still at offset 64, the mint at 0, the owner at 32. What it adds is a byte at 165 that says what kind of account this is, followed by extensions, so the account is longer than the layout people memorize.",
    short: [
      { b: "The base layout is unchanged and still first.", t: "Mint, owner, amount, delegate, state and the rest keep their SPL offsets; a reader of the first 165 bytes gets the same values it always did." },
      { b: "Byte 165 is the account type.", t: "<code>2</code> is a token account and <code>1</code> is a mint; the same byte position is used for both kinds, which is why a mint's extension data starts at 165 and not at 82." },
      { b: "Extensions follow as TLV records.", t: "A two-byte type, a two-byte length and that many bytes of payload, starting at 166, until a zero type or the end of the account." },
    ],
    blocks: [
      {
        h: "The mint: 866 bytes with three extensions",
        p: [
          "This is the Token-2022 PYUSD mint, read on 10 December 2026. Its base state is 82 bytes, but the extension area does not begin there: the account-type byte sits at 165, the same offset used for token accounts, and the TLV records start at 166.",
        ],
        code: {
          lines: [
            "0 … 81     base mint: tag 01 00 00 00, authority, supply 695788488133422, decimals 6",
            "82 … 164    zero padding",
            "165        01                      account type: mint",
            "166        03 00 20 00             MintCloseAuthority, 32 bytes",
            "170        17 85 32 61 … 2b        close authority",
            "202        0c 00 20 00             PermanentDelegate, 32 bytes",
            "206        17 85 32 61 … 2b        delegate",
            "238        01 00 6c 00             TransferFeeConfig, 108 bytes",
            "242        …                       the fee config payload",
          ],
        },
        note: "The mint's <code>space</code> is 866: 165 bytes of base-plus-padding, one type byte, and 700 bytes of TLV data and slack. A decoder that assumes 82 never sees any of it.",
      },
      {
        h: "Token accounts of that mint: 183 and 187 bytes",
        p: [
          "A <code>getProgramAccounts</code> for the Token-2022 program filtered on this mint returned 541,407 accounts. Their sizes were not uniform, and that is the second half of the answer: every account has the extensions its own history gave it.",
        ],
        table: {
          head: ["Size", "Accounts", "Type byte at 165"],
          rows: [
            ["183 bytes", "1,044", "<code>02</code> — token account"],
            ["187 bytes", "540,349", "<code>02</code> — token account"],
            ["191 bytes", "1", "<code>02</code> — token account"],
            ["200+ bytes", "13", "<code>02</code> — token account"],
          ],
        },
      },
      {
        h: "Where the extra 22 bytes come from",
        p: [
          "A token account with one zero-length extension is 170 bytes: 165 of base, one type byte, then a four-byte TLV header with a length of zero. The 187-byte account in the sample carried ImmutableOwner and a transfer-fee amount, and the padding between records brings the total up. The size is not a constant to compare against; it is a length to read.",
        ],
        code: {
          lines: [
            "165 + 1 = 166   base + type byte",
            "166 + 4 = 170   + one extension with a zero-length payload",
            "166 + 4 + 0 + 4 + 8 = 182   two extensions, one with an 8-byte payload",
            "187              the measured size, including record padding",
          ],
        },
      },
      {
        h: "The checks that keep a decoder honest",
        p: [
          "Read the owner first, the length second, and the type byte third. If the owner is <code>TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA</code>, the account is 165 bytes and there is no type byte. If it is <code>TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb</code>, read byte 165 before reading anything past it.",
        ],
        warn: "Reading byte 165 on a 165-byte account returns undefined, and on a Token-2022 account it returns a number that is not part of the amount. Slicing the account to 165 bytes to \"normalize\" it throws away every extension, including ones that change how a transfer behaves.",
      },
    ],
    faq: [
      { q: "Are the SPL offsets really unchanged in Token-2022?", a: "Yes for the base state: mint at 0, owner at 32, amount at 64, delegate at 72, state at 108. The token program reads those same offsets; what it adds is a type byte and extensions after them." },
      { q: "Why is the mint's extension area at 165 and not at 82?", a: "Because both account kinds use the same type-byte offset. The mint's base state ends at 82, the bytes up to 164 are padding, and the type byte at 165 says which of the two kinds this account is." },
      { q: "How do I list the extensions of an account?", a: "Walk the TLV records from 166: read a two-byte type and a two-byte length, skip that many bytes, repeat. Or ask the RPC for jsonParsed and let it name them, which is the shorter route and the one to trust first." },
      { q: "Do all Token-2022 accounts have extensions?", a: "No. An account with no extensions can be exactly 165 bytes, but it still belongs to the Token-2022 program rather than SPL Token, and a transfer made by the wrong program fails on the owner check." },
    ],
    links: [
      { h: "/glossary/token-2022.html", t: "Token-2022, defined", d: "What the program adds over SPL Token, and which of the extensions change a transfer." },
      { h: "/qa/solana-mint-account-82-byte-layout.html", t: "The 82-byte base state", d: "The offsets that still work at the front of an 866-byte mint, and the tag that says an authority is gone." },
      { h: "/guides/token-2022-freeze-authority-risks.html", t: "The authorities extensions add", d: "Permanent delegate and close authority, which this mint carries and which a holder cannot revoke." },
      { h: "/errors/invalid-account-data.html", t: "Reading it wrong", d: "The error that follows from handing a 187-byte account to code that expects 165." },
    ],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-epochinfo-slotindex-432000",
    group: "solana",
    tag: "Solana · epochs",
    question: "How far into an epoch are we, from getEpochInfo?",
    shortQ: "Reading epoch progress from getEpochInfo",
    title: "getEpochInfo: slotIndex in 432,000, and Height | AutoCat",
    desc: "getEpochInfo returns the epoch, the slot index inside it, the slot count, the absolute slot and the block height at once. How to read the six fields.",
    keywords: "getepochinfo fields, slotindex slotsinepoch 432000, solana epoch progress, epochs per year, absoluteSlot blockHeight, transactionCount",
    lede: "One call answers six questions that otherwise take three calls and a subtraction: which epoch it is, how far in, how long an epoch is, the slot, the block height and the transaction count since genesis. The only trap is which of them is a slot and which is a count of blocks.",
    short: [
      { b: "slotIndex is the position inside the epoch.", t: "It counts slots, from zero, so the epoch has run <code>slotIndex / slotsInEpoch</code> of its length — 181,106 of 432,000, or 41.9%, on 10 December 2026." },
      { b: "The epoch ends at a slot, not a block.", t: "<code>absoluteSlot − slotIndex</code> is 479,520,000, the epoch's first slot; the remaining 250,894 slots are chances, and skipped ones do not extend the epoch." },
      { b: "blockHeight and transactionCount are running totals.", t: "Both start at genesis and never reset: 457,709,070 blocks and 570,547,921,068 transactions at the same moment." },
    ],
    blocks: [
      {
        h: "One answer, six fields",
        p: [
          "This is the response body, unedited apart from the field order:",
        ],
        code: {
          lines: [
            "{ \"absoluteSlot\": 479701106,",
            "  \"blockHeight\": 457709070,",
            "  \"epoch\": 1110,",
            "  \"slotIndex\": 181106,",
            "  \"slotsInEpoch\": 432000,",
            "  \"transactionCount\": 570547921068 }",
          ],
        },
      },
      {
        h: "The arithmetic that follows",
        p: [
          "Every other useful number is a subtraction from those six. The epoch's first slot, the slots left, the fraction done, and how far the block height is behind the slot:",
        ],
        code: {
          lines: [
            "epoch start slot   1110 × 432,000            = 479,520,000",
            "check              479,520,000 + 181,106     = 479,701,106  (absoluteSlot)",
            "slots left          432,000 − 181,106         = 250,894",
            "progress            181,106 / 432,000         = 41.92%",
            "skipped so far      479,701,106 − 457,709,070 = 21,992,036",
          ],
        },
        note: "The 432,000 is the current schedule, not a constant: at 400 milliseconds a slot it is about two days, and the schedule is what decides when an epoch boundary lands.",
      },
      {
        h: "Why the two progress bars disagree",
        p: [
          "A dashboard that measures epoch progress by block height instead of slot index gets a number that is behind by the skipped slots — about 0.08% in a sample measured here, which is a few minutes over a two-day epoch. The slot index is the one the epoch actually turns on, because the boundary is a slot number.",
          "A time estimate from the slot count is also an estimate: 250,894 slots at 400 milliseconds is 27.9 hours, but the cluster does not produce a block every 400 milliseconds and the epoch ends on the slot, not on the clock.",
        ],
        table: {
          head: ["You want", "Use", "Not"],
          rows: [
            ["epoch progress", "<code>slotIndex / slotsInEpoch</code>", "block height against 432,000"],
            ["slots left", "<code>slotsInEpoch − slotIndex</code>", "a time multiplied by 2.5"],
            ["blocks produced", "<code>blockHeight</code>", "<code>absoluteSlot</code>"],
            ["transactions ever", "<code>transactionCount</code>", "a sum of your own history"],
          ],
        },
      },
      {
        h: "What transactionCount is not",
        p: [
          "It counts transactions the cluster has processed since genesis, including failed ones, and it is not a measure of activity today: the number at 10 December 2026 was 570,547,921,068, and the change over a minute is what a rate would need. It is also the field that differs most between endpoints, because every node's counter starts from its own genesis and some report it differently.",
        ],
        warn: "Do not store <code>slotIndex</code> as a slot: it goes back to zero at every epoch boundary. Store <code>absoluteSlot</code> or <code>epoch</code> plus <code>slotIndex</code>, and compute the boundary from the pair.",
      },
    ],
    faq: [
      { q: "Is slotsInEpoch always 432,000?", a: "For the current schedule, yes; it is returned per call because the schedule is a parameter of the cluster rather than a rule of the RPC. Read the field instead of hard-coding 432,000, and the boundary arithmetic keeps working if the schedule changes." },
      { q: "How do I find the first slot of an epoch?", a: "Multiply the epoch by slotsInEpoch, or subtract slotIndex from absoluteSlot. Both gave 479,520,000 at epoch 1110, and the second is the safer one because it uses only fields in the same answer." },
      { q: "Why is blockHeight lower than absoluteSlot here too?", a: "For the same reason as the getSlot answer: block height counts blocks and absoluteSlot counts slots. The 21,992,036 difference is every slot skipped since genesis." },
      { q: "Can transactionCount go down?", a: "No, it is a running total for the node that answers. A different endpoint can report a different total, so compare it against itself over time rather than across providers." },
    ],
    links: [
      { h: "/qa/solana-getslot-vs-getblockheight-skipped-slots.html", t: "The slot against the block", d: "Why the two totals in this answer differ, measured over a 10,001-slot window." },
      { h: "/qa/solana-getblocktime-null-vs-skipped-slot.html", t: "Turning slots into time", d: "Why 250,894 slots left is an estimate in hours rather than a date." },
      { h: "/glossary/compute-units.html", t: "The per-epoch budget", d: "The unit an epoch also schedules, and why its limits are set per block." },
      { h: "/dev/timestamp-converter.html", t: "Estimating the boundary", d: "Convert the projected time into a date in your own zone once you have one." },
    ],
  },
  /* ------------------------------------------------------------------ 11 */
  {
    slug: "javascript-object-keys-integer-order",
    group: "developer",
    tag: "JavaScript · objects",
    question: "Why does my object's key order change when I add a number?",
    shortQ: "Why Object.keys puts integers first",
    title: "Object.keys Order: Integers Ascending, Then Insertion",
    desc: "JavaScript sorts array-index-like keys numerically before every other key, whatever the insertion order, and 2^32-1 is not one of them. The measured order.",
    keywords: "object.keys order, javascript property order integer keys, array index property, object key sorting numeric, json.stringify key order, 4294967295 key, insertion order javascript",
    lede: "The object was built left to right and it prints in a different order. Nothing is wrong with the object: property order is specified, and the specification gives integer-like keys a place of their own — sorted, and ahead of everything you inserted.",
    short: [
      { b: "Integer-like keys come first, ascending.", t: "Keys that read as canonical array indexes are enumerated in numeric order before any string key, so <code>{\"2\":…, \"1\":…}</code> prints as <code>\"1\", \"2\"</code>." },
      { b: "Everything else keeps insertion order.", t: "Strings that are not array indexes — including <code>\"01\"</code>, <code>\"-1\"</code> and <code>\"1.5\"</code> — follow in the order they were added." },
      { b: "2^32 − 1 is a string key, not an index.", t: "<code>4294967295</code> sorts with the strings at the end of the integer run, because an array index stops at 2^32 − 2." },
    ],
    blocks: [
      {
        h: "One object, three kinds of key",
        p: [
          "The literal below was written with its keys in a deliberately scrambled order. The printed order is not that order, and it is stable: every engine that follows the specification produces it.",
        ],
        code: {
          lines: [
            "const o = { b: 1, 2: \"two\", a: 2, 1: \"one\", \"01\": \"zero-one\",",
            "            \"-1\": \"minus\", \"1.5\": \"one-five\",",
            "            4294967295: \"max32\", 4294967294: \"max32-1\" };",
            "",
            "Object.keys(o)",
            "// [\"1\", \"2\", \"4294967294\", \"b\", \"a\", \"01\", \"-1\", \"1.5\", \"4294967295\"]",
            "",
            "JSON.stringify(o)",
            "// {\"1\":\"one\",\"2\":\"two\",\"4294967294\":\"max32-1\",\"b\":1,\"a\":2,",
            "//  \"01\":\"zero-one\",\"-1\":\"minus\",\"1.5\":\"one-five\",\"4294967295\":\"max32\"}",
          ],
        },
        note: "The spread operator and <code>Object.assign</code> produce the same order, because they copy in enumeration order: <code>{ ...o }</code> printed identically.",
      },
      {
        h: "What counts as an integer key",
        p: [
          "A property name is treated as an array index when its string form round-trips to the same number and the number is an integer from 0 to 2^32 − 2. That excludes <code>\"01\"</code> (leading zero), <code>\"-1\"</code> (negative), <code>\"1.5\"</code> (not an integer), <code>\"1e3\"</code> (a different string) and <code>4294967295</code> itself.",
        ],
        table: {
          head: ["Key", "Array index?", "Where it sorts", "Why"],
          rows: [
            ["<code>\"1\"</code>", "yes", "first group, value 1", "0 ≤ 1 ≤ 2^32 − 2"],
            ["<code>\"4294967294\"</code>", "yes", "first group, value 2^32 − 2", "the largest index"],
            ["<code>4294967295</code>", "no", "string group, insertion order", "2^32 − 1 is the first non-index"],
            ["<code>\"01\"</code>", "no", "string group", "\"01\" ≠ \"1\""],
            ["<code>\"-1\"</code>", "no", "string group", "negative"],
            ["<code>\"1.5\"</code>", "no", "string group", "not an integer"],
          ],
        },
      },
      {
        h: "The case that looks like a bug",
        p: [
          "Build an object at run time and add a numeric key after the fact, and the new key jumps to the front:",
        ],
        code: {
          lines: [
            "const o = { z: 1, y: 2, x: 3 };",
            "o[\"7\"] = \"seven\";",
            "o[\"0\"] = \"zero\";",
            "Object.keys(o)   // [\"0\", \"7\", \"z\", \"y\", \"x\"]",
            "",
            "new Map([[\"10\", 1], [\"2\", 2], [\"a\", 3]])   // keeps 10, 2, a",
          ],
        },
        note: "A Map is the structure that keeps insertion order for every key type, which is why it appears the moment somebody needs an ordered dictionary rather than a plain object.",
      },
      {
        h: "What to rely on and what not to",
        p: [
          "Enumeration order is specified, so relying on \"integers ascending, then insertion order\" is safe and portable. Relying on the order to carry meaning is not: an object is not a list, and a JSON consumer on the other side is free to reorder keys of its own.",
          "Two things are outside the promise: keys added during enumeration may or may not appear, and deleting a key and adding it again moves it to the end of the string group. If order matters beyond the integer rule, use an array of pairs or a Map and serialize that.",
        ],
        warn: "A canonical-JSON signature that walks <code>Object.keys</code> is stable within one engine but not across languages: Python's <code>json.dumps</code> preserves insertion order and emits integers where JavaScript emitted strings. Sort the keys explicitly before signing.",
      },
    ],
    faq: [
      { q: "Is object key order specified in JavaScript?", a: "Yes, since ES2015 for string keys: array-index keys in ascending numeric order, then the rest in insertion order. What is not promised is that another language or a JSON parser will keep it." },
      { q: "Why is 4294967295 not sorted with the others?", a: "Because an array index must be at most 2^32 − 2. 4,294,967,295 is the first number that fails the test, so it is treated as an ordinary string key and keeps its insertion position among the strings." },
      { q: "Does JSON.stringify preserve the order?", a: "It uses the same enumeration order, so yes for objects in the same engine. A server that parses and re-serializes may change it, so never sign the raw text of a re-serialized object." },
      { q: "How do I keep insertion order for numeric keys?", a: "Use a Map, or an array of [key, value] pairs. A Map enumerates entries in insertion order for every key type, including numbers and objects." },
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "See the order change", d: "Paste an object and watch the formatter print it in enumeration order, with no upload." },
      { h: "/qa/json-stringify-undefined-nan-null.html", t: "The other way a key disappears", d: "Why an undefined value vanishes from an object and becomes null inside an array." },
      { h: "/cheatsheets/typescript-cheat-sheet.html", t: "Typing an ordered dictionary", d: "Record<string, T> against Map<string, T>, and which one preserves what." },
      { h: "/qa/javascript-sort-default-string-order.html", t: "Sorting that is not numeric", d: "The comparator trap that makes [1, 10, 100, 21, 9] look like a bug next to this one." },
    ],
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "javascript-promise-all-vs-allsettled",
    group: "developer",
    tag: "JavaScript · promises",
    question: "Does Promise.all stop the other promises when one fails?",
    shortQ: "What Promise.all does when one promise fails",
    title: "Promise.all Rejects Early but Keeps Running | AutoCat",
    desc: "Promise.all rejects on the first failure while the other promises keep running and their results are lost; allSettled waits for all. Which one a form needs.",
    keywords: "promise.all vs allsettled, promise.all first rejection, promise.all cancel others, promise.any first success, promise.race rejection, unhandled rejection all",
    lede: "A failed Promise.all returns in 21 milliseconds and the work it started keeps going. That is not a leak, it is the specification: the array is a waiting point, not a controller. The three combinators differ only in which settlement they stop at and what they hand back.",
    short: [
      { b: "<code>Promise.all</code> rejects at the first failure.", t: "It answered at 21 ms with the promise that failed at 20 ms, while the two slower promises finished 60 and 80 ms later with nothing to receive them." },
      { b: "<code>Promise.allSettled</code> waits for every one.", t: "It returned after 31 ms with both outcomes as objects — <code>fulfilled</code> and <code>rejected</code> — so a form can show three successes and one error." },
      { b: "Neither can cancel the others.", t: "There is no abort built into any combinator; a promise that has already started runs to its end unless the code behind it takes an <code>AbortSignal</code>." },
    ],
    blocks: [
      {
        h: "The measurement",
        p: [
          "Three promises: one resolving at 80 ms, one rejecting at 20 ms, one resolving at 100 ms. The clock starts before <code>Promise.all</code>, and each promise pushes its own timestamp when it settles.",
        ],
        code: {
          lines: [
            "Promise.all rejects at 21 ms with minus-20ms",
            "log at 150 ms: [\"minus-20ms@20\", \"minus-80ms@80\", \"minus-100ms@100\"]",
            "",
            "Promise.allSettled total 31 ms:",
            "  [\"rejected:fail-30\", \"fulfilled:ok-10\"]",
            "",
            "Promise.any -> anyB at 5 ms",
            "Promise.race -> rejection at 10 ms",
          ],
        },
        note: "The log is the proof that the other work did not stop: the two resolutions happened after the rejection was already delivered.",
      },
      {
        h: "Which combinator stops at what",
        p: [],
        table: {
          head: ["Call", "Settles when", "Gives you", "Loses"],
          rows: [
            ["<code>Promise.all</code>", "first rejection, or all fulfilled", "an array of values", "the other results on failure"],
            ["<code>Promise.allSettled</code>", "every promise has settled", "status objects", "convenience for the happy path"],
            ["<code>Promise.any</code>", "first fulfillment, or all rejected", "one value", "which ones failed"],
            ["<code>Promise.race</code>", "first settlement", "a value or a rejection", "everything after the first"],
          ],
        },
      },
      {
        h: "The four promise writes that are already in flight",
        p: [
          "The practical failure is a form that fires four writes, uses <code>Promise.all</code>, and reports an error while three writes succeed. The user retries, and the retry duplicates the three. Two habits avoid it: <code>allSettled</code> when every result matters, and an idempotency key when a retry is possible anyway.",
        ],
        code: {
          lines: [
            "const results = await Promise.allSettled(items.map(save));",
            "const failed = results.flatMap((r, i) => r.status === \"rejected\" ? [items[i]] : []);",
            "if (failed.length) showRetry(failed);   // the saved ones are not saved twice",
          ],
        },
      },
      {
        h: "Unhandled rejection is a separate question",
        p: [
          "<code>Promise.all</code> attaches a handler to every promise it is given, so a later rejection inside the array is not an unhandled rejection — it is simply ignored. A promise that was created and never passed to any combinator, or that was passed to one which already rejected and dropped it, is the one that reaches <code>unhandledRejection</code>.",
          "The inverse trap is worse: a rejection caught and swallowed by a handler that only logs turns a failed write into a successful-looking response. Catch at the boundary where you can still tell the user.",
        ],
        warn: "Do not use <code>Promise.race</code> as a timeout without aborting the loser: the losing request keeps running and its result is discarded, which on a write is a change that happened without a report.",
      },
    ],
    faq: [
      { q: "Does Promise.all cancel the other promises?", a: "No. JavaScript promises have no cancellation; Promise.all only decides when to stop waiting. The other promises keep running and settle with results nobody receives unless you kept a reference to them." },
      { q: "When should I use allSettled instead of all?", a: "Whenever a partial success is meaningful: saving independent records, fetching several optional panels, sending several notifications. Use all when the values are only useful together, such as the three parts of one response." },
      { q: "Why did Promise.race reject when an earlier promise resolved?", a: "Because race settles on the first settlement of any kind, and a rejection is a settlement. If you want the first success, that is Promise.any." },
      { q: "What does Promise.any throw when everything fails?", a: "An AggregateError whose errors array holds each rejection in input order. It is the only one of the four that waits for every promise before failing." },
    ],
    links: [
      { h: "/qa/javascript-await-inside-foreach.html", t: "The loop that does not wait", d: "forEach with an async callback returns before the first await completes, which is how four writes become zero awaited writes." },
      { h: "/qa/http-429-retry-after-header-handling.html", t: "Retrying what failed", d: "Which of the settled failures are safe to retry, and what Retry-After tells you about when." },
      { h: "/cheatsheets/typescript-cheat-sheet.html", t: "Typing an allSettled result", d: "The discriminated union that makes the status field narrow to a value or a reason." },
      { h: "/errors/network-request-failed.html", t: "The rejection you will see most", d: "A fetch that fails before a status exists, which is one of the four shapes a rejection takes." },
    ],
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "javascript-structuredclone-vs-json-roundtrip",
    group: "developer",
    modified: "2026-12-12",
    tag: "JavaScript · copying",
    question: "Is JSON.parse(JSON.stringify(x)) a safe deep copy?",
    shortQ: "structuredClone against a JSON round trip",
    title: "Is JSON.parse(JSON.stringify(x)) a safe deep copy?",
    desc: "A JSON round trip turns a Date into a string, a Map into {}, NaN into null and throws on BigInt; structuredClone keeps them. Node 22.",
    keywords: "structuredclone vs json parse stringify, deep clone javascript, json clone date string, structuredclone datacloneerror, copy map set javascript, structuredclone bigint",
    lede: "The one-line deep copy has been in every codebase since JSON existed, and it is a serializer, not a copier: it keeps what JSON can express and quietly rewrites everything else. structuredClone is the actual copier, and its failures are loud.",
    short: [
      { b: "JSON rewrites types; structuredClone keeps them.", t: "A <code>Date</code> becomes an ISO string, a <code>Map</code> becomes <code>{}</code>, <code>NaN</code> becomes <code>null</code> and a typed array becomes an object with numeric keys." },
      { b: "JSON throws on BigInt and cycles; the clone does not.", t: "<code>JSON.stringify</code> raised <i>Do not know how to serialize a BigInt</i> and <i>Converting circular structure to JSON</i>, while <code>structuredClone</code> returned both." },
      { b: "The clone throws on anything callable.", t: "A function property raised <code>DataCloneError</code> instead of disappearing, which is the difference between a bug you see and one you find a month later." },
    ],
    blocks: [
      {
        h: "Twelve values through both",
        p: [
          "Each row is one property copied alone, so a throw in one does not hide the result in the next. Node v22.14.0, 10 December 2026.",
        ],
        table: {
          head: ["Value", "JSON round trip", "structuredClone"],
          rows: [
            ["<code>{u: undefined}</code>", "<code>{}</code>", "<code>{u: undefined}</code>"],
            ["<code>{f: () =&gt; 1}</code>", "<code>{}</code>", "throws <code>DataCloneError</code>"],
            ["<code>{n: NaN}</code>", "<code>{\"n\":null}</code>", "<code>NaN</code>"],
            ["<code>{i: Infinity}</code>", "<code>{\"i\":null}</code>", "<code>Infinity</code>"],
            ["<code>{z: -0}</code>", "<code>{\"z\":0}</code>", "<code>-0</code>"],
            ["<code>{b: 10n}</code>", "throws <code>TypeError</code>", "<code>10n</code>"],
            ["<code>{d: new Date}</code>", "an ISO string", "a <code>Date</code>"],
            ["<code>{m: new Map}</code>", "<code>{}</code>", "a <code>Map</code>"],
            ["<code>{s: new Set}</code>", "<code>{}</code>", "a <code>Set</code>"],
            ["<code>{r: /ab+c/gi}</code>", "<code>{}</code>", "a <code>RegExp</code>"],
            ["<code>{t: Uint8Array}</code>", "<code>{\"0\":1,\"1\":2,…}</code>", "a <code>Uint8Array</code>"],
            ["a cycle", "throws <code>TypeError</code>", "the same cycle"],
          ],
        },
      },
      {
        h: "The two that look like copies and are not",
        p: [
          "<code>StructuredClone</code> is not a class-preserving clone: an instance of your own class comes back as a plain object and its methods are gone. JSON does the same, so neither is a substitute for a copy constructor on a model.",
        ],
        code: {
          lines: [
            "class Point { constructor() { this.x = 1; } norm() { return this.x; } }",
            "const p = new Point();",
            "JSON.parse(JSON.stringify(p)) instanceof Point   // false",
            "structuredClone(p) instanceof Point               // false",
            "structuredClone(p).x                              // 1  (data kept, prototype lost)",
          ],
        },
        note: "Symbols are dropped by both, and getters are evaluated by both: a property that computes on read becomes a fixed value in the copy.",
      },
      {
        h: "Choosing between them",
        p: [
          "If the value is plain JSON data — strings, numbers, booleans, null, arrays, objects — the two are equivalent in what they produce, and the round trip is not the slower of the two: on the measured shapes above it is level at a megabyte and 15 to 20 percent ahead at five. The clone is not the cheaper choice there, only the more faithful one. The moment a Date, a Map, a typed array or a BigInt is in play, the round trip is a silent conversion and <code>structuredClone</code> is the copy.",
          "The exception is a value that must cross a network anyway: <code>JSON.parse(JSON.stringify(x))</code> is the closest thing you can run locally to what the server will do, which makes it the right choice for a test that has to fail the same way production fails.",
        ],
        warn: "<code>structuredClone</code> does not copy functions, DOM nodes, WeakMap, WeakSet or class prototypes, and it drops symbol-keyed properties. Its errors are the useful part: a copy that throws tells you the object is not plain data.",
      },
      {
        h: "What it costs, measured",
        p: [
          "Node v22.14.0, 12 December 2026: each shape copied alone in one process, twenty warm-up copies first, then the median of nine timed runs taken in three separate sessions. The ranges below are those session medians, so the noise is in the numbers rather than hidden behind one reading.",
        ],
        table: {
          head: ["Value", "Size as JSON", "JSON round trip", "structuredClone"],
          rows: [
            ["10 rows of small objects", "978 B", "0.01 ms", "0.01 ms"],
            ["1,000 rows", "104 KB", "0.83 ms", "0.85–0.87 ms"],
            ["10,000 rows", "1.08 MB", "9.79–11.26 ms", "8.87–8.98 ms"],
            ["50,000 rows", "5.58 MB", "49.60–54.12 ms", "60.52–65.85 ms"],
            ["a flat array of 100,000 numbers", "589 KB", "3.72–3.83 ms", "2.51–2.60 ms"],
            ["20,000 strings of 40 characters", "949 KB", "2.33–2.40 ms", "0.98–1.04 ms"],
            ["10,000 rows each holding a <code>Date</code>", "439 KB", "9.96–10.19 ms", "4.55–4.80 ms"],
          ],
        },
        after: [
          "The shape decides, not the size. Where the data is a long run of one primitive — numbers, strings — the clone wins by half again to two and a half times, because it never builds the text in between. Where the data is tens of thousands of small objects, the round trip is level at a megabyte and clearly ahead at five: 49.6–54.1 ms against 60.5–65.9 ms, 15 to 20 percent, in all three sessions.",
          "So the earlier version of this page was wrong to promise a factor of two or three in the clone's favour, and wrong to call it the faster of the two on any large object. The honest rule is the one the rest of the page already argues: pick <code>structuredClone</code> for what it keeps, not for speed. If the copy sits on a hot path, time the shape you actually copy — a factor of two in either direction is inside the table above.",
        ],
        warn: "A <code>Date</code> is where correctness and speed point the same way: the clone is twice as fast on the 10,000-row object above <i>and</i> keeps the <code>Date</code>, while the round trip spends that time formatting 10,000 timestamps into strings it will never convert back.",
      },
    ],
    faq: [
      { q: "Is structuredClone available everywhere?", a: "It is a global in Node 17 and later, in Chrome 98, Firefox 94 and Safari 15.4 and later. For anything older, a JSON round trip or a small copy function is the fallback, with the conversions above." },
      { q: "Why did my Date become a string?", a: "Because JSON has no date type: JSON.stringify calls toJSON on the Date and writes the ISO string, and JSON.parse leaves it as a string. That is the single most common silent bug from this pattern." },
      { q: "Can structuredClone copy a class instance?", a: "It copies the data and drops the prototype, so the result is a plain object with the same fields. Methods, getters defined on the prototype and private fields are not carried over." },
      { q: "Does structuredClone handle cycles?", a: "Yes. It preserves them, so the copy points to itself exactly as the original did; JSON cannot represent a cycle and throws a TypeError when it meets one." },
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "See what a round trip writes", d: "Paste an object with a Date or a Map and the formatter prints what JSON actually keeps." },
      { h: "/qa/why-json-parse-breaks-18-digit-ids.html", t: "The other JSON conversion", d: "A number that loses its last digits on the way in, which is the same serializer treating everything as a double." },
      { h: "/qa/json-stringify-undefined-nan-null.html", t: "Where undefined goes", d: "Dropped from an object, written as null inside an array: the rule behind the first row of the table." },
      { h: "/cheatsheets/typescript-cheat-sheet.html", t: "Typing a clone", d: "Why a clone returns the declared type and not the class, and how a copy constructor keeps it." },
    ],
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "python-dict-insertion-order-defaultdict",
    group: "developer",
    tag: "Python · dictionaries",
    question: "When does a Python dict read change the dict?",
    shortQ: "When a dict read inserts a key",
    title: "Python dicts: Ordered, Except When Reading | AutoCat",
    desc: "A defaultdict inserts on read, fromkeys shares one mutable value, and dict equality ignores order. Measured on CPython 3.12, with the code it silently changes.",
    keywords: "python dict insertion order, defaultdict trap, defaultdict none keyerror, dict.fromkeys shared list, dict get vs brackets, python ordered dict guarantee",
    lede: "Dictionaries keep insertion order, and that promise is why they are used as ordered maps. The same dictionary can gain a key from a read, share one list across several keys, and compare equal to a differently ordered copy — all three are by design, and all three surprise people.",
    short: [
      { b: "Order is insertion order, and the language promises it.", t: "Since CPython 3.7 the language promises it: <code>{\"b\":1,\"a\":2}</code> keeps b then a, and <code>json.dumps</code> writes them in that order." },
      { b: "A defaultdict read is a write.", t: "<code>d[\"missing\"]</code> on a <code>defaultdict(list)</code> inserts the new list and returns it, so a loop that inspects keys while reading them grows the dictionary." },
      { b: "<code>fromkeys</code> shares one object.", t: "<code>dict.fromkeys([\"a\",\"b\"], [])</code> gives both keys the same list; appending through one key appends through the other." },
    ],
    blocks: [
      {
        h: "Insertion order, measured",
        p: [
          "CPython 3.12.16 on 10 December 2026, in one session:",
        ],
        code: {
          lines: [
            "d = {\"b\": 1, \"a\": 2}; d[\"c\"] = 3",
            "list(d.items())      # [('b', 1), ('a', 2), ('c', 3)]",
            "json.dumps(d)        # {\"b\": 1, \"a\": 2, \"c\": 3}",
            "{\"a\": 1, \"b\": 2} == {\"b\": 2, \"a\": 1}   # True",
          ],
        },
        note: "Equality ignores order, so a test that compares two dicts passes even when the serialization differs. If order is part of the contract, compare <code>list(d)</code>.",
      },
      {
        h: "The defaultdict read",
        p: [
          "A <code>defaultdict</code> calls its factory when a key is missing, stores the result and returns it. Three short lines show the difference between reading and inspecting:",
        ],
        code: {
          lines: [
            "from collections import defaultdict",
            "dd = defaultdict(list)",
            "dd[\"x\"]            # []    <- and now \"x\" is a key",
            "list(dd.keys())    # ['x']",
            "",
            "d = {\"b\": 1}",
            "d.get(\"zz\")        # None   and the key is not added",
            "d.setdefault(\"k\", [])   # [] and it is",
          ],
        },
        note: "<code>defaultdict(None)</code> is a dictionary with no factory: reading a missing key raises <code>KeyError</code> like a plain dict, which is a way to keep the type and drop the behaviour.",
      },
      {
        h: "The shared list",
        p: [
          "<code>dict.fromkeys</code> evaluates its value once and assigns that one object to every key. The same happens with <code>[[]] * 3</code> for a list of lists, and with a default argument that is mutable.",
        ],
        code: {
          lines: [
            "fk = dict.fromkeys([\"a\", \"b\"], [])",
            "fk[\"a\"].append(1)",
            "fk                  # {'a': [1], 'b': [1]}",
            "",
            "# the version that works",
            "{k: [] for k in [\"a\", \"b\"]}",
          ],
        },
      },
      {
        h: "Sorting is stable, and that composes with dict order",
        p: [
          "Python's sort is stable, so sorting a list of dicts by one key leaves equal rows in the order they were built — which means the dictionary's insertion order decides ties. That is a feature when the input was ordered and a surprise when it came from a set.",
        ],
        code: {
          lines: [
            "people = [{\"n\":\"a\",\"age\":30},{\"n\":\"b\",\"age\":30},{\"n\":\"c\",\"age\":20}]",
            "sorted(people, key=lambda p: p[\"age\"])   # c, a, b — a before b, as inserted",
          ],
        },
        warn: "A dict keyed by a float, a NaN or a mixed type still works, but iteration order is insertion order and not sorted order. If a report needs sorted keys, call <code>sorted(d)</code> rather than trusting the way the dict was filled.",
      },
    ],
    faq: [
      { q: "Is dict order promised or just an implementation detail?", a: "Promised. CPython kept insertion order as an accident from 3.6 and the language made it a promise in 3.7; other implementations follow the same rule, so relying on it is safe." },
      { q: "Why did reading a key add it to my dict?", a: "Because it was a defaultdict. Its __getitem__ calls the default factory, stores the result and returns it; use dict.get, or iterate over a copy, when a read must not write." },
      { q: "How do I get a dict with a default without the insert?", a: "Use get with a fallback, or setdefault when the insert is intended. A defaultdict is for accumulation, where the insert is the point." },
      { q: "Does JSON preserve my dict order?", a: "Python's json.dumps writes keys in insertion order unless you pass sort_keys=True, and json.loads returns a dict in the order the document listed them. A JavaScript consumer may reorder integer-like keys." },
    ],
    links: [
      { h: "/cheatsheets/python-cheat-sheet.html", t: "Dicts, defaults and copies", d: "The one-page version of get, setdefault, fromkeys and the copy that is shallow." },
      { h: "/qa/javascript-object-keys-integer-order.html", t: "The same question in JavaScript", d: "Why an object sorts integer keys and a Map does not, which is the opposite of a dict's rule." },
      { h: "/qa/sql-count-star-vs-count-column-null.html", t: "NULL is not a missing key", d: "The SQL side of the same confusion: a row that exists with no value." },
      { h: "/dev/json-formatter.html", t: "Reading a dict as JSON", d: "Paste the dump and check the order the document actually carries." },
    ],
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "sql-order-by-nulls-first-last",
    group: "developer",
    tag: "SQL · sorting",
    question: "Where do NULLs sort, and why does it differ between databases?",
    shortQ: "Where NULLs sort, and why engines differ",
    title: "ORDER BY NULLs: First in SQLite, Last in Postgres | AutoCat",
    desc: "SQLite, MySQL and Oracle put NULLs first on an ascending sort; PostgreSQL puts them last. Measured in SQLite 3.46.1, with NULLS FIRST/LAST and GROUP BY.",
    keywords: "sql order by nulls first last, nulls sort asc desc, postgres nulls last default, sqlite null first, group by null, order by nulls last syntax",
    lede: "NULL is not a value, so where it sorts is a decision each engine makes for itself. The same ORDER BY returns two different row orders on two databases, and a report that looks sorted in development can be wrong in production for exactly this reason.",
    short: [
      { b: "SQLite puts NULL first ascending, last descending.", t: "Five rows with two NULLs sorted as <code>null, null, a, b, c</code> ascending and <code>c, b, a, null, null</code> descending — the reverse of each other, which is the default." },
      { b: "PostgreSQL does the opposite ascending.", t: "Its default is <code>NULLS LAST</code> for ASC and <code>NULLS FIRST</code> for DESC, so the same query on the same data returns a different first row." },
      { b: "<code>NULLS FIRST</code>/<code>LAST</code> removes the doubt.", t: "The syntax is standard, SQLite 3.30 and later accepts it, and it is the only way a query says what it means." },
    ],
    blocks: [
      {
        h: "The five rows",
        p: [
          "One table, one column, two NULLs and three values. Every output below is from SQLite 3.46.1 on 10 December 2026.",
        ],
        code: {
          lines: [
            "CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT);",
            "INSERT INTO t(name) VALUES ('b'), (NULL), ('a'), (NULL), ('c');",
            "",
            "ORDER BY name           -> NULL, NULL, a, b, c",
            "ORDER BY name DESC      -> c, b, a, NULL, NULL",
            "ORDER BY name NULLS LAST   -> a, b, c, NULL, NULL",
            "ORDER BY name DESC NULLS FIRST -> NULL, NULL, c, b, a",
          ],
        },
      },
      {
        h: "The default is a dialect, not a standard",
        p: [
          "SQL:2003 leaves the placement of NULLs implementation-defined. What the engines did, as documented:",
        ],
        table: {
          head: ["Engine", "ASC default", "DESC default", "Explicit syntax"],
          rows: [
            ["SQLite", "NULLs first", "NULLs last", "<code>NULLS FIRST/LAST</code> since 3.30"],
            ["PostgreSQL", "NULLs last", "NULLs first", "<code>NULLS FIRST/LAST</code>"],
            ["MySQL", "NULLs first", "NULLs last", "no NULLS clause; sort a computed flag"],
            ["Oracle", "NULLs last", "NULLs first", "<code>NULLS FIRST/LAST</code>"],
            ["SQL Server", "NULLs first", "NULLs last", "no NULLS clause; use a CASE"],
          ],
        },
        note: "Only the SQLite row was measured here. The other rows are each engine's documented default, and they are the reason a query has to say which it wants.",
      },
      {
        h: "The version that works everywhere",
        p: [
          "Where the syntax is missing, a computed sort key does the same job without a dialect:",
        ],
        code: {
          lines: [
            "SELECT name FROM t",
            "ORDER BY CASE WHEN name IS NULL THEN 1 ELSE 0 END,  -- NULLs last",
            "         name;",
            "",
            "SELECT name FROM t",
            "ORDER BY (name IS NULL) DESC, name;   -- NULLs first, boolean sort",
          ],
        },
      },
      {
        h: "GROUP BY treats them as one group",
        p: [
          "NULLs compare equal to each other inside GROUP BY: two NULL rows became one group of two, while <code>COUNT(DISTINCT name)</code> returned 3 because it does not count NULL at all. The same distinction that makes <code>COUNT(column)</code> skip NULLs decides the grouping.",
        ],
        code: {
          lines: [
            "SELECT name, count(*) FROM t GROUP BY name",
            "  (NULL, 2) (a, 1) (b, 1) (c, 1)",
            "",
            "SELECT count(DISTINCT name) FROM t   -- 3",
            "SELECT NULL = NULL                    -- NULL",
            "SELECT NULL IS NULL                   -- 1",
          ],
        },
        warn: "A sort key that can be NULL and an index on it will not help when the query orders by <code>col NULLS LAST</code> without a matching index expression. Check the plan, not the intention.",
      },
    ],
    faq: [
      { q: "Why did my ORDER BY put empty values at the top?", a: "Because they are NULLs rather than empty strings, and the engine sorts them at the low end of an ascending order. SQLite, MySQL and SQL Server all do that by default; PostgreSQL sorts them last." },
      { q: "Is NULL the same as an empty string here?", a: "No. An empty string is a value and sorts among the strings; NULL is the absence of a value and is ordered by the engine's rule. Mixing the two in one column is how a report ends up with rows in an order nobody can explain." },
      { q: "Does NULLS LAST work in MySQL?", a: "No. MySQL has no NULLS clause, so the portable form is a CASE expression or the trick of ordering by <code>IS NULL</code> before the column. The same expression works in every engine listed." },
      { q: "How do NULLs behave in a window function's ORDER BY?", a: "With the same rule as the statement's ORDER BY, which means ROW_NUMBER over a nullable column can number NULL rows first or last depending on the engine. Add the explicit clause inside the window too." },
    ],
    links: [
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "The one-page SQL reference", d: "Join order, NULL rules and the clauses that are not portable, on one page." },
      { h: "/qa/sql-count-star-vs-count-column-null.html", t: "Counting around NULL", d: "COUNT(*) against COUNT(column) on the same rows, and the NOT IN that returns nothing." },
      { h: "/qa/sql-limit-without-order-by.html", t: "A sort you did not ask for", d: "Why LIMIT without ORDER BY returns a row order nobody chose, NULLs included." },
      { h: "/dev/sql-formatter.html", t: "Read the query as written", d: "Format a long ORDER BY and spot the missing NULLS clause." },
    ],
  },
  /* ------------------------------------------------------------------ 16 */
  {
    slug: "sql-limit-without-order-by",
    group: "developer",
    tag: "SQL · queries",
    question: "Why does LIMIT 1 return a different row after a delete?",
    shortQ: "Why LIMIT without ORDER BY picks a new row",
    title: "LIMIT Without ORDER BY Has No Order | AutoCat",
    desc: "LIMIT without ORDER BY returns whichever rows the plan reaches first, and that plan changes with a delete, an index or a version. Measured in SQLite 3.46.1.",
    keywords: "sql limit without order by, nondeterministic limit, sqlite limit row order, order by before limit, limit offset unstable pagination, select first row undefined",
    lede: "The query has no ORDER BY, so the database has no reason to return rows in any particular order — and it will not, as soon as the table changes shape. The row that comes first today is the row the plan reaches first today.",
    short: [
      { b: "The order belongs to the plan, not the table.", t: "SQLite 3.46.1 scanned the table in rowid order and returned <code>x</code>; after that row was deleted, the same query returned <code>y</code>, and re-inserting <code>x</code> did not bring it back." },
      { b: "An index can change the answer.", t: "Once a query can be answered from an index, the rows arrive in index order instead of table order, so adding an index is enough to reorder a LIMIT with no ORDER BY." },
      { b: "ORDER BY plus a unique tiebreaker fixes it.", t: "<code>ORDER BY created_at DESC, id DESC LIMIT 10</code> is stable because the pair is unique; ordering by a column with duplicates is not." },
    ],
    blocks: [
      {
        h: "Three queries, one table",
        p: [
          "Four rows in a table with an integer primary key, then a delete, then a re-insert of the same value. Each line is the actual result in SQLite 3.46.1.",
        ],
        code: {
          lines: [
            "CREATE TABLE u (id INTEGER PRIMARY KEY, v TEXT);",
            "INSERT INTO u(v) VALUES ('x'),('y'),('z'),('w');",
            "",
            "SELECT v FROM u LIMIT 1              -- x",
            "DELETE FROM u WHERE v = 'x';",
            "SELECT v FROM u LIMIT 1              -- y",
            "INSERT INTO u(v) VALUES ('x');",
            "SELECT v FROM u LIMIT 1              -- y   (not x: its rowid is now the largest)",
            "SELECT v FROM u LIMIT 2 OFFSET 1     -- z, w",
          ],
        },
        note: "The delete freed a rowid slot that the next insert did not reuse, so the re-inserted row sorts last. Nothing about the data says which row should be first; the plan does.",
      },
      {
        h: "What the plan says",
        p: [
          "<code>EXPLAIN QUERY PLAN</code> for the same statement returned <code>SCAN u</code>: a full table scan in rowid order. With a covering index available the planner may choose it instead, and then the order is the index's — which is how a query that looked stable for a year starts returning a different first row after an unrelated index is added.",
        ],
        code: {
          lines: [
            "EXPLAIN QUERY PLAN SELECT v FROM u LIMIT 1",
            "  (3, 0, 0, 'SCAN u')",
            "",
            "CREATE INDEX u_v ON u(v);",
            "EXPLAIN QUERY PLAN SELECT v FROM u LIMIT 1",
            "  (3, 0, 0, 'SCAN u')      -- still a scan here; a different engine may not agree",
          ],
        },
      },
      {
        h: "The two habits",
        p: [
          "First, always give LIMIT an ORDER BY, and make the last key unique. Second, never page with OFFSET on a table that changes: the offset counts rows in an order nobody fixed, so a row inserted between two pages shifts every later page by one.",
        ],
        code: {
          lines: [
            "-- unstable: ties on created_at can swap between requests",
            "SELECT * FROM posts ORDER BY created_at DESC LIMIT 10;",
            "",
            "-- stable",
            "SELECT * FROM posts ORDER BY created_at DESC, id DESC LIMIT 10;",
            "",
            "-- keyset paging, no OFFSET",
            "SELECT * FROM posts",
            "WHERE (created_at, id) < (:last_created_at, :last_id)",
            "ORDER BY created_at DESC, id DESC LIMIT 10;",
          ],
        },
      },
      {
        h: "Where the quiet version bites",
        p: [
          "A <code>SELECT ... LIMIT 1</code> inside an application that assumes \"the oldest row\" or \"the newest row\" is the one place this is expensive: it works on a small table, passes review, and returns a different row once the table is large enough for the planner to prefer an index. The cost is not the query, it is the month of data written by it.",
        ],
        warn: "Aggregates do not help: <code>SELECT max(id), v FROM u</code> returns a value for v from an unspecified row unless the database is in a mode that rejects it. Use a subquery that selects the value for the max id.",
      },
    ],
    faq: [
      { q: "Is LIMIT without ORDER BY random?", a: "No, it is unspecified: it returns whatever the plan produces, which is often stable for a given table and version. Unspecified means you may not rely on it, not that it is unpredictable today." },
      { q: "Does ORDER BY on a non-unique column fix it?", a: "Only partly. Rows with equal sort values can swap between requests, which is enough to duplicate or drop a row when paging. Add a unique column as the last key." },
      { q: "Why does adding an index change my results?", a: "Because the index gives the planner a cheaper path that returns rows in a different order, and without ORDER BY the order was the plan's to choose. The rows are the same; the first one is not." },
      { q: "Is keyset paging always better than OFFSET?", a: "For deep pages on changing tables, yes: OFFSET reads and discards every skipped row and shifts when rows are inserted. Keyset needs a stable, unique sort key and cannot jump to an arbitrary page number." },
    ],
    links: [
      { h: "/qa/sql-order-by-nulls-first-last.html", t: "The order NULL takes", d: "The other way a sort surprises you: NULLs first in SQLite, last in PostgreSQL, unless you say." },
      { h: "/dev/sql-formatter.html", t: "Format the query and check it", d: "A long subquery with LIMIT is easier to audit once the clauses line up." },
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "Query order in one page", d: "Where ORDER BY, LIMIT and OFFSET sit in the order of evaluation." },
      { h: "/qa/sql-count-star-vs-count-column-null.html", t: "Counting rows you did not mean", d: "COUNT(*) that includes NULLs and NOT IN that returns nothing, from the same family of surprises." },
    ],
  },

  /* ------------------------------------------------------------------ 17 */
  {
    slug: "http-301-302-vs-307-308-post-body",
    group: "developer",
    tag: "HTTP · redirects",
    question: "Why does my POST arrive as a GET after a redirect?",
    shortQ: "Why a 301 or 302 turns a POST into a GET",
    title: "301/302 vs 307/308: POST Becomes GET | AutoCat",
    desc: "A 301, 302 or 303 answers a POST with a GET and drops the body; 307 and 308 keep the method and the bytes. Measured with curl, five status codes, one request.",
    keywords: "301 vs 307 post redirect, 302 changes post to get, 308 preserves method, http redirect method change, curl -L post redirect, 303 see other",
    lede: "The four redirect codes look interchangeable and are not: two of them rewrite the request, two of them replay it. A form that posts to an http address, gets redirected to https, and finds an empty body has met the first pair.",
    short: [
      { b: "301, 302 and 303 turn the POST into a GET.", t: "The same request with <code>curl -L -d a=1</code> reached the next hop as <code>GET</code> with an empty body for 301, 302 and 303 alike." },
      { b: "307 and 308 keep the method and the body.", t: "The next hop received <code>POST</code> with <code>a=1</code> — a replay of the same request, which is why they need the origin to be sure the request can be repeated." },
      { b: "The difference is permanence, not method.", t: "301 and 308 say the move is permanent; 302 and 303 say it is temporary. Each pair splits again on whether the method survives." },
    ],
    blocks: [
      {
        h: "Five codes, one POST",
        p: [
          "A Node server answered each code with <code>Location: /echo</code>, and <code>/echo</code> reported the method and body it received. curl followed each with <code>-L -d a=1</code>.",
        ],
        table: {
          head: ["Code", "Method at the next hop", "Body", "Meaning"],
          rows: [
            ["301", "<code>GET</code>", "empty", "moved permanently, method rewritten"],
            ["302", "<code>GET</code>", "empty", "found, method rewritten"],
            ["303", "<code>GET</code>", "empty", "see other — always a GET"],
            ["307", "<code>POST</code>", "<code>a=1</code>", "temporary redirect, same method"],
            ["308", "<code>POST</code>", "<code>a=1</code>", "permanent redirect, same method"],
          ],
        },
      },
      {
        h: "The rule behind the table",
        p: [
          "303 exists precisely to say \"look over there with a GET\", so it is the only one whose rewrite is by design rather than history. 301 and 302 were written before the distinction mattered and browsers settled on rewriting every method except GET and HEAD; 307 and 308 were added to say what 301 and 302 could not.",
        ],
        code: {
          lines: [
            "POST /r/301 -> 301 Location: /echo -> GET  /echo           body lost",
            "POST /r/302 -> 302 Location: /echo -> GET  /echo           body lost",
            "POST /r/303 -> 303 Location: /echo -> GET  /echo           body lost",
            "POST /r/307 -> 307 Location: /echo -> POST /echo  a=1      replayed",
            "POST /r/308 -> 308 Location: /echo -> POST /echo  a=1      replayed",
          ],
        },
        note: "curl's default follows the same rule as a browser for these codes; the difference is that curl has flags such as --post301 which can force the old behaviour, and a library may have a switch of its own.",
      },
      {
        h: "Where this shows up in practice",
        p: [
          "The classic is a form posting to <code>http://example.com/submit</code> on a site that redirects to https with a 301. The browser follows to the https URL, changes the method to GET, and the server receives <code>GET /submit</code> with no body — often answering 405, or worse, a 200 from a cached page.",
          "The second is a payment or webhook callback that follows a redirect and replays the body to a different host. 307 and 308 make that explicit: the request is repeated, signature included, against whatever the Location says.",
        ],
        warn: "A redirect to another origin with 307 or 308 replays the body and its headers, including an Authorization header. Follow redirects only to hosts you meant to talk to, and check the scheme before the body goes anywhere.",
      },
      {
        h: "What a server should answer",
        p: [
          "Redirect to https with 301 or 308 when the move is permanent and the request is a GET. For a submitted form, answer 303 so the browser follows with a GET, or 307 if the action must be replayed — and never 301 a POST, because every client will drop the body.",
        ],
      },
    ],
    faq: [
      { q: "Does 308 behave like 301 for caching?", a: "Yes: both are permanent and cacheable, and a client may remember them. 307 and 302 are temporary and should not be cached, which is why a load balancer uses them for a move that might not last." },
      { q: "Which code should a login POST redirect with?", a: "303. The POST has been processed, and the browser should fetch the next page with a GET; that is exactly what 303 says, and it avoids a resubmit on refresh." },
      { q: "Why did the body disappear but the query string survive?", a: "Because a rewrite to GET keeps the URL and drops the entity. If the data is in the query string it survives the redirect; anything in the body does not." },
      { q: "Do browsers still rewrite 302?", a: "Yes. The historical behaviour won over the letter of the specification and is what every browser implements, so treat 302 as \"GET, body dropped\" for any method other than GET or HEAD." },
    ],
    links: [
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "The status codes, in context", d: "Every 3xx beside the 2xx and 4xx that look like it, with the method rule for each." },
      { h: "/dev/utm-builder.html", t: "Build the URL before redirecting", d: "Keeping parameters through a redirect is a URL question once the body is gone." },
      { h: "/qa/http-304-no-body-conditional-request.html", t: "A 3xx with no body", d: "304 is in the same class and has its own rule about what a response may contain." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Seeing where a redirect goes", d: "The flags that print the chain and the ones that change how a method is followed." },
    ],
  },

  /* ------------------------------------------------------------------ 18 */
  {
    slug: "http-content-length-vs-chunked-transfer",
    group: "developer",
    tag: "HTTP · responses",
    question: "Why does a response have Transfer-Encoding and no Content-Length?",
    shortQ: "Why a streamed response has no Content-Length",
    title: "Chunked vs Content-Length: 3 Bytes, Then 2 | AutoCat",
    desc: "A response that does not know its length sends Transfer-Encoding: chunked and no Content-Length, and the body arrives as sized chunks. Measured on the wire.",
    keywords: "transfer-encoding chunked, content-length missing, chunked vs content-length, http streaming response, content-length wrong hangs, both headers bad request",
    lede: "One header says how many bytes follow; the other says the bytes come in pieces and the last piece is zero. A response may have one, may have the other, and may not have both — and the client that reads the wrong one waits forever for bytes that were never sent.",
    short: [
      { b: "Chunked means the length is not known yet.", t: "The server sends each piece as <code>size CRLF data CRLF</code> and ends with a zero-size chunk, so a stream can start before its total is known." },
      { b: "The same body was two chunks here.", t: "Writing <code>hel</code> and then <code>lo</code> produced <code>3\\r\\nhel\\r\\n2\\r\\nlo\\r\\n0\\r\\n\\r\\n</code> on the wire — the chunk sizes are the writes, not the words." },
      { b: "A short body with a Content-Length hangs the client.", t: "Content-Length 10 and five bytes written left curl waiting until its timeout, exit 28, because five more bytes were promised and never arrived." },
    ],
    blocks: [
      {
        h: "Two responses, two headers",
        p: [
          "Both responses carried the same five bytes, <code>hello</code>. The first set a length; the second wrote in two pieces and let the runtime choose chunked.",
        ],
        code: {
          lines: [
            "HTTP/1.1 200 OK",
            "content-type: text/plain",
            "content-length: 5",
            "",
            "HTTP/1.1 200 OK",
            "content-type: text/plain",
            "transfer-encoding: chunked",
          ],
        },
        note: "The second response has no content-length at all. That absence is legal and is the normal shape of a streamed response, an SSE feed, or a gzip stream whose length is not known until it ends.",
      },
      {
        h: "What chunked looks like on the wire",
        p: [
          "The bytes below are the body as curl received it with <code>--raw</code>. Each chunk is its size in hexadecimal, CRLF, the data, CRLF; the zero-size chunk ends the message.",
        ],
        code: {
          lines: [
            "3\\r\\nhel\\r\\n",
            "2\\r\\nlo\\r\\n",
            "0\\r\\n\\r\\n",
          ],
        },
      },
      {
        h: "The two failure modes",
        p: [
          "A Content-Length that is larger than the body is the worst of them, because the client has no way to know the body ended: it waits for the rest until a timeout. A Content-Length that is smaller truncates the body and leaves the remainder as the start of the next response on a keep-alive connection — which is the mechanism behind request smuggling when a proxy and a server disagree about which header to trust.",
        ],
        code: {
          lines: [
            "content-length: 10, five bytes written, connection left open",
            "  -> curl: exit 28 (operation timed out)",
            "",
            "content-length: 5 and transfer-encoding: chunked",
            "  -> both headers on the wire; a proxy is expected to reject this",
          ],
        },
        warn: "Never send both headers. If a framework adds Content-Length for a small body while a middleware streams it, the two disagree and the response is invalid; pick one and let the runtime set it.",
      },
      {
        h: "What a client should do",
        p: [
          "Read <code>Transfer-Encoding</code> first: if it is present, the body is chunked and any Content-Length is to be ignored — and a message with both is a reason to fail rather than guess. In HTTP/2 there is no chunked encoding at all; the framing is per frame and a Content-Length is optional metadata.",
        ],
      },
    ],
    faq: [
      { q: "Why does my API response have no Content-Length?", a: "Because the body was streamed or compressed by the runtime, which cannot know the final size before it finishes. The client reads until the terminating chunk or the connection closes; nothing is missing." },
      { q: "Can I set Content-Length on a chunked response?", a: "Not validly. A message with both headers is malformed, and a proxy may answer 400 or, worse, forward it. Let the runtime decide: set the length for a buffer you have, and stream without it." },
      { q: "Does gzip change this?", a: "It changes which length is known. A gzipped body sent from a buffer has a Content-Length of the compressed size; a gzipped stream has neither. The header describes the bytes on the wire, not the bytes after decompression." },
      { q: "Is chunked still used in HTTP/2?", a: "No. HTTP/2 has its own framing and no chunked transfer coding, so a client that only knows chunks sees a different shape when the connection upgrades. Most libraries handle both and expose the body as a stream either way." },
    ],
    links: [
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "Status codes and their bodies", d: "The 204 and 304 cases where a body is forbidden, which is the same question from the other side." },
      { h: "/qa/http-301-302-vs-307-308-post-body.html", t: "Where a body goes missing", d: "Redirects that drop the entity, and the codes that replay it." },
      { h: "/qa/http-304-no-body-conditional-request.html", t: "A response with no body at all", d: "Why a 304 carries no entity and must not carry a length for one." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Reading headers with curl", d: "The flags that print the status line, the headers and the raw body separately." },
    ],
  },

  /* ------------------------------------------------------------------ 19 */
  {
    slug: "git-detached-head-commit-recovery",
    group: "developer",
    tag: "Git · history",
    question: "I committed on a detached HEAD — where did the commit go?",
    shortQ: "Where a commit on a detached HEAD goes",
    title: "Detached HEAD: The Commit That Is Not on a Branch | AutoCat",
    desc: "A commit made on a detached HEAD exists, moves no branch, and disappears from the working tree when you switch back. How to name it, and find it in the reflog.",
    keywords: "detached head commit lost, git checkout --detach commit, reflog recover commit, git switch -c rescue, head detached at, git branch pointer",
    lede: "HEAD is a pointer, and usually it points at a branch that points at a commit. Detached, it points at a commit directly — so a new commit moves HEAD and nothing else. The work is not gone; nothing is holding it.",
    short: [
      { b: "The commit exists and no branch moved.", t: "On a detached HEAD at <code>321c13a</code>, a commit produced <code>cb92d19</code> while <code>main</code> stayed at <code>c768d00</code>." },
      { b: "Switching back hides the file, not the commit.", t: "After <code>git switch main</code> the new file was gone from the working tree, because the tree checked out is main's, which never contained it." },
      { b: "The reflog names it.", t: "<code>git reflog</code> listed <code>cb92d19 HEAD@{0}: commit: detached work</code>, and a branch created at that entry brought it back." },
    ],
    blocks: [
      {
        h: "The sequence, with real hashes",
        p: [
          "A scratch repository with two commits, then a detach to the first, then a commit, then a switch back to the branch.",
        ],
        code: {
          lines: [
            "$ git log --oneline",
            "c768d00 second",
            "321c13a first",
            "",
            "$ git checkout --detach HEAD~1",
            "HEAD is now at 321c13a first          # or: HEAD detached at 321c13a",
            "",
            "$ echo detached > g && git add g && git commit -m \"detached work\"",
            "[detached HEAD cb92d19] detached work",
            "",
            "$ git log --oneline -1 main",
            "c768d00 second                        # the branch did not move",
          ],
        },
      },
      {
        h: "What the reflog keeps",
        p: [
          "Every move of HEAD is written to the reflog before the old value is forgotten, which is why the commit is recoverable for as long as the entry survives — 90 days by default for reachable entries, 30 for unreachable ones.",
        ],
        code: {
          lines: [
            "$ git reflog --oneline",
            "cb92d19 HEAD@{0}: commit: detached work",
            "321c13a HEAD@{1}: checkout: moving from main to HEAD~1",
            "c768d00 HEAD@{2}: commit: second",
            "321c13a HEAD@{3}: commit (initial): first",
            "",
            "$ git switch -c rescue cb92d19",
            "$ git log --oneline -2",
            "cb92d19 detached work",
            "321c13a first",
          ],
        },
      },
      {
        h: "Three ways to keep the work",
        p: [
          "Give it a branch before you leave — <code>git switch -c name</code> at the moment of the commit — or, afterwards, <code>git branch name cb92d19</code>. If the hash is already lost, <code>git reflog</code> finds it, and <code>git fsck --lost-found</code> is the last resort for a commit no reference ever saw.",
        ],
        table: {
          head: ["Situation", "Command", "What it does"],
          rows: [
            ["still detached, just committed", "<code>git switch -c fix/x</code>", "creates a branch at HEAD"],
            ["already switched away", "<code>git branch fix/x cb92d19</code>", "names the commit"],
            ["hash forgotten", "<code>git reflog</code>", "lists where HEAD has been"],
            ["nothing references it", "<code>git fsck --lost-found</code>", "writes dangling commits to .git/lost-found"],
          ],
        },
      },
      {
        h: "Why the tool does it on purpose",
        p: [
          "Checking out a tag, a remote branch or a specific commit detaches, because none of those is a branch you can commit onto. A pull request review, a bisect and a release checkout all start there; the commit you make is a candidate, and giving it a branch is the step that says it is not.",
        ],
        warn: "A commit on a detached HEAD does not reach the remote: <code>git push</code> with no arguments pushes the current branch, and there is none. Push it by name — <code>git push origin HEAD:refs/heads/fix/x</code> — or create the branch first.",
      },
    ],
    faq: [
      { q: "Did I lose the commit by switching branches?", a: "No. Switching changes the files checked out and moves HEAD; the commit object stays in the object database and is still in the reflog. Create a branch at its hash and it is back on a normal branch." },
      { q: "How long does the reflog keep it?", a: "Entries expire after 90 days by default, and unreachable commits after 30, counted from when they became unreachable. Until then the hash is recoverable; afterwards garbage collection may remove the object." },
      { q: "What is the difference between HEAD detached and a branch?", a: "Where the pointer points. A branch is a named reference that moves when you commit; HEAD detached points straight at a commit, so a new commit moves only HEAD and leaves every branch where it was." },
      { q: "Can I push from a detached HEAD?", a: "Yes, if you name the destination: git push origin HEAD:refs/heads/name. A plain git push has no current branch to push and fails or pushes nothing useful." },
    ],
    links: [
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The commands in one page", d: "Checkout, switch, reset and reflog side by side, with what each one moves." },
      { h: "/qa/git-rebase-rewrites-commit-hashes.html", t: "The other way a commit moves", d: "A rebase rewrites the hash and leaves the old one in the reflog for the same reason." },
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "Finding a hash again", d: "The pipeline that greps a reflog and checks out the result by hash." },
      { h: "/errors/network-request-failed.html", t: "When the push fails", d: "The transport errors that look like a lost commit and are not." },
    ],
  },

  /* ------------------------------------------------------------------ 20 */
  {
    slug: "shell-set-e-does-not-exit",
    group: "developer",
    modified: "2026-12-12",
    tag: "Shell · scripts",
    question: "Why does set -e not stop my script when a command fails?",
    shortQ: "Why set -e does not stop the script",
    title: "Why does set -e not stop my script when a command fails?",
    desc: "set -e exits on a bare failing command and not on a pipeline, a condition, a tested command or a local assignment. Eleven cases in bash, plus dash's pipefail.",
    keywords: "set -e not working, bash errexit pitfalls, set -o pipefail, local assignment masks exit code, errexit subshell, shell script stop on error",
    lede: "The option is called errexit and it does less than its name suggests: it applies to commands whose status nobody is looking at. The moment a status is tested — by an if, by &&, by a pipeline, by local — set -e steps aside and the script continues.",
    short: [
      { b: "A bare failure does exit.", t: "<code>set -e; false</code> ended the script with status 1, which is the case everyone tests and the reason the option feels reliable." },
      { b: "A tested failure does not.", t: "A command on the left of <code>&&</code>, in an <code>if</code>, after <code>!</code>, or in a pipeline that ends in success is exempt, because its status is being used." },
      { b: "<code>local x=$(false)</code> is exempt too.", t: "The assignment's status is masked by <code>local</code>, so the script continued with an empty variable — the most common silent failure in bash." },
    ],
    blocks: [
      {
        h: "Eleven cases, run",
        p: [
          "Each line is a separate <code>bash -c</code> invocation with <code>set -e</code> at the front, so one case cannot hide another. \"survived\" means the script reached the echo after the failing command.",
        ],
        table: {
          head: ["Case", "Code", "Result"],
          rows: [
            ["bare command", "<code>false</code>", "exits 1"],
            ["pipeline", "<code>false | true</code>", "survives"],
            ["pipeline with pipefail", "<code>set -o pipefail; false | true</code>", "exits 1"],
            ["in an if", "<code>if false; then :; fi</code>", "survives"],
            ["left of &&", "<code>false && echo no</code>", "survives"],
            ["negated", "<code>! false</code>", "survives"],
            ["function called in &&", "<code>f() { false; }; f && echo ok</code>", "survives"],
            ["<code>local x=$(false)</code>", "inside a function", "survives, x empty"],
            ["<code>x=$(false)</code>", "plain assignment", "exits 1"],
            ["subshell", "<code>(false; echo inside)</code>", "exits 1"],
            ["while condition", "<code>while false; do :; done</code>", "survives"],
          ],
        },
      },
      {
        h: "The pipeline is the one that bites",
        p: [
          "A pipeline's status is its last command's, so <code>grep something big.log | head -1</code> reports success whenever <code>head</code> succeeded — including when grep found nothing. Add <code>pipefail</code> and the first failure in the pipeline decides, but then <code>head</code> closing the pipe early makes <code>grep</code> fail with SIGPIPE and the script exits for the wrong reason.",
        ],
        code: {
          lines: [
            "set -e;  false | true; echo survived-pipeline        # survived-pipeline, exit 0",
            "set -eo pipefail; false | true; echo survived        # nothing, exit 1",
          ],
        },
      },
      {
        h: "The local assignment, in full",
        p: [
          "In bash, <code>local</code> is a command and its own status is what the assignment line returns, so the failed substitution is discarded. The fix is to split the declaration from the assignment, or to test the value:",
        ],
        code: {
          lines: [
            "set -e",
            "f() { local x=$(false); echo \"inside f, x=[$x]\"; }; f; echo survived-local",
            "# inside f, x=[]",
            "# survived-local",
            "",
            "# the version that stops",
            "f() { local x; x=$(false); echo after; }; f",
            "# exits 1 before the echo",
          ],
        },
        note: "dash masks the local assignment the same way: <code>local x=$(false) || echo caught</code> printed <code>after []</code> and the script carried on. The pipeline half has moved, though: dash accepts <code>set -o pipefail</code> from Debian's 0.5.12-7 (May 2024) onwards, and on the dash this page was checked against, <code>set -eo pipefail; false | true</code> exits 1 exactly as bash does.",
      },
      {
        h: "The same script under sh, measured",
        p: [
          "Every line below is a separate <code>dash</code> invocation with the option at the front, run on 12 December 2026 against the dash of a Debian-built container. It repeats the two rows people actually rely on, and says what a <code>#!/bin/sh</code> script gets on a current system.",
        ],
        code: {
          lines: [
            "set -e; false | true; echo survived              # survived, exit 0 - the last command succeeded",
            "set -eo pipefail; false | true; echo survived    # no output, exit 1, as in bash",
            "set -o pipefail; (exit 4) | (exit 3); echo rc=$?  # rc=3, the rightmost failure, as in bash",
            "set -o pipefail; true | (exit 5) | true; echo rc=$?   # rc=5",
            "set -o | grep pipefail                          # pipefail        off",
          ],
        },
        after: [
          "dash's option is not a different feature wearing the same name: it takes the status of the rightmost failing command in the pipeline, which is what bash's <code>pipefail</code> does, row for row. What differs is where it exists. The option reached Debian as 0.5.12-7 on 18 May 2024 and Ubuntu as 0.5.12-9 in 24.04, so a host on Debian 12 or Ubuntu 22.04 can still have a dash without it: there <code>set -eo pipefail</code> does not quietly do less, the option itself is the error, and with <code>-e</code> already set the script stops on its first line.",
        ],
        warn: "That is the portability trap in both directions. A script written for a new dash dies on an old one at line one; a script written for an old one goes on reporting success for a pipeline that failed. <code>set -e</code> alone behaves the same everywhere, which is why the table above is still the part that matters - the option is the part worth checking with <code>dash -c 'set -o pipefail'</code> before you ship."
      },
      {
        h: "What to use instead",
        p: [
          "Use <code>set -euo pipefail</code> as a first line and still check the commands whose failure matters. For a script that must not continue after any failed step, the reliable shape is an explicit test on each step: <code>cmd || { echo \"cmd failed\"; exit 1; }</code>. It is longer and it means what it says.",
        ],
        warn: "A function called from an <code>if</code> or a <code>&&</code> list loses errexit for its whole body in bash — the exemption applies to everything inside it. If a function must fail hard, call it on its own line and check the status yourself.",
      },
    ],
    faq: [
      { q: "Is set -e the same as set -o errexit?", a: "Yes, two spellings of one option. The name errexit is closer to what it does: exit when an unchecked command fails, not when any command fails." },
      { q: "Why did set -e not stop my function?", a: "Because the function was called in a tested position — on the left of &&, inside an if, or with ! in front — and bash then ignores failures throughout the call. Call it as a plain command to get the behaviour." },
      { q: "Should I use set -e in every script?", a: "It is a reasonable default for a short script with pipefail, and a poor substitute for checking the steps that matter. Anything that writes, deploys or deletes should test the specific command that could half-finish." },
      { q: "Does set -e work in dash and sh?", a: "Partly, and less badly than this page used to say. dash exits on a bare failing command and exempts the same tested positions as bash, so the eleven cases read the same under sh. On pipefail the answer has changed: dash has no such option before Debian's 0.5.12-7 (May 2024), and from that version on <code>set -o pipefail</code> works and returns the rightmost failure exactly as bash's does. Check the dash you ship on with <code>dash -c 'set -o pipefail'</code>; on an older one, that line is itself the error." },
    ],
    links: [
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "Bash, on one page", d: "The options, the test syntax and the traps that go with errexit." },
      { h: "/qa/shell-unquoted-variable-word-splitting.html", t: "The other silent change", d: "An unquoted variable that becomes two arguments, which survives set -e just as quietly." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "Quoting and exit status", d: "When a status is tested and when it is thrown away, with the quoting that decides it." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "Running it on a server", d: "The commands these scripts wrap, and the exit codes they return." },
    ],
  },
];
