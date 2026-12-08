#!/usr/bin/env node
/* =====================================================================
   Tests for the /ai.html hand-off counter.

   The page reports two things to the free visitor counter worker
   (autocat-tg-bot /api/visit), neither of them personal and neither of
   them visible:

     1. one `type=ai_view` POST per tab session, when the page loads —
        the same single hit that already counted the visit;
     2. one `type=ai_cta` beacon when a button leaves for the main site,
        with `?from=ai` added to the link as it is clicked.

   The static hrefs stay exactly https://autocatsol.com/ (the ad review
   and referral-bar.test.js pin them), so the tag must be added at click
   time, never written into the markup.

   Run:  node tests/ai-cta-tracking.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var FILE = path.join(__dirname, "..", "ai.html");
var html = fs.readFileSync(FILE, "utf8");
var failures = 0;

function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label + (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}

/* ---------- the two blocks, taken out of the page ---------- */
var start = html.indexOf("var VISIT_API");
var end = html.indexOf("/* expose a tiny handle");
ok("ai.html carries the counter block", start !== -1 && end > start, start + "/" + end);
var code = html.slice(start, end);

ok("page load asks for type=ai_view", /fetch\(VISIT_API \+ "\?type=ai_view"/.test(code));
ok("the old untagged POST is gone", !/fetch\(VISIT_API, \{/.test(code));
ok("hand-off sends type=ai_cta", /VISIT_API \+ "\?type=ai_cta"/.test(code));
ok("hand-off uses sendBeacon", /navigator\.sendBeacon\(VISIT_API \+ "\?type=ai_cta"\)/.test(code));
ok("hand-off falls back to keepalive fetch", /keepalive: true/.test(code));
ok("the tag is added to the link, not written into the markup", /setAttribute\("href"/.test(code) && html.indexOf('href="https://autocatsol.com/?from=ai"') === -1);

/* the static hand-off links are still the plain ones: nav, hero, the CTA
   under the instant preview, the mid-page band, the bottom CTA and the footer */
var staticHrefs = (html.match(/href="https:\/\/autocatsol\.com\/"/g) || []).length;
ok("static links to the main site are unchanged", staticHrefs === 6, staticHrefs);

/* ---------- run the block against a tiny fake page ---------- */
function pageLoad(store) {
  var calls = { fetch: [], beacon: [] };
  var handlers = [];
  var nav = {
    webdriver: false,
    sendBeacon: function (u) { calls.beacon.push(u); return true; }
  };
  var win = {
    sessionStorage: {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
      setItem: function (k, v) { store[k] = String(v); }
    }
  };
  var doc = {
    addEventListener: function (type, fn) { if (type === "click") handlers.push(fn); }
  };
  var fetchStub = function (u, opt) { calls.fetch.push({ url: u, opt: opt || {} }); return { catch: function () {} }; };
  new Function("window", "document", "navigator", "fetch", code)(win, doc, nav, fetchStub);
  return { calls: calls, click: handlers[0] };
}

function link(href) {
  var attrs = { href: href };
  var el = {
    getAttribute: function (n) { return attrs[n]; },
    setAttribute: function (n, v) { attrs[n] = v; },
    closest: function () { return el; },
    href: function () { return attrs.href; }
  };
  return el;
}

/* 1. a first load counts one view, tagged as the landing */
var store = {};
var load = pageLoad(store);
ok("a load sends exactly one hit", load.calls.fetch.length === 1, load.calls.fetch.length);
ok("that hit is the ai_view", load.calls.fetch[0] && load.calls.fetch[0].url.indexOf("/api/visit?type=ai_view") !== -1, load.calls.fetch[0] && load.calls.fetch[0].url);
ok("that hit is a keepalive POST", load.calls.fetch[0] && load.calls.fetch[0].opt.method === "POST" && load.calls.fetch[0].opt.keepalive === true);
ok("a load does not send a click", load.calls.beacon.length === 0);

/* 2. a second load in the same tab session stays quiet */
var again = pageLoad(store);
ok("a second load in the session sends nothing", again.calls.fetch.length === 0, again.calls.fetch.length);

/* 3. clicking the hand-off tags the link and beacons once */
var cta = link("https://autocatsol.com/");
load.click({ target: cta });
ok("the hand-off link gains ?from=ai", cta.getAttribute("href") === "https://autocatsol.com/?from=ai", cta.getAttribute("href"));
ok("the hand-off sends one beacon", load.calls.beacon.length === 1, load.calls.beacon.length);
ok("the beacon is the ai_cta", load.calls.beacon[0] === "https://autocat-tg-bot.ij8055563.workers.dev/api/visit?type=ai_cta", load.calls.beacon[0]);

/* 4. clicking the same link again does not repeat the flag */
var cta2 = link("https://autocatsol.com/?from=ai");
load.click({ target: cta2 });
ok("an already-tagged link is not tagged twice", cta2.getAttribute("href") === "https://autocatsol.com/?from=ai", cta2.getAttribute("href"));
ok("each click is still counted", load.calls.beacon.length === 2, load.calls.beacon.length);

/* 5. in-page links and other sites stay untouched and uncounted */
var inner = link("#demo");
load.click({ target: inner });
ok("an in-page link is left alone", inner.getAttribute("href") === "#demo");
ok("an in-page click sends no beacon", load.calls.beacon.length === 2, load.calls.beacon.length);

/* 6. an announced browser driver is not counted (as before) */
(function () {
  var store2 = {};
  var calls = [];
  var nav = { webdriver: true, sendBeacon: function (u) { calls.push(u); return true; } };
  var win = { sessionStorage: { getItem: function () { return null; }, setItem: function () {} } };
  var handlers = [];
  var doc = { addEventListener: function (t, fn) { if (t === "click") handlers.push(fn); } };
  var fetchStub = function (u) { calls.push(u); return { catch: function () {} }; };
  new Function("window", "document", "navigator", "fetch", code)(win, doc, nav, fetchStub);
  ok("a driver-announced browser sends no view", calls.length === 0, calls.length);
  var cta3 = link("https://autocatsol.com/");
  handlers[0]({ target: cta3 });
  ok("a driver-announced browser sends no click", calls.length === 0, calls.length);
  ok("but its link is still tagged for the site's own counter", cta3.getAttribute("href") === "https://autocatsol.com/?from=ai", cta3.getAttribute("href"));
})();

console.log("\n" + (failures ? failures + " FAILED" : "ALL CHECKS PASSED"));
process.exit(failures ? 1 : 0);
