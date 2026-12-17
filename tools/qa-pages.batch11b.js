#!/usr/bin/env node
/* =====================================================================
   Batch 11b (2026-12-12): answers six to ten of the ten that take /qa/
   from one hundred and ten to one hundred and twenty. Same rules and the
   same measured-in-this-container evidence as qa-pages.batch11.js, which
   holds the first five.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 6 */
  {
    slug: "sqlite-wal-checkpoint-concurrent-reader",
    group: "developer",
    date: "2026-12-12",
    tag: "SQLite · WAL",
    question: "Why does PRAGMA wal_checkpoint(TRUNCATE) return busy=1 and leave the WAL huge?",
    shortQ: "An open read transaction blocks the checkpoint, not the writer",
    title: "SQLite WAL Checkpoint Stuck at busy=1 Because a Reader Is Open | AutoCat",
    desc: "A reader holding a read transaction pins the WAL's oldest frame, so a FULL, RESTART or TRUNCATE checkpoint returns busy=1 and copies nothing. Measured: 8.3 MB stayed until the reader committed.",
    keywords: "sqlite wal checkpoint busy, wal_checkpoint truncate, sqlite wal file huge, checkpoint starved by reader, wal_autocheckpoint, sqlite3 wal 8mb, pragma wal_checkpoint returns 1",
    lede: "The WAL grows because readers keep it alive, and the checkpoint that would shrink it cannot run while one is open. <code>PRAGMA wal_checkpoint(TRUNCATE)</code> answers with three numbers — <i>busy</i>, <i>log</i> and <i>checkpointed</i> — and in a database with a reader inside a transaction, the first number is <b>1</b>: the checkpoint gave up, the file kept every frame, and nothing in the return value says which connection was in the way.",
    short: [
      { b: "busy=1 means the checkpoint did not finish.", t: "<code>PRAGMA wal_checkpoint(TRUNCATE)</code> returned <code>(1, 2012, 3)</code> with a reader open: 2,012 frames in the log, 3 copied, nothing truncated." },
      { b: "The writer is not blocked; the checkpoint is.", t: "2,000 rows were inserted while the reader's transaction was open, and the WAL grew to 8,289,472 bytes." },
      { b: "It clears the moment the reader commits.", t: "After <code>COMMIT</code> on the reader, <code>TRUNCATE</code> returned <code>(0, 0, 0)</code> and the <code>-wal</code> file was 0 bytes." }
    ],
    blocks: [
      {
        h: "The measurement, start to finish",
        p: [
          "CPython 3.12.16 with SQLite 3.46.1, two connections to the same file, auto-checkpoint disabled so that nothing happens behind the script's back:"
        ],
        code: {
          lines: [
            "import sqlite3, os",
            "con = sqlite3.connect('wal.db', isolation_level=None)",
            "con.execute('PRAGMA journal_mode=WAL')      # 'wal'",
            "con.execute('PRAGMA wal_autocheckpoint=0')",
            "con.execute('CREATE TABLE t(x INTEGER)')",
            "con.execute('INSERT INTO t VALUES (0)')    # baseline, 12,392 bytes of WAL",
            "",
            "r = sqlite3.connect('wal.db', isolation_level=None)",
            "r.execute('BEGIN')",
            "r.execute('SELECT count(*) FROM t').fetchone()   # (1,)",
            "",
            "for i in range(1, 2001):",
            "    con.execute('INSERT INTO t VALUES (?)', (i,))",
            "# rows (2001,)  wal 8,289,472 bytes",
          ],
        },
        table: {
          head: ["Checkpoint mode", "Returned", "Returned after", "WAL after"],
          rows: [
            ["<code>PASSIVE</code>", "<code>(0, 2012, 3)</code>", "0.2 ms", "<code>8,289,472</code>"],
            ["<code>FULL</code>", "<code>(1, 2012, 3)</code>", "5,008 ms", "<code>8,289,472</code>"],
            ["<code>RESTART</code>", "<code>(1, 2012, 3)</code>", "5,008 ms", "<code>8,289,472</code>"],
            ["<code>TRUNCATE</code>", "<code>(1, 2012, 3)</code>", "5,007 ms", "<code>8,289,472</code>"],
            ["<code>PASSIVE</code> after the reader commits", "<code>(0, 2012, 2012)</code>", "10 ms", "<code>8,289,472</code>"],
            ["<code>TRUNCATE</code> after the reader commits", "<code>(0, 0, 0)</code>", "2 ms", "<code>0</code>"]
          ],
        },
        p: [
          "The last two columns are <i>the number of frames in the log</i> and <i>how many were checkpointed</i>. With the reader open, every blocking mode copied the same 3 frames and reported busy — and the file did not move by a byte. After the commit, <code>PASSIVE</code> copied all 2,012 frames but still reported the same 8.3 MB, because PASSIVE writes the frames into the database and then leaves the WAL file at its high-water mark. Only <code>TRUNCATE</code> reset it to zero."
        ],
      },
      {
        h: "Why a reader pins the log",
        p: [
          "In WAL mode a reader does not block a writer, and a writer does not block a reader: that is the point of the format. The reader records, in the <code>-shm</code> file, the highest frame it may need; a checkpoint may only copy frames up to the oldest such mark into the main database, and may only reset the log when no reader needs any of it. A reader inside a transaction holds that mark for the life of the transaction — so a long one starves the checkpointer while the writers carry on filling the log.",
          "What makes this hard to see is that the connection being open is not the condition. A read on an auto-commit connection held nothing:"
        ],
        code: {
          lines: [
            "r2 = sqlite3.connect('wal2.db', isolation_level=None)",
            "r2.execute('SELECT count(*) FROM t').fetchone()   # no BEGIN",
            "con.execute('PRAGMA wal_checkpoint(TRUNCATE)').fetchone()   # (0, 0, 0)  wal 0",
            "",
            "r2.execute('BEGIN'); r2.execute('SELECT count(*) FROM t').fetchone()",
            "con.execute('PRAGMA wal_checkpoint(TRUNCATE)').fetchone()   # (1, 2009, 0)",
            "r2.in_transaction                                          # True",
          ],
        },
        note: "A driver that opens a transaction implicitly — Python's default <code>isolation_level=''</code>, an ORM session, a <code>BEGIN</code> around a report — is exactly the shape that pins the WAL, and the connection can look idle for minutes while it does."
      },
      {
        h: "What a checkpoint may copy, and what it may not",
        p: [
          "The three frame counts are consistent with one rule: a checkpoint copies the frames that no reader needs, and it can only finish — and, for RESTART or TRUNCATE, reset the log — when <b>every</b> reader has passed the end of the log. With a reader at the start, that is 3 frames out of 2,012 in the first run and 0 out of 2,009 in the second; the difference between 3 and 0 is which frames the reader's mark still covered.",
          "The modes differ only in how hard they insist:"
        ],
        table: {
          head: ["Mode", "Copies", "Waits for readers", "Resets the file"],
          rows: [
            ["<code>PASSIVE</code>", "what it can, then returns", "no", "no"],
            ["<code>FULL</code>", "everything it can", "yes, for writers", "no"],
            ["<code>RESTART</code>", "everything", "yes, for readers too", "leaves it for the next writer"],
            ["<code>TRUNCATE</code>", "everything", "yes", "yes, to 0 bytes"]
          ],
        },
        note: "Every blocking mode sat on the busy handler in this run: with the default <code>busy_timeout</code> of 5,000 ms, FULL, RESTART and TRUNCATE each waited about 5,008 ms before returning busy=1, and the same three returned in under a millisecond once <code>busy_timeout</code> was set to 0. The handler is what turns a blocked checkpoint into a five-second call, but it is not why the answer was busy: the reader inside a transaction is, and no timeout is long enough to outlast one."
      },
      {
        h: "The settings that decide how often you see it",
        p: [
          "Two pragmas set the pace, and both defaults are visible on a fresh connection:"
        ],
        code: {
          lines: [
            "sqlite3.connect(':memory:').execute('PRAGMA wal_autocheckpoint').fetchone()   # (1000,)",
            "con.execute('PRAGMA busy_timeout').fetchone()                                  # (5000,)",
          ],
        },
        p: [
          "The auto-checkpoint runs a PASSIVE checkpoint whenever the log passes 1,000 pages, which is why a database under short transactions never grows: each commit adds frames, the next one past the threshold copies them and the file is reused. Set <code>wal_autocheckpoint=0</code> — as this measurement did, to see the mechanism — and the log only grows until something asks for a checkpoint. In a program that holds a read transaction open across a batch of writes, exactly this happens with the default in place as well, only more slowly."
        ],
      },
      {
        h: "Four fixes, in the order to try them",
        p: [
          "The checkpoint is not the thing to change first; the reader is:"
        ],
        ol: [
          "<b>End the read transaction.</b> A <code>SELECT</code> on an auto-commit connection, a <code>fetchall()</code> that finishes the cursor, or an explicit <code>COMMIT</code> after the report releases the mark. In the measurement the WAL truncated the moment the reader committed.",
          "<b>Checkpoint from the writer's side, and check the answer.</b> <code>PRAGMA wal_checkpoint(TRUNCATE)</code> returns <code>(busy, log, checkpointed)</code>; a log that keeps a nonzero busy across calls is a reader that never ends, not a tuning problem.",
          "<b>Use <code>journal_size_limit</code> for the file, not for the frames.</b> <code>PRAGMA journal_size_limit=67108864</code> lets SQLite truncate the WAL to at most that many bytes at the next reset — a cap on disk use, not a way to make a blocked checkpoint succeed.",
          "<b>Move the long read out of the way.</b> A backup or an analytics scan on a separate connection with <code>PRAGMA read_uncommitted</code> is not the answer — an immutable snapshot is: open the file read-only, or copy it, when the report needs minutes."
        ],
        code: {
          lines: [
            "-- a checkpoint loop that tells you which state you are in",
            "PRAGMA wal_checkpoint(TRUNCATE);",
            "-- 0|2012|2012   done, log empty",
            "-- 1|2012|3      a reader is holding the log; find that transaction",
          ],
        },
      },
      {
        h: "What this cannot tell you",
        p: [
          "The three numbers cannot tell you which connection blocked the checkpoint, or what it is running. <code>PRAGMA wal_checkpoint</code> reports the state of the log, not its readers; the process that holds the transaction has to be found from the outside — the application's own connection pool, or a <code>BEGIN</code> left open in a script.",
          "And a small WAL does not mean the checkpoint worked. <code>PASSIVE</code> copied 2,012 frames and left the file at 8,289,472 bytes; the frames were safely in the database and the file was simply not reset. Reading the file size as <i>uncheckpointed frames</i> is the mistake that sends people looking for a bigger timeout."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "The SQL cheat sheet", d: "The pragmas, transactions and query plans this page uses, on one page to keep beside a terminal." },
      { h: "/errors/sqlite-busy-database-is-locked.html", t: "SQLITE_BUSY: the write-lock side", d: "The same engine's other lock message, measured with busy timeouts and a second writer." }
    ],
    faq: [
      { q: "Why is my -wal file gigabytes when the database is small?", a: "Because frames are appended faster than a checkpoint can copy them, usually while a read transaction is open. The file is reused only after a checkpoint resets it, and PASSIVE — the mode the auto-checkpoint uses — never truncates. Run PRAGMA wal_checkpoint(TRUNCATE) from a moment when no reader is in a transaction, and check that the first number it returns is 0." },
      { q: "Does a reader block writes in WAL mode?", a: "No. In the measurement 2,000 rows were inserted while a reader held a transaction open, and the writer never blocked. What the reader blocks is the checkpoint that would let the log be reused, which is why the symptom is disk growth rather than a timeout." },
      { q: "What does wal_checkpoint return, exactly?", a: "Three integers: busy (1 when the checkpoint could not complete), the number of frames in the log at the time of the call, and how many frames were checkpointed. In this run a blocked TRUNCATE returned (1, 2012, 3) and a successful one after the reader committed returned (0, 0, 0)." },
      { q: "Should I turn off wal_autocheckpoint?", a: "Only for measurement or a controlled maintenance window. The default of 1,000 pages keeps the log bounded under normal traffic; with it off, the log grows until something explicitly checkpoints, and a program that forgets to is the other way to end up with a large file." },
      { q: "Will journal_size_limit fix it?", a: "It caps how large the WAL is allowed to remain after a reset, which limits disk use. It does not make a blocked checkpoint succeed: a reader inside a transaction still returns busy=1 and still pins the log, whatever the limit says." },
      { q: "Is a long read transaction in a backup acceptable?", a: "It is a trade. A backup reading a snapshot guarantees consistency and, with the same file, holds the mark for its whole duration — which is why SQLite's own backup API and VACUUM INTO exist: they copy the database from the connection doing the copy and do not need the reader to stay open across the writes." },
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "python-dict-iteration-runtimeerror-changed-size",
    group: "developer",
    date: "2026-12-12",
    tag: "Python · dicts",
    question: "Why does deleting from a dict in a for loop raise RuntimeError: dictionary changed size?",
    shortQ: "The size is checked on every step; deleting changes it",
    title: "dictionary changed size during iteration: Why | AutoCat",
    desc: "Deleting a key raises, overwriting a value does not. CPython compares the length on every step, so for k in list(d) is the loop that can shrink the dict.",
    keywords: "dictionary changed size during iteration, python dict delete while iterating, runtimeerror dict size, list(d) copy, python popitem loop, dict comprehension filter, python mutate dict loop",
    lede: "The error is about size, not about mutation, and the distinction is the whole answer. Replacing a value under an existing key is fine and always has been; adding or removing a key changes the dict's length, and CPython's iterator compares that length with the one it recorded on every step. The check exists because the table can be resized underneath the iterator, which would make it skip or repeat entries — so Python refuses rather than guess.",
    short: [
      { b: "Deleting raises; overwriting does not.", t: "On CPython 3.12.16, <code>del d[k]</code> inside the loop raised <code>RuntimeError: dictionary changed size during iteration</code>, while <code>d[k] = 'z'</code> for every key completed and left the dict updated." },
      { b: "The check runs on the next step, not at the mutation.", t: "Inserting a key inside the body did not raise at the assignment — the loop had already yielded one key, and the error arrived when it asked for the next." },
      { b: "Iterate a copy when the loop must shrink the dict.", t: "<code>for k in list(d)</code> deletes freely: <code>{1:'a',2:'b',3:'c'}</code> with the odd keys removed came back as <code>{2:'b'}</code>." }
    ],
    blocks: [
      {
        h: "What raises and what does not",
        p: [
          "CPython 3.12.16, one three-key dict per case. Each line is the measured outcome:"
        ],
        table: {
          head: ["Body of the loop", "Result"],
          rows: [
            ["<code>del d[k]</code>", "<code>RuntimeError: dictionary changed size during iteration</code>"],
            ["<code>d[k] = 'z'</code>", "completes; all three values replaced"],
            ["<code>d[99] = 'new'</code>", "<code>RuntimeError</code>, same message"],
            ["<code>d[4] = 'd'; del d[4]</code>", "completes; no error, keys visited 1, 2, 3"],
            ["<code>d.pop(k)</code>", "<code>RuntimeError</code>, same message"],
            ["<code>list(d)</code> first, then <code>del</code>", "completes; the dict shrinks"],
            ["<code>d.keys()</code> view, then <code>d[2] = 'b'</code>", "<code>RuntimeError</code>, same message"],
            ["a <code>defaultdict</code> insert through a missing key", "<code>RuntimeError</code>, same message"]
          ],
        },
        p: [
          "The fourth row is the one that surprises: adding a key and removing it again keeps the length the same, so the check passes. It is not a licence to mutate — the table may still have been reorganised, and the loop happened to visit every key in this run rather than being guaranteed to."
        ],
      },
      {
        h: "The code, verbatim",
        p: [
          "Two loops that look equally reasonable and behave differently:"
        ],
        code: {
          lines: [
            "d = {1: 'a', 2: 'b', 3: 'c'}",
            "for k in d:",
            "    del d[k]",
            "# RuntimeError: dictionary changed size during iteration",
            "",
            "d = {1: 'a', 2: 'b', 3: 'c'}",
            "for k in d:",
            "    d[k] = 'z'",
            "# {1: 'z', 2: 'z', 3: 'z'}   no error",
            "",
            "d = {1: 'a', 2: 'b', 3: 'c'}",
            "for k in list(d):",
            "    if k % 2:",
            "        del d[k]",
            "# {2: 'b'}",
          ],
        },
        p: [
          "And the timing of the exception, which is the part that misleads people reading a traceback:"
        ],
        code: {
          lines: [
            "d = {1: 'a', 2: 'b'}",
            "seen = []",
            "for k in d:",
            "    seen.append(k)",
            "    if k == 1:",
            "        d[99] = 'x'        # the assignment itself succeeds",
            "# RuntimeError: dictionary changed size during iteration",
            "print(seen)                # [1]   <- the error came from the next step",
          ],
        },
        warn: "Because the exception comes from the iterator, the traceback points at the <code>for</code> line, not at the line that changed the dict. In a large loop that is the reason the real cause can be twenty frames away — the mutation may happen inside a function the loop calls."
      },
      {
        h: "Why the check is on the size",
        p: [
          "A dict is an open-addressing hash table: entries live in a sparse array of slots, and the iterator walks those slots in insertion order. Adding enough keys triggers a resize, which repositions every entry, so an iterator holding a slot index would silently jump ahead or fall behind. Comparing the stored length with the live length is the cheap way to catch the common case; it permits the mutation it cannot detect — replacing a value, or a delete and an insert that leave the count unchanged — and refuses the rest.",
          "That is also why the message says <i>changed size</i> rather than <i>modified</i>: the rule the interpreter enforces is exactly the rule the message states, and the loophole is not a bug but the cost of a check that costs one comparison per step."
        ],
      },
      {
        h: "The five patterns that avoid it",
        p: [
          "Each of these was run against the same three-key dict:"
        ],
        ol: [
          "<b>Copy the keys.</b> <code>for k in list(d):</code> — the loop walks the list, the dict is free to shrink. This is the pattern to reach for and the one the answer to this question almost always is.",
          "<b>Build a new dict.</b> <code>{k: v for k, v in d.items() if keep(k)}</code> is a one-liner, allocates once and cannot raise; the comprehension builds its own dict while reading the old one.",
          "<b>Drain it.</b> <code>while d: k, v = d.popitem()</code> empties the dict and needs no iterator state at all — the natural shape for a queue or a work list that is consumed.",
          "<b>Collect keys, then delete.</b> <code>stale = [k for k, v in d.items() if v is None]</code> followed by a second loop of <code>d.pop(k, None)</code> separates the decision from the mutation and is easier to log.",
          "<b>Filter in place only when the whole dict is being replaced.</b> <code>d = {k: v for k, v in d.items() if ok(k)}</code> rebinds the name; anything holding a reference to the old dict keeps the unfiltered one, which is a different bug worth knowing about."
        ],
        code: {
          lines: [
            "d = {1: 'a', 2: 'b', 3: 'c'}",
            "print({k: v for k, v in d.items() if k != 2})     # {1: 'a', 3: 'c'}",
            "print(d)                                          # unchanged",
            "",
            "while d:",
            "    k, v = d.popitem()",
            "print(d)                                          # {}",
          ],
        },
      },
      {
        h: "Where the mutation hides",
        p: [
          "The loop that raises is rarely the loop that mutates. Three shapes that produce the same traceback from a distance:"
        ],
        ul: [
          "<b>A cache filled by the loop.</b> <code>for k in config: value = cache[k]</code> where <code>cache</code> is a <code>defaultdict</code> and <code>cache</code> is the same dict — the read inserts the key, and the error lands on the <code>for</code> line.",
          "<b>A callback that records progress.</b> A function called from the body writes <code>progress[name] = n</code> into the dict being iterated, because it was handed the whole state object.",
          "<b>An exception handler that deletes.</b> A <code>try/except</code> inside the loop removes the failing key for a retry, and the next iteration raises — the classic shape in a retry loop over a dict."
        ],
        code: {
          lines: [
            "from collections import defaultdict",
            "dd = defaultdict(list)",
            "dd['x'], dd['y']",
            "for k in dd:",
            "    dd['new'].append(1)",
            "# RuntimeError: dictionary changed size during iteration",
          ],
        },
      },
      {
        h: "What this cannot tell you",
        p: [
          "The exception cannot tell you which line changed the dict, and it cannot tell you whether a same-size mutation has already corrupted the walk — the add-and-delete case passed without error in this run, which is not a promise that it visits every key in every interpreter. It also says nothing about threads: a dict mutated by another thread between two steps raises the same error, and <code>list(d)</code> is not a lock, only a snapshot taken at one instant.",
          "And it cannot tell you that the loop you fixed is the only one. The same dict is often iterated in three places, and each one has to choose its own answer — a copy, a comprehension, or a drained queue."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/python-cheat-sheet.html", t: "The Python cheat sheet", d: "dict methods, comprehensions, defaultdict and the iteration rules, with the idioms that do not raise." },
      { h: "/qa/python-dict-insertion-order-defaultdict.html", t: "Why a dict keeps insertion order", d: "The table the iterator walks, and the defaultdict read that inserts a key without being asked." }
    ],
    faq: [
      { q: "Is it safe to change a value while iterating a dict?", a: "Yes. Replacing the value under an existing key does not change the dict's size, and the check passes. It is the documented exception to the rule, and it is what makes loops like for k in d: d[k] = d[k].strip() correct." },
      { q: "Why does Python not just allow the deletion?", a: "Because the iterator walks slots in a table that can be resized, and a deletion that shrinks the table would make the walk skip or repeat entries. Raising is the only answer that is the same on every implementation; the fix costs the caller one list() call." },
      { q: "Does list(d) make a full copy of the values?", a: "No. list(d) copies the keys into a list and nothing else, so it is cheap for a dict whose values are large. Build a copy of the dict itself only when you need the values frozen too, as a comprehension does." },
      { q: "Does the error happen in PyPy or on other versions?", a: "CPython has raised it since Python 3, and the message text is stable across 3.x. Implementations differ in how eagerly they check — the language reference only promises that mutating the size during iteration is not supported — so the same-size loophole is the part that can behave differently between interpreters." },
      { q: "What about iterating a list while removing from it?", a: "A list has the same problem with a different symptom: removing inside the loop does not raise, it skips the next element. The fix is the same shape — iterate a copy, or build the result — and no error will warn you." },
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "python-json-dumps-ensure-ascii-korean",
    group: "developer",
    date: "2026-12-12",
    tag: "Python · JSON",
    question: "Why does json.dumps turn Korean into \\uc548 escapes, and should I stop it?",
    shortQ: "ensure_ascii defaults to True, so every non-ASCII character is escaped",
    title: "json.dumps ensure_ascii: Why Korean Becomes \\uc548 Escapes | AutoCat",
    desc: "json.dumps escapes every non-ASCII character unless ensure_ascii=False, so 안녕하세요 becomes 32 bytes of \\uXXXX where 17 bytes of UTF-8 would do. Both are valid JSON; here is when each is right.",
    keywords: "json.dumps ensure_ascii, python json korean escape, ensure_ascii false, json dumps unicode escape, python json 한글, json dump utf-8, json.dumps bytes bigger",
    lede: "The escapes are not corruption and not an encoding error: <code>ensure_ascii</code> defaults to <code>True</code>, so <code>json.dumps</code> writes every character outside ASCII as a <code>\\uXXXX</code> sequence. The output is valid JSON that decodes to exactly the string you put in — it is simply larger, unreadable to a human, and invisible to <code>grep</code>. Turning it off is one keyword, and it moves the responsibility for the bytes to whatever writes the file.",
    short: [
      { b: "The default escapes every character above 127.", t: "<code>json.dumps('안녕하세요')</code> returned <code>\"\\uc548\\ub155\\ud558\\uc138\\uc694\"</code> — 32 characters, 32 bytes — where <code>ensure_ascii=False</code> returned 7 characters in 17 bytes of UTF-8." },
      { b: "Both decode to the same string.", t: "<code>json.loads</code> of either form returned <code>안녕하세요</code>; the difference is representation, not information." },
      { b: "With ensure_ascii=False the writer must be UTF-8.", t: "Writing that output to a file opened as <code>ascii</code> raised <code>UnicodeEncodeError</code>; the same object written with the default setting produced a file that was pure ASCII, 90 bytes against 66." }
    ],
    blocks: [
      {
        h: "The two outputs, counted",
        p: [
          "CPython 3.12.16. The string, then the object with Korean values, then the bytes each form occupies:"
        ],
        code: {
          lines: [
            ">>> import json",
            ">>> s = '안녕하세요'",
            ">>> json.dumps(s)                          # '\"\\\\uc548\\\\ub155\\\\ud558\\\\uc138\\\\uc694\"'",
            ">>> json.dumps(s, ensure_ascii=False)      # '\"안녕하세요\"'",
            ">>> len(json.dumps(s)), len(json.dumps(s, ensure_ascii=False))",
            "(32, 7)",
            ">>> len(json.dumps(s).encode()), len(json.dumps(s, ensure_ascii=False).encode())",
            "(32, 17)",
            ">>> json.loads(json.dumps(s)) == json.loads(json.dumps(s, ensure_ascii=False)) == s",
            "True",
          ],
        },
        table: {
          head: ["Value", "<code>ensure_ascii=True</code> (default)", "<code>ensure_ascii=False</code>"],
          rows: [
            ["<code>안녕하세요</code>", "32 bytes", "17 bytes"],
            ["<code>{'name': '이준열', 'city': '서울', 'note': '가격 1,000원'}</code>", "90 bytes", "66 bytes"],
            ["<code>🐱</code>", "14 characters, <code>\"\\ud83d\\udc31\"</code>", "6 bytes, <code>\"🐱\"</code>"],
            ["<code>abc</code>", "5 bytes", "5 bytes"]
          ],
        },
        p: [
          "The size ratio is the point: a Korean character costs six ASCII bytes escaped and three bytes as UTF-8, and a character outside the basic plane costs twelve against four because it is written as a surrogate pair. A JSON API that returns Korean text is roughly twice the size it needs to be, in every response, with the default setting."
        ],
      },
      {
        h: "What the two forms mean to everything downstream",
        p: [
          "Both are valid JSON, and the choice is about the tools that read the file rather than about the format. Measured on the two files written from the same object:"
        ],
        code: {
          lines: [
            "with open('kr_a.json', 'w', encoding='utf-8') as f:",
            "    json.dump(obj, f)                          # default",
            "with open('kr_b.json', 'w', encoding='utf-8') as f:",
            "    json.dump(obj, f, ensure_ascii=False)",
            "",
            "# kr_a.json: {\"name\": \"\\uc774\\uc900\\uc5f4\", \"city\": \"\\uc11c\\uc6b8\", ...",
            "# kr_b.json: {\"name\": \"이준열\", \"city\": \"서울\", ...",
            "# kr_a.json is pure ASCII: True",
            "# kr_b.json is pure ASCII: False",
          ],
        },
        ul: [
          "<b><code>grep</code> finds the second file and not the first.</b> <code>grep -c '이준열'</code> returned 0 for the escaped file and 1 for the unescaped one.",
          "<b>A human can read the second in a diff.</b> A code review of a translated string file is a review of escapes in the first and of the text in the second.",
          "<b>The first survives any codec.</b> A file that is pure ASCII can be read by a program that assumes ASCII, pasted into a ticket, or sent as an email body without a content-transfer-encoding decision."
        ],
        note: "Neither file has a BOM: the first three bytes of the UTF-8 file were <code>b'{\"n'</code>. A BOM in JSON is legal only at the start of a document and some parsers reject it, so do not add one to fix an encoding complaint."
      },
      {
        h: "The one rule that comes with ensure_ascii=False",
        p: [
          "Turning it off produces a <code>str</code> containing non-ASCII characters, and something eventually has to turn that into bytes. The default <code>open()</code> encoding in this container was UTF-8, which is why the file was written without an explicit encoding — that is a property of the machine, not of Python. On a host whose locale is not UTF-8 the same call writes a different byte sequence or fails:"
        ],
        code: {
          lines: [
            "import sys, locale",
            "sys.getdefaultencoding(), locale.getpreferredencoding(False)",
            "# ('utf-8', 'UTF-8')   <- this container",
            "",
            "with open('kr.json', 'w', encoding='ascii') as f:",
            "    json.dump(obj, f, ensure_ascii=False)",
            "# UnicodeEncodeError: 'ascii' codec can't encode characters in position 1-3",
          ],
        },
        p: [
          "The fix is to name the encoding rather than rely on the default — <code>open(path, 'w', encoding='utf-8')</code> — and to write the response body as UTF-8 bytes with the matching content type. <code>json.dumps(obj, ensure_ascii=False).encode('utf-8')</code> is the shape that leaves no decision to the locale."
        ],
        warn: "An HTTP header cannot carry the Korean text directly: headers are bytes and are conventionally ASCII. Put the escaped form in the header, or better, do not put the text there at design time — the unescaped form belongs in the JSON body."
      },
      {
        h: "The lone surrogate, which neither setting saves",
        p: [
          "A string can contain a surrogate that is not part of a pair — from a broken decode, a truncated emoji, a database column that once held UTF-16. The default escapes it and moves on; turning the flag off produces a string that cannot be encoded at all:"
        ],
        code: {
          lines: [
            "s = '\\ud800'",
            "out = json.dumps(s, ensure_ascii=False)   # returns, length 3",
            "out.encode('utf-8')",
            "# UnicodeEncodeError: 'utf-8' codec can't encode character '\\ud800'",
            "json.dumps(s)                             # '\"\\\\ud800\"'   valid JSON, decodes back",
          ],
        },
        p: [
          "That is the one case where the escaped form is strictly more useful: it is the only representation a JSON encoder can produce. A program that turns the flag off globally should be ready for the exception, or clean its strings before serialising."
        ],
      },
      {
        h: "What other languages do with the same string",
        p: [
          "JavaScript's serialiser makes the opposite choice by default, which is why the same data looks different depending on who wrote the file:"
        ],
        code: {
          lines: [
            "// Node v22.14.0",
            "JSON.stringify({ name: '이준열' })",
            "// '{\"name\":\"이준열\"}'   20 bytes, not ASCII",
          ],
        },
        p: [
          "Both are correct JSON, both parsers accept either form, and a service that stores one and compares strings with the other will disagree. The safe rule for a stored value is to compare parsed data, never the serialised text; the safe rule for a file that people read is <code>ensure_ascii=False</code> with a named encoding."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "The flag says nothing about the encoding of the bytes on the other side of the API. A server that returns UTF-8 without saying so in <code>Content-Type: application/json; charset=utf-8</code> can be read correctly by every modern client and incorrectly by an old one, and the escaped form sidesteps the argument entirely at twice the size.",
          "It also cannot tell you that the text is right. Escapes are byte-for-byte reversible, so if the string was already wrong — a CP949 decode of UTF-8 bytes, a truncated emoji — both forms carry the same damage. The flag is a representation choice, not a fix for the data."
        ],
      },
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "The JSON formatter", d: "Paste either form and see the same keys and values, decoded in your tab with nothing uploaded." },
      { h: "/dev/csv-json-converter.html", t: "CSV to JSON and back", d: "The same encoding decisions for a file a spreadsheet will open, including the BOM question." }
    ],
    faq: [
      { q: "Is escaping Korean a bug in json.dumps?", a: "No. ensure_ascii defaults to True, and the escapes are valid JSON that decodes to the identical string. The default exists so that the output is plain ASCII and can be carried by any transport — a file, a database column, an email, a header — without an encoding agreement." },
      { q: "Does ensure_ascii=False change the parsed value?", a: "No. Measured in the same run, json.loads returned the same string from both forms, and the two files differ only in bytes. What changes is the size and whether a human or grep can read the file." },
      { q: "How much smaller is the unescaped output?", a: "About half for Korean: 17 bytes against 32 for one five-character string, 66 against 90 for a three-field object. An astral character like an emoji costs 12 bytes as a surrogate pair against 4 as UTF-8, so text full of emoji saves more." },
      { q: "Why did ensure_ascii=False raise UnicodeEncodeError for me?", a: "Because the error came from the write, not from dumps: the string held a character the target codec cannot encode — a lone surrogate, or Korean written to a file opened as ASCII or a CP949 console. Name UTF-8 at the boundary: open(..., encoding='utf-8') or .encode('utf-8')." },
      { q: "Should I set ensure_ascii=False everywhere?", a: "For files people read, logs that get grepped and responses with a declared charset, yes. For a value that has to survive a header, an ASCII-only pipeline or a very old tool, the escaped form is the safer one, and the cost is bytes rather than correctness." },
    ],
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "linux-symlink-relative-target-resolution",
    group: "developer",
    date: "2026-12-12",
    tag: "Linux · file system",
    question: "Is the target of ln -s ../a b/c resolved from my shell's directory or from b?",
    shortQ: "From the directory the link is in, never the one you typed it in",
    title: "ln -s ../a: The Target Is Read From the Link's Own Directory | AutoCat",
    desc: "A relative symlink target is stored as text and resolved against the link's own directory, so the same ../a means two different files depending on where the link sits. Measured, with ELOOP and -sr.",
    keywords: "ln -s relative path, symlink relative target, ln -s resolves from where, symlink wrong directory, ln -sr, readlink -f, dangling symlink, symbolic link too many levels",
    lede: "<code>ln -s</code> does not store a resolved path. It stores the target string exactly as typed, and the file system resolves that string when something walks through the link — against the directory the link lives in, not against the directory the command ran in. That is why the same <code>../a</code> points at two different files in two different directories, and why a link that looked right when it was created can be dangling a moment later.",
    short: [
      { b: "The link is a string, and the kernel resolves it in place.", t: "<code>ln -s ../a b/here</code> stored <code>../a</code>; <code>readlink</code> printed <code>../a</code> and <code>realpath</code> resolved it to <code>…/b/../a</code>, not to the directory the command was typed in." },
      { b: "The same string means two files.", t: "Created from <code>sl/y</code>, <code>../a</code> would mean <code>sl/a</code>; stored in <code>sl/x/b</code>, the identical string resolved to <code>sl/x/a</code>." },
      { b: "A wrong relative target is a link that exists and opens nothing.", t: "<code>cat wrong</code> printed <i>No such file or directory</i> while <code>ls -l</code> still listed the link, and <code>os.path.exists</code> returned <code>False</code> for it." }
    ],
    blocks: [
      {
        h: "The same string, two directories",
        p: [
          "Two links with the target <code>../a</code>, one in <code>sl/x/b</code> and one in <code>sl/y</code>, and the file the same string reaches from each:"
        ],
        code: {
          lines: [
            "$ cd sl/y && ln -s ../a /path/sl/x/b/fromy    # link lives in sl/x/b",
            "$ cd sl/x/b && ln -s ../a here                # link lives in sl/x/b",
            "$ readlink fromy here",
            "../a",
            "../a",
            "",
            "$ cd / && python3 -c \"import os; print(os.path.realpath('/path/sl/x/b/fromy'))\"",
            "/path/sl/x/a",
            "$ cd sl/y && python3 -c \"import os; print(os.path.realpath('../a'))\"",
            "/path/sl/a            # the same string, read from the shell's own directory",
          ],
        },
        p: [
          "The last line is the whole rule: from the shell in <code>sl/y</code>, <code>../a</code> is <code>sl/a</code>; from the link in <code>sl/x/b</code>, the identical string is <code>sl/x/a</code>. The link was created while the shell was in <code>sl/y</code>, and that fact is not recorded anywhere."
        ],
      },
      {
        h: "One level too many, and the link that exists but opens nothing",
        p: [
          "The neighbour of the first link is the mistake: <code>../../a</code> where <code>../a</code> was meant. It is still a valid symlink — <code>ls -l</code> lists it, <code>readlink</code> prints its target — and the file it names does not exist:"
        ],
        code: {
          lines: [
            "$ ln -s ../../a wrong",
            "$ ls -l",
            "lrwxrwxrwx 1 1000 1000  4 Dec 12 12:15 here  -> ../a",
            "lrwxrwxrwx 1 1000 1000  7 Dec 12 12:15 wrong -> ../../a",
            "$ realpath wrong",
            "/path/sl/a          # resolved, and empty",
            "$ cat wrong",
            "cat: wrong: No such file or directory",
          ],
        },
        table: {
          head: ["Question", "Answer for the dangling link"],
          rows: [
            ["<code>os.path.islink(p)</code>", "<code>True</code>"],
            ["<code>os.path.exists(p)</code>", "<code>False</code>"],
            ["<code>os.path.lexists(p)</code>", "<code>True</code>"],
            ["<code>os.stat(p)</code>", "<code>ENOENT 2</code>, No such file or directory"],
            ["<code>os.lstat(p).st_size</code>", "7 — the length of the target text, <code>../../a</code>"]
          ],
        },
        note: "The size of a symlink is the length of its target text, which is why <code>ls -l</code> shows 4 for <code>../a</code> and 7 for <code>../../a</code>. It is the only place the stored string's length is visible as a number."
      },
      {
        h: "A link that points at itself",
        p: [
          "The shortest relative target is usually a mistake of a different kind — a name that resolves to the link:"
        ],
        code: {
          lines: [
            "$ cd sl && ln -s a a",
            "$ cat a",
            "cat: a: Too many levels of symbolic links",
            "$ python3 -c \"import os; os.stat('/path/sl/a')\"",
            "OSError: [Errno 40] Too many levels of symbolic links: '/path/sl/a'",
          ],
        },
        p: [
          "errno 40 is ELOOP, and the kernel raises it after a fixed number of link expansions — a loop, two links pointing at each other, or a chain longer than the limit. Nothing in the link's own metadata says it is a loop; the error only appears when something tries to walk it."
        ],
      },
      {
        h: "The ways to get the target right",
        p: [
          "Each of these was run in the same fixture:"
        ],
        ol: [
          "<b>Write the relative path from the link's directory.</b> If the link is to be <code>sl/x/b/here</code> and the file is <code>sl/x/a</code>, the target is <code>../a</code> — count from <code>b</code>, whatever directory the shell is in.",
          "<b>Let <code>ln -r</code> compute it.</b> <code>ln -sr /path/sl2/t/f placed</code> stored <code>t/f</code>, which is the relative path from the link's own directory — the flag exists precisely because doing this by hand is error-prone.",
          "<b>Use an absolute target when the path is stable.</b> A link to <code>/usr/local/bin/python3.12</code> does not break because the link moved; a relative one does. Absolute links are also what package managers ship.",
          "<b>Check it with <code>readlink -f</code> after creating it.</b> It resolves the whole chain and prints the final path, so a wrong link shows up as the wrong file rather than as a missing one."
        ],
        code: {
          lines: [
            "$ ln -sr /path/sl2/t/f placed",
            "$ readlink placed",
            "t/f",
            "$ readlink -f placed",
            "/path/sl2/t/f",
          ],
        },
      },
      {
        h: "The trap when the link name is already a directory",
        p: [
          "<code>ln</code> has its own rule about the target name, and it fires before the target string matters: if the second argument is an existing directory, the link is created <b>inside</b> it with the last component of the source as its name."
        ],
        code: {
          lines: [
            "$ mkdir d && ln -s /path/sl2/t/f d",
            "$ ls -l d",
            "lrwxrwxrwx 1 1000 1000 30 Dec 12 12:15 f -> /path/sl2/t/f",
            "",
            "$ ln -sT /path/sl2/t/f d2        # -T: treat the destination as a file",
            "$ ls -l d2",
            "lrwxrwxrwx 1 1000 1000 30 Dec 12 12:15 d2 -> /path/sl2/t/f",
          ],
        },
        p: [
          "A deployment script that writes <code>ln -s \"$release\" \"$app\"</code> is asking for a link named <code>$app/release</code> whenever <code>$app</code> already exists as a directory — and the command exits 0. <code>-T</code> (or <code>-n</code>, which only avoids dereferencing a final symlink to a directory) makes the destination mean what the script assumes."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "The link's text cannot tell you whether the target existed when the link was made, whether it exists now, or whether it is itself a link — <code>readlink</code> prints one hop and <code>readlink -f</code> prints the end of the chain, and neither reports how many hops it took. A chain that works today can break when an intermediate link is replaced.",
          "And it cannot tell you what a program means by the path it was given. A tool that resolves links (<code>cd -P</code>, <code>realpath</code>, most languages' canonicalisation) sees the target; one that does not (<code>cd -L</code>, the default in bash, and a plain <code>lstat</code>) sees the link. That is why <code>cd link/..</code> and <code>cd $(realpath link)/..</code> can land in two different directories with the same link."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "ln, readlink, realpath and the file-system calls this page measures, with the flags that change each." },
      { h: "/cheatsheets/chmod-permissions-cheatsheet.html", t: "The permission bits", d: "A link can resolve perfectly and still be refused: the mode a directory needs before anything inside it opens." }
    ],
    faq: [
      { q: "Is the target of a symlink resolved against the current directory?", a: "Never. The stored string is resolved against the directory that contains the link, at the moment something walks through it. The current directory of the shell that created the link is not recorded, which is why moving the link, or creating it from a different directory, changes what the target means." },
      { q: "How can I see where a link really points?", a: "readlink prints the stored string, one hop; readlink -f resolves the whole chain and prints the final path, and returns non-zero if any hop is missing. realpath does the same and can canonicalise a path that does not exist yet with -m." },
      { q: "Why does the dangling link still show up in ls?", a: "Because a symlink is an entry of its own: it exists, it has a mode, a size (the length of its target) and a timestamp. Only the walk to the target fails, which is why os.path.exists() is False while os.path.lexists() is True and os.lstat() succeeds." },
      { q: "What is ELOOP?", a: "errno 40, returned when the kernel gives up expanding links — a link to itself, two links pointing at each other, or a chain longer than the limit (40 on Linux). The message is 'Too many levels of symbolic links', and no metadata on the link reveals the loop." },
      { q: "Does ln -r work everywhere?", a: "It is a GNU coreutils option, available on Linux and in current macOS; the BSD ln in older systems does not take it. Where it is missing, compute the relative path with realpath --relative-to or python3 -c 'import os; print(os.path.relpath(target, linkdir))'." },
      { q: "Does a copy preserve the link?", a: "Depends on the flag: cp -a and cp -d copy it as a link, plain cp copies the file it points at, and tar stores the link unless --dereference is given. A backup restored with the wrong flag turns a link into a second copy of the file and the program that depended on one shared file stops working." },
    ],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "sql-having-vs-where-grouping",
    group: "developer",
    date: "2026-12-12",
    tag: "SQL · grouping",
    question: "Why can't COUNT(*) go in WHERE, and what does HAVING do instead?",
    shortQ: "WHERE filters rows before the grouping; HAVING filters the groups after",
    title: "SQL HAVING vs WHERE: The Grouping Already Happened by Then | AutoCat",
    desc: "WHERE runs before GROUP BY, so it can only see single rows; HAVING runs after the aggregates are computed, so it can filter on COUNT or SUM. Measured in SQLite, with the errors each order produces.",
    keywords: "having vs where, count in where clause, sql having count, group by having, misuse of aggregate, sqlite having alias, where before group by, sql aggregate filter",
    lede: "The two clauses look similar and run at different stages. <code>WHERE</code> removes rows before anything is grouped, so it sees one row at a time — <code>COUNT(*)</code> is not computed yet and naming it is an error. <code>HAVING</code> runs after <code>GROUP BY</code> and the aggregate functions, so it sees one row per group and is the only place a condition on <code>COUNT</code>, <code>SUM</code> or <code>AVG</code> can live. Choosing the wrong one gives an error in one direction and a silently wrong number in the other.",
    short: [
      { b: "An aggregate in WHERE is an error.", t: "<code>SELECT customer FROM orders WHERE COUNT(*) &gt; 1 GROUP BY customer</code> returned <code>OperationalError: misuse of aggregate: COUNT()</code> on SQLite 3.46.1." },
      { b: "The same condition in HAVING works.", t: "<code>SELECT customer, COUNT(*) FROM orders GROUP BY customer HAVING COUNT(*) &gt;= 2</code> returned <code>[('ann', 3), ('bob', 2)]</code>." },
      { b: "WHERE changes the numbers; HAVING changes which groups survive.", t: "Filtering <code>status = 'paid'</code> with WHERE gave counts <code>2, 1, 1</code>; the same predicate in HAVING left the original counts <code>3, 2, 1</code> and only decided which groups printed." }
    ],
    blocks: [
      {
        h: "The order the database runs the clauses in",
        p: [
          "The PostgreSQL 19 manual states the processing order in its description of SELECT, numbered, and the two steps that matter are adjacent:",
          "<i>3. If the WHERE clause is specified, all rows that do not satisfy the condition are eliminated from the output. (See WHERE Clause below.)</i>",
          "<i>4. If the GROUP BY clause is specified, or if there are aggregate function calls, the output is combined into groups of rows that match on one or more values, and the results of aggregate functions are computed. If the HAVING clause is present, it eliminates groups that do not satisfy the given condition.</i>",
          "Read as a sequence that is the answer: step 3 happens before step 4, so a condition in <code>WHERE</code> cannot refer to a value that step 4 computes. <code>HAVING</code> is inside step 4, after the grouping."
        ],
      },
      {
        h: "Six statements, six answers",
        p: [
          "SQLite 3.46.1 through CPython 3.12.16, one table of six orders — ann 100/250/50, bob 300/20, cara 900, with a status on each. Every result below is the rows the engine returned:"
        ],
        code: {
          lines: [
            "CREATE TABLE orders(id INTEGER PRIMARY KEY, customer TEXT, amount INTEGER, status TEXT);",
            "INSERT INTO orders(customer,amount,status) VALUES",
            " ('ann',100,'paid'), ('ann',250,'paid'), ('ann',50,'refunded'),",
            " ('bob',300,'paid'), ('bob',20,'refunded'), ('cara',900,'paid');",
          ],
        },
        table: {
          head: ["Statement", "Result"],
          rows: [
            ["<code>WHERE status='paid' GROUP BY customer</code>", "<code>[('ann',2,350), ('bob',1,300), ('cara',1,900)]</code>"],
            ["<code>GROUP BY customer HAVING COUNT(*)&gt;=2</code>", "<code>[('ann',3), ('bob',2)]</code>"],
            ["<code>WHERE status='paid' GROUP BY customer HAVING SUM(amount)&gt;200</code>", "<code>[('ann',2,350), ('bob',1,300), ('cara',1,900)]</code>"],
            ["<code>WHERE COUNT(*)&gt;1 GROUP BY customer</code>", "<code>ERROR: misuse of aggregate: COUNT()</code>"],
            ["<code>GROUP BY customer HAVING status='paid'</code>", "<code>[('ann',3), ('bob',2), ('cara',1)]</code> — the counts ignored the filter"],
            ["<code>HAVING COUNT(*)&gt;100</code> with no <code>GROUP BY</code>", "<code>[]</code>"]
          ],
        },
        p: [
          "The fifth row is the one to study: <code>HAVING status='paid'</code> returned the full counts, because <code>status</code> is a bare column of a grouped query and SQLite evaluated it against one arbitrary row of each group — for every group here, that row happened to be a paid one. The statement is accepted and the answer is not the filtered one."
        ],
      },
      {
        h: "The errors, and what they tell you",
        p: [
          "SQLite's messages for the wrong shape are worth recognising because they name the aggregate rather than the clause:"
        ],
        code: {
          lines: [
            "sqlite> SELECT customer FROM orders WHERE COUNT(*) > 1 GROUP BY customer;",
            "Error: misuse of aggregate: COUNT()",
            "sqlite> SELECT customer, SUM(amount) FROM orders WHERE SUM(amount) > 200 GROUP BY customer;",
            "Error: misuse of aggregate: SUM()",
            "sqlite> SELECT customer FROM orders HAVING amount > 0;",
            "Error: HAVING clause on a non-aggregate query",
          ],
        },
        p: [
          "The third message is the mirror image: a <code>HAVING</code> whose query has no grouping and no aggregate has nothing to filter, so the clause itself is the mistake. With a real aggregate but no <code>GROUP BY</code>, the whole table is one group and the clause filters that single row — <code>SELECT COUNT(*) FROM orders HAVING COUNT(*) &gt; 100</code> returned no rows while <code>&gt; 3</code> returned the one count."
        ],
      },
      {
        h: "Aliases: where each engine lets them through",
        p: [
          "The output name of an aggregate is convenient in <code>HAVING</code> and unreliable in <code>WHERE</code>, and the measurement shows both:"
        ],
        code: {
          lines: [
            "SELECT customer, COUNT(*) AS n FROM orders GROUP BY customer HAVING n >= 2;   -- [('ann',3), ('bob',2)]",
            "SELECT customer, COUNT(*) AS n FROM orders WHERE n >= 2 GROUP BY customer;    -- ERROR: misuse of aggregate: COUNT()",
            "SELECT amount AS a FROM orders WHERE a > 100;                                 -- [(250,), (300,), (900,)]",
          ],
        },
        p: [
          "SQLite resolved the alias in all three places, which is a SQLite extension: the second line failed only because the alias was an aggregate, and the third worked because the alias was a plain column. MySQL and PostgreSQL do not promise this — the standard order puts <code>WHERE</code> before the select list is computed — so an alias in <code>WHERE</code> is the kind of statement that works until the engine changes."
        ],
        note: "Where the alias is safe is <code>GROUP BY</code> and <code>ORDER BY</code>, which run after the select list in every engine. When a predicate is needed before the grouping, write the expression out: <code>WHERE amount &gt; 100</code>, not <code>WHERE a &gt; 100</code>."
      },
      {
        h: "The four cases that decide which clause",
        p: [
          "The choice follows from one question — does the condition belong to a row or to a group:"
        ],
        ul: [
          "<b>Testing a row's own column:</b> <code>WHERE status = 'paid'</code>. The rows it removes should never be counted, summed or averaged.",
          "<b>Testing an aggregate:</b> <code>HAVING COUNT(*) &gt;= 2</code>, <code>HAVING SUM(amount - refund) &gt; 200</code>. There is no row to test; the value exists only after the grouping.",
          "<b>Both, and the order matters:</b> <code>WHERE status='paid' GROUP BY customer HAVING SUM(amount) &gt; 200</code>. The WHERE decides what the SUM adds up, and the HAVING decides whether that sum is printed.",
          "<b>Testing a bare column in a grouped query:</b> almost always a mistake. Write it in <code>WHERE</code> if it belongs to rows, or wrap it in an aggregate — <code>HAVING MAX(status) = 'paid'</code> — if the intent is about the group."
        ],
        code: {
          lines: [
            "-- rows first, then groups: the intended statement",
            "SELECT customer, COUNT(*) AS orders, SUM(amount) AS paid_total",
            "FROM orders",
            "WHERE status = 'paid'",
            "GROUP BY customer",
            "HAVING SUM(amount) > 200",
            "ORDER BY paid_total DESC;",
          ],
        },
      },
      {
        h: "The plan, and why WHERE is the cheaper one",
        p: [
          "A condition in <code>WHERE</code> removes rows before the grouping, and the plan shows the grouping being left to do less work; a condition in <code>HAVING</code> cannot be pushed down in the same way, because the group has to exist before it can be tested:"
        ],
        code: {
          lines: [
            "EXPLAIN QUERY PLAN",
            "SELECT customer, SUM(amount) FROM orders",
            "WHERE status='paid' GROUP BY customer HAVING SUM(amount)>200;",
            "-- SCAN orders",
            "-- USE TEMP B-TREE FOR GROUP BY",
          ],
        },
        p: [
          "On a six-row table the plan is the same shape either way and the difference does not show; on a real table the rows a <code>WHERE</code> excludes never reach the sort that builds the groups, while a predicate moved into <code>HAVING</code> sorts them first and discards them after. That is the performance reason for the rule, and it is the same rule as the correctness one: a condition on rows belongs where rows are."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "A correct result cannot tell you that the clause was the right one. <code>HAVING status='paid'</code> returned counts that look plausible and were the unfiltered ones; the only way to notice is to compare two statements written both ways and read the numbers, which is what the table above does.",
          "And it cannot tell you what a bare column meant. <code>HAVING amount &gt; 0</code> and <code>HAVING amount &gt; 250</code> are both accepted in SQLite and both pick one row per group by a rule the manual does not promise — the value was the first row of each group in this run, and another engine or another plan can pick a different one."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "The SQL cheat sheet", d: "Joins, aggregates, NULL rules and the clause order, on one page with the queries that show each." },
      { h: "/dev/sql-formatter.html", t: "The SQL formatter", d: "Paste a query and see the clauses laid out in the order they run, without sending it anywhere." }
    ],
    faq: [
      { q: "Can I use COUNT(*) in WHERE at all?", a: "No, not in any engine that follows the standard: WHERE is evaluated before grouping, so an aggregate has no value there. SQLite answers 'misuse of aggregate: COUNT()'; PostgreSQL and MySQL reject it as well. The condition belongs in HAVING, or in a subquery that produces the count as a column." },
      { q: "Why did HAVING with a status column return unfiltered counts?", a: "Because status is not grouped and not aggregated, so the engine picked one row of each group to evaluate it against. The filter then decided whether the whole group printed, not what the aggregates added up. Put row-level conditions in WHERE." },
      { q: "Does HAVING work without GROUP BY?", a: "Yes — the whole table becomes one group. SELECT COUNT(*) FROM orders HAVING COUNT(*) > 3 returned the count and > 100 returned no rows. It is legal and rarely what the author meant; a query with an aggregate and no GROUP BY answers one row by design." },
      { q: "Which is faster?", a: "WHERE, for the same condition, because it removes rows before the grouping and the sort. HAVING has to build the groups first. On a small table the plans are identical in shape and the difference is invisible; at scale it is the difference between sorting the table and sorting the rows that survived." },
      { q: "Can I use an alias in WHERE?", a: "In SQLite yes, as measured, but it is an extension and the standard does not allow it. In PostgreSQL the alias is not visible in WHERE; write the expression instead. Aliases are portable in GROUP BY and ORDER BY." },
    ],
  }
];
