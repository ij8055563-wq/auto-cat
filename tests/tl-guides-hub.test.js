#!/usr/bin/env node
/* =====================================================================
   The Filipino guide cluster — /tl/guides/.

   Playbook 146 asks for two pages in the Philippine market: "libreng
   solana token check" and "paano i-check ang rugpull", plus the door to
   them. The Philippines is the fifth mixed market in the plan — a search
   there mixes Tagalog and English, so an English page answers the second
   half of a query and misses the first. The same door now holds five
   pages: the two above plus the mint authority, the bundle at launch and
   LP burned or locked, each an hreflang twin of a page another market
   already carries.

   This test holds the cluster down:

     1. The hub head: lang="tl", self canonical, index,follow, og:url and
        og:locale tl_PH, hreflang to the English hub as x-default and to
        itself, the shared stylesheets, GA4 exactly once, AdSense.
     2. Eight cards, each pointing at a Filipino guide that exists on disk
        and in sitemap.xml, with CollectionPage + ItemList of 8 +
        BreadcrumbList + Organization agreeing with them.
     3. The two queries of playbook 146 each land on a page in the
        cluster (token check, rug pull), and the three added topics each
        have a page of their own.
     4. The five pages carry the same head rules as the other markets.
     5. The shared footer line in Filipino, and a localized
        not-financial-advice box.
     6. sitemap.xml lists /tl/guides/ once and the row survives a scan
        rebuild (written by tools/build-scan-pages.js from INTL_DATA.HUBS).
     7. No profit promise, no holder count, no token pitch.

   Run:  node tests/tl-guides-hub.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc } = require("./helpers/lastmod.js");
const REL = "tl/guides/index.html";
const PAGE = path.join(ROOT, REL);
const SITE = "https://autocatsol.com";
const URL_SELF = SITE + "/tl/guides/";
const GA4 = "G-HHENTPNWC8";

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function textOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

ok(REL + " exists", fs.existsSync(PAGE), PAGE);
if (!fs.existsSync(PAGE)) process.exit(1);
const html = fs.readFileSync(PAGE, "utf8");
const head = html.slice(0, html.indexOf("</head>") + 7);
const body = textOf(html);

/* ---------- 1. the head ---------- */
ok("the page declares Filipino", head.indexOf('<html lang="tl">') !== -1);
const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
const desc = (head.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";
ok("the title names the Filipino guides", /gabay/i.test(title) && /Solana/.test(title), title);
ok("the title is a sane length", title.length >= 15 && title.length <= 80, title.length);
ok("the description is a sane length", desc.length >= 40 && desc.length <= 220, desc.length);
ok("the description names both checks",
  /token check/i.test(desc) && /rugpull/i.test(desc), desc.slice(0, 70));
ok("the page is self-canonical", head.indexOf('<link rel="canonical" href="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("the page allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
ok("og:url is the hub itself", head.indexOf('property="og:url" content="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("og:locale is tl_PH", head.indexOf('property="og:locale" content="tl_PH">') !== -1);
ok("x-default points at the English hub", head.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + '/guides/">') !== -1);
ok("en points at the English hub", head.indexOf('<link rel="alternate" hreflang="en" href="' + SITE + '/guides/">') !== -1);
ok("tl hreflang points at itself", head.indexOf('<link rel="alternate" hreflang="tl" href="' + URL_SELF + '">') !== -1);
ok("the shared guide stylesheets are loaded",
  head.indexOf('href="../../legal.css"') !== -1 && head.indexOf('href="../../scan/scan.css"') !== -1 &&
  head.indexOf('href="../../compare/compare.css"') !== -1 && head.indexOf('href="../../guides/guides.css"') !== -1);
ok("the GA4 measurement id is on the page", head.indexOf(GA4) !== -1);
ok("GA4 is configured exactly once", count(html, "gtag('config', '" + GA4 + "')") === 1);
ok("the AdSense site code is on the page", head.indexOf("ca-pub-5516996710274122") !== -1);
ok("it has one ft card and one footer row",
  count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);

/* ---------- 2. the eight cards ---------- */
const GUIDES = ["solana-token-check-before-buying", "solana-rugpull-check",
  "what-is-mint-authority", "solana-bundle-wallet-check", "solana-lp-burn-vs-lock-check",
  "solana-honeypot-check", "solana-wallet-drainer-signatures",
  "read-solana-token-holder-distribution"];
const cards = Array.from(html.matchAll(/<a class="hub-card" href="([^"]+)">([\s\S]*?)<\/a>/g));
ok("the hub carries eight cards", cards.length === 8, cards.length);
const cardHrefs = cards.map(c => c[1]);
ok("every card points at a Filipino guide",
  cardHrefs.every(h => GUIDES.some(s => h === "/tl/guides/" + s + ".html")), cardHrefs);
GUIDES.forEach(s => {
  ok("a card opens /tl/guides/" + s + ".html", cardHrefs.indexOf("/tl/guides/" + s + ".html") !== -1, cardHrefs);
  ok("the guide file exists on disk", fs.existsSync(path.join(ROOT, "tl", "guides", s + ".html")));
  ok("the guide is listed in sitemap.xml",
    fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").indexOf("<loc>" + SITE + "/tl/guides/" + s + "</loc>") !== -1);
});
ok("no card is printed twice", new Set(cardHrefs).size === cardHrefs.length, cardHrefs.length - new Set(cardHrefs).size);
ok("every card has a title, a description and a link line",
  cards.every(c => /<b>[^<]{10,}<\/b>/.test(c[2]) && /<p>[^<]{40,}<\/p>/.test(c[2]) && /class="go"/.test(c[2])));

/* ---------- the collection data ---------- */
const ld = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || "";
let graph = null;
try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok("the JSON-LD parses", false, e.message); }
if (graph) {
  ok("the JSON-LD parses with at least four nodes", Array.isArray(graph) && graph.length >= 4, graph.length);
  const types = graph.map(n => n["@type"]);
  ["CollectionPage", "ItemList", "BreadcrumbList", "Organization"].forEach(t =>
    ok("the JSON-LD carries a " + t, types.indexOf(t) !== -1, types));
  const page = graph.filter(n => n["@type"] === "CollectionPage")[0];
  ok("CollectionPage points at the canonical", page && page.url === URL_SELF, page && page.url);
  ok("CollectionPage declares inLanguage tl", page && page.inLanguage === "tl", page && page.inLanguage);
  const list = graph.filter(n => n["@type"] === "ItemList")[0];
  ok("the ItemList lists the eight guides", list && list.numberOfItems === 8 && list.itemListElement.length === 8,
    list && list.itemListElement && list.itemListElement.length);
  ok("the ItemList holds the same URLs as the cards",
    list && list.itemListElement.map(i => i.url).sort().join(",") === GUIDES.map(s => URL_SELF + s + ".html").sort().join(","),
    list && list.itemListElement.map(i => i.url));
}
ok("the page links the English hub", html.indexOf('href="/guides/"') !== -1);
ok("the page links the token scans", html.indexOf('href="/scan/"') !== -1);
ok("the page links the glossary", html.indexOf('href="/glossary/"') !== -1);
ok("the page links the comparisons", html.indexOf('href="/compare/"') !== -1);

/* ---------- 3. playbook 146's two queries each land on a page ---------- */
const data = require("../tools/guides-intl.data.js");
const tlGuides = data.GUIDES_INTL.filter(g => g.lang === "tl");
ok("the cluster carries eight Filipino guides", tlGuides.length === 8, tlGuides.length);
ok("Filipino is a declared language of the cluster", data.LANGS.indexOf("tl") !== -1, data.LANGS);
ok("the data has Filipino interface strings", !!data.UI.tl && data.UI.tl.locale === "tl_PH", data.UI.tl && data.UI.tl.locale);
function tlPageFor(slug) { return fs.readFileSync(path.join(ROOT, "tl", "guides", slug + ".html"), "utf8"); }
const t = tlPageFor("solana-token-check-before-buying");
ok("the token-check page targets 'libreng solana token check'",
  /<title>[^<]*token check/i.test(t) && /name="keywords" content="[^"]*libreng solana token check/.test(t));
const r = tlPageFor("solana-rugpull-check");
ok("the rug pull page targets 'paano i-check ang rugpull'",
  /<title>[^<]*rugpull/i.test(r) && /name="keywords" content="[^"]*paano i-check ang rugpull/.test(r));
const m = tlPageFor("what-is-mint-authority");
ok("the mint authority page targets 'ano ang mint authority'",
  /<title>[^<]*mint authority/i.test(m) && /name="keywords" content="[^"]*ano ang mint authority/.test(m));
const b = tlPageFor("solana-bundle-wallet-check");
ok("the bundle page targets 'paano tingnan ang bundle'",
  /<title>[^<]*bundle/i.test(b) && /name="keywords" content="[^"]*bundle wallet check/.test(b));
const lp = tlPageFor("solana-lp-burn-vs-lock-check");
ok("the LP page targets 'lp burn vs lp lock'",
  /<title>[^<]*lp burn vs lp lock/i.test(lp) && /name="keywords" content="[^"]*lp burn vs lp lock/.test(lp));

/* ---------- 4. the five pages carry the head rules ---------- */
GUIDES.forEach(slug => {
  const page = tlPageFor(slug);
  const h = page.slice(0, page.indexOf("</head>") + 7);
  const url = (SITE + "/tl/guides/" + slug + ".html").replace(/\.html$/, "");
  ok(slug + ": lang is tl", h.indexOf('<html lang="tl">') !== -1);
  ok(slug + ": self canonical", h.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(slug + ": og:locale tl_PH", h.indexOf('property="og:locale" content="tl_PH">') !== -1);
  ok(slug + ": og:url is itself", h.indexOf('property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
  const enPath = data.TOPIC_EN[slug];
  ok(slug + ": x-default names its English twin, or nothing when there is none",
    enPath ? h.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + enPath.replace(/\.html$/, "") + '">') !== -1
      : h.indexOf('hreflang="x-default"') === -1);
  ok(slug + ": tl alternate to itself", h.indexOf('<link rel="alternate" hreflang="tl" href="' + url + '">') !== -1);
  ok(slug + ": GA4 exactly once", count(page, "gtag('config', '" + GA4 + "')") === 1);
  ok(slug + ": AdSense present", h.indexOf("ca-pub-5516996710274122") !== -1);
  ok(slug + ": published 2026-12-10", page.indexOf('"2026-12-10"') !== -1);
  ok(slug + ": carries HowTo and FAQPage",
    page.indexOf('"@type": "HowTo"') !== -1 && page.indexOf('"@type": "FAQPage"') !== -1);
  ok(slug + ": refers to its brother and the English hub",
    page.indexOf('href="/tl/guides/') !== -1 && page.indexOf('href="/guides/"') !== -1);
});
const rug = tlPageFor("solana-rugpull-check");
const checker = tlPageFor("solana-token-check-before-buying");
ok("the rug pull page declares the other eleven languages",
  ["ko-KR", "ja-JP", "zh-Hans", "fr", "es", "de", "pt-BR", "vi", "tr", "id", "hi"].every(l => rug.indexOf('hreflang="' + l + '"') !== -1));
ok("the pre-buy page carries the Indonesian twin as an alternate",
  checker.indexOf('hreflang="id" href="' + SITE + '/id/guides/solana-token-check-before-buying"') !== -1);

/* ---------- 5. the shared footer line, in Filipino ---------- */
const { TARGETS, LABELS } = require("../tools/footer-more.js");
const line = (html.match(/<p class="ft-more">[\s\S]*?<\/p>/) || [""])[0];
ok("the hub carries the ft-more line", line.length > 0);
ok("exactly one ft-more line", count(html, 'class="ft-more"') === 1, count(html, 'class="ft-more"'));
ok("the line is in Filipino", line.indexOf(LABELS.tl.lead) !== -1, LABELS.tl.lead);
ok("the line links all seven doors", TARGETS.every(x => line.indexOf('href="' + x[0] + '"') !== -1),
  TARGETS.filter(x => line.indexOf('href="' + x[0] + '"') === -1).map(x => x[0]));
ok("the line sits inside the footer",
  html.slice(html.indexOf('<footer class="lg-foot">')).indexOf(line) !== -1);
ok("the footer links the privacy page", html.indexOf('href="/privacy.html"') !== -1);
ok("a localized not-financial-advice box",
  html.indexOf('class="disclaimer-box"') !== -1 && /hindi ito payo sa pamumuhunan/i.test(body));

/* ---------- 6. the sitemap ---------- */
const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap.xml lists /tl/guides/ once", count(xml, "<loc>" + URL_SELF + "</loc>") === 1, count(xml, "<loc>" + URL_SELF + "</loc>"));
/* 2026-12-17: lastmod is the page's own last commit date (see
   tests/helpers/lastmod.js), for the hub and for its guides. */
ok("the hub row is the door to its cluster (priority 0.9)",
  new RegExp("<loc>" + URL_SELF + "</loc>\\s*<lastmod>" + lastmodForLoc(URL_SELF) + "</lastmod>\\s*<changefreq>monthly</changefreq>\\s*<priority>0.9</priority>").test(xml));
ok("both guide rows carry their own page's date",
  GUIDES.every(s => new RegExp("<loc>" + URL_SELF + s + "</loc>\\s*<lastmod>" + lastmodForLoc(URL_SELF + s) + "</lastmod>").test(xml)));
ok("INTL_DATA.HUBS names the Filipino hub", (data.HUBS || []).some(h => h.lang === "tl"), data.HUBS);
const scanBuild = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder writes the hub row from the data", scanBuild.indexOf("INTL_DATA.HUBS") !== -1);

/* ---------- the English side reaches the cluster ---------- */
const enHub = fs.readFileSync(path.join(ROOT, "guides", "index.html"), "utf8");
/* the English hub cards the canonical URL (2026-12-17, playbook "next ten" #6) */
GUIDES.forEach(s => ok("the English hub cards " + s,
  enHub.indexOf('href="/tl/guides/' + s + '"') !== -1));
ok("the English hub links the Filipino door", enHub.indexOf('href="/tl/guides/"') !== -1);
ok("the English hub names the twelve languages", /twelve other languages/.test(enHub));
const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok("the home footer carries the Filipino chip",
  home.indexOf('href="tl/guides/solana-rugpull-check.html" hreflang="tl" lang="tl"') !== -1);
const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
ok("llms.txt stays under 24 KB", Buffer.byteLength(llms, "utf8") < 24576, Buffer.byteLength(llms, "utf8"));
ok("llms.txt names the Filipino hub", llms.indexOf("https://autocatsol.com/tl/guides/") !== -1);
ok("llms.txt counts twelve languages", /twelve languages/.test(llms));

/* ---------- 7. copy that must not appear ---------- */
ok("no profit promise", !/(guaranteed (profit|returns?)|risk[- ]free profit|get rich|100x|garantiya.{0,20}(tubo|kita)|sigurong tubo)/i.test(body));
ok("no holder count", !/\b\d[\d,.]{2,}\s*(holders?|holder wallets|may hawak)\b/i.test(body));
ok("no token pitch", !/\$AUTOCAT\s*(price|presyo|halaga)/i.test(body) && !/bumili ng \$AUTOCAT/i.test(body));
ok("the page has a substantial body", body.length > 1500, body.length);

/* ---------- the builders still reproduce ---------- */
[["build-scan-pages.js"], ["build-guides-intl.js"], ["build-guides-pages.js"]].forEach(b => {
  const res = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b[0]), "--check"], { cwd: ROOT, encoding: "utf8" });
  ok("tools/" + b[0] + " --check passes", res.status === 0,
    (res.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 3));
});

if (failures) {
  console.error("\n" + failures + " Filipino-cluster check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Filipino-cluster checks passed (eight cards, one sitemap row, the two queries of 146 plus the six added topics).");
