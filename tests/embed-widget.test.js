#!/usr/bin/env node
/* =====================================================================
   Tests for the free embeddable widget — /embed.html and the copy box
   that /cli.html carries for it.

   Why a separate page and not ?embed=1 on ai.html: ai.html is the
   ad-review landing and tests/sitemap-300.test.js pins it byte for byte,
   and index.html runs AdSense, which may not be served inside someone
   else's iframe. So the widget is its own small, ad-free file — noindex
   until 2026-12-10, indexable since, and never canonical — and this test
   holds the shape that makes it safe to hand to a blogger:

     1. It is light and self-contained: one file, no external script, no
        ad tag, no analytics, no font request.
     2. It is honest: two keyless public APIs, a base58 guard, and the
        "unread" path instead of an invented number.
     3. It credits the site and links the privacy page (a page with a
        footer must link it — tests/privacy-page.test.js).
     4. /cli.html offers it: the iframe snippet, the credit line, and a
        copy button for each.

   Run:  node tests/embed-widget.test.js
   Live: EMBED_LIVE=1 node tests/embed-widget.test.js   (also fetches the
         deployed https://autocatsol.com/embed.html and asserts HTTP 200)
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const EMBED = path.join(ROOT, "embed.html");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }

/* ---------------- 0. the file ---------------- */
ok("embed.html exists", fs.existsSync(EMBED), EMBED);
if (!fs.existsSync(EMBED)) {
  console.log("\n" + failures + " failed");
  process.exit(1);
}
const html = fs.readFileSync(EMBED, "utf8");
const kb = Buffer.byteLength(html) / 1024;

/* ---------------- 1. light, self-contained, iframe-safe ---------------- */
ok("the widget is under 30 KB", kb < 30, kb.toFixed(1) + " KB");
ok("one <html> element", count(html, "<html ") === 1);
ok("the page is English", /<html lang="en">/.test(html));
ok("viewport is declared", /<meta name="viewport" content="width=device-width, initial-scale=1">/.test(html));
ok("one <title>", count(html, "<title>") === 1);
ok("title names the product", /<title>AutoCat[^<]*Token Scanner/.test(html));

ok("no AdSense tag", html.indexOf("adsbygoogle") === -1 && html.indexOf("googlesyndication") === -1);
ok("no Google tag", html.indexOf("googletagmanager") === -1);
ok("no A-ADS / third-party ad script", html.indexOf("a-ads") === -1 && html.indexOf("aads") === -1);
ok("no analytics or third-party script tag", (html.match(/<script[^>]+src=/g) || []).length === 0);
ok("no external stylesheet", (html.match(/<link[^>]+stylesheet/g) || []).length === 0);
ok("no external font request", html.indexOf("fonts.googleapis") === -1 && html.indexOf("@font-face") === -1);
ok("no cookie or storage use", html.indexOf("localStorage") === -1 && html.indexOf("sessionStorage") === -1 &&
  html.indexOf("document.cookie") === -1);

/* the only requests the file itself can make are the two feeds */
const urls = Array.from(html.matchAll(/https?:\/\/[^\s"'<>)]+/g)).map(m => m[0]);
const apiHosts = urls.filter(u => u.indexOf("api.") !== -1).map(u => new URL(u).host);
ok("reads only DexScreener and RugCheck",
  apiHosts.every(h => h === "api.dexscreener.com" || h === "api.rugcheck.xyz"),
  Array.from(new Set(apiHosts)));
ok("the DexScreener token feed is the one used", html.indexOf("https://api.dexscreener.com/latest/dex/tokens/") !== -1);
ok("the RugCheck report is the one used", html.indexOf("https://api.rugcheck.xyz/v1/tokens/") !== -1);
ok("the scan has a deadline", html.indexOf("AbortController") !== -1 && /TIMEOUT\s*=\s*\d+/.test(html));

/* ---------------- 2. index policy ---------------- */
/* Opened to the index on 2026-12-10 (playbook 251): people search for an
   embeddable scanner, and the page is its own landing. It still carries no
   canonical — an iframe document must not compete with the page that
   embeds it — and no ad tag, so it stays safe to hand to a blogger. */
ok("allows indexing", /<meta name="robots" content="index,follow,max-image-preview:large">/.test(html));
ok("no canonical fighting the host page", html.indexOf('rel="canonical"') === -1);

/* ---------------- 3. behaves like the scanner it claims to be -------- */
ok("guards the contract address as base58", /BASE58\s*=\s*\/\^\[1-9A-HJ-NP-Za-km-z\]\{32,44\}\$\//.test(html));
ok("a blank box scans $AUTOCAT", html.indexOf("D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump") !== -1 &&
  /typed \|\| DEFAULT_CA/.test(html));
ok("the three sample chips are wired", ["$AUTOCAT", "$BONK", "$WIF"].every(s => html.indexOf(s) !== -1));
ok("a chip carries its own mint", count(html, "data-ca=") === 3);
ok("?ca= pins the widget to one coin", html.indexOf('q.get("ca")') !== -1);
ok("a feed that does not answer is printed as unread", html.indexOf("did not answer this browser") !== -1);
ok("the risk score is labelled as a risk number", /risk \/ 100/.test(html));
ok("authorities are read from the report", html.indexOf("mintAuthority") !== -1 && html.indexOf("freezeAuthority") !== -1);
ok("the flag line says what a flag is", /not a verdict/.test(html));
ok("the widget reports its height to a parent frame", html.indexOf("autocat-embed-height") !== -1 &&
  html.indexOf("postMessage") !== -1);

/* ---------------- 4. the credit and the footer ---------------- */
ok("credits autocatsol.com", html.indexOf("Powered by autocatsol.com") !== -1);
ok("the credit opens the site", /<a href="https:\/\/autocatsol\.com\/\?utm_source=embed/.test(html));
ok("the footer links the privacy page", /href="https:\/\/autocatsol\.com\/privacy"/.test(html));
ok("the CTA keeps the 176-tool count", html.indexOf("176 free tools") !== -1);

/* ---------------- 5. the inline script compiles ---------------- */
const inline = Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
ok("one inline script", inline.length === 1, inline.length);
let compiles = false;
try { new Function(inline[0]); compiles = true; } catch (e) { compiles = false; }
ok("the inline script compiles", compiles);

/* ---------------- 6. /cli.html offers it ---------------- */
const cli = fs.readFileSync(path.join(ROOT, "cli.html"), "utf8");
ok("cli.html has the embed section", cli.indexOf('id="embed"') !== -1);
ok("cli.html carries the iframe snippet", cli.indexOf("&lt;iframe src=&quot;https://autocatsol.com/embed.html&quot;") !== -1);
ok("the snippet sets a box and a lazy load",
  cli.indexOf("height=&quot;480&quot;") !== -1 && cli.indexOf("loading=&quot;lazy&quot;") !== -1);
ok("the snippet names the widget in its title",
  cli.indexOf("title=&quot;AutoCat — free 1-second Solana token scan&quot;") !== -1);
ok("cli.html carries the credit line", cli.indexOf("Powered by AutoCat (176 Free Solana AI Tools)") !== -1);
ok("cli.html has a live preview of the widget", cli.indexOf('src="https://autocatsol.com/embed.html"') !== -1);
ok("the copy box follows the page's copy pattern",
  count(cli.slice(cli.indexOf('id="embed"')), 'class="copy" data-copy') === 2);
ok("the nav links the section", cli.indexOf('<a href="#embed">Embed</a>') !== -1);
ok("the section explains the request cost", /two requests, DexScreener and RugCheck/.test(cli));
ok("the section promises no cookie or analytics", /no cookie, no storage, no analytics/.test(cli));

/* ---------------- 7. the sitemap and the listing ---------------- */
const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("the sitemap still holds 1035 URLs", (xml.match(/<loc>/g) || []).length === 1035);
ok("embed.html is listed in the sitemap once",
  (xml.split(SITE + "/embed</loc>").length - 1) === 1);

/* ---------------- 8. ai.html was not touched ---------------- */
const crypto = require("crypto");
/* re-pinned 2026-12-18: ai.html's three bot doors now carry ?start=web_scan,
   so a site door no longer arrives at the bot as a bare /start (the `direct`
   bucket the funnel compares every campaign against). Text of the page and
   every other link are unchanged; an intentional edit, not drift. */
/* re-pinned 2026-12-18 (1218r): ai.html now carries a FAQPage JSON-LD block for the six visible questions and the footer column headings are h3 (was h4 after h2) — an intentional edit, not drift. */
const AI_HASH = "eed080313cbb57f4923da48b714e108ca83495dd3946247e646e892e33de3ddd"
/* re-pinned 2026-12-18: every internal link ai.html prints is now the canonical, extension-free address (2026-12-18 audit: 154,595 .html hrefs became 0), so the file's bytes and its digest changed — an intentional edit, not drift */; /* re-pinned 2026-12-12 (stale counts on the free-shelf strip and the footer): the shelf said 31 /dev/ tools and 100 developer Q&A, and both /qa/ links said 100 — now 32 and 130, an intentional edit, not drift; re-pinned 2026-12-14: /ai.html's title, description, share cards and lede now name the 176-tool site instead of 61 research tools (the page's own 61 cards still read 61), and the terminal demo reports ToolRun after a run the visitor asked for — an intentional edit, not drift; re-pinned 2026-12-16: /ai.html's page-view counter and its hand-off listener moved from the end of the body into <head>, so a reader the ad sends to the landing is counted before the body is parsed — the counter was never reached on a one-second visit; an intentional edit, not drift; re-pinned 2026-12-16: /ai.html's <title> (73 → 55 chars) and meta description (163 → 153 chars) were shortened for the Google search snippet — an intentional edit, not drift; re-pinned 2026-12-17: /ai.html's rel=canonical and og:url now name the extension-free address (https://autocatsol.com/ai), because Cloudflare Pages answers /ai.html with a 308 to /ai, so the file's hash changed — an intentional edit, not drift */
ok("ai.html still hashes to " + AI_HASH.slice(0, 12) + "…",
  crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "ai.html"))).digest("hex") === AI_HASH);

/* ---------------- 9. optional live check ---------------- */
if (process.env.EMBED_LIVE) {
  function code(url) {
    try {
      return cp.execSync("curl -s -o /dev/null -w '%{http_code}' " + url, { encoding: "utf8", timeout: 25000 }).trim();
    } catch (e) { return "ERR"; }
  }
  ok("live /embed.html answers 200", code(SITE + "/embed") === "200", code(SITE + "/embed"));
  ok("live /cli.html answers 200", code(SITE + "/cli") === "200", code(SITE + "/cli"));
}

if (failures) {
  console.error("\n" + failures + " embed widget check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll embed widget checks passed (one light iframe page, no ads, no cookie, credited and linked).");
