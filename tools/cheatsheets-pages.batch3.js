#!/usr/bin/env node
/* =====================================================================
   The third batch for /cheatsheets/ — the four sheets a developer
   searches for by language and by shell tool: TypeScript, Python, curl
   and Linux.

   Same shape and the same rules as cheatsheets-pages.data.js and
   cheatsheets-pages.batch2.js: one page per subject, three lines at the
   top, tables and a code block, the traps that cost an afternoon, and a
   link into the free tool in the tab. Every example carries the runtime
   it was run in, and a tool that could not be run is marked as read
   from its reference instead:

     - TypeScript output came from tsc 5.9.3 on 10 December 2026: the
       resolved utility types were read through the compiler's own type
       checker, and the error lines are tsc's, with its codes;
     - Python output came from CPython 3.12.16 on the same day — the
       timings, sizes, exception text and exit codes are that
       interpreter's;
     - curl output came from curl 8.14.1 against a local echo server
       written for this page, plus one HTTPS request to autocatsol.com
       for the HTTP/2 case; jq is not installed on the machine, so the
       jq pipe is documented rather than run and python3 -m json.tool is
       what actually ran;
     - Linux output came from a container on that day for chmod, chown,
       stat, tar, df, du, ss and kill. ps, lsof and systemctl are not
       installed there, and those rows say so on the page.

   No ticker, no holder count, no referral chip, no external link.
   ===================================================================== */
"use strict";

const PAGES3 = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "typescript-cheat-sheet",
    tag: "TypeScript · types that survive",
    question: "TypeScript cheat sheet: utility types, narrowing, satisfies and tsconfig",
    shortQ: "The TypeScript cheat sheet",
    card: "What Partial, Required, Pick and Omit resolve to, why satisfies keeps a literal that an annotation widens, how a union ends at never, and the tsconfig flags that decide whether any of it is checked.",
    title: "TypeScript Cheat Sheet: Utility Types, satisfies, tsconfig | AutoCat",
    desc: "What Partial, Required, Pick and Omit resolve to, why satisfies keeps the type an annotation widens, a union that ends at never, and the tsconfig flags that decide whether null is an error.",
    keywords: "typescript cheat sheet, typescript utility types, typescript satisfies, partial required pick omit, typescript narrowing, discriminated union never, tsconfig strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes, moduleResolution bundler, verbatimModuleSyntax",
    lede: "TypeScript's types are erased before the code runs, so the only honest evidence of what a type is is what the compiler prints. Everything below came from tsc 5.9.3 on 10 December 2026: the resolved shapes were read through the compiler's own type checker, and every error line is tsc's output with its code, its file position and the exit code that came with it.",
    short: [
      { b: "An annotation widens, satisfies does not.", t: "`const c: Record<string, string | number> = { port: 5432 }` types `c.port` as `string | number` and `c.port.toFixed()` fails with TS2339; `satisfies` keeps `port` a `number` and the same call compiles." },
      { b: "strict is not everything.", t: "`strict` turns on `strictNullChecks`, not `noUncheckedIndexedAccess` or `exactOptionalPropertyTypes`: with those two off, `arr[0]` is a `string` and `{ a: undefined }` fits `{ a?: string }`, and both are wrong." },
      { b: "A union ends at never.", t: "An unhandled variant in a switch is a compile error at the function (TS2366), not an undefined at run time, and a `default` that assigns to `never` names the variant you forgot." }
    ],
    blocks: [
      { h: "Utility types, resolved by the compiler", p: [
        "A utility type is a function over types, and the reliable way to see what it produced is to ask the compiler. The right-hand column is the shape tsc 5.9.3 reported for each alias through its type checker, against a `User` of four properties: `id: number`, `name: string`, `email?: string` and `role: \"admin\" | \"user\"`. The `| undefined` that an optional property already carries is left out of the cells and comes back in the paragraph below the table."
      ], table: {
        head: ["Alias", "Resolved type"],
        rows: [
          ["<code>Partial&lt;User&gt;</code>", "<code>{ id?: number; name?: string; email?: string; role?: \"admin\" | \"user\" }</code>"],
          ["<code>Required&lt;User&gt;</code>", "<code>{ id: number; name: string; email: string; role: \"admin\" | \"user\" }</code>"],
          ["<code>Pick&lt;User, \"id\" | \"name\"&gt;</code>", "<code>{ id: number; name: string }</code>"],
          ["<code>Omit&lt;User, \"email\" | \"role\"&gt;</code>", "<code>{ id: number; name: string }</code>"],
          ["<code>Record&lt;\"a\" | \"b\", number&gt;</code>", "<code>{ a: number; b: number }</code>"],
          ["<code>Readonly&lt;User&gt;</code>", "the same four properties, each <code>readonly</code>"],
          ["<code>Exclude&lt;\"a\" | \"b\" | \"c\", \"b\"&gt;</code>", "<code>\"a\" | \"c\"</code>"],
          ["<code>Extract&lt;\"a\" | \"b\" | \"c\", \"b\" | \"c\"&gt;</code>", "<code>\"b\" | \"c\"</code>"],
          ["<code>ReturnType&lt;() =&gt; string&gt;</code>", "<code>string</code>"],
          ["<code>Parameters&lt;(a: number, b: string) =&gt; void&gt;</code>", "<code>[a: number, b: string]</code>"],
          ["<code>NonNullable&lt;string | null | undefined&gt;</code>", "<code>string</code>"],
          ["<code>Awaited&lt;Promise&lt;Promise&lt;number&gt;&gt;&gt;</code>", "<code>number</code>"]
        ]
      }, after: [
        "Two rows are worth stopping on. `Required<User>` does not give `email` a default; it makes it a required `string`, so an object without it stops type-checking. And `Partial<User>` adds `undefined` to every property's type, which is exactly the case `exactOptionalPropertyTypes` later refuses to accept."
      ] },

      { h: "The four you reach for", code: {
        lines: [
          "type User = { id: number; name: string; email?: string; role: \"admin\" | \"user\" };",
          "",
          "type Draft = Partial<User>;              // every field optional",
          "type Saved = Required<User>;             // every field required, email: string",
          "type Card  = Pick<User, \"id\" | \"name\">;  // exactly the two fields a card shows",
          "type Body  = Omit<User, \"id\" | \"role\">;  // the fields a client may send",
          "",
          "// a mapped type is the same machinery written out",
          "type Frozen<T> = { readonly [K in keyof T]: T[K] };",
          "type Deep = { readonly [K in keyof User]-?: User[K] };",
          "",
          "// and a key list from the value, not from a hand-typed union",
          "const keys = [\"id\", \"name\"] as const;",
          "type Only = Pick<User, (typeof keys)[number]>;   // { id: number; name: string }"
        ]
      }, note: "`-?` removes optionality and `readonly` adds it, inside a mapped type; `keyof T` is the key union. A hand-written key union drifts the moment the type gains a field, which is why `(typeof keys)[number]` is worth the extra line: the list and the type cannot disagree." },

      { h: "satisfies keeps the literal an annotation widens", p: [
        "Both lines below assign the same object to the same type. The annotation stores the type it was given, so every property becomes the union; `satisfies` checks the value and keeps what it inferred."
      ], code: {
        lines: [
          "const annot: Record<string, string | number> = { host: \"db\", port: 5432 };",
          "const satis = { host: \"db\", port: 5432 } satisfies Record<string, string | number>;",
          "",
          "annot.host.toUpperCase();   // error TS2339",
          "satis.host.toUpperCase();   // string — compiles"
        ]
      }, after: [
        "The error tsc printed for the first call: `src/sat.ts(4,12): error TS2339: Property 'toUpperCase' does not exist on type 'string | number'. Property 'toUpperCase' does not exist on type 'number'.` The second call produced no output and the run exited 0, because `satisfies` never widened `port`."
      ], warn: "`satisfies` also catches a misspelled key, and only when the type is closed: `{ host: \"db\", prot: 5432 } satisfies { host: string; port: number }` printed `error TS2353: Object literal may only specify known properties, and 'prot' does not exist in type '{ host: string; port: number; }'`. The same object against `Record<string, string | number>` compiles, because an index signature accepts any key." },

      { h: "Narrowing: what each guard admits", table: {
        head: ["Guard", "Narrows to", "The trap"],
        rows: [
          ["<code>typeof x === \"string\"</code>", "<code>string</code>", "<code>typeof null</code> is <code>\"object\"</code>, so a null check has to come before the object branch"],
          ["<code>\"kind\" in shape</code>", "the union member that has <code>kind</code>", "it narrows a union; on a plain <code>unknown</code> it narrows nothing by itself"],
          ["<code>x instanceof Date</code>", "<code>Date</code>", "across two realms — an iframe, a worker — the constructor is a different object"],
          ["<code>if (x)</code>", "drops <code>\"\"</code>, <code>0</code>, <code>NaN</code>, <code>null</code>, <code>undefined</code>", "a legitimately empty string takes the else branch"],
          ["<code>switch (s.kind)</code> with a <code>never</code> default", "the member that is left", "the <code>never</code> line is the error site, and it names the new variant"],
          ["a <code>x is Foo</code> return annotation", "<code>Foo</code>", "the compiler trusts the body: the predicate is a claim, not a proof"]
        ]
      }, after: [
        "The first row is the one that ships a crash: `typeof null === \"object\"` was true in the first edition of the language and cannot be changed now, so `if (typeof v === \"object\") v.name` compiles and throws on a null."
      ] },

      { h: "A union is finished when it is never", code: {
        lines: [
          "type Kind = \"a\" | \"b\" | \"c\";",
          "",
          "function f(k: Kind): number {",
          "  switch (k) {",
          "    case \"a\": return 1;",
          "    case \"b\": return 2;",
          "  }",
          "}",
          "// src/t4.ts(2,22): error TS2366: Function lacks ending return statement",
          "//   and return type does not include 'undefined'.",
          "",
          "function assertNever(x: never): never {",
          "  throw new Error(\"unhandled: \" + JSON.stringify(x));",
          "}",
          "",
          "function g(k: Kind): number {",
          "  switch (k) {",
          "    case \"a\": return 1;",
          "    case \"b\": return 2;",
          "    default: return assertNever(k);   // error here, naming \"c\"",
          "  }",
          "}"
        ]
      }, after: [
        "Without the `default`, the gap is reported at the function and says nothing about which variant is missing; with `assertNever`, tsc points at the argument and the message carries the remaining type. That is the difference between a build that fails somewhere and a build that tells you what to add."
      ] },

      { h: "tsconfig: five flags that change the answer", p: [
        "Each row was measured by compiling the same file twice, once with the flag and once without, and comparing the exit status and the output."
      ], table: {
        head: ["Flag", "What it changed here"],
        rows: [
          ["<code>strict</code>", "<code>const s: string = null</code> exited 0 without it and printed <code>error TS2322: Type 'null' is not assignable to type 'string'.</code> with <code>strictNullChecks</code> alone"],
          ["<code>noUncheckedIndexedAccess</code>", "not part of <code>strict</code>: <code>arr[0].toUpperCase()</code> and <code>rec[\"missing\"].toFixed(2)</code> both became <code>error TS2532: Object is possibly 'undefined'.</code>"],
          ["<code>exactOptionalPropertyTypes</code>", "not part of <code>strict</code>: <code>const o: Opt = { a: undefined }</code> became <code>error TS2375: Type '{ a: undefined; }' is not assignable to type 'Opt' with 'exactOptionalPropertyTypes: true'.</code>"],
          ["<code>moduleResolution: \"bundler\"</code>", "a package with only an <code>exports</code> map: <code>error TS2307: Cannot find module 'fakepkg'</code> under <code>node</code>, resolved under <code>bundler</code>"],
          ["<code>verbatimModuleSyntax</code>", "<code>import { Foo }</code> where <code>Foo</code> is a type: <code>error TS1484: 'Foo' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.</code>"]
        ]
      }, after: [
        "The TS2307 line continues with the answer tsc itself offers: `There are types at '.../node_modules/fakepkg/dist/index.d.ts', but this result could not be resolved under your current 'moduleResolution' setting. Consider updating to 'node16', 'nodenext', or 'bundler'.` A package that works at run time and not in the editor is usually that line."
      ] },

      { h: "The exit code, and the two flags people forget", p: [
        "tsc exits 2 on a compile error, not 1 — measured on every failing run on this page. A CI step that treats any non-zero status the same way is fine; one that compares against 1 is not. `noEmit` keeps a type check from writing files, and `skipLibCheck` skips the declarations of `node_modules` only, which speeds up a build without touching your own types."
      ] }
    ],
    faq: [
      { q: "What does the Partial type actually produce?", a: "Every property of User, each one optional and each one widened with undefined: id?: number, name?: string, email?: string, role?: \"admin\" | \"user\". Required is the opposite in the sense that matters — email becomes a required string rather than string | undefined — and Pick and Omit keep the original optionality of the fields they carry over." },
      { q: "What is the difference between satisfies and a type annotation?", a: "An annotation makes the variable's type the annotated type, so a property declared string | number stays that union for every read. satisfies checks the value and keeps the type inferred from it: measured, an annotated port needed a cast before toFixed(), and the satisfies version compiled with no output and exit 0. Use satisfies when you want the check without losing the narrow type; use an annotation when the wider type is the point." },
      { q: "Why does arr[0].toUpperCase() compile and then crash?", a: "Because an array index is typed as the element, not as the element or undefined, unless noUncheckedIndexedAccess is on. With the flag, the same line printed error TS2532: Object is possibly undefined — and so did a lookup into a Record. The crash is real either way; the flag only moves it from run time to the build." },
      { q: "Why can't tsc find a package that node can import?", a: "Because the resolution strategy differs. A package that declares only an exports map is resolvable under node16, nodenext and bundler, and not under the older node setting, which is what module commonjs defaults to: measured, the same import printed error TS2307 under node and resolved under bundler. tsc's own message names the three settings that work, so the fix is one line in tsconfig.json." },
      { q: "Does strict catch null?", a: "It turns on strictNullChecks among seven flags, so yes for null and undefined: const s: string = null exited 0 without the setting and printed error TS2322 with it. It does not turn on noUncheckedIndexedAccess or exactOptionalPropertyTypes, which are the two flags people assume they got when they set strict; both were measured off under strict and both changed the result when switched on." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON Formatter", d: "`tsconfig.json` is JSON, and a trailing comma or a comment in the wrong place is the error you actually get; paste it here and read the structure." },
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "Two tsconfig files line by line, when a build passes in one folder and the editor complains in the other." },
      { h: "/cheatsheets/javascript-regex-cheatsheet.html", t: "The JavaScript regex sheet", d: "The other half of a typed codebase: the flags, the /g state and the patterns TypeScript will type but not check." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "python-cheat-sheet",
    tag: "Python · comprehensions and asyncio",
    question: "Python cheat sheet: comprehensions, asyncio, pathlib, venv and the traps",
    shortQ: "The Python cheat sheet",
    card: "What a comprehension shares with a generator, why awaiting in a loop is not concurrency, the mutable default argument that keeps its list, and the venv line that says which interpreter is running.",
    title: "Python Cheat Sheet: Comprehensions, asyncio, pathlib, venv | AutoCat",
    desc: "Comprehensions and generators measured in bytes and seconds, asyncio.gather and TaskGroup on the same tasks, pathlib over os.path, venv, and the traps: mutable defaults and late binding.",
    keywords: "python cheat sheet, python list comprehension, python dict comprehension, asyncio gather, asyncio TaskGroup, python pathlib, python venv, mutable default argument, python late binding closure, python integer division, python float comparison",
    lede: "Every number and every error on this page came from CPython 3.12.16 on 10 December 2026 — the sizes are sys.getsizeof, the timings are time.perf_counter, the exception text is the interpreter's own, and where behaviour changed in an earlier version the page says which.",
    short: [
      { b: "A comprehension is a loop with a scope.", t: "`[x*x for x in range(5)]` builds the whole list (120 bytes measured) while `(x*x for x in range(5))` is a generator of 200 bytes that computes on demand — same expression, one bracket apart." },
      { b: "await in sequence is not concurrency.", t: "Three sleeps of 0.2, 0.1 and 0.3 finished in 0.30s under `asyncio.gather` and 0.40s when awaited one after another: the second version never overlaps, and it looks identical." },
      { b: "A default is evaluated once.", t: "`def f(x, acc=[])` keeps one list for the life of the function: `f(1), f(2), f(3)` printed `[1, 2, 3]` three times, because the default was built when the function was defined." }
    ],
    blocks: [
      { h: "Comprehensions, measured", p: [
        "Four forms cover almost every use, and each one keeps or drops something the others do not."
      ], table: {
        head: ["Form", "Result on this interpreter", "Note"],
        rows: [
          ["<code>[n*n for n in range(1,7) if n % 2 == 0]</code>", "<code>[4, 16, 36]</code>", "the filter runs after the element expression, so only surviving values are computed"],
          ["<code>{n: n*n for n in range(1,7) if n &gt; 3}</code>", "<code>{4: 16, 5: 25, 6: 36}</code>", "a dict comprehension; a repeated key keeps the last value"],
          ["<code>{n % 3 for n in range(1,7)}</code>", "<code>{0, 1, 2}</code>", "a set comprehension; duplicates collapse"],
          ["<code>[(a, b) for a in \"ab\" for b in range(1,3)]</code>", "<code>[('a', 1), ('a', 2), ('b', 1), ('b', 2)]</code>", "two loops read left to right, like nested for"],
          ["<code>{v: k for k, v in {\"a\":1, \"b\":2}.items()}</code>", "<code>{1: 'a', 2: 'b'}</code>", "inverting a dict loses a key for every duplicate value"],
          ["<code>(x*x for x in range(5))</code>", "a generator: 200 bytes, <code>next()</code> gives 0", "the list of five squares is 120 bytes; the generator is larger and computes lazily"]
        ]
      }, after: [
        "The last row is the surprise: for five items the generator is bigger than the list, because a generator object carries a frame. It pays off at a million, where the list is twenty-eight megabytes and the generator is still 200 bytes. `sys.getsizeof` counts the list and its pointers, not the ints, which are separate objects."
      ] },

      { h: "The comprehension and the generator", code: {
        lines: [
          "nums = [1, 2, 3, 4, 5, 6]",
          "[n*n for n in nums if n % 2 == 0]        # [4, 16, 36]",
          "{n: n*n for n in nums if n > 3}          # {4: 16, 5: 25, 6: 36}",
          "",
          "g = (x*x for x in range(5))",
          "next(g)                                   # 0",
          "list(g)                                   # [1, 4, 9, 16]  the rest, once",
          "list(g)                                   # []             exhausted, not restarted",
          "",
          "total = sum(x*x for x in range(1000))     # no list is built at all",
          "if (n := len(nums)) > 5:                  # walrus, 3.8+",
          "    print(\"walrus\", n)                    # walrus 6",
          "",
          "{k: v for k, v in sorted(d.items())}      # sorted needs the items, not the dict"
        ]
      }, after: [
        "A generator can be consumed once: the second `list(g)` is empty rather than an error, which is the bug behind a loop that worked and then ran zero times. `sum(x*x for x in ...)` is the idiom that avoids the list entirely — the parentheses are the generator, and the sum consumes it as it goes."
      ] },

      { h: "asyncio: gather, TaskGroup, timeout", p: [
        "The three tasks sleep 0.2, 0.1 and 0.3 seconds. Concurrency shows up as the total, not as the order of the results."
      ], code: {
        lines: [
          "async def work(name, delay):",
          "    await asyncio.sleep(delay)",
          "    return f\"{name}:{delay}\"",
          "",
          "async def main():",
          "    t0 = time.perf_counter()",
          "    print(await asyncio.gather(work(\"a\",0.2), work(\"b\",0.1), work(\"c\",0.3)))",
          "    print(\"gather\", round(time.perf_counter()-t0, 2))",
          "",
          "    async with asyncio.TaskGroup() as tg:      # 3.11+",
          "        tg.create_task(work(\"x\",0.2)); tg.create_task(work(\"y\",0.3))",
          "",
          "    async with asyncio.timeout(0.15):          # 3.11+",
          "        await asyncio.sleep(0.5)",
          "",
          "    await work(\"p\",0.2); await work(\"q\",0.2)   # sequential",
          "",
          "asyncio.run(main())",
          "",
          "# ['a:0.2', 'b:0.1', 'c:0.3']",
          "# gather 0.3      TaskGroup 0.3      sequential 0.4",
          "# TimeoutError raised"
        ]
      }, after: [
        "`gather` returns the results in the order the arguments were given — `a` came first although `b` finished first — so a result list cannot be zipped back against tasks by completion time. `TaskGroup` cancels its siblings when one task raises and raises an `ExceptionGroup`, which is why 3.11 code tends to use it for a batch that must succeed or fail together. `asyncio.timeout` raises `TimeoutError` out of the `async with`, measured on a 0.5-second sleep under a 0.15-second budget."
      ], note: "`asyncio.run` starts a new event loop and closes it; calling it twice in a row is fine, calling it from inside a running loop raises. A blocking call inside a coroutine — `time.sleep`, a synchronous HTTP client — stops every other task on that loop, and the fix is `await asyncio.to_thread(fn, arg)`, not a bigger timeout." },

      { h: "pathlib, in place of os.path", code: {
        lines: [
          "from pathlib import Path",
          "p = Path(\"demo\"); p.mkdir(exist_ok=True)",
          "(p/\"a.txt\").write_text(\"hello\\n\", encoding=\"utf-8\")",
          "",
          "[x.name for x in sorted(p.iterdir())]        # ['a.txt', 'b.log']",
          "[x.name for x in p.glob(\"*.txt\")]            # ['a.txt']",
          "[x.name for x in p.rglob(\"*.txt\")]           # ['a.txt']  recursive",
          "",
          "q = p/\"a.txt\"",
          "q.suffix, q.stem, q.parent.name               # ('.txt', 'a', 'demo')",
          "q.read_text().strip()                         # hello",
          "Path(\"demo/a.txt\").resolve()                  # /workspace/tmp/sheets3/demo/a.txt",
          "",
          "(p/\"missing.txt\").read_text()",
          "# FileNotFoundError: [Errno 2] No such file or directory: 'demo/missing.txt'"
        ]
      }, after: [
        "The operator is the point: `p / \"a.txt\"` joins without a separator argument, and on Windows it picks the separator. `read_text` and `write_text` take an explicit `encoding`, which is worth typing — the default is the platform's locale, UTF-8 on this machine and cp1252 on a Korean Windows install, and that difference is how a file that works locally breaks in a container."
      ] },

      { h: "venv: the four lines that matter", code: {
        lines: [
          "python3 -m venv .venv",
          ".venv/bin/python -c \"import sys; print(sys.prefix)\"   # .../sheets3/.venv",
          ".venv/bin/python -c \"import sys; print(sys.prefix != sys.base_prefix)\"   # True",
          "",
          "cat .venv/pyvenv.cfg",
          "# home = /usr/local/bin",
          "# include-system-site-packages = false",
          "# version = 3.12.16",
          "",
          "du -sh .venv          # 13M   pip and setuptools included",
          "# Windows: .venv\\Scripts\\activate",
          "# POSIX:   source .venv/bin/activate"
        ]
      }, after: [
        "`source .venv/bin/activate` only edits `PATH` and sets a prompt; the reliable test of whether you are inside is the prefix comparison above, not the prompt. `python3 -m venv` is the form that works on every platform, and `--system-site-packages` is the line in `pyvenv.cfg` that decides whether the system packages are visible from inside."
      ] },

      { h: "The traps, with the output they produce", table: {
        head: ["Code", "What happened", "Why"],
        rows: [
          ["<code>def f(x, acc=[])</code> then <code>f(1), f(2), f(3)</code>", "printed <code>[1, 2, 3]</code> three times", "the default list was built once, at def time"],
          ["<code>[lambda: i for i in range(3)]</code>", "<code>[2, 2, 2]</code>", "late binding: the lambdas share the loop variable; <code>lambda i=i: i</code> gives <code>[0, 1, 2]</code>"],
          ["<code>b = a; b.append(4)</code>", "<code>a</code> became <code>[1, 2, 3, 4]</code>", "the same object under two names; <code>a[:]</code> copies"],
          ["<code>0.1 + 0.2 == 0.3</code>", "<code>False</code>, the sum is <code>0.30000000000000004</code>", "binary floating point; <code>math.isclose</code> or <code>Decimal</code> for money"],
          ["<code>-7 // 2</code>, <code>-7 % 2</code>", "<code>-4</code> and <code>1</code>", "floor division and the sign that follows it, not truncation"],
          ["<code>sorted([\"10\", \"9\", \"100\"])</code>", "<code>['10', '100', '9']</code>", "strings compare character by character; <code>key=int</code> gives <code>['9', '10', '100']</code>"],
          ["<code>\"a,b,,c\".split(\",\")</code>", "<code>['a', 'b', '', 'c']</code>", "an empty field is kept; <code>\" a b \".split()</code> is <code>['a', 'b']</code>"],
          ["<code>d[\"b\"]</code> on a missing key", "<code>KeyError: 'b'</code>", "<code>get</code> returns <code>None</code>; <code>setdefault</code> writes and returns"],
          ["<code>bool([])</code>, <code>bool([0])</code>", "<code>False</code>, <code>True</code>", "an empty list is falsy, a list holding 0 is not"],
          ["<code>type((1))</code>", "<code>&lt;class 'int'&gt;</code>", "the parentheses group; a tuple needs the comma, <code>(1,)</code>"]
        ]
      }, after: [
        "The first two rows are the same mistake in different clothing: state that was bound once and then shared. The default argument is shared between calls, and the closure is shared between functions — a list comprehension or a `defaultdict` of lambdas built in a loop carries the last value of the variable, not the value it had at that iteration."
      ], warn: "`d = {}` as a default, `set()` as a default and `datetime.now()` as a default all have the same shape: the expression is evaluated once, when the module is imported. The fix is `None` in the signature and `if acc is None: acc = []` in the body, which is ugly for a reason." },

      { h: "Types, in the signature rather than the comment", code: {
        lines: [
          "def find(user_id: int, *, strict: bool = False) -> dict[str, str] | None:",
          "    ...",
          "",
          "type Pair = tuple[str, int]        # 3.12+, no TypeAlias import",
          "class User(TypedDict): id: int; name: str",
          "",
          "# checked by mypy or pyright, ignored by the interpreter at run time",
          "python3 -m pip install mypy; mypy app.py",
          "",
          "isinstance(True, int)              # True — bool is a subclass of int",
          "isinstance(1, float)               # False"
        ]
      }, note: "Annotations are not enforced: `find(\"1\")` runs, and the caller's mistake surfaces later. `from __future__ import annotations` makes them strings, which is what lets a module annotate a class before the class is defined. `bool` being an `int` is why a `True` in an `int` field passes every check you write." }
    ],
    faq: [
      { q: "Why is my default argument shared between calls?", a: "Because a default is evaluated once, when the function is defined, not on each call. A list default therefore holds everything every previous call put in it: measured, f(1), f(2), f(3) printed [1, 2, 3] three times. Use None as the default and create the list inside the body, or pass the list explicitly from the caller." },
      { q: "What is the difference between asyncio.gather and TaskGroup?", a: "gather returns the results in argument order and, by default, lets the other tasks keep running when one fails. TaskGroup (3.11 and later) cancels its siblings when one task raises and raises an ExceptionGroup, so a batch either completes or fails as a unit. On three tasks of 0.2, 0.1 and 0.3 seconds both took 0.30 seconds; the difference is what happens on an error, not on success." },
      { q: "Why do I get 0.30000000000000004 instead of 0.3?", a: "Because 0.1, 0.2 and 0.3 have no exact binary representation, and the rounding error shows up when they are added: the equality 0.1 + 0.2 == 0.3 evaluates to False on CPython 3.12.16, and round(0.1 + 0.2, 10) is 0.3. Compare with math.isclose, or keep money in Decimal or integer cents and never in float." },
      { q: "Why is -7 // 2 equal to -4?", a: "Because // is floor division: it rounds toward negative infinity, so -3.5 goes to -4, and the remainder follows the divisor, -7 % 2 is 1. Python, unlike C and Java, guarantees that a == b * (a // b) + a % b, which is why the pair has to behave that way. Use int(a / b) when you want truncation toward zero, and say so in a comment." },
      { q: "Should I use os.path or pathlib?", a: "pathlib, for anything new: Path joins with /, carries suffix, stem and parent as properties, and glob, rglob, read_text and write_text replace the os.path + open pairs. The measured run resolved demo/a.txt to an absolute path with one call. os.path is still the answer inside an f-string that needs a plain string, and os.scandir is faster for walking a very large tree." }
    ],
    links: [
      { h: "/dev/csv-json-converter.html", t: "CSV to JSON converter", d: "The export a Python script produces, read back as rows — and the quoting rules that break a naive split on commas." },
      { h: "/dev/json-formatter.html", t: "JSON Formatter", d: "`json.dumps(obj, indent=2)` and the formatter do the same job in different places; paste a payload here when the difference is the bug." },
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "The Bash cheat sheet", d: "The other half of the same workflow: the shell that starts the venv, the pipeline that feeds the script." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "curl-cheat-sheet",
    tag: "curl · HTTP from the shell",
    question: "curl cheat sheet: GET, POST JSON, headers, auth, timeouts and -w",
    shortQ: "The curl cheat sheet",
    card: "The one flag each job needs: GET with -G and --data-urlencode, POST with --json, a bearer token, a timeout that exits 28, and -w printing the status curl saw instead of the body it got.",
    title: "curl Cheat Sheet: POST JSON, Headers, Auth, Timeouts, -w | AutoCat",
    desc: "curl 8.14.1 measured against a local echo server: GET and POST JSON, --data against --data-binary, -u and bearer tokens, --max-time with exit 28, --fail-with-body with exit 22, -v and -w.",
    keywords: "curl cheat sheet, curl post json, curl -H authorization bearer, curl basic auth -u, curl --max-time, curl -w write-out, curl -G data-urlencode, curl --fail-with-body, curl -v verbose, curl exit code 28, curl Expect 100-continue, curl 1MB upload delay, curl --expect100-timeout, curl -H Expect:",
    lede: "curl is one binary with a few hundred options, and most days need four answers: how to send JSON, how to send a token, how to stop it hanging, and how to see what actually happened. Every line below was run with curl 8.14.1 on 10 December 2026 against a local server written for this page, whose echo of the request is quoted, plus one HTTPS request to this site for the HTTP/2 case.",
    short: [
      { b: "-d is not JSON.", t: "`-d 'a=1'` sends `application/x-www-form-urlencoded`; for a JSON body you set the header yourself or use `--json`, which sets `Content-Type` and `Accept` to `application/json` for you." },
      { b: "A hang is exit 28.", t: "`--max-time 1` on a two-second endpoint printed `curl: (28) Operation timed out after 1001 milliseconds with 0 bytes received` — nothing else in a script tells a timeout from an empty body." },
      { b: "--fail is not a status.", t: "curl exits 0 on a 404 unless you ask it not to: `--fail` returns 22 and prints nothing, `--fail-with-body` returns 22 and still prints the body, which is usually the part you need." }
    ],
    blocks: [
      { h: "The four requests you make", table: {
        head: ["Job", "Command", "What to remember"],
        rows: [
          ["read the status, not the body", "<code>curl -sS -o /dev/null -w '%{http_code}\\n' URL</code>", "measured 200 in 0.010s against the local server"],
          ["POST a JSON body", "<code>curl -sS --json '{\"a\":1}' URL</code>", "sets both the request Content-Type and the Accept header"],
          ["send a token", "<code>curl -sS -H \"Authorization: Bearer $TOKEN\" URL</code>", "the header is sent as given; curl does not validate it"],
          ["stop waiting", "<code>curl -sS --max-time 5 --retry 2 URL</code>", "exit 28 when the budget runs out, and the body is empty"]
        ]
      } },

      { h: "Sending a body: -d, --data-binary, --json, -G", p: [
        "The flag decides the Content-Type, whether newlines survive, and whether the data goes into the body or the query string. The server's echo of the request is the evidence in each case."
      ], code: {
        lines: [
          "curl -sS -X POST -H 'Content-Type: application/json' -d '{\"name\":\"june\",\"n\":2}' http://127.0.0.1:8099/post",
          "# {\"method\":\"POST\",...,\"contentType\":\"application/json\",\"body\":\"{\\\"name\\\":\\\"june\\\",\\\"n\\\":2}\"}",
          "",
          "curl -sS --json '{\"a\":1}' http://127.0.0.1:8099/post",
          "# contentType application/json, Accept application/json, body {\"a\":1}",
          "",
          "curl -sS -d 'a=1&b=two' http://127.0.0.1:8099/post",
          "# contentType application/x-www-form-urlencoded, body a=1&b=two",
          "",
          "curl -sS -G --data-urlencode 'q=a b&c' --data-urlencode 'x=1' http://127.0.0.1:8099/search",
          "# GET, query {\"q\":\"a b&c\",\"x\":\"1\"} — encoded, then decoded by the server",
          "",
          "printf 'line1\\nline2\\n' > body.txt",
          "curl -sS -d @body.txt http://127.0.0.1:8099/post",
          "# body \"line1line2\"            newlines stripped by -d",
          "curl -sS --data-binary @body.txt http://127.0.0.1:8099/post",
          "# body \"line1\\nline2\\n\"        bytes sent as they are"
        ]
      }, after: [
        "`-d` strips carriage returns and newlines from a file, which is fatal for a PEM key, an NDJSON batch or any line-oriented payload — that is what `--data-binary` is for, and the two measured bodies above differ by exactly those bytes. `-G` moves the same data into the query string, and `--data-urlencode` is what makes a space and an ampersand survive the trip."
      ] },

      { h: "Headers, auth and cookies", code: {
        lines: [
          "curl -sS -H 'X-Trace: 1' -H 'Content-Type: application/json' -d '{}' URL",
          "curl -sS -u june:s3cret http://127.0.0.1:8099/basic         # {\"user\":\"june\"}",
          "curl -sS -o /dev/null -w '%{http_code}\\n' http://127.0.0.1:8099/basic   # 401",
          "",
          "curl -sS -H \"Authorization: Bearer $TOKEN\" URL",
          "",
          "curl -sS -c jar.txt -o /dev/null URL      # write the cookies",
          "curl -sS -b jar.txt URL                   # send them back",
          "# cookie: sid=abc123"
        ]
      }, after: [
        "`-u` sends `user:password` as Base64 in an `Authorization: Basic` header — it is encoding, not encryption, so over plain http anyone on the path reads it. A bearer token on the command line is visible to `ps` for as long as the process runs; `-H @headers.txt` reads the header from a file and `--netrc` keeps credentials out of the argument list entirely."
      ] },

      { h: "Timeouts, retries and redirects", table: {
        head: ["Flag", "Measured", "Note"],
        rows: [
          ["<code>--max-time 1</code> on a 2s endpoint", "<code>curl: (28) Operation timed out after 1001 milliseconds with 0 bytes received</code>, exit 28", "the whole transfer, connect included"],
          ["<code>--connect-timeout 2</code>", "not run here", "the connect phase only; the body may still take minutes"],
          ["<code>-L</code> on a 302", "without it <code>302 0 .../redirect</code>; with it <code>200 1 .../get?from=redirect</code>", "printed with <code>-w '%{http_code} %{num_redirects} %{url_effective}'</code>"],
          ["<code>--fail</code> on a 404", "exit 22, nothing printed", "the body is dropped, so the error message is lost"],
          ["<code>--fail-with-body</code> on a 404", "the body printed, then exit 22", "curl 7.76 and later"],
          ["<code>--retry 2</code>", "not run here", "retries transient errors and 5xx; a 404 is not retried"]
        ]
      }, after: [
        "A redirect is not an error to curl: without `-L` it reports 302 and stops, and a script that checks for 200 sees a failure that is really a moved page. `--fail` is the opposite trap in disguise: it turns a 4xx into exit 22 with an empty stdout, so `curl --fail ... | jq` reports a JSON parse error instead of a 401."
      ] },

      { h: "Seeing what happened: -v, -i, -w", code: {
        lines: [
          "curl -sv http://127.0.0.1:8099/get",
          "*   Trying 127.0.0.1:8099...",
          "* Connected to 127.0.0.1 (127.0.0.1) port 8099",
          "* using HTTP/1.x",
          "> GET /get HTTP/1.1",
          "> Host: 127.0.0.1:8099",
          "> User-Agent: curl/8.14.1",
          "> Accept: */*",
          "< HTTP/1.1 200 OK",
          "< Content-Type: application/json",
          "",
          "curl -sS -o /dev/null -w 'code=%{http_code} dns=%{time_namelookup} connect=%{time_connect} total=%{time_total} size=%{size_download}\\n' URL",
          "# code=200 dns=0.000015 connect=0.000133 total=0.001292 size=107",
          "",
          "curl -sS -o /dev/null -w '%{json}' URL      # curl 7.70+",
          "# {\"content_type\":\"application/json\",\"http_code\":200,\"http_version\":\"1.1\",",
          "#  \"local_ip\":\"127.0.0.1\",\"num_connects\":1,\"num_redirects\":0,...}",
          "",
          "curl -sSI https://autocatsol.com/cheatsheets/ | head -3",
          "# HTTP/2 200",
          "# server: GitHub.com",
          "# content-type: text/html; charset=utf-8"
        ]
      }, after: [
        "Lines beginning with `>` are what curl sent and `<` what it received; the `*` lines are curl's own connection story, which is where a TLS, proxy or DNS problem actually appears. `-w '%{json}'` prints every variable curl knows as one JSON object, so a script can read `http_version`, `num_redirects` and `time_total` without inventing a format string per field."
      ] },

      { h: "Expect: 100-continue, and the 1 MiB line that is not 1 KB", p: [
        "Before a large body, curl asks the server whether it wants it: it sends the request headers with `Expect: 100-continue` and waits for a `100 Continue` before sending the body, so a server that would answer 401 or 413 can say so without receiving the upload. The size at which curl starts doing this is the part worth knowing precisely, because the figure repeated in most answers is wrong: it is not 1 KB. Measured here on curl 8.14.1, a body of exactly 1,048,576 bytes (1 MiB) gets no `Expect` header, and one byte more gets it."
      ], table: {
        head: ["Body size", "Expect: 100-continue", "Wait before the body when no 100 comes back"],
        rows: [
          ["<code>1,024</code> bytes", "no", "sends the body at once"],
          ["<code>1,048,576</code> bytes (1 MiB)", "no", "sends the body at once"],
          ["<code>1,048,577</code> bytes", "yes", "1001-1002 ms, measured five times"],
          ["<code>1,048,577</code> bytes, server answers 100 at once", "yes", "0 ms — the body follows the 100"],
          ["<code>1,048,577</code> bytes, <code>-H &quot;Expect:&quot;</code>", "no — the header is removed", "0 ms"],
          ["<code>1,048,577</code> bytes, <code>--expect100-timeout 0.2</code>", "yes", "201 ms — the option sets the wait"]
        ]
      }, code: {
        lines: [
          "# a 1 MiB body, then one byte more, against a local listener that never sends 100",
          "head -c 1048576 /dev/zero | tr '\\0' a > payload.bin",
          "curl -sS --data-binary @payload.bin http://127.0.0.1:PORT/up -vv 2>&1 | grep -i '^> expect'",
          "# (no line: no Expect header at 1,048,576 bytes)",
          "",
          "head -c 1048577 /dev/zero | tr '\\0' a > payload.bin",
          "curl -sS --data-binary @payload.bin http://127.0.0.1:PORT/up -vv 2>&1 | grep -i '^> expect'",
          "> Expect: 100-continue",
          "# the listener's clock: headers at 1 ms, first body byte at 1002 ms",
          "",
          "curl -sS --data-binary @payload.bin -H 'Expect:' http://127.0.0.1:PORT/up",
          "# no Expect, body at 0 ms — the header is suppressed by an empty value",
          "curl -sS --data-binary @payload.bin --expect100-timeout 0.2 http://127.0.0.1:PORT/up",
          "# Expect still sent, first body byte at 201 ms"
        ]
      }, after: [
        "The threshold is in curl's own source rather than in its manual: `lib/http.h` defines `EXPECT_100_THRESHOLD` as `(1024 * 1024)`, and `lib/http.c` sends the header when `client_len > EXPECT_100_THRESHOLD || client_len < 0` — greater than 1 MiB, or a body whose size is not known yet (a chunked upload is that second case). The same constant was `1024` through curl 7.68.0 and became `1024*1024` in 7.69.0, which is where the widely copied 1 KB figure comes from and why it is now wrong by three orders of magnitude. The wait is curl's own one-second timer (`--expect100-timeout`, default 1 s), so the cost of pointing curl at a server that ignores `Expect` is a second of delay per upload, not a failure."
      ], warn: "Removing the header with `-H &quot;Expect:&quot;` is the fix for an old proxy or a broken gateway that stalls on a 100-continue — and the cost is real: without it, a 401 or a 413 arrives after the whole body has been uploaded, which on a metered or slow link is the expensive part. `--expect100-timeout 0.2` keeps the negotiation and shortens the loss when the server stays silent." },

      { h: "Exit codes worth knowing", table: {
        head: ["Code", "Means", "Measured here"],
        rows: [
          ["0", "the transfer completed", "yes, on every 2xx"],
          ["6", "could not resolve host", "no, from the curl manual"],
          ["7", "could not connect", "no, from the curl manual"],
          ["22", "HTTP error with <code>--fail</code> or <code>--fail-with-body</code>", "yes, on a 404"],
          ["28", "operation timed out", "yes, <code>--max-time 1</code> on a 2-second endpoint"],
          ["35", "TLS handshake failed", "no, from the curl manual"],
          ["52", "empty reply from server", "no, from the curl manual"],
          ["56", "failure receiving the network data", "no, from the curl manual"]
        ]
      }, after: [
        "The rows marked no are read from curl's own manual rather than produced: reaching them on purpose means a broken DNS server, a closed port and a stopped TLS listener. What matters for a script is that 22 and 28 are distinguishable from 0, which is the only way an empty body and a timeout stop looking the same."
      ], note: "`jq` was not installed on the machine this sheet was written on, so the pipe `curl -sS URL | jq '.data[].id'` is documented, not run. The pipe that did run was `curl -sS URL | python3 -m json.tool`, which indented the same response into eight lines — proof that the response was JSON, without filtering it." }
    ],
    faq: [
      { q: "How do I POST JSON with curl?", a: "Use --json '{\"a\":1}', which sets Content-Type: application/json and Accept: application/json and sends the body as given, or set the header yourself with -H 'Content-Type: application/json' and -d. Measured against the local server, -d 'a=1&b=two' arrived as application/x-www-form-urlencoded and the JSON flag arrived as application/json with the body intact." },
      { q: "Why does curl exit with 28?", a: "Because a timeout ran out: --max-time 1 against a two-second endpoint printed curl: (28) Operation timed out after 1001 milliseconds with 0 bytes received and exited 28. It is the only signal that separates a timeout from an empty response, since both leave stdout empty. Raise --max-time for slow uploads and use --connect-timeout to bound only the connection." },
      { q: "What is the difference between --fail and --fail-with-body?", a: "Both exit 22 on an HTTP error. --fail discards the body, so the JSON explaining the 401 is lost and the next command in the pipe complains about invalid input; --fail-with-body (curl 7.76 and later) prints the body and then exits 22, which is what you want in a script that reports the server's own error message. Both were measured on a 404 returning {\"error\":\"not found\",\"code\":404}." },
      { q: "Does -d strip newlines from a file?", a: "Yes. -d @body.txt sends the file with carriage returns and newlines removed: measured, a two-line file arrived as line1line2. --data-binary @body.txt sends the bytes unchanged, measured as line1\\nline2\\n. Use --data-binary for PEM keys, NDJSON, multipart bodies and anything where a line break is data." },
      { q: "Why does curl pause about a second before uploading a large file?", a: "Because it sent `Expect: 100-continue` and is waiting for the server's `100 Continue`. Measured here, a body of 1,048,577 bytes paused 1001-1002 ms and then sent the body anyway; a body of exactly 1,048,576 bytes did not get the header at all. Shorten the wait with `--expect100-timeout 0.2`, or remove the negotiation with `-H &quot;Expect:&quot;` when the server or a proxy mishandles it." },
      { q: "How do I send a bearer token without putting it in my shell history?", a: "Keep it in a file and use -H @headers.txt, or put the credentials in ~/.netrc and use --netrc, so the value never becomes a command-line argument. A token in -H \"Authorization: Bearer ...\" is readable from ps for the life of the process and lands in the shell's history file; curl itself sends the header exactly as given and does not validate it." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON Formatter", d: "The response curl just printed, indented and validated — the fastest way to tell a broken server from a broken pipe." },
      { h: "/dev/base64-url.html", t: "Base64 and URL encoder", d: "What `-u` actually sends, and what `--data-urlencode` does to a value before it reaches the query string." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "The HTTP status code sheet", d: "The code curl prints in `-w %{http_code}`, and the header each one owes." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "linux-cheat-sheet",
    tag: "Linux · files, processes, disks",
    question: "Linux cheat sheet: chmod, chown, ps, ss, df, du, tar and systemd",
    shortQ: "The Linux cheat sheet",
    card: "What each octal digit grants on a file and on a directory, why 0777 left the setgid bit at 2777, which tar flag writes a path-free archive, why df and du disagree, and the systemctl and journalctl pair that says what a service did.",
    title: "Linux Cheat Sheet: chmod, chown, ps, ss, df, du, tar, systemd | AutoCat",
    desc: "chmod bits as the kernel checks them, the setgid that survived 0777, chown and root, ps and kill, ss and lsof, df against du, tar with and without a path, and the systemctl pair for a service.",
    keywords: "linux cheat sheet, chmod 755 644, chmod setgid 2775, chown permission denied, ps aux vs ps -ef, kill -9 SIGTERM, ss -tulpn, lsof -i, df vs du, tar -czf extract, systemctl status restart, journalctl -u",
    lede: "The commands below were run on a Linux container on 10 December 2026: chmod, chown, stat, tar, df, du, ss and kill are their real output, and every mode number is what stat printed. Three of the tools this page covers — ps, lsof and systemctl — are not installed in that container, so those rows are marked as read from the procps-ng and systemd references rather than run.",
    short: [
      { b: "A directory needs x, not just r.", t: "`chmod 444 dir` still lists the names and refuses `cat dir/file`; mode 000 refuses both. Listing a directory is one permission and entering it is another." },
      { b: "Setting a bit is not clearing one.", t: "`chmod 1777` on a setgid directory printed 3777 — setgid stayed — and only `chmod g-s` or the five-digit `00777` took it off; the mode you type is applied, not the whole mode you meant." },
      { b: "df counts the filesystem, du counts the files.", t: "`df -h /` read 1.0M with 4.0K used while `du -sh` said 16K for a tree inside it: one asks the kernel for free blocks, the other walks the files it can see." }
    ],
    blocks: [
      { h: "Permissions, digit by digit", p: [
        "Three bits per class — user, group, other — and the meaning of each bit depends on whether the target is a file or a directory."
      ], table: {
        head: ["Bit", "On a file", "On a directory"],
        rows: [
          ["<code>r</code> (4)", "read the contents", "list the names, which is what <code>ls</code> needs"],
          ["<code>w</code> (2)", "change the contents", "create, rename and delete entries"],
          ["<code>x</code> (1)", "execute it, if it is a program", "traverse it, which is what opening a file by name needs"]
        ]
      }, code: {
        lines: [
          "umask                                              # 0022",
          "chmod 644 d/a.txt; stat -c '%a %A' d/a.txt          # 644 -rw-r--r--",
          "chmod +x d/a.txt;  stat -c '%a %A' d/a.txt          # 755 -rwxr-xr-x",
          "chmod u=rw,g=r,o= d/a.txt; stat -c '%a %A' d/a.txt  # 640 -rw-r-----",
          "chmod 000 d/a.txt; stat -c '%a' d/a.txt             # 0",
          "cat d/a.txt                                         # cat: d/a.txt: Permission denied",
          "",
          "chmod 444 d/sub; ls d/sub                           # b.txt      listing works",
          "cat d/sub/b.txt                                     # cat: d/sub/b.txt: Permission denied",
          "",
          "chmod -R 644 tree; ls tree                          # x          the names are readable",
          "cat tree/x/f                                        # cat: tree/x/f: Permission denied",
          "# and chmod itself printed: chmod: cannot access 'tree/x': Permission denied"
        ]
      }, after: [
        "The last block is the whole argument against `chmod -R 644`: with no execute bit on the directory, `chmod` cannot descend into it either, so the tree is left half-changed and every program that walks it fails. Files are 644 and directories are 755 because the x bit means two different things; `find . -type d -exec chmod 755 {} +` is the repair."
      ] },

      { h: "The three special bits", code: {
        lines: [
          "chmod 2775 dd; stat -c '%a %A' dd          # 2775 drwxrwsr-x",
          "chmod 1777 dd; stat -c '%a %A' dd          # 3777 drwxrwsrwt   setgid stayed",
          "chmod 0777 dd; stat -c '%a %A' dd          # 2777 drwxrwsrwx",
          "chmod g-s,o+t dd; stat -c '%a %A' dd       # 1777 drwxrwxrwt",
          "chmod 00777 dd; stat -c '%a' dd            # 777             five digits clears it",
          "stat -c '%a %A %n' /tmp                    # 1777 drwxrwxrwt /tmp"
        ]
      }, after: [
        "A four-digit octal mode sets the bits it names and leaves setuid and setgid as they were — measured twice above, 1777 on a setgid directory produced 3777, and 0777 produced 2777. The five-digit form `00777` states the special bits explicitly and clears them. The three bits themselves: setuid on an executable runs it as the file's owner, setgid on a directory makes new files inherit the group, and the sticky bit on a directory lets only an owner delete their own file, which is why /tmp is 1777."
      ], warn: "777 is not a fix. It lets every account on the machine rewrite a script that a service or root may later run. A directory several people must write to wants setgid — `chmod 2775 dir` — so new files inherit its group, and the group is the one thing you then have to get right." },

      { h: "Ownership: chown, chgrp and root", code: {
        lines: [
          "id                                   # uid=1000 gid=1000 groups=1000",
          "chown root:root d/a.txt             # chown: invalid user: 'root:root'   exit 1",
          "chown 1000:1000 d/a.txt             # exit 0 — giving a file to yourself",
          "stat -c '%U %G %n' d/a.txt          # UNKNOWN UNKNOWN d/a.txt",
          "",
          "# on a normal host, as a normal user:",
          "# chown other:other file -> chown: changing ownership: Operation not permitted",
          "# sudo chown -R app:app /srv/app    # root may, and only root may"
        ]
      }, after: [
        "Ownership changes are the kernel's to allow: a normal user may not give a file to another user, and `sudo` is the usual answer. `chgrp` is the exception — a file can be given to a group you belong to. `chmod` never changes an owner, and a file whose owner shows as UNKNOWN in `stat` is one whose uid has no entry in the passwd file, which is what a container built on a host uid looks like from inside."
      ] },

      { h: "Processes: ps, kill, and /proc when ps is missing", table: {
        head: ["Command", "Gives you", "Note"],
        rows: [
          ["<code>ps aux</code>", "every process, user-oriented columns", "reference: procps-ng; BSD syntax, the columns are %CPU %MEM VSZ RSS STAT"],
          ["<code>ps -ef</code>", "every process, full command line, PPID", "reference: procps-ng; the POSIX-flavoured form, easier to grep for a parent"],
          ["<code>ps -o pid,ppid,stat,etime,cmd -p PID</code>", "exactly the columns you asked for", "reference: procps-ng"],
          ["<code>kill PID</code>", "SIGTERM, signal 15", "measured: the sleep exited with the default signal"],
          ["<code>kill -9 PID</code>", "SIGKILL, signal 9", "uncatchable — no cleanup, no flush, no handler"],
          ["<code>kill -0 PID</code>", "nothing, only a status", "measured: 0 while the process lived and 1 after it was gone"]
        ]
      }, code: {
        lines: [
          "sleep 30 & P=$!",
          "kill -0 $P && echo alive        # alive 50",
          "kill -TERM $P",
          "kill -0 $P 2>/dev/null || echo gone   # gone",
          "",
          "head -3 /proc/$$/status",
          "# Name:   sh",
          "# Umask:  0022",
          "# State:  S (sleeping)",
          "tr '\\0' ' ' < /proc/$$/cmdline   # the command line, NUL-separated on disk",
          "ulimit -n                       # 1024   open file descriptors, this shell"
        ]
      }, after: [
        "`ps` was not installed in the container this page was written on, so the three `ps` rows come from the procps-ng documentation and the rest was run. When `ps` is missing, `/proc/PID/status` and `/proc/PID/cmdline` carry the same facts, measured above: the process name, the umask, the state letter and the full command line with its arguments separated by NUL bytes. The STAT letter is the one to learn: R running, S sleeping, D uninterruptible sleep (usually disk), Z zombie, T stopped."
      ], note: "`kill` takes a signal name or a number, and `kill -l` lists them. A process that ignores SIGTERM is usually one whose main thread is blocked in a way it never handles; SIGKILL ends it but leaves its temporary files, its lock and its half-written output where they were. Send SIGTERM first and wait, which is what `systemctl stop` and `docker stop` do for you." },

      { h: "Ports: ss and lsof", code: {
        lines: [
          "ss -tuln",
          "Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port",
          "tcp   LISTEN 0      0          127.0.0.1:37937      0.0.0.0:*",
          "tcp   LISTEN 0      0          127.0.0.1:42699      0.0.0.0:*",
          "",
          "ss -tlnp | grep 8099        # who owns the port, when you may see it",
          "# lsof -i :8099             # the same question, lsof not installed here"
        ]
      }, after: [
        "`-t` tcp, `-u` udp, `-l` listening, `-n` numeric ports and addresses, `-p` processes — the last one shows other users' processes only as root. The container this was measured in printed `Cannot open netlink socket: Protocol not supported` twice before the table because the sandbox hides part of netlink; the rows that follow are still real. `lsof` answers three more questions when it is there: `lsof -i :8080` for a port, `lsof -p PID` for a process's open files, and `lsof +L1` for the deleted files a process still holds open — the usual reason a disk is full and `du` cannot find the file."
      ] },

      { h: "Disk: df, du, and the number that disagrees", code: {
        lines: [
          "df -h /                 # Filesystem Size Used Avail Use% Mounted on",
          "                        # tmpfs       1.0M 4.0K 1020K   1% /",
          "df -i /                 # inodes: 502974 total, 17 used, 502957 free",
          "",
          "du -sh d                # 16K   the blocks the files occupy",
          "du -sh --apparent-size d # 6    the bytes the files say they hold",
          "du -h --max-depth=1 d | sort -h",
          "# 8.0K  d/sub",
          "# 16K   d"
        ]
      }, after: [
        "`df` asks the filesystem and `du` walks the directory tree, so a deleted file that a process still holds open occupies blocks `df` counts and `du` cannot see; `lsof +L1` is how it is found. The 16K against 6 bytes is the block size: a 3-byte file still takes a 4K block, and `--apparent-size` reports the number `ls -l` shows. `du -x` stays on one filesystem, which is what you want when a mount point sits inside the directory you are measuring."
      ] },

      { h: "tar: with and without a leading path", code: {
        lines: [
          "tar -czf d.tgz d            # 176 bytes, gzip",
          "tar -cf d.tar d             # 10240 bytes — block padding, not the content",
          "tar -tzf d.tgz             # list: d/  d/sub/  d/sub/b.txt  d/a.txt",
          "mkdir x && tar -xzf d.tgz -C x      # x/d/sub/b.txt  x/d/a.txt",
          "tar -czf flat.tgz -C d .            # ./  ./sub/  ./sub/b.txt  ./a.txt",
          "tar -xzf d.tgz -C y --strip-components=1   # y/sub/b.txt  y/a.txt",
          "tar -xzf d.tgz -C z ./d/sub/b.txt   # one member, by its exact name"
        ]
      }, after: [
        "`-C` changes directory before working, so `tar -czf flat.tgz -C d .` writes an archive with no `d/` prefix — the difference between unpacking into the current directory and unpacking into a new one. `--strip-components=1` drops the first path element on extract, which is how a release tarball lands without its version directory. `-z` gzip, `-j` bzip2, `-J` xz, `-p` keep permissions, `-v` list as it goes; a plain `-cf` is 10240 bytes for six bytes of content because tar works in 512-byte blocks and pads the last record."
      ] },

      { h: "systemd: status, logs, and the reload everybody forgets", code: {
        lines: [
          "systemctl status app.service",
          "systemctl restart app.service",
          "systemctl enable --now app.service      # enable at boot and start now",
          "systemctl disable --now app.service",
          "",
          "systemctl daemon-reload                 # after editing a unit file",
          "systemctl --failed                      # everything that is not running",
          "",
          "journalctl -u app.service -f",
          "journalctl -u app.service --since \"10 min ago\"",
          "journalctl -u app.service -p err -n 50"
        ]
      }, after: [
        "systemd was not running in the container this page was written in — `systemctl` is not installed — so this section is read from the systemd reference rather than run. What the reference is clear about: a local unit lives in `/etc/systemd/system/`, `enable` writes a symlink into the wants directory while `start` runs the process now, and an edited unit is not picked up until `daemon-reload`. `journalctl -u` is where a failed start explains itself, and `status` shows the last few lines of that same journal plus the exit code."
      ], note: "`Restart=on-failure` with `RestartSec=` is what turns a crash into a loop, and a loop is visible in `systemctl status` as a climbing restart counter. `Type=simple` is the default and assumes the process stays in the foreground; a program that forks has to be `Type=forking` or systemd thinks it exited immediately." }
    ],
    faq: [
      { q: "What is the difference between chmod 755 and chmod 644?", a: "755 is owner read-write-execute, group and other read-execute; 644 is owner read-write, everyone else read only. A file gets 644 because it only needs to be read; a directory gets 755 because entering it needs the x bit, and so does a script. Measured here: chmod 444 on a directory still allowed ls and refused cat of a file inside it, which is the x bit doing its job." },
      { q: "Why did chmod 1777 give 3777?", a: "Because a four-digit mode sets the bits it names and leaves the other special bits alone. On a directory that was already setgid, chmod 1777 added the sticky bit and kept setgid, so stat printed 3777; chmod 0777 printed 2777 for the same reason. Use chmod g-s to clear setgid, or the five-digit 00777, which states every bit including the special ones." },
      { q: "Why does df say the disk is full when du finds nothing?", a: "A deleted file that a running process still holds open keeps its blocks, and df counts blocks while du walks names — the file has no name. lsof +L1 lists exactly those files; restart the process that holds them, or truncate the file through /proc/PID/fd/N. Inodes are the other cause: df -i shows a filesystem with free space and no inodes left, which happens with millions of tiny files." },
      { q: "How do I see why a service failed to start?", a: "systemctl status app.service first: it prints the unit state, the last log lines and the exit code, and for a start that failed it names the error. journalctl -u app.service -p err -n 50 gives the error lines alone, and journalctl -u app.service --since \"10 min ago\" covers a restart you just did. This section is read from the systemd reference, not run: systemctl is not installed in the container this page was measured in." },
      { q: "What does kill -9 actually do?", a: "It sends SIGKILL, which the kernel acts on without asking the process, so no handler, no cleanup and no flush runs: measured here, SIGTERM ended the sleep and the process was gone. That is right for a process stuck in an uninterruptible loop and wrong for a database, which needs to write its files first. Send the default SIGTERM, wait, and reach for -9 only after that." }
    ],
    links: [
      { h: "/dev/uuid-hash.html", t: "UUID and hash generator", d: "What `sha256sum` prints and what a hash proves — the check before a tarball is unpacked as root." },
      { h: "/dev/diff-checker.html", t: "Diff Checker", d: "Two unit files or two configs line by line, when the only difference is a line that systemd did not reload." },
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "The Bash cheat sheet", d: "The same shell one level up: pipes, redirection, quoting and the read loop that keeps its variable." }
    ]
  }
];

module.exports = { PAGES3 };
