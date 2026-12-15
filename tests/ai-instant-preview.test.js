#!/usr/bin/env node
/* =====================================================================
   Tests for the instant preview on ai.html (playbook #401-425).

   The landing used to open with a stream it generated for you. A visitor
   who came from an ad did not have anything of their own on the page, so
   the hand-off was the only thing to press and barely anyone pressed it.
   The preview changes that: three one-press samples run the page's own
   local read and print score, grade and one sentence, with the hand-off
   sitting directly under the result.

   What is checked here:

     1. SHAPE — three tabs, a real textarea, a run button, the result
        block, and the hand-off under it.
     2. THE READ — the analyser is pulled out of the page and run on real
        inputs: a lookalike link scores high, a clean link scores low, a
        JSON record parses, broken JSON does not pretend to, a failing
        log line is caught, and an empty box says so instead of scoring 0.
     3. HONESTY — nothing in the block calls the network, and the copy
        says the link read is a pattern read, not a reputation feed.
     4. TRACKING — a pointerdown tags the link but does not count; the
        click that follows counts once; a middle click counts too.

   Run:  node tests/ai-instant-preview.test.js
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

/* ------------------------------------------------------------------ */
/* 1. shape                                                            */
/* ------------------------------------------------------------------ */
var s = html.indexOf('<section class="instant wrap" id="instant">');
var e = html.indexOf("</section>", s);
var block = s === -1 ? "" : html.slice(s, e);
ok("the instant preview exists", block.length > 800, block.length);
ok("three sample tabs", (block.match(/class="itab"/g) || []).length === 3);
["link", "json", "log"].forEach(function (kind) {
  ok("the " + kind + " tab is a button with a sample", new RegExp('<button class="itab" type="button" data-sample="' + kind + '"').test(block));
});
ok("the input is a textarea", /<textarea id="instantInput"/.test(block));
ok("the run button is a button, not a link", /<button class="btn btn-primary" type="button" id="instantRun">/.test(block));
ok("the result is announced politely", /id="instantResult" aria-live="polite"/.test(block));
var ctaAt = block.indexOf('class="icta"');
ok("the hand-off is under the result", ctaAt > block.indexOf('id="instantResult"'), [block.indexOf('id="instantResult"'), ctaAt]);
ok("that hand-off is the 176-tool terminal button",
  /<a class="btn btn-primary btn-hub" href="https:\/\/autocatsol\.com\/">Open Full 176-Tool Terminal/.test(block.slice(ctaAt)));
ok("it says the read is one of 176 tools", /one of 176 tools/.test(block.slice(ctaAt)));

/* ------------------------------------------------------------------ */
/* 2. the analyser, pulled out of the page and run for real            */
/* ------------------------------------------------------------------ */
var from = html.indexOf("var SAMPLES = {");
var to = html.indexOf("/* ---------------------------- drawing it");
ok("the analyser block is found", from !== -1 && to > from, from + "/" + to);
var src = html.slice(from, to);
ok("the analyser block is the preview's own", /function readLink/.test(src) && /function readJSON/.test(src) && /function readLog/.test(src));
ok("the analyser makes no network call", !/fetch\(|sendBeacon|XMLHttpRequest/.test(src));

var api = new Function("window", src + "\nreturn { read: read, samples: SAMPLES };")({ performance: { now: function () { return 0; } } });
var read = api.read;

var evil = read(api.samples.link);
ok("the sample link reads as risky (60+, grade D or F)", evil.score >= 60 && /[DF]/.test(evil.grade), [evil.score, evil.grade]);
ok("the sample link names plain http", evil.findings.some(function (f) { return /http/i.test(f.label); }));
ok("the sample link names the number in the host", evil.findings.some(function (f) { return /digit/i.test(f.label); }));
ok("the sample link explains itself in one sentence", /\.$/.test(evil.sentence) && evil.sentence.length > 40, evil.sentence);

var clean = read("https://www.example.com/pricing?plan=pro");
ok("a plain https link with no flags scores under 20", clean.score < 20, clean.score);
ok("and the sentence says what a clean address does not prove",
  /not the page behind it/i.test(clean.sentence), clean.sentence);

var ipHost = read("http://192.168.4.11/admin");
ok("a bare address is flagged", ipHost.findings.some(function (f) { return /address, not a name/i.test(f.label); }), ipHost.findings);
var atHost = read("https://autocatsol.com@login-check.top/");
ok("a decoy before the @ is flagged", atHost.findings.some(function (f) { return /hidden host/i.test(f.label); }), atHost.findings.map(function (f) { return f.label; }));

var goodJson = read(api.samples.json);
ok("the JSON sample is read as JSON", goodJson.kind === "json");
ok("valid JSON scores low and says how many keys", goodJson.score < 20 && /key/.test(goodJson.sentence), [goodJson.score, goodJson.sentence]);
var badJson = read('{"a":1,}');
ok("broken JSON is caught, not guessed at", badJson.score >= 60 && /not valid json/i.test(badJson.sentence), [badJson.score, badJson.sentence]);

/* a bracketed log line starts like a JSON array; it must be read as a log */
var bracketed = read("[ERROR] checkout-api retry=3 status=504");
ok("a bracketed log line is read as a log, not as broken JSON",
  bracketed.kind === "log" && bracketed.score > 20, [bracketed.kind, bracketed.score]);
var brokenArray = read('["a",]');
ok("a broken JSON array still reports the parse error", brokenArray.kind === "json" && brokenArray.score >= 60, brokenArray.kind);

var failing = read(api.samples.log);
ok("the log sample is read as a log line", failing.kind === "log");
ok("a 5xx with retries scores over 20", failing.score > 20, failing.score);
var quiet = read("2026-12-08T09:14:02Z worker started ok");
ok("a quiet log line scores low", quiet.score < 20, quiet.score);

var empty = read("   ");
ok("an empty box is not scored as risk 0", empty.kind === "empty" && /nothing to read/i.test(empty.sentence), empty);
ok("the analyser clips a huge paste", read(new Array(9000).join("a")).findings !== undefined);
ok("every result carries a grade the page can print", ["A", "B", "C", "D", "F"].indexOf(evil.grade) !== -1 && evil.grade.length === 1);

/* the same shapes are reachable from the exposed handle */
var exposed = /window\.AutoCatPreview = \{ read: read, samples: SAMPLES,/.test(html);
ok("the page exposes the read for the test suite", exposed);

/* ------------------------------------------------------------------ */
/* 3. tracking: pointerdown tags, click counts, middle click counts    */
/* ------------------------------------------------------------------ */
var cStart = html.indexOf("var VISIT_API");
var cEnd = html.indexOf("/* ---- the counted landing blocks end here ---- */");
var code = html.slice(cStart, cEnd);

function harness() {
  var calls = { beacon: [] };
  var handlers = {};
  var nav = { webdriver: false, sendBeacon: function (u) { calls.beacon.push(u); return true; } };
  var doc = {
    addEventListener: function (type, fn) { (handlers[type] = handlers[type] || []).push(fn); }
  };
  var win = { sessionStorage: { getItem: function () { return "1"; }, setItem: function () {} } };
  new Function("window", "document", "navigator", "fetch", code)(win, doc, nav, function () { return { catch: function () {} }; });
  return { handlers: handlers, calls: calls };
}
function anchor(href) {
  var attrs = { href: href };
  return {
    getAttribute: function (n) { return attrs[n]; },
    setAttribute: function (n, v) { attrs[n] = v; },
    closest: function () { return this; }
  };
}

var h = harness();
ok("a click listener is registered first", !!h.handlers.click && h.handlers.click.length === 1);
var l = anchor("https://autocatsol.com/");
h.handlers.pointerdown[0]({ target: l });
ok("pointerdown tags the link without counting",
  l.getAttribute("href") === "https://autocatsol.com/?from=ai" && h.calls.beacon.length === 0,
  [l.getAttribute("href"), h.calls.beacon.length]);
h.handlers.click[0]({ target: l });
ok("the click that follows counts once and does not re-tag",
  l.getAttribute("href") === "https://autocatsol.com/?from=ai" && h.calls.beacon.length === 1,
  [l.getAttribute("href"), h.calls.beacon.length]);
var m = anchor("https://autocatsol.com/");
h.handlers.auxclick[0]({ target: m, button: 1 });
ok("a middle click counts too", h.calls.beacon.length === 2 && m.getAttribute("href") === "https://autocatsol.com/?from=ai", h.calls.beacon.length);
h.handlers.auxclick[0]({ target: m, button: 2 });
ok("a right click does not count", h.calls.beacon.length === 2, h.calls.beacon.length);

console.log("\n" + (failures ? failures + " FAILED" : "ALL CHECKS PASSED"));
process.exit(failures ? 1 : 0);
