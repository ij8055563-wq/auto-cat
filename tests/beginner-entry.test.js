#!/usr/bin/env node
/* =====================================================================
   Tests for the 2026-12-08 conversion pass:

     1. index.html — the hero's "1-second safety check" (a second door into
        the same scanner, with three real sample CAs), and the three-step
        quick read that now opens every scan result;
     2. scan/scan.js — the one-click "Save Result Card (PNG)" that every
        /scan/ token page gets from the shared script (so the page HTML that
        tools/build-scan-pages.js writes stays byte-identical);
     3. ai.html — the hand-off above the fold, the three quick doors, and the
        fragment-safe ?from=ai tagging;
     4. the 375px rules that keep the new blocks from overlapping.

   Nothing here calls the network. The two cores are cut out of their files
   and run with stubs, the same way tests/share-card.test.js does it.

   Run:  node tests/beginner-entry.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
var ai = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
var scanJs = fs.readFileSync(path.join(ROOT, "scan", "scan.js"), "utf8");
var scanCss = fs.readFileSync(path.join(ROOT, "scan", "scan.css"), "utf8");
var scanPage = fs.readFileSync(path.join(ROOT, "scan", "bonk.html"), "utf8");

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
function count(hay, needle) { return hay.split(needle).length - 1; }
function between(hay, a, b) {
  var i = hay.indexOf(a);
  if (i === -1) return -1;
  var j = hay.indexOf(b, i);
  return j === -1 ? -1 : j;
}

/* =====================================================================
   1. the hero's 1-second safety check
   ===================================================================== */
var form = (index.match(/<form class="hero-check" id="heroCheck"[\s\S]*?<\/form>/) || [])[0] || "";
ok("the hero carries the 1-second check form", form.length > 0);
ok("the form is a real form (so Enter submits it)", form.indexOf("id=\"heroCheck\"") !== -1 && form.indexOf("type=\"submit\"") !== -1);
ok("the check has its own input id (never the CA copy field)",
  form.indexOf('id="heroCheckInput"') !== -1 && form.indexOf("heroCheckInput") === 0 !== true);
check("the input id appears once on the page", count(index, 'id="heroCheckInput"'), 1);
ok("the input says what an empty box does", /leave it empty for \$AUTOCAT/.test(form));
ok("the button is one tap and says what it does", /Check now/.test(form));

/* it sits after the h1 and before the paragraph, i.e. in the first screen */
var h1At = index.indexOf("Human sleeps.");
var formAt = index.indexOf('id="heroCheck"');
var ledeAt = index.indexOf('<p class="lede">Not just a meme coin');
ok("the check sits under the headline", h1At !== -1 && formAt > h1At, { h1At: h1At, formAt: formAt });
ok("the check comes before the long paragraph", formAt !== -1 && ledeAt > formAt, { formAt: formAt, ledeAt: ledeAt });

/* the samples: three real CAs, and not marked [data-ca] (the CA copy script
   rewrites every [data-ca] element with the project's own address) */
var chips = (form.match(/<button class="hc-chip" type="button" data-hc-ca="([^"]+)" data-hc-sym="([^"]+)">/g) || []);
check("three sample chips", chips.length, 3);
ok("the samples do not use the [data-ca] hook", form.indexOf('data-ca="') === -1);
var BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
var sampleCas = chips.map(function (c) { return (c.match(/data-hc-ca="([^"]+)"/) || [])[1]; });
ok("every sample is a base58 Solana address", sampleCas.every(function (c) { return BASE58.test(c); }), sampleCas);
var scanMints = fs.readdirSync(path.join(ROOT, "scan"))
  .filter(function (f) { return /\.html$/.test(f); })
  .map(function (f) { return fs.readFileSync(path.join(ROOT, "scan", f), "utf8"); });
var sitePages = [index].concat(scanMints);
var missingPages = sampleCas.filter(function (c) { return !sitePages.some(function (h) { return h.indexOf(c) !== -1; }); });
check("every sample CA is one the site already publishes", missingPages.join(","), "");

/* the wiring: one scan function, one scroll, no second fetch */
var wire = (index.match(/beginner entry: the hero 1-second check[\s\S]*?\n  \}\)\(\);/) || [])[0] || "";
ok("the hero form is wired", wire.length > 0);
ok("it calls the same scanner the panel uses", wire.indexOf("window.AutoCatScan(ca)") !== -1);
ok("it walks the reader to the result card", wire.indexOf('getElementById("scanPanel")') !== -1 && wire.indexOf("scrollIntoView") !== -1);
ok("it fills the panel's own input", wire.indexOf("scanInput.value") !== -1);
ok("a bad paste is answered in the hero, not by scrolling",
  wire.indexOf("BASE58.test(ca)") !== -1 && wire.indexOf('hMsg.className = "hc-msg"') !== -1);
check("the wiring adds no fetch of its own", (wire.match(/fetch\(/g) || []).length, 0);

/* an empty box is the cat's own coin — this was a real dead end before */
ok("runScan treats an empty box as $AUTOCAT",
  /const ca = String\(raw \|\| ""\)\.trim\(\) \|\| CA_DEFAULT;/.test(index));

/* =====================================================================
   2. the three-step quick read
   ===================================================================== */
var qblock = index.match(/\/\* >>> quick-read-core[\s\S]*?\/\* <<< quick-read-core \*\//);
ok("index.html carries the quick-read-core block", !!qblock);
var Q = qblock ? new Function("window", qblock[0] + "\nreturn window.AutoCatQuickRead;")({}) : null;
ok("the block exposes the read()", !!Q && typeof Q.read === "function");

if (Q) {
  /* a clean, deep, busy token */
  var good = Q.read({
    mintAuthority: false, freezeAuthority: false, risks: 0, rugged: false,
    liquidityUsd: 1200000, exitImpactPct: 0.42,
    buyPct: 61, trades: 812, volume24hUsd: 980000, priceChange24h: 3.4
  });
  check("three steps, always", good.steps.length, 3);
  check("step 1 asks about supply", good.steps[0].q, "Can they print or freeze?");
  check("both authorities revoked reads good", good.steps[0].value, "Both revoked");
  check("and it is green", good.steps[0].tone, "good");
  check("step 2 asks about the exit", good.steps[1].q, "Can you get out?");
  check("the exit is the $500 impact", good.steps[1].value, "−0.42% on $500");
  ok("the pool depth is named", good.steps[1].note.indexOf("$1.20M") !== -1, good.steps[1].note);
  check("step 3 asks who is buying", good.steps[2].q, "Is anyone buying?");
  check("the buy share leads", good.steps[2].value, "61% buys");
  ok("the tape is named as 5m", good.steps[2].note.indexOf("5m") !== -1, good.steps[2].note);

  /* an open mint is a red flag, in plain words */
  var open = Q.read({ mintAuthority: true, freezeAuthority: false });
  check("an open mint is called out", open.steps[0].value, "Mint still open");
  check("and marked bad", open.steps[0].tone, "bad");
  check("both open is worse", Q.read({ mintAuthority: true, freezeAuthority: true }).steps[0].value, "Mint & freeze open");
  check("only freeze open is named", Q.read({ mintAuthority: false, freezeAuthority: true }).steps[0].value, "Freeze still open");

  /* a missing feed never becomes a number */
  var blind = Q.read({});
  check("no RugCheck report says so", blind.steps[0].value, "Not read");
  check("no pool says so", blind.steps[1].value, "No pool read");
  ok("the exit note refuses to imply 0%", /not 0%/.test(blind.steps[1].note), blind.steps[1].note);
  check("no tape says so", blind.steps[2].value, "Not read");
  check("missing reads are not green", blind.steps.map(function (s) { return s.tone; }).join(","), "wait,wait,wait");

  /* thresholds on the exit */
  check("a $20 floor is a trap", Q.read({ exitImpactPct: 22 }).steps[1].tone, "bad");
  check("8% is a thin pool", Q.read({ exitImpactPct: 9 }).steps[1].tone, "bad");
  check("5% is a warning", Q.read({ exitImpactPct: 5 }).steps[1].tone, "warn");
  check("sells leading is marked down", Q.read({ buyPct: 38, priceChange24h: -2 }).steps[2].tone, "bad");

  /* the markup it injects */
  var html = good.html;
  check("the block marks itself for the style sheet", count(html, 'class="q3"'), 1);
  check("three cells", count(html, '<div class="q3-cell'), 3);
  ok("each cell has a number, a question, a value and a note",
    count(html, 'class="q3-n"') === 3 && count(html, 'class="q3-q"') === 3 &&
    count(html, 'class="q3-v"') === 3 && count(html, 'class="q3-note"') === 3);
  ok("values and notes are escaped", Q.html([{ n: "1", q: "<b>", value: "<i>", note: "&", tone: "good" }])
    .indexOf("&lt;b&gt;") !== -1);
  /* it is the first thing inside the receipt */
  var scanOutMarkup = index.lastIndexOf("'<div class=\"ai-card\">' +");
  var tail = index.slice(scanOutMarkup, scanOutMarkup + 200);
  ok("the quick read opens the receipt", /'<div class="ai-card">' \+\s*\(quick3 \? quick3\.html : ""\)/.test(tail), tail.slice(0, 120));
  ok("it is built from the reads already in hand",
    index.indexOf("exitSim = window.AutoCatExit ? window.AutoCatExit.compute(liq, 500)") !== -1 &&
    index.indexOf("buyPct: m5 ? m5.buyPct : null") !== -1);

  /* the styles: three columns, one on a phone */
  ok("the three cells are a grid", /\.q3\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/.test(index));
  ok("a phone gets one column", /@media \(max-width:720px\)\{ \.q3\{grid-template-columns:1fr/.test(index));
}

/* =====================================================================
   3. the PNG result card on every /scan/ page
   ===================================================================== */
ok("scan.js carries the card core", /\/\* >>> scan-card-core \*\/[\s\S]*?\/\* <<< scan-card-core \*\//.test(scanJs));
ok("the button label is the one the brief asked for", scanJs.indexOf("📸 Save Result Card (PNG)") !== -1);
ok("the button is added by the shared script, not the page HTML",
  scanPage.indexOf("Save Result Card") === -1 && scanJs.indexOf('setAttribute("data-scan-card"') !== -1);
ok("the button joins the existing share row", scanJs.indexOf("copy.parentNode.insertBefore(png, copy.nextSibling)") !== -1);
ok("the card is drawn in the tab", scanJs.indexOf('canvas.getContext("2d")') !== -1 && scanJs.indexOf("canvas.toBlob") !== -1);
ok("nothing is uploaded", !/fetch\(|XMLHttpRequest|sendBeacon/.test(scanJs.slice(scanJs.indexOf("scan-card-core"), scanJs.indexOf("function initShare"))));
ok("the card is 1200x630", /canvas.width = 1200/.test(scanJs) && /canvas.height = 630/.test(scanJs));
ok("the download has a dated file name", /autocat-scan-/.test(scanJs) && /\.png"/.test(scanJs));
ok("scan.css gives the button its own border", scanCss.indexOf(".scan-share .ss-png") !== -1);

/* run the real scan.js with a stub DOM and read the card it would build */
var sandbox = { document: null, window: null };
var fakeDoc = {
  readyState: "complete",
  body: { hasAttribute: function () { return true; } },
  querySelectorAll: function () { return []; },
  querySelector: function () { return null; },
  addEventListener: function () {},
  createElement: function () { return { style: {}, setAttribute: function () {} }; },
  getElementById: function () { return null; }
};
var fakeWin = { AutoCatScanCard: null };
try {
  new Function("window", "document", "navigator", "location", scanJs)(fakeWin, fakeDoc, { clipboard: null }, { origin: "https://autocatsol.com", pathname: "/scan/bonk.html" });
} catch (e) {
  ok("scan.js loads in a stub DOM", false, e.message);
}
var CARD = fakeWin.AutoCatScanCard;
ok("scan.js exposes AutoCatScanCard", !!CARD);
if (CARD) {
  var L = CARD.layout({
    symbol: "bonk", px: 0.00003412, chg24: 4.2, vol24: 125000000, liq: 4200000, cap: 3300000000,
    buys: 12000, sells: 9000, risk: 12, mintAuth: "revoked", freezeAuth: "revoked",
    holders: 851234, rugged: false
  }, "https://autocatsol.com/scan/bonk.html");
  check("the symbol is upper-cased", L.sym, "BONK");
  check("the price is printed", L.price, "$0.00003412");
  check("the change is printed", L.chg, "+4.2%");
  check("an up day is up", L.dir, "up");
  check("four stat cells", L.stats.length, 4);
  check("liquidity reads as money", L.stats[1].v, "$4.2M");
  check("the tape is buys / sells", L.stats[3].v, "12,000 / 9,000");
  check("the risk keeps its score", L.risk.label, "Low 12/100");
  check("a low score is green", L.risk.kind, "ok");
  check("the authorities are on the card", L.auth, "mint revoked · freeze revoked");
  check("holders are on the card", L.holders, "holders 851,234");
  check("the URL drops its scheme", L.url, "autocatsol.com/scan/bonk.html");
  check("the file name is dated and safe", CARD.fileName(L), "autocat-scan-bonk-" + L.date + ".png");
  check("a high risk score is red", CARD.layout({ risk: 62 }).risk.kind, "bad");
  check("no RugCheck report says so on the card", CARD.layout({}).risk.label, "not read");
  check("no tape prints a dash", CARD.layout({}).stats[3].v, "—");

  /* draw it into a recording 2D context */
  var drawn = [];
  var grad = { addColorStop: function () {} };
  var ctx = {
    font: "", fillStyle: "", strokeStyle: "", lineWidth: 1, textAlign: "left", textBaseline: "alphabetic",
    createLinearGradient: function () { return grad; }, createRadialGradient: function () { return grad; },
    fillRect: function () {}, strokeRect: function () {},
    beginPath: function () {}, closePath: function () {}, moveTo: function () {}, lineTo: function () {},
    arcTo: function () {}, fill: function () {}, stroke: function () {},
    measureText: function (s) { return { width: String(s).length * 8 }; },
    fillText: function (s) { drawn.push(String(s)); }
  };
  CARD.draw(ctx, L, 1200, 630);
  ok("the card paints the symbol", drawn.indexOf("$BONK") !== -1, drawn.slice(0, 8));
  ok("the card paints the price", drawn.indexOf("$0.00003412") !== -1);
  ok("the card paints the risk", drawn.indexOf("Low 12/100") !== -1);
  ok("the card paints the site URL", drawn.some(function (s) { return s.indexOf("autocatsol.com") !== -1; }));
  ok("the card says it is not advice", drawn.some(function (s) { return /not financial advice/.test(s); }));
  ok("the card paints a real card's worth of text", drawn.length > 20, drawn.length);
}

/* the builder still reproduces every scan page (the card lives in the script) */
var built = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-scan-pages.js"), "--check"], { cwd: ROOT, encoding: "utf8" });
ok("tools/build-scan-pages.js --check still passes", built.status === 0,
  (built.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 3));

/* =====================================================================
   4. ai.html — the hand-off above the fold
   ===================================================================== */
var hero = (ai.match(/<section class="hero wrap">[\s\S]*?<\/section>/) || [])[0] || "";
ok("the hero exists", hero.length > 0);
var hubAt = hero.indexOf("Open Full 176-Tool Terminal");
ok("the hand-off names the 176-tool terminal", hubAt !== -1);
ok("the old 171-tool label is gone", ai.indexOf("171-Tool") === -1 && ai.indexOf("<b>171 tools</b>") === -1);
var heroLede = hero.indexOf('<p class="lede">');
ok("the hand-off is above the paragraph", hubAt !== -1 && heroLede > hubAt, { hubAt: hubAt, lede: heroLede });
ok("the hand-off is the primary button", /class="btn btn-primary btn-hub" href="https:\/\/autocatsol\.com\/"/.test(hero));
check("the hand-off appears four times (hero, instant result, middle, closing CTA)", count(ai, "Open Full 176-Tool Terminal"), 4);

/* the three doors under the hand-off: the free dev shelf, the one-second risk
   read and the AI bot. They were deep links into the terminal's sections
   until 2026-12-10; the campaign's 390px first screen converts better on a
   shelf the reader can open without an install, and the Hindi hub sits on the
   line right under them. */
var quick = (hero.match(/<nav class="quick"[\s\S]*?<\/nav>/) || [""])[0] || "";
var doors = (quick.match(/<a href="([^"]+)"/g) || []).map(function (d) { return d.slice(9, -1); });
check("three doors under the hand-off", doors.length, 3);
/* 2026-12-18: the bot door names itself (?start=web_scan); a bare link was
   counted as `direct` at the bot, the bucket the funnel compares against. */
check("the doors open the dev shelf, the risk read and the bot",
  doors.join(","), "/dev/,/scan/,https://t.me/autocat_sol_ai_bot?start=web_scan");
ok("the dev shelf door exists on disk", fs.existsSync(path.join(ROOT, "dev", "index.html")));
ok("the risk-read door exists on disk", fs.existsSync(path.join(ROOT, "scan", "index.html")));
ok("the Hindi hub sits on its own line under the doors",
  /class="hero-lang"[\s\S]*?href="\/hi\/guides\/"[\s\S]*?href="\/hi\/dev\/"[\s\S]*?href="\/qa\/"/.test(hero),
  (hero.match(/<p class="hero-lang">[\s\S]*?<\/p>/) || [""])[0].slice(0, 160));
ok("the doors and that line stay in the page's own vocabulary",
  !/(crypto|token|coin|wallet|rug|solana|memecoin|profit|investment)/i.test(quick + (hero.match(/<p class="hero-lang">[\s\S]*?<\/p>/) || [""])[0]));
ok("the doors are not primary buttons (the ad-review CTA test stays true)",
  (quick.match(/<a href="[^"]+" class="btn/) || []).length === 0);

/* 375px: the nav hand-off used to run 13px past the right edge */
ok("a 520px breakpoint exists for the phone", /@media \(max-width:520px\)\{/.test(ai));
ok("the phone keeps the brand mark but drops its sub-label", /\.brand>span:last-child\{display:none\}/.test(ai));
ok("the phone never gets a cut-off hand-off", /\.nav \.btn\{margin-left:auto;padding:9px 12px;font-size:12\.5px\}/.test(ai));
ok("the quick doors stack on a phone", /\.quick\{grid-template-columns:1fr/.test(ai));

/* the click tag keeps a deep link's fragment behind the query */
var tagStart = ai.indexOf("var VISIT_API");
var tagEnd = ai.indexOf("/* ---- the counted landing blocks end here ---- */");
var tagger = tagStart === -1 || tagEnd <= tagStart ? "" : ai.slice(tagStart, tagEnd);
ok("the click tagger is still on the page", tagger.length > 0);
(function () {
  if (!tagger) return;
  var handlers = [];
  var doc = { addEventListener: function (t, fn) { if (t === "click") handlers.push(fn); } };
  var nav = { webdriver: true, sendBeacon: function () { return true; } };
  var win = { sessionStorage: { getItem: function () { return "1"; }, setItem: function () {} } };
  var noFetch = function () { return { catch: function () {} }; };
  new Function("window", "document", "navigator", "fetch", tagger)(win, doc, nav, noFetch);
  function link(href) {
    var a = { href: href };
    return {
      getAttribute: function (n) { return a[n]; },
      setAttribute: function (n, v) { a[n] = v; },
      closest: function () { return this; },
      href: function () { return a.href; }
    };
  }
  var deep = link("https://autocatsol.com/#scanPanel");
  handlers[0]({ target: deep });
  check("a deep link keeps its fragment", deep.getAttribute("href"), "https://autocatsol.com/?from=ai#scanPanel");
  var plain = link("https://autocatsol.com/");
  handlers[0]({ target: plain });
  check("a plain hand-off is still tagged", plain.getAttribute("href"), "https://autocatsol.com/?from=ai");
  var already = link("https://autocatsol.com/?from=ai#hotmovers");
  handlers[0]({ target: already });
  check("an already-tagged deep link is left alone", already.getAttribute("href"), "https://autocatsol.com/?from=ai#hotmovers");
})();

/* =====================================================================
   5. the new blocks never push a 375px phone sideways
   ===================================================================== */
ok("the hero check rules exist", /\.hero-check\{/.test(index));
ok("the check input can shrink", /\.hc-row input\{[^}]*min-width:0/.test(index));
ok("the check row wraps", /\.hc-row\{[^}]*flex-wrap:wrap/.test(index));
ok("a phone gets a full-width check input and button",
  /@media \(max-width:640px\)\{[\s\S]*?\.hc-row input\{flex:1 1 100%/.test(index) &&
  /\.hc-row \.btn\{width:100%/.test(index));
ok("the samples wrap instead of scrolling", /\.hc-samples\{[^}]*flex-wrap:wrap/.test(index));
ok("nothing in the new blocks has a fixed px width",
  !/hc-chip\{[^}]*width:\d+px/.test(index) && !/q3-cell\{[^}]*width:\d+px/.test(index));
ok("the image card's button sits in the wrapping share row", scanCss.indexOf(".scan-share .ss-row{display:flex;flex-wrap:wrap") !== -1);
/* found at 375px on 2026-12-08: a 44-char mint inside a sentence pushed every
   /scan/ page 39px sideways (scrollWidth 414 on a 375 phone) */
ok("a long mint address cannot push a scan page sideways",
  /\.article p,\.article li,[^{]*\{overflow-wrap:anywhere\}/.test(scanCss));

if (failures) {
  console.log("\n" + failures + " check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll beginner-entry checks passed.");
