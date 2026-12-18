#!/usr/bin/env node
/* =====================================================================
   Builds the /glossary/ cluster — 60 Solana and memecoin terms plus a hub.

     node tools/build-glossary-pages.js            # write pages, hub, sitemap, footer row
     node tools/build-glossary-pages.js --check    # validate only, no writes

   What it writes:
     glossary/<slug>.html    one page per term (data: tools/glossary-pages.data.js)
     glossary/index.html     the term hub (CollectionPage + DefinedTermSet)
     glossary/glossary.css   the term-only styles on top of the shared system
     sitemap.xml             ensures one <url> per term + the hub (idempotent)
     index.html              a "Solana Glossary" footer row (idempotent)

   Every page is static: no script, no wallet, no live feed. Structured data
   is a WebPage + DefinedTerm + BreadcrumbList + FAQPage + SoftwareApplication
   graph, so Google can read each page as a definition of the term it is about.

   The design system is the one /guides/ and /compare/ use: legal.css,
   scan/scan.css, compare/compare.css and guides/guides.css, then this
   cluster's own glossary.css.

   ai.html is never read or written by this builder.
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { canonicalHrefs, canonicalText } = require("./canonical-hrefs.js");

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

const OUT = path.join(ROOT, "glossary");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;

const { TERMS, TODAY, LAST_CHECKED, MODIFIED } = require("./glossary-pages.data.js");
const { intlAltsFor } = require("./guides-intl.data.js");
const { ftMore } = require("./footer-more.js");
const { newsNav } = require("./footer-news.js");
const { ftBrand } = require("./footer-brand.js");
/* The scan count printed in the "live token scans" cross-links comes from
   the scan cluster itself, so adding a batch of /scan/ pages never leaves
   a stale number in the glossary copy. The data files carry %SCANS%. */
const SCAN_DATA = require("./scan-tokens.data.js");
const SCAN_DATA2 = require("./scan-tokens.batch2.js");
const SCAN_DATA3 = require("./scan-tokens.batch3.js");
const SCAN_DATA4 = require("./scan-tokens.batch4.js");
const SCAN_DATA5 = require("./scan-tokens.batch5.js");
const SCAN_DATA6 = require("./scan-tokens.waveA.js");
const SCAN_DATA7 = require("./scan-tokens.waveA2.js");
const SCAN_DATA8 = require("./scan-tokens.autocat.js");
const SCAN_COUNT = SCAN_DATA.ORIGINAL.length + SCAN_DATA.ADDED.length + SCAN_DATA2.ADDED2.length +
  SCAN_DATA3.ADDED3.length + SCAN_DATA4.ADDED4.length + SCAN_DATA5.ADDED5.length +
  SCAN_DATA6.ADDED6.length + SCAN_DATA7.WAVEA2.length + SCAN_DATA8.AUTOCAT.length;
const fillScans = s => String(s).split("%SCANS%").join(String(SCAN_COUNT));

const SITE = "https://autocatsol.com";
const BUILD = "2026-12-08-glossary60a";
const N = TERMS.length;
let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function urlFor(slug) { return SITE + "/glossary/" + slug + ".html"; }

/* ---------------- validation ---------------- */
const seenTitle = {}, seenDesc = {}, seenSlug = {};
const BANNED = [
  [/\$\s?AUTOCAT\s+holders?/i, "holder-count claim about $AUTOCAT"],
  [/\b\d[\d,.]{2,}\s*(holders|holder wallets)\b/i, "a holder count"],
  [/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i, "a promise"],
  [/41 (free )?tools/i, "old 41-tool copy"],
  [/\b\d{1,3}\s*(free|Free)\s+Solana\b/i, "a tool count in the adjective slot"]
];
TERMS.forEach(p => {
  if (seenSlug[p.slug]) bad("duplicate slug " + p.slug);
  seenSlug[p.slug] = 1;
  if (!p.term || p.term.length < 3) bad(p.slug + ": needs a term");
  if (!p.title || p.title.length < 40 || p.title.length > 75) bad(p.slug + ": title length " + (p.title || "").length);
  if (!p.desc || p.desc.length < 110 || p.desc.length > 200) bad(p.slug + ": description length " + (p.desc || "").length);
  if (seenTitle[p.title]) bad("duplicate title " + p.title);
  seenTitle[p.title] = 1;
  if (seenDesc[p.desc]) bad("duplicate description for " + p.slug);
  seenDesc[p.desc] = 1;
  if (!p.definition || p.definition.length < 80) bad(p.slug + ": definition is too short");
  if (!p.lede || p.lede.length < 120) bad(p.slug + ": lede is too short");
  if (!p.quick || !p.quick.lines || p.quick.lines.length !== 4) bad(p.slug + ": quick card needs four lines");
  if (!p.sections || p.sections.length < 5) bad(p.slug + ": needs at least five sections");
  if (!p.verify || !p.verify.steps || p.verify.steps.length !== 4) bad(p.slug + ": needs four verify steps");
  if (!p.tools || p.tools.length !== 4) bad(p.slug + ": needs four tool cards");
  if (!p.faq || p.faq.length !== 4) bad(p.slug + ": needs four FAQ entries");
  if (!p.related || p.related.length < 3) bad(p.slug + ": needs three related terms");
  (p.related || []).forEach(s => { if (!TERMS.some(g => g.slug === s)) bad(p.slug + ": unknown related term " + s); });
  (p.related || []).forEach(s => { if (s === p.slug) bad(p.slug + ": relates to itself"); });
  const blob = JSON.stringify(p);
  BANNED.forEach(b => { if (b[0].test(blob)) bad(p.slug + ": " + b[1]); });
});

/* ---------------- ⚡ fast trade & snipe (four referral desks) ---------------- */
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
    <section class="fasttrade" aria-label="Fast Trade and Snipe">
      <div class="ft-head">
        <p class="ft-k"><span class="dot" aria-hidden="true"></span>⚡ Fast Trade &amp; Snipe</p>
        <p class="ft-sub">Read the term, then trade it on the desk you already use.</p>
        <span class="ft-tag">Referral</span>
      </div>
      <div class="ft-grid">
${ftButtons("        ")}
      </div>
      <p class="ft-note">Referral links · AutoCat earns a commission if you sign up; your fee is unchanged.</p>
    </section>`;
}
function fastTradeFoot() {
  return `    <div class="ft-foot" aria-label="Fast Trade and Snipe">
      <span class="ft-foot-k">⚡ Fast Trade &amp; Snipe</span>
${FT_LINKS.map(l => `      <a class="ft-chip ${l.cls}" href="${l.href}" target="_blank" rel="sponsored noopener noreferrer" title="${l.title}">${l.ico} ${l.name} <em>${l.tag}</em></a>`).join("\n")}
    </div>`;
}

/* ---------------- structured data ---------------- */
function ldFor(p) {
  const url = urlFor(p.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": url + "#term",
        name: p.term,
        description: p.definition,
        url: url,
        termCode: p.slug,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          "@id": SITE + "/glossary/#set",
          name: "AutoCat Solana glossary",
          url: SITE + "/glossary/"
        }
      },
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url: url,
        name: p.title,
        description: p.desc,
        isPartOf: { "@id": SITE + "/#website" },
        about: { "@id": url + "#term" },
        mainEntity: { "@id": url + "#term" },
        inLanguage: "en",
        datePublished: TODAY,
        dateModified: MODIFIED,
        breadcrumb: { "@id": url + "#breadcrumb" },
        primaryImageOfPage: { "@id": SITE + "/#logo" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Glossary", item: SITE + "/glossary/" },
          { "@type": "ListItem", position: 3, name: p.term, item: url }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: p.faq.map(q => ({
          "@type": "Question", name: q[0],
          acceptedAnswer: { "@type": "Answer", text: q[1] }
        }))
      },
      {
        "@type": "HowTo",
        "@id": url + "#howto",
        name: p.verify.name,
        description: p.verify.intro,
        totalTime: "PT2M",
        inLanguage: "en",
        step: p.verify.steps.map((st, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: st[0],
          text: st[1],
          url: url + "#step-" + (i + 1)
        }))
      },
      {
        "@type": "SoftwareApplication",
        "@id": url + "#app",
        name: "AutoCat — 176 Free Solana AI Tools",
        url: SITE + "/",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any browser",
        description: "A free, read-only Solana research terminal: 176 tools for contract risk, bundle and cluster forensics, pool depth, slippage and paper trading, with no wallet and no sign-up.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isAccessibleForFree: true,
        publisher: { "@id": SITE + "/#org" }
      },
      {
        "@type": "Organization",
        "@id": SITE + "/#org",
        name: "AutoCat",
        url: SITE + "/",
        logo: { "@type": "ImageObject", "@id": SITE + "/#logo", url: SITE + "/autocat_logo.png" },
        sameAs: ["https://x.com/autocat_ai", "https://t.me/autocat_sol", "https://t.me/autocat_sol_news"]
      }
    ]
  };
}

/* ---------------- head ---------------- */
function head(p) {
  const url = urlFor(p.slug);
  const t = esc(p.title), d = esc(p.desc);
  /* Two terms answer a topic the localized guides also carry: rug pull (the
     English guide now, not this page) and mint authority. Where a localized
     cluster points at this term, the term points back with the same set, so
     the cluster is reciprocal. Everything else emits nothing. */
  const intlAlts = intlAltsFor("/glossary/" + p.slug + ".html");
  /* hreflang names the canonical URL, not the .html file it is served from
     (2026-12-17): a .html alternate is a 308 to the extensionless address, so
     it names a redirect and leaves the page with no self-reference. */
  const canonical = url.replace(/\.html$/, "");
  const altTags = intlAlts.length
    ? `  <link rel="alternate" hreflang="en" href="${canonical}">\n`
      + intlAlts.map(a => `  <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`).join("\n")
      + `\n  <link rel="alternate" hreflang="x-default" href="${canonical}">`
      + "\n"
    : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<meta name="description" content="${d}">
<meta name="keywords" content="${esc(p.keywords)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
${altTags}<meta property="og:type" content="article">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/autocat-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat logo — Solana glossary">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${SITE}/og/autocat-og.png">
<link rel="icon" href="../favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="../favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="../favicon-192.png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="stylesheet" href="../legal.css">
<link rel="stylesheet" href="../scan/scan.css">
<link rel="stylesheet" href="../compare/compare.css">
<link rel="stylesheet" href="../guides/guides.css">
<link rel="stylesheet" href="glossary.css">
<script type="application/ld+json">
${JSON.stringify(ldFor(p), null, 2)}
</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-1861737372"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-1861737372');
  gtag('config', 'G-HHENTPNWC8');
</script>
<!-- Google AdSense site code -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122" crossorigin="anonymous"></script>
</head>`;
}

/* ---------------- shared chrome ---------------- */
/* 2026-12-11: `self` is true only on the hub page itself, where the
   section link is the page you are on. Every detail page marks the
   section with aria-current="true" instead. */
function headerNav(self) {
  return `<header class="lg-head">
  <div class="wrap">
    <a class="lg-brand" href="/">AutoCat<span>$AUTOCAT</span></a>
    <nav aria-label="Site">
      <a href="/">Terminal</a>
      <a href="/easy/">Easy tools</a>
      <a href="/scan/">Token scans</a>
      <a href="/compare/">Compare</a>
      <a href="/guides/">Guides</a>
      <a href="/glossary/"${self ? ' aria-current="page"' : ' aria-current="true"'}>Glossary</a>
      <a href="/privacy.html">Privacy</a>
    </nav>
  </div>
</header>`;
}
function footerNav() {
  return `<footer class="lg-foot">
  <div class="wrap">
    <span>© 2026 AutoCat · Solana · free public data</span>
${ftBrand()}
${ftMore()}
${fastTradeFoot()}
    <nav aria-label="Footer">
      <a href="/">Terminal</a>
      <a href="/scan/">Token scans</a>
      <a href="/compare/">Compare</a>
      <a href="/guides/">Guides</a>
      <a href="/glossary/">Glossary</a>
      <a href="/guides/">Research library</a>
      <a href="/about.html">About</a>
      <a href="/contact.html">Contact</a>
      <a href="/privacy.html">Privacy</a>
      <a href="/terms.html">Terms</a>
      <a href="/whitepaper.html">Whitepaper</a>
${newsNav()}
    </nav>
  </div>
</footer>`;
}
function disclaimer() {
  return `    <p class="disclaimer-box"><b>Not financial advice.</b> This glossary explains terms and reads free public data. It is not a recommendation to buy, sell or hold anything, and no definition can see off-chain agreements, future unlocks or anyone's intent. Crypto assets are extremely volatile and you can lose everything you put in. Methods were checked on ${LAST_CHECKED}; check each mint and each pool yourself before you act. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>`;
}

/* ---------------- blocks ---------------- */
function renderBlock(b) {
  if (b.p !== undefined) return `      <p>${b.p}</p>`;
  if (b.h3 !== undefined) return `      <h3>${b.h3}</h3>`;
  if (b.ul) return `      <ul>\n${b.ul.map(x => `        <li>${x}</li>`).join("\n")}\n      </ul>`;
  if (b.ol) return `      <ol>\n${b.ol.map(x => `        <li>${x}</li>`).join("\n")}\n      </ol>`;
  if (b.note !== undefined) return `      <div class="note"><p>${b.note}</p></div>`;
  if (b.warn !== undefined) return `      <div class="warn"><p>${b.warn}</p></div>`;
  if (b.fine !== undefined) return `      <p class="fine">${b.fine}</p>`;
  if (b.table) {
    const head = b.table.head.map(h => `<th>${h}</th>`).join("");
    const rows = b.table.rows.map(r => `          <tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("\n");
    return `      <table>\n        <thead><tr>${head}</tr></thead>\n        <tbody>\n${rows}\n        </tbody>\n      </table>`;
  }
  bad("unknown block in " + JSON.stringify(b).slice(0, 60));
  return "";
}

/* ---------------- term chips ---------------- */
function termChips(current) {
  return TERMS.map(t => {
    const cur = t.slug === current ? ' aria-current="page"' : "";
    return `      <a href="${t.slug}.html"${cur}>${esc(t.short)}</a>`;
  }).join("\n");
}

/* ---------------- one term page ---------------- */
function page(p) {
  const sections = p.sections.map(s => `    <section class="cmp-section">
      <h2>${s.h2}</h2>
${s.blocks.map(renderBlock).join("\n")}
    </section>`).join("\n\n");

  const steps = p.verify.steps.map((s, i) =>
    `        <li id="step-${i + 1}"><b>${s[0]}.</b> ${s[1]}</li>`).join("\n");

  const tools = p.tools.map(t =>
    `        <div class="tool"><b><a href="${t[2]}">${t[0]}</a></b><span>${t[1]}</span></div>`).join("\n");

  const faqHtml = p.faq.map(q => `      <div class="qa"><b>${esc(q[0])}</b><p>${esc(q[1])}</p></div>`).join("\n");

  const related = p.related.map(s => {
    const g = TERMS.filter(x => x.slug === s)[0];
    return `          <li><a href="${g.slug}.html"><b>${esc(g.term)}</b><span>${esc(g.quick.head)}</span></a></li>`;
  }).join("\n");

  return `${head(p)}
<body>

${headerNav()}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><a href="/glossary/">Glossary</a><span class="sep">/</span><span>${esc(p.term)}</span>
    </nav>

    <div class="cmp-hero g-hero gl-hero">
      <p class="lg-eyebrow">${esc(p.eyebrow)}</p>
      <h1>${esc(p.h1)}</h1>
      <p class="lg-meta">Checked ${LAST_CHECKED} · AutoCat research desk · free public data · no wallet, no sign-up</p>
      <p class="lg-lede">${esc(p.lede)}</p>
      <div class="cmp-badges">
        <span class="cmp-badge free">Checkable in 1 minute</span>
        <span class="cmp-badge free">176 tools · $0</span>
        <span class="cmp-badge free">Free public data</span>
        <span class="cmp-badge free">No wallet</span>
      </div>
    </div>

    <!-- ======================= DEFINITION ======================= -->
    <section class="gl-def" aria-label="Definition">
      <p class="gl-def-k"><span class="dot" aria-hidden="true"></span>Definition</p>
      <p class="gl-def-b">${esc(p.definition)}</p>
    </section>

    <div class="toc">
${p.related.map(s => { const g = TERMS.filter(x => x.slug === s)[0]; return `      <a href="${g.slug}.html">${esc(g.term)}</a>`; }).join("\n")}
      <a href="/glossary/">A–Z glossary</a>
      <a href="/guides/">Guides</a>
      <a href="/scan/">Token scans</a>
    </div>

    <!-- ======================= QUICK ANSWER ======================= -->
    <section class="verdict" aria-label="The short answer">
      <p class="verdict-k"><span class="dot" aria-hidden="true"></span>The short answer</p>
      <h2>${esc(p.quick.head)}</h2>
      <ul>
${p.quick.lines.map(v => `        <li>${v}</li>`).join("\n")}
      </ul>
    </section>

${sections}

    <!-- ======================= HOW TO CHECK ======================= -->
    <section class="cmp-section" aria-label="How to check it">
      <h2>${esc(p.verify.name)}</h2>
      <p>${esc(p.verify.intro)}</p>
      <ol class="steps">
${steps}
      </ol>
    </section>

    <!-- ======================= TOOLS ======================= -->
    <section class="cmp-section">
      <h2>Check it free in AutoCat</h2>
      <p>Every figure these tools print comes from free public data, with the source named and the limits stated. No wallet, no sign-up, nothing to install.</p>
      <div class="tools">
${tools}
      </div>
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/">Open the free 176-tool terminal ($0) →</a>
        <a class="btn" href="/scan/">Live token scans →</a>
        <a class="btn ghost" href="https://t.me/autocat_sol_ai_bot?start=web_glo" target="_blank" rel="noopener noreferrer">30 commands in Telegram ↗</a>
      </div>
    </section>

    <!-- ======================= STATIC CHECK STRIP ======================= -->
    <div class="termstrip" aria-label="What the free terminal checks before a trade">
      <div class="tb"><i></i><i></i><i></i><span>autocat · free terminal · what it checks</span></div>
      <div class="rows">
        <div class="row"><span>wallet connection</span><b class="ok">not asked</b></div>
        <div class="row"><span>account / sign-up</span><b class="ok">not asked</b></div>
        <div class="row"><span>contract risk</span><b>RugCheck score + flags</b></div>
        <div class="row"><span>bundle and sniper wallets</span><b>bundle X-ray + funding trace</b></div>
        <div class="row"><span>pool depth at your size</span><b>depth ladder + slippage</b></div>
        <div class="row"><span>execution inside AutoCat</span><b class="off">none — read only</b></div>
      </div>
    </div>

${fastTrade()}

    <!-- ======================= FAQ ======================= -->
    <section class="article">
      <h2>${esc(p.term)}: questions people ask</h2>
${faqHtml}
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/">Run the free check →</a>
        <a class="btn" href="/glossary/">All ${N} terms →</a>
      </div>
    </section>

    <!-- ======================= MORE TERMS ======================= -->
    <section class="related-cmp" aria-label="Related glossary terms">
      <h2>Read next</h2>
      <ul class="cmp-links">
${related}
          <li><a href="/glossary/"><b>All ${N} terms</b><span>The A–Z Solana glossary, one page per term</span></a></li>
      </ul>
      <p class="fine">The <a href="/guides/">guides</a> go deeper on the methods, the <a href="/scan/">token scans</a> apply them to ${SCAN_COUNT} live tokens, and the <a href="/compare/">comparisons</a> put AutoCat beside the paid tools it replaces.</p>
    </section>

    <!-- ======================= ALL TERMS ======================= -->
    <section class="gl-az" aria-label="All glossary terms">
      <h2>All ${N} terms, A–Z</h2>
      <div class="gl-chips">
${termChips(p.slug)}
      </div>
    </section>

${disclaimer()}
  </div>
</main>

${footerNav()}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- the Telegram bot CTA for the hub (2026-12-17) ----------
   Playbook #06. Same block shape as /errors/: the hub had no door to the
   bot, the 60 term pages already did. The tag is web_glo on both, so a
   single /api/visit field answers "what does the glossary cluster send". */
function tgbCta() {
  return `    <!-- ======================= TELEGRAM BOT CTA ======================= -->
    <section class="tgb" aria-label="Open this in the Telegram bot">
      <p><b>🤖 Every term, plus the check it points to.</b> The 176-tool bot answers /price, /trending and /fear and reads a mint in about three seconds — free, no wallet, no sign-up.</p>
      <div class="tgb-row">
        <a class="tgb-go" data-tgbot href="https://t.me/autocat_sol_ai_bot?start=web_glo" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="tgb-grp" data-tgbot href="https://t.me/autocat_sol_ai_bot?startgroup=true" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the hub ---------------- */
function hub() {
  const url = SITE + "/glossary/";
  const title = "Solana Glossary: " + N + " Terms Traders Check Before a Buy";
  const desc = "Sixty Solana and memecoin terms in plain English — rug pull, bundler, impermanent loss, TVL, Token-2022 — each with a free check and its limit.";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        url: url,
        name: "AutoCat Solana glossary",
        description: desc,
        isPartOf: { "@id": SITE + "/#website" },
        inLanguage: "en",
        datePublished: TODAY,
        dateModified: MODIFIED,
        breadcrumb: { "@id": url + "#breadcrumb" },
        mainEntity: { "@id": url + "#set" }
      },
      {
        "@type": "DefinedTermSet",
        "@id": url + "#set",
        name: "Solana and memecoin glossary",
        description: "Sixty terms that decide whether a Solana trade is readable before the buy: exit risk, supply control, AMM mechanics, execution cost, wallet safety, token mechanics and holder behaviour.",
        url: url,
        inLanguage: "en",
        numberOfItems: TERMS.length,
        hasDefinedTerm: TERMS.map(p => ({
          "@type": "DefinedTerm",
          "@id": urlFor(p.slug) + "#term",
          name: p.term,
          description: p.definition,
          url: urlFor(p.slug),
          termCode: p.slug
        }))
      },
      {
        "@type": "ItemList",
        "@id": url + "#list",
        name: "Solana glossary terms",
        numberOfItems: TERMS.length,
        itemListElement: TERMS.map((p, i) => ({
          "@type": "ListItem", position: i + 1, name: p.term, url: urlFor(p.slug)
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Glossary", item: url }
        ]
      },
      {
        "@type": "Organization",
        "@id": SITE + "/#org",
        name: "AutoCat",
        url: SITE + "/",
        logo: { "@type": "ImageObject", "@id": SITE + "/#logo", url: SITE + "/autocat_logo.png" },
        sameAs: ["https://x.com/autocat_ai", "https://t.me/autocat_sol", "https://t.me/autocat_sol_news"]
      }
    ]
  };

  const cards = TERMS.map(p => `        <li><a class="hub-card" href="${p.slug}.html">
          <span class="hk">${esc(p.eyebrow)}</span>
          <b>${esc(p.term)}</b>
          <p>${esc(p.definition)}</p>
          <span class="go">Read the term →</span>
        </a></li>`).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="solana glossary, solana terms, memecoin glossary, what is rug pull, what is bundler, mint authority meaning, solana slippage, mev sandwich, token-2022">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/autocat-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat logo — Solana glossary">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}/og/autocat-og.png">
<link rel="icon" href="../favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="../favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="../favicon-192.png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="stylesheet" href="../legal.css">
<link rel="stylesheet" href="../scan/scan.css">
<link rel="stylesheet" href="../compare/compare.css">
<link rel="stylesheet" href="../guides/guides.css">
<link rel="stylesheet" href="glossary.css">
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
<!-- Google AdSense site code -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122" crossorigin="anonymous"></script>
</head>
<body>

${headerNav(true)}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><span>Glossary</span>
    </nav>
    <div class="cmp-hero g-hero gl-hero">
      <p class="lg-eyebrow">Glossary · ${N} terms · free public data</p>
      <h1>The words a Solana trade is made of</h1>
      <p class="lg-meta">Checked ${LAST_CHECKED} · AutoCat research desk · every method runs on free public data · no wallet, no sign-up</p>
      <p class="lg-lede">Most bad trades on Solana are not caused by a missing signal. They are caused by a word someone used without checking it: bundled, locked, revoked, safe — or a pool type, a token extension or an order type nobody explained. Each of these sixty pages says what the word means, how to check it on chain for free, and what the check cannot prove.</p>
      <div class="cmp-badges">
        <span class="cmp-badge free">${N} terms</span>
        <span class="cmp-badge free">176 tools · $0</span>
        <span class="cmp-badge free">No wallet</span>
        <span class="cmp-badge free">No sign-up</span>
      </div>
    </div>

    <section class="cmp-section">
      <h2>Pick the term you came for</h2>
      <ul class="hub-grid">
${cards}
      </ul>
    </section>

    <section class="cmp-section">
      <h2>How to use a glossary on chain</h2>
      <p>A definition is only useful if it leads to a check. Every page here follows the same four-part shape: what the term means in practice, how it appears in a transaction or a mint account, how to read it with free public data in about a minute, and — the part most glossaries skip — what that reading cannot prove.</p>
      <p>The last part is the reason the pages exist. A revoked mint authority does not make a token safe; a burned LP does not stop a slow rug; a low RugCheck score does not mean demand. Knowing which check answers which question is the whole skill, and it is what separates a term you have heard from a term you can use.</p>
      <div class="gl-groups">
        <div class="gl-group"><b>Exit risk</b><span>Rug pull · Rug check score · LP burn · Honeypot · Freeze authority · Renounced authority · CTO</span></div>
        <div class="gl-group"><b>Supply control</b><span>Mint authority · Token-2022 · Transfer hook · Permanent delegate · Token burn · Token decimals · FDV dilution</span></div>
        <div class="gl-group"><b>Launch flow</b><span>Bundler · Insider wallet · Fresh wallet · King of the Hill · Bonding curve · Raydium migration · Airdrop farming</span></div>
        <div class="gl-group"><b>Execution and market structure</b><span>Slippage · Price impact · Priority fee · Jito bundle · DEX aggregator · Order-book DEX · Address lookup table · Limit vs market · Stop loss · DCA</span></div>
        <div class="gl-group"><b>AMM, liquidity and wallets</b><span>Raydium CPMM · Meteora DLMM · Orca Whirlpool · Liquidity pool · TVL · Concentrated liquidity · Impermanent loss · Holder concentration · Token approval · Vanity address · PDA · Cross-chain bridge</span></div>
      </div>
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/">Open the free 176-tool terminal ($0) →</a>
        <a class="btn" href="/scan/">Live token scans →</a>
        <a class="btn" href="/guides/">The long guides →</a>
        <a class="btn ghost" href="/compare/">Free tool comparisons →</a>
      </div>
    </section>

    <section class="gl-az" aria-label="All glossary terms">
      <h2>All ${N} terms, A–Z</h2>
      <div class="gl-chips">
${termChips(null)}
      </div>
    </section>

${tgbCta()}

${fastTrade()}

${disclaimer()}
  </div>
</main>

${footerNav()}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- glossary.css ---------------- */
function css() {
  return `/* AutoCat — styles for the /glossary/ cluster.
   Loaded after legal.css, scan.css, compare.css and guides.css, so the
   palette, the article styles, the ⚡ Fast Trade & Snipe bar and the card
   furniture are all shared. Only what is specific to a term lives here. */
:root{--max:1040px}

/* the hero names a term, not a product: keep the headline short and the
   definition line readable */
.gl-hero h1{max-width:24ch}
.gl-hero .lg-lede{max-width:78ch}

/* the definition card sits above the fold and carries the one sentence
   Google reads as the DefinedTerm description */
.gl-def{border:1px solid rgba(153,69,255,.32);border-radius:18px;padding:15px 18px 14px;margin:22px 0 0;
  background:linear-gradient(180deg,rgba(153,69,255,.10),rgba(153,69,255,.03))}
.gl-def-k{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-family:var(--mono);font-size:10px;
  font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#C9A6FF}
.gl-def-k .dot{width:7px;height:7px;border-radius:50%;background:var(--purple,#9945FF);box-shadow:0 0 10px 2px rgba(153,69,255,.7)}
.gl-def-b{margin:0;font-size:16px;line-height:1.62;color:var(--text)}

/* the A–Z chip wall: all twenty terms on every page, so no term is more
   than one click from any other and every page is two clicks from the hub */
.gl-az{border-top:1px solid var(--line-soft);margin-top:34px;padding-top:22px}
.gl-az h2{margin-top:0;font-size:19px}
.gl-chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.gl-chips a{font-family:var(--mono);font-size:11.5px;font-weight:700;padding:6px 10px;border-radius:999px;
  border:1px solid var(--line-soft);background:rgba(255,255,255,.035);color:var(--muted)}
.gl-chips a:hover,.gl-chips a:focus-visible{color:var(--text);border-color:rgba(153,69,255,.5);text-decoration:none}
.gl-chips a[aria-current="page"]{color:#06040F;background:var(--green,#14F195);border-color:transparent}

/* the hub's topic groups: five short rows that say which terms belong
   together before the card grid makes the reader guess */
.gl-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:9px;margin:16px 0 0}
.gl-group{border:1px solid var(--line-soft);border-radius:13px;padding:11px 13px;background:rgba(255,255,255,.02)}
.gl-group b{display:block;font-size:13px;color:var(--text)}
.gl-group span{display:block;margin-top:4px;font-size:12px;line-height:1.55;color:var(--muted-2)}

/* a table inside a term page is a threshold table: keep the first column
   readable as a label and let long cells wrap */
.cmp-section table th:first-child,
.cmp-section table td:first-child{min-width:9em}

/* a base58 program id or a URL is one unbreakable word: let it break
   rather than push the page wider than the phone. Only fires when needed. */
.gl-def-b,.cmp-section p,.cmp-section li,.steps li,.qa p{overflow-wrap:anywhere}

/* the verify list deep-links each step so the HowTo-shaped markup has a
   target, and the anchor clears the sticky header */
.steps li[id]{scroll-margin-top:80px}

@media (max-width:560px){
  .gl-hero h1{max-width:none}
  .gl-def{padding:13px 14px 12px}
  .gl-def-b{font-size:15px}
  .cmp-section table th:first-child,
  .cmp-section table td:first-child{min-width:0}
}
`;
}

/* ---------------- sitemap (insert missing rows, keep everything else) ---------------- */
function sitemapEntries() {
  return [{ loc: SITE + "/glossary/", priority: "0.9" }].concat(
    TERMS.map(p => ({ loc: urlFor(p.slug).replace(/\.html$/, ""), priority: "0.7" }))
  );
}
function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const missing = sitemapEntries().filter(e => xml.indexOf("<loc>" + e.loc + "</loc>") === -1);
  if (!missing.length) { console.log("  = sitemap already lists the glossary cluster"); return; }
  const block = missing.map(e => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join("\n");
  if (xml.indexOf("</urlset>") === -1) { bad("sitemap.xml has no </urlset>"); return; }
  xml = xml.replace(/(\s*)<\/urlset>/, "\n" + block + "\n</urlset>");
  if (!CHECK_ONLY) { writeCanonical(file, xml); console.log("  + sitemap.xml (" + missing.length + " glossary URLs)"); }
}

/* ---------------- index.html footer row ---------------- */
function footerRow() {
  const picks = ["rug-pull", "bundler", "mint-authority", "slippage", "token-2022", "transfer-hook"];
  const chips = picks.map(s => {
    const t = TERMS.filter(x => x.slug === s)[0];
    return `      <a href="glossary/${t.slug}.html">${esc(t.short)}</a>`;
  }).join("\n");
  return `    <div class="foot-scans" aria-label="Solana glossary">
      <span class="fb-label">Solana Glossary</span>
${chips}
      <a class="all" href="glossary/">All ${N} terms →</a>
    </div>

`;
}
function updateIndexFooter() {
  const file = path.join(ROOT, "index.html");
  let html = fs.readFileSync(file, "utf8");
  /* The row is regenerated whenever its chips or its "All N terms" count
     change, so the home page follows the term list instead of freezing at
     the count it was first written with. */
  const open = '    <div class="foot-scans" aria-label="Solana glossary">';
  const at = html.indexOf(open);
  if (at !== -1) {
    const close = html.indexOf("</div>", at);
    if (close === -1) { bad("index.html glossary footer row is not closed"); return; }
    const current = html.slice(at, close + 6);
    const next = footerRow().replace(/\n\n$/, "");
    if (current === next) { console.log("  = index.html glossary footer row is current"); return; }
    html = html.slice(0, at) + next + html.slice(close + 6);
    if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  ~ index.html glossary footer row"); }
    return;
  }
  /* sit it after the guides row and before the token-scan rows: the scan
     builder rewrites its own two rows from the "Popular Solana token scans"
     anchor downward, so anything above that anchor survives a scan rebuild. */
  const anchor = '    <div class="foot-scans" aria-label="Popular Solana token scans">';
  if (html.indexOf(anchor) === -1) { bad("index.html footer anchor not found"); return; }
  html = html.replace(anchor, footerRow() + anchor);
  if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  + index.html glossary footer row"); }
}

/* Every link this builder writes is the canonical one (2026-12-18): the
   rule lives in tools/canonical-hrefs.js, and the deploy folder is checked by
   tools/normalize-canonical-links.js --check (tests/canonical-links.test.js).
   What it does here: /qa/x.html -> /qa/x, /dev/index.html -> /dev/, and
   /guides.html -> /guides/, because Cloudflare Pages answers the .html form
   with a 308 and the sitemap has never carried the extension. Was hub-only
   until 2026-12-18, when the audit counted 154,595 .html links on 1,014 of
   1,023 pages. */

/* ---------------- run ---------------- */
if (problems) { console.log("\n" + problems + " problem(s); nothing written."); process.exit(1); }
console.log("data ok: " + TERMS.length + " terms");

if (!CHECK_ONLY) {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  TERMS.forEach(p => {
    const file = path.join(OUT, p.slug + ".html");
    writeCanonical(file, canonicalHrefs(fillScans(page(p))));
    console.log("  + glossary/" + p.slug + ".html");
  });
  writeCanonical(path.join(OUT, "index.html"), canonicalHrefs(fillScans(hub())));
  console.log("  + glossary/index.html");
  writeCanonical(path.join(OUT, "glossary.css"), css());
  console.log("  + glossary/glossary.css");
}
updateSitemap();
updateIndexFooter();
console.log("\ndone: " + TERMS.length + " term pages + hub" + (CHECK_ONLY ? " (check only)" : ""));
