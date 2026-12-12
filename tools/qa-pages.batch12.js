#!/usr/bin/env node
/* =====================================================================
   Batch 12 (2026-12-12): answers one to five of the ten that take /qa/
   from one hundred and twenty to one hundred and thirty.

   Every number on these pages was produced in the container that builds
   this site on 2026-12-12 — Node v22.14.0, CPython 3.12.16 with SQLite
   3.46.1, bash 5.2.37, git 2.47.3, curl 8.14.1 — and not copied from a
   thread. Three of the plan's ten suggestions already had a page (the
   event-loop order, the 304/ETag pair, and the hash a rebase rewrites),
   so they were replaced by the require cache, Expect: 100-continue and
   git stash; the structuredClone half of the freeze suggestion was
   dropped because answer 73 already covers it.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "javascript-object-freeze-shallow-nested",
    group: "developer",
    date: "2026-12-12",
    tag: "JavaScript · objects",
    question: "Does Object.freeze() stop a nested object from changing?",
    shortQ: "freeze() locks one object, and the objects inside it stay open",
    title: "Object.freeze() Is Shallow: Why a Nested Object Still Changes | AutoCat",
    desc: "Object.freeze() locks the object it is given, not the objects inside it: a nested pool changed from 5 to 99 and a child array took a push. What freeze, seal and preventExtensions block, measured.",
    keywords: "object.freeze shallow, deep freeze javascript, object.freeze nested object, object.seal vs freeze, object.preventextensions, frozen array push, object.isfrozen nested, deepfreeze function, javascript immutable config",
    lede: "The freeze worked and the configuration still changed. <code>Object.freeze()</code> makes one object non-extensible and its own properties non-writable; every object that object refers to is untouched, with its own extensibility and its own writable properties exactly as before. So a frozen config whose <code>db</code> is an object still has a writable <code>db.pool</code>, and a frozen object whose <code>list</code> is an array still has an array you can push into. Nothing warns you, because nothing went wrong: that is what the operation promises.",
    short: [
      { b: "freeze() is one plane deep.", t: "<code>Object.freeze({ db: { pool: 5 } })</code> reported <code>isFrozen</code> true at the top and <code>false</code> on <code>db</code>, and <code>db.pool = 99</code> went through and read back 99." },
      { b: "A frozen object's child array is not frozen.", t: "<code>Object.freeze({ list: [1, 2] })</code> followed by <code>list.push(3)</code> left <code>[1, 2, 3]</code> with no error, in strict mode." },
      { b: "The object itself refuses, loudly or silently.", t: "A write to a frozen own property throws <code>TypeError</code> in strict mode and is dropped without a word in sloppy mode, so <code>Object.isFrozen</code> is the only check worth trusting." }
    ],
    blocks: [
      {
        h: "The measurement, in strict mode",
        p: [
          "Node v22.14.0, a file with <code>\"use strict\"</code> at the top, and the object a reader would actually write — a config with a nested object and an array:"
        ],
        code: {
          lines: [
            "\"use strict\";",
            "const cfg = Object.freeze({ host: \"a\", db: { pool: 5 }, list: [1, 2] });",
            "Object.isFrozen(cfg)          // true",
            "Object.isFrozen(cfg.db)       // false",
            "cfg.host = \"b\";               // TypeError: Cannot assign to read only property 'host'",
            "cfg.db.pool = 99;             // no error at all",
            "cfg.db.pool                   // 99",
            "cfg.list.push(3);             // no error; cfg.list is [1, 2, 3]",
            "Object.assign(cfg, { host: \"c\" });// TypeError",
            "cfg.host                      // still \"a\""
          ]
        },
        p: [
          "The same file then froze an array directly, and the difference is worth seeing side by side with the child array above:"
        ],
        code: {
          lines: [
            "const a = Object.freeze([1, 2]);",
            "a.push(3);      // TypeError: Cannot add property 2, object is not extensible",
            "a[0] = 9;       // TypeError: Cannot assign to read only property '0'",
            "a               // [1, 2]"
          ]
        },
        note: "The child array in the first block was pushable and the array in the second was not, and the only difference is which object <code>Object.freeze()</code> was handed. Freezing a container does not freeze what it contains."
      },
      {
        h: "What freeze, seal and preventExtensions each block",
        p: [
          "Three modes, one object each, every operation attempted in sloppy mode so the silent answer is visible rather than the exception:"
        ],
        table: {
          head: ["Mode", "Write an existing property", "Delete an existing property", "Add a new property"],
          rows: [
            ["<code>Object.freeze</code>", "refused, value stayed 1", "<code>delete</code> returned false", "silently refused"],
            ["<code>Object.seal</code>", "allowed, value became 2", "<code>delete</code> returned false", "silently refused"],
            ["<code>Object.preventExtensions</code>", "allowed, value became 2", "deleted", "silently refused"]
          ]
        },
        p: [
          "In strict mode every one of those refusals is a <code>TypeError</code> instead. The row that catches people is the first: freeze is the only mode that also makes existing properties non-writable, and it is the only one that would have stopped a typo like <code>cfg.host = \"b\"</code>.",
          "<code>Object.defineProperty</code> on a frozen object threw <code>TypeError: Cannot define property x, object is not extensible</code>, and a <code>delete</code> in sloppy mode returned false and left the property in place."
        ],
      },
      {
        h: "What freeze does not reach, besides nested objects",
        p: [
          "Three more surfaces survive a freeze, and each one is a real way for a frozen value to change:"
        ],
        ul: [
          "<b>The prototype.</b> A frozen object created with <code>Object.create(proto)</code> still reads through an unfrozen prototype: changing <code>proto.x</code> from 1 to 2 made the frozen object's <code>x</code> read 2.",
          "<b>The contents of a Map or a Set.</b> Freezing an object that holds a <code>Map</code> leaves the map's own internal state writable: <code>map.set(\"k2\", 2)</code> took the size from 1 to 2.",
          "<b>Getters.</b> A frozen accessor still runs on every read. <code>Object.freeze({ get now() { return Date.now(); } })</code> answered a fresh number each time, because freeze makes the accessor non-configurable, not constant."
        ],
        p: [
          "A frozen object is also not a private one. Anyone holding the original reference to <code>cfg.db</code> can still write to it; freeze removed the writes that go through <code>cfg</code>, not the ones that go through <code>cfg.db</code>."
        ],
      },
      {
        h: "A deep freeze that walks the tree",
        p: [
          "The usual fix is a small recursive walk, and it does what the name says when the object is a plain tree of objects and arrays:"
        ],
        code: {
          lines: [
            "function deepFreeze(o) {",
            "  for (const v of Object.values(o)) {",
            "    if (v && typeof v === \"object\" && !Object.isFrozen(v)) deepFreeze(v);",
            "  }",
            "  return Object.freeze(o);",
            "}",
            "const cfg = deepFreeze({ db: { pool: 5 }, list: [1, [2]] });",
            "Object.isFrozen(cfg.db);     // true",
            "Object.isFrozen(cfg.list[1]);// true",
            "cfg.db.pool = 99;            // TypeError: Cannot assign to read only property 'pool'",
            "cfg.list[1].push(3);         // TypeError: Cannot add property 1"
          ]
        },
        note: "The walk has no cycle guard and no Map or Set handling: a config with a back-reference recurses until the stack ends, and a <code>Map</code> inside it stays mutable because <code>Object.isFrozen(map)</code> is true the moment the map object itself is frozen, before any entry was touched."
      },
      {
        h: "Where to put it, and what it does not buy",
        p: [
          "The useful place for a freeze is the boundary where data stops being input: after <code>JSON.parse</code> of a config file, after defaults are merged, before the object is handed to code that may not own it. In that position the shallow freeze already catches the common bug, because the common bug is a typo on a top-level key.",
          "What it does not buy is safety from code that holds a reference to a child, memory protection of any kind, or a guarantee that the values are the ones you expect. A frozen object is a promise about property writes; it is not a constant, and it is not a security boundary."
        ],
      }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "The JSON formatter", d: "Paste a config, read its shape, then freeze what you parsed — the page runs in your tab and nothing is uploaded." },
      { h: "/cheatsheets/typescript-cheat-sheet.html", t: "The TypeScript cheat sheet", d: "The <code>readonly</code> modifier and <code>Readonly&lt;T&gt;</code>, which are also one level deep, beside <code>as const</code>." }
    ],
    faq: [
      { q: "Does Object.freeze make a JavaScript object immutable?", a: "No. It makes that one object non-extensible and its own data properties non-writable and non-configurable. Nested objects, arrays, Maps, Sets and prototypes are untouched, and this run changed a nested <code>pool</code> from 5 to 99 on a frozen object with no error." },
      { q: "Why did my frozen array still accept push()?", a: "Because the array you pushed into was not the array you froze. Freezing a parent object freezes the parent only: <code>Object.freeze({ list: [1, 2] })</code> left <code>list</code> writable and push returned <code>[1, 2, 3]</code>. Freeze the array itself and push throws <code>TypeError: Cannot add property 2, object is not extensible</code>." },
      { q: "Why is nothing thrown when I assign to a frozen property?", a: "Because the code is in sloppy mode. Assigning to a non-writable property throws <code>TypeError</code> in strict mode and fails silently otherwise; a module or a class body is strict, a plain script is not. <code>Object.isFrozen</code> answers the question either way." },
      { q: "Is a deep freeze expensive?", a: "It is one pass over the object graph, so it costs what reading every value costs — nothing next to the I/O that produced the object. The cost to watch for is structural: the walk in this answer has no cycle check and skips Maps and Sets, so a graph with a back-reference needs a <code>WeakSet</code> of visited objects before it recurses." },
      { q: "Does Object.seal or preventExtensions help here?", a: "Not for this problem. Seal keeps existing properties writable, so a typo on an existing key still lands; preventExtensions only blocks new keys, so both writes and deletes went through. Only freeze stops a write to an existing property, which is the failure people are trying to prevent." },
      { q: "What is the shortest correct check?", a: "<code>Object.isFrozen(x)</code> for the object itself, and for a tree, one flag collected while freezing: <code>Object.isFrozen(cfg.db)</code> is false on a frozen parent, which is the fact that explains every surprise on this page." }
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "node-require-cache-module-reload",
    group: "developer",
    date: "2026-12-12",
    tag: "Node.js · modules",
    question: "Why does editing a required module change nothing until I restart Node?",
    shortQ: "require() reads a file once and hands out the same exports forever",
    title: "Why require() Keeps the Old Module Until You Restart Node | AutoCat",
    desc: "Node caches a module by its resolved filename for the life of the process: two require() calls returned the same object, and deleting require.cache was the only thing that re-read the file. Measured.",
    keywords: "node require cache, module not reloading, delete require.cache, require cache hot reload, esm import cache, import query string cache bust, node module singleton, require returns same object",
    lede: "The edit is on disk and the process is still running the version it read at startup. That is not a watcher failing: <code>require()</code> resolves a filename, checks a cache, and on a hit returns the same <code>module.exports</code> object it built the first time. A module is therefore a singleton for the life of the process, its top-level code runs once, and any state it keeps in a variable is shared by every file that requires it.",
    short: [
      { b: "One file, one object.", t: "Two <code>require(\"./config\")</code> calls returned the same object (<code>a === b</code> was true), so a write through one was visible through the other: <code>b.pool</code> became 99." },
      { b: "The key is the resolved filename.", t: "<code>require.cache</code> held one entry per file with the keys <code>id, path, exports, filename, loaded, children, paths</code>, and editing the file on disk changes none of them." },
      { b: "Deleting the entry forces a re-read.", t: "<code>delete require.cache[require.resolve(\"./config\")]</code> then <code>require(\"./config\")</code> returned a different object with the file's original <code>pool: 5</code>." }
    ],
    blocks: [
      {
        h: "The two requires and the identity between them",
        p: [
          "Node v22.14.0, a directory with <code>config.js</code> exporting an object with a <code>pool</code> key, and a main file that requires it twice:"
        ],
        code: {
          lines: [
            "const a = require(\"./config\");",
            "const b = require(\"./config\");",
            "a === b            // true",
            "a.pool = 99;",
            "b.pool             // 99",
            "Object.keys(require.cache).filter(k => k.includes(\"/req/\"))",
            "                   // [ '.../req/main.js', '.../req/config.js' ]"
          ]
        },
        p: [
          "A counter module shows the same thing from the other side — the state in its closure is one instance, not two:"
        ],
        code: {
          lines: [
            "// counter.js",
            "let n = 0;",
            "module.exports = { inc: () => ++n, get: () => n };",
            "// main.js",
            "require(\"./counter\").inc();   // 1",
            "require(\"./counter\").inc();   // 2"
          ]
        },
        note: "This is the mechanism behind every accidental singleton: a database pool, a logger, a rate limiter or a config object created at the top of a module is created once per process, whatever the number of files that require it."
      },
      {
        h: "What a cache entry actually holds",
        p: [
          "The entry is a plain object, and reading it is the fastest way to see why an edit cannot take effect:"
        ],
        code: {
          lines: [
            "const p = require.resolve(\"./config\");",
            "Object.keys(require.cache[p])",
            "// [ 'id', 'path', 'exports', 'filename', 'loaded', 'children', 'paths' ]",
            "require.cache[p].loaded      // true",
            "require.cache[p].filename   // '/…/req/config.js'"
          ]
        },
        p: [
          "The <code>exports</code> field is the object every later <code>require</code> receives. Nothing in the entry refers to the file's modification time, its size or its contents, so there is no comparison for Node to make: a hit is a hit.",
          "A JSON file is cached the same way — <code>require(\"./data.json\") === require(\"./data.json\")</code> was true — which is why editing a JSON config and calling <code>require</code> again returns the old values."
        ],
      },
      {
        h: "Reloading by hand, and what it costs",
        p: [
          "Deleting the entry and requiring again re-reads the file. The scope of the deletion is what decides whether that works:"
        ],
        code: {
          lines: [
            "function fresh(p) {",
            "  const resolved = require.resolve(p);",
            "  delete require.cache[resolved];",
            "  return require(resolved);",
            "}",
            "fresh(\"./config\").pool   // 5, the value on disk"
          ]
        },
        ul: [
          "<b>Children stay cached.</b> Deleting only the parent leaves every module it required in place, so a reload picks up the parent's new code and the old children underneath it.",
          "<b>Old instances keep running.</b> Anything that already holds the previous <code>exports</code> object — a callback, a closure, an event listener — keeps its reference; the new object is a second instance, not a replacement.",
          "<b>Memory is not freed at deletion.</b> The module's objects become garbage only when nothing references them, which a long-lived listener usually prevents."
        ],
        note: "For a development loop the honest options are a supervisor that restarts the process (<code>node --watch</code>, nodemon, systemd) or a cache-busting loader; a hand-rolled <code>delete require.cache</code> is a tool for a single known module, not a hot-reload system."
      },
      {
        h: "ES modules cache by URL, not by file",
        p: [
          "The same rule with a different key. <code>import()</code> twice with the same specifier resolved to the same namespace object, and a query string made a second instance in Node v22.14.0:"
        ],
        code: {
          lines: [
            "const e1 = await import(\"./mod.mjs\");",
            "const e2 = await import(\"./mod.mjs\");",
            "const e3 = await import(\"./mod.mjs?v=2\");",
            "e1 === e2   // true",
            "e1 === e3   // false",
            "e1.n        // 0.7261797891555442",
            "e3.n        // 0.2142457197067451",
            "const e4 = await import(\"./mod.mjs\");",
            "e4 === e1   // true — the query did not replace the first instance"
          ]
        },
        p: [
          "A CommonJS file imported from an ES module is a different case, and the measurement is the reassuring one: the default export of <code>import(\"./dual.cjs\")</code> was the very object <code>require</code> had built, so a counter incremented through require twice read 2 and the next increment through the import made it 3."
        ],
      },
      {
        h: "Four fixes, in the order to try them",
        p: [
          "The choice is about what has to change, not about how clever the reload is:"
        ],
        ol: [
          "<b>Restart the process.</b> It is the only fix with no partial state: <code>node --watch app.js</code> restarts on a file change, and in production the supervisor does it. Every module, child and listener is new.",
          "<b>Read the file at startup, not at require time.</b> If the value must change without a deploy, read it where it is used (<code>fs.readFile</code> per request, an environment variable read per call) instead of freezing it into a module-level constant.",
          "<b>Delete the one entry you need.</b> For a plugin directory or a script a human edited, <code>delete require.cache[require.resolve(p)]</code> before the next require is explicit and contained — and it is worth logging, because the second instance is invisible in a stack trace.",
          "<b>Make the state explicit.</b> If two files must share a counter, pass it or store it in one module both import; if they must not, keep the state in the function. A module-level <code>let</code> is process-wide whether or not the author meant it."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "The cache cannot tell you which file is stale. <code>require.cache</code> is keyed by filename and holds no timestamps, so the only comparison available is against your own record of when the process started; <code>process.uptime()</code> is the number to print when a deploy is being questioned.",
          "And a reload does not undo the module's effects. A module that opened a socket, registered a signal handler or started a timer at require time ran that code once, and a second instance runs it again: the file is reloaded, the side effects are duplicated."
        ],
      }
    ],
    links: [
      { h: "/errors/module-not-found-cant-resolve.html", t: "Cannot find module", d: "The other half of the module loader: the resolution that fails before the cache is ever consulted." },
      { h: "/errors/err-module-not-found-esm.html", t: "ERR_MODULE_NOT_FOUND in ESM", d: "Why an ES import of the same path can fail where require succeeded — the extension and package rules." }
    ],
    faq: [
      { q: "Why does require() return the same object every time?", a: "Because Node caches the module's <code>exports</code> object under its resolved filename for the life of the process. Two requires in this run were the same object, so a mutation through one was visible through the other and the file was read once." },
      { q: "How do I reload a module without restarting Node?", a: "<code>delete require.cache[require.resolve(\"./config\")]</code>, then require it again — that returned a new object with the value on disk. The children of that module stay cached, old references keep the old object, and the module's top-level side effects run a second time." },
      { q: "Does import() have the same cache?", a: "Yes, keyed by URL instead of filename. Two imports of the same specifier returned the same namespace; <code>import(\"./mod.mjs?v=2\")</code> built a second instance, and a later plain import still returned the first one." },
      { q: "Why did editing a JSON config not take effect?", a: "A JSON file is a module to the loader and is cached the same way: <code>require(\"./data.json\") === require(\"./data.json\")</code> was true. Either delete its cache entry or read it with <code>fs.readFile</code> and <code>JSON.parse</code> at the point of use." },
      { q: "Is the cache why my test sees another test's state?", a: "Often, yes. A module-level variable set in one test file is the same variable in the next file in the same process, which is why test runners isolate by process or reset modules between files. The cache is per process, and so is the state it holds." },
      { q: "Can I see what is cached?", a: "<code>Object.keys(require.cache)</code> lists every resolved filename loaded so far, three entries in this measurement's small run. It is per require context, so a module loaded inside a worker has its own cache." }
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "python-shallow-copy-nested-list",
    group: "developer",
    date: "2026-12-12",
    tag: "Python · lists",
    question: "Why does a copied Python list of lists still change when I edit the copy?",
    shortQ: "a[:], list(a) and copy.copy all share the inner lists",
    title: "Shallow Copy vs deepcopy: Why a List of Lists Still Changes | AutoCat",
    desc: "a[:], list(a) and copy.copy build a new outer list and reuse the same inner ones, so b[0].append(99) changed a[0] too. deepcopy cost 410x the time on 100,000 rows. Measured on CPython 3.12.16.",
    keywords: "python shallow copy list, copy.deepcopy nested list, list slice copy, copy.copy vs deepcopy, python list of lists copy, python [[0]*n]*n, shallow copy performance, python copy module",
    lede: "Three different spellings of \"copy\" produce the same shallow result, and the object that bites you is the one inside. <code>a[:]</code>, <code>list(a)</code> and <code>copy.copy(a)</code> each allocate a new outer list and then copy the <b>references</b> it holds; the inner lists are the same objects in both. Edit one through the copy and the original changes, because there was only ever one inner list.",
    short: [
      { b: "Every shallow copy shares the same inner objects.", t: "<code>a[:]</code>, <code>list(a)</code> and <code>copy.copy(a)</code> each gave a new outer list whose <code>[0]</code> was the same object as <code>a[0]</code> — <code>x[0] is a[0]</code> true, identical <code>id</code>." },
      { b: "Editing a shared child edits the original.", t: "<code>b[0].append(99)</code> made <code>a[0]</code> read <code>[1, 2, 99]</code> in all three shallow copies at once, while <code>copy.deepcopy</code> alone kept <code>[1, 2]</code>." },
      { b: "deepcopy pays for that separation.", t: "On a list of 100,000 one-element lists, 100 deepcopies took 10.07 s against 0.025 s for 100 slices — about 410 times the time." }
    ],
    blocks: [
      {
        h: "Four spellings of copy, one measurement",
        p: [
          "CPython 3.12.16, <code>a = [[1,2],[3,4]]</code>, and the identity of the outer list and of its first element printed for each spelling:"
        ],
        code: {
          lines: [
            "import copy",
            "a = [[1,2],[3,4]]",
            "b, c, d, e = a[:], list(a), copy.copy(a), copy.deepcopy(a)",
            "(b is a, b[0] is a[0])   # (False, True)",
            "(c is a, c[0] is a[0])   # (False, True)",
            "(d is a, d[0] is a[0])   # (False, True)",
            "(e is a, e[0] is a[0])   # (False, False)",
            "b[0].append(99)",
            "a[0]                     # [1, 2, 99]",
            "c[0], d[0]               # [1, 2, 99] [1, 2, 99]",
            "e[0]                     # [1, 2]"
          ]
        },
        table: {
          head: ["Spelling", "New outer list", "Inner objects shared", "Cheapest way to say it"],
          rows: [
            ["<code>a[:]</code>", "yes", "yes", "a slice, one C-level copy of the pointer array"],
            ["<code>list(a)</code>", "yes", "yes", "the list constructor over an iterable"],
            ["<code>copy.copy(a)</code>", "yes", "yes", "<code>a.__copy__</code> or the default reduce protocol"],
            ["<code>copy.deepcopy(a)</code>", "yes", "no", "one new object per object, memoised for cycles"]
          ]
        },
        p: [
          "Rebinding is not the same as mutating, which is why the three shallow copies look correct in a quick test: <code>a[0] = [\"x\"]</code> changes only the original's slot, and <code>b[0]</code> still reads <code>[1, 2, 99]</code>. The bug needs a write that goes <i>through</i> the shared child."
        ],
      },
      {
        h: "The same trap in a dict, and the one-line version",
        p: [
          "A dict copied with <code>dict(cfg)</code> shares its nested values in exactly the same way:"
        ],
        code: {
          lines: [
            "cfg = {\"db\": {\"pool\": 5}, \"tags\": [\"a\"]}",
            "sh = dict(cfg)",
            "sh[\"db\"][\"pool\"] = 99",
            "cfg[\"db\"][\"pool\"]      # 99",
            "sh[\"tags\"].append(\"b\")  # cfg[\"tags\"] is ['a', 'b']",
            "dp = copy.deepcopy(cfg); dp[\"tags\"].append(\"c\")",
            "cfg[\"tags\"]             # ['a', 'b'] — the deepcopy did not touch it"
          ]
        },
        p: [
          "And the shortest way to create the problem is a multiplied list, which repeats the same inner object rather than building new ones:"
        ],
        code: {
          lines: [
            "grid = [[0] * 3] * 2",
            "grid[0][0] = 1",
            "grid          # [[1, 0, 0], [1, 0, 0]] — two rows, one list"
          ]
        },
        note: "The fix is a comprehension: <code>[[0] * 3 for _ in range(2)]</code> builds a row per iteration, which is the difference between two rows and one row with two names."
      },
      {
        h: "What deepcopy costs, measured",
        p: [
          "The price of the separation is one object allocation per object, plus a memo dictionary so a cycle is copied once. On a 100,000-row table it is not small:"
        ],
        table: {
          head: ["Operation on a 100,000-row list of lists", "100 repetitions"],
          rows: [
            ["<code>big[:]</code>", "0.0246 s"],
            ["<code>copy.deepcopy(big)</code>", "10.0665 s"],
            ["ratio", "about 410x"]
          ]
        },
        p: [
          "That ratio is why the answer to \"should I deepcopy\" is a question about ownership: if the copy is going to be mutated, deepcopy is the tool and the cost is the price of correctness; if the copy is only going to have its outer order changed (<code>sorted</code>, <code>reversed</code>, insert, pop), a shallow copy is not just cheaper but sufficient, because the inner objects are read-only in that flow."
        ],
      },
      {
        h: "When a shallow copy is the right answer",
        p: [
          "A copy that is never written through is a shallow copy done properly:"
        ],
        ul: [
          "<b>Sorting or filtering.</b> <code>sorted(rows, key=...)</code> and <code>[r for r in rows if r[0]]</code> build new outer lists and never modify a row, so sharing rows is safe and instant.",
          "<b>Passing a collection that must not be appended to.</b> A function that takes <code>list(items)</code> and only pops or iterates cannot change the caller's list length; it can still mutate an item, which is the part to state in a docstring.",
          "<b>Snapshots of scalars.</b> A list of strings, ints or tuples has no mutable children — tuples are immutable and small ints and strings are shared by design — so a slice <i>is</i> a full copy of everything that can change."
        ],
      },
      {
        h: "Copying your own objects",
        p: [
          "For a class, <code>copy.copy</code> and <code>copy.deepcopy</code> differ exactly as they do for a list: copy builds a new instance with the same attribute references, deepcopy recurses into the attributes. Both can be overridden, and a class that holds a lock, a socket or a file handle usually has to:"
        ],
        code: {
          lines: [
            "class P:",
            "    def __init__(self): self.x = [1]",
            "p = P(); q = copy.copy(p)",
            "p.x is q.x      # True — the list is shared",
            "r = copy.deepcopy(p)",
            "p.x is r.x      # False"
          ]
        },
        warn: "deepcopy of an object that cannot be rebuilt from its state — an open file, a thread lock, a database connection — either fails or produces a broken twin. Define <code>__deepcopy__</code> and decide what the copy means, rather than leaving it to the default protocol."
      }
    ],
    links: [
      { h: "/cheatsheets/python-cheat-sheet.html", t: "The Python cheat sheet", d: "Slicing, comprehensions and the copy module on one page to keep beside a REPL." },
      { h: "/qa/python-mutable-default-argument.html", t: "The default argument that is shared", d: "The same aliasing bug at a function signature, where the default is one object for the life of the process." }
    ],
    faq: [
      { q: "Why does my copied list change when I edit the copy?", a: "Because the copy shares its elements. <code>a[:]</code>, <code>list(a)</code> and <code>copy.copy(a)</code> build a new outer list of the same inner references, so appending to <code>b[0]</code> appends to <code>a[0]</code> — measured as <code>[1, 2, 99]</code> in the original and in every shallow copy." },
      { q: "Is list(a) different from a[:]?", a: "In effect, no: both produce a new outer list with the same elements, and both are shallow. They differ in how they get there — a slice copies the pointer array directly, the constructor iterates — and neither recurses into the elements." },
      { q: "How deep does deepcopy go?", a: "To every object it can rebuild: lists, dicts, sets, tuples and user objects are recreated, and a memo dictionary makes a cycle come back as a cycle rather than a recursion error. Objects it cannot rebuild by state — a file, a lock — raise or copy badly, which is when <code>__deepcopy__</code> is needed." },
      { q: "Why is [[0]*3]*2 wrong for a grid?", a: "Because the multiplication repeats a reference to one row. The result is two names for the same list: writing <code>grid[0][0] = 1</code> made both rows read <code>[1, 0, 0]</code>. <code>[[0] * 3 for _ in range(2)]</code> builds a row per iteration." },
      { q: "Is deepcopy always the safe choice?", a: "It is the safe choice for a copy that will be mutated, and an expensive one otherwise: 10.07 s against 0.025 s for 100 repetitions over 100,000 rows here. If the copy is only reordered, filtered or read, a shallow copy is both sufficient and roughly 400 times cheaper." },
      { q: "Does deepcopy handle a datetime or a small int?", a: "It returns an equal value, not necessarily the identical object: a <code>datetime.date</code> came back from <code>deepcopy</code> as a new but equal object, while <code>copy.copy</code> of an int hands back the same int because ints are immutable and nothing can be written through them." }
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "bash-empty-array-set-u-quoting",
    group: "developer",
    date: "2026-12-12",
    tag: "Bash · arrays",
    question: "Why does an empty array under set -u print one blank line and still fail on ${arr[0]}?",
    shortQ: "An empty array is not an error, but one element of it is",
    title: "Empty Bash Array Under set -u: ${arr[@]} and ${arr[0]} | AutoCat",
    desc: "bash 5.2.37 with set -u and arr=() expands \"${arr[@]}\" cleanly, prints one blank line from printf and then exits 1 on ${arr[0]}. The measured output, and the forms that stay safe.",
    keywords: "bash empty array set -u, unbound variable array, ${arr[@]} empty, set -u bash 5, printf one blank line empty array, bash array default value, shell set -u arrays, dash array syntax",
    lede: "Four separate behaviours hide behind one empty array, and only one of them is an error. Under <code>set -u</code>, bash 5.2.37 expands <code>\"${arr[@]}\"</code> on an empty array without complaint, reports its length as 0, and lets a <code>for</code> loop over it run zero times — and then exits the script with status 1 the moment the code asks for <code>${arr[0]}</code>, because there is no element zero. <code>printf</code> adds a fifth: it formats its format string once even when the argument list is empty, so the loop that printed nothing still printed a line.",
    short: [
      { b: "\"${arr[@]}\" is fine when the array is empty.", t: "bash 5.2.37 with <code>set -u</code> and <code>arr=()</code> printed <code>${#arr[@]}</code> as 0 and expanded <code>\"${arr[@]}\"</code> with no error, exiting 0." },
      { b: "${arr[0]} is not.", t: "The same script reached <code>${arr[0]}</code> and exited 1 with <code>arr[0]: unbound variable</code> — an index that does not exist is unbound, whatever the array's length." },
      { b: "printf runs once with no arguments.", t: "<code>printf '%s\\n' \"${arr[@]}\" | wc -l</code> printed 1, not 0, because printf formats its one empty argument list once; a <code>for</code> loop over the same array ran 0 iterations." }
    ],
    blocks: [
      {
        h: "The measurement, one script",
        p: [
          "GNU bash 5.2.37 with <code>set -u</code>, an empty array, and every form a script is likely to use — the exit status after each block:"
        ],
        code: {
          lines: [
            "#!/usr/bin/env bash",
            "set -u",
            "arr=()",
            "printf 'count: %s\\n' \"${#arr[@]}\"        # count: 0",
            "printf '[%s]' \"${arr[@]}\"; echo           # []",
            "c=0; for x in \"${arr[@]}\"; do c=$((c+1)); done; echo $c   # 0",
            "printf 'star=[%s]\\n' \"$*\"                  # star=[]",
            "printf '   [%s]' \"${arr[@]:-fallback}\"     # [fallback]",
            "echo \"first: ${arr[0]}\"                    # arr[0]: unbound variable",
            "# exit status: 1"
          ]
        },
        note: "The last line is the one that stops the script. Everything before it succeeded, which is why the failure usually appears at the end of a function that looked fine in testing — a test that always supplied one element."
      },
      {
        h: "Each form, and what it does on an empty array",
        table: {
          head: ["Form", "Result with <code>arr=()</code> under <code>set -u</code>"],
          rows: [
            ["<code>\"${arr[@]}\"</code>", "expands to nothing, no error"],
            ["<code>${arr[@]}</code> (unquoted)", "expands to nothing, no error"],
            ["<code>\"${arr[*]}\"</code> / <code>\"$*\"</code>", "one empty argument"],
            ["<code>${#arr[@]}</code>", "<code>0</code>"],
            ["<code>${arr[0]}</code>", "<code>arr[0]: unbound variable</code>, script exits 1"],
            ["<code>${arr[0]:-default}</code>", "<code>default</code>"],
            ["<code>${arr[@]:-default}</code>", "<code>default</code>"],
            ["<code>for x in \"${arr[@]}\"</code>", "zero iterations"],
            ["<code>printf '%s\\n' \"${arr[@]}\"</code>", "one blank line"],
            ["<code>unset other; \"${other[@]}\"</code>", "expands to nothing, no error"]
          ]
        },
        p: [
          "The distinction to keep is between the array and an element of it. The array-wide expansions are defined on an empty array — they are the empty list — while an index refers to something that has to exist. That is also the shape of the classic report: a function that took the array fine and then formatted <code>\"${arr[0]}\"</code> for a log line."
        ],
      },
      {
        h: "The printf line that is not a loop",
        p: [
          "printf is specified to format its format string once when there are no arguments left over, so a loop written as a printf prints a line for an empty list:"
        ],
        code: {
          lines: [
            "arr=()",
            "printf '%s\\n' \"${arr[@]}\" | wc -l    # 1",
            "for x in \"${arr[@]}\"; do printf '%s\\n' \"$x\"; done | wc -l   # 0"
          ]
        },
        p: [
          "If the output is parsed by another program, that blank line is a record with no fields — which is where a CSV with one empty row comes from. Guard it with a length test, or write the loop."
        ],
      },
      {
        h: "Two ways to write it so it is safe",
        p: [
          "Either test the length before touching an element, or give the expansion a fallback:"
        ],
        ol: [
          "<b>Test first.</b> <code>if (( ${#arr[@]} )); then echo \"${arr[0]}\"; fi</code> is explicit, and works with <code>set -u</code> because the length of an empty array is 0, not an error.",
          "<b>Default the value.</b> <code>echo \"${arr[0]:-none}\"</code> prints <code>none</code>, and <code>\"${arr[@]:-}\"</code> is the array form; both are substitutions, so the unset check never fires.",
          "<b>Append with the array syntax.</b> <code>arr+=(\"$item\")</code> on an unset array creates it in bash, while <code>arr[${#arr[@]}]=\"$item\"</code> reads an index of an unset array and trips the same error.",
          "<b>Declare it.</b> <code>declare -a arr=()</code> makes the variable's type explicit; it does not make <code>arr[0]</code> exist, but it does document which names are arrays in a file that also uses scalars."
        ],
        code: {
          lines: [
            "if (( ${#arr[@]} )); then",
            "  printf 'first=%s\\n' \"${arr[0]}\"",
            "else",
            "  printf 'no items\\n'",
            "fi"
          ]
        },
      },
      {
        h: "Portability: not every shell has arrays",
        p: [
          "The same script under <code>sh</code> in this container, which is dash, does not fail on the empty array — it fails on the syntax before it:"
        ],
        code: {
          lines: [
            "$ sh -c 'set -u; arr=(); echo \"${arr[@]}\"'",
            "sh: 1: Syntax error: \"(\" unexpected",
            "# exit status 2"
          ]
        },
        note: "If a script has to run under dash, arrays are out and the list belongs in the positional parameters: <code>set --</code> for an empty list, <code>\"$@\"</code> for its elements, and <code>$#</code> for the length — the same three questions with none of the index problems."
      }
    ],
    links: [
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "The bash cheat sheet", d: "Arrays, parameter expansion and the <code>set</code> options on one page, including the empty-list forms." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "Shell quoting", d: "Why <code>\"${arr[@]}\"</code> and <code>${arr[@]}</code> behave differently on values with spaces." }
    ],
    faq: [
      { q: "Why does set -u not error on an empty array?", a: "Because the array exists and its expansion is the empty list. In bash 5.2.37 <code>\"${arr[@]}\"</code> on <code>arr=()</code> expanded with no error and <code>${#arr[@]}</code> answered 0; what errors is an index — <code>${arr[0]}</code> — because there is no element 0." },
      { q: "Why did my printf print a blank line for an empty array?", a: "printf formats its format string once when no arguments remain, so <code>printf '%s\\n' \"${arr[@]}\" | wc -l</code> printed 1. A <code>for</code> loop over the same array ran 0 iterations, and <code>printf ... | wc -l</code> inside the loop would also print 0." },
      { q: "What is the safest way to read the first element?", a: "<code>${arr[0]:-default}</code>, or a length test first: <code>if (( ${#arr[@]} )); then echo \"${arr[0]}\"; fi</code>. Both work under <code>set -u</code>; a bare <code>${arr[0]}</code> exits the script with status 1." },
      { q: "Does declaring the array help?", a: "<code>declare -a arr=()</code> sets the variable's type and makes the intent readable, but element 0 still does not exist, so <code>${arr[0]}</code> still errors. It is documentation, not a guard." },
      { q: "Why did the same script work under sh?", a: "It did not: dash rejects <code>arr=()</code> as a syntax error and exits 2 before any expansion. Arrays are a bash extension; a POSIX script keeps its list in <code>\"$@\"</code> with <code>set --</code> to empty it." },
      { q: "Does unquoted ${arr[@]} fail on empty?", a: "No, and it does not fail on the values either — it splits and globs them. The empty case is the one where quoted and unquoted agree; the reason to quote is the element that contains a space or a <code>*</code>." }
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "git-stash-untracked-files",
    group: "developer",
    date: "2026-12-12",
    tag: "Git · stash",
    question: "Why does git stash leave my new files behind?",
    shortQ: "A plain stash saves tracked changes only, unless you pass -u",
    title: "Why git stash Leaves Untracked Files Behind (and What -u Does) | AutoCat",
    desc: "git stash saves tracked and staged changes and leaves untracked files in the tree; -u takes them and -a takes ignored ones too. Measured on git 2.47.3, including what pop restores and what it keeps.",
    keywords: "git stash untracked files, git stash -u, git stash include untracked, git stash pop conflict, git stash --index, git stash apply vs pop, git stash no local changes to save, git stash ignored files",
    lede: "The stash saved the edits and left the new file exactly where it was, and that is the documented behaviour, not a failure: a plain <code>git stash</code> records the working tree and the index as they differ from <code>HEAD</code>, and an untracked file is not a difference from <code>HEAD</code> at all. It is a file git has never been told about, so the stash that is meant to put the tree back the way it was leaves it alone — along with anything in <code>.gitignore</code>.",
    short: [
      { b: "Untracked files are outside a plain stash.", t: "With <code>a.txt</code> modified, <code>staged.txt</code> added and <code>new.txt</code> untracked, <code>git stash push</code> saved two files and left <code>?? new.txt</code> in the working tree." },
      { b: "-u takes them, -a takes ignored ones too.", t: "<code>git stash push -u</code> removed <code>only-untracked.txt</code> from the tree and <code>git stash pop</code> put it back; <code>-a</code> did the same for a file matched by <code>.gitignore</code>." },
      { b: "Nothing to save is a success, not an error.", t: "In a tree whose only change was an untracked file, <code>git stash</code> printed <code>No local changes to save</code> and exited 0." }
    ],
    blocks: [
      {
        h: "The three-file experiment",
        p: [
          "git 2.47.3, a repository with one commit, and a tree holding one of each kind of change:"
        ],
        code: {
          lines: [
            "echo one > a.txt && git add . && git commit -qm first",
            "echo two >> a.txt          # modified, unstaged",
            "echo staged > staged.txt && git add staged.txt   # staged, new",
            "echo new > new.txt          # untracked",
            "git status --short",
            "#  M a.txt",
            "# A  staged.txt",
            "# ?? new.txt",
            "git stash push -m wip",
            "git status --short",
            "# ?? new.txt",
            "git stash show --stat",
            "#  a.txt      | 1 +",
            "#  staged.txt | 1 +"
          ]
        },
        p: [
          "The stash restored the working tree to <code>HEAD</code> for the two tracked files and left the untracked one alone. <code>git stash show</code> names exactly what it took: two files, one of them the staged new file, which is tracked because <code>git add</code> put it in the index."
        ],
      },
      {
        h: "What -u, -a and --keep change",
        table: {
          head: ["Command", "Tracked changes", "Untracked files", "Ignored files"],
          rows: [
            ["<code>git stash</code>", "saved", "left in place", "left in place"],
            ["<code>git stash push -u</code>", "saved", "saved", "left in place"],
            ["<code>git stash push -a</code>", "saved", "saved", "saved"],
            ["<code>git stash push -k</code>", "saved", "left in place", "left in place, index kept"]
          ]
        },
        p: [
          "The measured check with one untracked file only: <code>git stash</code> answered <code>No local changes to save</code> with exit status 0 and the file stayed; <code>git stash push -u -m u</code> then removed it and <code>git stash pop</code> brought it back.",
          "<code>-a</code> is the dangerous one in a project with build output or a local <code>.env</code> matched by <code>.gitignore</code>. In this run <code>git stash push -a</code> took <code>a.log</code> out of the tree and <code>pop</code> returned it, but a pop that conflicts leaves the whole entry in the list and the file nowhere in the tree until it is resolved."
        ],
      },
      {
        h: "What pop restores, and the staged state it can lose",
        p: [
          "The index is recorded in the stash and restored by <code>--index</code> only. Measured on a tracked file whose modification was staged:"
        ],
        code: {
          lines: [
            "echo mod >> f.txt && git add f.txt",
            "git stash push -qm A && git stash pop --quiet",
            "git status --short        #  M f.txt   — the stage was lost",
            "",
            "echo modB >> f.txt && git add f.txt",
            "git stash push -qm B && git stash pop --index --quiet",
            "git status --short        # M  f.txt   — the stage came back"
          ]
        },
        p: [
          "A file that was staged as <b>new</b> came back staged either way in this version (status <code>A</code>), because its content exists only in the index. So the rule to hold is the weaker one: a staged <i>modification</i> is unstaged unless <code>--index</code> is used, and the only way to know is to read <code>git status</code> after the pop."
        ],
        note: "<code>apply</code> leaves the entry in the stash and <code>pop</code> removes it after a successful apply. When a pop conflicts, git prints <code>The stash entry is kept in case you need it again.</code> and exits 1, and the tree is left with the conflict markers in place."
      },
      {
        h: "Where a stash actually lives",
        p: [
          "A stash is not a special object: each one is a commit on the ref <code>refs/stash</code>, with the working tree as its tree and the index recorded as a second parent (a third for <code>-u</code>). That is why the commands that work on commits work on it:"
        ],
        code: {
          lines: [
            "git stash list",
            "# stash@{0}: On master: wip",
            "git stash show -p stash@{0}     # the diff it holds",
            "git checkout stash@{0} -- a.txt # take one file out of it, no pop"
          ]
        },
        p: [
          "It also explains the two ways a stash disappears: <code>git stash drop</code> deletes the ref entry, and <code>git stash clear</code> deletes all of them. Neither deletes the commit objects immediately, so a dropped stash is recoverable for a while through <code>git fsck --unreachable</code> — not through <code>git stash list</code>."
        ],
      },
      {
        h: "What to do instead, per intent",
        p: [
          "The stash is popular because it is one word, and the cases where it is the wrong tool are the ones that leave files behind:"
        ],
        ul: [
          "<b>Moving work to another branch.</b> A commit is clearer and cannot be lost by a failed pop: commit, switch, then cherry-pick or merge. A stash that conflicts has to be resolved on the branch you were leaving.",
          "<b>Setting work aside for a review.</b> <code>git stash push -u -m \"why\"</code> with a message, and <code>git stash list</code> read before the pop; a stack of unnamed <code>WIP on master</code> entries is the other way people lose a change.",
          "<b>A file that should never be committed.</b> That is what <code>.gitignore</code> is for. Stashing it with <code>-a</code> hides it from the tree, which is not the same as making it untracked.",
          "<b>A quick look at HEAD.</b> <code>git worktree add ../head HEAD</code> gives a second directory at the commit without touching this tree — no stash, no pop, no untracked files involved."
        ],
      }
    ],
    links: [
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The Git cheat sheet", d: "Stash, reset, revert and the reflog on one page, with the forms written out." },
      { h: "/cheatsheets/git-rebase-bisect-cheatsheet.html", t: "Rebase and bisect", d: "The other two commands that rewrite or walk history, and when a stash is simpler than either." }
    ],
    faq: [
      { q: "Why are my new files still there after git stash?", a: "Because they are untracked. A plain <code>git stash</code> records differences from <code>HEAD</code> in the tracked files and the index; a file git has never been told about is not a difference. Add <code>-u</code> (<code>--include-untracked</code>) to take them too." },
      { q: "What is the difference between -u and -a?", a: "<code>-u</code> adds untracked files to the stash, <code>-a</code> (<code>--all</code>) adds untracked and ignored ones. Measured: <code>-u</code> removed <code>only-untracked.txt</code> and <code>-a</code> removed a file matched by <code>.gitignore</code>; both returned on <code>pop</code>." },
      { q: "Is the message No local changes to save an error?", a: "No — git exited 0 in a tree whose only change was an untracked file. It means the stash found nothing it was asked to save; add <code>-u</code> if the file is meant to go in." },
      { q: "Why did my staged change come back unstaged?", a: "Because <code>pop</code> restores the index only with <code>--index</code>. A staged modification came back as <code>M </code> with the flag and <code> M</code> without it in this run; a file staged as new came back staged either way." },
      { q: "What happens when pop conflicts?", a: "Git applies what it can, leaves conflict markers in the tree, keeps the entry and prints <code>The stash entry is kept in case you need it again.</code>, exiting 1. Resolve the files, <code>git add</code> them, then <code>git stash drop</code> — the entry is still the only copy of the rest." },
      { q: "Can I get a dropped stash back?", a: "Sometimes: <code>git stash drop</code> removes the ref entry, not the commit objects, so <code>git fsck --unreachable</code> can list them until garbage collection runs. <code>git stash list</code> will not show them, which is why a message on each stash is worth the four characters." }
    ],
  },
];
