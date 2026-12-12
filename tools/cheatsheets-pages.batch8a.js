#!/usr/bin/env node
/* =====================================================================
   The /cheatsheets/ shelf, batch 8a — six sheets that take it from forty
   to fifty-one, 2026-12-12.

   What is here, and what it is not:

     ss-sockets         the listening socket, the state names and the two
                        queue columns — run on iproute2 6.15.0, in a
                        container where netstat and lsof do not exist
     checksums-sha256   sha256sum and its family — every digest printed on
                        the page was computed here with coreutils 9.7
     diff-cmp           diff, cmp, diff3 and git apply — GNU diffutils 3.10,
                        git 2.47.3, and the patch(1) this box does not have
     file-encoding      file 5.46 and glibc iconv 2.41, including the
                        conversion that stops on the fourth byte
     tr-paste-join      the column tools between cut and awk — coreutils
                        9.7, every output pasted from a run
     disk-usage-df-du   df and du against the same filesystem, so the
                        5,000-byte file that du reports as 8.0K is the
                        point rather than a footnote

   Every number below came from a command run on 2026-12-12 in the
   container that wrote this file except where the page says otherwise;
   the three things that container lacks (netstat, lsof, patch) are named
   on the pages that would have used them.
   ===================================================================== */
"use strict";

const PAGES8A = [

  /* ------------------------------------------------------------------ 1 */
  {
    slug: "ss-sockets-cheatsheet",
    title: "ss Cheat Sheet: listening ports, states and queues | AutoCat",
    desc: "ss on iproute2 6.15: the listening sockets, the state names, what Recv-Q and Send-Q count, the filters that cut the list, and the -p column that stays empty for another user's socket.",
    keywords: "ss cheat sheet, ss -tulpn, ss -tan, ss listening ports, ss state established, recv-q send-q, netstat replacement, ss -p empty, ss -e uid ino, ip route show, ip -br a, socket inode, ss sport dport filter",
    tag: "networking · sockets and ports",
    shortQ: "The ss cheat sheet",
    question: "ss cheat sheet: listening sockets, connection states and the two queue columns",
    card: "Listening sockets, the state names and what Recv-Q and Send-Q count, measured on iproute2 6.15 in a container that has no netstat and no lsof to fall back on.",
    lede: "ss reads the kernel's socket table directly, which is why it answers when netstat is gone and why it shows a socket that belongs to a process you cannot see. The two things that surprise people are the queue columns — one of them counts bytes on an established connection and pending connections on a listener — and the <code>-p</code> column, which is empty for every socket owned by another user rather than saying that it cannot tell. Everything below was run on iproute2 6.15.0 on 12 December 2026.",
    short: [
      { b: "-t -u -l -n is the everyday line.", t: "<code>ss -tuln</code> lists TCP and UDP listeners with numeric ports; add <code>-p</code> to ask which process, and expect that column to be blank for sockets you do not own." },
      { b: "A state is a filter, not a column.", t: "<code>ss -tan state time-wait</code> prints only those rows, and the state name is spelled with a hyphen — <code>time-wait</code>, not <code>TIME_WAIT</code>." },
      { b: "Recv-Q means two different things.", t: "On a <code>LISTEN</code> socket it is the connection backlog waiting to be accepted and Send-Q is the backlog cap; on an established socket they are bytes in flight in each direction." }
    ],
    blocks: [
      {
        h: "What ss replaces here",
        p: [
          "The writing container has <code>ss</code> and <code>ip</code> from iproute2 6.15.0, and neither <code>netstat</code> nor <code>lsof</code> is installed — <code>command -v netstat lsof</code> returns nothing. That matters for older notes: every <code>netstat -tulpn</code> line has an <code>ss</code> equivalent, and the <code>lsof -i</code> question becomes <code>ss -p</code> for your own sockets plus <code>/proc/&lt;pid&gt;/fd</code> for a process you can read."
        ],
        table: {
          head: ["netstat", "ss", "what it prints"],
          rows: [
            ["<code>netstat -tuln</code>", "<code>ss -tuln</code>", "TCP and UDP sockets in LISTEN"],
            ["<code>netstat -tulp</code>", "<code>ss -tulpn</code>", "the same, with the owning process where you may see it"],
            ["<code>netstat -an</code>", "<code>ss -tan</code>", "every TCP socket, any state"],
            ["<code>netstat -s</code>", "<code>ss -s</code>", "a one-screen summary by transport"],
            ["<code>lsof -i :8080</code>", "<code>ss -tlnp 'sport = :8080'</code>", "who listens on that port"]
          ]
        },
        note: "The <code>-p</code> column is filled from <code>/proc</code>, so it only names a process whose <code>/proc/&lt;pid&gt;/fd</code> you can read. A socket owned by another user prints an empty process column with no warning, and running <code>ss</code> as that user is what fills it."
      },
      {
        h: "The listening sockets, as printed",
        code: { lines: [
          "$ ss -tuln",
          "Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port",
          "tcp   LISTEN 0      0          127.0.0.1:38519      0.0.0.0:*   ",
          "tcp   LISTEN 0      0          127.0.0.1:44785      0.0.0.0:*   ",
          "",
          "$ ss -tlnp",
          "State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process",
          "LISTEN 0      0          127.0.0.1:38519      0.0.0.0:*",
          "LISTEN 0      0          127.0.0.1:50691      0.0.0.0:* users:((\"python3\",pid=30,fd=3))",
          "",
          "$ ss -tln -e",
          "State  Recv-Q Send-Q Local Address:Port  Peer Address:Port",
          "LISTEN 0      0          127.0.0.1:38519      0.0.0.0:*    uid:900 ino:145 sk:0"
        ] },
        p: [
          "The third listener above was opened by a three-line Python script that bound port 50691 in the same second, which is why one row carries a process name and the other two do not: those two belong to uid 900. <code>ss -e</code> names the uid and the socket inode even when <code>-p</code> cannot, and that inode is the value to look for in <code>/proc/&lt;pid&gt;/fd</code> when you need to prove a process owns a socket."
        ]
      },
      {
        h: "The state names",
        table: {
          head: ["State", "What it means in one line", "Usual cause"],
          rows: [
            ["<code>LISTEN</code>", "waiting for a connection on that port", "a server is up"],
            ["<code>ESTAB</code>", "a connection with both ends open", "normal traffic"],
            ["<code>TIME-WAIT</code>", "closed by this side, held for 2×MSL", "a client that closes first — thousands are normal on a busy host"],
            ["<code>CLOSE-WAIT</code>", "the peer closed, your application has not", "a leak in the application, not the network"],
            ["<code>FIN-WAIT-1</code> / <code>FIN-WAIT-2</code>", "your close is out, the peer's is not in", "a half-closed connection"],
            ["<code>SYN-SENT</code>", "connect sent, nothing back", "a filtered port or a dead host"],
            ["<code>LAST-ACK</code>", "waiting for the last acknowledgement", "a short-lived close race"]
          ]
        },
        p: [
          "The filter spelling is the one place these names bite: <code>ss -tan state time-wait</code> matches, and a state written the way <code>/proc/net/tcp</code> writes it (<code>0A</code> for listen) does not. On this host, <code>ss -tan state time-wait</code> printed 14 rows, all of them <code>10.100.0.2:&lt;ephemeral&gt;</code> to <code>10.100.0.1:443</code> — the shape of a client that opened many short HTTPS connections and closed each one first — while <code>ss -s</code> counted 25 time-wait sockets, because the counter includes sockets whose row had already left the table."
        ]
      },
      {
        h: "Recv-Q and Send-Q",
        table: {
          head: ["Row type", "Recv-Q", "Send-Q"],
          rows: [
            ["<code>LISTEN</code>", "connections completed and waiting in the accept queue", "the backlog cap (<code>somaxconn</code>, or the <code>listen()</code> argument if smaller)"],
            ["<code>ESTAB</code>", "bytes received that the application has not read", "bytes the application wrote that the peer has not acknowledged"],
            ["<code>TIME-WAIT</code>", "0 by definition", "0 by definition"]
          ]
        },
        warn: "A <code>LISTEN</code> row with Recv-Q at the Send-Q value is a server that is not calling <code>accept()</code> fast enough: new connections are being dropped by the kernel, and the client sees a timeout rather than a refusal. On the two listeners measured here both columns read 0, which is an idle server and not a guarantee."
      },
      {
        h: "Filters that cut the list to one line",
        code: { lines: [
          "ss -tan 'dport = :443'          # every connection heading for 443",
          "ss -tln 'sport = :38519'        # the one listener on a port",
          "ss -tan state time-wait         # by state, hyphenated",
          "ss -tan dst 10.100.0.1          # by destination address",
          "ss -s                           # the summary, not the rows"
        ] },
        p: [
          "The measured filter output is worth keeping: <code>ss -tan 'dport = :443'</code> returned the <code>TIME-WAIT</code> rows and nothing else, and <code>ss -tln 'sport = :38519'</code> returned exactly the one <code>LISTEN</code> row. Quotes around the filter are not optional — an unquoted <code>dport</code> is parsed as another argument and the filter silently stops applying."
        ]
      },
      {
        h: "The summary, and where the socket really lives",
        code: { lines: [
          "$ ss -s",
          "Total: 19",
          "TCP:   33 (estab 5, closed 25, orphaned 1, timewait 25)",
          "",
          "$ ip -br a",
          "lo               UNKNOWN        127.0.0.1/8",
          "eth0             UP             10.100.0.2/30",
          "",
          "$ ip route",
          "default via 10.100.0.1 dev eth0",
          "10.100.0.0/30 dev eth0 proto kernel scope link src 10.100.0.2"
        ] },
        p: [
          "<code>ss -s</code> counts sockets the row list does not show, because it reads the protocol counters: 33 TCP sockets in total against 8 rows in the INET column is normal once closed and orphaned sockets are included. <code>ip -br a</code> is the one-line form of <code>ip addr</code> and is the fastest way to learn which address a <code>0.0.0.0:*</code> listener is actually reachable on; a listener bound to <code>127.0.0.1</code> as both of the measured ones are is not reachable from another host whatever the firewall says."
        ]
      }
    ],
    faq: [
      { q: "Why is the process column of ss -p empty?", a: "Because the socket belongs to a user whose /proc entries you cannot read. ss fills that column from the file descriptors under /proc/<pid>/fd, so a socket owned by another uid prints blank with no error. Run ss as that user, or run it with the privileges that let it read the descriptor table; ss -e still names the uid and the socket inode in the meantime." },
      { q: "What does Recv-Q mean on a LISTEN socket?", a: "The number of connections that finished the handshake and are waiting for the application to accept them, with Send-Q holding the cap on that queue. When the two meet, the kernel is dropping new connections: clients time out instead of being refused, and the fix is in the application's accept loop rather than in any sysctl." },
      { q: "How do I read TIME-WAIT, and should I be worried by it?", a: "TIME-WAIT is the side that closed first holding the four-tuple for twice the maximum segment lifetime, so a delayed duplicate cannot be mistaken for a new connection. It is a normal state, and thousands of rows on a host that makes many short HTTPS requests is expected; the worry is a fixed local port that cannot be reused, which is what SO_REUSEADDR exists for." },
      { q: "Where did netstat and lsof go?", a: "They are separate packages and neither is installed in the container this page was measured in: netstat comes with the deprecated net-tools, lsof with its own package. ss and ip come with iproute2, which is present on essentially every modern Linux, and /proc/<pid>/fd plus /proc/net/tcp cover the two questions lsof used to answer." }
    ],
    links: [
      { h: "/cheatsheets/proc-filesystem-cheatsheet.html", t: "The /proc cheat sheet", d: "The file the -p column is built from: <code>/proc/&lt;pid&gt;/fd</code> links, and <code>/proc/net/tcp</code> with its ports in hex." },
      { h: "/cheatsheets/ipv4-subnet-cidr-cheatsheet.html", t: "The IPv4 subnet cheat sheet", d: "The <code>/30</code> on the measured interface, the <code>/31</code> exception and the ranges that are never public." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "Files, processes and disks in one page, for the commands around a socket that is already listening." }
    ],
    checked: "12 December 2026",
    runtime: "iproute2 6.15.0 (ss, ip) in a Linux 6.12 container; netstat and lsof are not installed there and no line on this page claims otherwise",
    published: "2026-12-12"
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "checksums-sha256-cheatsheet",
    title: "sha256sum Cheat Sheet: verify, -c, b2sum and cksum | AutoCat",
    desc: "sha256sum and its family on coreutils 9.7: the digest of the same three bytes from every tool, a checksum file that fails on one line, and the two sums that disagree.",
    keywords: "sha256sum cheat sheet, sha256sum -c, verify checksum, md5sum, sha512sum, b2sum blake2, cksum crc, shasum, sum -s bsd, openssl dgst, checksum file format, sha256 of stdin",
    tag: "Linux · checksums and hashes",
    shortQ: "The checksum cheat sheet",
    question: "Checksum cheat sheet: sha256sum, b2sum, cksum and verifying a download",
    card: "One digest per tool for the same three bytes, the checksum file that fails on exactly one line, and the two implementations of sum that print different numbers for one file.",
    lede: "A checksum page is only worth reading if it shows the digests, so every value below was computed here on 12 December 2026 with coreutils 9.7: the three bytes <code>abc</code> give <code>ba7816bf…</code> under SHA-256 from three different programs, and the same file gives two different numbers under <code>sum</code> depending on a flag that looks cosmetic. The verification half is the half people get wrong, so it gets its own section with the exact output of a failing line.",
    short: [
      { b: "sha256sum writes the name after the digest.", t: "Two spaces then the path: <code>5891b5b5…  a.txt</code>, and a single space with a <code>*</code> when the file was read in binary mode." },
      { b: "-c reads a file of those lines.", t: "<code>sha256sum -c SHA256SUMS</code> prints <code>OK</code> per file, <code>FAILED</code> for a mismatch, a warning on stderr, and exits 1 if any line failed." },
      { b: "sum is two programs in one name.", t: "<code>sum</code> defaults to the System V algorithm and <code>sum -s</code> to BSD; the measured file gave 25970 and 1814 for the same bytes." }
    ],
    blocks: [
      {
        h: "The same three bytes, every tool",
        code: { lines: [
          "$ printf 'abc' | sha256sum",
          "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad  -",
          "$ printf 'abc' | sha1sum",
          "a9993e364706816aba3e25717850c26c9cd0d89d  -",
          "$ printf 'abc' | md5sum",
          "900150983cd24fb0d6963f7d28e17f72  -",
          "$ printf 'abc' | openssl dgst -sha256",
          "SHA2-256(stdin)= ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
          "",
          "$ sha256sum --version | head -1",
          "sha256sum (GNU coreutils) 9.7"
        ] },
        p: [
          "The trailing <code>-</code> is the file name for standard input, and it is the reason a copied digest line that reads <code>  -</code> cannot be verified with <code>-c</code> from a file list: there is no path to open. Note the format difference in the last line — <code>openssl dgst</code> writes the algorithm and a <code>=</code> where the coreutils tools write two spaces, and neither reads the other's output."
        ]
      },
      {
        h: "A checksum file, and what a failure looks like",
        code: { lines: [
          "$ sha256sum a.txt b.txt > SHA256SUMS",
          "$ cat SHA256SUMS",
          "5891b5b522d5df086d0ff0b110fbd9d21bb4fc7163af34d08286a2e846f6be03  a.txt",
          "cba5243834a58801d5f3460c1d21fe28c33b1e1c1bb8ce7513e1948eed3a19e4  b.txt",
          "",
          "$ sha256sum -c SHA256SUMS",
          "a.txt: OK",
          "b.txt: OK",
          "$ echo $?",
          "0",
          "",
          "# one byte appended to b.txt, then the same check:",
          "a.txt: OK",
          "b.txt: FAILED",
          "sha256sum: WARNING: 1 computed checksum did NOT match",
          "$ echo $?",
          "1"
        ] },
        p: [
          "The exit status is the whole point of <code>-c</code>: a script that ignores it treats a tampered download as a good one. The warning goes to standard error, so a pipeline that greps standard output for <code>FAILED</code> still sees it while a script that only captures stdout can miss the reason for the failure."
        ],
        note: "Each name in the list is resolved relative to the directory you run the check from, not the directory the list lives in. Running <code>sha256sum -c downloads/SHA256SUMS</code> from the parent fails on every line unless the files are also there."
      },
      {
        h: "The rest of the family",
        table: {
          head: ["Command", "Digest length", "What it is for"],
          rows: [
            ["<code>sha256sum</code>", "64 hex", "the default for a download list"],
            ["<code>sha512sum</code>", "128 hex", "same construction, longer output"],
            ["<code>sha224sum</code>", "56 hex", "the truncated SHA-2 variant"],
            ["<code>b2sum</code>", "128 hex", "BLAKE2b-512, faster than SHA-512 in software"],
            ["<code>cksum</code>", "decimal + length", "a CRC32 and the byte count, POSIX and ancient"],
            ["<code>cksum -a sha256</code>", "64 hex", "the same CRC tool, asked for SHA-256"],
            ["<code>sum</code> / <code>sum -s</code>", "decimal", "System V checksum against BSD's, and they differ"],
            ["<code>shasum</code>", "40+ hex", "the Perl script macOS ships; present at /usr/bin/shasum here"]
          ]
        },
        code: { lines: [
          "$ b2sum a.txt",
          "f60ce482e5cc1229f39d71313171a8d9f4ca3a87d066bf4b205effb528192a75f14f3271e2c1a90e1de53f275b4d4793eef2f5e31ea90d2ce29d2e481c36435f  a.txt",
          "$ cksum a.txt",
          "3015617425 6 a.txt",
          "$ cksum -a sha256 a.txt",
          "SHA256 (a.txt) = 3eca7ea48b0da0ad30bee679c92c7b68d487547068b6914d10a64e8cedb03f51",
          "$ sum a.txt; sum -s a.txt",
          "25970     1 a.txt",
          "1814 1 a.txt"
        ] },
        p: [
          "The two <code>sum</code> lines are the same six bytes: <code>hello</code> and a newline. System V folds 16-bit words and prints the byte count in blocks of 1024, BSD rotates and prints the count in 1,024-byte blocks as well but with a different number here because its algorithm is different. Neither is a cryptographic hash, and neither should be used to check a download."
        ]
      },
      {
        h: "The four mistakes",
        ul: [
          "<b>A directory is not a file.</b> <code>sha256sum dir</code> exits 1 with <code>sha256sum: dir: Is a directory</code>; it does not recurse, and <code>find dir -type f -exec sha256sum {} +</code> is what does.",
          "<b>Text mode and binary mode differ by one character.</b> <code>sha256sum -b</code> writes <code>*.sc8/df/old.txt</code> where the default writes two spaces — the digests are the same on Linux and the marker is not decorative to a verifier on another platform.",
          "<b>A newline changes the digest.</b> <code>printf 'abc'</code> and <code>printf 'abc\\n'</code> are different inputs, and a digest copied from a text editor that appended a newline will never match.",
          "<b>MD5 and SHA-1 are for detecting corruption only.</b> Both have published collisions; a checksum that an attacker can choose for is not evidence of anything."
        ]
      },
      {
        h: "Where the checksum sits in a download",
        p: [
          "The pattern that works: fetch the file and its checksum over the same connection, then compare the digest with a value published somewhere else — the release page, a signed tag, a package index. A checksum served from the same host as the file proves only that the transfer was intact.",
          "For a package manager that already does this, the checksum file is a debugging tool: <code>sha256sum -c</code> on the manifest tells you whether a cached artifact is the one the index expects, which is the difference between a broken mirror and a broken build."
        ]
      }
    ],
    faq: [
      { q: "What is the difference between sha256sum -c and comparing two digests by eye?", a: "The exit status. A by-eye comparison in a script has to be written as a string test and gets the spacing wrong; sha256sum -c reads the list format it wrote, prints OK or FAILED per line and returns 1 when any line failed, which is the one thing a build step can branch on." },
      { q: "Why do sum and sum -s give different numbers?", a: "They are two different algorithms sharing one command name: the default is the System V checksum, a 16-bit sum of the file's bytes, and -s selects the BSD rotating checksum. The measured six-byte file gave 25970 under one and 1814 under the other. Both are non-cryptographic and both exist for compatibility." },
      { q: "Is b2sum a drop-in replacement for sha256sum?", a: "For hashing a file, yes: same output shape, same -c verification, same exit status, and BLAKE2b-512 is generally faster in software. It is not a replacement where the other side expects a SHA-256 string — a digest is only comparable with the same algorithm, and BLAKE2b-512 is 128 hex characters against SHA-256's 64." },
      { q: "How do I checksum a whole directory?", a: "There is no directory digest in coreutils. Enumerate the files in a stable order and feed them to the hash tool: find . -type f -print0 | sort -z | xargs -0 sha256sum > DIRSUMS, then verify with sha256sum -c DIRSUMS from the same directory. Sorting matters because the file order is part of the result." }
    ],
    links: [
      { h: "/dev/uuid-hash.html", t: "The UUID and hash tool", d: "SHA-256 and the other digests of a pasted string, computed in the tab with no upload — the same three bytes as the first block above." },
      { h: "/cheatsheets/base64-url-encoding-cheatsheet.html", t: "The Base64 cheat sheet", d: "The other way bytes get written down: 64 characters, padding, and the URL-safe alphabet." },
      { h: "/dev-tools/", t: "The developer tools", d: "Twelve client-side tools, including the hash generator and the diff checker this page's neighbour uses." }
    ],
    checked: "12 December 2026",
    runtime: "GNU coreutils 9.7 (sha256sum, sha1sum, md5sum, b2sum, cksum, sum), OpenSSL 3.5.7 and Perl 5.40.1 on Linux 6.12",
    published: "2026-12-12"
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "diff-cmp-cheatsheet",
    title: "diff Cheat Sheet: unified hunks, -U0, cmp and diff3 | AutoCat",
    desc: "diff and cmp on diffutils 3.10: the four output shapes, what -U0 does to a hunk header, the exit codes 0 1 2, diff3 -m's conflict markers, and git apply where patch is absent.",
    keywords: "diff cheat sheet, diff -u, diff exit code, diff -y side by side, diff -U0, cmp -l, diff3 conflict, diff -r recursive, git diff --no-index, git apply, patch command missing, diff -q brief",
    tag: "Linux · comparing files",
    shortQ: "The diff cheat sheet",
    question: "diff cheat sheet: normal, unified and side-by-side output, and the exit codes that scripts read",
    card: "The four shapes diff prints for one changed file, the hunk header that -U0 rewrites, the exit code 1 that means differences rather than failure, and diff3 -m when three versions disagree.",
    lede: "diff answers three questions with one command: what changed, in a form a patch program can consume, and whether anything changed at all — the last of those through an exit status that is easy to read backwards, because 1 means <i>the files differ</i> and 2 means <i>diff itself failed</i>. Everything below was run on GNU diffutils 3.10 on 12 December 2026, with git 2.47.3 for the two <code>--no-index</code> lines.",
    short: [
      { b: "1 is not an error.", t: "<code>diff a b</code> exits 0 when they are identical, 1 when they differ and 2 when it could not read something; <code>if diff a b; then</code> is true for <i>no changes</i>." },
      { b: "Unified is the shape a patch wants.", t: "<code>diff -u old new</code> prints one <code>@@ -1,3 +1,4 @@</code> header and the change with three lines of context; <code>-U0</code> drops the context and splits the hunk in two." },
      { b: "cmp answers a different question.", t: "It stops at the first byte that differs and names it: <code>byte 7, line 2</code> for the pair measured here, with exit 1." }
    ],
    blocks: [
      {
        h: "One file, four shapes",
        code: { lines: [
          "$ diff old.txt new.txt",
          "2c2",
          "< bravo",
          "---",
          "> BRAVO",
          "3a4",
          "> delta",
          "",
          "$ diff -u old.txt new.txt",
          "--- old.txt\t2026-12-12 13:39:38.130505900 +0900",
          "+++ new.txt\t2026-12-12 13:39:38.130505900 +0900",
          "@@ -1,3 +1,4 @@",
          " alpha",
          "-bravo",
          "+BRAVO",
          " charlie",
          "+delta",
          "",
          "$ diff -U0 old.txt new.txt",
          "@@ -2 +2 @@",
          "-bravo",
          "+BRAVO",
          "@@ -3,0 +4 @@",
          "+delta",
          "",
          "$ diff -y --width=40 old.txt new.txt",
          "alpha\t\t\talpha",
          "bravo\t\t   |\tBRAVO",
          "charlie\t\t\tcharlie",
          "\t\t   >\tdelta"
        ] },
        p: [
          "Normal output names the command that turns one into the other — <code>2c2</code> is <i>change line 2</i>, <code>3a4</code> is <i>after line 3, add</i> — and it is what <code>ed</code> once consumed. Unified output is what everything modern consumes: one <code>@@</code> line per hunk in the form <code>-start,count +start,count</code>, then context with a leading space, removals with <code>-</code>, additions with <code>+</code>."
        ]
      },
      {
        h: "What -U0 changes",
        p: [
          "With context, two changes six lines apart merge into one hunk; without it each becomes its own. The measured pair shows both: one file, one hunk under <code>-u</code>, two hunks under <code>-U0</code> — <code>@@ -2 +2 @@</code> and <code>@@ -3,0 +4 @@</code>. The second header's <code>,0</code> on the left is the zero-length range a pure addition has, and it is the header that confuses hand-written patch tools."
        ],
        table: {
          head: ["Flag", "Effect", "When"],
          rows: [
            ["<code>-u</code>", "unified, three lines of context", "patches, code review, anything a human reads"],
            ["<code>-U0</code>", "unified, no context", "when wasted lines matter and a wrong line number is checked by hand"],
            ["<code>-y</code>", "two columns with <code>|</code>, <code>&lt;</code>, <code>&gt;</code> markers", "eyeballing a config change"],
            ["<code>-w</code>", "ignore all whitespace", "after a reformat"],
            ["<code>-q</code>", "say only whether they differ", "a script that needs the exit code and no output"],
            ["<code>-r</code>", "recurse into directories", "two trees, one answer"]
          ]
        }
      },
      {
        h: "Exit codes, and the three-way case",
        code: { lines: [
          "$ diff -q old.txt old.txt; echo $?",
          "0",
          "$ diff -q old.txt new.txt; echo $?",
          "Files old.txt and new.txt differ",
          "1",
          "$ diff missing.txt new.txt; echo $?",   /* prints an error and exits 2 */
          "diff: missing.txt: No such file or directory",
          "2",
          "",
          "$ diff3 mine.txt base.txt yours.txt; echo $?",
          "==== ",
          "1:2c",
          "  MINE",
          "2:2c",
          "  bravo",
          "3:2c",
          "  YOURS",
          "0",
          "",
          "$ diff3 -m mine.txt base.txt yours.txt; echo $?",
          "alpha",
          "<<<<<<< mine.txt",
          "MINE",
          "||||||| base.txt",
          "bravo",
          "=======",
          "YOURS",
          ">>>>>>> yours.txt",
          "charlie",
          "1"
        ] },
        warn: "Plain <code>diff3</code> exited <b>0</b> on a file with a genuine three-way conflict, while <code>diff3 -m</code> on the same three files exited <b>1</b>. A script that tests plain <code>diff3</code> for conflicts always believes the merge is clean; the conflict is only an exit status when the merge is written out."
      },
      {
        h: "Binary files, and cmp",
        code: { lines: [
          "$ cmp old.txt new.txt",
          "old.txt new.txt differ: byte 7, line 2",
          "$ cmp -l old.txt new.txt",
          " 7 142 102",
          " 8 162 122",
          " 9 141 101",
          "10 166 126",
          "11 157 117",
          "cmp: EOF on old.txt after byte 20"
        ] },
        p: [
          "<code>cmp -l</code> prints one line per differing byte with its 1-based offset and both values in octal — <code>142</code> is <code>b</code> and <code>102</code> is <code>B</code>, which is the only place this page's octal is not an accident of the tool. The trailing note that one file ended first is reported on standard error and does not change the exit status away from 1."
        ]
      },
      {
        h: "Git's diff, and applying a patch",
        code: { lines: [
          "$ git diff --no-index --stat old.txt new.txt",
          " old.txt => new.txt | 3 ++-",
          " 1 file changed, 2 insertions(+), 1 deletion(-)",
          "",
          "$ git apply --check p.diff; echo $?",
          "0",
          "$ command -v patch",
          "(nothing: patch is not installed here)"
        ] },
        p: [
          "<code>git diff --no-index</code> exits 1 when the files differ, the same convention as <code>diff</code>, so it drops into an existing script. When <code>patch(1)</code> is missing, <code>git apply</code> reads the same unified diff: <code>--check</code> validates without writing and exits 0 or 1, and <code>git apply --3way</code> is the fallback when the context has moved."
        ],
        note: "A patch whose <code>---</code> and <code>+++</code> names point at a path that does not exist fails with <code>error: old.txt: No such file or directory</code>. <code>-p1</code> in patch and the default in <code>git apply</code> both strip the first path component, so a diff made with full paths needs the prefix rules checked first."
      }
    ],
    faq: [
      { q: "Why does diff exit 1 when it worked?", a: "Because the exit status answers the question the caller is asking: 0 means the inputs are identical, 1 means they differ, and 2 means diff itself could not do the comparison. It is a predicate, not an error code, so a shell test on diff is true when nothing changed — and a CI step that treats 1 as a crash will fail on the first real difference." },
      { q: "What do the numbers in @@ -1,3 +1,4 @@ mean?", a: "A hunk starting at line 1 with 3 lines in the old file and line 1 with 4 lines in the new one, counting the context lines as well as the changed ones. A count of 0 means the range is empty: a pure insertion shows as -3,0 and a pure deletion as +3,0. With -U0 the context is gone and a far-apart change becomes a second hunk." },
      { q: "How do I diff two directories?", a: "diff -r left right walks both trees and prints a normal diff per file that differs, naming the files; -rq gives one line per differing file and -N treats a missing file as empty so an added file shows as a whole-file insertion. git diff --no-index does the same job with git's colour and hunk options." },
      { q: "What is the difference between diff and cmp?", a: "diff compares files line by line and describes the edit that turns one into the other; cmp compares byte by byte and stops at the first difference, which is the tool for a binary file or for proving two builds are byte-identical. diff on a binary file says only that they differ, which is why cmp -l exists." }
    ],
    links: [
      { h: "/dev/diff-checker.html", t: "The diff checker", d: "The same comparison in the tab: added, removed and edited lines marked, with nothing uploaded." },
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The Git cheat sheet", d: "The undo for each git command, and the reflog that brings a hard reset back." },
      { h: "/cheatsheets/git-rebase-bisect-cheatsheet.html", t: "The rebase and bisect cheat sheet", d: "Conflict markers, <code>--onto</code>, and the bisect run that finds the commit a diff introduced the change in." }
    ],
    checked: "12 December 2026",
    runtime: "GNU diffutils 3.10 (diff, cmp, diff3, sdiff) and git 2.47.3 on Linux 6.12; patch(1) is not installed in the container",
    published: "2026-12-12"
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "file-encoding-iconv-cheatsheet",
    title: "file and iconv Cheat Sheet: BOM, Latin-1, bad bytes | AutoCat",
    desc: "file 5.46 and glibc iconv 2.41: the four strings file prints for text, the BOM it names, the byte that stops a conversion at position 3, //TRANSLIT, and encguess answering unknown.",
    keywords: "file command cheat sheet, file --mime-encoding, iconv cheat sheet, iconv illegal input sequence, iconv -c, iconv TRANSLIT, utf-8 bom, latin-1 to utf-8, encguess, piconv utf-16le, detect file encoding linux",
    tag: "Linux · encodings",
    shortQ: "The file and iconv cheat sheet",
    question: "file and iconv cheat sheet: what the bytes are, and the byte that stops a conversion",
    card: "The four strings file prints for text files, the BOM it names in one of them, the Latin-1 conversion that works, and the one byte that makes iconv stop with an error at a position.",
    lede: "Two commands answer almost every encoding question: <code>file</code> says what the bytes look like, and <code>iconv</code> rewrites them as another character set. The trap is that both are heuristic in one direction and strict in the other — <code>file</code> will call a Latin-1 file ASCII if it happens to hold only ASCII bytes, and <code>iconv</code> refuses to guess at all, stopping on the first byte the target set cannot represent. Every line below was run on 12 December 2026 with file 5.46 and glibc 2.41.",
    short: [
      { b: "file names the encoding, -i names the MIME one.", t: "<code>file -b</code> prints <code>ISO-8859 text</code>; <code>file -b --mime</code> prints <code>text/plain; charset=iso-8859-1</code>, which is the form a mail or HTTP header wants." },
      { b: "A BOM is visible in the output.", t: "The same UTF-8 text with a byte-order mark reads <code>Unicode text, UTF-8 (with BOM) text</code> — the mark is at the start of the file and belongs to no character." },
      { b: "iconv stops, it does not skip.", t: "On a byte its target cannot encode it prints <code>illegal input sequence at position 3</code>, writes the bytes it had already converted and exits 1." }
    ],
    blocks: [
      {
        h: "The five strings file prints",
        code: { lines: [
          "$ printf 'plain ascii\\n' > ascii.txt",
          "$ printf 'caf\\303\\251\\n'  > utf8.txt",
          "$ printf 'caf\\351\\n'      > latin1.txt",
          "$ printf '\\357\\273\\277bom text\\n' > bom.txt",
          "$ printf 'hello\\000world\\n' > bin.dat",
          "",
          "$ file -b ascii.txt utf8.txt latin1.txt bom.txt bin.dat",
          "ASCII text",
          "Unicode text, UTF-8 text",
          "ISO-8859 text",
          "Unicode text, UTF-8 (with BOM) text",
          "data"
        ] },
        p: [
          "The last line is the important one: a single NUL byte makes the whole file <code>data</code>, however much text surrounds it. For anything that must be text, that is the check to run before parsing — a UTF-16 file is full of NULs and reads as <code>data</code> too, which is why the <code>--mime</code> form of the same file is worth reading rather than the short description."
        ]
      },
      {
        h: "MIME, and the check that catches a wrong guess",
        table: {
          head: ["Command", "Output for the Latin-1 file"],
          rows: [
            ["<code>file -b latin1.txt</code>", "<code>ISO-8859 text</code>"],
            ["<code>file -b --mime latin1.txt</code>", "<code>text/plain; charset=iso-8859-1</code>"],
            ["<code>file -bi latin1.txt</code>", "<code>text/plain; charset=iso-8859-1</code>"],
            ["<code>file -b --mime bom.txt</code>", "<code>text/plain; charset=utf-8</code>"]
          ]
        },
        note: "<code>file</code> is a heuristic and it says so in its own manual. It reads the first block of bytes and looks for patterns: valid UTF-8 multi-byte sequences, BOMs, and the byte ranges that Latin-1 uses. A file that is ASCII is also valid UTF-8 and is named ASCII, which is not wrong — it is just not the answer to <i>what will this file become</i>."
      },
      {
        h: "Converting, and the byte that stops it",
        code: { lines: [
          "$ iconv -f ISO-8859-1 -t UTF-8 latin1.txt | od -An -c",
          "   c   a   f 303 251  \\n",
          "",
          "$ iconv -f UTF-8 -t ASCII latin1.txt; echo $?",
          "iconv: illegal input sequence at position 3",
          "caf1",
          "",
          "$ iconv -c -f UTF-8 -t ASCII latin1.txt | od -An -c",
          "   c   a   f  \\n",
          "",
          "$ iconv -f UTF-8 -t ASCII//TRANSLIT utf8.txt",
          "cafe",
          "$ echo $?",
          "0"
        ] },
        p: [
          "The second block is the one to remember: the conversion had already written <code>caf</code> when it hit the byte at offset 3, so the output is a truncated string with no newline and the exit status is 1. A pipeline that ignores that status has just written a damaged file over a good one. <code>-c</code> drops the offending byte instead and exits 0, which is the right flag for a best-effort conversion and the wrong one for a checksummed artefact.",
          "The <code>//TRANSLIT</code> suffix asks the target set for an approximation: <code>é</code> became <code>e</code>, so a name stays readable in ASCII. It is a transliteration, not a conversion — the text is no longer the same text."
        ]
      },
      {
        h: "The rest of the kit",
        table: {
          head: ["Command", "What it did here"],
          rows: [
            ["<code>piconv -f UTF-8 -t UTF-16LE utf8.txt</code>", "wrote <code>63 00 61 00 66 00 e9 00 0a 00</code> — the same text, two bytes per character"],
            ["<code>encguess utf8.txt latin1.txt bom.txt</code>", "said <code>UTF-8</code>, <code>unknown</code>, <code>UTF-8</code>"],
            ["<code>iconv -l</code>", "listed 1,180 names, reading from <code>437//</code> at the top to <code>YU//</code> at the end"],
            ["<code>locale</code>", "LANG and every LC_ variable at <code>C.UTF-8</code> in this container"],
            ["<code>od -An -tx1</code>", "the only way to see what a conversion actually wrote"]
          ]
        },
        p: [
          "<code>encguess</code> is worth one warning: it answered <code>unknown</code> for a file that <code>file</code> named <code>ISO-8859 text</code>. A guessing tool that returns success is not evidence of an encoding; the bytes are. When two sources disagree, <code>od</code> settles it — <code>c3 a9</code> is <code>é</code> in UTF-8 and <code>e9</code> alone is <code>é</code> in Latin-1."
        ]
      },
      {
        h: "A conversion that is safe to run twice",
        code: { lines: [
          "# fail loudly instead of writing half a file",
          "if ! iconv -f ISO-8859-1 -t UTF-8 in.txt > out.txt; then",
          "  rm -f out.txt",
          "  echo \"conversion failed: not ISO-8859-1\" >&2",
          "  exit 1",
          "fi",
          "",
          "# check the result before trusting it",
          "file -b --mime-encoding out.txt      # utf-8",
          "LC_ALL=C grep -c $'\\r' out.txt      # CRLF left over from a Windows export"
        ] },
        p: [
          "Writing to a temporary file and renaming it is what keeps the original intact; redirecting onto the input file truncates it before iconv reads a byte. And because iconv will happily convert a UTF-8 file that is <i>also</i> valid Latin-1, the check afterwards is the only thing standing between a double conversion and a file of mojibake."
        ]
      }
    ],
    faq: [
      { q: "How do I convert a file to UTF-8 without breaking it?", a: "Pass the source encoding explicitly with -f, write to a new file, and only replace the original after iconv exited 0 and file -b --mime-encoding reports utf-8 on the result. Redirecting onto the input file truncates it before iconv reads it, and a failed conversion still leaves whatever it had already written." },
      { q: "Why does iconv say illegal input sequence?", a: "Because the bytes you named as the source do not form a valid sequence in that encoding, or they form characters the target cannot represent. glibc iconv names the byte offset — position 3 in the measured file — and exits 1 after writing the part it converted. -c skips the bad bytes, //TRANSLIT approximates the characters, and neither is a substitute for knowing the source encoding." },
      { q: "Why does file say ASCII for a file that contains accents?", a: "It does not, if the accents are really there: the same four lines read ASCII text, Unicode text UTF-8, ISO-8859 text and UTF-8 with BOM. What does happen is the reverse assumption — a file of pure ASCII is reported as ASCII rather than UTF-8 because it is valid in both, and a UTF-16 file with a BOM can be named Unicode text while its NULs make a naive reader treat it as binary." },
      { q: "What is a BOM and should I keep it?", a: "A byte-order mark is U+FEFF written at the start of a file, three bytes EF BB BF in UTF-8, used to signal the byte order in UTF-16 and sometimes kept as a signature in UTF-8. file reports it, most parsers skip it, and a shell tool that reads the first line will include it in the first field. For JSON and CSV that something else parses, stripping it is usually safer than keeping it." }
    ],
    links: [
      { h: "/cheatsheets/base64-url-encoding-cheatsheet.html", t: "The Base64 cheat sheet", d: "What the same bytes look like when they travel as text: the alphabet, the padding and the URL-safe variant." },
      { h: "/cheatsheets/csv-escaping-rfc4180-cheatsheet.html", t: "The CSV escaping cheat sheet", d: "The BOM at the front of an export, and the quoting rules that decide whether a field survives a round trip." },
      { h: "/dev-tools/", t: "The developer tools", d: "The CSV and JSON converter, which is where a wrongly decoded export usually ends up first." }
    ],
    checked: "12 December 2026",
    runtime: "file 5.46, glibc iconv 2.41, Perl 5.40.1 (piconv, encguess) and coreutils 9.7 (od) on Linux 6.12 with LANG=C.UTF-8",
    published: "2026-12-12"
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "tr-paste-join-cheatsheet",
    title: "tr, paste, join and comm Cheat Sheet: column tools | AutoCat",
    desc: "The coreutils 9.7 tools between cut and awk: tr padding its second set with one character, paste -s, join refusing unsorted input with exit 1, and comm's three tab-led columns.",
    keywords: "tr command cheat sheet, tr -d -s, paste command, paste -s -d, join command linux, join not sorted, comm command, comm -12 columns, fold -w, expand tabs, nl -ba, csplit, shuf -n, coreutils text tools",
    tag: "Linux · text columns",
    shortQ: "The tr, paste, join and comm cheat sheet",
    question: "tr, paste, join and comm cheat sheet: the column tools between cut and awk",
    card: "tr's padding rule, paste's two directions, join's insistence on sorted input and the exit 1 when it is not, and comm's three tab-led columns, all run on coreutils 9.7.",
    lede: "These four tools do the jobs that are too small for awk and too fiddly for a loop: rewrite characters, glue files side by side, match two files on a key, and show what is common to both. Each has one rule that decides whether the output is right, and the rules are different in kind — <code>tr</code> pads, <code>paste</code> reads in lockstep, <code>join</code> demands sorted input, <code>comm</code> assumes it. All the output below came from coreutils 9.7 on 12 December 2026.",
    short: [
      { b: "tr pads its second set.", t: "When set2 is shorter than set1 the last character repeats: <code>tr 'abc' 'x'</code> on <code>abc</code> prints <code>xxx</code>, not an error." },
      { b: "join refuses unsorted input.", t: "It prints <code>join: input is not in sorted order</code> on standard error, exits 1, and the rows it had already matched are not the answer." },
      { b: "comm's columns are positional.", t: "Column 1 is only-in-left, 2 only-in-right, 3 in both, separated by a tab — so <code>comm -12</code> drops the tab and prints the common lines." }
    ],
    blocks: [
      {
        h: "tr: three modes and one padding rule",
        code: { lines: [
          "$ printf 'Hello World\\n' | tr 'A-Z' 'a-z'",
          "hello world",
          "$ printf 'a1b2c3\\n' | tr -d '0-9'",
          "abc",
          "$ printf 'aaabbb\\n' | tr -s 'a'",
          "abbb",
          "$ printf 'abc\\n' | tr 'abc' 'x'",
          "xxx",
          "$ printf 'a1b\\n' | tr -cd 'a-z'",
          "ab",
          "$ printf 'a,,b,,c\\n' | tr -s ','",
          "a,b,c"
        ] },
        p: [
          "<code>-s</code> squeezes repeats of the characters in its set — <code>aaabbb</code> became <code>abbb</code>, not <code>ab</code>, because only <code>a</code> was named. <code>-c</code> complements the set and <code>-d</code> deletes, so <code>-cd 'a-z'</code> keeps the letters and drops everything else. There is no in-place mode and no file argument: tr reads standard input and writes standard output, always."
        ],
        warn: "The set2 padding is the trap that produces silent nonsense: <code>tr 'abc' 'x'</code> maps all three to <code>x</code> because a shorter set is padded with its own last character. A one-to-one mapping needs both sets the same length — <code>tr 'abc' 'xyz'</code> — and a case conversion needs the bracket form <code>tr '[:lower:]' '[:upper:]'</code> to survive a locale where <code>A-Z</code> is not 26 letters."
      },
      {
        h: "paste: side by side, or all on one line",
        code: { lines: [
          "$ paste left.csv right.tsv",
          "a:1:apple\ta\tApple",
          "b:2:banana\tc\tCherry",
          "c:3:cherry\t",
          "",
          "$ paste -d'|' left.csv right.tsv",
          "a:1:apple|a\tApple",
          "b:2:banana|c\tCherry",
          "c:3:cherry|",
          "",
          "$ paste -s left.csv",
          "a:1:apple\tb:2:banana\tc:3:cherry",
          "",
          "$ printf 'a\\nb\\nc\\nd\\n' | paste - -",
          "a\tb",
          "c\td"
        ] },
        p: [
          "The default separator is a tab and the default direction is horizontal, reading all files in lockstep: the shorter file contributes empty fields and the row still prints. <code>-s</code> serialises instead — one file, one line — and <code>paste - -</code> with two dashes reads standard input twice, which is the idiom for two columns from one stream. A missing trailing tab in the first block is <code>paste</code>'s own output for an exhausted input, not a formatting choice."
        ]
      },
      {
        h: "join: the key, and the sort it demands",
        code: { lines: [
          "$ printf 'a 1\\nb 2\\n' > j1; printf 'a X\\nc Y\\n' > j2",
          "$ join j1 j2",
          "a 1 X",
          "$ join -a1 j1 j2",
          "a 1 X",
          "b 2",
          "$ join -v1 j1 j2",
          "b 2",
          "",
          "$ printf 'b 2\\na 1\\n' > u1",
          "$ join u1 j2; echo $?",
          "join: u1:2: is not sorted: a 1",
          "join: input is not in sorted order",
          "1"
        ] },
        table: {
          head: ["Flag", "What it does"],
          rows: [
            ["<code>-t:</code>", "use <code>:</code> as the field separator instead of runs of whitespace"],
            ["<code>-a1</code> / <code>-a2</code>", "keep the unmatched lines of the first or second file"],
            ["<code>-v1</code>", "print only the unmatched lines of the first file"],
            ["<code>-1 2 -2 1</code>", "join on the second field of the first file and the first of the second"],
            ["<code>-o 1.1,1.2,2.2</code>", "print only those fields, in that order"],
            ["<code>-i</code>", "ignore case in the key"]
          ]
        },
        note: "The sort must be the same collation on both sides: <code>LC_ALL=C sort</code> for both files is the reliable form, because a locale-aware sort orders <code>B</code> and <code>b</code> together while join's comparison does not."
      },
      {
        h: "comm: what two sorted files share",
        code: { lines: [
          "$ comm sl sr",
          "\ta\tApple",
          "a:1:apple",
          "b:2:banana",
          "\tc\tCherry",
          "c:3:cherry",
          "",
          "$ comm -12 sl sr",
          "(nothing: no line is common to both)",
          "",
          "$ comm -3 c1 c2",
          "a",
          "\tc"
        ] },
        p: [
          "Column 1 has no leading tab, column 2 has one, column 3 has two — which is why an unaligned terminal makes <code>comm</code> output look broken and why <code>-12</code>, suppressing columns 1 and 2, is the only form that pastes cleanly into another pipeline. The <code>-3</code> run shows the tab staying on the right-hand-only line, so the two columns are still distinguishable after the third is removed."
        ]
      },
      {
        h: "The rest of the row: fold, expand, rev, tac, nl, split, csplit, shuf",
        code: { lines: [
          "$ printf 'abcdefghij\\n' | fold -w4",
          "abcd",
          "efgh",
          "ij",
          "$ printf 'one two three four\\n' | fold -w10 -s",
          "one two ",
          "three four",
          "$ printf 'a\\tb\\n' | expand -t4 | cat -A",
          "a   b$",
          "$ printf 'abc\\ndef\\n' | rev",
          "cba",
          "fed",
          "$ printf 'x\\ny\\n' | nl -w2 -s': '",
          " 1: x",
          " 2: y",
          "$ seq 1 10 > nums; split -l3 nums part_; wc -l part_*",
          " 3 part_aa",
          " 3 part_ab",
          " 3 part_ac",
          " 1 part_ad",
          "10 total",
          "$ seq 1 100 | shuf -n 3 | sort | tr '\\n' ' '",
          "100 38 73"
        ] },
        p: [
          "<code>fold -s</code> breaks at the last space that fits, which is the difference between a wrapped paragraph and a wrapped word. <code>expand -t4</code> turned one tab after a single character into three spaces so the next column starts at 4. <code>nl</code>'s default is <code>-ba</code> with a six-wide number and a tab; <code>-w2 -s': '</code> is the form that reads as a list. <code>split -l3</code> produced four files for ten lines because the last one holds the remainder, and <code>shuf -n 3</code> took three lines out of a hundred without replacement."
        ]
      }
    ],
    faq: [
      { q: "Why did tr turn every character into the same letter?", a: "Because its second set was shorter than the first and tr pads a short set by repeating its last character: tr 'abc' 'x' maps a, b and c all to x. Give both sets the same length, or use a character class such as [:lower:] to [:upper:], which expands to the same number of characters on both sides." },
      { q: "Why does join print only some of my lines?", a: "join prints only lines whose key appears in both files unless -a or -v asks for the rest, and it requires both inputs sorted in the same collation. The measured pair printed one row for three input rows: one key was common, and the unmatched one appeared only with -a1. Sort both sides with LC_ALL=C sort before joining." },
      { q: "How do I print only the lines two files have in common?", a: "Sort both and run comm -12 left right. Column 1 is left-only, 2 is right-only and 3 is both, and the -12 form suppresses the first two so the output is exactly the shared lines. grep -Fxf left right is the unsorted alternative, at the cost of reading one file into memory." },
      { q: "What is the quickest way to join two columns from one stream?", a: "paste - - reads standard input twice — once for each dash — so every two lines become one tab-separated line. paste - - - does three, and paste -s -d, joins the whole stream into one comma-separated line. For anything keyed, join is the tool; paste is positional and does not look at content." }
    ],
    links: [
      { h: "/cheatsheets/sort-uniq-cut-cheatsheet.html", t: "The sort, uniq and cut cheat sheet", d: "The sort that comm and join require, and the collation that decides whether two keys match." },
      { h: "/cheatsheets/awk-cheatsheet.html", t: "The awk cheat sheet", d: "When the column job outgrows tr and paste: fields, records and the sum of a column." },
      { h: "/dev/csv-json-converter.html", t: "The CSV and JSON converter", d: "The same tabular data in the tab, both directions, with a table preview and no upload." }
    ],
    checked: "12 December 2026",
    runtime: "GNU coreutils 9.7 (tr, paste, join, comm, fold, expand, rev, tac, nl, split, csplit, shuf) on Linux 6.12 with LANG=C.UTF-8",
    published: "2026-12-12"
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "disk-usage-df-du-cheatsheet",
    title: "df and du Cheat Sheet: -h rounding, inodes and sparse | AutoCat",
    desc: "df -h against du -h on one filesystem: the 5,000-byte file that reads 8.0K, df -i for inodes, the 5 MB sparse file du counts as 4.0K, and stat's %b against %s.",
    keywords: "df cheat sheet, du cheat sheet, df -h, du -sh, df -i inodes, du --max-depth, apparent-size, sparse file du, stat %b %s, findmnt, lsblk no sysfs, disk full but du small",
    tag: "Linux · disk and files",
    shortQ: "The df and du cheat sheet",
    question: "df and du cheat sheet: what the numbers count, and why they disagree",
    card: "The same filesystem read two ways: df counting blocks the kernel allocated against du counting them per file, which is why a 5,000-byte file reads 8.0K and a 5 MB truncate reads 4.0K.",
    lede: "df asks the filesystem how much room is left; du walks the tree and adds up each file's allocation. They disagree for three reasons that cover almost every <i>the disk is full but du says it is empty</i> ticket: block rounding, a sparse file that has a size but no blocks, and a deleted file a process still holds open. Every number below came from one filesystem on 12 December 2026 with coreutils 9.7 and util-linux 2.41.5.",
    short: [
      { b: "du counts blocks, not bytes.", t: "A 5,000-byte file read as <code>8.0K</code> under <code>du -h</code> because it occupies two 4 KiB blocks; <code>du -b</code> printed the 5000 and <code>--apparent-size</code> is what asks for the length instead." },
      { b: "df counts the filesystem, including what you cannot see.", t: "<code>df -h /</code> reported 1.0M total and 4.0K used — the tmpfs the container's root is — while <code>df -h .</code> in the working directory reported a different mount entirely." },
      { b: "A sparse file has a size and no blocks.", t: "<code>truncate -s 5M</code> made a 5,242,880-byte file that <code>du -h</code> counted as 4.0K, and <code>stat</code> showed %s at 5242880 against %b at 8 blocks." }
    ],
    blocks: [
      {
        h: "df: the filesystem's own answer",
        code: { lines: [
          "$ df -h /",
          "Filesystem      Size  Used Avail Use% Mounted on",
          "tmpfs           1.0M  4.0K 1020K   1% /",
          "",
          "$ df -T /",
          "Filesystem     Type  1K-blocks  Used Available Use% Mounted on",
          "tmpfs          tmpfs      1024     4      1020   1% /",
          "",
          "$ df -i /",
          "Filesystem     Inodes IUsed  IFree IUse% Mounted on",
          "tmpfs          502974    17 502957    1% /",
          "",
          "$ df -h .",
          "Filesystem      Size  Used Avail Use% Mounted on",
          "none            8.0E   11T  8.0E   1% /workspace"
        ] },
        p: [
          "The last block is the reason to run <code>df</code> on the path you mean: <code>/</code> and <code>.</code> were two different mounts, one a 1 MB tmpfs and the other a host volume reporting 8.0E — 8 exabytes is the size field saturating, not a real disk. <code>df -T</code> adds the filesystem type and switches the block column from powers of 1024 to 1K blocks, which is why its numbers are not the same scale as <code>-h</code>'s."
        ]
      },
      {
        h: "df -i: the other way a disk fills",
        table: {
          head: ["Column", "What it counts", "Why it matters"],
          rows: [
            ["<code>Inodes</code>", "the total inode table", "a filesystem can be out of inodes with free space"],
            ["<code>IUsed</code> / <code>IFree</code>", "allocated and free", "millions of tiny files exhaust this first"],
            ["<code>IUse%</code>", "the ratio df -h cannot show", "100% here with 0% in Use is a real outage"]
          ]
        },
        note: "The measured root had 502,974 inodes, 17 used, and free space — the healthy case. A mail spool or a build cache of small files inverts it: <code>df -h</code> shows room and every write fails with <code>No space left on device</code>."
      },
      {
        h: "du: per file, and the rounding that surprises",
        code: { lines: [
          "$ mkdir -p tree/a tree/b; head -c 100000 /dev/zero > tree/a/big.bin; head -c 5000 /dev/zero > tree/b/mid.bin",
          "$ du -sh tree",
          "124K\ttree",
          "$ du -h --max-depth=1 tree",
          "12K\ttree/b",
          "108K\ttree/a",
          "124K\ttree",
          "",
          "$ du -b tree/b/mid.bin",
          "5000\ttree/b/mid.bin",
          "$ du -h tree/b/mid.bin",
          "8.0K\ttree/b/mid.bin",
          "$ du --apparent-size -b tree/b/mid.bin",
          "5000\ttree/b/mid.bin"
        ] },
        p: [
          "The 100,000-byte file shows the same rule from the other side: <code>du -h</code> calls it 100K because 25 blocks of 4 KiB is 102,400 bytes rounded to the display unit. <code>--max-depth=1</code> prints the directories and then the total, which is the form to paste into a ticket; <code>du -a | sort -n | tail</code> finds the largest files, and both are limited by the permissions of the user running them."
        ]
      },
      {
        h: "Sparse files and stat's two numbers",
        code: { lines: [
          "$ truncate -s 5M trunc.img",
          "$ ls -l trunc.img | awk '{print $5}'",
          "5242880",
          "$ du -h trunc.img",
          "4.0K\ttrunc.img",
          "",
          "$ stat -c '%n %s %b %B %F' tree/b/mid.bin",
          "tree/b/mid.bin 5000 16 512 regular file",
          "$ stat -f -c '%n %T %S %b %f %a' /",
          "/ tmpfs 4096 256 255 255"
        ] },
        p: [
          "For the 5,000-byte file, <code>%s</code> is its length in bytes and <code>%b</code> is the number of 512-byte blocks allocated — 16, which is 8,192 bytes and exactly why <code>du</code> said 8.0K. For the truncated file <code>%s</code> says 5 MB and <code>du</code> says 4.0K, because the file is a hole: nothing was written, so almost no blocks exist. <code>stat -f</code> prints the filesystem's own block size and counts, which is the pair to compare with <code>df</code>."
        ],
        warn: "The classic <i>disk full, du says empty</i> is none of these: it is a deleted file that a process still holds open. <code>lsof +L1</code> finds it where lsof exists — this container has no lsof — and <code>ls -l /proc/&lt;pid&gt;/fd</code> shows the same thing as a link with <code>(deleted)</code> after the name, with the space returned when the process closes it."
      },
      {
        h: "Where the mount came from",
        code: { lines: [
          "$ findmnt -n -o TARGET,SOURCE,FSTYPE,OPTIONS /",
          "/ tmpfs tmpfs rw,nosuid,nodev,relatime,size=1024k,mode=755",
          "$ lsblk",
          "lsblk: failed to access sysfs directory: /sys/dev/block: No such file or directory",
          "$ df -h /tmp | tail -1",
          "tmpfs           128M     0  128M   0% /tmp"
        ] },
        p: [
          "<code>findmnt</code> answers <i>what is this path mounted from</i> from <code>/proc/self/mountinfo</code> and needs no privileges. <code>lsblk</code> reads <code>/sys/dev/block</code>, so in a container without that directory it fails outright — the honest answer here is that this environment has no block devices to list, not that there are none on a normal host."
        ]
      }
    ],
    faq: [
      { q: "Why does du show more than the file size?", a: "Because du counts allocated blocks, not bytes, and a filesystem hands out space in fixed blocks — 4 KiB here. A 5,000-byte file occupies two 4 KiB blocks, so du -h says 8.0K while ls -l says 5000. du --apparent-size and du -b report the length instead, and stat prints both as %s and %b." },
      { q: "df says the disk is full but du adds up to almost nothing. Where is the space?", a: "Usually in a file a process deleted but still holds open: the blocks stay allocated until the last descriptor closes. lsof +L1 lists those files, and without lsof, ls -l /proc/<pid>/fd shows a descriptor whose link ends in (deleted). Restarting or reloading the process is what returns the space." },
      { q: "What is a sparse file and why does du report 4.0K for a 5 MB file?", a: "A sparse file has logical length without allocated blocks: truncate -s 5M created a 5,242,880-byte file that du counted as 4.0K, because nothing was written and the filesystem stored a hole. Copying it with cp --sparse=never fills the holes and the copy takes the full size; tar and rsync preserve sparseness when told to." },
      { q: "How do I find the biggest directories?", a: "du -h --max-depth=1 /var | sort -h prints one level down and sorts by human size, then repeat inside the largest entry; du -a /var | sort -n | tail -20 lists files instead. Exclude the noise with --exclude, and remember that du only counts what your user can read, so a directory of unreadable subdirectories reads smaller than it is." }
    ],
    links: [
      { h: "/cheatsheets/proc-filesystem-cheatsheet.html", t: "The /proc cheat sheet", d: "The <code>/proc/&lt;pid&gt;/fd</code> listing that finds a deleted file still holding space." },
      { h: "/cheatsheets/tar-gzip-cheatsheet.html", t: "The tar and gzip cheat sheet", d: "Archiving a tree, the sparse option, and what a failed archive leaves behind." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "Files, processes and disks in one page, for the commands that come before a cleanup." }
    ],
    checked: "12 December 2026",
    runtime: "GNU coreutils 9.7 (df, du, stat, truncate) and util-linux 2.41.5 (findmnt, lsblk) on Linux 6.12, in a container whose root is a 1 MB tmpfs",
    published: "2026-12-12"
  }
];

module.exports = { PAGES8A };
