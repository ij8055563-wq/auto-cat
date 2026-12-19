#!/usr/bin/env node
/* =====================================================================
   tests/alternatives-batch14.test.js

   The last ten pages of /alternatives/: the cluster went from one
   hundred and five to one hundred and fifteen on 2026-12-12, and every
   tool that carried four jobs was already full. So each of these ten is
   the question behind a page the cluster already had, placed on a tool
   that still had a slot:

     extract-pages-from-pdf       the extraction behind the merge
     iso-8601-date-format         the number behind an ISO string
     phone-number-regex           the digits behind a regex tester
     cron-every-5-minutes         the step behind a cron line
     healthy-weight-for-height    the range behind a BMI
     utm-parameters-list          the sixth parameter behind the builder
     token-unlock-calculator      the emission behind a valuation
     five-minute-timer            the block behind a focus timer
     utc-to-kst-converter         the nine hours behind a zone
     solana-transaction-fee       the two fees behind a transaction

   tests/alternatives-pages.test.js already holds the shape every page in
   the cluster keeps. What this file adds:

     1. The ten slugs are in the data, on disk, self-canonical, and the
        cluster is one hundred and fifteen pages in all.
     2. No two of the one hundred and fifteen share a title, a
        description or a keyword.
     3. Every new page compares on the account, and its own column says
        the account is never asked for.
     4. Every new page cites two sources outside autocatsol.com, with the
        check date in its own fine print and in the rendered block.
     5. The tool each page's primary CTA opens is the tool its data names,
        that file exists, and a tool card links it too.
     6. The tool arithmetic after this batch: twenty tools sit at four
        jobs, eleven at three and one at two — the cluster's last two
        slots — with none above four, and every matrix row on a shared
        tool naming a different job.
     7. The hub's matrix carries one row per page under an ItemList of
        one hundred and fifteen.
     8. sitemap.xml moves to 1035 URLs, the home roadmap and the six
        language packs follow it, and llms.txt carries the hub URL plus a
        single comma-separated line of every slug inside both budgets.

   Run:  node tests/alternatives-batch14.test.js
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

/* The ten slugs this file is about, as a literal: a renamed page should
   fail here rather than follow the rename silently. */
const BATCH14 = [
  "extract-pages-from-pdf",
  "iso-8601-date-format",
  "phone-number-regex",
  "cron-every-5-minutes",
  "healthy-weight-for-height",
  "utm-parameters-list",
  "token-unlock-calculator",
  "five-minute-timer",
  "utc-to-kst-converter",
  "solana-transaction-fee"
];

/* The tool each page must send the reader to, and how many jobs that tool
   carried before this batch and after it. */
const TOOL = {
  "extract-pages-from-pdf": ["/dev/pdf-merge", 3, 4],
  "iso-8601-date-format": ["/dev/timestamp-converter", 3, 4],
  "phone-number-regex": ["/dev/regex-tester", 3, 4],
  "cron-every-5-minutes": ["/dev/cron-parser", 3, 4],
  "healthy-weight-for-height": ["/dev/bmi-calorie-calculator", 3, 4],
  "utm-parameters-list": ["/dev/utm-builder", 3, 4],
  "token-unlock-calculator": ["/dev/fdv-calculator", 3, 4],
  "five-minute-timer": ["/dev/pomodoro-timer", 3, 4],
  "utc-to-kst-converter": ["/dev/timezone-converter", 2, 3],
  "solana-transaction-fee": ["/dev/priority-fee", 2, 3]
};

/* ---------- 1. the ten pages are in the data and on disk ---------- */
console.log("\n== the ten batch-fourteen pages exist, and are self-canonical");
ok("the cluster holds one hundred and fifteen pages", PAGES.length === 115, PAGES.length);
BATCH14.forEach(slug => {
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
  ok(slug + ": title is 40–75 characters", p.title.length >= 40 && p.title.length <= 75, p.title.length);
  ok(slug + ": description is inside 70–200", p.desc.length >= 70 && p.desc.length <= 200, p.desc.length);
});

/* ---------- 2. no two pages share a title, description or keyword ---------- */
console.log("\n== one hundred and fifteen pages, one hundred and fifteen searches");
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
ok("every new page claims six keywords of its own",
  BATCH14.every(s => String((PAGES.find(x => x.slug === s) || {}).keywords || "").split(",").length === 6),
  BATCH14.filter(s => String((PAGES.find(x => x.slug === s) || {}).keywords || "").split(",").length !== 6));

/* ---------- 3. the account row, and the promise in AutoCat's column ---------- */
console.log("\n== each new page compares on the account, and promises none");
BATCH14.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  const accountRow = (p.rows || []).filter(r => /account|api key|sign-?up|key or account/i.test(r[0]));
  ok(slug + ": has a row about the account", accountRow.length >= 1,
    (p.rows || []).map(r => r[0]).slice(0, 14));
  ok(slug + ": its own column says the account is not asked for",
    accountRow.some(r => /never asked|not asked/i.test(r[r.length - 1])),
    accountRow.map(r => r[r.length - 1]));
  ok(slug + ": the table's last column is AutoCat's",
    /AutoCat/.test(p.cols[p.cols.length - 1]), p.cols);
  ok(slug + ": the table has at least ten rows", (p.rows || []).length >= 10, (p.rows || []).length);
  ok(slug + ": at least three rows carry a concrete number",
    (p.rows || []).filter(r => /\d/.test(r.slice(1).join(" "))).length >= 3,
    (p.rows || []).filter(r => /\d/.test(r.slice(1).join(" "))).length);
  ok(slug + ": six questions in the FAQ", p.faq.length === 6, p.faq.length);
});

/* ---------- 4. every page rests on sources outside this site ---------- */
console.log("\n== every comparison cites someone else, read on the check date");
BATCH14.forEach(slug => {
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
BATCH14.forEach(slug => {
  const tool = TOOL[slug][0];
  ok(slug + ": the tool file exists", tool && exists(tool), tool);
  const html = read("alternatives/" + slug + ".html");
  ok(slug + ": the primary CTA opens " + tool,
    html.indexOf('<a class="btn primary" href="' + SITE + tool + '?utm_source=alternatives">') !== -1);
  const p = PAGES.find(x => x.slug === slug);
  ok(slug + ": a tool card links the same page",
    p.tools.some(t => String(t[2] || "").indexOf(tool) !== -1),
    p.tools.map(t => t[2]));
});

/* ---------- 6. the tool cap after this batch ---------- */
console.log("\n== four jobs is still the ceiling, and twenty tools sit at it");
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
BATCH14.forEach(slug => {
  const [tool, before, after] = TOOL[slug];
  ok(slug + ": its primary CTA opens " + tool, primaryTool(slug) === tool, primaryTool(slug));
  ok(slug + ": its tool went from " + before + " jobs to " + after,
    jobsPerTool[tool] === after && after === before + 1, jobsPerTool[tool]);
  const rows = HUB.matrix.filter(r => String(r[2]).replace(/\.html$/, "") === tool);
  ok(slug + ": every matrix row on that tool names a different job",
    rows.length >= 2 && new Set(rows.map(r => r[0])).size === rows.length, rows.map(r => r[0]));
});
ok("no tool serves more than four jobs",
  Object.values(jobsPerTool).every(n => n <= 4), Object.entries(jobsPerTool).filter(e => e[1] > 4));
ok("twenty tools serve four jobs",
  Object.values(jobsPerTool).filter(n => n === 4).length === 20,
  Object.entries(jobsPerTool).filter(e => e[1] === 4).map(e => e[0]));
ok("eleven tools serve three jobs",
  Object.values(jobsPerTool).filter(n => n === 3).length === 11,
  Object.entries(jobsPerTool).filter(e => e[1] === 3).map(e => e[0]));
ok("one tool still serves two jobs",
  Object.values(jobsPerTool).filter(n => n === 2).length === 1,
  Object.entries(jobsPerTool).filter(e => e[1] === 2).map(e => e[0]));
ok("the cluster reaches every one of its thirty-two tools",
  Object.keys(jobsPerTool).length === 32, Object.keys(jobsPerTool).length);

/* ---------- 7. the hub's matrix is the cluster ---------- */
console.log("\n== the hub matrix carries every one of the one hundred and fifteen");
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
ok("the hub calls the cluster one hundred and fifteen in its heading",
  hub.indexOf("One hundred and fifteen jobs finished") !== -1);
ok("the hub cards a section of one hundred and fifteen jobs",
  hub.indexOf("One hundred and fifteen jobs, one hundred and fifteen pages") !== -1);
ok("every new page has a hub card",
  BATCH14.every(s => hub.indexOf('<a class="hub-card" href="' + s + '"') !== -1));
ok("the ItemList counts one hundred and fifteen", (() => {
  const g = JSON.parse(hub.split('<script type="application/ld+json">')
    .map(b => b.split("</script>")[0]).filter(b => b.indexOf('"ItemList"') !== -1)[0]);
  const l = (g["@graph"] || [g]).find(n => n["@type"] === "ItemList");
  return l.itemListElement.length === 115 && l.numberOfItems === 115;
})());

/* ---------- 8. sitemap, llms.txt and the home chip ---------- */
console.log("\n== the ten are indexed: sitemap, llms.txt, the home footer");
const sitemap = read("sitemap.xml");
ok("sitemap.xml holds 1035 URLs", (sitemap.match(/<loc>/g) || []).length === 1035,
  (sitemap.match(/<loc>/g) || []).length);
BATCH14.forEach(slug => ok("sitemap lists the new page once",
  (sitemap.match(new RegExp("<loc>" + SITE + "/alternatives/" + slug + "</loc>", "g")) || []).length === 1));

const llms = read("llms.txt");
ok("llms.txt carries the hub URL on its own line inside the section",
  llms.indexOf("\n" + SITE + "/alternatives/\n") !== -1);
/* The pages are still one comma-separated line of slugs — the compression
   batch thirteen made, held here at one hundred and fifteen. */
const slugLines = llms.split("\n").filter(l => l.split(",").length > 100);
ok("the pages are one comma-separated line", slugLines.length === 1, slugLines.length);
const llmsSlugs = (slugLines[0] || "").split(",").filter(Boolean);
ok("llms.txt names every page once", llmsSlugs.length === 115 && dupes(llmsSlugs).length === 0, llmsSlugs.length);
BATCH14.forEach(slug => ok("llms.txt lists the new page", llmsSlugs.indexOf(slug) !== -1));
ok("every slug in llms.txt opens a page that exists",
  llmsSlugs.every(s => fs.existsSync(path.join(ROOT, "alternatives", s + ".html"))));
const raw = Buffer.byteLength(llms, "utf8");
const gz = zlib.gzipSync(llms, { level: 9 }).length;
ok("llms.txt keeps its raw budget", raw < 24576, raw);
ok("llms.txt keeps its gzip budget", gz < 8192, gz);
ok("llms.txt counts the cluster as one hundred and fifteen",
  llms.indexOf("115 no-upload alternatives") !== -1 && llms.indexOf("115 jobs") !== -1);
ok("the home footer carries the hub with the new count",
  read("index.html").indexOf('<a href="alternatives/">115 no-upload alternatives</a>') !== -1);
ok("the home roadmap counts the sitemap at 1035",
  read("index.html").indexOf("<b>1035 pages</b> in the sitemap") !== -1);
ok("the six language packs follow the new page count",
  ["es", "id", "ja", "ko", "vi", "zh"].every(l => read("i18n/" + l + ".json").indexOf("1035") !== -1),
  ["es", "id", "ja", "ko", "vi", "zh"].filter(l => read("i18n/" + l + ".json").indexOf("1035") === -1));

console.log("\nllms.txt: " + raw + " raw / " + (24576 - raw) + " bytes under the cap; " +
  gz + " gzipped / " + (8192 - gz) + " bytes under the cap");

console.log("\n" + (fail ? fail + " FAILED" : "all batch-fourteen checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
