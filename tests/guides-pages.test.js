#!/usr/bin/env node
/* =====================================================================
   Tests for the /guides/ long-tail SEO cluster (five guides + hub).

   What Google reads on each page: one canonical URL, a unique title and
   description, OpenGraph/Twitter cards, and JSON-LD that carries a HowTo,
   a four-question FAQPage and a free SoftwareApplication — the three rich
   result types playbook #123 asks for. What the brief requires: the
   176-tool terminal button, the four-desk ⚡ referral bar, a sitemap that
   lists every page, and a "Related Solana Token Scans" row on the scan
   pages (#286). What must not regress: ai.html stays byte-identical to the
   committed file, and no page states a holder count.

   Run:  node tests/guides-pages.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var G = path.join(ROOT, "guides");
var failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function attr(html, re) { var m = html.match(re); return m ? m[1] : ""; }

var DATA = require("../tools/guides-pages.data.js");
var GUIDES = DATA.GUIDES;
var SITE = "https://autocatsol.com";

var REF = [
  ["Trojan Bot", "https://t.me/solana_trojanbot?start=r-00junjne4u5"],
  ["GMGN.AI", "https://gmgn.ai/?ref=jE7Ondch"],
  ["OKX Web3", "https://web3.okx.com/join/AUTOCAT"],
  ["Bybit", "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link"]
];

var titles = {}, descs = {};

GUIDES.forEach(function (p) {
  var file = path.join(G, p.slug + ".html");
  ok("guides/" + p.slug + ".html exists", fs.existsSync(file), file);
  if (!fs.existsSync(file)) return;

  var html = fs.readFileSync(file, "utf8");
  var head = html.slice(0, html.indexOf("</head>") + 7);
  var url = SITE + "/guides/" + p.slug;

  var title = attr(head, /<title>([^<]+)<\/title>/);
  var desc = attr(head, /<meta name="description" content="([^"]*)"/);
  ok(p.slug + " title length is sane", title.length >= 45 && title.length <= 80, title.length);
  ok(p.slug + " has a unique title", !titles[title], title);
  titles[title] = p.slug;
  ok(p.slug + " description length is sane", desc.length >= 120 && desc.length <= 200, desc.length);
  ok(p.slug + " has a unique description", !descs[desc], desc);
  descs[desc] = p.slug;

  ok(p.slug + " canonical is its own URL", head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(p.slug + " og:url matches the canonical", head.indexOf('<meta property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(p.slug + " og:title is present", head.indexOf('property="og:title"') !== -1);
  ok(p.slug + " og:description is present", head.indexOf('property="og:description"') !== -1);
  ok(p.slug + " og:image is the 1200x630 share card", head.indexOf('property="og:image" content="https://autocatsol.com/og/autocat-og.png"') !== -1);
  ok(p.slug + " twitter card is summary_large_image", head.indexOf('name="twitter:card" content="summary_large_image"') !== -1);
  ok(p.slug + " robots allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
  ok(p.slug + " loads the shared stylesheets", head.indexOf('href="../legal.css"') !== -1 &&
    head.indexOf('href="../scan/scan.css"') !== -1 && head.indexOf('href="../compare/compare.css"') !== -1 &&
    head.indexOf('href="guides.css"') !== -1);
  ok(p.slug + " carries the AdSense site code", head.indexOf("ca-pub-5516996710274122") !== -1);
  ok(p.slug + " carries the Google tag", head.indexOf("AW-1861737372") !== -1);
  ok(p.slug + " is static (no scan.js)", html.indexOf("scan.js") === -1);

  /* ---------- JSON-LD (#123) ---------- */
  var ld = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  var graph = null;
  try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok(p.slug + " JSON-LD parses", false, e.message); }
  if (graph) {
    ok(p.slug + " JSON-LD parses", Array.isArray(graph) && graph.length >= 5, graph && graph.length);
    var types = graph.map(function (n) { return n["@type"]; });
    ok(p.slug + " JSON-LD has a WebPage", types.indexOf("WebPage") !== -1, types);
    ok(p.slug + " JSON-LD has a BreadcrumbList", types.indexOf("BreadcrumbList") !== -1, types);
    ok(p.slug + " JSON-LD has a HowTo", types.indexOf("HowTo") !== -1, types);
    ok(p.slug + " JSON-LD has a FAQPage", types.indexOf("FAQPage") !== -1, types);
    ok(p.slug + " JSON-LD has a SoftwareApplication", types.indexOf("SoftwareApplication") !== -1, types);
    ok(p.slug + " JSON-LD has an Organization", types.indexOf("Organization") !== -1, types);

    var page = graph.filter(function (n) { return n["@type"] === "WebPage"; })[0];
    ok(p.slug + " WebPage url is its canonical", page && page.url === url, page && page.url);
    ok(p.slug + " WebPage reports the file's last edit", page && page.dateModified === (p.modified || DATA.MODIFIED), page && page.dateModified);
    ok(p.slug + " WebPage keeps its publication date", page && page.datePublished === (p.date || DATA.TODAY), page && page.datePublished);

    var howto = graph.filter(function (n) { return n["@type"] === "HowTo"; })[0];
    ok(p.slug + " HowTo has at least four steps", howto && howto.step && howto.step.length >= 4,
      howto && howto.step && howto.step.length);
    ok(p.slug + " HowTo steps are numbered and linked to the page", howto && howto.step.every(function (s, i) {
      return s.position === i + 1 && s.name && s.text.length > 40 && s.url === url + "#step-" + (i + 1);
    }));
    ok(p.slug + " HowTo names the free terminal as its tool", howto &&
      JSON.stringify(howto.tool).indexOf("AutoCat") !== -1);

    var faq = graph.filter(function (n) { return n["@type"] === "FAQPage"; })[0];
    ok(p.slug + " FAQPage carries four questions", faq && faq.mainEntity.length === 4, faq && faq.mainEntity.length);
    ok(p.slug + " every FAQ answer is a paragraph", faq && faq.mainEntity.every(function (q) {
      return q.acceptedAnswer && q.acceptedAnswer.text.length > 120;
    }));

    var app = graph.filter(function (n) { return n["@type"] === "SoftwareApplication"; })[0];
    ok(p.slug + " SoftwareApplication is free", app && app.offers && app.offers.price === "0");
    ok(p.slug + " SoftwareApplication names the 176 tools", app && /176/.test(app.name), app && app.name);
    ok(p.slug + " SoftwareApplication points at the terminal", app && app.url === SITE + "/", app && app.url);
    ok(p.slug + " SoftwareApplication lists features", app && app.featureList && app.featureList.length >= 5);
  }

  /* a page that still says an older day is a stale freshness claim, which is
     worse than no date at all: the only prose dates allowed are the day the
     page was published and the day its copy was last read — the page's own
     pair when it carries one, the cluster's otherwise. */
  var prose = (html.match(/\b\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d\b/g) || []);
  var allowedDates = [DATA.LAST_CHECKED, DATA.PUBLISHED, p.published, p.checked].filter(Boolean);
  var stale = prose.filter(function (d) { return allowedDates.indexOf(d) === -1; });
  ok(p.slug + " carries the current check date and no other",
    html.indexOf(p.checked || DATA.LAST_CHECKED) !== -1 && stale.length === 0, stale.slice(0, 3));

  /* ---------- the brief's hard requirements ---------- */
  REF.forEach(function (r) {
    ok(p.slug + " carries " + r[0] + " twice (card + footer chip)", count(html, 'href="' + r[1] + '"') === 2,
      count(html, 'href="' + r[1] + '"'));
    ok(p.slug + " opens " + r[0] + " safely", html.indexOf('href="' + r[1] + '" target="_blank" rel="sponsored noopener noreferrer"') !== -1);
  });
  ok(p.slug + " has the 176-tool terminal button", html.indexOf('href="https://autocatsol.com/"') !== -1 && /176-tool terminal/.test(html));
  ok(p.slug + " has one ft card and one footer row",
    count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);
  ok(p.slug + " shows the $0 badge", /176 tools · \$0/.test(html));

  /* ---------- the A-ADS sponsor row (2026-12-12) ---------- */
  /* Every /guides/ page now runs the same adaptive unit 2464504 the /dev/,
     /alternatives/, /cheatsheets/, /errors/ and /qa/ pages carry: one row,
     one data-sponsor attribute, one iframe id, after the page's own content
     and above the footer. */
  ok(p.slug + " carries one A-ADS sponsor row",
    count(html, 'data-sponsor="aads-2464504"') === 1 && count(html, 'id="aads-unit-2464504"') === 1,
    [count(html, 'data-sponsor="aads-2464504"'), count(html, 'id="aads-unit-2464504"')]);
  ok(p.slug + " runs the A-ADS iframe",
    html.indexOf("data-aa='2464504'") !== -1 && html.indexOf("acceptable.a-ads.com/2464504") !== -1);
  ok(p.slug + " puts the sponsor row above the footer",
    html.indexOf('data-sponsor="aads-2464504"') !== -1 &&
    html.indexOf('data-sponsor="aads-2464504"') < html.indexOf('<footer class="lg-foot">'));

  /* ---------- copy that must not appear ---------- */
  var text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
  ok(p.slug + " states no holder count", !/\b\d[\d,.]{2,}\s*(holders|holder wallets)\b/i.test(text));
  ok(p.slug + " makes no profit promise", !/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i.test(text));
  ok(p.slug + " is marked as not financial advice", html.indexOf("Not financial advice") !== -1);

  /* ---------- crawlable body ---------- */
  var words = text.split(/\s+/).filter(Boolean).length;
  ok(p.slug + " page has a substantial body", words > 1200, words);
  ok(p.slug + " renders its FAQ on the page", count(html, 'class="qa"') === 4, count(html, 'class="qa"'));
  ok(p.slug + " renders the HowTo as a numbered step list",
    count(html, '<li id="step-') === p.howto.steps.length,
    count(html, '<li id="step-'));
  ok(p.slug + " links the other four guides", GUIDES.filter(function (x) { return x.slug !== p.slug; })
    .every(function (x) { return html.indexOf('href="' + x.slug + '"') !== -1; }));
  ok(p.slug + " links the hub", html.indexOf('href="/guides/"') !== -1);
  ok(p.slug + " reaches the token scans", html.indexOf('href="/scan/"') !== -1);
  ok(p.slug + " reaches the comparisons", html.indexOf('href="/compare/"') !== -1);
  ok(p.slug + " links the research library", html.indexOf('href="/guides/"') !== -1);
  /* the old address, not the hub: /guides/ is where every guide page sends
     the reader, and /guides.html is the library alias that only the two
     glossary deep links still name (tests/guides-308.test.js pins those). */
  ok(p.slug + " names no /guides.html link", html.indexOf('href="/guides.html"') === -1);
  /* The home footer row is written by this builder, so every one of the
     thirty-two guides has a chip on the home page. */
  ok(p.slug + " linked from the home page footer",
    fs.readFileSync(path.join(ROOT, "index.html"), "utf8").indexOf('href="guides/' + p.slug + '"') !== -1);
});

/* ---------- the hub ---------- */
var hubPath = path.join(G, "index.html");
ok("guides/index.html exists", fs.existsSync(hubPath));
var hub = fs.readFileSync(hubPath, "utf8");
ok("hub canonical is /guides/", hub.indexOf('<link rel="canonical" href="https://autocatsol.com/guides/">') !== -1);
/* the cards link the canonical URL (2026-12-17, playbook "next ten" #6) */
ok("hub lists all five guides", GUIDES.every(function (p) { return hub.indexOf('href="' + p.slug + '"') !== -1; }));
ok("hub JSON-LD has a CollectionPage", hub.indexOf('"CollectionPage"') !== -1);
ok("hub JSON-LD has an ItemList of all of them", hub.indexOf('"numberOfItems": ' + GUIDES.length) !== -1);
ok("hub has the 176-tool button", hub.indexOf('href="https://autocatsol.com/"') !== -1);
ok("hub links the scans and the comparisons",
  hub.indexOf('href="/scan/"') !== -1 && hub.indexOf('href="/compare/"') !== -1);
ok("hub carries one A-ADS sponsor row",
  count(hub, 'data-sponsor="aads-2464504"') === 1 && count(hub, 'id="aads-unit-2464504"') === 1,
  [count(hub, 'data-sponsor="aads-2464504"'), count(hub, 'id="aads-unit-2464504"')]);

/* ---------- the research library links the cluster ---------- */
var lib = fs.readFileSync(path.join(ROOT, "guides.html"), "utf8");
ok("guides.html links all " + GUIDES.length + " long-tail guides",
  GUIDES.every(function (p) { return lib.indexOf('href="guides/' + p.slug + '"') !== -1; }));
ok("guides.html links the guide hub", lib.indexOf('href="guides/"') !== -1);

/* ---------- the stylesheet ---------- */
var css = fs.readFileSync(path.join(G, "guides.css"), "utf8");
ok("guides.css styles the guide hero", css.indexOf(".g-hero") !== -1);
ok("guides.css anchors the step targets", css.indexOf(".steps li[id]") !== -1);
ok("guides.css styles the sponsor row",
  css.indexOf(".acsp-row") !== -1 && css.indexOf(".acsp-slot iframe") !== -1);

/* ---------- sitemap ---------- */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap lists the hub", sm.indexOf("<loc>https://autocatsol.com/guides/</loc>") !== -1);
GUIDES.forEach(function (p) {
  ok("sitemap lists guides/" + p.slug + ".html",
    sm.indexOf("<loc>https://autocatsol.com/guides/" + p.slug + "</loc>") !== -1);
});
ok("sitemap lists only the /guides/ hub — the old guides.html canonicalizes to it and is not listed", sm.indexOf("<loc>https://autocatsol.com/guides</loc>") === -1 && lib.indexOf('rel="canonical" href="https://autocatsol.com/guides/"') !== -1);
ok("sitemap still lists the compare hub", sm.indexOf("<loc>https://autocatsol.com/compare/</loc>") !== -1);
ok("sitemap still lists the scan hub", sm.indexOf("<loc>https://autocatsol.com/scan/</loc>") !== -1);
ok("sitemap is well-formed enough to close", sm.trim().endsWith("</urlset>"));
ok("sitemap has one <url> per <loc>", (sm.match(/<url>/g) || []).length === (sm.match(/<loc>/g) || []).length);

/* ---------- #286: the three related scans on every scan page ---------- */
var SCAN_DATA = require("../tools/scan-tokens.data.js");
var SCAN_DATA2 = require("../tools/scan-tokens.batch2.js");
var TOKENS = SCAN_DATA.ORIGINAL.concat(SCAN_DATA.ADDED, SCAN_DATA2.ADDED2);
var scanOk = 0, scanBad = [];
TOKENS.forEach(function (t) {
  var html = fs.readFileSync(path.join(ROOT, "scan", t.slug + ".html"), "utf8");
  var block = html.indexOf("<!-- ======================= RELATED SCANS (3) ======================= -->") !== -1 &&
    html.indexOf(">Related Solana Token Scans<") !== -1 &&
    html.indexOf('class="related3"') !== -1;
  if (!block) { scanBad.push(t.slug); return; }
  var inner = html.split('aria-label="Related Solana token scans"')[1] || "";
  inner = inner.slice(0, inner.indexOf("</section>"));
  /* 2026-12-18: the related row links the canonical /scan/<slug> */
  var links = (inner.match(/href="([a-z0-9]+)"/g) || []);
  if (links.length === 3 && links.indexOf('href="' + t.slug + '"') === -1) scanOk++;
  else scanBad.push(t.slug);
});
ok("all " + TOKENS.length + " scan pages carry the Related Solana Token Scans row with 3 other tokens",
  scanOk === TOKENS.length, scanBad.slice(0, 5));
var scanCss = fs.readFileSync(path.join(ROOT, "scan", "scan.css"), "utf8");
ok("scan.css styles the three-scan row", scanCss.indexOf(".related3") !== -1);

/* ---------- both builders are reproducible ---------- */
var guidesCheck = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-guides-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-guides-pages.js --check passes", guidesCheck.status === 0,
  (guidesCheck.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 4));
var scanCheck = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-scan-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-scan-pages.js --check passes", scanCheck.status === 0,
  (scanCheck.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 4));

/* ---------- ai.html is untouched ---------- */
var aiNow = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
var aiHead = "";
try { aiHead = cp.execSync("git show HEAD:ai.html", { cwd: ROOT, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }); }
catch (e) { aiHead = null; }
ok("ai.html is byte-identical to the committed file", aiHead !== null && aiHead === aiNow,
  aiHead === null ? "git show failed" : aiHead.length + " vs " + aiNow.length);

if (failures) {
  console.error("\n" + failures + " guide-page check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll guide-page checks passed (" + GUIDES.length + " guides + hub, sponsor row, sitemap, scan related row, ai.html clean).");
