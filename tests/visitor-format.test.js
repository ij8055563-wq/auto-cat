#!/usr/bin/env node
/* =====================================================================
   Tests for the compact visitor counter that rides in index.html.

   The page is a single static file, so the formatter and the badge model
   live inside it. This test extracts that one marked block from
   index.html (single source of truth, no duplicate copy to drift) and
   checks the K / M / B boundaries plus the exact-number tooltip.

   Run:  node tests/visitor-format.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var assert = require("assert");

var html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
var block = html.match(/\/\* >>> compact-count[\s\S]*?\/\* <<< compact-count \*\//);
assert(block, "index.html must carry the compact-count block");

var load = new Function("window", block[0] + "\nreturn window.AutoCatCount;");
var api = load({});
assert(typeof api.compact === "function", "AutoCatCount.compact must be exposed");
assert(typeof api.visitBadge === "function", "AutoCatCount.visitBadge must be exposed");

var compact = api.compact;
var failures = 0;

function check(label, actual, expected) {
  var ok = actual === expected;
  if (!ok) failures++;
  console.log((ok ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) +
    (ok ? "" : " (expected " + JSON.stringify(expected) + ")"));
}

/* ---- below 1,000: plain integer ---- */
check("compact(0)", compact(0), "0");
check("compact(7)", compact(7), "7");
check("compact(999)", compact(999), "999");
check("compact(999.4) rounds to an integer", compact(999.4), "999");

/* ---- K: 1,000 ~ 999,999, one decimal, trailing .0 dropped ---- */
check("compact(1000)", compact(1000), "1K");
check("compact(1099) drops the .0", compact(1099), "1.1K");
check("compact(1234)", compact(1234), "1.2K");
check("compact(1250)", compact(1250), "1.3K");
check("compact(12000) has no decimal", compact(12000), "12K");
check("compact(12345)", compact(12345), "12.3K");
check("compact(999949)", compact(999949), "999.9K");
check("compact(999950) carries to M", compact(999950), "1M");
check("compact(999999) carries to M", compact(999999), "1M");

/* ---- M: 1,000,000 ~ 999,999,999 ---- */
check("compact(1000000)", compact(1000000), "1M");
check("compact(1200000)", compact(1200000), "1.2M");
check("compact(1234567)", compact(1234567), "1.2M");
check("compact(15000000)", compact(15000000), "15M");
check("compact(999999999) carries to B", compact(999999999), "1B");

/* ---- B and beyond ---- */
check("compact(1000000000)", compact(1000000000), "1B");
check("compact(1200000000)", compact(1200000000), "1.2B");
check("compact(1500000000)", compact(1500000000), "1.5B");
check("compact(2500000000000)", compact(2500000000000), "2.5T");

/* ---- odd input still renders something sane ---- */
check("compact(undefined)", compact(undefined), "0");
check("compact(NaN)", compact(NaN), "0");

/* ---- the badge model: compact face, exact tooltip ---- */
var model = api.visitBadge({ ok: true, today: 1234, total: 1500000 });
check("badge keeps the compact face", /<b>1\.2K<\/b> today/.test(model.html) && /<b>1\.5M<\/b> all time/.test(model.html), true);
check("badge tooltip carries the exact numbers",
  model.title.indexOf("1,234") !== -1 && model.title.indexOf("1,500,000") !== -1, true);
check("badge label carries the exact numbers",
  model.label.indexOf("1,234") !== -1 && model.label.indexOf("1,500,000") !== -1, true);

var small = api.visitBadge({ ok: true, today: 42, total: 987 });
check("below 1,000 the badge is not abbreviated", /<b>42<\/b> today/.test(small.html) && /<b>987<\/b> all time/.test(small.html), true);

/* ---- the page paints through the model, not around it ---- */
check("paint() renders model.html", /badge\.innerHTML = model\.html;/.test(html), true);
check("paint() sets the exact title", /badge\.title = model\.title;/.test(html), true);

if (failures) {
  console.error("\n" + failures + " check(s) failed");
  process.exit(1);
}
console.log("\nAll visitor-format checks passed.");
