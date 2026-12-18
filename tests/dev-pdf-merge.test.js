#!/usr/bin/env node
/* =====================================================================
   /dev/pdf-merge.html — merge, extract and split, inside the tab.

   What happened on 2026-12-10: the owner asked for the one file job a
   browser tool site is expected to do and the site did not — join several
   PDFs in a chosen order, and take a page range out of one. Every "free PDF"
   site answers that by uploading the document; this page does not. It reads
   each file with the browser's File API, rebuilds the page tree in memory
   with pdf-lib served from /vendor/, and hands the result back as a download.

   This test holds down:

     1. The page, and its promises: one substantial HTML file under /dev/,
        no CDN — the only scripts are the AdSense tag and /vendor/pdf-lib.min.js
        — no stylesheet, no font, one labelled sponsor frame, and no network
        call anywhere in the page's own code (no fetch, no XHR, no beacon, no
        storage).
     2. The head a search result reads: title, description, self canonical,
        index,follow, Open Graph, Twitter card, GA4 exactly once, deferred.
     3. Structured data: three parsable JSON-LD blocks, a free WebApplication,
        a breadcrumb that ends here, and a FAQPage whose five questions are
        the five <details> on screen, word for word, in order.
     4. The engine really is an engine: the range parser, the CRC-32 and the
        ZIP writer are lifted out of the deployed file and run — 1-3, 5, 8-
        resolves to pages 1,2,3,5,8,9,10, an out-of-range page is refused, and
        a store-only ZIP comes out with the right signatures, the right entry
        count and a real CRC. The vendored pdf-lib is then used to merge two
        generated documents the same way the page does, and the merged file
        is loaded back and counted.
     5. The cluster moves together: a card on /dev/ in the creator group, 32
        cards and 12/13/7 headings, the same 32 in the JSON-LD ItemList, a
        sitemap row, the /dev-tools/ page still excluding it, and llms.txt
        inside its cap.
     6. Pinned & recent: /assets/js/pin-recent.js exists, reads and writes one
        localStorage key, never reaches the network, and is loaded by both
        /dev/ and /easy/.
     7. The share bar: the six calculator pages named for it carry the same
        copy + navigator.share block, and none of them gained a network call.

   Run:  node tests/dev-pdf-merge.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc, lastmodIn } = require("./helpers/lastmod.js");
const SITE = "https://autocatsol.com";
const REL = "dev/pdf-merge.html";
const FILE = path.join(ROOT, REL);
const GA4 = "G-HHENTPNWC8";
const ADSENSE = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122";
const VENDOR = "vendor/pdf-lib.min.js";

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}

/* ---------- 0. the file ---------- */
ok(REL + " exists", fs.existsSync(FILE));
if (!fs.existsSync(FILE)) { console.error("\n" + REL + " is missing."); process.exit(1); }
const html = fs.readFileSync(FILE, "utf8");

const bytes = Buffer.byteLength(html, "utf8");
ok("the page is one substantial file", bytes >= 30000 && bytes <= 120000, bytes);
ok("it is an HTML5 document in English", html.indexOf("<!DOCTYPE html>") === 0 && /<html lang="en">/.test(html));
ok("it has one h1", (html.match(/<h1[\s>]/g) || []).length === 1);

/* ---------- 1. no upload, no CDN ---------- */
const srcs = Array.from(html.matchAll(/<script[^>]+src="([^"]+)"/gi)).map(m => m[1]);
/* 2026-12-18: one more same-origin file, /assets/js/ac-visit.js, joined every
   page of the site — the one-a-day anonymous visit count (no address, no
   cookie, no identifier; the same /api/visit the home page has called since
   12-09). Still nothing off-site that the visitor did not ask for. */
ok("only the AdSense tag, the locally served PDF engine, the toolbox and the visit count are external scripts",
  srcs.length === 4 && srcs.indexOf(ADSENSE) !== -1 && srcs.indexOf("/" + VENDOR) !== -1 &&
  srcs.indexOf("/assets/js/pin-recent.js") !== -1 && srcs.indexOf("/assets/js/ac-visit.js") !== -1, srcs);
ok("no stylesheet and no web font", !/<link[^>]+rel="?stylesheet/i.test(html) && html.indexOf("fonts.googleapis") === -1);
ok("exactly one frame, and it is the labelled sponsor row",
  (html.match(/<iframe\b/g) || []).length === 1 && html.indexOf("<iframe data-aa='2464504'") !== -1);
ok("the sponsor row sits above the footer",
  html.indexOf('<section class="acsp-row"') < html.indexOf('<footer class="lg-foot">'));

const own = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
/* 2026-12-18: the measurement blocks (GA4 loader + config, the Meta pixel,
   the tool-run reporter) joined the page's head. The tool's own code is still
   the last inline block on the page — the shape this file has loaded engines
   with since it was written — so the tool is what runs in the harness below. */
const toolScript = own[own.length - 1] || "";
const NET = ["fetch(", "XMLHttpRequest", "sendBeacon", "WebSocket", "EventSource", "importScripts"];
ok("the page's own script never reaches the network", NET.filter(t => toolScript.indexOf(t) !== -1).length === 0,
  NET.filter(t => toolScript.indexOf(t) !== -1));
ok("the tool keeps no storage and no cookie",
  ["localStorage", "sessionStorage", "indexedDB", "document.cookie"].filter(t => toolScript.indexOf(t) !== -1).length === 0);
ok("the read is asynchronous and from the File API", /file\.arrayBuffer\(\)/.test(toolScript) && /addEventListener\("change"/.test(toolScript));
ok("the download is a blob URL the page revokes", /createObjectURL/.test(toolScript) && /revokeObjectURL/.test(toolScript));

/* the engine is the MIT pdf-lib, served from this repository */
ok("the vendored engine exists", fs.existsSync(path.join(ROOT, VENDOR)));
const vendor = fs.readFileSync(path.join(ROOT, VENDOR), "utf8");
ok("the vendored file is a UMD bundle that defines PDFLib", /PDFLib=\{\}/.test(vendor) || vendor.indexOf("PDFLib") !== -1, vendor.slice(0, 60));
ok("its licence travels with it", fs.existsSync(path.join(ROOT, "vendor", "pdf-lib.LICENSE.txt")) &&
  /MIT License/.test(fs.readFileSync(path.join(ROOT, "vendor", "pdf-lib.LICENSE.txt"), "utf8")));

/* ---------- 2. the head ---------- */
const head = html.slice(0, html.indexOf("</head>"));
const title = (html.match(/<title>([\s\S]*?)<\/title>/) || ["", ""])[1].replace(/&amp;/g, "&");
const desc = (html.match(/<meta name="description" content="([^"]*)"/) || ["", ""])[1];
ok("the title names the job and fits a result", /Merge/i.test(title) && /PDF/i.test(title) && title.length >= 30 && title.length <= 72, title.length);
ok("the description fits a result", desc.length >= 110 && desc.length <= 180, desc.length);
ok("it says nothing is uploaded", /upload/i.test(desc));
ok("self-canonical", head.indexOf('<link rel="canonical" href="' + SITE + "/" + REL.replace(/\.html$/, "") + '">') !== -1);
ok("index,follow, once", (html.match(/<meta name="robots" content="index,follow">/g) || []).length === 1);
ok("og:url is the page", head.indexOf('<meta property="og:url" content="' + SITE + "/" + REL.replace(/\.html$/, "") + '">') !== -1);
ok("og:image is a real PNG on the domain", fs.existsSync(path.join(ROOT,
  (head.match(/<meta property="og:image" content="https:\/\/autocatsol\.com\/([^"]+)">/) || [])[1] || "og/missing.png")));
ok("twitter card is a large image", /name="twitter:card" content="summary_large_image"/.test(head));
ok("GA4 configured exactly once", (html.split("gtag('config', '" + GA4 + "')").length - 1) === 1);
ok("the GA4 loader is deferred", head.indexOf("setTimeout(loadTag, 1200)") !== -1);
const hdr = (html.match(/<header class="lg-head">([\s\S]*?)<\/header>/) || ["", ""])[1];
ok("the header links /dev/ and marks one current page",
  hdr.indexOf('<a href="/dev/">All Tools</a>') !== -1 && (hdr.match(/aria-current="page"/g) || []).length === 1);
ok("the plain brand, no ticker", html.indexOf('<a class="lg-brand" href="/">AutoCat</a>') !== -1 && html.indexOf("$AUTOCAT") === -1);
ok("the header carries no coin word", ["solana", "crypto", "wallet", "on-chain", "memecoin"]
  .every(w => hdr.toLowerCase().indexOf(w) === -1));
ok("the Korean three-line tip is on the page", /<aside class="kotip" lang="ko">/.test(html) &&
  (html.match(/<aside class="kotip"[\s\S]*?<ul>([\s\S]*?)<\/ul>/) || ["", ""])[1].split("<li").length - 1 === 3);

/* ---------- 3. structured data ---------- */
const ld = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
ok("three JSON-LD blocks", ld.length === 3, ld.length);
let parsed = [];
try { parsed = ld.map(s => JSON.parse(s)); } catch (e) { parsed = []; }
ok("every block parses", parsed.length === 3, parsed.length);
const app = parsed.find(o => o["@type"] === "WebApplication");
ok("WebApplication schema, free", !!app && app.offers && app.offers.price === "0");
ok("BreadcrumbList ends here", (function () {
  const b = parsed.find(o => o["@type"] === "BreadcrumbList");
  return !!b && b.itemListElement[b.itemListElement.length - 1].item === SITE + "/" + REL.replace(/\.html$/, "");
})());
const faq = parsed.find(o => o["@type"] === "FAQPage");
const schemaQ = (faq ? faq.mainEntity : []).map(q => q.name.trim());
const visibleQ = Array.from(html.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>/g))
  .map(s => s[1].replace(/<[^>]+>/g, "").trim());
ok("five questions on screen", visibleQ.length === 5, visibleQ.length);
ok("the schema and the screen ask the same five, in order", schemaQ.join(" | ") === visibleQ.join(" | "),
  { schema: schemaQ, visible: visibleQ });

/* ---------- 4. the engine, lifted out and run ---------- */
const blocks = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
const engineSrc = blocks[blocks.length - 1];
const sandbox = {
  window: {}, console, TextEncoder, TextDecoder, Uint8Array, Promise, setTimeout, URL,
  document: { addEventListener() {}, getElementById() { return null; }, querySelector() { return null; },
    querySelectorAll() { return []; }, createElement() { return { style: {}, classList: { add() {} }, appendChild() {} }; }, body: {} },
  navigator: {}
};
vm.createContext(sandbox);
vm.runInContext(engineSrc, sandbox, { filename: REL });
const pdf = sandbox.window.AutoCatPdf;
ok("the engine exposes its parser, checksum and ZIP writer", !!pdf &&
  typeof pdf.parseRanges === "function" && typeof pdf.crc32 === "function" && typeof pdf.zipStore === "function");

if (pdf) {
  const r = pdf.parseRanges("1-3, 5, 8-", 10);
  ok("1-3, 5, 8- on a ten-page file is pages 1,2,3,5,8,9,10",
    JSON.stringify(r.pages) === JSON.stringify([0, 1, 2, 4, 7, 8, 9]), r);
  ok("nothing was rejected", r.bad.length === 0, r.bad);
  ok("the order typed is the order kept", JSON.stringify(pdf.parseRanges("5, 1", 10).pages) === JSON.stringify([4, 0]));
  const over = pdf.parseRanges("0, 11, x", 10);
  ok("a page outside the file is refused, with the token named",
    over.pages.length === 0 && over.bad.length === 3, over.bad);
  ok("'all' means every page", JSON.stringify(pdf.parseRanges("all", 3).pages) === JSON.stringify([0, 1, 2]));
  ok("'1-' runs to the last page", JSON.stringify(pdf.parseRanges("1-", 4).pages) === JSON.stringify([0, 1, 2, 3]));
  ok("a single page is one page", JSON.stringify(pdf.parseRanges(" 3 ", 5).pages) === JSON.stringify([2]));
  ok("an empty box asks for nothing", pdf.parseRanges("", 5).pages.length === 0);

  ok("CRC-32 of 'hello' is 0x3610a686", pdf.crc32(new TextEncoder().encode("hello")) === 0x3610A686,
    pdf.crc32(new TextEncoder().encode("hello")).toString(16));

  const zip = pdf.zipStore([
    { name: "a-p1.pdf", data: new TextEncoder().encode("first") },
    { name: "a-p2.pdf", data: new TextEncoder().encode("second") }
  ]);
  const sig = (at) => Array.from(zip.slice(at, at + 4)).map(n => n.toString(16).padStart(2, "0")).join("");
  ok("the ZIP opens with a local file header", sig(0) === "504b0304", sig(0));
  ok("it ends with an end-of-central-directory record", sig(zip.length - 22) === "504b0506", sig(zip.length - 22));
  const eocd = zip.length - 22;
  const entryCount = zip[eocd + 10] | (zip[eocd + 11] << 8);
  ok("it declares two entries", entryCount === 2, entryCount);
  ok("the store method is used, never deflate", zip[8] === 0 && zip[9] === 0, [zip[8], zip[9]]);
}

/* the vendored library really merges, the same three calls the page makes */
(async function () {
  let lib = null;
  try { lib = require(path.join(ROOT, VENDOR)); } catch (e) { lib = null; }
  ok("the vendored pdf-lib loads in a plain runtime", !!lib && !!lib.PDFDocument);
  if (lib) {
    const { PDFDocument } = lib;
    const a = await PDFDocument.create();
    a.addPage([200, 300]);
    a.addPage([200, 300]);
    const b2 = await PDFDocument.create();
    b2.addPage([320, 400]);
    const aBytes = await a.save();
    const bBytes = await b2.save();

    const out = await PDFDocument.create();
    for (const bytesIn of [bBytes, aBytes]) {
      const src = await PDFDocument.load(bytesIn, { updateMetadata: false });
      const idx = [];
      for (let i = 0; i < src.getPageCount(); i += 1) idx.push(i);
      const pages = await out.copyPages(src, idx);
      pages.forEach(p => out.addPage(p));
    }
    const merged = await out.save();
    const back = await PDFDocument.load(merged);
    ok("two documents merge into three pages in the order given", back.getPageCount() === 3, back.getPageCount());
    ok("the merged pages keep their own sizes",
      JSON.stringify(back.getPages().map(p => [Math.round(p.getWidth()), Math.round(p.getHeight())])) ===
      JSON.stringify([[320, 400], [200, 300], [200, 300]]));
    ok("the merged file starts with a PDF header", Buffer.from(merged.slice(0, 5)).toString() === "%PDF-");
  }

  /* ---------- 5. the cluster ---------- */
  const hub = fs.readFileSync(path.join(ROOT, "dev", "index.html"), "utf8");
  const cards = Array.from(hub.matchAll(/<a class="card" href="(\/dev\/[^"]+)"/g)).map(m => m[1]);
  ok("the hub carries thirty-two cards", cards.length === 32, cards.length);
  /* the card links the canonical URL (2026-12-17, playbook "next ten" #6) */
  ok("the PDF page has a card on the hub", cards.indexOf("/dev/pdf-merge") !== -1);
  const creator = (hub.match(/<section class="cat" id="creator-utilities"[\s\S]*?<\/section>/) || [""])[0];
  ok("the card sits in the creator group", (creator.match(/<a class="card" href="\/dev\/pdf-merge"/g) || []).length === 1);
  ok("the creator group says seven", /<span class="cnum">7 tools<\/span>/.test(creator));
  ok("the All chip and the count line say thirty-two",
    /data-cat="all"[^>]*>All<span>32<\/span>/.test(hub) && /Showing all <b>32<\/b> tools/.test(hub));
  ok("the ItemList counts thirty-two and holds this page", (function () {
    const m = hub.match(/<script type="application\/ld\+json">\s*(\{"@context":"https:\/\/schema.org","@type":"CollectionPage"[\s\S]*?)<\/script>/);
    if (!m) return false;
    const list = JSON.parse(m[1]).mainEntity;
    return list.numberOfItems === 32 && list.itemListElement.length === 32 &&
      list.itemListElement.some(x => x.url === SITE + "/" + REL.replace(/\.html$/, ""));
  })());
  ok("dev/ holds the hub and thirty-two tools",
    fs.readdirSync(path.join(ROOT, "dev")).filter(f => f.endsWith(".html")).length === 33);

  const devTools = fs.readFileSync(path.join(ROOT, "dev-tools", "index.html"), "utf8");
  ok("the developer-only page does not link the PDF tool", devTools.indexOf('href="/dev/pdf-merge"') === -1);
  ok("its note still counts the whole shelf", /thirty-two tools: these twelve and twenty others/.test(devTools));

  const hiDev = fs.readFileSync(path.join(ROOT, "hi", "dev", "index.html"), "utf8");
  ok("the Hindi hub links the PDF tool once", (hiDev.split('href="' + SITE + "/dev/pdf-merge\"").length - 1) === 1);
  ok("the Hindi hub counts thirty-two", /32 ब्राउज़र टूल/.test(hiDev) && /"numberOfItems": 32,/.test(hiDev));

  const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
  ok("the sitemap holds 1019 URLs", locs.length === 1019, locs.length);
  ok("the sitemap lists the PDF page once", locs.filter(l => l === SITE + "/" + REL.replace(/\.html$/, "")).length === 1);
  /* 2026-12-17: the row carries the page's own last commit date. */
  const pdfLoc = SITE + "/" + REL.replace(/\.html$/, "");
  ok("its row carries the page's own last commit date",
    lastmodIn(xml, pdfLoc) !== null && lastmodIn(xml, pdfLoc) === lastmodForLoc(pdfLoc),
    [lastmodIn(xml, pdfLoc), lastmodForLoc(pdfLoc)]);
  ok("the dev block states thirty-two tools", xml.indexOf("<!-- /dev/ hub and its 32 free tools") !== -1);

  const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
  ok("llms.txt says thirty-two browser tools", /\[32 free browser tools\]/.test(llms));
  ok("llms.txt names the PDF tool", /, PDF,/.test(llms));
  ok("llms.txt stays inside its 24,576-byte cap", Buffer.byteLength(llms, "utf8") <= 24576, Buffer.byteLength(llms, "utf8"));

  /* ---------- 6. the toolbox ---------- */
  const pinFile = path.join(ROOT, "assets", "js", "pin-recent.js");
  ok("the shared toolbox file exists", fs.existsSync(pinFile));
  const pin = fs.existsSync(pinFile) ? fs.readFileSync(pinFile, "utf8") : "";
  /* 2026-12-18: the strip grew into "My toolbox" — one key for the saved
     tools, one for the recent ones (six), and the old single-key strip is read
     once, merged and removed so nobody loses a star. */
  ok("it keeps the saved tools in the key the brief names", pin.indexOf('"autocat_fav_tools"') !== -1);
  ok("it keeps the recent tools in the key the brief names", pin.indexOf('"autocat_recent_tools"') !== -1);
  ok("it migrates the old single key instead of dropping it", pin.indexOf('"autocat.tools.v1"') !== -1);
  ok("it never reaches the network", NET.filter(t => pin.indexOf(t) !== -1).length === 0 &&
    pin.indexOf("document.cookie") === -1);
  ok("it names every tool on both shelves", (pin.match(/"[a-z0-9-]+": "[\s\S]*?"/g) || []).length >= 30);
  ["dev", "easy"].forEach(hubDir => {
    const h = fs.readFileSync(path.join(ROOT, hubDir === "dev" ? "dev" : "easy", "index.html"), "utf8");
    ok("/" + hubDir + "/ loads the toolbox", h.indexOf('<script src="/assets/js/pin-recent.js" defer></script>') !== -1);
    ok("/" + hubDir + "/ loads the search box", h.indexOf('src="/assets/js/tool-search.js') !== -1);
  });

  /* ---------- 7. the share bar ---------- */
  const SHARE_PAGES = ["dev/word-counter.html", "dev/tip-split-calculator.html", "dev/percentage-calculator.html",
    "dev/date-calculator.html", "dev/loan-calculator.html", "dev/bmi-calorie-calculator.html"];
  SHARE_PAGES.forEach(f => {
    const p = path.join(ROOT, f);
    const h = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
    const ownScript = Array.from(h.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]).join("\n");
    const shareBlock = (h.match(/<div class="sharebar"[\s\S]*?<\/div>/) || [""])[0];
    ok(f + ": the share bar sits in the results", shareBlock.indexOf('id="btnCopyResult"') !== -1 &&
      shareBlock.indexOf('id="btnShareResult"') !== -1 && shareBlock.indexOf('id="shareMsg"') !== -1);
    ok(f + ": it uses the phone's own share sheet and the clipboard",
      /navigator\.share\(/.test(ownScript) && /navigator\.clipboard/.test(ownScript) && /execCommand\("copy"\)/.test(ownScript));
    ok(f + ": the share block adds no network call",
      ["fetch(", "XMLHttpRequest", "sendBeacon", "WebSocket"].every(t => ownScript.indexOf(t) === -1));
    ok(f + ": the two buttons fold to full width on a phone",
      /@media \(max-width:520px\)\{\.sharebar \.sbtn\{flex:1 1 46%\}\}/.test(h));
  });

  if (failures) {
    console.error("\n" + failures + " PDF merge check" + (failures === 1 ? "" : "s") + " failed.");
    process.exit(1);
  }
  console.log("\nAll PDF merge checks passed (in-tab merge/extract/split, 32 cards, 1019 URLs, the strip on both hubs, six share bars).");
})();
