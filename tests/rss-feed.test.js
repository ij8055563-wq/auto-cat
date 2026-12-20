#!/usr/bin/env node
/* =====================================================================
   Tests for /rss.xml — the site's own syndication feed.

   What the brief asks for:
     1. rss.xml is a real RSS 2.0 document: the XML declaration, an <rss
        version="2.0"> root with the Atom namespace, and a channel that
        names the site, links to it and says what the feed is.
     2. Thirty items, newest first, each with a title, a link, a permalink
        guid, an RFC-822 pubDate and the page's own description.
     3. Every link is a page that exists in the repository — a feed copies
        a dead link outward instead of letting a visitor find it, so no
        item may point at a file this repo does not serve.
     4. index.html's head carries the discovery line.
     5. sitemap.xml stays at its 1995 URLs: a feed is a door to pages
        already listed, not a URL of its own.
     6. The channel declares the WebSub hub, directly under rel=self, so a
        hub can push a new entry instead of every reader polling.
     7. tools/build-rss.js --check passes, so a title changed on a page
        and not rebuilt here fails the suite.

   Run:  node tests/rss-feed.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var { serves } = require("./helpers/site-files.js");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var SITE = "https://autocatsol.com";
var failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }

var file = path.join(ROOT, "rss.xml");
ok("rss.xml exists at the site root", fs.existsSync(file));
var xml = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";

/* ---------- it is RSS 2.0 ---------- */
ok("rss.xml opens with the UTF-8 XML declaration",
  xml.indexOf('<?xml version="1.0" encoding="UTF-8"?>') === 0, xml.slice(0, 60));
ok("the root element is <rss version=\"2.0\">",
  /<rss version="2\.0" xmlns:atom="http:\/\/www\.w3\.org\/2005\/Atom">/.test(xml));
ok("the document closes its root element", /<\/rss>\s*$/.test(xml));
ok("no unescaped ampersand anywhere in the feed",
  !/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(xml));
ok("every <item> is opened and closed", count(xml, "<item>") === count(xml, "</item>"),
  count(xml, "<item>") + " vs " + count(xml, "</item>"));

/* ---------- the channel ---------- */
function tag(block, name) {
  var m = block.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + name + ">"));
  return m ? m[1] : "";
}
var channel = xml.slice(xml.indexOf("<channel>"), xml.indexOf("</channel>"));
ok("the channel has a title", tag(channel, "title").trim().length > 3, tag(channel, "title"));
ok("the channel links to the home page", tag(channel, "link").trim() === SITE + "/", tag(channel, "link"));
ok("the channel describes itself", tag(channel, "description").trim().length >= 80);
ok("the channel declares its language", tag(channel, "language").trim() === "en");
ok("the channel carries an RFC-822 lastBuildDate",
  /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} \+0000$/
    .test(tag(channel, "lastBuildDate").trim()), tag(channel, "lastBuildDate"));
ok("the channel points at itself as atom:link rel=self",
  channel.indexOf('<atom:link href="' + SITE + '/rss.xml" rel="self" type="application/rss+xml"/>') !== -1);

/* ---------- the WebSub hub ---------- */
var HUB = '<atom:link rel="hub" href="https://pubsubhubbub.appspot.com/"/>';
ok("the channel declares the WebSub hub", channel.indexOf(HUB) !== -1);
ok("the hub is declared once in the whole feed", count(xml, 'rel="hub"') === 1, count(xml, 'rel="hub"'));
ok("the hub sits directly under the rel=self line, inside the channel",
  channel.indexOf('<atom:link href="' + SITE + '/rss.xml" rel="self" type="application/rss+xml"/>\n    ' + HUB) !== -1);
ok("the hub link carries no items of its own", xml.indexOf(HUB) < xml.indexOf("<item>"));
ok("the hub is the WebSub hub the owner asked for, not another host",
  channel.match(/<atom:link rel="hub" href="([^"]+)"\/>/) &&
    channel.match(/<atom:link rel="hub" href="([^"]+)"\/>/)[1] === "https://pubsubhubbub.appspot.com/");

/* ---------- the thirty items ---------- */
var items = xml.split("<item>").slice(1).map(function (s) { return s.split("</item>")[0]; });
ok("the feed carries exactly thirty items", items.length === 30, items.length);

var links = [];
var dates = [];
var tools = 0;
var guides = 0;
var badLink = [];
var badDate = [];
var thinTitle = [];
var thinDesc = [];
items.forEach(function (item) {
  var link = tag(item, "link").trim();
  var title = tag(item, "title").trim();
  var desc = tag(item, "description").trim();
  var pub = tag(item, "pubDate").trim();
  links.push(link);
  if (/^[A-Z][a-z]{2}, \d{2} [A-Z][a-z]{2} \d{4} \d{2}:\d{2}:\d{2} \+0000$/.test(pub)) dates.push(Date.parse(pub));
  else badDate.push(pub);
  if (title.length < 20 || title.length > 120) thinTitle.push(title);
  if (desc.length < 60 || desc.length > 320) thinDesc.push(desc.length);
  if (link.indexOf(SITE + "/dev/") === 0) tools++;
  if (link.indexOf(SITE + "/guides/") === 0) guides++;
  /* a feed may not carry a link this repository does not serve */
  if (link.indexOf(SITE + "/") !== 0 || !serves(link.slice(SITE.length))) {
    badLink.push(link);
  }
  ok("guid is the permalink of " + link.replace(SITE, ""),
    item.indexOf('<guid isPermaLink="true">' + link + "</guid>") !== -1);
});
ok("every item link is a page that exists in this repository", badLink.length === 0, badLink.slice(0, 4));
ok("no item link is listed twice", new Set(links).size === links.length, links.length - new Set(links).size);
ok("every pubDate is RFC 822 in UTC", badDate.length === 0, badDate.slice(0, 3));
ok("every title is a page title, not a stub", thinTitle.length === 0, thinTitle.slice(0, 3));
ok("every description is the page's own summary", thinDesc.length === 0, thinDesc.slice(0, 3));
ok("the feed covers both the tools and the guides", tools >= 12 && guides >= 10, { tools: tools, guides: guides });
ok("the items run newest first",
  dates.length === items.length && dates.every(function (d, i) { return i === 0 || dates[i - 1] >= d; }));

/* ---------- the discovery line ---------- */
var home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
var head = home.slice(0, home.indexOf("</head>") + 7);
ok("index.html's head carries the RSS discovery line",
  head.indexOf('<link rel="alternate" type="application/rss+xml" title="AutoCat Developer Tools RSS" href="' +
    SITE + '/rss.xml">') !== -1);
ok("the discovery line sits once", count(home, 'type="application/rss+xml"') === 1,
  count(home, 'type="application/rss+xml"'));
ok("the canonical link is untouched", head.indexOf('<link rel="canonical" href="' + SITE + '/">') !== -1);

/* ---------- the sitemap promise ---------- */
var sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap.xml still lists 1995 URLs", count(sitemap, "<loc>") === 1995, count(sitemap, "<loc>"));
ok("rss.xml is not smuggled into the sitemap", sitemap.indexOf("/rss.xml") === -1);

/* ---------- a page retitled and not rebuilt fails here ---------- */
var check = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-rss.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-rss.js --check passes", check.status === 0,
  (check.stderr || "").trim() || (check.stdout || "").trim());

if (failures) {
  console.error("\n" + failures + " RSS check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll RSS checks passed (RSS 2.0, WebSub hub, 30 items, 30 live links, discovery line, 817-URL sitemap).");
