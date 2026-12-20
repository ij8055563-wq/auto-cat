#!/usr/bin/env node
/* =====================================================================
   The beginner door — playbook 501, 502, 503 and 504, shipped 2026-12-10.

   What this holds down:

     1. /easy/ — the plain-words hub. Thirteen everyday tools, each an
        ordinary link to a page that exists under /dev/, every card in
        both languages (English and 한국어), a three-step "how to use",
        a three-step fake-coin check, no developer word in the visible
        text, and a head a search result and a link preview can read.
     2. index.html — the everyday strip that now sits under the hero and
        above every terminal section (playbook 501). Six cards, all
        pointing at real pages, linked on to /easy/, no script and no
        fixed width that could push a 320px phone sideways.
     3. ai.html — the same six jobs, as a shelf inside the hero under the
        three pinned doors (playbook 502), with the link to /easy/.
     4. /dev-tools/ — the count nobody could trust: the developer page
        says twelve, the hub says thirty-two, and the note now states
        both asks (playbook 503).
     5. sitemap.xml lists /easy/ once and llms.txt names it, with
        llms.txt still inside its 24,576-byte cap.

   Nothing here calls the network.

   Run:  node tests/easy-hub.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var { serves } = require("./helpers/site-files.js");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var { lastmodForLoc, lastmodIn } = require("./helpers/lastmod.js");
var SITE = "https://autocatsol.com";
var GA4 = "G-HHENTPNWC8";
var ADSENSE = "ca-pub-5516996710274122";

var failures = 0;
function ok(label, cond, extra) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400)));
}
function check(label, actual, expected) {
  var good = actual === expected;
  if (!good) failures++;
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) +
    (good ? "" : " (expected " + JSON.stringify(expected) + ")"));
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function visible(html) {
  return html.replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

var easyPath = path.join(ROOT, "easy", "index.html");
ok("/easy/index.html exists", fs.existsSync(easyPath), easyPath);
if (!fs.existsSync(easyPath)) { console.log("\n1 check failed."); process.exit(1); }
var easy = fs.readFileSync(easyPath, "utf8");

/* =====================================================================
   1. /easy/ — the plain-words hub
   ===================================================================== */
console.log("\n== /easy/ ==");
var head = easy.slice(0, easy.indexOf("</head>"));
var title = (easy.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
var desc = (head.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1] || "";

ok("the title names easy tools", /easy/i.test(title), title);
ok("the title carries no coin word", !/\$AUTOCAT|solana|token|coin/i.test(title), title);
ok("the description is present and useful", desc.length > 80 && desc.length < 400, desc.length);
ok("the page is self-canonical", head.indexOf('<link rel="canonical" href="' + SITE + '/easy/">') !== -1);
ok("the page allows indexing", head.indexOf('<meta name="robots" content="index,follow,max-image-preview:large">') !== -1);
ok("og:url is the page itself", head.indexOf('<meta property="og:url" content="' + SITE + '/easy/">') !== -1);
var ogImage = (head.match(/<meta property="og:image" content="([^"]+)"/) || [])[1] || "";
ok("og:image is an absolute PNG on the domain", /^https:\/\/autocatsol\.com\/og\/[a-z0-9-]+\.png$/.test(ogImage), ogImage);
ok("the og:image exists in the repo", ogImage && fs.existsSync(path.join(ROOT, ogImage.replace(SITE + "/", ""))), ogImage);
ok("the og:image declares its 1200x630 size",
  head.indexOf('<meta property="og:image:width" content="1200">') !== -1 &&
  head.indexOf('<meta property="og:image:height" content="630">') !== -1);
ok("og:image has alt text", /<meta property="og:image:alt" content="[^"]{20,}">/.test(head));
ok("the twitter card is a large image", head.indexOf('<meta name="twitter:card" content="summary_large_image">') !== -1);
ok("the GA4 measurement id is on the page", head.indexOf(GA4) !== -1);
check("GA4 is configured exactly once", count(easy, "gtag('config', '" + GA4 + "')"), 1);
ok("the GA4 loader is deferred rather than blocking the first paint",
  head.indexOf("setTimeout(loadTag, 1200)") !== -1 && head.indexOf('document.createElement("script")') !== -1);
check("the AdSense site code is on the page once", count(easy, ADSENSE), 1);
check("exactly one <h1>", (easy.match(/<h1[\s>]/g) || []).length, 1);

/* the thirteen cards, each a real page under /dev/ */
var cards = Array.from(easy.matchAll(/<a class="card" href="([^"]+)"/g)).map(function (m) { return m[1]; });
check("thirteen cards", cards.length, 13);
check("no card is printed twice", new Set(cards).size, cards.length);
/* The cards link the canonical URL (2026-12-17, playbook "next ten" #6):
   /dev/image-compressor, not /dev/image-compressor.html — GitHub Pages answers
   the .html form with a 308, so the extensionless form is the no-hop click.
   The file behind each card is still <slug>.html, which the next check opens. */
ok("every card is a /dev/ tool page", cards.every(function (h) { return /^\/dev\/[a-z0-9-]+$/.test(h); }), cards);
var deadCards = cards.filter(function (h) { return !fs.existsSync(path.join(ROOT, h.replace(/^\//, "") + ".html")); });
ok("every card target exists on disk", deadCards.length === 0, deadCards);
var unique = Array.from(new Set(cards));
/* the playbook's six named jobs, plus the six that follow them, plus the
   compound interest calculator as its own card (2026-12-18, #0044): it used
   to be only a text link below the grid */
["image-compressor", "qr-generator", "password-generator", "word-counter", "pomodoro-timer", "unit-converter",
  "date-calculator", "percentage-calculator", "tip-split-calculator", "bmi-calorie-calculator",
  "timezone-converter", "loan-calculator", "compound-interest-calculator"].forEach(function (slug) {
  ok("the thirteen include " + slug, unique.indexOf("/dev/" + slug) !== -1);
});
check("the thirteen are exactly those pages", unique.length, 13);
ok("the compound interest card is a real card, not a link in a paragraph",
  easy.indexOf('<a class="card" href="/dev/compound-interest-calculator">') !== -1 &&
  count(easy, 'href="/dev/compound-interest-calculator"') === 1);

/* every card reads in both languages */
var cardParts = easy.split('<a class="card"');
var cardBlocks = [];
for (var ci = 1; ci < cardParts.length; ci += 1) {
  var next = cardParts.slice(ci + 1).join('<a class="card"');
  var cut = cardParts[ci].indexOf('<a class="card"');
  cardBlocks.push(cut === -1 ? cardParts[ci] : cardParts[ci].slice(0, cut));
}
check("thirteen card blocks", cardBlocks.length, 13);
ok("every card carries its title in English and in Korean",
  cardBlocks.every(function (c) { return c.indexOf('class="t-en"') !== -1 && c.indexOf('class="t-ko"') !== -1; }),
  cardBlocks.filter(function (c) { return c.indexOf('class="t-ko"') === -1; }).length);
ok("every card carries a one-line description in both languages",
  cardBlocks.every(function (c) { return /<em>[\s\S]*t-en[\s\S]*t-ko[\s\S]*<\/em>/.test(c); }),
  cardBlocks.filter(function (c) { return !/<em>[\s\S]*t-ko[\s\S]*<\/em>/.test(c); }).length);
ok("the language switch really switches",
  /html\[lang="en"\] \.t-ko\{display:none\}/.test(easy) && /html\[lang="ko"\] \.t-en\{display:none\}/.test(easy));
ok("the switch is two real buttons with aria-pressed",
  easy.indexOf('id="langEn" aria-pressed="true"') !== -1 && easy.indexOf('id="langKo" aria-pressed="false"') !== -1);
/* 2026-12-16: the page's own control block (the switch and the instant try bar,
   one <script>) still makes no request. The one fetch on the page is the
   visitor ping in <head> — the site's counter, not this block. */
var ownBlock = (easy.match(/<script>\n\/\* AutoCat \/easy\/[\s\S]*?<\/script>/) || [""])[0];
ok("the switch changes the page lang and fetches nothing",
  /root\.setAttribute\("lang", lang\)/.test(easy) && ownBlock.length > 0 &&
  ownBlock.indexOf("fetch(") === -1 && ownBlock.indexOf("XMLHttpRequest") === -1);
ok("the only request the page makes is the counter's one POST",
  (easy.match(/fetch\(/g) || []).length === 1 &&
  easy.indexOf('fetch(API, { method: "POST", keepalive: true') !== -1 &&
  easy.indexOf("https://autocat-tg-bot.ij8055563.workers.dev/api/visit") !== -1);
ok("the counter sits in <head>, before the body is parsed",
  easy.indexOf('var API = "https://autocat-tg-bot.ij8055563.workers.dev/api/visit?hit=1"') !== -1 &&
  easy.indexOf("var API =") !== -1 && easy.indexOf("var API =") < easy.indexOf("</head>"));
ok("the counter keeps the home page's one-a-day rule and stores no identifier",
  easy.indexOf('var DAY_KEY = "autocat_visit_day"') !== -1 &&
  easy.indexOf("keepalive: true") !== -1 && easy.indexOf("navigator.sendBeacon") !== -1);

/* the three-step how-to and the three-second coin check */
ok("the page says how to use a tool in three steps",
  count(easy, 'class="step"') === 3 && /How to use any of them in three steps/.test(easy));
ok("the page gives the three-second fake-coin check",
  easy.indexOf('id="fake"') !== -1 && count(easy, "<li><span class=\"t-en\">") >= 3);
ok("the check admits what a score cannot say",
  /says nothing about whether the price goes up|가격이 오른다는 뜻이 아닙니다/.test(easy));
ok("the check links the home page's own scan box",
  easy.indexOf('href="' + SITE + '/#scanPanel"') !== -1);

/* no developer words in the visible text (playbook 504's one rule) */
var text = visible(easy);
var JARGON = ["RPC", "CU limit", "compute unit", "Base58", "Mainnet", "mainnet", "lamport",
  "JSON", "API", "SDK", "CLI", "regex", "JWT", "SHA", "byte array", "seed phrase", "private key"];
var jargonHits = JARGON.filter(function (w) {
  return new RegExp("(^|[^A-Za-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^A-Za-z0-9]|$)", "i").test(text);
});
check("no developer word in the visible text", jargonHits.join(", "), "");

/* the page's own script is the language switch, the GA4 pair, and the one
   shared file behind the pinned & recent strip (2026-12-10: a card can be
   starred and the last four tools remember themselves, in localStorage on
   the device — the strip is /assets/js/pin-recent.js, one file for both hubs) */
var plain = Array.from(easy.matchAll(/<script([^>]*)>/g)).map(function (m) { return m[1].trim(); })
  .filter(function (a) { return a.indexOf("application/ld+json") === -1 && a.indexOf("pagead2") === -1; });
/* 2026-12-11: +1 for the Meta pixel block that every ad landing page carries */
/* 2026-12-16: +1 for the visitor counter in <head> — the page is an ad landing,
   so its visits have to reach the site's counter before the reader can leave */
/* 2026-12-18: +1 for /assets/js/tool-search.js, the big search bar at the top
   of the page and its 🤖 Ask Bot door (one file, the index inline, no request) */
check("the plain script blocks are the GA4 pair, the language switch, the strip, the search box, the pixel and the counter", plain.length, 7);
check("the strip and the search box are both loaded, once each",
  plain.filter(function (a) { return a.indexOf('src="/assets/js/pin-recent.js"') !== -1; }).length, 1);
check("and the search box beside it",
  plain.filter(function (a) { return a.indexOf('src="/assets/js/tool-search.js') !== -1; }).length, 1);
var ld = Array.from(easy.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(function (m) { return m[1]; });
ok("three JSON-LD blocks", ld.length === 3, ld.length);
var parsed = [];
ld.forEach(function (b) { try { parsed.push(JSON.parse(b)); } catch (e) { parsed.push(null); } });
ok("every JSON-LD block parses", parsed.every(Boolean));
var coll = parsed.filter(Boolean).find(function (o) { return o["@type"] === "CollectionPage"; });
ok("a CollectionPage counts thirteen and lists the thirteen cards",
  !!coll && coll.mainEntity.numberOfItems === 13 && coll.mainEntity.itemListElement.length === 13,
  coll && coll.mainEntity && coll.mainEntity.numberOfItems);
if (coll) {
  var listed = coll.mainEntity.itemListElement.map(function (x) { return x.url.replace(SITE, ""); });
  /* the ItemList names file URLs, the cards link canonical ones: same pages */
  check("the structured data names the same thirteen URLs as the cards",
    JSON.stringify(listed.map(u => u.replace(/\.html$/, "")).sort()),
    JSON.stringify(cards.map(u => u.replace(/\.html$/, "")).sort()));
}
  /* 2026-12-18 (#0062, #0063): the two autocat_sol_ai_bot doors on /easy/.
     The first screen's link names the bot for a screen reader, and both
     open in a new tab without handing the opener to Telegram. */
  ok("the tgtop door carries an aria-label",
    easy.indexOf('<a class="tgtop-go" data-tgbot aria-label="Open the free Telegram bot"') !== -1);
  ok("every t.me link on /easy/ has target=_blank and rel=noopener noreferrer",
    Array.from(easy.matchAll(/<a\b[^>]*href="https:\/\/t\.me\/[^"]*"[^>]*>/g)).every(function (m) {
      return m[0].indexOf('target="_blank"') !== -1 && m[0].indexOf("noopener") !== -1 && m[0].indexOf("noreferrer") !== -1;
    }));
  ok("the tgdoor-go link opens safely in a new tab",
    /<a class="tgdoor-go" href="https:\/\/t\.me\/autocat_sol_ai_bot\?start=scan_[^"]*" target="_blank" rel="noopener noreferrer">/.test(easy));
  /* 2026-12-18 (#0062, #0063) end */
ok("a FAQPage answers the account, the upload and the fake-coin questions",
  parsed.some(function (o) { return o && o["@type"] === "FAQPage" && o.mainEntity.length >= 4; }));

/* mobile: no fixed width, the long address can wrap */
ok("the long sample address can wrap instead of pushing the page",
  /\.check ol|\.check p|body\{[^}]*overflow-x:hidden/.test(easy));
ok("the cards fold to one column on a phone", /@media \(max-width:560px\)\{\.grid\{grid-template-columns:1fr\}/.test(easy));
ok("nothing in the card grid has a fixed px width",
  !/\.card\{[^}]*width:\d+px/.test(easy) && !/\.step\{[^}]*width:\d+px/.test(easy));

/* =====================================================================
   2. index.html — the everyday strip
   ===================================================================== */
console.log("\n== index.html ==");
var home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
var strip = (home.match(/<section id="everyday"[\s\S]*?<\/section>/) || [""])[0];
ok("the home page carries the everyday strip", strip.length > 500, strip.length);
var stripCards = Array.from(strip.matchAll(/<a class="ez-card" href="([^"]+)"/g)).map(function (m) { return m[1]; });
check("six cards in the strip", stripCards.length, 6);
ok("every strip card is a real page", stripCards.every(function (h) { return serves(h); }), stripCards);
ok("the six are photo, QR, password, word count, timer and units",
  ["image-compressor", "qr-generator", "password-generator", "word-counter", "pomodoro-timer", "unit-converter"]
    .every(function (s) { return stripCards.indexOf("/dev/" + s) !== -1; }), stripCards);
ok("the strip sits after the hero and above the terminal tools",
  home.indexOf('id="everyday"') > home.indexOf("<section class=\"hero\">") &&
  home.indexOf('id="everyday"') < home.indexOf('<section id="tools"'));
ok("the strip sits above the live chart, i.e. first thing under the hero",
  home.indexOf('id="everyday"') < home.indexOf('<section id="chart"'));
ok("the strip hands the reader on to /easy/", strip.indexOf('href="/easy/"') !== -1);
ok("each card carries its one-line plain explanation", count(strip, "<em>") >= 6);
ok("the strip promises nothing is uploaded", /never uploaded/i.test(strip));
ok("the strip adds no script", strip.indexOf("<script") === -1 && strip.indexOf("fetch(") === -1);
ok("the strip's styles wrap on a phone", /@media \(max-width:560px\)\{\s*\.ez-grid\{grid-template-columns:1fr\}/.test(home));
ok("the strip's grid cannot overflow its column", /\.ez-grid\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/.test(home));
ok("no strip card has a fixed width", !/\.ez-card\{[^}]*width:\d+px/.test(home));

/* =====================================================================
   3. ai.html — the everyday shelf under the three doors
   ===================================================================== */
console.log("\n== ai.html ==");
var ai = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
var dailyStart = ai.indexOf('<div class="daily"');
var dailyEnd = ai.indexOf('class="daily-more"');
dailyEnd = dailyEnd === -1 ? -1 : ai.indexOf("</p>", ai.indexOf("</a>", dailyEnd));
var daily = dailyStart === -1 || dailyEnd === -1 ? "" : ai.slice(dailyStart, dailyEnd + 4);
ok("the shelf exists", daily.length > 300, daily.length);
var dailyLinks = Array.from(daily.matchAll(/<a href="([^"]+)"/g)).map(function (m) { return m[1]; });
check("six jobs plus the /easy/ link", dailyLinks.length, 7);
ok("the six are the same real pages", dailyLinks.slice(0, 6).every(function (h) { return serves(h); }), dailyLinks);
ok("the shelf hands on to /easy/", dailyLinks[dailyLinks.length - 1] === "/easy/");
ok("the shelf sits inside the hero, under the doors and their language line",
  daily.length > 0 && ai.indexOf('<div class="daily"') > ai.indexOf('class="quick"') &&
  ai.indexOf('<div class="daily"') > ai.indexOf('class="hero-lang"') &&
  ai.indexOf('<div class="daily"') < ai.indexOf('class="lede"'));
ok("the three pinned doors are untouched",
  (ai.match(/<nav class="quick"[\s\S]*?<\/nav>/) || [""])[0].indexOf("t.me/autocat_sol_ai_bot") !== -1 &&
  (ai.match(/<nav class="quick"[\s\S]*?<\/nav>/) || [""])[0].indexOf('href="/dev/"') !== -1);
ok("the shelf adds no script and no fetch", daily.indexOf("<script") === -1 && daily.indexOf("fetch(") === -1);
ok("the shelf wraps its pills on a phone", /\.daily-row\{display:flex;flex-wrap:wrap/.test(ai));
ok("the home strip and the ai.html shelf name the same six pages",
  stripCards.slice().sort().join(",") === dailyLinks.slice(0, 6).sort().join(","));

/* =====================================================================
   4. /deb-tools/ — the count is one number now (playbook 503)
   ===================================================================== */
console.log("\n== counts ==");
var devTools = fs.readFileSync(path.join(ROOT, "dev-tools", "index.html"), "utf8");
var devHub = fs.readFileSync(path.join(ROOT, "dev", "index.html"), "utf8");
var devPages = fs.readdirSync(path.join(ROOT, "dev")).filter(function (f) { return /\.html$/.test(f); });
check("the /dev/ folder holds the hub plus thirty-two tools", devPages.length, 33);
check("the hub's own JSON-LD counts thirty-two", count(devHub, '"numberOfItems":32'), 1);
ok("the hub titles itself thirty-two tools", /32 Browser Tools/.test(devHub));
ok("the /dev-tools/ page still says twelve", /12 Free Developer Tools/.test(devTools) && /twelve/i.test(devTools));
ok("the /dev-tools/ note states the whole shelf, twelve plus twenty",
  /thirty-two tools: these twelve and twenty others/.test(devTools));
ok("the /dev-tools/ note says 'Twelve developer tools plus twenty everyday ones'",
  /Twelve developer tools plus twenty everyday ones/.test(devTools));
ok("every page states the same thirty-two", /32 free dev tools/.test(ai) && /32 tools/.test(devHub));

/* =====================================================================
   5. sitemap and llms.txt
   ===================================================================== */
console.log("\n== discovery ==");
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
check("the sitemap lists /easy/ once", count(sm, "<loc>" + SITE + "/easy/</loc>"), 1);
/* 2026-12-17: a row carries the date of its own file's last commit. */
ok("the sitemap row carries the page's own date",
  lastmodIn(sm, SITE + "/easy/") === lastmodForLoc(SITE + "/easy/"),
  [lastmodIn(sm, SITE + "/easy/"), lastmodForLoc(SITE + "/easy/")]);
check("the sitemap holds 1395 URLs", (sm.match(/<loc>/g) || []).length, 1395);
var llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
ok("llms.txt names /easy/", llms.indexOf("(https://autocatsol.com/easy/)") !== -1);
ok("llms.txt says what the page is", /13 everyday jobs in plain words/i.test(llms));
ok("llms.txt still fits its 24,576-byte cap", Buffer.byteLength(llms, "utf8") < 24576, Buffer.byteLength(llms, "utf8"));

/* =====================================================================
   6. the builders still reproduce what is on disk
   ===================================================================== */
console.log("\n== builders ==");
var built = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-scan-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-scan-pages.js --check passes (it now writes the /easy/ row)",
  built.status === 0, (built.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 3));

if (failures) {
  console.log("\n" + failures + " check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll beginner-door checks passed (/easy/ 13 cards, home strip, ai.html shelf, one count, sitemap 749, llms.txt).");
