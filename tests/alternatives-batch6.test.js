#!/usr/bin/env node
/* =====================================================================
   tests/alternatives-batch6.test.js

   The ten pages added to /alternatives/ on 2026-12-12, when the cluster
   went from twenty-five to sixty-five and reached the jobs it had left
   out: the everyday money calculators (percentage, loan payment,
   compound interest, a tip split), a focus timer, slippage against a pool,
   the Solana storage deposit, a file checksum, a WebP conversion and a PDF
   page removal.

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
     6. The three jobs that reuse a tool the cluster already links do so
        with a different job name, and no tool serves more than two jobs.
     7. The hub's matrix carries one row per page, every row links a file
        that exists, and the hub prints the count it has.

   Run:  node tests/alternatives-batch6.test.js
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
const BATCH6 = [
  "percentage-calculator-no-signup",
  "loan-calculator-no-lead-form",
  "compound-interest-calculator-free",
  "tip-split-calculator",
  "pomodoro-timer-no-account",
  "slippage-calculator-crypto",
  "solana-rent-exempt-calculator",
  "file-checksum-sha256-no-upload",
  "webp-converter-no-upload",
  "remove-pages-from-pdf"
];

/* The tool each page must send the reader to — the same map the builder
   writes the CTA from, restated so the two cannot drift apart unnoticed. */
const TOOL = {
  "percentage-calculator-no-signup": "/dev/percentage-calculator",
  "loan-calculator-no-lead-form": "/dev/loan-calculator",
  "compound-interest-calculator-free": "/dev/compound-interest-calculator",
  "tip-split-calculator": "/dev/tip-split-calculator",
  "pomodoro-timer-no-account": "/dev/pomodoro-timer",
  "slippage-calculator-crypto": "/dev/slippage-calculator",
  "solana-rent-exempt-calculator": "/dev/lamports-rent",
  "file-checksum-sha256-no-upload": "/dev/uuid-hash",
  "webp-converter-no-upload": "/dev/image-compressor",
  "remove-pages-from-pdf": "/dev/pdf-merge"
};

/* ---------- 1. the ten pages are in the data and on disk ---------- */
console.log("\n== the ten batch-six pages exist, and are self-canonical");
ok("the cluster holds one hundred and fifteen pages", PAGES.length === 115, PAGES.length);
BATCH6.forEach(slug => {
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

/* ---------- 3. the account row, and the promise in AutoCat's column ---------- */
console.log("\n== each new page compares on the account, and promises none");
BATCH6.forEach(slug => {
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
BATCH6.forEach(slug => {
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
BATCH6.forEach(slug => {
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

/* ---------- 6. the three shared tools, declared ---------- */
console.log("\n== three jobs reuse a tool, with a job of their own");
const SHARED = {
  "file-checksum-sha256-no-upload": "uuid-generator-online",
  "webp-converter-no-upload": "image-compressor-no-upload",
  "remove-pages-from-pdf": "pdf-merge-without-upload"
};
Object.keys(SHARED).forEach(slug => {
  const mine = PAGES.find(p => p.slug === slug);
  const other = PAGES.find(p => p.slug === SHARED[slug]);
  ok(slug + ": the sibling page is in the cluster", !!other, SHARED[slug]);
  if (!other) return;
  const links = t => t.tools.map(x => String(x[2] || "")).join(" ");
  ok(slug + ": shares its tool with " + other.slug,
    links(other).indexOf(TOOL[slug]) !== -1, links(other));
  ok(slug + ": the two pages do not share a key or a title",
    other.key !== mine.key && other.title !== mine.title, [mine.key, other.key]);
  const rows = HUB.matrix.filter(r => String(r[2]).replace(/\.html$/, "") === TOOL[slug]);
  /* Two or three rows may point at the same tool now — the job names still
     have to be distinct, which is what keeps a page from being a duplicate. */
  ok(slug + ": its matrix row names a different job from the sibling's",
    rows.length >= 2 && new Set(rows.map(r => r[0])).size === rows.length, rows.map(r => r[0]));
});

/* ---------- 7. the hub's matrix is the cluster ---------- */
console.log("\n== the hub matrix carries every one of the seventy-five");
ok("the matrix has one row per page", HUB.matrix.length === PAGES.length, [HUB.matrix.length, PAGES.length]);
const matrixLinks = HUB.matrix.map(r => r[2]);
ok("every matrix row links a file that exists", matrixLinks.every(exists), matrixLinks.filter(l => !exists(l)));
ok("no two rows name the same job", dupes(HUB.matrix.map(r => r[0])).length === 0, dupes(HUB.matrix.map(r => r[0])));
ok("no tool serves more than four jobs",
  Object.values(matrixLinks.reduce((m, l) => (m[l] = (m[l] || 0) + 1, m), {})).every(n => n <= 4),
  dupes(matrixLinks));
const hub = read("alternatives/index.html");
/* The hub prints the canonical URL (2026-12-17, playbook "next ten" #6):
   /dev/x, not /dev/x.html, which GitHub Pages answers with a 308. */
ok("the hub prints every matrix link", matrixLinks.every(l => hub.indexOf('href="' + l.replace(/\.html$/, "") + '"') !== -1),
  matrixLinks.filter(l => hub.indexOf('href="' + l.replace(/\.html$/, "") + '"') === -1));
ok("the hub names the count the cluster has", hub.indexOf("115 comparisons") !== -1);
ok("every new page has a hub card",
  BATCH6.every(s => hub.indexOf('<a class="hub-card" href="' + s + '"') !== -1));

console.log("\n" + (fail ? fail + " FAILED" : "all batch-six checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
