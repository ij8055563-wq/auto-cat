#!/usr/bin/env node
/* =====================================================================
   Header-bar guard — the eight section labels must never be able to
   shove into each other again, and the community counters must stay
   the numbers the page can actually show.

   What happened on 2026-12-08: `.nav-dd{min-width:0}` let every nav
   item shrink below its own nowrap label, so at any width the labels
   painted over their neighbours ("On-Chain · Whales · Radars" stacked
   into one smear). The fix is structural and this test pins it: no
   shrinkable nav item, one label size, the two spacers that did not fit
   removed, and the strip takes over at 1180px (2026-12-21: the news-channel
   icon joined the header icon row, so the breakpoint moved from 1120px).

   It also pins the four community cells to figures a reader can count
   in #listings (13 live + 22 submitted = 35, plus 7 vote boards = 42)
   and checks that all seven languages carry the same digits. The
   on-chain holder count must never appear in that row.

   Run:  node tests/nav-overlap.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var html = require("./helpers/i18n-dict").readIndex(path.join(ROOT, "index.html"));
var failures = 0;

function ok(label, cond, detail) {
  if (!cond) {
    failures++;
    console.log("FAIL  " + label + (detail === undefined ? "" : "  (" + detail + ")"));
  }
}

function cssRule(selector, startAt) {
  var i = html.indexOf(selector, startAt || 0);
  if (i === -1) return null;
  var open = html.indexOf("{", i);
  var close = html.indexOf("}", open);
  if (open === -1 || close === -1) return null;
  return html.slice(open + 1, close);
}

/* ---------- 1. nothing in the bar may shrink ---------- */
var ddRule = cssRule("  .nav-dd{position:relative");
ok("the .nav-dd rule exists", !!ddRule);
if (ddRule) {
  ok("nav items cannot shrink", /flex:\s*0\s+0\s+auto/.test(ddRule), ddRule);
  ok("nav items no longer carry min-width:0", !/min-width:\s*0/.test(ddRule), ddRule);
}

var btnRule = cssRule("  .nav-dd-btn{\n");
ok("the .nav-dd-btn rule exists", !!btnRule);
if (btnRule) ok("nav buttons cannot shrink", /flex:\s*0\s+0\s+auto/.test(btnRule));

ok("every direct child of .nav-links is flex:0 0 auto",
  html.indexOf(".nav-links>*, .nav-links .nav-dd-btn{flex:0 0 auto}") !== -1);

/* ---------- 1b. the brand keeps its gap even when the row overflows ---------- */
/* 2026-12-08 (2): the row was 645px of labels in 661px of room, so the 21px
   the brand had came only from centring slack — a browser whose fonts run ~7%
   wider ate all of it and the labels spilled left onto "AutoCat $AUTOCAT" (the
   no-gap photo). safe center turns that spill into start alignment, the 6px
   start padding plus the 16px .nav-inner gap keeps >=22px, and the labels give
   back 2px of side padding each so the row needs 28px less room. */
var linksRow = cssRule("  .nav-links{display:flex");
ok("the links row exists", !!linksRow);
if (linksRow) {
  ok("the links row centres safely instead of spilling over the brand",
    /justify-content:\s*safe center/.test(linksRow), linksRow);
  ok("older engines keep the plain centre as a fallback",
    /justify-content:\s*center;/.test(linksRow), linksRow);
  ok("the links row reserves its own gap next to the brand",
    /padding-left:\s*[4-9]px/.test(linksRow), linksRow);
}
if (btnRule) {
  ok("nav buttons give back 2px of side padding so the row fits any font",
    /padding:\s*7px 6px/.test(btnRule), btnRule);
}
ok("the 171 Tools anchor matches the buttons' padding",
  /a\.nav-dd-btn\{[^}]*padding:7px 6px/.test(html));

/* ---------- 2. one label size, and the two spacers stay out ---------- */
ok("labels are a single 12px size", html.indexOf("font-size:12px;font-weight:600;line-height:1.2;") !== -1);
ok("the Follow the cat text button stays out of the bar",
  html.indexOf("  .nav-actions .btn{display:none}") !== -1);
ok("the LIVE pill drops its · Auto 20s sub-label", html.indexOf("  .live-toggle em{display:none}") !== -1);
ok("the brand sub-label stays out of the bar at every width",
  html.indexOf("  .brand em{display:none}") !== -1);

/* ---------- 3. the strip takes over before the row runs out of room ---------- */
var stripBlock = html.slice(html.indexOf("@media (max-width:1180px){\n    .nav-links{display:none}"));
ok("the section strip starts at 1180px", html.indexOf("@media (max-width:1180px){\n    .nav-links{display:none}") !== -1);
ok("that block really shows the strip", stripBlock.indexOf(".nav-strip{display:block") !== -1);
ok("the old 980px switch is gone", html.indexOf(".nav-links{display:none}\n    .section-pad{padding:80px 0 0}") === -1);

/* the news-channel icon sits in the header icon row beside X and Telegram */
ok("the header icon row carries the news channel button",
  /class="icon-btn" data-news href="https:\/\/t\.me\/autocat_sol_news" target="_blank" rel="noopener noreferrer" aria-label="News Channel @autocat_sol_news" title="News Channel @autocat_sol_news"/.test(html));
ok("the header icon row has three icon buttons (X, Telegram, news)",
  (html.match(/class="icon-btn" /g) || []).length === 3, (html.match(/class="icon-btn" /g) || []).length);
ok("the mobile brand folds to the logo below 431px",
  html.indexOf("@media (max-width:430px){\n    /* with the news icon beside X and Telegram") !== -1 &&
  html.indexOf("    .brand span{display:none}\n  }") !== -1);

/* every nav label keeps nowrap, or a long translation could wrap mid-word */
var navLinksCss = cssRule("  .nav-links a{");
ok("nav labels stay on one line", !!navLinksCss && /white-space:nowrap/.test(navLinksCss));

/* ---------- 4. the community counters equal what #listings shows ---------- */
var voteStart = html.indexOf('<section id="vote"');
var voteEnd = html.indexOf("</section>", voteStart);
var vote = html.slice(voteStart, voteEnd);

var cells = (vote.match(/<div class="live-cell"><b>([^<]+)<\/b><span[^>]*>([^<]+)<\/span><\/div>/g) || []);
ok("four community cells", cells.length === 4, cells.length);

function cellValue(n) {
  var all = vote.match(/<div class="live-cell"><b>([^<]+)<\/b>/g) || [];
  if (!all[n - 1]) return null;
  return all[n - 1].replace(/<[^>]+>/g, "").trim();
}

ok("Telegram cell reads 340+", cellValue(1) === "340+", cellValue(1));
ok("meme frames cell reads 13", cellValue(2) === "13", cellValue(2));
ok("reaction stickers cell reads 4", cellValue(3) === "4", cellValue(3));
var boardsCell = cellValue(4);
ok("listings + boards cell reads 24", boardsCell === "24", boardsCell);

/* the note has to add up to the cell, and to the section it points at.
   2026-12-10: the cell counts pages that are LIVE, not submissions sent — a
   queue card is not a listing. Four directory pages went live outside the
   #listings rows and were read that day (Glama, PromoteIndex, CurlShip, NeoApp),
   so the note names them instead of pretending the section below is all of it. */
var listStart = html.indexOf('<section id="listings"');
var listEnd = html.indexOf("</section>", listStart);
var listings = html.slice(listStart, listEnd);
var LIVE_GROUP = (listings.split('<p class="list-group">Free submissions')[0].match(/class="listing is-(live|badge)"/g) || []).length;
var REVIEW_GROUP = (listings.match(/<span class="flag new">[A-Z]+<\/span>/g) || []).length;
var BOARD_GROUP = (listings.split('<p class="list-group">Vote boards')[1] || "").match(/<a class="listing[^"]*"/g) || [];
BOARD_GROUP = BOARD_GROUP.length;
var OFF_PAGE = ["Glama", "PromoteIndex", "CurlShip", "NeoApp"];
var LIVE_PAGES = LIVE_GROUP + OFF_PAGE.length;

ok("#listings shows 13 live rows", LIVE_GROUP === 13, LIVE_GROUP);
ok("#listings shows 23 queued submissions", REVIEW_GROUP === 23, REVIEW_GROUP);
ok("#listings shows 7 vote boards", BOARD_GROUP === 7, BOARD_GROUP);
ok("17 live directory pages + 7 boards is the 24 in the cell",
  LIVE_PAGES + BOARD_GROUP === Number(boardsCell), LIVE_PAGES + BOARD_GROUP);

var noteMatch = vote.match(/<p class="vote-note"[^>]*>([\s\S]*?)<\/p>/);
ok("the vote note exists", !!noteMatch);
if (noteMatch) {
  var note = noteMatch[1];
  ok("note names 7 vote boards", /7 vote boards live/.test(note));
  ok("note names 17 live directory pages", /17 free directory pages live/.test(note), note);
  ok("note points at the 13 rows below", /13 below/.test(note));
  ok("note names the four pages published off-list", OFF_PAGE.every(function (n) { return note.indexOf(n) !== -1; }));
  ok("note no longer sells a submission as a listing", !/submitted|recorded/i.test(note));
}

/* no on-chain holder count in the community row, ever */
ok("no holder count in the community cells", !/holders?/i.test(cells.join(" ")));
ok("no 19-holder figure in the note", !/19\s*(holders|명)/i.test(noteMatch ? noteMatch[1] : ""));

/* ---------- 5. all seven languages carry the same digits ---------- */
/* 2026-12-10: the seven-language table left index.html for i18n/<lang>.json, so
   this used to find nothing and pass on an empty guard. The counters now read
   the packs: every language has to carry the same three numbers in the note and
   a label that is not still the English one. */
var path = require("path");
var fs = require("fs");
var PACKS = [];
["ko", "ja", "zh", "es", "vi", "id"].forEach(function (code) {
  try {
    PACKS.push({ code: code, pack: JSON.parse(fs.readFileSync(path.join(__dirname, "..", "i18n", code + ".json"), "utf8")) });
  } catch (e) {}
});
ok("six packs load", PACKS.length === 6, PACKS.length);

PACKS.forEach(function (p) {
  var note = p.pack.L && p.pack.L["vote.note"];
  var label = p.pack.L && p.pack.L["vote.c4"];
  ok(p.code + " carries the vote note", typeof note === "string" && note.trim().length > 20);
  ok(p.code + " carries the listings label", typeof label === "string" && label.trim().length > 2);
  if (typeof note === "string") {
    ["7", "13", "17"].forEach(function (num) {
      ok(p.code + " vote.note carries " + num, note.indexOf(num) !== -1, note);
    });
  }
  ok(p.code + " label is not the English one", label !== "Free listings & boards live", label);
});

/* the four labels are wired in the markup, not just in the table */
["vote.c1", "vote.c2", "vote.c3", "vote.c4"].forEach(function (k) {
  ok("the " + k + " label is tagged in the markup", vote.indexOf('data-i18n-key="' + k + '"') !== -1);
});
ok("the vote note is tagged for translation", vote.indexOf('data-i18n-key="vote.note"') !== -1);

if (failures) {
  console.log(failures + " check(s) failed");
  process.exit(1);
}
console.log("All header-bar and community-counter checks passed.");
