#!/usr/bin/env node
/* =====================================================================
   Tests for the FAQ section and the floating AutoCat AI helper (2026-12-07).

   Three jobs:

   1. Shape. Ten native <details> accordions with a numbered question and an
      answer each, the bottom-right helper (button, panel, log, chips, form),
      a footer link, and the seven-language copy behind both.

   2. The engine. The helper's matcher is booted headless and asked the words
      the brief names — rug, whale, tps, fee, kelly, bot, ca, airdrop, safe,
      plus Korean, Japanese, Chinese, Spanish, Vietnamese and Indonesian
      questions — and a pasted Solana CA. It must answer from the page's own
      copy and never from a server.

   3. What must not move: 176 tools (26 bot commands, 24 of them on cards + 152 desks), the 18 earlier
      test files' ground rules, no new-build bar, and no live-holder count.

   Run:  node tests/faq-chatbot.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var root = path.join(__dirname, "..");
var html = require("./helpers/i18n-dict").readIndex(path.join(root, "index.html"));

var failures = 0;
function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label + (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}
function check(label, actual, expected) {
  var good = actual === expected;
  if (!good) failures++;
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) +
    (good ? "" : " (expected " + JSON.stringify(expected) + ")"));
}
function count(needle) {
  return html.split(needle).length - 1;
}
function slice(from, to) {
  var a = html.indexOf(from);
  if (a === -1) return "";
  var b = to ? html.indexOf(to, a) : html.length;
  return b === -1 ? html.slice(a) : html.slice(a, b);
}

/* ---------------- 1. the FAQ markup ---------------- */
var faqStart = html.indexOf('<section id="faqSection"');
ok("the FAQ section exists", faqStart !== -1);
var faq = slice('<section id="faqSection"', '<!-- ================= COMMUNITY');
ok("the FAQ sits before the community block", faq.length > 2000 && faq.indexOf("id=\"vote\"") === -1);
check("ten accordion items", (faq.match(/<details class="fc-item"/g) || []).length, 10);
check("every item opens and closes natively", (faq.match(/<\/details>/g) || []).length, 10);
check("ten numbered chips", (faq.match(/class="fc-n"/g) || []).length, 10);
check("the first answer starts open", (faq.match(/<details class="fc-item" open>/g) || []).length, 1);

for (var i = 1; i <= 10; i++) {
  ok("question " + i + " is wired to faq.q" + i, faq.indexOf('data-i18n-key="faq.q' + i + '"') !== -1);
  ok("answer " + i + " is wired to faq.a" + i, faq.indexOf('data-i18n-key="faq.a' + i + '"') !== -1);
}
ok("the FAQ explains the 176 split", faq.indexOf("26 commands") !== -1 && faq.indexOf("152 browser desks") !== -1);
ok("the FAQ carries the real CA", faq.indexOf("D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump") !== -1);
ok("the FAQ names the bot", faq.indexOf("@autocat_sol_ai_bot") !== -1);
ok("the FAQ explains unknown", faq.indexOf("unknown") !== -1);
ok("the FAQ warns about DMs", /will ever DM you first/.test(faq));
ok("the FAQ links the 289 /scan pages", faq.indexOf("289 static pages") !== -1);
ok("the FAQ has a copy-CA button", faq.indexOf("data-fc-copy") !== -1);
ok("the FAQ has an ask-the-cat button", faq.indexOf("data-fc-ask") !== -1);
ok("the footer links the FAQ", html.indexOf('<a href="#faqSection" data-i18n-key="foot.faq">FAQ</a>') !== -1);

/* ---------------- 2. the helper markup ---------------- */
["autocatChatWidget", "autocatChatBtn", "autocatChatPanel", "acwLog", "acwChips", "acwForm", "acwInput", "acwClose", "acwTitle", "acwSub", "acwNote"]
  .forEach(function (id) {
    check('element id="' + id + '"', count('id="' + id + '"'), 1);
  });
var widget = slice('<div id="autocatChatWidget"', "<!--");
ok("the helper starts closed", widget.indexOf('data-acw="false"') !== -1);
ok("the panel starts hidden", /<section id="autocatChatPanel"[^>]*hidden/.test(widget));
ok("the button is a real button with aria", /<button id="autocatChatBtn"[^>]*aria-expanded="false"[^>]*aria-controls="autocatChatPanel"/.test(widget));
ok("the widget is placed after the back-to-top pill", html.indexOf('id="autocatChatWidget"') > html.indexOf('id="toTop"'));
ok("the back-to-top pill is lifted above the bubble", /\.to-top\{bottom:90px\}/.test(html));

/* ---------------- 3. constraints that must not move ---------------- */
ok("171 tools is still the count", html.indexOf("176 tools") !== -1);
ok("26 bot commands / 152 desks still hold", html.indexOf("26 commands") !== -1 && html.indexOf("152 browser desks") !== -1);
check("version.json build stamp is untouched", html.indexOf('var BUILD = "2026-12-08-live20b";') !== -1, true);
["updateBar", "update-bar", "checkBuild", "ub-x", "autocat_build_reload", "AutoCatCheckBuild"]
  .forEach(function (s) { check("no " + s + " came back", count(s), 0); });
check("nothing fetches version.json", count('fetch("version.json'), 0);
ok("the helper never calls a server", slice('<script id="faq-chat-widget"', "</script>").indexOf("fetch(") === -1 &&
  slice('<script id="faq-chat-widget"', "</script>").indexOf("XMLHttpRequest") === -1);
ok("no live-holder count in the new copy", !/(\d+\s*(holders|홀더|ホルダー|持有者|tenedores))/i.test(faq + slice('<script id="faq-chat-widget"', "</script>")));
ok("ai.html is not touched by this build", fs.readFileSync(path.join(root, "ai.html"), "utf8").indexOf("faqSection") === -1);

/* ---------------- 4. the seven-language table ---------------- */
var script = slice('<script id="i18n', "</script>");
if (!script) script = slice("var D = {", "/* ---------- registry");
ok("the copy table is found", script.length > 1000);

function entry(key) {
  var re = new RegExp('"' + key.replace(/\./g, "\\.") + '"\\s*:\\s*\\[([\\s\\S]*?)\\]\\s*,\\n');
  var m = script.match(re);
  if (!m) return null;
  var parts = [];
  var cell = "", depth = 0, inStr = false, esc = false;
  for (var i = 0; i < m[1].length; i++) {
    var c = m[1][i];
    if (inStr) {
      if (esc) { cell += c; esc = false; }
      else if (c === "\\") { cell += c; esc = true; }
      else if (c === '"') { inStr = false; }
      else cell += c;
    } else if (c === '"') { inStr = true; }
    else if (c === ",") { if (depth === 0) { parts.push(cell); cell = ""; } else cell += c; }
    else cell += c;
  }
  if (cell.trim()) parts.push(cell);
  return parts;
}

var faqKeys = [];
for (var n = 1; n <= 10; n++) { faqKeys.push("faq.q" + n, "faq.a" + n); }
["faq.eb", "faq.h2", "faq.lede", "faq.foot", "faq.ask", "foot.faq"].forEach(function (k) { faqKeys.push(k); });
["chat.title", "chat.sub", "chat.greet", "chat.ph", "chat.note", "chat.copyCa", "chat.copied", "chat.openBot",
  "chat.jump", "chat.chip1", "chat.chip2", "chat.chip3", "chat.chip4", "chat.chip5",
  "chat.a.tools", "chat.a.whale", "chat.a.tps", "chat.a.fee", "chat.a.kelly", "chat.a.airdrop",
  "chat.a.arena", "chat.a.price", "chat.a.buy", "chat.a.scanPages", "chat.a.safe", "chat.a.nomatch", "chat.a.found",
  "chat.a.caScan", "chat.scanBtn", "chat.a.hi"].forEach(function (k) { faqKeys.push(k); });

var emptyCells = [];
faqKeys.forEach(function (k) {
  var e = entry(k);
  if (!e) { ok("copy key " + k + " exists", false); return; }
  if (e.length !== 7) ok("copy key " + k + " has seven languages", false, e.length);
  e.forEach(function (s, idx) { if (!String(s).trim()) emptyCells.push(k + "[" + idx + "]"); });
});
ok("every FAQ/chat string is translated in all seven languages", emptyCells.length === 0, emptyCells.slice(0, 6));
ok("faq.* copy is copied into the static table", html.indexOf('k.indexOf("faq.") === 0') !== -1);

/* every data-i18n-key in the FAQ must exist in the table */
var used = {};
(faq.match(/data-i18n-key="([^"]+)"/g) || []).forEach(function (m) {
  used[m.slice(15, -1)] = 1;
});
var missing = Object.keys(used).filter(function (k) { return !entry(k); });
ok("every FAQ data-i18n-key resolves", missing.length === 0, missing);

/* ---------------- 5. boot the engine headless ---------------- */
var tag = '<script id="faq-chat-widget">';
var s0 = html.indexOf(tag) + tag.length;
var s1 = html.indexOf("</script>", s0);
var engineSrc = html.slice(s0, s1);
var win = { open: function () {} };
var doc = {
  readyState: "complete",
  addEventListener: function () {},
  getElementById: function () { return null; },
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; },
  createElement: function () { return { style: {}, setAttribute: function () {}, appendChild: function () {} }; },
  body: { appendChild: function () {}, removeChild: function () {} }
};
try {
  new Function("window", "document", "navigator", engineSrc)(win, doc, { clipboard: null });
  ok("the helper script boots without a DOM", true);
} catch (e) {
  ok("the helper script boots without a DOM", false, e.message);
}
var Chat = win.AutoCatChat;
ok("the matcher is exported", !!Chat && typeof Chat.ask === "function");
ok("the CA is exported", !!Chat && Chat.ca === "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump");

function answer(q) { return Chat.ask(q); }
function expect(q, key, label) {
  var r = answer(q);
  check(label || ('"' + q + '" -> ' + key), r.a, key);
}
if (Chat) {
  /* the keywords the brief names */
  expect("rug", "chat.a.safe");
  expect("is this safe?", "chat.a.safe");
  expect("whale", "chat.a.whale");
  expect("tps", "chat.a.tps");
  expect("fee", "chat.a.fee");
  expect("kelly", "chat.a.kelly");
  expect("airdrop", "chat.a.airdrop");
  expect("ca", "faq.a5");
  expect("what is the contract address", "faq.a5");
  expect("telegram bot", "faq.a4");
  expect("how do I use the 176 tools?", "chat.a.tools");
  expect("free?", "faq.a1");
  expect("wallet login", "faq.a2");

  /* a keyword that must survive the short-word rule */
  var scan = answer("scan");
  ok('"scan" is not read as the "ca" keyword', !scan.a || scan.a !== "faq.a5", scan);

  /* the other six languages */
  expect("수수료 얼마예요?", "chat.a.fee", "Korean fee question");
  expect("이거 안전한가요?", "chat.a.safe", "Korean safety question");
  expect("고래 어디 있어요", "chat.a.whale", "Korean whale question");
  expect("무료인가요?", "faq.a1", "Korean free question");
  expect("手数料はいくら？", "chat.a.fee", "Japanese fee question");
  expect("这个安全吗？", "chat.a.safe", "Chinese safety question");
  expect("¿es gratis?", "faq.a1", "Spanish free question");
  expect("phí giao dịch", "chat.a.fee", "Vietnamese fee question");
  expect("apakah aman?", "chat.a.safe", "Indonesian safety question");

  /* a pasted CA keeps its case and asks for the scanner */
  var ca = answer("check D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump please");
  check("a pasted CA is detected", ca.kind, "ca");
  check("the CA keeps its original case", ca.ca, "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump");
  check("a CA answer offers the scan", ca.a, "chat.a.caScan");

  /* a short mint is not a CA */
  var notCa = answer("bonk");
  ok("a symbol is not treated as a CA", notCa.kind !== "ca", notCa);

  /* nonsense falls back honestly */
  var none = answer("zzzqqq");
  check("an unknown word says so", none.kind, "nomatch");

  /* everything the engine answers points at a real export */
  ok("no answer key is a bare token", ["rug", "whale", "tps", "fee", "kelly", "airdrop", "ca", "safe"].every(function (q) {
    var r = answer(q);
    return typeof r.a === "string" && r.a.indexOf(".") !== -1;
  }));
}

/* ---------------- 6. the jump targets exist ---------------- */
["scanPanel", "rugRadarPanel", "tokenAuditPanel", "token2022Panel", "quickChecklistPanel",
  "whale-cluster", "walletPanel", "bubblePanel", "devExitPanel", "alertRadar", "backtestLab",
  "live19Suite4", "live19Suite6", "live19Suite8", "live19Suite9", "arena", "chart", "buy", "tools", "live19Kit", "faqSection"]
  .forEach(function (id) {
    ok("jump target #" + id + " exists", html.indexOf('id="' + id + '"') !== -1);
  });
ok("the /scan hub the helper opens exists", fs.existsSync(path.join(root, "scan", "index.html")));
ok("the helper scans a CA through the page's own scanner", engineSrc.indexOf("window.AutoCatScan(ca)") !== -1);

if (failures) {
  console.error("\n" + failures + " FAQ/chatbot check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll FAQ/chatbot checks passed.");
