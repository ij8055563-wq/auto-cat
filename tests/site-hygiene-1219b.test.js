#!/usr/bin/env node
/* =====================================================================
   Site hygiene — the 2026-12-19 (1219b) batch.

   Two things ship in 1219b:

     1. The Telegram news channel https://t.me/autocat_sol_news gets its
        address in the places a visitor actually reads: the home hero CTA,
        the community row and paragraph, the FAQ "official channels"
        answer (visible HTML, JSON-LD, the inline EN dictionary and the six
        i18n packs), the about/contact tables and Organization sameAs, the
        whitepaper official-links list, the privacy/terms contact lines,
        the /easy/ Telegram door and llms.txt. Every page that already
        carried the footer link keeps it (the three deliberate exceptions
        stay: ai.html, embed.html, search/index.html).

     2. While the Google AdSense review runs, every A-ADS placement
        (units 2464501 and 2464504, ad.a-ads.com / acceptable.a-ads.com)
        is wrapped in one `<!-- aads-adsense-review-temp-hidden ... -->`
        comment: no iframe is fetched and no sponsor box is painted. The
        inner BEGIN/END comment markers became plain lines so the outer
        comment cannot close early. The six builders print the same hidden
        form, so a rebuild does not bring the ads back.

   Run:  node tests/site-hygiene-1219b.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var NEWS_URL = "https://t.me/autocat_sol_news";
var MARK = "aads-adsense-review-temp-hidden";
var failures = 0;
var checks = 0;
function ok(label, cond, detail) {
  checks += 1;
  if (!cond) failures += 1;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 300)));
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function stripComments(html) { return String(html).replace(/<!--[\s\S]*?-->/g, ""); }
function count(hay, needle) { return hay.split(needle).length - 1; }

var SKIP = { ".git": 1, node_modules: 1, tests: 1, tools: 1 };
function walk(dir, rel, ext, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (SKIP[e.name]) return;
    var full = path.join(dir, e.name);
    var r = rel ? rel + "/" + e.name : e.name;
    if (e.isDirectory()) walk(full, r, ext, out);
    else if (e.name.slice(-ext.length) === ext) out.push(r);
  });
  return out;
}

/* ---------- 1. the news channel address reaches the reader ---------- */
var home = read("index.html");

ok("home hero CTA carries the news channel address beside the bot button",
  home.indexOf('href="' + NEWS_URL + '" target="_blank" rel="noopener noreferrer" title="AutoCat news channel on Telegram') !== -1 &&
  /hero-cta[\s\S]*?autocat_sol_ai_bot\?start=web_home[\s\S]*?href="https:\/\/t\.me\/autocat_sol_news"[\s\S]*?@autocat_sol_news/.test(home));

ok("home community paragraph names @autocat_sol_news",
  home.indexOf("the channel <b>@autocat_sol_news</b> carries the announcements") !== -1);

ok("home community button label carries @autocat_sol_news",
  /class="btn btn-ghost social-btn" href="https:\/\/t\.me\/autocat_sol_news"[^>]*>\s*<svg[\s\S]*?<\/svg>\s*Follow @autocat_sol_news — news channel/.test(home));

var faqVisible = (home.match(/<div class="fc-a" data-i18n-key="faq\.a5">[\s\S]*?<\/div>/) || [""])[0];
ok("FAQ visible answer lists the news channel",
  faqVisible.indexOf("the news channel <b>@autocat_sol_news</b>") !== -1, faqVisible.slice(0, 160));
ok("FAQ JSON-LD answer lists the news channel",
  home.indexOf("the news channel @autocat_sol_news and the bot @autocat_sol_ai_bot") !== -1);
ok("FAQ inline English dictionary string lists the news channel",
  count(home, "the news channel <b>@autocat_sol_news</b> and the bot <b>@autocat_sol_ai_bot</b>") === 2);

["ko", "ja", "zh", "es", "vi", "id"].forEach(function (code) {
  var pack = JSON.parse(read("i18n/" + code + ".json"));
  ok("i18n " + code + " faq.a5 names @autocat_sol_news",
    typeof pack.D["faq.a5"] === "string" && pack.D["faq.a5"].indexOf("<b>@autocat_sol_news</b>") !== -1);
});

var about = read("about.html");
ok("about.html Organization sameAs lists the news channel",
  /"sameAs": \[\s*"https:\/\/x\.com\/autocat_ai",\s*"https:\/\/t\.me\/autocat_sol",\s*"https:\/\/t\.me\/autocat_sol_news"\s*\]/.test(about));
ok("about.html contact table prints the news channel address t.me/autocat_sol_news",
  about.indexOf("Telegram news channel — <a href=\"" + NEWS_URL + "\" rel=\"noopener\">t.me/autocat_sol_news</a>") !== -1);

var contact = read("contact.html");
ok("contact.html Organization sameAs lists the news channel",
  /"sameAs": \[\s*"https:\/\/x\.com\/autocat_ai",\s*"https:\/\/t\.me\/autocat_sol",\s*"https:\/\/t\.me\/autocat_sol_news"\s*\]/.test(contact));
ok("contact.html channel table prints the news channel address t.me/autocat_sol_news",
  contact.indexOf("<a href=\"" + NEWS_URL + "\" rel=\"noopener\">t.me/autocat_sol_news</a>") !== -1);

ok("whitepaper.html official links list the news channel @autocat_sol_news",
  read("whitepaper.html").indexOf("Telegram news <span>@autocat_sol_news</span>") !== -1);

ok("privacy.html contact line names t.me/autocat_sol_news",
  read("privacy.html").indexOf("News channel — t.me/autocat_sol_news") !== -1);
ok("terms.html contact line names t.me/autocat_sol_news",
  read("terms.html").indexOf("News channel — t.me/autocat_sol_news") !== -1);

var easy = read("easy/index.html");
ok("/easy/ Telegram door carries the news channel with @autocat_sol_news",
  /<a class="tgdoor-go" href="https:\/\/t\.me\/autocat_sol_news" target="_blank" rel="noopener noreferrer">[\s\S]*?<em>@autocat_sol_news<\/em>/.test(easy));
ok("/easy/ keeps the bot door above the news door",
  easy.indexOf("@autocat_sol_ai_bot</em>") !== -1 && easy.indexOf("@autocat_sol_ai_bot</em>") < easy.indexOf("<em>@autocat_sol_news</em>"));

var llms = read("llms.txt");
ok("llms.txt names the news channel url",
  count(llms, NEWS_URL) >= 2);
ok("llms.txt still keeps its gzip budget",
  require("zlib").gzipSync(llms, { level: 9 }).length < 8192,
  require("zlib").gzipSync(llms, { level: 9 }).length);

var pages = walk(ROOT, "", ".html", []);
var noNews = [];
pages.forEach(function (rel) {
  if (rel === "ai.html" || rel === "embed.html" || rel === "search/index.html" ||
      rel === "startupranking1372381722193010.html") return; /* the 1219d verification token */
  if (read(rel).indexOf(NEWS_URL) === -1) noNews.push(rel);
});
ok("every served page except the three deliberate exceptions carries the news channel link (" + pages.length + " scanned)",
  noNews.length === 0, noNews.slice(0, 10));

/* ---------- 2. A-ADS is wrapped in the temp-hidden comment ---------- */
var ACTIVE = [/<iframe[^>]*a-ads/i, /data-aa=/, /data-sponsor="aads-/, /id="aads-unit-/, /class="acsp-row"/,
  /class="sp-ad"/, /class="ad-scan"/, /acceptable\.a-ads\.com/, /ad\.a-ads\.com/];
var leaked = [], unbalanced = [], unmarked = [], markers = 0;
pages.forEach(function (rel) {
  var t = read(rel);
  var vis = stripComments(t);
  markers += count(t, MARK);
  ACTIVE.forEach(function (re) {
    if (re.test(vis)) leaked.push(rel + ":" + re.source);
  });
  if (count(t, "<!--") !== count(t, "-->")) unbalanced.push(rel);
  if (t.indexOf("data-aa=") !== -1) {
    var at = t.indexOf("data-aa=");
    if (t.lastIndexOf("<!-- " + MARK, at) === -1) unmarked.push(rel);
  }
});
ok("no served page has an active A-ADS iframe or sponsor box outside comments (" + pages.length + " pages)",
  leaked.length === 0, leaked.slice(0, 10));
ok("every served page keeps balanced HTML comment markers",
  unbalanced.length === 0, unbalanced.slice(0, 10));
ok("every page that still holds an A-ADS unit wraps it in the " + MARK + " comment",
  unmarked.length === 0, unmarked.slice(0, 10));
ok("the temp-hidden marker appears on 1215 pages (1212 sponsor rows + 2 home units + cli)", markers === 1215, markers);

var indexVis = stripComments(home);
ok("home page paints no A-ADS box or iframe (both units hidden)",
  indexVis.indexOf("aads-unit-2464501") === -1 &&
  indexVis.indexOf("aads-unit-2464504") === -1 &&
  indexVis.indexOf("data-aa=") === -1 &&
  indexVis.indexOf('id="adScan"') === -1);

ok("A-ADS unit 2464501 and 2464504 are preserved inside the hidden comment for restore",
  home.indexOf("data-aa='2464501'") !== -1 && home.indexOf("data-aa='2464504'") !== -1 &&
  home.indexOf("BEGIN AADS AD UNIT 2464501") !== -1 && home.indexOf("END AADS AD UNIT 2464504") !== -1);

var BUILDERS = ["build-alternatives-pages.js", "build-cheatsheets-pages.js", "build-compare-pages.js",
  "build-errors-pages.js", "build-guides-pages.js", "build-qa-pages.js"];
BUILDERS.forEach(function (b) {
  var src = read("tools/" + b);
  ok("tools/" + b + " prints the A-ADS sponsor row wrapped in the temp-hidden comment",
    src.indexOf("<!-- " + MARK) !== -1 && src.indexOf("<!-- BEGIN AADS AD UNIT") === -1);
});

var llmsFull = ["llms-full.txt", "llms-full-2.txt", "llms-full-3.txt", "llms-full-4.txt"]
  .map(read).join("\n");
ok("llms-full carries no A-ADS iframe url or data-aa attribute",
  llmsFull.indexOf("acceptable.a-ads.com") === -1 && llmsFull.indexOf("data-aa=") === -1);

if (failures) {
  console.error("\n" + failures + " of " + checks + " 1219b checks failed.");
  process.exit(1);
}
console.log("\nAll 1219b site-hygiene checks passed (" + checks + " checks).");
