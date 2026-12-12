#!/usr/bin/env node
/* =====================================================================
   Batch 11 (2026-12-12): ten more developer answers, taking the cluster
   from one hundred and ten to one hundred and twenty.

   Every number on these pages was produced on 12 December 2026 by running
   the command shown, in this container, as uid 1000:

     Node v22.14.0, bash 5.2.37 (dash 0.5.12 as /bin/sh), CPython 3.12.16,
     SQLite 3.46.1 through CPython, git 2.47.3, GNU coreutils 9.7,
     Linux 6.12.118 x86_64, PAGE_SIZE 4096.

   Two answers quote a first-party document instead of a local run and say
   so where they do it: the PostgreSQL 19 SELECT page for the order the
   clauses are processed in, and the SQLite WAL documentation for what a
   checkpoint copies. Everything else is a measured exit status, byte
   count or returned row.

   The ten were chosen to leave the existing one hundred and ten alone:
   none repeats a slug, a question or a measurement already on /qa/,
   /errors/, /cheatsheets/ or /guides/. The ones the plan offered that
   already had a page — Promise.all against allSettled, the Python default
   argument, and 301/302 against 307/308 — were dropped for that reason and
   replaced by path.join, Buffer.allocUnsafe and json.dumps.

   Split into two files to stay readable: this one holds one to five, and
   qa-pages.batch11b.js holds six to ten.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "node-json-parse-prototype-pollution-proto",
    group: "developer",
    date: "2026-12-12",
    tag: "JavaScript · security",
    question: "Does JSON.parse() keep a __proto__ key, or does it pollute the prototype?",
    shortQ: "A __proto__ key: data in JSON.parse, pollution in the copy",
    title: "JSON.parse Keeps __proto__ as Data; Object.assign Pollutes | AutoCat",
    desc: "JSON.parse defines __proto__ as an own property, so nothing is polluted. Object.assign runs the setter on the target, and a recursive merge writes Object.prototype. Measured on Node 22.",
    keywords: "json.parse prototype pollution, __proto__ json, object.assign prototype pollution, javascript merge pollution, disable-proto, hasownproperty __proto__, json parse security",
    lede: "The line that worries people is <code>JSON.parse('{\"__proto__\": {\"admin\": true}}')</code>, and by itself it does nothing: the parser uses define semantics, so the key lands as an own property of the returned object and <code>Object.prototype</code> is untouched. The pollution happens one step later, in whatever copies the parsed object into something else — <code>Object.assign</code>, a bracket assignment, or the recursive merge that every config loader has.",
    short: [
      { b: "JSON.parse leaves the prototype alone.", t: "On Node v22.14.0 the parsed object answers <code>hasOwnProperty('__proto__') true</code>, <code>getPrototypeOf(x) === Object.prototype</code> and <code>({}).admin undefined</code>." },
      { b: "A copy onto an object does pollute that object.", t: "<code>Object.assign({}, parsed)</code> runs the <code>__proto__</code> setter, so the target's own prototype becomes the payload: it answers <code>admin: true</code> while the global object still does not." },
      { b: "A recursive merge pollutes every object in the process.", t: "A four-line deep merge wrote <code>admin</code> straight onto <code>Object.prototype</code>, after which <code>({}).admin</code> was <code>true</code> and <code>JSON.stringify({})</code> still printed <code>{}</code>." }
    ],
    blocks: [
      {
        h: "The parse, field by field",
        p: [
          "Node v22.14.0, one payload with a <code>__proto__</code> key and one ordinary key, read five ways:"
        ],
        code: {
          lines: [
            "const payload = '{\"__proto__\": {\"polluted\": true}, \"name\": \"x\"}';",
            "const parsed = JSON.parse(payload);",
            "",
            "Object.prototype.hasOwnProperty.call(parsed, '__proto__')  // true",
            "Object.getPrototypeOf(parsed) === Object.prototype         // true",
            "parsed.polluted                                          // undefined",
            "({}).polluted                                            // undefined",
            "Object.keys(parsed)                                      // [ '__proto__', 'name' ]",
            "JSON.stringify(parsed)                                   // {\"__proto__\":{\"polluted\":true},\"name\":\"x\"}",
          ],
        },
        after: [
          "The key is real, enumerable and its own — it survives <code>Object.keys</code> and a round trip through <code>JSON.stringify</code>. What it is <b>not</b> is the prototype link: the object's <code>[[Prototype]]</code> is still <code>Object.prototype</code>, which is why <code>parsed.polluted</code> finds nothing."
        ],
      },
      {
        h: "Where the pollution actually happens: four copies, two outcomes",
        p: [
          "The same parsed object copied four ways. Each line is a measured value from the same run:"
        ],
        table: {
          head: ["Copy", "Own __proto__ after", "Target's prototype", "Global (<code>({}).polluted</code>)"],
          rows: [
            ["<code>JSON.parse()</code>", "yes", "<code>Object.prototype</code>", "<code>undefined</code>"],
            ["<code>Object.assign({}, parsed)</code>", "no", "the payload", "<code>undefined</code>"],
            ["<code>{ ...parsed }</code>", "yes", "<code>Object.prototype</code>", "<code>undefined</code>"],
            ["<code>target['__proto__'] = parsed['__proto__']</code>", "no", "the payload", "<code>undefined</code>"],
            ["<code>merge({}, parsed)</code>", "no", "<code>Object.prototype</code>", "<b><code>true</code></b>"],
          ],
        },
        p: [
          "<code>Object.assign</code> and the bracket assignment are the same operation: both use <code>[[Set]]</code>, and <code>__proto__</code> is an accessor on <code>Object.prototype</code> whose setter rewrites the receiver's prototype. The target is damaged — every property of the payload is now inherited through it — but the damage stops at that one object."
        ],
        code: {
          lines: [
            "const assigned = Object.assign({}, JSON.parse(payload));",
            "Object.getPrototypeOf(assigned).polluted     // true  (inherited)",
            "Object.hasOwn(assigned, '__proto__')         // false",
            "({}).polluted                                // undefined",
          ],
        },
        note: "The spread is safe for the opposite reason: <code>{ ...parsed }</code> uses <code>CreateDataProperty</code>, the same define step <code>JSON.parse</code> used, so it copies the key as an own property and never calls the setter.",
      },
      {
        h: "Why the recursive merge is the one that reaches Object.prototype",
        p: [
          "A merge walks the payload and, for a key whose value is an object, recurses into <code>target[key]</code>. For the key <code>__proto__</code> that lookup returns <code>Object.prototype</code> itself — read through the accessor, not through an own property — so the recursion writes the payload's keys onto <code>Object.prototype</code>. Four lines, measured on Node v22.14.0:"
        ],
        code: {
          lines: [
            "function merge(target, src) {",
            "  for (const k of Object.keys(src)) {",
            "    if (src[k] && typeof src[k] === 'object') {",
            "      if (!target[k]) target[k] = {};",
            "      merge(target[k], src[k]);",
            "    } else {",
            "      target[k] = src[k];",
            "    }",
            "  }",
            "  return target;",
            "}",
            "",
            "const before = ({}).polluted;          // undefined",
            "merge({}, JSON.parse('{\"__proto__\": {\"polluted\": \"yes\"}}'));",
            "({}).polluted                          // 'yes'",
            "Object.prototype.polluted              // 'yes'",
            "JSON.stringify({})                     // '{}'   <- the damage is invisible here",
            "'polluted' in {}                       // true   <- but visible here",
            "[].polluted                            // 'yes'  <- arrays inherit it too",
          ],
        },
        warn: "The polluted property is inherited, not own, so <code>JSON.stringify</code>, <code>Object.keys</code> and a <code>for…in</code>-free copy all miss it. The checks that do see it are <code>in</code>, a bare property read, and any <code>if (obj.isAdmin)</code> written in application code — which is exactly what the payload is hoping for."
      },
      {
        h: "Four ways to keep the key as data",
        p: [
          "Whether <code>__proto__</code> in a payload is an attack or a legitimate field depends on the API, so the fix is to control the copy rather than refuse the key:"
        ],
        ol: [
          "<b>Skip the three keys.</b> <code>__proto__</code>, <code>constructor</code> and <code>prototype</code> are the only names that reach a prototype through a merge; dropping them costs nothing and the payload's other keys still arrive.",
          "<b>Test ownership, not truthiness.</b> <code>Object.hasOwn(target, k)</code> before recursing, so an inherited <code>Object.prototype</code> is never used as a recursion target.",
          "<b>Keep the key with <code>defineProperty</code> when it is data.</b> <code>Object.defineProperty(out, '__proto__', {value: v, enumerable: true, writable: true, configurable: true})</code> stores it as an own property, the same shape <code>JSON.parse</code> and <code>fromEntries</code> produce.",
          "<b>Remove the accessor itself.</b> <code>node --disable-proto=delete app.js</code> removes <code>Object.prototype.__proto__</code>; after that, <code>t['__proto__'] = payload</code> created an own property and the target's prototype stayed <code>Object.prototype</code> (measured with <code>--disable-proto=delete</code> on Node v22.14.0)."
        ],
        code: {
          lines: [
            "function mergeSafe(target, src) {",
            "  for (const k of Object.keys(src)) {",
            "    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;",
            "    if (src[k] && typeof src[k] === 'object') {",
            "      if (!Object.hasOwn(target, k)) target[k] = {};",
            "      mergeSafe(target[k], src[k]);",
            "    } else {",
            "      target[k] = src[k];",
            "    }",
            "  }",
            "  return target;",
            "}",
            "",
            "mergeSafe({}, JSON.parse('{\"__proto__\": {\"polluted\": \"yes\"}}'));",
            "({}).polluted                       // undefined",
            "Object.getPrototypeOf({}) === Object.prototype  // true",
          ],
        },
        after: [
          "The safe merge drops the key rather than storing it, which is the right default for configuration. If the field has to survive, write it with <code>defineProperty</code> and leave the prototype alone: <code>Object.fromEntries(new Map([['__proto__', {a: 1}]]))</code> and <code>structuredClone(parsed)</code> both produced an own <code>__proto__</code> property in the same run, so the JSON-shaped key is representable without touching a prototype."
        ],
      },
      {
        h: "The reviver, and the payload as it arrives",
        p: [
          "A reviver sees the key before the object is finished, and it sees it as an own property of the object under construction — which is the last cheap place to drop it:"
        ],
        code: {
          lines: [
            "JSON.parse(payload, function (key, value) {",
            "  if (key === '__proto__') console.log('seen as own:', Object.prototype.hasOwnProperty.call(this, key));",
            "  return value;",
            "});",
            "// seen as own: true",
          ],
        },
        p: [
          "In the wild the payload is not written by hand: it is a JSON body from a partner API, a webhook, a queue message or a saved settings file, and the merge that consumes it belongs to a framework rather than to the code being reviewed. That is why the same string is harmless in one service and a privilege escalation in another, and why the interesting question is never <i>does JSON.parse pollute</i> but <i>who copies this object next</i>."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "A clean <code>JSON.parse</code> says nothing about the libraries downstream: any merge, any <code>Object.assign</code> into a shared config object, and any <code>obj[key] = obj[key][k]</code> loop can still carry the key to a prototype. It also says nothing about a prototype that was already polluted before the request arrived — a process that answered <code>({}).admin</code> as <code>true</code> at startup has a different bug, and this test will not find it.",
          "And it cannot tell you that an own <code>__proto__</code> property is safe to use. Code that reads <code>obj.proto</code>, iterates with <code>for…in</code>, or hands the object to a template engine sees the payload's contents either way; the parse only guarantees that the rest of the process does not."
        ],
      },
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "The JSON formatter", d: "Paste the payload and see the keys it really has, own properties included, without uploading it anywhere." },
      { h: "/qa/why-json-parse-breaks-18-digit-ids.html", t: "The other thing JSON.parse does quietly", d: "The 2^53 boundary that rounds an 18-digit ID before your code sees it, with the same kind of printout." }
    ],
    faq: [
      { q: "Is JSON.parse itself a prototype pollution vulnerability?", a: "No. The parser defines each key as an own data property of the object it is building, so an own __proto__ key is stored as data and Object.prototype is never written. The object's prototype stays Object.prototype, which is why parsed.polluted is undefined in the measurement." },
      { q: "Then why do security reports blame JSON.parse?", a: "Because the payload arrives as JSON and the report names the first line of the chain. The write happens in the code that consumes the parsed value — Object.assign, a lodash-style merge, or a hand-written recursive copy — and removing JSON.parse from that chain would not stop it: the same object can arrive from a form decoder or a YAML loader." },
      { q: "Does Object.assign pollute Object.prototype?", a: "Not by itself. Object.assign(target, source) uses [[Set]] on the target, so the __proto__ setter rewrites only the target's own prototype. Global pollution needs a write through the inherited Object.prototype object — obj['__proto__']['x'] = 1, or the recursive case where target['__proto__'] resolves to Object.prototype and the merge recurses into it." },
      { q: "Is spreading an object safe?", a: "Yes, and for the same reason JSON.parse is: the spread copies own enumerable properties with CreateDataProperty, which defines a property rather than invoking a setter on the target. Measured in the same run, { ...parsed } produced an own __proto__ property and left Object.getPrototypeOf() equal to Object.prototype." },
      { q: "How do I store a legitimate __proto__ key?", a: "Use Object.defineProperty with enumerable, writable and configurable set the way JSON.parse sets them, or Object.fromEntries on a Map, which defines the property too. Avoid plain assignment and avoid a merge that reads target[key] before it checks Object.hasOwn(target, key)." },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "node-buffer-alloc-vs-allocunsafe",
    group: "developer",
    date: "2026-12-12",
    tag: "Node · memory",
    question: "What is the difference between Buffer.alloc and Buffer.allocUnsafe?",
    shortQ: "alloc zero-fills; allocUnsafe slices a shared 8 KB pool",
    title: "Buffer.alloc vs allocUnsafe: Zeroed Memory or an 8 KB Slice | AutoCat",
    desc: "Buffer.alloc returns a zero-filled ArrayBuffer of exactly that size. Buffer.allocUnsafe returns a slice of a shared 8,192-byte pool that is not zeroed — 3,198 of 10,000 slices held old bytes.",
    keywords: "buffer.allocunsafe, buffer.alloc difference, node buffer poolsize, buffer zero fill, buffer memory leak, buffer.allocunsafeslow, new buffer deprecated, node buffer security",
    lede: "Both calls return a Buffer of the length you asked for, and only one of them promises anything about the bytes. <code>Buffer.alloc(n)</code> allocates its own backing store and writes a zero over every byte; <code>Buffer.allocUnsafe(n)</code> cuts a slice out of a shared 8,192-byte slab and hands it back as it is. The name is not a suggestion: the slab is the same memory other buffers are using, so a slice can contain what was there before.",
    short: [
      { b: "alloc owns its bytes and zeroes them.", t: "<code>Buffer.alloc(16)</code> had <code>buffer.byteLength 16</code>, <code>byteOffset 0</code> and the hex <code>00000000000000000000000000000000</code>; 10,000 of 10,000 allocations were all zero." },
      { b: "allocUnsafe shares an 8,192-byte slab.", t: "<code>Buffer.allocUnsafe(16)</code> reported <code>buffer.byteLength 8192</code> and an offset inside it; two such buffers answered <code>b.buffer === c.buffer</code>, and the slab contained a card number written into an earlier buffer." },
      { b: "Small slices are frequently not zero.", t: "10,000 calls of <code>Buffer.allocUnsafe(64)</code> left 3,198 with at least one non-zero byte; the equivalent <code>Buffer.alloc(64)</code> loop left none." }
    ],
    blocks: [
      {
        h: "The two calls, as numbers",
        p: [
          "Node v22.14.0, <code>Buffer.poolSize</code> at its default of 8,192. The fields that matter are the length you asked for and the backing store you actually got:"
        ],
        code: {
          lines: [
            "const B = require('node:buffer').Buffer;",
            "console.log(B.poolSize);                       // 8192",
            "",
            "const a = B.alloc(16), b = B.allocUnsafe(16);",
            "a.length, a.buffer.byteLength, a.byteOffset    // 16 16 0",
            "b.length, b.buffer.byteLength, b.byteOffset    // 16 8192 8",
            "a.toString('hex')                              // 00000000000000000000000000000000",
            "",
            "const c = B.allocUnsafe(16);",
            "c.byteOffset, c.buffer === b.buffer            // 24 true",
          ],
        },
        after: [
          "<code>a</code> owns a 16-byte <code>ArrayBuffer</code>: there is no byte in it that another allocation can reach. <code>b</code> and <code>c</code> are windows into one 8,192-byte <code>ArrayBuffer</code> at offsets 8 and 24, and that slab belongs to the pool until it is full, not to either buffer."
        ],
      },
      {
        h: "The threshold, and where the pool stops",
        p: [
          "The pool is used for buffers smaller than half of <code>Buffer.poolSize</code>. The boundary is exact, and it decides whether you get a slice or a fresh allocation:"
        ],
        table: {
          head: ["Request", "<code>buffer.byteLength</code>", "Backing store"],
          rows: [
            ["<code>Buffer.allocUnsafe(4095)</code>", "<code>8192</code>", "a slice of the pool"],
            ["<code>Buffer.allocUnsafe(4096)</code>", "<code>4096</code>", "its own allocation (4096 is not smaller than half of 8192)"],
            ["<code>Buffer.allocUnsafe(8192)</code>", "<code>8192</code>", "its own allocation"],
            ["<code>Buffer.allocUnsafeSlow(16)</code>", "<code>16</code>", "its own allocation, still not zeroed"],
            ["<code>Buffer.alloc(4096)</code>", "<code>4096</code>", "its own allocation, zeroed"],
            ["<code>new Buffer(8)</code>", "<code>8</code>", "its own allocation, not zeroed, plus <code>DEP0005</code> on stderr"]
          ],
        },
        note: "A slice is not a copy: writing <code>b[0] = 0xff</code> changes the slab, and any other buffer whose offset covers that byte sees the same value. That is the mechanism behind both the speed and the leak."
      },
      {
        h: "What a slice can expose",
        p: [
          "The pool is shared by every allocation in the process, so a slice's backing store contains its neighbours. In this run a 21-byte buffer holding a card number and an 8-byte buffer holding <code>HELLO</code> came from the same slab, and the slab was readable through the small buffer's own <code>.buffer</code>:"
        ],
        code: {
          lines: [
            "const secret = Buffer.allocUnsafe(21);",
            "secret.write('CARD-4111111111111111');",
            "const small = Buffer.allocUnsafe(8);",
            "small.write('HELLO');",
            "",
            "secret.buffer === small.buffer            // true",
            "small.buffer.byteLength                   // 8192, though small.length is 8",
            "const slab = Buffer.from(new Uint8Array(small.buffer));",
            "slab.toString('latin1').includes('CARD-4111111111111111')   // true",
            "slab.toString('latin1').includes('HELLO')                   // true",
          ],
        },
        p: [
          "The small buffer's eight bytes are all the interface promises; the other 8,184 bytes of its backing store are reachable, and they belong to whatever was written there first. A 10,000-iteration loop of <code>Buffer.allocUnsafe(64)</code> found at least one non-zero byte in <b>3,198</b> of them, while the same loop with <code>Buffer.alloc(64)</code> found none — those are bytes of somebody else's data, not zeros."
        ],
        warn: "Do not use <code>Buffer.allocUnsafe</code> for anything that leaves the process — a response body, a token, a <code>crypto</code> input — unless you write every byte before you read it. A partially filled unsafe buffer sends its unwritten tail to the client."
      },
      {
        h: "The cost the unsafe call buys back",
        p: [
          "One run on this host, no warm-up, so treat the ratio as the point rather than the milliseconds:"
        ],
        code: {
          lines: [
            "Buffer.alloc(1 << 20)        2000 calls   242.7 ms",
            "Buffer.allocUnsafe(1 << 20)  2000 calls    41.5 ms",
            "",
            "Buffer.alloc(64)          2000000 calls    92.5 ms",
            "Buffer.allocUnsafe(64)    2000000 calls   100.7 ms",
          ],
        },
        p: [
          "One megabyte: the zero fill is about five times the cost of the allocation. Sixty-four bytes: no gain at all, because the page that would be zeroed is never touched — the fill writes 64 bytes, and the allocator's own bookkeeping dominates either way. The gain is real only for buffers large enough that the zeroing pass is a measurable share of the work."
        ],
      },
      {
        h: "Edges that are not about zeroing",
        p: [
          "Three behaviours worth knowing before the size is decided by a request parameter:"
        ],
        ul: [
          "<b>A negative or fractional size throws before any allocation.</b> <code>Buffer.allocUnsafe(-1)</code> gave <code>ERR_OUT_OF_RANGE</code> with <i>The value of \"size\" is out of range. It must be &gt;= 0 &amp;&amp; &lt;= 9007199254740991</i>, and <code>Buffer.allocUnsafe(1.5)</code> the same.",
          "<b>Too large fails as a plain RangeError.</b> <code>Buffer.allocUnsafe(2 ** 31)</code> threw <code>RangeError: Array buffer allocation failed</code> with no <code>code</code> property, because the failure came from the ArrayBuffer allocation rather than from the size check.",
          "<b>Zero is legal and empty.</b> <code>Buffer.allocUnsafe(0)</code> returned length 0 with a 0-byte backing store, and <code>Buffer.alloc(0)</code> the same — the pool is not touched."
        ],
        code: {
          lines: [
            "try { B.allocUnsafe(-1); } catch (e) { console.log(e.code); }        // ERR_OUT_OF_RANGE",
            "try { B.allocUnsafe(1.5); } catch (e) { console.log(e.code); }       // ERR_OUT_OF_RANGE",
            "try { B.allocUnsafe(2 ** 31); } catch (e) { console.log(e.name, e.code); } // RangeError undefined",
            "B.allocUnsafe(0).length, B.allocUnsafe(0).buffer.byteLength          // 0 0",
            "B.allocUnsafeSlow(16).buffer.byteLength                              // 16",
          ],
        },
      },
      {
        h: "Which one to reach for",
        p: [
          "The rule fits in three lines. Use <code>Buffer.alloc</code> unless the buffer is large and immediately overwritten; use <code>Buffer.allocUnsafe</code> only where the very next statement fills the whole buffer and the buffer never leaves the function unwritten; never use <code>new Buffer(n)</code>, which still allocates without zeroing and prints <code>DEP0005</code>."
        ],
        code: {
          lines: [
            "// a request body you will fill from a socket: fine, the fill covers it",
            "const chunk = Buffer.allocUnsafe(64 * 1024);",
            "const n = socket.read(chunk);        // use chunk.subarray(0, n), never the whole thing",
            "",
            "// a token or a key: zero-filled, always",
            "const key = Buffer.alloc(32);",
            "crypto.randomFillSync(key);",
          ],
        },
      },
      {
        h: "What this cannot tell you",
        p: [
          "A zero-filled buffer says nothing about the bytes you put in it: <code>Buffer.alloc</code> protects the tail you did not write, not the values you did. It also says nothing about the slab's lifetime — a pooled buffer keeps its whole 8 KB <code>ArrayBuffer</code> alive for as long as the slice is referenced, so a long-lived 8-byte buffer can hold a page that looks like a leak in <code>process.memoryUsage()</code>.",
          "And <code>allocUnsafe</code> cannot tell you whether the memory it returned was ever used. The 3,198 non-zero slices are the evidence that it can be, not a count you can rely on; on a freshly started process the pool often looks clean, which is exactly why the bug ships."
        ],
      },
    ],
    links: [
      { h: "/dev/base64-url.html", t: "The Base64 and URL encoder", d: "Turn bytes into text in your tab — the same Buffer round trip this page measures, without a Node install." },
      { h: "/qa/node-readfile-vs-createreadstream.html", t: "Buffers against streams, in RSS", d: "The other half of Node memory work: when a whole file in one buffer costs more than a stream." }
    ],
    faq: [
      { q: "Does Buffer.allocUnsafe actually leak data?", a: "It can return bytes that were in the slab before, and the measurement here found non-zero bytes in 3,198 of 10,000 64-byte slices. Whether those bytes are interesting depends on what the process handled earlier — which is why the API is documented as uninitialised and why every byte should be written before the buffer is read." },
      { q: "Why 8,192 bytes, and can I change it?", a: "Buffer.poolSize defaults to 8,192 and is the size of the slab the pool hands out slices from; buffers smaller than half of it (4,096 here) are sliced from the slab, larger ones get their own allocation. The value can be changed before the first pooled allocation, but the default is what the ecosystem has been tuned against, so leave it alone unless a profile says otherwise." },
      { q: "Is allocUnsafe slower for small buffers?", a: "Not slower — about the same. In this run 2,000,000 allocations of 64 bytes took 92.5 ms with alloc and 100.7 ms with allocUnsafe, a difference inside the noise of one run. The saving appears at sizes where the zero fill is a real pass over memory: 2,000 allocations of 1 MB took 242.7 ms against 41.5 ms." },
      { q: "What is allocUnsafeSlow for?", a: "It allocates a buffer that is not sliced from the pool: its own ArrayBuffer, still not zeroed. Use it when you must keep a small buffer for a long time and do not want it pinning an 8 KB slab, or when you need the buffer's byteOffset to be 0." },
      { q: "Is new Buffer(n) the same as allocUnsafe(n)?", a: "It is the same idea — no zero fill — and it also prints DEP0005. In this run new Buffer(8) produced its own 8-byte ArrayBuffer rather than a pooled slice, so it behaves closer to allocUnsafeSlow. Every path that used it should move to Buffer.alloc or Buffer.from." },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "node-path-join-vs-resolve",
    group: "developer",
    date: "2026-12-12",
    tag: "Node · paths",
    question: "Why does path.join('/a', '/b') give '/a/b' when path.resolve gives '/b'?",
    shortQ: "join appends every segment; resolve restarts at the last absolute one",
    title: "path.join vs path.resolve: Why an Absolute Segment Is Discarded | AutoCat",
    desc: "join concatenates its arguments and normalises the result, so a second absolute path is just appended. resolve works right to left from the cwd and throws away everything left of an absolute segment.",
    keywords: "path.join vs path.resolve, node path absolute segment, path.join leading slash, path.resolve cwd, path traversal join, node path normalize, win32 join drive letter",
    lede: "The two functions look like synonyms and are not. <code>path.join</code> glues its arguments together with the separator and normalises the result — it never looks at the working directory and never treats a later absolute segment as a restart. <code>path.resolve</code> works from the right, from the current directory, and the first absolute segment it meets discards everything to its left. One answers <code>/a/b</code>, the other <code>/b</code>, and both are doing exactly what they document.",
    short: [
      { b: "join appends, then normalises.", t: "<code>path.join('/a', '/b')</code> is <code>/a/b '</code>… precisely <code>/a/b</code>; the second leading slash is collapsed as a duplicate separator, not read as a new root." },
      { b: "resolve restarts at the last absolute segment.", t: "<code>path.resolve('/a', '/b')</code> is <code>/b</code>; with nothing absolute it prefixes the working directory, so <code>resolve('a')</code> was <code>/workspace/.work_qa120/a</code>." },
      { b: "Neither one sanitises a path.", t: "<code>join('/srv/www', '../../etc/passwd')</code> and <code>resolve</code> of the same pair both returned <code>/etc/passwd</code>." }
    ],
    blocks: [
      {
        h: "The same arguments, side by side",
        p: [
          "Node v22.14.0, <code>path.posix</code>, working directory <code>/workspace/.work_qa120</code>. Every line is a returned string, not a prediction:"
        ],
        table: {
          head: ["Arguments", "<code>path.join</code>", "<code>path.resolve</code>"],
          rows: [
            ["<code>'/a', '/b'</code>", "<code>/a/b</code>", "<code>/b</code>"],
            ["<code>'/a', 'b', '..', 'c'</code>", "<code>/a/c</code>", "<code>/a/c</code>"],
            ["<code>'a', '..', 'b'</code>", "<code>b</code>", "<code>/workspace/.work_qa120/b</code>"],
            ["<code>'a'</code>", "<code>a</code>", "<code>/workspace/.work_qa120/a</code>"],
            ["<code>'/a/', '//b//', 'c/'</code>", "<code>/a/b/c/</code>", "<code>/b/c</code>"],
            ["<code>''</code>", "<code>.</code>", "<code>/workspace/.work_qa120</code>"],
            ["nothing at all", "<code>.</code>", "<code>/workspace/.work_qa120</code>"],
            ["<code>'/srv/www', '../../etc/passwd'</code>", "<code>/etc/passwd</code>", "<code>/etc/passwd</code>"]
          ],
        },
        p: [
          "Two rows deserve a second look. The <code>'a', '..', 'b'</code> row is the difference in one line: <code>join</code> normalises the <code>..</code> away and returns a relative path, while <code>resolve</code> turns it into an absolute one against the working directory. And the <code>'/a/', '//b//', 'c/'</code> row shows a detail of <code>join</code> that is easy to miss — a trailing separator on the last segment survives, because <code>normalize</code> keeps it."
        ],
      },
      {
        h: "Why an absolute segment does not restart join",
        p: [
          "<code>join</code> is written as <code>normalize(parts.join('/'))</code>: the arguments are concatenated with a separator and the result is normalised. A leading slash in the second argument is just another separator, so <code>/a</code> + <code>/</code> + <code>/b</code> collapses into <code>/a/b</code>. There is no step that says <i>this part is absolute, start over</i>, and no step that consults the current directory.",
          "<code>resolve</code> is the opposite design: it concatenates its arguments the same way and then walks the result from the right, and the first segment that is absolute — one that starts with a separator — discards everything to its left. If it never finds one, it prepends <code>process.cwd()</code>. That is why <code>resolve('a')</code> depends on where the process was started and <code>join('a')</code> does not."
        ],
        code: {
          lines: [
            "const path = require('node:path');",
            "",
            "path.join('/a', '/b')          // '/a/b'",
            "path.resolve('/a', '/b')       // '/b'",
            "",
            "path.join('a', 'b')            // 'a/b'",
            "path.resolve('a', 'b')         // cwd + '/a/b'",
            "",
            "path.posix.normalize('/a//b/../c/')   // '/a/c/'",
            "path.sep, path.delimiter       // '/' ':'",
          ],
        },
      },
      {
        h: "The Windows version is the same split, louder",
        p: [
          "On <code>path.win32</code> a drive letter makes the difference impossible to miss, and it is the reason a program that builds paths with <code>join</code> on Windows can produce a path that no shell can open:"
        ],
        code: {
          lines: [
            "const w = require('node:path').win32;",
            "w.join('C:\\\\a', 'D:\\\\b')      // 'C:\\\\a\\\\D:\\\\b'   <- two drives in one path",
            "w.resolve('C:\\\\a', 'D:\\\\b')   // 'D:\\\\b'          <- the second drive wins",
            "w.join('C:\\\\a', '\\\\b')        // 'C:\\\\a\\\\b'       <- a rooted segment is appended",
          ],
        },
        p: [
          "<code>C:\\a\\D:\\b</code> is not a path to anything: the drive prefix is only valid at the front, and a Windows API reading it answers as if the file does not exist. <code>resolve</code> discarded the first drive and returned a path that at least names a real location."
        ],
      },
      {
        h: "The security version: which one keeps a request inside the root",
        p: [
          "A static file server builds a path from a URL and a root. Which function it uses decides whether an absolute path in the request escapes the root — and neither function stops <code>..</code>, so a guard is needed either way:"
        ],
        code: {
          lines: [
            "const root = '/srv/www';",
            "for (const req of ['index.html', '/etc/passwd', '../etc/passwd', 'a/../../etc/passwd']) {",
            "  const joined = path.join(root, req);",
            "  const resolved = path.resolve(root, req);",
            "  const rel = path.relative(root, resolved);",
            "  console.log(JSON.stringify(req), joined, resolved, rel, rel.startsWith('..'));",
            "}",
            "",
            "// \"index.html\"        /srv/www/index.html  /srv/www/index.html  index.html        false",
            "// \"/etc/passwd\"       /srv/www/etc/passwd  /etc/passwd          ../../etc/passwd  true",
            "// \"../etc/passwd\"     /srv/etc/passwd      /srv/etc/passwd      ../etc/passwd     true",
            "// \"a/../../etc/passwd\" /srv/etc/passwd     /srv/etc/passwd      ../etc/passwd     true",
          ],
        },
        p: [
          "The <code>join</code> column looks safer for an absolute request and is not safe for a relative one; the <code>resolve</code> column is honest about both. The guard that works on either result is the one in the last two columns: resolve the path, compute <code>path.relative(root, resolved)</code>, and refuse anything that starts with <code>..</code> or is itself absolute. That check is a string test for a reason — comparing with <code>startsWith(root)</code> alone passes <code>/srv/www-evil/x</code>."
        ],
        warn: "Decoding and joining have an order. <code>..%2f</code> is not a separator to either function — <code>join</code> returned <code>/srv/www/..%2f</code> and the guard called it safe — so a server that decodes the URL after it builds the path has re-introduced the traversal the guard just removed. Decode first, then join, then check."
      },
      {
        h: "The other guard: prepend a dot",
        p: [
          "One line makes <code>resolve</code> behave like the safe <code>join</code> for absolute input, which is why it appears in server code so often:"
        ],
        code: {
          lines: [
            "path.resolve(root, '.' + '/etc/passwd')   // '/srv/www/etc/passwd'",
            "path.resolve(root, '/etc/passwd')         // '/etc/passwd'",
          ],
        },
        p: [
          "The dot turns the segment into a relative one, so <code>resolve</code> keeps the root. It does not neutralise <code>..</code> — <code>'.' + '/../etc/passwd'</code> still climbs — and it is not a substitute for the <code>relative</code> check, but it removes the single most common accident, which is a caller passing an absolute path where a relative one was expected."
        ],
      },
      {
        h: "What this cannot tell you",
        p: [
          "Neither function touches the file system, so neither answers whether the path exists, whether a component is a symlink, or whether the process may open it. A path that both functions build identically can be a directory, a missing file or a link that points outside the root.",
          "And neither one is a sanitiser. <code>join</code> removes <code>..</code> segments by normalising, which is why a traversal can survive as a shorter path than the one written, and <code>resolve</code> accepts a null byte no better than the file system does: <code>fs.readFileSync('/etc/passwd\\0.txt')</code> threw <code>ERR_INVALID_ARG_VALUE</code> before any path was resolved."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/linux-cheat-sheet.html", t: "The Linux cheat sheet", d: "realpath, readlink, namei and the path tools that answer what a resolved path actually points at." },
      { h: "/qa/linux-chmod-x-directory-traversal.html", t: "The permission half of the same story", d: "A path can resolve perfectly and still be refused: the execute bit a directory needs before anything inside it opens." }
    ],
    faq: [
      { q: "Which one should I use to build a path?", a: "Use path.join when the segments belong together and the result may be relative — root plus a subdirectory plus a filename. Use path.resolve when you need an absolute path and want the working directory or an absolute argument to win, which is the case for a CLI argument and for anything handed to fs. Neither is a sanitiser, so a path built from user input needs the relative() check either way." },
      { q: "Why does path.join keep a trailing slash?", a: "Because it normalises the concatenation and normalize keeps a trailing separator. path.join('/a/', '//b//', 'c/') returned /a/b/c/ in the measurement, while path.resolve returned /b/c and dropped it. A trailing slash is significant to some consumers — a URL join, a glob — so do not assume either function strips it." },
      { q: "Does path.resolve change the current directory?", a: "No. It reads process.cwd() and returns a string; nothing on disk and nothing in the process state changes. The dependency on the working directory is the reason the same call answers differently in a service and in a test runner that starts elsewhere." },
      { q: "How do I stop '..' from escaping the root?", a: "Resolve the path and compare it with the root using path.relative: refuse the result when relative starts with '..' or is itself absolute. That is exact for both separators and does not need string prefix tricks. Add the URL decode before the join, not after." },
      { q: "Is path.posix.normalize enough?", a: "No. It removes redundant separators and resolves '..' textually, which changes where the path points but does not constrain it to a root — the measurement shows normalize-style output still resolving to /etc/passwd from /srv/www." },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "bash-subshell-pipe-variable-lost",
    group: "developer",
    date: "2026-12-12",
    tag: "bash · pipelines",
    question: "Why is a variable set inside 'cmd | while read' empty afterwards?",
    shortQ: "The loop on the right of a pipe runs in its own subshell",
    title: "Bash: A Variable Set Inside a Pipeline Is Empty Afterwards | AutoCat",
    desc: "Every element of a pipeline runs in its own subshell, so a counter or an array set in the while loop is gone when the pipeline ends. Four measured ways to keep it, including lastpipe.",
    keywords: "bash pipe while read variable empty, subshell variable lost, lastpipe shopt, process substitution while read, bash counter in pipe, bash read loop, while read no trailing newline",
    lede: "The loop runs, the lines are read, the counter goes up — and after the pipeline the variable is empty. Nothing failed: each command in a pipeline runs in a subshell, so the loop's <code>n</code> is a copy of the shell's <code>n</code> made for that subshell, and it is thrown away with the subshell. The pipe's exit status is the last command's, which is why the script looks like it worked.",
    short: [
      { b: "A pipeline element is a subshell.", t: "<code>printf 'a\\nb\\nc\\n' | while read -r l; do n=$((n+1)); done; echo $n</code> printed <b>0</b> on bash 5.2.37, and the same loop with <code>&lt; &lt;(printf …)</code> printed 3." },
      { b: "The subshell is visible as a different BASHPID.", t: "Inside the right-hand element <code>BASHPID</code> was 11 while the shell's was 4; <code>$$</code> stayed 4 in both, which is why <code>$$</code> is not evidence that no subshell was made." },
      { b: "lastpipe moves the last element into the current shell.", t: "With <code>shopt -s lastpipe</code> and job control off, the same pipeline printed <b>3</b>." }
    ],
    blocks: [
      {
        h: "The four shapes, measured",
        p: [
          "bash 5.2.37, the same three-line input, four ways of feeding the loop:"
        ],
        code: {
          lines: [
            "n=0; printf 'a\\nb\\nc\\n' | while read -r line; do n=$((n+1)); done; echo \"n=$n\"",
            "// n=0",
            "",
            "n=0; while read -r line; do n=$((n+1)); done < <(printf 'a\\nb\\nc\\n'); echo \"n=$n\"",
            "// n=3",
            "",
            "n=0; while read -r line; do n=$((n+1)); done <<< $'a\\nb\\nc'; echo \"n=$n\"",
            "// n=3",
            "",
            "shopt -s lastpipe; set +m",
            "n=0; printf 'a\\nb\\nc\\n' | while read -r line; do n=$((n+1)); done; echo \"n=$n\"",
            "// n=3",
          ],
        },
        after: [
          "Process substitution and the here-string keep the loop in the current shell because the loop is not a pipeline element in either case: its input is a file descriptor. <code>lastpipe</code> is the switch that makes bash run the last element of a pipeline in the current shell, at the cost of requiring job control to be off — which is why it works in a script and, in an interactive shell, does nothing until <code>set +m</code>."
        ],
      },
      {
        h: "Proof that it is a subshell, not a scoping rule",
        p: [
          "Two process ids settle the question. <code>BASHPID</code> is the id of the shell currently running the code, and it changes inside a pipeline element; <code>$$</code> is the id the shell was started with and never changes in a subshell:"
        ],
        code: {
          lines: [
            "printf 'x\\n' | { echo \"inside:  $$ $BASHPID\"; }",
            "echo \"outside: $$ $BASHPID\"",
            "",
            "// inside:  4 11",
            "// outside: 4 4",
          ],
        },
        p: [
          "That is the whole mechanism: the loop is a child process with a copy of the shell's memory. Every variable, array, function and <code>cd</code> it changes is changed in the copy. The parent's copy is untouched, which is also why <code>cd</code> inside a pipeline changes nothing for the caller and why a function defined in one is not visible afterwards."
        ],
      },
      {
        h: "The two other things the same subshell takes with it",
        p: [
          "The counter is the visible symptom; the exit status and the array are the same loss seen elsewhere:"
        ],
        ul: [
          "<b>An array built in the loop is empty afterwards.</b> <code>out=(); printf 'a\\nb\\nc\\n' | while read -r l; do out+=(\"$l\"); done; echo ${#out[@]}</code> printed <b>0</b>.",
          "<b>The loop's exit status does not come from the loop's body.</b> A body of <code>false</code> left the pipeline at status 1 and a body of <code>true</code> left it at 0 — the loop reports its last body command, and without <code>pipefail</code> the pipeline reports only its rightmost element, so a failure on the left is invisible.",
          "<b><code>pipefail</code> does not help and is not the problem.</b> With <code>set -o pipefail</code> the same empty-afterwards result stood; pipefail changes which status the pipeline returns, never which shell the loop ran in."
        ],
      },
      {
        h: "The line that quietly disappears",
        p: [
          "A separate trap lives in the same loop and is worth fixing while the file is open. <code>read</code> returns non-zero at end of input, so a loop over text whose last line has no trailing newline never runs the body for that line:"
        ],
        code: {
          lines: [
            "printf 'a\\nb\\nc' | while read -r l; do echo \"got:$l\"; done",
            "// got:a",
            "// got:b",
            "",
            "printf 'a\\nb\\nc' | wc -l",
            "// 2",
            "",
            "printf 'a\\nb\\nc' | { n=0; while read -r l || [ -n \"$l\" ]; do n=$((n+1)); echo \"fixed:$l\"; done; echo \"count=$n\"; }",
            "// fixed:a  fixed:b  fixed:c  count=3",
          ],
        },
        note: "<code>wc -l</code> counts newline characters, so a three-line file without the final newline reports 2. The <code>|| [ -n \"$l\" ]</code> form runs the body once more for the unterminated last line and costs one test per iteration."
      },
      {
        h: "Four ways to keep the result",
        p: [
          "Pick by how much of the pipeline has to stay in the parent shell:"
        ],
        ol: [
          "<b>Feed the loop from a redirection or a here-string.</b> <code>while read -r l; do …; done &lt; file</code>, <code>&lt; &lt;(cmd)</code> or <code>&lt;&lt;&lt; \"$var\"</code> — the loop is not a pipeline element, so nothing is copied and every variable survives.",
          "<b>Turn on lastpipe.</b> <code>shopt -s lastpipe; set +m</code> makes the last element of a pipeline run in the current shell — the whole loop body included, which is what makes it different from <code>mapfile</code>.",
          "<b>Collect instead of assign.</b> <code>mapfile -t arr &lt; &lt;(cmd)</code> returned <code>count=3 first=a</code> in the measurement; the array lives in the parent because <code>mapfile</code> ran in the parent.",
          "<b>Use a command substitution when the loop produces one value.</b> <code>n=$(cmd | wc -l)</code> hands the answer back through stdout, which is what a subshell is good at."
        ],
        code: {
          lines: [
            "#!/bin/bash",
            "shopt -s lastpipe",
            "set +m                     # lastpipe needs job control off",
            "",
            "total=0",
            "find /var/log -name '*.log' -type f | while read -r f; do",
            "  total=$((total + $(wc -c < \"$f\")))",
            "done",
            "echo \"$total bytes in the logs\"",
          ],
        },
        warn: "lastpipe is a bash option, not a POSIX behaviour: dash ran the same pipeline and still printed 0. A script that has to run under <code>sh</code> must use the redirection form or a command substitution."
      },
      {
        h: "What this cannot tell you",
        p: [
          "The empty variable does not tell you the loop did not run — in every measurement the body ran three times and printed nothing, which is why the bug survives review. It also cannot tell you how many elements the pipeline had or which one failed; <code>PIPESTATUS</code> answers that, and it is set only after the pipeline finishes, in the shell that ran it.",
          "And it says nothing about side effects that did survive: a file written or a request sent inside the subshell happened. The rule is about memory, not about actions — which is why a loop that logs and a loop that counts behave differently in the same script."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/bash-cheat-sheet.html", t: "The bash cheat sheet", d: "read, pipelines, statuses, arrays and the shell options that change how a loop is run." },
      { h: "/cheatsheets/shell-quoting-bash-cheatsheet.html", t: "Quoting, word splitting and the IFS", d: "The other half of a read loop: why an unquoted variable splits and a quoted one does not." }
    ],
    faq: [
      { q: "Why does the variable stay empty even though the loop ran?", a: "Because the loop ran in a child process. Each element of a pipeline is forked, so the loop incremented its own copy of the variable and exited; after the pipeline the parent's copy is what echo reads, and it never changed. The same is true of arrays, functions and the current directory." },
      { q: "Does lastpipe change the exit status?", a: "It changes which process the last element runs in, so its status is the pipeline's last status as usual — but the loop's body now runs in the parent shell, which is the point. What lastpipe cannot do is reach earlier elements: everything to the left of the last element is still a subshell." },
      { q: "Why does 'shopt -s lastpipe' do nothing in my terminal?", a: "Because lastpipe only applies when job control is disabled. An interactive shell has job control on (set -m), so the option is accepted and ignored; in a script, job control is off by default and the option takes effect. Adding set +m makes it work in a terminal too, at the cost of the job control the terminal provides." },
      { q: "Is process substitution portable across shells?", a: "It is a bash and ksh feature, not POSIX sh. dash does not support it; on a system where /bin/sh is dash, the script has to use a temporary file or a here-string instead. Inside bash it is the shortest fix that keeps every variable." },
      { q: "Does the same happen with xargs?", a: "Differently. xargs runs the command you give it in separate child processes, so a shell variable cannot be updated by it at all — the usual pattern is to have the command print and collect its output, or to use xargs -I with a shell that writes to a file." },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "git-reset-soft-mixed-hard-reflog",
    group: "developer",
    date: "2026-12-12",
    tag: "Git · undo",
    question: "What do git reset --soft, --mixed and --hard each change?",
    shortQ: "HEAD always moves; soft keeps the index, mixed resets it, hard resets the files",
    title: "git reset --soft vs --mixed vs --hard, and the Reflog Way Back | AutoCat",
    desc: "One three-commit repository, three reset modes, and the exact index, worktree and reflog state each leaves — plus how the commit comes back from ORIG_HEAD before gc prunes it.",
    keywords: "git reset soft mixed hard, git reset difference, git reset undo commit, git reflog recover, orig_head, git reset keep, reset hard data loss, git reset head~1",
    lede: "All three modes move the branch to another commit; what differs is how much of the working state comes with it. <code>--soft</code> moves only the pointer, leaving the index exactly as it was, so the difference between the old and the new commit is staged. <code>--mixed</code>, the default, also rewrites the index to match the new commit — your changes become unstaged. <code>--hard</code> rewrites the files as well, and that is the mode that deletes work.",
    short: [
      { b: "soft moves HEAD and nothing else.", t: "After <code>git reset --soft HEAD~1</code> the file added by the dropped commit was staged (<code>A b.txt</code>) and the worktree was untouched; the status showed <code>MM a.txt</code>." },
      { b: "mixed also resets the index.", t: "The same command with <code>--mixed</code> left <code>b.txt</code> untracked, <code>a.txt</code> unstaged, and both files still on disk." },
      { b: "hard resets the files too.", t: "<code>--hard</code> deleted <code>b.txt</code> (a tracked file) and rewrote <code>a.txt</code> to its older contents; the untracked <code>c.txt</code> survived." }
    ],
    blocks: [
      {
        h: "One repository, three resets",
        p: [
          "git 2.47.3. The fixture is three commits, with one file staged, one file modified after staging, and one untracked file — a state that shows which mode touches which of the three layers:"
        ],
        code: {
          lines: [
            "git init -q .",
            "echo one > a.txt;   git add .; git commit -qm one      # 691f956",
            "echo two >> a.txt;  git add .; git commit -qm two      # 6b9c494",
            "echo three > b.txt; git add .; git commit -qm three    # 6fd0caa",
            "echo staged >> a.txt;   git add a.txt                  # staged change",
            "echo unstaged >> a.txt                                 # worktree change",
            "echo untracked > c.txt                                 # untracked",
            "git status --short                                     # MM a.txt / ?? c.txt",
          ],
        },
        table: {
          head: ["After <code>reset --X HEAD~1</code>", "HEAD", "Index", "Worktree", "Untracked <code>c.txt</code>"],
          rows: [
            ["<code>--soft</code>", "<code>two</code>", "unchanged: <code>b.txt</code> added, <code>a.txt</code> staged", "unchanged", "kept"],
            ["<code>--mixed</code>", "<code>two</code>", "reset to <code>two</code>: <code>b.txt</code> untracked", "unchanged", "kept"],
            ["<code>--hard</code>", "<code>two</code>", "reset to <code>two</code>", "<code>b.txt</code> deleted, <code>a.txt</code> 2 lines", "kept"],
            ["<code>--keep</code>", "refused", "untouched", "untouched", "kept"]
          ],
        },
        after: [
          "The status lines, verbatim from the three runs: <code>MM a.txt</code> and <code>A  b.txt</code> for soft; <code> M a.txt</code> and <code>?? b.txt</code> for mixed; only <code>?? c.txt</code> for hard. The untracked file survives all three because untracked files are not part of any commit and no mode is asked to clean them."
        ],
      },
      {
        h: "Why --soft is the one that keeps the commit's content",
        p: [
          "<code>--soft</code> is the mode for rewriting the last commit: the branch points at the parent, the index still holds the tree of the commit you dropped, so a <code>git status</code> shows exactly the change you meant to amend, and <code>git commit</code> puts it back with a new message. Nothing was reverted and nothing was lost; only the pointer moved."
        ],
        code: {
          lines: [
            "$ git reset --soft HEAD~1",
            "$ git status --short",
            "MM a.txt",
            "A  b.txt",
            "?? c.txt",
            "$ git diff --cached --numstat",
            "1\t0\ta.txt",
            "1\t0\tb.txt",
            "$ git commit -m \"two and three, squashed\"",
          ],
        },
        p: [
          "<code>--mixed</code> is the mode for splitting a commit into pieces: the index is rebuilt from the new HEAD, so every change the dropped commit made appears as an unstaged modification, and <code>git add -p</code> can put it back in two commits. <code>--hard</code> has no such use — it is a discard, and its job is to make the files match the commit."
        ],
      },
      {
        h: "Where the removed commit lives: ORIG_HEAD and the reflog",
        p: [
          "A reset does not delete the commit it moved away from. All three modes wrote <code>ORIG_HEAD</code> and a reflog entry naming the move, which is enough to bring it back:"
        ],
        code: {
          lines: [
            "$ git reset --hard HEAD~1",
            "$ git rev-parse --short ORIG_HEAD      # 2f90577",
            "$ git reflog --format='%h %gs' | head -3",
            "f7e7209 reset: moving to HEAD~1",
            "2f90577 commit: three",
            "f7e7209 commit: two",
            "$ git reset --hard ORIG_HEAD           # the commit is back, and so is b.txt",
            "$ git cat-file -t 2f90577              # commit",
          ],
        },
        p: [
          "The reflog entry survives until it is expired or the object is pruned. Measured on the same repository: after <code>git reflog expire --expire=now --all</code> and <code>git gc --prune=now</code>, <code>git cat-file -t 2f90577</code> answered <i>gone</i> and the reflog held 0 entries. Until then the commit is reachable from <code>.git/logs/HEAD</code> even though no branch points at it, and git's defaults keep that reachability for 90 days (30 for an unreachable entry)."
        ],
        warn: "The reflog is local. A commit that was reset away and never pushed cannot be recovered from the remote, and <code>git reflog expire</code> with <code>--all</code> is the command that throws the safety net away — do not run it as part of routine cleanup."
      },
      {
        h: "The mode that refuses: --keep",
        p: [
          "There is a fourth mode, and it is the one to use when the local changes must not be lost. <code>--keep</code> resets the index and the worktree but aborts if doing so would overwrite a local modification. The same fixture with a local edit in the file the reset would touch:"
        ],
        code: {
          lines: [
            "echo \"local edit\" >> b.txt",
            "git reset --keep HEAD~1",
            "// error: Entry 'b.txt' not uptodate. Cannot merge.",
            "// fatal: Could not reset index file to revision 'HEAD~1'.",
            "// exit 128, HEAD still at three, b.txt still holds 'three' + the local edit",
            "",
            "git reset --hard HEAD~1",
            "// HEAD is now at 435c95a two",
            "// exit 0, b.txt deleted",
          ],
        },
        p: [
          "The difference between 128 and 0 is the whole reason <code>--keep</code> exists: the same local edit is protected by one mode and destroyed by the other, and both commands are one word apart on the command line."
        ],
      },
      {
        h: "The recovery recipes",
        p: [
          "Three cases, each with the command that fixed it in the measurement:"
        ],
        ol: [
          "<b>The last reset, right now:</b> <code>git reset --hard ORIG_HEAD</code>. All three modes set <code>ORIG_HEAD</code> to the pre-reset commit.",
          "<b>Some resets ago:</b> <code>git reflog</code> prints a numbered list of the moves; <code>git reset --hard HEAD@{3}</code> goes back to that entry. The message on each line says <i>reset: moving to …</i>, so the entry that dropped the work is identifiable.",
          "<b>The commit is still there but the branch moved:</b> <code>git branch rescue 2f90577</code> before anything else, so a second reset cannot take the only pointer away. A branch that points at the commit keeps it alive through any reflog cleanup."
        ],
        code: {
          lines: [
            "$ git reflog",
            "f7e7209 HEAD@{0}: reset: moving to HEAD~1",
            "2f90577 HEAD@{1}: commit: three",
            "f7e7209 HEAD@{2}: commit: two",
            "691f956 HEAD@{3}: commit (initial): one",
            "$ git branch rescue 2f90577",
            "$ git reset --hard rescue",
          ],
        },
      },
      {
        h: "What this cannot tell you",
        p: [
          "The reflog cannot bring back what was never committed. A <code>--hard</code> reset that deletes an untracked or a modified-but-unstaged file destroys content that no object in the repository ever held — the untracked <code>c.txt</code> in the fixture survived, but only because git deliberately leaves untracked files alone; the unstaged half of <code>a.txt</code> did not survive <code>--hard</code> and nothing in the reflog can restore it.",
          "It also cannot tell you whether a reset already happened somewhere else. A branch that was force-pushed after a reset looks identical to one that never had the commit, and the reflog that would prove it exists only on the machine where the reset ran."
        ],
      },
    ],
    links: [
      { h: "/cheatsheets/git-cheat-sheet.html", t: "The git cheat sheet", d: "reset, revert, reflog, cherry-pick and the recovery command for each, on one page." },
      { h: "/cheatsheets/git-rebase-bisect-cheatsheet.html", t: "Rebase and bisect", d: "The other two commands that move history around, with the conflict and recovery steps." }
    ],
    faq: [
      { q: "Does git reset --hard delete my uncommitted work?", a: "It deletes every tracked file change it resets over, staged or not, and that content is not in any commit, so nothing can restore it. Untracked files are left alone. Use --keep to make the command abort instead, or stash first when the change matters." },
      { q: "What does git reset --mixed do differently from --soft?", a: "--soft leaves the index alone, so the dropped commit's changes stay staged. --mixed rebuilds the index from the new HEAD, so the same changes appear as unstaged modifications and the files are still on disk. --mixed is the default when no mode is given." },
      { q: "Can I undo a git reset?", a: "Yes, while the commit is still reachable: git reset --hard ORIG_HEAD for the last reset, or git reflog to find the entry and reset to HEAD@{n}. Both work because a reset writes a reflog entry and sets ORIG_HEAD; neither works after the reflog is expired and the objects are pruned." },
      { q: "How long does the reflog keep a reset-away commit?", a: "Git's defaults are 90 days for entries reachable from a ref and 30 days for unreachable ones, after which gc may prune the object. The measured cleanup was explicit — reflog expire --expire=now --all followed by gc --prune=now — and it removed the commit immediately. Treat the defaults as 30 days for this case and tag or branch the commit if it matters longer." },
      { q: "Does reset --hard touch the remote?", a: "No. reset is local: it moves your branch, your index and your files. Pushing afterwards needs --force, and that is what rewrites history for everyone else — the two steps are separate decisions." },
    ],
  }
];
