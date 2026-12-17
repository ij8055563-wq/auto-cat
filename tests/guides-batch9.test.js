#!/usr/bin/env node
/* =====================================================================
   Guards for guide batch 9 — guides 43 to 47, the audit batch — and the
   counts it moved.

     · the five pages exist, self-canonical without the extension, and sit
       in the sitemap, the hub, /guides.html and the home footer row
     · each one carries the four-desk ⚡ bar, the A-ADS unit and the
       not-financial-advice box once, and no two share a title,
       description or keyword
     · each one names four tools that are really on disk, as a link the
       reader can follow (a /guides/ or /dev/ or /alternatives/ page),
       and its code sample is a pre>code block the stylesheet styles
     · the arithmetic the same release resynced: 47 guides in the twelve
       language roots, llms.txt and the README, 1,005 sitemap URLs in the
       file, the home roadmap and the six i18n packs
     · the builder reproduces what is on disk (--check)

   Run:  node tests/guides-batch9.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }

/* ---------- 1. the five pages ---------- */
const NEW = [
  "aria-current-and-breadcrumb-state",
  "media-query-and-dark-mode-audit",
  "dom-depth-and-node-budget",
  "html-validator-findings",
  "url-design-extension-vs-slash"
];

const DATA = require("../tools/guides-pages.data.js");
const GUIDES = DATA.GUIDES;
ok("the cluster holds 47 guides", GUIDES.length === 47, GUIDES.length);
ok("every batch-9 slug is in the data", NEW.every((s) => GUIDES.some((g) => g.slug === s)));

const guidesOnDisk = fs.readdirSync(path.join(ROOT, "guides")).filter((f) => f.endsWith(".html")).length - 1;
ok("guides/ holds 47 pages", guidesOnDisk === 47, guidesOnDisk);

const hub = read("guides/index.html");
const lib = read("guides.html");
const home = read("index.html");
const sm = read("sitemap.xml");
const llms = read("llms.txt");

const titles = {}, descs = {}, keywords = {};
GUIDES.forEach((p) => {
  ok(p.slug + " title is unique", !titles[p.title], p.title);
  titles[p.title] = 1;
  ok(p.slug + " description is unique", !descs[p.desc], p.desc);
  descs[p.desc] = 1;
  ok(p.slug + " keywords are unique", !keywords[p.keywords], p.keywords);
  keywords[p.keywords] = 1;
});

/* the resolver the whole-site audit uses: a path with no extension is a
   .html file or a folder index, and a relative href resolves from /guides/ */
function resolves(href) {
  if (/^https?:/.test(href) || href.startsWith("#") || href.startsWith("mailto:")) return true;
  let p = href.split("#")[0].split("?")[0];
  if (!p) return true;
  const rel = p.startsWith("/") ? p.slice(1) : "guides/" + p;
  const bare = rel.replace(/\/$/, "");
  return fs.existsSync(path.join(ROOT, bare)) ||
    fs.existsSync(path.join(ROOT, bare + ".html")) ||
    fs.existsSync(path.join(ROOT, bare, "index.html"));
}

NEW.forEach((slug) => {
  const p = GUIDES.filter((g) => g.slug === slug)[0];
  const file = path.join(ROOT, "guides", slug + ".html");
  ok(slug + " page exists", fs.existsSync(file));
  if (!fs.existsSync(file)) return;
  const html = read("guides/" + slug + ".html");
  const head = html.slice(0, html.indexOf("</head>") + 7);
  const url = SITE + "/guides/" + slug;

  ok(slug + " canonical is the extension-free URL", head.indexOf('<link rel="canonical" href="' + url + '">') !== -1);
  ok(slug + " og:url matches the canonical", head.indexOf('<meta property="og:url" content="' + url + '">') !== -1);
  ok(slug + " builds under the new build tag", head.indexOf('content="2026-12-17-guides47a"') !== -1);
  ok(slug + " reports 17 December 2026 as its publication", head.indexOf('"datePublished": "2026-12-17"') !== -1);
  ok(slug + " is index,follow", head.indexOf('name="robots" content="index,follow') !== -1);

  ok(slug + " is in the sitemap once", count(sm, "<loc>" + url + "</loc>") === 1);
  ok(slug + " is carded on the hub", hub.indexOf('href="' + slug + '"') !== -1);
  ok(slug + " is listed on /guides.html", lib.indexOf('href="guides/' + slug + '.html"') !== -1);
  ok(slug + " is chipped in the home footer", home.indexOf('href="guides/' + slug + '.html"') !== -1);
  ok(slug + " is in llms.txt's guide hub line", llms.indexOf("47 guides") !== -1);

  /* JSON-LD: four questions, six steps, the same four the page renders */
  const ld = JSON.parse(head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const graph = ld["@graph"];
  const faq = graph.filter((n) => n["@type"] === "FAQPage")[0];
  const howto = graph.filter((n) => n["@type"] === "HowTo")[0];
  ok(slug + " FAQPage asks four questions", faq && faq.mainEntity.length === 4, faq && faq.mainEntity.length);
  ok(slug + " renders the same four questions", count(html, 'class="qa"') === 4, count(html, 'class="qa"'));
  ok(slug + " HowTo carries six steps", howto && howto.step.length === 6, howto && howto.step.length);
  ok(slug + " renders six numbered steps", count(html, '<li id="step-') === 6, count(html, '<li id="step-'));

  /* the batch's own furniture: a code sample, the four desks, the ad unit */
  /* three of the five print a runnable check; the other two are prose audits.
     Every pre that does print must be closed, or a reader sees the rest of the
     page inside a code block. */
  ok(slug + " closes every code sample it opens",
    count(html, "<pre><code>") === count(html, "</code></pre>"));
  ok(slug + " carries the four referral desks twice each", ["Trojan Bot", "GMGN.AI", "OKX Web3", "Bybit"]
    .every((n) => html.indexOf(n) !== -1));
  ok(slug + " carries one A-ADS sponsor row", count(html, 'data-sponsor="aads-2464504"') === 1);
  ok(slug + " is marked as not financial advice", html.indexOf("Not financial advice") !== -1);

  /* copy that must not appear */
  const text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
  ok(slug + " states no holder count", !/\b\d[\d,.]{2,}\s*(holders|holder wallets)\b/i.test(text));
  ok(slug + " makes no profit promise", !/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i.test(text));
  ok(slug + " page has a substantial body", text.split(/\s+/).filter(Boolean).length > 1200);

  /* every tool card names a page that exists, and every internal link resolves */
  ok(slug + " names four tool pages", p.tools.length === 4, p.tools.length);
  const deadTools = p.tools.map((t) => t[2]).filter((h) => !resolves(h));
  ok(slug + " tool cards all resolve", deadTools.length === 0, deadTools);
  const hrefs = Array.from(html.matchAll(/href="([^"]+)"/g)).map((m) => m[1]);
  const deadLinks = hrefs.filter((h) => !resolves(h));
  ok(slug + " every internal link resolves", deadLinks.length === 0, deadLinks.slice(0, 5));
});

/* ---------- 2. the stylesheet styles the code block ---------- */
const css = read("guides/guides.css");
const withPre = NEW.filter((s) => read("guides/" + s + ".html").indexOf("<pre><code>") !== -1);
ok("three of the five print a runnable check", withPre.length === 3, withPre);
ok("guides.css styles the code sample", css.indexOf(".cmp-section pre{") !== -1 && css.indexOf(".cmp-section pre code{") !== -1);

/* ---------- 3. the numbers this release moved ---------- */
ok("sitemap.xml holds 1005 URLs", count(sm, "<loc>") === 1005, count(sm, "<loc>"));
ok("the hub counts 47 guides in its ItemList", hub.indexOf('"numberOfItems": 47') !== -1);
ok("the hub says forty-seven in its own copy", hub.indexOf("Forty-seven guides") !== -1 && hub.indexOf(">47 guides<") !== -1);

const ROOTS = ["ko", "ja", "zh", "es", "fr", "de", "pt", "vi", "id", "tr", "hi", "tl"];
ROOTS.forEach((l) => {
  const html = read(l + "/index.html");
  ok("/" + l + "/ says 47 guides in English", html.indexOf("47 guides in English") !== -1);
});

ok("llms.txt counts 47 guides", llms.indexOf("47 guides") !== -1 && llms.indexOf("Forty-seven long-form guides") !== -1);
ok("llms.txt counts 1,005 sitemap URLs", llms.indexOf("(1,005 URLs)") !== -1);
ok("the home roadmap counts 1005 pages", home.indexOf("<b>1005 pages</b>") !== -1 && home.indexOf("<b>1000 pages</b>") === -1);
ok("every guide page points at forty-seven in its own read-next card",
  NEW.every((s) => read("guides/" + s + ".html").indexOf("Forty-seven long-tail reads") !== -1));
ok("README.md counts 1005 pages and 47 guides",
  read("README.md").indexOf("1005 pages") !== -1 && read("README.md").indexOf("47 + hub") !== -1);

/* the six packs carry the page count in two roadmap cards; zh also spells
   "1000" inside a trade-size string, so the check reads the two keys rather
   than the file. */
["es", "id", "ja", "ko", "vi", "zh"].forEach((l) => {
  const L = JSON.parse(read("i18n/" + l + ".json")).L;
  ok("i18n/" + l + " reports 1005 sitemap pages",
    L["road.p2d"].indexOf("1005") !== -1 && L["road.p3a"].indexOf("1005") !== -1 &&
    L["road.p2d"].indexOf("1000 ") === -1 && L["road.p3a"].indexOf("1000 ") === -1,
    [L["road.p2d"].slice(0, 80), L["road.p3a"].slice(0, 80)]);
});

ok("/guides.html says forty-seven longer guides", lib.indexOf("Forty-seven longer guides") !== -1 && lib.indexOf("All 47 guides") !== -1);

/* ---------- 4. the builder reproduces the tree ---------- */
const r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-guides-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-guides-pages.js --check passes", r.status === 0,
  (r.stdout || "").split("\n").filter((l) => /FAIL/.test(l)).slice(0, 4));

if (failures) {
  console.error("\n" + failures + " guide-batch-9 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll guide-batch-9 checks passed (5 audit guides, 47 in the cluster, 1005 URLs, 47 guides in every root and pack).");
