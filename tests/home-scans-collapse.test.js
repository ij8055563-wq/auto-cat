#!/usr/bin/env node
/* =====================================================================
   The home page's scan footer folds instead of unrolling.

   Before this, the terminal ended with 289 token pills in two rows: the
   ten a visitor looks up by name (BONK, WIF, POPCAT …) and then 279 more
   AI, DeFi and memecoin pills — nine screens of links at the bottom of a
   1 MB page, which is a wall for a reader and, on a phone, the longest
   thing on the page after the tools.

   What this test pins:

     1. index.html carries exactly one `<details class="seo-scans-collapse">`,
        it is closed by default, it sits in the footer after the popular
        row and before the legal links, and its first child is the
        `<summary>` (so the toggle is the first thing a reader meets).
     2. The ten popular scans stay open outside it, and the folded block
        holds the other 279 — no link is dropped, no link is doubled:
        the page still links the 289 pages /scan/ holds on disk, and every
        one of those hrefs maps to a file this repository serves.
     3. The fold is markup only: no <script>, no <a> inside the summary,
        no request of its own, and the summary says the number it holds.
     4. The CSS that makes it a dark pill with a turning caret is there,
        with the default marker hidden (a raw triangle above a black
        footer is the one thing a native <details> gets wrong here).
     5. Nothing around it moved: the .foot-badges row still carries its
        63 anchors and the findly.tools snippet, and the popular row, the
        badge/glossary/error rows keep their own labels.

   Run:  node tests/home-scans-collapse.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { serves } = require("./helpers/site-files.js");

const ROOT = path.join(__dirname, "..");
const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function scanHrefs(html) {
  return Array.from(html.matchAll(/href="(scan\/[^"]+)"/g), m => m[1]);
}

/* ---------- 1. one closed fold, in the right place, summary first ---------- */
const folds = home.match(/<details class="seo-scans-collapse">/g) || [];
ok("index.html carries exactly one scan fold", folds.length === 1, folds.length);

const openAt = home.indexOf('<details class="seo-scans-collapse">');
const closeAt = home.indexOf("</details>", openAt);
ok("the fold is closed", openAt !== -1 && closeAt > openAt);
ok("it carries no open attribute", home.slice(openAt, home.indexOf(">", openAt)).indexOf("open") === -1);
const fold = openAt === -1 ? "" : home.slice(openAt, closeAt + "</details>".length);

ok("the summary is its first child",
  /^<details class="seo-scans-collapse">\s*<summary>/.test(fold), fold.slice(0, 90));

const footerAt = home.indexOf("<footer>");
const footerEnd = home.indexOf("</footer>");
const legalAt = home.indexOf('<nav class="legal-links"');
const popularAt = home.indexOf('aria-label="Popular Solana token scans"');
ok("the fold lives in the footer", footerAt !== -1 && openAt > footerAt && closeAt < footerEnd);
ok("it follows the popular row", popularAt !== -1 && openAt > popularAt);
ok("it comes before the legal links", legalAt !== -1 && closeAt < legalAt);

/* ---------- 2. ten open, 279 folded, 289 in all — none lost, none doubled ---------- */
const popular = (home.match(/<div class="foot-scans" aria-label="Popular Solana token scans">[\s\S]*?<\/div>/) || [""])[0];
const popularHrefs = scanHrefs(popular);
ok("the popular row stays open with its ten scans", popularHrefs.length === 10, popularHrefs.length);
ok("the popular row is not inside the fold", popular.length > 0 && fold.indexOf("Popular Solana token scans") === -1);

const foldedHrefs = scanHrefs(fold);
ok("the fold holds the other 279 scan pills", foldedHrefs.length === 279, foldedHrefs.length);
ok("no pill inside the fold is listed twice", new Set(foldedHrefs).size === foldedHrefs.length);
ok("no pill inside the fold repeats one of the ten above",
  foldedHrefs.every(h => popularHrefs.indexOf(h) === -1),
  foldedHrefs.filter(h => popularHrefs.indexOf(h) !== -1).slice(0, 5));

const allHrefs = scanHrefs(home);
ok("the page still links 289 distinct scan pages", new Set(allHrefs).size === 289, new Set(allHrefs).size);

/* the file keeps .html; the home page links the canonical /scan/<slug> */
const onDisk = fs.readdirSync(path.join(ROOT, "scan"))
  .filter(f => f.endsWith(".html") && f !== "index.html")
  .map(f => "scan/" + f.replace(/\.html$/, ""));
ok("/scan/ holds the 289 pages on disk", onDisk.length === 289, onDisk.length);
const linked = new Set(allHrefs);
ok("every page /scan/ holds is linked from the home page",
  onDisk.every(p => linked.has(p)),
  onDisk.filter(p => !linked.has(p)).slice(0, 5));
ok("no home-page scan link is a page that does not exist",
  allHrefs.every(h => serves("/" + h)),
  allHrefs.filter(h => !serves("/" + h)).slice(0, 5));

/* ---------- 3. markup only ---------- */
const summary = (fold.match(/<summary>([\s\S]*?)<\/summary>/) || ["", ""])[1];
ok("the summary says how many scans it holds", /289/.test(summary), summary.replace(/\s+/g, " ").trim().slice(0, 120));
ok("the summary carries no link", summary.indexOf("<a") === -1);
ok("the fold loads no script", !/<script/i.test(fold));
ok("the fold makes no request of its own", !/<img|<iframe|src=/i.test(fold));
ok("the folded row keeps its own label", fold.indexOf("AI, DeFi &amp; more scans") !== -1);

/* ---------- 4. the pill's CSS ---------- */
const css = (home.match(/<style[^>]*>([\s\S]*?)<\/style>/g) || []).join("\n");
["  .seo-scans-collapse{display:block",
  ".seo-scans-collapse>summary{display:inline-flex",
  ".seo-scans-collapse>summary::-webkit-details-marker{display:none}",
  ".seo-scans-collapse[open] .ssc-caret{transform:rotate(90deg)}",
  ".seo-scans-collapse .foot-scans{margin:14px 0 0}"].forEach(rule => {
  ok("the stylesheet has " + rule.split("{")[0].trim(), css.indexOf(rule.split("{")[0]) !== -1);
});
ok("the default marker is hidden for every engine",
  css.indexOf("::-webkit-details-marker{display:none}") !== -1 && css.indexOf(">summary::marker{content:\"\"}") !== -1);

/* ---------- 5. nothing around it moved ---------- */
const badges = (home.match(/<div class="foot-badges"[\s\S]*?\n    <\/div>/) || [""])[0];
ok("the .foot-badges row is still there", badges.length > 0);
ok("the badge row still carries its 64 anchors", (badges.match(/<a\s/g) || []).length === 64, (badges.match(/<a\s/g) || []).length);
ok("the findly.tools snippet is untouched",
  badges.indexOf('href="https://findly.tools/autocat?utm_source=autocat"') !== -1 &&
  badges.indexOf("findly-tools-badge-dark.svg") !== -1);
["Free AutoCat badge", "Solana glossary", "Solana error codes", "1-click token check"].forEach(label => {
  const row = (home.match(new RegExp('<div class="foot-scans" aria-label="' + label + '">[\\s\\S]*?</div>')) || [""])[0];
  ok("the " + label + " row keeps its label", row.indexOf('class="fb-label"') !== -1);
  ok("the " + label + " row stays outside the fold", row.length > 0 && fold.indexOf(row.slice(0, 60)) === -1);
});

console.log(failures === 0
  ? "\nAll home-scan-fold checks passed (10 open + 279 folded = 289 scans)."
  : "\n" + failures + " check(s) failed.");
process.exit(failures === 0 ? 0 : 1);
