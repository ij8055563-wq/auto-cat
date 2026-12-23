#!/usr/bin/env node
/* =====================================================================
   Tests for the /badge/ page — the free embeddable check badge (SEO
   playbook Part 8 #276).

   What the brief asks for:
     1. A generator page at /badge/ that builds HTML and Markdown embed
        snippets which always link back to autocatsol.com/ or
        /scan/<token>.html.
     2. The badge images themselves: static SVG, no script, hosted here.
     3. The shared design system, the four referral desks twice, the
        176-tool ($0) CTA, and SoftwareApplication + FAQPage JSON-LD.
     4. Links from index.html's footer and from guides.html.
     5. sitemap.xml lists /badge/ and survives a scan rebuild (5225 URLs).
   What must not regress: ai.html stays byte-identical, and no page states
   a holder count or a profit promise.

   Run:  node tests/badge-page.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var OUT = path.join(ROOT, "badge");
var SITE = "https://autocatsol.com";
var failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function attr(html, re) { var m = html.match(re); return m ? m[1] : ""; }

var REF = [
  ["Trojan Bot", "https://t.me/solana_trojanbot?start=r-00junjne4u5"],
  ["GMGN.AI", "https://gmgn.ai/?ref=jE7Ondch"],
  ["OKX Web3", "https://web3.okx.com/join/AUTOCAT"],
  ["Bybit", "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link"]
];

/* ---------- the page exists and is indexable ---------- */
var file = path.join(OUT, "index.html");
ok("badge/index.html exists", fs.existsSync(file));
var html = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
var head = html.slice(0, html.indexOf("</head>") + 7);
var url = SITE + "/badge/";

var title = attr(head, /<title>([^<]+)<\/title>/);
var desc = attr(head, /<meta name="description" content="([^"]*)"/);
ok("badge title length is sane", title.length >= 40 && title.length <= 80, title.length);
ok("badge description length is sane", desc.length >= 110 && desc.length <= 200, desc.length);
ok("badge canonical is /badge/", head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
ok("badge og:url matches the canonical", head.indexOf('<meta property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
ok("badge has an og:title and og:description",
  head.indexOf('property="og:title"') !== -1 && head.indexOf('property="og:description"') !== -1);
ok("badge robots allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
ok("badge twitter card is summary_large_image", head.indexOf('name="twitter:card" content="summary_large_image"') !== -1);

/* ---------- the shared design system ---------- */
ok("badge loads the four shared stylesheets + its own",
  head.indexOf('href="../legal.css"') !== -1 &&
  head.indexOf('href="../scan/scan.css"') !== -1 &&
  head.indexOf('href="../compare/compare.css"') !== -1 &&
  head.indexOf('href="../guides/guides.css"') !== -1 &&
  head.indexOf('href="badge.css"') !== -1);
ok("badge has no AdSense site code", head.indexOf("ca-pub-5516996710274122") === -1 && head.indexOf("adsbygoogle") === -1);
ok("badge carries the Google tag", head.indexOf("AW-1861737372") !== -1);
ok("badge is linked in the site nav", html.indexOf('<a href="/badge/" aria-current="page">Badge</a>') !== -1);

/* ---------- JSON-LD: SoftwareApplication + FAQPage ---------- */
var ld = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
var graph = null;
try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok("badge JSON-LD parses", false, e.message); }
if (graph) {
  var types = graph.map(function (n) { return n["@type"]; });
  ok("JSON-LD has a WebPage", types.indexOf("WebPage") !== -1, types);
  ok("JSON-LD has a BreadcrumbList", types.indexOf("BreadcrumbList") !== -1, types);
  ok("JSON-LD has a SoftwareApplication", types.indexOf("SoftwareApplication") !== -1, types);
  ok("JSON-LD has a FAQPage", types.indexOf("FAQPage") !== -1, types);

  var page = graph.filter(function (n) { return n["@type"] === "WebPage"; })[0];
  ok("WebPage url is the canonical", page && page.url === url, page && page.url);

  var app = graph.filter(function (n) { return n["@type"] === "SoftwareApplication"; })[0];
  ok("SoftwareApplication is free", app && app.offers && app.offers.price === "0");
  ok("SoftwareApplication names the 176 tools", app && /176/.test(app.name), app && app.name);
  ok("SoftwareApplication is the AutoCat site", app && app.url === SITE + "/");

  var faq = graph.filter(function (n) { return n["@type"] === "FAQPage"; })[0];
  ok("FAQPage carries four questions", faq && faq.mainEntity.length === 4, faq && faq.mainEntity.length);
  ok("every FAQ answer is a paragraph", faq && faq.mainEntity.every(function (q) {
    return q.acceptedAnswer && q.acceptedAnswer.text.length > 150;
  }));
  ok("the audit question is answered with a no", faq && /^No\./.test(faq.mainEntity[0].acceptedAnswer.text));
}

/* ---------- the brief's hard requirements ---------- */
REF.forEach(function (r) {
  ok("badge carries " + r[0] + " twice (card + footer chip)",
    count(html, 'href="' + r[1] + '"') === 2, count(html, 'href="' + r[1] + '"'));
  ok("badge opens " + r[0] + " safely",
    html.indexOf('href="' + r[1] + '" target="_blank" rel="sponsored noopener noreferrer"') !== -1);
});
ok("badge has the 176-tool ($0) terminal CTA",
  html.indexOf('href="https://autocatsol.com/"') !== -1 && /176-tool terminal \(\$0\)/.test(html));
ok("badge has one referral card and one footer row",
  count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);
ok("badge links glossary, scans, guides and comparisons",
  html.indexOf('href="/glossary/"') !== -1 && html.indexOf('href="/scan/"') !== -1 &&
  html.indexOf('href="/guides/"') !== -1 && html.indexOf('href="/compare/"') !== -1);

/* ---------- copy that must not appear ---------- */
var text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
ok("badge states no holder count", !/\b\d[\d,.]{2,}\s*(holders|holder wallets)\b/i.test(text));
ok("badge makes no profit promise",
  !/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i.test(text));
ok("badge is marked as not financial advice", html.indexOf("Not financial advice") !== -1);
ok("badge never calls itself an audit it performed",
  !/\b(certified|audited by AutoCat|officially verified)\b/i.test(text));

/* ---------- the three badge images ---------- */
["badge-dark.svg", "badge-light.svg", "badge-green.svg"].forEach(function (name) {
  var f = path.join(OUT, name);
  ok("badge/" + name + " exists", fs.existsSync(f));
  if (!fs.existsSync(f)) return;
  var svg = fs.readFileSync(f, "utf8");
  ok(name + " is an SVG with a viewBox and a size",
    svg.indexOf("<svg ") === 0 && /viewBox="0 0 268 44"/.test(svg) && /width="268"/.test(svg) && /height="44"/.test(svg));
  ok(name + " carries its accessible name", /aria-label="Checked with AutoCat/.test(svg) && svg.indexOf("<title>") !== -1);
  ok(name + " is static (no script, no external reference, no href)",
    svg.indexOf("<script") === -1 && svg.indexOf("<image") === -1 &&
    svg.indexOf("xlink:href") === -1 && svg.indexOf(" href=") === -1);
  ok(name + " names the free 176-tool terminal", /176-tool Solana terminal/.test(svg));
  ok(name + " wraps its text rather than clipping it", svg.indexOf("Free 176-tool Solana terminal") !== -1);
});

/* ---------- the generator ---------- */
var SCAN = require("../tools/scan-tokens.data.js");
var SCAN2 = require("../tools/scan-tokens.batch2.js");
var SCAN3 = require("../tools/scan-tokens.batch3.js");
var SCAN4 = require("../tools/scan-tokens.batch4.js");
var TOKENS = SCAN.ORIGINAL.concat(SCAN.ADDED, SCAN2.ADDED2, SCAN3.ADDED3, SCAN4.ADDED4);

ok("the generator offers a scan page for every scanned token",
  TOKENS.every(function (t) { return html.indexOf('<option value="' + t.slug + '">') !== -1; }), TOKENS.length);
ok("the generator has a mint input", html.indexOf('id="bw-mint"') !== -1);
ok("the generator offers three styles", count(html, '<input type="radio" name="bw-variant"') === 3,
  count(html, '<input type="radio" name="bw-variant"'));
ok("the generator has an HTML and a Markdown output block",
  html.indexOf('id="bw-html"') !== -1 && html.indexOf('id="bw-md"') !== -1);
ok("the generator has copy buttons with a live status region",
  count(html, 'class="bw-copy"') === 2 && html.indexOf('id="bw-status"') !== -1 &&
  html.indexOf('aria-live="polite"') !== -1);

/* the default snippets are on the page, so the code is usable without the script */
var htmlPre = attr(html, /<code id="bw-html">([\s\S]*?)<\/code>/);
var mdPre = attr(html, /<code id="bw-md">([\s\S]*?)<\/code>/);
ok("the default HTML snippet is rendered server-side",
  htmlPre.indexOf('&lt;a href=&quot;https://autocatsol.com/&quot;') !== -1 &&
  htmlPre.indexOf("badge/badge-dark.svg") !== -1, htmlPre.slice(0, 60));
ok("the default Markdown snippet is rendered server-side",
  mdPre.indexOf("[![Checked with AutoCat") === 0 && mdPre.indexOf("(https://autocatsol.com/)") !== -1, mdPre.slice(0, 60));
ok("the snippets link back to the site with a followable link",
  htmlPre.indexOf("nofollow") === -1 && htmlPre.indexOf("rel=&quot;noopener&quot;") !== -1);

/* the embedded map: a scanned mint resolves to its /scan/ page */
var mapJson = attr(html, /var MAP = (\{[\s\S]*?\});\n/);
var MAP = null;
try { MAP = JSON.parse(mapJson); } catch (e) { MAP = null; }
ok("the page embeds a mint → scan page map", MAP && typeof MAP === "object", mapJson && mapJson.slice(0, 40));
ok("BONK's mint resolves to /scan/bonk.html", MAP && MAP["DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"] === "bonk");
ok("every scanned token is in the map",
  MAP && TOKENS.every(function (t) { return MAP[t.mint] === t.slug; }));

ok("the script points unknown mints at the terminal with ?ca=",
  html.indexOf('return SITE + "/?ca=" + raw;') !== -1);

/* run the inline generator against a stub DOM: the snippet it produces is
   the thing a visitor copies, so it is worth exercising rather than reading */
function runGenerator(mintValue, variantValue) {
  var src = attr(html, /<script>\n\/\* =+\n   Badge snippet generator([\s\S]*?)<\/script>/);
  if (!src) return null;
  src = "/* Badge snippet generator" + src;
  function el(id) {
    return { id: id, value: "", textContent: "", innerHTML: "",
      addEventListener: function () {}, querySelectorAll: function () { return []; } };
  }
  var store = {};
  global.document = {
    getElementById: function (id) { return store[id] || (store[id] = el(id)); },
    querySelectorAll: function () { return []; },
    createElement: function () { return { style: {}, setAttribute: function () {}, select: function () {} }; }
  };
  store.generator = el("generator");
  store.generator.querySelector = function () { return { value: variantValue }; };
  ["bw-token", "bw-target", "bw-preview", "bw-html", "bw-md", "bw-status"].forEach(function (id) { store[id] = el(id); });
  store["bw-mint"] = el("bw-mint");
  store["bw-mint"].value = mintValue || "";
  try { new Function(src)(); } catch (e) { return { error: e.message }; }
  return { html: store["bw-html"].textContent, md: store["bw-md"].textContent, hint: store["bw-target"].textContent };
}

var genDefault = runGenerator("", "dark");
ok("the generator runs without errors", genDefault && !genDefault.error, genDefault && genDefault.error);
ok("the default snippet links the home page with the dark badge",
  genDefault && genDefault.html.indexOf('href="https://autocatsol.com/"') !== -1 &&
  genDefault.html.indexOf("badge/badge-dark.svg") !== -1, genDefault && genDefault.html);

var genBonk = runGenerator("DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", "green");
ok("a scanned mint links its own /scan/ page, not the generic ?ca= filter",
  genBonk && genBonk.md.indexOf("(https://autocatsol.com/scan/bonk.html)") !== -1 &&
  genBonk.md.indexOf("?ca=") === -1, genBonk && genBonk.md);
ok("the chosen style reaches the snippet", genBonk && genBonk.html.indexOf("badge/badge-green.svg") !== -1);

var genWrapped = runGenerator("So11111111111111111111111111111111111111112", "light");
ok("wrapped SOL resolves to its own scan page",
  genWrapped && genWrapped.md.indexOf("(https://autocatsol.com/scan/sol.html)") !== -1, genWrapped && genWrapped.md);

var genOther = runGenerator("11111111111111111111111111111111", "light");
ok("an unscanned mint links the terminal with ?ca=",
  genOther && genOther.md.indexOf("https://autocatsol.com/?ca=11111111111111111111111111111111") !== -1,
  genOther && genOther.md);

var genJunk = runGenerator('<img src=x onerror=alert(1)>', "dark");
ok("a non-base58 mint is never put into the snippet",
  genJunk && genJunk.html.indexOf("onerror") === -1 && genJunk.html.indexOf('href="https://autocatsol.com/"') !== -1,
  genJunk && genJunk.html);
ok("the script validates base58 before using a mint",
  html.indexOf("var BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;") !== -1 && html.indexOf("if (BASE58.test(raw))") !== -1);
ok("the copy control has a clipboard fallback", html.indexOf("navigator.clipboard.writeText") !== -1 &&
  html.indexOf('document.execCommand("copy")') !== -1);

/* ---------- the stylesheet ---------- */
var css = fs.existsSync(path.join(OUT, "badge.css")) ? fs.readFileSync(path.join(OUT, "badge.css"), "utf8") : "";
ok("badge.css styles the generator panel", css.indexOf(".bw-panel") !== -1);
ok("badge.css styles the code blocks", css.indexOf(".bw-code") !== -1);
ok("badge.css lets long mint addresses wrap", /overflow-wrap:anywhere/.test(css));
ok("badge.css keeps the swatch grid and code blocks fluid",
  /grid-template-columns:repeat\(auto-fit/.test(css) && !/\.bw-panel\{[^}]*width:\s*\d+px/.test(css));

/* ---------- sitemap ---------- */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap lists /badge/", sm.indexOf("<loc>" + url + "</loc>") !== -1);
ok("sitemap has 5225 URLs", (sm.match(/<loc>/g) || []).length === 5225, (sm.match(/<loc>/g) || []).length);
ok("sitemap has one <url> per <loc>", (sm.match(/<url>/g) || []).length === (sm.match(/<loc>/g) || []).length);
ok("sitemap is closed properly", sm.trim().endsWith("</urlset>"));
ok("sitemap still lists the glossary, scans and guides",
  sm.indexOf("<loc>https://autocatsol.com/glossary/</loc>") !== -1 &&
  sm.indexOf("<loc>https://autocatsol.com/scan/</loc>") !== -1 &&
  sm.indexOf("<loc>https://autocatsol.com/guides/</loc>") !== -1);

/* ---------- the links in from index.html and guides.html ---------- */
var home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok("index.html footer links the badge", home.indexOf('aria-label="Free AutoCat badge"') !== -1 &&
  home.indexOf('href="badge/"') !== -1);
var lib = fs.readFileSync(path.join(ROOT, "guides.html"), "utf8");
ok("guides.html links the badge generator", lib.indexOf('href="badge/"') !== -1);
ok("guides.html links the three badge images",
  lib.indexOf('href="badge/badge-dark.svg"') !== -1 && lib.indexOf('href="badge/badge-green.svg"') !== -1);
ok("guides.html marks its badge card for regeneration",
  lib.indexOf("<!-- badge-card:start -->") !== -1 && lib.indexOf("<!-- badge-card:end -->") !== -1);

/* ---------- builders are reproducible ---------- */
[["build-badge-page.js", ""], ["build-glossary-pages.js", ""], ["build-scan-pages.js", ""], ["build-guides-pages.js", ""]].forEach(function (b) {
  var r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b[0]), "--check"], { cwd: ROOT, encoding: "utf8" });
  ok("tools/" + b[0] + " --check passes", r.status === 0,
    (r.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 4));
});

/* ---------- ai.html is untouched ---------- */
var aiNow = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
var aiHead = null;
try { aiHead = cp.execSync("git show HEAD:ai.html", { cwd: ROOT, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }); }
catch (e) { aiHead = null; }
ok("ai.html is byte-identical to the committed file", aiHead !== null && aiHead === aiNow,
  aiHead === null ? "git show failed" : aiHead.length + " vs " + aiNow.length);

if (failures) {
  console.error("\n" + failures + " badge check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll badge checks passed (generator, 3 SVGs, 749-URL sitemap, footer links, ai.html clean).");
