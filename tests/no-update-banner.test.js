#!/usr/bin/env node
/* =====================================================================
   Tests for the removed new-build bar (2026-12-07).

   What used to happen: index.html polled version.json every two minutes and
   compared it with a hard-coded BUILD string. Whenever the two drifted — and
   they had drifted since live9a — the tab reloaded itself once and then put a
   purple pill on screen:

       🆕 New build 2026-12-07-live14a is live — load the upgrade

   The owner asked for it gone, so the bar, its CSS, the poll and the
   self-reload were all deleted. These checks keep them deleted, and make sure
   the shell that the 46 tools ride on is still intact.

   Run:  node tests/no-update-banner.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var root = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(root, "index.html"), "utf8");

var failures = 0;
function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label + (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}
function check(label, actual, expected) {
  var good = actual === expected;
  if (!good) failures++;
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) +
    (good ? "" : " (expected " + JSON.stringify(expected) + ")"));
}
function count(needle) {
  return (html.split(needle).length - 1);
}

/* ---------------- 1. no markup left to show ---------------- */
["updateBar", "updateText", "updateNow", "updateClose"].forEach(function (id) {
  check('no element id="' + id + '"', count('id="' + id + '"'), 0);
});
check("no update-bar class in the markup", count('class="update-bar"'), 0);
check("no ub-x dismiss button", count("ub-x"), 0);

/* ---------------- 2. no CSS left to position it ---------------- */
check("no .update-bar selector", count(".update-bar"), 0);

/* ---------------- 3. no copy left to read ---------------- */
check('no "is live — load the upgrade"', count("is live — load the upgrade"), 0);
check('no "is live — reloading to it now"', count("is live — reloading to it now"), 0);
check('no "the tools got an upgrade"', count("the tools got an upgrade"), 0);

/* ---------------- 4. no poll, no self-reload ---------------- */
check("the shell does not fetch version.json", count('fetch("version.json'), 0);
check("no checkBuild function", count("function checkBuild"), 0);
check("no build timer", count("setInterval(checkBuild"), 0);
check("no build setTimeout", count("setTimeout(checkBuild"), 0);
check("no reload-loop key", count("autocat_build_reload"), 0);
check("no AutoCatCheckBuild hook", count("window.AutoCatCheckBuild"), 0);
check("no showBar helper", count("function showBar"), 0);
check("no reloadTo helper", count("function reloadTo"), 0);
/* the only same-page navigation the shell may do is the #hash jump, so a
   bare location.replace in the shell would be the old self-reload coming back */
check("the shell never replaces the location", count("location.replace("), 0);

/* ---------------- 5. the rest of the shell is untouched ---------------- */
ok("the live refresh registry is still exported", html.indexOf("window.AutoCatLive = {") !== -1);
ok("panels still register refresh hooks", (html.match(/add\("/g) || []).length >= 5);
ok("the LIVE toggle survived", html.indexOf('id="liveToggle"') !== -1);
ok("the dropdown header survived", html.indexOf('class="nav-links"') !== -1);
ok("the toast region survived", html.indexOf('id="toast"') !== -1);
ok("the 71-tool navigation count survived", html.indexOf("🤖 171 Tools") !== -1 && html.indexOf("🤖 61 Tools") === -1);
ok("the build stamp still names this build", html.indexOf('content="2026-12-08-live19c"') !== -1);
ok("BUILD in the shell matches version.json", html.indexOf('var BUILD = "2026-12-08-live19c";') !== -1);

/* ---------------- 6. only index.html ever carried the bar ---------------- */
fs.readdirSync(root).filter(function (f) {
  return /\.html$/.test(f);
}).forEach(function (f) {
  var page = fs.readFileSync(path.join(root, f), "utf8");
  ok("no banner on " + f, page.indexOf('id="updateBar"') === -1 && page.indexOf(".update-bar") === -1);
});

if (failures) {
  console.error("\n" + failures + " no-update-banner check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll no-update-banner checks passed.");
