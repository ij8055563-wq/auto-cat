#!/usr/bin/env node
/* =====================================================================
   Tests for the /glossary/ cluster (60 terms + hub) and the scan share row.

   What the brief asks for:
     1. /glossary/ hub + 60 term pages, each with a practical explanation,
        an on-chain check, AutoCat tool/guide/scan links, the four referral
        desks and the 176-tool terminal CTA, and DefinedTerm/DefinedTermSet
        structured data.
     2. /scan/ 101 token pages carry a working "Share Scan on X" and a
        "Copy Link" control, with no layout collision.
     3. sitemap.xml lists every new URL and survives a scan rebuild.
   What must not regress: ai.html stays byte-identical to the committed
   file, and no page states a holder count or a profit promise.

   Run:  node tests/glossary-pages.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var G = path.join(ROOT, "glossary");
var SITE = "https://autocatsol.com";
var failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function attr(html, re) { var m = html.match(re); return m ? m[1] : ""; }

var DATA = require("../tools/glossary-pages.data.js");
var TERMS = DATA.TERMS;

var REF = [
  ["Trojan Bot", "https://t.me/solana_trojanbot?start=r-00junjne4u5"],
  ["GMGN.AI", "https://gmgn.ai/?ref=jE7Ondch"],
  ["OKX Web3", "https://web3.okx.com/join/AUTOCAT"],
  ["Bybit", "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link"]
];

/* ---------- the data ---------- */
ok("the glossary data has exactly 60 terms", TERMS.length === 60, TERMS.length);
ok("the twenty new terms are all present", ["raydium-cpmm","meteora-dlmm","orca-whirlpool","pumpfun-king-of-the-hill","cto-community-takeover","insider-wallet","fresh-wallet","compute-units","jito-bundle","transfer-hook","metadata-update-authority","token-account-rent","price-impact","fdv-dilution","address-poisoning","blind-signing","fake-airdrop","associated-token-account","wash-trading","limit-order-vs-market"].every(function (s) { return TERMS.some(function (t) { return t.slug === s; }); }));
ok("the last twenty terms are all present", ["total-value-locked","impermanent-loss","concentrated-liquidity","liquidity-pool","cross-chain-bridge","airdrop-farming","rug-check-score","token-approval","authority-renounced","raydium-migration","dollar-cost-averaging","dex-aggregator","address-lookup-table","token-decimals","token-burn","holder-concentration","stop-loss","order-book-dex","vanity-address","program-derived-address"].every(function (s) { return TERMS.some(function (t) { return t.slug === s; }); }));
ok("the new twenty share no slug with the first forty", TERMS.slice(40).every(function (t) { return TERMS.slice(0, 40).every(function (x) { return x.slug !== t.slug; }); }));
ok("every slug is unique", new Set(TERMS.map(function (t) { return t.slug; })).size === TERMS.length);
ok("every term is unique", new Set(TERMS.map(function (t) { return t.term; })).size === TERMS.length);
ok("every term has a one-sentence definition", TERMS.every(function (t) { return t.definition.length >= 80; }));

var titles = {}, descs = {};

TERMS.forEach(function (p) {
  var file = path.join(G, p.slug + ".html");
  ok("glossary/" + p.slug + ".html exists", fs.existsSync(file), file);
  if (!fs.existsSync(file)) return;

  var html = fs.readFileSync(file, "utf8");
  var head = html.slice(0, html.indexOf("</head>") + 7);
  var url = SITE + "/glossary/" + p.slug + ".html";

  /* ---------- meta ---------- */
  var title = attr(head, /<title>([^<]+)<\/title>/);
  var desc = attr(head, /<meta name="description" content="([^"]*)"/);
  ok(p.slug + " title length is sane", title.length >= 40 && title.length <= 80, title.length);
  ok(p.slug + " has a unique title", !titles[title], title);
  titles[title] = p.slug;
  ok(p.slug + " description length is sane", desc.length >= 110 && desc.length <= 200, desc.length);
  ok(p.slug + " has a unique description", !descs[desc], desc);
  descs[desc] = p.slug;

  ok(p.slug + " canonical is its own URL", head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(p.slug + " og:url matches the canonical", head.indexOf('<meta property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(p.slug + " has an og:title and og:description",
    head.indexOf('property="og:title"') !== -1 && head.indexOf('property="og:description"') !== -1);
  ok(p.slug + " og:image is the site logo",
    head.indexOf('property="og:image" content="https://autocatsol.com/autocat_logo.png"') !== -1);
  ok(p.slug + " twitter card is summary_large_image", head.indexOf('name="twitter:card" content="summary_large_image"') !== -1);
  ok(p.slug + " robots allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);

  /* ---------- the shared design system ---------- */
  ok(p.slug + " loads the four shared stylesheets + its own",
    head.indexOf('href="../legal.css"') !== -1 &&
    head.indexOf('href="../scan/scan.css"') !== -1 &&
    head.indexOf('href="../compare/compare.css"') !== -1 &&
    head.indexOf('href="../guides/guides.css"') !== -1 &&
    head.indexOf('href="glossary.css"') !== -1);
  ok(p.slug + " carries the AdSense site code", head.indexOf("ca-pub-5516996710274122") !== -1);
  ok(p.slug + " carries the Google tag", head.indexOf("AW-1861737372") !== -1);
  ok(p.slug + " is static (no scan.js)", html.indexOf("scan.js") === -1);

  /* ---------- JSON-LD ---------- */
  var ld = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  var graph = null;
  try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok(p.slug + " JSON-LD parses", false, e.message); }
  if (graph) {
    var types = graph.map(function (n) { return n["@type"]; });
    ok(p.slug + " JSON-LD has a DefinedTerm", types.indexOf("DefinedTerm") !== -1, types);
    ok(p.slug + " JSON-LD has a WebPage", types.indexOf("WebPage") !== -1, types);
    ok(p.slug + " JSON-LD has a BreadcrumbList", types.indexOf("BreadcrumbList") !== -1, types);
    ok(p.slug + " JSON-LD has a FAQPage", types.indexOf("FAQPage") !== -1, types);
    ok(p.slug + " JSON-LD has a SoftwareApplication", types.indexOf("SoftwareApplication") !== -1, types);

    var term = graph.filter(function (n) { return n["@type"] === "DefinedTerm"; })[0];
    ok(p.slug + " DefinedTerm is the page's term", term && term.name === p.term, term && term.name);
    ok(p.slug + " DefinedTerm sits in the hub's DefinitionTermSet",
      term && term.inDefinedTermSet && term.inDefinedTermSet["@id"] === SITE + "/glossary/#set",
      term && term.inDefinedTermSet);
    ok(p.slug + " DefinedTerm description is the page definition",
      term && term.description === p.definition);

    var page = graph.filter(function (n) { return n["@type"] === "WebPage"; })[0];
    ok(p.slug + " WebPage url is its canonical", page && page.url === url, page && page.url);
    ok(p.slug + " WebPage points its mainEntity at the term", page && page.mainEntity && page.mainEntity["@id"] === url + "#term");
    ok(p.slug + " WebPage reports the file's last edit", page && page.dateModified === DATA.MODIFIED, page && page.dateModified);
    ok(p.slug + " WebPage keeps its publication date", page && page.datePublished === DATA.TODAY, page && page.datePublished);

    var faq = graph.filter(function (n) { return n["@type"] === "FAQPage"; })[0];
    ok(p.slug + " FAQPage carries four questions", faq && faq.mainEntity.length === 4, faq && faq.mainEntity.length);
    ok(p.slug + " every FAQ answer is a paragraph", faq && faq.mainEntity.every(function (q) {
      return q.acceptedAnswer && q.acceptedAnswer.text.length > 120;
    }));

    var app = graph.filter(function (n) { return n["@type"] === "SoftwareApplication"; })[0];
    ok(p.slug + " SoftwareApplication is free", app && app.offers && app.offers.price === "0");
    ok(p.slug + " SoftwareApplication names the 176 tools", app && /176/.test(app.name), app && app.name);
  }

  /* ---------- the brief's hard requirements ---------- */
  REF.forEach(function (r) {
    ok(p.slug + " carries " + r[0] + " twice (card + footer chip)",
      count(html, 'href="' + r[1] + '"') === 2, count(html, 'href="' + r[1] + '"'));
    ok(p.slug + " opens " + r[0] + " safely",
      html.indexOf('href="' + r[1] + '" target="_blank" rel="sponsored noopener noreferrer"') !== -1);
  });
  ok(p.slug + " has the 176-tool ($0) terminal CTA",
    html.indexOf('href="https://autocatsol.com/"') !== -1 && /176-tool terminal \(\$0\)/.test(html));
  ok(p.slug + " has one referral card and one footer row",
    count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);
  ok(p.slug + " links the free terminal, scans, guides and comparisons",
    html.indexOf('href="/scan/"') !== -1 && html.indexOf('href="/guides/"') !== -1 &&
    html.indexOf('href="/compare/"') !== -1);

  /* ---------- copy that must not appear ---------- */
  var text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
  ok(p.slug + " states no holder count", !/\b\d[\d,.]{2,}\s*(holders|holder wallets)\b/i.test(text));
  ok(p.slug + " makes no profit promise",
    !/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i.test(text));
  ok(p.slug + " is marked as not financial advice", html.indexOf("Not financial advice") !== -1);
  /* the visible check date is one string, and it is the current one: a page
     that still says an older day is a stale freshness claim, which is worse
     than no date at all. */
  var dated = (html.match(/\b\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December) 20\d\d\b/g) || [])
    .filter(function (d) { return d !== DATA.LAST_CHECKED; });
  ok(p.slug + " carries the current check date and no other",
    html.indexOf(DATA.LAST_CHECKED) !== -1 && dated.length === 0, dated.slice(0, 3));

  /* ---------- crawlable body ---------- */
  var words = text.split(/\s+/).filter(Boolean).length;
  ok(p.slug + " page has a substantial body", words > 1200, words);
  ok(p.slug + " renders its four FAQ entries", count(html, 'class="qa"') === 4, count(html, 'class="qa"'));
  ok(p.slug + " renders the check as a four-step list",
    count(html, '<li id="step-') === 4, count(html, '<li id="step-'));
  ok(p.slug + " shows the definition card", html.indexOf('class="gl-def"') !== -1);
  ok(p.slug + " links the other 59 terms",
    TERMS.filter(function (x) { return x.slug !== p.slug; })
      .every(function (x) { return html.indexOf('href="' + x.slug + '.html"') !== -1; }));
  ok(p.slug + " links its three related terms in the hero row",
    p.related.every(function (s) { return html.indexOf('href="' + s + '.html"') !== -1; }));
  ok(p.slug + " links the glossary hub", html.indexOf('href="/glossary/"') !== -1);
  ok(p.slug + " is linked from the home page footer",
    fs.readFileSync(path.join(ROOT, "index.html"), "utf8").indexOf('href="glossary/' + p.slug + '.html"') !== -1 ||
    fs.readFileSync(path.join(ROOT, "index.html"), "utf8").indexOf('href="glossary/"') !== -1);
});

/* ---------- the hub ---------- */
var hubPath = path.join(G, "index.html");
ok("glossary/index.html exists", fs.existsSync(hubPath));
var hub = fs.readFileSync(hubPath, "utf8");
ok("hub canonical is /glossary/", hub.indexOf('<link rel="canonical" href="https://autocatsol.com/glossary/">') !== -1);
/* the cards link the canonical URL (2026-12-17, playbook "next ten" #6) */
ok("hub lists all 60 terms", TERMS.every(function (p) { return hub.indexOf('href="' + p.slug + '"') !== -1; }));
ok("hub JSON-LD has a CollectionPage", hub.indexOf('"CollectionPage"') !== -1);
ok("hub JSON-LD has a DefinedTermSet", hub.indexOf('"DefinedTermSet"') !== -1);
ok("hub JSON-LD has an ItemList of 60", hub.indexOf('"numberOfItems": 60') !== -1);
ok("hub JSON-LD is one parseable graph", (function () {
  try {
    var g = JSON.parse(attr(hub, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/))["@graph"];
    var set = g.filter(function (n) { return n["@type"] === "DefinedTermSet"; })[0];
    return !!set && set.hasDefinedTerm.length === 60 && set.hasDefinedTerm.every(function (d) { return d.url && d.name; });
  } catch (e) { return false; }
})());
ok("hub has the 176-tool button", hub.indexOf('href="https://autocatsol.com/"') !== -1);
ok("hub links scans, guides and comparisons",
  hub.indexOf('href="/scan/"') !== -1 && hub.indexOf('href="/guides/"') !== -1 && hub.indexOf('href="/compare/"') !== -1);
ok("hub groups the terms by subject", hub.indexOf('class="gl-groups"') !== -1 && count(hub, 'class="gl-group"') === 5);

/* ---------- the stylesheet ---------- */
var css = fs.readFileSync(path.join(G, "glossary.css"), "utf8");
ok("glossary.css styles the definition card", css.indexOf(".gl-def") !== -1);
ok("glossary.css styles the A–Z chips", css.indexOf(".gl-chips") !== -1);
ok("glossary.css keeps the step anchors visible", css.indexOf(".steps li[id]") !== -1);

/* ---------- sitemap ---------- */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap lists the glossary hub", sm.indexOf("<loc>https://autocatsol.com/glossary/</loc>") !== -1);
TERMS.forEach(function (p) {
  ok("sitemap lists glossary/" + p.slug + ".html",
    sm.indexOf("<loc>https://autocatsol.com/glossary/" + p.slug + "</loc>") !== -1);
});
ok("sitemap still lists the guides and scans",
  sm.indexOf("<loc>https://autocatsol.com/guides/</loc>") !== -1 &&
  sm.indexOf("<loc>https://autocatsol.com/scan/</loc>") !== -1);
ok("sitemap is closed properly", sm.trim().endsWith("</urlset>"));
ok("sitemap has one <url> per <loc>", (sm.match(/<url>/g) || []).length === (sm.match(/<loc>/g) || []).length);

/* ---------- the library pages link the glossary ---------- */
var lib = fs.readFileSync(path.join(ROOT, "guides.html"), "utf8");
ok("guides.html links the glossary hub", lib.indexOf('href="glossary/"') !== -1);
ok("guides.html links six glossary terms", count(lib, 'href="glossary/') >= 6, count(lib, 'href="glossary/'));
var guidesHub = fs.readFileSync(path.join(ROOT, "guides", "index.html"), "utf8");
ok("the guides hub links the glossary hub", guidesHub.indexOf('href="/glossary/"') !== -1);
ok("the guides hub links all 60 terms",
  TERMS.every(function (p) { return guidesHub.indexOf('href="/glossary/' + p.slug + '"') !== -1; }));
ok("the guides pages carry a Glossary nav link",
  fs.readFileSync(path.join(ROOT, "guides", "how-to-spot-solana-bundler.html"), "utf8")
    .indexOf('<a href="/glossary/">Glossary</a>') !== -1);

/* ---------- task 2: the scan share row ---------- */
var SCAN_DATA = require("../tools/scan-tokens.data.js");
var SCAN_DATA2 = require("../tools/scan-tokens.batch2.js");
var SCAN_DATA3 = require("../tools/scan-tokens.batch3.js");
var TOKENS = SCAN_DATA.ORIGINAL.concat(SCAN_DATA.ADDED, SCAN_DATA2.ADDED2, SCAN_DATA3.ADDED3);
ok("there are 101 token pages", TOKENS.length === 101, TOKENS.length);

var shareBad = [], copyBad = [], orderBad = [];
TOKENS.forEach(function (t) {
  var file = path.join(ROOT, "scan", t.slug + ".html");
  var html = fs.readFileSync(file, "utf8");
  var url = SITE + "/scan/" + t.slug + ".html";
  if (count(html, 'class="scan-share"') !== 1) { shareBad.push(t.slug); return; }
  var block = html.split('class="scan-share"')[1] || "";
  block = block.slice(0, block.indexOf('<p class="ss-note"') + 400);
  var brand = '<a class="ss-btn ss-x" data-share-x href="https://twitter.com/intent/tweet?text=';
  var link = 'target="_blank" rel="noopener noreferrer">';
  if (block.indexOf(brand) === -1 || block.indexOf(link) === -1) { shareBad.push(t.slug + ": x"); }
  if (count(html, "Share Scan on X") !== 1) { shareBad.push(t.slug + ": label"); }
  if (block.indexOf('data-copy-link') === -1 || count(html, "Copy Link") !== 1) { copyBad.push(t.slug); }
  if (html.indexOf('data-copy-text="' + t.sym) === -1) { copyBad.push(t.slug + ": text"); }
  if (html.indexOf("https://autocatsol.com/scan/" + t.slug + ".html") === -1) { copyBad.push(t.slug + ": url"); }
  if (block.indexOf('role="status"') === -1 || block.indexOf('aria-live="polite"') === -1) { copyBad.push(t.slug + ": status"); }
  /* the row sits under the live panel and above the risk table */
  var live = html.indexOf("LIVE MARKET PANEL");
  var share = html.indexOf("SHARE THIS SCAN");
  var risk = html.indexOf("RISK SUMMARY");
  if (!(live !== -1 && live < share && share < risk)) orderBad.push(t.slug);
});
ok("all 101 scan pages carry exactly one Share Scan on X link", shareBad.length === 0, shareBad.slice(0, 5));
ok("all 101 scan pages carry a Copy Link control with the summary and URL", copyBad.length === 0, copyBad.slice(0, 5));
ok("the share row sits between the live panel and the risk table on all 101", orderBad.length === 0, orderBad.slice(0, 5));

/* the intent href must be a valid, encoded URL, and must not claim a direction */
var sample = fs.readFileSync(path.join(ROOT, "scan", "bonk.html"), "utf8");
var intent = attr(sample, /data-share-x href="([^"]+)"/);
ok("the X intent is a twitter intent URL", intent.indexOf("https://twitter.com/intent/tweet?text=") === 0, intent.slice(0, 40));
ok("the X intent is percent-encoded with no raw ampersand", intent.indexOf("&amp;") === -1 && intent.indexOf(" ") === -1);
ok("the X intent decodes to the page URL", (function () {
  try { return decodeURIComponent(intent.split("?text=")[1]).indexOf("https://autocatsol.com/scan/bonk.html") !== -1; }
  catch (e) { return false; }
})());
ok("the share text makes no price promise",
  !/(to the moon|guaranteed|100x|will pump|next 100)/i.test(decodeURIComponent(intent)));

/* the shared script and stylesheet behind the buttons */
var js = fs.readFileSync(path.join(ROOT, "scan", "scan.js"), "utf8");
ok("scan.js defines initShare", js.indexOf("function initShare") !== -1);
ok("scan.js copies with a clipboard fallback", js.indexOf("navigator.clipboard.writeText") !== -1 &&
  js.indexOf("document.execCommand(\"copy\")") !== -1);
ok("scan.js refreshes the share text with the live price", js.indexOf("onMarket = paint") !== -1 &&
  js.indexOf("if (onMarket) onMarket(") !== -1);
ok("scan.js builds the text from the canonical URL", js.indexOf("link[rel=\"canonical\"]") !== -1);
var scanCss = fs.readFileSync(path.join(ROOT, "scan", "scan.css"), "utf8");
ok("scan.css styles the share row", scanCss.indexOf(".scan-share") !== -1 &&
  scanCss.indexOf(".scan-share .ss-btn") !== -1);
ok("the share row wraps instead of overlapping", /\.scan-share\{[^}]*flex-wrap:wrap/.test(scanCss) &&
  /\.scan-share \.ss-row\{[^}]*flex-wrap:wrap/.test(scanCss));
var shareRule = (scanCss.match(/\.scan-share\{[^}]*\}/) || [""])[0];
var rowRule = (scanCss.match(/\.scan-share \.ss-row\{[^}]*\}/) || [""])[0];
ok("the share row and its button row have no fixed width",
  shareRule.length > 0 && rowRule.length > 0 &&
  !/width:\s*\d+px/.test(shareRule) && !/width:\s*\d+px/.test(rowRule));

/* ---------- all three builders are reproducible ---------- */
[["build-glossary-pages.js", "glossary"], ["build-guides-pages.js", "guides"], ["build-scan-pages.js", "scan"]].forEach(function (b) {
  var r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b[0]), "--check"], { cwd: ROOT, encoding: "utf8" });
  ok("tools/" + b[0] + " --check passes", r.status === 0,
    (r.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 4));
});

/* ---------- ai.html is untouched ---------- */
var aiNow = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
var aiHead = "";
try { aiHead = cp.execSync("git show HEAD:ai.html", { cwd: ROOT, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }); }
catch (e) { aiHead = null; }
ok("ai.html is byte-identical to the committed file", aiHead !== null && aiHead === aiNow,
  aiHead === null ? "git show failed" : aiHead.length + " vs " + aiNow.length);

if (failures) {
  console.error("\n" + failures + " glossary/share check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll glossary and share checks passed (" + TERMS.length + " terms + hub, 101 scan share rows, sitemap, ai.html clean).");
