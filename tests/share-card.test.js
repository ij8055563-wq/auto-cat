#!/usr/bin/env node
/* =====================================================================
   Tests for the Live 9.0 one-click share card.

   AutoCatShareCore turns a Paper Arena snapshot into one pure layout that
   both the 1200×675 canvas and the X intent text read, so the picture and
   the post can never disagree. The block is cut out of index.html and run
   with fixture snapshots here; the card drawing itself is checked by the
   markup it is wired to.

   Run:  node tests/share-card.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

var failures = 0;
function check(label, actual, expected) {
  var ok = actual === expected;
  if (!ok) failures++;
  console.log((ok ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) +
    (ok ? "" : " (expected " + JSON.stringify(expected) + ")"));
}
function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label + (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}

var block = html.match(/\/\* >>> share-card-core[\s\S]*?\/\* <<< share-card-core \*\//);
ok("index.html carries the share-card-core block", !!block);
if (!block) process.exit(1);
var core = new Function("window", block[0] + "\nreturn window.AutoCatShareCore;")({});

/* ---- the buttons and the card wiring are on the page ---- */
ok("the arena has a one-click card button", html.indexOf('id="arCard"') !== -1 && html.indexOf('data-png="arena"') !== -1);
ok("the card button also opens X", html.indexOf('data-png="arena" data-share-x="1"') !== -1);
ok("the scan result offers the same one-click card", (html.match(/data-png="scan" data-share-x="1"/g) || []).length === 1);
ok("AutoCatCard knows the arena kind",
  html.indexOf("function setArena") !== -1 && html.indexOf("function drawArena") !== -1 && html.indexOf('kind === "arena"') !== -1);
ok("the page still keeps its 1200-wide card canvas", html.indexOf("var W = 1200;") !== -1 && html.indexOf("var H = 675;") !== -1);

/* ---- a winning run ---- */
var snap = {
  equity: 12345.67,
  start: 10000,
  roiPct: 23.4567,
  cash: 1234.56,
  positions: [
    { k: "SOL", qty: 10, avg: 100, value: 2000 },
    { k: "BTC", qty: 0.1, avg: 50000, value: 6000 },
    { k: "AUTOCAT", qty: 0, avg: 0, value: 0 }
  ],
  scan: { symbol: "BONK", score: 82.4, grade: "A", verdict: "BULLISH — liquidity is holding" }
};
var L = core.arenaLayout(snap, "en");
check("the card shows the portfolio value", L.value, "$12,345.67");
check("the card shows the dollar PnL", L.pnl, "+$2,345.67");
check("the card shows the percent", L.pct, "+23.5%");
check("a gain is marked up", L.up, true);
check("the rank follows the arena thresholds", L.rankLabel, "Alley Trader");
check("the rank keeps its emoji", L.rankEmoji, "🐈");
check("the start is printed", L.start, "$10,000.00");
check("cash is printed", L.cash, "$1,234.56");
check("only open positions reach the card", L.positions.length, 2);
check("positions are ordered by value", L.positions.map(function (p) { return p.k; }).join(","), "BTC,SOL");
check("each position carries its share", L.positions[0].weight, "48.6%");
check("each position carries its value", L.positions[0].value, "$6,000.00");
check("the latest scan rides along", L.scan.symbol + " " + L.scan.score + " " + L.scan.grade, "$BONK 82 A");
check("the scan verdict is kept", L.scan.verdict, "BULLISH — liquidity is holding");
check("the card date is today", L.date, new Date().toISOString().slice(0, 10));

/* ---- a losing, empty run ---- */
var lost = core.arenaLayout({ equity: 9000, start: 10000, cash: 9000, positions: [] }, "en");
check("a loss prints a negative PnL", lost.pnl, "−$1,000.00");
check("a loss prints a negative percent", lost.pct, "−10.0%");
check("a loss is not marked up", lost.up, false);
check("a loss still gets a rank", lost.rankLabel, "Stray Cat");
check("no positions means no rows", lost.positions.length, 0);
check("no scan means no scan block", lost.scan, null);

/* ---- a snapshot with no roiPct still computes one ---- */
var implied = core.arenaLayout({ equity: 12500, start: 10000 }, "en");
check("the percent falls back to equity/start", implied.pct, "+25.0%");
check("a 25% run is an Alpha Cat", implied.rankLabel, "Alpha Cat");
check("the default start is $10,000", implied.start, "$10,000.00");

/* ---- the post text uses the very numbers on the card ---- */
var text = core.arenaText(L);
ok("the X text carries the card value", text.indexOf("$12,345.67") !== -1, text);
ok("the X text carries the card percent", text.indexOf("+23.5%") !== -1, text);
ok("the X text carries the rank", text.indexOf("Alley Trader") !== -1, text);
ok("the X text links the site", text.indexOf("https://autocatsol.com") !== -1, text);
ok("the X text keeps the tags", text.indexOf("#AUTOCAT") !== -1 && text.indexOf("#Solana") !== -1, text);

var scanText = core.scanText({ symbol: "BONK", score: 82, grade: "A", verdict: "BULLISH" });
ok("the scan text reads the scan numbers", scanText.indexOf("82/100") !== -1 && scanText.indexOf("Grade A") !== -1, scanText);
ok("the scan text links the site", scanText.indexOf("autocatsol.com") !== -1, scanText);
var arenaScanText = core.scanText(snap);
ok("an arena snapshot is accepted as a scan source", arenaScanText.indexOf("$BONK") !== -1, arenaScanText);

/* ---- the intent URL is a real X intent ---- */
check("intent() encodes its text", core.intent("a b&c"), "https://twitter.com/intent/tweet?text=a%20b%26c");
check("intent() on empty text still opens X", core.intent(""), "https://twitter.com/intent/tweet?text=");
var url = core.intent(text);
ok("the share URL is the X intent", url.indexOf("https://twitter.com/intent/tweet?text=") === 0);
ok("no raw spaces survive in the URL", url.indexOf(" ") === -1);

/* ---- the four languages ---- */
["en", "ko", "ja", "zh"].forEach(function (lang) {
  var l = core.arenaLayout(snap, lang);
  ok(lang + " has its own card tag", !!l.tag && (lang === "en" || l.tag !== core.arenaLayout(snap, "en").tag), l.tag);
  ["value", "rank", "positions", "cash", "scan"].forEach(function (k) {
    ok(lang + " translates " + k, !!l.labels[k] && l.labels[k].length > 0);
  });
});
check("the Korean card names the arena", core.arenaLayout(snap, "ko").labels.tag.indexOf("페이퍼") !== -1, true);
check("the Japanese card names the arena", core.arenaLayout(snap, "ja").labels.tag.indexOf("アリーナ") !== -1, true);
check("the Chinese card names the arena", core.arenaLayout(snap, "zh").labels.tag.indexOf("竞技场") !== -1, true);
check("an unknown language falls back to English", core.arenaLayout(snap, "xx").tag, core.arenaLayout(snap, "en").tag);

if (failures) {
  console.error("\n" + failures + " share-card check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll share-card checks passed.");
