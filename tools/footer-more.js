#!/usr/bin/env node
/* =====================================================================
   The sitewide "more free from AutoCat" footer line.

   Every page in a content cluster (guides, the ten localized guides,
   glossary, errors, comparisons, Q&A answers, cheat sheets, token scans,
   badge and bookmarklet pages) ends in the same lg-foot footer. The line
   under the copyright is the site's sitewide door row: it prints one line
   of links, in the page's own language, so a reader who lands on any
   single page can reach the newest free shelves without going back to the
   home page.

   Doors, replaced on 2026-12-10 (the 210 audit, §3-3): the previous seven
   sent five of their links to noindex,follow pages (the week 50 report,
   the Telegram bot, the MCP server, the GitHub Action and the holder
   tools). A sitewide row that spends 539 pages x 5 links on pages Google
   cannot index borrows a hop and pays it back in nothing, while the two
   newest clusters — /qa/ and /cheatsheets/ — had exactly one inbound link
   each, and /dev-tools/ was the only door to 28 pages. Every door below is
   index,follow, so the same 539-page row now pours its links into pages
   that can rank.

   Order is deliberate: the two newest shelves first (16 Q&A answers, 7
   cheat sheets — the smallest inbound counts before this change), then the
   one page that opens the 27 dev tools and the tools themselves, then the
   CLI, then the two large reading collections, and last the 289-page scan
   shelf.

   It is links only: no script, no image, no referral chip, nothing that
   changes the layout beyond one full-width line under the copyright.

   2026-12-10, second pass: the eight doors include /easy/ ("Everyday 13" since the 2026-12-18 promotion of the compound interest calculator),
   because the three beginner answers on that page — a coin missing from the
   wallet list, what a signature request means, thirty terms in three lines
   — are the pages a reader arriving from a single guide needs next.

   Used by: build-guides-pages.js, build-guides-intl.js,
   build-glossary-pages.js, build-errors-pages.js,
   build-compare-pages.js, build-qa-pages.js, build-cheatsheets-pages.js,
   build-scan-pages.js, build-badge-page.js, build-bookmarklet-page.js —
   and asserted page by page in tests/internal-circulation.test.js.
   ===================================================================== */
"use strict";

/* The eight doors the line opens. Every target must be index,follow — the
   whole point of the 2026-12-10 replacement. /easy/ joined the row the same
   day (playbook 708/718/731): the beginner shelf now answers a wallet that
   shows nothing, a signature request and the thirty words a coin page
   assumes, so the sitewide row has to lead there too. */
const TARGETS = [
  ["/qa/", "qa"],
  ["/cheatsheets/", "cheatsheets"],
  ["/dev-tools/", "devtools"],
  ["/dev/", "dev"],
  ["/easy/", "easy"],
  /* 2026-12-18: the door prints the canonical address; /cli.html answers 308. */
  ["/cli", "cli"],
  ["/guides/", "guides"],
  ["/scan/", "scan"]
];

/* One label set per language the site publishes. The English pages and
   every page outside the localized guide cluster use "en". */
const LABELS = {
  en: {
    lead: "More free from AutoCat:",
    qa: "Q&amp;A",
    cheatsheets: "Cheat sheets",
    devtools: "All dev tools",
    dev: "32 Dev Tools",
    easy: "Everyday 13",
    cli: "CLI",
    guides: "Guides",
    scan: "Token scans"
  },
  ko: {
    lead: "AutoCat 무료 도구 더 보기:",
    qa: "Q&amp;A",
    cheatsheets: "치트시트",
    devtools: "개발자 도구 전체",
    dev: "개발자 도구 32개",
    easy: "생활 도구 13가지",
    cli: "CLI",
    guides: "가이드",
    scan: "토큰 스캔"
  },
  ja: {
    lead: "AutoCat の無料ツール:",
    qa: "Q&amp;A",
    cheatsheets: "チートシート",
    devtools: "開発ツール一覧",
    dev: "開発ツール 32種",
    easy: "生活ツール13",
    cli: "CLI",
    guides: "ガイド",
    scan: "トークンスキャン"
  },
  zh: {
    lead: "AutoCat 更多免费工具：",
    qa: "问答",
    cheatsheets: "速查表",
    devtools: "全部开发工具",
    dev: "32 个开发工具",
    easy: "13 个日常工具",
    cli: "CLI",
    guides: "指南",
    scan: "代币扫描"
  },
  fr: {
    lead: "Autres outils gratuits AutoCat :",
    qa: "questions-réponses",
    cheatsheets: "fiches mémo",
    devtools: "tous les outils dev",
    dev: "32 outils dev",
    easy: "13 outils du quotidien",
    cli: "CLI",
    guides: "guides",
    scan: "scans de jetons"
  },
  es: {
    lead: "Más herramientas gratis de AutoCat:",
    qa: "preguntas y respuestas",
    cheatsheets: "hojas de referencia",
    devtools: "todas las herramientas dev",
    dev: "32 herramientas dev",
    easy: "13 herramientas diarias",
    cli: "CLI",
    guides: "guías",
    scan: "escaneos de tokens"
  },
  de: {
    lead: "Mehr kostenlos von AutoCat:",
    qa: "Fragen &amp; Antworten",
    cheatsheets: "Spickzettel",
    devtools: "alle Dev-Tools",
    dev: "32 Dev-Tools",
    easy: "13 Alltagstools",
    cli: "CLI",
    guides: "Anleitungen",
    scan: "Token-Scans"
  },
  pt: {
    lead: "Mais ferramentas grátis do AutoCat:",
    qa: "perguntas e respostas",
    cheatsheets: "folhas de dicas",
    devtools: "todas as ferramentas dev",
    dev: "32 ferramentas dev",
    easy: "13 ferramentas do dia a dia",
    cli: "CLI",
    guides: "guias",
    scan: "scans de tokens"
  },
  vi: {
    lead: "Thêm công cụ miễn phí của AutoCat:",
    qa: "hỏi đáp",
    cheatsheets: "bảng tra cứu",
    devtools: "tất cả công cụ dev",
    dev: "32 công cụ dev",
    easy: "13 công cụ hằng ngày",
    cli: "CLI",
    guides: "hướng dẫn",
    scan: "quét token"
  },
  tr: {
    lead: "AutoCat'ten daha fazla ücretsiz araç:",
    qa: "soru-cevap",
    cheatsheets: "kopya kağıtları",
    devtools: "tüm geliştirici araçları",
    dev: "32 geliştirici aracı",
    easy: "13 günlük araç",
    cli: "CLI",
    guides: "rehberler",
    scan: "token taramaları"
  },
  id: {
    lead: "Lebih banyak alat gratis dari AutoCat:",
    qa: "tanya jawab",
    cheatsheets: "lembar contekan",
    devtools: "semua alat dev",
    dev: "32 alat dev",
    easy: "13 alat harian",
    cli: "CLI",
    guides: "panduan",
    scan: "pemindaian token"
  },
  hi: {
    lead: "AutoCat के और मुफ़्त टूल:",
    qa: "प्रश्न-उत्तर",
    cheatsheets: "चीट शीट",
    devtools: "सभी डेव टूल",
    dev: "32 डेव टूल्स",
    easy: "13 रोज़मर्रा टूल",
    cli: "CLI",
    guides: "गाइड",
    scan: "टोकन स्कैन"
  },
  tl: {
    lead: "Higit pang libre mula sa AutoCat:",
    qa: "Q&amp;A",
    cheatsheets: "cheat sheet",
    devtools: "lahat ng dev tool",
    dev: "32 dev tool",
    easy: "13 araw-araw na tool",
    cli: "CLI",
    guides: "mga gabay",
    scan: "mga token scan"
  }
};

/* The line itself. Indented for the four-space level inside
   `footer.lg-foot > .wrap`, directly under the copyright span. */
function ftMore(lang) {
  const l = LABELS[lang] || LABELS.en;
  const links = TARGETS.map((t) => `<a href="${t[0]}">${l[t[1]]}</a>`).join(" \u00b7 ");
  return `    <p class="ft-more"><b>${l.lead}</b> ${links}</p>`;
}

module.exports = { TARGETS, LABELS, ftMore };
