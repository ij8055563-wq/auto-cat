#!/usr/bin/env node
/* =====================================================================
   Tests for the one-tap WhatsApp share row (playbook 222).

   WhatsApp is where the five Meta markets forward a link before they post
   it anywhere else, so every localized guide carries the same row as the
   scan pages: two plain anchors — wa.me and the X intent — with the
   guide's own title and canonical URL already in the message, a label in
   the reader's language, no script, no cookie, nothing counted. The home
   page carries the same wa.me anchor beside its X / Telegram buttons.

   Run:  node tests/whatsapp-share.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const { GUIDES_INTL, UI } = require("../tools/guides-intl.data.js");

/* The label each language must print. Kept here so the page is checked
   against a second source rather than against the builder that wrote it. */
const WA_LABEL = {
  ko: "WhatsApp 공유",
  ja: "WhatsAppで共有",
  zh: "分享到 WhatsApp",
  fr: "Partager sur WhatsApp",
  es: "Compartir en WhatsApp",
  de: "Auf WhatsApp teilen",
  pt: "Compartilhar no WhatsApp",
  vi: "Chia sẻ qua WhatsApp",
  tr: "WhatsApp'ta paylaş",
  id: "Bagikan di WhatsApp",
  hi: "WhatsApp पर शेयर करें",
  tl: "I-share sa WhatsApp"
};
const X_LABEL = {
  ko: "X로 공유", ja: "Xで共有", zh: "分享到 X", fr: "Partager sur X",
  es: "Compartir en X", de: "Auf X teilen", pt: "Compartilhar no X",
  vi: "Chia sẻ trên X", tr: "X'te paylaş", id: "Bagikan di X",
  hi: "X पर शेयर करें", tl: "I-share sa X"
};

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function attr(html, re) { const m = html.match(re); return m ? m[1] : ""; }
function decode(s) { try { return decodeURIComponent(s); } catch (e) { return ""; } }

/* ---------------- every localized guide ---------------- */
GUIDES_INTL.forEach(g => {
  const rel = g.lang + "/guides/" + g.slug + ".html";
  const file = path.join(ROOT, g.lang, "guides", g.slug + ".html");
  if (!fs.existsSync(file)) { ok(rel + " exists", false); return; }
  const html = fs.readFileSync(file, "utf8");
  /* 2026-12-18: the share text names the canonical address, not the .html form */
  const url = SITE + "/" + rel.replace(/\.html$/, "");
  const block = html.slice(html.indexOf("SHARE THIS GUIDE"), html.indexOf("SHARE THIS GUIDE") + 4000);
  const waHref = attr(block, /data-share-wa href="([^"]+)"/);
  const xHref = attr(block, /data-share-x href="([^"]+)"/);

  ok(rel + " has the share row", html.indexOf('class="scan-share guide-share"') !== -1);
  ok(rel + " has exactly one wa.me anchor", count(html, "https://wa.me/?text=") === 1, count(html, "https://wa.me/?text="));
  ok(rel + " wa.me anchor is a real link", waHref.indexOf("https://wa.me/?text=") === 0, waHref.slice(0, 40));
  ok(rel + " wa.me anchor opens safely", block.indexOf('data-share-wa href="' + waHref + '" target="_blank" rel="noopener noreferrer"') !== -1);
  ok(rel + " X anchor sits in the same row", xHref.indexOf("https://twitter.com/intent/tweet?text=") === 0, xHref.slice(0, 40));
  ok(rel + " X anchor opens safely", block.indexOf('data-share-x href="' + xHref + '" target="_blank" rel="noopener noreferrer"') !== -1);

  /* the message a reader sends is this page: its h1 and its canonical */
  const waText = decode(waHref.replace("https://wa.me/?text=", ""));
  ok(rel + " WhatsApp message names the guide", waText.indexOf(g.h1) === 0, waText.slice(0, 60));
  ok(rel + " WhatsApp message carries its own canonical", waText.indexOf(url) !== -1, waText);
  ok(rel + " X message carries the same text", decode(xHref.replace("https://twitter.com/intent/tweet?text=", "")) === waText);

  /* localized label, not the English one repeated */
  ok(rel + " WhatsApp label is in " + g.lang, block.indexOf(">" + WA_LABEL[g.lang] + "</a>") !== -1,
    attr(block, /data-share-wa[^>]*>([^<]*)<\/a>/));
  ok(rel + " X label is in " + g.lang, block.indexOf(">" + X_LABEL[g.lang] + "</a>") !== -1,
    attr(block, /data-share-x[^>]*>([^<]*)<\/a>/));
  ok(rel + " row heading is in " + g.lang, !/><\/span>Share this guide<\/p>/.test(block), UI[g.lang].label);

  /* pure HTML: no script, no handler, no tracking parameter on the row */
  ok(rel + " share row runs no script", block.indexOf("<script") === -1 && block.indexOf("onclick") === -1);
  ok(rel + " share row loads no pixel or tracker",
    !/utm_|fbclid|gclid|googletagmanager|pagead2/i.test(block));
  ok(rel + " page still boots without scan.js", html.indexOf("scan.js") === -1);
});

/* ---------------- the five Meta markets ---------------- */
["hi", "id", "pt", "vi", "tl"].forEach(lang => {
  const file = path.join(ROOT, lang, "guides", "solana-rugpull-check.html");
  const html = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  ok("/" + lang + "/guides/solana-rugpull-check.html carries wa.me/?text=", html.indexOf("https://wa.me/?text=") !== -1);
  ok("/" + lang + "/guides/solana-rugpull-check.html prints its own WhatsApp label",
    html.indexOf(">" + WA_LABEL[lang] + "</a>") !== -1);
});

/* ---------------- the home page ---------------- */
const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const homeWa = attr(home, /data-wa href="([^"]+)"/);
ok("index.html carries one wa.me share anchor", count(home, "https://wa.me/?text=") === 1, count(home, "https://wa.me/?text="));
ok("index.html wa.me anchor sits beside the X and Telegram buttons",
  home.indexOf('data-x href="https://x.com/autocat_ai"') !== -1 &&
  home.indexOf('data-tg href=') !== -1 &&
  home.indexOf("Share on WhatsApp") !== -1);
ok("index.html wa.me anchor sends the site link", decode(homeWa.replace("https://wa.me/?text=", "")).indexOf(SITE + "/") !== -1);
ok("index.html wa.me anchor opens safely", home.indexOf('data-wa href="' + homeWa + '" target="_blank" rel="noopener noreferrer"') !== -1);
ok("index.html wa.me anchor needs no script", home.indexOf('data-wa href="' + homeWa + '" onclick') === -1);

/* ---------------- the builder stays reproducible ---------------- */
const build = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-guides-intl.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-guides-intl.js --check passes", build.status === 0,
  (build.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 4));

/* ---------------- ai.html untouched ---------------- */
let aiHead = null;
try { aiHead = cp.execSync("git show HEAD:ai.html", { cwd: ROOT, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }); }
catch (e) { aiHead = null; }
const aiNow = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
ok("ai.html is byte-identical to the committed file", aiHead !== null && aiHead === aiNow,
  aiHead === null ? "git show failed" : aiHead.length + " vs " + aiNow.length);

if (failures) {
  console.error("\n" + failures + " WhatsApp-share check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll WhatsApp-share checks passed (" + GUIDES_INTL.length + " localized pages + home page).");
