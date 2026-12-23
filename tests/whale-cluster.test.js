#!/usr/bin/env node
/* =====================================================================
   Tests for Live 10 — whale/smart-money flow and the cluster bubble map,
   plus the seven-language i18n contract that now covers the whole page.

   The panel's maths lives in index.html inside a marked block, so this
   test cuts that block out and feeds it the shapes the free endpoints
   really return (RugCheck report, DexScreener token pairs). The markup
   checks make sure the section, its controls and the scanner hook stay
   wired, and the i18n checks keep every key honest in all seven
   languages (EN/KO/JA/ZH/ES/VI/ID).

   Run:  node tests/whale-cluster.test.js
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
  var t = tol === undefined ? 0.01 : tol;
  var good = typeof actual === "number" && Math.abs(actual - expected) <= t;
  if (!good) failures++;
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + actual +
    (good ? "" : " (expected ~" + expected + ")"));
}

/* ---- the core, cut out of the page ---- */
var block = html.match(/\/\* >>> whale-core[\s\S]*?\/\* <<< whale-core \*\//);
ok("index.html carries the whale-core block", !!block);
if (!block) process.exit(1);
var core = new Function("window", block[0] + "\nreturn window.AutoCatWhaleCore;")({});

var L = readDict("L");
var D = readDict("D");

/* Reads `var NAME = { ... };` out of the page with a quote-aware brace scan,
   because the copy itself contains {placeholders} and HTML. */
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
  try { return new Function("return " + html.slice(i - 1 < start ? start : html.indexOf("{", start), end))(); }
  catch (e) { return null; }
}

/* =================== fixtures: what the endpoints really send =================== */

var CA = "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump";
var POOL = "6zVQxRtrKhdqmV261eoBQAzAPszjjgMRCkYyT8R7LmbV";
var CREATOR = "CGzyccQcezsotff3ULYkkpPhcsTzkJhnhoqx5REdpasp";
var LOCKER = "36nZAv4oZYkHiZfDvvjJsC6LAqZrguf9MzuaUpwhxVu7";
var BURN = "BURNezP9hZk8pHKVtQyqWgxUcUqWpFSUuDcZ77WgTz4W";
function wallet(tag) {
  /* 32–44 base58 characters, deterministic per tag */
  var base = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789";
  var out = "", seed = 0;
  for (var i = 0; i < tag.length; i++) seed = (seed * 31 + tag.charCodeAt(i)) % 9973;
  for (var k = 0; k < 40; k++) { seed = (seed * 37 + 11) % base.length; out += base[seed]; }
  return out;
}
var W = {};
["w1", "w2", "w3", "w4", "w5", "w6", "w7"].forEach(function (k) { W[k] = wallet(k); });
function acc(tag) { return wallet("acc-" + tag); }

var report = {
  mint: CA,
  creator: CREATOR,
  token: { supply: "1000000000000000", decimals: 6, mintAuthority: null, freezeAuthority: null },
  totalHolders: 480,
  score: 1,
  knownAccounts: (function () {
    var m = {};
    m[POOL] = { name: "Metora DLMM Pool", type: "AMM" };
    m[CREATOR] = { name: "Creator", type: "CREATOR" };
    m[LOCKER] = { name: "Team Lock", type: "LOCKER" };
    m[BURN] = { name: "Burn", type: "BURN" };
    return m;
  })(),
  markets: [{ pubkey: POOL, liquidityB: POOL, marketType: "dlmm" }],
  topHolders: [
    { address: acc("pool"), owner: POOL, pct: 40, uiAmount: 400000000, insider: false },
    { address: acc("creator"), owner: CREATOR, pct: 6, uiAmount: 60000000, insider: false },
    { address: acc("locker"), owner: LOCKER, pct: 3, uiAmount: 30000000, insider: false },
    { address: acc("burn"), owner: BURN, pct: 1, uiAmount: 10000000, insider: false },
    { address: acc("b1"), owner: W.w1, pct: 2.5, uiAmount: 25000000, insider: false },
    { address: acc("b2"), owner: W.w2, pct: 2.5, uiAmount: 25000000, insider: false },
    { address: acc("b3"), owner: W.w3, pct: 2.45, uiAmount: 24500000, insider: false },
    { address: acc("in1"), owner: W.w4, pct: 1.2, uiAmount: 12000000, insider: true },
    { address: acc("w5"), owner: W.w5, pct: 0.9, uiAmount: 9000000, insider: false },
    { address: acc("dust"), owner: W.w6, pct: 0.005, uiAmount: 50000, insider: false }
  ]
};

/* ============================ holders ============================ */
var H = core.holders(report, CA);
check("holders keeps every valid entry", H.list.length, 10);
check("the biggest holder is still first", H.list[0].pct, 40);
check("the pool is labelled lp", H.list[0].role, "lp");
var byRole = {};
H.list.forEach(function (h) { byRole[h.role] = (byRole[h.role] || 0) + 1; });
check("one creator bag", byRole.creator, 1);
check("one locked bag", byRole.locker, 1);
check("one burn bag", byRole.burn, 1);
check("one insider-flagged bag", byRole.insider, 1);
check("five ordinary whales", byRole.whale, 5);

var noOwner = core.holders({ topHolders: [{ address: acc("x"), pct: 4 }, { address: "not-base58", pct: 9 }] }, CA);
check("a holder without an owner falls back to its token account", noOwner.list.length, 1);
check("a non-base58 account is dropped", noOwner.list[0].account, acc("x"));

var fromSupply = core.holders({
  token: { supply: "1000000000000000", decimals: 6 },
  topHolders: [{ address: acc("y"), owner: W.w7, uiAmount: 50000000 }]
}, CA);
near("pct is derived from amount and supply when RugCheck omits it", fromSupply.list[0].pct, 5, 0.001);

/* ========================== concentration ========================== */
var conc = core.concentration(H.list);
near("top 10 counts only circulating bags", conc.top10, 15.56, 0.01);
near("top 20 matches top 10 when nothing else exists", conc.top20, 15.56, 0.01);
near("the pool is reported apart, not as a holder", conc.lpPct, 40, 0.01);
near("locked tokens are reported apart", conc.lockerPct, 3, 0.01);
near("burned tokens are reported apart", conc.burnPct, 1, 0.01);
near("creator balance is reported", conc.creatorPct, 6, 0.01);
near("insider share is reported", conc.insiderPct, 1.2, 0.01);
check("insider wallets are counted", conc.insiderCount, 1);
check("circulating bag count drops pool, burn and locker", conc.count, 7);

/* ============================ the tape ============================ */
var pairs = [{
  chainId: "solana",
  dexId: "meteora",
  baseToken: { address: CA, symbol: "MOMO", name: "Momo Cat" },
  priceUsd: "0.0042",
  priceChange: { h24: 12.5 },
  liquidity: { usd: 50000 },
  marketCap: 400000,
  volume: { m5: 100, h1: 2000, h24: 90000 },
  txns: {
    m5: { buys: 3, sells: 7 },
    h1: { buys: 20, sells: 5 },
    h24: { buys: 600, sells: 300 }
  }
}, {
  chainId: "solana",
  baseToken: { address: "AnotherTokenAddressForTheSameTest111111", symbol: "OTHER" },
  liquidity: { usd: 999999 },
  txns: { h24: { buys: 1, sells: 1 } }
}, {
  chainId: "ethereum",
  baseToken: { address: CA, symbol: "COPY" },
  liquidity: { usd: 9999999 },
  txns: { h24: { buys: 9, sells: 0 } }
}];

var f = core.flow(pairs, CA);
ok("flow keeps the deepest Solana pair for this CA", !!f.pair && f.pair.dexId === "meteora");
check("flow reads three windows", f.wins.length, 3);
var m5 = f.wins[0];
near("5m buy share", m5.share, 30, 0.01);
var h1w = f.wins[1];
near("1h buy share", h1w.share, 80, 0.01);
var h24w = f.wins[2];
near("24h buy share", h24w.share, 66.7, 0.01);
check("the h24 window decides the verdict", f.window, "h24");
check("a 66.7% buy share reads as accumulating", f.verdict, "acc");
near("liquidity is carried through", f.liq, 50000, 0.01);
near("market cap is carried through", f.mc, 400000, 0.01);

var flat = core.flow([{
  chainId: "solana",
  baseToken: { address: CA, symbol: "FLAT" },
  liquidity: { usd: 900 },
  txns: { m5: { buys: 0, sells: 0 }, h1: { buys: 0, sells: 0 }, h24: { buys: 0, sells: 0 } }
}], CA);
check("no trades leaves the verdict empty", flat.verdict, "none");
check("no trades leaves no pressure number", flat.pressure, null);

var selling = core.flow([{
  chainId: "solana",
  baseToken: { address: CA, symbol: "SELL" },
  liquidity: { usd: 9000 },
  txns: { h24: { buys: 30, sells: 70 } }
}], CA);
check("a 30% buy share reads as distributing", selling.verdict, "dist");
check("flow with no pairs is honest", core.flow([], CA).verdict, "none");

/* ============================ clusters ============================ */
var cl = core.clusters(H.list);
var kinds = cl.map(function (n) { return n.kind; });
ok("the pool becomes one cluster", kinds.indexOf("lp") !== -1);
ok("the creator keeps its own bubble", kinds.indexOf("creator") !== -1);
ok("three equal bags become one bundle estimate", kinds.indexOf("bundle") !== -1);
var bundle = cl.filter(function (n) { return n.kind === "bundle"; })[0];
ok("the bundle holds the three equal wallets", !!bundle && bundle.members.length === 3, bundle && bundle.members.length);
near("the bundle's share is the sum", bundle.pct, 7.45, 0.01);
check("clusters are ordered biggest first", cl[0].kind, "lp");
var total = 0;
cl.forEach(function (n) { total += n.members.length; });
check("no holder is lost between clusters", total, H.list.length);
var singles = cl.filter(function (n) { return n.kind === "whale"; });
ok("unequal wallets stay separate bubbles", singles.length >= 2, singles.length);

var noBundle = core.clusters(core.holders({
  topHolders: [
    { address: acc("a"), owner: W.w1, pct: 5 },
    { address: acc("b"), owner: W.w2, pct: 3 },
    { address: acc("c"), owner: W.w3, pct: 1 }
  ]
}, CA).list);
check("unequal bags make no bundle", noBundle.filter(function (n) { return n.kind === "bundle"; }).length, 0);

/* ============================== layout ============================== */
var geo = core.layout(cl, 640, 380);
ok("every bubble that is big enough is placed", geo.plotted + geo.hidden === cl.length);
check("dust under 0.01% is left off the map", geo.hidden, 1);
var geo2 = core.layout(cl, 640, 380);
var same = geo.nodes.length === geo2.nodes.length && geo.nodes.every(function (p, i) {
  return p.x === geo2.nodes[i].x && p.y === geo2.nodes[i].y && p.r === geo2.nodes[i].r;
});
ok("the layout is deterministic", same);
var inBounds = geo.nodes.every(function (p) {
  return p.x - p.r >= -1 && p.y - p.r >= -1 && p.x + p.r <= 641 && p.y + p.r <= 381;
});
ok("no bubble leaves the canvas", inBounds);
var overlaps = 0;
for (var i = 0; i < geo.nodes.length; i++) {
  for (var j = i + 1; j < geo.nodes.length; j++) {
    var a = geo.nodes[i], b = geo.nodes[j];
    if (Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)) < a.r + b.r - 0.5) overlaps++;
  }
}
check("bubbles do not cover each other", overlaps, 0);
var big = geo.nodes.filter(function (p) { return p.node.pct === 40; })[0];
var small = geo.nodes.filter(function (p) { return p.node.pct === 0.9; })[0];
ok("a bigger bag draws a bigger bubble", big.r > small.r, [big.r, small.r]);
var hit = core.hitTest(geo, big.x, big.y);
ok("hitTest finds the bubble under the pointer", !!hit && hit.node.kind === "lp");
check("hitTest returns nothing on empty canvas", core.hitTest(geo, 2, 2), null);
var one = core.layout([cl[0]], 640, 380);
check("hitTest on a one-bubble map still works", !!core.hitTest(one, one.nodes[0].x, one.nodes[0].y), true);

/* =============================== risk =============================== */
var cleanList = core.holders({
  topHolders: [
    { address: acc("c1"), owner: W.w1, pct: 4 },
    { address: acc("c2"), owner: W.w2, pct: 3 },
    { address: acc("c3"), owner: W.w3, pct: 2 }
  ]
}, CA).list;
var cleanConc = core.concentration(cleanList);
check("a clean, liquid token reads low", core.risk({ conc: cleanConc, flow: f }).key, "low");
var heavy = core.holders({
  topHolders: [
    { address: acc("h1"), owner: W.w1, pct: 40 },
    { address: acc("h2"), owner: W.w2, pct: 22 }
  ]
}, CA);
check("62% in two wallets reads high", core.risk({ conc: core.concentration(heavy.list), flow: f }).key, "high");
var insidery = core.holders({
  topHolders: [
    { address: acc("i1"), owner: W.w1, pct: 12, insider: true },
    { address: acc("i2"), owner: W.w2, pct: 4 }
  ]
}, CA);
check("an insider-flagged wallet forces a high read", core.risk({ conc: core.concentration(insidery.list), flow: f }).key, "high");
var thin = core.flow([{
  chainId: "solana",
  baseToken: { address: CA, symbol: "THIN" },
  liquidity: { usd: 1000 },
  marketCap: 900000,
  txns: { h24: { buys: 10, sells: 10 } }
}], CA);
var watch = core.risk({ conc: cleanConc, flow: thin });
check("liquidity under 2% of market cap is a watch", watch.key, "watch");
ok("the watch explains itself", watch.reasons.indexOf("wc.rThin") !== -1, watch.reasons);

/* ============================== markup ============================== */
ok("the #whale-cluster section exists", html.indexOf('<section id="whale-cluster"') !== -1);
["wcCanvas", "wcTip", "wcRetry", "wcWins", "wcTiles", "wcBars", "wcLegend", "wcDetail", "wcNote", "wcRisk"].forEach(function (id) {
  ok("the panel keeps its " + id + " hook", html.indexOf('id="' + id + '"') !== -1);
});
ok("the scanner feeds the panel its own data",
  html.indexOf("window.AutoCatWhaleFlow.render(ca, report, dex)") !== -1);
ok("the panel exposes AutoCatWhale for the console and the tests",
  html.indexOf("window.AutoCatWhaleFlow = {") !== -1);
ok("the canvas is drawn in the section, not an iframe",
  html.indexOf("getContext(\"2d\")") !== -1 && html.indexOf('<canvas id="wcCanvas"') !== -1);
ok("the map links out to Solscan", html.indexOf("https://solscan.io/account/") !== -1);
var section = html.slice(html.indexOf('<section id="whale-cluster"'), html.indexOf("</section>", html.indexOf('<section id="whale-cluster"')));
var wcKeys = [];
var kre = /data-i18n-key="([^"]+)"/g, km;
while ((km = kre.exec(section))) wcKeys.push(km[1]);
ok("the section exposes its copy through data-i18n-key", wcKeys.length >= 6, wcKeys.length);

/* ===================== seven-language i18n contract ===================== */
ok("the page carries both dictionaries", !!L && !!D);
var LANGS = (html.match(/var LANGS = \[([^\]]+)\]/) || [])[1] || "";
["en", "ko", "ja", "zh", "es", "vi", "id"].forEach(function (code) {
  ok("LANGS carries " + code, LANGS.indexOf('"' + code + '"') !== -1);
});
var picker = html.slice(html.indexOf('id="langMenu"'), html.indexOf("</div>", html.indexOf('id="langMenu"')));
var picks = (picker.match(/data-lang=/g) || []).length;
check("the picker offers seven languages", picks, 7);
["es", "vi", "id"].forEach(function (code) {
  ok("the picker names " + code, picker.indexOf('data-lang="' + code + '"') !== -1);
});
var TITLES = html.slice(html.indexOf("var TITLES = {"), html.indexOf("};", html.indexOf("var TITLES = {")));
["en", "ko", "ja", "zh", "es", "vi", "id"].forEach(function (code) {
  ok("the page title exists for " + code, TITLES.indexOf(code + ":") !== -1);
});
ok("idxOf maps the three new codes", /code === "es" \? 3/.test(html) && /code === "vi" \? 4/.test(html) && /code === "id" \? 5/.test(html));
ok("t() reads the three new columns", /lang === "es" \? 4/.test(html) && /lang === "vi" \? 5/.test(html) && /lang === "id" \? 6/.test(html));

var lKeys = Object.keys(L || {});
var shortL = lKeys.filter(function (k) { return !(L[k].length === 6); });
check("every static key has six translations", shortL.length, 0);
if (shortL.length) console.log("     missing:", shortL.join(", "));
var dKeys = Object.keys(D || {});
var shortD = dKeys.filter(function (k) { return !(D[k].length === 7); });
check("every runtime key has seven translations", shortD.length, 0);
if (shortD.length) console.log("     missing:", shortD.join(", "));
var emptyL = lKeys.filter(function (k) { return L[k].some(function (s) { return typeof s !== "string" || !s.trim(); }); });
check("no static translation is empty", emptyL.length, 0);
var emptyD = dKeys.filter(function (k) { return D[k].some(function (s) { return typeof s !== "string" || !s.trim(); }); });
check("no runtime translation is empty", emptyD.length, 0);

wcKeys.forEach(function (k) {
  ok("L." + k + " carries the section copy six ways", !!L[k] && L[k].length === 6);
});
["wc.loading", "wc.failed", "wc.noHolders", "wc.updated", "wc.note", "wc.acc", "wc.dist", "wc.bal",
  "wc.riskLow", "wc.riskWatch", "wc.riskHigh", "wc.rConc", "wc.rInsider", "wc.roleLp", "wc.roleBundle",
  "wc.member", "wc.solscan", "wc.top10", "wc.top20", "wc.buy"].forEach(function (k) {
  ok("D." + k + " exists in seven languages", !!D[k] && D[k].length === 7);
});
ok("the bundle role the core asks for is translated", !!D[core.roleKey("bundle")] && !!D[core.roleKey("insider")]);

var phKeys = [];
var pre = /data-i18n-placeholder="([^"]+)"/g, pm;
while ((pm = pre.exec(html))) phKeys.push(pm[1]);
phKeys.forEach(function (k) {
  ok("placeholder " + k + " has six translations", !!L[k] && L[k].length === 6);
});
var arKeys = [];
var are = /data-i18n-aria="([^"]+)"/g, am;
while ((am = are.exec(html))) arKeys.push(am[1]);
arKeys.forEach(function (k) {
  ok("aria label " + k + " has six translations", !!L[k] && L[k].length === 6);
});

/* ---- the old surfaces still exist ---- */
["hotmovers", "arena", "signal-scorecard", "watchlist"].forEach(function (id) {
  ok("the " + id + " section survived", html.indexOf('<section id="' + id + '"') !== -1);
});
ok("the Google tag is untouched", html.indexOf("AW-1861737372") !== -1);
var footStart = html.indexOf('<div class="foot-badges"');
var foot = html.slice(footStart, html.indexOf("</div>", footStart));
/* Dang.ai turned the free listing down, so its badge left the footer: 8 -> 7.
   Five free directories then asked for a badge or link of their own: 7 -> 12. */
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
/* live12b (2026-12-07): copy refresh — the page now says 31 free tools and the
   listing board was rewritten, so version.json and the build meta both moved.
   live12d (2026-12-07): three badge-gated directories added to the footer and the
   five newest free submissions added to the listing board, so the stamp moved again. */
/* live17a (2026-12-07): the ten paid-grade desks of Live 17 ship, so the stamp moved again. */
ok("the build stamp is live18a", html.indexOf('content="2026-12-08-live20b"') !== -1);

if (failures) {
  console.error("\n" + failures + " whale-cluster check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll whale-cluster checks passed.");
