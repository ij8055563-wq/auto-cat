#!/usr/bin/env node
/* =====================================================================
   The two developer tools of 2026-12-10 — playbook items 312 and 313.

   What happened: the playbook's next shelf was the pair a developer
   bookmarks rather than visits twice — what a transaction will pay, and
   what an address is in the three forms the tooling asks for. Two new
   pages under /dev/, both client-side, both free:

     dev/priority-fee.html   compute unit limit x price, base fee, total
     dev/base58.html         Base58 <-> hex <-> byte array, both ways

   The /dev/ hub, its three groups, /hi/dev/, sitemap.xml and llms.txt
   move with them (29 tools to 31, 649 URLs to 748). This test holds the
   pages and the arithmetic down:

     1. Two self-contained files: no external script, no stylesheet, no
        font, no iframe, and the page's own scripts never touch the network.
     2. The head a search result reads: title, description, self canonical,
        index,follow, Open Graph and Twitter card, one h1, one GA4 config.
     3. Three parsable JSON-LD blocks, and five FAQ questions that match
        the five <details> on screen, word for word, in order.
     4. The maths really computes: each engine is lifted out of the
        deployed file and run in a plain JS runtime — the priority fee
        formula with its ceiling, its clamp and its base fee; Base58
        encode/decode against the alphabet, the System program's thirty-two
        ones and a real mint address; hex and byte-array parsing with the
        invalid character reported.
     5. The cluster is consistent: 31 cards on the hub (12 / 13 / 6), 32
        pages in dev/, 2495 URLs in sitemap.xml with these two rows, both
        tools on the Hindi hub, neither on the developer-only page.
     6. The copy keeps the promises: no "zero tracking" / "no analytics"
        claim, no profit or price promise, and the limits each page states.

   Run:  node tests/dev-tools-2.test.js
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
  { file: "dev/priority-fee.html", engine: "AutoCatPriority", title: /Priority Fee/i },
  { file: "dev/base58.html", engine: "AutoCatBase58", title: /Base58/i },
];

/* ---------- 0. the files, and the head ---------- */
console.log("\n== the two pages ==");
PAGES.forEach(p => {
  ok(p.file + " exists", fs.existsSync(path.join(ROOT, p.file)));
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
  /* 2026-12-18: two more same-origin files joined every page —
     /assets/js/pin-recent.js, the "My toolbox" strip (a tool you open is
     remembered and can be starred, no account), and /assets/js/ac-visit.js,
     the one-a-day anonymous visit count the home page has sent since 12-09
     (no address, no cookie, no identifier). Still no third party beyond the
     AdSense tag, no CDN, no stylesheet, no remote font, one sponsor frame;
     and the tool works with both blocked. */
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
  const src = blocks[blocks.length - 1];
  const nodes = Object.create(null);
  function node() {
    return {
      value: "", textContent: "", innerHTML: "", className: "", disabled: false, placeholder: "", checked: false,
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
  return sandbox.window[name];
}

const pri = runEngine("dev/priority-fee.html", "AutoCatPriority");
ok("the priority fee engine loads", !!pri && typeof pri.compute === "function" && typeof pri.maxPrice === "function");
if (pri) {
  ok("the protocol constants are the documented ones",
    pri.MAX_CU === 1400000 && pri.BASE_FEE === 5000 && pri.MICRO === 1000000,
    [pri.MAX_CU, pri.BASE_FEE, pri.MICRO]);
  const a = pri.compute({ limit: 200000, price: 1000, sigs: 1, solUsd: 150, used: 450 });
  ok("200,000 CU at 1,000 micro-lamports is a 200-lamport priority fee", a.priority === 200, a.priority);
  ok("one signature is a 5,000-lamport base fee", a.base === 5000, a.base);
  ok("the total is 5,200 lamports", a.total === 5200, a.total);
  ok("the total is 0.0000052 SOL", near(a.sol, 0.0000052, 1e-15), a.sol);
  ok("the dollar line uses the rate typed in", near(a.usd, 5200 / 1e9 * 150, 1e-12), a.usd);
  ok("the price per unit is 0.001 lamports", near(a.perCu, 0.001, 1e-15), a.perCu);
  ok("450 units of a 200,000 limit cost 1 lamport at that price", a.usedFee === 1, a.usedFee);
  ok("the unused part of the limit is 199 lamports", a.waste === 199, a.waste);

  const b = pri.compute({ limit: 1400000, price: 1000000, sigs: 1, solUsd: 150 });
  ok("1.4M CU at a full lamport per unit is 1,400,000 lamports", b.priority === 1400000, b.priority);
  ok("that total is 1,405,000 lamports", b.total === 1405000, b.total);
  ok("and 0.001405 SOL", near(b.sol, 0.001405, 1e-15), b.sol);

  ok("the fee rounds up: 450 CU at 10,000 is 5 lamports", pri.compute({ limit: 450, price: 10000, sigs: 1 }).priority === 5);
  ok("the fee rounds up: 1,400,000 CU at 1 is 2 lamports", pri.compute({ limit: 1400000, price: 1, sigs: 1 }).priority === 2);
  ok("a zero price is the base fee only", pri.compute({ limit: 200000, price: 0, sigs: 1 }).total === 5000);

  const c = pri.compute({ limit: 2000000, price: 1000, sigs: 2, solUsd: 150 });
  ok("a limit over 1,400,000 is clamped, as the runtime clamps it", c.eff === 1400000 && c.clamped === true, c.eff);
  ok("the clamped fee is computed on 1,400,000", c.priority === 1400, c.priority);
  ok("two signatures pay 10,000 lamports of base fee", c.base === 10000, c.base);
  ok("the clamp is reported to the visitor", /clamped/.test(html["dev/priority-fee.html"]) && c.limit === 2000000, c.limit);

  ok("a 10,000-lamport budget over 200,000 CU buys 25,000 micro-lamports",
    pri.maxPrice(10000, 200000, 1).price === 25000, pri.maxPrice(10000, 200000, 1));
  ok("a budget below the base fee fits no price at all",
    pri.maxPrice(4000, 200000, 1).fits === false, pri.maxPrice(4000, 200000, 1));
  ok("a budget equal to the base fee leaves a price of zero",
    pri.maxPrice(5000, 200000, 1).price === 0 && pri.maxPrice(5000, 200000, 1).fits === true);

  const presets = pri.PRESETS.map(p => p.cu);
  ok("the five compute unit presets are the documented ones",
    JSON.stringify(presets) === JSON.stringify([450, 20000, 200000, 400000, 1400000]), presets);
  ok("the presets are monotonic in cost",
    presets.map(cu => pri.compute({ limit: cu, price: 1000, sigs: 1 }).priority)
      .every((v, i, arr) => i === 0 || v >= arr[i - 1]));
}

const b58 = runEngine("dev/base58.html", "AutoCatBase58");
ok("the base58 engine loads", !!b58 && typeof b58.encode === "function" && typeof b58.decode === "function");
if (b58) {
  const ALPHA = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  ok("the alphabet is the fifty-eight characters", b58.ALPHABET === ALPHA && b58.ALPHABET.length === 58, b58.ALPHABET && b58.ALPHABET.length);
  ok("the alphabet carries no 0, O, I or l",
    !/[0OIl]/.test(b58.ALPHABET) && ["0", "O", "I", "l"].every(ch => b58.decode("1" + ch).ok === false));

  ok("32 zero bytes encode to thirty-two ones", b58.encode(new Array(32).fill(0)) === "1".repeat(32));
  ok("sixty-four zero bytes encode to sixty-four ones", b58.encode(new Array(64).fill(0)) === "1".repeat(64));
  const sys = b58.decode("11111111111111111111111111111111");
  ok("the System program decodes to 32 zero bytes",
    sys.ok && sys.bytes.length === 32 && sys.bytes.every(b => b === 0), sys.bytes && sys.bytes.length);

  const usdc = b58.decode("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v");
  ok("the USDC mint decodes to 32 bytes", usdc.ok && usdc.bytes.length === 32, usdc.bytes && usdc.bytes.length);
  ok("the USDC mint is c6fa7af3…452f5d61 in hex",
    usdc.ok && b58.toHex(usdc.bytes) === "c6fa7af3bedbad3a3d65f36aabc97431b1bbe4c2d2f6e0e47ca60203452f5d61",
    usdc.ok && b58.toHex(usdc.bytes));
  ok("and it encodes back to the same string",
    usdc.ok && b58.encode(usdc.bytes) === "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v");

  const tok = b58.decode("TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA");
  ok("the Token program is 06ddf6e1… in hex",
    tok.ok && b58.toHex(tok.bytes).indexOf("06ddf6e1d765a193") === 0, tok.ok && b58.toHex(tok.bytes).slice(0, 16));

  ok("a leading zero byte is a leading '1'", b58.encode([0, 0, 1, 2, 255]) === "11LiA", b58.encode([0, 0, 1, 2, 255]));
  ok("and decoding it returns the zeroes", JSON.stringify(b58.decode("11LiA").bytes) === JSON.stringify([0, 0, 1, 2, 255]));
  ok("three bytes encode to Ldp", b58.encode([1, 2, 3]) === "Ldp", b58.encode([1, 2, 3]));

  const bytes64 = [];
  for (let i = 0; i < 64; i++) bytes64.push((i * 37 + 11) % 256);
  const enc64 = b58.encode(bytes64);
  ok("a 64-byte value round-trips", enc64.length >= 64 && enc64.length <= 88 &&
    JSON.stringify(b58.decode(enc64).bytes) === JSON.stringify(bytes64), enc64.length);

  const bad = b58.decode("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDtOv");
  ok("a forbidden character is reported with its position",
    bad.ok === false && bad.code === "badchar" && bad.index === 42 && bad.char === "O", bad);
  ok("an empty string asks for input", b58.decode("   ").code === "empty");

  const hex = "c6fa7af3bedbad3a3d65f36aabc97431b1bbe4c2d2f6e0e47ca60203452f5d61";
  ok("hex parses to 32 bytes", b58.parseHex(hex).bytes.length === 32);
  ok("hex with 0x and spaces parses the same", JSON.stringify(b58.parseHex("0x" + hex.slice(0, 16) + " " + hex.slice(16)).bytes) === JSON.stringify(b58.parseHex(hex).bytes));
  ok("an odd number of hex digits is refused", b58.parseHex("abc").code === "oddhex");
  ok("a non-hex digit is named", (function () {
    const r = b58.parseHex("zz");
    return r.ok === false && r.code === "badhex" && r.char === "z";
  })());

  ok("a JSON byte array parses", JSON.stringify(b58.parseBytes("[198, 250, 122, 243]").bytes) === JSON.stringify([198, 250, 122, 243]));
  ok("a plain list and a 0x list parse too",
    b58.parseBytes("198, 250, 122").ok && b58.parseBytes("0xc6 0xfa").bytes[0] === 198);
  const over = b58.parseBytes("[198, 250, 256]");
  ok("a value over 255 is refused and named", over.ok === false && over.code === "badbyte" && over.char === "256", over);
}

/* ---------- 3. the cluster moves together ---------- */
console.log("\n== the cluster ==");
const hub = fs.readFileSync(path.join(ROOT, "dev", "index.html"), "utf8");
const cards = Array.from(hub.matchAll(/<a class="card" href="(\/dev\/[^"]+)"/g)).map(m => m[1]);
ok("the hub carries thirty-two cards", cards.length === 32, cards.length);
/* cards link the canonical URL (2026-12-17, playbook "next ten" #6) */
ok("each new tool has a card",
  ["/dev/base58", "/dev/priority-fee"].every(h => cards.indexOf(h) !== -1));
const devSection = (hub.match(/<section class="cat" id="developer-tools"[\s\S]*?<\/section>/) || [""])[0];
const calcSection = (hub.match(/<section class="cat" id="calculators"[\s\S]*?<\/section>/) || [""])[0];
ok("the developer group holds twelve cards",
  (devSection.match(/<a class="card"/g) || []).length === 12, (devSection.match(/<a class="card"/g) || []).length);
ok("the calculators group holds thirteen cards",
  (calcSection.match(/<a class="card"/g) || []).length === 13, (calcSection.match(/<a class="card"/g) || []).length);
ok("the two headings say twelve and thirteen",
  /<span class="cnum">12 tools<\/span>/.test(devSection) && /<span class="cnum">13 tools<\/span>/.test(calcSection));
ok("the jump buttons and the chips say twelve and thirteen",
  /<span class="jnum">12 tools<\/span>/.test(hub) && /<span class="jnum">13 tools<\/span>/.test(hub) &&
  /data-cat="developer"[^>]*>Developer tools<span>12<\/span>/.test(hub) &&
  /data-cat="calculators"[^>]*>Calculators &amp; converters<span>13<\/span>/.test(hub));
ok("the All chip and the count line say thirty-two",
  /data-cat="all"[^>]*>All<span>32<\/span>/.test(hub) && /Showing all <b>32<\/b> tools/.test(hub));
ok("the hero and the title say thirty-two",
  /Free tools · 32 in one place/.test(hub) && /32 Browser Tools \| AutoCat/.test(hub) && /<b>32 tools<\/b>/.test(hub));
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
ok("the sitemap holds 2495 URLs", locs.length === 2495, locs.length);
["base58", "priority-fee"].forEach(slug => {
  ok("the sitemap lists /dev/" + slug + ".html once",
    locs.filter(l => l === SITE + "/dev/" + slug).length === 1);
});
/* 2026-12-17: a row carries the date of its own file's last commit. */
ok("each new row carries its own page's last commit date",
  ["/dev/base58", "/dev/priority-fee"].every(u =>
    lastmodIn(xml, SITE + u) !== null && lastmodIn(xml, SITE + u) === lastmodForLoc(SITE + u)),
  ["/dev/base58", "/dev/priority-fee"].map(u => [u, lastmodIn(xml, SITE + u), lastmodForLoc(SITE + u)]));
ok("the dev block says thirty-two tools", xml.indexOf("<!-- /dev/ hub and its 32 free tools") !== -1);

const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
ok("llms.txt says thirty-two browser tools", /\[32 free browser tools\]\(https:\/\/autocatsol\.com\/dev\/\)/.test(llms));
ok("llms.txt names the two new tools", /Base58/.test(llms) && /priority fee/i.test(llms));
ok("llms.txt still fits its 24,576-byte cap", Buffer.byteLength(llms, "utf8") <= 24576, Buffer.byteLength(llms, "utf8"));

const devTools = fs.readFileSync(path.join(ROOT, "dev-tools", "index.html"), "utf8");
/* base58 was promoted to the twelfth card of /dev-tools/ on 2026-12-10, so
   only the fee calculator stays out of that hand-curated list; the card
   count and the exclusion are held by tests/dev-tools-page.test.js. */
ok("the developer-only page still keeps the fee calculator off",
  devTools.indexOf('href="/dev/priority-fee"') === -1);
const hiDev = fs.readFileSync(path.join(ROOT, "hi", "dev", "index.html"), "utf8");
ok("the Hindi hub links the two new tools",
  ["base58", "priority-fee"].every(s => hiDev.indexOf('href="' + SITE + "/dev/" + s + '"') !== -1));
ok("the Hindi hub counts thirty-two tools", /32 ब्राउज़र टूल/.test(hiDev) && /"numberOfItems": 32,/.test(hiDev));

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
  ok(p.file + ": states its own limits", /does not (do|model|tell|verify|check)/i.test(body));
  ok(p.file + ": nothing uploaded, said plainly", /leaves the page|not sent anywhere|no upload/i.test(body));
  ok(p.file + ": substantial prose", body.length > 6000, body.length);
});

if (failures) {
  console.error("\n" + failures + " developer-tool check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll two-tool checks passed (2 self-contained pages, 2 engines computing, 32 cards, 2495 URLs, llms.txt inside its cap).");
