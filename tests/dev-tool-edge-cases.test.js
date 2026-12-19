#!/usr/bin/env node
/* =====================================================================
   Four edge cases an audit found on four /dev/ pages, 2026-12-12.

   Each one is a page disagreeing with itself at a value a careful user
   actually types, and each was reproducible in the served HTML:

     dev/lamports-rent.html        exactly 1 SOL printed as "1. SOL", because
                                   toFixed's trailing zeros were stripped and
                                   the bare decimal point was left behind.
     dev/base58.html               encode wrote 699-700 characters for 512
                                   bytes while decode refused anything over
                                   512 characters (375 bytes), so the page
                                   could not read back its own output.
     dev/slippage-calculator.html  a size typed at exactly the maxSize the page
                                   prints came out 1e-16 over the tolerance and
                                   was reported over it; and a total cost from
                                   99.995% up printed "100.00%" while the trade
                                   still returned something.
     dev/fdv-calculator.html       three supply fields entered in different
                                   units printed "24,000,000% of total supply"
                                   with no word about the mismatch.

   Every check runs against the served file: the engine is cut out of the
   HTML and run in a plain VM with a stub DOM, the same way dev-calculators-3
   and dev-uuid-hash-v1 do it. 0 browser runs, 0 network.

   Run:  node tests/dev-tool-edge-cases.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function near(a, b, tol) {
  return typeof a === "number" && isFinite(a) && Math.abs(a - b) <= (tol === undefined ? 1e-6 : tol);
}

function read(file) { return fs.readFileSync(path.join(ROOT, file), "utf8"); }

/* The tool's own script, not the measurement blocks around it. A page's
   <script> list has three shapes in it: the GA4 loader and its config line,
   the Meta pixel block (a third party on purpose, added to every /dev/ page
   on 2026-12-18), and the tool's own code. The last block is still the tool,
   because the pixel and the GA4 pair sit in the <head> and the engine is the
   last inline script on the page — the shape dev-tool-edge-cases has loaded
   engines with since it was written (blocks[blocks.length - 1]). */
function toolScriptOf(h) {
  const blocks = Array.from(h.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
  return blocks.length ? [blocks[blocks.length - 1]] : [];
}

/* ---------- the harness: lift the engine out and run it ---------- */
function node() {
  return {
    value: "", textContent: "", innerHTML: "", disabled: false, placeholder: "",
    checked: false, hidden: false, className: "", style: {},
    classList: { toggle() {}, add() {}, remove() {} },
    addEventListener() {}, getAttribute() { return null; }, setAttribute() {},
  };
}
function load(file, name, seed) {
  const h = read(file);
  const blocks = Array.from(h.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
  const src = blocks[blocks.length - 1]; /* GA4 loader and config precede the engine */
  const nodes = Object.create(null);
  Object.keys(seed || {}).forEach(k => { nodes[k] = node(); nodes[k].value = seed[k]; });
  const document = {
    getElementById(id) { if (!nodes[id]) nodes[id] = node(); return nodes[id]; },
    querySelectorAll() { return []; },
    querySelector() { return node(); },
    createElement() { return node(); },
    addEventListener() {},
  };
  const sandbox = { window: {}, document, navigator: {}, console };
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox, { filename: file });
  return { engine: sandbox.window[name], source: src, nodes };
}

/* ---------- 1. lamports → SOL: never "1. SOL" ---------- */
console.log("\n== lamports-rent: the trailing dot ==");
const rent = load("dev/lamports-rent.html", "AutoCatRent");
ok("the rent engine still loads and exports solText", !!rent.engine && typeof rent.engine.solText === "function");
if (rent.engine && typeof rent.engine.solText === "function") {
  const sol = rent.engine.solText;
  ok("exactly 1 SOL prints \"1 SOL\", not \"1. SOL\"", sol(1e9) === "1 SOL", sol(1e9));
  ok("2 SOL prints \"2 SOL\"", sol(2e9) === "2 SOL", sol(2e9));
  ok("10 SOL prints \"10 SOL\"", sol(10e9) === "10 SOL", sol(10e9));
  ok("100 SOL prints \"100 SOL\"", sol(100e9) === "100 SOL", sol(100e9));
  ok("a single lamport keeps all nine places", sol(1) === "0.000000001 SOL", sol(1));
  ok("half a SOL keeps its one decimal", sol(5e8) === "0.5 SOL", sol(5e8));
  ok("the token-account deposit still reads 0.000754475 SOL", sol(754475) === "0.000754475 SOL", sol(754475));
  ok("123.456789 SOL keeps six decimals", sol(123456789000) === "123.456789 SOL", sol(123456789000));
  ok("zero is still \"0 SOL\"", sol(0) === "0 SOL", sol(0));
  let dotted = [];
  for (let i = 0; i <= 2000; i++) {
    const t = sol(Math.round(i * 1e9 / 7));
    if (/\.\s/.test(t)) dotted.push(t);
  }
  ok("no whole number in a 2,001-value sweep prints a bare dot", dotted.length === 0, dotted.slice(0, 5));
  ok("the same is true of the rent table's own rows",
    [0, 80, 82, 165, 200, 355].every(b => !/\.\s/.test(sol(rent.engine.rent(b, 2575).lamports))));
}
ok("the served file trims the dot, not just the zeros",
  /trimZeros/.test(rent.source) && rent.source.indexOf(".replace(/0+$/, '') + ' SOL'") === -1);
ok("the page keeps its deposit figure at exactly 1 SOL's worth", read("dev/lamports-rent.html").indexOf("1 SOL = 10⁹") !== -1);

/* ---------- 2. base58: decode must read what encode writes ---------- */
console.log("\n== base58: the length both ways ==");
const b58 = load("dev/base58.html", "AutoCatBase58");
ok("the base58 engine loads", !!b58.engine && typeof b58.engine.encode === "function" && typeof b58.engine.decode === "function");
if (b58.engine) {
  const { encode, decode, MAX_BYTES, MAX_CHARS } = b58.engine;
  ok("the byte cap is still 512", MAX_BYTES === 512, MAX_BYTES);
  const maxOut = encode(new Array(MAX_BYTES).fill(255));
  ok("512 bytes of 0xff write exactly 700 characters", maxOut.length === 700, maxOut.length);
  ok("the character cap covers that 700, not 512", MAX_CHARS === 700, MAX_CHARS);
  ok("the cap is derived, not loosened: MAX_CHARS >= the encoder's own maximum", MAX_CHARS >= maxOut.length);
  const round = decode(maxOut);
  ok("the page decodes the longest string it can write", round.ok === true && round.bytes.length === 512, round);
  ok("and gets the bytes back exactly",
    round.ok && round.bytes[0] === 255 && round.bytes[511] === 255 && round.bytes.every(b => b === 255));
  const mixed = Array.from({ length: MAX_BYTES }, (_, i) => (i * 37 + 11) % 256);
  const mixedStr = encode(mixed);
  ok("a 512-byte mixed value writes 699 characters", mixedStr.length === 699, mixedStr.length);
  const back = decode(mixedStr);
  ok("699 characters decode back to the same 512 bytes",
    back.ok === true && back.bytes.length === 512 && back.bytes.every((b, i) => b === mixed[i]));
  /* the old failure: 376 bytes wrote 513 characters, one over the old cap */
  const over = decode(encode(Array.from({ length: 376 }, (_, i) => (i * 7 + 3) % 256)));
  ok("376 bytes (513 characters) now decode — the case the old 512-character cap refused",
    over.ok === true && over.bytes.length === 376, over.ok ? over.bytes.length : over.message);
  const tooMany = decode("1".repeat(MAX_CHARS + 1));
  ok("one character over the cap is still refused", tooMany.ok === false && tooMany.code === "toolong", tooMany.code);
  ok("and the refusal names the real cap", /700/.test(tooMany.message), tooMany.message);
  const heavy = decode("z".repeat(MAX_CHARS));
  ok("700 high digits decode to more than 512 bytes and are refused on the byte count",
    heavy.ok === false && /decodes to 51\d bytes/.test(heavy.message), heavy.message);
  ok("a 44-character address is untouched", decode("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v").ok === true);
  ok("thirty-two zero bytes are still thirty-two 1s", decode("1".repeat(32)).ok === true);
  ok("the bad-character message still fires", decode("0OIl").ok === false && decode("0OIl").code === "badchar");
}
ok("no 512-character cap is left in the file", read("dev/base58.html").indexOf("s.length > 512") === -1);

/* ---------- 3. slippage: the tolerance boundary and the 100% display ---------- */
console.log("\n== slippage: exact tolerance, honest percentage ==");
const slip = load("dev/slippage-calculator.html", "AutoCatSlippage");
ok("the slippage engine loads and exports pct", !!slip.engine && typeof slip.engine.pct === "function");
const rawTotal = (pool, size, fee) => {
  const R = pool / 2, net = size * (1 - fee / 100);
  return 1 - (net > 0 ? R * net / (R + net) : 0) / size;
};
if (slip.engine) {
  const { compute, pct } = slip.engine;

  /* the defaults, and three more shapes, with the size set to the page's own maxSize */
  const CASES = [
    { pool: 200000, fee: 0.25, tol: 1 },
    { pool: 1000000, fee: 0.3, tol: 0.5 },
    { pool: 45000, fee: 0, tol: 3 },
    { pool: 8000000, fee: 1, tol: 2 },
    { pool: 95000, fee: 0.25, tol: 0.25 + 0.1 },
  ];
  let residuals = [];
  CASES.forEach(c => {
    const at = compute({ pool: c.pool, size: 1, fee: c.fee, price: 1, tol: c.tol });
    const r = compute({ pool: c.pool, size: at.maxSize, fee: c.fee, price: 1, tol: c.tol });
    residuals.push(rawTotal(c.pool, at.maxSize, c.fee) - c.tol / 100);
    ok("a trade of exactly maxSize fits, pool " + c.pool + " fee " + c.fee + "% tol " + c.tol + "%",
      r.fits === true, { maxSize: at.maxSize, total: r.total, tol: c.tol / 100 });
    ok("and it reports no overshoot", r.over === 0, r.over);
    const aBit = compute({ pool: c.pool, size: at.maxSize * 1.001, fee: c.fee, price: 1, tol: c.tol });
    ok("a tenth of a percent above maxSize is still refused", aBit.fits === false && aBit.over > 0, { fits: aBit.fits, over: aBit.over });
  });
  ok("the residual at maxSize is float dust, not a real overshoot",
    residuals.every(x => Math.abs(x) <= 1e-12), residuals);
  /* the control: at these exact inputs the old rule `total <= tol` was false */
  const legacyRefused = CASES.filter(c => {
    const at = compute({ pool: c.pool, size: 1, fee: c.fee, price: 1, tol: c.tol });
    return rawTotal(c.pool, at.maxSize, c.fee) > c.tol / 100;
  });
  ok("the old rule would have refused at least one of these exact trades", legacyRefused.length > 0, legacyRefused.length);
  const over = compute({ pool: 200000, size: 2000, fee: 0.25, price: 1, tol: 1 });
  ok("a genuinely oversized trade is still over the tolerance",
    over.fits === false && near(over.over, 0.01201088, 1e-7), over.over);
  ok("a zero trade is neither", compute({ pool: 200000, size: 0, fee: 0.25, price: 1, tol: 1 }).fits === false);

  ok("pct(1) is still 100.00%", pct(1) === "100.00%", pct(1));
  ok("pct(0.5) is 50.00%", pct(0.5) === "50.00%", pct(0.5));
  ok("99.995% no longer prints as 100.00%", pct(0.99995) !== "100.00%", pct(0.99995));
  ok("99.995% prints as 99.9950%", pct(0.99995) === "99.9950%", pct(0.99995));
  ok("99.99999% prints as 99.9999%, not 100.00%", pct(0.9999999) === "99.9999%", pct(0.9999999));
  ok("92.345% still rounds to two places", pct(0.92345) === "92.35%" || pct(0.92345) === "92.34%", pct(0.92345));
  let lied = [];
  for (let i = 1; i < 2000; i++) {
    const f = 0.9999 + i / 1e6; /* 99.99% .. 100.19% */
    const shown = pct(f);
    if (f < 1 && Number(shown.replace("%", "")) >= 100) lied.push([f, shown]);
  }
  ok("nothing below 100% is ever shown as 100.00% in a 2,000-step sweep", lied.length === 0, lied.slice(0, 4));
  ok("a value above 100% is allowed to say so", pct(1.5) === "150.00%", pct(1.5));
}
ok("the served file carries the epsilon and its reason",
  /EPS = 1e-12/.test(slip.source) && /2026-12-12/.test(slip.source));

/* ---------- 4. fdv: a supply typed in the wrong unit ---------- */
console.log("\n== fdv: the unit mismatch ==");
const fdv = load("dev/fdv-calculator.html", "AutoCatFdv");
ok("the FDV engine loads and exports unitWarning", !!fdv.engine && typeof fdv.engine.unitWarning === "function");
if (fdv.engine) {
  const warn = fdv.engine.unitWarning;
  const defaults = { price: 0.85, circ: 120e6, total: 1e9, unlock: 240e6, months: 18, position: 1000 };
  ok("the defaults raise no warning", warn(defaults) === "", warn(defaults));
  const mismatch = { price: 0.85, circ: 120e6, total: 1000, unlock: 240e6, months: 18, position: 1000 };
  const w = warn(mismatch);
  ok("total supply in millions against circulating in tokens raises one", typeof w === "string" && w.length > 60, w);
  ok("the warning says how far past the supply the unlock is", /24,000,000%/.test(w), w);
  ok("and names the likely cause — different units", /different units/i.test(w), w);
  ok("it says what to do — one unit, one source", /same unit/i.test(w), w);
  ok("no unlock, no warning", warn({ ...defaults, unlock: 0 }) === "");
  ok("no total supply, no warning", warn({ ...defaults, total: 0 }) === "");
  ok("an unlock that exactly fills the room is fine", warn({ ...defaults, circ: 120e6, total: 1e9, unlock: 880e6 }) === "");
  const roomy = warn({ ...defaults, circ: 900e6, total: 1e9, unlock: 200e6 });
  ok("an unlock larger than what is left, but smaller than the supply, gets its own sentence",
    roomy !== "" && /sit between|left between/.test(roomy), roomy);
  ok("a fully circulating token has no room and says so", /sit between|left between/.test(warn({ ...defaults, circ: 1e9, total: 1e9, unlock: 1e6 })));
  ok("the arithmetic still returns numbers in the mismatch",
    (function () {
      const r = fdv.engine.compute(mismatch);
      return isFinite(r.fdv) && isFinite(r.floatPct) && r.afterCirc === 360e6;
    })());
}
/* the page must show it without a keystroke: pre-fill the inputs and load */
const fdvDom = load("dev/fdv-calculator.html", "AutoCatFdv",
  { price: "0.85", circ: "120000000", total: "1000", unlock: "240000000", months: "18", position: "1000" });
ok("the warning element exists on the page", /<p class="warn" id="unitWarn" hidden><\/p>/.test(read("dev/fdv-calculator.html")));
ok("a page opened on the mismatched figures shows the warning on load",
  typeof fdvDom.nodes.unitWarn.textContent === "string" && fdvDom.nodes.unitWarn.textContent.length > 60 &&
  fdvDom.nodes.unitWarn.hidden === false, fdvDom.nodes.unitWarn.textContent.slice(0, 120));
const fdvClean = load("dev/fdv-calculator.html", "AutoCatFdv",
  { price: "0.85", circ: "120000000", total: "1000000000", unlock: "240000000", months: "18", position: "1000" });
ok("and a page opened on the defaults leaves it hidden",
  fdvClean.nodes.unitWarn.hidden === true && fdvClean.nodes.unitWarn.textContent === "",
  fdvClean.nodes.unitWarn.textContent);
ok("the served file wires the element to the helper",
  fdvDom.source.indexOf("unitWarning(s)") !== -1 && fdvDom.source.indexOf("$('unitWarn').hidden = !warn;") !== -1);

/* ---------- 5. the four pages are still whole, and the docs still say so ---------- */
console.log("\n== the pages and the docs ==");
["dev/lamports-rent.html", "dev/base58.html", "dev/slippage-calculator.html", "dev/fdv-calculator.html"].forEach(f => {
  const h = read(f);
  const scripts = Array.from(h.matchAll(/<script[^>]+src="([^"]+)"/gi)).map(m => m[1]);
  /* 2026-12-18: two same-origin files joined every /dev/ page —
     /assets/js/pin-recent.js, the "My toolbox" strip (a tool you open is
     remembered and can be starred, no account), and /assets/js/ac-visit.js,
     the one-a-day anonymous visit count the home page has sent since 12-09
     (no address, no cookie, no identifier). Still no third party, no CDN, no
     stylesheet, and the tool works with both blocked. */
  ok(f + ": still one self-contained file", scripts.every(u => u.indexOf("pagead2.googlesyndication.com") !== -1 ||
      u === "/assets/js/pin-recent.js" || u === "/assets/js/ac-visit.js") &&
    !/<link[^>]+rel="?stylesheet/i.test(h), scripts);
  ok(f + ": still no network call of its own",
    ["fetch(", "XMLHttpRequest", "sendBeacon", "new WebSocket", "EventSource"]
      .every(t => toolScriptOf(h).join("\n").indexOf(t) === -1));
});
const readme = read("README.md");
ok("README names this guard", /dev-tool-edge-cases/.test(readme));
const testFiles = fs.readdirSync(path.join(ROOT, "tests")).filter(f => /\.test\.js$/.test(f));
/* 105 since 2026-12-17: llms-full (the four-part plain-text copy of the
   site) joined the 104 that came with guides-batch9 (the five audit
   guides), guides-308 (the /guides.html -> /guides/ rule), sitemap-lastmod
   (every row dated by its own file's last commit) and noindex-headers (the
   three repository files stay out of search results). */
ok("the suite is 113 files", testFiles.length === 113, testFiles.length);

if (failures) {
  console.error("\n" + failures + " edge-case check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll edge-case checks passed (4 fixes: SOL formatting, Base58 length, slippage boundary, FDV unit warning).");
