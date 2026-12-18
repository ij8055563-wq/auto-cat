#!/usr/bin/env node
/* =====================================================================
   The sitewide one-line brand footer.

   Added 2026-12-18 (playbook "realistic 27" #12 — 무료 운영 명분 1줄 브랜딩):
   every page with a footer prints one plain-text line right under the
   copyright:

     ordinary pages   100% Free Forever · Powered by $AUTOCAT
     no-ticker pages  100% Free Forever · Powered by AutoCat

   Why two texts — the 218 no-ticker pages (/dev/ 33, /dev-tools/ 1,
   /qa/ 131, /cheatsheets/ 52, /hi/dev/ 1) have carried no "$AUTOCAT"
   ticker anywhere on the page since 2026-12-09: a plain JavaScript
   newsletter editor or an AdSense reviewer reads a coin ticker as a coin
   page (tests/dev-header-nocrypto.test.js, qa-pages.test.js,
   cheatsheets-pages.test.js). Those pages take the same line with the
   plain brand name; the rest of the site takes the ticker form.

   ai.html is left out on purpose: the Meta landing bans "$AUTOCAT" as a
   coin word (tests/referral-bar.test.js) and eight tests pin its hash.

   The line is plain text: no link, no script, no image, no new page.

   Used by build-alternatives-pages.js, build-badge-page.js,
   build-bookmarklet-page.js, build-cheatsheets-pages.js (plain),
   build-compare-pages.js, build-errors-pages.js, build-glossary-pages.js,
   build-guides-intl.js, build-guides-pages.js, build-lang-roots.js,
   build-qa-pages.js (plain), build-scan-pages.js — and by the footers of
   the hand-written pages.
   ===================================================================== */
"use strict";

const BRAND_TICKER = "100% Free Forever · Powered by $AUTOCAT";
const BRAND_PLAIN = "100% Free Forever · Powered by AutoCat";

/* Indented for the four-space level inside `footer.lg-foot > .wrap`,
   directly under the copyright span. Pass `plain` for the no-ticker
   pages that cannot print the "$AUTOCAT" ticker. */
function ftBrand(plain) {
  return `    <p class="ft-brand">${plain ? BRAND_PLAIN : BRAND_TICKER}</p>`;
}

module.exports = { BRAND_TICKER, BRAND_PLAIN, ftBrand };
