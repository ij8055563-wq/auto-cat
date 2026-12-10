#!/usr/bin/env node
/* =====================================================================
   Batch 5 of the /qa/ cluster: the last three of the fifteen. Base64 and
   UTF-8 in a browser, a UUID that sorts and one that does not, and a 304
   that carries no body.

   Run on 2026-12-10: node 22.14.0 for btoa/atob and the HTTP server
   (the raw response was captured over a TCP socket, not through fetch),
   Python 3.12.16 with SQLite 3.46.1 for the 500,000-row insert comparison.
   ===================================================================== */
"use strict";

const PAGES = [

  /* ================================================================ D5 */
  {
    slug: "btoa-throws-utf8-base64",
    group: "developer",
    tag: "Browser · encoding",
    question: "Why does btoa() throw on a non-ASCII string?",
    shortQ: "Why btoa() throws, and how to encode UTF-8",
    title: "Why btoa() Throws on Non-ASCII Text (and the UTF-8 Fix) | AutoCat",
    desc: "btoa() encodes one byte per character code, so a Korean name throws InvalidCharacterError and 'é' silently becomes one byte (6Q==) where UTF-8 needs two (w6k=). Use TextEncoder.",
    keywords: "btoa invalidcharactererror, atob utf8, btoa korean, unicode base64 javascript, textencoder base64, btoa é wrong, javascript base64 utf8",
    lede: "btoa() does not encode text. It encodes a string whose every character is one byte, and anything above U+00FF makes it throw while anything between U+007F and U+00FF quietly loses bytes. Both outcomes are visible in one run of node, and both are fixed by converting to bytes before encoding.",
    short: [
      { b: "btoa() takes a byte string, not text.", t: "Each character code must be at most 255; a Korean syllable is 0xAC00 and above, so the call throws InvalidCharacterError: Invalid character." },
      { b: "'é' does not throw, and that is worse.", t: "btoa('é') returns 6Q==, one byte, while the same character in UTF-8 is two bytes and encodes to w6k= — different lengths, both \"valid\" base64." },
      { b: "Encode the bytes, then base64.", t: "TextEncoder turns a string into UTF-8 bytes and a small loop or Buffer.from does the rest; atob() then needs the reverse, a byte string decoded back through TextDecoder." }
    ],
    blocks: [
      { h: "The throw and the silence, side by side", code: { lines: [
        "btoa(\"이준열\")",
        "// InvalidCharacterError: Invalid character",
        "",
        "Buffer.from(\"이준열\", \"utf8\")           // 9 bytes",
        "// ec9db4eca480ec97b4",
        "Buffer.from(\"이준열\", \"utf8\").toString(\"base64\")",
        "// 7J207KSA7Je0",
        "",
        "btoa(\"é\")      // \"6Q==\"   one byte",
        "btoa(\"e\")      // \"ZQ==\"   one byte (correct: 'e' is one byte)",
        "Buffer.from(\"é\", \"utf8\").toString(\"base64\")",
        "// \"w6k=\"    two bytes"
      ] }, p: [
        "The Korean name is nine bytes of UTF-8 and twelve base64 characters. <code>btoa</code> never gets that far: it walks the string one UTF-16 code unit at a time and refuses any code above 255. 'é' is U+00E9, which is under the limit, so the call succeeds and writes a single byte <code>0xE9</code> — not the two bytes UTF-8 would use. The output decodes cleanly on the other side into a character that is not the one you sent."
      ] },
      { h: "What atob() hands back", code: { lines: [
        "atob(\"6Q==\").charCodeAt(0).toString(16)     // \"e9\"",
        "atob(\"6Q==\")                                 // \"é\" — one character, by luck",
        "",
        "const s = atob(btoa(utf8AsLatin1));",
        "// s.length 9, s.charCodeAt(0) 236 (0xec) — a byte string, not text"
      ] }, warn: "The string <code>atob</code> returns is a byte string: every character is a byte, and any value above 127 is not what a reader will see as text. Showing it directly gives mojibake; the fix is <code>new TextDecoder().decode(bytes)</code>, not a second conversion." },
      { h: "The two conversions that work", code: { lines: [
        "// text -> base64",
        "const toB64 = s => {",
        "  const bytes = new TextEncoder().encode(s);",
        "  let bin = \"\";",
        "  bytes.forEach(b => bin += String.fromCharCode(b));",
        "  return btoa(bin);",
        "};",
        "",
        "// base64 -> text",
        "const fromB64 = b64 => {",
        "  const bin = atob(b64);",
        "  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));",
        "  return new TextDecoder().decode(bytes);",
        "};",
        "",
        "fromB64(toB64(\"이준열\")) === \"이준열\"    // true"
      ] }, p: [
        "In Node the same job is one call in each direction, because <code>Buffer</code> takes an encoding name: <code>Buffer.from(s, \"utf8\").toString(\"base64\")</code> and <code>Buffer.from(b64, \"base64\").toString(\"utf8\")</code>. The browser needs the two-step form because <code>btoa</code> and <code>atob</code> are the only base64 functions on the global object and neither takes an encoding." ]
      },
      { h: "The characters that break in silence", table: {
        head: ["Input", "Code point", "btoa()", "UTF-8 base64"],
        rows: [
          ["<code>e</code>", "U+0065", "<code>ZQ==</code>", "<code>ZQ==</code>"],
          ["<code>é</code>", "U+00E9", "<code>6Q==</code>", "<code>w6k=</code>"],
          ["<code>€</code>", "U+20AC", "throws", "<code>4oKs</code>"],
          ["<code>이</code>", "U+C774", "throws", "<code>7J20</code>"],
          ["<code>😺</code>", "U+1F63A", "throws", "<code>8J+Yug==</code>"]
        ]
      }, p: [
        "The table is the whole failure mode: the only row where the two columns agree is the one where the character is ASCII. Everything else either throws or produces a different number of bytes than the receiver expects — and a receiver that checks a length or a signature will report a mismatch it cannot explain."
      ] },
      { h: "Where this shows up in real code", ul: [
        "<b>A Basic auth header.</b> <code>btoa(user + ':' + pass)</code> works until a password contains an accent or the username is Korean, and then the request either throws or sends the wrong bytes.",
        "<b>A data URL for a canvas.</b> The base64 in a data URL is bytes, and text drawn on a canvas is not the same thing as a string encoded with <code>btoa</code>.",
        "<b>An API that signs a body.</b> A signature computed over a mis-encoded body fails on the server with \"invalid signature\" and no hint that an accent was the cause.",
        "<b>Any value that comes from a user.</b> Names, addresses and messages are not ASCII, which is why the throwing case is more common in production than in the test suite."
      ], note: "The limit is worth remembering as a number: <code>btoa</code> accepts code points 0 to 255. UTF-8 accepts everything, and the two encodings agree only below 128." }
    ],
    faq: [
      { q: "Why does btoa throw InvalidCharacterError?", a: "Because the string contains a character whose code unit is above 255. btoa treats the string as a sequence of bytes and refuses anything that cannot be one, so a Korean syllable, a euro sign or an emoji all fail before any encoding happens." },
      { q: "Is Buffer.from(x, 'utf8').toString('base64') the same as btoa?", a: "No. Buffer encodes the string as UTF-8 and then base64s the bytes, which is what every other system expects. btoa base64s the character codes, so the two agree only for pure ASCII." },
      { q: "How do I decode base64 in a browser without Buffer?", a: "atob gives a byte string, then Uint8Array.from(bin, c => c.charCodeAt(0)) and TextDecoder turn it back into text. Skipping the second step is why decoded text looks like mojibake." },
      { q: "Does this affect Base64URL?", a: "The encoding problem is the same and the alphabet is different. Base64URL replaces + and / with - and _ and drops the padding, which matters when the value travels in a URL or a token segment; the UTF-8 conversion in front of it does not change." },
      { q: "Is btoa a security function?", a: "No. Base64 is an encoding and anyone can reverse it; the only thing it hides is the shape of the bytes. Treating an encoded value as protected is a separate bug that tends to follow this one." }
    ],
    links: [
      { h: "/dev/base64-url.html", t: "Base64 and Base64URL, with UTF-8", d: "Encode and decode both alphabets, see the byte length, and watch a Korean string round-trip correctly." },
      { h: "/qa/base64-vs-base64url-jwt-padding.html", t: "Why JWT uses Base64URL", d: "The two characters that decide whether a token survives a URL, and why the padding is dropped." },
      { h: "/cheatsheets/base64-url-encoding-cheatsheet.html", t: "Base64URL on one page", d: "The alphabet, the padding rule, the conversion lines and the places each form is required." }
    ]
  },

  /* ================================================================ D6 */
  {
    slug: "uuid-v4-vs-v7-index-locality",
    group: "developer",
    tag: "Data · identifiers",
    question: "Why do random UUID primary keys slow down inserts?",
    shortQ: "Why random UUID primary keys slow inserts",
    title: "UUID v4 vs v7: Why Random Keys Slow Down Inserts | AutoCat",
    desc: "500,000 rows with a 2 MB cache took 1.56 s with random v4 keys and 0.83 s with time-ordered v7 on SQLite. The first 48 bits of a v7 are a millisecond timestamp, and that is the fix.",
    keywords: "uuid v4 vs v7, uuid primary key performance, uuidv7 timestamp, random uuid index fragmentation, uuid v7 layout, time ordered uuid",
    lede: "A v4 UUID is random in every bit, so every new row lands in a random page of a B-tree index. A v7 UUID starts with a 48-bit millisecond timestamp, so new rows arrive at the right edge of the index — and the difference is measurable on a laptop-sized table.",
    short: [
      { b: "Random keys scatter the writes.", t: "Every insert into a B-tree of random keys touches a different leaf page, so the pages a working set needs grow with the table instead of staying at its edge." },
      { b: "v7 puts time in the first 48 bits.", t: "The layout is a big-endian millisecond timestamp, a version nibble, 12 random bits, a variant, then 62 random bits — so sorting the text sorts by creation time." },
      { b: "The difference was 1.56 s against 0.83 s.", t: "500,000 inserts into the same table with a 2 MB cache: 1.56 s for v4 and 0.83 s for v7 in SQLite 3.46.1, with the same file size to within a megabyte." }
    ],
    blocks: [
      { h: "Sorting is the whole difference", p: [
        "Five v4 UUIDs and five v7 UUIDs, each generated in a loop and then sorted. The v4 set comes back in an order unrelated to the order it was created; the v7 set comes back in creation order, because the timestamp is the high bits:"
      ], code: { lines: [
        "v4, sorted:",
        "  557af459-61cf-4bc2-85d0-5c7cb0566970",
        "  6333f1a3-76ff-428f-8288-004914b34510",
        "  972ece56-97e9-4b8f-b4d0-8f5c928e170e",
        "  f00eb521-a147-4843-9880-e3bb960083e3",
        "",
        "v7, sorted:",
        "  01a25e7d-01ea-7704-9a7a-a33681de2452",
        "  01a25e7d-01ea-78ce-86c0-11c4cbe10342",
        "  01a25e7d-01ea-7a0a-8ee2-fe2163bb2eed",
        "  01a25e7d-01ea-7ab2-9694-d92dbe753426"
      ] }, note: "The first 13 characters of every v7 above are the same, because they are the timestamp of the same minute. That shared prefix is the property an index likes: new keys sort next to old ones." },
      { h: "The layout, field by field", table: {
        head: ["Bits", "v4", "v7"],
        rows: [
          ["0–47", "random", "unix timestamp in milliseconds"],
          ["48–51", "version <code>4</code>", "version <code>7</code>"],
          ["52–63", "random", "random (12 bits)"],
          ["64–65", "variant <code>10</code>", "variant <code>10</code>"],
          ["66–127", "random", "random (62 bits)"]
        ]
      }, p: [
        "122 random bits in v4 against 74 in v7. That is still 74 bits of randomness inside one millisecond, which is far more than a table needs: two v7 values generated in the same millisecond collide only if their random halves do."
      ] },
      { h: "The insert benchmark", p: [
        "The same table, the same payload, the same 2 MB page cache, only the key order changed. Keys were generated in a loop and inserted in generation order, which is how an application writes them:"
      ], code: { lines: [
        "CREATE TABLE t (id TEXT PRIMARY KEY, v TEXT);",
        "PRAGMA journal_mode=OFF; PRAGMA synchronous=OFF; PRAGMA cache_size=-2000;   // 2 MB",
        "",
        "500,000 inserts, v4 (random keys)   1.56 s   file 67.9 MB",
        "500,000 inserts, v7 (time-ordered)  0.83 s   file 68.7 MB"
      ] }, p: [
        "The file sizes are within a megabyte of each other, which is worth saying plainly: the cost is not in the bytes, it is in the pages touched. A random key makes each insert find, load and dirty a page somewhere in the tree; an ordered key dirties the same rightmost pages until they fill. The gap grows with the number of rows and shrinks with the size of the cache."
      ], warn: "This is a SQLite measurement, not MySQL's. InnoDB pays the same shape of cost with a larger constant because of its page splits and doublewrite, and PostgreSQL pays it in the buffer cache — the direction is the same everywhere a B-tree is behind a text key, but do not quote these seconds as an InnoDB number." },
      { h: "The second gain: a range query that works", p: [
        "With v7 there is a free index on creation time. A window of rows can be selected by the key alone, and the plan says so; with v4 the same question needs a separate timestamp column and a second index:"
      ], code: { lines: [
        "-- v7: the key is the time",
        "SELECT * FROM t WHERE id >= '01a25e7d-01ea-7000-0000-000000000000'",
        "                  AND id <  '01a25e7d-01eb-0000-0000-000000000000';",
        "",
        "-- v4: needs another column",
        "SELECT * FROM t WHERE created_at >= '2026-12-10 00:00';"
      ] }, p: [
        "That is the part that survives even when the insert time difference is small on a fast machine: one index instead of two, and a primary key that is also a timeline."
      ] },
      { h: "What to do about it", ul: [
        "<b>New tables, new keys.</b> Use v7 (or a ULID) for a primary key that will grow, and keep v4 for identifiers that must not reveal time — a public share link, a one-time token.",
        "<b>Existing tables are fine.</b> A UUID that is already random does not need migrating for speed alone; add the v7 pattern where the write volume justifies it.",
        "<b>Do not use a v7 where time is a secret.</b> The first 48 bits are the creation minute, visible to anyone who holds the id, and that is a real disclosure for an order number or a support ticket.",
        "<b>Generate it yourself if the language has no v7.</b> The layout is twenty lines: 6 bytes of timestamp, a version nibble, 12 random bits, a variant, 62 random bits."
      ], note: "The collision arithmetic from the v4 page still applies to the random part: 74 bits inside one millisecond is a birthday bound far above any real write rate." }
    ],
    faq: [
      { q: "Does the UUID version really matter for a primary key?", a: "For inserts, yes, when the table grows and the cache is smaller than the index. Random keys touch random pages, ordered keys touch the right edge. The gap in the measurement above was nearly 2× on half a million rows, and it widens with the table." },
      { q: "Can I sort v4 UUIDs to get creation order?", a: "No. The bits that encode time in a v7 do not exist in a v4; it is random in all 122 bits, so sorting it produces a random permutation. A created_at column is the only way to recover the order of v4-keyed rows." },
      { q: "Is a v7 UUID a privacy problem?", a: "It reveals the millisecond it was created, which is enough to order events and to learn when an account, an order or a ticket appeared. For internal keys that is usually fine; for a public identifier, decide deliberately." },
      { q: "What about ULID?", a: "The same idea with a different format: 48 bits of millisecond timestamp followed by 80 random bits, encoded in Crockford base32 so it sorts as text. It carries a millisecond timestamp and sorts lexicographically, which is the property that matters." },
      { q: "Does a sequential integer stay the best key?", a: "For a single database, an auto-increment integer is still the fastest and the smallest. The reasons to use a UUID are distribution, merging and not exposing a count — and if those matter, v7 gives most of the integer's locality back." }
    ],
    links: [
      { h: "/dev/uuid-hash.html", t: "Generate and inspect UUIDs", d: "v4 and v7 in the browser, the fields of each, and a hash beside them for when an id needs to be opaque." },
      { h: "/qa/uuid-v4-collision-and-crypto-randomuuid.html", t: "Is Math.random() safe for UUIDs?", d: "The collision arithmetic and why the random source matters more than the version number." },
      { h: "/cheatsheets/iso-8601-date-time-cheatsheet.html", t: "Timestamps that sort", d: "The same ordering idea in text form: why an ISO 8601 string with a timezone sorts correctly and a localized one does not." }
    ]
  },

  /* ================================================================ D7 */
  {
    slug: "http-304-no-body-conditional-request",
    group: "developer",
    tag: "HTTP · caching",
    question: "Why does a 304 response have no body?",
    shortQ: "Why a 304 carries no body",
    title: "Why a 304 Not Modified Carries No Body | AutoCat",
    desc: "A 304 answers a conditional request with headers only: the cache already holds the bytes. Measured against a local server — no Content-Length, no Transfer-Encoding, zero bytes on the wire.",
    keywords: "304 not modified, conditional request, if-none-match, etag, http caching, 304 no body, 304 content-length, if-modified-since",
    lede: "A 304 is the server saying \"nothing changed, use what you have\". It is not a shortened 200 and it has no body by definition, which is why a client that waits for one hangs and a proxy that adds a Content-Length turns a valid response into a broken one.",
    short: [
      { b: "It answers a question you already answered.", t: "The request carried If-None-Match or If-Modified-Since, so the server only has to say whether the cached response is still valid — not send it again." },
      { b: "There is no body, only headers.", t: "A 304 carries the validators the cache needs to update its entry, and the body it refers to is the one already stored. Measured: zero bytes and no Content-Length at all." },
      { b: "The cache serves the stored copy.", t: "The client or shared cache replays the body it kept, with the headers from the 304 merged in, and the application sees a normal response." }
    ],
    blocks: [
      { h: "One resource, two requests", p: [
        "A local Node server that answers with an ETag and honours If-None-Match. The first request gets the document; the second, conditional, gets the 304 — and the two responses differ in more than their status:"
      ], code: { lines: [
        "first:  200  etag \"v1\"  content-length 23   body 23 bytes",
        "second: 304  etag \"v1\"  content-length null  transfer-encoding null  body 0 bytes"
      ] }, p: [
        "The second response has no <code>Content-Length</code> and no <code>Transfer-Encoding</code>, because there is no body to describe. A client that reads <code>content-length</code> to size a read gets <code>null</code>, and one that reads until the length it was promised waits for bytes that are not coming."
      ] },
      { h: "What the wire actually says", p: [
        "Read straight off a TCP socket rather than through a client library, the response is short enough to quote in full:"
      ], code: { lines: [
        "GET /x HTTP/1.1",
        "Host: 127.0.0.1",
        "If-None-Match: \"v1\"",
        "Connection: close",
        "",
        "HTTP/1.1 304 Not Modified\\r\\n",
        "ETag: \"v1\"\\r\\n",
        "Content-Length: 0\\r\\n",
        "Date: Thu, 10 Dec 2026 05:46:39 GMT\\r\\n",
        "Connection: close\\r\\n",
        "\\r\\n"
      ] }, note: "The <code>Content-Length: 0</code> in that capture was written by the test server on purpose, to show that a 304 with a length header is legal. Leave it out and Node sends no length at all — neither form is a promise of a body." },
      { h: "The three validators, and which one wins", table: {
        head: ["Request header", "The server compares it with", "A match means"],
        rows: [
          ["<code>If-None-Match</code>", "the current ETag", "304 — the representation is unchanged"],
          ["<code>If-Modified-Since</code>", "the last modification date", "304 — nothing changed since that date"],
          ["both", "the ETag first", "RFC 9110 says If-None-Match takes precedence"]
        ]
      }, p: [
        "That precedence is not fussiness: an ETag can change without the modification date moving, and a date can move without the bytes changing. Sending both is fine, and the server is required to use the entity tag when it is present."
      ] },
      { h: "What a client should do with it", ol: [
        "Send the validator on the next request: <code>If-None-Match: \"v1\"</code>.",
        "Read the status before the body: a 304 means \"use what you have\", not \"read zero bytes and replace the cache entry with them\".",
        "Merge the 304's headers into the stored entry — a changed <code>Cache-Control</code> or <code>Date</code> is the point of sending them.",
        "Serve the stored body. If your client does not keep one, it never had a reason to send a conditional request."
      ], warn: "The failure this prevents is subtle: a wrapper that treats every 2xx/304 as \"read the body\" replaces a cached document with an empty one, and the bug shows up later as a page that renders blank on a second visit. The response was correct; the client overwrote it." },
      { h: "Why a proxy must not add a body", p: [
        "A 304 may carry <code>Content-Length</code> only as the length of the representation it refers to, not of the response itself, and it must never carry a payload. A gateway that buffers and re-emits responses has to know that, because \"add a length header and send what you buffered\" turns a valid 304 into a message no client can interpret:"
      ], code: { lines: [
        "valid:    304, ETag \"v1\", no body, no length field",
        "still ok: 304, ETag \"v1\", Content-Length: 0, no body",
        "broken:   304, Content-Length: 23, then 23 bytes",
        "broken:   304, Transfer-Encoding: chunked, then a body"
      ] }, p: [
        "The last two are not hypothetical: they are what a misconfigured compression or buffering layer produces, and the symptom on the client is a hang, a parse error or a doubled document, never an error that names the 304."
      ] }
    ],
    faq: [
      { q: "Why does my HTTP client return null for a 304?", a: "Because the response has no body to return, and a client that only exposes parsed bodies has nothing to give you. Read the status and the headers; the body you want is the one your cache stored from the original 200." },
      { q: "Is a 304 an error?", a: "No. It is a successful answer to a conditional request: the resource exists and the copy you hold is current. Status-code tables list it with the redirections (3xx) only because of where it falls numerically, not because anything failed." },
      { q: "Does a 304 cost bandwidth?", a: "A few hundred bytes of headers instead of the full representation, which is the entire point. For a 200 KB image that is a 99% saving on a second visit, and it is why validators are worth the effort even on a small site." },
      { q: "Why did the server return 200 when I sent If-None-Match?", a: "Because the ETag it computed did not match the one you sent — a different encoding, a different build, or a server that generates the tag per request. Compare what you sent with what came back before assuming the cache is broken." },
      { q: "Can a 304 carry a Set-Cookie header?", a: "It can carry headers that would have been sent with the 200, and caches are required to update the stored entry with them. It cannot carry a body, which is the one rule that never has an exception." }
    ],
    links: [
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "Status codes on one page", d: "Every code this cluster writes about, in one table, with the sentence a client should act on for each." },
      { h: "/qa/http-429-retry-after-header-handling.html", t: "The header that says when to come back", d: "Retry-After in both its forms, and the backoff that reads a date correctly." },
      { h: "/qa/http-502-bad-gateway-vs-504-timeout.html", t: "502 or 504: which failed?", d: "The other side of the proxy story: what a gateway reports when the upstream is slow rather than unchanged." }
    ]
  }

];

module.exports = PAGES;
