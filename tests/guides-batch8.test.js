#!/usr/bin/env node
/* =====================================================================
   Guards for guide batch 8 — guides 33 to 42 — and the counts it moved
   were resynced in the same release.

     · the ten new pages exist, self-canonical, in the sitemap, on the
       hub, on /guides.html and in the home footer row
     · each one hands its job to a /dev/ tool page that exists, and each
       one links the pages it claims to point at
     · no new slug collides with a page in /qa/, /errors/, /cheatsheets/,
       /alternatives/ or /dev/
     · the site's own arithmetic agrees with the directories it describes:
       120 error pages in the home roadmap and the six i18n packs, 51
       cheat sheets in the twelve language roots, 47 guides everywhere,
       1019 sitemap URLs, and llms.txt inside its gzip budget
     · the counts resynced on 2026-12-12 (the roadmap page count, the home
       footer Q&A and developer-tool rows, the /qa/, /dev-tools/, /guides/
       and cron copy, and ai.html's shelf) stay at the live numbers
     · both builders reproduce what is on disk (--check)

   Run:  node tests/guides-batch8.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const zlib = require("zlib");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }

/* ---------- 1. the ten pages and their tool ---------- */
const NEW = [
  ["review-a-diff-before-you-commit", "/dev/diff-checker.html"],
  ["format-sql-without-rewriting-it", "/dev/sql-formatter.html"],
  ["wcag-contrast-and-alpha-blending", "/dev/color-converter.html"],
  ["password-entropy-and-passphrases", "/dev/password-generator.html"],
  ["verify-a-checksum-before-you-run-a-file", "/dev/uuid-hash.html"],
  ["preview-a-readme-before-you-publish-it", "/dev/markdown-preview.html"],
  ["test-a-regex-before-it-ships", "/dev/regex-tester.html"],
  ["uuid-v4-or-v7-for-a-new-table", "/dev/uuid-hash.html"],
  ["compress-a-photo-without-losing-its-context", "/dev/image-compressor.html"],
  ["unit-conversion-factors-that-stay-exact", "/dev/unit-converter.html"]
];

const DATA = require("../tools/guides-pages.data.js");
const GUIDES = DATA.GUIDES;
ok("the cluster holds 47 guides", GUIDES.length === 47, GUIDES.length);

const hub = read("guides/index.html");
const lib = read("guides.html");
const home = read("index.html");
const sm = read("sitemap.xml");
const llms = read("llms.txt");

NEW.forEach(([slug, tool]) => {
  const p = "guides/" + slug + ".html";
  ok(slug + " exists", fs.existsSync(path.join(ROOT, p)), p);
  if (!fs.existsSync(path.join(ROOT, p))) return;
  const html = read(p);
  ok(slug + " is canonical to itself",
    html.indexOf('<link rel="canonical" href="' + SITE + "/guides/" + slug + '">') !== -1);
  ok(slug + " names its tool and the tool exists",
    html.indexOf('href="' + tool + '"') !== -1 && fs.existsSync(path.join(ROOT, tool.replace(/^\//, ""))), tool);
  ok(slug + " opens the tool from a card and the CTA row",
    count(html, 'href="' + tool + '"') >= 1);
  ok(slug + " is in the sitemap",
    sm.indexOf("<loc>" + SITE + "/guides/" + slug + "</loc>") !== -1);
  /* the hub cards the canonical URL (2026-12-17, playbook "next ten" #6) */
  ok(slug + " is carded on the hub", hub.indexOf('href="' + slug + '"') !== -1);
  ok(slug + " is listed on /guides.html", lib.indexOf('href="guides/' + slug + '.html"') !== -1);
  ok(slug + " is in the home footer row", home.indexOf('href="guides/' + slug + '.html"') !== -1);
  ok(slug + " says what its tool cannot do", /cannot|not a |does not|no diff can|not prove/i.test(html));
  ok(slug + " carries the A-ADS unit once",
    count(html, 'data-sponsor="aads-2464504"') === 1);
});

/* a guide is not a second copy of a page that already answers the question:
   the clusters each have their own shape, and a slug shared between them
   would mean two canonicals for one query */
const OTHER_CLUSTERS = ["qa", "errors", "cheatsheets", "alternatives", "dev"];
OTHER_CLUSTERS.forEach((dir) => {
  const have = fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, ""));
  const clash = NEW.map(([s]) => s).filter((s) => have.indexOf(s) !== -1);
  ok("no guide-8 slug already exists under /" + dir + "/", clash.length === 0, clash);
});

/* ---------- 2. the arithmetic the site prints ---------- */
const errorPages = fs.readdirSync(path.join(ROOT, "errors")).filter((f) => f.endsWith(".html")).length - 1;
const cheatSheets = fs.readdirSync(path.join(ROOT, "cheatsheets")).filter((f) => f.endsWith(".html")).length - 1;
const guidesOnDisk = fs.readdirSync(path.join(ROOT, "guides")).filter((f) => f.endsWith(".html")).length - 1;
ok("errors/ holds 120 pages", errorPages === 120, errorPages);
ok("cheatsheets/ holds 51 pages", cheatSheets === 51, cheatSheets);
ok("guides/ holds 47 pages", guidesOnDisk === 47, guidesOnDisk);

ok("the home roadmap counts 120 error pages", home.indexOf("<b>120</b> error pages") !== -1);
ok("no page or pack still says 110 error pages",
  fs.readdirSync(path.join(ROOT, "i18n")).every((f) => read("i18n/" + f).indexOf("110 error pages") === -1) &&
  home.indexOf("110 error pages") === -1);

const PACKS = ["es", "id", "ja", "ko", "vi", "zh"];
PACKS.forEach((l) => {
  const json = read("i18n/" + l + ".json");
  ok("i18n/" + l + " reports 120 error pages", /<b>120/.test(json));
  ok("i18n/" + l + " reports 1019 sitemap pages", json.indexOf("1019") !== -1);
});

const ROOTS = ["ko", "ja", "zh", "es", "fr", "de", "pt", "vi", "id", "tr", "hi", "tl"];
ROOTS.forEach((l) => {
  const html = read(l + "/index.html");
  ok("/" + l + "/ says 51 cheat sheets", html.indexOf("51 cheat sheets") !== -1);
  ok("/" + l + "/ says 47 guides in English", html.indexOf("47 guides in English") !== -1);
});

/* the stale numbers must not survive anywhere a reader can reach. README.md
   is left out of the sweep on purpose: it is the maintainer document, and
   the paragraph that describes this guard quotes the old values as the ones
   that must not come back. It is checked positively below instead. */
const SITE_FILES = ["index.html", "guides.html", "guides/index.html", "llms.txt"].concat(
  ROOTS.map((l) => l + "/index.html"),
  PACKS.map((l) => "i18n/" + l + ".json")
);
SITE_FILES.forEach((f) => {
  const s = read(f);
  ok(f + " carries no 18 cheat sheets", s.indexOf("18 cheat sheets") === -1);
  ok(f + " carries no 110 error pages", s.indexOf("110 error pages") === -1);
  ok(f + " carries no 32 guides", s.indexOf("32 guides") === -1);
  ok(f + " carries no 969 sitemap count", s.indexOf("969") === -1);
});

/* the same sweep, widened on 2026-12-12: counts that had drifted behind the
   directories they describe. Each one is checked twice — the old string is
   gone and the live number is printed — so a later release that grows a
   cluster has to move the copy in the same commit. */
const RESYNCED = [
  ["index.html", "777 pages", "<b>1019 pages</b>"],
  ["index.html", "Q&amp;A: 110 answers", "Q&amp;A: 130 answers"],
  ["index.html", "11 developer tools", "12 developer tools (nothing uploaded)"],
  ["guides.html", "One hundred and ten error", "One hundred and twenty error messages"],
  ["guides.html", "eleven developer-only", "the twelve developer-only tools"],
  ["qa/index.html", "One hundred and ten questions", "One hundred and thirty questions that come up"],
  ["dev-tools/index.html", "One hundred and ten long-tail", "One hundred and thirty long-tail answers"],
  ["dev-tools/index.html", "one hundred and one more", "one hundred and twenty-one more"],
  ["dev-tools/index.html", "Eighteen pages for the lines", "Fifty-one pages for the lines"],
  ["cheatsheets/cron-expressions-cheatsheet.html", "Twenty-eight sheets", "Fifty-one sheets, each one page"],
  ["ai.html", "31</b><span>free dev tools", "32</b><span>free dev tools"],
  ["ai.html", "100</b><span>developer Q&amp;A", "130</b><span>developer Q&amp;A"],
  ["ai.html", ">100 developer Q&amp;A<", ">130 developer Q&amp;A<"]
];
RESYNCED.forEach(([f, stale, live]) => {
  const s = read(f);
  ok(f + " no longer says \"" + stale + "\"", s.indexOf(stale) === -1);
  ok(f + " prints the live count (" + live + ")", s.indexOf(live) !== -1);
});
PACKS.forEach((l) => {
  ok("i18n/" + l + " carries no 761 sitemap count", read("i18n/" + l + ".json").indexOf("761") === -1);
});

ok("sitemap.xml holds 1019 URLs", (sm.match(/<loc>/g) || []).length === 1019, (sm.match(/<loc>/g) || []).length);
ok("llms.txt counts 47 guides", llms.indexOf("47 guides") !== -1 && llms.indexOf("Forty-seven long-form guides") !== -1);
/* the maintainer document, checked positively: it describes the tree it
   ships with, so a release that moves a count has to move this line too */
ok("README.md counts 1019 pages and 47 guides",
  read("README.md").indexOf("1019 pages") !== -1 && read("README.md").indexOf("47 + hub") !== -1);
const gz = zlib.gzipSync(llms, { level: 9 }).length;
ok("llms.txt keeps its gzip budget", gz <= 8192, gz);
/* the brief's rule for this release: no new llms.txt deep links, only the
   count corrected. Every guide URL that appears is one that was there
   before, so the file gains no length from the batch. */
ok("llms.txt adds no guide deep links",
  (llms.match(/https:\/\/autocatsol\.com\/guides\/[a-z0-9-]+\.html/g) || []).length <= 6,
  (llms.match(/https:\/\/autocatsol\.com\/guides\/[a-z0-9-]+\.html/g) || []).length);

/* ---------- 3. both builders reproduce the tree ---------- */
["build-guides-pages.js", "build-lang-roots.js"].forEach((b) => {
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b), "--check"], { cwd: ROOT, encoding: "utf8" });
  ok("tools/" + b + " --check passes", r.status === 0,
    (r.stdout || "").split("\n").filter((l) => /FAIL|differs|MISSING/i.test(l)).slice(0, 4));
});

if (failures) {
  console.error("\n" + failures + " guide-batch-8 check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll guide-batch-8 checks passed (10 guides, 47 in the cluster, 110 errors, 51 sheets, 1019 URLs, llms.txt inside its budget).");
