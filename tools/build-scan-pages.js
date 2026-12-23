#!/usr/bin/env node
/* =====================================================================
   Builds the /scan/ SEO cluster.

     node tools/build-scan-pages.js            # write pages, hub, sitemap
     node tools/build-scan-pages.js --check    # validate only, no writes

   What it writes:
     scan/<slug>.html      one page per token that has editorial data
     scan/index.html       the hub, with a card for every token
     sitemap.xml           one <url> per scan page
     index.html            the .foot-scans rows (all tokens, two rows)
     guides.html           the "Popular Solana token scans" table of contents

   Every page in the cluster gets the same related-scan block (all other
   tokens, grouped), so the 10 pre-existing pages are re-linked too — their
   articles and meta tags are left exactly as they are.

   The token list and all editorial copy live in scan-tokens.data.js and
   scan-tokens.batch2.js through batch5.js. Every mint there was taken from
   Jupiter's verified list and then verified against DexScreener
   /latest/dex/tokens/<mint> and RugCheck /v1/tokens/<mint>/report.

   Per-token head overrides (playbook #88): a token entry may carry
   titleOverride, h1Override, descOverride and appNameOverride. A stablecoin
   is not read for a sniper entry, so those eight entries name the reserve,
   the freeze authority and the liquidity instead of "whale tracker, rug
   check & sniper analysis". The override strings are inserted exactly as
   written (title and h1 keep the &amp; entity the rest of this file uses).
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { canonicalHrefs, canonicalText } = require("./canonical-hrefs.js");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
/* Every file this builder writes goes through the one link rule
   (tools/canonical-hrefs.js, 2026-12-18): a page address is printed without
   .html, a directory as /dir/, and /guides.html as the /guides/ hub. The old
   hub-only pass could not reach the page bodies, the footer rows and the
   patches this builder writes into other pages — 154,595 links in all.
   tools/normalize-canonical-links.js --check (tests/canonical-links.test.js)
   reads the tree afterwards, so a rebuild that skips this cannot ship. */
function writeCanonical(file, content) {
  const text = typeof content === "string" ? content : String(content);
  /* href/JSON-LD first, then any bare address in the prose or in a line of
     llms.txt — both name the same page, and both should name it once. */
  fs.writeFileSync(file, canonicalText(canonicalHrefs(text)));
}

const SCAN = path.join(ROOT, "scan");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;

const { ORIGINAL, ADDED, CATS } = require("./scan-tokens.data.js");
const { ADDED2 } = require("./scan-tokens.batch2.js");
const { ADDED3 } = require("./scan-tokens.batch3.js");
const { ADDED4 } = require("./scan-tokens.batch4.js");
const { ADDED5 } = require("./scan-tokens.batch5.js");
const { ftMore } = require("./footer-more.js");
const { newsNav } = require("./footer-news.js");
const { ftBrand } = require("./footer-brand.js");
const { ADDED6 } = require("./scan-tokens.waveA.js");
const { WAVEA2 } = require("./scan-tokens.waveA2.js");
/* the site's own token — the page /scan/autocat.html was linked before it
   existed, so it is generated like every other scan rather than hand-placed. */
const { AUTOCAT } = require("./scan-tokens.autocat.js");
const COMPARE = require("./compare-pages.data.js");
const GUIDES_DATA = require("./guides-pages.data.js");
const GLOSSARY_DATA = require("./glossary-pages.data.js");
const ERRORS_DATA = require("./errors-pages.data.js");
/* /badge/ was last edited on 11 December 2026 (its check date), so its row
   reports that day rather than its publication day. */
const BADGE_MODIFIED = "2026-12-11";
const BOOKMARKLET_TODAY = "2026-12-08";
const INTL_DATA = require("./guides-intl.data.js");

/* the /dev/ cluster: a hand-written hub and its free browser tools, with no
   builder of their own. Their rows used to be pasted into sitemap.xml by hand,
   so the first scan rebuild wrote a sitemap without them and the whole cluster
   fell out of the index (521 -> 503 URLs). dev/ is read at build time instead:
   every tool page that exists is listed, and a page added to the folder later
   is picked up without touching this file. */
const DEV = path.join(ROOT, "dev");
/* the /dev-tools/ page is the developer-only view of that cluster (opened
   2026-12-09): one hand-written hub, read from its folder like dev/ so the
   row can never drift out of the sitemap. */
const DEV_TOOLS = path.join(ROOT, "dev-tools");
/* one date for the cluster: bump it here when a /dev/ page changes (none of
   them carries a date of its own that this builder could read). */
const DEV_TODAY = "2026-12-10";
const DEV_TOOLS_TODAY = "2026-12-09";
/* the /qa/ cluster — the twenty-five long-tail answers and their hub, opened
   2026-12-10 — is written by tools/build-qa-pages.js. Like dev/ and
   dev-tools/, its folder is read here at build time, so the six rows
   survive every scan rebuild and a page added to qa/ later is listed
   without an edit. The block is printed before devBlock() so that
   /dev-tools/ keeps its place as the last row, which
   tests/dev-tools-page.test.js pins. */
const QA = path.join(ROOT, "qa");
const QA_TODAY = "2026-12-10";
/* the /cheatsheets/ cluster — three developer cheat sheets and their hub,
   opened 2026-12-10 and written by tools/build-cheatsheets-pages.js. Read
   from its folder at build time like qa/, dev/ and dev-tools/, so the four
   rows survive every scan rebuild. Printed before qaBlock() so that
   /dev-tools/ keeps its place as the last row. */
const SHEETS = path.join(ROOT, "cheatsheets");
const SHEETS_TODAY = "2026-12-12";
const DEV_ORDER = ["json-formatter", "regex-tester", "jwt-decoder", "base64-url", "password-generator",
  "qr-generator", "timestamp-converter", "uuid-hash", "image-compressor", "word-counter", "diff-checker",
  "utm-builder", "color-converter", "markdown-preview", "date-calculator", "unit-converter",
  "percentage-calculator", "cron-parser", "csv-json-converter", "sql-formatter", "loan-calculator",
  "timezone-converter", "bmi-calorie-calculator", "pomodoro-timer", "compound-interest-calculator",
  "tip-split-calculator"];

const CATS_ALL = CATS.concat([["desci", "Science and research"]]);
const NEW = ADDED.concat(ADDED2, ADDED3, ADDED4, ADDED5, ADDED6, WAVEA2, AUTOCAT);
const ALL = ORIGINAL.concat(NEW);
/* The cluster's own dates. TODAY is when this build last changed the pages,
   so it is what the hub's "Updated" line and every page's JSON-LD dateModified
   carry. (sitemap lastmod left this list on 2026-12-17: a row now carries the
   date of its own file's last commit — see withGitLastmod() below — and TODAY
   is only the fallback for a page the repository does not track.) PUBLISHED is the date the pages already say
   they were published on, and it is not advanced by a rebuild: a title fix
   is not a new page. The per-page "verified against DexScreener and RugCheck"
   line is a third thing — the date that token's address and report were read
   — and it stays whatever the token's own entry says. */
const TODAY = "2026-12-17";
const PUBLISHED = "2026-12-08";
const BUILD = "2026-12-17-scan-ctr";
/* the tail every generated token title ends with — see titleHead() below.
   Declared here because the validation loop reads titleFor() before the
   helpers are reached.

   2026-12-17 (the twelfth CTR pass): the tail lost ", Holders" so that the
   whole title — ticker, tail and the ten-character " | AutoCat" brand — fits
   the 60 characters Google prints before it truncates. The old tail was 58
   characters on its own and put 283 of the 289 pages over. Holders is still
   the second thing the description says, and the h1 still names it. */
const TITLE_TAIL = " Rug Check: Mint &amp; Freeze Authority | AutoCat";

/* the generated descriptions, declared here for the same reason as the tail:
   the validation loop below runs before the helpers are reached. */
const DESC_LINES = {
  meme: [
    "{sym} memecoin rug check from public data: RugCheck risk score and flags, mint and freeze authority, top holders, pool depth and the live 24h tape.",
    "{sym} rug check on a Solana memecoin: RugCheck risk score and flags, the mint and freeze authority, top holders, pool depth and the live price."
  ],
  defi: [
    "{sym} DeFi token read from public data: RugCheck risk score and flags, mint and freeze authority, top holders, pool depth and the live 24h tape.",
    "{sym} DeFi token on Solana: RugCheck risk score and flags, the mint and freeze authority, top holders, pool depth and the live 24h price."
  ],
  ai: [
    "{sym} AI-agent token read from public data: RugCheck risk score and flags, mint and freeze authority, top holders, pool depth and the live 24h tape.",
    "{sym} AI-agent token on Solana: RugCheck risk score and flags, the mint and freeze authority, top holders, pool depth and the live price."
  ],
  desci: [
    "{sym} research token read from public data: RugCheck risk score and flags, mint and freeze authority, top holders, pool depth and the live 24h tape.",
    "{sym} research token on Solana: RugCheck risk score and flags, the mint and freeze authority, top holders, pool depth and the live price."
  ]
};


const BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

/* ---------------- validation ---------------- */
const seenSlug = {}, seenMint = {}, seenTitle = {}, seenDesc = {};
ALL.forEach(t => {
  if (!BASE58.test(t.mint)) bad(t.slug + ": mint is not base58: " + t.mint);
  if (seenSlug[t.slug]) bad("duplicate slug " + t.slug);
  if (seenMint[t.mint]) bad("duplicate mint " + t.mint + " (" + t.slug + " / " + seenMint[t.mint] + ")");
  seenSlug[t.slug] = 1; seenMint[t.mint] = t.slug;
  const title = titleFor(t);
  /* the band the twelfth CTR pass holds every page in: 60 raw characters
     (entities as the browser receives them) including the brand, and a
     description of 130-158. A rebuild that breaks either fails here. */
  if (title.length < 40 || title.length > 60) bad(t.slug + ": title length " + title.length);
  if (seenTitle[title]) bad("duplicate title " + title);
  seenTitle[title] = 1;
  const desc = descFor(t);
  if (desc.length < 130 || desc.length > 158) bad(t.slug + ": description length " + desc.length);
  if (seenDesc[desc]) bad("duplicate description for " + t.slug);
  seenDesc[desc] = 1;
  if (!CATS_ALL.some(c => c[0] === t.cat)) bad(t.slug + ": unknown category " + t.cat);
  if (t.cat !== "meme" || NEW.indexOf(t) === -1) return;
});
NEW.forEach(t => {
  ["blurb", "lede", "riskNote"].forEach(k => { if (!t[k]) bad(t.slug + ": missing " + k); });
  if (!t.about || t.about.length !== 2) bad(t.slug + ": needs two about paragraphs");
  if (!t.watch || t.watch.length !== 4) bad(t.slug + ": needs four watch bullets");
  if (!t.q3 || t.q3.length !== 2) bad(t.slug + ": needs the token-specific FAQ");
});
if (problems) { console.log("\n" + problems + " problem(s); nothing written."); process.exit(1); }
console.log("data ok: " + ALL.length + " tokens (" + NEW.length + " new)");

/* ---------------- helpers ---------------- */
function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
/* Playbook 4-314 (2026-12-10): the /scan/ head is written to the query a
   token page is actually searched for, instead of the same template with the
   ticker swapped in. What a searcher types is the ticker plus an intent —
   "BONK rug check", "dogwifhat rug check", "is SOL safe", "mint authority" —
   so the title leads with the ticker (and the name when the name is the thing
   people type, as dogwifhat is for WIF), then names the three fields the risk
   table above prints for that exact mint: the RugCheck score and flags, the
   mint authority, the freeze authority, the holder count.

   Length is held inside the 40-60 character check below. The name goes in
   only when it still fits, so almost every long-tail name falls back to the
   ticker rather than pushing the title past 60. No number is interpolated:
   every figure on the page is fetched live at read time, and a holder count
   or liquidity depth frozen into a meta tag would be stale within the hour —
   the rule names the fields, the panel prints the numbers. */
function namedHead(t, max) {
  const withName = t.sym + " (" + t.name + ")";
  const nameIsQuery = t.name && t.name.toLowerCase() !== t.sym.toLowerCase();
  return nameIsQuery && withName.length <= max ? withName : t.sym;
}
function titleHead(t) {
  /* 11 is what 60 leaves after the 49-character tail, so the name survives in
     the title only where it is short enough to still fit the snippet. */
  return namedHead(t, 60 - TITLE_TAIL.length);
}
function titleFor(t) {
  return t.titleOverride || (titleHead(t) + TITLE_TAIL);
}
function h1For(t) {
  /* The h1 has no snippet width, so it keeps the name for every token the old
     75-character title check used to name (a 17-character "SYM (NAME)").
     The twelfth pass tightened the title head and, before this split, quietly
     dropped the name out of 71 h1s — the body of those pages is not part of
     a head change. */
  return t.h1Override || (namedHead(t, 17) + " rug check — mint &amp; freeze authority, top holders, liquidity");
}
function appNameFor(t) {
  return t.appNameOverride || ("AutoCat " + t.sym + " Rug Check & Authority Monitor");
}
/* The generated description, 130-158 characters (2026-12-17, twelfth CTR
   pass). The old one ran to 202 characters, so Google cut it mid-sentence,
   and it spent the first half on "free public data ... no wallet, no
   sign-up" — cost claims a searcher does not search for. What is left is the
   three things a RugCheck reader is looking at: the score and flags, the two
   authorities, and the holders and pool. Two wordings per category so the
   cluster is not 253 copies of one sentence; the pick is fixed per slug, so
   a rebuild writes the same description every time. Only fields the page
   itself prints are named — no figure is frozen into a meta tag. */
function descFor(t) {
  if (t.descOverride) return t.descOverride;
  const lines = DESC_LINES[t.cat] || DESC_LINES.meme;
  const seed = t.slug.split("").reduce((n, c) => n + c.charCodeAt(0), 0);
  return lines[seed % lines.length].replace("{sym}", t.sym);
}
function catLabel(cat) { const c = CATS_ALL.find(x => x[0] === cat); return c ? c[1] : cat; }
/* "2026-12-10" -> "10 December 2026", for the lines that address a reader. */
function longDate(iso) {
  const MON = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];
  const p = iso.split("-").map(Number);
  return p[2] + " " + MON[p[1] - 1] + " " + p[0];
}
/* 2026-12-11: the title/h1/description overrides in token data are
   authored HTML-escaped — they are inserted into <title> raw. Any field
   that then goes through esc() has to be un-escaped first, or the head
   shows "&amp;" (that is what /scan/hyusd.html keywords did). */
function plainText(s) {
  return String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

function keywordsFor(t) {
  /* the head keywords follow the same split as the title: a dollar token is
     searched as a reserve/supply monitor, a memecoin as a rug and authority
     check (4-314). */
  const s = t.sym.toLowerCase(), n = t.name.toLowerCase();
  /* 2026-12-16: an override that opens with the bare ticker ("AVICI: Live
     price …") has no "AVICI " with a trailing space for the old strip, so the
     leading "TICKER " or "TICKER: " is cut by pattern instead. */
  const lead = t.titleOverride
    ? [s + " " + plainText(t.titleOverride).replace(new RegExp("^" + t.sym + "[:\\s]*"), "").split(",")[0].toLowerCase() + " monitor",
       s + " freeze authority", s + " liquidity"]
    : [s + " rug check", s + " mint authority", s + " freeze authority", s + " rug pull check", s + " holders"];
  return lead.concat([
    s + " contract address", s + " price",
    "solana " + n + " scanner", n + " analysis", "autocat"
  ]).join(", ");
}

/* ---------------- the page head ---------------- */
/* The cluster's share card is the site's 1200×630 card, except for a token that brings
   its own 1200×630 card (ogImage/ogAlt in its data entry) — the site's own
   token, whose page is the one people paste into X and Telegram. */
function shareCard(t) {
  if (t.ogImage) {
    return { image: "https://autocatsol.com" + t.ogImage, w: 1200, h: 630,
             alt: t.ogAlt || ("AutoCat — " + t.sym + " live token scan") };
  }
  return { image: "https://autocatsol.com/og/autocat-og.png", w: 1200, h: 630,
           alt: "AutoCat logo — free Solana token scanner" };
}
function head(t) {
  const url = "https://autocatsol.com/scan/" + t.slug + ".html";
  const ogCard = shareCard(t);
  const title = titleFor(t);
  const desc = descFor(t);
  const keywords = keywordsFor(t);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url: url,
        name: title,
        description: desc,
        isPartOf: { "@id": "https://autocatsol.com/#website" },
        about: { "@type": "Thing", name: t.name + " (" + t.sym + ")", description: t.name + " token on Solana, mint " + t.mint },
        inLanguage: "en",
        datePublished: PUBLISHED,
        dateModified: TODAY,
        breadcrumb: { "@id": url + "#breadcrumb" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: "https://autocatsol.com/" },
          { "@type": "ListItem", position: 2, name: "Solana token scans", item: "https://autocatsol.com/scan/" },
          { "@type": "ListItem", position: 3, name: t.sym, item: url }
        ]
      },
      {
        "@type": "SoftwareApplication",
        name: appNameFor(t),
        url: url,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any browser",
        description: desc,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isAccessibleForFree: true,
        publisher: { "@id": "https://autocatsol.com/#org" }
      },
      {
        "@type": "Organization",
        "@id": "https://autocatsol.com/#org",
        name: "AutoCat",
        url: "https://autocatsol.com/",
        logo: "https://autocatsol.com/autocat_logo.png",
        sameAs: ["https://x.com/autocat_ai", "https://t.me/autocat_sol", "https://t.me/autocat_sol_news"]
      },
      { "@type": "FAQPage", "@id": url + "#faq", mainEntity: faq(t).map(q => ({ "@type": "Question", name: q.q, acceptedAnswer: { "@type": "Answer", text: q.text || q.a } })) }
    ]
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="keywords" content="${esc(keywords)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${ogCard.image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="${ogCard.w}">
<meta property="og:image:height" content="${ogCard.h}">
<meta property="og:image:alt" content="${ogCard.alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${ogCard.image}">
<meta name="twitter:image:alt" content="${ogCard.alt}">
<link rel="icon" href="../favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="../favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="../favicon-192.png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="stylesheet" href="../legal.css">
<link rel="stylesheet" href="scan.css">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-1861737372"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-1861737372');
  gtag('config', 'G-HHENTPNWC8');
</script>
</head>`;
}

/* ---------------- FAQ (four questions, one token-specific) ---------------- */
function faq(t) {
  const list = [
    {
      q: "Is " + t.sym + " a rug pull?",
      a: "RugCheck's report on the mint is printed above, unedited, including its rugged flag and every risk it lists — this page does not repeat a verdict from anywhere else. What that answers is the contract question: whether supply can be printed, whether accounts can be frozen, whether the pool is what it claims. It does not answer the price question, and a token with a perfectly clean contract can still fall 60%."
    },
    {
      q: "What is " + t.sym + "'s official contract address?",
      a: t.mint + ". Anything else using the " + t.sym + " name — including a token with the same ticker on another mint or another chain — is a different asset. The address in this page's header is the one the panel above reads, and the one the terminal opens with."
    },
    { q: t.q3[0], a: t.q3[1] },
    {
      q: "How do I scan " + t.sym + " in AutoCat?",
      a: "Open the terminal with " + t.sym + " pre-filled at /?ca=" + t.mint + ". It runs the AI scan card — mint and freeze authority, LP, bundle X-ray, top holders — and the whale cluster map is one tap away at /#whale-cluster. No wallet and no sign-up; every figure comes from free public feeds."
    }
  ];
  /* One page in the popular seven is generated rather than hand-written
     (USDC). It gets the same extra question the hand-written ones carry
     (tools/patch-popular-scan-faq.js): the answer links into /guides/ and
     /compare/, so `html` is the rendered copy and `text` the plain one
     that goes into the FAQPage graph. */
  const extra = EXTRA_FAQ[t.slug];
  if (extra) list.push({ q: extra.q, a: extra.text, html: extra.html });
  return list;
}

const EXTRA_FAQ = {
  usdc: {
    q: "How do I check USDC's liquidity, not just its price?",
    html: "Read the pool, not the peg. USDC quotes one dollar by design, so the useful numbers are the depth of the deepest pool, its 24h volume, and whether that liquidity is burned or locked. The <a href=\"/guides/solana-lp-burn-vs-lock-check.html\">LP burn vs lock guide</a> explains the difference, and the <a href=\"/compare/best-free-solana-rug-checker.html\">free checker comparison</a> says which fields each free read prints.",
    text: "Read the pool, not the peg. USDC quotes one dollar by design, so the useful numbers are the depth of the deepest pool, its 24h volume, and whether that liquidity is burned or locked. The LP burn vs lock guide explains the difference, and the free checker comparison says which fields each free read prints."
  }
};

/* ---------------- ⚡ fast trade & snipe (Trojan · GMGN · OKX · Bybit) ----------------
   Four referral desks that sit under every scan result and again in the
   footer. Each link opens in a new tab; the fee tags are plain text. */
const FT_LINKS = [
  { cls: "ft-trojan", ico: "🛡️", name: "Trojan Bot", tag: "10% Fee Off",
    href: "https://t.me/solana_trojanbot?start=r-00junjne4u5",
    title: "Trojan Bot on Telegram — 10% fee off" },
  { cls: "ft-gmgn", ico: "🧠", name: "GMGN.AI", tag: "Smart Money &amp; Chart",
    href: "https://gmgn.ai/?ref=jE7Ondch",
    title: "GMGN.AI — smart money tracking and charts" },
  { cls: "ft-okx", ico: "🪙", name: "OKX Web3", tag: "5% Fee Off",
    href: "https://web3.okx.com/join/AUTOCAT",
    title: "OKX Web3 wallet — 5% fee off" },
  { cls: "ft-bybit", ico: "🏦", name: "Bybit", tag: "$100 Welcome Gift",
    href: "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link",
    title: "Bybit — $100 welcome gift for new users" }
];
function ftButtons(indent) {
  return FT_LINKS.map(l => `${indent}<a class="ft-btn ${l.cls}" href="${l.href}" target="_blank" rel="sponsored noopener noreferrer" title="${l.title}">
${indent}  <span class="ft-ico" aria-hidden="true">${l.ico}</span>
${indent}  <span class="ft-txt"><b>${l.name}</b><em>${l.tag}</em></span>
${indent}  <span class="ft-arw" aria-hidden="true">↗</span>
${indent}</a>`).join("\n");
}
function fastTrade() {
  return `    <!-- ======================= ⚡ FAST TRADE & SNIPE ======================= -->
    <section class="fasttrade" aria-label="Fast trade and snipe">
      <div class="ft-head">
        <p class="ft-k"><span class="dot" aria-hidden="true"></span>⚡ Fast Trade &amp; Snipe</p>
        <p class="ft-sub">Read the scan, then trade it on the desk you already use.</p>
        <span class="ft-tag">Referral</span>
      </div>
${ftPick()}
      <div class="ft-grid">
${ftButtons("        ")}
      </div>
      <p class="ft-note">Referral links · AutoCat earns a commission if you sign up; your fee is unchanged.</p>
    </section>`;
}
/* Playbook Part 6 #576–600: four buttons in a row are a list, not a
   recommendation. One line above them says which desk fits which situation,
   so the bar reads as advice and the fee tags underneath stay honest. */
function ftPick() {
  return `      <div class="ft-pick">
        <p><b>Clean scan, want in fast:</b> Trojan Bot for a Telegram entry, GMGN.AI when you want the chart and the smart-money read before you size in.</p>
        <p><b>Comparing what the trade costs:</b> Bybit for spot and perpetuals in one account, OKX Web3 for an on-chain swap from a wallet you hold.</p>
      </div>`;
}
function fastTradeFoot() {
  return `    <div class="ft-foot" aria-label="Fast trade and snipe">
      <span class="ft-foot-k">⚡ Fast Trade &amp; Snipe</span>
${FT_LINKS.map(l => `      <a class="ft-chip ${l.cls}" href="${l.href}" target="_blank" rel="sponsored noopener noreferrer" title="${l.title}">${l.ico} ${l.name} <em>${l.tag}</em></a>`).join("\n")}
    </div>`;
}

/* ---------------- the Telegram bot CTA (playbook #07) ----------------
   2026-12-17: the /scan/ shelf is the largest untapped surface on the site —
   290 pages that a 663-visitor-a-day site draws a good share of its search
   traffic to, none of which named the bot. One block under the related scans
   (and above the disclaimer, so the page still ends on its "not financial
   advice" line) hands a reader who has just read a token's public data the
   same read inside Telegram.

   Deliberate choices, all of them things a rebuild could quietly undo:

     * it is NOT part of tools/footer-more.js. That line is links-only and
       index,follow by rule (the 2026-12-10 audit), and
       tests/internal-circulation.test.js asserts no t.me link sits in it. A
       bot link belongs in its own block above the footer, which is what this
       is.
     * the tag is ?start=web_scan, never scan_web: a tag beginning with
       scan_/check_/rug_/s_/ca_ is read as a token deep link by the bot's
       START_SCAN_RE and never counted (playbook §2-1).
     * data-tgbot is the marker the rest of the site uses on its bot links, so
       the existing click bookkeeping recognises this one too.
     * the copy is English because every page in this cluster is lang="en";
       the playbook's Korean sample line would read as a defect here.
     * the block carries its own marker comment and is refreshed in place, so
       the ten hand-written pages (ORIGINAL, not written by page()) get it on
       the next build and no page can end up with two. */
const TG_CTA_HREF = "https://t.me/autocat_sol_ai_bot?start=web_scan";
const TG_GROUP_HREF = "https://t.me/autocat_sol_ai_bot?startgroup=true";
const TG_CTA_MARK = "<!-- ======================= TELEGRAM BOT CTA ======================= -->";
function tgCta(sym) {
  const what = sym ? "The same " + esc(sym) + " scan" : "The same scan";
  return `    ${TG_CTA_MARK}
    <section class="tg-cta" aria-label="Scan in the Telegram bot">
      <p><b>🤖 ${what} in Telegram.</b> Paste any Solana address into the bot and it prints the same market panel and RugCheck summary in about three seconds — free, no wallet, no sign-up.</p>
      <div class="tg-cta-btns">
        <a class="btn primary" data-tgbot href="${TG_CTA_HREF}" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="btn ghost" data-tgbot href="${TG_GROUP_HREF}" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the Telegram bot CTA above the fold (2026-12-17) ----------------
   The bottom block only reached a reader who scrolled through the whole
   page. This one sits right under the intro paragraph, before the live
   market panel, so the bot is one tap from the first screen on a phone.
   Same link and same ?start=web_scan tag as the bottom block (never a tag
   that starts with scan_/check_/rug_/s_/ca_, which the bot reads as a token
   deep link); data-tgbot is the site's existing click marker. It is its
   own block with its own marker so a rebuild updates it in place and the
   ten hand-written pages get it too, without touching the bottom block. */
const TG_TOP_HREF = "https://t.me/autocat_sol_ai_bot?start=web_scan";
const TG_TOP_MARK = "<!-- ======================= TELEGRAM TOP CTA ======================= -->";
function tgTop(sym) {
  const what = sym ? "the same " + esc(sym) + " scan" : "the same scan";
  return `    ${TG_TOP_MARK}
    <div class="tg-top" role="group" aria-label="Scan in Telegram">
      <p><b>🤖 Scan in Telegram — free bot</b> Paste any Solana address and it prints ${what} in about three seconds: live market panel and RugCheck summary. No wallet, no sign-up.</p>
      <a class="btn" data-tgbot href="${TG_TOP_HREF}" target="_blank" rel="noopener noreferrer">Scan in Telegram ↗</a>
    </div>`;
}

/* ---------------- the three-scan block (shared by all pages) ----------------
   Playbook #286: a short "Related Solana Token Scans" row above the full
   list, so every token page offers three contextual next reads instead of
   only the 71-link index. Deterministic: the picks rotate with the token's
   position in ALL, so no two neighbouring pages point at the same three and
   a rebuild reproduces the same links byte for byte. */
function relatedPicks(t) {
  const idx = ALL.indexOf(t);
  const pool = ALL.filter(x => x.slug !== t.slug);
  const same = pool.filter(x => x.cat === t.cat);
  const src = same.length >= 3 ? same : pool;
  return [0, 1, 2].map(n => src[(idx * 3 + n) % src.length]);
}
function relatedThree(t) {
  const picks = relatedPicks(t);
  return `    <!-- ======================= RELATED SCANS (3) ======================= -->
    <section class="related3" aria-label="Related Solana token scans">
      <h2>Related Solana Token Scans</h2>
      <p class="fine">Three more tokens in the same part of the market, each with its own live page: price, tape, pool depth and a RugCheck risk summary from free public data.</p>
      <ul class="scan-links">
${picks.map(x => `        <li><a href="${x.slug}.html"><b>${esc(x.sym)}</b><span>${esc(x.name)}</span></a></li>`).join("\n")}
      </ul>
    </section>`;
}

/* ---------------- read next: guides + comparisons (playbook #176-200) --------------
   The popular token pages had no link into the /guides/ or /compare/ cluster,
   and those clusters only pointed at the /scan/ hub, so a visitor who landed
   on one token page had nowhere to go but the next ticker. Every page now
   offers two guides and two comparisons chosen by its category, rotating
   with its position in ALL so two neighbouring pages do not carry the same
   four links. Deterministic: a rebuild reproduces every line byte for byte. */
const READS = {
  meme: {
    guides: [
      ["how-to-check-solana-token-honeypot", "Honeypot check", "Can a sell go through at all? The four mechanisms, in the order they show up."],
      ["how-to-spot-solana-bundler", "Bundler check", "Six on-chain signals that say one buyer took the first slots."],
      ["read-solana-token-holder-distribution", "Holder distribution", "What a top-holder table does tell you, and what it cannot."],
      ["how-to-spot-fake-solana-contract-address", "Fake address check", "The ticker is a label; the mint is the identity."]
    ],
    compares: [
      ["best-free-solana-rug-checker", "Best free rug checker", "What the free checks cover, and where they stop."],
      ["rugcheck-vs-autocat", "RugCheck vs AutoCat", "Two free reads of the same mint, side by side."],
      ["dexscreener-tools-alternative", "DexScreener alternative", "The chart, the tape and the checks on one page."],
      ["autocat-vs-bubblemaps", "AutoCat vs Bubblemaps", "Cluster maps, free and paid, on the same token."]
    ]
  },
  ai: {
    guides: [
      ["solana-sniper-bot-detection", "Sniper bot detection", "Launch-slot buys and what they say about the first hour."],
      ["read-solana-token-holder-distribution", "Holder distribution", "Top holders, linked wallets and the float you can actually buy."],
      ["market-cap-vs-fdv-dilution-trap", "Market cap vs FDV", "The dilution that a headline market cap hides."],
      ["solana-whale-wallet-tracking-free", "Whale tracking for free", "Following large wallets without a paid feed."]
    ],
    compares: [
      ["dexscreener-tools-alternative", "DexScreener alternative", "The chart, the tape and the checks on one page."],
      ["birdeye-free-alternative", "Birdeye alternative", "What the free read covers without a plan."],
      ["best-free-solana-rug-checker", "Best free rug checker", "What the free checks cover, and where they stop."],
      ["autocat-vs-dexscreener", "AutoCat vs DexScreener", "A chart beside a scan, on the same mint."]
    ]
  },
  defi: {
    guides: [
      ["solana-lp-burn-vs-lock-check", "LP burned or locked", "How to read the liquidity a pool actually holds."],
      ["calculate-amm-slippage-before-selling", "AMM slippage", "The number to work out before you sell into a pool."],
      ["token-2022-freeze-authority-risks", "Freeze authority", "What a freeze switch can still do to a balance."],
      ["solana-priority-fee-and-jito-tip", "Priority fees", "What a transaction actually costs to land."]
    ],
    compares: [
      ["raydium-vs-jupiter-vs-orca", "Raydium vs Jupiter vs Orca", "Three routes to the same pool, side by side."],
      ["best-free-solana-rug-checker", "Best free rug checker", "What the free checks cover, and where they stop."],
      ["autocat-vs-dexscreener", "AutoCat vs DexScreener", "A chart beside a scan, on the same mint."],
      ["birdeye-free-alternative", "Birdeye alternative", "What the free read covers without a plan."]
    ]
  }
};
READS.desci = READS.defi;

function readNext(t) {
  const set = READS[t.cat] || READS.defi;
  const idx = ALL.indexOf(t);
  const g = [0, 1].map(n => set.guides[(idx + n) % set.guides.length]);
  const c = [0, 1].map(n => set.compares[(idx + 1 + n) % set.compares.length]);
  const item = x => `        <li><a href="${x[2]}"><b>${esc(x[1])}</b><span>${esc(x[3])}</span></a></li>`;
  return `    <!-- ======================= READ NEXT: GUIDES & COMPARISONS ======================= -->
    <section class="related3 readnext" aria-label="Guides and comparisons for this scan">
      <h2>Read next: guides and comparisons</h2>
      <p class="fine">Two free guides and two tool comparisons that go with this page. All four are static reads from public data — no sign-up, no connection.</p>
      <ul class="scan-links">
${g.map(x => item([x[0], x[1], "/guides/" + x[0] + ".html", x[2]])).join("\n")}
${c.map(x => item([x[0], x[1], "/compare/" + x[0] + ".html", x[2]])).join("\n")}
      </ul>
      <p class="fine">The <a href="/guides/">guide library</a> and the <a href="/compare/">comparison hub</a> hold every read, and the <a href="/glossary/">glossary</a> defines the terms used above.</p>
    </section>`;
}

/* ---------------- the related-scan block (shared by all pages) ---------------- */
function related(t) {
  let out = `    <!-- ======================= RELATED SCANS ======================= -->
    <section class="related" aria-label="Solana token scans">
      <h2>All ${ALL.length} Solana token scans</h2>
      <p class="fine">The same live panel and risk table, one page per token. Every address on this list is the token's canonical Solana mint, checked against DexScreener and RugCheck — the date of that check is printed under each page's name.</p>
`;
  CATS_ALL.forEach(c => {
    const group = ALL.filter(x => x.cat === c[0]);
    if (!group.length) return;
    out += `      <h3 class="rel-group">${esc(c[1])}</h3>
      <ul class="scan-links">
`;
    group.forEach(x => {
      const cur = x.slug === t.slug ? ' aria-current="page"' : "";
      out += `        <li><a href="${x.slug}.html"${cur}><b>${esc(x.sym)}</b><span>${esc(x.name)}</span></a></li>
`;
    });
    out += `      </ul>
`;
  });
  out += `      <p><a class="lg-back" href="/scan/">All ${ALL.length} scans, side by side →</a></p>
    </section>`;
  return out;
}

/* ---------------- share this scan (playbook #276-300) ----------------
   One X intent and one copy button under the live panel. The intent text is
   built here, so it works with no JavaScript at all; scan.js refreshes it
   with the live price when the feeds answer. Nothing about the token is
   claimed beyond what the panels above print. */
function shareTextFor(t) {
  return t.sym + " — free rug check, whale map & sniper read on AutoCat @autocat_ai\n" +
    "https://autocatsol.com/scan/" + t.slug + ".html";
}
function shareBlock(t) {
  var text = shareTextFor(t);
  var href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text);
  return `    <!-- ======================= SHARE THIS SCAN ======================= -->
    <div class="scan-share" role="group" aria-label="Share this scan">
      <p class="ss-k"><span class="dot" aria-hidden="true"></span>Share this scan</p>
      <div class="ss-row">
        <a class="ss-btn ss-x" data-share-x href="${esc(href)}" target="_blank" rel="noopener noreferrer">Share Scan on X</a>
        <button class="ss-btn ss-copy" type="button" data-copy-link data-copy-text="${esc(text).replace(/\n/g, "&#10;")}"><span class="ss-ico" aria-hidden="true">🔗</span> Copy Link</button>
      </div>
      <p class="ss-note" data-copy-note role="status" aria-live="polite">One summary and the link, ready to paste into X, Telegram or Discord.</p>
    </div>`;
}

/* ---------------- one token page ---------------- */
function page(t) {
  const scanHref = "/?ca=" + t.mint;
  return `${head(t)}
<body data-symbol="${esc(t.sym)}" data-name="${esc(t.name)}" data-mint="${t.mint}">

<header class="lg-head">
  <div class="wrap">
    <a class="lg-brand" href="/">AutoCat<span>$AUTOCAT</span></a>
    <nav aria-label="Site">
      <a href="/">Terminal</a>
      <a href="/easy/">Easy tools</a>
      <a href="/scan/" aria-current="true">Token scans</a>
      <a href="/guides/">Guides</a>
      <a href="/privacy.html">Privacy</a>
    </nav>
  </div>
</header>

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><a href="/scan/">Token scans</a><span class="sep">/</span><span>${esc(t.sym)}</span>
    </nav>

    <p class="lg-eyebrow">Solana token scan · free public data</p>
    <h1>${h1For(t)}</h1>
    <p class="lg-meta">Contract <code>${t.mint}</code> · verified against DexScreener and RugCheck on ${t.verified || "8 December 2026"} · <span data-updated>loading live numbers…</span></p>
    <p class="lg-lede">${t.lede}</p>

${tgTop(t.sym)}

    <!-- ======================= LIVE MARKET PANEL ======================= -->
    <section class="live" aria-label="${esc(t.sym)} live market panel">
      <div class="live-head">
        <h2>${esc(t.sym)} live market panel</h2>
        <span class="upd">DexScreener · RugCheck · refreshes every minute</span>
        <button type="button" data-retry>Refresh now</button>
      </div>
      <div class="stat-grid">
        <div class="stat"><span>Price</span><b data-price>—</b><em data-price-note>reading DexScreener…</em></div>
        <div class="stat"><span>24h change</span><b data-chg24>—</b><em data-chg-note>—</em></div>
        <div class="stat"><span>24h volume</span><b data-vol>—</b><em data-vol-note>—</em></div>
        <div class="stat"><span>Liquidity</span><b data-liq>—</b><em data-liq-note>deepest pool</em></div>
        <div class="stat"><span>Market cap</span><b data-cap>—</b><em data-cap-note>—</em></div>
        <div class="stat"><span>24h trades</span><b data-tape>—</b><em data-tape-note>buys / sells</em></div>
      </div>
      <p class="live-msg" data-live-msg role="status">Reading free public feeds…</p>
      <div class="cta-row">
        <a class="btn primary" href="${scanHref}">Open the ${esc(t.sym)} terminal scan →</a>
        <a class="btn" href="/#whale-cluster">Open the whale cluster map →</a>
        <a class="btn ghost" href="/#devExitPanel">Early sniper &amp; dev exit tracker</a>
        <a class="btn ghost" href="https://dexscreener.com/solana/${t.mint}" target="_blank" rel="noopener noreferrer">DexScreener chart ↗</a>
      </div>
    </section>

${shareBlock(t)}

    <!-- ======================= RISK SUMMARY ======================= -->
    <section class="risk" aria-label="${esc(t.sym)} risk summary">
      <h2>${esc(t.sym)} risk summary</h2>
      <table>
        <tbody>
          <tr><td>RugCheck risk score</td><td><span data-risk-score class="lv wait">reading…</span></td></tr>
          <tr><td>RugCheck flags</td><td data-risk-flags class="fine">reading…</td></tr>
          <tr><td>Mint authority</td><td><span data-mint-auth class="lv wait">reading…</span></td></tr>
          <tr><td>Freeze authority</td><td><span data-freeze-auth class="lv wait">reading…</span></td></tr>
          <tr><td>RugCheck rugged flag</td><td><span data-rugged class="lv wait">reading…</span></td></tr>
          <tr><td>Holders (RugCheck)</td><td data-holders>—</td></tr>
          <tr><td>Insider-linked wallets (RugCheck graph)</td><td data-insiders>—</td></tr>
          <tr><td>Liquidity / market cap</td><td data-risk-liq>—</td></tr>
          <tr><td>24h tape</td><td data-risk-tape>—</td></tr>
        </tbody>
      </table>
      <p class="fine">${t.riskNote}</p>
    </section>

${fastTrade()}

    <!-- ======================= EDITORIAL ======================= -->
    <article class="article">
      <h2>What ${esc(t.name)} (${esc(t.sym)}) is</h2>
      <p>${t.about[0]}</p>
      <p>${t.about[1]}</p>

      <h2>What to watch on ${esc(t.sym)}</h2>
      <ul>
${t.watch.map(w => `        <li><b>${w[0]}.</b> ${w[1]}</li>`).join("\n")}
      </ul>

      <h2>How to read this page</h2>
      <p>The market panel reads the deepest Solana pool DexScreener indexes for this exact mint: price, the 24h, 6h and 1h change, traded volume, pool depth, market cap and the 24h buy/sell split. The risk table reads RugCheck's public report for the same mint: its normalised score, every flag it raises, whether a mint or freeze authority still exists, the holder count, the wallets its transfer graph links, and whether it has ever marked the token as rugged. Both are free public feeds and both are printed with their source.</p>
      <p>Neither panel can tell you who is behind a wallet, why a cluster moved or what happens next. For ${esc(t.sym)} the questions worth taking to the terminal are the ones this page cannot answer: whether the early buyers are still holding, what the creator's own wallet did, and how much of the float sits in wallets that were funded from the same place. Open the scan above and read the panels that print their limits, because the honest answer to “is this safe?” is almost always “here is what public data shows, and here is what it cannot show”.</p>

      <h2>${esc(t.sym)} questions people ask</h2>
${faq(t).map(q => `      <div class="qa"><b>${esc(q.q)}</b><p>${q.html || esc(q.a)}</p></div>`).join("\n")}

      <div class="cta-row">
        <a class="btn primary" href="${scanHref}">Scan ${esc(t.sym)} in the terminal →</a>
        <a class="btn" href="/#whale-cluster">Whale cluster map →</a>
      </div>
    </article>

${readNext(t)}

${relatedThree(t)}

${related(t)}

${tgCta(t.sym)}

    <p class="disclaimer-box"><b>Not financial advice.</b> This page is an educational read of free public data about ${esc(t.name)} (${esc(t.sym)}). It is not a recommendation to buy, sell or hold anything, and it cannot see off-chain agreements, future unlocks or anyone's intent. Crypto assets are extremely volatile and you can lose everything you put in. Verify the contract address <code>${t.mint}</code> yourself before you swap. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>
  </div>
</main>

<footer class="lg-foot">
  <div class="wrap">
    <span>© 2026 AutoCat · Solana · free public data</span>
${ftBrand()}
${ftMore()}
${fastTradeFoot()}
    <nav aria-label="Footer">
      <a href="/">Terminal</a>
      <a href="/scan/">Token scans</a>
      <a href="/guides/">Guides</a>
      <a href="/about.html">About</a>
      <a href="/contact.html">Contact</a>
      <a href="/privacy.html">Privacy</a>
      <a href="/terms.html">Terms</a>
      <a href="/whitepaper.html">Whitepaper</a>
${newsNav()}
    </nav>
  </div>
</footer>

<script src="scan.js" defer></script>
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- the hub ---------------- */
function hub() {
  const url = "https://autocatsol.com/scan/";
  const title = "Popular Solana Token Scans — " + ALL.length + " Live Rug Checks | AutoCat";
  const desc = "Live Solana token scans for " + ALL.length + " tokens — memecoins, AI agents and DeFi — with price, volume, pool depth, a RugCheck summary and a one-tap terminal scan.";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        name: "Popular Solana Token Scans",
        url: url,
        description: "Live Solana token scan pages: whale flow, rug check and sniper analysis for " + ALL.length + " tokens.",
        isPartOf: { "@id": "https://autocatsol.com/#website" },
        inLanguage: "en",
        datePublished: "2026-12-06",
        dateModified: TODAY
      },
      {
        "@type": "ItemList",
        "@id": url + "#list",
        name: "Live Solana token scans",
        numberOfItems: ALL.length,
        itemListElement: ALL.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.sym + " — " + t.name, url: url + t.slug + ".html" }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: "https://autocatsol.com/" },
          { "@type": "ListItem", position: 2, name: "Token scans", item: url }
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://autocatsol.com/#org",
        name: "AutoCat",
        url: "https://autocatsol.com/",
        logo: { "@type": "ImageObject", "@id": "https://autocatsol.com/#logo", url: "https://autocatsol.com/autocat_logo.png" },
        sameAs: ["https://x.com/autocat_ai", "https://t.me/autocat_sol", "https://t.me/autocat_sol_news"]
      }
    ]
  };
  let cards = "";
  CATS_ALL.forEach(c => {
    const group = ALL.filter(x => x.cat === c[0]);
    if (!group.length) return;
    cards += `    <h2 class="hub-group">${esc(c[1])} <span>${group.length}</span></h2>
    <ul class="hub-grid">
`;
    group.forEach(t => {
      cards += `      <li>
        <a class="hub-card" href="${t.slug}.html" data-hub-mint="${t.mint}">
          <span class="hub-top"><b>${esc(t.sym)}</b><em>${esc(t.name)}</em></span>
          <p>${esc(t.blurb)}</p>
          <span class="hub-top" style="margin-top:8px"><span class="px" data-hub-price>—</span><span class="px" data-hub-chg>—</span></span>
          <span class="ca">${t.mint}</span>
        </a>
      </li>
`;
    });
    cards += `    </ul>
`;
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="keywords" content="solana token scanner, solana whale tracker, solana rug check, solana memecoin scan, solana ai agent tokens, solana defi tokens, bonk, wif, popcat, jup, autocat">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="https://autocatsol.com/og/autocat-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${ALL.length} Solana tokens, ${ALL.length} live scan pages: whale flow, rug check and sniper analysis on free public data.">
<meta name="twitter:image" content="https://autocatsol.com/og/autocat-og.png">
<link rel="icon" href="../favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="../favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="../favicon-192.png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="stylesheet" href="../legal.css">
<link rel="stylesheet" href="scan.css">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-1861737372"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-1861737372');
  gtag('config', 'G-HHENTPNWC8');
</script>
<!-- A link copied out of the terminal or a share card can carry the mint in
     its query (?ca=, or ?mint= which is the same thing). The hub is a grid of
     token pages and has no scanner of its own — the terminal does — so a
     valid address is handed straight to /?ca= before a paint is spent on the
     grid, with the hash kept for the deep links the terminal also answers.
     A value that is not a 32-44 character base58 address is left alone: the
     hub still loads and the reader can pick a token, and nothing is echoed
     into the page from the query. A test pins this block by the marker
     "hub ?ca= handoff" — see tests/scan-ca-deeplink.test.js. -->
<script>
/* hub ?ca= handoff */
(function () {
  var q, ca = "";
  try { q = new URLSearchParams(location.search || ""); } catch (e) { return; }
  ca = (q.get("ca") || q.get("mint") || "").trim();
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(ca)) return;
  location.replace("/?ca=" + encodeURIComponent(ca) + (location.hash || ""));
})();
</script>
</head>
<body data-hub="1">

<header class="lg-head">
  <div class="wrap">
    <a class="lg-brand" href="/">AutoCat<span>$AUTOCAT</span></a>
    <nav aria-label="Site">
      <a href="/">Terminal</a>
      <a href="/easy/">Easy tools</a>
      <a href="/scan/" aria-current="page">Token scans</a>
      <a href="/guides/">Guides</a>
      <a href="/privacy.html">Privacy</a>
    </nav>
  </div>
</header>

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><span>Token scans</span>
    </nav>
    <p class="lg-eyebrow">${ALL.length} live scans · free public data</p>
    <h1>Popular Solana token scans</h1>
    <p class="lg-meta">Updated ${longDate(TODAY)} · <span data-hub-updated>prices load in a moment</span></p>
    <p class="lg-lede">${ALL.length} tokens that get asked about most — memecoins, AI agents, DeFi and DePIN — each with its own page: live price and tape from DexScreener, a RugCheck risk summary, and a one-tap jump into the AutoCat terminal scan with the address already filled in. No wallet, no sign-up, nothing to install.</p>

${tgTop()}

    <!-- 🔥 Popular scans today (playbook #86) — the five pages a returning
         visitor is most likely to want, one tap from the top of the hub. -->
    <div class="topscans" aria-label="Popular scans today">
      <span class="topscans-k">🔥 Popular scans today</span>
      <a href="sol.html">SOL <span>Solana</span></a>
      <a href="bonk.html">BONK <span>Bonk</span></a>
      <a href="wif.html">WIF <span>dogwifhat</span></a>
      <a href="pengu.html">PENGU <span>Pudgy Penguins</span></a>
      <a href="usdc.html">USDC <span>USD Coin</span></a>
      <a class="all" href="/">Scan your own CA →</a>
    </div>

${cards}
${fastTrade()}

    <article class="article">
      <h2>What each scan page shows</h2>
      <p>Every page carries the same two panels, so you can compare tokens without learning a new layout. The market panel reads the deepest Solana pool DexScreener indexes for that exact mint: price, 24h change with the 1h and 6h context, traded volume, pool depth, market cap and the 24h buy/sell split. The risk table reads RugCheck's public report for the same mint: its normalised risk score, every flag it raises, whether a mint or freeze authority still exists, the holder count, and the number of wallets its transfer graph links.</p>
      <p>From there each page hands off to the terminal, which adds the parts that need wallet-level work: the bundle X-ray, the early sniper and dev exit tracker, and the whale cluster map. Those panels print their sources and their limits, and so do these.</p>

      <h2>Start with the address, not the ticker</h2>
      <p>Tickers are not unique on Solana. Every page on this list names the canonical mint in its header and in its structured data, and every address here was read back from DexScreener and RugCheck before its page was written — each page prints the date of its own check. If a wallet, a post or a video gives you a different address for any token here, it is a different token — several names on this list have more than one mint in circulation, and one of them has a dozen.</p>

      <h2>What this is not</h2>
      <p>None of these pages is a signal, a rating or a recommendation. RugCheck's score covers token-level hazards such as mint authority, freeze authority and LP locks; it says nothing about whether a token will go up, and a clean score on a memecoin with no product is still a memecoin with no product. Read the panel, then read the chart, then decide for yourself.</p>
    </article>

${tgCta()}

    <p class="disclaimer-box"><b>Not financial advice.</b> Every figure on this site is free public data, printed with its source. Crypto assets are extremely volatile and you can lose everything you put in. Verify each contract address yourself before you swap. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>
  </div>
</main>

<footer class="lg-foot">
  <div class="wrap">
    <span>© 2026 AutoCat · Solana · free public data</span>
${ftBrand()}
${ftMore()}
${fastTradeFoot()}
    <nav aria-label="Footer">
      <a href="/">Terminal</a>
      <a href="/scan/">Token scans</a>
      <a href="/guides/">Guides</a>
      <a href="/about.html">About</a>
      <a href="/contact.html">Contact</a>
      <a href="/privacy.html">Privacy</a>
      <a href="/terms.html">Terms</a>
      <a href="/whitepaper.html">Whitepaper</a>
${newsNav()}
    </nav>
  </div>
</footer>

<script src="scan.js" defer></script>
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- sitemap ---------------- */
/* The twenty-six tools keep the order they were opened to the index in; a page
   added to dev/ afterwards is appended after them, alphabetical, so the count
   in the comment and the rows always match the folder. */
function devBlock() {
  if (!fs.existsSync(DEV)) return "";
  const tools = fs.readdirSync(DEV).filter(f => f.endsWith(".html") && f !== "index.html");
  const rank = f => {
    const i = DEV_ORDER.indexOf(f.replace(/\.html$/, ""));
    return i === -1 ? DEV_ORDER.length : i;
  };
  tools.sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : a > b ? 1 : 0));
  const row = (loc, freq, pri) => `  <url>\n    <loc>${loc.replace(/\.html$/, "")}</loc>\n    <lastmod>${DEV_TODAY}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pri}</priority>\n  </url>`;
  const rows = [row("https://autocatsol.com/dev/", "weekly", "0.8")]
    .concat(tools.map(f => row("https://autocatsol.com/dev/" + f, "monthly", "0.7")));
  return `\n  <!-- /dev/ hub and its ${tools.length} free tools, opened to the index 2026-12-09 -->\n` + rows.join("\n");
}

/* The five answers and their hub. The hub keeps the first row and the higher
   priority; every other page in qa/ follows it, alphabetically. */
function qaBlock() {
  if (!fs.existsSync(QA)) return "";
  const pages = fs.readdirSync(QA).filter(f => f.endsWith(".html")).sort();
  if (!pages.length) return "";
  /* 2026-12-12: each answer now carries its own datePublished, so a page added
     to the folder later gets its own lastmod instead of borrowing the day the
     first hundred were published. A page without the line (none now) falls
     back to QA_TODAY, and the hub takes the newest date in the folder. */
  /* 2026-12-23: datePublished sits at ~3 KB in the JSON-LD, inside a ~1.9 MB
     page that is 4,099 sister links. Read the first 16 KB and fall back to
     the whole file only if the date is not there — the same date, far less
     I/O across 4,101 pages. */
  const headOf = file => {
    const fd = fs.openSync(file, "r");
    try {
      const buf = Buffer.alloc(16384);
      const n = fs.readSync(fd, buf, 0, 16384, 0);
      return buf.toString("utf8", 0, n);
    } finally { fs.closeSync(fd); }
  };
  const dateOf = f => {
    const file = path.join(QA, f);
    let m = headOf(file).match(/"datePublished": "(\d{4}-\d{2}-\d{2})"/);
    if (!m) m = fs.readFileSync(file, "utf8").match(/"datePublished": "(\d{4}-\d{2}-\d{2})"/);
    return m ? m[1] : QA_TODAY;
  };
  const row = (loc, freq, pri, lastmod) => `  <url>\n    <loc>${loc.replace(/\.html$/, "")}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pri}</priority>\n  </url>`;
  const dates = pages.map(dateOf);
  const dateByFile = {};
  pages.forEach((f, i) => { dateByFile[f] = dates[i]; });
  const newest = dates.slice().sort().pop();
  const rows = [];
  if (pages.indexOf("index.html") !== -1) rows.push(row("https://autocatsol.com/qa/", "monthly", "0.8", newest));
  pages.filter(f => f !== "index.html").forEach(f => rows.push(row("https://autocatsol.com/qa/" + f, "monthly", "0.7", dateByFile[f])));
  return `\n  <!-- /qa/ hub and its ${pages.length - 1} long-tail answers, opened to the index ${QA_TODAY}, extended ${newest} -->\n` + rows.join("\n");
}

/* The cheat sheets and their hub. The hub keeps the first row and the
   higher priority; every other page in cheatsheets/ follows it, alphabetically. */
function cheatsheetsBlock() {
  if (!fs.existsSync(SHEETS)) return "";
  const pages = fs.readdirSync(SHEETS).filter(f => f.endsWith(".html")).sort();
  if (!pages.length) return "";
  const row = (loc, freq, pri) => `  <url>\n    <loc>${loc.replace(/\.html$/, "")}</loc>\n    <lastmod>${SHEETS_TODAY}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pri}</priority>\n  </url>`;
  const rows = [];
  if (pages.indexOf("index.html") !== -1) rows.push(row("https://autocatsol.com/cheatsheets/", "monthly", "0.8"));
  pages.filter(f => f !== "index.html").forEach(f => rows.push(row("https://autocatsol.com/cheatsheets/" + f, "monthly", "0.7")));
  return `\n  <!-- /cheatsheets/ hub and its ${pages.length - 1} developer cheat sheets, opened to the index ${SHEETS_TODAY} -->\n` + rows.join("\n");
}

/* The developer-only page that /dev/ now points at. Like dev/, the folder is
   read at build time: the index is the hub URL and any other page is listed
   beside it, so a page added there later is picked up without an edit. */function devToolsBlock() {
  if (!fs.existsSync(DEV_TOOLS)) return "";
  const pages = fs.readdirSync(DEV_TOOLS).filter(f => f.endsWith(".html")).sort();
  const row = (loc, freq, pri) => `  <url>\n    <loc>${loc.replace(/\.html$/, "")}</loc>\n    <lastmod>${DEV_TOOLS_TODAY}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pri}</priority>\n  </url>`;
  const rows = pages.map(f => row("https://autocatsol.com/dev-tools/" + (f === "index.html" ? "" : f),
    "monthly", f === "index.html" ? "0.8" : "0.6"));
  return `\n  <!-- /dev-tools/ developer-only hub, opened to the index 2026-12-09 -->\n` + rows.join("\n");
}

/* The no-upload alternative pages and their hub, opened to the index
   2026-12-12 and written by tools/build-alternatives-pages.js. The data file
   is required rather than the folder read, because each row reports the
   cluster's own MODIFIED date. Printed before devToolsBlock() so /dev-tools/
   keeps its place as the last row, which tests/dev-tools-page.test.js pins. */
function alternativesBlock() {
  const ALT = path.join(ROOT, "alternatives");
  if (!fs.existsSync(ALT)) return "";
  let data;
  try { data = require("./alternatives-pages.data.js"); } catch (e) { return ""; }
  const day = data.MODIFIED || data.TODAY;
  const row = (loc, pri) => `  <url>\n    <loc>${loc.replace(/\.html$/, "")}</loc>\n    <lastmod>${day}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${pri}</priority>\n  </url>`;
  const rows = [row("https://autocatsol.com/alternatives/", "0.9")]
    .concat(data.PAGES.map(p => row("https://autocatsol.com/alternatives/" + p.slug + ".html", "0.8")));
  return `\n  <!-- /alternatives/ hub and its ${data.PAGES.length} no-upload alternatives, opened to the index ${day} -->\n` + rows.join("\n");
}

/* ---------------- lastmod: the date the file itself last changed ----------------
   Until 2026-12-17 every row's <lastmod> was the date its cluster was built:
   TODAY for the scans, a MODIFIED constant for each of the other clusters. That
   told a crawler when the builder ran, not when the page changed — 660 of the
   1,000 rows still read 12-10 to 12-12 while their pages had been edited since.
   From today a row carries the date of the file it points at, taken from the
   repository's own history (git log -1 --format=%cs -- <file>), which is what
   Google asks for: the last time the document itself changed.

   The dates are read in one pass, not one `git log` per row: the log is newest
   first, so the first time a path appears is its last commit. Files the
   repository does not track (a fresh checkout with no history, or a file added
   but never committed) keep the cluster date they were given above, and the
   run says how many kept it. A <loc> is never touched here — only the date
   under it — so the 1,000 URLs stay exactly as they were. */
let gitDates = null;
function gitDatesByPath() {
  if (gitDates) return gitDates;
  gitDates = new Map();
  let log = "";
  try {
    log = execFileSync("git", ["log", "--pretty=format:C%cs", "--name-only", "--no-renames"],
      { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  } catch (e) {
    console.log("  ! git history unavailable — sitemap lastmod keeps the cluster dates");
    return gitDates;
  }
  let day = null;
  for (const line of log.split("\n")) {
    if (/^C\d{4}-\d{2}-\d{2}$/.test(line)) { day = line.slice(1); continue; }
    const p = line.trim();
    if (p && day && !gitDates.has(p)) gitDates.set(p, day);
  }
  return gitDates;
}

/* the file a <loc> opens, under the same rules the audit uses: "/" is
   index.html, a trailing slash is a directory index, and /x is x.html unless
   only x/index.html exists. */
function fileForLoc(loc) {
  const p = loc.replace(/^https:\/\/autocatsol\.com/, "");
  if (p === "" || p === "/") return "index.html";
  if (p.endsWith("/")) return p.slice(1) + "index.html";
  const q = p.slice(1);
  for (const cand of [q + ".html", q + "/index.html", q]) {
    if (fs.existsSync(path.join(ROOT, cand))) return cand;
  }
  return null;
}

function withGitLastmod(xml) {
  const dates = gitDatesByPath();
  if (!dates.size) return xml;
  let dated = 0, kept = 0;
  const out = xml.replace(
    /(<loc>)([^<]+)(<\/loc>\s*<lastmod>)([^<]*)(<\/lastmod>)/g,
    function (m, open, loc, mid, old, close) {
      const file = fileForLoc(loc);
      const day = file && dates.get(file);
      if (!day) { kept++; return m; }
      dated++;
      return open + loc + mid + day + close;
    }
  );
  console.log("  sitemap lastmod: " + dated + " rows dated from git, " + kept + " kept their cluster date");
  return out;
}

/* ---------------- sitemap hreflang alternates (2026-12-18, 1218r) ----------
   132 pages declare an hreflang cluster in their <head> (the 13 language
   roots, the 13 guide hubs, the 104 guide pages with a cluster, and the two
   Hindi developer pages); sitemap.xml had none. The map is built from the
   same guides-intl.data.js the pages use, keyed by the <loc> the sitemap
   prints (no .html), and the pass adds one <xhtml:link> row per cluster
   member after <lastmod> — withGitLastmod's regex only touches loc/lastmod,
   so the two passes do not interfere. */
const INTL_HREFLANG = { ko: "ko-KR", ja: "ja-JP", zh: "zh-Hans", fr: "fr", es: "es", de: "de",
  pt: "pt-BR", vi: "vi", tr: "tr", id: "id", hi: "hi", tl: "tl" };
function sitemapAlternates() {
  const S = "https://autocatsol.com";
  const map = new Map();
  const add = (urls, alts) => urls.forEach(u => map.set(u, alts));
  /* 1. the roots: / and /xx/ */
  const rootAlts = [
    { hreflang: "en", href: S + "/" },
    ...INTL_DATA.LANGS.map(l => ({ hreflang: INTL_HREFLANG[l], href: S + "/" + l + "/" })),
    { hreflang: "x-default", href: S + "/" }
  ];
  add([S + "/", ...INTL_DATA.LANGS.map(l => S + "/" + l + "/")], rootAlts);
  /* 2. the guide hubs: /guides/ and /xx/guides/ */
  const hubLangs = (INTL_DATA.HUBS || []).map(h => h.lang);
  const hubAlts = [
    { hreflang: "en", href: S + "/guides/" },
    ...hubLangs.map(l => ({ hreflang: INTL_HREFLANG[l], href: S + "/" + l + "/guides/" })),
    { hreflang: "x-default", href: S + "/guides/" }
  ];
  add([S + "/guides/", ...hubLangs.map(l => S + "/" + l + "/guides/")], hubAlts);
  /* 3. the guide topics: one cluster per slug, with TOPIC_EN's English twin;
     the six Korean-only guides name themselves as x-default (1218r). */
  const bySlug = new Map();
  INTL_DATA.GUIDES_INTL.forEach(g => {
    if (!bySlug.has(g.slug)) bySlug.set(g.slug, []);
    bySlug.get(g.slug).push(g);
  });
  for (const [slug, group] of bySlug) {
    const enPath = INTL_DATA.TOPIC_EN[slug];
    const enUrl = enPath ? S + enPath.replace(/\.html$/, "") : null;
    const localAlts = group.map(g => ({ hreflang: INTL_HREFLANG[g.lang], href: S + "/" + g.lang + "/guides/" + slug }));
    const alts = enUrl
      ? [{ hreflang: "en", href: enUrl }, ...localAlts, { hreflang: "x-default", href: enUrl }]
      : [...localAlts, { hreflang: "x-default", href: localAlts[0].href }];
    const urls = localAlts.map(a => a.href);
    if (enUrl) urls.push(enUrl);
    add(urls, alts);
  }
  /* 4. /dev/ and /hi/dev/ */
  add([S + "/dev/", S + "/hi/dev/"], [
    { hreflang: "en", href: S + "/dev/" },
    { hreflang: "hi", href: S + "/hi/dev/" },
    { hreflang: "x-default", href: S + "/dev/" }
  ]);
  return map;
}
function withSitemapAlternates(xml) {
  const map = sitemapAlternates();
  let n = 0;
  /* The xhtml:link rows go at the end of <url>, after <priority>, so the
     loc-lastmod-changefreq-priority block the hub tests read stays intact. */
  const out = xml.replace(/  <url>\n    <loc>([^<]+)<\/loc>[\s\S]*?  <\/url>/g,
    function (block, loc) {
      const alts = map.get(loc);
      if (!alts) return block;
      n++;
      const links = alts.map(a => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join("\n");
      return block.replace("  </url>", links + "\n  </url>");
    });
  console.log("  sitemap hreflang: " + n + " urls carry xhtml:link alternates");
  return out;
}

function sitemap() {
  const rows = [];
  rows.push(["https://autocatsol.com/", TODAY, "daily", "1.0"]);
  /* /ai.html is the AI-research landing the Product Hunt launch points at, and
     it was the one indexable page with no row here: index,follow, its own
     canonical and 448 inbound links, so only sitemap discovery was missing
     (2026-12-16). It is hand-written with no builder of its own, so its row
     lives here and a scan rebuild never drops it. */
  rows.push(["https://autocatsol.com/ai.html", "2026-12-16", "weekly", "0.8"]);
  rows.push(["https://autocatsol.com/scan/", TODAY, "daily", "0.9"]);
  ALL.forEach(t => rows.push(["https://autocatsol.com/scan/" + t.slug + ".html", TODAY, "daily", "0.8"]));
  /* the /compare/ cluster is written by tools/build-compare-pages.js; keep its
     URLs here too, so rebuilding the scan cluster never drops them. */
  rows.push(["https://autocatsol.com/compare/", COMPARE.MODIFIED || COMPARE.TODAY, "monthly", "0.9"]);
  COMPARE.PAGES.forEach(p => rows.push(["https://autocatsol.com/compare/" + p.slug + ".html", COMPARE.MODIFIED || COMPARE.TODAY, "monthly", "0.8"]));
  /* The old research-library page at /guides (guides.html) is kept for its
     inbound links but is no longer a second hub: its canonical names
     https://autocatsol.com/guides/ (2026-12-17), so it is not listed here —
     /guides/ is the one sitemap row for the guides cluster. */
  /* the /guides/ cluster is written by tools/build-guides-pages.js; keep its
     URLs here too, so rebuilding the scan cluster never drops them. */
  rows.push(["https://autocatsol.com/guides/", GUIDES_DATA.MODIFIED || GUIDES_DATA.TODAY, "monthly", "0.9"]);
  GUIDES_DATA.GUIDES.forEach(g => rows.push(["https://autocatsol.com/guides/" + g.slug + ".html", GUIDES_DATA.MODIFIED || GUIDES_DATA.TODAY, "monthly", "0.8"]));
  /* the /glossary/ cluster is written by tools/build-glossary-pages.js; keep
     its URLs here too, so a scan rebuild never drops them. */
  rows.push(["https://autocatsol.com/glossary/", GLOSSARY_DATA.MODIFIED || GLOSSARY_DATA.TODAY, "monthly", "0.9"]);
  GLOSSARY_DATA.TERMS.forEach(g => rows.push(["https://autocatsol.com/glossary/" + g.slug + ".html", GLOSSARY_DATA.MODIFIED || GLOSSARY_DATA.TODAY, "monthly", "0.7"]));
  /* the localized guides are written by tools/build-guides-intl.js; keep their
     URLs here too, so a scan rebuild never drops /ko/ /ja/ /zh/ /fr/ /es/ /de/. */
  INTL_DATA.GUIDES_INTL.forEach(g => rows.push(["https://autocatsol.com/" + g.lang + "/guides/" + g.slug + ".html", g.modified || g.date || INTL_DATA.TODAY, "monthly", "0.8"]));
  /* a localized hub page (/hi/guides/) is the door to its guide cluster, so
     its row sits right after that language's guides. INTL_DATA.HUBS lists
     the languages whose hub exists; the hub itself is hand-written. */
  (INTL_DATA.HUBS || []).forEach(h => rows.push(["https://autocatsol.com/" + h.lang + "/guides/", h.today, "monthly", "0.9"]));
  /* The twelve language roots (/ko/ … /tl/) are the landing page of each
     language cluster, written by tools/build-lang-roots.js. They were
     noindex,follow doors until 2026-12-18 and absent from the sitemap; now
     every language has its own /xx/guides/ hub and the root is index,follow,
     so it is listed here (canonical to itself, one row each, no duplicates). */
  INTL_DATA.LANGS.forEach(l => rows.push(["https://autocatsol.com/" + l + "/", "2026-12-18", "monthly", "0.7"]));
  /* The Hindi developer hub (/hi/dev/) is hand-written like the Hindi guide
     hub: one page that introduces the 26 /dev/ tools, the 18 cheat sheets and
     the 25 /qa/ answers in Hindi, opened 2026-12-10 for the Meta-India
     audience. No builder writes it, so its row lives here and a scan rebuild
     never drops it. */
  rows.push(["https://autocatsol.com/hi/dev/", "2026-12-10", "monthly", "0.8"]);
  /* the error dictionary is written by tools/build-errors-pages.js; keep its
     URLs here too, so a scan rebuild never drops /errors/. */
  rows.push(["https://autocatsol.com/errors/", ERRORS_DATA.MODIFIED || ERRORS_DATA.TODAY, "monthly", "0.9"]);
  ERRORS_DATA.ERRORS.forEach(g => rows.push(["https://autocatsol.com/errors/" + g.slug + ".html", ERRORS_DATA.MODIFIED || ERRORS_DATA.TODAY, "monthly", "0.7"]));
  /* the /badge/ generator is written by tools/build-badge-page.js; keep its
     URL here too, so a scan rebuild never drops it. */
  rows.push(["https://autocatsol.com/badge/", BADGE_MODIFIED, "monthly", "0.6"]);
  /* the 1-click bookmarklet page is written by tools/build-bookmarklet-page.js;
     keep its URL here too, so a scan rebuild never drops it. */
  rows.push(["https://autocatsol.com/bookmarklet.html", BOOKMARKLET_TODAY, "monthly", "0.6"]);
  /* the /cli.html landing is hand-written like the trust pages; keep its URL
     here too, so a scan rebuild never drops it. */
  rows.push(["https://autocatsol.com/cli.html", "2026-12-08", "monthly", "0.6"]);
  /* Five landing pages came out of noindex on 2026-12-10 (playbook 251): an
     outside article that names its canonical as one of these pages was
     handing its ranking to a page Google could not index. They are real
     pages with their own copy, so they are listed here from now on. */
  rows.push(["https://autocatsol.com/action.html", "2026-12-10", "monthly", "0.6"]);
  rows.push(["https://autocatsol.com/mcp.html", "2026-12-10", "monthly", "0.7"]);
  rows.push(["https://autocatsol.com/bot.html", "2026-12-10", "monthly", "0.6"]);
  rows.push(["https://autocatsol.com/embed.html", "2026-12-10", "monthly", "0.5"]);
  rows.push(["https://autocatsol.com/reports/2026-w50.html", "2026-12-10", "monthly", "0.7"]);
  /* The weekly report's own hub and its methodology page followed on the same
     day (playbook 202): the report is index,follow and the two pages that
     explain it were the only doors a reader arriving from search could not
     get indexed. Both are hand-written with no builder of their own, so their
     rows live here too and a scan rebuild never drops them. The holder
     announcement stays noindex,follow and out of the sitemap — it is a
     planned feature, not a page to search for. */
  rows.push(["https://autocatsol.com/reports/", "2026-12-10", "monthly", "0.7"]);
  rows.push(["https://autocatsol.com/reports/methodology.html", "2026-12-10", "monthly", "0.6"]);
  /* /easy/ is the beginner hub (playbook 504, 2026-12-10): twelve everyday
     tools in plain words, English and Korean on one page. It is hand-written
     like the trust pages, so its row lives here and a scan rebuild never drops
     it. Printed with the rows, before the cluster blocks, so /dev-tools/ keeps
     its place as the last row (tests/dev-tools-page.test.js pins that). */
  rows.push(["https://autocatsol.com/easy/", "2026-12-10", "weekly", "0.8"]);
  rows.push(["https://autocatsol.com/whitepaper.html", "2026-12-05", "weekly", "0.7"]);
  /* the two trust pages have no builder of their own (they are hand-written),
     so their rows live here as well: a scan rebuild used to drop /about.html
     and /contact.html from the sitemap. */
  rows.push(["https://autocatsol.com/about.html", "2026-12-11", "monthly", "0.5"]);
  rows.push(["https://autocatsol.com/contact.html", "2026-12-11", "monthly", "0.4"]);
  rows.push(["https://autocatsol.com/privacy.html", "2026-12-06", "yearly", "0.4"]);
  rows.push(["https://autocatsol.com/terms.html", "2026-12-06", "yearly", "0.4"]);
  /* the Chrome Web Store privacy policy for the extension (2026-12-12): a
     hand-written static page under /ext/, needed as the policy URL in the
     store listing. It runs no analytics and no ads, which is why it is also
     on the ga4-tag CLEAN list and the affiliate-coverage exceptions. */
  rows.push(["https://autocatsol.com/ext/privacy.html", "2026-12-12", "yearly", "0.4"]);
  return withGitLastmod(withSitemapAlternates(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${rows.map(r => `  <url>
    <loc>${r[0].replace(/\.html$/, "")}</loc>
    <lastmod>${r[1]}</lastmod>
    <changefreq>${r[2]}</changefreq>
    <priority>${r[3]}</priority>
  </url>`).join("\n")}${cheatsheetsBlock()}${qaBlock()}${devBlock()}${alternativesBlock()}${devToolsBlock()}
</urlset>
`));
}

/* ---------------- index.html footer rows ----------------
   The ten popular scans stay open; the other 279 sit behind one closed
   <details> (2026-12-11). The generator prints the fold, not only the rows,
   because a rebuild that wrote the two rows flat again would unroll nine
   screens of pills at the bottom of a 1 MB home page and undo the commit that
   put them behind a summary. The two numbers in the summary come from ALL —
   the row above and the folded row together — so adding a token moves them
   to 290 and 280 on the next rebuild instead of leaving a stale 289. */
function footScans() {
  const popular = ALL.filter(t => ORIGINAL.some(o => o.slug === t.slug));
  const rest = ALL.filter(t => !ORIGINAL.some(o => o.slug === t.slug));
  const chips = (list, pad) => list.map(t => `${pad}<a href="scan/${t.slug}.html">${esc(t.sym)}</a>`).join("\n");
  return `    <div class="foot-scans" aria-label="Popular Solana token scans">
      <span class="fb-label">Popular Solana Token Scans</span>
${chips(popular, "      ")}
      <a class="all" href="scan/">All ${ALL.length} scans →</a>
    </div>

    <details class="seo-scans-collapse">
      <summary>
        <span class="ssc-caret" aria-hidden="true">▸</span>
        <span class="ssc-ttl">Show all ${ALL.length} token scans</span>
        <span class="ssc-sub">${rest.length} AI, DeFi &amp; memecoin links</span>
      </summary>
      <div class="foot-scans" aria-label="More Solana token scans">
        <span class="fb-label">AI, DeFi &amp; more scans</span>
${chips(rest, "        ")}
      </div>
    </details>`;
}

/* ---------------- guides.html toc ---------------- */
function guidesToc() {
  /* legal.css renders .toc as one wrapping flex row, so the chips go in flat,
     grouped only by order: memes, then AI agents, then DeFi, then research. */
  return ALL.map(t => `        <a href="scan/${t.slug}.html">${esc(t.sym)}</a>`).join("\n") + "\n";
}

/* Every link this builder writes is the canonical one (2026-12-18): the
   rule lives in tools/canonical-hrefs.js, and the deploy folder is checked by
   tools/normalize-canonical-links.js --check (tests/canonical-links.test.js).
   What it does here: /qa/x.html -> /qa/x, /dev/index.html -> /dev/, and
   /guides.html -> /guides/, because Cloudflare Pages answers the .html form
   with a 308 and the sitemap has never carried the extension. Was hub-only
   until 2026-12-18, when the audit counted 154,595 .html links on 1,014 of
   1,023 pages. */

/* ---------------- write ---------------- */
function writeIfChanged(file, content) {
  const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  if (old === content) { console.log("  = " + path.relative(ROOT, file)); return; }
  if (CHECK_ONLY) { console.log("  ~ " + path.relative(ROOT, file) + " would change"); return; }
  writeCanonical(file, content);
  console.log("  + " + path.relative(ROOT, file));
}

if (CHECK_ONLY) process.exit(0);

NEW.forEach(t => writeIfChanged(path.join(SCAN, t.slug + ".html"), canonicalHrefs(page(t))));

/* ---------------- head sync: one title rule, every page ----------------
   page() writes the head of the generated pages, but ten pages in this
   cluster were written by hand and three more (SOL, JUP, RAY) had their head
   edited after the fact, so a change to titleFor/descFor used to reach only
   the generated ones and leave the most-searched tickers on the old line.
   This pass rewrites the fields the head rule owns — <title>, the three
   descriptions, the two share titles, the h1, the build stamp, and the names
   and dates inside the JSON-LD graph — on any page whose copy is not what
   the rule now returns. Everything else on the page is left as it is: the
   article, the panels, the address and the check date stay put. It is a
   no-op on a page already in line, so a second rebuild writes nothing. */
function syncHead(t) {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  const title = titleFor(t), desc = descFor(t), h1 = h1For(t), app = appNameFor(t);
  let html = fs.readFileSync(file, "utf8");
  const before = html;
  const put = (re, next) => { html = html.replace(re, function () { return next; }); };
  if (html.indexOf("<title>" + title + "</title>") === -1) put(/<title>[\s\S]*?<\/title>/, "<title>" + title + "</title>");
  if (html.indexOf('<meta property="og:title" content="' + title + '">') === -1)
    put(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + title + '">');
  if (html.indexOf('<meta name="twitter:title" content="' + title + '">') === -1)
    put(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + title + '">');
  if (html.indexOf('<meta name="description" content="' + desc + '">') === -1)
    put(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + desc + '">');
  if (html.indexOf('<meta property="og:description" content="' + desc + '">') === -1)
    put(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + desc + '">');
  if (html.indexOf('<meta name="twitter:description" content="' + desc + '">') === -1)
    put(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + desc + '">');
  if (html.indexOf('<meta name="autocat-build" content="' + BUILD + '">') === -1)
    put(/<meta name="autocat-build" content="[^"]*">/, '<meta name="autocat-build" content="' + BUILD + '">');
  if (html.indexOf('<meta name="keywords" content="' + esc(keywordsFor(t)) + '">') === -1)
    put(/<meta name="keywords" content="[^"]*">/, '<meta name="keywords" content="' + esc(keywordsFor(t)) + '">');
  if (html.indexOf("<h1>" + h1 + "</h1>") === -1) put(/<h1>[\s\S]*?<\/h1>/, "<h1>" + h1 + "</h1>");

  /* 2026-12-18 (1218r): the ten hand-written scan pages still pointed their
     share card at the 1080² logo. Generated pages take shareCard(); this
     moves the hand-written ones to the same 1200×630 card. A page with its
     own card (autocat.html) never carries the logo URL and is left alone. */
  html = html
    .split('<meta property="og:image" content="https://autocatsol.com/autocat_logo.png">')
    .join('<meta property="og:image" content="https://autocatsol.com/og/autocat-og.png">')
    .split('<meta name="twitter:image" content="https://autocatsol.com/autocat_logo.png">')
    .join('<meta name="twitter:image" content="https://autocatsol.com/og/autocat-og.png">')
    .split('<meta property="og:image:width" content="1080">')
    .join('<meta property="og:image:width" content="1200">')
    .split('<meta property="og:image:height" content="1080">')
    .join('<meta property="og:image:height" content="630">');

  /* the JSON-LD graph repeats the head three times (WebPage name and
     description, SoftwareApplication name and description). It is parsed
     rather than pattern-matched so a node that moved cannot be skipped. */
  const ldRe = /(<script type="application\/ld\+json">\n)([\s\S]*?)(\n<\/script>)/;
  const ld = html.match(ldRe);
  if (ld) {
    let graph;
    try { graph = JSON.parse(ld[2]); } catch (e) { graph = null; }
    if (graph && Array.isArray(graph["@graph"])) {
      let touched = false;
      graph["@graph"].forEach(n => {
        const set = (k, v) => { if (n[k] !== v) { n[k] = v; touched = true; } };
        if (n["@type"] === "WebPage") {
          set("name", title); set("description", desc);
          /* datePublished is the page's own history and a title fix is not a
             new publication, so only the modified date moves. */
          set("dateModified", TODAY);
        }
        if (n["@type"] === "SoftwareApplication") { set("name", app); set("description", desc); }
      });
      if (touched) put(ldRe, ld[1] + JSON.stringify(graph, null, 2) + ld[3]);
    } else {
      console.log("  ! JSON-LD not parsed in " + t.slug + ".html — head kept as it is");
    }
  }
  /* 2026-12-18 (1218r): the ten hand-written scan pages still listed two
     sameAs profiles; every #org now names all three (home's set). */
  html = html
    .split('        "https://x.com/autocat_ai",\n        "https://t.me/autocat_sol"\n      ]')
    .join('        "https://x.com/autocat_ai",\n        "https://t.me/autocat_sol",\n        "https://t.me/autocat_sol_news"\n      ]');
  if (html === before) return;
  writeCanonical(file, html);
  console.log("  ~ head: " + t.slug + ".html");
}
ALL.forEach(syncHead);

/* ---------------- nav sync: the "Guides" label lands on the guide hub ----------------
   page() writes <a href="/guides/">Guides</a>, but ten pages in this cluster
   were written by hand, so their header and footer nav never came from page()
   and kept the old destination: the label said "Guides" and sent the reader to
   the research library (/guides.html). The 42 long-form guides live on the hub
   /guides/, so that is where the label points. A page already in line is left
   untouched, so a second rebuild writes nothing.

   2026-12-17: that address is gone from the site — every "Research library"
   and "Guides" link in the tree now names /guides/, and the old page lives on
   only as the hub's legacy alias. The pass stays because NAV_FROM still names
   the old string on purpose: a page restored from an older copy is repaired on
   the next build instead of shipping a link to a page nothing else links to. */
const NAV_FROM = '<a href="/guides.html">Guides</a>';
const NAV_TO = '<a href="/guides/">Guides</a>';
ALL.forEach(t => {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  const html = fs.readFileSync(file, "utf8");
  if (html.indexOf(NAV_FROM) === -1) return;
  writeCanonical(file, html.split(NAV_FROM).join(NAV_TO));
  console.log("  ~ nav: " + t.slug + ".html");
});

/* the full-list patch below finds its block by the RELATED SCANS marker;
   the first pass of the three-scan row consumed it on a few pages, so put it
   back where it is missing instead of skipping those pages forever. */
ALL.forEach(t => {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  const marker = '    <!-- ======================= RELATED SCANS ======================= -->';
  if (html.indexOf(marker) !== -1) return;
  if (html.indexOf('<section class="related"') === -1) return;
  const next = html.replace(/(\n)([ \t]*)<section class="related"/, function (m, nl, ind) {
    return nl + marker + "\n" + ind + '<section class="related"';
  });
  if (next !== html) { writeCanonical(file, next); console.log("  ~ related marker: " + t.slug + ".html"); }
});

/* related block on every page, the ten originals included */
ALL.forEach(t => {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  /* The end of the block is found by what follows it. Since 2026-12-17 the
     disclaimer is no longer the next thing after the related list: the
     Telegram bot CTA sits between them, and its own </section> would have
     closed this match there — dropping the CTA on every rebuild. Either
     neighbour is accepted, so the CTA can be moved or removed later without
     taking the related list with it. */
  const re = /\n[ \t]*<!-- =+ RELATED SCANS =+ -->[\s\S]*?<\/section>(?=\s*\n\s*(?:<!-- =+ TELEGRAM BOT CTA =+ -->|<p class="disclaimer-box">))/;
  if (!re.test(html)) { console.log("  ! no related block in " + t.slug + ".html"); return; }
  const next = html.replace(re, "\n" + related(t));
  if (next !== html) { writeCanonical(file, next); console.log("  ~ related: " + t.slug + ".html"); }
});

/* the three-scan row above it, once per page (playbook #286) */
ALL.forEach(t => {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  if (html.indexOf("<!-- ======================= RELATED SCANS (3)") !== -1) return;
  const anchor = /\n[ \t]*<!-- =+ RELATED SCANS =+ -->/;
  if (!anchor.test(html)) { console.log("  ! no related anchor in " + t.slug + ".html"); return; }
  /* put the marker back in the replacement: the full-list patch below finds
     the block by it on the next rebuild, so dropping it would orphan the
     page from every later update. */
  const next = html.replace(anchor, function () {
    return "\n" + relatedThree(t) + "\n\n    <!-- ======================= RELATED SCANS ======================= -->";
  });
  if (next !== html) { writeCanonical(file, next); console.log("  ~ related3: " + t.slug + ".html"); }
});

/* read next (guides + comparisons) above the three-scan row, the ten
   hand-written pages included. The block is replaced in place when it is
   already there, so a rebuild refreshes the picks and the copy instead of
   leaving an old version behind; the anchor is the three-scan marker the
   pass below already maintains. */
ALL.forEach(t => {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  const re = /\n[ \t]*<!-- =+ READ NEXT: GUIDES & COMPARISONS =+ -->[\s\S]*?<\/section>/;
  if (re.test(html)) {
    const next = html.replace(re, "\n" + readNext(t));
    if (next !== html) { writeCanonical(file, next); console.log("  ~ read-next refresh: " + t.slug + ".html"); }
    return;
  }
  const anchor = /\n[ \t]*<!-- =+ RELATED SCANS \(3\) =+ -->/;
  if (!anchor.test(html)) { console.log("  ! no read-next anchor in " + t.slug + ".html"); return; }
  const next = html.replace(anchor, function (m) { return "\n" + readNext(t) + "\n" + m; });
  if (next !== html) { writeCanonical(file, next); console.log("  ~ read-next: " + t.slug + ".html"); }
});

writeIfChanged(path.join(SCAN, "index.html"), canonicalHrefs(hub()));
writeIfChanged(path.join(ROOT, "sitemap.xml"), sitemap());

/* the Telegram bot CTA (playbook #07) on every page of the cluster, the ten
   hand-written ones included: page() and hub() print it, this pass adds it to
   the pages they do not write (ORIGINAL) and refreshes the one already there,
   so the tag, the copy or the target can be changed in one place later on.
   The presence check keeps a rebuild from printing it twice. */
ALL.forEach(t => {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  const html = fs.readFileSync(file, "utf8");
  const re = /[ \t]*<!-- =+ TELEGRAM BOT CTA =+ -->[\s\S]*?<\/section>/;
  let next;
  if (re.test(html)) {
    next = html.replace(re, function () { return tgCta(t.sym); });
  } else {
    const anchor = /(\n[ \t]*<p class="disclaimer-box">)/;
    const foot = /(\n[ \t]*<footer class="lg-foot">)/;
    if (anchor.test(html)) {
      next = html.replace(anchor, function (m) { return "\n" + tgCta(t.sym) + "\n" + m; });
    } else if (foot.test(html)) {
      next = html.replace(foot, function (m) { return "\n" + tgCta(t.sym) + "\n" + m; });
    } else {
      console.log("  ! no CTA anchor in " + t.slug + ".html");
      return;
    }
  }
  if (next !== html) { writeCanonical(file, next); console.log("  ~ bot CTA: " + t.slug + ".html"); }
});

/* the Telegram bot CTA above the fold, on every token page, the ten
   hand-written ones included: page() prints it for the generated pages and
   this pass adds it to the pages it does not write (ORIGINAL) and refreshes
   the one already there, so the tag, the copy or the target can be changed
   in one place later on. The presence check keeps a rebuild from printing it
   twice; the anchor is the live-panel marker every token page carries. */
ALL.forEach(t => {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  const html = fs.readFileSync(file, "utf8");
  const re = /[ \t]*<!-- =+ TELEGRAM TOP CTA =+ -->[\s\S]*?<\/div>/;
  let next;
  if (re.test(html)) {
    next = html.replace(re, function () { return tgTop(t.sym); });
  } else {
    const anchor = /(\n[ \t]*<!-- =+ LIVE MARKET PANEL =+ -->)/;
    if (anchor.test(html)) {
      next = html.replace(anchor, function (m) { return "\n" + tgTop(t.sym) + "\n" + m; });
    } else {
      console.log("  ! no top CTA anchor in " + t.slug + ".html");
      return;
    }
  }
  if (next !== html) { writeCanonical(file, next); console.log("  ~ top CTA: " + t.slug + ".html"); }
});

/* ⚡ fast-trade card + footer chips on every page, the ten originals included
   (their articles are hand-written, so they are patched in place and the
   presence check keeps a rebuild from adding the block twice). */
ALL.forEach(t => {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  const before = html;
  if (html.indexOf('class="fasttrade"') === -1) {
    html = html.replace(/\n    <!-- =+ EDITORIAL =+ -->/, function () { return "\n" + fastTrade() + "\n\n    <!-- ======================= EDITORIAL ======================= -->"; });
  }
  if (html.indexOf('class="ft-foot"') === -1) {
    html = html.replace(/(<span>© 2026 AutoCat · Solana · free public data<\/span>)/, function (m) { return m + "\n" + fastTradeFoot(); });
  }
  /* the "more free from AutoCat" line, the ten hand-written pages included.
     The line is refreshed in place when it is already there, so a door added
     to tools/footer-more.js reaches the 289 scans on the next rebuild
     instead of only the pages that carried no line yet; the presence check
     still keeps a rebuild from printing it twice. */
  if (html.indexOf('class="ft-more"') === -1) {
    html = html.replace(/(<span>© 2026 AutoCat · Solana · free public data<\/span>)/, function (m) { return m + "\n" + ftMore(); });
  } else {
    html = html.replace(/[ \t]*<p class="ft-more">[\s\S]*?<\/p>/, function () { return ftMore(); });
  }
  /* the one-line brand footer (playbook #12), the hand-written token pages
     included; the generated pages already carry it from the template above.
     Same presence check + in-place refresh as the ft-more line. */
  if (html.indexOf('class="ft-brand"') === -1) {
    html = html.replace(/(<span>© 2026 AutoCat · Solana · free public data<\/span>)/, function (m) { return m + "\n" + ftBrand(); });
  } else {
    html = html.replace(/[ \t]*<p class="ft-brand">[^<]*<\/p>/, function () { return ftBrand(); });
  }
  /* the Bybit desk was added on top of the three-desk version (2026-12-07):
     refresh the two generated blocks in place so the pages that already
     carry the old bar pick the fourth button up. */
  /* the situation line was added above the four buttons (2026-12-08): refresh
     the generated card on pages that carry the bar without it, or with the
     line still sitting under the grid. */
  if (html.indexOf('class="fasttrade"') !== -1) {
    var ftSec = (html.match(/[ \t]*<section class="fasttrade"[\s\S]*?<\/section>/) || [""])[0];
    var hasPick = ftSec.indexOf('class="ft-pick"') !== -1;
    var pickFirst = hasPick && ftSec.indexOf('class="ft-pick"') < ftSec.indexOf('class="ft-grid"');
    if (!pickFirst) {
      html = html.replace(/[ \t]*<section class="fasttrade"[\s\S]*?<\/section>/, function () { return fastTrade().replace(/^[^\n]*\n/, ""); });
    }
  }
  if (html.indexOf("ft-bybit") === -1) {
    if (html.indexOf('class="fasttrade"') !== -1) {
      html = html.replace(/[ \t]*<section class="fasttrade"[\s\S]*?<\/section>/, function () { return fastTrade().replace(/^[^\n]*\n/, ""); });
    }
    if (html.indexOf('class="ft-foot"') !== -1) {
      html = html.replace(/[ \t]*<div class="ft-foot"[\s\S]*?<\/div>/, function () { return fastTradeFoot(); });
    }
  }
  if (html !== before) { writeCanonical(file, html); console.log("  ~ fast-trade: " + t.slug + ".html"); }
});

/* share this scan: the ten hand-written pages get the same block as the
   generated ones, placed after the live panel and before the risk table.
   The presence check keeps a rebuild from adding it twice. */
ALL.forEach(t => {
  const file = path.join(SCAN, t.slug + ".html");
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  if (html.indexOf('class="scan-share"') !== -1) {
    /* a rebuild also normalises the copy text back to a single attribute line,
       so an attribute value can never carry a raw newline */
    const fixed = html.replace(/(data-copy-link data-copy-text=")([^"]*)(")/, function (m, a, b, c) {
      return a + b.replace(/\r?\n/g, "&#10;") + c;
    }).replace('<span class="ss-ico" aria-hidden="true">𝕏</span> ', "");
    if (fixed !== html) { writeCanonical(file, fixed); console.log("  ~ share text: " + t.slug + ".html"); }
    return;
  }
  const anchor = /(\n[ \t]*<!-- =+ RISK SUMMARY =+ -->)/;
  if (!anchor.test(html)) { console.log("  ! no risk anchor in " + t.slug + ".html"); return; }
  const next = html.replace(anchor, function (m) { return "\n" + shareBlock(t) + "\n" + m; });
  if (next !== html) { writeCanonical(file, next); console.log("  ~ share: " + t.slug + ".html"); }
});

/* index.html footer. The match runs from the popular row through whichever
   shape the folded row is in — the <details> this generator writes, or the
   bare second row an older build left — so a rebuild replaces the whole block
   instead of dropping a second copy of the 279 links beside the fold. */
let index = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const footRe = /    <div class="foot-scans" aria-label="Popular Solana token scans">[\s\S]*?\n    <\/div>\n\n(?:    <details class="seo-scans-collapse">[\s\S]*?\n    <\/details>|    <div class="foot-scans" aria-label="More Solana token scans">[\s\S]*?\n    <\/div>)/;
if (footRe.test(index)) {
  const next = index.replace(footRe, footScans());
  if (next !== index) { writeCanonical(path.join(ROOT, "index.html"), next); console.log("  ~ index.html foot-scans"); }
  index = next;
} else {
  console.log("  ! index.html .foot-scans block not found");
}

/* guides.html toc — only the toc inside the "Popular Solana token scans"
   card is rewritten. The page now carries more than one .toc block (the
   glossary card has its own), and an unanchored match used to eat whichever
   came first. */
let guides = fs.readFileSync(path.join(ROOT, "guides.html"), "utf8");
const tocRe = /(<section class="card" aria-label="Popular Solana token scans">[\s\S]*?)      <div class="toc">[\s\S]*?<\/div>/;
if (tocRe.test(guides)) {
  let next = guides.replace(tocRe, function (m, lead) {
    return lead + `      <div class="toc">\n${guidesToc()}      </div>`;
  });
  next = next.replace(/<p>\d+ live pages that apply the methods above[^<]*<\/p>/,
    `<p>${ALL.length} live pages that apply the methods above — memecoins, AI agents, DeFi and DePIN — each with price, tape, pool depth and a RugCheck risk summary from free public data, with the terminal scan one tap away.</p>`);
  next = next.replace(/<p><a class="lg-back" href="scan\/">All [^<]* token scans →<\/a><\/p>/,
    `<p><a class="lg-back" href="scan/">All ${ALL.length} token scans →</a></p>`);
  if (next !== guides) { writeCanonical(path.join(ROOT, "guides.html"), next); console.log("  ~ guides.html toc"); }
} else {
  console.log("  ! guides.html .toc block not found");
}

console.log("\ndone: " + ALL.length + " token pages, hub, sitemap, footer rows, guides toc");
