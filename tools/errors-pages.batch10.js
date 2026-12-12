/* =====================================================================
   Batch 10 of the /errors/ cluster: five file, date, build and memory
   messages, errors 86-90. Two are Node/OS errors, one is an engine date
   error, one is a build failure that appears when the toolchain's OpenSSL
   moves, and one is the browser asking for a file a deploy has replaced.

     File system:  enoent-no-such-file-or-directory
     Dates:        rangeerror-invalid-time-value
     Toolchain:    err-ossl-evp-unsupported
     Memory:       javascript-heap-out-of-memory
     Browser build: chunk-load-error

   What was read or run for these pages on 12 December 2026 rather than
   remembered:

     ENOENT       one missing file read on Node 22.14.0, and the error
                  object's own fields printed: code ENOENT, errno -2,
                  syscall open, path as given. POSIX errno 2 is ENOENT.
     Date         ECMA-262, Date.prototype.toISOString: a RangeError when
                  [[DateValue]] is NaN; toJSON returns null for a
                  non-finite value. The parse results in the table were run
                  on Node 22.14.0 with the process time zone Asia/Seoul.
     OpenSSL 3    the failure was reproduced: createHash("md4") raises
                  ERR_OSSL_EVP_UNSUPPORTED with "error:0308010C:digital
                  envelope routines::unsupported" on Node 22.14.0 and
                  OpenSSL 3.0.15, and succeeds with --openssl-legacy-provider.
                  Node's 17.0.0 release notes announce OpenSSL 3.0.
     Heap         Node 22.14.0 reported a heap size limit of 2,013 MB on a
                  3.8 GB machine, and a deliberate allocation loop with a
                  48 MB cap printed the "Reached heap limit" fatal line
                  quoted on the page.
     Chunks       webpack's own example bundles show the runtime that names
                  the error: "Loading chunk " + chunkId + " failed." with
                  error.name = 'ChunkLoadError' and an errorType of
                  'timeout', 'error' or 'missing'.

   Same shape as the first eighty-five (see tools/errors-pages.data.js for
   the field list) and the same rules: free public data only, no wallet, no
   promise of profit, no holder count, and every page says what its
   explanation cannot prove.
   ===================================================================== */
"use strict";

const ERRORS10 = [
  /* ======================= 86 · ENOENT ======================= */
  {
    slug: "enoent-no-such-file-or-directory",
    code: "ENOENT",
    short: "ENOENT: no such file or directory",
    eyebrow: "Error 86 · Node file system",
    title: "ENOENT: No Such File or Directory — Which Path Actually Ran?",
    desc: "ENOENT is errno 2 from the operating system: Node opened a path that is not there, often one that is relative to a working directory you did not expect.",
    keywords: "enoent no such file or directory, enoent open, node fs enoent, errno -2, cannot find file node path, enoent docker working directory, fs readfile enoent",
    h1: "ENOENT — the path you gave is not the path that ran",
    lede: "The full line is ENOENT: no such file or directory, open '/app/data/config.json', and it is the operating system's answer rather than Node's: a system call asked to open a path and the kernel replied with errno 2, meaning no such entry exists at that path. The interesting part is almost never the file itself. It is the path: a relative path resolved from a working directory nobody checked, a tilde that the shell expands and fs does not, a filename whose case differs on a case-sensitive filesystem, or a build step that was supposed to create the file and did not run. The path in the message is the one Node tried, which is the one piece of ground truth on the page.",
    definition: "ENOENT is the error code for POSIX errno 2, raised when a file system operation names a path that does not exist, including a path whose parent directory does not exist.",
    quick: {
      head: "The file system answered that the path does not exist — print the absolute path and the cwd",
      lines: [
        "<b>What you see:</b> <code>ENOENT: no such file or directory, open '/app/data/config.json'</code>, with <code>code: 'ENOENT'</code> on the error object.",
        "<b>What it means:</b> the kernel was asked to open that path and nothing was there — not the file, or not one of its parent directories.",
        "<b>The usual cause:</b> a parent directory the process may not traverse (<code>EACCES</code>, not ENOENT), a relative path resolved from a different working directory, a <code>~</code> that fs never expands, a case difference, or a file a build step did not create.",
        "<b>The fix:</b> resolve the path from a known root with <code>path.resolve</code> or <code>import.meta.dirname</code>, log it, and create the directory before writing into it.",
      ],
    },
    sections: [
      /* 2026-12-12: the 28th unattended round measured the boundary and asked
         for it at the top of the cause list, where a reader looks first: a
         parent directory without the execute bit answers EACCES on every
         real call, and only the helpers that return a boolean collapse it
         into "not there". Everything below this section is the second cause. */
      {
        h2: "The first cause: a parent directory the process may not traverse",
        blocks: [
          { p: "Before the file and before the path, the directories in front of it. The kernel resolves a path one component at a time, and every step needs the <b>execute</b> bit — search permission — on the directory it is standing in. Without that bit the answer is <code>EACCES</code>, errno 13, for every operation that passes through the directory, and whether the file exists is never asked." },
          { p: "Measured as an ordinary user on Linux 6.12, against a directory at mode <code>000</code> that holds one file and one name that was never created. Node answered both requests with the same code, which is the whole point:" },
          { table: {
            head: ["Path inside the 000 directory", "Node returned", "errno"],
            rows: [
              ["<code>inner/f.txt</code> — the file is really there", "<code>EACCES</code>", "13"],
              ["<code>inner/absent.txt</code> — no such file", "<code>EACCES</code>", "13"],
            ],
          } },
          { p: "Every real call answers the same way through that directory. What differs is the helpers that turn an error into a boolean, which is where a permission problem starts to read like a missing file:" },
          { table: {
            head: ["Call", "Answer with a 000 parent"],
            rows: [
              ["<code>stat</code>, <code>lstat</code>, <code>access</code>", "<code>EACCES</code>"],
              ["<code>open</code> for reading, <code>open</code> for writing", "<code>EACCES</code>"],
              ["<code>unlink</code>, <code>rename</code>, <code>mkdir</code>, <code>chmod</code>", "<code>EACCES</code>"],
              ["<code>readdir</code>, <code>opendir</code>, <code>chdir</code>", "<code>EACCES</code>"],
              ["<code>fs.existsSync()</code>", "<code>false</code> — reads as <i>not there</i>"],
              ["<code>test -e</code> in a shell", "exit 1 — reads as <i>not there</i>"],
              ["<code>os.path.exists()</code> in CPython", "<code>False</code>"],
              ["<code>ls -l</code> on the parent", "<code>d?????????</code> and <i>Permission denied</i>"]
            ],
          } },
          { warn: "This is the boundary to keep: a missing execute bit is <b>EACCES</b>, not ENOENT. Merging the two is what turns <i>create the file if it is missing</i> into a write inside a directory the process cannot enter, which fails with EACCES a second time — and a caller that only counted the first answer reports that it created nothing and that nothing was wrong." },
          { p: "The mode is one <code>chmod +x</code> away, and the component that stopped the path is named by <code>namei -l path</code>, which prints each directory's mode and marks the first one it could not traverse." },
          { fine: "The same split appears without any permission bit going missing twice: a directory at mode 644 lists its names (<code>r</code>) and opens nothing below it (<code>x</code>). A path of several components can fail at any one of them, and the code is the same whichever one it was." },
        ],
      },
      {
        h2: "What the error object carries",
        blocks: [
          { p: "A Node file system error is an Error with extra fields, and they are more specific than the message. Printing them is the first step, because the message concatenates only some of them." },
          { table: {
            head: ["Field", "Example", "What it tells you"],
            rows: [
              ["<code>code</code>", "<code>'ENOENT'</code>", "The class of failure, stable across platforms."],
              ["<code>errno</code>", "<code>-2</code>", "Node's negative form of errno 2."],
              ["<code>syscall</code>", "<code>'open'</code>", "Which call failed: open, stat, readdir, rename."],
              ["<code>path</code>", "<code>'no-such-dir/x.txt'</code>", "The path exactly as it was passed, not resolved."],
            ],
          } },
          { p: "A file system error with <b>no</b> <code>path</code> at all is not this error. ENOENT is the kernel's answer to an <code>open(2)</code> that was given a name, so the object carries the name exactly as it was passed; if <code>e.path</code> is <code>undefined</code>, the failing call is a different one. On Node v22.14.0, <code>fs.readFileSync()</code> with no argument or with <code>null</code> throws <code>TypeError [ERR_INVALID_ARG_TYPE]</code> carrying only <code>code</code>, because the argument check runs before any system call; <code>fs.readFileSync(42)</code> takes the number as a file descriptor and fails with <code>EBADF</code>, errno <code>-9</code>, from <code>fstat</code>; and <code>fs.readFileSync('a-directory')</code> fails with <code>EISDIR</code> from <code>read</code>, the one file error that legitimately names no path." },
          { p: "The <code>path</code> field being unresolved is the useful detail. If the code passed a relative path, the field shows the relative path, and the missing half of the story is the process's working directory at that moment. Logging <code>process.cwd()</code> next to it turns the two into an absolute path you can test in a terminal." },
          { note: "On Windows the same code appears for a missing file, and the path in the message uses backslashes. A path built with string concatenation and a forward slash can still work, because Windows accepts both, but a path built with the wrong separator inside a quoted argument often does not." },
        ],
      },
      {
        h2: "The working directory, which is the answer more often than the file",
        blocks: [
          { p: "Every relative path is resolved against the process's current working directory, not against the file that contains the code. The two are the same when a program is started from its own project root and different in almost every other case: a cron job, a systemd unit, a Docker container with a different WORKDIR, a test runner that changes directory, or a terminal opened one folder up." },
          { ul: [
            "<b>Check it:</b> <code>console.log(process.cwd())</code> beside the failing path. The pair explains the error in one line.",
            "<b>Pin it:</b> resolve data paths from a known base — <code>path.join(__dirname, 'data', 'config.json')</code> in CommonJS, <code>path.join(import.meta.dirname, ...)</code> in ESM on current Node.",
            "<b>Do not resolve from cwd</b> for files that ship with the code; do resolve from cwd for files the user names on the command line.",
            "<b>In containers,</b> the WORKDIR decides the cwd; a file copied to <code>/app</code> is not found by a process started in <code>/</code> with a relative path.",
          ] },
          { p: "The same program therefore works on a laptop and fails in production without any code difference. That is why the working directory belongs in the error message and, when the failure is in a worker or a scheduled job, in the log line before it." },
        ],
      },
      {
        h2: "Paths that look right and are not",
        blocks: [
          { p: "Several transformations happen between what a person types and what the file system sees, and Node performs fewer of them than a shell does. Each of the following produces ENOENT for a path that looks correct in the source." },
          { table: {
            head: ["Written", "What reached the file system", "Why"],
            rows: [
              ["<code>~/data/x.json</code>", "A directory literally named <code>~</code>", "The shell expands ~; fs does not. Use <code>os.homedir()</code>."],
              ["<code>./Data/X.json</code>", "<code>./Data/X.json</code>", "On Linux and in containers, <code>data/x.json</code> is a different file."],
              ["<code>data\\\\x.json</code> on Linux", "A filename containing a backslash", "Windows accepts either separator; POSIX treats a backslash as a character."],
              ["<code>/app/dist/x.js</code>", "The same path", "The build step that writes dist/ did not run before the process started."],
              ["A symlink target", "The link is fine, the target is not", "ENOENT is raised for a dangling symlink."],
            ],
          } },
          { warn: "A trailing space or a non-breaking space pasted from a document into a filename produces ENOENT with a path that looks identical on screen. When every other cause has been ruled out, print the path with quotes and compare byte lengths." },
        ],
      },
      {
        h2: "Creating before writing, and the parent that is missing",
        blocks: [
          { p: "Writing to a path whose parent directory does not exist raises ENOENT for the write, which reads as though the file were missing. It is the directory that is missing. <code>fs.writeFile</code> does not create intermediate directories, and neither does <code>fs.rename</code> or <code>fs.copyFile</code>." },
          { ol: [
            "Resolve the absolute path you intend to write.",
            "<code>fs.mkdir(path.dirname(target), { recursive: true })</code> — recursive makes a missing parent chain and is a no-op if it already exists.",
            "Then write the file. Do this once per process for a data directory rather than once per write.",
          ] },
          { p: "The same rule applies to a lock file, a cache directory and a log file. A service that starts in a fresh container has none of them, so the first write fails with a message about a file while the actual problem is a directory the image never created." },
        ],
      },
      {
        h2: "Errors that look like ENOENT and are not",
        blocks: [
          { p: "The neighbouring codes point at different causes, and the fix for each is different. Reading the code rather than the message is what separates them." },
          { table: {
            head: ["Code", "errno", "Meaning"],
            rows: [
              ["<code>ENOENT</code>", "2", "No such file or directory — the path is absent."],
              ["<code>EACCES</code>", "13", "Permission denied — the path exists and the process may not open it."],
              ["<code>ENOTDIR</code>", "20", "A component of the path is a file, not a directory."],
              ["<code>EISDIR</code>", "21", "The path is a directory and the call wanted a file."],
              ["<code>ELOOP</code>", "40", "Too many symbolic links — a link loop."],
            ],
          } },
          { fine: "A permissions problem on a parent directory is EACCES at the system call — measured on every call in the first section — and it is the helpers that collapse it: <code>fs.existsSync</code> returned <code>false</code> and <code>test -e</code> returned 1 for a file that was there. When ENOENT and EACCES both appear around one path, compare the calls that produced them: the ones that answer with a boolean are guessing." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the file exists somewhere else, whether the name differs in case, or whether the file is created later by another process. It names the path it tried and nothing about the intent behind it. It also cannot tell you which of the two kinds of absence you have — the file is missing, or a directory on the way is." },
          { p: "It cannot tell you whether the path was built by code you are reading. A helper that joins a base and a name can produce a path that no source line contains, and the message shows only the result." },
          { fine: "A useful habit: when the error is caught, throw a new error whose message includes the resolved absolute path, the cwd and the original code. The next person to see it has the whole answer in the log." },
        ],
      },
    ],
    fix: {
      name: "Resolve the path from a known root and print it",
      intro: "Five steps that separate a missing file from a missing directory and a wrong working directory.",
      steps: [
        ["Print the cwd beside the path", "Log process.cwd() and the error's path field together; a relative path plus the cwd is an absolute path you can test immediately."],
        ["Resolve from a fixed base", "Build the path with path.join(__dirname or import.meta.dirname, ...) for files that ship with the code, so the working directory stops mattering."],
        ["Test the absolute path in a shell", "Run ls or stat on the resolved path; if it exists there, the program is using another path, and the log line shows which."],
        ["Create the parent directory before writing", "Call fs.mkdir(path.dirname(target), { recursive: true }) before the first write, so a missing directory is created rather than reported as a missing file."],
        ["Check the case and the separator", "Compare the filename byte for byte with the directory listing, and use path.join rather than string concatenation so the separator matches the platform."],
      ],
    },
    tools: [
      ["JSON formatter", "A config file that exists but fails to load looks like a path error until the parser names the real character.", "/dev/json-formatter.html"],
      ["Diff checker", "Compare the file you expect with the one on disk, including names, when a deploy copied an older version.", "/dev/diff-checker.html"],
      ["Image compressor", "For an asset pipeline, confirm the source image the build looks for is the one in the folder.", "/dev/image-compressor.html"],
      ["PDF merge", "When the missing file is a document a service writes, reproduce the path from a page that names the absolute file.", "/dev/pdf-merge.html"],
    ],
    faq: [
      ["Why does the file exist but Node says ENOENT?", "Because the path Node resolved is not the path you checked. A relative path is resolved against the process's working directory, which can differ from the terminal you tested in — a container WORKDIR, a cron job, a test runner or an editor's run configuration. Print process.cwd() with the error's path field and the two halves become one absolute path."],
      ["Does Node expand ~ in a path?", "No. Tilde expansion is a shell feature; fs receives the string as written, so '~/data/x.json' means a directory literally named ~ in the current directory. Use os.homedir() and path.join to build the same location, or let the shell expand it before it reaches Node."],
      ["Why does writeFile fail with ENOENT when the file is the thing being created?", "Because the parent directory is missing. fs.writeFile creates a file, not a directory chain, so a target inside a directory that does not exist fails with ENOENT for the file. Call fs.mkdir with recursive: true on path.dirname of the target first."],
      ["How do I tell ENOENT from a permissions problem?", "Read the code field. ENOENT is errno 2 and means the path does not exist; EACCES is errno 13 and means it exists but the process may not open it. One trap: a directory the process cannot traverse can be reported as ENOENT by some operations, so check the permissions of every directory in the chain when both appear."],
    ],
    related: ["err-connection-refused", "err-ossl-evp-unsupported", "module-not-found-cant-resolve"],
  },

  /* ======================= 87 · Invalid time value ======================= */
  {
    slug: "rangeerror-invalid-time-value",
    code: "Invalid Date",
    short: "RangeError: Invalid time value",
    eyebrow: "Error 87 · JavaScript dates",
    title: "RangeError: Invalid Time Value — The Date Holds NaN",
    desc: "toISOString throws RangeError: Invalid time value when the Date is Invalid Date, whose time value is NaN: the parse that failed, seconds read as milliseconds, and the guard.",
    keywords: "rangeerror invalid time value, invalid time value toisostring, invalid date javascript, date parse nan, new date invalid, timestamp seconds milliseconds date, json stringify date null",
    h1: "Invalid time value — the Date object holds NaN",
    lede: "The line reads RangeError: Invalid time value and it comes from a Date object that already knows it is invalid. A Date is a number of milliseconds since 1970 plus a few rules; when the input cannot be turned into such a number, the object is created holding NaN, prints as Invalid Date, and throws this RangeError the moment a method that must produce a real instant is called. The error is therefore never the first thing that went wrong: it is the second. The first was a parse that returned NaN, a timestamp in seconds handed to a constructor that expects milliseconds, or a month of 13. This page follows the value backwards from the error to the string or number that produced it.",
    definition: "Invalid time value is the RangeError a Date throws when its internal time value is NaN, which happens when the constructor or parser could not interpret the input as a date.",
    quick: {
      head: "The Date is Invalid Date — find the input that produced NaN before you format it",
      lines: [
        "<b>What you see:</b> <code>RangeError: Invalid time value</code> from <code>toISOString()</code>, or a page that prints <code>Invalid Date</code> where a date should be.",
        "<b>What it means:</b> the Date's time value is NaN. <code>new Date('not a date')</code>, <code>new Date('')</code> and <code>new Date(undefined)</code> all produce it.",
        "<b>The three usual inputs:</b> a string the parser cannot read, a 10-digit Unix timestamp passed as milliseconds, and a month or day out of range such as <code>2026-13-01</code>.",
        "<b>The fix:</b> check <code>Number.isNaN(date.getTime())</code> before formatting, and convert seconds to milliseconds at the boundary where they arrive.",
      ],
    },
    sections: [
      {
        h2: "What the object is before the error",
        blocks: [
          { p: "A Date holds one number: the time value, milliseconds from 1 January 1970 UTC, which may be negative. Every getter converts that number according to a rule, and every string method assumes the number is a real instant. When the value is NaN there is no instant to convert, so methods that must return a string or a component throw instead of inventing one." },
          { p: "ECMA-262 is exact about the two throwing cases in <code>toISOString</code>: a RangeError if the time value is NaN, and a RangeError if the value corresponds to a year that cannot be represented in the date-time string format. Everything else about the object is still usable — the object exists, its prototype methods are there, and printing it gives the string Invalid Date." },
          { table: {
            head: ["Expression", "Result on Node 22.14.0"],
            rows: [
              ["<code>new Date('not a date')</code>", "<code>Invalid Date</code>; <code>toISOString()</code> throws"],
              ["<code>new Date('')</code>", "<code>Invalid Date</code> — an empty string is not a date"],
              ["<code>new Date(undefined)</code>", "<code>Invalid Date</code> — undefined is not a number"],
              ["<code>new Date(null)</code>", "<code>1970-01-01T00:00:00.000Z</code> — null coerces to 0"],
              ["<code>new Date('2026-13-01')</code>", "<code>Invalid Date</code> — month 13 does not exist"],
              ["<code>String(new Date(NaN))</code>", "<code>'Invalid Date'</code>"],
              ["<code>JSON.stringify({ d: new Date(NaN) })</code>", "<code>{\"d\":null}</code> — toJSON returns null, not an error"],
            ],
          } },
          { fine: "The last two rows explain the confusing reports: a page can show Invalid Date where the error never fires, and a JSON body can carry null where a date was meant. Neither throws, which is why the RangeError usually appears later and somewhere else." },
        ],
      },
      {
        h2: "Seconds, milliseconds and digit counts",
        blocks: [
          { p: "A Unix timestamp in seconds has 10 digits today; in milliseconds it has 13. The Date constructor takes milliseconds, so a seconds value is read as a moment in January 1970 rather than as a failure — a wrong answer that looks like a date, which is worse than an error." },
          { p: "The table below is from actual constructor calls. Note the third row: a numeric string is not a timestamp at all, and the parser refuses it rather than converting, which is the difference between a 10-digit number and a 10-digit string." },
          { table: {
            head: ["Input", "Result"],
            rows: [
              ["<code>new Date(1755000000)</code>", "<code>1970-01-21T07:30:00.000Z</code> — read as milliseconds"],
              ["<code>new Date(1755000000000)</code>", "A 2025 instant — the same moment in milliseconds"],
              ["<code>new Date('1755000000')</code>", "<code>Invalid Date</code> — a digit string is not a date"],
              ["<code>Number('1755000000')</code>", "<code>1755000000</code> — the conversion that is needed first"],
            ],
          } },
          { warn: "The convention differs by source: JavaScript, Java and most databases use milliseconds, while Unix tools, Solana's block times and many APIs use seconds. Convert at the boundary where the value enters the program — <code>seconds * 1000</code> — and store milliseconds internally, so no formatter has to guess." },
        ],
      },
      {
        h2: "Strings the parser accepts are fewer than they look",
        blocks: [
          { p: "The date-time string format is a subset of ISO 8601, and the behaviour of anything outside it is implementation-defined. That is why a string that parses in Chrome can return NaN in Safari: the specification does not require either behaviour for the rest." },
          { table: {
            head: ["String", "Result here", "Note"],
            rows: [
              ["<code>2026-12-12</code>", "<code>2026-12-12T00:00:00.000Z</code>", "Date-only forms are UTC by the standard."],
              ["<code>2026-12-12T09:00</code>", "Local time", "A date-time without an offset is local time."],
              ["<code>12/12/2026</code>", "<code>2026-12-11T15:00:00.000Z</code>", "Parsed as local midnight in Asia/Seoul; format not in the standard."],
              ["<code>0</code> (string)", "<code>1999-12-31T15:00:00.000Z</code>", "A V8 extension: read as 2000-01-01 local. Do not rely on it."],
              ["<code>2026-13-01</code>", "<code>Invalid Date</code>", "Month out of range is a failure, not a rollover."],
            ],
          } },
          { p: "The practical rule is to parse only strings the spec defines: <code>YYYY-MM-DD</code>, and date-times with an explicit offset or Z. Anything else — a locale format, a slash-separated date, a month name — belongs to a library or to an explicit parser you control, and it should be tested with the input that actually arrives." },
        ],
      },
      {
        h2: "Where the NaN comes from in real code",
        blocks: [
          { p: "The error appears at the formatter, but the NaN is created earlier. These are the producers that account for most of it, and each has a boundary where the check belongs." },
          { ul: [
            "<b>An API field that is missing or null:</b> <code>new Date(data.created_at)</code> with a null field gives Invalid Date; validate the shape before constructing.",
            "<b>A form input:</b> an empty date field posts an empty string, and <code>new Date('')</code> is Invalid Date; check the string is non-empty before parsing.",
            "<b>Arithmetic on dates:</b> adding to an invalid date keeps NaN; the first invalid value poisons every later computation, so check at the first parse.",
            "<b>A timezone-less string from a database:</b> some drivers return a string without an offset; whether it is local or UTC depends on the driver, and a wrong assumption is a different bug from NaN.",
            "<b><code>Date.parse</code> on user text:</b> it returns NaN rather than throwing, so the NaN travels until a formatter meets it.",
          ] },
          { note: "Sorting and comparing are safe with NaN — comparisons are false and sort order becomes unstable rather than throwing. That is why invalid dates can sit in a list for a long time and only fail when a page formats them." },
        ],
      },
      {
        h2: "The guard, and where it belongs",
        blocks: [
          { p: "The check is one line: <code>Number.isNaN(d.getTime())</code>, or equivalently <code>isNaN(d)</code>, and it should run at the boundary where a date enters the system rather than at every formatter. A parse helper that returns a Date or throws a named error makes the failure legible where it happens." },
          { ol: [
            "Normalise the input: trim the string, reject the empty one, convert a numeric string to a number explicitly.",
            "Convert units once, at the boundary: seconds to milliseconds, microseconds to milliseconds.",
            "Construct the Date and check the result; do not assume the constructor succeeded.",
            "Store a Date or an ISO string internally, never a mix of strings and numbers.",
            "Format only a validated value, and give the formatter a fallback for the missing case instead of letting it throw.",
          ] },
          { p: "For display, <code>toLocaleString</code> and <code>toString</code> do not throw on an invalid date — they return the words Invalid Date. That is a safer failure for a table cell than a thrown error, and it is worth knowing which of the two your formatter does." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which input produced the NaN, because the Date object does not keep one: it holds only the number, and NaN carries no provenance. It cannot tell you whether the value was a bad string, an out-of-range component or a missing field — all three become the same NaN." },
          { p: "It cannot tell you whether the instant was supposed to be in local time or UTC. A date parsed without an offset is local by the standard, and a date-only string is UTC; the object stores an instant and forgets how it was written." },
          { fine: "Log the raw input at the parse, not the Date at the format. The string that produced NaN is the only thing that can explain it, and by the time toISOString throws, that string is long gone." },
        ],
      },
    ],
    fix: {
      name: "Validate at the parse and convert units once",
      intro: "Five steps that stop a NaN from travelling from the data source to a formatter.",
      steps: [
        ["Log the raw input", "Print the value and its type immediately before new Date(value); a null, an empty string and a 10-digit number are three different bugs with one symptom."],
        ["Convert seconds to milliseconds at the boundary", "If the source is a Unix timestamp in seconds, multiply by 1000 once where it enters the program and document that everything inside uses milliseconds."],
        ["Check the constructed date", "Use Number.isNaN(d.getTime()) after the constructor and throw a named error that includes the input, so a bad value fails where it arrived."],
        ["Accept only the strings the standard defines", "Parse YYYY-MM-DD and date-times with an offset; send locale formats and month names through an explicit parser with a test for the real input."],
        ["Give the formatter a missing-value path", "Render an em dash or a labelled placeholder for an absent date rather than calling toISOString on it, so a gap in the data is not an exception on the page."],
      ],
    },
    tools: [
      ["Timestamp converter", "Paste the 10- or 13-digit value and see which unit it is being read as, in UTC and in your zone.", "/dev/timestamp-converter.html"],
      ["Timezone converter", "Compare the same instant in two zones before deciding whether a stored value is local or UTC.", "/dev/timezone-converter.html"],
      ["Date calculator", "Work out what a 30- or 280-day offset lands on without hand-counting months, and see the result as a date rather than a number.", "/dev/date-calculator.html"],
      ["JSON formatter", "Read the API field that feeds the Date and see whether it is a string, a number or null before the constructor meets it.", "/dev/json-formatter.html"],
    ],
    faq: [
      ["Why does toISOString throw while printing the date shows Invalid Date?", "Because printing calls toString, which is defined to return the words Invalid Date for a NaN time value, while toISOString must produce a real instant in the standard format and cannot. The object is invalid in both cases; only one of the two methods refuses to work with it."],
      ["Why is my 2026 date showing as January 1970?", "Because the value was passed as seconds and read as milliseconds. A Date constructor argument is milliseconds since the epoch, so 1,755,000,000 — about ten digits — is a moment about 20 days after 1 January 1970. Multiply by 1000 at the point where a seconds value enters the program."],
      ["What is the difference between new Date(null) and new Date(undefined)?", "null coerces to the number 0, so the result is 1 January 1970 UTC. undefined fails the conversion, so the time value is NaN and the object is Invalid Date. That asymmetry is a good reason to normalise values explicitly rather than relying on the constructor's coercion."],
      ["Is it safe to compare or sort dates that are invalid?", "Comparison does not throw: every comparison with NaN is false, so sorting produces an unstable order rather than an exception, and equality checks fail silently. The error appears later, at a formatter. Validate before the value enters a collection rather than after it has been sorted."],
    ],
    related: ["json-unexpected-end-of-input", "cannot-read-properties-of-undefined", "json-unexpected-token-lt"],
  },

  /* ======================= 88 · OpenSSL 3 digest ======================= */
  {
    slug: "err-ossl-evp-unsupported",
    code: "OpenSSL 3",
    short: "error:0308010C:digital envelope routines",
    eyebrow: "Error 88 · Node build",
    title: "error:0308010C:digital envelope routines::unsupported",
    desc: "ERR_OSSL_EVP_UNSUPPORTED on Node 17 and later: OpenSSL 3 dropped md4 from its default provider, so webpack 4's hash fails. Three fixes, and why the flag is last.",
    keywords: "error:0308010c digital envelope routines unsupported, err_ossl_evp_unsupported, openssl legacy provider webpack, node 17 webpack error, digital envelope routines::unsupported react scripts, md4 openssl 3",
    h1: "digital envelope routines::unsupported — md4 left the default provider",
    lede: "The line is long and looks like a system fault: Error: error:0308010C:digital envelope routines::unsupported, thrown from a build that worked yesterday. It is not a system fault. Node 17 began shipping OpenSSL 3.0, and OpenSSL 3 moved the MD4 digest out of its default provider; webpack 4 asks for MD4 to hash its bundles, the request reaches the library, and the library refuses. The build tool is old, the OpenSSL is new, and the error is the seam between them. This page shows exactly which call fails, why the same code works on Node 16, and the three fixes in order of how much future they leave you.",
    definition: "ERR_OSSL_EVP_UNSUPPORTED is Node's wrapper around OpenSSL's error 0308010C, raised when a digest or cipher is not available in the loaded OpenSSL providers — most often MD4 on OpenSSL 3.",
    quick: {
      head: "Webpack is asking OpenSSL 3 for md4 — upgrade the hash, or restore the provider",
      lines: [
        "<b>What you see:</b> <code>Error: error:0308010C:digital envelope routines::unsupported</code>, with <code>code: 'ERR_OSSL_EVP_UNSUPPORTED'</code>, during a build rather than at runtime.",
        "<b>What it means:</b> something called <code>crypto.createHash('md4')</code>; OpenSSL 3 keeps md4 in the legacy provider, and Node loads only the default one.",
        "<b>Why now:</b> Node 17 was the first release with OpenSSL 3.0. The same project on Node 16 has OpenSSL 1.1.1 and builds.",
        "<b>The fixes:</b> upgrade to webpack 5, set <code>output.hashFunction</code> to <code>sha256</code>, or run Node with <code>--openssl-legacy-provider</code> as a last resort.",
      ],
    },
    sections: [
      {
        h2: "What the error is made of",
        blocks: [
          { p: "The message is OpenSSL's, passed through Node. The leading 0308010C is a packed error code — library, function and reason — and the readable half says the digital envelope routines do not support the operation requested. Node attaches its own code, ERR_OSSL_EVP_UNSUPPORTED, to the same error object, which is the string to search for." },
          { p: "Reproduced on Node 22.14.0 with OpenSSL 3.0.15, the call that produces it is one line: <code>crypto.createHash('md4')</code>. With <code>--openssl-legacy-provider</code> the same call returns a hash object and hashing the letter a gives bde52cb31de33e46245e05fbdbd6fb24, which is the known MD4 digest. Without the flag, it throws this error before any data is hashed." },
          { table: {
            head: ["Call", "OpenSSL 1.1.1 (Node 16)", "OpenSSL 3 (Node 17+)"],
            rows: [
              ["<code>createHash('md4')</code>", "Works", "Throws ERR_OSSL_EVP_UNSUPPORTED"],
              ["<code>createHash('md5')</code>", "Works", "Works"],
              ["<code>createHash('sha256')</code>", "Works", "Works"],
              ["<code>createHash('md4')</code> with legacy provider", "Works", "Works"],
            ],
          } },
          { note: "The change is in OpenSSL's provider architecture, not in Node's API. A digest that moved to the legacy provider is still implemented; it is simply not loaded unless asked for, because the algorithms there are considered too weak for new use." },
        ],
      },
      {
        h2: "Why a bundle build wants MD4 at all",
        blocks: [
          { p: "Webpack names its output files after a hash of their contents: main.4f3a9c.js. The hash has to be fast, stable across machines and short enough for a filename, and webpack 4 chose MD4 for that job. Nothing about the bundle's security depends on the digest — it is a cache key — but the call goes through Node's crypto module, so the algorithm's availability in OpenSSL decides whether the build runs." },
          { p: "That is why the error appears at 90 percent of the build, after compilation: hashing happens when the assets are emitted, so the project compiles and then fails while naming the files. It is also why a build that only serves from memory — a dev server — may work while a production build fails." },
          { warn: "The same error can come from another dependency that hashes with MD4, such as an old loader or a plugin that fingerprints assets, and from scripts that call md4 directly. Search the lockfile for md4 users before deciding which fix applies." },
        ],
      },
      {
        h2: "Fix one: the hash function webpack uses",
        blocks: [
          { p: "Webpack exposes the algorithm as configuration. Setting <code>output.hashFunction</code> to a digest OpenSSL 3 keeps in its default provider is a one-line change that leaves the rest of the build alone, and it is the right first move on webpack 4 because it is reversible and needs no flag in the environment." },
          { p: "Webpack 5 defaults to xxhash64 on 64-bit platforms and falls back to a JS implementation where it cannot use the native one, so projects that can upgrade stop hitting this class of failure altogether. Upgrading is a larger change than a hash setting, which is why the order below is hash first, upgrade second, provider last." },
          { table: {
            head: ["Project", "Change", "Effect"],
            rows: [
              ["webpack 4", "<code>output.hashFunction: 'sha256'</code>", "Builds run; filenames change once."],
              ["webpack 5", "No change needed", "Uses xxhash64, not MD4."],
              ["Other bundler calling md4", "Configure its hash option", "Depends on the tool's own setting."],
              ["Cannot change the tool", "Legacy provider flag", "Builds run; the weak digest stays in use."],
            ],
          } },
          { fine: "Changing the hash function changes every emitted filename once, so the first deploy after it invalidates caches. That is a normal cost of a build change and worth doing at a quiet moment rather than during an incident." },
        ],
      },
      {
        h2: "Fix two: the runtime flag, and what it costs",
        blocks: [
          { p: "<code>node --openssl-legacy-provider</code>, or the same value in <code>NODE_OPTIONS</code>, tells Node to load OpenSSL's legacy provider alongside the default one. It works — verified on Node 22.14.0 — and it is the fastest way to unblock a team that cannot change the build today." },
          { ul: [
            "<b>Scope:</b> it applies to the whole process, so every dependency that hashes and every TLS connection in that process runs with the legacy provider loaded.",
            "<b>Portability:</b> it must be set wherever the build runs — a CI image, a Docker build step, a colleague's machine — which is one more environment difference to keep in sync.",
            "<b>Future:</b> it depends on the legacy provider existing in the OpenSSL build that ships with the Node version in use, and that is a dependency on a compatibility shim, not on an interface.",
            "<b>Security posture:</b> loading a provider of weak algorithms for a cache key is not the same as using one for a password. The flag itself is not a vulnerability; keeping it forever is a sign of an un-upgraded toolchain.",
          ] },
          { warn: "Putting the flag in a package.json script is fine; putting it in a global NODE_OPTIONS on a shared machine makes every Node process on that machine weaker for one project's build. Prefer a per-project script or a CI environment variable." },
        ],
      },
      {
        h2: "The third option, which is not a fix",
        blocks: [
          { p: "Downgrading to Node 16 removes the error because OpenSSL 1.1.1 still contains MD4. It also removes every security update since Node 16 reached end of life, and it puts the project on a runtime that will not receive fixes. It is a way to keep an old build running for a week, not a way to run a project." },
          { p: "The same applies to pinning a container image to an old Node tag to make one build pass. If the image is the only place the build runs, the project is now on an unsupported runtime and nobody is watching for its CVEs." },
          { fine: "The clean end state is a build tool that does not ask for MD4: webpack 5, or webpack 4 with a different hash function. Everything else is a decision about how long the old tool stays." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you which dependency called createHash('md4'). The stack trace goes through the crypto module into native code, and the frame that chose the algorithm is often in a plugin whose name appears only higher up. It cannot tell you whether the digest is used for a cache key or for something security-relevant, and that distinction decides whether the flag is acceptable." },
          { p: "It cannot tell you whether the build would have succeeded on the same Node with a different OpenSSL build. A distribution can compile Node against a different OpenSSL configuration, so two machines with the same node --version can disagree." },
          { fine: "Search the stack for the first frame inside node_modules; that package is the one to configure or upgrade. Its own documentation will name the hash option faster than any guess." },
        ],
      },
    ],
    fix: {
      name: "Move the build off MD4, then the toolchain",
      intro: "Five steps in the order that leaves the project in a supported state.",
      steps: [
        ["Confirm the algorithm is MD4", "Check the stack for the first node_modules frame and search its source for md4; the error text alone does not name the caller."],
        ["Set output.hashFunction to sha256", "In webpack 4, change output.hashFunction to 'sha256' and rebuild; expect every emitted filename to change once."],
        ["Upgrade the bundler if the change is cheap", "Webpack 5 defaults to xxhash64, so the dependency on MD4 disappears and future Node upgrades stop resurfacing the error."],
        ["Use --openssl-legacy-provider only as a stopgap", "Set it in the project's build script or the CI environment, not globally, and record the reason and the removal date next to it."],
        ["Keep Node current", "Upgrade the runtime rather than pinning an old one; the flag and the hash fix both work on current Node, and an end-of-life runtime is a separate risk."],
      ],
    },
    tools: [
      ["UUID / hash generator", "Hash a string with sha256 in the tab and compare it with what a build tool reports, to see which digest is being used.", "/dev/uuid-hash.html"],
      ["Diff checker", "Compare two lockfiles or two build configs when the error appears on one machine and not the other.", "/dev/diff-checker.html"],
      ["Base64 encoder", "For build outputs that are base64 wrapped, decode before comparing the two bundles.", "/dev/base64-url.html"],
      ["JSON formatter", "Read the package.json and the tsconfig that decide which bundler and which Node flags a build actually runs with.", "/dev/json-formatter.html"],
    ],
    faq: [
      ["Why did this start after a Node upgrade?", "Because Node 17 was the first release to ship OpenSSL 3.0, and OpenSSL 3 no longer loads MD4 in its default provider. The build tool did not change; the library underneath it did. A project on Node 16 has OpenSSL 1.1.1, where MD4 is available, which is why the same code builds there and fails here."],
      ["Is --openssl-legacy-provider unsafe?", "It loads OpenSSL's legacy provider, which contains algorithms considered too weak for new cryptographic use. For a build that uses MD4 as a filename hash the risk is small, but the flag applies to the whole process, so any TLS or hashing code in that process also runs with the provider available. It is a stopgap, not a configuration to keep."],
      ["Can I just change the hash function?", "On webpack 4 yes: output.hashFunction accepts any digest Node's crypto supports, and 'sha256' is in the default provider. The cost is that every emitted filename changes once, so browser caches miss on the first deploy after the change. That is cheaper than a runtime on an unsupported Node."],
      ["Why does the error appear only in a production build?", "Because hashing happens when assets are emitted, and a dev server often serves from memory without writing hashed files. The compilation finishes, the assets are named, and the failure appears near the end of the build rather than at the start — which is why it looks like a different kind of error from a compile failure."],
    ],
    related: ["module-not-found-cant-resolve", "chunk-load-error", "enoent-no-such-file-or-directory"],
  },

  /* ======================= 89 · Heap out of memory ======================= */
  {
    slug: "javascript-heap-out-of-memory",
    code: "Heap OOM",
    short: "JavaScript heap out of memory",
    eyebrow: "Error 89 · Node runtime",
    title: "JavaScript Heap Out of Memory: Where the Allocation Went",
    desc: "FATAL ERROR: Reached heap limit, Allocation failed — JavaScript heap out of memory: what Node's default cap is, how to read the GC trace, and the fix order.",
    keywords: "javascript heap out of memory, fatal error reached heap limit allocation failed, ineffective mark-compacts near heap limit, node max-old-space-size, node out of memory build, heap snapshot near heap limit",
    h1: "JavaScript heap out of memory — the cap, the allocation and the trace",
    lede: "The line is fatal and Node exits: FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory. Nothing was thrown into your code and nothing can be caught; V8 tried to grow the heap for one more allocation, the heap was already at its limit, and the process aborted. The two things worth knowing before changing anything are that the limit is a number you can read and that the line above the fatal one names which generation filled: old space means long-lived data accumulated, new space means allocation churn outran collection. This page shows the measured limits, the trace the collector prints just before the abort, and the order of fixes that keeps the ceiling where it is.",
    definition: "JavaScript heap out of memory is V8's fatal error when an allocation cannot be satisfied within the heap size limit, which by default depends on the machine's memory and can be raised with --max-old-space-size.",
    quick: {
      head: "The heap reached its cap — find what is retained before raising the cap",
      lines: [
        "<b>What you see:</b> <code>FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory</code>, and the process exits rather than throwing.",
        "<b>What it means:</b> V8's old space is full and the collector could not free enough; this is retained data, not a slow leak in the abstract.",
        "<b>The numbers here:</b> Node 22.14.0 reported a heap limit of 2,013 MB on a 3.8 GB machine; a 48 MB cap was enough to reproduce the fatal line in under a second.",
        "<b>The fix order:</b> stop loading everything into memory, then find the retention with a heap snapshot, and raise <code>--max-old-space-size</code> only after that.",
      ],
    },
    sections: [
      {
        h2: "The limit is a number, and it is not the machine's memory",
        blocks: [
          { p: "V8 divides its heap into spaces and puts a cap on the whole. On Node 22.14.0 on a machine with 3.8 GB of memory, <code>v8.getHeapStatistics().heap_size_limit</code> reported 2,013 MB. The same script on a larger machine reports a larger number, because the default is derived from available memory rather than fixed — which is why a container with a low memory limit crashes where a laptop does not." },
          { table: {
            head: ["Space", "What lives there", "Symptom when it fills"],
            rows: [
              ["Old space", "Objects that survived a few collections", "Reached heap limit: retained data grew."],
              ["New space", "Short-lived allocations", "Allocation failed during churn; often a loop creating objects."],
              ["Large object space", "Objects above a size threshold", "A few huge buffers or strings count against the heap."],
              ["External memory", "Buffers outside the heap", "Counted separately; a Buffer flood can exhaust the process without filling old space."],
            ],
          } },
          { note: "The default cap is a safety feature. A process that grows without a limit takes the whole machine down, including whatever else runs on it; a process that aborts at a known ceiling leaves a clear failure and a log line. Raising the ceiling is a decision about the machine, not a fix for the code." },
        ],
      },
      {
        h2: "Reading the fatal output",
        blocks: [
          { p: "Node prints the collector's last few cycles before it aborts. The lines are dense, and three parts matter: the size before and after a collection, the words that say why the collection ran, and the type of collection." },
          { table: {
            head: ["Fragment", "Meaning"],
            rows: [
              ["<code>Mark-Compact 41.6 (58.5) -&gt; 41.5 (58.5) MB</code>", "41.6 MB used before, 41.5 after — almost nothing was freed."],
              ["<code>allocation failure</code>", "The collection ran because an allocation could not be satisfied."],
              ["<code>Ineffective mark-compacts near heap limit</code>", "Older wording: repeated collections freed almost nothing."],
              ["<code>Reached heap limit Allocation failed</code>", "Current wording of the same end state."],
              ["<code>&lt;--- JS stacktrace ---&gt;</code>", "The frames that were allocating when the limit was hit."],
            ],
          } },
          { p: "A before-and-after pair that barely moves is the signature of retention: the collector is working and the objects are reachable, so it cannot free them. A pair that drops sharply and then climbs again is a churn problem, where the process allocates faster than it can collect." },
        ],
      },
      {
        h2: "The five shapes that fill a heap",
        blocks: [
          { p: "Most production cases are one of these, and each has a different remedy. The heap snapshot is what tells them apart, but the shape of the code usually points at the answer first." },
          { ol: [
            "<b>Reading a whole file into memory.</b> <code>readFile</code> on a 2 GB log builds a 2 GB string, and a JSON.parse of it doubles that. Streaming is the fix and it is the same code with a different reader.",
            "<b>An unbounded collection.</b> A Map or array that accumulates one entry per request, per token, per socket — a cache with no eviction policy is the most common single cause.",
            "<b>A build compiling a large project.</b> Webpack and TypeScript hold the module graph in memory; the answer is a bigger cap for the build process, not a code change.",
            "<b>A leak through listeners or timers.</b> A listener added per request on a shared emitter, or an interval that captures a large object, keeps the object alive forever.",
            "<b>One enormous string or buffer.</b> Repeated concatenation in a loop, or a Buffer per row, can exhaust either the heap or external memory depending on where it lives.",
          ] },
          { warn: "External memory is not the heap. A process that dies while <code>heap_size_limit</code> looks fine may have exhausted Buffer or ArrayBuffer memory, and the fatal line for that is different. Check <code>external_memory</code> in the same statistics before concluding the heap is the problem." },
        ],
      },
      {
        h2: "Finding the retention with a snapshot",
        blocks: [
          { p: "A heap snapshot is a file that lists every reachable object and who holds it. Taking one at the moment of failure is the difference between guessing and knowing, and Node can do it automatically when the heap approaches its limit." },
          { ul: [
            "<b><code>--heapsnapshot-near-heap-limit=1</code></b> writes a snapshot when the heap nears the limit, before the process aborts.",
            "<b><code>--inspect</code> plus a snapshot from the DevTools Memory panel</b> works interactively for a reproducible workload.",
            "<b><code>process.memoryUsage()</code></b> logged on a timer shows the trend and which component — heapUsed, external, rss — is climbing.",
            "<b>Compare two snapshots</b> taken minutes apart: the objects that grew are the retention, and the retainer path names the variable holding them.",
          ] },
          { p: "The snapshot is a large file — often several times the heap size — so write it to a volume with room and delete it after reading. A snapshot on a full disk turns an out-of-memory incident into a disk incident." },
        ],
      },
      {
        h2: "Raising the cap, and when that is the answer",
        blocks: [
          { p: "<code>--max-old-space-size=4096</code>, or <code>NODE_OPTIONS=--max-old-space-size=4096</code>, raises the old-space limit to 4 GB. It is the correct answer for a batch job that legitimately needs to hold a large dataset, and the wrong answer for a service whose retention grows over time: the same leak now aborts an hour later, on a machine under more pressure." },
          { table: {
            head: ["Situation", "Reasonable action"],
            rows: [
              ["A build or a one-off script needs more room", "Raise the cap for that process only, and note it in the script."],
              ["A long-running service grows steadily", "Find the retention; the cap only moves the failure."],
              ["A container is killed instead of aborting", "The container memory limit is lower than the heap limit; set both deliberately."],
              ["Node aborts with the default cap on a small machine", "Check the machine's memory first — the default already scales with it."],
            ],
          } },
          { fine: "For a container, the heap limit and the container memory limit have to be chosen together: a heap that can reach 4 GB inside a 1 GB container is killed by the kernel before V8 ever prints its fatal line, and the log shows nothing." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you what allocated the memory. The fatal line names the last allocation, not the one that started the growth, and the stack it prints is where the process died rather than where the data was retained. It also cannot distinguish a leak from a legitimate peak: both fill the heap, and only the trend over time separates them." },
          { p: "It cannot tell you whether the memory was heap, external or resident. A process can die for any of the three, and the first two have their own fatal lines. It cannot tell you the container's limit either, which is often the number that actually killed the process." },
          { fine: "One number answers more than any trace: heapUsed over time, logged every few seconds. A rising line is retention, a flat line with spikes is a peak, and a line that follows requests is churn." },
        ],
      },
    ],
    fix: {
      name: "Find what is retained, then decide about the cap",
      intro: "Five steps from the fatal line to a change that keeps the process inside its budget.",
      steps: [
        ["Read the pair of numbers in the trace", "A collection that frees almost nothing means retention; a large drop followed by a climb means churn. The two lead to different fixes."],
        ["Log heapUsed over time", "Print process.memoryUsage() on a timer and watch heapUsed, external and rss; the one that climbs names the kind of memory."],
        ["Take a snapshot near the limit", "Run with --heapsnapshot-near-heap-limit=1 and compare two snapshots; the retainers of the growing objects are the answer."],
        ["Stream instead of buffering", "Replace readFile with a stream for large files, page database results, and put a bound and an eviction policy on every cache."],
        ["Then raise the cap if the workload needs it", "For builds and batch jobs set --max-old-space-size deliberately and keep it below the container's memory limit; for services, fix the retention first."],
      ],
    },
    tools: [
      ["JSON formatter", "A JSON document parsed whole is one of the largest single allocations in Node; check its size before parsing it into memory.", "/dev/json-formatter.html"],
      ["CSV to JSON converter", "A large CSV converted to objects multiplies in memory; convert a sample and measure the ratio.", "/dev/csv-json-converter.html"],
      ["Diff checker", "Compare two heap summaries or two log excerpts when a memory trend changed on a particular deploy.", "/dev/diff-checker.html"],
      ["Word counter", "For text pipelines, measure the input's real size before a split or a regex pass holds it all in memory.", "/dev/word-counter.html"],
    ],
    faq: [
      ["What is Node's default heap limit?", "It is derived from the machine's available memory rather than a fixed number. Node 22.14.0 reported a heap size limit of 2,013 MB on a machine with 3.8 GB of memory. That is why the same application can abort on a small container and run on a laptop, and why the limit has to be chosen together with the container's memory limit."],
      ["Does --max-old-space-size fix it?", "It raises the ceiling, so the process survives longer. For a build or a batch job whose working set is genuinely large, that is the right change. For a service whose memory grows over time it only postpones the abort, and it may turn a clean fatal error into a container kill by the kernel, which leaves no V8 message at all."],
      ["What is the difference between the two fatal messages?", "Ineffective mark-compacts near heap limit is the older wording, common on Node 12 to 14, and Reached heap limit Allocation failed is the current one. Both mean the same thing: the collector ran, freed almost nothing, and the heap could not grow. The numbers before and after each collection tell you whether it was retention or churn."],
      ["Why does the process exit instead of throwing?", "Because the failure happens in the allocator, not in JavaScript. There is no frame to throw from and no value to return, so V8 calls abort and the process ends. That is why no try/catch sees it and why the only in-process signal is the trace printed before the abort."],
    ],
    related: ["maximum-call-stack-size-exceeded", "chunk-load-error", "enoent-no-such-file-or-directory"],
  },

  /* ======================= 90 · ChunkLoadError ======================= */
  {
    slug: "chunk-load-error",
    code: "ChunkLoad",
    short: "ChunkLoadError: Loading chunk failed",
    eyebrow: "Error 90 · Browser build",
    title: "ChunkLoadError: Loading Chunk Failed After a Deploy",
    desc: "ChunkLoadError means the browser asked for a hashed chunk file that the deploy had already replaced: the stale tab, the CDN cache, and the fix on both sides.",
    keywords: "chunkloaderror, loading chunk failed, chunkloaderror nextjs, webpack chunk load error, chunk load error after deploy, lazy route reload, stale chunk 404",
    h1: "ChunkLoadError — the chunk file was replaced before it was fetched",
    lede: "The console shows ChunkLoadError: Loading chunk 8123 failed, sometimes with (missing: https://app.example.com/_next/static/chunks/8123.4f3a9c.js) after it, and the page was fine a minute ago. What happened is a race between a deploy and a tab. The page was built with one set of hashed filenames; the deploy replaced the server's files with a new set; the tab then tried to load a route it had not visited yet and asked for a chunk whose name only the old build knew. The server answered 404 because the file no longer exists, and the loader reported it as this error. The fix is partly in the app — handle the failure and reload — and partly in how the server and CDN serve index.html and hashed assets.",
    definition: "ChunkLoadError is the error a code-splitting loader raises when a dynamically imported chunk cannot be loaded, which after a deploy usually means the hashed file the page expects no longer exists.",
    quick: {
      head: "The old build's chunk is gone — reload the page, and stop caching the HTML that names it",
      lines: [
        "<b>What you see:</b> <code>ChunkLoadError: Loading chunk 8123 failed</code>, with <code>(missing: ...)</code>, <code>(error: ...)</code> or <code>(timeout: ...)</code> after it.",
        "<b>What it means:</b> the browser requested a chunk file by a hashed name, and the server no longer has a file with that name.",
        "<b>Why after a deploy:</b> a new build replaced the files, and the open tab still holds the old manifest that names them.",
        "<b>The two fixes:</b> catch the error and reload once, and serve index.html uncached while caching hashed assets as immutable.",
      ],
    },
    sections: [
      {
        h2: "The runtime that raises it",
        blocks: [
          { p: "Webpack's JSONP chunk loader is a small function in every bundle. For a dynamic import it builds the URL from a public path and a chunk id, appends a script tag, and listens for load and error. When the script fails, it fills in an Error object it created earlier and rejects the promise." },
          { p: "The message and the fields are visible in webpack's own example bundles, which print the loader's source. The message is <code>'Loading chunk ' + chunkId + ' failed.\\n(' + errorType + ': ' + realSrc + ')'</code>, and the name is set to <code>'ChunkLoadError'</code>, with <code>error.type</code> holding the errorType and <code>error.request</code> the URL. That is why the console line names a chunk number and a URL rather than a file and a line of code." },
          { table: {
            head: ["Suffix", "errorType", "What it means"],
            rows: [
              ["<code>(missing: url)</code>", "<code>missing</code>", "The script fired load but did not register the chunk — often a 404 page served with 200, or a runtime error in the chunk."],
              ["<code>(error: url)</code>", "<code>error</code>", "The script failed to load — a network error, a 404, a CORS or integrity failure."],
              ["<code>(timeout: url)</code>", "<code>timeout</code>", "Neither load nor error fired within the loader's timeout."],
            ],
          } },
          { note: "Not every bundler uses this name. Vite reports a failed dynamic import as a TypeError about a module script, and Next.js wraps the same failure in its own error. The shape of the cause — a hashed file that the server no longer has — is the same, and so is the fix." },
        ],
      },
      {
        h2: "Why a deploy causes it",
        blocks: [
          { p: "A production build names its chunks after a hash of their contents: 8123.4f3a9c.js. The page's HTML references a small set of entry files, and those files contain the manifest that knows all the other hashed names. When a new build is deployed, every filename can change, and the old files are usually deleted." },
          { ol: [
            "The user opens the app and loads index.html and the entry bundle from build A.",
            "A deploy publishes build B and removes build A's files.",
            "The user navigates to a route that is lazily loaded; the manifest from build A asks for a chunk with build A's hash.",
            "The server has no such file and answers 404, so the loader raises ChunkLoadError.",
          ] },
          { p: "The window is as wide as the time between a user loading the page and the deploy. A user who leaves a tab open overnight has a very wide window; a user who loads the page after the deploy gets build B and never sees the error. That is why the reports cluster right after each release." },
          { warn: "The same error without a deploy usually means a cache problem instead: the HTML was cached from an old build, or a CDN served a stale index.html while the assets were replaced. The cause is the same mismatch, reached by a different path." },
        ],
      },
      {
        h2: "The caching rule that prevents most of it",
        blocks: [
          { p: "The filenames carry content hashes, so a given URL's contents never change. That makes two different caching policies correct, and applying the same one to both is what breaks. HTML must be revalidated; hashed assets can be cached for a year." },
          { table: {
            head: ["Resource", "Cache-Control", "Reason"],
            rows: [
              ["<code>index.html</code>", "<code>no-cache</code> (revalidate every time)", "It names the current build's files."],
              ["Hashed JS and CSS", "<code>public, max-age=31536000, immutable</code>", "The URL changes when the content does."],
              ["A service worker script", "<code>no-cache</code>", "The browser checks it for updates on navigation."],
              ["An API response", "Depends on the data", "Not part of the build's naming scheme."],
            ],
          } },
          { p: "An index.html cached for an hour keeps serving a page from a build that no longer exists for up to an hour after every deploy, and every lazily loaded route in it fails. That single header accounts for a large share of the reports that are not the deploys themselves." },
        ],
      },
      {
        h2: "Handling it in the app",
        blocks: [
          { p: "A failed chunk load is recoverable: the file may exist under a new name by the time the page reloads. The standard handling is to catch the error at the router or the import boundary, reload once, and show a message rather than a blank screen." },
          { ul: [
            "<b>Reload once, with a guard:</b> store a flag in sessionStorage and reload if it is not set, so a genuinely broken deploy does not reload in a loop.",
            "<b>Reload the document, not the route:</b> location.reload() fetches the current index.html and with it the current manifest.",
            "<b>Wrap the lazy import:</b> a helper that retries the import once and then reloads is the least invasive place for this logic.",
            "<b>Keep a boundary:</b> an error boundary around the routed area keeps the rest of the app usable while one chunk fails.",
          ] },
          { p: "A retry of the same URL is usually pointless — the file is gone — but a retry of the import after a reload uses the new build's manifest, which is exactly what is needed. That is why the fix is a reload rather than an exponential backoff on the fetch." },
          { note: "A service worker that precaches old chunks can reproduce this error on every navigation after a deploy. If the app has one, check that it updates its cache on activate and does not serve chunks from a stale cache." },
        ],
      },
      {
        h2: "Telling it apart from the neighbours",
        blocks: [
          { p: "Three errors look similar in a console and have different causes: a chunk that 404s, a chunk that loads but throws, and a request the browser blocked before it was made." },
          { table: {
            head: ["Symptom", "What it is", "Where to look"],
            rows: [
              ["ChunkLoadError (error: url)", "The chunk request failed", "Network tab: status 404, 403 or a CORS block"],
              ["ChunkLoadError (missing: url)", "The chunk loaded and did not register", "The chunk's own console error; often a mismatched runtime"],
              ["ChunkLoadError (timeout: url)", "No event fired", "Slow network, a proxy that stalls, an extension blocking the script"],
              ["A stack trace inside a chunk", "The chunk loaded and threw", "The source map for that chunk"],
            ],
          } },
          { fine: "One common mismatch: a runtime chunk from one build alongside chunks from another, which happens when the HTML and the entry bundle come from different caches. The runtime then loads names that were never emitted, and every lazy route fails with the same message." },
        ],
      },
      {
        h2: "What this error cannot tell you",
        blocks: [
          { p: "It cannot tell you the HTTP status of the chunk request, because the loader only sees that the script element failed. A 404, a 403 from a WAF and a CORS rejection look identical to it. The Network tab holds the status, and it is the first place to look." },
          { p: "It cannot tell you whether the deploy is the cause. A stale cache, a misconfigured proxy, an ad blocker and an integrity mismatch all produce the same failure. The URL in the message distinguishes them only when it shows a hash that no longer exists in the build output." },
          { fine: "Compare the hash in the message with the current build's asset manifest. A hash from a previous build is a deploy race; a hash that is in the current build is a serving problem, and the two need different people to fix them." },
        ],
      },
    ],
    fix: {
      name: "Reload once, and stop caching the HTML that names the chunks",
      intro: "Five steps that recover the open tab and close the window for the next deploy.",
      steps: [
        ["Read the suffix and the URL", "Check whether the message says missing, error or timeout, and whether the hash belongs to the current build; that decides whether it is a deploy race or a serving problem."],
        ["Check the chunk request in the Network tab", "A 404 for a hashed file that the current build does not contain is the deploy window; a 403 or a CORS block is a server or CDN rule."],
        ["Catch the import and reload once", "Wrap lazy imports or the router's loader, reload the document on success of no retry, and guard the reload with sessionStorage so a broken deploy cannot loop."],
        ["Serve index.html with no-cache", "Set Cache-Control: no-cache on the HTML and immutable long-lived caching on the hashed assets, so an open page never keeps an obsolete manifest."],
        ["Keep old assets briefly and update the service worker", "Leave the previous build's files in place for a deploy or two if storage allows, and make the service worker drop stale caches on activate."],
      ],
    },
    tools: [
      ["Diff checker", "Compare the current asset manifest with the hash in the error message to prove which build the tab was on.", "/dev/diff-checker.html"],
      ["UUID / hash generator", "Hash a chunk to see the digest shape your build emits, and compare it with the name in the error.", "/dev/uuid-hash.html"],
      ["JSON formatter", "Read the build manifest or the router's route table when a lazy route's chunk id does not match what the server serves.", "/dev/json-formatter.html"],
      ["Base64 encoder", "For inline chunk loaders or data URLs, decode the payload to see which chunk name it references.", "/dev/base64-url.html"],
    ],
    faq: [
      ["Why does ChunkLoadError appear only for some users?", "Because it depends on when a tab was loaded relative to a deploy. A user whose page was open before the deploy holds an old manifest and asks for files that no longer exist; a user who loads the page after the deploy gets the new build and never sees it. That timing is also why the reports cluster right after each release."],
      ["Is it safe to reload automatically?", "Once, yes, and it usually works because the reload fetches the current HTML and its manifest. Guard it with a flag in sessionStorage so a build that is genuinely broken cannot reload forever, and show a message with a manual reload button when the guard is already set."],
      ["What does (missing: ...) mean compared with (error: ...)?", "The suffix is the event type the loader saw. error means the script failed to load, which is the 404 or network case. missing means the script fired its load event but did not register the chunk, which often happens when a server returns an HTML error page with a 200, or when the chunk executes and throws. timeout means neither event fired."],
      ["Does caching the assets longer help?", "Yes, for the hashed files: their names change with their content, so a year-long immutable cache is correct and makes reloads cheap. The HTML is the piece that must not be cached, because it is what names the current build's files. Caching both for the same duration is what creates the mismatch."],
    ],
    related: ["hydration-failed-text-content", "module-not-found-cant-resolve", "err-ossl-evp-unsupported"],
  },
];

module.exports = { ERRORS10 };
