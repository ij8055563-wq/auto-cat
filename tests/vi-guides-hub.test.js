#!/usr/bin/env node
/* =====================================================================
   The Vietnamese guide hub — /vi/guides/.

   Playbook 144 asks for three Vietnamese guides and a door to them. The
   three guides shipped earlier (rug pull, bundle wallets, LP burned or
   locked), each a full page rather than a summary; the folder had no
   index.html, so /vi/guides/ — the one URL a reader or a crawler
   shortens to — answered with nothing. /hi/guides/ had the same hole on
   2026-12-09 and got its hub then; this is the Vietnamese one. On
   2026-12-10 the cluster grew to five (the mint authority and the
   wallet-drainer signatures), and the hub followed.

   This test holds the hub down:

     1. The head a search result and a link preview read: lang="vi", a
        self canonical, index,follow, og:url and og:locale vi_VN,
        hreflang to the English hub as x-default and to itself, the
        shared stylesheets, GA4 exactly once, and AdSense.
     2. The eight cards, each pointing at a Vietnamese guide that exists
        on disk and in sitemap.xml, with CollectionPage + ItemList of 8 +
        BreadcrumbList + Organization agreeing with them.
     3. The footer line the whole site shares, in Vietnamese, with all
        seven doors.
     4. sitemap.xml lists /vi/guides/ once and the row survives a scan
        rebuild (written by tools/build-scan-pages.js from
        INTL_DATA.HUBS).
     5. No profit promise, no holder count, no token pitch, and a
        localized not-financial-advice box.

   Run:  node tests/vi-guides-hub.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc } = require("./helpers/lastmod.js");
const REL = "vi/guides/index.html";
const PAGE = path.join(ROOT, REL);
const SITE = "https://autocatsol.com";
const URL_SELF = SITE + "/vi/guides/";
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
ok("the page declares Vietnamese", head.indexOf('<html lang="vi">') !== -1);
const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
const desc = (head.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";
ok("the title names Vietnamese guides", /Hướng dẫn/.test(title) && /Solana/.test(title), title);
ok("the title is a sane length", title.length >= 15 && title.length <= 80, title.length);
ok("the description is a sane length", desc.length >= 40 && desc.length <= 220, desc.length);
ok("the description names the five checks", /rug pull/.test(desc) && /bundle/.test(desc) && /LP/.test(desc) &&
  /mint authority/.test(desc) && /chữ ký/.test(desc), desc.slice(0, 70));
ok("the page is self-canonical", head.indexOf('<link rel="canonical" href="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("the page allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
ok("og:url is the hub itself", head.indexOf('property="og:url" content="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("og:locale is vi_VN", head.indexOf('property="og:locale" content="vi_VN">') !== -1);
ok("x-default points at the English hub", head.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + '/guides/">') !== -1);
ok("vi hreflang points at itself", head.indexOf('<link rel="alternate" hreflang="vi" href="' + URL_SELF + '">') !== -1);
ok("the shared guide stylesheets are loaded",
  head.indexOf('href="../../legal.css"') !== -1 && head.indexOf('href="../../scan/scan.css"') !== -1 &&
  head.indexOf('href="../../compare/compare.css"') !== -1 && head.indexOf('href="../../guides/guides.css"') !== -1);
ok("the GA4 measurement id is on the page", head.indexOf(GA4) !== -1);
ok("GA4 is configured exactly once", count(html, "gtag('config', '" + GA4 + "')") === 1);
ok("the AdSense site code is on the page", head.indexOf("ca-pub-5516996710274122") !== -1);
ok("it has one ft card and one footer row",
  count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);

/* ---------- 2. the eight cards ---------- */
const GUIDES = ["solana-rugpull-check", "solana-bundle-wallet-check", "solana-lp-burn-vs-lock-check",
  "what-is-mint-authority", "solana-wallet-drainer-signatures", "solana-honeypot-check",
  "solana-token-check-before-buying", "solana-sniper-bot-detection"];
const cards = Array.from(html.matchAll(/<a class="hub-card" href="([^"]+)">([\s\S]*?)<\/a>/g));
ok("the hub carries eight cards", cards.length === 8, cards.length);
const cardHrefs = cards.map(c => c[1]);
ok("every card points at a Vietnamese guide",
  cardHrefs.every(h => GUIDES.some(s => h === "/vi/guides/" + s + ".html")), cardHrefs);
GUIDES.forEach(s => {
  ok("a card opens /vi/guides/" + s + ".html", cardHrefs.indexOf("/vi/guides/" + s + ".html") !== -1, cardHrefs);
  ok("the guide file exists on disk", fs.existsSync(path.join(ROOT, "vi", "guides", s + ".html")));
  ok("the guide is listed in sitemap.xml",
    fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").indexOf("<loc>" + SITE + "/vi/guides/" + s + "</loc>") !== -1);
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
  ok("CollectionPage declares inLanguage vi", page && page.inLanguage === "vi", page && page.inLanguage);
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

/* ---------- 3. the shared footer line, in Vietnamese ---------- */
const { TARGETS, LABELS } = require("../tools/footer-more.js");
const line = (html.match(/<p class="ft-more">[\s\S]*?<\/p>/) || [""])[0];
ok("the hub carries the ft-more line", line.length > 0);
ok("exactly one ft-more line", count(html, 'class="ft-more"') === 1, count(html, 'class="ft-more"'));
ok("the line is in Vietnamese", line.indexOf(LABELS.vi.lead) !== -1, LABELS.vi.lead);
ok("the line links all seven doors", TARGETS.every(t => line.indexOf('href="' + t[0] + '"') !== -1),
  TARGETS.filter(t => line.indexOf('href="' + t[0] + '"') === -1).map(t => t[0]));
ok("the line sits inside the footer",
  html.slice(html.indexOf('<footer class="lg-foot">')).indexOf(line) !== -1);
ok("the footer links the privacy page", html.indexOf('href="/privacy.html"') !== -1);

/* ---------- 4. the sitemap ---------- */
const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap.xml lists /vi/guides/ once", count(xml, "<loc>" + URL_SELF + "</loc>") === 1, count(xml, "<loc>" + URL_SELF + "</loc>"));
ok("the hub row is the door to its cluster (priority 0.9)",
  /* 2026-12-17: lastmod is the page's own last commit date. */
  new RegExp("<loc>" + URL_SELF + "</loc>\\s*<lastmod>" + lastmodForLoc(URL_SELF) + "</lastmod>\\s*<changefreq>monthly</changefreq>\\s*<priority>0.9</priority>").test(xml));
const data = require("../tools/guides-intl.data.js");
ok("INTL_DATA.HUBS names the Vietnamese hub", (data.HUBS || []).some(h => h.lang === "vi"), data.HUBS);
const scanBuild = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder writes the hub row from the data", scanBuild.indexOf("INTL_DATA.HUBS") !== -1);

/* ---------- 5. copy that must not appear ---------- */
ok("no profit promise", !/(guaranteed (profit|returns?)|risk[- ]free profit|get rich|100x|lợi nhuận cam kết|chắc chắn lãi)/i.test(body));
ok("no holder count", !/\b\d[\d,.]{2,}\s*(holders|holder wallets|người giữ)\b/i.test(body));
ok("no token pitch", !/\$AUTOCAT\s*(price|giá|đang|sắp)/i.test(body) && !/mua \$AUTOCAT/i.test(body));
ok("a localized not-financial-advice box", html.indexOf('class="disclaimer-box"') !== -1 && /không phải lời khuyên đầu tư/i.test(body));
ok("the page has a substantial body", body.length > 1500, body.length);

/* ---------- the builders still reproduce ---------- */
[["build-scan-pages.js"], ["build-guides-intl.js"], ["build-guides-pages.js"]].forEach(b => {
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b[0]), "--check"], { cwd: ROOT, encoding: "utf8" });
  ok("tools/" + b[0] + " --check passes", r.status === 0,
    (r.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 3));
});

if (failures) {
  console.error("\n" + failures + " Vietnamese-hub check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Vietnamese-hub checks passed (eight cards, one sitemap row, the shared footer line).");
