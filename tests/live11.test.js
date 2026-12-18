#!/usr/bin/env node
/* =====================================================================
   Tests for Live 11 — the Early Sniper & Dev Exit Tracker and the
   Wallet Win-Rate & Dump Habit X-Ray.

   Both cores live inside index.html in marked blocks; this test cuts them
   out and feeds them the shapes the free endpoints really return (a
   RugCheck report with topHolders / markets / insiderNetworks, and a
   DexScreener pair's txns), plus parsed wallet records in the exact form
   the smart-money tape produces. The markup checks keep the panels, the
   scanner hook, the cross-links and the seven-language copy wired.

   Run:  node tests/live11.test.js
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
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + actual + (good ? "" : " (expected ~" + expected + ")"));
}

/* ---- the two cores, cut out of the page ---- */
function cut(name) {
  var re = new RegExp("/\\* >>> " + name + "[\\s\\S]*?/\\* <<< " + name + " \\*/");
  var m = html.match(re);
  ok("index.html carries the " + name + " block", !!m);
  return m ? m[0] : "";
}
var deSrc = cut("live11-dev-exit-core");
var wxSrc = cut("live11-wallet-xray-core");
if (!deSrc || !wxSrc) process.exit(1);
var DE = new Function("window", deSrc + "\nreturn window.AutoCatDevExit;")({});
var WX = new Function("window", wxSrc + "\nreturn window.AutoCatWalletXray;")({});

/* ---- a report shaped exactly like RugCheck's ---- */
var SUPPLY = 1000000000000000; /* 1e15 raw units, 6 decimals */
function report(over) {
  var base = {
    mint: "TESTmint1111111111111111111111111111111111",
    creator: "CGzyccQcezsotff3ULYkkpPhcsTzkJhnhoqx5REdpasp",
    creatorBalance: 60000000000000, /* 6% */
    token: { supply: SUPPLY, decimals: 6 },
    totalHolders: 1200,
    markets: [{ pubkey: "6zVQxRtrKhdqmV261eoBQAzAPszjjgMRCkYyT8R7LmbV", liquidityA: "6zVQxRtrKhdqmV261eoBQAzAPszjjgMRCkYyT8R7LmbV", liquidityB: "A94AatPxxm2Kk7ifSY1K1Yye8xaNDcAnig1uH3pxwxZx" }],
    topHolders: [
      { address: "6zVQxRtrKhdqmV261eoBQAzAPszjjgMRCkYyT8R7LmbV", owner: "6zVQxRtrKhdqmV261eoBQAzAPszjjgMRCkYyT8R7LmbV", pct: 45, insider: false },
      { address: "A1", owner: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM", pct: 12, insider: false },
      { address: "A2", owner: "DTNy7NVjAjrQYiKHzUT5AsFWEeKTrKuNhwHBsNsKFxRe", pct: 8, insider: true },
      { address: "A3", owner: "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr", pct: 5, insider: false },
      { address: "A4", owner: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm", pct: 4, insider: false },
      { address: "A5", owner: "H12PSnjt3VpHzhUGB68a88ew5U95GP5ETJRiG89bsWA7", pct: 3, insider: false },
      { address: "A6", owner: "BcmS96iPV7FCBqRvEFZXA8pVFFxG8RZ5TiNvJSrVB6Ga", pct: 2, insider: false }
    ],
    insiderNetworks: [
      { id: "net-a", size: 4, type: "transfer", tokenAmount: 20000000000000, currentHolding: 16000000000000, activeAccounts: 4 }
    ],
    graphInsidersDetected: 1,
    risks: []
  };
  Object.keys(over || {}).forEach(function (k) { base[k] = over[k]; });
  return base;
}
function pair(over) {
  var base = {
    chainId: "solana", pairAddress: "6zVQxRtrKhdqmV261eoBQAzAPszjjgMRCkYyT8R7LmbV", dexId: "pumpfun",
    priceUsd: "0.0001", marketCap: 120000, fdv: 120000,
    liquidity: { usd: 30000 },
    txns: {
      m5: { buys: 4, sells: 3 },
      h1: { buys: 30, sells: 26 },
      h24: { buys: 300, sells: 260 }
    },
    volume: { m5: 900, h1: 22000, h24: 400000 },
    priceChange: { m5: 1.2, h1: -3, h24: 40 }
  };
  Object.keys(over || {}).forEach(function (k) { base[k] = over[k]; });
  return base;
}
function dex(p) { return p ? { pairs: [p] } : { pairs: [] }; }

/* ======================= dev exit tracker ======================= */
var m = DE.read(report(), dex(pair()));
check("dev holding comes from creatorBalance ÷ supply", m.dev.holdingText, "6%");
check("a 6% bag with no sells read is DEV HOLDING", m.dev.state.key, "holding");
check("the pool is never a top-5 wallet", m.conc.holders, 6);
near("top-5 = the five biggest non-pool holders", m.conc.top5, 32, 0.01);
check("insider bags sold 20% (2% → 1.6% of supply)", Math.round(m.insiders.soldPct), 20);
near("insider network holds 1.6% now", m.insiders.nowPct, 1.6, 0.001);
check("a balanced 24h tape is not sell pressure", m.alert.key, "neutral");
ok("every note is a translation key", m.notes.every(function (n) { return /^de\./.test(n.key); }));

var sells = DE.read(report(), dex(pair({
  txns: { m5: { buys: 1, sells: 9 }, h1: { buys: 8, sells: 40 }, h24: { buys: 90, sells: 120 } }
})));
check("9 sells to 1 buy on 5m is sell pressure", sells.alert.key, "sellpressure");
check("5m window is SELLS", sells.windows[0].state, "sells");
check("24h with 120/90 is EVEN, not SELLS", sells.windows[2].state, "even");
check("the sell share is printed as a percentage", sells.windows[0].ratio, 90);

var exited = DE.read(report({ creatorBalance: 0 }), dex(pair()), {
  devTape: { read: 8, unread: 0, buyCount: 0, sellCount: 2, soldTokens: 60000000000000, lastSellAt: Date.now() - 3600000, error: null }
});
check("0% plus a dev sell in the tape is DEV EXITED", exited.dev.state.key, "exited");
check("an exited dev outranks the tape in the headline", exited.alert.key, "devsell");
check("the dev sell is dated", Math.round(exited.dev.soldPct), 6);

var empty = DE.read(report({ creatorBalance: 0 }), dex(pair()));
check("0% with no dev sell read is NO DEV BAG (not EXITED)", empty.dev.state.key, "empty");

var reduced = DE.read(report(), dex(pair()), {
  devTape: { read: 9, unread: 0, buyCount: 0, sellCount: 1, soldTokens: 10000000000000, lastSellAt: Date.now(), error: null }
});
check("a live bag with a sell in the tape is DEV REDUCING", reduced.dev.state.key, "reduced");

var noReport = DE.read(null, dex(null));
check("no report and no pair is UNREAD", noReport.alert.key, "unread");
check("a missing report is not a zero balance", noReport.dev.holdingText, null);
check("a missing report keeps the insider field null", noReport.insiders.soldPct, null);
ok("no feed invents a percentage", noReport.conc.top5 === null);

var dump = DE.read(report({ insiderNetworks: [{ id: "n", size: 6, type: "trade", tokenAmount: 50000000000000, currentHolding: 5000000000000 }] }), dex(pair()));
check("insider networks 90% sold make the headline INSIDER DUMP", dump.alert.key, "insiderdump");

var quiet = DE.read(report(), dex(pair({
  txns: { m5: { buys: 0, sells: 0 }, h1: { buys: 0, sells: 0 }, h24: { buys: 0, sells: 0 } }
})));
check("an empty tape reads QUIET, not safe", quiet.alert.key, "quiet");

check("token amounts are shortened for the tile", DE.tokenText(18080000.83), "18.08M");
check("a tiny share keeps honest precision", DE.pctText(0.004), "<0.01%");

/* ======================= wallet x-ray ======================= */
var NOW = 1765000000000; /* a fixed clock */
function rec(side, mint, delta, sol, minutesAgo) {
  return {
    sig: "sig" + Math.random().toString(36).slice(2),
    blockTime: Math.floor((NOW - minutesAgo * 60000) / 1000),
    side: side,
    legs: mint ? [{ mint: mint, delta: delta }] : [],
    solDelta: sol
  };
}
var tape = [
  /* a winner: bought 1 SOL, sold 1.5 SOL after 3 hours */
  rec("buy", "MintWIN", 100, -1, 400),
  rec("sell", "MintWIN", -100, 1.5, 220),
  /* a quick loss: bought 1 SOL, dumped the whole bag 5 minutes later */
  rec("buy", "MintLOSS", 200, -1, 300),
  rec("sell", "MintLOSS", -200, 0.4, 295),
  /* a flip inside an hour, small profit */
  rec("buy", "MintFLIP", 50, -0.5, 120),
  rec("sell", "MintFLIP", -50, 0.7, 90),
  /* a position still open */
  rec("buy", "MintOPEN", 300, -2, 60),
  /* a token→token swap: counted, never priced */
  { sig: "sigswap", blockTime: Math.floor((NOW - 30 * 60000) / 1000), side: "swap",
    legs: [{ mint: "MintA", delta: -10 }, { mint: "MintB", delta: 20 }], solDelta: -0.000005 },
  { sig: "sigunread", blockTime: Math.floor((NOW - 20 * 60000) / 1000), side: "unread", legs: [], solDelta: null }
];
var x = WX.read("Wallet11111111111111111111111111111111111", tape, { now: NOW });
check("three bought-and-sold bags are three closed positions", x.stats.closed, 3);
check("two of the three closed above zero", x.stats.wins, 2);
check("win rate is 67%", x.stats.winRate, 67);
check("two bags stay open (one buy-only, one taken in a swap)", x.stats.open, 2);
check("a token↔token swap is counted, not priced", x.stats.swaps, 1);
check("the unread transaction is counted, not guessed", x.stats.unread, 1);
check("two bags flipped inside an hour", x.stats.quick, 2);
check("quick flips are two thirds of closed", x.stats.quickShare, 67);
near("realized PnL = +0.5 + −0.6 + 0.2", x.stats.netSol, 0.1, 0.001);
check("the swap mints never enter the closed list", x.rows.some(function (r) { return r.mint === "MintA" && r.pnl !== null; }), false);
check("the median hold is the middle of 175m / 5m / 30m", WX.durationText(x.stats.medianHold), "30m");

var dumperTape = [];
for (var i = 0; i < 4; i++) {
  dumperTape.push(rec("buy", "Dump" + i, 100, -1, 3000 + i * 10));
  dumperTape.push(rec("sell", "Dump" + i, -100, 0.5, 2990 + i * 10));
}
var dumper = WX.read("Dumper11111111111111111111111111111111111", dumperTape, { now: NOW });
check("four bags flipped inside an hour is DUMPER", dumper.grade.key, "dumper");

var diamondTape = [];
for (var j = 0; j < 3; j++) {
  diamondTape.push(rec("buy", "Hold" + j, 100, -1, 20000 + j * 100));
  diamondTape.push(rec("sell", "Hold" + j, -100, 2, 20000 + j * 100 - 1440));
}
var diamond = WX.read("Diamond1111111111111111111111111111111111", diamondTape, { now: NOW });
check("three day-long holds is DIAMOND HANDS", diamond.grade.key, "diamond");

var fresh = WX.read("Fresh111111111111111111111111111111111111", [
  rec("buy", "F1", 10, -0.1, 30),
  rec("sell", "F1", -10, 0.1, 20)
], { now: NOW });
check("two readable swaps is FRESH — not a clean record", fresh.grade.key, "fresh");
ok("the thin window says why", fresh.notes.some(function (n) { return n.key === "wx.nThin"; }));

var young = WX.read("Young111111111111111111111111111111111111", [
  rec("buy", "Y1", 10, -0.1, 300),
  rec("sell", "Y1", -10, 0.2, 250),
  rec("buy", "Y2", 10, -0.1, 200),
  rec("sell", "Y2", -10, 0.2, 150),
  rec("buy", "Y3", 10, -0.1, 100),
  rec("sell", "Y3", -10, 0.2, 50)
], { now: NOW });
check("a wallet younger than a day is FRESH even with habits", young.grade.key, "fresh");

var partial = WX.read("Partial111111111111111111111111111111111", [
  rec("buy", "P1", 100, -1, 100),
  rec("sell", "P1", -40, 0.9, 50),   /* sold 40% — not a closed position */
  rec("buy", "P2", 100, -1, 90),
  rec("sell", "P2", -100, 1.4, 40)
], { now: NOW });
check("selling 40% of the bag does not count as closed", partial.stats.closed, 1);
check("the partially sold bag stays open", partial.stats.open, 1);

check("solText signs a realized gain", WX.solText(0.5), "+0.5 SOL");
check("durations stay readable", WX.durationText(7200), "2h");

/* ======================= markup wiring ======================= */
ok("the #devExitPanel section exists", html.indexOf('id="devExitPanel"') !== -1);
ok("the #wxPanel section exists", html.indexOf('id="wxPanel"') !== -1);
ok("the X-ray has a form and its own output", html.indexOf('id="wxxForm"') !== -1 && html.indexOf('id="wxOut"') !== -1);
ok("the scanner feeds both panels", (html.match(/AutoCatLive11\.onScan/g) || []).length >= 3);
ok("a holder address anywhere opens the X-ray", html.indexOf("data-wx-ray") !== -1);
ok("the bubble map detail links to the X-ray", html.indexOf('data-wx-ray="\' + esc(wallet)') !== -1);
ok("the whale holder list links to the X-ray", html.indexOf('data-wx-ray="\' + esc(h.owner)') !== -1);
ok("the new panels are in the quick jump row", html.indexOf('href="#devExitPanel" data-jump="devexit"') !== -1 && html.indexOf('href="#wxPanel" data-jump="wxray"') !== -1);
["hotmovers", "arena", "signal-scorecard", "watchlist", "whale-cluster"].forEach(function (id) {
  ok("the " + id + " section survived", html.indexOf('id="' + id + '"') !== -1);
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
   badge sits in the served HTML, so that badge joined the row as sixty-three. */
check("the footer now keeps sixty-three directory badges", (foot.match(/<a /g) || []).length, 63);

/* ---- i18n: every new key in all seven languages ---- */
var L = readDict("L");
var D = readDict("D");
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
    if (c === '"') { inStr = true; quote = c; continue; }
    if (c === "{") depth++;
    else if (c === "}") { depth--; if (depth === 0) { end = i + 1; break; } }
  }
  return new Function("return " + html.slice(html.indexOf("{", start), end))();
}
["wh6", "wh6d", "rd7", "rd7d", "de.h", "de.hint", "wx.h", "wx.hint"].forEach(function (k) {
  ok("L." + k + " has six translations", !!L[k] && L[k].length === 6);
});
var dStart = html.indexOf("var D = {");
var dEnd = html.indexOf("/* ---------- registry:", dStart);
var dSrc = html.slice(dStart, dEnd);
var keys = [];
var dre = /^\s{4}"((?:de|wx)\.[A-Za-z0-9]+)":\s*\[/gm, dm;
while ((dm = dre.exec(dSrc))) keys.push(dm[1]);
var uniq = keys.filter(function (k, i) { return keys.indexOf(k) === i; });
ok("the two panels ship their own dictionary", uniq.length >= 55, uniq.length);
uniq.forEach(function (k) {
  ok("D." + k + " has seven translations", !!D[k] && D[k].length === 7);
});
/* every key the code asks for must exist */
var used = {};
var ure = /\bt\("(de|wx)\.[A-Za-z0-9]+"/g, um;
while ((um = ure.exec(html))) used[um[0].slice(3, -1)] = 1;
Object.keys(used).forEach(function (k) {
  ok("the page only asks for keys it ships: " + k, !!D[k]);
});

/* ======================= the featured project slot ======================= */
ok("the sponsor slot sits under the hot board", html.indexOf('<section id="sponsor"') !== -1 &&
  html.indexOf('<section id="sponsor"') > html.indexOf('<section id="hotmovers"'));
ok("the slot links to X", html.indexOf('href="https://x.com/autocat_ai"') !== -1);
ok("the slot links to Telegram", html.indexOf('href="https://t.me/autocat_sol"') !== -1);
ok("the sponsor section carries the A-ADS unit, never inside the featured card", (function () {
  var a = html.indexOf('<section id="sponsor"');
  var b = html.indexOf("</section>", a);
  var slot = a === -1 ? "" : html.slice(a, b);
  var cardEnd = slot.indexOf('<div class="sp-ad">');
  var card = cardEnd === -1 ? slot : slot.slice(0, cardEnd);
  return slot.indexOf("<iframe data-aa='2464501'") !== -1 &&
    slot.indexOf("ad.a-ads.com/2464501/") !== -1 &&
    card.indexOf("data-aa") === -1 &&
    slot.indexOf("adsbygoogle") === -1 &&
    cardEnd !== -1 && slot.indexOf('<div class="sp-ad reveal">') === -1;
})());
/* ================= the A-ADS adaptive banner under the scanner ================= */
ok("the adaptive A-ADS unit 2464504 sits in the page once", (function () {
  var re = /<iframe data-aa='2464504'/g;
  var m = html.match(re) || [];
  return m.length === 1 &&
    html.indexOf("acceptable.a-ads.com/2464504/?size=Adaptive") !== -1 &&
    html.indexOf("BEGIN AADS AD UNIT 2464504") !== -1 &&
    html.indexOf("END AADS AD UNIT 2464504") !== -1 &&
    html.indexOf("<!-- aads-adsense-review-temp-hidden") !== -1;
})());
ok("the adaptive banner sits right under the scanner panel and before the radar", (function () {
  var scan = html.indexOf('id="scanPanel"');
  var scanEnd = scan === -1 ? -1 : html.indexOf("<div class=\"panel reveal\" id=\"radarPanel\"", scan);
  var ad = html.indexOf("BEGIN AADS AD UNIT 2464504");
  return scan !== -1 && scanEnd !== -1 && ad !== -1 && ad > scan && ad < scanEnd;
})());
ok("the adaptive banner reuses the sp.ad label and is never hidden by .reveal", (function () {
  var a = html.indexOf('BEGIN AADS AD UNIT 2464504');
  var card = html.lastIndexOf('<div class="ad-scan"', a);
  if (a === -1 || card === -1) return false;
  var block = html.slice(card, html.indexOf("END AADS AD UNIT 2464504", a) + 1);
  return block.indexOf('data-i18n-key="sp.ad"') !== -1 &&
    block.indexOf("reveal") === -1 &&
    html.slice(card, html.indexOf(">", card)).indexOf("opacity:0") === -1;
})());
ok("the old sponsor unit and its badge row survive the new banner",
  html.indexOf("<iframe data-aa='2464501'") !== -1 &&
  html.indexOf("ad.a-ads.com/2464501/") !== -1);
ok("the page loads the AdSense site code once, in the head",
  html.indexOf('<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122" crossorigin="anonymous"></script>') !== -1 &&
  html.indexOf("ca-pub-5516996710274122") === html.lastIndexOf("ca-pub-5516996710274122") &&
  html.indexOf("ca-pub-5516996710274122") < html.indexOf("</head>"));
["sp.tag", "sp.line", "sp.x", "sp.tg", "sp.ad"].forEach(function (k) {
  ok("L." + k + " has six translations", !!L[k] && L[k].length === 6);
});

/* ======================= static pages for AdSense review ======================= */
var fsPages = require("fs"), pathPages = require("path");
["privacy.html", "terms.html", "guides.html"].forEach(function (f) {
  var fp = pathPages.join(__dirname, "..", f);
  var exists = fsPages.existsSync(fp);
  ok(f + " exists", exists);
  if (!exists) return;
  var body = fsPages.readFileSync(fp, "utf8");
  /* guides.html is the old research-library page at /guides: since
     2026-12-17 its canonical names the /guides/ hub, so the two hubs do
     not compete; the policy pages still name their own address. */
  var wantCanon = f === "guides.html" ? "https://autocatsol.com/guides/" : "https://autocatsol.com/" + f.replace(/\.html$/, "");
  ok(f + " has a title and a canonical url", /<title>[^<]+<\/title>/.test(body) && body.indexOf('rel="canonical" href="' + wantCanon + '"') !== -1);
  ok(f + " links back to the home page", body.indexOf('class="lg-back" href="/"') !== -1);
  /* the hand-written policy pages print the canonical address in its relative
     form (href="privacy"), which from the site root is the same URL. */
  ok(f + " links the other policy pages", /href="\/?privacy"/.test(body) && /href="\/?terms"/.test(body) && body.indexOf('href="/guides/"') !== -1);
  ok(f + " carries the AdSense site code", body.indexOf("ca-pub-5516996710274122") !== -1 && body.indexOf("ca-pub-5516996710274122") < body.indexOf("</head>"));
});
var priv = fsPages.readFileSync(pathPages.join(__dirname, "..", "privacy.html"), "utf8");
ok("the privacy policy discloses Google Analytics", /Google Analytics/.test(priv));
ok("the privacy policy discloses Google AdSense and cookies", /AdSense/.test(priv) && /cookie/i.test(priv));
ok("the privacy policy explains opting out", priv.indexOf("adssettings.google.com") !== -1);
var terms = fsPages.readFileSync(pathPages.join(__dirname, "..", "terms.html"), "utf8");
ok("the terms disclaim financial advice", /financial, investment, legal or tax advice/i.test(terms));
var guides = fsPages.readFileSync(pathPages.join(__dirname, "..", "guides.html"), "utf8");
["whale-flow", "rug-checklist", "bundles", "paper-risk"].forEach(function (id) {
  ok("the guides carry the " + id + " article", guides.indexOf('id="' + id + '"') !== -1);
});
ok("the guides stay substantial", guides.split(/\s+/).length > 1800, guides.split(/\s+/).length);
var sm = fsPages.readFileSync(pathPages.join(__dirname, "..", "sitemap.xml"), "utf8");
["privacy.html", "terms.html", "guides.html"].forEach(function (f) {
  ok("sitemap lists " + f, sm.indexOf(f.replace(/\.html$/, "")) !== -1);
});
/* The legal row names the guides hub since 2026-12-17: the three hand-written
   root pages linked guides.html relatively, which is /guides.html once the
   page is served — the address that answers 404 on this upload path. */
ok("the footer links the three pages in their own row", html.indexOf('class="legal-links"') !== -1 &&
  html.indexOf('href="guides/"') !== -1 && /href="\/?privacy"/.test(html) && /href="\/?terms"/.test(html));

if (failures) {
  console.error("\n" + failures + " Live 11 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Live 11 checks passed (" + uniq.length + " dictionary keys).");
