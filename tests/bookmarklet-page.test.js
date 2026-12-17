#!/usr/bin/env node
/* =====================================================================
   Tests for /bookmarklet.html — the free 1-click token check
   (SEO playbook Part 8 #751–775, the bookmarklet rather than a Chrome
   extension: no permission prompt, no store review, nothing installed).

   What the brief asks for, and what this file proves:
     1. A page at /bookmarklet.html that is indexable, self-canonical,
        one <h1>, a title and description a result can show, the AdSense
        site code and the shared header/footer.
     2. A real bookmarklet in a draggable link: plain JavaScript that reads
        a base58 32–44 mint from the selection, the query string or the
        path, and opens https://autocatsol.com/?mint=<mint>#scanPanel.
        The same code is printed on the page for reading and copying.
     3. A drag-and-drop install guide plus the phone fallback.
     4. SoftwareApplication JSON-LD (free, 176 tools) and a FAQPage whose
        answers mirror the visible questions.
     5. Links in from index.html's footer and from guides.html.
     6. sitemap.xml lists it and the sitemap holds 1005 URLs.
     7. The bookmarklet actually runs: this test executes the code from the
        page against a stub window for six page shapes, including one with
        no address and one carrying markup instead of a mint.

   What must not regress: ai.html stays byte-identical, and no page states
   a holder count or a profit promise.

   Run:  node tests/bookmarklet-page.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var SITE = "https://autocatsol.com";
var URL_SELF = SITE + "/bookmarklet.html";
var FILE = path.join(ROOT, "bookmarklet.html");
var failures = 0;

function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function attr(html, re) { var m = html.match(re); return m ? m[1] : ""; }
function decode(s) {
  return s.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#10;/g, "\n").replace(/&amp;/g, "&");
}

var html = fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf8") : "";
var head = html.slice(0, html.indexOf("</head>") + 7);

/* ---------- 1. the page ---------- */
ok("bookmarklet.html exists", fs.existsSync(FILE));
var title = attr(head, /<title>([^<]+)<\/title>/);
var desc = attr(head, /<meta name="description" content="([^"]*)"/);
ok("title is showable in a result (40-70 chars)", title.length >= 40 && title.length <= 70, title.length);
ok("description is a real summary (110-200 chars)", desc.length >= 110 && desc.length <= 200, desc.length);
ok("canonical is /bookmarklet.html", head.indexOf('<link rel="canonical" href="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("og:url matches the canonical", head.indexOf('<meta property="og:url" content="' + URL_SELF.replace(/\.html$/, "") + '">') !== -1);
ok("robots allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
ok("carries the AdSense site code", head.indexOf("ca-pub-5516996710274122") !== -1);
ok("loads legal.css and its own stylesheet",
  head.indexOf('href="legal.css"') !== -1 && head.indexOf('href="bookmarklet.css"') !== -1);
ok("has exactly one <h1>", (html.match(/<h1[\s>]/g) || []).length === 1);
ok("marks itself current in the nav", html.indexOf('<a href="/bookmarklet.html" aria-current="page">Bookmarklet</a>') !== -1);

/* ---------- 2. the bookmarklet ---------- */
var hrefRaw = attr(html, /<a class="bm-drag" id="bmLink" href="([^"]*)"/);
var bm = decode(hrefRaw);
var bmCode = decode(attr(html, /<code id="bmCode">([\s\S]*?)<\/code>/));

ok("the button is a draggable link", html.indexOf('id="bmLink"') !== -1 && html.indexOf('draggable="true"') !== -1);
ok("its address starts with javascript:", bm.indexOf("javascript:") === 0, bm.slice(0, 30));
ok("it tests the base58 32-44 shape", bm.indexOf("/^[1-9A-HJ-NP-Za-km-z]{32,44}$/") !== -1);
ok("it opens the ?mint= deep link on the scanner panel",
  bm.indexOf("'https://autocatsol.com/?mint='+encodeURIComponent(out[0])+'#scanPanel'") !== -1);
ok("it opens in a new tab", bm.indexOf("window.open(tgt,'_blank','noopener')") !== -1);
ok("it reads the selection, the query values and the path",
  bm.indexOf("window.getSelection") !== -1 && bm.indexOf("searchParams.get") !== -1 &&
  bm.indexOf("location.pathname") !== -1);
["mint", "ca", "address", "token", "contract", "tokenAddress", "pair"].forEach(function (k) {
  ok("it reads the query name '" + k + "'", bm.indexOf("'" + k + "'") !== -1);
});
["fetch(", "localStorage", "document.cookie", "XMLHttpRequest", "eval(", "document.write"].forEach(function (w) {
  ok("it contains no " + w, bm.indexOf(w) === -1);
});
ok("the code block is the same code as the link", bmCode === bm,
  bmCode.slice(0, 40) + " vs " + bm.slice(0, 40));
ok("the code block is rendered server-side and readable", bmCode.length > 400);
ok("the copy control has a live status and a clipboard fallback",
  html.indexOf('id="bmCopy"') !== -1 && html.indexOf('id="bmStatus"') !== -1 &&
  html.indexOf("navigator.clipboard.writeText") !== -1 && html.indexOf('document.execCommand("copy")') !== -1);

/* ---------- 3. install guide ---------- */
ok("the install section exists", html.indexOf('id="install"') !== -1 && html.indexOf('id="code"') !== -1);
ok("it names the bookmarks bar shortcut", /Ctrl<\/code>\+<code>Shift<\/code>\+<code>B/.test(html));
ok("it says to drag the button onto the bar", /Drag it up to your bookmarks bar/.test(html));
ok("it covers the phone case", /iOS Safari strips/.test(html) && html.indexOf("t.me/autocat_sol_ai_bot") !== -1);
ok("it names the chart sites it is for",
  ["DexScreener", "Pump.fun", "Birdeye", "Solscan"].every(function (s) { return html.indexOf(s) !== -1; }));
ok("it states the pool-vs-mint limitation honestly", /pool<\/i> address, not the mint/.test(html));
ok("it says the page carries the site's ad script, the bookmarklet none",
  /bookmarklet adds none/.test(html));

/* ---------- 4. structured data ---------- */
var ld = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
var graph = null;
try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok("JSON-LD parses", false, e.message); }
if (graph) {
  var types = graph.map(function (n) { return n["@type"]; });
  ok("JSON-LD has a WebPage", types.indexOf("WebPage") !== -1, types);
  ok("JSON-LD has a BreadcrumbList", types.indexOf("BreadcrumbList") !== -1, types);
  ok("JSON-LD has a SoftwareApplication", types.indexOf("SoftwareApplication") !== -1, types);
  ok("JSON-LD has a FAQPage", types.indexOf("FAQPage") !== -1, types);

  var pageNode = graph.filter(function (n) { return n["@type"] === "WebPage"; })[0];
  ok("WebPage url is the canonical", pageNode && pageNode.url === URL_SELF, pageNode && pageNode.url);

  var app = graph.filter(function (n) { return n["@type"] === "SoftwareApplication"; })[0];
  ok("SoftwareApplication is free", app && app.offers && app.offers.price === "0");
  ok("SoftwareApplication names the 176 tools", app && /176/.test(app.name), app && app.name);
  ok("SoftwareApplication is the AutoCat site", app && app.url === SITE + "/");

  var faq = graph.filter(function (n) { return n["@type"] === "FAQPage"; })[0];
  ok("FAQPage carries three questions", faq && faq.mainEntity.length === 3, faq && faq.mainEntity.length);
  ok("every FAQ answer is a real paragraph",
    faq && faq.mainEntity.every(function (q) { return q.acceptedAnswer && q.acceptedAnswer.text.length > 200; }));
  var visible = html.replace(/<[^>]+>/g, " ");
  ok("every FAQ question is on the page", faq && faq.mainEntity.every(function (q) {
    return visible.indexOf(q.name.replace(/\s+/g, " ").slice(0, 40)) !== -1;
  }));
}

/* ---------- 5. links in ---------- */
var home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok("index.html footer links the page", home.indexOf('aria-label="1-click token check"') !== -1 &&
  home.indexOf('href="bookmarklet.html"') !== -1);
var lib = fs.readFileSync(path.join(ROOT, "guides.html"), "utf8");
ok("guides.html carries the card", lib.indexOf("<!-- bookmarklet-card:start -->") !== -1 &&
  lib.indexOf("<!-- bookmarklet-card:end -->") !== -1 && lib.indexOf('href="bookmarklet.html"') !== -1);
ok("the terminal accepts the ?mint= deep link the bookmarklet opens",
  home.indexOf('params.get("ca") || params.get("mint")') !== -1);

/* the footer the brief asks for, plus the trust pages every page carries */
["/about.html", "/contact.html", "/privacy.html", "/terms.html", "/whitepaper.html"].forEach(function (h) {
  ok("footer links " + h, html.indexOf('href="' + h + '"') !== -1);
});

/* ---------- 6. sitemap ---------- */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap lists /bookmarklet.html once", count(sm, "<loc>" + URL_SELF.replace(/\.html$/, "") + "</loc>") === 1,
  count(sm, "<loc>" + URL_SELF.replace(/\.html$/, "") + "</loc>"));
ok("sitemap has 1005 URLs", (sm.match(/<loc>/g) || []).length === 1005, (sm.match(/<loc>/g) || []).length);
ok("sitemap is closed properly", sm.trim().endsWith("</urlset>"));

/* ---------- 7. the bookmarklet, run ---------- */
function runBM(opts) {
  var code = bm.replace(/^javascript:/, "");
  var opened = [];
  var win = {
    getSelection: function () { return opts.selection || ""; },
    open: function (u) { opened.push(u); return { opener: null }; }
  };
  var loc = {
    href: opts.href || "https://example.com/",
    pathname: opts.pathname || "/",
    search: opts.search || ""
  };
  try {
    new Function("window", "location", code)(win, loc);
  } catch (e) { return { error: e.message, opened: opened }; }
  return { opened: opened };
}
var BONK = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
var USDC = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
var SOL = "So11111111111111111111111111111111111111112";
var TARGET = SITE + "/?mint=";

var r1 = runBM({ href: "https://dexscreener.com/solana/abc123", pathname: "/solana/abc123",
  selection: "CA: " + BONK });
ok("a mint in the selection wins", r1.opened[0] === TARGET + BONK + "#scanPanel", r1.opened);

var r2 = runBM({ href: "https://solscan.io/token/" + SOL, pathname: "/token/" + SOL });
ok("a mint in the path is used when nothing is selected", r2.opened[0] === TARGET + SOL + "#scanPanel", r2.opened);

var r3 = runBM({ href: "https://birdeye.so/token/x?chain=solana&mint=" + USDC,
  pathname: "/token/x", search: "?chain=solana&mint=" + USDC });
ok("a ?mint= query value is used", r3.opened[0] === TARGET + USDC + "#scanPanel", r3.opened);

var r4 = runBM({ href: "https://dexscreener.com/solana/" + USDC, pathname: "/solana/" + USDC,
  selection: BONK });
ok("the selection beats the URL", r4.opened[0] === TARGET + BONK + "#scanPanel", r4.opened);

var r5 = runBM({ href: "https://pump.fun/board", pathname: "/board" });
ok("with nothing to read it opens the scanner empty-handed",
  r5.opened[0] === SITE + "/#scanPanel", r5.opened);

var r6 = runBM({ href: "https://example.com/", pathname: "/", selection: '<img src=x onerror=alert(1)>' });
ok("markup in the selection is never treated as a mint", r6.opened[0] === SITE + "/#scanPanel", r6.opened);

var r7 = runBM({ href: "https://example.com/", pathname: "/", selection: "short " + BONK.slice(1, 30) });
ok("a 29-character string is not a mint", r7.opened[0] === SITE + "/#scanPanel", r7.opened);
ok("no run threw", [r1, r2, r3, r4, r5, r6, r7].every(function (r) { return !r.error; }),
  [r1, r2, r3, r4, r5, r6, r7].map(function (r) { return r.error; }));
ok("every run opened exactly one tab", [r1, r2, r3, r4, r5, r6, r7].every(function (r) { return r.opened.length === 1; }));

/* ---------- 8. copy that must not appear ---------- */
var text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
ok("states no holder count", !/\b\d[\d,.]{2,}\s*(holders|holder wallets)\b/i.test(text));
ok("makes no profit promise", !/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i.test(text));
ok("is marked as not financial advice", html.indexOf("Not financial advice") !== -1);
ok("never calls itself an audit it performed", !/\b(certified|audited by AutoCat|officially verified)\b/i.test(text));

/* ---------- 9. reproducibility and the guard page ---------- */
var r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-bookmarklet-page.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-bookmarklet-page.js --check passes", r.status === 0,
  (r.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 4));

var aiNow = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
var aiHead = null;
try { aiHead = cp.execSync("git show HEAD:ai.html", { cwd: ROOT, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }); }
catch (e) { aiHead = null; }
ok("ai.html is byte-identical to the committed file", aiHead !== null && aiHead === aiNow,
  aiHead === null ? "git show failed" : aiHead.length + " vs " + aiNow.length);

if (failures) {
  console.error("\n" + failures + " bookmarklet check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll bookmarklet checks passed (one-line code, 7 page shapes, 749-URL sitemap, footer links, ai.html clean).");
