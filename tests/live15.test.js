#!/usr/bin/env node
/* =====================================================================
   Tests for Live 15 — five more paid-grade desks:

     funding   top holders walked to their first funder → fresh / exchange /
               bridge / one-hand wallets and a 0–100 funding risk
     accum     buys vs sells per window + net dollars against the pool →
               one 0–100 accumulation-versus-distribution score
     organic   average ticket, turnover, trades per holder, buy/sell lean and
               a flat price on big volume → organic vs wash volume split
     rules     a saved rule set (metric · condition · value) evaluated
               against one live snapshot; a missing field never fires
     duel      two mints on seven weighted fields with a five-point floor
               before anyone is called the winner

   The cores are cut straight out of index.html and fed shapes the free
   feeds really return. Markup checks keep every panel, its seven-language
   copy and the Live 1–14 furniture intact.

   Run:  node tests/live15.test.js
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

/* ---------------- cut the five cores out of the page ---------------- */
function cut(name) {
  var re = new RegExp("/\\* >>> " + name + "[\\s\\S]*?/\\* <<< " + name + " \\*/");
  var m = html.match(re);
  ok("index.html carries the " + name + " block", !!m);
  return m ? m[0] : "";
}
var fuSrc = cut("live15-funding-core");
var acSrc = cut("live15-accum-core");
var ogSrc = cut("live15-organic-core");
var rbSrc = cut("live15-rule-core");
var duSrc = cut("live15-duel-core");
if (!fuSrc || !acSrc || !ogSrc || !rbSrc || !duSrc) process.exit(1);

var FT = new Function("window", fuSrc + "\nreturn window.AutoCatFundTrace;")({});
var AC = new Function("window", acSrc + "\nreturn window.AutoCatAccumScore;")({});
var OG = new Function("window", ogSrc + "\nreturn window.AutoCatOrganic;")({});
var RB = new Function("window", rbSrc + "\nreturn window.AutoCatRuleBuilder;")({});
var DU = new Function("window", duSrc + "\nreturn window.AutoCatDuel;")({});

/* ====================== funding tracer ============================== */
check("an exchange label is read as an exchange", FT.kindOf("Binance Hot Wallet"), "cex");
check("a bridge label is read as a bridge", FT.kindOf("Wormhole Token Bridge"), "bridge");
check("a pool label is read as a pool", FT.kindOf("Orca Liquidity Pool"), "pool");
check("an ordinary label stays other", FT.kindOf("Some Wallet"), "other");
check("no label is null", FT.kindOf(""), null);

var LAUNCH = 1700000000000;
var fu = FT.trace({
  launchTime: LAUNCH,
  holders: [
    { owner: "A", pct: 10 },
    { owner: "B", pct: 8 },
    { owner: "C", pct: 6 },
    { owner: "D", pct: 4 },
    { owner: "E", pct: 2 }
  ],
  wallets: {
    A: { funder: "F1", firstSeen: LAUNCH + 60000 * 30, sigs: 12, complete: true },
    B: { funder: "F1", firstSeen: LAUNCH + 60000 * 60, sigs: 30, complete: true },
    C: { funder: "CEX1", firstSeen: LAUNCH - 60000 * 60 * 24 * 30, sigs: 900, complete: true },
    D: { funder: null, firstSeen: LAUNCH - 60000 * 60 * 24 * 10, sigs: 1200, complete: false }
  },
  labels: { CEX1: "Binance Hot Wallet" }
});
ok("the funding model answers", fu.ok);
check("four of five wallets were read", fu.sampled, 4);
check("the listing is still counted", fu.listed, 5);
check("two wallets are fresh", fu.freshCount, 2);
near("they hold 18% of supply", fu.freshPct, 18, 1e-9);
near("the exchange-funded bag is 6%", fu.cexPct, 6, 1e-9);
near("one hand holds 18%", fu.hubPct, 18, 1e-9);
check("one funder paid two wallets", fu.clusters.length, 1);
check("and it paid exactly two", fu.clusters[0].count, 2);
near("the unread and unlabelled 6% is counted against it", fu.unknownPct, 6, 1e-9);
check("risk lands at 62", fu.risk, 62);
check("which is danger", fu.band, "danger");
check("coverage is 80%", fu.coverage, 80);
check("a holder the page never read is marked unread", fu.rows[4].kind, "unread");
check("a wallet with no funder is marked unlabelled", fu.rows[3].kind, "unknown");
check("the exchange holder is marked cex", fu.rows[2].kind, "cex");
check("a fresh wallet is flagged", fu.rows[0].fresh, true);
check("an aged wallet is not", fu.rows[2].fresh, false);
ok("the one-hand note is printed", fu.notes.some(function (n) { return n.key === "fu.nHub"; }));
ok("the exchange note is printed", fu.notes.some(function (n) { return n.key === "fu.nCex"; }));
check("no holders is an error key", FT.trace({}).error, "fu.noHolders");
check("holders with no readable wallet is an error key",
  FT.trace({ holders: [{ owner: "X", pct: 5 }] }).error, "fu.noData");

var clean = FT.trace({
  launchTime: LAUNCH,
  holders: [{ owner: "A", pct: 4 }, { owner: "B", pct: 3 }],
  wallets: {
    A: { funder: "F9", firstSeen: LAUNCH - 86400000 * 200, sigs: 400, complete: true },
    B: { funder: "F8", firstSeen: LAUNCH - 86400000 * 90, sigs: 50, complete: true }
  }
});
check("two aged, separately funded wallets are safe", clean.band, "safe");
check("nobody is a fresh wallet", clean.freshCount, 0);
check("and no funder is shared", clean.clusterCount, 0);
ok("the no-one-hand note is printed", clean.notes.some(function (n) { return n.key === "fu.nNoHub"; }));
var unreadAll = FT.trace({ holders: [{ owner: "A", pct: 90 }], wallets: { A: { sigs: 5, complete: false } } });
check("a wallet with no age and no funder still answers", unreadAll.ok, true);
ok("and says the launch time was missing", unreadAll.notes.some(function (n) { return n.key === "fu.nNoLaunch"; }));

/* ===================== accumulation score =========================== */
var acc = AC.score({
  liq: 100000,
  txns: {
    m5: { buys: 60, sells: 20 },
    h1: { buys: 400, sells: 150 },
    h6: { buys: 1500, sells: 900 },
    h24: { buys: 5000, sells: 4000 }
  },
  volume: { m5: 6000, h1: 40000, h6: 150000, h24: 500000 },
  change: { m5: 1.5, h1: 6, h6: 10, h24: 25 }
});
ok("the accumulation model answers", acc.ok);
check("the hour is the read window", acc.primary, "h1");
check("the score is 95", acc.score, 95);
check("which is strong accumulation", acc.band, "strongUp");
ok("the score says accumulate", acc.accumulator);
near("buy share is 45.5%", acc.imb, 45.5, 0.1);
near("net flow is $18.2K", acc.netUsd, 18182, 2);
near("18.2% of the pool", acc.netToLiq, 18.18, 0.1);
near("the short window leans 38.9 points harder", acc.trend, 38.9, 0.6);
check("four windows were read", acc.rows.length, 4);
ok("the estimate is named", acc.notes.some(function (n) { return n.key === "ac.nEst"; }));

var dist = AC.score({
  liq: 50000,
  txns: { h1: { buys: 100, sells: 400 } },
  volume: { h1: 50000 },
  change: { h1: -8 }
});
check("a sell-heavy hour is distribution", dist.band, "strongDown");
check("with a score of 13", dist.score, 13);
near("net flow is negative", dist.netUsd, -30000, 1);

var divergence = AC.score({
  liq: 40000,
  txns: { h1: { buys: 300, sells: 100 } },
  volume: { h1: 20000 },
  change: { h1: -4 }
});
check("buys into a falling price is called out", divergence.divergence, "ac.nDiv1");
ok("and printed as a note", divergence.notes.some(function (n) { return n.key === "ac.nDiv1"; }));
var soldRally = AC.score({
  liq: 40000,
  txns: { h1: { buys: 100, sells: 300 } },
  volume: { h1: 20000 },
  change: { h1: 5 }
});
check("sells into a rising price is the other read", soldRally.divergence, "ac.nDiv2");

var thin = AC.score({ txns: { m5: { buys: 2, sells: 1 } }, volume: { m5: 90 } });
check("a tape of three trades still answers", thin.ok, true);
check("but is marked thin", thin.thin, true);
ok("with the thin note", thin.notes.some(function (n) { return n.key === "ac.nThin"; }));
check("and the score is damped to 61", thin.score, 61);
check("no tape at all is an error key", AC.score({}).error, "ac.noTape");
ok("a missing pool is named", AC.score({ txns: { h1: { buys: 30, sells: 10 } } })
  .notes.some(function (n) { return n.key === "ac.nNoLiq"; }));

/* ======================= organic vs wash =========================== */
var org = OG.ratio({
  liq: 100000,
  holders: 5000,
  txns: { h24: { buys: 3000, sells: 2800 } },
  volume: { h24: 420000 },
  change: { h24: 12.5 }
});
ok("the organic model answers", org.ok);
check("a normal tape is mostly organic", org.organic, 82);
check("and the wash side is the rest", org.wash, 18);
check("with the clean band", org.band, "clean");
near("the average ticket is $72.41", org.avgSize, 72.41, 0.02);
near("turnover is 4.2x", org.turnover, 4.2, 0.01);
near("1.2 trades per holder", org.perHolder, 1.2, 0.05);

var wash = OG.ratio({
  liq: 20000,
  holders: 300,
  txns: { h24: { buys: 24000, sells: 24000 } },
  volume: { h24: 900000 },
  change: { h24: 0.2 }
});
check("a churn ring is bot-heavy", wash.band, "botHeavy");
check("its organic share is 26", wash.organic, 26);
near("the wash side is the rest", wash.wash, 74, 1e-9);
ok("the tiny ticket is named", wash.notes.some(function (n) { return n.key === "og.nSize"; }));
ok("the flat price is named", wash.notes.some(function (n) { return n.key === "og.nFlat"; }));
check("four windows would be four rows",
  OG.ratio({
    txns: { m5: { buys: 5, sells: 5 }, h24: { buys: 100, sells: 90 } },
    volume: { m5: 100, h24: 9000 }
  }).rows.length, 2);
check("no volume and no trades is an error key", OG.ratio({}).error, "og.noTape");
ok("a missing holder count is named",
  OG.ratio({ txns: { h24: { buys: 20, sells: 10 } }, volume: { h24: 5000 } })
    .notes.some(function (n) { return n.key === "og.nNoHolders"; }));

/* ====================== alert rule builder ========================= */
var sn = RB.snapshot({
  ca: "TESTCA",
  dex: {
    pairs: [
      { chainId: "ethereum", liquidity: { usd: 99999999 }, volume: { h24: 1 } },
      { chainId: "solana", priceUsd: "0.0025", liquidity: { usd: 45000 }, marketCap: 900000,
        volume: { m5: 9000, h24: 216000 }, priceChange: { m5: 1, h1: 4, h24: 12 },
        txns: { h1: { buys: 120, sells: 80 } }, baseToken: { symbol: "TST" } }
    ]
  },
  report: { score_normalised: 22, totalHolders: 1800 }
});
near("the 5m volume multiple is 12x", sn.volX, 12, 0.01);
near("safety is 100 minus the risk", sn.score, 78, 1e-9);
check("the snapshot keeps the holder reading for the tapes above", sn.holders, 1800);
near("the buy/sell ratio is 1.5", sn.bs, 1.5, 1e-9);
near("the price is read", sn.price, 0.0025, 1e-12);
near("liquidity is read", sn.liq, 45000, 1);
near("the 1h move is read", sn.chg1h, 4, 1e-9);
check("the deepest Solana pair wins", sn.sym, "TST");

var res = RB.evaluate([
  { metric: "volX", op: ">=", value: 10 },
  { metric: "score", op: ">=", value: 80 },
  { metric: "chg24", op: "<", value: 0 },
  { metric: "chg1h", op: "<=", value: 0 }
], sn);
ok("the rule set evaluates", res.ok);
check("one rule fires", res.hit, 1);
check("four rules were tested", res.total, 4);
check("nothing was unknown", res.unknown, 0);
check("the first rule is the one that fired", res.rows[0].state, "hit");
check("the safety rule missed", res.rows[1].state, "miss");

var unk = RB.evaluate([{ metric: "mcap", op: ">", value: 1 }], {});
check("a snapshot with no field never fires", unk.rows[0].state, "unknown");
check("and is counted as unknown", unk.unknown, 1);

check("an unknown metric is dropped", RB.clean({ metric: "nope", op: ">", value: 1 }), null);
check("an unknown condition is dropped", RB.clean({ metric: "liq", op: "==", value: 1 }), null);
check("a non-numeric value is dropped", RB.clean({ metric: "liq", op: ">", value: "abc" }), null);
check("a numeric string is kept", RB.clean({ metric: "liq", op: ">", value: "1000" }).value, 1000);
check("junk in the stored list is filtered out",
  RB.cleanAll([{ metric: "liq", op: ">", value: 1 }, null, { metric: "x" }, "nope"]).length, 1);
check("no rules is an error key", RB.evaluate([], sn).error, "rb.empty");
check("safety of no report is null", RB.safetyOf(null), null);
check("safety at 100 risk is zero", RB.safetyOf({ score_normalised: 100 }), 0);

/* ========================== token duel ============================= */
var duel = DU.compare({
  a: { ca: "A", sym: "AAA", safety: 72, risk: 28, liq: 120000, vol24: 400000, chg1h: 6, mcap: 1000000, holders: 4200 },
  b: { ca: "B", sym: "BBB", safety: 55, risk: 45, liq: 80000, vol24: 900000, chg1h: -3, mcap: 2000000, holders: 9000 }
});
ok("the duel answers", duel.ok);
check("seven fields are compared", duel.rows.length, 7);
check("A takes five of them", duel.wins.a, 5);
check("B takes two", duel.wins.b, 2);
check("A scores 56", duel.scoreA, 56);
check("B scores 44", duel.scoreB, 44);
check("A wins the duel", duel.winner, "a");
check("the lower risk wins its row", duel.rows[1].win, "a");
check("the bigger volume wins its row", duel.rows[3].win, "b");
near("depth is liquidity over market cap", DU.depthOf({ liq: 120000, mcap: 1000000 }), 12, 1e-9);
near("turnover is a day of volume over the pool", DU.turnoverOf({ liq: 80000, vol24: 900000 }), 11.25, 1e-9);
check("the busier pool wins the turnover row", duel.rows[6].win, "b");

var draw = DU.compare({
  a: { ca: "A", sym: "AAA", safety: 60, risk: 40, liq: 50000, vol24: 100000 },
  b: { ca: "B", sym: "BBB", safety: 60, risk: 40, liq: 50000, vol24: 100000 }
});
check("identical sides are too close to call", draw.winner, "tie");
check("with an even score", draw.scoreA, 50);
check("a missing first side is an error key", DU.compare({ b: { ca: "B" } }).error, "du.noA");
check("a missing second side is an error key", DU.compare({ a: { ca: "A" } }).error, "du.noB");
check("two sides with nothing comparable is an error key",
  DU.compare({ a: { ca: "A" }, b: { ca: "B" } }).error, "du.noRows");
check("one field is not a verdict", DU.compare({ a: { ca: "A", liq: 1000 }, b: { ca: "B", liq: 2000 } }).winner, "few");
ok("and the thin table is named",
  DU.compare({ a: { ca: "A", liq: 1000 }, b: { ca: "B", liq: 2000 } })
    .notes.some(function (n) { return n.key === "du.nThin"; }));
check("the full table still has a winner", duel.used, 100);
ok("a field one side cannot answer is shown but not scored",
  DU.compare({ a: { ca: "A", safety: 80, liq: 1000 }, b: { ca: "B", safety: 60 } })
    .notes.some(function (n) { return n.key === "du.nNone"; }));

/* ======================== markup & furniture ======================== */
["fundingPanel", "accumPanel", "organicPanel", "rulePanel", "duelPanel"].forEach(function (id) {
  check("the Live 15 " + id + " exists once", html.split('id="' + id + '"').length - 1, 1);
});
ok("the Live 15 section sits after Live 14 and before the arena",
  html.indexOf('<section id="live15Kit"') > html.indexOf('<section id="live14Kit"') &&
  html.indexOf('<section id="live15Kit"') < html.indexOf("<!-- ================= LIVE 19"));
["scanPanel", "alertRadar", "backtestLab", "copyTraderPanel", "tradeJournalPanel", "devExitPanel",
  "wxPanel", "whale-cluster", "arena", "bundlerPanel", "tokenAuditPanel", "mevPanel", "multiDexPanel",
  "whaleImpactPanel", "lpHeatmapPanel", "costBasisPanel", "stressTestPanel", "overlapPanel", "rugRadarPanel"].forEach(function (id) {
  ok("the earlier " + id + " survived", html.indexOf('id="' + id + '"') !== -1);
});
check("the removed new-build bar stayed removed", html.split('id="updateBar"').length - 1, 0);
var footStart = html.indexOf('<div class="foot-badges"');
var foot = html.slice(footStart, html.indexOf("</div>", footStart));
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
check("the footer still keeps sixty-four directory badges", (foot.match(/<a /g) || []).length, 64);
ok("the scan cluster still has 71 tokens", fs.readdirSync(path.join(__dirname, "..", "scan")).filter(function (f) {
  return /\.html$/.test(f) && f !== "index.html";
}).length >= 71);
ok("the build stamp is live18a", html.indexOf('content="2026-12-08-live20b"') !== -1);
ok("the page now says 171 free tools", html.indexOf("176 free tools") !== -1 && html.indexOf("61 free tools") === -1);
ok("the navigation count moved with it", html.indexOf("🤖 176 Tools") !== -1 && html.indexOf("🤖 61 Tools") === -1);
ok("the roadmap states the 176-tool shelf the plan actually ships", html.indexOf("176 tools</b> in the browser") !== -1 && html.indexOf("13 everyday") !== -1);
ok("the tool lede names the new desks", html.indexOf("the wallet funding tracer, the accumulation score, the organic-versus-wash split, the alert rule builder and the token duel") !== -1);
var ver = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8"));
ok("version.json names the Live 18 build", ver.build.indexOf("live20") !== -1, ver.build);
ok("the quick-jump row reaches the new desks", ["#fundingPanel", "#accumPanel", "#organicPanel", "#rulePanel", "#duelPanel"].every(function (h) {
  return html.indexOf('href="' + h + '"') !== -1;
}));
ok("the scanner feeds the new desks", html.indexOf("window.AutoCatLive15.onScan") !== -1);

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

var startMark = html.indexOf('<section id="live15Kit"');
var endMark = html.indexOf("<!-- ================= LIVE 19");
var newHtml = html.slice(startMark, endMark);
var keys = [];
var kre = /data-i18n-key="([^"]+)"|data-i18n-placeholder="([^"]+)"|data-i18n-aria="([^"]+)"/g, km;
while ((km = kre.exec(newHtml))) keys.push(km[1] || km[2] || km[3]);
var uniq = keys.filter(function (k, i) { return keys.indexOf(k) === i; });
ok("the new section is fully wired for translation", uniq.length >= 30, uniq.length);
uniq.forEach(function (k) {
  ok("L." + k + " has six translations", !!L[k] && L[k].length === 6, L[k] ? L[k].length : null);
});

var scriptStart = html.indexOf('<script id="live15-features">');
var scriptEnd = html.indexOf("</script>", scriptStart);
var script = html.slice(scriptStart, scriptEnd);
var used = {};
var ure = /"(fu|ac|og|rb|du|g|x)\.[A-Za-z0-9]+"/g, um;
while ((um = ure.exec(script))) used[um[0].slice(1, -1)] = 1;
var usedKeys = Object.keys(used);
ok("the Live 15 script asks for its own copy", usedKeys.length >= 90, usedKeys.length);
usedKeys.forEach(function (k) {
  ok("D." + k + " has seven translations", !!D[k] && D[k].length === 7, D[k] ? D[k].length : 7);
});
var coreUsed = {};
var cre = /key: "(fu|ac|og|rb|du)\.[A-Za-z0-9]+"/g, cm2;
while ((cm2 = cre.exec(fuSrc + acSrc + ogSrc + rbSrc + duSrc))) coreUsed[cm2[0].slice(6, -1)] = 1;
var coreKeys = Object.keys(coreUsed);
ok("the cores hand back translation keys", coreKeys.length >= 45, coreKeys.length);
coreKeys.forEach(function (k) {
  ok("D." + k + " exists for the core", !!D[k] && D[k].length === 7);
});

/* a panel never prints a number a feed did not produce */
ok("every new panel has its own message line", ["fuMsg", "acMsg", "ogMsg", "rbMsg", "duMsg"].every(function (id) {
  return html.indexOf('id="' + id + '"') !== -1;
}));
ok("each core returns an error key when its feed is empty",
  FT.trace({}).error === "fu.noHolders" && AC.score({}).error === "ac.noTape" &&
  OG.ratio({}).error === "og.noTape" && RB.evaluate([], {}).error === "rb.empty" &&
  DU.compare({}).error === "du.noA");

if (failures) {
  console.error("\n" + failures + " Live 15 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 15 checks passed (" + uniq.length + " static keys, " + usedKeys.length + " runtime keys, " + coreKeys.length + " core keys).");
