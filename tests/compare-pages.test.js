#!/usr/bin/env node
/* =====================================================================
   Tests for the /compare/ SEO cluster (thirty comparison pages + hub).

   What Google reads on each page: one canonical URL, a unique title and
   description, OpenGraph/Twitter cards, JSON-LD with a SoftwareApplication
   and a four-question FAQPage, and a substantial body. What the brief
   requires: the four referral desks (Trojan · GMGN · OKX · Bybit), a
   https://autocatsol.com/ 176-tool button, and a sitemap that lists every
   page. What must not regress: ai.html is byte-identical to the committed
   file, and the copy never states a holder count.

   Run:  node tests/compare-pages.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var CMP = path.join(ROOT, "compare");
var failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function attr(html, re) { var m = html.match(re); return m ? m[1] : ""; }

var DATA = require("../tools/compare-pages.data.js");
var PAGES = DATA.PAGES;
var SITE = "https://autocatsol.com";

var REF = [
  ["Trojan Bot", "https://t.me/solana_trojanbot?start=r-00junjne4u5"],
  ["GMGN.AI", "https://gmgn.ai/?ref=jE7Ondch"],
  ["OKX Web3", "https://web3.okx.com/join/AUTOCAT"],
  ["Bybit", "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link"]
];

var titles = {}, descs = {};

PAGES.forEach(function (p) {
  var file = path.join(CMP, p.slug + ".html");
  ok("compare/" + p.slug + ".html exists", fs.existsSync(file), file);
  if (!fs.existsSync(file)) return;

  var html = fs.readFileSync(file, "utf8");
  var head = html.slice(0, html.indexOf("</head>") + 7);
  var url = SITE + "/compare/" + p.slug + ".html";

  var title = attr(head, /<title>([^<]+)<\/title>/);
  var desc = attr(head, /<meta name="description" content="([^"]*)"/);
  ok(p.slug + " title names " + p.key, title.indexOf(p.key) !== -1, title);
  ok(p.slug + " title length is sane", title.length >= 45 && title.length <= 72, title.length);
  ok(p.slug + " has a unique title", !titles[title], title);
  titles[title] = p.slug;
  ok(p.slug + " description length is sane", desc.length >= 120 && desc.length <= 200, desc.length);
  ok(p.slug + " has a unique description", !descs[desc], desc);
  descs[desc] = p.slug;

  ok(p.slug + " canonical is its own URL", head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(p.slug + " og:url matches the canonical", head.indexOf('<meta property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(p.slug + " og:title is present", head.indexOf('property="og:title"') !== -1);
  ok(p.slug + " og:description is present", head.indexOf('property="og:description"') !== -1);
  ok(p.slug + " og:image is the site logo", head.indexOf('property="og:image" content="https://autocatsol.com/autocat_logo.png"') !== -1);
  ok(p.slug + " twitter card is summary_large_image", head.indexOf('name="twitter:card" content="summary_large_image"') !== -1);
  ok(p.slug + " twitter:title is present", head.indexOf('name="twitter:title"') !== -1);
  ok(p.slug + " robots allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
  ok(p.slug + " loads compare.css", head.indexOf('href="compare.css"') !== -1);
  ok(p.slug + " is a static page (no scan.js)", html.indexOf("scan.js") === -1);

  /* ---------- JSON-LD ---------- */
  var ld = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  var graph = null;
  try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok(p.slug + " JSON-LD parses", false, e.message); }
  if (graph) {
    ok(p.slug + " JSON-LD parses", Array.isArray(graph) && graph.length >= 4, graph && graph.length);
    var types = graph.map(function (n) { return n["@type"]; });
    ok(p.slug + " JSON-LD has a WebPage", types.indexOf("WebPage") !== -1, types);
    ok(p.slug + " JSON-LD has a BreadcrumbList", types.indexOf("BreadcrumbList") !== -1, types);
    ok(p.slug + " JSON-LD has a SoftwareApplication", types.indexOf("SoftwareApplication") !== -1, types);
    ok(p.slug + " JSON-LD has a FAQPage", types.indexOf("FAQPage") !== -1, types);
    var page = graph.filter(function (n) { return n["@type"] === "WebPage"; })[0];
    ok(p.slug + " WebPage url is its canonical", page && page.url === url, page && page.url);
    ok(p.slug + " WebPage reports the file's last edit", page && page.dateModified === DATA.MODIFIED, page && page.dateModified);
    ok(p.slug + " WebPage keeps its publication date", page && page.datePublished === DATA.TODAY, page && page.datePublished);
    var app = graph.filter(function (n) { return n["@type"] === "SoftwareApplication"; })[0];
    ok(p.slug + " SoftwareApplication is free", app && app.offers && app.offers.price === "0");
    ok(p.slug + " SoftwareApplication names the 176 tools", app && /176/.test(app.name), app && app.name);
    ok(p.slug + " SoftwareApplication points at the terminal", app && app.url === SITE + "/", app && app.url);
    ok(p.slug + " SoftwareApplication lists features", app && app.featureList && app.featureList.length >= 5);
    var faq = graph.filter(function (n) { return n["@type"] === "FAQPage"; })[0];
    ok(p.slug + " FAQPage carries four questions", faq && faq.mainEntity.length === 4, faq && faq.mainEntity.length);
    ok(p.slug + " every FAQ answer is a paragraph", faq && faq.mainEntity.every(function (q) {
      return q.acceptedAnswer && q.acceptedAnswer.text.length > 120;
    }));
    var crumb = graph.filter(function (n) { return n["@type"] === "BreadcrumbList"; })[0];
    ok(p.slug + " breadcrumb ends on this page", crumb && crumb.itemListElement.slice(-1)[0].item === url);
  }

  /* ---------- the brief's hard requirements ---------- */
  REF.forEach(function (r) {
    ok(p.slug + " carries " + r[0] + " twice (card + footer chip)", count(html, 'href="' + r[1] + '"') === 2,
      count(html, 'href="' + r[1] + '"'));
    ok(p.slug + " opens " + r[0] + " safely", html.indexOf('href="' + r[1] + '" target="_blank" rel="sponsored noopener noreferrer"') !== -1);
  });
  ok(p.slug + " has the tagged 176-tool terminal button", html.indexOf('href="https://autocatsol.com/?utm_source=compare"') !== -1 && /176-tool terminal/.test(html));
  ok(p.slug + " has exactly one ft card and one footer row",
    count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);
  ok(p.slug + " shows the $0 badge", /176 tools · \$0/.test(html));

  /* ---------- copy that must not appear ---------- */
  ok(p.slug + " states no holder count", !/\b\d[\d,.]*\s*(holders|holder wallets)\b/i.test(html.replace(/<[^>]+>/g, " ")));
  ok(p.slug + " makes no profit promise", !/\b(guaranteed profit|risk[- ]free profit|get rich|100x)\b/i.test(html));
  ok(p.slug + " has no old 41-tool copy", html.indexOf("41 Free") === -1 && html.indexOf("41 free") === -1);
  ok(p.slug + " is marked as not financial advice", html.indexOf("Not financial advice") !== -1);
  /* the visible check date is one string, and it is the current one: a page
     that still says an older day is a stale freshness claim, which is worse
     than no date at all. */
  var dated = (html.match(/\b\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d\b/g) || [])
    .filter(function (d) { return d !== DATA.LAST_CHECKED; });
  ok(p.slug + " carries the current check date and no other", html.indexOf(DATA.LAST_CHECKED) !== -1 && dated.length === 0, dated.slice(0, 3));

  /* ---------- crawlable body ---------- */
  var words = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  ok(p.slug + " page has a substantial body", words > 800, words);
  ok(p.slug + " renders its FAQ on the page", count(html, 'class="qa"') === 4, count(html, 'class="qa"'));
  ok(p.slug + " links the other four comparisons", PAGES.filter(function (x) { return x.slug !== p.slug; })
    .every(function (x) { return html.indexOf('href="' + x.slug + '.html"') !== -1; }));
  ok(p.slug + " links the hub", html.indexOf('href="/compare/"') !== -1);
  ok(p.slug + " reaches the token scans", html.indexOf('href="/scan/"') !== -1);
});

/* ---------- the hub ---------- */
var hubPath = path.join(CMP, "index.html");
ok("compare/index.html exists", fs.existsSync(hubPath));
var hub = fs.readFileSync(hubPath, "utf8");
ok("hub canonical is /compare/", hub.indexOf('<link rel="canonical" href="https://autocatsol.com/compare/">') !== -1);
ok("hub lists every page", PAGES.every(function (p) { return hub.indexOf('href="' + p.slug + '.html"') !== -1; }));
ok("hub keeps its hand-written three-line short answer", hub.indexOf('class="verdict"') !== -1 &&
  count(hub.slice(hub.indexOf('class="verdict"'), hub.indexOf('</section>', hub.indexOf('class="verdict"'))), "<li>") === 3);
ok("hub JSON-LD has a CollectionPage", hub.indexOf('"CollectionPage"') !== -1);
ok("hub JSON-LD ItemList counts every page", hub.indexOf('"numberOfItems": ' + PAGES.length) !== -1, PAGES.length);
ok("hub has the tagged 176-tool button", hub.indexOf('href="https://autocatsol.com/?utm_source=compare"') !== -1);

/* ---------- the brief's new pages ---------- */
["autocat-vs-rugcheck", "autocat-vs-birdeye-free", "autocat-vs-dexscreener", "autocat-vs-bubblemaps",
  "autocat-vs-photon", "autocat-vs-bullx", "autocat-vs-axiom", "trojan-vs-gmgn-vs-maestro",
  "okx-web3-vs-phantom-vs-solflare", "bybit-vs-okx-solana-fees"].forEach(function (slug) {
  ok("brief page " + slug + " is in the cluster", PAGES.some(function (p) { return p.slug === slug; }));
});
["autocat-vs-solscan", "autocat-vs-jupiter-terminal", "autocat-vs-solsniffer", "autocat-vs-nansen",
  "autocat-vs-trojan"].forEach(function (slug) {
  ok("second-wave page " + slug + " is in the cluster", PAGES.some(function (p) { return p.slug === slug; }));
});
PAGES.filter(function (p) { return p.cols; }).forEach(function (p) {
  var html = fs.readFileSync(path.join(CMP, p.slug + ".html"), "utf8");
  ok(p.slug + " has a three-product table", html.indexOf('class="vs wide"') !== -1 && html.indexOf("<th scope=\"col\">" + p.cols[0] + "</th>") !== -1);
  ok(p.slug + " keeps AutoCat out of the table and names it in the section", html.indexOf("AutoCat (free)</th>") === -1);
});

/* ---------- the stylesheet ---------- */
var css = fs.readFileSync(path.join(CMP, "compare.css"), "utf8");
ok("compare.css styles the versus table", css.indexOf("table.vs") !== -1);
ok("compare.css has the verdict card", css.indexOf(".verdict") !== -1);
ok("compare.css has the three steps", css.indexOf(".steps") !== -1);

/* ---------- sitemap ---------- */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap lists the hub", sm.indexOf("<loc>https://autocatsol.com/compare/</loc>") !== -1);
PAGES.forEach(function (p) {
  ok("sitemap lists compare/" + p.slug + ".html",
    sm.indexOf("<loc>https://autocatsol.com/compare/" + p.slug + "</loc>") !== -1);
});
ok("sitemap is still closed", sm.trim().endsWith("</urlset>"));
ok("sitemap has one <url> per <loc>", (sm.match(/<url>/g) || []).length === (sm.match(/<loc>/g) || []).length);
ok("sitemap still lists the scan hub", sm.indexOf("<loc>https://autocatsol.com/scan/</loc>") !== -1);

/* ---------- internal links from the home page ---------- */
var index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
PAGES.forEach(function (p) {
  ok("index.html footer links compare/" + p.slug + ".html", index.indexOf('href="compare/' + p.slug + '.html"') !== -1);
});
ok("index.html footer links the comparison hub", index.indexOf('href="compare/"') !== -1);

/* ---------- the build is reproducible ---------- */
var checked = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-compare-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-compare-pages.js --check passes", checked.status === 0,
  (checked.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 4));

/* ---------- ai.html is untouched ---------- */
var aiPath = path.join(ROOT, "ai.html");
var aiNow = fs.readFileSync(aiPath, "utf8");
var aiHead = "";
try { aiHead = cp.execSync("git show HEAD:ai.html", { cwd: ROOT, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }); } catch (e) { aiHead = null; }
ok("ai.html is byte-identical to the committed file", aiHead !== null && aiHead === aiNow,
  aiHead === null ? "git show failed" : aiHead.length + " vs " + aiNow.length);

if (failures) {
  console.error("\n" + failures + " compare-page check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll compare-page checks passed (" + PAGES.length + " pages + hub, sitemap, ai.html clean).");
