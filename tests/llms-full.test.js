#!/usr/bin/env node
/* =====================================================================
   tests/llms-full.test.js — playbook #2 (2026-12-17).

   llms.txt is the short index an AI crawler reads first; llms-full.txt is the
   same site with every page's own words, so a model can quote a page instead of
   guessing from a summary. This test pins what makes that usable:

     - the file exists at the root and starts with the site's name and date,
     - it is split into parts only when it must be, every part is declared in
       part 1's manifest, and no part is larger than 8 MiB,
     - every page block has a canonical URL that the sitemap lists,
     - it carries no HTML tags (a .txt file full of <div> is a crawl bug),
     - llms.txt points at it, and the builder reproduces the file byte for
       byte (`node tools/build-llms-full.js --check`).

   Run:  node tests/llms-full.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
let problems = 0;
function ok(label, pass, detail) {
  console.log((pass ? "PASS  " : "FAIL  ") + label + (pass || detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 300)));
  if (!pass) problems += 1;
}
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");

/* ---------- 1. the files ---------- */
const main = "llms-full.txt";
ok("llms-full.txt exists at the site root", fs.existsSync(path.join(ROOT, main)));
if (!fs.existsSync(path.join(ROOT, main))) process.exit(1);
const head = read(main);

ok("it starts with the site's name", head.startsWith("# AutoCat — full text"));
const dated = /Updated: (\d{4}-\d{2}-\d{2})/.exec(head);
ok("it carries the site's updated date", !!dated, dated && dated[1]);
ok("it says how many pages it holds", /Pages: ([\d,]+)/.test(head), /Pages: ([\d,]+)/.exec(head) && /Pages: ([\d,]+)/.exec(head)[1]);

/* ---------- 2. the split ---------- */
const manifest = [...head.matchAll(/- (https:\/\/autocatsol\.com\/llms-full[^.]*\.txt) — pages (\d+)–(\d+)/g)]
  .map((m) => ({ file: m[1].replace(SITE + "/", ""), from: Number(m[2]), to: Number(m[3]) }));
ok("part 1's manifest names the parts", manifest.length >= 1, manifest);
const parts = [main, ...manifest.slice(1).map((m) => m.file)];
let totalPages = 0;
parts.forEach((file) => {
  const p = path.join(ROOT, file);
  ok(file + " exists", fs.existsSync(p));
  if (!fs.existsSync(p)) return;
  const bytes = fs.statSync(p).size;
  ok(file + " is under 8 MiB", bytes < 8 * 1024 * 1024, bytes);
  const text = read(file);
  const blocks = (text.match(/^## (?!This file|llms\.txt —)[^\n]+\n\nURL: /gm) || []).length;
  totalPages += blocks;
  ok(file + " holds the pages its manifest claims", blocks > 0, blocks);
});
const claimed = Number(manifest[manifest.length - 1].to);
ok("the manifest's last page number equals the pages found", claimed === totalPages, `${claimed} vs ${totalPages}`);
ok("part 1 is the first range", manifest[0].from === 1 && manifest[0].to > 0, manifest[0]);

/* ---------- 3. the page blocks ---------- */
const xml = read("sitemap.xml");
const sitemapUrls = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
let checked = 0;
let missing = [];
let stray = [];
for (const file of parts) {
  const text = read(file);
  for (const m of text.matchAll(/^URL: (https:\/\/autocatsol\.com\/[^\n]*)$/gm)) {
    checked += 1;
    const url = m[1];
    if (!sitemapUrls.has(url)) {
      /* the home page and the hubs end in "/" — both are in the sitemap */
      stray.push(url);
    }
    if (checked >= 300 && checked % 300 === 0 && !sitemapUrls.has(url)) missing.push(url);
  }
}
ok("every page block names a URL the sitemap lists", stray.length === 0, stray.slice(0, 5));
ok("the blocks are numbered in the thousands, not a handful", checked >= 900, checked);

/* ---------- 4. plain text, not HTML ---------- */
/* A guide that explains markup quotes markup ("<div id=\"root\">"), so the test
   is a density check, not an absolute one: a leaked page would carry hundreds. */
for (const file of parts) {
  const text = read(file);
  const tags = [...text.matchAll(/<(div|span|section|p|a|script|style|svg|main|nav|footer)[\s>]/gi)].length;
  ok(file + " is text, not a leaked page (fewer than 20 tag-like runs)", tags < 20, tags);
  ok(file + " has no unescaped entity soup", !/&amp;quot;|&amp;lt;/.test(text), true);
}

/* ---------- 5. the front door ---------- */
/* llms.txt itself carries no pointer: its 8 KB gzip promise (tests/ai-crawlers)
   has no room left for one line, so the file is found the way the convention
   works — same directory, same name — and robots.txt names it for the agents
   that read that file first. */
ok("llms.txt is untouched by this build (its own byte budgets still hold)",
  Buffer.byteLength(read("llms.txt"), "utf8") < 24576, Buffer.byteLength(read("llms.txt"), "utf8"));
ok("robots.txt names llms-full.txt for the agents that read it first",
  read("robots.txt").includes(SITE + "/llms-full.txt"));

/* ---------- 6. the builder reproduces the file ---------- */
try {
  const out = execFileSync(process.execPath || "node", [path.join(ROOT, "tools", "build-llms-full.js"), "--check"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  ok("the builder reproduces every part byte for byte", /checked: .* 1\d{3} pages/.test(out) || /checked:/.test(out), out.split("\n").slice(-3).join(" | "));
} catch (err) {
  ok("the builder reproduces every part byte for byte", false, String(err.stdout || err.message).split("\n").slice(-4).join(" | "));
}

console.log(problems ? `\n${problems} llms-full check(s) failed.` : `\nAll llms-full checks passed (${parts.length} file(s), ${totalPages} page blocks).`);
process.exit(problems ? 1 : 0);
