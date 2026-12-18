#!/usr/bin/env node
/* =====================================================================
   Tests for Live 19 — one hundred free tools in ten suites:

     forensics   age, holder Gini, top ratios, mint/freeze/update authority,
                 metadata, burn share, decimals and symbol collisions
     liquidity   liq/cap, constant-product impact at four sizes, reserves,
                 LP/FDV cushion, virtual reserves, quote share, pool spread,
                 thin-pool alert, tape depth and exit capacity
     momentum    four-window velocity, turnover, buy/sell ratio and dollars,
                 average and micro trade size, acceleration, exhaustion,
                 breakout and pullback depth
     whales      entry size, exit pace, net flow, retail/whale split,
                 concentration delta, fresh wallets, reactivation, repeats,
                 flip duration and a conviction index
     security    Token-2022 flags, transfer fee, delegate, freeze, close,
                 honeypot path, slippage trap, rug composite and entry gate
     math        Kelly, R:R, stop, TP ladder, breakeven, IL, DCA, partial
                 exit, max order and priority-fee cost
     valuation   FDV gap, multiples, peer caps, bonding progress, graduation
                 gap, supply per $100, dilution and a fair-value band
     network     TPS, slot time, priority fees, CU cost, congestion, Jito,
                 density, latency, confirm window and a load grade
     portfolio   drawdown, heat, correlation, beta, ATR, Sharpe, VaR,
                 exposure cap, rebalance and emergency exit
     exports     JSON, markdown, CSV, share card, four alert levels, peer
                 percentile and an overall desk grade

   Also: the 176-tool index (24 command cards + 52 classic desks + 100 new), the
   suite tabs, search, presets, bookmarks and the seven-language copy.

   Run:  node tests/live19.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var html = require("./helpers/i18n-dict").readIndex(path.join(__dirname, "..", "index.html"));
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
function near(label, actual, expected, tol) {
  var t = tol === undefined ? 0.02 : tol;
  var good = typeof actual === "number" && Math.abs(actual - expected) <= t;
  if (!good) failures++;
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + actual + (good ? "" : " (expected ~" + expected + ")"));
}

/* ---------------- load the catalogue out of the page ---------------- */
var tag = '<script id="live19-features">';
var start = html.indexOf(tag) === -1 ? -1 : html.indexOf(tag) + tag.length;
var end = html.indexOf("</script>", start);
ok("index.html ships the Live 19 script", start !== -1 && end > start);
var script = html.slice(start, end);
var win = {};
new Function("window", "document", script)(win, {
  readyState: "loading", addEventListener: function () {}, getElementById: function () { return null; },
  querySelectorAll: function () { return []; }, querySelector: function () { return null; }
});
var L19 = win.AutoCatLive19, K = win.AutoCatL19Core;
ok("the catalogue exported itself", !!L19 && !!K);
ok("one hundred tools", L19.TOOLS.length === 100, L19.TOOLS.length);
ok("ten suites", L19.SUITES.length === 10, L19.SUITES.length);
var per = {};
L19.TOOLS.forEach(function (t) { per[t.s] = (per[t.s] || 0) + 1; });
ok("ten tools in every suite", [0,1,2,3,4,5,6,7,8,9].every(function (s) { return per[s] === 10; }), per);
var ids = L19.TOOLS.map(function (t) { return t.id; });
ok("every tool id is unique", ids.filter(function (v, i) { return ids.indexOf(v) === i; }).length === 100);
ok("ids are lower-case slugs", ids.every(function (v) { return /^[a-z0-9]+$/.test(v); }));

/* the ten suites carry the names the brief asked for */
var suiteNames = L19.SUITES.map(function (s) { return s.name; });
check("suite keys are l19.s1..s10", suiteNames.join(","), "l19.s1,l19.s2,l19.s3,l19.s4,l19.s5,l19.s6,l19.s7,l19.s8,l19.s9,l19.s10");

/* ---------------- a live-shaped context ---------------- */
function ctx() {
  return {
    ca: "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump", symbol: "TEST", price: 0.000001, mcap: 120000, fdv: 160000,
    liq: 30000, vol: { m5: 800, h1: 9000, h6: 40000, h24: 150000 },
    chg: { m5: 1.2, h1: 6, h6: 18, h24: 40 },
    tx: { m5: { b: 20, s: 10 }, h1: { b: 120, s: 90 }, h6: { b: 600, s: 500 }, h24: { b: 2000, s: 1800 } },
    ageH: 60, decimals: 6, uiSupply: 1e9, supply: 1e15,
    mintAuth: false, freezeAuth: false, updateAuth: false, metaMutable: false,
    top: [{ pct: 9 }, { pct: 7 }, { pct: 6 }, { pct: 5 }, { pct: 4 }], top1: 9, top5: 31, top20: 45,
    holders: 1200, t22: false, tfeeBps: 0, ext: [], closeAuth: false, lpLockedPct: 95, burnedPct: 12,
    pools: [{ liq: 22000 }, { liq: 8000 }], poolSum: 30000, baseUsd: 15000, quoteUsd: 15000,
    trades: Array.from({ length: 40 }, function (_, i) {
      return { kind: i % 3 ? "buy" : "sell", usd: 250 + i * 90, ts: 1700000000 + i * 45, wallet: "w" + (i % 11) };
    }),
    candles: Array.from({ length: 24 }, function (_, i) {
      return { t: i, o: 0.000001, h: 0.0000012 - i * 1e-8, l: 0.0000009, c: 0.000001 + i * 4e-9, v: 1000 };
    }),
    returns: [-0.01, 0.02, 0.03, -0.02, 0.01, 0.005, -0.03, 0.02, 0.01, -0.01, 0.02, -0.005],
    atrPct: 6, beta: 1.4, corr: 0.7, pump: true,
    peers: { BONK: 1e9, WIF: 5e8, POPCAT: 3e8, BONK_liq: 5e7, WIF_liq: 2e7, POPCAT_liq: 1e7 },
    solPrice: 200, net: { tps: 2600, slotMs: 420, txPerSlot: 900, p50: 5000, p75: 12000, p90: 30000, rpcMs: 210 }
  };
}
function run(id, c, args) {
  var t = L19.BY[id], a = args || {};
  if (!args) t.f.forEach(function (f) { a[f.k] = f.def === "" ? null : f.def; });
  return L19.run(id, c === undefined ? ctx() : c, a);
}

/* ---------------- 1 · forensics ---------------- */
var c1 = ctx();
var age = run("age");
check("age reads 60 hours", age.rows[0].v, "2.5d");
check("60h is still young", age.band, "l19.b.young");

var g = run("gini");
ok("Gini is a number between 0 and 1", g.ok && g.vals === undefined && Number(g.rows[0].v) > 0 && Number(g.rows[0].v) < 1, g.rows[0]);
check("no holder list is an error, not a zero", L19.run("gini", {}, {}).err, "l19.e.nohold");

check("mint authority resolved reads clear", run("mint").band, "l19.b.clear");
var mintOpen = ctx(); mintOpen.mintAuth = true;
check("an open mint reads extreme", run("mint", mintOpen).band, "l19.b.extreme");
check("a missing rug read never reads clean", L19.run("mint", { symbol: "X" }, {}).err, "l19.e.norug");

var sym = run("symbol", ctx(), { "l19.f.copies": 4 });
ok("four copies raise the collision risk", Number(sym.rows[2].v.split("/")[0]) >= 30, sym.rows);

/* ---------------- 2 · liquidity ---------------- */
var lm = run("lm");
check("liq / cap is 25%", lm.rows[2].v, "25.0%");
check("a quarter of cap in the pool is healthy", lm.band, "l19.b.healthy");

var im = run("impact");
check("$1k into a $30k pool costs 6.25%", im.rows[1].v, "6.25%");
check("$250 into the same pool costs 1.64%", im.rows[0].v, "1.64%");
near("$10k is a 40% hit", parseFloat(im.rows[3].v), 40, 0.05);
check("no pool is an error", L19.run("impact", { liq: null }, {}).err, "l19.e.noliquid");

near("5% exit capacity of a $30k pool", K.capacity(30000, 5), 789, 1);
var cap = run("exitcap");
ok("capacity is rendered in dollars", cap.rows[1].v.indexOf("$") === 0, cap.rows[1].v);

check("a second pool makes the split readable", run("pools").rows[0].v, "2");
var virt = run("virtual");
check("reported liquidity matches the pool total", virt.band, "l19.b.real");
var virtBad = ctx(); virtBad.liq = 90000;
check("three times the pool total reads virtual", run("virtual", virtBad).band, "l19.b.virtual");

/* ---------------- 3 · momentum ---------------- */
var v = run("velocity");
check("four windows are printed", v.rows.length, 4);
check("1h +6% is up", v.band, "l19.b.up");
check("buy share of 120/210 is 57.1%", run("txratio").rows[0].v, "57.1%");
var dd = run("dollardelta");
check("$9k with a 57% buy share is +$1.3K", dd.rows[0].v, "$1.3K");
var acc = run("accel");
ok("5m annualised to an hour is compared with 1h", acc.ok && acc.rows.length === 3, acc.rows);
var pb = run("pullback");
ok("pullback is measured off the last 24 candle highs", pb.ok && parseFloat(pb.rows[0].v) >= 0, pb.rows);

/* ---------------- 4 · whales ---------------- */
var we = run("wentry");
ok("the largest buy is found", we.rows[0].v.indexOf("$") === 0, we.rows);
check("too few trades is an error", L19.run("wnet", { trades: [] }, {}).err, "l19.e.notape");
var wnet = run("wnet");
ok("net whale flow is signed", /^[−$]/.test(wnet.rows[0].v), wnet.rows);
var fresh = run("fresh");
check("wallet ids are used when the tape carries them", fresh.rows.length, 2);
var flip = run("flip");
ok("flip duration names a time unit or says why", /m|h|—/.test(flip.rows[0].v), flip.rows);
var conv = run("conviction");
ok("conviction is a 0–100 score", /^\d+\/100$/.test(conv.rows[0].v), conv.rows[0]);

/* ---------------- 5 · security ---------------- */
check("SPL token is not Token-2022", run("t22").band, "l19.b.clear");
var t22 = ctx(); t22.t22 = true; t22.t22Risk = 60; t22.ext = ["permanentDelegate"];
check("a permanent delegate reads extreme", run("pdelegate", t22).band, "l19.b.extreme");
var fee = ctx(); fee.tfeeBps = 500;
check("a 5% transfer fee is extreme", run("tfee", fee).band, "l19.b.extreme");
var honey = ctx(); honey.freezeAuth = true; honey.tfeeBps = 800; honey.ext = ["transferHook"];
ok("freeze + fee + hook scores a blocked sell path", Number(run("honeypot", honey).rows[1].v.split("/")[0]) >= 60, run("honeypot", honey).rows);

var gateCtx = ctx(); gateCtx.top20 = 15; gateCtx.liq = 400000; gateCtx.top = [{ pct: 6 }, { pct: 4 }, { pct: 3 }];
var gateGood = run("gate", gateCtx);
check("a clean six-point gate passes", gateGood.band, "l19.b.clear");
var gateBad = ctx(); gateBad.mintAuth = true; gateBad.freezeAuth = true; gateBad.lpLockedPct = 0; gateBad.top20 = 80;
check("a rug-shaped token fails the gate", run("gate", gateBad).band, "l19.b.extreme");
var gateBlind = L19.run("gate", {}, {});
check("no rug read is unknown, never a pass", gateBlind.err, "l19.e.norug");
var rugMissing = L19.run("rugscore", {}, {});
ok("rug composite has no fake zero", rugMissing.ok === false && !!rugMissing.err, rugMissing);

/* ---------------- 6 · math ---------------- */
var kelly = run("kelly");
check("55% at 2R is a 32.5% Kelly stake", kelly.rows[0].v, "32.5%");
check("half Kelly is 16.25%", kelly.rows[1].v, "16.3%");
check("no edge is named, not staked", run("kelly", ctx(), { "l19.f.winrate": 40, "l19.f.payoff": 1, "l19.f.budget": 1000 }).band, "l19.b.none");
var rr = run("rr", ctx(), { "l19.f.entry": 1, "l19.f.stop": 0.8, "l19.f.target": 2 });
check("entry 1, stop 0.8, target 2 is 5:1", rr.rows[0].v, "5.00:1");
var rrBad = run("rr", ctx(), { "l19.f.entry": 1, "l19.f.stop": 1.1, "l19.f.target": 2 });
check("a stop above entry is rejected", rrBad.band, "l19.b.none");
ok("breakeven sits above entry", parseFloat(run("breakeven", ctx(), { "l19.f.entry": 1, "l19.f.fees": 60, "l19.f.slip": 50 }).rows[1].v) > 0);
var dca = run("dca");
ok("DCA average beats spot", parseFloat(dca.rows[1].v) > 0, dca.rows);
check("no liquidity means no max order", L19.run("maxorder", { liq: null }, {}).err, "l19.e.noliquid");

/* ---------------- 7 · valuation ---------------- */
check("FDV 160k over a 120k cap is a 25% gap", run("fdv").rows[2].v, "25.0%");
var tg = run("targets");
check("six targets are printed", tg.rows.length, 6);
check("2× of $0.000001 is $0.000002", tg.rows[0].v, "$0.000002");
var bonk = run("vsbonk");
check("a 120k cap is 0.012% of BONK", bonk.rows[2].v, "0.012%");
var bonding = run("bonding");
ok("a pump mint shows bonding progress", bonding.ok && parseFloat(bonding.rows[0].v) === 100, bonding.rows);
check("a non-pump mint says so", L19.run("bonding", { pump: false, mcap: 1 }, {}).err, "l19.e.nopump");
var dil = run("dilution");
check("unlock over 12 months is a yearly dilution", dil.rows[0].v, "33.3%");

/* ---------------- 8 · network ---------------- */
check("TPS comes from the samples", run("tps").rows[0].v, "2,600");
check("420ms slot time is normal", run("slot").band, "l19.b.normal");
check("p90/p50 is a 6× congestion multiple", run("congestion").rows[0].v, "6×");
var cu = run("cu", ctx(), { "l19.f.cu": 200000 });
ok("200k CU at 5,000 µLam is priced", cu.rows[2].v.indexOf("$") === 0, cu.rows);
check("no RPC is an error", L19.run("tps", { net: {} }, {}).err, "l19.e.nonet");
var load = run("load");
ok("network load is graded S–F", /^[SABCDF]$/.test(load.rows[0].v), load.rows[0]);

/* ---------------- 9 · portfolio ---------------- */
var dd2 = run("drawdown");
check("a 25% drawdown budget on $1k is $250", dd2.rows[0].v, "$250.00");
var va = run("var");
ok("VaR is a dollar figure", va.rows[0].v.indexOf("$") === 0, va.rows);
var exp = run("exposure");
check("a $100 position in a $1k book is 10%", exp.rows[0].v, "10.0%");
check("and sits inside a 20% cap", exp.band, "l19.b.ok");
var em = run("emergency");
ok("emergency exit carries a cost", em.rows[0].v.indexOf("$") === 0, em.rows);

/* ---------------- 10 · exports ---------------- */
var js = run("json");
ok("JSON export carries text", js.ok && typeof js.text === "string" && js.text.indexOf("\"symbol\"") !== -1, js.kind);
var parsed = JSON.parse(js.text);
check("the JSON names the symbol", parsed.token.symbol, "TEST");
var md = run("markdown");
ok("markdown export is a table", md.text.indexOf("| Metric | Value |") !== -1, md.kind);
var csv = run("csv");
check("CSV has 13 columns", csv.text.split("\n")[0].split(",").length, 13);
var card = run("card");
ok("share card names the coin", card.text.indexOf("TEST") !== -1, card.kind);
check("price alert 25% up", run("alertprice", ctx(), { "l19.f.movepct": 25, "l19.f.dir": "up" }).rows[0].v, "$0.00000125");
var pct = run("percentile");
ok("peer percentile is a percentage", /^\d+%$/.test(pct.rows[0].v), pct.rows[0]);
var gr = run("grade");
ok("desk grade is A–F with a score", /^[SABCDF]$/.test(gr.rows[0].v) && /^\d+\/100$/.test(gr.rows[1].v), gr.rows);

/* ---------------- every tool answers or names its reason ---------------- */
var emptyFails = [];
L19.TOOLS.forEach(function (t) {
  var r = L19.run(t.id, {}, {});
  if (!r || (r.ok !== true && !r.err)) emptyFails.push(t.id);
});
ok("an empty context never throws and never fakes a reading", emptyFails.length === 0, emptyFails);
var blankFails = [];
L19.TOOLS.forEach(function (t) {
  var r = run(t.id, ctx(), t.id === "jito" ? { "l19.f.tip": 0.001 } : undefined);
  if (!r.ok) blankFails.push(t.id + ":" + r.err);
});
ok("all one hundred tools compute on a live-shaped read", blankFails.length === 0, blankFails);

/* ---------------- markup ---------------- */
check("the Live 19 section exists once", html.split('id="live19Kit"').length - 1, 1);
[1,2,3,4,5,6,7,8,9,10].forEach(function (i) {
  check("suite container " + i + " exists once", html.split('id="live19Suite' + i + '"').length - 1, 1);
});
ok("the section sits after Live 18 and before the arena",
  html.indexOf('<section id="live19Kit"') > html.indexOf('<section id="live18Kit"') &&
  html.indexOf('<section id="live19Kit"') < html.indexOf("<!-- ================= PAPER TRADING ARENA"));
["l19Dash", "l19Search", "l19Ca", "l19Filters", "l19Tabs", "l19Results", "l19Presets", "l19Recent", "l19Star", "l19Msg"].forEach(function (id) {
  check("the " + id + " control exists", html.split('id="' + id + '"').length - 1, 1);
});
ok("ten tab panels are declared", (html.match(/class="l19-suite"/g) || []).length === 10);
ok("the grade badges and gauges have styles", html.indexOf(".l19-grade") !== -1 && html.indexOf(".l19-gauge") !== -1);
ok("the signal lights have styles", html.indexOf(".l19-signal.is-safe") !== -1 && html.indexOf(".l19-signal.is-danger") !== -1);
ok("the dashboard has styles", html.indexOf(".l19-dgrade") !== -1 && html.indexOf(".l19-dmeters") !== -1);
ok("the quick-jump row reaches the new suites", html.indexOf('href="#live19Kit" data-l19-open-suite="0"') !== -1 &&
  html.indexOf('data-l19-open-suite="9"') !== -1);
ok("the navigation names the new desk", html.indexOf("✨ Live 19 · 100 new") !== -1);

/* the 176-tool index is built from 24 commands + 52 classic desks + 100 tools */
ok("the command reader exists", script.indexOf('querySelectorAll("#tools .tool")') !== -1);
var classicBlock = script.slice(script.indexOf("var CLASSIC = ["), script.indexOf("var CMDS = []"));
var classicCount = (classicBlock.match(/\["[^"]+", "[^"]+", "#[^"]+"\]/g) || []).length;
check("52 classic desks are indexed", classicCount, 52);
ok("the index arithmetic is 24 + 52 + 100", 24 + classicCount + 100 === 176);

/* bookmarks and recent history live in this browser */
ok("recent scans use localStorage", script.indexOf('"autocat_l19_recent"') !== -1);
ok("bookmarks use localStorage", script.indexOf('"autocat_l19_stars"') !== -1);
ok("one-tap presets include SOL, BONK, WIF and AUTOCAT",
  ["So11111111111111111111111111111111111111112", "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
    "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm", "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump"].every(function (ca) {
    return script.indexOf(ca) !== -1;
  }));

/* the hard constraints from the brief */
check("the removed new-build bar stayed removed", html.split('id="updateBar"').length - 1, 0);
ok("no upgrade polling came back", html.indexOf("checkBuild") === -1 && html.indexOf("update-bar") === -1);
ok("the new section never prints a holder count",
  !/\bholders?\b/i.test(html.slice(html.indexOf('<section id="live19Kit"'), html.indexOf("<!-- ================= PAPER TRADING ARENA"))));
ok("the build stamp is live19a", html.indexOf('content="2026-12-08-live20b"') !== -1);
ok("BUILD matches it", html.indexOf('var BUILD = "2026-12-08-live20b";') !== -1);
ok("the page now says 171 free tools", html.indexOf("176 free tools") !== -1 && html.indexOf("176 Tools") !== -1);
ok("the 30-command bot + 152-desk split is stated", html.indexOf("30 commands") !== -1 && html.indexOf("152 browser desks") !== -1);
var ver = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8"));
check("version.json names the Live 19 build", ver.build, "2026-12-08-live20b");

/* ai.html is the Meta review page: byte-for-byte locked. Approved changes
   after the lock: the silent visitor ping (same free counter as index.html,
   no badge, no coin words); the hand-off button to the main site made
   unmissable (2026-12-07, user request — hero + bottom CTA glow, zero coin
   words, checked again by tests/ai-landing.test.js and
   tests/referral-bar.test.js); and the hand-off counted apart (2026-12-08 —
   the load tags itself `type=ai_view` on that same hit and a click on the
   main-site button sends `type=ai_cta` and adds `?from=ai` to the link, no
   new endpoint, no coin words, pinned by tests/ai-cta-tracking.test.js).
   2026-12-08 conversion pass (user request): the hand-off moved above the
   paragraph and now says 176 tools, three ad-safe quick doors were added, a
   520px nav rule keeps the hand-off from being cut on a phone, and the
   ?from=ai tag is written before a #fragment instead of after it. Still no
   coin words, still no popup, still the same two counters — the hash below
   was updated with that change.
   2026-12-08 numbers pass (playbook #18): the closing CTA still said the old
   terminal size — 171 tools in the paragraph and in the <small> line — while
   its own button said 176, so both now read 176 and the two share-card
   descriptions name the 176-tool terminal. No coin words, no layout change;
   the hash below moved with it.
   2026-12-08 AI-search pass (playbook #201–225): the title and description
   now name the 176-tool suite as well as the 61 tools ("No Wallet" stays out
   of this page on purpose — it is the one word the ad review bans), and the
   click tag now matches the root and its deep links only, so a future link
   to /ai.html cannot be counted as a hand-off. Still no coin words, still
   the same two counters; the hash below moved with it, and the first screen
   at 375px is measured in tests/ai-conversion.test.js. It moved again on
   2026-12-10, when the three hero doors became the shelf doors (/dev/, /scan/,
   the AI bot) and a Hindi + Q&A line landed under them. It moved once more the
   same day for playbook 502: six everyday jobs (smaller photo, QR, password,
   word count, timer, units) now sit under those doors, each an ordinary link
   to its finished tool page, in the page's own vocabulary as before. It moved
   a last time on 2026-12-10 for playbook 505: one A-ADS sponsor row, the same
   adaptive unit 2464504 the home page runs, sits between </main> and the
   footer — below the doors, the shelf and the demo, so no first screen moved.
   Nothing else may move. */
var crypto = require("crypto");
var aiHash = crypto.createHash("sha256").update(fs.readFileSync(path.join(__dirname, "..", "ai.html"))).digest("hex");
/* re-pinned 2026-12-18 (1218r): ai.html now carries a FAQPage JSON-LD block for the six visible questions and the footer column headings are h3 (was h4 after h2) — an intentional edit, not drift. */
check("ai.html is byte-for-byte unchanged", aiHash, "cb55933d467616b95f152a4fea479098aa36deff2bf8cc6884a893967eb80c68");

/* ---------------- seven-language copy ---------------- */
function readDict(name) {
  var s = html.indexOf("var " + name + " = {");
  if (s === -1) return null;
  var i = html.indexOf("{", s);
  var depth = 0, inStr = false, quote = "", esc = false, endI = -1;
  for (; i < html.length; i += 1) {
    var c = html.charAt(i);
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === "\\") { esc = true; continue; }
      if (c === quote) inStr = false;
      continue;
    }
    if (c === '"' || c === "'") { inStr = true; quote = c; continue; }
    if (c === "{") depth += 1;
    else if (c === "}") { depth -= 1; if (depth === 0) { endI = i + 1; break; } }
  }
  if (endI === -1) return null;
  try { return new Function("return " + html.slice(html.indexOf("{", s), endI))(); } catch (e) { return null; }
}
var D = readDict("D"), L = readDict("L");
ok("the runtime dictionary parses", !!D);
ok("the static dictionary parses", !!L);

var used = {};
var re = /"(l19\.[A-Za-z0-9._]+)"/g, m;
while ((m = re.exec(script))) used[m[1]] = 1;
var secStart = html.indexOf('<section id="live19Kit"'), secEnd = html.indexOf("<!-- ================= PAPER TRADING ARENA");
var secHtml = html.slice(secStart, secEnd);
var wre = /data-i18n-key="([^"]+)"|data-i18n-placeholder="([^"]+)"|data-i18n-aria="([^"]+)"/g, wm;
while ((wm = wre.exec(secHtml))) used[wm[1] || wm[2] || wm[3]] = 1;
["forensics", "liquidity", "momentum", "whale", "security", "math", "value", "network", "portfolio", "export", "grade"].forEach(function (f) {
  ["safe", "caution", "danger", "neutral", "unknown"].forEach(function (t) { used["l19.i." + f + "." + t] = 1; });
});
["clear", "medium", "extreme", "unknown"].forEach(function (b) { used["l19.b." + b] = 1; });
var usedKeys = Object.keys(used).filter(function (k) { return k !== "l19." && k !== "l19.b." && k !== "l19.v." && k !== "l19.i."; });
ok("the section and script ask for their own copy", usedKeys.length >= 400, usedKeys.length);
var missingD = usedKeys.filter(function (k) { return !D[k] || D[k].length !== 7; });
ok("every key has seven translations", missingD.length === 0, missingD.slice(0, 5));
var staticKeys = Object.keys(used).filter(function (k) { return /^l19\.(eb|h2a|h2b|lede|foot|dash\.empty|searchPh|caPh|loadBtn|star)$/.test(k); });
var missingL = staticKeys.filter(function (k) { return !L[k] || L[k].length !== 6; });
ok("every static key has six translations for the L table", missingL.length === 0, missingL);

if (failures) {
  console.error("\n" + failures + " Live 19 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 19 checks passed.");
