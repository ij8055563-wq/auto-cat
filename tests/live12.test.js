#!/usr/bin/env node
/* =====================================================================
   Tests for Live 12 — the alert radar, the strategy backtester and the
   five extra desks (copy-trader finder, dilution radar, slippage lab,
   five-token risk matrix, AI trade journal).

   The pure cores are cut straight out of index.html and fed the shapes the
   free feeds really return; the markup checks keep every section, its
   seven-language copy and the ads/SEO that were already there.

   Run:  node tests/live12.test.js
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

/* ---------------- cut the three cores out of the page ---------------- */
function cut(name) {
  var re = new RegExp("/\\* >>> " + name + "[\\s\\S]*?/\\* <<< " + name + " \\*/");
  var m = html.match(re);
  ok("index.html carries the " + name + " block", !!m);
  return m ? m[0] : "";
}
var alertSrc = cut("live12-alert-core");
var btSrc = cut("live12-backtest-core");
var kitSrc = cut("live12-toolkit-core");
if (!alertSrc || !btSrc || !kitSrc) process.exit(1);
var AL = new Function("window", alertSrc + "\nreturn window.AutoCatAlerts;")({});
var BT = new Function("window", btSrc + "\nreturn window.AutoCatBacktest;")({});
var TK = new Function("window", kitSrc + "\nreturn window.AutoCatToolkit;")({});

/* ======================= alert radar ======================= */
var CA = "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump";
ok("a Solana mint is accepted", AL.isCa(CA));
ok("a random string is not a mint", !AL.isCa("hello"), true);

function dexPair(over) {
  var base = {
    chainId: "solana", pairAddress: "POOL111", dexId: "pumpswap",
    baseToken: { address: CA, symbol: "AUTOCAT" },
    priceUsd: "0.0001", liquidity: { usd: 50000 }, marketCap: 120000, fdv: 150000,
    volume: { m5: 900, h1: 22000, h6: 70000, h24: 400000 },
    txns: { m5: { buys: 4, sells: 3 }, h1: { buys: 30, sells: 26 }, h24: { buys: 300, sells: 260 } },
    priceChange: { m5: 1.2, h1: -3, h24: 40 }
  };
  Object.keys(over || {}).forEach(function (k) { base[k] = over[k]; });
  return { pairs: [base] };
}

var snap = AL.snap(dexPair());
check("the snapshot reads the pair price", snap.price, 0.0001);
check("the snapshot keeps the symbol", snap.sym, "AUTOCAT");
near("the 1h volume spike is measured against the hours before it", AL.spike(snap.vol).pct, 129.2, 0.2);
check("the spike names the baseline window", AL.spike(snap.vol).win, "h6");
var noBase = AL.spike({ m5: 10, h1: 500, h6: 400, h24: 450 });
near("a 24h baseline is used when h6 cannot beat h1", AL.spike({ h1: 100, h6: 50, h24: 1200 }).pct, 109.1, 0.2);
ok("no baseline at all is null, never zero", noBase === null, noBase);
near("the 5m average fill is volume ÷ trades", AL.avgFill(snap).usd, 128.57, 0.02);
check("the fill count is printed too", AL.avgFill(snap).trades, 7);
near("the dev share is creatorBalance ÷ supply", AL.devShare({ creatorBalance: 60000000000000, token: { supply: 1000000000000000 } }), 6, 0.001);
ok("devShare refuses a missing report", AL.devShare(null) === null);

var above = AL.evaluate({ kind: "above", value: 0.00009 }, { price: 0.0001 });
ok("a price above the target fires", above.met);
check("the price at the check is carried", above.now, 0.0001);
var belowNo = AL.evaluate({ kind: "below", value: 0.00009 }, { price: 0.0001 });
ok("a price below the target does not fire", !belowNo.met);
var noPrice = AL.evaluate({ kind: "above", value: 1 }, { price: null });
check("a dead price feed is named, not counted", noPrice.why, "al.noFeed");

var volHit = AL.evaluate({ kind: "vol", value: 100 }, { vol: snap.vol });
ok("a 129% volume spike fires a 100% alert", volHit.met);
near("the spike value is in the hit", volHit.now, 129.2, 0.2);
var volMiss = AL.evaluate({ kind: "vol", value: 300 }, { vol: snap.vol });
ok("the same spike misses a 300% alert", !volMiss.met);
check("a pool without a baseline says why", AL.evaluate({ kind: "vol", value: 10 }, { vol: { h1: 5, h6: 1 } }).why, "al.noBase");

var whale = AL.evaluate({ kind: "whale", value: 100 }, { vol: snap.vol, txns: snap.txns });
ok("a $128 average fill fires a $100 whale alert", whale.met);
var whaleThin = AL.evaluate({ kind: "whale", value: 10 }, {
  vol: { m5: 900 }, txns: { m5: { buys: 1, sells: 1 } }
});
ok("two prints are not a run", !whaleThin.met);

var devHit = AL.evaluate({ kind: "devexit", value: 50, base: 6 }, { devPct: 2 });
ok("the dev falling 6% → 2% fires a 50% alert", devHit.met);
near("the drop is measured in percent", devHit.now, 66.7, 0.05);
var devMiss = AL.evaluate({ kind: "devexit", value: 80, base: 6 }, { devPct: 2 });
ok("the same drop misses an 80% alert", !devMiss.met);
check("a dust bag cannot be tracked in percent", AL.evaluate({ kind: "devexit", value: 10, base: 0.004 }, { devPct: 0.002 }).why, "al.devSmall");
check("a missing RugCheck read is named", AL.evaluate({ kind: "devexit", value: 10, base: 6 }, { devPct: null }).why, "al.devWait");

var NOW = 1765000000000;
ok("an alert that just fired is cooling down", !AL.canFire({ kind: "above", value: 1, lastFired: NOW - 60000 }, NOW));
ok("the same alert fires again after 15 minutes", AL.canFire({ kind: "above", value: 1, lastFired: NOW - 16 * 60000 }, NOW));
ok("a dev alert waits half an hour", !AL.canFire({ kind: "devexit", value: 1, lastFired: NOW - 16 * 60000 }, NOW));
ok("a paused alert never fires", !AL.canFire({ kind: "above", value: 1, paused: true, lastFired: 0 }, NOW));

var saved = A_Parse(AL, AL.serialize({
  alerts: [
    AL.makeAlert(CA, "AUTOCAT", "above", 0.0002, null),
    AL.makeAlert("not-a-mint", "BAD", "above", 1, null),
    AL.makeAlert(CA, "AUTOCAT", "vol", 200, null)
  ],
  log: [{ at: NOW, sym: "AUTOCAT", cond: "Price ≥ $0.0002", now: "$0.00021" }]
}));
function A_Parse(core, raw) { return core.parse(raw); }
check("the store keeps only valid alerts", saved.alerts.length, 2);
check("the log round-trips", saved.log.length, 1);
check("an alert gets an id", saved.alerts[0].id.length > 2, true);
check("storage caps the log", (function () {
  var st = { alerts: [], log: [] };
  for (var i = 0; i < 45; i++) AL.pushLog(st, { at: i, sym: "X", cond: "c", now: "n" }, AL.LOG_CAP);
  return st.log.length;
})(), AL.LOG_CAP);
check("broken JSON starts clean", AL.parse("{oops").alerts.length, 0);
check("the alert cap is twenty", AL.MAX_ALERTS, 20);

/* ======================= backtester ======================= */
function candles(list) {
  return list.map(function (r, i) { return [1000 + i * 3600, r[0], r[1], r[2], r[3], 100]; });
}
var tpRun = BT.simulate(candles([
  [100, 101, 99, 100],
  [100, 120, 99, 118],
  [118, 130, 117, 125]
]), { invest: 1000, tpPct: 15, slPct: 20 });
ok("a backtest with candles runs", tpRun.ok, tpRun.error);
check("the take-profit is the exit", tpRun.exit.why, "tp");
near("a 15% target pays 15%", tpRun.pnlPct, 15, 0.01);
near("the final value follows the return", tpRun.finalUsd, 1150, 0.5);
near("the target price is entry × 1.15", tpRun.exit.price, 115, 0.01);
check("the equity curve covers every candle", tpRun.curve.length, 4);

var slRun = BT.simulate(candles([
  [100, 101, 99, 100],
  [100, 101, 70, 72],
  [72, 75, 68, 70]
]), { invest: 1000, tpPct: 50, slPct: 20 });
check("the stop is taken when the low breaks it", slRun.exit.why, "sl");
near("a 20% stop loses 20%", slRun.pnlPct, -20, 0.01);
near("the stop fills at its own price", slRun.exit.price, 80, 0.01);

var both = BT.simulate(candles([
  [100, 101, 99, 100],
  [100, 130, 70, 90],
  [90, 95, 85, 88]
]), { invest: 1000, tpPct: 20, slPct: 20 });
check("one candle touching both takes the stop", both.exit.why, "sl");
ok("the both-touched candle is flagged", both.bothHit);
ok("and the note says so", both.notes.some(function (n) { return n.key === "bt.both"; }));

var openRun = BT.simulate(candles([
  [100, 101, 99, 100],
  [100, 110, 95, 105],
  [105, 112, 100, 108]
]), { invest: 1000, tpPct: 30, slPct: 30 });
check("a plan that never hits is marked open", openRun.exit.why, "open");
near("an open plan is valued at the last close", openRun.pnlPct, 8, 0.01);
near("buy and hold over the same window is carried", openRun.buyHoldPct, 8, 0.01);

var dca = BT.simulate(candles([
  [100, 101, 99, 100],
  [90, 91, 89, 90],
  [80, 81, 79, 80],
  [80, 85, 79, 84],
  [84, 90, 83, 89],
  [89, 95, 88, 94]
]), { invest: 900, tpPct: 500, slPct: 90, dca: true });
check("DCA takes three entries", dca.tranches, 3);
check("DCA buys three slices", dca.buys.length, 3);
near("DCA buys at 100 / 90 / 80 and averages below 90", dca.avgEntry, 89.26, 0.05);
near("900 dollars buys 10.08 tokens at 100 / 90 / 80", dca.tokenAmount, 10.083, 0.01);
ok("DCA beats buying only at the first open", dca.pnlPct > dca.buyHoldPct, dca.pnlPct + " vs " + dca.buyHoldPct);

var dd = BT.simulate(candles([
  [100, 101, 99, 100],
  [100, 101, 50, 50],
  [50, 100, 49, 99]
]), { invest: 1000, tpPct: 500, slPct: 90 });
near("the maximum drawdown is 50% on that curve", dd.mddPct, 50, 0.2);

check("too few candles is named", BT.simulate(candles([[100, 101, 99, 100]]), { invest: 1000, tpPct: 10, slPct: 10 }).error, "bt.thin");
check("DCA needs more candles than one entry", BT.simulate(candles([[100, 101, 99, 100], [100, 101, 99, 100], [100, 101, 99, 100]]), { invest: 1000, tpPct: 10, slPct: 10, dca: true }).error, "bt.thin");
check("a size under $100 is refused", BT.simulate(candles([[100, 101, 99, 100], [100, 101, 99, 100], [100, 101, 99, 100]]), { invest: 50, tpPct: 10, slPct: 10 }).error, "bt.badAmount");
check("a 150% stop is refused", BT.simulate(candles([[100, 101, 99, 100], [100, 101, 99, 100], [100, 101, 99, 100]]), { invest: 500, tpPct: 10, slPct: 150 }).error, "bt.badTp");
check("candles arriving newest-first are sorted", BT.norm([[3, 10, 11, 9, 10], [1, 8, 9, 7, 8], [2, 9, 10, 8, 9]])[0].t, 1);
check("a candle range is published", BT.tfOf("4h").agg, 4);
check("an unknown timeframe falls back to 1h", BT.tfOf("7m").tf + BT.tfOf("7m").agg, "hour1");

/* ======================= copy score ======================= */
var model = {
  stats: { closed: 3, wins: 2, winRate: 67, medianHold: 7200, netSol: 0.1, buys: 6, sells: 6, tokens: 4, quickShare: 33 }
};
var copy = TK.copyScore(model);
near("the copy score is built from the x-ray", copy.score, 42, 1);
check("a 42 lands in grade C", copy.grade, "c");
check("the score carries the trade count", copy.trades, 12);
var thin = TK.copyScore({ stats: { closed: 1, winRate: 100, medianHold: 99999, netSol: 9, buys: 1, sells: 1, tokens: 1, quickShare: 0 } });
check("one closed trade cannot earn a grade", thin.grade, "na");
ok("a thin record has no score", thin.score === null);

/* ======================= dilution ======================= */
var dil = TK.dilution({ supply: 1000000000, fdv: 2000000, mc: 1000000, mintAuth: false, freezeAuth: false });
near("a 2× FDV means a 100% supply gap", dil.gap, 100, 0.01);
check("no live authority and a 100% gap is a medium score", dil.band, "mid");
var mintLive = TK.dilution({ supply: 1000000000, fdv: 2000000, mc: 1000000, mintAuth: true, freezeAuth: false });
ok("a live mint authority raises the score", mintLive.score > dil.score, mintLive.score);
check("and pushes it to high", mintLive.band, "high");
var clean = TK.dilution({ supply: 1000000000, fdv: 1000000, mc: 1000000, mintAuth: false, freezeAuth: false });
check("no gap and no live authority is low", clean.band, "low");
check("a revoked mint says so", clean.notes.some(function (n) { return n.key === "di.pMintOff"; }), true);
var noDex = TK.dilution({ supply: 1000000000, fdv: null, mc: null, mintAuth: null, freezeAuth: null });
ok("a missing FDV is left unknown, not zero", noDex.gap === null);
check("and the reason is a key", noDex.notes.some(function (n) { return n.key === "di.pNoFdv"; }), true);

/* ======================= slippage ======================= */
var slip = TK.slippage({ liquidity: 100000, amount: 5000, feePct: 0.25 });
near("a $5k buy into a $100k pool costs ~9%", slip.impact, 9.07, 0.05);
check("that lands in the heavy band", slip.band, "high");
near("the fee is 0.25% of the order", slip.feeUsd, 12.5, 0.01);
near("a slice that stays under 1% is about $506", slip.max1, 506, 2);
check("so the order needs ten slices", slip.splits, 10);
ok("the suggested slippage clears the impact", slip.rec > slip.impact * 1.4);
var small = TK.slippage({ liquidity: 1000000, amount: 500, feePct: 0.25 });
ok("a small order into a deep pool is light", small.impact < 0.2, small.impact);
check("a small order needs one slice", small.splits, 1);
check("no liquidity is named", TK.slippage({ liquidity: 0, amount: 100 }).error, "sl.noLiq");
check("no amount is named", TK.slippage({ liquidity: 1000, amount: 0 }).error, "sl.badAmount");

/* ======================= correlation matrix ======================= */
var rows = [
  { ok: true, sym: "AAA", mc: 400000, change: { h1: 2, h6: 5, h24: 10 } },
  { ok: true, sym: "BBB", mc: 300000, change: { h1: 1, h6: 4, h24: 8 } },
  { ok: true, sym: "CCC", mc: 200000, change: { h1: -1, h6: -3, h24: -9 } },
  { ok: true, sym: "DDD", mc: 100000, change: { h1: 0, h6: 1, h24: 2 } }
];
var corr = TK.corr(rows);
check("four coins are compared", corr.n, 4);
near("the biggest coin holds 40% of the cap", corr.top1, 40, 0.1);
near("cap shares 40/30/20/10 give a diversification score of 93", corr.score, 93, 1);
check("three up on 24h", corr.up24, 3);
check("six pairs are compared", corr.cells.length, 6);
var ab = corr.cells.filter(function (c) { return c.i === 0 && c.j === 1; })[0];
check("AAA and BBB agree on all three windows", ab.agree + "/" + ab.known, "3/3");
var ac = corr.cells.filter(function (c) { return c.i === 0 && c.j === 2; })[0];
check("AAA and CCC agree on none", ac.agree, 0);
check("one coin is not a matrix", TK.corr([rows[0]]).error, "cm.need2");
var oneBig = TK.corr([
  { ok: true, sym: "BIG", mc: 950000, change: { h1: 1, h6: 1, h24: 1 } },
  { ok: true, sym: "TINY", mc: 50000, change: { h1: -1, h6: -1, h24: -1 } }
]);
ok("a 95% coin scores worse than an even basket", oneBig.score < 50, oneBig.score);
check("and the band says the basket leans", oneBig.band, "high");

/* ======================= trade journal ======================= */
var trades = [
  { id: "1", sym: "A", entry: 1, exit: 2, size: 100, at: NOW },
  { id: "2", sym: "B", entry: 1, exit: 0.5, size: 100, at: NOW + 1000 },
  { id: "3", sym: "C", entry: 1, exit: 1.2, size: 100, at: NOW + 2000 },
  { id: "4", sym: "D", entry: 1, exit: 0.9, size: 100, at: NOW + 3000 }
];
var st = TK.journalStats(trades);
check("four trades are counted", st.n, 4);
check("two won and two lost", st.wins + "/" + st.losses, "2/2");
check("the win rate is 50%", st.winRate, 50);
near("the average win is $60", st.avgWin, 60, 0.01);
near("the average loss is $30", st.avgLoss, 30, 0.01);
near("so the win/loss ratio is 2", st.ratio, 2, 0.01);
near("the best trade made $100", st.best, 100, 0.01);
near("the worst lost $50", st.worst, -50, 0.01);
check("one trade broke the 30% stop line", st.deep, 1);
var rev = TK.review(st, trades).map(function (n) { return n.key; });
ok("a four-trade sample is called too small", rev.indexOf("tj.rFew") !== -1, rev);
ok("the review names the trade that ran past 30%", rev.indexOf("tj.rDeep") !== -1, rev);
var overtrade = [];
for (var d = 0; d < 12; d++) overtrade.push({ id: "o" + d, sym: "X", entry: 1, exit: 1.1, size: 10, at: NOW + d * 1000 });
var over = TK.journalStats(overtrade);
check("twelve trades in one day is the busiest day", over.maxDay, 12);
ok("the review flags overtrading", TK.review(over, overtrade).some(function (n) { return n.key === "tj.rOver"; }));
ok("a trade with no price is skipped", TK.journalStats([{ entry: 0, exit: 1, size: 10 }]).n === 0, true);
near("a PnL is size × the move", TK.pnlOf({ entry: 2, exit: 3, size: 50 }).usd, 25, 0.01);

/* ======================= markup ======================= */
["alertRadar", "backtestLab", "live12Kit", "copyTraderPanel", "dilutionPanel",
 "slippagePanel", "corrMatrixPanel", "tradeJournalPanel"].forEach(function (id) {
  ok("the #" + id + " section exists", html.indexOf('id="' + id + '"') !== -1);
});

/* no .reveal anywhere inside the new sections: they must paint on the first frame */
["alertRadar", "backtestLab", "live12Kit"].forEach(function (id) {
  ok("nothing in #" + id + " hides behind .reveal", (function () {
    var a = html.indexOf('<section id="' + id + '"');
    if (a === -1) return false;
    var b = html.indexOf("</section>", a);
    var block = html.slice(a, b);
    return block.indexOf("reveal") === -1;
  })());
});

ok("the alert radar has its form, list and log", html.indexOf('id="alForm"') !== -1 &&
  html.indexOf('id="alList"') !== -1 && html.indexOf('id="alLog"') !== -1 && html.indexOf('id="alToasts"') === -1);
ok("the toast tray is created once by the script", (html.match(/TOASTS\.className = "l12-toasts"/g) || []).length === 1);
ok("the backtester has a canvas host and a run form", html.indexOf('id="btForm"') !== -1 && html.indexOf("drawCurve") !== -1);
ok("the five desks have their outputs", ["ctOut", "diOut", "slOut", "cmOut", "tjOut", "tjRows"].every(function (id) {
  return html.indexOf('id="' + id + '"') !== -1;
}));
ok("the alert list survives a reload in localStorage", html.indexOf('"autocat_alert_radar_v1"') !== -1);
ok("the copy list is saved in localStorage", html.indexOf('"autocat_copy_list_v1"') !== -1);
ok("the journal is saved in localStorage", html.indexOf('"autocat_trade_journal_v1"') !== -1);
ok("browser notifications are requested only on a tap", html.indexOf("Notification.requestPermission()") !== -1);
ok("a hit posts a Notification when allowed", html.indexOf("new Notification(title") !== -1);
ok("the radar re-reads the feed every 30 seconds", html.indexOf("setInterval(alTickOnce, 30000)") !== -1);
ok("the dev baseline is read from RugCheck", html.indexOf("api.rugcheck.xyz/v1/tokens/") !== -1 && html.indexOf("A.devShare(") !== -1);
ok("the backtester reads GeckoTerminal OHLCV", html.indexOf("/ohlcv/") !== -1 && html.indexOf("geckoterminal.com/api/v2/networks/solana") !== -1);
ok("the copy finder reads the public RPC", html.indexOf('"getSignaturesForAddress"') !== -1 && html.indexOf("AutoCatSmartMoney.record(") !== -1);
ok("the dilution read asks for parsed mint data", html.indexOf('"getAccountInfo"') !== -1 && html.indexOf('"jsonParsed"') !== -1);
ok("slippage uses the real pool liquidity", html.indexOf("K.slippage({ liquidity: s.liq") !== -1);
ok("the matrix reads five coins in one call", html.indexOf("cmList.map(encodeURIComponent).join(\",\")") !== -1);
ok("the journal imports a wallet X-Ray", html.indexOf("window.__wxLast") !== -1);
ok("the new chips are in the live quick jump", html.indexOf('href="#alertRadar"') !== -1 && html.indexOf('href="#backtestLab"') !== -1);
ok("the script exposes its state for the page", html.indexOf("window.AutoCatLive12 = {") !== -1);

/* ---------- the ads, the SEO links and Live 11 all survive ---------- */
ok("A-ADS 2464501 is untouched", html.indexOf("<iframe data-aa='2464501'") !== -1);
ok("A-ADS 2464504 is untouched", html.indexOf("<iframe data-aa='2464504'") !== -1);
ok("AdSense is gone", html.indexOf("ca-pub-5516996710274122") === -1 && html.indexOf("adsbygoogle") === -1);
ok("the Google tag is untouched", html.indexOf("AW-1861737372") !== -1);
ok("the Bitmedia verification meta is untouched", /name="bitmedia-site-verification"|bitmedia/.test(html.slice(0, html.indexOf("</head>"))));
ok("the ten scan pages are still linked", (html.match(/<a href="scan\/[a-z]+">/g) || []).length >= 10);
var footStart = html.indexOf('<div class="foot-badges"');
var foot = html.slice(footStart, html.indexOf("</div>", footStart));
/* Five more directories list AutoCat only once their badge or link sits in the footer
   (AI Toolz Dir, Realistic AI, AgentHunter, WhatsTheBigData, AI Tool Discovery): 7 -> 12. */
/* 2026-12-07: four more free directories (AI Just Works, doforai, AIToolex,
   AI Tool Finder) joined the footer because their free tier needs a backlink,
   so the floor moved from twelve badges to sixteen. */
/* 2026-12-07 (live12d): AI Dreamhub, AiHeron and ToolListed hold their free queue
   until a link to them sits on our site, so three chips joined the same row and
   the floor moved from sixteen badges to nineteen. */
/* 2026-12-07 (listings-100): the free-listing pass over 100 directories found
   thirty-one more whose free tier only holds while their badge or backlink sits
   on our site (the whole badge-gated set: Nick Launches, 10015 Tools, Turbo0,
   Findly.tools, Startup Fame, Dofollow.Tools, StartupBase, LaunchIgniter,
   ScrollLaunch, Smol Launch, DeepLaunch, NewTool, ToolFame, ShowMeBest.ai,
   SaaSCity, Startup Fast, Aura++, Open Launch, AI Agents Directory,
   IndieLineup, ListBulb, SaaSLineup, PublishYourSaaS, Uno Directory, Gets.tools,
   AI Finder, DevHub, CodeHype, BasedTools, 600.tools, AcidTools), so the floor
   moved from nineteen badges to fifty. Fazier was already in the row; Dang.ai
   stays out because it turned the free listing down. */
/* 2026-12-08 (directories-40): nine more free directories keep a listing only while
   their badge or a link back sits on our site — ToolPilot was already in the row, and
   Awesome Tools, LaunchZone, Toolfio, DevPages, SaaSRow, SubmitHunt, IndieSignal and
   Tulimoa joined it, so the floor moved from fifty badges to fifty-eight, and otra.city joined it as fifty-nine. */
/* 2026-12-10: directree.io hands a listing a do-follow link once its "Verified on directree"
   badge sits on the site, so that badge joined the row as sixty. */
/* 2026-12-10: TheSaaSDir drops a free submission on day 21 unless its "Featured on TheSaaSDir"
   badge links back, so that badge joined the row as sixty-one. */
/* 2026-12-10: TheAIToolsDir runs the same drop-on-day-21 rule for its own submission, so its
   badge followed TheSaaSDir's as sixty-two. */
/* 2026-12-11: AllMCPs hands the autocat-mcp listing a dofollow backlink only once its verified
   badge sits in the served HTML, so that badge joined the row as sixty-three; the DiscoverLaunches badge (2026-12-24) is sixty-four. */
check("the footer now keeps sixty-four directory badges", (foot.match(/<a /g) || []).length, 64);
["scanPanel", "devExitPanel", "wxPanel", "hotmovers", "whale-cluster", "arena", "signal-scorecard", "watchlist"].forEach(function (id) {
  ok("the Live 11 " + id + " survived", html.indexOf('id="' + id + '"') !== -1);
});

/* ======================= seven-language copy ======================= */
function readDict(name) {
  var start = html.indexOf("var " + name + " = {");
  if (start === -1) return null;
  var i = html.indexOf("{", start);
  var depth = 0, inStr = false, quote = "", esc = false, end = -1;
  for (; i < html.length; i++) {
    var c = html.charAt(i);
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === "\\") { esc = true; continue; }
      if (c === quote) inStr = false;
      continue;
    }
    if (c === '"' || c === "'") { inStr = true; quote = c; continue; }
    if (c === "{") depth++;
    else if (c === "}") { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  if (end === -1) return null;
  try { return new Function("return " + html.slice(html.indexOf("{", start), end))(); }
  catch (e) { return null; }
}
var L = readDict("L"), D = readDict("D");
ok("the static dictionary parses", !!L);
ok("the runtime dictionary parses", !!D);

var startMark = html.indexOf('<section id="alertRadar"');
var endMark = html.indexOf('<section id="arena"');
var newHtml = html.slice(startMark, endMark);
ok("the new markup sits between #live and #arena", startMark > html.indexOf('id="battle"') && endMark > startMark);

var keys = [];
var kre = /data-i18n-key="([^"]+)"|data-i18n-placeholder="([^"]+)"|data-i18n-aria="([^"]+)"/g, km;
while ((km = kre.exec(newHtml))) keys.push(km[1] || km[2] || km[3]);
var uniq = keys.filter(function (k, i) { return keys.indexOf(k) === i; });
ok("the new sections are fully wired for translation", uniq.length >= 70, uniq.length);
uniq.forEach(function (k) {
  ok("L." + k + " has six translations", !!L[k] && L[k].length === 6, L[k] ? L[k].length : null);
});

/* every runtime key the Live 12 script asks for must ship in seven languages */
var scriptStart = html.indexOf('<script id="live12-features">');
var scriptEnd = html.indexOf("</script>", scriptStart);
var script = html.slice(scriptStart, scriptEnd);
var used = {};
var ure = /"(x|al|bt|ct|di|sl|cm|tj)\.[A-Za-z0-9]+"/g, um;
while ((um = ure.exec(script))) used[um[0].slice(1, -1)] = 1;
var usedKeys = Object.keys(used);
ok("the Live 12 script asks for its own copy", usedKeys.length >= 110, usedKeys.length);
usedKeys.forEach(function (k) {
  ok("D." + k + " has seven translations", !!D[k] && D[k].length === 7, D[k] ? D[k].length : 7);
});
/* the cores also hand keys back to the page */
var coreUsed = {};
var cre = /key: "(x|al|bt|ct|di|sl|cm|tj)\.[A-Za-z0-9]+"/g, cm2;
while ((cm2 = cre.exec(alertSrc + btSrc + kitSrc))) coreUsed[cm2[0].slice(6, -1)] = 1;
var coreKeys = Object.keys(coreUsed);
ok("the cores hand back translation keys", coreKeys.length >= 15, coreKeys.length);
coreKeys.forEach(function (k) {
  ok("D." + k + " exists for the core", !!D[k] && D[k].length === 7);
});
/* and the backtest / toolkit error keys */
["bt.thin", "bt.badAmount", "bt.badTp", "cm.need2", "sl.noLiq", "sl.badAmount", "di.pNoFdv"].forEach(function (k) {
  ok("D." + k + " is shipped", !!D[k] && D[k].length === 7);
});

if (failures) {
  console.error("\n" + failures + " Live 12 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 12 checks passed (" + uniq.length + " static keys, " + usedKeys.length + " runtime keys).");
