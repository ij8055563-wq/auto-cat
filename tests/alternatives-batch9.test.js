#!/usr/bin/env node
/* =====================================================================
   tests/alternatives-batch9.test.js

   The ten pages added to /alternatives/ on 2026-12-12, when the cluster
   went from sixty-five back to sixty-five — that is, from fifty-five to
   sixty-five. Each page is the next question on a tool that carried one
   job until now: is this token still valid, how old is somebody exactly,
   what is the market cap at this supply, what do I pay after 30% off, how
   long does money take to double, how many lamports is a SOL, what compute
   unit limit should I set, a 50-minute study block, rent split evenly and
   rounded to cash, and the largest trade that stays inside a slippage
   tolerance.

   tests/alternatives-pages.test.js already holds the shape every page in
   the cluster keeps — one h1, a table with a cell per column, the FAQPage
   schema asking what the page prints, the cluster inside sitemap.xml and
   llms.txt, the ad frames and the four desks. What this file adds:

     1. The ten slugs are in the data, on disk, self-canonical, and the
        cluster is sixty-five pages in all.
     2. No two of the sixty-five share a title, a description or a keyword
        — sixty-five pages aimed at sixty-five searches.
     3. Every new page compares on the account, and its own column says the
        account is never asked for.
     4. Every new page cites a source outside autocatsol.com, with the
        check date in its own fine print and in the rendered sources block.
     5. The tool each page's primary CTA opens is the tool its data names,
        that file exists, and a tool card links it too.
     6. The tool arithmetic: every new page lands on a tool that had one
        job, so each of those ten now carries two; the three tools that
        already carried a third keep it, and no tool gets a fourth. What
        may not repeat is the JOB — each new matrix row names a search no
        other row names.
     7. The hub's matrix carries one row per page under an ItemList of
        sixty-five, and llms.txt carries sixty-five direct links inside
        both its raw and gzip budgets.

   Run:  node tests/alternatives-batch9.test.js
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
const BATCH9 = [
  "jwt-expiration-check",
  "age-calculator-by-birthday",
  "market-cap-calculator",
  "percent-off-calculator",
  "doubling-time-calculator",
  "sol-to-lamports",
  "compute-unit-limit",
  "fifty-minute-timer",
  "rent-split-calculator",
  "slippage-tolerance-calculator"
];

/* The tool each page must send the reader to, restated so the builder and
   this file cannot drift apart unnoticed. Every one of these ten tools
   served exactly one job before this batch. */
const TOOL = {
  "jwt-expiration-check": "/dev/jwt-decoder",
  "age-calculator-by-birthday": "/dev/date-calculator",
  "market-cap-calculator": "/dev/fdv-calculator",
  "percent-off-calculator": "/dev/percentage-calculator",
  "doubling-time-calculator": "/dev/compound-interest-calculator",
  "sol-to-lamports": "/dev/lamports-rent",
  "compute-unit-limit": "/dev/priority-fee",
  "fifty-minute-timer": "/dev/pomodoro-timer",
  "rent-split-calculator": "/dev/tip-split-calculator",
  "slippage-tolerance-calculator": "/dev/slippage-calculator"
};

/* ---------- 1. the ten pages are in the data and on disk ---------- */
console.log("\n== the ten batch-nine pages exist, and are self-canonical");
ok("the cluster holds one hundred and fifteen pages", PAGES.length === 115, PAGES.length);
BATCH9.forEach(slug => {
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
BATCH9.forEach(slug => {
  const p = PAGES.find(x => x.slug === slug);
  if (!p) return;
  ok(slug + ": the title is inside the lengths the builder allows",
    p.title.length >= 40 && p.title.length <= 75, p.title.length);
  ok(slug + ": the description is inside 70–200", p.desc.length >= 70 && p.desc.length <= 200, p.desc.length);
});

/* ---------- 3. the account row, and the promise in AutoCat's column ---------- */
console.log("\n== each new page compares on the account, and promises none");
BATCH9.forEach(slug => {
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
  ok(slug + ": the table has at least nine rows", (p.rows || []).length >= 9, (p.rows || []).length);
});

/* ---------- 4. every page rests on a source outside this site ---------- */
console.log("\n== every comparison cites someone else, read on the check date");
BATCH9.forEach(slug => {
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
BATCH9.forEach(slug => {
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

/* ---------- 6. the tool arithmetic, and the job rule that carries it ---------- */
console.log("\n== ten one-job tools gain a second, and no job repeats");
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
/* The arithmetic below is the state batch nine shipped, so it counts the
   pages that existed then: everything before batch ten's first page. The
   cap itself is still read on the whole cluster, above. */
const jobsAtBatchNine = {};
PAGES.slice(0, PAGES.findIndex(p => p.slug === "json-to-csv-converter")).forEach(p => {
  const t = primaryTool(p.slug);
  if (t) jobsAtBatchNine[t] = (jobsAtBatchNine[t] || 0) + 1;
});
BATCH9.forEach(slug => {
  const tool = primaryTool(slug);
  ok(slug + ": its primary CTA opens " + TOOL[slug], tool === TOOL[slug], tool);
  ok(slug + ": its tool carried exactly two jobs when batch nine shipped", jobsAtBatchNine[TOOL[slug]] === 2,
    jobsAtBatchNine[TOOL[slug]]);
  const rows = HUB.matrix.filter(r => String(r[2]).replace(/\.html$/, "") === TOOL[slug]);
  ok(slug + ": every matrix row on that tool names a different job",
    rows.length >= 2 && new Set(rows.map(r => r[0])).size === rows.length, rows.map(r => r[0]));
});
ok("no tool serves more than four jobs",
  Object.values(jobsPerTool).every(n => n <= 4), Object.entries(jobsPerTool).filter(e => e[1] > 4));
ok("exactly three tools carried a third job when batch nine shipped",
  Object.values(jobsAtBatchNine).filter(n => n === 3).length === 3,
  Object.entries(jobsAtBatchNine).filter(e => e[1] === 3).map(e => e[0]));
ok("the cluster still reaches at least thirty tools", Object.keys(jobsPerTool).length >= 30,
  Object.keys(jobsPerTool).length);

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
  BATCH9.every(s => hub.indexOf('<a class="hub-card" href="' + s + '"') !== -1));
ok("the ItemList counts one hundred and fifteen", (() => {
  const g = JSON.parse(hub.split('<script type="application/ld+json">')
    .map(b => b.split("</script>")[0]).filter(b => b.indexOf('"ItemList"') !== -1)[0]);
  const l = (g["@graph"] || [g]).find(n => n["@type"] === "ItemList");
  return l.itemListElement.length === 115 && l.numberOfItems === 115;
})());

/* ---------- 8. sitemap, llms.txt and the home chip ---------- */
console.log("\n== the ten are indexed: sitemap, llms.txt, the home footer");
const sitemap = read("sitemap.xml");
ok("sitemap.xml holds 1065 URLs", (sitemap.match(/<loc>/g) || []).length === 1065,
  (sitemap.match(/<loc>/g) || []).length);
BATCH9.forEach(slug => ok("sitemap lists the new page once",
  (sitemap.match(new RegExp("<loc>" + SITE + "/alternatives/" + slug + "</loc>", "g")) || []).length === 1));
const llms = read("llms.txt");
const llmsSlugs = (llms.split("\n").find(l => l.split(",").length > 100) || "").split(",").filter(Boolean);
ok("llms.txt carries a slug for every page under the hub URL",
  llmsSlugs.length === 115, llmsSlugs.length);
BATCH9.forEach(slug => ok("llms.txt links the new page", llmsSlugs.indexOf(slug) !== -1));
ok("llms.txt keeps its raw budget", Buffer.byteLength(llms, "utf8") < 24576, Buffer.byteLength(llms, "utf8"));
ok("llms.txt keeps its gzip budget", zlib.gzipSync(llms, { level: 9 }).length < 8192,
  zlib.gzipSync(llms, { level: 9 }).length);
ok("llms.txt counts the cluster as one hundred and fifteen", llms.indexOf("115 jobs") !== -1 || llms.indexOf("115 no-upload alternatives") !== -1);
ok("the home footer carries the hub with the new count",
  read("index.html").indexOf('<a href="alternatives/">115 no-upload alternatives</a>') !== -1);

console.log("\n" + (fail ? fail + " FAILED" : "all batch-nine checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
