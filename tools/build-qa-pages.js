#!/usr/bin/env node
/* =====================================================================
   Builds the /qa/ cluster: one hub and one page per long-tail answer.

     node tools/build-qa-pages.js            # write pages
     node tools/build-qa-pages.js --check    # validate only, no writes

   What it writes:
     qa/index.html                    the hub, a card per answer
     qa/<slug>.html                   one page per question
     (qa/qa.css is hand-written and not touched here)

   It does NOT write sitemap.xml. tools/build-scan-pages.js reads the qa/
   folder at build time (its qaBlock()) and lists the hub and every page,
   the same way it lists dev/ and dev-tools/, so a rebuild of the scan
   cluster can never drop these six URLs.

   The copy lives in tools/qa-pages.data.js. Every page is static HTML:
   the only scripts are the GA4 loader and its config line — the same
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

const QA = path.join(ROOT, "qa");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;
const SITE = "https://autocatsol.com";
const GA4 = "G-HHENTPNWC8";

const { TODAY, HUB, PAGES } = require("./qa-pages.data.js");
const { ftMore } = require("./footer-more.js");
const { newsNav } = require("./footer-news.js");
const { ftBrand } = require("./footer-brand.js");

let problems = 0;
function bad(msg) { problems++; console.log("  FAIL " + msg); }

/* "ten", not "10": the hub's copy counts the answers in words, and adding an
   answer should not leave a hard-coded five behind in six places. */
const NUMWORDS = [
  "zero", "one", "two", "three", "four", "five",
  "six", "seven", "eight", "nine", "ten", "eleven",
  "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen",
  "eighteen", "nineteen", "twenty", "twenty one", "twenty two", "twenty three",
  "twenty four", "twenty five", "twenty six", "twenty seven", "twenty eight", "twenty nine",
  "thirty", "thirty one", "thirty two", "thirty three", "thirty four", "thirty five",
  "thirty six", "thirty seven", "thirty eight", "thirty nine", "forty", "forty one",
  "forty two", "forty three", "forty four", "forty five", "forty six", "forty seven",
  "forty eight", "forty nine", "fifty", "fifty one", "fifty two", "fifty three",
  "fifty four", "fifty five", "fifty six", "fifty seven", "fifty eight", "fifty nine",
  "sixty", "sixty one", "sixty two", "sixty three", "sixty four", "sixty five",
  "sixty six", "sixty seven", "sixty eight", "sixty nine", "seventy", "seventy one",
  "seventy two", "seventy three", "seventy four", "seventy five", "seventy six", "seventy seven",
  "seventy eight", "seventy nine", "eighty", "eighty one", "eighty two", "eighty three",
  "eighty four", "eighty five", "eighty six", "eighty seven", "eighty eight", "eighty nine",
  "ninety", "ninety one", "ninety two", "ninety three", "ninety four", "ninety five",
  "ninety six", "ninety seven", "ninety eight", "ninety nine", "one hundred", "one hundred one",
  "one hundred two", "one hundred three", "one hundred four", "one hundred five", "one hundred six", "one hundred seven",
  "one hundred eight", "one hundred nine", "one hundred ten", "one hundred eleven", "one hundred twelve", "one hundred thirteen",
  "one hundred fourteen", "one hundred fifteen", "one hundred sixteen", "one hundred seventeen", "one hundred eighteen", "one hundred nineteen",
  "one hundred twenty", "one hundred twenty one", "one hundred twenty two", "one hundred twenty three", "one hundred twenty four", "one hundred twenty five",
  "one hundred twenty six", "one hundred twenty seven", "one hundred twenty eight", "one hundred twenty nine", "one hundred thirty", "one hundred thirty one",
  "one hundred thirty two", "one hundred thirty three", "one hundred thirty four", "one hundred thirty five", "one hundred thirty six", "one hundred thirty seven",
  "one hundred thirty eight", "one hundred thirty nine", "one hundred forty", "one hundred forty one", "one hundred forty two", "one hundred forty three",
  "one hundred forty four", "one hundred forty five", "one hundred forty six", "one hundred forty seven", "one hundred forty eight", "one hundred forty nine",
  "one hundred fifty", "one hundred fifty one", "one hundred fifty two", "one hundred fifty three", "one hundred fifty four", "one hundred fifty five",
  "one hundred fifty six", "one hundred fifty seven", "one hundred fifty eight", "one hundred fifty nine", "one hundred sixty", "one hundred sixty one",
  "one hundred sixty two", "one hundred sixty three", "one hundred sixty four", "one hundred sixty five", "one hundred sixty six", "one hundred sixty seven",
  "one hundred sixty eight", "one hundred sixty nine", "one hundred seventy", "one hundred seventy one", "one hundred seventy two", "one hundred seventy three",
  "one hundred seventy four", "one hundred seventy five", "one hundred seventy six", "one hundred seventy seven", "one hundred seventy eight", "one hundred seventy nine",
  "one hundred eighty", "one hundred eighty one", "one hundred eighty two", "one hundred eighty three", "one hundred eighty four", "one hundred eighty five",
  "one hundred eighty six", "one hundred eighty seven", "one hundred eighty eight", "one hundred eighty nine", "one hundred ninety", "one hundred ninety one",
  "one hundred ninety two", "one hundred ninety three", "one hundred ninety four", "one hundred ninety five", "one hundred ninety six", "one hundred ninety seven",
  "one hundred ninety eight", "one hundred ninety nine", "two hundred", "two hundred one", "two hundred two", "two hundred three",
  "two hundred four", "two hundred five", "two hundred six", "two hundred seven", "two hundred eight", "two hundred nine",
  "two hundred ten", "two hundred eleven", "two hundred twelve", "two hundred thirteen", "two hundred fourteen", "two hundred fifteen",
  "two hundred sixteen", "two hundred seventeen", "two hundred eighteen", "two hundred nineteen", "two hundred twenty", "two hundred twenty one",
  "two hundred twenty two", "two hundred twenty three", "two hundred twenty four", "two hundred twenty five", "two hundred twenty six", "two hundred twenty seven",
  "two hundred twenty eight", "two hundred twenty nine", "two hundred thirty", "two hundred thirty one", "two hundred thirty two", "two hundred thirty three",
  "two hundred thirty four", "two hundred thirty five", "two hundred thirty six", "two hundred thirty seven", "two hundred thirty eight", "two hundred thirty nine",
  "two hundred forty", "two hundred forty one", "two hundred forty two", "two hundred forty three", "two hundred forty four", "two hundred forty five",
  "two hundred forty six", "two hundred forty seven", "two hundred forty eight", "two hundred forty nine", "two hundred fifty", "two hundred fifty one",
  "two hundred fifty two", "two hundred fifty three", "two hundred fifty four", "two hundred fifty five", "two hundred fifty six", "two hundred fifty seven",
  "two hundred fifty eight", "two hundred fifty nine", "two hundred sixty", "two hundred sixty one", "two hundred sixty two", "two hundred sixty three",
  "two hundred sixty four", "two hundred sixty five", "two hundred sixty six", "two hundred sixty seven", "two hundred sixty eight", "two hundred sixty nine",
  "two hundred seventy", "two hundred seventy one", "two hundred seventy two", "two hundred seventy three", "two hundred seventy four", "two hundred seventy five",
  "two hundred seventy six", "two hundred seventy seven", "two hundred seventy eight", "two hundred seventy nine", "two hundred eighty", "two hundred eighty one",
  "two hundred eighty two", "two hundred eighty three", "two hundred eighty four", "two hundred eighty five", "two hundred eighty six", "two hundred eighty seven",
  "two hundred eighty eight", "two hundred eighty nine", "two hundred ninety", "two hundred ninety one", "two hundred ninety two", "two hundred ninety three",
  "two hundred ninety four", "two hundred ninety five", "two hundred ninety six", "two hundred ninety seven", "two hundred ninety eight", "two hundred ninety nine",
  "three hundred", "three hundred one", "three hundred two", "three hundred three", "three hundred four", "three hundred five",
  "three hundred six", "three hundred seven", "three hundred eight", "three hundred nine", "three hundred ten", "three hundred eleven",
  "three hundred twelve", "three hundred thirteen", "three hundred fourteen", "three hundred fifteen", "three hundred sixteen", "three hundred seventeen",
  "three hundred eighteen", "three hundred nineteen", "three hundred twenty", "three hundred twenty one", "three hundred twenty two", "three hundred twenty three",
  "three hundred twenty four", "three hundred twenty five", "three hundred twenty six", "three hundred twenty seven", "three hundred twenty eight", "three hundred twenty nine",
  "three hundred thirty", "three hundred thirty one", "three hundred thirty two", "three hundred thirty three", "three hundred thirty four", "three hundred thirty five",
  "three hundred thirty six", "three hundred thirty seven", "three hundred thirty eight", "three hundred thirty nine", "three hundred forty", "three hundred forty one",
  "three hundred forty two", "three hundred forty three", "three hundred forty four", "three hundred forty five", "three hundred forty six", "three hundred forty seven",
  "three hundred forty eight", "three hundred forty nine", "three hundred fifty", "three hundred fifty one", "three hundred fifty two", "three hundred fifty three",
  "three hundred fifty four", "three hundred fifty five", "three hundred fifty six", "three hundred fifty seven", "three hundred fifty eight", "three hundred fifty nine",
  "three hundred sixty", "three hundred sixty one", "three hundred sixty two", "three hundred sixty three", "three hundred sixty four", "three hundred sixty five",
  "three hundred sixty six", "three hundred sixty seven", "three hundred sixty eight", "three hundred sixty nine", "three hundred seventy", "three hundred seventy one",
  "three hundred seventy two", "three hundred seventy three", "three hundred seventy four", "three hundred seventy five", "three hundred seventy six", "three hundred seventy seven",
  "three hundred seventy eight", "three hundred seventy nine", "three hundred eighty", "three hundred eighty one", "three hundred eighty two", "three hundred eighty three",
  "three hundred eighty four", "three hundred eighty five", "three hundred eighty six", "three hundred eighty seven", "three hundred eighty eight", "three hundred eighty nine",
  "three hundred ninety", "three hundred ninety one", "three hundred ninety two", "three hundred ninety three", "three hundred ninety four", "three hundred ninety five",
  "three hundred ninety six", "three hundred ninety seven", "three hundred ninety eight", "three hundred ninety nine", "four hundred", "four hundred one",
  "four hundred two", "four hundred three", "four hundred four", "four hundred five", "four hundred six", "four hundred seven",
  "four hundred eight", "four hundred nine", "four hundred ten", "four hundred eleven", "four hundred twelve", "four hundred thirteen",
  "four hundred fourteen", "four hundred fifteen", "four hundred sixteen", "four hundred seventeen", "four hundred eighteen", "four hundred nineteen",
  "four hundred twenty", "four hundred twenty one", "four hundred twenty two", "four hundred twenty three", "four hundred twenty four", "four hundred twenty five",
  "four hundred twenty six", "four hundred twenty seven", "four hundred twenty eight", "four hundred twenty nine", "four hundred thirty", "four hundred thirty one",
  "four hundred thirty two", "four hundred thirty three", "four hundred thirty four", "four hundred thirty five", "four hundred thirty six", "four hundred thirty seven",
  "four hundred thirty eight", "four hundred thirty nine", "four hundred forty", "four hundred forty one", "four hundred forty two", "four hundred forty three",
  "four hundred forty four", "four hundred forty five", "four hundred forty six", "four hundred forty seven", "four hundred forty eight", "four hundred forty nine",
  "four hundred fifty", "four hundred fifty one", "four hundred fifty two", "four hundred fifty three", "four hundred fifty four", "four hundred fifty five",
  "four hundred fifty six", "four hundred fifty seven", "four hundred fifty eight", "four hundred fifty nine", "four hundred sixty", "four hundred sixty one",
  "four hundred sixty two", "four hundred sixty three", "four hundred sixty four", "four hundred sixty five", "four hundred sixty six", "four hundred sixty seven",
  "four hundred sixty eight", "four hundred sixty nine", "four hundred seventy", "four hundred seventy one", "four hundred seventy two", "four hundred seventy three",
  "four hundred seventy four", "four hundred seventy five", "four hundred seventy six", "four hundred seventy seven", "four hundred seventy eight", "four hundred seventy nine",
  "four hundred eighty", "four hundred eighty one", "four hundred eighty two", "four hundred eighty three", "four hundred eighty four", "four hundred eighty five",
  "four hundred eighty six", "four hundred eighty seven", "four hundred eighty eight", "four hundred eighty nine", "four hundred ninety", "four hundred ninety one",
  "four hundred ninety two", "four hundred ninety three", "four hundred ninety four", "four hundred ninety five", "four hundred ninety six", "four hundred ninety seven",
  "four hundred ninety eight", "four hundred ninety nine", "five hundred", "five hundred one", "five hundred two", "five hundred three",
  "five hundred four", "five hundred five", "five hundred six", "five hundred seven", "five hundred eight", "five hundred nine",
  "five hundred ten", "five hundred eleven", "five hundred twelve", "five hundred thirteen", "five hundred fourteen", "five hundred fifteen",
  "five hundred sixteen", "five hundred seventeen", "five hundred eighteen", "five hundred nineteen", "five hundred twenty", "five hundred twenty one",
  "five hundred twenty two", "five hundred twenty three", "five hundred twenty four", "five hundred twenty five", "five hundred twenty six", "five hundred twenty seven",
  "five hundred twenty eight", "five hundred twenty nine", "five hundred thirty", "five hundred thirty one", "five hundred thirty two", "five hundred thirty three",
  "five hundred thirty four", "five hundred thirty five", "five hundred thirty six", "five hundred thirty seven", "five hundred thirty eight", "five hundred thirty nine",
  "five hundred forty", "five hundred forty one", "five hundred forty two", "five hundred forty three", "five hundred forty four", "five hundred forty five",
  "five hundred forty six", "five hundred forty seven", "five hundred forty eight", "five hundred forty nine", "five hundred fifty", "five hundred fifty one",
  "five hundred fifty two", "five hundred fifty three", "five hundred fifty four", "five hundred fifty five", "five hundred fifty six", "five hundred fifty seven",
  "five hundred fifty eight", "five hundred fifty nine", "five hundred sixty", "five hundred sixty one", "five hundred sixty two", "five hundred sixty three",
  "five hundred sixty four", "five hundred sixty five", "five hundred sixty six", "five hundred sixty seven", "five hundred sixty eight", "five hundred sixty nine",
  "five hundred seventy", "five hundred seventy one", "five hundred seventy two", "five hundred seventy three", "five hundred seventy four", "five hundred seventy five",
  "five hundred seventy six", "five hundred seventy seven", "five hundred seventy eight", "five hundred seventy nine", "five hundred eighty", "five hundred eighty one",
  "five hundred eighty two", "five hundred eighty three", "five hundred eighty four", "five hundred eighty five", "five hundred eighty six", "five hundred eighty seven",
  "five hundred eighty eight", "five hundred eighty nine", "five hundred ninety", "five hundred ninety one", "five hundred ninety two", "five hundred ninety three",
  "five hundred ninety four", "five hundred ninety five", "five hundred ninety six", "five hundred ninety seven", "five hundred ninety eight", "five hundred ninety nine",
  "six hundred", "six hundred one", "six hundred two", "six hundred three", "six hundred four", "six hundred five",
  "six hundred six", "six hundred seven", "six hundred eight", "six hundred nine", "six hundred ten", "six hundred eleven",
  "six hundred twelve", "six hundred thirteen", "six hundred fourteen", "six hundred fifteen", "six hundred sixteen", "six hundred seventeen",
  "six hundred eighteen", "six hundred nineteen", "six hundred twenty", "six hundred twenty one", "six hundred twenty two", "six hundred twenty three",
  "six hundred twenty four", "six hundred twenty five", "six hundred twenty six", "six hundred twenty seven", "six hundred twenty eight", "six hundred twenty nine",
  "six hundred thirty", "six hundred thirty one", "six hundred thirty two", "six hundred thirty three", "six hundred thirty four", "six hundred thirty five",
  "six hundred thirty six", "six hundred thirty seven", "six hundred thirty eight", "six hundred thirty nine", "six hundred forty", "six hundred forty one",
  "six hundred forty two", "six hundred forty three", "six hundred forty four", "six hundred forty five", "six hundred forty six", "six hundred forty seven",
  "six hundred forty eight", "six hundred forty nine", "six hundred fifty", "six hundred fifty one", "six hundred fifty two", "six hundred fifty three",
  "six hundred fifty four", "six hundred fifty five", "six hundred fifty six", "six hundred fifty seven", "six hundred fifty eight", "six hundred fifty nine",
  "six hundred sixty", "six hundred sixty one", "six hundred sixty two", "six hundred sixty three", "six hundred sixty four", "six hundred sixty five",
  "six hundred sixty six", "six hundred sixty seven", "six hundred sixty eight", "six hundred sixty nine", "six hundred seventy", "six hundred seventy one",
  "six hundred seventy two", "six hundred seventy three", "six hundred seventy four", "six hundred seventy five", "six hundred seventy six", "six hundred seventy seven",
  "six hundred seventy eight", "six hundred seventy nine", "six hundred eighty", "six hundred eighty one", "six hundred eighty two", "six hundred eighty three",
  "six hundred eighty four", "six hundred eighty five", "six hundred eighty six", "six hundred eighty seven", "six hundred eighty eight", "six hundred eighty nine",
  "six hundred ninety", "six hundred ninety one", "six hundred ninety two", "six hundred ninety three", "six hundred ninety four", "six hundred ninety five",
  "six hundred ninety six", "six hundred ninety seven", "six hundred ninety eight", "six hundred ninety nine", "seven hundred", "seven hundred one",
  "seven hundred two", "seven hundred three", "seven hundred four", "seven hundred five", "seven hundred six", "seven hundred seven",
  "seven hundred eight", "seven hundred nine", "seven hundred ten", "seven hundred eleven", "seven hundred twelve", "seven hundred thirteen",
  "seven hundred fourteen", "seven hundred fifteen", "seven hundred sixteen", "seven hundred seventeen", "seven hundred eighteen", "seven hundred nineteen",
  "seven hundred twenty", "seven hundred twenty one", "seven hundred twenty two", "seven hundred twenty three", "seven hundred twenty four", "seven hundred twenty five",
  "seven hundred twenty six", "seven hundred twenty seven", "seven hundred twenty eight", "seven hundred twenty nine", "seven hundred thirty", "seven hundred thirty one",
  "seven hundred thirty two", "seven hundred thirty three", "seven hundred thirty four", "seven hundred thirty five", "seven hundred thirty six", "seven hundred thirty seven",
  "seven hundred thirty eight", "seven hundred thirty nine", "seven hundred forty", "seven hundred forty one", "seven hundred forty two", "seven hundred forty three",
  "seven hundred forty four", "seven hundred forty five", "seven hundred forty six", "seven hundred forty seven", "seven hundred forty eight", "seven hundred forty nine",
  "seven hundred fifty", "seven hundred fifty one", "seven hundred fifty two", "seven hundred fifty three", "seven hundred fifty four", "seven hundred fifty five",
  "seven hundred fifty six", "seven hundred fifty seven", "seven hundred fifty eight", "seven hundred fifty nine", "seven hundred sixty", "seven hundred sixty one",
  "seven hundred sixty two", "seven hundred sixty three", "seven hundred sixty four", "seven hundred sixty five", "seven hundred sixty six", "seven hundred sixty seven",
  "seven hundred sixty eight", "seven hundred sixty nine", "seven hundred seventy", "seven hundred seventy one", "seven hundred seventy two", "seven hundred seventy three",
  "seven hundred seventy four", "seven hundred seventy five", "seven hundred seventy six", "seven hundred seventy seven", "seven hundred seventy eight", "seven hundred seventy nine",
  "seven hundred eighty", "seven hundred eighty one", "seven hundred eighty two", "seven hundred eighty three", "seven hundred eighty four", "seven hundred eighty five",
  "seven hundred eighty six", "seven hundred eighty seven", "seven hundred eighty eight", "seven hundred eighty nine", "seven hundred ninety", "seven hundred ninety one",
  "seven hundred ninety two", "seven hundred ninety three", "seven hundred ninety four", "seven hundred ninety five", "seven hundred ninety six", "seven hundred ninety seven",
  "seven hundred ninety eight", "seven hundred ninety nine", "eight hundred",
  "eight hundred one", "eight hundred two", "eight hundred three", "eight hundred four", "eight hundred five", "eight hundred six",
  "eight hundred seven", "eight hundred eight", "eight hundred nine", "eight hundred ten", "eight hundred eleven", "eight hundred twelve",
  "eight hundred thirteen", "eight hundred fourteen", "eight hundred fifteen", "eight hundred sixteen", "eight hundred seventeen", "eight hundred eighteen",
  "eight hundred nineteen", "eight hundred twenty", "eight hundred twenty one", "eight hundred twenty two", "eight hundred twenty three", "eight hundred twenty four",
  "eight hundred twenty five", "eight hundred twenty six", "eight hundred twenty seven", "eight hundred twenty eight", "eight hundred twenty nine", "eight hundred thirty",
  "eight hundred thirty one", "eight hundred thirty two", "eight hundred thirty three", "eight hundred thirty four", "eight hundred thirty five", "eight hundred thirty six",
  "eight hundred thirty seven", "eight hundred thirty eight", "eight hundred thirty nine", "eight hundred forty", "eight hundred forty one", "eight hundred forty two",
  "eight hundred forty three", "eight hundred forty four", "eight hundred forty five", "eight hundred forty six", "eight hundred forty seven", "eight hundred forty eight",
  "eight hundred forty nine", "eight hundred fifty", "eight hundred fifty one", "eight hundred fifty two", "eight hundred fifty three", "eight hundred fifty four",
  "eight hundred fifty five", "eight hundred fifty six", "eight hundred fifty seven", "eight hundred fifty eight", "eight hundred fifty nine", "eight hundred sixty",
  "eight hundred sixty one", "eight hundred sixty two", "eight hundred sixty three", "eight hundred sixty four", "eight hundred sixty five", "eight hundred sixty six",
  "eight hundred sixty seven", "eight hundred sixty eight", "eight hundred sixty nine", "eight hundred seventy", "eight hundred seventy one", "eight hundred seventy two",
  "eight hundred seventy three", "eight hundred seventy four", "eight hundred seventy five", "eight hundred seventy six", "eight hundred seventy seven", "eight hundred seventy eight",
  "eight hundred seventy nine", "eight hundred eighty", "eight hundred eighty one", "eight hundred eighty two", "eight hundred eighty three", "eight hundred eighty four",
  "eight hundred eighty five", "eight hundred eighty six", "eight hundred eighty seven", "eight hundred eighty eight", "eight hundred eighty nine", "eight hundred ninety",
  "eight hundred ninety one", "eight hundred ninety two", "eight hundred ninety three", "eight hundred ninety four", "eight hundred ninety five", "eight hundred ninety six",
  "eight hundred ninety seven", "eight hundred ninety eight", "eight hundred ninety nine", "nine hundred", "nine hundred one", "nine hundred two",
  "nine hundred three", "nine hundred four", "nine hundred five", "nine hundred six", "nine hundred seven", "nine hundred eight",
  "nine hundred nine", "nine hundred ten", "nine hundred eleven", "nine hundred twelve", "nine hundred thirteen", "nine hundred fourteen",
  "nine hundred fifteen", "nine hundred sixteen", "nine hundred seventeen", "nine hundred eighteen", "nine hundred nineteen", "nine hundred twenty",
  "nine hundred twenty one", "nine hundred twenty two", "nine hundred twenty three", "nine hundred twenty four", "nine hundred twenty five", "nine hundred twenty six",
  "nine hundred twenty seven", "nine hundred twenty eight", "nine hundred twenty nine", "nine hundred thirty", "nine hundred thirty one", "nine hundred thirty two",
  "nine hundred thirty three", "nine hundred thirty four", "nine hundred thirty five", "nine hundred thirty six", "nine hundred thirty seven", "nine hundred thirty eight",
  "nine hundred thirty nine", "nine hundred forty", "nine hundred forty one", "nine hundred forty two", "nine hundred forty three", "nine hundred forty four",
  "nine hundred forty five", "nine hundred forty six", "nine hundred forty seven", "nine hundred forty eight", "nine hundred forty nine", "nine hundred fifty",
  "nine hundred fifty one", "nine hundred fifty two", "nine hundred fifty three", "nine hundred fifty four", "nine hundred fifty five", "nine hundred fifty six",
  "nine hundred fifty seven", "nine hundred fifty eight", "nine hundred fifty nine", "nine hundred sixty", "nine hundred sixty one", "nine hundred sixty two",
  "nine hundred sixty three", "nine hundred sixty four", "nine hundred sixty five", "nine hundred sixty six", "nine hundred sixty seven", "nine hundred sixty eight",
  "nine hundred sixty nine", "nine hundred seventy", "nine hundred seventy one", "nine hundred seventy two", "nine hundred seventy three", "nine hundred seventy four",
  "nine hundred seventy five", "nine hundred seventy six", "nine hundred seventy seven", "nine hundred seventy eight", "nine hundred seventy nine", "nine hundred eighty",
  "nine hundred eighty one", "nine hundred eighty two", "nine hundred eighty three", "nine hundred eighty four", "nine hundred eighty five", "nine hundred eighty six",
  "nine hundred eighty seven", "nine hundred eighty eight", "nine hundred eighty nine", "nine hundred ninety", "nine hundred ninety one", "nine hundred ninety two",
  "nine hundred ninety three", "nine hundred ninety four", "nine hundred ninety five", "nine hundred ninety six", "nine hundred ninety seven", "nine hundred ninety eight",
  "nine hundred ninety nine", "one thousand", "one thousand one", "one thousand two", "one thousand three", "one thousand four",
  "one thousand five", "one thousand six", "one thousand seven", "one thousand eight", "one thousand nine", "one thousand ten",
  "one thousand eleven", "one thousand twelve", "one thousand thirteen", "one thousand fourteen", "one thousand fifteen", "one thousand sixteen",
  "one thousand seventeen", "one thousand eighteen", "one thousand nineteen", "one thousand twenty", "one thousand twenty one", "one thousand twenty two",
  "one thousand twenty three", "one thousand twenty four", "one thousand twenty five", "one thousand twenty six", "one thousand twenty seven", "one thousand twenty eight",
  "one thousand twenty nine", "one thousand thirty", "one thousand thirty one", "one thousand thirty two", "one thousand thirty three", "one thousand thirty four",
  "one thousand thirty five", "one thousand thirty six", "one thousand thirty seven", "one thousand thirty eight", "one thousand thirty nine", "one thousand forty",
  "one thousand forty one", "one thousand forty two", "one thousand forty three", "one thousand forty four", "one thousand forty five", "one thousand forty six",
  "one thousand forty seven", "one thousand forty eight", "one thousand forty nine", "one thousand fifty", "one thousand fifty one", "one thousand fifty two",
  "one thousand fifty three", "one thousand fifty four", "one thousand fifty five", "one thousand fifty six", "one thousand fifty seven", "one thousand fifty eight",
  "one thousand fifty nine", "one thousand sixty", "one thousand sixty one", "one thousand sixty two", "one thousand sixty three", "one thousand sixty four",
  "one thousand sixty five", "one thousand sixty six", "one thousand sixty seven", "one thousand sixty eight", "one thousand sixty nine", "one thousand seventy",
  "one thousand seventy one", "one thousand seventy two", "one thousand seventy three", "one thousand seventy four", "one thousand seventy five", "one thousand seventy six",
  "one thousand seventy seven", "one thousand seventy eight", "one thousand seventy nine", "one thousand eighty", "one thousand eighty one", "one thousand eighty two",
  "one thousand eighty three", "one thousand eighty four", "one thousand eighty five", "one thousand eighty six", "one thousand eighty seven", "one thousand eighty eight",
  "one thousand eighty nine", "one thousand ninety", "one thousand ninety one", "one thousand ninety two", "one thousand ninety three", "one thousand ninety four",
  "one thousand ninety five", "one thousand ninety six", "one thousand ninety seven", "one thousand ninety eight", "one thousand ninety nine", "eleven hundred",
  "one thousand one hundred one", "one thousand one hundred two", "one thousand one hundred three", "one thousand one hundred four", "one thousand one hundred five", "one thousand one hundred six",
  "one thousand one hundred seven", "one thousand one hundred eight", "one thousand one hundred nine", "one thousand one hundred ten", "one thousand one hundred eleven", "one thousand one hundred twelve",
  "one thousand one hundred thirteen", "one thousand one hundred fourteen", "one thousand one hundred fifteen", "one thousand one hundred sixteen", "one thousand one hundred seventeen", "one thousand one hundred eighteen",
  "one thousand one hundred nineteen", "one thousand one hundred twenty", "one thousand one hundred twenty one", "one thousand one hundred twenty two", "one thousand one hundred twenty three", "one thousand one hundred twenty four",
  "one thousand one hundred twenty five", "one thousand one hundred twenty six", "one thousand one hundred twenty seven", "one thousand one hundred twenty eight", "one thousand one hundred twenty nine", "one thousand one hundred thirty",
  "one thousand one hundred thirty one", "one thousand one hundred thirty two", "one thousand one hundred thirty three", "one thousand one hundred thirty four", "one thousand one hundred thirty five", "one thousand one hundred thirty six",
  "one thousand one hundred thirty seven", "one thousand one hundred thirty eight", "one thousand one hundred thirty nine", "one thousand one hundred forty", "one thousand one hundred forty one", "one thousand one hundred forty two",
  "one thousand one hundred forty three", "one thousand one hundred forty four", "one thousand one hundred forty five", "one thousand one hundred forty six", "one thousand one hundred forty seven", "one thousand one hundred forty eight",
  "one thousand one hundred forty nine", "one thousand one hundred fifty", "one thousand one hundred fifty one", "one thousand one hundred fifty two", "one thousand one hundred fifty three", "one thousand one hundred fifty four",
  "one thousand one hundred fifty five", "one thousand one hundred fifty six", "one thousand one hundred fifty seven", "one thousand one hundred fifty eight", "one thousand one hundred fifty nine", "one thousand one hundred sixty",
  "one thousand one hundred sixty one", "one thousand one hundred sixty two", "one thousand one hundred sixty three", "one thousand one hundred sixty four", "one thousand one hundred sixty five", "one thousand one hundred sixty six",
  "one thousand one hundred sixty seven", "one thousand one hundred sixty eight", "one thousand one hundred sixty nine", "one thousand one hundred seventy", "one thousand one hundred seventy one", "one thousand one hundred seventy two",
  "one thousand one hundred seventy three", "one thousand one hundred seventy four", "one thousand one hundred seventy five", "one thousand one hundred seventy six", "one thousand one hundred seventy seven", "one thousand one hundred seventy eight",
  "one thousand one hundred seventy nine", "one thousand one hundred eighty", "one thousand one hundred eighty one", "one thousand one hundred eighty two", "one thousand one hundred eighty three", "one thousand one hundred eighty four",
  "one thousand one hundred eighty five", "one thousand one hundred eighty six", "one thousand one hundred eighty seven", "one thousand one hundred eighty eight", "one thousand one hundred eighty nine", "one thousand one hundred ninety",
  "one thousand one hundred ninety one", "one thousand one hundred ninety two", "one thousand one hundred ninety three", "one thousand one hundred ninety four", "one thousand one hundred ninety five", "one thousand one hundred ninety six",
  "one thousand one hundred ninety seven", "one thousand one hundred ninety eight", "one thousand one hundred ninety nine", "one thousand two hundred", "one thousand two hundred one", "one thousand two hundred two",
  "one thousand two hundred three", "one thousand two hundred four", "one thousand two hundred five", "one thousand two hundred six", "one thousand two hundred seven", "one thousand two hundred eight",
  "one thousand two hundred nine", "one thousand two hundred ten", "one thousand two hundred eleven", "one thousand two hundred twelve", "one thousand two hundred thirteen", "one thousand two hundred fourteen",
  "one thousand two hundred fifteen", "one thousand two hundred sixteen", "one thousand two hundred seventeen", "one thousand two hundred eighteen", "one thousand two hundred nineteen", "one thousand two hundred twenty",
  "one thousand two hundred twenty one", "one thousand two hundred twenty two", "one thousand two hundred twenty three", "one thousand two hundred twenty four", "one thousand two hundred twenty five", "one thousand two hundred twenty six",
  "one thousand two hundred twenty seven", "one thousand two hundred twenty eight", "one thousand two hundred twenty nine", "one thousand two hundred thirty", "one thousand two hundred thirty one", "one thousand two hundred thirty two",
  "one thousand two hundred thirty three", "one thousand two hundred thirty four", "one thousand two hundred thirty five", "one thousand two hundred thirty six", "one thousand two hundred thirty seven", "one thousand two hundred thirty eight",
  "one thousand two hundred thirty nine", "one thousand two hundred forty", "one thousand two hundred forty one", "one thousand two hundred forty two", "one thousand two hundred forty three", "one thousand two hundred forty four",
  "one thousand two hundred forty five", "one thousand two hundred forty six", "one thousand two hundred forty seven", "one thousand two hundred forty eight", "one thousand two hundred forty nine", "one thousand two hundred fifty",
  "one thousand two hundred fifty one", "one thousand two hundred fifty two", "one thousand two hundred fifty three", "one thousand two hundred fifty four", "one thousand two hundred fifty five", "one thousand two hundred fifty six",
  "one thousand two hundred fifty seven", "one thousand two hundred fifty eight", "one thousand two hundred fifty nine", "one thousand two hundred sixty", "one thousand two hundred sixty one", "one thousand two hundred sixty two",
  "one thousand two hundred sixty three", "one thousand two hundred sixty four", "one thousand two hundred sixty five", "one thousand two hundred sixty six", "one thousand two hundred sixty seven", "one thousand two hundred sixty eight",
  "one thousand two hundred sixty nine", "one thousand two hundred seventy", "one thousand two hundred seventy one", "one thousand two hundred seventy two", "one thousand two hundred seventy three", "one thousand two hundred seventy four",
  "one thousand two hundred seventy five", "one thousand two hundred seventy six", "one thousand two hundred seventy seven", "one thousand two hundred seventy eight", "one thousand two hundred seventy nine", "one thousand two hundred eighty",
  "one thousand two hundred eighty one", "one thousand two hundred eighty two", "one thousand two hundred eighty three", "one thousand two hundred eighty four", "one thousand two hundred eighty five", "one thousand two hundred eighty six",
  "one thousand two hundred eighty seven", "one thousand two hundred eighty eight", "one thousand two hundred eighty nine", "one thousand two hundred ninety", "one thousand two hundred ninety one", "one thousand two hundred ninety two",
  "one thousand two hundred ninety three", "one thousand two hundred ninety four", "one thousand two hundred ninety five", "one thousand two hundred ninety six", "one thousand two hundred ninety seven", "one thousand two hundred ninety eight",
  "one thousand two hundred ninety nine", "one thousand three hundred", "one thousand three hundred one", "one thousand three hundred two", "one thousand three hundred three", "one thousand three hundred four",
  "one thousand three hundred five", "one thousand three hundred six", "one thousand three hundred seven", "one thousand three hundred eight", "one thousand three hundred nine", "one thousand three hundred ten",
  "one thousand three hundred eleven", "one thousand three hundred twelve", "one thousand three hundred thirteen", "one thousand three hundred fourteen", "one thousand three hundred fifteen", "one thousand three hundred sixteen",
  "one thousand three hundred seventeen", "one thousand three hundred eighteen", "one thousand three hundred nineteen", "one thousand three hundred twenty", "one thousand three hundred twenty one", "one thousand three hundred twenty two",
  "one thousand three hundred twenty three", "one thousand three hundred twenty four", "one thousand three hundred twenty five", "one thousand three hundred twenty six", "one thousand three hundred twenty seven", "one thousand three hundred twenty eight",
  "one thousand three hundred twenty nine", "one thousand three hundred thirty", "one thousand three hundred thirty one", "one thousand three hundred thirty two", "one thousand three hundred thirty three", "one thousand three hundred thirty four",
  "one thousand three hundred thirty five", "one thousand three hundred thirty six", "one thousand three hundred thirty seven", "one thousand three hundred thirty eight", "one thousand three hundred thirty nine", "one thousand three hundred forty",
  "one thousand three hundred forty one", "one thousand three hundred forty two", "one thousand three hundred forty three", "one thousand three hundred forty four", "one thousand three hundred forty five", "one thousand three hundred forty six",
  "one thousand three hundred forty seven", "one thousand three hundred forty eight", "one thousand three hundred forty nine", "one thousand three hundred fifty", "one thousand three hundred fifty one", "one thousand three hundred fifty two",
  "one thousand three hundred fifty three", "one thousand three hundred fifty four", "one thousand three hundred fifty five", "one thousand three hundred fifty six", "one thousand three hundred fifty seven", "one thousand three hundred fifty eight",
  "one thousand three hundred fifty nine", "one thousand three hundred sixty", "one thousand three hundred sixty one", "one thousand three hundred sixty two", "one thousand three hundred sixty three", "one thousand three hundred sixty four",
  "one thousand three hundred sixty five", "one thousand three hundred sixty six", "one thousand three hundred sixty seven", "one thousand three hundred sixty eight", "one thousand three hundred sixty nine", "one thousand three hundred seventy",
  "one thousand three hundred seventy one", "one thousand three hundred seventy two", "one thousand three hundred seventy three", "one thousand three hundred seventy four", "one thousand three hundred seventy five", "one thousand three hundred seventy six",
  "one thousand three hundred seventy seven", "one thousand three hundred seventy eight", "one thousand three hundred seventy nine", "one thousand three hundred eighty", "one thousand three hundred eighty one", "one thousand three hundred eighty two",
  "one thousand three hundred eighty three", "one thousand three hundred eighty four", "one thousand three hundred eighty five", "one thousand three hundred eighty six", "one thousand three hundred eighty seven", "one thousand three hundred eighty eight",
  "one thousand three hundred eighty nine", "one thousand three hundred ninety", "one thousand three hundred ninety one", "one thousand three hundred ninety two", "one thousand three hundred ninety three", "one thousand three hundred ninety four",
  "one thousand three hundred ninety five", "one thousand three hundred ninety six", "one thousand three hundred ninety seven", "one thousand three hundred ninety eight", "one thousand three hundred ninety nine", "one thousand four hundred",
  "one thousand four hundred one", "one thousand four hundred two", "one thousand four hundred three", "one thousand four hundred four", "one thousand four hundred five", "one thousand four hundred six",
  "one thousand four hundred seven", "one thousand four hundred eight", "one thousand four hundred nine", "one thousand four hundred ten", "one thousand four hundred eleven", "one thousand four hundred twelve",
  "one thousand four hundred thirteen", "one thousand four hundred fourteen", "one thousand four hundred fifteen", "one thousand four hundred sixteen", "one thousand four hundred seventeen", "one thousand four hundred eighteen",
  "one thousand four hundred nineteen", "one thousand four hundred twenty", "one thousand four hundred twenty one", "one thousand four hundred twenty two", "one thousand four hundred twenty three", "one thousand four hundred twenty four",
  "one thousand four hundred twenty five", "one thousand four hundred twenty six", "one thousand four hundred twenty seven", "one thousand four hundred twenty eight", "one thousand four hundred twenty nine", "one thousand four hundred thirty",
  "one thousand four hundred thirty one", "one thousand four hundred thirty two", "one thousand four hundred thirty three", "one thousand four hundred thirty four", "one thousand four hundred thirty five", "one thousand four hundred thirty six",
  "one thousand four hundred thirty seven", "one thousand four hundred thirty eight", "one thousand four hundred thirty nine", "one thousand four hundred forty", "one thousand four hundred forty one", "one thousand four hundred forty two",
  "one thousand four hundred forty three", "one thousand four hundred forty four", "one thousand four hundred forty five", "one thousand four hundred forty six", "one thousand four hundred forty seven", "one thousand four hundred forty eight",
  "one thousand four hundred forty nine", "one thousand four hundred fifty", "one thousand four hundred fifty one", "one thousand four hundred fifty two", "one thousand four hundred fifty three", "one thousand four hundred fifty four",
  "one thousand four hundred fifty five", "one thousand four hundred fifty six", "one thousand four hundred fifty seven", "one thousand four hundred fifty eight", "one thousand four hundred fifty nine", "one thousand four hundred sixty",
  "one thousand four hundred sixty one", "one thousand four hundred sixty two", "one thousand four hundred sixty three", "one thousand four hundred sixty four", "one thousand four hundred sixty five", "one thousand four hundred sixty six",
  "one thousand four hundred sixty seven", "one thousand four hundred sixty eight", "one thousand four hundred sixty nine", "one thousand four hundred seventy", "one thousand four hundred seventy one", "one thousand four hundred seventy two",
  "one thousand four hundred seventy three", "one thousand four hundred seventy four", "one thousand four hundred seventy five", "one thousand four hundred seventy six", "one thousand four hundred seventy seven", "one thousand four hundred seventy eight",
  "one thousand four hundred seventy nine", "one thousand four hundred eighty", "one thousand four hundred eighty one", "one thousand four hundred eighty two", "one thousand four hundred eighty three", "one thousand four hundred eighty four",
  "one thousand four hundred eighty five", "one thousand four hundred eighty six", "one thousand four hundred eighty seven", "one thousand four hundred eighty eight", "one thousand four hundred eighty nine", "one thousand four hundred ninety",
  "one thousand four hundred ninety one", "one thousand four hundred ninety two", "one thousand four hundred ninety three", "one thousand four hundred ninety four", "one thousand four hundred ninety five", "one thousand four hundred ninety six",
  "one thousand four hundred ninety seven", "one thousand four hundred ninety eight", "one thousand four hundred ninety nine", "one thousand five hundred", "one thousand five hundred one", "one thousand five hundred two",
  "one thousand five hundred three", "one thousand five hundred four", "one thousand five hundred five", "one thousand five hundred six", "one thousand five hundred seven", "one thousand five hundred eight",
  "one thousand five hundred nine", "one thousand five hundred ten", "one thousand five hundred eleven", "one thousand five hundred twelve", "one thousand five hundred thirteen", "one thousand five hundred fourteen",
  "one thousand five hundred fifteen", "one thousand five hundred sixteen", "one thousand five hundred seventeen", "one thousand five hundred eighteen", "one thousand five hundred nineteen", "one thousand five hundred twenty",
  "one thousand five hundred twenty one", "one thousand five hundred twenty two", "one thousand five hundred twenty three", "one thousand five hundred twenty four", "one thousand five hundred twenty five", "one thousand five hundred twenty six",
  "one thousand five hundred twenty seven", "one thousand five hundred twenty eight", "one thousand five hundred twenty nine", "one thousand five hundred thirty", "one thousand five hundred thirty one", "one thousand five hundred thirty two",
  "one thousand five hundred thirty three", "one thousand five hundred thirty four", "one thousand five hundred thirty five", "one thousand five hundred thirty six", "one thousand five hundred thirty seven", "one thousand five hundred thirty eight",
  "one thousand five hundred thirty nine", "one thousand five hundred forty", "one thousand five hundred forty one", "one thousand five hundred forty two", "one thousand five hundred forty three", "one thousand five hundred forty four",
  "one thousand five hundred forty five", "one thousand five hundred forty six", "one thousand five hundred forty seven", "one thousand five hundred forty eight", "one thousand five hundred forty nine", "one thousand five hundred fifty",
  "one thousand five hundred fifty one", "one thousand five hundred fifty two", "one thousand five hundred fifty three", "one thousand five hundred fifty four", "one thousand five hundred fifty five", "one thousand five hundred fifty six",
  "one thousand five hundred fifty seven", "one thousand five hundred fifty eight", "one thousand five hundred fifty nine", "one thousand five hundred sixty", "one thousand five hundred sixty one", "one thousand five hundred sixty two",
  "one thousand five hundred sixty three", "one thousand five hundred sixty four", "one thousand five hundred sixty five", "one thousand five hundred sixty six", "one thousand five hundred sixty seven", "one thousand five hundred sixty eight",
  "one thousand five hundred sixty nine", "one thousand five hundred seventy", "one thousand five hundred seventy one", "one thousand five hundred seventy two", "one thousand five hundred seventy three", "one thousand five hundred seventy four",
  "one thousand five hundred seventy five", "one thousand five hundred seventy six", "one thousand five hundred seventy seven", "one thousand five hundred seventy eight", "one thousand five hundred seventy nine", "one thousand five hundred eighty",
  "one thousand five hundred eighty one", "one thousand five hundred eighty two", "one thousand five hundred eighty three", "one thousand five hundred eighty four", "one thousand five hundred eighty five", "one thousand five hundred eighty six",
  "one thousand five hundred eighty seven", "one thousand five hundred eighty eight", "one thousand five hundred eighty nine", "one thousand five hundred ninety", "one thousand five hundred ninety one", "one thousand five hundred ninety two",
  "one thousand five hundred ninety three", "one thousand five hundred ninety four", "one thousand five hundred ninety five", "one thousand five hundred ninety six", "one thousand five hundred ninety seven", "one thousand five hundred ninety eight",
  "one thousand five hundred ninety nine", "sixteen hundred",
  "one thousand sixteen hundred one", "one thousand sixteen hundred two", "one thousand sixteen hundred three", "one thousand sixteen hundred four", "one thousand sixteen hundred five", "one thousand sixteen hundred six",
  "one thousand sixteen hundred seven", "one thousand sixteen hundred eight", "one thousand sixteen hundred nine", "one thousand sixteen hundred ten", "one thousand sixteen hundred eleven", "one thousand sixteen hundred twelve",
  "one thousand sixteen hundred thirteen", "one thousand sixteen hundred fourteen", "one thousand sixteen hundred fifteen", "one thousand sixteen hundred sixteen", "one thousand sixteen hundred seventeen", "one thousand sixteen hundred eighteen",
  "one thousand sixteen hundred nineteen", "one thousand sixteen hundred twenty", "one thousand sixteen hundred twenty one", "one thousand sixteen hundred twenty two", "one thousand sixteen hundred twenty three", "one thousand sixteen hundred twenty four",
  "one thousand sixteen hundred twenty five", "one thousand sixteen hundred twenty six", "one thousand sixteen hundred twenty seven", "one thousand sixteen hundred twenty eight", "one thousand sixteen hundred twenty nine", "one thousand sixteen hundred thirty",
  "one thousand sixteen hundred thirty one", "one thousand sixteen hundred thirty two", "one thousand sixteen hundred thirty three", "one thousand sixteen hundred thirty four", "one thousand sixteen hundred thirty five", "one thousand sixteen hundred thirty six",
  "one thousand sixteen hundred thirty seven", "one thousand sixteen hundred thirty eight", "one thousand sixteen hundred thirty nine", "one thousand sixteen hundred forty", "one thousand sixteen hundred forty one", "one thousand sixteen hundred forty two",
  "one thousand sixteen hundred forty three", "one thousand sixteen hundred forty four", "one thousand sixteen hundred forty five", "one thousand sixteen hundred forty six", "one thousand sixteen hundred forty seven", "one thousand sixteen hundred forty eight",
  "one thousand sixteen hundred forty nine", "one thousand sixteen hundred fifty", "one thousand sixteen hundred fifty one", "one thousand sixteen hundred fifty two", "one thousand sixteen hundred fifty three", "one thousand sixteen hundred fifty four",
  "one thousand sixteen hundred fifty five", "one thousand sixteen hundred fifty six", "one thousand sixteen hundred fifty seven", "one thousand sixteen hundred fifty eight", "one thousand sixteen hundred fifty nine", "one thousand sixteen hundred sixty",
  "one thousand sixteen hundred sixty one", "one thousand sixteen hundred sixty two", "one thousand sixteen hundred sixty three", "one thousand sixteen hundred sixty four", "one thousand sixteen hundred sixty five", "one thousand sixteen hundred sixty six",
  "one thousand sixteen hundred sixty seven", "one thousand sixteen hundred sixty eight", "one thousand sixteen hundred sixty nine", "one thousand sixteen hundred seventy", "one thousand sixteen hundred seventy one", "one thousand sixteen hundred seventy two",
  "one thousand sixteen hundred seventy three", "one thousand sixteen hundred seventy four", "one thousand sixteen hundred seventy five", "one thousand sixteen hundred seventy six", "one thousand sixteen hundred seventy seven", "one thousand sixteen hundred seventy eight",
  "one thousand sixteen hundred seventy nine", "one thousand sixteen hundred eighty", "one thousand sixteen hundred eighty one", "one thousand sixteen hundred eighty two", "one thousand sixteen hundred eighty three", "one thousand sixteen hundred eighty four",
  "one thousand sixteen hundred eighty five", "one thousand sixteen hundred eighty six", "one thousand sixteen hundred eighty seven", "one thousand sixteen hundred eighty eight", "one thousand sixteen hundred eighty nine", "one thousand sixteen hundred ninety",
  "one thousand sixteen hundred ninety one", "one thousand sixteen hundred ninety two", "one thousand sixteen hundred ninety three", "one thousand sixteen hundred ninety four", "one thousand sixteen hundred ninety five", "one thousand sixteen hundred ninety six",
  "one thousand sixteen hundred ninety seven", "one thousand sixteen hundred ninety eight", "one thousand sixteen hundred ninety nine", "one thousand seventeen hundred", "one thousand seventeen hundred one", "one thousand seventeen hundred two",
  "one thousand seventeen hundred three", "one thousand seventeen hundred four", "one thousand seventeen hundred five", "one thousand seventeen hundred six", "one thousand seventeen hundred seven", "one thousand seventeen hundred eight",
  "one thousand seventeen hundred nine", "one thousand seventeen hundred ten", "one thousand seventeen hundred eleven", "one thousand seventeen hundred twelve", "one thousand seventeen hundred thirteen", "one thousand seventeen hundred fourteen",
  "one thousand seventeen hundred fifteen", "one thousand seventeen hundred sixteen", "one thousand seventeen hundred seventeen", "one thousand seventeen hundred eighteen", "one thousand seventeen hundred nineteen", "one thousand seventeen hundred twenty",
  "one thousand seventeen hundred twenty one", "one thousand seventeen hundred twenty two", "one thousand seventeen hundred twenty three", "one thousand seventeen hundred twenty four", "one thousand seventeen hundred twenty five", "one thousand seventeen hundred twenty six",
  "one thousand seventeen hundred twenty seven", "one thousand seventeen hundred twenty eight", "one thousand seventeen hundred twenty nine", "one thousand seventeen hundred thirty", "one thousand seventeen hundred thirty one", "one thousand seventeen hundred thirty two",
  "one thousand seventeen hundred thirty three", "one thousand seventeen hundred thirty four", "one thousand seventeen hundred thirty five", "one thousand seventeen hundred thirty six", "one thousand seventeen hundred thirty seven", "one thousand seventeen hundred thirty eight",
  "one thousand seventeen hundred thirty nine", "one thousand seventeen hundred forty", "one thousand seventeen hundred forty one", "one thousand seventeen hundred forty two", "one thousand seventeen hundred forty three", "one thousand seventeen hundred forty four",
  "one thousand seventeen hundred forty five", "one thousand seventeen hundred forty six", "one thousand seventeen hundred forty seven", "one thousand seventeen hundred forty eight", "one thousand seventeen hundred forty nine", "one thousand seventeen hundred fifty",
  "one thousand seventeen hundred fifty one", "one thousand seventeen hundred fifty two", "one thousand seventeen hundred fifty three", "one thousand seventeen hundred fifty four", "one thousand seventeen hundred fifty five", "one thousand seventeen hundred fifty six",
  "one thousand seventeen hundred fifty seven", "one thousand seventeen hundred fifty eight", "one thousand seventeen hundred fifty nine", "one thousand seventeen hundred sixty", "one thousand seventeen hundred sixty one", "one thousand seventeen hundred sixty two",
  "one thousand seventeen hundred sixty three", "one thousand seventeen hundred sixty four", "one thousand seventeen hundred sixty five", "one thousand seventeen hundred sixty six", "one thousand seventeen hundred sixty seven", "one thousand seventeen hundred sixty eight",
  "one thousand seventeen hundred sixty nine", "one thousand seventeen hundred seventy", "one thousand seventeen hundred seventy one", "one thousand seventeen hundred seventy two", "one thousand seventeen hundred seventy three", "one thousand seventeen hundred seventy four",
  "one thousand seventeen hundred seventy five", "one thousand seventeen hundred seventy six", "one thousand seventeen hundred seventy seven", "one thousand seventeen hundred seventy eight", "one thousand seventeen hundred seventy nine", "one thousand seventeen hundred eighty",
  "one thousand seventeen hundred eighty one", "one thousand seventeen hundred eighty two", "one thousand seventeen hundred eighty three", "one thousand seventeen hundred eighty four", "one thousand seventeen hundred eighty five", "one thousand seventeen hundred eighty six",
  "one thousand seventeen hundred eighty seven", "one thousand seventeen hundred eighty eight", "one thousand seventeen hundred eighty nine", "one thousand seventeen hundred ninety", "one thousand seventeen hundred ninety one", "one thousand seventeen hundred ninety two",
  "one thousand seventeen hundred ninety three", "one thousand seventeen hundred ninety four", "one thousand seventeen hundred ninety five", "one thousand seventeen hundred ninety six", "one thousand seventeen hundred ninety seven", "one thousand seventeen hundred ninety eight",
  "one thousand seventeen hundred ninety nine", "one thousand eighteen hundred", "one thousand eighteen hundred one", "one thousand eighteen hundred two", "one thousand eighteen hundred three", "one thousand eighteen hundred four",
  "one thousand eighteen hundred five", "one thousand eighteen hundred six", "one thousand eighteen hundred seven", "one thousand eighteen hundred eight", "one thousand eighteen hundred nine", "one thousand eighteen hundred ten",
  "one thousand eighteen hundred eleven", "one thousand eighteen hundred twelve", "one thousand eighteen hundred thirteen", "one thousand eighteen hundred fourteen", "one thousand eighteen hundred fifteen", "one thousand eighteen hundred sixteen",
  "one thousand eighteen hundred seventeen", "one thousand eighteen hundred eighteen", "one thousand eighteen hundred nineteen", "one thousand eighteen hundred twenty", "one thousand eighteen hundred twenty one", "one thousand eighteen hundred twenty two",
  "one thousand eighteen hundred twenty three", "one thousand eighteen hundred twenty four", "one thousand eighteen hundred twenty five", "one thousand eighteen hundred twenty six", "one thousand eighteen hundred twenty seven", "one thousand eighteen hundred twenty eight",
  "one thousand eighteen hundred twenty nine", "one thousand eighteen hundred thirty", "one thousand eighteen hundred thirty one", "one thousand eighteen hundred thirty two", "one thousand eighteen hundred thirty three", "one thousand eighteen hundred thirty four",
  "one thousand eighteen hundred thirty five", "one thousand eighteen hundred thirty six", "one thousand eighteen hundred thirty seven", "one thousand eighteen hundred thirty eight", "one thousand eighteen hundred thirty nine", "one thousand eighteen hundred forty",
  "one thousand eighteen hundred forty one", "one thousand eighteen hundred forty two", "one thousand eighteen hundred forty three", "one thousand eighteen hundred forty four", "one thousand eighteen hundred forty five", "one thousand eighteen hundred forty six",
  "one thousand eighteen hundred forty seven", "one thousand eighteen hundred forty eight", "one thousand eighteen hundred forty nine", "one thousand eighteen hundred fifty", "one thousand eighteen hundred fifty one", "one thousand eighteen hundred fifty two",
  "one thousand eighteen hundred fifty three", "one thousand eighteen hundred fifty four", "one thousand eighteen hundred fifty five", "one thousand eighteen hundred fifty six", "one thousand eighteen hundred fifty seven", "one thousand eighteen hundred fifty eight",
  "one thousand eighteen hundred fifty nine", "one thousand eighteen hundred sixty", "one thousand eighteen hundred sixty one", "one thousand eighteen hundred sixty two", "one thousand eighteen hundred sixty three", "one thousand eighteen hundred sixty four",
  "one thousand eighteen hundred sixty five", "one thousand eighteen hundred sixty six", "one thousand eighteen hundred sixty seven", "one thousand eighteen hundred sixty eight", "one thousand eighteen hundred sixty nine", "one thousand eighteen hundred seventy",
  "one thousand eighteen hundred seventy one", "one thousand eighteen hundred seventy two", "one thousand eighteen hundred seventy three", "one thousand eighteen hundred seventy four", "one thousand eighteen hundred seventy five", "one thousand eighteen hundred seventy six",
  "one thousand eighteen hundred seventy seven", "one thousand eighteen hundred seventy eight", "one thousand eighteen hundred seventy nine", "one thousand eighteen hundred eighty", "one thousand eighteen hundred eighty one", "one thousand eighteen hundred eighty two",
  "one thousand eighteen hundred eighty three", "one thousand eighteen hundred eighty four", "one thousand eighteen hundred eighty five", "one thousand eighteen hundred eighty six", "one thousand eighteen hundred eighty seven", "one thousand eighteen hundred eighty eight",
  "one thousand eighteen hundred eighty nine", "one thousand eighteen hundred ninety", "one thousand eighteen hundred ninety one", "one thousand eighteen hundred ninety two", "one thousand eighteen hundred ninety three", "one thousand eighteen hundred ninety four",
  "one thousand eighteen hundred ninety five", "one thousand eighteen hundred ninety six", "one thousand eighteen hundred ninety seven", "one thousand eighteen hundred ninety eight", "one thousand eighteen hundred ninety nine", "one thousand nineteen hundred",
  "one thousand nineteen hundred one", "one thousand nineteen hundred two", "one thousand nineteen hundred three", "one thousand nineteen hundred four", "one thousand nineteen hundred five", "one thousand nineteen hundred six",
  "one thousand nineteen hundred seven", "one thousand nineteen hundred eight", "one thousand nineteen hundred nine", "one thousand nineteen hundred ten", "one thousand nineteen hundred eleven", "one thousand nineteen hundred twelve",
  "one thousand nineteen hundred thirteen", "one thousand nineteen hundred fourteen", "one thousand nineteen hundred fifteen", "one thousand nineteen hundred sixteen", "one thousand nineteen hundred seventeen", "one thousand nineteen hundred eighteen",
  "one thousand nineteen hundred nineteen", "one thousand nineteen hundred twenty", "one thousand nineteen hundred twenty one", "one thousand nineteen hundred twenty two", "one thousand nineteen hundred twenty three", "one thousand nineteen hundred twenty four",
  "one thousand nineteen hundred twenty five", "one thousand nineteen hundred twenty six", "one thousand nineteen hundred twenty seven", "one thousand nineteen hundred twenty eight", "one thousand nineteen hundred twenty nine", "one thousand nineteen hundred thirty",
  "one thousand nineteen hundred thirty one", "one thousand nineteen hundred thirty two", "one thousand nineteen hundred thirty three", "one thousand nineteen hundred thirty four", "one thousand nineteen hundred thirty five", "one thousand nineteen hundred thirty six",
  "one thousand nineteen hundred thirty seven", "one thousand nineteen hundred thirty eight", "one thousand nineteen hundred thirty nine", "one thousand nineteen hundred forty", "one thousand nineteen hundred forty one", "one thousand nineteen hundred forty two",
  "one thousand nineteen hundred forty three", "one thousand nineteen hundred forty four", "one thousand nineteen hundred forty five", "one thousand nineteen hundred forty six", "one thousand nineteen hundred forty seven", "one thousand nineteen hundred forty eight",
  "one thousand nineteen hundred forty nine", "one thousand nineteen hundred fifty", "one thousand nineteen hundred fifty one", "one thousand nineteen hundred fifty two", "one thousand nineteen hundred fifty three", "one thousand nineteen hundred fifty four",
  "one thousand nineteen hundred fifty five", "one thousand nineteen hundred fifty six", "one thousand nineteen hundred fifty seven", "one thousand nineteen hundred fifty eight", "one thousand nineteen hundred fifty nine", "one thousand nineteen hundred sixty",
  "one thousand nineteen hundred sixty one", "one thousand nineteen hundred sixty two", "one thousand nineteen hundred sixty three", "one thousand nineteen hundred sixty four", "one thousand nineteen hundred sixty five", "one thousand nineteen hundred sixty six",
  "one thousand nineteen hundred sixty seven", "one thousand nineteen hundred sixty eight", "one thousand nineteen hundred sixty nine", "one thousand nineteen hundred seventy", "one thousand nineteen hundred seventy one", "one thousand nineteen hundred seventy two",
  "one thousand nineteen hundred seventy three", "one thousand nineteen hundred seventy four", "one thousand nineteen hundred seventy five", "one thousand nineteen hundred seventy six", "one thousand nineteen hundred seventy seven", "one thousand nineteen hundred seventy eight",
  "one thousand nineteen hundred seventy nine", "one thousand nineteen hundred eighty", "one thousand nineteen hundred eighty one", "one thousand nineteen hundred eighty two", "one thousand nineteen hundred eighty three", "one thousand nineteen hundred eighty four",
  "one thousand nineteen hundred eighty five", "one thousand nineteen hundred eighty six", "one thousand nineteen hundred eighty seven", "one thousand nineteen hundred eighty eight", "one thousand nineteen hundred eighty nine", "one thousand nineteen hundred ninety",
  "one thousand nineteen hundred ninety one", "one thousand nineteen hundred ninety two", "one thousand nineteen hundred ninety three", "one thousand nineteen hundred ninety four", "one thousand nineteen hundred ninety five", "one thousand nineteen hundred ninety six",
  "one thousand nineteen hundred ninety seven", "one thousand nineteen hundred ninety eight", "one thousand nineteen hundred ninety nine", "two thousand", "two thousand one", "two thousand two",
  "two thousand three", "two thousand four", "two thousand five", "two thousand six", "two thousand seven", "two thousand eight",
  "two thousand nine", "two thousand ten", "two thousand eleven", "two thousand twelve", "two thousand thirteen", "two thousand fourteen",
  "two thousand fifteen", "two thousand sixteen", "two thousand seventeen", "two thousand eighteen", "two thousand nineteen", "two thousand twenty",
  "two thousand twenty one", "two thousand twenty two", "two thousand twenty three", "two thousand twenty four", "two thousand twenty five", "two thousand twenty six",
  "two thousand twenty seven", "two thousand twenty eight", "two thousand twenty nine", "two thousand thirty", "two thousand thirty one", "two thousand thirty two",
  "two thousand thirty three", "two thousand thirty four", "two thousand thirty five", "two thousand thirty six", "two thousand thirty seven", "two thousand thirty eight",
  "two thousand thirty nine", "two thousand forty", "two thousand forty one", "two thousand forty two", "two thousand forty three", "two thousand forty four",
  "two thousand forty five", "two thousand forty six", "two thousand forty seven", "two thousand forty eight", "two thousand forty nine", "two thousand fifty",
  "two thousand fifty one", "two thousand fifty two", "two thousand fifty three", "two thousand fifty four", "two thousand fifty five", "two thousand fifty six",
  "two thousand fifty seven", "two thousand fifty eight", "two thousand fifty nine", "two thousand sixty", "two thousand sixty one", "two thousand sixty two",
  "two thousand sixty three", "two thousand sixty four", "two thousand sixty five", "two thousand sixty six", "two thousand sixty seven", "two thousand sixty eight",
  "two thousand sixty nine", "two thousand seventy", "two thousand seventy one", "two thousand seventy two", "two thousand seventy three", "two thousand seventy four",
  "two thousand seventy five", "two thousand seventy six", "two thousand seventy seven", "two thousand seventy eight", "two thousand seventy nine", "two thousand eighty",
  "two thousand eighty one", "two thousand eighty two", "two thousand eighty three", "two thousand eighty four", "two thousand eighty five", "two thousand eighty six",
  "two thousand eighty seven", "two thousand eighty eight", "two thousand eighty nine", "two thousand ninety", "two thousand ninety one", "two thousand ninety two",
  "two thousand ninety three", "two thousand ninety four", "two thousand ninety five", "two thousand ninety six", "two thousand ninety seven", "two thousand ninety eight",
  "two thousand ninety nine", "twenty-one hundred",
  "two thousand one hundred one", "two thousand one hundred two", "two thousand one hundred three", "two thousand one hundred four", "two thousand one hundred five", "two thousand one hundred six",
  "two thousand one hundred seven", "two thousand one hundred eight", "two thousand one hundred nine", "two thousand one hundred ten", "two thousand one hundred eleven", "two thousand one hundred twelve",
  "two thousand one hundred thirteen", "two thousand one hundred fourteen", "two thousand one hundred fifteen", "two thousand one hundred sixteen", "two thousand one hundred seventeen", "two thousand one hundred eighteen",
  "two thousand one hundred nineteen", "two thousand one hundred twenty", "two thousand one hundred twenty one", "two thousand one hundred twenty two", "two thousand one hundred twenty three", "two thousand one hundred twenty four",
  "two thousand one hundred twenty five", "two thousand one hundred twenty six", "two thousand one hundred twenty seven", "two thousand one hundred twenty eight", "two thousand one hundred twenty nine", "two thousand one hundred thirty",
  "two thousand one hundred thirty one", "two thousand one hundred thirty two", "two thousand one hundred thirty three", "two thousand one hundred thirty four", "two thousand one hundred thirty five", "two thousand one hundred thirty six",
  "two thousand one hundred thirty seven", "two thousand one hundred thirty eight", "two thousand one hundred thirty nine", "two thousand one hundred forty", "two thousand one hundred forty one", "two thousand one hundred forty two",
  "two thousand one hundred forty three", "two thousand one hundred forty four", "two thousand one hundred forty five", "two thousand one hundred forty six", "two thousand one hundred forty seven", "two thousand one hundred forty eight",
  "two thousand one hundred forty nine", "two thousand one hundred fifty", "two thousand one hundred fifty one", "two thousand one hundred fifty two", "two thousand one hundred fifty three", "two thousand one hundred fifty four",
  "two thousand one hundred fifty five", "two thousand one hundred fifty six", "two thousand one hundred fifty seven", "two thousand one hundred fifty eight", "two thousand one hundred fifty nine", "two thousand one hundred sixty",
  "two thousand one hundred sixty one", "two thousand one hundred sixty two", "two thousand one hundred sixty three", "two thousand one hundred sixty four", "two thousand one hundred sixty five", "two thousand one hundred sixty six",
  "two thousand one hundred sixty seven", "two thousand one hundred sixty eight", "two thousand one hundred sixty nine", "two thousand one hundred seventy", "two thousand one hundred seventy one", "two thousand one hundred seventy two",
  "two thousand one hundred seventy three", "two thousand one hundred seventy four", "two thousand one hundred seventy five", "two thousand one hundred seventy six", "two thousand one hundred seventy seven", "two thousand one hundred seventy eight",
  "two thousand one hundred seventy nine", "two thousand one hundred eighty", "two thousand one hundred eighty one", "two thousand one hundred eighty two", "two thousand one hundred eighty three", "two thousand one hundred eighty four",
  "two thousand one hundred eighty five", "two thousand one hundred eighty six", "two thousand one hundred eighty seven", "two thousand one hundred eighty eight", "two thousand one hundred eighty nine", "two thousand one hundred ninety",
  "two thousand one hundred ninety one", "two thousand one hundred ninety two", "two thousand one hundred ninety three", "two thousand one hundred ninety four", "two thousand one hundred ninety five", "two thousand one hundred ninety six",
  "two thousand one hundred ninety seven", "two thousand one hundred ninety eight", "two thousand one hundred ninety nine", "two thousand two hundred", "two thousand two hundred one", "two thousand two hundred two",
  "two thousand two hundred three", "two thousand two hundred four", "two thousand two hundred five", "two thousand two hundred six", "two thousand two hundred seven", "two thousand two hundred eight",
  "two thousand two hundred nine", "two thousand two hundred ten", "two thousand two hundred eleven", "two thousand two hundred twelve", "two thousand two hundred thirteen", "two thousand two hundred fourteen",
  "two thousand two hundred fifteen", "two thousand two hundred sixteen", "two thousand two hundred seventeen", "two thousand two hundred eighteen", "two thousand two hundred nineteen", "two thousand two hundred twenty",
  "two thousand two hundred twenty one", "two thousand two hundred twenty two", "two thousand two hundred twenty three", "two thousand two hundred twenty four", "two thousand two hundred twenty five", "two thousand two hundred twenty six",
  "two thousand two hundred twenty seven", "two thousand two hundred twenty eight", "two thousand two hundred twenty nine", "two thousand two hundred thirty", "two thousand two hundred thirty one", "two thousand two hundred thirty two",
  "two thousand two hundred thirty three", "two thousand two hundred thirty four", "two thousand two hundred thirty five", "two thousand two hundred thirty six", "two thousand two hundred thirty seven", "two thousand two hundred thirty eight",
  "two thousand two hundred thirty nine", "two thousand two hundred forty", "two thousand two hundred forty one", "two thousand two hundred forty two", "two thousand two hundred forty three", "two thousand two hundred forty four",
  "two thousand two hundred forty five", "two thousand two hundred forty six", "two thousand two hundred forty seven", "two thousand two hundred forty eight", "two thousand two hundred forty nine", "two thousand two hundred fifty",
  "two thousand two hundred fifty one", "two thousand two hundred fifty two", "two thousand two hundred fifty three", "two thousand two hundred fifty four", "two thousand two hundred fifty five", "two thousand two hundred fifty six",
  "two thousand two hundred fifty seven", "two thousand two hundred fifty eight", "two thousand two hundred fifty nine", "two thousand two hundred sixty", "two thousand two hundred sixty one", "two thousand two hundred sixty two",
  "two thousand two hundred sixty three", "two thousand two hundred sixty four", "two thousand two hundred sixty five", "two thousand two hundred sixty six", "two thousand two hundred sixty seven", "two thousand two hundred sixty eight",
  "two thousand two hundred sixty nine", "two thousand two hundred seventy", "two thousand two hundred seventy one", "two thousand two hundred seventy two", "two thousand two hundred seventy three", "two thousand two hundred seventy four",
  "two thousand two hundred seventy five", "two thousand two hundred seventy six", "two thousand two hundred seventy seven", "two thousand two hundred seventy eight", "two thousand two hundred seventy nine", "two thousand two hundred eighty",
  "two thousand two hundred eighty one", "two thousand two hundred eighty two", "two thousand two hundred eighty three", "two thousand two hundred eighty four", "two thousand two hundred eighty five", "two thousand two hundred eighty six",
  "two thousand two hundred eighty seven", "two thousand two hundred eighty eight", "two thousand two hundred eighty nine", "two thousand two hundred ninety", "two thousand two hundred ninety one", "two thousand two hundred ninety two",
  "two thousand two hundred ninety three", "two thousand two hundred ninety four", "two thousand two hundred ninety five", "two thousand two hundred ninety six", "two thousand two hundred ninety seven", "two thousand two hundred ninety eight",
  "two thousand two hundred ninety nine", "two thousand three hundred", "two thousand three hundred one", "two thousand three hundred two", "two thousand three hundred three", "two thousand three hundred four",
  "two thousand three hundred five", "two thousand three hundred six", "two thousand three hundred seven", "two thousand three hundred eight", "two thousand three hundred nine", "two thousand three hundred ten",
  "two thousand three hundred eleven", "two thousand three hundred twelve", "two thousand three hundred thirteen", "two thousand three hundred fourteen", "two thousand three hundred fifteen", "two thousand three hundred sixteen",
  "two thousand three hundred seventeen", "two thousand three hundred eighteen", "two thousand three hundred nineteen", "two thousand three hundred twenty", "two thousand three hundred twenty one", "two thousand three hundred twenty two",
  "two thousand three hundred twenty three", "two thousand three hundred twenty four", "two thousand three hundred twenty five", "two thousand three hundred twenty six", "two thousand three hundred twenty seven", "two thousand three hundred twenty eight",
  "two thousand three hundred twenty nine", "two thousand three hundred thirty", "two thousand three hundred thirty one", "two thousand three hundred thirty two", "two thousand three hundred thirty three", "two thousand three hundred thirty four",
  "two thousand three hundred thirty five", "two thousand three hundred thirty six", "two thousand three hundred thirty seven", "two thousand three hundred thirty eight", "two thousand three hundred thirty nine", "two thousand three hundred forty",
  "two thousand three hundred forty one", "two thousand three hundred forty two", "two thousand three hundred forty three", "two thousand three hundred forty four", "two thousand three hundred forty five", "two thousand three hundred forty six",
  "two thousand three hundred forty seven", "two thousand three hundred forty eight", "two thousand three hundred forty nine", "two thousand three hundred fifty", "two thousand three hundred fifty one", "two thousand three hundred fifty two",
  "two thousand three hundred fifty three", "two thousand three hundred fifty four", "two thousand three hundred fifty five", "two thousand three hundred fifty six", "two thousand three hundred fifty seven", "two thousand three hundred fifty eight",
  "two thousand three hundred fifty nine", "two thousand three hundred sixty", "two thousand three hundred sixty one", "two thousand three hundred sixty two", "two thousand three hundred sixty three", "two thousand three hundred sixty four",
  "two thousand three hundred sixty five", "two thousand three hundred sixty six", "two thousand three hundred sixty seven", "two thousand three hundred sixty eight", "two thousand three hundred sixty nine", "two thousand three hundred seventy",
  "two thousand three hundred seventy one", "two thousand three hundred seventy two", "two thousand three hundred seventy three", "two thousand three hundred seventy four", "two thousand three hundred seventy five", "two thousand three hundred seventy six",
  "two thousand three hundred seventy seven", "two thousand three hundred seventy eight", "two thousand three hundred seventy nine", "two thousand three hundred eighty", "two thousand three hundred eighty one", "two thousand three hundred eighty two",
  "two thousand three hundred eighty three", "two thousand three hundred eighty four", "two thousand three hundred eighty five", "two thousand three hundred eighty six", "two thousand three hundred eighty seven", "two thousand three hundred eighty eight",
  "two thousand three hundred eighty nine", "two thousand three hundred ninety", "two thousand three hundred ninety one", "two thousand three hundred ninety two", "two thousand three hundred ninety three", "two thousand three hundred ninety four",
  "two thousand three hundred ninety five", "two thousand three hundred ninety six", "two thousand three hundred ninety seven", "two thousand three hundred ninety eight", "two thousand three hundred ninety nine", "two thousand four hundred",
  "two thousand four hundred one", "two thousand four hundred two", "two thousand four hundred three", "two thousand four hundred four", "two thousand four hundred five", "two thousand four hundred six",
  "two thousand four hundred seven", "two thousand four hundred eight", "two thousand four hundred nine", "two thousand four hundred ten", "two thousand four hundred eleven", "two thousand four hundred twelve",
  "two thousand four hundred thirteen", "two thousand four hundred fourteen", "two thousand four hundred fifteen", "two thousand four hundred sixteen", "two thousand four hundred seventeen", "two thousand four hundred eighteen",
  "two thousand four hundred nineteen", "two thousand four hundred twenty", "two thousand four hundred twenty one", "two thousand four hundred twenty two", "two thousand four hundred twenty three", "two thousand four hundred twenty four",
  "two thousand four hundred twenty five", "two thousand four hundred twenty six", "two thousand four hundred twenty seven", "two thousand four hundred twenty eight", "two thousand four hundred twenty nine", "two thousand four hundred thirty",
  "two thousand four hundred thirty one", "two thousand four hundred thirty two", "two thousand four hundred thirty three", "two thousand four hundred thirty four", "two thousand four hundred thirty five", "two thousand four hundred thirty six",
  "two thousand four hundred thirty seven", "two thousand four hundred thirty eight", "two thousand four hundred thirty nine", "two thousand four hundred forty", "two thousand four hundred forty one", "two thousand four hundred forty two",
  "two thousand four hundred forty three", "two thousand four hundred forty four", "two thousand four hundred forty five", "two thousand four hundred forty six", "two thousand four hundred forty seven", "two thousand four hundred forty eight",
  "two thousand four hundred forty nine", "two thousand four hundred fifty", "two thousand four hundred fifty one", "two thousand four hundred fifty two", "two thousand four hundred fifty three", "two thousand four hundred fifty four",
  "two thousand four hundred fifty five", "two thousand four hundred fifty six", "two thousand four hundred fifty seven", "two thousand four hundred fifty eight", "two thousand four hundred fifty nine", "two thousand four hundred sixty",
  "two thousand four hundred sixty one", "two thousand four hundred sixty two", "two thousand four hundred sixty three", "two thousand four hundred sixty four", "two thousand four hundred sixty five", "two thousand four hundred sixty six",
  "two thousand four hundred sixty seven", "two thousand four hundred sixty eight", "two thousand four hundred sixty nine", "two thousand four hundred seventy", "two thousand four hundred seventy one", "two thousand four hundred seventy two",
  "two thousand four hundred seventy three", "two thousand four hundred seventy four", "two thousand four hundred seventy five", "two thousand four hundred seventy six", "two thousand four hundred seventy seven", "two thousand four hundred seventy eight",
  "two thousand four hundred seventy nine", "two thousand four hundred eighty", "two thousand four hundred eighty one", "two thousand four hundred eighty two", "two thousand four hundred eighty three", "two thousand four hundred eighty four",
  "two thousand four hundred eighty five", "two thousand four hundred eighty six", "two thousand four hundred eighty seven", "two thousand four hundred eighty eight", "two thousand four hundred eighty nine", "two thousand four hundred ninety",
  "two thousand four hundred ninety one", "two thousand four hundred ninety two", "two thousand four hundred ninety three", "two thousand four hundred ninety four", "two thousand four hundred ninety five", "two thousand four hundred ninety six",
  "two thousand four hundred ninety seven", "two thousand four hundred ninety eight", "two thousand four hundred ninety nine", "two thousand five hundred", "two thousand five hundred one", "two thousand five hundred two",
  "two thousand five hundred three", "two thousand five hundred four", "two thousand five hundred five", "two thousand five hundred six", "two thousand five hundred seven", "two thousand five hundred eight",
  "two thousand five hundred nine", "two thousand five hundred ten", "two thousand five hundred eleven", "two thousand five hundred twelve", "two thousand five hundred thirteen", "two thousand five hundred fourteen",
  "two thousand five hundred fifteen", "two thousand five hundred sixteen", "two thousand five hundred seventeen", "two thousand five hundred eighteen", "two thousand five hundred nineteen", "two thousand five hundred twenty",
  "two thousand five hundred twenty one", "two thousand five hundred twenty two", "two thousand five hundred twenty three", "two thousand five hundred twenty four", "two thousand five hundred twenty five", "two thousand five hundred twenty six",
  "two thousand five hundred twenty seven", "two thousand five hundred twenty eight", "two thousand five hundred twenty nine", "two thousand five hundred thirty", "two thousand five hundred thirty one", "two thousand five hundred thirty two",
  "two thousand five hundred thirty three", "two thousand five hundred thirty four", "two thousand five hundred thirty five", "two thousand five hundred thirty six", "two thousand five hundred thirty seven", "two thousand five hundred thirty eight",
  "two thousand five hundred thirty nine", "two thousand five hundred forty", "two thousand five hundred forty one", "two thousand five hundred forty two", "two thousand five hundred forty three", "two thousand five hundred forty four",
  "two thousand five hundred forty five", "two thousand five hundred forty six", "two thousand five hundred forty seven", "two thousand five hundred forty eight", "two thousand five hundred forty nine", "two thousand five hundred fifty",
  "two thousand five hundred fifty one", "two thousand five hundred fifty two", "two thousand five hundred fifty three", "two thousand five hundred fifty four", "two thousand five hundred fifty five", "two thousand five hundred fifty six",
  "two thousand five hundred fifty seven", "two thousand five hundred fifty eight", "two thousand five hundred fifty nine", "two thousand five hundred sixty", "two thousand five hundred sixty one", "two thousand five hundred sixty two",
  "two thousand five hundred sixty three", "two thousand five hundred sixty four", "two thousand five hundred sixty five", "two thousand five hundred sixty six", "two thousand five hundred sixty seven", "two thousand five hundred sixty eight",
  "two thousand five hundred sixty nine", "two thousand five hundred seventy", "two thousand five hundred seventy one", "two thousand five hundred seventy two", "two thousand five hundred seventy three", "two thousand five hundred seventy four",
  "two thousand five hundred seventy five", "two thousand five hundred seventy six", "two thousand five hundred seventy seven", "two thousand five hundred seventy eight", "two thousand five hundred seventy nine", "two thousand five hundred eighty",
  "two thousand five hundred eighty one", "two thousand five hundred eighty two", "two thousand five hundred eighty three", "two thousand five hundred eighty four", "two thousand five hundred eighty five", "two thousand five hundred eighty six",
  "two thousand five hundred eighty seven", "two thousand five hundred eighty eight", "two thousand five hundred eighty nine", "two thousand five hundred ninety", "two thousand five hundred ninety one", "two thousand five hundred ninety two",
  "two thousand five hundred ninety three", "two thousand five hundred ninety four", "two thousand five hundred ninety five", "two thousand five hundred ninety six", "two thousand five hundred ninety seven", "two thousand five hundred ninety eight",
  "two thousand five hundred ninety nine", "two thousand six hundred", "two thousand six hundred one", "two thousand six hundred two", "two thousand six hundred three", "two thousand six hundred four",
  "two thousand six hundred five", "two thousand six hundred six", "two thousand six hundred seven", "two thousand six hundred eight", "two thousand six hundred nine", "two thousand six hundred ten",
  "two thousand six hundred eleven", "two thousand six hundred twelve", "two thousand six hundred thirteen", "two thousand six hundred fourteen", "two thousand six hundred fifteen", "two thousand six hundred sixteen",
  "two thousand six hundred seventeen", "two thousand six hundred eighteen", "two thousand six hundred nineteen", "two thousand six hundred twenty", "two thousand six hundred twenty one", "two thousand six hundred twenty two",
  "two thousand six hundred twenty three", "two thousand six hundred twenty four", "two thousand six hundred twenty five", "two thousand six hundred twenty six", "two thousand six hundred twenty seven", "two thousand six hundred twenty eight",
  "two thousand six hundred twenty nine", "two thousand six hundred thirty", "two thousand six hundred thirty one", "two thousand six hundred thirty two", "two thousand six hundred thirty three", "two thousand six hundred thirty four",
  "two thousand six hundred thirty five", "two thousand six hundred thirty six", "two thousand six hundred thirty seven", "two thousand six hundred thirty eight", "two thousand six hundred thirty nine", "two thousand six hundred forty",
  "two thousand six hundred forty one", "two thousand six hundred forty two", "two thousand six hundred forty three", "two thousand six hundred forty four", "two thousand six hundred forty five", "two thousand six hundred forty six",
  "two thousand six hundred forty seven", "two thousand six hundred forty eight", "two thousand six hundred forty nine", "two thousand six hundred fifty", "two thousand six hundred fifty one", "two thousand six hundred fifty two",
  "two thousand six hundred fifty three", "two thousand six hundred fifty four", "two thousand six hundred fifty five", "two thousand six hundred fifty six", "two thousand six hundred fifty seven", "two thousand six hundred fifty eight",
  "two thousand six hundred fifty nine", "two thousand six hundred sixty", "two thousand six hundred sixty one", "two thousand six hundred sixty two", "two thousand six hundred sixty three", "two thousand six hundred sixty four",
  "two thousand six hundred sixty five", "two thousand six hundred sixty six", "two thousand six hundred sixty seven", "two thousand six hundred sixty eight", "two thousand six hundred sixty nine", "two thousand six hundred seventy",
  "two thousand six hundred seventy one", "two thousand six hundred seventy two", "two thousand six hundred seventy three", "two thousand six hundred seventy four", "two thousand six hundred seventy five", "two thousand six hundred seventy six",
  "two thousand six hundred seventy seven", "two thousand six hundred seventy eight", "two thousand six hundred seventy nine", "two thousand six hundred eighty", "two thousand six hundred eighty one", "two thousand six hundred eighty two",
  "two thousand six hundred eighty three", "two thousand six hundred eighty four", "two thousand six hundred eighty five", "two thousand six hundred eighty six", "two thousand six hundred eighty seven", "two thousand six hundred eighty eight",
  "two thousand six hundred eighty nine", "two thousand six hundred ninety", "two thousand six hundred ninety one", "two thousand six hundred ninety two", "two thousand six hundred ninety three", "two thousand six hundred ninety four",
  "two thousand six hundred ninety five", "two thousand six hundred ninety six", "two thousand six hundred ninety seven", "two thousand six hundred ninety eight", "two thousand six hundred ninety nine", "two thousand seven hundred",
  "two thousand seven hundred one", "two thousand seven hundred two", "two thousand seven hundred three", "two thousand seven hundred four", "two thousand seven hundred five", "two thousand seven hundred six",
  "two thousand seven hundred seven", "two thousand seven hundred eight", "two thousand seven hundred nine", "two thousand seven hundred ten", "two thousand seven hundred eleven", "two thousand seven hundred twelve",
  "two thousand seven hundred thirteen", "two thousand seven hundred fourteen", "two thousand seven hundred fifteen", "two thousand seven hundred sixteen", "two thousand seven hundred seventeen", "two thousand seven hundred eighteen",
  "two thousand seven hundred nineteen", "two thousand seven hundred twenty", "two thousand seven hundred twenty one", "two thousand seven hundred twenty two", "two thousand seven hundred twenty three", "two thousand seven hundred twenty four",
  "two thousand seven hundred twenty five", "two thousand seven hundred twenty six", "two thousand seven hundred twenty seven", "two thousand seven hundred twenty eight", "two thousand seven hundred twenty nine", "two thousand seven hundred thirty",
  "two thousand seven hundred thirty one", "two thousand seven hundred thirty two", "two thousand seven hundred thirty three", "two thousand seven hundred thirty four", "two thousand seven hundred thirty five", "two thousand seven hundred thirty six",
  "two thousand seven hundred thirty seven", "two thousand seven hundred thirty eight", "two thousand seven hundred thirty nine", "two thousand seven hundred forty", "two thousand seven hundred forty one", "two thousand seven hundred forty two",
  "two thousand seven hundred forty three", "two thousand seven hundred forty four", "two thousand seven hundred forty five", "two thousand seven hundred forty six", "two thousand seven hundred forty seven", "two thousand seven hundred forty eight",
  "two thousand seven hundred forty nine", "two thousand seven hundred fifty", "two thousand seven hundred fifty one", "two thousand seven hundred fifty two", "two thousand seven hundred fifty three", "two thousand seven hundred fifty four",
  "two thousand seven hundred fifty five", "two thousand seven hundred fifty six", "two thousand seven hundred fifty seven", "two thousand seven hundred fifty eight", "two thousand seven hundred fifty nine", "two thousand seven hundred sixty",
  "two thousand seven hundred sixty one", "two thousand seven hundred sixty two", "two thousand seven hundred sixty three", "two thousand seven hundred sixty four", "two thousand seven hundred sixty five", "two thousand seven hundred sixty six",
  "two thousand seven hundred sixty seven", "two thousand seven hundred sixty eight", "two thousand seven hundred sixty nine", "two thousand seven hundred seventy", "two thousand seven hundred seventy one", "two thousand seven hundred seventy two",
  "two thousand seven hundred seventy three", "two thousand seven hundred seventy four", "two thousand seven hundred seventy five", "two thousand seven hundred seventy six", "two thousand seven hundred seventy seven", "two thousand seven hundred seventy eight",
  "two thousand seven hundred seventy nine", "two thousand seven hundred eighty", "two thousand seven hundred eighty one", "two thousand seven hundred eighty two", "two thousand seven hundred eighty three", "two thousand seven hundred eighty four",
  "two thousand seven hundred eighty five", "two thousand seven hundred eighty six", "two thousand seven hundred eighty seven", "two thousand seven hundred eighty eight", "two thousand seven hundred eighty nine", "two thousand seven hundred ninety",
  "two thousand seven hundred ninety one", "two thousand seven hundred ninety two", "two thousand seven hundred ninety three", "two thousand seven hundred ninety four", "two thousand seven hundred ninety five", "two thousand seven hundred ninety six",
  "two thousand seven hundred ninety seven", "two thousand seven hundred ninety eight", "two thousand seven hundred ninety nine", "two thousand eight hundred", "two thousand eight hundred one", "two thousand eight hundred two",
  "two thousand eight hundred three", "two thousand eight hundred four", "two thousand eight hundred five", "two thousand eight hundred six", "two thousand eight hundred seven", "two thousand eight hundred eight",
  "two thousand eight hundred nine", "two thousand eight hundred ten", "two thousand eight hundred eleven", "two thousand eight hundred twelve", "two thousand eight hundred thirteen", "two thousand eight hundred fourteen",
  "two thousand eight hundred fifteen", "two thousand eight hundred sixteen", "two thousand eight hundred seventeen", "two thousand eight hundred eighteen", "two thousand eight hundred nineteen", "two thousand eight hundred twenty",
  "two thousand eight hundred twenty one", "two thousand eight hundred twenty two", "two thousand eight hundred twenty three", "two thousand eight hundred twenty four", "two thousand eight hundred twenty five", "two thousand eight hundred twenty six",
  "two thousand eight hundred twenty seven", "two thousand eight hundred twenty eight", "two thousand eight hundred twenty nine", "two thousand eight hundred thirty", "two thousand eight hundred thirty one", "two thousand eight hundred thirty two",
  "two thousand eight hundred thirty three", "two thousand eight hundred thirty four", "two thousand eight hundred thirty five", "two thousand eight hundred thirty six", "two thousand eight hundred thirty seven", "two thousand eight hundred thirty eight",
  "two thousand eight hundred thirty nine", "two thousand eight hundred forty", "two thousand eight hundred forty one", "two thousand eight hundred forty two", "two thousand eight hundred forty three", "two thousand eight hundred forty four",
  "two thousand eight hundred forty five", "two thousand eight hundred forty six", "two thousand eight hundred forty seven", "two thousand eight hundred forty eight", "two thousand eight hundred forty nine", "two thousand eight hundred fifty",
  "two thousand eight hundred fifty one", "two thousand eight hundred fifty two", "two thousand eight hundred fifty three", "two thousand eight hundred fifty four", "two thousand eight hundred fifty five", "two thousand eight hundred fifty six",
  "two thousand eight hundred fifty seven", "two thousand eight hundred fifty eight", "two thousand eight hundred fifty nine", "two thousand eight hundred sixty", "two thousand eight hundred sixty one", "two thousand eight hundred sixty two",
  "two thousand eight hundred sixty three", "two thousand eight hundred sixty four", "two thousand eight hundred sixty five", "two thousand eight hundred sixty six", "two thousand eight hundred sixty seven", "two thousand eight hundred sixty eight",
  "two thousand eight hundred sixty nine", "two thousand eight hundred seventy", "two thousand eight hundred seventy one", "two thousand eight hundred seventy two", "two thousand eight hundred seventy three", "two thousand eight hundred seventy four",
  "two thousand eight hundred seventy five", "two thousand eight hundred seventy six", "two thousand eight hundred seventy seven", "two thousand eight hundred seventy eight", "two thousand eight hundred seventy nine", "two thousand eight hundred eighty",
  "two thousand eight hundred eighty one", "two thousand eight hundred eighty two", "two thousand eight hundred eighty three", "two thousand eight hundred eighty four", "two thousand eight hundred eighty five", "two thousand eight hundred eighty six",
  "two thousand eight hundred eighty seven", "two thousand eight hundred eighty eight", "two thousand eight hundred eighty nine", "two thousand eight hundred ninety", "two thousand eight hundred ninety one", "two thousand eight hundred ninety two",
  "two thousand eight hundred ninety three", "two thousand eight hundred ninety four", "two thousand eight hundred ninety five", "two thousand eight hundred ninety six", "two thousand eight hundred ninety seven", "two thousand eight hundred ninety eight",
  "two thousand eight hundred ninety nine", "two thousand nine hundred", "two thousand nine hundred one", "two thousand nine hundred two", "two thousand nine hundred three", "two thousand nine hundred four",
  "two thousand nine hundred five", "two thousand nine hundred six", "two thousand nine hundred seven", "two thousand nine hundred eight", "two thousand nine hundred nine", "two thousand nine hundred ten",
  "two thousand nine hundred eleven", "two thousand nine hundred twelve", "two thousand nine hundred thirteen", "two thousand nine hundred fourteen", "two thousand nine hundred fifteen", "two thousand nine hundred sixteen",
  "two thousand nine hundred seventeen", "two thousand nine hundred eighteen", "two thousand nine hundred nineteen", "two thousand nine hundred twenty", "two thousand nine hundred twenty one", "two thousand nine hundred twenty two",
  "two thousand nine hundred twenty three", "two thousand nine hundred twenty four", "two thousand nine hundred twenty five", "two thousand nine hundred twenty six", "two thousand nine hundred twenty seven", "two thousand nine hundred twenty eight",
  "two thousand nine hundred twenty nine", "two thousand nine hundred thirty", "two thousand nine hundred thirty one", "two thousand nine hundred thirty two", "two thousand nine hundred thirty three", "two thousand nine hundred thirty four",
  "two thousand nine hundred thirty five", "two thousand nine hundred thirty six", "two thousand nine hundred thirty seven", "two thousand nine hundred thirty eight", "two thousand nine hundred thirty nine", "two thousand nine hundred forty",
  "two thousand nine hundred forty one", "two thousand nine hundred forty two", "two thousand nine hundred forty three", "two thousand nine hundred forty four", "two thousand nine hundred forty five", "two thousand nine hundred forty six",
  "two thousand nine hundred forty seven", "two thousand nine hundred forty eight", "two thousand nine hundred forty nine", "two thousand nine hundred fifty", "two thousand nine hundred fifty one", "two thousand nine hundred fifty two",
  "two thousand nine hundred fifty three", "two thousand nine hundred fifty four", "two thousand nine hundred fifty five", "two thousand nine hundred fifty six", "two thousand nine hundred fifty seven", "two thousand nine hundred fifty eight",
  "two thousand nine hundred fifty nine", "two thousand nine hundred sixty", "two thousand nine hundred sixty one", "two thousand nine hundred sixty two", "two thousand nine hundred sixty three", "two thousand nine hundred sixty four",
  "two thousand nine hundred sixty five", "two thousand nine hundred sixty six", "two thousand nine hundred sixty seven", "two thousand nine hundred sixty eight", "two thousand nine hundred sixty nine", "two thousand nine hundred seventy",
  "two thousand nine hundred seventy one", "two thousand nine hundred seventy two", "two thousand nine hundred seventy three", "two thousand nine hundred seventy four", "two thousand nine hundred seventy five", "two thousand nine hundred seventy six",
  "two thousand nine hundred seventy seven", "two thousand nine hundred seventy eight", "two thousand nine hundred seventy nine", "two thousand nine hundred eighty", "two thousand nine hundred eighty one", "two thousand nine hundred eighty two",
  "two thousand nine hundred eighty three", "two thousand nine hundred eighty four", "two thousand nine hundred eighty five", "two thousand nine hundred eighty six", "two thousand nine hundred eighty seven", "two thousand nine hundred eighty eight",
  "two thousand nine hundred eighty nine", "two thousand nine hundred ninety", "two thousand nine hundred ninety one", "two thousand nine hundred ninety two", "two thousand nine hundred ninety three", "two thousand nine hundred ninety four",
  "two thousand nine hundred ninety five", "two thousand nine hundred ninety six", "two thousand nine hundred ninety seven", "two thousand nine hundred ninety eight", "two thousand nine hundred ninety nine", "three thousand",
  "three thousand one", "three thousand two", "three thousand three", "three thousand four", "three thousand five", "three thousand six",
  "three thousand seven", "three thousand eight", "three thousand nine", "three thousand ten", "three thousand eleven", "three thousand twelve",
  "three thousand thirteen", "three thousand fourteen", "three thousand fifteen", "three thousand sixteen", "three thousand seventeen", "three thousand eighteen",
  "three thousand nineteen", "three thousand twenty", "three thousand twenty one", "three thousand twenty two", "three thousand twenty three", "three thousand twenty four",
  "three thousand twenty five", "three thousand twenty six", "three thousand twenty seven", "three thousand twenty eight", "three thousand twenty nine", "three thousand thirty",
  "three thousand thirty one", "three thousand thirty two", "three thousand thirty three", "three thousand thirty four", "three thousand thirty five", "three thousand thirty six",
  "three thousand thirty seven", "three thousand thirty eight", "three thousand thirty nine", "three thousand forty", "three thousand forty one", "three thousand forty two",
  "three thousand forty three", "three thousand forty four", "three thousand forty five", "three thousand forty six", "three thousand forty seven", "three thousand forty eight",
  "three thousand forty nine", "three thousand fifty", "three thousand fifty one", "three thousand fifty two", "three thousand fifty three", "three thousand fifty four",
  "three thousand fifty five", "three thousand fifty six", "three thousand fifty seven", "three thousand fifty eight", "three thousand fifty nine", "three thousand sixty",
  "three thousand sixty one", "three thousand sixty two", "three thousand sixty three", "three thousand sixty four", "three thousand sixty five", "three thousand sixty six",
  "three thousand sixty seven", "three thousand sixty eight", "three thousand sixty nine", "three thousand seventy", "three thousand seventy one", "three thousand seventy two",
  "three thousand seventy three", "three thousand seventy four", "three thousand seventy five", "three thousand seventy six", "three thousand seventy seven", "three thousand seventy eight",
  "three thousand seventy nine", "three thousand eighty", "three thousand eighty one", "three thousand eighty two", "three thousand eighty three", "three thousand eighty four",
  "three thousand eighty five", "three thousand eighty six", "three thousand eighty seven", "three thousand eighty eight", "three thousand eighty nine", "three thousand ninety",
  "three thousand ninety one", "three thousand ninety two", "three thousand ninety three", "three thousand ninety four", "three thousand ninety five", "three thousand ninety six",
  "three thousand ninety seven", "three thousand ninety eight", "three thousand ninety nine", "thirty-one hundred",
  "three thousand one hundred one", "three thousand one hundred two", "three thousand one hundred three", "three thousand one hundred four", "three thousand one hundred five", "three thousand one hundred six",
  "three thousand one hundred seven", "three thousand one hundred eight", "three thousand one hundred nine", "three thousand one hundred ten", "three thousand one hundred eleven", "three thousand one hundred twelve",
  "three thousand one hundred thirteen", "three thousand one hundred fourteen", "three thousand one hundred fifteen", "three thousand one hundred sixteen", "three thousand one hundred seventeen", "three thousand one hundred eighteen",
  "three thousand one hundred nineteen", "three thousand one hundred twenty", "three thousand one hundred twenty one", "three thousand one hundred twenty two", "three thousand one hundred twenty three", "three thousand one hundred twenty four",
  "three thousand one hundred twenty five", "three thousand one hundred twenty six", "three thousand one hundred twenty seven", "three thousand one hundred twenty eight", "three thousand one hundred twenty nine", "three thousand one hundred thirty",
  "three thousand one hundred thirty one", "three thousand one hundred thirty two", "three thousand one hundred thirty three", "three thousand one hundred thirty four", "three thousand one hundred thirty five", "three thousand one hundred thirty six",
  "three thousand one hundred thirty seven", "three thousand one hundred thirty eight", "three thousand one hundred thirty nine", "three thousand one hundred forty", "three thousand one hundred forty one", "three thousand one hundred forty two",
  "three thousand one hundred forty three", "three thousand one hundred forty four", "three thousand one hundred forty five", "three thousand one hundred forty six", "three thousand one hundred forty seven", "three thousand one hundred forty eight",
  "three thousand one hundred forty nine", "three thousand one hundred fifty", "three thousand one hundred fifty one", "three thousand one hundred fifty two", "three thousand one hundred fifty three", "three thousand one hundred fifty four",
  "three thousand one hundred fifty five", "three thousand one hundred fifty six", "three thousand one hundred fifty seven", "three thousand one hundred fifty eight", "three thousand one hundred fifty nine", "three thousand one hundred sixty",
  "three thousand one hundred sixty one", "three thousand one hundred sixty two", "three thousand one hundred sixty three", "three thousand one hundred sixty four", "three thousand one hundred sixty five", "three thousand one hundred sixty six",
  "three thousand one hundred sixty seven", "three thousand one hundred sixty eight", "three thousand one hundred sixty nine", "three thousand one hundred seventy", "three thousand one hundred seventy one", "three thousand one hundred seventy two",
  "three thousand one hundred seventy three", "three thousand one hundred seventy four", "three thousand one hundred seventy five", "three thousand one hundred seventy six", "three thousand one hundred seventy seven", "three thousand one hundred seventy eight",
  "three thousand one hundred seventy nine", "three thousand one hundred eighty", "three thousand one hundred eighty one", "three thousand one hundred eighty two", "three thousand one hundred eighty three", "three thousand one hundred eighty four",
  "three thousand one hundred eighty five", "three thousand one hundred eighty six", "three thousand one hundred eighty seven", "three thousand one hundred eighty eight", "three thousand one hundred eighty nine", "three thousand one hundred ninety",
  "three thousand one hundred ninety one", "three thousand one hundred ninety two", "three thousand one hundred ninety three", "three thousand one hundred ninety four", "three thousand one hundred ninety five", "three thousand one hundred ninety six",
  "three thousand one hundred ninety seven", "three thousand one hundred ninety eight", "three thousand one hundred ninety nine", "three thousand two hundred", "three thousand two hundred one", "three thousand two hundred two",
  "three thousand two hundred three", "three thousand two hundred four", "three thousand two hundred five", "three thousand two hundred six", "three thousand two hundred seven", "three thousand two hundred eight",
  "three thousand two hundred nine", "three thousand two hundred ten", "three thousand two hundred eleven", "three thousand two hundred twelve", "three thousand two hundred thirteen", "three thousand two hundred fourteen",
  "three thousand two hundred fifteen", "three thousand two hundred sixteen", "three thousand two hundred seventeen", "three thousand two hundred eighteen", "three thousand two hundred nineteen", "three thousand two hundred twenty",
  "three thousand two hundred twenty one", "three thousand two hundred twenty two", "three thousand two hundred twenty three", "three thousand two hundred twenty four", "three thousand two hundred twenty five", "three thousand two hundred twenty six",
  "three thousand two hundred twenty seven", "three thousand two hundred twenty eight", "three thousand two hundred twenty nine", "three thousand two hundred thirty", "three thousand two hundred thirty one", "three thousand two hundred thirty two",
  "three thousand two hundred thirty three", "three thousand two hundred thirty four", "three thousand two hundred thirty five", "three thousand two hundred thirty six", "three thousand two hundred thirty seven", "three thousand two hundred thirty eight",
  "three thousand two hundred thirty nine", "three thousand two hundred forty", "three thousand two hundred forty one", "three thousand two hundred forty two", "three thousand two hundred forty three", "three thousand two hundred forty four",
  "three thousand two hundred forty five", "three thousand two hundred forty six", "three thousand two hundred forty seven", "three thousand two hundred forty eight", "three thousand two hundred forty nine", "three thousand two hundred fifty",
  "three thousand two hundred fifty one", "three thousand two hundred fifty two", "three thousand two hundred fifty three", "three thousand two hundred fifty four", "three thousand two hundred fifty five", "three thousand two hundred fifty six",
  "three thousand two hundred fifty seven", "three thousand two hundred fifty eight", "three thousand two hundred fifty nine", "three thousand two hundred sixty", "three thousand two hundred sixty one", "three thousand two hundred sixty two",
  "three thousand two hundred sixty three", "three thousand two hundred sixty four", "three thousand two hundred sixty five", "three thousand two hundred sixty six", "three thousand two hundred sixty seven", "three thousand two hundred sixty eight",
  "three thousand two hundred sixty nine", "three thousand two hundred seventy", "three thousand two hundred seventy one", "three thousand two hundred seventy two", "three thousand two hundred seventy three", "three thousand two hundred seventy four",
  "three thousand two hundred seventy five", "three thousand two hundred seventy six", "three thousand two hundred seventy seven", "three thousand two hundred seventy eight", "three thousand two hundred seventy nine", "three thousand two hundred eighty",
  "three thousand two hundred eighty one", "three thousand two hundred eighty two", "three thousand two hundred eighty three", "three thousand two hundred eighty four", "three thousand two hundred eighty five", "three thousand two hundred eighty six",
  "three thousand two hundred eighty seven", "three thousand two hundred eighty eight", "three thousand two hundred eighty nine", "three thousand two hundred ninety", "three thousand two hundred ninety one", "three thousand two hundred ninety two",
  "three thousand two hundred ninety three", "three thousand two hundred ninety four", "three thousand two hundred ninety five", "three thousand two hundred ninety six", "three thousand two hundred ninety seven", "three thousand two hundred ninety eight",
  "three thousand two hundred ninety nine", "three thousand three hundred", "three thousand three hundred one", "three thousand three hundred two", "three thousand three hundred three", "three thousand three hundred four",
  "three thousand three hundred five", "three thousand three hundred six", "three thousand three hundred seven", "three thousand three hundred eight", "three thousand three hundred nine", "three thousand three hundred ten",
  "three thousand three hundred eleven", "three thousand three hundred twelve", "three thousand three hundred thirteen", "three thousand three hundred fourteen", "three thousand three hundred fifteen", "three thousand three hundred sixteen",
  "three thousand three hundred seventeen", "three thousand three hundred eighteen", "three thousand three hundred nineteen", "three thousand three hundred twenty", "three thousand three hundred twenty one", "three thousand three hundred twenty two",
  "three thousand three hundred twenty three", "three thousand three hundred twenty four", "three thousand three hundred twenty five", "three thousand three hundred twenty six", "three thousand three hundred twenty seven", "three thousand three hundred twenty eight",
  "three thousand three hundred twenty nine", "three thousand three hundred thirty", "three thousand three hundred thirty one", "three thousand three hundred thirty two", "three thousand three hundred thirty three", "three thousand three hundred thirty four",
  "three thousand three hundred thirty five", "three thousand three hundred thirty six", "three thousand three hundred thirty seven", "three thousand three hundred thirty eight", "three thousand three hundred thirty nine", "three thousand three hundred forty",
  "three thousand three hundred forty one", "three thousand three hundred forty two", "three thousand three hundred forty three", "three thousand three hundred forty four", "three thousand three hundred forty five", "three thousand three hundred forty six",
  "three thousand three hundred forty seven", "three thousand three hundred forty eight", "three thousand three hundred forty nine", "three thousand three hundred fifty", "three thousand three hundred fifty one", "three thousand three hundred fifty two",
  "three thousand three hundred fifty three", "three thousand three hundred fifty four", "three thousand three hundred fifty five", "three thousand three hundred fifty six", "three thousand three hundred fifty seven", "three thousand three hundred fifty eight",
  "three thousand three hundred fifty nine", "three thousand three hundred sixty", "three thousand three hundred sixty one", "three thousand three hundred sixty two", "three thousand three hundred sixty three", "three thousand three hundred sixty four",
  "three thousand three hundred sixty five", "three thousand three hundred sixty six", "three thousand three hundred sixty seven", "three thousand three hundred sixty eight", "three thousand three hundred sixty nine", "three thousand three hundred seventy",
  "three thousand three hundred seventy one", "three thousand three hundred seventy two", "three thousand three hundred seventy three", "three thousand three hundred seventy four", "three thousand three hundred seventy five", "three thousand three hundred seventy six",
  "three thousand three hundred seventy seven", "three thousand three hundred seventy eight", "three thousand three hundred seventy nine", "three thousand three hundred eighty", "three thousand three hundred eighty one", "three thousand three hundred eighty two",
  "three thousand three hundred eighty three", "three thousand three hundred eighty four", "three thousand three hundred eighty five", "three thousand three hundred eighty six", "three thousand three hundred eighty seven", "three thousand three hundred eighty eight",
  "three thousand three hundred eighty nine", "three thousand three hundred ninety", "three thousand three hundred ninety one", "three thousand three hundred ninety two", "three thousand three hundred ninety three", "three thousand three hundred ninety four",
  "three thousand three hundred ninety five", "three thousand three hundred ninety six", "three thousand three hundred ninety seven", "three thousand three hundred ninety eight", "three thousand three hundred ninety nine", "three thousand four hundred",
  "three thousand four hundred one", "three thousand four hundred two", "three thousand four hundred three", "three thousand four hundred four", "three thousand four hundred five", "three thousand four hundred six",
  "three thousand four hundred seven", "three thousand four hundred eight", "three thousand four hundred nine", "three thousand four hundred ten", "three thousand four hundred eleven", "three thousand four hundred twelve",
  "three thousand four hundred thirteen", "three thousand four hundred fourteen", "three thousand four hundred fifteen", "three thousand four hundred sixteen", "three thousand four hundred seventeen", "three thousand four hundred eighteen",
  "three thousand four hundred nineteen", "three thousand four hundred twenty", "three thousand four hundred twenty one", "three thousand four hundred twenty two", "three thousand four hundred twenty three", "three thousand four hundred twenty four",
  "three thousand four hundred twenty five", "three thousand four hundred twenty six", "three thousand four hundred twenty seven", "three thousand four hundred twenty eight", "three thousand four hundred twenty nine", "three thousand four hundred thirty",
  "three thousand four hundred thirty one", "three thousand four hundred thirty two", "three thousand four hundred thirty three", "three thousand four hundred thirty four", "three thousand four hundred thirty five", "three thousand four hundred thirty six",
  "three thousand four hundred thirty seven", "three thousand four hundred thirty eight", "three thousand four hundred thirty nine", "three thousand four hundred forty", "three thousand four hundred forty one", "three thousand four hundred forty two",
  "three thousand four hundred forty three", "three thousand four hundred forty four", "three thousand four hundred forty five", "three thousand four hundred forty six", "three thousand four hundred forty seven", "three thousand four hundred forty eight",
  "three thousand four hundred forty nine", "three thousand four hundred fifty", "three thousand four hundred fifty one", "three thousand four hundred fifty two", "three thousand four hundred fifty three", "three thousand four hundred fifty four",
  "three thousand four hundred fifty five", "three thousand four hundred fifty six", "three thousand four hundred fifty seven", "three thousand four hundred fifty eight", "three thousand four hundred fifty nine", "three thousand four hundred sixty",
  "three thousand four hundred sixty one", "three thousand four hundred sixty two", "three thousand four hundred sixty three", "three thousand four hundred sixty four", "three thousand four hundred sixty five", "three thousand four hundred sixty six",
  "three thousand four hundred sixty seven", "three thousand four hundred sixty eight", "three thousand four hundred sixty nine", "three thousand four hundred seventy", "three thousand four hundred seventy one", "three thousand four hundred seventy two",
  "three thousand four hundred seventy three", "three thousand four hundred seventy four", "three thousand four hundred seventy five", "three thousand four hundred seventy six", "three thousand four hundred seventy seven", "three thousand four hundred seventy eight",
  "three thousand four hundred seventy nine", "three thousand four hundred eighty", "three thousand four hundred eighty one", "three thousand four hundred eighty two", "three thousand four hundred eighty three", "three thousand four hundred eighty four",
  "three thousand four hundred eighty five", "three thousand four hundred eighty six", "three thousand four hundred eighty seven", "three thousand four hundred eighty eight", "three thousand four hundred eighty nine", "three thousand four hundred ninety",
  "three thousand four hundred ninety one", "three thousand four hundred ninety two", "three thousand four hundred ninety three", "three thousand four hundred ninety four", "three thousand four hundred ninety five", "three thousand four hundred ninety six",
  "three thousand four hundred ninety seven", "three thousand four hundred ninety eight", "three thousand four hundred ninety nine", "three thousand five hundred", "three thousand five hundred one", "three thousand five hundred two",
  "three thousand five hundred three", "three thousand five hundred four", "three thousand five hundred five", "three thousand five hundred six", "three thousand five hundred seven", "three thousand five hundred eight",
  "three thousand five hundred nine", "three thousand five hundred ten", "three thousand five hundred eleven", "three thousand five hundred twelve", "three thousand five hundred thirteen", "three thousand five hundred fourteen",
  "three thousand five hundred fifteen", "three thousand five hundred sixteen", "three thousand five hundred seventeen", "three thousand five hundred eighteen", "three thousand five hundred nineteen", "three thousand five hundred twenty",
  "three thousand five hundred twenty one", "three thousand five hundred twenty two", "three thousand five hundred twenty three", "three thousand five hundred twenty four", "three thousand five hundred twenty five", "three thousand five hundred twenty six",
  "three thousand five hundred twenty seven", "three thousand five hundred twenty eight", "three thousand five hundred twenty nine", "three thousand five hundred thirty", "three thousand five hundred thirty one", "three thousand five hundred thirty two",
  "three thousand five hundred thirty three", "three thousand five hundred thirty four", "three thousand five hundred thirty five", "three thousand five hundred thirty six", "three thousand five hundred thirty seven", "three thousand five hundred thirty eight",
  "three thousand five hundred thirty nine", "three thousand five hundred forty", "three thousand five hundred forty one", "three thousand five hundred forty two", "three thousand five hundred forty three", "three thousand five hundred forty four",
  "three thousand five hundred forty five", "three thousand five hundred forty six", "three thousand five hundred forty seven", "three thousand five hundred forty eight", "three thousand five hundred forty nine", "three thousand five hundred fifty",
  "three thousand five hundred fifty one", "three thousand five hundred fifty two", "three thousand five hundred fifty three", "three thousand five hundred fifty four", "three thousand five hundred fifty five", "three thousand five hundred fifty six",
  "three thousand five hundred fifty seven", "three thousand five hundred fifty eight", "three thousand five hundred fifty nine", "three thousand five hundred sixty", "three thousand five hundred sixty one", "three thousand five hundred sixty two",
  "three thousand five hundred sixty three", "three thousand five hundred sixty four", "three thousand five hundred sixty five", "three thousand five hundred sixty six", "three thousand five hundred sixty seven", "three thousand five hundred sixty eight",
  "three thousand five hundred sixty nine", "three thousand five hundred seventy", "three thousand five hundred seventy one", "three thousand five hundred seventy two", "three thousand five hundred seventy three", "three thousand five hundred seventy four",
  "three thousand five hundred seventy five", "three thousand five hundred seventy six", "three thousand five hundred seventy seven", "three thousand five hundred seventy eight", "three thousand five hundred seventy nine", "three thousand five hundred eighty",
  "three thousand five hundred eighty one", "three thousand five hundred eighty two", "three thousand five hundred eighty three", "three thousand five hundred eighty four", "three thousand five hundred eighty five", "three thousand five hundred eighty six",
  "three thousand five hundred eighty seven", "three thousand five hundred eighty eight", "three thousand five hundred eighty nine", "three thousand five hundred ninety", "three thousand five hundred ninety one", "three thousand five hundred ninety two",
  "three thousand five hundred ninety three", "three thousand five hundred ninety four", "three thousand five hundred ninety five", "three thousand five hundred ninety six", "three thousand five hundred ninety seven", "three thousand five hundred ninety eight",
  "three thousand five hundred ninety nine", "three thousand six hundred", "three thousand six hundred one", "three thousand six hundred two", "three thousand six hundred three", "three thousand six hundred four",
  "three thousand six hundred five", "three thousand six hundred six", "three thousand six hundred seven", "three thousand six hundred eight", "three thousand six hundred nine", "three thousand six hundred ten",
  "three thousand six hundred eleven", "three thousand six hundred twelve", "three thousand six hundred thirteen", "three thousand six hundred fourteen", "three thousand six hundred fifteen", "three thousand six hundred sixteen",
  "three thousand six hundred seventeen", "three thousand six hundred eighteen", "three thousand six hundred nineteen", "three thousand six hundred twenty", "three thousand six hundred twenty one", "three thousand six hundred twenty two",
  "three thousand six hundred twenty three", "three thousand six hundred twenty four", "three thousand six hundred twenty five", "three thousand six hundred twenty six", "three thousand six hundred twenty seven", "three thousand six hundred twenty eight",
  "three thousand six hundred twenty nine", "three thousand six hundred thirty", "three thousand six hundred thirty one", "three thousand six hundred thirty two", "three thousand six hundred thirty three", "three thousand six hundred thirty four",
  "three thousand six hundred thirty five", "three thousand six hundred thirty six", "three thousand six hundred thirty seven", "three thousand six hundred thirty eight", "three thousand six hundred thirty nine", "three thousand six hundred forty",
  "three thousand six hundred forty one", "three thousand six hundred forty two", "three thousand six hundred forty three", "three thousand six hundred forty four", "three thousand six hundred forty five", "three thousand six hundred forty six",
  "three thousand six hundred forty seven", "three thousand six hundred forty eight", "three thousand six hundred forty nine", "three thousand six hundred fifty", "three thousand six hundred fifty one", "three thousand six hundred fifty two",
  "three thousand six hundred fifty three", "three thousand six hundred fifty four", "three thousand six hundred fifty five", "three thousand six hundred fifty six", "three thousand six hundred fifty seven", "three thousand six hundred fifty eight",
  "three thousand six hundred fifty nine", "three thousand six hundred sixty", "three thousand six hundred sixty one", "three thousand six hundred sixty two", "three thousand six hundred sixty three", "three thousand six hundred sixty four",
  "three thousand six hundred sixty five", "three thousand six hundred sixty six", "three thousand six hundred sixty seven", "three thousand six hundred sixty eight", "three thousand six hundred sixty nine", "three thousand six hundred seventy",
  "three thousand six hundred seventy one", "three thousand six hundred seventy two", "three thousand six hundred seventy three", "three thousand six hundred seventy four", "three thousand six hundred seventy five", "three thousand six hundred seventy six",
  "three thousand six hundred seventy seven", "three thousand six hundred seventy eight", "three thousand six hundred seventy nine", "three thousand six hundred eighty", "three thousand six hundred eighty one", "three thousand six hundred eighty two",
  "three thousand six hundred eighty three", "three thousand six hundred eighty four", "three thousand six hundred eighty five", "three thousand six hundred eighty six", "three thousand six hundred eighty seven", "three thousand six hundred eighty eight",
  "three thousand six hundred eighty nine", "three thousand six hundred ninety", "three thousand six hundred ninety one", "three thousand six hundred ninety two", "three thousand six hundred ninety three", "three thousand six hundred ninety four",
  "three thousand six hundred ninety five", "three thousand six hundred ninety six", "three thousand six hundred ninety seven", "three thousand six hundred ninety eight", "three thousand six hundred ninety nine", "three thousand seven hundred",
  "three thousand seven hundred one", "three thousand seven hundred two", "three thousand seven hundred three", "three thousand seven hundred four", "three thousand seven hundred five", "three thousand seven hundred six",
  "three thousand seven hundred seven", "three thousand seven hundred eight", "three thousand seven hundred nine", "three thousand seven hundred ten", "three thousand seven hundred eleven", "three thousand seven hundred twelve",
  "three thousand seven hundred thirteen", "three thousand seven hundred fourteen", "three thousand seven hundred fifteen", "three thousand seven hundred sixteen", "three thousand seven hundred seventeen", "three thousand seven hundred eighteen",
  "three thousand seven hundred nineteen", "three thousand seven hundred twenty", "three thousand seven hundred twenty one", "three thousand seven hundred twenty two", "three thousand seven hundred twenty three", "three thousand seven hundred twenty four",
  "three thousand seven hundred twenty five", "three thousand seven hundred twenty six", "three thousand seven hundred twenty seven", "three thousand seven hundred twenty eight", "three thousand seven hundred twenty nine", "three thousand seven hundred thirty",
  "three thousand seven hundred thirty one", "three thousand seven hundred thirty two", "three thousand seven hundred thirty three", "three thousand seven hundred thirty four", "three thousand seven hundred thirty five", "three thousand seven hundred thirty six",
  "three thousand seven hundred thirty seven", "three thousand seven hundred thirty eight", "three thousand seven hundred thirty nine", "three thousand seven hundred forty", "three thousand seven hundred forty one", "three thousand seven hundred forty two",
  "three thousand seven hundred forty three", "three thousand seven hundred forty four", "three thousand seven hundred forty five", "three thousand seven hundred forty six", "three thousand seven hundred forty seven", "three thousand seven hundred forty eight",
  "three thousand seven hundred forty nine", "three thousand seven hundred fifty", "three thousand seven hundred fifty one", "three thousand seven hundred fifty two", "three thousand seven hundred fifty three", "three thousand seven hundred fifty four",
  "three thousand seven hundred fifty five", "three thousand seven hundred fifty six", "three thousand seven hundred fifty seven", "three thousand seven hundred fifty eight", "three thousand seven hundred fifty nine", "three thousand seven hundred sixty",
  "three thousand seven hundred sixty one", "three thousand seven hundred sixty two", "three thousand seven hundred sixty three", "three thousand seven hundred sixty four", "three thousand seven hundred sixty five", "three thousand seven hundred sixty six",
  "three thousand seven hundred sixty seven", "three thousand seven hundred sixty eight", "three thousand seven hundred sixty nine", "three thousand seven hundred seventy", "three thousand seven hundred seventy one", "three thousand seven hundred seventy two",
  "three thousand seven hundred seventy three", "three thousand seven hundred seventy four", "three thousand seven hundred seventy five", "three thousand seven hundred seventy six", "three thousand seven hundred seventy seven", "three thousand seven hundred seventy eight",
  "three thousand seven hundred seventy nine", "three thousand seven hundred eighty", "three thousand seven hundred eighty one", "three thousand seven hundred eighty two", "three thousand seven hundred eighty three", "three thousand seven hundred eighty four",
  "three thousand seven hundred eighty five", "three thousand seven hundred eighty six", "three thousand seven hundred eighty seven", "three thousand seven hundred eighty eight", "three thousand seven hundred eighty nine", "three thousand seven hundred ninety",
  "three thousand seven hundred ninety one", "three thousand seven hundred ninety two", "three thousand seven hundred ninety three", "three thousand seven hundred ninety four", "three thousand seven hundred ninety five", "three thousand seven hundred ninety six",
  "three thousand seven hundred ninety seven", "three thousand seven hundred ninety eight", "three thousand seven hundred ninety nine", "three thousand eight hundred", "three thousand eight hundred one", "three thousand eight hundred two",
  "three thousand eight hundred three", "three thousand eight hundred four", "three thousand eight hundred five", "three thousand eight hundred six", "three thousand eight hundred seven", "three thousand eight hundred eight",
  "three thousand eight hundred nine", "three thousand eight hundred ten", "three thousand eight hundred eleven", "three thousand eight hundred twelve", "three thousand eight hundred thirteen", "three thousand eight hundred fourteen",
  "three thousand eight hundred fifteen", "three thousand eight hundred sixteen", "three thousand eight hundred seventeen", "three thousand eight hundred eighteen", "three thousand eight hundred nineteen", "three thousand eight hundred twenty",
  "three thousand eight hundred twenty one", "three thousand eight hundred twenty two", "three thousand eight hundred twenty three", "three thousand eight hundred twenty four", "three thousand eight hundred twenty five", "three thousand eight hundred twenty six",
  "three thousand eight hundred twenty seven", "three thousand eight hundred twenty eight", "three thousand eight hundred twenty nine", "three thousand eight hundred thirty", "three thousand eight hundred thirty one", "three thousand eight hundred thirty two",
  "three thousand eight hundred thirty three", "three thousand eight hundred thirty four", "three thousand eight hundred thirty five", "three thousand eight hundred thirty six", "three thousand eight hundred thirty seven", "three thousand eight hundred thirty eight",
  "three thousand eight hundred thirty nine", "three thousand eight hundred forty", "three thousand eight hundred forty one", "three thousand eight hundred forty two", "three thousand eight hundred forty three", "three thousand eight hundred forty four",
  "three thousand eight hundred forty five", "three thousand eight hundred forty six", "three thousand eight hundred forty seven", "three thousand eight hundred forty eight", "three thousand eight hundred forty nine", "three thousand eight hundred fifty",
  "three thousand eight hundred fifty one", "three thousand eight hundred fifty two", "three thousand eight hundred fifty three", "three thousand eight hundred fifty four", "three thousand eight hundred fifty five", "three thousand eight hundred fifty six",
  "three thousand eight hundred fifty seven", "three thousand eight hundred fifty eight", "three thousand eight hundred fifty nine", "three thousand eight hundred sixty", "three thousand eight hundred sixty one", "three thousand eight hundred sixty two",
  "three thousand eight hundred sixty three", "three thousand eight hundred sixty four", "three thousand eight hundred sixty five", "three thousand eight hundred sixty six", "three thousand eight hundred sixty seven", "three thousand eight hundred sixty eight",
  "three thousand eight hundred sixty nine", "three thousand eight hundred seventy", "three thousand eight hundred seventy one", "three thousand eight hundred seventy two", "three thousand eight hundred seventy three", "three thousand eight hundred seventy four",
  "three thousand eight hundred seventy five", "three thousand eight hundred seventy six", "three thousand eight hundred seventy seven", "three thousand eight hundred seventy eight", "three thousand eight hundred seventy nine", "three thousand eight hundred eighty",
  "three thousand eight hundred eighty one", "three thousand eight hundred eighty two", "three thousand eight hundred eighty three", "three thousand eight hundred eighty four", "three thousand eight hundred eighty five", "three thousand eight hundred eighty six",
  "three thousand eight hundred eighty seven", "three thousand eight hundred eighty eight", "three thousand eight hundred eighty nine", "three thousand eight hundred ninety", "three thousand eight hundred ninety one", "three thousand eight hundred ninety two",
  "three thousand eight hundred ninety three", "three thousand eight hundred ninety four", "three thousand eight hundred ninety five", "three thousand eight hundred ninety six", "three thousand eight hundred ninety seven", "three thousand eight hundred ninety eight",
  "three thousand eight hundred ninety nine", "three thousand nine hundred", "three thousand nine hundred one", "three thousand nine hundred two", "three thousand nine hundred three", "three thousand nine hundred four",
  "three thousand nine hundred five", "three thousand nine hundred six", "three thousand nine hundred seven", "three thousand nine hundred eight", "three thousand nine hundred nine", "three thousand nine hundred ten",
  "three thousand nine hundred eleven", "three thousand nine hundred twelve", "three thousand nine hundred thirteen", "three thousand nine hundred fourteen", "three thousand nine hundred fifteen", "three thousand nine hundred sixteen",
  "three thousand nine hundred seventeen", "three thousand nine hundred eighteen", "three thousand nine hundred nineteen", "three thousand nine hundred twenty", "three thousand nine hundred twenty one", "three thousand nine hundred twenty two",
  "three thousand nine hundred twenty three", "three thousand nine hundred twenty four", "three thousand nine hundred twenty five", "three thousand nine hundred twenty six", "three thousand nine hundred twenty seven", "three thousand nine hundred twenty eight",
  "three thousand nine hundred twenty nine", "three thousand nine hundred thirty", "three thousand nine hundred thirty one", "three thousand nine hundred thirty two", "three thousand nine hundred thirty three", "three thousand nine hundred thirty four",
  "three thousand nine hundred thirty five", "three thousand nine hundred thirty six", "three thousand nine hundred thirty seven", "three thousand nine hundred thirty eight", "three thousand nine hundred thirty nine", "three thousand nine hundred forty",
  "three thousand nine hundred forty one", "three thousand nine hundred forty two", "three thousand nine hundred forty three", "three thousand nine hundred forty four", "three thousand nine hundred forty five", "three thousand nine hundred forty six",
  "three thousand nine hundred forty seven", "three thousand nine hundred forty eight", "three thousand nine hundred forty nine", "three thousand nine hundred fifty", "three thousand nine hundred fifty one", "three thousand nine hundred fifty two",
  "three thousand nine hundred fifty three", "three thousand nine hundred fifty four", "three thousand nine hundred fifty five", "three thousand nine hundred fifty six", "three thousand nine hundred fifty seven", "three thousand nine hundred fifty eight",
  "three thousand nine hundred fifty nine", "three thousand nine hundred sixty", "three thousand nine hundred sixty one", "three thousand nine hundred sixty two", "three thousand nine hundred sixty three", "three thousand nine hundred sixty four",
  "three thousand nine hundred sixty five", "three thousand nine hundred sixty six", "three thousand nine hundred sixty seven", "three thousand nine hundred sixty eight", "three thousand nine hundred sixty nine", "three thousand nine hundred seventy",
  "three thousand nine hundred seventy one", "three thousand nine hundred seventy two", "three thousand nine hundred seventy three", "three thousand nine hundred seventy four", "three thousand nine hundred seventy five", "three thousand nine hundred seventy six",
  "three thousand nine hundred seventy seven", "three thousand nine hundred seventy eight", "three thousand nine hundred seventy nine", "three thousand nine hundred eighty", "three thousand nine hundred eighty one", "three thousand nine hundred eighty two",
  "three thousand nine hundred eighty three", "three thousand nine hundred eighty four", "three thousand nine hundred eighty five", "three thousand nine hundred eighty six", "three thousand nine hundred eighty seven", "three thousand nine hundred eighty eight",
  "three thousand nine hundred eighty nine", "three thousand nine hundred ninety", "three thousand nine hundred ninety one", "three thousand nine hundred ninety two", "three thousand nine hundred ninety three", "three thousand nine hundred ninety four",
  "three thousand nine hundred ninety five", "three thousand nine hundred ninety six", "three thousand nine hundred ninety seven", "three thousand nine hundred ninety eight", "three thousand nine hundred ninety nine", "four thousand",
  "four thousand one", "four thousand two", "four thousand three", "four thousand four", "four thousand five", "four thousand six",
  "four thousand seven", "four thousand eight", "four thousand nine", "four thousand ten", "four thousand eleven", "four thousand twelve",
  "four thousand thirteen", "four thousand fourteen", "four thousand fifteen", "four thousand sixteen", "four thousand seventeen", "four thousand eighteen",
  "four thousand nineteen", "four thousand twenty", "four thousand twenty one", "four thousand twenty two", "four thousand twenty three", "four thousand twenty four",
  "four thousand twenty five", "four thousand twenty six", "four thousand twenty seven", "four thousand twenty eight", "four thousand twenty nine", "four thousand thirty",
  "four thousand thirty one", "four thousand thirty two", "four thousand thirty three", "four thousand thirty four", "four thousand thirty five", "four thousand thirty six",
  "four thousand thirty seven", "four thousand thirty eight", "four thousand thirty nine", "four thousand forty", "four thousand forty one", "four thousand forty two",
  "four thousand forty three", "four thousand forty four", "four thousand forty five", "four thousand forty six", "four thousand forty seven", "four thousand forty eight",
  "four thousand forty nine", "four thousand fifty", "four thousand fifty one", "four thousand fifty two", "four thousand fifty three", "four thousand fifty four",
  "four thousand fifty five", "four thousand fifty six", "four thousand fifty seven", "four thousand fifty eight", "four thousand fifty nine", "four thousand sixty",
  "four thousand sixty one", "four thousand sixty two", "four thousand sixty three", "four thousand sixty four", "four thousand sixty five", "four thousand sixty six",
  "four thousand sixty seven", "four thousand sixty eight", "four thousand sixty nine", "four thousand seventy", "four thousand seventy one", "four thousand seventy two",
  "four thousand seventy three", "four thousand seventy four", "four thousand seventy five", "four thousand seventy six", "four thousand seventy seven", "four thousand seventy eight",
  "four thousand seventy nine", "four thousand eighty", "four thousand eighty one", "four thousand eighty two", "four thousand eighty three", "four thousand eighty four",
  "four thousand eighty five", "four thousand eighty six", "four thousand eighty seven", "four thousand eighty eight", "four thousand eighty nine", "four thousand ninety",
  "four thousand ninety one", "four thousand ninety two", "four thousand ninety three", "four thousand ninety four", "four thousand ninety five", "four thousand ninety six",
  "four thousand ninety seven", "four thousand ninety eight", "four thousand ninety nine", "forty-one hundred",
  "four thousand one hundred one", "four thousand one hundred two", "four thousand one hundred three", "four thousand one hundred four", "four thousand one hundred five", "four thousand one hundred six", "four thousand one hundred seven", "four thousand one hundred eight", "four thousand one hundred nine", "four thousand one hundred ten",
  "four thousand one hundred eleven", "four thousand one hundred twelve", "four thousand one hundred thirteen", "four thousand one hundred fourteen", "four thousand one hundred fifteen", "four thousand one hundred sixteen", "four thousand one hundred seventeen", "four thousand one hundred eighteen", "four thousand one hundred nineteen", "four thousand one hundred twenty",
  "four thousand one hundred twenty one", "four thousand one hundred twenty two", "four thousand one hundred twenty three", "four thousand one hundred twenty four", "four thousand one hundred twenty five", "four thousand one hundred twenty six", "four thousand one hundred twenty seven", "four thousand one hundred twenty eight", "four thousand one hundred twenty nine", "four thousand one hundred thirty",
  "four thousand one hundred thirty one", "four thousand one hundred thirty two", "four thousand one hundred thirty three", "four thousand one hundred thirty four", "four thousand one hundred thirty five", "four thousand one hundred thirty six",
  "four thousand one hundred thirty seven", "four thousand one hundred thirty eight", "four thousand one hundred thirty nine", "four thousand one hundred forty", "four thousand one hundred forty one", "four thousand one hundred forty two",
  "four thousand one hundred forty three", "four thousand one hundred forty four", "four thousand one hundred forty five", "four thousand one hundred forty six", "four thousand one hundred forty seven", "four thousand one hundred forty eight",
  "four thousand one hundred forty nine", "four thousand one hundred fifty", "four thousand one hundred fifty one", "four thousand one hundred fifty two", "four thousand one hundred fifty three", "four thousand one hundred fifty four",
  "four thousand one hundred fifty five", "four thousand one hundred fifty six", "four thousand one hundred fifty seven", "four thousand one hundred fifty eight", "four thousand one hundred fifty nine", "four thousand one hundred sixty",
  "four thousand one hundred sixty one", "four thousand one hundred sixty two", "four thousand one hundred sixty three", "four thousand one hundred sixty four", "four thousand one hundred sixty five", "four thousand one hundred sixty six",
  "four thousand one hundred sixty seven", "four thousand one hundred sixty eight", "four thousand one hundred sixty nine", "four thousand one hundred seventy", "four thousand one hundred seventy one", "four thousand one hundred seventy two",
  "four thousand one hundred seventy three", "four thousand one hundred seventy four", "four thousand one hundred seventy five", "four thousand one hundred seventy six", "four thousand one hundred seventy seven", "four thousand one hundred seventy eight",
  "four thousand one hundred seventy nine", "four thousand one hundred eighty", "four thousand one hundred eighty one", "four thousand one hundred eighty two", "four thousand one hundred eighty three", "four thousand one hundred eighty four",
  "four thousand one hundred eighty five", "four thousand one hundred eighty six", "four thousand one hundred eighty seven", "four thousand one hundred eighty eight", "four thousand one hundred eighty nine", "four thousand one hundred ninety",
  "four thousand one hundred ninety one", "four thousand one hundred ninety two", "four thousand one hundred ninety three", "four thousand one hundred ninety four", "four thousand one hundred ninety five", "four thousand one hundred ninety six",
  "four thousand one hundred ninety seven", "four thousand one hundred ninety eight", "four thousand one hundred ninety nine", "four thousand two hundred", "four thousand two hundred one", "four thousand two hundred two",
  "four thousand two hundred three", "four thousand two hundred four", "four thousand two hundred five", "four thousand two hundred six", "four thousand two hundred seven", "four thousand two hundred eight",
  "four thousand two hundred nine", "four thousand two hundred ten", "four thousand two hundred eleven", "four thousand two hundred twelve", "four thousand two hundred thirteen", "four thousand two hundred fourteen",
  "four thousand two hundred fifteen", "four thousand two hundred sixteen", "four thousand two hundred seventeen", "four thousand two hundred eighteen", "four thousand two hundred nineteen", "four thousand two hundred twenty",
  "four thousand two hundred twenty one", "four thousand two hundred twenty two", "four thousand two hundred twenty three", "four thousand two hundred twenty four", "four thousand two hundred twenty five", "four thousand two hundred twenty six",
  "four thousand two hundred twenty seven", "four thousand two hundred twenty eight", "four thousand two hundred twenty nine", "four thousand two hundred thirty", "four thousand two hundred thirty one", "four thousand two hundred thirty two",
  "four thousand two hundred thirty three", "four thousand two hundred thirty four", "four thousand two hundred thirty five", "four thousand two hundred thirty six", "four thousand two hundred thirty seven", "four thousand two hundred thirty eight",
  "four thousand two hundred thirty nine", "four thousand two hundred forty", "four thousand two hundred forty one", "four thousand two hundred forty two", "four thousand two hundred forty three", "four thousand two hundred forty four",
  "four thousand two hundred forty five", "four thousand two hundred forty six", "four thousand two hundred forty seven", "four thousand two hundred forty eight", "four thousand two hundred forty nine", "four thousand two hundred fifty",
  "four thousand two hundred fifty one", "four thousand two hundred fifty two", "four thousand two hundred fifty three", "four thousand two hundred fifty four", "four thousand two hundred fifty five", "four thousand two hundred fifty six",
  "four thousand two hundred fifty seven", "four thousand two hundred fifty eight", "four thousand two hundred fifty nine", "four thousand two hundred sixty", "four thousand two hundred sixty one", "four thousand two hundred sixty two",
  "four thousand two hundred sixty three", "four thousand two hundred sixty four", "four thousand two hundred sixty five", "four thousand two hundred sixty six", "four thousand two hundred sixty seven", "four thousand two hundred sixty eight",
  "four thousand two hundred sixty nine", "four thousand two hundred seventy", "four thousand two hundred seventy one", "four thousand two hundred seventy two", "four thousand two hundred seventy three", "four thousand two hundred seventy four",
  "four thousand two hundred seventy five", "four thousand two hundred seventy six", "four thousand two hundred seventy seven", "four thousand two hundred seventy eight", "four thousand two hundred seventy nine", "four thousand two hundred eighty",
  "four thousand two hundred eighty one", "four thousand two hundred eighty two", "four thousand two hundred eighty three", "four thousand two hundred eighty four", "four thousand two hundred eighty five", "four thousand two hundred eighty six",
  "four thousand two hundred eighty seven", "four thousand two hundred eighty eight", "four thousand two hundred eighty nine", "four thousand two hundred ninety", "four thousand two hundred ninety one", "four thousand two hundred ninety two",
  "four thousand two hundred ninety three", "four thousand two hundred ninety four", "four thousand two hundred ninety five", "four thousand two hundred ninety six", "four thousand two hundred ninety seven", "four thousand two hundred ninety eight",
  "four thousand two hundred ninety nine", "four thousand three hundred", "four thousand three hundred one", "four thousand three hundred two", "four thousand three hundred three", "four thousand three hundred four",
  "four thousand three hundred five", "four thousand three hundred six", "four thousand three hundred seven", "four thousand three hundred eight", "four thousand three hundred nine", "four thousand three hundred ten",
  "four thousand three hundred eleven", "four thousand three hundred twelve", "four thousand three hundred thirteen", "four thousand three hundred fourteen", "four thousand three hundred fifteen", "four thousand three hundred sixteen",
  "four thousand three hundred seventeen", "four thousand three hundred eighteen", "four thousand three hundred nineteen", "four thousand three hundred twenty", "four thousand three hundred twenty one", "four thousand three hundred twenty two",
  "four thousand three hundred twenty three", "four thousand three hundred twenty four", "four thousand three hundred twenty five", "four thousand three hundred twenty six", "four thousand three hundred twenty seven", "four thousand three hundred twenty eight",
  "four thousand three hundred twenty nine", "four thousand three hundred thirty"
];
const COUNT = NUMWORDS[PAGES.length] || String(PAGES.length);
/* The hub speaks for the whole cluster, so the day it says its answers were
   checked is the newest date any of them carries — not the day the first
   hundred were written. */
const HUB_DATE = PAGES.map(p => p.date || TODAY).sort().pop();
const COUNT_CAP = COUNT.charAt(0).toUpperCase() + COUNT.slice(1);

/* ---------------- validation ---------------- */
const seenSlug = {};
PAGES.forEach(p => {
  if (seenSlug[p.slug]) bad("duplicate slug " + p.slug);
  seenSlug[p.slug] = 1;
  if (!p.title || p.title.length > 75) bad(p.slug + ": title length " + (p.title || "").length);
  if (!p.desc || p.desc.length < 90 || p.desc.length > 200) bad(p.slug + ": description length " + (p.desc || "").length);
  if (!p.short || p.short.length !== 3) bad(p.slug + ": needs three short-answer lines");
  if (!p.faq || p.faq.length < 3) bad(p.slug + ": needs at least three FAQ rows");
  if (!p.links || p.links.length < 2) bad(p.slug + ": needs at least two related links");
  (p.links || []).forEach(l => {
    const file = l.h.replace(/^\//, "");
    const target = l.h.endsWith("/") ? path.join(ROOT, file, "index.html") : path.join(ROOT, file);
    /* an answer may link a sister answer that this same run writes, so a
       /qa/ page in PAGES counts as a target even before it is on disk. */
    const sister = PAGES.some(q => l.h === "/qa/" + q.slug + ".html");
    if (!fs.existsSync(target) && !sister) bad(p.slug + ": link target missing " + l.h);
    if (!l.t || !l.d) bad(p.slug + ": link needs a title and a description (" + l.h + ")");
  });
  /* the ticker and holder counts stay off these pages (see the data header) */
  const whole = JSON.stringify(p);
  if (whole.indexOf("$AUTOCAT") !== -1) bad(p.slug + ": carries the $AUTOCAT ticker");
});
if (problems) { console.log("\n" + problems + " problem(s); nothing written."); process.exit(1); }
console.log("data ok: " + PAGES.length + " answers");

/* ---------------- helpers ---------------- */
function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
/* [[label|/path/]] becomes an anchor; everything else in a paragraph is
   already the small set of inline tags the data file writes (<code>, <b>,
   <i>, <sup>, <em>). */
function inline(s) {
  return String(s).replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,
    (m, label, href) => '<a href="' + href + '">' + label + "</a>");
}
/* a card on the hub carries one plain sentence: the inline tags the answer
   pages use (<code>, <b>) would print as text there, so they come off. */
function plain(s) {
  return esc(String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"'));
}
function codeBlock(code) {
  if (!code || !code.lines) return "";
  const escCode = l => String(l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return "      <pre><code>" + code.lines.map(escCode).join("\n") + "</code></pre>";
}
/* ---------------- ⚡ fast trade & snipe ----------------
   2026-12-11: the /qa/ answers join the 578 pages that already carry the four
   desks (scan/, errors/, glossary/, compare/, guides/). The four URLs, the
   order, the classes, the "Referral" tag and the ft-note sentence are copied
   character for character from that block — the same shape and the same
   disclosure an audit finds on every other page, not a second variant. Only
   ft-sub is this family's own line, the way each of those families writes
   its own. Links open in a new tab with rel="sponsored noopener noreferrer"
   so the commercial relationship is machine-readable as well as printed. */
const REF = [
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
function fastTrade() {
  return `    <!-- ======================= ⚡ FAST TRADE & SNIPE ======================= -->
    <section class="fasttrade" aria-label="Fast Trade and Snipe">
      <div class="ft-head">
        <p class="ft-k"><span class="dot" aria-hidden="true"></span>⚡ Fast Trade &amp; Snipe</p>
        <p class="ft-sub">Read the answer, then trade it on the desk you already use.</p>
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

/* ---------------- the A-ADS sponsor row ---------------- */
/* 2026-12-12: the same unit and iframe the /dev/, /alternatives/, /cheatsheets/
   and /errors/ pages run, after the page's own content and above the footer,
   so nothing a visitor came for is covered. The markup is copied character for
   character from tools/build-errors-pages.js so an audit of the site finds one
   shape rather than a fifth variant. */
function sponsorRow() {
  return `<!-- ============ 💰 Sponsor row · A-ADS adaptive unit 2464504 ============
     The same unit and iframe the /dev/ tool pages run, after the page's own
     content and above the footer, so nothing a visitor came for is covered. -->
<section class="acsp-row" data-sponsor="aads-2464504" aria-label="Advertisement">
  <span class="acsp-tag">Advertisement</span>
  <!-- BEGIN AADS AD UNIT 2464504 -->
  <div class="acsp-slot" id="aads-unit-2464504">
    <iframe data-aa='2464504' src='//acceptable.a-ads.com/2464504/?size=Adaptive' style='border:0; padding:0; height:auto; overflow:hidden;display:block;margin:auto' title="Sponsor banner" scrolling="no"></iframe>
  </div>
  <!-- END AADS AD UNIT 2464504 -->
</section>`;
}

/* The date a page's evidence was read, in the long form the copy uses.
   2026-12-12: the ten answers added after the first hundred were run on that
   day, so their page says so; every earlier page keeps the sentence it had. */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];
function longDate(iso) {
  if (!iso) return "10 December 2026";
  const [y, m, d] = iso.split("-").map(Number);
  return d + " " + MONTHS[m - 1] + " " + y;
}

function head(p) {
  const url = SITE + "/qa/" + p.slug + ".html";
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
        datePublished: p.date || TODAY,
        /* 2026-12-12: a page whose facts were corrected after it was answered
           says so, without moving datePublished or rewriting the other
           ninety-nine pages' dateModified on the way past. */
        dateModified: p.modified || p.date || TODAY,
        breadcrumb: { "@id": url + "#breadcrumb" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AutoCat", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Q&A", item: SITE + "/qa/" },
          { "@type": "ListItem", position: 3, name: p.question, item: url }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: p.faq.map(f => ({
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
<meta name="autocat-build" content="2026-12-20-qa140a">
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
<link rel="stylesheet" href="qa.css">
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
      <a href="/qa/"${on("/qa/")}>Q&amp;A</a>
      <a href="/dev/"${on("/dev/")}>Free tools</a>
      <a href="/guides/"${on("/guides/")}>Guides</a>
      <a href="/scan/"${on("/scan/")}>Token scans</a>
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
      <a href="/qa/">Q&amp;A</a>
      <a href="/dev/">Free tools</a>
      <a href="/guides/">Guides</a>
      <a href="/glossary/">Glossary</a>
      <a href="/about.html">About</a>
      <a href="/contact.html">Contact</a>
      <a href="/privacy.html">Privacy</a>
      <a href="/terms.html">Terms</a>
${newsNav()}
    </nav>
  </div>
</footer>`;
}

function disclaimer(p) {
  if (p.group === "solana") {
    return `<p class="disclaimer-box"><b>Not financial advice.</b> This page is an educational read of free public data about Solana accounts. It is not a recommendation to buy, sell or hold anything, and it cannot see off-chain agreements or anyone's intent. Crypto assets are extremely volatile and you can lose everything you put in. Verify every mint address yourself before you swap. Figures quoted here were read on ${longDate(p.date)} and public state changes; re-run the call before you rely on a number. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>`;
  }
  if (p.group === "crypto") {
    return `<p class="disclaimer-box"><b>Not financial advice.</b> This page is an educational read of public chain data and published wallet and exchange documentation. It is not a recommendation to buy, sell or hold anything, and it cannot see off-chain agreements or anyone's intent. Crypto assets are extremely volatile and you can lose everything you put in. Verify every address, contract and memo field yourself before you send. Figures quoted here were read on ${longDate(p.date)} and can change; check the chain or the venue's own help page before you rely on a number. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>`;
  }
  if (p.group === "browser" || p.group === "windows") {
    return `<p class="disclaimer-box"><b>Scope.</b> This page explains how Windows, Chrome and Edge behave in the builds named, and the error codes, commands and settings were checked against Microsoft's and the Chromium project's documentation on ${longDate(p.date)}; another Windows build, policy or browser version can differ, so confirm the setting on your own machine. Nothing here asks you to send a password, a recovery phrase or a payment — the AutoCat tools linked are static HTML files that run in your tab. See <a href="/terms">Terms</a> and <a href="/privacy">Privacy</a>.</p>`;
  }
  return `<p class="disclaimer-box"><b>Scope.</b> This page explains how one standard behaves in the engines named, and every example was run or read on ${longDate(p.date)}; another implementation, version or provider can differ, so check the behaviour on your own runtime. The AutoCat tools linked here are static HTML files that do their work in your tab — there is no upload endpoint and no account behind them. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>`;
}

/* 2026-12-23: the per-answer <li> is the same string on every other page, so
   it is built (and escaped) once per answer instead of 4,099 times per page.
   With 4,100 answers that was 33 million esc() calls per build; the output
   is byte-for-byte the same. */
const CROSS_LI = new Map();
function crossLi(x) {
  let s = CROSS_LI.get(x.slug);
  if (s === undefined) {
    s = `        <li><a href="/qa/${x.slug}.html">${esc(x.shortQ)}<em>${esc(x.tag)}</em></a></li>`;
    CROSS_LI.set(x.slug, s);
  }
  return s;
}
function crossLinks(p) {
  const others = PAGES.filter(x => x.slug !== p.slug);
  return `<section class="cross" aria-label="The other answers">
      <h2>The other answers</h2>
      <ul>
${others.map(crossLi).join("\n")}
        <li><a href="/qa/">All ${COUNT}, on the Q&amp;A hub<em>One page per question</em></a></li>
      </ul>
    </section>`;
}

function relatedBlock(p) {
  return `<section aria-labelledby="h-related">
      <h2 id="h-related">${p.group === "crypto" || p.group === "browser" || p.group === "windows" ? "Related answers and tools" : "The free tool that does this"}</h2>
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
    out += `      <table>\n        <thead><tr>${b.table.head.map(h => `<th>${inline(h)}</th>`).join("")}</tr></thead>\n        <tbody>\n`;
    b.table.rows.forEach(r => { out += `          <tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>\n`; });
    out += `        </tbody>\n      </table>\n`;
  }
  /* 2026-12-12: a paragraph that belongs under the table or the code, the
     way the /cheatsheets/ builder already renders one. No page used it
     before, so adding it changes no other file. */
  (b.after || []).forEach(t => { out += `      <p>${inline(t)}</p>\n`; });
  if (b.note) out += `      <div class="note"><p>${inline(b.note)}</p></div>\n`;
  if (b.warn) out += `      <div class="warn"><p><b>Careful.</b> ${inline(b.warn)}</p></div>\n`;
  return out;
}

function page(p) {
  const url = SITE + "/qa/" + p.slug + ".html";
  return `${head(p)}
<body>

${header("/qa/")}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><a href="/qa/">Q&amp;A</a><span class="sep">/</span><span>${esc(p.shortQ)}</span>
    </nav>

    <p class="lg-eyebrow">Q&amp;A · ${esc(p.tag)}</p>
    <h1>${inline(p.question)}</h1>
    <p class="lg-meta">Answered ${longDate(p.date)} · ${p.group === "solana" ? "free public data · no wallet, no sign-up" : p.group === "crypto" ? "read from public chain data and docs · no wallet, no sign-up" : "every example run, not remembered · nothing uploaded"} · <a href="/qa/">all ${COUNT} answers</a></p>
    <p class="lg-lede">${inline(p.lede)}</p>

    <!-- ======================= THE SHORT ANSWER ======================= -->
    <section class="answer" aria-labelledby="h-answer">
      <p class="answer-k">The short answer</p>
      <h2 id="h-answer">${inline(p.shortQ)}</h2>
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
      <h2 id="h-faq">Questions that follow this one</h2>
${p.faq.map((f, i) => `      <details${i === 0 ? " open" : ""}>
        <summary>${esc(f.q)}</summary>
        <p>${inline(f.a)}</p>
      </details>`).join("\n")}
    </section>

${crossLinks(p)}

${tgbDetailCta()}

${fastTrade()}

${disclaimer(p)}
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
   Playbook #06, and the line the rules draw around it: the 130 answer pages
   are sealed on purpose (tests/qa-pages.test.js: "the only outbound links are
   the four desks"), because a reader who searched for a Buffer error should
   not meet a coin brand. The hub is not inside that rule, and the hub is the
   one page all 130 link to, so the door goes here and only here. Tag
   web_qa_hub is its own field precisely because the pages cannot carry one. */
function tgbCta() {
  return `    <!-- ======================= TELEGRAM BOT CTA ======================= -->
    <section class="tgb" aria-label="Open this in the Telegram bot">
      <p><b>🤖 The same answers, without the search box.</b> One bot, 30 commands and 176 free tools: format JSON, decode a JWT, parse a cron line or make a QR code in the chat. Free, no wallet, no sign-up.</p>
      <div class="tgb-row">
        <a class="tgb-go" data-tgbot href="https://t.me/autocat_sol_ai_bot?start=web_qa_hub" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="tgb-grp" data-tgbot href="https://t.me/autocat_sol_ai_bot?startgroup=true" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the bot CTA on the 130 answer pages (2026-12-18, 1218r) --
   Until today the 130 detailed answers had no way off the page but the four
   referral desks: the hub carried the door and the answers did not. The
   block is the same .tgb component, placed before the card, and it reuses
   the hub's existing worker tag web_qa_hub (no worker change needed).*/
function tgbDetailCta() {
  return `    <!-- ======================= TELEGRAM BOT CTA ======================= -->
    <section class="tgb" aria-label="Open this in the Telegram bot">
      <p><b>One tap: paste any Solana address into the bot.</b> Three seconds later you get the market panel and the RugCheck summary — 30 commands, free, no wallet, no sign-up.</p>
      <div class="tgb-row">
        <a class="tgb-go" data-tgbot href="https://t.me/autocat_sol_ai_bot?start=web_qa_hub" target="_blank" rel="noopener noreferrer">Open the AutoCat bot ↗</a>
        <a class="tgb-grp" data-tgbot href="https://t.me/autocat_sol_ai_bot?startgroup=true" target="_blank" rel="noopener noreferrer">➕ Add to a group ↗</a>
      </div>
    </section>`;
}

/* ---------------- the hub ---------------- */
function hub() {
  const url = SITE + "/qa/";
  const groups = [
    ["developer", "Developer long tail", "Questions about a standard that behaves differently from what its name suggests."],
    ["solana", "Solana in practice", "Questions about public on-chain state, answered from the RPC rather than from a chart."],
    ["crypto", "Crypto wallets and transfers", "Errors that show up in a wallet or across a chain: wrong networks, missing memos, nonces and recovery phrases."],
    ["browser", "Browser errors · Chrome, Edge and the web", "The codes Chrome and Edge show when a page fails: timeouts, TLS, DNS, crashes, certificates, redirects and permissions."],
    ["windows", "Windows · PC troubleshooting", "Windows 11 and 10 errors people search every day: the Korean IME, 0x80070005, updates, SFC/DISM, disks, printers and profiles."]
  ];
  /* One copy of the hub FAQ: the FAQPage graph and the visible section
     both read it, so the answer a visitor sees is the answer a crawler
     reads (Google drops FAQ rich results whose text is not on the page). */
  const HUB_FAQ = [
    { q: "What is this Q&A page?", a: COUNT_CAP + " questions developers search often enough that an answer deserves a page rather than a comment: a cron line that fires 288 times a day where 24 were meant and a day-field rule that ORs instead of ANDs, a 401 that must carry a challenge and the 403 a client must not retry, a key JSON.stringify drops where the same value becomes null inside an array, a curl command whose -d turned a read into a POST, a greedy quantifier that ate the whole line, a JSON ID that changes after parsing and a token amount that loses its last digits, a JWT whose time claims are in milliseconds or in local time, a CORS preflight that comes back 404, a space that travels as %20 in one place and as + in another, a Base64 padding rule, a millisecond value in a seconds field, a UUID built from Math.random(), a Solana mint authority and freeze authority that can be read without a wallet, a priority fee charged on the compute limit rather than on the compute used, a Token-2022 transfer fee, a set of bundled wallets that looks like forty buyers, a 429 whose Retry-After arrives as a date, a 502 that hides a POST the upstream already stored, an Excel CSV that needs three bytes before its Korean text, a caret that behaves like a tilde until 0.0.z, and a Solana batch that spends one method unit instead of a hundred, who keeps the priority fee since SIMD-0096, why a Base58 address has no checksum, why a token account now costs 754,475 lamports, how one SetAuthority signature hands over a token account, how a Deno URL runs a Solana MCP server with nothing installed, why a v0 transaction needs an address lookup table to fit under 1,232 bytes, why a blockhash dies after 150 blocks, which commitment level to poll, how an associated token account is derived and why two exist, why a Token-2022 balance will not swap, when a Jito tip buys something a priority fee cannot, why a simulation disagrees with the chain, why getProgramAccounts returns half a gigabyte, why an alg:none token verifies, why a six-field cron line fires on the wrong clock, why a WHERE clause turns a LEFT JOIN into an inner join, why one comma breaks a CSV import, why btoa() throws on Korean text, why a random primary key slows inserts, and why a 304 has no body. The last fifteen add a confirmed transaction whose getTransaction is null or -32015, the instruction index inside InstructionError, a wallet's accounts split across two token programs, the nonce advance that has to be instruction zero, the 100-key ceiling on getMultipleAccounts, the lamports a mint holds that are not its supply, decimals against uiAmountString, the date-only string that parses as UTC, COUNT(column) against COUNT(*), unquoted variables that split and glob, the hashes a rebase rewrites, sort() without a comparator, await inside forEach, toFixed on 1.005, and the lastIndex a /g regex keeps between calls. The last twenty add the mint's supply at byte 36 against a real hexdump, a signature walk where before and until do different jobs, an 866-byte mint that costs 699 bytes compressed and 2,199 parsed, a v0 index that lands on the 18th readonly lookup key, the twelve bytes of a transfer and the fee that makes a balance delta lie, a memo budget of 1,028 bytes against 342 Korean characters, getSlot 21,992,036 ahead of getBlockHeight, -32007 against null from getBlockTime, the account-type byte at 165 that makes a Token-2022 account 187 bytes, slotIndex inside 432,000, integer keys sorted ahead of strings and the 2^32 - 1 that is not one, Promise.all rejecting in 21 ms while its other promises ran to 100, twelve values through structuredClone and a JSON round trip, a defaultdict read that inserts, NULLs that sort first in SQLite and last in PostgreSQL, a LIMIT that changes its row after a delete, 301 and 302 turning a POST into a GET where 307 and 308 do not, a chunked body of 3 bytes then 2, a commit on no branch, and eleven failures set -e ignores. The last twenty close the set: the four ComputeBudget tags and the bytes behind them, a fee that is 5,000 lamports for every signature and the block that proves it, the three message-header bytes that decide who signs, the 165 bytes of a token account read field by field, TransferChecked against Transfer, the eight-byte Anchor discriminator verified against sha256, a 432,000-entry leader schedule, a prioritization-fee sample that is zero in 129 of 150 slots, a version 1 transaction whose fee lives in the message, and the 238 failures inside a block of 523; then fs.readFile against a stream measured in RSS, fetch with and without a signal, a Python default argument that is one object for the life of the process, [ against [[, -s -S and -f in curl, revert against reset --soft, a JOIN that triples a SUM, a microtask chain that delays a 0 ms timer by 25 ms, a regex that quadruples every two characters, and UNION against UNION ALL. The ten added on 12 December close the file-system and signal gaps: EISDIR with no path field at all, EACCES behind an untraversable parent, the SIGQUIT a bash background job ignores, timeout's 137 on KILL against 124 on everything else, the 131,072-byte ceiling on one argument, 206 against 416 and the Content-Range each owes, at(-1) against [-1], the new hash a cherry-pick gets, the NULL that empties a NOT IN, and the execute bit a directory needs. The ten added later on 12 December read the runtimes' own defaults: a __proto__ key that JSON.parse keeps as data and a merge writes onto Object.prototype, an uninitialised Buffer that is a slice of a shared 8 KB slab, join against resolve, a pipeline's subshell, three reset modes and the reflog behind them, a WAL checkpoint a reader blocks at busy=1, a dict that may not change size while it is walked, a symlink target read from the link's own directory, HAVING after the grouping WHERE never saw, and json.dumps escaping Korean into u-escapes. The ten added for one hundred and thirty close the runtime-defaults series: an Object.freeze that stops at one plane, a require() cache that never re-reads the file, a slice of a list of lists that still shares its rows, an empty bash array under set -u that answers ${arr[0]} with an error and \"${arr[@]}\" with nothing, a git stash that leaves untracked files in the tree, a UNIQUE column that accepts any number of NULLs, the one-second wait a client spends on an unanswered Expect: 100-continue, a hard link that outlives the name deleted beside it, a write() that returns false without losing a byte, and an int that is one object at 256 and two at 257. The ten added on 20 December 2026 answer the errors that turn up in a wallet rather than in a file: a Solana keypair JSON that is 64 bytes because the 32-byte seed has its public key appended, wrapped SOL and the SyncNative instruction that sets its amount, AccountLoadedTwice when a version-0 lookup table repeats a static key, the rent-exempt minimum that decides how much of a SOL balance can leave a wallet, a token Phantom calls Unknown because its Metaplex metadata is missing or broken, a Phantom transaction dropped before its blockhash expired, USDT sent over the wrong network, an exchange deposit that arrived without its memo or tag, MetaMask's nonce too low and replacement transaction underpriced, and the 4-bit checksum hidden in the last word of a 12-word BIP-39 phrase. Each answer opens with the short version, then shows the code or the numbers behind it. The thirty added later on 20 December 2026 move to the desktop and the browser: the Korean IME's 한/영 switch and the full-width letters like ｗａｋｅ that a stray shortcut turns on, a stuck Ctrl key and Sticky Keys, Chrome and Edge's ERR_CONNECTION_TIMED_OUT, ERR_SSL_PROTOCOL_ERROR, DNS_PROBE_FINISHED_NXDOMAIN, STATUS_ACCESS_VIOLATION, Aw Snap, Your connection is not private, ERR_CACHE_MISS, ERR_TOO_MANY_REDIRECTS, WebGL not supported, a blocked microphone or camera, a failed download, a corrupted extension and the localStorage QuotaExceededError, then the Windows errors people search every week: 0x80070005, 0x80070002, 0x800f0922, SFC and DISM, the FAT32 4 GB file limit, a file held open by another program, 0xc000007b, 0xc0000142, SmartScreen's Windows protected your PC, the User Profile Service sign-in failure, printer error 0x0000011b, network folder 0x800704cf and a write-protected disk. The thirty crypto answers added later on 20 December 2026 cover Solana accounts and Phantom (balance, popup, hidden tokens, swaps, sending), Ledger blind signing and TransportError, unstake epochs, the official USDC and USDT mints, airdrop claims, Solscan Not Found, the closed devnet faucet's HTTP 410, WalletConnect and seed-phrase derivation paths; MetaMask's execution reverted, gas estimation, insufficient funds, chain ID and missing-token errors; Uniswap EXPIRED, PancakeSwap INSUFFICIENT_OUTPUT_AMOUNT, out-of-gas Ethereum, exchange congestion, minimum deposits, pending Coinbase withdrawals, stuck Bitcoin with RBF and CPFP, Tron OUT_OF_ENERGY, Arbitrum's seven-day withdrawal and crypto sent to the wrong address. The last fifty close the set with the edges after the basics: Raydium CLMM ranges, Orca Whirlpool tick arrays, Kamino vault withdrawals, MarginFi health, Jito and Marinade delayed unstake, Pyth stale prices, Metaplex Core freezes, Tensor bid pools, Magic Eden listings, Token-2022 permanent delegates and non-transferable mints, getProgramAccounts restrictions, WebSocket drops, durable nonce reuse, Ledger USB HID in Phantom, Backpack sessions, Jupiter DCA and Perps and pump.fun comment moderation; then Wormhole, LayerZero, Stargate and Across bridges, Binance P2P appeals and ADL, OKX margin, Bybit copy trading, KuCoin, Gate.io, Coinbase, Kraken, Upbit and Bithumb rules, MetaMask Snaps, Rabby simulation, Safe threshold and nonce, EIP-1559 base fee, EIP-712 domains, Ethereum validator exits, Lido, EigenLayer and Pendle, Hyperliquid, TON Jettons, Ordinals dust and RBF, setApprovalForAll drainers and exchange API key whitelists. The last fifty, taking the cluster to three hundred and fifty, add Drift perp margin and liquidation, Sanctum Infinity swaps, Squads thresholds, Solana Blinks and Actions, the Helius DAS asset lookup, QuickNode rate limits, Anchor IDL accounts, SPL Governance vote weight, BONKbot slippage and Trojan MEV Protect; then Photon priority fees, BullX limit orders, DexScreener token info, RugCheck top holders, the sol-incinerator burn scam, Jupiter rent, a frozen Phantom extension, Solflare staking rewards, the Ledger Solana app update and pump.fun dev-sold warning; then GMX V2 execution fees, dYdX v4 deposits, Ethena USDe cooldown, the Sky USDS upgrade, Curve 3pool imbalance, 1inch Fusion expiry, CoW Swap pending orders, Polymarket USDC.e, zkSync Era, Starknet account deployment, Scroll, Linea and Blast claims, Circle CCTP from Solana to Base; then Coinbase smart-wallet passkeys, Trust Wallet BNB Beacon migration, Exodus Bitcoin fees, Bitget risk control, MEXC assessment zone, HTX KYC limits, Korbit and Coinone KRW rules, EIP-7702 delegation sweeps, FIFO cost basis, Koinly sync gaps, tampered hardware-wallet seeds, clipboard hijackers, and the Discord and Telegram verification scams. The fifty added last, taking the cluster to four hundred, add Solana Mobile's Seed Vault, Phantom's in-app browser, Solflare burner wallets, Backpack Mad Lads staking, Meteora DLMM and Dynamic Vault, Phoenix's CLOB, Zeta margin, Parcl's 30-day LP lock, Tensor compressed NFTs, pump.fun King of the Hill, Raydium CPMM pool creation, dropped Jito bundles, Blinks on X, token metadata update authority, SNS and AllDomains .sol renewal, the devnet airdrop rate limit, keypair permissions and frozen USDC accounts; then Bitcoin Taproot deposits and Lightning force closes, Electrum and Sparrow, EIP-4844 blob fees, Arbitrum Stylus, Base smart-wallet gas, Morpho, Compound v3, Yearn v3, wstETH, Rocket Pool, Frax sfrxETH, Wormhole NTT and deBridge DLN; and finally Jumper and THORChain, CCIP, Binance Earn, OKX Web3, Bybit UTA, Kraken's API nonce, Gemini holds, Crypto.com memo, MetaMask bridging, Phantom multichain gas, Revoke.cash, address poisoning, malicious extensions and SIM swaps. The fifty added last, taking the cluster to four hundred and fifty, add Orca Whirlpool rewards, Raydium OpenBook markets, Kamino Lend liquidity, Drift subaccounts, MarginFi withdrawal health, Sanctum LST discounts, Magic Eden escrow, Tensor collection bids, Ledger 0x6985 and Sign in with Solana; then stake rent, Mobile Wallet Adapter, lookup table close, token-program ownership, CLI genesis hashes, Anchor deploy IDs, Token Metadata updates, Helius webhooks, priority fee estimates and a closed validator; and finally Bitcoin relay fees, unconfirmed UTXOs, Bitcoin Core wallets, the dust limit, USDT zero approvals, Uniswap STF and liquidity, fee-on-transfer tokens, ERC-4337 AA21, nonce too high, Etherscan bytecode, Arbitrum retryable tickets and OP Stack deposits, Polygon PoS checkpoints, Bybit, OKX, Upbit, Coinbase, Trezor Bridge and Crypto.com limits, recovery scams, fake Ledger Live and wallet APKs, the Ledger PIN wipe, ENS reverse records, MEV sandwiches, zkSync fees, VPN region blocks and geth keystore passwords. The fifty added last on 20 December 2026, taking the cluster to five hundred, cover Moonshot migration, pump.fun creator fees, Blink domain verification, Jupiter Perps requests, Solflare RPC failures, Jito Restaking cooldowns, Solana Pay QR expiry, OpenBook orders, staking activation and browser RPC CORS; then Jupiter DCA and limit-order cancels, Squads and SPL Governance proposals, DexScreener indexing, Kamino borrow limits, Meteora DLMM slippage, Solflare and Phantom password recovery and stake lockups; then Bitcoin Runes, Ordinals inscriptions and BRC-20 transfers, TON storage fees, Sui staking epochs, opBNB and Base bridge withdrawals, Arbitrum fees, Ethereum slashing and withdrawal credentials, ERC-4626 inflation, Uniswap v4 pools and hooks, EIP-55 checksums, EIP-2612 permits and Cosmos unbonding; then Aptos accounts, the Axelar bridge, Upbit KRW account names, KuCoin and MEXC deposits, Coinbase verification, Kraken limits, HTX whitelists, OKX security holds, pig-butchering and money-mule job scams, fake support, search-ad wallet phishing, tainted USDT freezes and fake staking withdrawal fees. The three hundred added on 21 December 2026, taking the cluster to eight hundred, cover Phantom and Solflare exports, imports, networks and RPC settings, SPL and Token-2022 token creation and authorities, Jupiter, Raydium, Orca, Meteora, pump.fun and Moonshot trading, Solana staking, lending, multisig and DAO tooling; Bitcoin fees, PSBTs, Lightning and Taproot, Ethereum gas, staking and EVM internals, L2 rollups, bridges and restaking, Cosmos, Polkadot, Cardano, NEAR, TRON, Avalanche, TON and Algorand; exchange deposits, withdrawals, KYC, API keys, 2FA and fees, seed-phrase and phishing security, Ledger, Trezor, Keystone and Coldcard hardware questions, and the common crypto scams. The three hundred added later on 21 December 2026, taking the cluster to eleven hundred, cover Jupiter routing and fees, Raydium, Orca and Meteora liquidity positions, impermanent loss and LP math, Jito tips and bundles, Solana priority fees and local fee markets, and JitoSOL, Marinade, bSOL and Sanctum LSTs; pump.fun, LetsBonk, LaunchLab, Moonshot and Meteora launchpads, sniper, bundler and insider wallets, Token-2022 extensions, honeypot and liquidity checks, holder clusters, RugCheck, DexScreener, GMGN, Photon and Bubblemaps; perpetual futures funding, margin and liquidation on Binance, Bybit, OKX, Hyperliquid, Drift, dYdX and GMX; airdrop points, sybil filters and claims; and stablecoins — USDC, USDT, USDe, PYUSD, FDUSD, DAI, USDS, GHO and crvUSD — depegs, reserves, freezes and permit standards. The five hundred added last on 21 December 2026, taking the cluster to sixteen hundred, cover Solana developer and RPC operations (getTokenAccountsByDelegate, getSupply, getVoteAccounts, getClusterNodes, getEpochSchedule, getBlockProduction, getBlocks, getBlock, getBlockCommitment, getSignatureStatuses, getGenesisHash, getHealth, getVersion, getSlotLeaders, getTransactionCount, minContextSlot, unitsConsumed, WebSocket subscriptions, @solana/kit, versioned transactions, address lookup tables, System Program accounts and seeds, PDAs and bumps, CPI signer seeds, Anchor accounts and events, program deployment, solana-test-validator and LiteSVM, SBF toolchain errors, BorshIoError, Helius and Solscan data APIs), Token-2022 and SPL Token extensions (transfer fees, interest-bearing and scaled UI amounts, token groups, pausable, permissioned burn, CPI Guard, embedded metadata, transfer hooks, confidential transfers, required memos, reallocation, soulbound mints, permanent delegates), Metaplex Core, Candy Machine and Bubblegum, native stake and vote accounts, Kamino, MarginFi, Pyth pull oracles, Switchboard On-Demand, Sanctum and Jito Restaking, EVM wallet and contract errors (EIP-1193 codes 4001 to 4902, ethers, viem, wagmi, Hardhat, Foundry, Etherscan, Uniswap V2 to v4, Aave V3, Compound v3, OpenZeppelin and Solidity errors, Panic codes, contract size, stack too deep, ERC-4337 AA codes and paymasters, MEV-Boost, PBS, Flashbots Protect, MEV Blocker and MEV-Share), exchange API error codes on Binance, OKX, Bybit, Upbit, Bithumb and Kraken, fiat on-ramps, crypto cards, merchant payments, Solana Pay and Lightning, Bitcoin mining, pools and difficulty, Bitcoin and Ethereum nodes, Ethereum and Solana validator operations, and crypto tax and portfolio accounting for Korea, the US, the UK, Japan, Germany, Australia, Canada, Portugal, France, the EU, Singapore, UAE and Hong Kong. The five hundred added on 22 December 2026, taking the cluster to twenty-one hundred, cover crypto regulation and compliance (MiCA, the EU Transfer of Funds Regulation, the FATF travel rule, OFAC screening, the Korean FIU and DAXA rules, US SEC, CFTC and state licences, stablecoin laws, and the UK, Swiss, Australian, Canadian, Indian, Brazilian, Turkish, Nigerian and South African regimes), on-chain forensics and incident response (tracing, mixers, bridges, clustering, freeze requests, drainers, key compromise, SIM swaps, multisig recovery and reporting), tokenomics and exchange listings (FDV, unlocks, vesting, emissions, treasury, governance, liquidity, bonding curves, CEX and DEX listings, CoinMarketCap and CoinGecko data, delistings, market makers, and the Korean, Japanese, Hong Kong, Singapore, UAE, UK and US listing regimes), real-world assets and NFTs (tokenized Treasuries, funds, stocks, gold, real estate and private credit, ERC-3643 and ERC-1400, US Regulation D, S, A+ and Rule 144, ATS trading, proof of reserve, ERC-721 and ERC-1155, Metaplex Core, metadata storage, royalties, marketplace fees, NFT lending and liquidation, ERC-4907 rentals and ERC-6551 accounts), and AI agent payments and DePIN (x402 HTTP 402 payments, facilitators, USDC on Base and Solana, replay protection, spending limits, prompt injection, session keys, MCP tools, agent tokens, hotspots, mapping, GPU compute, storage, bandwidth sharing, sensors, proof of physical work, sybil resistance, 5G, EV charging, solar, IoT, mobility, VPN, CDN, inference, data labeling, robotics, space, drones, mesh, QoS and SLAs)." },
    { q: "Are the tools on these pages free?", a: "Yes. Every tool linked from an answer is a static HTML file on autocatsol.com that runs in your tab: no account, no key, no usage limit, and nothing pasted into it is uploaded. The Solana reads use public JSON-RPC and public APIs, so they need a network connection but no wallet." },
    { q: "How were the answers checked?", a: "Each answer was run or read on the day it names and says where the evidence came from: node output for the JSON and JWT examples, a walk of the calendar for the cron counts, and real getAccountInfo, getTokenLargestAccounts, getProgramAccounts and getMinimumBalanceForRentExemption responses from a public Solana RPC for the on-chain answers. The ten added on 20 December 2026 were read from mainnet and run on Node v22.14.0 the same day. The thirty browser and Windows answers added the same day quote Microsoft Learn, the Chromium error list and the relevant RFCs, with the code-point table run in Node v22.14.0. The crypto answers added on 20 December 2026 were read from Ethereum, BNB Smart Chain, Arbitrum and Tron public endpoints, mempool.space, the BIP-39 / SLIP-0010 derivation and the wallet vendors' and exchanges' own help pages the same day. The last fifty were read on 20 December 2026 from each protocol, bridge, exchange and wallet vendor's own documentation and public chain state. The last fifty were read on 20 December 2026 from the Solana Mobile, wallet, protocol, bridge and exchange documentation and public chain state. The fifty added last were read on 20 December 2026 from the Solana protocol and DeFi, Bitcoin, Ethereum, L2, exchange and wallet vendor documentation and public chain state. The three hundred added on 21 December 2026 were read the same day from wallet, protocol, exchange and hardware-vendor documentation and public chain state. The three hundred added later on 21 December 2026 were read the same day from DEX, launchpad, futures-exchange and stablecoin-issuer documentation and public chain state. The five hundred added last on 21 December 2026 were read the same day from Solana, EVM, exchange, payment, mining, node and tax documentation and public chain state. The five hundred added on 22 December 2026 were read the same day from MiCA and financial-regulator texts, forensic, incident-response, tokenomics, listing, real-world-asset, NFT, x402 and DePIN documentation and public chain state. If something has changed since, the contact page is the way to say so." },
    { q: "Can I quote an answer?", a: "Yes, with a link to the page. The short answer at the top of each page is written to be quoted as it stands; the code blocks are short enough to paste. Attribution to AutoCat with the URL is all that is asked." },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url + "#page",
        url: url,
        name: "Developer Q&A",
        description: HUB.desc,
        isPartOf: { "@id": SITE + "/#website" },
        inLanguage: "en",
        datePublished: TODAY,
        dateModified: HUB_DATE,
        breadcrumb: { "@id": url + "#breadcrumb" }
      },
      {
        "@type": "ItemList",
        "@id": url + "#list",
        name: COUNT_CAP + " long-tail answers",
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
          { "@type": "ListItem", position: 2, name: "Q&A", item: url }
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
  const cardsFor = g => `    <ul class="qa-grid">
${PAGES.filter(p => p.group === g).map(p => `      <li>
        <a class="qa-card" href="/qa/${p.slug}.html">
          <span class="tag">${esc(p.tag)}</span>
          <b>${esc(p.question)}</b>
          <span class="desc">${plain(p.short[0].t)}</span>
          <span class="go">Read the answer →</span>
        </a>
      </li>`).join("\n")}
    </ul>`;

  const hubFaqHtml = `      <h2 id="faq">Questions about this page</h2>
${HUB_FAQ.map(f => `      <details>
        <summary>${esc(f.q)}</summary>
        <p>${esc(f.a)}</p>
      </details>`).join("\n")}`;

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
<meta name="autocat-build" content="2026-12-20-qa140a">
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
<link rel="stylesheet" href="qa.css">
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
</head>
<body>

${header("/qa/", true)}

<main>
  <div class="wrap">
    <nav class="crumb" aria-label="Breadcrumb">
      <a href="/">AutoCat</a><span class="sep">/</span><span>Q&amp;A</span>
    </nav>

    <p class="lg-eyebrow">Q&amp;A · ${PAGES.length} answers · checked ${HUB_DATE}</p>
    <h1>${COUNT_CAP} questions, one page each</h1>
    <p class="lg-meta">Updated 21 December 2026 · free · no wallet, no sign-up · every answer links the tool that does the work</p>
    <p class="lg-lede">${inline(HUB.lede)}</p>

${groups.map(([g, label, line]) => `    <h2 class="group-h">${label} <span>${PAGES.filter(p => p.group === g).length}</span></h2>
    <p class="fine">${line}</p>
${cardsFor(g)}`).join("\n\n")}

    <article>
      <h2>Why these ${COUNT} sit on their own pages</h2>
      <p>Short-form Q&amp;A sites are a good idea with a bad failure mode: an account answers a few questions, gets flagged as promotional and stops being shown, and the answers go with it. The questions themselves do not go away — a search for why a JSON ID changes after parsing, or why a cron line fires forty times too often, is asked every day. Putting the answer on a page we control keeps it readable, citable and stable, and lets the answer carry the code that a comment box can never hold.</p>
      <p>The shape is the same on all ${COUNT}: the direct answer in two or three sentences, then the evidence — real parser output, real calendar counts, a real RPC response — then the free tool or guide that applies it. Nothing is asked for in return: no email, no account, no wallet.</p>

      <h2>How the evidence was gathered</h2>
      <ul>
        <li><b>Run, not remembered.</b> The JSON, JSON.stringify, JWT, structuredClone, promise and regex outputs were produced by Node v22.14.0 on 10 December 2026; the dict, defaultdict and SQL rows by CPython 3.12.16 with SQLite 3.46.1; the errexit table by bash 5.2.37 and dash; the redirect and chunked rows by a Node HTTP server on 127.0.0.1 read back with curl 8.14.1; the Expect: 100-continue timings against a raw TCP server read the same way; the detached-HEAD rows by a throwaway git repository on git 2.47.3; and the cron lists and counts are a walk of every minute of December 2026.</li>
        <li><b>Read from the source.</b> The Solana answers quote <code>getAccountInfo</code> with <code>jsonParsed</code>, <code>getTokenLargestAccounts</code>, <code>getSignaturesForAddress</code>, <code>getBlock</code>, <code>getBlocks</code>, <code>getBlockTime</code>, <code>getEpochInfo</code> and <code>getProgramAccounts</code> against a public mainnet RPC on 10 December 2026, and the rent deposit is that RPC's own <code>getMinimumBalanceForRentExemption</code> answer for a 165-byte account. The byte counts in the encoding answer are whole response bodies, not sizes a library reported.</li>
        <li><b>Named, with its limits.</b> Each page says what its check cannot prove. A null mint authority is not a verdict on a token; a bundle is not a rug by itself; a decoded token is not a trusted one.</li>
      </ul>

      <h2>Where to go next</h2>
      <div class="related">
        <a class="rel" href="/dev/json-formatter.html"><b>The tools these answers use</b><span>JSON formatter, JWT decoder, cron parser, Base64/URL, SQL, diff and Markdown — one HTML file each, nothing uploaded.</span></a>
        <a class="rel" href="/guides/"><b>Guides</b><span>Forty-seven step-by-step reads on Solana data: bundles, honeypots, authorities, holder distribution, slippage and MEV.</span></a>
        <a class="rel" href="/glossary/"><b>Glossary</b><span>Sixty terms in plain language, from authority renounced to token decimals.</span></a>
      </div>

${hubFaqHtml}
    </article>

${fastTrade()}

${tgbCta()}

    <p class="disclaimer-box"><b>Scope.</b> These answers explain how a standard or a public API behaves, and each one names the date its evidence was read. Another implementation, version or RPC provider can differ. Nothing here is financial advice, and nothing here is a security review of a token. See <a href="/terms.html">Terms</a> and <a href="/privacy.html">Privacy</a>.</p>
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

if (!fs.existsSync(QA)) fs.mkdirSync(QA);
PAGES.forEach(p => writeIfChanged(path.join(QA, p.slug + ".html"), canonicalHrefs(page(p))));
writeIfChanged(path.join(QA, "index.html"), canonicalHrefs(hub()));

console.log("\ndone: " + PAGES.length + " answer pages + hub (" + (CHECK_ONLY ? "check only" : "written") + ")");
