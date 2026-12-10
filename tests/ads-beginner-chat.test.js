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
     3. THE BEGINNER'S FIRST TAP. The floating helper carries a four-button
        row above its question chips — smaller photo, Wi-Fi QR, three-second
        coin check, the twelve easy tools — each a real button with a 44px
        target, each answer one plain sentence in all seven languages, and
        each answer opening the page that does the job. The destinations are
        files that exist; a test asks the widget itself, booted headless.
     4. THE CHIPS STILL WORK. The six question chips and the keyword engine are
        unchanged, and the helper still calls no network.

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
  var beg = count(h, "<!-- BEGIN AADS AD UNIT 2464504 -->");
  var end = count(h, "<!-- END AADS AD UNIT 2464504 -->");
  var other = count(h, "2464501");
  var network = /doubleclick|amazon-adsystem|media\.net|taboola|outbrain/i.test(h);
  if (!(row > 0 && foot > row && frame === 1 && beg === 1 && end === 1 && other === 0 && !network)) {
    badRows.push({ rel: rel, row: row, foot: foot, frame: frame, beg: beg, end: end, other: other, network: network });
  }
});
ok("one A-ADS row, copied from the home page, sits above every named footer", badRows.length === 0, badRows.slice(0, 3));

var ai = read("ai.html");
ok("the /ai.html row sits after the page's own content, below the CTA",
  ai.indexOf("</main>") < ai.indexOf('<section class="acsp-row"') &&
  ai.indexOf('<section class="acsp-row"') < ai.indexOf("\n<footer>\n"));
ok("the row is a labelled section, not a hidden slot",
  count(ai, 'aria-label="Advertisement"') >= 1 && ai.indexOf('class="acsp-row" hidden') === -1 &&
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

/* ---------------- 3. the beginner row ---------------- */
ok("the helper carries the beginner row above its chips",
  home.indexOf('id="acwEasy"') !== -1 &&
  home.indexOf('id="acwLog"') < home.indexOf('id="acwEasy"') &&
  home.indexOf('id="acwEasy"') < home.indexOf('id="acwChips"'));
ok("the row is a labelled group", /class="acw-easyrow" id="acwEasy" role="group"/.test(home));
ok("each button is a 44px target", /\.acw-easy\{[^}]*min-height:44px/.test(home));
ok("two columns so four buttons fit a phone", /\.acw-easyrow\{[^}]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/.test(home));
ok("the four jobs are wired to the page's own helper",
  /var EASY = \[[\s\S]{0,600}"chat\.ez1"[\s\S]{0,600}"chat\.ez4"/.test(home) &&
  home.indexOf('ca: CA, easy: EASY };') !== -1);

/* the destinations exist and are the ones the brief names */
[
  ["/dev/image-compressor.html", "dev/image-compressor.html"],
  ["/dev/qr-generator.html", "dev/qr-generator.html"],
  ["/easy/", "easy/index.html"]
].forEach(function (pair) {
  ok("the answer opens " + pair[0] + " and that page exists",
    home.indexOf('go: "' + pair[0] + '"') !== -1 && fs.existsSync(path.join(ROOT, pair[1])));
});
ok("the coin answer opens this page's own scanner", home.indexOf('go: "#scanPanel"') !== -1 && home.indexOf('id="scanPanel"') !== -1);

/* every new string is in the inline English table and six packs */
var denMatch = home.match(/var DEN = \{([\s\S]*?)\n  \};/);
var DEN = denMatch ? new Function("return {" + denMatch[1] + "};")() : {};
var KEYS = ["chat.ezT", "chat.ez1", "chat.eza1", "chat.ezl1", "chat.ez2", "chat.eza2", "chat.ezl2",
  "chat.ez3", "chat.eza3", "chat.ezl3", "chat.ez4", "chat.eza4", "chat.ezl4"];
var missingEn = KEYS.filter(function (k) { return typeof DEN[k] !== "string" || !DEN[k].trim(); });
ok("all thirteen beginner strings are written in English", missingEn.length === 0, missingEn);

var missing = [];
LANGS.forEach(function (code) {
  var pack = JSON.parse(read("i18n/" + code + ".json"));
  KEYS.forEach(function (k) {
    if (typeof pack.D[k] !== "string" || !pack.D[k].trim()) missing.push(code + ":" + k);
  });
  if (code === "ko") {
    ok("Korean says what the brief said", pack.D["chat.ez1"].indexOf("사진") !== -1 &&
      pack.D["chat.ez2"].indexOf("와이파이") !== -1 && pack.D["chat.ez3"].indexOf("가짜 코인") !== -1 &&
      pack.D["chat.ez4"].indexOf("12") !== -1);
  }
});
ok("every beginner string is translated in all six packs", missing.length === 0, missing.slice(0, 6));

/* the six question chips are still there */
ok("the question chips still build six buttons", /var keys = \["chat\.chip1", "chat\.chip6", "chat\.chip2", "chat\.chip5", "chat\.chip3", "chat\.chip4"\]/.test(home));
ok("the helper still calls no network", (function () {
  var tag = '<script id="faq-chat-widget">';
  var s0 = home.indexOf(tag) + tag.length;
  var src = home.slice(s0, home.indexOf("</script>", s0));
  return src.indexOf("fetch(") === -1 && src.indexOf("XMLHttpRequest") === -1 && src.indexOf("sendBeacon") === -1;
})());

/* ---------------- 4. the widget, booted headless ---------------- */
var tag = '<script id="faq-chat-widget">';
var s0 = home.indexOf(tag) + tag.length;
var engineSrc = home.slice(s0, home.indexOf("</script>", s0));
var stubEl = function () {
  return { style: {}, className: "", textContent: "", innerHTML: "", hidden: false,
    setAttribute: function () {}, appendChild: function () {}, addEventListener: function () {},
    classList: { add: function () {}, remove: function () {} } };
};
var win = { open: function () {} };
var doc = {
  readyState: "complete",
  addEventListener: function () {},
  getElementById: function () { return null; },
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; },
  createElement: stubEl,
  body: { appendChild: function () {}, removeChild: function () {} }
};
var booted = true;
try { new Function("window", "document", "navigator", engineSrc)(win, doc, { clipboard: null }); }
catch (e) { booted = false; ok("the helper still boots without a DOM", false, e.message); }
if (booted) ok("the helper still boots without a DOM", true);

var Chat = win.AutoCatChat;
ok("the matcher survives the new row", !!Chat && typeof Chat.ask === "function");
var EASY = Chat && Chat.easy;
ok("the widget itself holds four beginner jobs", !!EASY && EASY.length === 4, EASY && EASY.length);
if (EASY) {
  var shaped = EASY.every(function (e) {
    return typeof e.k === "string" && typeof e.a === "string" && typeof e.l === "string" &&
      typeof e.go === "string" && e.go.length > 1;
  });
  ok("each job carries a label, an answer, a link label and a destination", shaped, EASY);
  ok("each answer names a key the tables carry",
    EASY.every(function (e) { return typeof DEN[e.a] === "string" && typeof DEN[e.l] === "string"; }));
}
ok("the keyword engine still answers the old questions", (function () {
  if (!Chat) return false;
  return Chat.ask("rug").a === "chat.a.safe" && Chat.ask("fee").a === "chat.a.fee" && Chat.ask("zzzqqq").kind === "nomatch";
})());

/* no answer the beginner row shows contains a bare URL (the button does the
   opening, so a link pasted into the sentence would only be read, not tapped) */
ok("the answers are sentences, not pasted URLs",
  KEYS.filter(function (k) { return /eza/.test(k); }).every(function (k) {
    var s = DEN[k];
    return s && !/https?:\/\//.test(s) && s.length >= 25;
  }));

if (failures) {
  console.error("\n" + failures + " sponsor/beginner check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll sponsor and beginner-helper checks passed (" + PAGES.length + " pages, 4 jobs, 7 languages).");
