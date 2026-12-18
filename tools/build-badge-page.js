#!/usr/bin/env node
/* =====================================================================
   Builds the /badge/ page — the free, embeddable AutoCat check badge that
   any other Solana project, blog or README can put on its own site.

     node tools/build-badge-page.js            # write page, css, svgs, sitemap row, footer links
     node tools/build-badge-page.js --check    # validate only, no writes

   What it writes:
     badge/index.html          the generator page (SoftwareApplication + FAQPage)
     badge/badge.css           only the styles this page adds
     badge/badge-dark.svg      the three badge variants other sites hotlink
     badge/badge-light.svg
     badge/badge-green.svg
     sitemap.xml               ensures <loc>https://autocatsol.com/badge/</loc>
     index.html                a footer row that links to /badge/ (idempotent)
     guides.html               a card that links to /badge/ (marker-delimited)

   The snippets the page generates always carry a link back to
   https://autocatsol.com/ or https://autocatsol.com/scan/<token>.html.
   The page is static HTML plus one small inline script: without the script
   the default snippets are already on the page and still work.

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

const OUT = path.join(ROOT, "badge");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;

const SITE = "https://autocatsol.com";
const BUILD = "2026-12-08-badge1a";
const TODAY = "2026-12-08";
/* the check date the reader is told, and the day these pages were edited.
   datePublished keeps TODAY, so the page does not pretend it is new. */
const LAST_CHECKED = "11 December 2026";
const MODIFIED = "2026-12-11";
const DESC = "A free, embeddable safety check badge for any Solana project: pick a style, get HTML or Markdown that links to the 176-tool AutoCat terminal.";
const TITLE = "Free Solana Check Badge: Embed AutoCat on Your Site";
const ALT = "Checked with AutoCat — free 176-tool Solana terminal";

const SCAN = require("./scan-tokens.data.js");
const SCAN2 = require("./scan-tokens.batch2.js");
const SCAN3 = require("./scan-tokens.batch3.js");
const SCAN4 = require("./scan-tokens.batch4.js");
const { ftMore } = require("./footer-more.js");
const { ftBrand } = require("./footer-brand.js");
const { newsNav } = require("./footer-news.js");
const TOKENS = SCAN.ORIGINAL.concat(SCAN.ADDED, SCAN2.ADDED2, SCAN3.ADDED3, SCAN4.ADDED4);

let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------------- the three badge images ---------------- */
const VARIANTS = [
  {
    id: "dark", file: "badge-dark.svg", label: "Dark",
    note: "Reads best on light pages and in GitHub's dark theme.",
    bg: "#06040F", stroke: "#9945FF", text: "#E8E6F0", sub: "#9C98B4",
    dot: "#14F195", tick: "#06040F", arrow: "#9945FF",
  },
  {
    id: "light", file: "badge-light.svg", label: "Light",
    note: "A white pill with a purple edge; safest on a busy page.",
    bg: "#FFFFFF", stroke: "#C9C4DC", text: "#06040F", sub: "#5C5872",
    dot: "#14F195", tick: "#06040F", arrow: "#7B3FE4",
  },
  {
    id: "green", file: "badge-green.svg", label: "Green",
    note: "Solid green, the colour the A–Z chip uses for the page you are on.",
    bg: "#14F195", stroke: "#14F195", text: "#06040F", sub: "#0A4A32",
    dot: "#06040F", tick: "#14F195", arrow: "#06040F",
  },
];

function svg(v) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="268" height="44" viewBox="0 0 268 44" role="img" aria-label="${ALT}">
  <title>${ALT}</title>
  <rect x="0.75" y="0.75" width="266.5" height="42.5" rx="21.25" fill="${v.bg}" stroke="${v.stroke}" stroke-width="1.5"/>
  <circle cx="22" cy="22" r="7" fill="${v.dot}"/>
  <path d="M18.4 22.3l2.5 2.5 4.7-5.2" fill="none" stroke="${v.tick}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="38" y="18.5" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="11" font-weight="700" letter-spacing="0.7" fill="${v.text}">CHECKED WITH AUTOCAT</text>
  <text x="38" y="31.5" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="9.5" letter-spacing="0.2" fill="${v.sub}">Free 176-tool Solana terminal</text>
  <text x="241" y="26.5" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="13" fill="${v.arrow}">&#8594;</text>
</svg>
`;
}

/* ---------------- ⚡ fast trade & snipe (same four desks as /glossary/) ---------------- */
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
        <p class="ft-sub">A badge is a check; the trade still happens on the desk you already use.</p>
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

/* ---------------- snippets (server-rendered defaults) ---------------- */
function htmlSnippet(file, target) {
  return `<a href="${target}" target="_blank" rel="noopener"><img src="${SITE}/badge/${file}" alt="${ALT}" width="268" height="44" loading="lazy"></a>`;
}
function mdSnippet(file, target) {
  return `[![${ALT}](${SITE}/badge/${file})](${target})`;
}

/* ---------------- structured data ---------------- */
function ld() {
  const url = SITE + "/badge/";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url: url,
        name: TITLE,
        description: DESC,
        isPartOf: { "@id": SITE + "/#website" },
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
          { "@type": "ListItem", position: 2, name: "Free check badge", item: url }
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
        publisher: { "@id": SITE + "/#org" }
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: [
          ["Is the AutoCat badge an audit or a safety guarantee?",
            "No. The badge says that the project ran AutoCat's free public checks on its token: the mint's authorities, the token program's extensions, the pool's LP holder and depth, and the first buyers' funding. It is a statement about checks performed on public data at a point in time. It is not an audit, not an endorsement, and not a claim that the token is safe or will hold value."],
          ["Does the badge cost anything, and do I need an account?",
            "Nothing. The badge images are static files served from autocatsol.com, the snippets are on the page, and there is no sign-up, no API key and no tracking script. Copy the HTML or Markdown, paste it into your page or README, and the badge links back to the free terminal."],
          ["Will the badge work in a GitHub README or a Notion page?",
            "Yes. The Markdown snippet uses a hosted SVG, which renders in GitHub READMEs, most wikis and any Markdown renderer that allows remote images. Where remote images are blocked, use the HTML snippet on a page you control, or link the text directly to the terminal."],
          ["Can I change the badge text or the link target?",
            "Change the link target as much as you like: the generator can point it at the site home page, at a token's scan page, or at the terminal with the mint pre-loaded. Do not change the text or the image itself. The wording has to stay accurate, because the badge describes a check, and a badge that claims more than the check did is exactly the problem it exists to prevent."],
        ].map(q => ({
          "@type": "Question", name: q[0],
          acceptedAnswer: { "@type": "Answer", text: q[1] }
        }))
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

/* ---------------- chrome ---------------- */
function head() {
  const url = SITE + "/badge/";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(TITLE)}</title>
<meta name="description" content="${esc(DESC)}">
<meta name="keywords" content="solana badge, free safety badge, embeddable badge, solana token check badge, github readme badge, autocat badge, free solana tools">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(TITLE)}">
<meta property="og:description" content="${esc(DESC)}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/badge/badge-dark.svg">
<meta property="og:image:alt" content="${ALT}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${esc(TITLE)}">
<meta name="twitter:description" content="${esc(DESC)}">
<meta name="twitter:image" content="${SITE}/badge/badge-dark.svg">
<link rel="icon" href="../favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="../favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="../favicon-192.png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="stylesheet" href="../legal.css">
<link rel="stylesheet" href="../scan/scan.css">
<link rel="stylesheet" href="../compare/compare.css">
<link rel="stylesheet" href="../guides/guides.css">
<link rel="stylesheet" href="badge.css">
<script type="application/ld+json">
${JSON.stringify(ld(), null, 2)}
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

function headerNav() {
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
      <a href="/badge/" aria-current="page">Badge</a>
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
      <a href="/badge/">Free badge</a>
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
  return `    <p class="disclaimer-box"><b>Not financial advice.</b> The badge records that free public checks were run. It is not an audit, an endorsement or a claim that any token is safe, and no check can see off-chain agreements, future unlocks or anyone's intent. Crypto assets are extremely volatile and you can lose everything you put in. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>`;
}

/* ---------------- the page ---------------- */
function page() {
  const def = VARIANTS[0];
  const tokenOptions = TOKENS.map(t =>
    `          <option value="${t.slug}">${esc(t.sym)} — ${esc(t.name)}</option>`).join("\n");

  const swatches = VARIANTS.map(v => `        <label class="bw-style">
          <input type="radio" name="bw-variant" value="${v.id}"${v.id === def.id ? " checked" : ""}>
          <span class="bw-style-in"><img src="${v.file}" alt="${ALT} — ${v.label} style" width="268" height="44" loading="lazy"><em>${v.label}</em></span>
          <i>${v.note}</i>
        </label>`).join("\n");

  return `${head()}
<body>

${headerNav()}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><span>Free check badge</span>
    </nav>

    <div class="cmp-hero g-hero gl-hero">
      <p class="lg-eyebrow">Free for any Solana project</p>
      <h1>Put the free check on your own site</h1>
      <p class="lg-meta">Checked ${LAST_CHECKED} · AutoCat research desk · static SVG, no script, no sign-up</p>
      <p class="lg-lede">If you ran the checks — the mint's authorities, the token program's extensions, the LP holder, the first buyers — say so where people can see it. This badge is a small image and a link, hosted free, and it takes one paste to add to a README, a docs page or a project site.</p>
      <div class="cmp-badges">
        <span class="cmp-badge free">3 styles</span>
        <span class="cmp-badge free">176 tools · $0</span>
        <span class="cmp-badge free">No account</span>
        <span class="cmp-badge free">No tracking</span>
      </div>
      <p class="bw-hero-shot"><img src="${def.file}" alt="${ALT}" width="268" height="44"></p>
    </div>

    <!-- ======================= WHAT IT SAYS ======================= -->
    <section class="cmp-section">
      <h2>What the badge says, and what it does not</h2>
      <p>The badge says one thing: <b>this project ran AutoCat's free public checks on its token</b> — the mint authority, the freeze authority, the Token-2022 extension list, the pool's LP holder and depth, and the funding behind the first buyers. All of those are public, all of them are free to read, and running them takes about a minute.</p>
      <p>It does not say the token is safe, audited, vetted or worth buying. Those claims cannot be made from public data at a point in time, and a badge that implied them would be the exact kind of reassurance this terminal exists to replace. The checks describe permissions and pool state; they cannot see intent, off-chain agreements, future unlocks or demand.</p>
      <div class="note"><p>The honest version of a badge is a pointer, not a certificate. Anyone can click it and re-run the same checks in the free terminal — which is why the link matters as much as the image.</p></div>
      <p>It also does not certify who is displaying it. The images are public files; any project can put one on a page. What makes the badge mean something is that the checks it names are cheap, public and repeatable, so a reader can verify the claim instead of trusting it.</p>
    </section>

    <!-- ======================= GENERATOR ======================= -->
    <section class="cmp-section bw-gen" id="generator" aria-label="Badge generator">
      <h2>Make your snippet</h2>
      <p>Pick a style and decide where the badge should point. The link is the valuable half: it can go to the terminal, to a token's scan page, or to the terminal with your mint pre-loaded so a reader lands on your token's checks.</p>

      <div class="bw-panel">
        <div class="bw-field">
          <span class="bw-label">1 · Style</span>
          <div class="bw-styles">
${swatches}
          </div>
        </div>

        <div class="bw-field">
          <span class="bw-label">2 · Where it points</span>
          <div class="bw-row">
            <label class="bw-select">
              <span>Token scan page</span>
              <select id="bw-token">
                <option value="">None — link the home page</option>
${tokenOptions}
              </select>
            </label>
            <label class="bw-input">
              <span>…or paste any mint address</span>
              <input id="bw-mint" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="e.g. DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263">
            </label>
          </div>
          <p class="bw-hint" id="bw-target" aria-live="polite">Links to ${SITE}/</p>
        </div>

        <div class="bw-field">
          <span class="bw-label">3 · Preview</span>
          <div class="bw-preview" id="bw-preview">
            ${htmlSnippet(def.file, SITE + "/")}
          </div>
        </div>
      </div>

      <div class="bw-out">
        <div class="bw-code">
          <div class="bw-code-head"><b>HTML</b><button type="button" class="bw-copy" data-copy="bw-html">Copy HTML</button></div>
          <pre><code id="bw-html">${esc(htmlSnippet(def.file, SITE + "/"))}</code></pre>
        </div>
        <div class="bw-code">
          <div class="bw-code-head"><b>Markdown — READMEs, wikis, Notion</b><button type="button" class="bw-copy" data-copy="bw-md">Copy Markdown</button></div>
          <pre><code id="bw-md">${esc(mdSnippet(def.file, SITE + "/"))}</code></pre>
        </div>
      </div>
      <p class="bw-status" id="bw-status" role="status" aria-live="polite"></p>
      <p class="fine">The image is a static SVG served from autocatsol.com, 268×44 pixels, about 2 KB. It is a plain image request: no script, no cookie, no third party, and no JavaScript needed for the badge to render. The only thing the request reveals is that a page displayed the badge.</p>
    </section>

    <!-- ======================= THREE WAYS ======================= -->
    <section class="cmp-section">
      <h2>Three ways to embed it</h2>
      <h3>1 · HTML on a page you control</h3>
      <p>Paste the HTML snippet into your site's template, next to the contract address or in the footer. The <code>target="_blank"</code> keeps a reader's page open while they check, and <code>loading="lazy"</code> means the badge does not delay your page load.</p>
      <h3>2 · Markdown in a README, wiki or doc</h3>
      <p>The Markdown snippet is an image wrapped in a link. GitHub renders remote SVGs in READMEs, so the badge appears with the project's other badges and clicks through to the checks. If an image is blocked, the alt text still names the claim.</p>
      <h3>3 · A plain text link</h3>
      <p>Sometimes a badge is the wrong shape — in a newsletter, a forum post or a security note. The link works on its own: <a href="${SITE}/">${SITE.replace("https://", "")}</a>. A sentence like "we ran AutoCat's free 176-tool checks: authorities revoked, LP burned" says more than an image anyway, as long as the sentence is true.</p>
      <div class="cta-row">
        <a class="btn primary" href="${SITE}/">Open the free 176-tool terminal ($0) →</a>
        <a class="btn" href="/glossary/">What the checks mean →</a>
        <a class="btn ghost" href="https://t.me/autocat_sol_ai_bot?start=web_bdg" target="_blank" rel="noopener noreferrer">30 commands in Telegram ↗</a>
      </div>
    </section>

    <!-- ======================= RULES ======================= -->
    <section class="cmp-section">
      <h2>Rules for carrying the badge</h2>
      <div class="bw-rules">
        <div class="bw-allow">
          <b>Please do</b>
          <ul>
            <li>Run the checks first, on the mint you are publishing.</li>
            <li>Keep the image and the wording exactly as served.</li>
            <li>Point the link at the scan page or the terminal, so a reader can verify.</li>
            <li>Repeat the checks after a big change — a new pool, a migration, a new set of authorities.</li>
          </ul>
        </div>
        <div class="bw-deny">
          <b>Please do not</b>
          <ul>
            <li>Call it an audit, a certificate, a rating or a guarantee.</li>
            <li>Change the text to say safe, verified, audited or approved.</li>
            <li>Use it on a token you have not checked, or after the checks changed.</li>
            <li>Sell it, bundle it into a paid product, or serve a modified copy.</li>
          </ul>
        </div>
      </div>
      <p>A badge is a claim, and a claim that outruns its evidence is the failure mode this site spends forty glossary pages warning about. If a badge ever says more than "the free public checks were run on this mint", it is no longer this badge and AutoCat will ask for it to come down.</p>
    </section>

    <!-- ======================= WHY IT HELPS ======================= -->
    <section class="cmp-section">
      <h2>Why carrying one helps your project</h2>
      <p>Buyers on Solana have learned to ask three questions before they read a roadmap: can the supply be printed, can the pool be withdrawn, can I be blocked from selling. A project that answers them visibly — with a link to the same public data anyone can read — spends less time defending itself and more time on whatever it is building.</p>
      <p>The badge is also a checklist in disguise. To put it up honestly you have to read the mint, the extensions, the LP holder and the first buyers, and those checks occasionally change a decision: a token stays unlaunched until an authority is revoked, a pool gets burned before the announcement. That is the outcome worth having.</p>
      <p>And for the reader, a badge on a project page is a shorter path to the terminal than a comment in a Telegram group. The click is the point: the image carries the claim, the link carries the evidence, and the free tools do the rest.</p>
    </section>

${fastTrade()}

    <!-- ======================= FAQ ======================= -->
    <section class="article">
      <h2>Questions about the badge</h2>
      <div class="qa"><b>Is the AutoCat badge an audit or a safety guarantee?</b><p>No. The badge says that the project ran AutoCat's free public checks on its token: the mint's authorities, the token program's extensions, the pool's LP holder and depth, and the first buyers' funding. It is a statement about checks performed on public data at a point in time. It is not an audit, not an endorsement, and not a claim that the token is safe or will hold value.</p></div>
      <div class="qa"><b>Does the badge cost anything, and do I need an account?</b><p>Nothing. The badge images are static files served from autocatsol.com, the snippets are on this page, and there is no sign-up, no API key and no tracking script. Copy the HTML or Markdown, paste it into your page or README, and the badge links back to the free terminal.</p></div>
      <div class="qa"><b>Will the badge work in a GitHub README or a Notion page?</b><p>Yes. The Markdown snippet uses a hosted SVG, which renders in GitHub READMEs, most wikis and any Markdown renderer that allows remote images. Where remote images are blocked, use the HTML snippet on a page you control, or link the text directly to the terminal.</p></div>
      <div class="qa"><b>Can I change the badge text or the link target?</b><p>Change the link target as much as you like: the generator can point it at the site home page, at a token's scan page, or at the terminal with the mint pre-loaded. Do not change the text or the image itself. The wording has to stay accurate, because the badge describes a check, and a badge that claims more than the check did is exactly the problem it exists to prevent.</p></div>
      <div class="cta-row">
        <a class="btn primary" href="${SITE}/">Run the free check →</a>
        <a class="btn" href="/glossary/">All 40 terms →</a>
      </div>
    </section>

${disclaimer()}
  </div>
</main>

${footerNav()}

<script>
/* =====================================================================
   Badge snippet generator. Everything here builds a string from constants
   on this page and a base58 mint the visitor pastes; nothing is fetched and
   nothing is written anywhere. Without this script the default snippets
   above are already correct and copyable by hand.
   ===================================================================== */
(function () {
  "use strict";
  var SITE = ${JSON.stringify(SITE)};
  var ALT = ${JSON.stringify(ALT)};
  var FILES = ${JSON.stringify(VARIANTS.reduce((o, v) => { o[v.id] = v.file; return o; }, {}))};
  var MAP = ${JSON.stringify(TOKENS.reduce((o, t) => { o[t.mint] = t.slug; o[t.slug] = t.slug; o[t.sym.toLowerCase()] = t.slug; return o; }, {}))};
  var BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

  var form = document.getElementById("generator");
  if (!form) return;
  var token = document.getElementById("bw-token");
  var mint = document.getElementById("bw-mint");
  var hint = document.getElementById("bw-target");
  var preview = document.getElementById("bw-preview");
  var outHtml = document.getElementById("bw-html");
  var outMd = document.getElementById("bw-md");
  var status = document.getElementById("bw-status");

  function variant() {
    var picked = form.querySelector('input[name="bw-variant"]:checked');
    return picked && FILES[picked.value] ? picked.value : "dark";
  }
  function target() {
    var raw = (mint.value || "").trim();
    var slug = MAP[(token.value || "").trim()] || MAP[raw] || MAP[raw.toLowerCase()];
    if (slug) return SITE + "/scan/" + slug + ".html";
    if (BASE58.test(raw)) return SITE + "/?ca=" + raw;
    return SITE + "/";
  }
  function html(file, url) {
    return '<a href="' + url + '" target="_blank" rel="noopener"><img src="' + SITE + "/badge/" + file +
      '" alt="' + ALT + '" width="268" height="44" loading="lazy"></a>';
  }
  function md(file, url) {
    return "[![" + ALT + "](" + SITE + "/badge/" + file + ")](" + url + ")";
  }
  function render() {
    var file = FILES[variant()];
    var url = target();
    var h = html(file, url);
    outHtml.textContent = h;
    outMd.textContent = md(file, url);
    preview.innerHTML = h;
    hint.textContent = url === SITE + "/" ? "Links to " + SITE + "/" :
      "Links to " + url.replace(SITE, "");
    status.textContent = "";
  }

  form.addEventListener("input", render);
  form.addEventListener("change", render);

  function copy(text, label, btn) {
    function done(ok) {
      status.textContent = ok ? label + " copied." : "Copy failed — select the code and copy it by hand.";
      if (btn) { var old = btn.textContent; btn.textContent = ok ? "Copied" : "Try again"; setTimeout(function () { btn.textContent = old; }, 1600); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback(text)); });
    } else { done(fallback(text)); }
  }
  function fallback(text) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (e) { return false; }
  }
  Array.prototype.forEach.call(document.querySelectorAll(".bw-copy"), function (btn) {
    btn.addEventListener("click", function () {
      var el = document.getElementById(btn.getAttribute("data-copy"));
      if (el) copy(el.textContent, btn.getAttribute("data-copy") === "bw-md" ? "Markdown" : "HTML", btn);
    });
  });
  render();
})();
</script>
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- badge.css ---------------- */
function css() {
  return `/* AutoCat — styles for /badge/.
   Loaded after legal.css, scan.css, compare.css and guides.css, so the
   palette, the article furniture, the ⚡ Fast Trade & Snipe bar and the
   CTA buttons are shared. Only the generator lives here. */
:root{--max:1040px}

.bw-hero-shot{margin:18px 0 0}
.bw-hero-shot img{display:block;max-width:100%;height:auto}

/* the generator panel: three fields, each a small labelled block, so the
   order (style → target → preview) is readable on a phone as a stack */
.bw-panel{border:1px solid var(--line-soft);border-radius:18px;padding:16px 16px 6px;margin:16px 0 0;
  background:linear-gradient(180deg,rgba(153,69,255,.07),rgba(153,69,255,.02))}
.bw-field{padding:0 0 16px;border-bottom:1px solid var(--line-soft);margin:0 0 16px}
.bw-field:last-child{border-bottom:0}
.bw-label{display:block;font-family:var(--mono);font-size:10px;font-weight:800;letter-spacing:.14em;
  text-transform:uppercase;color:#C9A6FF;margin:0 0 10px}

.bw-styles{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.bw-style{position:relative;display:block;cursor:pointer;border:1px solid var(--line-soft);border-radius:14px;
  padding:12px;background:rgba(255,255,255,.02)}
.bw-style input{position:absolute;opacity:0;width:1px;height:1px}
.bw-style-in{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.bw-style-in img{display:block;max-width:100%;height:auto}
.bw-style-in em{font-family:var(--mono);font-size:11px;font-weight:800;letter-spacing:.1em;
  text-transform:uppercase;color:var(--muted);font-style:normal}
.bw-style i{display:block;margin-top:7px;font-size:11.5px;line-height:1.5;color:var(--muted-2);font-style:normal}
.bw-style:has(input:checked){border-color:rgba(153,69,255,.65);box-shadow:0 0 0 1px rgba(153,69,255,.35) inset}
.bw-style input:focus-visible + .bw-style-in{outline:2px solid var(--green,#14F195);outline-offset:4px;border-radius:10px}

.bw-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
.bw-select,.bw-input{display:block;font-size:12px;color:var(--muted)}
.bw-select span,.bw-input span{display:block;margin:0 0 6px;font-size:11.5px;color:var(--muted-2)}
.bw-select select,.bw-input input{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;
  border:1px solid var(--line-soft);background:#0B0916;color:var(--text);font-family:var(--mono);font-size:12px}
.bw-input input::placeholder{color:#5C5872}
.bw-hint{margin:9px 0 0;font-family:var(--mono);font-size:11px;color:var(--green,#14F195);overflow-wrap:anywhere}

.bw-preview{display:flex;flex-wrap:wrap;align-items:center;gap:10px;min-height:52px;
  border:1px dashed var(--line-soft);border-radius:12px;padding:10px;background:rgba(255,255,255,.015)}
.bw-preview img{display:block;max-width:100%;height:auto}

/* two code blocks side by side on a wide screen, stacked on a phone */
.bw-out{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin:14px 0 0}
.bw-code{border:1px solid var(--line-soft);border-radius:14px;overflow:hidden;background:#0B0916}
.bw-code-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;
  border-bottom:1px solid var(--line-soft);background:rgba(255,255,255,.03)}
.bw-code-head b{font-family:var(--mono);font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.bw-copy{font-family:var(--mono);font-size:11px;font-weight:800;padding:6px 11px;border-radius:999px;cursor:pointer;
  border:1px solid rgba(153,69,255,.5);background:rgba(153,69,255,.16);color:#E8E6F0}
.bw-copy:hover,.bw-copy:focus-visible{border-color:var(--green,#14F195);color:#fff}
.bw-code pre{margin:0;padding:12px;overflow:auto}
.bw-code code{font-family:var(--mono);font-size:11.5px;line-height:1.65;color:#CFC9E6;white-space:pre-wrap;
  overflow-wrap:anywhere;display:block}
.bw-status{margin:10px 0 0;font-family:var(--mono);font-size:11px;color:var(--green,#14F195);min-height:1em}

/* the rules block: two columns, do and do-not, both readable as lists */
.bw-rules{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin:14px 0 0}
.bw-allow,.bw-deny{border:1px solid var(--line-soft);border-radius:14px;padding:12px 14px;background:rgba(255,255,255,.02)}
.bw-allow{border-color:rgba(20,241,149,.32)}
.bw-deny{border-color:rgba(255,107,107,.3)}
.bw-allow b,.bw-deny b{display:block;font-family:var(--mono);font-size:11px;letter-spacing:.1em;
  text-transform:uppercase;margin:0 0 8px}
.bw-allow b{color:#7DF3BE}
.bw-deny b{color:#FF9B9B}
.bw-allow ul,.bw-deny ul{margin:0;padding-left:18px}
.bw-allow li,.bw-deny li{margin:0 0 6px;font-size:12.5px;line-height:1.55;color:var(--muted)}

/* long mint addresses and code in the copy must not push the page sideways */
.cmp-section p,.cmp-section li,.qa p,.bw-hint{overflow-wrap:anywhere}

@media (max-width:560px){
  .bw-panel{padding:13px 13px 4px}
  .bw-code code{font-size:11px}
}
`;
}

/* ---------------- sitemap ---------------- */
function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const loc = SITE + "/badge/";
  if (xml.indexOf("<loc>" + loc + "</loc>") !== -1) { console.log("  = sitemap already lists /badge/"); return; }
  if (xml.indexOf("</urlset>") === -1) { bad("sitemap.xml has no </urlset>"); return; }
  const block = `  <url>
    <loc>${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
  xml = xml.replace(/(\s*)<\/urlset>/, "\n" + block + "\n</urlset>");
  if (!CHECK_ONLY) { writeCanonical(file, xml); console.log("  + sitemap.xml (/badge/)"); }
}

/* ---------------- index.html footer row ---------------- */
function footerRow() {
  return `    <div class="foot-scans" aria-label="Free AutoCat badge">
      <span class="fb-label">Free Check Badge</span>
      <a href="badge/">Embed the badge on your site</a>
      <a href="badge/badge-dark.svg">Dark</a>
      <a href="badge/badge-light.svg">Light</a>
      <a href="badge/badge-green.svg">Green</a>
      <a class="all" href="badge/">Get the snippet →</a>
    </div>

`;
}
function updateIndexFooter() {
  const file = path.join(ROOT, "index.html");
  let html = fs.readFileSync(file, "utf8");
  const open = '    <div class="foot-scans" aria-label="Free AutoCat badge">';
  let at = html.indexOf(open);
  if (at !== -1) {
    const close = html.indexOf("</div>", at);
    if (close === -1) { bad("index.html badge footer row is not closed"); return; }
    const current = html.slice(at, close + 6);
    const next = footerRow().replace(/\n\n$/, "");
    if (current === next) { console.log("  = index.html badge footer row is current"); return; }
    html = html.slice(0, at) + next + html.slice(close + 6);
    if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  ~ index.html badge footer row"); }
    return;
  }
  /* sit it above the glossary row: both builders rewrite their own blocks in
     place, and the scan builder only rewrites from its own anchor downward. */
  const anchor = '    <div class="foot-scans" aria-label="Solana glossary">';
  if (html.indexOf(anchor) === -1) { bad("index.html footer anchor not found"); return; }
  html = html.replace(anchor, footerRow() + anchor);
  if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  + index.html badge footer row"); }
}

/* ---------------- guides.html card ---------------- */
const G_START = "    <!-- badge-card:start -->";
const G_END = "    <!-- badge-card:end -->";
function guidesCard() {
  return `${G_START}
    <section class="card" aria-label="Free embeddable badge">
      <h2 class="h3">Running these checks on your own project?</h2>
      <p>The same checks are free for anyone, and there is a badge for projects that ran them: three styles, a static SVG served from this site, and a link back to the terminal or to a token's own scan page. One paste into a README, a docs page or a footer.</p>
      <div class="toc">
        <a href="badge/">Badge generator and snippets</a>
        <a href="badge/badge-dark.svg">Dark badge (SVG)</a>
        <a href="badge/badge-light.svg">Light badge (SVG)</a>
        <a href="badge/badge-green.svg">Green badge (SVG)</a>
      </div>
    </section>
${G_END}

`;
}
function updateGuidesCard() {
  const file = path.join(ROOT, "guides.html");
  let html = fs.readFileSync(file, "utf8");
  const at = html.indexOf(G_START);
  if (at !== -1) {
    const endAt = html.indexOf(G_END, at);
    if (endAt === -1) { bad("guides.html badge card is not closed"); return; }
    const current = html.slice(at, endAt + G_END.length + 1);
    const next = guidesCard().replace(/\n\n$/, "\n");
    if (current === next) { console.log("  = guides.html badge card is current"); return; }
    html = html.slice(0, at) + next + html.slice(endAt + G_END.length + 1);
    if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  ~ guides.html badge card"); }
    return;
  }
  const anchor = "<!-- errors-card:start -->";
  if (html.indexOf(anchor) === -1) { bad("guides.html badge anchor not found"); return; }
  html = html.replace(anchor, guidesCard() + anchor);
  if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  + guides.html badge card"); }
}

/* ---------------- validate ---------------- */
function validate() {
  if (TITLE.length < 40 || TITLE.length > 80) bad("title length " + TITLE.length);
  if (DESC.length < 110 || DESC.length > 200) bad("description length " + DESC.length);
  if (VARIANTS.length !== 3) bad("expected three badge variants");
  if (!TOKENS.length) bad("no scan tokens to point the generator at");
  console.log("  = 3 variants, " + TOKENS.length + " token targets, title " + TITLE.length + " chars, description " + DESC.length + " chars");
}

/* ---------------- run ---------------- */
validate();
if (problems) { console.log("\n" + problems + " problem(s); nothing written."); process.exit(1); }

if (!CHECK_ONLY) {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  writeCanonical(path.join(OUT, "index.html"), page());
  console.log("  + badge/index.html");
  writeCanonical(path.join(OUT, "badge.css"), css());
  console.log("  + badge/badge.css");
  VARIANTS.forEach(v => {
    writeCanonical(path.join(OUT, v.file), svg(v));
    console.log("  + badge/" + v.file);
  });
}
VARIANTS.forEach(v => { if (!fs.existsSync(path.join(OUT, v.file))) bad("missing variant file " + v.file); });
if (problems) { console.log("\n" + problems + " problem(s) after writing."); process.exit(1); }
updateSitemap();
updateIndexFooter();
updateGuidesCard();
console.log("\ndone: /badge/ generator, 3 badge images, sitemap row, footer links" + (CHECK_ONLY ? " (check only)" : ""));
