#!/usr/bin/env node
/* =====================================================================
   Site hygiene — the 2026-12-19 (1219a) GitHub-404 batch.

   While the GitHub account is spam-flagged (ticket #5162994) every
   github.com/ij8055563-wq / raw.githubusercontent.com/ij8055563-wq URL
   answers an anonymous 404. This file pins the temporary hide:

     1. No served HTML page, llms file or the search index carries an
        active ij8055563-wq link (HTML comments stripped first).
     2. The hidden snippets keep a `gh-flag-temp-hidden` marker so the
        single 1219a commit can be reverted or the comment reopened, and
        the three product pages carry a visible temporary notice.
     3. The six i18n packs, the three deployed package.json files, the
        MCP tools-info module and the three builder data files carry no
        live handle; llms-full's builder drops HTML comments.

   Run:  node tests/site-hygiene-1219a.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var failures = 0;
var checks = 0;
function ok(label, cond, detail) {
  checks += 1;
  if (!cond) failures += 1;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 300)));
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function stripComments(html) { return String(html).replace(/<!--[\s\S]*?-->/g, ""); }
function count(hay, needle) { return hay.split(needle).length - 1; }

var SKIP = { ".git": 1, node_modules: 1, tests: 1, tools: 1 };
function walk(dir, rel, ext, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (SKIP[e.name]) return;
    var full = path.join(dir, e.name);
    var r = rel ? rel + "/" + e.name : e.name;
    if (e.isDirectory()) walk(full, r, ext, out);
    else if (e.name.slice(-ext.length) === ext) out.push(r);
  });
  return out;
}

/* ---------- 1. active links are gone from every served surface ---------- */
var pages = walk(ROOT, "", ".html", []);
var live = [];
pages.forEach(function (rel) {
  var visible = stripComments(read(rel));
  if (visible.indexOf("ij8055563-wq") !== -1) live.push(rel + ":" + count(visible, "ij8055563-wq"));
});
ok("no served HTML page has an active ij8055563-wq link (" + pages.length + " pages scanned)",
  live.length === 0, live.slice(0, 10));

var LLMS = ["llms.txt", "llms-full.txt", "llms-full-2.txt", "llms-full-3.txt", "llms-full-4.txt"];
var llmsLeft = LLMS.filter(function (f) {
  return fs.existsSync(path.join(ROOT, f)) && read(f).indexOf("ij8055563-wq") !== -1;
});
ok("llms.txt and every llms-full part are free of ij8055563-wq", llmsLeft.length === 0, llmsLeft);
ok("llms.txt names no GitHub Action line and no ext-v1.0 release link",
  read("llms.txt").indexOf("GitHub Action v1.0") === -1 && read("llms.txt").indexOf("ext-v1.0") === -1);
ok("the search index carries no ij8055563-wq",
  read("assets/js/tool-search.js").indexOf("ij8055563-wq") === -1);

/* ---------- 2. the hide is reversible: markers stay in place ---------- */
var MARKED = ["404.html", "about.html", "action.html", "cli.html", "contact.html", "ext/privacy.html",
  "guides.html", "index.html", "mcp.html", "privacy.html", "reports/2026-w50.html",
  "reports/index.html", "reports/methodology.html"];
var missingMark = MARKED.filter(function (f) { return read(f).indexOf("gh-flag-temp-hidden") === -1; });
ok("every edited HTML page keeps a gh-flag-temp-hidden marker", missingMark.length === 0, missingMark);
["action.html", "cli.html", "mcp.html"].forEach(function (f) {
  ok(f + " carries the visible temporary notice", read(f).indexOf('data-gh-flag-temp-hidden="notice"') !== -1);
  ok(f + " points the reader at a working page", read(f).indexOf('href="/ai"') !== -1 && read(f).indexOf('href="/bot"') !== -1);
});
ok("the replaced 404-page cards now point at internal 200 pages",
  read("errors/wallet-not-ready-error.html").indexOf('<a href="/bot">Telegram bot</a>') !== -1 &&
  read("errors/wallet-not-ready-error.html").indexOf("github.com/ij8055563-wq") === -1);

/* ---------- 3. the six i18n packs ---------- */
var LANGS = ["ko", "ja", "zh", "es", "vi", "id"];
LANGS.forEach(function (code) {
  var pack = JSON.parse(read("i18n/" + code + ".json"));
  var all = JSON.stringify(pack);
  ok("i18n/" + code + ".json carries no ij8055563-wq", all.indexOf("ij8055563-wq") === -1);
  ok("i18n/" + code + ".json FAQ answer no longer claims a public GitHub repo",
    /temporarily|임시|一時|暂时|temporal|tạm|sementara/i.test(pack.D["faq.a10"]) && pack.D["faq.a10"].indexOf("GitHub") === -1);
  ok("i18n/" + code + ".json drops the dead copy-map key", !Object.prototype.hasOwnProperty.call(pack.T, "ij8055563-wq/auto-cat"));
});

/* ---------- 4. deployed package metadata and the MCP module ---------- */
["action/package.json", "cli/package.json", "mcp/package.json"].forEach(function (rel) {
  var raw = read(rel), parsed = null;
  try { parsed = JSON.parse(raw); } catch (e) { parsed = null; }
  ok(rel + " is valid JSON", parsed !== null);
  ok(rel + " drops the dead repository/bugs URLs",
    raw.indexOf("ij8055563-wq") === -1 && parsed && !parsed.repository && !parsed.bugs && !!parsed._ghFlagTempHidden);
});
var ti = read("mcp/lib/tools-info.js");
var tiLive = ti.replace(/\/\*[\s\S]*?\*\//g, "");
ok("mcp/lib/tools-info.js has no live ij8055563-wq URL", tiLive.indexOf("ij8055563-wq") === -1);
ok("mcp/lib/tools-info.js keeps a hidden marker for the two restored URLs",
  ti.indexOf("gh-flag-temp-hidden") !== -1 && tiLive.indexOf("github: ''") !== -1);

/* ---------- 5. builders emit no handle and llms-full strips comments ---------- */
["tools/errors-pages.batch4.js", "tools/guides-intl.kodevbatch.js", "tools/qa-pages.data.js"].forEach(function (rel) {
  ok(rel + " carries no ij8055563-wq", read(rel).indexOf("ij8055563-wq") === -1);
});
["errors/wallet-not-ready-error.html", "ko/guides/deno-one-line-mcp-autocat.html",
  "qa/run-solana-mcp-deno-zero-install.html"].forEach(function (rel) {
  ok(rel + " (rebuilt) carries no ij8055563-wq", read(rel).indexOf("ij8055563-wq") === -1);
});
ok("build-llms-full.js strips HTML comments before reading page text",
  read("tools/build-llms-full.js").indexOf(".replace(/<!--[\\s\\S]*?-->/g, \" \")") !== -1);

console.log("\n" + checks + " checks · " +
  (failures ? failures + " FAILED" : "all 1219a gh-404 hide checks passed."));
process.exit(failures ? 1 : 0);
