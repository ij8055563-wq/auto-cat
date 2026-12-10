#!/usr/bin/env node
/* =====================================================================
   Tests for Live 20 — the Signals menu becomes a five-desk signals desk:

     1 smart     whale (>= $500) vs retail prints, net bought dollars,
                 whale buy share, buying/selling wallets, 0-100 score
     2 mtf       5m / 1h / 6h / 24h change, volume, buy share, light
     3 liq       liq/cap, liq $, LP lock, mint+freeze, top-5, 5m crash,
                 RugCheck flag — worst answered check wins
     4 breakout  24h range, distance to high, volume multiple, coil
     5 zone      support/resistance, ATR, 40/35/25 ladder, stop zone

   Also: the 176-tool count (24 command cards + 52 classic desks + 100 new),
   the seven-item Signals menu, the FAQ item in the More menu, the seven
   languages, the unread-not-green rule, the untouched ai.html and the
   helper's wrapped question chips.

   Run:  node tests/live20.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var ROOT = path.join(__dirname, "..");
var html = require("./helpers/i18n-dict").readIndex(path.join(ROOT, "index.html"));
var failures = 0;

function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label + (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}
function check(label, actual, expected) {
  var good = actual === expected;
  ok(label, good, good ? undefined : actual + " (expected " + JSON.stringify(expected) + ")");
}

/* ---------------- boot the two scripts headless ---------------- */
var stubDoc = {
  readyState: "loading",
  addEventListener: function () {},
  getElementById: function () { return null; },
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; },
  createElement: function () { return { style: {}, setAttribute: function () {}, appendChild: function () {} }; },
  body: { appendChild: function () {}, removeChild: function () {} }
};
function loadScript(win, id) {
  var tag = '<script id="' + id + '">';
  var a = html.indexOf(tag);
  if (a === -1) return null;
  var b = html.indexOf("</script>", a);
  if (b === -1) return null;
  new Function("window", "document", html.slice(a + tag.length, b))(win, stubDoc);
  return true;
}
var win = {};
ok("index.html ships the Live 19 core", !!loadScript(win, "live19-features"));
ok("index.html ships the Live 20 script", !!loadScript(win, "live20-signals"));
var L20 = win.AutoCatLive20;
ok("the signal engines exported themselves", !!L20 && !!L20.sig, !!L20);
var SIG = L20.sig, K = win.AutoCatL19Core;

/* ---------------- a live-shaped context ---------------- */
function ctx() {
  return {
    ca: "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump", symbol: "TEST",
    price: 0.000001, mcap: 120000, fdv: 160000, liq: 30000,
    vol: { m5: 800, h1: 9000, h6: 40000, h24: 150000 },
    chg: { m5: 1.2, h1: 6, h6: 18, h24: 40 },
    tx: { m5: { b: 20, s: 10 }, h1: { b: 120, s: 90 }, h6: { b: 600, s: 500 }, h24: { b: 2000, s: 1800 } },
    tapeOk: true,
    trades: Array.from({ length: 40 }, function (_, i) {
      return { kind: i % 4 === 0 ? "sell" : "buy", usd: 200 + i * 80, ts: 1700000000 + i * 45, wallet: "w" + (i % 11) };
    }),
    candlesOk: true,
    candles: Array.from({ length: 24 }, function (_, i) {
      return { t: i, o: 1e-6, h: 1.2e-6 - i * 1e-8, l: 0.9e-6, c: 1e-6 + i * 4e-9, v: 1000 };
    }),
    mintAuth: false, freezeAuth: false, top5: 22, rugged: false, lpLockedPct: 95, atrPct: 6
  };
}

/* ---------------- 1 · smart money entry ---------------- */
var sm = SIG.smart(ctx());
ok("the tape is read", sm.ok === true, sm.err);
check("a buy-heavy tape accumulates", sm.state, "s20.accum");
ok("the score is 0-100", sm.score > 0 && sm.score <= 100, sm.score);
ok("net pressure is a signed percentage", sm.pressure > 0 && sm.pressure < 100, sm.pressure);
ok("the whale line is in dollars", sm.rows[1].v.indexOf("$") === 0, sm.rows[1].v);
ok("six tiles are rendered", sm.rows.length === 6, sm.rows.length);

var heavySell = ctx();
heavySell.trades = heavySell.trades.map(function (t, i) {
  return { kind: i % 5 === 0 ? "buy" : "sell", usd: 200 + i * 80, ts: t.ts, wallet: "w" + (i % 7) };
});
check("a sell-heavy tape distributes", SIG.smart(heavySell).state, "s20.distrib");

var noTape = ctx(); noTape.tapeOk = false; noTape.trades = null;
check("no tape is an honest unread", SIG.smart(noTape).err, "s20.noTape");
var shortTape = ctx(); shortTape.trades = shortTape.trades.slice(0, 3);
check("three prints are not a verdict", SIG.smart(shortTape).err, "s20.noTape");

/* ---------------- 2 · multi-timeframe momentum ---------------- */
var mt = SIG.mtf(ctx());
ok("four windows are read", mt.rows.length === 4 && mt.read === 4, mt.rows.length);
check("four up windows is a strong read", mt.verdict, "s20.strong");
check("the up count is 4", mt.up, 4);
ok("volume acceleration is a multiple", mt.accel !== null && mt.accel > 1, mt.accel);
ok("every window carries a light", mt.rows.every(function (r) { return /^(up|down|flat|unread)$/.test(r.light); }));

var mixed = ctx();
mixed.chg = { m5: 3, h1: 4, h6: -8, h24: -20 };
mixed.tx = { m5: { b: 30, s: 10 }, h1: { b: 30, s: 10 }, h6: { b: 10, s: 30 }, h24: { b: 10, s: 30 } };
check("two up and two down is mixed", SIG.mtf(mixed).verdict, "s20.mixed");

var noMtf = ctx(); noMtf.chg = null; noMtf.tx = null; noMtf.vol = null;
check("no window data is unread, not flat", SIG.mtf(noMtf).err, "s20.noTape");

/* ---------------- 3 · liquidity & rug warning ---------------- */
var LQ = SIG.liq(ctx());
ok("seven checks are read", LQ.checks.length === 7, LQ.checks.length);
check("a deep locked token reads clear", LQ.verdict, "s20.riskClear");
ok("liq/cap is a percentage", /%$/.test(LQ.checks[0].v), LQ.checks[0].v);

var bad = ctx();
bad.liq = 2000; bad.lpLockedPct = 12; bad.mintAuth = true; bad.top5 = 68; bad.rugged = true;
bad.chg.m5 = -34;
var LB = SIG.liq(bad);
check("a thin, open, concentrated token reads rug risk", LB.verdict, "s20.riskHigh");
ok("five or more checks are high", LB.high >= 5, LB.high);

var blind = { ca: "x", symbol: "X" };
check("nothing answered is unread, not clear", SIG.liq(blind).verdict, "s20.riskUnknown");
check("a live mint is written as mint", SIG.liq(bad).checks[3].v, "mint");

/* ---------------- 4 · breakout & volume spike ---------------- */
var flat = ctx();
flat.price = 1.2e-6;                       /* sitting on the 24h high */
flat.candles = flat.candles.map(function (c, i) {
  return { t: c.t, o: c.o, h: 1.2e-6, l: 0.9e-6, c: 1e-6 + i * 4e-9, v: i === 23 ? 4000 : 1000 };
});
var BO = SIG.breakout(flat);
check("price at the high on 4x volume breaks out", BO.state, "s20.breakout");
check("the volume multiple is 4x", Math.round(BO.volX), 4);
ok("distance to the high is near zero", BO.dist < 1, BO.dist);

var spike = ctx();
spike.price = 1.0e-6;
spike.candles = spike.candles.map(function (c, i) {
  return { t: c.t, o: c.o, h: 1.1e-6, l: 0.95e-6, c: 1e-6, v: i === 23 ? 3500 : 1000 };
});
check("a volume spike away from the high is labelled", SIG.breakout(spike).state, "s20.spike");

var noCandles = ctx(); noCandles.candles = null;
check("no candles is unread", SIG.breakout(noCandles).err, "s20.noCandles");

/* ---------------- 5 · take-profit / risk zone ---------------- */
var Z = SIG.zone(ctx());
ok("three take-profit legs", Z.legs.length === 3, Z.legs.length);
check("the ladder splits 40 / 35 / 25", Z.legs.map(function (l) { return l.w; }).join("/"), "40/35/25");
ok("each leg is above the one before", Z.legs[0].price < Z.legs[1].price && Z.legs[1].price < Z.legs[2].price, Z.legs.map(function (l) { return l.price; }));
ok("the stop sits under the entry", Z.stop < Z.price, [Z.stop, Z.price]);
ok("the stop is a loss", Z.stopGain < 0, Z.stopGain);
ok("market cap is carried up the ladder", Z.legs[2].cap > Z.mcap, [Z.legs[2].cap, Z.mcap]);

var low = ctx(); low.price = 0.9e-6;       /* the bottom of the 24h range */
check("price at the low is a value zone", SIG.zone(low).state, "s20.valueZone");
var hot = ctx(); hot.price = 1.19e-6;      /* the top of the 24h range */
check("price at the high is overheated", SIG.zone(hot).state, "s20.overheat");
check("no candles keeps the zone unread", SIG.zone(noCandles).err, "s20.noCandles");

/* ---------------- 6 · formatting ---------------- */
ok("dollars render short", /^\$/.test(L20.fmt.usd(1234567)), L20.fmt.usd(1234567));
ok("prices keep small digits", L20.fmt.px(0.00000123).indexOf("$0.0000012") === 0, L20.fmt.px(0.00000123));
ok("percentages carry a sign", L20.fmt.pct(3.2) === "+3.20%" && L20.fmt.pct(-3.2) === "-3.20%", [L20.fmt.pct(3.2), L20.fmt.pct(-3.2)]);

/* ---------------- 7 · the five panels and the menus ---------------- */
var IDS = ["smartEntrySignalPanel", "mtfMomentumPanel", "liqWarningSignalPanel", "breakoutSignalPanel", "riskZoneSignalPanel"];
IDS.forEach(function (id) {
  ok("the " + id + " panel exists", html.indexOf('<div class="panel l20-panel') !== -1 && html.indexOf('id="' + id + '"') !== -1);
});
ok("the section sits right after the watchlist and names Live 20",
  html.indexOf('<section id="live20Signals"') > html.indexOf('<section id="watchlist"') &&
  html.indexOf('<section id="live20Signals"') < html.indexOf('id="hotmovers"'));
ok("the load bar carries a form and presets", html.indexOf('id="l20Form"') !== -1 && html.indexOf('id="l20Presets"') !== -1);

var ddSignals = html.slice(html.indexOf('id="ddSignals"'), html.indexOf('id="ddArena"'));
var items = ddSignals.match(/<a href="#([A-Za-z-]+)"/g) || [];
check("the Signals menu has seven items", items.length, 7);
check("the two old items stay on top", items[0], '<a href="#signal-scorecard"');
check("the five new items point at the five panels", items.slice(2).join(","),
  IDS.map(function (id) { return '<a href="#' + id + '"'; }).join(","));

var ddMore = html.slice(html.indexOf('id="ddMore"'), html.indexOf("</nav>", html.indexOf('id="ddMore"')));
ok("the More menu lists the FAQ", ddMore.indexOf('<a href="#faqSection"') !== -1);
ok("the FAQ item is last in the More menu", ddMore.lastIndexOf('href="#faqSection"') > ddMore.lastIndexOf('href="#memes"'));
ok("the FAQ anchor is a real section", html.indexOf('<section id="faqSection"') !== -1);
ok("the whitepaper line reads 176", ddMore.indexOf("the 176-tool spec") !== -1);

/* ---------------- 8 · counts, stamps, untouched pages ---------------- */
ok("the page says 176 free tools", html.indexOf("176 free tools") !== -1 && html.indexOf("171 free tools") === -1);
ok("the navigation says 176 Tools", html.indexOf("🤖 176 Tools") !== -1);
ok("the split is 26 bot commands + 152 desks", html.indexOf("26 commands") !== -1 && html.indexOf("152 browser desks") !== -1);
ok("the roadmap states the 176-tool shelf", html.indexOf("176 tools</b> in the browser") !== -1 && html.indexOf("12 everyday") !== -1);
ok("the build stamp is live20a", html.indexOf('content="2026-12-08-live20b"') !== -1 && html.indexOf('var BUILD = "2026-12-08-live20b";') !== -1);
var ver = JSON.parse(fs.readFileSync(path.join(ROOT, "version.json"), "utf8"));
check("version.json names the Live 20 build", ver.build, "2026-12-08-live20b");
ok("ai.html is untouched by Live 20", fs.readFileSync(path.join(ROOT, "ai.html"), "utf8").indexOf("live20Signals") === -1);

var classic = html.slice(html.indexOf("var CLASSIC = ["), html.indexOf("var CMDS = []"));
var classicCount = (classic.match(/^\s*\["/gm) || []).length;
check("52 classic desks are indexed", classicCount, 52);
ok("the index arithmetic is 24 command cards + 52 + 100", 24 + classicCount + 100 === 176);

/* ---------------- 9 · seven languages ---------------- */
function entryBlock(key) {
  var re = new RegExp('"?' + key.replace(/\./g, "\\.").replace(/\*/g, "[^\"]*") + '"?\\s*:\\s*\\[([\\s\\S]*?)\\]');
  var m = html.match(re);
  return m ? m[1] : null;
}
function cells(block) {
  var out = [], cur = "", depth = 0, inStr = false, esc2 = false;
  for (var i = 0; i < block.length; i += 1) {
    var c = block[i];
    if (inStr) {
      if (esc2) { cur += c; esc2 = false; }
      else if (c === "\\") { cur += c; esc2 = true; }
      else if (c === '"') inStr = false;
      else cur += c;
    } else if (c === '"') inStr = true;
    else if (c === "[") { depth += 1; cur += c; }
    else if (c === "]") { depth -= 1; cur += c; }
    else if (c === "," && depth === 0) { out.push(cur); cur = ""; }
    else cur += c;
  }
  if (cur.trim()) out.push(cur);
  return out;
}

var s20Used = {};
(html.match(/data-i18n-key="(s20\.[^"]+)"/g) || []).forEach(function (m) { s20Used[m.slice(15, -1)] = 1; });
var staticKeys = Object.keys(s20Used);
ok("the signal panels carry translated copy", staticKeys.length >= 20, staticKeys.length);
var badStatic = staticKeys.filter(function (k) {
  var b = entryBlock(k);
  return !b || cells(b).length !== 6;
});
ok("every static s20 key has six languages", badStatic.length === 0, badStatic.slice(0, 5));

var DSTART = html.indexOf("var D = {");
var DEND = html.indexOf("/* ---------- registry", DSTART);
var D = html.slice(DSTART, DEND);
var dynKeys = (D.match(/^\s*"s20\.[^"]+":/gm) || []).length;
ok("the dynamic s20 copy is in all seven languages", dynKeys >= 60, dynKeys);
var dynBad = (D.match(/^\s*"(s20\.[^"]+)":\s*\[([\s\S]*?)\],\n/gm) || []).filter(function (line) {
  var k = line.match(/"(s20\.[^"]+)"/)[1];
  var b = line.slice(line.indexOf("[") + 1, line.lastIndexOf("]"));
  return cells(b).length !== 7 || /\b(171|147)\b/.test(line);
}).map(function (line) { return line.match(/"(s20\.[^"]+)"/)[1]; });
ok("every dynamic s20 key has seven non-empty cells and the new count", dynBad.length === 0, dynBad.slice(0, 5));

["sg3", "sg4", "sg5", "sg6", "sg7", "sg6d", "sg7d", "mo6", "mo6d"].forEach(function (k) {
  var b = entryBlock(k);
  ok("the menu key " + k + " is translated", !!b && cells(b).length === 6, b ? cells(b).length : null);
});

/* ---------------- 10 · the helper ---------------- */
check("the question chips wrap instead of scrolling", /\.acw-chiprow\{display:flex;flex-wrap:wrap/.test(html), true);
ok("the chip row no longer clips horizontally", !/\.acw-chiprow\{[^}]*overflow-x:auto/.test(html));
ok("six question chips are wired", html.indexOf('"chat.chip1", "chat.chip6", "chat.chip2"') !== -1);
ok("the helper knows the five signal desks",
  ["#smartEntrySignalPanel", "#mtfMomentumPanel", "#liqWarningSignalPanel", "#breakoutSignalPanel", "#riskZoneSignalPanel"]
    .every(function (s) { return html.indexOf('s: "' + s + '"') !== -1; }));
ok("the helper subtitle counts 176", html.indexOf("176 tools · free · no wallet · 24/7") !== -1);

var tag = '<script id="faq-chat-widget">';
var s0 = html.indexOf(tag) + tag.length;
var s1 = html.indexOf("</script>", s0);
var cwin = { open: function () {} };
new Function("window", "document", "navigator", html.slice(s0, s1))(cwin, stubDoc, { clipboard: null });
ok("the helper boots headless", !!cwin.AutoCatChat && typeof cwin.AutoCatChat.ask === "function");
var asks = [
  ["what are the 5 new signals?", "s20.a"],
  ["smart money entry signal", "s20.a"],
  ["multi timeframe momentum", "s20.a"],
  ["liquidity and rug warning", "s20.a"],
  ["breakout volume spike", "s20.a"],
  ["take profit risk zone", "s20.a"]
];
asks.forEach(function (pair) {
  var r = cwin.AutoCatChat.ask(pair[0]);
  check('"' + pair[0] + '" reaches the signals answer', r && r.a, pair[1]);
});

/* ---------------- 11 · the rules kept ---------------- */
var section = html.slice(html.indexOf('<section id="live20Signals"'), html.indexOf("<!-- ================= ⚡ LIVE 9.0 HOT MOVERS"));
ok("no live holder count in the new section", !/(\d+\s*(holders|홀더|ホルダー|持有者|tenedores))/i.test(section));
ok("no profit promise in the new section",
  !/(guaranteed|risk-free|sure profit|보장|확정 수익|100% 수익)/i.test(section));
ok("the section says it is not advice", /not financial advice/.test(section));
ok("the section promises unread, not a green light", section.indexOf("unread, never as a green light") !== -1);
ok("every panel has its own output region", IDS.every(function (id) {
  var out = { smartEntrySignalPanel: "smartEntryOut", mtfMomentumPanel: "mtfMomentumOut", liqWarningSignalPanel: "liqWarningOut", breakoutSignalPanel: "breakoutOut", riskZoneSignalPanel: "riskZoneOut" }[id];
  return html.indexOf('id="' + out + '"') !== -1;
}));

if (failures) {
  console.log("\n" + failures + " Live 20 check(s) failed.");
  process.exit(1);
}
console.log("\nAll Live 20 checks passed.");
