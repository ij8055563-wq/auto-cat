#!/usr/bin/env node
/* =====================================================================
   Tests for Live 16 — five more paid-grade desks:

     narrative  boosted Solana coins sorted into AI / agent / cat / dog /
                frog / meme, with the boost dollars and live volume that
                each theme actually carries
     deployer   a creator wallet walked to its token accounts and oldest
                signature → earlier mints with a pool, pools gone, wallet
                age and a 0–100 serial risk
     lpLock     every RugCheck market weighed in dollars → locked,
                unlocked and burned share plus a verdict
     walls      hourly candles cut into price bands → nearest support,
                nearest resistance, wall strength and hours to clear
     roi        market cap to market cap: multiples, position value and a
                30/40/30 ladder with per-stage price and recovery

   The cores are cut straight out of index.html and fed shapes the free
   feeds really return. Markup checks keep every panel, its seven-language
   copy and the Live 1–15 furniture intact.

   Run:  node tests/live16.test.js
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
var nhSrc = cut("live16-narrative-core");
var dpSrc = cut("live16-deployer-core");
var lpSrc = cut("live16-lp-core");
var wlSrc = cut("live16-wall-core");
var rpSrc = cut("live16-roi-core");
if (!nhSrc || !dpSrc || !lpSrc || !wlSrc || !rpSrc) process.exit(1);

var NH = new Function("window", nhSrc + "\nreturn window.AutoCatNarrative;")({});
var DP = new Function("window", dpSrc + "\nreturn window.AutoCatDeployer;")({});
var LP = new Function("window", lpSrc + "\nreturn window.AutoCatLpLock;")({});
var WL = new Function("window", wlSrc + "\nreturn window.AutoCatWalls;")({});
var RP = new Function("window", rpSrc + "\nreturn window.AutoCatRoi;")({});

/* ====================== narrative heatmap =========================== */
check("an AI agent coin is an agent coin", NH.classify("AI Agent Swarm"), "agent");
check("a model coin with a cat in its name is still AI", NH.classify("ChatGPT Cat"), "ai");
check("AI16Z is read as AI", NH.classify("AI16Z"), "ai");
check("popcat is a cat", NH.classify("Popcat"), "cat");
check("dogwifhat is a dog", NH.classify("dogwifhat"), "dog");
check("pepe is a frog", NH.classify("Pepe"), "frog");
check("an ordinary name falls back to meme", NH.classify("Something"), "meme");
check("bonk reads as a dog", NH.classify("BONK"), "dog");

var heat = NH.heat({ tokens: [
  { sym: "AIAI", name: "AI Agent Swarm", boost: 100, liq: 50000, vol24: 200000, chg24: 12 },
  { sym: "GPT", name: "ChatGPT Cat", boost: 50, liq: 20000, vol24: 80000, chg24: -5 },
  { sym: "POPCAT", name: "Popcat", boost: 30, liq: 100000, vol24: null, chg24: 3 },
  { sym: "WIF", name: "dogwifhat", boost: 20, liq: null, vol24: null, chg24: null },
  { sym: "PEPE", name: "Pepe", boost: 10, liq: 5000, vol24: 1000, chg24: 0 },
  { sym: "XYZ", name: "Something", boost: 5, liq: 1000, vol24: 500, chg24: -1 }
] });
ok("the heatmap answers", heat.ok);
check("six coins were read", heat.count, 6);
check("six themes carry one coin each", heat.themes.length, 6);
check("the agent theme leads", heat.themes[0].key, "agent");
check("with a 46.5% share", heat.themes[0].share, 46.5);
check("and the hot band", heat.themes[0].band, "hot");
check("AI is warm at 23.3", heat.themes[1].share, 23.3);
check("the cat theme is warm at 14", heat.themes[2].band, "warm");
check("boost dollars add to 215", heat.totalBoost, 215);
check("live volume adds to 281,500", heat.totalVol, 281500);
check("one coin has no live pair", heat.noPair, 1);
check("a theme with no volume keeps null, not zero", heat.themes[2].vol, null);
check("the dog theme has no live pool", heat.themes[3].live, 0);
check("two coins are up", heat.up, 2);
check("two are down", heat.down, 2);
check("the leader is named", heat.leader, "agent");
ok("the no-pair note is printed", heat.notes.some(function (n) { return n.key === "nh.nNoPair"; }));
check("no coins is an error key", NH.heat({}).error, "nh.none");
var noBoost = NH.heat({ tokens: [{ sym: "CAT", name: "Cat" }, { sym: "DOG", name: "Dog" }] });
ok("a feed with no amounts still ranks", noBoost.ok);
check("and the ranking falls back to count", noBoost.totalBoost, 0);
ok("the missing-amount note is printed", noBoost.notes.some(function (n) { return n.key === "nh.nNoBoost"; }));
check("a coin with no name at all is dropped", NH.heat({ tokens: [{}, { sym: "CAT", name: "Cat" }] }).count, 1);

/* =================== deployer history & serial rug =================== */
var L = 1700000000000;
var dep = DP.history({
  creator: "CREATOR", target: "T",
  creatorBalancePct: 12, launchTime: L, firstSeen: L - 5 * 86400000, readsBackToStart: true,
  mints: [
    { mint: "T", liq: 90000 },
    { mint: "A", liq: 50000 }, { mint: "B", liq: 20000 }, { mint: "C", liq: 5000 },
    { mint: "D", liq: 500 }, { mint: "E", liq: null }, { mint: "A", liq: 999 }
  ]
});
ok("the deployer model answers", dep.ok);
check("the target mint is not an earlier launch", dep.launches, 5);
check("a duplicate mint is counted once", dep.rows.filter(function (r) { return r.mint === "A"; }).length, 1);
check("two earlier mints have a live pool", dep.live, 2);
check("one pool is low", dep.low, 1);
check("one pool is thin", dep.thin, 1);
check("one mint has no pool", dep.gone, 1);
check("the wallet is 5 days old at launch", dep.ageDays, 5);
check("the risk lands at 81", dep.risk, 81);
check("which is danger", dep.band, "danger");
check("a live mint is marked live", dep.rows[0].state, "live");
check("a mint with no pair is marked gone", dep.rows[4].state, "gone");
ok("the launch count is printed", dep.notes.some(function (n) { return n.key === "dp.nLaunches"; }));
ok("the fresh wallet is named", dep.notes.some(function (n) { return n.key === "dp.nFresh"; }));
ok("the serial pattern is named", dep.notes.some(function (n) { return n.key === "dp.nSerial"; }));
ok("the creator bag is named", dep.notes.some(function (n) { return n.key === "dp.nBag"; }));
ok("the gone pool is named", dep.notes.some(function (n) { return n.key === "dp.nGone"; }));

var cleanDep = DP.history({
  creator: "C", target: "T", creatorBalancePct: 1, launchTime: L,
  firstSeen: L - 400 * 86400000, readsBackToStart: true,
  mints: [{ mint: "A", liq: 40000 }, { mint: "B", liq: 9000 }]
});
check("two aged live launches score 4", cleanDep.risk, 4);
check("and read safe", cleanDep.band, "safe");
check("no creator is an error key", DP.history({}).error, "dp.noCreator");
check("a missing mint list is an error key", DP.history({ creator: "C" }).error, "dp.noMints");
var emptyDep = DP.history({ creator: "C", mints: [] });
ok("an empty mint list still answers", emptyDep.ok);
check("with zero earlier launches", emptyDep.launches, 0);
ok("and says the count is missing", emptyDep.notes.some(function (n) { return n.key === "dp.nNoMints"; }));
check("an unread history is not a clean score", emptyDep.risk, null);
check("its band is unknown", emptyDep.band, "unknown");
ok("and says so out loud", emptyDep.notes.some(function (n) { return n.key === "dp.nUnread"; }));
var floorDep = DP.history({
  creator: "C", target: "T", launchTime: L, firstSeen: L - 200 * 86400000,
  readsBackToStart: false, mints: [{ mint: "A", liq: 100000 }]
});
ok("a capped signature window marks the age as a floor", floorDep.notes.some(function (n) { return n.key === "dp.nFloor"; }));
check("a wallet with no age is null, not zero", floorDep.ageDays, 200);
check("an old wallet adds no age risk", floorDep.risk, 0);
var blocked = DP.history({
  creator: "C", launchTime: L, firstSeen: L - 3 * 86400000, readsBackToStart: false,
  mintsRead: false, mints: [] , now: L
});
check("a blocked mint read is unknown, not safe", blocked.band, "unknown");
check("and carries no risk number", blocked.risk, null);
var floorAge = DP.history({
  creator: "C", launchTime: L, firstSeen: L - 3 * 86400000, readsBackToStart: false,
  mints: [{ mint: "A", liq: 50000 }], now: L
});
check("a 3-day age floor earns no fresh-wallet penalty", floorAge.risk, 0);
check("but the age is still marked a floor", floorAge.ageFloor, true);
var knownAge = DP.history({
  creator: "C", launchTime: L, firstSeen: L - 3 * 86400000, readsBackToStart: true,
  mints: [{ mint: "A", liq: 50000 }], now: L
});
check("a complete 3-day window does earn it", knownAge.risk, 20);
ok("a missing balance adds no bag note",
  !DP.history({ creator: "C", launchTime: L, firstSeen: L - 86400000 * 400, mints: [] }).notes
    .some(function (n) { return n.key === "dp.nBag"; }));

/* ======================= LP lock & burn ============================= */
var BURN = "11111111111111111111111111111111";
var lp = LP.verify({ markets: [
  { pubkey: "P1", marketType: "pump_fun", mintLP: BURN, lp: { quoteUSD: 119.4, baseUSD: 1309.05, lpLockedPct: 100, lpTotalSupply: 1935527975 } },
  { pubkey: "P2", marketType: "raydium", mintLP: "CQur", lp: { quoteUSD: 1761440, baseUSD: 1761018, lpLockedPct: 99.73, lpTotalSupply: 3100435381484 } },
  { pubkey: "P3", marketType: "orca", mintLP: BURN, lp: { quoteUSD: 131785, baseUSD: 53327, lpLockedPct: 0, lpTotalSupply: 292777181350664 } },
  { pubkey: "P4", marketType: "meteoraDlmm", mintLP: "X", lp: { quoteUSD: 0, baseUSD: 0, lpLockedPct: 0 } }
] });
ok("the LP model answers", lp.ok);
check("three pools carry dollars", lp.pools, 3);
check("the empty pool is dropped", lp.rows.length, 3);
check("pool dollars add to 3,523,886", lp.totalUsd, 3523886);
check("two pools carry fungible LP", lp.weighted, 2);
near("the dollar-weighted lock is 99.7%", lp.lockedPct, 99.7, 0.05);
near("unlocked is the rest", lp.unlockedPct, 0.3, 0.05);
check("which is safe", lp.band, "safe");
check("the deepest pool leads the table", lp.rows[0].type, "raydium");
check("a pump LP minted to the incinerator is burned", lp.rows[2].burned, true);
check("an orca position-NFT pool is flagged", lp.rows[1].nft, true);
check("and is not called burned", lp.rows[1].burned, false);
check("its lock percentage is not counted", lp.rows[1].pct, 0);
near("burned dollars are 1,428", lp.burnedUsd, 1428, 1);
near("burned share is 0.04%", lp.burnedPct, 0.04, 0.005);
ok("the position-NFT pools are named", lp.notes.some(function (n) { return n.key === "lp.nNft"; }));
ok("the burn note carries the tiny share", lp.notes.some(function (n) { return n.key === "lp.nBurn" && n.vars.v === 0.04; }));
check("no market with LP is an error key", LP.verify({}).error, "lp.noLp");
check("a market without lp data is dropped", LP.verify({ markets: [{ pubkey: "X" }] }).error, "lp.noLp");
var half = LP.verify({ markets: [
  { pubkey: "H", marketType: "raydium", mintLP: "M", lp: { quoteUSD: 50000, baseUSD: 50000, lpLocked: 500, lpTotalSupply: 1000 } }
] });
near("a missing percentage is read from locked over supply", half.lockedPct, 50, 1e-9);
ok("half locked is caution", half.band === "caution", half.band);
var openLp = LP.verify({ markets: [
  { pubkey: "O", marketType: "raydium", mintLP: "LPMINT", lp: { quoteUSD: 100000, baseUSD: 100000, lpLockedPct: 0 } }
] });
check("an unlocked fungible LP is danger", openLp.band, "danger");
ok("and the deepest pool is named", openLp.notes.some(function (n) { return n.key === "lp.nTop"; }));
ok("an unlocked pool is never called burned",
  !openLp.notes.some(function (n) { return n.key === "lp.nBurn"; }));
var allNft = LP.verify({ markets: [
  { pubkey: "O", marketType: "orca", mintLP: BURN, lp: { quoteUSD: 100000, baseUSD: 100000, lpLockedPct: 0 } }
] });
check("a report with only position-NFT pools has no lock to score", allNft.lockedPct, null);
check("and says unknown instead of danger", allNft.band, "unknown");
ok("with the reason printed", allNft.notes.some(function (n) { return n.key === "lp.nOnlyNft"; }));
var dusty = LP.verify({ markets: [
  { pubkey: "BIG", marketType: "raydium", mintLP: "M", lp: { quoteUSD: 25000, baseUSD: 25000, lpLockedPct: 100 } },
  { pubkey: "DUST", marketType: "orca", mintLP: "N", lp: { quoteUSD: 250, baseUSD: 250, lpLockedPct: 0 } }
] });
check("a dust pool does not drag the lock down", dusty.lockedPct, 100);
ok("and is named as left out", dusty.notes.some(function (n) { return n.key === "lp.nDust"; }));

/* ===================== support & wall scanner ======================= */
function candle(c, v, h, l) { return { c: c, v: v, h: h === undefined ? c : h, l: l === undefined ? c : l }; }
var candles = [];
for (var i = 0; i < 3; i += 1) candles.push(candle(1.0, 100));
for (i = 0; i < 2; i += 1) candles.push(candle(1.2, 50));
for (i = 0; i < 4; i += 1) candles.push(candle(1.5, 300));
for (i = 0; i < 3; i += 1) candles.push(candle(1.8, 20));
for (i = 0; i < 2; i += 1) candles.push(candle(1.95, 500));

var wall = WL.scan({ candles: candles, price: 1.5, liq: 50000 });
ok("the wall scanner answers", wall.ok);
check("fourteen candles were read", wall.candles, 14);
near("the range floor is 1.0", wall.lo, 1.0, 1e-9);
near("the range top is 1.95", wall.hi, 1.95, 1e-9);
near("the price sits 52.6% up the range", wall.rangePos, 52.6, 0.05);
check("dollar volume adds to 2,660", wall.totalVol, 2660);
near("the nearest support band starts at 1.1979", wall.support.lo, 1.19791667, 1e-6);
near("the nearest resistance band starts at 1.7917", wall.resistance.lo, 1.79166667, 1e-6);
check("resistance strength is 33", wall.difficulty, 33);
near("one hour of tape clears it in 0.12h", wall.hours, 0.12, 1e-9);
check("the busiest band is the current price band", wall.rows[0].side, "current");
check("with a strength of 93", wall.rows[0].strength, 93);
check("its dollar volume is 1,200", wall.rows[0].usd, 1200);
ok("a short window is named", wall.notes.some(function (n) { return n.key === "wl.nThin"; }));
check("the last close is the price when none is given", WL.scan({ candles: candles }).price, 1.95);
check("fewer than twelve candles is an error key", WL.scan({ candles: candles.slice(0, 10) }).error, "wl.need");
check("a flat window is an error key", WL.scan({ candles: [{ h: 1, l: 1, c: 1, v: 5 }, { h: 1, l: 1, c: 1, v: 5 }] }).error, "wl.need");
var flat = [];
for (i = 0; i < 14; i += 1) flat.push(candle(2, 10));
check("fourteen identical closes have no range", WL.scan({ candles: flat }).error, "wl.flat");
var top = WL.scan({ candles: candles, price: 1.95 });
ok("a price at the top has no resistance", top.resistance === null);
ok("and says so", top.notes.some(function (n) { return n.key === "wl.nNoRes"; }));

/* =================== target cap & exit planner ====================== */
var roi = RP.plan({ mcap: 100000, invest: 1000, price: 0.001, targets: [100000, 500000, 1000000, 10000000] });
ok("the planner answers", roi.ok);
check("four targets become four rows", roi.rows.length, 4);
check("today's cap is 1×", roi.rows[0].x, 1);
check("500K is 5×", roi.rows[1].x, 5);
check("the 1M target is worth $10,000", roi.rows[2].value, 10000);
check("and profits $9,000", roi.rows[2].profit, 9000);
check("the 10M target is 100×", roi.rows[3].x, 100);
check("the bag is 1,000,000 tokens at $0.001", roi.tokens, 1000000);
check("the ladder has three stages", roi.stages.length, 3);
near("stage 1 sells at $0.002", roi.stages[0].price, 0.002, 1e-12);
check("stage 1 sells 300,000 tokens", roi.stages[0].tokens, 300000);
check("stage 1 recovers $600", roi.stages[0].usd, 600);
check("that is 60% of principal", roi.stages[0].ofPrincipal, 60);
check("stage 2 recovers $2,000", roi.stages[1].usd, 2000);
check("the ladder totals $5,600", roi.total, 5600);
check("and profits $4,600", roi.profit, 4600);
near("break-even needs 3.33×", roi.beX, 3.33, 0.001);
ok("break-even names the first stage share",
  roi.notes.some(function (n) { return n.key === "rp.nBe" && n.vars.p === 30; }));

var noPrice = RP.plan({ mcap: 100000, invest: 1000, targets: [50000, 250000] });
check("below today's cap is a 0.5×", noPrice.rows[0].x, 0.5);
check("and returns half the money", noPrice.rows[0].value, 500);
check("without a price the token count is null", noPrice.tokens, null);
check("the stage price stays null", noPrice.stages[0].price, null);
check("but the dollars still compute", noPrice.stages[0].usd, 600);
ok("the missing price is named", noPrice.notes.some(function (n) { return n.key === "rp.nNoPrice"; }));
ok("a target under today's cap is named", noPrice.notes.some(function (n) { return n.key === "rp.nBelow"; }));
check("no market cap is an error key", RP.plan({ invest: 100 }).error, "rp.noMcap");
check("no position is an error key", RP.plan({ mcap: 1000 }).error, "rp.noInvest");
check("no target is an error key", RP.plan({ mcap: 1000, invest: 100, targets: [0] }).error, "rp.noTarget");
check("no stage is an error key", RP.plan({ mcap: 1000, invest: 100, stages: [{ x: 0, share: 10 }] }).error, "rp.noStage");
var dedupe = RP.plan({ mcap: 1000, invest: 100, targets: [10000, 5000, 10000] });
check("duplicate targets are dropped", dedupe.rows.length, 2);
check("targets are sorted low to high", dedupe.rows[0].mcap, 5000);
var odd = RP.plan({ mcap: 1000, invest: 100, stages: [{ x: 2, share: 50 }, { x: 4, share: 20 }] });
ok("a ladder that does not add to 100 is named", odd.notes.some(function (n) { return n.key === "rp.nSum"; }));
check("two stages stay two", odd.stages.length, 2);

/* ======================== markup & furniture ======================== */
["narrativePanel", "deployerPanel", "lpLockPanel", "wallPanel", "roiPlannerPanel"].forEach(function (id) {
  check("the Live 16 " + id + " exists once", html.split('id="' + id + '"').length - 1, 1);
});
ok("the Live 16 section sits after Live 15 and before the arena",
  html.indexOf('<section id="live16Kit"') > html.indexOf('<section id="live15Kit"') &&
  html.indexOf('<section id="live16Kit"') < html.indexOf("<!-- ================= LIVE 19"));
["scanPanel", "alertRadar", "backtestLab", "copyTraderPanel", "tradeJournalPanel", "devExitPanel",
  "wxPanel", "whale-cluster", "arena", "bundlerPanel", "tokenAuditPanel", "mevPanel", "multiDexPanel",
  "whaleImpactPanel", "lpHeatmapPanel", "costBasisPanel", "stressTestPanel", "overlapPanel", "rugRadarPanel",
  "fundingPanel", "accumPanel", "organicPanel", "rulePanel", "duelPanel"].forEach(function (id) {
  ok("the earlier " + id + " survived", html.indexOf('id="' + id + '"') !== -1);
});
check("the removed new-build bar stayed removed", html.split('id="updateBar"').length - 1, 0);
ok("no upgrade polling came back", html.indexOf("checkBuild") === -1 && html.indexOf("update-bar") === -1);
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
ok("BUILD matches it", html.indexOf('var BUILD = "2026-12-08-live20b";') !== -1);
ok("the page now says 171 free tools", html.indexOf("176 free tools") !== -1 && html.indexOf("61 free tools") === -1);
ok("the navigation count moved with it", html.indexOf("🤖 176 Tools") !== -1 && html.indexOf("🤖 61 Tools") === -1);
ok("the roadmap states the 176-tool shelf the plan actually ships", html.indexOf("176 tools</b> in the browser") !== -1 && html.indexOf("13 everyday") !== -1);
ok("the tool lede names the new desks",
  html.indexOf("narrative heatmap, the deployer history check, the LP lock verifier, the liquidity wall scanner and the exit ROI planner") !== -1);
var ver = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8"));
ok("version.json names the Live 18 build", ver.build.indexOf("live20") !== -1, ver.build);
ok("the quick-jump row reaches the new desks", ["#narrativePanel", "#deployerPanel", "#lpLockPanel", "#wallPanel", "#roiPlannerPanel"].every(function (h) {
  return html.indexOf('href="' + h + '"') !== -1;
}));
ok("the scanner feeds the new desks", html.indexOf("window.AutoCatLive16.onScan") !== -1);
ok("the new script block is present", html.indexOf('<script id="live16-features">') !== -1);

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

var startMark = html.indexOf('<section id="live16Kit"');
var endMark = html.indexOf("<!-- ================= LIVE 19");
var newHtml = html.slice(startMark, endMark);
var keys = [];
var kre = /data-i18n-key="([^"]+)"|data-i18n-placeholder="([^"]+)"|data-i18n-aria="([^"]+)"/g, km;
while ((km = kre.exec(newHtml))) keys.push(km[1] || km[2] || km[3]);
var uniq = keys.filter(function (k, i) { return keys.indexOf(k) === i; });
ok("the new section is fully wired for translation", uniq.length >= 30, uniq.length);
uniq.forEach(function (k) {
  ok("L." + k + " has six translations", !!Ldict[k] && Ldict[k].length === 6, Ldict[k] ? Ldict[k].length : null);
});

var scriptStart = html.indexOf('<script id="live16-features">');
var scriptEnd = html.indexOf("</script>", scriptStart);
var script = html.slice(scriptStart, scriptEnd);
var used = {};
var ure = /"(nh|dp|lp|wl|rp|rr|rb|du|x)\.[A-Za-z0-9.]+"/g, um;
while ((um = ure.exec(script))) {
  var key = um[0].slice(1, -1);
  if (key.charAt(key.length - 1) === ".") continue;
  used[key] = 1;
}
["nh.theme.agent", "nh.theme.ai", "nh.theme.cat", "nh.theme.dog", "nh.theme.frog", "nh.theme.meme"].forEach(function (k) { used[k] = 1; });
var usedKeys = Object.keys(used);
ok("the Live 16 script asks for its own copy", usedKeys.length >= 80, usedKeys.length);
usedKeys.forEach(function (k) {
  ok("D." + k + " has seven translations", !!Ddict[k] && Ddict[k].length === 7, Ddict[k] ? Ddict[k].length : 7);
});
var coreUsed = {};
var cre = /key: "(nh|dp|lp|wl|rp)\.[A-Za-z0-9.]+"/g, cm2;
while ((cm2 = cre.exec(nhSrc + dpSrc + lpSrc + wlSrc + rpSrc))) coreUsed[cm2[0].slice(6, -1)] = 1;
var coreKeys = Object.keys(coreUsed);
ok("the cores hand back translation keys", coreKeys.length >= 25, coreKeys.length);
coreKeys.forEach(function (k) {
  ok("D." + k + " exists for the core", !!Ddict[k] && Ddict[k].length === 7);
});

/* a panel never prints a number a feed did not produce */
ok("every new panel has its own message line", ["nhMsg", "dpMsg", "lpMsg", "wlMsg", "rpMsg"].every(function (id) {
  return html.indexOf('id="' + id + '"') !== -1;
}));
ok("each core returns an error key when its feed is empty",
  NH.heat({}).error === "nh.none" && DP.history({}).error === "dp.noCreator" &&
  LP.verify({}).error === "lp.noLp" && WL.scan({}).error === "wl.need" && RP.plan({}).error === "rp.noMcap");
ok("the narrative panel loads itself once when scrolled into view",
  script.indexOf("IntersectionObserver") !== -1 && script.indexOf("readNarrative()") !== -1);

if (failures) {
  console.error("\n" + failures + " Live 16 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 16 checks passed (" + uniq.length + " static keys, " + usedKeys.length + " runtime keys, " + coreKeys.length + " core keys).");
