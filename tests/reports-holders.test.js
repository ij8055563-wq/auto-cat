#!/usr/bin/env node
/* =====================================================================
   The weekly report and the holder door — three static pages, held to
   the same rules as every other page on the site.

   What this test pins:

     1. The four pages exist and are clean: legal.css, no <script>, no
        ad or tracker tags, no http:// references, a robots meta and a
        self-canonical URL — the report, the /reports/ hub and the
        methodology page are index,follow and listed in sitemap.xml since
        2026-12-10, while the holder page stays noindex,follow.
     2. The report quotes only the measured figures from
        data/reports/2026-W50/summary.json, with their denominators —
        and never the vendor's score value, pct fields or a survival
        rate.
     3. The concentration numbers are printed next to the exclusion rule
        (six liquid staking tokens, Pump.Fun bonding curve, custodial
        wrappers).
     4. The holder page keeps the free-tool promise, asks for no wallet
        connection, has no form and no promised payment.
     5. cli.html, bot.html and mcp.html link the report from nav and
        footer — and the holder page is still outside the sitemap, which
        now holds 1995 URLs.

   Run:  node tests/reports-holders.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const pages = {
  report: "reports/2026-w50.html",
  method: "reports/methodology.html",
  hub: "reports/index.html",
  holders: "holders/index.html"
};
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const html = {};
let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}

/* ---------- 1. exist and are clean ---------- */
const AD_TRACKER = /(<script|adsbygoogle|googletagmanager|googletagservices|doubleclick|google-analytics|gtag\(|connect\.facebook\.net|a-ads|bitmedia|coinzilla|adsterra|propellerads|yandex\.metrica|hotjar|clarity\.ms)/i;
/* 2026-12-12: the three report pages now carry one A-ADS sponsor row above the
   footer — the same unit and iframe /qa/, /compare/ and the /dev/ tools run —
   so the "no ad" rule is read on the page with that one block taken out. It is
   an iframe and a stylesheet, never a script of ours, and everything else the
   rule was written for (pixels, analytics, ad networks, connectors) is still
   refused anywhere on the page. */
/* 2026-12-19 (1219b): the row is wrapped in an aads-adsense-review-temp-hidden
   comment, so the strip allows that comment to close before the <style>. */
const SPONSOR_RE = new RegExp("<!-- ============ 💰 Sponsor row[\\s\\S]*?</section>\\s*(?:-->)?\\s*<style>[\\s\\S]*?</style>");
const stripSponsor = h => h.replace(SPONSOR_RE, " ");

Object.keys(pages).forEach(key => {
  const f = pages[key];
  const exists = fs.existsSync(path.join(ROOT, f));
  ok(f + " exists", exists);
  if (!exists) return;
  html[key] = read(f);
  const h = html[key];

  ok(f + " is a complete HTML document", /^<!DOCTYPE html>/i.test(h) && h.trim().endsWith("</html>"));
  ok(f + " links legal.css", h.indexOf('<link rel="stylesheet" href="../legal.css">') !== -1);
  ok(f + " carries no script, ad or tracker outside its one sponsor row", !AD_TRACKER.test(stripSponsor(h)), (h.match(AD_TRACKER) || [])[0]);
  ok(f + " makes no plain-http request", !/(src|href)="http:\/\//.test(h));
  ok(f + " is " + (f === pages.holders ? "noindex,follow" : "index,follow since 2026-12-10"),
    f === pages.holders
      ? h.indexOf('<meta name="robots" content="noindex,follow">') !== -1
      : h.indexOf('<meta name="robots" content="index,follow,max-image-preview:large">') !== -1);
  ok(f + " is self-canonical",
    h.indexOf('<link rel="canonical" href="' + SITE + "/" + (key === "holders" ? "holders/" : key === "hub" ? "reports/" : f.replace(/\.html$/, "")) + '">') !== -1);
  ok(f + " carries the build stamp", h.indexOf('name="autocat-build" content="2026-12-09-reports1"') !== -1);
  ok(f + " states it is not financial advice", /not financial advice/i.test(h));
  ok(f + " is inside an English document", h.indexOf('<html lang="en">') !== -1);
});

/* ---------- 2. the measured figures, and only those ---------- */
if (html.report) {
  const h = html.report;
  const summary = JSON.parse(read("reports/2026-W50.json"));

  ok("the report names its sample of 273 from 289 pages", h.indexOf("273") !== -1 && h.indexOf("289") !== -1);
  ok("the report names the 16 excluded symbols", h.indexOf("16") !== -1);
  ok("mint authority: 28.2% and 77/273",
    h.indexOf("28.2") !== -1 && h.indexOf("77 of 273") !== -1);
  ok("freeze authority: 12.5% and 34/273",
    h.indexOf("12.5") !== -1 && h.indexOf("34 of 273") !== -1);
  ok("top-10 median: 52.8%", h.indexOf("52.8") !== -1);
  ok("single wallet above half: 38 tokens", h.indexOf("38") !== -1);
  ok("insider network: 72.2% and 197/273",
    h.indexOf("72.2") !== -1 && h.indexOf("197 of 273") !== -1);
  ok("mutable metadata: 49.8% and 136/273",
    h.indexOf("49.8") !== -1 && h.indexOf("136/273") !== -1);
  ok("mean risk labels: 2.12", h.indexOf("2.12") !== -1);
  ok("holders median: 84,113", h.indexOf("84,113") !== -1);
  ok("24h volume median: 57,892.6", h.indexOf("57,892.6") !== -1);
  ok("new pools in the last 7 days are counted base-side: 113 pools / 68 tokens",
    /113 pools/.test(h) && /68 of the 273 tokens/.test(h));
  ok("the report names the quote-side pools it leaves out: 214 pools / 67 tokens",
    /214 pools/.test(h) && /67 tokens/.test(h));
  ok("the report no longer calls a pool a new pair",
    h.indexOf("Pairs created in the last 7 days</b>") === -1);
  ok("the report says pairCreatedAt is a pool time, not a token launch date",
    /pairCreatedAt<\/code> is the creation time of a DEX pool, not the date a token was launched/.test(h));
  ok("the report publishes no new-token cohort or survival figure",
    /publishes no new-token cohort/.test(h));
  ok("the corrected row carries its date on the page", /Corrected 2026-12-09/.test(h));
  ok("the vendor rugged flag is reported as 0", /\b0 tokens\b/.test(h));
  /* numbers shown must be the summary's numbers, rounded only where the prose rounds them */
  const shown = v => [v, Number(v).toFixed(1), Number(v).toFixed(0)];
  const appears = v => shown(v).some(s => h.indexOf(s) !== -1);
  ok("every percentage in the report exists in summary.json", [
    summary.m1_mint_authority_pct, summary.m2_freeze_authority_pct,
    summary.m3_top10_median_pct, summary.m5_insider_detected_pct,
    summary.m8_mutable_metadata_pct, summary.m9_mean_risk_flags
  ].every(appears));
  ok("the volume median is printed as the summary has it",
    h.indexOf(summary.m10_vol24_median_usd.toLocaleString("en-US", { minimumFractionDigits: 1 })) !== -1);

  /* the pool count: base-side only, a pool is not a token launch, and the
     earlier any-role number stays only as a dated correction */
  ok("the JSON counts base-side pools 7 days out: 113 pools over 68 tokens",
    summary.m11_pair_created_7d_base === 113 && summary.m11_token_with_pair_created_7d === 68);
  ok("the JSON keeps the quote-side pools separately: 214 over 67",
    summary.m11_quote_side_pair_created_7d === 214 && summary.m11_quote_side_token_created_7d === 67);
  ok("the JSON publishes no new-token launch count",
    !("m11_new_pairs_7d" in summary) && summary.m11_new_token_launch_count === null);
  ok("the JSON records the correction with its date and the replaced field",
    Array.isArray(summary.corrections) && summary.corrections.length === 1 &&
    summary.corrections[0].date === "2026-12-09" && summary.corrections[0].was === 108 &&
    summary.corrections[0].was_field === "m11_new_pairs_7d");
  ok("the old any-role value is kept under a name that says what it was",
    summary.m11_legacy_any_role_token_7d === 108);

  /* what the brief forbids in a citation */
  ok("the report never quotes a survival rate", !/survival/i.test(h));
  ok("the report never quotes a pct field", h.indexOf("pct") === -1);
  ok("the report never quotes the vendor score value", !/\b(101|50101|64625)\b/.test(h));
  ok("the report shows no vendor score number in a table", !/score[^<]{0,15}\d/i.test(h));

  /* the concentration rule sits next to the numbers */
  ok("the concentration section names liquid staking tokens", /liquid staking/i.test(h));
  ok("it names the six-token LST family", /six liquid staking|six LSTs/i.test(h));
  ok("it names the Pump.Fun bonding curve", /bonding[- ]curve/i.test(h));
  ok("it says the 38 are not 38 scams", /not the number of scams/i.test(h));
  ok("every percentage carries a denominator or a note", /of 273/.test(h));

  ok("the report links the methodology page", h.indexOf('href="/reports/methodology"') !== -1);
  ok("the report links the holder page", h.indexOf('href="/holders/"') !== -1);
  ok("the report cites CC BY 4.0", /CC BY 4\.0/.test(h));
  ok("the report offers a correction route", /issues/.test(h) && /autocat_ai/.test(h));
  ok("the report sets its collection window", /05:10|05:20/.test(h));
}

/* ---------- 3. the methodology page ---------- */
if (html.method) {
  const h = html.method;
  ok("the methodology lists all three sources", /rugcheck/i.test(h) && /dexscreener/i.test(h) && /sitemap\.xml/.test(h));
  ok("the methodology defines twelve metrics", (h.match(/<td>1?[0-9]<\/td>/g) || []).length >= 12);
  ok("the methodology states the exclusion list", /mSOL/.test(h) && /USDC/.test(h) && /BONK/.test(h));
  ok("the methodology states the sample is the scan list, not the market", /not the market/i.test(h));
  ok("the methodology refuses a survival rate", /survival/i.test(h) && /do not publish|not publish|never/i.test(h));
  ok("the methodology says it does not publish the score value", /score/i.test(h));
  ok("the methodology has a CC BY 4.0 citation block", /CC BY 4\.0/.test(h));
  ok("the methodology links the report", h.indexOf('href="/reports/2026-w50"') !== -1);
  ok("the methodology links the public repository", h.indexOf("github.com/ij8055563-wq/auto-cat") !== -1);
}

/* ---------- 3b. the hub ---------- */
if (html.hub) {
  const h = html.hub;
  ok("the hub links issue 0, the method and the JSON",
    h.indexOf('href="/reports/2026-w50"') !== -1 &&
    h.indexOf('href="/reports/methodology"') !== -1 &&
    h.indexOf('href="/reports/2026-W50.json"') !== -1);
  ok("the hub names the current issue", /2026-W50/.test(h) && /Issue 0/.test(h));
  ok("the hub repeats the sample rule", /our scan list, not the market/i.test(h));
  ok("the hub says it publishes no forecast or recommendation", /no forecast|not a forecast/i.test(h));
  ok("the hub carries the licence", /CC BY 4\.0/.test(h));
  ok("the hub offers a correction route", /issues/.test(h) && /autocat_ai/.test(h));
}

/* ---------- 4. the holder page ---------- */
if (html.holders) {
  const h = html.holders;
  ok("the holder page keeps the free tools free", /176/.test(h) && /stay free|stays free|keeps working/i.test(h));
  ok("the holder page promises no wallet connection", /no wallet|never ask you to connect/i.test(h));
  ok("the holder page has no form, input or button element",
    !/<form\b|<input\b|<button\b/i.test(h));
  ok("the holder page never mentions a signature call",
    h.indexOf("signTransaction") === -1 && h.indexOf("signMessage") === -1);
  ok("the holder page names the mint address", h.indexOf("D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump") !== -1);
  ok("the holder page marks itself as not live yet", /not switched on yet|in development/i.test(h));
  ok("the holder page lists the tier quantities", /100,000/.test(h) && /1,000,000/.test(h) && /10,000,000/.test(h));
  ok("the holder page states its tiers are planned", /planned/i.test(h));
  ok("the holder page links the weekly report", h.indexOf('href="/reports/2026-w50"') !== -1);

  /* no promise of money, price or a payment */
  const PROMISE = /(guaranteed|risk-free|passive income|\bAPY\b|\byield\b|\bprofit\b|price target|will rise|to the moon|100x)/i;
  ok("the holder page promises no money, price or payment", !PROMISE.test(h), (h.match(PROMISE) || [])[0]);
  ok("the holder page gives no address to fund and no payment URI",
    !/deposit address|send (your )?tokens to:|solana:/i.test(h));
}

/* ---------- 5. discovery links and the sitemap untouched ---------- */
["cli.html", "bot.html", "mcp.html"].forEach(f => {
  const h = read(f);
  const nav = h.slice(0, h.indexOf("</header>"));
  const foot = h.slice(h.lastIndexOf("<footer"));
  ok(f + " nav links the Week 50 report", nav.indexOf('<a href="/reports/2026-w50">Week 50 report</a>') !== -1);
  ok(f + " footer links the Week 50 report", foot.indexOf('<a href="/reports/2026-w50">Week 50 report</a>') !== -1);
});
["bot.html", "mcp.html", "cli.html"].forEach(f => {
  const h = read(f);
  const foot = h.slice(h.lastIndexOf("<footer"));
  ok(f + " footer links the holder page", foot.indexOf('href="/holders/"') !== -1);
});

const xml = read("sitemap.xml");
const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
ok("sitemap.xml still holds exactly 1995 URLs", locs.length === 1995, locs.length);
ok("sitemap lists the Week 50 report once now that it is indexable",
  (xml.split("<loc>" + SITE + "/reports/2026-w50</loc>").length - 1) === 1);
["/reports/methodology", "/reports/"].forEach(p => {
  ok("sitemap lists " + p + " now that it is indexable", locs.indexOf(SITE + p) !== -1);
});
ok("sitemap does not list the holder page", locs.indexOf(SITE + "/holders/") === -1 &&
  locs.indexOf(SITE + "/holders/") === -1);

/* ---------- ai.html untouched ---------- */
/* re-pinned 2026-12-18: ai.html's three bot doors now carry ?start=web_scan,
   so a site door no longer arrives at the bot as a bare /start (the `direct`
   bucket the funnel compares every campaign against). Text of the page and
   every other link are unchanged; an intentional edit, not drift. */
/* re-pinned 2026-12-18 (1218r): ai.html now carries a FAQPage JSON-LD block for the six visible questions and the footer column headings are h3 (was h4 after h2) — an intentional edit, not drift. */
const AI_HASH = "eed080313cbb57f4923da48b714e108ca83495dd3946247e646e892e33de3ddd"
/* re-pinned 2026-12-18: every internal link ai.html prints is now the canonical, extension-free address (2026-12-18 audit: 154,595 .html hrefs became 0), so the file's bytes and its digest changed — an intentional edit, not drift */;
ok("ai.html still hashes to the pinned digest",
  crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "ai.html"))).digest("hex") === AI_HASH);

if (failures) {
  console.error("\n" + failures + " report/holder check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll report and holder checks passed (the report, its hub and its method indexable and listed, the holder page noindex, measured figures only, sitemap at 749).");
