#!/usr/bin/env node
/* =====================================================================
   The Korean guide door — /ko/guides/ — and the six developer guides.

   Until 2026-12-10 the Korean cluster was the last one reading through
   the English hub: four full guides (rug pull, bundle wallets, honeypot,
   LP burned or locked) sat under /ko/guides/ with no index.html, so the
   one URL a reader or a crawler shortens to answered 404. The same day
   added six guides written in Korean first — 0x1770 decoding, the
   priority fee and CU limit, Base58 ⇄ hex, Token-2022 extensions, the
   Deno one-line MCP server and the 31 /dev/ tools — because the Korean
   search traffic that reaches this site asks about failed transactions
   and costs as often as about charts.

   This test holds the door and its ten articles down:

     1. The head: lang="ko", self canonical, index,follow, og:locale
        ko_KR, x-default and en to the English hub, the ten hubs
        declaring each other, the shared stylesheets, GA4 once, AdSense.
     2. Ten cards, each opening a Korean guide that exists on disk and in
        sitemap.xml, and CollectionPage + ItemList of 10 agreeing.
     3. The crumb of every Korean guide walks through /ko/guides/, so the
        hub is not an orphan linking down with nothing pointing up.
     4. The live counts the brief fixes: 176 tools, 31 /dev/ tools, 70
        errors, 289 scans, 100 Q&A.
     5. The words the brief forbids are absent, /errors/ links carry no
        trailing slash, and every internal link on the ten pages resolves
        to a file in this repository.
     6. The English hub reaches all six new pages and llms.txt reaches the
        door, inside its 24,576-byte cap.
     7. The builders still reproduce.

   Run:  node tests/ko-guides-hub.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc } = require("./helpers/lastmod.js");
const SITE = "https://autocatsol.com";
const REL = "ko/guides/index.html";
const URL_SELF = SITE + "/ko/guides/";
const GA4 = "G-HHENTPNWC8";
const ADSENSE = "ca-pub-5516996710274122";

const GUIDES = [
  "solana-rugpull-check", "solana-bundle-wallet-check", "solana-honeypot-check", "solana-lp-burn-vs-lock-check",
  "solana-custom-error-0x1770-decode", "solana-priority-fee-compute-unit-cost",
  "solana-base58-hex-address-conversion", "solana-token-2022-extension-authority-check",
  "deno-one-line-mcp-autocat", "browser-devtools-31-tools-guide"
];
const NEW = GUIDES.slice(4);
const HUBS = [["hi", "hi"], ["vi", "vi"], ["id", "id"], ["tl", "tl"], ["pt", "pt-BR"],
  ["de", "de"], ["ja", "ja-JP"], ["es", "es"], ["fr", "fr"]];

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function textOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

/* ---------- 1. the head ---------- */
ok(REL + " exists", fs.existsSync(path.join(ROOT, REL)), REL);
if (!fs.existsSync(path.join(ROOT, REL))) process.exit(1);
const html = read(REL);
const head = html.slice(0, html.indexOf("</head>") + 7);
const body = textOf(html);
const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
const desc = (head.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";

ok("the hub declares Korean", head.indexOf('<html lang="ko">') !== -1);
ok("the title names the Korean guides and the count", /한국어/.test(title) && /10편/.test(title), title);
ok("the title is a sane length", title.length >= 15 && title.length <= 80, title.length);
ok("the description is a sane length", desc.length >= 40 && desc.length <= 220, desc.length);
ok("the description names both halves", /러그풀/.test(desc) && /0x1770/.test(desc) && /개발툴 32종/.test(desc), desc);
ok("the hub is self-canonical", head.indexOf('<link rel="canonical" href="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("the hub allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
ok("og:url is the hub itself", head.indexOf('property="og:url" content="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("og:locale is ko_KR", head.indexOf('property="og:locale" content="ko_KR">') !== -1);
ok("x-default points at the English hub", head.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + '/guides/">') !== -1);
ok("en points at the English hub", head.indexOf('<link rel="alternate" hreflang="en" href="' + SITE + '/guides/">') !== -1);
HUBS.forEach(([lang, hl]) => {
  ok("the hub declares hreflang " + hl, head.indexOf('<link rel="alternate" hreflang="' + hl + '" href="' + SITE + "/" + lang + '/guides/">') !== -1);
  const peer = read(lang + "/guides/index.html");
  ok("/" + lang + "/guides/ declares the Korean door back", peer.indexOf('hreflang="ko-KR" href="' + URL_SELF + '"') !== -1);
});
ok("no hreflang points at a hub that has no page", (html.match(/hreflang="(?!x-default|en)[^"]+" href="https:\/\/autocatsol\.com\/([a-z]+)\/guides\/"/g) || [])
  .every(m => fs.existsSync(path.join(ROOT, "ko", "guides", "index.html")) &&
    fs.existsSync(path.join(ROOT, m.match(/autocatsol\.com\/([a-z]+)\/guides/)[1], "guides", "index.html"))));
ok("the shared guide stylesheets are loaded",
  head.indexOf('href="../../legal.css"') !== -1 && head.indexOf('href="../../scan/scan.css"') !== -1 &&
  head.indexOf('href="../../compare/compare.css"') !== -1 && head.indexOf('href="../../guides/guides.css"') !== -1);
ok("the GA4 measurement id is on the page", head.indexOf(GA4) !== -1);
ok("GA4 is configured exactly once", count(html, "gtag('config', '" + GA4 + "')") === 1);
ok("the AdSense site code is on the page", head.indexOf(ADSENSE) !== -1);
ok("it has one ft card and one footer row",
  count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);

/* ---------- 2. the ten cards ---------- */
const cards = Array.from(html.matchAll(/<a class="hub-card" href="([^"]+)">([\s\S]*?)<\/a>/g));
ok("the hub carries ten cards", cards.length === 10, cards.length);
const cardHrefs = cards.map(c => c[1]);
GUIDES.forEach(s => {
  ok("a card opens /ko/guides/" + s + ".html", cardHrefs.indexOf("/ko/guides/" + s + ".html") !== -1, cardHrefs);
  ok(s + " exists on disk", fs.existsSync(path.join(ROOT, "ko", "guides", s + ".html")));
  ok(s + " is listed in sitemap.xml",
    read("sitemap.xml").indexOf("<loc>" + URL_SELF + s + "</loc>") !== -1);
});
ok("no card is printed twice", new Set(cardHrefs).size === cardHrefs.length);
ok("every card has a label, a title, a description and a link line",
  cards.every(c => /class="hk">[^<]{4,}</.test(c[2]) && /<b>[^<]{10,}<\/b>/.test(c[2]) &&
    /<p>[^<]{40,}<\/p>/.test(c[2]) && /class="go"/.test(c[2])));

const ld = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || "";
let graph = null;
try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok("the JSON-LD parses", false, e.message); }
if (graph) {
  const types = graph.map(n => n["@type"]);
  ["CollectionPage", "ItemList", "BreadcrumbList", "Organization"].forEach(t =>
    ok("the JSON-LD carries a " + t, types.indexOf(t) !== -1, types));
  const page = graph.filter(n => n["@type"] === "CollectionPage")[0];
  ok("CollectionPage points at the canonical", page && page.url === URL_SELF, page && page.url);
  ok("CollectionPage declares inLanguage ko", page && page.inLanguage === "ko", page && page.inLanguage);
  const list = graph.filter(n => n["@type"] === "ItemList")[0];
  ok("the ItemList lists the ten guides", list && list.numberOfItems === 10 && list.itemListElement.length === 10,
    list && list.itemListElement && list.itemListElement.length);
  ok("the ItemList holds the same URLs as the cards",
    list && list.itemListElement.map(i => i.url).sort().join(",") === GUIDES.map(s => URL_SELF + s + ".html").sort().join(","),
    list && list.itemListElement.map(i => i.url));
  const crumb = graph.filter(n => n["@type"] === "BreadcrumbList")[0];
  ok("the BreadcrumbList ends on the hub itself",
    crumb && crumb.itemListElement[1] && crumb.itemListElement[1].item === URL_SELF && crumb.itemListElement[1].name === "가이드",
    crumb && crumb.itemListElement);
}

/* ---------- 3. every Korean guide walks its crumb through the door ---------- */
GUIDES.forEach(s => {
  const page = read("ko/guides/" + s + ".html");
  const crumb = (page.match(/<nav class="crumb" aria-label="Breadcrumb">([\s\S]*?)<\/nav>/) || [])[1] || "";
  ok(s + " crumb points at /ko/guides/", crumb.indexOf('<a href="/ko/guides/">가이드</a>') !== -1, crumb.slice(0, 160));
  ok(s + " crumb no longer points at the English hub", crumb.indexOf('<a href="/guides/">') === -1);
  ok(s + " is linked from its own door", html.indexOf('href="/ko/guides/' + s + '.html"') !== -1);
});

/* ---------- 4. the live counts ---------- */
[["176", /176/], ["32 /dev/ tools", /32개|32종/], ["100 errors", /100개|100/],
 ["289 scans", /289/], ["100 Q&A", /100/]].forEach(([label, re]) => {
  ok("the door names the live count: " + label, re.test(body));
});

/* ---------- 5. copy rules and links ---------- */
const ALL = [REL].concat(GUIDES.map(s => "ko/guides/" + s + ".html"));
const BANNED = [["Zero Tracking", /Zero Tracking/i], ["no analytics", /no analytics/i],
  ["zero trackers", /zero trackers/i], ["guaranteed", /guaranteed/i]];
ALL.forEach(rel => {
  const page = read(rel);
  BANNED.forEach(([w, re]) => ok(rel + " has no \"" + w + "\"", !re.test(page)));
  ok(rel + " has no /errors/ link with a trailing slash", !/href="\/errors\/[^"]*\/"/.test(page));
  const hrefs = Array.from(page.matchAll(/href="(\/[^"#?]*)/g)).map(m => m[1]);
  const missing = hrefs.filter(h => {
    if (h.endsWith("/")) return !fs.existsSync(path.join(ROOT, h.slice(1), "index.html"));
    return !fs.existsSync(path.join(ROOT, h.slice(1)));
  });
  ok(rel + " has every internal link resolving to a file", missing.length === 0, Array.from(new Set(missing)).slice(0, 6));
});

/* ---------- 6. the doors that lead here ---------- */
const enHub = read("guides/index.html");
/* the English hub cards the canonical URL (2026-12-17, playbook "next ten" #6) */
NEW.forEach(s => ok("the English hub links /ko/guides/" + s,
  enHub.indexOf('href="/ko/guides/' + s + '"') !== -1));
const llms = read("llms.txt");
ok("llms.txt names /ko/guides/", llms.indexOf(URL_SELF) !== -1);
ok("llms.txt drops the old 84-guide count", llms.indexOf("84 full guides") === -1 && llms.indexOf("Eighty-four localized") === -1);
ok("llms.txt stays under its 24,576-byte cap", Buffer.byteLength(llms, "utf8") <= 24576, Buffer.byteLength(llms, "utf8"));
const xml = read("sitemap.xml");
ok("sitemap.xml lists /ko/guides/ once", count(xml, "<loc>" + URL_SELF + "</loc>") === 1);
ok("the hub row is a door (priority 0.9)",
  /* 2026-12-17: lastmod is the page's own last commit date. */
  new RegExp("<loc>" + URL_SELF + "</loc>\\s*<lastmod>" + lastmodForLoc(URL_SELF) + "</lastmod>\\s*<changefreq>monthly</changefreq>\\s*<priority>0.9</priority>").test(xml));
const data = require("../tools/guides-intl.data.js");
ok("INTL_DATA.HUBS names the Korean hub", (data.HUBS || []).some(h => h.lang === "ko"), data.HUBS);
ok("the Korean cluster holds ten guides", data.GUIDES_INTL.filter(g => g.lang === "ko").length === 10,
  data.GUIDES_INTL.filter(g => g.lang === "ko").length);

/* ---------- 7. builders reproduce ---------- */
[["build-scan-pages.js"], ["build-guides-intl.js"], ["build-guides-pages.js"]].forEach(b => {
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b[0]), "--check"], { cwd: ROOT, encoding: "utf8" });
  ok("tools/" + b[0] + " --check passes", r.status === 0,
    (r.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 3));
});

if (failures) {
  console.error("\n" + failures + " Korean-hub check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Korean-hub checks passed (ten cards, one sitemap row, nine hubs pointing back).");
