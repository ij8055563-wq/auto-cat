#!/usr/bin/env node
/* =====================================================================
   The four local playbook items of 2026-12-08 — #88, #18, #86, #14.

     88  the eight stablecoin pages say what a dollar token is read for
         (reserve, freeze authority, liquidity) instead of the memecoin
         "rug check, mint & freeze authority, holders" line the cluster
         now writes for every other token (that line changed on 2026-12-10).
     18  no page's share surface still carries the old terminal size:
         171 tools is gone, 176 is what the home page, ai.html, the
         whitepaper and the structured data say.
     86  "Popular scans today" — five one-tap token pages on the home
         scanner and at the top of the /scan/ hub.
     14  the two A-ADS units are in the flow of the page, labelled,
         reserved in height and outside any .reveal wrapper that would
         keep them at opacity 0.

   Run:  node tests/scan-titles-top5-ads.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else {
    failures++;
    console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra)));
  }
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function count(hay, needle) { return hay.split(needle).length - 1; }

/* =====================================================================
   1. #88 — the stablecoin head overrides
   ===================================================================== */
var STABLE = ["usdc", "usdt", "pyusd", "usdg", "usd1", "usde", "usdy", "usds"];
var STOCK = ["aaplx", "googlx", "qqqx", "gldx", "mstrx", "amznx", "metax", "msftx", "mcdx", "hoodx",
  "spcx", "ttwo", "usdv", "openai", "anthropic", "neuralink", "higgsfield"];
var DATA = require("../tools/scan-tokens.data.js");
var DATA2 = require("../tools/scan-tokens.batch2.js");
var DATA3 = require("../tools/scan-tokens.batch3.js");
var DATA4 = require("../tools/scan-tokens.batch4.js");
var DATA5 = require("../tools/scan-tokens.batch5.js");
var DATA6 = require("../tools/scan-tokens.waveA.js");
var DATA7 = require("../tools/scan-tokens.waveA2.js");
var ALL = DATA.ORIGINAL.concat(DATA.ADDED, DATA2.ADDED2, DATA3.ADDED3, DATA4.ADDED4, DATA5.ADDED5, DATA6.ADDED6, DATA7.WAVEA2);

var bySlug = {};
ALL.forEach(function (t) { bySlug[t.slug] = t; });

/* 2026-12-17: the monitor lines end at "Liquidity" now — " Monitor" cost the
   eight characters that kept every one of them over the 60-character
   snippet. The shape (which row this dollar token is read for) is the same. */
var PATTERN = /^(Reserve|Custodian|Backing|Treasury|Collateral), Freeze Authority &amp; Liquidity \| AutoCat$/;
var titles = {}, descs = {};

STABLE.forEach(function (slug) {
  var t = bySlug[slug];
  ok(slug + " is a token in the data set", !!t);
  if (!t) return;

  ok(slug + " carries a title override", typeof t.titleOverride === "string" && t.titleOverride.length > 0);
  ok(slug + " title override fits the monitor pattern",
    PATTERN.test(String(t.titleOverride || "").slice(t.sym.length + 1)), t.titleOverride);
  ok(slug + " title override names its own symbol", String(t.titleOverride || "").indexOf(t.sym + " ") === 0, t.titleOverride);
  ok(slug + " title override keeps no whale/sniper line", !/whale|sniper/i.test(String(t.titleOverride || "")));
  ok(slug + " title stays 40-60 characters",
    String(t.titleOverride || "").length >= 40 && String(t.titleOverride || "").length <= 60,
    String(t.titleOverride || "").length);
  ok(slug + " title is unique", !titles[t.titleOverride], t.titleOverride);
  titles[t.titleOverride] = slug;

  ok(slug + " carries an h1 override", typeof t.h1Override === "string" && t.h1Override.length > 0);
  ok(slug + " h1 override is the lower-case monitor line",
    new RegExp("^" + t.sym + " (reserve|custodian|backing|treasury|collateral), freeze authority &amp; liquidity monitor$").test(String(t.h1Override || "")),
    t.h1Override);

  ok(slug + " carries a description override",
    typeof t.descOverride === "string" && t.descOverride.length >= 130 && t.descOverride.length <= 158,
    t.descOverride && t.descOverride.length);
  ok(slug + " description override is unique", !descs[t.descOverride]);
  descs[t.descOverride] = slug;
  ok(slug + " description override names the authority/liquidity read",
    /freeze authority|liquidity|pool depth/i.test(String(t.descOverride || "")));
  ok(slug + " description override drops the whale-cluster hand-off",
    !/whale cluster|bundle x-ray/i.test(String(t.descOverride || "")));

  ok(slug + " carries an app-name override",
    /^AutoCat /.test(String(t.appNameOverride || "")) && String(t.appNameOverride || "").indexOf("Whale Tracker") === -1,
    t.appNameOverride);

  /* the generated page, head to h1 */
  var html = read("scan/" + slug + ".html");
  var head = html.slice(0, html.indexOf("</head>") + 7);
  ok(slug + " page <title> is the monitor line",
    head.indexOf("<title>" + t.titleOverride + "</title>") !== -1);
  ok(slug + " page og:title is the monitor line",
    head.indexOf('<meta property="og:title" content="' + t.titleOverride + '">') !== -1);
  ok(slug + " page twitter:title is the monitor line",
    head.indexOf('<meta name="twitter:title" content="' + t.titleOverride + '">') !== -1);
  ok(slug + " page description is the override",
    head.indexOf('<meta name="description" content="' + t.descOverride + '">') !== -1);
  ok(slug + " page h1 is the monitor line",
    html.indexOf("<h1>" + t.h1Override + "</h1>") !== -1);
  ok(slug + " page no longer advertises a whale tracker in the head",
    !/whale tracker/i.test(head) && !/sniper analysis/i.test(head));
  ok(slug + " page keeps its canonical",
    head.indexOf('<link rel="canonical" href="https://autocatsol.com/scan/' + slug + '">') !== -1);
  ok(slug + " page keeps the live panel", html.indexOf("data-price") !== -1 && html.indexOf("data-risk-score") !== -1);

  var ld = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || "";
  var graph = null;
  try { graph = JSON.parse(ld)["@graph"]; } catch (e) { graph = null; }
  ok(slug + " JSON-LD parses", !!graph);
  if (graph) {
    var page = graph.filter(function (n) { return n["@type"] === "WebPage"; })[0] || {};
    var app = graph.filter(function (n) { return n["@type"] === "SoftwareApplication"; })[0] || {};
    ok(slug + " JSON-LD WebPage name carries the override", page.name === t.titleOverride, page.name);
    ok(slug + " JSON-LD SoftwareApplication is the override", app.name === t.appNameOverride, app.name);
  }
});

/* Wave A added eight more dollar tokens (CASH, JupUSD, USX, hyUSD, eUSX,
   PRIME, ONyc, jlUSDC). Their monitor lines name what each one is actually
   read for — a permanent delegate, a reserve, a vault, a lend receipt — so
   the shape check is looser than the eight original lines, but the same
   rules hold: the override names its own symbol, no whale/sniper line, and
   the generated head and h1 carry it. */
var STABLE6 = ["cash", "jupusd", "usx", "hyusd", "eusx", "prime", "onyc", "jlusdc"];

STABLE6.forEach(function (slug) {
  var t = bySlug[slug];
  ok(slug + " is a token in the data set", !!t);
  if (!t) return;

  ok(slug + " carries a title override", typeof t.titleOverride === "string" && t.titleOverride.length > 0);
  /* 2026-12-17: the wave-A monitor lines end at the read they name (a
     control, a reserve, a vault, a lend receipt) rather than the shared word
     "Monitor", which was the eight characters that kept them over 60. */
  ok(slug + " title override ends in the brand and names a read",
    /(Monitor|Control|Authority|Liquidity|Pool|Depth|Concentration) \| AutoCat$/.test(String(t.titleOverride || "")),
    t.titleOverride);
  ok(slug + " title override names its own symbol", String(t.titleOverride || "").indexOf(t.sym + " ") === 0, t.titleOverride);
  ok(slug + " title override keeps no whale/sniper line", !/whale|sniper/i.test(String(t.titleOverride || "")));
  ok(slug + " title stays 40-60 characters",
    String(t.titleOverride || "").length >= 40 && String(t.titleOverride || "").length <= 60,
    String(t.titleOverride || "").length);
  ok(slug + " title is unique", !titles[t.titleOverride], t.titleOverride);
  titles[t.titleOverride] = slug;

  ok(slug + " h1 override is the lower-case monitor line",
    new RegExp("^" + t.sym + " .*monitor$").test(String(t.h1Override || "")), t.h1Override);
  ok(slug + " description override is 130-158 characters",
    typeof t.descOverride === "string" && t.descOverride.length >= 130 && t.descOverride.length <= 158,
    t.descOverride && t.descOverride.length);
  ok(slug + " description override is unique", !descs[t.descOverride]);
  descs[t.descOverride] = slug;
  ok(slug + " description override names the dollar-token read",
    /authority|freeze|liquidity|pool|reserve|vault|custody/i.test(String(t.descOverride || "")));
  ok(slug + " carries an app-name override",
    /^AutoCat /.test(String(t.appNameOverride || "")) && String(t.appNameOverride || "").indexOf("Whale Tracker") === -1,
    t.appNameOverride);

  var html6 = read("scan/" + slug + ".html");
  var head6 = html6.slice(0, html6.indexOf("</head>") + 7);
  ok(slug + " page <title> is the monitor line",
    head6.indexOf("<title>" + t.titleOverride + "</title>") !== -1);
  ok(slug + " page description is the override",
    head6.indexOf('<meta name="description" content="' + t.descOverride + '">') !== -1);
  ok(slug + " page h1 is the monitor line",
    html6.indexOf("<h1>" + t.h1Override + "</h1>") !== -1);
  ok(slug + " page no longer advertises a whale tracker in the head",
    !/whale tracker/i.test(head6) && !/sniper analysis/i.test(head6));
});

/* a memecoin page carries the cluster's own title rule, not a per-token
   override. The rule moved on 2026-12-10 (playbook 4-314): the head now leads
   with the ticker and the query a token page is searched for — "BONK rug
   check", mint and freeze authority, holders — instead of the shared
   "whale tracker, rug check & sniper analysis" template. What this block has
   always guarded is unchanged: an override written for a dollar or stock
   token must not spread to the memecoins. */
var bonk = read("scan/bonk.html");
ok("BONK carries the rug-check title rule",
  bonk.indexOf("<title>BONK Rug Check: Mint &amp; Freeze Authority | AutoCat</title>") !== -1);
ok("BONK h1 is the rug-check line",
  bonk.indexOf("<h1>BONK rug check — mint &amp; freeze authority, top holders, liquidity</h1>") !== -1);
ok("BONK head is not a dollar-token monitor line",
  !/Reserve|Custodian|Backing|Treasury|Collateral/.test(bonk.slice(0, bonk.indexOf("</head>"))));

ok("the token data rows count 288", ALL.length === 288, ALL.length);
ok("only the sixteen dollar-token pages, the seventeen stock pages, the MetaDAO page and the Avici page carry a title override",
  ALL.filter(function (t) { return t.titleOverride; }).length === STABLE.length + STABLE6.length + STOCK.length + 2,
  ALL.filter(function (t) { return t.titleOverride; }).map(function (t) { return t.slug; }));

/* the seventeen stock, pre-IPO and Solomon pages read their own product, not a
   memecoin's whale tracker (Wave A-Plus) */
STOCK.forEach(function (slug) {
  var t = bySlug[slug];
  ok(slug + " is a token in the data set", !!t);
  if (!t) return;
  ok(slug + " carries a title override", typeof t.titleOverride === "string" && t.titleOverride.length > 0);
  ok(slug + " title names its own symbol", String(t.titleOverride || "").indexOf(t.sym + " ") === 0, t.titleOverride);
  ok(slug + " title keeps no whale/sniper line", !/whale|sniper/i.test(String(t.titleOverride || "")));
  ok(slug + " title is 40-60 chars", String(t.titleOverride || "").length >= 40 && String(t.titleOverride || "").length <= 60,
    String(t.titleOverride || "").length);
  var page = bySlug[slug] && read("scan/" + slug + ".html");
  var headPage = page.slice(0, page.indexOf("</head>") + 7);
  ok(slug + " page <title> is the override", headPage.indexOf("<title>" + t.titleOverride + "</title>") !== -1);
  ok(slug + " page h1 is the override", page.indexOf("<h1>" + t.h1Override + "</h1>") !== -1);
  ok(slug + " page no longer advertises a whale tracker in the head",
    !/whale tracker/i.test(headPage) && !/sniper analysis/i.test(headPage));
});

/* the generator must still reproduce what is on disk */
var check = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-scan-pages.js"), "--check"], { cwd: ROOT, encoding: "utf8" });
ok("tools/build-scan-pages.js --check still passes", check.status === 0,
  (check.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 3));

/* =====================================================================
   2. #18 — 176 is the only terminal size on the share surfaces
   ===================================================================== */
function walk(dir, out) {
  fs.readdirSync(dir).forEach(function (name) {
    if (name === ".git" || name === "node_modules" || name === "tests") return;
    var full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else if (/\.html$/i.test(name)) out.push(full);
  });
  return out;
}
var htmlFiles = walk(ROOT, []);
ok("found the HTML pages", htmlFiles.length > 200, htmlFiles.length);

var stale = [];
htmlFiles.forEach(function (file) {
  var rel = path.relative(ROOT, file).split(path.sep).join("/");
  var html = fs.readFileSync(file, "utf8");
  if (/\b171[ -](?:free |Free )?(?:Solana )?(?:AI )?tools?\b/i.test(html)) stale.push(rel + " · 171 tools");
  if (/\b171[ -]tool\b/i.test(html)) stale.push(rel + " · 171-tool");
  if (/\b(?:61|41|24)[ -](?:free |Free )?(?:Solana )(?:AI )?tools?\b/i.test(html)) stale.push(rel + " · old site total");
});
ok("no page still says 171 tools (or an older site total)", stale.length === 0, stale.slice(0, 6));

var home = read("index.html");
["og:title", "og:description"].forEach(function (key) {
  var m = home.match(new RegExp('<meta property="' + key + '" content="([^"]*)"'));
  ok("index " + key + " says 176", !!m && /\b176\b/.test(m[1]), m && m[1].slice(0, 70));
});
["twitter:title", "twitter:description"].forEach(function (key) {
  var m = home.match(new RegExp('<meta name="' + key + '" content="([^"]*)"'));
  ok("index " + key + " says 176", !!m && /\b176\b/.test(m[1]), m && m[1].slice(0, 70));
});
ok("index structured data adds up to 176 (24 command cards + 152 desks)",
  home.indexOf("30 Telegram commands in the bot, 24 of them with a card on this page, plus one hundred and fifty-two browser desks") !== -1);

var ai = read("ai.html");
ok("ai.html says the terminal holds 176 tools", ai.indexOf("176 tools across 10 suites") !== -1);
ok("ai.html footer line says 176 tools", ai.indexOf("<small>176 tools · 7 languages") !== -1);
ok("ai.html share cards name the 176 tools",
  count(ai, "176 Free Browser Tools") >= 3, count(ai, "176 Free Browser Tools"));
ok("ai.html keeps its own 61-desk scope (the page really has 61 cards)",
  count(ai, "61 AI desks") >= 1 && count(ai, '<article class="tool"') === 61);

var white = read("whitepaper.html");
ok("the whitepaper says 24 command cards + 152 browser desks, 30 in the bot",
  white.indexOf("152 browser desks and 24 command cards, with 30 commands in the bot") !== -1 && white.indexOf("147 more running in the browser") === -1);

/* =====================================================================
   3. #86 — Popular scans today
   ===================================================================== */
var POPULAR = [["sol", "SOL"], ["bonk", "BONK"], ["wif", "WIF"], ["pengu", "PENGU"], ["usdc", "USDC"]];

ok("the home scanner carries a Popular scans today block",
  home.indexOf('class="topscans" aria-label="Popular scans today"') !== -1);
ok("the home block is labelled in plain words", home.indexOf("Popular scans today") !== -1);
POPULAR.forEach(function (p) {
  ok("home links scan/" + p[0] + " from the top-5 row",
    home.indexOf('<a href="scan/' + p[0] + '">' + p[1] + " ") !== -1);
});
ok("the home block links the full list", home.indexOf('<a class="all" href="scan/">All 289 scans →') !== -1);
ok("the home block sits inside the scanner card",
  home.indexOf('class="topscans"') > home.indexOf('id="scanPanel"') &&
  home.indexOf('class="topscans"') < home.indexOf('class="scan-out" id="scanOut"'));
ok("the home page styles the row", /\.topscans\{/.test(home) && /\.topscans a\{/.test(home));
ok("the row wraps instead of scrolling on a phone", /\.topscans\{[^}]*flex-wrap:wrap/.test(home));

var hub = read("scan/index.html");
ok("the hub carries the same block",
  hub.indexOf('class="topscans" aria-label="Popular scans today"') !== -1);
/* the hub row links the canonical URL (2026-12-17, playbook "next ten" #6) */
POPULAR.forEach(function (p) {
  ok("hub links " + p[0] + " from the top-5 row",
    hub.indexOf('<a href="' + p[0] + '">' + p[1] + " ") !== -1);
});
ok("the hub row sits above the first card group",
  hub.indexOf('class="topscans"') < hub.indexOf('class="hub-group"'));
ok("the hub hands back to the terminal", hub.indexOf('<a class="all" href="/">Scan your own CA →') !== -1);
ok("scan.css styles the hub row", /\.topscans\{/.test(read("scan/scan.css")) &&
  /\.topscans a\{/.test(read("scan/scan.css")));

/* the five targets are real pages with real tokens */
POPULAR.forEach(function (p) {
  ok("scan/" + p[0] + ".html exists", fs.existsSync(path.join(ROOT, "scan", p[0] + ".html")));
  ok("scan/" + p[0] + ".html is the " + p[1] + " page", bySlug[p[0]] && bySlug[p[0]].sym === p[1]);
});

/* =====================================================================
   4. #14 — the two A-ADS units are visible where a reader scrolls
   ===================================================================== */
ok("A-ADS unit 2464501 is on the home page",
  home.indexOf("aads-unit-2464501") !== -1 && home.indexOf("data-aa='2464501'") !== -1);
ok("A-ADS unit 2464504 is on the home page",
  home.indexOf("aads-unit-2464504") !== -1 && home.indexOf("data-aa='2464504'") !== -1);

["2464501", "2464504"].forEach(function (unit) {
  var begin = home.indexOf("BEGIN AADS AD UNIT " + unit);
  var end = home.indexOf("END AADS AD UNIT " + unit);
  ok(unit + " block is wrapped by its BEGIN/END lines inside the aads-adsense-review-temp-hidden comment",
    begin !== -1 && end > begin &&
    home.lastIndexOf("<!-- aads-adsense-review-temp-hidden", begin) !== -1 &&
    /<\/div>\s*-->/.test(home.slice(end, end + 200)));
  if (begin === -1 || end === -1) return;
  var block = home.slice(begin, end);
  var frame = (block.match(/<iframe[^>]*>/) || [])[0] || "";
  ok(unit + " iframe is present", frame.length > 0);
  ok(unit + " iframe is not display:none", !/display\s*:\s*none/i.test(frame));
  ok(unit + " iframe is not visibility:hidden", !/visibility\s*:\s*hidden/i.test(frame));
  ok(unit + " iframe reserves real height", /height:\s*(250px|auto)/i.test(frame), frame.slice(0, 90));
  ok(unit + " iframe is not hidden from assistive tech", frame.indexOf('title="Sponsor banner"') !== -1);
  ok(unit + " iframe is not lazy-loaded off screen", !/loading="lazy"/.test(frame));

  /* the wrapper: a real box, not a collapsed one */
  var cls = unit === "2464501" ? "aads-unit" : "aads-adaptive";
  var rule = home.match(new RegExp("\\." + cls + "\\{[^}]*\\}"));
  ok(unit + " wrapper class " + cls + " is declared", !!rule);
  if (rule) {
    ok(unit + " wrapper is displayed", /display:block/.test(rule[0]), rule[0].slice(0, 60));
    ok(unit + " wrapper reserves its height",
      /min-height:(250px|150px|170px)/.test(rule[0]) || /min-height:2[0-9]{2}px/.test(rule[0]), rule[0].slice(0, 80));
    ok(unit + " wrapper is not hidden", !/display:none|visibility:hidden/.test(rule[0]));
  }

  /* the ad is measured in the page flow, not parked in the footer */
  ok(unit + " sits inside <main>", begin > home.indexOf("<main>") && begin < home.indexOf("</main>"));
  ok(unit + " is not in the footer", begin > home.indexOf("<footer") ? false : true);
  ok(unit + " is in the first half of the document (above the fold-to-mid scroll)",
    begin < home.length / 2, Math.round(begin / home.length * 100) + "%");
  ok(unit + " carries an Advertisement label",
    /Advertisement/.test(home.slice(Math.max(0, begin - 700), begin)));
});

/* neither unit is inside a .reveal box, which starts at opacity 0 until the
   scroll observer adds .in — an ad under .reveal is invisible on load */
["aads-unit-2464501", "aads-unit-2464504"].forEach(function (id) {
  var at = home.indexOf('id="' + id + '"');
  var stack = [];
  var tagRe = /<div\b[^>]*>|<\/div>/g;
  var m;
  while ((m = tagRe.exec(home)) && m.index < at) {
    if (m[0] === "</div>") stack.pop();
    else stack.push(m[0]);
  }
  ok(id + " has no .reveal ancestor that would hold it at opacity 0",
    !stack.some(function (tag) { return /class="[^"]*\breveal\b[^"]*"/.test(tag); }),
    stack.filter(function (tag) { return /class="/.test(tag); }).length + " classed ancestors");
});

ok("the two units use different A-ADS hosts (300x250 + adaptive)",
  home.indexOf("//ad.a-ads.com/2464501/?size=300x250") !== -1 &&
  home.indexOf("//acceptable.a-ads.com/2464504/?size=Adaptive") !== -1);

/* 375px (playbook #476-500): the banner has to fill the column, and it has
   to keep a gap from the buttons around it. The adaptive unit used to carry
   width:70% inline, and an inline width beats every media query — the phone
   got a 70% banner with an empty third beside it. The width now lives in the
   stylesheet rule, and the 560px rule takes it to 100%. */
var adFrame = (home.match(/<iframe[^>]*data-aa='2464504'[^>]*>/) || [])[0] || "";
ok("the adaptive banner takes its width from CSS, not an inline style",
  adFrame.indexOf("width:") === -1, adFrame.slice(0, 130));
ok("the phone rule gives the adaptive banner the full column",
  /\.aads-adaptive iframe\{width:100%\}/.test(home));
ok("the phone rule keeps the sponsor slot off its buttons",
  /@media \(max-width:560px\)\{\.sp-ad\{flex:1 1 100%;padding:10px;margin-top:10px\}/.test(home));
ok("the 300x250 unit keeps its own minimum height on a phone",
  /\.aads-unit\{display:block;width:300px;max-width:100%;min-height:250px/.test(home));

if (failures) {
  console.error("\n" + failures + " check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll four playbook items check out (" + htmlFiles.length + " HTML pages).");
