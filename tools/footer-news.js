#!/usr/bin/env node
/* =====================================================================
   The sitewide Telegram news-channel door.

   Every page in the tree ends in `<footer class="lg-foot">` with a
   `<nav aria-label="Footer">` row of site doors. This module prints the
   one extra item that row carries on every page since 2026-12-17: the
   public channel at https://t.me/autocat_sol_news, where AutoCat posts
   announcements, new tools and live token checks.

   Why the footer nav and not the ft-more line: tools/footer-more.js is
   links-only and index,follow by rule (the 2026-12-10 audit), and
   tests/internal-circulation.test.js asserts that no t.me link sits in
   it. The footer nav has no such rule, takes one more flex item without
   any new CSS, and is the same block on every page family.

   Why not a second button next to the two main CTAs: the top CTA opens
   the bot and the group, and the channel is a "stay informed" door that
   belongs where a reader who has finished the page looks for the site's
   other doors. Replacing either main CTA with the channel would add a
   hop to the bot and the group, so the channel is added, never
   substituted.

   Used by: build-alternatives-pages.js, build-badge-page.js,
   build-bookmarklet-page.js, build-cheatsheets-pages.js,
   build-compare-pages.js, build-errors-pages.js, build-glossary-pages.js,
   build-guides-pages.js, build-guides-intl.js, build-lang-roots.js,
   build-qa-pages.js, build-scan-pages.js — and the hand-written pages'
   footer navs carry the identical anchor.
   ===================================================================== */
"use strict";

const NEWS_URL = "https://t.me/autocat_sol_news";

/* One label per language the site publishes. A reader on /ko/ reads the
   row in Korean, so the channel door is named in Korean too. */
const NEWS = {
  en: { label: "📢 News", title: "AutoCat news channel on Telegram" },
  ko: { label: "📢 소식", title: "텔레그램 AutoCat 소식 채널" },
  ja: { label: "📢 ニュース", title: "Telegram AutoCat ニュースチャンネル" },
  zh: { label: "📢 新闻", title: "Telegram AutoCat 新闻频道" },
  es: { label: "📢 Noticias", title: "Canal de noticias de AutoCat en Telegram" },
  fr: { label: "📢 Actualités", title: "Canal d'actualités AutoCat sur Telegram" },
  de: { label: "📢 News", title: "AutoCat-Nachrichtenkanal auf Telegram" },
  pt: { label: "📢 Notícias", title: "Canal de notícias do AutoCat no Telegram" },
  vi: { label: "📢 Tin tức", title: "Kênh tin tức AutoCat trên Telegram" },
  tr: { label: "📢 Haberler", title: "Telegram'da AutoCat haber kanalı" },
  id: { label: "📢 Berita", title: "Kanal berita AutoCat di Telegram" },
  hi: { label: "📢 समाचार", title: "Telegram पर AutoCat समाचार चैनल" },
  tl: { label: "📢 Balita", title: "News channel ng AutoCat sa Telegram" }
};

/* The item itself, indented for the six-space level the other footer nav
   anchors use inside `footer.lg-foot > .wrap > nav`. */
function newsNav(lang) {
  const n = NEWS[lang] || NEWS.en;
  return `      <a href="${NEWS_URL}" target="_blank" rel="noopener noreferrer" title="${n.title}">${n.label}</a>`;
}

module.exports = { NEWS_URL, NEWS, newsNav };
