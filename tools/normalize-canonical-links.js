#!/usr/bin/env node
/* =====================================================================
   Rewrite every same-site .html address in the tree to its canonical form.

   Run after the builders, before the deploy folder is assembled:

     node tools/normalize-canonical-links.js --write   # rewrite in place
     node tools/normalize-canonical-links.js           # report only
     node tools/normalize-canonical-links.js --check   # exit 1 if any file
                                                       # still needs a rewrite

   --check is the gate tests/canonical-links.test.js runs, so a builder that
   starts printing href="/qa/x.html" again is caught by the suite instead of
   shipping 100,000 redirects. The rule itself lives in tools/canonical-hrefs.js;
   this file only decides which files it is applied to:

     *.html                     canonicalHrefs + JSON-LD url/item
     rss.xml, *.xml             <link>/<guid> text and href
     llms.txt, llms-full*.txt   bare URLs

   Read-only in every mode except --write. Nothing outside this tree is touched,
   no network, no build, no deploy.
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { canonicalizeHtml, canonicalFeedUrls, canonicalText } = require("./canonical-hrefs");

const ROOT = path.join(__dirname, "..");
const SKIP_DIRS = new Set([".git", "node_modules", "tests", "tools"]);
const MODE = process.argv.indexOf("--write") !== -1 ? "write"
  : process.argv.indexOf("--check") !== -1 ? "check" : "report";

/* rss.xml is the only feed; sitemap.xml is already canonical (0 of 1,025
   <loc> end in .html) and robots.txt carries no page address at all. */
const FEEDS = new Set(["rss.xml"]);
const TEXT_FILES = /^llms(?:-full(?:-\d)?)?\.txt$/;

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") && SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

function normalize(text, name) {
  if (name.endsWith(".html")) return canonicalizeHtml(text);
  if (FEEDS.has(name)) return canonicalFeedUrls(text);
  if (TEXT_FILES.test(name)) return canonicalText(text);
  return text;
}

const files = walk(ROOT, []).filter(function (full) {
  const name = path.basename(full);
  return name.endsWith(".html") || FEEDS.has(name) || TEXT_FILES.test(name);
}).sort();

let changed = 0;
let links = 0;
const samples = [];

/* count what is left, so the report says whether the rule is complete.
   2026-12-23: counted in the same read as the normalize pass (the second
   full-tree read doubled the I/O on 4,100 /qa/ pages of ~1.9 MB). */
const LEFT = /href\s*=\s*"([^"]*\.html[^"]*)"/gi;
let remaining = 0;
const remainingSamples = [];
files.forEach(function (full) {
  const name = path.basename(full);
  const before = fs.readFileSync(full, "utf8");
  if (name.endsWith(".html") && before.indexOf(".html") !== -1) {
    LEFT.lastIndex = 0;
    let m;
    while ((m = LEFT.exec(before))) {
      remaining++;
      if (remainingSamples.length < 6) {
        remainingSamples.push(path.relative(ROOT, full).split(path.sep).join("/") + "  " + m[1]);
      }
    }
  }
  const after = normalize(before, name);
  if (after === before) return;
  changed++;
  if (samples.length < 8) {
    samples.push(path.relative(ROOT, full).split(path.sep).join("/"));
  }
  if (MODE === "write") fs.writeFileSync(full, after);
});

console.log("files scanned : " + files.length);
console.log("files changed : " + changed + (MODE === "write" ? " (written)" : " (dry run)"));
if (samples.length) console.log("first changed : " + samples.join(", "));
console.log("href values still ending in .html : " + remaining);
if (remainingSamples.length) {
  console.log("  " + remainingSamples.join("\n  "));
}
if (MODE === "check" && changed) {
  console.error("\n" + changed + " file(s) still print a .html address; run node tools/normalize-canonical-links.js --write");
  process.exit(1);
}
process.exit(0);
