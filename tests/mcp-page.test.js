#!/usr/bin/env node
/* =====================================================================
   /mcp.html — the install sheet for autocat-mcp, the free Solana MCP
   server behind Claude Desktop, Cursor and Windsurf.

   The page has one job: somebody who wants an AI client to read Solana
   lands, copies one JSON block, restarts the client, and asks a token
   question. Everything it promises has to be true of the server that
   actually ships in mcp/, so this test holds three things together:

     1. The three tool names and the one real BONK reply are the ones in
        mcp/lib/tools.js and mcp/test/evidence — not invented numbers.
     2. All three config blocks are exact: the release tarball URL that
        works today, the local node entry point with the five client
        paths, and the Deno one-liner plus the .mcp.json it belongs in.
     3. The page stays clean and is open to the index since 2026-12-10
        (index,follow, listed in sitemap.xml, no scripts, no trackers, no
        third-party assets) — an outside article names it as its
        canonical — and the bot and CLI pages now point here from their
        nav and footer.

   Run:  node tests/mcp-page.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var html = fs.readFileSync(path.join(ROOT, "mcp.html"), "utf8");
var bot = fs.readFileSync(path.join(ROOT, "bot.html"), "utf8");
var cli = fs.readFileSync(path.join(ROOT, "cli.html"), "utf8");
var failures = 0;
function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label + (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}
function check(label, actual, expected) {
  ok(label + " (" + JSON.stringify(actual) + ")", actual === expected, expected);
}
function count(hay, needle) {
  return hay.split(needle).length - 1;
}

/* ---- the page itself ---- */
ok("the page exists and is one page", html.indexOf("<!DOCTYPE html>") === 0 && html.indexOf("</html>") !== -1);
ok("the title names the three clients",
  html.indexOf("<title>Free Solana MCP Server for Claude Desktop, Cursor &amp; Windsurf</title>") !== -1);
ok("the headline names the job",
  html.indexOf("<h1>Free Solana MCP server for Claude Desktop, Cursor and Windsurf</h1>") !== -1);
ok("the hero says it is free, MIT and wallet-free",
  html.indexOf("Free · MIT · zero dependencies · no wallet") !== -1);

/* ---- outside the index, on purpose ---- */
ok("index,follow so an outside article can point its canonical here",
  html.indexOf('<meta name="robots" content="index,follow,max-image-preview:large">') !== -1);
ok("self-canonical",
  html.indexOf('<link rel="canonical" href="https://autocatsol.com/mcp.html">') !== -1);
ok("no <script> at all", html.indexOf("<script") === -1);
/* 2026-12-10 (playbook 505): the same single A-ADS sponsor row the other free
   pages carry now sits above this footer. One frame, the site's own unit, and
   it stays outside the install copy the page exists for. */
ok("the only iframe is the one A-ADS sponsor row",
  (html.match(/<iframe/g) || []).length === 1 &&
  html.indexOf("<iframe data-aa='2464504'") !== -1 &&
  html.indexOf("data-sponsor=\"aads-2464504\"") !== -1 &&
  html.indexOf('<section class="acsp-row"') < html.indexOf('<footer class="lg-foot">'));
ok("no third-party stylesheet", !/<link[^>]+rel="stylesheet"[^>]+href="https?:/.test(html));
ok("no tracking host rides along", !/googletagmanager|google-analytics|gtag\(|fbq\(|clarity\.ms|plausible|matomo|hotjar/i.test(html));
ok("styles are the site's own file", html.indexOf('<link rel="stylesheet" href="legal.css">') !== -1);
ok("the nav marks this page current", html.indexOf('<a href="/mcp.html" aria-current="page">MCP</a>') !== -1);

/* ---- the three tools, by the names the server registers ---- */
["scan_solana_token", "get_autocat_tools_info", "check_solana_error_hint"].forEach(function (name) {
  ok("the page names " + name, html.indexOf("<code>" + name + "</code>") !== -1);
});
var guide = fs.readFileSync(path.join(ROOT, "mcp", "lib", "tools.js"), "utf8");
["scan_solana_token", "get_autocat_tools_info", "check_solana_error_hint"].forEach(function (name) {
  ok(name + " is registered in mcp/lib/tools.js", guide.indexOf("name: '" + name + "'") !== -1);
});
check("the server registers exactly three tools", (guide.match(/name: '[a-z_]+',\n/g) || []).length, 3);

/* ---- one real reply, with the numbers the server printed ---- */
ok("the real BONK mint is on the page", html.indexOf("DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263") !== -1);
ok("price and market cap are the live read",
  html.indexOf("$0.000001906") !== -1 && html.indexOf("$169.44M") !== -1);
ok("liquidity, volume and holders are the live read",
  html.indexOf("$662.7K") !== -1 && html.indexOf("$337.2K") !== -1 && html.indexOf("2,130,397") !== -1);
ok("the RugCheck score and its one open flag are shown",
  html.indexOf("7/100") !== -1 && html.indexOf("Mutable metadata") !== -1);
ok("the contract safety lines are shown",
  html.indexOf("mint authority") !== -1 && html.indexOf("38.2%") !== -1 && html.indexOf("10.62%") !== -1);
ok("the capture is dated and timed, not passed off as evergreen",
  html.indexOf("Captured 10 December 2026 at 16:36 KST") !== -1 && html.indexOf("25,264 ms") !== -1);
ok("the reply shape is explained: text plus structuredContent",
  html.indexOf("structuredContent") !== -1 && html.indexOf("content[0].text") !== -1);

/* ---- config block ① : the release tarball, which resolves today ---- */
var TGZ = "https://github.com/ij8055563-wq/Autocat-mec/releases/download/v1.0.1/autocat-mcp-1.0.1.tgz";
ok("the release tarball URL is exact", html.indexOf(TGZ) !== -1);
check("the tarball URL is offered once as the copy-paste argument", count(html, '"' + TGZ + '"'), 1);
ok("the npx form carries -y", html.indexOf('<span class="s">"-y"</span>') !== -1);
ok("the page says the npm name is not published yet, rather than pretending",
  html.indexOf("is not on the npm registry yet") !== -1 && html.indexOf("404") !== -1);

/* ---- config block ② : the local checkout ---- */
ok("the local form launches node on the v1.0.1 entry point",
  html.indexOf('<span class="k">"command"</span>: <span class="s">"node"</span>') !== -1 &&
  html.indexOf("/absolute/path/to/Autocat-mec/index.js") !== -1);
ok("the server really is at mcp/index.js", fs.existsSync(path.join(ROOT, "mcp", "index.js")));
check("the three config blocks use the mcpServers shape", count(html, '"mcpServers"'), 3);

/* ---- config block ③ : the Deno URL, one line and no checkout ---- */
var DENO_URL = "https://raw.githubusercontent.com/ij8055563-wq/Autocat-mec/main/index.js";
var DENO_FLAGS = "--allow-net=raw.githubusercontent.com,api.dexscreener.com,api.rugcheck.xyz,lite-api.jup.ag";
ok("the Deno one-liner is on the page",
  html.indexOf("deno run " + DENO_FLAGS + " " + DENO_URL) !== -1);
ok("no stale 1.0.0 marker survives on the page", html.indexOf("1.0.0") === -1);
ok("the page names the version the server prints", html.indexOf("autocat-mcp 1.0.1") !== -1);
ok("the Scoop and Homebrew installs are on the page",
  html.indexOf("scoop bucket add autocat-mec https://github.com/ij8055563-wq/Autocat-mec") !== -1 &&
  html.indexOf("brew tap ij8055563-wq/autocat-mec https://github.com/ij8055563-wq/Autocat-mec") !== -1);
ok("the Deno block names deno as the command",
  html.indexOf('<span class="k">"command"</span>: <span class="s">"deno"</span>') !== -1);
check("the four-host allow-net flag appears in the one-liner, the args and the verify line", count(html, DENO_FLAGS), 3);
ok("the Deno block is a complete .mcp.json object",
  /<pre>\{\s*<span class="k">"mcpServers"<\/span>/.test(html));
ok("the .mcp.json shape is named as a file to save", html.indexOf("<code>.mcp.json</code>") !== -1);
ok("the page points at the plain-Node URL form as an alternative",
  html.indexOf("github:ij8055563-wq/Autocat-mec") !== -1);

/* ---- where each client keeps the file ---- */
[["Claude Desktop macOS", "~/Library/Application Support/Claude/claude_desktop_config.json"],
 ["Claude Desktop Windows", "%APPDATA%\\Claude\\claude_desktop_config.json"],
 ["Claude Desktop Linux", "~/.config/Claude/claude_desktop_config.json"],
 ["Cursor", "~/.cursor/mcp.json"],
 ["Windsurf", "~/.codeium/windsurf/mcp_config.json"]
].forEach(function (pair) { ok(pair[0] + " path: " + pair[1], html.indexOf(pair[1]) !== -1); });

/* ---- trust lines a reader needs before pasting ---- */
["No wallet", "Zero dependencies", "Read-only", "Not financial advice",
 "It cannot touch a wallet", "It cannot promise a token is safe"].forEach(function (line) {
  ok("says: " + line, html.indexOf(line) !== -1);
});
ok("the feeds are named", html.indexOf("DexScreener") !== -1 && html.indexOf("RugCheck") !== -1 && html.indexOf("Jupiter") !== -1);

/* ---- the site's other doors ---- */
["/ai.html", "/cli.html", "/bot.html", "/embed.html", "/errors/", "/scan/"].forEach(function (href) {
  ok("links to " + href, html.indexOf('href="' + href + '"') !== -1);
});

/* ---- bot.html and cli.html point here, nav and footer ---- */
ok("bot.html nav links the MCP page", bot.indexOf('<a href="/mcp.html">MCP</a>') !== -1);
ok("bot.html footer links the MCP page", bot.indexOf('<a href="/mcp.html">MCP server</a>') !== -1);
ok("cli.html nav links the MCP page", cli.indexOf('<a href="/mcp.html">MCP</a>') !== -1);
ok("cli.html footer links the MCP page", cli.indexOf('<a href="/mcp.html">MCP server</a>') !== -1);

/* ---- in the sitemap since 2026-12-10 ---- */
var xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
check("the sitemap still holds 1000 URLs", (xml.match(/<loc>/g) || []).length, 1000);
ok("mcp.html is listed in the sitemap once", xml.split("<loc>https://autocatsol.com/mcp.html</loc>").length - 1 === 1);

if (failures) {
  console.error("\n" + failures + " MCP-page check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll MCP-page checks passed (three tools, three exact configs, five client paths, zero scripts).");
