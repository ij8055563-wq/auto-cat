#!/usr/bin/env node
/* =====================================================================
   tests/alternatives-batch12.test.js

   The ten pages added to /alternatives/ on 2026-12-12, when the cluster
   went from eighty-five to ninety-five. Each one is a question the tool
   it links could already answer and no page had asked: one file per page
   out of a PDF, a VAT rate added or taken out, the 280-day due date, the
   cells copied out of Excel, an APR turned into an APY, a diff that
   ignores whitespace, a ten-minute countdown, a QR code on a tagged
   link, keys sorted before a comparison, and a six-digit PIN.

   tests/alternatives-pages.test.js already holds the shape every page in
   the cluster keeps. What this file adds:

     1. The ten slugs are in the data, on disk, self-canonical, and the
        cluster is ninety-five pages in all.
     2. No two of the ninety-five share a title, a description or a
        keyword — ninety-five pages aimed at ninety-five searches.
     3. Every new page compares on the account, and its own column says
        the account is never asked for.
     4. Every new page cites two sources outside autocatsol.com, with the
        check date in its own fine print and in the rendered block.
     5. The tool each page's primary CTA opens is the tool its data names,
        that file exists, and a tool card links it too.
     6. The tool arithmetic after this batch: nine tools sit at four jobs
        and thirteen at three, none above four, and each new page's job
        is a row of its own on the hub.
     7. The hub's matrix carries one row per page under an ItemList of
        ninety-five, and llms.txt carries the hub URL plus a path per
        page inside both its raw and gzip budgets.

   Run:  node tests/alternatives-batch12.test.js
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
const BATCH12 = [
  "split-pdf-into-separate-pages",
  "vat-calculator-add-or-remove",
  "due-date-calculator-from-lmp",
  "excel-to-json-paste-cells",
  "apy-calculator-apr-to-apy",
  "diff-checker-ignore-whitespace",
  "ten-minute-timer",
  "utm-qr-code-generator",
  "sort-json-keys",
  "six-digit-pin-generator"
];

/* The tool each page must send the reader to, and how many jobs that tool
   carried before this batch and after it. */
const TOOL = {
  "split-pdf-into-separate-pages": ["/dev/pdf-merge", 2, 3],
  "vat-calculator-add-or-remove": ["/dev/percentage-calculator", 3, 4],
  "due-date-calculator-from-lmp": ["/dev/date-calculator", 3, 4],
  "excel-to-json-paste-cells": ["/dev/csv-json-converter", 2, 3],
  "apy-calculator-apr-to-apy": ["/dev/compound-interest-calculator", 2, 3],
  "diff-checker-ignore-whitespace": ["/dev/diff-checker", 3, 4],
  "ten-minute-timer": ["/dev/pomodoro-timer", 2, 3],
  "utm-qr-code-generator": ["/dev/utm-builder", 2, 3],
  "sort-json-keys": ["/dev/json-formatter", 2, 3],
  "six-digit-pin-generator": ["/dev/password-generator", 3, 4]
};

/* ---------- 1. the ten pages are in the data and on disk ---------- */
console.log("\n== the ten batch-twelve pages exist, and are self-canonical");
ok("the cluster holds one hundred and fifteen pages", PAGES.length === 115, PAGES.length);
BATCH12.forEach(slug => {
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
console.log("\n== ninety-five pages, ninety-five searches");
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
BATCH12.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  ok(slug + ": claims its own keywords", String(p.keywords || "").split(",").length >= 6,
    String(p.keywords || "").split(",").length);
});

/* ---------- 3. the account row, and the promise in AutoCat's column ---------- */
console.log("\n== each new page compares on the account, and promises none");
BATCH12.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  const accountRow = (p.rows || []).filter(r => /account|api key|sign-?up|key or account/i.test(r[0]));
  ok(slug + ": has a row about the account", accountRow.length >= 1,
    (p.rows || []).map(r => r[0]).slice(0, 14));
  ok(slug + ": its own column says the account is not asked for",
    accountRow.some(r => /never asked/i.test(r[r.length - 1])),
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
BATCH12.forEach(slug => {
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
BATCH12.forEach(slug => {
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
console.log("\n== four jobs is the ceiling, and nine tools sit at it");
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
BATCH12.forEach(slug => {
  const [tool, before, after] = TOOL[slug];
  ok(slug + ": its primary CTA opens " + tool, primaryTool(slug) === tool, primaryTool(slug));
  ok(slug + ": its tool went from " + before + " jobs to at least " + after,
    jobsPerTool[tool] >= after && after === before + 1, jobsPerTool[tool]);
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
console.log("\n== the hub matrix carries every one of the ninety-five");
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
ok("the hub cards a section of one hundred and fifteen jobs", hub.indexOf("One hundred and fifteen jobs, one hundred and fifteen pages") !== -1);
ok("every new page has a hub card",
  BATCH12.every(s => hub.indexOf('<a class="hub-card" href="' + s + '"') !== -1));
ok("the ItemList counts one hundred and fifteen", (() => {
  const g = JSON.parse(hub.split('<script type="application/ld+json">')
    .map(b => b.split("</script>")[0]).filter(b => b.indexOf('"ItemList"') !== -1)[0]);
  const l = (g["@graph"] || [g]).find(n => n["@type"] === "ItemList");
  return l.itemListElement.length === 115 && l.numberOfItems === 115;
})());

/* ---------- 8. sitemap, llms.txt and the home chip ---------- */
console.log("\n== the ten are indexed: sitemap, llms.txt, the home footer");
const sitemap = read("sitemap.xml");
ok("sitemap.xml holds 2495 URLs", (sitemap.match(/<loc>/g) || []).length === 2495,
  (sitemap.match(/<loc>/g) || []).length);
BATCH12.forEach(slug => ok("sitemap lists the new page once",
  (sitemap.match(new RegExp("<loc>" + SITE + "/alternatives/" + slug + "</loc>", "g")) || []).length === 1));
const llms = read("llms.txt");
ok("llms.txt carries the hub URL on its own line inside the section",
  llms.indexOf("\n" + SITE + "/alternatives/\n") !== -1);
const llmsSlugs = (llms.split("\n").find(l => l.split(",").length > 100) || "").split(",").filter(Boolean);
ok("llms.txt carries a slug for every page, once each",
  llmsSlugs.length === 115 && dupes(llmsSlugs).length === 0, llmsSlugs.length);
BATCH12.forEach(slug => ok("llms.txt lists the new page", llmsSlugs.indexOf(slug) !== -1));
ok("every slug in llms.txt opens a page that exists",
  llmsSlugs.every(p => fs.existsSync(path.join(ROOT, "alternatives", p + ".html"))));
ok("llms.txt keeps its raw budget", Buffer.byteLength(llms, "utf8") < 24576, Buffer.byteLength(llms, "utf8"));
ok("llms.txt keeps its gzip budget", zlib.gzipSync(llms, { level: 9 }).length < 8192,
  zlib.gzipSync(llms, { level: 9 }).length);
ok("llms.txt counts the cluster as one hundred and fifteen",
  llms.indexOf("115 no-upload alternatives") !== -1 && llms.indexOf("115 jobs") !== -1);
ok("the home footer carries the hub with the new count",
  read("index.html").indexOf('<a href="alternatives/">115 no-upload alternatives</a>') !== -1);
ok("the home roadmap counts the sitemap at 2495",
  read("index.html").indexOf("<b>2495 pages</b> in the sitemap") !== -1);
ok("the six language packs follow the new page count",
  ["es", "id", "ja", "ko", "vi", "zh"].every(l => read("i18n/" + l + ".json").indexOf("2495") !== -1),
  ["es", "id", "ja", "ko", "vi", "zh"].filter(l => read("i18n/" + l + ".json").indexOf("2495") === -1));

console.log("\n" + (fail ? fail + " FAILED" : "all batch-twelve checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
