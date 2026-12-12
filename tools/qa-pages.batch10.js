#!/usr/bin/env node
/* =====================================================================
   Batch 10 (2026-12-12): ten more developer answers, taking the cluster
   from one hundred to one hundred and ten.

   Every number on these pages was produced on 12 December 2026 by
   running the command shown, in this container, as uid 1000:

     Node v22.14.0, bash 5.2.37, GNU coreutils 9.7, Python 3.12.16,
     SQLite 3.46.1 through CPython, git 2.47.3, curl 8.14.1,
     Linux 6.12.118 x86_64, PAGE_SIZE 4096, ARG_MAX 2,097,152.

   Two answers quote a first-party document instead of a local run, and
   say so where they do it: the byte-range rules from RFC 9110, the
   PostgreSQL NOT IN paragraph from the 19 manual, and the round()
   paragraph from the Python 3 library reference. The coreutils rule is
   quoted from src/timeout.c at tags v9.0, v9.1 and v9.7.

   The 28th unattended round found that readFile's EISDIR carries no
   `path` field; that observation became the first answer here.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "node-readfile-eisdir-no-path",
    group: "developer",
    date: "2026-12-12",
    tag: "Node · file system",
    question: "Why does fs.readFile on a directory say EISDIR with no path?",
    shortQ: "readFile on a directory: EISDIR, and no path in the error",
    title: "readFile on a Directory: EISDIR With No Path in the Error | AutoCat",
    desc: "fs.readFile on a directory throws EISDIR from read(2), not from open(2), so the error object has errno -21 and a syscall but no path field at all. What to log instead.",
    keywords: "eisdir node, readFile directory error, eisdir no path field, errno 21, fs.readFileSync is a directory, node error path undefined, eisdir vs enoent",
    lede: "The message is <code>EISDIR: illegal operation on a directory, read</code> and it does not name the directory. That is not a truncation: the error object has no <code>path</code> field, because the system call that failed was <code>read(2)</code> on an already-open file descriptor, and a read does not carry a pathname. The open that came before it succeeded — on a directory, <code>open(2)</code> is legal.",
    short: [
      { b: "The code is EISDIR, errno 21.", t: "On Node v22.14.0 the object holds <code>errno: -21</code>, <code>code: 'EISDIR'</code> and <code>syscall: 'read'</code>; the message is <code>EISDIR: illegal operation on a directory, read</code>." },
      { b: "The path is missing because read(2) failed, not open(2).", t: "<code>fs.openSync('d', 'r')</code> returns a descriptor, and the read after it fails; a read has no argument to put in <code>path</code>, so the error has only <code>errno, code, syscall</code>." },
      { b: "Check the type before reading, and print the path yourself.", t: "One <code>fs.statSync(p).isDirectory()</code> turns a message with no directory in it into an error that names the directory." }
    ],
    blocks: [
      {
        h: "The error, field by field",
        p: [
          "A directory and a missing file, read by the same call, on Node v22.14.0:"
        ],
        code: {
          lines: [
            "$ mkdir d",
            "$ node -e 'const fs = require(\"node:fs\");",
            "  for (const p of [\"d\", \"nope\"]) {",
            "    try { fs.readFileSync(p); } catch (e) {",
            "      console.log(p, \"=>\", e.code, e.errno, e.syscall, JSON.stringify(e.path));",
            "      console.log(\"   keys:\", Object.keys(e).join(\",\"));",
            "      console.log(\"   message:\", e.message);",
            "    }",
            "  }'",
            "d => EISDIR -21 read undefined",
            "   keys: errno,code,syscall",
            "   message: EISDIR: illegal operation on a directory, read",
            "nope => ENOENT -2 open \"nope\"",
            "   keys: errno,code,syscall,path",
            "   message: ENOENT: no such file or directory, open 'nope'",
          ],
        },
      },
      {
        h: "Why the path is absent: the failed call has no pathname",
        p: [
          "Every file system error Node raises is the string the libuv binding builds from the failing system call, and the fields it can fill are the arguments that call took. For a path-based call, that is the path: <code>open(2)</code> takes one, so an ENOENT carries <code>syscall: 'open'</code> and <code>path: 'nope'</code>.",
          "<code>fs.readFile</code> is two calls. It opens the path — and on Linux, opening a directory read-only succeeds, so no error is raised there — and then it reads from the descriptor into memory. <code>read(2)</code> takes a descriptor, a buffer and a length. The kernel refuses with errno 21 because the descriptor points at a directory, and there is no pathname anywhere in that call for the binding to copy."
        ],
        code: {
          lines: [
            "// the open works; the read after it is what fails",
            "const fd = fs.openSync(\"d\", \"r\");   // returns 3, no throw",
            "fs.readSync(fd, Buffer.alloc(16), 0, 16, 0);",
            "// Error: EISDIR: illegal operation on a directory, read",
          ],
        },
      },
      {
        h: "When no path is passed at all: a TypeError, not an EISDIR",
        p: [
          "The two errors above both reached a system call, which is why one of them has a <code>path</code> and the other has none. The third shape is a call that never got that far: with no argument, or with <code>null</code>, Node's own argument check refuses before anywhere near the kernel, and the object carries only <code>code</code> — no <code>errno</code>, no <code>syscall</code>, no <code>path</code>. That is the shape to compare against when a log line shows a file error with no filename.",
          "The five calls below were run against one directory named <code>d</code> and one name that does not exist, on Node v22.14.0:"
        ],
        code: {
          lines: [
            "const fs = require(\"node:fs\");",
            "for (const [label, call] of [",
            "  [\"no argument   \", () => fs.readFileSync()],",
            "  [\"null          \", () => fs.readFileSync(null)],",
            "  [\"42 (a number) \", () => fs.readFileSync(42)],",
            "  [\"'d' (a folder)\", () => fs.readFileSync(\"d\")],",
            "  [\"'nope'        \", () => fs.readFileSync(\"nope\")],",
            "]) {",
            "  try { call(); } catch (e) {",
            "    console.log(label, e.name, e.code, e.errno, e.syscall, JSON.stringify(e.path));",
            "  }",
            "}",
            "",
            "no argument     TypeError ERR_INVALID_ARG_TYPE undefined undefined undefined",
            "null            TypeError ERR_INVALID_ARG_TYPE undefined undefined undefined",
            "42 (a number)   Error EBADF -9 fstat undefined",
            "'d' (a folder)  Error EISDIR -21 read undefined",
            "'nope'          Error ENOENT -2 open \"nope\""
          ]
        },
        after: [
          "Two details in that output are worth keeping. A <b>number</b> is not rejected: Node reads it as a file descriptor, so <code>42</code> fails later with <code>EBADF</code> from <code>fstat</code> — a path that arrives as a number from <code>Number()</code> or a JSON field fails one call further along and says nothing about a file. And the argument check is <b>synchronous even for the callback form</b>: <code>fs.readFile(undefined, cb)</code> throws out of the call and the callback never runs, while <code>fs.promises.readFile(undefined)</code> returns a rejected promise with the same <code>ERR_INVALID_ARG_TYPE</code>."
        ],
        table: {
          head: ["Call", "Error", "Fields", "Where it was refused"],
          rows: [
            ["<code>fs.readFileSync('nope')</code>", "<code>ENOENT</code>", "errno, code, syscall, <b>path</b>", "<code>open(2)</code> — the kernel"],
            ["<code>fs.readFileSync('d')</code>", "<code>EISDIR</code>", "errno, code, syscall", "<code>read(2)</code> — the kernel, after a successful open"],
            ["<code>fs.readFileSync()</code>", "<code>TypeError</code> <code>ERR_INVALID_ARG_TYPE</code>", "<b>code only</b>", "Node's argument check, before any system call"],
            ["<code>fs.readFileSync(42)</code>", "<code>EBADF</code>", "errno, code, syscall", "<code>fstat(2)</code> — 42 was taken as a descriptor"]
          ]
        }
      },
      {
        h: "The same situation in five notations",
        p: [
          "The errno is the kernel's, so every language has to answer with it, and each one chooses a different amount of context to attach. Read as uid 1000 on the same directory:"
        ],
        table: {
          head: ["Call", "syscall", "path", "What it printed"],
          rows: [
            ["<code>fs.readFileSync('d')</code>", "<code>read</code>", "none", "<code>EISDIR</code>, errno <code>-21</code>, no directory named"],
            ["<code>fs.readFileSync('nope')</code>", "<code>open</code>", "<code>'nope'</code>", "<code>ENOENT</code>, errno <code>-2</code>"],
            ["<code>open('d')</code> in CPython", "—", "the filename", "<code>IsADirectoryError</code>, errno <code>21</code>, <code>[Errno 21] Is a directory: 'd'</code>"],
            ["<code>cat d</code> in POSIX sh", "—", "the filename", "<code>cat: d: Is a directory</code>, exit status 1"],
            ["<code>fs.readdirSync('nope')</code>", "<code>scandir</code>", "<code>'nope'</code>", "<code>ENOENT</code> with the path attached"],
          ],
        },
        after: [
          "The Python line is the contrast worth keeping: the same errno, and the filename printed, because CPython raises the exception from the call that received the filename. Node raises it from the call that received the descriptor."
        ],
      },
      {
        h: "The fix that puts the path back",
        p: [
          "A guard before the read costs one <code>stat</code> and makes the next message actionable. <code>throwIfNoEntry: false</code> keeps a missing file from throwing out of the guard, so the read that follows still raises the real ENOENT:"
        ],
        code: {
          lines: [
            "function readFileOrExplain(p) {",
            "  const st = fs.statSync(p, { throwIfNoEntry: false });",
            "  if (st && st.isDirectory()) {",
            "    throw new Error(\"readFile() got a directory: \" + path.resolve(p));",
            "  }",
            "  try {",
            "    return fs.readFileSync(p);",
            "  } catch (e) {",
            "    e.message = e.message + \" (\" + path.resolve(p) + \")\";",
            "    throw e;",
            "  }",
            "}",
          ],
        },
        p: [
          "The try/catch is the part that covers the rest of the cases: a symlink that points at a directory, a mount that changes between the stat and the read, and any error whose fields are thinner than you expected. Appending the resolved path to the message leaves the code, errno and syscall untouched, so a caller that branches on <code>e.code</code> keeps working."
        ],
      },
      {
        h: "The four errno values this question hides behind",
        p: [
          "A directory on the wrong side of a file call is one of four related answers, and the fix differs for each:"
        ],
        table: {
          head: ["errno", "Name", "Raised when"],
          rows: [
            ["2", "<code>ENOENT</code>", "the path does not exist, or a parent directory on the way does not"],
            ["13", "<code>EACCES</code>", "the path exists and the process may not open it"],
            ["20", "<code>ENOTDIR</code>", "a component of the path is a file where a directory was needed"],
            ["21", "<code>EISDIR</code>", "the call wanted a file and the path is a directory"],
          ],
        },
        note: "A path with a trailing slash on a regular file is ENOTDIR, not EISDIR: the kernel was asked for the contents of something that is not a directory. Both are the same mistake seen from opposite sides."
      },
      {
        h: "What this error cannot tell you",
        p: [
          "It cannot tell you which directory, because <code>path</code> is undefined — and a log line that prints only <code>err.message</code> leaves nothing to search for. It cannot tell you whether the path was a directory all along or became one between the open and the read, which is possible on a directory that is being renamed under the process.",
          "It also cannot tell you that the caller passed a directory on purpose. <code>fs.readFile</code> has no mode that reads a directory, so the answer is always the same: a directory has entries, not bytes, and the bytes have to come from <code>fs.readdir</code> or from a file inside it."
        ],
      },
    ],
    links: [
      { h: "/qa/node-readfile-vs-createreadstream.html", t: "readFile against createReadStream", d: "The same two calls measured on memory: when the whole file in a buffer costs more RSS than a stream, with the numbers." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "stat, ls, errno and the file-system calls used here, on one page you can keep open in a terminal." },
    ],
    faq: [
      { q: "Is EISDIR a Node error or a kernel error?", a: "A kernel error. errno 21 is EISDIR on Linux and on macOS, and Node reports it with a negative errno (-21) plus the syscall name. Node adds the message text; the code and the errno come from the operating system, so the same call on Windows answers with a different code and a different message." },
      { q: "Why does fs.readFileSync('dir') not throw at the open?", a: "Because open(2) is allowed on a directory when the flags ask only for reading; Linux returns a descriptor and leaves the refusal to the read. Some platforms refuse at the open, which is why the same program can report EISDIR on one system and EACCES or an open-time error on another." },
      { q: "How do I list a directory then?", a: "fs.readdir or fs.opendir. readdir returns the names, opendir returns an iterator of dirents that tells you the type of each entry without a second stat. Neither returns the contents of a file inside." },
      { q: "Does appending the path to e.message break anything?", a: "It does not touch e.code, e.errno or e.syscall, and those are what callers branch on, so it is safe. Anything that matches the exact message text — a log filter, an alert rule — will see the new suffix, which is the point of adding it." },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "bash-kill-sigquit-background-ignored",
    group: "developer",
    date: "2026-12-12",
    tag: "bash · signals",
    question: "Why is kill -QUIT silently ignored on a bash background job?",
    shortQ: "kill -QUIT on a background job: delivered, then discarded",
    title: "kill -QUIT Is Ignored in a Bash Background Job (SigIgn Proof) | AutoCat",
    desc: "A background job started by a script inherits SIGQUIT and SIGINT ignored, so kill -QUIT exits 0, the process keeps running and wait returns 0. /proc/PID/status shows the mask.",
    keywords: "kill -QUIT ignored, bash background job signal ignored, sigign 0000000001001006, wait returns 0 after kill, sigquit core dump, trap QUIT, bash job control signals",
    lede: "The <code>kill</code> command exits 0 and the process is still there a moment later. Nothing failed: the signal was delivered and the kernel discarded it, because a job started with <code>&amp;</code> from a script inherits SIGQUIT and SIGINT set to <i>ignore</i>. The evidence is in <code>/proc/PID/status</code>, and the consequence is worse than a lost signal — <code>wait</code> then blocks until the job finishes on its own and returns 0, which reads like a clean kill.",
    short: [
      { b: "The child inherits SIGQUIT and SIGINT ignored.", t: "A job started with <code>&amp;</code> showed <code>SigIgn: 0000000001001006</code> — SIGINT (2), SIGQUIT (3), SIGPIPE (13) and SIGXFSZ (25) — while the script itself showed only <code>0000000001001000</code>." },
      { b: "kill -QUIT exits 0 and changes nothing.", t: "<code>kill -QUIT $pid</code> returned 0 and the process was still running 0.2 s later; <code>wait</code> returned 0 when the sleep ended by itself, not 131." },
      { b: "Use TERM, or reset the disposition in the child.", t: "With <code>kill -TERM</code> the same script's <code>wait</code> returned 143. A Python child, which resets signals at exec, died from QUIT with returncode -3." }
    ],
    blocks: [
      {
        h: "The measurement",
        p: [
          "bash 5.2.37 on Linux 6.12, run as an ordinary user. The script starts a background job, reads the job's signal mask out of /proc, sends SIGQUIT, then checks whether the process is still alive:"
        ],
        code: {
          lines: [
            "#!/bin/bash",
            "sleep 3 &",
            "pid=$!",
            "grep -E 'SigIgn|SigCgt' /proc/$pid/status",
            "kill -QUIT $pid; echo \"kill -QUIT exit: $?\"",
            "sleep 0.2",
            "if kill -0 $pid 2>/dev/null; then echo \"after QUIT: still running\"; fi",
            "kill -TERM $pid; echo \"kill -TERM exit: $?\"",
            "wait $pid; echo \"wait after TERM: $?\"",
          ],
        },
        after: [
          "Output, verbatim: <code>SigIgn: 0000000001001006</code>, <code>SigCgt: 0000000000000000</code>, <code>kill -QUIT exit: 0</code>, <code>after QUIT: still running</code>, <code>kill -TERM exit: 0</code>, <code>wait after TERM: 143</code>."
        ],
      },
      {
        h: "Reading the mask: four bits are set",
        p: [
          "The value is a 64-bit mask printed as hex, and a signal is bit <i>n − 1</i> for signal <i>n</i>. Four bits are set in <code>0000000001001006</code>:"
        ],
        table: {
          head: ["Hex bit", "Signal", "Where the disposition came from"],
          rows: [
            ["<code>0x2</code>", "SIGINT (2), Ctrl-C", "bash sets it for a background job so a terminal interrupt does not take the job down with the script"],
            ["<code>0x4</code>", "SIGQUIT (3), Ctrl-\\", "set at the same moment, by the same rule"],
            ["<code>0x1000</code>", "SIGPIPE (13)", "ignored by the shell before it runs anything, inherited from there"],
            ["<code>0x1000000</code>", "SIGXFSZ (25)", "same origin as SIGPIPE — a shell that ignores a file-size overflow survives a bad redirect"],
          ],
        },
        p: [
          "The parent script's own mask was <code>0000000001001000</code> — the same two bits for SIGPIPE and SIGXFSZ, without the two the background child gains. That difference is the whole answer: bash adds SIGINT and SIGQUIT to the ignored set when it starts a job asynchronously, so <code>kill -0</code> keeps working on the job while a stray Ctrl-\\ from the terminal does not kill it.",
          "The mask says <i>ignore in this process</i>, not <i>block</i>. A blocked signal is delivered the moment it is unblocked; an ignored one is thrown away by the kernel, and nothing in the process can tell it arrived at all — that is why <code>kill</code> reports success and no trap runs."
        ],
      },
      {
        h: "What wait returns, and why 0 is the dangerous part",
        p: [
          "Terminating a process with a signal has a conventional shell status of 128 + the signal number: 131 for SIGQUIT, 143 for SIGTERM, 137 for SIGKILL. None of those appeared for QUIT. The <code>wait</code> after an ignored QUIT returned <b>0</b> — the status of the sleep that finished normally, seconds later. A script written as <code>kill -QUIT $pid; wait $pid; echo \"$?\"</code> reports a clean stop while the process ran to completion.",
          "In the measured script the job was still alive 0.2 s after the signal, so the loop that followed simply did not see a difference. The sequence below is the trap in one line: a supervisor that treats that 0 as success stops watching a process it never stopped."
        ],
        table: {
          head: ["Signal sent", "wait status", "Process"],
          rows: [
            ["SIGTERM", "<code>143</code>", "gone"],
            ["SIGKILL", "<code>137</code>", "gone, cannot be caught"],
            ["SIGQUIT from a bash background job", "—", "still running, signal discarded"],
            ["SIGQUIT, then the job finishes on its own", "<code>0</code>", "gone after its full runtime"],
          ],
        },
      },
      {
        h: "The shell you type it in decides too",
        p: [
          "The ignore above is one bash sets for the job it starts. bash also sets SIGQUIT to ignore for its own non-interactive process, which is the same rule one level up: the same line that kills in dash returns 0 in bash, and a script file gives the same 0 as <code>-c</code> does."
        ],
        code: {
          lines: [
            "$ bash -c 'kill -QUIT $$; echo \"rc=$?\"'",
            "rc=0",
            "$ dash -c 'kill -QUIT $$; echo \"rc=$?\"'",
            "Quit",
            "$ echo $?",
            "131"
          ]
        },
        after: [
          "<code>Quit</code> there is the outer shell's report of a job killed by signal 3 — dash's <code>echo</code> never ran — and no <i>(core dumped)</i> follows because <code>ulimit -c</code> is 0 in this container. Signal, handler table and target can be identical while the outcome differs by shell, which is why the disposition in <code>/proc</code> is the thing to read and the exit status alone is not."
        ]
      },
      {
        h: "The same signal in a process that resets it",
        p: [
          "The inheritance is bash's, not the kernel's default. SIGQUIT's default disposition is <i>terminate and dump core</i>, so a process that starts with a clean mask dies from it. CPython's <code>subprocess</code> restores SIGPIPE, SIGXFZ, SIGINT and SIGQUIT to the default in the child before <code>execve</code>, which is what <code>restore_signals=True</code> means, and the difference is visible:"
        ],
        code: {
          lines: [
            "import subprocess, signal, time",
            "p = subprocess.Popen([\"sleep\", \"5\"])",
            "time.sleep(0.2)",
            "print(open(f\"/proc/{p.pid}/status\").read().split(\"SigIgn:\")[1].split()[0])",
            "p.send_signal(signal.SIGQUIT)",
            "print(p.wait())",
            "",
            "# 0000000000000000",
            "# -3",
          ],
        },
        p: [
          "<code>-3</code> is Python's notation for <i>killed by signal 3</i>; in a shell it is the same event as status 131. Same signal, same signal handler table, opposite outcome, and the only difference is which dispositions the parent left behind."
        ],
      },
      {
        h: "Three ways to actually stop the job",
        p: [
          "Pick by what the job needs to do on the way out:"
        ],
        ul: [
          "<b>Use SIGTERM.</b> It is not in bash's ignored set for a background job, it can be trapped, and a program that flushes on it has the chance to. <code>kill -TERM</code> gave status 143 in the same script.",
          "<b>Reset the mask in the child.</b> Start the job as <code>bash -c 'trap - QUIT; exec program'</code> or set the disposition in the program itself; SIGQUIT then arrives as the default action, core dump included.",
          "<b>Run it in the foreground of a wrapper.</b> The ignore is applied to asynchronous jobs, so a foreground command keeps the default disposition: a <code>sleep 5</code> run in the foreground of the same script died from QUIT with status <b>131</b> — at the cost of the supervisor being occupied while it waits.",
          "<b>If it must die whatever it wants, use SIGKILL.</b> No mask, no trap, no cleanup: status 137 and no chance to write a last line."
        ],
        warn: "Do not decide a process is gone because <code>kill</code> returned 0. <code>kill</code> reports whether the signal could be sent, not whether it did anything. Send TERM, then poll with <code>kill -0</code> until it fails, then escalate to KILL."
      },
      {
        h: "What this cannot tell you",
        p: [
          "The mask is read from <code>/proc</code>, which exists on Linux and not on macOS or the BSDs; on those systems the cause is the same but the evidence is <code>ps -o pid,ignored</code> or a small C program. It also cannot tell you whether the program installed its own SIGQUIT handler after starting — a handler would show up in <code>SigCgt</code>, and the value measured here was zero, which is why the signal vanished rather than running code.",
          "And it says nothing about the terminal: in an interactive shell with job control, a foreground job has SIGQUIT at its default, so Ctrl-\\ on it dumps core, while the same job started with <code>&amp;</code> in a script does not. The behaviour follows the job control mode, not the program."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "The bash cheat sheet", d: "trap, kill, wait and the status codes a script branches on, with the 128 + signal rule spelled out." },
      { h: "/qa/linux-timeout-kill-signal-exit-code.html", t: "What timeout returns when it kills", d: "124 for most signals, 137 for KILL, and the line in coreutils that decides which one you get." },
    ],
    faq: [
      { q: "Does this happen in a terminal, or only in a script?", a: "Both, and job control is not what decides it. POSIX requires a shell to set SIGINT and SIGQUIT to ignore for an asynchronous list, which is what a job started with & is; a script run with job control off (set +m) showed the same 0x1006 mask as a terminal job. What differs is that an interactive shell also prints the job's fate, so the discarded signal is visible there and silent in a script." },
      { q: "Is the signal queued and delivered later?", a: "No. An ignored signal is discarded by the kernel at delivery; there is no queue and no pending flag for it. A blocked signal is the one that waits, and /proc/PID/status shows that separately in SigBlk." },
      { q: "Why does bash ignore SIGPIPE too?", a: "So that a shell built-in which writes into a closed pipe — a here-string, a pipeline stage — gets a write error it can report instead of dying mid-script. The disposition is inherited by children, which is why grep, sleep and everything else report SigIgn with that bit set." },
      { q: "How do I confirm the signal was ignored rather than lost?", a: "Read SigIgn before the kill and compare with the process's own trap list. If the bit is set in SigIgn, the signal was delivered and dropped by the kernel; if SigCgt has the bit, a handler ran instead. The value 0 in SigCgt is what makes this case unambiguous." },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "linux-timeout-kill-signal-exit-code",
    group: "developer",
    date: "2026-12-12",
    tag: "Linux · exit codes",
    question: "Why does timeout -s KILL return 137 instead of 124?",
    shortQ: "timeout returns 124, but 137 when the signal was KILL",
    title: "timeout -s KILL Exits 137, Not 124: The coreutils Rule | AutoCat",
    desc: "GNU timeout answers 124 when it times a command out — except when the signal it sent was SIGKILL, where it answers 137. The line that does it, in timeout.c, with the measured table.",
    keywords: "timeout exit code 124, timeout -s KILL 137, timeout kill exit status, timeout preserve-status, coreutils timeout source, bash exit 124 vs 137, timeout --foreground",
    lede: "The manual says a command that times out exits 124. Measured on coreutils 9.7, that is true for TERM, INT, HUP, QUIT and USR1 — and false for KILL, which answers 137. The source says why in one line: when the signal that ended the command was SIGKILL, timeout keeps the signal's own status so a caller can tell a forcible kill from an ordinary timeout.",
    short: [
      { b: "124 is the documented timeout status.", t: "<code>timeout 1 sleep 5</code> and <code>timeout -s TERM 1 sleep 5</code> both returned <code>124</code> on GNU coreutils 9.7." },
      { b: "KILL is the exception: 137.", t: "<code>timeout -s KILL 1 sleep 5</code> returned <code>137</code> — 128 + 9 — because timeout.c sets <code>preserve_status</code> when the signal was SIGKILL." },
      { b: "The rule arrived in coreutils 9.1.", t: "The <code>if (timed_out &amp;&amp; sig == SIGKILL)</code> branch is absent from v9.0's timeout.c and present from v9.1." }
    ],
    blocks: [
      {
        h: "The measured table",
        p: [
          "bash 5.2.37, GNU coreutils 9.7, one second of timeout against a five-second sleep. Each line is the shell's <code>$?</code> for the timeout command itself:"
        ],
        code: {
          lines: [
            "for s in TERM KILL INT HUP QUIT USR1; do",
            "  timeout -s $s 1 sleep 5; echo \"-s $s -> $?\"",
            "done",
            "",
            "-s TERM -> 124",
            "-s KILL -> 137",
            "-s INT  -> 124",
            "-s HUP  -> 124",
            "-s QUIT -> 124",
            "-s USR1 -> 124",
          ],
        },
        after: [
          "The same run with options that change the rule: <code>timeout --preserve-status -s TERM 1 sleep 5</code> returned <code>143</code>, <code>--preserve-status -s KILL</code> returned <code>137</code>, and <code>timeout -k 0.2 -s TERM 1 bash -c 'trap \"\" TERM; sleep 5'</code> — a command that ignores TERM and is then killed after the grace period — returned <code>137</code>."
        ],
      },
      {
        h: "The line in timeout.c",
        p: [
          "coreutils v9.7, <code>src/timeout.c</code>, in the branch that reads the child's wait status. The comment and the assignment are verbatim:"
        ],
        code: {
          lines: [
            "/* Allow users to distinguish if command was forcibly killed.",
            "   Needed with --foreground where we don't send SIGKILL to",
            "   the timeout process itself.  */",
            "if (timed_out && sig == SIGKILL)",
            "  preserve_status = true;",
            "status = sig + 128; /* what sh returns for signaled processes.  */",
            "",
            "/* ...and after the branch, still inside the same block: */",
            "if (timed_out && !preserve_status)",
            "  status = EXIT_TIMEDOUT;      /* 124 */",
          ],
        },
        p: [
          "So the sequence for a killed command is: the child's status is read, the signal number 9 is turned into 137, and then the final <code>124</code> override is skipped because <code>preserve_status</code> was just set. For every other signal the override runs, which is why TERM, INT, HUP, QUIT and USR1 all collapse into 124 and the caller cannot tell which one ended the command.",
          "The reason given in the comment is <code>--foreground</code>: in that mode timeout does not put the command into a new process group and does not send SIGKILL to itself, so 124 would be indistinguishable from a command that was killed by someone else. Checking the tags: v9.0's timeout.c has no <code>sig == SIGKILL</code> branch at all, and v9.1's has it, with the comment reading <i>forcably</i> (fixed to <i>forcibly</i> later). A script that was written against 8.x and pins its meaning on 124 for every signal needs to know which version it is running on."
        ],
      },
      {
        h: "What 124 means, and what it hides",
        p: [
          "124 is not a value the kernel produces; no signal maps to it. It is coreutils' own constant, chosen so that a timed-out command is distinguishable from a command that exited with a failure status. That is the feature and the trap at once: a command that itself exits 124 — plenty of programs use it — looks identical to a timeout.",
          "The status also says nothing about how the command ended. A program that exits 0 after 0.9 s and one that is killed at 1.0 s both look different from a timeout, but a program that catches TERM, flushes and exits 0 has already beaten the timeout: the shell sees 0, not 124, even though the deadline passed."
        ],
        table: {
          head: ["What happened", "timeout's status", "How to tell it apart"],
          rows: [
            ["the command finished in time", "the command's own status", "compare it with the deadline in your own clock"],
            ["the command timed out on TERM, INT, HUP, QUIT, USR1", "<code>124</code>", "nothing distinguishes them — <code>-v</code> prints the signal"],
            ["the command timed out on KILL", "<code>137</code>", "128 + 9"],
            ["the command exited 124 itself", "<code>124</code>", "indistinguishable; wrap the command"],
            ["<code>--preserve-status</code> and the command died from TERM", "<code>143</code>", "128 + the signal"],
          ],
        },
      },
      {
        h: "Who else gets killed: the process group",
        p: [
          "By default timeout runs the command in a new process group and signals the group, so a shell script's own background children die with it. Measured with a grandchild that writes a marker file 1.5 s after a 0.5 s timeout:"
        ],
        code: {
          lines: [
            "# no --foreground: the whole group is signalled",
            "timeout -s KILL 0.5 bash -c 'sleep 3 & ( sleep 1.5; echo alive > marker ) & wait'",
            "echo \"exit: $?\"; sleep 3; test -f marker || echo \"grandchild killed\"",
            "",
            "# exit: 137",
            "# grandchild killed",
            "",
            "# with --foreground: only the direct child is signalled",
            "timeout --foreground -s KILL 0.5 bash -c 'sleep 3 & ( sleep 1.5; echo alive > marker2 ) & wait'",
            "",
            "# exit: 137",
            "# grandchild SURVIVED (--foreground)",
          ],
        },
        p: [
          "This is the same mechanism the SIGKILL branch protects: with <code>--foreground</code> the command is not isolated, so timeout cannot kill what the command started, and 137 is the only signal left in the status that says the kill was timeout's own."
        ],
      },
      {
        h: "What to write instead of testing for 124",
        p: [
          "Three habits remove the ambiguity without changing the tool:"
        ],
        ol: [
          "Test for <code>124</code> <b>or</b> <code>137</code> when the difference does not matter, and treat anything above 128 as <i>killed by signal</i> — <code>$? -gt 128</code> is the portable form.",
          "Use <code>--preserve-status</code> when you need to know which signal ended the command, and accept that you then also lose the plain 124 marker for TERM.",
          "Wrap the command in a shell that exits with a code of your own, so the command's own 124 is reported as something else: <code>timeout 5 bash -c 'prog; exit 0'</code> makes a real timeout the only 124 left."
        ],
        note: "On BusyBox, which many containers ship as `timeout`, the status rules are its own: check the version in the image before relying on 137. The measurement on this page is GNU coreutils 9.7."
      },
      {
        h: "What this cannot tell you",
        p: [
          "The exit status cannot tell you whether the command had started work, whether it had written a partial file, or whether the deadline was hit during startup or at the end. It also cannot tell you whether the command would have finished a millisecond later — timeout measures wall-clock time, and a machine under load will report timeouts a faster machine would not.",
          "And it cannot tell you which signal the kernel actually used for a process-group kill: the status is the shell's convention, 128 + the signal the child died from. A child that traps the first TERM and exits 0 has beaten both the signal and the status."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "The bash cheat sheet", d: "Exit statuses, signals and the 128 + n convention, on one page with the commands that produce them." },
      { h: "/qa/bash-kill-sigquit-background-ignored.html", t: "When kill -QUIT does nothing", d: "The signal that exits 0 and leaves the process running, with the /proc mask that shows why." },
    ],
    faq: [
      { q: "Is 124 the kernel's status?", a: "No. It is coreutils' EXIT_TIMEDOUT constant, defined in timeout.c as 124. The kernel only reports exit codes from 0 to 255 and signal deaths as 128 + n in the shell, so 124 cannot collide with a signal number and is reserved by timeout for this purpose." },
      { q: "Does --preserve-status change the 137 case?", a: "No. The SIGKILL branch sets preserve_status before the final override, and passing --preserve-status also sets it, so the result is 137 either way. What changes is the other signals: with --preserve-status a TERM timeout reports 143 instead of 124." },
      { q: "Why did my timeout return 143 with no flag?", a: "The command exited 143 on its own, or the shell that ran timeout reported a signal death of its own. timeout returns 124 for a TERM timeout unless preserve_status is set, so 143 from an unflagged call usually means the command trapped TERM and exited with 128 + 15 by hand." },
      { q: "Does the -k option change the reported signal?", a: "Yes, indirectly. If the command ignores the first signal and the grace period expires, timeout sends SIGKILL, and the SIGKILL branch reports 137 — measured with <code>timeout -k 0.2 -s TERM 1 bash -c 'trap \"\" TERM; sleep 5'</code>, which returned 137." },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "http-206-content-range-vs-416",
    group: "developer",
    date: "2026-12-12",
    tag: "HTTP · ranges",
    question: "When should a server answer 206 and when 416?",
    shortQ: "206 carries Content-Range; 416 says the range was not satisfiable",
    title: "206 vs 416: Content-Range on a Partial Response and a Rejection | AutoCat",
    desc: "A satisfiable byte range gets 206 with Content-Range: bytes first-last/complete. A range that starts past the end gets 416 with Content-Range: bytes */complete. Measured with curl.",
    keywords: "http 206 partial content, 416 range not satisfiable, content-range header, range bytes, accept-ranges, curl range request, rfc 9110 range, suffix range bytes=-n",
    lede: "Both answers exist so a client can resume a download. A <b>206 Partial Content</b> says the range was satisfiable and carries <code>Content-Range: bytes first-last/complete</code>, where <code>Content-Length</code> is the length of the part, not of the file. A <b>416 Range Not Satisfiable</b> says nothing in the request could be served and carries <code>Content-Range: bytes */complete</code> — an asterisk where the range would be. Getting the asterisk wrong, or omitting the header, is the mistake that leaves a client unable to tell how big the file is.",
    short: [
      { b: "206 means part of the representation, with the whole length stated.", t: "<code>Range: bytes=0-4</code> on an 11-byte body returned <code>206</code> with <code>Content-Range: bytes 0-4/11</code> and <code>Content-Length: 5</code>." },
      { b: "416 means no requested range was satisfiable.", t: "<code>Range: bytes=20-</code> on the same body returned <code>416</code> with <code>Content-Range: bytes */11</code> and <code>Content-Length: 0</code>." },
      { b: "A range that runs past the end is not an error.", t: "<code>Range: bytes=5-100</code> returned <code>206</code> with <code>Content-Range: bytes 5-10/11</code>: the server clamps the last byte instead of rejecting the request." }
    ],
    blocks: [
      {
        h: "One resource, five requests",
        p: [
          "A Node server on 127.0.0.1 that answers Range requests per RFC 9110, an 11-byte body (<code>0123456789\\n</code>), and curl 8.14.1. The headers below are verbatim, minus the Date and connection lines:"
        ],
        table: {
          head: ["Request", "Status", "Content-Range", "Content-Length", "Body"],
          rows: [
            ["no Range", "<code>200</code>", "none", "<code>11</code>", "all 11 bytes"],
            ["<code>bytes=0-4</code>", "<code>206</code>", "<code>bytes 0-4/11</code>", "<code>5</code>", "<code>01234</code>"],
            ["<code>bytes=8-</code>", "<code>206</code>", "<code>bytes 8-10/11</code>", "<code>3</code>", "<code>89\\n</code>"],
            ["<code>bytes=-3</code> (suffix)", "<code>206</code>", "<code>bytes 8-10/11</code>", "<code>3</code>", "<code>89\\n</code>"],
            ["<code>bytes=5-100</code>", "<code>206</code>", "<code>bytes 5-10/11</code>", "<code>6</code>", "<code>56789\\n</code>"],
            ["<code>bytes=20-</code>", "<code>416</code>", "<code>bytes */11</code>", "<code>0</code>", "none"],
          ],
        },
        code: {
          lines: [
            "$ curl -s -D - -o /dev/null http://127.0.0.1:8731/ -H 'Range: bytes=0-4'",
            "HTTP/1.1 206 Partial Content",
            "Accept-Ranges: bytes",
            "Content-Type: text/plain",
            "Content-Range: bytes 0-4/11",
            "Content-Length: 5",
            "",
            "$ curl -s -D - -o /dev/null http://127.0.0.1:8731/ -H 'Range: bytes=20-'",
            "HTTP/1.1 416 Range Not Satisfiable",
            "Accept-Ranges: bytes",
            "Content-Range: bytes */11",
            "Content-Length: 0",
          ],
        },
      },
      {
        h: "The rule for satisfiable, from the spec",
        p: [
          "RFC 9110 §14.1.2 defines exactly which byte ranges a server must be able to serve. Quoting the two bullets:",
          "<i>For a GET request, a valid bytes range-spec is satisfiable if it is either: an int-range with a first-pos that is less than the current length of the selected representation or a suffix-range with a non-zero suffix-length.</i>",
          "That is why <code>bytes=5-100</code> is a 206 and <code>bytes=20-</code> is a 416: the first begins inside the body (5 &lt; 11) and the last byte is clamped, the second begins at or past the end (20 ≥ 11) so no byte can satisfy it. And it is why <code>bytes=-0</code> cannot be a 416-free request: a suffix-range has to have a non-zero length."
        ],
        code: {
          lines: [
            "// the whole satisfiability test, for a body of BODY.length bytes",
            "const m = /^bytes=(\\d*)-(\\d*)$/.exec(range.trim());",
            "let start, end;",
            "if (m[1] === \"\") {                       // bytes=-N  suffix",
            "  start = Math.max(0, BODY.length - Number(m[2]));",
            "  end   = BODY.length - 1;",
            "} else {",
            "  start = Number(m[1]);",
            "  end   = m[2] === \"\" ? BODY.length - 1",
            "                       : Math.min(Number(m[2]), BODY.length - 1);",
            "}",
            "if (start >= BODY.length || start > end) {",
            "  res.writeHead(416, { \"Content-Range\": \"bytes */\" + BODY.length });",
            "  return res.end();",
            "}",
            "res.writeHead(206, {",
            "  \"Content-Range\": \"bytes \" + start + \"-\" + end + \"/\" + BODY.length,",
            "  \"Content-Length\": end - start + 1",
            "});",
          ],
        },
      },
      {
        h: "The 416 that must carry a length, and the one that may not exist",
        p: [
          "RFC 9110 §15.5.17: <i>A server that generates a 416 response to a byte-range request SHOULD generate a Content-Range header field specifying the current length of the selected representation</i>, and the example it prints is <code>Content-Range: bytes */47022</code>. The asterisk is not a placeholder for a number the server forgot; it is the grammar's <code>unsatisfied-range</code> production, the only form a 416 may use.",
          "The same section also warns what a client can expect: <i>servers are free to ignore Range, many implementations will respond with the entire selected representation in a 200 (OK) response... clients cannot depend on receiving a 416 even when it is most appropriate.</i> A parser that treats a missing 416 as a broken server is wrong; a client that treats a 200 to a Range request as an error is wronger. The <code>Accept-Ranges: bytes</code> header is the server's declaration that ranges are on offer, and its absence is a legitimate reason to stop asking."
        ],
        note: "curl exits 0 and prints nothing alarming for a 416 unless -f is given: the same request with -f returned 22, curl's HTTP-error status. A health check that pipes a Range request through curl -f will call a correct 416 a failure."
      },
      {
        h: "206 must carry the whole length, not the part's",
        p: [
          "RFC 9110 §15.3.7 is explicit about which number goes where: <i>A Content-Length header field present in a 206 response indicates the number of octets in the content of this message, which is usually not the complete length of the selected representation. Each Content-Range header field includes information about the selected representation's complete length.</i>",
          "That is the pair a resuming downloader reads: <code>Content-Length</code> tells it how many bytes are arriving now, and the <code>/11</code> after the slash tells it when the file is complete. A server that sends the complete length as <code>Content-Length</code> on a 206 makes a client believe 11 bytes are coming when 5 are, and the connection stalls or the client reads the next response as body."
        ],
        table: {
          head: ["Header", "In a 200", "In a 206"],
          rows: [
            ["<code>Content-Length</code>", "the whole body", "the part only"],
            ["<code>Content-Range</code>", "absent", "<code>bytes first-last/complete</code>"],
            ["<code>Accept-Ranges</code>", "<code>bytes</code> if ranges are supported", "same"],
            ["<code>ETag</code> / <code>Last-Modified</code>", "the current validator", "the same validator, or <code>If-Range</code> silently downgrades to 200"],
          ],
        },
      },
      {
        h: "What a 206 and a 416 cannot tell you",
        p: [
          "A <b>206</b> cannot tell you that the parts are contiguous or that the client asked for the sensible one; a multipart range answer is still a single 206 with a <code>multipart/byteranges</code> body and one <code>Content-Range</code> per part. It also cannot tell you that the representation will not change between the parts — without a strong <code>ETag</code> and an <code>If-Range</code> check, a resume can splice two different versions of a file into one.",
          "A <b>416</b> cannot tell you whether the file shrank, whether the range was never valid, or whether the client sent a range in a unit the server does not know: an unsupported unit is a reason to ignore the request and answer 200, not to answer 416. And neither status says anything about caching — a 206 is heuristically cacheable, a fact that surprises people who expect partials to be uncacheable."
        ],
        code: {
          lines: [
            "$ curl -sf -o /dev/null -H 'Range: bytes=20-' http://127.0.0.1:8731/ ; echo $?",
            "22          # -f turns the 416 into an error status",
            "$ curl -s -o /dev/null -w '%{http_code}\\n' -H 'Range: bytes=20-' http://127.0.0.1:8731/",
            "416         # the status, read as data",
          ],
        },
      },
      {
        h: "The five lines that keep it correct",
        p: [
          "Whatever serves the file, the whole rule fits in a list:"
        ],
        ol: [
          "Advertise <code>Accept-Ranges: bytes</code> only if a Range request will be honoured.",
          "Parse the range, clamp <code>last-pos</code> to <code>length - 1</code>, and treat a missing <code>last-pos</code> as the end.",
          "Answer 206 with <code>Content-Range: bytes first-last/complete</code> and <code>Content-Length</code> equal to the part.",
          "Answer 416 with <code>Content-Range: bytes */complete</code> when the first position is at or past the end, and with no body.",
          "Send a strong <code>ETag</code>, and honour <code>If-Range</code> by falling back to a full 200 when the validator does not match."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "The HTTP status cheat sheet", d: "Every 2xx, 3xx, 4xx and 5xx a client has to handle, with the header each one requires." },
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "The curl cheat sheet", d: "Request headers, -D, -o, -w and -f, the flags this page was measured with." },
    ],
    faq: [
      { q: "Is 416 only for byte ranges?", a: "No, the status is defined for any range unit, and RFC 9110 §15.5.17 says each range unit defines its own satisfiability. The bytes unit is the one every browser uses, which is why the example and the grammar for Content-Range are written in bytes." },
      { q: "What should a server do with multiple ranges?", a: "Answer one 206 with a multipart/byteranges body, one part per range, each with its own Content-Range. A server may also answer only one of the ranges, or ignore the request and send the whole representation: the spec lets it choose, and a client must inspect the Content-Type of the 206 to find out which happened." },
      { q: "Why did my resume corrupt the file?", a: "Usually a missing or weak validator. If the server answers a Range request from two different versions — a new deploy, a regenerated export — the parts do not belong to the same file. Send If-Range with the ETag of the first response; a server that does not match it must answer 200 with the whole new body, which the client can then restart from." },
      { q: "Does a HEAD request honour Range?", a: "A 206 response has no requirement to be headless, and a HEAD with a Range header may answer 206 with the headers of the part and no body. Many servers ignore Range on HEAD and answer 200, which is also legal: the client learns the length from Content-Length and asks again with GET." },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "execve-arg-max-single-argument-limit",
    group: "developer",
    date: "2026-12-12",
    tag: "Linux · processes",
    question: "Why does one long argument fail with E2BIG below ARG_MAX?",
    shortQ: "E2BIG at 131,072 bytes: one argument has its own limit",
    title: "E2BIG at 131,072 Bytes: One Argument, Not the Whole List | AutoCat",
    desc: "Linux caps a single argv string at PAGE_SIZE * 32 = 131,072 bytes, far below ARG_MAX 2 MB. 131,071 bytes ran; 131,072 returned E2BIG. The kernel header and the boundary, measured.",
    keywords: "e2big argument list too long, max_arg_strlen 131072, arg_max vs single argument, execve e2big, argument list too long exit 126, xargs split arguments, page_size 4096",
    lede: "<code>getconf ARG_MAX</code> prints 2,097,152 and the error arrives at 128 KB, so the number everybody quotes is the wrong one. Linux has two separate limits: the total size of the argument and environment lists, which is 1/4 of the stack limit, and the length of a <b>single</b> argument string, which is <code>PAGE_SIZE * 32</code> — 131,072 bytes on a 4 KB page. The kernel refuses a call whose longest argument reaches that number, with the same E2BIG it uses for the total.",
    short: [
      { b: "The boundary is 131,072 bytes per argument.", t: "On this host (PAGE_SIZE 4096) an argument of 131,071 bytes ran and 131,072 returned <code>E2BIG</code>; the value is <code>MAX_ARG_STRLEN</code>, <code>PAGE_SIZE * 32</code>." },
      { b: "The total limit is a different number.", t: "<code>getconf ARG_MAX</code> printed <code>2097152</code>, and two arguments of 100,000 bytes each — 200,000 in total — ran without error." },
      { b: "Split the value, or pass it on stdin.", t: "<code>xargs</code> splits at a size of its own; a heredoc, a file or a pipe does not touch the argument list at all." }
    ],
    blocks: [
      {
        h: "The boundary, measured",
        p: [
          "Node v22.14.0 spawning <code>/bin/true</code> with one argument of each length. The error is on the child's spawn, not on the parent:"
        ],
        code: {
          lines: [
            "const { spawnSync } = require(\"node:child_process\");",
            "for (const n of [131071, 131072, 131073]) {",
            "  const r = spawnSync(\"/bin/true\", [\"x\".repeat(n)]);",
            "  console.log(n, \"=> status:\", r.status, \"error:\", r.error && r.error.code);",
            "}",
            "",
            "131071 => status: 0 error: undefined",
            "131072 => status: null error: E2BIG",
            "131073 => status: null error: E2BIG",
          ],
        },
        after: [
          "The same shell call answers in words rather than a code: <code>bash -c '/bin/true \"$(python3 -c \\'print(\"x\"*131072)\\')\"'</code> printed <code>/bin/true: Argument list too long</code> and exited <b>126</b>, the status bash uses for a command that was found but could not be executed."
        ],
      },
      {
        h: "Two limits, and only one of them is called ARG_MAX",
        p: [
          "The kernel header that defines the second one is <code>include/uapi/linux/binfmts.h</code>, and its comment is more honest than most documentation:"
        ],
        code: {
          lines: [
            "/*",
            " * These are the maximum length and maximum number of strings passed to the",
            " * execve() system call.  MAX_ARG_STRLEN is essentially random but serves to",
            " * prevent the kernel from being unduly impacted by misaddressed pointers.",
            " * MAX_ARG_STRINGS is chosen to fit in a signed 32-bit integer.",
            " */",
            "#define MAX_ARG_STRLEN (PAGE_SIZE * 32)",
            "#define MAX_ARG_STRINGS 0x7FFFFFFF",
          ],
        },
        table: {
          head: ["Limit", "Value here", "What it counts", "Where it comes from"],
          rows: [
            ["<code>ARG_MAX</code>", "<code>2,097,152</code>", "argv + envp strings and pointers, in total", "1/4 of <code>RLIMIT_STACK</code>, capped at 6 MB on many builds"],
            ["<code>MAX_ARG_STRLEN</code>", "<code>131,072</code>", "one argument or one environment string", "<code>PAGE_SIZE * 32</code>, fixed"],
            ["<code>MAX_ARG_STRINGS</code>", "<code>2,147,483,647</code>", "number of strings", "the signed 32-bit ceiling"],
          ],
        },
        p: [
          "The per-string limit does not move with the stack. Lowering <code>ulimit -s</code> to 2,048 KB and repeating the 131,071-byte spawn still returned status 0, because that limit is computed from the page size, not from <code>RLIMIT_STACK</code>. Raise the stack and the total budget grows while the ceiling on one string stays where it is.",
          "The total limit does bite in the ordinary way: 40 arguments of 60,000 bytes, 2.4 MB in all, returned <code>E2BIG</code> while 30,000 short arguments ran. So the same error code answers two different questions, and the count is what tells you which one you hit."
        ],
      },
      {
        h: "What an argument actually costs",
        p: [
          "The number in the error is not the number of bytes of text a shell command line holds, because every argument costs its length plus one NUL, plus a pointer in the argv array, and the environment is charged to the same budget. A wrapper that passes a 120 KB JSON document as an argument and inherits a 10 KB environment is closer to the limit than the arithmetic suggests.",
          "The pointer counts are why the total is reported against <code>RLIMIT_STACK / 4</code> rather than a byte constant: the kernel has to copy the whole list onto the new process's stack. That is also why the limit is smaller in a container started with a small stack limit than on the host — the only number that changes is the total, never the 128 KB per string."
        ],
        code: {
          lines: [
            "$ getconf ARG_MAX",
            "2097152",
            "$ getconf PAGE_SIZE",
            "4096",
            "$ printf 'x%.0s' $(seq 1 131072) | wc -c",
            "131072",
            "$ bash -c '/bin/true \"$(printf 'x%.0s' $(seq 1 131071))\"'; echo $?",
            "0",
          ],
        },
      },
      {
        h: "Three ways round it",
        p: [
          "The limit is on the call, not on the data, so the fix is to stop putting the data in the call:"
        ],
        ul: [
          "<b>Standard input.</b> <code>prog &lt; file</code>, <code>cat file | prog</code>, or a heredoc — the pipe buffer carries the bytes and argv sees none of them.",
          "<b>A file or a temporary file.</b> Write the document, pass its path. That is what <code>--file</code> and <code>@path</code> options exist for, and it survives the 1 MB boundary that stdin buffering will not.",
          "<b><code>xargs</code>.</b> It splits the stream into as many calls as fit, and its <code>-s</code> option sets the size it counts; the default comes from the same <code>ARG_MAX</code>, not from the per-string ceiling, so a single 200 KB item still fails and has to be split by the caller.",
          "<b>Environment.</b> An environment variable is a string under the same <code>MAX_ARG_STRLEN</code>, so moving the value from argv to envp changes nothing about the 128 KB ceiling."
        ],
        warn: "Do not test the limit with <code>getconf ARG_MAX</code> alone. A script that builds an argument just under 2 MB will fail at 128 KB, and the error text — \"Argument list too long\" — will point at the wrong number."
      },
      {
        h: "What this cannot tell you",
        p: [
          "E2BIG does not say which argument was too long, and it does not say whether the total or one string was the problem: the same code covers both. It also cannot tell you the limit on the machine the program will run on — a container with a 4 KB page size and a small stack limit can have a different ARG_MAX while keeping the same 128 KB per string.",
          "And it says nothing about the shell that built the call. A shell may expand a glob into ten thousand arguments, hit the limit and report the same message, even though the command line the user wrote was three words long; the count of arguments is the thing to print when the message appears."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "getconf, ulimit, xargs and the process limits that decide what a command line can carry." },
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "The bash cheat sheet", d: "Word splitting, globbing, heredocs and the exit statuses a script has to branch on." },
    ],
    faq: [
      { q: "Is MAX_ARG_STRLEN the same on macOS?", a: "No, and the number differs. macOS enforces a total of about 256 KB for the argument and environment block and has no separate 128 KB per-string rule in the same form, so a program that passes a 200 KB argument can work on macOS and fail on Linux. Test on the platform that runs in production." },
      { q: "Does the limit include the terminating NUL?", a: "The check is on the string length including its terminator, which is why 131,071 bytes of payload passed and 131,072 failed: with the NUL, the second is one byte past the 131,072 ceiling. Treat 131,071 as the usable maximum and leave the last byte alone." },
      { q: "Why did bash show 126 and Node show E2BIG?", a: "They report the same failure at different layers. The kernel returned E2BIG to the exec call; Node surfaces it as an error object on spawn, and bash prints its own sentence and exits 126, the status it uses for a command that could not be executed. 127 would mean the command was not found at all." },
      { q: "Can a single environment variable be too long?", a: "Yes. Environment strings go through the same MAX_ARG_STRLEN check, so a 200 KB value in envp fails the same way an argument does, with the same code and the same unhelpful message." },
    ],
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "javascript-array-at-negative-index",
    group: "developer",
    date: "2026-12-12",
    tag: "JavaScript · arrays",
    question: "Why does arr[-1] return undefined when arr.at(-1) works?",
    shortQ: "at(-1) reads the last item; [-1] reads a property",
    title: "arr.at(-1) vs arr[-1]: Why the Bracket Returns undefined | AutoCat",
    desc: "arr[-1] is a property lookup for the key \"-1\", not an index, so it is undefined on an array. Array.prototype.at(-1) counts from the end. Measured edge cases, incl. at(-0).",
    keywords: "array at -1, arr[-1] undefined, javascript last element, array.prototype.at, at negative index, slice(-1)[0], typed array at, node at(-1)",
    lede: "Both lines look like they mean the last element and only one does. <code>arr[-1]</code> asks the object for a property whose name is the string <code>\"-1\"</code>; arrays do not have one, so the answer is <code>undefined</code> and no error. <code>arr.at(-1)</code> is a method that reads the length, adds the offset and returns the item at that index — which is why it works on arrays, strings and typed arrays alike, and why it is read-only.",
    short: [
      { b: "[-1] is a property name, not an index.", t: "On <code>[10,20,30]</code>: <code>a[-1]</code> is <code>undefined</code>, <code>a[\"-1\"]</code> is <code>undefined</code>, and only <code>a.at(-1)</code> is <code>30</code>." },
      { b: "at() counts from the end and clamps.", t: "<code>a.at(-4)</code> is <code>undefined</code>, <code>a.at(1.5)</code> is <code>20</code>, <code>a.at(NaN)</code> is <code>10</code> and <code>a.at(-0)</code> is <code>10</code> — the argument is truncated toward zero first." },
      { b: "It is a getter, not a setter.", t: "<code>a.at(-1) = 99</code> does not write anything: the call is not a valid assignment target and throws <code>ReferenceError: Invalid left-hand side in assignment</code>." }
    ],
    blocks: [
      {
        h: "The three ways to read the last item",
        p: [
          "Node v22.14.0, an array of three numbers:"
        ],
        code: {
          lines: [
            "const a = [10, 20, 30];",
            "a.at(-1)          // 30",
            "a[-1]             // undefined   <- a property named \"-1\"",
            "a.slice(-1)[0]    // 30          <- a copy of the last item",
            "a[a.length - 1]   // 30",
          ],
        },
        p: [
          "The bracket form is defined by the language as a property access: <code>a[-1]</code> evaluates the key, converts it to the string <code>\"-1\"</code> and looks that up. Array exotic objects specialise only array-index keys — the canonical numeric strings below 2^32 − 1 — so <code>\"-1\"</code> goes to the ordinary object lookup and is not found. The same is true of <code>a[\"length\"]</code> (found, a property) and <code>a[3]</code> (not found, past the end): what the brackets do is property access, and array indices are a subset of property names."
        ],
      },
      {
        h: "What at() does with its argument",
        p: [
          "The method converts the argument to an integer and treats a negative result as an offset from the end: <code>len + n</code> when n is negative, n otherwise, and <code>undefined</code> when the result is outside the array. Every row below was measured, not reasoned about:"
        ],
        table: {
          head: ["Expression", "Result", "Why"],
          rows: [
            ["<code>[10,20,30].at(-1)</code>", "<code>30</code>", "3 + (−1) = 2"],
            ["<code>[10,20,30].at(-3)</code>", "<code>10</code>", "3 + (−3) = 0"],
            ["<code>[10,20,30].at(-4)</code>", "<code>undefined</code>", "−1, outside the array"],
            ["<code>[10,20,30].at(-0)</code>", "<code>10</code>", "−0 is 0 after conversion"],
            ["<code>[10,20,30].at(1.5)</code>", "<code>20</code>", "truncated toward zero to 1"],
            ["<code>[10,20,30].at(NaN)</code>", "<code>10</code>", "NaN converts to 0"],
            ["<code>[10,20,30].at(Infinity)</code>", "<code>undefined</code>", "outside the array"],
            ["<code>[].at(-1)</code>", "<code>undefined</code>", "length 0, nothing to offset into"],
            ["<code>[,,].at(-1)</code>", "<code>undefined</code>", "length 2, a hole at index 1"],
          ],
        },
        p: [
          "The hole row is the one that surprises people who use <code>at(-1)</code> as a check for <i>last value exists</i>: a sparse array has a length, and the last slot may be empty, in which case the method returns <code>undefined</code> exactly as a real trailing <code>undefined</code> would. <code>a.at(-1)</code> cannot tell the two apart, and neither can any other index read."
        ],
      },
      {
        h: "It works on more than arrays",
        p: [
          "<code>Array.prototype.at</code> reads <code>length</code> and the index, so it is generic: the same call works on a string, on a typed array and on an <code>arguments</code> object, which is the practical difference from the bracket on strings — <code>\"abc\"[-1]</code> is also <code>undefined</code>, because a primitive string has no <code>\"-1\"</code> property."
        ],
        code: {
          lines: [
            "\"abc\".at(-1)                          // \"c\"",
            "\"abc\".at(-4)                          // undefined",
            "new Uint8Array([7,8,9]).at(-1)         // 9",
            "Array.prototype.at.call(arguments, -1) // works on arguments",
            "typeof [].at                           // \"function\"",
            "[].at.length                           // 1",
          ],
        },
      },
      {
        h: "The lines that do not work, and how they fail",
        p: [
          "Two attempts to treat <code>at()</code> as a slot fail in ways that are easy to misread:"
        ],
        code: {
          lines: [
            "a.at(-1) = 99;",
            "// ReferenceError: Invalid left-hand side in assignment",
            "",
            "a.at(-1)++;",
            "// same error: a call expression is not an assignable target",
          ],
        },
        p: [
          "Setting a property named <code>\"-1\"</code> does work, and is a different operation that leaves the array alone: <code>a[-1] = 99</code> adds a string-keyed property to the object, which is why it does not change <code>a.length</code>, is invisible to <code>a.forEach</code>, and disappears when the array is serialised with <code>JSON.stringify</code> — the serialiser walks indices, not properties."
        ],
        warn: "Reading <code>a[-1]</code> in a loop over <code>Object.keys(a)</code> gives nothing, but spreading <code>{...a}</code> does keep the <code>\"-1\"</code> property if one was set. The array and the object it was copied into no longer agree about what the keys are."
      },
      {
        h: "Which to write",
        p: [
          "Three rules cover it:"
        ],
        ul: [
          "<b>Use <code>at(-1)</code> for a read of the last item</b> and accept <code>undefined</code> as its answer for an empty array; it is shorter than <code>slice(-1)[0]</code> and does not copy.",
          "<b>Use <code>slice(-1)[0]</code> only when you already wanted the one-element array</b> — for a stable reference, a copy to keep after the original is mutated, or a call that chains from an array method.",
          "<b>Never write <code>arr[-1]</code></b>; it is a property lookup that happens to be shaped like an index, and a typo that returns <code>undefined</code> in the middle of an arithmetic expression is the cheapest kind of bug to ship."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "The result cannot tell you whether the array was empty or the item at that position was <code>undefined</code>: both are <code>undefined</code>, and checking <code>a.length</code> is a separate step. It also says nothing about <code>at()</code> support: the method arrived in ES2022, so an engine older than that has no <code>Array.prototype.at</code> at all and throws <code>TypeError: a.at is not a function</code>, which reads like a bug in the caller rather than a missing runtime feature."
        ],
      },
    ],
    links: [
      { h: "/qa/javascript-regex-global-lastindex.html", t: "The /g regex keeps a lastIndex", d: "Another piece of hidden state that makes the second call behave differently from the first." },
      { h: "/dev/json-formatter.html", t: "The JSON formatter", d: "Paste an array and see its indices, holes and string keys laid out, without uploading anything." },
    ],
    faq: [
      { q: "Is at(-1) slower than a[length-1]?", a: "Not measurably in current engines. at() is a built-in that reads length and the index; the difference from an explicit index expression is a call and a couple of conversions that the JIT inlines. Use the form that reads better unless a benchmark on your own data says otherwise." },
      { q: "Does at() work on an array-like object?", a: "Yes, if you call it through Array.prototype.at.call(obj, -1), because the method reads obj.length and obj[index]. A plain object with a length property and numeric keys therefore works, which is why the same method answers for arguments and for typed arrays." },
      { q: "What does at() return on a sparse array?", a: "undefined, the same as a direct index read of the hole. The method does not skip holes or search backwards for the last present value; if that is what you need, a reverse loop with the in operator is the explicit way to say it." },
      { q: "Why is a[-1] undefined rather than an error?", a: "Because JavaScript property access never throws for a missing key on an ordinary object. The key is converted to the string \"-1\", the lookup fails, and undefined is returned — strict mode included. Only a null or undefined base throws." },
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "git-cherry-pick-new-commit-hash",
    group: "developer",
    date: "2026-12-12",
    tag: "Git · history",
    question: "Does git cherry-pick keep the original commit hash?",
    shortQ: "cherry-pick copies the change into a new commit",
    title: "git cherry-pick: Same Patch, New Hash (and What -x Records) | AutoCat",
    desc: "cherry-pick replays a change onto another parent, so the commit object differs and the hash differs, while the patch-id stays identical. Measured with -x, merge and log.",
    keywords: "git cherry-pick new commit hash, cherry-pick patch-id, cherry-pick -x, duplicate commit, cherry-pick vs merge, why hash changes, git log cherry-picked from",
    lede: "A commit hash is computed from the commit object, and the object contains its parent. Replaying a change onto a different parent therefore cannot produce the same hash, even when the diff, the message, the author and the date are identical — the parent alone is enough. What stays the same is the <b>patch</b>, which is what <code>git patch-id</code> measures, and that is how Git and its users recognise the same change in two places.",
    short: [
      { b: "The patch is identical; the commit is not.", t: "The original was <code>3bd9214e</code> and the copy <code>a8ba435a</code>, while <code>git patch-id</code> returned <code>e4f07a7b…</code> for both because it hashes the diff alone." },
      { b: "-x records where the copy came from in the message.", t: "The copy's message gained a paragraph, <code>(cherry picked from commit 3bd9214ec2b343fe8bf502b907c9b4a01fa2698a)</code>, which is text — Git does not follow it." },
      { b: "A merge keeps the original; a cherry-pick cannot.", t: "After <code>git merge --no-ff side</code> the log held both <code>3bd9214</code> and the copy, with the original reachable as an ancestor and the copy reachable through the merge." }
    ],
    blocks: [
      {
        h: "Two commits, one change",
        p: [
          "git 2.47.3, a throwaway repository. <code>main</code> has two commits; <code>side</code> branches from the first and adds a file of its own, so the parent of the copy is not the parent of the original:"
        ],
        code: {
          lines: [
            "$ git checkout -b side HEAD~1",
            "$ echo side > s.txt && git add . && git commit -m \"side only\"",
            "$ git cherry-pick -x 3bd9214ec2b343fe8bf502b907c9b4a01fa2698a",
            "$ git log --format='%h %s'",
            "a8ba435 two",
            "34f6359 side only",
            "c8041e5 one",
          ],
        },
        table: {
          head: ["", "original", "cherry-picked copy"],
          rows: [
            ["commit", "<code>3bd9214ec2b343fe…</code>", "<code>a8ba435a111673…</code>"],
            ["parent", "<code>c8041e5</code> (one)", "<code>34f6359</code> (side only)"],
            ["tree", "the file after the change", "the same file after the change"],
            ["patch-id", "<code>e4f07a7b1c638ba…</code>", "<code>e4f07a7b1c638ba…</code>"],
          ],
        },
      },
      {
        h: "What a commit hash is made of",
        p: [
          "A commit object is a short text header followed by the message: <code>tree</code>, the <code>parent</code> lines, <code>author</code> with a timestamp and timezone, <code>committer</code> with its own timestamp and timezone, then a blank line and the message. The hash is the SHA over exactly that. Change one byte — a parent, a timestamp, a space in the message — and the hash changes.",
          "cherry-pick keeps the author line and its date, so the person who wrote the change is still credited with the same date. The committer line is the one that moves, because the person applying the patch is a different actor at a different moment:"
        ],
        code: {
          lines: [
            "$ git log -1 --format='%B%n[author] %an %ad%n[committer] %cn %cd' a8ba435",
            "two",
            "",
            "(cherry picked from commit 3bd9214ec2b343fe8bf502b907c9b4a01fa2698a)",
            "",
            "[author] T Sat Dec 12 10:55:25 2026 +0900",
            "[committer] T Sat Dec 12 10:55:26 2026 +0900",
          ],
        },
        p: [
          "Those two lines are the whole proof that the copy is not the original, and the <code>-x</code> paragraph is the trace left behind for a human. Note what <code>-x</code> does <b>not</b> do: it does not link the commits in any way Git will follow. The parent of the copy is still <code>34f6359</code>, not the original, so <code>git log</code> shows two unrelated lines of history that happen to contain the same change."
        ],
      },
      {
        h: "Where the same hash does come out",
        p: [
          "There is a case where cherry-pick returns the identical hash, and it is worth knowing because it confuses the rule: if the parent, the tree, the author line and the committer line are all identical, the object is byte-for-byte the same and the SHA matches. In a first test here that happened — the branch was cut from the original's parent, and the committer timestamp landed in the same second, so the \"copy\" was the original commit, proved by <code>git rev-parse</code> returning the same value on both sides. Nothing was copied; the same object was created again.",
          "In practice that is rare, because the committer timestamp usually differs by at least a second. It is a useful demonstration that the hash is about the object, not about the intent."
        ],
      },
      {
        h: "patch-id: the identity people actually mean",
        p: [
          "<code>git patch-id</code> hashes the diff alone, normalised so that line numbers and context do not matter. That is the number to compare when you want to know whether two commits are the same change:"
        ],
        code: {
          lines: [
            "$ git show 3bd9214 | git patch-id --stable",
            "e4f07a7b1c638ba71725a82b565625cc5c8c7c17 3bd9214ec2b343fe8bf502b907c9b4a01fa2698a",
            "$ git show a8ba435 | git patch-id --stable",
            "e4f07a7b1c638ba71725a82b565625cc5c8c7c17 a8ba435a1116733b09ee0446e2a85915e7bf7067",
          ],
        },
        p: [
          "Two different commits, one patch-id. <code>git cherry</code> uses the same idea to mark which commits on one branch have an equivalent on another, and it is what a maintainer checks before saying a backport is done. Comparing hashes instead is how the same fix gets applied twice, or a fix gets reported as missing because its hash is not in the release branch."
        ],
      },
      {
        h: "cherry-pick against merge, on the same history",
        p: [
          "Merging the branch keeps the original commit and adds a merge commit whose second parent is it; cherry-picking never adds the original. Measured on the repository above:"
        ],
        code: {
          lines: [
            "$ git checkout main && git merge --no-ff side -m \"merge side\"",
            "$ git log --oneline",
            "a6bd0dc merge side",
            "a8ba435 two          <- the copy, reached through the merge",
            "3bd9214 two          <- the original, a separate commit",
            "34f6359 side only",
            "c8041e5 one",
          ],
        },
        table: {
          head: ["", "merge", "cherry-pick"],
          rows: [
            ["the original commit", "kept, and reachable", "not added to this branch"],
            ["new commits", "one merge commit", "one copy per picked commit"],
            ["history shape", "two parents joined", "one straight line"],
            ["the original is an ancestor", "after the merge, yes", "no"],
            ["conflicts", "resolved once, in the merge", "resolved once per copy"],
          ],
        },
      },
      {
        h: "What this cannot tell you",
        p: [
          "A copied commit cannot tell you that the original exists, where it is, or whether it was later reverted — the <code>-x</code> line is text, not a link. It also cannot tell you that the copy is still correct: a change that applied cleanly to one parent can apply cleanly and be wrong against another, which is the classic silent backport bug.",
          "And the patch-id cannot tell you that two changes are equivalent in behaviour: it hashes the diff, so a rename or a reformat makes a semantically identical change look different, and a one-character change to a condition looks like nothing at all."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The git cheat sheet", d: "rebase, revert, cherry-pick, reset and reflog on one page, with the recovery command for each." },
      { h: "/qa/git-revert-vs-reset-soft.html", t: "revert vs reset --soft", d: "The other pair of commands that undo a commit, measured against a three-commit repository." },
    ],
    faq: [
      { q: "Does cherry-pick duplicate the commit?", a: "It duplicates the change, not the commit. The new object has a different parent, so it has a different hash, and both objects can exist in one repository at once. A later merge of the source branch will usually apply the same change again and either conflict or be dropped as already applied." },
      { q: "Why does the hash change if the diff and message are the same?", a: "Because the parent is part of the commit object and the hash covers the whole object. The committer timestamp is usually different too, since the person applying the patch is not the person who committed it to the branch it came from." },
      { q: "Does -x change the hash or the parent?", a: "It changes the message, so it changes the hash of the copy, and it leaves the parent alone. What it gives you is a permanent, greppable line naming the original commit — useful on a release branch where the original will never be an ancestor." },
      { q: "How do I list commits already cherry-picked?", a: "git cherry -v upstream branch prints the commits on branch with a - for ones that have an equivalent patch upstream and a + for the ones that do not. It works by patch-id, so it sees the copy even though the hash differs." },
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "sql-not-in-null-subquery",
    group: "developer",
    date: "2026-12-12",
    tag: "SQL · NULL",
    question: "Why does NOT IN with a subquery return no rows?",
    shortQ: "NOT IN over a NULL returns nothing, not everything",
    title: "NOT IN With a NULL Subquery Returns No Rows — Why | AutoCat",
    desc: "If the subquery behind NOT IN returns a single NULL, the comparison is unknown for every row, so the query returns nothing. Measured in SQLite 3.46.1, with the fix and the docs.",
    keywords: "not in null subquery, sql not in returns no rows, three valued logic sql, not in vs not exists, x not in null, sql null comparison, postgres not in null",
    lede: "<code>x NOT IN (1, 2, NULL)</code> is not <i>x is not 1, 2 or NULL</i>. It expands to three comparisons joined with AND, one of which is <code>x &lt;&gt; NULL</code>, and that comparison is neither true nor false — it is <i>unknown</i>. AND with unknown is unknown, the WHERE clause keeps only rows where the condition is true, and the result is an empty set. The row that looks most obviously excluded is the one that disappears along with all the others.",
    short: [
      { b: "One NULL in the list empties the answer.", t: "<code>id NOT IN (1,2)</code> returned one row; <code>id NOT IN (1,2,NULL)</code> returned none, on SQLite 3.46.1." },
      { b: "The reason is three-valued logic.", t: "<code>1 = NULL</code> is <code>unknown</code>, and the expansion of NOT IN ANDs that unknown with the real comparisons, so no row can be true." },
      { b: "NOT EXISTS has no such edge.", t: "The same anti-join written as <code>NOT EXISTS</code> returned both expected rows, because it tests for the absence of a matching row rather than comparing values." }
    ],
    blocks: [
      {
        h: "The measurement",
        p: [
          "SQLite 3.46.1 through CPython 3.12.16. Table <code>t</code> holds 1, 2 and 3; table <code>bad</code> holds 1 and a NULL, which is what a nullable foreign key looks like after one bad insert:"
        ],
        code: {
          lines: [
            "sqlite> SELECT id FROM t WHERE id NOT IN (1,2);",
            "3",
            "sqlite> SELECT id FROM t WHERE id NOT IN (1,2,NULL);",
            "(no rows)",
            "sqlite> SELECT id FROM t WHERE id NOT IN (SELECT id FROM bad);",
            "(no rows)",
            "sqlite> SELECT id FROM t WHERE NOT EXISTS (SELECT 1 FROM bad WHERE bad.id = t.id);",
            "2",
            "3",
          ],
        },
        p: [
          "Two of those answers are the bug report: the subquery has no row equal to 2 or 3, so a reader expects 2 and 3, and gets nothing. Adding <code>WHERE id IS NOT NULL</code> inside the subquery restores the expected rows — the NULL was the only difference."
        ],
      },
      {
        h: "Why: the expansion, written out",
        p: [
          "<code>NOT IN</code> is defined as the negation of a chain of equality tests. For a list of three values, <code>id NOT IN (1,2,NULL)</code> means:"
        ],
        code: {
          lines: [
            "id <> 1  AND  id <> 2  AND  id <> NULL",
            "",
            "-- for id = 3:",
            "true     AND  true     AND  unknown      -- = unknown",
            "",
            "-- for id = 1:",
            "false    AND  true     AND  unknown      -- = false",
          ],
        },
        p: [
          "The first row's condition is <i>unknown</i>, and <code>WHERE</code> keeps a row only when the condition is true, so it is dropped. The second row's condition is false and is dropped for the ordinary reason. Both are absent, and the output gives no clue that they left for different reasons.",
          "Nothing here is SQLite-specific: this is SQL's three-valued logic, and it is why <code>NULL = NULL</code> is unknown rather than true. A NULL means <i>a value that is not known</i>, so any comparison against it has an unknown answer, and a filter has to decide what to do with unknown rather than treat it as false."
        ],
        table: {
          head: ["Expression", "Result", "Note"],
          rows: [
            ["<code>1 = NULL</code>", "<code>unknown</code>", "not false"],
            ["<code>1 &lt;&gt; NULL</code>", "<code>unknown</code>", "the comparison NOT IN needs"],
            ["<code>1 NOT IN (NULL)</code>", "<code>unknown</code>", "so a WHERE drops everything"],
            ["<code>NULL = NULL</code>", "<code>unknown</code>", "which is why IS NULL exists"],
          ],
        },
      },
      {
        h: "What PostgreSQL says, word for word",
        p: [
          "The PostgreSQL manual documents the same rule as a warning rather than a footnote. §9.25.3 of the current manual, on NOT IN:",
          "<i>The result of NOT IN is “true” if only unequal subquery rows are found (including the case where the subquery returns no rows). The result is “false” if any equal row is found. Note that if the left-hand expression yields null, or if there are no equal right-hand values and at least one right-hand row yields null, the result of the NOT IN construct will be null, not true. This is in accordance with SQL's normal rules for Boolean combinations of null values.</i>",
          "The sentence to keep is <i>will be null, not true</i>. The same paragraph appears in the IN section with <i>null, not false</i>, which is the mirror image: a NULL in the list makes IN unable to say yes, and NOT IN unable to say no."
        ],
      },
      {
        h: "Three fixes, and when each is right",
        p: [
          "The choice depends on what the NULL in the subquery means:"
        ],
        table: {
          head: ["Rewrite", "Behaviour", "When"],
          rows: [
            ["<code>NOT EXISTS (SELECT 1 FROM bad WHERE bad.id = t.id)</code>", "true when no row matches, NULL rows simply never match", "the default; the plan is usually the same anti-join"],
            ["<code>NOT IN (SELECT id FROM bad WHERE id IS NOT NULL)</code>", "NULLs removed before the comparison", "when a NULL in the column cannot mean <i>the same as this row</i>"],
            ["<code>NOT IN</code> plus <code>COALESCE(id, sentinel)</code>", "NULL becomes a value that is definitely not a match", "when you need an index-friendly list and cannot change the shape"]
          ],
        },
        p: [
          "The two forms are not always interchangeable in performance either. A NOT IN with a long list is planned as an anti-join in modern engines, and a NOT EXISTS with a correlated equality uses the same index; the difference in readability is bigger than the difference in cost, so the version that cannot return <i>nothing</i> by accident is the one to write."
        ],
        code: {
          lines: [
            "-- the plan for the broken query, SQLite 3.46.1",
            "EXPLAIN QUERY PLAN SELECT id FROM t WHERE id NOT IN (SELECT id FROM bad);",
            "SCAN t",
            "LIST SUBQUERY 1",
            "SCAN bad",
            "",
            "-- the subquery is materialised as a list, and the NULL rides along into it",
          ],
        },
      },
      {
        h: "Where the same trap hides",
        p: [
          "Any comparison with a NULL-valued column has the same shape, and the ones that bite most are the ones written to be defensive:"
        ],
        ul: [
          "<b>A nullable foreign key.</b> One child row with <code>parent_id IS NULL</code> turns the parent's <code>NOT IN (SELECT parent_id FROM child)</code> into an empty result, which reads as <i>every parent has a child</i>.",
          "<b>A <code>NOT IN</code> with a literal list built in application code</b> — a parameter that arrived as NULL is enough, and the query silently returns nothing for every input.",
          "<b>An aggregate subquery.</b> <code>NOT IN (SELECT MAX(x) FROM …)</code> returns NULL when the table is empty, so a query that guards against duplicates removes every row when the table has none.",
          "<b>Row constructors.</b> <code>(a,b) NOT IN (SELECT a,b FROM …)</code> is unknown when either column is NULL, and the pair-wise comparison makes it harder to see which one did it."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "An empty result cannot tell you that the NULL was the cause; it looks exactly like a table where every row matched. The two ways to find out are to run the subquery alone and count the NULLs, and to replace NOT IN with NOT EXISTS and see whether the rows come back — the difference between the two answers is the number of rows the NULL was hiding.",
          "It also cannot tell you whether the NULL is legitimate: a nullable column with no value is a real state, and <i>not in the set of known values</i> and <i>not equal to an unknown value</i> are different questions. Deciding which one the query is asking is the part the database cannot do."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/sql-cheat-sheet.html", t: "The SQL cheat sheet", d: "NULL semantics, joins, aggregates and the query plans that show which one the engine chose." },
      { h: "/dev/sql-formatter.html", t: "The SQL formatter", d: "Paste the query, get it laid out with the subqueries visible — which is where a NULL usually is." },
    ],
    faq: [
      { q: "Is this true in every database?", a: "Yes, for the standard meaning of NOT IN and NULL. SQL Server, Oracle, PostgreSQL, MySQL and SQLite all implement SQL's three-valued logic, and all return no rows for a NOT IN whose list contains NULL. The one thing that varies is how the engine plans the anti-join, not the answer." },
      { q: "Why is NULL = NULL not true?", a: "Because NULL stands for <i>unknown</i>, and two unknowns are not known to be equal. That is why IS NULL is a separate predicate rather than an equality test, and why COUNT(column) skips NULLs while COUNT(*) does not." },
      { q: "Does NOT EXISTS have the same problem?", a: "No. NOT EXISTS asks whether a row matching the correlation exists, and a NULL in the subquery's column never equals anything, so it never produces a match. The result is true when there is no match, which is the answer the NOT IN was meant to give." },
      { q: "What if the left-hand side is NULL?", a: "Then every comparison in the expansion is unknown, so the row is dropped as well. A NULL never satisfies NOT IN, and it never satisfies IN either: both predicates are unknown when the value being tested is NULL, whatever the list holds." },
    ],
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "python-round-half-even",
    group: "developer",
    date: "2026-12-12",
    tag: "Python · numbers",
    question: "Why does Python round(2.5) give 2 and not 3?",
    shortQ: "round(2.5) is 2: Python rounds half to even",
    title: "Python round(2.5) Is 2: Banker's Rounding, Measured | AutoCat",
    desc: "Python's round() rounds a tie toward the even choice, so round(2.5) is 2 and round(0.5) is 0 — and round(2.675, 2) is 2.67 because the float is not 2.675. Both measured.",
    keywords: "python round 2.5, banker's rounding python, round half to even, python round 2.675, round vs format python, decimal quantize rounding, python round float error",
    lede: "Two different facts are usually blamed on one. <code>round(2.5)</code> is 2 because the language documents <b>round half to even</b>: a value exactly between two integers goes to the even one, which is 0 for <code>0.5</code> and 2 for <code>2.5</code>. And <code>round(2.675, 2)</code> is 2.67 for a completely different reason — the float nearest to 2.675 is slightly below it, so the call is not looking at a tie at all.",
    short: [
      { b: "Ties go to the even neighbour.", t: "On CPython 3.12.16: <code>round(0.5)</code> is 0, <code>round(1.5)</code> is 2, <code>round(2.5)</code> is 2, <code>round(-0.5)</code> is 0 and <code>round(3.5)</code> is 4." },
      { b: "The second digit is usually a float error.", t: "<code>round(2.675, 2)</code> is <code>2.67</code> because the stored value is <code>2.674999999999999822…</code>, below the tie; <code>round(0.125, 2)</code> is <code>0.12</code>, which is a real tie." },
      { b: "Decimal and format() say what they mean.", t: "<code>Decimal('2.675').quantize(Decimal('0.01'))</code> rounds the decimal you wrote, and <code>format(2.5, '.0f')</code> also rounds half to even: <code>2</code>." }
    ],
    blocks: [
      {
        h: "The ties, measured",
        p: [
          "CPython 3.12.16. Every value on the left is exactly representable in binary, so every one of these calls sees a real tie and the result is the rounding rule, not floating-point noise:"
        ],
        code: {
          lines: [
            ">>> [round(x + 0.5) for x in range(6)]",
            "[0, 2, 2, 4, 4, 6]",
            ">>> round(1.5), round(2.5), round(3.5), round(4.5)",
            "(2, 2, 4, 4)",
            ">>> round(-0.5), round(-1.5), round(-2.5)",
            "(0, -2, -2)",
            ">>> round(2.5), round(3)",
            "(2, 3)",
          ],
        },
        p: [
          "The pattern is <i>to the even choice</i>, in both directions. It is not <i>always down</i> and it is not <i>away from zero</i>: 1.5 goes up to 2, 2.5 goes down to 2, −1.5 goes down to −2, −2.5 goes up to −2. The float stays out of it because all six values are exact."
        ],
      },
      {
        h: "What the documentation says",
        p: [
          "The Python 3 library reference, under the built-in functions, defines the rule in one sentence:",
          "<i>For the built-in types supporting round(), values are rounded to the closest multiple of 10 to the power minus ndigits; if two multiples are equally close, rounding is done toward the even choice (so, for example, both round(0.5) and round(-0.5) are 0, and round(1.5) is 2).</i>",
          "The same paragraph carries the warning that explains this page's second half — that <code>round()</code> can give a result that surprises anyone who expects decimal arithmetic, because the value it is handed is a binary float. The two facts are in the documentation next to each other, and in bug reports they are almost always confused with each other."
        ],
      },
      {
        h: "The 2.675 that is not 2.675",
        p: [
          "A tie has to be exact. 2.675 has no exact binary representation, so the float nearest to it is a little below, and the rounding never sees a tie:"
        ],
        code: {
          lines: [
            ">>> round(2.675, 2)",
            "2.67",
            ">>> Decimal(2.675)",
            "Decimal('2.67499999999999982236431605997495353221893310546875')",
            ">>> Decimal('2.675')",
            "Decimal('2.675')",
            ">>> round(0.125, 2)",
            "0.12",
            ">>> round(0.135, 2)",
            "0.14",
          ],
        },
        p: [
          "<code>0.125</code> is exact in binary, so it is a true tie and half-to-even sends it down to <code>0.12</code>. <code>0.135</code> is not exact and its nearest float is slightly above, so it rounds up like any value above the tie. Neither result is a bug; the first is the rounding rule, the second is the representation."
        ],
        table: {
          head: ["Call", "Result", "Cause"],
          rows: [
            ["<code>round(2.5)</code>", "<code>2</code>", "a true tie, rounded to even"],
            ["<code>round(2.675, 2)</code>", "<code>2.67</code>", "the float is below the tie"],
            ["<code>round(0.125, 2)</code>", "<code>0.12</code>", "a true tie, rounded to even"],
            ["<code>round(0.135, 2)</code>", "<code>0.14</code>", "the float is above the tie"],
            ["<code>round(1000000000000.5)</code>", "<code>1000000000000</code>", "a tie, and the even side is the lower one"],
          ],
        },
      },
      {
        h: "The three neighbours that round differently",
        p: [
          "Python has more than one rounding available, and each says a different thing:"
        ],
        table: {
          head: ["Call", "Result on 2.5", "Rule"],
          rows: [
            ["<code>round(2.5)</code>", "<code>2</code>", "half to even"],
            ["<code>format(2.5, '.0f')</code>", "<code>2</code>", "half to even as well"],
            ["<code>math.floor(2.5)</code>", "<code>2</code>", "toward −∞"],
            ["<code>math.ceil(2.5)</code>", "<code>3</code>", "toward +∞"],
            ["<code>int(2.5)</code>", "<code>2</code>", "toward zero, not a rounding"],
            ["<code>Decimal('2.5').quantize(Decimal('1'), ROUND_HALF_UP)</code>", "<code>3</code>", "half away from zero"],
          ],
        },
        p: [
          "In JavaScript the same call answers differently: <code>Math.round(2.5)</code> is 3 and <code>Math.round(-0.5)</code> is <code>-0</code>, because it rounds half <i>up</i>, toward +∞. A number ported from a JS report to a Python script will disagree with the report on every tie, and the only way to find out is to look at the halves."
        ],
        code: {
          lines: [
            "// Node v22.14.0, the same values",
            "Math.round(0.5)   // 1",
            "Math.round(2.5)   // 3",
            "Math.round(-0.5)  // -0",
            "(2.5).toFixed(0)  // \"3\"",
            "(1.5).toFixed(0)  // \"2\"   <- not half-up",
          ],
        },
        note: "toFixed is a third rule again: it rounds the exact binary value, which is why (2.5).toFixed(0) is \"3\" but (1.5).toFixed(0) is \"2\" and (1.005).toFixed(2) is \"1.00\"."
      },
      {
        h: "How to get the rule you meant",
        p: [
          "Pick by the type of the data, not by the function name:"
        ],
        ul: [
          "<b>Money and anything measured in cents:</b> keep it in <code>Decimal</code> from the first step and round with an explicit mode. <code>Decimal(\"2.675\").quantize(Decimal(\"0.01\"), rounding=ROUND_HALF_UP)</code> gives <code>2.68</code>, the answer a person expecting school rounding wants.",
          "<b>Display:</b> <code>format(x, \".2f\")</code> gives the same half-to-even rule with a fixed number of digits and no float surprises in the output string.",
          "<b>Statistics:</b> half-to-even is the unbiased choice, which is why it is the default: a long column of halves rounded up adds a systematic error, and rounding to even cancels it out over many values.",
          "<b>Anything that must match another system:</b> read that system's rule and implement it, because there is no universal default. Java's <code>Math.round</code>, JS and <code>ROUND_HALF_UP</code> are one family; Python's <code>round</code> and IEEE 754's default are another."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "The result cannot tell you whether it came from the rounding rule or from the representation — both produce a number one step below the <i>obvious</i> answer, and only the value's exact binary form separates them. It also cannot tell you that a value is a tie: comparing <code>x</code> with its rounded result is not a test, because the comparison itself is done in floats.",
          "And it says nothing about the caller's intent. Half-to-even is the right rule for a measurement and the wrong one for a price, and no default can know which of those a variable holds."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/python-cheat-sheet.html", t: "The Python cheat sheet", d: "round, format, Decimal and the number types, with the calls that behave differently from other languages." },
      { h: "/qa/javascript-tofixed-rounding-1-005.html", t: "Why toFixed(2) on 1.005 gives 1.00", d: "The same binary-float problem in JavaScript, measured on the values that show it." },
    ],
    faq: [
      { q: "Is round(2.5) a bug in Python?", a: "No. It is documented in the library reference: a tie goes toward the even choice. Python 2's round was different, which is where the expectation comes from, and Python 3's is the IEEE 754 default for binary floats." },
      { q: "Why does round(2.675, 2) give 2.67?", a: "Because the float nearest to 2.675 is 2.674999999999999822…, which is below the tie, so the call rounds down to the nearest hundredth. Decimal('2.675') holds exactly 2.675 and rounds to 2.68 with ROUND_HALF_UP." },
      { q: "How do I round half up in Python?", a: "Use Decimal and a rounding mode: Decimal(x).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP). For integer halves, math.floor(x + 0.5) gives half-up for positive values and is wrong for negatives; Decimal is the version that stays correct in both directions." },
      { q: "Does numpy round differently?", a: "No, numpy.round also rounds half to even, and it documents it as <i>banker's rounding</i>. np.round(2.5) is 2.0 and np.round(3.5) is 4.0, the same rule as the built-in." },
    ],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "linux-chmod-x-directory-traversal",
    group: "developer",
    date: "2026-12-12",
    tag: "Linux · permissions",
    question: "Why can I list a directory I cannot open a file from?",
    shortQ: "A directory needs the x bit to walk through it",
    title: "chmod 644 on a Directory: Names List, Paths Don't Open | AutoCat",
    desc: "Read permission on a directory lists its names; execute permission is what lets you stat or open anything inside. Mode 644 lists names and refuses every path below. Measured per mode.",
    keywords: "chmod 644 directory, directory execute permission, permission denied directory, r without x, namei permission denied, test -e permission denied, existsSync false permission",
    lede: "On a file, <code>r</code> reads it and <code>x</code> runs it. On a directory the two letters mean different things: <code>r</code> lets you read the list of names, and <code>x</code> lets you pass through the directory to the entries named in it. A directory at mode 644 gives the first without the second, which is why <code>ls</code> prints the names, <code>ls -l</code> prints <code>d?????????</code>, and every path below it answers <i>Permission denied</i>.",
    short: [
      { b: "r lists names; x opens them.", t: "At <code>chmod 644</code>, <code>ls dir</code> printed <code>inner</code> and exited 0, while <code>cat dir/inner/f.txt</code> printed <code>Permission denied</code> and exited 1." },
      { b: "Without x, the answer is EACCES, not ENOENT.", t: "Node's <code>readFileSync</code> returned <code>EACCES</code> for an existing and a non-existent file inside a mode-000 directory alike; <code>existsSync</code> returned <code>false</code> for the file that was there." },
      { b: "The error names the component that stopped it.", t: "<code>namei -l dir/inner/f.txt</code> printed the directory's permissions and then <code>inner - Permission denied</code> at the level that lacks the bit." }
    ],
    blocks: [
      {
        h: "What each permission bit does to a directory",
        p: [
          "Linux 6.12, one directory with one file inside, chmod'ed through four modes and read four ways. Every line is a measured exit status or message:"
        ],
        table: {
          head: ["Mode", "ls dir", "cat dir/inner/f.txt", "Meaning"],
          rows: [
            ["<code>755</code>", "lists <code>inner</code>", "prints the file", "the normal case"],
            ["<code>644</code>", "lists <code>inner</code>", "<code>Permission denied</code>, exit 1", "names readable, nothing below is reachable"],
            ["<code>400</code>", "lists <code>inner</code>", "<code>Permission denied</code>, exit 1", "same as 644 for traversal: no x"],
            ["<code>111</code>", "<code>ls: cannot open directory</code>, exit 2", "prints the file", "passable but not listable"],
            ["<code>000</code>", "<code>ls: cannot open directory</code>, exit 2", "<code>Permission denied</code>, exit 1", "neither"],
          ],
        },
        p: [
          "<code>111</code> is the row that makes the rule obvious from the other side: with only the execute bit, a program that already knows a path can open it, and a program that wants the listing cannot. That is the layout a web server uses for a directory whose names should not be enumerated."
        ],
      },
      {
        h: "The three calls that answer differently",
        p: [
          "Inside a mode-644 directory, the same path gives a different answer depending on which question is asked — and two of the answers are actively misleading:"
        ],
        code: {
          lines: [
            "$ ls dir",
            "inner                      # the name, exit 0",
            "$ ls -l dir",
            "d????????? ? ? ? ?  ? inner # 'cannot access inner: Permission denied', exit 1",
            "$ test -e dir/inner/f.txt; echo $?",
            "1                          # '-e' says: no such file",
            "$ cat dir/inner/f.txt",
            "cat: dir/inner/f.txt: Permission denied",
          ],
        },
        p: [
          "<code>test -e</code> answers 1 for <i>the stat failed</i>, and the caller cannot tell a missing file from a permission problem. The same collapse happens in Node: <code>fs.existsSync</code> returned <code>false</code> for a file that was there, because it is implemented as a stat whose error is swallowed. The distinction survives only where the error is surfaced: <code>fs.statSync</code> and <code>fs.accessSync</code> both returned <code>EACCES</code>, and <code>fs.readFileSync</code> returned <code>EACCES</code> with the path attached."
        ],
        table: {
          head: ["Call inside a 000 directory", "Answer", "Whether it tells the truth"],
          rows: [
            ["<code>fs.readFileSync(p)</code>", "<code>EACCES</code>", "yes, for the existing and the missing file alike"],
            ["<code>fs.statSync(p)</code>", "<code>EACCES</code>", "yes"],
            ["<code>fs.accessSync(p, R_OK)</code>", "<code>EACCES</code>", "yes"],
            ["<code>fs.existsSync(p)</code>", "<code>false</code>", "no — it reads as <i>absent</i>"],
            ["<code>test -e p</code> in a shell", "exit 1", "no — same collapse"],
            ["<code>ls -l</code> on the parent", "<code>d?????????</code>", "yes, if you read the question marks"]
          ],
        },
      },
      {
        h: "Why EACCES and not ENOENT",
        p: [
          "The kernel resolves a path one component at a time, and each step needs the execute bit on the directory it is standing in. When that step is refused, the answer is errno 13, EACCES, with no information about whether the next component exists — answering <i>ENOENT</i> would leak the listing one name at a time, and answering <i>exists</i> would leak it too.",
          "Measured with the parent at mode 000, on an existing file and on a name that was never there:"
        ],
        code: {
          lines: [
            "$ chmod 000 sealed",
            "$ node -e 'const fs=require(\"node:fs\");",
            "  for (const p of [\"sealed/inner/f.txt\", \"sealed/inner/absent.txt\"]) {",
            "    try { fs.readFileSync(p); } catch (e) { console.log(p, e.code); }",
            "  }'",
            "sealed/inner/f.txt EACCES",
            "sealed/inner/absent.txt EACCES",
          ],
        },
        p: [
          "One code, two different truths behind it. That is why a program that treats ENOENT as <i>create it</i> must not treat EACCES the same way, and why a program that treats EACCES as <i>exists but forbidden</i> is also guessing: the file may not exist at all."
        ],
      },
      {
        h: "Finding the component that stopped it",
        p: [
          "For a path of any depth, the diagnosis is one command. <code>namei</code> walks the path and prints the permissions and owner of every component, then marks the first one it cannot traverse:"
        ],
        code: {
          lines: [
            "$ chmod 644 dir",
            "$ namei -l dir/inner/f.txt",
            "f: dir/inner/f.txt",
            "drw-r--r-- 1000 1000 dir",
            "                      inner - Permission denied",
          ],
        },
        p: [
          "The line that matters is the one before the complaint: <code>drw-r--r--</code> is mode 644, a directory without the execute bit. <code>namei -l</code> is in util-linux and is present in most base images; where it is not, <code>ls -ld</code> on each prefix of the path does the same job more slowly.",
          "The fix is one command and does not touch the files inside: <code>chmod 755 dir</code> restored every path below it, and the file mode itself was never the problem."
        ],
      },
      {
        h: "Where this bites in practice",
        p: [
          "The three places it is most often found:"
        ],
        ul: [
          "<b>A deploy that copied a directory tree with a restrictive umask.</b> Directories end up at 644, the application can list its own config directory and cannot open <code>config/settings.json</code>; the health check reports a missing file, not a permission error.",
          "<b>A home directory chmod'ed to 644.</b> The user can log in, list their files and read none of them; <code>ssh</code> complains about keys it can see.",
          "<b>A mounted volume whose directory mode came from the host.</b> Files inside it are readable, the directory is not traversable, and every tool reports a different error — <i>no such file</i> from <code>test -e</code>, <i>permission denied</i> from <code>cat</code>, <code>null</code> from a language that swallows the error."
        ],
        note: "The x bit is also what makes a directory usable as a working directory: cd needs it, and so does resolving a relative path that passes through it. A shell that fails to cd may still list the names, which is the same split seen from another angle."
      },
      {
        h: "What this cannot tell you",
        p: [
          "It cannot tell you whether a path exists when the traversal is refused — the kernel deliberately withholds that, and no library can recover it without permission. It also cannot tell you which of several directories in a chain lacks the bit, unless you walk the chain with something like <code>namei -l</code>.",
          "And it says nothing about ACLs, mount options or SELinux labels: a directory can be 755 and still refuse access because an ACL entry denies it, and the message is the same <i>Permission denied</i>. When the mode looks right, that is the next place to look."
        ],
      },
    ],
    links: [
      { h: "/errors/enoent-no-such-file-or-directory.html", t: "ENOENT, and when it is really EACCES", d: "The error page whose first cause is this one: a parent directory the process cannot traverse." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "chmod, ls, stat, find and namei, with the permission bits spelled out for files and directories." },
    ],
    faq: [
      { q: "Why does ls work but cat fail?", a: "Reading a directory's own entries needs r on the directory; opening a file named in it needs x on every directory in the path. Mode 644 gives the first and withholds the second, so the names are printable and the contents are not reachable." },
      { q: "Why does ls -l show question marks?", a: "Because the listing engine can read the names but cannot stat each entry without the x bit, and it prints d????????? rather than a mode it did not learn. The permission denied message is on stderr and the exit status is 1." },
      { q: "Is 711 a good mode for a shared directory?", a: "It is the standard choice when people must reach known paths but must not enumerate the names: upload directories, per-user spool directories, home directories on a shared host. It is a deliberate trade, not an accident, and it should be documented as one." },
      { q: "Does root need the x bit?", a: "No. Root bypasses the permission check for traversal, so the same mode 644 directory is walkable by root and not by anyone else — which is why a container that runs as root can hide this bug until it runs as a normal user in production." },
    ],
  }
];
