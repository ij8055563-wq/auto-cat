#!/usr/bin/env node
/* =====================================================================
   Tests for the Live 9.0 hot movers board.

   The board is one static page, so the ranking/filtering core lives inside
   index.html in a marked block. This test pulls that block out (single
   source of truth, no second copy to drift) and feeds it the shapes the
   DexScreener boost feed and the batched token read actually return.

   Run:  node tests/hot-movers.test.js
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

/* ---- the core, cut out of the page ---- */
var block = html.match(/\/\* >>> hot-movers-core[\s\S]*?\/\* <<< hot-movers-core \*\//);
ok("index.html carries the hot-movers-core block", !!block);
if (!block) process.exit(1);
var core = new Function("window", block[0] + "\nreturn window.AutoCatHotCore;")({});

/* ---- the section is on the page, with its own controls ---- */
ok("the #hotmovers section exists", html.indexOf('<section id="hotmovers"') !== -1);
ok("the board has its grid, message and retry button",
  html.indexOf('id="hmGrid"') !== -1 && html.indexOf('id="hmMsg"') !== -1 && html.indexOf('id="hmRetry"') !== -1);

/* ---- candidates: Solana only, valid CA, first appearance wins ---- */
var SOL1 = "7pYXZoSNhNauk7dj3xfeimnkf7bponBh9eB3NNupump";
var SOL2 = "ASQAXq3M6N7WKJHdKNFUJMPfRcBCfpjR6qXFRnNjHPAY";
var SOL3 = "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump";

var feed = [
  { chainId: "solana", tokenAddress: SOL1 },
  { chainId: "ethereum", tokenAddress: "0x0000000000000000000000000000000000000000" },
  { chainId: "solana", tokenAddress: SOL1 },
  { chainId: "solana", tokenAddress: "not-a-solana-address" },
  { chainId: "solana", tokenAddress: "" },
  { chainId: "solana", tokenAddress: SOL2 },
  { chainId: "solana", tokenAddress: SOL3 },
  { chainId: "base", tokenAddress: SOL3 }
];
var cands = core.candidates(feed, 12);
check("candidates keeps three unique Solana mints", cands.length, 3);
check("candidates keeps the feed order", cands.map(function (c) { return c.ca; }).join(","), [SOL1, SOL2, SOL3].join(","));
check("candidates honours the limit", core.candidates(feed, 2).length, 2);
check("a non-array feed becomes an empty list", core.candidates(null, 12).length, 0);

/* ---- bestPair: deepest pair for that exact mint, Solana only ---- */
var pairs = [
  { chainId: "solana", baseToken: { address: SOL2 }, liquidity: { usd: 500 }, volume: { h24: 90000 } },
  { chainId: "solana", baseToken: { address: SOL1 }, liquidity: { usd: 50 }, volume: { h24: 900 } },
  { chainId: "solana", baseToken: { address: SOL1 }, liquidity: { usd: 9000 }, volume: { h24: 10 } },
  { chainId: "solana", baseToken: { address: SOL1 }, volume: { h24: 70000 } },
  { chainId: "ethereum", baseToken: { address: SOL1 }, liquidity: { usd: 999999 } }
];
var best = core.bestPair(pairs, SOL1);
check("bestPair picks the deepest Solana pair", best && best.liquidity.usd, 9000);
check("bestPair ignores another token", core.bestPair(pairs, SOL3), null);
check("bestPair on an empty list", core.bestPair([], SOL1), null);

/* a pair without a liquidity field may only win when nothing reports liquidity */
var noLiq = [
  { chainId: "solana", baseToken: { address: SOL2 }, volume: { h24: 500 } },
  { chainId: "solana", baseToken: { address: SOL2 }, volume: { h24: 80000 } }
];
check("bestPair falls back to 24h volume", core.bestPair(noLiq, SOL2).volume.h24, 80000);

/* ---- row: a card only exists when there is a live price ---- */
var row = core.row({ ca: SOL1 }, {
  chainId: "solana",
  baseToken: { address: SOL1, symbol: "BOBO", name: "Bobo the Bear" },
  priceUsd: "0.00001717",
  priceChange: { h24: 726 },
  volume: { h24: 45307.85 },
  marketCap: 17178.38
});
check("row keeps the symbol", row.symbol, "BOBO");
check("row keeps the price as a number", row.price, 0.00001717);
check("row reads the 24h move", row.chg24, 726);
check("row reads the market cap", row.mc, 17178.38);
check("row without a pair is null", core.row({ ca: SOL1 }, null), null);
check("row without a price is null", core.row({ ca: SOL1 }, { baseToken: { address: SOL1 }, priceUsd: "0" }), null);

/* ---- rank: 24h volume first, top 10 ---- */
var rows = [
  { ca: "a", price: 1, vol24: 100, mc: 1 },
  { ca: "b", price: 1, vol24: 300, mc: 2 },
  { ca: "c", price: 1, vol24: null, mc: 99 },
  { ca: "d", price: 1, vol24: 50, mc: 3 }
];
check("rank orders by 24h volume", core.rank(rows).map(function (r) { return r.ca; }).join(""), "badc");
var many = [];
for (var i = 0; i < 14; i += 1) many.push({ ca: "c" + i, price: 1, vol24: i, mc: i });
check("rank keeps the top 10", core.rank(many).length, 10);
check("rank drops rows without a price", core.rank([{ ca: "x", price: 0, vol24: 1 }, { ca: "y", price: 2, vol24: 1 }]).length, 1);

/* ---- formatting the card actually prints ---- */
check("fmtPrice keeps small prices precise", core.fmtPrice(0.00001717), "$0.00001717");
check("fmtPrice rounds above 1,000", core.fmtPrice(1234.56), "$1,235");
check("fmtPrice keeps cents above 1", core.fmtPrice(12.345), "$12.35");
check("fmtPrice has an empty state", core.fmtPrice(null), "—");
check("compactUsd compresses thousands", core.compactUsd(45307.85), "$45.3K");
check("compactUsd compresses millions", core.compactUsd(2500000), "$2.50M");
check("compactUsd compresses billions", core.compactUsd(1200000000), "$1.20B");
check("compactUsd has an empty state", core.compactUsd(undefined), "—");
check("fmtPct signs a gain", core.fmtPct(726), "+726.0%");
check("fmtPct signs a loss", core.fmtPct(-49.82), "−49.8%");
check("fmtPct has an empty state", core.fmtPct(null), "—");

/* ---- every i18n key the new markup uses is translated three ways ---- */
function objectLiteral(name, endMarker) {
  var start = html.indexOf("var " + name + " = {");
  var end = html.indexOf(endMarker, start);
  if (start === -1 || end === -1) return null;
  var src = html.slice(start + ("var " + name + " = ").length, end).trim().replace(/;\s*$/, "");
  try { return new Function("return " + src)(); } catch (e) { return null; }
}
var L = objectLiteral("L", "/* ---------- registry");
var D = objectLiteral("D", "/* ---------- registry");
ok("the i18n dictionary can be read", !!L && !!D);

var section = html.slice(html.indexOf('<section id="hotmovers"'), html.indexOf("</section>", html.indexOf('<section id="hotmovers"')));
var keys = [];
var re = /data-i18n-key="([^"]+)"/g, m;
while ((m = re.exec(section))) keys.push(m[1]);
ok("the hot board exposes its copy through data-i18n-key", keys.length >= 6, keys.length);
keys.forEach(function (k) {
  var v = L && L[k];
  ok("L." + k + " has all six translations", !!v && v.length === 6 && v.every(function (s) { return typeof s === "string" && s.length > 0; }));
});

["hm.loading", "hm.updated", "hm.fail", "hm.empty", "hm.liq", "hm.mc", "hm.scan", "hm.scanAria"].forEach(function (k) {
  var v = D && D[k];
  ok("D." + k + " has all seven translations", !!v && v.length === 7 && v.every(function (s) { return typeof s === "string" && s.length > 0; }));
});
ok("the arena share button is translated too", !!(L && L["ar.card"] && L["ar.card"].length === 6));
ok("the scan share button is translated too", !!(L && L["card.shareX"] && L["card.shareX"].length === 6));

if (failures) {
  console.error("\n" + failures + " hot-movers check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll hot-movers checks passed.");
