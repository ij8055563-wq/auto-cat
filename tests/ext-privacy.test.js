#!/usr/bin/env node
/* =====================================================================
   tests/ext-privacy.test.js

   The Chrome Web Store needs a policy URL. /ext/privacy.html is that page
   for the extension in drafts/autocat-chrome-ext (v1.0.0, Manifest V3,
   "permissions": []), written from that folder's PRIVACY.md on 2026-12-12.

   This file holds the two things a store reviewer and a reader both check:

     1. The page says what the extension does and does not do, in the same
        terms as PRIVACY.md: collects nothing, sends nothing, stores
        nothing, no permissions, two buttons that open autocatsol.com.
     2. The page practices what the policy preaches: no analytics tag, no
        ad frame, no referral link, no third-party script at all — a page
        about zero collection that shipped a tracker would discredit the
        whole document.
     3. It is indexable, self-canonical, in the sitemap once, and its
        contact links resolve.

   It also re-reads PRIVACY.md and fails when the extension's manifest
   gains a permission or a networking API appears in the popup, because
   the policy would then be false rather than merely old.

   Run:  node tests/ext-privacy.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc, lastmodIn } = require("./helpers/lastmod.js");
const EXT_SRC = path.join(ROOT, "..", "drafts", "autocat-chrome-ext");
const PAGE = "ext/privacy.html";
const SITE = "https://autocatsol.com";

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("ok   " + name); }
  else { fail++; console.log("FAIL " + name + (extra === undefined ? "" : " — " + JSON.stringify(extra))); }
}
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");

/* ---------- 1. the page ---------- */
console.log("\n== the policy page exists and is well-formed");
ok(PAGE + " exists", fs.existsSync(path.join(ROOT, PAGE)));
const html = read(PAGE);
ok("one <h1>", (html.match(/<h1>/g) || []).length === 1);
const title = (html.match(/<title>([\s\S]*?)<\/title>/) || ["", ""])[1];
const desc = (html.match(/<meta name="description" content="([^"]*)"/) || ["", ""])[1];
ok("the title names the extension and the policy", /Privacy Policy/.test(title) && /AutoCat Quick Tools/.test(title), title);
ok("the description summarises the policy (110–175 characters)", desc.length >= 110 && desc.length <= 175, desc.length);
ok("self-canonical", html.indexOf('<link rel="canonical" href="' + SITE + '/ext/privacy">') !== -1);
ok("index,follow and not max-image-preview:large", /<meta name="robots" content="index,follow">/.test(html));
ok("names an effective date", /Effective and last updated: 11 December 2026/.test(html));
ok("names the version", /version 1\.0\.0/.test(html));
ok("links the site privacy policy", html.indexOf('href="/privacy.html"') !== -1);
ok("links the contact page", html.indexOf('href="/contact.html"') !== -1);

/* ---------- 2. the promises ---------- */
console.log("\n== the policy states the four zeros");
["collects <b>nothing</b>", "no permissions", "<code>\"permissions\": []</code>",
  "No cookies, no <code>localStorage</code>, no <code>chrome.storage</code>",
  "contains no networking code", "never asks for a seed phrase or a private key",
  "no data is used for advertising"].forEach(s =>
  ok("states: " + s.replace(/<[^>]+>/g, ""), html.indexOf(s) !== -1));
ok("lists the four popup tabs", ["<b>JSON</b>", "<b>Base64</b>", "<b>Time</b>", "<b>Solana</b>"].every(t => html.indexOf(t) !== -1));
ok("names both URLs the two buttons open",
  html.indexOf("https://autocatsol.com/?ca=") !== -1 && html.indexOf("https://autocatsol.com/dev/") !== -1);
ok("carries the Limited Use section", /Chrome Web Store Limited Use/.test(html));
ok("says a future permission would be disclosed first", /will be updated before that version is published/.test(html));

/* ---------- 3. the page keeps none of the things it says the extension keeps none of ---------- */
console.log("\n== the page itself ships no tracker, ad or referral");
ok("no GA4 tag", html.indexOf("G-HHENTPNWC8") === -1 && html.indexOf("gtag/js") === -1);
ok("no AdSense script", html.indexOf("adsbygoogle") === -1 && html.indexOf("ca-pub-") === -1);
ok("no A-ADS frame", html.indexOf("a-ads.com") === -1 && html.indexOf("acsp-row") === -1);
ok("no referral desk", ["t.me/solana_trojanbot", "gmgn.ai", "web3.okx.com", "bybit.com/invite"].every(d => html.indexOf(d) === -1));
ok("no third-party script at all", !/<script[^>]+src="https?:/.test(html));
ok("the only script block is the JSON-LD", (html.match(/<script/g) || []).length === 1);

/* ---------- 4. sitemap ---------- */
console.log("\n== the page is in the sitemap once");
const sitemap = read("sitemap.xml");
const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
ok("sitemap.xml holds 1000 URLs", locs.length === 1000, locs.length);
ok("lists /ext/privacy.html once", locs.filter(l => l === SITE + "/ext/privacy").length === 1);
/* 2026-12-17: the row carries the page's own last commit date. */
ok("reports the page's own last commit date as its lastmod",
  lastmodIn(sitemap, SITE + "/ext/privacy") === lastmodForLoc(SITE + "/ext/privacy"),
  [lastmodIn(sitemap, SITE + "/ext/privacy"), lastmodForLoc(SITE + "/ext/privacy")]);

/* ---------- 5. the policy still describes the package ---------- */
console.log("\n== the policy still describes the package in drafts/");
if (fs.existsSync(EXT_SRC)) {
  const manifest = JSON.parse(fs.readFileSync(path.join(EXT_SRC, "manifest.json"), "utf8"));
  ok("the manifest still declares no permissions",
    Array.isArray(manifest.permissions) && manifest.permissions.length === 0, manifest.permissions);
  ok("the manifest still declares no host permissions", !manifest.host_permissions);
  ok("the manifest has no content scripts or service worker",
    !manifest.content_scripts && !manifest.background);
  ok("the version the policy names is the manifest's version", html.indexOf("version " + manifest.version) !== -1, manifest.version);
  const popup = fs.readFileSync(path.join(EXT_SRC, "popup.js"), "utf8");
  ["fetch(", "XMLHttpRequest", "WebSocket", "chrome.storage", "localStorage"].forEach(api =>
    ok("popup.js still contains no " + api, popup.indexOf(api) === -1));
  ok("lib/core.js is where the two site URLs are built",
    fs.readFileSync(path.join(EXT_SRC, "lib", "core.js"), "utf8").indexOf("https://autocatsol.com/?ca=") !== -1);
  ok("a tab is opened from a click listener, not on load",
    popup.indexOf('tab.addEventListener("click"') !== -1);
  const md = fs.readFileSync(path.join(EXT_SRC, "PRIVACY.md"), "utf8");
  ok("PRIVACY.md still states the same zeros", /collects \*\*nothing\*\*/.test(md) && /no networking code/.test(md));
} else {
  ok("drafts/autocat-chrome-ext is present for the cross-check", false, EXT_SRC);
}

console.log("\n" + (fail ? fail + " FAILED" : "all extension-privacy checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
