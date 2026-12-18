#!/usr/bin/env node
/* =====================================================================
   The breadcrumb of a localized guide walks through its own hub.

   What happened on 2026-12-10: five languages got a hand-written door —
   /hi/guides/, /vi/guides/, /id/guides/, /tl/guides/ and /pt/guides/.
   The article pages under those folders still sent their breadcrumb to
   the English /guides/, so the new hubs stood without a single inbound
   link from their own cluster: the hub linked down to the articles, and
   nothing linked back up.

   tools/build-guides-intl.js now answers with INTL_DATA.HUBS: a language
   whose hub exists gets /{lang}/guides/ in both the HTML crumb and the
   BreadcrumbList JSON-LD; the languages without a hub keep /guides/.
   German and Japanese got their doors later the same day, which is why the
   hub list below is seven and the plain list five.

   This test holds that down, page by page:

     1. Every hub language has its index.html on disk, and every guide in
        that language carries the crumb anchor href="/{lang}/guides/",
        with the BreadcrumbList position 2 item equal to that URL.
     2. The crumb does not point at the English hub in those languages,
        while the six hub-less languages still do.
     3. Position 1 is the site root and position 3 is the page itself, so
        the trail still ends where the reader is.
     4. The head a re-run must never lose: GA4 G-HHENTPNWC8, the Ads
        conversion tag AW-1861737372, and the AdSense site code, on all
        90 localized pages.
     5. The builder reads the hub list from the data rather than carrying
        a second copy, and the data itself names all twelve hubs.
     6. The hub pages link down to the guides they hold, so the trail is
        reciprocal.

   Run:  node tests/guides-intl-hub-breadcrumb.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const GA4 = "G-HHENTPNWC8";
const AW = "AW-1861737372";
const ADSENSE = "ca-pub-5516996710274122";

const DATA = require("../tools/guides-intl.data.js");
const { UI, GUIDES_INTL, HUBS } = DATA;

const HUB_LANGS = ["ko", "hi", "vi", "id", "tl", "pt", "de", "ja", "es", "fr", "zh", "tr"];
const PLAIN_LANGS = [];

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }
function jsonld(html) {
  const out = [];
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(html))) {
    try { out.push(JSON.parse(m[1])); } catch (e) { /* reported by the calling check */ }
  }
  return out;
}
function crumbBlock(html) {
  const m = html.match(/<nav class="crumb" aria-label="Breadcrumb">([\s\S]*?)<\/nav>/);
  return m ? m[1] : "";
}
function breadcrumbOf(html) {
  for (const doc of jsonld(html)) {
    const graph = doc["@graph"] || [doc];
    const node = graph.find(n => n["@type"] === "BreadcrumbList");
    if (node) return node;
  }
  return null;
}
function rel(lang, slug) { return lang + "/guides/" + slug + ".html"; }
/* 2026-12-18: the file keeps its .html name; the address a card prints is the
   canonical, extension-free one. */
function href(lang, slug) { return lang + "/guides/" + slug; }

/* ---------- 1. the data names the five hubs, and only the languages that
   really have a page on disk ---------- */
ok("INTL_DATA.HUBS lists twelve hubs", (HUBS || []).length === 12, HUBS && HUBS.map(h => h.lang));
HUB_LANGS.forEach(lang => {
  ok("HUBS names " + lang, (HUBS || []).some(h => h.lang === lang), HUBS);
  const p = path.join(ROOT, lang, "guides", "index.html");
  const exists = fs.existsSync(p);
  ok(lang + "/guides/index.html exists on disk", exists, p);
  if (exists) {
    const hub = fs.readFileSync(p, "utf8");
    const held = GUIDES_INTL.filter(g => g.lang === lang);
    ok("the " + lang + " hub links down to all " + held.length + " of its guides",
      held.every(g => hub.indexOf('href="/' + href(lang, g.slug) + '"') !== -1 ||
        hub.indexOf('href="' + href(lang, g.slug).replace(lang + "/guides/", "") + '"') !== -1),
      held.map(g => g.slug));
  }
});

/* ---------- 2. every hub page on disk keeps the head a re-run must not lose,
   and every plain page too ---------- */
GUIDES_INTL.forEach(g => {
  const html = read(rel(g.lang, g.slug));
  ok(rel(g.lang, g.slug) + " keeps the GA4 tag", html.indexOf(GA4) !== -1);
  ok(rel(g.lang, g.slug) + " keeps the Ads conversion tag", html.indexOf(AW) !== -1);
  ok(rel(g.lang, g.slug) + " keeps the AdSense site code", html.indexOf(ADSENSE) !== -1);
});

/* ---------- 3. the crumb itself, language by language ---------- */
HUB_LANGS.forEach(lang => {
  const ui = UI[lang];
  const hub = SITE + "/" + lang + "/guides/";
  GUIDES_INTL.filter(g => g.lang === lang).forEach(g => {
    const file = rel(g.lang, g.slug);
    const html = read(file);
    const crumb = crumbBlock(html);
    const crumbs = breadcrumbOf(html);

    ok(file + " crumb points at its own hub (" + lang + ")",
      crumb.indexOf('<a href="/' + lang + '/guides/">' + ui.crumbGuides.replace(/&/g, "&amp;") + "</a>") !== -1,
      crumb.slice(0, 220));

    ok(file + " crumb no longer points at the English hub",
      crumb.indexOf('<a href="/guides/">') === -1, crumb.slice(0, 220));

    ok(file + " BreadcrumbList is present", !!crumbs);
    if (crumbs) {
      const items = crumbs.itemListElement || [];
      ok(file + " crumb step 1 is the site root",
        items[0] && items[0].item === SITE + "/", items[0]);
      ok(file + " crumb step 2 is " + hub,
        items[1] && items[1].position === 2 && items[1].item === hub &&
        items[1].name === ui.crumbGuides, items[1]);
      ok(file + " crumb step 3 is the page itself",
        /* the crumb names the canonical address (2026-12-17), not the .html file */
        items[2] && items[2].position === 3 && items[2].item === SITE + "/" + file.replace(/\.html$/, ""), items[2]);
    }
  });
});

PLAIN_LANGS.forEach(lang => {
  GUIDES_INTL.filter(g => g.lang === lang).forEach(g => {
    const file = rel(g.lang, g.slug);
    const html = read(file);
    const crumb = crumbBlock(html);
    const crumbs = breadcrumbOf(html);
    ok(file + " (no " + lang + " hub) keeps the English crumb",
      crumb.indexOf('<a href="/guides/">') !== -1, crumb.slice(0, 220));
    ok(file + " BreadcrumbList step 2 is /guides/",
      crumbs && crumbs.itemListElement[1] &&
      crumbs.itemListElement[1].item === SITE + "/guides/",
      crumbs && crumbs.itemListElement[1]);
  });
});

/* ---------- 4. the builder takes the list from the data ---------- */
const builder = read("tools/build-guides-intl.js");
ok("the builder imports HUBS from the data", /require\("\.\/guides-intl\.data\.js"\)/.test(builder) &&
  /\{[^}]*HUBS[^}]*\}\s*=\s*require/.test(builder));
ok("the builder's HTML crumb resolves the hub per language", builder.indexOf("hubPath(g.lang)") !== -1);
ok("the builder's BreadcrumbList resolves the hub per language", builder.indexOf("hubUrl(g.lang)") !== -1);
ok("the builder does not hard-code an English hub item",
  builder.indexOf('name: ui.crumbGuides, item: SITE + "/guides/"') === -1);

/* ---------- 5. --check still passes, so a rebuild is safe ---------- */
const chk = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-guides-intl.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-guides-intl.js --check passes", chk.status === 0,
  (chk.stdout || "") + (chk.stderr || ""));

if (failures) {
  console.error("\n" + failures + " hub-breadcrumb check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll hub-breadcrumb checks passed (" + GUIDES_INTL.length + " pages, twelve hubs reverse-linked).");
