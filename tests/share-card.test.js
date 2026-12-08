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
ok("the scan card button is labelled Share Card", html.indexOf('data-i18n-key="card.shareX">Share Card<') !== -1);
ok("one delegated listener builds every card", html.indexOf('closest("[data-png]")') !== -1 && html.indexOf("window.AutoCatCard.share(kind") !== -1);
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
check("the card date is the reader's own day", L.date, core.today());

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
var MINT = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
var withMint = core.scanText({ symbol: "BONK", ca: MINT, score: 82, grade: "A", verdict: "BULLISH", price: 0.0000019032, liq: 660712, mc: 167300000 });
ok("the scan text opens that exact mint", withMint.indexOf("https://autocatsol.com/?ca=" + MINT) !== -1, withMint);
ok("the scan text carries both tags", withMint.indexOf("#Solana #SolanaAI") !== -1, withMint);
ok("the scan text prints the price", withMint.indexOf("$0.000001903") !== -1, withMint);
ok("the scan text prints liquidity and cap", withMint.indexOf("Liq $660.7K") !== -1 && withMint.indexOf("MC $167.30M") !== -1, withMint);
check("a tiny price keeps its significant digits", core.priceText(0.0000019032), "$0.000001903");
check("a cent price keeps its significant digits", core.priceText(0.01234), "$0.01234");
check("a half dollar still reads as cents", core.priceText(0.5), "$0.50");
check("a dollar price keeps cents", core.priceText(1.239), "$1.24");
check("a missing price has an empty state", core.priceText(null), null);
var badMint = core.scanText({ symbol: "X", ca: "not-a-mint", score: 1 });
ok("an invalid mint falls back to the home page", badMint.indexOf("https://autocatsol.com\n") !== -1 || badMint.indexOf("autocatsol.com\n") !== -1, badMint);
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

/* ---- the canvas actually draws the card (a recording 2D stub, no browser) ---- */
function stubContext() {
  var drawn = [];
  var grad = { addColorStop: function () {} };
  var ctx = {
    font: "", fillStyle: "", strokeStyle: "", lineWidth: 1, textAlign: "left", textBaseline: "alphabetic",
    createLinearGradient: function () { return grad; },
    createRadialGradient: function () { return grad; },
    fillRect: function () {}, strokeRect: function () {},
    beginPath: function () {}, closePath: function () {}, moveTo: function () {}, lineTo: function () {},
    arcTo: function () {}, ellipse: function () {}, quadraticCurveTo: function () {},
    fill: function () {}, stroke: function () {},
    measureText: function (s) { return { width: String(s).length * 10 }; },
    fillText: function (s) { drawn.push(String(s)); }
  };
  ctx.__drawn = drawn;
  return ctx;
}
var cardBlock = html.match(/window\.AutoCatCard = \(function \(\) \{[\s\S]*?\n\}\)\(\);/);
ok("index.html carries the AutoCatCard module", !!cardBlock);
if (cardBlock) {
  var ctx = stubContext();
  var doc = {
    createElement: function () { return { width: 0, height: 0, getContext: function () { return ctx; } }; }
  };
  var win = { AutoCatShareCore: core };
  var card = new Function("window", "document", cardBlock[0] + "\nreturn window.AutoCatCard;")(win, doc);
  ok("the card module loads without a browser", !!card);
  card.setArena(snap);
  check("the card knows it has an arena receipt", card.has("arena"), true);
  check("the arena file is named for the receipt", card.fileName("arena").indexOf("autocat-arena-10k-") === 0, true);
  var canvas = card.build("arena");
  ok("drawArena returns a canvas", !!canvas);
  check("the card is 1200×675", canvas.width + "x" + canvas.height, "1200x675");
  check("the card paints the portfolio value", ctx.__drawn.indexOf("$12,345.67") !== -1, true);
  check("the card paints the PnL", ctx.__drawn.some(function (s) { return s.indexOf("+$2,345.67") !== -1; }), true);
  check("the card paints the rank", ctx.__drawn.some(function (s) { return s.indexOf("Alley Trader") !== -1; }), true);
  check("the card paints the latest scan", ctx.__drawn.some(function (s) { return s.indexOf("$BONK") !== -1; }), true);
  check("the card paints both positions", ctx.__drawn.indexOf("BTC") !== -1 && ctx.__drawn.indexOf("SOL") !== -1, true);
  ok("the card paints an real amount of text", !!(ctx.__drawn.length > 20), ctx.__drawn.length);

  /* ---- the scan card: 1200×630, price, mint, liquidity ---- */
  card.setScan({
    symbol: "BONK", ca: MINT, score: 74, grade: "A", gradeColor: "#14F195", verdict: "CAUTION",
    safety: 88, liquidity: 96, momentum: 71, holders: 64,
    liq: 660712, mc: 167300000, chg24: -1.58, holdersN: 2129463, price: 0.0000019032,
    xray: { key: "CLEAN", why: ["no same-slot bundle"] }
  });
  var S = card.scanLayout(card.data("scan"));
  check("the scan layout prints the price", S.price, "$0.000001903");
  check("the scan layout opens that exact mint", S.link, "https://autocatsol.com/?ca=" + MINT);
  check("the scan card carries the mint in full", S.mint, MINT);
  check("the stats split over two lines", S.statLines.length, 2);
  var scanCanvas = card.build("scan");
  ok("drawScan returns a canvas", !!scanCanvas);
  check("the scan card is 1200×630", scanCanvas.width + "x" + scanCanvas.height, "1200x630");
  check("the arena card keeps its 1200×675", card.H, 675);
  ok("the scan card paints the price", ctx.__drawn.some(function (s) { return s.indexOf("$0.000001903") !== -1; }));
  ok("the scan card paints liquidity", ctx.__drawn.some(function (s) { return s.indexOf("Liq $660.7K") !== -1; }));
  ok("the scan card paints the full mint", ctx.__drawn.some(function (s) { return s.indexOf(MINT) !== -1; }));
  ok("the scan card paints the site", ctx.__drawn.indexOf("autocatsol.com") !== -1);
  var scanPost = card.shareText("scan");
  ok("the scan post links the mint", scanPost.indexOf("?ca=" + MINT) !== -1, scanPost);
  ok("the scan post keeps the tags", scanPost.indexOf("#Solana #SolanaAI") !== -1, scanPost);
  check("the scan file is named for the token", card.fileName("scan").indexOf("autocat-scan-BONK-") === 0, true);

  /* ---- the button really produces a file (download path, no browser) ---- */
  var handed = [];
  var doc2 = {
    createElement: function (tag) {
      if (tag === "a") {
        return { href: "", download: "", rel: "", clicked: 0, click: function () { this.clicked += 1; handed.push(this.download); } };
      }
      return { width: 0, height: 0, getContext: function () { return ctx; }, toDataURL: function () { return "data:image/png;base64,AAAA"; } };
    },
    body: { appendChild: function () {}, removeChild: function () {} }
  };
  var card2 = new Function("window", "document", cardBlock[0] + "\nreturn window.AutoCatCard;")(win, doc2);
  card2.setScan({ symbol: "BONK", ca: MINT, score: 74, grade: "A", verdict: "CAUTION", price: 0.0000019032, liq: 660712, mc: 167300000 });
  check("save() reports that it wired a download", card2.save("scan"), true);
  check("the browser is handed one PNG download", handed.length, 1);
  ok("the download is named for the token", String(handed[0]).indexOf("autocat-scan-BONK-") === 0, handed[0]);
  ok("share() is exposed for the delegated button", typeof card2.share === "function" && typeof card2.shareText === "function");
}

if (failures) {
  console.error("\n" + failures + " share-card check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll share-card checks passed.");
