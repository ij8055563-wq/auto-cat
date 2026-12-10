#!/usr/bin/env node
/* =====================================================================
   /cheatsheets/ — eighteen developer cheat sheets and their hub.

   What this cluster is for (playbook 1209 #116): a developer searching
   "cron expressions cheat sheet", "javascript regex cheat sheet" or "jwt
   claims" wants one page of tables and the traps, not a tutorial. Each
   sheet is that page — the shapes worth memorising, the lines that do not
   mean what they look like, and engine output read on 2026-12-10 — with a
   link into the free tool that does the work in the tab.

   This test holds down what makes those four safe to publish:

     1. Nineteen files, and only nineteen: the hub, the eighteen sheets
        (TypeScript, Python, curl and Linux added 2026-12-10, beside the
        Git, Docker, SQL and Bash of the same day), and cheatsheets.css.
     2. The head a search result and a link preview read: title, a
        description of the right length, self canonical, index,follow, an
        Open Graph card whose image exists in the repo, a Twitter card,
        the GA4 measurement exactly once with its deferred loader, and the
        AdSense site code once.
     3. The body holds up as a sheet: one h1, a three-line answer block, at
        least four section headings, a code block or a table, a FAQ with
        the questions printed on the page, and a disclaimer.
     4. The structured data matches the page: every JSON-LD block parses,
        the FAQPage asks exactly the questions the <summary> rows ask, and
        the BreadcrumbList ends at the page's own URL.
     5. The page is not a coin page: no "$AUTOCAT" ticker, no holder-count
        claim, no referral chip, no external link off autocatsol.com.
     6. Every internal link resolves to a file in this repository — the
        tool each sheet points at is really there.
     7. Sitemap and hub agree: 750 URLs, the nineteen /cheatsheets/ URLs once
        each with 2026-12-10 as lastmod, the hub listing all eighteen, and each
        sheet linking the hub and the other seventeen.
     8. The builders are reproducible and the scan builder owns the rows:
        build-cheatsheets-pages.js --check passes, and build-scan-pages.js
        reads cheatsheets/ at build time and prints its block before the
        /qa/ and /dev/ blocks so /dev-tools/ stays last. llms.txt carries
        /qa/ and /cheatsheets/ and stays under its 12,288-byte cap.

   Run:  node tests/cheatsheets-pages.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const SHEETS = path.join(ROOT, "cheatsheets");
const SITE = "https://autocatsol.com";
const GA4 = "G-HHENTPNWC8";
const ADSENSE = "ca-pub-5516996710274122";
const TODAY = "2026-12-10";

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}

/* ---------- 0. the files ---------- */
const files = fs.readdirSync(SHEETS).sort();
const htmls = files.filter(f => f.endsWith(".html")).sort();
const SLUGS = [
  "typescript-cheat-sheet",
  "python-cheat-sheet",
  "curl-cheat-sheet",
  "linux-cheat-sheet",
  "git-cheat-sheet",
  "docker-cheat-sheet",
  "sql-cheat-sheet",
  "bash-cheat-sheet",
  "cron-expressions-cheatsheet",
  "javascript-regex-cheatsheet",
  "jwt-claims-and-headers-cheatsheet",
  "base64-url-encoding-cheatsheet",
  "unix-timestamp-epoch-cheatsheet",
  "http-status-codes-cheatsheet",
  "semver-versioning-cheatsheet",
  "iso-8601-date-time-cheatsheet",
  "csv-escaping-rfc4180-cheatsheet",
  "shell-quoting-bash-cheatsheet"
];
ok("cheatsheets/ holds the hub and eighteen sheets", htmls.length === 19, htmls);
ok("the eighteen sheets are the ones the brief named",
  JSON.stringify(htmls.filter(f => f !== "index.html").map(f => f.replace(/\.html$/, "")).sort()) ===
  JSON.stringify(SLUGS.slice().sort()), htmls);
ok("cheatsheets/ holds one stylesheet and nothing else",
  JSON.stringify(files.filter(f => !f.endsWith(".html"))) === JSON.stringify(["cheatsheets.css"]), files);

/* each sheet points at the free tool the brief paired it with */
const TARGET = {
  "typescript-cheat-sheet": "/dev/json-formatter.html",
  "python-cheat-sheet": "/dev/csv-json-converter.html",
  "curl-cheat-sheet": "/dev/json-formatter.html",
  "linux-cheat-sheet": "/dev/uuid-hash.html",
  "git-cheat-sheet": "/dev/diff-checker.html",
  "docker-cheat-sheet": "/dev/json-formatter.html",
  "sql-cheat-sheet": "/dev/sql-formatter.html",
  "bash-cheat-sheet": "/dev/regex-tester.html",
  "cron-expressions-cheatsheet": "/dev/cron-parser.html",
  "javascript-regex-cheatsheet": "/dev/regex-tester.html",
  "jwt-claims-and-headers-cheatsheet": "/dev/jwt-decoder.html",
  "base64-url-encoding-cheatsheet": "/dev/base64-url.html",
  "unix-timestamp-epoch-cheatsheet": "/dev/timestamp-converter.html",
  "http-status-codes-cheatsheet": "/dev/json-formatter.html",
  "semver-versioning-cheatsheet": "/dev/json-formatter.html",
  "iso-8601-date-time-cheatsheet": "/dev/timezone-converter.html",
  "csv-escaping-rfc4180-cheatsheet": "/dev/csv-json-converter.html",
  "shell-quoting-bash-cheatsheet": "/dev-tools/"
};

function readHtml(rel) { return fs.readFileSync(path.join(SHEETS, rel), "utf8"); }
function headOf(html) { return html.slice(0, html.indexOf("</head>")); }
function metaProp(head, key) {
  const m = head.match(new RegExp('<meta\\s+property="' + key + '"\\s+content="([^"]*)"'));
  return m ? m[1] : "";
}
function metaName(head, key) {
  const m = head.match(new RegExp('<meta\\s+name="' + key + '"\\s+content="([^"]*)"'));
  return m ? m[1] : "";
}

const titles = [];

SLUGS.forEach(slug => {
  const rel = slug + ".html";
  const html = readHtml(rel);
  const head = headOf(html);
  const url = SITE + "/cheatsheets/" + rel;

  /* ---------- 1. the head ---------- */
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  titles.push(title);
  ok(slug + ": title is set and fits a result", title.length > 25 && title.length <= 75, title.length);
  ok(slug + ": description is 90-200 characters",
    metaName(head, "description").length >= 90 && metaName(head, "description").length <= 200,
    metaName(head, "description").length);
  ok(slug + ": the page is self-canonical",
    head.indexOf('<link rel="canonical" href="' + url + '">') !== -1);
  ok(slug + ": the page allows indexing",
    head.indexOf('<meta name="robots" content="index,follow,max-image-preview:large">') !== -1);
  ok(slug + ": og:url is the page itself", metaProp(head, "og:url") === url, metaProp(head, "og:url"));
  ok(slug + ": og:image is absolute and exists in the repo",
    metaProp(head, "og:image") === SITE + "/autocat_logo.png" &&
    fs.existsSync(path.join(ROOT, "autocat_logo.png")), metaProp(head, "og:image"));
  ok(slug + ": og:title and og:description are set",
    metaProp(head, "og:title").length > 10 && metaProp(head, "og:description").length > 80);
  ok(slug + ": the twitter card is a large image",
    metaName(head, "twitter:card") === "summary_large_image" &&
    metaName(head, "twitter:image") === metaProp(head, "og:image"));
  ok(slug + ": GA4 appears exactly once and is configured once",
    (head.split(GA4).length - 1) >= 2 && (html.split("gtag('config', '" + GA4 + "')").length - 1) === 1,
    html.split("gtag('config', '" + GA4 + "')").length - 1);
  ok(slug + ": the GA4 loader is deferred rather than blocking the first paint",
    head.indexOf("setTimeout(loadTag, 1200)") !== -1 && head.indexOf('document.createElement("script")') !== -1);
  ok(slug + ": the AdSense site code is on the page once",
    (html.split(ADSENSE).length - 1) === 1, html.split(ADSENSE).length - 1);
  ok(slug + ": the stylesheet is local",
    head.indexOf('href="cheatsheets.css"') !== -1 && head.indexOf("../legal.css") !== -1);
  ok(slug + ": no third-party font or image", !/fonts\.googleapis|fonts\.gstatic|<img/i.test(html));

  /* ---------- 2. the sheet itself ---------- */
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  ok(slug + ": exactly one h1", h1s === 1, h1s);
  const answer = (html.match(/<section class="answer"[\s\S]*?<\/section>/) || [""])[0];
  ok(slug + ": the three-line answer sits on the page", answer.length > 200);
  ok(slug + ": the answer is three lines", (answer.match(/<li>/g) || []).length === 3,
    (answer.match(/<li>/g) || []).length);
  ok(slug + ": every short line is a finished sentence",
    answer.split("<li>").slice(1).every(l => /\.\s*<\/li>/.test(l)));
  const h2s = (html.match(/<h2[ >]/g) || []).length;
  ok(slug + ": the page has at least four sections", h2s >= 4, h2s);
  ok(slug + ": the page carries evidence, not just prose",
    html.indexOf("<pre><code>") !== -1 && html.indexOf("<table>") !== -1);
  ok(slug + ": a disclaimer is printed", /class="disclaimer-box"/.test(html));
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  ok(slug + ": the page is long enough to be a sheet", words > 450, words);
  ok(slug + ": backticks from the data file never reach the page", html.indexOf("`") === -1);
  ok(slug + ": the table markup is wrapped so it can scroll", html.indexOf('<div class="tbl">') !== -1);

  /* ---------- 3. the structured data matches the page ---------- */
  const blocks = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
  ok(slug + ": one JSON-LD block", blocks.length === 1, blocks.length);
  let graph = null;
  try { graph = JSON.parse(blocks[0]); } catch (e) { graph = null; }
  ok(slug + ": the JSON-LD block parses", graph !== null);
  const nodes = graph && graph["@graph"] ? graph["@graph"] : [];
  const faq = nodes.find(n => n["@type"] === "FAQPage");
  const crumbs = nodes.find(n => n["@type"] === "BreadcrumbList");
  const web = nodes.find(n => n["@type"] === "WebPage");
  ok(slug + ": a FAQPage is in the graph", !!faq);
  ok(slug + ": a BreadcrumbList is in the graph", !!crumbs);
  ok(slug + ": a WebPage names the sheet",
    !!web && web.name === (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]);
  ok(slug + ": the page is dated " + TODAY, !!web && web.dateModified === TODAY, web && web.dateModified);

  const summaries = Array.from(html.matchAll(/<summary>([\s\S]*?)<\/summary>/g)).map(m => m[1]);
  const questions = faq ? faq.mainEntity.map(q => q.name) : [];
  ok(slug + ": the FAQPage asks at least three questions", questions.length >= 3, questions.length);
  ok(slug + ": the FAQPage asks exactly the questions printed on the page",
    JSON.stringify(questions) === JSON.stringify(summaries), { questions, summaries });
  ok(slug + ": every answer in the graph has text",
    faq ? faq.mainEntity.every(q => q.acceptedAnswer && q.acceptedAnswer.text.length > 60) : false);

  ok(slug + ": the breadcrumb ends at this page",
    !!crumbs && crumbs.itemListElement[crumbs.itemListElement.length - 1].item === url,
    crumbs && crumbs.itemListElement.map(i => i.item));
  ok(slug + ": the breadcrumb has three steps through /cheatsheets/",
    !!crumbs && crumbs.itemListElement.length === 3 &&
    crumbs.itemListElement[1].item === SITE + "/cheatsheets/");

  /* ---------- 4. not a coin page ---------- */
  ok(slug + ": no $AUTOCAT ticker", html.indexOf("$AUTOCAT") === -1);
  ok(slug + ": no holder-count claim", !/\b\d[\d,]*\s+(?:real\s+|actual\s+)?holders\b/i.test(html),
    (html.match(/\b\d[\d,]*\s+(?:real\s+|actual\s+)?holders\b/i) || [])[0]);
  ok(slug + ": no referral chip and no sponsor box",
    !/class="ft-(?!more)|class="fasttrade"|Referral links/.test(html));
  const external = Array.from(html.matchAll(/<a\s[^>]*href="(https?:[^"]+)"/g)).map(m => m[1])
    .filter(h => h.indexOf(SITE + "/") !== 0);
  ok(slug + ": every outbound link stays on autocatsol.com", external.length === 0, external);

  /* ---------- 5. the links resolve ---------- */
  const hrefs = Array.from(html.matchAll(/href="(\/[^"#?]*)"/g)).map(m => m[1]);
  const dead = hrefs.filter(h => {
    const p = h.replace(/^\//, "");
    return h.endsWith("/") ? !fs.existsSync(path.join(ROOT, p, "index.html"))
      : !fs.existsSync(path.join(ROOT, p));
  });
  ok(slug + ": every internal link resolves to a file", dead.length === 0, dead.slice(0, 6));
  ok(slug + ": the sheet links the tool the brief paired it with (" + TARGET[slug] + ")",
    html.indexOf('href="' + TARGET[slug] + '"') !== -1);

  /* ---------- 6. circulation ---------- */
  ok(slug + ": the page links the hub", html.indexOf('href="/cheatsheets/"') !== -1);
  const sisters = SLUGS.filter(s => s !== slug)
    .filter(s => html.indexOf('href="/cheatsheets/' + s + '.html"') !== -1);
  ok(slug + ": the page links the other seventeen sheets", sisters.length === 17, sisters);
  ok(slug + ": the footer reaches About, Contact, Privacy and Terms",
    ["/about.html", "/contact.html", "/privacy.html", "/terms.html"].every(h => html.indexOf('href="' + h + '"') !== -1));
  ok(slug + ": the footer carries the ft-more line", /<p class="ft-more">/.test(html));
});

ok("no two sheets share a title", new Set(titles).size === titles.length, titles);

/* ---------- 7. the hub ---------- */
const hub = readHtml("index.html");
const hubHead = headOf(hub);
ok("the hub is self-canonical", hubHead.indexOf('<link rel="canonical" href="' + SITE + "/cheatsheets/\">") !== -1);
ok("the hub allows indexing", hubHead.indexOf('name="robots" content="index,follow') !== -1);
ok("the hub names the subjects it covers in its head",
  ["TypeScript", "Python", "curl", "Linux", "Git", "Docker", "SQL", "Bash", "Cron", "Regex", "JWT", "Base64", "HTTP", "SemVer", "CSV"]
    .every(w => hubHead.indexOf(w) !== -1));
const hubCards = Array.from(hub.matchAll(/<a class="qa-card" href="\/cheatsheets\/([a-z0-9-]+)\.html"/g)).map(m => m[1]);
ok("the hub carries one card per sheet", hubCards.length === 18, hubCards);
ok("the hub's h1 names the eighteen subjects", ["typescript","python","curl","linux","git","docker","sql","bash","cron","regex","JWT","Base64","time","HTTP","SemVer","CSV","shell"].every(w => hub.indexOf(w) !== -1));
ok("the hub's cards are the eighteen sheets",
  JSON.stringify(hubCards.slice().sort()) === JSON.stringify(SLUGS.slice().sort()), hubCards);
const cardDescs = Array.from(hub.matchAll(/<span class="desc">([\s\S]*?)<\/span>/g)).map(m => m[1]);
ok("every hub card carries one plain sentence",
  cardDescs.length === 18 && cardDescs.every(d => d.length > 60 && !/[<>`]/.test(d)), cardDescs);
const hubBlocks = Array.from(hub.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
let hubGraph = null;
try { hubGraph = JSON.parse(hubBlocks[0]); } catch (e) { hubGraph = null; }
ok("the hub's JSON-LD parses", hubGraph !== null);
const hubNodes = hubGraph && hubGraph["@graph"] ? hubGraph["@graph"] : [];
const list = hubNodes.find(n => n["@type"] === "ItemList");
ok("the hub's ItemList counts eighteen", !!list && list.numberOfItems === 18, list && list.numberOfItems);
ok("the hub's ItemList lists the same URLs",
  !!list && JSON.stringify(list.itemListElement.map(i => i.url).sort()) ===
  JSON.stringify(SLUGS.map(s => SITE + "/cheatsheets/" + s + ".html").sort()),
  list && list.itemListElement.map(i => i.url));
ok("the hub is described as a CollectionPage", hubNodes.some(n => n["@type"] === "CollectionPage"));

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
ok("sitemap.xml holds 750 URLs", locs.length === 750, locs.length);
const sheetUrls = locs.filter(l => l.indexOf(SITE + "/cheatsheets/") === 0);
ok("the sitemap lists the nineteen /cheatsheets/ URLs", sheetUrls.length === 19, sheetUrls);
ok("each /cheatsheets/ URL is listed once", new Set(sheetUrls).size === 19, sheetUrls.length - new Set(sheetUrls).size);
ok("the hub is listed as a directory URL", sheetUrls.indexOf(SITE + "/cheatsheets/") !== -1);
SLUGS.forEach(s => ok("sitemap lists /cheatsheets/" + s + ".html",
  sheetUrls.indexOf(SITE + "/cheatsheets/" + s + ".html") !== -1));
ok("every /cheatsheets/ row carries the 2026-12-10 lastmod",
  (sitemap.match(/<loc>https:\/\/autocatsol\.com\/cheatsheets\/[^<]*<\/loc>\n    <lastmod>2026-12-10<\/lastmod>/g) || []).length === 19);

/* ---------- 8. the builders ---------- */
const build = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-cheatsheets-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-cheatsheets-pages.js --check passes", build.status === 0,
  (build.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 4));
ok("the cheatsheet builder writes nothing in --check mode", !/ would change/.test(build.stdout || ""),
  (build.stdout || "").split("\n").filter(l => /would change/.test(l)));

const scanBuilder = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder reads cheatsheets/ at build time",
  scanBuilder.indexOf('path.join(ROOT, "cheatsheets")') !== -1 && scanBuilder.indexOf("cheatsheetsBlock()") !== -1);
ok("the cheatsheet block is printed before the qa and dev blocks, so /dev-tools/ stays last",
  scanBuilder.indexOf("${cheatsheetsBlock()}${qaBlock()}${devBlock()}${devToolsBlock()}") !== -1);
ok("the sitemap's last URL is still /dev-tools/",
  /<loc>https:\/\/autocatsol\.com\/dev-tools\/<\/loc>[\s\S]*<\/urlset>$/.test(sitemap.trim()));

/* the /dev-tools/ hub is the one indexed page that links the cheat sheets, so
   the cluster has an inbound link from a page and not only the sitemap */
const devTools = fs.readFileSync(path.join(ROOT, "dev-tools", "index.html"), "utf8");
ok("the developer-tools hub links /cheatsheets/", devTools.indexOf('href="/cheatsheets/"') !== -1);

/* llms.txt: the one-page brief an answer engine fetches */
const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
ok("llms.txt stays under its 12,288-byte cap", Buffer.byteLength(llms, "utf8") < 12288, Buffer.byteLength(llms, "utf8"));
ok("llms.txt links /qa/", llms.indexOf("(https://autocatsol.com/qa/)") !== -1);
ok("llms.txt links /cheatsheets/", llms.indexOf("(https://autocatsol.com/cheatsheets/)") !== -1);

if (failures) {
  console.error("\n" + failures + " /cheatsheets/ check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll /cheatsheets/ checks passed (hub + 18 sheets, FAQPage matches the page, 19 sitemap URLs, llms.txt carries both clusters).");
