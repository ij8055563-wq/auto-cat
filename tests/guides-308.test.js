#!/usr/bin/env node
/* =====================================================================
   The one redirect this site needs — /guides.html to the /guides/ hub.

   Until 2026-12-17 the address /guides opened guides.html, the old 67 KB
   research library, while /guides/ served the 42-guide hub. Both named
   themselves canonical and both sat in the sitemap, so one search intent
   was split over two URLs. The canonical now names /guides/ and the sitemap
   carries one guides row; this file pins the last step, the address itself:

     1. _redirects declares it and nothing else — /guides.html goes to
        /guides/ with a 308. 308, not 302: the move is permanent and the
        ranking of any link that still points at the old address should
        follow it.
     2. The destination is a page this repository serves, and it is the hub
        — guides/index.html, canonical https://autocatsol.com/guides/.
     3. Nothing redirects /guides or /guides/ itself. A rule on a path that
        is also a destination is a loop, and /guides/ is where every other
        /guides address now lands.
     4. No sitemap URL is redirected, and the old address is not in the
        sitemap: a 308 in front of a <loc> tells a crawler the page moved
        away from the URL the sitemap just submitted.

   The rule earns its place because links to guides.html still exist outside
   this tree — search results, tweets, other sites' write-ups — and a permanent
   move is what tells a crawler to follow them. It is not what the site relies
   on any more: on 2026-12-17 the upload path was measured serving _redirects
   as plain text and never firing the rule, so 376 links across 326 pages still
   naming guides.html went to a 404 while the rule sat there unread. Playbook
   "next ten" #2 repointed every one of those links to /guides/, and #3 put
   guides.html back in the deploy so the old address answers 200 behind its
   canonical instead of a 404. Since 2026-12-18 (1218v) even the last two
   glossary #rug-checklist deep links name the live guide
   /guides/solana-rugpull-check, because the host's .html 308 sends
   /guides.html to /guides/ and the hub has no such id. Section 4 below pins
   that no page in the tree links the old address at all.

   Cloudflare Pages follows a rule whether or not an asset matches, so if that
   upload path ever does parse this file, the rule answers before the page does.
   Either way the address lands on the hub.

   Run:  node tests/guides-308.test.js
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
/* 1. the rule                                                         */
/* ------------------------------------------------------------------ */
var file = path.join(ROOT, "_redirects");
ok("_redirects is shipped at the site root", fs.existsSync(file));
var text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
var rules = text.split("\n")
  .map(function (l) { return l.trim(); })
  .filter(function (l) { return l && l[0] !== "#"; })
  .map(function (l) { return l.split(/\s+/); });

/* 2026-12-18 (1218x): the file now carries the /guides.html rule plus the
   fifteen 404-recovery 301 lines from beginner 136 #030. The guides rule is
   still pinned exactly; every other line must be a permanent 301 whose
   source is an address the tree does not serve (a real 404) and whose
   destination is a page this repository serves. */
var guidesRule = rules.filter(function (r) { return r[0] === "/guides.html"; });
ok("_redirects declares the /guides.html rule once", guidesRule.length === 1, guidesRule);
var rule = guidesRule[0] || [];
ok("the rule sends /guides.html to /guides/",
  rule[0] === "/guides.html" && rule[1] === "/guides/", rule);
ok("the rule is a permanent 308, not a 302", rule[2] === "308", rule[2]);
ok("every rule is permanent (301 or 308)",
  rules.every(function (r) { return r[2] === "301" || r[2] === "308"; }),
  rules.filter(function (r) { return r[2] !== "301" && r[2] !== "308"; }));
ok("every rule has exactly source, destination and status",
  rules.every(function (r) { return r.length === 3; }), rules.filter(function (r) { return r.length !== 3; }));
var recovery = rules.filter(function (r) { return r[0] !== "/guides.html"; });
ok("the 404-recovery lines are 301s", recovery.length > 0 &&
  recovery.every(function (r) { return r[2] === "301"; }), recovery.filter(function (r) { return r[2] !== "301"; }));
function servedPath(p) {
  var bare = p.replace(/^\/+/, "");
  var candidates = bare === "" ? ["index.html"]
    : p.charAt(p.length - 1) === "/" ? [bare + "index.html"]
    : [bare, bare + ".html", bare + "/index.html"];
  return candidates.some(function (c) { return fs.existsSync(path.join(ROOT, c)) && fs.statSync(path.join(ROOT, c)).isFile(); });
}
ok("every 404-recovery destination is a page this repository serves",
  recovery.every(function (r) { return servedPath(r[1]); }),
  recovery.filter(function (r) { return !servedPath(r[1]); }).map(function (r) { return r[1]; }));
ok("no 404-recovery source is a page the tree serves (it is a real 404)",
  recovery.every(function (r) { return !servedPath(r[0]); }),
  recovery.filter(function (r) { return servedPath(r[0]); }).map(function (r) { return r[0]; }));
ok("no 404-recovery source repeats a destination (no loop)",
  recovery.every(function (r) { return recovery.every(function (o) { return o[1] !== r[0]; }); }),
  recovery.map(function (r) { return r[0]; }));
ok("every 404-recovery source is a path, not a host or a wildcard",
  recovery.every(function (r) { return r[0].charAt(0) === "/" && r[0].indexOf("*") === -1 && r[0].indexOf(":") === -1; }),
  recovery.map(function (r) { return r[0]; }));
/* A source that is also a destination is a loop: /guides/ -> /guides/ ->
   nothing. The hub address must stay outside this file. */
ok("no rule redirects /guides or /guides/ itself",
  rules.every(function (r) { return r[0] !== "/guides" && r[0] !== "/guides/" && r[0] !== "/guides/*"; }),
  rules.map(function (r) { return r[0]; }));
ok("no rule leaves the site", rules.every(function (r) { return r[1].indexOf("http") !== 0; }));

/* ------------------------------------------------------------------ */
/* 2. the destination is the hub                                       */
/* ------------------------------------------------------------------ */
var hubPath = path.join(ROOT, "guides", "index.html");
ok("the destination is a page this repository serves", fs.existsSync(hubPath));
var hub = fs.existsSync(hubPath) ? fs.readFileSync(hubPath, "utf8") : "";
ok("the destination page names /guides/ as its canonical",
  hub.indexOf('<link rel="canonical" href="https://autocatsol.com/guides/">') !== -1);
ok("the destination is the 42-guide hub, not the old library",
  hub.indexOf("Solana and Developer Guides") !== -1 && hub.indexOf("Solana Research Library") === -1);

/* ------------------------------------------------------------------ */
/* 3. the old address and the sitemap agree with the move               */
/* ------------------------------------------------------------------ */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
var locs = (sm.match(/<loc>([^<]+)<\/loc>/g) || []).map(function (l) {
  return l.replace(/<\/?loc>/g, "");
});
ok("no sitemap URL is redirected",
  rules.every(function (r) { return locs.indexOf("https://autocatsol.com" + r[0]) === -1; }),
  rules.map(function (r) { return r[0]; }));
ok("the old address /guides.html is not in the sitemap",
  locs.indexOf("https://autocatsol.com/guides.html") === -1);
/* /ko/guides/, /ja/guides/ and the rest are their own rows, so this counts the
   English hub exactly, and proves the bare /guides row is gone: the old page
   and the hub were two rows until 2026-12-17. */
ok("the redirect destination is the sitemap's one guides row",
  locs.filter(function (l) { return l === "https://autocatsol.com/guides/"; }).length === 1 &&
  locs.indexOf("https://autocatsol.com/guides") === -1,
  locs.filter(function (l) { return /\/guides\/?$/.test(l); }));

/* The old page stays in the tree on purpose: thirteen test files read it and
   its canonical names the hub. It still ships in the deploy, so this check is
   what would catch a deploy that dropped it again. */
ok("guides.html is still in the tree, as its canonical-to-hub files expect",
  fs.existsSync(path.join(ROOT, "guides.html")));

/* ------------------------------------------------------------------ */
/* 4. no page names the old address                                    */
/* ------------------------------------------------------------------ */
/* Since #2 every "Guides" and "Research library" anchor in the tree names
   /guides/. 2026-12-18 (1218v): the last two exceptions — the glossary deep
   links into guides.html#rug-checklist — were repointed too. /guides.html
   answers with the host's .html 308 to /guides/ and the hub has no
   #rug-checklist id, so the anchor was lost; the links now name the live
   guide /guides/solana-rugpull-check. No page names guides.html at all. */
function walkHtml(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (e.name.startsWith(".") || e.name === "node_modules") return;
    var full = path.join(dir, e.name);
    if (e.isDirectory()) walkHtml(full, out);
    else if (e.name.endsWith(".html")) out.push(full);
  });
  return out;
}
var pages = walkHtml(ROOT, []);
/* Either form counts: the absolute /guides.html the builder templates print, and
   the relative guides.html the four hand-written root pages (about, contact,
   privacy, terms) carried — served from the root, the two are the same address. */
var OLD_LINK = /href="(?:\.{0,2}\/)*guides\.html"/;
var OLD_ANCHOR = /href="(?:\.{0,2}\/)*guides\.html#/g;
var linked = pages.filter(function (f) {
  return OLD_LINK.test(fs.readFileSync(f, "utf8"));
});
ok("no page links guides.html, absolute or relative", linked.length === 0,
  linked.map(function (f) { return path.relative(ROOT, f).split(path.sep).join("/"); }).slice(0, 5));
var anchors = 0;
pages.forEach(function (f) {
  anchors += (fs.readFileSync(f, "utf8").match(OLD_ANCHOR) || []).length;
});
ok("no link names a guides.html anchor any more",
  anchors === 0, anchors);
ok("the two glossary deep links now point at the live guide",
  ["glossary/rug-pull.html", "glossary/cto-community-takeover.html"].every(function (rel) {
    return fs.readFileSync(path.join(ROOT, rel), "utf8").indexOf('href="/guides/solana-rugpull-check"') !== -1;
  }));
ok("the guide they point at carries its step ids",
  fs.readFileSync(path.join(ROOT, "guides/solana-rugpull-check.html"), "utf8").indexOf('id="step-6"') !== -1);

console.log("\n" + (failures ? failures + " FAILED" : "All /guides 308 checks passed."));
process.exit(failures ? 1 : 0);
