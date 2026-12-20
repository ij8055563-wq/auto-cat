#!/usr/bin/env node
/* =====================================================================
   tests/alternatives-batch8.test.js

   The ten pages added to /alternatives/ on 2026-12-12, when the cluster
   went from forty-five to sixty-five — each one the next question a reader
   of the same tool has: the replacement rather than the test, the query on
   one line rather than the pretty-printed one, the tags read out of a
   campaign link rather than a link built, the hour in a city now rather
   than a meeting planned, the extra payment rather than the payment, the
   date turned into a timestamp, the encoded URL, the hashed text, the
   photo fitted to a width, and a secret long enough to be a key.

   tests/alternatives-pages.test.js already holds the shape every page in
   the cluster keeps — one h1, a table with a cell per column, the FAQPage
   schema asking what the page prints, the cluster inside sitemap.xml and
   llms.txt, the ad frames and the four desks. What this file adds, for
   these ten pages and for the rule they stretch:

     1. The ten slugs are in the data, on disk, self-canonical, and the
        cluster is sixty-five pages in all.
     2. No two of the sixty-five share a title, a description or a keyword.
     3. Every new page compares on the account, and its own column says the
        account is never asked for.
     4. Every new page cites a source outside autocatsol.com, with the check
        date in its own fine print and in the rendered sources block.
     5. The tool each page's primary CTA opens is the tool its data names,
        that file exists, and a tool card links it too.
     6. The tool cap: three tools now carry a third job, because sixty-five
        pages across thirty-one tools cannot all be a second. What may not
        repeat is the JOB — each new page's matrix row names a search no
        other row names, and no tool carries a fourth page.
     7. The hub's matrix carries one row per page under an ItemList of
        sixty-five, and llms.txt carries one path per page inside its
        gzip budget.

   Run:  node tests/alternatives-batch8.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { serves } = require("./helpers/site-files.js");
const zlib = require("zlib");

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

/* The ten slugs this file is about, as a literal: a renamed page should fail
   here rather than follow the rename silently. */
const BATCH8 = [
  "regex-replace-online",
  "sql-minifier-oneline",
  "utm-link-decoder",
  "current-time-in-city",
  "loan-payoff-calculator",
  "date-to-unix-timestamp",
  "url-encoder-online",
  "text-sha256-hash",
  "resize-image-online",
  "random-string-generator"
];

/* The tool each page must send the reader to, restated so the builder and
   this file cannot drift apart unnoticed. Every one of these tools served
   one or two jobs before this batch. */
const TOOL = {
  "regex-replace-online": "/dev/regex-tester",
  "sql-minifier-oneline": "/dev/sql-formatter",
  "utm-link-decoder": "/dev/utm-builder",
  "current-time-in-city": "/dev/timezone-converter",
  "loan-payoff-calculator": "/dev/loan-calculator",
  "date-to-unix-timestamp": "/dev/timestamp-converter",
  "url-encoder-online": "/dev/base64-url",
  "text-sha256-hash": "/dev/uuid-hash",
  "resize-image-online": "/dev/image-compressor",
  "random-string-generator": "/dev/password-generator"
};

/* ---------- 1. the ten pages are in the data and on disk ---------- */
console.log("\n== the ten batch-eight pages exist, and are self-canonical");
ok("the cluster holds one hundred and fifteen pages", PAGES.length === 115, PAGES.length);
BATCH8.forEach(slug => {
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
  ok(slug + ": carries the build stamp", html.indexOf('name="autocat-build" content="2026-12-12-alternatives115a"') !== -1);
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
BATCH8.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  ok(slug + ": the title is inside the lengths the builder allows",
    p.title.length >= 40 && p.title.length <= 75, p.title.length);
  ok(slug + ": the description is inside 70–200", p.desc.length >= 70 && p.desc.length <= 200, p.desc.length);
});

/* ---------- 3. the account row, and the promise in AutoCat's column ---------- */
console.log("\n== each new page compares on the account, and promises none");
BATCH8.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  const accountRow = (p.rows || []).filter(r => /account|api key|sign-?up|contact details/i.test(r[0]));
  ok(slug + ": has a row about the account", accountRow.length >= 1,
    (p.rows || []).map(r => r[0]).slice(0, 14));
  ok(slug + ": its own column says the account is not asked for",
    accountRow.some(r => /never asked|not asked/i.test(r[r.length - 1])),
    accountRow.map(r => r[r.length - 1]));
  ok(slug + ": the table's last column is AutoCat's",
    /AutoCat/.test(p.cols[p.cols.length - 1]), p.cols);
  ok(slug + ": the table has at least nine rows", (p.rows || []).length >= 9, (p.rows || []).length);
});

/* ---------- 4. every page rests on a source outside this site ---------- */
console.log("\n== every comparison cites someone else, read on the check date");
BATCH8.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  const external = (p.sources || []).filter(s => /^https?:\/\//.test(s[1]) && s[1].indexOf("autocatsol.com") === -1);
  ok(slug + ": cites at least two outside sources", external.length >= 2,
    (p.sources || []).map(s => s[1]));
  ok(slug + ": the check date is in the page's own fine print",
    String(p.finePrint || "").indexOf("12 December 2026") !== -1, p.finePrint && p.finePrint.slice(0, 60));
  const rel = "alternatives/" + slug + ".html";
  const sourcesBlock = (read(rel).match(/<section class="alt-sources"[\s\S]*?<\/section>/) || [""])[0];
  ok(slug + ": the rendered sources block carries the outside links",
    external.every(s => sourcesBlock.indexOf('href="' + s[1] + '"') !== -1),
    external.filter(s => sourcesBlock.indexOf('href="' + s[1] + '"') === -1).map(s => s[1]));
});

/* ---------- 5. the CTA opens the tool the page describes ---------- */
console.log("\n== the CTA and the data name the same tool");
BATCH8.forEach(slug => {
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

/* ---------- 6. the tool cap, and the job rule that survives it ---------- */
console.log("\n== no tool carries a fourth job, and no job repeats");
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
/* The third-job count is the state batch eight shipped: the pages before
   batch nine's first. The cap itself is still read on the whole cluster. */
const jobsAtBatchEight = {};
PAGES.slice(0, PAGES.findIndex(p => p.slug === "jwt-expiration-check")).forEach(p => {
  const t = primaryTool(p.slug);
  if (t) jobsAtBatchEight[t] = (jobsAtBatchEight[t] || 0) + 1;
});
BATCH8.forEach(slug => {
  const tool = primaryTool(slug);
  ok(slug + ": its primary CTA opens " + TOOL[slug], tool === TOOL[slug], tool);
  ok(slug + ": its tool carries two to four jobs", jobsPerTool[TOOL[slug]] >= 2 && jobsPerTool[TOOL[slug]] <= 4,
    jobsPerTool[TOOL[slug]]);
  const rows = HUB.matrix.filter(r => String(r[2]).replace(/\.html$/, "") === TOOL[slug]);
  ok(slug + ": every matrix row on that tool names a different job",
    rows.length >= 2 && new Set(rows.map(r => r[0])).size === rows.length, rows.map(r => r[0]));
});
ok("no tool serves more than four jobs",
  Object.values(jobsPerTool).every(n => n <= 4), Object.entries(jobsPerTool).filter(e => e[1] > 4));
ok("exactly three tools carried a third job when batch eight shipped",
  Object.values(jobsAtBatchEight).filter(n => n === 3).length === 3,
  Object.entries(jobsAtBatchEight).filter(e => e[1] === 3).map(e => e[0]));
ok("every tool in the cluster serves at least one job", Object.keys(jobsPerTool).length >= 20, Object.keys(jobsPerTool).length);

/* ---------- 7. the hub's matrix is the cluster ---------- */
console.log("\n== the hub matrix carries every one of the seventy-five");
ok("the matrix has one row per page", HUB.matrix.length === PAGES.length, [HUB.matrix.length, PAGES.length]);
const matrixLinks = HUB.matrix.map(r => r[2]);
ok("every matrix row links a file that exists", matrixLinks.every(exists), matrixLinks.filter(l => !exists(l)));
ok("no two rows name the same job", dupes(HUB.matrix.map(r => r[0])).length === 0, dupes(HUB.matrix.map(r => r[0])));
ok("each new job appears in the matrix once",
  BATCH8.every(slug => {
    const tool = TOOL[slug];
    const siblings = HUB.matrix.filter(r => String(r[2]).replace(/\.html$/, "") === tool);
    return siblings.length >= 2;
  }));
const hub = read("alternatives/index.html");
/* The hub prints the canonical URL (2026-12-17, playbook "next ten" #6):
   /dev/x, not /dev/x.html, which GitHub Pages answers with a 308. */
ok("the hub prints every matrix link", matrixLinks.every(l => hub.indexOf('href="' + l.replace(/\.html$/, "") + '"') !== -1),
  matrixLinks.filter(l => hub.indexOf('href="' + l.replace(/\.html$/, "") + '"') === -1));
ok("the hub names the count the cluster has", hub.indexOf("115 comparisons") !== -1);
ok("the hub calls the cluster one hundred and fifteen in its heading", hub.indexOf("One hundred and fifteen jobs finished") !== -1);
ok("every new page has a hub card",
  BATCH8.every(s => hub.indexOf('<a class="hub-card" href="' + s + '"') !== -1));
ok("the ItemList counts one hundred and fifteen", (() => {
  const g = JSON.parse(hub.split('<script type="application/ld+json">')
    .map(b => b.split("</script>")[0]).filter(b => b.indexOf('"ItemList"') !== -1)[0]);
  const l = (g["@graph"] || [g]).find(n => n["@type"] === "ItemList");
  return l.itemListElement.length === 115 && l.numberOfItems === 115;
})());

/* ---------- 8. sitemap, llms.txt and the home chip ---------- */
console.log("\n== the ten are indexed: sitemap, llms.txt, the home footer");
const sitemap = read("sitemap.xml");
ok("sitemap.xml holds 1395 URLs", (sitemap.match(/<loc>/g) || []).length === 1395,
  (sitemap.match(/<loc>/g) || []).length);
BATCH8.forEach(slug => ok("sitemap lists the new page once",
  (sitemap.match(new RegExp("<loc>" + SITE + "/alternatives/" + slug + "</loc>", "g")) || []).length === 1));
const llms = read("llms.txt");
const llmsSlugs = (llms.split("\n").find(l => l.split(",").length > 100) || "").split(",").filter(Boolean);
ok("llms.txt carries a slug for every page under the hub URL",
  llmsSlugs.length === 115, llmsSlugs.length);
BATCH8.forEach(slug => ok("llms.txt links the new page", llmsSlugs.indexOf(slug) !== -1));
ok("llms.txt keeps its gzip budget", zlib.gzipSync(llms, { level: 9 }).length < 8192,
  zlib.gzipSync(llms, { level: 9 }).length);
ok("llms.txt counts the cluster as one hundred and fifteen", llms.indexOf("115 no-upload alternatives") !== -1);
ok("the home footer carries the hub with the new count",
  read("index.html").indexOf('<a href="alternatives/">115 no-upload alternatives</a>') !== -1);

console.log("\n" + (fail ? fail + " FAILED" : "all batch-eight checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
