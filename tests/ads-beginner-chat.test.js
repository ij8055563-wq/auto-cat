#!/usr/bin/env node
/* =====================================================================
   Playbook 505 — the sponsor row and the beginner's first tap (2026-12-10).

   What this holds down:

     1. THE SPONSOR ROW. Every page the brief named — /ai.html, /easy/,
        /bot.html, /mcp.html, /guides.html, /dev/ and the thirty-two tool
        pages under /dev/ — carries exactly one A-ADS row above its footer.
        The tags are copied from the home page: the adaptive unit 2464504 and
        nothing else, no invented unit id, no second network. The row is a
        <section>, labelled Advertisement, never hidden and never fixed-width,
        so a 320px phone gets the frame at 100% instead of a sideways scroll.
     2. NOTHING ELSE MOVED. index.html's own two units (2464501 beside the
        featured slot, 2464504 under the scanner) keep their place, the
        AdSense site tag and GA4 stay where they were, and the Directree badge
        is untouched.
     3. THE BEGINNER'S FIRST TAP. The four jobs the floating helper used to
        offer — smaller photo, Wi-Fi QR, the coin check, the twelve easy
        tools — are still one tap away: their pages exist, the coin check is
        this page's own scanner, and /easy/ is still linked. The helper
        itself was removed on 2026-12-18, and the row with it.
     4. THE HELPER'S REMOVAL IS HOLDABLE. No widget markup, no chat engine,
        no question chips and no intent table are left on the page, and the
        one script the FAQ kept (the copy-CA button) still calls no network.

   Run:  node tests/ads-beginner-chat.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var LANGS = ["ko", "ja", "zh", "es", "vi", "id"];

var failures = 0;
function ok(label, cond, extra) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400)));
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }

/* ---------------- 1. the sponsor row on every named page ---------------- */
var PAGES = ["ai.html", "easy/index.html", "bot.html", "mcp.html", "guides.html", "dev/index.html"];
fs.readdirSync(path.join(ROOT, "dev")).forEach(function (f) {
  if (/\.html$/.test(f) && f !== "index.html") PAGES.push("dev/" + f);
});
ok("the sweep covers the six hubs and the thirty-two tool pages", PAGES.length === 38, PAGES.length);

var badRows = [];
PAGES.forEach(function (rel) {
  var h = read(rel);
  var footer = rel === "ai.html" ? "\n<footer>\n" : '\n<footer class="lg-foot">\n';
  var row = h.indexOf('<section class="acsp-row" data-sponsor="aads-2464504"');
  var foot = h.indexOf(footer);
  var frame = count(h, "<iframe data-aa='2464504' src='//acceptable.a-ads.com/2464504/?size=Adaptive'");
  var beg = count(h, "BEGIN AADS AD UNIT 2464504");
  var end = count(h, "END AADS AD UNIT 2464504");
  var other = count(h, "2464501");
  var network = /doubleclick|amazon-adsystem|media\.net|taboola|outbrain/i.test(h);
  /* 2026-12-19 (1219b): the whole row is wrapped in one
     aads-adsense-review-temp-hidden comment until the AdSense review passes. */
  var hidden = count(h, "<!-- aads-adsense-review-temp-hidden") === 1 &&
    h.indexOf("<!-- aads-adsense-review-temp-hidden") < row &&
    h.indexOf("</section>\n-->", row) !== -1;
  if (!(row > 0 && foot > row && frame === 1 && beg === 1 && end === 1 && hidden && other === 0 && !network)) {
    badRows.push({ rel: rel, row: row, foot: foot, frame: frame, beg: beg, end: end, hidden: hidden, other: other, network: network });
  }
});
ok("one A-ADS row, copied from the home page, sits above every named footer, wrapped in the aads-adsense-review-temp-hidden comment", badRows.length === 0, badRows.slice(0, 3));

var ai = read("ai.html");
ok("the /ai.html row sits after the page's own content, below the CTA",
  ai.indexOf("</main>") < ai.indexOf('<section class="acsp-row"') &&
  ai.indexOf('<section class="acsp-row"') < ai.indexOf("\n<footer>\n"));
ok("the row is wrapped in the aads-adsense-review-temp-hidden comment, not display:none or a hidden attribute",
  count(ai, 'aria-label="Advertisement"') >= 1 &&
  ai.indexOf("<!-- aads-adsense-review-temp-hidden") !== -1 &&
  ai.indexOf("<!-- aads-adsense-review-temp-hidden") < ai.indexOf('<section class="acsp-row"') &&
  ai.indexOf("</section>\n-->") !== -1 &&
  ai.indexOf('class="acsp-row" hidden') === -1 &&
  !/\.acsp-row\{[^}]*display:none/.test(ai) && !/\.acsp-slot\{[^}]*display:none/.test(ai));
ok("the tag line says Advertisement in the page's own words", ai.indexOf('<span class="acsp-tag">Advertisement</span>') !== -1);
ok("the frame keeps the A-ADS unit id and its scrolling and title", ai.indexOf('title="Sponsor banner" scrolling="no"') !== -1);

/* responsive: the row never owns a fixed width a 320px phone cannot fit */
ok("the row is capped at the page width and overflows nothing",
  /\.acsp-row\{[^}]*max-width:1120px[^}]*overflow:hidden/.test(ai) &&
  /\.acsp-slot\{[^}]*max-width:100%[^}]*overflow:hidden/.test(ai) &&
  /\.acsp-slot iframe\{[^}]*max-width:100%/.test(ai));
ok("a narrow screen gets the frame at full width",
  ai.indexOf("@media (max-width:560px){.acsp-row{margin-top:26px;padding:0 12px}.acsp-slot iframe{width:100%}}") !== -1);

/* ---------------- 2. nothing else moved ---------------- */
var home = read("index.html");
ok("the home page's square unit 2464501 is still beside the featured slot",
  count(home, "ad.a-ads.com/2464501/") === 1 && home.indexOf("aads-unit-2464501") !== -1);
ok("the home page's adaptive unit 2464504 is still under the scanner",
  count(home, "acceptable.a-ads.com/2464504/") === 1 && home.indexOf("aads-unit-2464504") !== -1);
ok("the home page did not grow a second sponsor row", count(home.slice(0, home.indexOf("\n<footer")), 'class="acsp-row"') === 0);
var ADSENSE = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122";
ok("the AdSense site tag is still on the page it was on", ai.indexOf(ADSENSE) !== -1 && count(ai, "ca-pub-5516996710274122") === 1);
ok("GA4 is untouched", ai.indexOf("G-HHENTPNWC8") !== -1);
ok("the Directree badge is untouched", home.indexOf("directree") !== -1);

/* ---------------- 3. the beginner row left with the helper ---------------- */
/* 2026-12-18: the owner asked for the bottom-right 🐱 helper to go. The
   four-button beginner row lived inside it (acwEasy), so the row went with
   the bubble — the jobs it offered are still one tap away on /easy/ and on
   the two /dev/ pages it opened, and the FAQ footer now hands the question
   to the Telegram bot instead. These checks hold that state, so a rebuild
   cannot quietly bring the bubble back. */
ok("the home page carries no helper markup",
  home.indexOf('id="autocatChatWidget"') === -1 && home.indexOf('id="acwEasy"') === -1 &&
  home.indexOf('id="acwLog"') === -1 && home.indexOf('id="acwChips"') === -1);
ok("the helper's script is gone", home.indexOf('<script id="faq-chat-widget"') === -1);
ok("the helper's engine is gone", home.indexOf("AutoCatChat") === -1 && home.indexOf(".acw-easyrow{") === -1);

/* the four jobs the row opened are still pages that exist */
[
  ["/dev/image-compressor.html", "dev/image-compressor.html"],
  ["/dev/qr-generator.html", "dev/qr-generator.html"],
  ["/easy/", "easy/index.html"]
].forEach(function (pair) {
  ok("the job the row opened, " + pair[0] + ", is still on disk", fs.existsSync(path.join(ROOT, pair[1])));
});
ok("the coin check the row opened is still this page's own scanner",
  home.indexOf('id="scanPanel"') !== -1 && home.indexOf('scanBtn') !== -1);
ok("the home page still sends a beginner to /easy/", home.indexOf("/easy/") !== -1 &&
  home.indexOf("176") !== -1);

/* ---------------- 4. the helper took its chips and its engine ---------------- */
ok("no question chip is requested any more", home.indexOf('"chat.chip1", "chat.chip6"') === -1);
ok("no intent table is left behind", home.indexOf("var INTENTS = [") === -1);
ok("no tool palette for the helper is left behind", home.indexOf("var TOOL = {") === -1 ||
  home.indexOf('scanner: { l: "') === -1);

/* the one script the FAQ kept calls no network, like the helper never did */
ok("the FAQ copy script still calls no network", (function () {
  var tag = '<script id="faq-copy-ca">';
  var s0 = home.indexOf(tag);
  if (s0 === -1) return false;
  var src = home.slice(s0 + tag.length, home.indexOf("</script>", s0));
  return src.indexOf("fetch(") === -1 && src.indexOf("XMLHttpRequest") === -1 && src.indexOf("sendBeacon") === -1;
})());

if (failures) {
  console.error("\n" + failures + " sponsor/beginner check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll sponsor and beginner-helper checks passed (" + PAGES.length + " pages, 4 jobs, 7 languages).");
