/* The seven-language tables moved out of index.html (2026-12-08, Wave 1 speed work):
   the English runtime copy lives inline as `var DEN = {...}` and the other six
   languages ship as /i18n/{ko,ja,zh,es,vi,id}.json, fetched only when that language
   is chosen. These helpers rebuild the old `var L = {...}; var D = {...};` text from
   the shipped files, so every existing check keeps reading the data the site serves. */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");
const LANGS = ["ko", "ja", "zh", "es", "vi", "id"];

function derived(k) {
  return k.indexOf("l19.") === 0 || k.indexOf("faq.") === 0 || k.indexOf("chat.") === 0 || k === "foot.faq";
}

function balanced(src, startMarker) {
  const start = src.indexOf(startMarker);
  if (start < 0) return null;
  const from = src.indexOf("{", start);
  let depth = 0, inStr = false, quote = "", esc = false;
  for (let i = from; i < src.length; i += 1) {
    const c = src.charAt(i);
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === "\\") { esc = true; continue; }
      if (c === quote) inStr = false;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { inStr = true; quote = c; continue; }
    if (c === "{") depth += 1;
    else if (c === "}") { depth -= 1; if (depth === 0) return new Function("return " + src.slice(from, i + 1))(); }
  }
  return null;
}

let cache = null;

function load() {
  if (cache) return cache;
  const packs = {};
  LANGS.forEach((code) => {
    packs[code] = JSON.parse(fs.readFileSync(path.join(ROOT, "i18n", code + ".json"), "utf8"));
  });
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const den = balanced(html, "var DEN = {") || {};

  const lKeys = [];
  const seenL = {};
  const dKeys = [];
  const seenD = {};
  LANGS.forEach((code) => {
    const p = packs[code];
    Object.keys(p.D || {}).forEach((k) => {
      if (!seenD[k]) { seenD[k] = 1; dKeys.push(k); }
      if (derived(k) && !seenL[k]) { seenL[k] = 1; lKeys.push(k); }
    });
    Object.keys(p.L || {}).forEach((k) => {
      if (!seenL[k]) { seenL[k] = 1; lKeys.push(k); }
    });
  });
  Object.keys(den).forEach((k) => { if (!seenD[k]) { seenD[k] = 1; dKeys.push(k); } });

  const L = {};
  const D = {};
  lKeys.forEach((k) => {
    L[k] = LANGS.map((code) => {
      const p = packs[code];
      const v = derived(k) ? (p.D || {})[k] : (p.L || {})[k];
      return typeof v === "string" ? v : "";
    });
  });
  dKeys.forEach((k) => {
    const row = [typeof den[k] === "string" ? den[k] : ""];
    LANGS.forEach((code) => {
      const v = (packs[code].D || {})[k];
      row.push(typeof v === "string" ? v : "");
    });
    D[k] = row;
  });
  cache = { packs, den, L, D };
  return cache;
}

/* the old `var L = {...}` / `var D = {...}` source text, 4-space indent, so the
   regexes that used to read it out of index.html keep working unchanged */
function literal(name) {
  const data = load();
  const table = name === "L" ? data.L : data.D;
  let out = "  var " + name + " = {\n";
  Object.keys(table).forEach((k) => {
    out += "    " + JSON.stringify(k) + ": [" + table[k].map((v) => JSON.stringify(v)).join(", ") + "],\n";
  });
  out += "  };\n";
  return out;
}

function read(name) {
  return name === "L" ? load().L : load().D;
}

/* index.html without the dictionary, with the dictionary spliced back in — a drop-in
   replacement for `fs.readFileSync(... index.html)` in the older checks */
function attach(html) {
  if (html.indexOf("/* ---------- static copy: [ko, ja, zh, es, vi, id] ---------- */") !== -1) return html;
  const sTag = '<script id="live8-i18n">';
  const s0 = html.indexOf(sTag);
  if (s0 < 0) return html;
  const marker = "/* ---------- registry: [selector, key, mode] ---------- */";
  const at = html.indexOf(marker, s0);
  if (at < 0) return html;
  return html.slice(0, at) + literal("L") + "\n" + literal("D") + "\n" + html.slice(at);
}

function readIndex(file) {
  return attach(fs.readFileSync(file, "utf8")) + desks(file);
}

/* Wave D speed work (2026-12-08): the eight Live 12-19 desks moved out of
   index.html into assets/js/, and the page loads each file the first time its
   section comes near the viewport. The checks keep reading the code the site
   serves, so the same marked blocks are spliced back here, in the same order,
   under the same <script id="..."> tags they used to have inline. */
const DESKS = [
  "live10-features", "live11-features",
  "live12-features", "live13-features", "live14-features", "live15-features",
  "live16-features", "live17-features", "live18-features", "live19-features",
  "live20-signals"
];

function desks(file) {
  const root = path.dirname(path.resolve(file));
  let out = "";
  DESKS.forEach((id) => {
    const f = path.join(root, "assets", "js", id + ".js");
    if (!fs.existsSync(f)) return;
    out += '<script id="' + id + '">' + fs.readFileSync(f, "utf8") + "</script>\n";
  });
  return out;
}

module.exports = { read, literal, attach, readIndex, load, LANGS, DESKS };
