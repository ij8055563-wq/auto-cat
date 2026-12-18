#!/usr/bin/env node
/* =====================================================================
   Builds the /errors/ cluster — one hundred and twenty error messages
   people search for most: seventy from Solana's runtime, RPC and Anchor
   layers, thirty from the browser, JavaScript, Node, the bundler, HTTP and
   TLS that the /dev/ tools answer, ten from the layer under all of them
   (the kernel's errno table, the mount table, the path walk, the socket
   table and SQLite's lock manager) and ten more from that same layer plus
   Python's codec and dict, SQLite's unique index and HTTP's header buffer —
   plus a hub.

     node tools/build-errors-pages.js            # write pages, hub, sitemap, footer rows
     node tools/build-errors-pages.js --check    # validate only, no writes

   What it writes:
     errors/<slug>.html    one page per error (data: tools/errors-pages.data.js)
     errors/index.html     the hub (CollectionPage + ItemList + FAQPage)
     errors/errors.css     the error-only styles on top of the shared system
     sitemap.xml           one <url> per error + the hub (idempotent)
     index.html            a "Solana Error Codes" footer row (idempotent)
     guides.html           one card linking the hub (idempotent)

   Every page is static: no script, no wallet, no live feed. Structured data
   is WebPage + BreadcrumbList + HowTo + FAQPage + SoftwareApplication +
   Organization, so Google can read each page as the fix for one message.

   The design system is the one /guides/, /compare/ and /glossary/ use:
   legal.css, scan/scan.css, compare/compare.css and guides/guides.css,
   then this cluster's own errors.css.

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

const OUT = path.join(ROOT, "errors");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;

const { ERRORS, TODAY, MODIFIED, LAST_CHECKED } = require("./errors-pages.data.js");
const { ftMore } = require("./footer-more.js");
const { newsNav } = require("./footer-news.js");
const { ftBrand } = require("./footer-brand.js");
/* The scan count in the "live token scans" cross-links is read from the scan
   cluster, so a new /scan/ batch never leaves a stale number here. The data
   file carries %SCANS% where the number goes. */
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
const BUILD = "2026-12-12-errors120a";
let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function urlFor(slug) { return SITE + "/errors/" + slug + ".html"; }

/* ---------------- validation ---------------- */
const seenTitle = {}, seenDesc = {}, seenSlug = {};
const BANNED = [
  [/\$\s?AUTOCAT\s+holders?/i, "holder-count claim about $AUTOCAT"],
  [/\b\d[\d,.]{2,}\s*(holders|holder wallets)\b/i, "a holder count"],
  [/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i, "a promise"],
  [/41 (free )?tools/i, "old 41-tool copy"],
  [/\b\d{1,3}\s*(free|Free)\s+Solana\b/i, "a tool count in the adjective slot"]
];
ERRORS.forEach(p => {
  if (seenSlug[p.slug]) bad("duplicate slug " + p.slug);
  seenSlug[p.slug] = 1;
  if (!p.code) bad(p.slug + ": needs a short code label");
  if (!p.title || p.title.length < 40 || p.title.length > 78) bad(p.slug + ": title length " + (p.title || "").length);
  if (!p.desc || p.desc.length < 110 || p.desc.length > 200) bad(p.slug + ": description length " + (p.desc || "").length);
  if (seenTitle[p.title]) bad("duplicate title " + p.title);
  seenTitle[p.title] = 1;
  if (seenDesc[p.desc]) bad("duplicate description for " + p.slug);
  seenDesc[p.desc] = 1;
  if (!p.definition || p.definition.length < 100) bad(p.slug + ": definition is too short");
  if (!p.lede || p.lede.length < 180) bad(p.slug + ": lede is too short");
  if (!p.quick || !p.quick.lines || p.quick.lines.length !== 4) bad(p.slug + ": quick card needs four lines");
  if (!p.sections || p.sections.length < 5) bad(p.slug + ": needs at least five sections");
  if (!p.fix || !p.fix.steps || p.fix.steps.length < 4) bad(p.slug + ": needs four fix steps");
  (p.fix && p.fix.steps || []).forEach(s => { if (!s[1] || s[1].length < 40) bad(p.slug + ": a fix step is too short"); });
  if (!p.tools || p.tools.length !== 4) bad(p.slug + ": needs four tool cards");
  if (!p.faq || p.faq.length !== 4) bad(p.slug + ": needs four FAQ entries");
  (p.faq || []).forEach(q => { if (!q[1] || q[1].length < 80) bad(p.slug + ": FAQ answer too short"); });
  if (!p.related || p.related.length < 3) bad(p.slug + ": needs three related errors");
  (p.related || []).forEach(s => {
    if (!ERRORS.some(g => g.slug === s)) bad(p.slug + ": unknown related error " + s);
    if (s === p.slug) bad(p.slug + ": relates to itself");
  });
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
        <p class="ft-sub">The error is fixed. The next move is on the desk you already use.</p>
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

/* ---------------- the A-ADS sponsor row ---------------- */
/* 2026-12-12: the same unit and iframe the /dev/, /alternatives/ and
   /cheatsheets/ pages run, after the page's own content and above the
   footer, so nothing a visitor came for is covered. */
function sponsorRow() {
  return `<!-- ============ 💰 Sponsor row · A-ADS adaptive unit 2464504 ============
     The same unit and iframe the /dev/ tool pages run, after the page's own
     content and above the footer, so nothing a visitor came for is covered. -->
<!-- aads-adsense-review-temp-hidden · hidden until the Google AdSense review passes (1219b, 2026-12-19); unwrap this comment and restore the BEGIN/END comment markers to bring the sponsor row back
<section class="acsp-row" data-sponsor="aads-2464504" aria-label="Advertisement">
  <span class="acsp-tag">Advertisement</span>
  BEGIN AADS AD UNIT 2464504
  <div class="acsp-slot" id="aads-unit-2464504">
    <iframe data-aa='2464504' src='//acceptable.a-ads.com/2464504/?size=Adaptive' style='border:0; padding:0; height:auto; overflow:hidden;display:block;margin:auto' title="Sponsor banner" scrolling="no"></iframe>
  </div>
  END AADS AD UNIT 2464504
</section>
-->`;
}

/* ---------------- structured data ---------------- */
const APP = {
  "@type": "SoftwareApplication",
  name: "AutoCat — 176 Free Solana AI Tools",
  url: SITE + "/",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any browser",
  description: "A free, read-only Solana research terminal: 176 tools for contract risk, bundle and cluster forensics, pool depth, slippage and paper trading, with no wallet and no sign-up.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  isAccessibleForFree: true
};
const ORG = {
  "@type": "Organization",
  "@id": SITE + "/#org",
  name: "AutoCat",
  url: SITE + "/",
  logo: { "@type": "ImageObject", "@id": SITE + "/#logo", url: SITE + "/autocat_logo.png" },
  sameAs: ["https://x.com/autocat_ai", "https://t.me/autocat_sol", "https://t.me/autocat_sol_news"]
};
function ldFor(p) {
  const url = urlFor(p.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url: url,
        name: p.title,
        description: p.desc,
        isPartOf: { "@id": SITE + "/#website" },
        about: { "@type": "Thing", name: p.code + " — " + p.h1 },
        mainEntity: { "@id": url + "#howto" },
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
          { "@type": "ListItem", position: 2, name: "Errors", item: SITE + "/errors/" },
          { "@type": "ListItem", position: 3, name: p.code + " error", item: url }
        ]
      },
      {
        "@type": "HowTo",
        "@id": url + "#howto",
        name: p.fix.name,
        description: p.fix.intro,
        totalTime: "PT3M",
        inLanguage: "en",
        supply: [{ "@type": "HowToSupply", name: "The transaction signature or the error text" }],
        tool: [{ "@type": "HowToTool", name: "AutoCat — 176 free Solana tools" }],
        step: p.fix.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s[0],
          text: s[1],
          url: url + "#step-" + (i + 1)
        }))
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: p.faq.map(q => ({
          "@type": "Question", name: q[0],
          acceptedAnswer: { "@type": "Answer", text: q[1] }
        }))
      },
      Object.assign({}, APP, { "@id": url + "#app", inLanguage: "en", publisher: { "@id": SITE + "/#org" } }),
      ORG
    ]
  };
}

/* ---------------- head ---------------- */
function head(p) {
  const url = urlFor(p.slug);
  const t = esc(p.title), d = esc(p.desc);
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
<meta property="og:type" content="article">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/autocat-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat logo — Solana error codes">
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
<link rel="stylesheet" href="errors.css">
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
      <a href="/glossary/">Glossary</a>
      <a href="/errors/"${self ? ' aria-current="page"' : ' aria-current="true"'}>Errors</a>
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
      <a href="/errors/">Error codes</a>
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
  return `    <p class="disclaimer-box"><b>Not financial advice.</b> This page explains an error message and reads free public data. It is not a recommendation to buy, sell or hold anything, and no explanation here can see off-chain agreements or anyone's intent. Crypto assets are extremely volatile and you can lose everything you put in. Error text and fee figures were checked on ${LAST_CHECKED}; confirm the program id and the amounts in your own transaction. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>`;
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
    const th = b.table.head.map(h => `<th>${h}</th>`).join("");
    const rows = b.table.rows.map(r => `          <tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("\n");
    return `      <table>\n        <thead><tr>${th}</tr></thead>\n        <tbody>\n${rows}\n        </tbody>\n      </table>`;
  }
  bad("unknown block in " + JSON.stringify(b).slice(0, 60));
  return "";
}

/* ---------------- error chips ---------------- */
function errChips(current) {
  return ERRORS.map(t => {
    const cur = t.slug === current ? ' aria-current="page"' : "";
    return `      <a href="${t.slug}.html"${cur}><code>${esc(t.code)}</code> ${esc(t.short)}</a>`;
  }).join("\n");
}

/* ---------------- one error page ---------------- */
function page(p) {
  const sections = p.sections.map(s => `    <section class="cmp-section">
      <h2>${s.h2}</h2>
${s.blocks.map(renderBlock).join("\n")}
    </section>`).join("\n\n");

  const steps = p.fix.steps.map((s, i) =>
    `        <li id="step-${i + 1}"><b>${s[0]}.</b> ${s[1]}</li>`).join("\n");

  const tools = p.tools.map(t =>
    `        <div class="tool"><b><a href="${t[2]}">${t[0]}</a></b><span>${t[1]}</span></div>`).join("\n");

  const faqHtml = p.faq.map(q => `      <div class="qa"><b>${esc(q[0])}</b><p>${esc(q[1])}</p></div>`).join("\n");

  const related = p.related.map(s => {
    const g = ERRORS.filter(x => x.slug === s)[0];
    return `          <li><a href="${g.slug}.html"><b>${esc(g.code)} · ${esc(g.short)}</b><span>${esc(g.desc)}</span></a></li>`;
  }).join("\n");

  const toc = p.related.map(s => {
    const g = ERRORS.filter(x => x.slug === s)[0];
    return `      <a href="${g.slug}.html">${esc(g.short)}</a>`;
  }).join("\n");

  return `${head(p)}
<body>

${headerNav()}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><a href="/errors/">Errors</a><span class="sep">/</span><span>${esc(p.code)}</span>
    </nav>

    <div class="cmp-hero g-hero er-hero">
      <p class="lg-eyebrow">${esc(p.eyebrow)}</p>
      <h1>${esc(p.h1)}</h1>
      <p class="lg-meta">Checked ${LAST_CHECKED} · AutoCat research desk · free public data · no wallet, no sign-up</p>
      <p class="lg-lede">${esc(p.lede)}</p>
      <div class="cmp-badges">
        <span class="cmp-badge free">${esc(p.code)}</span>
        <span class="cmp-badge free">Fix in ${p.fix.steps.length} steps</span>
        <span class="cmp-badge free">176 tools · $0</span>
        <span class="cmp-badge free">No wallet</span>
      </div>
    </div>

    <!-- ======================= IN PLAIN WORDS ======================= -->
    <section class="er-def" aria-label="In plain words">
      <p class="er-def-k"><span class="dot" aria-hidden="true"></span>In plain words</p>
      <p class="er-def-b">${esc(p.definition)}</p>
    </section>

    <div class="toc">
${toc}
      <a href="/errors/">All ${ERRORS.length} errors</a>
      <a href="/glossary/">Glossary</a>
      <a href="/guides/">Guides</a>
      <a href="/scan/">Token scans</a>
    </div>

    <!-- ======================= SHORT ANSWER ======================= -->
    <section class="verdict" aria-label="The short answer">
      <p class="verdict-k"><span class="dot" aria-hidden="true"></span>The short answer</p>
      <h2>${p.quick.head}</h2>
      <ul>
${p.quick.lines.map(v => `        <li>${v}</li>`).join("\n")}
      </ul>
    </section>

${sections}

    <!-- ======================= THE FIX ======================= -->
    <section class="cmp-section" aria-label="The fix">
      <h2>${esc(p.fix.name)}</h2>
      <p>${esc(p.fix.intro)}</p>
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
        <a class="btn primary" href="https://autocatsol.com/?utm_source=errors">Open the free 176-tool terminal ($0) →</a>
        <a class="btn" href="/scan/">Live token scans →</a>
        <a class="btn ghost" href="https://t.me/autocat_sol_ai_bot?start=web_err" target="_blank" rel="noopener noreferrer">30 commands in Telegram ↗</a>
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
      <h2>${esc(p.code)}: questions people ask</h2>
${faqHtml}
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/?utm_source=errors">Run the free check →</a>
        <a class="btn" href="/errors/">All ${ERRORS.length} errors →</a>
      </div>
    </section>

    <!-- ======================= READ NEXT ======================= -->
    <section class="related-cmp" aria-label="Related errors">
      <h2>Read next</h2>
      <ul class="cmp-links">
${related}
          <li><a href="/errors/"><b>All ${ERRORS.length} errors</b><span>One page per message, with the fix and what it cannot tell you</span></a></li>
      </ul>
      <p class="fine">The <a href="/glossary/">glossary</a> defines the terms these errors use, the <a href="/guides/">guides</a> go deeper on the methods, and the <a href="/scan/">token scans</a> apply the checks to ${SCAN_COUNT} live tokens.</p>
    </section>

    <!-- ======================= ALL ERRORS ======================= -->
    <section class="er-az" aria-label="All errors">
      <h2>All ${ERRORS.length} errors, A–Z</h2>
      <div class="er-chips">
${errChips(p.slug)}
      </div>
    </section>

${disclaimer()}
  </div>
</main>

${sponsorRow()}

${footerNav()}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- the Telegram bot CTA for the hub (2026-12-17) ----------
   Playbook #06. The hub is the one page every one of the 120 error pages
   links, and it was the only page in the cluster with no door to the bot. The
   inner pages already carry the bot as a ghost button; they get their tag
   from the same round (#07, web_err) so the two read in one language.
   The 120 inner pages are NOT touched by this block: they keep their own
   markup and only their href gains the ?start= payload. */
function tgbCta() {
  return `    <!-- ======================= TELEGRAM BOT CTA ======================= -->
    <section class="tgb" aria-label="Open this in the Telegram bot">
      <p><b>🤖 Ask the bot instead of the search box.</b> Paste a mint for a 3-second rug read, or ask for /price, /trending and /fear — 30 commands, 176 free tools, no wallet and no sign-up.</p>
      <div class="tgb-row">
        <a class="tgb-go" data-tgbot href="https://t.me/autocat_sol_ai_bot?start=web_err" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="tgb-grp" data-tgbot href="https://t.me/autocat_sol_ai_bot?startgroup=true" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the hub ---------------- */
function hub() {
  const url = SITE + "/errors/";
  const title = "Solana and Developer Errors Explained: 120 Messages";
  const desc = "One hundred and twenty error messages decoded: Solana 0x1, 0x1770, 6001 and Anchor 101, the RPC codes, Node, HTTP, TLS, the errno table, SQLite and Python.";
  const GROUPS = [
    ["Amounts and fees", ["custom-program-error-0x1", "insufficient-funds-for-fee", "no-record-of-prior-credit", "insufficient-lamports-for-rent", "compute-budget-exceeded", "max-loaded-accounts-data-size-exceeded", "program-failed-to-complete", "unbalanced-instruction", "token-2022-transfer-fee-withheld"]],
    ["Accounts and tokens", ["account-not-initialized", "token-account-not-found", "account-owned-by-wrong-program", "account-frozen-error", "invalid-account-data", "incorrect-program-id", "account-already-in-use", "anchor-account-discriminator-mismatch-3002", "anchor-account-did-not-deserialize-3003", "token-error-0x4-owner-mismatch", "not-enough-account-keys", "account-borrow-failed", "token-2022-non-transferable", "token-mint-mismatch", "external-account-data-modified"]],
    ["Execution and simulation", ["transaction-simulation-failed", "slippage-tolerance-exceeded-6001", "custom-program-error-0x1770", "transaction-too-large", "transaction-not-confirmed", "jito-bundle-not-landed", "invalid-instruction-data", "token-2022-transfer-hook-failed", "pumpfun-transaction-failed", "jupiter-no-route-found", "call-depth-exceeded", "program-does-not-exist", "already-processed", "instruction-error-arithmetic-overflow", "instruction-error-reentrancy-not-allowed", "instruction-error-account-not-executable", "anchor-instruction-fallback-not-found-101", "sanitize-failure", "sqlite-busy-database-is-locked", "sqlite-constraint-unique"]],
    ["Network and RPC", ["blockhash-not-found-expired", "rpc-429-rate-limit", "solana-rpc-504-gateway-timeout", "address-lookup-table-not-found", "network-request-failed", "node-is-behind", "rpc-403-forbidden", "transaction-expired-nonce", "json-rpc-method-not-found-32601", "json-rpc-invalid-params-32602", "block-not-available-for-slot-32004", "unsupported-transaction-version-32015", "transaction-history-not-available-32011", "json-rpc-internal-error-32603"]],
    ["Signing and program constraints", ["signature-verification-failed", "wallet-sign-transaction-error", "wallet-not-connected-error", "send-transaction-error", "unknown-signer-error", "anchor-constraint-seeds-2006", "anchor-constraint-mut-2000", "anchor-constraint-signer-2002", "missing-required-signature", "invalid-seeds", "wallet-not-ready-error", "anchor-error-account-space-2019", "anchor-constraint-raw-2003", "privilege-escalation-error"]],
    ["Browser, build and scheduler", ["btoa-latin1-invalidcharactererror", "base58-non-base58-character", "json-unexpected-token-lt", "json-unexpected-string-in-json", "jwt-malformed-invalid-signature", "pdf-header-not-found", "failed-to-fetch", "module-not-found-cant-resolve", "err-module-not-found-esm", "hydration-failed-text-content", "window-is-not-defined", "assignment-to-constant-variable", "domexception-the-operation-was-aborted", "eaddrinuse-address-already-in-use", "cron-invalid-field", "json-unexpected-end-of-input", "maximum-call-stack-size-exceeded", "cannot-read-properties-of-undefined", "enoent-no-such-file-or-directory", "rangeerror-invalid-time-value", "err-ossl-evp-unsupported", "javascript-heap-out-of-memory", "chunk-load-error", "python-unicodedecodeerror", "python-keyerror"]],
    ["TCP, HTTP and TLS", ["econnreset", "etimedout", "err-connection-refused", "cors-missing-allow-origin", "http-413-payload-too-large", "http-405-method-not-allowed", "err-cert-date-invalid", "eaddrnotavail-cannot-assign-requested-address", "enetunreach-network-is-unreachable", "epipe-broken-pipe", "http-431-request-header-fields-too-large"]],
    ["Files, processes and descriptors", ["enoexec-exec-format-error", "enotdir-not-a-directory", "erofs-read-only-file-system", "exdev-cross-device-link", "enospc-no-space-left-on-device", "emfile-too-many-open-files", "eexist-file-exists", "eacces-permission-denied", "enametoolong-file-name-too-long", "esrch-no-such-process", "efbig-file-too-large", "espipe-illegal-seek"]]
  ];
  const HUB_FAQ = [
    ["Where do I find the program id in a Solana error?", "In Phantom open the transaction details and follow the explorer link; on Solscan the instruction that failed is expanded and its program id is shown next to the error. The program id decides which page here applies, because the same code number means different things in different programs."],
    ["Does a failed Solana transaction cost anything?", "The network fee — 5,000 lamports per signature plus whatever priority fee the transaction set. State changes are rolled back, so nothing is transferred or swapped. An expired transaction that never reached a leader is the exception: it was never processed, so it is not charged."],
    ["Can I fix these errors without connecting a wallet?", "Yes. Every page here explains the error and the on-chain check without a wallet: read the mint, the token account, the pool and the transaction in an explorer, or use AutoCat's free panels. A wallet is only needed when you send the corrected transaction."],
    ["Which error should I read first?", "Start with the message text: 0x1 is an amount problem, 6001 (or 0x1771) is a price problem, \"Transaction simulation failed\" is the wallet's preflight refusing to send, \"TokenAccountNotFoundError\" is a missing token account, and 429 is a rate limit from the RPC rather than from the chain. Each page starts with the one-sentence version before the detail."]
  ];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        url: url,
        name: "Error messages explained",
        description: desc,
        isPartOf: { "@id": SITE + "/#website" },
        inLanguage: "en",
        datePublished: TODAY,
        dateModified: MODIFIED,
        breadcrumb: { "@id": url + "#breadcrumb" },
        mainEntity: { "@id": url + "#list" }
      },
      {
        "@type": "ItemList",
        "@id": url + "#list",
        name: "Error messages",
        numberOfItems: ERRORS.length,
        itemListElement: ERRORS.map((p, i) => ({
          "@type": "ListItem", position: i + 1, name: p.code + " — " + p.title, url: urlFor(p.slug)
        }))
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: HUB_FAQ.map(q => ({
          "@type": "Question", name: q[0],
          acceptedAnswer: { "@type": "Answer", text: q[1] }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Solana errors", item: url }
        ]
      },
      Object.assign({}, APP, { "@id": url + "#app", inLanguage: "en", publisher: { "@id": SITE + "/#org" } }),
      ORG
    ]
  };

  const cards = ERRORS.map(p => `        <li><a class="hub-card" href="${p.slug}.html">
          <span class="hk">${esc(p.eyebrow)}</span>
          <b><code>${esc(p.code)}</code> ${esc(p.short)}</b>
          <p>${esc(p.definition)}</p>
          <span class="go">Read the fix →</span>
        </a></li>`).join("\n");

  const groups = GROUPS.map(g => {
    const items = g[1].map(s => ERRORS.filter(x => x.slug === s)[0].code).join(" · ");
    return `        <div class="er-group"><b>${g[0]}</b><span>${items}</span></div>`;
  }).join("\n");

  const faqHtml = HUB_FAQ.map(q => `      <div class="qa"><b>${esc(q[0])}</b><p>${esc(q[1])}</p></div>`).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="solana error codes, custom program error, slippage tolerance exceeded, blockhash not found, accountnotinitialized, accountfrozen, solana transaction failed, solana rpc 429, btoa latin1, unexpected token in json, unexpected string in json, jwt malformed, non-base58 character, invalid pdf structure, bad minute crontab, failed to fetch, module not found, err_module_not_found, hydration failed, eaddrinuse, unexpected end of json input, err_connection_refused, cors policy, maximum call stack size exceeded, enoent, invalid time value, digital envelope routines, javascript heap out of memory, chunkloaderror, econnreset, socket hang up, etimedout, 413 payload too large, 405 method not allowed, window is not defined, assignment to constant variable, aborterror, err_cert_date_invalid, enoexec, exec format error, enotdir, not a directory, erofs, read-only file system, exdev, invalid cross-device link, eaddrnotavail, cannot assign requested address, enetunreach, network is unreachable, sqlite_busy, database is locked, enospc, no space left on device, epipe, broken pipe, emfile, too many open files, eexist, file exists, eacces, permission denied, enametoolong, file name too long, esrch, no such process, efbig, file too large, espipe, illegal seek, unicodedecodeerror, invalid start byte, keyerror, unique constraint failed, 431 request header fields too large">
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
<meta property="og:image:alt" content="AutoCat logo — Solana error codes">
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
<link rel="stylesheet" href="errors.css">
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
      <a href="/">AutoCat</a><span class="sep">/</span><span>Errors</span>
    </nav>
    <div class="cmp-hero g-hero er-hero">
      <p class="lg-eyebrow">Error codes · ${ERRORS.length} messages · free public data</p>
      <h1>The message is the diagnosis</h1>
      <p class="lg-meta">Checked ${LAST_CHECKED} · AutoCat research desk · every explanation runs on free public data · no wallet, no sign-up</p>
      <p class="lg-lede">Most Solana failures are five or six conditions wearing a hundred different sentences. This dictionary takes the hundred and twenty messages people search for most — from 0x1 and custom program error 0x1770 (6000) to slippage 6001, a failed simulation, a missing token account, an Anchor seed, space, mut or discriminator mismatch, an account whose layout will not parse (3003), a token account whose owner signature is missing (0x4), a program that is not deployed on this cluster, a wallet that would not sign, a keypair with no signature slot, a fee the payer could not cover, a Jito bundle that never landed, a Token-2022 fee or hook, a 403 from an RPC, a used durable nonce and a CPI that ran too deep, and the developer-side messages the RPC layer answers before any program runs: AlreadyProcessed, Anchor 101, ArithmeticOverflow, ReentrancyNotAllowed, AccountNotExecutable and the JSON-RPC codes -32601, -32602, -32603, -32004, -32011 and -32015, plus the load-time caps that stop a wide transaction before it starts (SanitizeFailure, MaxLoadedAccountsDataSizeExceeded), Anchor 2003 ConstraintRaw and the ownership rule behind ExternalAccountDataModified — says what each one actually checks, and gives the fix in the order the runtime checks it, plus the part a fix cannot tell you: whether the token is worth the trade at all. The last thirty pages leave the chain for the layer the /dev/ tools answer: the Latin1 limit in btoa, a JSON parse that met an HTML page, an unexpected string where a comma belonged, a malformed JWT against an invalid signature, a non-base58 character, a PDF without its header, a cron field a scheduler will not read, Failed to fetch, Module not found and ERR_MODULE_NOT_FOUND, Hydration failed, window is not defined, a reassigned const, EADDRINUSE, ECONNRESET, ETIMEDOUT, 413, 405 and an expired certificate — each with the layer it comes from and the fix that layer allows. The last ten leave the application for the operating system underneath it: a file the kernel will not start (ENOEXEC, errno 8), a path that walks through a file (ENOTDIR, 20), a read-only mount (EROFS, 30), a link across two file systems (EXDEV, 18), a local address that is not on this host (EADDRNOTAVAIL, 99), a network with no route (ENETUNREACH, 101), a locked SQLite database (SQLITE_BUSY, 5), a file system with no room (ENOSPC, 28), a pipe whose reader left (EPIPE, 32) and a process out of file descriptors (EMFILE, 24) — and the last twenty stay in that layer while widening it: the second table of errnos (EEXIST 17, EACCES 13, ENAMETOOLONG 36, ESRCH 3, EFBIG 27, ESPIPE 29), Python's UnicodeDecodeError with its four reasons and the byte it names, its KeyError with the key printed as a repr, SQLite's UNIQUE constraint with the column and the extended code, and HTTP 431 with the exact header boundary two servers answered here — every number measured in a container rather than copied from a thread.</p>
      <div class="cmp-badges">
        <span class="cmp-badge free">${ERRORS.length} errors</span>
        <span class="cmp-badge free">176 tools · $0</span>
        <span class="cmp-badge free">No wallet</span>
        <span class="cmp-badge free">No sign-up</span>
      </div>
    </div>

    <section class="cmp-section">
      <h2>Pick the message you got</h2>
      <ul class="hub-grid">
${cards}
      </ul>
    </section>

    <section class="cmp-section">
      <h2>How to read a Solana error</h2>
      <p>An error line has three parts and only one of them is the code: the instruction index tells you where in the transaction it failed, the program id tells you which program judged it, and the code tells you what that program decided. Two of the three are usually visible in the wallet, and all three are visible in an explorer.</p>
      <p>That is why \"Custom program error: 0x1\" is not one error: the same number is a lamport shortfall in the System Program and a token shortfall in the SPL Token program. Read the program before you read the number, and half of these pages resolve in a glance.</p>
      <div class="er-groups">
${groups}
      </div>
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/?utm_source=errors">Open the free 176-tool terminal ($0) →</a>
        <a class="btn" href="/scan/">Live token scans →</a>
        <a class="btn" href="/guides/">The long guides →</a>
        <a class="btn ghost" href="/glossary/">Solana glossary →</a>
      </div>
      <p class="fine">Free public data only. No page here asks for a wallet, an RPC key or an email, and none of them can spend anything.</p>
    </section>

    <section class="article">
      <h2>Questions about error messages</h2>
${faqHtml}
    </section>

    <section class="er-az" aria-label="All errors">
      <h2>All ${ERRORS.length} errors, A–Z</h2>
      <div class="er-chips">
${errChips(null)}
      </div>
    </section>

${tgbCta()}

${fastTrade()}

${disclaimer()}
  </div>
</main>

${sponsorRow()}

${footerNav()}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- errors.css ---------------- */
function css() {
  return `/* AutoCat — styles for the /errors/ cluster.
   Loaded after legal.css, scan.css, compare.css and guides.css, so the
   palette, the article styles, the ⚡ Fast Trade & Snipe bar and the card
   furniture are all shared. Only what is specific to an error lives here. */
:root{--max:1040px}

/* the hero names a message, not a product: keep the headline short */
.er-hero h1{max-width:26ch;overflow-wrap:anywhere}
.er-hero .lg-lede{max-width:78ch}

/* the plain-words card sits above the fold and carries the sentence
   Google reads as the page's summary */
.er-def{border:1px solid rgba(20,241,149,.28);border-radius:18px;padding:15px 18px 14px;margin:22px 0 0;
  background:linear-gradient(180deg,rgba(20,241,149,.09),rgba(20,241,149,.025))}
.er-def-k{display:flex;align-items:center;gap:8px;margin:0 0 7px;font-family:var(--mono);font-size:10px;
  font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#9BF3CB}
.er-def-k .dot{width:7px;height:7px;border-radius:50%;background:var(--green,#14F195);box-shadow:0 0 10px 2px rgba(20,241,149,.6)}
.er-def-b{margin:0;font-size:16px;line-height:1.62;color:var(--text)}

/* an error code is read as a code, not as prose */
.er-hero .cmp-badge code,
.hub-card code,
.er-chips code{font-family:var(--mono);font-weight:800;letter-spacing:0}
.er-hero .cmp-badge:first-child{color:#06040F;background:var(--green,#14F195);border-color:transparent}

/* the chip wall: every message on every page */
.er-az{border-top:1px solid var(--line-soft);margin-top:34px;padding-top:22px}
.er-az h2{margin-top:0;font-size:19px}
.er-chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.er-chips a{font-family:var(--mono);font-size:11.5px;font-weight:700;padding:6px 10px;border-radius:999px;
  border:1px solid var(--line-soft);background:rgba(255,255,255,.035);color:var(--muted)}
.er-chips a code{font-size:11px;color:inherit}
.er-chips a:hover,.er-chips a:focus-visible{color:var(--text);border-color:rgba(20,241,149,.5);text-decoration:none}
.er-chips a[aria-current="page"]{color:#06040F;background:var(--green,#14F195);border-color:transparent}

/* the hub's groups: four rows that say which messages belong together */
.er-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:9px;margin:16px 0 0}
.er-group{border:1px solid var(--line-soft);border-radius:13px;padding:11px 13px;background:rgba(255,255,255,.02)}
.er-group b{display:block;font-size:13px;color:var(--text)}
.er-group span{display:block;margin-top:4px;font-family:var(--mono);font-size:11.5px;line-height:1.6;color:var(--muted-2)}

/* a table in an error page is a cause table: keep the first column readable */
.cmp-section table th:first-child,
.cmp-section table td:first-child{min-width:9em}

/* a program id, a hash or a base58 address is one unbreakable word */
.er-def-b,.cmp-section p,.cmp-section li,.steps li,.qa p,.hub-card p{overflow-wrap:anywhere}

/* inline code inside a narrow column breaks instead of widening the page:
   a fully qualified call like PublicKey.findProgramAddressSync(...) is
   wider than a 375px viewport on its own */
.er-def-b code,.verdict code,.cmp-section code,.steps code,.qa code{overflow-wrap:anywhere;word-break:break-word}

/* the fix list deep-links each step so the HowTo markup has a target */
.steps li[id]{scroll-margin-top:80px}

/* ---------- A-ADS sponsor row (the same rules /dev/, /alternatives/ and
   /cheatsheets/ carry) ---------- */
.acsp-row{max-width:1120px;margin:34px auto 0;padding:0 16px;overflow:hidden}
.acsp-tag{display:block;margin:0 0 8px;text-align:center;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.55}
.acsp-slot{display:block;width:100%;max-width:100%;min-height:150px;overflow:hidden}
.acsp-slot iframe{display:block;width:70%;max-width:100%;min-height:150px;margin:0 auto}

@media (max-width:560px){
  .er-hero h1{max-width:none}
  .er-def{padding:13px 14px 12px}
  .er-def-b{font-size:15px}
  .acsp-row{margin-top:26px;padding:0 12px}
  .acsp-slot iframe{width:100%}
  .cmp-section table th:first-child,
  .cmp-section table td:first-child{min-width:0}
  /* a 44-character program id in a cell is wider than a phone: let it wrap */
  .cmp-section table th,
  .cmp-section table td{overflow-wrap:anywhere}
}
`;
}

/* ---------------- sitemap (insert missing rows, keep everything else) ---------------- */
function sitemapEntries() {
  return [{ loc: SITE + "/errors/", priority: "0.9" }].concat(
    ERRORS.map(p => ({ loc: urlFor(p.slug).replace(/\.html$/, ""), priority: "0.7" }))
  );
}
function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const missing = sitemapEntries().filter(e => xml.indexOf("<loc>" + e.loc + "</loc>") === -1);
  if (!missing.length) { console.log("  = sitemap already lists the error cluster"); return; }
  const block = missing.map(e => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join("\n");
  if (xml.indexOf("</urlset>") === -1) { bad("sitemap.xml has no </urlset>"); return; }
  /* Insert after the error cluster's own rows, not at the end of the file: the
     scan builder writes the error block inside its row list, ahead of the
     hand-written landing rows, and a rebuild has to reproduce this file byte
     for byte. With no error row present yet, the end of the file is the only
     safe place. */
  let at = -1, from = 0;
  for (;;) {
    const i = xml.indexOf("<loc>" + SITE + "/errors/", from);
    if (i === -1) break;
    const close = xml.indexOf("</url>", i);
    if (close === -1) break;
    at = close + "</url>".length;
    from = at;
  }
  if (at === -1) {
    xml = xml.replace(/(\s*)<\/urlset>/, "\n" + block + "\n</urlset>");
  } else {
    xml = xml.slice(0, at) + "\n" + block + xml.slice(at);
  }
  if (!CHECK_ONLY) { writeCanonical(file, xml); console.log("  + sitemap.xml (" + missing.length + " error URLs)"); }
}

/* ---------------- index.html footer row ---------------- */
function footerRow() {
  const picks = ["custom-program-error-0x1", "slippage-tolerance-exceeded-6001", "blockhash-not-found-expired", "account-not-initialized", "account-frozen-error", "rpc-429-rate-limit"];
  const chips = picks.map(s => {
    const t = ERRORS.filter(x => x.slug === s)[0];
    return `      <a href="errors/${t.slug}.html">${esc(t.code)}</a>`;
  }).join("\n");
  return `    <div class="foot-scans" aria-label="Solana error codes">
      <span class="fb-label">Solana Error Codes</span>
${chips}
      <a class="all" href="errors/">All ${ERRORS.length} errors →</a>
    </div>

`;
}
function updateIndexFooter() {
  const file = path.join(ROOT, "index.html");
  let html = fs.readFileSync(file, "utf8");
  const block = footerRow();
  if (html.indexOf('aria-label="Solana error codes"') !== -1) {
    /* refresh in place, so a later batch of errors re-labels the row */
    const re = /[ \t]*<div class="foot-scans" aria-label="Solana error codes">[\s\S]*?<\/div>\n\n/;
    if (re.test(html) && html.replace(re, block) === html) { console.log("  = index.html already has the error footer row"); return; }
    const next = html.replace(re, block);
    if (next === html) { bad("index.html error footer row could not be refreshed"); return; }
    if (!CHECK_ONLY) { writeCanonical(file, next); console.log("  ~ index.html error footer row"); }
    return;
  }
  /* sit it after the glossary row and above the token-scan rows: the scan
     builder rewrites its own two rows from the "Popular Solana token scans"
     anchor downward, so anything above that anchor survives a scan rebuild. */
  const anchor = '    <div class="foot-scans" aria-label="Popular Solana token scans">';
  if (html.indexOf(anchor) === -1) { bad("index.html footer anchor not found"); return; }
  html = html.replace(anchor, footerRow() + anchor);
  if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  + index.html error footer row"); }
}

/* ---------------- guides.html card ---------------- */
function guidesCard() {
  const chips = ERRORS.map(p => `        <a href="errors/${p.slug}.html"><code>${esc(p.code)}</code></a>`).join("\n");
  return `    <!-- errors-card:start -->
    <section class="card" aria-label="Solana error codes">
      <h2 class="h3">When the transaction fails, the message is a diagnosis</h2>
      <p>One hundred and twenty error messages decoded in the order the runtime checks them: too few lamports or tokens (0x1), custom program error 0x1770 (6000), a transaction the fee payer cannot fund, an address that already exists, an account that was never funded, slippage beyond tolerance (6001 / 0x1771), a failed simulation, a rejected or failed wallet signature, a send the RPC refused, an expired blockhash, an uninitialised or missing token account, the owner field disagreeing with the signer (token 0x4), Token vs Token-2022, a compute limit, rent, the 1232-byte packet limit, a frozen account, a signature that does not match, a missing address lookup table, an Anchor seed, mut, signer, space (2019), discriminator (3002) or deserialize (3003) mismatch, a Jito bundle that never landed, RPC 403, 429 and 504, a stale node, a used durable nonce, an instruction whose data would not parse, a missing signer, a short account list, an unbalanced lamport move, a double borrow, invalid seeds, a WalletNotReady wallet, a keypair with no signature slot, a program that is not deployed on the cluster, a CPI deeper than four, an instruction that widened a privilege, a signed transaction the bank had already processed, an Anchor discriminator that matched no handler (101), an arithmetic operation that exceeded its type, a CPI that re-entered a program already on the stack, a program account that holds no code, the load-time caps that stop a wide or malformed transaction before it starts (SanitizeFailure, MaxLoadedAccountsDataSizeExceeded), Anchor 2003 ConstraintRaw, the ownership rule behind ExternalAccountDataModified, and the JSON-RPC answers a request meets before any program runs (-32601 method not found, -32602 invalid params, -32603 internal error, -32004 block not available, -32011 history not available, -32015 unsupported transaction version). The last thirty are the messages the /dev/ tools and the network answer instead of the chain: btoa refusing a character above U+00FF, JSON.parse meeting an HTML page or an empty body, a JWT that is not three base64url segments, a base58 string holding 0, O, I or l, a file without a %PDF header, a cron field outside its range, fetch rejecting without a status, a module the resolver cannot find, a first render that disagreed with the server, a port another process already holds, a refused TCP connection, the CORS check on a cross-origin response, the call stack, a property read on undefined, ENOENT, a Date holding NaN, an MD4 request to OpenSSL 3, the heap limit, a chunk a deploy replaced, an ES module specifier that resolved to nothing, a TCP reset, a connect that timed out after 133 seconds, a 413 and a 405 from the layers that enforce them, window read in a context with no browser, a reassigned const, an abort that was deliberate, a string where JSON wanted a comma, and a certificate outside its validity window. The final ten step off the application layer entirely: a 0755 file the kernel will not start because it has no shebang and no usable program header (ENOEXEC, errno 8), a path that walks through a regular file (ENOTDIR, 20), a mount that is read-only before any permission is checked (EROFS, 30), a hard link or rename across two file systems (EXDEV, 18), a bind to an address this host does not own (EADDRNOTAVAIL, 99), a destination with no route (ENETUNREACH, 101), a second writer past its busy timeout on a locked SQLite database (SQLITE_BUSY, 5), a write that reached a file system with no room (ENOSPC, 28), a pipe whose reader had closed (EPIPE, 32), and a process holding every file descriptor its limit allows (EMFILE, 24). Each page gives the fix and what the fix cannot prove.</p>
      <div class="toc">
${chips}
        <a href="errors/">All ${ERRORS.length} errors</a>
      </div>
    </section>
    <!-- errors-card:end -->

`;
}
function updateGuides() {
  const file = path.join(ROOT, "guides.html");
  let html = fs.readFileSync(file, "utf8");
  const startMark = "<!-- errors-card:start -->";
  const endMark = "<!-- errors-card:end -->";
  const start = html.indexOf(startMark);
  const end = html.indexOf(endMark);
  if (start !== -1 && end !== -1) {
    const current = html.slice(start, end + endMark.length).replace(/\s+$/, "");
    const next = guidesCard().replace(/^\s+/, "").replace(/\s+$/, "");
    if (current === next) { console.log("  = guides.html already links the error hub"); return; }
        if (!CHECK_ONLY) {
      writeCanonical(file, html.slice(0, start) + next + html.slice(end + endMark.length));
      console.log("  ~ guides.html error card");
    }
    return;
  }
  if (html.indexOf('aria-label="Solana error codes"') !== -1) {
    /* adopt the card an earlier run wrote without markers */
    const at = html.indexOf('    <section class="card" aria-label="Solana error codes">');
    const close = at === -1 ? -1 : html.indexOf("</section>", at);
    if (close === -1) { bad("guides.html error card is not closed"); return; }
    const next = guidesCard().replace(/^\s+/, "").replace(/\s+$/, "");
    if (!CHECK_ONLY) {
      writeCanonical(file, html.slice(0, at) + next + html.slice(close + "</section>".length));
      console.log("  ~ guides.html error card");
    }
    return;
  }
  /* after the glossary card: the scan builder only rewrites the token-scan
     .toc above this point, so a card here survives its rebuilds. */
  const anchor = '    <!-- ============================ GUIDE 1 ============================ -->';
  if (html.indexOf(anchor) === -1) { bad("guides.html anchor not found"); return; }
  html = html.replace(anchor, guidesCard() + anchor);
  if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  + guides.html error card"); }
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
console.log("data ok: " + ERRORS.length + " errors");

if (!CHECK_ONLY) {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  ERRORS.forEach(p => {
    writeCanonical(path.join(OUT, p.slug + ".html"), canonicalHrefs(fillScans(page(p))));
    console.log("  + errors/" + p.slug + ".html");
  });
  writeCanonical(path.join(OUT, "index.html"), canonicalHrefs(fillScans(hub())));
  console.log("  + errors/index.html");
  writeCanonical(path.join(OUT, "errors.css"), css());
  console.log("  + errors/errors.css");
}
updateSitemap();
updateIndexFooter();
updateGuides();
console.log("\ndone: " + ERRORS.length + " error pages + hub" + (CHECK_ONLY ? " (check only)" : ""));
