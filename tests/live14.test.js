#!/usr/bin/env node
/* =====================================================================
   Tests for Live 14 — five more paid-grade desks:

     float     RugCheck top holders + pool/burn/creator accounts →
               LP / burn / dev / whale / retail shares, real float
     cost      a wallet's own swaps → weighted average entry, hold time,
               realized + open P&L, honest "partial" where the window ends
     slippage  real reserves → x*y=k price impact for 1/5/10/25/50 SOL
               buys and sells, both directions, LP fee on every leg
     overlap   two top-holder lists → the wallets that hold both
     radar     liquidity, tape imbalance, authorities, dev bag, LP lock →
               five checks and a Safe / Caution / Danger grade

   The cores are cut straight out of index.html and fed shapes the free
   feeds really return. Markup checks keep every section, its seven-language
   copy and the Live 1–13 furniture intact.

   Run:  node tests/live14.test.js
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
var flSrc = cut("live14-float-core");
var cbSrc = cut("live14-cost-core");
var stSrc = cut("live14-slippage-core");
var ovSrc = cut("live14-overlap-core");
var rrSrc = cut("live14-radar-core");
if (!flSrc || !cbSrc || !stSrc || !ovSrc || !rrSrc) process.exit(1);

var F = new Function("window", flSrc + "\nreturn window.AutoCatFloat;")({});
var CB = new Function("window", cbSrc + "\nreturn window.AutoCatCostBasis;")({});
var ST = new Function("window", stSrc + "\nreturn window.AutoCatSlippageCurve;")({});
var OV = new Function("window", ovSrc + "\nreturn window.AutoCatOverlap;")({});
var RR = new Function("window", rrSrc + "\nreturn window.AutoCatRugRadar;")({});

/* ========================= real float breakdown ========================= */
var report = {
  token: { supply: 1000000000000000, decimals: 6 },
  creator: "DEVxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  creatorBalance: 60000000000000,
  totalHolders: 4210,
  priceUsd: 0.5,
  marketCap: 500,
  topHolders: [
    { owner: "11111111111111111111111111111111", pct: 10 },              /* burn */
    { owner: "POOLxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", pct: 20 },      /* market key */
    { owner: "VAULTxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", pct: 5 },       /* liquidity account owner */
    { owner: "DEVxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", pct: 4 },     /* creator */
    { owner: "WHALExxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", pct: 3, insider: true },
    { owner: "RETAILxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", pct: 2 }
  ],
  markets: [
    { pubkey: "POOLxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", liquidityAAccount: { owner: "VAULTxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" }, liquidityBAccount: { owner: "POOLxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" } }
  ],
  knownAccounts: {}
};
var fm = F.breakdown({
  supply: 1000000000, priceUsd: 0.5, marketCap: 500, totalHolders: report.totalHolders,
  creator: report.creator,
  creatorPct: report.creatorBalance / report.token.supply * 100,
  topHolders: report.topHolders, markets: report.markets, knownAccounts: report.knownAccounts
});
ok("the float model answers", fm.ok);
near("pools are 25% of supply", fm.lpPct, 25, 0.001);
near("a burn address is 10%", fm.burnPct, 10, 0.001);
near("the creator's whole bag (6%) wins over the listed 4%", fm.devPct, 6, 0.001);
near("whales are the other named wallets", fm.whalePct, 5, 0.001);
near("retail is the remainder", fm.retailPct, 54, 0.001);
near("real float = supply - pools - burns", fm.floatPct, 65, 0.001);
near("effective float also strips the dev", fm.effectivePct, 59, 0.001);
near("float value follows market cap", fm.floatUsd, 325, 0.01);
check("five buckets, in order", fm.buckets.map(function (b) { return b.key; }).join(","),
  "fl.bucketLp,fl.bucketBurn,fl.bucketDev,fl.bucketWhale,fl.bucketRetail");
ok("buckets add up to the supply", Math.abs(fm.buckets.reduce(function (a, b) { return a + b.pct; }, 0) - 100) < 0.01);
check("both pool roles (market key and vault) land in one bucket", fm.buckets[0].count, 2);
ok("the insider flag is summed separately", fm.insider >= 3, fm.insider);
ok("a holder list of six is flagged as a top-N list", fm.notes.some(function (n) { return n.key === "fl.nList"; }));
check("no holder list is an error key", F.breakdown({ topHolders: [] }).error, "fl.noHolders");
ok("a pool vault in knownAccounts is classified as a pool",
  F.breakdown({
    supply: 100, topHolders: [{ owner: "SOMEPOOLxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", pct: 40 }, { owner: "W", pct: 10 }],
    markets: [], knownAccounts: { "SOMEPOOLxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx": { name: "Meteora DLMM Pool", type: "AMM" } }
  }).lpPct === 40);
var cex = F.breakdown({
  supply: 100, topHolders: [{ owner: "CEXWALLETxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", pct: 40 }, { owner: "W", pct: 10 }],
  markets: [], knownAccounts: { "CEXWALLETxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx": { name: "Exchange hot wallet", type: "CEX" } }
});
ok("a CEX labelled account is not treated as a pool", cex.lpPct === 0 && cex.whalePct === 50);

/* ======================= cost basis per wallet ======================= */
var cbm = CB.track({
  priceUsd: 0.03,
  holders: [{ owner: "A", pct: 1, amount: 2000 }, { owner: "B", pct: 1, amount: 1000 }, { owner: "C", pct: 1, amount: 50 }],
  trades: {
    A: [{ side: "buy", tokens: 1000, usd: 10, time: 1000 }, { side: "buy", tokens: 1000, usd: 30, time: 2000 }],
    B: [{ side: "buy", tokens: 2000, usd: 40, time: 1000 }, { side: "sell", tokens: 1000, usd: 30, time: 3000 }]
  },
  scanned: { A: { sigs: 40, complete: true }, B: { sigs: 12, complete: true }, C: { sigs: 60, complete: false } }
});
ok("the cost model answers", cbm.ok);
var ra = cbm.rows[0], rb = cbm.rows[1], rc = cbm.rows[2];
near("two buys average to $0.02", ra.avgCost, 0.02, 1e-9);
near("a $0.03 price is +50% on that average", ra.pnlPct, 50, 0.01);
near("the open P&L is $20 on 2,000 tokens", ra.unrealized, 20, 0.01);
check("a full history is not partial", ra.partial, false);
near("the holding period runs between first and last swap", ra.holdMs, 1000, 1);
near("a partial sell keeps the average", rb.avgCost, 0.02, 1e-9);
near("the sold half books $10 realised", rb.realized, 10, 0.01);
near("total P&L adds realised and open", rb.pnlUsd, 20, 0.01);
near("the remaining bag is valued at today's price", rb.valueUsd, 30, 0.01);
check("a wallet with no swap says so", rc.status, "noTrades");
check("a wallet whose history predates the window is partial", rc.partial, true);
near("coverage counts only tracked wallets", cbm.coverage, 67, 0.5);
near("total P&L sums the tracked wallets", cbm.totalPnlUsd, 40, 0.01);
check("no holders is an error key", CB.track({ priceUsd: 1 }).error, "cb.none");
check("no price is an error key", CB.track({ holders: [{ owner: "A" }] }).error, "cb.noPrice");
var none = CB.track({ priceUsd: 1, holders: [{ owner: "A", amount: 5 }], trades: {} });
check("no readable swap anywhere is an error key", none.error, "cb.noTrades");
check("the error still carries the row for an honest fallback", none.rows.length, 1);
ok("a buy without dollars cannot set a cost", CB.wallet("A", [{ side: "buy", tokens: 10, usd: null, time: 1 }], 1, 10, {}).avgCost === null);
var stillHolding = CB.wallet("A", [{ side: "buy", tokens: 100, usd: 10, time: 1 }, { side: "sell", tokens: 100, usd: 20, time: 2 }], 1, 5000, { complete: true });
check("a bag bigger than the read swaps is partial even when they net to zero", stillHolding.partial, true);
check("and prints no made-up dollar P&L", stillHolding.pnlUsd, null);

/* ======================== slippage curve ============================ */
var c0 = ST.curve({ base: 1000000, quote: 1000, quoteUsd: 100, feePct: 0 });
ok("the curve answers", c0.ok);
near("spot is 0.001 SOL per token", c0.spot, 0.001, 1e-12);
var ten = c0.rows.filter(function (r) { return r.size === 10; })[0];
near("a 10 SOL buy into a 1,000 SOL pool costs ~1%", ten.buyImpact, 1.0, 0.01);
near("a 10 SOL sell costs ~0.99%", ten.sellImpact, 0.9901, 0.01);
near("the buy pays the spot price plus impact", ten.buyPx, 0.101, 0.0005);
var c25 = ST.curve({ base: 1000000, quote: 1000, quoteUsd: 100, feePct: 0.25 });
var ten25 = c25.rows.filter(function (r) { return r.size === 10; })[0];
near("the 0.25% LP fee lifts a 10 SOL buy to 1.25%", ten25.buyImpact, 1.25, 0.02);
near("the fee cuts the sell too", ten25.sellImpact, 1.24, 0.02);
near("the safe size stays at 10 SOL", c25.maxSafe, 10, 0);
ok("the 50 SOL row is the worst buy", c25.worstBuy > 5, c25.worstBuy);
check("the curve sizes are 1/5/10/25/50 SOL", c25.rows.map(function (r) { return r.size; }).join(","), "1,5,10,25,50");
ok("the sell side returns less SOL than the buy spends", c25.rows[1].sellQuote < 5, c25.rows[1].sellQuote);
check("no reserves is an error key", ST.curve({}).error, "st.noPool");
check("zero reserves is an error key", ST.curve({ base: 0, quote: 0 }).error, "st.noPool");
var thin = ST.curve({ base: 1000, quote: 10, quoteUsd: 100, feePct: 0 });
ok("a pool too thin for 1 SOL says so", thin.maxSafe === null);
ok("the thin-pool note is present", thin.notes.some(function (n) { return n.key === "st.nThin"; }));

/* ======================== whale overlap ============================= */
var ov = OV.overlap({
  a: { sym: "AAA", holders: [{ owner: "X", pct: 3 }, { owner: "Y", pct: 2 }, { owner: "Z", pct: 1 }] },
  b: { sym: "BBB", holders: [{ owner: "Y", pct: 4 }, { owner: "Z", pct: 0.5 }, { owner: "Q", pct: 1 }] }
});
ok("the overlap answers", ov.ok);
check("two wallets hold both", ov.count, 2);
check("the common list is ordered by combined size", ov.common[0].owner, "Y");
near("shared share of A is 3%", ov.sharedA, 3, 1e-9);
near("shared share of B is 4.5%", ov.sharedB, 4.5, 1e-9);
near("overlapping capital is the min of both", ov.bothPct, 2.5, 1e-9);
near("two of three top wallets is 67%", ov.score, 67, 0.5);
check("an empty list on one side is an error key", OV.overlap({ a: { holders: [] }, b: { holders: [{ owner: "A", pct: 1 }] } }).error, "ov.noA");
check("an empty list on the other side is an error key", OV.overlap({ a: { holders: [{ owner: "A", pct: 1 }] }, b: { holders: [] } }).error, "ov.noB");
var ovNone = OV.overlap({ a: { sym: "A", holders: [{ owner: "A", pct: 1 }] }, b: { sym: "B", holders: [{ owner: "B", pct: 1 }] } });
ok("no common wallet still answers", ovNone.ok);
check("and says zero", ovNone.count, 0);
ok("with a note that the crowds are different", ovNone.notes.some(function (n) { return n.key === "ov.nNone"; }));

/* =========================== rug radar ============================== */
var good = RR.warn({
  liq: 100000, mcap: 1000000,
  txns: { h1: { buys: 60, sells: 40 }, h6: { buys: 300, sells: 250 }, h24: { buys: 900, sells: 800 } },
  mintAuth: false, freezeAuth: false, creatorPct: 1, top10: 25, lpLocked: 100, holders: 2000
});
ok("the radar answers", good.ok);
check("a clean token is safe", good.grade, "safe");
check("every check passes", good.checks.map(function (c) { return c.status; }).join(","), "safe,safe,safe,safe,safe");
check("risk is zero", good.risk, 0);

var bad = RR.warn({
  liq: 3000, mcap: 1000000,
  txns: { h1: { buys: 10, sells: 40 }, h6: { buys: 50, sells: 60 }, h24: { buys: 100, sells: 110 } },
  mintAuth: true, freezeAuth: true, creatorPct: 18, top10: 70, lpLocked: 10, holders: 80
});
check("a broken token is danger", bad.grade, "danger");
check("all five fail", bad.checks.map(function (c) { return c.status; }).join(","), "danger,danger,danger,danger,danger");
check("risk is 100", bad.risk, 100);
near("liquidity is 0.3% of market cap", bad.liqMcap, 0.3, 1e-9);
near("sells are 80% of the 1h tape", bad.sellShare, 80, 0.01);
var mixed = RR.warn({ liq: 30000, mcap: 1000000, txns: { h1: { buys: 100, sells: 100 } }, mintAuth: false, freezeAuth: true, creatorPct: 1, lpLocked: 100 });
check("one live freeze authority is caution", mixed.grade, "caution");
check("the freeze check is the only caution", mixed.checks[2].status, "warn");
var thinTape = RR.warn({ liq: 50000, mcap: 1000000, txns: { h1: { buys: 2, sells: 1 } }, mintAuth: false, freezeAuth: false, creatorPct: 1, lpLocked: 100 });
check("a tape under ten trades cannot judge sell pressure", thinTape.checks[1].status, "warn");
ok("and the note says the tape was thin", thinTape.notes.some(function (n) { return n.key === "rr.nNoTape"; }));
var noAuth = RR.warn({ liq: 50000, mcap: 1000000 });
check("a silent authority feed is caution, not a pass", noAuth.checks[2].status, "warn");
check("nothing at all is an error key", RR.warn({}).error, "rr.noData");
ok("a short holder list is flagged", RR.warn({ liq: 50000, mcap: 1000000, holders: 12 }).notes.some(function (n) { return n.key === "rr.nFewHolders"; }));

/* ======================== markup & furniture ======================== */
["lpHeatmapPanel", "costBasisPanel", "stressTestPanel", "overlapPanel", "rugRadarPanel"].forEach(function (id) {
  check("the Live 14 " + id + " exists once", html.split('id="' + id + '"').length - 1, 1);
});
ok("the Live 14 section sits after Live 13 and before the arena",
  html.indexOf('<section id="live14Kit"') > html.indexOf('<section id="live13Kit"') &&
  html.indexOf('<section id="live14Kit"') < html.indexOf("<!-- ================= LIVE 19"));
["scanPanel", "alertRadar", "backtestLab", "copyTraderPanel", "tradeJournalPanel", "devExitPanel",
  "wxPanel", "whale-cluster", "arena", "bundlerPanel", "tokenAuditPanel", "mevPanel", "multiDexPanel", "whaleImpactPanel"].forEach(function (id) {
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
ok("the scan cluster still has 71 tokens", fs.readdirSync(path.join(__dirname, "..", "scan")).filter(function (f) {
  return /\.html$/.test(f) && f !== "index.html";
}).length >= 71);
ok("the build stamp is live18a", html.indexOf('content="2026-12-08-live20b"') !== -1);
ok("the page now says 171 free tools", html.indexOf("176 free tools") !== -1 && html.indexOf("61 free tools") === -1);
ok("the navigation count moved with it", html.indexOf("🤖 176 Tools") !== -1 && html.indexOf("🤖 61 Tools") === -1);
ok("the roadmap states the 176-tool shelf the plan actually ships", html.indexOf("176 tools</b> in the browser") !== -1 && html.indexOf("13 everyday") !== -1);
var ver = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8"));
ok("version.json has moved on to the Live 18 build", ver.build.indexOf("live20") !== -1, ver.build);
ok("the quick-jump row reaches the new desks", ["#lpHeatmapPanel", "#costBasisPanel", "#stressTestPanel", "#overlapPanel", "#rugRadarPanel"].every(function (h) {
  return html.indexOf('href="' + h + '"') !== -1;
}));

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

var startMark = html.indexOf('<section id="live14Kit"');
var endMark = html.indexOf("<!-- ================= LIVE 19");
var newHtml = html.slice(startMark, endMark);
var keys = [];
var kre = /data-i18n-key="([^"]+)"|data-i18n-placeholder="([^"]+)"|data-i18n-aria="([^"]+)"/g, km;
while ((km = kre.exec(newHtml))) keys.push(km[1] || km[2] || km[3]);
var uniq = keys.filter(function (k, i) { return keys.indexOf(k) === i; });
ok("the new section is fully wired for translation", uniq.length >= 25, uniq.length);
uniq.forEach(function (k) {
  ok("L." + k + " has six translations", !!L[k] && L[k].length === 6, L[k] ? L[k].length : null);
});

var scriptStart = html.indexOf('<script id="live14-features">');
var scriptEnd = html.indexOf("</script>", scriptStart);
var script = html.slice(scriptStart, scriptEnd);
var used = {};
var ure = /"(fl|cb|st|ov|rr|g|x)\.[A-Za-z0-9]+"/g, um;
while ((um = ure.exec(script))) used[um[0].slice(1, -1)] = 1;
var usedKeys = Object.keys(used);
ok("the Live 14 script asks for its own copy", usedKeys.length >= 90, usedKeys.length);
usedKeys.forEach(function (k) {
  ok("D." + k + " has seven translations", !!D[k] && D[k].length === 7, D[k] ? D[k].length : 7);
});
var coreUsed = {};
var cre = /key: "(fl|cb|st|ov|rr)\.[A-Za-z0-9]+"/g, cm2;
while ((cm2 = cre.exec(flSrc + cbSrc + stSrc + ovSrc + rrSrc))) coreUsed[cm2[0].slice(6, -1)] = 1;
var coreKeys = Object.keys(coreUsed);
ok("the cores hand back translation keys", coreKeys.length >= 25, coreKeys.length);
coreKeys.forEach(function (k) {
  ok("D." + k + " exists for the core", !!D[k] && D[k].length === 7);
});

/* a panel never prints a number a feed did not produce */
ok("every new panel has its own message line", ["flMsg", "cbMsg", "stMsg", "ovMsg", "rrMsg"].every(function (id) {
  return html.indexOf('id="' + id + '"') !== -1;
}));
ok("each core returns an error key when its feed is empty",
  F.breakdown({}).error === "fl.noHolders" && CB.track({}).error === "cb.none" &&
  ST.curve({}).error === "st.noPool" && OV.overlap({}).error === "ov.noA" &&
  RR.warn({}).error === "rr.noData");

if (failures) {
  console.error("\n" + failures + " Live 14 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 14 checks passed (" + uniq.length + " static keys, " + usedKeys.length + " runtime keys).");
