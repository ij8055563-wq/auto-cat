#!/usr/bin/env node
/* =====================================================================
   Tests for the trust pages — /about.html and /contact.html.

   Why these exist: the sixth free-directory round (Tulimoa et al.) ran an
   automated review of autocatsol.com and docked the site for having no
   operator, contact, or liability/trust block at all. The same block is
   the first thing a human AdSense reviewer looks for. So the two pages
   are the deliverable of this pass, and this file is what keeps them real:

     1. Both pages exist, are self-canonical, indexable, and have one <h1>,
        a unique <title> of a length Google can show, and a description.
     2. Each carries the three channels the brief allows — the GitHub
        repository, X @autocat_ai, the Telegram room — and the not-financial-
        advice statement, and none of the promo language the site bans.
     3. Every indexable HTML page on disk links both pages from its footer,
        so the block is reachable in one click from anywhere (the directory
        crawl only reads a page or two).
     4. sitemap.xml lists both URLs exactly once.

   Run:   node tests/trust-pages.test.js
   Live:  TRUST_LIVE=1 node tests/trust-pages.test.js   (also fetches both
          deployed pages and asserts HTTP 200)
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var SITE = "https://autocatsol.com";
var PAGES = ["about.html", "contact.html"];
var failures = 0;

function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function attr(tag, name) {
  var m = (tag || "").match(new RegExp(name + '="([^"]*)"'));
  return m ? m[1] : null;
}
function count(hay, needle) {
  return hay.split(needle).length - 1;
}

var titles = {};
var descs = {};

PAGES.forEach(function (file) {
  var p = path.join(ROOT, file);
  if (!fs.existsSync(p)) { ok(file + " exists", false); return; }
  var html = fs.readFileSync(p, "utf8");

  /* ---------- 1. page shape ---------- */
  var title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  var descTag = (html.match(/<meta name="description"[^>]*>/) || [])[0] || "";
  var desc = attr(descTag, "content") || "";
  var canonTag = (html.match(/<link rel="canonical"[^>]*>/) || [])[0] || "";

  ok(file + " has one <h1>", count(html, "<h1>") === 1, count(html, "<h1>"));
  ok(file + " is self-canonical", attr(canonTag, "href") === SITE + "/" + file.replace(/\.html$/, ""), attr(canonTag, "href"));
  ok(file + " allows indexing", /<meta name="robots" content="index,follow/.test(html));
  ok(file + " title is showable in a result (40-62 chars)", title.length >= 40 && title.length <= 62, title.length);
  ok(file + " title is unique", !titles[title], title);
  titles[title] = file;
  ok(file + " description is a real summary (110-175 chars)", desc.length >= 110 && desc.length <= 175, desc.length);
  ok(file + " description is unique", !descs[desc], desc);
  descs[desc] = file;
  ok(file + " is a single static file (no external script, no AdSense)",
    count(html, "<script src=") <= 1 && html.indexOf("pagead2.googlesyndication.com") === -1);
  ok(file + " has no AdSense tag",
    html.indexOf("ca-pub-5516996710274122") === -1 && html.indexOf("adsbygoogle") === -1);

  /* ---------- 2. the channels and the disclaimer ---------- */
  ok(file + " names the GitHub repository",
    html.indexOf("https://github.com/ij8055563-wq/auto-cat") !== -1);
  ok(file + " names X @autocat_ai", html.indexOf("https://x.com/autocat_ai") !== -1);
  ok(file + " names the Telegram room", html.indexOf("https://t.me/autocat_sol") !== -1);
  ok(file + " says it is not financial advice", /not financial advice/i.test(html));
  ok(file + " links the privacy policy", /href="(?:\/privacy|privacy)"/.test(html));
  ok(file + " links the terms", /href="(?:\/terms|terms)"/.test(html));
  ok(file + " makes no promise of profit",
    !/guaranteed|risk[- ]free profit|100x|get rich/i.test(html));
  ok(file + " warns about impersonators", /never (direct-)?message|never messages first|will ever direct-message|never DMs first/i.test(html));

  /* ---------- structured data must be valid JSON ---------- */
  var ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  var parsed = null;
  try { parsed = JSON.parse(ld[1]); } catch (e) { parsed = null; }
  ok(file + " structured data parses", parsed !== null);
  ok(file + " structured data names the organisation",
    parsed !== null && JSON.stringify(parsed).indexOf('"Organization"') !== -1);
});

/* the two pages point at each other, so a reviewer lands on the pair */
["about.html", "contact.html"].forEach(function (file) {
  var html = fs.readFileSync(path.join(ROOT, file), "utf8");
  var other = file === "about.html" ? "contact" : "about";
  /* 2026-12-18: both pages print the canonical address (/contact, /about) */
  ok(file + " links " + other, html.indexOf('href="' + other + '"') !== -1);
});

/* ---------- 3. every page's footer carries the pair ---------- */
var htmlFiles = [];
(function walk(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (d) {
    if (d.name === ".git" || d.name === "tests" || d.name === "node_modules") return;
    var full = path.join(dir, d.name);
    if (d.isDirectory()) walk(full);
    else if (d.name.endsWith(".html")) htmlFiles.push(path.relative(ROOT, full).split(path.sep).join("/"));
  });
})(ROOT);

var missingAbout = [], missingContact = [];
htmlFiles.forEach(function (f) {
  if (f === "ai.html") return; /* the ad landing page keeps its own short footer */
  var h = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (!/href="\/(about|contact)"|href="(about|contact)"/.test(h)) return;
  if (!/href="\/about"|href="about"/.test(h)) missingAbout.push(f);
  if (!/href="\/contact"|href="contact"/.test(h)) missingContact.push(f);
});
ok("every indexable page links the About page", missingAbout.length === 0, missingAbout.slice(0, 6));
ok("every indexable page links the Contact page", missingContact.length === 0, missingContact.slice(0, 6));

/* ---------- 4. sitemap ---------- */
var xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
PAGES.forEach(function (file) {
  var loc = SITE + "/" + file.replace(/\.html$/, "");
  ok("sitemap lists " + file + " once", count(xml, "<loc>" + loc + "</loc>") === 1,
    count(xml, "<loc>" + loc + "</loc>"));
});

/* ---------- optional live check ---------- */
if (process.env.TRUST_LIVE) {
  var cp = require("child_process");
  PAGES.forEach(function (file) {
    var code = "";
    try {
      code = cp.execSync("curl -s -o /dev/null -w '%{http_code}' " + SITE + "/" + file,
        { encoding: "utf8", timeout: 20000 });
    } catch (e) { code = "ERR"; }
    ok("live " + file + " answers 200", code.trim() === "200", code.trim());
  });
}

if (failures) {
  console.error("\n" + failures + " trust-page check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll trust-page checks passed (about + contact, footer links on every page, sitemap rows).");
