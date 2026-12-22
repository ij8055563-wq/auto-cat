#!/usr/bin/env node
/* =====================================================================
   The Hindi developer hub — /hi/dev/.

   What happened on 2026-12-10: the Meta campaign runs on India (98% of the
   spend), and the site had a Hindi door for the crypto guides but none for
   the developer shelf a Hindi-speaking programmer actually searches for —
   the JSON formatter, the regex tester, the cron parser, the cheat sheets,
   the Q&A answers. So /hi/dev/ exists: one hand-written page in Hindi that
   introduces the 32 /dev/ tools, the thirty /cheatsheets/ pages and the
   25 /qa/
   answers, and sends each one to its own URL.

   This test holds the page down:

     1. The head a search result and a link preview read: lang="hi", a self
        canonical, index,follow, og:url and og:locale hi_IN, x-default to the
        English /dev/, the four shared stylesheets, GA4 exactly twice in the
        source (one config line) and the AdSense site code.
     2. The three groups hold the thirty-two /dev/ tools that exist on disk,
        the fifty-one cheat sheets and the twenty-five answers, each href
        pointing at a file in this repository, none listed twice.
     3. The collection data agrees with the cards: CollectionPage + ItemList
        of 26 + BreadcrumbList + Organization.
     4. /hi/guides/ links here and this page links back to /hi/guides/ and
        /dev/, so neither the page nor the older hub stands as an orphan, and
        the page ends with the Telegram bot CTA block its twelve sibling
        language doors already carried (2026-12-18).
     5. sitemap.xml lists /hi/dev/ once, with the page's own last commit date
        as lastmod since 2026-12-17, and the
        row survives a scan rebuild (the row is written by
        tools/build-scan-pages.js).
     6. The copy stays developer-first: no coin vocabulary, no profit
        promise, no "zero tracking" claim, and the shared Hindi footer line.
     7. llms.txt keeps its 24,576-byte cap, and the builders reproduce.

   Run:  node tests/hi-dev-hub.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc } = require("./helpers/lastmod.js");
const REL = "hi/dev/index.html";
const PAGE = path.join(ROOT, REL);
const SITE = "https://autocatsol.com";
const URL_SELF = SITE + "/hi/dev/";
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
function slugsIn(html, prefix) {
  /* 2026-12-18: the page prints the canonical address; the file that serves it
     keeps its .html name, which fileFor() below still resolves. */
  const re = new RegExp(SITE.replace(/\./g, "\\.") + prefix + "[a-z0-9-]+(?![a-z0-9.-])", "g");
  return Array.from(html.matchAll(re)).map(m => m[0].replace(SITE + prefix, "").replace(/\.html$/, ""));
}
function fileFor(locPath) {
  return locPath.replace(/^\//, "") + (locPath.endsWith("/") ? "index.html" : "");
}

ok(REL + " exists", fs.existsSync(PAGE), PAGE);
if (!fs.existsSync(PAGE)) process.exit(1);
const html = fs.readFileSync(PAGE, "utf8");
const head = html.slice(0, html.indexOf("</head>") + 7);

/* ---------- 1. the head ---------- */
ok("the page declares Hindi", head.indexOf('<html lang="hi">') !== -1);
const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
const desc = (head.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";
ok("the title names the developer tools in Hindi", /डेवलपर|टूल/.test(title) && /चीट शीट|ब्राउज़र/.test(title), title);
ok("the title is a sane length", title.length >= 15 && title.length <= 80, title.length);
ok("the description is a sane length", desc.length >= 40 && desc.length <= 220, desc.length);
ok("the description names JSON and the cheat sheets", /JSON/.test(desc) && /चीट शीट/.test(desc), desc.slice(0, 60));
ok("the page is self-canonical", head.indexOf('<link rel="canonical" href="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("the page allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
ok("og:url is the hub itself", head.indexOf('property="og:url" content="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("og:locale is hi_IN", head.indexOf('property="og:locale" content="hi_IN">') !== -1);
ok("x-default points at the English /dev/", head.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + '/dev/">') !== -1);
ok("hi hreflang points at itself", head.indexOf('<link rel="alternate" hreflang="hi" href="' + URL_SELF + '">') !== -1);
ok("the shared stylesheets are loaded",
  ["../../legal.css", "../../scan/scan.css", "../../compare/compare.css", "../../guides/guides.css"]
    .every(css => head.indexOf('href="' + css + '"') !== -1));
ok("the GA4 measurement id is on the page", head.indexOf(GA4) !== -1);
ok("GA4 is configured exactly once", count(html, "gtag('config', '" + GA4 + "')") === 1);
ok("the AdSense site code is gone", head.indexOf("ca-pub-5516996710274122") === -1 && head.indexOf("adsbygoogle") === -1);
ok("the header keeps the plain brand", count(html, '<a class="lg-brand" href="/">AutoCat</a>') === 1 &&
  html.indexOf("$AUTOCAT") === -1);

/* ---------- 2. the three groups, each pointing at a real page ---------- */
const devOnDisk = fs.readdirSync(path.join(ROOT, "dev")).filter(f => f.endsWith(".html") && f !== "index.html")
  .map(f => f.replace(/\.html$/, "")).sort();
const sheetOnDisk = fs.readdirSync(path.join(ROOT, "cheatsheets")).filter(f => f.endsWith(".html") && f !== "index.html")
  .map(f => f.replace(/\.html$/, "")).sort();
const qaOnDisk = fs.readdirSync(path.join(ROOT, "qa")).filter(f => f.endsWith(".html") && f !== "index.html")
  .map(f => f.replace(/\.html$/, "")).sort();

/* each tool URL appears twice by design — once as the card's href and once
   in the ItemList — so the unique set is what has to hold twenty-six. */
const devSlugs = Array.from(new Set(slugsIn(html, "/dev/").filter(s => s !== ""))).sort();
ok("thirty-two /dev/ tools are linked", devSlugs.length === 32, devSlugs.length);
ok("the linked tools are exactly the pages in dev/", JSON.stringify(devSlugs) === JSON.stringify(devOnDisk),
  { missing: devOnDisk.filter(s => devSlugs.indexOf(s) === -1), extra: devSlugs.filter(s => devOnDisk.indexOf(s) === -1) });

const sheetSlugs = slugsIn(html, "/cheatsheets/").sort();
ok("fifty-one cheat sheets are linked", sheetSlugs.length === 51, sheetSlugs.length);
ok("the linked sheets are exactly the pages in cheatsheets/", JSON.stringify(sheetSlugs) === JSON.stringify(sheetOnDisk),
  { missing: sheetOnDisk.filter(s => sheetSlugs.indexOf(s) === -1), extra: sheetSlugs.filter(s => sheetOnDisk.indexOf(s) === -1) });
ok("no sheet is linked twice", new Set(sheetSlugs).size === sheetSlugs.length);

/* The hub was written when /qa/ held twenty-five answers, and five more went
   live in English later on 2026-12-10 (the fee split, Base58, the rent rate,
   setAuthority and the Deno MCP server). The Hindi cards are hand-written
   prose, so they wait for the next localization pass; what this test holds
   is that every card links a page that exists and that none is printed
   twice, not that the Hindi list equals the English folder. */
const qaSlugs = slugsIn(html, "/qa/").sort();
ok("twenty-five answers are linked, none of them twice",
  qaSlugs.length === 25 && new Set(qaSlugs).size === 25, qaSlugs.length);
ok("every linked answer is a page in qa/", qaSlugs.every(s => qaOnDisk.indexOf(s) !== -1),
  qaSlugs.filter(s => qaOnDisk.indexOf(s) === -1));

/* every card states a name, a line of Hindi and a way in */
const cards = Array.from(html.matchAll(/<a class="hub-card"[\s\S]*?<\/a>/g)).map(m => m[0]);
ok("the grids hold eighty-three cards (32 tools + 51 sheets)", cards.length === 83, cards.length);
ok("every card has a kicker, a name, a description and a link line",
  cards.every(c => /<span class="hk">[^<]{2,}<\/span>/.test(c) && /<b>[^<]{4,}<\/b>/.test(c) &&
    /<p>[^<]{20,}<\/p>/.test(c) && /class="go"/.test(c)));
ok("the Q&A list is a grid of named links",
  count(html, 'class="cmp-links"') >= 2 &&
  (html.match(/<a href="https:\/\/autocatsol\.com\/qa\/[^"]+"><b>[^<]{4,}<\/b><span>[^<]{4,}<\/span><\/a>/g) || []).length === 25);

/* ---------- 3. the collection data ---------- */
const ld = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || "";
let graph = null;
try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok("the JSON-LD parses", false, e.message); }
if (graph) {
  const types = graph.map(n => n["@type"]);
  ["CollectionPage", "ItemList", "BreadcrumbList", "Organization"].forEach(t =>
    ok("the JSON-LD carries a " + t, types.indexOf(t) !== -1, types));
  const page = graph.filter(n => n["@type"] === "CollectionPage")[0];
  ok("CollectionPage points at the canonical", page && page.url === URL_SELF, page && page.url);
  ok("CollectionPage declares inLanguage hi", page && page.inLanguage === "hi", page && page.inLanguage);
  const list = graph.filter(n => n["@type"] === "ItemList")[0];
  ok("the ItemList lists the thirty-two tools", list && list.numberOfItems === 32 && list.itemListElement.length === 32,
    list && list.itemListElement && list.itemListElement.length);
  const listSlugs = list ? list.itemListElement.map(i => i.url.replace(SITE + "/dev/", "").replace(/\.html$/, "")).sort() : [];
  ok("the ItemList holds the same URLs as the cards", JSON.stringify(listSlugs) === JSON.stringify(devOnDisk), listSlugs);
} else {
  ok("the JSON-LD parses", false);
}

/* ---------- 4. the doors are reciprocal ---------- */
ok("the page links the Hindi guide hub", html.indexOf('href="/hi/guides/"') !== -1);
ok("the page links the English /dev/ hub", html.indexOf('href="/dev/"') !== -1);
ok("the page links the developer-only view", html.indexOf('href="/dev-tools/"') !== -1);

/* 2026-12-18: the last dead end in the language clusters. The twelve language
   roots and the ten localized guide hubs ended in the `.tgb` bot block; this
   hub, index,follow and listed in the sitemap, did not — a Hindi developer who
   read a card and wanted the same read in a chat had nothing to tap. The block
   is the one legal.css already styles, printed once, after the referral grid
   and inside <main>, with the two payloads the bot answers to: `easy` (the
   door the language roots print) and `startgroup=true`. */
const tgbAt = html.indexOf('class="tgb"');
ok("the Telegram bot CTA block is on the page, once", count(html, 'class="tgb"') === 1, count(html, 'class="tgb"'));
ok("it sits inside <main>, after the referral grid and before the footer",
  tgbAt > html.indexOf('<main>') && tgbAt < html.indexOf('</main>') &&
  tgbAt > html.indexOf('class="fasttrade"') && tgbAt < html.indexOf('<footer'), tgbAt);
ok("both buttons carry a payload the bot counts",
  html.indexOf('href="https://t.me/autocat_sol_ai_bot?start=web_lang"') !== -1 &&
  html.indexOf('href="https://t.me/autocat_sol_ai_bot?startgroup=true"') !== -1 &&
  (html.match(/data-tgbot/g) || []).length === 2);
ok("the block is written in Hindi, in the page's own words",
  /<section class="tgb"[\s\S]*?यह शेल्फ़[\s\S]*?बॉट खोलें ↗[\s\S]*?ग्रुप में जोड़ें ↗[\s\S]*?<\/section>/.test(html));
const hiHub = fs.readFileSync(path.join(ROOT, "hi", "guides", "index.html"), "utf8");
ok("/hi/guides/ links /hi/dev/ at least once", hiHub.indexOf('href="/hi/dev/"') !== -1);
ok("/hi/guides/ links it from the footer as well as the body",
  hiHub.indexOf('href="/hi/dev/"') !== hiHub.lastIndexOf('href="/hi/dev/"'), hiHub.split('href="/hi/dev/"').length - 1);

/* ---------- 5. the sitemap ---------- */
const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap.xml lists /hi/dev/ once", count(xml, "<loc>" + URL_SELF + "</loc>") === 1, count(xml, "<loc>" + URL_SELF + "</loc>"));
/* 2026-12-17: lastmod is the page's own last commit date (see
   tests/helpers/lastmod.js); the shape and the priority are unchanged. */
ok("the hub row carries its own date and priority 0.8",
  new RegExp("<loc>" + URL_SELF + "</loc>\\s*<lastmod>" + lastmodForLoc(URL_SELF) + "</lastmod>\\s*<changefreq>monthly</changefreq>\\s*<priority>0.8</priority>").test(xml));
ok("the sitemap lists nothing under hi/dev/ that is not on disk",
  Array.from(xml.matchAll(/<loc>([^<]*\/hi\/dev\/[^<]*)<\/loc>/g)).map(m => m[1])
    .every(l => fs.existsSync(path.join(ROOT, fileFor(new URL(l).pathname)))));
const scanBuild = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder owns the row", scanBuild.indexOf("autocatsol.com/hi/dev/") !== -1);

/* ---------- 6. copy that must not appear ---------- */
const body = textOf(html);
ok("no profit promise", !/(guaranteed (profit|returns?)|risk[- ]free profit|get rich|100x|मुनाफ़ा पक्का|गारंटीड मुनाफ़ा)/i.test(body));
ok("no \"zero tracking\" claim", !/zero[- ]tracking/i.test(html));
ok("no coin or price vocabulary in the page's own prose",
  !/(memecoin|meme coin|rug pull|pump\.fun|airdrop|token price|price prediction|निवेश सलाह|कीमत)/i.test(body));
ok("no claim that the tools run without analytics",
  !/(no analytics|कोई एनालिटिक्स नहीं|without analytics|no cookies?)/i.test(body));
const { TARGETS, LABELS } = require("../tools/footer-more.js");
const line = (html.match(/<p class="ft-more">[\s\S]*?<\/p>/) || [""])[0];
ok("the hub carries one ft-more line", count(html, 'class="ft-more"') === 1 && line.length > 0);
ok("the line is in Hindi", line.indexOf(LABELS.hi.lead) !== -1, LABELS.hi.lead);
ok("the line links all seven doors", TARGETS.every(t => line.indexOf('href="' + t[0] + '"') !== -1),
  TARGETS.filter(t => line.indexOf('href="' + t[0] + '"') === -1).map(t => t[0]));
ok("the page has a substantial body", body.length > 3000, body.length);

/* ---------- 7. the caps and the builders ---------- */
const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
ok("llms.txt stays under its 24,576-byte cap", Buffer.byteLength(llms, "utf8") <= 24576, Buffer.byteLength(llms, "utf8"));
[["build-scan-pages.js"], ["build-guides-intl.js"], ["build-guides-pages.js"]].forEach(b => {
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b[0]), "--check"], { cwd: ROOT, encoding: "utf8" });
  ok("tools/" + b[0] + " --check passes", r.status === 0,
    (r.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 3));
});

if (failures) {
  console.error("\n" + failures + " Hindi dev-hub check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll Hindi dev-hub checks passed (32 tools, 51 sheets, 25 answers, one sitemap row, the Hindi footer line).");
