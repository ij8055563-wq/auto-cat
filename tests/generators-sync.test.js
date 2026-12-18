#!/usr/bin/env node
/* =====================================================================
   tests/generators-sync.test.js

   The page generators are the only thing that writes most of this site:
   a rebuild of tools/build-*.js must reproduce what is served, not an
   older shape of it. On 2026-12-11 a real rebuild was measured against
   the tree and 561 files would have changed — the home page's folded
   279-scan row would have unrolled into a second copy of itself, the
   /easy/ door would have vanished from the header and footer nav of
   every generated page, and the four referral desks would have lost
   rel="sponsored". Nothing failed, because `--check` in these builders
   validates the data and a few footer facts, not the bytes it writes.

   This file pins the parts of the templates that a rebuild would have
   quietly undone. It reads the builder source — the cheapest honest
   guard, since the alternative is compiling 700 pages inside a test —
   and checks each one against the page family it writes. Every check
   here is a line the site actually serves today.
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("ok   " + name); }
  else { fail++; console.log("FAIL " + name + (extra === undefined ? "" : " — " + JSON.stringify(extra))); }
}
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const builders = fs.readdirSync(path.join(ROOT, "tools"))
  .filter(f => /^build-.*\.js$/.test(f)).map(f => "tools/" + f);

/* =====================================================================
   1. the home page's folded scan row survives a rebuild
   ===================================================================== */
console.log("\n== home page: the folded 279-scan row is printed by the generator ==");
const scan = read("tools/build-scan-pages.js");
ok("build-scan-pages.js writes the <details> fold, not two flat rows",
  scan.indexOf('<details class="seo-scans-collapse">') !== -1);
ok("the fold's summary numbers come from the token list (289 / 279 today)",
  /\$\{ALL\.length\}/.test(scan) && /\$\{rest\.length\}/.test(scan));
ok("the summary keeps the label the home page shows",
  scan.indexOf("Show all ${ALL.length} token scans") !== -1 &&
  scan.indexOf("AI, DeFi &amp; memecoin links") !== -1);
ok("the footer match accepts the fold it writes and the flat row an old build left",
  /<details class="seo-scans-collapse">\[\\s\\S\]\*\?/.test(scan) &&
  /More Solana token scans">\[\\s\\S\]\*\?/.test(scan));
const home = read("index.html");
ok("index.html carries exactly one folded row", (home.match(/class="seo-scans-collapse"/g) || []).length === 1);
ok("index.html carries exactly one AI/DeFi row", (home.match(/aria-label="More Solana token scans"/g) || []).length === 1);
ok("the fold holds 279 links and the open row 10",
  (home.split('class="seo-scans-collapse"')[1].match(/<a href="scan\//g) || []).length === 279,
  (home.split('class="seo-scans-collapse"')[1].match(/<a href="scan\//g) || []).length);

/* =====================================================================
   2. the /easy/ door is in every generated header nav
   ===================================================================== */
console.log("\n== every generator's site nav carries the /easy/ door ==");
const siteNav = src => {
  const m = [];
  const re = /<nav aria-label="Site">([\s\S]*?)<\/nav>/g;
  let x;
  while ((x = re.exec(src))) m.push(x[1]);
  return m;
};
const navBuilders = ["build-scan-pages.js", "build-glossary-pages.js", "build-errors-pages.js",
  "build-compare-pages.js", "build-guides-pages.js", "build-badge-page.js",
  "build-bookmarklet-page.js", "build-qa-pages.js", "build-cheatsheets-pages.js"];
navBuilders.forEach(b => {
  const src = read("tools/" + b);
  const navs = siteNav(src);
  ok(b + " has a site nav", navs.length > 0, navs.length);
  ok(b + " site nav links /easy/", navs.length > 0 && navs.every(n => n.indexOf('href="/easy/"') !== -1));
});
const intl = read("tools/build-guides-intl.js");
ok("build-guides-intl.js site nav links /easy/ before /scan/",
  /const href = \["\/", "\/easy\/", "\/scan\/"/.test(intl));
ok("the intl nav marks the section link, not the /easy/ one, aria-current",
  /i === 4 \? ' aria-current="true"'/.test(intl));
const dataSrc = read("tools/guides-intl.data.js") + read("tools/guides-intl.batch2.js");
const navLines = dataSrc.match(/nav: \["[^"]*", "[^"]*", "[^"]*", "[^"]*", "[^"]*", "[^"]*", "[^"]*"\]/g) || [];
ok("all twelve languages carry a seven-item nav (label list and href list agree)", navLines.length === 12, navLines.length);

/* =====================================================================
   3. the referral desks keep rel="sponsored"
   ===================================================================== */
console.log("\n== the four referral desks keep rel=sponsored in every generator ==");
["build-scan-pages.js", "build-glossary-pages.js", "build-errors-pages.js", "build-compare-pages.js",
  "build-guides-pages.js", "build-badge-page.js", "build-guides-intl.js", "build-bookmarklet-page.js"].forEach(b => {
  const src = read("tools/" + b);
  const links = src.match(/class="ft-(?:btn|chip)[^`"]*"[^`]*?target="_blank" rel="([^"]*)"/g) || [];
  const bare = (src.match(/target="_blank" rel="noopener noreferrer" title=/g) || []).length;
  ok(b + " marks its desk links sponsored", bare === 0, bare);
});

/* 2026-12-18 (site audit 1218j §4-2): the bookmarklet builder prints the
   four-chip ⚡ Fast Trade row itself now. Until today the built page carried
   it and the template did not — a later footer pass had added it — so one
   rerun of the builder would have stripped four referral links, silently.
   These three checks are the line the rebuild must not undo. */
const bmBuilder = read("tools/build-bookmarklet-page.js");
ok("build-bookmarklet-page.js emits the footer chip row",
  bmBuilder.indexOf("${fastTradeFoot()}") !== -1 && bmBuilder.indexOf('<div class="ft-foot"') !== -1);
ok("the bookmarklet builder prints the four desks the page serves",
  ["t.me/solana_trojanbot?start=r-00junjne4u5", "gmgn.ai/?ref=jE7Ondch",
    "web3.okx.com/join/AUTOCAT", "bybit.com/invite?ref=1ZV7NQ"].every(u => bmBuilder.indexOf(u) !== -1));
ok("bookmarklet.html serves four chips",
  (read("bookmarklet.html").match(/class="ft-chip /g) || []).length === 4,
  (read("bookmarklet.html").match(/class="ft-chip /g) || []).length);

/* =====================================================================
   4. the dates and counts today's pass settled
   ===================================================================== */
console.log("\n== dates and counts a rebuild must not put back ==");
["compare-pages.data.js", "glossary-pages.data.js", "guides-pages.data.js"].forEach(f => {
  ok("tools/" + f + " checks the pages against 11 December 2026",
    read("tools/" + f).indexOf('LAST_CHECKED = "11 December 2026"') !== -1);
});
/* the guide cluster was edited on 2026-12-17 (five audit guides and the hub
   paragraph that counts them), so its data reports that day; the other two
   clusters still report the day their copy was last read. */
ok("tools/guides-pages.data.js reports dateModified from its own data, not a literal",
  read("tools/guides-pages.data.js").indexOf('MODIFIED = "2026-12-17"') !== -1);
["compare-pages.data.js", "glossary-pages.data.js"].forEach(f => {
  ok("tools/" + f + " reports dateModified from its own data, not a literal",
    read("tools/" + f).indexOf('MODIFIED = "2026-12-11"') !== -1);
});
ok("the badge page is checked on 11 December 2026",
  read("tools/build-badge-page.js").indexOf('LAST_CHECKED = "11 December 2026"') !== -1);
const guidesBuilder = read("tools/build-guides-pages.js");
ok("the guides hub says the 32 /dev/ tools, not 31",
  guidesBuilder.indexOf("the 32 /dev/ tools") !== -1 && guidesBuilder.indexOf("the 31 /dev/ tools") === -1);
ok("the guides hub paragraph names the five Meta-market clusters",
  guidesBuilder.indexOf("Hindi, Indonesian, Portuguese, Vietnamese and Filipino") !== -1);
ok("geckoterminal's meta keywords stay clear of \"risk free\"",
  read("tools/compare-pages.batch4.js").indexOf("check solana token risk free") === -1);
ok("guides.css keeps the phone rules (.hub-easy, fixed hub tables, wrapping)",
  [".hub-easy{", "table{table-layout:fixed}", "overflow-wrap:anywhere"]
    .every(s => guidesBuilder.indexOf(s) !== -1));

/* =====================================================================
   5. the FAQPage blocks on the free-tool hubs still match their pages
   ===================================================================== */
console.log("\n== the hub FAQ markup matches the questions the page prints ==");
const plain = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\u201c|\u201d/g, '"').replace(/\s+/g, " ").trim();
function faqCheck(file, opener, closer) {
  const html = read(file);
  const start = html.indexOf(opener);
  const seg = html.slice(start, html.indexOf(closer, start));
  const rows = Array.from(seg.matchAll(/<summary><span class="t-en">([\s\S]*?)<\/span>[\s\S]*?<p><span class="t-en">([\s\S]*?)<\/span>/g))
    .concat(Array.from(seg.matchAll(/<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g)));
  const seen = rows.filter(r => r[1].indexOf("t-en") === -1);
  const schema = JSON.parse(html.split('<script type="application/ld+json">')
    .map(b => b.split("</script>")[0]).filter(b => b.indexOf('"FAQPage"') !== -1)[0]);
  ok(file + ": the page prints a question set", seen.length > 0, seen.length);
  ok(file + ": the schema asks as many questions as the page prints",
    schema.mainEntity.length === seen.length, [schema.mainEntity.length, seen.length]);
  const mismatch = seen.filter((r, i) => {
    const e = schema.mainEntity[i];
    return !e || plain(r[1]) !== plain(e.name) || plain(r[2]) !== plain(e.acceptedAnswer.text);
  });
  ok(file + ": every printed question and answer is the one in the schema", mismatch.length === 0,
    mismatch.map(m => plain(m[1]).slice(0, 60)));
}
faqCheck("easy/index.html", '<div class="faq">', "</div>");
faqCheck("dev/index.html", '<section id="faq"', "</section>");

console.log("\n" + (fail ? fail + " FAILED" : "all generator-sync checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")\n");
process.exit(fail ? 1 : 0);
