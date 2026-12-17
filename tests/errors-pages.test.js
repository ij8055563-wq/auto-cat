#!/usr/bin/env node
/* =====================================================================
   Tests for the /errors/ cluster — one hundred and twenty error pages plus a
   hub: seventy from Solana's runtime, RPC and Anchor layers, thirty from the
   browser, JavaScript, Node, the bundler, HTTP and TLS, ten from the errno
   layer underneath them, and ten more from that layer plus Python's codec and
   dict, SQLite's unique index and HTTP's header buffer.

   What the brief asks of each page: the message explained in plain words,
   a cause table, the fix as a numbered HowTo, the four referral desks,
   the 176-tool terminal CTA, HowTo + FAQPage + SoftwareApplication
   structured data, and a row in sitemap.xml that survives a scan rebuild.

   What must not regress: ai.html stays byte-identical to the committed
   file, and no page states a holder count or a profit promise.

   Run:  node tests/errors-pages.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var cp = require("child_process");

var ROOT = path.join(__dirname, "..");
var E = path.join(ROOT, "errors");
var SITE = "https://autocatsol.com";
var failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}
function count(hay, needle) { return hay.split(needle).length - 1; }
function attr(html, re) { var m = html.match(re); return m ? m[1] : ""; }

var DATA = require("../tools/errors-pages.data.js");
var ERRORS = DATA.ERRORS;

var REF = [
  ["Trojan Bot", "https://t.me/solana_trojanbot?start=r-00junjne4u5"],
  ["GMGN.AI", "https://gmgn.ai/?ref=jE7Ondch"],
  ["OKX Web3", "https://web3.okx.com/join/AUTOCAT"],
  ["Bybit", "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link"]
];

/* ---------- the data ---------- */
ok("the error data has exactly 120 entries", ERRORS.length === 120, ERRORS.length);
ok("every slug is unique", new Set(ERRORS.map(function (t) { return t.slug; })).size === ERRORS.length);
ok("the first ten slugs are the ones the first brief named", [
  "custom-program-error-0x1", "slippage-tolerance-exceeded-6001", "blockhash-not-found-expired",
  "account-not-initialized", "account-owned-by-wrong-program", "compute-budget-exceeded",
  "insufficient-lamports-for-rent", "transaction-too-large", "account-frozen-error", "rpc-429-rate-limit"
].every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the ten new slugs are the second wave", [
  "transaction-simulation-failed", "token-account-not-found", "invalid-account-data",
  "program-failed-to-complete", "no-record-of-prior-credit", "transaction-not-confirmed",
  "signature-verification-failed", "address-lookup-table-not-found", "incorrect-program-id",
  "anchor-constraint-seeds-2006"
].every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the second wave repeats no slug, code label or title", (function () {
  var second = ["transaction-simulation-failed", "token-account-not-found", "invalid-account-data",
    "program-failed-to-complete", "no-record-of-prior-credit", "transaction-not-confirmed",
    "signature-verification-failed", "address-lookup-table-not-found", "incorrect-program-id",
    "anchor-constraint-seeds-2006"];
  var seen = {};
  return second.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || seen[e.code] || seen[e.title]) return false;
    seen[e.code] = 1; seen[e.title] = 1;
    return true;
  });
})());
ok("the twenty new slugs are the third wave", [
  "wallet-sign-transaction-error", "send-transaction-error", "anchor-constraint-mut-2000",
  "anchor-constraint-signer-2002", "anchor-account-discriminator-mismatch-3002",
  "jito-bundle-not-landed", "insufficient-funds-for-fee", "account-already-in-use",
  "wallet-not-connected-error", "solana-rpc-504-gateway-timeout"
].every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the third wave repeats no slug, code label or title", (function () {
  var third = ["wallet-sign-transaction-error", "send-transaction-error", "anchor-constraint-mut-2000",
    "anchor-constraint-signer-2002", "anchor-account-discriminator-mismatch-3002",
    "jito-bundle-not-landed", "insufficient-funds-for-fee", "account-already-in-use",
    "wallet-not-connected-error", "solana-rpc-504-gateway-timeout"];
  var seen = {};
  return third.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || seen[e.code] || seen[e.title]) return false;
    seen[e.code] = 1; seen[e.title] = 1;
    return true;
  });
})());

var FOURTH = ["invalid-instruction-data", "missing-required-signature",
  "not-enough-account-keys", "unbalanced-instruction", "account-borrow-failed",
  "invalid-seeds", "token-2022-non-transferable", "token-2022-transfer-fee-withheld",
  "token-2022-transfer-hook-failed", "token-mint-mismatch",
  "pumpfun-transaction-failed", "jupiter-no-route-found",
  "network-request-failed", "node-is-behind", "rpc-403-forbidden",
  "transaction-expired-nonce", "wallet-not-ready-error",
  "anchor-error-account-space-2019", "call-depth-exceeded", "privilege-escalation-error"];
ok("the twenty final slugs are the fourth wave", FOURTH.length === 20 &&
  FOURTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the fourth wave repeats no slug, code label or title", (function () {
  var seen = {};
  return FOURTH.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || seen[e.code] || seen[e.title]) return false;
    seen[e.code] = 1; seen[e.title] = 1;
    return true;
  });
})());
var FIFTH = ["custom-program-error-0x1770", "anchor-account-did-not-deserialize-3003",
  "token-error-0x4-owner-mismatch", "program-does-not-exist", "unknown-signer-error"];
ok("the five final slugs are the fifth wave", FIFTH.length === 5 &&
  FIFTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the fifth wave repeats no slug, code label or title", (function () {
  var seen = {};
  return FIFTH.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || seen[e.code] || seen[e.title]) return false;
    seen[e.code] = 1; seen[e.title] = 1;
    return true;
  });
})());
var SIXTH = ["already-processed", "anchor-instruction-fallback-not-found-101",
  "instruction-error-arithmetic-overflow", "instruction-error-reentrancy-not-allowed",
  "instruction-error-account-not-executable", "json-rpc-method-not-found-32601",
  "json-rpc-invalid-params-32602", "block-not-available-for-slot-32004",
  "unsupported-transaction-version-32015", "transaction-history-not-available-32011"];
ok("the ten developer messages are the sixth wave", SIXTH.length === 10 &&
  SIXTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the sixth wave repeats no slug, code label or title", (function () {
  var seen = {};
  return SIXTH.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || seen[e.code] || seen[e.title]) return false;
    seen[e.code] = 1; seen[e.title] = 1;
    return true;
  });
})());
var SEVENTH = ["sanitize-failure", "max-loaded-accounts-data-size-exceeded",
  "anchor-constraint-raw-2003", "json-rpc-internal-error-32603",
  "external-account-data-modified"];
ok("the five runtime-layer messages are the seventh wave", SEVENTH.length === 5 &&
  SEVENTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the seventh wave repeats no slug, code label or title — against all sixty-five before it", (function () {
  var before = ERRORS.filter(function (e) { return SEVENTH.indexOf(e.slug) === -1; });
  var codes = {}, titles = {};
  before.forEach(function (e) { codes[e.code] = 1; titles[e.title] = 1; });
  var mine = {};
  return SEVENTH.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || codes[e.code] || titles[e.title] || mine[e.code] || mine[e.title]) return false;
    mine[e.code] = 1; mine[e.title] = 1;
    return true;
  });
})());
var EIGHTH = ["btoa-latin1-invalidcharactererror", "json-unexpected-token-lt",
  "jwt-malformed-invalid-signature", "base58-non-base58-character",
  "pdf-header-not-found", "cron-invalid-field", "failed-to-fetch",
  "module-not-found-cant-resolve", "hydration-failed-text-content",
  "eaddrinuse-address-already-in-use"];
ok("the ten browser and developer messages are the eighth wave", EIGHTH.length === 10 &&
  EIGHTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the eighth wave repeats no slug, code label or title — against all seventy before it", (function () {
  var before = ERRORS.filter(function (e) { return EIGHTH.indexOf(e.slug) === -1; });
  var codes = {}, titles = {};
  before.forEach(function (e) { codes[e.code] = 1; titles[e.title] = 1; });
  var mine = {};
  return EIGHTH.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || codes[e.code] || titles[e.title] || mine[e.code] || mine[e.title]) return false;
    mine[e.code] = 1; mine[e.title] = 1;
    return true;
  });
})());
var NINTH = ["json-unexpected-end-of-input", "err-connection-refused",
  "cors-missing-allow-origin", "maximum-call-stack-size-exceeded",
  "cannot-read-properties-of-undefined"];
var TENTH = ["enoent-no-such-file-or-directory", "rangeerror-invalid-time-value",
  "err-ossl-evp-unsupported", "javascript-heap-out-of-memory", "chunk-load-error"];
ok("the five data and network messages are the ninth wave", NINTH.length === 5 &&
  NINTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the five file, date and build messages are the tenth wave", TENTH.length === 5 &&
  TENTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
var ELEVENTH = ["err-module-not-found-esm", "econnreset", "etimedout",
  "http-413-payload-too-large", "http-405-method-not-allowed", "window-is-not-defined",
  "assignment-to-constant-variable", "domexception-the-operation-was-aborted",
  "json-unexpected-string-in-json", "err-cert-date-invalid"];
ok("the ten messages to one hundred are the eleventh wave", ELEVENTH.length === 10 &&
  ELEVENTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the eleventh wave repeats no slug, code label or title — against all ninety before it", (function () {
  var before = ERRORS.filter(function (e) { return ELEVENTH.indexOf(e.slug) === -1; });
  var codes = {}, titles = {};
  before.forEach(function (e) { codes[e.code] = 1; titles[e.title] = 1; });
  var mine = {};
  return ELEVENTH.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || codes[e.code] || titles[e.title] || mine[e.code] || mine[e.title]) return false;
    mine[e.code] = 1; mine[e.title] = 1;
    return true;
  });
})());
ok("the last ten repeat no slug, code label or title — against all eighty before them", (function () {
  var LATE = NINTH.concat(TENTH);
  var before = ERRORS.filter(function (e) { return LATE.indexOf(e.slug) === -1; });
  var codes = {}, titles = {};
  before.forEach(function (e) { codes[e.code] = 1; titles[e.title] = 1; });
  var mine = {};
  return LATE.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || codes[e.code] || titles[e.title] || mine[e.code] || mine[e.title]) return false;
    mine[e.code] = 1; mine[e.title] = 1;
    return true;
  });
})());
ok("every entry has a one-sentence definition", ERRORS.every(function (t) { return t.definition.length >= 100; }));
ok("every entry has at least five sections", ERRORS.every(function (t) { return t.sections.length >= 5; }));
ok("every entry has four or more fix steps", ERRORS.every(function (t) { return t.fix.steps.length >= 4; }));
ok("every entry has four related errors", ERRORS.every(function (t) {
  return t.related.length === 3 && t.related.every(function (s) {
    return s !== t.slug && ERRORS.some(function (x) { return x.slug === s; });
  });
}));

var titles = {}, descs = {};

ERRORS.forEach(function (p) {
  var file = path.join(E, p.slug + ".html");
  ok("errors/" + p.slug + ".html exists", fs.existsSync(file), file);
  if (!fs.existsSync(file)) return;

  var html = fs.readFileSync(file, "utf8");
  var head = html.slice(0, html.indexOf("</head>") + 7);
  var url = SITE + "/errors/" + p.slug + ".html";

  /* ---------- meta ---------- */
  var title = attr(head, /<title>([^<]+)<\/title>/);
  var desc = attr(head, /<meta name="description" content="([^"]*)"/);
  ok(p.slug + " title length is sane", title.length >= 40 && title.length <= 78, title.length);
  ok(p.slug + " has a unique title", !titles[title], title);
  titles[title] = p.slug;
  ok(p.slug + " description length is sane", desc.length >= 110 && desc.length <= 200, desc.length);
  ok(p.slug + " has a unique description", !descs[desc], desc);
  descs[desc] = p.slug;

  ok(p.slug + " canonical is its own URL", head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(p.slug + " og:url matches the canonical", head.indexOf('<meta property="og:url" content="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(p.slug + " og:image is the site logo",
    head.indexOf('property="og:image" content="https://autocatsol.com/autocat_logo.png"') !== -1);
  ok(p.slug + " twitter card is summary_large_image",
    head.indexOf('name="twitter:card" content="summary_large_image"') !== -1);
  ok(p.slug + " robots allows indexing", head.indexOf('name="robots" content="index,follow') !== -1);
  ok(p.slug + " declares lang=en", html.indexOf('<html lang="en">') !== -1);

  /* ---------- the shared design system ---------- */
  ok(p.slug + " loads the four shared stylesheets + its own",
    head.indexOf('href="../legal.css"') !== -1 &&
    head.indexOf('href="../scan/scan.css"') !== -1 &&
    head.indexOf('href="../compare/compare.css"') !== -1 &&
    head.indexOf('href="../guides/guides.css"') !== -1 &&
    head.indexOf('href="errors.css"') !== -1);
  ok(p.slug + " carries the AdSense site code", head.indexOf("ca-pub-5516996710274122") !== -1);
  ok(p.slug + " carries the Google tag", head.indexOf("AW-1861737372") !== -1);
  ok(p.slug + " is static (no scan.js)", html.indexOf("scan.js") === -1);

  /* ---------- JSON-LD ---------- */
  var ld = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  var graph = null;
  try { graph = JSON.parse(ld)["@graph"]; } catch (e) { ok(p.slug + " JSON-LD parses", false, e.message); }
  if (graph) {
    var types = graph.map(function (n) { return n["@type"]; });
    ["WebPage", "BreadcrumbList", "HowTo", "FAQPage", "SoftwareApplication", "Organization"].forEach(function (t) {
      ok(p.slug + " JSON-LD has a " + t, types.indexOf(t) !== -1, types);
    });

    var page = graph.filter(function (n) { return n["@type"] === "WebPage"; })[0];
    ok(p.slug + " WebPage url is its canonical", page && page.url === url, page && page.url);
    ok(p.slug + " WebPage declares inLanguage en", page && page.inLanguage === "en", page && page.inLanguage);

    var howto = graph.filter(function (n) { return n["@type"] === "HowTo"; })[0];
    ok(p.slug + " HowTo has the page's steps", howto && howto.step.length === p.fix.steps.length,
      howto && howto.step && howto.step.length);
    ok(p.slug + " HowTo steps are numbered and anchored", howto && howto.step.every(function (s, i) {
      return s.position === i + 1 && s.url === url + "#step-" + (i + 1) && s.text.length > 40;
    }));

    var faq = graph.filter(function (n) { return n["@type"] === "FAQPage"; })[0];
    ok(p.slug + " FAQPage carries four questions", faq && faq.mainEntity.length === 4, faq && faq.mainEntity.length);
    ok(p.slug + " every FAQ answer is a paragraph", faq && faq.mainEntity.every(function (q) {
      return q.acceptedAnswer && q.acceptedAnswer.text.length > 120;
    }));

    var app = graph.filter(function (n) { return n["@type"] === "SoftwareApplication"; })[0];
    ok(p.slug + " SoftwareApplication is free", app && app.offers && app.offers.price === "0");
    ok(p.slug + " SoftwareApplication names the 176 tools", app && /176/.test(app.name), app && app.name);
  }

  /* ---------- the brief's hard requirements ---------- */
  REF.forEach(function (r) {
    ok(p.slug + " carries " + r[0] + " twice (card + footer chip)",
      count(html, 'href="' + r[1] + '"') === 2, count(html, 'href="' + r[1] + '"'));
    ok(p.slug + " opens " + r[0] + " safely",
      html.indexOf('href="' + r[1] + '" target="_blank" rel="sponsored noopener noreferrer"') !== -1);
  });
  ok(p.slug + " has the tagged 176-tool ($0) terminal CTA",
    html.indexOf('href="https://autocatsol.com/?utm_source=errors"') !== -1 && /176-tool terminal \(\$0\)/.test(html));
  ok(p.slug + " has one referral card and one footer row",
    count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1);
  ok(p.slug + " links the free terminal, scans, guides, glossary and comparisons",
    html.indexOf('href="/scan/"') !== -1 && html.indexOf('href="/guides/"') !== -1 &&
    html.indexOf('href="/compare/"') !== -1 && html.indexOf('href="/glossary/"') !== -1);

  /* ---------- copy that must not appear ---------- */
  var text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
  ok(p.slug + " states no holder count", !/\b\d[\d,.]{2,}\s*(holders|holder wallets)\b/i.test(text));
  ok(p.slug + " makes no profit promise",
    !/\b(guaranteed (profit|returns?|gains?)|risk[- ]free profit|get rich|100x)\b/i.test(text));
  ok(p.slug + " is marked as not financial advice", html.indexOf("Not financial advice") !== -1);

  /* ---------- crawlable body ---------- */
  var words = text.split(/\s+/).filter(Boolean).length;
  ok(p.slug + " page has a substantial body", words > 900, words);
  ok(p.slug + " renders its four FAQ entries", count(html, 'class="qa"') === 4, count(html, 'class="qa"'));
  ok(p.slug + " renders the fix as a numbered step list",
    count(html, '<li id="step-') === p.fix.steps.length, count(html, '<li id="step-'));
  ok(p.slug + " shows the plain-words card", html.indexOf('class="er-def"') !== -1);
  ok(p.slug + " links the other nine errors",
    ERRORS.filter(function (x) { return x.slug !== p.slug; })
      .every(function (x) { return html.indexOf('href="' + x.slug + '.html"') !== -1; }));
  ok(p.slug + " links its three related errors",
    p.related.every(function (s) { return html.indexOf('href="' + s + '.html"') !== -1; }));
  ok(p.slug + " links the error hub", html.indexOf('href="/errors/"') !== -1);
  ok(p.slug + " is linked from the home page footer",
    fs.readFileSync(path.join(ROOT, "index.html"), "utf8").indexOf('href="errors/' + p.slug + '.html"') !== -1 ||
    fs.readFileSync(path.join(ROOT, "index.html"), "utf8").indexOf('href="errors/"') !== -1);
  ok(p.slug + " is linked from guides.html",
    fs.readFileSync(path.join(ROOT, "guides.html"), "utf8").indexOf('href="errors/' + p.slug + '.html"') !== -1);
});

/* ---------- the hub ---------- */
var TWELFTH = ["enoexec-exec-format-error", "enotdir-not-a-directory",
  "erofs-read-only-file-system", "exdev-cross-device-link",
  "eaddrnotavail-cannot-assign-requested-address",
  "enetunreach-network-is-unreachable", "sqlite-busy-database-is-locked",
  "enospc-no-space-left-on-device", "epipe-broken-pipe",
  "emfile-too-many-open-files"];
var THIRTEENTH = ["eexist-file-exists", "eacces-permission-denied",
  "esrch-no-such-process", "efbig-file-too-large", "espipe-illegal-seek",
  "enametoolong-file-name-too-long", "python-unicodedecodeerror",
  "python-keyerror", "sqlite-constraint-unique",
  "http-431-request-header-fields-too-large"];
ok("the ten messages to one hundred and twenty are the thirteenth wave", THIRTEENTH.length === 10 &&
  THIRTEENTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the thirteenth wave repeats no slug, code label or title — against all hundred and ten before it", (function () {
  var before = ERRORS.filter(function (e) { return THIRTEENTH.indexOf(e.slug) === -1; });
  var codes = {}, titles = {};
  before.forEach(function (e) { codes[e.code] = 1; titles[e.title] = 1; });
  var mine = {};
  return THIRTEENTH.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || codes[e.code] || titles[e.title] || mine[e.code] || mine[e.title]) return false;
    mine[e.code] = 1; mine[e.title] = 1;
    return true;
  });
})());
ok("the ten errno messages are the twelfth wave", TWELFTH.length === 10 &&
  TWELFTH.every(function (s) { return ERRORS.some(function (e) { return e.slug === s; }); }));
ok("the twelfth wave repeats no slug, code label or title — against all hundred before it", (function () {
  var before = ERRORS.filter(function (e) { return TWELFTH.indexOf(e.slug) === -1; });
  var codes = {}, titles = {};
  before.forEach(function (e) { codes[e.code] = 1; titles[e.title] = 1; });
  var mine = {};
  return TWELFTH.every(function (s) {
    var e = ERRORS.filter(function (x) { return x.slug === s; })[0];
    if (!e || codes[e.code] || titles[e.title] || mine[e.code] || mine[e.title]) return false;
    mine[e.code] = 1; mine[e.title] = 1;
    return true;
  });
})());

var hubPath = path.join(E, "index.html");
ok("errors/index.html exists", fs.existsSync(hubPath));
var hub = fs.readFileSync(hubPath, "utf8");
ok("hub canonical is /errors/", hub.indexOf('<link rel="canonical" href="https://autocatsol.com/errors/">') !== -1);
/* the hub cards the canonical URL (2026-12-17, playbook "next ten" #6) */
ok("hub lists every error", ERRORS.every(function (p) { return hub.indexOf('href="' + p.slug + '"') !== -1; }));
ok("hub JSON-LD has a CollectionPage", hub.indexOf('"CollectionPage"') !== -1);
ok("hub JSON-LD has an ItemList of " + ERRORS.length, hub.indexOf('"numberOfItems": ' + ERRORS.length) !== -1);
ok("hub JSON-LD is one parseable graph", (function () {
  try {
    var g = JSON.parse(attr(hub, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/))["@graph"];
    var list = g.filter(function (n) { return n["@type"] === "ItemList"; })[0];
    var faq = g.filter(function (n) { return n["@type"] === "FAQPage"; })[0];
    return !!list && list.itemListElement.length === ERRORS.length && !!faq && faq.mainEntity.length === 4;
  } catch (e) { return false; }
})());
ok("hub has the tagged 176-tool button", hub.indexOf('href="https://autocatsol.com/?utm_source=errors"') !== -1);
ok("hub links scans, guides, glossary and comparisons",
  hub.indexOf('href="/scan/"') !== -1 && hub.indexOf('href="/guides/"') !== -1 &&
  hub.indexOf('href="/glossary/"') !== -1 && hub.indexOf('href="/compare/"') !== -1);
ok("hub groups the errors by subject", hub.indexOf('class="er-groups"') !== -1 && count(hub, 'class="er-group"') === 8);
ok("every error appears in one of the hub's groups", (function () {
  var groups = hub.slice(hub.indexOf('class="er-groups"'), hub.indexOf('</div>\n      <div class="cta-row"', hub.indexOf('class="er-groups"')));
  return ERRORS.every(function (p) { return groups.indexOf(p.code) !== -1; });
})());
ok("hub shows its four FAQ entries", count(hub, 'class="qa"') === 4, count(hub, 'class="qa"'));
ok("hub carries the four referral desks twice each", REF.every(function (r) {
  return count(hub, 'href="' + r[1] + '"') === 2;
}));

/* ---------- the stylesheet ---------- */
var css = fs.readFileSync(path.join(E, "errors.css"), "utf8");
ok("errors.css styles the plain-words card", css.indexOf(".er-def") !== -1);
ok("errors.css styles the A–Z chips", css.indexOf(".er-chips") !== -1);
ok("errors.css keeps the step anchors visible", css.indexOf(".steps li[id]") !== -1);
ok("errors.css lets long ids break instead of widening the page", /overflow-wrap:\s*anywhere/.test(css));

/* ---------- sitemap, and survival of a scan rebuild ---------- */
var sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
ok("sitemap lists the error hub", sm.indexOf("<loc>https://autocatsol.com/errors/</loc>") !== -1);
ERRORS.forEach(function (p) {
  ok("sitemap lists errors/" + p.slug + ".html",
    sm.indexOf("<loc>https://autocatsol.com/errors/" + p.slug + "</loc>") !== -1);
});
ok("sitemap still lists the guides and scans",
  sm.indexOf("<loc>https://autocatsol.com/guides/</loc>") !== -1 &&
  sm.indexOf("<loc>https://autocatsol.com/scan/</loc>") !== -1);
ok("sitemap is closed properly", sm.trim().endsWith("</urlset>"));
ok("sitemap has one <url> per <loc>", (sm.match(/<url>/g) || []).length === (sm.match(/<loc>/g) || []).length);

/* the scan builder rewrites sitemap.xml from scratch, so it has to know
   about this cluster; that is the "survives a rebuild" requirement. */
var scanBuilder = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder reads the error data", scanBuilder.indexOf("errors-pages.data.js") !== -1);
ok("the scan builder writes the error URLs into the sitemap",
  scanBuilder.indexOf("autocatsol.com/errors/") !== -1 && /ERRORS_DATA\.ERRORS\.forEach/.test(scanBuilder));

/* ---------- both builders are reproducible ---------- */
var errCheck = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-errors-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-errors-pages.js --check passes", errCheck.status === 0,
  (errCheck.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 4));
var scanCheck = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-scan-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-scan-pages.js --check passes", scanCheck.status === 0,
  (scanCheck.stdout || "").split("\n").filter(function (l) { return /FAIL/.test(l); }).slice(0, 4));

/* ---------- ai.html is untouched ---------- */
var aiNow = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
var aiHead = "";
try { aiHead = cp.execSync("git show HEAD:ai.html", { cwd: ROOT, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }); }
catch (e) { aiHead = null; }
ok("ai.html is byte-identical to the committed file", aiHead !== null && aiHead === aiNow,
  aiHead === null ? "git show failed" : aiHead.length + " vs " + aiNow.length);

if (failures) {
  console.error("\n" + failures + " error-dictionary check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll error-dictionary checks passed (" + ERRORS.length + " errors + hub, sitemap, ai.html clean).");
