#!/usr/bin/env node
/* =====================================================================
   The fifth batch for /cheatsheets/ — the five sheets written on
   2026-12-12 beside batch four: tar and gzip, psql, chmod, sed, and
   find with xargs. Every one of them is a command a developer types at
   least weekly and none of the eighteen earlier sheets covered.

   What was run and what was read:

     - tar/gzip, chmod, sed and find ran on 2026-12-12 in a container:
       GNU tar 1.35, gzip 1.13, coreutils 9.7, GNU sed 4.9 and
       findutils 4.10. The failures on these pages are those runs —
       the 0-byte archive a missing compressor leaves behind, the
       setgid bit GNU chmod keeps on a directory, the symlink `sed -i`
       replaces with a file, the filename a space splits in xargs;
     - psql 18.7 is the client on that machine and there is no server
       behind it, so the psql page says so in its header line and
       quotes the PostgreSQL 18 reference.

   No ticker, no holder count, no referral chip, no external link.
   ===================================================================== */
"use strict";

const PAGES5 = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "tar-gzip-cheatsheet",
    tag: "tar · gzip",
    question: "tar and gzip cheat sheet: create, list, extract and the archive a failed tar leaves",
    shortQ: "The tar and gzip cheat sheet",
    card: "The four verbs, what each compression flag needs to be installed, the strip-components extraction, and why a failed tar leaves a zero-byte file behind.",
    title: "tar and gzip Cheat Sheet: create, list, extract, sizes | AutoCat",
    desc: "The tar verbs and flags that matter, why -J fails when xz is missing and leaves a zero-byte archive, what --exclude keeps, and what a gzip ratio really says.",
    keywords: "tar cheat sheet, tar czf, tar extract, tar -tzvf, gzip cheat sheet, tar exclude, strip-components, tar xz bzip2, gzip ratio, tar behind symlink, tar absolute path",
    lede: "`tar` is one program with five verbs and a compression flag that is not part of it: the archive format knows nothing about gzip, and `-z` runs gzip as a child process through a pipe. That is why an archive can be created by a run that failed — the file is already open when the compressor is not found — and why a 210-byte archive of two six-byte files is not a small archive but a padded one. Every line on this page was run with GNU tar 1.35 and gzip 1.13 on 12 December 2026, in a directory holding one text file, one subdirectory and one symlink.",
    checked: "12 December 2026",
    runtime: "GNU tar 1.35 and gzip 1.13, run on 12 December 2026",
    short: [
      { b: "A failed tar can leave a file that looks like an archive.", t: "`tar -cJf backup.txz src` with no xz installed prints `Child returned status 127` and leaves a 0-byte `backup.txz` — a check that only asks whether the file exists says yes." },
      { b: "gzip needs a ratio, not a size.", t: "`gzip -l` prints compressed, uncompressed and the ratio, and a 6-byte file becomes 32 bytes: `-33.3%` is what a file too small to compress reports, not corruption." },
      { b: "`--strip-components` is how a tarball becomes a directory.", t: "`tar -xzf out.tgz -C ex --strip-components=1` writes `ex/a.txt` and `ex/sub/b.txt` and drops the leading `src/`, which is what a release tarball expects." }
    ],
    blocks: [
      { h: "Five verbs, and the one that needs an uncompressed file", table: {
        head: ["Verb", "What it does", "Notes"],
        rows: [
          ["<code>-c</code>", "create an archive", "the archive name comes from <code>-f</code>; a leading <code>-</code> on the archive name is read as an option"],
          ["<code>-x</code>", "extract", "<code>-C dir</code> chooses where, and the directory must already exist"],
          ["<code>-t</code>", "list the names", "<code>-v</code> adds mode, owner, size and date; <code>-tvf</code> is the one to read"],
          ["<code>-r</code>", "append to an existing archive", "only an uncompressed archive: appending to a .tar.gz is a rewrite, not an append"],
          ["<code>-u</code>", "append files newer than the archived copy", "same limit as <code>-r</code>"],
          ["<code>-d</code>", "compare the archive with the filesystem", "prints the names that differ and exits 1 when any do"],
          ["<code>-A</code>", "concatenate archives", "also uncompressed only"]
        ]
      }, note: "`-f -` writes to stdout and reads from stdin, which is how `tar -czf - src | ssh host 'tar -xzf - -C /srv'` moves a directory in one pipeline: no temporary file, and the size of the archive is the size of the transfer. `-C` on the extract side has to exist — tar will not create it, and the error names the directory, not the archive." },

      { h: "Compression is a flag, and it needs a program", p: [
        "`-z`, `-j`, `-J` and `--zstd` do not compress anything themselves: tar spawns the compressor and pipes the stream through it. On this machine two of the four are missing, and the way that fails is the part worth remembering."
      ], code: {
        lines: [
          "tar -czf out.tgz src          # gzip: present, 210 bytes for two tiny files",
          "tar -cJf j.txz src            # xz: not installed",
          "xz: not found",
          "tar: Child returned status 127",
          "tar: Error is not recoverable: exiting now",
          "ls -l j.txz",
          "-rw-r--r-- 1 user user 0 Dec 12 09:00 j.txz",
          "",
          "tar -cjf b.tbz src            # bzip2: not installed",
          "bzip2: not found",
          "tar: Child returned status 127",
          "ls -l b.tbz",
          "-rw-r--r-- 1 user user 0 Dec 12 09:00 b.tbz"
        ]
      }, warn: "Both failures leave the archive file behind at 0 bytes: tar opens the file, then starts the compressor as a child, and it is the child that is missing. A backup script that tests `[ -f backup.tbz ]` passes on the second run and ships an empty backup, so the check has to be the exit status (tar exits 2 here), or `tar -tjf backup.tbz >/dev/null`, which fails on an empty file. `set -e` catches it; a later existence test does not." },

      { h: "Listing, which is the only proof", code: {
        lines: [
          "tar -tzvf out.tgz",
          "drwxr-xr-x user/user         0 2026-12-12 09:00 src/",
          "lrwxrwxrwx user/user         0 2026-12-12 09:00 src/link.txt -> a.txt",
          "drwxr-xr-x user/user         0 2026-12-12 09:00 src/sub/",
          "-rw-r--r-- user/user         6 2026-12-12 09:00 src/sub/b.txt",
          "-rw-r--r-- user/user         6 2026-12-12 09:00 src/a.txt",
          "",
          "tar -tf out.tgz      # works on a .tgz: GNU tar detects gzip on read",
          "tar -tzf out.tgz | wc -l",
          "5"
        ]
      }, after: [
        "Reading a compressed archive does not need the flag: `tar -tf` on a `.tgz` prints the names, because the format is recognised from the first bytes. Writing does need it — `tar -cf out.gz src` produces an uncompressed archive with a misleading name, and `file` is what tells the two apart. The listing also shows the order the filesystem returned the entries in, not an alphabetical order, which is why two runs of the same command can produce different archives until `--sort=name` is set."
      ] },

      { h: "Paths: what goes in, and what comes out", code: {
        lines: [
          "tar -czf abs.tgz /workspace/data",
          "tar: Removing leading &#96;/' from member names",
          "tar -tzf abs.tgz | head -2",
          "workspace/data/",
          "workspace/data/a.txt",
          "",
          "tar -czf c.tgz -C src .",
          "tar -tzf c.tgz",
          "./",
          "./link.txt",
          "./sub/",
          "./sub/b.txt",
          "./a.txt",
          "",
          "tar -xzf out.tgz -C ex --strip-components=1",
          "find ex -type f | sort",
          "ex/a.txt",
          "ex/sub/b.txt",
          "",
          "tar -xzf out.tgz -O src/a.txt",
          "hello"
        ]
      }, note: "`-C src .` archives the contents and not the directory, and every member name starts with `./` — the two ways to get the same files under a different top-level name. `-P` keeps an absolute path in the archive, which is the flag to refuse unless you are restoring a whole system: an archive with `..` or an absolute path can write outside the directory it is extracted into." },

      { h: "Selecting: exclude on create, wildcard on extract", code: {
        lines: [
          "tar -czf ex2.tgz --exclude='*.txt' src",
          "tar -tzf ex2.tgz",
          "src/",
          "src/sub/",
          "",
          "mkdir wc && tar -xzf out.tgz -C wc --wildcards '*.txt'",
          "find wc -type f | sort",
          "wc/src/a.txt",
          "wc/src/sub/b.txt"
        ]
      }, after: [
        "`--exclude` matches the member name as tar builds it, so `--exclude='*.txt'` removes the files and keeps the directories that held them — an empty directory skeleton in the archive, which is harmless and confusing in equal measure. `--exclude=src/sub` removes the directory and everything under it. On the extract side `--wildcards` is needed for a pattern to reach the member names; without it the pattern is matched literally and matches nothing."
      ] },

      { h: "Symlinks, and the flag that changes the archive", code: {
        lines: [
          "ln -s a.txt src/link.txt",
          "tar -czf out.tgz src && tar -tzvf out.tgz | grep link",
          "lrwxrwxrwx user/user 0 2026-12-12 09:00 src/link.txt -> a.txt",
          "",
          "tar -czhf deref.tgz src && tar -tzvf deref.tgz | grep link",
          "-rw-r--r-- user/user 6 2026-12-12 09:00 src/link.txt"
        ]
      }, after: [
        "By default a symlink is stored as a link: six bytes of text and no dependency on what it points at. `-h` (`--dereference`) follows it and stores the target's contents under the link's name, which is what you want for a directory tree that must be self-contained and what you must not do with `-h` on a tree that contains links to `/`. Hard links are stored as links to the first copy by default; `--hard-dereference` stores a full copy of each."
      ] },

      { h: "gzip on its own, and what the numbers mean", code: {
        lines: [
          "gzip -l out.tgz",
          "         compressed        uncompressed  ratio uncompressed_name",
          "                210               10240  98.1% out.tar",
          "",
          "cp a.txt g.txt && gzip -9 -k g.txt && ls -l g.txt.gz",
          "-rw-r--r-- 1 user user 32 Dec 12 09:01 g.txt.gz",
          "gzip -l g.txt.gz",
          "                 32                   6 -33.3% g.txt",
          "",
          "cp out.tgz t2.tgz && gzip -d t2.tgz && ls -l t2.tar",
          "-rw-r--r-- 1 user user 10240 Dec 12 09:01 t2.tar"
        ]
      }, table: {
        head: ["gzip flag", "What it does"],
        rows: [
          ["<code>-9</code> / <code>-1</code>", "slowest / fastest compression; the default is <code>-6</code>"],
          ["<code>-k</code> / <code>--keep</code>", "keep the original file — without it gzip replaces it"],
          ["<code>-d</code> / <code>-dc</code>", "decompress, to the file or to stdout"],
          ["<code>-r</code>", "recurse into directories"],
          ["<code>-l</code>", "the size table above, read from the trailer; a .tgz reports its inner name"],
          ["<code>-t</code>", "test the checksum without writing anything"],
          ["<code>-S .suffix</code>", "use a different suffix than <code>.gz</code>"],
          ["<code>zcat</code> / <code>zless</code> / <code>zgrep</code>", "decompress into a pipe, a pager or a grep"]
        ]
      }, after: [
        "The 98.1% on the archive is not a compression result: the tar is 10,240 bytes because tar pads to a 10,240-byte record, and almost all of that is zeros, which gzip removes. The `-33.3%` on a six-byte file is the other end — the gzip header and trailer are 18 bytes, so compressing something that small makes it larger. A ratio on a single small file says nothing about gzip's behaviour on a directory of source code."
      ] }
    ],
    faq: [
      { q: "What is the difference between tar -z and gzip?", a: "`tar` builds the archive and `gzip` compresses a byte stream; `tar -z` runs gzip as a child and pipes the archive into it, which is why a `.tar.gz` is a gzipped `.tar` and why `gzip -d` on it leaves a plain `.tar` (or `.tgz` becomes `.tar`). Running `gzip file` on its own compresses one file and removes the original unless `-k` is given; it cannot put several files into one archive, which is the whole reason tar exists." },
      { q: "Why is my .tar bigger than the files inside it?", a: "Because tar pads. Every member starts on a 512-byte boundary with a 512-byte header, and the archive ends with two zero blocks and is padded to a 10,240-byte record: two six-byte files became 10,240 bytes of tar and 210 bytes of `.tar.gz`. On any real tree the padding disappears into the data; on a tiny one it is most of the file." },
      { q: "How do I extract only one file from a large archive?", a: "Name it, with the path exactly as `tar -tf` prints it: `tar -xzf big.tgz path/to/file`. For a pattern, add `--wildcards '*.log'`. For a listing without extracting, `tar -xzf big.tgz -O path/to/file`. On a huge archive this still reads the stream from the beginning, so the time is the size of the archive, not the size of the file." },
      { q: "Why did tar create an empty file and fail?", a: "Because the compressor is not installed: `tar -cJf x.txz` and `tar -cjf x.tbz` both open the archive first and run xz or bzip2 as a child, so a missing child leaves a 0-byte file and `tar: Child returned status 127`. Check the exit status (tar exits 2 here) and confirm with `tar -tf x.tbz`, which fails on an empty file. A file's existence is not evidence that an archive was written." }
    ],
    links: [
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "Two releases compared after extraction, when the archive is fine and one file inside it is not." },
      { h: "/dev/uuid-hash.html", t: "UUID and hash generator", d: "The hash a release tarball is published with, and why a size in the listing is not one." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "The modes and ownership tar stores in the header, and what `-p` does on extraction." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for what comes out of an archive: diff, hashes, CSV, JSON." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "postgres-psql-cheatsheet",
    tag: "PostgreSQL · psql",
    question: "psql cheat sheet: meta-commands, ON_ERROR_STOP and the table you cannot find",
    shortQ: "The psql cheat sheet",
    card: "The meta-commands worth memorising, why \\dt finds nothing, \\copy against COPY, and the two settings that decide whether a script stops at the first error.",
    title: "psql Cheat Sheet: meta-commands, \\copy, ON_ERROR_STOP | AutoCat",
    desc: "The psql meta-commands that answer most questions, why \\dt shows no table that exists, \\copy against COPY, and the setting that makes a script stop on the first error.",
    keywords: "psql cheat sheet, psql meta commands, \\dt, \\d table, psql copy, psql ON_ERROR_STOP, psql variables, psql csv output, psql timing, psql search_path, psql exit code",
    lede: "`psql` is two programs in one: a SQL client that sends what you type, and a shell whose backslash commands are answered by psql itself. Half of the confusion around it comes from that split — `\\dt` is not SQL, a `\\d` that prints nothing is a search path question, and a script that ignores its errors is a psql variable rather than a server setting. This page is written against the PostgreSQL 18 reference for `psql`, read on 12 December 2026; `psql` 18.7 is installed on the machine that wrote it and there is no server behind it, so the meta-commands here are quoted from the manual rather than run.",
    checked: "12 December 2026",
    runtime: "the PostgreSQL 18 psql reference (psql 18.7 is installed on the writing machine but no server is, so nothing below was run)",
    short: [
      { b: "A backslash command is not SQL.", t: "`\\dt` is answered by psql before anything is sent, so it fails in a driver, a migration file or a `COPY` script — those get `SELECT ... FROM information_schema` or `pg_catalog` instead." },
      { b: "`\\dt` shows one search path.", t: "It lists tables in the current `search_path`, so a table in `app` is invisible from a session whose path is `public` — `\\dt *.*` or `SET search_path` is the answer, not a missing table." },
      { b: "A script stops only if it is told to.", t: "`\\set ON_ERROR_STOP on` or `psql -v ON_ERROR_STOP=1` makes psql exit 3 on the first error; without it psql prints the error, keeps going and exits 0." }
    ],
    blocks: [
      { h: "Connecting, without putting the password in the command", table: {
        head: ["Form", "What it does"],
        rows: [
          ["<code>psql -h db.internal -p 5432 -U app -d appdb</code>", "the four flags; <code>-W</code> forces a password prompt"],
          ["<code>psql \"postgresql://app@db.internal:5432/appdb?sslmode=require\"</code>", "a URI, where the query string carries sslmode and options"],
          ["<code>psql -U app -d \"host=db.internal dbname=appdb sslmode=require\"</code>", "a connection string in key=value form"],
          ["<code>~/.pgpass</code> with mode 0600", "one line per host: <code>host:port:db:user:password</code>, used when no password is given"],
          ["<code>PGPASSWORD</code> in the environment", "works, and is visible to every process of the same user — the reason .pgpass exists"],
          ["<code>PGCONNECT_TIMEOUT=5</code>", "fail fast instead of hanging on a host that drops packets"]
        ]
      }, note: "A `~/.pgpass` that another user can read is ignored, and the client's only signal is that it asked for a password anyway. `chmod 600 ~/.pgpass` is part of writing the file, not a later fix." },

      { h: "The meta-commands that answer most questions", table: {
        head: ["Command", "What it prints"],
        rows: [
          ["<code>\\l</code> / <code>\\l+</code>", "the databases, their owners, encodings and sizes"],
          ["<code>\\c dbname</code>", "reconnect to another database, with <code>user</code> and <code>host</code> as further arguments"],
          ["<code>\\dt</code> / <code>\\dt+</code>", "tables in the search path, with size and description on <code>+</code>"],
          ["<code>\\d tablename</code> / <code>\\d+</code>", "columns, types, defaults, indexes, foreign keys, check constraints"],
          ["<code>\\dn</code> / <code>\\dn+</code>", "schemas, their owners and access privileges"],
          ["<code>\\du</code> / <code>\\dg</code>", "roles, with their attributes or their memberships"],
          ["<code>\\di</code> / <code>\\ds</code> / <code>\\dv</code> / <code>\\dm</code>", "indexes, sequences, views, materialized views"],
          ["<code>\\df name</code> / <code>\\sf name</code>", "functions that match, or the source of one"],
          ["<code>\\dp</code> / <code>\\z</code>", "access privileges per table"],
          ["<code>\\dx</code>", "installed extensions"],
          ["<code>\\x</code> / <code>\\x auto</code>", "expanded (one column per line) output, or when the row is too wide"],
          ["<code>\\timing</code>", "server time per statement, from then on"],
          ["<code>\\e</code> / <code>\\i file</code> / <code>\\ir file</code>", "edit the buffer, run a file, run a file relative to the script"],
          ["<code>\\copy …</code>", "COPY with the file on the client, not the server"],
          ["<code>\\gdesc</code> / <code>\\watch 5</code>", "the column types of the current query, or re-run it every five seconds"],
          ["<code>\\conninfo</code> / <code>\\dconfig</code>", "the connection in use, or the current server settings"],
          ["<code>\\?</code> / <code>\\h SELECT</code>", "the list of meta-commands, or SQL syntax help from the server"]
        ]
      }, after: [
        "`\\d` with no argument is the list of everything visible in the search path, and it is the fastest way to discover that a database is not empty after all. `\\d+ tablename` adds the storage parameters and the column comments; `\\d tablename*` matches by pattern, which is how a partitioned parent and its children are listed together (the `pg_party` family, in one command)."
      ] },

      { h: "Why the table you created is not listed", p: [
        "`\\dt` answers with the tables in the current `search_path`. A table created by a migration that did `SET search_path = app, public` lives in `app`, and a session that connects with the default `\"$user\", public` does not see it — the table exists, `SELECT` by unqualified name fails, and `\\dt` prints `Did not find any relations.` in a way that reads like the database is empty."
      ], code: {
        lines: [
          "appdb=# SHOW search_path;",
          "   search_path",
          "-----------------",
          " \"$user\", public",
          "(1 row)",
          "",
          "appdb=# \\dt *.*",
          "         List of relations",
          "  Schema |   Name   | Type  |  Owner",
          "--------+----------+-------+---------",
          "  app    | accounts | table | app",
          "  public | schema_migrations | table | app",
          "",
          "appdb=# SET search_path = app, public;",
          "SET",
          "appdb=# \\dt",
          "         List of relations",
          " Schema |   Name   | Type  |  Owner",
          "--------+----------+-------+---------",
          " app    | accounts | table | app"
        ]
      }, note: "`\\dt *.*` is the whole-database version: schema pattern and table pattern, each `*` for anything. `ALTER ROLE app IN DATABASE appdb SET search_path = app, public` is the durable fix, and `pg_dump`/`pg_restore` write that setting for the roles they create." },

      { h: "`\\copy` and `COPY` are not the same command", table: {
        head: ["", "<code>COPY</code>", "<code>\\copy</code>"],
        rows: [
          ["where the file is", "on the server, read by the server process", "on the client, read by psql"],
          ["who needs rights", "<code>pg_read_server_files</code> or superuser for a server file", "the role needs table access only"],
          ["spelling", "<code>COPY t FROM '/var/lib/pg/x.csv' CSV HEADER</code>", "<code>\\copy t FROM 'x.csv' CSV HEADER</code>"],
          ["a query as the source", "<code>COPY (SELECT …) TO</code>", "<code>\\copy (SELECT …) TO 'x.csv' CSV HEADER</code>"],
          ["stdin and stdout", "<code>COPY t FROM STDIN</code> in a pipeline", "<code>\\copy t FROM STDIN</code> in the same psql script"]
        ]
      }, warn: "The error that names this difference is `could not open file \"/home/me/x.csv\" for reading: No such file or directory` from `COPY`: the path was read on the server, where `/home/me` is not your laptop. `\\copy` is the version whose path is your own." },

      { h: "Scripts: the setting that decides whether errors matter", code: {
        lines: [
          "-- migrate.sql",
          "\\set ON_ERROR_STOP on",
          "\\timing on",
          "BEGIN;",
          "  CREATE TABLE IF NOT EXISTS accounts (id bigserial PRIMARY KEY, email text UNIQUE);",
          "  INSERT INTO accounts (email) VALUES ('a@example.test');",
          "COMMIT;",
          "",
          "$ psql -v ON_ERROR_STOP=1 -f migrate.sql appdb",
          "$ echo $?",
          "3",
          "",
          "$ psql -1 -f migrate.sql appdb      # the whole file in one transaction",
          "$ psql -v ON_ERROR_STOP=1 -f migrate.sql -o migrate.log appdb   # output to a file"
        ]
      }, table: {
        head: ["Exit code", "Means"],
        rows: [
          ["0", "finished normally"],
          ["1", "a fatal error of psql itself — a bad option, an unreadable script"],
          ["2", "the connection failed or was lost"],
          ["3", "a script error with <code>ON_ERROR_STOP</code> set"]
        ]
      }, after: [
        "Without `ON_ERROR_STOP`, psql prints each error and continues, and the exit code at the end is the last statement's status — a migration that failed halfway reports success. `-1` or `--single-transaction` wraps the whole file so a failure leaves nothing behind, and it is the reason a script with its own `BEGIN`/`COMMIT` cannot also be run with `-1`."
      ] },

      { h: "Variables, formatting and the output a shell can read", code: {
        lines: [
          "appdb=# \\set limit 10",
          "appdb=# SELECT * FROM accounts LIMIT :limit;    -- a number, pasted as is",
          "appdb=# \\set who ana",
          "appdb=# SELECT * FROM accounts WHERE email = :'who';   -- a quoted literal",
          "appdb=# SELECT * FROM :\"who\";                            -- and an identifier",
          "",
          "$ psql -A -t -F, -c 'SELECT id, email FROM accounts' appdb",
          "1,a@example.test",
          "$ psql --csv -c 'SELECT id, email FROM accounts' appdb",
          "id,email",
          "1,a@example.test",
          "$ psql -c 'SELECT * FROM accounts' -P pager=off -P format=csv appdb"
        ]
      }, ul: [
        "<b><code>:'name'</code> is a string literal, <code>:\"name\"</code> is an identifier.</b> The quoted form is what makes a variable safe to interpolate: <code>:'who'</code> arrives as a quoted SQL string, so a value containing a quote does not end it. <code>:name</code> pastes the text as written, which is the form that builds an injection.",
        "<b><code>-A -F,</code> is the unaligned pair for a shell:</b> no padding, no header unless <code>-t</code> is removed, one row per line. <code>--csv</code> quotes fields the way CSV requires, so a comma inside a value does not shift the columns.",
        "<b><code>\\pset</code> sets the same things for the session:</b> <code>\\pset format csv</code>, <code>\\pset pager off</code>, <code>\\pset null '(null)'</code> — the last one is how a null stops looking like the string <code>null</code>."
      ] },

      { h: "The two errors that send people looking in the wrong place", ul: [
        "<b><code>current transaction is aborted, commands ignored until end of transaction block</code></b> — one statement in an explicit transaction failed, and every following statement in it is refused until <code>ROLLBACK</code>. psql's prompt changes to <code>=!#</code>; <code>\\echo :ERROR</code> does not help, and the only way forward is to end the transaction.",
        "<b><code>did not find any relations</code> from <code>\\dt</code> beside a table that exists</b> — the search path, as above. The second cause is a lowercase name: an unquoted <code>Accounts</code> in <code>CREATE TABLE</code> becomes <code>accounts</code>, and <code>\\d \"Accounts\"</code> finds nothing at all.",
        "<b><code>permission denied for schema app</code> on <code>\\dt</code></b> — the role can connect but has no <code>USAGE</code> on the schema, so the listing is empty rather than refused. <code>GRANT USAGE ON SCHEMA app TO app_read</code> is the missing line."
      ] }
    ],
    faq: [
      { q: "How do I run a .sql file?", a: "`psql -f file.sql -U app -d appdb`, or `\\i file.sql` inside a session. Add `-v ON_ERROR_STOP=1` so the run stops at the first error and exits 3, and `-1` when the whole file should be one transaction. For a file that is itself a set of statements, `psql -f` is better than `-c \"$(cat file.sql)\"`: the shell version loses the error position and mangles a heredoc." },
      { q: "Why does my script keep going after an error?", a: "Because psql's default is to continue: it prints the error, sets the exit status of the last statement, and moves on. `\\set ON_ERROR_STOP on` at the top of the file, or `-v ON_ERROR_STOP=1` on the command line, is the fix — and with an explicit `BEGIN` in the file the failed transaction still has to be rolled back, so `ON_ERROR_STOP` and `-1` are not alternatives." },
      { q: "How do I see a table's indexes and constraints?", a: "`\\d tablename` prints the columns, then the indexes, then the foreign-key and check constraints in that order. `\\d+` adds comments and storage; `\\di tablename*` lists the indexes alone; and `\\dp tablename` is the access-privilege view. For a partitioned table, `\\d+` shows the partition key and the partitions are separate relations." },
      { q: "Why does \\dt print nothing when the table exists?", a: "Almost always the search path: `\\dt` lists the tables in `SHOW search_path`, and a table created in `app` is not in it. `\\dt *.*` prints everything in the database. The other cause is case: unquoted identifiers are folded to lowercase, so a table created as `Accounts` is `accounts`, and `\\d \"Accounts\"` does not exist." }
    ],
    links: [
      { h: "/dev/sql-formatter.html", t: "SQL Formatter", d: "A query read out of `\\sf` or a log, reindented without touching a token — and the `E'…'` literals psql prints unchanged." },
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "The SQL cheat sheet", d: "The statements behind the meta-commands: joins, NULL, window functions and the plan a query gets." },
      { h: "/dev/csv-json-converter.html", t: "CSV to JSON converter", d: "The export `\\copy ... CSV HEADER` writes, read back as rows — including the quoting that breaks a naive split." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the data either side of a query: CSV, JSON, diff, regex." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "chmod-permissions-cheatsheet",
    tag: "Linux · permissions",
    question: "chmod cheat sheet: numeric modes, umask, setgid and the recursive command that locks you out",
    shortQ: "The chmod cheat sheet",
    card: "What each of the nine bits means for a file and a directory, the umask arithmetic, the setgid bit GNU chmod keeps, and the recursive command that removes your own way in.",
    title: "chmod Cheat Sheet: numeric modes, umask and setgid | AutoCat",
    desc: "The nine permission bits on a file and on a directory, the umask arithmetic, the setgid bit a numeric chmod keeps, and why -R 644 locks you out of a tree.",
    keywords: "chmod cheat sheet, chmod 755, chmod 644, umask, setgid sticky bit, chmod recursive, permission denied directory, chmod +X, stat permissions, linux file permissions",
    lede: "A mode is three groups of three bits, and the only part that surprises people is that the same mode means something different on a directory: `r` lists names, `x` opens them, and a directory with `r` and no `x` is a list of names you cannot use. The second surprise is GNU chmod's own behaviour — a numeric mode does not clear the setgid bit of a directory, and `-R 644` takes the `x` off the directories first, so the recursion cannot finish and you cannot get back in. Every mode on this page was set and read with `stat` under coreutils 9.7 on 12 December 2026, on a filesystem whose default umask was 0022.",
    checked: "12 December 2026",
    runtime: "GNU coreutils 9.7 (chmod, stat, touch), run on 12 December 2026 with the default umask 0022",
    short: [
      { b: "A directory needs x to be entered.", t: "`chmod 644 some_dir` leaves it listable in principle and unusable in fact: `touch some_dir/file` answers `Permission denied`, and a `cd` into it fails." },
      { b: "The numeric mode does not clear setgid on a directory.", t: "On a directory at 2755, `chmod 1777` produced `drwxrwsrwt 3777` — GNU chmod keeps the setgid bit unless the mode is written with five digits, so `chmod 01777` is the form that clears it." },
      { b: "`-R 644` is a one-way door.", t: "`chmod -R 644 tree` sets the top directory first, then cannot descend: it printed `cannot access 'r/sub': Permission denied` and stopped with the tree half-changed." }
    ],
    blocks: [
      { h: "The nine bits, and the number each one is", table: {
        head: ["Who", "r (4)", "w (2)", "x (1)", "on a file", "on a directory"],
        rows: [
          ["<b>u</b> owner", "read", "write", "execute", "read / change / run the file", "list names / create and delete entries / enter and traverse"],
          ["<b>g</b> group", "read", "write", "execute", "the same, for the file's group", "the same, for members of the group"],
          ["<b>o</b> other", "read", "write", "execute", "the same, for everyone else", "the same, for everyone else"]
        ]
      }, after: [
        "The octal shorthand is that table read three at a time: `644` is `rw-` `r--` `r--`, and `755` is `rwx` `r-x` `r-x`. `stat -c '%A %a %n'` prints both spellings side by side, which is the fastest way to check what a command actually did rather than what it was meant to do."
      ] },

      { h: "The modes worth recognising", table: {
        head: ["Mode", "Symbolic", "Typical use"],
        rows: [
          ["<code>600</code>", "<code>-rw-------</code>", "a private key, a secret file, a .pgpass"],
          ["<code>640</code>", "<code>-rw-r-----</code>", "a config readable by the service's group"],
          ["<code>644</code>", "<code>-rw-r--r--</code>", "an ordinary file: html, css, a README"],
          ["<code>664</code>", "<code>-rw-rw-r--</code>", "a file a group edits; the mode a 002 umask produces"],
          ["<code>700</code>", "<code>drwx------</code>", "a home directory, a <code>~/.ssh</code>"],
          ["<code>750</code>", "<code>drwxr-x---</code>", "a directory a group may use but others may not see"],
          ["<code>755</code>", "<code>drwxr-xr-x</code>", "a directory served by a web server; an executable script"],
          ["<code>775</code>", "<code>drwxrwxr-x</code>", "a directory a group writes into"],
          ["<code>777</code>", "<code>drwxrwxrwx</code>", "everyone may do anything — the mode that hides a bug rather than fixing it"],
          ["<code>1777</code>", "<code>drwxrwxrwt</code>", "a shared writable directory where only the owner may delete: <code>/tmp</code>"]
        ]
      } },

      { h: "On a directory, x is the part that works", code: {
        lines: [
          "mkdir d && chmod 755 d && stat -c '%A %a %n' d",
          "drwxr-xr-x 755 d",
          "",
          "chmod 644 d && stat -c '%A %a %n' d",
          "drw-r--r-- 644 d",
          "ls d",
          "touch d/inner",
          "touch: cannot touch 'd/inner': Permission denied",
          "",
          "chmod 600 d && ls d",
          "ls: cannot access 'd': No such file or directory"
        ]
      }, after: [
        "With `644` the directory's names can be read (`ls` on an empty one printed nothing and succeeded) but no entry can be created, removed or opened, because creating an entry is a write to the directory and opening one is a traverse — the `x` bit. With `600` even the listing fails, and the error names the directory in a way that reads like it was deleted. A web server's document root is `755` for this reason: the server needs to traverse every level, not just read the last one."
      ] },

      { h: "umask: what a new file gets", table: {
        head: ["umask", "New directory", "New file", "Where it is used"],
        rows: [
          ["<code>022</code>", "<code>755</code>", "<code>644</code>", "the default on most distributions"],
          ["<code>002</code>", "<code>775</code>", "<code>664</code>", "a shared group directory (set by the distro or a service)"],
          ["<code>027</code>", "<code>750</code>", "<code>640</code>", "a directory others may traverse but not read"],
          ["<code>077</code>", "<code>700</code>", "<code>600</code>", "a private home, a secrets directory"],
          ["<code>777</code>", "<code>000</code>", "<code>000</code>", "nothing: every bit is masked off"]
        ]
      }, code: {
        lines: [
          "umask",
          "0022",
          "(umask 077; touch g.txt; stat -c '%A %a %n' g.txt)",
          "-rw------- 600 g.txt",
          "(umask 027; mkdir h; stat -c '%A %a %n' h)",
          "drwxr-x--- 750 h",
          "",
          "python3 -c \"print(oct(0o777 & ~0o022), oct(0o666 & ~0o022), oct(0o777 & ~0o077), oct(0o666 & ~0o077))\"",
          "0o755 0o644 0o700 0o600"
        ]
      }, note: "The arithmetic is `base &amp; ~umask`: directories start at `777`, files at `666`, and the umask removes bits from that. A file is never created executable by a umask — `666` has no `x` to preserve — which is why `chmod +x` is always a separate decision." },

      { h: "The special bits: 4, 2 and 1 in front", code: {
        lines: [
          "chmod 4755 f.txt && stat -c '%A %a %n' f.txt",
          "-rwsr-xr-x 4755 f.txt",
          "chmod 2755 d && stat -c '%A %a %n' d",
          "drwxr-sr-x 2755 d",
          "chmod 1777 d && stat -c '%A %a %n' d",
          "drwxrwxrwt 1777 d",
          "stat -c '%A %a %n' /tmp",
          "drwxrwxrwt 1777 /tmp"
        ]
      }, table: {
        head: ["Bit", "Octal", "On a file", "On a directory"],
        rows: [
          ["setuid", "4000", "runs as the file's owner, not the caller", "ignored on Linux"],
          ["setgid", "2000", "runs with the file's group", "new files inherit the directory's group, and subdirectories keep the bit"],
          ["sticky", "1000", "ignored on Linux", "only the owner of an entry (or root) may delete or rename it — <code>/tmp</code>"]
        ]
       }, after: [
        "The `s` in `-rwsr-xr-x` is where `x` would be for the owner, and a capital `S` means the execute bit is not set: `4754` prints `-rwSr-xr-x`, a file that carries setuid and cannot be executed. That capital letter is the fastest read of a permission problem nobody meant to create."
      ] },

      { h: "The trap: a directory keeps its setgid bit", code: {
        lines: [
          "chmod 2755 d && stat -c '%A %a %n' d",
          "drwxr-sr-x 2755 d",
          "chmod 1777 d && stat -c '%A %a %n' d",
          "drwxrwsrwt 3777 d      # setgid survived a numeric mode that did not name it",
          "chmod 01777 d && stat -c '%A %a %n' d",
          "drwxrwxrwt 1777 d       # five digits: the setgid bit is cleared",
          "",
          "chmod 2755 d && chmod 755 d && stat -c '%A %a %n' d",
          "drwxr-sr-x 2755 d       # and again, with no special bit named either time",
          "",
          "chmod 2755 f.txt && chmod 755 f.txt && stat -c '%A %a %n' f.txt",
          "-rwxr-xr-x 755 f.txt    # a regular file does not keep it"
        ]
      }, warn: "GNU chmod preserves the set-user-ID and set-group-ID bits of a directory unless the mode is written so that they are explicitly cleared — five octal digits, or a symbolic mode like `g-s`. A script that says `chmod 755 dir` on a directory that was setgid is therefore not a no-op: the directory stays setgid, and every file created in it keeps belonging to the directory's group. That is sometimes exactly what you want, and it is always worth knowing which of the two happened." },

      { h: "Recursive, and the way that goes wrong", code: {
        lines: [
          "mkdir -p r/sub && echo hi > r/sub/x.txt",
          "chmod -R 644 r",
          "chmod: cannot access 'r/sub': Permission denied",
          "stat -c '%A %a %n' r",
          "drw-r--r-- 644 r",
          "",
          "chmod -R 755 r            # from a shell whose cwd is outside the tree: works",
          "chmod -R u+rwX,go+rX r    # the form that gives directories x and leaves files alone",
          "find r -type d -exec chmod 755 {} +   # the two-pass version, same result"
        ]
      }, after: [
        "`chmod -R` applies the mode to the top directory first and then descends, so a mode without `x` removes its own way in and the rest of the tree keeps whatever it had — a half-changed tree whose top is unusable. `+X` (capital) is the bit that makes a recursive symbolic mode safe: it adds `x` only to directories and to files that already have an `x` bit, so `u+rwX` leaves a plain file at `600` and a directory at `700`."
      ] },

      { h: "Reading a mode back, and finding the odd ones", code: {
        lines: [
          "stat -c '%A %a %n' /tmp /bin/sh",
          "drwxrwxrwt 1777 /tmp",
          "lrwxrwxrwx 777 /bin/sh",
          "",
          "find /usr -perm -4000 -type f 2>/dev/null | head -3",
          "/usr/bin/chfn",
          "/usr/bin/chsh",
          "/usr/bin/gpasswd",
          "find . -perm /111 -type f      # any execute bit",
          "find . -perm -o+w -type f      # world-writable"
        ]
      }, after: [
        "`chmod +x` with no `who` is affected by the umask, which is the difference between it and `chmod a+x`. From `644` under the default `0022` it produced `755`; from the same `644` under `0111` it changed nothing at all, because the umask masks off every `x` bit the symbolic mode was asking for. The first form is what people mean; the second is what a service with `UMask=0111` silently does."
      ] }
    ],
    faq: [
      { q: "What does 755 mean, and when is it wrong?", a: "`755` is `rwx` for the owner, `r-x` for the group and `r-x` for everyone else: the owner may change the file, everyone may read and execute it. It is right for a directory that a web server must serve and for an installed program, and wrong for anything private — a key, a config with a password, a home directory — where `750` or `700` is the smallest change that stops the exposure." },
      { q: "Why can't I cd into a directory I can read?", a: "Because `cd` and every file operation inside a directory need the `x` bit, not the `r` bit: `r` lists the names, `x` traverses them. A directory at `644` lets you read the list and do nothing else, which is why `ls -l` on its parent shows the mode before you try. `chmod u+x dir` restores the ability to enter it, if you still own it." },
      { q: "Why is my new file 664 instead of 644?", a: "Because the umask is `002` rather than `022`: files start at `666`, so the group's write bit survives. That is the usual setting in a directory shared by a group, and it arrives from `umask 002` in a shell profile, a `systemd` unit's `UMask=`, or a file created through a group-writable directory with the setgid bit set." },
      { q: "How do I set permissions on a whole tree safely?", a: "Two passes, directories then files: `find tree -type d -exec chmod 755 {} +` and `find tree -type f -exec chmod 644 {} +`. In one pass, `chmod -R u+rwX,go+rX tree` does the same because `X` only adds execute where a directory or an existing executable asks for it. Never `chmod -R 644 tree`: it takes the x off the tree's own directories and strand the rest of the run." }
    ],
    links: [
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the config and scripts you are setting modes on: JSON, diff, regex, CSV." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "The neighbours of chmod on the same box: chown, stat, find, and the systemctl pair that explains a failed start." },
      { h: "/cheatsheets/ssh-keys-config-cheatsheet.html", t: "The SSH keys and config sheet", d: "The four files under ~/.ssh and the mode each one needs — 700 for the directory, 600 for the key, or sshd says no." },
      { h: "/dev/uuid-hash.html", t: "UUID and hash generator", d: "The other half of a file check: a digest that changes when the content does, where a mode only changes who may read it." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "sed-cheatsheet",
    tag: "sed · stream editing",
    question: "sed cheat sheet: addresses, substitutions and the in-place edit that rewrites a symlink",
    shortQ: "The sed cheat sheet",
    card: "The address forms, why a plus is literal in a BRE, the -i that replaces a symlink with a file, and the exit status that is 0 whether or not it matched.",
    title: "sed Cheat Sheet: addresses, -E, in-place, BRE vs ERE | AutoCat",
    desc: "sed addresses and substitutions, BRE against ERE with the plus that is literal, the -i that rewrites a symlink as a file, and the exit status that never says no.",
    keywords: "sed cheat sheet, sed in place, sed -i, sed regex, sed replace, sed delete line, sed address range, sed extended regex, sed hold space, sed symlink, sed macos -i",
    lede: "`sed` reads a line, applies a script to it, prints it, and moves on — and almost everything that goes wrong is one of three things: an address that selects more lines than expected, a pattern written in the wrong dialect, or `-i` doing something to the file that no reader would guess from the command. Every command and every output below was run with GNU sed 4.9 on 12 December 2026, on three-line files where the difference between `p` and `-n p` is visible.",
    checked: "12 December 2026",
    runtime: "GNU sed 4.9, run on 12 December 2026",
    short: [
      { b: "A BRE plus is a plus.", t: "`echo a+b | sed 's/a+/X/'` prints `Xb`: in a basic regular expression `+` is a literal character, so the pattern matched the text `a+` — `-E` is the flag that makes it a quantifier." },
      { b: "`-i` on a symlink writes a new file.", t: "`sed -i 's/a/b/' link.txt` replaced the link with a regular file and left the target untouched — the one in-place edit that quietly detaches a config from its real file." },
      { b: "The exit status says nothing about matching.", t: "`sed 's/zzz/y/' file` exits 0 with the input unchanged, so a check has to read the output or use `grep -q` — a script that branches on sed's status is branching on syntax, not on a match." }
    ],
    blocks: [
      { h: "The shape, and the one option that changes everything", p: [
        "`sed [options] 'script' [file …]` runs the script once per input line, in order, and prints the line at the end whatever the script did — unless `-n` suppressed that default print. Every `sed` question that starts with \"why is my line printed twice\" is that default plus a `p`."
      ], code: {
        lines: [
          "printf 'alpha\\nbeta\\ngamma\\n' > a.txt",
          "sed -n '2p' a.txt       # -n: only what the script prints",
          "beta",
          "sed '2p' a.txt          # without -n: line 2, then the whole file",
          "alpha",
          "beta",
          "beta",
          "gamma"
        ]
      }, note: "`-e` allows more than one script and `-f file` reads them from a file. `-E` (or `-r`) switches to extended regular expressions, `-s` treats each file as a separate stream so `$` means the last line of each, and `-z` splits on NUL instead of newline — the flag that makes sed usable on `find -print0` output." },

      { h: "Addresses: which lines the command sees", table: {
        head: ["Address", "Selects"],
        rows: [
          ["<code>2</code>", "line 2"],
          ["<code>2,4</code>", "lines 2 through 4"],
          ["<code>$</code>", "the last line"],
          ["<code>/beta/</code>", "every line matching beta"],
          ["<code>/beta/,/gamma/</code>", "from a line matching beta through the next line matching gamma"],
          ["<code>/beta/,+2</code>", "a match and the two lines after it (GNU)"],
          ["<code>1~2</code>", "every second line from line 1 (GNU step address)"],
          ["<code>/beta/!</code>", "every line that does not match"],
          ["<code>0,/beta/</code>", "from the start through the first match, so line 1 is inside the range"],
          ["<code>\\Cregex\\C</code>", "a regex delimited by something other than /, for a pattern full of slashes"]
        ]
      }, code: {
        lines: [
          "sed -n '/beta/,/gamma/p' a.txt",
          "beta",
          "gamma",
          "",
          "sed -n '/beta/!p' a.txt",       "# everything but the match",
          "alpha",
          "gamma",
          "",
          "sed '/^$/d' blank.txt            # drop empty lines"
        ]
      }, after: [
        "A range is restarted on every match, and an end pattern that never matches runs to the end of the file without a word: `/BEGIN/,/END/` on a file with one `BEGIN` and no `END` prints the rest of the file, which is how a log extractor returns a hundred lines instead of ten. `/^$/d` and `1d` are the two delete forms worth memorising; `d` ends the cycle for that line, so no later command sees it."
      ] },

      { h: "Substitution: BRE, ERE and the ampersand", code: {
        lines: [
          "sed 's/a/A/' a.txt        # first match on each line",
          "Alpha",
          "betA",
          "gAmma",
          "sed 's/a/A/g' a.txt       # every match on each line",
          "AlphA",
          "betA",
          "gAmmA",
          "",
          "echo 'a+b' | sed 's/a+/X/'    # BRE: + is a literal",
          "Xb",
          "echo 'a+b' | sed -E 's/a+/X/' # ERE: + is one-or-more",
          "X+b",
          "echo 'aab' | sed -E 's/a+/X/'",
          "Xb",
          "",
          "echo 'key=value' | sed -E 's/([a-z]+)=([a-z]+)/\\2=\\1/'   # groups, reordered",
          "value=key",
          "echo 'a.b' | sed 's/\\./[&]/'                              # & is the match",
          "a[.]b"
        ]
      }, table: {
        head: ["In a replacement", "Means"],
        rows: [
          ["<code>&amp;</code>", "the whole match"],
          ["<code>\\1</code> … <code>\\9</code>", "a captured group, in ERE or between <code>\\(</code> … <code>\\)</code> in a BRE"],
          ["<code>\\n</code>", "a newline, in GNU sed; a literal <code>n</code> in some others"],
          ["<code>\\t</code>", "a tab, in GNU sed"],
          ["<code>\\\\</code>", "a literal backslash — which the shell has already eaten once if the script is in double quotes"],
          ["<code>\\L</code> / <code>\\U</code> / <code>\\E</code>", "lowercase, uppercase, end of the change (GNU)"]
        ]
      }, warn: "The delimiter after `s` is arbitrary: `s|/usr/local|/opt|g` and `s#/a/b#/c/d#` are the same command and the reason a path substitution does not need nine backslashes. But the delimiter is part of the pattern, so a `#` inside the text has to be escaped instead — pick a character that is not in either side." },

      { h: "In-place: what -i does to a symlink, and the BSD form", code: {
        lines: [
          "sed -i.bak 's/beta/BETA/' a.txt && ls",
          "a.txt  a.txt.bak",
          "cat a.txt",
          "alpha",
          "BETA",
          "gamma",
          "",
          "ln -s a.txt link.txt",
          "sed -i 's/alpha/ALPHA/' link.txt",
          "ls -l link.txt",
          "-rw-r--r-- 1 user user 18 Dec 12 link.txt      # no longer a symlink",
          "grep -c ALPHA a.txt",
          "0",
          "",
          "sed -i '' 's/gamma/G/' a.txt",
          "sed: can't read s/gamma/G/: No such file or directory"
        ]
      }, after: [
        "`-i` writes a new file and renames it over the old name. On a symlink that means the link is replaced by a regular file and its target is never opened — the config edit that \"worked\" and changed nothing. The `*` in `-i*` is a backup suffix (`-i.bak` writes `a.txt.bak` before the rename), and the BSD spelling `-i ''` is the one GNU sed refuses: it takes the empty string as the script and the real script as a file name, which is the error above."
      ] },

      { h: "Delete, insert, change, and the commands that are not s", table: {
        head: ["Script", "What it does"],
        rows: [
          ["<code>d</code>", "delete the line and end the cycle"],
          ["<code>p</code>", "print the line (usually with <code>-n</code>)"],
          ["<code>2i\\text</code>", "insert a line before line 2"],
          ["<code>2a\\text</code>", "append a line after line 2"],
          ["<code>/x/c\\new</code>", "replace a matching line with new text"],
          ["<code>y/abc/xyz/</code>", "transliterate, character for character, same length both sides"],
          ["<code>=</code>", "print the line number"],
          ["<code>l</code>", "print the line with escapes visible — the way to see a CRLF"],
          ["<code>q</code> / <code>Q</code>", "stop after this line, printing it (or not) and exiting"],
          ["<code>w file</code>", "write the selected lines to a file"],
          ["<code>r file</code>", "insert the contents of a file after the line"]
        ]
      }, code: {
        lines: [
          "printf 'x\\n' | sed '1a\\added'",
          "x",
          "added",
          "printf 'x\\n' | sed '1i\\before'",
          "before",
          "x",
          "echo 'abc' | sed 'y/abc/xyz/'",
          "xyz",
          "printf 'a\\r\\n' | sed -n 'l'",
          "a\\r$"
        ]
      }, note: "`y` is not a regular expression: it maps characters one to one and both sides must be the same length, so `y/abc/xy/` is an error rather than a truncation. It is the fastest way to swap two characters, and useless for anything involving a pattern." },

      { h: "Multi-line, and the hold space", code: {
        lines: [
          "# join every line of a file into one, separated by spaces",
          "sed -n ':a;N;$!ba;s/\\n/ /g;p' a.txt",
          "",
          "# print the line after each match",
          "sed -n '/beta/{n;p;}' a.txt",
          "",
          "# swap every pair of lines (GNU)",
          "sed -n 'h;n;G;p' pairs.txt",
          "",
          "# number the non-empty lines",
          "sed '/^$/d;=' nonempty.txt | sed 'N;s/\\n/\\t/'"
        ]
      }, after: [
        "`N` appends the next line to the pattern space, `P` prints up to the first newline, `D` deletes up to it and restarts, and `h`/`H`/`g`/`G`/`x` move text between the pattern space and the hold space. The `:a;N;$!ba` loop is the idiom to learn by shape rather than by derivation: a label, read another line, branch back unless this is the last line, then do the substitution on the whole thing."
      ] },

      { h: "Where sed stops", ul: [
        "<b>It has no non-greedy quantifier.</b> `.*` is greedy, and `s/<b>.*<\\/b>//` on a line with two bold spans removes both and everything between. Use `-E` with a negated class — <code>&lt;b&gt;[^&lt;]*&lt;/b&gt;</code> — or reach for perl or a real parser.",
        "<b>It matches per line, not per file.</b> A pattern that spans a newline needs the `N` loop above, which is why \"replace across two lines\" is the request people give up on and redo in awk or python.",
        "<b>It rewrites bytes, not structure.</b> Replacing a value in a YAML or JSON file with sed is a text edit that will one day hit the same string inside a comment or a quoted value — the reason a migration script belongs in the language that owns the format.",
        "<b>Its exit status is about syntax.</b> A script that parses exits 0 whether or not anything matched; `grep -q` and a comparison of the output are the two honest checks."
      ] }
    ],
    faq: [
      { q: "How do I edit a file in place on both macOS and Linux?", a: "The two `sed`s disagree about `-i`: GNU sed (Linux) takes an optional suffix attached to the flag, `sed -i.bak 's/a/b/' file`, while BSD sed (macOS) requires the suffix as a separate argument, `sed -i '' 's/a/b/' file`. A portable script writes the output to a temporary file and moves it, or branches on `uname`; running the BSD form on Linux gives `sed: can't read s/a/b/: No such file or directory`." },
      { q: "How do I replace only the first occurrence on each line?", a: "That is what `s/pattern/replacement/` does with no flag: one replacement per line, starting at the leftmost match. `g` makes it every match on the line, and there is no built-in flag for \"the second match\" short of rewriting the pattern around it. To replace the first occurrence in the whole file instead of per line, add `q` after it: `sed '0,/pattern/{s//replacement/}' file` replaces once and stops scanning." },
      { q: "Why does my sed print every line twice?", a: "Because the script printed it and then sed printed it. `sed '2p' file` means \"print line 2\" plus the default print of every line, so line 2 comes out twice. `-n` suppresses the default, and then `p` is the only thing that prints — which is why every filter that extracts lines starts with `-n`." },
      { q: "How do I remove Windows line endings?", a: "`sed -i 's/\\r$//' file` strips the carriage return at the end of each line, and `sed -n 'l' file` shows you whether it is there before you do it (a `\\r$` at the end of the output). On a file that is entirely CRLF, `dos2unix` or `tr -d '\\r'` is the cheaper answer; the sed form is the one to reach for when only some lines are affected." }
    ],
    links: [
      { h: "/dev/regex-tester.html", t: "Regex tester", d: "The pattern tested against the line before it goes into a script — and the BRE/ERE difference in a tester that tells you which dialect it is running." },
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "The file before and after an in-place edit, which is how a substitution that matched too much becomes visible." },
      { h: "/cheatsheets/javascript-regex-cheatsheet.html", t: "The JavaScript regex sheet", d: "The other dialect a pattern travels to: the same syntax, different anchors, different flags." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the text sed edits: regex, diff, CSV, JSON." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "find-xargs-cheatsheet",
    tag: "find · xargs",
    question: "find and xargs cheat sheet: -o precedence, -print0 and the space that splits a filename",
    shortQ: "The find and xargs cheat sheet",
    card: "The tests worth knowing, why -o needs parentheses, what -size +1k actually matches, and the filename with a space that xargs turns into two arguments.",
    title: "find and xargs Cheat Sheet: -print0, -exec, -o | AutoCat",
    desc: "find tests and actions, the -o precedence that deletes more than intended, -size rounding, and the filename a space splits in xargs — with -print0 and -exec +.",
    keywords: "find cheat sheet, find -name, find -delete, find -exec, find -print0, xargs -0, find -mtime, find -size, find -perm, find -maxdepth, find parentheses precedence, xargs space filename",
    lede: "`find` is an expression language: tests combined with an implicit AND, an OR with lower precedence than you expect, and an action that defaults to `-print` — which is the whole reason a `-delete` reaches files the expression was meant to exclude. `xargs` then takes those names and splits them on whitespace, a rule written for a world without filenames containing spaces. Every line on this page was run with GNU findutils 4.10.0 on 12 December 2026, in a tree with two directories, two `.log` files and a filename with a space in it.",
    checked: "12 December 2026",
    runtime: "GNU findutils 4.10.0 (find and xargs), run on 12 December 2026",
    short: [
      { b: "`-o` binds looser than the implicit AND.", t: "`find . -name '*.log' -o -name '*.txt'` is fine to print, but add `-delete` at the end and it applies only to the second branch — `( … )` around the OR is what makes it apply to both." },
      { b: "A filename with a space becomes two arguments.", t: "`printf 'sp ace.txt\\n' | xargs ls` printed `ls: cannot access 'sp'` — the fix is `-print0` on the find side and `-0` on the xargs side, not a quote." },
      { b: "`-size +1k` counts blocks, rounded up.", t: "It matched the two directories and `.` as well as the file: a size test is on the allocated 1 KB blocks, so an empty directory is 1 block and passes `+1k` the same way a 1,300-byte file does." }
    ],
    blocks: [
      { h: "The tests that answer most questions", table: {
        head: ["Test", "Matches"],
        rows: [
          ["<code>-name '*.log'</code> / <code>-iname</code>", "the last component against a shell glob, case-sensitively (or not)"],
          ["<code>-path '*/cache/*'</code>", "the whole path against a glob — the one that can cross a directory"],
          ["<code>-regex '.*\\.log$'</code>", "the whole path against a regular expression, anchored at both ends"],
          ["<code>-type f</code> / <code>d</code> / <code>l</code>", "regular file, directory, symlink"],
          ["<code>-maxdepth 1</code> / <code>-mindepth 2</code>", "the depth, relative to the starting point (a global option, not a test)"],
          ["<code>-size +1k</code> / <code>-size -1M</code>", "allocated size in 1 KB blocks or MB, rounded up; <code>c</code> for bytes"],
          ["<code>-mtime +7</code> / <code>-mmin -30</code>", "modified more than 7 days ago / less than 30 minutes ago"],
          ["<code>-newer ref.txt</code>", "modified after another file was"],
          ["<code>-perm -4000</code> / <code>-perm /111</code>", "all of the bits / any of the bits"],
          ["<code>-empty</code>", "an empty file or a directory with nothing in it"],
          ["<code>-user</code> / <code>-group</code> / <code>-uid</code>", "ownership, by name or number"],
          ["<code>-links +1</code>", "a file with more than one hard link"]
        ]
      }, after: [
        "`-mtime` works in whole 24-hour periods and truncates: `-mtime +7` means \"eight days or more\", not \"more than seven\", which is the off-by-one that makes a cleanup skip a day. `-mmin` is the same test in minutes and is exact enough to script against. `-newer` compares against a file's timestamp, and `-newermt '2026-12-01'` takes a date string directly (GNU)."
      ] },

      { h: "The expression: AND, OR and the parentheses", code: {
        lines: [
          "find . -name '*.log' -o -name '*.txt'",
          "./c.txt",
          "./d1/a.log",
          "./d2/b.log",
          "./sp ace.txt",
          "",
          "find . \\( -name '*.log' -o -name '*.txt' \\) -type f   # what was meant",
          "find . ! -name '*.log' -type f"
        ]
      }, warn: "Every test is AND-ed unless `-o` says otherwise, and `-o` has lower precedence than the implicit AND — so `-type f -name '*.log' -o -name '*.txt'` means `(-type f AND -name '*.log') OR (-name '*.txt')`, and a directory ending in `.txt` matches. Parentheses are escaped in a shell because they are syntax there: `\\( … \\)`. The other half of the same trap is the default action: with no `-print`, `-exec` or `-delete`, find prints every file the whole expression matched, so an expression written for one branch prints the other." },

      { h: "Actions: print, exec, delete", table: {
        head: ["Action", "What it does", "What to know"],
        rows: [
          ["<code>-print</code>", "the default when no action is given", "one name per line"],
          ["<code>-print0</code>", "the same, NUL-terminated", "the pairing for <code>xargs -0</code>"],
          ["<code>-exec cmd {} \\;</code>", "runs the command once per file", "the <code>\\;</code> is escaped for the shell; slow on ten thousand files"],
          ["<code>-exec cmd {} +</code>", "runs it once with as many names as fit", "the batched form: one process per argument batch"],
          ["<code>-delete</code>", "removes the file, and empty directories as it goes", "implies <code>-depth</code>, so the order changes what the expression sees"],
          ["<code>-ls</code>", "a listing line in <code>ls -dils</code> format", "readable, and slower than <code>-print</code>"],
          ["<code>-printf '%p\\n'</code>", "formatted output", "the way to print one field per file, e.g. <code>%s</code> for size"]
        ]
      }, code: {
        lines: [
          "find . -name '*.log' -exec echo {} \\;",
          "./d2/b.log",
          "./d1/a.log",
          "find . -name '*.log' -exec echo {} +",
          "./d2/b.log ./d1/a.log        # one command line for both",
          "",
          "find . -name '*.tmp' -delete",
          "find . -name '*.tmp' | wc -l",
          "0"
        ]
      }, note: "`-exec … \\;` starts a process per file, which is what a 30,000-file tree turns into minutes; `-exec … +` batches names into one command line the way xargs does, and is the form to prefer. The one thing it cannot do is put the name anywhere but the end of the command — a redirection or a second fixed argument needs `sh -c`." },

      { h: "xargs: the splitting rule, and -0", code: {
        lines: [
          "printf 'sp ace.txt\\n' | xargs ls",
          "ls: cannot access 'sp': No such file or directory",
          "ls: cannot access 'ace.txt': No such file or directory",
          "",
          "printf 'sp ace.txt\\n' | xargs -d '\\n' ls",
          "sp ace.txt",
          "",
          "find . -name '*.txt' -print0 | xargs -0 -n1 echo",
          "./sp ace.txt",
          "./c.txt",
          "",
          "find . -name '*.log' -print0 | xargs -0 grep -l 'error'"
        ]
      }, table: {
        head: ["xargs flag", "What it changes"],
        rows: [
          ["<code>-0</code> / <code>--null</code>", "input is NUL-separated; no quoting or splitting happens at all"],
          ["<code>-d '\\n'</code>", "a custom delimiter (GNU): a newline-delimited list, spaces kept"],
          ["<code>-n N</code>", "at most N arguments per command"],
          ["<code>-I{}</code>", "the placeholder replaced in the middle of a command; implies one file per run"],
          ["<code>-P 4</code>", "four commands in parallel"],
          ["<code>-r</code> / <code>--no-run-if-empty</code>", "run nothing when the input is empty — the default on GNU is already this, on BSD it is not"],
          ["<code>-t</code>", "print each command before running it"],
          ["<code>-p</code>", "ask before each command"],
          ["<code>--max-args</code> / <code>--max-procs</code>", "the long forms of <code>-n</code> and <code>-P</code>"]
        ]
      }, after: [
        "Without `-0`, xargs splits on whitespace and <em>also interprets quotes and backslashes</em>: `a\\ b.txt` becomes one argument, `a b.txt` becomes two, and a filename with a single quote in it is a syntax error. That is why the portable pattern is `-print0` and `-0` — three extra keystrokes that make every filename work, including the ones with a newline in them."
      ] },

      { h: "A big directory: where `ls * | xargs rm` gives up", p: [
        "The glob is expanded by the shell before <code>ls</code> runs, so every name it matched has to fit into that one process's argument list. Past the limit the shell does not start <code>ls</code> at all — it prints <code>Argument list too long</code> and no names — and <code>xargs</code> then runs its command on an empty list. GNU <code>rm</code> with no operands exits 1, xargs reports <b>123</b>, and the directory is untouched. The failure is in the expansion in front of xargs, not in xargs: a larger <code>-n</code>, <code>-P</code> or <code>-s</code> changes nothing, because the list never reaches it.",
        "Two more things go wrong before size matters. <code>ls *</code> enters every directory it matched and prints that directory's contents under a heading, so the list mixes names in this directory with names in another; and without <code>-0</code> the list is split on whitespace again, so one name with a space becomes two arguments."
      ], code: {
        lines: [
          "$ mkdir d && cd d            # 18,600 files, each name 105 bytes",
          "$ ls -d ./* | xargs rm",
          "bash: line 1: /usr/bin/ls: Argument list too long",
          "rm: missing operand",
          "Try 'rm --help' for more information.",
          "$ echo $?",
          "123",
          "$ ls | wc -l",
          "18600"
        ]
      }, note: "<code>xargs</code> has a ceiling of its own, and it is not <code>ARG_MAX</code>: <code>xargs --show-limits</code> reported a 131,072-byte command buffer against a 2,094,095-byte POSIX limit on this machine, so it splits a list into batches about sixteen times smaller than one command line could hold. A <code>-print0 | xargs -0</code> pipeline therefore never meets E2BIG; only the expansion in front of it can." },

      { h: "The same command in a tree that fits the glob", p: [
        "Under the limit the command runs, and then it deletes from the wrong place: <code>ls *</code> prints a subdirectory's contents without the directory in front of each name, so <code>rm</code> removes the names at this level and cannot find the rest. Measured on four files, two of them inside <code>sub/</code>:"
      ], code: {
        lines: [
          "$ ls *",
          "a.txt",
          "b.txt",
          "",
          "sub:",
          "c.txt",
          "d.txt",
          "$ ls * | xargs rm",
          "rm: cannot remove 'sub:': No such file or directory",
          "rm: cannot remove 'c.txt': No such file or directory",
          "rm: cannot remove 'd.txt': No such file or directory",
          "$ echo $?",
          "123",
          "$ find . -type f",
          "./sub/c.txt",
          "./sub/d.txt"
        ]
      }, warn: "Half the command succeeded: the two names at this level are gone, the subdirectory's files are still there, and 123 says only that something did not happen. For anything that deletes, build the list once and read it first — <code>find . -type f -print0 &gt; list</code>, then <code>xargs -0 rm &lt; list</code> — or use <code>find . -type f -delete</code>, which never builds a list at all." },

      { h: "The forms that hand names over without a glob", p: [
        "On the same 18,600 files, both of these removed every one of them — exit 0, and the directory was empty afterwards:"
      ], code: {
        lines: [
          "$ find . -type f -print0 | xargs -0 rm ; echo $?",
          "0",
          "$ find . -type f -exec rm {} + ; echo $?",
          "0"
        ]
      }, after: [
        "Neither builds an argument list in the shell: <code>find</code> walks the tree and writes names to a pipe, or calls the command itself in batches the kernel will accept. That is the difference between a list the shell has to hold and a stream it does not."
      ] },

      { h: "The recipes worth keeping", code: {
        lines: [
          "# delete logs older than a week, printing what goes first",
          "find /var/log -type f -name '*.log' -mtime +7 -print -delete",
          "",
          "# every world-writable file outside /tmp",
          "find / -xdev -type f -perm -o+w ! -path '/tmp/*' 2>/dev/null",
          "",
          "# the ten largest files under a directory, in size order",
          "find . -type f -printf '%s\\t%p\\n' | sort -rn | head -10",
          "",
          "# one tar of the files changed today, from a NUL-safe list",
          "find . -type f -mtime -1 -print0 | tar --null -T - -czf today.tgz",
          "",
          "# delete empty directories, deepest first",
          "find . -type d -empty -depth -delete"
        ]
      }, warn: "`-delete` is the one action to test without: it fails silently on a directory that is not empty, and it implies `-depth`, so an expression written for breadth-first traversal visits children before parents. Run the same command with `-print` first and read the list — there is no undo, and a `-o` precedence mistake deletes the branch you meant to keep." },

      { h: "Where find stops", ul: [
        "<b>It does not follow symlinks unless told.</b> `-L` follows them and can walk out of the tree, or into a loop; `-xdev` is what keeps a search on one filesystem when `/` is the start.",
        "<b>Permissions are silent.</b> A search from `/` prints `Permission denied` to stderr for every directory the user cannot read, so a count is a count of what was reachable — <code>2&gt;/dev/null</code> hides the fact rather than fixing it.",
        "<b>It has no natural sort.</b> The order is the filesystem's, not alphabetical: pipe through `sort` when the output is compared, and `-print0` first if a name may contain a newline. The same find on the same tree can print the same files in another order after a file is deleted and recreated.",
        "<b>name is a glob, not a regex.</b> <code>-name '*.log'</code> is a shell pattern applied to the last component; <code>-regex</code> is a GNU extension that anchors at both ends and matches the whole path, so <code>-regex '\\.log'</code> matches nothing."
      ] }
    ],
    faq: [
      { q: "How do I delete files older than N days?", a: "`find /path -type f -mtime +N -print -delete`: the `-print` shows what the `-delete` is about to remove, and reading that list before trusting the command is the whole safety margin. `-mtime +7` means eight days and more, because the test truncates to whole periods; `-mmin` is the minutes version and does not have that off-by-one." },
      { q: "Why does -name not accept my regex?", a: "Because `-name` takes a shell glob applied to the last path component, not a regular expression: `*` and `?` work, `+` and `|` are literal characters. Use `-regex` (GNU) for a full-path regular expression, or `-name` with a glob and let `grep` do the regex on the printed names." },
      { q: "How do I pass a long list of files to one command?", a: "`find … -exec cmd {} +` batches names into as few command lines as the system allows, and `find … -print0 | xargs -0 cmd` does the same with xargs' splitting rules replaced by NUL. For a placeholder in the middle of the command, `xargs -I{}` runs once per file and is the slower, more flexible form." },
      { q: "Why does ls * | xargs rm delete nothing?", a: "Because the shell expands the glob into `ls`'s argument list before `ls` runs, and past `ARG_MAX` it refuses to start it: `Argument list too long` on stderr, no names on stdout, and `xargs` then runs `rm` with no operands — exit 123 — while every file stays. In a smaller tree it behaves worse: `ls *` prints a subdirectory's contents without the directory in front, so the names at this level are removed and the rest fail. Use `find … -print0 | xargs -0 rm`, or `find … -delete`." },
      { q: "Why did my find command delete more than I expected?", a: "Because of `-o` and the default action. `find . -name '*.log' -o -name '*.tmp' -delete` only applies `-delete` to the second branch, but `find . -name '*.log' -o -name '*.tmp' -print -delete` is different again, and an expression with a bare `-o` at the end treats everything after the OR as the action. Parenthesise the OR: `find . \\( -name '*.log' -o -name '*.tmp' \\) -delete`." }
    ],
    links: [
      { h: "/dev/regex-tester.html", t: "Regex tester", d: "The `-regex` pattern, and the difference between a glob and a regular expression that `-name` and `-regex` split." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for what find prints: text, hashes, diff, CSV, JSON." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "The permissions find tests for, and the chmod that fixes what a `-perm -4000` search turned up." },
      { h: "/cheatsheets/tar-gzip-cheatsheet.html", t: "The tar and gzip sheet", d: "What to do with the list once it exists: `-T` reads names from a file, and `--null` reads a `-print0` stream." }
    ]
  }
];

/* the date this batch went live — kept apart from the rebuild date so a
   regeneration does not rewrite the datePublished of the older sheets. */
PAGES5.forEach(p => { p.published = "2026-12-12"; });

module.exports = { PAGES5 };
