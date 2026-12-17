#!/usr/bin/env node
/* =====================================================================
   Repository files stay out of search results — _headers.

   The deploy folder is the repository's own tree, so autocatsol.com answers
   three addresses that are paperwork rather than pages:

     /README.md   text/markdown, the build notes
     /LICENSE     application/octet-stream, the MIT text
     /CNAME       application/octet-stream, the apex domain line

   Two locks, and this file is the second one:

     1. robots.txt disallows the three (2026-12-17, playbook "next ten" #5).
        tests/ai-crawlers.test.js already pins that list.
     2. _headers gives the same three `X-Robots-Tag: noindex, nofollow`.
        A blocked address is not fetched, so the header matters at the moment
        the block is lifted, and to the crawlers and unfurlers that never read
        robots.txt at all.

   What this guard refuses to let happen:

     - the file disappears, and the second lock with it;
     - a path is added or mistyped, so a header lands somewhere it was not
       meant to go, or does not land where the intent says it should;
     - the header loses `noindex`, or says `index`;
     - a wildcard or a rule on "/" fences off pages a visitor can read — the
       one promise the site makes everywhere else in robots.txt;
     - _headers and robots.txt drift apart, so a reader cannot tell which
       addresses are the paperwork.

   Run:  node tests/noindex-headers.test.js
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
/* 1. the file exists and parses as Cloudflare Pages expects           */
/* ------------------------------------------------------------------ */
var HEADERS = path.join(ROOT, "_headers");
ok("_headers sits at the root of the deploy tree", fs.existsSync(HEADERS), HEADERS);

var source = fs.existsSync(HEADERS) ? fs.readFileSync(HEADERS, "utf8") : "";

/* Cloudflare Pages: a rule is a path on its own line starting with "/", and
   the headers for it are indented lines under that path. Anything else on an
   unindented line would be read as a path and fail the deploy. */
var rules = [];
var shape = [];
source.split("\n").forEach(function (raw) {
  var line = raw.replace(/\s+$/, "");
  if (!line.trim() || /^\s*#/.test(line)) return;
  if (/^\s/.test(line)) {
    var m = line.trim().match(/^([A-Za-z0-9-]+):\s*(.*)$/);
    if (!m) shape.push(line);
    var last = rules[rules.length - 1];
    if (last && m) last.headers.push({ name: m[1], value: m[2] });
    return;
  }
  if (line.charAt(0) !== "/") { shape.push(line); return; }
  rules.push({ path: line, headers: [] });
});

ok("every line is a rule path, an indented header or a comment", shape.length === 0, shape);
ok("the file carries rules", rules.length > 0, rules.length);
ok("every rule carries at least one header",
  rules.every(function (r) { return r.headers.length > 0; }),
  rules.filter(function (r) { return !r.headers.length; }).map(function (r) { return r.path; }));

/* ------------------------------------------------------------------ */
/* 2. exactly the three repository files, each with the header         */
/* ------------------------------------------------------------------ */
var NON_PAGE = ["/README.md", "/LICENSE", "/CNAME"];

ok("the rules cover exactly the three repository files",
  rules.length === NON_PAGE.length && NON_PAGE.every(function (p) {
    return rules.some(function (r) { return r.path === p; });
  }),
  rules.map(function (r) { return r.path; }));
ok("no rule names a path outside that list",
  rules.every(function (r) { return NON_PAGE.indexOf(r.path) !== -1; }),
  rules.map(function (r) { return r.path; }).filter(function (p) { return NON_PAGE.indexOf(p) === -1; }));

NON_PAGE.forEach(function (p) {
  var rule = rules.filter(function (r) { return r.path === p; })[0];
  ok(p + " ships in this tree as a file", fs.existsSync(path.join(ROOT, p.replace(/^\//, ""))), p);
  var tag = rule && rule.headers.filter(function (h) {
    return h.name.toLowerCase() === "x-robots-tag";
  })[0];
  ok(p + " carries X-Robots-Tag", !!tag, rule && rule.headers);
  if (!tag) return;
  ok(p + " says noindex", /\bnoindex\b/i.test(tag.value), tag.value);
  ok(p + " says nofollow", /\bnofollow\b/i.test(tag.value), tag.value);
  ok(p + " does not say index", !/(^|[\s,])index([\s,]|$)/i.test(tag.value), tag.value);
});

/* ------------------------------------------------------------------ */
/* 3. nothing a visitor can browse is fenced off                       */
/* ------------------------------------------------------------------ */
ok("there is no wildcard rule",
  rules.every(function (r) { return r.path.indexOf("*") === -1; }),
  rules.map(function (r) { return r.path; }));
ok("the home page and the whole site are not named",
  rules.every(function (r) { return r.path !== "/" && r.path !== "/*"; }),
  rules.map(function (r) { return r.path; }));

/* the promise, from the other side: no sitemap URL is behind these rules */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("no rule path is a sitemap URL",
  NON_PAGE.every(function (p) { return sm.indexOf("https://autocatsol.com" + p) === -1; }),
  NON_PAGE.filter(function (p) { return sm.indexOf("https://autocatsol.com" + p) !== -1; }));

/* ------------------------------------------------------------------ */
/* 4. the two locks name the same three addresses                      */
/* ------------------------------------------------------------------ */
var robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
var blocked = (robots.match(/^\s*Disallow:\s*(\S+)\s*$/gm) || [])
  .map(function (l) { return l.split(":")[1].trim(); });
ok("robots.txt blocks the same three repository files",
  NON_PAGE.every(function (p) { return blocked.indexOf(p) !== -1; }), blocked);
ok("_headers adds no path robots.txt does not already know",
  rules.every(function (r) { return blocked.indexOf(r.path) !== -1; }),
  rules.map(function (r) { return r.path; }).filter(function (p) { return blocked.indexOf(p) === -1; }));

/* the file is deployed, not read: it has to be handed to Cloudflare as-is,
   so it stays plain UTF-8 with no byte-order mark and no CRLF mix */
var bytes = fs.readFileSync(HEADERS);
ok("_headers is plain UTF-8 with no BOM",
  bytes[0] !== 0xef && bytes[1] !== 0xbb && bytes[2] !== 0xbf, [bytes[0], bytes[1], bytes[2]]);
ok("_headers uses \\n line endings", source.indexOf("\r") === -1, source.indexOf("\r"));

console.log("\n" + (failures ? failures + " FAILED" : "All noindex header checks passed."));
process.exit(failures ? 1 : 0);
