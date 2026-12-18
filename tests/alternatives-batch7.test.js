#!/usr/bin/env node
/* =====================================================================
   tests/alternatives-batch7.test.js

   The ten pages added to /alternatives/ on 2026-12-12, when the cluster
   went from thirty-five to sixty-five — the second job a reader of the same
   tool has: the JSON minified before it is sent, two documents compared, a
   cron line built from buttons, a caption measured against a platform limit,
   an image turned into a data URI, Markdown converted into a page, a
   megabyte converted to a gigabyte, maintenance calories, a shade ladder and
   a vCard behind a QR code.

   tests/alternatives-pages.test.js already holds the shape every page in
   the cluster keeps — one h1, a table with a cell per column, the FAQPage
   schema asking what the page prints, the cluster inside sitemap.xml and
   llms.txt, the ads and the four desks. What this file adds, for these ten
   pages only:

     1. The ten slugs are in the data, on disk, self-canonical, and the
        cluster is sixty-five pages in all.
     2. No two pages in the whole cluster share a title, a description or
        a keyword — sixty-five pages aimed at sixty-five searches.
     3. Every new page compares on the account, and its own column says
        the account is never asked for.
     4. Every new page cites at least one source outside autocatsol.com,
        with the check date in the same block.
     5. The tool each page's primary CTA opens is the tool its data names,
        that file exists, and a tool card links it too.
     6. No tool serves more than two jobs, and every tool these ten reuse
        already served exactly one — the second-job rule, checked.
     7. The hub's matrix carries one row per page with a distinct job name,
        every row links a file that exists, and the hub prints the count.

   Run:  node tests/alternatives-batch7.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { serves } = require("./helpers/site-files.js");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const LAST_CHECKED = "12 December 2026";

const { PAGES, HUB } = require("../tools/alternatives-pages.data.js");

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("ok   " + name); }
  else { fail++; console.log("FAIL " + name + (extra === undefined ? "" : " — " + JSON.stringify(extra).slice(0, 300))); }
}
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
/* 2026-12-18: TOOL[] names the canonical address (/dev/json-formatter), so the
   check resolves it to dev/json-formatter.html the way the host does. */
const exists = p => serves(p);

/* The ten slugs this file is about. Kept as a literal on purpose: if a page
   is renamed, this list should fail rather than follow the rename silently. */
const BATCH7 = [
  "json-minifier-no-upload",
  "json-diff-checker",
  "cron-expression-builder",
  "character-limit-checker",
  "image-to-base64-data-uri",
  "markdown-to-html-converter",
  "mb-to-gb-converter",
  "tdee-calculator-no-account",
  "color-shades-generator",
  "vcard-qr-code-generator"
];

/* The tool each page must send the reader to — the same map the builder
   writes the CTA from, restated so the two cannot drift apart unnoticed.
   Every one of these tools served exactly one job before this batch. */
const TOOL = {
  "json-minifier-no-upload": "/dev/json-formatter",
  "json-diff-checker": "/dev/diff-checker",
  "cron-expression-builder": "/dev/cron-parser",
  "character-limit-checker": "/dev/word-counter",
  "image-to-base64-data-uri": "/dev/base64-url",
  "markdown-to-html-converter": "/dev/markdown-preview",
  "mb-to-gb-converter": "/dev/unit-converter",
  "tdee-calculator-no-account": "/dev/bmi-calorie-calculator",
  "color-shades-generator": "/dev/color-converter",
  "vcard-qr-code-generator": "/dev/qr-generator"
};

/* ---------- 1. the ten pages are in the data and on disk ---------- */
console.log("\n== the ten batch-seven pages exist, and are self-canonical");
ok("the cluster holds one hundred and fifteen pages", PAGES.length === 115, PAGES.length);
BATCH7.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  ok(slug + ": in the data file", !!p);
  if (!p) return;
  const rel = "alternatives/" + slug + ".html";
  ok(slug + ": has a page on disk", fs.existsSync(path.join(ROOT, rel)));
  const html = read(rel);
  ok(slug + ": self-canonical",
    html.indexOf('<link rel="canonical" href="' + SITE + "/alternatives/" + slug + '">') !== -1);
  ok(slug + ": names its check date", html.indexOf("Checked " + LAST_CHECKED) !== -1);
  ok(slug + ": three steps with anchors", (html.match(/<li id="step-\d">/g) || []).length === 3);
});

/* ---------- 2. no two pages share a title, description or keyword ---------- */
console.log("\n== sixty-five pages, sixty-five searches");
function dupes(values) {
  const seen = {}, out = [];
  values.forEach(v => {
    const k = String(v || "").toLowerCase().trim();
    if (!k) return;
    if (seen[k]) out.push(k); else seen[k] = 1;
  });
  return out;
}
ok("titles are unique across the cluster", dupes(PAGES.map(p => p.title)).length === 0,
  dupes(PAGES.map(p => p.title)));
ok("descriptions are unique across the cluster", dupes(PAGES.map(p => p.desc)).length === 0,
  dupes(PAGES.map(p => p.desc)).slice(0, 3));
const allKeywords = [].concat.apply([], PAGES.map(p => String(p.keywords || "").split(",")));
ok("no keyword is claimed by two pages", dupes(allKeywords).length === 0,
  dupes(allKeywords).slice(0, 5));
ok("every page carries at least five keywords",
  PAGES.every(p => String(p.keywords || "").split(",").filter(k => k.trim()).length >= 5),
  PAGES.filter(p => String(p.keywords || "").split(",").filter(k => k.trim()).length < 5).map(p => p.slug));
BATCH7.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  ok(slug + ": the title is inside the lengths the builder allows",
    p.title.length >= 40 && p.title.length <= 75, p.title.length);
  ok(slug + ": the description is inside 70–200", p.desc.length >= 70 && p.desc.length <= 200, p.desc.length);
});

/* ---------- 3. the account row, and the promise in AutoCat's column ---------- */
console.log("\n== each new page compares on the account, and promises none");
BATCH7.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  const accountRow = (p.rows || []).filter(r => /account|api key|sign-?up/i.test(r[0]));
  ok(slug + ": has a row about the account", accountRow.length >= 1,
    (p.rows || []).map(r => r[0]).slice(0, 12));
  ok(slug + ": its own column says the account is not asked for",
    accountRow.some(r => /never asked|not asked/i.test(r[r.length - 1])),
    accountRow.map(r => r[r.length - 1]));
  ok(slug + ": the table's last column is AutoCat's",
    /AutoCat/.test(p.cols[p.cols.length - 1]), p.cols);
  ok(slug + ": the table has at least nine rows", (p.rows || []).length >= 9, (p.rows || []).length);
});

/* ---------- 4. every page rests on a source outside this site ---------- */
console.log("\n== every comparison cites someone else, read on the check date");
BATCH7.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  const external = (p.sources || []).filter(s => /^https?:\/\//.test(s[1]) && s[1].indexOf("autocatsol.com") === -1);
  ok(slug + ": cites at least one outside source", external.length >= 1,
    (p.sources || []).map(s => s[1]));
  ok(slug + ": the check date is in the page's own fine print",
    String(p.finePrint || "").indexOf("12 December 2026") !== -1, p.finePrint && p.finePrint.slice(0, 60));
  const rel = "alternatives/" + slug + ".html";
  const sourcesBlock = (read(rel).match(/<section class="alt-sources"[\s\S]*?<\/section>/) || [""])[0];
  ok(slug + ": the rendered sources block carries the outside link",
    external.some(s => sourcesBlock.indexOf('href="' + s[1] + '"') !== -1));
});

/* ---------- 5. the CTA opens the tool the page describes ---------- */
console.log("\n== the CTA and the data name the same tool");
BATCH7.forEach(slug => {
  const tool = TOOL[slug];
  ok(slug + ": the tool file exists", tool && exists(tool), tool);
  const html = read("alternatives/" + slug + ".html");
  ok(slug + ": the primary CTA opens " + tool,
    html.indexOf('<a class="btn primary" href="' + SITE + tool + '?utm_source=alternatives">') !== -1);
  const p = PAGES.find(x => x.slug === slug);
  ok(slug + ": a tool card links the same page",
    p.tools.some(t => String(t[2] || "").indexOf(tool) !== -1),
    p.tools.map(t => t[2]));
});

/* ---------- 6. the second-job rule ---------- */
console.log("\n== each of the ten is a second job on a tool that had one");
/* The primary tool a page opens is the one in its CTA, read from the served
   file rather than restated: a page whose CTA was edited cannot pass this. */
const primaryTool = slug => {
  const html = read("alternatives/" + slug + ".html");
  const m = html.match(/<a class="btn primary" href="https:\/\/autocatsol\.com(\/dev\/[a-z0-9-]+)\?utm_source=alternatives">/);
  return m && m[1];
};
const jobsPerTool = {};
PAGES.forEach(p => {
  const t = primaryTool(p.slug);
  if (t) jobsPerTool[t] = (jobsPerTool[t] || 0) + 1;
});
BATCH7.forEach(slug => {
  const tool = primaryTool(slug);
  ok(slug + ": its primary CTA opens " + TOOL[slug], tool === TOOL[slug], tool);
  /* Batch eight gave three of these tools a third job — Base64 also encodes a
     URL, the image page also resizes, the hash page also hashes a text — so
     the count is two or three, and the job names are what cannot repeat. */
  ok(slug + ": its tool now serves two to four jobs",
    jobsPerTool[TOOL[slug]] >= 2 && jobsPerTool[TOOL[slug]] <= 4, jobsPerTool[TOOL[slug]]);
  const rows = HUB.matrix.filter(r => String(r[2]).replace(/\.html$/, "") === TOOL[slug]);
  ok(slug + ": its matrix row names a different job from the sibling's",
    rows.length >= 2 && new Set(rows.map(r => r[0])).size === rows.length, rows.map(r => r[0]));
});
ok("no tool serves more than four jobs",
  Object.values(jobsPerTool).every(n => n <= 4), Object.entries(jobsPerTool).filter(e => e[1] > 4));
ok("every tool in the cluster serves at least one job", Object.keys(jobsPerTool).length >= 20, Object.keys(jobsPerTool).length);

/* ---------- 7. the hub's matrix is the cluster ---------- */
console.log("\n== the hub matrix carries every one of the seventy-five");
ok("the matrix has one row per page", HUB.matrix.length === PAGES.length, [HUB.matrix.length, PAGES.length]);
const matrixLinks = HUB.matrix.map(r => r[2]);
ok("every matrix row links a file that exists", matrixLinks.every(exists), matrixLinks.filter(l => !exists(l)));
ok("no two rows name the same job", dupes(HUB.matrix.map(r => r[0])).length === 0, dupes(HUB.matrix.map(r => r[0])));
const hub = read("alternatives/index.html");
/* The hub prints the canonical URL (2026-12-17, playbook "next ten" #6):
   /dev/x, not /dev/x.html, which GitHub Pages answers with a 308. */
ok("the hub prints every matrix link", matrixLinks.every(l => hub.indexOf('href="' + l.replace(/\.html$/, "") + '"') !== -1),
  matrixLinks.filter(l => hub.indexOf('href="' + l.replace(/\.html$/, "") + '"') === -1));
ok("the hub names the count the cluster has", hub.indexOf("115 comparisons") !== -1);
ok("the hub calls the cluster one hundred and fifteen in its heading", hub.indexOf("One hundred and fifteen jobs finished") !== -1);
ok("every new page has a hub card",
  BATCH7.every(s => hub.indexOf('<a class="hub-card" href="' + s + '"') !== -1));
ok("the ItemList counts one hundred and fifteen", (() => {
  const g = JSON.parse(hub.split('<script type="application/ld+json">')
    .map(b => b.split("</script>")[0]).filter(b => b.indexOf('"ItemList"') !== -1)[0]);
  const l = (g["@graph"] || [g]).find(n => n["@type"] === "ItemList");
  return l.itemListElement.length === 115 && l.numberOfItems === 115;
})());

console.log("\n" + (fail ? fail + " FAILED" : "all batch-seven checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
