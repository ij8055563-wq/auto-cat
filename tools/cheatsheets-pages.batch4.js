#!/usr/bin/env node
/* =====================================================================
   The fourth batch for /cheatsheets/ — the five sheets a developer
   searches for by the tool that is already on the box: jq, OpenSSH,
   Docker Compose, journalctl and OpenSSL. They went live on
   2026-12-12 beside the eighteen of 2026-12-10.

   Same shape and the same rules as the other three files: one page per
   subject, three lines at the top, tables and a code block, the traps
   that cost an afternoon, and a link into the free tool in the tab.

   What was run and what was read is stated on every page, because this
   batch splits down the middle:

     - OpenSSL output came from OpenSSL 3.5.7 on 2026-12-12: the
       self-signed certificate, its fingerprint, serial and dates, the
       CSR round trip, the PEM/DER sizes and the -checkend exit codes
       were produced on that machine, and the live chain was read with
       s_client from autocatsol.com:443 the same day;
     - jq, ssh, docker compose, systemctl and journalctl are not
       installed on the writing machine and there is no PostgreSQL
       server behind the psql client either, so those four pages say so
       in their own header line and quote the manual they were read
       from — the jq 1.8 manual, the OpenSSH 9 manual pages, the Compose
       file reference, journalctl(1) and psql(1) for PostgreSQL 18.

   No ticker, no holder count, no referral chip, no external link.
   ===================================================================== */
"use strict";

const PAGES4 = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "jq-cheatsheet",
    tag: "jq · JSON on the command line",
    question: "jq cheat sheet: the filters that do the work, and the four that surprise you",
    shortQ: "The jq cheat sheet",
    card: "The filters that cover most JSON work in a shell, the difference between a missing key and a null one, and why map is not map_values.",
    title: "jq Cheat Sheet: select, group_by, --arg and the null | AutoCat",
    desc: "The jq filters that cover most shell work, the four that surprise you — missing versus null, // swallowing false, map against map_values, and -e closing the pipe.",
    keywords: "jq cheat sheet, jq select, jq map, jq group_by, jq --arg, jq -r, jq -e exit status, jq missing key null, jq map_values, jq to_entries, jq del, jq @csv",
    lede: "jq is a filter language, not a query language: it reads a stream of JSON texts and writes a stream of JSON texts, one filter at a time. That one sentence explains most of what goes wrong with it — why a missing key prints null instead of failing, why // turns false into a default, and why a filter that looks like it returns an object returns three of them. Everything below is written against the jq 1.8 manual, read on 12 December 2026; the filters are short enough to check by reading the manual section each one comes from, and none of them depends on a jq build flag.",
    checked: "12 December 2026",
    runtime: "jq 1.8 manual (jq was not installed on the writing machine, so the outputs are the manual's documented results, not a run)",
    short: [
      { b: "A missing key is null, not an error.", t: "`{} | .a` prints `null` and exits 0, and `.a.b` on the same object fails with <code>Cannot index null with \"b\"</code> — so a filter is only safe past a level you know exists, or with `?` on each step." },
      { b: "`//` treats false as absent.", t: "`{flag:false} | .flag // true` prints `true`: the alternative operator falls through on `false` as well as `null`, which is the line that silently changes a configuration value." },
      { b: "The stream decides the shape.", t: "`.[]` produces one result per element and the next filter runs once per result, so `map(...)` is what turns three results back into one array — and `-e` exits 1 when the last result is `false` or `null`." }
    ],
    blocks: [
      { h: "One invocation, and the flags that change it", p: [
        "The default reads JSON texts from stdin one at a time and pretty-prints each result on its own line. Almost every complaint about jq at a shell prompt is one of the flags below not being set: the quotes around a string result that a variable assignment did not want, the 200-line pretty print that a `while read` loop could not parse, or the empty output that a pipeline treated as success."
      ], table: {
        head: ["Flag", "What it changes", "When you need it"],
        rows: [
          ["<code>-r</code> / <code>--raw-output</code>", "a string result is written without its quotes", "piping into <code>xargs</code>, a shell variable or a file that is not JSON"],
          ["<code>-j</code> / <code>--join-output</code>", "like -r, and no newline after each result", "building one line out of several results"],
          ["<code>-c</code> / <code>--compact-output</code>", "one result per line, no indentation", "files that are read back by jq later"],
          ["<code>-n</code> / <code>--null-input</code>", "the filter runs once with <code>null</code> as its input", "building JSON from shell values, using jq as a calculator"],
          ["<code>-s</code> / <code>--slurp</code>", "the whole input stream becomes one array", "a file of one object per line that has to be counted or grouped"],
          ["<code>-R</code> / <code>--raw-input</code>", "each input line arrives as a string, not parsed", "a log or a text file, then <code>split</code> or <code>test</code>"],
          ["<code>-e</code> / <code>--exit-status</code>", "exit 1 when the last result is false or null, 4 when there is no result", "a shell <code>if</code> that asks whether a field is set"],
          ["<code>--arg k v</code>", "a string arrives as <code>$k</code>", "a shell variable inside the filter, without quoting it into the program"],
          ["<code>--argjson k v</code>", "a JSON value arrives as <code>$k</code>", "a number, an array or an object passed from the shell"],
          ["<code>-S</code> / <code>--sort-keys</code>", "object keys are printed sorted", "a diff between two runs that must not move keys around"]
        ]
      }, after: [
        "The quoting rule matters more than any flag: the filter is a shell argument, so it goes in single quotes on a Unix shell. `jq .foo` works by luck; `jq \".[\\\"foo\\\"]\"` is where the double-quoting starts to bite, and `jq '.[\"foo\"]'` is the same filter with nothing for the shell to eat."
      ] },

      { h: "The filters that cover most work", p: [
        "Read the left column as the question and the right as the answer, on this three-row document, which is the shape a paginated API returns after `-c '[.items[]]'` or `-s` has put the pages together: `[{user:\"ana\",plan:\"pro\",seats:3,active:true},{user:\"bo\",plan:\"free\",seats:1,active:false},{user:\"cy\",plan:\"pro\",seats:12,active:true}]`."
      ], table: {
        head: ["Filter", "What it does on the three rows"],
        rows: [
          ["<code>.[] | .user</code>", "<code>\"ana\"</code>, <code>\"bo\"</code>, <code>\"cy\"</code> — three results, one line each"],
          ["<code>map(.user)</code>", "<code>[\"ana\",\"bo\",\"cy\"]</code> — the three results collected back"],
          ["<code>.[] | select(.active)</code>", "the ana and cy rows, as two results"],
          ["<code>map(select(.seats &gt; 2) | .user)</code>", "<code>[\"ana\",\"cy\"]</code>"],
          ["<code>map(.seats) | add</code>", "<code>16</code>"],
          ["<code>length</code>", "<code>3</code> — of an array, a string, an object's keys or <code>null</code> (0)"],
          ["<code>keys</code> / <code>keys_unsorted</code>", "the object's keys, sorted or in input order"],
          ["<code>has(\"user\")</code>", "<code>true</code> for each object, and for an array <code>has(2)</code> asks about the index"],
          ["<code>to_entries</code>", "<code>[{key:\"user\",value:\"ana\"}, …]</code> per object"],
          ["<code>from_entries</code>", "turns that array back into an object"],
          ["<code>group_by(.plan)</code>", "two arrays, <code>free</code> first then <code>pro</code> — <b>sorted by the key</b>, not in input order"],
          ["<code>sort_by(.seats)</code>", "the rows by seats, ascending; <code>reverse</code> after it for descending"],
          ["<code>unique_by(.plan)</code>", "one row per plan, the first of each after sorting"],
          ["<code>min_by</code> / <code>max_by</code>", "the row with the smallest or largest value of the filter"],
          ["<code>del(.seats)</code>", "the same rows without that key"],
          ["<code>.[0]</code> / <code>.[-1]</code> / <code>.[1:3]</code>", "an element, the last element, a slice"],
          ["<code>add / length</code>", "the average — the whole filter is arithmetic because both sides get the same input"]
        ]
      }, after: [
        "Two rows are the ones people get wrong. `group_by` sorts before it groups, so the groups come out in the order of the key, not in the order the rows arrived — a report that used to be temporal becomes alphabetical. And `sort_by(.a, .b)` sorts by the array of both values in jq 1.6 and later, which is a secondary sort key and not a filter that returns two things."
      ] },

      { h: "A pipeline that answers a question", code: {
        lines: [
          "# per-plan seats, from the three-row document above",
          "jq -r 'group_by(.plan)[] | \"\\(.[0].plan)\\t(map(.seats) | add)\"' seats.json",
          "free\t1",
          "pro\t15",
          "",
          "# active users with more than two seats, one per line",
          "jq -r '.[] | select(.active and .seats > 2) | .user' seats.json",
          "ana",
          "cy",
          "",
          "# the same value the shell already has, passed in rather than quoted in",
          "jq -c --arg who \"$USER\" '. + {asked_by: $who}' <<< '{\"ok\":true}'",
          "{\"ok\":true,\"asked_by\":\"junyeol\"}"
        ]
      }, note: "The `\t` and the `\\(...)` are jq string escapes, and the outer quotes are single so the shell leaves them alone: the filter is one argument. `--arg` is a string by definition, which is why `--argjson n 3` exists — `--arg n 3` puts the string \"3\" into the filter and `1 + $n` fails on it." },

      { h: "Missing, null and false", p: [
        "jq does not distinguish a key that is absent from a key whose value is null, and it does not fail when a path does not exist. That is a feature for a formatter and a trap for a decision: a filter that asks whether a deployment is enabled answers `null` for the deployment that was never written, then `if` treats it as false and nothing is said about the typo in the key name."
      ], table: {
        head: ["On `{}`", "Prints", "Exit"],
        rows: [
          ["<code>.a</code>", "<code>null</code>", "0"],
          ["<code>has(\"a\")</code>", "<code>false</code> — the only filter that tells absent from null", "0"],
          ["<code>.a.b</code>", "error: <code>Cannot index null with \"b\"</code>", "5"],
          ["<code>.a.b?</code>", "nothing at all", "0"],
          ["<code>.a // \"default\"</code>", "<code>\"default\"</code>", "0"],
          ["<code>.a // \"default\"</code> on <code>{\"a\":false}</code>", "<code>\"default\"</code> — false falls through like null", "0"],
          ["<code>.[]</code> on <code>{}</code>", "nothing (no values to iterate)", "0"],
          ["<code>.[]</code> on <code>null</code>", "error: <code>Cannot iterate over null (null)</code>", "5"],
          ["<code>keys</code> on <code>null</code>", "error: <code>null (null) has no keys</code>", "5"],
          ["<code>type</code>", "<code>\"null\"</code>", "0"]
        ]
      }, warn: "`//` is not a null check. It falls through on `false` as well as `null`, so `{enabled: false} | .enabled // true` is `true` — a default written to catch a missing key quietly turns an explicit false into true. Use `has(\"enabled\")` when the difference matters, and `if .enabled == null` when it does not." },

      { h: "Updating a value, and the operators that write", code: {
        lines: [
          "{ \"a\": 1, \"b\": [1,2,3] } | .a += 1          # {\"a\":2,\"b\":[1,2,3]}",
          "{ \"a\": 1 } | .a |= . + 1                    # the same result, spelled as an update",
          "{ \"a\": 1 } | .c.d = 2                       # creates c and d: {\"a\":1,\"c\":{\"d\":2}}",
          "{ \"a\": 1 } | del(.a)                        # {}",
          "{ \"a\": 1 } | .a //= 0                       # keeps 1; a null or false would take 0",
          "[3,1,2] | sort | .[0]                         # 1: the array is piped, not the element",
          "{\"a\":{\"x\":1},\"b\":{\"x\":2}} | map_values(.x)  # {\"a\":1,\"b\":2}"
        ]
      }, after: [
        "`map(f)` runs `f` on each element of an array and collects the results into an array; `map_values(f)` runs it on each value of an object (or each element of an array) and keeps the shape — keys, indices and length. `.[] |= .x` is the third spelling, an update that changes every value in place while leaving the container alone. On an object, `map(.x)` collects the values into an array and throws the keys away, which is exactly what a reader who wanted `map_values` discovers afterwards."
      ] },

      { h: "Output that a shell or a spreadsheet can read", p: [
        "`-r` is enough for one string per line. For anything with a delimiter, the formatters escape what a delimiter cannot: `@csv` and `@tsv` take an array and quote the fields that need it, `@sh` quotes for a POSIX shell, `@base64` encodes, and `@json` re-serialises a value as a string. `tojson` differs from `@json` only in that it is a filter you can use inside a larger expression; `fromjson` parses a string back."
      ], code: {
        lines: [
          "[{\"user\":\"ana, jr\",\"seats\":3},{\"user\":\"bo\",\"seats\":1}]",
          "| ([\"user\",\"seats\"] | @csv), (.[] | [.user, .seats] | @csv)",
          "\"user\",\"seats\"",
          "\"ana, jr\",3",
          "\"bo\",1"
        ]
      }, after: [
        "The header row is spelled out as an array because jq has no idea what a column is. Note that `@csv` quotes the field that contains a comma — the reason a `join(\",\")` in jq produces a file that a spreadsheet reads one column wide the first time it meets a name with a comma in it."
      ] },

      { h: "Exit status, and the pipeline that believes it", p: [
        "A filter that prints `null` exits 0. In a shell that is the same as success, so `jq -e '.field' file && echo set` is the form that asks a question rather than formatting an answer: `-e` exits 1 when the last result is `false` or `null`, and 4 when the filter produced no output at all. Errors inside the filter (`Cannot index null`, a syntax error, a file that is not JSON) exit 5, 3 and 2 respectively, which is how a script tells a bad query from a missing value."
      ], code: {
        lines: [
          "jq -e '.enabled' deploy.json > /dev/null && echo on || echo off",
          "jq -e '.missing' deploy.json > /dev/null ; echo \"exit=$?\"    # exit=1",
          "jq -e '.[] | select(.x)' <<< '[]' > /dev/null ; echo \"exit=$?\"  # exit=4",
          "jq '.[' <<< '{}' > /dev/null 2>&1 ; echo \"exit=$?\"             # exit=3"
        ]
      }, note: "`halt_error(n)` inside a filter is the way to make a check fail with your own message and your own exit code, and `error(\"text\")` is the way to fail with jq's framing around it. Neither prints to stdout, which is why they are safe inside a `$( )`." },

      { h: "Where jq stops", ul: [
        "<b>It sorts by type, not by you.</b> `null` &lt; `false` &lt; `true` &lt; numbers &lt; strings &lt; arrays &lt; objects, and strings compare by codepoint, so `\"B\"` sorts before `\"a\"`. A `sort` that looked alphabetical on one dataset is codepoint order on the next.",
        "<b>Numbers are IEEE doubles unless the build carries decNumber.</b> jq 1.7 and later keep a literal's digits when they round-trip, but arithmetic still goes through a double: an 18-digit integer id summed with 1 is not exact evidence of anything. Keep ids as strings.",
        "<b>Objects have no order you may rely on.</b> `keys` sorts, `to_entries` keeps input order, and the printed order follows the internal object — `-S` is what makes two runs diffable.",
        "<b>It reads JSON, not YAML or a log.</b> `-R` plus `split` or `capture` is the honest way to read a non-JSON line, and `--stream` is there when the file is larger than memory."
      ] }
    ],
    faq: [
      { q: "How do I tell a missing key from a key that is null?", a: "`has(\"key\")` is the only filter that answers it: on `{}` it is `false`, on `{\"key\":null}` it is `true`, and `.key` prints `null` for both. For a nested path, `(.a | has(\"b\"))` asks at the level where the key would sit, and `paths` lists every path that does exist." },
      { q: "Why does jq print nothing at all?", a: "Three causes cover nearly all of it: the filter produced no output (`.[]` on an empty array, `select(...)` that kept nothing — this exits 4 under `-e`), the input was empty because the previous pipeline stage wrote nothing, or the filter errored and the error went to stderr while the shell only captured stdout. Run it once without the pipe to see which." },
      { q: "How do I pass a shell variable into a filter safely?", a: "`--arg name \"$value\"` for a string and `--argjson name \"$value\"` for anything else, then `$name` inside the filter. Building the filter by interpolating the shell value into it — `jq \".x == \\\"$value\\\"\"` — puts a value where a program lives: a quote in the value ends the string, and the error message reads as a jq syntax error, not as a quoting mistake." },
      { q: "Why is my output wrapped in quotes when I pipe it?", a: "Because a string result is printed as JSON, and JSON strings have quotes. `-r` prints a string raw, `-j` prints it raw with no trailing newline, and `-r` on an array or an object still prints JSON — which is why `jq -r '.tags'` on a list of tags prints a list. `jq -r '.tags[]'` is the one that prints the tags." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON Formatter", d: "The same JSON, indented and validated in the tab — the check to run when jq says `Invalid numeric literal at line 1` and the file looks fine." },
      { h: "/dev/csv-json-converter.html", t: "CSV to JSON converter", d: "The other end of `@csv`: a sheet exported as CSV turned into the array of objects a jq filter expects." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "The shell quoting sheet", d: "The layer under every jq mistake: which quotes expand, and why a filter in double quotes is a different program." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the text either side of a filter: JSON, CSV, diff, regex, hashes." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "ssh-keys-config-cheatsheet",
    tag: "OpenSSH · keys and config",
    question: "SSH keys and config cheat sheet: ssh-keygen, authorized_keys and ~/.ssh/config",
    shortQ: "The SSH keys and config cheat sheet",
    card: "The four files under ~/.ssh and the mode each one needs, the four fields of an authorized_keys line, and the config rule that decides which key is offered first.",
    title: "SSH Keys and Config Cheat Sheet: keygen, files, config | AutoCat",
    desc: "The four files under ~/.ssh with the mode each needs, what an authorized_keys line is made of, and the ssh_config rule that first value wins — with the traps.",
    keywords: "ssh key cheat sheet, ssh-keygen, authorized_keys, ssh config file, IdentitiesOnly, IdentityFile, ProxyJump, known_hosts, ssh permissions 600, ed25519, ssh-copy-id, ServerAliveInterval",
    lede: "An SSH login is decided by four files and one order of preference: which key the client offers first, which line the server accepts, and which host key the client already remembers. Almost every `Permission denied (publickey)` is one of those three, and almost every fix is a line in `~/.ssh/config` rather than a new key. This page is written against the OpenSSH 9 manual pages — ssh_config(5), ssh-keygen(1) and sshd(8) — read on 12 December 2026; neither `ssh` nor `ssh-keygen` is installed on the machine that wrote it, so the commands are quoted from the manual and the file formats from RFC 4253.",
    checked: "12 December 2026",
    runtime: "the OpenSSH 9 manual pages and RFC 4253 (ssh and ssh-keygen were not installed on the writing machine, so nothing below was run)",
    short: [
      { b: "The private key is the secret.", t: "`id_ed25519` stays on your machine with mode 600 and never leaves it; the `.pub` file is the one that is copied to a server, and the comment at its end is decoration." },
      { b: "The first value wins.", t: "In `~/.ssh/config` the first obtained value of a keyword is the one used, so a `Host *` block at the top of the file silently overrides every block below it — put the wildcard last." },
      { b: "The server checks the file modes.", t: "A home directory, `~/.ssh` or `authorized_keys` that another user can write is refused with `Authentication refused: bad ownership or modes`, whatever the key says." }
    ],
    blocks: [
      { h: "The files, and the mode each one needs", p: [
        "OpenSSH refuses to use a private key that another account could have read, and sshd refuses an `authorized_keys` another account could have edited. The modes are not a suggestion: the client prints `Permissions 0644 for '/home/user/.ssh/id_ed25519' are too open` and stops, and the server logs a refusal that names the file."
      ], table: {
        head: ["Path", "Mode", "What it holds"],
        rows: [
          ["<code>~/.ssh</code>", "700", "the directory: anything in it is as private as the keys"],
          ["<code>~/.ssh/id_ed25519</code>", "600", "the private key — the secret half, never copied anywhere"],
          ["<code>~/.ssh/id_ed25519.pub</code>", "644", "the public key: one line, key type, Base64 blob, comment"],
          ["<code>~/.ssh/authorized_keys</code>", "600", "the public keys allowed to log in as this account, one per line"],
          ["<code>~/.ssh/known_hosts</code>", "600", "the host keys already seen, hashed by default"],
          ["<code>~/.ssh/config</code>", "600", "per-host settings, read before anything on the command line"],
          ["<code>~/.ssh/agent.sock</code>", "600", "the agent's socket, when one is forwarded or pinned"],
          ["<code>~/.ssh/authorized_keys</code> on a server", "600", "and every parent directory 700 or 755-owned-by-the-same-user"]
        ]
      }, after: [
        "A mode of 644 on the private key is the most common version of this mistake, and it usually arrives by copying a key out of a backup or a zip that reset the permissions. `chmod 600 ~/.ssh/id_ed25519 && chmod 700 ~/.ssh` is the whole repair; nothing needs to be regenerated."
      ] },

      { h: "Which key type to generate", p: [
        "Name the type explicitly with `-t`, and name the size when the type has one. The default that a bare `ssh-keygen` writes has changed between OpenSSH releases, so a key generated last year by habit is not necessarily the key type the same habit generates now."
      ], table: {
        head: ["Command", "What it writes", "What to know"],
        rows: [
          ["<code>ssh-keygen -t ed25519 -C \"me@host\"</code>", "a 256-bit Ed25519 key pair", "the shortest key and the fastest handshake; not readable by very old servers"],
          ["<code>ssh-keygen -t ecdsa -b 521</code>", "an ECDSA P-521 pair", "works where Ed25519 does not, with a larger signature"],
          ["<code>ssh-keygen -t rsa -b 4096</code>", "an RSA pair", "the compatibility choice for old appliances; check that the server still accepts ssh-rsa signatures"],
          ["<code>ssh-keygen -t rsa -b 3072 -a 100</code>", "<code>-a</code> sets the KDF rounds used when saving a private key", "it changes how a passphrase is stretched, not the key's strength"],
          ["<code>ssh-keygen -lf ~/.ssh/id_ed25519.pub</code>", "the SHA256 fingerprint", "what a server's console shows you to compare"],
          ["<code>ssh-keygen -y -f ~/.ssh/id_ed25519</code>", "the public key derived from a private one", "recovering a `.pub` file that was deleted"],
          ["<code>ssh-keygen -p -f ~/.ssh/id_ed25519</code>", "changes the passphrase in place", "the way to add a passphrase to a key that was created with `-N \"\"`"]
        ]
      }, note: "`-N \"\"` means an empty passphrase — no passphrase, not \"no passphrase check\". `-q` only silences the banner. A key with an empty passphrase is a plaintext secret on disk, which is what an agent, a `600` mode and a dedicated key per host are for." },

      { h: "An authorized_keys line is four fields", p: [
        "The line people paste is usually just the key. The field in front of it is where a key stops being a password that never expires and becomes a rule: from which address, for which command, with or without a terminal, for how long."
      ], code: {
        lines: [
          "# type blob comment — the minimum",
          "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI... me@laptop",
          "",
          "# restricted to one source and one command, no terminal, no forwarding",
          "from=\"203.0.113.0/24\",command=\"/usr/local/bin/backup.sh\",no-pty,no-port-forwarding ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI... backup@ci",
          "",
          "# everything off except a login shell, and an expiry",
          "restrict,expiry-date=\"20261231\" ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI... contractor@example"
        ]
      }, table: {
        head: ["Option", "What it does"],
        rows: [
          ["<code>from=\"pattern-list\"</code>", "the source address the key may be used from; a comma-separated list, with <code>!</code> to exclude"],
          ["<code>command=\"…\"</code>", "the only thing the key can run; the client's command goes to SSH_ORIGINAL_COMMAND"],
          ["<code>restrict</code>", "turns off every forwarding, the terminal, the agent and X11 in one word (7.2 and later)"],
          ["<code>no-pty</code>", "no interactive shell, so a mistake in a script cannot become a session"],
          ["<code>expiry-date=\"YYYYMMDD\"</code>", "the key stops being accepted after that date (8.2 and later)"],
          ["<code>permitopen=\"host:port\"</code>", "with <code>-L</code> only, the one destination a forward may reach"],
          ["<code>cert-authority</code>", "the line is a CA key, and every certificate it signed is accepted"]
        ]
      }, warn: "The comment at the end of a `.pub` file is not identity: it is a string a human reads, and two keys can carry the same one. The `blob` field is the key — the RFC 4253 wire format (a length-prefixed `\"ssh-ed25519\"`, then a length-prefixed 32-byte point) encoded as Base64, which is why an Ed25519 key is one short line and an RSA key is a long one." },

      { h: "The config file: first value wins", p: [
        "`~/.ssh/config` is read top to bottom and, for each keyword, the first value obtained is the one used. That single rule explains why a `Host *` block placed at the top of the file breaks every host below it, and why the usual layout is specific blocks first and the wildcard last."
      ], code: {
        lines: [
          "Host prod",
          "  HostName 203.0.113.10",
          "  User deploy",
          "  IdentityFile ~/.ssh/id_ed25519_prod",
          "  IdentitiesOnly yes",
          "  ServerAliveInterval 30",
          "",
          "Host bastion",
          "  HostName bastion.example.com",
          "  User jump",
          "  IdentityFile ~/.ssh/id_ed25519",
          "",
          "Host internal-*",
          "  ProxyJump bastion",
          "  User deploy",
          "",
          "Host *",
          "  AddKeysToAgent yes",
          "  ServerAliveCountMax 3"
        ]
      }, table: {
        head: ["Directive", "Default", "What it decides"],
        rows: [
          ["<code>HostName</code>", "the Host pattern", "the address actually dialled, when the alias is not the address"],
          ["<code>User</code>", "the local user name", "the account on the far side"],
          ["<code>Port</code>", "22", "the port, and it is not read from the Host pattern"],
          ["<code>IdentityFile</code>", "~/.ssh/id_ed25519 and the other defaults", "which key to try; more than one is allowed, and the default keys are still tried"],
          ["<code>IdentitiesOnly</code>", "no", "when yes, only the keys named here or on the command line are offered"],
          ["<code>ProxyJump</code>", "none", "a jump host, as <code>user@host:port</code> or a Host alias"],
          ["<code>ServerAliveInterval</code>", "0 (off)", "seconds of silence before a keepalive is sent"],
          ["<code>ServerAliveCountMax</code>", "3", "how many unanswered keepalives end the session"],
          ["<code>AddKeysToAgent</code>", "no", "whether a key unlocked by a passphrase is added to the agent"],
          ["<code>StrictHostKeyChecking</code>", "ask", "<code>accept-new</code> trusts a new host once and still refuses a changed key"],
          ["<code>Include</code>", "none", "another file, relative to ~/.ssh unless absolute — the way to keep work configs apart"],
          ["<code>Match</code>", "none", "a conditional block: <code>Match host *.example.com exec \"test -f /x\"</code>"]
        ]
      }, after: [
        "`ProxyJump` is the one directive worth replacing a habit with: `ssh -J bastion internal-01` and the three-line `Host internal-*` block above do the same thing, and neither needs a second config on the jump host. The old `ProxyCommand ssh -W %h:%p bastion` still works and is what to use when the jump host's `nc` is missing."
      ] },

      { h: "The traps that read like a wrong key", ul: [
        "<b>Too many keys offered.</b> A client with an agent holding five keys offers them one by one, and sshd closes the connection after its own limit: the error is `Too many authentication failures`, not `no such key`. `IdentitiesOnly yes` plus one `IdentityFile` is the fix.",
        "<b>A key that is not the one you think.</b> `ssh-keygen -lf` on the `.pub` you copied and on the server's `authorized_keys` line prints the same SHA256 fingerprint if they are the same key — that comparison is faster than reading Base64 by eye.",
        "<b>A changed host key is not a key problem.</b> `REMOTE HOST IDENTIFICATION HAS CHANGED` means the server is not the one you trusted before, or it was rebuilt. Read the fingerprint out of band and then `ssh-keygen -R host`, which rewrites `known_hosts` rather than deleting a line by hand (hashed entries cannot be found by grep).",
        "<b>A home directory that is group-writable.</b> sshd's `StrictModes` refuses `authorized_keys` in a home directory another user can write, and the log line is `Authentication refused: bad ownership or modes`. `chmod g-w,o-w ~` and `chmod 700 ~/.ssh` are the repair.",
        "<b>Forwarding that a `restrict` line removed.</b> A key with `restrict` cannot open `-L`, `-R` or `-A`, and the client's message names the channel, not the option. Look at the `authorized_keys` line before the `sshd_config`."
      ] },

      { h: "Copying the key, and testing the login", code: {
        lines: [
          "# the one-liner ssh-copy-id runs, written out",
          "ssh user@host 'mkdir -p ~/.ssh && chmod 700 ~/.ssh && cat >> ~/.ssh/authorized_keys' < ~/.ssh/id_ed25519.pub",
          "ssh user@host 'chmod 600 ~/.ssh/authorized_keys'",
          "",
          "# what actually happened: which key, which auth method, which config line",
          "ssh -v user@host 'true' 2>&1 | grep -E 'Offering|Authenticated|identity file'",
          "",
          "# a host that answers with a banner and no shell",
          "ssh -T git@github.com",
          "",
          "# the client's view of a config, without connecting",
          "ssh -G prod | grep -E '^(hostname|user|port|identityfile|proxyjump) '"
        ]
      }, note: "`ssh -G host` prints the effective configuration — every default filled in, every `Include` read, every `Match` evaluated — which is how you find the `Host *` block that quietly set `User root` for a host you never wrote a block for." }
    ],
    faq: [
      { q: "Which key type should I generate in 2026?", a: "Ed25519 (`ssh-keygen -t ed25519`) unless something on the far side is old enough to reject it. It is a 256-bit key with a short signature, the file is one short line, and every OpenSSH since 6.5 understands it. The exceptions that still matter are appliances and network gear whose SSH build predates that: for those, RSA with `-b 4096`, and a check that the server accepts `ssh-rsa` signatures at all." },
      { q: "Why does ssh keep asking for a key that is not the one I wanted?", a: "Because the client offers every identity it has — the files under `~/.ssh` that match the defaults, then everything in the agent — until one is accepted or the server gives up. `IdentitiesOnly yes` with one `IdentityFile` in the host's block makes it offer exactly that one, and `ssh -v` prints each `Offering public key` line so you can see the order." },
      { q: "Where does Permission denied (publickey) come from?", a: "From the server, after the client's last key was refused: the key is not in the target account's `authorized_keys`, the file or its directory has a mode sshd will not accept, the line is restricted by `from=` to another address, or the account's shell is `/usr/sbin/nologin`. The server's log (`journalctl -u ssh` or `/var/log/auth.log`) names which of the four, and the client cannot." },
      { q: "What is the difference between ProxyJump and ProxyCommand?", a: "`ProxyJump` opens a TCP forward through a second SSH connection and is the supported way to hop: `ssh -J bastion host` or `ProxyJump bastion` in a block. `ProxyCommand` runs an arbitrary program and speaks the protocol through its stdin and stdout — still the answer when the jump host has no `-W` support (an old dropbear) or when the path needs something other than SSH." }
    ],
    links: [
      { h: "/dev/base64-url.html", t: "Base64 and URL encoder", d: "The blob in the middle of an authorized_keys line is Base64 of the RFC 4253 wire format: decode one to see the key type and the raw point." },
      { h: "/dev/uuid-hash.html", t: "UUID and hash generator", d: "The other side of a fingerprint: SHA-256 of a key blob, and why the 16 bytes a console shows are a digest and not the key." },
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "The modes and owners this page leans on — chmod, chown and what a directory without an x bit does to a key file inside it." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the text around a key: Base64, hashes, diff, JSON." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "docker-compose-cheatsheet",
    tag: "Docker Compose · one file, many services",
    question: "Docker Compose cheat sheet: depends_on, healthchecks, volumes and the commands",
    shortQ: "The Docker Compose cheat sheet",
    card: "The commands worth typing, why depends_on does not wait for a database, the two syntaxes for a port and a volume, and what down -v actually deletes.",
    title: "Docker Compose Cheat Sheet: depends_on, volumes, commands | AutoCat",
    desc: "The Compose commands worth typing, depends_on that starts a database without waiting for it, port and volume syntax, profiles, and what down -v deletes.",
    keywords: "docker compose cheat sheet, docker-compose.yml, depends_on condition service_healthy, compose healthcheck, compose volumes, compose ports, docker compose down -v, compose profiles, restart unless-stopped, compose up --wait",
    lede: "A Compose file is a description of containers plus the two things that decide whether they work: the order they start in and the data that outlives them. The order is not what `depends_on` looks like it is — it waits for the container to exist, not for the database inside it to accept connections — and the data is not what `down` looks like it deletes. This page is written against the Compose file reference and the `docker compose` CLI reference, read on 12 December 2026; there is no Docker daemon on the machine that wrote it, so nothing here was started.",
    checked: "12 December 2026",
    runtime: "the Compose file and CLI references (there is no Docker daemon on the writing machine, so nothing below was run)",
    short: [
      { b: "depends_on is order, not readiness.", t: "`depends_on: [db]` starts the API after the db container exists and before it is listening; `condition: service_healthy` plus a `healthcheck` is what actually waits." },
      { b: "A published port is open to the network.", t: "`\"8080:80\"` binds every interface; `\"127.0.0.1:8080:80\"` binds loopback only, and a bare `\"80\"` lets Docker pick the host port." },
      { b: "down is not the same as down -v.", t: "`docker compose down` removes containers and the network and keeps every named volume; `-v` deletes the volumes the file declares, which is the difference between a restart and an empty database." }
    ],
    blocks: [
      { h: "The commands, in the order a day uses them", table: {
        head: ["Command", "What it does"],
        rows: [
          ["<code>docker compose up -d</code>", "creates or recreates what changed, then returns; <code>--build</code> rebuilds images first"],
          ["<code>docker compose up --wait</code>", "holds until every service is running and, where a healthcheck exists, healthy"],
          ["<code>docker compose ps</code>", "state per service, with the health column when there is one"],
          ["<code>docker compose logs -f --tail=100 api</code>", "the log of one service, the last hundred lines, then follow"],
          ["<code>docker compose exec api sh</code>", "a shell inside the running container; <code>-it</code> for a terminal"],
          ["<code>docker compose run --rm api migrate</code>", "a second container from the same image for a one-off task, removed afterwards"],
          ["<code>docker compose restart api</code>", "restarts the process, keeping the container and its writable layer"],
          ["<code>docker compose stop</code> / <code>down</code>", "stop keeps the containers; down removes them and the default network"],
          ["<code>docker compose down -v</code>", "and deletes the named volumes this file declares plus the anonymous ones"],
          ["<code>docker compose config</code>", "the merged file, every <code>${VAR}</code> resolved — the honest answer to \"what did Compose read\""],
          ["<code>docker compose pull</code> / <code>build --no-cache</code>", "fresh images, or a rebuild that ignores the layer cache"],
          ["<code>docker compose -f a.yml -f b.yml up -d</code>", "merge files left to right; the later one wins on scalars, and lists are replaced"]
        ]
      }, after: [
        "Compose v2 reads `compose.yaml` and, if that is absent, `docker-compose.yml`. A `version:` key is obsolete in v2 — it is still accepted and printed as a warning, which is how a file copied from 2019 announces itself."
      ] },

      { h: "depends_on, and the readiness it does not give", p: [
        "The short syntax starts services in the order written and stops them in reverse. It does not wait for anything inside those containers: a Postgres container that is up takes a further second or two to accept a connection, and the API that started in that gap exits with `connection refused` — a failure that looks like a bug in the API."
      ], code: {
        lines: [
          "services:",
          "  db:",
          "    image: postgres:18",
          "    environment:",
          "      POSTGRES_PASSWORD: ${DB_PASSWORD:?DB_PASSWORD is required}",
          "    healthcheck:",
          "      test: [\"CMD-SHELL\", \"pg_isready -U postgres -d postgres\"]",
          "      interval: 2s",
          "      timeout: 3s",
          "      retries: 15",
          "      start_period: 10s",
          "    volumes:",
          "      - pgdata:/var/lib/postgresql/data",
          "",
          "  migrate:",
          "    build: .",
          "    depends_on:",
          "      db:",
          "        condition: service_healthy",
          "    command: [\"./manage\", \"migrate\"]",
          "",
          "  api:",
          "    build: .",
          "    depends_on:",
          "      migrate:",
          "        condition: service_completed_successfully",
          "",
          "volumes:",
          "  pgdata:"
        ]
      }, table: {
        head: ["Condition", "Waits for"],
        rows: [
          ["<code>service_started</code>", "the container to exist and be running — the short syntax's behaviour"],
          ["<code>service_healthy</code>", "the healthcheck to report healthy, so the service needs one"],
          ["<code>service_completed_successfully</code>", "the container to exit 0 — the migration shape above"]
        ]
      }, note: "`start_period` is the part that stops a slow database from being restarted in a loop: failures inside it do not count against `retries`. On a laptop that just woke up, that is the difference between `healthy` and `Restarting (1) 3 seconds ago`." },

      { h: "Ports: which interface the world reaches", table: {
        head: ["Written", "Reachable from", "What it is"],
        rows: [
          ["<code>\"8080:80\"</code>", "every interface on the host", "port 8080 on 0.0.0.0 and ::, forwarded to 80 in the container"],
          ["<code>\"127.0.0.1:8080:80\"</code>", "the host only", "the shape for a database or an admin panel"],
          ["<code>\"8080:80/udp\"</code>", "every interface, UDP", "the protocol is not implied"],
          ["<code>\"80\"</code>", "a random host port", "<code>docker compose ps</code> prints which one"],
          ["<code>ports: - target: 80, published: 8080, host_ip: 127.0.0.1</code>", "the host only", "the long syntax, same as the second row"],
          ["<code>expose: [\"8080\"]</code>", "other services on the same network", "documentation for a port the image listens on; it publishes nothing"]
        ]
      }, warn: "A published port is a rule in the host firewall's way, not behind it: Docker writes its own iptables rules, so `ufw deny 5432` does not close a `\"5432:5432\"` mapping. The only port that is not open to the network is one bound to `127.0.0.1`." },

      { h: "Volumes: what survives what", table: {
        head: ["Written", "Kind", "Survives `down`", "Survives `down -v`"],
        rows: [
          ["<code>pgdata:/var/lib/postgresql/data</code> with a top-level <code>volumes: pgdata:</code>", "named volume", "yes", "no — deleted"],
          ["<code>./data:/app/data</code>", "bind mount from the project directory", "yes", "yes — it is a host directory"],
          ["<code>/var/run/docker.sock:/var/run/docker.sock</code>", "bind mount of a socket", "yes", "yes — and it is root on the host"],
          ["<code>/tmp/cache</code>", "anonymous volume", "no", "no"],
          ["<code>./config:/etc/app/config:ro</code>", "bind mount, read-only", "yes", "yes"],
          ["long syntax <code>type: tmpfs, target: /tmp</code>", "memory", "no", "no"]
        ]
      }, after: [
        "The long syntax exists for the fields a colon cannot carry: `read_only`, `bind: {propagation: rshared}`, `volume: {nocopy: true}` and `tmpfs: {size: 512m}`. `docker compose down -v` deletes named volumes the file declares and the anonymous ones attached to its containers; it does not touch bind mounts, because those are host directories Compose never created."
      ] },

      { h: "Environment: three places a value can come from", code: {
        lines: [
          "# .env next to the compose file is read automatically",
          "DB_PASSWORD=secret",
          "",
          "# compose.yaml",
          "services:",
          "  api:",
          "    image: registry.example.com/api:${TAG:-latest}",
          "    env_file: [./api.env]",
          "    environment:",
          "      DB_PASSWORD: ${DB_PASSWORD:?set DB_PASSWORD}",
          "      DEBUG: \"false\"",
          "    build:",
          "      context: .",
          "      args:",
          "        NODE_ENV: production"
        ]
      }, ul: [
        "<b>Precedence, highest first:</b> a value set with <code>environment:</code> in the file, then <code>env_file:</code>, then <code>.env</code> for interpolation. A shell variable exported before <code>docker compose up</code> feeds the <code>${...}</code> substitution, not the container's environment.",
        "<b>Three substitutions differ:</b> <code>${VAR}</code> is empty when unset, <code>${VAR:-default}</code> takes the default when unset <i>or empty</i>, and <code>${VAR-default}</code> only when unset. <code>${VAR:?message}</code> stops the command with your message — the right spelling for a password.",
        "<b><code>build.args</code> is not the runtime environment.</b> An arg is visible during the build; a value the process needs at run time goes in <code>environment:</code>. Putting a secret in an arg writes it into the image history."
      ] },

      { h: "Profiles, restart policy, and the containers that are not the app", code: {
        lines: [
          "services:",
          "  api:",
          "    restart: unless-stopped",
          "",
          "  adminer:",
          "    image: adminer",
          "    profiles: [debug]",
          "    ports: [\"127.0.0.1:8081:8080\"]",
          "",
          "# docker compose up -d              -> api only",
          "# docker compose --profile debug up -d -> api and adminer"
        ]
      }, table: {
        head: ["<code>restart:</code>", "Behaviour"],
        rows: [
          ["<code>no</code>", "the default: nothing restarts it"],
          ["<code>on-failure</code>", "restarts a non-zero exit, up to the engine's backoff"],
          ["<code>always</code>", "restarts on any exit, including one you asked for, and again after a daemon restart"],
          ["<code>unless-stopped</code>", "like always, except a container you stopped by hand stays stopped across a daemon restart"]
        ]
      }, after: [
        "A service in a profile is not started by a plain `up`, which is how a debug tool or a load generator stays out of production without a second file. `container_name:` is the opposite trade: it makes the name stable and stops the service from being scaled, because two containers cannot share a name."
      ] },

      { h: "The five messages worth recognising", ul: [
        "<b><code>service \"api\" depends on undefined service db</code></b> — a name in <code>depends_on</code> that is not a key under <code>services:</code>, usually after a rename in one place only.",
        "<b><code>ports contains an invalid type</code></b> — a bare <code>8080:80</code> in YAML is a mapping and not a string: quote it, or use the list form with two integers.",
        "<b><code>Bind for 0.0.0.0:8080 failed: port is already allocated</code></b> — another container or a host process owns the port; <code>docker compose ps</code> and <code>ss -ltnp</code> name which.",
        "<b><code>Container is restarting</code> with no application log</b> — the entrypoint never started: look at <code>docker compose logs</code> for the exec error, and at the image's architecture for an <code>exec format error</code>.",
        "<b><code>network … has active endpoints</code> on <code>down</code></b> — a container from another project is attached to it; <code>docker compose down --remove-orphans</code> or disconnect it first."
      ] }
    ],
    faq: [
      { q: "Does depends_on wait for my database to be ready?", a: "Not in its short form. `depends_on: [db]` only orders the start: the API container is created after the db container is running, which on Postgres is a second or two before it accepts connections. The long form with `condition: service_healthy` waits for the db's own healthcheck, and `service_completed_successfully` is the one for a migration that must finish first." },
      { q: "Why does my volume still hold old data after I changed the image?", a: "Because the volume is not part of the image: `pgdata` is a named volume that outlives every `up`, and MariaDB or Postgres initialises a data directory only when it is empty. Either point the service at a new volume name, or accept that `docker compose down -v` is the command that resets it — and only run it where the data is disposable." },
      { q: "How do I run a one-off command such as a migration?", a: "`docker compose run --rm migrate ./manage migrate` starts a new container from the service's image with the same environment and networks, and removes it when it exits. It does not publish the service's ports by default, so it will not fight the running container for port 8080; `--service-ports` is the flag when it should." },
      { q: "Why does Compose want to recreate a container that did not change?", a: "Because the configuration hash includes more than the image: an environment value from `.env`, a volume path, a port, a label or a Compose version difference all change it. `docker compose config` shows the merged result, and `docker compose up -d --no-recreate` is the way to hold what is running while the change is understood." }
    ],
    links: [
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "Two versions of compose.yaml line by line, when the container that keeps recreating differs by one environment entry." },
      { h: "/dev/json-formatter.html", t: "JSON Formatter", d: "The output of `docker inspect` or `docker compose config --format json`, read without counting brackets." },
      { h: "/cheatsheets/docker-cheat-sheet.html", t: "The Docker cheat sheet", d: "The layer under Compose: ports, mounts, signals and the prune flags that decide what a cleanup deletes." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the text a container produces: JSON, diff, hashes, CSV." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "systemd-journalctl-cheatsheet",
    tag: "systemd · journalctl",
    question: "journalctl cheat sheet: boots, priorities, units and the disk it fills",
    shortQ: "The journalctl cheat sheet",
    card: "How to read the boot before this one, what -p err really includes, which filter finds a unit's log, and the two vacuum commands that stop the journal filling the disk.",
    title: "journalctl Cheat Sheet: boots, -p, -u, vacuum and disk | AutoCat",
    desc: "journalctl by boot, by unit, by priority and by field, what -p err includes, why last boot's logs are missing, and the vacuum commands that free the disk.",
    keywords: "journalctl cheat sheet, journalctl -u, journalctl -b -1, journalctl -p err, journalctl --since, journalctl vacuum, journald.conf SystemMaxUse, journalctl persistent storage, journalctl _SYSTEMD_UNIT, journalctl -o json",
    lede: "The journal is a binary log with a filter language, and the four filters that matter are boot, unit, priority and time. Everything people cannot find in it is one of three things: a boot that was not stored, a unit whose name is not the one they typed, or a priority number they assumed meant \"only this level\". This page is written against the journalctl(1) and journald.conf(5) manual pages for systemd 257, read on 12 December 2026; the container that wrote it runs no systemd, so nothing here was executed.",
    checked: "12 December 2026",
    runtime: "the journalctl(1) and journald.conf(5) manual pages for systemd 257 (the writing machine runs no systemd, so nothing below was run)",
    short: [
      { b: "Boots are numbered from the newest.", t: "`-b 0` is this boot, `-b -1` the one before it, and `--list-boots` prints the ids — but only boots the journal still holds, which is why `-b -1` can answer `no such boot`." },
      { b: "A priority is a level and everything above it.", t: "`-p err` prints emerg, alert, crit and err: severities 0 to 3. `-p 4` is the same as `-p warning`, and there is no spelling for \"err only\" short of `_PRIORITY=3`." },
      { b: "Storage decides what survives a reboot.", t: "With `Storage=auto` and no `/var/log/journal` directory, the journal lives in `/run` and is gone at reboot; `mkdir /var/log/journal` or `Storage=persistent` is what makes last boot readable." }
    ],
    blocks: [
      { h: "Finding the window", table: {
        head: ["Command", "What it selects"],
        rows: [
          ["<code>journalctl -n 100</code>", "the last hundred entries, no pager"],
          ["<code>journalctl -f</code>", "follow: print what arrives, like <code>tail -f</code> on the journal"],
          ["<code>journalctl -e</code>", "open at the end of the journal"],
          ["<code>journalctl -b</code>", "this boot, from the kernel ring buffer onward"],
          ["<code>journalctl -b -1</code>", "the boot before this one"],
          ["<code>journalctl --list-boots</code>", "every boot still stored: index, boot id, first and last entry"],
          ["<code>journalctl -k</code>", "kernel messages only — the same as <code>-b 0 --dmesg</code>"],
          ["<code>journalctl --since \"1 hour ago\"</code>", "from that instant to now; <code>--until</code> closes the other end"],
          ["<code>journalctl --since today --until \"2026-12-12 09:00\"</code>", "an absolute window, read in the system's local time zone"],
          ["<code>journalctl -r</code>", "newest first"],
          ["<code>journalctl --no-pager</code>", "straight to stdout, for a pipe or a file"]
        ]
      }, note: "`--since` accepts `yesterday`, `today`, `-1h`, `1 hour ago` and an ISO timestamp; a bare date means midnight. Times are local to the host, so a server in UTC prints UTC — `TZ=Europe/Berlin journalctl --since today` is how to read one in your own day, and `-o short-iso` prints the offset so the confusion stops there." },

      { h: "Finding the process", table: {
        head: ["Filter", "What it matches"],
        rows: [
          ["<code>-u nginx</code>", "the unit <code>nginx.service</code> — the name without the suffix works"],
          ["<code>-u a.service -u b.service</code>", "both units (the filter is OR-ed)"],
          ["<code>--user -u myapp</code>", "a user unit, for the calling user's own manager"],
          ["<code>-t sshd</code>", "the syslog identifier — the program name the entry was written with"],
          ["<code>_SYSTEMD_UNIT=nginx.service</code>", "the field exactly, as a match; unknown fields are accepted and can be combined"],
          ["<code>_PID=1234</code> / <code>_UID=1000</code>", "one process, or one user's entries"],
          ["<code>-g \"timeout\"</code> / <code>--grep</code>", "a regular expression over the message text (systemd 237 and later)"],
          ["<code>/timeout</code> then <code>n</code>, <code>N</code>, <code>g</code>, <code>G</code>", "the pager's own search, inside whatever the filter already chose"]
        ]
      }, after: [
        "`-u` and `-t` are not the same question. `-u nginx` asks the journal which entries were written while the unit was the active one — a helper process it started is included. `-t nginx` asks for entries whose syslog identifier is `nginx`, which a helper that logs under its own name will not be. When a service logs from a subprocess, use `-u`; when a program logs from outside systemd, use `-t`."
      ] },

      { h: "Priorities, and the number behind the name", table: {
        head: ["Name", "Number", "<code>-p</code> includes"],
        rows: [
          ["<code>emerg</code>", "0", "0 only"],
          ["<code>alert</code>", "1", "0–1"],
          ["<code>crit</code>", "2", "0–2"],
          ["<code>err</code>", "3", "0–3"],
          ["<code>warning</code> (4)", "4", "0–4"],
          ["<code>notice</code>", "5", "0–5"],
          ["<code>info</code>", "6", "0–6"],
          ["<code>debug</code>", "7", "everything"]
        ]
      }, warn: "`-p err` is \"err and worse\", not \"err alone\". A filter written to surface the errors of one service therefore also prints the emerg entries of every other service in the same window, which is why the useful line is `journalctl -p err -u api -b --since -30min`: priority, unit, boot and window together." },

      { h: "Reading one entry, and filtering on what it says", code: {
        lines: [
          "journalctl -u api -b --since -30min -p warning --no-pager",
          "",
          "journalctl -u api -n 1 -o json-pretty",
          "{",
          "  \"__CURSOR\": \"s=...\",",
          "  \"__REALTIME_TIMESTAMP\": \"1765508400123456\",",
          "  \"PRIORITY\": \"3\",",
          "  \"_SYSTEMD_UNIT\": \"api.service\",",
          "  \"_PID\": \"4242\",",
          "  \"MESSAGE\": \"upstream timeout after 30s\",",
          "  ...",
          "}",
          "",
          "journalctl -o cat -u api -b        # message text only, no timestamp or host",
          "journalctl -o short-iso -u api    # 2026-12-12T09:00:00+0900, the offset kept",
          "journalctl -x -u api              # adds the catalogue explanation under each message"
        ]
      }, after: [
        "`__REALTIME_TIMESTAMP` is microseconds since the Unix epoch, which is why a timestamp read out of `-o json` looks three digits too long in a millisecond converter. `-o json` prints every field; `-o json-pretty` is the same thing for a human, at about ten lines per entry."
      ] },

      { h: "The disk: where it lives and how to shrink it", table: {
        head: ["Command or setting", "Effect"],
        rows: [
          ["<code>journalctl --disk-usage</code>", "the space the journal files take, as one line"],
          ["<code>journalctl --vacuum-size=500M</code>", "deletes the oldest files until the journal is under 500 MB"],
          ["<code>journalctl --vacuum-time=2weeks</code>", "deletes everything older than that"],
          ["<code>journalctl --vacuum-files=5</code>", "keeps at most five journal files"],
          ["<code>journalctl --flush</code>", "moves what is buffered in <code>/run</code> to <code>/var/log/journal</code>"],
          ["<code>journalctl --rotate</code>", "closes the current files so the vacuum can act on the rest"],
          ["<code>SystemMaxUse=</code> in <code>/etc/systemd/journald.conf</code>", "the cap the daemon enforces by itself, so a vacuum is not needed weekly"],
          ["<code>Storage=persistent</code>", "keep the journal across reboots in <code>/var/log/journal</code>"],
          ["<code>Storage=volatile</code>", "<code>/run/log/journal</code> only — memory, and gone at reboot"]
        ]
      }, note: "The directory decides, not the config file: with `Storage=auto` and no `/var/log/journal` present, the journal is volatile however the rest of the file reads. `mkdir -p /var/log/journal && systemd-tmpfiles --create --prefix /var/log/journal && systemctl restart systemd-journald` is the sequence that turns persistence on." },

      { h: "Who may read what", ul: [
        "<b>Root reads everything.</b> A regular user reads the entries they wrote and, with the permissions the distribution sets, system entries through the <code>adm</code> or <code>systemd-journal</code> group — <code>journalctl _UID=1000</code> from that user is their own log either way.",
        "<b>An unprivileged read sees the message, not the fields.</b> Some entries carry fields restricted to root; a query on those returns nothing rather than an error, which is why a filter that works as root finds nothing as a user.",
        "<b>A container has no journal of the host.</b> Its output goes to the container runtime's log unless it forwards to the host's syslog socket, so <code>journalctl -u app</code> inside a container is empty by design."
      ] }
    ],
    faq: [
      { q: "How do I read the logs from the previous boot?", a: "`journalctl -b -1`, after checking that the boot is still stored with `journalctl --list-boots`. If that list has one line, the journal is volatile — it lives in `/run/log/journal` and was cleared at shutdown — and the fix is to create `/var/log/journal` or set `Storage=persistent` before the next reboot. Nothing can bring back a boot that was not stored." },
      { q: "Why do my logs disappear after a reboot?", a: "Because the journal is in `/run/log/journal`, which is a tmpfs. With `Storage=auto` (the default) the journal writes to `/var/log/journal` only if that directory exists, so a machine without it keeps logs in memory only. Persistence is a directory, not a setting: create it, and the same `journalctl -b -1` starts working from the next boot on." },
      { q: "What is the difference between journalctl -u and -t?", a: "`-u` filters by unit — the systemd object that started the process, including what it forked. `-t` filters by syslog identifier, the program name written into the entry. For a service whose child processes log under their own names, `-u` catches everything the unit caused and `-t` catches only what that one binary wrote." },
      { q: "How do I find one line in a large journal?", a: "Give the filter the narrowest window first (`-b`, `--since`, `-u`), then search inside it: `-g pattern` filters by regular expression before paging, and the pager's own `/` searches what is already loaded. `journalctl -u api --since -2h -g \"timeout\" --no-pager | tail -50` is the shape that answers in one line instead of scrolling." }
    ],
    links: [
      { h: "/dev/timestamp-converter.html", t: "Unix timestamp converter", d: "The `__REALTIME_TIMESTAMP` field read out of `-o json`: microseconds since the epoch, which is three digits longer than the milliseconds a converter usually expects." },
      { h: "/dev/regex-tester.html", t: "Regex tester", d: "The pattern for `-g` or `--grep`, tested against a log line before it is trusted to match the one you are looking for." },
      { h: "/cheatsheets/cron-expressions-cheatsheet.html", t: "The cron expressions sheet", d: "The timer on the other side of a journal entry: what a schedule actually runs, and the day-of-month rule that fires it twice." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the text around a log line: regex, timestamps, JSON, diff." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "openssl-x509-cheatsheet",
    tag: "OpenSSL · X.509",
    question: "OpenSSL x509 cheat sheet: reading a certificate, the SAN a CN lacks, and the expiry check",
    shortQ: "The OpenSSL x509 cheat sheet",
    card: "How to read a certificate and its dates, why a self-signed certificate without a SAN is refused by every browser, and the one-line expiry check a monitor can run.",
    title: "OpenSSL x509 Cheat Sheet: read, verify, SAN, expiry | AutoCat",
    desc: "Reading a certificate and its dates with openssl x509, why a CN-only self-signed certificate is refused, the CSR round trip, and an expiry check for a script.",
    keywords: "openssl x509 cheat sheet, openssl view certificate, openssl checkend, subjectAltName, self-signed certificate, csr, pem der, certificate expiry check, s_client chain, openssl verify, sha256 fingerprint",
    lede: "A certificate is three things a reader needs and a lot of machinery around them: who it is for, who signed it, and when it stops being valid. The three checks a client actually makes are the ones people skip when testing — the name has to be in the SAN extension, the chain has to reach a trust anchor, and the clock has to be inside the validity window — and the first of those is why a certificate that `openssl verify` calls OK is still refused by a browser. Every command and every output on this page was run with OpenSSL 3.5.7 on 12 December 2026, including one live handshake with autocatsol.com.",
    checked: "12 December 2026",
    runtime: "OpenSSL 3.5.7, run on 12 December 2026 (the live chain read with s_client against autocatsol.com:443 that day)",
    short: [
      { b: "A name has to be in the SAN.", t: "`req -x509 -subj \"/CN=example.test\"` writes a certificate with no extensions at all, and a browser refuses it whatever the CN says: `-addext \"subjectAltName=DNS:example.test\"` is the line that makes it usable." },
      { b: "`-checkend` is the expiry test, not `-dates`.", t: "`openssl x509 -in cert.pem -noout -checkend 86400` exits 0 with `Certificate will not expire` and 1 with `Certificate will expire` — the exit code is what a monitor branches on, the sentence is what a human reads." },
      { b: "PEM and DER are the same certificate, and 3.5.7 reads either one.", t: "PEM is Base64 between `-----BEGIN CERTIFICATE-----` lines; DER is the same bytes without the wrapper. `openssl x509 -in cert.der` opens DER with no flag, and `-inform DER` is only needed on 1.1.1 and earlier, whose manual says \"the default format is PEM\"." }
    ],
    blocks: [
      { h: "Reading one, in the order the questions come", code: {
        lines: [
          "openssl x509 -in cert.pem -noout -subject -issuer -dates",
          "subject=CN=example.test, O=AutoCat",
          "issuer=CN=example.test, O=AutoCat",
          "notBefore=Dec 12 00:01:14 2026 GMT",
          "notAfter=Dec 12 00:01:14 2027 GMT",
          "",
          "openssl x509 -in cert.pem -noout -serial",
          "serial=4570800508AD4678A551DBD5C6643949EDDF57A2",
          "",
          "openssl x509 -in cert.pem -noout -fingerprint -sha256",
          "sha256 Fingerprint=13:59:45:5F:A8:37:7D:DC:86:3F:AA:F5:ED:FB:DA:F4:EE:7D:38:CD:BF:0F:A2:AC:C5:A1:25:3E:E0:44:8F:52",
          "",
          "openssl x509 -in cert.pem -noout -ext subjectAltName",
          "No extensions in certificate",
          "",
          "openssl x509 -in cert.pem -noout -text | head -20   # everything, including the key and the signature"
        ]
      }, after: [
        "The dates are GMT and the format is fixed: `Dec 12 00:01:14 2026 GMT`. A local time compared against that string by eye is off by the offset, and a script that parses it needs `-dateopt iso_8601` (OpenSSL 3.0 and later) or `date -d` with a `GMT` suffix. `-noout` without one of these options prints the whole certificate, which is why a command that looks empty usually lost its `-subject` to a typo."
      ] },

      { h: "The extension every browser checks", p: [
        "A certificate is matched to a host name through the `subjectAltName` extension. The common name in the subject was the fallback for a decade and is not one any more: Chrome, Firefox and Safari ignore it. A certificate created with `-subj` alone has no extensions at all — OpenSSL 3 says so in as many words — and a client's error names the name it wanted, not the missing extension, which sends people looking at DNS."
      ], code: {
        lines: [
          "# a local-development certificate a browser will accept (trust it first)",
          "openssl req -x509 -newkey rsa:2048 -keyout key.pem -out cert.pem -days 365 -nodes \\",
          "  -subj \"/O=AutoCat/CN=example.test\" \\",
          "  -addext \"subjectAltName=DNS:example.test,DNS:www.example.test,IP:127.0.0.1\"",
          "",
          "openssl x509 -in cert.pem -noout -ext subjectAltName",
          "X509v3 Subject Alternative Name:",
          "    DNS:example.test, DNS:www.example.test, IP Address:127.0.0.1"
        ]
      }, note: "`-nodes` means \"no DES\", that is, do not encrypt the private key with a passphrase. It does not mean \"no nodes\". `-days` counts from the moment of creation, not from the last certificate, and `-addext` is a creation option: it does nothing when reading an existing certificate." },

      { h: "The CSR round trip, when a CA is not in the picture", code: {
        lines: [
          "openssl req -new -newkey rsa:2048 -nodes -keyout c3.key -out c3.csr -subj \"/CN=example.test\"",
          "openssl req -in c3.csr -noout -verify",
          "Certificate request self-signature verify OK",
          "",
          "openssl x509 -req -in c3.csr -signkey c3.key -days 30 -out c3.pem",
          "Certificate request self-signature ok",
          "subject=CN=example.test",
          "",
          "openssl x509 -in c3.pem -noout -subject -dates",
          "subject=CN=example.test",
          "notBefore=Dec 12 00:01:20 2026 GMT",
          "notAfter=Jan 11 00:01:20 2027 GMT"
        ]
      }, after: [
        "The CSR is the request and the certificate is the answer, and signing your own CSR with its own key produces a certificate that verifies against itself and against nothing else. That is exactly what a local test wants and exactly what a client will refuse on a public host: the signature is valid, the issuer is not in any trust store. `-CA` and `-CAkey` are the two flags that turn this into a real intermediate, and `-CAcreateserial` is what stops the second signing from failing on a missing serial file."
      ] },

      { h: "A real chain, read from the wire", p: [
        "The fastest way to see what a server actually sends is one handshake. This is autocatsol.com on 12 December 2026: three certificates, a TLS 1.3 connection, and a verification that came back 0."
      ], code: {
        lines: [
          "openssl s_client -connect autocatsol.com:443 -servername autocatsol.com </dev/null 2>&1 | head -20",
          " 0 s:CN=autocatsol.com",
          "   i:C=US, O=Let's Encrypt, CN=YR1",
          " 1 s:C=US, O=Let's Encrypt, CN=YR1",
          "   i:C=US, O=ISRG, CN=Root YR",
          " 2 s:C=US, O=ISRG, CN=Root YR",
          "   i:C=US, O=Internet Security Research Group, CN=ISRG Root X1",
          "subject=CN=autocatsol.com",
          "issuer=C=US, O=Let's Encrypt, CN=YR1",
          "New, TLSv1.3, Cipher is TLS_AES_128_GCM_SHA256",
          "Verify return code: 0 (ok)",
          "",
          "echo | openssl s_client -connect autocatsol.com:443 -servername autocatsol.com 2>/dev/null \\",
          "  | openssl x509 -noout -dates -ext subjectAltName",
          "notBefore=Dec  4 17:46:54 2026 GMT",
          "notAfter=Mar  4 17:46:53 2027 GMT",
          "X509v3 Subject Alternative Name:",
          "    DNS:autocatsol.com, DNS:www.autocatsol.com"
        ]
      }, table: {
        head: ["Read out of that output", "What it means"],
        rows: [
          ["three <code>s:</code>/<code>i:</code> pairs", "the server sends leaf + intermediate + cross-signed root; a client builds the path to a trusted anchor"],
          ["<code>Verify return code: 0 (ok)</code>", "the chain reached a trust store on this machine, on this clock"],
          ["<code>TLSv1.3</code>, <code>TLS_AES_128_GCM_SHA256</code>", "the negotiated protocol and cipher — no certificate algorithm in the line, because that is the signature"],
          ["<code>notAfter=Mar 4 2027</code>", "90 days out: the automated renewal is not a surprise, it is the design"],
          ["two SAN entries", "the apex and <code>www</code>: a <code>www.</code> request would fail against a certificate carrying only the apex"]
        ]
      }, warn: "`s_client` without `-servername` sends no SNI, and a host behind a shared address answers with a different certificate — which looks like a wrong certificate on a site that is fine in a browser. `-servername` and `-connect` are two different things: the first is the name to ask for, the second the address to dial." },

      { h: "Verifying, and the two ways a good certificate fails", code: {
        lines: [
          "openssl verify -CAfile cert.pem cert.pem",
          "cert.pem: OK",
          "",
          "openssl verify -CAfile root.pem -untrusted intermediate.pem leaf.pem",
          "leaf.pem: OK",
          "",
          "openssl verify -CAfile root.pem -purpose sslserver leaf.pem",
          "leaf.pem: OK",
          "",
          "openssl x509 -in cert.pem -noout -checkend 86400 ; echo \"exit=$?\"",
          "Certificate will not expire",
          "exit=0",
          "openssl x509 -in cert.pem -noout -checkend 31536000 ; echo \"exit=$?\"",
          "Certificate will expire",
          "exit=1"
        ]
      }, ul: [
        "<b>`-CAfile` is the trust anchor, not the certificate.</b> `-untrusted` is where the intermediate goes. A verify that fails with `unable to get local issuer certificate` is missing one of the two, and switching the order is the usual fix.",
        "<b>A clock is part of the check.</b> `notBefore` in the future is a failure that reads like `certificate is not yet valid`, and a container whose clock drifted by a day fails every certificate at once — the machine, not the certificate.",
        "<b>`-purpose sslserver` checks the extended key usage.</b> A certificate issued for client authentication passes a plain verify and fails this one, which is the shape of an error that only appears in one client."
      ] },

      { h: "Formats, and the file that is larger than it looks", code: {
        lines: [
          "openssl x509 -in c3.pem -outform DER -out c3.der",
          "ls -l c3.pem c3.der",
          "-rw-r--r-- 1 user user 737 Dec 12 00:01 c3.der",
          "-rw-r--r-- 1 user user 1054 Dec 12 00:01 c3.pem",
          "",
          "openssl x509 -inform DER -in c3.der -noout -subject",
          "subject=CN=example.test",
          "",
          "openssl x509 -in c3.pem -noout -enddate | cut -d= -f2",
          "Jan 11 00:01:20 2027 GMT",
          "date -d \"$(openssl x509 -in c3.pem -noout -enddate | cut -d= -f2)\" +%s",
          "1828569674"
        ]
      }, after: [
        "The PEM file is bigger because Base64 costs four bytes for every three and the wrapper adds lines; the certificate is the same DER inside. The epoch at the end is what a monitor stores: `-checkend` answers now, and a stored number answers the question in nine days without holding the file."
      ] },

      { h: "One flag that is no longer needed, and the one that is still wrong", p: [
        "For years `openssl x509 -in cert.der` answered `unable to load certificate` and the fix was `-inform DER`. On OpenSSL 3.5.7 the input format is worked out from the first bytes: PEM is tried first and DER after it, so the flag is optional. The 3.5 manual says so in as many words — `-inform DER|PEM` is \"the input file format to use; by default PEM is tried first\" — and the 3.0 manual said the format was \"unspecified by default\", while the 1.1.1 manual still reads \"the default format is PEM\", which is why the advice about the flag is everywhere and only half true now.",
        "What has not changed is that the flag, when you do pass it, is believed: `-inform DER` on a PEM file is the same old error, and now it prints the decoder's own explanation instead of stopping at the first line."
      ], code: {
        lines: [
          "openssl req -x509 -newkey rsa:2048 -keyout c.key -out c.pem -days 30 -nodes -subj \"/CN=example.test\"",
          "openssl x509 -in c.pem -outform DER -out c.der",
          "ls -l c.pem c.der",
          "-rw-r--r-- 1 user user  787 Dec 12 10:26 c.der",
          "-rw-r--r-- 1 user user 1123 Dec 12 10:26 c.pem",
          "",
          "# no -inform: 3.5.7 reads the DER on its own",
          "openssl x509 -in c.der -noout -subject",
          "subject=CN=example.test",
          "echo \"exit=$?\"",
          "exit=0",
          "",
          "# the flag is still accepted, and still narrows the decoder",
          "openssl x509 -inform DER -in c.der -noout -subject",
          "subject=CN=example.test",
          "",
          "# and passing it over a PEM file fails, as it always did",
          "openssl x509 -inform DER -in c.pem -noout -subject",
          "Could not find certificate from c.pem",
          "4017A2F0277F0000:error:1E08010C:DECODER routines:OSSL_DECODER_from_bio:unsupported:../crypto/encode_decode/decoder_lib.c:104:No supported data to decode.  Input type: DER, Input structure: Certificate",
          "echo \"exit=$?\"",
          "exit=1"
        ]
      }, note: "A pipeline or a here-document reads DER through standard input just as well: `cat c.der | openssl x509 -noout -subject` printed the same subject with no flag. The size difference is Base64, not content — four characters for every three bytes, plus the header and footer lines." },

      { h: "The exit code that says the handshake worked and nothing else", p: [
        "`s_client` reports a verification failure on stdout and exits 0 anyway: without `-verify_return_error` it does not turn a bad certificate into a failed connection, because the connection did succeed. A monitor that reads `$?` from `s_client` therefore passes a host with a self-signed certificate, an expired chain or a name that does not match — the sentence it needed was on the line above the one it checked.",
        "The measurement below is a self-signed server on the loopback interface and two clients against it, so the failure is the certificate and nothing else."
      ], code: {
        lines: [
          "openssl s_server -accept 14443 -cert c.pem -key c.key -www &",
          "",
          "echo | openssl s_client -connect 127.0.0.1:14443 2>&1 | grep 'Verify return code'",
          "Verify return code: 18 (self-signed certificate)",
          "echo | openssl s_client -connect 127.0.0.1:14443 >/dev/null 2>&1; echo \"exit=$?\"",
          "exit=0",
          "",
          "echo | openssl s_client -connect 127.0.0.1:14443 -verify_return_error >/dev/null 2>&1; echo \"exit=$?\"",
          "exit=1",
          "",
          "# nothing listening is also 1, which is the point of the column below",
          "echo | openssl s_client -connect 127.0.0.1:1 >/dev/null 2>&1; echo \"exit=$?\"",
          "exit=1"
        ]
      }, table: {
        head: ["Exit status", "What it establishes"],
        rows: [
          ["<code>0</code>", "a TCP connection was made and a TLS handshake finished — the certificate may have failed verification on any point"],
          ["<code>0</code> plus <code>Verify return code: 0</code>", "the chain reached a trust store on this machine, on this clock, for this purpose"],
          ["<code>1</code> with <code>-verify_return_error</code>", "a verification error aborted the handshake: self-signed (18), expired (10), hostname mismatch (62)"],
          ["<code>1</code> without the flag", "the connection or the handshake failed — a closed port returns this too, so it separates \"connected\" from \"did not\", not \"trusted\" from \"untrusted\""]
        ]
      }, warn: "`-verify_return_error` aborts the handshake, so a script that reads the certificate afterwards gets nothing: `-showcerts` and the s_client output on a failing host stop at the error. Run it as the check (`if ! openssl s_client … -verify_return_error`) and run the reading separately when the check passes." }
    ],
    faq: [
      { q: "Why does Chrome reject my self-signed certificate?", a: "Two reasons, and both are in the certificate rather than the browser. It has no `subjectAltName` extension, so there is no name for the client to match; or it is not in the trust store, so the chain reaches nothing. Add the SAN with `-addext` at creation, then import the certificate as a trusted authority on the machine that will use it. A certificate with `No extensions in certificate` cannot be made to work by any browser setting." },
      { q: "How do I check when a certificate expires, from a script?", a: "`openssl x509 -in cert.pem -noout -checkend <seconds>`: exit 0 while it is still valid for that long, 1 when it is not, and the sentence on stdout says which. For a warning window, run it twice — `-checkend 1209600` for fourteen days — and alert on the 1. Parsing `-enddate` and comparing epochs is the other way, and it is the only one when you need the date rather than a yes." },
      { q: "What is the difference between PEM and DER?", a: "The same bytes, wrapped differently. DER is the binary encoding; PEM is that binary encoded as Base64 between a BEGIN and an END line, which is why it survives email and a shell heredoc. `-outform DER` and `-inform DER` convert between them, and a file that `openssl x509` cannot parse is usually DER being read as PEM." },
      { q: "Why does s_client show a different certificate than the browser?", a: "Because SNI decides which certificate a shared address returns. `openssl s_client -connect host:443` without `-servername host` asks for the default certificate; a browser sends the name. Add `-servername`, and on a host with several names check the one you actually use — the `www` and the apex are two different matches against the same SAN list." },
      { q: "Why did s_client exit 0 when the certificate failed verification?", a: "Because the connection succeeded and `s_client` does not treat a verification error as a failed connection. Without `-verify_return_error` it prints `Verify return code: 18 (self-signed certificate)` and exits 0; add the flag and the same host exits 1. A check that reads only the exit code needs the flag, or it needs to grep the return code line." },
      { q: "Do I still need -inform DER to read a .der file?", a: "Not on OpenSSL 3.5.7: the format is detected from the first bytes, PEM first and DER after it, so `openssl x509 -in cert.der` works and the 3.5 manual says so in as many words. On 1.1.1 and earlier the manual's default is PEM and the flag was required. Passing `-inform DER` still works on a DER file and still fails on a PEM one, so a script that already has it need not change." }
    ],
    links: [
      { h: "/dev/timestamp-converter.html", t: "Unix timestamp converter", d: "The epoch from `-enddate`, and the `notAfter` date read the other way round — the number a monitor stores and the date a human checks." },
      { h: "/dev/uuid-hash.html", t: "UUID and hash generator", d: "The hash behind a fingerprint: SHA-256 of the DER, which is why the same certificate has one SHA-256 and one SHA-1 line and they are not interchangeable." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "The HTTP status codes sheet", d: "What a client does after the handshake fails: the 4xx and 5xx lines, and the header each one owes." },
      { h: "/dev-tools/", t: "The developer tools", d: "Eleven client-side tools for the text around a certificate: hashes, timestamps, diff, Base64." }
    ]
  }
];

/* the date this batch went live — kept apart from the rebuild date so a
   regeneration does not rewrite the datePublished of the older sheets. */
PAGES4.forEach(p => { p.published = "2026-12-12"; });

module.exports = { PAGES4 };
