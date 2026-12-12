/* =====================================================================
   Batch 13 of the /errors/ cluster: errors 111-120, the ten that take the
   cluster from one hundred and ten to one hundred and twenty. None of them
   shares a slug, a code label or a title with the hundred and ten before
   it, and none of them covers a subject another page or the /qa/ cluster
   already owns (symlink loops and detached HEAD are already answered there,
   so they are not repeated here).

     Filesystem:  eexist-file-exists (EEXIST, errno 17)
                  eacces-permission-denied (EACCES, errno 13)
                  enametoolong-file-name-too-long (ENAMETOOLONG, errno 36)
     Processes:   esrch-no-such-process (ESRCH, errno 3)
                  efbig-file-too-large (EFBIG, errno 27)
     Pipes:       espipe-illegal-seek (ESPIPE, errno 29)
     Python:      python-unicodedecodeerror (UnicodeDecodeError)
                  python-keyerror (KeyError)
     SQLite:      sqlite-constraint-unique (SQLITE_CONSTRAINT_UNIQUE, 2067)
     HTTP:        http-431-request-header-fields-too-large (431)

   Every number, message and code below was produced on 12 December 2026 in
   the container that also builds this site: Linux 6.12.118 x86_64 (virtiofs
   on /workspace, tmpfs on /tmp), Node v22.14.0, Python 3.12.16, SQLite
   3.46.1 through Python's sqlite3, bash 5.2.37, coreutils touch/cat, uid
   1000. This is the index of what produced it:

     EEXIST       Python os.mkdir on an existing directory, on a path that
                  runs through a regular file, os.makedirs(exist_ok=False),
                  os.open(O_CREAT|O_EXCL), os.symlink onto an existing path,
                  os.link onto its own source and os.rename of a directory
                  onto a non-empty one: all errno 17, FileExistsError.
                  os.makedirs(exist_ok=True) and `mkdir -p` twice: exit 0.
                  Node fs.mkdirSync -> code EEXIST, errno -17, syscall mkdir;
                  writeFileSync with flag wx -> syscall open; symlinkSync ->
                  syscall symlink. os.mkdir with a missing parent -> ENOENT 2;
                  copyFileSync onto a directory -> EISDIR -21.
     EACCES       Python open and write on a 0000 file, create inside a 0500
                  directory and os.execv of a 0644 script: errno 13 each.
                  os.stat on the same 0000 file succeeded (mode 0o100000,
                  size 1), os.access R_OK and W_OK both False, ls printed
                  ---------- and cat printed 'Permission denied'. os.unlink of
                  that file from its writable directory succeeded. Node
                  appendFileSync -> EACCES -13, syscall open. For contrast,
                  errno 1 EPERM: socket(AF_INET, SOCK_RAW, IPPROTO_ICMP) and
                  os.chown to uid 0 both raised 'Operation not permitted'.
     ENAMETOOLONG a 255-byte component opened; 256 bytes raised errno 36.
                  85 Hangul syllables (255 bytes) opened; 86 (258 bytes)
                  raised 36. A full path of 4095 characters opened; 4096
                  raised 36. In a working directory 4248 characters deep, the
                  absolute path (4254) raised 36 while open("f.txt") in the
                  same directory succeeded. touch printed 'File name too
                  long'; Node openSync -> ENAMETOOLONG -36, syscall open.
                  getconf NAME_MAX 255, PATH_MAX 4096.
     ESRCH        os.kill(999999, 0) -> errno 3, ProcessLookupError;
                  os.pidfd_open(999999) -> 3; os.waitpid(999999, 0) -> errno
                  10 ECHILD. Node process.kill(999999, 0) -> code ESRCH,
                  errno -3, message 'kill ESRCH'; process.kill(1, 0) -> EPERM.
                  /bin/sh 'kill -0 999999' printed 'No such process', exit 1.
                  A zombie child (state Z) answered kill -0; after waitpid the
                  same pid raised ESRCH 3 and a second waitpid ECHILD 10.
                  /proc/sys/kernel/pid_max reads 32768.
     EFBIG        resource.setrlimit(RLIMIT_FSIZE, (4096, 4096)) with SIGXFSZ
                  ignored: os.write wrote 4096 bytes, the next os.write raised
                  errno 27 File too large, and the file stayed at 4096 bytes.
                  Under `ulimit -f 8` (4096 bytes) Node writeFileSync of 65536
                  bytes raised EFBIG -27, 'EFBIG: file too large, write', with
                  the file left at 4096. Python's own SIGXFSZ handler reads
                  SIG_IGN (1), so Python gets an exception where a C program
                  would be killed. ulimit -f reports 1048576 (512 MiB).
     ESPIPE       os.lseek on a pipe read end, on a unix socket fd and on a
                  FIFO opened O_RDWR|O_NONBLOCK: errno 29 Illegal seek each.
                  os.pread on the same pipe: 29. os.lseek on a regular file:
                  returns the offset (2). The pipe buffer is 65536 bytes
                  (F_GETPIPE_SZ). Node fs.readSync(0, buf, 0, 1, 0) on stdin
                  from a pipe -> code ESPIPE, errno -29, syscall read,
                  message 'ESPIPE: invalid seek, read'.
     Unicode      b"\xff" and b"\x80" -> 'invalid start byte'; b"\xed\xa0\x80"
                  -> 'invalid continuation byte'; a lone b"\xc3" -> 'unexpected
                  end of data'. "한글".encode("cp949") is c7 d1 b1 db and
                  decoding it as utf-8 gives 'invalid continuation byte' at
                  position 0. The traceback names <frozen codecs> line 322 in
                  decode. b"\xef\xbb\xbf" decodes under utf-8 as a leading
                  U+FEFF and under utf-8-sig without it. errors="replace" gives
                  U+FFFD, errors="ignore" gives nothing.
     KeyError     {}["user_id"] -> KeyError('user_id'), str "'user_id'", args
                  ('user_id',); {}[42] -> KeyError(42), str '42';
                  os.environ["AUTOCAT_NOPE"] -> KeyError('AUTOCAT_NOPE');
                  json.loads("{}")["name"] -> KeyError('name'); a two-argument
                  KeyError("a","b") prints "('a', 'b')"; .get has no error.
     SQLITE       UNIQUE 1555 SQLITE_CONSTRAINT_PRIMARYKEY on a duplicate
                  INTEGER PRIMARY KEY, 2067 SQLITE_CONSTRAINT_UNIQUE on a
                  duplicate text column and on a two-column index ('u.a,
                  u.b'), 787 SQLITE_CONSTRAINT_FOREIGNKEY, 1299 NOT NULL,
                  275 CHECK — all sqlite3.IntegrityError, a DatabaseError.
                  INSERT OR IGNORE left total_changes at 1; INSERT OR REPLACE
                  raised total_changes to 3 and replaced the row;
                  in_transaction was still True after the IntegrityError.
     431          Node http.maxHeaderSize 16384: a single header value of
                  16349 bytes was answered 200, 16350 bytes answered
                  'HTTP/1.1 431 Request Header Fields Too Large' with
                  'Connection: close' and no body; 160 headers totalling about
                  15,890 bytes were answered 200. Python 3.12.16 http.server:
                  a 65,522-byte header value was answered 200, 65,529 bytes
                  answered 'HTTP/1.0 431 Line too long' with the body 'got
                  more than 65536 bytes when reading header line'. With a
                  'clientError' listener and no response written, Node emitted
                  HPE_HEADER_OVERFLOW 'Parse Error: Header overflow' with
                  bytesParsed 17041 and destroyed the socket.
   ===================================================================== */
"use strict";

const ERRORS13 = [
  {
    slug: "eexist-file-exists",
    code: "EEXIST",
    short: "File exists",
    eyebrow: "Error 111 · Filesystem",
    title: "EEXIST: File exists — the Path Already Has Something There",
    desc: "EEXIST is errno 17: the kernel refused to create a name that already exists. The mkdir, O_EXCL, symlink and rename calls measured, and when it is a feature.",
    keywords: "eexist, file exists, errno 17, mkdir file exists, eexist node, os.mkdir eexist python, open o_excl, fileexistserror, symlink file exists, createfile eexist",
    h1: "EEXIST — the name is already taken, and sometimes that is the lock",
    lede: "The line is FileExistsError: [Errno 17] File exists, or in Node EEXIST: file already exists, mkdir '/path'. Both say the same thing: a call that was asked to create a name found one already there. Measured in this container on 12 December 2026, six different calls produced that one errno — mkdir, an O_CREAT|O_EXCL open, symlink, link, makedirs and a directory rename — and one of them, the exclusive open, is the pattern that makes a lock file work at all.",
    definition: "EEXIST is the errno value 17 on Linux, raised when a syscall that had to create a new name finds that the name already exists: mkdir on an existing directory, open with O_CREAT|O_EXCL, symlink or link whose destination is taken, and a rename of a directory onto a non-empty one.",
    quick: {
      head: "Something already has that name — the syscall would not overwrite it",
      lines: [
        "<b>What you see:</b> Python <code>FileExistsError: [Errno 17] File exists</code>; Node <code>EEXIST: file already exists, mkdir '/path'</code> with <code>errno -17</code> and <code>syscall 'mkdir'</code>; a shell <code>mkdir: cannot create directory 'x': File exists</code> and exit 1.",
        "<b>Which call failed</b> is in the <code>syscall</code> field: <code>mkdir</code> is a directory that exists, <code>open</code> is an exclusive create, <code>symlink</code> or <code>link</code> is a destination already taken.",
        "<b>Usually the fix is to accept it:</b> <code>mkdir -p</code> twice exits 0 here, <code>os.makedirs(exist_ok=True)</code> returns without error, and a lock file that cannot be created means another worker holds the lock.",
        "<b>Do not delete first to make it pass</b> unless you know what is there: <code>os.unlink</code> on the existing path removes a file you may still need, and a check-then-create is a race that EEXIST was made to close."
      ]
    },
    sections: [
      {
        h2: "One errno, six syscalls",
        blocks: [
          { p: "EEXIST is not one operation failing. It is the kernel answering the same question — <i>this name is taken, do you still want me to create it?</i> — for every call that creates a name. Measured in this container with Python 3.12.16, the errno and the exception were identical for all six; the call that produced it is what tells you which fix applies." },
          { table: {
            head: ["Call, measured here", "What was in the way", "What the result means"],
            rows: [
              ["<code>os.mkdir(path)</code>", "a directory of that name already existed", "the directory you wanted is already there"],
              ["<code>os.mkdir(path_through_a_file)</code>", "the final component was a regular file", "the name belongs to a file, not a directory"],
              ["<code>os.open(path, O_CREAT|O_EXCL)</code>", "the file existed", "someone else created it, or you did on an earlier run"],
              ["<code>os.symlink(target, path)</code>", "the link path existed", "the old link is still there"],
              ["<code>os.link(src, src)</code>", "the destination was the source itself", "a hard link to itself is still a name that exists"],
              ["<code>os.rename(dir_a, dir_b)</code>", "dir_b was a non-empty directory", "the target cannot be replaced in one step"]
            ]
          } },
          { p: "Node reports the same errno with a negative sign and names the call: <code>code EEXIST</code>, <code>errno -17</code>, <code>syscall mkdir</code> for <code>fs.mkdirSync</code>, <code>syscall open</code> for <code>fs.writeFileSync(path, data, { flag: 'wx' })</code>, and <code>syscall symlink</code> for <code>fs.symlinkSync</code>. The negative sign is not a different number: libuv stores errno with the sign the C call returned, and prints the POSIX name beside it." }
        ]
      },
      {
        h2: "The one place EEXIST is the feature",
        blocks: [
          { p: "An exclusive create is the smallest lock a filesystem offers: the kernel checks that the name does not exist and creates it in one operation, so exactly one caller among any number of concurrent callers gets the file. Everyone else gets EEXIST, and EEXIST is the answer <i>you lost the race</i>, which is information, not a fault." },
          { ul: [
            "<b>Lock files.</b> <code>open(path, O_CREAT|O_EXCL|O_WRONLY)</code> succeeds for the winner and raises EEXIST for the loser; the loser waits instead of running the same job twice.",
            "<b>Temp files.</b> The same pattern with a random name, retried on EEXIST, is how a temporary file avoids a collision with another process rather than overwriting it.",
            "<b>Idempotent setup.</b> <code>mkdir -p</code> ran twice here and exited 0 both times, and <code>os.makedirs(d, exist_ok=True)</code> returned without raising, because both spellings treat EEXIST as the goal already met.",
            "<b>Marker files.</b> A migration that writes <code>done.marker</code> exclusively cannot run twice even if two deploy jobs overlap."
          ] },
          { note: "The distinction to keep: EEXIST from a create means <i>the name exists now</i>. It does not mean the file is complete, valid or even yours — a crashed process leaves its half-written lock file behind, which is why a lock needs an owner and a timeout, not just a name." }
        ]
      },
      {
        h2: "What the neighbours mean instead",
        blocks: [
          { p: "Three errnos sit beside EEXIST and each one changes the fix, so the number is worth reading rather than pattern-matching on the word <i>exists</i>." },
          { table: {
            head: ["Errno", "Measured trigger here", "What it says"],
            rows: [
              ["ENOENT 2", "<code>os.mkdir('/existing/missing/x')</code> with no parent", "a directory in the path does not exist — create it first, the last name is not the problem"],
              ["EISDIR 21", "<code>fs.copyFileSync(file, dir)</code> and <code>os.unlink(dir)</code>", "the path is a directory where a file operation was asked for"],
              ["ENOTDIR 20", "a path component that is a regular file", "a middle component is not a directory"],
              ["EEXIST 17", "the six calls in the table above", "the name is taken and the call would not replace it"]
            ]
          } },
          { p: "<code>ENOENT</code> and <code>ENOTDIR</code> have their own pages because their fixes are about the path, not about the name. The quickest way to tell them apart in a log is the <code>syscall</code> field and the path printed beside it: if the printed path ends in the component you were creating, it is EEXIST; if it points at a parent, it is ENOENT." }
        ]
      },
      {
        h2: "Fixes that hold under concurrency",
        blocks: [
          { ol: [
            "Decide what already-exists means for this call: success (a directory you wanted), contention (a lock you lost) or a stale leftover (a temp file you can adopt).",
            "For setup code, use <code>mkdir -p</code>, <code>os.makedirs(exist_ok=True)</code> or <code>fs.mkdirSync(path, { recursive: true })</code>, so a second run is a no-op rather than an exception.",
            "For locks, keep O_EXCL and treat EEXIST as <i>busy</i>: wait, back off, or exit — never delete the file to retry, because the file is holding someone else's claim.",
            "For temp names, generate a new random name and retry on EEXIST; a bounded retry of a few attempts is enough when the name space is wide.",
            "For a rename that returns EEXIST, remove or rename the target deliberately, then rename; the kernel will not merge two directories for you."
          ] },
          { p: "The one fix to avoid is a pre-check. <code>if not os.path.exists(p): open(p, 'x')</code> has a window between the check and the create, and two processes can both pass the check. The exclusive open closes that window because the kernel performs the test and the create together — and when it fails, it hands you EEXIST, which is exactly the answer you needed." }
        ]
      },
      {
        h2: "What EEXIST cannot tell you",
        blocks: [
          { p: "It cannot tell you who created the file, when, whether the writer finished, or whether the content is the one you expected. It cannot tell you if the name is a file or a directory — the errno for <code>mkdir</code> on a file and on a directory is the same 17, measured here on both. And it cannot tell you whether a retry will succeed; if the name is still there, the same call returns the same errno." },
          { p: "It also says nothing about durability. A create that returned success on one machine may not be visible to another for a moment on a network filesystem, so two hosts can both believe they created the same lock file. If the lock must hold across hosts, the filesystem's own locking or a database row is the mechanism, not a name." },
          { fine: "Measured on 12 December 2026 in this container: Linux 6.12.118 on virtiofs, Python 3.12.16, Node v22.14.0, bash 5.2.37, uid 1000, on a fresh temporary directory per call." }
        ]
      }
    ],
    fix: {
      name: "Fix EEXIST in five steps",
      intro: "Read the syscall field first, then decide whether the existing name is the goal, a competitor, or a leftover.",
      steps: [
        ["Read the syscall and the path", "In Node the message names the call (mkdir, open, symlink); in Python the traceback shows the line. The path tells you whether the last component or a parent is involved."],
        ["Choose the meaning of already exists", "Setup code wants success, a lock wants contention, a temp file wants a new name. The same errno needs a different answer in each case."],
        ["Make the operation idempotent where you can", "mkdir -p, os.makedirs(exist_ok=True) and fs.mkdirSync with recursive: true all turn a second run into a no-op, measured at exit 0 here."],
        ["Keep O_EXCL for locks and treat EEXIST as busy", "Wait and retry with a timeout, or exit cleanly. Deleting the lock file to get past the error hands the job to two processes at once."],
        ["Never pre-check and then create", "The gap between the check and the create is a race. Let the exclusive create decide, and let EEXIST carry the answer back."]
      ]
    },
    tools: [
      ["Regex tester", "Pull every EEXIST line out of a log with the syscall and the path kept together.", "/dev/regex-tester.html"],
      ["Diff checker", "Compare two directory listings to see which name the second run found already there.", "/dev/diff-checker.html"],
      ["JSON formatter", "Read the config that names the output path, with the real string rather than a guess.", "/dev/json-formatter.html"],
      ["Timestamp converter", "Put the create attempt and the other process's log on one clock to see who was first.", "/dev/timestamp-converter.html"]
    ],
    faq: [
      ["What does EEXIST mean?", "It is errno 17 on Linux: a call that had to create a new name found one already there. Measured here, os.mkdir on an existing directory, os.open with O_CREAT|O_EXCL, os.symlink, os.link and os.rename onto a non-empty directory all raised it, and Node reported the same errno as -17 with the syscall named."],
      ["Why does mkdir say File exists when the directory is empty?", "Because the name is what exists, not the content. The directory is there, so the kernel will not create it again; whether it holds anything is a separate question that mkdir never asks. Use mkdir -p or exist_ok=True when an existing directory is fine."],
      ["Is it safe to delete the file and retry?", "Only if you know what the file is. For a lock file the answer is no: the file is another process's claim, and deleting it lets two workers run at once. For a temp file you own, a new random name is safer than deleting a name you did not create."],
      ["Does EEXIST mean the write failed?", "For an exclusive create, yes — nothing was written, because the open itself was refused. For a create that succeeded and a later write that failed, you would see a different errno, so EEXIST always means the name was the problem, not the data."]
    ],
    related: ["enoent-no-such-file-or-directory", "enotdir-not-a-directory", "eacces-permission-denied"]
  },

  {
    slug: "eacces-permission-denied",
    code: "EACCES",
    short: "Permission denied",
    eyebrow: "Error 112 · Filesystem",
    title: "EACCES: Permission denied — Which Bit Refused You",
    desc: "EACCES is errno 13: the mode bits refused the operation. The file, directory and exec cases measured here, why stat and unlink still work, and EACCES versus EPERM.",
    keywords: "eacces, permission denied, errno 13, permissionerror python, eacces node, chmod 000, operation not permitted, eperm vs eacces, cat permission denied, docker permission denied",
    h1: "EACCES — the mode bits answered no, before anything else ran",
    lede: "Permission denied is the message, and the mode bits are the cause: the kernel compared the caller's uid and gids against the file's nine permission bits and refused. Measured in this container, the same errno 13 came from opening a 0000 file, writing to it, creating a file inside a 0500 directory and executing a 0644 script — while stat on that same 0000 file succeeded and unlink of it succeeded too, which is the part people usually get wrong.",
    definition: "EACCES is errno 13 on Linux, reported as Permission denied: the process asked for an access its credentials do not allow under the file's mode bits, its ACLs or the read-only flag of a mount, and the kernel refused before the operation had any effect.",
    quick: {
      head: "The permission bits said no — and the file is probably not the whole story",
      lines: [
        "<b>What you see:</b> Python <code>PermissionError: [Errno 13] Permission denied</code>; Node <code>EACCES: permission denied, open '/path'</code> with <code>errno -13</code>; the shell prints <code>cat: file: Permission denied</code>.",
        "<b>Three permissions, not one:</b> reading needs <code>r</code> on the file, creating a name inside a directory needs <code>w</code> and <code>x</code> on the directory, and running a script needs <code>x</code> on the file.",
        "<b>The directory is often the culprit:</b> a 0500 directory refused a create here with errno 13 even though the file being created did not exist.",
        "<b>EACCES is not EPERM:</b> measured here, a raw socket and a chown to uid 0 returned errno 1 Operation not permitted — a capability refusal, not a mode-bit one."
      ]
    },
    sections: [
      {
        h2: "The check happens before the operation",
        blocks: [
          { p: "Every file operation starts with a permission check on the inode (and on every directory in the path), and a refusal happens before any data moves. That is why the error is so clean: nothing was read, nothing was written, nothing was deleted. Measured here, writing to a 0000 file raised errno 13 at the open, and the file's size did not change — the refusal is at the door." },
          { ul: [
            "<b>Owner, group, other.</b> The kernel picks exactly one of the three sets of bits, by uid first, then by the file's group, then the last set. A file owned by you with mode 0000 is refused to you, measured here as errno 13.",
            "<b>The path, not just the file.</b> Each directory in the path needs <code>x</code> to be traversed. A component without it gives EACCES on a file that is itself perfectly readable.",
            "<b>The directory for creates and deletes.</b> Creating, renaming or unlinking a name needs <code>w</code> and <code>x</code> on the containing directory — which is why unlinking a 0000 file from a writable directory succeeded here.",
            "<b>The mount.</b> A read-only mount refuses the write as EROFS before any bit is consulted, and a filesystem mounted with different uid mapping can refuse a file you thought you owned."
          ] }
        ]
      },
      {
        h2: "What the measured cases look like",
        blocks: [
          { table: {
            head: ["Operation, measured here", "State", "Result"],
            rows: [
              ["<code>open(path)</code> for read", "file 0000, owned by the caller", "errno 13 Permission denied"],
              ["<code>open(path, 'w')</code>", "the same file", "errno 13, size unchanged"],
              ["create a new file inside a directory", "directory 0500 (r-x)", "errno 13"],
              ["<code>os.execv(script)</code>", "script 0644 (no x bit)", "errno 13"],
              ["<code>os.stat(path)</code>", "the same 0000 file", "succeeded, mode 0o100000, size 1"],
              ["<code>os.unlink(path)</code>", "the same file, writable directory", "succeeded"],
              ["<code>os.access(path, R_OK)</code>", "the same file", "False"],
              ["<code>ls -l</code> and <code>cat</code>", "the same file", "<code>----------</code> and <code>Permission denied</code>"]
            ]
          } },
          { p: "Two rows are the ones to remember. <code>stat</code> worked on a file that could not be opened, so a tool that only stats a path will report it as present and healthy while every read fails. And <code>unlink</code> worked, because deleting a name is an operation on the directory; a user who can write the directory can remove a file they cannot read. That is why a permission audit has to test the operation, not the existence." },
          { p: "Node's message puts the syscall in the text as well as in the field: <code>EACCES: permission denied, open '/path'</code> with <code>syscall 'open'</code>. A <code>readdir</code> on a directory without <code>r</code> reports the same errno with a different syscall, which is the clue that the directory is the problem rather than the files inside it." }
        ]
      },
      {
        h2: "EACCES and EPERM are not the same refusal",
        blocks: [
          { p: "Both say <i>no</i>, and they come from different checks. EACCES is the permission check: the credentials are known, the bits are compared, the answer is no. EPERM is the capability or ownership check: the operation itself is restricted to something the process does not have, regardless of the bits on the object." },
          { table: {
            head: ["Measured here", "Errno", "Why that one"],
            rows: [
              ["<code>socket(AF_INET, SOCK_RAW, IPPROTO_ICMP)</code>", "1 EPERM", "raw sockets need CAP_NET_RAW"],
              ["<code>os.chown(path, 0, 0)</code> as uid 1000", "1 EPERM", "changing the owner needs CAP_CHOWN"],
              ["opening a 0000 file you own", "13 EACCES", "the mode bits refuse the access"],
              ["creating in a 0500 directory", "13 EACCES", "the directory's bits refuse the create"]
            ]
          } },
          { p: "The distinction matters because the fixes differ. A chmod or chown by the right user fixes EACCES on your own files; nothing you chmod makes a raw socket available to an unprivileged process, and nothing you own makes a chown to another uid legal without privilege. Reading the errno first saves a round of guessing." },
          { note: "Running as root is not the general fix for EACCES, and it hides the real one: the next process that runs unprivileged meets the same wall, and now with files owned by the wrong user. Fix the ownership and the bits, then drop the privilege again." }
        ]
      },
      {
        h2: "Where the mismatch comes from in practice",
        blocks: [
          { ul: [
            "<b>A file written by another container user.</b> The file exists on a mounted volume and is owned by a uid the current process does not have; the mode can look generous and still refuse, because <i>other</i> is not where the process lands.",
            "<b>A checkout or archive that did not keep the bits.</b> A script restored without its executable bit gives EACCES on exec, not ENOENT, and the file is right there when you look.",
            "<b>A home directory with the wrong mode.</b> A home at 0755 lets others traverse; a home at 0700 that belongs to a different user refuses the whole path, including files inside it that are world-readable.",
            "<b>umask at creation time.</b> A file created by a service with a restrictive umask is born without the bits the next process needs, and the permission error appears later, far from the line that created it.",
            "<b>A read-only mount.</b> The write is refused before the bits are read, and the errno is EROFS 30 rather than 13 — a different page, and a different fix."
          ] },
          { p: "The fastest way to see which one you have is to ask the process what it thinks: <code>id</code> for the uid and gids, <code>ls -l</code> on the file and on every directory above it, and <code>os.access</code> or a real open to test the operation. Measured here, <code>os.access(path, R_OK)</code> returned False on the 0000 file, which is a cheaper probe than reading the file and catching the exception." }
        ]
      },
      {
        h2: "What EACCES cannot tell you",
        blocks: [
          { p: "It cannot tell you which of the three bit sets refused, which directory in the path blocked the walk, or which uid the process was actually running as. It also cannot tell you whether the file would have been readable a moment later: an ACL change, a mount change or a container restart can move the answer without the file changing at all." },
          { p: "And it says nothing about intent or safety. A 0000 file is not protected from deletion by the directory's owner, and a 0644 secret is readable by every user on the host. The errno describes one refused call; the policy behind the bits is a separate thing to decide." },
          { fine: "Measured on 12 December 2026 in this container: Linux 6.12.118, Python 3.12.16, Node v22.14.0, uid 1000, with files created in a fresh temporary directory and chmod applied before each call." }
        ]
      }
    ],
    fix: {
      name: "Fix Permission denied in five steps",
      intro: "Find out which object's bits refused the operation — the file, a directory above it, or a capability — before changing anything.",
      steps: [
        ["Read the errno and the syscall", "13 EACCES is a mode-bit refusal; 1 EPERM is a capability refusal; 30 EROFS is a read-only mount. The syscall field names the operation that was refused."],
        ["Check the identity the process runs as", "id shows the uid and gids. A container often runs as a different uid than the host user who owns the files, and that alone explains most reports."],
        ["Walk the path from the root down", "Every directory in the path needs x to be traversed, and the containing directory needs w and x for a create or delete. The failing object is often three levels up."],
        ["Fix ownership and bits, not privileges", "chown the files to the uid the service runs as, and chmod what the operation needs: r for read, x for exec or traversal, w and x on the directory for create."],
        ["Test the operation, not the path", "A stat can succeed on a file that cannot be opened. Run the real open, exec or create as the same user, and only then declare it fixed."]
      ]
    },
    tools: [
      ["Regex tester", "Pull every Permission denied line out of a log with its path and syscall kept together.", "/dev/regex-tester.html"],
      ["Diff checker", "Compare two permission listings from two hosts to see where the bits diverged.", "/dev/diff-checker.html"],
      ["JSON formatter", "Read the service config that sets the user, the volume path and the umask.", "/dev/json-formatter.html"],
      ["Timestamp converter", "Line up the deployment that changed ownership with the first refusal in the log.", "/dev/timestamp-converter.html"]
    ],
    faq: [
      ["What does EACCES mean?", "It is errno 13, Permission denied: the kernel compared the process's uid and gids against the file's mode bits and refused the operation before it happened. Measured here, opening or writing a 0000 file you own, creating a file in a 0500 directory and executing a 0644 script all returned errno 13."],
      ["Why can I stat and delete a file I cannot read?", "Because those are different operations. stat reads metadata and needs execute permission on the directories in the path; unlink changes a name in the directory and needs write permission on that directory, not on the file. Measured here, both succeeded on a 0000 file in a writable directory."],
      ["What is the difference between EACCES and EPERM?", "EACCES is the permission check on an object: the bits say no. EPERM is a capability or ownership restriction that no mode bits can grant. Measured here, a raw socket and a chown to uid 0 returned EPERM 1 even though the process owned the file it was trying to chown."],
      ["Does root always bypass Permission denied?", "Root is not stopped by the mode bits, but it is still stopped by a read-only mount, an immutable attribute and some security modules, and the errno in those cases is not 13. Running the service as root to get past EACCES leaves the next unprivileged process with the same problem."]
    ],
    related: ["erofs-read-only-file-system", "eexist-file-exists", "enametoolong-file-name-too-long"]
  },

  {
    slug: "esrch-no-such-process",
    code: "ESRCH",
    short: "No such process",
    eyebrow: "Error 113 · Processes",
    title: "ESRCH: No such process — the PID Was Already Gone",
    desc: "ESRCH is errno 3: the process id you signalled no longer exists. The kill, pidfd and waitpid results measured here, why a zombie still answers, and the race behind it.",
    keywords: "esrch, no such process, errno 3, kill no such process, processlookuperror, esrch node, waitpid echild, zombie process kill, pidfd_open esrch, kill 0",
    h1: "ESRCH — the process id pointed at nothing",
    lede: "No such process is the clearest error in the table and still surprises people, because the process was there a moment ago. Measured in this container, os.kill(999999, 0) raised errno 3, os.pidfd_open on the same id raised 3, and os.waitpid raised a different number entirely (ECHILD 10) — while a zombie child answered kill 0 happily until it was reaped, and then raised ESRCH like any other dead pid.",
    definition: "ESRCH is errno 3 on Linux, reported as No such process: a process-directed call named a pid that does not exist at the moment the kernel looked it up, because it has exited, been reaped, or never existed.",
    quick: {
      head: "The pid was valid when you read it and gone when you used it",
      lines: [
        "<b>What you see:</b> Python <code>ProcessLookupError: [Errno 3] No such process</code>; Node <code>ESRCH</code> with <code>errno -3</code> and the message <code>kill ESRCH</code>; a shell <code>kill: No such process</code> with exit 1.",
        "<b>It is not always a bug:</b> a supervisor that finds its child already gone gets ESRCH, and that is the correct answer — the state it wanted is the state it has.",
        "<b>A zombie still answers:</b> measured here, a child in state Z responded to <code>kill -0</code>; ESRCH arrived only after <code>waitpid</code> reaped it.",
        "<b>Different calls, different numbers:</b> <code>kill</code> and <code>pidfd_open</code> give ESRCH 3, while <code>waitpid</code> on the same pid gives ECHILD 10 — the child is not yours to wait for any more."
      ]
    },
    sections: [
      {
        h2: "What the kernel looks up",
        blocks: [
          { p: "A pid is an index into the kernel's process table, and the table reuses indices. When a call names a pid, the kernel looks it up, checks that the caller may act on it, and then acts. If the lookup finds nothing, the answer is ESRCH; if the lookup finds something but the caller lacks the right, the answer is EPERM 1 instead — measured here as EPERM for <code>kill(1, 0)</code> from uid 1000 and ESRCH for <code>kill(999999, 0)</code>." },
          { table: {
            head: ["Call, measured here", "Pid state", "Result"],
            rows: [
              ["<code>os.kill(999999, 0)</code>", "never existed (pid_max is 32768)", "errno 3 ESRCH, ProcessLookupError"],
              ["<code>os.pidfd_open(999999)</code>", "never existed", "errno 3 ESRCH"],
              ["<code>os.waitpid(999999, 0)</code>", "not a child of this process", "errno 10 ECHILD"],
              ["<code>process.kill(1, 0)</code> in Node", "exists, not ours", "EPERM, message <code>kill EPERM</code>"],
              ["<code>kill -0</code> on a zombie child", "exited, not reaped", "success"],
              ["<code>kill -0</code> after <code>waitpid</code>", "reaped", "errno 3 ESRCH"],
              ["<code>waitpid</code> after <code>waitpid</code>", "reaped", "errno 10 ECHILD"]
            ]
          } },
          { p: "The zombie row is the one that explains most confusion. A process that has exited but whose parent has not collected its status still occupies a pid, so signalling it is legal and <code>kill -0</code> reports success. Only after the parent calls <code>waitpid</code> does the pid disappear — and then a check that succeeded a second ago returns ESRCH." }
        ]
      },
      {
        h2: "The check-then-signal race",
        blocks: [
          { p: "Almost every report of this error is a race with a name on it: the code reads a pid from a file, a database row or a supervisor's state, checks that it is alive, and then signals it. Between the check and the signal the process may exit — and a pid is reusable, so the signal may also land on a completely different process that was given the same number." },
          { ol: [
            "Read the pid from where it is stored.",
            "Call <code>kill(pid, 0)</code> to test existence — this is the step that usually returns ESRCH.",
            "Do some work: build a command, wait for a lock, log the decision.",
            "Call <code>kill(pid, SIGTERM)</code> — and by now the pid may be gone or reused."
          ] },
          { p: "The fix is not a longer check. A pidfd, opened with <code>os.pidfd_open</code> or the equivalent, is a handle to that specific process rather than to the number: signalling through it cannot reach a process that reused the pid, and the ESRCH from <code>pidfd_open</code> itself is a clean answer that the process is already gone. Measured here, <code>pidfd_open(999999)</code> raised ESRCH 3, the same number as <code>kill</code>, from a call that cannot be confused by reuse." },
          { note: "A pid file is a name, and names get reused. If a service writes its pid to a file, the file also needs the process start time or a random token in it, so the reader can tell <i>my process</i> from <i>some process with the same number</i>." }
        ]
      },
      {
        h2: "When ESRCH is the right answer",
        blocks: [
          { p: "Supervisors, shutdown scripts and cleanup jobs ask about processes that are allowed to be gone. Treating ESRCH as a failure turns a normal shutdown into a red alert, and worse, into a retry loop that keeps asking about a pid that will never come back." },
          { ul: [
            "<b>Stop a service:</b> ESRCH means it already stopped; the desired state is reached.",
            "<b>Reap a child:</b> a parent that waits twice gets ECHILD 10, not ESRCH — the child is reaped, so it is no longer a child either.",
            "<b>Clean up a pid file:</b> ESRCH is the signal to delete the file, with the start-time check above to be sure the file is not describing a new process.",
            "<b>Health checks:</b> an ESRCH from a liveness probe is the answer <i>not running</i>, which is different from <i>could not ask</i> — an EPERM or a timeout must not be collapsed into the same branch."
          ] },
          { p: "The distinction that keeps supervisors honest is between <i>gone</i> and <i>unknown</i>. ESRCH is gone. EPERM means a process exists but is not yours to signal, and a timeout means the answer never came. A retry policy that treats all three the same either kills a live process or waits forever on a dead one." }
        ]
      },
      {
        h2: "In containers and across namespaces",
        blocks: [
          { p: "Inside a container the pid you see may be a pid in a different namespace than the one the host uses, and a process that the host calls 4242 can be pid 7 inside. A signal sent with the wrong namespace's number reaches nothing, and the errno is ESRCH — correct, and completely uninformative about the process the operator meant." },
          { p: "Container runtimes also reap aggressively: pid 1 in a container that exits takes its children with it, so a supervisor inside the container can see a whole group of pids vanish at once and get ESRCH for each. Measured here, <code>pid_max</code> reads 32768, so reuse is not rare on a busy host: 32,768 numbers are cycled by every process the machine starts." },
          { p: "One more case worth naming: a pid read from an old log. The log line is honest, the pid was real, and the process ended hours ago. ESRCH is the only sensible answer, and the interesting question is why a job was still trying to signal it." }
        ]
      },
      {
        h2: "What ESRCH cannot tell you",
        blocks: [
          { p: "It cannot tell you when the process exited, how it exited, or whether it ever existed. It cannot tell you whether the pid has been reused — that is the dangerous case, and ESRCH is the safe side of it: the call that returns ESRCH definitely did nothing. And it cannot tell you whether the process is a zombie: a zombie answers, so ESRCH means the parent has already collected it or the process never was." },
          { p: "It also cannot tell you whether your signal would have been permitted. That check comes after the lookup, so a live process owned by another user gives EPERM, not ESRCH. A log that shows ESRCH therefore says one thing only: at the moment of the call, the number pointed at nothing." },
          { fine: "Measured on 12 December 2026 in this container: Linux 6.12.118, Python 3.12.16, Node v22.14.0, bash 5.2.37, uid 1000, with a child process spawned and reaped to produce the zombie rows." }
        ]
      }
    ],
    fix: {
      name: "Handle No such process in five steps",
      intro: "Decide whether the pid should have existed, then make the answer safe instead of retrying a number that may be reused.",
      steps: [
        ["Read which call returned it", "kill and pidfd_open give ESRCH 3; waitpid gives ECHILD 10 for a pid that is not your child. The call tells you what the process relationship was."],
        ["Decide whether gone is success", "For a stop or cleanup path, ESRCH is the desired end state. Treat it as success and delete the stale pid file rather than reporting a failure."],
        ["Replace the check with a handle", "A pidfd names the process, not the number, so it cannot signal a reused pid. Use pidfd_open where the platform offers it and treat its ESRCH as already gone."],
        ["Make pid files self-verifying", "Store the process start time or a random token beside the pid, and compare it before signalling, so a reused number is detected instead of trusted."],
        ["Keep gone, unknown and forbidden apart", "ESRCH is gone, EPERM is not yours, a timeout is unknown. Collapsing them into one retry branch is how a supervisor ends up signalling the wrong process."]
      ]
    },
    tools: [
      ["Cron parser", "See whether the job that signals the pid is running after the process it expects has already ended.", "/dev/cron-parser.html"],
      ["Timestamp converter", "Put the process exit and the signal attempt on one clock to measure the gap.", "/dev/timestamp-converter.html"],
      ["Regex tester", "Pull every No such process line out of a supervisor log with the pid and the time kept together.", "/dev/regex-tester.html"],
      ["JSON formatter", "Read the supervisor's state file and see which pid it stored and when.", "/dev/json-formatter.html"]
    ],
    faq: [
      ["What does ESRCH mean?", "It is errno 3, No such process: the pid named by the call does not exist at that moment. Measured here, os.kill(999999, 0) and os.pidfd_open(999999) both raised errno 3, while os.waitpid on the same pid raised ECHILD 10 because it is not a child of the caller."],
      ["Why does kill say No such process for a process I just started?", "Because the process already exited. A fork that fails early, a command that is not found, or a crash before it writes its pid all leave the parent holding a number that no longer exists, and the first signal after that returns ESRCH."],
      ["Does a zombie process count as existing?", "Yes. Measured here, a child in state Z answered kill -0 until its parent reaped it with waitpid; only afterwards did the same pid raise ESRCH. A zombie holds a pid and no resources, so existence and usefulness are different questions."],
      ["Can ESRCH mean the wrong process was signalled?", "No — that is what ESRCH prevents. The dangerous case is the opposite: a pid that was reused, where the signal reaches a different process and no error is reported. A pidfd removes that risk; a pid number alone cannot."]
    ],
    related: ["epipe-broken-pipe", "espipe-illegal-seek", "etimedout"]
  },

  {
    slug: "efbig-file-too-large",
    code: "EFBIG",
    short: "File too large",
    eyebrow: "Error 114 · Resource limits",
    title: "EFBIG: File too large — the Limit Is the Process, Not the Disk",
    desc: "EFBIG is errno 27: a write went past the process file-size limit, not past the disk. The 4096-byte limit measured here, the partial write it leaves, and EFBIG versus ENOSPC.",
    keywords: "efbig, file too large, errno 27, ulimit -f, rlimit_fsize, sigxfsz, write efbig, file size limit exceeded, node efbig, truncate write limit",
    h1: "EFBIG — the file hit a limit that has nothing to do with free space",
    lede: "File too large sounds like a full disk and is almost never one. Measured in this container with the process file-size limit set to 4096 bytes, a write of 4096 bytes succeeded, the next write raised errno 27, and the file was left at exactly 4096 bytes with plenty of space on the volume. The limit belongs to the process, comes from a ulimit or a service unit, and is invisible in df.",
    definition: "EFBIG is errno 27 on Linux, reported as File too large: a write would have made a file larger than the process's RLIMIT_FSIZE limit, so the kernel accepted only the bytes up to the limit and refused the rest.",
    quick: {
      head: "The process's file-size limit stopped the write — the disk is fine",
      lines: [
        "<b>What you see:</b> Python <code>OSError: [Errno 27] File too large</code>; Node <code>EFBIG: file too large, write</code> with <code>errno -27</code> and <code>syscall 'write'</code>; a C program may instead be killed by SIGXFSZ.",
        "<b>The file is not empty:</b> measured here with the limit at 4096, the first 4096 bytes landed and the file stayed at that size, so a retry at the same path continues to fail while the data looks half-written.",
        "<b>Find the limit:</b> <code>ulimit -f</code> reports it in 512-byte blocks — 1048576 here, which is 512 MiB — and a service unit or a container can set a different value.",
        "<b>It is not ENOSPC:</b> a full filesystem returns errno 28 and comes from the volume; EFBIG comes from the process and follows it to any volume."
      ]
    },
    sections: [
      {
        h2: "Two limits that look the same from the code",
        blocks: [
          { p: "A write can fail for lack of room in two completely different places: the filesystem has no blocks left (ENOSPC 28), or the process is not allowed to make this particular file any larger (EFBIG 27). The second one travels with the process. Copy the same program to a volume with terabytes free and it still fails at the same byte count." },
          { p: "The limit is RLIMIT_FSIZE, a per-process resource limit. It applies to each file the process writes, not to the total it writes across files, and it is inherited across fork and exec — so a shell that sets it hands it to every program it starts." },
          { table: {
            head: ["Measured here", "Setup", "Result"],
            rows: [
              ["<code>os.write</code> of 4096 bytes", "RLIMIT_FSIZE 4096", "succeeded, file at 4096 bytes"],
              ["the next <code>os.write</code>", "the same limit", "errno 27 File too large"],
              ["<code>fs.writeFileSync</code> of 65536 bytes in Node", "<code>ulimit -f 8</code>", "EFBIG -27, syscall write, file left at 4096"],
              ["<code>os.write</code> past the limit with SIGXFSZ ignored", "Python 3.12.16 default", "an exception, not a signal"],
              ["<code>ulimit -f</code> with nothing set", "this container", "1048576 blocks, 512 MiB"]
            ]
          } },
          { p: "Node's message marks the cause in one word more than Python's: <code>EFBIG: file too large, write</code> names the syscall. That matters because <code>open</code> with O_TRUNC, <code>ftruncate</code> to a size beyond the limit, and <code>write</code> past it all end in related ways but from different calls, and only the syscall field tells you which one to change." }
        ]
      },
      {
        h2: "The partial write nobody expects",
        blocks: [
          { p: "A write that hits the limit is not all-or-nothing. The kernel writes what fits and reports either a short count or, on the next call, EFBIG. Measured here, the first 4096 bytes were on disk and the following write raised errno 27, so the file on disk was a valid prefix of the intended file — the most dangerous kind of half-written output, because it parses." },
          { ul: [
            "<b>Half a JSON document</b> can look like a truncated response to a reader that does not check the closing brace.",
            "<b>Half a CSV row</b> shifts every column after it, and the import succeeds with wrong values.",
            "<b>Half a log line</b> is harmless, which is why a log file is where this limit most often shows up unnoticed.",
            "<b>Half a database dump</b> restores without complaint and loses the tables after the cut."
          ] },
          { p: "The practical rule is to treat a short write as an error even when the count looks plausible: compare the bytes written with the bytes intended, and only report success when they match. A writer that loops until everything is written will meet EFBIG on the next iteration, which is the error you actually want to see." }
        ]
      },
      {
        h2: "SIGXFSZ, and why Python gets an exception",
        blocks: [
          { p: "The kernel's first response to a write past the limit is to send SIGXFSZ. A C program with the default disposition is killed by that signal, and the shell reports it as <code>File size limit exceeded</code> or a core dump — no errno ever reaches the program's own error handling. If the program ignores the signal, the write returns EFBIG instead, and the program gets a chance to handle it." },
          { p: "Python 3.12.16 in this container starts with SIGXFSZ already ignored: <code>signal.getsignal(signal.SIGXFSZ)</code> returns 1, SIG_IGN. That is why the measurement here produced a normal traceback rather than a killed interpreter. Node behaves the same way in practice, because libuv sets up the process so a write error surfaces as an errno on the call." },
          { note: "The signal explains a whole class of reports: a program that dies with no message and no traceback at the same byte count every time, on a host where df shows free space. Check the unit's file-size limit before checking the disk." }
        ]
      },
      {
        h2: "Where the limit is set",
        blocks: [
          { ul: [
            "<b>A shell session.</b> <code>ulimit -f 8</code> sets 8 blocks of 512 bytes, which is the 4096 bytes used in this measurement; the value is inherited by everything started from that shell.",
            "<b>A service unit.</b> systemd units carry LimitFSIZE, and a value set there applies to the service and not to the operator's shell, which is why the same command works by hand and fails under the unit.",
            "<b>A container.</b> The runtime can set the limit for the container process, and the value is inherited by every process inside it.",
            "<b>A parent process.</b> A program that lowers its own limit before dropping privileges passes the lower value to its children, and the child that writes the file reports the failure."
          ] },
          { p: "The value is per file, so a process with a 512 MiB limit can write a thousand 512 MiB files. That is why the error is often seen on one large output — a dump, an archive, a database snapshot — while everything else the same process writes works normally. The fix is to find the setting that applies to that process and either raise it or make the output smaller." }
        ]
      },
      {
        h2: "What EFBIG cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the bytes already written are correct, how much of the intended output exists, or whether the reader on the other end has already consumed the partial file. It also cannot tell you that the volume is healthy: EFBIG says nothing about free space at all, and a disk that is genuinely full reports 28 instead." },
          { p: "And it cannot tell you whether raising the limit is safe. A limit that a process hits is sometimes a deliberate guard against a runaway file, and moving it to unlimited turns a failed job into a full disk that takes the whole host down. Raising it is a decision about what the process is allowed to do, not a fix for the error by itself." },
          { fine: "Measured on 12 December 2026 in this container: Linux 6.12.118, Python 3.12.16 with resource.setrlimit(RLIMIT_FSIZE, (4096, 4096)), Node v22.14.0 under ulimit -f 8, on virtiofs and tmpfs volumes with free space." }
        ]
      }
    ],
    fix: {
      name: "Fix File too large in five steps",
      intro: "Confirm that the limit, not the disk, is what stopped the write, then decide whether to raise it or write less.",
      steps: [
        ["Check free space and the limit separately", "df shows the volume; ulimit -f shows the process limit in 512-byte blocks. A volume with space and a small limit is this error."],
        ["Find where the limit is set", "The shell, a systemd LimitFSIZE, a container setting or a parent process. The value follows the process tree, so the nearest setting is the one that applies."],
        ["Look at what the file got", "A partial file is a valid prefix, not a corrupt mess. Compare its size with the size you intended before anything reads it."],
        ["Raise the limit only with a reason", "Set a value that the largest legitimate output needs, and keep a bound: removing the limit turns a failed job into a full disk."],
        ["Or write less at a time", "Split the output, rotate it, or stream it instead of building one file. A process that never writes a file larger than the limit never meets it."]
      ]
    },
    tools: [
      ["Unit converter", "Turn a limit in blocks into bytes and MiB, so ulimit -f and the file size are in the same unit.", "/dev/unit-converter.html"],
      ["Word counter", "Count the bytes in the partial output to see exactly where the write stopped.", "/dev/word-counter.html"],
      ["Timestamp converter", "Match the moment the write failed with the deploy that changed the service limit.", "/dev/timestamp-converter.html"],
      ["Regex tester", "Pull every File too large line out of a log with its size and path kept together.", "/dev/regex-tester.html"]
    ],
    faq: [
      ["What does EFBIG mean?", "It is errno 27, File too large: a write would have made a file bigger than the process's RLIMIT_FSIZE limit. Measured here with the limit at 4096 bytes, the first 4096 bytes were written and the next write raised errno 27 while the volume had plenty of free space."],
      ["Why does my program die with no error message instead?", "Because the default response to a write past the limit is SIGXFSZ, not an errno. A C program with the default handler is killed by that signal before it can report anything; Python already ignores it, which is why Python shows an exception instead."],
      ["Is EFBIG the same as a full disk?", "No. A full filesystem returns ENOSPC 28 and the limit follows the volume; EFBIG 27 follows the process and appears on any volume. The fix for one is space, and for the other a limit or a smaller output."],
      ["Does the failed write lose the data before it?", "No. Measured here, the file kept the 4096 bytes written before the limit, so the output is a valid prefix. That is more dangerous than an empty file, because a reader that does not check the end may accept it."]
    ],
    related: ["enospc-no-space-left-on-device", "emfile-too-many-open-files", "espipe-illegal-seek"]
  },

  {
    slug: "espipe-illegal-seek",
    code: "ESPIPE",
    short: "Illegal seek",
    eyebrow: "Error 115 · Pipes",
    title: "ESPIPE: Illegal seek — a Pipe Has No Offset to Seek",
    desc: "ESPIPE is errno 29: lseek or pread on a pipe, FIFO or socket that has no file offset. The measured calls, the Node wording, and what to do instead of seeking.",
    keywords: "espipe, illegal seek, errno 29, lseek pipe, pread pipe, fs.readsync espipe, seek on fifo, invalid seek node, pipe has no offset, rewind pipe",
    h1: "ESPIPE — you asked a stream for a position it does not have",
    lede: "A pipe carries bytes in order and forgets them; there is no offset to move, so lseek has nothing to do. Measured in this container, os.lseek on a pipe read end, on a unix socket and on a FIFO all raised errno 29 Illegal seek, and os.pread on the same pipe raised it too — while the identical lseek on a regular file returned the offset without complaint. Node reports the same number with a wording of its own: ESPIPE: invalid seek, read.",
    definition: "ESPIPE is errno 29 on Linux, reported as Illegal seek: a seek or a positioned read was asked of an object with no file offset — a pipe, a FIFO, a socket or a character device that does not support seeking.",
    quick: {
      head: "The object is a stream, so there is no offset to move",
      lines: [
        "<b>What you see:</b> Python <code>OSError: [Errno 29] Illegal seek</code>; Node <code>ESPIPE: invalid seek, read</code> with <code>errno -29</code> and <code>syscall 'read'</code>; a C program gets -1 and errno 29.",
        "<b>Which calls raise it:</b> <code>lseek</code>, <code>pread</code>, and a read that passes an explicit position — measured here on a pipe read end, a FIFO and a unix socket.",
        "<b>Reads without a position work:</b> a pipe delivers bytes in order, once, and the only position is <i>next</i>.",
        "<b>The fix is a different design:</b> buffer what you need, spool it to a temporary file, or split the stream — seeking is not available and cannot be added."
      ]
    },
    sections: [
      {
        h2: "Why a pipe cannot seek",
        blocks: [
          { p: "A regular file is a collection of bytes with a current position, and the kernel can move that position anywhere because the data stays. A pipe is a kernel buffer between a writer and a reader: bytes are appended at one end, removed at the other, and forgotten once read. There is no byte zero to return to, so the call that would move a position has nothing to move." },
          { table: {
            head: ["Call, measured here", "Object", "Result"],
            rows: [
              ["<code>os.lseek(fd, 0, SEEK_SET)</code>", "pipe read end", "errno 29 Illegal seek"],
              ["<code>os.lseek(fd, 0, SEEK_END)</code>", "pipe read end", "errno 29"],
              ["<code>os.pread(fd, 3, 0)</code>", "pipe read end", "errno 29"],
              ["<code>os.lseek(fd, 0, SEEK_SET)</code>", "unix socket fd", "errno 29"],
              ["<code>os.lseek(fd, 0, SEEK_SET)</code>", "FIFO opened O_RDWR|O_NONBLOCK", "errno 29"],
              ["<code>os.lseek(fd, 2, SEEK_SET)</code>", "regular file", "returned 2"]
            ]
          } },
          { p: "The regular file row is the control: the same call, the same process, works when the object has an offset. So the error is about the kind of object, not about the file descriptor being invalid or the arguments being wrong. A descriptor on a pipe is a perfectly good descriptor; it is simply not seekable." }
        ]
      },
      {
        h2: "Node's wording is different, the number is the same",
        blocks: [
          { p: "In Node, passing an explicit position to a read on a pipe raises ESPIPE with the message <code>ESPIPE: invalid seek, read</code>. The description is libuv's, not glibc's: the C library says Illegal seek, and Node says invalid seek, while both carry errno 29 and Node adds the syscall it was attempting. A search for either sentence finds the same problem." },
          { ul: [
            "<b><code>fs.readSync(fd, buffer, 0, 1, 0)</code></b> passes position 0 explicitly and raises ESPIPE on a pipe.",
            "<b>The same call with <code>position</code> as <code>null</code></b> reads from the current position and succeeds on a pipe.",
            "<b>Streams do not seek at all</b>, so a stream API has no call that could raise this.",
            "<b>A read on a regular file with a position</b> is a positioned read and works, which is why the same code can pass a test with a file and fail in production with a pipe."
          ] },
          { note: "That last point is the usual story behind this error: a unit test writes a temp file and reads it with a position, and the service reads from a pipe or a socket. The code is identical; only the object changed." }
        ]
      },
      {
        h2: "What to do instead of seeking",
        blocks: [
          { ol: [
            "Read the stream in order and keep the bytes you need in a buffer, instead of planning to come back to them.",
            "If you must reread, spool the stream to a temporary file first — a file has an offset, and every seek works on it.",
            "Split the work at the producer: ask for a range, a page or a line count instead of reading everything and seeking back.",
            "Keep the framing: a length prefix or a delimiter lets a reader find the next record without moving to a byte position.",
            "If a tool takes an offset and the input is a pipe, hand it a file descriptor that is a file — a temporary file, or a process substitution that writes to one."
          ] },
          { p: "The pipe buffer here is 65536 bytes, measured with F_GETPIPE_SZ. That number matters because a reader that stops reading fills it, and the writer blocks; a design that expects to skip ahead and come back also expects the writer to wait, which is not a property a pipe offers." }
        ]
      },
      {
        h2: "The neighbours that are not ESPIPE",
        blocks: [
          { p: "A read on a pipe can fail for reasons that are not about seeking, and the number tells you which one. EPIPE 32 is a write whose reader has gone; EBADF 9 is a descriptor that is not open; EAGAIN 11 is a non-blocking read with nothing available yet. ESPIPE is specifically the offset question and nothing else." },
          { table: {
            head: ["Errno", "What happened", "What to change"],
            rows: [
              ["ESPIPE 29", "a seek or positioned read on a stream", "stop seeking; buffer or spool"],
              ["EPIPE 32", "a write after the reader closed", "handle the closed reader; ignore SIGPIPE"],
              ["EBADF 9", "the descriptor is closed or not open for this access", "check the fd and how it was opened"],
              ["EAGAIN 11", "non-blocking and nothing to read yet", "wait for readiness instead of retrying in a loop"]
            ]
          } },
          { p: "The reason to keep them apart is that only one of them is fixed by changing the object. A spool file fixes ESPIPE; it does nothing for EPIPE, and a retry loop fixes neither." }
        ]
      },
      {
        h2: "What ESPIPE cannot tell you",
        blocks: [
          { p: "It cannot tell you how many bytes the stream has carried, how many are still buffered, or whether the producer is still writing. It cannot tell you that the data is lost — nothing was read, so nothing was consumed — and it cannot tell you which end of the pipe raised it, because both ends are the same object to the kernel." },
          { p: "It also cannot tell you that a file would have worked. A character device such as a terminal is not seekable either, and a sparse file is seekable but a hole read returns zeros. The safe assumption is that only a regular file has a reliable offset, and only when nothing else is appending to it at the same time." },
          { fine: "Measured on 12 December 2026 in this container: Linux 6.12.118, Python 3.12.16 on os.pipe, socketpair and os.mkfifo descriptors, Node v22.14.0 reading stdin from a shell pipe, with a regular-file control in the same process." }
        ]
      }
    ],
    fix: {
      name: "Fix Illegal seek in five steps",
      intro: "Confirm the object is a stream, then change the design so nothing needs an offset.",
      steps: [
        ["Read the object type, not the path", "A pipe, a FIFO, a socket and a terminal have no offset. fstat on the descriptor says which kind you actually have."],
        ["Find the call that passes a position", "lseek, pread, or a read with an explicit position in Node. None of them can work on a stream, whatever the arguments."],
        ["Buffer in order instead", "Keep the bytes you need as they arrive rather than planning to return to them. A stream is read once by design."],
        ["Spool to a file when a reread is required", "Write the stream to a temporary file and seek in that. The data becomes seekable at the moment it becomes a file."],
        ["Keep reads and writes on the right descriptor", "A test that passes with a temp file and fails in production is usually reading a pipe where the test read a file. Test with a pipe too."]
      ]
    },
    tools: [
      ["Base64 encoder", "Check the stream's bytes on the way through, without needing to seek back to them.", "/dev/base64-url.html"],
      ["Word counter", "Count what a pipe actually delivered, so a short stream is visible without an offset.", "/dev/word-counter.html"],
      ["Diff checker", "Compare what two runs of the same stream produced, since neither can be rewound.", "/dev/diff-checker.html"],
      ["Regex tester", "Pull every Illegal seek line out of a log with the descriptor and the call kept together.", "/dev/regex-tester.html"]
    ],
    faq: [
      ["What does ESPIPE mean?", "It is errno 29, Illegal seek: a seek or a positioned read was asked of an object with no file offset. Measured here, lseek and pread on a pipe read end, a unix socket and a FIFO all raised errno 29, while the same lseek on a regular file returned the offset."],
      ["Why does Node say invalid seek instead of Illegal seek?", "The text comes from libuv rather than the C library. Measured here, fs.readSync with an explicit position on a pipe raised code ESPIPE, errno -29, syscall read, message ESPIPE: invalid seek, read — the same errno as Python's OSError with Illegal seek."],
      ["Can I rewind a pipe?", "No. Once bytes are read from a pipe they are gone, and there is no position to return to. Spool the stream to a temporary file if a later part of the code needs to read the beginning again."],
      ["Why does the same code work in a test and fail in production?", "Because the test probably read a regular file while production reads a pipe or a socket. A positioned read works on a file and cannot work on a stream, so the object the descriptor points at is the difference."]
    ],
    related: ["epipe-broken-pipe", "emfile-too-many-open-files", "enametoolong-file-name-too-long"]
  },

  {
    slug: "enametoolong-file-name-too-long",
    code: "ENAMETOOLONG",
    short: "File name too long",
    eyebrow: "Error 116 · Paths",
    title: "ENAMETOOLONG: File name too long — 255 Bytes, Then 4096",
    desc: "ENAMETOOLONG is errno 36: a path component over 255 bytes or a path over 4096. The limits measured here, why Hangul costs three bytes a character, and the relative-path escape.",
    keywords: "enametoolong, file name too long, errno 36, name_max 255, path_max 4096, file name too long python, node enametoolong, long filename, filename byte limit",
    h1: "ENAMETOOLONG — two different limits, both counted in bytes",
    lede: "File name too long covers two limits that are easy to confuse: 255 bytes for a single component and 4096 bytes for the whole path string a call is given. Measured in this container, a 255-byte name opened and a 256-byte name failed, a 4095-character path opened and a 4096-character path failed, and in a directory 4248 characters deep the absolute path raised the error while open(\"f.txt\") in the same directory succeeded.",
    definition: "ENAMETOOLONG is errno 36 on Linux, reported as File name too long: a path component exceeded NAME_MAX (255 bytes here) or the string passed to the syscall exceeded PATH_MAX (4096 bytes here), so the kernel refused to resolve it.",
    quick: {
      head: "One component went past 255 bytes, or the path past 4096",
      lines: [
        "<b>What you see:</b> Python <code>OSError: [Errno 36] File name too long</code>; Node <code>ENAMETOOLONG: name too long, open '/path'</code> with <code>errno -36</code>; <code>touch: cannot touch '...': File name too long</code>.",
        "<b>Bytes, not characters:</b> 85 Hangul syllables are 255 bytes and opened; 86 are 258 bytes and failed. An emoji costs four bytes.",
        "<b>Two limits:</b> a single component over 255 bytes, or the whole path string over 4096 bytes — measured here at exactly 4095 accepted and 4096 refused.",
        "<b>The relative-path escape:</b> the limit applies to the string the call is given, so a short relative path in a deep directory works where its 4254-character absolute form does not."
      ]
    },
    sections: [
      {
        h2: "Two limits and who enforces which",
        blocks: [
          { p: "NAME_MAX is a property of the filesystem: the longest single component it can store. PATH_MAX is a property of the interface: the longest path string a syscall will accept. Both are measured in bytes, and on this host getconf reports 255 and 4096." },
          { table: {
            head: ["Measured here", "Length", "Result"],
            rows: [
              ["one component of ASCII", "255 bytes", "opened"],
              ["the same component", "256 bytes", "errno 36"],
              ["a component of Hangul syllables", "85 characters, 255 bytes", "opened"],
              ["the same component", "86 characters, 258 bytes", "errno 36"],
              ["a full absolute path", "4095 characters", "opened"],
              ["the same path", "4096 characters", "errno 36"],
              ["a 6-character relative name in a 4248-character directory", "6 bytes", "opened, though its absolute form is 4254 characters"]
            ]
          } },
          { p: "The kernel checks the component against NAME_MAX when it creates or looks up that entry, and checks the whole string against PATH_MAX before it starts walking. A path can therefore fail twice for two different reasons, and the fix differs: shorten the component, or shorten the path." }
        ]
      },
      {
        h2: "Bytes, not characters",
        blocks: [
          { p: "The limit counts the bytes of the encoded name, so the number of characters a person sees tells you nothing without the encoding. UTF-8 uses one byte for ASCII, two for Latin and Greek letters, three for Hangul and Han, and four for emoji. A name built from a title, a date and a customer name can pass a character count check and still be refused by the filesystem." },
          { ul: [
            "<b>255 Hangul syllables</b> is 765 bytes — three times over the limit.",
            "<b>255 emoji</b> is 1020 bytes — four times over.",
            "<b>255 ASCII characters</b> is exactly the limit, which is why English filenames rarely meet it.",
            "<b>A composed versus decomposed accent</b> is one byte more in the decomposed form, and a Korean name typed on one platform may arrive in either normalization."
          ] },
          { p: "This is why a truncation done with a character count still fails: cutting a Korean title to 200 characters leaves up to 600 bytes. Measured here, the boundary sat between 85 and 86 syllables, not between 255 and 256 characters." }
        ]
      },
      {
        h2: "The relative-path escape",
        blocks: [
          { p: "PATH_MAX applies to the string passed to the syscall, not to the absolute location of the file. Measured here, a process sitting in a directory 4248 characters deep could not open its absolute path (4254 characters, errno 36) but opened the same file with open(\"f.txt\") — six bytes — without trouble. The kernel resolved the short string against the current directory and never saw the long one." },
          { p: "That is a real technique, not a trick: a build tool, an archiver or a backup that has to reach deep trees can chdir down in steps and use short names at each level, instead of passing one enormous absolute path. It is also why a tool that reports a long path in its error may be failing on a string the user never typed." },
          { note: "Filesystem tools that copy deep trees hit the same wall from the other side: tar and rsync are written to keep component and path lengths inside the platform's limits, and a tree deeper than 4096 bytes cannot be addressed by a single absolute path at all." }
        ]
      },
      {
        h2: "Where long names come from",
        blocks: [
          { ul: [
            "<b>A name built from user text.</b> A title, a query or a message id pasted into the filename, with an encoding that turns each character into three bytes.",
            "<b>An id plus a suffix plus a counter.</b> A UUID, a timestamp, a slug and an extension can be 200 bytes before the title is added.",
            "<b>An emoji or a flag.</b> Four bytes per code point, and a family emoji is several code points joined, so one visible symbol can cost 25 bytes.",
            "<b>A recursive mirror of an external path.</b> A site's URL path turned into a local path one component at a time until the sum passes 4096.",
            "<b>A retry that appends.</b> <code>name(1).txt</code>, <code>name(1) (1).txt</code> and so on, until the suffix is what pushes it over."
          ] },
          { p: "The robust fix is to keep a readable prefix and put the entropy in a short hash: 40 or 60 bytes of the title, a dash, and eight hex characters. The name stays unique, stays inside 255 bytes in any script, and the full original can be stored beside it in a database column where length is not a filesystem concern." }
        ]
      },
      {
        h2: "What ENAMETOOLONG cannot tell you",
        blocks: [
          { p: "It cannot tell you which limit you hit — the component or the path — because both report 36. It cannot tell you the byte count of the name it refused, or which component was too long when a path contains twenty of them. And it cannot tell you whether a shorter name would collide with an existing file: uniqueness and length are separate problems." },
          { p: "It also says nothing about portability. A name that fits here may fail on a filesystem with a 255-byte limit counted in UTF-16 units, or on a system whose PATH_MAX is smaller. The safe envelope is a name under 100 bytes and a path under 1000, which every platform this site runs on accepts." },
          { fine: "Measured on 12 December 2026 in this container: Linux 6.12.118 on virtiofs, Python 3.12.16, Node v22.14.0, coreutils touch, getconf NAME_MAX 255 and PATH_MAX 4096, with directories created step by step so the path string itself stayed inside the limit while it was built." }
        ]
      }
    ],
    fix: {
      name: "Fix File name too long in five steps",
      intro: "Find out whether the component or the whole path is over the limit, and count in bytes.",
      steps: [
        ["Count bytes, not characters", "Encode the name and measure it. A Korean title at 100 characters can already be 300 bytes, past the 255-byte component limit."],
        ["Tell the two limits apart", "One component over 255 bytes is NAME_MAX; the whole string over 4096 is PATH_MAX. The first needs a shorter name, the second a shorter path."],
        ["Truncate with a hash, not a counter", "Keep a readable prefix and add a short hash for uniqueness, so two long names cannot collapse onto the same truncated one."],
        ["Use a relative path for deep trees", "chdir down in steps and open short names at each level. Measured here, that worked in a directory whose absolute path was 4254 characters."],
        ["Store the original name elsewhere", "Keep the full title or URL in the record and use a short derived name on disk, so the limit never becomes a data-loss problem."]
      ]
    },
    tools: [
      ["Word counter", "Count the bytes of a filename rather than its characters, in the encoding you will write.", "/dev/word-counter.html"],
      ["Base64 encoder", "See how much a name grows when it is encoded for a header or a URL.", "/dev/base64-url.html"],
      ["Diff checker", "Compare two generated trees to find the one path that was truncated differently.", "/dev/diff-checker.html"],
      ["Regex tester", "Pull every ENAMETOOLONG line out of a log with the path it refused.", "/dev/regex-tester.html"]
    ],
    faq: [
      ["What does ENAMETOOLONG mean?", "It is errno 36, File name too long: a single path component exceeded the filesystem's NAME_MAX, or the path string passed to the call exceeded PATH_MAX. Measured here, a 255-byte component and a 4095-character path opened, while 256 bytes and 4096 characters raised errno 36."],
      ["Why does a Korean filename fail at 86 characters?", "Because the limit counts bytes and UTF-8 uses three bytes per Hangul syllable. Measured here, 85 syllables are 255 bytes and opened; 86 are 258 bytes and raised errno 36. The character count was never the number the kernel checked."],
      ["Is the limit 255 or 4096?", "Both, for different things. 255 bytes is the longest single component on this filesystem, and 4096 bytes is the longest path string a syscall accepts. A path of many short components can pass 255 per piece and still fail at 4096 in total."],
      ["How can a file exist that I cannot open by its absolute path?", "Because the limit applies to the string you pass. Measured here, a process in a directory 4248 characters deep opened the file with a 6-character relative name while the 4254-character absolute path raised errno 36 — the file was reachable, the string was too long."]
    ],
    related: ["enoent-no-such-file-or-directory", "enotdir-not-a-directory", "eexist-file-exists"]
  },
  {
    slug: "python-unicodedecodeerror",
    code: "UnicodeDecodeError",
    short: "codec can't decode byte",
    eyebrow: "Error 117 · Python",
    title: "UnicodeDecodeError: UTF-8 Can't Decode That Byte — What It Names",
    desc: "UnicodeDecodeError names the byte, the position and the reason. The four reasons measured here, why a Korean CSV fails at byte 0, and how to read the file you actually have.",
    keywords: "unicodedecodeerror, utf-8 codec can't decode byte, invalid start byte, invalid continuation byte, python encoding error, cp949 csv python, open encoding utf-8, utf-8-sig bom, unexpected end of data",
    h1: "UnicodeDecodeError — the file is not the encoding you told Python it was",
    lede: "The message is precise and people still guess at it: 'utf-8' codec can't decode byte 0xff in position 15: invalid start byte names the byte, the offset and the reason in one line. Measured in this container on 12 December 2026, four different byte sequences produced four different reasons — invalid start byte, invalid continuation byte, unexpected end of data — and a Korean string encoded as cp949 failed at position 0 the moment it was read as UTF-8.",
    definition: "UnicodeDecodeError is a Python 3 exception raised when bytes are decoded with an encoding that cannot map them: it carries the byte's value, its position and a reason such as invalid start byte or invalid continuation byte.",
    quick: {
      head: "The bytes are not valid in the encoding you named",
      lines: [
        "<b>What you see:</b> <code>UnicodeDecodeError: 'utf-8' codec can't decode byte 0xff in position 15: invalid start byte</code>, with the traceback pointing at <code>&lt;frozen codecs&gt;</code> line 322 in <code>decode</code>.",
        "<b>Read the reason, not the word:</b> <i>invalid start byte</i> means this byte cannot begin a character, <i>invalid continuation byte</i> means the sequence broke, <i>unexpected end of data</i> means the file stopped mid-character.",
        "<b>The usual cause is a real file in another encoding:</b> measured here, <code>한글</code> as cp949 is <code>c7 d1 b1 db</code> and decoding it as UTF-8 fails at position 0.",
        "<b>The fix is to name the encoding the file really has</b> — or, when the bytes are mixed, to decode them with a stated policy rather than guess."
      ]
    },
    sections: [
      {
        h2: "What the message actually says",
        blocks: [
          { p: "The exception is a small report with four fields. The codec is the encoding Python was told to use, the byte is the first one it could not accept, the position is that byte's offset in the buffer, and the reason is the rule that was broken. Everything needed to identify the file's real encoding is in those four fields." },
          { table: {
            head: ["Bytes, measured here", "Reason", "What it means"],
            rows: [
              ["<code>ff</code>", "invalid start byte", "0xff never begins a UTF-8 sequence"],
              ["<code>80</code>", "invalid start byte", "a continuation byte where a lead byte was expected"],
              ["<code>ed a0 80</code>", "invalid continuation byte", "an encoded surrogate, which UTF-8 does not allow"],
              ["<code>c3</code> at end of file", "unexpected end of data", "a two-byte sequence whose second byte never arrived"],
              ["<code>c7 d1 b1 db</code> (한글 in cp949)", "invalid continuation byte", "a real text in another encoding, not corruption"]
            ]
          } },
          { p: "The traceback names the machinery, not the caller: <code>File \"&lt;string&gt;\", line 1, in &lt;module&gt;</code> followed by <code>File \"&lt;frozen codecs&gt;\", line 322, in decode</code>. The frame that matters is the one above, where the file was opened or read — that is the line whose <code>encoding=</code> argument to change." }
        ]
      },
      {
        h2: "Four reasons, four stories",
        blocks: [
          { p: "The reason string is the most useful part of the message because it separates a wrong guess from a truncated file. A wrong encoding produces invalid start or continuation bytes early and repeatedly; a truncated file produces unexpected end of data at the very end; a file with a few bad bytes produces one error and then works for the rest." },
          { ul: [
            "<b>invalid start byte</b> — the byte cannot begin a character in this encoding. A cp949 or latin-1 file read as UTF-8 fails this way at the first non-ASCII character.",
            "<b>invalid continuation byte</b> — a lead byte was found but the bytes after it do not continue the sequence. A cut in the middle of a character, or a file that mixes two encodings, looks like this.",
            "<b>unexpected end of data</b> — the buffer ended inside a multi-byte character. The file was truncated, or the read stopped at a byte boundary.",
            "<b>a surrogate</b> — the bytes encode a UTF-16 surrogate (ed a0 80 and its neighbours), which UTF-8 forbids; a file produced by a tool that wrote UTF-16 code units as if they were code points gives this."
          ] },
          { note: "The position is a byte offset, so it does not line up with the character column in an editor. A file whose header is ASCII and whose data starts in Korean fails at the byte where the Korean starts, which is often the first row after the header — measured here as position 15 in a small CSV." }
        ]
      },
      {
        h2: "A BOM is not a decode error, and that is the trap",
        blocks: [
          { p: "A UTF-8 file that starts with a byte-order mark decodes without error under <code>encoding=\"utf-8\"</code>: measured here, b\"\\xef\\xbb\\xbfid\" becomes a string whose first character is U+FEFF, a zero-width no-break space. Nothing raises, and the first column of the CSV is now named <code>\\ufeffid</code>, so every lookup of <code>id</code> fails later with a KeyError instead." },
          { p: "Reading the same bytes with <code>encoding=\"utf-8-sig\"</code> strips the mark and yields <code>id</code>. That is the correct spelling for a file that may or may not start with a BOM — it handles both — and it is the reason a CSV exported from a spreadsheet is best opened with it rather than with plain utf-8." },
          { table: {
            head: ["Bytes at the start", "utf-8", "utf-8-sig"],
            rows: [
              ["<code>ef bb bf</code> then <code>id</code>", "<code>\\ufeffid</code>", "<code>id</code>"],
              ["<code>id</code> with no mark", "<code>id</code>", "<code>id</code>"]
            ]
          } },
          { p: "There is a second BOM trap: a UTF-16 file exported with a BOM read as UTF-8 fails with invalid start byte at position 0, because ff or fe is the mark. The BOM is the first clue to the encoding, and it is also invisible in most editors." }
        ]
      },
      {
        h2: "Finding the encoding the file really has",
        blocks: [
          { ol: [
            "Read the first bytes in binary and look at them as hex: a BOM, a run of high bytes, or an ASCII header tells you where to start.",
            "Try the encodings the source plausibly uses: utf-8, cp949 for Korean Windows exports, cp1252 or latin-1 for Western ones, utf-16 when the file starts with ff fe or fe ff.",
            "Decode a small sample with <code>errors=\"strict\"</code> and read the reason; the first failure usually names the encoding family.",
            "Confirm on a second file from the same source before changing the code — one odd file is a different problem from a pipeline in the wrong encoding.",
            "Once the encoding is known, write it in the open call and test with a file that contains the non-ASCII characters, not only ASCII ones."
          ] },
          { p: "The temptation is to reach for <code>errors=\"ignore\"</code> or <code>errors=\"replace\"</code> to make the exception stop. Measured here, <code>errors=\"replace\"</code> turns 0xff into U+FFFD and <code>errors=\"ignore\"</code> deletes it, and both succeed — while silently changing the data. That is acceptable for a display preview and not acceptable for a value that is stored, matched or counted." }
        ]
      },
      {
        h2: "What UnicodeDecodeError cannot tell you",
        blocks: [
          { p: "It cannot tell you the file's encoding. It tells you the first byte that the encoding you chose rejects, which is evidence about the encoding, not a statement of it — a file can be valid in three encodings and fail in a fourth. It also cannot tell you whether the rest of the file is consistent: one bad byte in a well-formed file and a file in the wrong encoding both stop at the first failure." },
          { p: "And it cannot tell you whether the data is recoverable. <code>latin-1</code> decodes every byte sequence without error, measured here as <code>ÇÑ±Û</code> for the cp949 bytes of 한글 — a successful decode that is not the text. A decode that cannot fail is not evidence that the encoding was right." },
          { fine: "Measured on 12 December 2026 in this container: Python 3.12.16 on Linux 6.12.118, decoding byte strings built in memory and a CSV-shaped file with a Korean row, with the reason, position and exception text read from the traceback." }
        ]
      }
    ],
    fix: {
      name: "Fix UnicodeDecodeError in five steps",
      intro: "Read the byte, the position and the reason, then name the encoding the file actually has instead of silencing the error.",
      steps: [
        ["Read the reason string", "Invalid start byte, invalid continuation byte and unexpected end of data point at three different causes, and the fix differs for each."],
        ["Look at the bytes around the position", "Read the file in binary and print the hex near the offset. A BOM, a high-byte run or an ASCII header tells you which encoding to try."],
        ["Open with the real encoding", "cp949 for Korean Windows exports, cp1252 for Western ones, utf-16 for files that start with ff fe or fe ff, utf-8-sig when a BOM may be present."],
        ["Handle the BOM explicitly", "Use utf-8-sig if the file may start with one; otherwise the first column name carries an invisible U+FEFF and fails later as a KeyError."],
        ["Never silence it in stored data", "errors=replace and errors=ignore change the values. Keep them for previews, and fail loudly on anything that is saved or matched."]
      ]
    },
    tools: [
      ["CSV to JSON converter", "See the rows the file actually holds once the encoding is named, with the header intact.", "/dev/csv-json-converter.html"],
      ["Base64 encoder", "Look at the exact bytes behind the failure, in a form that survives copy and paste.", "/dev/base64-url.html"],
      ["Word counter", "Count the bytes in the file so a truncation at the end is visible as a shorter file.", "/dev/word-counter.html"],
      ["JSON formatter", "Check a JSON file's bytes for a BOM or stray encoding before parsing it.", "/dev/json-formatter.html"]
    ],
    faq: [
      ["What does UnicodeDecodeError mean?", "Python was told to decode bytes with an encoding that cannot map one of them. The message gives the codec, the byte, the position and the reason. Measured here, 0xff and 0x80 gave invalid start byte, ed a0 80 gave invalid continuation byte and a lone 0xc3 at the end of the file gave unexpected end of data."],
      ["Why does my Korean CSV fail at the first row?", "Because the file is probably cp949, which is what Korean Windows exports use, and it is being read as UTF-8. Measured here, 한글 encoded as cp949 is c7 d1 b1 db and decoding it as UTF-8 fails at position 0 with an invalid continuation byte."],
      ["Should I just use errors='ignore'?", "Only for a preview. Measured here, errors='replace' turns the bad byte into U+FFFD and errors='ignore' drops it, and both change the data silently. A value that is stored, joined or counted needs the real encoding, not a policy that hides the problem."],
      ["Why is there no error when my CSV has a BOM?", "Because a BOM is valid UTF-8. Measured here, ef bb bf decodes to a leading U+FEFF under utf-8, so the first column is named with an invisible character and a later lookup of id raises KeyError. Reading with utf-8-sig strips the mark."]
    ],
    related: ["python-keyerror", "json-unexpected-end-of-input", "enoent-no-such-file-or-directory"]
  },

  {
    slug: "python-keyerror",
    code: "KeyError",
    short: "KeyError: the key is not there",
    eyebrow: "Error 118 · Python",
    title: "KeyError in Python: Which Lookup Failed, and Why It Prints Quotes",
    desc: "KeyError names the missing key, not the dictionary. Why string keys print in quotes, which lookups raise it, and the checked accesses that do not.",
    keywords: "keyerror, python keyerror, keyerror user_id, dictionary key error, keyerror quotes, os.environ keyerror, json keyerror, defaultdict, setdefault, pop keyerror",
    h1: "KeyError — the key is missing, and the quote marks are part of the message",
    lede: "KeyError is one of the shortest tracebacks Python produces and one of the most misread, because the line it prints is the key rather than the dictionary. Measured in this container on 12 December 2026, KeyError(\"user_id\") prints as 'user_id' with quotes while KeyError(42) prints as 42 without them, a two-argument KeyError prints as a tuple, and the same exception type arrives from a plain dict, from os.environ and from a JSON object that simply did not have the field.",
    definition: "KeyError is a Python exception raised when a mapping lookup names a key the mapping does not contain: it carries the missing key, and its string form shows that key's repr rather than a sentence.",
    quick: {
      head: "A mapping lookup asked for a key that is not in the mapping",
      lines: [
        "<b>What you see:</b> <code>KeyError: 'user_id'</code> — the quotes are <code>repr()</code> of a string key, not part of the name. <code>KeyError: 42</code> has no quotes for an integer key.",
        "<b>Three common sources:</b> <code>d[key]</code>, <code>del d[key]</code>, and <code>d.pop(key)</code> with no default — measured here also from <code>os.environ</code> and from a JSON object read into a dict.",
        "<b>The traceback shows the dict, not the key's absence:</b> the failing line names a variable, so print the keys (or the field names) at that point rather than guessing.",
        "<b>Use a checked access where absence is normal:</b> <code>d.get(k)</code> returns None, <code>d.get(k, default)</code> returns the default, and <code>k in d</code> tests without raising."
      ]
    },
    sections: [
      {
        h2: "The message is the key, printed as a repr",
        blocks: [
          { p: "Python's KeyError carries the key as its single argument, and the default exception printing shows <code>str(exception)</code> — which for a one-argument exception built from a string is the repr of that string. That is why the message has quotes, and why the quotes disappear when the key is not a string." },
          { table: {
            head: ["Expression, measured here", "Printed by the traceback", "Note"],
            rows: [
              ["<code>{}[\"user_id\"]</code>", "<code>KeyError: 'user_id'</code>", "<code>str(e)</code> is <code>\"'user_id'\"</code>, <code>e.args</code> is <code>('user_id',)</code>"],
              ["<code>{ }[42]</code>", "<code>KeyError: 42</code>", "an integer key has no quotes"],
              ["<code>os.environ[\"AUTOCAT_NOPE\"]</code>", "<code>KeyError: 'AUTOCAT_NOPE'</code>", "the environment is a mapping too"],
              ["<code>json.loads(\"{}\")[\"name\"]</code>", "<code>KeyError: 'name'</code>", "a parsed object is a plain dict"],
              ["<code>raise KeyError(\"a\", \"b\")</code>", "<code>KeyError: ('a', 'b')</code>", "two arguments print as a tuple"]
            ]
          } },
          { p: "The practical consequence is that a log search for <code>KeyError: user_id</code> misses every occurrence, because no occurrence contains that text. Search for <code>KeyError</code> and read the key beside it, or search for the quoted form. It also means an exception with an empty KeyError() prints nothing at all, which looks like a broken message rather than a missing key." }
        ]
      },
      {
        h2: "Which operations raise it",
        blocks: [
          { ul: [
            "<b><code>d[key]</code></b> — the lookup this error is named for.",
            "<b><code>del d[key]</code></b> — deleting a key that is not there raises the same exception, with the same message.",
            "<b><code>d.pop(key)</code></b> — without a default; <code>d.pop(key, None)</code> returns None instead.",
            "<b><code>d.popitem()</code></b> — raises KeyError when the dictionary is empty.",
            "<b><code>os.environ[key]</code></b> — measured here, and the reason a missing variable looks like a dictionary bug rather than configuration.",
            "<b><code>d[k]</code> on a parsed JSON or YAML object</b> — measured here with <code>json.loads</code>; the document's shape was not what the code assumed."
          ] },
          { p: "The operations that do <i>not</i> raise are the ones worth reaching for when absence is normal: <code>d.get(k)</code> gave None here, <code>d.get(k, default)</code> gave the default, <code>setdefault</code> inserts and returns, and <code>k in d</code> answers without an exception. A <code>defaultdict</code> goes further and creates the missing value, which is right for grouping and wrong when the absence is a real error." }
        ]
      },
      {
        h2: "KeyError, IndexError, AttributeError",
        blocks: [
          { p: "Three lookups, three exception types, and the type tells you which kind of container the code assumed. A dict with a missing key gives KeyError; a list with an index past the end gives IndexError; an object without that attribute gives AttributeError. A JSON response that arrived as a list when an object was expected produces AttributeError on <code>.get</code>, and a dict keyed by a number looked up with a string produces KeyError even though the key looks present." },
          { table: {
            head: ["Code", "Exception", "Usual cause"],
            rows: [
              ["<code>{}</code> read with a string key", "KeyError", "the field is absent, or the keys are not strings"],
              ["<code>[]</code> read at index 0", "IndexError", "the list is empty"],
              ["<code>None</code> read for an attribute", "AttributeError", "the response was null or a list"],
              ["<code>{[1]: 2}</code>", "TypeError", "an unhashable key is a different error entirely"]
            ]
          } },
          { p: "The table is worth keeping because the fixes diverge: KeyError wants the right key or a default, IndexError wants a length check, AttributeError wants a type check, and TypeError wants a hashable key. Reading the exception type first turns a guess into a lookup." }
        ]
      },
      {
        h2: "Reading the traceback for the key you need",
        blocks: [
          { p: "The traceback's last frame is the line that raised, and the key in the message is the one it wanted. Between them they say which dictionary and which key, and the variable name at that line says where the dictionary came from. The mistake people make is to change the line to a <code>.get</code> and move on: that turns a loud failure into a None that fails three functions later, with a less useful error." },
          { ol: [
            "Print the container's keys at the failing line — <code>list(d)</code> or <code>d.keys()</code> — and compare with the key in the message.",
            "Check the key's type: <code>'1'</code> and <code>1</code> are different keys, and a JSON object always has string keys.",
            "Check the shape of the source: an empty response, an error object or a list where an object was expected all look like a missing field.",
            "Decide whether absence is an error or a normal case, and choose <code>d[k]</code> or <code>d.get(k, default)</code> to match that decision.",
            "If the field is required, fail with a message that names the field and the document, not just the key."
          ] },
          { note: "A KeyError on a key that visibly exists usually means a different object than you think: a copy taken before the insert, a nested dictionary one level deeper, or a key built with trailing whitespace. Printing the keys settles it in one line." }
        ]
      },
      {
        h2: "What KeyError cannot tell you",
        blocks: [
          { p: "It cannot tell you whether the key was ever present, whether the dictionary was the one you meant, or what the other keys are. It cannot tell you why the field is missing: an API that changed, a filter that dropped it, a page that returned an error object, or a typo in the key name all produce the same line." },
          { p: "And it cannot tell you that the lookup was the bug. A KeyError at the top of a function is often the honest report that the data never had the shape the caller assumed, and catching it there hides the place where the shape was lost." },
          { fine: "Measured on 12 December 2026 in this container: Python 3.12.16 on Linux 6.12.118, with the exception's str, repr and args read for string, integer and two-argument keys, and the same exception produced from os.environ and json.loads." }
        ]
      }
    ],
    fix: {
      name: "Fix KeyError in five steps",
      intro: "Find the container the traceback names, print its keys, and decide whether absence is an error or a normal case.",
      steps: [
        ["Read the key, including its type", "The message is the key's repr, so a string arrives in quotes and a number does not. A string '1' and an integer 1 are different keys."],
        ["Print the container at the failing line", "list(d) or d.keys() shows what the dictionary actually holds, which settles a typo, a nesting mistake and a stale copy at once."],
        ["Check the shape of the source", "A parsed JSON error object, an empty response or a list where an object was expected all produce a missing-field KeyError."],
        ["Choose a checked access deliberately", "Use d.get(k, default) where absence is normal, and keep d[k] where a missing key is a real error worth stopping for."],
        ["Name the field when you fail", "Raise or log with the field and the document beside it, so the next person does not have to reproduce the lookup to learn which key was missing."]
      ]
    },
    tools: [
      ["JSON formatter", "Read the object that was parsed and see which keys it really has, and at what depth.", "/dev/json-formatter.html"],
      ["CSV to JSON converter", "Compare a row's fields with the keys the code expects, header included.", "/dev/csv-json-converter.html"],
      ["JWT decoder", "Check a token's claims for the field that came back missing.", "/dev/jwt-decoder.html"],
      ["Regex tester", "Pull every KeyError line out of a log with the key it named, quotes included.", "/dev/regex-tester.html"]
    ],
    faq: [
      ["What does KeyError mean?", "A mapping lookup asked for a key the mapping does not contain. Measured here, {}[\"user_id\"] raised KeyError('user_id'), whose printed form is 'user_id', and os.environ[\"AUTOCAT_NOPE\"] and json.loads(\"{}\")[\"name\"] raised the same exception from a different container."],
      ["Why does KeyError print the key in quotes?", "Because the traceback prints str(exception), and a KeyError built from a string shows that string's repr. Measured here, str(KeyError(\"user_id\")) is \"'user_id'\" while str(KeyError(42)) is '42' with no quotes — the quotes are not part of the key."],
      ["How do I avoid a KeyError?", "Use d.get(key) or d.get(key, default) when absence is normal, d.setdefault(key, value) to insert a default, or 'key in d' to test first. Keep d[key] where the key is required, so the failure stays loud."],
      ["Why does the key look present and still raise?", "Usually because it is a different object or a different key type: a string '1' against an integer 1, a nested dict one level deeper, a key with trailing whitespace, or a copy taken before the insert. Printing list(d) at the failing line shows which."]
    ],
    related: ["python-unicodedecodeerror", "cannot-read-properties-of-undefined", "json-unexpected-end-of-input"]
  },

  {
    slug: "sqlite-constraint-unique",
    code: "UNIQUE",
    short: "UNIQUE constraint failed",
    eyebrow: "Error 119 · SQLite",
    title: "UNIQUE Constraint Failed: Which Column, and Which Code",
    desc: "UNIQUE constraint failed names the column or the index that was duplicated. The extended result codes measured here, what happens to the transaction, and IGNORE versus REPLACE.",
    keywords: "unique constraint failed, sqlite unique constraint, sqlite_constraint_unique 2067, sqlite integrityerror, insert or ignore, insert or replace, upsert sqlite, duplicate key sqlite, constraint failed python",
    h1: "UNIQUE constraint failed — the row was refused, and the message names the column",
    lede: "The message is more helpful than most: 'UNIQUE constraint failed: t.email' names the table and the columns whose index the insert would have duplicated. Measured in this container against SQLite 3.46.1, a duplicate integer primary key reported code 1555 and a duplicate text column code 2067, a two-column index reported both columns in one line, and the failed statement left the surrounding transaction open rather than rolling it back.",
    definition: "UNIQUE constraint failed is SQLite's message for result code 19 SQLITE_CONSTRAINT, extended to 2067 SQLITE_CONSTRAINT_UNIQUE for a unique index or 1555 SQLITE_CONSTRAINT_PRIMARYKEY for a rowid alias: the insert or update would have produced two rows with the same key.",
    quick: {
      head: "An insert or update would have duplicated a unique key",
      lines: [
        "<b>What you see:</b> Python <code>sqlite3.IntegrityError: UNIQUE constraint failed: t.email</code>, with <code>sqlite_errorcode 2067</code> and <code>sqlite_errorname SQLITE_CONSTRAINT_UNIQUE</code>.",
        "<b>The column is in the message:</b> a primary-key clash reported <code>t.id</code> with code 1555 (SQLITE_CONSTRAINT_PRIMARYKEY); a two-column index reported <code>u.a, u.b</code> in one line with 2067.",
        "<b>The transaction is still open:</b> measured here, <code>in_transaction</code> was True after the IntegrityError — the statement failed, not the transaction.",
        "<b>Ignore or replace is a decision:</b> <code>INSERT OR IGNORE</code> left the row count unchanged; <code>INSERT OR REPLACE</code> deleted the old row and inserted the new one."
      ]
    },
    sections: [
      {
        h2: "The message names the index, not the value",
        blocks: [
          { p: "SQLite's constraint message lists the table and the columns of the index that would have been violated. That is enough to know which key collided and not enough to know which value: two rows with the same email produce the message once, whether the email is a real duplicate or a typo in a different row." },
          { table: {
            head: ["Statement, measured here on SQLite 3.46.1", "Message", "Code"],
            rows: [
              ["duplicate INTEGER PRIMARY KEY", "UNIQUE constraint failed: t.id", "1555 SQLITE_CONSTRAINT_PRIMARYKEY"],
              ["duplicate value in a UNIQUE text column", "UNIQUE constraint failed: t.email", "2067 SQLITE_CONSTRAINT_UNIQUE"],
              ["duplicate pair in <code>UNIQUE(a,b)</code>", "UNIQUE constraint failed: u.a, u.b", "2067"],
              ["NULL in a NOT NULL column", "NOT NULL constraint failed: n.a", "1299"],
              ["value failing a CHECK", "CHECK constraint failed: b&gt;0", "275"],
              ["child row with no parent", "FOREIGN KEY constraint failed", "787"]
            ]
          } },
          { p: "All six surfaced in Python as <code>sqlite3.IntegrityError</code>, which is a <code>DatabaseError</code>. The extended code is the field to branch on when the handler needs to know which constraint failed: the exception type alone covers all six. The parent code is 19 SQLITE_CONSTRAINT for every row in the table." }
        ]
      },
      {
        h2: "What happens to the transaction",
        blocks: [
          { p: "A constraint failure aborts the statement that caused it, not the transaction around it. Measured here, <code>in_transaction</code> was still True after the IntegrityError, and the rows inserted before it were still there — so a catch-and-continue loop inside one transaction keeps its earlier work and keeps the transaction open." },
          { p: "That behaviour is convenient and dangerous in equal measure. Convenient because one bad row does not force a rollback of a thousand good ones; dangerous because a handler that catches the error and continues leaves the transaction open, holding a write lock, which is where the next report of SQLITE_BUSY comes from." },
          { ul: [
            "<b>Continue deliberately</b> — count the rejected rows, keep the transaction, commit at the end.",
            "<b>Roll back on a constraint</b> when the batch is all-or-nothing, so a later reader never sees a partial import.",
            "<b>Always close</b> — a caught IntegrityError with no commit and no rollback leaves the transaction open until the connection closes.",
            "<b>One statement per transaction</b> where a duplicate means a retry, so the retry starts from a known state."
          ] },
          { note: "SQLite's default is <code>ON CONFLICT ABORT</code>: the statement's changes are undone, the transaction stays open. The other three policies — ROLLBACK, FAIL, IGNORE — change exactly that, and they are set per constraint or per statement rather than globally." }
        ]
      },
      {
        h2: "IGNORE and REPLACE are different answers",
        blocks: [
          { p: "The conflict clause decides what happens instead of the error, and the two common clauses are not variations of the same thing. Measured here, <code>INSERT OR IGNORE</code> of a duplicate left <code>total_changes</code> unchanged, so the existing row was untouched; <code>INSERT OR REPLACE</code> raised <code>total_changes</code> from 1 to 3 and the table held the new value, because REPLACE deletes the conflicting row and inserts the new one." },
          { table: {
            head: ["Clause", "Duplicate row", "Counted changes here"],
            rows: [
              ["plain INSERT", "error, statement aborted", "0"],
              ["INSERT OR IGNORE", "skipped, old row kept", "0"],
              ["INSERT OR REPLACE", "old row deleted, new row inserted", "+2 (delete + insert)"],
              ["UPDATE ... WHERE, then INSERT if no row", "application decides", "1 or 0"],
              ["INSERT ... ON CONFLICT ... DO UPDATE", "the stated update runs", "2 (upsert)"]
            ]
          } },
          { p: "REPLACE's delete-and-insert has two consequences worth knowing before choosing it: the row gets a new rowid unless the key is supplied, and any foreign key that pointed at the old row is affected by the delete. For a table that other tables reference, <code>ON CONFLICT ... DO UPDATE</code> changes the row in place and is the safer upsert." }
        ]
      },
      {
        h2: "Where the duplicate comes from",
        blocks: [
          { ul: [
            "<b>A retry that is not idempotent.</b> The first insert committed, the client timed out, the retry inserted the same row again — and the unique index did its job.",
            "<b>An import run twice.</b> A CSV loaded twice duplicates every natural key; the constraint is the only thing that notices.",
            "<b>Two writers at once.</b> Two connections that both checked for the row and both inserted it; the index is what makes the second one fail instead of duplicating.",
            "<b>A changed key definition.</b> A column that used to allow duplicates gains a UNIQUE index, and the existing data already violates it.",
            "<b>Normalisation.</b> The same email with different case, or the same phone with and without a separator, is a different value to SQLite and the same person to a person."
          ] },
          { p: "The last one is why the index is not the whole answer: SQLite compares values exactly, so <code>'A@b.c'</code> and <code>'a@b.c'</code> are unique rows. A unique index on <code>lower(email)</code> or a value normalised before insert is how the constraint is made to mean what the product means." }
        ]
      },
      {
        h2: "What the message cannot tell you",
        blocks: [
          { p: "It cannot tell you which row already holds the value, or which field of a multi-column index actually differed. It cannot tell you whether the duplicate arrived from a retry, a double import or a genuine second record. And it cannot tell you that the data set is consistent: it says one statement would have created a duplicate, which is exactly one statement's worth of information." },
          { p: "It also does not tell you what the application should do. Skip, update, merge or fail are four different product decisions, and the database is reporting the collision, not choosing the behaviour. Measured here, OR IGNORE and OR REPLACE both silence the error and produce different data — which is why the clause belongs in a reviewed line, not in a default." },
          { fine: "Measured on 12 December 2026 in this container: SQLite 3.46.1 through Python 3.12.16, in-memory databases, with the message, sqlite_errorcode, sqlite_errorname and in_transaction read after each statement." }
        ]
      }
    ],
    fix: {
      name: "Fix UNIQUE constraint failed in five steps",
      intro: "Read the column from the message, decide whether the duplicate is an error or a retry, then choose the conflict behaviour on purpose.",
      steps: [
        ["Read the column and the extended code", "The message names the table and columns; the code separates a primary-key clash (1555) from a unique index (2067). Branch on the code, not the text."],
        ["Find the row that already holds it", "A SELECT on the same columns names the existing row, which tells a retry apart from a genuine second record."],
        ["Decide the conflict policy", "Fail, skip, or update. INSERT OR IGNORE keeps the old row, INSERT OR REPLACE deletes and reinserts, and ON CONFLICT DO UPDATE changes the row in place."],
        ["Keep the transaction honest", "A constraint aborts the statement, not the transaction. Commit or roll back explicitly, so a caught error does not leave a write lock open."],
        ["Normalise the key if the duplicates are real", "A unique index on lower(email), or a value normalised before insert, makes the constraint match what the product means by duplicate."]
      ]
    },
    tools: [
      ["SQL formatter", "Read the insert and the schema together, so the conflict clause and the index are visible side by side.", "/dev/sql-formatter.html"],
      ["CSV to JSON converter", "Find the duplicate rows in the import before the insert meets the index.", "/dev/csv-json-converter.html"],
      ["JSON formatter", "Read the payload that is being inserted, with the duplicate key and its exact value.", "/dev/json-formatter.html"],
      ["Regex tester", "Pull every constraint failure out of a log with the table and column it named.", "/dev/regex-tester.html"]
    ],
    faq: [
      ["What does UNIQUE constraint failed mean?", "An insert or update would have produced two rows with the same value in a unique index or primary key, so SQLite refused the statement. The message names the table and columns, and the extended code is 2067 for a unique index or 1555 for a rowid alias, measured here on SQLite 3.46.1."],
      ["Why does the error name two columns?", "Because the index is on two columns. Measured here, a duplicate pair in UNIQUE(a,b) reported 'UNIQUE constraint failed: u.a, u.b' — the pair is the key, so neither column alone is the duplicate."],
      ["Does a constraint failure roll back my transaction?", "No. The default conflict policy aborts the statement and leaves the transaction open; measured here, in_transaction was still True after the IntegrityError. Commit or roll back explicitly, or the connection holds a write lock."],
      ["What is the difference between INSERT OR IGNORE and INSERT OR REPLACE?", "IGNORE skips the row and keeps the existing one, measured here as no change in total_changes. REPLACE deletes the conflicting row and inserts the new one, measured here as two extra changes — and the delete affects foreign keys that pointed at the old row."]
    ],
    related: ["sqlite-busy-database-is-locked", "python-keyerror", "python-unicodedecodeerror"]
  },

  {
    slug: "http-431-request-header-fields-too-large",
    code: "431",
    short: "Request Header Fields Too Large",
    eyebrow: "Error 120 · HTTP",
    title: "HTTP 431: Request Header Fields Too Large — Where the Cap Sits",
    desc: "431 is the server refusing a request whose headers are too big. The 16,384-byte Node cap and 65,536-byte Python line cap measured here, and why cookies cause it.",
    keywords: "431 request header fields too large, http 431, request header too large, node maxheadersize, hpe_header_overflow, python http 431 line too long, cookie too large 431, header size limit",
    h1: "431 — the headers were too large, and the server refused before your code ran",
    lede: "431 is the server saying it could not read the request's headers: they exceeded a buffer it is willing to allocate. Measured in this container on 12 December 2026, a Node server with its default 16,384-byte limit answered 200 for a header value of 16,349 bytes and 431 for 16,350, while Python 3.12.16's http.server accepted a 65,522-byte value and answered 431 Line too long for 65,529 — the same status from two different caps, neither of which is about the request body.",
    definition: "HTTP 431 Request Header Fields Too Large is a 4xx status a server returns when a request's header section exceeds the size it accepts, so the request is refused before routing or application code runs.",
    quick: {
      head: "The header block exceeded the server's buffer",
      lines: [
        "<b>What the client sees:</b> <code>HTTP/1.1 431 Request Header Fields Too Large</code> — measured here from Node, with <code>Connection: close</code> and no body at all.",
        "<b>Which headers count:</b> the whole header section, not one header. Measured here, 160 headers totalling about 15,890 bytes were answered 200, under the same 16,384-byte cap.",
        "<b>The usual cause is cookies:</b> a browser sends every cookie for the domain on every request, and a session value that grew past 4 KB multiplies into tens of kilobytes.",
        "<b>It is not 413:</b> 431 is the headers, 413 is the body. Raising a body limit does nothing for this status."
      ]
    },
    sections: [
      {
        h2: "Two servers, two caps, one status",
        blocks: [
          { p: "The status is standardised; the limit is not. Each server picks a maximum header size and returns 431 when a request passes it, and the numbers differ by an order of magnitude between implementations. Measured here, the boundary was exact and repeatable on both." },
          { table: {
            head: ["Server, measured here", "Limit", "Result at the boundary"],
            rows: [
              ["Node v22.14.0, <code>http.maxHeaderSize</code>", "16,384 bytes", "value of 16,349 bytes → 200; 16,350 bytes → 431"],
              ["Node, 160 headers totalling ~15,890 bytes", "the same 16,384", "200, so the cap is on the total"],
              ["Python 3.12.16 <code>http.server</code>", "65,536 bytes per header line", "value of 65,522 bytes → 200; 65,529 bytes → 431 Line too long"],
              ["Python, body of the 431", "—", "<code>431 - got more than 65536 bytes when reading header line.</code>"]
            ]
          } },
          { p: "Node's response is minimal: <code>HTTP/1.1 431 Request Header Fields Too Large</code>, <code>Connection: close</code>, and an empty body. Python's is a full HTML error page with <code>Server: BaseHTTP/0.6 Python/3.12.16</code> and <code>Content-Length: 355</code>. A client that logs only the body sees an empty response from one and an error page from the other, for the same status." }
        ]
      },
      {
        h2: "The server answers before your handler",
        blocks: [
          { p: "431 is produced while parsing the request, so the application never sees it. Measured here, the request with a 17,000-byte header never reached Node's request handler; the default parser answered 431 and closed the connection. That matters for debugging: no application log line exists, no access log entry may exist, and the only evidence is on the client side or in the server's own error log." },
          { p: "If the application registers a <code>clientError</code> listener, Node emits the parse failure instead of answering: measured here, code <code>HPE_HEADER_OVERFLOW</code>, message <code>Parse Error: Header overflow</code>, <code>bytesParsed 17041</code>. A listener that destroys the socket without writing a response leaves the client with an empty reply — which is why a handler for this event must send the 431 itself." },
          { note: "The same shape appears in reverse proxies: the proxy enforces its own header buffer before the application does, so the status can arrive from a layer whose limits are documented in a different place than the application's." }
        ]
      },
      {
        h2: "Why cookies are the usual answer",
        blocks: [
          { p: "A browser attaches every cookie that matches the request's domain and path, on every request, before any JavaScript runs. Nothing trims them. A session cookie, a consent record, an analytics id and a few feature flags add up, and the encoding matters: base64 grows data by about a third, and a JWT stored in a cookie carries its own padding and signature." },
          { ul: [
            "<b>Session data stored in the cookie</b> rather than in a store — the cookie grows with the user's state and never shrinks.",
            "<b>Several cookies for one domain</b> — each one small, the sum past the limit.",
            "<b>A cookie set on <code>/</code></b> — it is sent with every request, including static assets and API calls that never read it.",
            "<b>A growing token</b> — a JWT with more claims, or a base64 payload with a longer payload.",
            "<b>A redirect loop that re-sets the cookie</b> — each response adds another copy, and the browser sends them all."
          ] },
          { p: "A quick test that needs no server change: compare the request headers a browser sends against the same request from curl. If curl works and the browser gets 431, the difference is almost always Cookie, and the browser's own header list in the network panel shows its size in bytes." }
        ]
      },
      {
        h2: "Fixes, from the client and from the server",
        blocks: [
          { ol: [
            "Trim the cookies: keep a session identifier in one small cookie and move the state to the server, and set the path and domain as narrowly as the application allows.",
            "Drop headers nobody reads: a debug header, a duplicated authorization header or a proxy chain header that grew with each hop.",
            "Compress or shorten what must be sent: a shorter token, fewer claims, or a reference to server-side state instead of the state itself.",
            "Raise the server's limit only as far as the real traffic needs — measured here, Node's cap is 16,384 bytes and Python's line cap is 65,536, and both are configurable.",
            "If you handle the parse event yourself, write the 431 response: measured here, a listener that destroyed the socket left the client with an empty reply."
          ] },
          { p: "The order matters. Raising the cap first hides a cookie that will keep growing, and the next threshold is not far away. Trimming the cookie fixes the cause and leaves the cap where it is, which is what makes the limit useful as a guard against a client that sends unbounded headers." }
        ]
      },
      {
        h2: "What 431 cannot tell you",
        blocks: [
          { p: "It cannot tell you which header was too large, how large the block was, or which client sent it — the request was refused before the server could parse a User-Agent out of it. It cannot tell you whether the body would have been acceptable, because the body was never read. And it cannot tell you that the headers were malicious: a normal browser with a stale cookie produces exactly this status." },
          { p: "It also does not mean the client is broken. A cached cookie, a proxy that adds a header per hop, or a token that grew after a deploy all produce 431 from a client that would work after one change. The status describes one request's header size against one server's limit, and nothing else." },
          { fine: "Measured on 12 December 2026 in this container: Node v22.14.0 http server on 127.0.0.1, Python 3.12.16 http.server, with raw TCP requests of controlled header size and the status line, headers and body read from the response bytes." }
        ]
      }
    ],
    fix: {
      name: "Fix 431 in five steps",
      intro: "Find which header is carrying the weight, then shrink it — raising the cap is the second move, not the first.",
      steps: [
        ["Confirm where the 431 came from", "The application never saw the request, so check the proxy and the server's own error log rather than the app log. The status may be a layer in front of your code."],
        ["Measure the request's headers", "A network panel or a verbose client shows the header block's size. Compare a browser request with a curl request to the same URL: the difference is usually Cookie."],
        ["Shrink the cookie", "Keep a small session id in the cookie and move state to the server, and narrow the cookie's path and domain so it is not sent where it is unused."],
        ["Remove headers nothing reads", "Duplicate authorization, debug headers and proxy chains add up. Each one removed is space the real headers can use."],
        ["Raise the limit only to a measured need", "Node defaults to 16,384 bytes and Python's http.server reads lines up to 65,536; set a value your largest legitimate request needs, not unlimited."]
      ]
    },
    tools: [
      ["Word counter", "Measure the header block in bytes, so the limit and the request are in the same unit.", "/dev/word-counter.html"],
      ["Base64 encoder", "See how much a cookie or a token grows when it is encoded, before it is put in a header.", "/dev/base64-url.html"],
      ["Regex tester", "Pull every 431 out of a server log with the path and the time, if the server logs it at all.", "/dev/regex-tester.html"],
      ["JSON formatter", "Read the server configuration that sets the header buffer, with the real value.", "/dev/json-formatter.html"]
    ],
    faq: [
      ["What does HTTP 431 mean?", "The server refused the request because its header section exceeded the size the server accepts. Measured here, Node's default 16,384-byte cap answered 431 for a header value of 16,350 bytes and 200 for 16,349, so the boundary is exact and belongs to the server, not to the client."],
      ["Why does it happen only in the browser?", "Because the browser sends the cookies. A curl request with no cookies fits easily, while the same URL in a browser carries every cookie for the domain, and a large session value or several small ones can pass the limit on their own."],
      ["Is 431 the same as 413?", "No. 413 is Payload Too Large and is about the body; 431 is Request Header Fields Too Large and is about the headers. They come from different checks, and raising a body limit changes nothing for a 431."],
      ["How do I raise the limit in Node?", "http.maxHeaderSize is 16,384 by default and can be raised for the server or the process. Raise it to a measured need, because the cap is also what stops a client from making the server allocate an unbounded header buffer."]
    ],
    related: ["http-413-payload-too-large", "http-405-method-not-allowed", "cors-missing-allow-origin"]
  },
];

module.exports = { ERRORS13 };
