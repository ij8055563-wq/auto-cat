#!/usr/bin/env node
/* =====================================================================
   The search index behind the box at the top of /, /dev/ and /easy/.

   What it does: writes the one data block inside assets/js/tool-search.js
   — three hundred lines of UI read it, and this file is the only thing
   that writes it. The index is the sitemap: every <loc> in sitemap.xml,
   opened on disk (the same loc→file rule the sitemap tests use), with the
   page's own <title> as its label. That is the honest count of what the
   box can find: 1,025 pages today, which is what the placeholder's
   "1,000+" says.

   Why the sitemap and not a hand-written list: the site already decides
   what is a page (index,follow, dated, listed) in sitemap.xml, and every
   page already carries the title a search result should show. A list
   maintained here would drift the day the next shelf ships; a list read
   from the sitemap cannot.

   Why the index is embedded rather than fetched: a fetch would be a
   request on the home page's critical path, and it would fail — leaving a
   dead box — whenever the network hiccups after the HTML arrives. Inline
   it once, cache it, and the box answers at the first keystroke.

   Format: [path, title] pairs, path without the domain, titles with the
   " | AutoCat" suffix removed. ~93 KB raw, ~29 KB gzipped.

     node tools/build-search-index.js            # rewrite the block
     node tools/build-search-index.js --check    # report drift only
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { canonicalHrefs, canonicalText } = require("./canonical-hrefs.js");

const ROOT = path.join(__dirname, "..");
/* Every file this builder writes goes through the one link rule
   (tools/canonical-hrefs.js, 2026-12-18): a page address is printed without
   .html, a directory as /dir/, and /guides.html as the /guides/ hub. The old
   hub-only pass could not reach the page bodies, the footer rows and the
   patches this builder writes into other pages — 154,595 links in all.
   tools/normalize-canonical-links.js --check (tests/canonical-links.test.js)
   reads the tree afterwards, so a rebuild that skips this cannot ship. */
function writeCanonical(file, content) {
  const text = typeof content === "string" ? content : String(content);
  /* href/JSON-LD first, then any bare address in the prose or in a line of
     llms.txt — both name the same page, and both should name it once. */
  fs.writeFileSync(file, canonicalText(canonicalHrefs(text)));
}

const TARGET = path.join(ROOT, "assets", "js", "tool-search.js");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;
const SITE = "https://autocatsol.com";
const START = "/* ===== SEARCH INDEX — written by tools/build-search-index.js, do not edit ===== */";
const END = "/* ===== END SEARCH INDEX ===== */";

/* the file a <loc> opens: "/" is index.html, a trailing slash is a directory
   index, and /x is x.html unless only x/index.html exists (mirrors
   tests/helpers/lastmod.js, so the index names the same files the sitemap does) */
function fileForLoc(loc) {
  const p = String(loc).replace(SITE, "");
  if (p === "" || p === "/") return "index.html";
  if (p.endsWith("/")) return p.slice(1) + "index.html";
  const q = p.slice(1);
  for (const cand of [q + ".html", q + "/index.html", q]) {
    if (fs.existsSync(path.join(ROOT, cand))) return cand;
  }
  return null;
}

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " ", "#x27": "'" };
function decode(s) {
  return String(s).replace(/&(#x?[0-9a-fA-F]+|[a-z]+);/g, (m, k) => {
    if (Object.prototype.hasOwnProperty.call(ENT, k)) return ENT[k];
    const num = k[0] === "#" ? (k[1] === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10)) : NaN;
    return Number.isFinite(num) ? String.fromCharCode(num) : m;
  });
}

/* "Merge & Split PDF Files — Free | AutoCat" -> "Merge & Split PDF Files — Free" */
function label(title) {
  return decode(title).replace(/\s*[|·—–-]\s*AutoCat\s*$/i, "").replace(/\s+/g, " ").trim();
}

function build() {
  const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
  const rows = [];
  const problems = [];
  for (const loc of locs) {
    const file = fileForLoc(loc);
    if (!file) { problems.push("no file for " + loc); continue; }
    const html = fs.readFileSync(path.join(ROOT, file), "utf8");
    const raw = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
    const text = label(raw);
    if (!text) { problems.push("no title in " + file); continue; }
    rows.push([loc.replace(SITE, ""), text]);
  }
  return { rows, problems };
}

const { rows, problems } = build();
if (problems.length) {
  console.log(problems.slice(0, 10).join("\n") + (problems.length > 10 ? "\n…" : ""));
  console.error("\n" + problems.length + " page(s) could not be indexed");
  process.exit(1);
}

const block = START + "\nvar INDEX=" + JSON.stringify(rows) + ";\n" + END;
const src = fs.readFileSync(TARGET, "utf8");
const a = src.indexOf(START);
const b = src.indexOf(END);
if (a === -1 || b === -1 || b < a) {
  console.error("the index markers are missing from assets/js/tool-search.js");
  process.exit(1);
}
const current = src.slice(a, b + END.length);
const bytes = Buffer.byteLength(block, "utf8");

if (current === block) {
  console.log("search index is current: " + rows.length + " pages, " + bytes + " bytes");
  process.exit(0);
}
if (CHECK_ONLY) {
  const wasN = (current.match(/\",\"/g) || []).length + 1;
  console.log("search index is stale: the file carries " + wasN + " pages, the sitemap has " + rows.length);
  process.exit(1);
}
writeCanonical(TARGET, src.slice(0, a) + block + src.slice(b + END.length));
console.log("search index written: " + rows.length + " pages, " + bytes + " bytes (" + (bytes / 1024).toFixed(0) + " KB)");
