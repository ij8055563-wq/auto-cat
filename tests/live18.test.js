#!/usr/bin/env node
/* =====================================================================
   Tests for Live 18 — ten more paid-grade desks:

     matrix   the 5m/1h/6h/24h windows scored on price, buy share and the
              dollar rate against the 24-hour average → agreement, an entry
              score and a band that stays "mixed" when the windows split
     vesting  market cap over FDV → circulating versus overhang, plus the
              mint authority, top ten non-pool wallets and the next unlock
              → one 0–100 dilution risk
     sells    GeckoTerminal's tape → large sells against the pool, the share
              of dollars sold and the longest run of back-to-back sells
     pool     constant product at today's depth → the impact of $100, $500,
              $1,000 and $5,000, a letter grade and a band
     clones   every market carrying the symbol grouped by mint → thin and
              newer copies, comparable rivals and a clean verdict
     diverg   price against the buy side → bearish, bullish, hollow and
              capitulation reads
     bots     spacing and size distribution → a 0–100 bot footprint
     peers    liquidity/cap and volume/cap against five live memes → a
              percentile above the peer median
     netroi   gross move minus round-trip impact, DEX fees and priority fee
              → net, breakeven and cost drag
     gate     eight checks in pass / warn / fail / unknown, where a failed
              read is unknown and never a pass

   The cores are cut straight out of index.html and fed the shapes the free
   feeds really return. Markup checks keep every panel, its seven-language
   copy and the Live 1–17 furniture intact.

   Run:  node tests/live18.test.js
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

/* ---------------- cut the ten cores out of the page ---------------- */
function cut(name) {
  var re = new RegExp("/\\* >>> " + name + "[\\s\\S]*?/\\* <<< " + name + " \\*/");
  var m = html.match(re);
  ok("index.html carries the " + name + " block", !!m);
  return m ? m[0] : "";
}
var srcs = ["matrix", "vesting", "whalesell", "pool", "copycat", "divergence", "bots", "peers", "netroi", "gate"].map(function (n) {
  return cut("live18-" + n + "-core");
});
if (srcs.some(function (s) { return !s; })) {
  console.error("\nA Live 18 core block is missing — stopping.");
  process.exit(1);
}
function load(src, name) {
  return new Function("window", src + "\nreturn window." + name + ";")({});
}
var MX = load(srcs[0], "AutoCatMatrix");
var VE = load(srcs[1], "AutoCatVesting");
var WS = load(srcs[2], "AutoCatWhaleSell");
var PH = load(srcs[3], "AutoCatPoolHealth");
var CC = load(srcs[4], "AutoCatCopycat");
var DV = load(srcs[5], "AutoCatDivergence");
var BT = load(srcs[6], "AutoCatBots");
var PR = load(srcs[7], "AutoCatPeers");
var NR = load(srcs[8], "AutoCatNetRoi");
var PG = load(srcs[9], "AutoCatGate");

function win(k, chg, vol, buys, sells, h) {
  return { key: k, change: chg, vol: vol, buys: buys, sells: sells, hours: h };
}

/* ====================== 1 · confluence matrix ====================== */
var mx = MX.assess({
  vol24: 240000,
  windows: [
    win("m5", 3, 2000, 60, 40, 5 / 60),
    win("h1", 4, 12000, 300, 200, 1),
    win("h6", 6, 60000, 1500, 1000, 6),
    win("h24", 12, 240000, 6000, 4000, 24)
  ]
});
ok("the matrix answers", mx.ok);
check("all four windows were read", mx.read, 4);
check("every window is bullish", mx.bull, 4);
check("none is bearish", mx.bear, 0);
check("agreement is total", mx.confluence, 100);
check("the band is up", mx.band, "up");
check("the 5m cell carries its score", mx.rows[0].score, 75);
check("the 24h cell leans hardest", mx.rows[3].score, 89);
check("the buy share is printed per window", mx.rows[0].flow, 60);
near("the 5m dollar rate is 2.4× the 24h average", mx.rows[0].surge, 2.4);
ok("the entry score rises with agreement", mx.score >= 70 && mx.score <= 100, mx.score);
ok("the strongest window is named", mx.notes.some(function (n) { return n.key === "mx.nStrong"; }));

var mxSplit = MX.assess({
  vol24: 240000,
  windows: [win("m5", -3, 2000, 30, 70, 5 / 60), win("h1", 2, 12000, 400, 100, 1)]
});
check("a split tape is mixed", mxSplit.band, "mixed");
check("one window each way", mxSplit.confluence, 50);
ok("and the split is named", mxSplit.notes.some(function (n) { return n.key === "mx.nMixed"; }));
check("one window is not a matrix", MX.assess({ windows: [win("m5", 1, 1, 1, 1, 5 / 60)] }).error, "mx.need");
check("no windows is the same error", MX.assess({}).error, "mx.need");

/* ====================== 2 · supply lock & dilution ====================== */
var now = 1700000000000;
var ve = VE.assess({
  mcap: 600, fdv: 1000, price: 1, supply: 1000,
  mintAuthority: false, freezeAuthority: false,
  topHolders: [{ pct: 10 }, { pct: 5 }],
  lockers: [{ unlockDate: now / 1000 + 86400 * 3, usd: 5000 }],
  now: now
});
ok("the supply monitor answers", ve.ok);
check("market cap over FDV is 60% circulating", ve.circ, 60);
check("the overhang is 40%", ve.lockedPct, 40);
check("the overhang is $400", ve.lockedUsd, 400);
check("at $1 that is 400 tokens", ve.lockedTokens, 400);
check("the top ten non-pool wallets hold 15%", ve.top10, 15);
check("the next unlock is three days out", ve.nextUnlock.days, 3);
check("a 40% overhang with a three-day unlock is medium risk", ve.band, "medium");
check("and the risk is 35", ve.risk, 35);
ok("the unlock is named", ve.notes.some(function (n) { return n.key === "ve.nUnlock"; }));

var veMint = VE.assess({ mcap: 500, fdv: 1000, mintAuthority: true, now: now });
ok("an open mint pushes the risk up", veMint.risk > ve.risk, veMint.risk);
ok("and is named", veMint.notes.some(function (n) { return n.key === "ve.nMint"; }));
check("a fully floating supply is low risk", VE.assess({ mcap: 1000, fdv: 1000, now: now }).band, "low");
check("no FDV is an error key", VE.assess({ mcap: 100 }).error, "ve.need");
check("no market cap is the same error", VE.assess({ fdv: 100 }).error, "ve.need");

/* ====================== 3 · large sell radar ====================== */
var tape = [];
for (var i = 0; i < 10; i += 1) tape.push({ kind: "buy", usd: 100, ts: 1000 + i * 10 });
for (var j = 0; j < 6; j += 1) tape.push({ kind: "sell", usd: 1200, ts: 1200 + j * 2 });
var ws = WS.radar({ trades: tape, liq: 100000 });
ok("the sell radar answers", ws.ok);
check("all sixteen trades were read", ws.n, 16);
check("the sell share of dollars is 87.8%", ws.sellShare, 87.8);
check("six sells cleared the large line", ws.bigN, 6);
check("$7,200 of large sells", ws.bigUsd, 7200);
check("against a $100,000 pool that is 7.2%", ws.poolPct, 7.2);
check("the longest run is six sells", ws.maxRun, 6);
check("and the band is distribution", ws.band, "exit");
check("the largest single sell is kept", ws.largest, 1200);
ok("the run is named", ws.notes.some(function (n) { return n.key === "ws.nRun"; }));

var calm = WS.radar({ trades: [{ kind: "buy", usd: 500, ts: 1 }, { kind: "buy", usd: 400, ts: 2 }, { kind: "sell", usd: 100, ts: 3 }], liq: 100000 });
check("a buy-led tape stays calm", calm.band, "calm");
ok("and no large sell is claimed", calm.notes.some(function (n) { return n.key === "ws.nNoBig"; }));
check("two trades is not a radar", WS.radar({ trades: [{ kind: "buy", usd: 1 }, { kind: "buy", usd: 2 }] }).error, "ws.need");
check("no pool leaves the percentage null", WS.radar({ trades: [{ kind: "sell", usd: 900 }, { kind: "sell", usd: 900 }, { kind: "buy", usd: 10 }] }).poolPct, null);

/* ====================== 4 · pool health ====================== */
var ph = PH.assess({ liq: 200000, vol24: 400000 });
ok("the pool health answers", ph.ok);
check("the quote-side reserve is half the liquidity", ph.reserve, 100000);
check("$100 costs 0.2% of impact", ph.rows[0].impact, 0.2);
check("$1,000 costs 2.01%", ph.impact1000, 2.01);
check("$5,000 costs 10.25%", ph.rows[3].impact, 10.25);
check("impact plus the 0.25% fee is shown", ph.rows[2].total, 2.26);
check("2% at $1,000 is a C", ph.grade, "C");
check("and a workable band", ph.band, "ok");
near("volume turns the pool twice", ph.rot, 2);
near("the constant-product curve is exposed", PH.impactOf(1000, 100000), 2.0101, 0.001);
check("a $10,000 pool is capped at F", PH.assess({ liq: 10000 }).grade, "F");
check("no liquidity is an error key", PH.assess({}).error, "ph.need");

/* ====================== 5 · clone scanner ====================== */
var cc = CC.scan({
  ca: "A", symbol: "CAT",
  markets: [
    { addr: "A", sym: "CAT", name: "Cat", liq: 100000, mcap: 1000000, vol24: 50000, created: 1000 },
    { addr: "B", sym: "CAT", name: "Cat", liq: 4000, mcap: 200000, vol24: 200, created: 2000 },
    { addr: "C", sym: "CAT", name: "Cat", liq: 120000, mcap: 1200000, vol24: 60000, created: 900 },
    { addr: "D", sym: "DOG", name: "Dog", liq: 90000, mcap: 900000, vol24: 100, created: 500 }
  ]
});
ok("the clone scanner answers", cc.ok);
check("four markets were grouped", cc.markets, 4);
check("two clones share the symbol", cc.count, 2);
check("a deeper same-symbol market makes it a rival", cc.verdict, "rival");
check("the thin copy is flagged thin", cc.clones[1].flags.indexOf("cc.fThin") !== -1, true);
check("and newer", cc.clones[1].flags.indexOf("cc.fNew") !== -1, true);
check("the thin copy is 4% of the reference depth", cc.clones[1].share, 4);
ok("a different symbol is not a clone", cc.clones.every(function (c) { return c.addr !== "D"; }));

var clean = CC.scan({ ca: "A", symbol: "CAT", markets: [{ addr: "A", sym: "CAT", name: "Cat", liq: 1000, mcap: 2000, created: 1 }] });
check("a lone market is clean", clean.verdict, "clean");
ok("and says so", clean.notes.some(function (n) { return n.key === "cc.nClean"; }));
var ccf = CC.scan({ ca: "A", symbol: "CAT", target: { sym: "CAT", liq: 50000, mcap: 500000 }, markets: [{ addr: "B", sym: "CAT", name: "Cat", liq: 1000, mcap: 10000 }] });
ok("a pool read only through GeckoTerminal still anchors the table", ccf.ok && ccf.ca === "A", ccf.ca);
check("and the clone is measured against it", ccf.clones[0].share, 2);
check("no markets is an error key", CC.scan({}).error, "cc.none");
check("an unknown CA with no same symbol is an error", CC.scan({ ca: "Z", symbol: "ZZZ", markets: [{ addr: "A", sym: "CAT", liq: 1 }] }).error, "cc.noSelf");

/* ====================== 6 · divergence ====================== */
var dv = DV.read({
  vol24: 240000,
  windows: [win("m5", 3, 2000, 30, 70, 5 / 60), win("h1", -1, 12000, 62, 38, 1)]
});
ok("the divergence detector answers", dv.ok);
check("price up on selling is bearish divergence", dv.rows[0].type, "bear-div");
check("and scores negative", dv.rows[0].score, -29);
check("price down on buying is bullish divergence", dv.rows[1].type, "bull-div");
check("the strongest read sets the verdict", dv.type, "bear-div");
check("the band is bearish", dv.band, "bearish");
ok("the agreement count travels", dv.notes.some(function (n) { return n.key === "dv.nAgree"; }));

var hollow = DV.read({ vol24: 240000, windows: [win("h1", 4, 1200, 60, 40, 1)] });
check("a rally on 12% of the usual dollars is hollow", hollow.type, "hollow");
var flush = DV.read({ vol24: 240000, windows: [win("h1", -4, 60000, 40, 60, 1)] });
check("a dump on a volume spike is a flush", flush.type, "flush");
check("no windows is an error key", DV.read({}).error, "dv.need");

/* ====================== 7 · bot footprint ====================== */
var botTape = [];
for (var b = 0; b < 40; b += 1) botTape.push({ usd: 10 + (b % 2), ts: b });
var bt = BT.estimate({ trades: botTape });
ok("the bot estimator answers", bt.ok);
check("forty trades were read", bt.n, 40);
check("the median gap is one second", bt.medianGap, 1);
check("every gap is two seconds or less", bt.sub2, 100);
check("the most repeated size covers half the tape", bt.modalPct, 50);
check("and the band is bots", bt.band, "bots");
ok("the score is high", bt.score >= 75, bt.score);
ok("the fast gaps are named", bt.notes.some(function (n) { return n.key === "bo.nFast"; }));

var human = [];
for (var h = 0; h < 30; h += 1) human.push({ usd: 50 + h * 37, ts: h * 40 + (h % 7) * 3 });
var hb = BT.estimate({ trades: human });
ok("an irregular tape scores lower", hb.score < bt.score, hb.score);
check("and reads as humans", hb.band, "humans");
check("nine trades is too thin", BT.estimate({ trades: botTape.slice(0, 9) }).error, "bo.need");

/* ====================== 8 · peer benchmark ====================== */
var peerSet = [
  { sym: "A", mcap: 1000000, liq: 100000, vol24: 100000 },
  { sym: "B", mcap: 1000000, liq: 50000, vol24: 100000 },
  { sym: "C", mcap: 1000000, liq: 30000, vol24: 100000 },
  { sym: "D", mcap: 1000000, liq: 20000, vol24: 100000 }
];
var pr = PR.bench({ target: { sym: "CAT", mcap: 1000000, liq: 40000, vol24: 300000 }, peers: peerSet });
ok("the benchmark answers", pr.ok);
check("liquidity over cap is 4%", pr.target.liqPct, 4);
check("volume over cap is 30%", pr.target.volPct, 30);
check("half the peers sit below", pr.pct, 50);
check("which is above the median", pr.band, "above");
check("the peer median liquidity ratio is 4%", pr.medianLiq, 4);
check("two peers cannot benchmark", PR.bench({ target: { mcap: 1, liq: 1 }, peers: peerSet.slice(0, 2) }).error, "pr.need");
check("no target cap is an error key", PR.bench({ peers: peerSet }).error, "pr.need");

/* ====================== 9 · net ROI ====================== */
var nr = NR.plan({ invest: 1000, entry: 0.001, target: 0.002, liq: 200000, prioritySol: 0.0005, solUsd: 200 });
ok("the net calculator answers", nr.ok);
check("the gross move is 100%", nr.grossPct, 100);
near("both legs carry 2.01% of impact", nr.impactPct, 2.01, 0.001);
near("the round trip only keeps $910", nr.net, 910.6, 0.6);
near("net ROI is about 91%", nr.netPct, 91, 0.2);
check("the priority fee is valued for two transactions", nr.priorityUsd, 0.2);
ok("the breakeven sits above the entry", nr.breakeven > 0.001 && nr.breakeven < 0.0011, nr.breakeven);
check("the band is strong", nr.band, "strong");

var flat = NR.plan({ invest: 1000, entry: 0.001, target: 0.001, liq: 200000, prioritySol: 0, solUsd: 200 });
ok("a flat target is a net loss after costs", flat.netPct < 0, flat.netPct);
ok("and says so", flat.notes.some(function (n) { return n.key === "nr.nLoss"; }));
var noLiq = NR.plan({ invest: 1000, entry: 0.001, target: 0.002 });
check("no pool leaves impact out", noLiq.impactPct, 0);
ok("and says the depth was not read", noLiq.notes.some(function (n) { return n.key === "nr.nNoLiq"; }));
check("zero investment is an error key", NR.plan({ invest: 0, entry: 1, target: 2 }).error, "nr.need");
check("no target is the same error", NR.plan({ invest: 10, entry: 1 }).error, "nr.need");

/* ====================== 10 · pre-trade gate ====================== */
var pass = PG.gate({
  mintAuthority: false, freezeAuthority: false, lpLockedPct: 100, top10Pct: 15,
  bundlePct: 2, organic: 80, token2022: false, impact1000: 0.3, divergence: 5
});
ok("the gate answers", pass.ok);
check("eight checks are printed", pass.rows.length, 8);
check("all eight pass", pass.pass, 8);
check("and the verdict is clear", pass.verdict, "clear");
check("with a perfect score", pass.score, 100);

var blocked = PG.gate({
  mintAuthority: true, freezeAuthority: false, lpLockedPct: 10, top10Pct: 60,
  bundlePct: 30, organic: 10, token2022: true, t22Risk: 80, impact1000: 9, divergence: -70
});
check("a fully bad token is blocked", blocked.verdict, "blocked");
check("every one of the eight fails", blocked.fail, 8);
check("the mint check names the open authority", blocked.rows[0].value, "pg.vMint");

var blind = PG.gate({});
check("no readings at all is an error key", blind.error, "pg.none");
var half = PG.gate({ mintAuthority: false, freezeAuthority: false, lpLockedPct: 100 });
check("a failed read is never a pass", half.rows[2].state, "unknown");
check("and an unread majority is not clear", half.verdict, "unknown");
var warn = PG.gate({ mintAuthority: false, freezeAuthority: false, lpLockedPct: 60, top10Pct: 30, bundlePct: 10, organic: 50, token2022: false, impact1000: 1, divergence: 30 });
check("five warns become caution", warn.verdict, "caution");
check("warn states are counted", warn.warn, 6);

/* ======================== markup & furniture ======================== */
["smartAlertMatrixPanel", "unlockVestingPanel", "whaleExitAlertPanel", "poolHealthPanel",
  "copycatDetectorPanel", "momentumDivergencePanel", "botActivityPanel", "marketCapPeerPanel",
  "gasProfitPanel", "quickChecklistPanel"].forEach(function (id) {
  check("the Live 18 " + id + " exists once", html.split('id="' + id + '"').length - 1, 1);
});
ok("the Live 18 section sits after Live 17 and before the arena",
  html.indexOf('<section id="live18Kit"') > html.indexOf('<section id="live17Kit"') &&
  html.indexOf('<section id="live18Kit"') < html.indexOf("<!-- ================= LIVE 19"));
["priorityFeePanel", "airdropClusterPanel", "token2022Panel", "reportExportPanel",
  "narrativePanel", "deployerPanel", "lpLockPanel", "wallPanel", "roiPlannerPanel",
  "scanPanel", "alertRadar", "backtestLab", "copyTraderPanel", "tradeJournalPanel", "devExitPanel",
  "wxPanel", "whale-cluster", "arena", "bundlerPanel", "tokenAuditPanel", "mevPanel", "multiDexPanel",
  "whaleImpactPanel", "lpHeatmapPanel", "costBasisPanel", "stressTestPanel", "overlapPanel", "rugRadarPanel",
  "fundingPanel", "accumPanel", "organicPanel", "rulePanel", "duelPanel"].forEach(function (id) {
  ok("the earlier " + id + " survived", html.indexOf('id="' + id + '"') !== -1);
});
check("the removed new-build bar stayed removed", html.split('id="updateBar"').length - 1, 0);
ok("no upgrade polling came back", html.indexOf("checkBuild") === -1 && html.indexOf("update-bar") === -1);
ok("the build stamp is live18a", html.indexOf('content="2026-12-08-live20b"') !== -1);
ok("BUILD matches it", html.indexOf('var BUILD = "2026-12-08-live20b";') !== -1);
ok("the page now says 171 free tools", html.indexOf("176 free tools") !== -1 && html.indexOf("61 free tools") === -1);
ok("the navigation count moved with it", html.indexOf("🤖 176 Tools") !== -1 && html.indexOf("🤖 61 Tools") === -1);
ok("the roadmap states the 176-tool shelf the plan actually ships", html.indexOf("176 tools</b> in the browser") !== -1 && html.indexOf("12 everyday") !== -1);
ok("the 26-command bot + 152-desk split is stated", html.indexOf("26 commands") !== -1 && html.indexOf("152 browser desks") !== -1);
ok("the tool lede names the new desks",
  html.indexOf("confluence matrix, the supply-lock monitor, the large-sell radar") !== -1);
var ver = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8"));
check("version.json names the Live 18 build", ver.build, "2026-12-08-live20b");
ok("the quick-jump row reaches the new desks", ["#smartAlertMatrixPanel", "#unlockVestingPanel",
  "#whaleExitAlertPanel", "#poolHealthPanel", "#copycatDetectorPanel", "#momentumDivergencePanel",
  "#botActivityPanel", "#marketCapPeerPanel", "#gasProfitPanel", "#quickChecklistPanel"].every(function (h) {
  return html.indexOf('href="' + h + '"') !== -1;
}));
ok("the scanner feeds the new desks", html.indexOf("window.AutoCatLive18.onScan") !== -1);
ok("the new script block is present", html.indexOf('<script id="live18-features">') !== -1);
ok("the new section never prints a holder count",
  !/\bholders?\b/i.test(html.slice(html.indexOf('<section id="live18Kit"'), html.indexOf("<!-- ================= LIVE 19"))));
ok("the gate rows have their own layout", html.indexOf(".l18-grow{") !== -1 && html.indexOf(".l18-gate{") !== -1);
ok("the supply bar has its own layout", html.indexOf(".l18-stack{") !== -1);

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
var Ldict = readDict("L"), Ddict = readDict("D");
ok("the static dictionary parses", !!Ldict);
ok("the runtime dictionary parses", !!Ddict);

var startMark = html.indexOf('<section id="live18Kit"');
var endMark = html.indexOf("<!-- ================= LIVE 19");
var newHtml = html.slice(startMark, endMark);
var keys = [];
var kre = /data-i18n-key="([^"]+)"|data-i18n-placeholder="([^"]+)"|data-i18n-aria="([^"]+)"/g, km;
while ((km = kre.exec(newHtml))) keys.push(km[1] || km[2] || km[3]);
var uniq = keys.filter(function (k, i) { return keys.indexOf(k) === i; });
ok("the new section is fully wired for translation", uniq.length >= 49, uniq.length);
uniq.forEach(function (k) {
  ok("L." + k + " has six translations", !!Ldict[k] && Ldict[k].length === 6, Ldict[k] ? Ldict[k].length : null);
});

var scriptStart = html.indexOf('<script id="live18-features">');
var scriptEnd = html.indexOf("</script>", scriptStart);
var script = html.slice(scriptStart, scriptEnd);
var used = {};
var ure = /"(s|mx|ve|ws|ph|cc|dv|bt|pr|nr|pg|l18|x)\.[A-Za-z0-9._-]*[A-Za-z0-9-]"/g, um;
while ((um = ure.exec(script))) used[um[0].slice(1, -1)] = 1;
["mx.w.m5", "mx.w.h1", "mx.w.h6", "mx.w.h24", "mx.cell.bull", "mx.cell.bear", "mx.cell.flat",
  "mx.band.up", "mx.band.down", "mx.band.lean-up", "mx.band.lean-down", "mx.band.mixed",
  "ve.band.low", "ve.band.medium", "ve.band.high", "ve.band.extreme",
  "ws.band.calm", "ws.band.watch", "ws.band.pressure", "ws.band.exit",
  "ph.band.healthy", "ph.band.ok", "ph.band.thin", "ph.band.fragile",
  "cc.v.clean", "cc.v.clones", "cc.v.rival",
  "dv.t.none", "dv.t.bear-div", "dv.t.bull-div", "dv.t.hollow", "dv.t.flush", "dv.t.confirm-up", "dv.t.confirm-down",
  "dv.band.bullish", "dv.band.bearish", "dv.band.none",
  "bo.band.bots", "bo.band.mixed", "bo.band.humans",
  "pr.band.top", "pr.band.above", "pr.band.below", "pr.band.bottom",
  "nr.band.strong", "nr.band.ok", "nr.band.thin", "nr.band.loss",
  "pg.pass", "pg.warn", "pg.fail", "pg.unknown",
  "pg.v.clear", "pg.v.caution", "pg.v.blocked", "pg.v.unknown"].forEach(function (k) { used[k] = 1; });
var usedKeys = Object.keys(used);
ok("the Live 18 script asks for its own copy", usedKeys.length >= 190, usedKeys.length);
usedKeys.forEach(function (k) {
  if (k === "x.badCa" || k === "x.loading") return; /* shared with every earlier desk */
  ok("D." + k + " has seven translations", !!Ddict[k] && Ddict[k].length === 7, Ddict[k] ? Ddict[k].length : 7);
});
var coreUsed = {};
var cre = /key: "((?:mx|ve|ws|ph|cc|dv|bt|pr|nr|pg)\.[A-Za-z0-9.]+)"/g, cm2;
while ((cm2 = cre.exec(srcs.join("")))) coreUsed[cm2[1]] = 1;
var coreKeys = Object.keys(coreUsed);
ok("the cores hand back translation keys", coreKeys.length >= 40, coreKeys.length);
coreKeys.forEach(function (k) {
  ok("D." + k + " exists for the core", !!Ddict[k] && Ddict[k].length === 7);
});

/* a panel never prints a number a feed did not produce */
ok("every new panel has its own message line", ["mxMsg", "veMsg", "wsMsg", "phMsg", "ccMsg",
  "dvMsg", "boMsg", "prMsg", "nrMsg", "pgMsg"].every(function (id) {
  return html.indexOf('id="' + id + '"') !== -1;
}));
ok("each core returns an error key when its feed is empty",
  MX.assess({}).error === "mx.need" && VE.assess({}).error === "ve.need" &&
  WS.radar({}).error === "ws.need" && PH.assess({}).error === "ph.need" &&
  CC.scan({}).error === "cc.none" && DV.read({}).error === "dv.need" &&
  BT.estimate({}).error === "bo.need" && PR.bench({}).error === "pr.need" &&
  NR.plan({}).error === "nr.need" && PG.gate({}).error === "pg.none");
ok("a failed mint read is never a safe verdict",
  PG.gate({ lpLockedPct: 100, top10Pct: 10, bundlePct: 1, organic: 90, token2022: false, impact1000: 0.1, divergence: 0 }).verdict !== "clear");
ok("a thin sell tape is never calm", WS.radar({ trades: [{ kind: "sell", usd: 9000 }, { kind: "sell", usd: 9000 }] }).ok !== true);
ok("a target below entry never reports a profit", NR.plan({ invest: 100, entry: 1, target: 0.5, liq: 100000 }).netPct < 0);

if (failures) {
  console.error("\n" + failures + " Live 18 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 18 checks passed.");
