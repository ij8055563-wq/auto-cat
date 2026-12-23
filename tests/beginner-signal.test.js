#!/usr/bin/env node
/* =====================================================================
   The beginner's answer — playbook 525 (three colours), 562 (/easy/ on
   every language hub), 568 (/bot.html in plain words) and the roadmap
   cards the owner asked to bring up to date, shipped 2026-12-10.

   What this holds down:

     1. index.html — the scan panel teaches the three colours before a
        scan runs, and every result opens with one of them: green (no
        known red flag), yellow (the maker still holds a lever), red
        (do not buy from this screen), plus the "not read yet" state a
        dead feed produces. The sentence is built from data already in
        the card, and the score stays below it as the detail.
     2. /easy/ — the same three colours in both languages, each with a
        one-line action, so a reader who landed for a photo tool learns
        to read a coin result without a single developer word.
     3. Every guide hub — the ten localized doors and the English one —
        sends a first-time reader to /easy/ from a line under its hero,
        and guides.css styles that line.
     4. The roadmap cards describe what actually shipped (176 tools, 30
        bot commands, 13 everyday tools, 32 dev tools, 100 Q&A pages, 70
        error pages, 12 language hubs, 5225 pages), what is running
        (search SEO, Meta/YouTube shorts, 100+ media outreach, display advertising)
        and what is next (January 2027: DexScreener, liquidity,
        ecosystem). The old "71-Tool AI Utility & Arena" and the X
        scan-and-share campaign are gone.
     5. Each roadmap line carries a data-i18n-key, and every one of those
        keys is translated in all six language packs, so the Korean page
        does not fall back to the English card.
     6. The 320 px overflow causes are closed in CSS, not hidden: the
        home hall-of-fame grid, the fast-trade grid on a guide page and
        a hub table all keep min-content inside the screen.

   Run:  node tests/beginner-signal.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var failures = 0;
function ok(label, cond, extra) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300)));
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function count(hay, needle) { return hay.split(needle).length - 1; }
function section(html, id) {
  var i = html.indexOf('id="' + id + '"');
  if (i === -1) return "";
  var start = html.lastIndexOf("<section", i);
  var end = html.indexOf("</section>", i);
  return start === -1 || end === -1 ? "" : html.slice(start, end);
}

var home = read("index.html");

/* =====================================================================
   1. the three colours on the terminal
   ===================================================================== */
console.log("\n== the scan panel ==");
var panel = (home.match(/<div class="panel panel-wide reveal" id="scanPanel">[\s\S]*?<div class="scan-out" id="scanOut">/) || [""])[0];
ok("the scan panel is found", panel.length > 500, panel.length);
["g", "y", "r"].forEach(function (k) {
  ok("the legend carries a " + k + " chip", panel.indexOf('<span class="sig3-i ' + k + '">') !== -1);
});
ok("the green line says what green does not promise",
  /Green<\/b> — no known red flag[\s\S]*price can still fall/.test(panel));
ok("the yellow line names the maker's lever",
  /Yellow<\/b> — be careful[\s\S]*maker still holds a lever/.test(panel));
ok("the red line is an action, not a score",
  /Red<\/b> — don't buy from this screen/.test(panel));
ok("the legend sits before the result box, so it is read first",
  home.indexOf('class="sig3" aria-label="How to read the colour of a result"') !== -1 &&
  home.indexOf('class="sig3" aria-label="How to read the colour of a result"') < home.indexOf('id="scanOut"'));
ok("the legend adds no script and no fetch", panel.indexOf("<script") === -1 && panel.indexOf("fetch(") === -1);

/* the result banner */
ok("the result opens with the colour banner", home.indexOf('<div class="sig3-verdict is-\' + key + \'">') !== -1);
ok("the banner is inserted above the AI score", (function () {
  var i = home.indexOf("(quick3 ? quick3.html : \"\") +");
  var j = home.indexOf("sig3 +", i);
  var k = home.indexOf("'<div class=\"ai-head\">'", i);
  return i !== -1 && j !== -1 && k !== -1 && j < k;
})());
ok("green needs no open authority and a readable score",
  /key = "g"; icon = "🟢"; head = "Green — no known red flag"/.test(home));
ok("yellow is an open freeze authority, a small score or a flag",
  /else if \(\(n !== null && n > 5\) \|\| freezeAuth === true \|\| \(risks \|\| 0\) > 0\)/.test(home));
ok("red is an open mint authority, a rugged flag, a high score or a thin pool",
  /if \(rugged \|\| \(n !== null && n > 60\) \|\| mintAuth === true \|\| thin\)/.test(home));
ok("a dead feed says so instead of colouring the coin",
  /key = "u"; icon = "⚪"; head = "Not read yet"/.test(home));
ok("the reasons come from the card's own data",
  home.indexOf("the maker can still print more coins") !== -1 &&
  home.indexOf("the maker can freeze your coins") !== -1 &&
  home.indexOf("RugCheck has flagged it as rugged") !== -1 &&
  home.indexOf("the trading pool is too small to absorb a normal sell") !== -1);
ok("the colour never claims the price will rise",
  /That says nothing about the price — it can still fall\./.test(home) &&
  home.indexOf("safe to buy") === -1);
ok("the styles define all four states", [".is-g{", ".is-y{", ".is-r{", ".is-u{"]
  .every(function (s) { return home.indexOf(".sig3-verdict" + s) !== -1; }));
ok("the banner wraps its text on a phone", /\.sig3-verdict span\{[^}]*overflow-wrap:anywhere/.test(home));

/* =====================================================================
   2. the same three colours on /easy/
   ===================================================================== */
console.log("\n== /easy/ ==");
var easy = read("easy/index.html");
ok("the colour block is inside the fake-coin check",
  easy.indexOf('class="clr"') !== -1 &&
  easy.indexOf('class="clr"') > easy.indexOf('id="fake"') &&
  easy.indexOf('class="clr"') < easy.indexOf("Questions people ask"));
ok("three cards, one per colour",
  count(easy, 'class="clr-card g"') === 1 && count(easy, 'class="clr-card y"') === 1 &&
  count(easy, 'class="clr-card r"') === 1);
["🟢", "🟡", "🔴"].forEach(function (c) { ok("shows " + c, count(easy, c) >= 2); });
ok("every colour has its Korean twin",
  /clr-card g[\s\S]*t-ko[\s\S]*clr-card y[\s\S]*t-ko[\s\S]*clr-card r[\s\S]*t-ko/.test(easy));
ok("red is an instruction",
  /Red — don't buy from this screen/.test(easy) && /🔴 빨강 — 여기서는 사지 마세요/.test(easy));
ok("green says what it does not mean",
  /It does not say the price will go up\./.test(easy) && /가격이 오른다는 뜻은 아닙니다/.test(easy));
ok("the block adds no script and no fetch",
  easy.slice(easy.indexOf('class="clr"'), easy.indexOf("Questions people ask")).indexOf("<script") === -1);
ok("the cards fold to one column on a phone", /@media \(max-width:820px\)\{\.clr-grid\{grid-template-columns:minmax\(0,1fr\)\}\}/.test(easy));

/* =====================================================================
   3. the beginner door on every hub (playbook 562)
   ===================================================================== */
console.log("\n== hubs ==");
var HUBS = ["ko", "hi", "id", "vi", "tl", "pt", "ja", "es", "de", "fr"];
var hubMissing = [], hubDup = [];
HUBS.forEach(function (lang) {
  var html = read(lang + "/guides/index.html");
  var n = count(html, 'class="hub-easy"');
  if (n !== 1 || html.indexOf('<a href="/easy/">') === -1) hubMissing.push(lang + ":" + n);
  if (n > 1) hubDup.push(lang);
});
ok("all ten language hubs carry one /easy/ line", hubMissing.length === 0, hubMissing);
ok("no hub prints it twice", hubDup.length === 0, hubDup);
ok("the line sits under the hero, before the short answer",
  (function () {
    var html = read("hi/guides/index.html");
    return html.indexOf('class="hub-easy"') > html.indexOf('class="cmp-hero g-hero"') &&
      html.indexOf('class="hub-easy"') < html.indexOf('<section class="verdict"');
  })());
var englishHub = read("guides.html");
ok("the English hub carries the line too",
  count(englishHub, 'class="hub-easy"') === 1 && englishHub.indexOf('<a href="/easy/">') !== -1);
var englishOnly = HUBS.filter(function (lang) {
  var line = (read(lang + "/guides/index.html").match(/<p class="hub-easy">[\s\S]*?<\/p>/) || [""])[0];
  /* a localized line contains no English product sentence */
  return !line || /Start with the|Begin with the/.test(line);
});
ok("no hub borrows the English sentence", englishOnly.length === 0, englishOnly);
ok("guides.css styles the line", read("guides/guides.css").indexOf(".hub-easy{") !== -1);
ok("the hubs all load guides.css",
  HUBS.every(function (l) { return read(l + "/guides/index.html").indexOf("../../guides/guides.css") !== -1; }));
ok("the home footer reaches the beginner door", home.indexOf('<a href="easy/">Easy Tools</a>') !== -1);
ok("/easy/ exists as a page", fs.existsSync(path.join(ROOT, "easy", "index.html")));

/* =====================================================================
   4. the roadmap describes the plan that is actually running
   ===================================================================== */
console.log("\n== roadmap ==");
var road = section(home, "roadmap");
ok("the roadmap section is found", road.length > 800, road.length);
ok("four phase cards", count(road, '<article class="phase') === 4);
ok("the old 71-tool card title is gone", road.indexOf("71-Tool") === -1);
ok("card 02 names the 176+ tool hub", /176\+ AI Tools, Everyday &amp; Dev Hub/.test(road));
ok("card 02 counts the bot commands", road.indexOf("<b>30 free commands</b>") !== -1);
ok("card 02 counts 176 tools in the browser", road.indexOf("<b>176 tools</b> in the browser") !== -1);
ok("card 02 names the 13 everyday tools at /easy/",
  road.indexOf("<b>13 everyday</b> ones at <b>/easy/</b>") !== -1);
ok("card 02 names the 32 dev tools at /dev/", road.indexOf("<b>32</b> dev tools at <b>/dev/</b>") !== -1);
ok("card 02 counts the Q&A and error pages",
  road.indexOf("<b>4330</b> Q&amp;A pages") !== -1 && road.indexOf("<b>120</b> error pages") !== -1);
ok("card 02 keeps the shipped paper-trading arena", road.indexOf("<b>$10,000</b> paper-trading arena") !== -1);
ok("card 02 no longer claims the arena is the whole product", road.indexOf("paper-trading arena &amp; weekly leaderboard") === -1);
ok("card 02 counts the language hubs and the 5225 pages",
  road.indexOf("<b>12 language guide hubs</b>") !== -1 && road.indexOf("<b>5225 pages</b> in the sitemap") !== -1);
ok("card 02 states the arena is no longer the headline", road.indexOf("paper-trading arena &amp; weekly leaderboard") === -1);
ok("card 03 is the growth flywheel", /Organic Adoption &amp; Growth Flywheel/.test(road));
ok("card 03 carries global search SEO", road.indexOf("<b>Global search SEO</b>") !== -1);
ok("card 03 carries Meta and YouTube Shorts", road.indexOf("<b>Meta and YouTube Shorts</b>") !== -1);
ok("card 03 carries the media outreach", road.indexOf("<b>Global tech and developer media outreach</b>") !== -1 &&
  road.indexOf("<b>100+</b> outlets") !== -1);
ok("card 03 carries display advertising", road.indexOf("<b>Display advertising</b>") !== -1 && road.indexOf("AdSense") === -1);
ok("the old X scan-and-share campaign is gone",
  road.indexOf("X scan-and-share campaign") === -1 && road.indexOf("Powered by $AUTOCAT</b>") === -1);
ok("card 04 is the January 2027 plan", /January 2027 — DexScreener, Liquidity &amp; Ecosystem/.test(road));
ok("card 04 names the DexScreener profile and the boost", road.indexOf("<b>DexScreener token profile</b>") !== -1);
ok("card 04 names deeper liquidity", road.indexOf("<b>Deeper liquidity</b>") !== -1);
ok("card 04 keeps the ecosystem line", road.indexOf("<b>Ecosystem expansion</b>") !== -1);
ok("the old PumpSwap graduation card is gone", road.indexOf("PumpSwap Graduation") === -1);

/* every roadmap line is keyed, and every key is translated six ways */
var roadKeys = Array.from(road.matchAll(/data-i18n-key="(road\.[a-z0-9]+)"/g)).map(function (m) { return m[1]; });
ok("the three new cards are keyed line by line", roadKeys.length >= 15, roadKeys.length);
var LANGS = ["ko", "ja", "zh", "es", "vi", "id"];
var packs = {};
LANGS.forEach(function (c) { packs[c] = JSON.parse(read("i18n/" + c + ".json")); });
var untranslated = [];
roadKeys.forEach(function (k) {
  LANGS.forEach(function (c) {
    var v = packs[c].L[k];
    if (typeof v !== "string" || !v.trim()) untranslated.push(c + ":" + k);
  });
});
ok("every roadmap key is translated in all six packs", untranslated.length === 0, untranslated.slice(0, 8));
ok("the Korean card keeps the numbers of the English one",
  packs.ko.L["road.p2c"].indexOf("176") !== -1 && packs.ko.L["road.p2c"].indexOf("/easy/") !== -1 &&
  packs.ko.L["road.p2d"].indexOf("5225") !== -1 && packs.ko.L["road.p4h"].indexOf("DexScreener") !== -1);
ok("the packs were not merely copied from English",
  packs.ko.L["road.p3h"] !== packs.ja.L["road.p3h"] &&
  packs.es.L["road.p4b"] !== packs.vi.L["road.p4b"] &&
  packs.id.L["road.p2h"] !== packs.zh.L["road.p2h"]);

/* =====================================================================
   5. the 320 px causes are closed in CSS
   ===================================================================== */
console.log("\n== mobile ==");
ok("the hall-of-fame grid can shrink below min-content",
  /\.hof-grid\{grid-template-columns:minmax\(0,1fr\)\}/.test(home) &&
  home.indexOf(".hof-grid{grid-template-columns:1fr}") === -1);
ok("the hall-of-fame cells are allowed to shrink", /\.hof-board,\.hof-form\{min-width:0\}/.test(home));
var scanCss = read("scan/scan.css");
ok("the fast-trade grid can shrink below min-content",
  scanCss.indexOf(".ft-grid{grid-template-columns:minmax(0,1fr)}") !== -1 &&
  scanCss.indexOf(".ft-grid{grid-template-columns:1fr}") === -1);
ok("the fast-trade button lets its label ellipsis",
  scanCss.indexOf(".ft-btn{min-width:0}") !== -1 && scanCss.indexOf(".ft-txt{flex:1 1 auto;overflow:hidden}") !== -1);
var guidesCss = read("guides/guides.css");
ok("a hub table keeps its columns inside the page",
  /@media \(max-width:560px\)\{[\s\S]*table\{table-layout:fixed\}[\s\S]*table th,table td\{overflow-wrap:anywhere\}/.test(guidesCss));

/* =====================================================================
   6. nothing was added as a page
   ===================================================================== */
console.log("\n== scope ==");
var sm = read("sitemap.xml");
ok("the sitemap still holds 5225 URLs", count(sm, "<loc>") === 5225, count(sm, "<loc>"));
/* re-pinned 2026-12-18 (1218r): ai.html now carries a FAQPage JSON-LD block for the six visible questions and the footer column headings are h3 (was h4 after h2) — an intentional edit, not drift. */
ok("ai.html is untouched by this work", (function () {
  var crypto = require("crypto");
  var h = crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "ai.html"))).digest("hex");
  return h === "5bfbaf8523f2f14e9883993c8cc1436ba7f4aebb382bd1b45a206400e09fe1da";
})(), "ai.html hash");
ok("no new page directory was created for the colours",
  !fs.existsSync(path.join(ROOT, "3s.html")));

if (failures) {
  console.log("\n" + failures + " check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll beginner-signal checks passed (three colours, /easy/ on 11 hubs, roadmap, 320 px CSS, 5225 URLs).");
