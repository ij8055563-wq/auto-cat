#!/usr/bin/env node
/* =====================================================================
   Builds the localized guide cluster: /ko/ /ja/ /zh/ /fr/ /es/ /de/ /pt/ /vi/ /tr/.

     node tools/build-guides-intl.js            # write pages + sitemap rows
     node tools/build-guides-intl.js --check    # validate only, no writes

   What it writes:
     <lang>/guides/<slug>.html   one page per guide × language (18 pages)
     sitemap.xml                 one <url> per page (idempotent)

   The pages share the English cluster's stylesheets (legal.css, scan.css,
   compare.css and guides/guides.css) and the same blocks: hero, short
   answer, sections, HowTo steps, tool cards, the static terminal strip, the
   Telegram bot block (tools/bot-cta.js, added 2026-12-18 — the reader who has
   just read how to check a token gets the one-tap version of that check, and
   the group-add button beside it), the ⚡ Fast Trade & Snipe bar with the same
   four referral links, FAQ and a localized disclaimer. Copy lives in tools/guides-intl.data.js.

   Structured data per page: WebPage + BreadcrumbList + HowTo + FAQPage +
   SoftwareApplication + Organization, with inLanguage set to the page's
   language. Every page carries hreflang alternates for the same topic in
   the other languages and for the English twin of that topic, which is also
   the page x-default names; a topic with no English page yet emits neither.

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

const CHECK_ONLY = process.argv.indexOf("--check") !== -1;

const { UI, GUIDES_INTL, TODAY, LANGS, HUBS, TOPIC_EN } = require("./guides-intl.data.js");
/* The Telegram block the twelve language doors print (2026-12-18), reused
   here rather than retyped: these ninety pages describe the same check in the
   same twelve languages, so the sentence that offers it in one tap has to be
   the same sentence — one copy in tools/bot-cta.js, checked by
   tests/guides-intl.test.js. */
const { botCta } = require("./bot-cta.js");
const { ftMore } = require("./footer-more.js");
const { newsNav } = require("./footer-news.js");
const { ftBrand } = require("./footer-brand.js");

const SITE = "https://autocatsol.com";
const BUILD = "2026-12-18-guides-intl11";
/* Languages whose hand-written hub exists at /<lang>/guides/. A guide in one
   of these languages walks its breadcrumb through its own door instead of
   the English /guides/: the hub is where that reader's cluster starts, and
   every article pointing back at it is the link that keeps the hub from
   standing as an orphan beside forty-nine pages. The other six languages
   have no hub of their own yet, so their crumb stays on /guides/. */
const HUB_LANG = {};
(HUBS || []).forEach(h => { HUB_LANG[h.lang] = true; });
function hubPath(lang) { return HUB_LANG[lang] ? "/" + lang + "/guides/" : "/guides/"; }
function hubUrl(lang) { return SITE + hubPath(lang); }
/* pt-BR, not pt: the /pt/ cluster is written for Brazil — Brazilian
   vocabulary, dd/mm dates, og:locale pt_BR — and a bare "pt" let the
   Portuguese pages compete with Portugal's own results. */
const HREFLANG = { ko: "ko-KR", ja: "ja-JP", zh: "zh-Hans", fr: "fr", es: "es", de: "de", pt: "pt-BR", vi: "vi", tr: "tr", id: "id", hi: "hi", tl: "tl" };
const LANG_LABEL = { ko: "한국어", ja: "日本語", zh: "中文", fr: "Français", es: "Español", de: "Deutsch", pt: "Português", vi: "Tiếng Việt", tr: "Türkçe", id: "Bahasa Indonesia", hi: "हिन्दी", tl: "Filipino" };

/* ---------------- one-tap share (playbook 222) ----------------
   WhatsApp is the group chat of the five markets the Meta ads run in
   (India, Indonesia, Brazil, Vietnam, the Philippines), and a forwarded
   link there is free reach that X cannot buy. The row is two plain
   anchors — wa.me and the X intent — so it needs no script, sets no
   cookie and works with the page's own CSP straight off the markup.
   [head, WhatsApp label, X label, note, the one line that travels with
   the link] per language; the URL is the page's own canonical. */
const SHARE = {
  ko: ["이 가이드 공유", "WhatsApp 공유", "X로 공유", "가이드 제목과 링크가 채워진 메시지가 열립니다. 추적도, 앱 설치도 없습니다.", "지갑 없이 5분이면 되는 무료 솔라나 토큰 점검"],
  ja: ["このガイドを共有", "WhatsAppで共有", "Xで共有", "ガイドのタイトルとリンクが入ったメッセージが開きます。追跡もアプリのインストールもありません。", "ウォレットなし・5分でできる無料のSolanaトークン検査"],
  zh: ["分享本指南", "分享到 WhatsApp", "分享到 X", "打开时消息里已经写好了标题和链接，不做任何追踪，也不用安装应用。", "无需钱包、5 分钟就能完成的免费 Solana 代币检查"],
  fr: ["Partagez ce guide", "Partager sur WhatsApp", "Partager sur X", "Le message s'ouvre avec le titre et le lien du guide. Aucun suivi, aucune application à installer.", "Vérification de jeton Solana gratuite, sans portefeuille, en 5 minutes"],
  es: ["Comparte esta guía", "Compartir en WhatsApp", "Compartir en X", "El mensaje se abre con el título y el enlace de la guía. Sin seguimiento y sin instalar nada.", "Revisión gratuita de tokens de Solana sin cartera, en 5 minutos"],
  de: ["Diesen Leitfaden teilen", "Auf WhatsApp teilen", "Auf X teilen", "Die Nachricht öffnet sich mit Titel und Link des Leitfadens. Kein Tracking, keine App nötig.", "Kostenloser Solana-Token-Check ohne Wallet, in 5 Minuten"],
  pt: ["Compartilhe este guia", "Compartilhar no WhatsApp", "Compartilhar no X", "A mensagem abre com o título e o link do guia. Nada é rastreado e não precisa instalar nada.", "Checagem gratuita de token Solana, sem carteira, em 5 minutos"],
  vi: ["Chia sẻ hướng dẫn này", "Chia sẻ qua WhatsApp", "Chia sẻ trên X", "Tin nhắn mở ra với tiêu đề và liên kết của hướng dẫn. Không theo dõi, không cần cài ứng dụng.", "Kiểm tra token Solana miễn phí, không cần ví, trong 5 phút"],
  tr: ["Bu rehberi paylaş", "WhatsApp'ta paylaş", "X'te paylaş", "Mesaj, rehberin başlığı ve bağlantısıyla açılır. İzleme yok, uygulama kurmak gerekmez.", "Cüzdan gerekmeden 5 dakikada ücretsiz Solana token kontrolü"],
  id: ["Bagikan panduan ini", "Bagikan di WhatsApp", "Bagikan di X", "Pesan terbuka dengan judul dan tautan panduan ini. Tanpa pelacakan dan tanpa memasang aplikasi.", "Cek token Solana gratis tanpa wallet, dalam 5 menit"],
  hi: ["यह गाइड शेयर करें", "WhatsApp पर शेयर करें", "X पर शेयर करें", "गाइड का शीर्षक और लिंक भरा हुआ संदेश खुलता है। कोई ट्रैकिंग नहीं, कुछ इंस्टॉल नहीं करना है।", "बिना वॉलेट, 5 मिनट में मुफ़्त Solana टोकन जाँच"],
  tl: ["I-share ang gabay na ito", "I-share sa WhatsApp", "I-share sa X", "Bubukas ang mensahe na may pamagat at link ng gabay. Walang tracking at walang i-install.", "Libreng Solana token check, walang wallet, 5 minuto"]
};
function shareRow(g) {
  const s = SHARE[g.lang];
  if (!s) { bad(g.lang + "/" + g.slug + ": no share copy for this language"); return ""; }
  const url = urlFor(g.lang, g.slug);
  const text = encodeURIComponent(g.h1 + " — " + s[4] + "\n" + url);
  const wa = "https://wa.me/?text=" + text;
  const x = "https://twitter.com/intent/tweet?text=" + text;
  return `    <!-- ======================= SHARE THIS GUIDE ======================= -->
    <div class="scan-share guide-share" role="group" aria-label="${esc(s[0])}">
      <p class="ss-k"><span class="dot" aria-hidden="true"></span>${esc(s[0])}</p>
      <div class="ss-row">
        <a class="ss-btn ss-wa" data-share-wa href="${esc(wa)}" target="_blank" rel="noopener noreferrer">${esc(s[1])}</a>
        <a class="ss-btn ss-x" data-share-x href="${esc(x)}" target="_blank" rel="noopener noreferrer">${esc(s[2])}</a>
      </div>
      <p class="ss-note">${esc(s[3])}</p>
    </div>`;
}

let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function urlFor(lang, slug) { return SITE + "/" + lang + "/guides/" + slug + ".html"; }
/* The URL a search engine should treat as this page (2026-12-17): hreflang and
   the schema name the canonical, and a .html address is a 308 to it. */
function canonUrlFor(lang, slug) { return urlFor(lang, slug).replace(/\.html$/, ""); }
function pagePath(lang, slug) { return path.join(ROOT, lang, "guides", slug + ".html"); }
/* A guide can carry its own publication date; without one it takes the
   cluster date. The Indonesian pages of 2026-12-10 should not print the
   date the earlier batches were written. */
function guideDate(g) { return g.date || TODAY; }
/* a guide that was edited after it was published says so: the visible meta
   line, the disclaimer's "as of" date, dateModified and the sitemap's
   lastmod all follow `modified` when the entry has one, and fall back to the
   publication date when it does not. */
function guideModified(g) { return g.modified || guideDate(g); }

/* ---------------- validation ---------------- */
/* Which languages carry which topic. A topic does not have to exist in
   every language: hreflang and the language switcher are generated from
   this coverage, so no alternate ever points at a page that is not there.
   Adding a page means adding its language here. */
const TOPIC_LANGS = {
  "solana-rugpull-check": ["ko", "ja", "zh", "fr", "es", "de", "pt", "vi", "tr", "id", "hi", "tl"],
  "solana-bundle-wallet-check": ["ko", "ja", "zh", "fr", "es", "de", "pt", "vi", "tr", "id", "hi", "tl"],
  "solana-honeypot-check": ["ko", "ja", "zh", "fr", "es", "de", "pt", "tr", "hi", "id", "tl", "vi"],
  /* batch 3 — one high-intent topic per market */
  "token-2022-freeze-authority-risks": ["ja", "pt"],
  "solana-lp-burn-vs-lock-check": ["ko", "vi", "hi", "tl", "pt", "id", "de", "ja", "es", "fr", "tr"],
  "solana-slippage-mev-protection": ["es", "tr"],
  "solana-sniper-bot-detection": ["fr", "zh", "hi", "vi"],
  /* batch 5 — the two Indonesian pages playbook 143 asked for */
  "solana-token-check-before-buying": ["id", "tl", "hi", "pt", "vi", "de", "ja", "es", "fr", "tr"],
  "what-is-mint-authority": ["id", "hi", "tl", "pt", "vi", "de", "ja", "es", "fr", "tr"],
  /* batch 7 — the four pages that take /hi/ from four to eight: the two
     above plus LP burned-or-locked and the wallet-drainer signatures. */
  "solana-wallet-drainer-signatures": ["hi", "pt", "vi", "id", "tl", "de", "ja", "es", "fr"],
  /* batch 12 — the last two clusters close: the pre-buy order and sniping
     in Vietnamese, the holder distribution in Filipino. */
  "read-solana-token-holder-distribution": ["de", "id", "tl"],
  /* batch 15 — the six Korean developer guides. Korean-only topics read
     from the pages they cite, so each slug has one member and no English
     or x-default alternate is emitted for it. */
  "solana-custom-error-0x1770-decode": ["ko"],
  "solana-priority-fee-compute-unit-cost": ["ko"],
  "solana-base58-hex-address-conversion": ["ko"],
  "solana-token-2022-extension-authority-check": ["ko"],
  "deno-one-line-mcp-autocat": ["ko"],
  "browser-devtools-31-tools-guide": ["ko"],
  /* beginner 136 #100 (2026-12-19): three Hindi-only beginner guides —
     BMI and calories, percentage, unit conversion. No English twin yet,
     so each names itself as x-default and declares hreflang hi only. */
  "bmi-kaise-nikale": ["hi"],
  "percentage-kaise-nikale": ["hi"],
  "unit-convert-kaise-kare": ["hi"]
};
function langsFor(slug) {
  return LANGS.filter(l => (TOPIC_LANGS[slug] || []).indexOf(l) !== -1);
}
const seen = {};
const BANNED = [
  [/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i, "a profit promise"],
  [/\b\d[\d,.]{2,}\s*(holders|holder wallets|détenteurs)\b/i, "a holder count"],
  [/\d[\d,.]{2,}\s*(명|人)\b/, "a holder count"],
  [/(수익\s*보장|확정\s*수익|원금\s*보장|무조건\s*오릅니다)/, "a promise in Korean"],
  [/(必ず儲か|絶対に利益|確実に利益|元本保証)/, "a promise in Japanese"],
  [/(保证盈利|保证收益|稳赚|保本)/, "a promise in Chinese"],
  [/(profit garanti|rendement garanti|gains garantis|sans risque)/i, "a promise in French"],
  [/(beneficio garantizado|ganancias garantizadas|rentabilidad garantizada|sin riesgo)/i, "a promise in Spanish"],
  [/(garantierter gewinn|garantierte rendite|risikofrei|risikolos)/i, "a promise in German"],
  [/41 (free )?tools/i, "old 41-tool copy"]
];

GUIDES_INTL.forEach(g => {
  const key = g.lang + "/" + g.slug;
  if (seen[key]) bad("duplicate page " + key);
  seen[key] = g;
  if (!UI[g.lang]) { bad(key + ": unknown language"); return; }
  if (g.title.length < 15 || g.title.length > 80) bad(key + ": title length " + g.title.length);
  if (g.desc.length < 40 || g.desc.length > 220) bad(key + ": description length " + g.desc.length);
  /* Four is the floor and seven the ceiling: the five Meta-market pages carry
     three extra questions a reader there asks first (wallet, price, phone),
     and a page may hold them without the rest of the cluster changing. */
  if (!g.faq || g.faq.length < 4 || g.faq.length > 7) bad(key + ": needs four to seven FAQ entries");
  (g.faq || []).forEach(q => { if (!q[1] || q[1].length < 40) bad(key + ": FAQ answer too short"); });
  if (!g.sections || g.sections.length < 5) bad(key + ": needs at least five sections");
  if (!g.howto || !g.howto.steps || g.howto.steps.length < 4) bad(key + ": needs four HowTo steps");
  if (!g.tools || g.tools.length !== 4) bad(key + ": needs four tool cards");
  if (!g.quick || !g.quick.lines || g.quick.lines.length !== 4) bad(key + ": quick card needs four lines");
  if (g.tldr && (!Array.isArray(g.tldr) || g.tldr.length !== 3)) bad(key + ": tldr needs three lines");
  if (g.utm && !/^[a-z0-9_]+$/.test(g.utm)) bad(key + ": utm is not a plain tag");
  if (!g.badges || g.badges.length !== 4) bad(key + ": needs four badges");
  const blob = JSON.stringify(g);
  BANNED.forEach(b => { if (b[0].test(blob)) bad(key + ": " + b[1]); });
});
Object.keys(TOPIC_LANGS).forEach(slug => {
  TOPIC_LANGS[slug].forEach(lang => { if (!seen[lang + "/" + slug]) bad("missing page " + lang + "/" + slug); });
});
GUIDES_INTL.forEach(g => {
  if ((TOPIC_LANGS[g.slug] || []).indexOf(g.lang) === -1) bad(g.lang + "/" + g.slug + ": not declared in TOPIC_LANGS");
});
LANGS.forEach(lang => {
  if (!SHARE[lang] || SHARE[lang].length !== 5 || SHARE[lang].some(v => !v)) bad("share copy missing for " + lang);
});
Object.keys(TOPIC_LANGS).forEach(slug => {
  LANGS.forEach(lang => {
    if (TOPIC_LANGS[slug].indexOf(lang) !== -1 && !GUIDES_INTL.some(g => g.lang === lang && g.slug === slug)) {
      bad("missing page " + lang + "/" + slug);
    }
  });
});

/* ---------------- ⚡ fast trade & snipe (same four desks) ---------------- */
const REF = [
  { cls: "ft-trojan", ico: "🛡️", name: "Trojan Bot",
    href: "https://t.me/solana_trojanbot?start=r-00junjne4u5" },
  { cls: "ft-gmgn", ico: "🧠", name: "GMGN.AI",
    href: "https://gmgn.ai/?ref=jE7Ondch" },
  { cls: "ft-okx", ico: "🪙", name: "OKX Web3",
    href: "https://web3.okx.com/join/AUTOCAT" },
  { cls: "ft-bybit", ico: "🏦", name: "Bybit",
    href: "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link" }
];
const FT_TAG = {
  ko: ["10% 수수료 할인", "스마트머니 · 차트", "5% 수수료 할인", "$100 웰컴 기프트"],
  ja: ["手数料10%オフ", "スマートマネー＆チャート", "手数料5%オフ", "$100 ウェルカム特典"],
  zh: ["手续费 10% 优惠", "聪明钱与图表", "手续费 5% 优惠", "$100 新人礼"],
  fr: ["10 % de frais en moins", "Smart money et graphiques", "5 % de frais en moins", "100 $ de bienvenue"],
  es: ["10% menos de comisión", "Smart money y gráficos", "5% menos de comisión", "$100 de bienvenida"],
  de: ["10 % weniger Gebühr", "Smart Money &amp; Chart", "5 % weniger Gebühr", "100 $ Willkommensbonus"],
  pt: ["10% de desconto na taxa", "Smart money e gráfico", "5% de desconto na taxa", "$100 de boas-vindas"],
  vi: ["Giảm 10% phí", "Smart money &amp; biểu đồ", "Giảm 5% phí", "$100 quà chào mừng"],
  tr: ["%10 komisyon indirimi", "Akıllı para ve grafik", "%5 komisyon indirimi", "$100 hoş geldin hediyesi"],
  id: ["Diskon biaya 10%", "Smart money &amp; grafik", "Diskon biaya 5%", "Bonus $100 untuk pengguna baru"],
  hi: ["10% कम फ़ीस", "स्मार्ट मनी और चार्ट", "5% कम फ़ीस", "$100 वेलकम गिफ़्ट"],
  tl: ["10% diskwento sa fee", "Smart money at chart", "5% diskwento sa fee", "$100 welcome gift"]
};
function links(lang) {
  return REF.map((r, i) => Object.assign({}, r, { tag: FT_TAG[lang][i] }));
}
function fastTrade(lang) {
  const ui = UI[lang];
  return `    <!-- ======================= ⚡ FAST TRADE & SNIPE ======================= -->
    <section class="fasttrade" aria-label="${ui.ftK.replace(/&amp;/g, "&")}">
      <div class="ft-head">
        <p class="ft-k"><span class="dot" aria-hidden="true"></span>${ui.ftK}</p>
        <p class="ft-sub">${esc(ui.ftSub)}</p>
        <span class="ft-tag">${esc(ui.ftTag)}</span>
      </div>
      <div class="ft-grid">
${links(lang).map(l => `        <a class="ft-btn ${l.cls}" href="${l.href}" target="_blank" rel="sponsored noopener noreferrer" title="${l.name} — ${l.tag}">
          <span class="ft-ico" aria-hidden="true">${l.ico}</span>
          <span class="ft-txt"><b>${l.name}</b><em>${l.tag}</em></span>
          <span class="ft-arw" aria-hidden="true">↗</span>
        </a>`).join("\n")}
      </div>
      <p class="ft-note">${esc(ui.ftNote)}</p>
    </section>`;
}
function fastTradeFoot(lang) {
  const ui = UI[lang];
  return `    <div class="ft-foot" aria-label="${ui.ftK.replace(/&amp;/g, "&")}">
      <span class="ft-foot-k">${ui.ftFootK}</span>
${links(lang).map(l => `      <a class="ft-chip ${l.cls}" href="${l.href}" target="_blank" rel="sponsored noopener noreferrer" title="${l.name} — ${l.tag}">${l.ico} ${l.name} <em>${l.tag}</em></a>`).join("\n")}
    </div>`;
}

/* ---------------- structured data ---------------- */
function ldFor(g) {
  const ui = UI[g.lang];
  const url = canonUrlFor(g.lang, g.slug);
  const alternates = langsFor(g.slug).filter(l => l !== g.lang).map(l => ({ "@type": "WebPage", "@id": canonUrlFor(l, g.slug) }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url: url,
        name: g.title,
        description: g.desc,
        inLanguage: ui.htmlLang,
        isPartOf: { "@id": SITE + "/#website" },
        about: { "@type": "Thing", name: g.h1 },
        datePublished: guideDate(g),
        dateModified: guideModified(g),
        breadcrumb: { "@id": url + "#breadcrumb" },
        primaryImageOfPage: { "@id": SITE + "/#logo" },
        significantLink: alternates
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: ui.crumbGuides, item: hubUrl(g.lang) },
          { "@type": "ListItem", position: 3, name: g.h1, item: url }
        ]
      },
      {
        "@type": "HowTo",
        "@id": url + "#howto",
        name: g.howto.name,
        description: g.howto.description,
        totalTime: g.howto.totalTime,
        inLanguage: ui.htmlLang,
        supply: [{ "@type": "HowToSupply", name: g.howto.supply || "Mint 주소" }],
        tool: [{ "@type": "HowToTool", name: "AutoCat — 176 free Solana tools" }],
        step: g.howto.steps.map((s, i) => ({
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
        mainEntity: g.faq.map(q => ({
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
        inLanguage: ui.htmlLang,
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
function head(g) {
  const ui = UI[g.lang];
  const url = urlFor(g.lang, g.slug);
  const t = esc(g.title), d = esc(g.desc);
  const alts = langsFor(g.slug).map(l =>
    `  <link rel="alternate" hreflang="${HREFLANG[l]}" href="${canonUrlFor(l, g.slug)}">`).join("\n");
  /* The English twin of this topic, and the page x-default names. Where the
     English guide has a different slug it is TOPIC_EN's value; where no
     English page exists yet the page emits no en row, and x-default names
     the page itself (1218r: the six Korean-only guides were the only pages
     in the cluster without x-default). */
  const enPath = TOPIC_EN[g.slug] || null;
  const enCanon = enPath ? enPath.replace(/\.html$/, "") : null;
  const enTags = enCanon
    ? `  <link rel="alternate" hreflang="en" href="${SITE}${enCanon}">\n  <link rel="alternate" hreflang="x-default" href="${SITE}${enCanon}">\n`
    : `  <link rel="alternate" hreflang="x-default" href="${canonUrlFor(g.lang, g.slug)}">\n`;
  return `<!DOCTYPE html>
<html lang="${ui.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t} | AutoCat</title>
<meta name="description" content="${d}">
<meta name="keywords" content="${esc(g.keywords)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
${enTags}${alts}
<meta property="og:type" content="article">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="${ui.locale}">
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
<link rel="icon" href="../../favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="../../favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="../../favicon-192.png">
<link rel="apple-touch-icon" href="../../apple-touch-icon.png">
<link rel="stylesheet" href="../../legal.css">
<link rel="stylesheet" href="../../scan/scan.css">
<link rel="stylesheet" href="../../compare/compare.css">
<link rel="stylesheet" href="../../guides/guides.css">
<script type="application/ld+json">
${JSON.stringify(ldFor(g), null, 2)}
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
/* 2026-12-11: the guides link in this header is the current section, not
   the current page — the intl hubs are not written by this builder. */
function headerNav(lang) {
  const ui = UI[lang];
  const href = ["/", "/easy/", "/scan/", "/compare/", "/guides/", "/glossary/", "/privacy.html"];
  return `<header class="lg-head">
  <div class="wrap">
    <a class="lg-brand" href="/">AutoCat<span>$AUTOCAT</span></a>
    <nav aria-label="Site">
${ui.nav.map((n, i) => `      <a href="${href[i]}"${i === 4 ? ' aria-current="true"' : ""}>${esc(n)}</a>`).join("\n")}
    </nav>
  </div>
</header>`;
}
function footerNav(lang) {
  const ui = UI[lang];
  /* Index 5 is the footer's "research library" label. Until 2026-12-17 it
     named /guides.html, the old library page; that address is now the /guides/
     hub's legacy alias, so the label lands on the hub like index 3 does. The
     label is left as the reader knows it — two links to one hub beat one link
     to a page the site no longer links on purpose. */
  const href = ["/", "/scan/", "/compare/", "/guides/", "/glossary/", "/guides/", "/about.html", "/contact.html", "/privacy.html", "/terms.html", "/whitepaper.html"];
  return `<footer class="lg-foot">
  <div class="wrap">
    <span>© 2026 AutoCat · Solana · free public data</span>
${ftBrand()}
${ftMore(lang)}
${fastTradeFoot(lang)}
    <nav aria-label="Footer">
${ui.foot.map((n, i) => `      <a href="${href[i]}">${esc(n)}</a>`).join("\n")}
${newsNav(lang)}
    </nav>
  </div>
</footer>`;
}
/* The date a reader sees. Brazil reads dd/mm, so the /pt/ pages print
   08/12/2026 where the ISO stamp would say 2026-12-08; JSON-LD keeps ISO. */
function displayDate(lang, d) {
  d = d || TODAY;
  if (lang !== "pt") return d;
  const p = d.split("-");
  return p[2] + "/" + p[1] + "/" + p[0];
}
function disclaimer(lang, d) {
  return `    <p class="disclaimer-box">${UI[lang].disclaimer(displayDate(lang, d))}</p>`;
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

/* ---------------- one page ---------------- */
function page(g) {
  const ui = UI[g.lang];
  const url = urlFor(g.lang, g.slug);
  const others = GUIDES_INTL.filter(x => x.lang === g.lang && x.slug !== g.slug);
  /* One tagged entry point per page, so the guide that earned the visit is
     the one a dashboard credits it to. Pages without a tag keep the plain
     terminal URL. */
  const siteCta = SITE + "/" + (g.utm ? "?utm_source=" + g.utm : "");

  /* The three-line answer an AI engine can lift whole, with the two CTAs the
     brief asks for: the terminal (tagged) and the scanner itself. */
  const tldr = g.tldr ? `    <aside class="tldr" aria-label="TL;DR">
      <p class="tldr-k"><span class="dot" aria-hidden="true"></span>TL;DR</p>
      <ul>
${g.tldr.map(v => `        <li>${v}</li>`).join("\n")}
      </ul>
      <p class="tldr-cta">
        <a class="btn primary" href="${siteCta}">${esc(ui.ctaPrimary)}</a>
        <a class="btn" href="/#scanPanel">${esc(ui.ctaScans)}</a>
      </p>
    </aside>

` : "";

  const sections = g.sections.map(s => `    <section class="cmp-section">
      <h2>${s.h2}</h2>
${s.blocks.map(renderBlock).join("\n")}
    </section>`).join("\n\n");

  const howto = g.howto.steps.map((s, i) =>
    `        <li id="step-${i + 1}"><b>${s.name}.</b> ${s.text}</li>`).join("\n");

  const tools = g.tools.map(t =>
    `        <div class="tool"><b><a href="${t[2]}">${t[0]}</a></b><span>${t[1]}</span></div>`).join("\n");

  const faqHtml = g.faq.map(q => `      <div class="qa"><b>${esc(q[0])}</b><p>${esc(q[1])}</p></div>`).join("\n");

  const langRow = langsFor(g.slug).map(l =>
    l === g.lang
      ? `        <a href="${urlFor(l, g.slug)}" aria-current="page">${LANG_LABEL[l]}</a>`
      : `        <a href="${urlFor(l, g.slug)}" hreflang="${HREFLANG[l]}" lang="${UI[l].htmlLang}">${LANG_LABEL[l]}</a>`
  ).concat([`        <a href="${TOPIC_EN[g.slug] || "/guides/"}" hreflang="en" lang="en">English</a>`]).join("\n");

  const siblings = others.map(x => `          <li><a href="/${x.lang}/guides/${x.slug}.html"><b>${esc(x.h1)}</b><span>${esc(x.desc)}</span></a></li>`).join("\n");

  return `${head(g)}
<body>

${headerNav(g.lang)}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><a href="${hubPath(g.lang)}">${esc(ui.crumbGuides)}</a><span class="sep">/</span><span>${esc(g.h1)}</span>
    </nav>

    <div class="cmp-hero g-hero">
      <p class="lg-eyebrow">${esc(g.eyebrow)}</p>
      <h1>${esc(g.h1)}</h1>
      <p class="lg-meta">${esc(ui.meta(displayDate(g.lang, guideDate(g)), g.modified ? displayDate(g.lang, g.modified) : ""))}</p>
      <p class="lg-lede">${esc(g.lede)}</p>
      <div class="cmp-badges">
${g.badges.map(b => `        <span class="cmp-badge free">${esc(b)}</span>`).join("\n")}
      </div>
    </div>

${tldr}    <div class="toc" aria-label="${esc(ui.langHead)}">
${langRow}
    </div>

    <!-- ======================= QUICK ANSWER ======================= -->
    <section class="verdict" aria-label="${esc(ui.shortAnswer)}">
      <p class="verdict-k"><span class="dot" aria-hidden="true"></span>${esc(ui.shortAnswer)}</p>
      <h2>${esc(g.quick.head)}</h2>
      <ul>
${g.quick.lines.map(v => `        <li>${v}</li>`).join("\n")}
      </ul>
    </section>

${shareRow(g)}

${sections}

    <!-- ======================= HOW TO ======================= -->
    <section class="cmp-section" aria-label="Step by step">
      <h2>${esc(g.howto.name)}</h2>
      <p>${esc(g.howto.description)} ${esc(ui.fiveMin)}</p>
      <ol class="steps">
${howto}
      </ol>
    </section>

    <!-- ======================= TOOLS ======================= -->
    <section class="cmp-section">
      <h2>${esc(g.toolsHead)}</h2>
      <p>${esc(g.toolsIntro)}</p>
      <div class="tools">
${tools}
      </div>
      <div class="cta-row">
        <a class="btn primary" href="${SITE}/">${esc(ui.ctaPrimary)}</a>
        <a class="btn" href="/scan/">${esc(ui.ctaScans)}</a>
        <a class="btn ghost" href="https://t.me/autocat_sol_ai_bot?start=web_lang" target="_blank" rel="noopener noreferrer">${esc(ui.ctaTg)}</a>
      </div>
    </section>

    <!-- ======================= STATIC CHECK STRIP ======================= -->
    <div class="termstrip" aria-label="${esc(ui.stripHead)}">
      <div class="tb"><i></i><i></i><i></i><span>${esc(ui.stripHead)}</span></div>
      <div class="rows">
${ui.strip.map(r => `        <div class="row"><span>${esc(r[0])}</span><b class="${r[2]}">${esc(r[1])}</b></div>`).join("\n")}
      </div>
    </div>

${botCta(g.lang)}

${fastTrade(g.lang)}

    <!-- ======================= FAQ ======================= -->
    <section class="article">
      <h2>${esc(ui.faqTitle(g.h1))}</h2>
${faqHtml}
      <div class="cta-row">
        <a class="btn primary" href="${SITE}/">${esc(ui.ctaRun)}</a>
        <a class="btn" href="/guides/">${esc(ui.ctaAll)}</a>
      </div>
    </section>

    <!-- ======================= MORE GUIDES ======================= -->
    <section class="related-cmp" aria-label="${esc(ui.readNext)}">
      <h2>${esc(ui.readNext)}</h2>
      <ul class="cmp-links">
${siblings}
          <li><a href="/guides/"><b>${esc(ui.allInLang)}</b><span>Solana · 176 tools · free public data</span></a></li>
      </ul>
      <p class="fine"><a href="/guides/">AutoCat guides (English)</a> · <a href="/glossary/">Glossary</a> · <a href="/compare/">Tool comparisons</a> · <a href="/scan/">Token scans</a></p>
    </section>

${disclaimer(g.lang, guideModified(g))}
  </div>
</main>

${footerNav(g.lang)}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- sitemap (insert missing rows, keep everything else) ---------------- */
function sitemapEntries() {
  /* lastmod is the page's own date, not the cluster's: a batch written on a
     later day than the first one should not claim the older stamp. */
  return GUIDES_INTL.map(g => ({ loc: urlFor(g.lang, g.slug).replace(/\.html$/, ""), lastmod: guideModified(g), priority: "0.8" }));
}
function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const missing = sitemapEntries().filter(e => xml.indexOf("<loc>" + e.loc + "</loc>") === -1);
  if (!missing.length) { console.log("  = sitemap already lists the localized guides"); return; }
  const block = missing.map(e => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod || TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join("\n");
  if (xml.indexOf("</urlset>") === -1) { bad("sitemap.xml has no </urlset>"); return; }
  xml = xml.replace(/(\s*)<\/urlset>/, "\n" + block + "\n</urlset>");
  if (!CHECK_ONLY) { writeCanonical(file, xml); console.log("  + sitemap.xml (" + missing.length + " localized URLs)"); }
}

/* ---------------- run ---------------- */
if (problems) { console.log("\n" + problems + " problem(s); nothing written."); process.exit(1); }
console.log("data ok: " + GUIDES_INTL.length + " localized guides across " + LANGS.length + " languages");

if (!CHECK_ONLY) {
  GUIDES_INTL.forEach(g => {
    const dir = path.join(ROOT, g.lang, "guides");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    writeCanonical(pagePath(g.lang, g.slug), page(g));
    console.log("  + " + g.lang + "/guides/" + g.slug + ".html");
  });
}
updateSitemap();
console.log("\ndone: " + GUIDES_INTL.length + " pages" + (CHECK_ONLY ? " (check only)" : ""));
