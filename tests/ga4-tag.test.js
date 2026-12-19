#!/usr/bin/env node
/* =====================================================================
   The GA4 measurement tag (G-HHENTPNWC8) rides on every page that may
   be reached, and on none of the pages that are kept clean on purpose.

   The site already carried the Google tag block for Google Ads
   (AW-1861737372) on most pages; this test keeps the Analytics 4
   property's config line beside it, and keeps the lazy loader in the
   pages that never had a tag at all — so a new page can not ship
   without analytics, and a privacy-only page can not quietly gain it.

   Run:  node tests/ga4-tag.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var GA4 = "G-HHENTPNWC8";
var AW = "AW-1861737372";

/* 2026-12-18 (1218v): dev/json-formatter.html carried no tag at all — the one
   tool page the 2026-12-18 audit found without GA4 — and now loads the same
   deferred loader as every other /dev/ tool page, so it came off this list.
   its own gate (tests/dev-json-formatter.test.js) pins the tag and the copy. */

/* these pages a test keeps script-free or tracker-free, so the GA4 tag
   must not appear on them either. ai.html came off this list on 2026-12-10:
   it is the landing page the Meta campaign points at, and its sessions have
   to reach GA4 or the paid traffic is invisible. It carries the deferred
   loader and the config line, like every other content page. */
var CLEAN = [
  "404.html", /* the error page: an address that does not exist is not a visit, and AdSense has no business on a 404 */
  "bot.html",
  "embed.html",
  "ext/privacy.html", /* the Chrome extension policy: a page about zero collection must not carry an analytics tag */
  "holders/index.html",
  "mcp.html",
  "reports/2026-w50.html",
  "reports/index.html",
  "reports/methodology.html",
  /* 2026-12-18 (playbook #034): /search/ is a door that leaves for /easy/ in
     the same second. A tag on it would be unloaded before gtag loads, so the
     visit is measured once, on the page the reader actually lands on. */
  "search/index.html",
  /* 2026-12-20: the StartUp Ranking ownership verification token is one line
     of text, not a page — no tag belongs on it. */
  "startupranking1372381722193010.html"
];

var failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}

function walk(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (e.name === ".git" || e.name === "node_modules") return;
    var p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.slice(-5) === ".html") out.push(p);
  });
  return out;
}

var files = walk(ROOT, []).map(function (p) {
  return path.relative(ROOT, p).split(path.sep).join("/");
}).sort();

/* ---------- 1. every page outside the clean list carries the tag ---------- */
var missing = [];
var tagged = 0;
files.forEach(function (rel) {
  var html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  var has = html.indexOf(GA4) !== -1;
  if (CLEAN.indexOf(rel) !== -1) return;
  if (has) tagged++;
  else missing.push(rel);
});
ok("every page carries the GA4 measurement ID", missing.length === 0, missing.slice(0, 12));
ok("the site is covered page by page", tagged >= 500, tagged);

/* ---------- 2. the clean pages stay clean ---------- */
CLEAN.forEach(function (rel) {
  var p = path.join(ROOT, rel);
  if (!fs.existsSync(p)) { ok(rel + " exists", false); return; }
  var html = fs.readFileSync(p, "utf8");
  ok(rel + " is left without analytics",
    html.indexOf(GA4) === -1 && !/googletagmanager|google-analytics|gtag\(/i.test(html));
});

/* ---------- 3. the tag sits in <head>, beside the Google Ads tag ---------- */
var index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
var head = index.slice(0, index.indexOf("</head>"));
ok("index.html fetches gtag.js in <head>",
  head.indexOf("googletagmanager.com/gtag/js?id=" + AW) !== -1);
ok("index.html configures the GA4 property in <head>",
  head.indexOf("gtag('config', '" + GA4 + "')") !== -1);
ok("the Google Ads tag is still configured beside it",
  head.indexOf("gtag('config', '" + AW + "')") !== -1);

/* a page that never had a tag gets its own deferred loader for GA4 */
var plain = fs.readFileSync(path.join(ROOT, "about.html"), "utf8");
var plainHead = plain.slice(0, plain.indexOf("</head>"));
ok("a newly tagged page loads gtag.js for GA4 in <head>",
  plainHead.indexOf("googletagmanager.com/gtag/js?id=" + GA4) !== -1 &&
  plainHead.indexOf("gtag('config', '" + GA4 + "')") !== -1);
ok("the GA4 loader is deferred instead of blocking the first paint",
  plainHead.indexOf("setTimeout(loadTag, 1200)") !== -1 &&
  plainHead.indexOf('document.createElement("script")') !== -1);

/* ---------- 4. no page carries the same config twice ---------- */
var doubled = files.filter(function (rel) {
  var html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  return html.split("gtag('config', '" + GA4 + "')").length - 1 > 1;
});
ok("no page configures GA4 twice", doubled.length === 0, doubled.slice(0, 6));

if (failures) {
  console.error("\n" + failures + " GA4 tag check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll GA4 tag checks passed (" + tagged + " pages tagged).");
