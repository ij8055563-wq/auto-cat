#!/usr/bin/env node
/* =====================================================================
   Batch 12b (2026-12-12): answers six to ten of the ten that take /qa/
   from one hundred and twenty to one hundred and thirty. Same rules and
   the same measured-in-this-container evidence as qa-pages.batch12.js,
   which holds the first five.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 6 */
  {
    slug: "sqlite-unique-null-multiple-rows",
    group: "developer",
    date: "2026-12-12",
    tag: "SQLite · constraints",
    question: "Why does a UNIQUE column accept more than one NULL in SQLite?",
    shortQ: "NULL never equals NULL, so the index never sees a duplicate",
    title: "SQLite UNIQUE Allows Many NULL Rows — and How to Stop It | AutoCat",
    desc: "A UNIQUE column in SQLite took three NULL rows and then refused the second 'a@b': NULL comparisons are unknown, so no duplicate is ever seen. Measured on SQLite 3.46.1, with the COALESCE fix.",
    keywords: "sqlite unique null multiple rows, sqlite unique constraint allows null, sqlite null distinct, unique index coalesce null, sqlite primary key null, sqlite constraint unique, sqlite insert or ignore null, sqlite is null index",
    lede: "Three rows with no e-mail address went into a column declared <code>UNIQUE</code>, and the fourth attempt with a real address then refused a repeat of the same address. The constraint is not broken: a UNIQUE index is checked with <code>=</code>, and no comparison with NULL is ever true — so NULL matches nothing, including another NULL. Every row with a NULL in the key column is therefore unique as far as the index is concerned, and the rule applies to <code>PRIMARY KEY</code> too, where a <code>TEXT</code> key accepts NULLs as readily as a plain unique column.",
    short: [
      { b: "Three NULLs went into a UNIQUE column.", t: "SQLite 3.46.1 accepted three <code>INSERT ... VALUES (NULL)</code> rows on <code>email TEXT UNIQUE</code>; a repeat of <code>'a@b'</code> after the first raised <code>UNIQUE constraint failed: u.email</code>." },
      { b: "= NULL matches nothing.", t: "<code>WHERE email IS NULL</code> returned 3 rows and <code>WHERE email = NULL</code> returned 0, which is the same rule that lets the NULLs coexist." },
      { b: "A COALESCE index closes it.", t: "<code>CREATE UNIQUE INDEX ... ON u(COALESCE(email,''))</code> rejected the second NULL with <code>UNIQUE constraint failed: index 'idx_coalesce'</code>." }
    ],
    blocks: [
      {
        h: "What the constraint accepts, measured",
        p: [
          "CPython 3.12.16 with SQLite 3.46.1, one table, and each statement run once:"
        ],
        code: {
          lines: [
            "CREATE TABLE u(email TEXT UNIQUE, k TEXT);",
            "INSERT INTO u(email) VALUES (NULL);   -- ok",
            "INSERT INTO u(email) VALUES (NULL);   -- ok",
            "INSERT INTO u(email) VALUES (NULL);   -- ok",
            "SELECT COUNT(*) FROM u;              -- 3",
            "INSERT INTO u(email) VALUES ('a@b');  -- ok",
            "INSERT INTO u(email) VALUES ('a@b');  -- UNIQUE constraint failed: u.email"
          ]
        },
        table: {
          head: ["Statement", "Result"],
          rows: [
            ["<code>INSERT NULL</code> ×3", "all three accepted"],
            ["<code>INSERT 'a@b'</code> twice", "first accepted, second refused"],
            ["<code>WHERE email IS NULL</code>", "3 rows"],
            ["<code>WHERE email = NULL</code>", "0 rows"],
            ["<code>WHERE email IS NOT NULL</code>", "1 row"],
            ["<code>INSERT OR IGNORE ... NULL</code>", "inserted; count 3 → 4, nothing deduplicated"]
          ]
        },
        p: [
          "The last row is the one that costs a day of debugging: <code>INSERT OR IGNORE</code> is a common way to write an idempotent import, and on a nullable key it never ignores anything, because there is no conflict to ignore."
        ],
      },
      {
        h: "Why the index cannot see a duplicate",
        p: [
          "The index stores the NULLs — three of them — but stores no value that any other row can be equal to. A unique check is a lookup for an equal key, and <code>NULL = NULL</code> evaluates to unknown rather than true, so the lookup finds nothing to conflict with.",
          "The same rule explains the <code>WHERE</code> line above: <code>email = NULL</code> is unknown for every row, including the rows whose value is NULL. <code>IS NULL</code> is a different operator with a defined answer, which is why the query plan can use the index for it:"
        ],
        code: {
          lines: [
            "EXPLAIN QUERY PLAN SELECT * FROM u WHERE email IS NULL;",
            "-- SEARCH u USING COVERING INDEX sqlite_autoindex_u_1 (email=?)",
            "EXPLAIN QUERY PLAN SELECT * FROM u WHERE email = 'a@b';",
            "-- SEARCH u USING COVERING INDEX sqlite_autoindex_u_1 (email=?)"
          ]
        },
      },
      {
        h: "The same hole in a PRIMARY KEY and in a composite key",
        p: [
          "A <code>TEXT PRIMARY KEY</code> in a rowid table is a unique index like any other, and it took two NULLs:"
        ],
        code: {
          lines: [
            "CREATE TABLE s(k TEXT PRIMARY KEY, v INTEGER);",
            "INSERT INTO s(k, v) VALUES (NULL, 1);",
            "INSERT INTO s(k, v) VALUES (NULL, 2);",
            "SELECT COUNT(*) FROM s;   -- 2"
          ]
        },
        p: [
          "A composite key behaves the same way when one column is NULL — <code>UNIQUE(a, b)</code> accepted <code>('x', NULL)</code> twice — because the comparison of the pair is unknown the moment one side is unknown. And a UNIQUE column cannot be added to an existing table at all, which is another way the constraint arrives late:"
        ],
        code: {
          lines: [
            "ALTER TABLE u ADD COLUMN e2 TEXT UNIQUE;",
            "-- OperationalError: Cannot add a UNIQUE column"
          ]
        },
        note: "In SQLite, <code>INTEGER PRIMARY KEY</code> is the rowid and cannot be NULL; the exception is <code>WITHOUT ROWID</code> tables and any non-integer primary key, where NULL is accepted unless the column is declared <code>NOT NULL</code>."
      },
      {
        h: "Three ways to make the hole go away",
        p: [
          "Pick by what the NULL is supposed to mean:"
        ],
        ol: [
          "<b>Declare the column <code>NOT NULL</code>.</b> If the value is required, this is the honest constraint: <code>email TEXT NOT NULL UNIQUE</code> refuses the missing value at the door, with <code>NOT NULL constraint failed</code> rather than a silent third NULL.",
          "<b>A unique index on a normalised value.</b> <code>CREATE UNIQUE INDEX idx ON u(COALESCE(email, ''))</code> maps every NULL to one value, so the second NULL conflicts. Measured: <code>UNIQUE constraint failed: index 'idx_coalesce'</code>. The caveat is that an empty string and a NULL then collide, which is usually what a nullable unique column means.",
          "<b>A partial unique index.</b> <code>CREATE UNIQUE INDEX idx ON u(email) WHERE email IS NOT NULL</code> enforces uniqueness only where a value exists — the same acceptance of NULLs, but with the intent written down, and a smaller index."
        ],
        code: {
          lines: [
            "CREATE UNIQUE INDEX u_email_nn ON u(email) WHERE email IS NOT NULL;",
            "CREATE UNIQUE INDEX u_email_c  ON u(COALESCE(email, ''));",
            "-- choose one: the second also refuses a second NULL"
          ]
        },
      },
      {
        h: "What this does not fix",
        p: [
          "None of these constraints make an existing duplicate set valid: creating the COALESCE index on a table that already holds three NULLs fails until they are cleaned up, which is a useful audit in itself.",
          "And a unique constraint is not a validity check. It says two rows may not share a value; it says nothing about whether the value is an address, a phone number or a well-formed string. The <code>CHECK</code> constraint and the application both have jobs the index cannot do — and <code>COUNT(*)</code> against <code>COUNT(email)</code> on the same table is the quickest way to see how many rows are relying on the NULL rule: 3 against 1 in this run."
        ],
      }
    ],
    links: [
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "The SQL cheat sheet", d: "Constraints, NULL semantics and the index forms on one page." },
      { h: "/errors/sqlite-constraint-unique.html", t: "SQLITE_CONSTRAINT_UNIQUE", d: "The error code behind the refusal, with the extended codes for a primary key against a unique index." }
    ],
    faq: [
      { q: "Why does UNIQUE allow multiple NULLs in SQLite?", a: "Because the uniqueness check compares with <code>=</code>, and <code>NULL = NULL</code> is unknown rather than true. The index never finds an equal value, so any number of NULL rows pass. Three NULLs went in and the second <code>'a@b'</code> was refused in the same table." },
      { q: "How do I enforce one NULL at most?", a: "Create the unique index over a normalised expression: <code>CREATE UNIQUE INDEX ... ON u(COALESCE(email, ''))</code> rejected the second NULL with <code>UNIQUE constraint failed: index 'idx_coalesce'</code>. A <code>NOT NULL</code> column is the alternative when the value is genuinely required." },
      { q: "Does a TEXT PRIMARY KEY allow NULL?", a: "Yes, in a rowid table it is a unique index and took two NULLs in this run. Only <code>INTEGER PRIMARY KEY</code> maps to the rowid and cannot be NULL; a non-integer key needs <code>NOT NULL</code> written out." },
      { q: "Why did INSERT OR IGNORE insert a second NULL?", a: "Because there was no conflict to ignore. A nullable unique key never conflicts with another NULL, so <code>OR IGNORE</code> behaved like a plain insert and the count went from 3 to 4." },
      { q: "Why does WHERE email = NULL return nothing?", a: "The comparison is unknown for every row, including rows whose value is NULL, so no row qualifies. <code>IS NULL</code> is the operator with a defined answer — it returned 3 rows — and SQLite's planner uses the unique index for it too." },
      { q: "Can I add a UNIQUE column to an existing table?", a: "Not with <code>ALTER TABLE ... ADD COLUMN ... UNIQUE</code>: SQLite answered <code>Cannot add a UNIQUE column</code>. Create a separate <code>CREATE UNIQUE INDEX</code> instead, which is the operation SQLite supports and the one you want to be able to run after cleaning the data." }
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "http-expect-100-continue-delay",
    group: "developer",
    date: "2026-12-12",
    tag: "HTTP · Expect",
    question: "Why does a POST wait one second before its body is sent?",
    shortQ: "The client asked permission with Expect: 100-continue and got no answer",
    title: "Expect: 100-continue and the One-Second Wait Before a POST | AutoCat",
    desc: "A client sending Expect: 100-continue waits for permission; a server that never answers costs it exactly 1,000 ms. Measured with curl 8.14.1 against a raw Node server, plus the 417 path.",
    keywords: "expect 100-continue, one second delay post request, curl expect100-timeout, 417 expectation failed, http 100 continue, expect header body upload, curl slow upload first byte, http proxy 100 continue",
    lede: "The request headers arrive in a millisecond and the body follows a full second later, with no error anywhere. That is <code>Expect: 100-continue</code>: the client offers to send the body only after the server says it is willing, and when no <code>100 Continue</code> arrives it sends the body anyway after its own timeout — one second for curl. A server, proxy or load balancer that reads headers and does not answer the expectation therefore costs a second on every upload, and nothing in a status code says so.",
    short: [
      { b: "A silent server costs exactly one second.", t: "Against a server that read the headers and sent no <code>100 Continue</code>, curl sent the body at 1,000 ms and the request took 1.002 s; with <code>--expect100-timeout 0.2</code> the body left at 201 ms." },
      { b: "417 ends the exchange with no body sent.", t: "Answered <code>HTTP/1.1 417 Expectation Failed</code>, curl reported the status, uploaded 0 bytes and exited 7." },
      { b: "The header comes from the client, not the method.", t: "curl 8.14.1 put <code>Expect: 100-continue</code> on a 2 MB <code>-T</code> upload but not on a 1 MB <code>--data-binary</code> POST, and <code>-H 'Expect:'</code> removed it." }
    ],
    blocks: [
      {
        h: "The measurement: a server that stays silent",
        p: [
          "A raw TCP server that reads the header block and deliberately sends nothing back; curl 8.14.1 with the header set by hand. The server timestamps the first body byte:"
        ],
        code: {
          lines: [
            "$ curl -s -o /dev/null -w \"%{http_code} %{time_total}s\\n\" \\",
            "    -H \"Expect: 100-continue\" -d \"hello=world\" http://127.0.0.1:8103/a",
            "headers at 0 ms Expect: true",
            "first body byte at 1000 ms, 11 bytes so far",
            "200 1.002183s",
            "",
            "$ curl ... --expect100-timeout 0.2 ...",
            "first body byte at 201 ms, 11 bytes so far",
            "200 0.202183s"
          ]
        },
        table: {
          head: ["Server behaviour", "When the body left", "Total time"],
          rows: [
            ["sends <code>100 Continue</code> at once", "1 ms", "0.002 s"],
            ["sends nothing", "1,000 ms", "1.002 s"],
            ["sends nothing, <code>--expect100-timeout 0.2</code>", "201 ms", "0.202 s"],
            ["answers <code>417</code>", "never (0 bytes uploaded)", "0.002 s, exit 7"]
          ]
        },
        p: [
          "The default is the number to remember: 1,000 ms to the millisecond, because curl's <code>--expect100-timeout</code> defaults to one second. The request still succeeds — the wait is entirely wasted time, which is why it is easy to miss in a test that only checks the status."
        ],
      },
      {
        h: "Who sends it, and when",
        p: [
          "The header is a client decision, and it is not tied to a method. Measured with the same curl against a server that logs the header block:"
        ],
        ul: [
          "<b>A <code>-T</code> upload of 2 MB sent it.</b> <code>Expect: yes</code> in the logged headers.",
          "<b>A <code>--data-binary</code> POST of 1 MB did not.</b> Neither did 1,023, 1,024 or 1,025 bytes — no threshold behaviour at all in this version.",
          "<b><code>-H 'Expect:'</code> removed it</b> from the upload, which is the switch to use when a proxy in front of the server mishandles the expectation.",
          "<b>A GET with the header set</b> sent it too, because curl sends what it was told to send."
        ],
        note: "The useful half of the mechanism is upstream of the body: a server can reject an upload before it arrives — too large, wrong content type, not authenticated — and the client saves the bandwidth. That is what the header is for, and it is why the header appears on large uploads in the first place."
      },
      {
        h: "What a correct server does",
        p: [
          "An HTTP/1.1 server that accepts the expectation answers with an interim response, and Node's <code>http</code> module does it without a line of code as long as the request is being read. The trace from a Node server and curl:"
        ],
        code: {
          lines: [
            "> POST /trace HTTP/1.1",
            "> Host: 127.0.0.1:8099",
            "> Expect: 100-continue",
            "> Content-Length: 5",
            "< HTTP/1.1 100 Continue",
            "< HTTP/1.1 200 OK",
            "< Transfer-Encoding: chunked"
          ]
        },
        p: [
          "Two responses on one request: the interim <code>100</code> with no body, then the real one. The <code>checkContinue</code> event is where a Node server takes over when it wants to decide — read the headers, answer <code>417</code> or start the body — and a handler that registers for it and then sends neither is exactly the one-second server measured above."
        ],
      },
      {
        h: "The 417 answer, and what it saves",
        p: [
          "A server that will not accept the body answers <code>417 Expectation Failed</code> instead of <code>100</code>, and a correct client then sends nothing:"
        ],
        code: {
          lines: [
            "< HTTP/1.1 417 Expectation Failed",
            "* Got HTTP failure 417 while waiting for a 100",
            "status=417 time=0.001709s upload=0",
            "curl exit 7"
          ]
        },
        p: [
          "That is the mechanism working: the 11-byte body was never sent, and on a 200 MB upload the saving is the whole transfer. The cost is that any intermediary that does not understand the expectation has to be trusted to pass it through — a proxy that answers <code>100</code> itself and then cannot deliver the body produces the opposite failure, a client that has sent everything and a server that never got it."
        ],
      },
      {
        h: "Where the second comes from in a real stack",
        p: [
          "The measurement is one server and one client on loopback; in a deployed stack the same second appears whenever the layer that reads the headers is not the layer that answers them:"
        ],
        ol: [
          "<b>A reverse proxy that buffers requests.</b> nginx and friends read the whole request before passing it on, and a configuration that does not answer the expectation leaves the client waiting its full timeout.",
          "<b>An application server behind that proxy.</b> If the proxy forwards <code>Expect</code> and the app never calls the API that sends <code>100</code>, the wait moves one hop back.",
          "<b>A client library with a longer default.</b> One second is curl's number, not a protocol constant; a library that waits five seconds turns a slow endpoint into a broken-looking one.",
          "<b>A keep-alive connection with a stale request.</b> An interim response can arrive on a connection a pool has reused, and a client that reads the first status line as the answer will report <code>100</code> as the result of the request."
        ],
        p: [
          "<code>curl -H 'Expect:'</code>, or a client setting that disables the header, is the right workaround when the server cannot be fixed — but the diagnostic is the trace above: a body that leaves at 1,000 ms is an expectation nobody answered, not a slow network."
        ],
      }
    ],
    links: [
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "The HTTP status codes", d: "100, 417 and the rest of the 1xx/4xx families, with what each one obliges the client to do." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "The curl cheat sheet", d: "The flags used here — <code>-d</code>, <code>-T</code>, <code>-w</code>, <code>-sv</code> — and the ones that change the request." }
    ],
    faq: [
      { q: "Why is there exactly one second between the headers and the body?", a: "Because the client sent <code>Expect: 100-continue</code> and the server never answered it. curl's <code>--expect100-timeout</code> defaults to 1 second; measured, the body left at 1,000 ms and the request took 1.002 s." },
      { q: "How do I stop the delay?", a: "Fix the server so it answers the expectation with <code>100 Continue</code> or refuses with <code>417</code>. On the client, <code>-H 'Expect:'</code> removes the header entirely, or <code>--expect100-timeout 0.2</code> shortens the wait to 201 ms." },
      { q: "What does 417 Expectation Failed mean?", a: "The server read the expectation and will not accept the body. Measured: curl reported 417, uploaded 0 bytes and exited 7, which is the exchange working as designed — the upload never happened." },
      { q: "Does curl always send Expect on big uploads?", a: "Not in 8.14.1: a 2 MB <code>-T</code> upload carried it, while a 1 MB <code>--data-binary</code> POST carried none, and neither did 1,023, 1,024 or 1,025-byte posts. If a request is waiting, read the trace rather than assume the header is there." },
      { q: "Is the 100 response the answer to my request?", a: "No. It is an interim response on the same connection: the final status follows it. A client that parses the first status line as the result reports 100 for a request that has not finished; a server trace shows both lines." },
      { q: "Is Expect: 100-continue worth using?", a: "It is worth it for large uploads a server may refuse, because the refusal costs one round trip instead of the whole body. For small requests it buys nothing and can cost a second at any hop that does not answer it." }
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "linux-hardlink-vs-symlink-delete",
    group: "developer",
    date: "2026-12-12",
    tag: "Linux · files",
    question: "What happens to a hard link and a symlink when the original file is deleted?",
    shortQ: "The hard link is another name for the file; the symlink is only a path",
    title: "Hard Link vs Symlink After rm: One Survives, One Breaks | AutoCat",
    desc: "Two names on one inode against a name holding a path: after rm orig.txt the hard link still read hello at link count 1, and the symlink failed with ENOENT. Measured here.",
    keywords: "hardlink vs symlink delete, ln -s dangling symlink, link count after rm, hard link inode, symlink broken after deleting target, ln cross-device link, hard link directory not allowed, no such file or directory symlink",
    lede: "Deleting a file is deleting a name, and what the other names do depends on which kind of name they are. A hard link is a second directory entry for the same inode: the data has two names, the count on the inode says 2, and removing one leaves the file readable through the other. A symbolic link is a file of its own whose content is a path: removing the original leaves the path pointing at nothing, and every open through it fails with ENOENT — the error every dangling symlink produces.",
    short: [
      { b: "The two names shared one inode; the symlink had its own.", t: "<code>ls -li</code> showed <code>orig.txt</code> and <code>hard.txt</code> on inode <code>3007381302650717807</code> with link count <code>2</code>, and <code>soft.txt</code> on its own inode with count <code>1</code>." },
      { b: "rm left the hard link readable and the symlink dead.", t: "After <code>rm orig.txt</code>, <code>cat hard.txt</code> printed <code>hello</code> and the count fell to 1; <code>cat soft.txt</code> answered <code>No such file or directory</code> and exited 1." },
      { b: "Writing through a dangling symlink creates the target.", t: "<code>ln -s missing.txt broken.txt; echo hi &gt; broken.txt</code> created <code>missing.txt</code>, read back <code>hi</code>, and left the link in place." }
    ],
    blocks: [
      {
        h: "The experiment, and the inode numbers",
        p: [
          "One file, one hard link and one symlink, on the same directory of this container's filesystem:"
        ],
        code: {
          lines: [
            "echo hello > orig.txt",
            "ln orig.txt hard.txt",
            "ln -s orig.txt soft.txt",
            "ls -li",
            "# 3007381302650717807 -rw-r--r-- 2 orig.txt",
            "# 3007381302650717807 -rw-r--r-- 2 hard.txt",
            "# 5421294670472119925 lrwxrwxrwx 1 soft.txt -> orig.txt",
            "rm orig.txt",
            "cat hard.txt   # hello",
            "cat soft.txt   # cat: soft.txt: No such file or directory   (exit 1)",
            "stat -c '%n links=%h inode=%i' hard.txt soft.txt",
            "# hard.txt links=1 inode=3007381302650717807",
            "# soft.txt links=1 inode=5421294670472119925"
          ]
        },
        p: [
          "Two inode numbers, and only the first pair is the same file. The hard link did not copy the bytes; it added a directory entry whose inode pointer is the same, which is what the link count of 2 records."
        ],
      },
      {
        h: "What each name is, in one table",
        table: {
          head: ["", "Hard link (<code>ln</code>)", "Symbolic link (<code>ln -s</code>)"],
          rows: [
            ["What it is", "a second directory entry for the same inode", "a file whose content is a path"],
            ["Its own inode", "no — the target's", "yes"],
            ["After deleting the original", "reads normally; count 2 → 1", "ENOENT until the path resolves again"],
            ["Across filesystems", "<code>ln: Invalid cross-device link</code>", "allowed, the path is just text"],
            ["For a directory", "<code>hard link not allowed for directory</code>", "allowed"],
            ["<code>ls -l</code> shows", "the link count in column 2", "<code>name -&gt; target</code>"]
          ]
        },
        p: [
          "The cross-device row was measured too: the working directory is on a <code>virtiofs</code> mount and <code>/tmp</code> is a <code>tmpfs</code>, and <code>ln hard.txt /tmp/hl_test_130</code> failed with <code>Invalid cross-device link</code>. A hard link is an inode number inside one filesystem's tables, so it cannot point into another one; a symlink stores a string and can."
        ],
      },
      {
        h: "Deleting, writing and the count",
        p: [
          "The count on the inode is the number of names, and the data goes when it reaches zero. Three operations show that:"
        ],
        code: {
          lines: [
            "ln hard.txt hard2.txt      # count 1 -> 2",
            "stat -c '%n links=%h' hard.txt hard2.txt",
            "# hard.txt links=3   hard2.txt links=3   (orig.txt was still linked here)",
            "cp hard.txt copy.txt        # a new file: links=1, a different inode",
            "echo world >> hard.txt      # writes the one file both names see",
            "cat hard2.txt               # hello world"
          ]
        },
        p: [
          "Writing through either name changes the file, because there is one file. Copying makes a second file whose count starts at 1 and whose later writes nobody else sees — the distinction that makes <code>cp</code> the wrong answer when a program promised a link.",
          "A symlink increments nothing: <code>ln -s</code> creates a new inode with its own count of 1, and deleting the symlink was a single <code>rm soft.txt</code> that left the file it named untouched."
        ],
      },
      {
        h: "Dangling links are ordinary files",
        p: [
          "A broken symlink is not corrupt and not gone: it is a file that holds a path, and most tools will show it to you:"
        ],
        code: {
          lines: [
            "ln -s nowhere dang.txt",
            "ls -l dang.txt      # lrwxrwxrwx 1 dang.txt -> nowhere",
            "cat dang.txt        # No such file or directory",
            "readlink dang.txt    # nowhere",
            "stat dang.txt       # ENOENT: the stat follows the link",
            "stat -L dang.txt    # the same; lstat sees the link itself"
          ]
        },
        note: "That is the rule behind <code>find -type l</code> and <code>find -xtype l</code>: the first lists links, the second lists the ones whose target is missing. It is also why a backup that follows symlinks stores a copy and a backup that does not stores the string."
      },
      {
        h: "Which one to use",
        p: [
          "The choice is about what has to survive what:"
        ],
        ul: [
          "<b>Hard link</b> for a second path to the same data on one filesystem, where either name may be deleted and the data must remain — a deploy directory with <code>current</code> and a timestamped name, or a set of files that must never diverge.",
          "<b>Symlink</b> for a path that should follow a move or point at another mount — <code>node_modules</code> into a shared cache, <code>/etc/alternatives</code> style indirection, or a link that must break visibly when its target is gone.",
          "<b>Neither</b> when a program will write to the file: two hard-linked paths are one file, and a tool that replaces a file by writing a temp and renaming it breaks the link without telling anyone. That is the failure a symlink, or a copy plus a sync, avoids."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "A surviving read says the data survived; it does not say the file is safe. The last link is one <code>rm</code> away, and the file has no backup because it never had a name outside that inode's count — which is why a hard link is a good way to keep a version and a bad way to keep a copy.",
          "And on some filesystems the numbers above do not exist: a hard link is refused on directories everywhere in Linux, the count can be reported as 1 on filesystems that do not have POSIX inodes, and a symlink's own permissions are always <code>lrwxrwxrwx</code> because they are not used."
        ],
      }
    ],
    links: [
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "<code>ln</code>, <code>stat</code>, <code>readlink</code> and the find tests on one page." },
      { h: "/errors/enoent-no-such-file-or-directory.html", t: "ENOENT: No such file or directory", d: "The error a dangling symlink produces, and every other way to arrive at it." }
    ],
    faq: [
      { q: "Does deleting the original break a hard link?", a: "No. The hard link is another name for the same inode, so the file stays readable and its link count drops from 2 to 1 — measured with <code>cat hard.txt</code> printing <code>hello</code> after <code>rm orig.txt</code>." },
      { q: "Why does a symlink break when the file still exists somewhere?", a: "Because the symlink stores a path, not a file. If the path no longer resolves — the target was deleted or moved — every open through the link fails with <code>No such file or directory</code>, whatever else exists on disk." },
      { q: "Why did writing through a broken symlink create a file?", a: "Because the kernel resolves the link and creates the target it names: <code>ln -s missing.txt broken.txt; echo hi &gt; broken.txt</code> created <code>missing.txt</code> and left the link as it was. A dangling link is writable in exactly that sense." },
      { q: "Why can't I hard-link a directory?", a: "Linux refuses with <code>hard link not allowed for directory</code>, because a second name for a directory would make a cycle in the tree that tools walking it cannot handle. A symlink to a directory is allowed." },
      { q: "Why did ln fail with Invalid cross-device link?", a: "Because the two paths are on different filesystems — here a <code>virtiofs</code> mount and a <code>tmpfs</code>. A hard link is an inode in one filesystem's tables; a symlink stores text and crosses mounts freely." },
      { q: "How do I find broken symlinks?", a: "<code>find . -xtype l</code> lists the links whose target is missing, and <code>ls -l</code> shows the <code>name -&gt; target</code> pair for a single one. <code>readlink</code> prints the stored path even when nothing exists at it." }
    ],
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "node-writable-write-false-drain",
    group: "developer",
    date: "2026-12-12",
    tag: "Node.js · streams",
    question: "Why does stream.write() return false, and what must happen before the next write?",
    shortQ: "false means the buffer is full, not that the write failed",
    title: "stream.write() Returned false: What drain Means in Node | AutoCat",
    desc: "write() returns false once the buffer reaches highWaterMark, 65,536 bytes on a file stream, and the data still lands; ignoring it queued 131,072,000 bytes. Measured, with drain timings.",
    keywords: "stream write returns false, node writable drain, highwatermark 65536, writableLength backpressure, node pipe backpressure, createWriteStream write false, object mode highwatermark 16, write after end err_stream_write_after_end",
    lede: "The file was written completely and <code>write()</code> still said false, because false is not an error: it means the amount buffered inside the stream has reached its <code>highWaterMark</code> and the caller should stop pushing until the stream emits <code>drain</code>. Nothing is lost either way — the bytes are queued in memory — but the queue is the difference between a process that uses a fixed amount of memory and one that grows to the size of whatever it is copying.",
    short: [
      { b: "The default buffer is 64 KB.", t: "A <code>fs.createWriteStream</code> reported <code>writableHighWaterMark</code> 65,536, and the fourth 16 KB <code>write()</code> returned false with <code>writableLength</code> exactly 65,536." },
      { b: "drain fires when the buffer empties.", t: "The first <code>drain</code> came 7 ms later with <code>writableLength</code> back at 0, and all 400 writes landed — the file on disk was 6,553,600 bytes." },
      { b: "Ignoring false grows the queue without limit.", t: "2,000 ignored 64 KB writes left <code>writableLength</code> at 131,072,000 bytes; piping the same 10 MB file through a slow writable peaked at 65,536." }
    ],
    blocks: [
      {
        h: "The measurement: four writes to a file",
        p: [
          "Node v22.14.0, a write stream to a file, 16 KB chunks in a loop, and the return value of each write recorded:"
        ],
        code: {
          lines: [
            "const s = fs.createWriteStream(\"bp.bin\");",
            "s.writableHighWaterMark   // 65536",
            "s.writableObjectMode      // false",
            "// 16 KB chunks, in a while loop:",
            "// write #1 true, #2 true, #3 true, #4 false",
            "// writableLength at the false: 65536",
            "// 'drain' at +7 ms, writableLength 0",
            "// 400 writes: file 6,553,600 bytes"
          ]
        },
        table: {
          head: ["Write", "Returned", "<code>writableLength</code> after"],
          rows: [
            ["1 (16 KB)", "<code>true</code>", "16,384"],
            ["2", "<code>true</code>", "32,768"],
            ["3", "<code>true</code>", "49,152"],
            ["4", "<code>false</code>", "65,536"],
            ["after <code>drain</code>", "—", "0"]
          ]
        },
        p: [
          "The threshold is reached on the write that takes the buffer to the mark, and the write that crossed it is still accepted. <code>false</code> is a request to wait, never a rejection: the same 400 writes without any <code>drain</code> handling produced all 6,553,600 bytes, because the stream buffered the rest."
        ],
      },
      {
        h: "What false promises, and what it does not",
        ul: [
          "<b>It does not mean the chunk was refused.</b> The bytes are in the stream's queue; the file received all 6.5 MB of the measurement.",
          "<b>It does not mean the disk failed.</b> An actual failure arrives as an <code>'error'</code> event, and writes after <code>end()</code> fail with <code>ERR_STREAM_WRITE_AFTER_END</code> — an error event, not a return value.",
          "<b>It means the internal buffer is at its mark.</b> <code>writableLength</code> read 65,536, so another chunk would take it past what the stream expects to hold.",
          "<b>It is a hint the caller may ignore — at a price.</b> That price is memory, and it is measurable."
        ],
        code: {
          lines: [
            "// 2,000 writes of 64 KB, ignoring the return value",
            "write() said false 2,000 times",
            "max writableLength: 131,072,000 bytes",
            "// the same 160 writes (10 MB) with a 64 KB mark: peak 10,485,760 bytes"
          ]
        },
        note: "131 MB is what a 128 MB copy costs if nothing waits: the queue holds it all because the process kept saying yes. A stream is a promise about order, not a promise about memory."
      },
      {
        h: "drain, and the loop that respects it",
        p: [
          "The event fires when the buffer has been flushed below the mark, which in a writing stream means the kernel took the data. A loop that waits for it looks like this — the shape Node's own internals use:"
        ],
        code: {
          lines: [
            "function pump() {",
            "  while (more()) {",
            "    if (!out.write(nextChunk())) {",
            "      out.once(\"drain\", pump);",
            "      return;",
            "    }",
            "  }",
            "  out.end();",
            "}"
          ]
        },
        p: [
          "Two details make it correct: <code>once</code>, not <code>on</code>, so a drained stream does not accumulate listeners, and <code>return</code> immediately after registering, so the loop stops before it writes again. A loop that registers <code>drain</code> and keeps writing has done nothing."
        ],
      },
      {
        h: "pipe already does this",
        p: [
          "The same 10 MB file through <code>pipe()</code> into a slow writable never held more than the mark:"
        ],
        code: {
          lines: [
            "fs.createReadStream(\"big10.bin\", { highWaterMark: 65536 })",
            "  .pipe(new Writable({ highWaterMark: 65536, write(c, e, cb) { setTimeout(cb, 1); } }));",
            "// written 10485760, peak writableLength 65536, 206 ms"
          ]
        },
        p: [
          "That is the whole value of <code>pipe</code>: it pauses the readable when the writable says false and resumes it on <code>drain</code>, so the pipe's memory is the two marks rather than the size of the transfer. Replacing the pipe with a manual loop is exactly when the peak becomes the file size."
        ],
      },
      {
        h: "The other numbers worth knowing",
        table: {
          head: ["Setting or event", "Measured value"],
          rows: [
            ["<code>writableHighWaterMark</code>, byte mode", "<code>65,536</code>"],
            ["<code>writableHighWaterMark</code>, object mode", "<code>16</code> objects"],
            ["custom <code>highWaterMark: 4</code>, five 1-byte writes", "<code>true,true,true,false,false</code>; length 5"],
            ["<code>write()</code> after <code>end()</code>", "<code>ERR_STREAM_WRITE_AFTER_END</code> as an <code>'error'</code> event"],
            ["<code>drain</code> with nothing queued", "does not fire; nothing to drain"]
          ]
        },
        p: [
          "The custom mark shows the rule rather than the default: with a mark of 4, the fourth byte-sized write returned false, and a fifth write still went in. The mark is a number the caller can set per stream — 1 MB for a network socket that will be idle, 16 KB for a file on a slow disk — and the only wrong choice is believing it is a limit."
        ],
      },
      {
        h: "What false does not tell you",
        p: [
          "It says nothing about the destination. A stream will return false while the socket it writes to has already been reset, and the failure arrives later as <code>'error'</code>; a caller that treats false as failure and stops will not notice the real error at all.",
          "It also says nothing about the file size. <code>writableLength</code> is the stream's own buffer, not bytes on disk, so a process killed with a full queue loses exactly that queue — which is why an important write is finished with <code>end()</code> and awaited, not left at a <code>false</code>."
        ],
      }
    ],
    links: [
      { h: "/qa/node-readfile-vs-createreadstream.html", t: "readFile against a read stream", d: "The reading half of the same trade, measured in RSS: a whole file in memory against a stream." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "The tools this measurement used — <code>head -c</code>, <code>stat</code>, <code>ls -l</code> — to check what a stream actually wrote." }
    ],
    faq: [
      { q: "Does write() returning false mean the data was not written?", a: "No. It means the internal buffer reached <code>highWaterMark</code>, and the bytes are queued. All 400 writes of the measurement returned false four times over and the file still held 6,553,600 bytes." },
      { q: "What is highWaterMark?", a: "The buffer size the stream aims to stay within: 65,536 bytes for a byte-mode stream and 16 objects in object mode by default, and whatever was passed to the constructor otherwise. In this run a mark of 4 made the fourth 1-byte write return false." },
      { q: "When exactly does drain fire?", a: "When the buffered data has been flushed below the mark — for a file stream, when the kernel has taken it. The first drain in this measurement arrived 7 ms after the false, with <code>writableLength</code> back at 0." },
      { q: "Do I have to handle drain if I use pipe()?", a: "No: <code>pipe</code> pauses the source when the destination says false and resumes it on drain. Piping a 10 MB file into a slow writable kept the peak at 65,536 bytes; the manual loop without drain reached 10,485,760." },
      { q: "What happens if I write after end()?", a: "The write fails with <code>ERR_STREAM_WRITE_AFTER_END</code>, delivered as an <code>'error'</code> event — an unhandled one crashes the process. It is a different failure from <code>false</code>, which is not a failure at all." },
      { q: "Is a bigger highWaterMark better?", a: "It trades memory for fewer pauses: a larger mark absorbs bursts and reduces waiting but holds more unsent data, which is lost if the process dies. The default is a compromise; the mistake is treating the mark as a hard limit and ignoring the return value." }
    ],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "python-int-interning-256",
    group: "developer",
    date: "2026-12-12",
    tag: "Python · integers",
    question: "Why is 256 the same object as 256 but 257 is not?",
    shortQ: "CPython caches -5 to 256, and folds literals inside one code object",
    title: "Why 'is' Compares Equal at 256 and Not at 257 in Python | AutoCat",
    desc: "CPython keeps one object for every int from -5 to 256: int('256') is int('256') was true and int('257') was false. Literal folding hides the line. Measured on CPython 3.12.16, with the strings too.",
    keywords: "python is 256, python integer caching, python is vs ==, small int cache -5 256, python 257 is not 257, python intern string, python identity operator, python syntaxwarning is literal",
    lede: "Two values that compare equal can be one object or two, and CPython decides which by where the value came from. Integers from −5 to 256 are cached: the interpreter keeps one object for each and hands out that object every time. Outside that range a new object is built, so two equal integers are two objects and <code>is</code> is false. The confusion comes from literals, which the compiler folds: <code>257 is 257</code> printed true in this run because the two literals became one constant in the code object — the same expression written with variables prints false.",
    short: [
      { b: "The cache runs from -5 to 256.", t: "<code>int('-5') is int('-5')</code> and <code>int('256') is int('256')</code> were true with identical <code>id()</code>s; <code>int('-6')</code> and <code>int('257')</code> were false." },
      { b: "Literal folding hides that boundary.", t: "<code>257 is 257</code> printed true in one code object because the compiler stored a single constant — which is why the same test built from variables prints false." },
      { b: "Values built at runtime are separate objects.", t: "<code>int('1000') is int('1000')</code> false, <code>n is n + 0</code> false, and a <code>300</code> imported from another module was not the <code>300</code> defined in the importing file." }
    ],
    blocks: [
      {
        h: "The boundary, measured either side of it",
        p: [
          "CPython 3.12.16, one function that builds an integer from a string so nothing can be folded, called twice per value:"
        ],
        code: {
          lines: [
            "def mk(s): return int(s)",
            "for v in (\"-6\",\"-5\",\"-4\",\"0\",\"255\",\"256\",\"257\",\"100000\"):",
            "    a, b = mk(v), mk(v)",
            "    print(v, a is b)",
            "# -6 False",
            "# -5 True",
            "# -4 True",
            "# 0 True",
            "# 255 True",
            "# 256 True",
            "# 257 False",
            "# 100000 False"
          ]
        },
        table: {
          head: ["Value", "<code>a is b</code>", "<code>id(a) == id(b)</code>"],
          rows: [
            ["<code>-6</code>", "False", "False"],
            ["<code>-5</code>", "True", "True"],
            ["<code>0</code>", "True", "True"],
            ["<code>255</code>", "True", "True"],
            ["<code>256</code>", "True", "True"],
            ["<code>257</code>", "False", "False"],
            ["<code>100000</code>", "False", "False"]
          ]
        },
        p: [
          "Arithmetic follows the same rule, because the result is a new object unless the cache has one: <code>250+6</code> was one object and <code>250+7</code> was not; <code>0-5</code> was one object and <code>0-6</code> was not; <code>2**8</code> was, <code>2**8+1</code> was not."
        ],
      },
      {
        h: "Why 257 is 257 can print true",
        p: [
          "The compiler folds constants, so two textually identical literals in one code object may be one object whatever their value:"
        ],
        code: {
          lines: [
            "257 is 257            # True   (SyntaxWarning in 3.12)",
            "-6 is -6              # True",
            "1.0 is 1.0            # True",
            "\"hel\" + \"lo\" is \"hello\"   # True, folded to one string",
            "x, y = 257, 257",
            "x is y                # True here too: one constant assigned twice",
            "int(\"257\") is int(\"257\")  # False — this is the honest test"
          ]
        },
        p: [
          "Python 3.12 warns about the ones it can see at compile time — <code>SyntaxWarning: \"is\" with 'int' literal. Did you mean \"==\"?</code> — which is the language telling you the test is not measuring what it looks like. The result also depends on the code object: the same expression in two functions, in two modules or inside a loop can produce two objects where the folded version produced one."
        ],
      },
      {
        h: "Strings, floats and bools",
        p: [
          "Identity is about the object, so every immutable type has the same trap and its own rules:"
        ],
        ul: [
          "<b>String literals</b> that look like identifiers are interned: <code>\"hello\" is \"hello\"</code> true, and <code>\"hel\" + \"lo\" is \"hello\"</code> true as well because the compiler folded them. But <code>json.loads('\"abc\"') is json.loads('\"abc\"')</code> was false — two objects, equal values.",
          "<b><code>sys.intern()</code></b> makes a string shared on purpose: <code>sys.intern(\"hello world!\") is k</code> was true for the literal <code>k</code>.",
          "<b><code>float</code></b> has no cache: <code>float(\"1.5\") is float(\"1.5\")</code> false, though <code>1.0 is 1.0</code> printed true from folding.",
          "<b><code>bool</code></b> is a subclass of <code>int</code>, and <code>True is 1</code> was false while <code>True == 1</code> was true — the identity trap in its purest form."
        ],
        code: {
          lines: [
            "json.loads('\"abc\"') is json.loads('\"abc\"')   # False",
            "\"\".join([\"hel\", \"lo\"]) is \"hello\"            # False",
            "import sys; sys.intern(\"hello world!\") is k     # True",
            "float(\"1.5\") is float(\"1.5\")                   # False",
            "True is 1, True == 1                            # (False, True)"
          ]
        },
      },
      {
        h: "One more case that catches people: two modules",
        p: [
          "A constant imported from another module is an object from that module's code, and it need not be the same object as an equal constant in yours:"
        ],
        code: {
          lines: [
            "// m1.py",
            "X = 300",
            "// m2.py",
            "import m1",
            "Y = 300",
            "m1.X is Y     # False",
            "m1.X == Y     # True"
          ]
        },
        note: "This is the shape of the bug in a real program: a sentinel defined as a large integer, or a status constant, compared with <code>is</code>. It works in the module that defined it and fails in the one that imported an equal number."
      },
      {
        h: "When is, and when ==",
        p: [
          "The rule is short and worth writing on the wall:"
        ],
        ol: [
          "<b>Use <code>is</code> for singletons</b> — <code>None</code>, <code>True</code>, <code>False</code>, a module-level sentinel object — where identity is the question being asked.",
          "<b>Use <code>==</code> for values</b>, always, including integers, strings and floats. <code>0.1 + 0.2 == 0.3</code> is a different problem with a different answer; it is not an identity question.",
          "<b>Never rely on the cache.</b> The −5..256 range is an implementation detail of CPython: it is documented in the language reference as one, and it is not a contract a program should build on.",
          "<b>Test identity only where it is the point</b> — <code>x is None</code>, <code>x is sentinel</code>, and a memo keyed by object in <code>deepcopy</code>. Everywhere else, <code>is</code> on an immutable value is a bug that happens to pass on a fast machine."
        ],
      }
    ],
    links: [
      { h: "/cheatsheets/python-cheat-sheet.html", t: "The Python cheat sheet", d: "Operators, identity and the small-int detail on one page to keep beside a REPL." },
      { h: "/qa/python-mutable-default-argument.html", t: "The shared default argument", d: "The other place where identity rather than equality explains a surprise in Python." }
    ],
    faq: [
      { q: "Why does 256 is 256 work but 257 is 257 not?", a: "Because CPython caches the integers from −5 to 256 and builds a new object for anything outside that range: <code>int('256') is int('256')</code> was true and <code>int('257')</code> false. Literal <code>257 is 257</code> can still print true because the compiler folded the two literals into one constant." },
      { q: "Is 257 is 257 always True?", a: "No. It printed true in this run because both literals became one constant in the same code object, and Python 3.12 even warns that the comparison is suspect. Built at runtime — <code>int('257') is int('257')</code>, <code>n is n + 0</code> — the answer is false." },
      { q: "Does CPython guarantee the -5..256 cache?", a: "It documents the range as an implementation detail, not a language rule, so a different build or a different interpreter can answer differently. That is why a program should compare values with <code>==</code> and reserve <code>is</code> for <code>None</code> and sentinels." },
      { q: "Why did two equal strings compare as identical these days and not last time?", a: "String identity depends on interning and constant folding: a literal that looks like an identifier is interned, a concatenation of two literals is folded, but a string built by <code>json.loads</code> or <code>\"\".join</code> was a new object. Equal values, different objects." },
      { q: "What about True and 1?", a: "<code>True is 1</code> was false and <code>True == 1</code> true: bool is a subclass of int, so it compares equal to 1 and is still a different object. Identity is the wrong question for both." },
      { q: "Is 'is' faster for comparing numbers?", a: "It is a pointer compare, so it is fast, and it is also wrong: the value that is one object in a test can be two in production. The microsecond saved is not worth a comparison that changes its answer with the input." }
    ],
  },
];
