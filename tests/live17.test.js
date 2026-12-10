#!/usr/bin/env node
/* =====================================================================
   Tests for Live 17 — ten more paid-grade desks:

     priority   the RPC's recent prioritization fees → Normal / Fast / Turbo
                in µLamports per CU, priced per 200k-CU transaction, plus
                the network TPS from its own performance samples
     cluster    top wallets grouped by the block time of their oldest
                readable signature → same-window birth clusters, their
                supply share and a 0–100 risk (unknown, not safe, when
                fewer than three wallets could be read)
     perp       funding annualised at three settlements a day plus the
                long-account share → per-market heat and lean
     dexSplit   every pool weighed by dollars → venue share, widest price
                gap and what survives a 0.6% round trip
     t22        the mint account's owner and parsed extensions → transfer
                fee, permanent delegate, hooks, frozen default and a risk
     velocity   5m/1h/6h/24h converted to per-hour rates → acceleration and
                a 0–100 velocity score
     hands      the pool's trades → buy/sell dollar balance, turnover and
                fill size → diamond vs paper hands
     dca        realized hourly volatility → 3–5 tranche ladder, weighted
                average entry and the discount to spot
     beta       token and SOL candles matched by timestamp → beta, r and r²
     report     every read folded into one structure and one markdown page,
                with "not read" where nothing was read

   The cores are cut straight out of index.html and fed the shapes the free
   feeds really return. Markup checks keep every panel, its seven-language
   copy and the Live 1–16 furniture intact.

   Run:  node tests/live17.test.js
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
var pfSrc = cut("live17-priority-core");
var acSrc = cut("live17-cluster-core");
var psSrc = cut("live17-perp-core");
var dmSrc = cut("live17-dex-core");
var t22Src = cut("live17-t22-core");
var svSrc = cut("live17-velocity-core");
var dhSrc = cut("live17-hands-core");
var dcaSrc = cut("live17-dca-core");
var sbSrc = cut("live17-beta-core");
var rpeSrc = cut("live17-report-core");
if (!pfSrc || !acSrc || !psSrc || !dmSrc || !t22Src || !svSrc || !dhSrc || !dcaSrc || !sbSrc || !rpeSrc) {
  console.error("\nA Live 17 core block is missing — stopping.");
  process.exit(1);
}

function load(src, name) {
  return new Function("window", src + "\nreturn window." + name + ";")({});
}
var PF = load(pfSrc, "AutoCatPriority");
var AC = load(acSrc, "AutoCatCluster");
var PS = load(psSrc, "AutoCatPerp");
var DM = load(dmSrc, "AutoCatDexSplit");
var T22 = load(t22Src, "AutoCatToken2022");
var SV = load(svSrc, "AutoCatVelocity");
var DH = load(dhSrc, "AutoCatHands");
var DCA = load(dcaSrc, "AutoCatDca");
var SB = load(sbSrc, "AutoCatSectorBeta");
var RPE = load(rpeSrc, "AutoCatReport");

var T22_PROGRAM = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
var SPL_PROGRAM = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";

/* ====================== priority fee & congestion ==================== */
var fees = [0, 1000, 2000, 2000, 3000, 4000, 10000, 20000, 50000, 100000];
var feeRows = fees.map(function (v) { return { prioritizationFee: v }; });
var pf = PF.assess({
  fees: feeRows,
  samples: [
    { numTransactions: 100000, numSlots: 150, samplePeriodSecs: 60 },
    { numTransactions: 90000, numSlots: 149, samplePeriodSecs: 60 }
  ]
});
ok("the fee ladder answers", pf.ok);
check("every fee sample was read", pf.read, 10);
check("both performance samples were used", pf.samplesRead, 2);
check("TPS is transactions over the sample period", pf.tps, 1583);
check("1,583 TPS is a normal block space", pf.band, "normal");
check("and the advice says so", pf.advice, "pf.aNormal");
check("the median fee is 3,500 µLamports/CU", pf.p50, 3500);
check("p75 sits above the median", pf.p75, 17500);
check("p90 above that", pf.p90, 55000);
check("the highest recent fee is kept", pf.top, 100000);
check("the transaction is priced at 200k CU", pf.cu, 200000);
near("55,000 µLamports/CU (p90) costs 0.000011 SOL", pf.tiers[2].sol, 0.000011, 1e-12);
ok("and the median tier is far cheaper than turbo", pf.tiers[0].sol < pf.tiers[2].sol);
check("the tiers are named normal, fast, turbo", pf.tiers.map(function (t) { return t.key; }).join(","), "normal,fast,turbo");
ok("the ladder is monotonic", pf.tiers[0].fee <= pf.tiers[1].fee && pf.tiers[1].fee <= pf.tiers[2].fee);
ok("a 100k spike over a 3.5k median is named", pf.notes.some(function (n) { return n.key === "pf.nSpike"; }));

var pfNoSamples = PF.assess({ fees: [{ prioritizationFee: 1000 }, { prioritizationFee: 2000 }] });
check("without samples TPS is null", pfNoSamples.tps, null);
check("without samples the band is unknown", pfNoSamples.band, "unknown");
check("and the advice cannot claim calm", pfNoSamples.advice, "pf.aUnknown");
ok("the missing samples are named", pfNoSamples.notes.some(function (n) { return n.key === "pf.nNoSamples"; }));
ok("a two-sample ladder is called thin", pfNoSamples.notes.some(function (n) { return n.key === "pf.nFew"; }));
check("no fees at all is an error key", PF.assess({}).error, "pf.noFees");
check("an empty list is the same error", PF.assess({ fees: [] }).error, "pf.noFees");
ok("a busy network moves the band", PF.assess({
  fees: [{ prioritizationFee: 1000 }],
  samples: [{ numTransactions: 130000, numSlots: 150, samplePeriodSecs: 60 }]
}).band === "busy");
ok("a congested network moves it further", PF.assess({
  fees: [{ prioritizationFee: 1000 }],
  samples: [{ numTransactions: 200000, numSlots: 150, samplePeriodSecs: 60 }]
}).band === "congested");

/* ====================== sybil / airdrop clusters ===================== */
var T0 = 1700000000000;
var cl = AC.detect({
  wallets: [
    { addr: "A", pct: 5, firstSeen: T0 },
    { addr: "B", pct: 4, firstSeen: T0 + 10000 },
    { addr: "C", pct: 3, firstSeen: T0 + 20000 },
    { addr: "D", pct: 2, firstSeen: T0 + 5 * 86400000 },
    { addr: "E", pct: 1, firstSeen: null }
  ],
  windowSec: 90,
  minWallets: 3
});
ok("the cluster scan answers", cl.ok);
check("four wallets had a readable birth time", cl.read, 4);
check("one wallet had none", cl.unread, 1);
check("the cluster holds 12% of supply", cl.clusterPct, 12);
check("one cluster was found", cl.clusters.length, 1);
check("with three wallets in it", cl.clusters[0].n, 3);
check("spanning twenty seconds", cl.clusters[0].span, 20);
check("the largest wallet in it is named", cl.clusters[0].top, "A");
check("a 12% cluster is caution", cl.verdict, "caution");
check("and scores 48", cl.score, 48);
ok("the unread wallet is never counted as clustered",
  cl.notes.some(function (n) { return n.key === "ac.nUnread" && n.vars.n === 1; }));

var clFew = AC.detect({ wallets: [
  { addr: "A", pct: 5, firstSeen: T0 },
  { addr: "B", pct: 4, firstSeen: T0 + 1000 }
] });
check("two readable wallets score null, not zero", clFew.score, null);
check("and the verdict is unknown, not safe", clFew.verdict, "unknown");
ok("the unknown verdict is explained", clFew.notes.some(function (n) { return n.key === "ac.nUnknown"; }));

var clSec = AC.detect({ wallets: [
  { addr: "A", pct: 3, firstSeen: 1000 },
  { addr: "B", pct: 2, firstSeen: 1000 },
  { addr: "C", pct: 1, firstSeen: 1500 },
  { addr: "D", pct: 1, firstSeen: 99999999 }
] });
check("three wallets born in one second are counted", clSec.sameSecond, 1);
check("a 6% cluster stays inside safe", clSec.verdict, "safe");

var clBig = AC.detect({ wallets: [
  { addr: "A", pct: 20, firstSeen: T0 },
  { addr: "B", pct: 15, firstSeen: T0 + 1000 },
  { addr: "C", pct: 5, firstSeen: T0 + 2000 }
] });
check("a 40% cluster is danger", clBig.verdict, "danger");
ok("the danger score is high", clBig.score >= 100);

check("no wallets at all is an error key", AC.detect({}).error, "ac.none");
check("wallets with no readable time is its own error", AC.detect({ wallets: [{ addr: "A", pct: 1, firstSeen: null }] }).error, "ac.noTimes");
ok("a wide birth spread finds no cluster", AC.detect({ wallets: [
  { addr: "A", pct: 1, firstSeen: 0 },
  { addr: "B", pct: 1, firstSeen: 3600000 },
  { addr: "C", pct: 1, firstSeen: 7200000 }
] }).clusters.length === 0);

/* ========================= perp funding heat ======================== */
var ps = PS.read({ rows: [
  { sym: "SOL", funding: 0.0001, longRatio: 55 },
  { sym: "PEPE", funding: -0.0005, longRatio: 41 },
  { sym: "BONK", funding: 0.001, longRatio: null }
] });
ok("the funding gauge answers", ps.ok);
check("three markets were scored", ps.count, 3);
var bySym = {};
ps.rows.forEach(function (r) { bySym[r.sym] = r; });
near("0.0001 per 8h is a 10.95% annual rate", bySym.SOL.apr, 10.95, 0.01);
near("a long 55% account share is +5pp", bySym.SOL.skew, 5, 0.01);
check("SOL is not crowded at 55%", bySym.SOL.state, "long");
near("negative funding annualises to −54.75%", bySym.PEPE.apr, -54.75, 0.01);
check("PEPE is a crowded short", bySym.PEPE.state, "short");
check("PEPE's heat is 55", bySym.PEPE.heat, 55);
check("BONK scores on funding alone", bySym.BONK.heat, 60);
check("BONK's ratio stays null", bySym.BONK.longRatio, null);
check("the market heat averages the three", ps.marketHeat, 43);
check("43 is a cool market", ps.band, "cool");
check("two markets lean long and one short", ps.longs + "/" + ps.shorts, "2/1");
ok("the missing long/short ratio is named", ps.notes.some(function (n) { return n.key === "ps.nNoRatio"; }));

var psFour = PS.read({ rows: [{ sym: "SOL", funding: 0.0001, longRatio: 60, intervalHours: 4 }] });
near("a 4h funding interval annualises twice as fast", psFour.rows[0].apr, 21.9, 0.01);
var psEight = PS.read({ rows: [{ sym: "SOL", funding: 0.0001, longRatio: 60, intervalHours: 8 }] });
near("an 8h interval is three settlements a day", psEight.rows[0].apr, 10.95, 0.01);

var psHot = PS.read({ rows: [{ sym: "SOL", funding: 0.002, longRatio: 72 }] });
check("very heavy funding is hot", psHot.band, "hot");
ok("the hot note is printed", psHot.notes.some(function (n) { return n.key === "ps.nHot"; }));
check("no rows is an error key", PS.read({}).error, "ps.none");
check("a row with neither field is skipped", PS.read({ rows: [{ sym: "X" }] }).error, "ps.none");

/* ====================== multi-DEX share & arb ======================= */
var dm = DM.split({ pairs: [
  { dexId: "raydium", liq: 1000000, price: 0.001 },
  { dexId: "orca", liq: 200000, price: 0.00105 },
  { dexId: "meteora", liq: 50000, price: 0.00099 },
  { dexId: "pumpswap", liq: 0, price: 0.001 }
] });
ok("the pool split answers", dm.ok);
check("three pools carry liquidity", dm.count, 3);
check("total liquidity is $1.25M", dm.total, 1250000);
check("Raydium is the leader", dm.leader, "raydium");
check("holding 80% of the dollars", dm.leaderShare, 80);
check("the widest pool gap is 6.061%", dm.gap, 6.061);
check("5.461% survives a 0.6% round trip", dm.net, 5.461);
check("an 80/20 split is a clear leader", dm.status, "leader");
check("the cheapest pool is named", dm.cheap, "meteora");
check("the dearest pool is named", dm.deep, "orca");
ok("the $0 pool is named as unread liquidity", dm.notes.some(function (n) { return n.key === "dm.nNoLiq"; }));
ok("the surviving gap is printed", dm.notes.some(function (n) { return n.key === "dm.nArb" && n.vars.v === 5.461; }));

var dmOne = DM.split({ pairs: [{ dexId: "raydium", liq: 1000, price: 1 }] });
check("one pool is status single", dmOne.status, "single");
check("one pool has no gap", dmOne.gap, 0);
ok("the single-pool note is printed", dmOne.notes.some(function (n) { return n.key === "dm.nSingle"; }));

var dmClose = DM.split({ pairs: [
  { dexId: "a", liq: 1000, price: 1 },
  { dexId: "b", liq: 1000, price: 1.002 }
] });
check("a 0.2% gap nets negative", dmClose.net, -0.4);
ok("no-arbitrage is printed", dmClose.notes.some(function (n) { return n.key === "dm.nNoArb"; }));
check("a 50/50 split is spread", dmClose.status, "spread");

var dmConc = DM.split({ pairs: [
  { dexId: "raydium", liq: 950000, price: 1 },
  { dexId: "orca", liq: 50000, price: 1 }
] });
check("95% on one venue is concentrated", dmConc.status, "concentrated");
ok("the concentration is named", dmConc.notes.some(function (n) { return n.key === "dm.nConcentrated"; }));
check("no pools at all is an error key", DM.split({ pairs: [] }).error, "dm.noPools");

/* ======================= Token-2022 extension audit ================= */
var t22 = T22.audit({
  owner: T22_PROGRAM,
  mintAuthority: "MINTKEY",
  freezeAuthority: null,
  extensions: [
    { extension: "transferFeeConfig", state: { newerTransferFee: { transferFeeBasisPoints: "500", maximumFee: "1000000" } } },
    { extension: "permanentDelegate", state: { delegate: "DEL12345" } },
    { extension: "transferHook", state: { programId: "HOOK999" } }
  ]
});
ok("the mint audit answers", t22.ok);
ok("the owner is read as Token-2022", t22.is2022);
check("the program label is token2022", t22.program, "token2022");
check("a 500bp fee is 5%", t22.feePct, 5);
check("the maximum fee is kept", t22.maxFee, 1000000);
check("the permanent delegate is named", t22.delegate, "DEL12345");
check("the hook program is named", t22.hook, "HOOK999");
check("three extensions were read", t22.extensions.length, 3);
check("fee, delegate, hook and mint authority score 100", t22.score, 100);
check("and the verdict is danger", t22.verdict, "danger");
ok("the fee flag carries the percentage", t22.flags.some(function (f) { return f.key === "t22.flagFee" && f.vars.p === 5; }));
ok("the delegate flag is danger", t22.flags.some(function (f) { return f.key === "t22.delegate" && f.level === "danger"; }));
ok("the hook is flagged", t22.flags.some(function (f) { return f.key === "t22.hook"; }));
ok("the mint authority is flagged", t22.flags.some(function (f) { return f.key === "t22.mintAuth"; }));

var t22SplClean = T22.audit({ owner: SPL_PROGRAM, extensions: [] });
check("a clean SPL mint scores a real zero", t22SplClean.score, 0);
check("and it is safe", t22SplClean.verdict, "safe");
ok("the SPL note explains it", t22SplClean.notes.some(function (n) { return n.key === "t22.nSpl"; }));
ok("a clean mint has no flags", t22SplClean.flags.length === 0);

var t22Zero = T22.audit({ owner: T22_PROGRAM, extensions: [
  { extension: "transferFeeConfig", state: { newerTransferFee: { transferFeeBasisPoints: "0" } } }
] });
check("a 0bp fee adds no risk", t22Zero.score, 0);
ok("a zero fee is still reported", t22Zero.flags.some(function (f) { return f.key === "t22.feeZero"; }));

var t22Frozen = T22.audit({ owner: T22_PROGRAM, extensions: [
  { extension: "defaultAccountState", state: { state: "frozen" } },
  { extension: "permanentDelegate", state: { delegate: "D" } }
] });
check("frozen default + delegate is danger", t22Frozen.verdict, "danger");
ok("a frozen default is flagged", t22Frozen.flags.some(function (f) { return f.key === "t22.frozen"; }));

check("no owner is an error key", T22.audit({}).error, "t22.noAcct");
check("another program is not a mint", T22.audit({ owner: "SomethingElse111111111111111111111111111111" }).error, "t22.notMint");

/* ========================= trade velocity =========================== */
var sv = SV.meter({
  txns: { m5: 12, h1: 60, h6: 180, h24: 400 },
  vol: { m5: 1200, h1: 3000, h6: 9000, h24: 40000 },
  chg: { m5: 2, h1: 5 },
  boosts: { active: 1 }
});
ok("the velocity meter answers", sv.ok);
check("12 trades in 5m are 144 an hour", sv.txnHour.m5, 144);
check("400 trades in 24h are 16.67 an hour", sv.txnHour.h24, 16.67);
near("5m runs 2.4× the last hour", sv.accel.m5, 2.4, 0.001);
check("1h runs 2× the 6h rate", sv.accel.h1, 2);
near("dollars accelerate 4.8× over the hour", sv.volAccel.m5, 4.8, 0.001);
check("the boost is read", sv.boost, 1);
check("a surging tape scores 100", sv.score, 100);
check("and the band is surging", sv.band, "surging");
ok("the active boost is named", sv.notes.some(function (n) { return n.key === "sv.nBoost"; }));

var svOnlyDay = SV.meter({ txns: { h24: 400 } });
check("a day-only feed cannot accelerate", svOnlyDay.accel.m5, null);
check("and stays unknown", svOnlyDay.band, "unknown");
ok("the missing windows are named", svOnlyDay.notes.some(function (n) { return n.key === "sv.nNoAccel"; }));

var svFalling = SV.meter({ txns: { m5: 1, h1: 120, h6: 900, h24: 5000 }, vol: { m5: 10, h1: 4000, h6: 40000, h24: 300000 } });
ok("a fading tape scores low", svFalling.score < 40, svFalling.score);
check("and reads cooling", svFalling.band, "cooling");
check("no window at all is an error key", SV.meter({}).error, "sv.none");

/* ========================== hands index ============================= */
var dh = DH.index({ trades: [
  { kind: "buy", usd: 100 }, { kind: "buy", usd: 200 }, { kind: "buy", usd: 150 },
  { kind: "sell", usd: 50 }, { kind: "sell", usd: 20 }, { kind: "buy", usd: 300 }
], vol24: 50000, mcap: 1000000, liq: 200000 });
ok("the hands index answers", dh.ok);
check("six trades were graded", dh.n, 6);
check("four were buys and two sells", dh.buys + "/" + dh.sells, "4/2");
check("91.5% of the dollars bought", dh.buyShare, 91.5);
check("the average fill is $136.67", dh.avg, 136.67);
check("the median fill is $125", dh.median, 125);
check("turnover is 0.05× the cap", dh.turnover, 0.05);
check("buy-heavy, low-turnover tape is diamond", dh.band, "diamond");
ok("and scores high", dh.score === 90, dh.score);
ok("a six-trade sample is called thin", dh.notes.some(function (n) { return n.key === "dh.nThin" && n.vars.n === 6; }));

var dhSell = DH.index({ trades: [
  { kind: "sell", usd: 100 }, { kind: "sell", usd: 100 }, { kind: "sell", usd: 100 },
  { kind: "sell", usd: 100 }, { kind: "sell", usd: 100 }
], vol24: 4000000, mcap: 1000000, liq: 100000 });
check("pure selling with 4× turnover scores zero", dhSell.score, 0);
check("and reads as a flip", dhSell.band, "flip");
ok("the 4× turnover is named", dhSell.notes.some(function (n) { return n.key === "dh.nTurn"; }));

var dhNoCap = DH.index({ trades: [
  { kind: "buy", usd: 100 }, { kind: "buy", usd: 100 }, { kind: "buy", usd: 100 },
  { kind: "sell", usd: 90 }, { kind: "sell", usd: 90 }
], vol24: 5000 });
check("without a cap turnover stays null, not zero", dhNoCap.turnover, null);
ok("the blank turnover is explained", dhNoCap.notes.some(function (n) { return n.key === "dh.nNoTurn"; }));

check("four trades is too thin to grade", DH.index({ trades: [
  { kind: "buy", usd: 1 }, { kind: "buy", usd: 1 }, { kind: "sell", usd: 1 }, { kind: "buy", usd: 1 }
] }).error, "dh.need");
check("zero dollars is its own error", DH.index({ trades: [
  { kind: "buy", usd: 0 }, { kind: "buy", usd: 0 }, { kind: "buy", usd: 0 }, { kind: "buy", usd: 0 }, { kind: "buy", usd: 0 }
] }).error, "dh.zero");

/* ============================ DCA ladder ============================ */
var closes = [1, 0.98, 1.01, 0.99, 1.02, 1.0, 0.97, 1.03, 1.01, 0.99, 1.04, 1.02, 1.0, 1.05, 1.03, 1.01, 1.06, 1.04, 1.02, 1.07, 1.05, 1.03, 1.08, 1.06, 1.04, 1.09, 1.07, 1.05, 1.1, 1.08, 1.06, 1.11, 1.09, 1.07, 1.12, 1.1, 1.08, 1.13, 1.11, 1.09];
var dc = DCA.plan({ candles: closes.map(function (c) { return { c: c }; }), price: 1.09, budget: 1000 });
ok("the DCA planner answers", dc.ok);
ok("hourly volatility is read", dc.vol > 0, dc.vol);
ok("daily volatility is the hourly one scaled", dc.dailyVol > dc.vol, dc.dailyVol);
ok("three to five tranches are offered", dc.tranches >= 3 && dc.tranches <= 5, dc.tranches);
check("the level count matches the tranche count", dc.levels.length, dc.tranches);
check("the first tranche is at spot", dc.levels[0].drop, 0);
ok("each rung sits below the one above", dc.levels.every(function (l, i) { return i === 0 || l.price < dc.levels[i - 1].price; }));
var sum = dc.levels.reduce(function (a, l) { return a + l.usd; }, 0);
near("the tranches spend the whole budget", sum, 1000, 0.05);
ok("more dollars go to lower rungs", dc.levels[dc.levels.length - 1].usd > dc.levels[0].usd);
ok("the weighted average sits under spot", dc.avgEntry < 1.09, dc.avgEntry);
ok("which reads as a discount", dc.discount > 0, dc.discount);

var dcFive = DCA.plan({ candles: closes.map(function (c) { return { c: c }; }), price: 1.09, tranches: 5 });
check("a requested five tranches stays five", dcFive.tranches, 5);
var dcFlat = DCA.plan({ candles: closes.map(function () { return { c: 1 }; }), price: 1, budget: 900 });
check("a flat feed has zero volatility", dcFlat.vol, 0);
ok("and says so", dcFlat.notes.some(function (n) { return n.key === "dca.nFlat"; }));
ok("a flat feed still keeps a minimum step", dcFlat.step >= 1.5, dcFlat.step);
check("eleven candles is too few", DCA.plan({ candles: closes.slice(0, 11).map(function (c) { return { c: c }; }) }).error, "dca.need");
var dcDepth = DCA.plan({ candles: closes.map(function (c) { return { c: c }; }), price: 1.09, budget: 5000, liq: 100000 });
ok("a budget that is 5% of the pool is named", dcDepth.notes.some(function (n) { return n.key === "dca.nDepth"; }));

/* ============================= beta ================================ */
var tok = [], sol = [];
for (var i = 0; i < 30; i += 1) {
  sol.push({ t: i * 3600000, c: Math.round((1 + 0.01 * Math.sin(i)) * 1e9) / 1e9 });
  tok.push({ t: i * 3600000, c: Math.round((1 + 0.02 * Math.sin(i) + 0.001 * i) * 1e9) / 1e9 });
}
var sb = SB.beta({ token: tok, sol: sol });
ok("the beta read answers", sb.ok);
check("every candle was matched", sb.points, 29);
near("a token moving twice as far has beta ~2", sb.beta, 2, 0.15);
check("it tracks above 1.5", sb.band, "high");
ok("the correlation is near one", sb.corr > 0.95, sb.corr);
ok("and r² is near one", sb.r2 > 0.9, sb.r2);
ok("the beta is called out in a note", sb.notes.some(function (n) { return n.key === "sb.nHigh"; }));

var tokMiss = tok.filter(function (k) { return k.t % 7200000 === 0; });
check("misaligned timestamps cannot be compared", SB.beta({ token: tokMiss, sol: sol.slice(0, 5) }).error, "sb.need");
var flatSol = [];
for (var j = 0; j < 20; j += 1) flatSol.push({ t: j * 3600000, c: 5 });
check("a flat SOL feed has no variance", SB.beta({ token: tok.slice(0, 20), sol: flatSol }).error, "sb.flat");

var tokSame = [], solSame = [];
for (var k = 0; k < 20; k += 1) {
  var v = 1 + 0.01 * Math.sin(k);
  tokSame.push({ t: k * 3600000, c: v });
  solSame.push({ t: k * 3600000, c: v });
}
var sbSame = SB.beta({ token: tokSame, sol: solSame });
check("a token that is SOL has beta 1", sbSame.beta, 1);
check("and is market-like", sbSame.band, "market");

/* ============================ the report =========================== */
var rep = RPE.build({
  mint: "MINT", sym: "CAT", at: T0,
  price: 0.001, mcap: 500000, liq: 80000, vol24: 120000, score: 72,
  safety: { score: 72, verdict: "safe" },
  t22: { score: 30, verdict: "caution" },
  cluster: { clusterPct: 12, score: 48 },
  velocity: { score: 61, band: "heating" },
  hands: { score: 58, band: "steady", turnover: 1.4 },
  beta: { beta: 1.8, corr: 0.7, band: "high" },
  dca: { avgEntry: 0.00094, vol: 3.2 }
});
ok("the report builds", rep.ok);
check("it carries the symbol and the mint", rep.sym + "/" + rep.mint, "CAT/MINT");
check("four sections", rep.sections.length, 4);
check("twenty-one rows were read", rep.read, 21);
check("one row was not read", rep.missing, 1);
var gradeRow = null;
rep.sections.forEach(function (s) { s.rows.forEach(function (r) { if (r.label === "rpe.grade") gradeRow = r; }); });
ok("a thing nobody read stays null", gradeRow && gradeRow.value === null);

var md = RPE.markdown(rep, {
  t: function (k, v) { return k + (v ? " " + JSON.stringify(v) : ""); },
  usd: function (v) { return "$" + v; },
  price: function (v) { return "$" + v; },
  pct: function (v) { return v + "%"; },
  when: function () { return "T0"; },
  missing: "NOT-READ",
  title: function (r) { return "Note " + r.sym; }
});
ok("the markdown opens with a title", md.indexOf("# Note CAT") === 0);
ok("it carries the mint", md.indexOf("`MINT`") !== -1);
ok("it has every section heading", ["rpe.sec.scan", "rpe.sec.risk", "rpe.sec.flow", "rpe.sec.sector"].every(function (k) { return md.indexOf("## " + k) !== -1; }));
ok("the unread grade prints as not read, not as zero", md.indexOf("**rpe.grade**: NOT-READ") !== -1);
ok("a read value prints", md.indexOf("**rpe.score**: 72") !== -1);
ok("the disclaimer travels with it", md.indexOf("rpe.foot") !== -1);

var bag = RPE.json(rep);
check("the JSON keeps four sections", Object.keys(bag.sections).length, 4);
check("and the null survives as null", bag.sections.scan["rpe.grade"], null);
check("the read/missing counts travel", bag.read + "/" + bag.missing, "21/1");
check("the filename is safe", RPE.filename(rep, "md"), "autocat-CAT-md");
check("no mint and no symbol is an error key", RPE.build({}).error, "rpe.none");
var thin = RPE.build({ mint: "ONLYMINT" });
ok("a mint with nothing read still builds", thin.ok);
check("and every row is unread", thin.read, 0);
ok("nothing is scored when nothing was read", thin.missing === 22, thin.missing);

/* ======================== markup & furniture ======================== */
["priorityFeePanel", "airdropClusterPanel", "perpSentimentPanel", "dexMigrationPanel", "token2022Panel",
  "socialVelocityPanel", "diamondHandsPanel", "dcaPlannerPanel", "sectorBetaPanel", "reportExportPanel"].forEach(function (id) {
  check("the Live 17 " + id + " exists once", html.split('id="' + id + '"').length - 1, 1);
});
ok("the Live 17 section sits after Live 16 and before the arena",
  html.indexOf('<section id="live17Kit"') > html.indexOf('<section id="live16Kit"') &&
  html.indexOf('<section id="live17Kit"') < html.indexOf("<!-- ================= LIVE 19"));
["narrativePanel", "deployerPanel", "lpLockPanel", "wallPanel", "roiPlannerPanel",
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
ok("the tool lede names the new desks",
  html.indexOf("priority-fee ladder, the wallet-birth cluster detector, the perp funding gauge") !== -1);
ok("the 26-command bot + 152-desk split is stated", html.indexOf("26 commands") !== -1 && html.indexOf("152 browser desks") !== -1);
var ver = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8"));
check("version.json names the Live 18 build", ver.build, "2026-12-08-live20b");
ok("the quick-jump row reaches the new desks", ["#priorityFeePanel", "#airdropClusterPanel", "#perpSentimentPanel",
  "#dexMigrationPanel", "#token2022Panel", "#socialVelocityPanel", "#diamondHandsPanel", "#dcaPlannerPanel",
  "#sectorBetaPanel", "#reportExportPanel"].every(function (h) {
  return html.indexOf('href="' + h + '"') !== -1;
}));
ok("the scanner feeds the new desks", html.indexOf("window.AutoCatLive17.onScan") !== -1);
ok("the new script block is present", html.indexOf('<script id="live17-features">') !== -1);
ok("the new section never prints a holder count",
  !/\bholders?\b/i.test(html.slice(html.indexOf('<section id="live17Kit"'), html.indexOf("<!-- ================= LIVE 19"))));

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

var startMark = html.indexOf('<section id="live17Kit"');
var endMark = html.indexOf("<!-- ================= LIVE 19");
var newHtml = html.slice(startMark, endMark);
var keys = [];
var kre = /data-i18n-key="([^"]+)"|data-i18n-placeholder="([^"]+)"|data-i18n-aria="([^"]+)"/g, km;
while ((km = kre.exec(newHtml))) keys.push(km[1] || km[2] || km[3]);
var uniq = keys.filter(function (k, i) { return keys.indexOf(k) === i; });
ok("the new section is fully wired for translation", uniq.length >= 45, uniq.length);
uniq.forEach(function (k) {
  ok("L." + k + " has six translations", !!Ldict[k] && Ldict[k].length === 6, Ldict[k] ? Ldict[k].length : null);
});

var scriptStart = html.indexOf('<script id="live17-features">');
var scriptEnd = html.indexOf("</script>", scriptStart);
var script = html.slice(scriptStart, scriptEnd);
var used = {};
var ure = /"(pf|ac|ps|dm|t22|sv|dh|dca|sb|rpe|l17|x)\.[A-Za-z0-9]+"/g, um;
while ((um = ure.exec(script))) {
  var key = um[0].slice(1, -1);
  used[key] = 1;
}
/* keys assembled at runtime from a band/state prefix */
["pf.tier.normal", "pf.tier.fast", "pf.tier.turbo",
  "ps.state.long", "ps.state.short", "ps.state.balanced",
  "ps.band.hot", "ps.band.warm", "ps.band.cool", "ps.band.unknown",
  "pf.band.congested", "pf.band.busy", "pf.band.normal", "pf.band.quiet", "pf.band.unknown",
  "pf.aCongested", "pf.aBusy", "pf.aNormal", "pf.aQuiet", "pf.aUnknown",
  "dm.status.single", "dm.status.concentrated", "dm.status.leader", "dm.status.spread",
  "sv.band.surging", "sv.band.heating", "sv.band.steady", "sv.band.cooling", "sv.band.unknown",
  "dh.band.diamond", "dh.band.steady", "dh.band.mixed", "dh.band.paper", "dh.band.flip",
  "sb.band.high", "sb.band.market", "sb.band.defensive", "sb.band.decoupled", "sb.band.inverse",
  "rpe.sec.scan", "rpe.sec.risk", "rpe.sec.flow", "rpe.sec.sector",
  "l17.safe", "l17.caution", "l17.danger", "l17.unknown"].forEach(function (k) { used[k] = 1; });
var usedKeys = Object.keys(used);
ok("the Live 17 script asks for its own copy", usedKeys.length >= 180, usedKeys.length);
usedKeys.forEach(function (k) {
  ok("D." + k + " has seven translations", !!Ddict[k] && Ddict[k].length === 7, Ddict[k] ? Ddict[k].length : 7);
});
var coreUsed = {};
var cre = /key: "((?:pf|ac|ps|dm|t22|sv|dh|dca|sb|rpe)\.[A-Za-z0-9.]+)"/g, cm2;
while ((cm2 = cre.exec(pfSrc + acSrc + psSrc + dmSrc + t22Src + svSrc + dhSrc + dcaSrc + sbSrc + rpeSrc))) {
  coreUsed[cm2[1]] = 1;
}
var coreKeys = Object.keys(coreUsed);
ok("the cores hand back translation keys", coreKeys.length >= 50, coreKeys.length);
coreKeys.forEach(function (k) {
  ok("D." + k + " exists for the core", !!Ddict[k] && Ddict[k].length === 7);
});

/* a panel never prints a number a feed did not produce */
ok("every new panel has its own message line", ["pfMsg", "aclMsg", "psMsg", "dmMsg", "t22Msg",
  "svMsg", "dhMsg", "dcaMsg", "sbMsg", "rpeMsg"].every(function (id) {
  return html.indexOf('id="' + id + '"') !== -1;
}));
ok("each core returns an error key when its feed is empty",
  PF.assess({}).error === "pf.noFees" && AC.detect({}).error === "ac.none" &&
  PS.read({}).error === "ps.none" && DM.split({}).error === "dm.noPools" &&
  T22.audit({}).error === "t22.noAcct" && SV.meter({}).error === "sv.none" &&
  DH.index({}).error === "dh.need" && DCA.plan({}).error === "dca.need" &&
  SB.beta({}).error === "sb.need" && RPE.build({}).error === "rpe.none");
ok("a failed mint read is never a safe verdict", T22.audit({}).verdict === undefined);
ok("a thin cluster read is never a safe verdict", AC.detect({ wallets: [{ addr: "A", pct: 1, firstSeen: 1 }] }).verdict === "unknown");
ok("the fee panel loads itself once when scrolled into view",
  script.indexOf("IntersectionObserver") !== -1 && script.indexOf("readPriority()") !== -1);
ok("the sentiment panel loads itself once when scrolled into view", script.indexOf("readPerp()") !== -1);
ok("the report offers copy, .md and .json", html.indexOf('id="rpeCopy"') !== -1 &&
  html.indexOf('id="rpeMd"') !== -1 && html.indexOf('id="rpeJson"') !== -1);
ok("the report starts with its export buttons disabled", script.indexOf("b.disabled = true") !== -1);

if (failures) {
  console.error("\n" + failures + " Live 17 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 17 checks passed.");
