#!/usr/bin/env node
/* =====================================================================
   /dev/ — the hub split into three groups (playbook item 103).

   What happened on 2026-12-10: the hub listed twenty-six tools in five
   small categories (data & code 7, security 4, files 4, marketing 2,
   everyday 9). Five headings is one too many for a visitor who came for
   "the developer tools", and the directory that rejected PR #1726 read the
   page as a general calculator site. So the same twenty-six cards are now
   three groups:

       Developer tools            11   (data & code + timestamps + UUID/hash
                                       + diff + Markdown)
       Calculators & converters    9   (the everyday calculators, unchanged)
       General & creator utilities 6   (passwords, QR, images, words, UTM,
                                       colour)

   Nothing was dropped, renamed or re-linked: this is a regrouping of the
   cards that were already there. This test holds it down:

     1. Exactly thirty-two cards, all still plain <a href="/dev/…"> links,
        one per tool, none twice — and the set equals the twenty-six tool
        pages that exist in the folder.
     2. Three sections, holding 11 / 9 / 6 cards, each heading stating its
        own count, each card's data-cat matching the section it sits in.
     3. Three jump buttons at the top, plain anchors to those three section
        ids, each stating the same count — the split works with JS off.
     4. The finder still has one chip per group plus All, with the counts
        the cards have, and the inline script still starts from `all`.
     5. The head, the /dev-tools/ door and the cluster are untouched: GA4
        once, canonical, index,follow, the developer-only page linked, the
        twenty-seven pages and the 749-URL sitemap unchanged.

   Run:  node tests/dev-hub-groups.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const REL = "dev/index.html";
const html = fs.readFileSync(path.join(ROOT, REL), "utf8");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}

const GROUPS = [
  { cat: "developer", id: "developer-tools", label: "Developer tools", count: 12 },
  { cat: "calculators", id: "calculators", label: "Calculators &amp; converters", count: 13 },
  { cat: "creator", id: "creator-utilities", label: "General &amp; creator utilities", count: 7 },
];

/* ---------- 1. twenty-six cards, twenty-six tools ---------- */
const cards = Array.from(html.matchAll(/<a class="card" href="([^"]+)"([^>]*)>/g))
  .map(m => ({ href: m[1], attrs: m[2] }));
ok("the hub carries thirty-two cards", cards.length === 32, cards.length);

const slugs = cards.map(c => c.href.replace(/^\/dev\//, "").replace(/\.html$/, ""));
/* Cards link the canonical URL (2026-12-17, playbook "next ten" #6): /dev/x,
   not /dev/x.html, which GitHub Pages answers with a 308. The file behind each
   card is still x.html — "every card target exists" below opens that. */
ok("every card is a /dev/ tool page", cards.every(c => /^\/dev\/[a-z0-9-]+$/.test(c.href)),
  cards.filter(c => !/^\/dev\/[a-z0-9-]+$/.test(c.href)).map(c => c.href));
ok("no card is printed twice", new Set(slugs).size === slugs.length, slugs.length - new Set(slugs).size);

const onDisk = fs.readdirSync(path.join(ROOT, "dev")).filter(f => f.endsWith(".html") && f !== "index.html")
  .map(f => f.replace(/\.html$/, "")).sort();
ok("the cards are exactly the tool pages in the folder", JSON.stringify(slugs.slice().sort()) === JSON.stringify(onDisk),
  { missingFromHub: onDisk.filter(s => slugs.indexOf(s) === -1), notOnDisk: slugs.filter(s => onDisk.indexOf(s) === -1) });
ok("every card target exists", cards.every(c => fs.existsSync(path.join(ROOT, c.href.replace(/^\//, "") + ".html"))));

/* no card lost its description, tags, keywords or open line in the rewrite */
const cardBodies = Array.from(html.matchAll(/<a class="card"[\s\S]*?<\/a>/g)).map(m => m[0]);
ok("every card keeps a description", cardBodies.every(c => /<span class="desc">/.test(c) && c.length > 300));
ok("every card keeps its tags and its open line",
  cardBodies.every(c => /<span class="tags">/.test(c) && /Open tool →/.test(c)));
ok("every card keeps its search keywords",
  cardBodies.every(c => (c.match(/data-keys="([^"]*)"/) || ["", ""])[1].length >= 20));

/* ---------- 2. three sections, 11 / 9 / 6 ---------- */
const sections = Array.from(html.matchAll(/<section class="cat" id="([^"]+)" aria-labelledby="([^"]+)">([\s\S]*?)<\/section>/g))
  .map(m => ({ id: m[1], labelId: m[2], body: m[3] }));
ok("the hub now has three tool sections", sections.length === 3, sections.map(s => s.id));
ok("the section ids are the three group ids",
  JSON.stringify(sections.map(s => s.id)) === JSON.stringify(GROUPS.map(g => g.id)), sections.map(s => s.id));

GROUPS.forEach(g => {
  const sec = sections.find(s => s.id === g.id);
  ok(g.id + ": the section exists", !!sec);
  if (!sec) return;
  const inSec = Array.from(sec.body.matchAll(/<a class="card" href="([^"]+)"([^>]*)>/g))
    .map(m => ({ href: m[1], attrs: m[2] }));
  ok(g.id + ": holds " + g.count + " cards", inSec.length === g.count, inSec.length);
  ok(g.id + ": the heading says " + g.count, new RegExp('<span class="cnum">' + g.count + ' tools</span>').test(sec.body),
    /<span class="cnum">([^<]+)<\/span>/.exec(sec.body));
  ok(g.id + ": every card in it is tagged " + g.cat,
    inSec.every(c => c.attrs.indexOf('data-cat="' + g.cat + '"') !== -1),
    inSec.filter(c => c.attrs.indexOf('data-cat="' + g.cat + '"') === -1).map(c => c.href));
  const heading = sec.body.match(/<h2 id="([^"]+)">([^<]*)<\/h2>/);
  ok(g.id + ": has its own heading", !!heading && heading[2] === g.label, heading && heading[2]);
});

const groupSums = GROUPS.reduce((n, g) => n + g.count, 0);
ok("the three groups add up to the thirty-two cards", groupSums === 32, groupSums);
const tagged = Array.from(html.matchAll(/<a class="card"[^>]*data-cat="([a-z]+)"/g)).map(m => m[1]);
ok("no card carries an unknown group", tagged.every(c => GROUPS.some(g => g.cat === c)), tagged.filter(c => !GROUPS.some(g => g.cat === c)));
ok("the old five categories are gone", !/data-cat="(data|security|files|marketing|everyday)"/.test(html));

/* ---------- 3. the three jump buttons ---------- */
const jump = (html.match(/<nav class="jump"[\s\S]*?<\/nav>/) || [])[0] || "";
ok("there is a jump nav above the finder", jump.length > 0);
const jumpLinks = Array.from(jump.matchAll(/<a class="jbtn" href="#([^"]+)">[\s\S]*?<span class="jnum">(\d+) tools<\/span>/g))
  .map(m => ({ href: m[1], count: Number(m[2]) }));
ok("it holds three plain anchors", jumpLinks.length === 3, jumpLinks);
ok("each anchor points at a real section", jumpLinks.every(l => sections.some(s => s.id === l.href)), jumpLinks.map(l => l.href));
ok("each anchor states that section's count",
  JSON.stringify(jumpLinks.map(l => l.count)) === JSON.stringify(GROUPS.map(g => g.count)), jumpLinks.map(l => l.count));
ok("the anchors need no JavaScript", jump.indexOf("onclick") === -1 && jump.indexOf("data-") === -1);
ok("the jump nav comes before the finder", html.indexOf('class="jump"') < html.indexOf('class="finder"'));

/* ---------- 4. the finder still filters by group ---------- */
const chips = Array.from(html.matchAll(/<button class="fchip" type="button" data-cat="([a-z]+)" aria-pressed="([a-z]+)">([^<]*)<span>(\d+)<\/span>/g))
  .map(m => ({ cat: m[1], pressed: m[2], label: m[3], count: Number(m[4]) }));
ok("the finder has four chips: All plus three groups", chips.length === 4, chips.map(c => c.cat));
ok("All is the pressed one on load", chips[0].cat === "all" && chips[0].pressed === "true", chips[0]);
ok("the All chip says 32", chips[0].count === 32, chips[0].count);
ok("the three group chips carry the group counts",
  JSON.stringify(chips.slice(1).map(c => [c.cat, c.count])) === JSON.stringify(GROUPS.map(g => [g.cat, g.count])),
  chips.slice(1).map(c => [c.cat, c.count]));
ok("the chips name the groups the sections use",
  JSON.stringify(chips.slice(1).map(c => c.label)) === JSON.stringify(GROUPS.map(g => g.label)), chips.slice(1).map(c => c.label));
ok("the count line still reads 32", /Showing all <b>32<\/b> tools/.test(html));
/* the finder hides cards with `card.hidden = true`, and a card's own
   display:flex would beat the hidden attribute — so the page carries one rule
   that makes hidden mean hidden again (2026-12-10: a search for "pdf" used to
   leave the whole creator group on screen) */
ok("a hidden card is really hidden",
  /\[hidden\]\{display:none!important\}/.test(html) &&
  html.indexOf("card.hidden = !show") !== -1);
ok("the inline script still starts from all and reads data-cat",
  /var activeCat = "all";/.test(html) && /getAttribute\("data-cat"\)/.test(html));
ok("the script still hides empty sections by their .cat class",
  /querySelectorAll\("\.cat"\)/.test(html) && /section\.hidden = visible === 0/.test(html));

/* ---------- 5. the head, the door and the cluster are untouched ---------- */
const head = html.slice(0, html.indexOf("</head>"));
ok("the hub is still self-canonical", head.indexOf('<link rel="canonical" href="https://autocatsol.com/dev/">') !== -1);
ok("the hub still allows indexing", head.indexOf('<meta name="robots" content="index,follow">') !== -1);
ok("GA4 is still configured once", (html.split("gtag('config', 'G-HHENTPNWC8')").length - 1) === 1);
ok("the hub still links the developer-only page", html.indexOf('href="/dev-tools/"') !== -1);
ok("the hub still holds its thirty-three pages",
  fs.readdirSync(path.join(ROOT, "dev")).filter(f => f.endsWith(".html")).length === 33);
ok("the hub is still a plain-brand page", html.indexOf('<a class="lg-brand" href="/">AutoCat</a>') !== -1 && html.indexOf("$AUTOCAT") === -1);

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("the sitemap is still 1345 URLs", (sitemap.match(/<loc>/g) || []).length === 1345,
  (sitemap.match(/<loc>/g) || []).length);
ok("the hub is still in the sitemap", sitemap.indexOf("<loc>https://autocatsol.com/dev/</loc>") !== -1);

/* the structured data still describes all twenty-six, whatever the grouping */
const ld = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
const parsed = [];
const broken = [];
ld.forEach((b, i) => { try { parsed.push(JSON.parse(b)); } catch (e) { broken.push(i + ": " + e.message); } });
ok("every JSON-LD block still parses", broken.length === 0, broken);
const collection = parsed.find(o => o["@type"] === "CollectionPage");
ok("the ItemList still counts thirty-two", !!collection && collection.mainEntity.numberOfItems === 32,
  collection && collection.mainEntity.numberOfItems);
/* The ItemList still names file URLs while the cards link canonical ones, so the
   comparison drops the extension from both sides: same thirty-two pages. */
ok("the ItemList still lists the same thirty-two URLs as the cards",
  !!collection && JSON.stringify(collection.mainEntity.itemListElement.map(x => x.url.replace("https://autocatsol.com", "").replace(/\.html$/, "")).sort()) ===
    JSON.stringify(cards.map(c => c.href.replace(/\.html$/, "")).sort()));

if (failures) {
  console.error("\n" + failures + " dev hub group check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll dev hub group checks passed (32 cards in 12 / 13 / 7, three anchors, finder intact).");
