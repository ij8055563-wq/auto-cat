#!/usr/bin/env node
/* =====================================================================
   rss.xml — the site's own syndication feed

   Until now autocatsol.com answered 404 at /rss.xml. Every one of the 176
   tool pages, the /easy/ desks and the 22 Solana guides was reachable only
   by a search result, an internal link or a typed address: a feed reader,
   a Telegram/Discord RSS bot, an aggregator or a "new on the web" crawler
   had no list to poll, so a page published on Monday could not be carried
   anywhere on Tuesday without someone posting it by hand.

   The feed lists the 30 newest pages, newest first, and every entry is a
   page a reader can open: 18 of the browser tools under /dev/ and 12 of
   the guides under /guides/. The two newest tool batches are ordered by
   the day they landed in the repository (2026-12-11, then 2026-12-10) and
   the guides by the order their own hub cards them, so the manifest below
   stays readable and the dates stay honest.

   Nothing in an item is typed twice. The title and the description are cut
   out of the page itself — its <title> and its meta description — the way
   tools/build-lang-roots.js reads a guide's <h1>. Restyling a title on the
   page and re-running this script is the whole maintenance story, and a
   page whose file is missing stops the build instead of shipping a 404 in
   the feed. That matters more here than anywhere else: a feed is the one
   place a dead link is copied outward instead of being found by us.

   index.html carries the discovery line in its head
   (<link rel="alternate" type="application/rss+xml" …>) so a reader that
   looks at the home page finds the feed; sitemap.xml is untouched at its
   750 URLs, because a feed is a door to pages already listed, not a new
   URL of its own.

   The channel also declares a WebSub hub
   (<atom:link rel="hub" href="https://pubsubhubbub.appspot.com/"/>), the
   one line a feed needs for a hub to push a new entry to subscribers
   instead of every reader polling the file on its own schedule. It sits
   directly under the rel=self line, so the two channel links a reader
   looks for are in one place; nothing else in the feed changes because
   of it.

   Run:  node tools/build-rss.js           # write rss.xml
         node tools/build-rss.js --check   # fail if disk differs
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { canonicalFeedUrls } = require("./canonical-hrefs.js");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const OUT = path.join(ROOT, "rss.xml");

const CHANNEL = {
  title: "AutoCat Developer Tools",
  link: SITE + "/",
  description:
    "New free Solana tools and plain-English guides from AutoCat — 176 tools in the browser, " +
    "a 3-second token scan in Telegram, no wallet, no sign-up and nothing uploaded.",
  language: "en",
  copyright: "AutoCat — autocatsol.com"
};

/* The 30 pages, newest first. `date` is the day the page landed in the
   repository (git log -1 --format=%cs), which is the only date the repo
   actually holds for a tool page; the guides carry their own
   datePublished of 2026-12-08. */
const ITEMS = [
  /* ---- 2026-12-11: the newest tool batch ---- */
  { file: "dev/uuid-hash.html",        date: "2026-12-11", section: "Developer Tools" },
  { file: "dev/utm-builder.html",      date: "2026-12-11", section: "Developer Tools" },
  { file: "dev/pdf-merge.html",        date: "2026-12-11", section: "Developer Tools" },
  { file: "dev/loan-calculator.html",  date: "2026-12-11", section: "Developer Tools" },
  { file: "dev/lamports-rent.html",    date: "2026-12-11", section: "Developer Tools" },
  { file: "dev/json-formatter.html",   date: "2026-12-11", section: "Developer Tools" },
  { file: "dev/csv-json-converter.html", date: "2026-12-11", section: "Developer Tools" },
  /* ---- 2026-12-10: the batch before it, in the /dev/ hub's own order ---- */
  { file: "dev/regex-tester.html",     date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/jwt-decoder.html",      date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/base64-url.html",       date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/cron-parser.html",      date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/sql-formatter.html",    date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/timestamp-converter.html", date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/diff-checker.html",     date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/markdown-preview.html", date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/base58.html",           date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/date-calculator.html",  date: "2026-12-10", section: "Developer Tools" },
  { file: "dev/unit-converter.html",   date: "2026-12-10", section: "Developer Tools" },
  /* ---- the guides, in the order /guides/ cards them ---- */
  { file: "guides/how-to-spot-solana-bundler.html",             date: "2026-12-08", section: "Guides" },
  { file: "guides/token-2022-freeze-authority-risks.html",      date: "2026-12-08", section: "Guides" },
  { file: "guides/solana-whale-wallet-tracking-free.html",      date: "2026-12-08", section: "Guides" },
  { file: "guides/calculate-amm-slippage-before-selling.html",  date: "2026-12-08", section: "Guides" },
  { file: "guides/paper-trading-solana-memecoins.html",         date: "2026-12-08", section: "Guides" },
  { file: "guides/solana-sniper-bot-detection.html",            date: "2026-12-08", section: "Guides" },
  { file: "guides/pumpfun-graduation-migration-guide.html",     date: "2026-12-08", section: "Guides" },
  { file: "guides/solana-jito-mev-protection-guide.html",       date: "2026-12-08", section: "Guides" },
  { file: "guides/solana-lp-burn-vs-lock-check.html",           date: "2026-12-08", section: "Guides" },
  { file: "guides/check-solana-wallet-sybil-cluster.html",      date: "2026-12-08", section: "Guides" },
  { file: "guides/how-to-spot-fake-solana-contract-address.html", date: "2026-12-08", section: "Guides" },
  { file: "guides/how-to-check-solana-token-honeypot.html",     date: "2026-12-08", section: "Guides" }
];

/* ---------- text helpers ---------- */

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-fA-F]+);/g, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (_, d) { return String.fromCodePoint(parseInt(d, 10)); })
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

function xml(s) {
  /* element text only: & < > are the three that must be escaped there; a
     quote or an apostrophe stays as typed so a reader that prints the feed
     without decoding entities shows the page's own words */
  return decodeEntities(String(s))
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function readPage(file) {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) throw new Error("missing page: " + file);
  const html = fs.readFileSync(full, "utf8");
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!title) throw new Error("no <title> in " + file);
  if (!desc) throw new Error("no meta description in " + file);
  return {
    title: decodeEntities(title).replace(/\s+/g, " ").trim(),
    description: decodeEntities(desc).replace(/\s+/g, " ").trim()
  };
}

/* A page published on the same day gets its own timestamp so the order in
   the manifest is the order a reader sees: 12:00 UTC downward, five
   minutes apart, per day. Fixed, never "now", so --check can compare. */
const DAY_TITLE = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function pubDate(date, positionInDay) {
  const d = new Date(date + "T12:00:00Z");
  d.setUTCMinutes(d.getUTCMinutes() - positionInDay * 5);
  const p = function (n) { return n < 10 ? "0" + n : String(n); };
  return DAY_TITLE[d.getUTCDay()] + ", " + p(d.getUTCDate()) + " " + MONTH[d.getUTCMonth()] + " " +
    d.getUTCFullYear() + " " + p(d.getUTCHours()) + ":" + p(d.getUTCMinutes()) + ":00 +0000";
}

/* ---------- build ---------- */

function build() {
  const items = [];
  const seen = Object.create(null);
  let positionInDay = 0;
  let lastDate = "";
  let newest = "";

  ITEMS.forEach(function (entry) {
    if (seen[entry.file]) throw new Error("listed twice: " + entry.file);
    seen[entry.file] = true;
    if (entry.date !== lastDate) { positionInDay = 0; lastDate = entry.date; }
    const page = readPage(entry.file);
    const link = SITE + "/" + entry.file;
    const date = pubDate(entry.date, positionInDay);
    positionInDay++;
    if (!newest) newest = date;
    items.push({
      title: page.title,
      link: link,
      description: page.description,
      section: entry.section,
      pubDate: date
    });
  });

  const lines = [];
  lines.push('<?xml version="1.0" encoding="UTF-8"?>');
  lines.push('<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">');
  lines.push('  <channel>');
  lines.push('    <title>' + xml(CHANNEL.title) + '</title>');
  lines.push('    <link>' + xml(CHANNEL.link) + '</link>');
  lines.push('    <description>' + xml(CHANNEL.description) + '</description>');
  lines.push('    <language>' + CHANNEL.language + '</language>');
  lines.push('    <copyright>' + xml(CHANNEL.copyright) + '</copyright>');
  lines.push('    <lastBuildDate>' + newest + '</lastBuildDate>');
  lines.push('    <atom:link href="' + SITE + '/rss.xml" rel="self" type="application/rss+xml"/>');
  lines.push('    <atom:link rel="hub" href="https://pubsubhubbub.appspot.com/"/>');
  items.forEach(function (item) {
    lines.push('    <item>');
    lines.push('      <title>' + xml(item.title) + '</title>');
    lines.push('      <link>' + xml(item.link) + '</link>');
    lines.push('      <guid isPermaLink="true">' + xml(item.link) + '</guid>');
    lines.push('      <pubDate>' + item.pubDate + '</pubDate>');
    lines.push('      <category>' + xml(item.section) + '</category>');
    lines.push('      <description>' + xml(item.description) + '</description>');
    lines.push('    </item>');
  });
  lines.push('  </channel>');
  lines.push('</rss>');
  return lines.join("\n") + "\n";
}

const check = process.argv.indexOf("--check") !== -1;
let out;
try {
  /* <link> and <guid> name the canonical address (2026-12-18): a reader that
     follows an item should not spend the 308 that /x.html costs. */
  out = canonicalFeedUrls(build());
} catch (err) {
  console.error("build-rss: " + err.message);
  process.exit(1);
}

if (check) {
  const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (now !== out) {
    console.error("rss.xml would change — run: node tools/build-rss.js");
    process.exit(1);
  }
  console.log("rss.xml is up to date (" + ITEMS.length + " items)");
} else {
  fs.writeFileSync(OUT, out);
  console.log("wrote rss.xml (" + ITEMS.length + " items, " + Buffer.byteLength(out) + " bytes)");
}
