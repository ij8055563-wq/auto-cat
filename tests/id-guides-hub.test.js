#!/usr/bin/env node
/* =====================================================================
   The Indonesian guide cluster — /id/guides/.

   Playbook 143 asks for three Indonesian guides on "cek token solana",
   "cara cek rugpull" and "apa itu mint authority", plus a door to them.
   Two of the three queries had no page: the rug pull guide has been live
   since batch 2, but the eight-step pre-buy check and the mint authority
   explainer did not exist in any language. They are written now, in the
   same English-slug convention every market uses, and /id/guides/ — the
   one URL a reader or a crawler shortens to — answers with a hub for all
   five Indonesian guides.

   This test holds the cluster down:

     1. The hub head: lang="id", self canonical, index,follow, og:url and
        og:locale id_ID, hreflang to the English hub as x-default and to
        itself, the shared stylesheets, GA4 exactly once, AdSense.
     2. Five cards, each pointing at an Indonesian guide that exists on
        disk and in sitemap.xml, with CollectionPage + ItemList of 5 +
        BreadcrumbList + Organization agreeing with them.
     3. The three queries of playbook 143 each land on a page in the
        cluster (rug pull, token check, mint authority).
     4. The two new pages carry the same head rules as the older guides.
     5. The shared footer line in Indonesian, and a localized
        not-financial-advice box.
     6. sitemap.xml lists /id/guides/ once and the row survives a scan
        rebuild (written by tools/build-scan-pages.js from INTL_DATA.HUBS).
     7. No profit promise, no holder count, no token pitch.

   Run:  node tests/id-guides-hub.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc } = require("./helpers/lastmod.js");
const REL = "id/guides/index.html";
const PAGE = path.join(ROOT, REL);
const SITE = "https://autocatsol.com";
const URL_SELF = SITE + "/id/guides/";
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
ok("the page declares Indonesian", head.indexOf('<html lang="id">') !== -1);
const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
const desc = (head.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";
ok("the title names Indonesian guides", /Panduan/.test(title) && /Solana/.test(title), title);
ok("the title is a sane length", title.length >= 15 && title.length <= 80, title.length);
ok("the description is a sane length", desc.length >= 40 && desc.length <= 220, desc.length);
ok("the description names the three checks",
  /cek token/i.test(desc) && /rug pull/i.test(desc) && /mint authority/i.test(desc), desc.slice(0, 70));
ok("the page is self-canonical", head.indexOf('<link rel="canonical" href="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("the page allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
ok("og:url is the hub itself", head.indexOf('property="og:url" content="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("og:locale is id_ID", head.indexOf('property="og:locale" content="id_ID">') !== -1);
ok("x-default points at the English hub", head.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + '/guides/">') !== -1);
ok("id hreflang points at itself", head.indexOf('<link rel="alternate" hreflang="id" href="' + URL_SELF + '">') !== -1);
ok("the shared guide stylesheets are loaded",
  head.indexOf('href="../../legal.css"') !== -1 && head.indexOf('href="../../scan/scan.css"') !== -1 &&
  head.indexOf('href="../../compare/compare.css"') !== -1 && head.indexOf('href="../../guides/guides.css"') !== -1);
ok("the GA4 measurement id is on the page", head.indexOf(GA4) !== -1);
ok("GA4 is configured exactly once", count(html, "gtag('config', '" + GA4 + "')") === 1);
ok("the AdSense site code is on the page", head.indexOf("ca-pub-5516996710274122") !== -1);
ok("it has one ft card and one footer row",
  count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);

/* ---------- 2. the eight cards ---------- */
const GUIDES = [
  "solana-token-check-before-buying",
  "solana-rugpull-check",
  "solana-bundle-wallet-check",
  "read-solana-token-holder-distribution",
  "what-is-mint-authority",
  "solana-honeypot-check",
  "solana-lp-burn-vs-lock-check",
  "solana-wallet-drainer-signatures"
];
const cards = Array.from(html.matchAll(/<a class="hub-card" href="([^"]+)">([\s\S]*?)<\/a>/g));
ok("the hub carries eight cards", cards.length === 8, cards.length);
const cardHrefs = cards.map(c => c[1]);
ok("every card points at an Indonesian guide",
  cardHrefs.every(h => GUIDES.some(s => h === "/id/guides/" + s + ".html")), cardHrefs);
GUIDES.forEach(s => {
  ok("a card opens /id/guides/" + s + ".html", cardHrefs.indexOf("/id/guides/" + s + ".html") !== -1, cardHrefs);
  ok("the guide file exists on disk", fs.existsSync(path.join(ROOT, "id", "guides", s + ".html")));
  ok("the guide is listed in sitemap.xml",
    fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").indexOf("<loc>" + SITE + "/id/guides/" + s + "</loc>") !== -1);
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
  ok("CollectionPage declares inLanguage id", page && page.inLanguage === "id", page && page.inLanguage);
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

/* ---------- 3. playbook 143's three queries each land on a page ---------- */
const data = require("../tools/guides-intl.data.js");
const idGuides = data.GUIDES_INTL.filter(g => g.lang === "id");
ok("the cluster carries at least eight Indonesian guides", idGuides.length >= 8, idGuides.length);
function idPageFor(slug) { return fs.readFileSync(path.join(ROOT, "id", "guides", slug + ".html"), "utf8"); }
const t = idPageFor("solana-token-check-before-buying");
ok("the token-check page targets 'cek token solana'",
  /<title>[^<]*Cek Token Solana/i.test(t) && /name="keywords" content="[^"]*cek token solana/.test(t));
const m = idPageFor("what-is-mint-authority");
ok("the mint-authority page targets 'apa itu mint authority'",
  /<title>[^<]*Apa Itu Mint Authority/i.test(m) && /name="keywords" content="[^"]*apa itu mint authority/.test(m));
const r = idPageFor("solana-rugpull-check");
ok("the rug pull page already answers 'cara cek rugpull'",
  /rug pull/i.test((r.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "") && /cek rug pull/i.test(r));

/* ---------- 4. the two new pages carry the head rules ---------- */
[["solana-token-check-before-buying", "2026-12-10"], ["what-is-mint-authority", "2026-12-10"]].forEach(([slug, date]) => {
  const page = idPageFor(slug);
  const h = page.slice(0, page.indexOf("</head>") + 7);
  const url = (SITE + "/id/guides/" + slug + ".html").replace(/\.html$/, "");
  ok(slug + ": lang is id", h.indexOf('<html lang="id">') !== -1);
  ok(slug + ": self canonical", h.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(slug + ": og:locale id_ID", h.indexOf('property="og:locale" content="id_ID">') !== -1);
  ok(slug + ": og:url is itself", h.indexOf('property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
  const enPath = data.TOPIC_EN[slug];
  ok(slug + ": x-default names its English twin, or nothing when there is none",
    enPath ? h.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + enPath.replace(/\.html$/, "") + '">') !== -1
      : h.indexOf('hreflang="x-default"') === -1);
  ok(slug + ": id alternate to itself", h.indexOf('<link rel="alternate" hreflang="id" href="' + url + '">') !== -1);
  ok(slug + ": GA4 exactly once", count(page, "gtag('config', '" + GA4 + "')") === 1);
  ok(slug + ": AdSense present", h.indexOf("ca-pub-5516996710274122") !== -1);
  ok(slug + ": published " + date, page.indexOf(date) !== -1 && page.indexOf('"' + date + '"') !== -1);
  ok(slug + ": carries HowTo and FAQPage",
    page.indexOf('"@type": "HowTo"') !== -1 && page.indexOf('"@type": "FAQPage"') !== -1);
  ok(slug + ": refers to its brothers and the English hub",
    page.indexOf('href="/id/guides/') !== -1 && page.indexOf('href="/guides/"') !== -1);
});

/* ---------- 5. the shared footer line, in Indonesian ---------- */
const { TARGETS, LABELS } = require("../tools/footer-more.js");
const line = (html.match(/<p class="ft-more">[\s\S]*?<\/p>/) || [""])[0];
ok("the hub carries the ft-more line", line.length > 0);
ok("exactly one ft-more line", count(html, 'class="ft-more"') === 1, count(html, 'class="ft-more"'));
ok("the line is in Indonesian", line.indexOf(LABELS.id.lead) !== -1, LABELS.id.lead);
ok("the line links all seven doors", TARGETS.every(x => line.indexOf('href="' + x[0] + '"') !== -1),
  TARGETS.filter(x => line.indexOf('href="' + x[0] + '"') === -1).map(x => x[0]));
ok("the line sits inside the footer",
  html.slice(html.indexOf('<footer class="lg-foot">')).indexOf(line) !== -1);
ok("the footer links the privacy page", html.indexOf('href="/privacy.html"') !== -1);
ok("a localized not-financial-advice box", html.indexOf('class="disclaimer-box"') !== -1 && /bukan saran investasi/i.test(body));

/* ---------- 6. the sitemap ---------- */
const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap.xml lists /id/guides/ once", count(xml, "<loc>" + URL_SELF + "</loc>") === 1, count(xml, "<loc>" + URL_SELF + "</loc>"));
/* 2026-12-17: lastmod is the page's own last commit date. */
ok("the hub row is the door to its cluster (priority 0.9)",
  new RegExp("<loc>" + URL_SELF + "</loc>\\s*<lastmod>" + lastmodForLoc(URL_SELF) + "</lastmod>\\s*<changefreq>monthly</changefreq>\\s*<priority>0.9</priority>").test(xml));
ok("INTL_DATA.HUBS names the Indonesian hub", (data.HUBS || []).some(h => h.lang === "id"), data.HUBS);
const scanBuild = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder writes the hub row from the data", scanBuild.indexOf("INTL_DATA.HUBS") !== -1);
ok("the scan builder keeps each guide's own date",
  scanBuild.indexOf("g.date || INTL_DATA.TODAY") !== -1);
ok("the guide builder reads a per-guide date",
  fs.readFileSync(path.join(ROOT, "tools", "build-guides-intl.js"), "utf8").indexOf("guideDate(g)") !== -1);

/* ---------- 7. copy that must not appear ---------- */
ok("no profit promise", !/(guaranteed (profit|returns?)|risk[- ]free profit|get rich|100x|keuntungan terjamin|dijamin untung)/i.test(body));
ok("no holder count", !/\b\d[\d,.]{2,}\s*(holders|holder wallets|pemegang token)\b/i.test(body));
ok("no token pitch", !/\$AUTOCAT\s*(price|harga|sedang|segera)/i.test(body) && !/beli \$AUTOCAT/i.test(body));
ok("the page has a substantial body", body.length > 1500, body.length);

/* ---------- the builders still reproduce ---------- */
[["build-scan-pages.js"], ["build-guides-intl.js"], ["build-guides-pages.js"]].forEach(b => {
  const res = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b[0]), "--check"], { cwd: ROOT, encoding: "utf8" });
  ok("tools/" + b[0] + " --check passes", res.status === 0,
    (res.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 3));
});

if (failures) {
  console.error("\n" + failures + " Indonesian-cluster check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Indonesian-cluster checks passed (eight cards, one sitemap row, the three queries of 143 plus the honeypot, LP and drainer pages).");
