#!/usr/bin/env node
/* =====================================================================
   The footer visitor line — small, silent, and cheap for the counter API.

   What happened on 2026-12-09: the home page footer carried a
   "Live visitors · 1.2K today · 1.2K all time" badge that turned out not
   to move. It was taken off the screen at 21:40, and by 22:44 the owner
   asked for it back — as a small grey line at the very bottom of the
   footer, with today's number and, if possible, the all-time one.

   The old counter also spent three or four KV writes per visitor, which
   ran the worker's free plan out at 16:44 that day and froze the number
   at 277. So this test pins the shape of the new line and the budget it
   has to live inside:

     1. One #visitCount line, after the copyright, hidden in the markup,
        11px and grey, nothing to click, with a screen-reader sentence.
     2. One counted visit per reader per KST day, a POST only when this
        browser has not been counted today (localStorage holds the KST day),
        a GET otherwise. Since 2026-12-10 the owner asked for the number to
        keep moving while the page is open, so the same GET is repeated every
        35 s — but only while the tab is in front of the reader, never as a
        second write, and never before the first answer painted.
     3. Failure is silent: the line stays hidden, the catch is empty, and
        nothing is logged to the console.
     4. GA4 is still on the page once, and the neighbours in the footer
        block (back-to-top, contract address, disclaimer) are untouched.
     5. privacy.html says what the line collects, and sitemap.xml still
        holds 1000 URLs — this change adds and removes no page.

   Run:  node tests/visitor-counter.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const privacy = fs.readFileSync(path.join(ROOT, "privacy.html"), "utf8");
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const API = "https://autocat-tg-bot.ij8055563.workers.dev/api/visit";

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }

/* ---------- 1. the line itself ---------- */
ok("one #visitCount line", count(home, 'id="visitCount"') === 1, count(home, 'id="visitCount"'));
const tag = (home.match(/<p class="visit-count" id="visitCount"[^>]*>/) || [""])[0];
ok("the line is hidden until the endpoint answers", /\bhidden\b/.test(tag), tag);
ok("the line has a screen-reader sentence", home.indexOf('<span class="vh">AutoCat visitors:</span>') !== -1);
ok("the line has a slot for the number", home.indexOf("<span data-visit>") !== -1);
const css = (home.match(/\.visit-count\{[\s\S]*?\}/) || [""])[0];
ok("the line is 11px", /font-size:11px/.test(css), css);
ok("the line is grey (muted)", /color:var\(--muted-2\)/.test(css), css);
ok("the line has no pill, border or background", !/border|background/.test(css), css);
ok("a hidden line takes no space", home.indexOf(".visit-count[hidden]{display:none}") !== -1);
ok("the line sits after the copyright in the footer",
  home.indexOf('class="copyright"') < home.indexOf('id="visitCount"'));
ok("the line is nothing to click",
  !/<a[^>]*id="visitCount"|<button[^>]*id="visitCount"/.test(home));
ok("the line is centred in the footer", /justify-content:center/.test(css), css);
ok("a visible Visitors label sits beside the numbers",
  home.indexOf('<span class="vc-label" aria-hidden="true">Visitors:</span>') !== -1);
ok("the numbers ride in one pill with a live dot",
  /<span class="vc-badge"><i aria-hidden="true"><\/i>/.test(home) && /\.vc-badge\{[\s\S]*?border-radius:999px/.test(home));

/* ---------- 2. one request per load, a hit once a day ---------- */
ok("the line calls the counter API once", count(home, API) === 1, count(home, API));
ok("the day is kept in localStorage", home.indexOf('"autocat_visit_day"') !== -1);
ok("the day is the KST day, not the reader's", /Date\.now\(\) \+ 9 \* 3600 \* 1000/.test(home));
ok("a first visit in the day is a POST, a later one a GET",
  /method: seen \? "GET" : "POST"/.test(home));
ok("a reader who was already counted is not counted again",
  /if \(!seen\) \{[\s\S]{0,120}localStorage\.setItem\(DAY_KEY, day\)/.test(home));
ok("the request gives up after six seconds", home.indexOf("6000") !== -1 && home.indexOf("ctl.abort()") !== -1);
ok("a bot that announces itself is not counted", home.indexOf("navigator.webdriver") !== -1);
ok("the number is re-read every 35 seconds",
  /var POLL_MS = 35000;/.test(home) && /setInterval\(read, POLL_MS\)/.test(home));
ok("a re-read is a GET, never a second count", /var opts = \{ method: "GET"/.test(home));
ok("a hidden tab asks for nothing",
  /document\.visibilityState !== "hidden"/.test(home) &&
  home.indexOf('addEventListener("visibilitychange"') !== -1);
ok("the timer starts only after the first answer painted",
  /el\.hidden = false;\s*startPoll\(\);/.test(home));
ok("one interval for the visitor line", count(home, "setInterval(read") === 1, count(home, "setInterval(read"));

/* ---------- 3. failure is silent ---------- */
ok("the line only paints an ok answer with numbers",
  /d\.ok !== true \|\| typeof d\.today !== "number" \|\| typeof d\.total !== "number"/.test(home));
ok("the fetch failure is swallowed", /\.catch\(function \(\) \{\s*clearTimeout\(timer\);\s*\}\)/.test(home));
ok("nothing about the count is logged", !/console\.(log|warn|error)\([^)]*visit/i.test(home));
ok("one number remains the visible text", home.indexOf('" today · "') !== -1 && home.indexOf('" all time"') !== -1);

/* ---------- 4. the neighbours and GA4 ---------- */
ok("back-to-top button is still there", home.indexOf('<a class="to-top" id="toTop"') !== -1);
ok("back-to-top still shows on scroll", home.indexOf('top.classList.toggle("is-on", y > 640)') !== -1);
ok("copyright line is still there", home.indexOf("© 2026 AutoCat. Built by a cat. Obviously.") !== -1);
ok("the contract address is still in the footer", home.indexOf("ca-foot") !== -1);
ok("the disclaimer is still there", home.indexOf('class="disclaimer"') !== -1);
ok("GA4 is configured exactly once", count(home, "gtag('config', 'G-HHENTPNWC8')") === 1);

/* ---------- 5. what the policy says, and what did not move ---------- */
ok("privacy.html describes the visitor count", privacy.indexOf("anonymous visitor count") !== -1);
ok("privacy.html says it stores no address", /stores no IP address, no cookie and no identifier/.test(privacy));
ok("privacy.html mentions the localStorage day", privacy.indexOf("localStorage") !== -1);
ok("sitemap.xml still holds 1000 URLs", (sitemap.match(/<loc>/g) || []).length === 1000,
  (sitemap.match(/<loc>/g) || []).length);

if (failures) {
  console.error("\n" + failures + " visitor-line check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll visitor-line checks passed (one line, one request a day, silent on failure).");
