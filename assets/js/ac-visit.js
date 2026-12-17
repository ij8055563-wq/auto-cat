/*!
 * One anonymous visit count for every page on autocatsol.com — 2026-12-18.
 *
 * What it fixes
 *   Until today only three pages sent the count: the home page, /ai.html and
 *   /easy/. The other 1,000 pages the sitemap lists — /qa/, /errors/,
 *   /alternatives/, /glossary/, /guides/, /cheatsheets/, /compare/, /scan/ and
 *   the language trees — sent nothing, so a reader who arrived from a search
 *   result on an answer page was never in the number the site reports.
 *
 * What it stores
 *   Nothing about the reader. The browser keeps the KST day it was counted in
 *   under `autocat_visit_day` — the same key the home page, /ai.html and
 *   /easy/ already read and write — so one browser is counted once a day
 *   across every page of the site, not once per page. The counter's own
 *   address, IP hash and one-a-day key live in the worker; this file never
 *   sends an address, a cookie or an identifier. A browser that announces
 *   itself as a driver is not counted.
 *
 * What it costs the counter
 *   One request per reader per day, and only a reader whose first page of the
 *   day is one that did not already count. The worker answers the request from
 *   memory and writes KV on its own two-minute window, so a thousand pages
 *   underneath this line do not mean a thousand writes.
 *
 * Which page the reader was on is NOT sent: the worker's /api/visit reads one
 * optional parameter, `type` (ai_view or ai_cta), and ignores anything else,
 * so a `page=` here would be a parameter nothing reads. Per-page attribution
 * waits for the worker to name it — that side is not changed by this file.
 */
(function () {
  "use strict";
  var API = "https://autocat-tg-bot.ij8055563.workers.dev/api/visit?hit=1";
  var DAY_KEY = "autocat_visit_day";
  if (navigator.webdriver) return; /* a bot that announces itself is not a reader */
  var day = "";
  try { day = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10); } catch (e) { day = ""; }
  var seen = false;
  try { seen = !!day && window.localStorage.getItem(DAY_KEY) === day; } catch (e) { seen = false; }
  if (seen) return; /* this reader is already in today's number */
  function remember() { if (day) { try { window.localStorage.setItem(DAY_KEY, day); } catch (e) {} } }
  var sent = false;
  try {
    fetch(API, { method: "POST", keepalive: true, headers: { accept: "application/json" } })
      .then(function (res) { return res && res.json ? res.json() : null; })
      .then(function (d) { if (d && d.ok === true) remember(); })
      .catch(function () { /* the counter is optional */ });
    sent = true;
  } catch (e) { sent = false; }
  if (sent) return;
  /* A browser that refuses a kept-alive request still gets one send out the
     door, with no answer to read: better counted than lost. */
  try { if (navigator.sendBeacon) { navigator.sendBeacon(API); remember(); } } catch (e) { /* nothing left to try */ }
})();
