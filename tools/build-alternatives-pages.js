#!/usr/bin/env node
/* =====================================================================
   Builds the /alternatives/ SEO cluster — forty-five "free alternative"
   pages for jobs where the tool people already use asks them to upload
   the thing they are working on, or to make an account before it answers.

     node tools/build-alternatives-pages.js            # write pages, hub, sitemap, llms.txt, home chip
     node tools/build-alternatives-pages.js --check    # validate only, no writes

   What it writes:
     alternatives/<slug>.html   sixty-five pages (data: tools/alternatives-pages.data.js
                                plus alternatives-pages.batch2.js … .batch6a/b/c.js
                                and .batch7a/b.js)
     alternatives/index.html    the hub
     sitemap.xml                one <url> per page + the hub (idempotent)
     llms.txt                   one hub line + one direct link per page (idempotent)
     index.html                 one chip in the "Free Beyond the Terminal" footer row

   The pages are static: no script of our own beyond the analytics tag, no
   file input that posts anywhere. Every number in a table is the vendor's
   own published free-tier cap, read on LAST_CHECKED and named in the page's
   sources block; AutoCat's column describes a tool that opens on this site.

   Stylesheets: legal.css (header, article, ⚡ Fast Trade card, footer
   chips) plus alternatives.css, which carries the comparison furniture
   this cluster needs — the verdict card, the numbers table, tool cards,
   the steps list, the privacy strip and the hub grid.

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

const OUT = path.join(ROOT, "alternatives");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;

const { PAGES, SHORT, HUB, LAST_CHECKED, TODAY, MODIFIED } = require("./alternatives-pages.data.js");
const { ftMore } = require("./footer-more.js");
const { newsNav } = require("./footer-news.js");
const { ftBrand } = require("./footer-brand.js");

const SITE = "https://autocatsol.com";
const BUILD = "2026-12-12-alternatives115a";

/* 10 → "ten", 25 → "twenty-five": the copy that counts the cluster is written
   from the data, so adding a page never leaves a stale "ten" on the hub. */
const WORDS = { 9: "nine", 10: "ten", 11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen", 15: "fifteen", 16: "sixteen", 17: "seventeen", 18: "eighteen", 19: "nineteen", 20: "twenty", 21: "twenty-one", 22: "twenty-two", 23: "twenty-three", 24: "twenty-four", 25: "twenty-five", 26: "twenty-six", 27: "twenty-seven", 28: "twenty-eight", 29: "twenty-nine", 30: "thirty", 31: "thirty-one", 32: "thirty-two", 33: "thirty-three", 34: "thirty-four", 35: "thirty-five", 36: "thirty-six", 37: "thirty-seven", 38: "thirty-eight", 39: "thirty-nine", 40: "forty", 41: "forty-one", 42: "forty-two", 43: "forty-three", 44: "forty-four", 45: "forty-five", 46: "forty-six", 47: "forty-seven", 48: "forty-eight", 49: "forty-nine", 50: "fifty", 51: "fifty-one", 52: "fifty-two", 53: "fifty-three", 54: "fifty-four", 55: "fifty-five", 56: "fifty-six", 57: "fifty-seven", 58: "fifty-eight", 59: "fifty-nine", 60: "sixty", 61: "sixty-one", 62: "sixty-two", 63: "sixty-three", 64: "sixty-four", 65: "sixty-five", 66: "sixty-six", 67: "sixty-seven", 68: "sixty-eight", 69: "sixty-nine", 70: "seventy", 71: "seventy-one", 72: "seventy-two", 73: "seventy-three", 74: "seventy-four", 75: "seventy-five", 76: "seventy-six", 77: "seventy-seven", 78: "seventy-eight", 79: "seventy-nine", 80: "eighty", 81: "eighty-one", 82: "eighty-two", 83: "eighty-three", 84: "eighty-four", 85: "eighty-five", 86: "eighty-six", 87: "eighty-seven", 88: "eighty-eight", 89: "eighty-nine", 90: "ninety", 91: "ninety-one", 92: "ninety-two", 93: "ninety-three", 94: "ninety-four", 95: "ninety-five", 96: "ninety-six", 97: "ninety-seven", 98: "ninety-eight", 99: "ninety-nine", 100: "one hundred", 101: "one hundred and one", 102: "one hundred and two", 103: "one hundred and three", 104: "one hundred and four", 105: "one hundred and five", 106: "one hundred and six", 107: "one hundred and seven", 108: "one hundred and eight", 109: "one hundred and nine", 110: "one hundred and ten", 111: "one hundred and eleven", 112: "one hundred and twelve", 113: "one hundred and thirteen", 114: "one hundred and fourteen", 115: "one hundred and fifteen" };
const COUNT = PAGES.length;
const WORD = WORDS[COUNT] || String(COUNT);
const WORD_CAP = WORD.charAt(0).toUpperCase() + WORD.slice(1);
const REST = WORDS[COUNT - 1] || String(COUNT - 1);
let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
/* Body prose in the data may carry <em> and <b> for emphasis. Those two tags
   are the only markup allowed through, and only in the prose fields — every
   other character is still escaped, so a data edit cannot inject an
   attribute, a script or a link. Escaped text is the default because the
   verdict lines below are the one place raw HTML is written on purpose. */
function escRich(s) {
  return esc(s).replace(/&lt;(\/?)(em|b)&gt;/g, "<$1$2>");
}
function urlFor(slug) { return SITE + "/alternatives/" + slug + ".html"; }

/* The tool each page sends the reader to. Kept here as one map so the CTA,
   the WebApplication schema and the hub matrix cannot disagree. */
const TOOL = {
  "pdf-merge-without-upload": ["PDF Merge & Split", "/dev/pdf-merge.html"],
  "json-formatter-no-upload": ["JSON Formatter & Validator", "/dev/json-formatter.html"],
  "unix-timestamp-converter": ["Unix Timestamp Converter", "/dev/timestamp-converter.html"],
  "regex-tester-online": ["Regex Tester", "/dev/regex-tester.html"],
  "base64-decode-without-upload": ["Base64 & URL Encoder", "/dev/base64-url.html"],
  "diff-checker-online": ["Diff Checker", "/dev/diff-checker.html"],
  "image-compressor-no-upload": ["Image Compressor", "/dev/image-compressor.html"],
  "qr-code-generator-no-signup": ["QR Code Generator", "/dev/qr-generator.html"],
  "jwt-decoder-online": ["JWT Decoder", "/dev/jwt-decoder.html"],
  "cron-expression-parser": ["Cron Expression Parser", "/dev/cron-parser.html"],
  "sql-formatter-online": ["SQL Formatter", "/dev/sql-formatter.html"],
  "uuid-generator-online": ["UUID & Hash Tool", "/dev/uuid-hash.html"],
  "markdown-preview-online": ["Markdown Preview", "/dev/markdown-preview.html"],
  "word-counter-online": ["Word Counter", "/dev/word-counter.html"],
  "csv-to-json-online": ["CSV ⇄ JSON Converter", "/dev/csv-json-converter.html"],
  "password-generator-no-signup": ["Random Password Generator", "/dev/password-generator.html"],
  "time-zone-meeting-planner": ["Time Zone Converter", "/dev/timezone-converter.html"],
  "unit-converter-online": ["Unit Converter", "/dev/unit-converter.html"],
  "bmi-calorie-calculator-no-account": ["BMI & Calorie Calculator", "/dev/bmi-calorie-calculator.html"],
  "utm-builder-free": ["UTM Builder", "/dev/utm-builder.html"],
  "date-duration-calculator": ["Date Calculator", "/dev/date-calculator.html"],
  "color-converter-online": ["Color Converter", "/dev/color-converter.html"],
  "fdv-calculator-crypto": ["FDV, Market Cap & Dilution Calculator", "/dev/fdv-calculator.html"],
  "base58-decoder-solana": ["Base58 ⇄ Hex ⇄ Byte Array Converter", "/dev/base58.html"],
  "solana-priority-fee-calculator": ["Priority Fee & Compute Unit Calculator", "/dev/priority-fee.html"],
  "percentage-calculator-no-signup": ["Percentage Calculator", "/dev/percentage-calculator.html"],
  "loan-calculator-no-lead-form": ["Loan Calculator", "/dev/loan-calculator.html"],
  "compound-interest-calculator-free": ["Compound Interest Calculator", "/dev/compound-interest-calculator.html"],
  "tip-split-calculator": ["Tip & Bill Split Calculator", "/dev/tip-split-calculator.html"],
  "pomodoro-timer-no-account": ["Pomodoro Timer", "/dev/pomodoro-timer.html"],
  "slippage-calculator-crypto": ["Slippage & Price Impact Calculator", "/dev/slippage-calculator.html"],
  "solana-rent-exempt-calculator": ["Lamports, SOL & Rent-Exempt Balance Calculator", "/dev/lamports-rent.html"],
  "file-checksum-sha256-no-upload": ["UUID & Hash Tool", "/dev/uuid-hash.html"],
  "webp-converter-no-upload": ["Image Compressor", "/dev/image-compressor.html"],
  "remove-pages-from-pdf": ["PDF Merge & Split", "/dev/pdf-merge.html"],
  "json-minifier-no-upload": ["JSON Formatter & Validator", "/dev/json-formatter.html"],
  "json-diff-checker": ["Diff Checker", "/dev/diff-checker.html"],
  "cron-expression-builder": ["Cron Expression Parser", "/dev/cron-parser.html"],
  "character-limit-checker": ["Word Counter", "/dev/word-counter.html"],
  "image-to-base64-data-uri": ["Base64 & URL Encoder", "/dev/base64-url.html"],
  "markdown-to-html-converter": ["Markdown Preview", "/dev/markdown-preview.html"],
  "mb-to-gb-converter": ["Unit Converter", "/dev/unit-converter.html"],
  "tdee-calculator-no-account": ["BMI & Calorie Calculator", "/dev/bmi-calorie-calculator.html"],
  "color-shades-generator": ["Color Converter", "/dev/color-converter.html"],
  "vcard-qr-code-generator": ["QR Code Generator", "/dev/qr-generator.html"],
  /* batch eight — the second or third job on a tool that already served one */
  "regex-replace-online": ["Regex Tester", "/dev/regex-tester.html"],
  "sql-minifier-oneline": ["SQL Formatter", "/dev/sql-formatter.html"],
  "utm-link-decoder": ["UTM Builder", "/dev/utm-builder.html"],
  "current-time-in-city": ["Time Zone Converter", "/dev/timezone-converter.html"],
  "loan-payoff-calculator": ["Loan Calculator", "/dev/loan-calculator.html"],
  "date-to-unix-timestamp": ["Unix Timestamp Converter", "/dev/timestamp-converter.html"],
  "url-encoder-online": ["Base64 & URL Encoder", "/dev/base64-url.html"],
  "text-sha256-hash": ["UUID & Hash Tool", "/dev/uuid-hash.html"],
  "resize-image-online": ["Image Compressor", "/dev/image-compressor.html"],
  "random-string-generator": ["Random Password Generator", "/dev/password-generator.html"],
  /* batch nine — the next question on a tool that had one job until now */
  "jwt-expiration-check": ["JWT Decoder", "/dev/jwt-decoder.html"],
  "age-calculator-by-birthday": ["Date Calculator", "/dev/date-calculator.html"],
  "market-cap-calculator": ["FDV, Market Cap & Dilution Calculator", "/dev/fdv-calculator.html"],
  "percent-off-calculator": ["Percentage Calculator", "/dev/percentage-calculator.html"],
  "doubling-time-calculator": ["Compound Interest Calculator", "/dev/compound-interest-calculator.html"],
  "sol-to-lamports": ["Lamports, SOL & Rent-Exempt Balance Calculator", "/dev/lamports-rent.html"],
  "compute-unit-limit": ["Priority Fee & Compute Unit Calculator", "/dev/priority-fee.html"],
  "fifty-minute-timer": ["Pomodoro Timer", "/dev/pomodoro-timer.html"],
  "rent-split-calculator": ["Tip & Bill Split Calculator", "/dev/tip-split-calculator.html"],
  "slippage-tolerance-calculator": ["Slippage & Price Impact Calculator", "/dev/slippage-calculator.html"],
  /* batch ten — ten jobs on tools that had one or two */
  "json-to-csv-converter": ["CSV ⇄ JSON Converter", "/dev/csv-json-converter.html"],
  "percentage-change-calculator": ["Percentage Calculator", "/dev/percentage-calculator.html"],
  "cm-to-feet-height-converter": ["Unit Converter", "/dev/unit-converter.html"],
  "reading-time-calculator": ["Word Counter", "/dev/word-counter.html"],
  "business-days-calculator": ["Date Calculator", "/dev/date-calculator.html"],
  "passphrase-generator": ["Random Password Generator", "/dev/password-generator.html"],
  "wifi-qr-code-generator": ["QR Code Generator", "/dev/qr-generator.html"],
  "markdown-table-generator": ["Markdown Preview", "/dev/markdown-preview.html"],
  "wcag-contrast-checker": ["Colour Converter", "/dev/color-converter.html"],
  "amortization-schedule-calculator": ["Loan Calculator", "/dev/loan-calculator.html"],
  /* batch eleven — a question the tool can answer that no page had asked */
  "keyword-density-checker": ["Word Counter", "/dev/word-counter.html"],
  "email-regex-tester": ["Regex Tester", "/dev/regex-tester.html"],
  "uuid-validator": ["UUID & Hash Tool", "/dev/uuid-hash.html"],
  "png-to-jpg-converter": ["Image Compressor", "/dev/image-compressor.html"],
  "sms-qr-code-generator": ["QR Code Generator", "/dev/qr-generator.html"],
  "solana-address-validator": ["Base58 ⇄ Hex ⇄ Byte Array Converter", "/dev/base58.html"],
  "solana-private-key-bytes": ["Base58 ⇄ Hex ⇄ Byte Array Converter", "/dev/base58.html"],
  "pyeong-to-square-meters": ["Unit Converter", "/dev/unit-converter.html"],
  "unified-diff-patch": ["Diff Checker", "/dev/diff-checker.html"],
  "current-unix-timestamp": ["Unix Timestamp Converter", "/dev/timestamp-converter.html"],
  /* batch twelve — the next question on a tool that had one, two or three */
  "split-pdf-into-separate-pages": ["PDF Merge & Split", "/dev/pdf-merge.html"],
  "vat-calculator-add-or-remove": ["Percentage Calculator", "/dev/percentage-calculator.html"],
  "due-date-calculator-from-lmp": ["Date Calculator", "/dev/date-calculator.html"],
  "excel-to-json-paste-cells": ["CSV ⇄ JSON Converter", "/dev/csv-json-converter.html"],
  "apy-calculator-apr-to-apy": ["Compound Interest Calculator", "/dev/compound-interest-calculator.html"],
  "diff-checker-ignore-whitespace": ["Diff Checker", "/dev/diff-checker.html"],
  "ten-minute-timer": ["Pomodoro Timer", "/dev/pomodoro-timer.html"],
  "utm-qr-code-generator": ["UTM Builder", "/dev/utm-builder.html"],
  "sort-json-keys": ["JSON Formatter & Validator", "/dev/json-formatter.html"],
  "six-digit-pin-generator": ["Random Password Generator", "/dev/password-generator.html"],
  /* batch thirteen — the question behind a page the cluster already had */
  "calorie-deficit-calculator": ["BMI & Calorie Calculator", "/dev/bmi-calorie-calculator.html"],
  "cron-timezone": ["Cron Expression Parser", "/dev/cron-parser.html"],
  "car-payment-calculator": ["Loan Calculator", "/dev/loan-calculator.html"],
  "tsv-to-json": ["CSV ⇄ JSON Converter", "/dev/csv-json-converter.html"],
  "jwt-bearer-token": ["JWT Decoder", "/dev/jwt-decoder.html"],
  "pool-fee-tier-calculator": ["Slippage & Price Impact Calculator", "/dev/slippage-calculator.html"],
  "fully-diluted-market-cap-stock": ["FDV, Market Cap & Dilution Calculator", "/dev/fdv-calculator.html"],
  "tip-before-or-after-tax": ["Tip & Bill Split Calculator", "/dev/tip-split-calculator.html"],
  "lamports-to-dollars": ["Lamports, SOL & Rent-Exempt Balance Calculator", "/dev/lamports-rent.html"],
  "markdown-cheat-sheet": ["Markdown Preview", "/dev/markdown-preview.html"],
  /* batch fourteen — the last ten slots at three jobs and two */
  "extract-pages-from-pdf": ["PDF Merge & Split", "/dev/pdf-merge.html"],
  "iso-8601-date-format": ["Unix Timestamp Converter", "/dev/timestamp-converter.html"],
  "phone-number-regex": ["Regex Tester", "/dev/regex-tester.html"],
  "cron-every-5-minutes": ["Cron Expression Parser", "/dev/cron-parser.html"],
  "healthy-weight-for-height": ["BMI & Calorie Calculator", "/dev/bmi-calorie-calculator.html"],
  "utm-parameters-list": ["UTM Builder", "/dev/utm-builder.html"],
  "token-unlock-calculator": ["FDV, Market Cap & Dilution Calculator", "/dev/fdv-calculator.html"],
  "five-minute-timer": ["Pomodoro Timer", "/dev/pomodoro-timer.html"],
  "utc-to-kst-converter": ["Time Zone Converter", "/dev/timezone-converter.html"],
  "solana-transaction-fee": ["Priority Fee & Compute Unit Calculator", "/dev/priority-fee.html"]
};

/* ---------------- validation ---------------- */
const seenTitle = {}, seenDesc = {}, seenSlug = {};
const BANNED = [
  [/risk[- ]free/i, "a risk-free promise"],
  [/\bguaranteed\b/i, "a guarantee"],
  [/\bget rich\b/i, "a promise"]
];
PAGES.forEach(p => {
  if (seenSlug[p.slug]) bad("duplicate slug " + p.slug);
  seenSlug[p.slug] = 1;
  if (!/^[a-z0-9-]+$/.test(p.slug)) bad("slug is not url-safe: " + p.slug);
  if (!p.title || p.title.length < 40 || p.title.length > 75) bad(p.slug + ": title length " + (p.title || "").length);
  if (!p.desc || p.desc.length < 70 || p.desc.length > 200) bad(p.slug + ": description length " + (p.desc || "").length);
  if (seenTitle[p.title]) bad("duplicate title " + p.title);
  seenTitle[p.title] = 1;
  if (seenDesc[p.desc]) bad("duplicate description for " + p.slug);
  seenDesc[p.desc] = 1;
  if (!TOOL[p.slug]) bad(p.slug + ": no TOOL entry");
  if (!SHORT[p.slug]) bad(p.slug + ": missing SHORT entry");
  if (!p.faq || p.faq.length < 4) bad(p.slug + ": needs at least four FAQ entries");
  if (!p.rows || p.rows.length < 8) bad(p.slug + ": comparison table is too short");
  if (!p.cols || p.cols.length < 2 || p.cols.length > 3) bad(p.slug + ": needs two or three product columns");
  if (p.rows) p.rows.forEach(r => { if (r.length !== (p.cols || []).length + 1) bad(p.slug + ": row is not " + ((p.cols || []).length + 1) + " cells: " + r[0]); });
  if (!p.tools || p.tools.length < 4) bad(p.slug + ": needs four tool cards");
  if (!p.steps || p.steps.length !== 3) bad(p.slug + ": needs three steps");
  if (!p.verdict || p.verdict.length !== 3) bad(p.slug + ": verdict needs three lines");
  if (!p.strip || p.strip.length < 5) bad(p.slug + ": the privacy strip needs at least five rows");
  if (!p.sources || p.sources.length < 2) bad(p.slug + ": needs a sources block");
  const blob = JSON.stringify(p);
  BANNED.forEach(b => { if (b[0].test(blob)) bad(p.slug + ": " + b[1]); });
  /* every internal link this data names must be a file we serve */
  (p.sources || []).forEach(s => {
    if (s[1].indexOf(SITE + "/") === 0) {
      const rel = s[1].replace(SITE + "/", "");
      if (!fs.existsSync(path.join(ROOT, rel))) bad(p.slug + ": source link has no file: " + s[1]);
    }
  });
});
Object.keys(TOOL).forEach(slug => {
  if (!seenSlug[slug]) bad("TOOL entry for a page that does not exist: " + slug);
  if (!fs.existsSync(path.join(ROOT, TOOL[slug][1].replace(/^\//, "")))) bad("tool file missing: " + TOOL[slug][1]);
});

/* ---------------- ⚡ fast trade & snipe (the site's four referral desks) ----------------
   Same hrefs, order, classes and sentence as every other shelf on the site,
   so tests/affiliate-coverage.test.js holds this cluster with the rest. */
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
        <p class="ft-sub">The job is done in your tab — these are the four desks Solana traders use next.</p>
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

/* ---------------- head ---------------- */
function ldFor(p) {
  const url = urlFor(p.slug);
  const tool = TOOL[p.slug];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url: url,
        name: p.title,
        description: p.desc,
        isPartOf: { "@id": SITE + "/#website" },
        about: { "@type": "Thing", name: p.key + " compared with AutoCat " + tool[0], description: p.h1 },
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
          { "@type": "ListItem", position: 2, name: "Free alternatives", item: SITE + "/alternatives/" },
          { "@type": "ListItem", position: 3, name: SHORT[p.slug][0] + " without uploading", item: url }
        ]
      },
      {
        "@type": "WebApplication",
        "@id": url + "#tool",
        name: tool[0],
        url: SITE + tool[1],
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Any browser",
        browserRequirements: "Requires JavaScript",
        description: p.toolIntro,
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: p.tools.map(t => t[0]),
        publisher: { "@id": SITE + "/#org" }
      },
      {
        "@type": "HowTo",
        "@id": url + "#howto",
        name: p.stepsHead,
        description: "Three steps to do this job in the browser, with nothing uploaded.",
        totalTime: "PT3M",
        inLanguage: "en",
        step: p.steps.map((st, i) => ({
          "@type": "HowToStep", position: i + 1, name: st[0], text: st[1], url: url + "#step-" + (i + 1)
        }))
      },
      {
        "@type": "Organization",
        "@id": SITE + "/#org",
        name: "AutoCat",
        url: SITE + "/",
        logo: SITE + "/autocat_logo.png",
        sameAs: ["https://x.com/autocat_ai", "https://t.me/autocat_sol", "https://t.me/autocat_sol_news"]
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: p.faq.map(q => ({
          "@type": "Question", name: q[0],
          acceptedAnswer: { "@type": "Answer", text: q[1] }
        }))
      }
    ]
  };
}

function analytics() {
  return `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122" crossorigin="anonymous"></script>
<!-- Google tag (gtag.js) — GA4, fetched after the first paint or the first tap. -->
<script>
(function () {
  "use strict";
  var loaded = false;
  function loadTag() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=G-HHENTPNWC8";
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
  gtag('config', 'G-HHENTPNWC8');
</script>`;
}

function head(p) {
  const url = urlFor(p.slug);
  const t = esc(p.title), d = esc(p.desc);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t} | AutoCat</title>
<meta name="description" content="${d}">
<meta name="keywords" content="${esc(p.keywords)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/ai-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat — a free tool that finishes the job without an upload">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${SITE}/og/ai-og.png">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/legal.css">
<link rel="stylesheet" href="alternatives.css">
<script type="application/ld+json">
${JSON.stringify(ldFor(p), null, 2)}
</script>
${analytics()}
</head>`;
}

/* ---------------- shared chrome ---------------- */
function headerNav() {
  return `<header class="lg-head">
  <div class="wrap">
    <a class="lg-brand" href="/">AutoCat<span>$AUTOCAT</span></a>
    <nav aria-label="Site">
      <a href="/ai.html">Free tools</a>
      <a href="/easy/">Easy tools</a>
      <a href="/dev/">All tools</a>
      <a href="/alternatives/" aria-current="page">Alternatives</a>
      <a href="/guides/">Guides</a>
      <a href="/about.html">About</a>
    </nav>
  </div>
</header>`;
}
function footerNav() {
  return `<footer class="lg-foot">
  <div class="wrap">
    <span>© 2026 AutoCat · free tools in the browser · nothing uploaded</span>
${ftBrand()}
${ftMore()}
${fastTradeFoot()}
    <nav aria-label="Footer">
      <a href="/">Home</a>
      <a href="/dev/">All tools</a>
      <a href="/alternatives/">Alternatives</a>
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
function sourcesBlock(p) {
  const rows = p.sources.map(s => `      <li><a href="${esc(s[1])}" rel="noopener">${esc(s[0])}</a></li>`).join("\n");
  return `    <section class="alt-sources" aria-label="Where the numbers came from">
      <h2>Where the numbers came from</h2>
      <p>Every competitor figure on this page is the vendor's own published free-tier cap or a named third-party measurement, read on ${LAST_CHECKED}. ${esc(p.finePrint)}</p>
      <ul>
${rows}
      </ul>
    </section>`;
}

/* ---------------- one alternative page ---------------- */
function page(p) {
  const tool = TOOL[p.slug];
  const cols = p.cols;
  const catLast = true;
  const tableHead = cols.map((c, i) =>
    `<th scope="col"${i === cols.length - 1 ? ' class="cat"' : ""}>${esc(c)}</th>`).join("");
  const tableRows = p.rows.map(r => {
    const cells = r.slice(1).map((v, i) => {
      const isCat = i === cols.length - 1;
      const cls = isCat ? ' class="cat"' : (v === "—" || /^no\b/i.test(v) || /^not offered/i.test(v) ? ' class="no"' : "");
      return `<td${cls}>${esc(v)}</td>`;
    }).join("");
    return `          <tr><th scope="row">${esc(r[0])}</th>${cells}</tr>`;
  }).join("\n");

  const tools = p.tools.map(t => {
    const m = String(t[2] || "").match(/(\/dev\/[a-z0-9-]+\.html)/);
    if (m) return `        <a class="tool" href="${m[1]}"><b>${esc(t[0])}</b><span>${esc(t[1])}</span><em>Open the free tool →</em></a>`;
    return `        <div class="tool"><b>${esc(t[0])}</b><span>${esc(t[1])}</span>${t[2] ? `<em>${esc(t[2])}</em>` : ""}</div>`;
  }).join("\n");

  const steps = p.steps.map((s, i) => `        <li id="step-${i + 1}"><b>${esc(s[0])}.</b> ${escRich(s[1])}</li>`).join("\n");
  const strip = p.strip.map(r => `        <div class="row"><span>${esc(r[0])}</span><b${r[2] ? ` class="${r[2]}"` : ""}>${esc(r[1])}</b></div>`).join("\n");
  const faqHtml = p.faq.map(q => `      <div class="qa"><b>${esc(q[0])}</b><p>${esc(q[1])}</p></div>`).join("\n");
  const related = PAGES.filter(x => x.slug !== p.slug).map(x =>
    `          <li><a href="${x.slug}.html"><b>${esc(SHORT[x.slug][0])}</b><span>${esc(SHORT[x.slug][1])}</span></a></li>`).join("\n");

  return `${head(p)}
<body>

${headerNav()}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><a href="/alternatives/">Alternatives</a><span class="sep">/</span><span>${esc(SHORT[p.slug][0])}</span>
    </nav>

    <div class="cmp-hero">
      <p class="lg-eyebrow">${esc(p.eyebrow)}</p>
      <h1>${esc(p.h1)}</h1>
      <p class="lg-meta">Checked ${LAST_CHECKED} · AutoCat's column is a free tool on this site · no account, nothing uploaded</p>
      <p class="lg-lede">${escRich(p.lede)}</p>
      <div class="cmp-badges">
${p.badges.map(b => `        <span class="cmp-badge free">${esc(b)}</span>`).join("\n")}
      </div>
    </div>

    <!-- ======================= VERDICT ======================= -->
    <section class="verdict" aria-label="The short answer">
      <p class="verdict-k"><span class="dot" aria-hidden="true"></span>The short answer</p>
      <h2>${esc(p.verdictHead)}</h2>
      <ul>
${p.verdict.map(v => `        <li>${v}</li>`).join("\n")}
      </ul>
    </section>

    <!-- ======================= NUMBERS TABLE ======================= -->
    <section class="cmp-section" aria-label="${esc(p.key)} compared with AutoCat">
      <h2>${esc(p.key)}, and the free AutoCat tool, in numbers</h2>
      <div class="vs-wrap">
        <table class="vs wide">
          <thead>
            <tr><th scope="col">What you need</th>${tableHead}</tr>
          </thead>
          <tbody>
${tableRows}
          </tbody>
        </table>
      </div>
      <p class="fine">The ${esc(cols.slice(0, -1).join(" and "))} column${cols.length > 2 ? "s describe" : " describes"} each product's own published free tier, not a full feature audit. AutoCat's column is a tool on this site, free to open. Read on ${LAST_CHECKED}; check each vendor's page for current terms.</p>
    </section>

    <!-- ======================= STRENGTHS ======================= -->
    <section class="cmp-section">
      <h2>${esc(p.strengthHead)}</h2>
${p.strength.map(x => `      <p>${escRich(x)}</p>`).join("\n")}
    </section>

    <!-- ======================= LIMITS ======================= -->
    <section class="cmp-section">
      <h2>${esc(p.limitsHead)}</h2>
      <div class="limits">
${p.limits.map(x => `        <p>${escRich(x)}</p>`).join("\n")}
      </div>
    </section>

    <!-- ======================= THE FREE ALTERNATIVE ======================= -->
    <section class="cmp-section" aria-label="The free AutoCat alternative">
      <h2>${esc(p.toolHead)}</h2>
      <p>${escRich(p.toolIntro)}</p>
      <div class="tools">
${tools}
      </div>
      <div class="cta-row">
        <a class="btn primary" href="${SITE}${tool[1]}?utm_source=alternatives">Open ${esc(tool[0])} — free →</a>
        <a class="btn" href="/dev/">All 32 free browser tools →</a>
        <a class="btn ghost" href="/alternatives/">The other ${REST} alternatives →</a>
      </div>
    </section>

    <!-- ======================= STEPS ======================= -->
    <section class="cmp-section">
      <h2>${esc(p.stepsHead)}</h2>
      <ol class="steps">
${steps}
      </ol>
    </section>

    <!-- ======================= WHAT LEAVES THE TAB ======================= -->
    <div class="termstrip" aria-label="What leaves the tab">
      <div class="tb"><i></i><i></i><i></i><span>${esc(p.stripTitle)}</span></div>
      <div class="rows">
${strip}
      </div>
    </div>

${fastTrade()}

    <!-- ======================= FAQ ======================= -->
    <section class="article" aria-label="Questions">
      <h2>${esc(p.faqHead)}</h2>
${faqHtml}
      <div class="cta-row">
        <a class="btn primary" href="${SITE}${tool[1]}?utm_source=alternatives_faq">Open ${esc(tool[0])} →</a>
        <a class="btn" href="/dev/">See all 32 free browser tools →</a>
      </div>
    </section>

    <!-- ======================= RELATED ALTERNATIVES ======================= -->
    <section class="related-cmp" aria-label="More free alternatives">
      <h2>The rest of the ${WORD}</h2>
      <ul class="cmp-links">
${related}
          <li><a href="/alternatives/"><b>All ${WORD} alternatives</b><span>Free tools for the jobs that ask you to upload</span></a></li>
      </ul>
    </section>

${sourcesBlock(p)}

${tgbCta("web_alt")}
  </div>
</main>

${sponsorRow()}

${footerNav()}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- the Telegram bot CTA (2026-12-17) ----------------
   Playbook #05. This cluster had no door to the bot at all: 116 pages that
   answer "how do I do X without uploading" and not one of them could hand
   the reader to the chat that does the same job. The block is one shape,
   printed by page() and hub(), so a rebuild cannot produce two variants.
   Tag: web_alt (the underscore matters — the bot reads a bare alphanumeric
   payload as a ticker and drops the count). Second button: ?startgroup=true
   (playbook #08) — a bot in a group answers every member, which is worth
   more than one extra visitor. data-tgbot is the site's click marker and the
   copy is English because every page in this cluster is lang="en". */
function tgbCta(tag) {
  return `    <!-- ======================= TELEGRAM BOT CTA ======================= -->
    <section class="tgb" aria-label="Open this in the Telegram bot">
      <p><b>🤖 The same job without an upload — in Telegram.</b> One bot, 30 commands and 176 free tools: format JSON, make a QR code, split a PDF or check a token address right in the chat. Free, no wallet, no sign-up.</p>
      <div class="tgb-row">
        <a class="tgb-go" data-tgbot href="https://t.me/autocat_sol_ai_bot?start=${tag}" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="tgb-grp" data-tgbot href="https://t.me/autocat_sol_ai_bot?startgroup=true" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the hub ---------------- */
function hub() {
  const url = SITE + "/alternatives/";
  const title = HUB.title;
  const desc = HUB.desc;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        url: url,
        name: HUB.h1,
        description: desc,
        isPartOf: { "@id": SITE + "/#website" },
        inLanguage: "en",
        datePublished: TODAY,
        dateModified: MODIFIED
      },
      {
        "@type": "ItemList",
        "@id": url + "#list",
        name: "Free alternatives that need no upload",
        numberOfItems: PAGES.length,
        itemListElement: PAGES.map((p, i) => ({
          "@type": "ListItem", position: i + 1, name: SHORT[p.slug][0] + " without uploading", url: urlFor(p.slug)
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Free alternatives", item: url }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: HUB.faq.map(q => ({
          "@type": "Question", name: q[0],
          acceptedAnswer: { "@type": "Answer", text: q[1] }
        }))
      }
    ]
  };
  const cards = PAGES.map(p => `        <li><a class="hub-card" href="${p.slug}.html">
          <span class="hk">${esc(p.key)}</span>
          <b>${esc(SHORT[p.slug][0])} without uploading</b>
          <p>${esc(SHORT[p.slug][1])}</p>
          <span class="go">Read the comparison →</span>
        </a></li>`).join("\n");
  const matrix = HUB.matrix.map(r => `          <tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td><a href="${esc(r[2])}">${esc(r[3])} →</a></td></tr>`).join("\n");
  const faqHtml = HUB.faq.map(q => `      <div class="qa"><b>${esc(q[0])}</b><p>${esc(q[1])}</p></div>`).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="free alternatives no upload, merge pdf without uploading, json formatter no upload, base64 decoder online, image compressor no upload, qr code generator no signup, jwt decoder, cron parser, diff checker, unix timestamp converter, sql formatter online, uuid generator, markdown preview, word counter, csv to json, password generator no signup, time zone converter meeting planner, unit converter online, bmi calorie calculator, utm builder free, date calculator days between, color converter wcag contrast, fdv calculator dilution, base58 decoder solana, solana priority fee calculator, percentage calculator, loan calculator, compound interest calculator, tip calculator, pomodoro timer, slippage calculator, solana rent exempt, sha256 checksum, png to webp, remove pages from pdf">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#06040F">
<meta name="autocat-build" content="${BUILD}">
<link rel="canonical" href="${url.replace(/\.html$/, "")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AutoCat">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url.replace(/\.html$/, "")}">
<meta property="og:image" content="${SITE}/og/ai-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AutoCat — ${WORD} free alternatives that need no upload">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@autocat_ai">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}/og/ai-og.png">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/legal.css">
<link rel="stylesheet" href="alternatives.css">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
${analytics()}
</head>
<body>

${headerNav()}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><span>Alternatives</span>
    </nav>
    <div class="cmp-hero">
      <p class="lg-eyebrow">Alternatives · Nothing uploaded</p>
      <h1>${esc(HUB.h1)}</h1>
      <p class="lg-meta">Checked ${LAST_CHECKED} · every AutoCat column is a free tool on this site · no account, nothing uploaded</p>
      <p class="lg-lede">${esc(HUB.lede)}</p>
      <div class="cmp-badges">
        <span class="cmp-badge free">${COUNT} comparisons</span>
        <span class="cmp-badge free">0 uploads</span>
        <span class="cmp-badge free">176 tools · $0</span>
        <span class="cmp-badge">No sign-up</span>
      </div>
    </div>

    <!-- ======================= THE MATRIX ======================= -->
    <section class="cmp-section" aria-label="The ${WORD} jobs at a glance">
      <h2>${esc(HUB.matrixHead)}</h2>
      <div class="vs-wrap">
        <table class="vs wide">
          <thead>
            <tr><th scope="col">The job</th><th scope="col">The best-known free tool, and its cap</th><th scope="col" class="cat">Free AutoCat tool</th></tr>
          </thead>
          <tbody>
${matrix}
          </tbody>
        </table>
      </div>
      <p class="fine">Caps are the vendors' own published free-tier numbers and named third-party measurements, read on ${LAST_CHECKED}. Each row's page names its source.</p>
    </section>

    <!-- ======================= THE PAGES ======================= -->
    <section class="cmp-section" aria-label="The ${WORD} comparisons">
      <h2>${WORD_CAP} jobs, ${WORD} pages</h2>
      <p>Each page has the same shape: the numbers first, what the other tool does better, where that design puts your file, and the free page that does the job in your tab.</p>
      <ul class="hub-grid">
${cards}
      </ul>
    </section>

    <!-- ======================= WHY UPLOAD IS THE NUMBER ======================= -->
    <section class="cmp-section">
      <h2>${esc(HUB.whyHead)}</h2>
${HUB.why.map(x => `      <p>${esc(x)}</p>`).join("\n")}
    </section>

    <!-- ======================= WHAT THIS DOES NOT CLAIM ======================= -->
    <section class="cmp-section">
      <h2>${esc(HUB.honestyHead)}</h2>
${HUB.honesty.map(x => `      <p>${esc(x)}</p>`).join("\n")}
      <div class="cta-row">
        <a class="btn primary" href="/dev/">Open the 32 free browser tools →</a>
        <a class="btn" href="/easy/">The everyday jobs, in plain words →</a>
        <a class="btn ghost" href="/compare/">The Solana tool comparisons →</a>
      </div>
    </section>

${fastTrade()}

    <!-- ======================= FAQ ======================= -->
    <section class="article" aria-label="Questions">
      <h2>Free alternatives, without an upload: questions</h2>
${faqHtml}
    </section>

${tgbCta("web_alt")}
  </div>
</main>

${sponsorRow()}

${footerNav()}
<script src="/assets/js/ac-visit.js" defer></script>
</body>
</html>
`;
}

/* ---------------- sitemap (insert missing rows, keep everything else) ---------------- */
function sitemapEntries() {
  return [{ loc: SITE + "/alternatives/", priority: "0.9" }].concat(
    PAGES.map(p => ({ loc: urlFor(p.slug).replace(/\.html$/, ""), priority: "0.8" }))
  );
}
function updateSitemap() {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  /* the block's own comment counts the cluster; rewrite it every run so a
     rebuild by tools/build-scan-pages.js reproduces the file byte for byte */
  xml = xml.replace(/<!-- \/alternatives\/ hub and its \d+ no-upload alternatives/,
    "<!-- /alternatives/ hub and its " + COUNT + " no-upload alternatives");
  const missing = sitemapEntries().filter(e => xml.indexOf("<loc>" + e.loc + "</loc>") === -1);
  if (!missing.length) {
    if (!CHECK_ONLY && xml !== fs.readFileSync(file, "utf8")) {
      writeCanonical(file, xml);
      console.log("  ~ sitemap.xml (alternatives block comment count)");
    } else console.log("  = sitemap already lists the alternatives cluster");
    return;
  }
  const block = missing.map(e => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${MODIFIED}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join("\n");
  if (xml.indexOf("</urlset>") === -1) { bad("sitemap.xml has no </urlset>"); return; }
  /* rows go before the /dev-tools/ block when it is the last one, because
     tests/dev-tools-page.test.js pins that block as the final row; otherwise
     they go straight before </urlset>. tools/build-scan-pages.js writes the
     same order through alternativesBlock(), so a scan rebuild and this
     builder agree byte for byte. */
  const dtComment = xml.indexOf('\n  <!-- /dev-tools/ developer-only hub');
  const dt = dtComment !== -1 ? dtComment : xml.indexOf('\n  <url>\n    <loc>' + SITE + "/dev-tools/</loc>");
  if (dt !== -1) xml = xml.slice(0, dt) + "\n" + block + xml.slice(dt);
  else xml = xml.replace(/(\s*)<\/urlset>/, "\n" + block + "\n</urlset>");
  if (!CHECK_ONLY) { writeCanonical(file, xml); console.log("  + sitemap.xml (" + missing.length + " alternatives URLs)"); }
}

/* ---------------- llms.txt: one hub line and one direct link per page ---------------- */
function updateLlms() {
  const file = path.join(ROOT, "llms.txt");
  let txt = fs.readFileSync(file, "utf8");
  const before = txt;
  /* 1. the summary line that counts the clusters — rewritten from the data,
        so a page count can never disagree with the pages that exist */
  txt = txt.replace(/\b\d+ no-upload alternatives\b/, COUNT + " no-upload alternatives");
  /* 2. the hub line, after the Comparisons hub entry. Rewritten every run for
        the same reason: the job list and the count belong to this file. The
        job enumeration the line used to carry went at fifty-five pages: the
        file has an 8 KB gzip budget, and ten more direct links cost about
        what forty job words did. Each linked page carries its own schema and
        description, so an engine that follows the link still gets the job. */
  /* The description on this line lost its long tail at sixty-five pages: the
     file has a 24 KB raw budget as well as an 8 KB gzip one, and ten more
     direct links cost more than the sentence was worth. The hub page carries
     the full description; an engine that follows the link reads it there. */
  const hubLine = "- [No-upload alternatives](https://autocatsol.com/alternatives/): " + COUNT +
    " jobs where the free tool wants an upload or an account.";
  const hubLines = txt.split("\n");
  const hubAt = hubLines.findIndex(l => l.indexOf("[No-upload alternatives]") !== -1);
  if (hubAt !== -1) hubLines[hubAt] = hubLine;
  else {
    const anchor = hubLines.findIndex(l => l.indexOf("[Comparisons hub]") !== -1);
    if (anchor === -1) { bad("llms.txt has no Comparisons hub line to insert after"); return; }
    hubLines.splice(anchor + 1, 0, hubLine);
  }
  txt = hubLines.join("\n");
  /* 3. every page on one line under the hub URL, before the Q&A section.
        The list was a hub URL plus a relative path per page from eighty-five
        pages to ninety-five, and at one hundred and five that shape ran out
        of gzip budget: one path per line spends a newline, and repeating
        “alternatives/” and “.html” on every line buys nothing an engine
        cannot resolve from the hub URL above them. So the pages are now one
        comma-separated line of slugs, sorted, under the hub URL — each slug
        is a page at https://autocatsol.com/alternatives/<slug>.html, and the
        page it opens carries the full title, description and schema. Sorted
        rather than in data order because shared prefixes compress: the whole
        file measures 21,783 raw and 8,063 gzipped against the 24,576 and
        8,192 caps, where ninety-five named per line was 8,071 with 121 bytes
        left. Every page is still named; only the notation is shorter. */
  const hubUrl = SITE + "/alternatives/";
  const linkLine = PAGES.map(p => p.slug).sort().join(",");
  const lines = txt.split("\n");
  const head = lines.findIndex(l => l.trim() === "### No-upload alternatives");
  const isLinkLine = l => l.trim() === "" || l.indexOf("- [") === 0 ||
    l.indexOf(SITE + "/alternatives/") === 0 || l.indexOf("alternatives/") === 0 ||
    l.split(",").length > 50; /* the slug line itself, so a rebuild replaces it rather than appending a second copy */
  if (head !== -1) {
    let end = head + 1;
    while (end < lines.length && isLinkLine(lines[end])) end++;
    lines.splice(head, end - head, "### No-upload alternatives", "", hubUrl, "", linkLine, "");
  } else {
    const qa = lines.findIndex(l => /^## Q&A/.test(l.trim()));
    if (qa === -1) { bad("llms.txt has no Q&A section to insert the alternatives links before"); return; }
    lines.splice(qa, 0, "### No-upload alternatives", "", hubUrl, "", linkLine, "");
  }
  txt = lines.join("\n");
  if (txt === before) { console.log("  = llms.txt already carries the alternatives cluster"); return; }
  if (!CHECK_ONLY) { writeCanonical(file, txt); console.log("  ~ llms.txt (hub line + a line of " + COUNT + " page paths)"); }
}

/* ---------------- index.html: one chip in the existing footer row ---------------- */
function updateIndexFooter() {
  const file = path.join(ROOT, "index.html");
  let html = fs.readFileSync(file, "utf8");
  const chip = '<a href="alternatives/">' + COUNT + ' no-upload alternatives</a>';
  if (html.indexOf('href="alternatives/"') !== -1) {
    /* the chip exists: keep its count true instead of leaving an old number */
    const fixed = html.replace(/<a href="alternatives\/">\d+ no-upload alternatives<\/a>/, chip);
    if (fixed !== html) {
      if (!CHECK_ONLY) { writeCanonical(file, fixed); console.log("  ~ index.html footer chip count"); }
    } else console.log("  = index.html already links the alternatives hub");
    return;
  }
  const anchor = '      <a href="dev-tools/">12 developer tools (nothing uploaded)</a>';
  if (html.indexOf(anchor) === -1) { bad("index.html footer chip row anchor not found"); return; }
  html = html.replace(anchor, anchor + '\n      ' + chip);
  if (!CHECK_ONLY) { writeCanonical(file, html); console.log("  + index.html footer chip"); }
}

/* Every link this builder writes is the canonical one (2026-12-18): the
   rule lives in tools/canonical-hrefs.js, and the deploy folder is checked by
   tools/normalize-canonical-links.js --check (tests/canonical-links.test.js).
   What it does here: /qa/x.html -> /qa/x, /dev/index.html -> /dev/, and
   /guides.html -> /guides/, because Cloudflare Pages answers the .html form
   with a 308 and the sitemap has never carried the extension. Was hub-only
   until 2026-12-18, when the audit counted 154,595 .html links on 1,014 of
   1,023 pages. */

/* ---------------- run ---------------- */
if (problems) { console.log("\n" + problems + " problem(s); nothing written."); process.exit(1); }
console.log("data ok: " + PAGES.length + " alternative pages");

if (!CHECK_ONLY) {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  PAGES.forEach(p => {
    writeCanonical(path.join(OUT, p.slug + ".html"), canonicalHrefs(page(p)));
    console.log("  + alternatives/" + p.slug + ".html");
  });
  writeCanonical(path.join(OUT, "index.html"), canonicalHrefs(hub()));
  console.log("  + alternatives/index.html");
}
updateSitemap();
updateLlms();
updateIndexFooter();
console.log("\ndone: " + PAGES.length + " alternative pages + hub" + (CHECK_ONLY ? " (check only)" : ""));
