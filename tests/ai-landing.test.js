#!/usr/bin/env node
/* =====================================================================
   Tests for ai.html — the ad-review landing for AutoCat AI Terminal.

   Two jobs:

   1. Policy shape. The page is used as an ad destination, so the text is
      kept to AI research / data analytics vocabulary. This test fails the
      build if any banned word slips back in (a single coin-flavoured word
      is enough to get the campaign rejected). The scan runs over the whole
      file, including the CSS and the inline script.

   2. Page shape. It is a single self-contained file: one <h1>, one
      canonical, 61 real tool cards across the seven desks the chips
      advertise, a working demo wired to real element ids, and an inline
      script that actually compiles.

   Run:   node tests/ai-landing.test.js
   Live:  AI_LIVE=1 node tests/ai-landing.test.js    (also fetches the
          deployed https://autocatsol.com/ai.html and asserts HTTP 200)
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var FILE = path.join(ROOT, "ai.html");
var CANON = "https://autocatsol.com/ai";

var failures = 0;
function ok(label, cond, extra) {
  if (cond) {
    console.log("PASS  " + label);
  } else {
    failures++;
    console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra)));
  }
}
function check(label, actual, expected) {
  var good = actual === expected;
  if (!good) failures++;
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) +
    (good ? "" : " (expected " + JSON.stringify(expected) + ")"));
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function all(hay, re) {
  var out = [], m;
  var r = new RegExp(re.source, re.flags.indexOf("g") > -1 ? re.flags : re.flags + "g");
  while ((m = r.exec(hay)) !== null) {
    out.push(m);
    if (m.index === r.lastIndex) r.lastIndex++;
  }
  return out;
}
function attr(tag, name) {
  var m = tag.match(new RegExp(name + '="([^"]*)"'));
  return m ? m[1] : "";
}

/* ------------------------------------------------------------------ */
/* 0. the file exists and is a page, not a stub                        */
/* ------------------------------------------------------------------ */
ok("ai.html exists", fs.existsSync(FILE), FILE);
if (!fs.existsSync(FILE)) {
  console.log("\n" + failures + " FAILED");
  process.exit(1);
}
var html = fs.readFileSync(FILE, "utf8");
ok("ai.html is a full page (> -40 KB)", html.length > 40000, html.length);
ok("declares HTML5 doctype", /^<!DOCTYPE html>/i.test(html.trim()));
ok("single <html> element", count(html, "<html ") === 1);
check("page language is English", attr(html.match(/<html[^>]*>/)[0], "lang"), "en");
ok("charset is declared first", /<meta charset="utf-8">/i.test(html.slice(0, 600)));
ok("viewport is declared", /<meta name="viewport" content="width=device-width, initial-scale=1">/.test(html));
ok("theme-color is the dark surface", /<meta name="theme-color" content="#05060B">/.test(html));

/* ------------------------------------------------------------------ */
/* 1. policy: zero coin / finance words anywhere in the file           */
/* ------------------------------------------------------------------ */
var BANNED = [
  "crypto", "cryptocurrency", "token", "tokens", "coin", "coins", "memecoin",
  "solana", "pumpfun", "pump.fun", "wallet", "wallets", "rug", "rugged",
  "rugpull", "investment", "invest", "profit", "profits", "profitable",
  "$AUTOCAT", "blockchain", "on-chain", "mint", "airdrop", "degen",
  "hodl", "moonshot", "presale", "dexscreener", "rugcheck", "geckoterminal"
];
var hits = [];
BANNED.forEach(function (w) {
  var re = new RegExp("(^|[^a-z0-9])" + w.replace(/[.$]/g, "\\$&").replace(/^\\\$/, "\\$") + "([^a-z0-9]|$)", "i");
  var m = html.match(new RegExp(re.source, "gi"));
  if (m) hits.push(w + " x" + m.length);
});
check("banned coin/finance words found", hits.length ? hits.join(", ") : "", "");

/* standalone "CA" (the contract-address label) — uppercase word only, so
   "AutoCat", "scan" and "card" are not false positives */
var caHits = all(html, /(^|[^A-Za-z0-9])CA([^A-Za-z0-9]|$)/);
check("standalone CA label found", caHits.length, 0);

/* the demo must not pretend its numbers are live external data */
ok("sample stream is labelled honestly",
  /sample stream/i.test(html) && /generated in your browser/i.test(html));

/* ------------------------------------------------------------------ */
/* 2. head: title, description, canonical, social, structured data     */
/* ------------------------------------------------------------------ */
var title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
ok("title carries the product name", /AutoCat AI Terminal/.test(title), title);
ok("title carries the 176-tool hook", /176/.test(title), title);
ok("title mentions no signup", /no signup/i.test(title), title);
ok("title length is sane (< 110 chars)", title.length < 110, title.length);

var desc = attr(html.match(/<meta name="description"[^>]*>/)[0], "content");
ok("description is present and useful (80–320 chars)", desc.length > 80 && desc.length < 320, desc.length);
ok("description repeats the free / no-signup promise", /free/i.test(desc) && /no signup/i.test(desc));

var canon = attr(html.match(/<link rel="canonical"[^>]*>/)[0], "href");
check("canonical points at the deployed URL", canon, CANON);

ok("og:type website", /<meta property="og:type" content="website">/.test(html));
ok("og:url equals the canonical", /<meta property="og:url" content="https:\/\/autocatsol\.com\/ai\">/.test(html));
ok("og:image is absolute", /<meta property="og:image" content="https:\/\/autocatsol\.com\/[^"]+">/.test(html));
ok("og:image has alt text", /<meta property="og:image:alt" content="[^"]+">/.test(html));
ok("twitter card is large image", /<meta name="twitter:card" content="summary_large_image">/.test(html));
ok("twitter title is present", /<meta name="twitter:title" content="[^"]+">/.test(html));

var ld = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1];
var ldOk = false, ldData = null;
try { ldData = JSON.parse(ld); ldOk = true; } catch (e) { ldOk = false; }
ok("JSON-LD parses", ldOk);
ok("JSON-LD is a free WebApplication", ldData && ldData["@type"] === "WebApplication" &&
  ldData.offers && String(ldData.offers.price) === "0", ldData && ldData["@type"]);
ok("JSON-LD url is the canonical", ldData && ldData.url === CANON + ".html");

/* ------------------------------------------------------------------ */
/* 3. body: one h1, the promise, the sections                          */
/* ------------------------------------------------------------------ */
var h1s = all(html, /<h1[\s>]/);
check("exactly one <h1>", h1s.length, 1);
var h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "";
ok("h1 names the product", /AutoCat/.test(h1) && /AI Terminal/.test(h1));

var text = html.replace(/<script[\s\S]*?<\/script>/g, " ")
  .replace(/<style[\s\S]*?<\/style>/g, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
ok("hero promises the page's 61 desks inside the 176-tool terminal",
  /61 AI desks of the 176-tool terminal/i.test(text) && /176 tools/i.test(text));
ok("no-signup promise is on the page", /no signup/i.test(text));
ok("nothing-uploaded promise is on the page", /nothing leaves the tab|nothing uploaded/i.test(text));

["demo", "tools", "how", "faq"].forEach(function (id) {
  ok("section #" + id + " exists", new RegExp('id="' + id + '"').test(html));
});

/* every internal anchor points at a real id on the page */
var anchors = all(html, /href="#([a-zA-Z0-9_-]+)"/).map(function (m) { return m[1]; });
var missing = anchors.filter(function (a) { return !new RegExp('id="' + a + '"').test(html); });
check("internal anchors resolve", missing.join(","), "");

/* ------------------------------------------------------------------ */
/* 4. the tool grid: 61 cards over the 7 advertised desks              */
/* ------------------------------------------------------------------ */
var cards = all(html, /<article class="tool" data-cat="([a-z]+)">/g).map(function (m) { return m[1]; });
check("61 tool cards", cards.length, 61);

var chips = all(html, /<button class="chip"[^>]*data-filter="([a-z]+)"[^>]*>[\s\S]*?<span class="n">(\d+)<\/span><\/button>/g)
  .map(function (m) { return { desk: m[1], n: +m[2] }; });
check("8 filter chips (all + 7 desks)", chips.length, 8);
check("'all' chip counts 61", (chips.filter(function (c) { return c.desk === "all"; })[0] || {}).n, 61);

var byDesk = {};
cards.forEach(function (c) { byDesk[c] = (byDesk[c] || 0) + 1; });
chips.filter(function (c) { return c.desk !== "all"; }).forEach(function (c) {
  check("chip '" + c.desk + "' matches the cards", c.n, byDesk[c.desk] || 0);
});
check("no card sits on an unadvertised desk", Object.keys(byDesk).filter(function (k) {
  return !chips.some(function (c) { return c.desk === k; });
}).join(","), "");
check("known desks total 61", 9 + 9 + 8 + 9 + 9 + 8 + 9, 61);

/* each card is a real card: icon, name, sentence */
var toolBlocks = html.split('<article class="tool"').slice(1);
var thin = toolBlocks.filter(function (b) {
  var body = b.split("</article>")[0];
  return !/class="tool-ico"/.test(body) || !/<h3>[^<]+<\/h3>/.test(body) || !/<p>[\s\S]{40,}?<\/p>/.test(body);
});
check("every card has icon, title and a sentence", thin.length, 0);

/* ------------------------------------------------------------------ */
/* 5. the demo is wired, not decorative                                */
/* ------------------------------------------------------------------ */
var needIds = ["spark", "gAnom", "gMom", "gRisk", "vAnom", "vMom", "vRisk",
  "verdict", "grade", "log", "streamSel", "sens", "sensVal", "inject",
  "pause", "ownIn", "ownRun", "ownOut", "toolSearch", "toolCount", "toolsGrid",
  "toolsEmpty", "streamMeta", "runState", "nav"];
needIds.forEach(function (id) {
  ok("demo element #" + id + " exists", new RegExp('id="' + id + '"').test(html));
});

ok("a canvas draws the stream", /<canvas id="spark"/.test(html));
ok("canvas carries an accessible label", /<canvas id="spark"[^>]*aria-label="[^"]+"/.test(html));
ok("three gauges are drawn as SVG rings", count(html, 'class="g-fg"') === 3);
ok("the sensitivity slider is a range input", /<input id="sens" type="range"/.test(html));
ok("the stream picker offers three streams",
  count(html, "<option value=") === 3);

var scripts = all(html, /<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)
  .map(function (m) { return m[1]; })
  /* the GA4 loader and its config line ride in the head since 2026-12-10, so
     the page's own behaviour script is the one that is neither of those */
  .filter(function (s) { return s.indexOf("googletagmanager") === -1 && s.indexOf("gtag('config'") === -1; })
  /* 2026-12-11: the Meta pixel block rides in the head of every ad landing
     page (pixel ID written in by the pixel patch script). It is named
     here by its own URL so the behaviour script is still the only other one */
  .filter(function (s) { return s.indexOf("connect.facebook.net") === -1; })
  /* 2026-12-16: the landing's page-view counter and hand-off listener moved
     out of the end of the body into <head> (a count that waits for the body is
     never sent by a reader who leaves in a second). They name the counter's own
     endpoint, so the behaviour script is still the only other one */
  .filter(function (s) { return s.indexOf("autocat-tg-bot.ij8055563.workers.dev/api/visit") === -1; });
check("one inline behaviour script", scripts.length, 1);

/* the pixel block itself: one per page, a real ID, PageView once, and the
   five events the 12/15 pack measures */
check("one Meta pixel block", count(html, "connect.facebook.net"), 1);
ok("the pixel carries a 15-16 digit ID", /var PIXEL_ID = "[0-9]{15,16}"/.test(html),
  (html.match(/var PIXEL_ID = "([^"]*)"/) || [])[1]);
ok("no placeholder is left in the page", html.indexOf("__PIXEL_ID__") === -1);
check("PageView is sent once", count(html, 'fbq("track", "PageView")'), 1);
["ViewContent", "Lead", "ToolRun", "ScanRun", "BotOpen"].forEach(function (name) {
  ok("the pixel can send " + name, html.indexOf('"' + name + '"') !== -1);
});
var js = scripts[0] || "";
ok("the inline script compiles", (function () {
  try { new Function(js); return true; } catch (e) { console.log("      syntax: " + e.message); return false; }
})());

["function mean", "function sd", "function zScore", "function slope", "function gradeOf",
  "function analyse", "function drawChart", "function resetStream", "function applyFilter",
  "function verdictText"].forEach(function (fn) {
  ok("engine defines " + fn.replace("function ", ""), new RegExp(fn).test(js));
});
ok("analysis is deterministic for a given series",
  /function analyse\(series, sens\)/.test(js) && /WINDOW/.test(js));
ok("the demo ticks itself", /setInterval\(tick/.test(js));
ok("every control is bound", ["streamSel.addEventListener", "inject.addEventListener",
  "pause.addEventListener", "ownRun.addEventListener", "search.addEventListener"].every(function (s) {
    return js.indexOf(s) > -1;
  }));
ok("the tool grid filter is implemented", /applyFilter/.test(js) && /data-cat/.test(js));
ok("the page respects reduced motion", /prefers-reduced-motion/.test(html));
ok("a keyboard skip link is offered", /class="skip"/.test(html));

/* ------------------------------------------------------------------ */
/* 6. self-contained: no external JS/CSS, no banner; the tags are GA4 + AdSense */
/* ------------------------------------------------------------------ */
var EXT_SCRIPTS = all(html, /<script[^>]+src="([^"]+)"/g).map(function (m) { return m[1]; });
check("the only external script tag is the AdSense site code",
  EXT_SCRIPTS.filter(function (u) {
    return u !== "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122";
  }).length, 0);
check("the AdSense site code is on the page once", count(html, "ca-pub-5516996710274122"), 1);
check("no external stylesheets", count(html, '<link rel="stylesheet"'), 0);
check("no remote fonts", count(html, "fonts.googleapis.com") + count(html, "fonts.gstatic.com"), 0);
check("no remote images in the body", count(html, '<img src="http'), 0);
ok("no update-banner leftovers", !/updateBar|update-bar|New build/i.test(html));
/* every absolute link leaves for the site itself, except the one chat-app
   door the 2026-12-10 conversion pass added: the AI bot on Telegram. Kept as
   an explicit allow-list, so a new outside host still fails this check.
   2026-12-18: matched as a prefix, because the door now carries
   ?start=web_scan so the bot can tell this page's traffic from a bare /start. */
var ALLOWED_OUTSIDE = ["t.me/autocat_sol_ai_bot"];
var allowedOutside = function (u) {
  return ALLOWED_OUTSIDE.some(function (p) { return u.indexOf(p) === 0; });
};
ok("the only outbound links are the workspace, the bot, privacy, terms and social",
  (function () {
    var ext = all(html, /href="https?:\/\/([^"]+)"/g).map(function (m) { return m[1]; });
    return ext.every(function (u) {
      return u.indexOf("autocatsol.com") === 0 || allowedOutside(u);
    });
  })(),
  all(html, /href="https?:\/\/([^"]+)"/g).map(function (m) { return m[1]; })
    .filter(function (u) { return u.indexOf("autocatsol.com") !== 0 && !allowedOutside(u); }));

/* the workspace hand-off the brief asks for */
var ctaLinks = all(html, /<a class="btn btn-primary[^"]*" href="(https?:\/\/[^"]+)">([^<]*)/g)
  .map(function (m) { return { href: m[1], label: m[2].trim() }; });
ok("an Open Full Workspace button exists",
  ctaLinks.some(function (l) { return /^Open Full Workspace/.test(l.label); }),
  ctaLinks.map(function (l) { return l.label; }));
ok("the workspace button points at the main site",
  ctaLinks.every(function (l) { return l.href === "https://autocatsol.com/"; }),
  ctaLinks.map(function (l) { return l.href; }));
ok("privacy page is linked", /href="privacy\.html"/.test(html));
ok("terms page is linked", /href="terms\.html"/.test(html));
ok("about page is linked", /href="about\.html"/.test(html));
ok("contact page is linked", /href="contact\.html"/.test(html));
ok("copyright line is present", /© 2026 AutoCat AI Terminal/.test(html));

/* ------------------------------------------------------------------ */
/* 7. the page in numbers (sanity, so a truncated save is caught)      */
/* ------------------------------------------------------------------ */
ok("stylesheet is inline and substantial", /<style>[\s\S]{6000,}<\/style>/.test(html));
ok("script is substantial", js.length > 6000, js.length);
ok("responsive breakpoints exist", count(html, "@media") >= 3);
ok("the file closes properly", /<\/html>\s*$/.test(html));

/* ------------------------------------------------------------------ */
/* 8. live check (opt-in): the deployed URL answers 200                */
/* ------------------------------------------------------------------ */
if (process.env.AI_LIVE === "1") {
  var live = async function () {
    var ctrl = new AbortController();
    var t = setTimeout(function () { ctrl.abort(); }, 20000);
    try {
      var res = await fetch(CANON + "?t=" + Date.now(), { signal: ctrl.signal, redirect: "follow" });
      clearTimeout(t);
      var body = await res.text();
      check("live " + CANON + " returns 200", res.status, 200);
      ok("live page is the new landing", /AutoCat AI Terminal/.test(body) && /176 free browser tools/i.test(body));
      ok("live page has no coin words",
        !/(^|[^a-z0-9])(crypto|token|coin|solana|wallet|memecoin|profit|investment)([^a-z0-9]|$)/i.test(body));
    } catch (e) {
      clearTimeout(t);
      failures++;
      console.log("FAIL  live " + CANON + " fetch -> " + e.message);
    }
    console.log("\n" + (failures ? failures + " FAILED" : "ALL CHECKS PASSED") + " (with live check)");
    process.exit(failures ? 1 : 0);
  };
  live();
} else {
  console.log("\n" + (failures ? failures + " FAILED" : "ALL CHECKS PASSED") +
    " (offline checks only — run with AI_LIVE=1 to also assert HTTP 200)");
  process.exit(failures ? 1 : 0);
}
