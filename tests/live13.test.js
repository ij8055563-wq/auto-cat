#!/usr/bin/env node
/* =====================================================================
   Tests for Live 13 — five rare pro desks:

     bundler   early buys → same/consecutive-slot clusters, fresh wallets,
               a shared funder, a 0–100 bundle risk
     audit     RugCheck report → authorities, mutable metadata, LP lock,
               top-10 concentration, creator bag, 0–100 safety score
     MEV       pool liquidity + tape → sandwich exposure and its cost
     multiDEX  every Solana pool for a mint → price gap and best route
     whale     top holders + pool reserves → x*y=k exit impact and the
               break-even price of a buy

   The pure cores are cut straight out of index.html and fed shapes the
   free feeds really return (the fixtures below are trimmed real RugCheck
   and DexScreener payloads). Markup checks keep every section, its
   seven-language copy and the Live 1–12 furniture intact.

   Run:  node tests/live13.test.js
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
var bfSrc = cut("live13-bundler-core");
var auSrc = cut("live13-audit-core");
var mvSrc = cut("live13-mev-core");
var mdSrc = cut("live13-multidex-core");
var whSrc = cut("live13-whale-core");
if (!bfSrc || !auSrc || !mvSrc || !mdSrc || !whSrc) process.exit(1);

var B = new Function("window", bfSrc + "\nreturn window.AutoCatBundler;")({});
var AU = new Function("window", auSrc + "\nreturn window.AutoCatTokenAudit;")({});
var M = new Function("window", mvSrc + "\nreturn window.AutoCatMEV;")({});
var MD = new Function("window", mdSrc + "\nreturn window.AutoCatMultiDex;")({});
var WH = new Function("window", whSrc + "\nreturn window.AutoCatWhaleExit;")({});

var CA = "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump";

/* ========================= bundler forensics ========================= */
ok("a Solana mint is accepted", B.isCa(CA));
ok("a random string is not a mint", !B.isCa("hello"), true);
check("no early buy is an error, not a zero", B.analyse({ supply: 1e9, early: [] }).error, "bf.noBuys");

var supply = 1e9;
var early = [
  { owner: "A", slot: 100, time: 1000000, amount: 3000000 },
  { owner: "B", slot: 100, time: 1000400, amount: 2000000 },
  { owner: "C", slot: 101, time: 1000800, amount: 1000000 },
  { owner: "D", slot: 160, time: 1010000, amount: 800000 },
  { owner: "E", slot: 161, time: 1010400, amount: 600000 },
  { owner: "F", slot: 300, time: 1100000, amount: 400000 },
  { owner: "A", slot: 320, time: 1110000, amount: 1000000 }
];
var wallets = {
  A: { firstSeen: 900000, funder: "FUNDER1111111111111111111111111111111111" },
  B: { firstSeen: 910000, funder: "FUNDER1111111111111111111111111111111111" },
  C: { firstSeen: 920000, funder: "FUNDER1111111111111111111111111111111111" },
  D: { firstSeen: 500000, funder: null },
  E: { firstSeen: 995000, funder: "OTHER22222222222222222222222222222222222" },
  F: { firstSeen: 100000, funder: null }
};
var bm = B.analyse({ supply: supply, launchTime: 1000000, freshWindowMs: 3600000, early: early, wallets: wallets });
ok("the launch model answers", bm.ok);
check("one row per wallet, the repeat buy is not a second buyer", bm.buyers, 6);
check("same and consecutive slots form two clusters", bm.clusters, 2);
check("the largest cluster holds three wallets", bm.largest, 3);
near("bundle share is the clustered tokens over supply", bm.bundleShare, 0.74, 0.001);
near("fresh-wallet share of wallets read", bm.freshShare, 100, 0.1);
check("three wallets share the first funder", bm.sharedCount, 3);
check("the shared funder is the one that paid three wallets", bm.sharedFunder, "FUNDER1111111111111111111111111111111111");
ok("the score is a 0-100 number", bm.score >= 0 && bm.score <= 100, bm.score);
check("a launch with clusters and one funder lands above low", bm.band === "low", false);
ok("the model explains itself with note keys", bm.notes.length >= 3, bm.notes.length);
ok("cluster rows carry slot and amount", bm.groups[0].wallets[0].slot === 100 && bm.groups[0].wallets[0].amount > 0);

var clean = B.analyse({
  supply: supply, launchTime: 1000000,
  early: [{ owner: "A", slot: 100, amount: 1000 }, { owner: "B", slot: 900, amount: 1000 }, { owner: "C", slot: 1800, amount: 1000 }],
  wallets: { A: { firstSeen: 100000 }, B: { firstSeen: 100000 }, C: { firstSeen: 100000 } }
});
check("spread-out buys make no cluster", clean.clusters, 0);
ok("a spread-out launch scores lower than a bundled one", clean.score < bm.score, [clean.score, bm.score]);
var partial = B.analyse({ supply: supply, launchTime: 1000000, partial: true, early: [{ owner: "A", slot: 5, amount: 100 }, { owner: "B", slot: 5, amount: 100 }] });
ok("an unreached launch tape is disclosed", partial.notes.some(function (n) { return n.key === "bf.nPartial"; }));

/* ====================== token authority audit ====================== */
check("no RugCheck report is an error key", AU.audit(null).error, "au.noData");

var cleanReport = {
  token: { mintAuthority: null, freezeAuthority: null, supply: 999671103117588, decimals: 6 },
  token_extensions: {
    tokenMetadata: { authority: null },
    metadataPointer: { authority: null },
    transferFeeConfig: null, permanentDelegate: null, transferHook: null, nonTransferable: false
  },
  creatorBalance: 18080000830960,
  topHolders: [
    { address: "POOL", owner: "POOLOWNER", pct: 93.5 },
    { address: "H2", owner: "W2", pct: 3.02 },
    { address: "H3", owner: "W3", pct: 1.81 },
    { address: "H4", owner: "W4", pct: 0.72 }
  ],
  markets: [{
    pubkey: "POOL", marketType: "pump_fun",
    liquidityAAccount: { owner: "POOLOWNER" }, liquidityBAccount: { owner: "POOLOWNER2" },
    lp: { lpLockedPct: 100, quoteUSD: 119, baseUSD: 1309 }
  }],
  risks: [], score_normalised: 1, totalHolders: 32, totalMarketLiquidity: 1428.27
};
var am = AU.audit(cleanReport);
ok("a clean mint audits", am.ok);
check("mint authority off is read", am.mintAuth, false);
check("freeze authority off is read", am.freezeAuth, false);
check("the pool is stripped from the top-10 read", am.top10, 5.55);
near("LP lock comes from the market", am.lpLocked, 100, 0.01);
near("creator share of supply", am.creatorPct, 1.809, 0.01);
ok("a clean mint scores high", am.score >= 80, am.score);
check("a clean mint is banded safe", am.band, "safe");

var badReport = JSON.parse(JSON.stringify(cleanReport));
badReport.token.mintAuthority = "AUTH";
badReport.token.freezeAuthority = "FREEZE";
badReport.token_extensions.tokenMetadata.authority = "UPD";
badReport.token_extensions.transferFeeConfig = { feeBps: 500 };
badReport.token_extensions.permanentDelegate = { address: "D" };
badReport.creatorBalance = 200000000000000;
badReport.markets[0].lp.lpLockedPct = 10;
badReport.topHolders = [
  { address: "POOL", owner: "POOLOWNER", pct: 40 },
  { address: "A", owner: "A", pct: 30 },
  { address: "B", owner: "B", pct: 25 }
];
badReport.risks = [{ name: "Low Liquidity", level: "warn", score: 1 }, { name: "Mint Authority", level: "danger", score: 1 }];
var bad = AU.audit(badReport);
check("a live mint authority is caught", bad.mintAuth, true);
check("a live freeze authority is caught", bad.freezeAuth, true);
check("mutable metadata is caught", bad.mutable, true);
check("a transfer fee is caught", bad.transferFee, true);
check("a permanent delegate is caught", bad.permanentDelegate, true);
near("top-10 concentration is summed outside the pool", bad.top10, 55, 0.01);
ok("a dangerous mint scores low", bad.score < 40, bad.score);
check("a dangerous mint is banded danger", bad.band, "danger");
ok("risk flags are carried through", bad.risks.length === 2);
ok("the audit lists why", bad.notes.length >= 5, bad.notes.length);

/* ========================== MEV scanner ========================== */
check("no liquidity is an error key", M.scan({ liquidity: 0 }).error, "mv.noLiq");

var thin = M.scan({ liquidity: 10000, vol24: 120000, vol5m: 10000, trades5m: 40, chg5: 4, chg1: -2 });
ok("a thin busy pool scans", thin.ok);
near("24h turnover is volume over liquidity", thin.turnover, 12, 0.01);
near("average 5m fill", thin.avgFill, 250, 0.01);
near("fill as a share of the pool", thin.fillShare, 2.5, 0.001);
ok("the estimated sandwich cost is positive", thin.est > 0.5, thin.est);
ok("a thin busy pool is high risk", thin.score >= 60, thin.score);
check("its band is high", thin.band, "high");

var thick = M.scan({ liquidity: 5000000, vol24: 100000, vol5m: 2000, trades5m: 200, chg5: 0.1, chg1: 0.2 });
ok("a deep quiet pool scans", thick.ok);
ok("a deep quiet pool scores lower", thick.score < thin.score, [thick.score, thin.score]);
check("its band is low", thick.band, "low");
check("no 5m trades leaves the average blank, never zero", M.scan({ liquidity: 1000, vol5m: 500, trades5m: 0 }).avgFill, null);

/* ======================== multi-DEX radar ======================== */
check("no pools is an error key", MD.radar({ pairs: [] }, CA).error, "md.noPools");

function pair(dex, pairAddr, price, liq, vol, quote) {
  return {
    chainId: "solana", dexId: dex, pairAddress: pairAddr,
    baseToken: { address: CA, symbol: "AUTOCAT" },
    quoteToken: { address: "Q", symbol: quote || "SOL" },
    priceUsd: String(price), priceNative: String(price / 100),
    liquidity: { usd: liq, base: 1000000, quote: 1000 },
    volume: { h24: vol }, txns: { m5: { buys: 1, sells: 1 }, h1: { buys: 2, sells: 2 } },
    priceChange: { m5: 0, h1: 0 }, fdv: 1, marketCap: 1, url: "https://dexscreener.com/solana/" + pairAddr
  };
}
var dex = {
  pairs: [
    pair("raydium", "P1", 0.00000100, 90000, 40000, "SOL"),
    pair("orca", "P2", 0.00000102, 120000, 90000, "USDC"),
    pair("meteora", "P3", 0.00000105, 8000, 3000, "SOL"),
    pair("raydium", "P1", 0.00000100, 90000, 40000, "SOL"),
    { chainId: "ethereum", dexId: "uniswap", pairAddress: "X", baseToken: { address: CA }, priceUsd: "9", liquidity: { usd: 1 } },
    pair("raydium", "P4", 0.00000010, 100, 10, "SOL")
  ]
};
var mr = MD.radar(dex, CA);
ok("the radar answers", mr.ok);
check("duplicate pools are collapsed", mr.count, 4);
check("another chain is ignored", mr.pools.filter(function (p) { return p.pair === "X"; }).length, 0);
near("price gap against the cheapest pool", mr.spread, 5, 0.01);
near("net after both LP fees", mr.net, 4.5, 0.01);
check("the cheapest pool is the best buy", mr.min.pair, "P1");
check("the dearest pool is the best sell", mr.max.pair, "P3");
ok("the route is flagged as an arbitrage", mr.arb);
check("pools are sorted by liquidity", mr.pools[0].pair, "P2");
var one = MD.radar({ pairs: [pair("raydium", "ONLY", 1, 5000, 100)] }, CA);
ok("a single venue is disclosed", one.onePool);
check("a single venue has no gap", one.spread, 0);

/* ===================== whale exit simulator ===================== */
var sell = WH.sellImpact(1000000, 1000, 10000);
near("a 1% of reserve sell moves the price ~0.99%", sell.impact, 0.990099, 0.001);
ok("the execution price is below spot", sell.exec < sell.spot);
ok("the pool price falls after the sell", sell.priceAfter < sell.spot);

var wm = WH.simulate({
  supply: 1000000000, base: 1000000, quote: 1000, priceUsd: 0.001, feePct: 0.25, buyUsd: 500,
  holders: [
    { owner: "H1", pct: 3 }, { owner: "H2", pct: 2 }, { owner: "H3", pct: 1 },
    { owner: "H4", pct: 0.5 }, { owner: "H5", pct: 0.5 }, { owner: "H6", pct: 0.25 }
  ]
});
ok("the simulator answers", wm.ok);
check("top holders are ordered by bag", wm.top[0].owner, "H1");
near("a 3% holder selling into a 1M pool", wm.top[0].impact, 96.77, 0.05);
ok("the top-five exit is deeper than one holder", wm.fiveImpact > wm.top[0].impact, [wm.fiveImpact, wm.top[0].impact]);
ok("a $500 buy has a positive impact", wm.buyImpact > 0, wm.buyImpact);
ok("the break-even multiple is above one", wm.breakEvenMultiple > 1, wm.breakEvenMultiple);
ok("the break-even price is above the current price", wm.breakEvenPrice > 0.001, wm.breakEvenPrice);
near("break-even = (1+buy impact) / ((1-fee)^2 * (1-sell impact))",
  wm.breakEvenMultiple,
  (1 + wm.buyImpact / 100) / (Math.pow(0.9975, 2) * (1 - wm.sellImpact / 100)), 0.001);
ok("fees both ways are $2.50 on a $500 round trip", Math.abs(wm.feesUsd - 2.5) < 0.01, wm.feesUsd);
check("a pool without reserves is an error key", WH.simulate({ base: 0, quote: 0 }).error, "wh.noPool");

/* ======================== markup & furniture ======================== */
["bundlerPanel", "tokenAuditPanel", "mevPanel", "multiDexPanel", "whaleImpactPanel"].forEach(function (id) {
  check("the Live 13 " + id + " exists once", html.split('id="' + id + '"').length - 1, 1);
});
ok("the Live 13 section sits before the arena", html.indexOf('<section id="live13Kit"') > html.indexOf('<section id="live12Kit"') &&
  html.indexOf('<section id="live13Kit"') < html.indexOf('<!-- ================= LIVE 19'));
["scanPanel", "alertRadar", "backtestLab", "copyTraderPanel", "tradeJournalPanel", "devExitPanel", "wxPanel", "whale-cluster", "arena"].forEach(function (id) {
  ok("the earlier " + id + " survived", html.indexOf('id="' + id + '"') !== -1);
});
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
ok("the scan cluster still has 71 tokens", require("fs").readdirSync(path.join(__dirname, "..", "scan")).filter(function (f) {
  return /\.html$/.test(f) && f !== "index.html";
}).length >= 71);
ok("the build stamp moved on to live18a", html.indexOf('content="2026-12-08-live20b"') !== -1);
ok("the page now says 171 free tools", html.indexOf("176 free tools") !== -1 && html.indexOf("61 free tools") === -1);
ok("the navigation count moved with it", html.indexOf("🤖 176 Tools") !== -1);
var ver = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8"));
ok("version.json is at least the Live 18 build", ver.build.indexOf("live20") !== -1, ver.build);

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

var startMark = html.indexOf('<section id="live13Kit"');
var endMark = html.indexOf('<!-- ================= LIVE 19');
var newHtml = html.slice(startMark, endMark);
var keys = [];
var kre = /data-i18n-key="([^"]+)"|data-i18n-placeholder="([^"]+)"|data-i18n-aria="([^"]+)"/g, km;
while ((km = kre.exec(newHtml))) keys.push(km[1] || km[2] || km[3]);
var uniq = keys.filter(function (k, i) { return keys.indexOf(k) === i; });
ok("the new section is fully wired for translation", uniq.length >= 25, uniq.length);
uniq.forEach(function (k) {
  ok("L." + k + " has six translations", !!L[k] && L[k].length === 6, L[k] ? L[k].length : null);
});

var scriptStart = html.indexOf('<script id="live13-features">');
var scriptEnd = html.indexOf("</script>", scriptStart);
var script = html.slice(scriptStart, scriptEnd);
var used = {};
var ure = /"(x|g|bf|au|mv|md|wh)\.[A-Za-z0-9]+"/g, um;
while ((um = ure.exec(script))) used[um[0].slice(1, -1)] = 1;
var usedKeys = Object.keys(used);
ok("the Live 13 script asks for its own copy", usedKeys.length >= 100, usedKeys.length);
usedKeys.forEach(function (k) {
  ok("D." + k + " has seven translations", !!D[k] && D[k].length === 7, D[k] ? D[k].length : 7);
});
var coreUsed = {};
var cre = /key: "(g|bf|au|mv|md|wh)\.[A-Za-z0-9]+"/g, cm2;
while ((cm2 = cre.exec(bfSrc + auSrc + mvSrc + mdSrc + whSrc))) coreUsed[cm2[0].slice(6, -1)] = 1;
var coreKeys = Object.keys(coreUsed);
ok("the cores hand back translation keys", coreKeys.length >= 30, coreKeys.length);
coreKeys.forEach(function (k) {
  ok("D." + k + " exists for the core", !!D[k] && D[k].length === 7);
});

/* a panel never prints a number a feed did not produce */
ok("every new panel has its own message line", ["bfMsg", "auMsg", "mvMsg", "mdMsg", "whMsg"].every(function (id) {
  return html.indexOf('id="' + id + '"') !== -1;
}));
ok("each core returns an error key when its feed is empty",
  B.analyse({}).error === "bf.noBuys" && AU.audit({}).error === "au.noData" &&
  M.scan({}).error === "mv.noLiq" && MD.radar({}, CA).error === "md.noPools" &&
  WH.simulate({}).error === "wh.noPool");

if (failures) {
  console.error("\n" + failures + " Live 13 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 13 checks passed (" + uniq.length + " static keys, " + usedKeys.length + " runtime keys).");
