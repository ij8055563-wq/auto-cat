#!/usr/bin/env node
/* =====================================================================
   The sitewide "more free from AutoCat" footer line.

   Every page in a content cluster (guides, the ten localized guides,
   glossary, errors, comparisons, token scans, badge and bookmarklet
   pages) ends in the same lg-foot footer. Before this module that footer
   led only to the terminal, the scans, the guides and the glossary, so
   the pages that actually hold readers — the 500-odd static reads — had
   no path to the newer free products: the week 50 report, the Telegram
   bot, the CLI, the MCP server, the GitHub Action, the holder door and
   the twenty-six free browser tools under /dev/ (opened to the index on
   2026-12-09, and otherwise reachable only from the home page).

   This module prints that path as one line, in the page's own language,
   so a reader who lands on any single guide can reach two or three more
   pages without going back to the home page. It is links only: no
   script, no image, no referral chip, nothing that changes the layout
   beyond one full-width line under the copyright.

   Used by: build-guides-pages.js, build-guides-intl.js,
   build-glossary-pages.js, build-errors-pages.js,
   build-compare-pages.js, build-scan-pages.js, build-badge-page.js,
   build-bookmarklet-page.js — and asserted page by page in
   tests/internal-circulation.test.js.
   ===================================================================== */
"use strict";

/* The seven doors the line opens. Order is deliberate: the measured report
   first (it is the newest and the most linkable), then the four free ways
   to run the same check outside the browser, then the holder door, and
   last the /dev/ tools that need no token address at all. */
const TARGETS = [
  ["/reports/2026-w50.html", "report"],
  ["/bot.html", "bot"],
  ["/cli.html", "cli"],
  ["/mcp.html", "mcp"],
  ["/action.html", "action"],
  ["/holders/", "holders"],
  ["/dev/", "dev"]
];

/* One label set per language the site publishes. The English pages and
   every page outside the localized guide cluster use "en". */
const LABELS = {
  en: {
    lead: "More free from AutoCat:",
    report: "Weekly Security Report (2026-W50)",
    bot: "Telegram bot",
    cli: "CLI",
    mcp: "MCP server",
    action: "GitHub Action",
    holders: "holder tools",
    dev: "26 Dev Tools"
  },
  ko: {
    lead: "AutoCat 무료 도구 더 보기:",
    report: "주간 보안 리포트 (2026-W50)",
    bot: "텔레그램 봇",
    cli: "CLI",
    mcp: "MCP 서버",
    action: "GitHub Action",
    holders: "홀더 도구",
    dev: "개발자 도구 26개"
  },
  ja: {
    lead: "AutoCat の無料ツール:",
    report: "週次セキュリティレポート（2026-W50）",
    bot: "Telegram ボット",
    cli: "CLI",
    mcp: "MCP サーバー",
    action: "GitHub Action",
    holders: "ホルダーツール",
    dev: "開発ツール 26種"
  },
  zh: {
    lead: "AutoCat 更多免费工具：",
    report: "每周安全报告（2026-W50）",
    bot: "Telegram 机器人",
    cli: "CLI",
    mcp: "MCP 服务器",
    action: "GitHub Action",
    holders: "持有者工具",
    dev: "26 个开发工具"
  },
  fr: {
    lead: "Autres outils gratuits AutoCat :",
    report: "rapport de sécurité hebdomadaire (2026-W50)",
    bot: "bot Telegram",
    cli: "CLI",
    mcp: "serveur MCP",
    action: "GitHub Action",
    holders: "outils détenteurs",
    dev: "26 outils dev"
  },
  es: {
    lead: "Más herramientas gratis de AutoCat:",
    report: "informe de seguridad semanal (2026-W50)",
    bot: "bot de Telegram",
    cli: "CLI",
    mcp: "servidor MCP",
    action: "GitHub Action",
    holders: "herramientas de holders",
    dev: "26 herramientas dev"
  },
  de: {
    lead: "Mehr kostenlos von AutoCat:",
    report: "Wochenbericht zur Sicherheit (2026-W50)",
    bot: "Telegram-Bot",
    cli: "CLI",
    mcp: "MCP-Server",
    action: "GitHub Action",
    holders: "Holder-Tools",
    dev: "26 Dev-Tools"
  },
  pt: {
    lead: "Mais ferramentas grátis do AutoCat:",
    report: "relatório semanal de segurança (2026-W50)",
    bot: "bot do Telegram",
    cli: "CLI",
    mcp: "servidor MCP",
    action: "GitHub Action",
    holders: "ferramentas de holders",
    dev: "26 ferramentas dev"
  },
  vi: {
    lead: "Thêm công cụ miễn phí của AutoCat:",
    report: "báo cáo bảo mật hàng tuần (2026-W50)",
    bot: "bot Telegram",
    cli: "CLI",
    mcp: "máy chủ MCP",
    action: "GitHub Action",
    holders: "công cụ holder",
    dev: "26 công cụ dev"
  },
  tr: {
    lead: "AutoCat'ten daha fazla ücretsiz araç:",
    report: "haftalık güvenlik raporu (2026-W50)",
    bot: "Telegram botu",
    cli: "CLI",
    mcp: "MCP sunucusu",
    action: "GitHub Action",
    holders: "holder araçları",
    dev: "26 geliştirici aracı"
  },
  id: {
    lead: "Lebih banyak alat gratis dari AutoCat:",
    report: "laporan keamanan mingguan (2026-W50)",
    bot: "bot Telegram",
    cli: "CLI",
    mcp: "server MCP",
    action: "GitHub Action",
    holders: "alat holder",
    dev: "26 alat dev"
  },
  hi: {
    lead: "AutoCat के और मुफ़्त टूल:",
    report: "साप्ताहिक सिक्योरिटी रिपोर्ट (2026-W50)",
    bot: "Telegram बॉट",
    cli: "CLI",
    mcp: "MCP सर्वर",
    action: "GitHub Action",
    holders: "होल्डर टूल",
    dev: "26 डेव टूल्स"
  },
  tl: {
    lead: "Higit pang libre mula sa AutoCat:",
    report: "lingguhang security report (2026-W50)",
    bot: "Telegram bot",
    cli: "CLI",
    mcp: "MCP server",
    action: "GitHub Action",
    holders: "mga holder tool",
    dev: "26 dev tool"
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
