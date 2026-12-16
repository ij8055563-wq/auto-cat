#!/usr/bin/env node
/* =====================================================================
   AI crawler guard — robots.txt and llms.txt.

   Answer engines (ChatGPT, Perplexity, Claude, Gemini/Copilot) read two
   files before they ever look at a page:

     1. robots.txt — every AI crawler named in the growth playbook must be
        explicitly allowed, and the plain `User-agent: *` block must stay
        at the top so nothing regresses for the ordinary crawlers;

     2. llms.txt — the one-page brief an answer engine quotes: what the
        site is, the 176-tool number, the hub links, the 60 direct links
        to individual pages, and the Q&A. Every link in it must resolve to
        a file in this repository, so the file cannot drift into a dead
        link after a rename.

   Run:  node tests/ai-crawlers.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var failures = 0;

function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}

/* ------------------------------------------------------------------ */
/* 1. robots.txt                                                       */
/* ------------------------------------------------------------------ */
var robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");

ok("the open block is first", /^User-agent: \*\s*\nAllow: \/\s*\n/.test(robots), robots.slice(0, 40));
ok("the sitemap is declared once",
  (robots.match(/^Sitemap: https:\/\/autocatsol\.com\/sitemap\.xml$/gm) || []).length === 1);
ok("robots.txt never disallows anything", !/^\s*Disallow:\s*\S/m.test(robots), robots.match(/Disallow:.*/));

var AI_AGENTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended",
  "Applebot", "Applebot-Extended",
  "Bingbot", "BingPreview",
  "CCBot", "Amazonbot", "DuckAssistBot", "meta-externalagent", "cohere-ai", "YouBot", "MistralAI-User"
];

/* each named agent must sit in a group that allows the whole site */
var groups = robots.split(/\n\s*\n/).map(function (block) {
  var lines = block.split("\n").map(function (l) { return l.trim(); }).filter(Boolean);
  var agents = lines.filter(function (l) { return /^User-agent:/i.test(l); })
    .map(function (l) { return l.split(":")[1].trim(); });
  var rules = lines.filter(function (l) { return /^(Allow|Disallow):/i.test(l); });
  return { agents: agents, rules: rules };
});

function groupFor(agent) {
  return groups.filter(function (g) { return g.agents.indexOf(agent) !== -1; }).pop();
}

AI_AGENTS.forEach(function (agent) {
  var gi = robots.indexOf("User-agent: " + agent);
  ok(agent + " is named", gi !== -1);
  if (gi === -1) return;
  var g = groupFor(agent);
  var allows = g && g.rules.some(function (r) { return /^Allow:\s*\/\s*$/i.test(r); });
  var denies = g && g.rules.some(function (r) { return /^Disallow:\s*\S/i.test(r); });
  ok(agent + " is allowed the whole site", !!allows && !denies, g && g.rules);
});

ok("llms.txt is pointed at from robots.txt",
  robots.indexOf("https://autocatsol.com/llms.txt") !== -1);

/* ------------------------------------------------------------------ */
/* 2. llms.txt                                                         */
/* ------------------------------------------------------------------ */
var LLMS = path.join(ROOT, "llms.txt");
ok("llms.txt exists", fs.existsSync(LLMS), LLMS);
var llms = fs.existsSync(LLMS) ? fs.readFileSync(LLMS, "utf8") : "";

ok("llms.txt starts with a title", /^# .+/.test(llms), llms.slice(0, 40));
ok("the title names the site", /^# .*AutoCat/.test(llms), llms.split("\n")[0]);
ok("a one-line summary follows the title", /^# .+\n\n> .+/m.test(llms) || /^# .+\n\n> /.test(llms.split("\n").slice(0, 4).join("\n")));
ok("the 176-tool number is stated", /\b176\b/.test(llms));
ok("the no-wallet and no-sign-up promise is stated",
  /no wallet/i.test(llms) && /no sign-up/i.test(llms));
ok("no stale 171 count", llms.indexOf("171") === -1);
ok("there is a Q&A block an engine can quote", /^## Q&A/m.test(llms));
ok("the Q&A answers the free / wallet question",
  /\*\*Is AutoCat free\?\*\*/.test(llms) && /\*\*Do I need to connect a wallet/.test(llms));

["/guides/", "/compare/", "/errors/", "/glossary/", "/scan/", "/ai.html", "/whitepaper.html"].forEach(function (hub) {
  ok("llms.txt links " + hub, llms.indexOf("(https://autocatsol.com" + hub + ")") !== -1);
});

/* every autocatsol.com link in llms.txt has to land on a real file */
var links = (llms.match(/\]\(https:\/\/autocatsol\.com[^)]*\)/g) || [])
  .map(function (m) { return m.slice(2, -1).replace("https://autocatsol.com", "").split("#")[0].split("?")[0]; });
var uniq = links.filter(function (v, i) { return links.indexOf(v) === i; });
ok("llms.txt carries a useful number of links", uniq.length >= 8, uniq.length);

var missing = uniq.filter(function (p) {
  var rel = p.replace(/^\//, "");
  var file = rel === "" ? "index.html" : (/\/$/.test(rel) || rel === "" ? rel + "index.html" : rel);
  return !fs.existsSync(path.join(ROOT, file));
});
ok("every llms.txt link resolves to a file", missing.length === 0, missing);

/* The size an answer engine will actually fetch in one pass.

   The budget moved from 12,288 to 24,576 bytes on 2026-12-11 (playbook
   3151, GEO pack). The file carried no deep link at all — 45 links, every
   one of them a hub — so an engine had nothing to cite on a specific
   question; the "Direct links" section adds the 60 pages the pack
   measured, and that costs about 7 KB. 12,288 was never a product limit,
   just the number the file happened to sit under; the promise it stood for
   is that llms.txt stays one small fetch, which is now checked twice: raw
   under 24 KB and gzipped under 8 KB, the size actually on the wire. */
ok("llms.txt stays small (< 24 KB raw)", Buffer.byteLength(llms, "utf8") < 24576, Buffer.byteLength(llms, "utf8"));
ok("llms.txt stays one small fetch (< 8 KB gzipped)",
  require("zlib").gzipSync(llms, { level: 9 }).length < 8192,
  require("zlib").gzipSync(llms, { level: 9 }).length);
ok("llms.txt carries the direct-link section", /^## Direct links/m.test(llms));
ok("the direct links reach individual pages, not just hubs",
  (llms.match(/^- .*\]\(https:\/\/autocatsol\.com\/(dev|qa|errors|glossary|compare|guides|scan|cheatsheets)\//gm) || []).length >= 40,
  (llms.match(/^- .*\]\(https:\/\/autocatsol\.com\/(dev|qa|errors|glossary|compare|guides|scan|cheatsheets)\//gm) || []).length);

/* ------------------------------------------------------------------ */
/* 3. the sitemap keeps its 1000 URLs and llms.txt out           */
/* ------------------------------------------------------------------ */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap still holds 1000 URLs", (sm.match(/<loc>/g) || []).length === 1000, (sm.match(/<loc>/g) || []).length);
ok("llms.txt is not a sitemap URL", sm.indexOf("llms.txt") === -1);

/* ------------------------------------------------------------------ */
/* 4. the home page proves the site to Naver                           */
/* ------------------------------------------------------------------ */
/* Naver Search Advisor verifies a site by reading one meta tag on the
   home page (playbook 202). The token is Naver's, not ours, so it is
   pinned here: a head rewrite that drops the line would quietly take
   the site out of Naver's ownership check. One tag, in the <head>, no
   second copy and no key-file variant (the verification also accepts an
   HTML file at the root, and the brief asked for the meta tag alone). */
var home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
var homeHead = home.slice(0, home.indexOf("</head>"));
var NAVER = '<meta name="naver-site-verification" content="750b02b5734114a58ccc028f239e6845d52ba8e3" />';
ok("index.html carries the Naver ownership tag once",
  (home.split(NAVER).length - 1) === 1, (home.split(NAVER).length - 1));
ok("the Naver ownership tag sits in the head", homeHead.indexOf(NAVER) !== -1);
ok("no Naver ownership key file is shipped alongside",
  !fs.readdirSync(ROOT).some(function (f) { return /^naver.*\.html$/.test(f); }));

console.log("\n" + (failures ? failures + " FAILED" : "All AI crawler checks passed."));
process.exit(failures ? 1 : 0);
