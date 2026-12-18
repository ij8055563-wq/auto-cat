#!/usr/bin/env node
/* =====================================================================
   Builds /bookmarklet.html — the free 1-click token check (SEO playbook
   Part 8 #751–775: the lightweight Chrome extension or, here, the
   bookmarklet that needs no install permission at all).

     node tools/build-bookmarklet-page.js            # write page, css, sitemap row, footer links
     node tools/build-bookmarklet-page.js --check    # validate only, no writes

   What it writes:
     bookmarklet.html          the landing page, the draggable button and
                               the whole bookmarklet in a copyable block
     bookmarklet.css           only the styles this page adds
     sitemap.xml               ensures <loc>https://autocatsol.com/bookmarklet</loc>
                               (extensionless: /x.html answers 308 since 2026-12-17)
     index.html                a footer row that links to the page (idempotent)
     guides.html               a card that links to the page (marker-delimited)

   Not produced here: the sitemap row is added, the index.html footer row and
   the guides.html card are updated in place — none of them is rewritten.

   2026-12-18 (site audit 1218j §4-2): this template now emits the four-chip
   ⚡ Fast Trade & Snipe footer row (<div class="ft-foot">) as well. Until
   today the page on disk carried it because a later sitewide footer pass
   added it to the built file, and this builder did not — so one rerun would
   have stripped four referral links from the page, silently and for good,
   which is the same failure the missing ?start=web_bkm payload had. The
   chips are the same four, in the same order and with the same titles, as
   FT_LINKS/fastTradeFoot() in tools/build-badge-page.js; that file runs its
   build on require, so its list cannot be imported here and the four lines
   live twice. A new desk belongs in both. The .fasttrade grid (the big card)
   is still not emitted: this page never carried it.

   The bookmarklet is one line of plain JavaScript in the link's href: it
   reads the visitor's text selection, then the URL's query values, then
   the path, keeps the first base58 32–44 mint, and opens
   https://autocatsol.com/?mint=<mint>#scanPanel in a new tab. No fetch, no
   storage, no wallet, no permission request.

   ai.html is never read or written by this builder.
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { canonicalHrefs, canonicalText } = require("./canonical-hrefs.js");
const { ftMore } = require("./footer-more.js");
const { ftBrand } = require("./footer-brand.js");
const { newsNav } = require("./footer-news.js");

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

const CHECK_ONLY = process.argv.indexOf("--check") !== -1;

const SITE = "https://autocatsol.com";
const BUILD = "2026-12-08-bm1a";
const TODAY = "2026-12-08";
const URL_SELF = SITE + "/bookmarklet.html";
const TITLE = "1-Click Solana Check Bookmarklet: Scan Any CA in One Tap";
const DESC = "Free bookmarklet for DexScreener, Pump.fun, Birdeye and Solscan: one click takes the mint from the page and opens AutoCat's free 176-tool check.";

/* ---------------- the bookmarklet ----------------
   Read the selection first (that is the visitor pointing at a mint), then
   the named query values a chart site uses, then the path (/token/<mint>
   on Solscan, /solana/<mint> elsewhere). The first base58 match wins and
   the terminal opens with ?mint=<mint>#scanPanel. One statement, single
   quotes only, so the same string can sit in an href attribute and in a
   <code> block without either one mangling the other. */
const BM = "javascript:(function(){var OK=/^[1-9A-HJ-NP-Za-km-z]{32,44}$/,F=/[1-9A-HJ-NP-Za-km-z]{32,44}/g,out=[];" +
  "function add(v){if(v&&OK.test(v)&&out.indexOf(v)<0)out.push(v)}" +
  "function scan(t){if(!t)return;F.lastIndex=0;var m;while((m=F.exec(String(t))))add(m[0])}" +
  "try{scan(String(window.getSelection?window.getSelection():''))}catch(e){}" +
  "try{var u=new URL(location.href),p=['mint','ca','address','token','contract','tokenAddress','pair'],i,v;for(i=0;i<p.length;i++){v=u.searchParams.get(p[i]);if(v){scan(v)}}}catch(e){}" +
  "try{scan(decodeURIComponent(location.pathname||''))}catch(e){}" +
  "var tgt=out.length?'https://autocatsol.com/?mint='+encodeURIComponent(out[0])+'#scanPanel':'https://autocatsol.com/#scanPanel';" +
  "var w=window.open(tgt,'_blank','noopener');if(w){try{w.opener=null}catch(e){}}})();";

/* the href carries the same code, with & escaped for the attribute */
const BM_ATTR = BM.replace(/&/g, "&amp;");
const BM_TEXT = BM.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* the four referral chips the footer row prints — the same four links, in the
   same order and with the same titles, as FT_LINKS in build-badge-page.js.
   That builder runs its own build on require, so the list is copied rather
   than imported; tests/affiliate-coverage.test.js checks every page that
   prints the row is styled, and tests/bookmarklet-page.test.js checks this
   page keeps its four chips. */
const FT_CHIPS = [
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
function fastTradeFoot() {
  return `    <div class="ft-foot" aria-label="Fast Trade and Snipe">
      <span class="ft-foot-k">⚡ Fast Trade &amp; Snipe</span>
${FT_CHIPS.map(l => `      <a class="ft-chip ${l.cls}" href="${l.href}" target="_blank" rel="sponsored noopener noreferrer" title="${l.title}">${l.ico} ${l.name} <em>${l.tag}</em></a>`).join("\n")}
    </div>`;
}

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const FAQ = [
  {
    q: "What is a bookmarklet, and is it safe to drag one onto my bar?",
    a: "A bookmarklet is a bookmark whose address is a short piece of JavaScript instead of a URL. When you click it, your browser runs that code on the page you are already looking at — here, on the chart site — and nothing is installed. This one only reads two things: your current text selection and the page's own address. It stores nothing, sets no cookie, asks for no permission and connects to nothing except the tab it opens on autocatsol.com. The whole code is printed on this page, so you can read it before you drag it, which is more than most extensions allow."
  },
  {
    q: "Which sites does the AutoCat bookmarklet work on?",
    a: "Any page with a Solana mint in the selection, the query string or the path: DexScreener, Pump.fun, Birdeye, Solscan, Jupiter, a Telegram web preview, even a post you selected in an X timeline. It does not depend on any of those sites' APIs or markup, so a redesign cannot break it — it looks at text, not at the page's structure."
  },
  {
    q: "What happens if it cannot find a token address on the page?",
    a: "It opens autocatsol.com with the scanner panel in view and the address field empty, so you can paste the mint yourself. Nothing is guessed and no half-matched string is sent, because a wrong mint checked confidently is worse than an empty field. On a chart site that puts the pool address in the URL, select the token's contract address on the page first: the selection is read before the URL."
  }
];

/* ---------------- the page ---------------- */
function page() {
  const faqLd = FAQ.map(f => `        {
          "@type": "Question",
          "name": ${JSON.stringify(f.q)},
          "acceptedAnswer": { "@type": "Answer", "text": ${JSON.stringify(f.a)} }
        }`).join(",\n");

  const faqHtml = FAQ.map(f => `      <div class="qa"><b>${esc(f.q)}</b><p>${esc(f.a)}</p></div>`).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(TITLE)}</title>
<meta name="description" content="${esc(DESC)}">
<meta name="keywords" content="solana bookmarklet, one click token check, free rug checker bookmarklet, dexscreener bookmarklet, pump.fun check, solscan token check, autocat bookmarklet">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${URL_SELF.replace(/\.html$/, "")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(TITLE)}">
<meta property="og:description" content="${esc(DESC)}">
<meta property="og:url" content="${URL_SELF.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/bookmarklet-og.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat bookmarklet — scan any Solana contract address in one tap">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${esc(TITLE)}">
<meta name="twitter:description" content="${esc(DESC)}">
<meta name="twitter:image" content="${SITE}/og/bookmarklet-og.png">
<meta name="twitter:image:alt" content="AutoCat bookmarklet — scan any Solana contract address in one tap">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="favicon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="stylesheet" href="legal.css">
<link rel="stylesheet" href="bookmarklet.css">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "${URL_SELF}#webpage",
      "url": "${URL_SELF}",
      "name": ${JSON.stringify(TITLE)},
      "description": ${JSON.stringify(DESC)},
      "isPartOf": { "@id": "${SITE}/#website" },
      "inLanguage": "en",
      "datePublished": "${TODAY}",
      "dateModified": "${TODAY}",
      "breadcrumb": { "@id": "${URL_SELF}#breadcrumb" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "${URL_SELF}#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "AutoCat", "item": "${SITE}/" },
        { "@type": "ListItem", "position": 2, "name": "1-click check bookmarklet", "item": "${URL_SELF}" }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": "${URL_SELF}#app",
      "name": "AutoCat — 176 Free Solana AI Tools",
      "url": "${SITE}/",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any browser that supports bookmarklets",
      "description": "A free, read-only Solana research terminal: 176 tools for contract risk, bundle and cluster forensics, pool depth, slippage and paper trading, with no wallet and no sign-up. The bookmarklet opens it with the mint from the page you are on.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "isAccessibleForFree": true,
      "publisher": { "@id": "${SITE}/#org" }
    },
    {
      "@type": "FAQPage",
      "@id": "${URL_SELF}#faq",
      "mainEntity": [
${faqLd}
      ]
    },
    {
      "@type": "Organization",
      "@id": "${SITE}/#org",
      "name": "AutoCat",
      "url": "${SITE}/",
      "logo": { "@type": "ImageObject", "@id": "${SITE}/#logo", "url": "${SITE}/autocat_logo.png" },
      "sameAs": [ "https://x.com/autocat_ai", "https://t.me/autocat_sol", "https://t.me/autocat_sol_news" ]
    }
  ]
}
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

<header class="lg-head">
  <div class="wrap">
    <a class="lg-brand" href="/">AutoCat<span>$AUTOCAT</span></a>
    <nav aria-label="Site">
      <a href="/">Terminal</a>
      <a href="/easy/">Easy tools</a>
      <a href="/scan/">Token scans</a>
      <a href="/compare/">Compare</a>
      <a href="/guides/">Guides</a>
      <a href="/glossary/">Glossary</a>
      <a href="/badge/">Badge</a>
      <a href="/bookmarklet.html" aria-current="page">Bookmarklet</a>
      <a href="/privacy.html">Privacy</a>
    </nav>
  </div>
</header>

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><span>1-click check bookmarklet</span>
    </nav>

    <p class="lg-eyebrow">Free · no extension · no permissions</p>
    <h1>One press from any chart to the token's checks</h1>
    <p class="lg-meta">Added ${TODAY} · AutoCat research desk · one line of plain JavaScript</p>
    <p class="lg-lede">You are on DexScreener, Pump.fun, Birdeye or Solscan, and the token you are reading is the one you want checked. Drag the button below to your bookmarks bar once. After that, one click reads the mint from the text you selected (or from the page's own address) and opens the free 176-tool terminal with that contract already scanning.</p>
    <div class="bm-tags">
      <span>No extension to install</span>
      <span>No wallet to connect</span>
      <span>No account</span>
      <span>176 tools · $0</span>
    </div>

    <!-- ======================= THE BUTTON ======================= -->
    <section class="card bm-card" id="button" aria-labelledby="button-h">
      <h2 id="button-h">The button</h2>
      <p>Drag it up to your bookmarks bar. Clicking it here just runs it on this page, which opens the terminal and asks you to paste an address.</p>
      <p class="bm-dragwrap">
        <a class="bm-drag" id="bmLink" href="${BM_ATTR}" draggable="true" title="Drag me to the bookmarks bar — AutoCat 1-Click Check">🔎 AutoCat 1-Click Check</a>
      </p>
      <div class="bm-actions">
        <button type="button" class="bm-copy" id="bmCopy">Copy the bookmarklet code</button>
        <span class="bm-status" id="bmStatus" role="status" aria-live="polite"></span>
      </div>
      <p class="fine">If dragging is awkward — a phone, a locked-down work laptop — copy the code and paste it as the address of a new bookmark instead. The two routes install the same one line.</p>
    </section>

    <!-- ======================= INSTALL ======================= -->
    <section class="article" id="install" aria-labelledby="install-h">
      <h2 id="install-h">Install it in about ten seconds</h2>
      <h3>1 · Show the bookmarks bar</h3>
      <p>Chrome, Edge and Brave: <code>Ctrl</code>+<code>Shift</code>+<code>B</code>, or <code>Cmd</code>+<code>Shift</code>+<code>B</code> on a Mac. Firefox: right-click the toolbar and tick <b>Bookmarks Toolbar</b>. Safari: <b>View → Show Favourites Bar</b>.</p>
      <h3>2 · Drag the button onto it</h3>
      <p>Grab <b>🔎 AutoCat 1-Click Check</b> above and drop it on the bar. It becomes a bookmark whose address is the JavaScript on this page — that is all a bookmarklet is. Firefox may warn that the address is not a normal URL: that warning is correct, and the code it will run is printed in full below.</p>
      <h3>3 · Use it on a token page</h3>
      <p>Open any Solana token on DexScreener, Pump.fun, Birdeye or Solscan, select the contract address on the page if the chart shows one, and click the bookmark. A new tab opens on the terminal with the mint already in the scanner.</p>
      <div class="note"><p>On a phone, bookmarklets are fragile: iOS Safari strips <code>javascript:</code> from a hand-edited bookmark and Android Chrome hides the bar. Use the <a href="https://t.me/autocat_sol_ai_bot?start=web_bkm" target="_blank" rel="noopener noreferrer">Telegram bot</a> there instead — paste the mint and it answers with the same checks.</p></div>
    </section>

    <!-- ======================= WHAT IT READS ======================= -->
    <section class="article" id="what" aria-labelledby="what-h">
      <h2 id="what-h">What it reads, in order</h2>
      <p>Three places, in this order, and the first Solana-shaped address wins:</p>
      <ol>
        <li><b>The text you selected.</b> Select the contract address on the page (or in a post, a Telegram preview, a spreadsheet) and your selection is what gets checked. This is the reading that is right when a chart site's URL carries a pool address rather than the token.</li>
        <li><b>The page's query string.</b> Values named <code>mint</code>, <code>ca</code>, <code>address</code>, <code>token</code>, <code>contract</code>, <code>tokenAddress</code> or <code>pair</code> — the names most Solana tools use for a mint.</li>
        <li><b>The path.</b> The part of the address after the domain, which is where Solscan and most chart sites put the token.</li>
      </ol>
      <p>A candidate has to be 32 to 44 base58 characters — the shape of a Solana public key — before it is used. That is not a check that it is a token: a wallet address and a pool address look the same. If the terminal opens on a token you did not mean, the address field is there and a paste fixes it; nothing was sent anywhere.</p>
      <div class="warn"><p><b>The honest limitation:</b> a chart site's URL often holds the <i>pool</i> address, not the mint. The bookmarklet cannot tell the two apart from the string alone, so if the scan comes back empty on DexScreener, select the contract address on the page and click again.</p></div>
    </section>

    <!-- ======================= THE CODE ======================= -->
    <section class="article" id="code" aria-labelledby="code-h">
      <h2 id="code-h">The whole thing, so you can read it</h2>
      <p>This is everything the bookmark does. It is not minified for show — there is nothing else to it: one regex for the base58 shape, three reads of the page you are on, and one <code>window.open</code>.</p>
      <pre class="bm-pre"><code id="bmCode">${BM_TEXT}</code></pre>
      <p class="fine">Read it in four parts: the address test (<code>/^[1-9A-HJ-NP-Za-km-z]{32,44}$/</code>), the selection read, the URL reads, and the tab it opens. There is no <code>fetch</code>, no <code>localStorage</code>, no <code>document.cookie</code>, no <code>XMLHttpRequest</code> and no injected script — search this page for any of those words inside the block above and you will not find one.</p>
    </section>

    <!-- ======================= SAFETY ======================= -->
    <section class="article" id="safety" aria-labelledby="safety-h">
      <h2 id="safety-h">Why a bookmarklet and not an extension</h2>
      <p>An extension asks for permissions — read and change your data on all websites — and then keeps them, silently, after you have forgotten it is installed. A bookmarklet asks for nothing. It runs only when you click it, only on the page you clicked it from, and it disappears when the tab does. For a tool whose whole job is to read one address and open one tab, that is the right amount of power.</p>
      <ul>
        <li><b>It stores nothing.</b> No cookie, no storage, no log of what you checked.</li>
        <li><b>It sends nothing.</b> The only network activity is the tab it opens on autocatsol.com, which is a normal page load with the mint in the URL — the same request as clicking a link.</li>
        <li><b>It cannot trade.</b> It has no access to a wallet, and the terminal it opens is read-only.</li>
        <li><b>You can audit it.</b> The code is above, in one line, and you can delete the bookmark at any time.</li>
      </ul>
      <p>This page itself carries the site's ad and analytics script, like every page here — that is what keeps the tools free. The bookmarklet adds none, and once it has opened the tab it is done.</p>
    </section>

    <!-- ======================= LIMITS ======================= -->
    <section class="article" id="limits" aria-labelledby="limits-h">
      <h2 id="limits-h">What one click cannot tell you</h2>
      <p>The terminal reads public data: the mint's authorities, the token program's extensions, the pool's liquidity and LP holder, the first buyers' funding, the holder distribution and the tape. It prints those as a score and a plain sentence. What it cannot see is intent — a plan to mint, an off-chain promise, a wallet that will be sold from a different address tomorrow, a team's own tokens held somewhere else.</p>
      <p>So the check is a starting point and a filter, not a green light. The tokens worth the second look are the ones that survive it; the ones that fail it rarely deserve the second look at all.</p>
      <div class="toc">
        <a href="/">Open the free 176-tool terminal ($0) →</a>
        <a href="/scan/">289 token scans</a> <!-- = ALL in tools/build-scan-pages.js; this page only links the hub -->
        <a href="/guides/how-to-check-solana-token-honeypot.html">Honeypot check guide</a>
        <a href="/badge/">Embed the check badge</a>
      </div>
    </section>

    <!-- ======================= FAQ ======================= -->
    <section class="article" aria-labelledby="faq-h">
      <h2 id="faq-h">Questions</h2>
${faqHtml}
    </section>

    <p class="disclaimer-box"><b>Not financial advice.</b> The bookmarklet opens a free read-only check on public data. It is not an audit and not a claim that any token is safe, and no check can see off-chain agreements, future unlocks or anyone's intent. Crypto assets are extremely volatile and you can lose everything you put in. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>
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
      <a href="/compare/">Compare</a>
      <a href="/guides/">Guides</a>
      <a href="/glossary/">Glossary</a>
      <a href="/badge/">Free badge</a>
      <a href="/bookmarklet.html">1-click check</a>
      <a href="/guides/">Research library</a>
      <a href="/about.html">About</a>
      <a href="/contact.html">Contact</a>
      <a href="/privacy.html">Privacy</a>
      <a href="/terms.html">Terms</a>
      <a href="/whitepaper.html">Whitepaper</a>
${newsNav()}
    </nav>
  </div>
</footer>

<script>
/* One control on this page: copy the bookmarklet code. The link itself is
   the deliverable, so nothing here builds or rewrites it. */
(function () {
  "use strict";
  var btn = document.getElementById("bmCopy");
  var status = document.getElementById("bmStatus");
  var code = document.getElementById("bmCode");
  if (!btn || !status || !code) return;

  function say(ok) {
    status.textContent = ok ? "Copied — paste it as the address of a new bookmark." :
      "Copy failed. Select the code above and copy it by hand.";
    var old = btn.textContent;
    btn.textContent = ok ? "Copied" : "Try again";
    setTimeout(function () { btn.textContent = old; }, 1800);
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
  btn.addEventListener("click", function () {
    var text = code.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { say(true); }, function () { say(fallback(text)); });
    } else { say(fallback(text)); }
  });
})();
</script>
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- the stylesheet ---------------- */
function css() {
  return `/* /bookmarklet.html — only what legal.css does not already give us. */

.crumb{display:flex;gap:8px;align-items:center;font-family:var(--mono);font-size:11px;color:var(--muted-2);margin:20px 0 14px}
.crumb .sep{color:#3E3760}
.crumb a{color:var(--muted)}

.bm-tags{display:flex;flex-wrap:wrap;gap:7px;margin:16px 0 4px}
.bm-tags span{font-family:var(--mono);font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;
  padding:5px 10px;border-radius:999px;border:1px solid rgba(20,241,149,.32);background:rgba(20,241,149,.08);color:#8DF7C0}

.bm-card{border-color:rgba(153,69,255,.34);background:
  radial-gradient(120% 180% at 0% 0%,rgba(20,241,149,.08),transparent 60%),
  radial-gradient(120% 180% at 100% 0%,rgba(153,69,255,.14),transparent 62%),
  var(--panel)}
.bm-dragwrap{margin:18px 0 14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.bm-drag{display:inline-flex;align-items:center;gap:9px;cursor:grab;user-select:none;
  padding:13px 20px;border-radius:14px;font-weight:800;font-size:15px;color:#06040F;
  background:linear-gradient(180deg,#14F195,#0FC477);border:1px solid rgba(20,241,149,.9);
  box-shadow:0 18px 40px -24px rgba(20,241,149,.9),inset 0 1px 0 rgba(255,255,255,.35)}
.bm-drag:hover{text-decoration:none;color:#06040F;filter:brightness(1.05)}
.bm-drag:active{cursor:grabbing}

.bm-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.bm-copy{font-family:var(--mono);font-size:11.5px;font-weight:800;padding:9px 14px;border-radius:999px;cursor:pointer;
  border:1px solid rgba(153,69,255,.5);background:rgba(153,69,255,.16);color:#E8E6F0}
.bm-copy:hover,.bm-copy:focus-visible{border-color:var(--green);color:#fff}
.bm-status{font-family:var(--mono);font-size:11px;color:var(--green);min-height:1em}

.bm-pre{margin:14px 0 10px;padding:14px;border-radius:14px;border:1px solid var(--line-soft);background:#0B0916;
  overflow:auto;max-height:340px}
.bm-pre code{display:block;background:none;padding:0;color:#CFC9E6;font-size:11.5px;line-height:1.7;
  white-space:pre-wrap;overflow-wrap:anywhere}

.fine{font-family:var(--mono);font-size:11px;line-height:1.6;color:var(--muted-2);margin:10px 0 0}
.disclaimer-box{border:1px solid var(--line-soft);border-radius:14px;padding:14px 16px;margin:28px 0 10px;
  font-size:12.5px;color:var(--muted);background:rgba(255,255,255,.02)}
.disclaimer-box b{color:var(--text)}

@media (max-width:560px){
  .bm-drag{width:100%;justify-content:center;font-size:14px;padding:12px 14px}
  .bm-pre code{font-size:11px}
}
`;
}

/* ---------------- sitemap ---------------- */
function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  /* The row is extensionless since 2026-12-17 (Cloudflare Pages answers
     /x.html with a 308 to /x, and every sitemap entry must say what the
     canonical says), so the form is derived here instead of reusing
     URL_SELF: the JSON-LD above still names the .html file, the sitemap
     must not. Comparing the .html form was the bug — it never matched the
     row that was already there, so a rerun added a second, redirecting
     row and broke the 1005-row count. */
  const loc = URL_SELF.replace(/\.html$/, "");
  if (xml.indexOf("<loc>" + loc + "</loc>") !== -1) { console.log("  = sitemap already lists /bookmarklet"); return; }
  if (xml.indexOf("</urlset>") === -1) { bad("sitemap.xml has no </urlset>"); return; }
  const block = `  <url>
    <loc>${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
  xml = xml.replace(/(\s*)<\/urlset>/, "\n" + block + "\n</urlset>");
  if (!CHECK_ONLY) { writeCanonical(file, xml); console.log("  + sitemap.xml (/bookmarklet.html)"); }
}

/* ---------------- index.html footer row ---------------- */
const F_OPEN = '    <div class="foot-scans" aria-label="1-click token check">';
function footerRow() {
  return `${F_OPEN}
      <span class="fb-label">1-Click Check</span>
      <a href="bookmarklet.html">Bookmarklet: one click from any chart</a>
      <a href="bookmarklet.html#install">Install steps</a>
      <a href="bookmarklet.html#code">Read the code</a>
      <a class="all" href="bookmarklet.html">Add the button →</a>
    </div>

`;
}
function updateIndexFooter() {
  const file = path.join(ROOT, "index.html");
  let html = fs.readFileSync(file, "utf8");
  const at = html.indexOf(F_OPEN);
  if (at !== -1) {
    const close = html.indexOf("</div>", at);
    if (close === -1) { bad("index.html bookmarklet footer row is not closed"); return; }
    const current = html.slice(at, close + 6);
    const next = footerRow().replace(/\n\n$/, "");
    if (current === next) { console.log("  = index.html bookmarklet footer row is current"); return; }
    html = html.slice(0, at) + next + html.slice(close + 6);
    if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  ~ index.html bookmarklet footer row"); }
    return;
  }
  /* sit it above the badge row; every footer builder rewrites only its own block */
  const anchor = '    <div class="foot-scans" aria-label="Free AutoCat badge">';
  if (html.indexOf(anchor) === -1) { bad("index.html footer anchor not found"); return; }
  html = html.replace(anchor, footerRow() + anchor);
  if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  + index.html bookmarklet footer row"); }
}

/* ---------------- guides.html card ---------------- */
const G_START = "    <!-- bookmarklet-card:start -->";
const G_END = "    <!-- bookmarklet-card:end -->";
function guidesCard() {
  return `${G_START}
    <section class="card" aria-label="1-click check bookmarklet">
      <h2 class="h3">One click from a chart to the check</h2>
      <p>A free bookmarklet for DexScreener, Pump.fun, Birdeye and Solscan: drag it to the bookmarks bar once, then one click reads the mint from the selection or the page's address and opens the terminal with that token already scanning. Plain JavaScript, no extension, no permissions, and the whole line is printed on the page so you can read it first.</p>
      <div class="toc">
        <a href="bookmarklet.html">The bookmarklet</a>
        <a href="bookmarklet.html#install">Install steps</a>
        <a href="bookmarklet.html#code">Read the code</a>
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
    if (endAt === -1) { bad("guides.html bookmarklet card is not closed"); return; }
    const current = html.slice(at, endAt + G_END.length + 1);
    const next = guidesCard().replace(/\n\n$/, "\n");
    if (current === next) { console.log("  = guides.html bookmarklet card is current"); return; }
    html = html.slice(0, at) + next + html.slice(endAt + G_END.length + 1);
    if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  ~ guides.html bookmarklet card"); }
    return;
  }
  const anchor = "    <!-- badge-card:start -->";
  if (html.indexOf(anchor) === -1) { bad("guides.html badge anchor not found"); return; }
  html = html.replace(anchor, guidesCard() + anchor);
  if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  + guides.html bookmarklet card"); }
}

/* ---------------- validate ---------------- */
let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }
function validate() {
  if (TITLE.length < 40 || TITLE.length > 70) bad("title length " + TITLE.length);
  if (DESC.length < 110 || DESC.length > 200) bad("description length " + DESC.length);
  if (/"/.test(BM)) bad("the bookmarklet must not contain a double quote");
  if (BM.indexOf("javascript:") !== 0) bad("the bookmarklet must start with javascript:");
  ["fetch(", "localStorage", "document.cookie", "XMLHttpRequest", "eval("].forEach(function (w) {
    if (BM.indexOf(w) !== -1) bad("the bookmarklet contains " + w);
  });
  if (BM.indexOf("?mint=") === -1 || BM.indexOf("#scanPanel") === -1) bad("the target URL is not the scanner deep link");
  if (BM.indexOf("/^[1-9A-HJ-NP-Za-km-z]{32,44}$/") === -1) bad("the base58 test is missing");
  if (FAQ.length !== 3) bad("expected three FAQ entries");
  try { new Function(BM.replace(/^javascript:/, "")); } catch (e) { bad("the bookmarklet does not parse: " + e.message); }
  console.log("  = one bookmarklet (" + BM.length + " chars), title " + TITLE.length +
    ", description " + DESC.length + ", " + FAQ.length + " questions");
}

/* ---------------- run ---------------- */
validate();
if (problems) { console.log("\n" + problems + " problem(s); nothing written."); process.exit(1); }

if (!CHECK_ONLY) {
  writeCanonical(path.join(ROOT, "bookmarklet.html"), page());
  console.log("  + bookmarklet.html");
  writeCanonical(path.join(ROOT, "bookmarklet.css"), css());
  console.log("  + bookmarklet.css");
}
if (!fs.existsSync(path.join(ROOT, "bookmarklet.css"))) bad("missing bookmarklet.css");
if (!fs.existsSync(path.join(ROOT, "bookmarklet.html"))) bad("missing bookmarklet.html");
if (problems) { console.log("\n" + problems + " problem(s) after writing."); process.exit(1); }
updateSitemap();
updateIndexFooter();
updateGuidesCard();
console.log("\ndone: /bookmarklet.html, its css, sitemap row, footer links" + (CHECK_ONLY ? " (check only)" : ""));
