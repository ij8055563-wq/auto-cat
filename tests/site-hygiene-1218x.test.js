#!/usr/bin/env node
/* =====================================================================
   Site hygiene — the 2026-12-18 (1218x) audit batch.

   What this file pins:

     1. No page links an insecure http:// attribute (href, src, action,
        poster). The 12-18 audit found one — the Moneychimp source link on
        /alternatives/doubling-time-calculator — and it now points at the
        archived copy over https, because the site itself refuses TLS.
     2. The 404 page's "Start here — 3 free tools" row: a static default
        of three tools plus /easy/, an inline script that reads only
        location.pathname, and every path its token map can print resolves
        to a page that exists on disk. 404.html stays noindex,follow and
        gains no storage or network call.
     3. The /easy/ shelf is thirteen tools, and the copy says so: no page
        or i18n pack still prints "Everyday 12" or "12 everyday", and the
        roadmap, the footer generator and the language roots all say 13.
     4. embed.html is no longer a thin page: its visible text is 300 words
        or more (the 12-18 audit measured 76), without adding a script,
        analytics or a request beyond DexScreener and RugCheck.
     5. The Hindi door (/hi/) leads with the three beginner tools the 136
        playbook #100 asks for — BMI, percentage, unit — each a real /dev/
        page, in Hindi copy.

   Run:  node tests/site-hygiene-1218x.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var failures = 0;
function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 240)));
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function count(hay, needle) { return hay.split(needle).length - 1; }

function walkHtml(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (e.name.charAt(0) === "." || e.name === "node_modules") return;
    var full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, out);
    else if (e.name.endsWith(".html")) out.push(full);
  });
  return out;
}
var pages = walkHtml(ROOT, []);

/* ---------- 1. no insecure http:// attribute ---------- */
var insecure = [];
pages.forEach(function (f) {
  var html = fs.readFileSync(f, "utf8");
  var re = /(?:href|src|action|poster)\s*=\s*["']http:\/\//gi;
  var m;
  while ((m = re.exec(html))) {
    insecure.push(path.relative(ROOT, f).split(path.sep).join("/") + " @" + m.index);
  }
});
ok("no page carries an http:// href, src, action or poster", insecure.length === 0, insecure.slice(0, 6));

/* ---------- 2. 404 · Start here — 3 free tools ---------- */
var error = read("404.html");
ok("404.html is still noindex,follow", /<meta name="robots" content="noindex,follow">/.test(error));
ok("404.html carries the Start here block once", count(error, 'id="near"') === 1);
ok("404.html keeps the three default tool links in static HTML",
  error.indexOf('href="/dev/percentage-calculator"') !== -1 &&
  error.indexOf('href="/dev/unit-converter"') !== -1 &&
  error.indexOf('href="/dev/qr-generator"') !== -1 &&
  error.indexOf('<a href="/easy/">All 13 everyday tools →</a>') !== -1);
ok("404.html says thirteen everyday tools, not twelve",
  error.indexOf("Thirteen everyday tools") !== -1 && error.indexOf("Twelve everyday") === -1 &&
  error.indexOf("the thirteen everyday tools") !== -1);
ok("404.html gains exactly one inline script", count(error, "<script>") === 1 && count(error, "</script>") === 1);
var nearScript = (error.match(/<script>([\s\S]*?)<\/script>/) || ["", ""])[1];
ok("the near script reads location.pathname", nearScript.indexOf("location.pathname") !== -1);
ok("the near script stores nothing and sends nothing",
  !/fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie/i.test(nearScript));
ok("the near script compiles",
  (function () { try { new Function(nearScript); return true; } catch (e) { return false; } })());
/* every link the token map can print is a /dev/ or / page that exists */
var scriptLinks = [];
var lre = /\["(\/[^"]+)",\s*"/g, lm;
while ((lm = lre.exec(nearScript))) scriptLinks.push(lm[1]);
ok("the near script carries its link table", scriptLinks.length >= 20, scriptLinks.length);
var broken = scriptLinks.filter(function (p) {
  var bare = p.replace(/^\/+/, "").replace(/\/$/, "");
  if (p === "/" || p === "/easy/") return !fs.existsSync(path.join(ROOT, bare === "" ? "index.html" : bare + "/index.html"));
  return !(fs.existsSync(path.join(ROOT, bare + ".html")) || fs.existsSync(path.join(ROOT, bare, "index.html")));
});
ok("every link the near script can print exists on disk", broken.length === 0, broken);

/* ---------- 3. /easy/ is thirteen, and the copy says so ---------- */
var stale = [];
pages.forEach(function (f) {
  var html = fs.readFileSync(f, "utf8");
  if (html.indexOf("Everyday 12") !== -1 || html.indexOf("12 everyday") !== -1) {
    stale.push(path.relative(ROOT, f).split(path.sep).join("/"));
  }
});
ok("no page still prints Everyday 12 / 12 everyday", stale.length === 0, stale.slice(0, 8));
var packs = ["es", "id", "ja", "ko", "vi", "zh"];
var packBad = [];
packs.forEach(function (l) {
  var p = JSON.parse(read("i18n/" + l + ".json")).L["road.p2c"] || "";
  if (p.indexOf("13") === -1 || /(^|\D)12(\D|$)/.test(p) || p.indexOf("/easy/") === -1) packBad.push(l);
});
ok("the six i18n roadmap packs say 13 everyday tools", packBad.length === 0, packBad);
var footerMore = require("../tools/footer-more.js");
ok("footer-more labels /easy/ as Everyday 13 in English",
  footerMore.LABELS.en.easy === "Everyday 13", footerMore.LABELS.en.easy);
var nonEn13 = Object.keys(footerMore.LABELS).filter(function (l) {
  return l !== "en" && footerMore.LABELS[l].easy.indexOf("13") === -1;
});
ok("every language's footer label prints 13", nonEn13.length === 0, nonEn13);
ok("the home roadmap says 13 everyday", read("index.html").indexOf("<b>13 everyday</b> ones at <b>/easy/</b>") !== -1);
ok("the language roots say 13 everyday tools",
  ["ko", "ja", "zh", "es", "fr", "de", "pt", "vi", "id", "tr", "hi", "tl"].every(function (l) {
    return read(l + "/index.html").indexOf('<a href="/easy/">13 everyday tools</a>') !== -1;
  }));
ok("llms.txt and the llms-full intro say 13 everyday tools",
  read("llms.txt").indexOf("13 everyday tools") !== -1 &&
  read("llms-full.txt").indexOf("the 13 everyday tools") !== -1);

/* ---------- 4. embed.html is no longer thin ---------- */
function bodyWords(html) {
  var x = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ");
  x = x.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;/g, "'");
  return x.split(/\s+/).filter(Boolean).length;
}
var embedHtml = read("embed.html");
var ew = bodyWords(embedHtml);
ok("embed.html carries 300 visible words or more", ew >= 300, ew);
ok("embed.html still has one inline script", count(embedHtml, "<script>") === 1);
ok("embed.html still loads no external script or stylesheet",
  count(embedHtml, "<script src") === 0 && !/<link[^>]+stylesheet/i.test(embedHtml));
ok("embed.html explains how to embed the iframe",
  embedHtml.indexOf("https://autocatsol.com/embed.html") !== -1 && embedHtml.indexOf("?ca=") !== -1);

/* ---------- 5. the Hindi door leads with the three beginner tools ---------- */
var hiRoot = read("hi/index.html");
ok("hi root carries the beginner 3 section", hiRoot.indexOf('id="starter"') !== -1);
["bmi-calorie-calculator", "percentage-calculator", "unit-converter"].forEach(function (slug) {
  ok("hi root links /dev/" + slug, hiRoot.indexOf('href="/dev/' + slug + '"') !== -1);
});

console.log("\n" + (failures ? failures + " FAILED" : "All 1218x site-hygiene checks passed."));
process.exit(failures ? 1 : 0);
