#!/usr/bin/env node
/* =====================================================================
   Three /dev/ tools answering an edge with the wrong thing, 2026-12-12.

   Each was reproducible in the served HTML, and each is the kind of value a
   careful reader actually types:

     dev/sql-formatter.html    PostgreSQL's escape string E'line1\nline2' was
                               tokenized as the word E and a string, so the
                               formatter printed `E 'line1\nline2'` — a value
                               the server does not read the same way. U&'...'
                               came out worse: `U & '...'`, a bitwise AND. And
                               the window frame was half formatted, because the
                               frame's own words (unbounded, preceding,
                               following, current, range, groups, exclude) were
                               missing from the keyword list while BETWEEN, AND
                               and ROW around them were uppercased:
                               `ROWS BETWEEN unbounded preceding AND current ROW`.

     dev/password-generator.html
                               a length the engine cannot read — 'abc' — became
                               NaN, NaN failed both bounds checks (NaN < 1 and
                               NaN > 512 are false), the fill loop never ran,
                               and generate() returned {ok: true, password: ''}.

     dev/timestamp-converter.html
                               a 19-digit nanosecond value was read through
                               Number(), so ...123456789 came back as
                               ...123000000 in the Nanoseconds box; and the box
                               itself was filled with String(ms * 1e6), which
                               for a date past the year 33,658 switches to
                               exponent notation (8.64e+21) that the page's own
                               input then refuses — the page could not read its
                               own output back.

   All checks run against the served files: each engine is cut out of the HTML
   and run in a plain VM, and the timestamp page is booted against a stub DOM
   to read the Nanoseconds box where the reader sees it. 0 browser runs,
   0 network, no dependencies.

   Run:  node tests/dev-sql-password-timestamp-edges.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}

function read(file) { return fs.readFileSync(path.join(ROOT, file), "utf8"); }

/* ---------- harness: lift one engine out of a page and run it ---------- */
function scriptBlocks(html) {
  return Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
}
function engineSource(file, marker) {
  const blocks = scriptBlocks(read(file));
  const src = blocks.find(b => b.indexOf(marker) !== -1);
  if (!src) throw new Error(file + ": no script block mentions " + marker);
  return src;
}
function run(src, extra) {
  const sandbox = Object.assign({ console }, extra || {});
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox, { filename: "engine.js" });
  return sandbox;
}

/* ---------- stub DOM, for the one page that is booted ---------- */
function nodeStub() {
  return {
    value: "", textContent: "", innerHTML: "", disabled: false, placeholder: "",
    checked: false, hidden: false, className: "", style: {}, tagName: "",
    classList: { toggle() {}, add() {}, remove() {} },
    addEventListener() {}, getAttribute() { return null; }, setAttribute() {},
    appendChild() {}, removeChild() {}, select() {}, focus() {},
    querySelector() { return null; }, querySelectorAll() { return []; },
  };
}
function stubDocument(nodes) {
  return {
    readyState: "complete",
    activeElement: null,
    getElementById(id) { if (!nodes[id]) nodes[id] = nodeStub(); return nodes[id]; },
    querySelectorAll() { return []; },
    querySelector() { return nodeStub(); },
    createElement() { return nodeStub(); },
    addEventListener() {},
    body: nodeStub(),
  };
}

/* =================================================================== 1
   /dev/sql-formatter.html — the prefixed literal and the window frame
   =================================================================== */
console.log("\n== sql-formatter: E'…' stays one literal ==");
const sql = run(engineSource("dev/sql-formatter.html", "root.SqlFormatter"));
const S = sql.SqlFormatter;
ok("the served file still exports the formatter", !!S && typeof S.format === "function" &&
  typeof S.minify === "function" && typeof S.tokenize === "function");

/* the literal a PostgreSQL user writes, backslash escape and all */
const escapeInput = "select * from t where note = E'line1\\nline2' and x = 1";
const escapeToks = S.tokenize(escapeInput);
const escapeStr = escapeToks.filter(t => t.type === "str");
ok("E'…' is one string token, not the word E and a string",
  escapeStr.length === 1 && escapeStr[0].value === "E'line1\\nline2'" && escapeStr[0].prefix === "E",
  escapeStr.map(t => t.value));
ok("so the formatted query keeps it attached",
  S.format(escapeInput).indexOf("= E'line1\\nline2'") !== -1 && S.format(escapeInput).indexOf("E '") === -1,
  S.format(escapeInput));
ok("and the one-line form keeps it too",
  S.minify(escapeInput).indexOf("= E'line1\\nline2'") !== -1 && S.minify(escapeInput).indexOf("E '") === -1,
  S.minify(escapeInput));

/* the Unicode escape string, which used to print a bitwise AND */
const unicodeInput = "select U&'d\\0061t' from t";
ok("U&'…' is one token", S.tokenize(unicodeInput).filter(t => t.type === "str").length === 1 &&
  /U&'d\\0061t'/.test(S.format(unicodeInput)), S.format(unicodeInput));
ok("U&'…' never prints U & '…'", S.format(unicodeInput).indexOf("U &") === -1 &&
  S.minify(unicodeInput).indexOf("U &") === -1, S.minify(unicodeInput));

/* bit, hex and national literals, and a doubled quote inside one */
const bitInput = "select B'1010', X'1F', N'abc', e'it''s' from t";
const bitOut = S.format(bitInput);
ok("B'…', X'…', N'…' and e'…' each keep their prefix",
  ["B'1010'", "X'1F'", "N'abc'", "e'it''s'"].every(s => bitOut.indexOf(s) !== -1) &&
  !/[BbXxNnEe] '/.test(bitOut), bitOut);
ok("a lower-case e prefix keeps its case, as before",
  S.format("select e'x' from t").indexOf("e'x'") !== -1, S.format("select e'x' from t"));

/* a plain string is untouched, and the words around it still break lines */
const plainInput = "select * from t where x = 'it''s' and y = E'a\\'b'";
const plainOut = S.format(plainInput);
ok("plain and escape strings survive one query together",
  plainOut.indexOf("= 'it''s'") !== -1 && plainOut.indexOf("= E'a\\'b'") !== -1 &&
  plainOut.indexOf("\n  AND y") !== -1, plainOut);

/* a single-letter column is still a column, not a prefix */
ok("a column named e is not a literal prefix",
  S.tokenize("select e from t").map(t => t.type + ":" + t.value).join("|") === "kw:select|id:e|kw:from|id:t",
  S.tokenize("select e from t").map(t => t.type + ":" + t.value));

/* nothing but whitespace and keyword case may change */
const invariants = [
  escapeInput,
  unicodeInput,
  bitInput,
  "select a,b,c from t where d=1 and e=2",
  "insert into t(a,b) values(1,2),(3,4)",
  "select * from t where x between 1 and 2 order by y desc limit 5",
];
const squash = s => s.replace(/\s+/g, "").toLowerCase();
ok("format() changes only whitespace and keyword case", invariants.every(q =>
  squash(S.format(q)) === squash(q) && squash(S.minify(q)) === squash(q)),
  invariants.map(q => [q, S.format(q)]));

console.log("\n== sql-formatter: the window frame formats as a frame ==");
const frameCases = [
  ["select sum(x) over (partition by a order by b rows between unbounded preceding and current row) from t",
    "ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW"],
  ["select sum(x) over (order by b rows between 2 preceding and 3 following) from t",
    "ROWS BETWEEN 2 PRECEDING AND 3 FOLLOWING"],
  ["select sum(x) over (order by b range between interval '1 day' preceding and current row) from t",
    "RANGE BETWEEN interval '1 day' PRECEDING AND CURRENT ROW"],
  ["select sum(x) over (order by b groups between unbounded preceding and unbounded following exclude ties) from t",
    "GROUPS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING EXCLUDE TIES"],
];
frameCases.forEach(([input, expected]) => {
  const out = S.format(input);
  ok("frame is whole: " + expected, out.indexOf(expected) !== -1, out);
  const stray = ["unbounded", "preceding", "following", "range ", "groups ", "exclude ", "current "]
    .filter(w => out.indexOf(w) !== -1);
  ok("no half-cased frame word is left: " + expected, stray.length === 0, [stray, out]);
});
ok("the frame words follow keywordCase=lower too",
  S.format(frameCases[0][0], { keywordCase: "lower" }).indexOf("rows between unbounded preceding and current row") !== -1,
  S.format(frameCases[0][0], { keywordCase: "lower" }));
ok("and keywordCase=preserve leaves them as written",
  S.format(frameCases[1][0], { keywordCase: "preserve" }).indexOf("rows between 2 preceding and 3 following") !== -1,
  S.format(frameCases[1][0], { keywordCase: "preserve" }));
ok("formatting is idempotent on a frame clause",
  frameCases.every(([q]) => S.format(S.format(q)) === S.format(q)));
ok("the statement still opens with one line per clause",
  S.format("select sum(x) over (partition by a order by b rows between unbounded preceding and current row) from t where y = 1")
    .split("\n")[0] === "SELECT sum(x) OVER (PARTITION BY a ORDER BY b ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)",
  S.format("select sum(x) over (partition by a order by b rows between unbounded preceding and current row) from t where y = 1"));

/* =================================================================== 2
   /dev/password-generator.html — a length that is not a number
   =================================================================== */
console.log("\n== password-generator: a length of 'abc' is refused ==");
const pw = run(engineSource("dev/password-generator.html", "root.PasswordEngine"));
const P = pw.PasswordEngine;
ok("the served file still exports generate", !!P && typeof P.generate === "function");

/* a fixed stream, so a call that returns a password returns the same one twice */
function rng(seed) {
  let s = seed || 1;
  return function () { s = (s * 1103515245 + 12345) % 2147483648; return s; };
}
const pool = { lower: true, upper: true, digits: true, symbols: true };
const gen = length => P.generate(Object.assign({}, pool, { length: length }), rng(7));

["abc", "twenty", "NaN", "Infinity", "1_000_000"].forEach(bad => {
  const r = gen(bad);
  ok("length " + JSON.stringify(bad) + " is an error, not an empty ok",
    r.ok === false && !!r.error && /length must be a number/.test(r.error.message) &&
    r.password === undefined, r);
});
ok("no unreadable length ever comes back as an empty password",
  ["abc", "x", " ", "twelve", "NaN"].every(v => {
    const r = gen(v);
    return !(r.ok && (r.password === "" || r.password == null));
  }));

/* the values the page itself sends are unchanged */
[[undefined, 20], [null, 20], ["", 20], [20, 20], ["20", 20], [3.7, 3], [1, 1], [512, 512], ["512", 512]].forEach(([value, want]) => {
  const r = gen(value);
  ok("length " + JSON.stringify(value) + " still gives " + want + " characters",
    r.ok === true && r.password.length === want && r.password.length === Math.floor(Number(want)), r);
});
[[0, /at least 1/], ["0", /at least 1/], [-5, /at least 1/], [513, /stops at 512/], ["1000", /stops at 512/]].forEach(([value, msg]) => {
  const r = gen(value);
  ok("length " + JSON.stringify(value) + " is still refused in its own words",
    r.ok === false && msg.test(r.error.message), r.error);
});
ok("a refused length says what to enter instead",
  /whole number between 1 and 512/.test(gen("abc").error.hint || ""), gen("abc").error);

/* =================================================================== 3
   /dev/timestamp-converter.html — nanoseconds, exactly and back again
   =================================================================== */
console.log("\n== timestamp-converter: a 19-digit ns value keeps all 19 digits ==");
const tsSandbox = run(engineSource("dev/timestamp-converter.html", "root.TimestampEngine"));
const T = tsSandbox.TimestampEngine;
ok("the served file still exports parse and units", !!T && typeof T.parse === "function" &&
  typeof T.units === "function" && typeof T.formatUTC === "function");

const ns = "1765237036123456789";
const nsParsed = T.parse(ns);
ok("the 19-digit value is read as nanoseconds at the millisecond it names",
  nsParsed.ok === true && nsParsed.unit === "ns" && nsParsed.digits === 19 &&
  nsParsed.ms === 1765237036123, nsParsed);
ok("and every digit is kept, not rounded to ...123000000",
  nsParsed.exactNs === ns, nsParsed.exactNs);

const counts = T.units(nsParsed.ms, nsParsed.exactNs);
ok("the four readouts count the same nanoseconds",
  counts.s === "1765237036" && counts.ms === "1765237036123" &&
  counts.us === "1765237036123456" && counts.ns === ns, counts);
ok("the Nanoseconds box holds what the reader typed", counts.ns === ns, counts.ns);

/* the round trip the page failed: its own output, typed back in */
const back = T.parse(counts.ns);
ok("typing that back in is accepted and lands on the same millisecond",
  back.ok === true && back.ms === nsParsed.ms && back.exactNs === ns, back);
ok("and it comes back out unchanged a second time",
  T.units(back.ms, back.exactNs).ns === ns);

/* a sweep of real Go UnixNano values, each exact through the box and back */
const sweep = ["1700000000123456789", "1600000000000000001", "1893456000999999999",
  "1000000000000000000", "1765237036999999999", "1765237036000000001"];
sweep.forEach(value => {
  const p = T.parse(value);
  const u = T.units(p.ms, p.exactNs);
  const again = T.parse(u.ns);
  ok("ns " + value + " survives the box", p.ok && u.ns === value && again.ok &&
    again.ms === p.ms && again.exactNs === value, [p, u, again]);
});

/* the exponent the page could not read: String(ms * 1e6) above the year 33,658 */
const far = T.parse("+275760-09-13T00:00:00Z");
const farUnits = T.units(far.ms, far.exactNs);
ok("a date at the end of the range is read", far.ok === true && far.ms === 8640000000000000, far);
ok("its Nanoseconds box is plain digits, not 8.64e+21",
  farUnits.ns === "8640000000000000000000" && farUnits.ns.indexOf("e") === -1, farUnits);
ok("and that output is accepted when it is typed back in",
  T.parse(farUnits.ns).ok === true && T.parse(farUnits.ns).ms === far.ms, T.parse(farUnits.ns));
ok("the whole in-range decade prints without an exponent",
  ["9999-12-31T23:59:59Z", "2262-04-11T23:47:16Z"].every(d => {
    const p = T.parse(d);
    return p.ok && T.units(p.ms, p.exactNs).ns.indexOf("e") === -1 && T.parse(T.units(p.ms, p.exactNs).ns).ok;
  }));

/* 20, 21 and 22 digit nanosecond counts: no "not a timestamp in any unit" */
[20, 21, 22].forEach(d => {
  const value = "1" + "0".repeat(d - 1); /* 10^(d-1) ns */
  const p = T.parse(value);
  ok(d + "-digit ns is read, not dismissed as 'not a timestamp in any unit'",
    p.ok === true && p.unit === "ns" && p.ms === Math.pow(10, d - 1) / 1e6, p);
  ok(d + "-digit ns round-trips through its own box",
    T.units(p.ms, p.exactNs).ns === value && T.parse(T.units(p.ms, p.exactNs).ns).ok);
});
ok("beyond the range it says so in range words",
  /outside the range a date can represent/.test((T.parse("9" + "0".repeat(23)).error || {}).message || "") &&
  /17 or more nanoseconds/.test((T.parse("9" + "0".repeat(23)).error || {}).hint || ""),
  T.parse("9" + "0".repeat(23)));

/* the millisecond, second and fractional paths keep their old answers */
const msValue = T.parse("1765237036123");
ok("a 13-digit millisecond value is unchanged",
  msValue.ok && msValue.unit === "ms" && msValue.ms === 1765237036123 &&
  T.units(msValue.ms, msValue.exactNs).ns === "1765237036123000000", msValue);
const secValue = T.parse("1765237036");
ok("a 10-digit second value is unchanged",
  secValue.ok && secValue.unit === "s" && secValue.ms === 1765237036000 && secValue.exactNs === "1765237036000000000", secValue);
const frac = T.parse("1765237036.512");
ok("a fractional second is still kept to the millisecond",
  frac.ok && frac.ms === 1765237036512 && frac.exactNs === null &&
  T.units(frac.ms, frac.exactNs).ns === "1765237036512000000", frac);
ok("a date string is still a date",
  T.parse("2026-12-09").ok === true && T.parse("2026-12-09 14:57").ok === true &&
  T.parse("not a date").ok === false);
ok("an ISO value with milliseconds keeps them",
  T.parse("1970-01-01T00:00:00.123Z").ms === 123 && T.parse("2026-12-09T05:57:16Z").ms === 1796795836000);
ok("a negative nanosecond count keeps its sign",
  (function () {
    const p = T.parse("-1765237036123456789");
    return p.ok && p.ms === -1765237036123 && p.exactNs === "-1765237036123456789" &&
      T.units(p.ms, p.exactNs).ns === "-1765237036123456789";
  })(), T.parse("-1765237036123456789"));
ok("the formatter still prints the millisecond value it was given",
  T.formatUTC(1765237036123) === "2025-12-08T23:37:16.123Z", T.formatUTC(1765237036123));

/* ---------- and the box the reader sees, on the booted page ---------- */
console.log("\n== timestamp-converter: the booted page fills the box ==");
{
  const tsFile = "dev/timestamp-converter.html";
  const blockSource = engineSource(tsFile, "root.TimestampEngine");
  const uiSource = engineSource(tsFile, "root.initTimestampTool");
  const nodes = Object.create(null);
  const doc = stubDocument(nodes);
  const win = { Intl, Date, navigator: {}, setTimeout() { return 0; }, clearTimeout() {},
    setInterval() { return 0; }, clearInterval() {} };
  const sandbox = Object.assign({ console, Intl, Date, navigator: {} }, win);
  vm.createContext(sandbox);
  vm.runInContext(blockSource, sandbox, { filename: "engine.js" });
  vm.runInContext(uiSource, sandbox, { filename: "ui.js" });
  const tool = sandbox.initTimestampTool(doc, sandbox);
  ok("the page boots against a stub DOM", !!tool && typeof tool.render === "function");

  nodes.tsInput.value = ns;
  tool.state.auto = false;
  tool.render();
  ok("the Nanoseconds box shows the typed value in full", nodes.uNs.value === ns, nodes.uNs.value);
  ok("the Microseconds box shows it truncated, not rounded up",
    nodes.uUs.value === "1765237036123456", nodes.uUs.value);
  ok("the status pill says it converted", /ok|Converted|c15/.test(nodes.status.className + nodes.statusText.textContent),
    [nodes.status.className, nodes.statusText.textContent]);

  const accepted = T.parse(nodes.uNs.value);
  ok("the value in the box is one the input accepts", accepted.ok === true && accepted.ms === 1765237036123, accepted);

  nodes.tsInput.value = farUnits.ns;
  tool.render();
  ok("the box stays plain digits for a far-future value", nodes.uNs.value === farUnits.ns, nodes.uNs.value);
  ok("and the page reads its own far-future output back", T.parse(nodes.uNs.value).ok === true &&
    T.parse(nodes.uNs.value).ms === far.ms, T.parse(nodes.uNs.value));
}

/* =================================================================== 4
   the three pages are still whole, and the docs agree
   =================================================================== */
console.log("\n== the pages and the docs ==");
const three = ["dev/sql-formatter.html", "dev/password-generator.html", "dev/timestamp-converter.html"];
three.forEach(f => {
  const h = read(f);
  const inline = scriptBlocks(h);
  ok(f + ": every inline script parses", inline.every(src => {
    try { new vm.Script(src, { filename: f }); return true; } catch (e) { return false; }
  }));
  /* 2026-12-18: two same-origin files joined every /dev/ page —
     /assets/js/pin-recent.js, the "My toolbox" strip (a tool you open is
     remembered and can be starred, no account), and /assets/js/ac-visit.js,
     the one-a-day anonymous visit count the home page has sent since 12-09
     (no address, no cookie, no identifier). Still no third party, no CDN, no
     stylesheet, and the tool works with both blocked. */
  ok(f + ": still one self-contained file", !/<link[^>]+rel="?stylesheet/i.test(h) &&
    Array.from(h.matchAll(/<script[^>]+src="([^"]+)"/gi))
      .every(m => /googlesyndication\.com/.test(m[1]) || m[1] === "/assets/js/pin-recent.js" || m[1] === "/assets/js/ac-visit.js"));
  ok(f + ": still no network call of its own",
    ["fetch(", "XMLHttpRequest", "sendBeacon", "new WebSocket", "EventSource"]
      .every(t => inline.join("\n").indexOf(t) === -1));
});

const readme = read("README.md");
ok("README names this guard", /dev-sql-password-timestamp-edges/.test(readme));
const testFiles = fs.readdirSync(path.join(ROOT, "tests")).filter(f => /\.test\.js$/.test(f));
/* 105 since 2026-12-17: llms-full (the four-part plain-text copy of the
   site) joined the 104 that came with guides-batch9 (the five audit
   guides), guides-308 (the /guides.html -> /guides/ rule), sitemap-lastmod
   (every row dated by its own file's last commit) and noindex-headers (the
   three repository files stay out of search results). */
ok("the suite is 110 files", testFiles.length === 110, testFiles.length);
  ok("the README counts agree with the tree", /all 110 files, 121 tests/.test(readme) && /\*\*110 test files, 121 tests\.\*\*/.test(readme));

if (failures) {
  console.error("\n" + failures + " edge-case check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll checks passed (3 fixes: prefixed SQL literals and the window frame, a length that is not a number, nanosecond precision and the page's own output).");
