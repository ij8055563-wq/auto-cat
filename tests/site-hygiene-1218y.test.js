#!/usr/bin/env node
/* =====================================================================
   Site hygiene — the 2026-12-19 (1218y) audit batch.

   What this file pins:

     1. The 320px overflow in the Telegram bot CTA (.tgb-row) is fixed
        once, in legal.css and in the 34 inline copies the /dev/ and
        /dev-tools/ pages carry: the row may shrink (flex: 0 1 auto),
        has min-width: 0 and max-width: 100%, so the five language hubs
        (ja, es, pt, de, fr), /dev/ and every other page that prints the
        block measure 0 px of horizontal scroll at a 320px viewport.
     2. beginner 136 #100 is complete: the three Hindi beginner guides
        (BMI, percentage, unit conversion) exist under /hi/guides/, are
        canonical, declare hreflang hi and x-default to themselves (no
        English twin), sit in sitemap.xml with the same alternates, and
        are linked from /hi/index.html and from the /hi/guides/ hub.
     3. The 18 /qa/ sample titles the batch-38 audit called declarative
        now end with a question mark and still fit the 75-character cap.
     4. contact.html names the one official contact address,
        hello@autocatsol.com (mailto), and no longer says there is no
        support address.
     5. terms.html carries the advertising and affiliate-link disclosure
        (A-ADS, the four rel="sponsored" desks) with no AdSense.

   Run:  node tests/site-hygiene-1218y.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var SITE = "https://autocatsol.com";
var failures = 0;
function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 240)));
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function count(hay, needle) { return hay.split(needle).length - 1; }

function walkHtml(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (e.name.charAt(0) === "." || e.name === "node_modules") return;
    var full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, out);
    else if (e.name.endsWith(".html")) out.push(full);
  });
  return out;
}
var pages = walkHtml(ROOT, []);

/* ---------- 1. the .tgb-row 320px fix ---------- */
var OLD_RULE = ".tgb-row{display:flex;flex-wrap:wrap;gap:8px;flex:0 0 auto;margin:0}";
var NEW_RULE = ".tgb-row{display:flex;flex-wrap:wrap;gap:8px;flex:0 1 auto;min-width:0;max-width:100%;margin:0}";
var css = read("legal.css");
ok("legal.css carries the shrinkable .tgb-row rule", css.indexOf(NEW_RULE) !== -1);
ok("legal.css no longer carries the old .tgb-row rule", css.indexOf(OLD_RULE) === -1);
var inlineCopies = 0, staleCopies = 0;
pages.forEach(function (f) {
  var html = fs.readFileSync(f, "utf8");
  if (html.indexOf(".tgb-row{") === -1) return;
  inlineCopies++;
  if (html.indexOf(OLD_RULE) !== -1 || html.indexOf(NEW_RULE) === -1) staleCopies++;
});
ok("the inline .tgb-row copies in /dev/ and /dev-tools/ take the same fix",
  inlineCopies >= 34 && staleCopies === 0, { inlineCopies: inlineCopies, staleCopies: staleCopies });

/* ---------- 2. the three Hindi beginner guides (136 #100) ---------- */
var HI3 = ["bmi-kaise-nikale", "percentage-kaise-nikale", "unit-convert-kaise-kare"];
var sm = read("sitemap.xml");
var hiRoot = read("hi/index.html");
var hiHub = read("hi/guides/index.html");
HI3.forEach(function (slug) {
  var rel = "hi/guides/" + slug + ".html";
  var exists = fs.existsSync(path.join(ROOT, rel));
  ok(rel + " exists", exists);
  if (!exists) return;
  var html = read(rel);
  var head = html.slice(0, html.indexOf("</head>") + 7);
  var url = SITE + "/hi/guides/" + slug;
  ok(rel + " declares Hindi", head.indexOf('<html lang="hi">') !== -1);
  ok(rel + " is self-canonical", head.indexOf('<link rel="canonical" href="' + url + '">') !== -1);
  ok(rel + " declares hreflang hi to itself",
    head.indexOf('<link rel="alternate" hreflang="hi" href="' + url + '">') !== -1);
  ok(rel + " names itself x-default and has no English twin",
    head.indexOf('<link rel="alternate" hreflang="x-default" href="' + url + '">') !== -1 &&
    head.indexOf('hreflang="en"') === -1);
  ok(rel + " is listed in sitemap.xml once", count(sm, "<loc>" + url + "</loc>") === 1);
  ok(rel + " carries its xhtml:link alternate in the sitemap",
    sm.indexOf('<xhtml:link rel="alternate" hreflang="hi" href="' + url + '"/>') !== -1 &&
    sm.indexOf('<xhtml:link rel="alternate" hreflang="x-default" href="' + url + '"/>') !== -1);
  ok("hi/index.html links /hi/guides/" + slug, hiRoot.indexOf('href="/hi/guides/' + slug + '"') !== -1);
  ok("the /hi/guides/ hub cards /hi/guides/" + slug, hiHub.indexOf('href="/hi/guides/' + slug + '"') !== -1);
});
ok("the /hi/guides/ hub lists eleven guides in its ItemList", /"numberOfItems": 11/.test(hiHub));

/* ---------- 3. the 18 /qa/ sample titles are questions ---------- */
var QA18 = ["javascript-structuredclone-vs-json-roundtrip", "javascript-array-at-negative-index",
  "uuid-v4-vs-v7-index-locality", "bash-kill-sigquit-background-ignored",
  "solana-mint-account-82-byte-layout", "git-reset-soft-mixed-hard-reflog",
  "execve-arg-max-single-argument-limit", "node-fetch-timeout-abortsignal",
  "json-stringify-undefined-nan-null", "solana-rent-2575-lamports-simd-0437",
  "sqlite-unique-null-multiple-rows", "solana-rpc-429-rate-limit-backoff",
  "linux-symlink-relative-target-resolution", "bash-empty-array-set-u-quoting",
  "curl-silent-vs-fail-flags", "shell-set-e-does-not-exit",
  "node-path-join-vs-resolve", "utf8-bom-excel-garbled-korean-csv"];
var notQuestion = [], tooLong = [];
QA18.forEach(function (slug) {
  var file = path.join(ROOT, "qa", slug + ".html");
  if (!fs.existsSync(file)) { notQuestion.push(slug + ":missing"); return; }
  var title = (fs.readFileSync(file, "utf8").match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  if (!/\?$/.test(title)) notQuestion.push(slug + ": " + title);
  if (title.length > 75) tooLong.push(slug + ":" + title.length);
});
ok("the 18 sampled /qa/ titles are question-form", notQuestion.length === 0, notQuestion);
ok("the 18 sampled /qa/ titles still fit 75 characters", tooLong.length === 0, tooLong);

/* ---------- 4. contact.html names the contact address ---------- */
var contact = read("contact.html");
ok("contact.html carries hello@autocatsol.com", contact.indexOf("hello@autocatsol.com") !== -1);
ok("contact.html links it with mailto:", contact.indexOf('href="mailto:hello@autocatsol.com"') !== -1);
ok("contact.html no longer claims there is no support address",
  contact.indexOf("no support address") === -1);
ok("contact.html still names the three public channels",
  contact.indexOf("https://x.com/autocat_ai") !== -1 &&
  contact.indexOf("https://github.com/ij8055563-wq/auto-cat/issues") !== -1 &&
  contact.indexOf("https://t.me/autocat_sol") !== -1);

/* ---------- 5. terms.html carries the ads / affiliate disclosure ---------- */
var terms = read("terms.html");
ok("terms.html has an advertising and affiliate disclosure section",
  /advertising and affiliate links/i.test(terms));
ok("the disclosure names A-ADS and no Google AdSense", /A-ADS/.test(terms) && !/AdSense/.test(terms));
ok("the disclosure names the sponsored desk marking", /rel="sponsored"/.test(terms));
ok("the disclosure says ads do not change a score", /never change what a scan, score/i.test(terms));
ok("terms.html names the contact address", terms.indexOf("hello@autocatsol.com") !== -1);

console.log("\n" + (failures ? failures + " FAILED" : "All 1218y site-hygiene checks passed."));
process.exit(failures ? 1 : 0);
