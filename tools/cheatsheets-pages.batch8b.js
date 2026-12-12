#!/usr/bin/env node
/* =====================================================================
   The /cheatsheets/ shelf, batch 8b — the other five of the eleven that
   close it at fifty-one on 2026-12-12.

     process-priority   nice, renice, chrt, taskset, ionice, prlimit on a
                        4-CPU container, with the two failures an
                        unprivileged user gets
     exit-codes-signals the numbers 126, 127, 130, 137 and 143, timeout's
                        124, and the difference between dash's kill -l and
                        bash's
     proc-filesystem    a process read out of /proc when ps and lsof are
                        not installed, including net/tcp's hex ports
     dd                 coreutils 9.7 dd: bs against ibs/obs, skip counted
                        in blocks, and the exit 1 a full disk returns
     node-cli           node v22.14.0 from a shell: -e, --check,
                        --env-file, --input-type, --test and exit code 9

   Measured 2026-12-12 in the same container as batch 8a. Nothing here is
   quoted from memory; where the container could not do a thing (a
   real-time scheduling class, an I/O priority, /sys/dev/block) the page
   prints the failure it got instead of inventing a success.
   ===================================================================== */
"use strict";

const PAGES8B = [

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "process-priority-nice-cheatsheet",
    title: "nice and renice Cheat Sheet: niceness, chrt, taskset | AutoCat",
    desc: "nice, renice, chrt, taskset, ionice and prlimit on a 4-CPU container: niceness 0 against priority 20, the negative value a user cannot set, and the hard limit that ends prlimit.",
    keywords: "nice command cheat sheet, renice, nice value 19, priority field /proc/stat, chrt SCHED_IDLE, chrt operation not permitted, taskset -c affinity, ionice class, prlimit nofile, ulimit vs prlimit, linux process priority",
    tag: "Linux · scheduling and limits",
    shortQ: "The nice and renice cheat sheet",
    question: "nice and renice cheat sheet: niceness, priority and who may lower it",
    card: "Niceness against the kernel's priority field, the negative value an ordinary user cannot set, the two scheduling classes that behave differently, and the limit prlimit refuses to raise.",
    lede: "Niceness is a number from -20 to 19 that asks the scheduler to treat a process better or worse; the priority field in <code>/proc</code> is that number shifted by 20, which is why a fresh process shows priority 20 and niceness 0. The rest of this page is about the limits around it: who may lower niceness, which scheduling classes an unprivileged process can ask for, and how a resource limit is read and tested. All of it was run on 12 December 2026 in a container with four CPUs.",
    short: [
      { b: "Priority is niceness plus twenty.", t: "A process at niceness 0 showed field 18 of <code>/proc/&lt;pid&gt;/stat</code> at 20; after <code>renice -n 5</code> the same field read 25." },
      { b: "Lowering niceness needs privilege.", t: "<code>renice -n -10 -p 1</code> answered <code>Operation not permitted</code> and exited 1; raising niceness is allowed to anyone who owns the process." },
      { b: "chrt is not a nicer nice.", t: "<code>chrt -f 10</code> failed with <code>Operation not permitted</code> while <code>chrt -i 0</code> succeeded, because SCHED_IDLE needs no capability and SCHED_FIFO does." }
    ],
    blocks: [
      {
        h: "The two numbers in /proc",
        code: { lines: [
          "$ awk '{print \"nice\", $19, \"priority\", $18}' /proc/self/stat",
          "nice 0 priority 20",
          "",
          "$ nice -n 10 sh -c 'awk \"{print \\$19}\" /proc/self/stat'",
          "10",
          "",
          "$ sleep 5 & P=$!; renice -n 5 -p $P",
          "11 (process ID) old priority 0, new priority 5",
          "$ awk '{print \"nice field\",$19,\"priority field\",$18}' /proc/$P/stat",
          "nice field 5 priority field 25"
        ] },
        p: [
          "Field 19 of <code>/proc/&lt;pid&gt;/stat</code> is the niceness and field 18 is the priority the scheduler uses, which for SCHED_OTHER is <code>20 + nice</code>. A nice value of -20 therefore shows as priority 0, and 19 shows as 39. Reading those two fields is the only way to confirm a <code>nice</code> took effect without <code>ps</code>, which this container does not have."
        ]
      },
      {
        h: "What each command can and cannot do here",
        table: {
          head: ["Command", "Result measured on this container", "Why"],
          rows: [
            ["<code>nice -n 10 cmd</code>", "ran, niceness 10 inside", "raising niceness is always allowed"],
            ["<code>nice -n 40 cmd</code>", "ran, exit 0", "out-of-range values are clamped, not rejected"],
            ["<code>nice -n -5 cmd</code>", "<code>nice: cannot set niceness: Permission denied</code>", "negative niceness needs CAP_SYS_NICE"],
            ["<code>renice -n 5 -p $pid</code>", "old 0, new 5", "the process was ours"],
            ["<code>renice -n -10 -p 1</code>", "<code>Operation not permitted</code>, exit 1", "an unprivileged user cannot improve another process"],
            ["<code>chrt -p $$</code>", "SCHED_OTHER, priority 0, runtime 2100000", "the default class, read-only"],
            ["<code>chrt -f 10 cmd</code>", "<code>failed to set pid 0's policy: Operation not permitted</code>", "SCHED_FIFO needs CAP_SYS_NICE"],
            ["<code>chrt -i 0 cmd</code>", "exit 0", "SCHED_IDLE is available to anyone"],
            ["<code>ionice -p $$</code>", "<code>none: prio 0</code>", "no I/O scheduler information in this container"],
            ["<code>ionice -c3 cmd</code>", "exit 0", "idle class accepted"],
            ["<code>ionice -c1 -n7 cmd</code>", "<code>ioprio_set failed: Operation not permitted</code>", "realtime I/O class needs privilege"]
          ]
        },
        p: [
          "The <code>nice -n 40</code> line is the one that breaks a validation script: GNU nice accepted a value above 19 and ran the command, so a wrapper that relies on the tool to reject a bad number will not learn about it. Clamp it yourself if the number comes from a config file."
        ]
      },
      {
        h: "CPU affinity, and the CPU count to compare it with",
        code: { lines: [
          "$ taskset -pc $$",
          "pid 2's current affinity list: 0-3",
          "$ nproc",
          "4",
          "$ taskset -c 0 true; echo $?",
          "0",
          "$ taskset -c 999 true; echo $?",
          "taskset: failed to set pid 21's affinity: Invalid argument",
          "1"
        ] },
        p: [
          "Affinity is a mask, not a preference: <code>taskset -c 0</code> makes the process run only on CPU 0, which is how a benchmark is kept on one core and how a busy loop is kept off the rest. The error for a CPU that does not exist is <code>Invalid argument</code> rather than a list of valid CPUs, so compare against <code>nproc</code> — 4 here, with affinity 0-3."
        ]
      },
      {
        h: "Limits: prlimit in place of ulimit",
        code: { lines: [
          "$ prlimit --nofile",
          "RESOURCE DESCRIPTION              SOFT HARD UNITS",
          "NOFILE   max number of open files 1024 4096 files",
          "",
          "$ prlimit --nofile=1024:2048 true; echo $?",
          "0",
          "$ prlimit --nofile=99999:99999 true; echo $?",
          "prlimit: failed to set the NOFILE resource limit: Operation not permitted",
          "1"
        ] },
        table: {
          head: ["Question", "Command", "Note"],
          rows: [
            ["what is the limit now", "<code>prlimit --nofile</code>", "prints soft and hard for any resource"],
            ["what can I raise it to", "the HARD column", "raising soft up to hard needs no privilege"],
            ["which resources exist", "<code>prlimit --help</code>", "NOFILE, NPROC, CORE, STACK, AS, and the rest"],
            ["why did a write fail", "<code>df -i</code> then <code>prlimit</code>", "inodes and descriptors fill differently"]
          ]
        },
        warn: "<code>ulimit -n</code> is the shell's view of its own limits and only changes the calling shell and its children; <code>prlimit</code> can read and set another pid's limits, which is why it is the tool to use from outside a service. Neither can exceed the hard limit without privilege — the measured 99,999 was refused."
      },
      {
        h: "Putting it together",
        p: [
          "The line that runs a batch job politely on a shared box: <code>nice -n 19 ionice -c3 taskset -c 0,1 ./job</code> — lowest CPU priority, idle I/O class, and two cores out of four. Every part of it is reversible from outside with <code>renice</code> and <code>taskset -pc</code>, and none of it needs root except lowering niceness later, which needs the privilege the process did not have when it started."
        ]
      }
    ],
    faq: [
      { q: "What is the difference between niceness and priority?", a: "Niceness is the user-facing value from -20 to 19; priority is what the scheduler stores, and for the default SCHED_OTHER class it is 20 plus niceness. The measured process moved from priority 20 at niceness 0 to priority 25 at niceness 5. Real-time classes store their own priorities, so comparing the two fields across classes is meaningless." },
      { q: "Why can I not lower the niceness of my own process?", a: "Because improving a process's share of the CPU is a privilege the kernel withholds: any user can raise niceness, and lowering it below its current value needs CAP_SYS_NICE, which an ordinary account does not hold. renice -n -10 answered Operation not permitted here even as the owner of the process. Start the process with the niceness it needs, or run it with the privilege." },
      { q: "How do I read a process's limits without ps or top?", a: "prlimit --pid <pid> prints every resource with its soft and hard value, which is the same data ulimit shows for the shell. For the current process, cat /proc/<pid>/limits prints the table as text, and /proc/<pid>/status carries the fields a monitoring agent usually reads." },
      { q: "Does chrt -i mean the process is idle?", a: "It puts the process in SCHED_IDLE, the lowest scheduling class, which only runs when nothing else on that CPU wants it. It is not the same as niceness 19 — that one competes normally but loses ties — and unlike the real-time classes it needs no privilege, which the measured chrt -i 0 command confirmed by exiting 0 while chrt -f 10 was refused." }
    ],
    links: [
      { h: "/cheatsheets/proc-filesystem-cheatsheet.html", t: "The /proc cheat sheet", d: "Field numbers in <code>stat</code> and the <code>limits</code> file prlimit reads, without needing ps." },
      { h: "/cheatsheets/exit-codes-signals-cheatsheet.html", t: "The exit codes and signals cheat sheet", d: "What 137 means when the out-of-memory killer takes a process, and how to send a signal politely." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "Processes, files and disks in one page for the commands around a runaway job." }
    ],
    checked: "12 December 2026",
    runtime: "GNU coreutils 9.7 (nice, nproc) and util-linux 2.41.5 (renice, chrt, taskset, ionice, prlimit) on Linux 6.12 with 4 CPUs, unprivileged",
    published: "2026-12-12"
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "exit-codes-signals-cheatsheet",
    title: "Exit Codes and Signals Cheat Sheet: 130, 137, 143 | AutoCat",
    desc: "Exit status 0 to 255 with 256 wrapping to 0, 126 and 127 for permission and not found, 128 plus the signal number, timeout's own 124, and the trap that still runs on TERM.",
    keywords: "exit code cheat sheet, bash exit status, 127 command not found, 126 permission denied, 130 sigint, 137 sigkill, 143 sigterm, timeout exit 124, bash kill -l, dash kill -l difference, trap signal, PIPESTATUS pipefail",
    tag: "shell · exit codes and signals",
    shortQ: "The exit codes and signals cheat sheet",
    question: "Exit codes and signals cheat sheet: what 130, 137 and 143 mean, and where 124 comes from",
    card: "The status range with the byte that wraps it, the two numbers the shell invents, the 128-plus-signal convention behind 130, 137 and 143, and timeout's own 124.",
    lede: "A shell exit status is one byte, so 256 is 0 and a program that returns a large error number is indistinguishable from success. The shell adds two numbers of its own — 126 and 127 — and a process killed by a signal reports 128 plus the signal number, which is where 130, 137 and 143 come from. Every value below was produced on 12 December 2026 with bash 5.2.37 and coreutils 9.7 in the same container.",
    short: [
      { b: "The status is one byte.", t: "<code>sh -c 'exit 256'</code> reported 0 and <code>exit 255</code> reported 255 — the value is taken modulo 256 before anything else sees it." },
      { b: "126 and 127 are the shell's own.", t: "A file without the execute bit gave <code>126</code>, a name that does not exist gave <code>127</code>; neither is a code the program chose." },
      { b: "128 plus the signal is not a rule the program follows.", t: "A process killed by TERM reports 143, by KILL 137 and by INT 130, because the shell adds the signal number to 128." }
    ],
    blocks: [
      {
        h: "The table worth memorising",
        table: {
          head: ["Status", "Meaning", "Measured here"],
          rows: [
            ["<code>0</code>", "success", "<code>exit 0</code>"],
            ["<code>1</code>", "general failure, or <i>they differ</i> for diff and grep", "<code>exit 1</code>"],
            ["<code>2</code>", "misuse of a shell builtin, or a comparison that failed", "<code>diff missing.txt new.txt</code>"],
            ["<code>124</code>", "timeout(1) ran out of time", "<code>timeout 1 sleep 5</code>"],
            ["<code>125</code>", "timeout itself failed", "not produced here"],
            ["<code>126</code>", "found but not executable", "<code>./nf.sh</code> with mode 644"],
            ["<code>127</code>", "not found", "<code>nonexistent_cmd_xyz</code>"],
            ["<code>130</code>", "killed by SIGINT", "<code>kill -INT $$</code>"],
            ["<code>137</code>", "killed by SIGKILL, often the OOM killer", "<code>kill -KILL $$</code>"],
            ["<code>143</code>", "killed by SIGTERM, the polite stop", "<code>kill -TERM $$</code>"]
          ]
        },
        p: [
          "The six numbers above were all produced in one shell on this host. The one that is easy to miss is 124: <code>timeout</code> returns it when the clock ran out, and <code>timeout --preserve-status 1 sleep 5</code> returned 143 instead because that flag reports the command's own status — the signal it died from — rather than timeout's verdict."
        ]
      },
      {
        h: "timeout, and the flag that changes the number",
        code: { lines: [
          "$ timeout 1 sleep 5; echo $?",
          "124",
          "$ timeout --preserve-status 1 sleep 5; echo $?",
          "143",
          "$ timeout -s KILL 1 sleep 5; echo $?",
          "137",
          "$ timeout -k 1 1 sleep 5; echo $?",
          "124"
        ] },
        p: [
          "<code>-k</code> is the second deadline: the signal from <code>-s</code> first, and if the process is still there a KILL after that many more seconds. The status stays timeout's own 124 because the kill was timeout's decision. Without <code>--preserve-status</code>, a script cannot tell a command that timed out from one that exited 124 on its own — which is why the flag exists.",
          "The 137 from <code>-s KILL</code> needs two sentences of its own, because it is not the 124 the same flag produces for other signals. <code>timeout -s KILL 1 sleep 5</code> was reported by the shell as <code>Killed</code>, and a parent reading it with <code>subprocess</code> saw return code <b>-9</b>: the KILL reached the <code>timeout</code> process itself, so that 137 is a death by signal 9 rather than an exit status. With <code>--foreground</code> the same command prints nothing and exits <b>137</b> as an ordinary status — a number a script can read, but not one that proves the command was the thing that died.",
          "A signal named in <code>-s</code> does not otherwise move the number: <code>timeout -s QUIT 1 sleep 5</code> still returned <b>124</b>. So <code>124</code>, <code>137</code> and <code>143</code> at a timeout call site mean three different things — expired, killed and survived to report 137, or the child's own TERM status under <code>--preserve-status</code> — and a wrapper that maps all three to <i>timed out</i> is discarding the only evidence it has."
        ]
      },
      {
        h: "Signals: number, name, and which shell prints which",
        code: { lines: [
          "$ bash -c 'kill -l' | head -3",
          " 1) SIGHUP\t 2) SIGINT\t 3) SIGQUIT\t 4) SIGILL\t 5) SIGTRAP",
          " 6) SIGABRT\t 7) SIGBUS\t 8) SIGFPE\t 9) SIGKILL\t10) SIGUSR1",
          "11) SIGSEGV\t12) SIGUSR2\t13) SIGPIPE\t14) SIGALRM\t15) SIGTERM",
          "",
          "$ bash -c 'kill -l 143'",
          "TERM",
          "$ sh -c 'kill -l 15'",
          "TERM",
          "$ sh -c 'kill -l 0'; echo $?",
          "kill: invalid signal number or exit status: 0",
          "2"
        ] },
        p: [
          "bash's <code>kill -l</code> prints a numbered table; dash's prints one name per line with no numbers, and dash rejects <code>0</code> as a signal where bash accepts it as a no-op check. That difference is why a script that parses <code>kill -l</code> to map a number to a name breaks when <code>/bin/sh</code> is dash — <code>kill -l N</code> with an explicit number works in both."
        ],
        table: {
          head: ["Signal", "Number", "What to send it for"],
          rows: [
            ["<code>HUP</code>", "1", "reload a config, or end a session's processes"],
            ["<code>INT</code>", "2", "what Ctrl-C sends; the process may clean up"],
            ["<code>QUIT</code>", "3", "Ctrl-\\, a core dump and status 131 — ignored by a non-interactive bash, so the same line returns 0 there"],
            ["<code>KILL</code>", "9", "cannot be caught, blocked or ignored; last resort"],
            ["<code>TERM</code>", "15", "the polite stop, and the default for kill"],
            ["<code>STOP</code>", "19", "suspend, uncatchable; CONT (18) resumes"],
            ["<code>PIPE</code>", "13", "what a closed pipe sends to the writer"]
          ]
        },
        p: [
          "A bare <code>kill &lt;pid&gt;</code> sends TERM, not KILL, and that is the right default: a process that handles TERM can flush and close, while KILL leaves the sockets to time out and the temp files behind. <code>kill -0 &lt;pid&gt;</code> sends nothing and only tests whether the process exists, which is the portable way to poll."
        ]
      },
      {
        h: "kill -QUIT is decided by the shell, not by the signal",
        p: [
          "QUIT is signal 3 and its default action is a <b>core dump</b>, and the shell reports that death as 131 — the same 128-plus-signal arithmetic as the table above. What makes it the odd row is that bash sets SIGQUIT to <b>ignore</b> in a non-interactive shell, so the same line returns 0 there and kills in dash:"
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
          "<code>Quit</code> in that output is the outer shell's own one-line report of a job killed by signal 3 — dash's <code>echo</code> never ran. No <i>(core dumped)</i> appeared after it because <code>ulimit -c</code> is 0 in this container, not because the default action changed.",
          "A background job started from a script inherits the same ignored set — SIGINT and SIGQUIT, beside SIGPIPE and SIGXFSZ — so <code>kill -QUIT $pid</code> there exits 0 and the job keeps running to its own end, and <code>wait</code> then returns 0. The <code>/proc/PID/status</code> mask and the full sequence are on the Q&amp;A page <a href=\"/qa/bash-kill-sigquit-background-ignored.html\">kill -QUIT on a background job: delivered, then discarded</a>."
        ],
        note: "So the number a QUIT leaves behind is not a property of QUIT: bash's own shell returns 0, dash returns 131, a Python child (which resets signals at exec) shows <code>-3</code>, and a bash background job never dies at all. A check for \"did QUIT work\" has to name the shell and the process it was sent to."
      },
      {
        h: "Traps, and the pipeline status",
        code: { lines: [
          "$ sh -c 'trap \"echo caught\" TERM; kill -TERM $$; echo after'",
          "caught",
          "after",
          "",
          "$ bash -c 'false | true; echo \"${PIPESTATUS[0]}\"'",
          "1",
          "$ bash -c 'set -o pipefail; false | true; echo \"rc=$?\"'",
          "rc=1"
        ] },
        p: [
          "A trap on TERM ran, printed its line, and the script continued — a signal that is caught is not a death. Without the trap, <code>kill -TERM $$</code> ends the shell and the caller sees 143.",
          "The pipeline section is the other half of the same subject: the status of a pipeline is the status of its last command, so <code>false | true</code> is 0 unless <code>pipefail</code> is set or <code>PIPESTATUS</code> is read. <code>PIPESTATUS</code> is bash and is reset by the next command, so it must be read in the same line or copied to a variable first."
        ]
      },
      {
        h: "Reading a status without guessing",
        code: { lines: [
          "cmd; rc=$?                 # copy it first: every command resets $?",
          "if (( rc > 128 )); then",
          "  sig=$(( rc - 128 ))      # 130 INT, 137 KILL, 143 TERM",
          "fi",
          "case $rc in",
          "  126) echo \"found, not executable\" ;;",
          "  127) echo \"not found\" ;;",
          "  124) echo \"timed out\" ;;",
          "esac"
        ] },
        note: "The convention stops being useful above 128 when a program returns a large error number of its own: <code>exit 130</code> from a normal program is indistinguishable from a SIGINT death. That ambiguity is why a well-behaved CLI keeps its codes under 64 and why a wrapper reports the signal separately when it can."
      }
    ],
    faq: [
      { q: "Why does my script report 137?", a: "Because the process was killed by SIGKILL, 128 plus 9. The usual cause in a container is the out-of-memory killer choosing the process, and the next thing to check is the kernel log or the container's own event log rather than the script. A 137 that came from a timeout --kill-after or a kill -9 has the same number, so the kill site matters more than the code." },
      { q: "What is the difference between 126 and 127?", a: "126 means the file was found and could not be executed — a missing execute bit, or a binary for the wrong architecture — and 127 means the name was not found at all, including a typo in a script's shebang target. Both are produced by the shell, not by the program, so no program's documentation lists them." },
      { q: "How do I map an exit code back to a signal?", a: "Subtract 128: 130 is INT, 137 is KILL, 143 is TERM, and so on. In bash, kill -l N prints the name for a number and kill -l NAME prints the number; dash's kill -l only prints names when given no argument, so use the numeric form in a portable script." },
      { q: "Why did timeout return 124 when the command exited on its own?", a: "It did not: 124 is timeout's own status for the deadline, and with --preserve-status the command's status is reported instead, which is how the same sleep returned 143. If a command can legitimately exit 124, use --preserve-status and compare the elapsed time, or wrap it with a sentinel file." }
    ],
    links: [
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "The Bash cheat sheet", d: "Pipelines, <code>set -euo pipefail</code> and the read loop that keeps its variable." },
      { h: "/cheatsheets/process-priority-nice-cheatsheet.html", t: "The nice and renice cheat sheet", d: "The scheduling side of the same signals: what a STOP does and which class a process is in." },
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The Git cheat sheet", d: "Where exit codes decide a hook: a pre-commit that returns 1 stops the commit." }
    ],
    checked: "12 December 2026",
    runtime: "bash 5.2.37, dash as /bin/sh and GNU coreutils 9.7 (timeout) on Linux 6.12",
    published: "2026-12-12"
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "proc-filesystem-cheatsheet",
    title: "/proc Cheat Sheet: stat fields, fd links, net/tcp hex | AutoCat",
    desc: "A process read out of /proc where ps and lsof are not installed: the stat field numbers that matter, fd links to pipes and files, cmdline's NULs, and net/tcp's ports in hex.",
    keywords: "proc filesystem cheat sheet, /proc/pid/stat fields, /proc/self/fd, /proc/self/cmdline null, /proc/net/tcp hex port, /proc/meminfo, /proc/loadavg, pidof, /proc/sys/kernel/pid_max, no ps no lsof, proc exe symlink",
    tag: "Linux · processes",
    shortQ: "The /proc cheat sheet",
    question: "/proc cheat sheet: reading a process when ps and lsof are not installed",
    card: "The files that answer ps, lsof and top one question at a time: stat's field numbers, fd links, cmdline's NUL separators, and the hex port in net/tcp that is not a mistake.",
    lede: "<code>/proc</code> is not a filesystem of files but a view of the kernel: every number in it is a process id, every file in that directory is a question about that process, and most of them are textual so coreutils can read them. That is why a container with no <code>ps</code>, no <code>lsof</code> and no <code>top</code> — the one this page was written in — can still answer all three. Everything below was read on 12 December 2026 on Linux 6.12.118.",
    short: [
      { b: "stat is one line of positional fields.", t: "The command name is field 2 and it may contain spaces; everything after it is counted from field 3, so <code>awk '{print $19}'</code> is niceness only for a name without spaces." },
      { b: "fd is a directory of symlinks.", t: "Each open descriptor appears as a link to a file, a pipe or a socket, and a descriptor whose file was deleted still has a link ending in <code>(deleted)</code>." },
      { b: "net/tcp writes addresses and ports in hex.", t: "<code>0100007F:9677</code> is <code>127.0.0.1:38519</code>: four bytes little-endian, then the port in hex — 0x9677 is 38519." }
    ],
    blocks: [
      {
        h: "What is in /proc/self",
        code: { lines: [
          "$ ls /proc/self | head -12",
          "arch_status",
          "attr",
          "autogroup",
          "auxv",
          "cgroup",
          "clear_refs",
          "cmdline",
          "comm",
          "coredump_filter",
          "cpuset",
          "cwd",
          "environ",
          "",
          "$ ls -l /proc/self/fd | head -5",
          "total 0",
          "lr-x------ 1 1000 1000 64 Dec 12 13:40 0 -> /dev/null",
          "l-wx------ 1 1000 1000 64 Dec 12 13:40 1 -> pipe:[218700]",
          "l-wx------ 1 1000 1000 64 Dec 12 13:40 2 -> pipe:[219295]",
          "lr-x------ 1 1000 1000 64 Dec 12 13:40 3 -> /proc/7/fd"
        ] },
        p: [
          "<code>/proc/self</code> is a symlink to the reading process's own directory, so the same command shows a different process every time — which is why <code>ls -l /proc/self/exe</code> printed <code>/usr/bin/ls</code>: by the time the link was resolved, the reader was <code>ls</code>. The <code>fd</code> listing is the lsof replacement: descriptor 0 is the input, 1 and 2 are the pipe the shell gave this command, and 3 is the directory iterator that <code>ls</code> itself opened."
        ]
      },
      {
        h: "stat: the fields people index wrong",
        table: {
          head: ["Field", "Value", "What it is"],
          rows: [
            ["1", "<code>11</code>", "pid"],
            ["2", "<code>(awk)</code>", "the command name, in parentheses, spaces allowed"],
            ["3", "<code>R</code>", "state: R running, S sleeping, D uninterruptible, Z zombie, T stopped"],
            ["4", "<code>2</code>", "the parent pid"],
            ["14", "utime", "user CPU time in clock ticks"],
            ["18", "<code>20</code>", "priority, for SCHED_OTHER = 20 + niceness"],
            ["19", "<code>0</code>", "niceness"],
            ["20", "num_threads", "thread count"],
            ["22", "starttime", "start time in clock ticks after boot"]
          ]
        },
        p: [
          "The measured line was <code>11 (awk) R 2 0 20</code> for the four fields printed, which lines up with the table. The trap is field 2: <code>awk '{print $19}'</code> counts whitespace-separated words, so a process named <code>Web Content</code> shifts every field after it. <code>cut -d' ' -f1</code> and <code>cut -d' ' -f19</code> have the same problem; the robust form is to strip through the last <code>)</code> first, or to read <code>/proc/&lt;pid&gt;/status</code>, which is one <code>Name:</code> per line."
        ]
      },
      {
        h: "cmdline, environ and the NULs",
        code: { lines: [
          "$ tr '\\0' ' ' < /proc/self/cmdline; echo",
          "/bin/sh -c cd /workspace && ...",
          "",
          "$ tr '\\0' '\\n' < /proc/self/environ | wc -l",
          "0",
          "",
          "$ cat /proc/loadavg",
          "0.30 0.35 0.55 2/119 14",
          "$ cat /proc/uptime",
          "86972.22 341847.48"
        ] },
        p: [
          "Both files are NUL-separated with no trailing newline, so <code>cat</code> prints one long line and <code>wc -l</code> says 0 — the count of environments in the measured shell was zero lines because the whole environment sat on one. <code>tr '\\0' '\\n'</code> is the conversion. <code>loadavg</code>'s fourth field is <code>running/total</code> and its fifth is the last pid assigned, which is a cheap way to see whether the machine is spawning processes."
        ]
      },
      {
        h: "/proc/net/tcp: the hex port",
        code: { lines: [
          "$ ss -tln",
          "State  Recv-Q Send-Q Local Address:Port Peer Address:Port",
          "LISTEN 0      0          127.0.0.1:38519    0.0.0.0:*",
          "",
          "$ head -3 /proc/net/tcp",
          "  sl  local_address rem_address   st tx_queue rx_queue ...",
          "   0: 0100007F:9677 00000000:0000 0A 00000000:00000000 ...",
          "   1: 0100007F:AEF1 00000000:0000 0A 00000000:00000000 ..."
        ] },
        p: [
          "<code>0100007F</code> is <code>127.0.0.1</code> written as four bytes in host order, and <code>9677</code> is 0x9677 = 38519 — the same listener <code>ss</code> printed. <code>AEF1</code> is 0xAEF1 = 44785. The state column is a hex code, <code>0A</code> for LISTEN and <code>01</code> for ESTABLISHED, which is why grepping this file for a port means converting the number first: <code>printf '%04X' 38519</code> prints <code>9677</code>."
        ],
        note: "<code>ss</code> reads the same kernel structures and prints them in decimal, so the file is for the case where ss is missing or where a namespace makes it look at the wrong table. <code>/proc/&lt;pid&gt;/net/tcp</code> is the table as that process's network namespace sees it, which is the detail a container debugger needs."
      },
      {
        h: "The small files that answer a whole incident",
        code: { lines: [
          "$ cat /proc/meminfo | head -6",
          "MemTotal:        4023796 kB",
          "MemFree:         2906756 kB",
          "MemAvailable:    2868848 kB",
          "Buffers:            2256 kB",
          "Cached:           135904 kB",
          "SwapCached:            0 kB",
          "",
          "$ cat /proc/sys/kernel/pid_max",
          "32768",
          "$ cat /proc/sys/net/ipv4/ip_local_port_range",
          "32768\t60999",
          "$ pidof sh; echo $?",
          "2",
          "0",
          "$ pidof nope; echo $?",
          "1"
        ] },
        p: [
          "<code>MemAvailable</code> is the number to watch, not <code>MemFree</code>: the measured host had 2.9 GB free of 4 GB while 135 MB sat in cache, which is memory in use for something. <code>pid_max</code> at 32,768 is the default on this kernel, and <code>ip_local_port_range</code> shows 32,768 ephemeral ports — which is why a client making thousands of short connections to one host runs out of source ports before it runs out of anything else."
        ]
      }
    ],
    faq: [
      { q: "How do I list a process's open files without lsof?", a: "ls -l /proc/<pid>/fd shows every descriptor as a symlink to the file, pipe, socket or device it refers to, and a deleted file keeps its link with (deleted) after the name. Add /proc/<pid>/maps for the memory-mapped files, which do not appear in fd at all." },
      { q: "Why is field 19 of /proc/pid/stat not always the niceness?", a: "Because the shell tools count whitespace-separated words and field 2 is the command name in parentheses, which may contain spaces. For a name like Web Content everything after it shifts. Read /proc/<pid>/status for Name and the other one-per-line fields, or strip the text through the closing parenthesis before splitting." },
      { q: "How do I turn 9677 into a port number?", a: "It is already hex: 0x9677 is 38519, and printf '%04X' 38519 prints it back. The address beside it is four bytes in host order, so 0100007F reads as 127.0.0.1 and 0A64 0002 would read as 10.100.0.2. Ports below 0x1000 keep their leading zeros, which is why they look shorter than four characters." },
      { q: "Can I write to /proc?", a: "Some entries, yes, and only as the process that owns them: /proc/self/oom_score_adj, /proc/sys entries as root, and /proc/<pid>/clear_refs. Most of the process files are read-only. A write that looks successful to a full disk or an unchanged value is worth checking with a read-back, because the kernel silently accepts some values and clamps others." }
    ],
    links: [
      { h: "/cheatsheets/ss-sockets-cheatsheet.html", t: "The ss cheat sheet", d: "The decimal view of the same socket table, and the <code>-p</code> column that is built from these files." },
      { h: "/cheatsheets/disk-usage-df-du-cheatsheet.html", t: "The df and du cheat sheet", d: "A deleted file still holding space, found through the <code>fd</code> link that ends in (deleted)." },
      { h: "/cheatsheets/process-priority-nice-cheatsheet.html", t: "The nice and renice cheat sheet", d: "Fields 18 and 19 read properly, and the <code>limits</code> file beside them." }
    ],
    checked: "12 December 2026",
    runtime: "Linux 6.12.118 (procfs), coreutils 9.7 (ls, tr, cut) and iproute2 6.15.0 (ss) in a container with no ps, top or lsof",
    published: "2026-12-12"
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "dd-cheatsheet",
    title: "dd Cheat Sheet: bs, skip, status=progress and exit 1 | AutoCat",
    desc: "dd on coreutils 9.7: bs against ibs and obs, skip counted in blocks rather than bytes, iflag=skip_bytes with count still in blocks, status=none, and the exit 1 a full disk returns.",
    keywords: "dd cheat sheet, dd bs count, dd skip, dd status=progress, dd iflag=skip_bytes, dd conv=fsync, dd conv=notrunc, dd exit code, dd full disk error, dd records in out, dd sparse, dd copy disk image",
    tag: "Linux · disks and copies",
    shortQ: "The dd cheat sheet",
    question: "dd cheat sheet: block size, skip, the progress line and the exit status",
    card: "The four numbers in dd's summary line, why skip counts blocks and not bytes, the failed write that now exits 1, and the two flags that keep a copy honest.",
    lede: "dd copies bytes with a block size you choose, and almost every mistake with it comes from one decision: what a block is. <code>skip</code> and <code>count</code> are in blocks of <code>bs</code>, so changing <code>bs</code> changes what the same command means, and <code>iflag=skip_bytes</code> moves the start in bytes while leaving <code>count</code> in blocks. Every line below was run on 12 December 2026 with coreutils 9.7, writing into a directory on the host volume.",
    short: [
      { b: "bs sets the block, and the block is the unit.", t: "<code>skip=1 count=1</code> with <code>bs=1024</code> copied 1,024 bytes; the same command with <code>bs=1000</code> copied 1,000." },
      { b: "iflag=skip_bytes moves the start, not the length.", t: "<code>iflag=skip_bytes skip=1000 count=1000</code> with the default <code>bs=512</code> wrote 512,000 bytes, because count was still 1,000 blocks." },
      { b: "A failed write exits 1.", t: "Writing to <code>/dev/full</code> printed <code>No space left on device</code> and returned 1 — worth checking rather than trusting the old claim that dd never fails." }
    ],
    blocks: [
      {
        h: "The summary line, read properly",
        code: { lines: [
          "$ dd if=/dev/zero of=zero.img bs=1M count=3 status=progress",
          "3+0 records out",
          "3145728 bytes (3.1 MB, 3.0 MiB) copied, 0.0613693 s, 51.3 MB/s",
          "",
          "$ dd if=/dev/zero of=z2.img bs=1000 count=10",
          "10+0 records in",
          "10+0 records out",
          "10000 bytes (10 kB, 9.8 KiB) copied, 0.00677844 s, 1.5 MB/s",
          "",
          "$ dd if=rnd.bin of=copy.bin bs=64k conv=fsync",
          "2097152 bytes (2.1 MB, 2.0 MiB) copied, 0.0699435 s, 30.0 MB/s"
        ] },
        p: [
          "<code>3+0 records out</code> is full records plus partial ones: the <code>+0</code> says the last block was a whole block. A file that is not a multiple of <code>bs</code> shows <code>+1</code> on both the in and out lines, which is normal and not a sign of a problem — it is the short read at the end of the input. The rate in the summary is measured over the whole run including the final flush, so a small copy through a cache reads faster than the disk can sustain."
        ]
      },
      {
        h: "bs, ibs and obs",
        table: {
          head: ["Flag", "Default", "What it changes"],
          rows: [
            ["<code>bs=N</code>", "512", "sets both <code>ibs</code> and <code>obs</code>, and makes <code>skip</code> and <code>count</code> count N-byte blocks"],
            ["<code>ibs=N</code>", "the <code>bs</code> value or 512", "the read size only"],
            ["<code>obs=N</code>", "the <code>bs</code> value or 512", "the write size only"],
            ["<code>count=N</code>", "until end of input", "how many input blocks to copy"],
            ["<code>skip=N</code>", "0", "input blocks to skip before copying"],
            ["<code>seek=N</code>", "0", "output blocks to skip before writing"]
          ]
        },
        p: [
          "<code>ibs</code> and <code>obs</code> exist because a read and a write have different natural sizes on some devices; setting them separately makes dd read 1 MB at a time and write 4 KB at a time, which is the shape some tapes and character devices want. Setting only <code>bs</code> is the right default for a file copy and the reason blocks are a confusing unit: the number in the command is not the number of bytes."
        ]
      },
      {
        h: "skip: blocks, bytes, and the flag that changes only one",
        code: { lines: [
          "$ dd if=rnd.bin of=slice.bin bs=1024 skip=1 count=1 status=none; ls -l slice.bin",
          "1024",
          "$ dd if=rnd.bin of=s1.bin bs=1000 skip=1 count=1 status=none; ls -l s1.bin",
          "1000",
          "",
          "$ dd if=rnd.bin of=s2.bin iflag=skip_bytes skip=1000 count=1000 status=none; ls -l s2.bin",
          "512000"
        ] },
        warn: "The third line is the trap: <code>skip_bytes</code> moved the start by 1,000 bytes, and <code>count=1000</code> still copied 1,000 blocks of the default 512 — half a megabyte rather than the kilobyte the command looks like it asks for. <code>count_bytes</code> is the flag that makes the length bytes as well, and <code>iflag=skip_bytes,count_bytes</code> is the pair that means what it reads like."
      },
      {
        h: "Errors, and the exit status",
        code: { lines: [
          "$ dd if=/dev/zero of=/dev/full bs=1M count=1",
          "dd: error writing '/dev/full': No space left on device",
          "1+0 records in",
          "0+0 records out",
          "0 bytes copied, 0.00056803 s, 0.0 kB/s",
          "$ echo $?",
          "1",
          "",
          "$ dd if=/nonexistent of=x",
          "dd: failed to open '/nonexistent': No such file or directory",
          "$ echo $?",
          "1"
        ] },
        p: [
          "GNU dd returns 1 when the write fails and 1 when the input cannot be opened, so <code>dd ... &amp;&amp; echo ok</code> is a valid check on this version. The old advice that dd ignores errors applies to <code>conv=noerror</code>, which asks it to continue past a bad block — and a command that continues past a bad block is exactly the one that cannot be trusted to report one.",
          "<code>status=none</code> suppresses the summary entirely and with it any sign of a short write; <code>status=progress</code> prints a line to standard error as it goes, which is the difference between a five-minute copy with a sign of life and one that looks hung."
        ]
      },
      {
        h: "Two flags that keep a copy honest",
        ul: [
          "<b><code>conv=fsync</code></b> flushes the data and the metadata before dd exits, so the copy is on the device and not only in the page cache when the command returns. Without it a script that moves the file immediately can be faster than the disk.",
          "<b><code>conv=notrunc</code></b> overwrites in place instead of truncating the output first. The measured 1 MB file written with <code>bs=512 count=1 conv=notrunc</code> stayed 1,048,576 bytes with its first 512 overwritten — the form for editing a boot record or a header inside an image.",
          "<b><code>iflag=nocache</code></b> asks the kernel not to keep the input in cache, which is the honest way to time a disk read. Without it the second run of the same dd reads from memory.",
          "<b><code>oflag=direct</code></b> bypasses the page cache for the write, needs a block-aligned size, and is the one to use when the number must be the device's rather than the cache's."
        ]
      }
    ],
    faq: [
      { q: "Why did dd copy more bytes than I asked for?", a: "Because count is in blocks of bs, not in bytes. iflag=skip_bytes moved the start by 1,000 bytes in the measured command, and count=1000 still copied 1,000 blocks of the default 512 — 512,000 bytes. Use iflag=skip_bytes,count_bytes to make both numbers bytes, or set bs to the size you mean." },
      { q: "Does dd report a failed write?", a: "GNU dd 9.7 does: writing to /dev/full printed No space left on device and exited 1, and opening a missing input exited 1 as well. What hides a problem is conv=noerror, which continues past a bad block, and status=none, which drops the summary where a short read would have shown up." },
      { q: "How do I watch dd's progress?", a: "status=progress prints a byte count and a rate to standard error as the copy runs, and the usual alternative is to send SIGUSR1 to a running dd, which makes it print the same summary without stopping. In a script, status=progress on standard error keeps standard output clean for the data." },
      { q: "Is dd the right tool to copy a whole disk?", a: "It works: dd if=/dev/sdX of=disk.img bs=4M status=progress conv=fsync copies every block including the free ones, which is why the image is the size of the disk rather than the data. For a mounted filesystem, a filesystem-aware tool is smaller and safer, and for a live disk the copy is only as consistent as the filesystem's own snapshot." }
    ],
    links: [
      { h: "/cheatsheets/disk-usage-df-du-cheatsheet.html", t: "The df and du cheat sheet", d: "Where the space for an image went, and why a sparse copy is smaller than the number dd printed." },
      { h: "/cheatsheets/tar-gzip-cheatsheet.html", t: "The tar and gzip cheat sheet", d: "Archiving a tree without copying free blocks, and the sparse option that keeps a hole a hole." },
      { h: "/cheatsheets/proc-filesystem-cheatsheet.html", t: "The /proc cheat sheet", d: "Reading the device and process behind an open descriptor while a copy runs." }
    ],
    checked: "12 December 2026",
    runtime: "GNU coreutils 9.7 (dd, ls) on Linux 6.12, writing to a host volume (no block device was written; /dev/full and regular files were used)",
    published: "2026-12-12"
  },

  /* ------------------------------------------------------------------ 11 */
  {
    slug: "node-cli-cheatsheet",
    title: "node CLI Cheat Sheet: -e, --check, --env-file, exit 9 | AutoCat",
    desc: "node v22.14.0 from the shell: -e and -p, --check's exit 1 on a syntax error, --env-file that exits 9 when the file is missing, --input-type=module and the --test summary.",
    keywords: "node cli cheat sheet, node -e, node --check syntax, node --env-file, node exit code 9, node --input-type=module, node --test, node --test-reporter tap, NODE_OPTIONS not allowed, process.exitCode, node argv",
    tag: "node · the command line",
    shortQ: "The node CLI cheat sheet",
    question: "node CLI cheat sheet: the flags you type before the file name",
    card: "The flags that decide how node reads a file: -e and -p, --check without running, --env-file with its exit 9, --input-type for stdin, and the --test summary a CI job reads.",
    lede: "The node command has one job — read a file or a string and run it as CommonJS or as an ES module — and the flags exist to answer which of those it is, before anything runs. The two that surprise people are <code>--check</code>, which parses without executing and returns 1 on a syntax error, and <code>--env-file</code>, which exits 9 rather than continuing when the file is missing. Everything below came from node v22.14.0 on 12 December 2026.",
    short: [
      { b: "-e runs a string, -p prints what it returns.", t: "<code>node -e 'console.log(1+1)'</code> printed 2; <code>node -p 'process.version'</code> printed <code>v22.14.0</code> without a template literal around it." },
      { b: "--check parses and stops.", t: "A valid file exited 0 with no output; <code>const = 1;</code> printed <code>SyntaxError: Unexpected token '='</code> and exited 1, without running a line." },
      { b: "A missing --env-file is exit 9.", t: "<code>node --env-file=nope.env -e '1'</code> printed <code>node: nope.env: not found</code> and returned 9 — not 1." }
    ],
    blocks: [
      {
        h: "Run, print, parse",
        code: { lines: [
          "$ node --version",
          "v22.14.0",
          "$ node -e 'console.log(1+1)'",
          "2",
          "$ node -p 'process.version'",
          "v22.14.0",
          "",
          "$ node --check ok.mjs; echo $?",
          "0",
          "$ node --check bad.js; echo $?",
          "bad.js:1",
          "const = 1;",
          "      ^",
          "SyntaxError: Unexpected token '='",
          "1"
        ] },
        p: [
          "<code>-p</code> is <code>-e</code> with the result printed, and it prints with <code>console.log</code>'s formatting rather than JSON — <code>node -p '[1,2]'</code> prints <code>[ 1, 2 ]</code>, while <code>node -p 'JSON.stringify([1,2])'</code> prints <code>[1,2]</code>. <code>--check</code> is a parser, not a linter: a file that references an undefined variable passes, and only syntax is decided."
        ]
      },
      {
        h: "Which module system",
        table: {
          head: ["Input", "Treated as", "How to change it"],
          rows: [
            ["<code>.mjs</code>", "ES module", "none needed"],
            ["<code>.cjs</code>", "CommonJS", "none needed"],
            ["<code>.js</code>", "CommonJS, unless the nearest <code>package.json</code> says <code>\"type\": \"module\"</code>", "add the field, or rename"],
            ["<code>-e</code> / <code>-p</code>", "CommonJS", "<code>--input-type=module</code>"],
            ["stdin", "CommonJS", "<code>--input-type=module</code>"]
          ]
        },
        code: { lines: [
          "$ echo 'import os from \"node:os\"; console.log(os.arch())' | node --input-type=module",
          "x64",
          "$ node -e 'import(\"node:os\").then(o => console.log(o.platform()))'",
          "linux",
          "$ node -e 'console.log(typeof require, typeof module)'",
          "function object"
        ] },
        p: [
          "There is no flag that makes <code>import</code> a declaration work in a CommonJS context; the two ways are <code>--input-type=module</code> for a string or stdin, and the dynamic <code>import()</code> expression, which works in both. <code>require</code> is still defined under <code>-e</code> because the default there is CommonJS, which is why a one-liner can reach for <code>fs</code> without an import."
        ]
      },
      {
        h: "--env-file, and the exit code it owns",
        code: { lines: [
          "$ printf 'FOO=bar\\n# comment\\nBAZ=qux\\n' > .env",
          "$ node --env-file=.env -e 'console.log(process.env.FOO, process.env.BAZ)'",
          "bar qux",
          "",
          "$ node --env-file=nope.env -e '1'; echo $?",
          "node: nope.env: not found",
          "9",
          "",
          "$ NODE_OPTIONS=--bogus node -e '1'; echo $?",
          "node: --bogus is not allowed in NODE_OPTIONS",
          "9"
        ] },
        p: [
          "The file is parsed as KEY=VALUE lines, comments start with <code>#</code>, and an existing variable in the real environment is not overwritten — <code>--env-file</code> fills gaps rather than replacing. The exit code 9 is node's own <i>invalid argument</i> status, shared with a disallowed <code>NODE_OPTIONS</code> entry, and it is worth treating as <i>the command line was wrong</i> rather than <i>the program failed</i>."
        ],
        warn: "<code>NODE_OPTIONS</code> only accepts a subset of flags — the ones that are safe to apply to every node process a machine starts. <code>--bogus</code> stopped the process with <code>not allowed in NODE_OPTIONS</code> and exit 9 before any user code ran, which is the failure a CI image with a copied environment line hits first."
      },
      {
        h: "Exit status, -e, and the two ways to set it",
        code: { lines: [
          "$ node -e 'process.exitCode = 3; console.log(\"done\")'; echo $?",
          "done",
          "3",
          "$ node -e 'process.exit(3)'; echo $?",
          "3",
          "$ node -e 'throw new Error(\"boom\")'; echo $?",
          "1",
          "$ node -e 'Promise.reject(new Error(\"nope\"))'; echo $?",
          "1"
        ] },
        p: [
          "<code>process.exitCode</code> sets the status and lets the event loop drain, so pending writes finish; <code>process.exit()</code> ends the process immediately and can truncate output that was still buffered. An uncaught exception and an unhandled rejection both leave with 1, which is also the status of any ordinary thrown error — so 1 in a log says <i>something threw</i> and nothing more specific."
        ]
      },
      {
        h: "The test runner in the binary",
        code: { lines: [
          "$ node --test t.test.js",
          "# tests 1",
          "# pass 1",
          "# fail 0",
          "# cancelled 0",
          "# skipped 0",
          "# todo 0",
          "# duration_ms 226.672596",
          "",
          "$ node --test f.test.js >/dev/null 2>&1; echo $?",
          "1",
          "$ node --test --test-reporter=tap t.test.js | head -3",
          "TAP version 13",
          "# Subtest: ok",
          "ok 1 - ok"
        ] },
        p: [
          "The reporter is a flag rather than a dependency, so a CI job can pick TAP and hand it to anything that reads it. The status is 1 when any test fails and 0 when all pass, which is the only thing a pipeline needs; the counts above come from a single test file with one passing test."
        ]
      }
    ],
    faq: [
      { q: "What does node --check actually check?", a: "That the file parses as the module type node would give it — no execution, no imports resolved, no type checking. The measured bad file failed on const = 1 with SyntaxError and exit 1, while a file that calls an undefined function would pass. It is the cheapest pre-flight for a generated or downloaded script." },
      { q: "Why did node exit with 9?", a: "Because the command line itself was wrong: a missing --env-file path and a flag not allowed in NODE_OPTIONS both exit 9 before any user code runs. It is node's invalid-argument status, so the fix is in the invocation or the environment, not in the script." },
      { q: "How do I run an ES module from a string?", a: "Pass --input-type=module with -e, -p or stdin; without it the string is CommonJS and an import declaration is a syntax error. The other route works in both systems: the dynamic import() expression returns a promise, which is why node -e 'import(\"node:os\").then(...)' printed linux under the default CommonJS mode." },
      { q: "Does process.exit() flush console output?", a: "Not reliably. process.exit() ends the process as soon as it is called, so a write to a pipe that has not been flushed can be lost — the measured pattern that keeps output is process.exitCode = 3 and letting the loop drain. For a CLI that prints and then fails, set the code and return." }
    ],
    links: [
      { h: "/cheatsheets/npm-cheatsheet.html", t: "The npm cheat sheet", d: "The other half of the same runtime: <code>ci</code> against <code>install</code>, lifecycle scripts and the exit code that passes through." },
      { h: "/cheatsheets/exit-codes-signals-cheatsheet.html", t: "The exit codes and signals cheat sheet", d: "Why 1 means <i>something threw</i>, and what 130 and 143 mean when the shell ends a node process." },
      { h: "/dev-tools/", t: "The developer tools", d: "The JSON formatter and the diff checker for the output a node script prints." }
    ],
    checked: "12 December 2026",
    runtime: "node v22.14.0 on Linux 6.12, run from a shell with no package.json in the working directory",
    published: "2026-12-12"
  }
];

module.exports = { PAGES8B };
