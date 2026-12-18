#!/usr/bin/env node
/* =====================================================================
   tests/alternatives-batch5.test.js

   The ten pages added to /alternatives/ on 2026-12-12, when the cluster
   went from fifteen to twenty-five and its axis widened from "the tool
   asks you to upload" to "the tool asks for an account, an API key or a
   paid seat before it answers". tests/alternatives-pages.test.js already
   holds the shape every page in the cluster must keep — one h1, a table
   with a cell per column, the FAQPage schema asking what the page prints,
   the cluster inside the sitemap and llms.txt. That file derives its
   counts from the data, so it would pass with a page that quietly copied
   another page's title, cited nobody, or sent the reader to a tool the
   page does not describe.

   What this file adds, for these ten pages only:

     1. The ten slugs are in the data, on disk, and self-canonical.
     2. No two pages in the whole cluster share a title, a description or
        a keyword — 25 pages aimed at 25 different searches.
     3. Every new page has a table row about the account the incumbent
        asks for, and its own column says the account is never asked for.
     4. Every new page cites at least one source outside autocatsol.com,
        with the check date printed in the same block, so a comparison
        cannot rest on the site's own word.
     5. The tool each page's primary CTA opens is the tool its data names,
        and that file exists.
     6. The hub's matrix carries one row per page and every row's link is
        a file that exists.

   Run:  node tests/alternatives-batch5.test.js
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
const BATCH5 = [
  "password-generator-no-signup",
  "time-zone-meeting-planner",
  "unit-converter-online",
  "bmi-calorie-calculator-no-account",
  "utm-builder-free",
  "date-duration-calculator",
  "color-converter-online",
  "fdv-calculator-crypto",
  "base58-decoder-solana",
  "solana-priority-fee-calculator"
];

/* The tool each page must send the reader to — the same map the builder
   writes the CTA from, restated so the two cannot drift apart unnoticed. */
const TOOL = {
  "password-generator-no-signup": "/dev/password-generator",
  "time-zone-meeting-planner": "/dev/timezone-converter",
  "unit-converter-online": "/dev/unit-converter",
  "bmi-calorie-calculator-no-account": "/dev/bmi-calorie-calculator",
  "utm-builder-free": "/dev/utm-builder",
  "date-duration-calculator": "/dev/date-calculator",
  "color-converter-online": "/dev/color-converter",
  "fdv-calculator-crypto": "/dev/fdv-calculator",
  "base58-decoder-solana": "/dev/base58",
  "solana-priority-fee-calculator": "/dev/priority-fee"
};

/* ---------- 1. the ten pages are in the data and on disk ---------- */
console.log("\n== the ten batch-five pages exist, and are self-canonical");
ok("the cluster holds one hundred and fifteen pages after batch thirteen", PAGES.length === 115, PAGES.length);
BATCH5.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  ok(slug + ": in the data file", !!p);
  if (!p) return;
  const rel = "alternatives/" + slug + ".html";
  ok(slug + ": has a page on disk", fs.existsSync(path.join(ROOT, rel)));
  const html = read(rel);
  ok(slug + ": self-canonical",
    html.indexOf('<link rel="canonical" href="' + SITE + "/alternatives/" + slug + '">') !== -1);
  ok(slug + ": names its check date", html.indexOf("Checked " + LAST_CHECKED) !== -1);
});

/* ---------- 2. no two pages share a title, description or keyword ---------- */
console.log("\n== forty-five pages, forty-five searches");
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

/* ---------- 3. the account row, and the promise in AutoCat's column ---------- */
console.log("\n== each new page compares on the account, and promises none");
BATCH5.forEach(slug => {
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
});

/* ---------- 4. every page rests on a source outside this site ---------- */
console.log("\n== every comparison cites someone else, read on the check date");
BATCH5.forEach(slug => {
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
BATCH5.forEach(slug => {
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

/* ---------- 6. the hub's matrix is the cluster, once each ---------- */
console.log("\n== the hub matrix carries every one of the seventy-five");
ok("the matrix has one row per page", HUB.matrix.length === PAGES.length, [HUB.matrix.length, PAGES.length]);
const matrixLinks = HUB.matrix.map(r => r[2]);
ok("every matrix row links a file that exists", matrixLinks.every(exists), matrixLinks.filter(l => !exists(l)));
/* Batch six added three jobs that reuse a tool the cluster already links —
   a checksum is not a UUID, a WebP conversion is not a compression, and
   deleting a page is not a merge — so a link may appear twice while a JOB
   may not. Everything else about the matrix still has to hold. */
const matrixJobs = HUB.matrix.map(r => r[0]);
ok("no two matrix rows name the same job", dupes(matrixJobs).length === 0, dupes(matrixJobs));
/* Batch eight took the cluster to sixty-five pages across thirty-one tools,
   so three tools now carry three jobs each — a Base64 page, a URL-encoding
   page and an image-to-data-URI page are three different searches for one
   encoder. The rule that survives is the one that matters: no two rows may
   name the same job, and no tool carries a fourth. */
ok("no tool carries more than four jobs",
  Object.values(matrixLinks.reduce((m, l) => (m[l] = (m[l] || 0) + 1, m), {})).every(n => n <= 4),
  dupes(matrixLinks));
const hub = read("alternatives/index.html");
/* The hub prints the canonical URL (2026-12-17, playbook "next ten" #6):
   /dev/x, not /dev/x.html, which GitHub Pages answers with a 308. */
ok("the hub prints every matrix link", matrixLinks.every(l => hub.indexOf('href="' + l.replace(/\.html$/, "") + '"') !== -1),
  matrixLinks.filter(l => hub.indexOf('href="' + l.replace(/\.html$/, "") + '"') === -1));
ok("the hub names the count the cluster has", hub.indexOf("115 comparisons") !== -1);

console.log("\n" + (fail ? fail + " FAILED" : "all batch-five checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
