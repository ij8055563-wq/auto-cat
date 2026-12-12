/* =====================================================================
   Batch 12 of the /errors/ cluster: errors 101-110, the ten that take the
   cluster from one hundred to one hundred and ten. None of them shares a
   slug, a code label or a title with the hundred before it, and each one
   leaves Solana for the layer underneath it: the kernel's errno table, the
   mount table, the path walk, the socket table and SQLite's lock manager.

     Process execution:  enoexec-exec-format-error (ENOEXEC, errno 8)
     Path resolution:    enotdir-not-a-directory (ENOTDIR, errno 20)
     Mounts:             erofs-read-only-file-system (EROFS, errno 30)
     Devices:            exdev-cross-device-link (EXDEV, errno 18)
     Sockets:            eaddrnotavail-cannot-assign-requested-address (99)
                         enetunreach-network-is-unreachable (ENETUNREACH, 101)
     SQLite:             sqlite-busy-database-is-locked (SQLITE_BUSY, 5)
     Disk:               enospc-no-space-left-on-device (ENOSPC, errno 28)
     Pipes:              epipe-broken-pipe (EPIPE, errno 32)
     Descriptors:        emfile-too-many-open-files (EMFILE, errno 24)

   Everything below was run or read on 12 December 2026 in the container
   that also builds this site, rather than remembered. The measurement is
   named on each page; this is the index of what produced it.

     ENOEXEC      Python 3.12.16 os.execv on four 0755 files: plain text
                  without a shebang -> errno 8; a shebang naming
                  /definitely/not/here -> errno 2; the bytes 7F 45 4C 46
                  followed by garbage -> errno 8; an empty file -> errno 8.
                  bash 5.2 on the same four: exit 127, 127, 126, 0.
                  Node 22.14.0 execFile and spawnSync on the plain file
                  returned status 127 with 'plain: command not found',
                  because execvp falls back to /bin/sh. os.constants.errno
                  gives ENOEXEC 8.
     ENOTDIR      Node 22.14.0: readFileSync('/workspace/autocat-gh/
                  package.json/x') and mkdirSync('.../package.json/dir')
                  and readFileSync('.../package.json/') all returned code
                  ENOTDIR, errno -20, with syscall open, mkdir, open; the
                  same shape with a missing component ('/workspace/nope/x')
                  returned ENOENT -2. Python 3.12.16 on /proc/self/cmdline/x
                  raised NotADirectoryError errno 20. A directory read gave
                  EISDIR -21 with syscall read.
     EROFS        Node 22.14.0 writeFileSync('/lib/zz_probe') returned
                  code EROFS, errno -30, syscall open; open('/usr/lib/zz')
                  the same; bash touch printed 'Read-only file system';
                  /proc/mounts shows /usr /bin /lib /lib64 /etc/ssl as ro
                  overlay mounts while /workspace (virtiofs) and /tmp
                  (tmpfs) are rw. An EACCES measurement on a 0444 file in
                  /tmp gave errno -13 with syscall open.
     EXDEV        Node 22.14.0 linkSync('/tmp/exdev_a',
                  '/workspace/.../exdev_b') returned code EXDEV, errno -18,
                  syscall link; renameSync across the same pair the same
                  code with syscall rename; ln printed 'Invalid cross-device
                  link'. stat -c %d gave device 59 for /tmp, 57 for /dev/shm
                  and 35 for /workspace; stat -f reports tmpfs with 4096-byte
                  blocks against fuse with 1048576. `mv` across the pair
                  copied the file and removed the source.
     EADDRNOTAVAIL net.createServer().listen(0,'10.255.255.1') returned
                  code EADDRNOTAVAIL, errno -99, syscall listen, message
                  'listen EADDRNOTAVAIL: address not available
                  10.255.255.1'; net.connect with localAddress
                  10.255.255.1 returned the same code with syscall bind;
                  Python bind gave errno 99 'Cannot assign requested
                  address'. /proc/net/fib_trie lists 127.0.0.1 and
                  10.100.0.2/30 on this host, gateway 10.100.0.1 in
                  /proc/net/route; listening on no address printed
                  0.0.0.0:43941.
     ENETUNREACH  net.connect({host:'10.100.0.3',port:80}) returned code
                  ENETUNREACH, errno -101, syscall connect, message
                  'connect ENETUNREACH 10.100.0.3:80 - Local (0.0.0.0:0)'.
                  The /30 leaves only .1 and .2 usable, so .3 is the
                  broadcast address. An IPv6 bind on this host returned
                  EAFNOSUPPORT -97 (bind EAFNOSUPPORT ::), because no
                  interface here carries an IPv6 address.
     SQLITE_BUSY  SQLite 3.46.1 through Python 3.12.16. Rollback journal:
                  a second connection's insert waited the full busy timeout
                  (2.01 s with timeout=2.0) and then raised
                  OperationalError('database is locked') with
                  sqlite_errorcode 5 and sqlite_errorname SQLITE_BUSY, while
                  a read on the same connection succeeded at 0.00 s. WAL:
                  PRAGMA busy_timeout read 1000 on a timeout=1.0 connection,
                  the second writer failed at 1.0 s, at 0.0 s once
                  busy_timeout was 0, and BEGIN IMMEDIATE failed at the BEGIN
                  after 0.5 s on a timeout=0.5 connection.
     ENOSPC       Node 22.14.0 writeFileSync('/dev/full','x') returned code
                  ENOSPC, errno -28, syscall write, message 'ENOSPC: no space
                  left on device, write'; bash echoed 'I/O error'. df in the
                  same container: /tmp 128M tmpfs, /dev/shm 64M tmpfs,
                  /workspace 8.0E virtiofs.
     EPIPE        Python os.write to a pipe whose read end was closed raised
                  BrokenPipeError errno 32 'Broken pipe'; Node 22.14.0
                  writing into a spawned `head -c 1` emitted
                  {code:'EPIPE', errno:-32, syscall:'write'} with message
                  'write EPIPE'. Both runtimes start with SIGPIPE ignored:
                  /proc/self/status SigIgn is 0000000001001000 (bit 13) for
                  each, and Python's signal.getsignal(SIGPIPE) is SIG_IGN.
                  Pipe capacity read back as 65536 bytes, pipe-max-size
                  1048576.
     EMFILE       Node 22.14.0 opened 4078 descriptors at its 4096 limit and
                  then returned code EMFILE, errno -24, syscall open,
                  message 'EMFILE: too many open files, open ...'; Python
                  with RLIMIT_NOFILE lowered to 64 opened 61 and raised
                  OSError errno 24 'Too many open files'. The shell's limits
                  read 1024 soft and 4096 hard, /proc/sys/fs/file-max reads
                  401572 and file-nr '96 0 401572', and `ls /proc/self/fd`
                  held 4 entries.

   Same shape as the hundred (see tools/errors-pages.data.js for the field
   list) and the same rules: free public data only, no wallet, no promise
   of profit, no holder count, and every page ends with what its
   explanation cannot prove. These pages do not ask anyone to connect a
   wallet; the tool cards point at the free /dev/ tools that read the same
   numbers a log does.
   ===================================================================== */
"use strict";

const ERRORS12 = [
  /* ======================= 101 · ENOEXEC ======================= */
  {
    slug: "enoexec-exec-format-error",
    code: "ENOEXEC",
    short: "Exec format error",
    eyebrow: "Error 101 · Process execution",
    title: "ENOEXEC: Exec Format Error — When a File Is Not a Program",
    desc: "ENOEXEC is errno 8: the kernel read the file, found no shebang and no usable program header, and refused to start it. The four shapes, measured.",
    keywords: "enoexec, exec format error, exec format error docker, exec: exec format error, node enoexec, execve exec format error, chmod +x still not running",
    h1: "ENOEXEC — the kernel read the file and found nothing it could start",
    lede: "The line is OSError: [Errno 8] Exec format error, or in a container standard_init_linux.go: exec user process caused: exec format error. The file exists, it is executable, and the kernel still refused to run it — because the format check, which happens after the permission check, found neither a shebang interpreter line nor a program header this machine can use. Four files were started one at a time in this container to show exactly which file gives which answer.",
    definition: "ENOEXEC is errno 8, Exec format error: execve opened the file, found neither a #! interpreter line nor a program header for this machine, and returned an error before a single instruction of the file ran. The execute permission bit plays no part in that decision.",
    quick: {
      head: "Executable permission is not a format",
      lines: [
        "<b>What you see:</b> <code>OSError: [Errno 8] Exec format error</code> from Python, <code>Error: spawn /app/run ENOEXEC</code> from Node, <code>exec user process caused: exec format error</code> from Docker, and exit status 126 or 127 from a shell.",
        "<b>What it means:</b> the first bytes of the file are neither a <code>#!</code> line nor a header the kernel understands — or the header is for another CPU architecture.",
        "<b>Why a shell sometimes hides it:</b> <code>execvp</code> re-runs the file through <code>/bin/sh</code> on ENOEXEC, so a shebang-less script appears to work when you type its name; <code>execve</code> has no such fallback.",
        "<b>The fix:</b> give the file a shebang whose interpreter exists in the image, keep the file's newlines Unix-style, and match the image's architecture to the host that runs it.",
      ],
    },
    sections: [
      {
        h2: "What the kernel reads before it runs a byte of your code",
        blocks: [
          { p: "execve does not trust the extension, the directory listing or the fact that the file is executable. It opens the file and reads the first two bytes. If they are <code>#!</code> the rest of that line names an interpreter, and the kernel starts the interpreter with your file as its argument. If they are not, the kernel tries the binary formats it knows — on this machine ELF, whose files begin with the four bytes <code>7F 45 4C 46</code> — and checks the header's machine field against the hardware. When neither path answers, the call returns ENOEXEC and the file is never read further." },
          { p: "That is why the error looks like a contradiction to anyone who just ran <code>chmod +x</code>. The mode bits decide whether the kernel may make the attempt; the format decides whether the attempt can succeed. They are two checks, in that order, and this error is the second one." },
          { table: {
            head: ["The file, 0755", "What the kernel found", "execve returned", "bash reported"],
            rows: [
              ["plain text, no shebang", "no interpreter line, no program header", "<code>ENOEXEC</code>, errno 8", "exit 127 — it ran the text as a shell script"],
              ["<code>#!/definitely/not/here</code>", "an interpreter that does not exist", "<code>ENOENT</code>, errno 2", "exit 127"],
              ["<code>7F 45 4C 46</code> then garbage", "ELF magic with an unusable header", "<code>ENOEXEC</code>, errno 8", "exit 126, cannot execute binary file"],
              ["empty file", "nothing at all", "<code>ENOEXEC</code>, errno 8", "exit 0 — an empty script that succeeds"]
            ]
          } },
          { p: "The four rows were produced with <code>os.execv</code> on one 0755 file each, in this container, on 12 December 2026. Every errno was read from the exception itself, and every bash exit status from a separate run of the same file." }
        ]
      },
      {
        h2: "Why a shell runs the file that Docker refuses",
        blocks: [
          { p: "A shell does not call execve directly; it calls execvp, and execvp has one extra behaviour: when execve returns ENOEXEC it re-executes the file through <code>/bin/sh</code>. That fallback, not the file, is why a shebang-less text file appears to work when you type its name. It is not running as itself — a second process is interpreting it as a shell script." },
          { p: "Measured here: <code>chmod 755 /tmp/t_plain</code> followed by <code>/tmp/t_plain</code> in bash exited 127 with <code>plain: command not found</code>, and Node 22.14.0's <code>execFile</code> returned the same 127 with the same message, because Node's spawn goes through execvp too. A direct <code>os.execv('/tmp/t_plain', ['/tmp/t_plain'])</code> raised <code>OSError: [Errno 8] Exec format error</code> instead. That third call is the shape production uses: a container entrypoint, a systemd ExecStart, a Kubernetes exec probe and every supervisor that does not insert a shell." },
          { warn: "If an entrypoint runs on your laptop and fails in the image, the shell fallback is the first thing to suspect — the file is identical, the way it is started is not." }
        ]
      },
      {
        h2: "The five shapes this error actually takes",
        blocks: [
          { ul: [
            "<b>A script with no shebang.</b> The file starts with <code>python app.py</code> or a bare shell command instead of <code>#!/usr/bin/env python3</code>. Under a shell it may work; under execve it never starts.",
            "<b>A shebang pointing at an interpreter that is not there.</b> Measured, that is ENOENT (errno 2), not this code: the file was fine and the interpreter was missing. The distinction decides whether you edit the script or install a package.",
            "<b>A binary for another architecture.</b> An amd64 image on an arm64 host, or a musl-linked binary on a glibc-only system, fails the same header check before any of the program's own code runs.",
            "<b>A file that never had a format.</b> An empty file, a truncated download, or a placeholder written by an earlier build step — measured, an empty 0755 file returns ENOEXEC.",
            "<b>A shebang with a Windows line ending.</b> A first line that ends in <code>\\r\\n</code> asks the kernel for an interpreter whose name ends in a carriage return, which is the same practical failure as naming the wrong path."
          ] },
          { p: "Four of those five are decided by the same two bytes. That is why the cheapest diagnostic is also the first one: read the first line, then read the first four bytes as hex. <code>#!</code> sends you to the interpreter; <code>7F 45 4C 46</code> sends you to the architecture; anything else means the file was never a program." }
        ]
      },
      {
        h2: "Reading the error in the tool that printed it",
        blocks: [
          { p: "The same errno arrives in different clothes, and the clothes tell you who called execve." },
          { table: {
            head: ["Where it appeared", "What it looked like", "What to read first"],
            rows: [
              ["Python", "<code>OSError: [Errno 8] Exec format error</code> from <code>os.execv</code> or <code>subprocess.run([...], check=True)</code>", "the path argument — this is a direct exec, so nothing masked the code"],
              ["Node", "<code>Error: spawn /app/run ENOEXEC</code> with <code>errno: -8</code>", "the spawn options: an added shell turns this into exit 127 instead"],
              ["bash", "exit 126 for a binary it cannot run, 127 for a script whose first command is missing", "both are the shell's own numbers; the errno is not shown"],
              ["Docker", "<code>exec user process caused: exec format error</code>", "the image platform against the host"],
              ["systemd", "<code>status=203/EXEC</code>", "the ExecStart path and its first bytes"]
            ]
          } },
          { p: "Node's <code>os.constants.errno.ENOEXEC</code> reads 8, the same number as the C header on this machine. When a library prints only <code>ENOEXEC</code> and no errno, that is the number it means." }
        ]
      },
      {
        h2: "What ENOEXEC cannot tell you",
        blocks: [
          { p: "It cannot say which of the two checks failed. No interpreter line and a foreign machine field produce one code, and they are fixed in completely different places. It cannot say whether the interpreter a shebang names exists, because that case is ENOENT before the interpreter is ever started." },
          { p: "It says nothing about permission either: a file without the execute bit returns EACCES (errno 13) and the format is never read. And it says nothing about the program: the kernel stops before the first instruction, so a one-character typo in a shebang and a binary built for the wrong CPU look the same from the outside." },
          { fine: "Measured on 12 December 2026 in this container — Node 22.14.0, Python 3.12.16, bash 5.2 — one 0755 file per row and one start per file. A different machine will print the same errnos and different paths." }
        ]
      }
    ],
    fix: {
      name: "Make the file say what it is, in five steps",
      intro: "Read the first bytes before touching the permission bits: this error is about the format, not the mode.",
      steps: [
        ["Read the first two bytes", "Run <code>head -c 2 file</code> or <code>od -c file | head -1</code>. A <code>#!</code> pair is an interpreter line; <code>7F 45 4C 46</code> is an ELF binary; anything else is a file that was never a program."],
        ["Add the shebang with an absolute path", "Put <code>#!/usr/bin/env node</code>, <code>#!/bin/sh</code> or <code>#!/usr/bin/env python3</code> on the first line, with no BOM and a Unix newline, and make sure nothing precedes it."],
        ["Check the interpreter exists inside the image", "Run the path the shebang names in the container, not on your laptop. A missing interpreter returns ENOENT (errno 2), which is a different fix."],
        ["Match the architecture", "Compare <code>uname -m</code> on the host with the platform the image was built for, and build or run it with the matching <code>--platform</code> value."],
        ["Start it the way production does", "Run <code>docker run</code> the image, or call it from a two-line exec script, instead of typing the file name in a shell where execvp will quietly fall back to /bin/sh."]
      ]
    },
    tools: [
      ["Hash &amp; checksum", "sha256 of the file you shipped against the one inside the image, so 'the same script' is a fact rather than an assumption.", "/dev/uuid-hash.html"],
      ["Diff checker", "Compare the image's ENTRYPOINT with the command you ran locally, line by line, before blaming the file.", "/dev/diff-checker.html"],
      ["Regex tester", "Pull the failing path and errno out of a container log where hundreds of lines look alike.", "/dev/regex-tester.html"],
      ["Timestamp converter", "Put the image build time and the first failure on one clock when they come from different hosts.", "/dev/timestamp-converter.html"]
    ],
    faq: [
      ["Why does my script give exec format error when chmod +x succeeded?", "Because execute permission and file format are two separate checks. chmod decides whether the kernel may try; the format check decides whether the try can succeed. Measured in this container: a 0755 text file without a shebang returned ENOEXEC errno 8, and so did an empty 0755 file."],
      ["Why does the same file run in my shell but not in Docker?", "The shell uses execvp, which falls back to /bin/sh when execve returns ENOEXEC; Docker's entrypoint calls execve directly. Measured: bash ran a shebang-less 0755 file and exited 127 with 'plain: command not found', while os.execv on the same file raised [Errno 8] Exec format error."],
      ["Does exec format error always mean the wrong CPU architecture?", "No. It is the same errno for a missing shebang, an unusable ELF header and a foreign machine field. Read the first bytes first: a #! line sends you to the interpreter and its path, no #! sends you to the binary and its platform."],
      ["How do I check which interpreter a container actually has?", "Run the path the shebang names inside the image, for example docker run --rm image /usr/bin/env node --version. If that path is missing the failure is ENOENT errno 2, which looks different from this error and is fixed by installing the interpreter rather than by editing the script."]
    ],
    related: ["enoent-no-such-file-or-directory", "err-module-not-found-esm", "module-not-found-cant-resolve"]
  },

  /* ======================= 102 · ENOTDIR ======================= */
  {
    slug: "enotdir-not-a-directory",
    code: "ENOTDIR",
    short: "Not a directory",
    eyebrow: "Error 102 · Path resolution",
    title: "ENOTDIR: Not a Directory — Which Part of the Path Is a File",
    desc: "ENOTDIR is errno 20: a component that had to be a directory is a regular file. Measured on open, mkdir and a trailing slash, and how it differs from ENOENT.",
    keywords: "enotdir, not a directory errno 20, node enotdir, python notadirectoryerror, enotdir vs enoent, enotdir trailing slash, not a directory error",
    h1: "ENOTDIR — a file is standing where a directory has to be",
    lede: "The line is Error: ENOTDIR: not a directory, open '/workspace/autocat-gh/package.json/x', and the path is the whole diagnosis: somewhere before the final name, a component that had to be a directory is a regular file. The kernel walks a path one component at a time and stops at the first one it cannot enter, so the name you asked for was never looked at. Three shapes were measured in this container — a read, a mkdir, and a trailing slash on a file — plus the case that looks identical and is a different error.",
    definition: "ENOTDIR is errno 20, Not a directory: during path resolution a component that the kernel had to enter as a directory is a regular file or a symlink to one, so the lookup stops there and the last name in the path is never examined.",
    quick: {
      head: "An earlier part of the path is a file, not a directory",
      lines: [
        "<b>What you see:</b> <code>ENOTDIR: not a directory, open '/app/package.json/x'</code> with <code>errno: -20</code>, or Python's <code>NotADirectoryError: [Errno 20] Not a directory</code>.",
        "<b>What it means:</b> the kernel resolved the path left to right and found a regular file where the next step needed a directory — the last name was never reached.",
        "<b>The operation changes, the errno does not:</b> measured with <code>open</code>, with <code>mkdir</code> and with a trailing slash, all errno 20.",
        "<b>The fix:</b> find the first component that is not a directory, then either move that file or stop building paths on top of it — creating the directory will not work.",
      ],
    },
    sections: [
      {
        h2: "The path was walked one component at a time",
        blocks: [
          { p: "<code>open('/workspace/autocat-gh/package.json/x')</code> asks the kernel for a file named x inside a directory named package.json. package.json exists and is a 1.2 KB regular file, so the walk cannot continue and the error comes back with the whole path the caller typed. The component in the way is always the one just before the last slash — not the name at the end, which was never reached." },
          { table: {
            head: ["The call", "Measured result", "Where the walk stopped"],
            rows: [
              ["<code>readFileSync('/workspace/autocat-gh/package.json/x')</code>", "<code>ENOTDIR</code>, errno -20, syscall open", "at <code>package.json</code>, a regular file"],
              ["<code>mkdirSync('/workspace/autocat-gh/package.json/dir')</code>", "<code>ENOTDIR</code>, errno -20, syscall mkdir", "the same component; the syscall name changed, the errno did not"],
              ["<code>readFileSync('/workspace/autocat-gh/package.json/')</code>", "<code>ENOTDIR</code>, errno -20, syscall open", "a trailing slash asserts 'directory' on a file"],
              ["<code>readFileSync('/workspace/nope/x')</code>", "<code>ENOENT</code>, errno -2, syscall open", "at <code>nope</code>, which is absent rather than wrong"]
            ]
          } },
          { p: "The fourth row is the one that matters for diagnosis. Same shape of path, same kind of mistake, different errno — and the two are fixed in opposite directions, which is why a script that treats them as one case will keep failing." }
        ]
      },
      {
        h2: "ENOTDIR and ENOENT are not the same bug",
        blocks: [
          { p: "ENOENT says a component does not exist. ENOTDIR says it exists and cannot be entered. A helper that creates an output directory by retrying mkdir while the error is either code will manufacture nothing, sleep, and retry forever — or, worse, fall through and write into a path that is still wrong." },
          { ul: [
            "<b>ENOENT (errno 2)</b> — nothing at that name yet. Creating the parent is the right answer.",
            "<b>ENOTDIR (errno 20)</b> — the name exists as a file or a device. Creating it fails; the file has to move, be renamed, or the path has to change.",
            "<b>EISDIR (errno 21)</b> — measured separately: reading a directory returned <code>EISDIR: illegal operation on a directory, read</code>. A directory where a file was expected, the mirror image of this error.",
            "<b>EACCES (errno 13)</b> — the component is a directory but the mode forbids entering it. Measured on a 0444 file in /tmp: <code>EACCES: permission denied, open</code>."
          ] },
          { note: "When code asks 'does this directory exist', check for ENOTDIR as well as ENOENT, and print the path. On a fresh checkout the two answers differ by one stale file, and both look like the same failed mkdir." }
        ]
      },
      {
        h2: "Where it comes from in practice",
        blocks: [
          { ul: [
            "<b>An output directory whose name collides with a file.</b> A repository that already has a file called <code>dist</code>, or a leftover <code>build</code> from an earlier experiment, breaks a bundler's mkdir at exactly this point.",
            "<b>A single file mounted where a directory was expected.</b> Kubernetes mounts one ConfigMap key as a file at <code>/etc/app/config.yml</code>; code that then creates <code>/etc/app/config.yml/cache</code> gets ENOTDIR — and a write to it would be refused by the mount, not by the file's mode.",
            "<b>A trailing slash on a file path.</b> The slash is a statement that the last component is a directory, and the kernel checks it: measured, errno 20 rather than ENOENT.",
            "<b>A symlink whose target changed type.</b> The link resolved last week because the target was a directory; now it points at a file, and every path built on it fails the same way.",
            "<b>A path assembled by string concatenation.</b> <code>dir + '/' + name</code> where <code>dir</code> already ends in a file name produces an error naming a path you never typed."
          ] },
          { p: "All five share one property: the failing operation is not the operation you were thinking about. You meant to read or create one file; the error is about a name three characters to the left." }
        ]
      },
      {
        h2: "How to find the component that is wrong",
        blocks: [
          { p: "The message names a path, not a component, and the kernel stops at the first bad one — so a path with three problems reports only the earliest. Walk it yourself, prefix by prefix." },
          { ol: [
            "Split the path at each slash and run <code>ls -ld</code> on every prefix. The first line that does not begin with <code>d</code> is the component in the way.",
            "Compare the path in the error with the one in the code. A doubled separator, a stray file name from a previous step, or an environment variable with a trailing file name shows up immediately.",
            "Print the working directory: <code>process.cwd()</code> or <code>os.getcwd()</code>. A relative path that is right in your shell is wrong under the supervisor that starts the process somewhere else.",
            "Decide who is wrong. If a file sits where a directory belongs, move the file; if the path is built wrongly, fix the join so the directory part cannot end in a file name."
          ] },
          { p: "The order matters: moving the file first turns a confusing error into a successful run, while changing the code first hides the collision and leaves the file to break the next caller." }
        ]
      },
      {
        h2: "What ENOTDIR cannot tell you",
        blocks: [
          { p: "It cannot say which component failed, and it cannot say whether you are allowed to enter the ones that are directories — that is checked per component and reports EACCES instead. It cannot say whether the file in the way is a mount, a symlink or a plain file either; the errno is the same for all three." },
          { p: "It also cannot say the rest of the path is correct. The kernel stops at the first component it cannot enter, so everything after it is untested and unknown." },
          { fine: "Measured on 12 December 2026 in this container with Node 22.14.0 on a virtiofs mount and reproduced with Python 3.12.16 on the same paths; the trailing-slash and EISDIR rows come from the same session." }
        ]
      }
    ],
    fix: {
      name: "Walk the path and fix the component, in five steps",
      intro: "The errno tells you the kind of problem and the path tells you where it is. Read both before changing any code.",
      steps: [
        ["Read the path, not the operation", "open, mkdir and scandir all return errno 20. The operation says what you tried; the path says where the walk stopped."],
        ["Test every prefix with ls -ld", "The first prefix that is not a directory is the component in the way, and everything after it is irrelevant until that one changes."],
        ["Decide who is wrong", "If a file sits where a directory belongs, rename or relocate the file; if the path was assembled wrongly, fix the join so its directory part cannot end in a file name."],
        ["Handle the code where directories are created", "Treat ENOTDIR as 'the parent exists and is not a directory' and fail with the path printed, instead of retrying a mkdir that can never succeed."],
        ["Re-run from the working directory production uses", "A relative path resolves differently under a container entrypoint, a cron job or a service manager, and the error lands on a different component."]
      ]
    },
    tools: [
      ["Regex tester", "Pull the failing path out of a stack trace with one pattern instead of reading every line.", "/dev/regex-tester.html"],
      ["Diff checker", "Compare the path two environments pass in — one where the directory exists, one where a file is in its place.", "/dev/diff-checker.html"],
      ["JSON formatter", "Read the config object that built the path, with its keys and their real types, before you guess at a template.", "/dev/json-formatter.html"],
      ["Hash &amp; checksum", "Confirm the file in the way is the file you think it is before renaming or deleting it.", "/dev/uuid-hash.html"]
    ],
    faq: [
      ["What does ENOTDIR mean in Node?", "It is errno 20 and means a path component that had to be a directory is a regular file. Measured here: readFileSync('/workspace/autocat-gh/package.json/x') returned code ENOTDIR, errno -20, syscall open, and mkdir on a path through the same file returned the same errno with syscall mkdir."],
      ["Why is ENOTDIR different from ENOENT?", "ENOENT is errno 2, a component is missing; ENOTDIR is errno 20, a component exists and cannot be entered. The fixes differ: create the missing directory for ENOENT, move or rename the file for ENOTDIR. Measured on paths of the same shape, one with a missing directory and one through a real file."],
      ["Why does a trailing slash cause an error on a file?", "A trailing slash asserts that the last component is a directory, and the kernel enforces that assertion. Measured on Linux: reading '/workspace/autocat-gh/package.json/' returned ENOTDIR errno -20, where the same path without the slash returns the file's contents."],
      ["Can ENOTDIR come from a mounted file?", "Yes. A file bind-mounted into a container, or a ConfigMap key mounted at /etc/app/config.yml, is a regular file, so any path that tries to go through it returns ENOTDIR — and a write through it is refused by the mount with EROFS rather than by the file's mode."]
    ],
    related: ["enoent-no-such-file-or-directory", "enoexec-exec-format-error", "erofs-read-only-file-system"]
  },

  /* ======================= 103 · EROFS ======================= */
  {
    slug: "erofs-read-only-file-system",
    code: "EROFS",
    short: "Read-only file system",
    eyebrow: "Error 103 · Mounts",
    title: "EROFS: Read-Only File System — the Mount Said No",
    desc: "EROFS is errno 30: the mount is read-only, so the write never reached a disk. Measured on a container image layer, with the fix that needs no root.",
    keywords: "erofs, read-only file system, read only file system error, docker read-only file system, erofs errno 30, touch read-only file system, readOnlyRootFilesystem",
    h1: "EROFS — the mount refused the write before permissions mattered",
    lede: "The line is Error: EROFS: read-only file system, open '/lib/zz_probe', or from a shell, touch: cannot touch '/lib/zz_probe': Read-only file system. Nothing is wrong with the file, its owner or its mode: the file system it lives on was mounted read-only, and the kernel refuses every write to it at that level. On a container this is the normal state of the image layers — the writable parts are volumes and tmpfs — and it was measured in this container as one ordinary user against four different mounts.",
    definition: "EROFS is errno 30, Read-only file system: the file system holding the path was mounted read-only, so the kernel rejects an open for writing or a write itself at the mount level, before the file's own owner and mode are considered.",
    quick: {
      head: "The mount is read-only, and that is checked before the mode",
      lines: [
        "<b>What you see:</b> <code>EROFS: read-only file system, open '/lib/zz_probe'</code> with <code>errno: -30</code>, or from a shell <code>touch: cannot touch ... Read-only file system</code>.",
        "<b>What it means:</b> the superblock under that path was mounted <code>ro</code>. Every process is refused, root included, and the file's own permissions are never consulted.",
        "<b>Where it is normal:</b> container image layers — /usr, /bin and /lib read <code>ro</code> in this container's own mount table — plus readOnlyRootFilesystem pods and systemd's ProtectSystem.",
        "<b>The fix:</b> write to a volume or a tmpfs, or bake the file into the image at build time. chmod cannot help, because nothing about the file is wrong.",
      ],
    },
    sections: [
      {
        h2: "Read-only belongs to the mount, not to the file",
        blocks: [
          { p: "A mount is a file system attached at a path, and it carries flags. <code>ro</code> is one of them: the kernel's virtual file system layer checks it when an open asks for write access and again on writes to an already-open descriptor. The check happens above the file's inode, which is why the error is the same for every file under that path, whatever their modes." },
          { table: {
            head: ["Path in this container", "Mount and flags, from /proc/mounts", "Write attempt"],
            rows: [
              ["<code>/lib/zz_probe</code>", "overlay, <code>ro,nosuid,nodev,relatime</code>", "<code>EROFS</code>, errno -30, syscall open"],
              ["<code>/usr/lib/zz_probe</code>", "the same read-only overlay", "<code>EROFS</code>, errno -30, syscall open"],
              ["<code>/lib/zz_probe</code> from bash", "the same mount", "<code>touch: cannot touch ... Read-only file system</code>"],
              ["<code>/tmp/rofile</code>, mode 0444", "tmpfs, <code>rw</code>", "<code>EACCES</code>, errno -13 — a permission, not a mount"],
              ["<code>/workspace/...</code>", "virtiofs, <code>rw</code>", "write succeeds"]
            ]
          } },
          { p: "The fourth row is the useful contrast. A 0444 file on a writable mount returns EACCES, because the refusal comes from the inode's mode. The first three return EROFS, because the refusal comes from the mount. Two codes, two completely different remedies." }
        ]
      },
      {
        h2: "EROFS, EACCES, EPERM and ENOSPC are four different refusals",
        blocks: [
          { p: "Every one of them means 'the write did not happen', and every one of them is fixed somewhere else." },
          { table: {
            head: ["Code", "Number", "Who refused", "The first check that tells them apart"],
            rows: [
              ["<code>EROFS</code>", "30", "the mount, for every writer", "grep the path in /proc/mounts and look for <code>ro</code>"],
              ["<code>EACCES</code>", "13", "the inode's mode or a directory's search bit", "ls -l the file and its parent directories"],
              ["<code>EPERM</code>", "1", "a capability, an immutable flag, or a sysctl", "lsattr for the immutable bit, capsh for the process"],
              ["<code>ENOSPC</code>", "28", "the file system had no room at write time", "df -h and df -i on that mount"]
            ]
          } },
          { p: "On this host the mount check came first: writing to /lib as an ordinary user (uid 1000) returned EROFS, not EACCES, even though /lib is also owned by root. When you see EROFS, stop looking at permissions — they are not what refused you." },
          { note: "The same shape appears in Python as <code>OSError: [Errno 30] Read-only file system</code>, in Go as <code>write /lib/x: read-only file system</code>, and in a shell as the touch message above. The number 30 is constant." }
        ]
      },
      {
        h2: "Where read-only mounts come from",
        blocks: [
          { ul: [
            "<b>Container image layers.</b> A running container mounts its image read-only and adds one writable layer on top; in this container /usr, /bin, /lib, /lib64 and /etc/ssl are all <code>ro</code> overlays.",
            "<b>Kubernetes <code>readOnlyRootFilesystem: true</code>.</b> The whole root becomes read-only and each writable path has to be an explicit emptyDir or volume.",
            "<b>Docker's <code>--read-only</code>.</b> Same idea with <code>--tmpfs /tmp</code> as the usual companion flag.",
            "<b>systemd <code>ProtectSystem=strict</code> and <code>ReadOnlyPaths=</code>.</b> The unit's view of the file system is remounted read-only for exactly the listed paths.",
            "<b>A file system remounted after an I/O error.</b> The kernel flips ext4 to read-only to protect the data, and every write afterwards returns EROFS until someone remounts it.",
            "<b>A squashfs image, a mounted ISO, a snap.</b> Read-only by construction."
          ] },
          { p: "In the first four cases nothing is broken. The application is writing somewhere the deployment decided it must not write, and the error is the deployment working as designed." }
        ]
      },
      {
        h2: "The fix that needs no root",
        blocks: [
          { p: "On a read-only mount, the answer is never <code>chmod</code> and rarely <code>mount -o remount,rw</code> — that needs privileges you may not have and breaks the property the image was built to have. The answer is to write somewhere else." },
          { ol: [
            "Name the file that fails, from the message: /lib/zz_probe here, a cache or lock file in most applications.",
            "Find a writable mount for it: a volume, <code>/tmp</code>, <code>/dev/shm</code>, or the working directory. On this host /tmp is a writable 128 MB tmpfs and /workspace a writable virtiofs mount, while /lib is not writable at all.",
            "Move the decision into configuration: <code>TMPDIR</code>, a data-directory variable or the app's own setting, so the path is not compiled into the image.",
            "If the file must live at that path, create it at build time. A file written during <code>docker build</code> is part of a layer and reads back fine; a process writing at run time needs a volume at that path.",
            "Only after that, if you own the host, consider remounting or rebuilding the image with the right paths — and record why, because the next image will have the same default."
          ] },
          { warn: "Deleting a directory to 'make room' or running the container as root does not fix EROFS: the mount refuses root too. The only writable places are the ones the mount table lists as <code>rw</code>." }
        ]
      },
      {
        h2: "What EROFS cannot tell you",
        blocks: [
          { p: "It cannot tell you the disk is full — a writable mount with no space answers ENOSPC (errno 28), not this. It cannot tell you whether the path would be writable on a writable mount, because the permission check never runs. And it cannot tell you whether writing there was ever a good idea." },
          { p: "Nor does it say which mount point is responsible when several are stacked on one path: an overlay can have a writable upper and a read-only lower, and a file that exists in the lower layer has to be copied up before it can be modified. The error names the path; the mount table names the cause." },
          { fine: "Measured on 12 December 2026 in this container as uid 1000 with Node 22.14.0 and bash 5.2; the mount flags are from /proc/mounts in the same session, and the EACCES row is a 0444 file on the /tmp tmpfs." }
        ]
      }
    ],
    fix: {
      name: "Write somewhere the mount allows, in five steps",
      intro: "Confirm the mount first, then move the write. Permission changes and root privileges do not apply to a read-only superblock.",
      steps: [
        ["Confirm the mount is read-only", "Grep the path in /proc/mounts or run findmnt on it. The <code>ro</code> flag next to the mount point is the whole diagnosis; on this host /usr, /bin and /lib read ro."],
        ["Name the file that fails", "The message carries the path. In an application it is usually a cache, a lock file or a database in the install directory rather than in a data directory."],
        ["Pick a writable location", "A mounted volume, /tmp, /dev/shm, or the working directory — wherever the mount table says rw and the process may write."],
        ["Make the location configurable", "A data directory read from an environment variable keeps the application out of the image layer, so the next base image cannot break it."],
        ["Bake build-time files into the image", "If the file must exist at that path, create it during docker build instead of at run time, and leave run-time writes to volumes."]
      ]
    },
    tools: [
      ["Diff checker", "Compare the config of a host where the write works with the one where the path is read-only.", "/dev/diff-checker.html"],
      ["JSON formatter", "Read the settings file that names the data directory, with the value it really holds.", "/dev/json-formatter.html"],
      ["Hash &amp; checksum", "Prove the file you wrote to a volume is the file the read-only path was supposed to hold.", "/dev/uuid-hash.html"],
      ["Timestamp converter", "Line up the moment the mount changed with the first failure, when the two logs use different clocks.", "/dev/timestamp-converter.html"]
    ],
    faq: [
      ["Why do I get EROFS even as root?", "Because EROFS is not a permission. A file system mounted read-only refuses every writer, and root's ability to bypass mode bits does not apply to the mount flag. Measured here as uid 1000: a write to /lib returned EROFS errno 30, not EACCES, because the mount was checked before the mode."],
      ["Is EROFS the same as the disk being full?", "No. A full disk returns ENOSPC, errno 28, at write time. EROFS, errno 30, means nothing can be written to that mount at all, whatever the free space. Measured here: /dev/full, a device that exists to behave like a full disk, produced ENOSPC -28 on write while /lib produced EROFS -30 on open."],
      ["How do I fix a read-only file system in Docker?", "Write to a volume or a tmpfs instead of the image layer, or create the file during the build. Docker's --read-only flag and a readOnlyRootFilesystem pod are working as designed; the application is writing to a path the deployment made read-only."],
      ["Can I still read files from a read-only mount?", "Yes. Reading is unaffected, which is why the binaries in /usr and /lib run normally from a read-only overlay. Only opens for writing and writes themselves are refused."]
    ],
    related: ["enospc-no-space-left-on-device", "exdev-cross-device-link", "enotdir-not-a-directory"]
  },

  /* ======================= 104 · EXDEV ======================= */
  {
    slug: "exdev-cross-device-link",
    code: "EXDEV",
    short: "Invalid cross-device link",
    eyebrow: "Error 104 · File systems",
    title: "EXDEV: Invalid Cross-Device Link — Hard Links and Renames Across Mounts",
    desc: "EXDEV is errno 18: link or rename asked one file system to point at another. Measured across tmpfs and a virtiofs mount, with the copy-and-delete that works.",
    keywords: "exdev, invalid cross-device link, node exdev, rename exdev, cross-device link not permitted, mv invalid cross-device link, docker rename exdev",
    h1: "EXDEV — link() and rename() cannot cross a mount",
    lede: "The line is Error: EXDEV: cross-device link not permitted, link '/tmp/exdev_a' -> '/workspace/exdev_b', and it names the one rule that produced it: a directory entry can only refer to an inode on the same file system. A hard link and a rename are both directory-entry operations, so both stop at a mount boundary — and a rename that quietly worked on your laptop can fail the moment /tmp is a tmpfs of its own. Both calls were measured in this container, across two mounts with different device numbers.",
    definition: "EXDEV is errno 18, Invalid cross-device link: link() or rename() was asked to make a directory entry on one file system refer to an inode on another, which no Unix file system can express, because inode numbers are only unique within a single file system.",
    quick: {
      head: "The source and the destination are on different file systems",
      lines: [
        "<b>What you see:</b> <code>EXDEV: cross-device link not permitted, link '/tmp/a' -> '/workspace/b'</code> with <code>errno: -18</code>, or from a shell, <code>ln: failed to create hard link ... Invalid cross-device link</code>.",
        "<b>Which calls return it:</b> measured with <code>linkSync</code> (syscall link) and <code>renameSync</code> (syscall rename) across /tmp and /workspace — two mounts with device numbers 59 and 35.",
        "<b>Why it matters for atomic writes:</b> the write-temp-then-rename pattern is atomic only inside one file system; a temp file in /tmp renamed onto a volume is not.",
        "<b>The fix:</b> put the temp file in the destination's own directory, or copy and then delete — <code>mv</code> does exactly that when it meets this error.",
      ],
    },
    sections: [
      {
        h2: "Two syscalls, one rule",
        blocks: [
          { p: "A directory entry is a name attached to an inode number. Inode numbers are unique inside one file system and meaningless outside it, so a name on file system A cannot refer to an inode on file system B. <code>link()</code> creates that reference and <code>rename()</code> moves one, which is why both are refused at a mount boundary and neither has a cross-device mode." },
          { table: {
            head: ["Call", "Measured message", "errno"],
            rows: [
              ["<code>fs.linkSync('/tmp/exdev_a', '/workspace/.../exdev_b')</code>", "<code>EXDEV: cross-device link not permitted, link '/tmp/exdev_a' -> '/workspace/.../exdev_b'</code>, syscall link", "-18"],
              ["<code>fs.renameSync('/tmp/exdev_a', '/workspace/.../exdev_c')</code>", "the same code, the same wording with <code>rename</code>, syscall rename", "-18"],
              ["<code>ln /tmp/exdev_a /workspace/exdev_b</code>", "<code>ln: failed to create hard link '/workspace/exdev_b' => '/tmp/exdev_a': Invalid cross-device link</code>", "exit 1"],
              ["<code>mv /tmp/mv_a /workspace/.../mv_b</code>", "no error — the file was copied and the source removed", "exit 0"]
            ]
          } },
          { p: "The last row is not a contradiction. <code>mv</code> knows about EXDEV: when the rename fails across devices it falls back to copy-then-unlink, which is why moving a file between a tmpfs and a volume works while the rename underneath does not." }
        ]
      },
      {
        h2: "How the kernel decides that two paths are two devices",
        blocks: [
          { p: "The comparison is a number, not a path: every file has a device id, and the kernel compares the device of the source's directory with the device of the destination's directory. Measured with <code>stat -c %d</code> in this container: <code>/tmp</code> is device 59, <code>/dev/shm</code> is 57, and <code>/workspace</code> is 35. Three paths, three file systems, and any link between them fails." },
          { p: "The mount table explains why: <code>/tmp</code> and <code>/dev/shm</code> are tmpfs, while <code>/workspace</code> is a virtiofs mount reported by <code>stat -f</code> with a block size of 1048576 against tmpfs's 4096. That is also the shape of a container: the working directory may be a bind mount of the host, the temp directory a tmpfs, and the output directory a volume." },
          { ul: [
            "<b>tmpfs against anything.</b> /tmp in most containers is its own tmpfs, so a rename from /tmp to an application directory crosses a device.",
            "<b>An overlay's upper layer against a bind mount.</b> Writing into the container's own layer and then renaming onto a mounted volume fails the same way.",
            "<b>A network mount against local disk.</b> NFS, SMB and object-store-backed FUSE mounts are their own devices.",
            "<b>Two different volumes.</b> Two mounts of the same host disk are still two mounts if they are mounted separately, and the device ids differ."
          ] },
          { note: "A bind mount of a directory keeps the same device id as its source, because it is the same file system seen twice. Two paths on one file system can therefore be far apart in the tree and still be linkable." }
        ]
      },
      {
        h2: "Why the atomic rename stops being atomic",
        blocks: [
          { p: "The standard safe-write pattern is: write a temporary file, flush and close it, then rename it over the destination. The rename is atomic, so a reader either sees the old file or the new one and never a half-written one. That guarantee comes from rename being a single directory-entry swap inside one file system — which is exactly what EXDEV refuses." },
          { ol: [
            "A temp file created with <code>os.tmpdir()</code> or <code>/tmp</code> lives on a different device from the destination in most container setups.",
            "The rename then fails with EXDEV, and the pattern either throws or falls back to a copy that is no longer atomic.",
            "Create the temp file in the destination's own directory instead: <code>fs.mkdtemp(path.join(targetDir, '.tmp-'))</code> or <code>tempfile.NamedTemporaryFile(dir=target_dir)</code>.",
            "Write, flush, fsync if the data matters, close, then rename — now the swap is inside one file system and the atomicity is real again."
          ] },
          { p: "The failure is worse than a crash: a program that ignores the EXDEV and copies anyway produces a destination that can be read half-written by whoever opens it during the copy, while the code still claims to use an atomic write." }
        ]
      },
      {
        h2: "The copy that replaces the link",
        blocks: [
          { p: "When the two paths must stay on different devices, the operation is no longer a link. Copy the bytes, then remove the source, and accept the three things that change." },
          { ul: [
            "<b>Two files, two inodes.</b> A copy is independent: a later edit to one does not appear in the other, where a hard link would have shared the content.",
            "<b>Metadata is not automatic.</b> <code>fs.copyFile</code> copies contents and not modes or timestamps; <code>cp -a</code> or <code>rsync -a</code> carry more, and neither carries the link count.",
            "<b>The copy can fail halfway.</b> A full destination answers ENOSPC after part of the data is written, so a copy needs the same temp-and-rename care as any other write."
          ] },
          { p: "Measured: <code>mv</code> across the pair moved the file and removed the source, because coreutils implements exactly this fallback. A program that wants the same behaviour should call a copy function and then unlink, and should do it only after the copy has completed and been checked." }
        ]
      },
      {
        h2: "What EXDEV cannot tell you",
        blocks: [
          { p: "It cannot say whether the copy would fit: a destination without space answers ENOSPC, which arrives after the link has already been refused. It cannot say whether the two paths are on the same disk behind different mounts — the device number, not the hardware, is what it compares. And it says nothing about permissions: a link into a directory you may not write returns EACCES instead." },
          { p: "It also cannot tell you that your program depended on the link. Two files that were one inode may be read by a watcher, a cache or a lock file that assumed a single identity, and nothing in this error mentions that." },
          { fine: "Measured on 12 December 2026 in this container with Node 22.14.0, coreutils ln and mv, and stat; the device numbers, mount types and block sizes are from the same session." }
        ]
      }
    ],
    fix: {
      name: "Keep the operation inside one file system, in five steps",
      intro: "Decide which side of the mount boundary the file belongs on, then either move the temp file to it or replace the link with a copy.",
      steps: [
        ["Read both paths in the message", "The errno is about the pair, not about one file. The mount point each path sits under is the thing to compare, and /proc/mounts names it."],
        ["Compare device ids before running the code", "stat -c %d on the source directory and the destination directory. Equal numbers mean the link is allowed; different numbers mean it never will be."],
        ["Put the temp file where the result goes", "Create it in the destination directory rather than in os.tmpdir(), so the final rename stays inside one file system and keeps its atomicity."],
        ["Copy and unlink when a move is really needed", "Use a copy function, verify the result, then remove the source — the same sequence mv performs when rename returns EXDEV."],
        ["Re-check the behaviour you relied on", "A copy loses inode sharing. If a watcher, a lock or a cache keyed on the old identity, point it at the new path and test that part again."]
      ]
    },
    tools: [
      ["Hash &amp; checksum", "Compare sha256 before and after a copy, so 'the file moved' is verified rather than assumed.", "/dev/uuid-hash.html"],
      ["Diff checker", "Compare the two directory listings after a copy-then-delete, to see exactly what metadata did not come along.", "/dev/diff-checker.html"],
      ["Timestamp converter", "Check that the copied file's times are the ones you expected, in the timezone the log used.", "/dev/timestamp-converter.html"],
      ["JSON formatter", "Read the config that names the temp and output directories, which is usually where the two devices come from.", "/dev/json-formatter.html"]
    ],
    faq: [
      ["What does EXDEV mean in Node?", "It is errno 18, Invalid cross-device link: the source and the destination are on different file systems, so a hard link or a rename between them is impossible. Measured here with linkSync and renameSync across /tmp (device 59) and /workspace (device 35), both returning code EXDEV, errno -18."],
      ["Why does rename work on my laptop and fail in a container?", "Because the container mounts /tmp as its own tmpfs and the working directory as another mount. A rename between them crosses a device boundary. On a laptop both paths are usually one file system, so the same code is silently fine until it is deployed."],
      ["How do I write a file atomically across mounts?", "Do not: write the temp file into the destination's own directory, then rename it there. The rename then stays inside one file system and keeps its atomic guarantee. A copy is the only option across devices, and a copy is not atomic."],
      ["Does mv handle this automatically?", "Yes. Measured here, mv across the two mounts copied the file and removed the source instead of failing, which is coreutils' documented fallback for EXDEV. A program calling rename directly gets no such fallback."]
    ],
    related: ["erofs-read-only-file-system", "enospc-no-space-left-on-device", "enotdir-not-a-directory"]
  },

  /* ======================= 105 · EADDRNOTAVAIL ======================= */
  {
    slug: "eaddrnotavail-cannot-assign-requested-address",
    code: "EADDRNOTAVAIL",
    short: "Cannot assign requested address",
    eyebrow: "Error 105 · Sockets",
    title: "EADDRNOTAVAIL: Cannot Assign Requested Address — Bind and Connect",
    desc: "EADDRNOTAVAIL is errno 99: the local address is not on any interface here. Measured on listen, on a localAddress bind and in Python, with the check that names yours.",
    keywords: "eaddrnotavail, cannot assign requested address, listen eaddrnotavail, bind eaddrnotavail, node eaddrnotavail, errno 99, docker cannot assign requested address",
    h1: "EADDRNOTAVAIL — the address belongs to no interface here",
    lede: "The line is Error: listen EADDRNOTAVAIL: address not available 10.255.255.1, and the address in it is the whole story: no interface on this machine owns that IP, so the kernel refused to bind before a single packet existed. It is not a port conflict and it is not a firewall — the local address table simply has no such entry. Three variants were measured in this container: a listen, a connect that names its own source address, and a bind in Python, on a host whose real addresses are 127.0.0.1 and 10.100.0.2.",
    definition: "EADDRNOTAVAIL is errno 99, Cannot assign requested address: bind() or a connect() that named its local address used an IP address that no interface on this machine holds, so the kernel rejected the call before any packet was sent.",
    quick: {
      head: "The IP is not one of this machine's addresses",
      lines: [
        "<b>What you see:</b> <code>listen EADDRNOTAVAIL: address not available 10.255.255.1</code> with <code>errno: -99</code>, or Python's <code>OSError: [Errno 99] Cannot assign requested address</code>.",
        "<b>What it means:</b> bind checks the machine's own address table. The address in the message is not on it — a container IP from another machine, a laptop's old LAN address, or a <code>localAddress</code> option that names something you do not own.",
        "<b>It is not EADDRINUSE:</b> errno 98 means someone holds the port; errno 99 means the network address itself does not exist here.",
        "<b>The fix:</b> print the interface addresses, then listen on the real one, on 0.0.0.0, or on the hostname that resolves to it — and stop hard-coding an address that moved.",
      ],
    },
    sections: [
      {
        h2: "bind asks a local question first",
        blocks: [
          { p: "Binding is not a network operation. The kernel keeps a table of addresses its interfaces hold, and <code>bind()</code> checks the requested address against it. If the address is not there, the call fails immediately with EADDRNOTAVAIL and nothing is sent, which is why the error appears on a machine with no network at all." },
          { table: {
            head: ["Call", "Measured result", "errno"],
            rows: [
              ["<code>net.createServer().listen(0, '10.255.255.1')</code>", "<code>listen EADDRNOTAVAIL: address not available 10.255.255.1</code>, syscall listen", "-99"],
              ["<code>net.connect({host:'127.0.0.1', port:9, localAddress:'10.255.255.1'})</code>", "<code>bind EADDRNOTAVAIL 10.255.255.1</code>, syscall bind", "-99"],
              ["<code>socket.bind(('10.255.255.1', 8080))</code> in Python", "<code>OSError: [Errno 99] Cannot assign requested address</code>", "99"],
              ["<code>socket.bind(('192.0.2.9', 8080))</code> in Python", "the same code with the other address", "99"]
            ]
          } },
          { p: "The third and fourth rows matter for reading the message: the code is about the address, not about the specific number. Any address that is not on this host produces it, from a private range to a documentation range." }
        ]
      },
      {
        h2: "What this machine's addresses actually are",
        blocks: [
          { p: "The table is readable before you run anything. <code>/proc/net/fib_trie</code> lists interface addresses with their prefixes, and <code>/proc/net/route</code> lists the default gateway. In this container they read: 10.100.0.2/30 on eth0, 127.0.0.1/8 on loopback, and a default route through 10.100.0.1." },
          { p: "A server that listens without naming an address binds 0.0.0.0 and lets the kernel choose: measured, <code>listen(0)</code> reported <code>0.0.0.0:43941</code>. That is the configuration that survives the address changing, because it does not name an address at all." },
          { ul: [
            "<b>0.0.0.0</b> — every IPv4 address this host has, present and future. The default for a server that does not care.",
            "<b>127.0.0.1</b> — loopback only. Reachable inside the machine, invisible to everything else, which is a different bug with a confusing message.",
            "<b>The interface address</b> — 10.100.0.2 here. Correct until the container restarts, the network changes, or the host moves.",
            "<b>A name</b> — resolves at start-up to whatever the resolver says now, which is usually better than a literal, and worse if the resolver is wrong."
          ] },
          { note: "In a container, the address is assigned when the container starts and does not survive a restart. Any address written into a config file, a compose file or a .env is a snapshot of one start." }
        ]
      },
      {
        h2: "It is not EADDRINUSE, and that distinction saves time",
        blocks: [
          { p: "Both errors appear at bind, both say 'cannot use this', and they are fixed in opposite places: one by changing the address, the other by changing the port or the process that holds it." },
          { table: {
            head: ["Code", "Number", "What it says", "First check"],
            rows: [
              ["<code>EADDRINUSE</code>", "98", "the address and port pair is taken by another socket", "ss -ltnp, or lsof -i :PORT"],
              ["<code>EADDRNOTAVAIL</code>", "99", "the address is not on this machine", "ip addr, or /proc/net/fib_trie"],
              ["<code>ENETUNREACH</code>", "101", "the destination network has no route from here", "ip route, /proc/net/route"],
              ["<code>ECONNREFUSED</code>", "111", "the host answered and nothing listened on that port", "is the service running on the far side"],
              ["<code>ETIMEDOUT</code>", "110", "nothing answered at all until the kernel gave up", "a firewall or route dropping packets"]
            ]
          } },
          { p: "A server started on a container IP that has just been reassigned therefore looks, in a log, exactly like a server started on a port that is still in use — until you read the errno. The numbers above are the ones this machine reports, and they are the same numbers in the C headers." }
        ]
      },
      {
        h2: "How a correct address becomes wrong",
        blocks: [
          { ul: [
            "<b>A copied configuration.</b> A compose file, .env or systemd unit brought over from another machine still names that machine's address.",
            "<b>A container that restarted.</b> The engine may hand the new container a different address in the same subnet, and the old one is now unassigned.",
            "<b>A laptop that changed networks.</b> The LAN address from the office does not exist on the café's Wi-Fi, and the app that bound to it fails at start-up.",
            "<b>A VPN that replaced the default route.</b> The interface address the app was configured for may be gone while the tunnel holds a different one.",
            "<b>An IPv6 address on a host with no IPv6.</b> Measured here, an IPv6 bind returned <code>EAFNOSUPPORT</code> (errno 97) instead, because no interface carries an IPv6 address at all."
          ] },
          { p: "The common thread is that the address was a fact about one moment of one machine, and it was written down as if it were a constant." }
        ]
      },
      {
        h2: "What EADDRNOTAVAIL cannot tell you",
        blocks: [
          { p: "It cannot tell you whether a firewall would have allowed the connection, whether the service on the far side is up, or whether the port you chose is free — those are ECONNREFUSED, ETIMEDOUT and EADDRINUSE. It says only that the local kernel has no such address." },
          { p: "It cannot tell you that binding to 0.0.0.0 is safe either: that decision exposes the port on every interface, which is a separate judgement about who should reach it. And it cannot tell you whether the address it refused would have been reachable if it had existed." },
          { fine: "Measured on 12 December 2026 in this container with Node 22.14.0 and Python 3.12.16; the address table and route are from /proc/net/fib_trie and /proc/net/route in the same session, and the ephemeral port range read 32768-60999." }
        ]
      }
    ],
    fix: {
      name: "Listen on an address this machine really has, in five steps",
      intro: "Find the interfaces first, then decide between the real address and 0.0.0.0; the error is never fixed by retrying.",
      steps: [
        ["Read the address in the message", "It is the address you asked for, not necessarily one you typed — a hostname that resolved, an env var, or a default in a config file."],
        ["List the addresses this host holds", "ip addr, hostname -I, or /proc/net/fib_trie. If the address is not in that list, nothing will make bind accept it."],
        ["Choose the address deliberately", "0.0.0.0 to accept on every interface, 127.0.0.1 for loopback only, or the interface address when one specific network must reach the port."],
        ["Remove the hard-coded literal", "Read the bind address from configuration with 0.0.0.0 as the default, so a restart with a new address does not need a code change."],
        ["Confirm the socket is listening where you meant", "server.address() in Node or ss -ltnp on the host: the output shows the address and port that were actually bound, which is the fact the error was about."]
      ]
    },
    tools: [
      ["JSON formatter", "Read the configuration that supplied the address — a compose file's environment block or a nested settings object.", "/dev/json-formatter.html"],
      ["Regex tester", "Pull the address and port out of a start-up log where several services bind in sequence.", "/dev/regex-tester.html"],
      ["Diff checker", "Compare two environments' address settings line by line, to see which one still names a machine that is not this one.", "/dev/diff-checker.html"],
      ["Timestamp converter", "Line up the container restart with the first failed bind, when the two logs use different clocks.", "/dev/timestamp-converter.html"]
    ],
    faq: [
      ["What does EADDRNOTAVAIL mean in Node?", "It is errno 99, Cannot assign requested address: the address you asked to bind is not on any interface of this machine. Measured here: listen(0,'10.255.255.1') returned code EADDRNOTAVAIL, errno -99, syscall listen, and a connect with localAddress 10.255.255.1 returned the same code with syscall bind."],
      ["Why does listen EADDRNOTAVAIL happen in Docker?", "Because the address in the config belongs to a different container, a previous start, or the host rather than the container. Each container gets its own address when it starts, so a literal copied from elsewhere is not on the new interface list."],
      ["Is EADDRNOTAVAIL the same as EADDRINUSE?", "No. EADDRINUSE is errno 98: the address exists and the port is taken. EADDRNOTAVAIL is errno 99: the address does not exist on this machine at all. One is fixed by changing the port or the process, the other by changing the address."],
      ["Can I bind to an address I do not have yet?", "Not by default on Linux: bind checks the interface table and returns EADDRNOTAVAIL. Applications that need an address which appears later usually bind 0.0.0.0 and let the kernel accept on whatever exists when the packet arrives."]
    ],
    related: ["eaddrinuse-address-already-in-use", "enetunreach-network-is-unreachable", "err-connection-refused"]
  },

  /* ======================= 106 · ENETUNREACH ======================= */
  {
    slug: "enetunreach-network-is-unreachable",
    code: "ENETUNREACH",
    short: "Network is unreachable",
    eyebrow: "Error 106 · Routing",
    title: "ENETUNREACH: Network Is Unreachable — No Route From Here",
    desc: "ENETUNREACH is errno 101: the kernel found no route to that network and no packet left. Measured on this container's /30, with the route table that explains it.",
    keywords: "enetunreach, network is unreachable, connect enetunreach, errno 101, node enetunreach, no route to host vs network unreachable, ipv6 network unreachable",
    h1: "ENETUNREACH — no route to that network from this host",
    lede: "The line is Error: connect ENETUNREACH 10.100.0.3:80 - Local (0.0.0.0:0), and the parenthesised part is the most useful half: no local socket ever got an address, because the failure happened at route lookup, before a packet existed. The address in this measurement is the broadcast address of the container's own /30 subnet, which no route can deliver to. This page shows how to read the route table that produced the refusal, which neighbouring errnos mean something else, and what a container loses when its network changes underneath it.",
    definition: "ENETUNREACH is errno 101, Network is unreachable: the routing table has no entry that could carry a packet to the destination network, so connect() and sendto() fail locally, before any packet is transmitted or any remote host is contacted.",
    quick: {
      head: "There is no route to that network — nothing was sent",
      lines: [
        "<b>What you see:</b> <code>connect ENETUNREACH 10.100.0.3:80 - Local (0.0.0.0:0)</code> with <code>errno: -101</code>, or Python's <code>OSError: [Errno 101] Network is unreachable</code>.",
        "<b>What it means:</b> the table looked for a route to that network and found none that could carry the packet. The <code>Local (0.0.0.0:0)</code> in the message is proof that no local socket was ever bound.",
        "<b>Not a timeout and not a refusal:</b> a refusal (111) comes from a host that answered; a timeout (110) comes from a host that never did. This one never left the machine.",
        "<b>The fix:</b> read the route table and the interface addresses, then connect to an address the machine can actually route to — or give it the route it is missing.",
      ],
    },
    sections: [
      {
        h2: "The kernel answered before a packet left",
        blocks: [
          { p: "Routing happens first. For every outgoing socket the kernel looks up the destination in its routing table, chooses a source address from the matching interface, and only then builds packets. When the lookup returns nothing, the call fails with ENETUNREACH and the connection never starts — which is why the message on this page carries <code>Local (0.0.0.0:0)</code> instead of a real local port." },
          { p: "That detail separates the three ways a connect can fail from the outside. A refusal has a local address and a remote answer; a timeout has a local address and no answer; ENETUNREACH has neither, because the kernel gave up before assigning one." },
          { table: {
            head: ["Measured call", "Result", "Where it failed"],
            rows: [
              ["<code>net.connect({host:'10.100.0.3', port:80})</code>", "<code>ENETUNREACH</code>, errno -101, syscall connect", "route lookup: .3 is the broadcast address of the /30"],
              ["the same call to a routable address", "connects, or answers ECONNREFUSED from the far side", "past lookup, into the network"],
              ["<code>bind('::')</code> on this host", "<code>EAFNOSUPPORT</code>, errno -97", "before routing: no interface has IPv6"]
          ]
          } },
          { p: "The third row is a different code for a related reason: this container has no IPv6 address on any interface, so an IPv6 socket fails one step earlier, at the address family. Both say the same kind of thing — this machine cannot reach that network — and both are fixed by looking at what the machine actually has." }
        ]
      },
      {
        h2: "Six network codes, six different facts",
        blocks: [
          { p: "Every one of these arrives when a connection does not happen, and each one is fixed somewhere else. The numbers are the same as in the C headers on Linux; ENETUNREACH, EADDRNOTAVAIL and EAFNOSUPPORT were measured in this session." },
          { table: {
            head: ["Code", "Number", "What the kernel knew", "Where the fix lives"],
            rows: [
              ["<code>EAFNOSUPPORT</code>", "97", "this host has no address of that family at all", "the interface list, or the client's address family"],
              ["<code>EADDRNOTAVAIL</code>", "99", "the local address you named is not on an interface", "the bind address in the configuration"],
              ["<code>ENETUNREACH</code>", "101", "no route to that network from here", "the routing table or the destination"],
              ["<code>EHOSTUNREACH</code>", "113", "a route exists but the next hop cannot be reached", "the gateway, the subnet, or the host itself"],
              ["<code>ECONNREFUSED</code>", "111", "the host answered: nothing listens on that port", "the service on the far side"],
              ["<code>ETIMEDOUT</code>", "110", "nothing answered until the retries ran out", "a firewall, a route that drops, or a dead host"]
            ]
          } },
          { p: "In practice the pair people confuse is 101 and 113: both are about unreachability and they point at different layers. ENETUNREACH means this machine has no path to that network; EHOSTUNREACH means it has a path to the network but cannot reach the particular host on it." }
        ]
      },
      {
        h2: "Why a container has no route to a network it can see",
        blocks: [
          { ul: [
            "<b>The subnet is smaller than it looks.</b> This container sits on a /30: 10.100.0.0 is the network, .1 the gateway, .2 the container, .3 the broadcast address. There is no other usable address, so anything else in that block has no route.",
            "<b>The default route points somewhere that cannot forward.</b> /proc/net/route shows one default route through 10.100.0.1; if that gateway drops packets, destinations outside the subnet time out instead of failing fast.",
            "<b>A network namespace has no route of its own.</b> A container created without a network attachment has loopback and nothing else, so every external connect returns this code.",
            "<b>A VPN replaced the table.</b> When a tunnel takes over the default route, previously reachable private ranges may have no route at all.",
            "<b>IPv6 was never configured.</b> Measured here, an IPv6 bind returned EAFNOSUPPORT (errno 97) because no interface carried an IPv6 address."
          ] },
          { p: "None of these is a bug in the client. The client asks the operating system for something the operating system does not have, and the answer arrives instantly — which is worth noticing, because a fast failure is a local decision, not a remote one." }
        ]
      },
      {
        h2: "Reading the route table before changing the code",
        blocks: [
          { p: "The table is a file. On Linux, <code>/proc/net/route</code> lists one row per route with the destination, gateway, flags and mask, and <code>/proc/net/fib_trie</code> lists the addresses the interfaces hold. In this container the measured table has a default route through 10.100.0.1 and one link route for 10.100.0.0/30 — and no row for anything else." },
          { ol: [
            "Read the destination's network and mask, then look for a row whose destination covers it. A default row with destination 00000000 covers everything and is the last resort.",
            "Check the interface the matching row belongs to, and confirm it has an address: a route through an interface that is down produces this error too.",
            "If the destination is inside a subnet that has no spare addresses — a /30, a /31, a broadcast address — the routing table is not wrong and no code change makes it right.",
            "Decide which side is wrong: the destination (a typo, a stale container IP) or the route (missing, or pointing at a gateway that cannot forward)."
          ] },
          { note: "Adding a route needs privilege and changes the machine's behaviour for every process. On a container the normal answer is to fix the address or the network attachment, not to add a route inside it." }
        ]
      },
      {
        h2: "What ENETUNREACH cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the remote host is up. The packet never left, so nothing was learned about the far side. It cannot tell you whether a firewall would allow the traffic if a route existed, and it cannot tell you whether a name resolved to the right address — a failed lookup reports ENOTFOUND or EAI_AGAIN, which come from the resolver rather than from the kernel's routing table." },
          { p: "It also cannot tell you that the address is wrong. A correct address on an unrouteable network and a typo both produce this code; the table and the interface list are what separate them." },
          { fine: "Measured on 12 December 2026 in this container with Node 22.14.0 and Python 3.12.16; the route and interface rows are from /proc/net/route and /proc/net/fib_trie in the same session." }
        ]
      }
    ],
    fix: {
      name: "Route the destination or change it, in five steps",
      intro: "Identify whether the machine has no route or the address has no route, then fix the side that is actually wrong.",
      steps: [
        ["Read the whole message", "The destination and the parenthesised local address are both in it; Local (0.0.0.0:0) means no socket was ever bound and the failure was local."],
        ["Check the interface addresses", "ip addr, hostname -I or /proc/net/fib_trie. A destination family with no address on any interface fails before routing — measured here as EAFNOSUPPORT for IPv6."],
        ["Look for a covering route", "ip route get DESTINATION, or read /proc/net/route. Nothing is a missing route; a row through a down interface is a broken one."],
        ["Fix the destination first", "A container IP from a previous start, a broadcast address, or a typo in a config file accounts for most of these, and changing the address needs no privileges."],
        ["Confirm with a route-aware check", "ip route get prints the interface and source address the kernel would use; if that looks right, a connection test against a port is the next fact to gather."]
      ]
    },
    tools: [
      ["Regex tester", "Pull the destination and errno out of a log where several services fail in sequence.", "/dev/regex-tester.html"],
      ["JSON formatter", "Read the configuration that supplied the address, with the value it actually holds.", "/dev/json-formatter.html"],
      ["Diff checker", "Compare two environments' endpoint settings, to see which one names a network this host cannot reach.", "/dev/diff-checker.html"],
      ["Timestamp converter", "Line up a restart with the first failure when the two logs use different clocks.", "/dev/timestamp-converter.html"]
    ],
    faq: [
      ["What does ENETUNREACH mean in Node?", "It is errno 101, Network is unreachable: the kernel's routing table has no route that could carry the packet, so the connection failed locally. Measured here: connecting to 10.100.0.3:80 returned code ENETUNREACH, errno -101, syscall connect, with Local (0.0.0.0:0) showing no socket was bound."],
      ["Why does a container say network is unreachable for a private IP?", "Because its own subnet is smaller than the address suggests and its default route covers the rest. This container is on a /30 with the gateway at .1, so .3 is the broadcast address and has no route at all; anything outside the block goes through a gateway that may also be unreachable."],
      ["What is the difference between network unreachable and host unreachable?", "ENETUNREACH (errno 101) means this machine has no route to that network. EHOSTUNREACH (errno 113) means a route exists but the particular host cannot be reached through it — a dead host, a missing ARP reply, or a gateway that answers for the network but not the host."],
      ["Does network unreachable mean the server is down?", "No. Nothing was sent, so nothing was learned about the server. The failure is local to the routing table, which is why it arrives in microseconds instead of after a timeout, and why fixing the route or the address is the first step rather than checking the service."]
    ],
    related: ["eaddrnotavail-cannot-assign-requested-address", "err-connection-refused", "etimedout"]
  },

  /* ======================= 107 · SQLITE_BUSY ======================= */
  {
    slug: "sqlite-busy-database-is-locked",
    code: "SQLITE_BUSY",
    short: "database is locked",
    eyebrow: "Error 107 · SQLite",
    title: "SQLITE_BUSY: database is locked — Who Holds the Write Lock",
    desc: "SQLITE_BUSY is result code 5, shown as 'database is locked'. The measured busy-timeout waits, why readers never see it, and the changes that end it.",
    keywords: "sqlite_busy, database is locked, sqlite database is locked, sqlite error code 5, busy_timeout, sqlite3.operationalerror database is locked, sqlite wal busy",
    h1: "SQLITE_BUSY — the write waited, then gave up on a locked database",
    lede: "The line is sqlite3.OperationalError: database is locked, and it arrives after a pause whose length is the whole diagnosis: SQLite waited for the lock for as long as its busy timeout allowed, then returned SQLITE_BUSY rather than waiting forever. Measured in this container against SQLite 3.46.1, a second writer waited 2.01 seconds on a two-second timeout, a reader on the same database answered at 0.00 seconds, and a connection with no busy timeout failed at once — the same error with three different latencies, and one cause.",
    definition: "SQLITE_BUSY is SQLite's result code 5, reported by most drivers as database is locked: another connection held a lock this statement needed for longer than the busy timeout, so SQLite refused the statement instead of queueing it indefinitely.",
    quick: {
      head: "Another connection held the write lock past the busy timeout",
      lines: [
        "<b>What you see:</b> <code>sqlite3.OperationalError: database is locked</code>, <code>sqlite_errorcode 5</code>, <code>sqlite_errorname SQLITE_BUSY</code> — the numbers Python 3.12.16 reported here.",
        "<b>Why it took so long:</b> the busy timeout. Measured: 2.01 s on a two-second timeout, 1.0 s on a 1000 ms <code>busy_timeout</code>, and 0.0 s with the timeout set to 0.",
        "<b>Readers do not get this error:</b> measured in both journal modes, a read answered at 0.00 s while a write transaction was open. Only a second writer waits.",
        "<b>The fix:</b> shorten the transaction that holds the lock, set a busy timeout you can explain, and move to WAL so readers never block the writer.",
      ],
    },
    sections: [
      {
        h2: "One writer at a time, by design",
        blocks: [
          { p: "An SQLite database is a file, and the file's format allows one writer at a time. A write transaction takes a reserved lock, then an exclusive one at commit; the default rollback journal keeps readers working by copying the old pages aside, and write-ahead logging (WAL) keeps them working by letting them read the last committed snapshot while new pages go to a separate log. Either way, two writers cannot both hold the write lock, and the second one waits." },
          { p: "The wait is bounded by the busy timeout. When it expires the statement returns SQLITE_BUSY — it is not retried by SQLite itself and the transaction is not automatically rolled back, which is why the driver surfaces a plain exception and expects the caller to decide." },
          { table: {
            head: ["Setup, measured with SQLite 3.46.1", "What the second writer got", "Elapsed"],
            rows: [
              ["rollback journal, <code>timeout=2.0</code>, first writer holding a transaction", "<code>database is locked</code>, code 5, SQLITE_BUSY", "2.01 s"],
              ["WAL, <code>timeout=1.0</code>, PRAGMA busy_timeout read 1000", "the same code and message", "1.00 s"],
              ["WAL, <code>PRAGMA busy_timeout=0</code>", "the same code and message", "0.00 s"],
              ["<code>BEGIN IMMEDIATE</code> while another connection held the lock, timeout 0.5", "the same code, raised at BEGIN", "0.50 s"],
              ["a read while a write transaction was open, both journal modes", "a row count, no error", "0.00 s"]
            ]
          } },
          { p: "The last row is the one people are surprised by: the error is a writer's error. A dashboard that only reads can be perfectly healthy while every write in the application is failing, and a log that shows no read errors proves nothing." }
        ]
      },
      {
        h2: "The busy timeout is the whole of the delay",
        blocks: [
          { p: "Python's <code>sqlite3.connect(timeout=...)</code> is a busy timeout in seconds. In this measurement a connection created with <code>timeout=1.0</code> reported <code>PRAGMA busy_timeout</code> as 1000, so the two names describe the same millisecond value, and the delay before the exception is that value spent waiting." },
          { p: "That makes the timeout the first thing to read in a report of this error. A failure that arrives instantly means the timeout is zero or nearly zero; a failure that arrives after five seconds means someone set five seconds; a failure after thirty seconds means a retry loop outside SQLite is multiplying a shorter timeout." },
          { ul: [
            "<b>A short timeout fails fast</b> — good for a request that must answer quickly, bad if a long write is normal.",
            "<b>A long timeout hides the problem</b> — the request appears slow rather than broken, and under load the queue behind the lock grows.",
            "<b>A timeout alone never fixes the cause</b> — it converts a refusal into a wait. If the other writer holds the lock for longer than the timeout, the same error returns.",
            "<b>Deferred versus immediate</b> — a deferred transaction takes the write lock at its first write, so the error can arrive in the middle of a unit of work; <code>BEGIN IMMEDIATE</code> takes it at BEGIN, measured at 0.5 s, and fails before any work is done."
          ] }
        ]
      },
      {
        h2: "Where the lock is held longer than you think",
        blocks: [
          { ul: [
            "<b>A transaction left open by a request handler.</b> An ORM with autobegin opens a transaction on the first SELECT and keeps it until commit, so an idle request holds a write lock the moment it writes.",
            "<b>A second process.</b> A backup, a migration, a CLI tool or a cron job on the same file is the other writer, and it does not appear in the application's own logs.",
            "<b>A checkpoint in WAL mode.</b> The writer periodically copies WAL pages back into the database; while that runs the write lock is held, and a large WAL lengthens it.",
            "<b>A batch of tiny writes.</b> A thousand inserts in a thousand transactions takes the lock a thousand times; the same work in one transaction takes it once and holds it for a fraction of the total time.",
            "<b>A network file system.</b> SQLite's locking depends on file locking that some network mounts implement loosely, and the result can be this error with no local writer at all."
          ] },
          { note: "SQLite has no deadlock detection. Two connections that each hold a read lock and then try to upgrade will fail with this code rather than resolve it, which is another reason to take the write lock first with BEGIN IMMEDIATE." }
        ]
      },
      {
        h2: "The four changes that actually end it",
        blocks: [
          { ol: [
            "Make write transactions short: do the computing before BEGIN, keep the statements inside it to the writes, and commit.",
            "Take the write lock up front with <code>BEGIN IMMEDIATE</code> so contention fails at the start of the work rather than at the commit.",
            "Turn on WAL with <code>PRAGMA journal_mode=wal</code> so readers never wait for a writer, which removes the largest class of contention in web applications.",
            "Serialise the writers — one queue, one connection, one worker — when the workload is write-heavy, because one writer is what SQLite is designed for."
          ] },
          { p: "Measured in this container, a read during an open write transaction returned at 0.00 s in both journal modes, so readers are not the problem in most reports of this error. The contention is writer against writer, and the fix is to make the writers rarer or shorter." }
        ]
      },
      {
        h2: "What SQLITE_BUSY cannot tell you",
        blocks: [
          { p: "It cannot tell you which connection holds the lock, what it is doing, or how long it will hold it. It cannot tell you whether the other writer is in the same process or another one. And it cannot tell you the database is damaged: this code is a scheduling answer, and SQLite's corruption code is a different one." },
          { p: "It also cannot tell you that retrying will work. Retrying is safe in the sense that nothing was written, but a retry that meets the same long transaction returns the same code after the same wait — which is why a retry loop with no timeout budget can turn one slow write into a stalled service." },
          { fine: "Measured on 12 December 2026 in this container: SQLite 3.46.1 through Python 3.12.16, two connections on a fresh file per row, with the elapsed times taken around each statement." }
        ]
      }
    ],
    fix: {
      name: "Shorten the lock or wait for it, in five steps",
      intro: "Read the elapsed time first, then find the other writer. The timeout converts a refusal into a wait; it never removes the lock.",
      steps: [
        ["Measure how long the error took", "An instant failure means a zero busy timeout; a fixed pause means the timeout value. That number tells you whether you are waiting or being refused."],
        ["Look for the other writer", "A second process, a backup, a migration or a CLI on the same file. lsof on the database and its -wal file names the processes holding it."],
        ["Set a busy timeout you can justify", "PRAGMA busy_timeout, or the driver's timeout option, matched to the request budget rather than to a guess."],
        ["Take the write lock at the start", "BEGIN IMMEDIATE before the work, so contention fails early and no half-finished unit of work is left in an open transaction."],
        ["Move readers out of the way with WAL", "PRAGMA journal_mode=wal lets readers and the writer work at once, and keeps the lock short enough that the timeout is rarely reached."]
      ]
    },
    tools: [
      ["SQL formatter", "Read the statements around the failing write, with the transaction boundaries visible.", "/dev/sql-formatter.html"],
      ["JSON formatter", "Read the driver configuration that sets the timeout and the journal mode, with its real values.", "/dev/json-formatter.html"],
      ["Regex tester", "Pull the timestamps of every lock error out of a log to see whether they line up with a cron job.", "/dev/regex-tester.html"],
      ["Timestamp converter", "Put the lock error and the other process's own log on one clock.", "/dev/timestamp-converter.html"]
    ],
    faq: [
      ["What does SQLITE_BUSY mean?", "It is SQLite's result code 5, shown by drivers as 'database is locked': another connection held a lock this statement needed for longer than the busy timeout. Measured here with SQLite 3.46.1, a second writer waited 2.01 s on a two-second timeout and then raised OperationalError with sqlite_errorcode 5."],
      ["Why does database is locked happen when only one process uses the file?", "Because one process can hold two connections, or leave a transaction open. An ORM with autobegin keeps a transaction alive after the first statement, so the next write from the same process meets the lock it already holds elsewhere."],
      ["Does WAL mode stop SQLITE_BUSY?", "No, but it removes the reader-versus-writer case. A second writer still waits and still fails when the timeout expires — measured in WAL at 1.00 s with a 1000 ms busy_timeout — while readers answered at 0.00 s in both journal modes."],
      ["Is it safe to retry after SQLITE_BUSY?", "The statement was not applied, so retrying does not duplicate work, but it does not shorten the lock either. A retry needs a budget and a backoff; otherwise one slow writer turns into a queue of retries that all time out at the same moment."]
    ],
    related: ["erofs-read-only-file-system", "enospc-no-space-left-on-device", "emfile-too-many-open-files"]
  },

  /* ======================= 108 · ENOSPC ======================= */
  {
    slug: "enospc-no-space-left-on-device",
    code: "ENOSPC",
    short: "No space left on device",
    eyebrow: "Error 108 · Disk space",
    title: "ENOSPC: No Space Left on Device — Blocks, Inodes and Quotas",
    desc: "ENOSPC is errno 28: the write reached a file system with no room. Measured with /dev/full, plus how a disk with free bytes still returns it when inodes run out.",
    keywords: "enospc, no space left on device, errno 28, node enospc, write enospc, no space left on device but df shows free, inode exhaustion",
    h1: "ENOSPC — the write reached a device with no room",
    lede: "The line is Error: ENOSPC: no space left on device, write, and it arrives at the wrong moment: the file opened, the descriptor was valid, and the failure came on write instead of open. That is how this error differs from almost every other file error — space is checked when blocks are allocated, not when the file is named. It was measured in this container against /dev/full, a Linux device whose only purpose is to answer like a full disk, and then set against the three other codes that also mean the write did not happen.",
    definition: "ENOSPC is errno 28, No space left on device: the file system holding the file had no free block, or no free inode, when the write tried to allocate one, so the kernel returned an error from write() rather than from open().",
    quick: {
      head: "The descriptor was fine; the file system was out of room",
      lines: [
        "<b>What you see:</b> <code>ENOSPC: no space left on device, write</code> with <code>errno: -28</code>, or from a shell a bare <code>echo: I/O error</code> that hides the real errno.",
        "<b>When it arrives:</b> on write, not on open. A program that only checks the open and treats a failed write as an I/O fault will report the wrong cause.",
        "<b>Two ways to run out:</b> no free blocks (df -h) or no free inodes (df -i). A file system can have gigabytes free and still refuse a new file.",
        "<b>The fix:</b> find which mount is full, remove or rotate what grew, and move the growth to a volume — a bigger quota only postpones the same answer.",
      ],
    },
    sections: [
      {
        h2: "The open succeeds and the write fails",
        blocks: [
          { p: "Naming a file allocates a directory entry, which needs an inode but no data blocks; writing allocates blocks. That asymmetry is why a program can create a file on a full disk and then fail on the first flush, and why the error often appears in a log line about a buffer rather than about a disk." },
          { p: "Measured with Node 22.14.0 in this container: <code>fs.writeFileSync('/dev/full', 'x')</code> returned <code>code ENOSPC</code>, <code>errno -28</code>, <code>syscall write</code>, with the message <code>ENOSPC: no space left on device, write</code>. Through bash, <code>echo x &gt; /dev/full</code> printed <code>echo: I/O error</code> — the shell maps a failed write to a generic message and drops the errno, which is exactly the case where reading the raw error object matters." },
          { table: {
            head: ["What was written", "Measured result", "What it shows"],
            rows: [
              ["<code>writeFileSync('/dev/full', 'x')</code>", "<code>ENOSPC</code>, errno -28, syscall write", "space is a write-time error"],
              ["<code>echo x &gt; /dev/full</code>", "<code>echo: I/O error</code>, exit 1", "the shell's wording hides errno 28"],
              ["<code>writeFileSync('/lib/zz_probe', 'x')</code>", "<code>EROFS</code>, errno -30, syscall open", "a read-only mount refuses earlier, at open"],
              ["a write to a 0444 file on tmpfs", "<code>EACCES</code>, errno -13, syscall open", "a mode refusal, also at open"]
            ]
          } },
          { p: "Three refusals, three moments: EROFS and EACCES stop the open, ENOSPC lets the descriptor exist and then refuses the bytes. When a stack trace says the failure was on write, the first question is which mount that descriptor points at." }
        ]
      },
      {
        h2: "Two ways to run out: blocks and inodes",
        blocks: [
          { p: "A file system has two finite pools. Data blocks hold the bytes; inodes hold the metadata, one per file, directory and sometimes per symlink. Filling either one returns ENOSPC, and the two are not visible in the same command." },
          { ul: [
            "<b>Blocks</b> — <code>df -h /path</code> shows size, used and available. In this container /tmp is a 128 MB tmpfs, /dev/shm a 64 MB tmpfs, and /workspace reports 8.0E available on virtiofs.",
            "<b>Inodes</b> — <code>df -i /path</code> shows the inode count and the free inodes. A directory with a million tiny files exhausts this long before it exhausts the bytes.",
            "<b>Reserved blocks</b> — ext4 keeps a percentage back for root by default, so a non-root writer can see ENOSPC with <code>df</code> still reporting a little free.",
            "<b>Quota</b> — a per-user or per-project limit usually reports EDQUOT (errno 122), but some storage layers surface it as ENOSPC, which is why the storage type matters when reading the code."
          ] },
          { note: "A tmpfs is RAM, not disk: the 128 MB /tmp here is bounded by memory, and filling it takes memory from every process on the machine. That is a different incident from filling a 500 GB volume, with the same errno." }
        ]
      },
      {
        h2: "Four codes that all mean the write did not happen",
        blocks: [
          { table: {
            head: ["Code", "Number", "Meaning", "Where it is fixed"],
            rows: [
              ["<code>ENOSPC</code>", "28", "no room on the file system at write time", "delete or move data, grow or repoint the mount"],
              ["<code>EROFS</code>", "30", "the mount is read-only", "write to a volume or a tmpfs"],
              ["<code>EFBIG</code>", "27", "the write exceeds a file-size limit", "ulimit -f, or the quota on the file"],
              ["<code>EMFILE</code>", "24", "the process is out of descriptors", "close what leaked, or raise the limit"]
            ]
          } },
          { p: "Only the first is about storage space, and only the first is fixed by deleting files. The others are about a limit that happens to be reached at the same moment a write was attempted." }
        ]
      },
      {
        h2: "Where it hides in a container",
        blocks: [
          { ul: [
            "<b>The writable layer.</b> A container's own layer is finite; logs and caches written inside it grow until the layer hits the host's limit, and the error appears in the application rather than in the engine's log.",
            "<b>A log file with no rotation.</b> The single most common cause: a request log that appends forever, filling the mount that held the last few megabytes.",
            "<b>SQLite's WAL file.</b> A database in WAL mode grows <code>-wal</code> until a checkpoint copies it back; a long-running reader can prevent that checkpoint, and the WAL becomes the biggest file on the mount.",
            "<b>/dev/shm.</b> 64 MB here; browsers and some runtimes use it for shared memory, so a page that allocates heavily fails in a place nobody looks.",
            "<b>Temp files from a build.</b> A build that writes intermediate artifacts into the working directory fills the mount, and the failure surfaces as a compiler error rather than a disk one."
          ] },
          { p: "In every one of these the fix is the same shape: find the mount, find what grew, and stop it growing — then move the growth to a volume with room or into object storage. Enlarging the volume without the second half fills it again on a longer timescale." }
        ]
      },
      {
        h2: "What ENOSPC cannot tell you",
        blocks: [
          { p: "It cannot name the file or the mount; the message carries the syscall, and the path only when the writer supplies it. It cannot tell you whether the write was partial either: a single <code>write()</code> can return a short count before it ever returns an error, so a file on a full disk may hold the first part of the data and still look plausible." },
          { p: "It cannot tell you whether the limit was bytes, inodes, reserved blocks or a quota that reported this code. And it cannot tell you whether the data you meant to write is the data that landed — which is why a write path that checks the return value, not just for failure but for the count, is the only one that can answer that question." },
          { fine: "Measured on 12 December 2026 in this container with Node 22.14.0, bash 5.2 and df; /dev/full is the standard Linux device for exercising this errno without filling a real disk." }
        ]
      }
    ],
    fix: {
      name: "Find the full mount, then stop what fills it, in five steps",
      intro: "The error is about one mount and one growing thing. df names the mount; the largest recent files name the thing.",
      steps: [
        ["Find the mount from the process's own path", "df -h and df -i on the directory the process writes to — not on / — because a container often has several mounts and only one is full."],
        ["Check inodes as well as blocks", "df -i answers the case where df -h shows free space: a directory full of tiny files refuses new ones with the same errno."],
        ["Find what grew", "du -x -h --max-depth=2 sorted by size, plus the log directory; the newest biggest file is usually a log, a WAL or a build cache."],
        ["Remove or rotate, then bound the growth", "Delete what is safe, add rotation and a size cap to what is not, and make the application's own writes bounded rather than append-forever."],
        ["Move persistent growth onto a volume", "A database, an upload directory or a cache belongs on a mounted volume with room, so normal operation cannot fill the image layer."]
      ]
    },
    tools: [
      ["Word counter", "Size a log against its rotation threshold, and see how many days of lines one megabyte holds.", "/dev/word-counter.html"],
      ["Hash &amp; checksum", "Check that a file written during the incident is complete, byte for byte, rather than a partial write.", "/dev/uuid-hash.html"],
      ["Timestamp converter", "Line up the first failed write with the moment the mount crossed its limit.", "/dev/timestamp-converter.html"],
      ["Diff checker", "Compare two log rotations or two config files to find the one with no size cap.", "/dev/diff-checker.html"]
    ],
    faq: [
      ["Why do I get no space left on device when df says there is space?", "Because df shows the size of the file system it is asked about, and the write may be hitting a different mount — a tmpfs, a volume or an overlay layer. It can also be inode exhaustion, which df -h does not show and df -i does. Measured here on /dev/full, the error arrives on write even though the device has no size at all."],
      ["Does ENOSPC mean I can fix it by deleting files?", "Only if the mount is out of blocks or inodes. If the mount is read-only the code is EROFS (30); if a descriptor is the problem it is EMFILE (24); if a file-size limit was hit it is EFBIG (27). Delete only after df has told you which mount and which pool."],
      ["Why was the file created if the disk is full?", "Because creating it needs a directory entry and an inode, while writing it needs data blocks. On a full file system the open can succeed and the first write fail, which is why the error appears later than expected and often inside a flush."],
      ["Can a write fail with ENOSPC after writing some data?", "Yes. A single write can report a short count, and a buffered writer can flush most of its buffer before the disk refuses the rest. The error tells you the file system is full; it does not tell you which part of the file is complete."]
    ],
    related: ["erofs-read-only-file-system", "emfile-too-many-open-files", "exdev-cross-device-link"]
  },

  /* ======================= 109 · EPIPE ======================= */
  {
    slug: "epipe-broken-pipe",
    code: "EPIPE",
    short: "Broken pipe",
    eyebrow: "Error 109 · Pipes",
    title: "EPIPE: Broken Pipe — The Reader Left Before the Write",
    desc: "EPIPE is errno 32: a write went to a pipe whose reader is gone. Measured in Python and Node, why SIGPIPE is ignored, and why retrying is the wrong fix.",
    keywords: "epipe, broken pipe, write epipe, errno 32, node epipe, python brokenpipeerror, sigpipe ignored, head broken pipe error",
    h1: "EPIPE — the reader was gone before the write happened",
    lede: "The line is Error: write EPIPE, or BrokenPipeError: [Errno 32] Broken pipe, and it usually appears in a program that is working correctly: the reader on the other end of the pipe closed, and the next write had nobody to deliver to. What makes it confusing is that nothing crashes — both Node and Python start with SIGPIPE ignored, so a condition that would normally kill a process returns as an ordinary error instead. Both paths were measured in this container, along with the signal masks that explain why the process survived.",
    definition: "EPIPE is errno 32, Broken pipe: a write was attempted on a pipe or socket whose reading end had already closed, so there was no reader to receive the bytes; because the process ignores SIGPIPE, the write returns this code instead of the process being terminated by signal 13.",
    quick: {
      head: "The reading end of the pipe is closed",
      lines: [
        "<b>What you see:</b> <code>write EPIPE</code> with <code>errno: -32</code> in Node, <code>BrokenPipeError: [Errno 32] Broken pipe</code> in Python, and <code>write error: Broken pipe</code> from a shell built-in.",
        "<b>Why the process keeps running:</b> SIGPIPE is ignored in both runtimes at start-up — measured, <code>/proc/self/status</code> SigIgn is <code>0000000001001000</code>, bit 13, for each.",
        "<b>It is not a network failure:</b> the bytes had a destination and the destination closed. On a socket the usual pair is EPIPE on write and ECONNRESET on the following read.",
        "<b>The fix:</b> treat EPIPE as end of stream — stop writing and exit cleanly. Retrying cannot help, because the reader does not come back.",
      ],
    },
    sections: [
      {
        h2: "Why the process does not die",
        blocks: [
          { p: "POSIX says a write to a pipe with no reader raises SIGPIPE, and the default action for that signal ends the process. That is the behaviour behind the old rule that a program piped into <code>head</code> simply stops. Modern runtimes change it: both Node and Python set SIGPIPE to be ignored at start-up, so the write returns EPIPE as an error the program can handle." },
          { p: "Measured in this container: <code>/proc/self/status</code> lists <code>SigIgn: 0000000001001000</code> for both a Node 22.14.0 process and a Python 3.12.16 process, where the bit for signal 13 (SIGPIPE) is the <code>1000</code> at the end; Python's <code>signal.getsignal(signal.SIGPIPE)</code> returns <code>SIG_IGN</code> for the same reason. A language that does not ignore the signal dies here instead, which is why the same situation produces an exception in one program and a silent exit in another." },
          { note: "This is also why a program that writes to stdout can apparently succeed in a pipeline: the shell reports the exit status of the last element, while the first may have ended on the signal or on an EPIPE it caught." }
        ]
      },
      {
        h2: "The four places it appears",
        blocks: [
          { ul: [
            "<b>A pipeline reader that exits early.</b> <code>myprog | head -c 1</code> is the canonical case: head has what it wanted and closes, and myprog's next write meets a closed pipe.",
            "<b>A socket whose peer closed.</b> The far side sent a FIN or a reset and stopped reading; the local write that follows returns EPIPE, often after one successful write that filled the buffer.",
            "<b>A child process that exited.</b> A parent writing into a child's stdin after the child died gets this code, and the child's exit status is the diagnosis.",
            "<b>A terminal that hung up.</b> A daemon writing to a tty after the user disconnected writes into a pipe with no reader, which is why some programs answer SIGHUP instead."
          ] },
          { p: "All four are the same fact at the same layer: there was a reader, and now there is not. None of them is a corruption of the data already written, and none of them is fixed by waiting." }
        ]
      },
      {
        h2: "What it looks like in each tool",
        blocks: [
          { table: {
            head: ["Where", "Measured wording", "What to handle"],
            rows: [
              ["Node 22.14.0", "<code>{code:'EPIPE', errno:-32, syscall:'write'}</code>, message <code>write EPIPE</code>", "the stream's error event, including process.stdout's"],
              ["Python 3.12.16", "<code>BrokenPipeError(32, 'Broken pipe')</code> from <code>os.write</code>", "the exception, plus the flush at interpreter exit"],
              ["bash 5.2", "<code>yes: standard output: Broken pipe</code>, exit status 1", "the exit status, not a message on stdout"],
              ["A socket peer that closed", "<code>EPIPE</code> on write, <code>ECONNRESET</code> on the next read", "half-close handling in the protocol"]
            ]
          } },
          { p: "The Python row has a second half that surprises people: when stdout is closed and the interpreter shuts down, it flushes the buffer again and prints <code>Exception ignored in: &lt;_io.TextIOWrapper name='&lt;stdout&gt;'&gt;</code>. That message is not a new failure; it is the same EPIPE during shutdown, and the fix is to flush and close deliberately rather than to catch the noise." }
        ]
      },
      {
        h2: "Why retrying is the wrong response",
        blocks: [
          { p: "EPIPE is not transient. The reader is gone and will not come back, which is why the conventional behaviour for a filter in a pipeline is to stop writing and exit successfully — the reader got what it wanted. A program that retries instead writes into a closed pipe again, and one that logs the failure as an exception turns a normal pipeline into an error report." },
          { ol: [
            "Stop writing when EPIPE arrives, and release the resource: destroy the stream, close the socket, or return from the write loop.",
            "Flush and close stdout deliberately at the end instead of leaving it to the runtime's shutdown path.",
            "Exit with success in a filter whose output the consumer no longer needs — that is what the reader's early exit means.",
            "On a socket, treat EPIPE as one half of a failed conversation and read until ECONNRESET or EOF before deciding what the protocol state is."
          ] },
          { p: "Measured pipe capacity in this container was 65536 bytes, with <code>pipe-max-size</code> at 1048576. That buffer explains the timing: a short write can succeed after the reader closed, because the bytes fit in the buffer, and the EPIPE appears on the write after that or when the buffer is drained and refused." }
        ]
      },
      {
        h2: "What EPIPE cannot tell you",
        blocks: [
          { p: "It cannot tell you who closed the pipe, when, or why — an orderly early exit and a crash look the same from the writing side. It cannot tell you whether the bytes written before the close were delivered either: up to the buffer's capacity they were accepted, and a consumer that closed without reading has simply discarded them." },
          { p: "It also cannot tell you that the data was correct. EPIPE says the destination disappeared, nothing about what it received, and it is not a signal of data loss on disk — the pipe and the file are different paths with different errors." },
          { fine: "Measured on 12 December 2026 in this container: Node 22.14.0 writing into a spawned head, Python 3.12.16 writing to a pipe whose read end was closed, both processes' SigIgn masks read from /proc/self/status, and the pipe capacity from fcntl." }
        ]
      }
    ],
    fix: {
      name: "Treat the closed pipe as the end of the stream, in five steps",
      intro: "The reader is gone. The correct response is to stop writing and release the descriptor, not to retry or reopen.",
      steps: [
        ["Identify the stream", "On a socket the error object names the syscall; on stdout it is the process's own output. The stream, not the program, is what lost its reader."],
        ["Stop writing and release it", "Destroy the stream or close the descriptor on the first EPIPE. Further writes produce the same error and no delivery."],
        ["Exit quietly in a pipeline", "A filter whose consumer exited early has done its job. Exit 0 rather than report an error the user cannot act on."],
        ["Flush before you exit", "Flush and close stdout deliberately, so the interpreter's shutdown does not print its own EPIPE noise after your clean exit."],
        ["On a socket, read out the rest of the exchange", "EPIPE on write and ECONNRESET on read are two halves of one closure. Parse the state before deciding whether the operation succeeded."]
      ]
    },
    tools: [
      ["Regex tester", "Extract EPIPE lines and the frame that follows from a log where several pipes fail in one run.", "/dev/regex-tester.html"],
      ["Timestamp converter", "Check whether the EPIPE burst lines up with a deploy that restarted the consumer.", "/dev/timestamp-converter.html"],
      ["Word counter", "Measure how much output a filter produced before the reader left, which tells you whether the work was wasted.", "/dev/word-counter.html"],
      ["JSON formatter", "Read the structured log line around the error, with its stream and syscall fields intact.", "/dev/json-formatter.html"]
    ],
    faq: [
      ["What does EPIPE mean?", "Errno 32, Broken pipe: a write was attempted on a pipe or socket whose reading end is closed. Measured here, Python's os.write raised BrokenPipeError errno 32, and Node writing into a spawned head -c 1 emitted code EPIPE with errno -32 and syscall write."],
      ["Why does my program not crash with SIGPIPE?", "Because Node and Python ignore the signal at start-up. Measured in this container: /proc/self/status shows SigIgn 0000000001001000 for both, with bit 13 set for SIGPIPE, and Python's signal.getsignal(SIGPIPE) returns SIG_IGN. The write returns EPIPE instead of the process being killed."],
      ["Should I retry after EPIPE?", "No. The reader is gone and will not reopen the pipe. Retrying writes into a closed descriptor and produces the same code. The conventional handling in a pipeline is to stop and exit successfully."],
      ["Is EPIPE the same as ECONNRESET?", "No. EPIPE comes from a write whose reader has closed; ECONNRESET comes from a read on a connection the peer reset. They often appear together — write, then read — and that pair is what tells you the peer closed the conversation rather than the network dropping it."]
    ],
    related: ["econnreset", "etimedout", "err-connection-refused"]
  },

  /* ======================= 110 · EMFILE ======================= */
  {
    slug: "emfile-too-many-open-files",
    code: "EMFILE",
    short: "Too many open files",
    eyebrow: "Error 110 · File descriptors",
    title: "EMFILE: Too Many Open Files — Find the Descriptor That Leaked",
    desc: "EMFILE is errno 24: this process is at its descriptor limit. Measured at 4078 of 4096 in Node and 61 of 64 in Python, plus how to find the leak.",
    keywords: "emfile, too many open files, errno 24, node emfile, python too many open files, ulimit nofile, emfile vs enfile, lsof too many open files",
    h1: "EMFILE — this process ran out of file descriptors",
    lede: "The line is Error: EMFILE: too many open files, open '/data/report.json', and the path is a red herring: the file is fine, and the next file would fail too. Each process has a limit on how many descriptors it may hold at once, and this one held all of them. Measured in this container, a Node 22.14.0 loop opened 4078 descriptors against a 4096 limit before failing, and a Python process with the limit lowered to 64 opened 61 — numbers that make the shape of the problem obvious: it is a count, not a file.",
    definition: "EMFILE is errno 24, Too many open files: the process already holds as many file descriptors as its RLIMIT_NOFILE limit allows, so a new open, socket or pipe is refused until one of the existing descriptors is closed.",
    quick: {
      head: "This process is holding every descriptor its limit allows",
      lines: [
        "<b>What you see:</b> <code>EMFILE: too many open files, open '/data/report.json'</code> with <code>errno: -24</code>, or Python's <code>OSError: [Errno 24] Too many open files</code>.",
        "<b>What it means:</b> a count, not a file. Measured here, Node opened 4078 descriptors at a 4096 limit and Python 61 at a limit of 64; the name in the message is simply the next one it tried.",
        "<b>It is per process:</b> the limit is the process's own <code>RLIMIT_NOFILE</code>. <code>ENFILE</code> (23) is the system-wide table running out, which is a different incident.",
        "<b>The fix:</b> find what is not being closed — a descriptor count grouped by target shows it in one command — and only then consider raising the limit.",
      ],
    },
    sections: [
      {
        h2: "A limit that belongs to the process",
        blocks: [
          { p: "Every open file, socket, pipe and terminal is a descriptor with a small integer name. The kernel allows each process a maximum number of them, set as a soft and a hard limit; the soft limit is what the process runs under, and the hard limit is the ceiling it may raise itself to. In this container the shell reported <code>Max open files 1024 4096</code> and a Node process read <code>4096 4096</code>, which is why the two processes ran out at different counts." },
          { table: {
            head: ["Process", "Limit reported", "Descriptors opened before EMFILE"],
            rows: [
              ["Node 22.14.0, opening one file in a loop", "4096 soft, 4096 hard (from /proc/self/limits)", "4078"],
              ["Python 3.12.16 with RLIMIT_NOFILE lowered to 64", "64 soft, 4096 hard", "61"],
              ["the shell that started them", "1024 soft, 4096 hard (ulimit -n)", "none — it started both"],
              ["a bare process, <code>ls /proc/self/fd</code>", "1024 soft from /proc/self/limits", "4 already in use"]
            ]
          } },
          { p: "The last row explains the small differences: 61 rather than 64, and 4078 rather than 4096, because a process already holds descriptors for its own standard streams, its executable and whatever the runtime keeps open. The ceiling is the limit; the failure comes a few short of it." }
        ]
      },
      {
        h2: "EMFILE and ENFILE are not the same incident",
        blocks: [
          { table: {
            head: ["Code", "Number", "Scope", "What it means for the fix"],
            rows: [
              ["<code>EMFILE</code>", "24", "this process", "something here is not closing, or this program needs a higher limit"],
              ["<code>ENFILE</code>", "23", "the whole machine", "the system's file table is full — other processes are the cause too"],
              ["<code>EACCES</code>", "13", "the file's mode", "a permission, not a count"],
              ["<code>ENOSPC</code>", "28", "the file system", "no room, not no descriptors"]
            ]
          } },
          { p: "The machine's own table is visible: <code>/proc/sys/fs/file-nr</code> read <code>96 0 401572</code> here, meaning 96 allocated, 0 free-but-unused, of 401572 maximum. A program that sees ENFILE has to look at the whole host; one that sees EMFILE owns the problem." },
          { note: "In a container the two can look alike, because the process limit may be set low while the host table is comfortable. Read the errno before deciding who to blame." }
        ]
      },
      {
        h2: "The leak usually has a shape",
        blocks: [
          { ul: [
            "<b>An open without a close on the error path.</b> <code>fs.openSync</code> inside a try, with <code>closeSync</code> after the work: the throw skips the close, and every failed request leaks one.",
            "<b>A stream that was never destroyed.</b> A readable or a socket that errored stays open unless it is destroyed; an error handler that logs and returns leaks one per event.",
            "<b>A retry loop that opens a new socket each time.</b> The failed attempt is not closed before the next one starts, so a broken upstream turns into a descriptor pile-up.",
            "<b>A watcher registered per request.</b> File watchers hold descriptors; one created in a handler that never runs twice still accumulates.",
            "<b>A directory read that keeps its descriptor.</b> <code>opendir</code> and <code>readdir</code> hold one until it is closed, and a recursive walk that forgets a branch leaks per directory."
          ] },
          { p: "The count is easier to see than the leak: <code>ls /proc/PID/fd | wc -l</code> gives the current number, and grouping the link targets turns 'many descriptors' into 'many sockets to one host' or 'many handles on one log file', which are different bugs." }
        ]
      },
      {
        h2: "Raising the limit buys time, not correctness",
        blocks: [
          { p: "The limit can be raised for a process, a unit or a container: <code>ulimit -n</code> in a shell, <code>LimitNOFILE=</code> in a systemd unit, <code>--ulimit nofile=</code> on a container. All three move the ceiling, and all three keep the same leak underneath." },
          { p: "Measured here, the Node loop did not stop earlier because it felt fine: it opened descriptors until it reached 4078 of 4096 and then failed. Raising the limit to 65535 would have produced the same error near 65517, later and with more memory held. The ceiling is a budget, and a leak spends it at a fixed rate." },
          { ol: [
            "Fix the close path first: use try/finally, or the language's block form, so every open has a matching close on every branch.",
            "Destroy errored streams and sockets explicitly instead of dropping the reference.",
            "Export the descriptor count as a metric, so the ramp is visible before the error.",
            "Raise the limit as a stopgap with a reason and a date, not as the fix."
          ] }
        ]
      },
      {
        h2: "What EMFILE cannot tell you",
        blocks: [
          { p: "It cannot tell you which descriptor is leaking, what kind it is, or where it was opened. It cannot tell you whether the process is also running out of memory — the heap has its own error and its own limit — and it cannot tell you the files are large: a thousand empty descriptors exhaust the count exactly like a thousand open databases." },
          { p: "It also cannot tell you that the operation failed permanently. The descriptor count is a resource that frees as soon as something closes, so the same call can succeed a second later — which is why a retry sometimes appears to fix it and never does." },
          { fine: "Measured on 12 December 2026 in this container with Node 22.14.0 and Python 3.12.16; the limits come from /proc/self/limits and ulimit, the system table from /proc/sys/fs/file-nr." }
        ]
      }
    ],
    fix: {
      name: "Count the descriptors, then close what leaks, in five steps",
      intro: "The error is a count, so the diagnosis is a count. Find the number and the targets before changing any limit.",
      steps: [
        ["Read the current count", "ls /proc/PID/fd | wc -l against the limit in /proc/PID/limits. A number at the ceiling confirms the diagnosis; a number far below it points elsewhere."],
        ["Group the descriptors by target", "ls -l /proc/PID/fd and group the link targets: many sockets to one address, many handles on one log, or many deleted files still held open."],
        ["Fix the close path", "try/finally around every open, destroy errored streams, and close a failed connection before retrying. This is the actual repair."],
        ["Watch the count over time", "Export the descriptor count as a metric; a slow ramp is a leak, a step is a burst, and both are visible before the limit is reached."],
        ["Raise the limit only as a stopgap", "ulimit -n, LimitNOFILE or --ulimit nofile gives room while the fix ships, and it should come with a date and a reason rather than replace the fix."]
      ]
    },
    tools: [
      ["Regex tester", "Turn a page of lsof output into counts by target with one pattern, instead of reading sockets one line at a time.", "/dev/regex-tester.html"],
      ["JSON formatter", "Read the service configuration that sets the nofile limit, with the value it actually passes.", "/dev/json-formatter.html"],
      ["Timestamp converter", "Find the moment the count started climbing and match it to a deploy or a traffic change.", "/dev/timestamp-converter.html"],
      ["Word counter", "Size the log a service writes per request, which is often the descriptor that is opened and never closed.", "/dev/word-counter.html"]
    ],
    faq: [
      ["What does EMFILE mean?", "Errno 24, Too many open files: the process holds as many descriptors as its limit allows. Measured here, a Node 22.14.0 loop opened 4078 at a 4096 limit before returning code EMFILE, errno -24, syscall open, and Python with the limit lowered to 64 opened 61 before OSError errno 24."],
      ["What is the difference between EMFILE and ENFILE?", "EMFILE (24) is this process's own descriptor limit; ENFILE (23) is the system-wide file table. In this container /proc/sys/fs/file-nr read 96 0 401572, so the machine had room while a process could still be at its own ceiling."],
      ["How do I find what is leaking file descriptors?", "Count and group them: ls /proc/PID/fd | wc -l for the number, then ls -l /proc/PID/fd and group the link targets. A few hundred sockets to one address and a few hundred handles on one log file are different leaks with different fixes."],
      ["Does raising ulimit -n fix it?", "It moves the ceiling, not the leak. Measured, the same loop opened descriptors until the new limit and failed there instead, a few short of it. Use the raise as a stopgap while the missing close is fixed."]
    ],
    related: ["javascript-heap-out-of-memory", "enospc-no-space-left-on-device", "epipe-broken-pipe"]
  }
];

module.exports = { ERRORS12 };
