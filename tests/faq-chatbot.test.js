#!/usr/bin/env node
/* =====================================================================
   Tests for the home page's FAQ (2026-12-07, reworked 2026-12-18).

   The ten-question accordion stays; the floating 🐱 helper that used to sit
   in the bottom-right corner was removed on 2026-12-18, at the owner's
   request, and this file now holds both halves of that in place:

   1. Shape. Ten native <details> accordions with a numbered question and an
      answer each, the copy-CA button, the Telegram door in the footer, and
      the seven-language copy behind all of it.

   2. The floating helper is gone. No #autocatChatWidget, no button, no panel,
      no chat engine, no acw-* styles, and the ↑Top pill is back in its own
      corner instead of lifted above a bubble.

   3. What must not move: 176 tools (30 bot commands, 24 of them on cards +
      152 desks), the earlier test files' ground rules, no new-build bar, and
      no live-holder count.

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
ok("the FAQ explains the 176 split", faq.indexOf("30 commands") !== -1 && faq.indexOf("152 browser desks") !== -1);
ok("the FAQ carries the real CA", faq.indexOf("D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump") !== -1);
ok("the FAQ names the bot", faq.indexOf("@autocat_sol_ai_bot") !== -1);
ok("the FAQ explains unknown", faq.indexOf("unknown") !== -1);
ok("the FAQ warns about DMs", /will ever DM you first/.test(faq));
ok("the FAQ links the 289 /scan pages", faq.indexOf("289 static pages") !== -1);
ok("the FAQ has a copy-CA button", faq.indexOf("data-fc-copy") !== -1);
/* 2026-12-18: the FAQ's bot link names itself (?start=web_scan). It used to
   be bare, so every reader who came through it landed at the bot as `direct`. */
ok("the footer sends the reader to the Telegram bot",
  /<a class="fc-ask" href="https:\/\/t\.me\/autocat_sol_ai_bot\?start=web_scan"[^>]*data-i18n-key="faq\.ask"/.test(faq));
ok("the bot link opens in a new tab without handing over the opener",
  /<a class="fc-ask" href="https:\/\/t\.me\/autocat_sol_ai_bot\?start=web_scan" target="_blank" rel="noopener noreferrer"/.test(faq));
ok("nothing in the FAQ opens the old helper any more", faq.indexOf("data-fc-ask") === -1);
ok("the footer links the FAQ", html.indexOf('<a href="#faqSection" data-i18n-key="foot.faq">FAQ</a>') !== -1);

/* ---------------- 2. the floating helper is gone ---------------- */
["autocatChatWidget", "autocatChatBtn", "autocatChatPanel", "acwLog", "acwChips", "acwForm", "acwInput",
  "acwClose", "acwTitle", "acwSub", "acwNote", "acwEasy"].forEach(function (id) {
  check('element id="' + id + '" is gone', count('id="' + id + '"'), 0);
});
check("no floating-helper markup is left", count("FLOATING AI HELPER"), 0);
check("no chat engine script is left", count('<script id="faq-chat-widget"'), 0);
check("no acw-* style is left", (html.match(/\.acw-[a-z-]+/g) || []).length, 0);
check("nothing defines window.AutoCatChat", count("AutoCatChat"), 0);
check("nothing calls the intent engine", count("INTENTS"), 0);
ok("the ↑Top pill is not lifted above a bubble any more", html.indexOf(".to-top{bottom:90px}") === -1);
ok("the ↑Top pill keeps its own corner", /\.to-top\{\s*position:fixed;right:18px;bottom:18px/.test(html));
ok("the phone keeps the pill at 12px", /@media \(max-width:620px\)\{\s*\.to-top\{right:12px;bottom:12px/.test(html));
ok("the back-to-top pill is still on the page", html.indexOf('id="toTop"') !== -1);

/* the one script the FAQ still needs is the copy button, and it is local */
var copyTag = '<script id="faq-copy-ca">';
ok("the FAQ copy button has its own small script", html.indexOf(copyTag) !== -1);
var copySrc = slice(copyTag, "</script>");
ok("the copy script writes the real CA", copySrc.indexOf("D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump") !== -1);
ok("the copy script never calls a server", copySrc.indexOf("fetch(") === -1 && copySrc.indexOf("XMLHttpRequest") === -1);
ok("the copy button is delegated, not bound per language paint", copySrc.indexOf('closest("[data-fc-copy]")') !== -1);

/* ---------------- 3. constraints that must not move ---------------- */
ok("176 tools is still the count", html.indexOf("176 tools") !== -1);
ok("30 bot commands / 152 desks still hold", html.indexOf("30 commands") !== -1 && html.indexOf("152 browser desks") !== -1);
check("version.json build stamp is untouched", html.indexOf('var BUILD = "2026-12-08-live20b";') !== -1, true);
["updateBar", "update-bar", "checkBuild", "ub-x", "autocat_build_reload", "AutoCatCheckBuild"]
  .forEach(function (s) { check("no " + s + " came back", count(s), 0); });
check("nothing fetches version.json", count('fetch("version.json'), 0);
ok("no live-holder count in the FAQ copy", !/(\d+\s*(holders|홀더|ホルダー|持有者|tenedores))/i.test(faq));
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

/* the keys the FAQ still uses: its ten questions and answers, its three
   headings, and the copy button's two states */
var faqKeys = [];
for (var n = 1; n <= 10; n++) { faqKeys.push("faq.q" + n, "faq.a" + n); }
["faq.eb", "faq.h2", "faq.lede", "faq.foot", "faq.ask", "foot.faq", "chat.copyCa", "chat.copied"]
  .forEach(function (k) { faqKeys.push(k); });

var emptyCells = [];
faqKeys.forEach(function (k) {
  var e = entry(k);
  if (!e) { ok("copy key " + k + " exists", false); return; }
  if (e.length !== 7) ok("copy key " + k + " has seven languages", false, e.length);
  e.forEach(function (s, idx) { if (!String(s).trim()) emptyCells.push(k + "[" + idx + "]"); });
});
ok("every FAQ string is translated in all seven languages", emptyCells.length === 0, emptyCells.slice(0, 6));
ok("faq.* copy is copied into the static table", html.indexOf('k.indexOf("faq.") === 0') !== -1);

/* the FAQ's footer now points at the Telegram bot in every language */
["faq.lede", "faq.foot"].forEach(function (k) {
  var e = entry(k);
  ok(k + " sends the reader to @autocat_sol_ai_bot in all seven languages",
    !!e && e.every(function (s) { return String(s).indexOf("@autocat_sol_ai_bot") !== -1; }), e);
});

/* every data-i18n-key in the FAQ must exist in the table */
var used = {};
(faq.match(/data-i18n-key="([^"]+)"/g) || []).forEach(function (m) {
  used[m.slice(15, -1)] = 1;
});
var missing = Object.keys(used).filter(function (k) { return !entry(k); });
ok("every FAQ data-i18n-key resolves", missing.length === 0, missing);

/* ---------------- 5. the copy script boots headless ---------------- */
var s0 = html.indexOf(copyTag) + copyTag.length;
var s1 = html.indexOf("</script>", s0);
var engineSrc = html.slice(s0, s1);
var win = { AutoCatI18n: null };
var listeners = 0;
var doc = {
  readyState: "complete",
  addEventListener: function () { listeners += 1; },
  getElementById: function () { return null; },
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; },
  createElement: function () { return { style: {}, setAttribute: function () {}, select: function () {} }; },
  body: { appendChild: function () {}, removeChild: function () {} }
};
try {
  new Function("window", "document", "navigator", engineSrc)(win, doc, { clipboard: null });
  ok("the copy script boots without a DOM", true);
} catch (e) {
  ok("the copy script boots without a DOM", false, e.message);
}
ok("it binds one delegated click listener and nothing else", listeners === 1, listeners);
ok("it leaves no chat engine behind", win.AutoCatChat === undefined);

/* ---------------- 6. what the FAQ names is on the page ---------------- */
["faqSection", "scanPanel", "tools"].forEach(function (id) {
  ok("the FAQ's #" + id + " exists", html.indexOf('id="' + id + '"') !== -1);
});
ok("the /scan hub the FAQ names exists", fs.existsSync(path.join(root, "scan", "index.html")));

if (failures) {
  console.error("\n" + failures + " FAQ check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll FAQ checks passed.");
