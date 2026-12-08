#!/usr/bin/env node
/* =====================================================================
   Adds one more question — with a link into the /guides/ or /compare/
   cluster — to the seven token pages people look up most (playbook
   #176-200), and adds the same question to that page's FAQPage JSON-LD
   so the search snippet and the visible page say the same thing.

     node tools/patch-popular-scan-faq.js            # patch in place
     node tools/patch-popular-scan-faq.js --check    # report only

   The seven pages are hand-written originals, so this is a patch pass and
   not a template: it is idempotent (the marker comment is the presence
   check), it never rewrites an existing question, and it re-parses the
   JSON-LD after every insert so a broken graph is caught here rather than
   in Search Console.

   The render of the same question on the /scan/ builder's generated pages
   lives in tools/build-scan-pages.js (USDC is the one generated page among
   the seven, so its copy sits in the builder's EXTRA_FAQ); the six
   hand-written pages below keep their own copy.
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SCAN = path.join(ROOT, "scan");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;
const MARKER = "<!-- ======================= FAQ: GUIDES ======================= -->";

const FAQ = {
  sol: {
    q: "What should I check on SOL besides the price?",
    html: "Three things decide the quality of an exit on SOL: liquidity across Orca, Raydium and Meteora, the stake flows that change how much SOL is liquid, and the 24h buy/sell tape. The <a href=\"/guides/calculate-amm-slippage-before-selling.html\">slippage guide</a> works the cost of a large exit out of the pool depth on this page, and the <a href=\"/compare/raydium-vs-jupiter-vs-orca.html\">Raydium vs Jupiter vs Orca comparison</a> shows which route carries the deepest pool.",
    text: "Three things decide the quality of an exit on SOL: liquidity across Orca, Raydium and Meteora, the stake flows that change how much SOL is liquid, and the 24h buy/sell tape. The slippage guide works the cost of a large exit out of the pool depth on this page, and the Raydium vs Jupiter vs Orca comparison shows which route carries the deepest pool."
  },
  bonk: {
    q: "Can I check BONK for a honeypot before buying?",
    html: "Yes, and it costs nothing. A honeypot check asks whether a sell can go through at all — freeze authority, a sell-side tax, a blacklist, or a pool that only answers buys. The <a href=\"/guides/how-to-check-solana-token-honeypot.html\">honeypot guide</a> walks the four mechanisms in the order they show up, and the risk table above prints the authority and flag fields they rely on.",
    text: "Yes, and it costs nothing. A honeypot check asks whether a sell can go through at all: freeze authority, a sell-side tax, a blacklist, or a pool that only answers buys. The honeypot guide walks the four mechanisms in the order they show up, and the risk table above prints the authority and flag fields they rely on."
  },
  wif: {
    q: "How do I spot a fake WIF page or address?",
    html: "Compare the mint, not the ticker. A lookalike replaces a letter, adds a word or ships a fresh pool behind a real chart. The <a href=\"/guides/how-to-spot-fake-solana-contract-address.html\">fake address guide</a> lists the four tells in the order they are cheapest to check, and the <a href=\"/compare/best-free-solana-rug-checker.html\">free checker comparison</a> says which free reads print the mint for you.",
    text: "Compare the mint, not the ticker. A lookalike replaces a letter, adds a word or ships a fresh pool behind a real chart. The fake address guide lists the four tells in the order they are cheapest to check, and the free checker comparison says which free reads print the mint for you."
  },
  pengu: {
    q: "Who are the insider-linked wallets on PENGU?",
    html: "RugCheck's graph links wallets that share funding or transfer history, and on a token distributed at launch much of that graph is the launch itself rather than a hidden team. The <a href=\"/guides/read-solana-token-holder-distribution.html\">holder distribution guide</a> explains what a top-holder table can and cannot show, and the <a href=\"/compare/autocat-vs-bubblemaps.html\">AutoCat vs Bubblemaps comparison</a> puts both cluster maps on the same mint.",
    text: "RugCheck's graph links wallets that share funding or transfer history, and on a token distributed at launch much of that graph is the launch itself rather than a hidden team. The holder distribution guide explains what a top-holder table can and cannot show, and the AutoCat vs Bubblemaps comparison puts both cluster maps on the same mint."
  },
  trump: {
    q: "Who holds most of TRUMP, and does it matter?",
    html: "The top-holder table and the insider graph answer different questions: one shows concentration, the other shows who is linked to whom. The <a href=\"/guides/read-solana-token-holder-distribution.html\">holder distribution guide</a> reads both, and the <a href=\"/guides/how-to-spot-solana-bundler.html\">bundler guide</a> covers the same-slot buys a launch leaves behind.",
    text: "The top-holder table and the insider graph answer different questions: one shows concentration, the other shows who is linked to whom. The holder distribution guide reads both, and the bundler guide covers the same-slot buys a launch leaves behind."
  },
  popcat: {
    q: "What should I check on POPCAT before buying?",
    html: "Four things: whether a sell can go through, whether the earliest buys were one buyer in many wallets, how much of the float the top holders still hold, and how deep the pool is. The <a href=\"/guides/how-to-check-solana-token-honeypot.html\">honeypot guide</a> covers the first, and the <a href=\"/compare/rugcheck-vs-autocat.html\">RugCheck vs AutoCat comparison</a> shows what each free read covers.",
    text: "Four things: whether a sell can go through, whether the earliest buys were one buyer in many wallets, how much of the float the top holders still hold, and how deep the pool is. The honeypot guide covers the first, and the RugCheck vs AutoCat comparison shows what each free read covers."
  }
};

let changed = 0, problems = 0;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* The end of `"mainEntity": [` — bracket matching that ignores strings, so a
   question containing a bracket cannot cut the array short. */
function arrayEnd(text, openIdx) {
  let depth = 0, inStr = false, esc = false;
  for (let i = openIdx; i < text.length; i++) {
    const c = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === "\"") inStr = false;
      continue;
    }
    if (c === "\"") { inStr = true; continue; }
    if (c === "[") depth++;
    else if (c === "]") { depth--; if (depth === 0) return i; }
  }
  return -1;
}

for (const slug of Object.keys(FAQ)) {
  const file = path.join(SCAN, slug + ".html");
  if (!fs.existsSync(file)) { console.log("  ! missing " + slug + ".html"); problems++; continue; }
  let html = fs.readFileSync(file, "utf8");
  if (html.indexOf(MARKER) !== -1) { console.log("  = " + slug + ".html already carries the extra question"); continue; }

  const item = FAQ[slug];
  const qa = `      ${MARKER}\n      <div class="qa"><b>${esc(item.q)}</b><p>${item.html}</p></div>\n`;

  /* 1. the visible question, right after the last one in the article */
  const head = html.indexOf("questions people ask</h2>");
  if (head === -1) { console.log("  ! no FAQ heading in " + slug + ".html"); problems++; continue; }
  const cta = html.indexOf('\n\n      <div class="cta-row">', head);
  if (cta === -1) { console.log("  ! no CTA row after the FAQ in " + slug + ".html"); problems++; continue; }
  let next = html.slice(0, cta) + "\n" + qa.trimEnd() + html.slice(cta);

  /* 2. the same question in the FAQPage graph */
  const faqAt = next.indexOf('"@type": "FAQPage"');
  if (faqAt === -1) { console.log("  ! no FAQPage in " + slug + ".html"); problems++; continue; }
  const arrAt = next.indexOf('"mainEntity": [', faqAt);
  if (arrAt === -1) { console.log("  ! no mainEntity in " + slug + ".html"); problems++; continue; }
  const openIdx = next.indexOf("[", arrAt);
  const closeIdx = arrayEnd(next, openIdx);
  if (closeIdx === -1) { console.log("  ! unbalanced mainEntity in " + slug + ".html"); problems++; continue; }

  const entry = `        {
          "@type": "Question",
          "name": ${JSON.stringify(item.q)},
          "acceptedAnswer": {
            "@type": "Answer",
            "text": ${JSON.stringify(item.text)}
          }
        }`;
  const inner = next.slice(openIdx + 1, closeIdx).replace(/\s+$/, "");
  const newInner = (inner.trim() ? inner + ",\n" : "\n") + entry + "\n      ";
  next = next.slice(0, openIdx + 1) + newInner + next.slice(closeIdx);

  /* 3. the graph must still parse, and the question must be in it */
  const ld = next.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let graph = null;
  try { graph = JSON.parse(ld[1]); } catch (e) { console.log("  ! JSON-LD broke in " + slug + ".html: " + e.message); problems++; continue; }
  const faq = (graph["@graph"] || []).find(x => x["@type"] === "FAQPage");
  if (!faq || !faq.mainEntity.some(q => q.name === item.q)) {
    console.log("  ! the new question is not in " + slug + ".html's graph"); problems++; continue;
  }
  const visible = (next.match(/<div class="qa">/g) || []).length;
  if (visible !== faq.mainEntity.length) {
    console.log("  ! " + slug + ".html: " + visible + " visible questions vs " + faq.mainEntity.length + " in the graph");
    problems++; continue;
  }

  if (CHECK_ONLY) { console.log("  ~ " + slug + ".html would gain one question"); continue; }
  fs.writeFileSync(file, next);
  changed++;
  console.log("  + " + slug + ".html: one question added (" + faq.mainEntity.length + " in the graph)");
}

console.log("\n" + (problems ? `${problems} problem(s)` : `${changed} page(s) patched`) + " · " + Object.keys(FAQ).length + " popular scans");
process.exit(problems ? 1 : 0);
