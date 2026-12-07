#!/usr/bin/env node
/* =====================================================================
   Preview-card guard — every page's share surface must say 51, not a
   stale tool count.

   X, Discord and Telegram build their link previews from <title>,
   meta[name=description], og:* and twitter:*. A leftover "36 Free
   Solana AI Tools" in any of those makes a 51-tool site look like the
   old build in every channel we post to.

   Run:  node tests/og-count.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var TOOLS = 171;
var failures = 0;

function check(label, ok, detail) {
  if (!ok) {
    failures++;
    console.log("FAIL  " + label + (detail ? "  (" + detail + ")" : ""));
  }
}

function walk(dir, out) {
  fs.readdirSync(dir).forEach(function (name) {
    if (name === "node_modules" || name.charAt(0) === ".") return;
    var full = path.join(dir, name);
    var stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, out);
    else if (/\.html$/i.test(name)) out.push(full);
  });
  return out;
}

// Inside a preview string, a count that is not 46 is stale.
var COUNT_PATTERNS = [
  /(\d{1,3})\s*(?:free|Free|FREE)\s+Solana/g,          // 36 Free Solana
  /(\d{1,3})\s*(?:free|Free)\s+(?:Solana\s+)?(?:AI\s+)?tools/g, // 36 free tools
  /無料ツール\s*(\d{1,3})/g,
  /무료\s*(?:툴|도구)\s*(\d{1,3})/g,
  /(\d{1,3})\s*个?免费/g,
  /(\d{1,3})\s*herramientas gratis/g,
  /(\d{1,3})\s*công cụ miễn phí/g,
  /(\d{1,3})\s*alat gratis/g
];

function previewStrings(html) {
  var out = [];
  var title = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (title) out.push({ tag: "title", value: title[1] });
  var re = /<meta\s+([^>]+)>/gi;
  var m;
  while ((m = re.exec(html))) {
    var attrs = m[1];
    var name = (attrs.match(/name="([^"]+)"/i) || [])[1] || "";
    var prop = (attrs.match(/property="([^"]+)"/i) || [])[1] || "";
    if (!/^(description|twitter:.+)$/i.test(name) && !/^og:(title|description|site_name)$/i.test(prop)) continue;
    var content = (attrs.match(/content="([^"]*)"/i) || [])[1] || "";
    out.push({ tag: prop || name, value: content });
  }
  return out;
}

var files = walk(ROOT, []);
check("found the HTML pages", files.length >= 5, files.length + " files");
check("index.html is one of them", files.some(function (f) { return /(^|[\\/])index\.html$/.test(f) && !/[\\/]scan[\\/]/.test(f); }));

var stale = [];
files.forEach(function (file) {
  var rel = path.relative(ROOT, file);
  var html = fs.readFileSync(file, "utf8");
  previewStrings(html).forEach(function (s) {
    COUNT_PATTERNS.forEach(function (re) {
      re.lastIndex = 0;
      var m;
      while ((m = re.exec(s.value))) {
        if (Number(m[1]) !== TOOLS) stale.push(rel + " · " + s.tag + " · " + m[0]);
      }
    });
  });
});

check("no preview string carries a stale tool count", stale.length === 0, stale.slice(0, 6).join(" | "));

// The homepage is what every channel links to: pin its share surface to 46.
var home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
function metaContent(attr, key) {
  var re = new RegExp("<meta\\s+" + attr + '="' + key + '"\\s+content="([^"]*)"', "i");
  var m = home.match(re);
  return m ? m[1] : "";
}
["og:title", "og:description"].forEach(function (key) {
  var v = metaContent("property", key);
  check(key + " exists", !!v);
  check(key + " says " + TOOLS + " free", new RegExp("\\b" + TOOLS + "\\b").test(v), v.slice(0, 80));
});
["twitter:title", "twitter:description"].forEach(function (key) {
  var v = metaContent("name", key);
  check(key + " exists", !!v);
});
check("twitter:title says " + TOOLS, new RegExp("\\b" + TOOLS + "\\b").test(metaContent("name", "twitter:title")), metaContent("name", "twitter:title").slice(0, 80));
check("meta description says " + TOOLS + " free", new RegExp("\\b" + TOOLS + "\\b").test(metaContent("name", "description")), metaContent("name", "description").slice(0, 60));
check("og:image is absolute and on the domain", /^https:\/\/autocatsol\.com\/.+\.png$/.test(metaContent("property", "og:image")), metaContent("property", "og:image"));
check("twitter card is a large image", /summary_large_image/.test(metaContent("name", "twitter:card")));

if (failures) {
  console.log(failures + " preview-card check(s) failed.");
  process.exit(1);
}
console.log("All preview-card checks passed (" + files.length + " HTML pages).");
