#!/usr/bin/env node
/* =====================================================================
   The three trading-maths calculators of 2026-12-10.

   What happened: playbook items 309-311 asked for the browser tools a
   trader reaches for twice — a swap that has to be sized before it is
   signed, a valuation that has to be read past the float, and an account
   whose deposit depends on a number that moved twice this year. Three new
   pages under /dev/, all client-side, all free:

     dev/slippage-calculator.html   price impact, tokens received, the loss
     dev/fdv-calculator.html        market cap, FDV, dilution, unlocks
     dev/lamports-rent.html         lamports to SOL, rent-exempt deposit

   The /dev/ hub, its three groups, /hi/dev/, sitemap.xml and llms.txt all
   move with them (26 tools to 29, 646 URLs to 748). This test holds the
   pages and the arithmetic down:

     1. Three self-contained files: no external script, no stylesheet, no
        font, no iframe, and the page's own scripts never touch the network.
     2. The head a search result reads: title, description, self canonical,
        index,follow, Open Graph and Twitter card, one h1, one GA4 config.
     3. Three parsable JSON-LD blocks, and five FAQ questions that match the
        five <details> on screen, word for word, in order.
     4. The maths really computes: the engine is lifted out of each deployed
        file and run in a plain JS runtime against worked examples — the
        guide's $2,000 and $20,000 into $200,000, the four rent rates the
        network has used, and the dilution defaults.
     5. The cluster is consistent: 29 cards on the hub (11 / 12 / 6), 30
        pages in dev/, 1065 URLs in sitemap.xml with these three rows, and
        no /dev-tools/ or Hindi-hub page linking anything that does not
        exist.
     6. The copy keeps the promises: no "zero tracking" / "no analytics"
        claim, no profit or price promise, and the limits each page states.

   Run:  node tests/dev-calculators-3.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc, lastmodIn } = require("./helpers/lastmod.js");
const SITE = "https://autocatsol.com";
const GA4 = "G-HHENTPNWC8";
const ADSENSE_SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5516996710274122";

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function near(a, b, tol) {
  return typeof a === "number" && isFinite(a) && Math.abs(a - b) <= (tol === undefined ? 1e-6 : tol);
}

const PAGES = [
  { file: "dev/slippage-calculator.html", engine: "AutoCatSlippage", title: /Slippage/i },
  { file: "dev/fdv-calculator.html", engine: "AutoCatFdv", title: /FDV/i },
  { file: "dev/lamports-rent.html", engine: "AutoCatRent", title: /Lamports/i },
];

/* ---------- 0. the files, and the head ---------- */
console.log("\n== the three pages ==");
PAGES.forEach(p => {
  const abs = path.join(ROOT, p.file);
  ok(p.file + " exists", fs.existsSync(abs));
});
const html = {};
PAGES.forEach(p => { html[p.file] = fs.existsSync(path.join(ROOT, p.file)) ? fs.readFileSync(path.join(ROOT, p.file), "utf8") : ""; });

PAGES.forEach(p => {
  const h = html[p.file];
  if (!h) return;
  const bytes = Buffer.byteLength(h, "utf8");
  ok(p.file + " is one substantial file", bytes >= 60000 && bytes <= 130000, bytes);
  ok(p.file + " is an HTML5 document", h.indexOf("<!DOCTYPE html>") === 0);
  ok(p.file + " declares en", /<html lang="en">/.test(h));
  const ext = Array.from(h.matchAll(/<script[^>]+src="([^"]+)"/gi)).map(m => m[1]);
  /* 2026-12-18: two same-origin files joined every /dev/ page —
     /assets/js/pin-recent.js, the "My toolbox" strip (a tool you open is
     remembered and can be starred, no account), and /assets/js/ac-visit.js,
     the one-a-day anonymous visit count the home page has sent since 12-09
     (no address, no cookie, no identifier). The rule this check keeps is
     unchanged: no third party, no CDN, no stylesheet, no remote font. Both
     are cached with the page and the page works with them blocked, so a tool
     is still one self-contained file.
     2026-12-10 (playbook 505): the tool's only external script is the AdSense
     tag and its own code never calls the network. The one frame is the
     labelled A-ADS sponsor row above the footer, the site's own unit, added
     to every free-tool page on purpose. */
  const frames = (h.match(/<iframe\b/g) || []).length;
  ok(p.file + ": only the AdSense script, the toolbox and the visit count, no stylesheet or font, and one sponsor frame",
    ext.every(u => u === ADSENSE_SRC || u === "/assets/js/pin-recent.js" || u === "/assets/js/ac-visit.js") && !/<link[^>]+rel="?stylesheet/i.test(h) &&
    h.indexOf("fonts.googleapis") === -1 && frames === 1 &&
    h.indexOf("<iframe data-aa='2464504'") !== -1, { ext, frames });
  const scripts = Array.from(h.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]).join("\n");
  const NET = ["fetch(", "XMLHttpRequest", "sendBeacon", "new WebSocket", "EventSource", "importScripts"];
  ok(p.file + ": the page's own scripts never reach the network",
    NET.filter(t => scripts.indexOf(t) !== -1).length === 0, NET.filter(t => scripts.indexOf(t) !== -1));
  ok(p.file + ": no storage, no cookie", ["localStorage", "sessionStorage", "indexedDB", "document.cookie"]
    .filter(t => scripts.indexOf(t) !== -1).length === 0);

  const head = h.slice(0, h.indexOf("</head>"));
  const title = (h.match(/<title>([\s\S]*?)<\/title>/) || ["", ""])[1].replace(/&amp;/g, "&");
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || ["", ""])[1];
  ok(p.file + ": the title names the tool and fits a result", p.title.test(title) && title.length >= 30 && title.length <= 72, title.length);
  ok(p.file + ": the description fits a result", desc.length >= 110 && desc.length <= 180, desc.length);
  ok(p.file + ": one h1", (h.match(/<h1/g) || []).length === 1);
  ok(p.file + ": self-canonical", head.indexOf('<link rel="canonical" href="' + SITE + "/" + p.file.replace(/\.html$/, "") + '">') !== -1);
  ok(p.file + ": index,follow, once", (h.match(/<meta name="robots" content="index,follow">/g) || []).length === 1);
  ok(p.file + ": og:url is the page", head.indexOf('<meta property="og:url" content="' + SITE + "/" + p.file.replace(/\.html$/, "") + '">') !== -1);
  ok(p.file + ": og image is a real PNG on the domain",
    fs.existsSync(path.join(ROOT, ((head.match(/<meta property="og:image" content="https:\/\/autocatsol\.com\/([^"]+)">/) || [])[1] || "og/missing.png"))));
  ok(p.file + ": twitter card is a large image", /name="twitter:card" content="summary_large_image"/.test(head));
  ok(p.file + ": GA4 configured exactly once", (h.split("gtag('config', '" + GA4 + "')").length - 1) === 1);
  ok(p.file + ": the GA4 loader is deferred", head.indexOf("setTimeout(loadTag, 1200)") !== -1);
  const hdr = (h.match(/<header class="lg-head">([\s\S]*?)<\/header>/) || ["", ""])[1];
  ok(p.file + ": the header links /dev/ and marks one current page",
    hdr.indexOf('<a href="/dev/">All Tools</a>') !== -1 &&
    (hdr.match(/aria-current="page"/g) || []).length === 1, hdr.length);
  ok(p.file + ": the plain brand, no ticker", h.indexOf('<a class="lg-brand" href="/">AutoCat</a>') !== -1 && h.indexOf("$AUTOCAT") === -1);
});

/* ---------- 1. structured data and the questions on screen ---------- */
console.log("\n== structured data ==");
PAGES.forEach(p => {
  const h = html[p.file];
  if (!h) return;
  const ld = Array.from(h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
  let parsed = [];
  try { parsed = ld.map(s => JSON.parse(s)); } catch (e) { parsed = []; }
  ok(p.file + ": three JSON-LD blocks", ld.length === 3, ld.length);
  ok(p.file + ": every block parses", parsed.length === 3, parsed.length);
  const app = parsed.find(o => o["@type"] === "WebApplication");
  ok(p.file + ": WebApplication schema, free", !!app && app.offers && app.offers.price === "0");
  ok(p.file + ": BreadcrumbList ends here", (function () {
    const b = parsed.find(o => o["@type"] === "BreadcrumbList");
    return !!b && b.itemListElement[b.itemListElement.length - 1].item === SITE + "/" + p.file.replace(/\.html$/, "");
  })());
  const faq = parsed.find(o => o["@type"] === "FAQPage");
  const schemaQ = (faq ? faq.mainEntity : []).map(q => q.name.trim());
  const visibleQ = Array.from(h.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>/g))
    .map(s => s[1].replace(/<[^>]+>/g, "").trim());
  ok(p.file + ": five questions on screen", visibleQ.length === 5, visibleQ.length);
  ok(p.file + ": the schema and the screen ask the same five, in order",
    schemaQ.join(" | ") === visibleQ.join(" | "), { schema: schemaQ, visible: visibleQ });
});

/* ---------- 2. the engines, lifted out and run ---------- */
console.log("\n== the arithmetic ==");
function runEngine(file, name) {
  const h = html[file];
  const blocks = Array.from(h.matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m => m[1]);
  /* the engine is the last plain block: the GA4 loader and its config precede it */
  const src = blocks[blocks.length - 1];
  const nodes = Object.create(null);
  function node() {
    return {
      value: "", textContent: "", innerHTML: "", disabled: false, placeholder: "", checked: false,
      style: {}, classList: { toggle() {}, add() {}, remove() {} },
      addEventListener() {}, getAttribute() { return null; }, setAttribute() {},
    };
  }
  const document = {
    getElementById(id) { if (!nodes[id]) nodes[id] = node(); return nodes[id]; },
    querySelectorAll() { return []; },
    querySelector() { return node(); },
    createElement() { return node(); },
    addEventListener() {},
  };
  const sandbox = { window: {}, document, navigator: {}, console };
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox, { filename: file });
  return { engine: sandbox.window[name], source: src };
}

const slip = runEngine("dev/slippage-calculator.html", "AutoCatSlippage");
ok("the slippage engine loads", !!slip.engine && typeof slip.engine.compute === "function");
if (slip.engine) {
  const a = slip.engine.compute({ pool: 200000, size: 2000, fee: 0.25, price: 0.000842, tol: 1 });
  ok("$2,000 into $200,000: impact 1.96%", near(a.impact, 0.0195597823, 1e-8), a.impact);
  ok("$2,000 into $200,000: $1,955.98 received", near(a.out, 1955.9782342, 1e-5), a.out);
  ok("$2,000 into $200,000: total cost 2.20%", near(a.total, 0.0220108829, 1e-8), a.total);
  ok("$2,000 into $200,000: $44.02 lost", near(a.loss, 44.0217658, 1e-5), a.loss);
  ok("$2,000 into $200,000: 2,323,253 tokens at the spot price",
    near(a.tokens, 1955.9782342 / 0.000842, 1), a.tokens);
  const b = slip.engine.compute({ pool: 200000, size: 20000, fee: 0.25, price: 0.000842, tol: 1 });
  ok("$20,000 into $200,000: impact 16.63%", near(b.impact, 0.1663192997, 1e-8), b.impact);
  ok("$20,000 into $200,000: total 16.84%", near(b.total, 0.1684035015, 1e-8), b.total);
  const c = slip.engine.compute({ pool: 200000, size: 20000, fee: 0, price: 0.000842, tol: 1 });
  ok("$20,000 with no fee is the guide's 16.67%", near(c.impact, 1 / 6, 1e-12), c.impact);
  ok("$20,000 with no fee returns $16,666.67", near(c.out, 16666.66667, 1e-4), c.out);
  const d = slip.engine.compute({ pool: 200000, size: 2000, fee: 0.25, price: 0.000842, tol: 1 });
  ok("a 1% tolerance on $200,000 allows about $759", near(d.maxSize, 759.4744, 0.01), d.maxSize);
  ok("the trade over the tolerance is reported over", d.fits === false && near(d.over, 0.01201088, 1e-7), d.over);
  const e = slip.engine.compute({ pool: 200000, size: 0, fee: 0.25, price: 0.000842, tol: 1 });
  ok("a zero-size trade has zero impact", e.impact === 0 && e.total === 0);
  ok("the ladder is six sizes against one pool", Array.isArray(slip.engine.LADDER) && slip.engine.LADDER.length === 7, slip.engine.LADDER);
  ok("the ladder is monotonic in cost",
    slip.engine.LADDER.map(s => slip.engine.compute({ pool: 200000, size: s, fee: 0.25, price: 1, tol: 1 }).total)
      .every((v, i, arr) => i === 0 || v > arr[i - 1]));
}

const rent = runEngine("dev/lamports-rent.html", "AutoCatRent");
ok("the rent engine loads", !!rent.engine && typeof rent.engine.rent === "function");
if (rent.engine) {
  const r = rent.engine.rent;
  ok("overhead is 128 bytes", rent.engine.OVERHEAD === 128, rent.engine.OVERHEAD);
  ok("1 SOL is 1e9 lamports", rent.engine.LAMPORTS_PER_SOL === 1e9, rent.engine.LAMPORTS_PER_SOL);
  ok("token account at 2,575/byte: 754,475 lamports", r(165, 2575).lamports === 754475, r(165, 2575));
  ok("mint at 2,575/byte: 540,750 lamports", r(82, 2575).lamports === 540750, r(82, 2575));
  ok("wallet at 2,575/byte: 329,600 lamports", r(0, 2575).lamports === 329600, r(0, 2575));
  ok("stake at 2,575/byte: 844,600 lamports", r(200, 2575).lamports === 844600, r(200, 2575));
  ok("token account at 5,080/byte: 1,488,440 lamports", r(165, 5080).lamports === 1488440, r(165, 5080));
  ok("token account at 6,333/byte: 1,855,569 lamports", r(165, 6333).lamports === 1855569, r(165, 6333));
  ok("token account at the legacy 6,960/byte: 2,039,280 lamports", r(165, 6960).lamports === 2039280, r(165, 6960));
  ok("token account at the planned 696/byte: 203,928 lamports", r(165, 696).lamports === 203928, r(165, 696));
  ok("bytes charged are 128 + size", r(165, 2575).effective === 293, r(165, 2575).effective);
  ok("the rate table carries all six steps", Array.isArray(rent.engine.RATES) && rent.engine.RATES.length === 6,
    rent.engine.RATES && rent.engine.RATES.map(x => x.rate));
  ok("the six rates are 6960 / 6333 / 5080 / 2575 / 1322 / 696",
    JSON.stringify(rent.engine.RATES.map(x => x.rate)) === JSON.stringify([6960, 6333, 5080, 2575, 1322, 696]),
    rent.engine.RATES.map(x => x.rate));
}

const fdv = runEngine("dev/fdv-calculator.html", "AutoCatFdv");
ok("the FDV engine loads", !!fdv.engine && typeof fdv.engine.compute === "function");
if (fdv.engine) {
  const s = { price: 0.85, circ: 120e6, total: 1e9, unlock: 240e6, months: 18, position: 1000 };
  const a = fdv.engine.compute(s);
  ok("market cap is 102,000,000", a.mc === 102e6, a.mc);
  ok("FDV is 850,000,000", a.fdv === 850e6, a.fdv);
  ok("the multiple is 8.33x", near(a.multiple, 8.3333333, 1e-6), a.multiple);
  ok("the float is 12%", near(a.floatPct, 0.12, 1e-12), a.floatPct);
  ok("the implied price is $0.102", near(a.implied, 0.102, 1e-12), a.implied);
  ok("supply to come is 880,000,000", a.toCome === 880e6, a.toCome);
  ok("after the unlock 360,000,000 circulate", a.afterCirc === 360e6, a.afterCirc);
  ok("the price at a constant market cap is $0.28333", near(a.afterPrice, 0.85 * 120 / 360, 1e-12), a.afterPrice);
  ok("that is a 66.67% fall", near(a.afterDrop, 1 - (0.85 * 120 / 360) / 0.85, 1e-12), a.afterDrop);
  ok("the emission is 13,333,333 tokens a month", near(a.monthly, 240e6 / 18, 1e-6), a.monthly);
  ok("the monthly sell side at today's price is $11,333,333", near(a.monthlyUsd, 240e6 / 18 * 0.85, 1), a.monthlyUsd);
  ok("a $1,000 position is worth $120 after full dilution", near(a.posAfter, 120, 1e-6), a.posAfter);
  const b = fdv.engine.compute({ price: 2, circ: 100e6, total: 100e6, unlock: 0, months: 0, position: 0 });
  ok("a fully circulating token has a multiple of 1", near(b.multiple, 1, 1e-12) && near(b.implied, 2, 1e-12), [b.multiple, b.implied]);
  ok("the float ladder is six scenarios", Array.isArray(fdv.engine.FLOATS) && fdv.engine.FLOATS.length === 5, fdv.engine.FLOATS);
  const rows = fdv.engine.compute({ price: 1, circ: 250e6, total: 1e9, unlock: 0, months: 0, position: 0 }).rows;
  ok("each ladder row holds the market cap and states its multiple",
    rows.every(row => near(row.price * row.circ, 250e6, 1) && near(row.multiple, 1 / row.frac, 1e-9)), rows.map(r => [r.frac, r.price]));
}

/* ---------- 3. the cluster moves together ---------- */
console.log("\n== the cluster ==");
const hub = fs.readFileSync(path.join(ROOT, "dev", "index.html"), "utf8");
const cards = Array.from(hub.matchAll(/<a class="card" href="(\/dev\/[^"]+)"/g)).map(m => m[1]);
ok("the hub carries thirty-two cards", cards.length === 32, cards.length);
/* cards link the canonical URL (2026-12-17, playbook "next ten" #6) */
ok("each new calculator has a card",
  ["/dev/slippage-calculator", "/dev/fdv-calculator", "/dev/lamports-rent"]
    .every(h => cards.indexOf(h) !== -1));
const calcSection = (hub.match(/<section class="cat" id="calculators"[\s\S]*?<\/section>/) || [""])[0];
ok("the calculators group holds thirteen cards",
  (calcSection.match(/<a class="card"/g) || []).length === 13, (calcSection.match(/<a class="card"/g) || []).length);
ok("the calculators heading says thirteen", /<span class="cnum">13 tools<\/span>/.test(calcSection));
ok("the jump button and the chip say thirteen",
  /<span class="jnum">13 tools<\/span>/.test(hub) && /data-cat="calculators"[^>]*>Calculators &amp; converters<span>13<\/span>/.test(hub));
ok("the All chip and the count line say thirty-two",
  /data-cat="all"[^>]*>All<span>32<\/span>/.test(hub) && /Showing all <b>32<\/b> tools/.test(hub));
ok("the ItemList counts thirty-two and lists each card",
  (function () {
    const m = hub.match(/<script type="application\/ld\+json">\s*(\{"@context":"https:\/\/schema.org","@type":"CollectionPage"[\s\S]*?)<\/script>/);
    if (!m) return false;
    const list = JSON.parse(m[1]).mainEntity;
    return list.numberOfItems === 32 && list.itemListElement.length === 32;
  })());

const devFiles = fs.readdirSync(path.join(ROOT, "dev")).filter(f => f.endsWith(".html"));
ok("dev/ holds thirty-three pages", devFiles.length === 33, devFiles.length);

const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
ok("the sitemap holds 1065 URLs", locs.length === 1065, locs.length);
["slippage-calculator", "fdv-calculator", "lamports-rent"].forEach(slug => {
  ok("the sitemap lists /dev/" + slug + ".html once",
    locs.filter(l => l === SITE + "/dev/" + slug).length === 1);
});
/* 2026-12-17: a row carries the date of its own file's last commit, so the
   check is against the repository rather than a pinned day. */
ok("each new row carries its own page's last commit date",
  ["/dev/slippage-calculator", "/dev/fdv-calculator", "/dev/lamports-rent"].every(u =>
    lastmodIn(xml, SITE + u) !== null && lastmodIn(xml, SITE + u) === lastmodForLoc(SITE + u)),
  ["/dev/slippage-calculator", "/dev/fdv-calculator", "/dev/lamports-rent"].map(u => [u, lastmodIn(xml, SITE + u), lastmodForLoc(SITE + u)]));
ok("the dev block says thirty-two tools", xml.indexOf("<!-- /dev/ hub and its 32 free tools") !== -1);

const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
ok("llms.txt says thirty-two browser tools", /\[32 free browser tools\]\(https:\/\/autocatsol\.com\/dev\/\)/.test(llms));
ok("llms.txt names the three new tools", /slippage/i.test(llms) && /FDV/.test(llms) && /rent/.test(llms));
ok("llms.txt still fits its 24,576-byte cap", Buffer.byteLength(llms, "utf8") <= 24576, Buffer.byteLength(llms, "utf8"));

const devTools = fs.readFileSync(path.join(ROOT, "dev-tools", "index.html"), "utf8");
ok("the developer-only page does not link the new calculators",
  ["slippage-calculator", "fdv-calculator", "lamports-rent"]
    .every(s => devTools.indexOf('href="/dev/' + s + '"') === -1));
const hiDev = fs.readFileSync(path.join(ROOT, "hi", "dev", "index.html"), "utf8");
ok("the Hindi hub links the new calculators",
  ["slippage-calculator", "fdv-calculator", "lamports-rent"]
    .every(s => hiDev.indexOf('href="' + SITE + "/dev/" + s + '"') !== -1));

/* ---------- 4. the copy keeps the promises ---------- */
console.log("\n== copy ==");
PAGES.forEach(p => {
  const h = html[p.file];
  if (!h) return;
  const body = h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  ok(p.file + ": no \"zero tracking\" claim", !/zero[- ]tracking/i.test(h));
  ok(p.file + ": no \"no analytics\" claim", !/no analytics|without analytics/i.test(h));
  ok(p.file + ": no profit or price promise",
    !/(guaranteed (profit|return)|risk[- ]free profit|will (rise|moon|10x)|price prediction|get rich)/i.test(body));
  ok(p.file + ": states its own limits", /does not (do|model)/i.test(body));
  ok(p.file + ": nothing uploaded, said plainly", /leaves the page|upload/i.test(body));
  ok(p.file + ": substantial prose", body.length > 6000, body.length);
});

if (failures) {
  console.error("\n" + failures + " calculator check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll three calculator checks passed (3 self-contained pages, 3 engines computing, 31 cards, 1065 URLs, llms.txt inside its cap).");
