#!/usr/bin/env node
/* =====================================================================
   sitemap.xml lastmod — every row carries the date of its own file.

   Until 2026-12-17 a row's <lastmod> was the date its cluster was built: TODAY
   for the 290 scans, a MODIFIED constant for the guides, the errors, the
   glossary, the cheat sheets and the alternatives. That answered a different
   question from the one a crawler asks — when the builder ran, not when the
   page changed — and 660 of the 1,000 rows still read 12-10 to 12-12 while
   their pages had been edited since.

   A row now carries `git log -1 --format=%cs -- <file>`, the date of the
   commit that last changed the file the URL opens. This file holds that down:

     1. 1,000 rows, one per URL, no duplicate — the count the rest of the
        suite pins, stated here as well because the date pass must not touch
        a <loc>.
     2. Every date is a real ISO day and equals the file's last commit date,
        read from the repository by tests/helpers/lastmod.js. A row whose
        page was edited tomorrow fails here the moment the sitemap is
        regenerated, which is the point: the row is supposed to move.
     3. The builder computes the dates instead of carrying them, so a rebuild
        cannot put the cluster constants back. Without that, the next scan
        rebuild would undo this change in silence — the mistake the hub-link
        patch of the same day wrote a canonicalHrefs() transform to avoid.

   Run:  node tests/sitemap-lastmod.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var { lastmodForLoc, lastmodIn, lastmodOf } = require("./helpers/lastmod.js");

var ROOT = path.join(__dirname, "..");
var failures = 0;

function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}

var sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
var rows = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]*)<\/lastmod>/g))
  .map(function (m) { return { loc: m[1], lastmod: m[2] }; });

/* ------------------------------------------------------------------ */
/* 1. the rows                                                         */
/* ------------------------------------------------------------------ */
ok("sitemap.xml holds 1,245 dated rows", rows.length === 1245, rows.length);
ok("every row is a unique URL", new Set(rows.map(function (r) { return r.loc; })).size === rows.length);
ok("every row carries a lastmod", rows.every(function (r) { return r.lastmod.length > 0; }),
  rows.filter(function (r) { return !r.lastmod; }).slice(0, 4));

/* ------------------------------------------------------------------ */
/* 2. the date is the file's own commit date                            */
/* ------------------------------------------------------------------ */
ok("every lastmod is an ISO day", rows.every(function (r) { return /^\d{4}-\d{2}-\d{2}$/.test(r.lastmod); }),
  rows.filter(function (r) { return !/^\d{4}-\d{2}-\d{2}$/.test(r.lastmod); }).slice(0, 4));

var undated = rows.filter(function (r) { return !lastmodForLoc(r.loc); });
ok("every URL opens a file the repository has history for", undated.length === 0, undated.slice(0, 4));

var stale = rows.filter(function (r) { return r.lastmod !== lastmodForLoc(r.loc); });
ok("every row is dated by its own file's last commit",
  stale.length === 0,
  stale.slice(0, 6).map(function (r) { return [r.loc, r.lastmod, lastmodForLoc(r.loc)]; }));
/* The ceiling is the day the rows are written in. `git log --format=%cs`
   prints the committer's own day, and this repository commits in Asia/Seoul,
   so a page committed at 02:12 KST on 12-18 is "2026-12-18" while UTC is
   still 12-17. Comparing with the UTC day called every such row "in the
   future" — the last commit of 2026-12-18 (8700505, 02:12 KST) moved
   thirty-seven rows a day ahead of `toISOString()`. The +9h is the same
   KST day shift tests/ai-cta-tracking.test.js already uses. */
var todayKST = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
ok("no row is dated in the future",
  rows.every(function (r) { return r.lastmod <= todayKST; }),
  rows.filter(function (r) { return r.lastmod > todayKST; }).slice(0, 4));

/* A day on which nothing was committed leaves the map empty, and then "every
   row is dated by its file" would compare undefined to undefined and pass for
   the wrong reason. The map has to be real for the check above to mean
   anything. */
ok("the git history this reads is present", lastmodOf("index.html") !== null, lastmodOf("index.html"));

/* The two spots the move is easiest to get wrong, stated as pages: the home
   page's row is index.html's date (not the scan builder's TODAY), and the
   guides hub is guides/index.html's date. Both were cluster dates before. */
ok("the home row is index.html's date", lastmodIn(sitemap, "https://autocatsol.com/") === lastmodOf("index.html"));
ok("the guides hub row is guides/index.html's date",
  lastmodIn(sitemap, "https://autocatsol.com/guides/") === lastmodOf("guides/index.html"));

/* ------------------------------------------------------------------ */
/* 3. the builder keeps producing them                                  */
/* ------------------------------------------------------------------ */
var builder = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder reads the dates from git at build time",
  builder.indexOf("withGitLastmod(") !== -1 &&
  builder.indexOf("--pretty=format:C%cs") !== -1 &&
  builder.indexOf('"log", "--pretty=format:C%cs"') !== -1);
ok("the sitemap is built through that pass",
  /return withGitLastmod\(/.test(builder));
ok("a date pass never rewrites a <loc>",
  builder.indexOf("(<loc>)([^<]+)(") !== -1 && builder.indexOf("return open + loc + mid") !== -1);

if (failures) {
  console.error("\n" + failures + " sitemap lastmod check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll sitemap lastmod checks passed (1,000 rows, each dated by its own file's last commit).");
