#!/usr/bin/env node
/* =====================================================================
   The /qa/ cluster — five long-tail answers, written to be the page a
   search result can quote.

   Why this exists (playbook 1209 #107): Quora answered eight questions
   and then blocked the account, with no impressions; the questions were
   real ones people type, so the answer moved onto a page we own. Each
   entry here is one question, a two-or-three sentence direct answer at
   the top, the code or the numbers that back it, and a link into the
   free tool or guide that does the work. Every page is static HTML: no
   script of its own, no wallet, no account.

   Three rules held by tests/qa-pages.test.js:
     - the ticker "$AUTOCAT" and any holder count stay off these pages —
       a developer looking for a cron answer should not land on a coin page;
     - each page carries FAQPage + BreadcrumbList structured data that
       matches the questions printed on the page;
     - the tool and guide links are paths that exist in this repository,
       and the /qa/ hub lists every answer.

   The English guides the plan named for answers 4 and 5 —
   /guides/solana-rugpull-check.html and
   /guides/solana-bundle-wallet-check.html — exist only in the localized
   clusters (es, fr, pt, zh, id), so the English answers link the English
   guides that cover the same ground: the honeypot/mint-authority guide,
   the bundler guide, the sybil-cluster guide and the holder-distribution
   guide.

   Facts on the four pages that quote numbers were read on 2026-12-10:
   JSON.parse returns, the Solana getAccountInfo response shape and the
   rent-exempt deposit for a 165-byte token account came from node and
   from https://api.mainnet-beta.solana.com; the cron counts are a walk
   of the calendar 2027-01-01..2036-12-31.
   ===================================================================== */
"use strict";

const TODAY = "2026-12-10";

const HUB = {
  title: "Developer Q&A: Five Long-Tail Answers With the Code | AutoCat",
  desc: "Five questions developers actually search — JSON.parse and 18-digit IDs, JWT decode vs verify, cron day-of-month OR day-of-week, Solana mint authority, bundled wallets — each answered in two sentences and backed with code.",
  keywords: "json.parse 18 digit id, jwt decode vs verify, cron day of month day of week, solana mint authority revoked, solana bundled wallets",
  lede: "Five questions that come up often enough to be worth a page of their own: the ID that changes after JSON.parse, the JWT that is decoded but never verified, the cron line that fires 627 times instead of 15, the mint authority that can be checked with no wallet, and the forty wallets that are really one buyer. Each answer opens with the short version, then shows the code or the numbers behind it, then hands you the free tool that does it on your machine."
};

const PAGES = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "why-json-parse-breaks-18-digit-ids",
    group: "developer",
    tag: "JavaScript · JSON",
    question: "Why does JSON.parse() corrupt 18-digit IDs?",
    shortQ: "Why JSON.parse() corrupts 18-digit IDs",
    title: "Why JSON.parse() Corrupts 18-Digit IDs (and the Fix) | AutoCat",
    desc: "JavaScript reads every JSON number as a 64-bit float, exact only to 2^53-1, so an 18-digit ID is rounded by JSON.parse before your code sees it. The three fixes, with real outputs.",
    keywords: "json.parse 18 digit id, javascript big integer json, 9007199254740991, snowflake id json, json bigint parse, json id loses digits",
    lede: "The number in the response is exact. The parser is not. Everything that reads an 18-digit ID as a JavaScript number — a Twitter or Discord snowflake, a BIGINT primary key, an order reference — is working with a rounded value from the moment JSON.parse returns, and the rounded value still looks valid.",
    short: [
      { b: "JSON has no integer type.", t: "RFC 8259 numbers are IEEE-754 doubles, so the largest exact integer a JavaScript parser can hold is 2^53 − 1 = 9,007,199,254,740,991 — sixteen digits." },
      { b: "An 18-digit ID is past that.", t: "JSON.parse('{\"id\":123456789012345678}') returns 123456789012345680. The last two digits are gone before your code runs." },
      { b: "The fix is at the parse, not after it.", t: "Keep the ID as a string in the JSON, or parse with a reader that returns big integers as strings. String() or BigInt() on the parsed value converts the damage instead of undoing it." }
    ],
    blocks: [
      { h: "What the parser does to the last digits", p: [
        "Run three lines in any JavaScript engine — browser, Node, Deno — and the answers are the same, because <code>JSON.parse</code> is specified by ECMA-262 and every engine stores its numbers as doubles:"
      ], code: { lines: [
        "JSON.parse('{\"id\": 123456789012345678}').id",
        "// 123456789012345680      <- the document said ...678",
        "",
        "JSON.parse('{\"id\": 9007199254740993}').id",
        "// 9007199254740992        <- the first unsafe integer, off by one",
        "",
        "Number.MAX_SAFE_INTEGER",
        "// 9007199254740991        <- 2^53 - 1, sixteen digits"
      ] } },
      { p: [
        "The first result is the whole problem in one line. The document said <code>…678</code> and the object says <code>…680</code>. The second is the boundary: 9,007,199,254,740,993 is the smallest integer a double cannot tell apart from its neighbour, so it becomes 9,007,199,254,740,992. Above that, the spacing between representable integers doubles in steps — 2, then 4, then 8 — and at 1.2 × 10<sup>17</sup> the spacing is 16, so the parser rounds to the nearest multiple of 16."
      ] },
      { h: "Why no conversion afterwards can repair it", p: [
        "The rounded number is all that is left; the original digits were never kept. Converting it later only changes the type of the damaged value:"
      ], code: { lines: [
        "const id = JSON.parse('{\"id\": 123456789012345678}').id;",
        "",
        "BigInt(id)   // 123456789012345680n   <- exact, and wrong",
        "String(id)   // \"123456789012345680\"   <- same digits, now trusted because it is a string"
      ] }, warn: "A <code>String()</code> or <code>BigInt()</code> after the parse is the most common wrong fix. It produces a value that is exactly representable and exactly wrong, and from then on the bug is invisible: the ID is a string, it matches its own regex, and it points at a row that does not exist." },
      { h: "Where this actually bites", ul: [
        "<b>Snowflake IDs.</b> X/Twitter, Discord and several Korean and Japanese services issue 18–19 digit IDs built from a millisecond timestamp plus a machine and sequence number. They are never safe as JSON numbers.",
        "<b>Database keys.</b> A PostgreSQL <code>BIGINT</code> or MySQL <code>BIGINT UNSIGNED</code> primary key can hold up to 18,446,744,073,709,551,615; anything above 9,007,199,254,740,991 loses digits in JavaScript.",
        "<b>Payment and order references.</b> Services written in Java, Go or Rust hand out 64-bit references that a JavaScript client reads as a number by default.",
        "<b>On-chain amounts.</b> A Solana lamport balance or a token's raw supply is a <code>u64</code>. The JSON-RPC returns those as <i>strings</i> for precisely this reason — <code>\"supply\": \"8799425826482722773\"</code> is not a formatting quirk, it is the protocol refusing to hand you a number you cannot hold."
      ] },
      { h: "Fix 1: quote the ID where the JSON is produced", p: [
        "If you control the API, the field is a string. An ID is a label, not a quantity: nobody adds two order numbers together. Write it quoted, say so in the schema (<code>type: string</code>, <code>format: int64</code>), and the client has nothing to round."
      ], code: { lines: [
        "{\"id\": \"123456789012345678\", \"amount\": 42}",
        "//        ^ quoted: every digit survives every parser"
      ] } },
      { p: [
        "This is the only fix that survives every client. It costs one change on the producing side and no change on the consuming side, and it makes the mistake visible early — a client that sends the field back unquoted will fail validation instead of silently writing the wrong row."
      ] },
      { h: "Fix 2: quote the long integers before parsing", p: [
        "When the payload comes from somewhere you cannot change, a pre-pass can turn bare 16-digit-or-longer integers into strings before the parser ever sees them:"
      ], code: { lines: [
        "const keepIds = text =>",
        "  text.replace(/([:\\[,]\\s*)(-?\\d{16,})(?=\\s*[,\\]}])/g, '$1\"$2\"');",
        "",
        "JSON.parse(keepIds(raw))",
        "// { id: '123456789012345678', amount: 42 }"
      ] } },
      { p: [
        "The regex only touches a number that sits after a colon, a comma or a bracket and is followed by a comma, a bracket or the end of the object, so digits inside a quoted string are left alone — a closing quote fails the lookahead. It is still a text patch, not a parser: it will also quote a genuine 18-digit measurement that should stay a number, and it does nothing about exponent notation. For an unknown payload, prefer the next option."
      ] },
      { h: "Fix 3: a parser that reads big integers as strings", p: [
        "On the server, use a parser that never converts an integer to a double. <code>json-bigint</code> with <code>storeAsString</code>, Python's <code>json.loads</code> (which returns arbitrary-precision <code>int</code>, so 18 digits are exact) and Go's <code>json.Decoder</code> with <code>UseNumber</code> all keep every digit.",
        "JavaScript is the platform with the trap, because <code>JSON.parse</code> returns <code>Number</code> and nothing in its signature admits that a value may have been changed."
      ], code: { lines: [
        "const JSONbig = require('json-bigint')({ storeAsString: true });",
        "",
        "JSONbig.parse('{\"id\": 123456789012345678}').id",
        "// '123456789012345678'"
      ] } },
      { h: "The five values worth memorising", table: {
        head: ["In the document", "JSON.parse() returns", "Why"],
        rows: [
          ["<code>42</code>", "<code>42</code>", "small integers are exact"],
          ["<code>9007199254740991</code>", "<code>9007199254740991</code>", "2^53 − 1, the last safe integer"],
          ["<code>9007199254740993</code>", "<code>9007199254740992</code>", "first integer that rounds to its neighbour"],
          ["<code>123456789012345678</code>", "<code>123456789012345680</code>", "18 digits: nearest multiple of 16"],
          ["<code>\"123456789012345678\"</code>", "<code>\"123456789012345678\"</code>", "a string is a string"]
        ]
      } },
      { h: "Checking a payload before it reaches your code", p: [
        "Paste the response into the [[JSON formatter|/dev/json-formatter.html]] and it prints the number exactly as written, because it does not do <code>JSON.stringify(JSON.parse(text))</code> — the round trip that would rewrite the digits before you could see them. If the ID in the editor and the ID in your database disagree in the last two digits, this is the reason."
      ] }
    ],
    faq: [
      { q: "Is every 18-digit ID corrupted by JSON.parse?", a: "Most are. An integer survives only if it happens to be a multiple of the spacing at its magnitude — 16 at 1.2 × 10^17 — and IDs are not chosen for that. You cannot tell by looking at a returned number whether it was damaged, so treat every integer above 9,007,199,254,740,991 as unsafe and read it as a string." },
      { q: "Does JSON.stringify() break the ID as well?", a: "It writes whatever number you give it, so if the value came from JSON.parse it writes the rounded one. A full round trip — parse, then stringify — is already lossy. If the field was a string on the way in, the round trip keeps every digit." },
      { q: "Does the browser or the Node version matter?", a: "No. JSON.parse is defined by ECMA-262 and every engine implements it with IEEE-754 doubles, so Chrome, Safari, Firefox and Node return the same rounded value. A newer engine does not fix it and an older one does not make it worse." },
      { q: "Can I just add the quotes by hand in the JSON?", a: "At the source, yes, and that is the durable fix. In a copy you are debugging, it also works, but the next response from the server will arrive unquoted again, so the parse is what has to change — at the producer, or with one of the two client-side options above." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON Formatter & Validator", d: "Format, minify and validate a payload without rewriting a single number. It reports the line and column of a syntax error and prints big integers as written." },
      { h: "/dev/csv-json-converter.html", t: "CSV ⇄ JSON Converter", d: "The other direction of the same problem: a spreadsheet export to JSON that keeps leading zeros and long ID columns as text." },
      { h: "/glossary/address-lookup-table.html", t: "Glossary: the terms in an API response", d: "Short definitions for the fields that turn up in Solana and JSON responses, in plain language." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "jwt-decode-vs-verify-security",
    group: "developer",
    tag: "Auth · JWT",
    question: "Is decoding a JWT in the browser safe, and why is decode not verify?",
    shortQ: "JWT: why decoding is not verifying",
    title: "JWT Decode vs Verify: What Is Safe in a Browser | AutoCat",
    desc: "Decoding a JWT only base64url-decodes two JSON objects and proves nothing. Verification recomputes the signature with the key. What that means for a browser tool, and the three attacks it stops.",
    keywords: "jwt decode vs verify, is jwt decoder safe, jwt signature verification, alg none attack, rs256 hs256 confusion, browser jwt decode",
    lede: "A JWT looks like proof because it is signed, but the part you can read is readable by anyone — the signature sits in the third segment, untouched, whether or not it matches. Decoding tells you what the token claims. Verifying is the separate step that decides whether the claim is genuine, and only one of the two belongs in a browser.",
    short: [
      { b: "Decoding is maths with no key.", t: "base64url-decode the header and the payload and you have two JSON objects. Anyone can write those objects and put any signature after them." },
      { b: "Verifying recomputes the signature.", t: "The verifier hashes the exact ASCII of <code>header.payload</code> with the secret or the public key and compares it, in constant time, to the signature segment." },
      { b: "Safe in a browser: the decoding.", t: "A local decoder sends nothing anywhere and is fine for reading your own token. Safe to trust: nothing, until the server has verified it." }
    ],
    blocks: [
      { h: "What the three segments are", p: [
        "A JWT is <code>header.payload.signature</code>, each segment base64url-encoded (RFC 4648 §5: <code>-</code> and <code>_</code> instead of <code>+</code> and <code>/</code>, padding dropped). Decode the first two and you get plain JSON: the header names the algorithm, the payload carries the claims.",
        "The example below is the token every JWT tutorial uses. Its third segment is 43 characters because an HS256 signature is 256 bits, and 256 bits in base64url is 43 characters — a length you can check by eye."
      ], code: { lines: [
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c",
        "",
        "header   {\"alg\":\"HS256\",\"typ\":\"JWT\"}",
        "payload  {\"sub\":\"1234567890\",\"name\":\"John Doe\",\"iat\":1516239022}",
        "signature 43 chars  <- never touched by a decoder"
      ] } },
      { h: "Why decode proves nothing: forge one in three lines", p: [
        "Change one claim, keep the old signature, and the token still decodes perfectly — every JSON field is intact. This is not a rare edge: it is what an attacker does first."
      ], code: { lines: [
        "const [h, p, s] = token.split('.');",
        "const claims = JSON.parse(Buffer.from(p, 'base64url').toString('utf8'));",
        "claims.name = 'Admin';",
        "",
        "const forged = h + '.' + Buffer.from(JSON.stringify(claims)).toString('base64url') + '.' + s;",
        "// decodes to name: \"Admin\"; the signature is the old one, so any verifier rejects it"
      ] } },
      { p: [
        "A token built that way is a valid JWT by grammar and an invalid token by signature. A decoder prints <code>\"name\": \"Admin\"</code> and says nothing about the third segment, because checking it requires the key, and a decoder does not have the key."
      ] },
      { h: "What verification actually computes", p: [
        "A verifier takes the token's algorithm (or, correctly, the algorithm <i>it</i> expects for that key), hashes the ASCII of <code>header.payload</code> with the key, and compares its output with the signature segment in constant time. HS256 is HMAC-SHA-256 with a shared secret; RS256 and ES256 are asymmetric, so the verifier only needs the public key.",
        "The same check in Node, without a library:"
      ], code: { lines: [
        "const crypto = require('crypto');",
        "const [h, p, s] = token.split('.');",
        "",
        "const expected = crypto.createHmac('sha256', secret)",
        "  .update(h + '.' + p).digest('base64url');",
        "",
        "crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(s));  // true / false"
      ] } },
      { h: "The same check in a browser, for an RS256 token", p: [
        "When the page holds only the public key, WebCrypto can verify without the private key ever being present — the shape any client-side check has to take:"
      ], code: { lines: [
        "const der = pem => Uint8Array.from(atob(pem.split('\\n').filter(l => !l.startsWith('---')).join('')),",
        "  c => c.charCodeAt(0));",
        "",
        "const key = await crypto.subtle.importKey('spki', der(publicPem),",
        "  { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);",
        "",
        "const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key,",
        "  Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)),",
        "  new TextEncoder().encode(h + '.' + p));"
      ] } },
      { h: "The three attacks verification exists to stop", table: {
        head: ["Attack", "How it works", "Stopped by"],
        rows: [
          ["<code>alg: none</code>", "The attacker sets the header to <code>\"alg\":\"none\"</code>, empties the signature, and a server that trusts the header accepts it", "verifying only with the algorithm the server expects, and rejecting <code>none</code>"],
          ["RS256 → HS256 confusion", "The server publishes an RSA public key. The attacker signs with HS256 using that public key as the HMAC secret; a verifier that reads the algorithm from the token then computes the same HMAC", "pinning the algorithm to the key, never reading <code>alg</code> to choose it"],
          ["Edited claims", "Change <code>sub</code>, <code>role</code> or <code>exp</code> and keep the signature", "the signature comparison itself"]
        ]
      } },
      { h: "So what is safe in a browser?", ul: [
        "<b>Paste it into a decoder that runs locally.</b> Reading your own token's claims to see why a login failed is safe when nothing leaves the tab — the AutoCat [[JWT decoder|/dev/jwt-decoder.html]] is one HTML file with no upload endpoint, no font, no image and no third-party script.",
        "<b>Do not paste a production token into an online decoder that posts it to a server.</b> A token is a bearer credential: whoever sees it can use it until it expires, and a decoder's server is somebody else's machine.",
        "<b>Do not hide an HS256 secret in JavaScript.</b> A shared secret in page source is a shared secret with every visitor. If the browser must verify, use an asymmetric algorithm and ship only the public key.",
        "<b>Do not authorise anything on the client from decoded claims.</b> Menus and views may be shaped by them; a permission decision belongs on the server, after verification."
      ] },
      { h: "What a decoder does show you, usefully", p: [
        "<code>exp</code>, <code>nbf</code> and <code>iat</code> are seconds since the Unix epoch, and a decoder can turn them into readable UTC times — enough to see that the token expired four minutes ago and the 401 is not a bug in your code. It displays them; it does not enforce them, and a token with no <code>exp</code> at all is accepted by plenty of servers. Clock skew between the issuer and the verifier is usually allowed at 30–120 seconds, which is why a token can pass verification a moment after it should have failed."
      ] }
    ],
    faq: [
      { q: "Is decoding a JWT in the browser safe?", a: "The decoding itself is: base64url is a pure function with no key and no network. It is safe when the page does the work locally and sends nothing, and unsafe when the token goes to a server you do not control — a JWT is a credential, so the decoder's operator can use it. Read the page's network activity, not its privacy sentence." },
      { q: "Can a decoded JWT be trusted at all?", a: "Not for a decision. The claims are only as trustworthy as the signature check that follows them, and a client-side decoder cannot perform that check for an HS256 token without the secret. Use the decoded claim to explain a failure; use a verified claim on the server to grant something." },
      { q: "Why does my library accept a token that another library rejects?", a: "Usually the algorithm. Libraries differ on whether they read <code>alg</code> from the token, whether they accept <code>none</code>, and whether they allow a key of the wrong type. Pin the algorithm and the key type explicitly in both, and compare with a test token rather than with the documentation." },
      { q: "Does the signature protect the header too?", a: "Yes — the signature covers the exact ASCII of <code>header.payload</code>, so editing <code>alg</code>, <code>typ</code> or <code>kid</code> breaks it just as editing a claim does. That is why an attack on the header has to be paired with a verifier that does not check the signature properly." }
    ],
    links: [
      { h: "/dev/jwt-decoder.html", t: "JWT Decoder", d: "Reads header, payload and claims, turns exp / nbf / iat into UTC times, and says on the page that it has not verified anything." },
      { h: "/dev/base64-url.html", t: "Base64 & URL Encoder / Decoder", d: "The encoding underneath a JWT, both ways, UTF-8 safe — including the base64url variant without padding." },
      { h: "/dev/uuid-hash.html", t: "UUID & Hash Tool", d: "SHA-1, SHA-256 and SHA-512 of text or a file, if you want to check a signature by hand." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "cron-day-of-month-day-of-week-or-rule",
    group: "developer",
    tag: "cron · scheduling",
    question: "Why does cron run when either day-of-month or day-of-week matches?",
    shortQ: "Cron: why day-of-month OR day-of-week",
    title: "Cron: Day-of-Month and Day-of-Week Are ORed, Not ANDed | AutoCat",
    desc: "In Vixie-style cron, a line that restricts both day fields fires when either matches. 0 0 13 * 5 is not Friday the 13th: it is every Friday plus every 13th — 627 runs in ten years instead of 15.",
    keywords: "cron day of month day of week, cron or rule, crontab 13 * 5, friday the 13th cron, cron and condition, systemd OnCalendar friday 13",
    lede: "A cron line that names both a day of the month and a day of the week does not mean \"both\". It means \"either\", and the schedule you wrote as Friday the 13th fires about forty times more often than you intended. The rule is older than the surprise.",
    short: [
      { b: "The man page says either.", t: "Vixie cron (what Linux crond, cronie and most BSDs run): \"If both fields are restricted (i.e., aren't *), the command will be run when either field matches the current time.\"" },
      { b: "So <code>0 0 13 * 5</code> is a union.", t: "It runs on every 13th, and on every Friday. In the ten years from 2027 that is 627 runs where 15 were meant." },
      { b: "Get the AND elsewhere.", t: "Put the day-of-week check inside the job, or use a systemd timer, where <code>OnCalendar=Fri *-*-13</code> means what it reads." }
    ],
    blocks: [
      { h: "The rule, in the words of the man page", p: [
        "From <code>crontab(5)</code> as shipped by Vixie cron and inherited by cronie on RHEL and by the cron most containers carry:"
      ], code: { lines: [
        "Note: The day of a command's execution can be specified by two fields —",
        "day of month, and day of week. If both fields are restricted (i.e., aren't *),",
        "the command will be run when either field matches the current time."
      ] } },
      { p: [
        "That is the whole explanation. The two day fields are alternatives, not conditions, and a field that begins with <code>*</code> — including <code>*/2</code> — counts as unrestricted in Vixie's implementation, so the OR only bites when both fields name concrete days. A Quartz <code>CronTrigger</code> refuses that line outright: it requires <code>?</code> in one of the two day fields, precisely to avoid the ambiguity."
      ] },
      { h: "What that costs, counted on a calendar", p: [
        "Take a line that looks like it means Friday the 13th:"
      ], code: { lines: [
        "0 0 13 * 5  /usr/local/bin/payroll.sh",
        "// every 13th  +  every Friday   (627 runs in 2027-2036)",
        "// not: the 13th that is a Friday (15 runs)"
      ] } },
      { p: [
        "Walk the calendar from 2027-01-01 to 2036-12-31 and count what it actually does. There are 522 Fridays in those ten years and 120 thirteenths; 15 dates are both, so the union is 522 + 120 − 15 = <b>627 runs</b>. The intersection the author meant is <b>15 runs</b>. The job fires 41.8 times for every one intended — a backup, a report, a billing run, with no error message to say so.",
        "The same arithmetic with a weekly line is why this bites quietly: <code>0 3 1 * 1</code> is not \"the first Monday of the month\". It is every Monday, plus the first of every month, and if the job is idempotent nobody notices until the load shows up."
      ] },
      { h: "Three ways to get the AND", table: {
        head: ["Where", "Line", "Meaning"],
        rows: [
          ["crontab, guard inside", "<code>0 0 13 * * [ \"$(date +\\%u)\" = \"5\" ] &amp;&amp; /usr/local/bin/payroll.sh</code>", "runs on the 13th, exits unless it is Friday (ISO weekday 5)"],
          ["systemd timer", "<code>OnCalendar=Fri *-*-13</code>", "the 13th that falls on a Friday — both parts must match"],
          ["script itself", "cron on one field, check the other in code", "works with any cron, and is testable outside cron"]
        ]
      } },
      { p: [
        "The guard in a crontab needs <code>%</code> escaped as <code>\\%</code>, because an unescaped percent in a crontab line is turned into a newline before the shell sees it — the second classic cron mistake, sitting right next to the first.",
        "The systemd form is the one to prefer on a new machine: <code>OnCalendar=</code> combines the day-of-month and day-of-week parts with AND, supports <code>Fri</code> and <code>*-*-13</code> in the same expression, and <code>systemd-analyze calendar 'Fri *-*-13'</code> prints the next runs so the answer is checked rather than assumed."
      ] },
      { h: "Checking a line before it ships", p: [
        "Paste the expression into the [[cron parser|/dev/cron-parser.html]]: it reads the five fields in plain English and prints the next ten run times. For <code>0 0 13 * 5</code> the list alternates between Fridays and the 13th, which is the fastest possible way to see the OR rule with your own schedule. It refuses Quartz's seconds, <code>L</code>, <code>W</code> and <code>#</code> instead of guessing at them, because those mean different things per implementation."
      ] },
      { h: "The other four lines that do not mean what they read", ul: [
        "<b><code>*/5</code> in minutes</b> is every five minutes; <code>*/5</code> in the hour field is every five hours, not five past.",
        "<b><code>0 0 * * 0</code></b> is Sunday in Vixie cron; some crons count Monday as 1 and others as 0, so <code>0</code> and <code>7</code> are both Sunday in Vixie but not everywhere.",
        "<b>No timezone in the line</b>: cron uses the system's zone, so a job that moved with a container image can run at a different hour than it did on the old host.",
        "<b>No seconds</b>: five fields cannot express a run per second, and the shortest interval is one minute — a job that overruns the minute silently overlaps itself."
      ] }
    ],
    faq: [
      { q: "Is the OR rule the same in every cron?", a: "No, and that is the danger. Vixie-derived cron (Debian/Ubuntu cron, cronie on RHEL, most BSDs, and BusyBox in many containers) uses OR; Quartz requires '?' in one of the day fields and throws on a line that sets both. Check the implementation the host actually runs, then check the line with a next-run listing rather than with an assumption." },
      { q: "How do I run a job only on the first Monday of the month?", a: "cron cannot express it in the schedule. Run it on Mondays, and let the job check that the date is 1–7 before doing the work: [ \"$(date +\\%d)\" -le 7 ] || exit 0. In systemd, OnCalendar=Mon *-*-01..07 says it directly." },
      { q: "Why did my job run twice?", a: "Three usual causes, in order: the OR rule above, the same line present in two files under /etc/cron.d and also in a user crontab, or a job that overran its minute and started again while the first copy was still running. The first two show in a next-run listing; the third needs a lock file or a oneshot unit." },
      { q: "Does the day-of-month OR rule apply when one field is an asterisk?", a: "No. If either day field is unrestricted — an asterisk, and in Vixie a field beginning with one such as */2 — the line follows the restricted field alone, which is why 0 0 * * 5 is simply every Friday." }
    ],
    links: [
      { h: "/dev/cron-parser.html", t: "Cron Expression Parser", d: "Five fields in plain English, the next ten run times, and a button builder. Quartz extensions are refused rather than guessed." },
      { h: "/dev/timestamp-converter.html", t: "Unix Timestamp Converter", d: "For the other half of a scheduling bug: an epoch number in a log line turned into a date, in UTC or a named zone." },
      { h: "/dev/date-calculator.html", t: "Date Calculator", d: "Days between two dates, and the weekday of a date — the arithmetic behind a run count like the one above." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-mint-authority-revoked-check",
    group: "solana",
    tag: "Solana · authorities",
    question: "How do I verify a Solana mint authority is revoked without connecting a wallet?",
    shortQ: "Check a Solana mint authority with no wallet",
    title: "Check a Solana Mint Authority Is Revoked — No Wallet | AutoCat",
    desc: "One getAccountInfo call to a public RPC prints mintAuthority, freezeAuthority, supply and decimals. If mintAuthority is null nobody can mint more. What that does and does not prove.",
    keywords: "solana mint authority revoked, check mint authority solana, freeze authority null, getAccountInfo jsonParsed mint, verify token without wallet, token-2022 permanent delegate",
    lede: "The mint account is a small piece of public state, and reading it needs no wallet, no signature and no connection — one JSON-RPC call returns the two authorities that decide whether supply can grow and whether your balance can be frozen. The check takes a second; interpreting it honestly takes a little longer.",
    short: [
      { b: "Read the mint account, not a tweet.", t: "<code>getAccountInfo</code> with <code>jsonParsed</code> returns <code>mintAuthority</code> and <code>freezeAuthority</code>. <code>null</code> means the authority has been renounced." },
      { b: "A null mint authority is final.", t: "Setting an authority to null requires the current authority's signature, so once it is null no one can sign it back. Supply can never increase again." },
      { b: "It is not a safety verdict.", t: "No new supply and no freeze does not tell you who holds the supply, whether the pool is locked, or what Token-2022 extensions the mint carries." }
    ],
    blocks: [
      { h: "The call", p: [
        "Every public Solana RPC answers this, and the answer is read-only. Replace the address with the mint you are checking — the mint address, not a pool, not a wallet:",
        "The <code>jsonParsed</code> encoding is what makes this readable. Without it you get 82 bytes of base64 and have to decode the layout yourself; with it, the RPC hands back named fields."
      ], code: { lines: [
        "curl -s https://api.mainnet-beta.solana.com -X POST \\",
        "  -H 'Content-Type: application/json' \\",
        "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getAccountInfo\",",
        "       \"params\":[\"<MINT_ADDRESS>\",{\"encoding\":\"jsonParsed\"}]}'"
      ] } },
      { h: "What comes back", p: [
        "Trimmed from a real response on 10 December 2026, with the address replaced by a placeholder. The fields that matter are the five inside <code>info</code>:"
      ], code: { lines: [
        "{",
        "  \"value\": {",
        "    \"data\": { \"parsed\": { \"info\": {",
        "        \"decimals\": 5,",
        "        \"freezeAuthority\": null,      <- nobody can freeze an account",
        "        \"isInitialized\": true,",
        "        \"mintAuthority\": null,        <- nobody can mint more supply",
        "        \"supply\": \"8799425826482722773\"",
        "      }, \"type\": \"mint\" }, \"program\": \"spl-token\", \"space\": 82 },",
        "    \"owner\": \"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA\",",
        "    \"lamports\": 1092343898134",
        "  }",
        "}"
      ] } },
      { p: [
        "Three details in that response are worth naming. <code>owner</code> says which token program the mint belongs to — <code>Tokenkeg…</code> is SPL Token, <code>Tokenz…</code> is Token-2022 with all of its extensions. <code>supply</code> is a string on purpose: it is a <code>u64</code> in raw units, so the human supply is <code>supply ÷ 10^decimals</code>. And <code>rentEpoch</code> at 18446744073709551615 is the RPC's way of writing <code>u64::MAX</code>, meaning the account is rent-exempt."
      ] },
      { h: "What a non-null authority is", p: [
        "If the field holds a base58 address instead of <code>null</code>, that address can still mint — right now. Read it further before you decide what it means, because three different things look the same in this field:"
      ], ul: [
        "<b>A person's wallet</b> can mint on demand. Ask who, and whether anything on chain says they will not.",
        "<b>A program-owned address</b> (a PDA) is minted by code, not by a person: the program's own rules decide when new supply appears. Read the program, not the address.",
        "<b>An SPL Token multisig</b> needs m of n signatures, which is governance rather than a single hand — but it is still an authority, and a null one is still safer by comparison."
      ] },
      { h: "Token-2022: the mint authority is not the whole story", p: [
        "For a mint owned by the Token-2022 program (<code>TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb</code>), <code>mintAuthority: null</code> closes minting and says little else. The same parsed response carries an <code>extensions</code> array, and several entries change what the mint can do to a holder while every authority reads null:"
      ], table: {
        head: ["Extension", "What it can still do with the authorities revoked"],
        rows: [
          ["<code>permanentDelegate</code>", "a named address can transfer or burn the tokens out of any holder's account, with no signature from the holder"],
          ["<code>transferFeeConfig</code>", "a fee is taken on every transfer, and the fee authority can change the rate up to the cap"],
          ["<code>transferHook</code>", "a program runs on every transfer and can reject it"],
          ["<code>mintCloseAuthority</code>", "the mint account itself can be closed — not a minting power, but a live switch on the token's identity"],
          ["<code>defaultAccountState</code>", "if it is <code>frozen</code>, new token accounts start frozen — and with <code>freezeAuthority</code> null nobody can ever thaw them"]
        ]
      }, p: [
        "A mint with a null mint authority, a permanent delegate and a 5% transfer fee is a token whose supply is fixed and whose holders can still be emptied or taxed. Reading one field and stopping there is how people arrive at the wrong conclusion confidently."
      ] },
      { h: "What the check cannot tell you", ul: [
        "<b>Who holds the supply.</b> A fixed supply sitting in nine wallets is fixed and concentrated; that is a separate read (<code>getTokenLargestAccounts</code>, or a holder table).",
        "<b>Where the liquidity is.</b> Whether the pool is burned or locked is an LP question, not a mint question.",
        "<b>Whether it is worth anything.</b> Authority state says nothing about price, product or intent, and a clean mint cannot stop a 70% drawdown.",
        "<b>Whether the mint address you pasted is the one on the chart.</b> Tickers are not unique; compare the full address, character by character, before reading anything into the result."
      ] },
      { h: "The same check in one script", p: [
        "If you want the three facts without opening a browser, this prints them for any mint. Node 18+ has <code>fetch</code>; nothing else is installed and nothing is signed."
      ], code: { lines: [
        "const rpc = async (method, params) => {",
        "  const r = await fetch('https://api.mainnet-beta.solana.com', {",
        "    method: 'POST', headers: { 'content-type': 'application/json' },",
        "    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })",
        "  });",
        "  const j = await r.json();",
        "  if (j.error) throw new Error(j.error.message);",
        "  return j.result;",
        "};",
        "",
        "const mint = process.argv[2];",
        "const { value } = await rpc('getAccountInfo', [mint, { encoding: 'jsonParsed' }]);",
        "if (!value) throw new Error('no account at that address');",
        "const i = value.data.parsed.info;",
        "",
        "console.log('program  ', value.owner === 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'",
        "  ? 'SPL Token' : 'Token-2022 or another program');",
        "console.log('mint     ', i.mintAuthority ?? 'revoked (null)');",
        "console.log('freeze   ', i.freezeAuthority ?? 'revoked (null)');",
        "console.log('supply   ', Number(i.supply) / 10 ** i.decimals, 'tokens');",
        "console.log('ext      ', Object.keys(i.extensions || {}).join(', ') || 'none');"
      ] } },
      { p: [
        "The public endpoint is rate-limited; for production, point the same body at your own RPC provider's URL. The check itself is one request and costs nothing."
      ] },
      { h: "Reading the same state in a page", p: [
        "The [[token scans|/scan/]] print mint authority, freeze authority, LP and the RugCheck flags for a mint in one place, straight from the public feeds, with the source named under each field. The [[honeypot guide|/guides/how-to-check-solana-token-honeypot.html]] walks the four mechanisms in the order they show up, and the glossary entry for [[authority renounced|/glossary/authority-renounced.html]] says what the renunciation does and does not remove."
      ] }
    ],
    faq: [
      { q: "Can a revoked mint authority ever be restored?", a: "No. SPL Token's setAuthority requires the current authority to sign, and a null authority has no key to sign with, so the field is final. The address cannot be re-created at the same mint either, which is why a null mint authority is treated as a one-way door." },
      { q: "Does checking the authority require a wallet or a connection?", a: "No. getAccountInfo is a read against public state; there is no signature, no wallet and no approval. Any RPC endpoint, any language, one HTTP request — and the same response shape from a browser, a script or a terminal." },
      { q: "Is a token with both authorities revoked safe?", a: "It has no minting and no freeze switch, which are two real hazards removed. It can still have a concentrated supply, a pool nobody locked, a transfer tax, a permanent delegate on Token-2022, or simply no buyers. Revoked authorities answer the contract question and only the contract question." },
      { q: "Why does my response have no parsed info?", a: "Three common reasons: the address is a pool or a wallet rather than a mint, the account was closed (a Token-2022 mint can be, with a mint close authority), or the endpoint rejected jsonParsed. Ask for the raw account first — an 82-byte SPL mint with owner Tokenkeg confirms you have the right kind of address." }
    ],
    links: [
      { h: "/guides/how-to-check-solana-token-honeypot.html", t: "Can a sell go through? The honeypot check", d: "The four mechanisms that stop a sale — freeze, transfer hook, transfer tax and a drained pool — and how to read each one free." },
      { h: "/glossary/authority-renounced.html", t: "Glossary: authority renounced", d: "What renouncing a mint or freeze authority removes, and what it leaves in place." },
      { h: "/scan/", t: "Token scans: the authorities beside the risk table", d: "289 tokens with mint authority, freeze authority, holder count and RugCheck's flags on one page each, from public feeds." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-bundle-wallets-vs-organic-buyers",
    group: "solana",
    tag: "Solana · launch forensics",
    question: "How can you tell 40 bundled wallets from real buyers on Solana?",
    shortQ: "40 bundled wallets vs real buyers",
    title: "40 Bundled Wallets or 40 Real Buyers? Six Solana Tells | AutoCat",
    desc: "A bundle is one buyer split across many wallets, and it shows in the funding rather than the holder count: one funder, one batch, identical sizes, same slot, empty wallets, synchronised exits.",
    keywords: "solana bundled wallets, detect bundle solana, wallet funding trace, same slot buys, sybil cluster solana, organic buyers vs bundle",
    lede: "Forty wallets at a launch look like demand. A bundle makes them from one address, in one batch, with the same half SOL each — and the on-chain record of that is short, public and cheap to read. The holder count is the last place to look, because a bundle is built to keep it looking healthy.",
    short: [
      { b: "Follow the money, not the count.", t: "A bundle is visible in the first funding transfer of each wallet: one address, one batch, minutes apart. Organic buyers arrive from exchanges, bridges and a hundred unrelated places." },
      { b: "Look for copies, not for size.", t: "Identical buy amounts, the same slot, the same priority fee and the same instruction count are a copied transaction, not forty decisions." },
      { b: "Empty wallets are the tell.", t: "A wallet holding only its token-account deposit plus the token it just bought has done nothing on Solana except this buy." }
    ],
    blocks: [
      { h: "What a bundle is", p: [
        "Solana confirms a block roughly every 400 milliseconds, and a launch team can sign twenty or forty buy transactions in advance and fire them into the first slots. On chain that is forty buyers who all happened to be early. In practice it is one position split forty ways: the team keeps the supply, the holder table fills with wallets, and every chart metric that counts holders reads healthy.",
        "Bundling is not illegal and not always hostile — a launchpad's own pre-buy and a team treasury split look similar. What matters is knowing it happened, and then reading how much of that supply is still held rather than how many wallets hold it."
      ] },
      { h: "Six signals, in the order they become visible", ol: [
        "<b>One funder.</b> Take each early wallet's first inbound transfer — the transaction that paid its fees. Forty wallets funded from one address, in one batch, within a few slots of each other, were made by one hand.",
        "<b>Same slot buys.</b> Their first token purchase lands in the same slot or within two. Organic buyers spread over minutes even when they are fast; a bundle is one signed batch.",
        "<b>Identical size.</b> Forty buys of 0.5 SOL each, or 0.5 / 0.75 / 1.0 in fixed tiers. Real buyers cluster around round numbers too, but their spread is orders of magnitude, not a percentage.",
        "<b>Identical transaction shape.</b> The same compute-unit limit, the same priority fee, the same instruction count and the same account order — a copy-pasted transaction with a different keypair.",
        "<b>Fresh, single-purpose wallets.</b> Balance is the token-account deposit and nothing else; no other token ever touched the wallet; no prior swap, no rent payment, no incoming dust except the funder's.",
        "<b>Synchronised exits.</b> Bundled wallets tend to sell together — same slot, or a descending ladder by amount tier — because one script is driving all of them."
      ] },
      { h: "What the two look like side by side", table: {
        head: ["Signal", "Organic buyer", "Bundled wallet"],
        rows: [
          ["First inbound transfer", "an exchange, a bridge, a friend, a different address each time", "the same address, in one batch"],
          ["Wallet age at buy", "hours to years", "seconds to minutes"],
          ["Wallet balance after buying", "SOL dust, other tokens, history", "exactly the token-account deposit"],
          ["Buy size", "0.08, 0.37, 1.2, 4.9 SOL", "0.5 SOL × 40, or three fixed tiers"],
          ["Priority fee and CU limit", "whatever the wallet's default is", "byte-identical across wallets"],
          ["Sell behaviour", "spread over days, at different prices", "same slot, or one ladder"]
        ]
      } },
      { h: "Reading it with the public RPC", p: [
        "The cheap version of the check takes the largest token accounts, resolves each one's owner, and asks how old that wallet is and how much history it has. A wallet whose signature list is under the page limit returns its very first transaction, and that is where the funder shows up:"
      ], code: { lines: [
        "const RPC = 'https://api.mainnet-beta.solana.com';",
        "const rpc = async (method, params) => {",
        "  const r = await fetch(RPC, {",
        "    method: 'POST', headers: { 'content-type': 'application/json' },",
        "    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })",
        "  });",
        "  const j = await r.json();",
        "  if (j.error) throw new Error(j.error.message);",
        "  return j.result;",
        "};",
        "",
        "(async () => {",
        "  const mint = process.argv[2];",
        "  const top = await rpc('getTokenLargestAccounts', [mint]);",
        "  for (const a of top.value.slice(0, 20)) {",
        "    const acc = await rpc('getAccountInfo', [a.address, { encoding: 'jsonParsed' }]);",
        "    const owner = acc.value?.data?.parsed?.info?.owner || '?';",
        "    const sigs = await rpc('getSignaturesForAddress', [owner, { limit: 1000 }]);",
        "    const first = sigs[sigs.length - 1];",
        "    const hours = first?.blockTime ? Math.round((Date.now() / 1000 - first.blockTime) / 3600) : null;",
        "    console.log([owner, a.uiAmountString, (hours ?? '?') + 'h',",
        "      sigs.length === 1000 ? '1000+ txs (established)' : sigs.length + ' txs'].join('\\t'));",
        "    await new Promise(r => setTimeout(r, 250));   // be kind to a public endpoint",
        "  }",
        "})();"
      ] } },
      { p: [
        "What the output tells you: forty rows whose age is measured in minutes, whose history is two to five transactions, and whose amounts are identical is a bundle. Forty rows with ages in weeks, hundreds of transactions and amounts spread over an order of magnitude is a market. The 1000-transaction flag matters — if the page filled, the wallet is old and active, which is itself an answer.",
        "To see the funder itself, fetch the oldest signature with <code>getTransaction</code> and read the System Program transfer into the wallet: its <code>source</code> is the address that made the wallet. Group twenty wallets by that source and the bundle appears as one row with a count beside it."
      ] },
      { h: "The numbers that make it look accidental", p: [
        "Two constants explain why bundles are cheap to build and easy to miss. A token account needs a rent-exempt deposit — <b>1,488,440 lamports (0.00148844 SOL)</b> for a 165-byte SPL account, as the RPC reported on 10 December 2026 — so forty wallets with their forty token accounts cost about <b>0.06 SOL</b> in deposits, most of which comes back when the accounts close. And a transaction that creates a token account and buys in one go fits comfortably inside one block, so all forty can land in the same slot.",
        "That is why the deposits are a signal rather than a cost: a wallet sitting at exactly its token-account deposit, with nothing else, is a wallet whose only purpose was this buy."
      ] },
      { h: "What the signal does not prove", ul: [
        "<b>It does not prove intent.</b> A launchpad that pre-buys for liquidity, a team split across vesting wallets, and a market maker seeding a pool all look bundled, and none of them is a rug by itself.",
        "<b>It does not predict the exit.</b> Some bundles hold for months; some organic crowds sell in the first hour. The funding pattern tells you who is holding, not what they will do.",
        "<b>It is not the number that matters.</b> Forty wallets holding 3% of supply is a launch mechanic; six wallets holding 55% is the risk. Read the share, then read the wallets.",
        "<b>Holder count is not evidence either way.</b> A count can be inflated by dust to thousands of addresses at almost no cost, and a genuinely popular token can have a modest one."
      ] },
      { h: "Reading the same thing without a script", p: [
        "The [[bundler guide|/guides/how-to-spot-solana-bundler.html]] walks the six signals with the interface for each, the [[sybil-cluster guide|/guides/check-solana-wallet-sybil-cluster.html]] shows how linked wallets are grouped into one cluster, and the [[holder-distribution guide|/guides/read-solana-token-holder-distribution.html]] says what a top-holder table can and cannot tell you. For a single mint, the [[token scan|/scan/]] prints the holder table and the insider-linked wallet count beside the authorities and the pool depth."
      ] }
    ],
    faq: [
      { q: "Can 40 wallets funded by one address be legitimate?", a: "Yes — an airdrop, a launchpad's initial liquidity, a team's vesting split and a market maker's inventory all produce that pattern. The question is not whether one hand funded them but whether the tokens are still there and whether anyone else was allowed in. A bundle that holds 5% and sells slowly is a launch mechanic; one that holds 60% is the risk." },
      { q: "How many bundled wallets is too many?", a: "Wallet count is the wrong measure. Convert it to supply: 40 wallets holding 8% of the float is a nuisance, and 6 wallets holding 40% is an exit waiting for a buyer. Read the percentage of supply, then the share of the pool they could drain." },
      { q: "Does a bundle show up in the holder count?", a: "No — that is the point of splitting one position across many wallets. The holder count rises, the average holding falls, and the token looks distributed. Only the funding trace and the sell pattern show the single hand behind it." },
      { q: "Do I need a paid tool to see this?", a: "No. getTokenLargestAccounts, getAccountInfo and getSignaturesForAddress are standard JSON-RPC methods on any endpoint, including the free public one, and the script above uses only those three. A paid terminal is faster and draws the graph; it is not the only way to see the funder." }
    ],
    links: [
      { h: "/guides/how-to-spot-solana-bundler.html", t: "Spot a Solana bundler: six on-chain checks", d: "The same six signals in long form, with what each one proves and where it stops." },
      { h: "/guides/check-solana-wallet-sybil-cluster.html", t: "Find a sybil cluster", d: "How wallets that look unrelated are grouped into one cluster, and how to read the group rather than the wallet." },
      { h: "/guides/read-solana-token-holder-distribution.html", t: "Read the holder distribution", d: "What a top-holder table tells you, what it hides, and how the float changes the answer." }
    ]
  }
];

module.exports = { TODAY, HUB, PAGES };
