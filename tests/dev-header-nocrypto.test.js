#!/usr/bin/env node
/* =====================================================================
   /dev/ header — a developer page must not open on a coin ticker.

   What happened on 2026-12-09: the pitch plan for the free dev tools
   (drafts/dev26-media-outreach-10-1209.md §3-4) found that the header of
   all twenty-seven /dev/ pages still carried the brand badge
   `<span>$AUTOCAT</span>` next to "AutoCat". The tool, guide and FAQ copy
   was already clean — tests/dev-json-formatter.test.js pins that — but an
   editor of a plain JavaScript newsletter, or an AdSense reviewer, sees
   the header first, and a ticker there reads as a coin page.

   So commit d24f65b removed the badge from the header of the hub and the
   twenty-six tools. This test holds that decision down:

     1. Every page under dev/ carries the plain brand
        `<a class="lg-brand" href="/">AutoCat</a>` exactly once, and no
        `$AUTOCAT` anywhere on the page.
     2. The header of every page holds no coin vocabulary and no "$"
        ticker: the five section links and the current page stay as they
        were, so the nav is still usable, only free of the badge.
     3. The work/dev-hub source of the hub and the pack templates that
        build the other pages carry the same plain brand, so a republish
        cannot bring the badge back.
     4. ai.html is not part of this and still hashes to its commit;
        sitemap.xml still holds 1035 URLs — this change adds and removes no
        page.

   Run:  node tests/dev-header-nocrypto.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const DEV = path.join(ROOT, "dev");
const BRAND = '<a class="lg-brand" href="/">AutoCat</a>';
/* re-pinned 2026-12-18: ai.html's three bot doors now carry ?start=web_scan,
   so a site door no longer arrives at the bot as a bare /start (the `direct`
   bucket the funnel compares every campaign against). Text of the page and
   every other link are unchanged; an intentional edit, not drift. */
/* re-pinned 2026-12-18 (1218r): ai.html now carries a FAQPage JSON-LD block for the six visible questions and the footer column headings are h3 (was h4 after h2) — an intentional edit, not drift. */
const AI_HASH = "eed080313cbb57f4923da48b714e108ca83495dd3946247e646e892e33de3ddd"
/* re-pinned 2026-12-18: every internal link ai.html prints is now the canonical, extension-free address (2026-12-18 audit: 154,595 .html hrefs became 0), so the file's bytes and its digest changed — an intentional edit, not drift */; /* re-pinned 2026-12-12 (stale counts on the free-shelf strip and the footer): the shelf said 31 /dev/ tools and 100 developer Q&A, and both /qa/ links said 100 — now 32 and 130, an intentional edit, not drift; re-pinned 2026-12-14: /ai.html's title, description, share cards and lede now name the 176-tool site instead of 61 research tools (the page's own 61 cards still read 61), and the terminal demo reports ToolRun after a run the visitor asked for — an intentional edit, not drift; re-pinned 2026-12-16: /ai.html's page-view counter and its hand-off listener moved from the end of the body into <head>, so a reader the ad sends to the landing is counted before the body is parsed — the counter was never reached on a one-second visit; an intentional edit, not drift; re-pinned 2026-12-16: /ai.html's <title> (73 → 55 chars) and meta description (163 → 153 chars) were shortened for the Google search snippet — an intentional edit, not drift; re-pinned 2026-12-17: /ai.html's rel=canonical and og:url now name the extension-free address (https://autocatsol.com/ai), because Cloudflare Pages answers /ai.html with a 308 to /ai, so the file's hash changed — an intentional edit, not drift */

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}

/* ---------- 0. the cluster is the twenty-seven pages ---------- */
const pages = fs.readdirSync(DEV).filter(f => f.endsWith(".html")).sort();
ok("dev/ holds the hub and thirty-two tools", pages.length === 33, pages.length);

/* ---------- 1. the plain brand, and no ticker on the page ---------- */
const noBrand = [], withTicker = [], wrongCount = [];
pages.forEach(f => {
  const html = fs.readFileSync(path.join(DEV, f), "utf8");
  const n = (html.split(BRAND).length - 1);
  if (n !== 1) wrongCount.push(f + ":" + n);
  if (html.indexOf("$AUTOCAT") !== -1) withTicker.push(f);
  if (html.indexOf('<span>$AUTOCAT</span>') !== -1) noBrand.push(f);
});
ok("every page carries the plain brand exactly once", wrongCount.length === 0, wrongCount);
ok("no page carries the $AUTOCAT ticker", withTicker.length === 0, withTicker);
ok("no page still wraps a span in the brand", noBrand.length === 0, noBrand);

/* ---------- 2. the header: five links, no coin vocabulary ---------- */
const COIN = ["$", "solana", "crypto", "memecoin", "blockchain", "wallet", "on-chain",
  "airdrop", "web3", "defi", "nft", "tokenomics", "staking", "satoshi", "pump.fun"];
const headerProblems = [], linkProblems = [], currentProblems = [];
pages.forEach(f => {
  const html = fs.readFileSync(path.join(DEV, f), "utf8");
  const m = html.match(/<header class="lg-head">([\s\S]*?)<\/header>/);
  if (!m) { headerProblems.push(f + ":no-header"); return; }
  const head = m[1];
  const hits = COIN.filter(w => head.toLowerCase().indexOf(w) !== -1);
  if (hits.length) headerProblems.push(f + ":" + hits.join(","));
  const links = Array.from(head.matchAll(/<a [^>]*href="([^"]+)"[^>]*>/g)).map(x => x[1]);
  /* The six doors, compared on the page each link opens: the /dev/ hub dropped
     the .html extension on 2026-12-17 (playbook "next ten" #6, GitHub Pages
     308s the .html form) while the tool pages still print it, and both name
     the same page. */
  const doorOf = h => h.replace(/\.html$/, "");
  const want = ["/", "/ai", "/guides/", "/glossary/", "/about", "/dev/"];
  const missing = want.filter(h => links.map(doorOf).indexOf(h) === -1);
  if (missing.length) linkProblems.push(f + ":" + missing.join(","));
  if ((head.match(/aria-current="page"/g) || []).length !== 1) currentProblems.push(f);
});
ok("no header carries a coin word or a ticker", headerProblems.length === 0, headerProblems);
ok("every header keeps its six doors", linkProblems.length === 0, linkProblems);
ok("every header marks exactly one current page", currentProblems.length === 0, currentProblems);

/* ---------- 3. the sources that build these pages agree ---------- */
/* The build sources live beside the checkout in the workspace (work/dev-hub,
   the dev-tools-pack folders and work/dev-json-formatter). A plain clone does
   not have them, so this block is checked where they exist and skipped where
   they do not. */
const WORK = path.join(ROOT, "..", "work");
if (!fs.existsSync(WORK)) {
  console.log("SKIP  the build sources are not beside this checkout; the 27 deployed pages above are the check");
} else {
  const SOURCES = [path.join(WORK, "dev-hub", "index.html"),
    path.join(WORK, "dev-json-formatter", "src", "template.html")];
  fs.readdirSync(WORK).filter(d => /^dev-tools-pack\d*$/.test(d)).forEach(d => {
    const src = path.join(WORK, d, "src");
    if (!fs.existsSync(src)) return;
    fs.readdirSync(src).forEach(t => {
      const tpl = path.join(src, t, "template.html");
      if (fs.existsSync(tpl)) SOURCES.push(tpl);
    });
  });
  const SOURCES_OK = SOURCES.filter(p => fs.existsSync(p));
  ok("the hub source, the formatter template and the twenty-five pack templates are here",
    SOURCES_OK.length === 27, { found: SOURCES_OK.length, wanted: SOURCES.length });
  const srcBad = SOURCES_OK.filter(p => {
    const s = fs.readFileSync(p, "utf8");
    return s.indexOf(BRAND) === -1 || s.indexOf("$AUTOCAT") !== -1;
  });
  ok("every source builds the plain brand and none rebuilds the ticker",
    srcBad.length === 0, srcBad.map(p => path.basename(path.dirname(p))));
}

/* ---------- 4. nothing else moved ---------- */
ok("sitemap.xml still holds 1035 URLs",
  (fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").match(/<loc>/g) || []).length === 1035);
ok("ai.html still hashes to " + AI_HASH.slice(0, 12) + "…",
  crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "ai.html"))).digest("hex") === AI_HASH);
ok("the pages still point at their own canonical",
  pages.every(f => {
    const html = fs.readFileSync(path.join(DEV, f), "utf8");
    const want = "https://autocatsol.com/dev/" + (f === "index.html" ? "" : f.replace(/\.html$/, ""));
    return html.indexOf('<link rel="canonical" href="' + want + '">') !== -1;
  }));

if (failures) {
  console.error("\n" + failures + " dev header check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll dev header checks passed (30 pages, plain brand, no ticker, sources agree).");
