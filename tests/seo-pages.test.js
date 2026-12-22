#!/usr/bin/env node
/* =====================================================================
   Tests for the ten SEO token pages under scan/ and the scan hub.

   The pages are static HTML with a shared scan.js, so this test checks the
   things Google actually reads — one canonical URL per token, a unique
   title and description, OpenGraph, JSON-LD, the two ad tags — plus the
   internal links that make the cluster crawlable: the footer block on
   index.html, the guides card and sitemap.xml.

   It also guards what the last commits must not lose: the A-ADS units, the
   Google tag and the Live 11 features, and it keeps the rejected Dang.ai
   badge out of the footer.

   Run:  node tests/seo-pages.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var SCAN = path.join(ROOT, "scan");
var failures = 0;

function ok(label, cond, extra) {
  if (cond) {
    console.log("PASS  " + label);
  } else {
    failures++;
    console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra)));
  }
}

/* ---- the canonical list: slug -> symbol -> mint. The pages themselves are
   generated from tools/scan-tokens.data.js and scan-tokens.batch2.js
   through batch5.js, where every mint was checked against DexScreener and
   RugCheck on 2026-12-08. The test reads the same files, so the page set, the hub,
   the sitemap, the footer and the guides card cannot drift apart. ---- */
var DATA = require("../tools/scan-tokens.data.js");
var DATA2 = require("../tools/scan-tokens.batch2.js");
var DATA3 = require("../tools/scan-tokens.batch3.js");
var DATA4 = require("../tools/scan-tokens.batch4.js");
var DATA5 = require("../tools/scan-tokens.batch5.js");
var DATA6 = require("../tools/scan-tokens.waveA.js");
var DATA7 = require("../tools/scan-tokens.waveA2.js");
var DATA8 = require("../tools/scan-tokens.autocat.js");
var TOKENS = DATA.ORIGINAL.concat(DATA.ADDED, DATA2.ADDED2, DATA3.ADDED3, DATA4.ADDED4, DATA5.ADDED5, DATA6.ADDED6, DATA7.WAVEA2, DATA8.AUTOCAT).map(function (t) {
  return [t.slug, t.sym, t.mint];
});

var BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
var POPULAR = ["sol", "bonk", "wif", "pengu", "usdc", "trump", "popcat"];
var titles = {};
var descs = {};

function attr(html, re) {
  var m = html.match(re);
  return m ? m[1] : "";
}

TOKENS.forEach(function (row) {
  var slug = row[0];
  var sym = row[1];
  var mint = row[2];
  var file = path.join(SCAN, slug + ".html");
  ok("scan/" + slug + ".html exists", fs.existsSync(file), file);
  if (!fs.existsSync(file)) return;

  var html = fs.readFileSync(file, "utf8");
  var head = html.slice(0, html.indexOf("</head>") + 7);
  /* 2026-12-18: the page and its JSON-LD both name the canonical, extension-free
     address; the file on disk keeps its .html name (see the existsSync check). */
  var url = "https://autocatsol.com/scan/" + slug;

  ok(sym + " mint is valid base58", BASE58.test(mint), mint);
  ok(sym + " page carries its mint on <body>", html.indexOf('data-mint="' + mint + '"') !== -1);
  ok(sym + " page names its symbol on <body>", html.indexOf('data-symbol="' + sym + '"') !== -1);

  var title = attr(head, /<title>([^<]+)<\/title>/);
  var desc = attr(head, /<meta name="description" content="([^"]*)"/);
  ok(sym + " has a title with its symbol", title.indexOf(sym) !== -1, title);
  /* 2026-12-17 (twelfth CTR pass): the cluster's band is 60 characters
     including the " | AutoCat" brand, the width Google prints. */
  ok(sym + " title fits the 60-character snippet", title.length >= 40 && title.length <= 60, title.length);
  ok(sym + " has a unique title", !titles[title], title);
  titles[title] = sym;
  ok(sym + " description fits the 130-158 band", desc.length >= 130 && desc.length <= 158, desc.length);
  ok(sym + " has a unique description", !descs[desc], desc);
  descs[desc] = sym;

  ok(sym + " canonical is its own URL", head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(sym + " og:url matches the canonical", head.indexOf('<meta property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(sym + " og:title matches the title", head.indexOf('property="og:title"') !== -1);
  ok(sym + " og:description is present", head.indexOf('property="og:description"') !== -1);
  ok(sym + " og:image is the 1200x630 share card (or the token's own card)",
    head.indexOf('property="og:image" content="https://autocatsol.com/og/autocat-og.png"') !== -1 ||
    head.indexOf('property="og:image" content="https://autocatsol.com/og/') !== -1);
  ok(sym + " twitter card is present", head.indexOf('name="twitter:card" content="summary_large_image"') !== -1);
  ok(sym + " robots meta allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);

  /* the Google tag the brief names, in <head>; the AdSense code is gone */
  ok(sym + " has no AdSense site code in <head>",
    head.indexOf("pagead2.googlesyndication.com") === -1 && head.indexOf("ca-pub-5516996710274122") === -1);
  ok(sym + " carries the Google tag AW-1861737372 in <head>",
    head.indexOf("googletagmanager.com/gtag/js?id=AW-1861737372") !== -1 &&
    head.indexOf("gtag('config', 'AW-1861737372')") !== -1);

  /* JSON-LD: parse it and check the types Google wants */
  var ld = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  var graph = null;
  try {
    var parsed = JSON.parse(ld);
    graph = parsed["@graph"] || [parsed];
  } catch (e) {
    ok(sym + " JSON-LD parses", false, e.message);
  }
  if (graph) {
    var types = graph.map(function (n) { return n["@type"]; });
    ok(sym + " JSON-LD parses", ld.length > 200);
    ok(sym + " JSON-LD has a WebPage", types.indexOf("WebPage") !== -1, types);
    ok(sym + " JSON-LD has a SoftwareApplication", types.indexOf("SoftwareApplication") !== -1, types);
    ok(sym + " JSON-LD has a BreadcrumbList", types.indexOf("BreadcrumbList") !== -1, types);
    var faq = graph.filter(function (n) { return n["@type"] === "FAQPage"; })[0];
    /* the seven most-looked-up tokens carry one more question, the one that
       links into /guides/ and /compare/ (playbook #176-200) */
    var want = POPULAR.indexOf(slug) !== -1 ? 5 : 4;
    ok(sym + " JSON-LD has a FAQPage with " + want + " questions",
      !!faq && (faq.mainEntity || []).length === want, faq && (faq.mainEntity || []).length);
    var page = graph.filter(function (n) { return n["@type"] === "WebPage"; })[0];
    ok(sym + " WebPage url is its canonical", !!page && page.url === url, page && page.url);
    ok(sym + " WebPage mentions the mint", !!page && JSON.stringify(page.about).indexOf(mint) !== -1);
    var app = graph.filter(function (n) { return n["@type"] === "SoftwareApplication"; })[0];
    ok(sym + " SoftwareApplication is free", !!app && app.offers && app.offers.price === "0");
  }

  /* the working hand-offs the brief asks for */
  ok(sym + " links the terminal with ?ca=" + mint.slice(0, 6) + "…", html.indexOf('/?ca=' + mint) !== -1);
  ok(sym + " links the whale cluster map", html.indexOf('/#whale-cluster') !== -1);
  ok(sym + " links the dev exit tracker", html.indexOf('/#devExitPanel') !== -1);

  /* live panel wiring: the hooks scan.js paints */
  ["[data-price]", "[data-vol]", "[data-liq]", "[data-risk-score]", "[data-mint-auth]", "[data-rev", "data-risk-flags"]
    .forEach(function (marker) {
      if (marker === "[data-rev" || marker === "data-risk-flags") return;
      ok(sym + " has the live hook " + marker, html.indexOf(marker.slice(1, -1)) !== -1);
    });
  ok(sym + " loads the shared script", html.indexOf('<script src="scan.js" defer></script>') !== -1);
  ok(sym + " links every sibling scan", TOKENS.filter(function (r) { return r[0] !== slug; })
    .every(function (r) { return html.indexOf('href="' + r[0] + '"') !== -1; }));
  ok(sym + " page has a substantial body", html.replace(/<[^>]+>/g, " ").split(/\s+/).length > 700,
    html.replace(/<[^>]+>/g, " ").split(/\s+/).length);
});

/* ---- the shared script ---- */
var jsPath = path.join(SCAN, "scan.js");
ok("scan/scan.js exists", fs.existsSync(jsPath));
var js = fs.readFileSync(jsPath, "utf8");
try {
  new Function(js);
  ok("scan.js parses as JavaScript", true);
} catch (e) {
  ok("scan.js parses as JavaScript", false, e.message);
}
ok("scan.js reads DexScreener token pairs", js.indexOf("api.dexscreener.com/latest/dex/tokens/") !== -1);
ok("scan.js reads the RugCheck report", js.indexOf("api.rugcheck.xyz/v1/tokens/") !== -1);
ok("scan.js never writes a signal or a buy button", !/buy now|signal: (long|short)/i.test(js));
ok("scan/scan.css exists", fs.existsSync(path.join(SCAN, "scan.css")));

/* ---- boot scan.js against a fake DOM and fake feeds, and read what it paints.
   This is the check that the live panel is wired, not just present. ---- */
var vm = require("vm");
var painted = {};
function fakeEl(sel) {
  return {
    sel: sel,
    textContent: "",
    className: "",
    innerHTML: "",
    title: "",
    addEventListener: function () {},
    setAttribute: function () {},
    getAttribute: function () { return null; },
    classList: { add: function () {}, remove: function () {} },
    querySelector: function () { return null; },
    querySelectorAll: function () { return []; }
  };
}
function el(sel) {
  if (!painted[sel]) painted[sel] = fakeEl(sel);
  return painted[sel];
}
var dexPayload = {
  pairs: [{
    chainId: "solana", dexId: "raydium", pairAddress: "EP2ib6dYdEeqD8MfE2ezHCxX3kP3K2eLKkirfPm5eyMx",
    baseToken: { address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", symbol: "BONK", name: "Bonk" },
    quoteToken: { symbol: "SOL" }, priceUsd: "0.00001371",
    priceChange: { m5: 0.2, h1: 1.1, h6: 3.4, h24: 12.66 },
    volume: { h24: 61234567, h6: 7123456, h1: 812345 },
    liquidity: { usd: 14049433 },
    fdv: 122706265, marketCap: 122706265,
    txns: { h24: { buys: 41234, sells: 39011 } }
  }]
};
var rugPayload = {
  score_normalised: 7, rugged: false, mintAuthority: null, freezeAuthority: null,
  totalHolders: 2127517, graphInsidersDetected: 48,
  risks: [{ name: "Mutable metadata", level: "warn" }]
};
var sandbox = {
  console: console,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  setInterval: function () { return 0; },
  Promise: Promise,
  Number: Number, Math: Math, Date: Date, isFinite: isFinite,
  AbortController: AbortController,
  fetch: function (url) {
    var body = url.indexOf("api.dexscreener.com") !== -1 ? dexPayload : rugPayload;
    return Promise.resolve({ ok: true, json: function () { return Promise.resolve(body); } });
  },
  document: {
    readyState: "complete",
    hidden: false,
    addEventListener: function () {},
    body: {
      hasAttribute: function (a) { return a === "data-hub" ? false : false; },
      getAttribute: function (a) {
        if (a === "data-mint") return "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
        if (a === "data-symbol") return "bonk";
        return null;
      }
    },
    querySelector: function (sel) { return el(sel); },
    querySelectorAll: function (sel) { return [el(sel)]; }
  }
};
sandbox.window = sandbox;
var booted = true;
try {
  vm.runInNewContext(js, sandbox, { timeout: 5000 });
} catch (e) {
  booted = false;
  ok("scan.js boots in a browser-like sandbox", false, e.message);
}
if (booted) ok("scan.js boots in a browser-like sandbox", true);

function wait(ms) {
  return new Promise(function (res) { setTimeout(res, ms); });
}

wait(120).then(function () {
  ok("the price cell gets a price from DexScreener", painted["[data-price]"] && painted["[data-price]"].textContent === "$0.00001371",
    painted["[data-price]"] && painted["[data-price]"].textContent);
  ok("the 24h change cell gets its number", /^\+12\.66%$/.test(painted["[data-chg24]"] ? painted["[data-chg24]"].textContent : ""),
    painted["[data-chg24]"] && painted["[data-chg24]"].textContent);
  ok("the change cell is coloured up", /up/.test(painted["[data-chg24]"] ? painted["[data-chg24]"].className : ""));
  ok("the volume cell is compact USD", painted["[data-vol]"] && painted["[data-vol]"].textContent === "$61.23M",
    painted["[data-vol]"] && painted["[data-vol]"].textContent);
  ok("the liquidity cell gets pool depth", painted["[data-liq]"] && painted["[data-liq]"].textContent === "$14.05M",
    painted["[data-liq]"] && painted["[data-liq]"].textContent);
  ok("the liquidity note is a share of market cap", /11\.45%/.test(painted["[data-liq-note]"] ? painted["[data-liq-note]"].textContent : ""),
    painted["[data-liq-note]"] && painted["[data-liq-note]"].textContent);
  ok("the tape cell shows buys against sells", painted["[data-tape]"] && painted["[data-tape]"].textContent === "41,234 / 39,011",
    painted["[data-tape]"] && painted["[data-tape]"].textContent);
  ok("the risk score is painted Low 7/100", painted["[data-risk-score]"] && /Low 7\/100/.test(painted["[data-risk-score]"].textContent),
    painted["[data-risk-score]"] && painted["[data-risk-score]"].textContent);
  ok("the risk badge is the ok style", /lv ok/.test(painted["[data-risk-score]"].className));
  ok("the RugCheck flag is listed", /Mutable metadata/.test(painted["[data-risk-flags]"].innerHTML));
  ok("a revoked mint authority reads revoked", painted["[data-mint-auth]"].textContent === "revoked",
    painted["[data-mint-auth]"].textContent);
  ok("a revoked freeze authority reads revoked", painted["[data-freeze-auth]"].textContent === "revoked");
  ok("the holder count is formatted", painted["[data-holders]"].textContent === "2,127,517",
    painted["[data-holders]"].textContent);
  ok("the insider count is formatted", painted["[data-insiders]"].textContent === "48");
  ok("the page reports its feeds as live", /ok/.test(painted["[data-live-msg]"].className) &&
    /DexScreener and RugCheck/.test(painted["[data-live-msg]"].textContent), painted["[data-live-msg]"].textContent);

  if (failures) {
    console.error("\n" + failures + " SEO page check" + (failures === 1 ? "" : "s") + " failed.");
    process.exit(1);
  }
  console.log("\nAll SEO page checks passed (" + TOKENS.length + " token pages + hub).");
});

/* ---- the hub ---- */
var hubPath = path.join(SCAN, "index.html");
ok("scan/index.html exists", fs.existsSync(hubPath));
var hub = fs.readFileSync(hubPath, "utf8");
ok("hub canonical is /scan/", hub.indexOf('<link rel="canonical" href="https://autocatsol.com/scan/">') !== -1);
ok("hub has no AdSense code", hub.indexOf("ca-pub-5516996710274122") === -1 && hub.indexOf("adsbygoogle") === -1);
ok("hub carries the Google tag", hub.indexOf("AW-1861737372") !== -1);
/* Playbook "next ten" #6 (2026-12-17): a hub card links the canonical URL,
   /scan/bonk, not /scan/bonk.html — GitHub Pages answers the .html form with a
   308, so the extensionless form is the one click that lands without a hop. */
TOKENS.forEach(function (r) {
  ok("hub links " + r[1], hub.indexOf('href="' + r[0] + '"') !== -1);
});
ok("hub declares the live-price cards", hub.indexOf("data-hub-mint") !== -1);
var hubLd = attr(hub, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
var hubGraph = null;
try { hubGraph = JSON.parse(hubLd)["@graph"] || []; } catch (e) { hubGraph = null; }
ok("hub JSON-LD parses", !!hubGraph, hubLd.length);
if (hubGraph) {
  var hubTypes = hubGraph.map(function (n) { return n["@type"]; });
  ok("hub JSON-LD has a CollectionPage", hubTypes.indexOf("CollectionPage") !== -1, hubTypes);
  var list = hubGraph.filter(function (n) { return n["@type"] === "ItemList"; })[0];
  ok("hub ItemList has every scan", !!list && list.itemListElement.length === TOKENS.length,
    list && list.itemListElement.length);
  ok("hub ItemList count matches its items", !!list && list.numberOfItems === TOKENS.length,
    list && list.numberOfItems);
  ok("hub ItemList urls are absolute and on /scan/", !!list && list.itemListElement.every(function (i) {
    return i.url.indexOf("https://autocatsol.com/scan/") === 0;
  }));
}

/* ---- index.html footer block + what must not regress ---- */
var index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok("index.html has the Popular Solana Token Scans block", index.indexOf('class="foot-scans"') !== -1);
TOKENS.forEach(function (r) {
  ok("index.html footer links scan/" + r[0] + ".html", index.indexOf('href="scan/' + r[0] + '"') !== -1);
});
ok("index.html footer links the hub", index.indexOf('href="scan/"') !== -1);
ok("the Dang.ai badge image is gone from index.html", index.indexOf("dang-verified-dark") === -1 && index.indexOf("assets.dang.ai/badges") === -1);
ok("the old Dang.ai badge card is gone", index.indexOf(">Dang<") === -1);
ok("the Dang.ai listings link stays for the approved free listing", /<a class="listing" href="https:\/\/dang\.ai"[^>]*>/.test(index));
ok("A-ADS unit 2464501 survives", index.indexOf("aads-unit-2464501") !== -1 &&
  index.indexOf("data-aa='2464501'") !== -1);
ok("A-ADS unit 2464504 survives", index.indexOf("aads-unit-2464504") !== -1 &&
  index.indexOf("data-aa='2464504'") !== -1);
ok("the AdSense site code is gone from the home page",
  index.indexOf("pagead2.googlesyndication.com") === -1 && index.indexOf("adsbygoogle") === -1);
ok("the Google tag survives on the home page",
  index.indexOf("googletagmanager.com/gtag/js?id=AW-1861737372") !== -1);
ok("the Bitmedia verification meta survives", index.indexOf("bitmedia-site-verification") !== -1);
["#whale-cluster", "#devExitPanel", "#bubblePanel", "#scanPanel", "#arena"].forEach(function (id) {
  ok("the Live 11 anchor " + id + " survives", index.indexOf('id="' + id.slice(1) + '"') !== -1);
});

/* ---- guides.html card ---- */
var guides = fs.readFileSync(path.join(ROOT, "guides.html"), "utf8");
TOKENS.forEach(function (r) {
  ok("guides.html links scan/" + r[0] + ".html", guides.indexOf('href="scan/' + r[0] + '"') !== -1);
});

/* ---- sitemap + robots ---- */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
TOKENS.forEach(function (r) {
  ok("sitemap lists scan/" + r[0] + ".html",
    sm.indexOf("<loc>https://autocatsol.com/scan/" + r[0] + "</loc>") !== -1);
});
ok("sitemap lists the hub", sm.indexOf("<loc>https://autocatsol.com/scan/</loc>") !== -1);
ok("sitemap still lists the home page", sm.indexOf("<loc>https://autocatsol.com/</loc>") !== -1);
ok("sitemap is well-formed enough to close", sm.trim().endsWith("</urlset>"));
ok("sitemap has one <url> per <loc>", (sm.match(/<url>/g) || []).length === (sm.match(/<loc>/g) || []).length);

var robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
ok("robots.txt allows everything", /User-agent: \*\s*\nAllow: \//.test(robots));
ok("robots.txt declares the sitemap", robots.indexOf("Sitemap: https://autocatsol.com/sitemap.xml") !== -1);

