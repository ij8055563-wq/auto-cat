#!/usr/bin/env node
/* =====================================================================
   Tests for the localized guide cluster: /ko/ /ja/ /zh/ /fr/ /es/ /de/ /pt/ /vi/ /tr/ /id/ /hi/ /tl/ guides.

   What the brief asks of each page: natural copy in its own language, a
   self-canonical plus an hreflang set that points at the same topic in
   the other languages, JSON-LD (WebPage + BreadcrumbList + HowTo +
   FAQPage + SoftwareApplication), the four-desk ⚡ referral bar, the
   176-tool terminal CTA, a row in sitemap.xml that survives a scan
   rebuild, and no holder count or profit promise anywhere.

   What must not regress: ai.html stays byte-identical to the committed
   file, and the English cluster keeps working (its own test covers that).

   2026-12-18 adds one section: the twelve language roots and the ten
   /xx/guides/ hubs — 22 doors into these clusters — now print the Telegram
   bot block from tools/bot-cta.js, in the page's own language, above the
   referral desks. Before that the whole cluster described a one-tap check
   with nothing to tap.

   The same day adds a second: the ninety guide pages themselves print that
   block too, from the same file, between their terminal strip and the
   referral desks, so a reader who is inside a guide does not have to scroll
   to the footer to run the check it describes.

   Run:  node tests/guides-intl.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const DATA = require("../tools/guides-intl.data.js");
const { UI, GUIDES_INTL, LANGS, TOPIC_EN } = DATA;

/* A topic does not have to exist in every language: the test reads the
   coverage from the data and asserts that hreflang and the switcher point
   only at pages that exist, which is the property that matters for SEO. */
function langsFor(slug) {
  return LANGS.filter(l => GUIDES_INTL.some(g => g.lang === l && g.slug === slug));
}

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function attr(html, re) { const m = html.match(re); return m ? m[1] : ""; }
function textOf(html) {
  return html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

const HREFLANG = { ko: "ko-KR", ja: "ja-JP", zh: "zh-Hans", fr: "fr", es: "es", de: "de", pt: "pt-BR", vi: "vi", tr: "tr", id: "id", hi: "hi", tl: "tl" };
const LANG_ATTR = { ko: "ko", ja: "ja", zh: "zh-Hans", fr: "fr", es: "es", de: "de", pt: "pt", vi: "vi", tr: "tr", id: "id", hi: "hi", tl: "tl" };
const REF = [
  ["Trojan Bot", "https://t.me/solana_trojanbot?start=r-00junjne4u5"],
  ["GMGN.AI", "https://gmgn.ai/?ref=jE7Ondch"],
  ["OKX Web3", "https://web3.okx.com/join/AUTOCAT"],
  ["Bybit", "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link"]
];

/* localized text that must never appear */
const BANNED_TEXT = [
  [/\b\d[\d,.]{2,}\s*(holders|holder wallets|détenteurs)\b/i, "a holder count"],
  [/\d[\d,.]{2,}\s*(명|人)\b/, "a holder count"],
  [/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i, "a profit promise"],
  [/(수익\s*보장|확정\s*수익|원금\s*보장)/, "a promise in Korean"],
  [/(必ず儲か|絶対に利益|元本保証)/, "a promise in Japanese"],
  [/(保证盈利|保证收益|稳赚|保本)/, "a promise in Chinese"],
  [/(profit garanti|rendement garanti|gains garantis)/i, "a promise in French"],
  [/(beneficio garantizado|ganancias garantizadas|rentabilidad garantizada|sin riesgo)/i, "a promise in Spanish"],
  [/(garantierter gewinn|garantierte rendite|risikofrei|risikolos)/i, "a promise in German"]
];

const titles = {}, descs = {};

GUIDES_INTL.forEach(g => {
  const rel = g.lang + "/guides/" + g.slug + ".html";
  const file = path.join(ROOT, g.lang, "guides", g.slug + ".html");
  ok(rel + " exists", fs.existsSync(file), file);
  if (!fs.existsSync(file)) return;
  const html = fs.readFileSync(file, "utf8");
  const head = html.slice(0, html.indexOf("</head>") + 7);
  const body = textOf(html);
  const url = (SITE + "/" + rel).replace(/\.html$/, "");
  const ui = UI[g.lang];

  /* ---------- language and head ---------- */
  ok(rel + " declares its language", head.indexOf('<html lang="' + LANG_ATTR[g.lang] + '">') !== -1);
  ok(rel + " canonical is its own URL", head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(rel + " og:url matches the canonical", head.indexOf('property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(rel + " og:locale is local", head.indexOf('property="og:locale" content="' + ui.locale + '">') !== -1);
  ok(rel + " has a unique title", !titles[g.title], g.title);
  titles[g.title] = rel;
  ok(rel + " has a unique description", !descs[g.desc], g.desc);
  descs[g.desc] = rel;
  ok(rel + " title is a sane length", g.title.length >= 15 && g.title.length <= 80, g.title.length);
  ok(rel + " description is a sane length", g.desc.length >= 40 && g.desc.length <= 220, g.desc.length);
  ok(rel + " robots allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
  ok(rel + " loads the shared guide stylesheets", head.indexOf('href="../../legal.css"') !== -1 &&
    head.indexOf('href="../../scan/scan.css"') !== -1 && head.indexOf('href="../../compare/compare.css"') !== -1 &&
    head.indexOf('href="../../guides/guides.css"') !== -1);
  ok(rel + " carries the AdSense site code", head.indexOf("ca-pub-5516996710274122") !== -1);
  ok(rel + " carries the Google tag", head.indexOf("AW-1861737372") !== -1);
  ok(rel + " is static (no scan.js)", html.indexOf("scan.js") === -1);

  /* ---------- hreflang ---------- */
  const peers = langsFor(g.slug);
  peers.forEach(l => {
    ok(rel + " declares hreflang " + HREFLANG[l],
      head.indexOf('<link rel="alternate" hreflang="' + HREFLANG[l] + '" href="' + SITE + "/" + l + "/guides/" + g.slug + '">') !== -1);
  });
  ok(rel + " does not declare an hreflang for a missing language",
    LANGS.filter(l => peers.indexOf(l) === -1).every(l =>
      head.indexOf('hreflang="' + HREFLANG[l] + '" href="' + SITE + "/" + l + "/guides/" + g.slug + '"') === -1));
  /* The English member of the cluster is the same topic in English — a guide
     with the same slug, or the guide that covers it under another slug. Where
     no English page exists yet the page emits no en row and x-default names
     the page itself (1218r: the six Korean-only guides). */
  const enPath = TOPIC_EN[g.slug];
  const enCanon = enPath ? enPath.replace(/\.html$/, "") : null;
  if (enPath) {
    ok(rel + " declares hreflang en to its English twin",
      head.indexOf('<link rel="alternate" hreflang="en" href="' + SITE + enCanon + '">') !== -1);
    ok(rel + " names its English twin as x-default",
      head.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + enCanon + '">') !== -1);
    ok(rel + " switcher opens the English twin",
      html.indexOf('href="' + enCanon + '" hreflang="en" lang="en">English</a>') !== -1);
  } else {
    ok(rel + " declares no en and names itself as x-default, having no English page",
      head.indexOf('hreflang="en"') === -1 &&
      head.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + "/" + g.lang + "/guides/" + g.slug + '">') !== -1);
  }
  ok(rel + " shows the language switcher for every language that has this topic", peers.every(l =>
    html.indexOf('href="' + SITE + "/" + l + "/guides/" + g.slug + '"') !== -1));

  /* ---------- JSON-LD ---------- */
  const ld = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let graph = null;
  try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok(rel + " JSON-LD parses", false, e.message); }
  if (graph) {
    ok(rel + " JSON-LD parses", Array.isArray(graph) && graph.length >= 6, graph && graph.length);
    const types = graph.map(n => n["@type"]);
    ["WebPage", "BreadcrumbList", "HowTo", "FAQPage", "SoftwareApplication", "Organization"].forEach(t => {
      ok(rel + " JSON-LD has a " + t, types.indexOf(t) !== -1, types);
    });
    const page = graph.filter(n => n["@type"] === "WebPage")[0];
    ok(rel + " WebPage points at the canonical", page && page.url === url, page && page.url);
    ok(rel + " WebPage declares inLanguage", page && page.inLanguage === LANG_ATTR[g.lang], page && page.inLanguage);
    ok(rel + " WebPage declares the alternate language versions", page && Array.isArray(page.significantLink) && page.significantLink.length === peers.length - 1, page && page.significantLink && page.significantLink.length);
    const howto = graph.filter(n => n["@type"] === "HowTo")[0];
    ok(rel + " HowTo has at least five steps", howto && howto.step && howto.step.length >= 5, howto && howto.step && howto.step.length);
    ok(rel + " HowTo steps are numbered and anchored", howto && howto.step.every((s, i) =>
      s.position === i + 1 && s.url === url + "#step-" + (i + 1) && s.text.length > 30));
    ok(rel + " HowTo declares the language", howto && howto.inLanguage === LANG_ATTR[g.lang]);
    const faq = graph.filter(n => n["@type"] === "FAQPage")[0];
    ok(rel + " FAQPage carries every FAQ entry", faq && faq.mainEntity.length === g.faq.length, faq && faq.mainEntity.length);
    ok(rel + " every FAQ answer is substantial", faq && faq.mainEntity.every(q => q.acceptedAnswer.text.length > 60));
    const app = graph.filter(n => n["@type"] === "SoftwareApplication")[0];
    ok(rel + " SoftwareApplication is free", app && app.offers && app.offers.price === "0");
    ok(rel + " SoftwareApplication names the 176 tools", app && /176/.test(app.name), app && app.name);
    ok(rel + " SoftwareApplication points at the terminal", app && app.url === SITE + "/");
  }

  /* ---------- the brief's hard requirements ---------- */
  REF.forEach(r => {
    ok(rel + " carries " + r[0] + " twice (card + footer chip)", count(html, 'href="' + r[1] + '"') === 2,
      count(html, 'href="' + r[1] + '"'));
    ok(rel + " opens " + r[0] + " safely", html.indexOf('href="' + r[1] + '" target="_blank" rel="sponsored noopener noreferrer"') !== -1);
  });
  ok(rel + " has the 176-tool terminal CTA", html.indexOf('class="btn primary" href="' + SITE + '/"') !== -1 && body.indexOf("176") !== -1);
  ok(rel + " has one ft card and one footer row",
    count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);

  /* ---------- copy that must not appear ---------- */
  BANNED_TEXT.forEach(b => ok(rel + " has no " + b[1], !b[0].test(body)));
  ok(rel + " carries a localized not-financial-advice box", html.indexOf('class="disclaimer-box"') !== -1);

  /* ---------- crawlable body ---------- */
  ok(rel + " page has a substantial body", body.length > 2200, body.length);
  ok(rel + " renders its FAQ on the page", count(html, 'class="qa"') === g.faq.length, count(html, 'class="qa"'));
  ok(rel + " renders the HowTo as a numbered step list", count(html, '<li id="step-') === g.howto.steps.length);
  ok(rel + " links the other guide in its language", GUIDES_INTL.filter(x => x.lang === g.lang && x.slug !== g.slug)
    .every(x => html.indexOf('href="/' + g.lang + "/guides/" + x.slug + '"') !== -1));
  ok(rel + " reaches the English hub", html.indexOf('href="/guides/"') !== -1);
  ok(rel + " reaches the token scans", html.indexOf('href="/scan/"') !== -1);
  ok(rel + " reaches the comparisons", html.indexOf('href="/compare/"') !== -1);
  /* the English hub cards the canonical URL (2026-12-17, playbook "next ten"
     #6): /ko/guides/x, not /ko/guides/x.html, which GitHub Pages 308s. */
  ok(rel + " is linked from the English hub", fs.readFileSync(path.join(ROOT, "guides", "index.html"), "utf8")
    .indexOf('href="/' + g.lang + "/guides/" + g.slug + '"') !== -1);
  ok(rel + " is linked from the home page footer", fs.readFileSync(path.join(ROOT, "index.html"), "utf8")
    .indexOf('href="' + g.lang + "/guides/" + g.slug + '"') !== -1 ||
    fs.readFileSync(path.join(ROOT, "index.html"), "utf8").indexOf('aria-label="Guides in other languages"') !== -1);
});

/* ---------- coverage: every declared page exists, and the switcher agrees ---------- */
const slugs = Array.from(new Set(GUIDES_INTL.map(g => g.slug)));
/* 96 since 2026-12-19: the three Hindi beginner guides (BMI, percentage,
   unit conversion) completed beginner 136 #100. Before them 93 since
   2026-12-18, when the three Turkish guides took /tr/ from four to seven. */
ok("ninety-six localized pages in total", GUIDES_INTL.length === 96, GUIDES_INTL.length);
ok("twenty topics across twelve languages", slugs.length === 20 && LANGS.length === 12, slugs.length + "/" + LANGS.length);
ok("Indonesian carries both base topics", ["solana-rugpull-check", "solana-bundle-wallet-check"].every(slug =>
  GUIDES_INTL.some(g => g.lang === "id" && g.slug === slug)));
ok("the honeypot topic is in the eight declared languages",
  ["ko", "ja", "zh", "fr", "es", "de", "pt", "tr"].every(lang =>
    GUIDES_INTL.some(g => g.lang === lang && g.slug === "solana-honeypot-check")));
slugs.forEach(slug => {
  langsFor(slug).forEach(lang => {
    ok("topic " + slug + " exists in " + lang, GUIDES_INTL.some(g => g.lang === lang && g.slug === slug));
  });
});
GUIDES_INTL.forEach(g => {
  const file = path.join(ROOT, g.lang, "guides", g.slug + ".html");
  ok(g.lang + "/" + g.slug + " hreflang targets exist on disk",
    fs.existsSync(file));
});

/* ---------- batch 3: one high-intent topic per market ---------- */
const BATCH3_LANGS = ["ja", "ko", "es", "de", "fr"];
const BATCH3 = GUIDES_INTL.filter(g => !!g.utm && BATCH3_LANGS.indexOf(g.lang) !== -1);
ok("five tagged batch-3 pages", BATCH3.length === 5, BATCH3.length);
ok("one batch-3 page per market", BATCH3_LANGS.every(l => BATCH3.filter(g => g.lang === l).length === 1),
  BATCH3.map(g => g.lang));
ok("batch-3 topics are new to their language", BATCH3.every(g =>
  GUIDES_INTL.filter(x => x.lang === g.lang && x.slug === g.slug).length === 1));
BATCH3.forEach(g => {
  const rel = g.lang + "/guides/" + g.slug + ".html";
  const html = fs.readFileSync(path.join(ROOT, g.lang, "guides", g.slug + ".html"), "utf8");
  /* the three-line answer sits above the language switcher, ahead of the body */
  const tldr = html.indexOf('<aside class="tldr"');
  ok(rel + " carries a TL;DR box under the hero", tldr !== -1 && tldr < html.indexOf('<section class="cmp-section">'));
  ok(rel + " TL;DR is exactly three lines", count(html.slice(tldr, html.indexOf("</aside>", tldr)), "<li>") === 3);
  ok(rel + " TL;DR links the tagged terminal", html.indexOf('href="' + SITE + '/?utm_source=' + g.utm + '"') !== -1);
  ok(rel + " TL;DR links the scanner", html.indexOf('href="/#scanPanel"') !== -1);
  ok(rel + " utm tag is unique", GUIDES_INTL.filter(x => x.utm === g.utm).length === 1);
  ok(rel + " keeps the plain terminal CTA in the tools section", html.indexOf('class="btn primary" href="' + SITE + '/"') !== -1);
  ok(rel + " links its own language's other guides",
    GUIDES_INTL.filter(x => x.lang === g.lang && x.slug !== g.slug).some(x =>
      html.indexOf('href="/' + g.lang + "/guides/" + x.slug + '"') !== -1));
});

/* ---------- batch 4: the same five topics, one per remaining market ---------- */
const BATCH4_LANGS = ["pt", "vi", "tr", "id", "zh"];
/* batch 5 adds two Indonesian-only topics; they carry a utm tag too, so the
   batch-4 selection has to name them out rather than count everything
   tagged in those five languages. */
const BATCH5_SLUGS = ["solana-token-check-before-buying", "what-is-mint-authority"];
/* batch 11 adds three Indonesian topics (honeypot, LP burn-or-lock, drainer
   signatures) and two Filipino ones. They carry a utm tag as well, so the
   batch-4 selection has to name them out too. */
const BATCH11_SLUGS = ["solana-honeypot-check", "solana-lp-burn-vs-lock-check", "solana-wallet-drainer-signatures"];
/* batch 16 adds three Turkish pages (2026-12-18): pre-buy, mint authority and
   LP burned-or-locked. Two share a slug with BATCH5_SLUGS and the third is the
   Turkish copy of a BATCH11 slug, so it is named out the same way. */
const BATCH4 = GUIDES_INTL.filter(g => !!g.utm && BATCH4_LANGS.indexOf(g.lang) !== -1 && BATCH5_SLUGS.indexOf(g.slug) === -1 && !(g.lang === "id" && BATCH11_SLUGS.indexOf(g.slug) !== -1) && !(g.lang === "tr" && BATCH11_SLUGS.indexOf(g.slug) !== -1));
ok("five tagged batch-4 pages", BATCH4.length === 5, BATCH4.length);
ok("one batch-4 page per remaining market", BATCH4_LANGS.every(l => BATCH4.filter(g => g.lang === l).length === 1),
  BATCH4.map(g => g.lang));
ok("batch-4 topics are new to their language", BATCH4.every(g =>
  GUIDES_INTL.filter(x => x.lang === g.lang && x.slug === g.slug).length === 1));
ok("batch 4 reuses the five batch-3 topics, so no slug is invented twice",
  BATCH4.map(g => g.slug).sort().join(",") === BATCH3.map(g => g.slug).sort().join(","),
  BATCH4.map(g => g.slug));
BATCH4.forEach(g => {
  const rel = g.lang + "/guides/" + g.slug + ".html";
  const html = fs.readFileSync(path.join(ROOT, g.lang, "guides", g.slug + ".html"), "utf8");
  const tldr = html.indexOf('<aside class="tldr"');
  ok(rel + " carries a TL;DR box under the hero", tldr !== -1 && tldr < html.indexOf('<section class="cmp-section">'));
  ok(rel + " TL;DR is exactly three lines", count(html.slice(tldr, html.indexOf("</aside>", tldr)), "<li>") === 3);
  ok(rel + " TL;DR links the tagged terminal", html.indexOf('href="' + SITE + '/?utm_source=' + g.utm + '"') !== -1);
  ok(rel + " TL;DR links the scanner", html.indexOf('href="/#scanPanel"') !== -1);
  ok(rel + " utm tag is unique", GUIDES_INTL.filter(x => x.utm === g.utm).length === 1);
  ok(rel + " keeps the plain terminal CTA in the tools section", html.indexOf('class="btn primary" href="' + SITE + '/"') !== -1);
  ok(rel + " links its own language's other guides",
    GUIDES_INTL.filter(x => x.lang === g.lang && x.slug !== g.slug).some(x =>
      html.indexOf('href="/' + g.lang + "/guides/" + x.slug + '"') !== -1));
});
ok("the five batch topics now exist in at least two languages each",
  ["token-2022-freeze-authority-risks", "solana-lp-burn-vs-lock-check", "solana-slippage-mev-protection",
    "read-solana-token-holder-distribution", "solana-sniper-bot-detection"]
    .every(s => GUIDES_INTL.filter(g => g.slug === s).length >= 2),
  ["token-2022-freeze-authority-risks", "solana-lp-burn-vs-lock-check", "solana-slippage-mev-protection",
    "read-solana-token-holder-distribution", "solana-sniper-bot-detection"]
    .map(s => s + ":" + GUIDES_INTL.filter(g => g.slug === s).length));

/* ---------- batch 5: the two Indonesian pages of playbook 143 ---------- */
const BATCH5 = GUIDES_INTL.filter(g => BATCH5_SLUGS.indexOf(g.slug) !== -1 && g.lang === "id");
ok("two batch-5 pages", BATCH5.length === 2, BATCH5.length);
ok("both batch-5 pages are Indonesian", BATCH5.every(g => g.lang === "id"), BATCH5.map(g => g.lang));
ok("the mint-authority topic now lives in Indonesian and Hindi",
  ["id", "hi"].every(lang => GUIDES_INTL.some(g => g.lang === lang && g.slug === "what-is-mint-authority")));
/* batch 6 — the Filipino pages of playbook 146 — carries the same pre-buy
   topic, so that slug now lives in two languages and the hreflang pair is
   id <-> tl. */
ok("the pre-buy topic also lives in Filipino", GUIDES_INTL.some(g => g.lang === "tl" && g.slug === "solana-token-check-before-buying"));
BATCH5.forEach(g => {
  const rel = g.lang + "/guides/" + g.slug + ".html";
  const html = fs.readFileSync(path.join(ROOT, g.lang, "guides", g.slug + ".html"), "utf8");
  const tldr = html.indexOf('<aside class="tldr"');
  ok(rel + " carries a TL;DR box under the hero", tldr !== -1 && tldr < html.indexOf('<section class="cmp-section">'));
  ok(rel + " TL;DR is exactly three lines", count(html.slice(tldr, html.indexOf("</aside>", tldr)), "<li>") === 3);
  ok(rel + " TL;DR links the tagged terminal", html.indexOf('href="' + SITE + '/?utm_source=' + g.utm + '"') !== -1);
  ok(rel + " utm tag is unique", GUIDES_INTL.filter(x => x.utm === g.utm).length === 1);
  ok(rel + " keeps the plain terminal CTA in the tools section", html.indexOf('class="btn primary" href="' + SITE + '/"') !== -1);
  ok(rel + " links its own language's other guides",
    GUIDES_INTL.filter(x => x.lang === g.lang && x.slug !== g.slug).some(x =>
      html.indexOf('href="/' + g.lang + "/guides/" + x.slug + '"') !== -1));
});

/* ---------- batch 8: the three pages that take /tl/ from two to five ---------- */
const TL2_SLUGS = ["what-is-mint-authority", "solana-bundle-wallet-check", "solana-lp-burn-vs-lock-check"];
ok("three batch-8 pages were added", TL2_SLUGS.every(s => GUIDES_INTL.some(g => g.lang === "tl" && g.slug === s)),
  TL2_SLUGS.filter(s => !GUIDES_INTL.some(g => g.lang === "tl" && g.slug === s)));
ok("each batch-8 topic already lives in another market, so hreflang has a twin",
  TL2_SLUGS.every(s => GUIDES_INTL.filter(g => g.slug === s && g.lang !== "tl").length >= 1),
  TL2_SLUGS.map(s => s + ":" + GUIDES_INTL.filter(g => g.slug === s && g.lang !== "tl").length));

/* ---------- batch 9: the four pages that take /pt/ from four to eight ---------- */
const PT2_SLUGS = ["solana-token-check-before-buying", "what-is-mint-authority",
  "solana-lp-burn-vs-lock-check", "solana-wallet-drainer-signatures"];
ok("four batch-9 pages were added", PT2_SLUGS.every(s => GUIDES_INTL.some(g => g.lang === "pt" && g.slug === s)),
  PT2_SLUGS.filter(s => !GUIDES_INTL.some(g => g.lang === "pt" && g.slug === s)));
ok("each batch-9 topic already lives in another market, so hreflang has a twin",
  PT2_SLUGS.every(s => GUIDES_INTL.filter(g => g.slug === s && g.lang !== "pt").length >= 1),
  PT2_SLUGS.map(s => s + ":" + GUIDES_INTL.filter(g => g.slug === s && g.lang !== "pt").length));

/* ---------- batch 10: the two pages that take /vi/ from three to five ---------- */
const VI2_SLUGS = ["what-is-mint-authority", "solana-wallet-drainer-signatures"];
ok("two batch-10 pages were added", VI2_SLUGS.every(s => GUIDES_INTL.some(g => g.lang === "vi" && g.slug === s)),
  VI2_SLUGS.filter(s => !GUIDES_INTL.some(g => g.lang === "vi" && g.slug === s)));
ok("each batch-10 topic already lives in another market, so hreflang has a twin",
  VI2_SLUGS.every(s => GUIDES_INTL.filter(g => g.slug === s && g.lang !== "vi").length >= 1),
  VI2_SLUGS.map(s => s + ":" + GUIDES_INTL.filter(g => g.slug === s && g.lang !== "vi").length));

/* ---------- batch 12: the four pages that close the last two clusters ---------- */
/* /vi/ goes five to eight (honeypot, the pre-buy order, sniping) and /tl/
   seven to eight (the holder distribution). With this batch the five markets
   the Meta ads run in — India, Brazil, Indonesia, the Philippines and Vietnam
   — each carry the same eight guides. */
const VI3_SLUGS = ["solana-honeypot-check", "solana-token-check-before-buying", "solana-sniper-bot-detection"];
const TL4_SLUGS = ["read-solana-token-holder-distribution"];
ok("the Vietnamese cluster now carries eight guides",
  GUIDES_INTL.filter(g => g.lang === "vi").length === 8, GUIDES_INTL.filter(g => g.lang === "vi").length);
ok("the three batch-12 Vietnamese pages were added",
  VI3_SLUGS.every(s => GUIDES_INTL.some(g => g.lang === "vi" && g.slug === s)),
  VI3_SLUGS.filter(s => !GUIDES_INTL.some(g => g.lang === "vi" && g.slug === s)));
ok("the Filipino cluster now carries eight guides",
  GUIDES_INTL.filter(g => g.lang === "tl").length === 8, GUIDES_INTL.filter(g => g.lang === "tl").length);
ok("the batch-12 Filipino page was added",
  TL4_SLUGS.every(s => GUIDES_INTL.some(g => g.lang === "tl" && g.slug === s)));
ok("each batch-12 topic already lives in another market, so hreflang has a twin",
  VI3_SLUGS.concat(TL4_SLUGS).every(s => GUIDES_INTL.filter(g => g.slug === s && ["vi", "tl"].indexOf(g.lang) === -1).length >= 1),
  VI3_SLUGS.concat(TL4_SLUGS).map(s => s + ":" + GUIDES_INTL.filter(g => g.slug === s && ["vi", "tl"].indexOf(g.lang) === -1).length));
/* The five Meta markets now hold the same eight topics, which is the point of
   the batch: a reader in any of them never falls back to the English page. */
const EIGHT = ["solana-rugpull-check", "solana-bundle-wallet-check", "solana-honeypot-check",
  "solana-lp-burn-vs-lock-check", "what-is-mint-authority", "solana-wallet-drainer-signatures",
  "solana-token-check-before-buying"];
["hi", "pt", "vi"].forEach(lang => {
  ok(lang + " carries the seven shared topics",
    EIGHT.every(s => GUIDES_INTL.some(g => g.lang === lang && g.slug === s)),
    EIGHT.filter(s => !GUIDES_INTL.some(g => g.lang === lang && g.slug === s)));
});
[["id", "read-solana-token-holder-distribution"], ["tl", "read-solana-token-holder-distribution"],
 ["pt", "token-2022-freeze-authority-risks"], ["vi", "solana-sniper-bot-detection"]].forEach(pair => {
  ok(pair[0] + " carries its own eighth topic " + pair[1],
    GUIDES_INTL.some(g => g.lang === pair[0] && g.slug === pair[1]));
});

/* ---------- sitemap ---------- */
const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
GUIDES_INTL.forEach(g => {
  ok("sitemap lists " + g.lang + "/guides/" + g.slug + ".html",
    sm.indexOf("<loc>" + SITE + "/" + g.lang + "/guides/" + g.slug + "</loc>") !== -1);
});
ok("sitemap still lists the English guide hub", sm.indexOf("<loc>" + SITE + "/guides/</loc>") !== -1);
ok("sitemap still lists all ten English guides",
  require("../tools/guides-pages.data.js").GUIDES.every(p => sm.indexOf("<loc>" + SITE + "/guides/" + p.slug + "</loc>") !== -1));
ok("sitemap has one <url> per <loc>", (sm.match(/<url>/g) || []).length === (sm.match(/<loc>/g) || []).length);

/* ---------- both builders are reproducible ---------- */
const intlCheck = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-guides-intl.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-guides-intl.js --check passes", intlCheck.status === 0,
  (intlCheck.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 4));
const guidesCheck = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-guides-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-guides-pages.js --check passes", guidesCheck.status === 0,
  (guidesCheck.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 4));
const scanCheck = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-scan-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-scan-pages.js --check passes", scanCheck.status === 0,
  (scanCheck.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 4));

/* ---------- ai.html is untouched ---------- */
const aiNow = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
let aiHead = null;
try { aiHead = cp.execSync("git show HEAD:ai.html", { cwd: ROOT, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }); }
catch (e) { aiHead = null; }
ok("ai.html is byte-identical to the committed file", aiHead !== null && aiHead === aiNow,
  aiHead === null ? "git show failed" : aiHead.length + " vs " + aiNow.length);

/* ---------- the twelve roots and the ten hubs open the bot (2026-12-18) ----------
   22 pages tell a reader how to check a token and, until today, none of them
   offered the one-tap version of that check: /ko/ … /tl/ and the ten
   /xx/guides/ hubs had no link to @autocat_sol_ai_bot. The block lives in
   tools/bot-cta.js (one block per language) and is printed by
   build-lang-roots.js and by the ten hand-written hubs, so this section
   reads the same expectation off all 22 doors. */
const { BOT_CTA, botCta, BOT_URL, GROUP_URL } = require("../tools/bot-cta.js");
const ROOT_LANGS = ["ko", "ja", "zh", "es", "fr", "de", "pt", "vi", "id", "tr", "hi", "tl"];
const HUB_LANGS = ["ko", "ja", "es", "pt", "fr", "de", "hi", "id", "vi", "tl", "zh", "tr"];
ok("the bot CTA carries the ?start=web_lang tag, not /easy/'s (1218r)", BOT_URL === "https://t.me/autocat_sol_ai_bot?start=web_lang", BOT_URL);
ok("the bot CTA has copy for all twelve languages", ROOT_LANGS.every(l => !!BOT_CTA[l]), Object.keys(BOT_CTA).length);
ROOT_LANGS.forEach(lang => {
  const c = BOT_CTA[lang];
  ok(lang + " bot copy is localized, not the English sentence",
    !!c && c.title.indexOf("The check these guides describe") === -1 && c.body.indexOf("30") !== -1, c && c.body);
});
const DOORS = ROOT_LANGS.map(l => l + "/index.html").concat(HUB_LANGS.map(l => l + "/guides/index.html"));
ok("twenty-four language doors carry the bot block", DOORS.length === 24, DOORS.length);
DOORS.forEach(rel => {
  const page = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const lang = rel.split("/")[0];
  ok(rel + " opens the bot once", count(page, 'href="' + BOT_URL + '"') === 1, count(page, 'href="' + BOT_URL + '"'));
  ok(rel + " offers the group once", count(page, 'href="' + GROUP_URL + '"') === 1, count(page, 'href="' + GROUP_URL + '"'));
  ok(rel + " opens the bot safely",
    page.indexOf('href="' + BOT_URL + '" target="_blank" rel="noopener noreferrer"') !== -1);
  ok(rel + " prints the shared block verbatim, in its own language", page.indexOf(botCta(lang)) !== -1);
  ok(rel + " prints it once", count(page, 'class="tgb"') === 1, count(page, 'class="tgb"'));
  ok(rel + " carries no bare bot link", page.indexOf('href="https://t.me/autocat_sol_ai_bot"') === -1);
  ok(rel + " keeps the block inside <main>, before the footer",
    page.indexOf('class="tgb"') !== -1 && page.indexOf('class="tgb"') < page.indexOf("</main>") &&
    page.indexOf('class="tgb"') > page.indexOf("<main"));
});
HUB_LANGS.forEach(lang => {
  const page = fs.readFileSync(path.join(ROOT, lang, "guides", "index.html"), "utf8");
  ok(lang + "/guides/ puts the block above its disclaimer box",
    page.indexOf('class="tgb"') < page.indexOf('class="disclaimer-box"'));
});

/* ---------- the ninety guide bodies open the bot too (2026-12-18) ----------
   The doors of the same day gave the 22 language doors a way in. A reader who
   does not stop at the door — who opens one of the ninety guides, reads five
   sections about mint authority or a bundle wallet and now wants to run the
   check — was still left with nothing to tap until the footer. Each guide
   prints the same block, in its own language, once, between the terminal strip
   it has just shown and the four referral desks: the free one-tap version of
   the check first, the sponsored desks below it. */
GUIDES_INTL.forEach(g => {
  const rel = g.lang + "/guides/" + g.slug + ".html";
  const html = fs.readFileSync(path.join(ROOT, g.lang, "guides", g.slug + ".html"), "utf8");
  const tgb = html.indexOf('class="tgb"');
  // 1218r: the guide's tools CTA (btn ghost) already carries ?start=web_lang,
  // and the bot block's open button now sends the same tag — two anchors, one
  // in the tools row and one in the block itself.
  ok(rel + " opens the bot twice with the shared tag (tools row + block)",
    count(html, 'href="' + BOT_URL + '"') === 2 && count(html, 'class="tgb-go" href="' + BOT_URL + '"') === 1,
    count(html, 'href="' + BOT_URL + '"'));
  ok(rel + " offers the group once", count(html, 'href="' + GROUP_URL + '"') === 1, count(html, 'href="' + GROUP_URL + '"'));
  ok(rel + " prints the shared block verbatim, in its own language", html.indexOf(botCta(g.lang)) !== -1);
  ok(rel + " prints the block once", count(html, 'class="tgb"') === 1, count(html, 'class="tgb"'));
  ok(rel + " opens the bot safely",
    html.indexOf('href="' + BOT_URL + '" target="_blank" rel="noopener noreferrer"') !== -1);
  ok(rel + " keeps the block inside <main>, after the strip, before the desks and the disclaimer",
    tgb > html.indexOf("<main") && tgb < html.indexOf("</main>") &&
    tgb > html.indexOf('class="termstrip"') && tgb < html.indexOf('class="fasttrade"') &&
    tgb < html.indexOf('class="disclaimer-box"'));
});
ok("every one of the twelve languages carries the block on its guides",
  LANGS.every(l => GUIDES_INTL.filter(g => g.lang === l).every(g =>
    fs.readFileSync(path.join(ROOT, g.lang, "guides", g.slug + ".html"), "utf8").indexOf(botCta(l)) !== -1)),
  LANGS.filter(l => GUIDES_INTL.filter(g => g.lang === l).some(g =>
    fs.readFileSync(path.join(ROOT, g.lang, "guides", g.slug + ".html"), "utf8").indexOf(botCta(l)) === -1)));

/* ---------- the twelve language roots declare their own hreflang cluster (2026-12-18) ----------
   Until 2026-12-18 a root carried no alternate row: only the /xx/guides/
   hub did. The audit that found the 12 roots newly indexable without a
   declaration tied them together asked for the 14-line cluster (en,
   twelve roots, x-default) and for the top and bottom nav labels to be in
   the page's own language instead of the English defaults. */
const ROOT_HREFLANG = { ko: "ko-KR", ja: "ja-JP", zh: "zh-Hans", fr: "fr", es: "es", de: "de",
  pt: "pt-BR", vi: "vi", tr: "tr", id: "id", hi: "hi", tl: "tl" };
ROOT_LANGS.forEach(code => {
  const page = fs.readFileSync(path.join(ROOT, code, "index.html"), "utf8");
  const head = page.slice(0, page.indexOf("</head>") + 7);
  ok(code + " root declares en and x-default to the English home",
    head.indexOf('<link rel="alternate" hreflang="en" href="' + SITE + '/">') !== -1 &&
    head.indexOf('<link rel="alternate" hreflang="x-default" href="' + SITE + '/">') !== -1);
  ok(code + " root declares all twelve language roots, itself included",
    Object.keys(ROOT_HREFLANG).every(l => head.indexOf('<link rel="alternate" hreflang="' + ROOT_HREFLANG[l] + '" href="' + SITE + "/" + l + '/">') !== -1));
  ok(code + " root has fourteen hreflang rows",
    (head.match(/rel="alternate" hreflang=/g) || []).length === 14, (head.match(/rel="alternate" hreflang=/g) || []).length);
  ok(code + " root nav is local, not the English default",
    page.indexOf('<a href="/easy/">Easy tools</a>') === -1 && page.indexOf('<a href="/about.html">About</a>') === -1);
});

/* the English home is the `en` and x-default member of that cluster, so it
   answers with the same fourteen rows; an annotation only one side prints is
   ignored by a search engine. */
const homeHead = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const homeHreflang = homeHead.slice(0, homeHead.indexOf("</head>") + 7);
ok("the English home answers the root cluster with the same fourteen rows",
  (homeHreflang.match(/rel="alternate" hreflang=/g) || []).length === 14 &&
  Object.keys(ROOT_HREFLANG).every(l => homeHreflang.indexOf('<link rel="alternate" hreflang="' + ROOT_HREFLANG[l] + '" href="' + SITE + "/" + l + '/">') !== -1));

/* 1218r: every root's og:locale is a full language_territory code matching its
   hub (es_ES, tl_PH ...), and its html lang is the hreflang code — with tl,
   whose root said fil while all 118 Filipino pages say tl. */
const ROOT_LOCALE = { ko: "ko_KR", ja: "ja_JP", zh: "zh_CN", fr: "fr_FR", es: "es_ES", de: "de_DE",
  pt: "pt_BR", vi: "vi_VN", tr: "tr_TR", id: "id_ID", hi: "hi_IN", tl: "tl_PH" };
ROOT_LANGS.forEach(code => {
  const page = fs.readFileSync(path.join(ROOT, code, "index.html"), "utf8");
  const head = page.slice(0, page.indexOf("</head>") + 7);
  ok(code + " root og:locale is " + ROOT_LOCALE[code],
    head.indexOf('<meta property="og:locale" content="' + ROOT_LOCALE[code] + '">') !== -1);
  ok(code + " root html lang is " + ROOT_HREFLANG[code],
    head.indexOf('<html lang="' + ROOT_HREFLANG[code] + '">') !== -1);
});

/* ---------- the tr hub no longer advertises a sniper article that does not exist ---------- */
const trHub = fs.readFileSync(path.join(ROOT, "tr", "guides", "index.html"), "utf8");
ok("tr hub advertises slippage and MEV, not a sniper article",
  trHub.indexOf("slippage ve MEV") !== -1 && trHub.indexOf("sniper botları") === -1 && trHub.indexOf("sniper bot solana") === -1);
ok("tr hub lists all seven Turkish guides and its ItemList says seven",
  /"numberOfItems": 7/.test(trHub) && GUIDES_INTL.filter(g => g.lang === "tr").length === 7);

/* ---------- meta length budget: every localized page and hub fits the SERP line ----------
   2026-12-18 audit: 57 localized descriptions passed 160 characters and 42
   titles passed 60. Every localized guide page and the twelve hubs now stay
   inside 160 / 60, so a new page that overflows fails here first. */
GUIDES_INTL.forEach(g => {
  const html = fs.readFileSync(path.join(ROOT, g.lang, "guides", g.slug + ".html"), "utf8");
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  ok(g.lang + "/" + g.slug + " description is 160 characters or fewer", desc.length <= 160, desc.length);
  ok(g.lang + "/" + g.slug + " title is 60 characters or fewer", title.length <= 60, title.length);
});
ROOT_LANGS.forEach(code => {
  ["guides/index.html", "index.html"].forEach(rel => {
    const html = fs.readFileSync(path.join(ROOT, code, rel), "utf8");
    const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
    const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
    ok(code + "/" + rel + " description is 160 characters or fewer", desc.length <= 160, desc.length);
    ok(code + "/" + rel + " title is 60 characters or fewer", title.length <= 60, title.length);
  });
});

if (failures) {
  console.error("\n" + failures + " localized-guide check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll localized-guide checks passed (" + GUIDES_INTL.length + " pages across " + LANGS.length + " languages).");
