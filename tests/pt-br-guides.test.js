#!/usr/bin/env node
/* =====================================================================
   /pt/ is Brazil, and says so.

   Playbook 145: the Portuguese cluster was written for Brazil — Brazilian
   vocabulary, "grátis", og:locale pt_BR — but every hreflang in the site
   said a bare "pt", so Google was free to match the pages against
   Portugal, and the pages printed an ISO date no Brazilian writes.

   This test holds the correction:

     1. Every /pt/guide declares hreflang="pt-BR" for itself, and no page
        anywhere in the cluster's alternate set says a bare "pt".
     2. The other ten languages point their Portuguese alternate at
        pt-BR, and the English hub card and home-page switcher do too.
     3. The date a reader sees is dd/mm/yyyy; JSON-LD keeps ISO 8601.
     4. Brazilian words, not European ones: "grátis" and "taxa" appear,
        "utilizador", "ecrã", "ficheiro", "telemóvel", "contacto",
        "equipa", "registar", "acção" and "objecto" do not.
     5. The canonical, og:locale and the sitemap rows did not move, and
        the builder still reproduces the pages.

   Run:  node tests/pt-br-guides.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const GA4 = "G-HHENTPNWC8";
const PUBLISHED = "2026-12-08";
const DDMM = PUBLISHED.split("-").reverse().join("/"); /* 08/12/2026 */

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function textOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

const { GUIDES_INTL } = require("../tools/guides-intl.data.js");

/* the eight article pages; /pt/guides/index.html is the hub that opens them and
   has its own test (tests/pt-guides-hub.test.js), so it is not an "article" */
const PAGES = fs.readdirSync(path.join(ROOT, "pt", "guides")).filter(f => f.endsWith(".html") && f !== "index.html").sort();
ok("the /pt/ cluster has eight guides", PAGES.length === 8, PAGES);

const EU_WORDS = ["utilizador", "utilizadores", "ecrã", "ecrãs", "ficheiro", "ficheiros",
  "telemóvel", "telemóveis", "contacto", "contactos", "equipa", "equipas", "registar",
  "acção", "acções", "objecto", "objectos", "autoestrada"];

PAGES.forEach(f => {
  const rel = "pt/guides/" + f;
  const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const head = html.slice(0, html.indexOf("</head>") + 7);
  const text = textOf(html);
  const url = (SITE + "/" + rel).replace(/\.html$/, "");
  /* Each page prints its own publication date; the 2026-12-08 batch and the
     2026-12-10 batch differ, and both print dd/mm/yyyy in the text. */
  const entry = GUIDES_INTL.filter(g => g.lang === "pt" && g.slug === f.replace(/\.html$/, ""))[0];
  const published = (entry && entry.date) || PUBLISHED;
  const ddmm = published.split("-").reverse().join("/");

  /* ---------- 1. the head says Brazil ---------- */
  ok(rel + " declares pt", head.indexOf('<html lang="pt">') !== -1);
  ok(rel + " is self-canonical", head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(rel + " declares hreflang pt-BR for itself",
    head.indexOf('<link rel="alternate" hreflang="pt-BR" href="' + url + '">') !== -1);
  ok(rel + " declares no bare hreflang pt", head.indexOf('hreflang="pt"') === -1);
  ok(rel + " declares no bare pt hreflang anywhere in the page", html.indexOf('hreflang="pt"') === -1);
  ok(rel + " keeps og:locale pt_BR", head.indexOf('property="og:locale" content="pt_BR">') !== -1);
  ok(rel + " keeps the GA4 tag once", count(html, "gtag('config', '" + GA4 + "')") === 1,
    count(html, "gtag('config', '" + GA4 + "')"));

  /* ---------- 2. the date a reader sees is dd/mm/yyyy ---------- */
  ok(rel + " prints the publish date as dd/mm/yyyy", text.indexOf("Publicado em " + ddmm) !== -1,
    (text.match(/Publicado em [^·]{0,20}/) || [""])[0]);
  ok(rel + " prints the checked date as dd/mm/yyyy", text.indexOf("revisados em " + ddmm) !== -1,
    (text.match(/revisados em [^;]{0,20}/) || [""])[0]);
  ok(rel + " prints no ISO date in the readable text", text.indexOf(published) === -1,
    (text.match(new RegExp(".{0,25}" + published + ".{0,10}")) || [""])[0]);
  ok(rel + " keeps the ISO date where schema.org wants it",
    html.indexOf('"datePublished": "' + published + '"') !== -1 &&
    html.indexOf('"dateModified": "' + published + '"') !== -1);

  /* ---------- 3. Brazilian vocabulary ---------- */
  ok(rel + " says grátis", /grátis/.test(text));
  ok(rel + " says taxa", /taxa/.test(text));
  const eu = EU_WORDS.filter(w => text.toLowerCase().indexOf(w) !== -1);
  ok(rel + " uses no European-only word", eu.length === 0, eu);

  /* ---------- 4. the cluster links still hold ---------- */
  ok(rel + " is listed in sitemap.xml",
    fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").indexOf("<loc>" + url.replace(/\.html$/, "") + "</loc>") !== -1);
});

/* ---------- 5. the other ten languages point at pt-BR ---------- */
const withPt = GUIDES_INTL.filter(g => g.slug && GUIDES_INTL.some(x => x.lang === "pt" && x.slug === g.slug));
ok("every page with a Portuguese peer exists", withPt.length > 0, withPt.length);
const bare = [];
withPt.forEach(g => {
  const rel = g.lang + "/guides/" + g.slug + ".html";
  const head = fs.readFileSync(path.join(ROOT, rel), "utf8");
  if (head.indexOf('hreflang="pt"') !== -1) bare.push(rel);
});
ok("no localized guide declares a bare hreflang pt", bare.length === 0, bare.slice(0, 5));

const hub = fs.readFileSync(path.join(ROOT, "guides", "index.html"), "utf8");
ok("the English hub cards say pt-BR", hub.indexOf('hreflang="pt-BR"') !== -1 && hub.indexOf('hreflang="pt"') === -1);
const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
ok("the home page switcher says pt-BR", home.indexOf('href="pt/guides/solana-rugpull-check.html" hreflang="pt-BR"') !== -1);
const guidesPage = fs.readFileSync(path.join(ROOT, "guides.html"), "utf8");
ok("guides.html says pt-BR", guidesPage.indexOf('hreflang="pt-BR"') !== -1 && guidesPage.indexOf('hreflang="pt"') === -1);

/* ---------- 6. the builder still reproduces the pages ---------- */
const r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-guides-intl.js"), "--check"], { cwd: ROOT, encoding: "utf8" });
ok("tools/build-guides-intl.js --check passes", r.status === 0,
  (r.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 3));

if (failures) {
  console.error("\n" + failures + " pt-BR check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll pt-BR checks passed (eight guides, pt-BR hreflang, dd/mm dates, Brazilian words).");
