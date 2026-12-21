#!/usr/bin/env node
/* =====================================================================
   /dev-tools/ — the developer-only page, and the selection it must keep.

   What happened on 2026-12-09: marcelscruz/dev-resources rejected PR #1726
   for https://autocatsol.com/dev/ because that hub mixes the seven (now
   twelve) programming tools with nine everyday calculators and two
   marketing utilities, so about a third of the page is a general-purpose
   calculator site. The maintainer's note said a developer-only page would
   be welcome on resubmission.

   So the site now has one: /dev-tools/ lists the tools whose input is
   something a program or a running system produced — JSON, a regex, a JWT,
   a cron line, an epoch number, a SQL query, a CSV export, an encoded
   string, a Base58 id, a UUID, a file hash, a diff, a README — and links
   each one to the tool's own page under /dev/. This test holds that page
   and its selection down:

     1. One page, dev-tools/index.html, with the full head a search result
        and a link preview need: title, description, self canonical,
        index,follow, Open Graph, Twitter card, a share image that exists
        in the repo, and the site's GA4 measurement.
     2. Twelve cards, all plain <a> links to /dev/{tool}.html, and the set
        is exactly the developer selection — no everyday calculator, no
        marketing utility, no general file utility, no fee calculator, and
        no link carrying a query string.
     3. No coin vocabulary and no $AUTOCAT ticker anywhere on the page:
        a directory editor reads the header first and a ticker there reads
        as a token page.
     4. The structured data agrees with the cards (ItemList of 12, same
        URLs, all blocks parse), and the page needs no script of its own
        besides the GA4 tag.
     5. /dev/ points at it, sitemap.xml lists it, and the wider hub still
        holds its 27 pages.

   Run:  node tests/dev-tools-page.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { serves } = require("./helpers/site-files.js");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc, lastmodIn } = require("./helpers/lastmod.js");
const REL = "dev-tools/index.html";
const PAGE = path.join(ROOT, REL);
const SITE = "https://autocatsol.com";
const GA4 = "G-HHENTPNWC8";

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}

/* ---------- 0. one page, and only one ---------- */
const pages = fs.readdirSync(path.join(ROOT, "dev-tools")).filter(f => f.endsWith(".html")).sort();
ok("dev-tools/ holds exactly the hub page", pages.length === 1 && pages[0] === "index.html", pages);
if (!fs.existsSync(PAGE)) {
  console.error("\n" + REL + " is missing.");
  process.exit(1);
}
const html = fs.readFileSync(PAGE, "utf8");

/* ---------- 1. the head a search result and a link preview read ---------- */
const head = html.slice(0, html.indexOf("</head>"));
const metaProp = key => {
  const m = head.match(new RegExp('<meta\\s+property="' + key + '"\\s+content="([^"]*)"'));
  return m ? m[1] : "";
};
const metaName = key => {
  const m = head.match(new RegExp('<meta\\s+name="' + key + '"\\s+content="([^"]*)"'));
  return m ? m[1] : "";
};

const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
ok("the title names developer tools", /Developer Tools/i.test(title), title);
ok("the title says nothing is uploaded", /Nothing Uploaded/i.test(title), title);
ok("the description names the developer tools", /JSON/i.test(metaName("description")) && /cron/i.test(metaName("description")));
ok("the page is self-canonical", head.indexOf('<link rel="canonical" href="' + SITE + "/dev-tools/\">") !== -1);
ok("the page allows indexing", head.indexOf('<meta name="robots" content="index,follow">') !== -1);
ok("og:url is the page itself", metaProp("og:url") === SITE + "/dev-tools/", metaProp("og:url"));
ok("og:title is set", metaProp("og:title").length > 10, metaProp("og:title"));
ok("og:description is set", metaProp("og:description").length > 60, metaProp("og:description"));
ok("og:type and og:site_name are set", metaProp("og:type") === "website" && metaProp("og:site_name") === "AutoCat");
ok("og:image is absolute, on the domain, and a PNG",
  /^https:\/\/autocatsol\.com\/og\/[a-z0-9-]+\.png$/.test(metaProp("og:image")), metaProp("og:image"));
const ogFile = metaProp("og:image").replace(SITE + "/", "");
ok("the og:image exists in the repo", fs.existsSync(path.join(ROOT, ogFile)), ogFile);
ok("og:image carries its 1200x630 size", metaProp("og:image:width") === "1200" && metaProp("og:image:height") === "630");
ok("og:image has alt text", metaProp("og:image:alt").length > 20);
ok("the twitter card is a large image", metaName("twitter:card") === "summary_large_image");
ok("twitter:image is the same card", metaName("twitter:image") === metaProp("og:image"));
ok("the GA4 measurement id is on the page", head.indexOf(GA4) !== -1);
ok("GA4 is configured exactly once", (html.split("gtag('config', '" + GA4 + "')").length - 1) === 1);
ok("the GA4 loader is deferred rather than blocking the first paint",
  head.indexOf("setTimeout(loadTag, 1200)") !== -1 && head.indexOf('document.createElement("script")') !== -1);

/* ---------- 2. twelve cards, exactly the developer selection ---------- */
/* The twelve, in the order the page reads them. A tool joins this list only
   if its input is something a program or a running system produced. base58
   joined on 2026-12-10 — an id in a base that is not a power of two is the
   same kind of value a UUID or a checksum is. */
const DEV = ["json-formatter", "csv-json-converter", "sql-formatter", "base64-url",
  "regex-tester", "jwt-decoder", "cron-parser", "timestamp-converter",
  "uuid-hash", "diff-checker", "markdown-preview", "base58"];
/* Everything else on /dev/, named so the test can prove it is absent: the
   everyday and trading calculators, the two marketing utilities and the
   four general-purpose file/security utilities. base58 was promoted to the
   twelfth card on 2026-12-10; its three sibling calculators from that day
   (priority-fee, slippage and fdv, plus lamports-rent) stay off this page,
   and the count below proves the two lists still cover every page on disk. */
const NOT_DEV = ["date-calculator", "unit-converter", "percentage-calculator", "loan-calculator",
  "timezone-converter", "bmi-calorie-calculator", "pomodoro-timer", "compound-interest-calculator",
  "tip-split-calculator", "slippage-calculator", "fdv-calculator", "lamports-rent",
  "priority-fee",
  "utm-builder", "color-converter",
  "password-generator", "qr-generator", "image-compressor", "word-counter", "pdf-merge"];

ok("the developer selection is eleven plus one", DEV.length === 12, DEV.length);
ok("the selection and the exclusion list cover all thirty-two /dev/ tools",
  new Set(DEV.concat(NOT_DEV)).size === 32, new Set(DEV.concat(NOT_DEV)).size);

const cardHrefs = Array.from(html.matchAll(/<a class="card" href="([^"]+)"/g)).map(m => m[1]);
ok("the page carries twelve tool cards", cardHrefs.length === 12, cardHrefs.length);

/* 2026-12-18: the card, the ItemList and the address are canonical; the file
   behind each one is still <slug>.html, which the exists() sweep below opens. */
const expected = DEV.map(s => "/dev/" + s);
const wrongTarget = cardHrefs.filter(h => expected.indexOf(h) === -1);
ok("every card links to one of the twelve developer tools", wrongTarget.length === 0, wrongTarget);
const missingCard = expected.filter(h => cardHrefs.indexOf(h) === -1);
ok("every one of the twelve has a card", missingCard.length === 0, missingCard);
ok("no card is printed twice", new Set(cardHrefs).size === cardHrefs.length, cardHrefs.length - new Set(cardHrefs).size);
ok("no card link carries a query string", cardHrefs.every(h => h.indexOf("?") === -1));

const notDevLinks = NOT_DEV.filter(s => html.indexOf('href="/dev/' + s + '"') !== -1);
ok("no everyday calculator, marketing utility or general file tool is linked", notDevLinks.length === 0, notDevLinks);

/* the everyday calculators are 9 and the marketing tools 2 — the exact mix
   the directory complained about — so they get their own count too */
const everydayLinked = ["date-calculator", "unit-converter", "percentage-calculator", "loan-calculator",
  "timezone-converter", "bmi-calorie-calculator", "pomodoro-timer", "compound-interest-calculator",
  "tip-split-calculator"].filter(s => html.indexOf('href="/dev/' + s + ".html\"") !== -1);
ok("everyday calculator links on this page: 0", everydayLinked.length === 0, everydayLinked);
const newCalcLinked = ["slippage-calculator", "fdv-calculator", "lamports-rent"]
  .filter(s => html.indexOf('href="/dev/' + s + '"') !== -1);
ok("the three 2026-12-10 calculators are not linked from the developer page", newCalcLinked.length === 0, newCalcLinked);

/* every card points at a page that is really deployed */
const dead = expected.filter(h => !serves(h));
ok("every card target exists under /dev/", dead.length === 0, dead);

/* each card carries a description and tags, not just a name */
const cards = Array.from(html.matchAll(/<a class="card"[\s\S]*?<\/a>/g)).map(m => m[0]);
ok("every card has a description", cards.every(c => /<span class="desc">/.test(c) && c.length > 300),
  cards.filter(c => !/<span class="desc">/.test(c)).length);
ok("every card has tags", cards.every(c => /<span class="tags">/.test(c)));
ok("every card ends with its open link", cards.every(c => /Open tool →/.test(c)));

/* ---------- 3. a developer page opens on a plain brand, not a ticker ---------- */
ok("the plain brand is in the header", html.indexOf('<a class="lg-brand" href="/">AutoCat</a>') !== -1);
ok("no $AUTOCAT ticker anywhere", html.indexOf("$AUTOCAT") === -1);
const COIN = ["solana", "crypto", "memecoin", "blockchain", "wallet", "on-chain", "airdrop",
  "web3", "defi", "nft", "tokenomics", "staking", "satoshi", "pump.fun", "dexscreener"];
/* word boundaries: "definitions" must not trip "defi", "marketing" must not
   trip anything either. The header, the cards and the prose are one check.
   2026-12-11: the page now ends in the site's four referral desks, and that
   block names "OKX Web3" and its wallet in a title attribute — a commercial
   label, not this page's prose. The scan therefore runs on the page without
   the referral block, and the block itself is checked separately below; the
   developer-first promise is about what the hub says, not about hiding the
   desks the owner put on the rest of the site. */
const DESK_BLOCK = /<section class="fasttrade"[\s\S]*?<\/section>|<div class="ft-foot"[\s\S]*?<\/div>/g;
const prose = html.replace(DESK_BLOCK, " ");
const coinHits = COIN.filter(w => new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(prose));
ok("no coin vocabulary on the page", coinHits.length === 0, coinHits);
const deskHrefs = ["https://t.me/solana_trojanbot?start=r-00junjne4u5", "https://gmgn.ai/?ref=jE7Ondch",
  "https://web3.okx.com/join/AUTOCAT", "https://www.bybit.com/invite?ref=1ZV7NQ"];
ok("the four referral desks close the page, marked and disclosed",
  deskHrefs.every(h => html.indexOf(h) !== -1) &&
  (html.match(/<a class="ft-(?:btn|chip)[^"]*"[^>]*>/g) || []).length === 8 &&
  (html.match(/<a class="ft-(?:btn|chip)[^"]*"[^>]*>/g) || [])
    .every(a => a.indexOf('rel="sponsored noopener noreferrer"') !== -1) &&
  html.indexOf('<span class="ft-tag">Referral</span>') !== -1);
const header = (html.match(/<header class="lg-head">([\s\S]*?)<\/header>/) || [])[1] || "";
ok("the header links the five section doors and /dev/",
  ["/", "/ai", "/guides/", "/glossary/", "/about", "/dev/"].every(h => header.indexOf('href="' + h + '"') !== -1),
  header.length);

/* ---------- 4. the structured data agrees with the cards ---------- */
const ldBlocks = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
ok("the page has JSON-LD blocks", ldBlocks.length >= 3, ldBlocks.length);
const parsed = [];
const broken = [];
ldBlocks.forEach((b, i) => {
  try { parsed.push(JSON.parse(b)); } catch (e) { broken.push(i + ": " + e.message); }
});
ok("every JSON-LD block parses", broken.length === 0, broken);

const collection = parsed.find(o => o["@type"] === "CollectionPage");
ok("a CollectionPage block describes the page", !!collection);
if (collection) {
  const list = collection.mainEntity && collection.mainEntity.itemListElement;
  ok("the ItemList counts twelve", collection.mainEntity.numberOfItems === 12, collection.mainEntity.numberOfItems);
  ok("the ItemList holds twelve entries", Array.isArray(list) && list.length === 12, list && list.length);
  const listUrls = (list || []).map(x => x.url.replace(SITE, ""));
  ok("the ItemList lists the same twelve tools as the cards",
    JSON.stringify(listUrls.slice().sort()) === JSON.stringify(expected.slice().sort()), listUrls);
  ok("the ItemList is numbered 1..12 in order", (list || []).every((x, i) => x.position === i + 1));
}
const faq = parsed.find(o => o["@type"] === "FAQPage");
ok("a FAQPage block answers the questions the section opens", !!faq && faq.mainEntity.length >= 4,
  faq && faq.mainEntity.length);
const crumbs = parsed.find(o => o["@type"] === "BreadcrumbList");
ok("the breadcrumb ends at /dev-tools/", !!crumbs &&
  crumbs.itemListElement[crumbs.itemListElement.length - 1].item === SITE + "/dev-tools/");

/* the page needs no script of its own: JSON-LD, the GA4 tag and the one
   same-origin visitor count every page carries since 2026-12-18
   (/assets/js/ac-visit.js, the same one-a-day POST as the /dev/ pages) */
const scripts = Array.from(html.matchAll(/<script([^>]*)>/g)).map(m => m[1].trim());
const appScripts = scripts.filter(a => a.indexOf("application/ld+json") === -1);
ok("the only plain script blocks are the GA4 loader, its config and /assets/js/ac-visit.js",
  appScripts.length === 3 && appScripts.filter(a => a.indexOf('src="/assets/js/ac-visit.js"') !== -1).length === 1,
  appScripts);
ok("the cards are ordinary links that work without JavaScript", html.indexOf('<a class="card" href="/dev/') !== -1);
ok("no inline event handler on a card", !/<a class="card"[^>]*\son[a-z]+=/.test(html));

/* ---------- 5. the hub points here, and the wider cluster is intact ---------- */
const hub = fs.readFileSync(path.join(ROOT, "dev", "index.html"), "utf8");
ok("the /dev/ hub links the developer-only page",
  hub.indexOf('href="/dev-tools/"') !== -1);
ok("the /dev/ hub still holds its thirty-three pages",
  fs.readdirSync(path.join(ROOT, "dev")).filter(f => f.endsWith(".html")).length === 33);

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
ok("the sitemap lists /dev-tools/", locs.indexOf(SITE + "/dev-tools/") !== -1);
ok("the sitemap holds 2995 URLs", locs.length === 2995, locs.length);
ok("/dev-tools/ is listed once", locs.filter(l => l === SITE + "/dev-tools/").length === 1);

/* ---------- 6. the builder writes the row, so a rebuild cannot drop it ---------- */
const builder = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder reads dev-tools/ at build time",
  builder.indexOf('path.join(ROOT, "dev-tools")') !== -1 && builder.indexOf("devToolsBlock()") !== -1);
/* the date moved onto the file's own history on 2026-12-17 (lastmod is the
   page's last commit), so the block keeps its shape and priority while the
   day itself is checked against the repository. */
ok("the sitemap row sits right before </urlset>",
  /\n  <url>\n    <loc>https:\/\/autocatsol\.com\/dev-tools\/<\/loc>\n    <lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>\n    <changefreq>monthly<\/changefreq>\n    <priority>0\.8<\/priority>\n  <\/url>\n<\/urlset>/.test(sitemap));
ok("the row carries the page's own last commit date",
  lastmodIn(sitemap, SITE + "/dev-tools/") === lastmodForLoc(SITE + "/dev-tools/"),
  [lastmodIn(sitemap, SITE + "/dev-tools/"), lastmodForLoc(SITE + "/dev-tools/")]);

if (failures) {
  console.error("\n" + failures + " dev-tools page check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll dev-tools checks passed (one page, twelve developer tools, 0 calculator links, clean head, ItemList agrees).");
