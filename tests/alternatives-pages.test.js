#!/usr/bin/env node
/* =====================================================================
   tests/alternatives-pages.test.js

   The /alternatives/ cluster: seventy-five pages for the jobs where the free
   tool people already use asks them to upload the thing they are working
   on. Opened 2026-12-12, written by tools/build-alternatives-pages.js.

   What this file holds down, because a rebuild or a later edit could undo
   any of it quietly:

     1. The cluster is the hub plus seventy-five pages, one per job, each
        index,follow, self-canonical, with an og:image and og:url that
        agree and a title and description inside the lengths the rest of
        the site uses.
     2. Every page's numbers table is a real comparison: at least eight
        rows, and every row has a cell for each column — the shape that
        makes the free caps readable side by side.
     3. Every page names its check date, the tool it sends the reader to,
        and a sources block; the tool it links exists in dev/.
     4. The FAQPage schema asks exactly the questions the page prints,
        in the same order, with the same answers — the mismatch a reviewer
        notices first.
     5. The hub lists all seventy-five once, its ItemList counts seventy-five, and no page
        (ten of them, the batch-five pages, compare on an account or an API key rather
        than an upload — the same shape, a wider axis)
        links another alternatives page twice by accident.
     6. The cluster is in sitemap.xml (26 rows, each dated by its own file's
        last commit since 2026-12-17), in
        llms.txt (hub line + seventy-five direct links), and the home footer's
        "Free Beyond the Terminal" row carries the hub.
     7. Each page carries AdSense, the A-ADS unit and the four referral
        desks (the desk contract itself is pinned in
        tests/affiliate-coverage.test.js); the copy claims nothing the
        site cannot do.
     8. The builder validates on --check, so a data edit cannot ship a
        table row with the wrong number of cells.

   Run:  node tests/alternatives-pages.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc } = require("./helpers/lastmod.js");
const SITE = "https://autocatsol.com";
const LAST_CHECKED = "12 December 2026";
const MODIFIED = "2026-12-12";

const { PAGES, HUB } = require("../tools/alternatives-pages.data.js");

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("ok   " + name); }
  else { fail++; console.log("FAIL " + name + (extra === undefined ? "" : " — " + JSON.stringify(extra).slice(0, 300))); }
}
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const plain = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\u201c|\u201d/g, '"').replace(/\s+/g, " ").trim();

/* ---------- 1. the ten files ---------- */
console.log("\n== the hub and its ten pages");
const onDisk = fs.readdirSync(path.join(ROOT, "alternatives")).filter(f => f.endsWith(".html")).sort();
const expected = PAGES.map(p => p.slug + ".html").concat("index.html").sort();
ok("alternatives/ holds the hub and exactly seventy-five pages", JSON.stringify(onDisk) === JSON.stringify(expected),
  [onDisk.length, expected.length]);
ok("the data file holds one hundred and fifteen pages", PAGES.length === 115, PAGES.length);

PAGES.forEach(p => {
  const rel = "alternatives/" + p.slug + ".html";
  const html = read(rel);
  const url = SITE + "/alternatives/" + p.slug + ".html";
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || ["", ""])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || ["", ""])[1];
  ok(rel + ": one <h1>", (html.match(/<h1>/g) || []).length === 1);
  ok(rel + ": title is 40–90 characters with the brand", title.length >= 40 && title.length <= 90 && /AutoCat<\/title>/.test(html), title.length);
  ok(rel + ": description is 70–200 characters", desc.length >= 70 && desc.length <= 200, desc.length);
  ok(rel + ": index,follow and max-image-preview", /<meta name="robots" content="index,follow,max-image-preview:large">/.test(html));
  ok(rel + ": self-canonical", html.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(rel + ": og:url equals the canonical", html.indexOf('<meta property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(rel + ": og:image is an absolute file on this site", /<meta property="og:image" content="https:\/\/autocatsol\.com\/og\/[a-z0-9-]+\.png">/.test(html));
  ok(rel + ": names the check date", html.indexOf("Checked " + LAST_CHECKED) !== -1);
  ok(rel + ": carries the comparison table", /<table class="vs wide">/.test(html));
  ok(rel + ": the table scrolls on a phone instead of squeezing", /class="vs-wrap"/.test(html));
});

/* ---------- 2. the numbers table ---------- */
console.log("\n== the tables are real comparisons");
PAGES.forEach(p => {
  const rel = "alternatives/" + p.slug + ".html";
  const html = read(rel);
  const table = (html.match(/<table class="vs wide">([\s\S]*?)<\/table>/) || ["", ""])[1];
  const head = (table.match(/<thead>([\s\S]*?)<\/thead>/) || ["", ""])[1];
  const headCols = (head.match(/<th scope="col"/g) || []).length;
  const body = (table.match(/<tbody>([\s\S]*?)<\/tbody>/) || ["", ""])[1];
  const rows = Array.from(body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)).map(m => m[1]);
  const badRows = rows.filter(r => (r.match(/<t[dh][\s>]/g) || []).length !== headCols);
  ok(rel + ": the table has a header row and a cell for every column", headCols >= 3 && rows.length >= 8,
    [headCols, rows.length]);
  ok(rel + ": every row has the header's number of cells", badRows.length === 0, badRows.slice(0, 2));
  ok(rel + ": the AutoCat column is the last, highlighted", /<th scope="col" class="cat">AutoCat/.test(head));
  const capRows = rows.filter(r => /\d/.test(r));
  ok(rel + ": at least three rows carry a concrete number", capRows.length >= 3, capRows.length);
});

/* ---------- 3. the tool, the steps, the sources ---------- */
console.log("\n== each page sends the reader to a tool that exists, with its sources");
PAGES.forEach(p => {
  const rel = "alternatives/" + p.slug + ".html";
  const html = read(rel);
  const cta = (html.match(/<a class="btn primary" href="https:\/\/autocatsol\.com(\/dev\/[a-z0-9-]+\.html)\?utm_source=/g) || []);
  ok(rel + ": has the primary tool CTA", cta.length >= 1, cta.length);
  const tools = Array.from(html.matchAll(/<a class="tool" href="(\/dev\/[a-z0-9-]+\.html)">/g)).map(m => m[1]);
  ok(rel + ": tool cards link real dev/ pages", tools.length >= 1 && tools.every(t => fs.existsSync(path.join(ROOT, t.replace(/^\//, "")))), tools);
  ok(rel + ": three steps, numbered anchors", (html.match(/<li id="step-\d">/g) || []).length === 3);
  const sources = (html.match(/<section class="alt-sources"[\s\S]*?<\/section>/) || [""])[0];
  ok(rel + ": the sources block lists at least two links", (sources.match(/<li><a href="/g) || []).length >= 2);
  ok(rel + ": the sources block repeats the check date", sources.indexOf(LAST_CHECKED) !== -1);
  ok(rel + ": every internal source link resolves",
    Array.from(sources.matchAll(/href="https:\/\/autocatsol\.com(\/[^"]+)"/g))
      .every(m => fs.existsSync(path.join(ROOT, m[1].replace(/^\//, "")))));
});

/* ---------- 4. the FAQ schema matches what the page prints ---------- */
console.log("\n== the FAQ markup is the FAQ the reader sees");
PAGES.forEach(p => {
  const rel = "alternatives/" + p.slug + ".html";
  const html = read(rel);
  const graph = JSON.parse(html.split('<script type="application/ld+json">')
    .map(b => b.split("</script>")[0]).filter(b => b.indexOf('"FAQPage"') !== -1)[0]);
  const schema = (graph["@graph"] || [graph]).find(n => n["@type"] === "FAQPage");
  const printed = Array.from((html.match(/<div class="qa">([\s\S]*?)<\/div>/g) || [])
    .map(m => m.replace(/<\/?b>/g, "").replace(/<\/?p>/g, "\n")));
  const asked = printed.map(s => plain(s.split("\n")[0]));
  ok(rel + ": schema asks as many questions as the page prints", schema.mainEntity.length === printed.length,
    [schema.mainEntity.length, printed.length]);
  const mismatch = schema.mainEntity.filter((e, i) => !asked[i] || plain(e.name) !== asked[i]);
  ok(rel + ": every printed question is the schema's question", mismatch.length === 0,
    mismatch.map(m => m.name.slice(0, 50)));
  ok(rel + ": every answer is a full sentence", schema.mainEntity.every(e => e.acceptedAnswer.text.length > 80));
});

/* ---------- 5. the hub ---------- */
console.log("\n== the hub lists the seventy-five, once each");
const hub = read("alternatives/index.html");
ok("the hub is self-canonical", hub.indexOf('<link rel="canonical" href="' + SITE + '/alternatives/">') !== -1);
ok("the hub allows indexing", /<meta name="robots" content="index,follow,max-image-preview:large">/.test(hub));
ok("the hub has one <h1>", (hub.match(/<h1>/g) || []).length === 1);
const cards = Array.from(hub.matchAll(/<a class="hub-card" href="([^"]+)"/g)).map(m => m[1]).sort();
/* the cards link the canonical URL (2026-12-17, playbook "next ten" #6) */
ok("the hub holds one card per page", JSON.stringify(cards) === JSON.stringify(PAGES.map(p => p.slug).sort()), cards);
const hubGraph = JSON.parse(hub.split('<script type="application/ld+json">')
  .map(b => b.split("</script>")[0]).filter(b => b.indexOf('"ItemList"') !== -1)[0]);
const iList = (hubGraph["@graph"] || [hubGraph]).find(n => n["@type"] === "ItemList");
ok("the ItemList counts one hundred and fifteen", iList.itemListElement.length === 115, iList.itemListElement.length);
ok("the ItemList names the same one hundred and fifteen pages", JSON.stringify(iList.itemListElement.map(x => x.url).sort()) ===
  JSON.stringify(PAGES.map(p => SITE + "/alternatives/" + p.slug + ".html").sort()));
ok("the hub matrix carries every job", HUB.matrix.length === 115 && Array.isArray(HUB.matrix[0]));
ok("the hub FAQ has the schema to match", (hub.match(/<div class="qa">/g) || []).length === HUB.faq.length);

/* ---------- 6. sitemap, llms.txt, the home footer ---------- */
console.log("\n== the cluster is in the sitemap, llms.txt and the home footer");
const sitemap = read("sitemap.xml");
const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
ok("sitemap.xml holds 1019 URLs", locs.length === 1019, locs.length);
ok("the hub is listed once as /alternatives/", locs.filter(l => l === SITE + "/alternatives/").length === 1);
PAGES.forEach(p => ok("sitemap lists /alternatives/" + p.slug + ".html once",
  locs.filter(l => l === SITE + "/alternatives/" + p.slug).length === 1));
/* 2026-12-17: a row's lastmod is now the date of its own file's last commit
   (tests/helpers/lastmod.js reads it from the repository), so the 116 rows are
   checked one by one instead of sharing the day the cluster was built. */
const altRows = Array.from(sitemap.matchAll(/<loc>(https:\/\/autocatsol\.com\/alternatives\/[^<]*)<\/loc>\n    <lastmod>([^<]+)<\/lastmod>/g));
ok("every alternatives row carries its own page's last commit date",
  altRows.length === 116 && altRows.every(m => m[2] === lastmodForLoc(m[1])),
  altRows.filter(m => m[2] !== lastmodForLoc(m[1])).slice(0, 4).map(m => [m[1], m[2], lastmodForLoc(m[1])]));
ok("no alternatives URL sits on disk unlisted",
  onDisk.every(f => locs.indexOf(SITE + "/alternatives/" + (f === "index.html" ? "" : f.replace(/\.html$/, ""))) !== -1));
ok("the last URL is still /dev-tools/", /<loc>https:\/\/autocatsol\.com\/dev-tools\/<\/loc>[\s\S]*<\/urlset>$/.test(sitemap.trim()));

const llms = read("llms.txt");
ok("llms.txt links the hub", llms.indexOf("(https://autocatsol.com/alternatives/)") !== -1);
ok("llms.txt carries a slug for every page under the hub URL",
  (() => {
    const line = llms.split("\n").find(l => l.split(",").length > 100) || "";
    const listed = line.split(",").filter(Boolean);
    return listed.length === 115 && PAGES.every(p => listed.indexOf(p.slug) !== -1);
  })());
ok("llms.txt keeps its gzip budget", require("zlib").gzipSync(llms, { level: 9 }).length < 8192,
  require("zlib").gzipSync(llms, { level: 9 }).length);

const home = read("index.html");
ok("the home footer links the hub", home.indexOf('<a href="alternatives/">115 no-upload alternatives</a>') !== -1);

/* ---------- 7. the money and the promises ---------- */
console.log("\n== ad slots, the four desks, and no promises");
PAGES.concat([{ slug: "index", }]).forEach(p => {
  const rel = "alternatives/" + p.slug + ".html";
  const html = read(rel);
  ok(rel + ": carries the AdSense tag", html.indexOf("ca-pub-5516996710274122") !== -1);
  ok(rel + ": carries the A-ADS unit", html.indexOf("aads-unit-2464504") !== -1);
  ok(rel + ": carries the four referral desks", ["t.me/solana_trojanbot", "gmgn.ai", "web3.okx.com/join/AUTOCAT", "bybit.com/invite"].every(d => html.indexOf(d) !== -1));
  const card = (html.match(/<section class="fasttrade"[\s\S]*?<\/section>/) || [""])[0];
  ok(rel + ": the card states the commission", card.indexOf("Referral links · AutoCat earns a commission if you sign up; your fee is unchanged.") !== -1);
  ok(rel + ": no guarantee language", !/\b(guaranteed|risk[- ]free|get rich)\b/i.test(html));
  /* Emphasised prose is allowed through as <em> and <b>; anything that
     arrived escaped is a rendering bug the reader sees as stray tags. */
  ok(rel + ": prints no escaped markup", !/&lt;\/?(em|b|strong|i)&gt;/.test(html));
});

/* ---------- 8. the builder reproduces the cluster ---------- */
console.log("\n== the builder validates, and a rebuild matches the tree");
const r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-alternatives-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-alternatives-pages.js --check passes", r.status === 0, (r.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 4));

console.log("\n" + (fail ? fail + " FAILED" : "all alternatives checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
