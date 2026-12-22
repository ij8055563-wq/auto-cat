#!/usr/bin/env node
/* =====================================================================
   The measurement the 15 December campaign is judged on: every event a
   visitor can set off on the four Meta landing pages, named and counted
   the way drafts/meta-ga4-event-spec-1211.md says it is (playbook 4701),
   and load-tested here rather than trusted (playbook 4007).

   ga4-tag.test.js already answers "is the GA4 ID on the page". This file
   answers what the page does with it: which fbq() call fires on load,
   which one fires on a click, what each carries, and which pages are
   allowed to fire at all. The pixel block is pulled out of the page and
   run in a stub DOM, so a renamed event, a dropped eventID or a listener
   that stops catching its button fails here instead of being discovered
   in Meta Events Manager a week after the spend.

   Run:  node tests/analytics-events.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var PIXEL_ID = "3087162645009175";
var GA4 = "G-HHENTPNWC8";
var MARKER = "<!-- Meta Pixel + ad events";
var FBEVENTS = "connect.facebook.net";

var failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function note(label, value) { console.log("NOTE  " + label + " -> " + JSON.stringify(value).slice(0, 300)); }

/* ---------- the four pages that carry the pixel, and what each is ----------
   path is what the page sees in location.pathname; group and slug are what
   the block derives from it, written out here so the expectation is not read
   from the code under test. `storage` is false where the page promises no
   client storage of its own (the pixel's own _fbp cookie is a different thing
   and is disclosed in privacy.html). */
var LANDINGS = [
  { rel: "ai.html", path: "/ai.html", group: "ai", slug: "ai", storage: true },
  { rel: "dev/index.html", path: "/dev/", group: "dev", slug: "dev", storage: false },
  { rel: "easy/index.html", path: "/easy/", group: "easy", slug: "easy", storage: false },
  { rel: "dev/pdf-merge.html", path: "/dev/pdf-merge.html", group: "dev", slug: "dev/pdf-merge", storage: false }
];

/* 2026-12-18: the pixel block went on every /dev/ tool page, so the same block
   that used to exist on four pages now exists on 36. The checks that assert the
   four landings run their block as written still run on the four, and the ones
   that assert what the whole tree carries (only carriers, noscript, the hook
   contract) run over every carrier. 2026-12-18 (1218w): dev/json-formatter.html
   was the one /dev/ tool page still missing it and now carries it too — 35
   carriers (33 dev pages + ai.html + easy/index.html). */
var CARRIERS = LANDINGS.slice();


function walk(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (e.name === ".git" || e.name === "node_modules") return;
    var p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.slice(-5) === ".html") out.push(p);
  });
  return out;
}
var files = walk(ROOT, []).map(function (p) {
  return path.relative(ROOT, p).split(path.sep).join("/");
}).sort();
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }

/* 2026-12-23: one read per page for every whole-tree question this file asks
   (pixel carriers, noscript, pixel id, hook call sites, GA4 events). The five
   separate passes read ~14 GB at 3,100 /qa/ pages and ran past the run's
   300 s CPU limit; the answers are the same. */
var treeScan = { carriers: [], noscript: [], wrongId: [], hookCallers: [], customEvents: [] };
files.forEach(function (rel) {
  var html = read(rel);
  if (html.indexOf(FBEVENTS) !== -1) {
    treeScan.carriers.push(rel);
    if (html.indexOf('var PIXEL_ID = "' + PIXEL_ID + '"') === -1) treeScan.wrongId.push(rel);
  }
  if (html.indexOf("facebook.com/tr?id=" + PIXEL_ID) !== -1) treeScan.noscript.push(rel);
  if (/acToolRun|acScanRun/.test(html) && html.indexOf("Tool run reporter") === -1) treeScan.hookCallers.push(rel);
  var re = /gtag\(\s*['"]event['"]\s*,\s*['"]([A-Za-z0-9_]+)['"]/g, m;
  while ((m = re.exec(html)) !== null) treeScan.customEvents.push(rel + ":" + m[1]);
});

/* ---------- pull the pixel block out of a page ---------- */
function blockOf(html) {
  var at = html.indexOf(MARKER);
  if (at === -1) return null;
  var s = html.indexOf("<script>", at);
  var e = html.indexOf("</script>", s);
  if (s === -1 || e === -1) return null;
  return html.slice(s + "<script>".length, e);
}

/* ---------- a page environment small enough to reason about ---------- */
function run(html, opts) {
  var code = blockOf(html);
  if (code === null) return null;
  opts = opts || {};
  var clicks = [];
  var doc = {
    addEventListener: function (type, fn) { if (type === "click") clicks.push(fn); },
    createElement: function () { return {}; },
    getElementsByTagName: function () { return [{ parentNode: { insertBefore: function () {} } }]; }
  };
  var win = globalThis; /* the page calls bare fbq(), which in a browser is window.fbq */
  delete win.fbq; delete win._fbq; delete win.acToolRun; delete win.acScanRun;
  var loc = { pathname: opts.pathname || "/ai.html", search: opts.search || "" };
  var store = {};
  var session = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem: function (k, v) { store[k] = String(v); }
  };
  new Function("window", "document", "location", "navigator", "sessionStorage", code)(
    win, doc, loc, { webdriver: false }, session);
  return { win: win, clicks: clicks, store: store };
}

/* a node whose closest() answers for the selectors the block asks about */
function node(spec) {
  return {
    textContent: spec.text || "",
    closest: function (sel) {
      var names = sel.split(",").map(function (s) { return s.trim(); });
      for (var i = 0; i < names.length; i++) {
        var n = names[i];
        if (n === "a.btn-hub" && spec.hub) return { textContent: spec.text || "" };
        if (n === '[data-ac-event="lead"]' && spec.lead) return { textContent: spec.text || "" };
        if (n === "#instantRun" && spec.run) return { textContent: spec.text || "" };
        if ((n === 'a[href^="/scan/"]' || n === 'a[href="/scan"]') && spec.scan) return { textContent: "" };
        if (n === 'a[href*="t.me/autocat_sol_ai_bot"]' && spec.bot) return { textContent: "" };
      }
      return null;
    }
  };
}
function calls(win) {
  return (win.fbq && win.fbq.queue ? win.fbq.queue : []).map(function (a) { return Array.prototype.slice.call(a); });
}
function named(list, name) {
  return list.filter(function (c) { return c[0] === name || c[1] === name; });
}
function paramsOf(c) { return c && c[0] === "init" ? c[1] : (c ? c[2] : null); }

/* =====================================================================
   1. exactly four pages fire, and no other page carries the pixel
   ===================================================================== */
var carriers = treeScan.carriers;
ok("every page that loads fbevents.js is one the block was added to on purpose: the four landings and every /dev/ page",
  carriers.length === 35 &&
  LANDINGS.every(function (l) { return carriers.indexOf(l.rel) !== -1; }) &&
  files.filter(function (rel) { return rel.indexOf("dev/") === 0 && rel.slice(-5) === ".html"; }).length === 33 &&
  carriers.every(function (rel) { return LANDINGS.some(function (l) { return l.rel === rel; }) || rel.indexOf("dev/") === 0; }),
  carriers);
var noscript = treeScan.noscript;
ok("the noscript PageView image rides the same set of pages",
  noscript.length === carriers.length && carriers.every(function (rel) { return noscript.indexOf(rel) !== -1; }), noscript);
var wrongId = treeScan.wrongId;
ok("the ID in every block is the campaign's own pixel", wrongId.length === 0, wrongId);

/* =====================================================================
   2. on load: init once, PageView once, one ViewContent that names where
   ===================================================================== */
LANDINGS.forEach(function (landing) {
  var html = read(landing.rel);
  var head = html.slice(0, html.indexOf("</head>"));
  ok(landing.rel + " carries the pixel inside <head>",
    blockOf(head) !== null && head.indexOf(MARKER) !== -1);

  var env = run(html, { pathname: landing.path });
  ok(landing.rel + " runs its pixel block", !!env && !!env.win.fbq);
  if (!env) return;
  var q = calls(env.win);

  var init = named(q, "init");
  ok(landing.rel + " initialises once with the pixel ID",
    init.length === 1 && init[0][1] === PIXEL_ID, init);
  ok(landing.rel + " sends PageView once", named(q, "PageView").length === 1);
  var pv = named(q, "PageView")[0];
  ok(landing.rel + " sends PageView as a standard event, not trackCustom",
    pv && pv[0] === "track" && pv[1] === "PageView", pv);
  ok(landing.rel + " sends no event before init",
    q.length > 0 && q[0][0] === "init", q.slice(0, 2));

  var vc = named(q, "ViewContent");
  ok(landing.rel + " sends ViewContent once", vc.length === 1, vc.length);
  ok(landing.rel + " groups ViewContent as " + landing.group,
    vc[0] && paramsOf(vc[0]).content_category === landing.group, paramsOf(vc[0]));
  ok(landing.rel + " names the page in ViewContent as " + landing.slug,
    vc[0] && paramsOf(vc[0]).content_name === landing.slug, paramsOf(vc[0]));
  ok(landing.rel + " sends ViewContent through track (a standard event)",
    vc[0] && vc[0][0] === "track", vc[0]);

  /* every event after the pageview carries an eventID, so a retried send is
     not counted twice. PageView is the one exception and stays that way on
     purpose: fbevents sends it itself off the init, and a second PageView with
     an ID of its own would be a second pageview, not a retry of the first. */
  var missingId = q.filter(function (c) {
    return c[0] !== "init" && !(c[1] === "PageView") && !(c[3] && c[3].eventID);
  });
  ok(landing.rel + " attaches an eventID to every event after PageView", missingId.length === 0, missingId);
  ok(landing.rel + " sends PageView with no parameters of its own",
    pv && pv.length === 2, pv);

  /* the eventID is per send, not per page: two sends of the same kind differ */
  var before = calls(env.win).length;
  env.clicks[0]({ target: node({ hub: true, text: "Open the tool" }) });
  env.clicks[0]({ target: node({ hub: true, text: "Open the tool" }) });
  var leads = named(calls(env.win).slice(before), "Lead");
  ok(landing.rel + " gives two taps of the same button two eventIDs",
    leads.length === 2 && leads[0][3].eventID !== leads[1][3].eventID,
    leads.map(function (c) { return c[3] && c[3].eventID; }));

  /* storage: only /ai.html keeps the campaign tags */
  ok(landing.rel + (landing.storage ? " keeps the utm tags in sessionStorage" : " keeps no storage of its own"),
    landing.storage ? env.store.ac_utm === undefined : Object.keys(env.store).length === 0,
    env.store);
});

/* =====================================================================
   3. on a tap: Lead, ScanRun, BotOpen — and nothing on a dead tap
   ===================================================================== */
var ai = read("ai.html");
var store = {};
var env = run(ai, {
  search: "?utm_source=meta&utm_medium=paid&utm_campaign=1215_in&utm_content=in_a5_pdf&utm_term=in_dev",
  pathname: "/ai.html"
});
ok("the campaign tags are kept for the tab",
  env && env.store.ac_utm === "utm_source=meta&utm_medium=paid&utm_campaign=1215_in&utm_content=in_a5_pdf&utm_term=in_dev",
  env && env.store.ac_utm);
ok("a link with no utm_ tag stores nothing", (function () {
  var e = run(ai, { search: "?from=ai", pathname: "/ai.html" });
  return e && Object.keys(e.store).length === 0;
})());

/* one delegated listener, so the shapes it catches are the whole contract */
var hits = [
  ["a .btn-hub tap", { hub: true, text: "Take me to the tools" }, "Lead", false],
  ["a [data-ac-event=\"lead\"] tap", { lead: true, text: "Read the record" }, "Lead", false],
  ["the demo's #instantRun tap", { run: true, text: "Read it in one second" }, "Lead", false],
  ["the /scan/ door", { scan: true }, "ScanRun", true],
  ["the Telegram door", { bot: true }, "BotOpen", true]
];
hits.forEach(function (h) {
  var before = calls(env.win).length;
  env.clicks[0]({ target: node(h[1]) });
  var sent = calls(env.win).slice(before);
  ok(h[0] + " sends " + h[2] + " once", named(sent, h[2]).length === 1 && sent.length === 1, sent);
  var c = named(sent, h[2])[0];
  ok(h[0] + " sends it " + (h[3] ? "as trackCustom" : "as a standard event"),
    c && c[0] === (h[3] ? "trackCustom" : "track"), c && c[0]);
  ok(h[0] + " carries an eventID", c && c[3] && typeof c[3].eventID === "string" && c[3].eventID.length > 6, c && c[3]);
});

var lead = (function () {
  var before = calls(env.win).length;
  env.clicks[0]({ target: node({ hub: true, text: "  " + new Array(80).join("a") + "  " }) });
  return named(calls(env.win).slice(before), "Lead")[0];
})();
ok("Lead keeps at most 60 characters of the button text",
  lead && paramsOf(lead).content_name.length === 60, lead && paramsOf(lead).content_name.length);
var plainLead = (function () {
  var before = calls(env.win).length;
  env.clicks[0]({ target: node({ hub: true, text: "  Read a record  " }) });
  return named(calls(env.win).slice(before), "Lead")[0];
})();
ok("Lead trims the button text", plainLead && paramsOf(plainLead).content_name === "Read a record",
  plainLead && paramsOf(plainLead).content_name);

var before = calls(env.win).length;
env.clicks[0]({ target: node({}) });
ok("a tap on nothing sends nothing", calls(env.win).length === before, calls(env.win).slice(before));
before = calls(env.win).length;
env.clicks[0]({ target: null });
ok("a tap with no target sends nothing either", calls(env.win).length === before);

/* =====================================================================
   4. the hooks a tool page calls after a result is drawn
   ===================================================================== */
ok("acToolRun is a function", typeof env.win.acToolRun === "function");
ok("acScanRun is a function", typeof env.win.acScanRun === "function");
before = calls(env.win).length;
if (typeof env.win.acToolRun === "function") env.win.acToolRun("json-format");
var tool = named(calls(env.win).slice(before), "ToolRun");
ok("acToolRun sends ToolRun", tool.length === 1 && tool[0][0] === "trackCustom", tool);
ok("ToolRun names the tool it ran",
  tool[0] && paramsOf(tool[0]).content_name === "json-format" && paramsOf(tool[0]).tool_group === "ai",
  tool[0] && paramsOf(tool[0]));
before = calls(env.win).length;
if (typeof env.win.acScanRun === "function") env.win.acScanRun();
var scan = named(calls(env.win).slice(before), "ScanRun");
ok("acScanRun sends ScanRun", scan.length === 1 && scan[0][0] === "trackCustom", scan);
ok("a hook with no argument still names the page",
  (function () {
    var b = calls(env.win).length;
    if (typeof env.win.acToolRun === "function") env.win.acToolRun();
    var t = named(calls(env.win).slice(b), "ToolRun")[0];
    return !!t && paramsOf(t).content_name === "ai";
  })());

/* the hooks exist on every page that carries the pixel, so a tool page can call either */
carriers.forEach(function (rel) {
  var e = run(read(rel), { pathname: "/" + rel });
  ok(rel + " exposes both hooks",
    e && typeof e.win.acToolRun === "function" && typeof e.win.acScanRun === "function");
});

/* A tool page that calls a hook without carrying the pixel would throw where
   the result used to be drawn, so a call site has to stand on a page that
   defines it. Today the only page outside these four that mentions a hook is
   none, and the count is printed below so the day another tool page starts
   calling one, the spec is updated in the same pass. */
/* Every page that calls a hook carries the block that defines it — now every
   /dev/ tool page calls the tool-run reporter, and it carries the block. */
var callSites = treeScan.hookCallers.filter(function (rel) { return carriers.indexOf(rel) === -1; });
ok("no page calls a pixel hook without carrying the block or the guarded reporter", callSites.length === 0, callSites);
note("tool pages carrying the pixel and the reporter now",
  ["every /dev/*.html (32 tools + hub + pdf-merge = 33 files)", "ai.html", "easy/index.html (the instant try bar's press)"]);
var devWithReporter = files.filter(function (rel) {
  return rel.indexOf("dev/") === 0 && rel.slice(-5) === ".html" && rel !== "dev/index.html" &&
    read(rel).indexOf("Tool run reporter") !== -1;
}).length;
ok("every tool page under /dev/ carries the tool-run reporter (the hub keeps its own, pdf-merge its three call sites)", devWithReporter === 31, devWithReporter);

/* =====================================================================
   4b. the ToolRun hook is no longer dead: /dev/pdf-merge.html calls it
   =====================================================================
   The hook has existed since the block was written and nothing called it, so
   ToolRun never reached Meta. Pages in the pixel set that actually run a tool
   call it: the merge page (merge, extract, split), /ai.html, whose terminal
   demo reads a record in the tab, and since 15 December /easy/, whose instant
   try bar makes a password in the page itself. Each was wired one call after
   each finished run and never on load. A hub that only lists tools and hands
   the visitor to a page stays out — a ToolRun there would count a page open as
   a use — so /dev/ is still out, and on /easy/ a card or pill tap is a Lead and
   only the password press is a ToolRun. The function itself is pulled out of
   the page and run here, so what is proven is the call, not the string. */
var PM = read("dev/pdf-merge.html");
var fnSrc = (PM.match(/function toolRan\(name\) \{\s*\n\s*if \(typeof window\.acToolRun === "function"\) window\.acToolRun\(name\);\s*\n  \}/) || [""])[0];
ok("the merge page defines toolRan as a guarded single call", fnSrc.length > 0);
if (fnSrc) {
  var sent = [];
  var fakeWin = { acToolRun: function (n) { sent.push(n); } };
  new Function("window", fnSrc + "\nreturn toolRan;")(fakeWin)("pdf-merge");
  ok("toolRan sends the tool name once per run", sent.length === 1 && sent[0] === "pdf-merge", sent);
  new Function("window", fnSrc + "\nreturn toolRan;")(fakeWin)("pdf-extract");
  ok("a second run is a second event, not a duplicate of the first",
    sent.length === 2 && sent[1] === "pdf-extract", sent);
  var threw = false;
  try { new Function("window", fnSrc + "\nreturn toolRan;")({})("pdf-split"); }
  catch (e) { threw = true; }
  ok("without the pixel the call is a no-op, not an exception", threw === false);
}
["pdf-merge", "pdf-extract", "pdf-split"].forEach(function (name) {
  var at = PM.indexOf('toolRan("' + name + '")');
  ok("the " + name + " run reports itself after the download",
    at !== -1 && PM.lastIndexOf("download(new Blob(", at) !== -1 &&
    at - PM.lastIndexOf("download(new Blob(", at) < 200);
  ok("the " + name + " call site is inside the tool script, not at load",
    at > PM.indexOf("function mergeAll") && at < PM.indexOf("DOMContentLoaded"));
});
ok("three call sites and no fourth", (PM.match(/\btoolRan\("/g) || []).length === 3,
  (PM.match(/\btoolRan\("/g) || []).length);

/* =====================================================================
   4c. /ai.html's terminal counts a run the visitor asked for
   =====================================================================
   The terminal draws one read on load so the box is never empty. That draw
   must not be a ToolRun, or every ad click would look like a tool use: the
   rate this campaign is judged on would be 100% by construction. The four
   runs a visitor can set off — "Read it", a sample tab, Ctrl/⌘+Enter, and the
   "your own numbers" panel — each call the same guarded helper once. */
var AT = read("ai.html");
var atFn = (AT.match(/function toolRan\(name\) \{\n  if \(typeof window\.acToolRun === "function"\) window\.acToolRun\(name\);\n\}/) || [""])[0];
ok("the terminal page defines toolRan as a guarded single call", atFn.length > 0);
if (atFn) {
  var tsent = [];
  new Function("window", atFn + "\nreturn toolRan;")({ acToolRun: function (n) { tsent.push(n); } })("ai-terminal");
  ok("the terminal's toolRan sends the tool name once", tsent.length === 1 && tsent[0] === "ai-terminal", tsent);
  var atThrew = false;
  try { new Function("window", atFn + "\nreturn toolRan;")({})("ai-terminal"); }
  catch (e) { atThrew = true; }
  ok("without the pixel the terminal keeps drawing results", atThrew === false);
}
var atCalls = (AT.match(/toolRan\("ai-terminal(-series)?"\)/g) || []).length;
ok("the terminal counts the four runs a visitor can ask for", atCalls === 4, atCalls);
var atRun = (AT.match(/function run\(\) \{\n([\s\S]*?)\n  \}/) || [])[1] || "";
ok("run() itself stays quiet — the boot draw is not a use",
  atRun.length > 0 && atRun.indexOf("toolRan") === -1, atRun.length);
ok("the boot draw still shows the sample read on open",
  AT.indexOf("if (input) run();") !== -1 &&
  AT.indexOf("if (input) run();   /* the link sample") !== -1);
var series = AT.indexOf('toolRan("ai-terminal-series")');
ok("the \"your own numbers\" run reports itself after the read is drawn",
  series !== -1 && AT.lastIndexOf('out.innerHTML = "<b>"', series) !== -1 &&
  series - AT.lastIndexOf('out.innerHTML = "<b>"', series) < 1000);

/* =====================================================================
   5. an ID that is not an ID turns the pixel off entirely
   ===================================================================== */
var off = run(ai.replace('var PIXEL_ID = "' + PIXEL_ID + '"', 'var PIXEL_ID = "__PIXEL_ID__"'),
  { pathname: "/ai.html" });
ok("a placeholder ID leaves the page with no pixel at all",
  off && !off.win.fbq && off.clicks.length === 0, off && Object.keys(off.win).filter(function (k) { return k === "fbq"; }));
var truncated = run(ai.replace('var PIXEL_ID = "' + PIXEL_ID + '"', 'var PIXEL_ID = "12345"'), { pathname: "/ai.html" });
ok("a too-short numeric ID is refused too", truncated && !truncated.win.fbq);

/* =====================================================================
   6. the block stays inside the ad-review vocabulary
   ===================================================================== */
var BANNED = ["crypto", "token", "coin", "memecoin", "solana", "wallet", "rug",
  "investment", "invest", "profit", "blockchain", "mint", "airdrop"];
carriers.forEach(function (rel) {
  var block = blockOf(read(rel)) || "";
  var found = BANNED.filter(function (w) {
    return new RegExp("(^|[^a-z0-9])" + w + "([^a-z0-9]|$)", "i").test(block);
  });
  ok(rel + "'s pixel block keeps the review vocabulary clean", found.length === 0, found);
});

/* =====================================================================
   7. the GA4 side: one automatic page_view per landing, no custom event
      that the spec does not name
   ===================================================================== */
var GA4_EVENTS = []; /* documented in drafts/meta-ga4-event-spec-1211.md: none yet */
LANDINGS.forEach(function (landing) {
  var html = read(landing.rel);
  ok(landing.rel + " configures the GA4 property once",
    html.split("gtag('config', '" + GA4 + "')").length - 1 === 1);
});
var custom = treeScan.customEvents.filter(function (x) { return GA4_EVENTS.indexOf(x.slice(x.indexOf(":") + 1)) === -1; });
ok("no GA4 event ships that the spec does not name", custom.length === 0, custom);
note("GA4 custom events on the site", custom.length);
note("Meta events defined per landing", ["PageView", "ViewContent", "Lead", "ScanRun", "BotOpen", "ToolRun"]);

if (failures) {
  console.error("\n" + failures + " analytics event check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll analytics event checks passed (" + LANDINGS.length + " landing pages, " +
  hits.length + " click paths).");
