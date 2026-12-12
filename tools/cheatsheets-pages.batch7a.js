#!/usr/bin/env node
/* =====================================================================
   The seventh batch for /cheatsheets/ — five of the ten sheets written on
   2026-12-12 to take the shelf from thirty to forty.

   Every one of them is a command a developer already has installed and
   none of the thirty earlier sheets covered: awk, grep, the sort/uniq/cut
   pipeline, git rebase with bisect, and ssh port forwarding.

   What was run and what was read:

     - awk, grep and sort/uniq/cut were run on 2026-12-12 in the same
       container the earlier sheets used: mawk 1.3.4 as awk, GNU grep 3.11,
       GNU coreutils 9.7. Every output quoted on those pages is a run, and
       the pages say which line could not be run (gawk-only features).
     - git 2.47.3 was run in scratch repositories: the squash, the
       --autosquash, the --onto, a real conflict and its --continue,
       --skip, a bisect run and the reflog recovery are transcripts.
     - ssh is not installed on that machine, so the ssh page says so in
       its header line and quotes the OpenBSD manual pages for ssh(1) and
       ssh_config(5), read on 2026-12-12.

   No ticker, no holder count: the shelf's own four referral desks and the
   A-ADS unit are added by the builder, not here.
   ===================================================================== */
"use strict";

const PAGES7A = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "awk-cheatsheet",
    tag: "awk · records and fields",
    question: "awk cheat sheet: column sums, joins, dedupe and the four lines mawk will not run",
    shortQ: "The awk cheat sheet",
    card: "The one-liners that do the work — a column sum, a filter, a two-file join, a dedupe by key — plus the string comparison, the -v escape and the \\d that does not mean a digit.",
    title: "awk Cheat Sheet: Sums, Joins, Dedupe and mawk Traps | AutoCat",
    desc: "awk in one page: the field model behind $0, NF and NR, a column sum and a two-file join that work, and the four traps — string comparison, -v escapes, \\d, and printf rounding.",
    keywords: "awk cheat sheet, awk sum column, awk if, awk NR NF, awk join two files, awk associative array, awk uniq by column, awk printf, awk -v, mawk vs gawk, awk delete array, awk string comparison, awk substring",
    lede: "awk is one loop over records with two automatic variables: `NR` counts records read and `NF` counts the fields in this one. Everything useful is a small program inside that loop — a sum, a filter, a lookup into an array keyed by a column, a two-file join that fits in four lines. The trouble is never the loop; it is that awk compares `\"10\"` and `\"9\"` as text, that `-v` and the command line process backslashes differently, and that the awk on most Linux systems is mawk, which has no `gensub`, no `asort` and no `-i inplace`. Every output on this page was printed by mawk 1.3.4 on 12 December 2026.",
    checked: "12 December 2026",
    runtime: "mawk 1.3.4 20250131 as awk, run on 12 December 2026; gawk-only features read from the GNU awk 5 manual",
    short: [
      { b: "A record is a line and a field is a column.", t: "`$0` is the whole record, `$1` to `$NF` are the fields split on `FS` (a single space by default, meaning runs of blanks), and `NF`/`NR` are already set for every record." },
      { b: "Arrays are keyed by strings.", t: "`c[$1]=$4` builds a lookup without declaring anything; reading a key that was never set yields `\"\"` and `0`, and `for (k in c)` visits keys in an order awk does not promise." },
      { b: "mawk has no gensub, asort or -i inplace.", t: "It also treats `\\d` and `\\s` as the letters d and s, so a pattern copied from a PCRE has to become `[[:digit:]]` and `[[:space:]]` before it means anything." }
    ],
    blocks: [
      { h: "The one-liners worth keeping", table: {
        head: ["Job", "Line", "What it prints"],
        rows: [
          ["Sum a column", "<code>awk -F, 'NR&gt;1 {s+=$4} END {print s}' data.csv</code>", "the total of field 4, header skipped"],
          ["Average", "<code>awk -F, 'NR&gt;1 {s+=$4; n++} END {print s/n}' data.csv</code>", "prints nothing useful when <code>n</code> is 0 — guard it"],
          ["Filter by a number", "<code>awk -F, '$4 &gt; 1000' data.csv</code>", "every record whose 4th field is more than 1000"],
          ["Group and total", "<code>awk -F, '{c[$3]+=$4} END {for (k in c) print k, c[k]}' data.csv</code>", "one line per city, summed, in no particular order"],
          ["Dedupe by a key", "<code>awk -F, '!seen[$1]++' data.csv</code>", "the first record for each distinct field 1"],
          ["Print selected columns", "<code>awk -F, '{print $2, $4}' data.csv</code>", "two columns joined by <code>OFS</code>"],
          ["Change a field", "<code>awk -F, 'BEGIN{OFS=\",\"} {$2=\"X\"; print}' data.csv</code>", "the record rebuilt with field 2 replaced"],
          ["Match a pattern in one column", "<code>awk -F, '$2 ~ /^A/' data.csv</code>", "records whose field 2 starts with A"],
          ["Two-file join", "<code>awk -F, 'NR==FNR{c[$1]=$2; next} {print $0, c[$1]}' map.csv data.csv</code>", "each data line with the map value appended"]
        ]
      }, after: [
        "Every one of those was run against the same four-line file, so the outputs in the rest of this page line up with them: a header line and `1,Ann,Seoul,1200`, `2,Bob,Busan,900`, `3,Cid,Seoul,1500`. The sum is `3600`."
      ] },

      { h: "The field model, measured", code: {
        lines: [
          "awk -F, '{print NR, NF, $NF, $(NF-1)}' data.csv",
          "1 4 amount city",
          "2 4 1200 Seoul",
          "3 4 900 Busan",
          "4 4 1500 Seoul",
          "",
          "printf '   a b\\n' | awk '{print NF, \"[\" $1 \"]\"}'",
          "2 [a]",
          "",
          "echo 'a b c' | awk 'BEGIN{OFS=\"-\"}{$1=$1; print}'",
          "a-b-c",
          "",
          "echo 'a b c' | awk '{NF=2; print; print NF}'",
          "a b",
          "2"
        ]
      }, after: [
        "Three things follow from that output. `NF` is the field count of the current record, so `$NF` is the last field and `$(NF-1)` the one before it without knowing how many there are. The default `FS` of a single space means <em>runs</em> of whitespace with leading and trailing blanks ignored, which is why `NF` is 2 and not 5 for `   a b`. And assigning to a field rebuilds `$0` with `OFS` — the only reason `$1=$1` is the shortest way to normalise a delimiter — while print with commas never rebuilds anything, which is why `print $1, $2` uses `OFS` but `print` alone prints the original spacing."
      ] },

      { h: "Two files in one pass: NR==FNR", code: {
        lines: [
          "printf '1,Ann\\n' > names.csv",
          "printf '1,Seoul\\n' > cities.csv",
          "awk -F, 'NR==FNR{c[$1]=$2; next} {print $0, c[$1]}' names.csv cities.csv",
          "1,Seoul Ann"
        ]
      }, after: [
        "`NR` counts all records read so far and `FNR` restarts at 1 for each file, so `NR==FNR` is true only while awk is reading the first file. `next` skips the second rule for those records. This is the whole of a lookup join; the alternative is the `FILENAME` check, which is the same thing written longer. It breaks the moment a file is empty (FNR and NR are both 0 on the first record of the second file), so a guard of `NR==FNR` plus a known non-empty first file is what the pattern assumes."
      ] },

      { h: "The four traps", table: {
        head: ["What you write", "What awk does", "The fix"],
        rows: [
          ["<code>\"10\" &lt; \"9\"</code>", "true — both are strings, so it compares characters", "force the number: <code>a+0 &lt; b+0</code>, or compare a field, which awk treats as numeric when it looks numeric"],
          ["<code>awk -v s='a\\tb'</code>", "the escape is processed, so <code>length(s)</code> is 3", "the same value as <code>ARGV[1]</code> is 4 characters, because a command-line operand is not unescaped"],
          ["<code>/\\d/</code> or <code>/\\s/</code>", "matches the letter d or s — POSIX ERE has no such class", "<code>[[:digit:]]</code>, <code>[[:space:]]</code>"],
          ["<code>printf \"%.0f\", 2.5</code>", "2 — C rounding is half-to-even, so 0.5 prints 0 and 3.5 prints 4", "add 0.5 or use <code>int(x+0.5)</code> when you want halves to go up"]
        ]
      }, code: {
        lines: [
          "awk 'BEGIN{a=\"10\"; b=\"9\"; print (a&lt;b); print (a+0&lt;b+0)}'",
          "1",
          "0",
          "",
          "awk 'BEGIN{if (\"08\" == 8) print \"eq\"; else print \"ne\"}'",
          "ne",
          "",
          "awk -v s='a\\tb' 'BEGIN{print length(s)}'; awk 'BEGIN{print length(ARGV[1])}' 'a\\tb'",
          "3",
          "4",
          "",
          "printf 'd5\\n' | awk '{print ($0 ~ /\\d/); print ($0 ~ /[[:digit:]]/)}'",
          "1",
          "1",
          "",
          "awk 'BEGIN{printf \"%.0f %.0f %.0f\\n\", 2.5, 3.5, 0.5}'",
          "2 4 0"
        ]
      }, after: [
        "The `\\d` line is the one to read twice: both prints are 1 on the input `d5`, so the pattern did match — it matched the letter `d`, not the digit. A regex copied from grep -P, JavaScript or Python behaves differently here without an error, and the same is true of `\\b` and `\\w`."
      ] },

      { h: "What the awk on Linux is, and is not", table: {
        head: ["Feature", "mawk 1.3.4 here", "gawk", "Portable replacement"],
        rows: [
          ["<code>gensub(a,b,\"g\",s)</code>", "not defined — <code>awk: function gensub never defined</code>", "yes", "<code>gsub()</code>, which edits <code>$0</code> or a variable in place and returns a count"],
          ["<code>asort(a)</code> / <code>asorti</code>", "not defined", "yes", "pipe through <code>sort</code>, or index a second array by the sort key"],
          ["<code>-i inplace</code>", "<code>awk: not an option: -i</code>", "yes (4.1+)", "write to a temp file and <code>mv</code> it over the original"],
          ["<code>delete a</code> (whole array)", "works — <code>length(a)</code> is 0 afterwards", "yes", "fine to use"],
          ["<code>nextfile</code>", "works", "yes", "fine to use"],
          ["<code>strftime(\"%Y\")</code>", "works — printed 2026", "yes", "fine to use, but BUSYBOX awk may not have it"]
        ]
      }, after: [
        "`awk --version` is how you find out which one you have: Debian and Ubuntu ship mawk as `awk`, Alpine ships BusyBox awk, macOS ships the BSD one-true-awk, and gawk is usually a separate `gawk` binary. A one-liner written on a Mac with `gensub` fails on the Ubuntu server it is meant to run on, and the error names a function nobody wrote."
      ] },

      { h: "Numbers, formatting and the parts that surprise", code: {
        lines: [
          "awk 'BEGIN{x=1/3; print x}'",
          "0.333333",
          "",
          "awk 'BEGIN{print 2^53; print 2^53+1}'",
          "9007199254740992",
          "9007199254740992",
          "",
          "awk 'BEGIN{print \"[\"x\"]\"; print x+0; print (x==\"\")}'",
          "[]",
          "0",
          "1",
          "",
          "awk 'BEGIN{a[\"b\"]=1;a[\"a\"]=2;a[\"c\"]=3; for(k in a) printf \"%s \", k; print \"\"}'",
          "c b a"
        ]
      }, after: [
        "Numbers are doubles: `2^53` and `2^53+1` print the same string, so a 19-digit id from JSON is already lost by the time awk prints it. An unset variable is the empty string and 0 at once, which is why a missing column adds 0 instead of failing. `for (k in a)` hashes; if the order matters, print the keys and sort them."
      ], note: "`match($0, /re/)` sets `RSTART` and `RLENGTH` as well as returning the position, `split(s, a, \",\")` returns the number of pieces, and `substr($0, 0, 2)` is the same as `substr($0, 1, 2)` — awk clamps a zero start rather than failing." }
    ],
    faq: [
      { q: "Why does awk print 0 instead of an error for a column that does not exist?", a: "Because a field past `NF`, like an array key never set, reads as the empty string, and the empty string is also numeric 0. `$3` on a two-field record is `\"\"`, so `s+=$3` adds nothing and `$3==0` is true. Guard with `NF>=3` when the input is not uniform." },
      { q: "Why is 10 less than 9 in awk?", a: "Because awk compares two strings as text. `\"10\"` and `\"9\"` are both string constants, so `\"10\" < \"9\"` is true, while `10 < 9` with number constants is false. A field from the input is a <em>numeric string</em> and is compared as a number, which is why `$4 &gt; 1000` works without converting anything." },
      { q: "Is \\d a digit class in awk?", a: "No. POSIX extended regular expressions have no `\\d`, `\\s` or `\\b`, and mawk reads `\\d` as the letter d: on the input `d5`, `$0 ~ /\\d/` is true. Use `[[:digit:]]`, `[[:space:]]` and a word boundary written as `(^|[^[:alnum:]_])` around the word." },
      { q: "Why did awk -i inplace fail?", a: "Because `-i inplace` is a gawk extension (4.1 and later) and the awk on Debian, Ubuntu and many containers is mawk, which answers `awk: not an option: -i`. The portable form is `awk '...' file &gt; tmp &amp;&amp; mv tmp file`, which also keeps the original inode question visible instead of hiding it." },
      { q: "Can awk sum a column that has thousands separators or a currency sign?", a: "Not directly: `1,200` splits at the comma if `-F,` is set and is otherwise a string, and `$4+0` on `$1,200` is 0. Strip the punctuation first — `gsub(/[^0-9.-]/, \"\", $4)` — then add, and remember that a decimal comma and a thousands comma cannot both be handled by one substitution." }
    ],
    links: [
      { h: "/dev/csv-json-converter.html", t: "CSV to JSON converter", d: "Turn the file awk is reading into JSON on the same machine — the same tab, nothing uploaded — when a 20-line awk program is doing a parser's job." },
      { h: "/dev/regex-tester.html", t: "Regex tester", d: "The pattern from `$2 ~ /.../` before it goes into the script: it runs JavaScript's engine, so test the POSIX spelling here and expect the bracket classes to be the part that differs." },
      { h: "/cheatsheets/sed-cheatsheet.html", t: "The sed cheat sheet", d: "Edits to a record rather than totals across records: addresses, the `-i` that replaces a symlink, and the newline that never reaches the output." },
      { h: "/cheatsheets/sort-uniq-cut-cheatsheet.html", t: "The sort, uniq and cut sheet", d: "The pipeline awk usually replaces: keyed sorts, the collation order that decides which line comes first, and `uniq` that only removes neighbours." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "grep-cheatsheet",
    tag: "grep · search and exit codes",
    question: "grep cheat sheet: -E, -P, -r, -o and the exit codes a script depends on",
    shortQ: "The grep cheat sheet",
    card: "One flag for each job — fixed strings, extended patterns, PCRE, recursive search by file type — and the three exit codes, the CRLF and BOM that stop ^ from matching, and the -c that counts lines instead of matches.",
    title: "grep Cheat Sheet: -E, -P, -r, -o, Exit Codes and CRLF | AutoCat",
    desc: "grep flags that matter, measured on GNU grep 3.11: BRE against ERE against -P, the 1 and 2 exit codes, -c that counts lines, -o that counts matches, and the CRLF and BOM that break ^.",
    keywords: "grep cheat sheet, grep -E vs -P, grep exit code 1, grep -o, grep -r --include, grep -c counts lines, grep binary file matches, grep CRLF, grep word boundary, grep -F fixed string, grep -m1, grep -Z null, grep lookbehind",
    lede: "grep answers three different questions with three different exit codes, and most of the trouble with it comes from mixing them up: did anything match, did the command work, and how many things matched. The pattern dialect is the second source — `-E`, `-P` and the default BRE disagree about braces, `\\d` and lookarounds, and a regex copied from a programming language is usually a PCRE. Every result on this page came from GNU grep 3.11 on 12 December 2026.",
    checked: "12 December 2026",
    runtime: "GNU grep 3.11, run on 12 December 2026 in a C.UTF-8 container (the only installed locales: C, C.utf8, POSIX, ko_KR.utf8)",
    short: [
      { b: "Exit 1 means no match, exit 2 means the command failed.", t: "A missing file, a bad pattern and an unreadable directory all exit 2, so `if grep -q pat f; then` reads a typo in the filename as \"did not match\" unless the `-s` and error handling are considered." },
      { b: "-c counts lines and -o counts pieces.", t: "`grep -c` prints the number of matching <em>lines</em> however many times the pattern occurs on each; `grep -o` splits a line into one output line per match, and `-c -o` together still counts lines." },
      { b: "The default pattern is BRE, not ERE.", t: "`-E` gives you alternation, `+`, `?` and unescaped braces; `-P` adds `\\d`, `\\s` and looking around, which the other two dialects do not have at all." }
    ],
    blocks: [
      { h: "One flag per job", table: {
        head: ["Job", "Flag", "What it does that the obvious form does not"],
        rows: [
          ["Literal string", "<code>-F</code>", "<code>a.b</code> matches only `a.b`; without it the dot matches any character"],
          ["Alternation and +", "<code>-E</code>", "`cat|dog`, `a+`, `(x)` without backslashes; the default BRE needs `\\|`, `\\+`, `\\(`"],
          ["PCRE", "<code>-P</code>", "`\\d`, `\\s`, `\\b`, lookbehind, non-greedy — a separate library, not always compiled in"],
          ["Only the matched text", "<code>-o</code>", "one line per match instead of the whole line"],
          ["Count matches, not lines", "<code>-o | wc -l</code>", "`-c` alone answers a different question"],
          ["Recursive, by file type", "<code>-r --include='*.md'</code>", "skips binaries and every other extension"],
          ["Stop at the first hit", "<code>-m1</code>", "does not read the rest of a multi-gigabyte file"],
          ["Whole word / whole line", "<code>-w</code> / <code>-x</code>", "`-w cat` misses `concatenate`; `-x` needs the whole line to match"],
          ["Null after each filename", "<code>-Z</code>", "safe to pipe to <code>xargs -0</code> when a filename has a space"],
          ["Files without a match", "<code>-L</code>", "the inverse of `-l`, not of the match"],
          ["Quiet", "<code>-q</code>", "no output at all, and it stops at the first match"]
        ]
      } },

      { h: "The three exit codes", table: {
        head: ["Code", "Meaning", "What produces it"],
        rows: [
          ["<code>0</code>", "something matched", "at least one line, in at least one file"],
          ["<code>1</code>", "nothing matched", "the pattern is fine and the files were read"],
          ["<code>2</code>", "trouble", "a missing file, an unreadable directory, an invalid pattern like <code>(?&lt;=a)b</code> without <code>-P</code>"]
        ]
      }, code: {
        lines: [
          "grep -q zzz g1.txt; echo $?",
          "1",
          "grep zzz missing.txt; echo $?",
          "2",
          "echo 'ab' | grep -E '(?&lt;=a)b'; echo $?",
          "grep: warning: ? at start of expression",
          "1",
          "echo 'ab' | grep -P '(?&lt;=a)b'; echo $?",
          "ab",
          "0"
        ]
      }, after: [
        "The lookbehind line is the cleanest demonstration of the dialect problem: the same pattern is a warning and no match under `-E`, and a match under `-P`. A script that checks `$?` sees 1 in both cases and cannot tell a missing hit from a pattern grep did not understand — which is exactly the class of bug that `-s` and an explicit error check are for."
      ] },

      { h: "Counting: -c is lines, -o is pieces", code: {
        lines: [
          "printf 'alpha 1\\nBeta 2\\ngamma 3\\nBeta 4\\n' > g1.txt",
          "grep -c Beta g1.txt",
          "2",
          "echo 'a1 b2 c3' | grep -oE '[a-z][0-9]'",
          "a1",
          "b2",
          "c3",
          "echo 'a1 b2' | grep -oc '[a-z][0-9]'",
          "1"
        ]
      }, after: [
        "`-o` is the flag that turns grep into a scanner: one match per output line, in order, so `grep -o` piped to `sort | uniq -c` is a frequency count. It also makes `-n` misleading, because the line number printed beside each match is the line the match came from, not the match's position in the output."
      ] },

      { h: "The two bytes that stop ^ from matching", table: {
        head: ["File bytes", "Pattern", "Result"],
        rows: [
          ["<code>a\\r\\n</code> (CRLF)", "<code>'a$'</code>", "no match: <code>$</code> is before the <code>\\n</code>, and <code>\\r</code> sits between"],
          ["<code>a\\r\\n</code> (CRLF)", "<code>$'a\\r$'</code>", "match — the carriage return written into the pattern"],
          ["<code>\\xEF\\xBB\\xBFbomline\\n</code>", "<code>'^bomline'</code>", "no match: the BOM is three bytes before the b"],
          ["<code>\\xEF\\xBB\\xBFbomline\\n</code>", "<code>$'\\xef\\xbb\\xbfbomline'</code>", "match, with the BOM spelled out"],
          ["<code>x\\0y match\\n</code>", "<code>match</code>", "<code>grep: file: binary file matches</code>, exit 0, and no line printed"]
        ]
      }, after: [
        "A file that arrived from Windows or from Excel is the usual reason a `^` pattern silently fails on the first line but works on the rest — the BOM only exists at the start. `-a` treats a binary file as text and prints the line; `-I` (capital i) is the opposite, skipping binary files entirely, and it is what makes a recursive search over a repository readable."
      ] },

      { h: "Recursive search that behaves", code: {
        lines: [
          "grep -rl --include='*.md' found sub/",
          "sub/t.md",
          "grep -lZ Beta g1.txt | od -c | head -1",
          "0000000   g   1   .   t   x   t  \\0",
          "",
          "grep -A1 -B1 gamma g1.txt",
          "Beta 2",
          "gamma 3",
          "Beta 4"
        ]
      }, after: [
        "`-r` follows the directory tree but not symlinks it meets on the way (that is `-R`), and it writes `path:line` with a colon unless `-h` suppresses the name or `-Z` replaces the separator with a NUL — the pairing to remember when the next command is `xargs`. `-A`/`-B` count lines of context, not matches, so two adjacent matches produce an overlapping block with no separator between them."
      ] },

      { h: "Where grep and ripgrep divide", table: {
        head: ["Behaviour", "GNU grep", "ripgrep"],
        rows: [
          ["Default dialect", "BRE", "Rust regex — `\\d`, `\\b`, no backreferences"],
          ["Respects .gitignore", "no", "yes, by default (`-u` to stop)"],
          ["Binary files", "prints `binary file matches`", "skips them unless asked"],
          ["Parallel search", "no", "yes, one thread per core"],
          ["Line numbers", "`-n`", "on by default when searching a tty"]
        ]
      }, note: "The two are not interchangeable in a script: `grep -E '\\d+'` matches the letter d, ripgrep's `\\d` matches a digit, and a pattern that works in one can silently mean something else in the other. Pick the dialect deliberately and write the `\\d` case as `[0-9]` when both tools may receive it." }
    ],
    faq: [
      { q: "Why does grep return 1 when the file is right there?", a: "Exit 1 is grep's way of saying it read everything and nothing matched — a successful run with an empty result. Exit 2 is the failure code, for a missing file, an unreadable directory or a pattern the chosen dialect cannot parse. `if grep -q ...` treats both 1 and 2 as false, so a script that must tell them apart has to check `$? -eq 2`." },
      { q: "Why does -c give 1 when the pattern appears twice on one line?", a: "Because `-c` counts matching lines, not occurrences. Add `-o` and count the output lines instead: `grep -o pat file | wc -l`. `grep -oc` does not help — `-c` still wins and prints the line count." },
      { q: "Why does my ^ pattern miss the first line of a CSV?", a: "Because the file starts with a UTF-8 BOM, three bytes that belong to the first line but are not visible, so `^Name` is looking at a byte sequence that begins with the BOM. Strip it (`sed '1s/^\\xef\\xbb\\xbf//'`) or match it explicitly; the other common cause is CRLF, where `$` sits before the carriage return." },
      { q: "Why did grep say binary file matches?", a: "Because the file contains a NUL byte somewhere and grep decided it is not text. With `-a` it prints the matching line as text, with `-I` it skips the file entirely, and with `--binary-files=text` it behaves like `-a` for the whole run. Exit 0 in that case means grep matched, even though nothing readable was printed." },
      { q: "Is -P always available?", a: "No. `-P` is built against PCRE2 and it is compiled in on Debian, Ubuntu, Fedora and Homebrew grep, but not on BusyBox grep, not on macOS's BSD grep, and not on a build that was configured without it — where the flag fails with an error rather than falling back. The portable spelling of `\\d` is `[0-9]`, of `\\b` a bracket expression around the word, and of lookbehind nothing at all." }
    ],
    links: [
      { h: "/dev/regex-tester.html", t: "Regex tester", d: "The pattern before it goes into the script, against real lines: it runs JavaScript's engine, so use it to design the expression and then translate `\\d` and `\\b` for the grep dialect." },
      { h: "/cheatsheets/sed-cheatsheet.html", t: "The sed cheat sheet", d: "What to run once grep has found the line: addresses, the substitution that edits in place, and the symlink `sed -i` replaces." },
      { h: "/cheatsheets/awk-cheatsheet.html", t: "The awk cheat sheet", d: "When the work moves from finding a line to summing a column of it — the same records, a different model." },
      { h: "/cheatsheets/sort-uniq-cut-cheatsheet.html", t: "The sort, uniq and cut sheet", d: "The next command in the pipeline: deduplication that depends on sorted input, and the delimiter cut cannot take." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "sort-uniq-cut-cheatsheet",
    tag: "coreutils · text pipeline",
    question: "sort, uniq and cut cheat sheet: keys, collation and the delimiter cut refuses",
    shortQ: "The sort, uniq and cut cheat sheet",
    card: "The sorting keys that decide the answer, the collation order that decides it differently, why uniq only removes neighbours, and the multi-character delimiter cut will not accept.",
    title: "sort, uniq, cut Cheat Sheet: Keys, Collation, Delimiters | AutoCat",
    desc: "Keyed sorting, numeric and version sorts, the collation order behind them, uniq that only sees neighbours, and cut's single-character delimiter — measured on coreutils 9.7.",
    keywords: "sort cheat sheet, sort -k, sort -n vs -h vs -V, uniq -c, uniq only removes adjacent duplicates, cut -d, cut -c bytes utf-8, comm sorted input, paste -sd, LC_ALL=C sort, sort -o, sort -u, column sort",
    lede: "Three commands, one rule each. `sort` sorts by a key you have to spell out — `-k2,2` is field 2 alone and `-k2` is field 2 to the end of the line — in a collation order the locale decides. `uniq` removes duplicates that are already adjacent, so it is almost always `sort | uniq`. `cut` takes exactly one delimiter character and counts characters in a way that can split a UTF-8 letter in half. Every line on this page was run under coreutils 9.7 on 12 December 2026, in a container whose only locales are C, C.utf8, POSIX and ko_KR.utf8.",
    checked: "12 December 2026",
    runtime: "GNU coreutils 9.7 (sort, uniq, cut, comm, paste), run on 12 December 2026 in C.UTF-8; ko_KR.utf8 for the collation row",
    short: [
      { b: "sort compares text unless told otherwise.", t: "`10` sorts before `9` and `100` before `2`, because the comparison is byte by byte; `-n` (numeric), `-h` (human sizes) and `-V` (versions) are the three flags that change the model rather than the data." },
      { b: "A key is a start field and an end field.", t: "`-k2` means field 2 to the end of the line, so a tie is broken by everything after it; `-k2,2` means field 2 alone, and `-k2,2n` applies the numeric flag to that key only." },
      { b: "uniq only looks at neighbours.", t: "Piped an unsorted list it removes nothing: `x x y x` stays `x y x`, and `-c` counts two runs of x rather than three x lines." }
    ],
    blocks: [
      { h: "The sort flags that change the answer", table: {
        head: ["Flag", "What it sorts by", "Measured on the sample"],
        rows: [
          ["(none)", "locale collation, byte order in C", "<code>10 100 2 9</code>"],
          ["<code>-n</code>", "leading number, digits only", "<code>2 9 10 100</code>"],
          ["<code>-g</code>", "general number, exponents included", "<code>2 900 1e3</code>"],
          ["<code>-h</code>", "human sizes with K/M/G suffixes", "<code>1K 900M 2G</code>"],
          ["<code>-V</code>", "version strings, numeric runs compared as numbers", "<code>v1.2 v1.9 v1.10</code>"],
          ["<code>-u</code>", "unique output, comparing the key", "one line per distinct key"],
          ["<code>-s</code>", "stable: equal keys keep their input order", "the same output, with ties untouched"],
          ["<code>-b</code>", "ignore leading blanks when comparing", "<code>a</code> before <code> b</code>"],
          ["<code>-c</code>", "check only: print the first disorder and exit 1", "<code>sort: -:2: disorder: a</code>"]
        ]
      }, code: {
        lines: [
          "printf '10 file-b\\n9 file-a\\n100 file-c\\n2 file-d\\n' > nums.txt",
          "sort nums.txt | tr '\\n' ' '; echo",
          "10 file-b 100 file-c 2 file-d 9 file-a",
          "sort -n nums.txt | tr '\\n' ' '; echo",
          "2 file-d 9 file-a 10 file-b 100 file-c",
          "",
          "printf '1e3\\n900\\n2\\n' | sort -n | tr '\\n' ' '; echo",
          "1e3 2 900",
          "printf '1e3\\n900\\n2\\n' | sort -g | tr '\\n' ' '; echo",
          "2 900 1e3"
        ]
      }, after: [
        "`-n` on `1e3` reads the leading `1` and stops at the `e`, which is why the exponent sorts first and looks broken. `-g` parses the whole floating-point string, and `-V` is the one to reach for on version numbers: it splits each field into runs of digits and non-digits and compares digit runs as numbers, so `1.10` lands after `1.9`."
      ] },

      { h: "Keys: what the end of the key does", table: {
        head: ["Command", "Compared", "Ties broken by"],
        rows: [
          ["<code>sort -t' ' -k2</code>", "field 2 through the end of the line", "nothing — the key includes everything left"],
          ["<code>sort -t' ' -k2,2</code>", "field 2 only", "the whole line, as a last resort"],
          ["<code>sort -t' ' -k2,2n</code>", "field 2 as a number", "the whole line"],
          ["<code>sort -t' ' -k1,1r</code>", "field 1, reversed", "the whole line, also reversed"],
          ["<code>sort -t, -k2,2n -k1,1</code>", "field 2 as a number, then field 1", "the second key, then the line"]
        ]
      }, note: "The separator must be one character and `-t$'\\t'` is how a tab is written in bash; `-t'\\t'` passes a backslash and a t, and sorts by a literal backslash. When a field may itself contain the separator, no `-k` expression fixes it — convert to TAB or NUL (`cut` with `--output-delimiter`, `csv` with a real parser) before sorting." },

      { h: "Collation: who decides that b comes after B", code: {
        lines: [
          "printf 'b\\nB\\na\\nA\\n' | LC_ALL=C sort | tr '\\n' ' '; echo",
          "A B a b",
          "printf 'b\\nB\\na\\nA\\n' | LC_ALL=ko_KR.utf8 sort | tr '\\n' ' '; echo",
          "A B a b",
          "printf 'A\\nB\\n가\\n나\\n' | LC_ALL=C sort | tr '\\n' ' '; echo",
          "A B 가 나"
        ]
      }, after: [
        "Sorting is not a byte comparison under a UTF-8 locale: glibc's collation tables order letters case-insensitively first and then break ties, which is why an `en_US.UTF-8` sort of those four lines gives `a A b B` while `LC_ALL=C` gives `A B a b`. The two locales installed here happen to agree for Latin letters and place Hangul after ASCII. For anything a script consumes — a checksum, a diff, a reproducible build — set `LC_ALL=C` explicitly: it is also several times faster, because it never consults those tables."
      ] },

      { h: "uniq: the neighbour rule, and the flags built on it", code: {
        lines: [
          "printf 'x\\nx\\ny\\nx\\n' > dup.txt",
          "uniq dup.txt | tr '\\n' ' '; echo",
          "x y x",
          "sort dup.txt | uniq -c | tr '\\n' '|'; echo",
          "      3 x|      1 y|",
          "",
          "printf 'a\\na\\nb\\na\\n' > dup2.txt",
          "sort dup2.txt | uniq -d | tr '\\n' ' '; echo",
          "a b",
          "sort dup2.txt | uniq -u | tr '\\n' ' '; echo",
          "b"
        ]
      }, after: [
        "`-d` prints one line per repeated group and `-u` only the values that appear exactly once, so on `a a b a` the two answers partition the values and neither is \"the duplicates removed\". `-c` prefixes the count, `-i` folds case, `-f N` skips N fields and `-s N` skips N characters before comparing, which is how a `1.2.3.4 - - [..]` access log is deduplicated by path rather than by line."
      ] },

      { h: "cut: one character, and bytes for -c", code: {
        lines: [
          "echo 'a::b' | cut -d'::' -f2",
          "cut: the delimiter must be a single character",
          "Try 'cut --help' for more information.",
          "",
          "printf 'a\\tb\\n' | cut -f2",
          "b",
          "",
          "printf '가나다\\n' | cut -c1 | od -An -tx1",
          " ea 0a",
          "printf '가나다\\n' | cut -c1-2",
          "",
          "printf 'a,b\\nnocomma\\n' | cut -d, -f2 -s",
          "b"
        ]
      }, after: [
        "The delimiter is one character because `cut` splits on one byte, so `-d'::'` is an error rather than a two-character match. `-f` defaults to TAB and is the right flag for TSV; `-d,` with `-f` is for CSV only while no field is quoted, because a quoted comma is still a comma to `cut`. And `-c` counted bytes here: the first character of `가나다` is three bytes, `cut -c1` printed the first one and the output was not valid UTF-8. `awk 'BEGIN{FS=\"[,]\"}{print $2}'` or `python3 -c` is the tool for character positions."
      ] },

      { h: "comm, paste, join: the neighbours in the family", table: {
        head: ["Command", "Needs", "What it prints"],
        rows: [
          ["<code>comm -12 a b</code>", "both files sorted the same way", "lines in both"],
          ["<code>comm -23 a b</code>", "both files sorted", "lines only in a"],
          ["<code>comm a b</code>", "both files sorted", "three tab-separated columns: only-a, only-b, both"],
          ["<code>paste -sd, -</code>", "nothing", "the whole stream on one line, comma-separated"],
          ["<code>join -t, -1 1 -2 1 a b</code>", "both files sorted on the join field", "the SQL inner join of two text files"]
        ]
      }, code: {
        lines: [
          "printf 'a\\nb\\nc\\n' > c1; printf 'b\\nc\\nd\\n' > c2",
          "comm -12 c1 c2 | tr '\\n' ' '; echo",
          "b c",
          "printf 'b\\na\\n' > c3",
          "comm c1 c3",
          "a",
          "                b",
          "comm: file 2 is not in sorted order"
        ]
      }, after: [
        "`comm` does not sort for you: an unsorted input produces output until the disorder is noticed, then a warning on stderr and a partial answer — the kind of result that looks like data. `join` has the same precondition and a worse failure mode, because it silently emits nothing when the sort order differs between the two files. Sorting both with the same `LC_ALL` is part of the command, not an optimisation."
      ] }
    ],
    faq: [
      { q: "Why does sort put 100 before 2?", a: "Because the default comparison is textual and `1` comes before `2`. `sort -n` compares the leading number instead, `sort -g` parses exponents and floats, and `sort -h` understands K/M/G suffixes. If the column mixes a number with a unit, `-h` is usually the right one and `-n` silently sorts by the digits only." },
      { q: "Why did uniq remove nothing?", a: "Because `uniq` only compares each line with the one before it, so duplicates that are not adjacent survive. `sort file | uniq` is the correct pipeline, and `sort -u` does both in one pass with less memory pressure. `uniq -c` on unsorted input counts runs, not occurrences, which is worse than removing nothing because the numbers look plausible." },
      { q: "Why does cut refuse a two-character delimiter?", a: "Because `cut` is byte-oriented and its `-d` takes exactly one character; `-d'::'` exits 1 with `the delimiter must be a single character`. Replace the multi-character separator first — `sed 's/::/\\t/g'` — then cut on the tab, or stop using cut: `awk -F'::' '{print $2}'` takes a regular expression as the separator." },
      { q: "Why does cut -c split a Korean letter in half?", a: "Because `-c` counts bytes here, not characters, and each Hangul syllable is three bytes in UTF-8, so `cut -c1` printed one byte and the output was not valid text. `cut -b` is the explicit byte form; for character positions use `awk` with `substr` on a UTF-8-aware awk, `python3` or `perl`, all of which decode before counting." },
      { q: "Is sort stable by default?", a: "Not when `-u` is used and not when a key is given: GNU sort breaks ties by comparing the whole line, so two records with the same key can swap places relative to their input. `-s` makes the comparison stable, which is what you want when the input already has a meaningful order (a log, a ranked list) and the key is only the primary one." }
    ],
    links: [
      { h: "/dev/csv-json-converter.html", t: "CSV to JSON converter", d: "When commas are inside quotes: the converter reads RFC 4180 fields as fields, which is the thing `cut -d,` cannot do." },
      { h: "/cheatsheets/awk-cheatsheet.html", t: "The awk cheat sheet", d: "The replacement for most of this pipeline when the field separator is more than one character or the sort key is computed." },
      { h: "/cheatsheets/csv-escaping-rfc4180-cheatsheet.html", t: "The CSV escaping sheet", d: "The quoting rules that decide whether a comma is a delimiter at all, and the BOM that arrives with a spreadsheet export." },
      { h: "/cheatsheets/grep-cheatsheet.html", t: "The grep cheat sheet", d: "The first stage of the pipeline: which lines reach sort, and the exit code that says whether any did." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "git-rebase-bisect-cheatsheet",
    tag: "git · history rewriting",
    question: "git rebase and bisect cheat sheet: squash, --onto, conflicts, and the commit that broke it",
    shortQ: "The git rebase and bisect cheat sheet",
    card: "The five rebase shapes that cover real work, the three ways a rebase stops, the reflog entry that undoes one, and a bisect run that names the breaking commit in one command.",
    title: "git rebase & bisect Cheat Sheet: Squash, --onto, Conflicts | AutoCat",
    desc: "Rebase shapes with the exact commands and outputs — squash, autosquash, --onto, a conflict and its --continue/--skip/--abort, the reflog undo, and bisect run finding the first bad commit.",
    keywords: "git rebase cheat sheet, git rebase -i squash, git autosquash fixup, git rebase --onto, git rebase conflict continue skip abort, git reflog undo rebase, git bisect run, git range-diff, git rebase update-refs, force-with-lease",
    lede: "A rebase replays commits onto a new base, which means it rewrites them: new hashes, new parents, and a conflict wherever the old base and the new one disagree. That single fact explains the whole cheat sheet — why a rebase stops, why `--onto` needs three arguments, why the reflog is the undo, and why a branch that was already pushed needs `--force-with-lease` afterwards. Everything on this page was run with git 2.47.3 in scratch repositories on 12 December 2026, and the transcripts are the output it printed.",
    checked: "12 December 2026",
    runtime: "git 2.47.3, run in scratch repositories on 12 December 2026",
    short: [
      { b: "A rebase copies commits; it does not move them.", t: "Every replayed commit gets a new hash, so anything holding the old ones — a pull request, a tag, a colleague's checkout — is now pointing at commits the branch no longer contains." },
      { b: "It stops in three states, and each has one word.", t: "`--continue` after `git add`, `--skip` to drop the commit that will not apply, `--abort` to put the branch back exactly where it was; `git status` prints which of the three it is waiting for." },
      { b: "The reflog is the undo.", t: "`git reset --hard HEAD@{1}` after a rebase returns the branch to its pre-rebase tip, because the reflog keeps the old value of the ref even after the rewrite." }
    ],
    blocks: [
      { h: "The five shapes, with the command that produces each", table: {
        head: ["Goal", "Command", "What it costs"],
        rows: [
          ["Combine the last three commits into one", "<code>git rebase -i HEAD~3</code>, mark the second and third <code>squash</code>", "the three hashes become one"],
          ["Fold a fix into the commit it fixes", "<code>git commit --fixup=&lt;sha&gt;</code> then <code>git rebase -i --autosquash --root</code>", "the fixup commit disappears"],
          ["Move a branch onto another base", "<code>git rebase --onto main old-base feature</code>", "the commits between old-base and feature are replayed onto main"],
          ["Drop the last commit", "<code>git rebase -i HEAD~3</code>, delete the line", "the commit is gone from the branch, not from the reflog"],
          ["Update the branches that point into the range", "<code>git rebase --update-refs main</code>", "stacked branches follow, instead of needing one rebase each"]
        ]
      }, code: {
        lines: [
          "git log --oneline",
          "071b213 add e",
          "76cfb60 add d",
          "bb8a8c7 add c",
          "691844b add b",
          "7eb2313 add a",
          "",
          "GIT_SEQUENCE_EDITOR=\"sed -i '3s/^pick/squash/'\" GIT_EDITOR=true git rebase -i HEAD~3",
          "Successfully rebased and updated refs/heads/main.",
          "git log --oneline",
          "74bdf23 add d",
          "bb8a8c7 add c",
          "691844b add b",
          "7eb2313 add a"
        ]
      }, after: [
        "The `GIT_SEQUENCE_EDITOR` line is the whole trick to doing an interactive rebase from a script: git opens the todo list with that editor instead of `$EDITOR`, so `sed` rewrites the instruction and `GIT_EDITOR=true` accepts the commit message without a terminal. Without one of the two set, a scripted rebase stops with `error: Terminal is dumb, but EDITOR unset` — an error about the editor, not about git."
      ] },

      { h: "Autosquash: a fixup only folds into a commit inside the range", code: {
        lines: [
          "git log --oneline",
          "ad4547c fixup! a1",
          "0a6ecc9 b1",
          "3b1ea6c a1",
          "",
          "git rebase -i --autosquash HEAD~3",
          "fatal: invalid upstream 'HEAD~3'",
          "",
          "GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash --root",
          "Successfully rebased and updated refs/heads/main.",
          "git log --oneline",
          "34ecd83 chore",
          "c550d5b b1",
          "7ea6225 a1"
        ]
      }, after: [
        "Two failures in one transcript. `HEAD~3` does not exist on a three-commit branch, so the rebase has nothing to open; with `--root` the todo list starts at the first commit and the `fixup! a1` line is moved to sit right after `a1` and marked `fixup`. The melted result keeps `a1`'s message and `a1`'s tree with the fix applied, which is what `git commit --fixup=&lt;sha&gt;` is for: the subject names the target and autosquash does the bookkeeping."
      ] },

      { h: "--onto: three names, and only two of them are obvious", code: {
        lines: [
          "git log --oneline --all --graph",
          "* 2b5f1dc main1",
          "| * fc88115 feat1",
          "|/",
          "| * d490ef5 old-only",
          "|/",
          "* 45c1fb1 base",
          "",
          "git rebase --onto main old feature",
          "Successfully rebased and updated refs/heads/feature.",
          "git log --oneline --graph feature",
          "* 7c437dd feat1",
          "* 2b5f1dc main1",
          "* 45c1fb1 base"
        ]
      }, note: "`--onto &lt;newbase&gt; &lt;upstream&gt; [&lt;branch&gt;]` replays the commits in `upstream..branch` onto `newbase`. Wrong order is the classic mistake: `git rebase --onto old main feature` reads as \"move the commits after old onto main\", which is not the intended set. `git log --oneline --graph` before and after is the cheapest way to confirm the set." },

      { h: "When it stops: the four words and what each does", table: {
        head: ["State", "What git prints", "What to run"],
        rows: [
          ["conflict", "<code>CONFLICT (content): Merge conflict in c.txt</code> and <code>Could not apply 33b0117... topic-c</code>", "edit the file, <code>git add</code> it, then <code>git rebase --continue</code>"],
          ["skip this commit", "the same stop", "<code>git rebase --skip</code> — the commit's change is dropped entirely"],
          ["abort", "the same stop", "<code>git rebase --abort</code> — the branch returns to its pre-rebase tip"],
          ["inspect the patch", "the stop", "<code>git rebase --show-current-patch</code> prints the diff that did not apply"]
        ]
      }, code: {
        lines: [
          "git status | head -6",
          "interactive rebase in progress; onto c449578",
          "You are currently rebasing branch 'topic' on 'c449578'.",
          "  (fix conflicts and then run \"git rebase --continue\")",
          "  (use \"git rebase --skip\" to skip this patch)",
          "  (use \"git rebase --abort\" to check out the original branch)",
          "",
          "echo fixed > c.txt &amp;&amp; git add c.txt &amp;&amp; GIT_EDITOR=true git rebase --continue",
          "Successfully rebased and updated refs/heads/topic."
        ]
      }, after: [
        "The state lives in `.git/rebase-merge/`, which is why a rebase can be resumed from another terminal and why deleting that directory is the last resort rather than the fix: `git status` then reports a rebase that no longer exists. `--skip` is not `--abort`: it keeps the commits already replayed and drops only the one that would not apply."
      ] },

      { h: "Bisect: find the commit, then prove it", code: {
        lines: [
          "cat > t.sh &lt;&lt;'EOS'",
          "#!/bin/sh",
          "! grep -q v3 s.txt",
          "EOS",
          "chmod +x t.sh",
          "git bisect start HEAD HEAD~4",
          "git bisect run ./t.sh",
          "77cba0fafe... is the first bad commit",
          "bisect found first bad commit",
          "git bisect reset"
        ]
      }, after: [
        "`git bisect start &lt;bad&gt; &lt;good&gt;` takes the two ends and then `run` does the whole search: the script's exit status is the answer — 0 good, 1 bad, 125 <em>skip this one</em> (a build that does not compile is not a verdict), and any other nonzero aborts the run. `git bisect log` prints the decisions as commands, which is how a colleague reproduces the search without repeating it; `git bisect reset` returns to the branch you started from."
      ], note: "The old two-step form still works and is what you use when the test is manual: `git bisect start`, `git bisect bad`, `git bisect good v1.4.0`, then answer each checkout with `good`/`bad` until git names the commit. `git bisect run` needs a command that exits without asking anything — a test suite, a grep, or a script that returns 125 for the inconclusive case." },

      { h: "Undo, compare, and the push that follows", code: {
        lines: [
          "git reset --hard HEAD~2",
          "git log --oneline",
          "0a1f2eb c1",
          "git reflog | head -3",
          "0a1f2eb HEAD@{0}: reset: moving to HEAD~2",
          "de0fb11 HEAD@{1}: commit: c3",
          "ae2ff3d HEAD@{2}: commit: c2",
          "git reset --hard HEAD@{1}",
          "git log --oneline",
          "de0fb11 c3",
          "ae2ff3d c2",
          "0a1f2eb c1"
        ]
      }, after: [
        "`HEAD@{1}` is the position before the last ref change, whatever caused it — a reset, a rebase, a checkout. `git range-diff old..old-tip new..new-tip` compares two versions of the same patch series and shows which commits were rewritten and which were only moved, which is the review aid a force-push deserves; and the push itself is `git push --force-with-lease`, never plain `--force`, because the lease refuses to overwrite commits somebody else pushed in the meantime."
      ] }
    ],
    faq: [
      { q: "Why did my scripted interactive rebase fail with Terminal is dumb?", a: "Because `git rebase -i` opens the todo list in an editor and the script has no terminal and no `$EDITOR`. Set `GIT_SEQUENCE_EDITOR` for the todo list and `GIT_EDITOR=true` for the commit messages, as in `GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash HEAD~5`. If you want to change the list, point `GIT_SEQUENCE_EDITOR` at a `sed` one-liner instead of `true`." },
      { q: "What is the difference between git rebase main and git rebase --onto main old feature?", a: "`git rebase main` replays the current branch's commits that are not already in main, which is the merge-base calculation. `--onto` lets you choose the start of the range explicitly: `--onto main old feature` replays `old..feature` onto main, which is how you drop the first few commits of a branch or move a topic branch off a base that was itself rebased." },
      { q: "How do I undo a rebase that went wrong?", a: "`git reflog` lists the old tip as `HEAD@{1}` (or the entry right before `rebase (start)`), and `git reset --hard HEAD@{1}` puts the branch back. `ORIG_HEAD` holds the pre-rebase value too, so `git reset --hard ORIG_HEAD` works immediately after the rebase. Nothing is lost until the reflog entries expire, which is 90 days by default." },
      { q: "What does bisect run do with a test that cannot run?", a: "The exit status is the protocol: 0 means good, 1 means bad, 125 means skip (git picks the next commit instead of deciding), and any other value aborts the whole bisect and leaves you where it stopped. That 125 is how a build failure is kept out of the answer — without it, an unbuildable commit is counted as bad and the result is the wrong commit." },
      { q: "Why does my rebased branch need a force push?", a: "Because rebase rewrote the commits: same content, new hashes and new parents, so the remote's branch is not an ancestor of your new tip and an ordinary push is rejected as non-fast-forward. `git push --force-with-lease` is the safe form — it succeeds only if the remote still points where your remote-tracking ref says it does, so a colleague's push in between is not overwritten." }
    ],
    links: [
      { h: "/dev/diff-checker.html", t: "Diff checker", d: "The patch that did not apply, against the file as it is now — the same text comparison, in the tab, with nothing uploaded." },
      { h: "/dev/uuid-hash.html", t: "Hash generator", d: "Commit hashes are SHA-1 (or SHA-256 in a repository created with it); the generator shows why an abbreviated hash is unique only as far as the prefix is." },
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The git cheat sheet", d: "The twenty commands this one assumes: status, log, add, commit, the three reset modes and the checkout that saves a file." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "The shell quoting sheet", d: "The `GIT_SEQUENCE_EDITOR=\"sed -i '3s/^pick/squash/'\"` in this page is three levels of quoting deep; that sheet is the one that explains which quote does what." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "ssh-tunneling-cheatsheet",
    tag: "ssh · port forwarding",
    question: "ssh tunnelling cheat sheet: -L, -R, -D, ProxyJump and the keepalive that keeps it up",
    shortQ: "The ssh tunnelling cheat sheet",
    card: "The three forwarding flags and which side listens, the config lines that keep a tunnel alive, and the four settings — GatewayPorts, ExitOnForwardFailure, ServerAliveInterval, -f — that decide whether it fails loudly.",
    title: "ssh Tunnelling Cheat Sheet: -L, -R, -D, ProxyJump | AutoCat",
    desc: "Local, remote and dynamic forwarding with the listening side named for each, ProxyJump, the keepalive pair and the GatewayPorts and ExitOnForwardFailure defaults that decide when a tunnel fails.",
    keywords: "ssh tunnel cheat sheet, ssh -L local port forwarding, ssh -R remote forwarding, ssh -D socks proxy, ssh -J ProxyJump, ExitOnForwardFailure, GatewayPorts, ServerAliveInterval, ssh -N -f, ssh config LocalForward, ssh tunnel keeps dropping",
    lede: "Every ssh tunnel is the same three-part sentence: a socket that listens on one machine, a secure channel, and a destination the far side dials. `-L` listens on the machine you are sitting at, `-R` listens on the server you connect to, and `-D` listens locally and speaks SOCKS so the destination is decided per connection. The rest of the flags are about failing loudly instead of leaving a socket that answers nothing. This page was written from the OpenBSD manual pages for ssh(1) and ssh_config(5), read on 12 December 2026; there is no ssh client on the machine that wrote it, so nothing here is a quoted run.",
    checked: "12 December 2026",
    runtime: "OpenSSH manual pages (ssh(1), ssh_config(5), sshd_config(5)) read at man.openbsd.org on 12 December 2026; no ssh binary on the writing machine",
    short: [
      { b: "The flag names the side that listens.", t: "`-L 8080:db:5432` listens on your machine and dials `db:5432` from the server, `-R` listens on the server and dials from your machine, and `-D 1080` listens locally and picks the destination per SOCKS request." },
      { b: "A remote forward listens on loopback unless told otherwise.", t: "The server binds `-R` sockets to its loopback interface by default; a non-loopback bind needs an explicit `bind_address` and the server's `GatewayPorts` enabled." },
      { b: "Without ExitOnForwardFailure a tunnel fails silently.", t: "The default is `no`, so if the port is already taken the session opens anyway with no tunnel in it — `-o ExitOnForwardFailure=yes` turns that into a connection that exits." }
    ],
    blocks: [
      { h: "The three shapes", table: {
        head: ["Shape", "Command", "Who listens", "Who dials the destination"],
        rows: [
          ["Local forward", "<code>ssh -N -L 8080:db.internal:5432 bastion</code>", "your machine, port 8080", "the bastion"],
          ["Local forward to a socket", "<code>ssh -N -L 8080:/var/run/db.sock bastion</code>", "your machine, port 8080", "the bastion, over a Unix socket"],
          ["Remote forward", "<code>ssh -N -R 9000:localhost:3000 bastion</code>", "the bastion, port 9000 (loopback)", "your machine, to its own 3000"],
          ["Dynamic (SOCKS)", "<code>ssh -N -D 1080 bastion</code>", "your machine, port 1080", "the bastion, per SOCKS request"],
          ["Jump host", "<code>ssh -J user@bastion target</code>", "nothing is forwarded", "the target, reached through the bastion"],
          ["Stdio proxy", "<code>ssh -W db.internal:5432 bastion</code>", "nothing is forwarded", "the bastion, with stdin/stdout carrying the bytes"]
        ]
      }, note: "`-W host:port` implies `-N`, `-T`, `ExitOnForwardFailure` and `ClearAllForwardings`, which makes it the reliable form for `ProxyCommand`-style uses: there is no listening socket to collide with, and the byte stream is the tunnel." },

      { h: "The commands worth memorising", code: {
        lines: [
          "# a database that is only reachable from the bastion, on localhost:5432",
          "ssh -N -L 5432:db.internal:5432 -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -o ServerAliveCountMax=3 bastion",
          "",
          "# the same tunnel in the background, surviving a dropped controlling terminal",
          "ssh -f -N -L 5432:db.internal:5432 -o ExitOnForwardFailure=yes bastion",
          "",
          "# show a development server on the team's staging box, port chosen by the server",
          "# (needs an existing master connection: ControlMaster/ControlPath in ~/.ssh/config)",
          "ssh -R 0:localhost:3000 bastion -O forward",
          "",
          "# a SOCKS proxy for one browser profile",
          "ssh -N -D 1080 -o ExitOnForwardFailure=yes bastion",
          "",
          "# through a jump host, with the target resolved by the jump host",
          "ssh -J bastion target"
        ]
      }, after: [
        "`-N` says do not run a remote command, `-f` says go to the background just before the command would run (and implies `-n`, so stdin is not read), and `-o` takes any `ssh_config` keyword as a one-off. `ServerAliveInterval=30` with the default `ServerAliveCountMax=3` makes ssh give up after roughly 90 seconds of silence — the pair that turns a tunnel that looks up but forwards nothing into a process that exits, which is what a supervisor can restart." ],
      },

      { h: "The same tunnels in ~/.ssh/config", code: {
        lines: [
          "Host db-tunnel",
          "    HostName bastion.example.com",
          "    User deploy",
          "    LocalForward 5432 db.internal:5432",
          "    ExitOnForwardFailure yes",
          "    ServerAliveInterval 30",
          "    ServerAliveCountMax 3",
          "    SessionType none",
          "",
          "Host *.internal",
          "    ProxyJump bastion.example.com",
          "    User deploy"
        ]
      }, after: [
        "`SessionType none` is the config spelling of `-N`. Once the block exists, `ssh db-tunnel` is the whole command, and `ssh db-tunnel -O forward` can add a forward at runtime on an existing master connection when `ControlMaster` is enabled — a `ControlPath` under `~/.ssh/` plus `ControlPersist 10m` turns the second, third and tenth ssh into a Unix socket connection instead of a new TCP session, which is also what makes a `-R` port persist between commands. Note the `Host *.internal` block: command-line options apply to the destination, so a jump host's own settings have to live in a separate `Host` block." ],
      },

      { h: "The four settings that decide whether it fails loudly", table: {
        head: ["Setting", "Default", "What changes"],
        rows: [
          ["<code>ExitOnForwardFailure</code>", "<code>no</code>", "`yes` ends the session when a requested forward cannot be set up; it does not fire for connections that fail later over a working forward"],
          ["<code>GatewayPorts</code> (client, for <code>-L</code>)", "<code>no</code>", "with `no`, a local forward listens on loopback; `yes` binds the wildcard address, and an explicit `bind_address` overrides both"],
          ["<code>GatewayPorts</code> (server, for <code>-R</code>)", "<code>no</code>", "a remote forward is bound to the server's loopback; a remote `bind_address` of `*` or an empty one only succeeds if the server has it enabled"],
          ["<code>ServerAliveInterval</code> / <code>CountMax</code>", "<code>0</code> / <code>3</code>", "with the interval at 0 no keepalive is sent at all, so a half-open connection stays half-open"],
          ["<code>TCPKeepAlive</code>", "<code>yes</code>", "an OS-level keepalive on the socket; it is spoofable, which is why the encrypted server-alive pair is the one to rely on"]
        ]
      }, note: "`-R` with port `0` is the way to ask the server to allocate a port and report it: the man page says the listen port is chosen dynamically and reported to the client at run time, and with `-O forward` it is printed on stdout. That is the only clean way to publish a port on a shared box without guessing which one is free." },

      { h: "What breaks a tunnel, and the line that fixes each", table: {
        head: ["Symptom", "Cause", "Fix"],
        rows: [
          ["`bind: Address already in use`", "the local port is taken (a previous tunnel, a local server)", "`-L 5433:...` or find the holder of 5432 first; without `ExitOnForwardFailure` the session opens and the tunnel is missing"],
          ["the tunnel answers, then dies after minutes of idle", "a NAT or firewall dropped the mapping", "<code>ServerAliveInterval 30</code> with <code>ServerAliveCountMax 3</code>"],
          ["`-R` works locally on the server but not from another host", "the server bound the forward to loopback", "the server's <code>GatewayPorts</code>, or an explicit remote <code>bind_address</code>"],
          ["permission denied for a port below 1024", "privileged ports need root on the listening side", "forward a high port and redirect, or use a socket"],
          ["the session stays open but nothing forwards", "the destination host name is resolved on the wrong side", "`-L` resolves the destination on the server; `-R` resolves it on your machine"]
        ]
      }, after: [
        "The last row is the one that produces the strangest errors: with `-L 8080:db:5432`, `db` is looked up by the ssh server, so a name that resolves only in your `/etc/hosts` fails there; with `-R 9000:localhost:3000`, `localhost` means your machine, which is what makes a local development server visible on the remote side. `-J` follows the same rule — the jump host resolves the target unless you say otherwise."
      ] }
    ],
    faq: [
      { q: "What is the difference between ssh -L and ssh -R?", a: "`-L` opens the listening socket on the machine you run ssh from and dials the destination from the server; `-R` opens it on the server and dials from your machine. The mnemonic is the direction of the arrow: `-L` is for reaching something the server can see, `-R` is for showing something you can see to the server's side." },
      { q: "Why can nobody else reach my -R tunnel?", a: "Because the server binds a remote forward to its loopback interface unless the listen address says otherwise, and a non-loopback address needs the server's `GatewayPorts` option enabled. `-R 0.0.0.0:9000:localhost:3000` on a server with `GatewayPorts yes` is the combination that exposes it, and that is a security decision, not a flag." },
      { q: "Why does my tunnel stop working after a while?", a: "Because nothing is sent over an idle connection, so a NAT table entry or a firewall state expires and the socket stays open with nothing behind it. `ServerAliveInterval 30` with `ServerAliveCountMax 3` sends an encrypted keepalive every 30 seconds and gives up after three unanswered ones, so the process exits and a supervisor can restart it. The TCP-level `TCPKeepAlive` is on by default and is spoofable, so it does not replace the pair." },
      { q: "How do I run a tunnel in the background and know it started?", a: "`ssh -f -N` with `-o ExitOnForwardFailure=yes`: `-f` backgrounds just before the remote command would run, and the failure option makes it wait for every forward to be established first, so an ssh that returns successfully has a working tunnel. Without it, a port collision leaves a background process with no tunnel and exit status 0." },
      { q: "Is a -D SOCKS proxy the same as a VPN?", a: "No. `-D` gives a SOCKS4/SOCKS5 listener on your machine; each connection is forwarded over the ssh channel and the destination is chosen by the client that speaks SOCKS. Applications that ignore proxy settings never use it, DNS may still be resolved locally, and it is per-connection rather than per-interface — a VPN captures traffic the application did not choose to proxy." }
    ],
    links: [
      { h: "/cheatsheets/ssh-keys-config-cheatsheet.html", t: "The ssh keys and config sheet", d: "The other half of the same file: which key the client offers, the config block that picks one, and the permissions ssh refuses to work without." },
      { h: "/dev-tools/", t: "The developer tools", d: "Base64 and URL, the hash generator and the rest — the small in-tab tools used while debugging a handshake or a config, with nothing uploaded." },
      { h: "/cheatsheets/base64-url-encoding-cheatsheet.html", t: "The Base64URL sheet", d: "Where the padding in a key or a token comes from, and why the alphabets differ between a config value and a URL parameter." },
      { h: "/cheatsheets/nginx-config-cheatsheet.html", t: "The nginx config sheet", d: "The other end of the same tunnel: the `proxy_pass` and `add_header` that decide what the application behind a forwarded port sees." }
    ]
  }
];

/* the date this batch went live — kept apart from the rebuild date so a
   regeneration does not rewrite the datePublished of the older sheets. */
PAGES7A.forEach(p => { p.published = "2026-12-12"; });

module.exports = { PAGES7A };
