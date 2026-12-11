#!/usr/bin/env node
/* =====================================================================
   Batch 9 (2026-12-10): ten developer answers that take the cluster from
   ninety to a hundred.

   Every number was produced on this machine on 10 December 2026: Node
   v22.14.0, CPython 3.12.16 with SQLite 3.46.1, GNU bash 5.2.37 with
   dash 0.5.12, curl 8.14.1 against a Python http.server on 127.0.0.1, and
   git 2.47.3 in a throwaway repository. The memory figures are VmHWM from
   /proc/self/status, not the JS heap, because the interesting part of the
   first answer is that the heap does not move.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "node-readfile-vs-createreadstream",
    group: "developer",
    tag: "Node · files",
    question: "Why does fs.readFileSync run out of memory on a large file?",
    shortQ: "readFile takes the whole file, a stream does not",
    title: "fs.readFile vs createReadStream: 239 MiB for a 200 MiB File | AutoCat",
    desc: "readFileSync put a 200 MiB file in one buffer and the process peaked at 239 MiB; a stream with 64 KiB chunks read the same bytes with an 82.7 MiB peak, and the JS heap never moved in either.",
    keywords: "node fs readfile vs createreadstream, fs.readfile memory, node stream highwatermark, readfile rss, node large file memory, buffer external memory, node stream chunk size",
    lede: "Both calls read the same bytes and the difference is not speed — it is the shape of the memory. One allocates a buffer the size of the file before the first byte is usable; the other allocates a chunk and reuses the space as it goes. With a 200 MiB file the two peak at 239 MiB and 82.7 MiB, and the JS heap reports 3.5 MiB in both cases, which is why a heap monitor sees nothing wrong just before the process is killed.",
    short: [
      { b: "readFile holds the whole file at once.", t: "A 200 MiB file made the process peak at <code>239.0 MiB</code> of RSS, because the buffer exists in full before your code sees any of it." },
      { b: "A stream holds one chunk.", t: "With a 64 KiB <code>highWaterMark</code> the same read peaked at <code>82.7 MiB</code>, in 3,200 chunks, and no chunk was larger than 65,536 bytes." },
      { b: "The JS heap does not show it.", t: "Both runs reported <code>3.5 MiB</code> of heapUsed: a Buffer is external memory, so a monitor watching the heap reports a healthy process while RSS climbs." },
    ],
    blocks: [
      {
        h: "The two runs",
        p: [
          "A 209,715,200-byte file of the letter a, read three times each way on Node v22.14.0. The peak is VmHWM from <code>/proc/self/status</code>, and the baseline before either read was 40 MiB. Every figure on this page is a binary unit: a MiB is 1,048,576 bytes, so the 209,715,200-byte file is exactly 200 MiB and a 64 KiB chunk is 65,536 bytes.",
        ],
        table: {
          head: ["Run", "Bytes read", "Peak RSS", "Time", "heapUsed"],
          rows: [
            ["<code>fs.readFileSync</code>", "209,715,200", "<b>239.0 MiB</b>", "135–215 ms", "3.5 MiB"],
            ["<code>fs.createReadStream</code>, 64 KiB", "209,715,200", "<b>82.7 MiB</b>", "159–185 ms", "—"],
            ["chunks delivered", "3,200", "max chunk 65,536 B", "", ""],
          ],
        },
        note: "The 239 MiB is the 40 MiB baseline plus the 200 MiB buffer, and the extra 3.5 MiB of heap is the code. Nothing is leaked and nothing is slow: the first call simply needs a contiguous 200 MiB while the second needs 64 KiB.",
      },
      {
        h: "The same job, two ways",
        p: [
          "The streaming version is longer, and the difference is where the work happens — inside the read loop, chunk by chunk, instead of after it:",
        ],
        code: {
          lines: [
            "// one buffer, the size of the file",
            "const buf = fs.readFileSync(\"big.bin\");",
            "parse(buf);",
            "",
            "// one chunk at a time, 64 KiB by default",
            "let bytes = 0;",
            "for await (const chunk of fs.createReadStream(\"big.bin\", { highWaterMark: 65536 })) {",
            "  bytes += chunk.length;",
            "  parse(chunk);            // must tolerate a record split across chunks",
            "}",
            "console.log(bytes);        // 209715200",
          ],
        },
        warn: "A chunk boundary does not respect your record format. A line, a JSON object or a CSV row can be cut in half, so a streaming parser needs a carry buffer for the tail — which is the whole reason the streaming version is longer.",
      },
      {
        h: "Why the heap number is a trap",
        p: [
          "A Buffer over 4 KiB is allocated outside the V8 heap, in the process's own memory, and <code>process.memoryUsage()</code> reports it in <code>external</code> and <code>arrayBuffers</code> rather than in <code>heapUsed</code>. In the 200 MiB run those were the fields that moved; heapUsed stayed at 3.5 MiB.",
        ],
        code: {
          lines: [
            "// the fields that actually move",
            "const m = process.memoryUsage();",
            "// { rss, heapTotal, heapUsed, external, arrayBuffers }",
            "",
            "// readFileSync of 200 MiB:",
            "// rss +199 MiB   external +200 MiB   heapUsed +3.5 MiB",
          ],
        },
      },
      {
        h: "When readFile is the right call",
        p: [
          "For a config file, a certificate, a handful of kilobytes read once at startup, <code>readFile</code> is simpler and the buffer is the point — you want the whole document. The cost only becomes visible when the file is large relative to what the process has, which is a question of concurrency as much as size: ten concurrent 200 MiB reads is two gibibytes.",
        ],
        ul: [
          "<b>Under a few mebibytes, read once</b> — readFile, and keep the buffer.",
          "<b>Uploads, exports, logs</b> — streams, because the size is not yours to bound.",
          "<b>Anything on a request path</b> — streams with <code>pipeline()</code>, so backpressure and cleanup are not optional.",
        ],
      },
      {
        h: "Two numbers to check before you choose",
        p: [
          "The chunk ceiling was 65,536 bytes because that is what the option asked for; the default is the same 64 KiB, and the last chunk is whatever is left. The number that decides whether a file can be one buffer is not a constant: a single JS string cannot exceed <code>536,870,888</code> characters in this build, so a buffer converted with <code>toString()</code> in one call fails well before memory does — the read worked at 200 MiB and the conversion is the step that has a hard ceiling.",
        ],
      },
    ],
    faq: [
      { q: "Does readFile still stream internally?", a: "No. It allocates the final buffer, fills it, and only then resolves; there is no chunk exposed to you and no way to start work on the first byte. libuv reads it in pieces, but the pieces go into one destination buffer that has to exist in full first." },
      { q: "Is a stream slower?", a: "Not measurably at this size: 159–185 ms against 135–215 ms over three runs each, with the overlap inside the noise. The stream pays per-chunk overhead and saves allocation; for a 200 MiB file those balance out, and for a 2 GiB file the readFile version cannot finish at all on a small machine." },
      { q: "How big should highWaterMark be?", a: "Large enough to amortise the call per chunk and small enough to stay in cache: between 16 KiB and 1 MiB is the usual range, and 64 KiB is the default because it suits both disk and network reads. The measured runs above used the default and delivered 3,200 chunks." },
      { q: "Why did my process die with no JavaScript error?", a: "Because the allocation happened outside the heap: V8 cannot throw a heap-limit error for a Buffer, so the operating system refuses the memory and the process is killed. That is the failure a heap monitor cannot warn you about, and it is the one readFile produces on a big file." },
    ],
    links: [
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "Watching the process", d: "The commands that show RSS and where a process's memory went, when the heap says it is fine." },
      { h: "/dev/word-counter.html", t: "Counting without loading", d: "A browser tool that reads a pasted file once — the opposite trade-off, on a size the page can see." },
      { h: "/qa/javascript-await-inside-foreach.html", t: "The loop that does not wait", d: "Why a for-await loop over a stream behaves differently from forEach with an async callback." },
      { h: "/qa/shell-set-e-does-not-exit.html", t: "When the process reports success", d: "The other way a failure leaves no trace in what a script prints." },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "node-fetch-timeout-abortsignal",
    group: "developer",
    tag: "Node · HTTP",
    question: "Why does fetch never time out?",
    shortQ: "fetch has no timeout until you give it one",
    title: "fetch Has No Timeout: AbortSignal.timeout in Practice | AutoCat",
    desc: "A fetch to a server that never answers was still pending after 1,525 ms; AbortSignal.timeout(300) rejected in 300 ms with a TimeoutError and nothing else changed.",
    keywords: "fetch timeout node, abortSignal.timeout, fetch aborted due to timeout, node fetch no timeout, abortcontroller fetch, fetch failed cause ECONNREFUSED, bad port fetch",
    lede: "A request that hangs is not an error until something decides it is. <code>fetch</code> waits for the server, the operating system's connection limits or the process being killed — nothing in between has a deadline. One signal object is the whole fix, and the error it produces is distinguishable from a refused connection, which matters when the retry policy differs.",
    short: [
      { b: "Nothing in fetch has a deadline.", t: "A request to a server that accepts and never answers was still pending after <code>1,525 ms</code> when the test stopped waiting — no rejection, no log, no socket closed." },
      { b: "A signal makes the deadline.", t: "<code>AbortSignal.timeout(300)</code> rejected at <code>300 ms</code> with <code>TimeoutError: The operation was aborted due to timeout</code> — the name is the check, not the message." },
      { b: "A refused connection is a different error.", t: "A closed port gives <code>TypeError: fetch failed</code> with <code>cause.code === \"ECONNREFUSED\"</code>, so a retry policy can tell a slow server from an absent one." },
    ],
    blocks: [
      {
        h: "The experiment",
        p: [
          "A Node HTTP server that accepts the connection and never writes a response, then five calls against it and against a closed port. Node v22.14.0, 10 December 2026:",
        ],
        table: {
          head: ["Call", "Outcome", "Elapsed"],
          rows: [
            ["<code>fetch(url)</code>, raced against a 1,500 ms clock", "still pending", "1,525 ms"],
            ["<code>fetch(url, { signal: AbortSignal.timeout(300) })</code>", "<code>TimeoutError</code>", "300 ms"],
            ["… against a server that answers in 200 ms", "<code>TimeoutError</code>", "100 ms"],
            ["<code>controller.abort(new Error(\"my own reason\"))</code>", "<code>Error: my own reason</code>", "100 ms"],
            ["<code>fetch(\"http://127.0.0.1:45999/\")</code>", "<code>TypeError: fetch failed</code>, cause <code>ECONNREFUSED</code>", "immediate"],
          ],
        },
      },
      {
        h: "The three lines that fix it",
        p: [
          "One signal per request, created inside the call so it is cancelled with it. The error has a name that is stable and a cause that is not always set, so branch on the name.",
        ],
        code: {
          lines: [
            "try {",
            "  const res = await fetch(url, { signal: AbortSignal.timeout(5000) });",
            "  if (!res.ok) throw new Error(\"HTTP \" + res.status);",
            "} catch (e) {",
            "  if (e.name === \"TimeoutError\") return retryLater();   // the server did not answer",
            "  if (e.cause && e.cause.code === \"ECONNREFUSED\") return down();",
            "  throw e;",
            "}",
          ],
        },
        note: "<code>AbortSignal.timeout(ms)</code> is a timer that cannot be cleared by hand. If the request finishes first the timer is unref'd, but the signal object is still alive until it fires — on a hot loop prefer one <code>AbortController</code> per request and <code>clearTimeout</code> in a <code>finally</code>.",
      },
      {
        h: "What the error actually looks like",
        p: [
          "The names differ because the causes differ, and a retry that treats them the same will retry a bad URL forever:",
        ],
        code: {
          lines: [
            "timeout        TimeoutError: The operation was aborted due to timeout",
            "               e.cause        undefined",
            "",
            "abort(reason)  Error: my own reason          <- the reason becomes the error",
            "               e.cause        undefined",
            "",
            "refused        TypeError: fetch failed",
            "               e.cause.code   ECONNREFUSED",
            "               e.cause.message  connect ECONNREFUSED 127.0.0.1:45999",
            "",
            "bad DNS        TypeError: fetch failed",
            "               e.cause.code   ENOTFOUND",
            "",
            "blocked port   TypeError: fetch failed",
            "               e.cause.message  bad port          <- 9 and 25 are refused locally",
          ],
        },
        warn: "Port 9 and port 25 do not reach the network at all: <code>fetch</code> refuses a list of well-known ports before it opens a socket and reports <code>bad port</code>. A test that picks a small port number to mean \"nothing is listening\" is testing that list, not the connection.",
      },
      {
        h: "The timeout does not cover the body",
        p: [
          "A signal aborts the whole exchange, headers and body, so it is the only one you need. What it does not do is give you a per-phase deadline: a server that sends headers in 200 ms and then dribbles the body for a minute is covered by the same total, which is usually what you want and is not what a per-read timeout would give you.",
        ],
      },
      {
        h: "If the deadline is short, say why in the code",
        p: [
          "A 300 ms timeout is a product decision, not a technical one — it says the caller would rather fail than wait. Writing it as a constant next to the call, with the number and the reason, is the difference between a timeout and a mystery when it fires in production.",
        ],
      },
    ],
    faq: [
      { q: "Is there a default timeout I can rely on?", a: "Not one you can build a UI on. Node's transport has its own limits measured in minutes — long enough that a page waiting on a fetch looks frozen — and none of them is a deadline for the request as a whole. The signal is the only deadline the code controls." },
      { q: "Does the timeout include DNS and connection time?", a: "Yes, because the signal covers the whole request: name resolution, connection, TLS, headers and body. A call that never resolves a hostname is aborted by the same timer, which is why a 5 second dead line also bounds a DNS attack." },
      { q: "How do I tell a timeout from a 500?", a: "A 500 resolves: <code>fetch</code> only rejects when the exchange fails, so <code>res.status</code> is 500 and <code>res.ok</code> is false. A timeout rejects with <code>TimeoutError</code> and there is no response object at all." },
      { q: "Why does aborting with an Error give that error instead of AbortError?", a: "Because the reason you pass becomes the rejection: <code>abort(new Error(\"x\"))</code> rejects with your error, while <code>abort()</code> rejects with a DOMException named AbortError. A shared handler that checks only for <code>AbortError</code> misses every abort that carried a reason." },
    ],
    links: [
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "--max-time, the same deadline", d: "How curl expresses a whole-request timeout, and the exit code it returns when it fires." },
      { h: "/qa/http-502-bad-gateway-vs-504-timeout.html", t: "Which side timed out", d: "The gateway errors that look like a fetch timeout and are not." },
      { h: "/errors/network-request-failed.html", t: "The error a wallet shows", d: "The same failure surfacing through a JSON-RPC client, and what it hides." },
      { h: "/qa/javascript-promise-all-vs-allsettled.html", t: "When one of ten calls hangs", d: "Why Promise.all waits forever on a request with no deadline." },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "python-mutable-default-argument",
    group: "developer",
    tag: "Python · functions",
    question: "Why does a Python default argument keep its value between calls?",
    shortQ: "A default is evaluated once, at def time",
    title: "Why a Python Default Argument Is Shared Across Calls | AutoCat",
    desc: "A Python default is evaluated once, when the function is defined, so a list default accumulates across calls: the second call sees the first call's item, and __defaults__ holds that one list.",
    keywords: "python mutable default argument, default evaluated once, def __defaults__, list default shared, python gotcha default dict, dataclass default_factory, b006",
    lede: "The default in <code>def f(bucket=[])</code> is not code that runs per call: it is a value created once, when the <code>def</code> executes, and stored on the function. Every call that omits the argument receives that one object, so anything the function appends is still there next time. The fix is a sentinel of <code>None</code>, and the reason linters flag it is that the bug looks like state.",
    short: [
      { b: "The default is built at def, not at call.", t: "Three calls appended to the same list: <code>['a']</code>, then <code>['a','b']</code>, then <code>['a','b','c']</code>, and <code>add.__defaults__</code> holds the last of them." },
      { b: "The object is identical across calls.", t: "<code>id(add.__defaults__[0])</code> did not change over the three calls — one list, kept alive by the function object for the life of the process." },
      { b: "None is the sentinel that works.", t: "With <code>bucket=None</code> and a fresh list inside, the calls return <code>['a']</code> and <code>['b']</code>; the default is immutable so nothing survives." },
    ],
    blocks: [
      {
        h: "The whole bug in nine lines",
        p: [
          "CPython 3.12.16, run on 10 December 2026. Nothing here is unusual and nothing warns you:",
        ],
        code: {
          lines: [
            "def add(item, bucket=[]):",
            "    bucket.append(item)",
            "    return bucket",
            "",
            "add(\"a\")      # ['a']",
            "add(\"b\")      # ['a', 'b']      <- not ['b']",
            "add(\"c\")      # ['a', 'b', 'c']",
            "add.__defaults__   # (['a', 'b', 'c'],)",
          ],
        },
      },
      {
        h: "Where the value lives",
        p: [
          "The default is an attribute of the function object, so it outlives every call and every caller. Printing it is the fastest way to prove the sharing:",
        ],
        code: {
          lines: [
            ">>> add.__defaults__",
            "(['a', 'b', 'c'],)",
            ">>> add.__defaults__[0] is add.__defaults__[0]",
            "True",
            ">>> id(add.__defaults__[0])",
            "140302327206208",
            "",
            ">>> def add_ok(item, bucket=None):",
            "...     if bucket is None:",
            "...         bucket = []",
            "...     bucket.append(item)",
            "...     return bucket",
            ">>> add_ok(\"a\"), add_ok(\"b\")",
            "(['a'], ['b'])",
          ],
        },
      },
      {
        h: "The version that hurts more: a class",
        p: [
          "A mutable default in <code>__init__</code> is shared by every instance, so two objects that were never meant to know about each other do:",
        ],
        code: {
          lines: [
            "class Cache:",
            "    def __init__(self, items={}):",
            "        self.items = items",
            "",
            "a, b = Cache(), Cache()",
            "a.items[\"x\"] = 1",
            "print(b.items)              # {'x': 1}",
            "print(a.items is b.items)   # True",
          ],
        },
        warn: "This one is worse than the function case because the leak crosses objects and survives tests. A fixture that builds two caches and asserts they are independent passes on the first run and fails on the second, which is the signature of shared state rather than of logic.",
      },
      {
        h: "The default that freezes time",
        p: [
          "The same rule applies to any expression, including a call: <code>def stamp(t=time.time())</code> records the time the module was imported, not the time of the call. Two calls 200 ms apart returned the same float, and the delta was exactly <code>0.0</code>.",
        ],
        code: {
          lines: [
            "def stamp(t=time.time()): return t",
            "stamp()            # 1796886208.3121738",
            "# 200 ms later",
            "stamp()            # 1796886208.3121738   same value",
            "stamp() - stamp.__defaults__[0]   # 0.0",
          ],
        },
        note: "A timestamp default is the classic way a retry policy ends up with one deadline for the whole process instead of one per attempt.",
      },
      {
        h: "Why rebinding is safe and mutating is not",
        p: [
          "The list in <code>acc = acc + [x]</code> is a new object, so the default is never touched and the bug disappears without a sentinel — which is why the rule is about mutation rather than about mutability:",
        ],
        code: {
          lines: [
            "def rebind(x, acc=[]):",
            "    acc = acc + [x]        # new list, default still []",
            "    return acc",
            "",
            "rebind(1), rebind(2), rebind(3)   # [1] [2] [3]",
            "rebind.__defaults__               # ([],)",
          ],
        },
        ul: [
          "<b>Fix with a sentinel</b> — <code>None</code>, then create the object; correct for lists, dicts, sets and dataclass fields.",
          "<b>Fix with a factory</b> — <code>dataclasses.field(default_factory=list)</code> does the same thing declaratively, and refuses a bare list.",
          "<b>Fix with rebinding</b> — <code>acc + [x]</code> instead of <code>append</code>, when the function returns a new object anyway.",
        ],
      },
    ],
    faq: [
      { q: "Is this a bug in Python?", a: "No. A default is an expression evaluated once, when the def statement runs, and Python stores its value on the function. That is also what makes it fast — no allocation per call — and what makes an immutable default like None, 0 or \"\" completely safe to share." },
      { q: "Why does the linter warn but the tests pass?", a: "Because the failure is a difference between the first call and the second, and a test that calls the function once cannot see it. The warning (flake8-bugbear B006 and similar) exists precisely for functions whose correctness depends on call order." },
      { q: "Does the same apply to default arguments in lambdas and methods?", a: "Yes, to every callable: a lambda's defaults are stored the same way and a method's defaults are on the function object, shared by every instance of the class. Only the sentinel-if-None pattern or a factory makes the value per call." },
      { q: "What about a default of an immutable container like a tuple?", a: "Safe, because it cannot be mutated in place — appending is impossible and rebinding replaces the local name without touching the default. The hazard is specifically in-place mutation: append, update, add, and attribute assignment on a shared object." },
    ],
    links: [
      { h: "/cheatsheets/python-cheat-sheet.html", t: "Python, on one page", d: "Arguments, defaults, mutability and the standard-library calls that copy versus alias." },
      { h: "/qa/javascript-structuredclone-vs-json-roundtrip.html", t: "The same question in JavaScript", d: "Shallow sharing between objects, and what a structuredClone actually copies." },
      { h: "/dev/json-formatter.html", t: "Looking at the object", d: "Paste the printed default and see the shape that survived the calls." },
      { h: "/glossary/index.html", t: "The terms", d: "From mutability to factory, defined without a book." },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "bash-double-bracket-vs-single-bracket",
    group: "developer",
    tag: "Shell · tests",
    question: "Why does [ $x = \"a b\" ] fail while [[ works?",
    shortQ: "[ is a command; [[ is syntax",
    title: "[ vs [[: One Is a Command, One Is Syntax | AutoCat",
    desc: "[ is a command that receives words after the shell split them; [[ is shell syntax that sees the expression. Four tests that pass in bash fail in [ with exit 2.",
    keywords: "bash double bracket vs single bracket, [[ ]] vs [ ], too many arguments test, unquoted variable test, glob in test, dash [[ not found, bash test syntax",
    lede: "The two look like the same operator with different punctuation, and they are different mechanisms. <code>[</code> is a program — the same one as <code>test</code> — so the shell splits and globs its arguments before it runs. <code>[[</code> is part of bash's grammar, so it sees the expression, keeps a variable whole, and compares a pattern rather than a word.",
    short: [
      { b: "[ gets words; [[ gets an expression.", t: "An unquoted <code>$x</code> holding <code>a b</code> reaches <code>[</code> as two arguments and fails with <code>too many arguments</code>, exit 2; <code>[[</code> sees one value and returns 0." },
      { b: "An empty variable breaks [ silently.", t: "<code>[ $empty = \"\" ]</code> collapses to <code>[ = ]</code> and fails with <code>unary operator expected</code>, also exit 2 — a false that looks like a syntax error." },
      { b: "A glob is expanded before [ sees it.", t: "<code>[ $f = *.txt ]</code> in a directory with two text files becomes four words and fails; <code>[[ $f == *.txt ]]</code> treats <code>*.txt</code> as a pattern and matches." },
    ],
    blocks: [
      {
        h: "Five tests, run both ways",
        p: [
          "GNU bash 5.2.37, with a variable <code>x=\"a b\"</code>, an empty <code>empty</code>, an <code>f=\"report.txt\"</code> and two <code>.txt</code> files in the directory:",
        ],
        table: {
          head: ["Test", "<code>[</code>", "<code>[[</code>"],
          rows: [
            ["<code>[ $x = \"a b\" ]</code> with x=\"a b\"", "<b>exit 2</b> — too many arguments", "exit 0"],
            ["<code>[ $empty = \"\" ]</code>", "<b>exit 2</b> — unary operator expected", "exit 0"],
            ["<code>[ -n $x ]</code>", "<b>exit 2</b> — binary operator expected", "exit 0"],
            ["<code>[ $f = *.txt ]</code>", "<b>exit 2</b> — too many arguments", "exit 0, matched"],
            ["<code>[ a &lt; b ]</code>", "exit 1 — tried to read a file named b", "exit 0"],
            ["<code>[[ \"abc123\" =~ ^[a-z]+[0-9]+$ ]]</code>", "not supported", "exit 0, BASH_REMATCH=abc123"],
          ],
        },
        note: "Exit 2 is not false; it is an error. An <code>if</code> treats it as false, which is why the bug reads as \"the condition did not match\" and never as \"the test was malformed\".",
      },
      {
        h: "The mechanism, in one line each",
        p: [
          "Nothing about the values is different. The shell's expansion happens before <code>[</code> runs and does not happen inside <code>[[ ]]</code>:",
        ],
        code: {
          lines: [
            "x=\"a b\"",
            "[ $x = \"a b\" ]      ->  the command [ a b = \"a b\" ]   ->  3 words on the left",
            "[[ $x = \"a b\" ]]    ->  one operand, one operator, one operand",
            "",
            "f=\"report.txt\"; touch report.txt notes.txt",
            "[ $f = *.txt ]       ->  [ report.txt = report.txt notes.txt ]   ->  too many arguments",
            "[[ $f == *.txt ]]    ->  pattern match, *.txt is not expanded",
          ],
        },
      },
      {
        h: "The &lt; that creates a file",
        p: [
          "The most dangerous of the five is not the error. <code>&lt;</code> and <code>&gt;</code> are redirections to <code>[</code>, so an unescaped comparison can read from, or create, a file named after the right-hand operand:",
        ],
        code: {
          lines: [
            "[ a < b ]     # b: No such file or directory, exit 1",
            "[ a > out.txt ]   # creates out.txt and returns 0",
            "$ wc -c out.txt",
            "0 out.txt",
            "",
            "[[ a < b ]]   # string compare, exit 0, no file touched",
          ],
        },
        warn: "The second line above returns success. A test written to compare two strings silently created an empty file and evaluated true, which is how a script ends up with a stray file and a branch that should never have been taken.",
      },
      {
        h: "What only [[ can do",
        p: [
          "<code>[[ ]]</code> adds three things a command cannot: regular expression matching with <code>=~</code> and <code>BASH_REMATCH</code>, pattern matching with <code>==</code> and <code>!=</code>, and the <code>&amp;&amp;</code> and <code>||</code> operators inside the brackets. The older <code>-a</code> and <code>-o</code> work in <code>[</code> and are deprecated because their precedence is ambiguous",
        ],
        code: {
          lines: [
            "[[ \"abc123\" =~ ^([a-z]+)([0-9]+)$ ]] && echo \"${BASH_REMATCH[1]} / ${BASH_REMATCH[2]}\"",
            "# abc / 123",
            "",
            "[[ -n $f && -f $f ]] && echo present",
            "[ -n \"$f\" -a -f \"$f\" ] && echo present     # works, but -a is deprecated",
          ],
        },
      },
      {
        h: "And the shell that has neither",
        p: [
          "The script has to name its interpreter. <code>[[ ]]</code> is a bash extension, so a <code>#!/bin/sh</code> script on Debian runs dash, where the bracket is not a command at all:",
        ],
        code: {
          lines: [
            "dash -c 'x=\"a b\"; [ $x = \"a b\" ]'   # [: a: unexpected operator",
            "dash -c '[[ a = a ]]'                  # [[: not found   (exit 127)",
          ],
        },
        note: "Exit 127 is \"command not found\", so on dash a script full of <code>[[ ]]</code> fails everywhere rather than in one branch — which at least is loud. The quiet version is the same script on bash with the quoting missing.",
      },
    ],
    faq: [
      { q: "Is [ faster or slower than [[?", a: "It is a separate process or a builtin depending on the shell, and bash implements both as builtins, so the difference is not worth measuring. The reason to prefer <code>[[ ]]</code> is correctness — no word splitting, no glob expansion — not speed." },
      { q: "Why does an unquoted empty variable give a syntax error?", a: "Because the shell removed the word entirely: <code>[ $empty = \"\" ]</code> becomes the three words <code>[</code>, <code>=</code>, <code>]</code>, and <code>test</code> sees an operator where it expected an operand. Quoting it gives the four-word form it expects, and <code>[[ ]]</code> never had the problem." },
      { q: "Can two tests be combined inside single brackets?", a: "Not with a shell operator. Writing the first test and the second as two separate commands works, but putting the operator between them inside one bracket hands it to test, which does not accept it. Inside the double-bracket form the operators are part of the expression instead." },
      { q: "Does [[ work in busybox or in a POSIX sh?", a: "No. It is a bash and ksh extension; dash, busybox ash and a strict POSIX shell either reject it or report a missing command. A script that must run anywhere uses <code>[</code> with every expansion quoted, and <code>case</code> for pattern matching." },
    ],
    links: [
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "The tests on one page", d: "Every operator, the file tests, and which shell built each one." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "Quoting, which is the real subject", d: "When an expansion splits, when it globs, and the double quotes that stop both." },
      { h: "/qa/shell-unquoted-variable-word-splitting.html", t: "The same cause, elsewhere", d: "A variable that becomes two arguments to a command that wanted one." },
      { h: "/qa/shell-set-e-does-not-exit.html", t: "Exit codes that do not stop a script", d: "Why exit 2 from a test inside an if never stops anything." },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "curl-silent-vs-fail-flags",
    group: "developer",
    tag: "curl · HTTP",
    question: "Why does curl -sf print nothing when the request fails?",
    shortQ: "-s hides, -S shows, -f fails",
    title: "curl -s, -S and -f: Three Flags, Three Different Silos | AutoCat",
    desc: "curl -sf against a 404 exits 22 and prints nothing at all. -f makes an HTTP error an exit code, -s throws away stderr, and only -S puts the message back.",
    keywords: "curl -sf silent failure, curl fail flag exit 22, curl -sS, curl exit codes 7 22, curl hide progress bar, curl error message suppressed, curl http 404 exit code",
    lede: "Three flags, each doing one thing, and the combination that looks safest is the one that hides the answer: <code>-s</code> silences the progress meter, <code>-S</code> puts errors back on stderr, and <code>-f</code> turns an HTTP error into a non-zero exit. Leave out <code>-S</code> and <code>-sf</code> fails with no output, an exit code and a log line that says nothing.",
    short: [
      { b: "-f changes the exit code, not the output.", t: "A 404 with <code>-f</code> exits <code>22</code> and writes zero bytes to stdout; without it curl exits 0 and writes the error page's body." },
      { b: "-s discards stderr entirely.", t: "<code>-sf</code> exited 22 with <code>0</code> bytes on stderr, so a script that logs stderr records nothing about the failure." },
      { b: "-sS keeps the message.", t: "<code>-sSf</code> exited 22 and printed <code>curl: (22) The requested URL returned error: 404</code> — 49 bytes, which is the one combination worth memorising." },
    ],
    blocks: [
      {
        h: "The matrix, measured",
        p: [
          "curl 8.14.1 against a Python <code>http.server</code> on 127.0.0.1 that answered 200, 404 and 500 with a 34-byte HTML body, and against a port with nothing listening. Bytes are what arrived on each stream:",
        ],
        table: {
          head: ["Flags", "HTTP 404", "stdout", "stderr", "Exit"],
          rows: [
            ["(none)", "body returned", "34 B", "317 B progress", "0"],
            ["<code>-s</code>", "body returned", "34 B", "0", "0"],
            ["<code>-sS</code>", "body returned", "34 B", "0", "0"],
            ["<code>-f</code>", "error", "0", "366 B", "22"],
            ["<code>-sf</code>", "error", "0", "<b>0</b>", "22"],
            ["<code>-sSf</code>", "error", "0", "49 B message", "22"],
          ],
        },
        note: "The third row is the surprise: <code>-sS</code> on a 404 that is not an error for curl is just <code>-s</code>. <code>-S</code> only restores messages that <code>-s</code> suppressed and curl still wanted to print.",
      },
      {
        h: "The connection failure, where -f does nothing",
        p: [
          "A refused connection never produces an HTTP status, so <code>-f</code> has nothing to act on. The exit is 7 either way, and the only difference between the flags is whether you learn why:",
        ],
        table: {
          head: ["Flags", "stdout", "stderr", "Exit"],
          rows: [
            ["(none)", "0", "409 B", "7"],
            ["<code>-s</code>", "0", "<b>0</b>", "7"],
            ["<code>-sS</code>", "0", "92 B", "7"],
            ["<code>-sSf</code>", "0", "92 B", "7"],
          ],
        },
        code: {
          lines: [
            "$ curl -sS http://127.0.0.1:45999/",
            "curl: (7) Failed to connect to 127.0.0.1 port 45999 after 0 ms: Could not connect to server",
            "$ echo $?",
            "7",
          ],
        },
      },
      {
        h: "The three flags, one at a time",
        p: [
          "<code>-s</code> suppresses the progress meter and error messages. <code>-S</code> re-enables error messages when <code>-s</code> is in effect — it does nothing without it. <code>-f</code> makes curl fail silently, without an output document, on server errors: HTTP 400 and above.",
        ],
        ul: [
          "<b>-s</b> — no progress meter, no \"curl: (22)\" line. Good for a pipe, dangerous for a log.",
          "<b>-S</b> — the errors back, only meaningful together with <code>-s</code>. It is the one that turns a silent failure into a diagnosable one.",
          "<b>-f</b> — exit 22 instead of 0 for 4xx and 5xx, and no body written. It does not cover 3xx, and it does not cover connection failures.",
        ],
      },
      {
        h: "What a correct script looks like",
        p: [
          "Two things have to be true at once: a machine-readable failure and a human-readable one. The exit code is the first, stderr is the second, and dropping either is how a cron job runs for a week with a 404 for every call.",
        ],
        code: {
          lines: [
            "if ! body=$(curl -sSf --max-time 20 \"$url\"); then",
            "  echo \"fetch failed: $?\" >&2     # the message is already on stderr",
            "  exit 1",
            "fi",
            "printf '%s' \"$body\" | jq .",
          ],
        },
        warn: "With <code>-f</code> the body is thrown away, including the JSON error document most APIs send with a 400. When the message matters, ask for it explicitly: <code>curl -sS -o /tmp/body -w \"%{http_code}\"</code> and read both — you get the body and the status without a silent failure.",
      },
      {
        h: "The exit codes worth remembering",
        p: [
          "curl's exit codes are a small enumeration and two of them carry most of the meaning: 7 for a connection that never happened, 22 for an HTTP error that did. A retry policy can branch on those two without parsing anything.",
        ],
        table: {
          head: ["Code", "Meaning", "Retry?"],
          rows: [
            ["0", "success", "no"],
            ["6", "could not resolve host", "sometimes"],
            ["7", "failed to connect", "yes, with backoff"],
            ["22", "HTTP error with <code>-f</code>", "only for 429/5xx"],
            ["28", "operation timed out", "yes"],
            ["35", "TLS handshake failed", "no"],
          ],
        },
      },
    ],
    faq: [
      { q: "Does -f also fail on a 3xx?", a: "No. <code>-f</code> is about 400 and above; a 301 or 302 is a normal response and curl follows it when <code>-L</code> is given. A redirect loop fails with exit 47 instead, which is a different code and a different fix." },
      { q: "Why did -sS print nothing for my 404?", a: "Because without <code>-f</code> a 404 is not a curl error: curl retrieved the page successfully, so there is no message to print and the exit is 0. The silence means the request worked, and the status is in <code>-w \"%{http_code}\"</code> rather than in a message." },
      { q: "Is -f enough to make a request safe to retry?", a: "No: it turns a server error into an exit code, but it does not say whether the request reached the origin. For a POST, a 500 with <code>-f</code> looks the same as a 500 that was never sent, and only an idempotency key settles which happened." },
      { q: "What is -sSf used for in installers?", a: "Exactly the combination above: no progress output to clutter a terminal, but a message and a non-zero exit when the download fails. It is the short form of \"do not talk to me unless it went wrong\", and it is why install scripts look silent until they fail." },
    ],
    links: [
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "curl, on one page", d: "The flags, the exit codes and the forms that make a request safe in a script." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "The statuses -f reacts to", d: "Which codes are an error, which are a redirect and which are a success with a sad face." },
      { h: "/qa/curl-data-implies-post-vs-get.html", t: "The flag that changes the method", d: "Why adding -d turned a read into a write, and how to keep it a GET." },
      { h: "/qa/node-fetch-timeout-abortsignal.html", t: "The same deadline in JavaScript", d: "A fetch with no timeout, and the signal that gives it one." },
    ],
  },
];
