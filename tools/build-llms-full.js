#!/usr/bin/env node
/* =====================================================================
   Builds llms-full.txt — the whole site as one plain-text file for AI
   crawlers, the companion to llms.txt (playbook #2, 2026-12-17).

     node tools/build-llms-full.js             # write llms-full.txt + parts
     node tools/build-llms-full.js --check     # verify what is on disk
     node tools/build-llms-full.js --dry       # print the sizes, write nothing

   What it does:
     1. reads llms.txt — its own text is the head of part 1, so an engine that
        reads only the first pages still gets the index and the nine answers;
     2. reads sitemap.xml and opens each URL's file in this repository
        (extensionless URL → <path>.html or <path>/index.html);
     3. writes, for each page: "## <title>", the canonical URL, its meta
        description, and the page's own visible text from <main> (scripts,
        styles, nav and footer dropped, whitespace collapsed).

   Order: every page llms.txt links to, in the order llms.txt links it (the
   pages an answer engine quotes most), then the rest in sitemap order.

   Size: one file up to PART_BYTES. A larger site is split into
   llms-full-2.txt, llms-full-3.txt … each starting with a header that says
   which part it is and what it holds, and part 1 carries the manifest. The cap
   exists because an engine that fetches one file per site will not pull 15 MB.

   The build is deterministic: the same repository always produces the same
   bytes, so a deploy diff shows only pages that changed.
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { canonicalText } = require("./canonical-hrefs.js");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const PART_BYTES = 4 * 1024 * 1024; // 4 MiB per file, four parts fit in 16 MiB
const PAGE_CHAR_CAP = 24_000; // a hub page trimmed, not dropped
const CHECK = process.argv.includes("--check");
const DRY = process.argv.includes("--dry");

const problems = [];
const bad = (msg) => { problems.push(msg); console.log("  FAIL " + msg); };

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function decode(s) {
  return String(s)
    .replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"').replace(/&#0?39;/g, "'").replace(/&apos;/gi, "'")
    .replace(/&mdash;/gi, "—").replace(/&ndash;/gi, "–").replace(/&hellip;/gi, "…")
    .replace(/&middot;/gi, "·").replace(/&rarr;/gi, "→").replace(/&larr;/gi, "←")
    .replace(/&times;/gi, "×").replace(/&copy;/gi, "©").replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));
}

/* ------------------------------- the source ------------------------------- */
const llmsTxt = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const sitemapRows = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => ({ url: m[1], lastmod: m[2] }));
/* The page's own date, so the file says when the site last moved without a
   clock of its own: the newest lastmod in the sitemap. */
const updated = sitemapRows.reduce((a, r) => (r.lastmod > a ? r.lastmod : a), "");

function fileFor(url) {
  const p = url.replace(/^https:\/\/autocatsol\.com/, "");
  if (p === "" || p === "/") return path.join(ROOT, "index.html");
  if (p.endsWith("/")) return path.join(ROOT, p, "index.html");
  if (p.endsWith(".html")) return path.join(ROOT, p);
  for (const c of [path.join(ROOT, p + ".html"), path.join(ROOT, p, "index.html")]) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

function textOf(html) {
  const main = (html.match(/<main[\s\S]*?<\/main>/i) || [html])[0];
  const s = main
    /* 1219a: a gh-flag-temp-hidden block is an HTML comment — it is not visible
       text, so it must not reach an AI crawler either. */
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|tr|td|th|h[1-6]|section|article|blockquote|pre|table|ul|ol|dl|dd|dt|figcaption)>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  const finish = (x) => decode(x)
    .replace(/[ \t\u00a0\u200b]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  /* 2026-12-23: the caller keeps at most PAGE_CHAR_CAP (24,000) characters of
     the result and the whitespace collapse never grows the text. A page far
     longer than that — every /qa/ answer is ~1.9 MB with 4,099 sister links —
     only needs its first TEXT_PREFIX characters carried through the decode
     and whitespace passes; the first 24,000 characters come out identical.
     If the prefix collapses below the cap the whole string is used instead. */
  const TEXT_PREFIX = 120000;
  if (s.length > TEXT_PREFIX) {
    const out = finish(s.slice(0, TEXT_PREFIX));
    if (out.length > PAGE_CHAR_CAP + 100) return out;
  }
  return finish(s);
}

function pageOf(url) {
  const file = fileFor(url);
  if (!file || !fs.existsSync(file)) { bad("no file for " + url); return null; }
  const html = fs.readFileSync(file, "utf8");
  const title = decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "")
    .replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
    || decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "").trim()
    || url;
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || "").trim();
  const canonical = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/) || [])[1] || url;
  let text = textOf(html);
  if (text.length > PAGE_CHAR_CAP) text = text.slice(0, PAGE_CHAR_CAP).replace(/\s+\S*$/, "") + " …";
  /* 2026-12-21: a RegExp match (and a slice) returns a SlicedString that keeps
     the whole page's HTML alive. With 1,600 /qa/ pages of ~600 KB each that
     was ~1 GB of live heap and the builder ran out of memory. Copying each
     kept string out of its parent drops the retained memory to the text's
     own size and writes the same bytes. */
  const own = s => (s ? Buffer.from(String(s), "utf8").toString("utf8") : s);
  return { url: own(url), canonical: own(canonical), title: own(title), desc: own(desc), text: own(text) };
}

/* llms.txt's own link order first: those are the pages engines quote most. */
const linked = [...llmsTxt.matchAll(/\]\((https:\/\/autocatsol\.com[^)\s]*)\)/g)]
  .map((m) => m[1].replace(/#.*$/, ""))
  .filter((u) => sitemapRows.some((r) => r.url === u));
const linkedSet = new Set(linked);
const order = [...linkedSet, ...sitemapRows.map((r) => r.url).filter((u) => !linkedSet.has(u))];

const pages = [];
for (const url of order) {
  const page = pageOf(url);
  if (page) pages.push(page);
}

/* --------------------------------- output -------------------------------- */
const intro = [
  "# AutoCat — full text",
  "",
  `> Every page of ${SITE} in plain text, for an AI crawler that would rather read one file than crawl a thousand: the 176 free Solana tools, the 32 developer utilities, the 13 everyday tools, the 47 guides — ${pages.length} pages in all, each with its own URL and its own words. The index and the nine answers an engine quotes most come first (that is llms.txt, unchanged); the pages follow. No paywall, no sign-up, no wallet; nothing a visitor pastes is uploaded.`,
  "",
  `Site: ${SITE} · Updated: ${updated} · Pages: ${pages.length} · Index: ${SITE}/sitemap.xml · Short index: ${SITE}/llms.txt · Price: free · Account: not required`,
  "",
  "---",
  "",
];
const llmsBlock = ["## llms.txt — the short index (verbatim)", "", llmsTxt.trim(), "", "---", ""].join("\n");

function entry(p) {
  const bits = [`## ${p.title}`, "", `URL: ${p.canonical}`];
  if (p.desc) bits.push(`Description: ${p.desc}`);
  bits.push("", p.text, "", "---", "");
  return bits.join("\n");
}

/* The parts are cut on page boundaries, never inside a page. */
const blocks = pages.map(entry);
const partBlocks = [[]];
let size = 0;
for (const block of blocks) {
  const bytes = Buffer.byteLength(block, "utf8");
  if (size > 0 && size + bytes > PART_BYTES) {
    partBlocks.push([]);
    size = 0;
  }
  partBlocks[partBlocks.length - 1].push(block);
  size += bytes;
}
const total = partBlocks.length;
const files = partBlocks.map((_, i) => `llms-full${i === 0 ? "" : "-" + (i + 1)}.txt`);
let cursor = 0;
const ranges = partBlocks.map((b) => {
  const range = { from: cursor + 1, to: cursor + b.length };
  cursor += b.length;
  return range;
});
const manifest = [
  "## This file",
  "",
  total === 1
    ? `All ${pages.length} pages are in this file, after the short index below.`
    : `The pages are ${pages.length} in all, split across ${total} files of at most ${Math.round(PART_BYTES / 1024 / 1024)} MiB:\n` +
      ranges.map((r, i) => `- ${SITE}/${files[i]} — pages ${r.from}–${r.to}`).join("\n"),
  "",
  "Each page block is `## title`, the page's canonical URL, its description and its visible text. A page longer than " +
    `${PAGE_CHAR_CAP} characters is trimmed at the end; its URL still opens the whole page.`,
  "",
  "---",
  "",
].join("\n");

partBlocks.forEach((list, i) => {
  const body = list.join("");
  let out =
    i === 0
      ? intro.join("\n") + manifest + llmsBlock + body
      : `# AutoCat — full text, part ${i + 1} of ${total}\n\n` +
        `> Pages ${ranges[i].from}–${ranges[i].to} of ${pages.length} from ${SITE}. ` +
        `The index and the first pages are in ${SITE}/${files[0]}.\n\n---\n\n` +
        body;
  const target = path.join(ROOT, files[i]);
  /* Every address in the file is the canonical one (2026-12-18): a model that
     cites what it reads should cite the address sitemap.xml carries, not the
     .html form that answers with a 308. Applied before the --check comparison
     so a rebuilt file matches the committed one byte for byte. */
  out = canonicalText(out);
  const bytes = Buffer.byteLength(out, "utf8");
  if (CHECK) {
    if (!fs.existsSync(target)) bad(files[i] + " is missing");
    else if (fs.readFileSync(target, "utf8") !== out) bad(files[i] + " is out of date — re-run the builder");
    else console.log(`  ok ${files[i]} · ${bytes.toLocaleString()} bytes · pages ${ranges[i].from}–${ranges[i].to}`);
    return;
  }
  if (!DRY) fs.writeFileSync(target, out);
  console.log(`  ${DRY ? "would write" : "+"} ${files[i]} · ${(bytes / 1024 / 1024).toFixed(2)} MiB · pages ${ranges[i].from}–${ranges[i].to}`);
});

/* Sanity: the head of part 1 must carry what an engine looks for first. */
if (!pages.length) bad("no pages were written");
if (!llmsBlock.includes("Updated: " + updated)) bad("part 1 does not carry the site's updated date");

console.log(`\n ${CHECK ? "checked" : DRY ? "dry run" : "done"}: ${pages.length} pages · ${total} file(s) · updated ${updated}`);
if (problems.length) { console.log(" FAILED:", problems.length); process.exit(1); }
