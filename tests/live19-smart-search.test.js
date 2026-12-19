#!/usr/bin/env node
/* =====================================================================
   The Live 19 smart search — the #l19Search box, 2026-12-20.

   What the owner asked for: type a sentence the way you would ask an
   assistant ("combine pdf", "사기 디엠 확인", "is this dm a scam",
   "check whale", "솔라나 지갑", "사진 용량 줄이기") and the right tool
   sits on top with a ✨ Best match badge and a short reason.

   What this test holds down:
     1. The engine: stop-words, Korean particles, synonyms and intents,
        edit-distance typo fixes (scamm, wlaet, pdff, regx) and the
        required natural-language queries each land on the right tool.
     2. Korean ↔ English: Korean words find the same tools with or without
        the Korean language pack loaded.
     3. /dev/ and /easy/ pages are in the search pool (combine pdf → PDF
        merge, 사진 용량 줄이기 → Image Compressor, QR code → QR generator).
     4. The result list: top-3 get a ✨ badge and a Matches "…" reason,
        example chips show while the box is empty and hide when typing,
        the Enter key opens/focuses the #1 tool, Escape clears.
     5. Existing filters (All / Commands / Classic / Live 19) still filter.
     6. Every new label has seven translations, the markup is static (no
        bare English), and nothing in the smart path fetches a network URL.

   Run:  node tests/live19-smart-search.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var ROOT = path.join(__dirname, "..");
var html = require("./helpers/i18n-dict").readIndex(path.join(ROOT, "index.html"));
var rawHome = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
var failures = 0;

function ok(label, cond, detail) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 500))); }
}
function check(label, actual, expected) {
  var good = JSON.stringify(actual) === JSON.stringify(expected);
  if (!good) failures++;
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) + (good ? "" : " (expected " + JSON.stringify(expected) + ")"));
}

/* ---------- the Live 19 script as the page ships it ---------- */
var tag = '<script id="live19-features">';
var start = html.indexOf(tag) + tag.length;
var end = html.indexOf("</script>", start);
var script = html.slice(start, end);
ok("index.html ships the Live 19 script", start > tag.length && end > start);

/* ---------- commands from #tools in the real page ---------- */
var secStart = rawHome.indexOf('<section id="tools"');
var secEnd = rawHome.indexOf("</section>", secStart);
var sec = rawHome.slice(secStart, secEnd);
var cards = sec.match(/<a class="tool[^"]*"[^>]*>[\s\S]*?<\/a>/g) || [];
var CMDS = [];
cards.forEach(function (c) {
  var m = c.match(/class="cmd"[^>]*>([\s\S]*?)<\/span>\s*<p class="what">([\s\S]*?)<\/p>/);
  if (!m) return;
  var cmd = m[1].replace(/<[^>]+>/g, "").trim();
  var name = (cmd.match(/\/([a-z]+)/) || [])[1];
  if (!name) return;
  CMDS.push({ cmd: "/" + name, what: m[2].replace(/<[^>]+>/g, "").trim(), at: "#tools" });
});
check("24 bot commands parsed from #tools", CMDS.length, 24);

/* ---------- tiny DOM / window for the page script ---------- */
function makeEl(id) {
  return {
    id: id, innerHTML: "", textContent: "", hidden: false, value: "", title: "",
    listeners: {}, style: {}, focused: false, attrs: {},
    classList: { _c: {}, add: function (c) { this._c[c] = 1; }, remove: function (c) { delete this._c[c]; } },
    addEventListener: function (t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); },
    setAttribute: function (k, v) { this.attrs[k] = String(v); },
    getAttribute: function (k) { return this.attrs[k] === undefined ? null : this.attrs[k]; },
    querySelector: function () { return null; },
    querySelectorAll: function () { return []; },
    scrollIntoView: function () {}, focus: function () { this.focused = true; }
  };
}
var els = {};
["l19Search", "l19Clear", "l19Results", "l19Panels", "l19Sugg", "l19Dash", "l19Presets", "l19Recent",
  "l19Filters", "l19Tabs", "l19Msg", "l19Star", "l19Ca", "l19Form", "l19AllBtn"].forEach(function (id) { els[id] = makeEl(id); });
for (var i = 1; i <= 10; i++) { els["l19Grid" + i] = makeEl("l19Grid" + i); els["live19Suite" + i] = makeEl("live19Suite" + i); els["l19Tab" + i] = makeEl("l19Tab" + i); }

var toolCards = CMDS.map(function (c) {
  return {
    querySelector: function (sel) {
      if (sel === ".cmd") return { textContent: c.cmd };
      if (sel === ".what") return { textContent: c.what };
      return null;
    }
  };
});
var docListeners = {};
var fakeDocument = {
  readyState: "complete",
  getElementById: function (id) { return els[id] || null; },
  querySelectorAll: function (sel) {
    if (sel === "#tools .tool") return toolCards;
    return [];
  },
  querySelector: function () { return null; },
  addEventListener: function (t, fn) { (docListeners[t] = docListeners[t] || []).push(fn); }
};

var LABELS = {
  "l19.best": "✨ Best match",
  "l19.top": "✨ Top pick",
  "l19.matchWhy": 'Matches "{terms}"',
  "l19.try": "Try",
  "l19.dev": "Dev tool",
  "l19.easy": "Easy tool",
  "l19.quick": "Quick tool",
  "l19.commands": "Commands",
  "l19.classic": "Classic desks",
  "l19.new": "Live 19",
  "l19.results": "tools matched",
  "l19.refine": "refine the search",
  "l19.searchEmpty": "No tool matches that. Try a suite name or /command.",
  "l19.recent": "Recent",
  "l19.all": "All"
};
var win = {
  AutoCatI18n: {
    lang: "en",
    t: function (k, vars) {
      var s = LABELS[k] === undefined ? k : LABELS[k];
      if (vars) s = s.replace(/\{(\w+)\}/g, function (m, n) { return vars[n] === undefined ? m : vars[n]; });
      return s;
    },
    onChange: function (fn) { this._cb = fn; }
  },
  location: { href: "https://autocatsol.com/", hash: "", pathname: "/" }
};
new Function("window", "document", script)(win, fakeDocument);
var S = win.AutoCatL19Search;
ok("window.AutoCatL19Search is exported", !!S && typeof S.rank === "function" && typeof S.tokenize === "function");

/* ---------- 1 · tokenizer, distance, synonyms ---------- */
check("stop-words drop from an English question", S.tokenize("is this dm a scam"), ["dm", "scam"]);
check("Korean particle and 요청 words strip", S.tokenize("지갑을 확인해줘"), ["지갑", "확인"]);
check("slash commands survive as words", S.tokenize("/whale"), ["whale"]);
ok("edit distance counts one edit", S.distance("scamm", "scam") === 1 && S.distance("pdff", "pdf") === 1 && S.distance("regx", "regex") === 1);
ok("edit distance handles a transposition", S.distance("scma", "scam") === 1 && S.distance("wlaet", "wallet") === 2);

/* ---------- 2 · the ranking engine on all 211 searchable entries ---------- */
var ALL = S.build(CMDS);
var CORE = S.core(CMDS);
check("core index is 24 commands + 52 classic + 100 tools", CORE.length, 176);
ok("the pool adds the /dev/ pages and quick tools", ALL.length === CORE.length + S.extra().length && S.extra().length >= 32, S.extra().length);
function top(q) { var r = S.rank(q, ALL); return r.length ? r[0] : null; }
function top3(q) { return S.rank(q, ALL).slice(0, 3); }

var t1 = top("combine pdf");
ok('"combine pdf" → Merge & Split PDF Files (/dev/pdf-merge)',
  !!t1 && t1.item.at === "/dev/pdf-merge" && /PDF/i.test(t1.item.name), t1 && t1.item);
ok('"combine pdf" reason shows combine · pdf', !!t1 && t1.matched.indexOf("combine") !== -1 && t1.matched.indexOf("pdf") !== -1, t1 && t1.matched);

var t2 = top("사기 디엠 확인");
ok('"사기 디엠 확인" → Wallet Scam Audit (#auditPanel)',
  !!t2 && t2.item.at === "#auditPanel" && /scam/i.test(t2.item.name), t2 && t2.item);
ok('"사기 디엠 확인" reason lists all three words',
  !!t2 && t2.matched.length === 3 && t2.matched.indexOf("사기") !== -1 && t2.matched.indexOf("디엠") !== -1 && t2.matched.indexOf("확인") !== -1, t2 && t2.matched);

var t3 = top("is this dm a scam");
ok('"is this dm a scam" → Wallet Scam Audit', !!t3 && t3.item.at === "#auditPanel", t3 && t3.item);
ok('"is this dm a scam" reason = dm · scam', !!t3 && t3.matched.join(" ") === "dm scam", t3 && t3.matched);

var t4 = top("check whale");
ok('"check whale" → /whale command', !!t4 && t4.item.name === "/whale" && t4.item.kind === "cmd", t4 && t4.item);
ok('"check whale" reason = check · whale', !!t4 && t4.matched.join(" ") === "check whale", t4 && t4.matched);

var t5 = top("솔라나 지갑");
ok('"솔라나 지갑" → /wallet command', !!t5 && t5.item.name === "/wallet", t5 && t5.item);

var t6 = top("사진 용량 줄이기");
ok('"사진 용량 줄이기" → Image Compressor (/dev/image-compressor)', !!t6 && t6.item.at === "/dev/image-compressor", t6 && t6.item);
ok('"사진 용량 줄이기" reason lists all three words', !!t6 && t6.matched.length === 3, t6 && t6.matched);

var t7 = top("pdf merge");
ok('"pdf merge" → /dev/pdf-merge', !!t7 && t7.item.at === "/dev/pdf-merge", t7 && t7.item);
var t8 = top("scam DM");
ok('"scam DM" → Wallet Scam Audit', !!t8 && t8.item.at === "#auditPanel", t8 && t8.item);
var t9 = top("QR code");
ok('"QR code" → QR Code Generator (/dev/qr-generator)', !!t9 && t9.item.at === "/dev/qr-generator", t9 && t9.item);
var t10 = top("고래");
ok('"고래" → /whale', !!t10 && t10.item.name === "/whale", t10 && t10.item);
var t11 = top("지갑");
ok('"지갑" → /wallet', !!t11 && t11.item.name === "/wallet", t11 && t11.item);

/* ---------- 3 · typo tolerance ---------- */
var ty = top("scamm");
ok('typo "scamm" lands on a scam tool with corrected reason "scam"',
  !!ty && ty.matched.indexOf("scam") !== -1 && /scam|rug|honeypot/i.test(ty.item.name), ty && [ty.item.name, ty.matched]);
var tw = top("wlaet");
ok('typo "wlaet" lands on wallet or whale', !!tw && (/^\/wallet$/.test(tw.item.name) || /^\/whale$/.test(tw.item.name)), tw && tw.item);
var tp = top("pdff");
ok('typo "pdff" → PDF merge', !!tp && tp.item.at === "/dev/pdf-merge" && tp.matched.indexOf("pdf") !== -1, tp && [tp.item.name, tp.matched]);
var tr = top("regx");
ok('typo "regx" → Regex Tester', !!tr && tr.item.at === "/dev/regex-tester" && tr.matched.indexOf("regex") !== -1, tr && [tr.item.name, tr.matched]);

/* nonsense finds nothing */
check('nonsense "zxqvbnm" finds nothing', S.rank("zxqvbnm", ALL).length, 0);

/* best-match reasons never exceed three terms */
ok("matched terms are capped for display", top3("combine pdf").every(function (r) { return r.matched.length <= 3; }));

/* ---------- 4 · DOM: examples, best match badge, Enter ---------- */
var sugg = els.l19Sugg;
ok("example chips render while the box is empty", /data-example="pdf merge"/.test(sugg.innerHTML) &&
  /data-example="scam DM"/.test(sugg.innerHTML) && /data-example="check whale"/.test(sugg.innerHTML) &&
  /data-example="QR code"/.test(sugg.innerHTML), sugg.innerHTML);
ok("the example row carries its Try label", sugg.innerHTML.indexOf(">Try<") !== -1, sugg.innerHTML.slice(0, 120));
ok("suggestion row is visible at rest", sugg.hidden === false);
check("filters still count 176 / 24 / 52 / 100", [els.l19Filters.innerHTML.indexOf(">176<") !== -1,
  els.l19Filters.innerHTML.indexOf(">24<") !== -1, els.l19Filters.innerHTML.indexOf(">52<") !== -1,
  els.l19Filters.innerHTML.indexOf(">100<") !== -1], [true, true, true, true]);

var search = els.l19Search;
var inputFn = (search.listeners.input || [])[0];
var keyFn = (search.listeners.keydown || [])[0];
var clickFn = (docListeners.click || [])[0];
ok("search binds input, keydown and document click", !!inputFn && !!keyFn && !!clickFn);

search.value = "사기 디엠 확인";
inputFn();
var res = els.l19Results;
ok("typing opens the results and hides the panels + example row", res.hidden === false && els.l19Panels.hidden === true && sugg.hidden === true);
ok("top result gets the ✨ Best match badge", res.innerHTML.indexOf("is-best") !== -1 && res.innerHTML.indexOf("✨ Best match") !== -1, res.innerHTML.slice(0, 400));
ok("result carries the short reason", res.innerHTML.indexOf('Matches &quot;사기 · 디엠 · 확인&quot;') !== -1 || res.innerHTML.indexOf('Matches "사기 · 디엠 · 확인"') !== -1, res.innerHTML.slice(0, 600));
ok("Wallet Scam Audit is listed first", res.innerHTML.indexOf("Wallet Scam Audit") !== -1 && res.innerHTML.indexOf("Wallet Scam Audit") < res.innerHTML.indexOf("/check"));

search.value = "combine pdf";
inputFn();
ok("combine pdf renders the PDF merge result with Best match", res.innerHTML.indexOf("Merge &amp; Split PDF Files") !== -1 &&
  res.innerHTML.indexOf("✨ Best match") !== -1 && res.innerHTML.indexOf("/dev/pdf-merge") !== -1, res.innerHTML.slice(0, 500));

/* Enter opens the #1 recommendation */
var prevented = 0;
keyFn({ key: "Enter", preventDefault: function () { prevented++; } });
check("Enter opened the top /dev tool address", win.location.href, "/dev/pdf-merge");
ok("Enter prevented the default form submit behaviour", prevented === 1);
check("opening a result clears the search box", search.value, "");
check("closing results shows the example chips again", sugg.hidden, false);

/* Enter on a hash result (classic / quick panel) */
search.value = "사기 디엠 확인";
inputFn();
keyFn({ key: "Enter", preventDefault: function () {} });
check("Enter on a panel result targets its hash", win.location.hash, "#auditPanel");

/* Enter on a bot command result scrolls to #tools (no navigation) */
win.location.href = "https://autocatsol.com/";
win.location.hash = "";
search.value = "check whale";
inputFn();
ok("check whale shows /whale first in DOM", res.innerHTML.indexOf("/whale") !== -1 && res.innerHTML.indexOf("✨ Best match") !== -1);
keyFn({ key: "Enter", preventDefault: function () {} });
check("command Enter does not navigate away", win.location.href, "https://autocatsol.com/");

/* Escape clears */
search.value = "QR code";
inputFn();
keyFn({ key: "Escape", preventDefault: function () {} });
check("Escape clears the search box", search.value, "");
check("Escape closes results and shows examples", [els.l19Results.hidden, sugg.hidden], [true, false]);

/* example chip click fills the box and searches */
var chip = { getAttribute: function (k) { return k === "data-example" ? "QR code" : null; }, closest: function () { return this; } };
var evt = { target: { closest: function (sel) { return sel === "[data-example]" ? chip : null; } }, preventDefault: function () {} };
clickFn(evt);
check("clicking an example chip fills the search", search.value, "QR code");
ok("...and renders the QR result", res.innerHTML.indexOf("QR Code Generator") !== -1, res.innerHTML.slice(0, 400));
ok("...and focuses the search box", search.focused === true);

/* filter still narrows results */
var filterBtn = { getAttribute: function (k) { return k === "data-filter" ? "cmd" : null; }, closest: function () { return this; } };
clickFn({ target: { closest: function (sel) { return sel === "[data-filter]" ? filterBtn : null; } }, preventDefault: function () {} });
search.value = "";
inputFn();
ok("Commands filter shows the bot commands", res.innerHTML.indexOf("/price") !== -1 && res.innerHTML.indexOf("/whale") !== -1 && res.innerHTML.indexOf("24") !== -1, res.innerHTML.slice(0, 300));
/* put the filter back to all via its button */
var allBtn = { getAttribute: function (k) { return k === "data-filter" ? "all" : null; }, closest: function () { return this; } };
clickFn({ target: { closest: function (sel) { return sel === "[data-filter]" ? allBtn : null; } }, preventDefault: function () {} });

/* ---------- 5 · markup, i18n and no network in the smart path ---------- */
ok("index.html carries the #l19Sugg row once", rawHome.split('id="l19Sugg"').length - 1 === 1);
ok("index.html styles the suggestion chips and Best match", rawHome.indexOf(".l19-sg{") !== -1 && rawHome.indexOf(".l19-r.is-best{") !== -1 && rawHome.indexOf(".l19-why{") !== -1);
ok("the mobile rule keeps the example row on one line (scrollable)", /@media\(max-width:560px\)\{[\s\S]*?\.l19-sugg\{[^}]*\}/.test(rawHome));
ok("the placeholder now invites natural language", rawHome.indexOf("Ask anything") !== -1 && rawHome.indexOf("name, suite or /command") === -1);
ok("Enter wiring is present in the script", script.indexOf('key === "Enter"') !== -1 && script.indexOf("activateResult(lastRanked[0])") !== -1);
ok("the result markup carries the reason row", script.indexOf("l19.matchWhy") !== -1 && script.indexOf("l19-badge") !== -1 && script.indexOf("l19-why") !== -1);
var smartBlock = script.slice(script.indexOf("/* >>> live19-smart-search data */"), script.indexOf("/* <<< live19-smart-search engine */") + 36);
ok("the smart path adds no fetch", smartBlock.length > 10000 && smartBlock.indexOf("fetch(") === -1 && smartBlock.indexOf("XMLHttpRequest") === -1);

var dict = require("./helpers/i18n-dict").read(path.join(ROOT, "index.html"));
["l19.best", "l19.top", "l19.matchWhy", "l19.try", "l19.dev", "l19.easy", "l19.quick", "l19.searchPh"].forEach(function (k) {
  var row = dict[k] || [];
  ok(k + " has seven translations", row.length === 7 && row.every(function (v) { return typeof v === "string" && v.trim().length > 0; }), row);
});
var koRow = dict["l19.best"] || [];
ok("Korean label is real Korean", /최고 추천/.test(koRow[1] || ""), koRow[1]);
ok("English label is Best match", /Best match/.test((dict["l19.best"] || [])[0] || ""), dict["l19.best"]);

if (failures) {
  console.error("\n" + failures + " smart-search check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 19 smart-search checks passed.");
