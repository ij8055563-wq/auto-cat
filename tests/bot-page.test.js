#!/usr/bin/env node
/* =====================================================================
   /bot.html — the group-admin landing for @autocat_sol_ai_bot.

   The page has one job: a group owner who has never heard of us lands,
   sees a real reply, believes it is free and safe, and taps "Add".

   It was outside the index (noindex,follow) until 2026-12-10, when the
   playbook 251 work found an outside article pointing its canonical here;
   it is index,follow now and listed in the 749-URL sitemap, so this test
   is the one place that holds the page honest: every one of the bot's 30
   menu commands (26 until the 14 December room update added /tools /ca
   /site /faq) must be described, the one-click group link must be
   exact, and the page must stay clean — no scripts, no trackers, no
   third-party assets.

   Run:  node tests/bot-page.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(ROOT, "bot.html"), "utf8");
var cli = fs.readFileSync(path.join(ROOT, "cli.html"), "utf8");
var failures = 0;
function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label + (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}
function check(label, actual, expected) {
  ok(label + " (" + JSON.stringify(actual) + ")", actual === expected, expected);
}

/* ---- the door itself ---- */
ok("the page exists and is one page", html.indexOf("<!DOCTYPE html>") === 0 && html.indexOf("</html>") !== -1);
ok("the one-click group link is exact",
  html.indexOf("https://t.me/autocat_sol_ai_bot?startgroup=true") !== -1 &&
  (html.match(/t\.me\/autocat_sol_ai_bot\?startgroup=true/g) || []).length >= 2,
  (html.match(/startgroup=true/g) || []).length);
ok("the DM link opens on a finished check, not an empty welcome",
  html.indexOf("https://t.me/autocat_sol_ai_bot?start=scan_") !== -1 &&
  html.indexOf("https://t.me/autocat_sol_ai_bot?start=1") === -1);
ok("the headline names the job in plain words", /A free Telegram bot that tells your group which coins are scams/.test(html));
ok("the opening sentence is beginner language, not scanner jargon",
  /answers in about three seconds with one colour and one sentence/.test(html));
ok("the first screen states the three colours",
  html.indexOf("🟢") !== -1 && html.indexOf("🟡") !== -1 && html.indexOf("🔴") !== -1);
ok("a reader is sent to the everyday hub too", html.indexOf('href="/easy/"') !== -1);
ok("the page says who runs it", html.indexOf("Powered by") !== -1 && html.indexOf('href="/">autocatsol.com</a>') !== -1);

/* ---- in the index since 2026-12-10 (playbook 251) ---- */
ok("index,follow so an outside article can point its canonical here",
  html.indexOf('<meta name="robots" content="index,follow,max-image-preview:large">') !== -1);
ok("self-canonical", html.indexOf('<link rel="canonical" href="https://autocatsol.com/bot.html">') !== -1);
ok("no <script> at all", html.indexOf("<script") === -1);
/* 2026-12-10 (playbook 505): a paying sponsor row above the footer is one
   A-ADS frame from the site's own unit — no script, no cookie the page sets,
   and nothing inside the page it can read. It is the only frame on the page. */
ok("the only iframe is the one A-ADS sponsor row",
  (html.match(/<iframe/g) || []).length === 1 &&
  html.indexOf("<iframe data-aa='2464504'") !== -1 &&
  html.indexOf("data-sponsor=\"aads-2464504\"") !== -1 &&
  html.indexOf('<section class="acsp-row"') < html.indexOf('<footer class="lg-foot">'));
ok("no third-party stylesheet", !/<link[^>]+rel="stylesheet"[^>]+href="https?:/.test(html));
ok("no tracking host rides along", !/googletagmanager|google-analytics|gtag\(|fbq\(|clarity\.ms|plausible|matomo|hotjar/i.test(html));
ok("styles are the site's own file", html.indexOf('<link rel="stylesheet" href="legal.css">') !== -1);

/* ---- the 30 menu commands, all of them ---- */
var COMMANDS = ["price", "whale", "meta", "new", "rent", "call", "fear", "ask", "analyze", "signal",
  "graduating", "check", "trending", "compare", "card", "raid", "meme", "wallet", "alert",
  "invite", "invites", "calc", "predict", "pnl", "news",
  "tools", "ca", "site", "faq", "links"];
check("the menu has 30 commands", COMMANDS.length, 30);
var undocumented = COMMANDS.filter(function (c) { return html.indexOf(">" + "/" + c) === -1; });
ok("every one of the 30 commands appears as its own /command", undocumented.length === 0, undocumented);

/* the section badges must add up to the same 30 */
var badges = [];
var re = /<span>(\d+) commands<\/span>/g, m;
while ((m = re.exec(html))) badges.push(Number(m[1]));
check("the four sections are 6 + 7 + 13 + 4", badges.join("+"), "6+7+13+4");
check("and add up to the menu", badges.reduce(function (a, b) { return a + b; }, 0), 30);

/* ---- the group-specific promises ---- */
ok("/scan is shown as the alias groups already type", html.indexOf("/scan") !== -1 && html.indexOf("Same reply as <code>/check</code>") !== -1);
ok("the 3-second rug check is described", html.indexOf("3-second rug check") !== -1);
ok("price, liquidity and market cap are named in the preview",
  html.indexOf("Price $0.0000019053") !== -1 && html.indexOf("Liq $660.71K") !== -1 && html.indexOf("MC $167.30M") !== -1);
ok("RugCheck score, authorities and holders are in the preview",
  html.indexOf("RugCheck score 7") !== -1 && html.indexOf("Mint auth: revoked") !== -1 && html.indexOf("Freeze auth: revoked") !== -1 && html.indexOf("Holders: 2129463") !== -1);
ok("the preview carries the real BONK mint", html.indexOf("DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263") !== -1);
ok("the preview is labelled as a real reply, not a mock-up", html.indexOf("the numbers are live, not a mock-up") !== -1);
ok("the lowest-score-is-safest rule is stated", html.indexOf("Lower is safer") !== -1);

/* ---- the install guide ---- */
ok("three install steps", (html.match(/<li><b>/g) || []).length >= 3);
ok("no admin rights needed is said plainly", html.indexOf("no admin rights needed") !== -1);
ok("removal is explained", html.indexOf("Removing it is the same two taps") !== -1);

/* ---- the trust block ---- */
["No wallet connection", "Read-only data", "No spam DMs, no group blasts", "Commands only", "Not financial advice"]
  .forEach(function (line) { ok("trust: " + line, html.indexOf(line) !== -1); });

/* ---- the site's other doors ---- */
["/ai.html", "/cli.html", "/embed.html", "/scan/", "/compare/", "/guides/"].forEach(function (href) {
  ok("links to " + href, html.indexOf('href="' + href + '"') !== -1);
});

/* ---- the CLI page points here, without shouting ---- */
ok("cli.html nav links the bot page", cli.indexOf('<a href="/bot.html">Telegram bot</a>') !== -1);
ok("cli.html footer links the bot page", (cli.match(/<a href="\/bot\.html">Telegram bot<\/a>/g) || []).length >= 2);

if (failures) {
  console.error("\n" + failures + " bot-page check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll bot-page checks passed (30 commands, exact group link, zero scripts).");
