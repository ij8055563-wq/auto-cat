#!/usr/bin/env node
/* =====================================================================
   Tests for the ⚡ Fast Trade & Snipe referral bar and the /ai.html guard.

   1. The four referral desks — Trojan Bot, GMGN.AI, OKX Web3, Bybit — ship on
      the main site twice (under the scanner result and in the bottom utility
      section), on all 101 /scan/ token pages and on the scan hub, with the
      exact URLs, target="_blank" and rel="noopener noreferrer".
   2. The bar is translated into all seven languages of the terminal: every
      ft.* key in the static dictionary carries six non-English strings.
   3. ai.html stays ad-safe: zero coin / finance words, no referral link and
      nothing but the site AdSense tag — no ad unit — on the page Meta reviews.
   4. The ad slots on the main site are still where they were: both A-ADS
      units and the AdSense site code, with the adaptive unit under the
      scanner.

   Run: node tests/referral-bar.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var failures = 0;

function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }

var REF = [
  ["Trojan Bot", "https://t.me/solana_trojanbot?start=r-00junjne4u5", "10% Fee Off"],
  ["GMGN.AI", "https://gmgn.ai/?ref=jE7Ondch", "Smart Money &amp; Chart"],
  ["OKX Web3", "https://web3.okx.com/join/AUTOCAT", "5% Fee Off"],
  ["Bybit", "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link", "$100 Welcome Gift"]
];

/* ------------------------------------------------------------------ */
/* 1. the main site                                                    */
/* ------------------------------------------------------------------ */
var html = require("./helpers/i18n-dict").readIndex(path.join(ROOT, "index.html"));
ok("index.html carries the bar under the scanner", /<div class="ft-bar" id="ftScan">/.test(html));
ok("index.html carries the bottom utility bar", /<section id="fastTrade"[\s\S]{0,400}<div class="ft-bar reveal" id="ftBottom">/.test(html));
ok("the scan bar sits after the scan result", html.indexOf('id="scanOut"') < html.indexOf('id="ftScan"'));

REF.forEach(function (r) {
  var name = r[0], href = r[1], tag = r[2];
  var anchorRe = new RegExp('<a class="ft-btn [^"]+" href="' + href.replace(/[.?&]/g, function (c) { return "\\" + c; }) + '" target="_blank" rel="sponsored noopener noreferrer"', "g");
  var anchors = html.match(anchorRe) || [];
  ok("index.html links " + name + " twice with target=_blank + rel=noopener noreferrer", anchors.length === 2, anchors.length);
  ok("index.html tags " + name + " with its fee / feature line", count(html, "<b>" + name + "</b><em data-i18n-key") === 2,
    count(html, "<b>" + name + "</b><em data-i18n-key"));
  ok("index.html shows the \"" + tag + "\" tag", html.indexOf(">" + tag + "</em>") !== -1);
});

/* four buttons in every grid, four columns at desktop width */
var grids = html.match(/<div class="ft-grid">[\s\S]*?<\/div>/g) || [];
ok("both grids ship four desks each", grids.length === 2 && grids.every(function (g) { return count(g, 'class="ft-btn ') === 4; }),
  grids.map(function (g) { return count(g, 'class="ft-btn '); }));
ok("the bar's grid is four columns wide", /\.ft-grid\{display:grid;grid-template-columns:repeat\(4,minmax\(0,1fr\)\);gap:10px\}/.test(html));
ok("the bar wraps to two columns before it stacks", /\.ft-grid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)\}/.test(html));
ok("the Bybit desk has its own accent",
  html.indexOf(".ft-bybit .ft-txt em{color:#FFD79A}") !== -1 && html.indexOf(".ft-bybit:hover") !== -1);
ok("the bottom bar no longer says three desks", html.indexOf("three desks") === -1 && html.indexOf("The four desks the cat trades on") !== -1);

/* the seven-language wiring of every new key */
function readDict(name) {
  var s = html.indexOf("var " + name + " = {");
  if (s === -1) return null;
  var i = html.indexOf("{", s);
  var depth = 0, inStr = false, quote = "", esc = false, end = -1;
  for (; i < html.length; i += 1) {
    var c = html.charAt(i);
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === "\\") { esc = true; continue; }
      if (c === quote) inStr = false;
      continue;
    }
    if (c === '"' || c === "'") { inStr = true; quote = c; continue; }
    if (c === "{") depth += 1;
    else if (c === "}") { depth -= 1; if (depth === 0) { end = i + 1; break; } }
  }
  if (end === -1) return null;
  try { return new Function("return " + html.slice(html.indexOf("{", s), end))(); } catch (e) { return null; }
}
var L = readDict("L");
ok("the static dictionary parses", !!L);

var FT_KEYS = ["ft.k", "ft.scanLead", "ft.lead", "ft.tag", "ft.trojanTag", "ft.gmgnTag", "ft.okxTag", "ft.bybitTag", "ft.note"];
FT_KEYS.forEach(function (k) {
  ok("L." + k + " exists with six translations", !!L[k] && L[k].length === 6, L[k] ? L[k].length : null);
  ok("L." + k + " has no empty language", !!L[k] && L[k].every(function (v) { return String(v).trim().length > 0; }));
});
/* every data-i18n-key the bar uses must resolve, in both copies */
var barHtml = (html.match(/<div class="ft-bar[^>]*>[\s\S]*?<\/div>\s*<\/div>/g) || []).join(" ");
var barKeys = (barHtml.match(/data-i18n-key="([^"]+)"/g) || []).map(function (m) { return m.slice(15, -1); });
var unresolved = barKeys.filter(function (k) { return !L[k]; });
ok("the bar is wired for translation in every copy", barKeys.length >= 10 && unresolved.length === 0, unresolved);

/* ------------------------------------------------------------------ */
/* 2. the ad slots                                                     */
/* ------------------------------------------------------------------ */
ok("A-ADS square unit 2464501 still present", html.indexOf("a-ads.com/2464501/") !== -1);
ok("A-ADS adaptive unit 2464504 still present", html.indexOf("acceptable.a-ads.com/2464504/") !== -1);
ok("AdSense site code still present", html.indexOf("pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122") !== -1);
ok("the adaptive ad follows the scanner and the bar, in that order",
  html.indexOf('id="scanOut"') < html.indexOf('id="ftScan"') &&
  html.indexOf('id="ftScan"') < html.indexOf('id="aads-unit-2464504"'));
ok("the ad card keeps its Advertisement label", /class="ad-scan"[\s\S]{0,300}class="sp-ad-tag" data-i18n-key="sp.ad">Advertisement</.test(html));

/* ------------------------------------------------------------------ */
/* 3. every /scan/ page and the hub                                    */
/* ------------------------------------------------------------------ */
var DATA = require("../tools/scan-tokens.data.js");
var DATA2 = require("../tools/scan-tokens.batch2.js");
var TOKENS = DATA.ORIGINAL.concat(DATA.ADDED, DATA2.ADDED2);
var SCAN = path.join(ROOT, "scan");
var pages = TOKENS.map(function (t) { return path.join(SCAN, t.slug + ".html"); }).concat([path.join(SCAN, "index.html")]);
var missing = [], thin = [];
pages.forEach(function (file) {
  var page = fs.readFileSync(file, "utf8");
  REF.forEach(function (r) {
    if (page.indexOf('href="' + r[1] + '"') === -1) missing.push(path.basename(file) + ": " + r[0]);
  });
  if (count(page, 'class="fasttrade"') !== 1 || count(page, 'class="ft-foot"') !== 1) thin.push(path.basename(file));
  if (count(page, 'href="' + REF[0][1] + '"') !== 2) thin.push(path.basename(file) + ": trojan x" + count(page, 'href="' + REF[0][1] + '"'));
});
ok("all " + pages.length + " scan pages carry the four referral desks", missing.length === 0, missing.slice(0, 5));
ok("all scan pages carry exactly one card and one footer row", thin.length === 0, thin.slice(0, 5));

var hub = fs.readFileSync(path.join(SCAN, "index.html"), "utf8");
REF.forEach(function (r) {
  ok("the hub links " + r[0], hub.indexOf('href="' + r[1] + '"') !== -1);
});
var scanCss = fs.readFileSync(path.join(SCAN, "scan.css"), "utf8");
ok("scan pages style the bar", scanCss.indexOf(".ft-btn") !== -1);
ok("the scan bar is four columns wide and styles Bybit",
  scanCss.indexOf("grid-template-columns:repeat(4,minmax(0,1fr))") !== -1 && scanCss.indexOf(".ft-bybit") !== -1);
var bybitCards = pages.filter(function (file) { return count(fs.readFileSync(file, "utf8"), 'class="ft-btn ft-bybit"') === 1; });
ok("all " + pages.length + " scan pages carry exactly one Bybit card", bybitCards.length === pages.length, pages.length - bybitCards.length);

/* ------------------------------------------------------------------ */
/* 3b. playbook Part 6: a desk is recommended by situation, not listed  */
/* ------------------------------------------------------------------ */
var scanBar = html.slice(html.indexOf('id="ftScan"'), html.indexOf('id="ftScan"') + 6000);
ok("the scan bar says which desk fits which situation", scanBar.indexOf('class="ft-pick"') !== -1 &&
  scanBar.indexOf("Trojan Bot") !== -1 && scanBar.indexOf("Bybit") !== -1);
ok("the pick line sits above the four buttons", scanBar.indexOf('class="ft-pick"') < scanBar.indexOf('class="ft-grid"'));
ok("the pick line carries its translation keys",
  scanBar.indexOf('data-i18n-key="ft.pickK"') !== -1 && scanBar.indexOf('data-i18n-key="ft.pickA"') !== -1 &&
  scanBar.indexOf('data-i18n-key="ft.pickB"') !== -1);
["ft.pickK", "ft.pickA", "ft.pickB"].forEach(function (k) {
  ok("L." + k + " exists with six translations", !!L[k] && L[k].length === 6, L[k] ? L[k].length : null);
});
ok("the referral note states the commission, not just the tag",
  html.indexOf("Referral links · AutoCat earns a commission if you sign up") !== -1);
ok("the exit math is followed by a venue pick, not a bare list",
  /id="whOut"[\s\S]{0,1400}class="ft-pick ft-pick-wide"/.test(html));
ok("that pick states the commission plainly", /Referral links: AutoCat earns a commission/.test(html));
ok("every scan page carries the situation line",
  fs.readdirSync(SCAN).filter(function (f) { return /\.html$/.test(f); }).every(function (f) {
    return fs.readFileSync(path.join(SCAN, f), "utf8").indexOf('class="ft-pick"') !== -1;
  }), fs.readdirSync(SCAN).filter(function (f) { return /\.html$/.test(f); }).length + " pages");

/* ------------------------------------------------------------------ */
/* 3c. playbook Part D 181–190: the line under the result names a desk */
/* ------------------------------------------------------------------ */
var scanHead = html.slice(html.indexOf('id="ftScan"'), html.indexOf('id="ftScan"') + 900);
ok("the scan bar carries a result line", scanHead.indexOf('<p class="ft-ctx" id="ftCtx"') !== -1);
ok("the result line starts hidden", /<p class="ft-ctx" id="ftCtx"[^>]*hidden/.test(scanHead));
ok("the result line is announced, not just painted",
  /<p class="ft-ctx" id="ftCtx"[^>]*role="status"[^>]*aria-live="polite"/.test(scanHead));
ok("the result line sits above the four buttons",
  html.indexOf('id="ftCtx"') < html.indexOf('class="ft-btn ft-trojan"'));
ok("the matched desk gets a brighter border style",
  html.indexOf('.ft-btn[data-fit="1"]{border-color:rgba(20,241,149,.55)') !== -1);
ok("the risky state gets its own tint", html.indexOf('.ft-ctx[data-state="risky"]') !== -1);
ok("the result line has a phone rule", /\.ft-ctx\{font-size:12px;padding:8px 10px\}/.test(html));

/* every state sentence exists in seven languages (D carries English first) */
var DICT = readDict("D");
ok("the dynamic dictionary parses", !!DICT);
["ft.ctxClean", "ft.ctxMixed", "ft.ctxRisky"].forEach(function (k) {
  ok("D." + k + " exists with seven languages", !!DICT[k] && DICT[k].length === 7, DICT[k] ? DICT[k].length : null);
  ok("D." + k + " has no empty language", !!DICT[k] && DICT[k].every(function (v) { return String(v).trim().length > 0; }));
});
ok("the risky line takes the flag count", DICT["ft.ctxRisky"][0].indexOf("{flags}") !== -1);
ok("the clean line takes the score", DICT["ft.ctxClean"][0].indexOf("{score}") !== -1);
ok("no state sentence promises a gain", ["ft.ctxClean", "ft.ctxMixed", "ft.ctxRisky"].every(function (k) {
  return !/[가-힣]{0,6}\s*보장|guaranteed|profit|수익\s*보장|必ず\u0026|garantizado/i.test(DICT[k].join(" "));
}));

/* behaviour: the state is chosen from the scan, and the desk follows it */
function makeEl(cls) {
  var parts = String(cls || "").split(/\s+/);
  return {
    className: cls || "",
    textContent: "",
    hidden: false,
    attrs: {},
    classList: { contains: function (c) { return parts.indexOf(c) !== -1; } },
    setAttribute: function (k, v) { this.attrs[k] = String(v); },
    removeAttribute: function (k) { delete this.attrs[k]; },
    getAttribute: function (k) { return this.attrs[k] === undefined ? null : this.attrs[k]; },
    reset: function () { this.hidden = true; this.textContent = ""; delete this.attrs["data-state"]; }
  };
}
var barEl = makeEl("ft-ctx");
var pickEl = makeEl("ft-pick");
var desks = [makeEl("ft-btn ft-trojan"), makeEl("ft-btn ft-gmgn"), makeEl("ft-btn ft-okx"), makeEl("ft-btn ft-bybit")];
var fakeDoc = {
  getElementById: function (id) { return id === "ftCtx" ? barEl : null; },
  querySelector: function (sel) {
    if (sel === "#ftScan .ft-grid") return { querySelectorAll: function () { return desks; } };
    if (sel === "#ftScan .ft-pick") return pickEl;
    return null;
  },
  addEventListener: function () { /* the language hook is exercised by the real page */ }
};
var modSrc = null;
var modAt = html.indexOf("window.AutoCatRefCtx = {");
if (modAt !== -1) {
  var open = html.lastIndexOf("<script>", modAt);
  var close = html.indexOf("</script>", modAt);
  if (open !== -1 && close !== -1) modSrc = html.slice(open + 8, close);
}
ok("the referral-context module ships in index.html", !!modSrc && modSrc.indexOf("function set(ctx)") !== -1);
if (modSrc) {
  barEl.reset();
  desks.forEach(function (d) { d.reset(); });
  var fakeWin = {};
  try { new Function("window", "document", modSrc)(fakeWin, fakeDoc); } catch (e) { ok("the module runs", false, e.message); }
  ok("the module runs", !!fakeWin.AutoCatRefCtx);
  var ctx = fakeWin.AutoCatRefCtx;
  if (ctx) {
    ok("nothing is shown before a scan", barEl.hidden === true);
    barEl.reset(); desks.forEach(function (d) { d.reset(); });
    ctx.set({ score: 88, flags: 0, rugged: false, mintAuthority: false, freezeAuthority: false });
    ok("a clean score reads as clean", ctx.state() === "clean", ctx.state());
    ok("the general pick block steps aside for the result line", pickEl.hidden === true);
    ok("a clean score names Trojan", barEl.textContent.indexOf("Trojan") !== -1 && barEl.getAttribute("data-state") === "clean");
    ok("only Trojan carries the highlight", desks[0].getAttribute("data-fit") === "1" &&
      desks[1].getAttribute("data-fit") === null && desks[3].getAttribute("data-fit") === null);

    barEl.reset(); desks.forEach(function (d) { d.reset(); });
    ctx.set({ score: 21, flags: 4, rugged: false, mintAuthority: false, freezeAuthority: false });
    ok("a low score reads as risky", ctx.state() === "risky", ctx.state());
    ok("a risky read names GMGN", barEl.textContent.indexOf("GMGN") !== -1);
    ok("the risky highlight moves to GMGN", desks[1].getAttribute("data-fit") === "1" && desks[0].getAttribute("data-fit") === null);

    barEl.reset(); desks.forEach(function (d) { d.reset(); });
    ctx.set({ score: 74, flags: 1, rugged: false, mintAuthority: true, freezeAuthority: false });
    ok("an open mint authority alone reads as risky", ctx.state() === "risky", ctx.state());

    barEl.reset(); desks.forEach(function (d) { d.reset(); });
    ctx.set({ score: 52, flags: 1, rugged: false, mintAuthority: false, freezeAuthority: false });
    ok("a middling score reads as mixed", ctx.state() === "mixed", ctx.state());
    ok("a mixed read asks cost first", barEl.textContent.indexOf("Bybit") !== -1 && desks[3].getAttribute("data-fit") === "1");

    ctx.clear();
    ok("clearing the scan hides the line again", barEl.hidden === true && desks[3].getAttribute("data-fit") === null);
    ok("clearing the scan brings the general pick block back", pickEl.hidden === false);
  }
}

/* ------------------------------------------------------------------ */
/* 4. ai.html — the page Meta reviews                                  */
/* ------------------------------------------------------------------ */
var ai = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
var BANNED = [
  "crypto", "cryptocurrency", "token", "tokens", "coin", "coins", "memecoin",
  "solana", "pumpfun", "pump.fun", "wallet", "wallets", "rug", "rugged",
  "rugpull", "investment", "invest", "profit", "profits", "profitable",
  "$AUTOCAT", "blockchain", "on-chain", "mint", "airdrop", "degen",
  "hodl", "moonshot", "presale", "dexscreener", "rugcheck", "geckoterminal",
  "referral", "affiliate"
];
var hits = [];
BANNED.forEach(function (w) {
  var re = new RegExp("(^|[^a-z0-9])" + w.replace(/[.$]/g, "\\$&") + "([^a-z0-9]|$)", "i");
  var m = ai.match(new RegExp(re.source, "gi"));
  if (m) hits.push(w + " x" + m.length);
});
ok("ai.html has zero coin / finance words", hits.length === 0, hits.join(", "));
ok("ai.html has no referral link", REF.every(function (r) { return ai.indexOf(r[1]) === -1; }));
var aiAdScripts = (ai.match(/<script[^>]+src="([^"]+)"/g) || []);
ok("ai.html runs only the AdSense site tag as a script, and the one A-ADS frame",
  /* 2026-12-10 (playbook 505): the brief puts one A-ADS sponsor row above the
     footer, the same adaptive unit the home page runs. It is a frame, not a
     second script, so the script count and the AdSense tag stay as they were. */
  (ai.split("acceptable.a-ads.com/2464504/").length - 1) === 1 && ai.indexOf("ad.a-ads.com") === -1 &&
  aiAdScripts.length === 1 &&
  aiAdScripts[0].indexOf("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122") !== -1 &&
  !/data-ad-slot|data-ad-client|adsbygoogle\s*=\s*window/.test(ai), aiAdScripts);
ok("ai.html carries the GA4 tag once, deferred",
  (ai.split("G-HHENTPNWC8").length - 1) >= 2 && ai.indexOf("setTimeout(loadTag, 1200)") !== -1 &&
  ai.indexOf("googletagmanager.com/gtag/js?id=G-HHENTPNWC8") !== -1);
ok("ai.html hero hands off to the full terminal",
  /hero-cta[\s\S]{0,400}class="btn btn-primary btn-hub" href="https:\/\/autocatsol\.com\/">Open Full 176-Tool Terminal/.test(ai));
ok("ai.html hands off from the hero, the instant result, the middle and the bottom",
  count(ai, 'class="btn btn-primary btn-hub" href="https://autocatsol.com/"') === 4,
  count(ai, 'class="btn btn-primary btn-hub" href="https://autocatsol.com/"'));
ok("ai.html still keeps a plain Open Full Workspace button",
  /<a class="btn btn-primary[^"]*" href="https:\/\/autocatsol\.com\/">Open Full Workspace/.test(ai));
ok("the glowing hand-off button has its own style", /\.btn-hub\{/.test(ai) && /@keyframes hubGlow/.test(ai));
ok("the glow respects reduced motion", /prefers-reduced-motion:reduce\)\{\.btn-hub\{animation:none\}\}/.test(ai));
ok("ai.html keeps a single h1", (ai.match(/<h1[\s>]/g) || []).length === 1);

if (failures) {
  console.error("\n" + failures + " referral-bar check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll referral-bar checks passed (4 desks, " + pages.length + " scan pages, ai.html clean).");
