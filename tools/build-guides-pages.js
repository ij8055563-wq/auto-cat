#!/usr/bin/env node
/* =====================================================================
   Builds the /guides/ long-tail SEO cluster.

     node tools/build-guides-pages.js            # write pages, hub, sitemap, footer row
     node tools/build-guides-pages.js --check    # validate only, no writes

   What it writes:
     guides/<slug>.html   forty-seven long-tail guides (data: tools/guides-pages.data.js
                          and its batch2-7 files)
     guides/index.html    the guide hub
     guides/guides.css    the guide-only styles (shared palette, shared chrome)
     sitemap.xml          ensures one <url> per guide + the hub (idempotent)
     index.html           a "Free Solana Guides" footer row (idempotent)

   Every page is static: no script, no wallet, no live feed. Structured data
   on each page is a WebPage + BreadcrumbList + HowTo + FAQPage +
   SoftwareApplication graph, which is what Google reads for the step-by-step
   and question rich results the brief asks for (playbook #123).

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

const OUT = path.join(ROOT, "guides");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;

const { GUIDES, TODAY, PUBLISHED, LAST_CHECKED, MODIFIED } = require("./guides-pages.data.js");
const { TERMS } = require("./glossary-pages.data.js");
const { GUIDES_INTL, LANGS, HUBS, intlAltsFor } = require("./guides-intl.data.js");
const { ftMore } = require("./footer-more.js");
const { newsNav } = require("./footer-news.js");
const { ftBrand } = require("./footer-brand.js");

/* the token pages people look up most (playbook #176-200): the guide and
   comparison clusters point back at them, so the /scan/ cluster is part of
   the same loop rather than a dead end reached only from the home page */
const POPULAR_SCANS = ["sol", "bonk", "wif", "pengu", "usdc", "trump", "popcat"];

const SITE = "https://autocatsol.com";
const BUILD = "2026-12-17-guides47a";
let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function urlFor(slug) { return SITE + "/guides/" + slug + ".html"; }

/* ---------------- validation ---------------- */
const seenTitle = {}, seenDesc = {}, seenSlug = {};
const BANNED = [
  [/\$\s?AUTOCAT\s+holders?/i, "holder-count claim about $AUTOCAT"],
  [/\b\d[\d,.]{2,}\s*(holders|holder wallets)\b/i, "a holder count"],
  [/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i, "a promise"],
  [/41 (free )?tools/i, "old 41-tool copy"]
];
GUIDES.forEach(p => {
  if (seenSlug[p.slug]) bad("duplicate slug " + p.slug);
  seenSlug[p.slug] = 1;
  if (!p.title || p.title.length < 40 || p.title.length > 75) bad(p.slug + ": title length " + (p.title || "").length);
  if (!p.desc || p.desc.length < 110 || p.desc.length > 200) bad(p.slug + ": description length " + (p.desc || "").length);
  if (seenTitle[p.title]) bad("duplicate title " + p.title);
  seenTitle[p.title] = 1;
  if (seenDesc[p.desc]) bad("duplicate description for " + p.slug);
  seenDesc[p.desc] = 1;
  if (!p.faq || p.faq.length !== 4) bad(p.slug + ": needs four FAQ entries");
  if (!p.sections || p.sections.length < 5) bad(p.slug + ": needs at least five sections");
  if (!p.howto || !p.howto.steps || p.howto.steps.length < 4) bad(p.slug + ": needs four HowTo steps");
  if (!p.tools || p.tools.length < 4) bad(p.slug + ": needs four tool cards");
  if (!p.quick || !p.quick.lines || p.quick.lines.length !== 4) bad(p.slug + ": quick card needs four lines");
  if (!p.seeAlso || p.seeAlso.length < 3) bad(p.slug + ": needs three see-also guides");
  (p.seeAlso || []).forEach(s => { if (!GUIDES.some(g => g.slug === s)) bad(p.slug + ": unknown see-also " + s); });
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
        <p class="ft-sub">Read the guide, then trade it on the desk you already use.</p>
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

/* ---------------- partner note ---------------- */
/* One affiliate box, on the two guides whose subject is a signature or a
   check made over a network the reader does not administer. The links are
   Nord Security's own tracking links, served from go.nordvpn.net /
   go.nordpass.io; each one opens in a new tab with
   rel="sponsored noopener noreferrer", and the note under it states the
   commission on the page. No banner, no image, no script, no claim that the
   product does the guide's job for the reader — the copy says the opposite. */
const PARTNER = {
  vpn: {
    k: "Partner · Network",
    href: "https://go.nordvpn.net/aff_c?offer_id=15&amp;aff_id=163146&amp;url_id=23180",
    btn: "See NordVPN ↗",
    product: "NordVPN"
  }
};
const PARTNER_COPY = {
  "solana-wallet-drainer-signatures": {
    h: "The drainer needs your signature. The page that asks for it arrives over a network.",
    p: "Nothing here replaces the domain check and a VPN does not stop a drainer or turn a lookalike into the real site. What NordVPN changes is the line between your device and the page you are reading: on a hotspot, a coworking Wi-Fi or a hotel router, traffic goes through an encrypted tunnel to the VPN server, so the network in front of you sees that tunnel instead of the sites and endpoints you open."
  },
  "solana-token-check-before-buying": {
    h: "Where you run the check changes who can watch it",
    p: "Every check in this guide reads public data, so it is safe to run anywhere — the accounts and sites you sign into around it are not. NordVPN encrypts the traffic between your device and its server, which matters most on a café, airport or hotel network you do not administer. It does not make a token safe and it does not replace a single step below; it only keeps the network in front of you from reading the connection."
  }
};
function partner(p) {
  if (!p.partner) return "";
  const c = PARTNER[p.partner];
  const t = PARTNER_COPY[p.slug];
  if (!c || !t) { bad(p.slug + ": partner note has no copy"); return ""; }
  return `    <!-- ======================= PARTNER ======================= -->
    <aside class="prtn" aria-label="Partner">
      <p class="prtn-k">${c.k}</p>
      <div>
        <h3>${t.h}</h3>
        <p>${t.p}</p>
      </div>
      <a class="prtn-btn" href="${c.href}" target="_blank" rel="sponsored noopener noreferrer">${c.btn}</a>
      <p class="prtn-note">Affiliate link · AutoCat earns a commission if you subscribe, and what you pay is unchanged. This guide works without it.</p>
    </aside>`;
}

/* ---------------- structured data ---------------- */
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
        about: { "@type": "Thing", name: p.key + " on Solana", description: p.h1 },
        inLanguage: "en",
        /* a page added on a later day reports that day, not the day the first
           guide shipped; a rebuild that edits an old page moves only its
           dateModified, because its copy was not re-read. */
        datePublished: p.date || TODAY,
        dateModified: p.modified || MODIFIED,
        breadcrumb: { "@id": url + "#breadcrumb" },
        primaryImageOfPage: { "@id": SITE + "/#logo" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Guides", item: SITE + "/guides/" },
          { "@type": "ListItem", position: 3, name: p.h1, item: url }
        ]
      },
      {
        "@type": "HowTo",
        "@id": url + "#howto",
        name: p.howto.name,
        description: p.howto.description,
        totalTime: p.howto.totalTime,
        inLanguage: "en",
        supply: [{ "@type": "HowToSupply", name: "A Solana contract address" }],
        tool: [{ "@type": "HowToTool", name: "AutoCat — free 176-tool Solana research terminal" }],
        step: p.howto.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.name,
          text: s.text,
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
        featureList: [
          "RugCheck contract risk, mint and freeze authority",
          "Bundle X-ray and wallet funding trace",
          "Whale cluster map and sell-impact simulator",
          "Pool-depth ladder and slippage simulator",
          "Net-ROI calculator and 8-point pre-trade gate",
          "30 Telegram commands and a $10,000 paper arena"
        ],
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
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t} | AutoCat</title>
<meta name="description" content="${d}">
<meta name="keywords" content="${esc(p.keywords)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
${altTagsFor("/guides/" + p.slug + ".html")}
<meta property="og:type" content="article">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/autocat-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat logo — 176 free Solana AI tools">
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
<link rel="stylesheet" href="guides.css">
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
      <a href="/guides/"${self ? ' aria-current="page"' : ' aria-current="true"'}>Guides</a>
      <a href="/glossary/">Glossary</a>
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
function disclaimer(p) {
  return `    <p class="disclaimer-box"><b>Not financial advice.</b> This guide is educational and reads free public data. It is not a recommendation to buy, sell or hold anything, and it cannot see off-chain agreements, future unlocks or anyone's intent. Crypto assets are extremely volatile and you can lose everything you put in. Figures used as examples are illustrative and were checked on ${(p && p.checked) || LAST_CHECKED}; check each pool and each mint yourself before you act.</p>`;
}

/* ---------------- the A-ADS sponsor row ---------------- */
/* 2026-12-12: the same unit and iframe the /dev/, /alternatives/, /cheatsheets/,
   /errors/ and /qa/ pages run, after the page's own content and above the
   footer, so nothing a visitor came for is covered. The markup is copied
   character for character from tools/build-errors-pages.js so an audit of the
   site finds one shape rather than a sixth variant. */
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

/* ---------------- blocks ---------------- */
function renderBlock(b) {
  if (b.p !== undefined) return `      <p>${b.p}</p>`;
  if (b.h3 !== undefined) return `      <h3>${b.h3}</h3>`;
  if (b.ul) return `      <ul>\n${b.ul.map(x => `        <li>${x}</li>`).join("\n")}\n      </ul>`;
  if (b.ol) return `      <ol>\n${b.ol.map(x => `        <li>${x}</li>`).join("\n")}\n      </ol>`;
  if (b.note !== undefined) return `      <div class="note"><p>${b.note}</p></div>`;
  if (b.warn !== undefined) return `      <div class="warn"><p>${b.warn}</p></div>`;
  if (b.fine !== undefined) return `      <p class="fine">${b.fine}</p>`;
  /* a fenced code sample (guides 43-47, the audit batch): five pages show a
     check the reader can run, and the block keeps its own line breaks. The
     text is escaped, so a sample can carry < and & without a browser reading
     it as markup; the rule lives in guides.css. */
  if (b.pre !== undefined) return `      <pre><code>${esc(b.pre)}</code></pre>`;
  if (b.table) {
    const head = b.table.head.map(h => `<th>${h}</th>`).join("");
    const rows = b.table.rows.map(r => `          <tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("\n");
    return `      <table>\n        <thead><tr>${head}</tr></thead>\n        <tbody>\n${rows}\n        </tbody>\n      </table>`;
  }
  bad("unknown block in " + JSON.stringify(b).slice(0, 60));
  return "";
}

/* ---------------- one guide ---------------- */
function page(p) {
  const sections = p.sections.map(s => `    <section class="cmp-section">
      <h2>${s.h2}</h2>
${s.blocks.map(renderBlock).join("\n")}
    </section>`).join("\n\n");

  const howto = p.howto.steps.map((s, i) =>
    `        <li id="step-${i + 1}"><b>${s.name}.</b> ${s.text}</li>`).join("\n");

  const tools = p.tools.map(t =>
    `        <div class="tool"><b><a href="${t[2]}">${t[0]}</a></b><span>${t[1]}</span></div>`).join("\n");

  /* The FAQ answers are plain prose with a few <code> spans; escaping them
     wholesale printed the tags as text and left the visible answer differing
     from the FAQPage text (1218p). Escape the prose, keep the code tags. */
  const faqText = s => esc(s).replace(/&lt;code&gt;/g, "<code>").replace(/&lt;\/code&gt;/g, "</code>");
  const faqHtml = p.faq.map(q => `      <div class="qa"><b>${faqText(q[0])}</b><p>${faqText(q[1])}</p></div>`).join("\n");

  const seeAlso = p.seeAlso.map(s => {
    const g = GUIDES.filter(x => x.slug === s)[0];
    return `          <li><a href="${g.slug}.html"><b>${esc(g.short[0])}</b><span>${esc(g.short[1])}</span></a></li>`;
  }).join("\n");

  const others = GUIDES.filter(x => x !== p).map(x => `        <a href="${x.slug}.html">${esc(x.short[0])}</a>`).join("\n");
  /* a guide without a partner note leaves no empty block behind: two blank
     lines where the <aside> would have been were shipping on every page */
  const prtn = partner(p);
  const prtnBlock = prtn ? prtn + "\n\n" : "";

  return `${head(p)}
<body>

${headerNav()}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><a href="/guides/">Guides</a><span class="sep">/</span><span>${esc(p.h1)}</span>
    </nav>

    <div class="cmp-hero g-hero">
      <p class="lg-eyebrow">${esc(p.eyebrow)}</p>
      <h1>${esc(p.h1)}</h1>
      <p class="lg-meta">Published ${p.published || PUBLISHED} · Checked ${p.checked || LAST_CHECKED} · AutoCat research desk · free public data · no wallet, no sign-up</p>
      <p class="lg-lede">${esc(p.lede)}</p>
      <div class="cmp-badges">
${p.badges.map(b => `        <span class="cmp-badge free">${esc(b)}</span>`).join("\n")}
      </div>
    </div>

    <div class="toc">
${others}
      <a href="/guides/">All guides</a>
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

    <!-- ======================= HOW TO ======================= -->
    <section class="cmp-section" aria-label="Step by step">
      <h2>${esc(p.howto.name)}</h2>
      <p>${esc(p.howto.description)} ${p.howto.totalTime.indexOf("D") !== -1 ? "The plan runs on a calendar, not a stopwatch." : "About five minutes, with nothing to install."}</p>
      <ol class="steps">
${howto}
      </ol>
    </section>

    <!-- ======================= TOOLS ======================= -->
    <section class="cmp-section">
      <h2>${esc(p.toolsHead)}</h2>
      <p>${esc(p.toolsIntro)}</p>
      <div class="tools">
${tools}
      </div>
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/">Open the free 176-tool terminal →</a>
        <a class="btn" href="/scan/">Live token scans →</a>
        <a class="btn ghost" href="https://t.me/autocat_sol_ai_bot?start=web_gde" target="_blank" rel="noopener noreferrer">30 commands in Telegram ↗</a>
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

${prtnBlock}    <!-- ======================= FAQ ======================= -->
    <section class="article">
      <h2>${esc(p.short[0])}: questions people ask</h2>
${faqHtml}
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/">Run the free check →</a>
        <a class="btn" href="/guides/">All ${GUIDES.length} guides →</a>
      </div>
    </section>

    <!-- ======================= MORE GUIDES ======================= -->
    <section class="related-cmp" aria-label="More AutoCat guides">
      <h2>Read next</h2>
      <ul class="cmp-links">
${seeAlso}
          <li><a href="/guides/"><b>All guides</b><span>Forty-seven long-tail reads on Solana risk, developer tools and data files</span></a></li>
      </ul>
      <p class="fine">The <a href="/guides/">research library</a> goes deeper on whale flow, the 12-point rug checklist, bundle and sniper detection and paper-trading risk management. The <a href="/glossary/">glossary</a> defines the terms these guides use — bundler, mint authority, LP burn, slippage — one page each. The <a href="/compare/">comparisons</a> put AutoCat beside the paid tools it replaces.</p>
      <h3 class="rel-h">Popular token scans</h3>
      <p class="fine">The checks above, applied to the tokens people look up most: each page prints price, tape, pool depth and the free risk summary for that mint.</p>
      <div class="toc">
${POPULAR_SCANS.map(x => `        <a href="/scan/${x}.html">${x.toUpperCase()}</a>`).join("\n")}
      </div>
    </section>

${disclaimer(p)}
  </div>
</main>

${sponsorRow()}

${footerNav()}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- localized guide cards (hub) ---------------- */
const INTL_LABEL = { ko: "한국어", ja: "日本語", zh: "中文", fr: "Français", es: "Español", de: "Deutsch", pt: "Português", vi: "Tiếng Việt", tr: "Türkçe", id: "Bahasa Indonesia", hi: "हिन्दी", tl: "Filipino" };
const INTL_HREF = { ko: "ko-KR", ja: "ja-JP", zh: "zh-Hans", fr: "fr", es: "es", de: "de", pt: "pt-BR", vi: "vi", tr: "tr", id: "id", hi: "hi", tl: "tl" };
const INTL_TOPIC = { "solana-rugpull-check": "rug check", "solana-bundle-wallet-check": "bundle check", "solana-honeypot-check": "honeypot check", "token-2022-freeze-authority-risks": "Token-2022 authority", "solana-lp-burn-vs-lock-check": "LP burn vs lock", "solana-slippage-mev-protection": "slippage & MEV", "read-solana-token-holder-distribution": "holder distribution", "solana-sniper-bot-detection": "sniper bots", "solana-token-check-before-buying": "token check", "what-is-mint-authority": "mint authority", "solana-wallet-drainer-signatures": "wallet drainer", "bmi-kaise-nikale": "BMI & calories", "percentage-kaise-nikale": "percentage", "unit-convert-kaise-kare": "unit conversion" };
/* The English page's alternate set: itself as en, every localized page whose
   topic maps to this URL, and x-default to this same page (English is the
   default). A guide no localized cluster points at emits nothing, because a
   cluster of one needs no hreflang. */
function altTagsFor(enPath) {
  const alts = intlAltsFor(enPath);
  if (!alts.length) return "";
  /* hreflang names the canonical address (2026-12-17): /guides/x, not the
     /guides/x.html that 308s to it. */
  const url = SITE + enPath.replace(/\.html$/, "");
  return `  <link rel="alternate" hreflang="en" href="${url}">\n`
    + alts.map(a => `  <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`).join("\n")
    + `\n  <link rel="alternate" hreflang="x-default" href="${url}">`;
}
/* The hub's own cluster: English /guides/ plus the five hand-written doors.
   The articles inside each language are a separate cluster per topic; this
   one exists so the six hub pages point at each other as one set. */
const hubAlts = `  <link rel="alternate" hreflang="en" href="${SITE}/guides/">\n`
  + HUBS.map(h => `  <link rel="alternate" hreflang="${INTL_HREF[h.lang]}" href="${SITE}/${h.lang}/guides/">`).join("\n")
  + `\n  <link rel="alternate" hreflang="x-default" href="${SITE}/guides/">`;
function intlCards() {
  return GUIDES_INTL.map(g => `        <li><a class="hub-card" href="/${g.lang}/guides/${g.slug}.html" hreflang="${INTL_HREF[g.lang]}" lang="${g.lang === "zh" ? "zh-Hans" : g.lang}">
          <span class="hk">${INTL_LABEL[g.lang]} · ${esc(INTL_TOPIC[g.slug] || "guide")}</span>
          <b>${esc(g.h1)}</b>
          <p>${esc(g.desc)}</p>
          <span class="go">Read in ${INTL_LABEL[g.lang]} →</span>
        </a></li>`).join("\n");
}

/* ---------------- the Telegram bot CTA for the hub (2026-12-17) ----------
   Playbook #06. The 42 guide pages already link the bot; the hub did not.
   Tag web_gde is shared with those pages (#07), so the cluster's whole
   answer to "does a guide reader ever open the bot" sits in one field. */
function tgbCta() {
  return `    <!-- ======================= TELEGRAM BOT CTA ======================= -->
    <section class="tgb" aria-label="Open this in the Telegram bot">
      <p><b>🤖 The check these guides describe, in one tap.</b> Paste any Solana address into the bot and it prints the market panel and the RugCheck summary in about three seconds — 30 commands, free, no wallet, no sign-up.</p>
      <div class="tgb-row">
        <a class="tgb-go" data-tgbot href="https://t.me/autocat_sol_ai_bot?start=web_gde" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="tgb-grp" data-tgbot href="https://t.me/autocat_sol_ai_bot?startgroup=true" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the hub ---------------- */
function hub() {
  const url = SITE + "/guides/";
  const title = "Solana and Developer Guides: " + GUIDES.length + " Long-Form Reads | AutoCat";
  const desc = GUIDES.length + " free guides: Solana risk checks for bundles, honeypots, LP and slippage, plus developer workflows for PDF, JWT, cron, JSON, SQL and hashing.";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        url: url,
        name: "AutoCat Solana guides",
        description: desc,
        isPartOf: { "@id": SITE + "/#website" },
        inLanguage: "en",
        datePublished: TODAY,
        dateModified: MODIFIED,
        breadcrumb: { "@id": url + "#breadcrumb" }
      },
      {
        "@type": "ItemList",
        "@id": url + "#list",
        name: "Long-tail Solana guides",
        numberOfItems: GUIDES.length,
        itemListElement: GUIDES.map((p, i) => ({
          "@type": "ListItem", position: i + 1,
          name: p.h1, url: urlFor(p.slug)
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Guides", item: url }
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
  const cards = GUIDES.map(p => `        <li><a class="hub-card" href="${p.slug}.html">
          <span class="hk">${esc(p.eyebrow)}</span>
          <b>${esc(p.h1)}</b>
          <p>${esc(p.desc)}</p>
          <span class="go">Read the guide →</span>
        </a></li>`).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="solana guides, solana bundler detection, token-2022 freeze authority, solana whale tracker free, amm slippage, solana paper trading, autocat">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
${hubAlts}
<meta property="og:type" content="website">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/autocat-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat logo — 176 free Solana AI tools">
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
<link rel="stylesheet" href="guides.css">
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
      <a href="/">AutoCat</a><span class="sep">/</span><span>Guides</span>
    </nav>
    <div class="cmp-hero g-hero">
      <p class="lg-eyebrow">Guide library · ${GUIDES.length} long-tail reads</p>
      <h1>Solana guides that answer the question before the buy</h1>
      <p class="lg-meta">Published ${PUBLISHED} · Checked ${LAST_CHECKED} · AutoCat research desk · every method runs on free public data · no wallet, no sign-up</p>
      <p class="lg-lede">Forty-seven guides for two kinds of question: the ones that come up between seeing a ticker and pressing buy — is this token a rug, is this launch bundled, is this address the real one, can this token be sold at all, what approvals am I carrying, who actually holds this supply, what will my exit cost — and the ones that come up while the data is already in your hands: merging a PDF without uploading it, reading a JWT's claims and expiry, auditing a cron schedule across time zones, converting a large JSON or CSV file on your own machine, tagging the links a launch sends traffic through, reading a diff before it is committed, formatting a query without rewriting it, checking a contrast ratio through a translucent layer, counting a password in bits, verifying a SHA-256 before a file runs, previewing a README, testing a regex against a hostile string, choosing a UUID version, re-encoding a photo, converting a unit without inventing digits, and — the five newest — auditing what a 750-page site actually publishes: an <code>aria-current</code> that names the wrong page, 25 media-query breakpoints with no dark-mode query, a DOM budget measured in elements rather than kilobytes, what an HTML validator says and what it rate-limits, and a URL design with two idioms in one sitemap. Each one is written to be checked, not believed.</p>
      <div class="cmp-badges">
        <span class="cmp-badge free">${GUIDES.length} guides</span>
        <span class="cmp-badge free">176 tools · $0</span>
        <span class="cmp-badge free">No wallet</span>
        <span class="cmp-badge free">No sign-up</span>
      </div>
    </div>

    <section class="verdict" aria-label="The short answer">
      <p class="verdict-k"><span class="dot" aria-hidden="true"></span>The short answer</p>
      <h2>Every method here is a check you can run free, before you press buy.</h2>
      <ul>
        <li><b>Forty-seven guides, one question each:</b> is this token a rug, is this launch bundled, is this the real contract address, can it be sold, what approvals am I carrying, who holds the supply, what will my exit cost, what does this JWT actually grant, which clock does this cron job run on, how large a file can this browser convert, and does this diff, query, colour pair or checksum say what I think it says.</li>
        <li><b>No wallet, no sign-up, no paid data.</b> Every step uses free public sources — RugCheck, DexScreener, GeckoTerminal, a public Solana RPC — and the matching AutoCat tool does the read in one paste.</li>
        <li><b>Written to be checked, not believed.</b> Each guide says what the number means, where it can be wrong, and which of the 176 free tools prints it.</li>
      </ul>
    </section>

    <section class="cmp-section">
      <h2>Pick the guide you came for — a Solana check or a developer workflow</h2>
      <ul class="hub-grid">
${cards}
      </ul>
      <p class="fine">The five newest guides are site audits rather than trading checks — guide 43 to 47 — and each one is a count you can re-run on your own site: the <code>aria-current</code> on every breadcrumb, every <code>@media</code> condition, every DOM element and its depth, the four defects a validator and a string check share, and every URL in a sitemap with its extension, its depth and its canonical. The ten before them are the developer side of the same site, and that shelf runs from guide 23: each one links a free tool that does the job in your tab — a diff checker, a SQL formatter, a WCAG contrast checker, a password generator, a SHA-256 hash, a Markdown preview, a regex tester, a UUID generator, an image compressor and a unit converter, beside the PDF merge, JWT decoder, cron parser, JSON/CSV converter and UTM builder the shelf opened with — and each one names what that tool cannot prove.</p>
    </section>

    <section class="cmp-section">
      <h2>How these guides are written</h2>
      <p>Each guide names the measurement, shows what it looks like on a real pool, and then says what it cannot prove. That last part is the reason the pages exist: most crypto risk content stops at the red flag and never tells you which flag is noise, which one is a reason to size down, and which one means the token cannot be sold at all.</p>
      <p>AutoCat's own limits are on every page too. It is Solana-only, it has no API, it cannot place an order, and its data is free public feeds rather than paid indexers. Every figure it prints comes with its source, and every page says what that source cannot show.</p>
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/">Open the free 176-tool terminal →</a>
        <a class="btn" href="/scan/">Live token scans →</a>
        <a class="btn" href="/compare/">Free tool comparisons →</a>
      </div>
    </section>

    <section class="cmp-section">
      <h2>The words these guides use, defined</h2>
      <p>Every method above leans on a term that is easier to misuse than to look up: a bundle, a revoked authority, a burned LP, a tolerance. The <a href="/glossary/">Solana glossary</a> gives each one its own page — what it means, how to check it on chain for free, and what the check cannot prove.</p>
      <div class="toc">
${TERMS.map(t => `        <a href="/glossary/${t.slug}.html">${esc(t.short)}</a>`).join("\n")}
        <a href="/glossary/">All ${TERMS.length} terms</a>
      </div>
    </section>

    <!-- ======================= LOCALIZED GUIDES ======================= -->
    <section class="cmp-section" aria-label="Guides in other languages">
      <h2>The same checks in 한국어, 日本語, 中文, Français, Español, Deutsch, Português, Tiếng Việt, Türkçe, Bahasa Indonesia, हिन्दी and Filipino</h2>
      <p>These checks are also written in twelve other languages, because the questions they answer are asked in every market: is this token a rug, are these wallets one hand, and can this token be sold at all. A second wave goes deeper on one topic per market — Token-2022 authorities in Japanese, LP burned or locked in Korean, slippage and MEV in Spanish, the holder distribution in German, sniper bots at launch in French, and the pre-buy check plus the mint authority in Indonesian, with the pre-buy order, both authorities, LP burned or locked, the bundle at launch and the mint authority itself written for the Philippines in Filipino, where a search mixes Tagalog and English. Hindi, Indonesian, Portuguese, Vietnamese and Filipino each carry the same eight guides — the pre-buy order, both authorities, LP burned or locked, bundle and sniper forensics, the honeypot, the wallet-drainer signatures and the holder distribution — so a reader in any of the five Meta markets never has to fall back to the English page. Spanish and French closed the set on 2026-12-10 with the pre-buy order, the mint authority, LP burned or locked and the drainer signatures, which is why all nine clusters that have a door of their own now hold the same eight guides. The Korean cluster then went its own way: its four market guides stand beside six developer guides written in Korean only — 0x1770 decoding, the priority fee and the CU limit, Base58 to hex, Token-2022 extensions, the Deno one-line MCP server and the 32 /dev/ tools — because the questions Korean search asks of this site are as often about a failed transaction as about a chart. Each localized page is a full guide rather than a summary, carries the same free-tool links and its own <code>hreflang</code> set for the languages that actually have that topic, so a search in any of those twelve languages lands on a page written in that language rather than on a translated widget.</p>
      <ul class="hub-grid">
${intlCards()}
      </ul>
      <p class="fine">The English guides are the source; the localized pages are complete guides rather than summaries. Every page carries the four-desk ⚡ Fast Trade &amp; Snipe bar and the 176-tool terminal button. Five clusters also have their own doors — <a href="/hi/guides/">/hi/guides/</a> (eleven guides: eight Solana checks and three beginner guides), <a href="/vi/guides/">/vi/guides/</a> (three), <a href="/id/guides/">/id/guides/</a> (five), <a href="/tl/guides/">/tl/guides/</a> (five, in Filipino) and <a href="/pt/guides/">/pt/guides/</a> (four, in Brazilian Portuguese).</p>
    </section>

${fastTrade()}

${tgbCta()}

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

/* ---------------- guides.css ---------------- */
function css() {
  return `/* AutoCat — styles for the /guides/ long-tail cluster.
   Loaded after legal.css, scan.css and compare.css, so the palette, the
   article styles, the ⚡ Fast Trade & Snipe bar and the comparison furniture
   are all shared. Only what is specific to a guide lives here. */
:root{--max:1040px}

/* the hero of a guide names a question, not a product, so it runs wider
   than a comparison headline and keeps the measurement line short */
.g-hero h1{max-width:28ch}
.g-hero .lg-lede{max-width:78ch}

/* the cross-guide chip row reuses .toc from legal.css; only the wrapping
   is tightened so five titles fit two lines on a phone */
.g-hero + .toc{margin-top:20px}

/* a table inside a guide is a measurement table: keep the first column
   readable as a label and let long cells wrap */
.cmp-section table th:first-child,
.cmp-section table td:first-child{min-width:9.5em}
/* a 44-character Base58 key, a Deno command line or a Token-2022 extension
   name has no space to break at; without this the cell sets the table's
   min-content width and a 320 px phone scrolls sideways instead */
.cmp-section p,.cmp-section li,.cmp-section td,.cmp-section th,
.cmp-section .note p,.cmp-section .warn p,.hub-card b,.hub-card p,.hub-card .hk{overflow-wrap:anywhere}
.cmp-section code,.hub-card code{word-break:break-word}
/* the TL;DR box lifts a command line whole, so it needs the same rule */
.tldr li,.tldr p,.tldr code{overflow-wrap:anywhere}

/* the step list carries an id per step so the HowTo structured data can
   deep-link into the page; nothing visual changes */
.steps li[id]{
  scroll-margin-top:80px;
}

/* the beginner door on every hub (playbook 562): one line under the hero that
   sends a first-time reader to the twelve everyday tools before the crypto
   guides — the hub was previously a dead end for anyone who does not trade */
.hub-easy{margin:16px 0 0;padding:10px 14px;border:1px solid rgba(20,241,149,.3);border-radius:12px;
  background:rgba(20,241,149,.07);font-size:13px;line-height:1.55;color:var(--muted)}
.hub-easy a{font-weight:750;color:var(--green)}
@media (max-width:560px){.hub-easy{font-size:12.5px;padding:9px 12px}}

/* the TL;DR box under a localized hero: three sentences an answer engine
   can quote, then the two calls to action (the tagged terminal, the
   scanner). Kept narrow so it stays three lines of reading on a phone. */
.tldr{margin:22px 0 0;padding:16px 18px;border:1px solid rgba(20,241,149,.28);border-radius:18px;
  background:radial-gradient(120% 160% at 0% 0%,rgba(20,241,149,.10),transparent 62%),rgba(10,7,22,.55)}
.tldr-k{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:11.5px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;color:#8DF7C0}
.tldr-k .dot{width:7px;height:7px;border-radius:50%;background:#14F195;box-shadow:0 0 10px rgba(20,241,149,.8)}
.tldr ul{margin:0;padding-left:1.1em;display:grid;gap:6px}
.tldr li{font-size:14px;line-height:1.6;color:var(--text)}
.tldr li b{color:#fff}
.tldr-cta{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}
.tldr-cta .btn{font-size:12px;padding:9px 14px}
@media (max-width:560px){.tldr{padding:14px 14px}.tldr li{font-size:13.5px}}

/* the terminal strip prints a value on the right; on a phone a localized
   value ("radiografía de bundle + rastro de fondos") is wider than the row,
   and compare.css keeps it on one line with white-space:nowrap, so it was
   being clipped. Guides let it wrap and keep the right alignment. */
.termstrip .row{flex-wrap:wrap}
.termstrip .row b{white-space:normal;overflow-wrap:break-word;text-align:right;margin-left:auto}

/* a code sample under a step list: one rule, monospaced, padded like a note,
   and scrolled sideways rather than wrapped, because a wrapped line of Python
   reads as the wrong indentation */
.cmp-section pre{margin:18px 0 0;padding:14px 16px;border:1px solid rgba(153,69,255,.24);border-radius:14px;
  background:rgba(10,7,22,.72);overflow-x:auto;font-size:12.5px;line-height:1.6;color:#E9E4FF}
.cmp-section pre code{display:block;white-space:pre;word-break:normal;overflow-wrap:normal;
  background:none;border:0;padding:0;font-size:inherit;color:inherit}
@media (max-width:560px){.cmp-section pre{font-size:11.5px;padding:12px 12px}}

/* the one-tap share row (playbook 222) reuses .scan-share from scan.css and
   only re-colours the WhatsApp anchor: the rest of the row keeps the palette
   a reader already met on the scan pages. Both controls are plain anchors,
   so the row works with scripts blocked and leaves no cookie behind. */
.guide-share{margin:18px 0 0}
.guide-share .ss-wa{border-color:rgba(37,211,102,.4);color:#b8ffd6}
.guide-share .ss-wa:hover,.guide-share .ss-wa:focus-visible{border-color:rgba(37,211,102,.85);
  background:rgba(37,211,102,.14)}

/* the popular-scan row closes the related section: a label, one line of
   context, then the same chip row the guide hero uses */
.rel-h{margin:26px 0 0;font-size:15px;letter-spacing:-.02em}
.rel-h + .fine{margin-top:6px}

/* ---------- A-ADS sponsor row (the same rules /dev/, /alternatives/,
   /cheatsheets/, /errors/ and /qa/ carry) ---------- */
.acsp-row{max-width:1120px;margin:34px auto 0;padding:0 16px;overflow:hidden}
.acsp-tag{display:block;margin:0 0 8px;text-align:center;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.55}
.acsp-slot{display:block;width:100%;max-width:100%;min-height:150px;overflow:hidden}
.acsp-slot iframe{display:block;width:70%;max-width:100%;min-height:150px;margin:0 auto}
@media (max-width:560px){
  .acsp-row{margin-top:26px;padding:0 12px}
  .acsp-slot iframe{width:100%}
}

@media (max-width:560px){
  .g-hero h1{max-width:none}
  .cmp-section table th:first-child,
  .cmp-section table td:first-child{min-width:0}
  /* a hub table cannot fit its own min-content width at 320 px: fixed layout
     keeps every column inside the page and the cells wrap instead */
  table{table-layout:fixed}
  table th,table td{overflow-wrap:anywhere}
}
`;
}

/* ---------------- sitemap (insert missing rows, keep everything else) ---------------- */
function sitemapEntries() {
  return [{ loc: SITE + "/guides/", priority: "0.9" }].concat(
    GUIDES.map(p => ({ loc: urlFor(p.slug).replace(/\.html$/, ""), priority: "0.8" }))
  );
}
function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const missing = sitemapEntries().filter(e => xml.indexOf("<loc>" + e.loc + "</loc>") === -1);
  if (!missing.length) { console.log("  = sitemap already lists the guide cluster"); return; }
  const block = missing.map(e => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join("\n");
  if (xml.indexOf("</urlset>") === -1) { bad("sitemap.xml has no </urlset>"); return; }
  /* The guide rows belong inside the guide block, not at the end of the file:
     tools/build-scan-pages.js regenerates the whole sitemap from the data
     files in its own block order (root, scans, compare, guides.html, the
     guide cluster, glossary…), and tests/sitemap-300.test.js compares a
     rebuild with the committed file byte for byte. Appending here would
     leave a file that agrees with nothing, so a missing row is inserted
     after the last row whose <loc> is under /guides/, or before </urlset>
     when the cluster is not in the file yet. */
  let insertAt = -1;
  const rowRe = /<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g;
  let m;
  while ((m = rowRe.exec(xml)) !== null) {
    if (m[1].indexOf(SITE + "/guides/") === 0) insertAt = m.index + m[0].length;
  }
  if (insertAt === -1) xml = xml.replace(/(\s*)<\/urlset>/, "\n" + block + "\n</urlset>");
  else xml = xml.slice(0, insertAt) + "\n" + block + xml.slice(insertAt);
  if (!CHECK_ONLY) { writeCanonical(file, xml); console.log("  + sitemap.xml (" + missing.length + " guide URLs)"); }
}

/* ---------------- index.html footer rows ---------------- */
function footerRow() {
  const chips = GUIDES.map(p => `      <a href="guides/${p.slug}.html">${esc(p.short[0])}</a>`).join("\n");
  return `    <div class="foot-scans" aria-label="Free Solana guides">
      <span class="fb-label">Free Solana Guides</span>
${chips}
      <a class="all" href="guides/">All guides →</a>
    </div>`;
}
function intlFooterRow() {
  return `    <div class="foot-scans" aria-label="Guides in other languages">
      <span class="fb-label">Guides in other languages</span>
${LANGS.map(l => `      <a href="${l}/guides/solana-rugpull-check.html" hreflang="${INTL_HREF[l]}" lang="${l === "zh" ? "zh-Hans" : l}">${INTL_LABEL[l]}</a>`).join("\n")}
      <a class="all" href="guides/">English hub →</a>
    </div>`;
}
function footerBlock() {
  return `<!-- guides-footer:start -->\n${footerRow()}\n\n${intlFooterRow()}\n    <!-- guides-footer:end -->`;
}
function updateIndexFooter() {
  const file = path.join(ROOT, "index.html");
  let html = fs.readFileSync(file, "utf8");
  const startMark = "<!-- guides-footer:start -->";
  const endMark = "<!-- guides-footer:end -->";
  let start = html.indexOf(startMark);
  let end = html.indexOf(endMark);

  if (start === -1 || end === -1) {
    /* first run: adopt the row the first SEO batch wrote */
    const marker = '    <div class="foot-scans" aria-label="Free Solana guides">';
    start = html.indexOf(marker);
    if (start === -1) { bad("index.html footer anchor not found"); return; }
    end = html.indexOf("</div>", start);
    if (end === -1) { bad("index.html footer row is not closed"); return; }
    end += "</div>".length;
    const next = footerBlock();
    if (!CHECK_ONLY) { writeCanonical(file, html.slice(0, start) + next + html.slice(end)); console.log("  + index.html guide footer rows"); }
    return;
  }
  end += endMark.length;
  const current = html.slice(start, end);
  if (current === footerBlock()) { console.log("  = index.html already has the guide footer rows"); return; }
  if (!CHECK_ONLY) {
    writeCanonical(file, html.slice(0, start) + footerBlock() + html.slice(end));
    console.log("  + index.html guide footer rows");
  }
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
console.log("data ok: " + GUIDES.length + " guides");

if (!CHECK_ONLY) {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  GUIDES.forEach(p => {
    const file = path.join(OUT, p.slug + ".html");
    writeCanonical(file, canonicalHrefs(page(p)));
    console.log("  + guides/" + p.slug + ".html");
  });
  writeCanonical(path.join(OUT, "index.html"), canonicalHrefs(hub()));
  console.log("  + guides/index.html");
  writeCanonical(path.join(OUT, "guides.css"), css());
  console.log("  + guides/guides.css");
}
updateSitemap();
updateIndexFooter();
console.log("\ndone: " + GUIDES.length + " guide pages + hub" + (CHECK_ONLY ? " (check only)" : ""));
