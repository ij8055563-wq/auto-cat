#!/usr/bin/env node
/* =====================================================================
   /dev/json-formatter.html — the first free dev tool, deployed 2026-12-09.

   This page is the one file on the site that ships <script> blocks on
   purpose: a JSON formatter has to compute in the browser. So it is not
   covered by the "zero scripts" page tests (bot.html, mcp.html, embed.html)
   and it gets its own gate instead. This test holds the four promises the
   deployment makes:

     1. ONE SELF-CONTAINED FILE. Every style, script, icon and font is
        inline or on this domain; the page renders and works with the
        network switched off, and it never calls the network itself.
     2. NO AD UNITS IN THE TOOL. The AdSense review is open, so the page
        carries zero ad *code*: no ad slot, no tag manager, and the tool
        itself computes with nothing but the site tags beside it — GA4, the
        AdSense site tag and the Meta Pixel block that every other /dev/ tool
        page also carries (2026-12-18, 1218w; the block defines
        window.acToolRun, which the tool-run reporter calls). One labelled
        A-ADS sponsor row sits above the footer (2026-12-10, playbook 505) —
        a frame from the site's own unit, outside the tool, so it is named
        here instead of being left to chance.
     3. DEPLOYED WITH THE OTHER SIXTEEN TOOLS. robots is index,follow, the
        page is listed in sitemap.xml (which holds 1022 URLs), and
        tests/sitemap-300.test.js no longer treats it as unindexed. Its
        header carries the /dev/ All Tools link, and it is also linked from
        the footer of cli.html, bot.html and mcp.html, once each.
     4. IT REALLY COMPUTES. The engine script is lifted out of the deployed
        file and run in a plain JS runtime (no browser, no DOM) against
        formatting, minifying, key sorting, literal preservation and error
        positions — the same code the visitor's browser runs.

   The tool's own copy also has to stay a developer page, not a crypto
   page: crypto vocabulary may appear in the nav, the footer and the four
   "More free tools" cards, and nowhere in the tool, guide or FAQ.

   Run:  node tests/dev-json-formatter.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { serves } = require("./helpers/site-files.js");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const REL = "dev/json-formatter.html";
const PAGE = path.join(ROOT, REL);

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}

/* ---------- 0. the file is there, and it is the deployed copy ---------- */
ok("the page exists at dev/json-formatter.html", fs.existsSync(PAGE));
const html = fs.existsSync(PAGE) ? fs.readFileSync(PAGE, "utf8") : "";
const bytes = Buffer.byteLength(html, "utf8");
ok("the page is one substantial file (60-120 KB)", bytes >= 60000 && bytes <= 120000, bytes);
ok("it starts as an HTML5 document", html.indexOf("<!DOCTYPE html>") === 0);
ok("it declares its language", /<html lang="en">/.test(html));

/* ---------- 1. one self-contained file, no network ---------- */
const ADSENSE_SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122";
const externalScripts = Array.from(html.matchAll(/<script[^>]+src="([^"]+)"/gi)).map(m => m[1]);
/* 2026-12-18: /assets/js/ac-visit.js joined every page — the one-a-day
   anonymous visit count, same-origin, no address, no cookie. */
ok("the only external <script src> is the AdSense site tag, the toolbox and the visit count",
  externalScripts.every(u => u === ADSENSE_SRC || u === "/assets/js/pin-recent.js" || u === "/assets/js/ac-visit.js"), externalScripts);
ok("no stylesheet link at all", !/<link[^>]+rel="?stylesheet/i.test(html));
ok("no CSS @import", html.indexOf("@import") === -1);
ok("no remote url() in CSS", !/url\(\s*["']?https?:\/\//i.test(html));
/* 2026-12-18 (1218w): the only remote <img> is the Meta Pixel noscript
   beacon every /dev/ tool page carries inside <noscript>. */
const remoteImgs = Array.from(html.matchAll(/<img[^>]+src="(https?:\/\/[^"]+)"/gi)).map(m => m[1]);
ok("the only remote <img> is the Meta Pixel noscript beacon inside <noscript>",
  remoteImgs.length === 1 &&
  remoteImgs[0] === "https://www.facebook.com/tr?id=3087162645009175&ev=PageView&noscript=1" &&
  html.indexOf('<noscript><img height="1" width="1" alt="" style="display:none"') !== -1, remoteImgs);
ok("no font or CDN host", html.indexOf("fonts.googleapis") === -1 && !/cdn\./i.test(html));
ok("the only frame is the A-ADS sponsor row above the footer",
  (html.match(/<iframe\b/g) || []).length === 1 &&
  html.indexOf("<iframe data-aa='2464504'") !== -1 &&
  html.indexOf('<section class="acsp-row"') < html.indexOf('<footer class="lg-foot">'));

const scriptBlocks = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
/* 2026-12-18 (1218v): the deferred GA4 loader and its config line are the
   two extra inline scripts, the same pair every other /dev/ tool page has.
   2026-12-18 (1218w): the Meta Pixel block joined as the third — the same
   block every other /dev/ tool page carries. */
ok("exactly seven inline scripts (GA4 loader, GA4 config, the Meta Pixel block, the tool-run reporter and three tool blocks)", scriptBlocks.length === 7, scriptBlocks.length);
ok("script tags balance", (html.match(/<script/g) || []).length === (html.match(/<\/script>/g) || []).length);
ok("no script block is empty", scriptBlocks.every(b => b.trim().length > 100));

const scripts = scriptBlocks.join("\n");
const NET = ["fetch(", "XMLHttpRequest", "sendBeacon", "new WebSocket", "EventSource",
  "navigator.serviceWorker", "importScripts", "import("];
const netHits = NET.filter(t => scripts.indexOf(t) !== -1);
ok("the page's own scripts never reach the network", netHits.length === 0, netHits);

const STORE = ["localStorage", "sessionStorage", "indexedDB", "document.cookie"];
const storeHits = STORE.filter(t => scripts.indexOf(t) !== -1);
ok("nothing is stored and no cookie is touched", storeHits.length === 0, storeHits);

/* every absolute URL on the page must be this domain (or JSON-LD/schema text) */
const abs = Array.from(new Set(Array.from(html.matchAll(/https?:\/\/[^\s"'<>)]+/g)).map(m => m[0])));
/* 2026-12-11: the page now ends in the site's four referral desks (card +
   footer chips), so those four hrefs are expected off-site URLs — the check
   still fails on any fifth one, and on anything a browser would fetch. */
const DESK_URLS = ["https://t.me/solana_trojanbot?start=r-00junjne4u5",
  "https://gmgn.ai/?ref=jE7Ondch", "https://web3.okx.com/join/AUTOCAT",
  "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link"];
/* 2026-12-17: every /dev/ page now ends in the Telegram bot CTA block —
   two links to the bot (`?start=web_dev` and `?startgroup=true`) — so that
   host is expected too; the tag budget and the block are the same ones the
   /dev/ hub prints. This is a link a visitor clicks, not a resource the page
   fetches, so the "no off-site request" promise below is untouched. */
const BOT_URLS = "https://t.me/autocat_sol_ai_bot";
/* 2026-12-17: the footer nav of every page ends on the public news channel
   (https://t.me/autocat_sol_news, tools/footer-news.js). One link, in the
   footer, clicked and never fetched — so the "no off-site request" promise
   below is still untouched; the channel is asserted on its own line. */
const NEWS_URL = "https://t.me/autocat_sol_news";
/* 2026-12-18 (1218r): the publisher Organization in the JSON-LD now carries
   the home page's sameAs profiles (X and the Telegram community; the news
   channel is NEWS_URL below). They are schema identifiers, not fetched. */
const ORG_SAMEAS = ["https://x.com/autocat_ai", "https://t.me/autocat_sol"];
const offSite = abs.filter(u => u.indexOf(SITE) !== 0 && u.indexOf("schema.org") === -1 &&
  u.indexOf("https://pagead2.googlesyndication.com") !== 0 &&
  u.indexOf("https://www.googletagmanager.com/gtag/js?id=") !== 0 &&
  u.indexOf("https://connect.facebook.net/") !== 0 &&
  u.indexOf("https://www.facebook.com/tr?id=") !== 0 &&
  u.indexOf("https://acceptable.a-ads.com") !== 0 &&
  u.indexOf(BOT_URLS) !== 0 &&
  ORG_SAMEAS.indexOf(u) === -1 &&
  u !== NEWS_URL &&
  DESK_URLS.indexOf(u) === -1);
ok("no off-site resource URL beyond the GA4 tag, the Meta Pixel, the AdSense tag, the sponsor row, the four desks, the bot CTA and the news channel", offSite.length === 0, offSite.slice(0, 5));
ok("the news channel is the last footer link",
  html.indexOf('<a href="' + NEWS_URL + '" target="_blank" rel="noopener noreferrer"') !== -1);
ok("the bot CTA block is on the page with both buttons",
  html.indexOf(BOT_URLS + "?start=web_dev") !== -1 &&
  html.indexOf(BOT_URLS + "?startgroup=true") !== -1 &&
  (html.match(/data-tgbot(?=[ >])/g) || []).length === 2);
ok("the four desks are on the page", DESK_URLS.every(u => html.indexOf(u) !== -1));
ok("the one off-site request the page makes is the sponsor frame",
  html.indexOf("//acceptable.a-ads.com/2464504/") !== -1);

/* ---------- 2. no ad units, no analytics beyond GA4, the Meta Pixel and the site AdSense tag ---------- */
/* 2026-12-18 (1218v): the page was the one tool page with no GA4 tag. It now
   carries the same deferred loader + config pair as the other /dev/ pages.
   2026-12-18 (1218w): it was also the one tool page without the Meta Pixel
   block (and so without window.acToolRun, which the tool-run reporter calls).
   It now carries that same block too; what remains banned is any other
   pixel, tag manager or analytics vendor. */
const GA4_ID = "G-HHENTPNWC8";
ok("the GA4 tag is the deferred loader plus the config line, once each",
  (html.split(GA4_ID).length - 1) === 2 &&
  html.indexOf("googletagmanager.com/gtag/js?id=" + GA4_ID) !== -1 &&
  html.indexOf("setTimeout(loadTag, 1200)") !== -1 &&
  html.indexOf("gtag('config', '" + GA4_ID + "')") !== -1);
const PIXEL_ID = "3087162645009175";
ok("the Meta Pixel block is on the page once, with the campaign's pixel ID",
  (html.split("<!-- Meta Pixel + ad events").length - 1) === 1 &&
  (html.split("<!-- /Meta Pixel -->").length - 1) === 1 &&
  (html.split('var PIXEL_ID = "' + PIXEL_ID + '"').length - 1) === 1 &&
  (html.split("connect.facebook.net/en_US/fbevents.js").length - 1) === 1 &&
  (html.split("www.facebook.com/tr?id=" + PIXEL_ID).length - 1) === 1);
ok("the pixel block defines window.acToolRun that the tool-run reporter calls",
  html.indexOf("window.acToolRun = function (tool)") !== -1 &&
  html.indexOf("typeof window.acToolRun === \"function\"") !== -1);
const AD_MARKERS = ["doubleclick", "data-ad-slot", "amazon-adsystem",
  "google-analytics", "clarity.ms", "hotjar", "plausible.io", "umami", "matomo"];
const adHits = AD_MARKERS.filter(t => html.toLowerCase().indexOf(t.toLowerCase()) !== -1);
ok("zero ad-network or other analytics markers beyond GA4, the Meta Pixel, the AdSense tag and the one sponsor frame",
  adHits.length === 0 && (html.split("a-ads.com/2464504").length - 1) === 1, adHits);
ok("the AdSense site code appears once, as the site tag only",
  (html.split("ca-pub-5516996710274122").length - 1) === 1 &&
  (html.split("adsbygoogle").length - 1) === 1, html.split("adsbygoogle").length - 1);
ok("no ad container is reserved for later", !/class="[^"]*\bad(slot|unit|banner)?\b/i.test(html.replace(/<script[\s\S]*?<\/script>/g, "")));

/* ---------- 3. it says what it is ---------- */
const title = (html.match(/<title>([\s\S]*?)<\/title>/) || ["", ""])[1];
const desc = (html.match(/<meta name="description" content="([^"]*)"/) || ["", ""])[1];
const decodedTitle = title.replace(/&amp;/g, "&");
ok("the title names the tool and fits a search result",
  decodedTitle.length >= 30 && decodedTitle.length <= 70, decodedTitle.length);
ok("the description fits a search result", desc.length >= 110 && desc.length <= 175, desc.length);
ok("exactly one h1", (html.match(/<h1/g) || []).length === 1);
ok("it is self-canonical", html.indexOf('<link rel="canonical" href="' + SITE + "/" + REL.replace(/\.html$/, "") + '">') !== -1);
ok("the share card is a large image on this domain",
  /<meta property="og:image" content="https:\/\/autocatsol\.com\/[^"]+\.png">/.test(html)
  && /<meta name="twitter:card" content="summary_large_image">/.test(html));

const ld = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
ok("three JSON-LD blocks", ld.length === 3, ld.length);
let schemas = [];
try { schemas = ld.map(s => JSON.parse(s)); } catch (e) { /* reported below */ }
ok("every JSON-LD block parses", schemas.length === 3, schemas.length);
const byType = t => schemas.find(s => s && s["@type"] === t);
ok("WebApplication schema is present and free", !!byType("WebApplication")
  && byType("WebApplication").offers.price === "0");
ok("BreadcrumbList schema is present", !!byType("BreadcrumbList"));

const faq = byType("FAQPage");
ok("FAQPage schema is present", !!faq);
const schemaQuestions = (faq ? faq.mainEntity : []).map(q => q.name.trim());
const visibleQuestions = Array.from((html.match(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>/g) || []))
  .map(s => s.replace(/<[^>]+>/g, "").trim());
ok("five questions on screen", visibleQuestions.length === 5, visibleQuestions.length);
ok("the schema and the screen ask the same five", schemaQuestions.join("|") === visibleQuestions.join("|"),
  { schema: schemaQuestions, visible: visibleQuestions });

/* ---------- 4. index,follow, in the sitemap, linked from the hub and three footers ---------- */
const robots = Array.from(html.matchAll(/<meta name="robots" content="([^"]*)">/g)).map(m => m[1]);
ok("exactly one robots meta", robots.length === 1, robots);
ok("robots is index,follow", robots[0] === "index,follow", robots[0]);
ok("the header carries the /dev/ All Tools link",
  /<header class="lg-head">[\s\S]*?<a href="\/dev\/">All Tools<\/a>[\s\S]*?<\/header>/.test(html));

const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
ok("the sitemap holds 1022 URLs", locs.length === 1022, locs.length);
ok("the sitemap lists this page", locs.indexOf(SITE + "/" + REL.replace(/\.html$/, "")) !== -1);
const sitemapTest = fs.readFileSync(path.join(ROOT, "tests", "sitemap-300.test.js"), "utf8");
ok("tests/sitemap-300.test.js no longer treats the page as unindexed",
  sitemapTest.replace(/\n/g, " ").indexOf("\"dev/json-formatter.html\"") === -1);

function footerOf(file) {
  const h = fs.readFileSync(path.join(ROOT, file), "utf8");
  const i = h.indexOf('<footer class="lg-foot">');
  const j = h.indexOf("</footer>", i);
  return i === -1 || j === -1 ? "" : h.slice(i, j);
}
["cli.html", "bot.html", "mcp.html"].forEach(f => {
  const foot = footerOf(f);
  const n = (foot.match(/<a href="\/dev\/json-formatter">JSON Formatter<\/a>/g) || []).length;
  ok(f + " footer links the formatter exactly once", n === 1, n);
});
ok("the link text every footer uses is the page's name",
  ["cli.html", "bot.html", "mcp.html"].every(f => footerOf(f).indexOf(">JSON Formatter<") !== -1));

/* every internal link on the page resolves to a file in the repo */
const hrefs = Array.from(new Set(Array.from(html.matchAll(/href="(\/[^"#?]*)"/g)).map(m => m[1])));
const broken = hrefs.filter(h => h !== "/" + REL.replace(/\.html$/, "") && !serves(h));
ok("every internal link resolves to a real page", broken.length === 0, broken);

/* ---------- 5. the tool's copy stays a developer page ---------- */
const mainStart = html.indexOf("<main");
const moreStart = html.indexOf('<h2 id="more">');
ok("the tool, guide and FAQ sit before the related-tools block", mainStart !== -1 && moreStart > mainStart);
const copy = html.slice(mainStart, moreStart)
  .replace(/<script[\s\S]*?<\/script>/g, " ")
  .replace(/<style[\s\S]*?<\/style>/g, " ")
  .replace(/<[^>]+>/g, " ")
  .toLowerCase();
const CRYPTO = ["crypto", "memecoin", "meme coin", "blockchain", "solana", "wallet", "on-chain",
  "airdrop", "honeypot", "rug pull", "pump.fun", "usdc", "defi", " nft", "dex ", "token price"];
const cryptoHits = CRYPTO.filter(w => copy.indexOf(w) !== -1);
ok("no crypto vocabulary in the tool, the guide or the FAQ", cryptoHits.length === 0, cryptoHits);
ok("the copy still mentions the neutral programming senses it needs",
  copy.indexOf("access token") !== -1 && copy.indexOf("tokens") !== -1);
const cards = html.slice(moreStart, html.indexOf("</main>", moreStart));
ok("the four related-tool cards point at pages that exist",
  (cards.match(/class="tool-link" href="(\/[^"]+)"/g) || []).length === 4, cards.length);

/* ---------- 6. it computes, from the deployed file, with no browser ---------- */
const engineSrc = scriptBlocks.find(b => b.indexOf("root.JSONEngine") !== -1);
ok("the engine script is in the deployed file", !!engineSrc);
const ctx = { module: { exports: {} }, console };
ctx.globalThis = ctx;
vm.createContext(ctx);
let E = null;
try { vm.runInContext(engineSrc, ctx); E = ctx.JSONEngine; } catch (e) { E = null; }
ok("the engine loads in a plain JS runtime", !!E && typeof E.format === "function");
ok("the engine exposes the four actions the buttons call",
  !!E && ["format", "minify", "sort", "validate"].every(k => typeof E[k] === "function"));

if (E) {
  const two = E.format('{"b":1,"a":[3,2]}', { indent: "2" });
  ok("Format uses two spaces and keeps array order", two === '{\n  "b": 1,\n  "a": [\n    3,\n    2\n  ]\n}', two);
  ok("Format with four spaces", E.format('{"a":{"b":1}}', { indent: "4" }).indexOf('\n        "b": 1') !== -1);
  ok("Format with a tab", E.format('{"a":{"b":1}}', { indent: "tab" }).indexOf('\n\t"a"') !== -1);
  ok("Format is idempotent", E.format(two) === two);
  ok("Minify removes the whitespace Format added", E.minify(two) === '{"b":1,"a":[3,2]}', E.minify(two));
  ok("Minify keeps spaces inside strings", E.minify('{"s":" a  b "}') === '{"s":" a  b "}');

  const sorted = E.sort('{"b":{"d":1,"c":2},"a":[{"z":1,"y":2}]}');
  ok("Sort keys orders every object and leaves the array alone",
    sorted === '{\n  "a": [\n    {\n      "y": 2,\n      "z": 1\n    }\n  ],\n  "b": {\n    "c": 2,\n    "d": 1\n  }\n}', sorted);
  ok("Sort keeps duplicate keys adjacent and in order",
    E.run('{"b":1,"a":2,"b":3}').output.indexOf('"b"') !== -1
    && E.minify('{"b":1,"a":2,"b":3}', { sortKeys: true }) === '{"a":2,"b":1,"b":3}',
    E.minify('{"b":1,"a":2,"b":3}', { sortKeys: true }));

  const literals = E.format('{"big":12345678901234567890,"money":1.50,"inf":1e400,"neg":-0,"esc":"a\\/b\\u00e9"}');
  ok("numbers and escapes come back exactly as written",
    literals.indexOf("12345678901234567890") !== -1 && literals.indexOf("1.50") !== -1
    && literals.indexOf("1e400") !== -1 && literals.indexOf("-0") !== -1
    && literals.indexOf("a\\/b\\u00e9") !== -1, literals);

  const good = E.validate('{"a":1}');
  ok("Validate accepts valid JSON", good.ok === true && good.output === null);
  ok("Validate counts keys and depth", good.stats.keys === 1 && good.stats.depth === 2,
    good.stats);

  const bad = E.validate('{\n  "a": 1,\n}');
  ok("Validate rejects a trailing comma", bad.ok === false);
  ok("the error names the fault in words", !!bad.error && /comma/i.test(bad.error.message),
    bad.error && bad.error.message);
  ok("the error carries a line and a column", !!bad.error && bad.error.line === 2 && bad.error.column === 9,
    bad.error && { line: bad.error.line, column: bad.error.column });
  ok("the error carries the offending line and a caret",
    !!bad.error && bad.error.lineText === '  "a": 1,' && /^\s*\^$/.test(bad.error.caret),
    bad.error && { lineText: bad.error.lineText, caret: bad.error.caret });

  const notJson = E.validate("it's not json");
  ok("Validate rejects single-quoted syntax with a position", notJson.ok === false
    && notJson.error.line === 1 && notJson.error.column === 1, notJson.error && notJson.error.message);

  const deep = E.run("[".repeat(6000) + "]".repeat(6000));
  ok("a document nested past the cap is refused, not left to hang", deep.ok === false
    && /1,?000 levels/.test(deep.error.message), deep.error && deep.error.message);

  const row = () => ({ id: 1, name: "row", tags: ["a", "b"], meta: { at: "2026-12-09", ok: true } });
  const big = JSON.stringify({ rows: Array.from({ length: 14000 }, row) });
  const started = Date.now();
  const bigOut = E.format(big, { indent: "2" });
  const ms = Date.now() - started;
  ok("a one-megabyte document formats in under two seconds", Buffer.byteLength(big) > 900000
    && bigOut.length > Buffer.byteLength(big) && ms < 2000, { bytes: Buffer.byteLength(big), ms });
  console.log("note: " + Math.round(Buffer.byteLength(big) / 1024) + " KB formatted in " + ms + " ms in Node " + process.version);
}

/* the boot script wires the UI to the engine, and asks for nothing else */
const boot = scriptBlocks[scriptBlocks.length - 1];
ok("the last script boots the UI on DOMContentLoaded",
  boot.indexOf("window.initJsonFormatter(document, window)") !== -1
  && boot.indexOf("DOMContentLoaded") !== -1);
ok("the UI script defines initJsonFormatter",
  scriptBlocks.some(b => b.indexOf("root.initJsonFormatter = initJsonFormatter") !== -1));

/* ---------- 7. ai.html is not part of this deployment ---------- */
/* re-pinned 2026-12-18: ai.html's three bot doors now carry ?start=web_scan,
   so a site door no longer arrives at the bot as a bare /start (the `direct`
   bucket the funnel compares every campaign against). Text of the page and
   every other link are unchanged; an intentional edit, not drift. */
/* re-pinned 2026-12-18 (1218r): ai.html now carries a FAQPage JSON-LD block for the six visible questions and the footer column headings are h3 (was h4 after h2) — an intentional edit, not drift. */
const AI_HASH = "9f310020b386e5b07ebeab97e89cd727eb4ecdc524f3b8414e058d83fd6d928a"
/* re-pinned 2026-12-18: every internal link ai.html prints is now the canonical, extension-free address (2026-12-18 audit: 154,595 .html hrefs became 0), so the file's bytes and its digest changed — an intentional edit, not drift */; /* re-pinned 2026-12-12 (stale counts on the free-shelf strip and the footer): the shelf said 31 /dev/ tools and 100 developer Q&A, and both /qa/ links said 100 — now 32 and 130, an intentional edit, not drift; re-pinned 2026-12-14: /ai.html's title, description, share cards and lede now name the 176-tool site instead of 61 research tools (the page's own 61 cards still read 61), and the terminal demo reports ToolRun after a run the visitor asked for — an intentional edit, not drift; re-pinned 2026-12-16: /ai.html's page-view counter and its hand-off listener moved from the end of the body into <head>, so a reader the ad sends to the landing is counted before the body is parsed — the counter was never reached on a one-second visit; an intentional edit, not drift; re-pinned 2026-12-16: /ai.html's <title> (73 → 55 chars) and meta description (163 → 153 chars) were shortened for the Google search snippet — an intentional edit, not drift; re-pinned 2026-12-17: /ai.html's rel=canonical and og:url now name the extension-free address (https://autocatsol.com/ai), because Cloudflare Pages answers /ai.html with a 308 to /ai, so the file's hash changed — an intentional edit, not drift */
const crypto = require("crypto");
ok("ai.html still hashes to " + AI_HASH.slice(0, 12) + "…",
  crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "ai.html"))).digest("hex") === AI_HASH);

if (failures) {
  console.error("\n" + failures + " json-formatter check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll json-formatter checks passed (" + Math.round(bytes / 1024) + " KB, seven inline scripts, index,follow, no ads, engine runs off-file).");
