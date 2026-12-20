#!/usr/bin/env node
/* =====================================================================
   tests/affiliate-coverage.test.js

   The four referral desks reach every page the site serves.

   Where this comes from: drafts/affiliate-placement-audit-1211.md measured
   4,644 sponsored anchors on 583 pages and named the shelves that had none
   — /qa/ (101 pages, done in e462a29), then /dev/, /cheatsheets/, /easy/,
   /holders/, /dev-tools/, /reports/, the twelve language roots and the
   utility pages, 86 pages in all. On 2026-12-11 the owner asked for the
   trading path on every one of them, so this file holds the result: a page
   either carries all four desks or it is one of three written exceptions,
   and it cannot lose them to a later rebuild without failing here.

   What is pinned, per page:
     1. the four hrefs, verbatim, in the Trojan → GMGN → OKX → Bybit order
        the other 578 pages print;
     2. every one of those anchors carries target="_blank" and
        rel="sponsored noopener noreferrer" — the machine-readable half of
        the disclosure;
     3. a page that prints the card also prints the "Referral" tag and the
        commission sentence, in words, on the page itself;
     4. the block is styled: the page loads a stylesheet that defines
        .ft-foot, or it carries the rules inline (the self-contained tool
        pages cannot load a stylesheet at all).

   The three exceptions are not oversights and are re-checked as absent:
     * ai.html — the page Meta reviews for the 15 December campaign, where
       tests/referral-bar.test.js pins "no referral link" so a commercial
       link cannot sit beside the ad copy;
     * embed.html — the widget other sites put in an iframe; our referral
       links do not travel into someone else's page;
     * whitepaper.html — the token document, which has its own footer shell
       and a no-expectation-of-return disclaimer the desks would undercut.

   Run:  node tests/affiliate-coverage.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SITE_HOST = "autocatsol.com";

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("ok   " + name); }
  else { fail++; console.log("FAIL " + name + (extra === undefined ? "" : " — " + JSON.stringify(extra).slice(0, 300))); }
}

const DESKS = [
  ["Trojan Bot", "https://t.me/solana_trojanbot?start=r-00junjne4u5"],
  ["GMGN.AI", "https://gmgn.ai/?ref=jE7Ondch"],
  ["OKX Web3", "https://web3.okx.com/join/AUTOCAT"],
  ["Bybit", "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link"]
];
const NOTE = "Referral links · AutoCat earns a commission if you sign up; your fee is unchanged.";
const EXCEPTIONS = {
  "ai.html": "the Meta ad landing: no referral link may sit beside the ad copy (referral-bar.test.js)",
  "embed.html": "the widget other sites embed: our links stay out of someone else's page",
  "whitepaper.html": "the token document: its own footer shell and a no-expectation-of-return disclaimer",
  "ext/privacy.html": "the Chrome Web Store privacy policy for the extension: a policy a reviewer opens must not carry a commercial link",
  /* 2026-12-18 (playbook #034): /search/ is a door, not a page — it answers
     with a meta refresh and leaves for /easy/ in the same second, so the four
     desks belong on the page that stays. */
  "search/index.html": "the /search/ door: it leaves for /easy/ in the same second and prints no card of its own",
  /* 2026-12-20: the StartUp Ranking ownership verification file (1219d) is a
     one-line token, not a page — it carries no desks and no footer. */
  "startupranking1372381722193010.html": "a search-engine ownership verification token, not a page"
};

function walk(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    if (e.name === ".git" || e.name === "node_modules") return;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".html")) out.push(path.relative(ROOT, p).split(path.sep).join("/"));
  });
  return out;
}
const pages = walk(ROOT, []).sort();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

/* the stylesheets a page loads, resolved against the page itself */
function cssOf(rel) {
  const html = read(rel);
  const hrefs = Array.from(html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)).map((m) => m[1]);
  const inline = (html.match(/<style[\s\S]*?<\/style>/g) || []).join("\n");
  let css = inline;
  hrefs.forEach((h) => {
    if (/^https?:/.test(h)) return;
    const p = h.startsWith("/")
      ? path.join(ROOT, h.replace(/^\//, ""))
      : path.join(ROOT, path.dirname(rel), h);
    if (fs.existsSync(p)) css += "\n" + fs.readFileSync(p, "utf8");
  });
  return css;
}

/* ---------- 1. every page, or a named exception ---------- */
console.log("\n== the four desks reach every page, or the page is a written exception ==");
const missing = [], outOfOrder = [], bare = [], noTag = [], noNote = [], unstyled = [];
let withCard = 0;
pages.forEach((rel) => {
  const html = read(rel);
  const at = DESKS.map((d) => html.indexOf('href="' + d[1] + '"'));
  if (at.every((x) => x === -1)) { missing.push(rel); return; }
  /* all four, or it is not the block this file is about */
  if (at.some((x) => x === -1)) { missing.push(rel); return; }
  at.forEach((x, i) => { if (i && at[i - 1] > x) outOfOrder.push({ page: rel, desk: DESKS[i][0] }); });
  /* every desk anchor is sponsored and opens a new tab */
  const anchors = Array.from(html.matchAll(/<a class="ft-(?:btn|chip)[^"]*"[^>]*>/g)).map((m) => m[0]);
  anchors.filter((a) => a.indexOf('rel="sponsored noopener noreferrer"') === -1 || a.indexOf('target="_blank"') === -1)
    .forEach((a) => bare.push({ page: rel, anchor: a.slice(0, 90) }));
  const card = (html.match(/<section class="fasttrade"[\s\S]*?<\/section>/) || [""])[0];
  if (card) {
    withCard++;
    if (card.indexOf('<span class="ft-tag">') === -1) noTag.push(rel);
    /* the commission is printed in the page's own language, so the English
       sentence is only required where the page declares English; every card
       must carry a non-empty ft-note. */
    const note = (card.match(/<p class="ft-note">([^<]+)<\/p>/) || ["", ""])[1].trim();
    if (note.length < 30) noNote.push(rel);
    else if (/<html lang="en"/.test(html) && note !== NOTE) noNote.push(rel);
  }
  /* index.html keeps its own two ft-bar blocks from before this round and
     styles them in its own <style>; the check is for the pages that print
     the card or the footer chip row. */
  if ((card || html.indexOf('<div class="ft-foot"') !== -1) && !/\.ft-foot\{/.test(cssOf(rel))) unstyled.push(rel);
});

const unexplained = missing.filter((p) => !EXCEPTIONS[p]);
ok("every served page carries the four desks, except the named pages",
  unexplained.length === 0, unexplained.slice(0, 10));
ok("the exceptions exist and carry none of the four",
  Object.keys(EXCEPTIONS).every((p) => fs.existsSync(path.join(ROOT, p)) && missing.indexOf(p) !== -1),
  missing.filter((p) => EXCEPTIONS[p]));
ok("the Trojan → GMGN → OKX → Bybit order holds on every page", outOfOrder.length === 0, outOfOrder.slice(0, 5));
ok("every desk anchor is rel=sponsored and opens a new tab", bare.length === 0, bare.slice(0, 3));
ok("a page that prints the card also prints the Referral tag", noTag.length === 0, noTag.slice(0, 5));
ok("a page that prints the card also states the commission in words", noNote.length === 0, noNote.slice(0, 5));
ok("the block is styled wherever it prints (legal.css, the cluster CSS or inline)",
  unstyled.length === 0, unstyled.slice(0, 5));

/* ---------- 2. the numbers this round moved ---------- */
console.log("\n== the coverage numbers ==");
ok("the tree still serves 1700 pages", pages.length === 1700, pages.length);
ok("1694 of them carry the four desks", pages.length - missing.length === 1694, pages.length - missing.length);
ok("the exceptions are exactly the missing ones",
  JSON.stringify(missing.slice().sort()) === JSON.stringify(Object.keys(EXCEPTIONS).sort()), missing);
ok("the card (not just chips) is on the shelves that gained it: 180 pages", withCard >= 180, withCard);

/* ---------- 3. the block is one block, not a second variant ---------- */
console.log("\n== one block, in the two shapes the site already used ==");
const qaCard = (read("qa/index.html").match(/<section class="fasttrade"[\s\S]*?<\/section>/) || [""])[0];
const newCard = (read("cheatsheets/git-cheat-sheet.html").match(/<section class="fasttrade"[\s\S]*?<\/section>/) || [""])[0];
const shape = (s) => s.replace(/>[^<]*</g, "><").replace(/\s+/g, " ").trim();
ok("the card this round added has the shape /qa/ prints",
  qaCard.length > 0 && newCard.length > 0 && shape(newCard) === shape(qaCard),
  [shape(newCard).length, shape(qaCard).length]);
const scanCard = (read("scan/bonk.html").match(/<section class="fasttrade"[\s\S]*?<\/section>/) || [""])[0];
ok("and the same four hrefs the /scan/ card carries",
  DESKS.every((d) => scanCard.indexOf('href="' + d[1] + '"') !== -1 && newCard.indexOf('href="' + d[1] + '"') !== -1));

/* a page that carries the card also carries the footer chip row, the way
   every page that had the block before this round does */
const cardNoChips = pages.filter((rel) => {
  const html = read(rel);
  return html.indexOf('<section class="fasttrade"') !== -1 && html.indexOf('<div class="ft-foot"') === -1;
});
ok("every page with the card also has the footer chip row", cardNoChips.length === 0, cardNoChips.slice(0, 5));

/* ---------- 4. the exceptions stay clean ---------- */
console.log("\n== the three exceptions carry no desk href at all ==");
Object.keys(EXCEPTIONS).forEach((rel) => {
  const html = read(rel);
  const hits = DESKS.filter((d) => html.indexOf(d[1]) !== -1).map((d) => d[0]);
  ok(rel + " carries no referral desk (" + EXCEPTIONS[rel] + ")", hits.length === 0, hits);
});

/* ---------- 5. the builders write it ---------- */
console.log("\n== the two builders own the pages they generate ==");
ok("build-cheatsheets-pages.js writes the card and the chips",
  /function fastTrade\(\)/.test(read("tools/build-cheatsheets-pages.js")) &&
  /function fastTradeFoot\(\)/.test(read("tools/build-cheatsheets-pages.js")) &&
  /\$\{fastTrade\(\)\}/.test(read("tools/build-cheatsheets-pages.js")) &&
  /\$\{fastTradeFoot\(\)\}/.test(read("tools/build-cheatsheets-pages.js")));
ok("build-lang-roots.js copies the block out of the language's own guide page",
  /function affiliate\(lang\)/.test(read("tools/build-lang-roots.js")) &&
  /\$\{ft\.card\}/.test(read("tools/build-lang-roots.js")) &&
  /\$\{ft\.chips\}/.test(read("tools/build-lang-roots.js")));
ok("legal.css defines the card and the chips",
  /\.fasttrade\{/.test(read("legal.css")) && /\.ft-foot\{/.test(read("legal.css")));

console.log("\n" + (fail ? fail + " FAILED" : "all affiliate-coverage checks passed") +
  " (" + pass + " passed" + (fail ? ", " + fail + " failed" : "") + ")");
process.exit(fail ? 1 : 0);
