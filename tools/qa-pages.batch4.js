#!/usr/bin/env node
/* =====================================================================
   Batch 4 of the /qa/ cluster: four developer standards whose behaviour
   surprises the person reading the output — a JWT that verifies when it
   should not, a cron line that fires in the wrong language, a LEFT JOIN
   that behaves like an INNER JOIN, and a CSV whose quoting is the format.

   Every number was run on 2026-12-10: the token outputs came from node
   22.14.0 with node:crypto, the join counts from Python 3.12.16 with
   SQLite 3.46.1, the CSV bytes from the same Python's csv module, and the
   timezone table from three node processes started with TZ set.
   ===================================================================== */
"use strict";

const PAGES = [

  /* ================================================================ D1 */
  {
    slug: "jwt-alg-none-verification-bypass",
    group: "developer",
    tag: "Security · JWT",
    question: "Why does a token with alg:none pass verification?",
    shortQ: "Why alg:none passes a naive verifier",
    title: "Why an alg:none JWT Passes a Naive Verifier | AutoCat",
    desc: "A verifier that reads the header first accepted alg:none, and accepted an HS256 token signed with the RS256 public key. Both are three lines of node, and both are closed by pinning the algorithm.",
    keywords: "jwt alg none, algorithm confusion jwt, jwt verification bypass, hs256 public key attack, jwt signature none, jwt library vuln",
    lede: "A JWT's header tells the verifier which algorithm to use, and a verifier that trusts that field is asking the attacker which lock to pick. Two forgeries were built here with nothing but node:crypto, and both were accepted by a verifier that reads the header before it decides how to check anything.",
    short: [
      { b: "The header is attacker-controlled.", t: "It is the first segment of the token, base64url-encoded and unsigned until the signature covers it — so a verifier that chooses its check from the header is choosing on the attacker's word." },
      { b: "alg:none means no signature at all.", t: "A token whose header says none and whose signature segment is empty passed a verifier that honoured the field; the third segment was literally the empty string." },
      { b: "The fix is one line.", t: "Pin the expected algorithm in the verifier, then verify with it. Anything else — including a key chosen from the token — is a door held open on purpose." }
    ],
    blocks: [
      { h: "The two forgeries, built and checked", p: [
        "An RS256 key pair, a token with no signature, and a token signed with the public key as an HMAC secret. Then two verifiers: one that reads the header first, and one that pins <code>RS256` and never looks at the header's choice:"
      ], code: { lines: [
        "const b64u = s => Buffer.from(s).toString(\"base64url\");",
        "const jwt  = (h, p) => b64u(JSON.stringify(h)) + \".\" + b64u(JSON.stringify(p));",
        "const { publicKey, privateKey } = crypto.generateKeyPairSync(\"rsa\", { modulusLength: 2048 });",
        "const pubPem = publicKey.export({ type: \"spki\", format: \"pem\" }).toString();",
        "",
        "// 1. alg: none, signature segment empty",
        "const noneTok = jwt({ alg: \"none\", typ: \"JWT\" }, { sub: \"admin\", exp: 9999999999 }) + \".\";",
        "noneTok.split(\".\")[2]        // \"\"",
        "",
        "// 2. HS256, signed with the PUBLIC key as the secret",
        "const head = jwt({ alg: \"HS256\", typ: \"JWT\" }, { sub: \"admin\", role: \"ops\" });",
        "const forged = head + \".\" + crypto.createHmac(\"sha256\", pubPem).update(head).digest(\"base64url\");"
      ] }, note: "Neither forgery needs a private key. The first needs nothing at all, and the second needs only the public key — which is public by definition, published at the JWKS endpoint a verifier fetches." },
      { h: "What each verifier answered", table: {
        head: ["Verifier", "alg:none", "HS256 signed with the public key", "a real RS256 token"],
        rows: [
          ["reads header.alg, then checks", "true", "true", "true"],
          ["pins RS256, ignores header.alg", "false", "false", "true"]
        ]
      }, p: [
        "The first row is the bug in one line of output: both forgeries accepted. The second row is the same two tokens with one change — the verifier decides the algorithm before it reads the token."
      ] },
      { h: "The verifier that pins", code: { lines: [
        "function verify(token, pubPem) {",
        "  const [h, p, s] = token.split(\".\");",
        "  const header = JSON.parse(Buffer.from(h, \"base64url\"));",
        "  if (header.alg !== \"RS256\") return false;          // the fix",
        "  return crypto.verify(\"sha256\", Buffer.from(h + \".\" + p), pubPem,",
        "                       Buffer.from(s, \"base64url\"));",
        "}",
        "",
        "verify(noneTok, pubPem)    // false",
        "verify(forged,  pubPem)    // false",
        "verify(realTok, pubPem)    // true"
      ] }, p: [
        "The length of the signature is a second tell, and a cheap one to check before any crypto runs: an HS256 signature is 32 bytes (43 base64url characters) and an RS256 signature is 256 bytes for a 2048-bit key. A token whose header says RS256 and whose signature is 43 characters is not what it claims."
      ] },
      { h: "Where this actually comes from", ul: [
        "<b>A library default.</b> Several implementations historically accepted <code>none</code> unless configured otherwise, because the field was treated as an instruction rather than a claim.",
        "<b>A key chosen from the token.</b> A verifier that selects the key \"by alg\" can be pointed at the public key, and HMAC with a public key as the secret is a signature anyone can compute.",
        "<b>A jku or kid header followed blindly.</b> The token names a key URL or a key id and the verifier fetches it. That is a key you do not control, chosen by the attacker.",
        "<b>A decode used as a verify.</b> The token was read, the claims looked right, and nothing checked a signature at all — which is the same outcome as accepting <code>none</code>."
      ] },
      { h: "What to check, in order", ol: [
        "Decide the algorithm in your code, not in the token. One value, no negotiation.",
        "Reject a header whose <code>alg</code> differs from that value before doing anything else.",
        "Reject <code>none</code> explicitly as well, so a future refactor that reads the header cannot quietly re-open the hole.",
        "Verify with the key you configured — never one the token names.",
        "Then check the claims: <code>exp</code>, <code>nbf</code>, <code>iss</code>, <code>aud</code>, and that the subject is one you issued a token to."
      ], warn: "A signature check that passes proves the token was signed with the key you were given. It does not prove the claims are sane, the issuer is yours, or the token was meant for this service. Those are separate checks, and a token without them is a login that anybody with your public key can mint." }
    ],
    faq: [
      { q: "Is alg:none still a real vulnerability?", a: "In a maintained library, no: the well-known ones reject it. The vulnerability that survives is the shape of the mistake — a verifier that chooses its check from the token's own header — and that shape reappears in hand-written code every time someone decodes a JWT themselves." },
      { q: "Why would an attacker have my public key?", a: "Because you published it. A JWKS endpoint exists so anyone can verify your tokens, so the public key is not a secret; using it as an HMAC secret turns a verification key into a signing key for anyone who can read your endpoint." },
      { q: "Does HTTPS fix this?", a: "No. The token arrives over HTTPS and the signature check happens after it is decrypted, in your process. TLS protects the trip, not the decision you make at the end of it." },
      { q: "What if I use a library that reads alg for me?", a: "Most libraries accept an algorithms list precisely so you can pin it. Passing that list is the whole job; leaving it unset is how the default becomes the attacker's choice. Check what your library does when the list is empty." },
      { q: "Does a short signature really prove a forgery?", a: "It proves the signature is not an RSA signature of the size the key implies, which is enough to reject the token before spending time on crypto. It is a cheap pre-check, not a replacement for verifying the signature properly." }
    ],
    links: [
      { h: "/dev/jwt-decoder.html", t: "Decode a token, and see the header", d: "The three segments, the fields in each, and a clear line between decoding and verifying — the tool never claims the second." },
      { h: "/qa/jwt-decode-vs-verify-security.html", t: "Decode is not verify", d: "The forge-in-three-lines demonstration, the three attacks verification exists to stop, and what is safe to do in a browser." },
      { h: "/cheatsheets/jwt-claims-and-headers-cheatsheet.html", t: "JWT claims and headers", d: "Every standard claim, its type, and which ones a verifier must check on its own side." }
    ]
  },

  /* ================================================================ D2 */
  {
    slug: "cron-five-vs-six-fields-seconds",
    group: "developer",
    tag: "Scheduling · cron",
    question: "Why does a six-field cron expression fire at the wrong time?",
    shortQ: "Why a six-field cron expression misfires",
    title: "Five Fields or Six: Why Your Cron Fires at the Wrong Time | AutoCat",
    desc: "crontab reads five fields and treats the rest as the command; Quartz reads six or seven with seconds first. The same line means noon daily in one and once a minute in the other, on a different clock.",
    keywords: "cron six fields, quartz cron seconds, cron 6 fields vs 5, cron timezone utc, cron L W #, why does my cron run at the wrong time",
    lede: "A cron expression is not one language. The five fields a Unix crontab reads are minute, hour, day, month, weekday — and everything after them is the command. Quartz and several schedulers read six or seven fields with seconds first. Paste one into the other and nothing complains: it simply fires on a different clock.",
    short: [
      { b: "Count the fields before you paste.", t: "Five means crontab; six or seven is the Quartz family with seconds in front. The same text has a different meaning in each, and neither rejects the other's syntax." },
      { b: "A day-field ? and L/W/# are not standard.", t: "crontab would treat ? as the start of a command; Quartz treats ? as no specific day, L as last, W as nearest weekday and # as the nth weekday of the month." },
      { b: "The clock is the server's, not yours.", t: "A five-field line fires in the server's timezone: 12:00 on a UTC host is 21:00 in Seoul, which reads as \"my cron is nine hours late\"." }
    ],
    blocks: [
      { h: "The same line in the two languages", table: {
        head: ["Expression", "Five-field (crontab)", "Six-field (Quartz family)"],
        rows: [
          ["<code>0 12 * * *</code>", "12:00 every day", "rejected: six fields are required, and this has five"],
          ["<code>0 0 12 * * ?</code>", "00:00 on the 12th, and the command starts with <code>?</code>", "12:00:00 daily"],
          ["<code>*/10 * * * * *</code>", "every 10 minutes, and the command starts with <code>*</code>", "every 10 seconds"],
          ["<code>0 0 12 ? * MON#2</code>", "not cron syntax at all", "the second Monday of each month at noon"]
        ]
      }, p: [
        "The first two rows are the trap. A five-field parser does not reject a six-field line — it consumes five fields and hands the rest to the shell, so the job runs at 12:00 with a command that begins with a question mark. Nothing in the log says \"wrong language\"; the job simply fails to do anything, or does something odd once a day."
      ] },
      { h: "Reading the six fields, in order", code: { lines: [
        "second  0-59",
        "minute  0-59",
        "hour    0-23",
        "day     1-31     or ?",
        "month   1-12     or JAN-DEC",
        "weekday 1-7      or SUN-SAT   (1 = Sunday here, 0 = Sunday in crontab)",
        "year    1970-2099   — the optional seventh field"
      ] }, note: "The weekday numbering differs between the two families: crontab counts Sunday as 0 and 7, Quartz counts Sunday as 1. A line that moves between them with a <code>6</code> in the weekday field fires on Saturday in one and Friday in the other." },
      { h: "The four tokens that do not exist in crontab", ul: [
        "<b><code>?</code></b> means \"no specific value\" for the day fields, because Quartz will not accept both a day-of-month and a day-of-week at once without it.",
        "<b><code>L</code></b> is the last day of the month — <code>L-3</code> is three days before it.",
        "<b><code>W</code></b> is the nearest weekday to a date: <code>15W</code> fires on the 15th, or the Friday before it if the 15th is a Saturday.",
        "<b><code>#</code></b> is an ordinal: <code>MON#2</code> is the second Monday, and <code>5L</code> in the weekday field is the last Friday of the month."
      ] },
      { h: "The timezone, measured", p: [
        "A five-field line has no timezone field, so it runs in the timezone of the process that reads it. The same instant, printed by three node processes started with different TZ values, shows the size of the mistake:"
      ], code: { lines: [
        "TZ=UTC          2026-12-10T03:00:00Z -> Thu Dec 10 2026 03:00:00 GMT+0000",
        "TZ=Asia/Seoul   2026-12-10T03:00:00Z -> Thu Dec 10 2026 12:00:00 GMT+0900",
        "TZ=America/New_York 2026-12-10T03:00:00Z -> Wed Dec 09 2026 22:00:00 GMT-0500"
      ] }, p: [
        "A <code>0 12 * * *</code> line therefore fires at 12:00 UTC (21:00 in Seoul) on a container that defaults to UTC, and at 12:00 KST on a machine set to Seoul. Both are \"correct\" and one of them is nine hours from what the person who wrote it meant. Quartz takes a timezone in its schedule object, which is why a seven-field system has one fewer way to be wrong about this."
      ] },
      { h: "What to do instead of guessing", ol: [
        "Count the fields, then name the system: crontab, systemd timer, Quartz, Kubernetes CronJob, GitHub Actions. Each has its own first field.",
        "Write the timezone explicitly in the system that supports it, and set <code>TZ</code> in the container that does not.",
        "Print the next five fire times before deploying. A parser that shows them turns a wrong language into a visible answer in one glance.",
        "Keep the day-of-month and day-of-week question out of the expression: five-field cron ORs the two fields, which is the other way a schedule fires far more often than intended."
      ], warn: "The most expensive version of this bug is a backfill or a billing job. A line meant to run at noon daily that runs every minute, or nine hours off, is a data problem long before it is a scheduling problem." }
    ],
    faq: [
      { q: "How many fields does a Unix crontab take?", a: "Five: minute, hour, day of month, month, day of week. The rest of the line is the command, which is why a six-field line is accepted and then runs something unexpected — the sixth field becomes the first word of the command." },
      { q: "Is `0 0 12 * * ?` valid in crontab?", a: "It parses, and not as you meant it. crontab reads five fields — minute 0, hour 0, day 12, every month, every weekday — and hands the rest to the shell, so the command begins with \"?\". The job runs at midnight on the 12th with a command that is almost certainly not a program. The five-field form of the same schedule is `0 12 * * *`." },
      { q: "What is the difference between L and W?", a: "L is the last day of the month; W is the nearest weekday to a given day. `15W` is the weekday closest to the 15th, so a 15th that falls on a Saturday fires on the 14th, and one that falls on a Sunday fires on the 16th." },
      { q: "Why does my cron run at the wrong hour after a deploy?", a: "Because the new container's timezone is different. A base image with no TZ set runs in UTC, and a schedule written for local time is then off by the offset — nine hours for Seoul, five or four for New York depending on the season." },
      { q: "Do systemd timers have the same problem?", a: "They have a different syntax and the same class of problem. systemd takes OnCalendar expressions and a timezone, and it will happily run a five-field cron string through a compatibility flag — which is one more reason to name the system before writing the line." }
    ],
    links: [
      { h: "/dev/cron-parser.html", t: "Parse a line before you deploy", d: "Paste the expression and read the next fire times in your browser, with the field count made explicit." },
      { h: "/cheatsheets/cron-expressions-cheatsheet.html", t: "cron, field by field", d: "Every field, its range, the special tokens and the day-of-month OR rule on one page." },
      { h: "/qa/cron-day-of-month-day-of-week-or-rule.html", t: "The day fields that OR", d: "Why `0 0 1 * 1` fires on the first of the month and on every Monday, not only on Mondays that are the first." }
    ]
  },

  /* ================================================================ D3 */
  {
    slug: "sql-left-join-filter-where-becomes-inner",
    group: "developer",
    tag: "SQL · joins",
    question: "Why does a LEFT JOIN drop rows as soon as I filter in WHERE?",
    shortQ: "Why a WHERE filter turns a LEFT JOIN into an inner join",
    title: "Why a WHERE Clause Turns a LEFT JOIN Into an INNER JOIN | AutoCat",
    desc: "Three orders with a LEFT JOIN became two when the filter moved into WHERE, and `= NULL` matched nothing. Both run in SQLite here; the fix is the ON clause or an IS NULL guard.",
    keywords: "left join where clause, left join becomes inner join, sql null comparison, where is not null, sql three valued logic, left join filter on clause",
    lede: "A LEFT JOIN exists to keep the rows on the left when the right side has nothing to match. A filter on the right side in the WHERE clause throws exactly those rows away, because for them the right side is NULL and NULL fails the comparison — so the join is still written as a LEFT JOIN and behaves like an INNER JOIN.",
    short: [
      { b: "The WHERE runs after the join.", t: "Every left row is joined first, with NULLs for a missing match, and then the filter is applied to the result — NULL fails a comparison, so the unmatched rows go." },
      { b: "`= NULL` never matches.", t: "NULL is not a value, it is the absence of one, and every comparison against it is unknown rather than true. `IS NULL` is the only test that answers." },
      { b: "Put the condition in ON to keep the rows.", t: "A condition in ON is part of the match, so a left row with no match still survives with NULLs, which is what a LEFT JOIN was asked for." }
    ],
    blocks: [
      { h: "Three orders, three customers, one NULL", p: [
        "Two tables, run in SQLite 3.46.1 on 10 December 2026. The third customer has no country, which is the row every version below is about:"
      ], code: { lines: [
        "CREATE TABLE orders    (id INTEGER PRIMARY KEY, customer_id INTEGER, total INTEGER);",
        "CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, country TEXT);",
        "",
        "INSERT INTO orders    VALUES (1,10,500),(2,11,700),(3,12,900);",
        "INSERT INTO customers VALUES (10,'Kim','KR'),(11,'Lee','KR'),(12,'Park',NULL);"
      ] }, note: "The NULL is the point. A real dataset has more of them than anyone expects: an optional foreign key, a country never filled in, a soft-deleted row whose fields were blanked." },
      { h: "The same join, three answers", table: {
        head: ["Query", "Rows", "What happened"],
        rows: [
          ["LEFT JOIN, no WHERE", "3", "Kim, Lee, Park"],
          ["LEFT JOIN … WHERE c.country &lt;&gt; 'US'", "2", "Park is gone: NULL &lt;&gt; 'US' is unknown"],
          ["LEFT JOIN … ON … AND c.country &lt;&gt; 'US'", "3", "Park survives with a NULL name"],
          ["JOIN … WHERE c.country &lt;&gt; 'US'", "2", "identical to the second row, as it should be"]
        ]
      }, code: { lines: [
        "SELECT o.id, c.name FROM orders o LEFT JOIN customers c ON c.id = o.customer_id;",
        "// (1,'Kim') (2,'Lee') (3,'Park')",
        "",
        "… WHERE c.country <> 'US';",
        "// (1,'Kim') (2,'Lee')          <- 3 rows became 2",
        "",
        "… ON c.id = o.customer_id AND c.country <> 'US';",
        "// (1,'Kim') (2,'Lee') (3,None) <- the left row kept, as intended"
      ] }, p: [
        "The second query is the one people write when they mean \"all orders, with the customer's name if we know the country\". It is answered by three-valued logic: for order 3 the joined country is NULL, NULL &lt;&gt; 'US' is unknown, and a WHERE clause only keeps rows whose condition is true."
      ] },
      { h: "Why = NULL is silently wrong", code: { lines: [
        "SELECT id FROM customers WHERE country =  NULL;   // 0 rows",
        "SELECT id FROM customers WHERE country IS NULL;   // (12)",
        "SELECT id, country <> 'US' FROM customers WHERE id = 12;   // (12, NULL)"
      ] }, p: [
        "The third line is the one that explains the first two: the comparison did not return false, it returned NULL, and a NULL in a result set is indistinguishable from a missing value until somebody counts rows. Every equality against NULL is unknown, including NULL = NULL, which is why a self-join on a nullable column finds nothing."
      ] },
      { h: "The fix that keeps the intent", ol: [
        "Put the filter for the right table in <code>ON</code> when the left rows must survive. The condition then decides which right row matches, not which result rows are allowed.",
        "Filter the left table in <code>WHERE</code> freely — that is what it is for, and the left side is never NULL for a kept row.",
        "If the goal really is \"only orders with a known country\", use an INNER JOIN and say so: the query that returns two rows is not wrong, it is a different question.",
        "When a right-side filter is unavoidable in WHERE, add <code>OR c.id IS NULL</code> — and know that you have written a conditional join with a special case."
      ], warn: "The dangerous version of this is a report. A LEFT JOIN written to show every customer becomes a list of only the customers who have orders, and the count looks plausible. Nothing errors: a WHERE clause that removes rows is valid SQL." },
      { h: "Reading the count as a test", p: [
        "The cheapest check is the row count before and after a filter is added. If adding a condition to a LEFT JOIN reduces the result to the count the inner join returns, the outer part was erased:"
      ], code: { lines: [
        "-- 3 orders, 3 customers, every order has a customer",
        "SELECT COUNT(*) FROM orders o LEFT JOIN customers c ON c.id = o.customer_id;   -- 3",
        "",
        "-- the filter that erased the outer join",
        "SELECT COUNT(*) FROM orders o LEFT JOIN customers c ON c.id = o.customer_id",
        " WHERE c.country <> 'US';                                                       -- 2"
      ] }, note: "On a table with real missing keys the gap is bigger than one row: every order without a customer also disappears the moment the filter touches the right side, because its country is NULL too." }
    ],
    faq: [
      { q: "Why does my LEFT JOIN return the same rows as an INNER JOIN?", a: "Because a WHERE condition on the right table removed the rows where it had no match. For those rows every right-hand column is NULL, and a comparison with NULL is unknown, so the filter drops them exactly as an inner join would." },
      { q: "Is putting the condition in ON always right?", a: "Only when the left rows must survive. A condition in ON is a matching rule: order 3 is kept with a NULL name. If you actually want to exclude those orders, an INNER JOIN says that directly and is easier to read a year later." },
      { q: "Why does WHERE country = NULL return nothing?", a: "Because NULL is not a value to compare with; it is the absence of one, so the comparison is unknown for every row. Use IS NULL, and check whether the column is genuinely NULL or an empty string — those are two different problems." },
      { q: "Does COALESCE fix it?", a: "It fixes the output, not the filter. `WHERE COALESCE(c.country,'') <> 'US'` keeps the unmatched rows because the NULL became an empty string, which is a working trick and a sign that the condition belongs in ON. It also makes an index on the column harder to use." },
      { q: "Is this the same in PostgreSQL and MySQL?", a: "Yes. Three-valued logic is SQL standard, and every mainstream engine treats a comparison with NULL as unknown in a WHERE clause. The row counts on this page are SQLite's, and the same query returns the same counts in the other two." }
    ],
    links: [
      { h: "/dev/sql-formatter.html", t: "Format the query before you debug it", d: "Indent the join and its conditions so an ON clause and a WHERE clause stop looking alike — the visual version of this bug." },
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "SQL on one page", d: "Join types, NULL handling and the clauses in the order the engine evaluates them." },
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "When a retry is a different question", d: "The same lesson in another language: the fix changes what you are asking, not just how hard you ask." }
    ]
  },

  /* ================================================================ D4 */
  {
    slug: "csv-quoting-comma-quote-linebreak",
    group: "developer",
    tag: "Data · CSV",
    question: "Why does one comma or quote break a CSV import?",
    shortQ: "Why a comma or quote breaks a CSV import",
    title: "CSV Quoting: Why One Comma or Quote Breaks the Import | AutoCat",
    desc: "RFC 4180 wraps a field containing a comma, a quote or a line break in quotes and doubles the quote inside. Python wrote 5 records in 135 bytes; a naive split saw 5 fields in a 4-field row.",
    keywords: "csv quoting, rfc 4180, csv comma in field, double quote csv, csv line break field, csv import wrong columns, csv formula injection",
    lede: "A CSV file is not a table of comma-separated values. It is a text format whose rules exist so a value can contain a comma, a quote or a line break, and every reader that splits on commas is one address or one product name away from shifting every column after it.",
    short: [
      { b: "Three characters force a quoted field.", t: "A comma, a double quote, or a carriage return or line feed: a field containing any of them is wrapped in double quotes, and a quote inside is written twice." },
      { b: "Splitting on the comma breaks it.", t: "`\"Kim, Minsu\"` is one value and two comma-separated pieces, so a naive split returns five fields for a four-field row and every value after it lands in the wrong column." },
      { b: "A quoted field may contain a line break.", t: "The record boundary is a CRLF outside quotes, so a reader that counts lines sees more records than the file has — six \"lines\" for five records in the example below." }
    ],
    blocks: [
      { h: "What the writer produced", p: [
        "Five records with a comma, a doubled quote, an embedded line break and a leading space, written by Python 3.12.16's csv module with CRLF line endings. The file is 135 bytes:"
      ], code: { lines: [
        "id,name,amount,note\\r\\n",
        "1,\"Kim, Minsu\",1000,plain\\r\\n",
        "2,\"He said \"\"hi\"\"\",2000,quoted\\r\\n",
        "3,multi,3000,\"line1\\nline2\"\\r\\n",
        "4,pad,4000, leading space\\r\\n"
      ] }, note: "Four things are visible and each is a rule. The comma inside a name wrapped it in quotes; the quotes inside the second note were doubled; the note with a line break is quoted so the break does not end the record; and the leading space was <i>not</i> quoted, because a space is not one of the three characters that force quoting." },
      { h: "What a naive reader did with it", code: { lines: [
        "line.split(\",\")",
        "// ['1', '\"Kim', ' Minsu\"', '1000', 'plain']   5 fields, the row has 4",
        "",
        "text.split(\"\\n\")",
        "// 6 lines for 5 records (the quoted note holds one bare LF)",
        "",
        "csv.reader(...)  ->  ['1000', '2000', '3000', '4000']   // amounts, correct"
      ] }, p: [
        "The first line is the entire bug: <code>\"Kim, Minsu\"</code> is one value, and splitting on the comma makes it two. Every column to its right is then off by one, and the row no longer fits the header. The second line is quieter and worse: a reader that counts lines to find a record boundary splits one record into two."
      ] },
      { h: "The rules, in full", table: {
        head: ["Situation", "What RFC 4180 says", "Example"],
        rows: [
          ["Field contains a comma", "wrap the whole field in quotes", "<code>\"Kim, Minsu\"</code>"],
          ["Field contains a double quote", "wrap it and double the quote", "<code>\"He said \"\"hi\"\"\"</code>"],
          ["Field contains CR or LF", "wrap the whole field", "<code>\"line1\\nline2\"</code>"],
          ["Field contains a leading space", "quoting is optional", "<code> leading space</code>"],
          ["Record separator", "CRLF", "<code>\\r\\n</code>"],
          ["Encoding of the file", "not specified", "UTF-8, and Excel wants a BOM"]
        ]
      }, p: [
        "Two rows there are the ones people get wrong. A space does not require quotes, so a writer that strips it is not breaking a rule — but a reader that trims it is changing data. And the format does not specify an encoding at all, which is why the same file opens as mojibake in one program and correctly in another."
      ] },
      { h: "Writing it correctly, and reading it back", code: { lines: [
        "import csv, io",
        "",
        "buf = io.StringIO()",
        "csv.writer(buf, lineterminator=\"\\r\\n\").writerows(rows)   // quotes what needs it",
        "",
        "for row in csv.reader(io.StringIO(buf.getvalue())):",
        "    print(row)          // the four fields, restored exactly"
      ] }, ul: [
        "<b>Use a parser, not a split.</b> Every language ships one: Python's <code>csv</code>, JavaScript's <code>Papa Parse</code> or a hand-rolled state machine, Go's <code>encoding/csv</code>.",
        "<b>Name the encoding and the line ending.</b> UTF-8 with CRLF is the combination that opens in Excel and in a database loader; a BOM is what makes Excel read Korean correctly.",
        "<b>Quote defensively when you emit.</b> Quoting every field is legal and removes an entire class of bug at the cost of a larger file.",
        "<b>Never let a spreadsheet run a value.</b> A field starting with <code>=</code>, <code>+</code>, <code>-</code> or <code>@</code> is a formula to Excel, and a quoted field does not stop it."
      ] },
      { h: "The injection that quoting does not fix", p: [
        "A field holding <code>=HYPERLINK(\"http://x\",\"click\")</code> is written to the file unchanged — 38 bytes, correctly escaped, and still a live formula when the file opens in a spreadsheet. Escaping is about structure; this is about content:"
      ], warn: "Prefixing a leading apostrophe or a space neutralises a formula, and so does exporting a real spreadsheet format instead of CSV. If the values came from a user, the file you are proud of having escaped correctly is still an attack the moment someone double-clicks it." }
    ],
    faq: [
      { q: "Why is my CSV import shifted by one column?", a: "Because one field held a comma and the reader split on it. The value after the comma became a new column, and everything to its right moved one place. Open the file as text and look for a quoted field with a comma inside — it is almost always an address, a name or a number written with a thousands separator." },
      { q: "Do I have to quote every field?", a: "No, and quoting everything is legal. The three characters that force quoting are the comma, the double quote and a line break; a leading space does not force it. Quoting everything is a defensible default when you emit a file for an unknown reader." },
      { q: "Why does Excel show Korean as mojibake?", a: "Because it guessed the encoding from the bytes and guessed wrong. A UTF-8 file with a byte-order mark at the start is read correctly by Excel on Windows, and most other tools ignore the mark. Write the BOM once, at the very beginning of the file." },
      { q: "Can a field contain a line break?", a: "Yes, if it is quoted. The break is data, not a record boundary, and a reader that counts physical lines will split one record into two. That is why \"the file has 1,001 lines\" is not the same statement as \"the table has 1,000 rows\"." },
      { q: "Is a tab-separated file safer?", a: "It moves the problem rather than removing it: a value containing a tab needs the same quoting and the same escaping. TSV is simpler for machines and worse for humans, and it has no RFC of its own — the CSV rules are the ones every tool implements." }
    ],
    links: [
      { h: "/dev/csv-json-converter.html", t: "CSV to JSON, quoted correctly", d: "Paste the file and see the parsed records — the tool quotes on the way out and reads quoted fields on the way in." },
      { h: "/cheatsheets/csv-escaping-rfc4180-cheatsheet.html", t: "RFC 4180 on one page", d: "The three characters that force quoting, the doubling rule, the record separator and the encoding caveat." },
      { h: "/qa/utf8-bom-excel-garbled-korean-csv.html", t: "The three bytes Excel needs", d: "Why a correct UTF-8 file opens as mojibake, and what the byte-order mark actually tells the reader." }
    ]
  }

];

module.exports = PAGES;
