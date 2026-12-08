#!/usr/bin/env node
/* =====================================================================
   Tests for the arena mini chart (paper trading: price line + average
   entry).  The pure geometry lives in arena-features.js between the
   paper-chart-core markers, so it runs here with fixture ticks; the
   markup, the CSS and the two hook points are checked on the real files.

   Run:  node tests/arena-chart.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var root = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
var js = fs.readFileSync(path.join(root, "assets", "js", "arena-features.js"), "utf8");

var failures = 0;
function pass(label) { console.log("PASS  " + label); }
function fail(label, detail) {
  failures++;
  console.log("FAIL  " + label + (detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}
function ok(label, cond, detail) { if (cond) pass(label); else fail(label, detail); }
function eq(label, actual, expected) { ok(label, actual === expected, actual); }

/* ---------- the page carries a real canvas, not an image ---------- */
var arena = html.slice(html.indexOf('<section id="arena"'), html.indexOf("<!-- ================= WEEKLY ARENA HALL OF FAME"));
ok("the arena section exists", arena.length > 2000, arena.length);
ok("the arena has the mini-chart canvas", /<canvas[^>]*id="arChart"[^>]*>/.test(arena));
ok("the canvas is 110px tall", /height="110"/.test(arena.split('id="arChart"')[1].slice(0, 200)));
ok("the canvas announces itself as a picture", /<canvas[^>]*id="arChart"[^>]*role="img"/.test(arena));
ok("the chart sits under the coin cards", arena.indexOf('id="arMarkets"') < arena.indexOf('id="arChart"'));
ok("the chart comes before the amount step", arena.indexOf('id="arChart"') < arena.indexOf('id="arAmounts"'));
ok("the head names the picked coin", /id="arChartSym"/.test(arena));
ok("the head carries the window label", /id="arChartWin"/.test(arena));
ok("the head carries the current price", /id="arChartNow"/.test(arena));
ok("the legend carries the average entry", /id="arChartEntryTxt"/.test(arena));

/* ---------- the CSS draws the frame, the dashes and the colours ---------- */
ok("the chart panel has its own rules", /\.arena-chart\{/.test(html));
ok("the canvas is a block of 110px", /\.ac-canvas\{[^}]*height:110px/.test(html));
ok("the legend dash uses the current colour", /\.ac-legend i\{[^}]*dashed currentColor/.test(html));
ok("a winning average entry is green", /\.ac-legend\.up\{color:var\(--green\)\}/.test(html));
ok("a losing average entry is red", /\.ac-legend\.down\{color:#ff7b7b\}/.test(html));
ok("the head price is coloured by direction", /\.ac-now\.up\{color:var\(--green\)\}/.test(html) && /\.ac-now\.down\{color:#ff7b7b\}/.test(html));
ok("phones get a slightly shorter canvas", /@media \(max-width:520px\)\{\s*\.ac-canvas\{height:100px\}/.test(html));

/* ---------- the module keeps 40 ticks and repaints on the same hooks ---------- */
ok("forty ticks is the cap", /var MAX_TICKS = 40;/.test(js));
ok("a long silence breaks the line", /var HIST_GAP_MS = 90000;/.test(js));
ok("a tick is pushed inside the refresh round", /pushTick\(fresh\);/.test(js) && js.indexOf("pushTick(fresh)") > js.indexOf("await Promise.all"));
ok("the refresh records which feeds answered", /var got = 0, missed = 0, fresh = \{\};/.test(js));
ok("the render repaints the chart", /paintChart\(\);\n  \}/.test(js));
ok("the chart redraws on resize", /addEventListener\("resize", paintChart/.test(js));
ok("the chart follows its own width", /new ResizeObserver\(paintChart\)/.test(js));
ok("the arena API exposes a repaint", /start: START,\s*\n\s*paint: paintChart,/.test(js));
ok("the average entry is drawn dashed", /setLineDash\(\[5, 4\]\)/.test(js));
ok("no third-party chart library", !/chart\.js|Chart\.js|chartjs|d3\.|highcharts|echarts|cdn\./i.test(js));
ok("the canvas text is updated only when it changes", /function setText\(node, value\)/.test(js) && /chartCache\[node\.id\] === value/.test(js));
ok("the picture gets a sentence for screen readers", /cv\.setAttribute\("aria-label", summary\)/.test(js));

/* ---------- the pure geometry, run with fixture ticks ---------- */
var block = js.match(/\/\* >>> paper-chart-core[\s\S]*?\/\* <<< paper-chart-core \*\//);
ok("arena-features.js carries the paper-chart-core block", !!block);
if (block) {
  var core = new Function(block[0] + "\nreturn { chartSeries: chartSeries, chartSegments: chartSegments, chartDomain: chartDomain, chartPoint: chartPoint, chartSummary: chartSummary };")();

  var raw = [[1000, 10], [2000, 0], [3000, 12], ["x", 5], [4000, 11], [5000, -3]];
  var series = core.chartSeries(raw, 40);
  eq("series drops a zero, a negative and a broken row", series.length, 3);
  eq("series keeps the price", series[1].p, 12);
  eq("series keeps the tick time", series[2].t, 4000);

  var many = [];
  for (var i = 0; i < 60; i += 1) many.push([i * 15000, 10 + i]);
  eq("series caps at the tick window", core.chartSeries(many, 40).length, 40);
  eq("series keeps the newest ticks", core.chartSeries(many, 40)[39].p, 69);
  eq("a missing history is not an error", core.chartSeries(undefined, 40).length, 0);

  var pts = [{ t: 0, p: 10 }, { t: 15000, p: 11 }, { t: 30000, p: 12 }, { t: 200000, p: 13 }];
  var segs = core.chartSegments(pts, 90000);
  eq("a 170s silence splits the line", segs.length, 2);
  eq("the first run ends at the last tick before the gap", segs[0][1], 2);
  eq("the second run starts after the gap", segs[1][0], 3);
  eq("a continuous series is one run", core.chartSegments(pts.slice(0, 3), 90000).length, 1);
  eq("no ticks means no runs", core.chartSegments([], 90000).length, 0);

  var domIn = core.chartDomain(pts, 0);
  ok("the domain surrounds the ticks", domIn.lo < 10 && domIn.hi > 13, domIn);
  var domOut = core.chartDomain(pts, 4);
  ok("a far below average entry stays on screen", domOut.lo < 4, domOut);
  var domAbove = core.chartDomain(pts, 40);
  ok("a far above average entry stays on screen", domAbove.hi > 40, domAbove);
  eq("no ticks and no position has no domain", core.chartDomain([], 0), null);
  var flat = core.chartDomain([{ t: 0, p: 5 }, { t: 1, p: 5 }], 0);
  ok("a flat line still gets a height", flat.hi > flat.lo, flat);

  var box = { w: 300, h: 100, l: 4, r: 50, t: 10, b: 8 };
  var top = core.chartPoint(0, 2, domIn.hi, box, domIn);
  var bottom = core.chartPoint(0, 2, domIn.lo, box, domIn);
  ok("a higher price is higher on the canvas", top.y < bottom.y, [top.y, bottom.y]);
  var first = core.chartPoint(0, 3, 10, box, domIn);
  var last = core.chartPoint(2, 3, 10, box, domIn);
  ok("the newest tick sits at the right edge", last.x > first.x && last.x <= box.w, [first.x, last.x]);
  ok("the plot keeps its right margin", last.x <= box.w - box.r + 0.001, last.x);
  var single = core.chartPoint(0, 1, 10, box, domIn);
  ok("one tick sits in the middle", Math.abs(single.x - (box.l + (box.w - box.l - box.r) / 2)) < 0.001, single.x);

  var said = core.chartSummary("AUTOCAT", pts, 11, 13);
  ok("the summary names the coin", said.indexOf("AUTOCAT") === 0, said);
  ok("the summary says the tick count", /4 ticks/.test(said), said);
  ok("the summary gives the move", /up 30\.0%/.test(said), said);
  ok("the summary reads the average entry", /average entry is \$11/.test(said), said);
  var noPos = core.chartSummary("SOL", pts, 0, 13);
  ok("with no position the summary says so", /No open position/.test(noPos), noPos);
  var empty = core.chartSummary("BTC", [], 0, 0);
  ok("an empty chart says it is waiting", /no price ticks yet/.test(empty), empty);
}

console.log(failures ? "\n" + failures + " check(s) failed." : "\nAll arena-chart checks passed.");
process.exit(failures ? 1 : 0);
