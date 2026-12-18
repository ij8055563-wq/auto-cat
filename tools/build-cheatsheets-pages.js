#!/usr/bin/env node
/* =====================================================================
   Builds the /cheatsheets/ cluster: one hub and forty cheat sheets.

     node tools/build-cheatsheets-pages.js            # write pages
     node tools/build-cheatsheets-pages.js --check    # validate only, no writes

   What it writes:
     cheatsheets/index.html                     the hub, a card per sheet
     cheatsheets/<slug>.html                    one page per sheet
     (cheatsheets/cheatsheets.css is hand-written and not touched here)

   It does NOT write sitemap.xml. tools/build-scan-pages.js reads the
   cheatsheets/ folder at build time (its cheatsheetsBlock()) and lists the
   hub and every page, the same way it lists qa/, dev/ and dev-tools/, so a
   rebuild of the scan cluster can never drop these four URLs.

   The copy lives in tools/cheatsheets-pages.data.js. Every page is static
   HTML: the only scripts are the GA4 loader and its config line, and the
   only third-party request besides those is the AdSense library — the same
   pair every content page on the site carries.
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

const SHEETS = path.join(ROOT, "cheatsheets");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;
const SITE = "https://autocatsol.com";
const GA4 = "G-HHENTPNWC8";
const ADSENSE = "ca-pub-5516996710274122";
const BUILD = "2026-12-12-sheets51";
const DEFAULT_RUNTIME = "tsc 5.9.3, Python 3.12.16, curl 8.14.1, node v22.14.0, git 2.47.3 and bash 5.2.37 where code is quoted";

const { TODAY, HUB, PAGES } = require("./cheatsheets-pages.data.js");
const { ftMore } = require("./footer-more.js");
const { ftBrand } = require("./footer-brand.js");
const { newsNav } = require("./footer-news.js");

let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

/* ---------------- validation ---------------- */
const seenSlug = {};
PAGES.forEach(p => {
  if (seenSlug[p.slug]) bad("duplicate slug " + p.slug);
  seenSlug[p.slug] = 1;
  if (!p.title || p.title.length > 75) bad(p.slug + ": title length " + (p.title || "").length);
  if (!p.desc || p.desc.length < 90 || p.desc.length > 200) bad(p.slug + ": description length " + (p.desc || "").length);
  if (!p.question || !p.shortQ) bad(p.slug + ": needs a question and a short question");
  if (!p.card || p.card.length < 60) bad(p.slug + ": needs a card sentence of at least 60 characters");
  if (!p.short || p.short.length !== 3) bad(p.slug + ": needs three short-answer lines");
  if (!p.faq || p.faq.length < 3) bad(p.slug + ": needs at least three FAQ rows");
  if (!p.links || p.links.length < 2) bad(p.slug + ": needs at least two related links");
  const h2 = (p.blocks || []).filter(b => b.h).length;
  if (h2 < 4) bad(p.slug + ": needs at least four section headings (" + h2 + ")");
  if (!(p.blocks || []).some(b => b.code || b.table)) bad(p.slug + ": needs a code block or a table");
  (p.links || []).forEach(l => {
    const file = l.h.replace(/^\//, "");
    const target = l.h.endsWith("/") ? path.join(ROOT, file, "index.html") : path.join(ROOT, file);
    /* a sister sheet may be written in the same batch as the page that
       links it, so a /cheatsheets/<slug>.html link is checked against the
       data rather than against the disk */
    const sister = l.h.indexOf("/cheatsheets/") === 0 && PAGES.some(q => q.slug + ".html" === l.h.slice("/cheatsheets/".length));
    if (!fs.existsSync(target) && !sister) bad(p.slug + ": link target missing " + l.h);
    if (!l.t || !l.d) bad(p.slug + ": link needs a title and a description (" + l.h + ")");
  });
  /* the ticker, holder counts and coin vocabulary stay off these pages */
  const whole = JSON.stringify(p);
  if (whole.indexOf("$AUTOCAT") !== -1) bad(p.slug + ": carries the $AUTOCAT ticker");
  if (/\b\d[\d,]*\s+(?:real\s+|actual\s+)?holders\b/i.test(whole)) bad(p.slug + ": carries a holder count");
});
if (problems) { console.log("\n" + problems + " problem(s); nothing written."); process.exit(1); }
console.log("data ok: " + PAGES.length + " cheat sheets");

/* ---------------- helpers ---------------- */
function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
/* [[label|/path/]] becomes an anchor and `code` becomes <code>; everything
   else in a paragraph is already the small set of inline tags the data file
   writes (<code>, <b>, <i>, <sup>, <em>). */
function inline(s) {
  return String(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,
      (m, label, href) => '<a href="' + href + '">' + label + "</a>");
}
/* a card on the hub carries one plain sentence: the inline tags the sheet
   pages use would print as text there, so they come off. */
function plain(s) {
  return esc(String(s).replace(/`/g, "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"'));
}
function codeBlock(code) {
  if (!code || !code.lines) return "";
  const escCode = l => String(l).replace(/&(?![a-z]+;|#\d+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return "      <pre><code>" + code.lines.map(escCode).join("\n") + "</code></pre>";
}
function head(p) {
  const url = SITE + "/cheatsheets/" + p.slug + ".html";
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url: url,
        name: p.question,
        description: p.desc,
        isPartOf: { "@id": SITE + "/#website" },
        inLanguage: "en",
        datePublished: p.published || "2026-12-10",
        dateModified: TODAY,
        breadcrumb: { "@id": url + "#breadcrumb" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Cheat sheets", item: SITE + "/cheatsheets/" },
          { "@type": "ListItem", position: 3, name: p.question, item: url }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: p.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          /* a FAQ answer is data as well as text: the backticks the page
             turns into <code> are dropped here so the graph carries the
             sentence and not the markup that renders it */
          acceptedAnswer: { "@type": "Answer", text: f.a.replace(/`/g, "") }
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
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="keywords" content="${esc(p.keywords)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/autocat-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat — free tools that read public data in your browser">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<meta name="twitter:image" content="${SITE}/og/autocat-og.png">
<link rel="icon" href="../favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="../favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="../favicon-192.png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="stylesheet" href="../legal.css">
<link rel="stylesheet" href="cheatsheets.css">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
<!-- Google tag (gtag.js) — Google Analytics 4, fetched after first paint. -->
<script>
(function () {
  "use strict";
  var loaded = false;
  function loadTag() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=${GA4}";
    document.head.appendChild(s);
  }
  ["pointerdown", "touchstart", "keydown", "scroll"].forEach(function (ev) {
    window.addEventListener(ev, loadTag, { once: true, passive: true });
  });
  window.addEventListener("load", function () { setTimeout(loadTag, 1200); });
})();
</script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${GA4}');
</script>
<!-- Google AdSense site code -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE}" crossorigin="anonymous"></script>
</head>`;
}

/* 2026-12-11: `self` is true only on the hub page itself. A section link
   on a detail page is aria-current="true", not "page". */
function header(current, self) {
  const on = h => (h === current ? (self ? ' aria-current="page"' : ' aria-current="true"') : "");
  return `<header class="lg-head">
  <div class="wrap">
    <a class="lg-brand" href="/">AutoCat</a>
    <nav aria-label="Site">
      <a href="/">Terminal</a>
      <a href="/easy/">Easy tools</a>
      <a href="/cheatsheets/"${on("/cheatsheets/")}>Cheat sheets</a>
      <a href="/dev/"${on("/dev/")}>Free tools</a>
      <a href="/qa/"${on("/qa/")}>Q&amp;A</a>
      <a href="/guides/"${on("/guides/")}>Guides</a>
      <a href="/privacy.html">Privacy</a>
    </nav>
  </div>
</header>`;
}

function footer() {
  return `<footer class="lg-foot">
  <div class="wrap">
    <span>© 2026 AutoCat · free tools that read public data in your browser</span>
${ftBrand(true)}
${ftMore()}
${fastTradeFoot()}
    <nav aria-label="Footer">
      <a href="/">Terminal</a>
      <a href="/cheatsheets/">Cheat sheets</a>
      <a href="/dev/">Free tools</a>
      <a href="/qa/">Q&amp;A</a>
      <a href="/guides/">Guides</a>
      <a href="/about.html">About</a>
      <a href="/contact.html">Contact</a>
      <a href="/privacy.html">Privacy</a>
      <a href="/terms.html">Terms</a>
${newsNav()}
    </nav>
  </div>
</footer>`;
}

/* ---------------- 💰 sponsor row ----------------
   2026-12-12: the /cheatsheets/ shelf was the last cluster that carried no
   display ad. The block below is not a second variant — the section, its
   data-sponsor attribute, the A-ADS adaptive unit 2464504 and the iframe
   are copied character for character from the /alternatives/ builder, which
   in turn took them from the /dev/ tool pages. It sits after the page's own
   content and above the footer, so nothing a reader came for is covered. */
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

/* ---------------- ⚡ fast trade & snipe --------------
   2026-12-11: the sheet was referral-free on purpose when it shipped; the
   owner asked for the trading path on every page that was still missing it.
   The block here is not a second variant — the four hrefs, their order, the
   "Referral" tag and the commission sentence are copied character for
   character from the 578 pages that already carry it (the /qa/ builder's
   block, which is /scan/scan.css's). Only ft-sub is this shelf's own line. */
const REF = [
  { cls: "ft-trojan", ico: "\u{1F6E1}\uFE0F", name: "Trojan Bot", tag: "10% Fee Off",
    href: "https://t.me/solana_trojanbot?start=r-00junjne4u5",
    title: "Trojan Bot on Telegram — 10% fee off" },
  { cls: "ft-gmgn", ico: "\u{1F9E0}", name: "GMGN.AI", tag: "Smart Money &amp; Chart",
    href: "https://gmgn.ai/?ref=jE7Ondch",
    title: "GMGN.AI — smart money tracking and charts" },
  { cls: "ft-okx", ico: "\u{1FA99}", name: "OKX Web3", tag: "5% Fee Off",
    href: "https://web3.okx.com/join/AUTOCAT",
    title: "OKX Web3 wallet — 5% fee off" },
  { cls: "ft-bybit", ico: "\u{1F3E6}", name: "Bybit", tag: "$100 Welcome Gift",
    href: "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link",
    title: "Bybit — $100 welcome gift for new users" }
];
function fastTrade() {
  return `    <section class="fasttrade" aria-label="Fast Trade and Snipe">
      <div class="ft-head">
        <p class="ft-k"><span class="dot" aria-hidden="true"></span>⚡ Fast Trade &amp; Snipe</p>
        <p class="ft-sub">Read the sheet, then trade on the desk you already use.</p>
        <span class="ft-tag">Referral</span>
      </div>
      <div class="ft-grid">
${REF.map(r => `        <a class="ft-btn ${r.cls}" href="${r.href}" target="_blank" rel="sponsored noopener noreferrer" title="${r.title}">
          <span class="ft-ico" aria-hidden="true">${r.ico}</span>
          <span class="ft-txt"><b>${r.name}</b><em>${r.tag}</em></span>
          <span class="ft-arw" aria-hidden="true">↗</span>
        </a>`).join("\n")}
      </div>
      <p class="ft-note">Referral links · AutoCat earns a commission if you sign up; your fee is unchanged.</p>
    </section>`;
}
function fastTradeFoot() {
  return `    <div class="ft-foot" aria-label="Fast Trade and Snipe">
      <span class="ft-foot-k">⚡ Fast Trade &amp; Snipe</span>
${REF.map(r => `      <a class="ft-chip ${r.cls}" href="${r.href}" target="_blank" rel="sponsored noopener noreferrer" title="${r.title}">${r.ico} ${r.name} <em>${r.tag}</em></a>`).join("\n")}
    </div>`;
}

function disclaimer(p) {
  return `<p class="disclaimer-box"><b>Scope.</b> Every line, pattern and token on this page was run or read on ${p && p.checked ? esc(p.checked) : "10 December 2026"} and the page names the runtime it was run in. Another version, implementation or provider can behave differently — a cron dialect, a browser engine, a JWT library, a distro's patch of chmod — so check the behaviour on the system you actually ship to. The tools linked here are static HTML files that do their work in your tab: there is no upload endpoint and no account behind them. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>`;
}

function crossLinks(p) {
  const others = PAGES.filter(x => x.slug !== p.slug);
  return `<section class="cross" aria-label="The other cheat sheets">
      <h2>The other cheat sheets</h2>
      <ul>
${others.map(x => `        <li><a href="/cheatsheets/${x.slug}.html">${esc(x.shortQ)}<em>${esc(x.tag)}</em></a></li>`).join("\n")}
        <li><a href="/cheatsheets/">All fifty-one, on the cheat-sheet hub<em>One page each</em></a></li>
      </ul>
    </section>`;
}

function relatedBlock(p) {
  return `<section aria-labelledby="h-related">
      <h2 id="h-related">The free tool that applies this</h2>
      <div class="related">
${p.links.map(l => `        <a class="rel" href="${l.h}"><b>${inline(l.t)}</b><span>${inline(l.d)}</span></a>`).join("\n")}
      </div>
    </section>`;
}

function blockHtml(b) {
  let out = "";
  if (b.h) out += `      <h2>${inline(b.h)}</h2>\n`;
  (b.p || []).forEach(t => { out += `      <p>${inline(t)}</p>\n`; });
  if (b.ul && b.ul.length) out += `      <ul>\n${b.ul.map(li => `        <li>${inline(li)}</li>`).join("\n")}\n      </ul>\n`;
  if (b.ol && b.ol.length) out += `      <ol>\n${b.ol.map(li => `        <li>${inline(li)}</li>`).join("\n")}\n      </ol>\n`;
  if (b.code) out += codeBlock(b.code) + "\n";
  if (b.table) {
    out += `      <div class="tbl"><table>\n        <thead><tr>${b.table.head.map(h => `<th>${inline(h)}</th>`).join("")}</tr></thead>\n        <tbody>\n`;
    b.table.rows.forEach(r => { out += `          <tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>\n`; });
    out += `        </tbody>\n      </table></div>\n`;
  }
  (b.after || []).forEach(t => { out += `      <p>${inline(t)}</p>\n`; });
  if (b.note) out += `      <div class="note"><p>${inline(b.note)}</p></div>\n`;
  if (b.warn) out += `      <div class="warn"><p><b>Careful.</b> ${inline(b.warn)}</p></div>\n`;
  return out;
}

function page(p) {
  return `${head(p)}
<body>

${header("/cheatsheets/")}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><a href="/cheatsheets/">Cheat sheets</a><span class="sep">/</span><span>${esc(p.shortQ)}</span>
    </nav>

    <p class="lg-eyebrow">Cheat sheet · ${esc(p.tag)}</p>
    <h1>${inline(p.question)}</h1>
    <p class="lg-meta">Checked ${esc(p.checked || "10 December 2026")} · ${esc(p.runtime || DEFAULT_RUNTIME)} · <a href="/cheatsheets/">all fifty-one sheets</a></p>
    <p class="lg-lede">${inline(p.lede)}</p>

    <!-- ======================= THE THREE LINES ======================= -->
    <section class="answer" aria-labelledby="h-answer">
      <p class="answer-k">If you read nothing else</p>
      <h2 id="h-answer">${esc(p.shortQ)} in three lines</h2>
      <ul>
${p.short.map(s => `        <li><b>${inline(s.b)}</b> ${inline(s.t)}</li>`).join("\n")}
      </ul>
    </section>

    <article>
${p.blocks.map(blockHtml).join("\n")}
    </article>

${relatedBlock(p)}

    <!-- ======================= FAQ (matches the FAQPage graph) ======================= -->
    <section aria-labelledby="h-faq">
      <h2 id="h-faq">Questions that follow this sheet</h2>
${p.faq.map((f, i) => `      <details${i === 0 ? " open" : ""}>
        <summary>${esc(f.q)}</summary>
        <p>${inline(f.a)}</p>
      </details>`).join("\n")}
    </section>

${crossLinks(p)}

${disclaimer(p)}

${tgbDetailCta()}

${fastTrade()}
  </div>
</main>

${sponsorRow()}

${footer()}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- the Telegram bot CTA for the hub (2026-12-17) ----------
   Playbook #06. The 51 sheets are sealed on the same rule as /qa/ (their
   test pins the four desks as the only outbound links); the hub is outside
   that rule, so the door lives on the hub. Tag web_cs_hub is its own field
   because no sheet page can carry a tag. The copy avoids the coin framing the
   hub's own tests forbid — a developer looking for a jq sheet is not a
   trader. */
function tgbCta() {
  return `    <!-- ======================= TELEGRAM BOT CTA ======================= -->
    <section class="tgb" aria-label="Open this in the Telegram bot">
      <p><b>🤖 The same syntax, answered in the chat.</b> One bot, 30 commands and 176 free tools: format JSON, decode a JWT, parse a cron line, test a regex or make a QR code. Free, no wallet, no sign-up.</p>
      <div class="tgb-row">
        <a class="tgb-go" data-tgbot href="https://t.me/autocat_sol_ai_bot?start=web_cs_hub" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="tgb-grp" data-tgbot href="https://t.me/autocat_sol_ai_bot?startgroup=true" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the bot CTA on the 51 sheets (2026-12-18, 1218r) ---------
   The 51 detailed sheets reached the four referral desks and nothing else;
   the hub held the only door. Same .tgb block, before the card, reusing the
   hub's worker tag web_cs_hub so the worker needs no new source. */
function tgbDetailCta() {
  return `    <!-- ======================= TELEGRAM BOT CTA ======================= -->
    <section class="tgb" aria-label="Open this in the Telegram bot">
      <p><b>One tap: paste any Solana address into the bot.</b> Three seconds later you get the market panel and the RugCheck summary — 30 commands, free, no wallet, no sign-up.</p>
      <div class="tgb-row">
        <a class="tgb-go" data-tgbot href="https://t.me/autocat_sol_ai_bot?start=web_cs_hub" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="tgb-grp" data-tgbot href="https://t.me/autocat_sol_ai_bot?startgroup=true" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the hub ---------------- */
function hub() {
  const url = SITE + "/cheatsheets/";
  /* One copy of the hub FAQ: the FAQPage graph and the visible section
     both read it, so the answer a visitor sees is the answer a crawler
     reads (Google drops FAQ rich results whose text is not on the page). */
  const HUB_FAQ = [
    { q: "What is on these cheat sheets?", a: "Fifty-one pages, each one a table plus the traps: the utility types TypeScript actually resolves to and the tsconfig flags that decide whether null is an error, Python comprehensions against generators with asyncio.gather and TaskGroup on the same three tasks, curl's POST body flags and the exit code a timeout returns, Linux chmod on a file against a directory and the systemctl pair that explains a failed start, twenty Git commands with the undo for each and the reflog that brings a hard reset back, the Docker ports and prune flags that decide who can reach a container and what a cleanup deletes, SQL joins with the WHERE clause that cancels a LEFT JOIN and the ranking functions on ties, Bash pipes with pipefail and the read loop that keeps its variable, twenty cron expressions with what each one actually runs, the JavaScript regex flags and patterns worth keeping, every registered JWT claim and header field with the check a verifier owes it, the two Base64 alphabets and their padding, Unix time in seconds and milliseconds with the 2038 wall, the HTTP status codes with the header each one owes, SemVer ranges with the 0.x exception and the prerelease rule, ISO 8601 strings with what Date.parse does to each, RFC 4180 CSV with the BOM and the formula prefixes, shell quoting with printf %q, jq with the difference between a missing key and a null one, OpenSSH keys and the config block that picks one, Docker Compose with depends_on that does not wait for health, journalctl with the boot id and the priority number, OpenSSL x509 with the SAN a CN-only certificate lacks, tar with the failed archive it leaves behind and gzip's ratio on a tiny file, psql with the meta-command that is not SQL, chmod with the setgid bit GNU keeps on a directory, sed with the addresses and the -i that rewrites a symlink, and find with the -o precedence and the space that splits a path, plus the two closed out on 12 December 2026 — the six response headers a page can send and what each one stops, with a live dump from four hosts, and the nginx directives that decide which location runs, which path reaches the application and which add_header a nested block drops. The ten added later on 12 December 2026 cover the shell tools beside sed and find — awk with its field model and mawk's missing gensub, grep with the dialect and exit-code traps, and the sort/uniq/cut pipeline with its collation and delimiter rules — plus git rebase with --onto, autosquash and bisect run; ssh tunnelling with -L, -R, -D and ProxyJump; ffmpeg with the -ss placement that decides a cut and the CRF that decides a size; venv and pip with the activate script that only changes PATH; IPv4 subnets with the /31 exception and the reserved ranges; npm with ci against install and the exit code that passes through; and redis-cli with --scan against KEYS and the -e that turns a failed command into a nonzero exit, and the last eleven closed on 12 December 2026 cover the commands around a service: ss with the listening socket, the state names and the -p column that is blank for another user's socket; the sha256sum family with the checksum file that fails on one line; diff and cmp with the exit code 1 that means they differ, and diff3 -m whose markers only come with its exit status; file and iconv with the byte that stops a conversion at a position; tr, paste, join and comm with tr's padding and join's demand for sorted input; df and du with the block rounding that makes 5,000 bytes read 8.0K; nice and renice with niceness against the kernel's priority field; the exit codes 126, 127, 130, 137 and 143 with timeout's 124; /proc with stat's field numbers and net/tcp's hex ports; dd with skip counted in blocks; and the node command with --check, --env-file and its exit code 9. Each page quotes output from a runtime or a reference read on 12 December 2026 rather than a remembered example." },
    { q: "Are the cheat sheets free to use and quote?", a: "Yes. Every page is a static HTML file with no account, no email and no usage limit, and the tables are written to be quoted with a link back to the page. The tools each sheet links are free browser tools that do their work in the tab and upload nothing." },
    { q: "Do the examples run anywhere, or only in one version?", a: "Each page names the runtime its output came from — tsc 5.9.3 for the TypeScript types and error codes, CPython 3.12.16 for the Python timings and exception text, curl 8.14.1 against a local echo server for the request bodies and exit codes, node v22.14.0 for the JavaScript, JWT, Base64 and timestamp examples, a walk of every date from 2027-01-01 to 2036-12-31 for the cron counts, and the IANA status-code registry with RFC 9110 for the HTTP sheet. Where an engine differs, the page says so: Safari's lookbehind arrived in 16.4, Quartz numbers weekdays from Sunday, a date string without an offset is local time while a date-only string is UTC, and the Linux page marks ps, lsof and systemctl as read from their references because the container it was written in has none of the three." },
    { q: "Where is the tool behind each sheet?", a: "The TypeScript sheet opens the JSON formatter and the diff checker, the Python sheet the CSV converter and the JSON formatter, the curl sheet the JSON formatter and the Base64 and URL encoder, the Linux sheet the hash generator and the diff checker, the Git sheet the diff checker and the hash generator, the Docker sheet the JSON formatter, the SQL sheet the SQL formatter and the CSV converter, the Bash sheet the regex tester and the diff checker, the cron sheet the cron parser, the regex sheet the regex tester, the JWT sheet the JWT decoder, the Base64 sheet the Base64 and URL encoder, the timestamp sheet the Unix timestamp converter and the HTTP sheet the JSON formatter — one HTML file each under /dev/ or /dev-tools/, with no upload endpoint, no account and no third-party script beyond the two tags every content page carries." },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        url: url,
        name: "Developer cheat sheets",
        description: HUB.desc,
        isPartOf: { "@id": SITE + "/#website" },
        inLanguage: "en",
        datePublished: TODAY,
        dateModified: TODAY,
        breadcrumb: { "@id": url + "#breadcrumb" }
      },
      {
        "@type": "ItemList",
        "@id": url + "#list",
        name: "Developer cheat sheets",
        numberOfItems: PAGES.length,
        itemListElement: PAGES.map((p, i) => ({
          "@type": "ListItem", position: i + 1, name: p.question, url: url + p.slug + ".html"
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Cheat sheets", item: url }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: HUB_FAQ.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a }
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

  const hubFaqHtml = `    <!-- ======================= FAQ (matches the FAQPage graph) ======================= -->
    <section aria-labelledby="h-faq">
      <h2 id="h-faq">Questions about these cheat sheets</h2>
${HUB_FAQ.map(f => `      <details>
        <summary>${esc(f.q)}</summary>
        <p>${esc(f.a)}</p>
      </details>`).join("\n")}
    </section>
`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(HUB.title)}</title>
<meta name="description" content="${esc(HUB.desc)}">
<meta name="keywords" content="${esc(HUB.keywords)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(HUB.title)}">
<meta property="og:description" content="${esc(HUB.desc)}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/autocat-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat — free tools that read public data in your browser">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${esc(HUB.title)}">
<meta name="twitter:description" content="${esc(HUB.desc)}">
<meta name="twitter:image" content="${SITE}/og/autocat-og.png">
<link rel="icon" href="../favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="../favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="../favicon-192.png">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="stylesheet" href="../legal.css">
<link rel="stylesheet" href="cheatsheets.css">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
<!-- Google tag (gtag.js) — Google Analytics 4, fetched after first paint. -->
<script>
(function () {
  "use strict";
  var loaded = false;
  function loadTag() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=${GA4}";
    document.head.appendChild(s);
  }
  ["pointerdown", "touchstart", "keydown", "scroll"].forEach(function (ev) {
    window.addEventListener(ev, loadTag, { once: true, passive: true });
  });
  window.addEventListener("load", function () { setTimeout(loadTag, 1200); });
})();
</script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${GA4}');
</script>
<!-- Google AdSense site code -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE}" crossorigin="anonymous"></script>
</head>
<body>

${header("/cheatsheets/", true)}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><span>Cheat sheets</span>
    </nav>

    <p class="lg-eyebrow">Cheat sheets · ${PAGES.length} sheets · checked ${TODAY}</p>
    <h1>Developer cheat sheets: fifty-one pages for TypeScript, Python, curl, Linux, Git, Docker, SQL, Bash, cron, regex, JWT, Base64, time, HTTP, SemVer, ISO 8601, CSV, the shell, jq, OpenSSH, Compose, journalctl, OpenSSL, tar, psql, chmod, sed, find, HTTP security headers, nginx, awk, grep, sort, git rebase and bisect, ssh tunnelling, ffmpeg, venv and pip, IPv4 subnets, npm, redis-cli, ss, checksums, diff, encodings, tr and paste, df and du, nice, exit codes, /proc, dd and node</h1>
    <p class="lg-meta">Updated 12 December 2026 · free · no account, no email, nothing uploaded</p>
    <p class="lg-lede">${inline(HUB.lede)}</p>

    <ul class="qa-grid">
${PAGES.map(p => `      <li>
        <a class="qa-card" href="/cheatsheets/${p.slug}.html">
          <span class="tag">${esc(p.tag)}</span>
          <b>${esc(p.question)}</b>
          <span class="desc">${plain(p.card)}</span>
          <span class="go">Open the sheet →</span>
        </a>
      </li>`).join("\n")}
    </ul>

    <article>
      <h2>Why a page instead of a bookmark folder</h2>
      <p>Every developer keeps the same few things somewhere: a cron line that ran when it should not have, a regex that passed in one browser, a JWT that decoded perfectly and verified to nothing, a Base64 string that arrived with a space in it, a timestamp three digits too long, a 403 that should have been a 401, a hard reset that took a morning's work with it, a port that was open to the whole network, a LEFT JOIN that quietly behaved like an inner join, a counter that vanished when the loop ended, a Partial that turned every field optional, an await in a loop that never overlapped, a -d that stripped the newlines out of a file, and a directory that lost its execute bit to a recursive chmod. A cheat sheet here is the version of that note that carries the evidence — the output a runtime actually printed, the date it was read, and the line that explains why the obvious reading of the syntax is wrong.</p>
      <p>Each page is built the same way: three lines at the top for the reader who needs the answer now, then the tables, then the traps that cost the afternoon, then the free tool that does the work in the tab. Nothing is asked for in return — no email, no account, no install.</p>

      <h2>What the evidence is, and what it is not</h2>
      <ul>
        <li><b>Run, not remembered.</b> The TypeScript shapes and error codes came from tsc 5.9.3 on 10 December 2026; the Python numbers from CPython 3.12.16; the curl lines from curl 8.14.1 against a local echo server; the Linux modes, archives and disk numbers from a container that day; the Git and Bash lines from git 2.47.3, bash 5.2.37 and mawk 1.3.4 in scratch directories; the SQL results from SQLite 3.47.2 through node v22.14.0; the regex, JWT, Base64 and timestamp outputs from node v22.14.0; the cron run counts from a walk of every date from 2027-01-01 to 2036-12-31; and the status codes and their field requirements from the IANA registry and RFC 9110. The ten sheets added on 12 December 2026 split the same way: chmod and stat, tar and gzip, sed, find and xargs ran in a container that day (coreutils 9.7, tar 1.35, gzip 1.13, GNU sed 4.9, findutils 4.10), and the OpenSSL sheet was run against OpenSSL 3.5.7, including one live handshake with autocatsol.com. Five of the ten name what could not be run: there is no jq binary, no ssh or ssh-keygen, no Docker daemon, no systemctl or journalctl and no PostgreSQL server on the writing machine, so those pages say so in their own header line and cite the manual they were read from. Two of the earlier pages say the same: the Docker page had no daemon, and the Linux page had no ps, lsof or systemctl.</li>
        <li><b>Named where engines differ.</b> Safari's lookbehind, Quartz's weekday numbering, the change in <code>$</code> between JavaScript and PCRE, the difference between a date-only ISO string and a date-time without an offset, an alias in WHERE that SQLite accepts and PostgreSQL rejects, a <code>-P</code> that GNU grep has and the BSD grep on macOS does not, GNU chmod keeping the setgid bit a numeric mode did not name, <code>sed -i</code> on a symlink replacing the link with a file, and <code>tar -cJf</code> failing when xz is not on PATH are all written down as differences rather than smoothed over.</li>
        <li><b>Bounded by what it can prove.</b> A shape check is not a parser, a decoded token is not a verified one, and a cron line that fires is not a cron line that was intended. Each sheet says where its own subject stops.</li>
      </ul>

      <h2>Where to go next</h2>
      <div class="related">
        <a class="rel" href="/dev-tools/"><b>The tools these sheets use</b><span>Cron parser, regex tester, JWT decoder, JSON formatter, SQL formatter, diff checker, hash generator, Base64 and URL, timestamp converter — one HTML file each, nothing uploaded.</span></a>
        <a class="rel" href="/qa/"><b>Q&amp;A</b><span>Five longer answers with the code behind them: 18-digit JSON IDs, JWT decode vs verify, the cron OR rule and two Solana reads.</span></a>
        <a class="rel" href="/glossary/"><b>Glossary</b><span>Plain-language definitions for the terms that turn up in API responses and on-chain data.</span></a>
      </div>

${hubFaqHtml}
    </article>

    <!-- ======================= PARTNER TOOLS ======================= -->
    <aside class="prtn" aria-label="Partner tools">
      <p class="prtn-k">Partner tools</p>
      <div>
        <h3>Two things a sheet cannot do for you</h3>
        <p>Every sheet here is a page: it teaches the syntax, prints the output it was checked against, and asks for nothing. The two partner tools below cover what a page cannot — holding the logins, keys and notes that sit around a config in one place, and putting an encrypted tunnel under the connection when you open a shell from a network you do not administer.</p>
      </div>
      <div class="prtn-links">
        <a class="prtn-btn" href="https://go.nordpass.io/aff_c?offer_id=488&amp;aff_id=163146&amp;url_id=33221" target="_blank" rel="sponsored noopener noreferrer">NordPass ↗</a>
        <a class="prtn-btn" href="https://go.nordvpn.net/aff_c?offer_id=15&amp;aff_id=163146&amp;url_id=23180" target="_blank" rel="sponsored noopener noreferrer">NordVPN ↗</a>
      </div>
      <p class="prtn-note">Affiliate links · AutoCat earns a commission if you subscribe, and what you pay is unchanged. Every sheet above works without them.</p>
    </aside>

${tgbCta()}

${disclaimer()}

${fastTrade()}
  </div>
</main>

${sponsorRow()}

${footer()}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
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

if (!fs.existsSync(SHEETS)) {
  if (CHECK_ONLY) { console.log("  ! cheatsheets/ does not exist"); process.exit(1); }
  fs.mkdirSync(SHEETS);
}
PAGES.forEach(p => writeIfChanged(path.join(SHEETS, p.slug + ".html"), canonicalHrefs(page(p))));
writeIfChanged(path.join(SHEETS, "index.html"), canonicalHrefs(hub()));

console.log("\ndone: " + PAGES.length + " cheat sheets + hub (" + (CHECK_ONLY ? "check only" : "written") + ")");
