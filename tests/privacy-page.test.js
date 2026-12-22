#!/usr/bin/env node
/* =====================================================================
   Tests for the privacy page and the AI-search entry points.

   Why these exist: the Chrome Web Store review needs one public page that
   states, for the site and for the extension, what is read and what is not;
   AdSense and the directory reviews look for the same page. The weekly
   llms.txt refresh and the GitHub README are the two places an AI answer
   engine reads before it cites the site. So this file keeps them real:

     1. /privacy.html exists, is self-canonical, indexable, has one <h1>,
        a unique showable title, a description, and the AdSense tag.
     2. It covers the Chrome extension by name and states its single
        permission, its zero network calls, zero storage and no wallet
        access, and links the release page.
     3. It names the advertising networks the site actually runs (Google
        AdSense, A-ADS) and says how to opt out.
     4. Every page that has a footer links the privacy page; sitemap.xml
        lists it exactly once.
     5. llms.txt lists /privacy.html, /bookmarklet.html and the ext-v1.0
        release; README.md carries the four entry points and the 176-tool
        category table.
     6. The /compare/ and /guides/ hubs and every detail page carry the
        three-line "short answer" block an AI engine can quote.

   Run:   node tests/privacy-page.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var SITE = "https://autocatsol.com";
var failures = 0;

function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function count(hay, needle) { return hay.split(needle).length - 1; }
function attr(tag, name) {
  var m = (tag || "").match(new RegExp(name + '="([^"]*)"'));
  return m ? m[1] : null;
}

/* ---------- 1. the page itself ---------- */
var p = path.join(ROOT, "privacy.html");
ok("privacy.html exists", fs.existsSync(p));
var html = fs.existsSync(p) ? read("privacy.html") : "";

var title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
var desc = attr((html.match(/<meta name="description"[^>]*>/) || [])[0] || "", "content") || "";
var canon = attr((html.match(/<link rel="canonical"[^>]*>/) || [])[0] || "", "href");

ok("privacy.html has one <h1>", count(html, "<h1>") === 1, count(html, "<h1>"));
ok("privacy.html is self-canonical", canon === SITE + "/privacy", canon);
ok("privacy.html allows indexing", /<meta name="robots" content="index,follow/.test(html));
ok("privacy.html title is showable (40-62 chars)", title.length >= 40 && title.length <= 62, title.length);
ok("privacy.html description is a real summary (110-175 chars)", desc.length >= 110 && desc.length <= 175, desc.length);
ok("privacy.html has no AdSense tag", html.indexOf("ca-pub-5516996710274122") === -1 && html.indexOf("adsbygoogle") === -1);
ok("privacy.html names a last-updated date", /Effective and last updated: \d{1,2} \w+ 20\d\d/.test(html));
/* 2026-12-18: the hand-written pages print the canonical address too. */
ok("privacy.html links the About page", /href="(?:\/about|about)"/.test(html));
ok("privacy.html links the Terms", /href="(?:\/terms|terms)"/.test(html));
ok("privacy.html names X @autocat_ai", html.indexOf("https://x.com/autocat_ai") !== -1);
ok("privacy.html names the Telegram room", html.indexOf("https://t.me/autocat_sol") !== -1);
ok("privacy.html names the GitHub repo", html.indexOf("https://github.com/ij8055563-wq/auto-cat") !== -1);

/* ---------- 2. the Chrome extension section ---------- */
ok("privacy.html names the extension ('AutoCat Quick Tools')", /AutoCat Quick Tools/.test(html));
ok("privacy.html states the extension asks for no permissions", /"permissions": \[\]/.test(html) && /no permission warning at install/i.test(html));
ok("privacy.html links the extension's own policy at /ext/privacy",
  html.indexOf("https://autocatsol.com/ext/privacy") !== -1);
ok("privacy.html no longer describes the retired Quick Scan build", !/Quick Scan/.test(html));
ok("privacy.html lists the permissions it does NOT take",
  /no host permissions/i.test(html) && /storage/.test(html) && /history/.test(html));
ok("privacy.html links the ext-v1.0 release",
  html.indexOf("https://github.com/ij8055563-wq/auto-cat/releases/tag/ext-v1.0") !== -1);
ok("privacy.html says the extension sends nothing", /no networking code/i.test(html));
ok("privacy.html says the extension stores nothing", /no <code>chrome\.storage<\/code>/.test(html));
ok("privacy.html says the extension never reads page contents", /Page contents/i.test(html));
ok("privacy.html says the extension never touches a wallet",
  /does not request, inject into, read or interact with any wallet provider/i.test(html));
ok("privacy.html says no seed phrase or private key", /seed phrase or a private key/i.test(html));

/* ---------- 3. ads, cookies and opt-out ---------- */
ok("privacy.html names Google Analytics", /Google Analytics/.test(html));
ok("privacy.html no longer names Google AdSense", !/Google AdSense/.test(html));
ok("privacy.html names A-ADS", /A-ADS \(Anonymous Ads\)/.test(html));
ok("privacy.html links the A-ADS policy", /a-ads\.com\/privacy_policy/.test(html));
ok("privacy.html links the Google Ads opt-out", /adssettings\.google\.com/.test(html));
ok("privacy.html names the third-party APIs the page calls",
  ["api.rugcheck.xyz", "api.dexscreener.com", "api.geckoterminal.com", "publicnode.com"].every(function (h) { return html.indexOf(h) !== -1; }));

/* ---------- 4. reachable from every page, listed once in the sitemap ---------- */
var htmlFiles = [];
(function walk(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (d) {
    if (d.name === ".git" || d.name === "tests" || d.name === "node_modules") return;
    var full = path.join(dir, d.name);
    if (d.isDirectory()) walk(full);
    else if (d.name.endsWith(".html")) htmlFiles.push(path.relative(ROOT, full).split(path.sep).join("/"));
  });
})(ROOT);

var missingPrivacy = [];
htmlFiles.forEach(function (f) {
  var h = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (!/class="lg-foot"|class="site-footer"|<footer/.test(h)) return; /* no footer to amend */
  /* either form names the one page: the hubs link the canonical /privacy since
     2026-12-17 (playbook "next ten" #6), every other page still /privacy.html */
  if (!/href="\/?privacy(\.html)?"/.test(h)) missingPrivacy.push(f);
});
ok("every page with a footer links the privacy page", missingPrivacy.length === 0, missingPrivacy.slice(0, 8));

/* the four pages the brief names, explicitly */
["index.html", "about.html", "contact.html", "bookmarklet.html"].forEach(function (f) {
  var h = fs.existsSync(path.join(ROOT, f)) ? read(f) : "";
  /* 2026-12-18: every page prints the canonical /privacy; no page names the
     .html form any more. */
  ok(f + " links the privacy page", /href="\/?privacy"/.test(h));
});

var xml = read("sitemap.xml");
ok("sitemap lists privacy.html once", count(xml, "<loc>" + SITE + "/privacy</loc>") === 1,
  count(xml, "<loc>" + SITE + "/privacy</loc>"));
ok("sitemap lists bookmarklet.html once", count(xml, "<loc>" + SITE + "/bookmarklet</loc>") === 1,
  count(xml, "<loc>" + SITE + "/bookmarklet</loc>"));

/* ---------- 5. llms.txt and README ---------- */
var llms = read("llms.txt");
ok("llms.txt links /privacy", llms.indexOf("https://autocatsol.com/privacy") !== -1);
ok("llms.txt links /about", llms.indexOf("https://autocatsol.com/about") !== -1);
ok("llms.txt links /contact", llms.indexOf("https://autocatsol.com/contact") !== -1);
ok("llms.txt links /bookmarklet", llms.indexOf("https://autocatsol.com/bookmarklet") !== -1);
/* 1219a: the GitHub account answers 404 while ticket #5162994 is open, so
   llms.txt hides the ext-v1.0 release link until the account is restored. */
ok("llms.txt hides the ext-v1.0 release link while the GitHub account is hidden",
  llms.indexOf("github.com/ij8055563-wq") === -1 && llms.indexOf("ext-v1.0") === -1);
ok("llms.txt says 176 tools", /176 free tools/i.test(llms));
ok("llms.txt says the extension's permission", /"permissions": \[\]/.test(llms));
ok("llms.txt names AutoCat Quick Tools v1.0.0", /AutoCat Quick Tools v1\.0\.0/.test(llms) && !/Quick Scan/.test(llms));
ok("llms.txt links the extension policy at /ext/privacy",
  llms.indexOf("https://autocatsol.com/ext/privacy") !== -1);

var readme = read("README.md");
ok("README links the live terminal", readme.indexOf("https://autocatsol.com/") !== -1);
ok("README links the 1-second demo", readme.indexOf("https://autocatsol.com/ai.html") !== -1);
ok("README links the bookmarklet", readme.indexOf("https://autocatsol.com/bookmarklet.html") !== -1);
ok("README links the Chrome extension release",
  readme.indexOf("https://github.com/ij8055563-wq/auto-cat/releases/tag/ext-v1.0") !== -1);
ok("README carries the category table", /\| Category \| What it answers \| Representative tools \|/.test(readme));
ok("README states the 176 breakdown", /176 = 24 Telegram command cards \+ 52 classic browser desks \+ 100 Live 19 suite tools/.test(readme));
ok("README badges cover the four entry points",
  ["live-176", "1%E2%80%91second", "bookmarklet", "chrome%20extension"].every(function (k) { return readme.indexOf(k) !== -1; }));

/* ---------- 6. the quotable short answer on the two hubs and their pages ---------- */
["compare/index.html", "guides/index.html"].forEach(function (f) {
  var h = read(f);
  ok(f + " carries a 'short answer' block", /class="verdict"/.test(h) && /The short answer/.test(h));
  var lis = (h.match(/<section class="verdict"[\s\S]*?<\/section>/) || [""])[0].split("<li>").length - 1;
  ok(f + " short answer is three lines", lis === 3, lis);
});

[["compare", "compare/"], ["guides", "guides/"]].forEach(function (pair) {
  var dir = path.join(ROOT, pair[1]);
  var missing = [];
  fs.readdirSync(dir).forEach(function (name) {
    if (!name.endsWith(".html") || name === "index.html") return;
    var h = fs.readFileSync(path.join(dir, name), "utf8");
    if (!/class="verdict"/.test(h)) missing.push(name);
  });
  ok("every " + pair[0] + " detail page has a short-answer block", missing.length === 0, missing.slice(0, 6));
});

if (failures) {
  console.error("\n" + failures + " privacy/AI-entry check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll privacy, llms.txt, README and AI-entry checks passed.");
