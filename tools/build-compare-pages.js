#!/usr/bin/env node
/* =====================================================================
   Builds the /compare/ SEO cluster.

     node tools/build-compare-pages.js            # write pages, hub, sitemap, footer row
     node tools/build-compare-pages.js --check    # validate only, no writes

   What it writes:
     compare/<slug>.html     twenty comparison pages (data: tools/compare-pages.data.js)
     compare/index.html      the comparison hub
     sitemap.xml             ensures one <url> per page + the hub (idempotent)
     index.html              a "Compare free alternatives" footer row (idempotent, refreshed in place)

   Two table shapes: the default "X vs AutoCat" three-column table, and a
   `cols` page (Trojan/GMGN/Maestro, the wallets, the exchanges) where the
   named products are compared with each other and AutoCat stays out of the
   table, because it is not a bot, a wallet or an exchange.

   The pages are static: no script, no wallet, no live feed. Every fact they
   claim is either AutoCat's own tool set or a description of a public product
   that a reader can verify on that product's site. Competitor plan names are
   mentioned without prices, because prices age; the page carries a check date.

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

const OUT = path.join(ROOT, "compare");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;

const { PAGES, SHORT, LAST_CHECKED, TODAY, MODIFIED } = require("./compare-pages.data.js");
const { ftMore } = require("./footer-more.js");
const { newsNav } = require("./footer-news.js");
const { ftBrand } = require("./footer-brand.js");

const SITE = "https://autocatsol.com";
const BUILD = "2026-12-08-compare25a";
let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function urlFor(slug) { return SITE + "/compare/" + slug + ".html"; }

/* ---------------- validation ---------------- */
const seenTitle = {}, seenDesc = {}, seenSlug = {};
const BANNED = [
  [/\$\s?AUTOCAT\s+holders?/i, "holder-count claim about $AUTOCAT"],
  [/\b\d[\d,.]*\s*(holders|holder wallets)\b/i, "a holder count"],
  [/\$\d+\s*\/\s*(mo|month)\b/i, "a competitor price"],
  [/\b(guaranteed|risk[- ]free profit|get rich|100x)\b/i, "a promise"]
];
PAGES.forEach(p => {
  if (seenSlug[p.slug]) bad("duplicate slug " + p.slug);
  seenSlug[p.slug] = 1;
  if (!p.title || p.title.length < 40 || p.title.length > 75) bad(p.slug + ": title length " + (p.title || "").length);
  if (!p.desc || p.desc.length < 70 || p.desc.length > 200) bad(p.slug + ": description length " + (p.desc || "").length);
  if (seenTitle[p.title]) bad("duplicate title " + p.title);
  seenTitle[p.title] = 1;
  if (seenDesc[p.desc]) bad("duplicate description for " + p.slug);
  seenDesc[p.desc] = 1;
  if (!p.faq || p.faq.length !== 4) bad(p.slug + ": needs four FAQ entries");
  if (!p.rows || p.rows.length < 7) bad(p.slug + ": comparison table is too short");
  if (!p.tools || p.tools.length < 4) bad(p.slug + ": needs at least four tool cards");
  if (!p.steps || p.steps.length !== 3) bad(p.slug + ": needs three steps");
  if (!p.verdict || p.verdict.length !== 3) bad(p.slug + ": verdict needs three lines");
  const cells = p.cols ? p.cols.length + 1 : 3;
  if (p.cols && (p.cols.length < 2 || p.cols.length > 3)) bad(p.slug + ": cols must name two or three products");
  if (!p.cols && !SHORT[p.slug]) bad(p.slug + ": missing SHORT entry");
  if (p.rows) p.rows.forEach(r => { if (r.length !== cells) bad(p.slug + ": row is not " + cells + " cells: " + r[0]); });
  const blob = JSON.stringify(p);
  BANNED.forEach(b => { if (b[0].test(blob)) bad(p.slug + ": " + b[1]); });
});

/* ---------------- ⚡ fast trade & snipe (four referral desks) ----------------
   Same URLs and markup as the scan cluster, so one test pins both surfaces. */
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
        <p class="ft-sub">Read the comparison, then trade it on the desk you already use.</p>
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

/* ---------------- head ---------------- */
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
        about: { "@type": "Thing", name: p.key + " and AutoCat compared", description: p.h1 },
        inLanguage: "en",
        datePublished: TODAY,
        dateModified: MODIFIED,
        breadcrumb: { "@id": url + "#breadcrumb" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Comparisons", item: SITE + "/compare/" },
          { "@type": "ListItem", position: 3, name: p.crumbLast || (p.key + " vs AutoCat"), item: url }
        ]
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
          "RugCheck contract risk, mint and freeze authority", "Bundle X-ray and wallet funding trace",
          "Whale cluster map and sell-impact simulator", "Pool-depth ladder and slippage simulator",
          "Net-ROI calculator and 8-point pre-trade gate", "30 Telegram commands and a $10,000 paper arena"
        ],
        publisher: { "@id": SITE + "/#org" }
      },
      {
        "@type": "HowTo",
        "@id": url + "#howto",
        name: p.stepsHead,
        description: "Three steps to compare the options on this page using free public data.",
        totalTime: "PT5M",
        inLanguage: "en",
        step: p.steps.map((st, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: st[0],
          text: st[1],
          url: url + "#step-" + (i + 1)
        }))
      },
      {
        "@type": "Organization",
        "@id": SITE + "/#org",
        name: "AutoCat",
        url: SITE + "/",
        logo: SITE + "/autocat_logo.png",
        sameAs: ["https://x.com/autocat_ai", "https://t.me/autocat_sol", "https://t.me/autocat_sol_news"]
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: p.faq.map(q => ({
          "@type": "Question", name: q[0],
          acceptedAnswer: { "@type": "Answer", text: q[1] }
        }))
      }
    ]
  };
}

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
<link rel="stylesheet" href="compare.css">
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
      <a href="/compare/"${self ? ' aria-current="page"' : ' aria-current="true"'}>Compare</a>
      <a href="/guides/">Guides</a>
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
  return `    <p class="disclaimer-box"><b>Not financial advice.</b> This page compares public tools and reads free public data. It is not a recommendation to buy, sell or hold anything, and it cannot see off-chain agreements, future unlocks or anyone's intent. Crypto assets are extremely volatile and you can lose everything you put in. Competitor features and plan names are described as they stood on ${LAST_CHECKED} — check each product's own site for current terms.</p>`;
}

/* ---------------- 💰 sponsor row ----------------
   2026-12-12: the /compare/ cluster was one of the two page families that
   still carried no display ad. The block is not a variant — the section,
   its data-sponsor attribute, the A-ADS adaptive unit 2464504 and the
   iframe are the same characters the /qa/, /guides/, /alternatives/ and
   /cheatsheets/ builders print, after the page's own content and above the
   footer, so nothing a reader came for is covered. */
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

/* ---------------- one comparison page ---------------- */
function page(p) {
  const TABLE_COLS = p.cols || [p.key, "AutoCat (free)"];
  const catLast = !p.cols;
  const tableRows = p.rows.map(r => {
    const cells = r.slice(1).map((v, i) => {
      const isCat = catLast && i === r.length - 2;
      const cls = isCat ? ' class="cat"' : (v === "—" || /^no\b/i.test(v) ? ' class="no"' : "");
      return `<td${cls}>${esc(v)}</td>`;
    }).join("");
    return `          <tr><th scope="row">${esc(r[0])}</th>${cells}</tr>`;
  }).join("\n");
  const tableHead = TABLE_COLS.map((c, i) =>
    `<th scope="col"${catLast && i === TABLE_COLS.length - 1 ? ' class="cat"' : ""}>${esc(c)}</th>`).join("");

  const tools = p.tools.map(t => `        <div class="tool"><b>${esc(t[0])}</b><span>${esc(t[1])}</span>${t[2] ? `<em>${esc(t[2])}</em>` : ""}</div>`).join("\n");

  const steps = p.steps.map(s => `        <li><b>${esc(s[0])}.</b> ${esc(s[1])}</li>`).join("\n");

  const faqHtml = p.faq.map(q => `      <div class="qa"><b>${esc(q[0])}</b><p>${esc(q[1])}</p></div>`).join("\n");

  const related = PAGES.filter(x => x.slug !== p.slug).map(x => {
    const s = SHORT[x.slug];
    return `          <li><a href="${x.slug}.html"><b>${esc(x.relatedHead || (x.key + " vs AutoCat"))}</b><span>${esc(s[1])}</span></a></li>`;
  }).join("\n");

  return `${head(p)}
<body>

${headerNav()}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><a href="/compare/">Compare</a><span class="sep">/</span><span>${esc(p.crumbLast || (p.key + " vs AutoCat"))}</span>
    </nav>

    <div class="cmp-hero">
      <p class="lg-eyebrow">${esc(p.eyebrow)}</p>
      <h1>${esc(p.h1)}</h1>
      <p class="lg-meta">Checked ${LAST_CHECKED} · AutoCat runs on free public data (RugCheck, DexScreener, Solana RPC) · no wallet, no sign-up</p>
      <p class="lg-lede">${esc(p.lede)}</p>
      <div class="cmp-badges">
${p.badges.map(b => `        <span class="cmp-badge free">${esc(b)}</span>`).join("\n")}
      </div>
    </div>

    <!-- ======================= VERDICT ======================= -->
    <section class="verdict" aria-label="The short answer">
      <p class="verdict-k"><span class="dot" aria-hidden="true"></span>The short answer</p>
      <h2>${esc(p.verdictHead)}</h2>
      <ul>
${p.verdict.map(v => `        <li>${v}</li>`).join("\n")}
      </ul>
    </section>

    <!-- ======================= VERSUS TABLE ======================= -->
    <section class="cmp-section" aria-label="${esc(p.tableTitle || (p.key + " versus AutoCat"))}">
      <h2>${esc(p.tableTitle || (p.key + " vs AutoCat at a glance"))}</h2>
      <div class="vs-wrap">
        <table class="vs${p.cols ? " wide" : ""}">
          <thead>
            <tr><th scope="col">What you need</th>${tableHead}</tr>
          </thead>
          <tbody>
${tableRows}
          </tbody>
        </table>
      </div>
      <p class="fine">Plan names and product scope as checked on ${LAST_CHECKED}. ${p.cols ? "Each column describes what that product is known for, not a full feature audit; verify current terms on its own site." : "AutoCat's column describes tools that are free to open on this site; the other column describes what that product is known for, not a full feature audit."}</p>
    </section>

    <!-- ======================= STRENGTHS ======================= -->
    <section class="cmp-section">
      <h2>${esc(p.strengthHead)}</h2>
${p.strength.map(x => `      <p>${esc(x)}</p>`).join("\n")}
    </section>

    <!-- ======================= LIMITS ======================= -->
    <section class="cmp-section">
      <h2>${esc(p.limitsHead)}</h2>
      <div class="limits">
${p.limits.map(x => `        <p>${esc(x)}</p>`).join("\n")}
      </div>
    </section>

    <!-- ======================= WHAT AUTOCAT ADDS ======================= -->
    <section class="cmp-section">
      <h2>${esc(p.toolsHead)}</h2>
      <p>${esc(p.toolsIntro)}</p>
      <div class="tools">
${tools}
      </div>
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/?utm_source=compare">Open the free 176-tool terminal →</a>
        <a class="btn" href="/scan/">Live token scans →</a>
        <a class="btn ghost" href="https://t.me/autocat_sol_ai_bot?start=web_cmp" target="_blank" rel="noopener noreferrer">30 commands in Telegram ↗</a>
      </div>
    </section>

    <!-- ======================= STEPS ======================= -->
    <section class="cmp-section">
      <h2>${esc(p.stepsHead)}</h2>
      <ol class="steps">
${steps}
      </ol>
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
      <h2>${esc(p.faqHead || (p.key + " and AutoCat: questions people ask"))}</h2>
${faqHtml}
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/?utm_source=compare">Run the free scan →</a>
        <a class="btn" href="/compare/">All AutoCat comparisons →</a>
      </div>
    </section>

    <!-- ======================= RELATED COMPARISONS ======================= -->
    <section class="related-cmp" aria-label="More AutoCat comparisons">
      <h2>More free alternatives</h2>
      <ul class="cmp-links">
${related}
          <li><a href="/compare/"><b>All comparisons</b><span>Free alternatives to paid Solana tools</span></a></li>
      </ul>
      <h3 class="rel-h">Popular token scans</h3>
      <p class="fine">The same free read, on the tokens people look up most: price, tape, pool depth and the RugCheck summary for that mint, one page each.</p>
      <div class="toc">
${["sol", "bonk", "wif", "pengu", "usdc", "trump", "popcat"].map(x => `        <a href="/scan/${x}.html">${x.toUpperCase()}</a>`).join("\n")}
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
   Playbook #06. The 31 comparison pages already carry the bot as a ghost
   button; the hub that links all of them did not. Tag web_cmp is shared with
   those pages (#07). */
function tgbCta() {
  return `    <!-- ======================= TELEGRAM BOT CTA ======================= -->
    <section class="tgb" aria-label="Open this in the Telegram bot">
      <p><b>🤖 The free side of every comparison, inside the chat.</b> One bot, 30 commands and 176 free tools — a rug read in three seconds, /price and /trending on demand. No wallet, no sign-up.</p>
      <div class="tgb-row">
        <a class="tgb-go" data-tgbot href="https://t.me/autocat_sol_ai_bot?start=web_cmp" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="tgb-grp" data-tgbot href="https://t.me/autocat_sol_ai_bot?startgroup=true" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the hub ---------------- */
function hub() {
  const url = SITE + "/compare/";
  const title = "31 Solana Tool Comparisons: RugCheck to Nansen | AutoCat";
  const desc = "31 comparisons of RugCheck, Birdeye, DexScreener, DEXTools, Bubblemaps, Solscan, Jupiter and Nansen against AutoCat's 176 tools. No wallet, no account.";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        url: url,
        name: "Free Solana tool alternatives",
        description: desc,
        isPartOf: { "@id": SITE + "/#website" },
        inLanguage: "en",
        datePublished: TODAY,
        dateModified: MODIFIED
      },
      {
        "@type": "ItemList",
        "@id": url + "#list",
        name: "AutoCat comparisons",
        numberOfItems: PAGES.length,
        itemListElement: PAGES.map((p, i) => ({
          "@type": "ListItem", position: i + 1,
          name: p.key + " vs AutoCat", url: urlFor(p.slug)
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Comparisons", item: url }
        ]
      }
    ]
  };
  const cards = PAGES.map(p => card(p)).join("\n");
  function card(p) {
    return `        <li><a class="hub-card" href="${p.slug}.html">
          <span class="hk">${esc(p.cols ? (p.cols.length === 2 ? "Two-way" : "Three-way") : p.key)}</span>
          <b>${esc(p.h1)}</b>
          <p>${esc(p.desc)}</p>
          <span class="go">Read the comparison →</span>
        </a></li>`;
  }
  /* Two groups, because the searcher is in a different place: still choosing
     a research tool, or already choosing where to execute. */
  const studySlugs = ["rugcheck-vs-autocat", "autocat-vs-rugcheck", "birdeye-free-alternative", "autocat-vs-birdeye-free",
    "dexscreener-tools-alternative", "autocat-vs-dexscreener", "bubblemaps-alternative", "autocat-vs-bubblemaps",
    "gmgn-vs-autocat", "autocat-vs-photon", "autocat-vs-bullx", "autocat-vs-axiom",
    "autocat-vs-solscan", "autocat-vs-jupiter-terminal", "autocat-vs-solsniffer", "autocat-vs-nansen", "autocat-vs-trojan",
    "dextools-alternative", "autocat-vs-dextools", "autocat-vs-geckoterminal", "autocat-vs-cielo", "autocat-vs-banana-gun", "autocat-vs-bonkbot"];
  const deskSlugs = ["trojan-vs-gmgn-vs-maestro", "okx-web3-vs-phantom-vs-solflare", "bybit-vs-okx-solana-fees",
    "trojan-vs-photon-vs-bullx", "phantom-vs-solflare-vs-backpack"];
  const venueSlugs = ["raydium-vs-jupiter-vs-orca", "best-free-solana-rug-checker", "pumpfun-vs-moonshot"];
  const group = (head, note, slugs) => `
    <section class="cmp-section">
      <h2>${esc(head)}</h2>
      <p>${esc(note)}</p>
      <ul class="hub-grid">
${slugs.map(s => card(PAGES.filter(p => p.slug === s)[0])).join("\n")}
      </ul>
    </section>`;  const groupsHtml = group("Comparing a research tool",
    "Each page takes one product a trader already uses, credits what it does well, and shows which free AutoCat tool picks up the questions it leaves open. The four pairs marked with a tool name on both sides are the same comparison asked from each direction, so whichever name you typed lands on a page written for you.",
    studySlugs) +
    group("Choosing between desks you trade on",
      "Bots, wallets and exchanges are not research tools, so these pages compare them with each other — chains, wallet model, fee structure, what you hand over — and then show the free check to run before you fund one.",
      deskSlugs) +
    group("Choosing where the market actually is",
      "A pool program, a router, a checker and a launchpad are different layers of the same trade. These pages compare each layer with its own neighbours and show the free read that tells you what the venue does not.",
      venueSlugs);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="free solana tool alternatives, rugcheck alternative, bubblemaps alternative, birdeye alternative, dexscreener alternative, gmgn alternative, photon alternative, bullx alternative, axiom alternative, trojan vs gmgn, solana wallet comparison, bybit vs okx fees, autocat">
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
<link rel="stylesheet" href="compare.css">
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
      <a href="/">AutoCat</a><span class="sep">/</span><span>Compare</span>
    </nav>
    <div class="cmp-hero">
      <p class="lg-eyebrow">Comparisons · Free alternatives</p>
      <h1>Free alternatives to the paid Solana tool stack</h1>
      <p class="lg-meta">Checked ${LAST_CHECKED} · every AutoCat column is a free tool on this site · no wallet, no sign-up</p>
      <p class="lg-lede">RugCheck, Birdeye, DexScreener, DEXTools, Bubblemaps, GeckoTerminal, Solscan, Jupiter Terminal, SolSniffer, Nansen, Cielo, Raydium, Orca, five bots, three wallets and two launchpads — each does something well, and each stops somewhere. These thirty-one pages put the honest comparison in one place: what they are good at, what they do not cover, and which of AutoCat's 176 free tools picks up the rest — read-only, with nothing to connect.</p>
      <div class="cmp-badges">
        <span class="cmp-badge free">176 tools · $0</span>
        <span class="cmp-badge free">No wallet</span>
        <span class="cmp-badge free">No sign-up</span>
        <span class="cmp-badge">${PAGES.length} comparisons</span>
      </div>
    </div>

    <!-- ======================= SHORT ANSWER (kept by hand, mirrored here) ======================= -->
    <section class="verdict" aria-label="The short answer">
      <p class="verdict-k"><span class="dot" aria-hidden="true"></span>The short answer</p>
      <h2>The paid tool you already know, the free page that covers the rest — in one line per product.</h2>
      <ul>
        <li><b>AutoCat is free and needs no account.</b> Paste a Solana contract or wallet address and get a 0–100 risk score, an S–F grade and one sentence from RugCheck, DexScreener and GeckoTerminal in about three seconds.</li>
        <li><b>No wallet connection, no sign-up, no key.</b> Every read happens in your browser against free public APIs, so nothing you paste is stored on a server.</li>
        <li><b>The sources stay the sources.</b> RugCheck, DexScreener, Bubblemaps, Birdeye, GMGN, Photon and BullX each do one thing well; these pages credit that and show which of AutoCat's 176 free tools answers the question they leave open.</li>
      </ul>
    </section>

${groupsHtml}

    <section class="cmp-section">
      <h2>What every page has in common</h2>
      <p>None of these pages claims a competitor is bad. A paid product is usually paid because it is expensive to run, and the free tier is usually a real product. What the pages separate is scope: a bubble map is not a bundle audit, a chart is not a slippage calculation, and a wallet-connected terminal is a different risk surface from a read-only page. The three-way pages add a second axis — a bot, a wallet and an exchange are not competing for the same job, so the table compares them with each other and lets you pick the shape you need.</p>
      <p>AutoCat's own limits are on every page too. It is Solana-only, it has no API, it cannot place an order, and its data is free public feeds rather than paid indexers. It prints which feed each number came from and what that feed cannot show. If a paid tool is the right purchase for what you do, the comparison says so.</p>
      <div class="cta-row">
        <a class="btn primary" href="https://autocatsol.com/?utm_source=compare">Open the free 176-tool terminal →</a>
        <a class="btn" href="/scan/">Live token scans →</a>
      </div>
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

/* ---------------- sitemap (insert missing rows, keep everything else) ---------------- */
function sitemapEntries() {
  return [{ loc: SITE + "/compare/", priority: "0.9" }].concat(
    PAGES.map(p => ({ loc: urlFor(p.slug).replace(/\.html$/, ""), priority: "0.8" }))
  );
}
function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const missing = sitemapEntries().filter(e => xml.indexOf("<loc>" + e.loc + "</loc>") === -1);
  if (!missing.length) { console.log("  = sitemap already lists the compare cluster"); return; }
  const block = missing.map(e => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join("\n");
  if (xml.indexOf("</urlset>") === -1) { bad("sitemap.xml has no </urlset>"); return; }
  xml = xml.replace(/(\s*)<\/urlset>/, "\n" + block + "\n</urlset>");
  if (!CHECK_ONLY) { writeCanonical(file, xml); console.log("  + sitemap.xml (" + missing.length + " compare URLs)"); }
}

/* ---------------- index.html footer row (insert once, before the scan rows) ---------------- */
function footerRow() {
  const chips = PAGES.map(p => `      <a href="compare/${p.slug}.html">${esc(SHORT[p.slug][0])}</a>`).join("\n");
  return `    <div class="foot-scans" aria-label="Free tool comparisons">
      <span class="fb-label">Free Tool Comparisons</span>
${chips}
      <a class="all" href="compare/">All comparisons →</a>
    </div>

`;
}
function updateIndexFooter() {
  const file = path.join(ROOT, "index.html");
  let html = fs.readFileSync(file, "utf8");
  const block = footerRow();
  if (html.indexOf('aria-label="Free tool comparisons"') !== -1) {
    const re = /[ \t]*<div class="foot-scans" aria-label="Free tool comparisons">[\s\S]*?<\/div>\n\n/;
    if (re.test(html) && html.replace(re, block) === html) { console.log("  = index.html already has the compare footer row"); return; }
    const next = html.replace(re, block);
    if (next === html) { bad("index.html compare footer row could not be refreshed"); return; }
    if (!CHECK_ONLY) { writeCanonical(file, next); console.log("  ~ index.html compare footer row"); }
    return;
  }
  const anchor = '    <div class="foot-scans" aria-label="Popular Solana token scans">';
  if (html.indexOf(anchor) === -1) { bad("index.html footer anchor not found"); return; }
  html = html.replace(anchor, block + anchor);
  if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  + index.html compare footer row"); }
}

/* ---------------- run ---------------- */
if (problems) { console.log("\n" + problems + " problem(s); nothing written."); process.exit(1); }
console.log("data ok: " + PAGES.length + " comparison pages");

if (!CHECK_ONLY) {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  PAGES.forEach(p => {
    const file = path.join(OUT, p.slug + ".html");
    writeCanonical(file, page(p));
    console.log("  + compare/" + p.slug + ".html");
  });
  writeCanonical(path.join(OUT, "index.html"), hub());
  console.log("  + compare/index.html");
}
updateSitemap();
updateIndexFooter();
console.log("\ndone: " + PAGES.length + " comparison pages + hub" + (CHECK_ONLY ? " (check only)" : ""));
