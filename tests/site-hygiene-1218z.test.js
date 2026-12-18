#!/usr/bin/env node
/* =====================================================================
   Site hygiene — the 2026-12-19 (1218z) audit batch.

   What this file pins:

     1. Phone first screen (beginner 136 #034 / #119). On a 375x667 phone
        the first field of the four representative tools and the quick-try
        pill of /easy/ sat below the fold. Each of the four /dev/ pages
        and /easy/ now carries a "phone first screen (2026-12-19, 1218z)"
        block that lives inside @media (max-width:640px) only - the top
        spacing, the intro paragraph (clamped to two lines) and the four
        feature chips slim down, and /easy/'s bot door and instant-try bar
        compact. Desktop layout is unchanged because every rule is under
        the 640px media query.
     2. The 30 tool screenshots (beginner 136 #028): each of the 30 /dev/
        pages carries one 375x812 WebP screenshot in img/shot/<slug>-1.webp,
        inside <figure class="shot"> below the tool and above the how-to
        heading, with its English beginner-search alt from the 1218 shot
        manifest (drafts/beginner-136-shots-1219/manifest.json).

   Run:  node tests/site-hygiene-1218z.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var failures = 0;
function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 240)));
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function count(hay, needle) { return hay.split(needle).length - 1; }
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}

/* ---------- 1. phone first screen, inside @media (max-width:640px) only ---------- */
var MARK = "/* ---------- phone first screen (2026-12-19, 1218z) ----------";
function blockOf(html) {
  var i = html.indexOf(MARK);
  if (i === -1) return "";
  var j = html.indexOf("</style>", i);
  return j === -1 ? "" : html.slice(i, j);
}

var DEV4 = ["image-compressor", "qr-generator", "word-counter", "password-generator"];
DEV4.forEach(function (slug) {
  var html = read("dev/" + slug + ".html");
  var b = blockOf(html);
  ok("dev/" + slug + " carries the 1218z phone first-screen block", b.length > 0);
  ok("dev/" + slug + " keeps the block inside @media (max-width:640px)",
    b.indexOf("@media (max-width:640px){") !== -1);
  ok("dev/" + slug + " slims the intro paragraph to two lines on a phone",
    b.indexOf(".lg-lede{font-size:13px;line-height:1.5;margin:0 0 6px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}") !== -1);
  ok("dev/" + slug + " compacts the four feature chips on a phone",
    b.indexOf(".chips{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:6px 0}") !== -1 &&
    b.indexOf(".chip{padding:5px 8px;font-size:10.5px;line-height:1.35;border-radius:9px}") !== -1);
  ok("dev/" + slug + " tightens the top spacing and the h1 on a phone",
    b.indexOf(".crumbs{font-size:10.5px;margin:0 0 4px}") !== -1 &&
    b.indexOf("h1{font-size:24px;line-height:1.15;margin:0 0 4px}") !== -1 &&
    b.indexOf(".tool{padding:8px;border-radius:16px;margin:4px 0 10px}") !== -1);
  ok("dev/" + slug + " clamps the lede only inside the 1218z block",
    count(html, "-webkit-line-clamp:2") === 1);
});
var wc = read("dev/word-counter.html");
ok("word-counter fits its textarea on the 375x667 first screen",
  blockOf(wc).indexOf(".tool .prosearea{min-height:140px}") !== -1);
ok("word-counter keeps its Korean guide compact on a phone",
  blockOf(wc).indexOf(".ko-guide summary{font-size:11.5px;line-height:1.4}") !== -1);

var easy = read("easy/index.html");
var eb = blockOf(easy);
ok("easy/index.html carries the 1218z phone first-screen block",
  eb.length > 0 && eb.indexOf("@media (max-width:640px){") !== -1);
[
  ".tgtop-go{min-height:46px;padding:9px 14px;font-size:15px;border-radius:12px}",
  ".qt-go{min-height:46px;gap:0;padding:6px 12px}",
  ".qt-links{gap:4px 6px;margin:5px 0 0;font-size:11px}",
  ".lg-eyebrow{font-size:9.5px;letter-spacing:.06em;margin:0 0 4px;white-space:nowrap}",
  ".langbar span{font-size:10.5px;line-height:1.35}"
].forEach(function (rule) {
  ok("easy/index.html compacts " + rule.slice(0, rule.indexOf("{")).trim(), eb.indexOf(rule) !== -1);
});
ok("easy keeps its 44px touch-target pill rule",
  /\.qt-links a\{display:inline-flex;align-items:center;min-height:44px;padding:0 12px\}/.test(easy));

/* ---------- 2. the 30 tool screenshots and their English alt (136 #028) ---------- */
var SHOTS = [
  { slug: "percentage-calculator", alt: "Percentage calculator screen — 10% of 100,000 = 10,000" },
  { slug: "unit-converter", alt: "Unit converter screen — 170 cm to feet = 5 ft 6.9 in" },
  { slug: "bmi-calorie-calculator", alt: "BMI calculator screen — 175 cm, 80 kg = BMI 26.1" },
  { slug: "loan-calculator", alt: "Loan calculator screen — 30,000,000 KRW at 5% for 5 years = 566,137 KRW a month" },
  { slug: "date-calculator", alt: "Date calculator screen — Dec 18 2026 to Jan 1 2027 = 14 days" },
  { slug: "compound-interest-calculator", alt: "Compound interest screen — 10,000,000 KRW, 500,000 a month, 5%, 10 years" },
  { slug: "tip-split-calculator", alt: "Tip and bill split screen — 87,000 KRW, 4 people, 15% tip, divided per person" },
  { slug: "pomodoro-timer", alt: "Pomodoro timer screen — 25 minute focus, 5 minute break, task list" },
  { slug: "qr-generator", alt: "QR code generator screen — link turned into a QR code with PNG and SVG download" },
  { slug: "image-compressor", alt: "Image compressor screen — JPG 2 MB shrunk to 500 KB, before and after size" },
  { slug: "word-counter", alt: "Word counter screen — 500 characters counted with words and reading time" },
  { slug: "password-generator", alt: "Password generator screen — 16 character random password with entropy in bits" },
  { slug: "timezone-converter", alt: "Time zone converter screen — 09:00 KST to New York time with UTC offset" },
  { slug: "timestamp-converter", alt: "Unix timestamp converter screen — 1796795836 to a local date and back" },
  { slug: "json-formatter", alt: "JSON formatter screen — {\"hello\":\"world\"} formatted, validated and minified" },
  { slug: "jwt-decoder", alt: "JWT decoder screen — header, payload and exp date shown in UTC" },
  { slug: "regex-tester", alt: "Regex tester screen — (?<year>\\d{4})-\\d{2}-\\d{2} matches 2026-12-18" },
  { slug: "cron-parser", alt: "Cron expression parser screen — */5 * * * * explained as every 5 minutes, next 10 runs" },
  { slug: "pdf-merge", alt: "PDF merge screen — pages 1-3, 5, 8-10 joined in the browser, no upload" },
  { slug: "csv-json-converter", alt: "CSV to JSON screen — name,city rows (Ada,London / Jun,Seoul) converted with a table preview" },
  { slug: "diff-checker", alt: "Diff checker screen — 3,000 won shipping changed to 3,500 won, line highlighted" },
  { slug: "base64-url", alt: "Base64 encoder screen — Korean text encoded and decoded back to UTF-8" },
  { slug: "sql-formatter", alt: "SQL formatter screen — SELECT id, name FROM users WHERE id=1 laid out clause by clause" },
  { slug: "markdown-preview", alt: "Markdown preview screen — \"# 오늘 할 일\" typed left, rendered HTML right" },
  { slug: "uuid-hash", alt: "UUID and hash screen — 5 UUID v4/v7 values generated and \"hello\" hashed" },
  { slug: "color-converter", alt: "Color converter screen — #2563eb to RGB and HSL with WCAG contrast verdict" },
  { slug: "priority-fee", alt: "Solana priority fee screen — CU 200,000 at 10,000 microlamports, one signature, cost in USD" },
  { slug: "slippage-calculator", alt: "Slippage calculator screen — a $10,000 sell into a $1,000,000 pool shows price impact" },
  { slug: "fdv-calculator", alt: "FDV calculator screen — $0.01 price, 100M float and 1B total supply, dilution shown" },
  { slug: "utm-builder", alt: "UTM builder screen — autocatsol.com with source google, medium cpc, campaign launch_1218, QR code ready" }
];
ok("the shot list is 30 pages", SHOTS.length === 30, SHOTS.length);
ok("no two shots share an alt", new Set(SHOTS.map(function (s) { return s.alt; })).size === SHOTS.length);
ok("every alt is 30-120 characters", SHOTS.every(function (s) { return s.alt.length >= 30 && s.alt.length <= 120; }),
  SHOTS.filter(function (s) { return s.alt.length < 30 || s.alt.length > 120; }).map(function (s) { return s.slug; }));

SHOTS.forEach(function (s) {
  var rel = "img/shot/" + s.slug + "-1.webp";
  var full = path.join(ROOT, rel);
  var exists = fs.existsSync(full);
  ok(rel + " exists", exists);
  if (exists) {
    var buf = fs.readFileSync(full);
    ok(rel + " is a real WebP",
      buf.length > 16 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP");
    ok(rel + " stays under 120 KB", buf.length < 120 * 1024, buf.length);
  }
  var html = read("dev/" + s.slug + ".html");
  var want = '<img src="/img/shot/' + s.slug + '-1.webp" width="375" height="812" alt="' + esc(s.alt) +
    '" loading="lazy" decoding="async">';
  ok("dev/" + s.slug + " shows its screenshot with the beginner alt", html.indexOf(want) !== -1);
  var fig = html.indexOf('<figure class="shot">');
  ok("dev/" + s.slug + " puts the screenshot below the tool and above the how-to",
    fig !== -1 && fig > html.indexOf('<section class="tool"') && fig < html.indexOf('<h2 id="how"'));
  ok("dev/" + s.slug + " styles the shot figure",
    html.indexOf(".shot{margin:18px 0 8px;max-width:375px}") !== -1 &&
    html.indexOf(".shot img{display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:16px;background:#07040f}") !== -1);
});

var devFiles = fs.readdirSync(path.join(ROOT, "dev")).filter(function (f) { return f.endsWith(".html"); });
var withShot = devFiles.filter(function (f) { return read("dev/" + f).indexOf("/img/shot/") !== -1; });
ok("exactly the 30 /dev/ pages carry a screenshot", withShot.length === 30, withShot.length);
ok("every shot image is referenced by exactly one page",
  count(devFiles.map(function (f) { return read("dev/" + f); }).join("\n"), "/img/shot/") === 30);

console.log("\n" + (failures ? failures + " FAILED" : "All 1218z site-hygiene checks passed."));
process.exit(failures ? 1 : 0);
