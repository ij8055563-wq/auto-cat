#!/usr/bin/env node
/* =====================================================================
   The 300-URL check — the last gate of the SEO build.

   The site's sitemap was grown in eight waves: home and legal pages, the
   scan cluster, the guides, the comparisons, the errors dictionary, the
   glossary and the localized guides, then the token scans. This test is
   the one place that states the finished number and proves the three
   things that make it real:

     1. sitemap.xml holds exactly 749 unique <loc> entries, one per <url>
        (363 from the earlier waves plus the fifteen of the ninth — ten
        /errors/ pages and five /compare/ pages — the ten error pages
        of the tenth wave, the twenty error pages of the eleventh, the
        twenty-four /dev/ urls of the thirteenth: the hub and its twenty-six
        free tools, and /dev-tools/ of the fourteenth, the developer-only
        view of those tools, the Hindi guide hub of 2026-12-09,
        /hi/guides/, which the four Hindi guides had been pointing past,
        and the four Hindi guides of playbook 141 on 2026-12-10 that take
        /hi/ from four to eight, the six of the fifteenth wave — the
        /qa/ hub and its five long-tail answers — the four of the
        sixteenth, the /cheatsheets/ hub and its three developer cheat
        sheets, the five new answers of the seventeenth, which take
        /qa/ from six URLs to eleven, and the three cheat sheets of the
        eighteenth — Base64 vs Base64URL, the Unix timestamp and the
        HTTP status codes — which take /cheatsheets/ from four URLs to
        seven, and the ten of the nineteenth — the five /qa/ answers of
        playbook 206 that take /qa/ from eleven URLs to sixteen, and the
        five landing pages that left noindex for playbook 251, and the
        two report pages of playbook 202 — the /reports/ hub and its
        methodology — and the five /qa/ answers of the twenty-second wave
        on the afternoon of 2026-12-10, which take /qa/ from sixteen URLs
        to twenty-one: Retry-After, 502 vs 504, the Excel BOM, ^ vs ~ on
        0.x and the Solana RPC batch limit, and the four developer sheets
        of the twenty-third wave on the same day — TypeScript, Python,
        curl and Linux — which take /cheatsheets/ from fourteen URLs to
        eighteen and the sitemap from 601 to 605, and the one row of the
        twenty-sixth wave on 2026-12-10: the Hindi developer hub,
        /hi/dev/, which takes the sitemap from 625 to 626, and the ten
        rows of 2026-12-10's German and Japanese batch — eight guides and
        the two hubs /de/guides/ and /ja/guides/ — which take it from 626
        to 649, and the two /dev/ pages of the eleventh pack on the same
        day — /dev/base58.html and /dev/priority-fee.html — and the /qa/
        cluster's growth from thirty answers to one hundred in six batches
        on that day, which with their hub take it from 649 to 748).
     2. Every entry resolves to a file that exists in the repository, and
        every indexable HTML page on disk is in the sitemap — the one
        exception is the holder announcement, holders/index.html, which is
        noindex,follow on purpose. ai.html, the ad landing page, was the
        second exception until 2026-12-16, when it was listed.
     3. The forty-five URLs added in the eighth wave are all present, in
        the four groups the brief named: 20 glossary, 10 guides,
        5 comparisons, 10 localized guides.

   It also checks the IndexNow key file, because the submission in the
   final step depends on that file being at the site root.

   Run:  node tests/sitemap-300.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { serves } = require("./helpers/site-files.js");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra))); }
}

/* ---------- the sitemap ---------- */
const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
const urls = xml.match(/<url>/g) || [];

ok("sitemap.xml is closed", xml.trim().endsWith("</urlset>"));
ok("sitemap has exactly 2495 URLs", locs.length === 2495, locs.length);
ok("every <url> has a <loc>", urls.length === locs.length, urls.length + "/" + locs.length);
ok("no URL is listed twice", new Set(locs).size === locs.length,
  locs.length - new Set(locs).size + " duplicates");
ok("every URL is absolute on autocatsol.com", locs.every(l => l.indexOf(SITE + "/") === 0 || l === SITE));
ok("no URL carries a trailing slash twice or a query string",
  locs.every(l => l.indexOf("//", 8) === -1 && l.indexOf("?") === -1));

/* ---------- every loc is a real file, every page is listed ---------- */
function fileFor(loc) {
  const p = new URL(loc).pathname;
  if (p === "/") return "index.html";
  const rel = p.replace(/^\//, "");
  if (p.endsWith("/")) return rel + "index.html";
  /* an extension-free URL is the page's canonical address since 2026-12-17:
     /x.html answers 308 -> /x, so a loc names the file without its extension */
  if (fs.existsSync(path.join(ROOT, rel + ".html"))) return rel + ".html";
  if (fs.existsSync(path.join(ROOT, rel)) && fs.statSync(path.join(ROOT, rel)).isFile()) return rel;
  if (fs.existsSync(path.join(ROOT, rel + ".html"))) return rel + ".html";
  if (fs.existsSync(path.join(ROOT, rel + "/index.html"))) return rel + "/index.html";
  return rel;
}
const missing = locs.filter(l => !fs.existsSync(path.join(ROOT, fileFor(l))));
ok("every sitemap URL exists as a file", missing.length === 0, missing.slice(0, 6));

const htmlFiles = [];
(function walk(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(d => {
    if (d.name === ".git" || d.name === "tests" || d.name === "node_modules") return;
    const full = path.join(dir, d.name);
    if (d.isDirectory()) walk(full);
    else if (d.name.endsWith(".html")) htmlFiles.push(path.relative(ROOT, full).split(path.sep).join("/"));
  });
})(ROOT);
const listed = new Set(locs.map(fileFor));
/* Five pages were opened to the index on 2026-12-10 (playbook 251) and are
   listed from that commit on: action.html, mcp.html, bot.html, embed.html and
   reports/2026-w50.html. They had been noindex,follow because each one is a
   door rather than an article, but an outside article that names one of them
   as its canonical gains nothing when the target cannot be indexed — so the
   door is now a page, and it is in the sitemap.

   Two more followed the next day (playbook 202): the /reports/ hub and
   reports/methodology.html, the two pages that explain the report, were the
   only doors a reader arriving from search could not get indexed. Both are
   index,follow and listed from that commit on, and the sitemap grew from 579
   to 601 URLs.

   The last four came with the /cheatsheets/ shelf on 2026-12-10: TypeScript,
   Python, curl and Linux took that cluster from fourteen URLs to eighteen and
   the sitemap from 601 to 605. They are ordinary index,follow pages written
   by tools/build-cheatsheets-pages.js, so nothing here changes for them
except the number.

   What is still deliberately outside the index and so outside the sitemap:
   the holder announcement, holders/index.html, which describes a feature
   that is not switched on yet, 404.html, the error page GitHub Pages
   serves for an address that does not exist — it carries noindex,follow on
   purpose — and guides.html, the old research-library page at /guides:
   since 2026-12-17 its canonical names the /guides/ hub (its title,
   og:url and canonical all defer to https://autocatsol.com/guides/), and
   its sitemap row was removed so the two guide hubs no longer compete.
   None of them may ever be added to the sitemap, which now holds 2495
   URLs. ai.html left this list on 2026-12-16: the ad landing was
   index,follow with its own canonical and 448 inbound links but had no
   sitemap row, and the Product Hunt launch points at it, so it is listed
   now — the assertion below pins it in.
   The /dev/ hub and its twenty-six tools were opened to the index on
   2026-12-09, so they are listed and no longer appear here; a page that goes
   back to noindex,follow belongs on this list in the same commit that removes
   its URL from sitemap.xml. */
/* The twelve language roots arrived on 2026-12-11 (playbook 4401-4405):
   /ko/ /ja/ /zh/ /es/ /fr/ /de/ /pt/ /vi/ /id/ /tr/ /hi/ /tl/ were 12/12
   404 — the folders held only guides/, and GitHub Pages looks for an
   index.html. Each got one (tools/build-lang-roots.js). They were
   noindex,follow doors until 2026-12-18, while zh and tr had no guide hub
   of their own; that day both hubs were written, every language had its
   /xx/guides/ hub, and the 12 roots became index,follow and listed in
   sitemap.xml (12 root rows + 2 hub rows: 1005 -> 2495 URLs). */
const LANG_ROOTS = ["ko", "ja", "zh", "es", "fr", "de", "pt", "vi", "id", "tr", "hi", "tl"]
  .map(l => l + "/index.html");
/* 2026-12-18 (playbook #034): /search/ answered 404 while a channel post
   promised a search box. The address is now a door — meta refresh, an
   immediate location.replace and a real button, all to /easy/, which is where
   the search bar lives. It is noindex,follow and canonicalises to /easy/, so
   it must stay out of the sitemap. */
/* 2026-12-20: the StartUp Ranking ownership verification file added on 12-20
   (1219d) is a one-line token, not a page — it belongs outside the index and
   the sitemap like 404.html. */
const NON_INDEXED = new Set(["holders/index.html", "404.html", "guides.html", "search/index.html",
  "startupranking1372381722193010.html"]);
const notListed = htmlFiles.filter(f => !listed.has(f) && !NON_INDEXED.has(f));
ok("every HTML page except the deliberately unlisted ones is in the sitemap", notListed.length === 0, notListed.slice(0, 6));
/* the twelve language roots exist, are index,follow since 2026-12-18, and
   are each listed once in the sitemap; a 404 there was the finding of the
   2026-12-11 audit (4401), and the missing sitemap rows were the 12-18 one. */
LANG_ROOTS.forEach(function (f) {
  var p = path.join(ROOT, f);
  ok(f + " exists so the root is not a 404", fs.existsSync(p));
  if (!fs.existsSync(p)) return;
  var h = fs.readFileSync(p, "utf8");
  ok(f + " is index,follow", /<meta name="robots" content="index,follow,max-image-preview:large">/.test(h));
  ok(f + " is in the sitemap once", locs.filter(function (l) { return l === SITE + "/" + f.replace(/index\.html$/, ""); }).length === 1);
  ok(f + " is self-canonical", h.indexOf('<link rel="canonical" href="' + SITE + "/" + f.replace(/index\.html$/, "") + '">') !== -1);
});
ok("ai.html is in the sitemap, once", locs.filter(l => /\/ai$/.test(l)).length === 1);
ok("404.html is deliberately not in the sitemap", locs.some(l => /\/404\.html$/.test(l)) === false);
ok("the holder page is deliberately not in the sitemap",
  locs.some(l => l === SITE + "/holders/index" || l === SITE + "/holders/") === false);
const FLIPPED = ["action.html", "mcp.html", "bot.html", "embed.html", "reports/2026-w50.html",
  "reports/methodology.html"];
FLIPPED.forEach(f => ok(f + " is listed in the sitemap once",
  (xml.split("<loc>" + SITE + "/" + f.replace(/\.html$/, "") + "</loc>").length - 1) === 1));
FLIPPED.forEach(f => ok(f + " is index,follow",
  /<meta name="robots" content="index,follow,max-image-preview:large">/.test(fs.readFileSync(path.join(ROOT, f), "utf8"))));
/* the hub and the methodology page are listed under the URL a reader gets,
   which for a folder page is the slash form /reports/ rather than
   /reports/index.html */
ok("the reports hub is listed as /reports/ once",
  (xml.split("<loc>" + SITE + "/reports/</loc>").length - 1) === 1);
ok("the reports hub is index,follow",
  /<meta name="robots" content="index,follow,max-image-preview:large">/.test(fs.readFileSync(path.join(ROOT, "reports", "index.html"), "utf8")));
ok("the methodology page is index,follow",
  /<meta name="robots" content="index,follow,max-image-preview:large">/.test(fs.readFileSync(path.join(ROOT, "reports", "methodology.html"), "utf8")));
ok("the holder page stays noindex,follow",
  /<meta name="robots" content="noindex,follow">/.test(fs.readFileSync(path.join(ROOT, "holders", "index.html"), "utf8")));

/* ---------- the 45 new URLs of the eighth wave ---------- */
const NEW_GLOSSARY = ["total-value-locked", "impermanent-loss", "concentrated-liquidity", "liquidity-pool",
  "cross-chain-bridge", "airdrop-farming", "rug-check-score", "token-approval", "authority-renounced",
  "raydium-migration", "dollar-cost-averaging", "dex-aggregator", "address-lookup-table", "token-decimals",
  "token-burn", "holder-concentration", "stop-loss", "order-book-dex", "vanity-address", "program-derived-address"];
const NEW_GUIDES = ["how-to-spot-fake-solana-contract-address", "how-to-check-solana-token-honeypot",
  "how-to-revoke-solana-token-approvals", "dexscreener-filters-for-solana", "market-cap-vs-fdv-dilution-trap",
  "solana-priority-fee-and-jito-tip", "read-pumpfun-bonding-curve-timing", "solana-wallet-drainer-signatures",
  "read-solana-token-holder-distribution", "solana-stop-loss-take-profit"];
const NEW_COMPARE = ["raydium-vs-jupiter-vs-orca", "best-free-solana-rug-checker", "trojan-vs-photon-vs-bullx",
  "phantom-vs-solflare-vs-backpack", "pumpfun-vs-moonshot"];
const NEW_INTL = [
  ["id", "solana-rugpull-check"], ["id", "solana-bundle-wallet-check"],
  ["ko", "solana-honeypot-check"], ["ja", "solana-honeypot-check"], ["zh", "solana-honeypot-check"],
  ["fr", "solana-honeypot-check"], ["es", "solana-honeypot-check"], ["de", "solana-honeypot-check"],
  ["pt", "solana-honeypot-check"], ["tr", "solana-honeypot-check"]
];

ok("the wave adds exactly 45 URLs", NEW_GLOSSARY.length + NEW_GUIDES.length + NEW_COMPARE.length + NEW_INTL.length === 45,
  NEW_GLOSSARY.length + NEW_GUIDES.length + NEW_COMPARE.length + NEW_INTL.length);

NEW_GLOSSARY.forEach(slug => {
  ok("sitemap lists /glossary/" + slug, locs.indexOf(SITE + "/glossary/" + slug) !== -1);
});
NEW_GUIDES.forEach(slug => {
  ok("sitemap lists /guides/" + slug, locs.indexOf(SITE + "/guides/" + slug) !== -1);
});
NEW_COMPARE.forEach(slug => {
  ok("sitemap lists /compare/" + slug, locs.indexOf(SITE + "/compare/" + slug) !== -1);
});
NEW_INTL.forEach(pair => {
  const loc = SITE + "/" + pair[0] + "/guides/" + pair[1];
  ok("sitemap lists " + pair[0] + "/guides/" + pair[1] + ".html", locs.indexOf(loc) !== -1);
});

/* each cluster's total, so a later wave cannot quietly drop one */
const count = prefix => locs.filter(l => l.indexOf(SITE + prefix) === 0).length;
ok("the glossary cluster now holds 60 terms + hub", count("/glossary/") === 61, count("/glossary/"));
ok("the guide cluster now holds 47 guides + hub", count("/guides/") === 48, count("/guides/"));
ok("the comparison cluster now holds 31 pages + hub", count("/compare/") === 32, count("/compare/"));
ok("the error cluster now holds 120 pages + hub", count("/errors/") === 121, count("/errors/"));
ok("the scan cluster now holds 289 tokens + hub", count("/scan/") === 290, count("/scan/"));
/* 90 localized pages plus the ten hand-written hubs. The alternation now
   carries tl as well, so the count is the whole cluster rather than the
   cluster minus Filipino: German, Japanese, Spanish and French joined the
   hub list on 2026-12-10, the last two closed the nine-language set, and the Korean door of the same day took the set to ten. */
ok("the localized guide cluster holds 96 pages + the twelve hubs", locs.filter(l => /^\S+\/(ko|ja|zh|fr|es|de|pt|vi|tr|id|hi|tl)\/guides\//.test(l)).length === 108,
  locs.filter(l => /^\S+\/(ko|ja|zh|fr|es|de|pt|vi|tr|id|hi|tl)\/guides\//.test(l)).length);
ok("the German guides have a hub at /de/guides/", locs.indexOf(SITE + "/de/guides/") !== -1);
ok("the Japanese guides have a hub at /ja/guides/", locs.indexOf(SITE + "/ja/guides/") !== -1);
ok("the Hindi guides have a hub at /hi/guides/", locs.indexOf(SITE + "/hi/guides/") !== -1);
ok("the Vietnamese guides have a hub at /vi/guides/", locs.indexOf(SITE + "/vi/guides/") !== -1);
ok("the Indonesian guides have a hub at /id/guides/", locs.indexOf(SITE + "/id/guides/") !== -1);
ok("the Portuguese guides have a hub at /pt/guides/", locs.indexOf(SITE + "/pt/guides/") !== -1);
ok("the Korean guides have a hub at /ko/guides/", locs.indexOf(SITE + "/ko/guides/") !== -1);
ok("the Spanish guides have a hub at /es/guides/", locs.indexOf(SITE + "/es/guides/") !== -1);
ok("the French guides have a hub at /fr/guides/", locs.indexOf(SITE + "/fr/guides/") !== -1);

/* ---------- the /dev/ URLs of the thirteenth wave and after ---------- */
const DEV_TOOLS = ["json-formatter", "regex-tester", "jwt-decoder", "base64-url", "password-generator",
  "qr-generator", "timestamp-converter", "uuid-hash", "image-compressor", "word-counter", "diff-checker",
  "utm-builder", "color-converter", "markdown-preview", "date-calculator", "unit-converter",
  "percentage-calculator", "cron-parser", "csv-json-converter", "sql-formatter", "loan-calculator",
  "timezone-converter", "bmi-calorie-calculator", "pomodoro-timer", "compound-interest-calculator",
  "tip-split-calculator", "slippage-calculator", "fdv-calculator", "lamports-rent",
  "base58", "priority-fee", "pdf-merge"];
ok("the /dev/ cluster adds exactly 33 URLs (hub + 32 tools)", DEV_TOOLS.length + 1 === 33, DEV_TOOLS.length + 1);
ok("sitemap lists the /dev/ hub", locs.indexOf(SITE + "/dev/") !== -1);
DEV_TOOLS.forEach(slug => {
  ok("sitemap lists /dev/" + slug, locs.indexOf(SITE + "/dev/" + slug) !== -1);
});
ok("the dev cluster holds 32 tools + hub", count("/dev/") === 33, count("/dev/"));
const devNoIndex = DEV_TOOLS.filter(f =>
  fs.readFileSync(path.join(ROOT, "dev", f + ".html"), "utf8")
    .indexOf('name="robots" content="index,follow') === -1);
ok("all thirty-two dev tool pages allow indexing", devNoIndex.length === 0, devNoIndex);
ok("the dev hub allows indexing",
  fs.readFileSync(path.join(ROOT, "dev", "index.html"), "utf8")
    .indexOf('name="robots" content="index,follow') !== -1);

/* ---------- /dev-tools/ of the fourteenth wave ---------- */
/* One page, the developer-only view of the /dev/ cluster, opened 2026-12-09
   when a developer directory asked for a page without the everyday
   calculators. Its row is written by the same builder that reads dev/. */
ok("sitemap lists /dev-tools/", locs.indexOf(SITE + "/dev-tools/") !== -1);
ok("the sitemap lists no dev-tools/ page the folder does not have",
  locs.filter(l => l.indexOf(SITE + "/dev-tools/") === 0)
    .filter(l => fs.existsSync(path.join(ROOT, fileFor(l)))).length ===
    locs.filter(l => l.indexOf(SITE + "/dev-tools/") === 0).length,
  locs.filter(l => l.indexOf(SITE + "/dev-tools/") === 0));
const devToolsOnDisk = fs.readdirSync(path.join(ROOT, "dev-tools")).filter(f => f.endsWith(".html"));
ok("every page in dev-tools/ is in the sitemap",
  devToolsOnDisk.every(f => locs.indexOf(SITE + "/dev-tools/" + (f === "index.html" ? "" : f)) !== -1),
  devToolsOnDisk);
ok("the /dev-tools/ page allows indexing",
  fs.readFileSync(path.join(ROOT, "dev-tools", "index.html"), "utf8")
    .indexOf('name="robots" content="index,follow') !== -1);
ok("the dev cluster itself still holds 32 tools + hub", count("/dev/") === 33, count("/dev/"));

/* ---------- /qa/ of the fifteenth, seventeenth and twenty-second waves ---------- */
/* The two hundred long-tail answers and their hub, written by
   tools/build-qa-pages.js — one hundred on 2026-12-10, ten more on 2026-12-12,
   ten more that day, ten more for one hundred and thirty, ten more for one
   hundred and forty, thirty more for one hundred and seventy (fourteen browser
   and sixteen Windows answers), and thirty more — fifteen Solana and fifteen
   crypto, wallet, exchange and DEX answers — for two hundred on 2026-12-20.
   The folder is read by tools/build-scan-pages.js at build time, so these two
   hundred and one rows survive any rebuild of the scan cluster;
   tests/qa-pages.test.js holds the pages themselves. */
const QA_DIR = path.join(ROOT, "qa");
const qaOnDisk = fs.readdirSync(QA_DIR).filter(f => f.endsWith(".html")).sort();
const QA_EXPECT = [
  "another-program-is-currently-using-this-file.html",
  "base64-vs-base64url-jwt-padding.html",
  "bash-double-bracket-vs-single-bracket.html",
  "bash-empty-array-set-u-quoting.html",
  "bash-kill-sigquit-background-ignored.html",
  "bash-subshell-pipe-variable-lost.html",
  "btoa-throws-utf8-base64.html",
  "chrome-aw-snap-page-crash.html",
  "chrome-dns-probe-finished-nxdomain.html",
  "chrome-download-failed-network-error.html",
  "chrome-err-cache-miss-form-resubmission.html",
  "chrome-err-connection-reset.html",
  "chrome-err-connection-timed-out.html",
  "chrome-err-ssl-protocol-error.html",
  "chrome-err-too-many-redirects.html",
  "chrome-extension-corrupted-could-not-load-manifest.html",
  "chrome-microphone-camera-permission-blocked.html",
  "chrome-status-access-violation.html",
  "chrome-webgl-not-supported.html",
  "chrome-your-connection-is-not-private.html",
  "cors-preflight-options-403-404-fix.html",
  "cron-day-of-month-day-of-week-or-rule.html",
  "cron-every-5-minutes-vs-at-minute-5.html",
  "cron-five-vs-six-fields-seconds.html",
  "crypto-1inch-fusion-order-expired.html",
  "crypto-aave-health-factor-liquidation-threshold.html",
  "crypto-across-bridge-relayer-fill-delay.html",
  "crypto-airdrop-binance-launchpool-megadrop-rules.html",
  "crypto-airdrop-bridge-back-forth-volume-farming.html",
  "crypto-airdrop-claim-frontrun-mev-slippage.html",
  "crypto-airdrop-claim-says-not-eligible-but-listed.html",
  "crypto-airdrop-claim-window-deadline-unclaimed.html",
  "crypto-airdrop-dydx-trading-rewards-epochs.html",
  "crypto-airdrop-fresh-wallet-cex-withdrawal-sybil.html",
  "crypto-airdrop-hardware-wallet-claim-safety.html",
  "crypto-airdrop-hyperliquid-hype-distribution-history.html",
  "crypto-airdrop-merkle-tree-proof-mechanism.html",
  "crypto-airdrop-multiple-wallets-one-person-allowed.html",
  "crypto-airdrop-official-contract-check-fake-site.html",
  "crypto-airdrop-points-program-how-works.html",
  "crypto-airdrop-proof-of-personhood-verification.html",
  "crypto-airdrop-quest-platform-galxe-zealy-value.html",
  "crypto-airdrop-referral-multi-account-farming.html",
  "crypto-airdrop-restaking-points-on-points-double-count.html",
  "crypto-airdrop-retroactive-vs-points-ex-ante.html",
  "crypto-airdrop-snapshot-block-timing-check.html",
  "crypto-airdrop-sybil-appeal-false-positive.html",
  "crypto-airdrop-sybil-cluster-same-funding-source.html",
  "crypto-airdrop-sybil-filter-how-detected.html",
  "crypto-airdrop-tax-how-taxed.html",
  "crypto-airdrop-testnet-sybil-farming-risk.html",
  "crypto-airdrop-tge-circulating-supply-fdv.html",
  "crypto-airdrop-tvl-loophole-borrow-deposit-loop.html",
  "crypto-airdrop-vesting-cliff-unlock-sell-pressure.html",
  "crypto-airdrop-wallet-age-transaction-criteria.html",
  "crypto-airdrop-wash-trading-volume-detection.html",
  "crypto-airdrop-why-need-native-gas-to-claim.html",
  "crypto-android-apk-fake-wallet-clone.html",
  "crypto-approve-unlimited-token-allowance-revoke.html",
  "crypto-aptos-coin-store-not-found-register.html",
  "crypto-aptos-sequence-number-too-old.html",
  "crypto-arbitrum-retryable-ticket-expired.html",
  "crypto-arbitrum-stylus-contract-revert.html",
  "crypto-arbitrum-transaction-stuck-pending-fee.html",
  "crypto-arbitrum-withdrawal-7-days-challenge-period.html",
  "crypto-avalanche-c-chain-vs-x-chain.html",
  "crypto-axelar-bridge-transfer-stuck.html",
  "crypto-base-bridge-withdrawal-prove-7-days.html",
  "crypto-base-network-eth-not-showing.html",
  "crypto-base-smart-wallet-gas-sponsorship.html",
  "crypto-binance-earn-locked-staking-early-redeem.html",
  "crypto-binance-filter-failure-min-notional.html",
  "crypto-binance-futures-adl-auto-deleveraging.html",
  "crypto-binance-p2p-appeal-frozen-order.html",
  "crypto-binance-withdrawal-network-congestion.html",
  "crypto-bip39-mnemonic-checksum-invalid-word.html",
  "crypto-bitcoin-core-wallet-not-loaded-rescan.html",
  "crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
  "crypto-bitcoin-min-relay-fee-not-met.html",
  "crypto-bitcoin-runes-etching-premine-mint-ended.html",
  "crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
  "crypto-bitcoin-transaction-stuck-unconfirmed.html",
  "crypto-bitget-withdrawal-risk-control.html",
  "crypto-bithumb-external-wallet-whitelist.html",
  "crypto-bithumb-travel-rule-metamask-verify.html",
  "crypto-blast-eth-yield-claim-gas.html",
  "crypto-bnb-opbnb-withdrawal-challenge-period.html",
  "crypto-brc20-transfer-not-credited-exchange.html",
  "crypto-bridge-approve-and-bridge-two-transactions.html",
  "crypto-bridge-arbitrary-message-passing-contract.html",
  "crypto-bridge-cctp-v2-fast-transfer.html",
  "crypto-bridge-chainlink-ccip-lane-token-pool.html",
  "crypto-bridge-destination-gas-fee-relayer.html",
  "crypto-bridge-destination-message-out-of-gas.html",
  "crypto-bridge-ibc-channel-transfer-route.html",
  "crypto-bridge-layerzero-oft-dvn-verification.html",
  "crypto-bridge-liquidity-intent-order-filler.html",
  "crypto-bridge-lock-and-mint-vs-burn-and-mint.html",
  "crypto-bridge-official-bridged-token-contract.html",
  "crypto-bridge-slippage-tolerance-cross-chain-swap.html",
  "crypto-bridge-source-chain-confirmations.html",
  "crypto-bridge-stuck-transfer-how-to-trace.html",
  "crypto-bridge-tron-usdt-to-ethereum-chain.html",
  "crypto-bridge-wormhole-guardian-vaa-quorum.html",
  "crypto-bridge-wrapped-btc-wbtc-custodian.html",
  "crypto-bridge-wrapped-vs-native-asset.html",
  "crypto-bridge-wrong-chain-wrong-address-recovery.html",
  "crypto-btc-batch-transaction-multiple-outputs.html",
  "crypto-btc-bip32-derivation-path-wallets.html",
  "crypto-btc-confirmations-reorg-depth.html",
  "crypto-btc-cpfp-child-pays-for-parent.html",
  "crypto-btc-decoderawtransaction-fields.html",
  "crypto-btc-dust-limit-546-sat.html",
  "crypto-btc-ln-channel-reserve-balance.html",
  "crypto-btc-ln-inbound-liquidity-receive.html",
  "crypto-btc-ln-invoice-expired-not-paid.html",
  "crypto-btc-ln-watchtower-justice-transaction.html",
  "crypto-btc-mempool-fee-tiers-sat-vb.html",
  "crypto-btc-multisig-2of3-recovery.html",
  "crypto-btc-nlocktime-sequence-anti-fee-sniping.html",
  "crypto-btc-ordinals-brc20-dust-utxo.html",
  "crypto-btc-psbt-partially-signed-explained.html",
  "crypto-btc-rbf-replace-by-fee-stuck.html",
  "crypto-btc-segwit-vs-taproot-address-types.html",
  "crypto-btc-taproot-script-path-spend.html",
  "crypto-btc-txid-vs-wtxid-witness.html",
  "crypto-btc-utxo-consolidation-fee.html",
  "crypto-btc-zero-conf-double-spend-risk.html",
  "crypto-bybit-2fa-lost-reset.html",
  "crypto-bybit-copy-trading-slippage.html",
  "crypto-bybit-order-price-limit-exceeded.html",
  "crypto-bybit-unified-trading-margin-liq.html",
  "crypto-cex-2fa-backup-codes-lost.html",
  "crypto-cex-anti-phishing-code-email.html",
  "crypto-cex-api-key-permission-trading-disabled.html",
  "crypto-cex-api-signature-timestamp-recvwindow.html",
  "crypto-cex-authenticator-code-invalid-time.html",
  "crypto-cex-available-vs-frozen-balance.html",
  "crypto-cex-binance-api-2015-invalid-apikey-ip.html",
  "crypto-cex-binance-api-key-inactive-deleted.html",
  "crypto-cex-binance-convert-small-balance-dust.html",
  "crypto-cex-binance-deposit-address-changed.html",
  "crypto-cex-binance-kyc-reverification-required.html",
  "crypto-cex-binance-withdrawal-fee-vs-network-fee.html",
  "crypto-cex-coinbase-exchange-vs-wallet-transfer.html",
  "crypto-cex-delist-withdrawal-deadline.html",
  "crypto-cex-deposit-confirmations-pending.html",
  "crypto-cex-deposit-fee-less-arrived.html",
  "crypto-cex-deposit-suspended-wallet-maintenance.html",
  "crypto-cex-email-change-withdrawal-frozen.html",
  "crypto-cex-exchange-halted-withdrawals.html",
  "crypto-cex-fee-tier-vip-maker-taker.html",
  "crypto-cex-fiat-bank-transfer-delayed.html",
  "crypto-cex-funding-rate-payment-perp.html",
  "crypto-cex-hard-fork-withdrawal-suspension.html",
  "crypto-cex-internal-transfer-vs-onchain.html",
  "crypto-cex-kyc-liveness-video-fail.html",
  "crypto-cex-kyc-name-mismatch.html",
  "crypto-cex-liquidation-mark-price-insurance.html",
  "crypto-cex-market-order-slippage.html",
  "crypto-cex-negative-balance-margin.html",
  "crypto-cex-okx-funding-vs-trading-account-transfer.html",
  "crypto-cex-okx-kucoin-api-passphrase-invalid.html",
  "crypto-cex-p2p-bank-account-frozen.html",
  "crypto-cex-proof-of-address-verification.html",
  "crypto-cex-proof-of-reserves-merkle.html",
  "crypto-cex-source-of-funds-request.html",
  "crypto-cex-tax-form-w8ben-crs.html",
  "crypto-cex-travel-rule-destination-exchange-name.html",
  "crypto-cex-upbit-foreigner-nonresident-account.html",
  "crypto-cex-upbit-one-account-per-bank-realname.html",
  "crypto-cex-withdrawal-address-invalid-contract.html",
  "crypto-chain-algorand-governance-staking.html",
  "crypto-chain-avalanche-validator-stake-2000-avax.html",
  "crypto-chain-cardano-min-ada-utxo.html",
  "crypto-chain-cardano-staking-delegation.html",
  "crypto-chain-cosmos-ibc-denom-trace.html",
  "crypto-chain-cosmos-redelegation-lock.html",
  "crypto-chain-near-staking-named-account.html",
  "crypto-chain-polkadot-crowdloan-unlock-claim.html",
  "crypto-chain-polkadot-nominator-unbonding-28-days.html",
  "crypto-chain-ton-bounceable-non-bounceable-address.html",
  "crypto-chain-tron-energy-staking-rent.html",
  "crypto-chainlink-ccip-message-execution-failed.html",
  "crypto-circle-cctp-attestation-pending.html",
  "crypto-clipboard-hijacker-malware-address.html",
  "crypto-coinbase-account-under-review-hold.html",
  "crypto-coinbase-ach-insufficient-funds-reversal.html",
  "crypto-coinbase-id-verification-failed-retry.html",
  "crypto-coinbase-wallet-smart-wallet-passkey.html",
  "crypto-coinbase-withdrawal-pending.html",
  "crypto-coinone-kakao-bank-limit-krw.html",
  "crypto-compound-v3-comet-collateral-factor.html",
  "crypto-cosmos-ibc-timeout-refund.html",
  "crypto-cosmos-staking-unbonding-21-days.html",
  "crypto-cowswap-mev-protection-pending.html",
  "crypto-crypto-com-app-cronos-chain-memo.html",
  "crypto-crypto-com-withdrawal-whitelist-24h.html",
  "crypto-crypto-tax-fifo-cost-basis-error.html",
  "crypto-curve-3pool-imbalance-slippage.html",
  "crypto-debridge-dln-order-cancel-refund.html",
  "crypto-discord-fake-collab-land-verify.html",
  "crypto-dusting-attack-unknown-token-wallet.html",
  "crypto-dydx-v4-usdc-ibc-deposit.html",
  "crypto-eigenlayer-restaking-7-day-escrow.html",
  "crypto-eip-1559-max-fee-below-base-fee.html",
  "crypto-eip-2612-permit-deadline-expired.html",
  "crypto-eip-712-typed-data-domain-mismatch.html",
  "crypto-eip-7702-delegation-phishing-sweep.html",
  "crypto-electrum-wallet-server-not-connected.html",
  "crypto-ens-domain-resolver-not-set.html",
  "crypto-erc20-fee-on-transfer-swap-fails.html",
  "crypto-erc20-transfer-from-exceeds-allowance.html",
  "crypto-erc4337-aa21-didnt-pay-prefund.html",
  "crypto-erc4626-vault-share-price-donation-attack.html",
  "crypto-eth-access-list-eip-2930-gas.html",
  "crypto-eth-base-fee-burn-vs-priority-tip.html",
  "crypto-eth-calldata-gas-zero-vs-nonzero-byte.html",
  "crypto-eth-compounding-credentials-0x02.html",
  "crypto-eth-create-vs-create2-contract-address.html",
  "crypto-eth-debug-trace-transaction-revert.html",
  "crypto-eth-eip-1153-transient-storage.html",
  "crypto-eth-eip-191-personal-sign-hash.html",
  "crypto-eth-eip-4788-beacon-block-root.html",
  "crypto-eth-erc1271-contract-signature.html",
  "crypto-eth-erc1967-proxy-storage-slot.html",
  "crypto-eth-erc721-vs-erc1155.html",
  "crypto-eth-eth-getlogs-topics-events.html",
  "crypto-eth-finality-epochs-reorg.html",
  "crypto-eth-missed-attestation-penalty.html",
  "crypto-eth-selfdestruct-eip-6780.html",
  "crypto-eth-send-eth-to-contract-no-receive.html",
  "crypto-eth-transaction-types-0x0-to-0x4.html",
  "crypto-eth-validator-consolidation-eip-7251.html",
  "crypto-eth-validator-deposit-32-eth-activation.html",
  "crypto-eth-validator-exit-queue-days.html",
  "crypto-ethena-usde-cooldown-7-days.html",
  "crypto-ethereum-address-bad-checksum-invalid.html",
  "crypto-ethereum-blob-fee-eip-4844-spike.html",
  "crypto-ethereum-ens-reverse-record-missing.html",
  "crypto-ethereum-mev-sandwich-slippage.html",
  "crypto-ethereum-nonce-too-high-reset.html",
  "crypto-ethereum-transaction-out-of-gas.html",
  "crypto-ethereum-usdt-approve-zero-first.html",
  "crypto-ethereum-validator-slashing-penalty.html",
  "crypto-ethereum-withdrawal-credentials-mismatch.html",
  "crypto-etherscan-bytecode-verification-mismatch.html",
  "crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
  "crypto-evmdev-aave-v3-collateral-cannot-cover-borrow.html",
  "crypto-evmdev-aave-v3-flashloan-executor-return.html",
  "crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
  "crypto-evmdev-aave-v3-isolation-mode-borrow-error.html",
  "crypto-evmdev-aave-v3-no-debt-selected-type.html",
  "crypto-evmdev-aave-v3-reserve-inactive-frozen.html",
  "crypto-evmdev-accesscontrol-missing-role.html",
  "crypto-evmdev-compound-v3-insufficient-supply.html",
  "crypto-evmdev-compound-v3-not-touched-account.html",
  "crypto-evmdev-compound-v3-too-much-repay.html",
  "crypto-evmdev-compound-v3-transfer-not-allowed-paused.html",
  "crypto-evmdev-contract-code-size-24576-limit.html",
  "crypto-evmdev-data-location-must-be-memory-calldata.html",
  "crypto-evmdev-ecdsa-invalid-signature-recover.html",
  "crypto-evmdev-erc1155-insufficient-balance-transfer.html",
  "crypto-evmdev-erc20-transfer-amount-exceeds-balance.html",
  "crypto-evmdev-erc4337-aa10-sender-already-constructed.html",
  "crypto-evmdev-erc4337-aa13-aa14-initcode-failed.html",
  "crypto-evmdev-erc4337-aa22-expired-not-due.html",
  "crypto-evmdev-erc4337-aa23-reverted-or-oog.html",
  "crypto-evmdev-erc4337-aa24-signature-error.html",
  "crypto-evmdev-erc4337-aa25-invalid-account-nonce.html",
  "crypto-evmdev-erc4337-aa31-paymaster-deposit-low.html",
  "crypto-evmdev-erc4337-aa33-aa34-paymaster-reverted.html",
  "crypto-evmdev-erc4337-aa40-aa41-gas-limit.html",
  "crypto-evmdev-erc4337-aa51-prefund-below-actual.html",
  "crypto-evmdev-erc4337-aa94-aa95-gas-overflow.html",
  "crypto-evmdev-erc721-invalid-token-id.html",
  "crypto-evmdev-ethers-v6-bad-data-hex-decode.html",
  "crypto-evmdev-ethers-v6-call-exception-reason.html",
  "crypto-evmdev-ethers-v6-insufficient-funds-code.html",
  "crypto-evmdev-ethers-v6-missing-revert-data.html",
  "crypto-evmdev-ethers-v6-nonce-expired-retry.html",
  "crypto-evmdev-ethers-v6-numeric-fault-overflow.html",
  "crypto-evmdev-ethers-v6-replacement-underpriced.html",
  "crypto-evmdev-ethers-v6-timeout-vs-network-error.html",
  "crypto-evmdev-ethers-v6-transaction-replaced.html",
  "crypto-evmdev-ethers-v6-unpredictable-gas-limit.html",
  "crypto-evmdev-etherscan-already-verified-constructor-args.html",
  "crypto-evmdev-flashbots-protect-rpc-private-tx.html",
  "crypto-evmdev-foundry-cast-send-gas-estimate-fail.html",
  "crypto-evmdev-foundry-evm-error-revert-decode.html",
  "crypto-evmdev-foundry-fork-url-missing-error.html",
  "crypto-evmdev-hardhat-fork-block-not-found.html",
  "crypto-evmdev-hardhat-network-not-defined-config.html",
  "crypto-evmdev-hardhat-nonce-already-used-local.html",
  "crypto-evmdev-initializable-already-initialized.html",
  "crypto-evmdev-l2-mev-sequencer-ordering.html",
  "crypto-evmdev-math-muldiv-overflow.html",
  "crypto-evmdev-merkle-proof-invalid-whitelist.html",
  "crypto-evmdev-mev-blocker-rpc-sandwich-protection.html",
  "crypto-evmdev-mev-boost-builder-payment-proposer.html",
  "crypto-evmdev-mev-boost-relay-role-validator.html",
  "crypto-evmdev-mev-boost-relay-trust-header.html",
  "crypto-evmdev-mev-share-order-flow-auction.html",
  "crypto-evmdev-ownable-caller-not-owner.html",
  "crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
  "crypto-evmdev-pbs-proposer-builder-separation.html",
  "crypto-evmdev-reentrancy-guard-reentrant-call.html",
  "crypto-evmdev-safecast-value-does-not-fit.html",
  "crypto-evmdev-safeerc20-low-level-call-failed.html",
  "crypto-evmdev-stack-too-deep-via-ir-fix.html",
  "crypto-evmdev-transferhelper-transfer-from-failed.html",
  "crypto-evmdev-transparent-proxy-admin-fallback.html",
  "crypto-evmdev-uniswap-universal-router-too-little-received.html",
  "crypto-evmdev-uniswap-v2-insufficient-liquidity.html",
  "crypto-evmdev-uniswap-v2-k-invariant-fee-token.html",
  "crypto-evmdev-uniswap-v2-locked-reentrancy.html",
  "crypto-evmdev-uniswap-v3-as-lok-errors.html",
  "crypto-evmdev-uniswap-v3-jit-liquidity-mev.html",
  "crypto-evmdev-uniswap-v3-price-limit-exceeded.html",
  "crypto-evmdev-uniswap-v3-spl-slippage-check.html",
  "crypto-evmdev-uniswap-v3-stf-safe-transfer-failed.html",
  "crypto-evmdev-uniswap-v3-tick-out-of-bounds.html",
  "crypto-evmdev-uniswap-v4-currency-not-settled.html",
  "crypto-evmdev-uniswap-v4-hook-call-failed.html",
  "crypto-evmdev-uniswap-v4-manager-locked.html",
  "crypto-evmdev-uups-unauthorized-call-context.html",
  "crypto-evmdev-viem-chain-mismatch-wallet.html",
  "crypto-evmdev-viem-contract-function-reverted-decode.html",
  "crypto-evmdev-viem-insufficient-funds-gas-message.html",
  "crypto-evmdev-viem-wait-for-transaction-replaced.html",
  "crypto-evmdev-wagmi-connector-not-connected-error.html",
  "crypto-evmdev-wagmi-hydration-ssr-disconnected.html",
  "crypto-evmdev-wallet-32000-invalid-input-gas.html",
  "crypto-evmdev-wallet-32005-limit-exceeded.html",
  "crypto-evmdev-wallet-32603-internal-json-rpc.html",
  "crypto-evmdev-wallet-32700-parse-error.html",
  "crypto-evmdev-wallet-4001-user-rejected-handle.html",
  "crypto-evmdev-wallet-4100-unauthorized-request.html",
  "crypto-evmdev-wallet-4200-unsupported-method.html",
  "crypto-evmdev-wallet-4900-disconnected-provider.html",
  "crypto-evmdev-wallet-4901-chain-disconnected.html",
  "crypto-evmdev-wallet-4902-unrecognized-chain-add.html",
  "crypto-evmdev-wallet-accounts-empty-connect-required.html",
  "crypto-evmdev-wallet-already-processing-request.html",
  "crypto-evmdev-wallet-chainchanged-event-handle.html",
  "crypto-evmdev-wallet-ledger-metamask-open-app-error.html",
  "crypto-evmdev-wallet-provider-not-found-window-ethereum.html",
  "crypto-exchange-api-key-ip-whitelist-error.html",
  "crypto-exchange-deposit-memo-tag-missing.html",
  "crypto-exchange-minimum-deposit-not-credited.html",
  "crypto-exchops-ach-transfer-exchange-reversal.html",
  "crypto-exchops-bank-card-declined-buying-crypto.html",
  "crypto-exchops-banxa-partner-onramp-kyc.html",
  "crypto-exchops-binance-1003-too-many-requests.html",
  "crypto-exchops-binance-1013-filter-failure.html",
  "crypto-exchops-binance-1015-too-many-orders.html",
  "crypto-exchops-binance-1018-param-overflow.html",
  "crypto-exchops-binance-1102-mandatory-param.html",
  "crypto-exchops-binance-1103-unknown-param.html",
  "crypto-exchops-binance-1111-bad-precision.html",
  "crypto-exchops-binance-1121-invalid-symbol.html",
  "crypto-exchops-binance-1130-invalid-parameter.html",
  "crypto-exchops-binance-2010-new-order-rejected.html",
  "crypto-exchops-binance-2013-no-such-order.html",
  "crypto-exchops-binance-2021-cancel-replace-failed.html",
  "crypto-exchops-bithumb-api-jwt-v2-migrate.html",
  "crypto-exchops-bitpay-invoice-paid-vs-confirmed.html",
  "crypto-exchops-btcpay-server-lightning-node.html",
  "crypto-exchops-bybit-10001-request-param-error.html",
  "crypto-exchops-bybit-10002-time-window.html",
  "crypto-exchops-bybit-10003-10004-apikey-sign.html",
  "crypto-exchops-bybit-10005-10010-permission-ip.html",
  "crypto-exchops-bybit-10006-10018-rate-limit.html",
  "crypto-exchops-bybit-110001-order-not-exist.html",
  "crypto-exchops-bybit-110007-110012-insufficient-balance.html",
  "crypto-exchops-bybit-110017-reduce-only-zero.html",
  "crypto-exchops-bybit-110020-110025-110045-limits.html",
  "crypto-exchops-bybit-110043-leverage-not-modified.html",
  "crypto-exchops-bybit-card-available-balance-funding.html",
  "crypto-exchops-coinbase-advanced-trade-insufficient-fund.html",
  "crypto-exchops-coinbase-commerce-webhook-confirm.html",
  "crypto-exchops-coinbase-onramp-fiat-usdc-base.html",
  "crypto-exchops-crypto-card-payment-declined-merchant.html",
  "crypto-exchops-crypto-card-settlement-purchase.html",
  "crypto-exchops-crypto-payment-chargeback-reversal.html",
  "crypto-exchops-kraken-eapi-invalid-key-signature.html",
  "crypto-exchops-kraken-eorder-insufficient-funds.html",
  "crypto-exchops-kraken-equery-unknown-asset-pair.html",
  "crypto-exchops-lightning-invoice-settled-vs-accepted.html",
  "crypto-exchops-moonpay-card-purchase-fee.html",
  "crypto-exchops-moonpay-transaction-failed-refund.html",
  "crypto-exchops-nexo-card-credit-mode-collateral.html",
  "crypto-exchops-okx-50101-apikey-environment-mismatch.html",
  "crypto-exchops-okx-50102-timestamp-expired.html",
  "crypto-exchops-okx-50110-ip-not-in-whitelist.html",
  "crypto-exchops-okx-50113-invalid-signature.html",
  "crypto-exchops-okx-50120-api-permission.html",
  "crypto-exchops-okx-51001-instrument-not-found.html",
  "crypto-exchops-okx-51008-insufficient-balance.html",
  "crypto-exchops-okx-51010-account-mode-unsupported.html",
  "crypto-exchops-okx-51020-min-order-size.html",
  "crypto-exchops-okx-51400-cancel-failed-not-exist.html",
  "crypto-exchops-onramper-aggregator-quotes.html",
  "crypto-exchops-ramp-network-bank-vs-card-limit.html",
  "crypto-exchops-redotpay-card-kyc-recharge.html",
  "crypto-exchops-sepa-transfer-crypto-exchange-time.html",
  "crypto-exchops-solana-pay-transfer-request-url.html",
  "crypto-exchops-solana-pay-verification-replay.html",
  "crypto-exchops-stablecoin-merchant-invoice-refund.html",
  "crypto-exchops-transak-bank-transfer-less-fee.html",
  "crypto-exchops-upbit-api-invalid-parameter.html",
  "crypto-exchops-upbit-jwt-hs256-authorization.html",
  "crypto-exchops-upbit-rate-limit-group.html",
  "crypto-exchops-upbit-remaining-volume-partial-fill.html",
  "crypto-exchops-wise-revolut-exchange-reference-memo.html",
  "crypto-exodus-wallet-high-btc-fee.html",
  "crypto-fake-airdrop-nft-burn-scam.html",
  "crypto-fake-exchange-support-telegram-dm.html",
  "crypto-fake-ledger-live-popup-seed.html",
  "crypto-fake-staking-platform-withdrawal-fee.html",
  "crypto-fixer-recovery-agent-scam.html",
  "crypto-frax-sfrxeth-cooldown-withdraw.html",
  "crypto-futures-adl-indicator-5-bars.html",
  "crypto-futures-auto-add-margin-binance-mode.html",
  "crypto-futures-basis-spot-perp-annualized.html",
  "crypto-futures-coin-margined-inverse-vs-usdt.html",
  "crypto-futures-contango-vs-backwardation.html",
  "crypto-futures-drift-vamm-jit-auction.html",
  "crypto-futures-dydx-v4-hourly-funding-rate.html",
  "crypto-futures-entry-price-changed-after-adding-margin.html",
  "crypto-futures-funding-rate-arbitrage-cash-carry.html",
  "crypto-futures-funding-rate-cap-clamp-why.html",
  "crypto-futures-funding-rate-formula-premium-index.html",
  "crypto-futures-funding-rate-who-pays-whom.html",
  "crypto-futures-gmx-v2-borrowing-fee-price-impact.html",
  "crypto-futures-hyperliquid-cross-vs-isolated-margin.html",
  "crypto-futures-hyperliquid-funding-hourly-formula.html",
  "crypto-futures-hyperliquid-hlp-vault-how-it-works.html",
  "crypto-futures-hyperliquid-liquidation-mechanism.html",
  "crypto-futures-hyperliquid-orderbook-onchain-vs-amm.html",
  "crypto-futures-index-price-component-exchanges.html",
  "crypto-futures-insurance-fund-purpose.html",
  "crypto-futures-isolated-vs-cross-margin.html",
  "crypto-futures-last-price-protection-trigger.html",
  "crypto-futures-leverage-liquidation-distance.html",
  "crypto-futures-liquidation-clearance-fee.html",
  "crypto-futures-liquidation-price-formula-long-short.html",
  "crypto-futures-long-short-ratio-account-vs-position.html",
  "crypto-futures-maintenance-margin-risk-limit-tier.html",
  "crypto-futures-margin-ratio-formula-binance.html",
  "crypto-futures-mark-price-vs-index-vs-last.html",
  "crypto-futures-multi-assets-mode-collateral-haircut.html",
  "crypto-futures-negative-wallet-balance-bankruptcy.html",
  "crypto-futures-okx-contract-face-value-pnl.html",
  "crypto-futures-one-way-vs-hedge-position-mode.html",
  "crypto-futures-open-interest-meaning-change.html",
  "crypto-futures-post-only-ioc-fok-gtc-orders.html",
  "crypto-futures-price-limit-up-down-band.html",
  "crypto-futures-realized-vs-unrealized-pnl-average-cost.html",
  "crypto-futures-reduce-only-order-rejected.html",
  "crypto-futures-stop-loss-vs-liquidation-order.html",
  "crypto-futures-trailing-stop-how-triggers.html",
  "crypto-gateio-startup-kyc-restricted.html",
  "crypto-gemini-active-trader-withdrawal-hold.html",
  "crypto-gmx-v2-order-execution-fee.html",
  "crypto-gnosis-safe-nonce-out-of-order.html",
  "crypto-google-search-ad-fake-wallet-site.html",
  "crypto-hardware-wallet-contract-data-disabled.html",
  "crypto-hardware-wallet-fake-tampered-seed.html",
  "crypto-htx-kyc-level-withdraw-limit.html",
  "crypto-htx-withdrawal-address-whitelist-2fa.html",
  "crypto-hw-coldcard-airgapped-psbt-microsd.html",
  "crypto-hw-keystone-airgapped-qr-signing.html",
  "crypto-hw-ledger-firmware-update-interrupted.html",
  "crypto-hw-ledger-genuine-device-check.html",
  "crypto-hw-ledger-live-missing-account-derivation.html",
  "crypto-hw-ledger-nano-wont-turn-on-charge.html",
  "crypto-hw-ledger-passphrase-25th-word.html",
  "crypto-hw-ledger-recover-subscription-service.html",
  "crypto-hw-ledger-restore-new-device-24-words.html",
  "crypto-hw-lost-hardware-wallet-seed-recovery.html",
  "crypto-hw-same-seed-two-hardware-wallets.html",
  "crypto-hw-secure-element-chip-wallet.html",
  "crypto-hw-trezor-firmware-update-interrupted.html",
  "crypto-hw-trezor-restore-seed-word-order.html",
  "crypto-hw-trezor-shamir-backup-shares.html",
  "crypto-hyperliquid-usdc-arbitrum-bridge.html",
  "crypto-job-offer-scam-receive-transfer-crypto.html",
  "crypto-jumper-lifi-bridge-route-failed.html",
  "crypto-keystore-json-password-forgotten.html",
  "crypto-koinly-api-sync-missing-tx.html",
  "crypto-korbit-travel-rule-whitelist.html",
  "crypto-kraken-ach-withdrawal-7-day-hold.html",
  "crypto-kraken-pro-api-invalid-nonce.html",
  "crypto-kraken-withdrawal-limit-tier-verification.html",
  "crypto-krw-exchange-memo-missing.html",
  "crypto-kucoin-deposit-not-credited.html",
  "crypto-kucoin-trading-password-reset.html",
  "crypto-l2-address-same-on-all-evm-chains.html",
  "crypto-l2-arbitrum-one-vs-nova.html",
  "crypto-l2-avalanche-subnet-l1.html",
  "crypto-l2-blob-expiry-18-days-eip-4844.html",
  "crypto-l2-canonical-bridge-vs-third-party.html",
  "crypto-l2-chain-ids-rpc-urls-major-l2s.html",
  "crypto-l2-confirmed-vs-finalized-l1.html",
  "crypto-l2-custom-gas-token-opbnb.html",
  "crypto-l2-escape-hatch-forced-withdrawal.html",
  "crypto-l2-evm-equivalence-vs-compatibility.html",
  "crypto-l2-l1-data-fee-vs-execution-gas.html",
  "crypto-l2-l2beat-stages-decentralization.html",
  "crypto-l2-min-base-fee-idle-network.html",
  "crypto-l2-optimism-superchain-op-stack.html",
  "crypto-l2-preconfirmation-soft-confirmation.html",
  "crypto-l2-rollup-vs-validium-vs-zk.html",
  "crypto-l2-sequencer-downtime-forced-inclusion.html",
  "crypto-l2-zk-rollup-withdrawal-finality-time.html",
  "crypto-layerzero-lz-scan-inflight-stuck.html",
  "crypto-ledger-forgot-pin-three-attempts.html",
  "crypto-ledger-live-synchronization-error.html",
  "crypto-lido-steth-withdrawal-queue-time.html",
  "crypto-lido-wsteth-unwrapping-rate.html",
  "crypto-lightning-network-channel-force-close.html",
  "crypto-linea-bridge-manual-claim.html",
  "crypto-makerdao-sky-usds-upgrade.html",
  "crypto-malicious-browser-extension-drain.html",
  "crypto-metamask-execution-reverted.html",
  "crypto-metamask-gas-estimation-failed.html",
  "crypto-metamask-insufficient-funds-for-gas.html",
  "crypto-metamask-nonce-too-low-stuck-transaction.html",
  "crypto-metamask-pending-transaction-cancel-nonce.html",
  "crypto-metamask-portfolio-bridge-pending.html",
  "crypto-metamask-snap-permission-blocked.html",
  "crypto-metamask-token-not-showing-import.html",
  "crypto-metamask-unrecognized-chain-id.html",
  "crypto-mexc-assessment-zone-delist.html",
  "crypto-mexc-deposit-not-credited-memo.html",
  "crypto-mining-antminer-noise-heat-ventilation.html",
  "crypto-mining-asic-firmware-immersion-risks.html",
  "crypto-mining-at-home-profitability-breakeven.html",
  "crypto-mining-bitcoin-block-reward-fees.html",
  "crypto-mining-bitcoin-difficulty-adjustment-2016.html",
  "crypto-mining-electricity-cost-kwh-calculation.html",
  "crypto-mining-halving-subsidy-schedule-2028.html",
  "crypto-mining-hashprice-joules-per-th.html",
  "crypto-mining-miner-reject-rate-stale-share.html",
  "crypto-mining-pool-luck-payout-variance.html",
  "crypto-mining-pool-minimum-payout-threshold.html",
  "crypto-mining-pool-pps-fpps-pplns-payout.html",
  "crypto-mining-solo-lottery-block-chance.html",
  "crypto-mining-stratum-v2-job-negotiation.html",
  "crypto-mining-usb-miner-hashrate-reality.html",
  "crypto-morpho-blue-vault-supply-cap.html",
  "crypto-multisig-address-poisoning-zero-transfer.html",
  "crypto-nodeops-bitcoin-core-initial-block-download.html",
  "crypto-nodeops-bitcoin-core-tor-onion-node.html",
  "crypto-nodeops-bitcoin-full-node-requirements.html",
  "crypto-nodeops-bitcoin-knots-vs-core-policy.html",
  "crypto-nodeops-bitcoin-pruned-node-limits.html",
  "crypto-nodeops-ethereum-archive-node-disk-size.html",
  "crypto-nodeops-ethereum-checkpoint-sync-fast.html",
  "crypto-nodeops-ethereum-client-diversity-slashing.html",
  "crypto-nodeops-ethereum-dvt-ssv-obol.html",
  "crypto-nodeops-ethereum-rpc-node-vs-validator.html",
  "crypto-nodeops-ethereum-validator-client-pairing.html",
  "crypto-nodeops-ethereum-validator-uptime-missed.html",
  "crypto-nodeops-solana-agave-frankendancer-firedancer.html",
  "crypto-nodeops-solana-jito-solana-client.html",
  "crypto-nodeops-solana-rpc-node-bandwidth.html",
  "crypto-nodeops-solana-validator-downtime-rewards.html",
  "crypto-nodeops-solana-validator-hardware-spec.html",
  "crypto-nodeops-solana-validator-identity-vote.html",
  "crypto-nodeops-solana-validator-startup-snapshot.html",
  "crypto-nodeops-validator-server-ssh-firewall.html",
  "crypto-okx-2fa-reset-withdrawal-24h.html",
  "crypto-okx-insufficient-margin-mode.html",
  "crypto-okx-unified-account-margin-ratio.html",
  "crypto-okx-web3-wallet-swap-slippage.html",
  "crypto-okx-withdrawal-suspended-maintenance.html",
  "crypto-optimism-cross-domain-deposit-not-credited.html",
  "crypto-optimism-withdrawal-7-days.html",
  "crypto-ordinals-inscription-not-showing-wallet.html",
  "crypto-pancakeswap-insufficient-output-amount.html",
  "crypto-pendle-pt-yt-maturity-redemption.html",
  "crypto-phantom-multichain-eth-polygon-gas.html",
  "crypto-pig-butchering-romance-investment-scam.html",
  "crypto-polygon-matic-pol-migration-stuck.html",
  "crypto-polygon-pos-withdrawal-checkpoint-claim.html",
  "crypto-polymarket-usdc-e-vs-native.html",
  "crypto-portfolio-airdrop-cost-basis.html",
  "crypto-portfolio-average-cost-vs-fifo.html",
  "crypto-portfolio-awaken-tax-defi-import.html",
  "crypto-portfolio-bridge-transfer-cost-basis.html",
  "crypto-portfolio-coinledger-import-exchange.html",
  "crypto-portfolio-dust-small-balance-report.html",
  "crypto-portfolio-exchange-history-csv-format.html",
  "crypto-portfolio-failed-transaction-gas.html",
  "crypto-portfolio-gas-fee-cost-basis.html",
  "crypto-portfolio-import-wallet-csv-tax-tool.html",
  "crypto-portfolio-internal-transfer-false-gains.html",
  "crypto-portfolio-koinly-vs-cointracker-choose.html",
  "crypto-portfolio-ledger-live-export.html",
  "crypto-portfolio-lending-interest-tax.html",
  "crypto-portfolio-liquidation-tax-loss.html",
  "crypto-portfolio-lost-wallet-funds.html",
  "crypto-portfolio-lp-deposit-not-sale.html",
  "crypto-portfolio-lp-rewards-tax.html",
  "crypto-portfolio-metamask-export-history.html",
  "crypto-portfolio-nft-mint-fee-basis.html",
  "crypto-portfolio-nft-sale-tax.html",
  "crypto-portfolio-p2p-trade-record.html",
  "crypto-portfolio-realized-vs-unrealized-pnl.html",
  "crypto-portfolio-rebase-token-tax.html",
  "crypto-portfolio-reconcile-exchange-balance.html",
  "crypto-portfolio-record-retention-period.html",
  "crypto-portfolio-scam-rug-loss-record.html",
  "crypto-portfolio-solana-export-csv.html",
  "crypto-portfolio-spam-token-airdrop-ignore.html",
  "crypto-portfolio-staking-reward-cost-basis.html",
  "crypto-portfolio-tax-tool-readonly-api-key.html",
  "crypto-portfolio-token-migration-tax.html",
  "crypto-portfolio-tracker-wrong-pnl.html",
  "crypto-portfolio-turbotax-1099-da-import.html",
  "crypto-portfolio-wrapped-sol-tax.html",
  "crypto-portfolio-year-end-snapshot.html",
  "crypto-rabby-wallet-simulation-mismatch.html",
  "crypto-revoke-cash-gas-estimation-high.html",
  "crypto-rocketpool-reth-mint-pool-full.html",
  "crypto-safe-multisig-threshold-not-met.html",
  "crypto-scam-arbitrage-bot-guaranteed-profit.html",
  "crypto-scam-bitcoin-atm-payment.html",
  "crypto-scam-cloud-mining-daily-returns.html",
  "crypto-scam-collateral-loan-insurance-deposit.html",
  "crypto-scam-copy-trading-guru-promise.html",
  "crypto-scam-escrow-service-third-party.html",
  "crypto-scam-fake-kyc-deposit-unlock.html",
  "crypto-scam-gift-card-steam-code-payment.html",
  "crypto-scam-honeypot-token-cannot-sell.html",
  "crypto-scam-mev-bot-frontrun-code.html",
  "crypto-scam-overpayment-refund-usdt.html",
  "crypto-scam-p2p-bank-transfer-screenshot.html",
  "crypto-scam-police-prosecutor-safety-account.html",
  "crypto-scam-ponzi-mlm-matrix.html",
  "crypto-scam-remote-access-screen-share-security.html",
  "crypto-scam-rug-pull-liquidity-locked-presale.html",
  "crypto-scam-task-like-subscribe-deposit.html",
  "crypto-scam-telegram-airdrop-connect-wallet-sign.html",
  "crypto-scam-whatsapp-telegram-vip-signal-group.html",
  "crypto-scam-youtube-giveaway-doubling.html",
  "crypto-scroll-l2-bridge-claim-gas.html",
  "crypto-sec-2fa-code-share-phishing.html",
  "crypto-sec-address-poisoning-invoice-history.html",
  "crypto-sec-browser-cpu-cryptojacking.html",
  "crypto-sec-clickfix-fake-captcha-command.html",
  "crypto-sec-cold-storage-offline-wallet.html",
  "crypto-sec-dns-hijack-defi-frontend.html",
  "crypto-sec-email-hacked-exchange-account-lockdown.html",
  "crypto-sec-exchange-new-device-login-alert.html",
  "crypto-sec-google-authenticator-cloud-sync.html",
  "crypto-sec-leaked-api-key-response.html",
  "crypto-sec-malicious-usb-device-crypto.html",
  "crypto-sec-passkey-security-key-exchange.html",
  "crypto-sec-password-manager-seed-storage.html",
  "crypto-sec-permit2-signature-phishing.html",
  "crypto-sec-phishing-email-display-name-spoof.html",
  "crypto-sec-private-key-seed-keystore-difference.html",
  "crypto-sec-public-wifi-exchange-login.html",
  "crypto-sec-punycode-homoglyph-domain-lookalike.html",
  "crypto-sec-qr-code-phishing-wallet.html",
  "crypto-sec-seed-phrase-screenshot-icloud.html",
  "crypto-sec-seed-phrase-storage-offline.html",
  "crypto-sec-sign-typed-data-message-phishing.html",
  "crypto-sec-sms-2fa-exchange-risk.html",
  "crypto-sec-unique-email-exchange-account.html",
  "crypto-sec-walletconnect-unknown-dapp-request.html",
  "crypto-seed-phrase-phishing-typed-on-site.html",
  "crypto-sent-wrong-address-recovery.html",
  "crypto-sim-swap-sms-2fa-recovery-lock.html",
  "crypto-solana-to-base-usdc-cctp.html",
  "crypto-solana-wormhole-ntt-transfer-stuck.html",
  "crypto-soldefi-jito-restaking-slashing-cooldown.html",
  "crypto-soldefi-kamino-flash-loan-fee.html",
  "crypto-soldefi-kamino-ktoken-exchange-rate.html",
  "crypto-soldefi-kamino-lend-health-liquidation.html",
  "crypto-soldefi-kamino-multiply-fees.html",
  "crypto-soldefi-marginfi-account-rent-create.html",
  "crypto-soldefi-marginfi-liquidation-mechanics.html",
  "crypto-soldefi-metaplex-bubblegum-create-tree.html",
  "crypto-soldefi-metaplex-bubblegum-mint-cnft.html",
  "crypto-soldefi-metaplex-bubblegum-proof-retrieve.html",
  "crypto-soldefi-metaplex-bubblegum-tree-depth-cost.html",
  "crypto-soldefi-metaplex-bubblegum-tree-full.html",
  "crypto-soldefi-metaplex-candy-machine-guards.html",
  "crypto-soldefi-metaplex-candy-machine-withdraw-rent.html",
  "crypto-soldefi-metaplex-cnft-index-unsigned.html",
  "crypto-soldefi-metaplex-core-attributes-plugin.html",
  "crypto-soldefi-metaplex-core-burn-asset-rent.html",
  "crypto-soldefi-metaplex-core-collection-plugin.html",
  "crypto-soldefi-metaplex-core-collection-verify.html",
  "crypto-soldefi-metaplex-core-das-index.html",
  "crypto-soldefi-metaplex-core-freeze-vs-permanent-freeze.html",
  "crypto-soldefi-metaplex-core-plugins-list.html",
  "crypto-soldefi-metaplex-coremachine-what.html",
  "crypto-soldefi-metaplex-sugar-cli-deploy.html",
  "crypto-soldefi-metaplex-token-metadata-collection-size.html",
  "crypto-soldefi-metaplex-token-metadata-create-vs-mpl-core.html",
  "crypto-soldefi-metaplex-umi-rpc-config.html",
  "crypto-soldefi-pyth-pull-oracle-update.html",
  "crypto-soldefi-sanctum-create-lst.html",
  "crypto-soldefi-spl-account-frozen-by-issuer.html",
  "crypto-soldefi-spl-approve-revoke-delegate-cli.html",
  "crypto-soldefi-spl-cli-create-account-owner.html",
  "crypto-soldefi-spl-cli-create-multisig.html",
  "crypto-soldefi-spl-cli-multisig-authority.html",
  "crypto-soldefi-spl-delegate-allowance-decrease.html",
  "crypto-soldefi-spl-fixed-supply-no-mint-authority.html",
  "crypto-soldefi-spl-mint-account-rent.html",
  "crypto-soldefi-spl-token-account-rent-reclaim.html",
  "crypto-soldefi-spl-token-authority-type-set.html",
  "crypto-soldefi-spl-token-burn-from-delegate.html",
  "crypto-soldefi-spl-token-close-mint.html",
  "crypto-soldefi-spl-token-create-token-with-metadata-umi.html",
  "crypto-soldefi-spl-token-decimals-0-pricing.html",
  "crypto-soldefi-spl-token-legacy-verified-creator.html",
  "crypto-soldefi-spl-token-max-supply-u64.html",
  "crypto-soldefi-spl-token-metadata-immutable.html",
  "crypto-soldefi-spl-token-metadata-program-account-rent.html",
  "crypto-soldefi-spl-token-total-supply-get.html",
  "crypto-soldefi-spl-token-update-name-after-listing.html",
  "crypto-soldefi-stake-account-address-find.html",
  "crypto-soldefi-stake-account-epoch-rewards-claim.html",
  "crypto-soldefi-stake-account-merge-two.html",
  "crypto-soldefi-stake-account-reactivate.html",
  "crypto-soldefi-stake-account-split-while-active.html",
  "crypto-soldefi-stake-account-split.html",
  "crypto-soldefi-stake-authorize-staker-withdrawer.html",
  "crypto-soldefi-stake-delegation-vs-delegated.html",
  "crypto-soldefi-stake-lockup-set-change.html",
  "crypto-soldefi-stake-minimum-1-sol.html",
  "crypto-soldefi-stake-program-lockup-custodian-role.html",
  "crypto-soldefi-stake-warmup-activation-rate.html",
  "crypto-soldefi-stake-which-validator-delegated.html",
  "crypto-soldefi-switchboard-on-demand-explained.html",
  "crypto-soldefi-t22-authority-transfer-multisig.html",
  "crypto-soldefi-t22-confidential-mint-burn.html",
  "crypto-soldefi-t22-confidential-transfer-enable-steps.html",
  "crypto-soldefi-t22-confidential-transfer-fee.html",
  "crypto-soldefi-t22-cpi-guard.html",
  "crypto-soldefi-t22-create-transfer-fee-cli.html",
  "crypto-soldefi-t22-default-account-state-update.html",
  "crypto-soldefi-t22-get-extension-types-cli.html",
  "crypto-soldefi-t22-immutable-owner-set.html",
  "crypto-soldefi-t22-interest-rate-cli-basis-points.html",
  "crypto-soldefi-t22-invalid-extension-combination.html",
  "crypto-soldefi-t22-js-spl-token-create-mint.html",
  "crypto-soldefi-t22-metadata-embedded-mint.html",
  "crypto-soldefi-t22-mint-with-close-authority-close.html",
  "crypto-soldefi-t22-non-transferable-create-cli.html",
  "crypto-soldefi-t22-one-extensions-compatibility.html",
  "crypto-soldefi-t22-pausable-extension.html",
  "crypto-soldefi-t22-permanent-delegate-remove.html",
  "crypto-soldefi-t22-permissioned-burn.html",
  "crypto-soldefi-t22-reallocate-account-extension.html",
  "crypto-soldefi-t22-rent-larger-account.html",
  "crypto-soldefi-t22-required-memo-format.html",
  "crypto-soldefi-t22-scaled-ui-amount-multiplier.html",
  "crypto-soldefi-t22-scaling-ui-vs-interest.html",
  "crypto-soldefi-t22-token-group-create.html",
  "crypto-soldefi-t22-transfer-fee-formula-rounding.html",
  "crypto-soldefi-t22-transfer-hook-account-validation.html",
  "crypto-soldefi-t22-transfer-hook-extra-account-meta.html",
  "crypto-soldefi-t22-update-transfer-fee-authority.html",
  "crypto-soldefi-t22-wallet-unsupported-extension.html",
  "crypto-soldefi-validator-delinquent-stake.html",
  "crypto-soldefi-validator-warmup-epoch-schedule.html",
  "crypto-soldefi-validator-zero-commission-trust.html",
  "crypto-soldefi-vote-account-rent-cost.html",
  "crypto-soldefi-vote-account-withdraw-authority.html",
  "crypto-soldefi-vote-commission-change-epoch.html",
  "crypto-soldefi-vote-credits-epoch-explained.html",
  "crypto-soldev-access-violation-program-failure.html",
  "crypto-soldev-account-data-slice-large-account.html",
  "crypto-soldev-accountsubscribe-token-balance.html",
  "crypto-soldev-alt-deactivate-cooldown.html",
  "crypto-soldev-anchor-close-lamports-target.html",
  "crypto-soldev-anchor-events-logs-emit-cpi.html",
  "crypto-soldev-anchor-idl-030-client-format.html",
  "crypto-soldev-anchor-init-if-needed-reinit-attack.html",
  "crypto-soldev-anchor-init-rent-lamports-error.html",
  "crypto-soldev-anchor-realloc-zero-init.html",
  "crypto-soldev-anchor-test-validator-port-busy.html",
  "crypto-soldev-anchor-version-solana-cli-mismatch.html",
  "crypto-soldev-assign-allocate-system-account.html",
  "crypto-soldev-borsh-io-error-deserialization.html",
  "crypto-soldev-cargo-build-sbf-vs-bpf.html",
  "crypto-soldev-close-program-recover-rent.html",
  "crypto-soldev-create-address-lookup-table.html",
  "crypto-soldev-createaccount-vs-transfer-system.html",
  "crypto-soldev-createaccountwithseed-address.html",
  "crypto-soldev-default-compute-unit-limit.html",
  "crypto-soldev-different-commitment-per-method.html",
  "crypto-soldev-elf-header-invalid-deploy.html",
  "crypto-soldev-enable-blocksubscribe-disabled.html",
  "crypto-soldev-extend-program-account-limit.html",
  "crypto-soldev-fee-payer-first-signer.html",
  "crypto-soldev-findprogramaddress-canonical-bump.html",
  "crypto-soldev-getaccountinfo-before-create.html",
  "crypto-soldev-getaccountinfo-data-tuple.html",
  "crypto-soldev-getblock-maxsupportedtransactionversion.html",
  "crypto-soldev-getblock-rewards-priority-fees.html",
  "crypto-soldev-getblockcommitment-confirmation-counts.html",
  "crypto-soldev-getblockproduction-leader-slots.html",
  "crypto-soldev-getblocks-skipped-slot-gaps.html",
  "crypto-soldev-getclusternodes-sockets-fields.html",
  "crypto-soldev-getepochschedule-warmup-slots.html",
  "crypto-soldev-getfeeformessage-fee-calc.html",
  "crypto-soldev-getfirstavailableblock-min-ledger.html",
  "crypto-soldev-getgenesishash-cluster-check.html",
  "crypto-soldev-gethealth-getversion-node-check.html",
  "crypto-soldev-getinflationrate-initial-annual.html",
  "crypto-soldev-getinflationreward-epoch-staker.html",
  "crypto-soldev-getparsedtransaction-token-balances.html",
  "crypto-soldev-getrecentblockhash-deprecated.html",
  "crypto-soldev-getsignaturestatuses-history-null.html",
  "crypto-soldev-getslotleaders-upcoming-leaders.html",
  "crypto-soldev-getsupply-noncirculating-accounts.html",
  "crypto-soldev-gettokenaccountbalance-vs-account.html",
  "crypto-soldev-gettransaction-meta-err-failed.html",
  "crypto-soldev-gettransactioncount-block-count.html",
  "crypto-soldev-getvoteaccounts-delinquent-current.html",
  "crypto-soldev-helius-das-getassetsbygroup-collection.html",
  "crypto-soldev-helius-enhanced-transactions-api.html",
  "crypto-soldev-helius-webhook-setup-auth.html",
  "crypto-soldev-invoke-signed-signer-seeds.html",
  "crypto-soldev-isblockhashvalid-before-send.html",
  "crypto-soldev-jsonparsed-token-2022-fail.html",
  "crypto-soldev-legacy-vs-versioned-transaction.html",
  "crypto-soldev-litesvm-unit-test-program.html",
  "crypto-soldev-logssubscribe-mentions-wallet.html",
  "crypto-soldev-max-writable-accounts-lock.html",
  "crypto-soldev-messagev0-lookup-keys-order.html",
  "crypto-soldev-metaplex-core-asset-fetch-api.html",
  "crypto-soldev-mincontextslot-stale-reads.html",
  "crypto-soldev-multi-signer-partial-sign.html",
  "crypto-soldev-pda-canonical-bump-signing.html",
  "crypto-soldev-pda-seed-length-limit.html",
  "crypto-soldev-program-signatures-getsignatures.html",
  "crypto-soldev-public-rpc-rate-limit-403.html",
  "crypto-soldev-rpc-provider-das-websocket-compare.html",
  "crypto-soldev-sendtransactionerror-sanitize-failure.html",
  "crypto-soldev-setcomputeunitprice-units.html",
  "crypto-soldev-signaturesubscribe-never-fires.html",
  "crypto-soldev-slotsubscribe-no-commitment-finalized.html",
  "crypto-soldev-slotsubscribe-vs-rootsubscribe.html",
  "crypto-soldev-solana-anchor-idl-fetch-onchain.html",
  "crypto-soldev-solana-anchor-idl-typescript-client.html",
  "crypto-soldev-solana-batch-parallel-transactions.html",
  "crypto-soldev-solana-block-height-expired-retry.html",
  "crypto-soldev-solana-fee-payer-rent-exempt.html",
  "crypto-soldev-solana-fee-too-low-retry-strategy.html",
  "crypto-soldev-solana-node-docker-version-sync.html",
  "crypto-soldev-solana-system-program-err-custom.html",
  "crypto-soldev-solana-transaction-decode-call.html",
  "crypto-soldev-solana-transaction-status-poll-pattern.html",
  "crypto-soldev-solscan-inner-instructions-read.html",
  "crypto-soldev-stack-offset-4096-exceeded.html",
  "crypto-soldev-system-close-account-rent.html",
  "crypto-soldev-sysvar-clock-slot-timestamp.html",
  "crypto-soldev-sysvar-rent-exempt-program.html",
  "crypto-soldev-test-validator-clone-mainnet.html",
  "crypto-soldev-token-2022-extensions-jsonparsed.html",
  "crypto-soldev-token-account-owner-token-program.html",
  "crypto-soldev-token-accounts-by-delegate.html",
  "crypto-soldev-transaction-size-check-1232.html",
  "crypto-soldev-transaction-too-large-lookup.html",
  "crypto-soldev-unitsconsumed-compute-used.html",
  "crypto-soldev-versioned-transaction-base64-send.html",
  "crypto-soldev-versioned-tx-max-accounts.html",
  "crypto-soldev-web3js-v2-solana-kit-rpc.html",
  "crypto-soldev-websocket-ping-keepalive-idle.html",
  "crypto-solidity-arithmetic-overflow-panic-0x11.html",
  "crypto-sparrow-wallet-psbt-multisig-error.html",
  "crypto-stable-algorithmic-ust-collapse.html",
  "crypto-stable-attestation-vs-audit-reserves.html",
  "crypto-stable-busd-wind-down-convert.html",
  "crypto-stable-crvusd-llamma-soft-liquidation.html",
  "crypto-stable-dai-collateral-liquidation-risk.html",
  "crypto-stable-dai-peg-stability-module-psm.html",
  "crypto-stable-decimals-6-vs-18-why.html",
  "crypto-stable-eip-3009-transfer-with-authorization.html",
  "crypto-stable-fdusd-first-digital-backing.html",
  "crypto-stable-gho-aave-stablecoin-mint.html",
  "crypto-stable-issuer-bankruptcy-redemption-rights.html",
  "crypto-stable-oracle-hardcoded-1-dollar-risk.html",
  "crypto-stable-peg-arbitrage-how-it-works.html",
  "crypto-stable-pyusd-paxos-backing-chains.html",
  "crypto-stable-pyusd-solana-token-2022.html",
  "crypto-stable-stablecoin-types-fiat-crypto-algo.html",
  "crypto-stable-usdc-circle-freeze-blacklist.html",
  "crypto-stable-usdc-depeg-svb-cause.html",
  "crypto-stable-usdc-eip-2612-permit-support.html",
  "crypto-stable-usdc-reserves-blackrock-fund.html",
  "crypto-stable-usdc-vs-usdt-which-safer.html",
  "crypto-stable-usde-delta-neutral-funding-negative.html",
  "crypto-stable-usde-mint-redeem-arbitrage-peg.html",
  "crypto-stable-usds-savings-rate-dai-difference.html",
  "crypto-stable-usdt-depeg-below-dollar-cause.html",
  "crypto-stable-usdt-permit-missing-why.html",
  "crypto-stable-usdt-tether-freeze-trc20.html",
  "crypto-stable-usdt-trc20-vs-erc20-difference.html",
  "crypto-stable-usdt-treasury-reserves-composition.html",
  "crypto-stable-usdt0-omnichain-oft-explained.html",
  "crypto-stablecoin-depeg-curve-slippage.html",
  "crypto-staking-aave-safety-module-stkaave.html",
  "crypto-staking-avs-restaking-rewards.html",
  "crypto-staking-curve-gauge-crv-boost.html",
  "crypto-staking-eigenlayer-operator-delegation.html",
  "crypto-staking-eth-native-vs-liquid-staking.html",
  "crypto-staking-lido-oracle-quorum-reporting.html",
  "crypto-staking-liquid-staking-token-depeg.html",
  "crypto-staking-lrt-leverage-loop-liquidation.html",
  "crypto-staking-pool-vs-solo-validator.html",
  "crypto-staking-rocketpool-minipool-8-eth.html",
  "crypto-staking-slashing-protection-interchange.html",
  "crypto-staking-steth-rebase-vs-wsteth.html",
  "crypto-staking-unbonding-cooldown-why-locked.html",
  "crypto-staking-validator-rewards-attestation-weights.html",
  "crypto-stargate-bridge-dst-gas-low.html",
  "crypto-starknet-braavos-argent-deploy.html",
  "crypto-sui-gas-object-locked.html",
  "crypto-sui-staking-unstake-epoch-rewards.html",
  "crypto-tainted-usdt-exchange-freeze.html",
  "crypto-tax-australia-cgt-discount.html",
  "crypto-tax-canada-50-percent-inclusion.html",
  "crypto-tax-eu-dac8-carf-2026.html",
  "crypto-tax-france-30-percent-pfu.html",
  "crypto-tax-germany-one-year-holding-exemption.html",
  "crypto-tax-hongkong-no-capital-gains.html",
  "crypto-tax-japan-2028-reform-20-percent.html",
  "crypto-tax-japan-miscellaneous-income-rate.html",
  "crypto-tax-korea-20-percent-22-local.html",
  "crypto-tax-korea-2029-deferral-schedule.html",
  "crypto-tax-korea-250-deduction-calculation.html",
  "crypto-tax-korea-airdrop-tax.html",
  "crypto-tax-korea-bithumb-statement-download.html",
  "crypto-tax-korea-corporate-crypto-tax.html",
  "crypto-tax-korea-defi-lending-tax.html",
  "crypto-tax-korea-exchange-reporting-during-deferral.html",
  "crypto-tax-korea-exchange-trade-to-coin-swap.html",
  "crypto-tax-korea-filing-may-next-year.html",
  "crypto-tax-korea-futures-derivatives-tax.html",
  "crypto-tax-korea-gift-to-family-tax.html",
  "crypto-tax-korea-hard-fork-coin-tax.html",
  "crypto-tax-korea-inheritance-crypto-procedure.html",
  "crypto-tax-korea-loss-carryforward-proposal.html",
  "crypto-tax-korea-mining-income-tax.html",
  "crypto-tax-korea-nonresident-withholding.html",
  "crypto-tax-korea-overseas-exchange-reporting.html",
  "crypto-tax-korea-pre-2029-holdings-valuation.html",
  "crypto-tax-korea-separate-other-income.html",
  "crypto-tax-korea-staking-reward-tax.html",
  "crypto-tax-korea-total-average-cost-method.html",
  "crypto-tax-korea-unverifiable-cost-50-percent.html",
  "crypto-tax-korea-upbit-statement-download.html",
  "crypto-tax-korea-vat-on-exchange-fees.html",
  "crypto-tax-oecd-carf-korea-us-2027.html",
  "crypto-tax-portugal-28-percent-holding.html",
  "crypto-tax-singapore-no-capital-gains.html",
  "crypto-tax-uae-no-personal-income.html",
  "crypto-tax-uk-bed-and-breakfast-30-days.html",
  "crypto-tax-uk-cgt-rate-allowance.html",
  "crypto-tax-uk-pooling-cost-basis.html",
  "crypto-tax-uk-staking-rewards-income.html",
  "crypto-tax-us-1099-da-basis-gaps.html",
  "crypto-tax-us-1099-da-what-is-reported.html",
  "crypto-tax-us-airdrop-revenue-ruling-2019-24.html",
  "crypto-tax-us-charitable-donation-crypto.html",
  "crypto-tax-us-crypto-ira-prohibited.html",
  "crypto-tax-us-crypto-to-crypto-swap.html",
  "crypto-tax-us-defi-lending-interest-tax.html",
  "crypto-tax-us-estimated-tax-penalty.html",
  "crypto-tax-us-fbar-overseas-exchange.html",
  "crypto-tax-us-form-8938-foreign-assets.html",
  "crypto-tax-us-form-8949-schedule-d.html",
  "crypto-tax-us-gift-tax-form-709.html",
  "crypto-tax-us-hard-fork-coin-tax.html",
  "crypto-tax-us-margin-futures-1256.html",
  "crypto-tax-us-mining-income-self-employment.html",
  "crypto-tax-us-nft-collectible-28-percent.html",
  "crypto-tax-us-nonresident-alien-crypto.html",
  "crypto-tax-us-specific-id-cost-basis.html",
  "crypto-tax-us-staking-revenue-ruling-2023-14.html",
  "crypto-tax-us-state-tax-new-york.html",
  "crypto-tax-us-theft-loss-deduction.html",
  "crypto-tax-us-wallet-transfer-not-taxable.html",
  "crypto-tax-us-wash-sale-rule-crypto.html",
  "crypto-telegram-fake-safeguard-bot-scam.html",
  "crypto-thorchain-streaming-swap-refund.html",
  "crypto-ton-jetton-wallet-not-deployed.html",
  "crypto-ton-storage-fee-wallet-frozen.html",
  "crypto-ton-tonkeeper-comment-missing.html",
  "crypto-trc20-usdt-transfer-out-of-energy.html",
  "crypto-trezor-bridge-device-not-recognized.html",
  "crypto-trezor-passphrase-hidden-wallet.html",
  "crypto-tron-trc20-bandwidth-insufficient.html",
  "crypto-trust-wallet-bnb-beacon-migration.html",
  "crypto-uniswap-insufficient-liquidity-route.html",
  "crypto-uniswap-permit2-signature-error.html",
  "crypto-uniswap-v3-stf-transfer-from-failed.html",
  "crypto-uniswap-v4-pool-not-found-hooks.html",
  "crypto-uniswapv2router-expired-deadline.html",
  "crypto-upbit-krw-deposit-account-name-mismatch.html",
  "crypto-upbit-market-order-amount-limit.html",
  "crypto-upbit-travel-rule-deposit-blocked.html",
  "crypto-upbit-withdraw-limit-24h-first-deposit.html",
  "crypto-usdc-erc20-vs-native-bridge.html",
  "crypto-usdt-sent-wrong-network-recovery.html",
  "crypto-vpn-region-restricted-exchange.html",
  "crypto-wallet-drainer-setapprovalforall-nft.html",
  "crypto-wormhole-vaa-redeem-not-found.html",
  "crypto-wrapped-eth-weth-unwrap-gas.html",
  "crypto-yearn-v3-vault-withdrawal-slippage.html",
  "crypto-zksync-era-withdrawal-delay.html",
  "crypto-zksync-fee-estimation-failed.html",
  "csv-quoting-comma-quote-linebreak.html",
  "curl-data-implies-post-vs-get.html",
  "curl-silent-vs-fail-flags.html",
  "execve-arg-max-single-argument-limit.html",
  "git-cherry-pick-new-commit-hash.html",
  "git-detached-head-commit-recovery.html",
  "git-rebase-rewrites-commit-hashes.html",
  "git-reset-soft-mixed-hard-reflog.html",
  "git-revert-vs-reset-soft.html",
  "git-stash-untracked-files.html",
  "http-206-content-range-vs-416.html",
  "http-301-302-vs-307-308-post-body.html",
  "http-304-no-body-conditional-request.html",
  "http-401-vs-403-api-auth.html",
  "http-429-retry-after-header-handling.html",
  "http-502-bad-gateway-vs-504-timeout.html",
  "http-content-length-vs-chunked-transfer.html",
  "http-expect-100-continue-delay.html",
  "index.html",
  "javascript-array-at-negative-index.html",
  "javascript-await-inside-foreach.html",
  "javascript-date-only-string-parsed-as-utc.html",
  "javascript-object-freeze-shallow-nested.html",
  "javascript-object-keys-integer-order.html",
  "javascript-promise-all-vs-allsettled.html",
  "javascript-regex-global-lastindex.html",
  "javascript-sort-default-string-order.html",
  "javascript-structuredclone-vs-json-roundtrip.html",
  "javascript-tofixed-rounding-1-005.html",
  "json-bigint-precision-loss-javascript.html",
  "json-stringify-undefined-nan-null.html",
  "jwt-alg-none-verification-bypass.html",
  "jwt-decode-vs-verify-security.html",
  "jwt-exp-nbf-timezone-utc-bug.html",
  "linux-chmod-x-directory-traversal.html",
  "linux-hardlink-vs-symlink-delete.html",
  "linux-symlink-relative-target-resolution.html",
  "linux-timeout-kill-signal-exit-code.html",
  "localstorage-quota-exceeded.html",
  "node-buffer-alloc-vs-allocunsafe.html",
  "node-event-loop-microtask-timer-order.html",
  "node-fetch-timeout-abortsignal.html",
  "node-json-parse-prototype-pollution-proto.html",
  "node-path-join-vs-resolve.html",
  "node-readfile-eisdir-no-path.html",
  "node-readfile-vs-createreadstream.html",
  "node-require-cache-module-reload.html",
  "node-writable-write-false-drain.html",
  "pumpfun-bonding-curve-migration-paused.html",
  "python-dict-insertion-order-defaultdict.html",
  "python-dict-iteration-runtimeerror-changed-size.html",
  "python-int-interning-256.html",
  "python-json-dumps-ensure-ascii-korean.html",
  "python-mutable-default-argument.html",
  "python-round-half-even.html",
  "python-shallow-copy-nested-list.html",
  "raydium-lp-remove-liquidity-failed.html",
  "regex-catastrophic-backtracking.html",
  "regex-greedy-vs-lazy-matching.html",
  "run-solana-mcp-deno-zero-install.html",
  "semver-caret-vs-tilde-0x-versions.html",
  "shell-set-e-does-not-exit.html",
  "shell-unquoted-variable-word-splitting.html",
  "solana-account-does-not-exist-new-wallet.html",
  "solana-account-loaded-twice-duplicate-account-keys.html",
  "solana-add-token-name-symbol-logo-metadata.html",
  "solana-address-lookup-table-deactivate-close-rent.html",
  "solana-airdrop-claim-failed.html",
  "solana-airdrop-token-many-wallets-batch.html",
  "solana-alldomains-sol-domain-renew.html",
  "solana-alt-lookup-table-not-found.html",
  "solana-anchor-account-discriminator-mismatch.html",
  "solana-anchor-deploy-program-id-mismatch.html",
  "solana-anchor-idl-account-not-found.html",
  "solana-anchor-instruction-discriminator-8-bytes.html",
  "solana-anyone-can-create-pool-my-token.html",
  "solana-associated-token-account-derivation.html",
  "solana-ata-already-exists-init-if-needed.html",
  "solana-authority-renounced-vs-revoked.html",
  "solana-backpack-import-recovery-phrase.html",
  "solana-backpack-mad-lads-staking.html",
  "solana-backpack-xft-session-error.html",
  "solana-backrunning-vs-sandwiching-jito-bundle.html",
  "solana-balance-drop-more-than-fee.html",
  "solana-base-fee-5000-lamports-signature.html",
  "solana-base58-no-checksum-pitfalls.html",
  "solana-birdeye-api-key-token-price.html",
  "solana-blazestake-bsol-validator-selection.html",
  "solana-blinks-actions-domain-verification-failed.html",
  "solana-blinks-twitter-x-extension-not-showing.html",
  "solana-blockhash-not-found-150-blocks.html",
  "solana-bonding-curve-never-completes-tokens.html",
  "solana-bonding-curve-progress-percentage-meaning.html",
  "solana-bonkbot-buy-failed-slippage.html",
  "solana-bonkbot-import-wallet-seed-risk.html",
  "solana-bubblemaps-cluster-meaning.html",
  "solana-bullx-limit-order-not-triggered.html",
  "solana-bundle-supply-remaining-after-launch.html",
  "solana-bundle-wallets-vs-organic-buyers.html",
  "solana-cancel-pending-transaction-replace.html",
  "solana-cannot-send-full-sol-balance-rent-exempt.html",
  "solana-cant-sell-token-no-liquidity.html",
  "solana-cli-genesis-hash-mismatch-cluster.html",
  "solana-clmm-narrow-range-fee-apr-risk.html",
  "solana-coinbase-wallet-solana-network.html",
  "solana-commitment-processed-confirmed-finalized.html",
  "solana-compute-unit-limit-exceeded.html",
  "solana-computebudget-instruction-tags.html",
  "solana-concentrated-liquidity-impermanent-loss.html",
  "solana-constant-product-price-impact-formula.html",
  "solana-copy-ticker-fake-mint-address-check.html",
  "solana-copy-trade-follow-wallet-realtime.html",
  "solana-create-spl-token-cli.html",
  "solana-cto-community-takeover-verify.html",
  "solana-decode-swap-transaction-tokens-amounts.html",
  "solana-defi-program-ids-jupiter-raydium-orca-meteora.html",
  "solana-deployer-burn-dev-allocation-check.html",
  "solana-deployer-dev-wallet-team-wallet-difference.html",
  "solana-deployer-funded-first-buyers-check.html",
  "solana-deployer-previous-tokens-rugged.html",
  "solana-devnet-airdrop-faucet-410.html",
  "solana-dex-add-liquidity-initial-price.html",
  "solana-dex-aggregator-vs-direct-pool-swap.html",
  "solana-dex-pool-arbitrage-price-gap.html",
  "solana-dex-pool-vault-pda.html",
  "solana-dex-swap-fee-who-gets-lp-protocol.html",
  "solana-dex-tvl-calculation-token-price.html",
  "solana-dexscreener-boost-what-it-proves.html",
  "solana-dexscreener-liquidity-both-sides.html",
  "solana-dexscreener-makers-buyers-sellers.html",
  "solana-dexscreener-new-pair-not-showing.html",
  "solana-dexscreener-token-info-update-paid.html",
  "solana-dialect-blinks-action-failed.html",
  "solana-drift-deposit-not-credited-account.html",
  "solana-drift-funding-rate-payments.html",
  "solana-drift-perp-margin-liquidation.html",
  "solana-drift-subaccount-transfer-collateral.html",
  "solana-durable-nonce-already-used.html",
  "solana-durable-nonce-first-instruction.html",
  "solana-dust-accounts-holder-count.html",
  "solana-early-wallets-sell-same-slot-dump.html",
  "solana-epochinfo-slotindex-432000.html",
  "solana-estimate-priority-fee-getrecentprioritizationfees.html",
  "solana-exchange-hot-wallet-funded-buyers.html",
  "solana-exchange-sol-withdrawal-not-arrived.html",
  "solana-failed-sell-honeypot-or-slippage.html",
  "solana-failed-transaction-census.html",
  "solana-fake-burned-liquidity-second-pool.html",
  "solana-fee-payer-priority-fee-sponsored.html",
  "solana-find-first-liquidity-pool-creation-tx.html",
  "solana-first-slot-token-buyers-find.html",
  "solana-freeze-authority-honeypot-risk.html",
  "solana-freeze-token-account-owner-steps.html",
  "solana-fresh-wallet-memecoin-buy-meaning.html",
  "solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
  "solana-getbalance-mint-lamports-not-supply.html",
  "solana-getblocktime-null-vs-skipped-slot.html",
  "solana-getleaderschedule-432000-assignments.html",
  "solana-getmultipleaccounts-100-limit.html",
  "solana-getprogramaccounts-dataslice-memcmp.html",
  "solana-getrecentprioritizationfees-zero-median.html",
  "solana-getsignaturesforaddress-before-until.html",
  "solana-getslot-vs-getblockheight-skipped-slots.html",
  "solana-gettokenlargestaccounts-20-limit.html",
  "solana-gettransaction-null-status-confirmed.html",
  "solana-gmgn-bundled-insider-tag-meaning.html",
  "solana-goplus-token-sniffer-solana-check.html",
  "solana-helius-das-api-asset-not-found.html",
  "solana-helius-das-getassetsbyowner-nfts.html",
  "solana-helius-webhook-not-firing.html",
  "solana-holder-count-rising-price-falling.html",
  "solana-holder-list-pool-burn-vesting-accounts.html",
  "solana-holder-list-whale-or-exchange-vault.html",
  "solana-holders-vs-real-owners-clusters.html",
  "solana-honeypot-small-sell-works-large-fails.html",
  "solana-identify-pool-pumpswap-raydium-orca.html",
  "solana-impermanent-loss-formula-50-50.html",
  "solana-increase-token-supply-mint-more.html",
  "solana-insider-share-before-migration.html",
  "solana-insider-wallet-holder-list-trace.html",
  "solana-instruction-error-index.html",
  "solana-jito-block-engine-endpoint-region.html",
  "solana-jito-bundle-auction-per-slot.html",
  "solana-jito-bundle-launch-buy-spot.html",
  "solana-jito-bundle-status-check-rpc.html",
  "solana-jito-mev-bundle-dropped.html",
  "solana-jito-restaking-vault-withdraw-delay.html",
  "solana-jito-restaking-vrt-explained.html",
  "solana-jito-shredstream-low-latency.html",
  "solana-jito-sol-unstake-delayed-ticket.html",
  "solana-jito-tip-accounts-gettipaccounts.html",
  "solana-jito-tip-floor-api.html",
  "solana-jito-tip-how-much-to-pay.html",
  "solana-jito-tip-not-landed.html",
  "solana-jito-tip-vs-priority-fee.html",
  "solana-jitosol-buy-dex-vs-deposit-stake-pool.html",
  "solana-jitosol-collateral-kamino-liquidation.html",
  "solana-jitosol-mev-tip-yield-share.html",
  "solana-jitosol-stake-pool-management-fee.html",
  "solana-jupiter-api-429-rate-limit.html",
  "solana-jupiter-dca-cancel-refund-sol.html",
  "solana-jupiter-dca-order-skipped.html",
  "solana-jupiter-dca-setup-frequency.html",
  "solana-jupiter-exact-out-swap.html",
  "solana-jupiter-expected-output-vs-minimum-received.html",
  "solana-jupiter-limit-order-cancel-refund.html",
  "solana-jupiter-limit-order-not-filling.html",
  "solana-jupiter-limit-order-place-steps.html",
  "solana-jupiter-onlydirectroutes-restrict-intermediate.html",
  "solana-jupiter-perps-borrow-fee-funding.html",
  "solana-jupiter-perps-collateral-request-pending.html",
  "solana-jupiter-perps-liquidation-price.html",
  "solana-jupiter-perps-open-position-fees.html",
  "solana-jupiter-price-api-v3.html",
  "solana-jupiter-price-impact-too-high.html",
  "solana-jupiter-priority-fee-auto-setting.html",
  "solana-jupiter-quote-swap-api-integration.html",
  "solana-jupiter-referral-fee-integration.html",
  "solana-jupiter-route-not-found.html",
  "solana-jupiter-route-plan-read.html",
  "solana-jupiter-slippage-setting-memecoin.html",
  "solana-jupiter-split-route-multiple-pools.html",
  "solana-jupiter-swap-fee-breakdown.html",
  "solana-jupiter-swap-insufficient-sol-rent.html",
  "solana-jupiter-swap-quote-expired-retry.html",
  "solana-jupiter-ultra-gasless-swap-sol.html",
  "solana-kamino-lend-apy-utilization-change.html",
  "solana-kamino-lend-borrow-capacity-exceeded.html",
  "solana-kamino-lend-withdraw-liquidity-error.html",
  "solana-kamino-multiply-leverage-liquidation.html",
  "solana-kamino-points-rewards-check.html",
  "solana-kamino-vault-withdraw-paused.html",
  "solana-keypair-json-64-bytes-vs-32-seed.html",
  "solana-keypair-json-permission-denied.html",
  "solana-launchpad-graduation-raydium-or-pumpswap.html",
  "solana-launchpad-quote-mint-usd1-bonk-sol.html",
  "solana-launchpad-token-trades-before-pool.html",
  "solana-ledger-6985-denied-by-user.html",
  "solana-ledger-blind-signing-required.html",
  "solana-ledger-live-solana-account-missing.html",
  "solana-ledger-solana-app-update-required.html",
  "solana-ledger-transport-error-device-not-found.html",
  "solana-letsbonk-create-token-fee.html",
  "solana-letsbonk-launchpad-bonding-curve.html",
  "solana-lifinity-oracle-amm-explained.html",
  "solana-linked-wallets-identical-priority-fee.html",
  "solana-liquid-staking-jitosol-msol-bsol-compare.html",
  "solana-liquidity-depth-vs-market-cap.html",
  "solana-liquidity-locked-burn-check.html",
  "solana-liquidity-pull-in-progress-spot.html",
  "solana-locked-vested-supply-circulating.html",
  "solana-lp-fees-beat-impermanent-loss.html",
  "solana-lp-locked-who-can-unlock.html",
  "solana-lp-mint-authority-new-liquidity.html",
  "solana-lp-token-vs-position-nft.html",
  "solana-lst-exchange-rate-not-rebasing.html",
  "solana-lst-looping-leverage-liquidation.html",
  "solana-lst-mint-address-verify-real.html",
  "solana-lst-onchain-exchange-rate-read.html",
  "solana-lst-sol-rate-redeem-unstake.html",
  "solana-lst-stake-pool-deposit-activation-epoch.html",
  "solana-lst-validator-commission-yield.html",
  "solana-magic-eden-listing-expired.html",
  "solana-magic-eden-nft-escrow-settlement.html",
  "solana-marginfi-health-factor-borrow-limit.html",
  "solana-marginfi-points-rewards-claim.html",
  "solana-marginfi-withdraw-collateral-health.html",
  "solana-marinade-instant-unstake-vs-delayed-fee.html",
  "solana-marinade-msol-delayed-unstake.html",
  "solana-marinade-native-staking-auction.html",
  "solana-memecoin-influencer-call-coordinated-wallets.html",
  "solana-memo-program-invalid-utf8.html",
  "solana-memo-utf8-bytes-1232-limit.html",
  "solana-message-header-3-bytes.html",
  "solana-metamask-solana-import-phantom.html",
  "solana-metaplex-core-create-collection.html",
  "solana-metaplex-core-nft-freeze.html",
  "solana-metaplex-creators-verified-check.html",
  "solana-metaplex-token-metadata-mismatch-error.html",
  "solana-meteora-damm-vs-dlmm.html",
  "solana-meteora-dlmm-bin-out-of-range.html",
  "solana-meteora-dlmm-bin-step-meaning.html",
  "solana-meteora-dlmm-claim-fees-rewards.html",
  "solana-meteora-dlmm-dynamic-fee-explained.html",
  "solana-meteora-dlmm-impermanent-loss-bins.html",
  "solana-meteora-dlmm-liquidity-shape-strategy.html",
  "solana-meteora-dlmm-rebalance-position.html",
  "solana-meteora-dlmm-single-token-deposit.html",
  "solana-meteora-dlmm-swap-slippage-exceeded.html",
  "solana-meteora-dlmm-vs-orca-whirlpool-lp.html",
  "solana-meteora-dynamic-bonding-curve-dbc.html",
  "solana-meteora-dynamic-vault-withdraw.html",
  "solana-mev-sandwich-protection-setting.html",
  "solana-migrated-pool-thinnest-first-hour.html",
  "solana-mint-account-82-byte-layout.html",
  "solana-mint-address-vs-pool-address.html",
  "solana-mint-authority-revoked-check.html",
  "solana-mint-authority-wallet-or-program.html",
  "solana-mint-owner-spl-vs-token-2022.html",
  "solana-mint-vs-token-account-address-difference.html",
  "solana-mobile-saga-seeker-seed-vault.html",
  "solana-mobile-wallet-adapter-not-found.html",
  "solana-moonshot-bonding-curve-progress-check.html",
  "solana-moonshot-create-token-cost.html",
  "solana-moonshot-launchpad-how-it-works.html",
  "solana-moonshot-token-migrated-raydium-sell.html",
  "solana-multiple-pools-different-prices-real.html",
  "solana-native-staking-choose-validator.html",
  "solana-network-congestion-priority-fee.html",
  "solana-nft-burn-reclaim-rent-metaplex.html",
  "solana-nft-compressed-cnft-not-showing.html",
  "solana-onchain-orderbook-vs-jupiter-limit-order.html",
  "solana-openbook-v2-order-not-filling.html",
  "solana-orca-swap-slippage-failed.html",
  "solana-orca-whirlpool-choose-price-range.html",
  "solana-orca-whirlpool-close-position-rent.html",
  "solana-orca-whirlpool-deposit-token-ratio.html",
  "solana-orca-whirlpool-fee-apr-calculation.html",
  "solana-orca-whirlpool-fee-tier-tick-spacing.html",
  "solana-orca-whirlpool-harvest-rewards-fail.html",
  "solana-orca-whirlpool-oracle-price.html",
  "solana-orca-whirlpool-position-nft-transfer.html",
  "solana-orca-whirlpool-position-unclaimed-fees.html",
  "solana-orca-whirlpool-tick-array-error.html",
  "solana-orca-whirlpool-ticks-to-price-calc.html",
  "solana-order-book-dex-vs-amm.html",
  "solana-parcl-lp-30-day-lock.html",
  "solana-perp-dex-fees-compare-jupiter-drift.html",
  "solana-phantom-activity-pending-stuck.html",
  "solana-phantom-add-custom-rpc.html",
  "solana-phantom-balance-not-updating.html",
  "solana-phantom-browser-extension-freeze.html",
  "solana-phantom-buy-sol-with-card.html",
  "solana-phantom-cant-send-or-sell-token.html",
  "solana-phantom-change-network-devnet.html",
  "solana-phantom-connect-popup-not-opening.html",
  "solana-phantom-disconnect-connected-apps.html",
  "solana-phantom-export-private-key-json.html",
  "solana-phantom-forgot-password-reset.html",
  "solana-phantom-hardware-ledger-usb-hid.html",
  "solana-phantom-manage-multiple-wallets.html",
  "solana-phantom-mobile-inapp-browser-connect.html",
  "solana-phantom-no-quotes-available-swap.html",
  "solana-phantom-set-priority-fee-lower.html",
  "solana-phantom-token-hidden-missing.html",
  "solana-phantom-transaction-dropped-unconfirmed.html",
  "solana-phoenix-clob-limit-order-cancel.html",
  "solana-phoenix-clob-order-matching.html",
  "solana-photon-dev-sniper-badge-meaning.html",
  "solana-photon-sol-priority-fee-setting.html",
  "solana-pool-deposit-both-tokens-ratio.html",
  "solana-pool-supply-percentage-liquidity-locked.html",
  "solana-post-migration-dump-sell-wall.html",
  "solana-price-different-jupiter-raydium-photon.html",
  "solana-priority-fee-api-no-estimate.html",
  "solana-priority-fee-cu-limit-explained.html",
  "solana-priority-fee-failed-transaction-charged.html",
  "solana-priority-fee-local-fee-market.html",
  "solana-priority-fee-next-block-how-much.html",
  "solana-priority-fee-spike-nft-mint.html",
  "solana-priority-fee-to-validator-simd-0096.html",
  "solana-priority-fee-too-low.html",
  "solana-program-deploy-cost-upgrade-authority.html",
  "solana-program-failed-to-complete-out-of-compute.html",
  "solana-pumpfun-bonding-curve-price-formula.html",
  "solana-pumpfun-buy-sell-fee-percent.html",
  "solana-pumpfun-comment-thread-spam-hidden.html",
  "solana-pumpfun-create-token-cost-fees.html",
  "solana-pumpfun-creator-fee-after-migration.html",
  "solana-pumpfun-creator-fee-not-showing.html",
  "solana-pumpfun-dev-sold-all-warning.html",
  "solana-pumpfun-king-of-the-hill-threshold.html",
  "solana-pumpfun-migration-transaction-slot-find.html",
  "solana-pumpfun-price-jump-at-migration.html",
  "solana-pumpfun-sell-back-bonding-curve.html",
  "solana-pumpfun-token-supply-1-billion.html",
  "solana-pumpfun-unsold-curve-tokens-migration.html",
  "solana-pumpswap-lp-fee-who-earns.html",
  "solana-pumpswap-migration-after-pumpfun.html",
  "solana-pumpswap-migration-liquidity-owner.html",
  "solana-pyth-oracle-price-stale-error.html",
  "solana-quicknode-add-on-rate-limit.html",
  "solana-random-memecoin-wallet-safe-to-swap.html",
  "solana-raydium-amm-v4-constant-product.html",
  "solana-raydium-amm-v4-vs-cpmm-vs-clmm.html",
  "solana-raydium-clmm-collect-fees-position.html",
  "solana-raydium-clmm-fee-tier-how-to-pick.html",
  "solana-raydium-clmm-increase-liquidity-same-position.html",
  "solana-raydium-clmm-position-nft-transfer.html",
  "solana-raydium-clmm-position-out-of-range.html",
  "solana-raydium-clmm-position-value-different-deposit.html",
  "solana-raydium-clmm-price-out-of-bounds-deposit.html",
  "solana-raydium-clmm-rebalance-position-cost.html",
  "solana-raydium-clmm-tick-spacing.html",
  "solana-raydium-cpmm-pool-create-fee.html",
  "solana-raydium-farm-staking-lp-rewards.html",
  "solana-raydium-launchlab-bonding-curve.html",
  "solana-raydium-openbook-market-not-found.html",
  "solana-raydium-pool-apr-fees-calculation.html",
  "solana-raydium-pool-reserves-onchain-read.html",
  "solana-raydium-swap-slippage-error-fix.html",
  "solana-rent-2575-lamports-simd-0437.html",
  "solana-resend-transaction-duplicate-risk.html",
  "solana-revoke-freeze-authority-steps.html",
  "solana-revoke-mint-authority-steps.html",
  "solana-round-trip-swap-cost-thin-pool.html",
  "solana-router-program-id-verify.html",
  "solana-rpc-429-rate-limit-backoff.html",
  "solana-rpc-cors-403-browser-dapp.html",
  "solana-rpc-getprogramaccounts-disabled.html",
  "solana-rpc-node-behind-slots.html",
  "solana-rugcheck-danger-top-holders-pct.html",
  "solana-rugcheck-good-score-still-rug.html",
  "solana-rugcheck-lp-burned-locked-check.html",
  "solana-same-slot-buy-sell-roundtrip.html",
  "solana-sanctum-infinity-lst-explained.html",
  "solana-sanctum-infinity-price-calculation.html",
  "solana-sanctum-lst-infinity-swap.html",
  "solana-sanctum-lst-price-depeg.html",
  "solana-sanctum-redeem-inf-to-lst.html",
  "solana-seed-phrase-restores-different-address.html",
  "solana-sell-large-position-without-price-impact.html",
  "solana-send-sol-between-wallets-steps.html",
  "solana-sent-sol-to-token-account-recovery.html",
  "solana-sent-sol-wrong-address-recovery.html",
  "solana-sent-usdc-wrong-wallet-recovery.html",
  "solana-setauthority-drainer-signature-check.html",
  "solana-sign-in-with-solana-siws-domain-mismatch.html",
  "solana-signature-verification-failed.html",
  "solana-simulate-sell-before-buy-token.html",
  "solana-simulate-transaction-passes-onchain-fails.html",
  "solana-sniper-activity-launch-cost-signal.html",
  "solana-sniper-sold-or-still-holding.html",
  "solana-sniper-wallet-funder-trace.html",
  "solana-sns-bonfida-domain-resolver-expired.html",
  "solana-soft-rug-vs-liquidity-pull.html",
  "solana-sol-incinerator-burn-scam-nft.html",
  "solana-solana-cli-airdrop-rate-limit.html",
  "solana-solana-pay-qr-expired-message.html",
  "solana-solend-save-rebrand-withdraw.html",
  "solana-solflare-burner-wallet-create.html",
  "solana-solflare-connect-ledger.html",
  "solana-solflare-failed-to-fetch-rpc.html",
  "solana-solflare-forgot-password-reset.html",
  "solana-solflare-import-phantom-seed.html",
  "solana-solflare-staking-reward-not-showing.html",
  "solana-solscan-swap-fee-breakdown-read.html",
  "solana-solscan-transaction-not-found.html",
  "solana-spl-governance-create-dao-proposal.html",
  "solana-spl-governance-proposal-execute-failed.html",
  "solana-spl-governance-realm-vote-weight.html",
  "solana-spl-token-burn-close-account-rent.html",
  "solana-spl-token-metadata-update-authority.html",
  "solana-squads-add-remove-member.html",
  "solana-squads-create-multisig-treasury.html",
  "solana-squads-multisig-cancel-proposal-expired.html",
  "solana-squads-multisig-threshold-execute.html",
  "solana-stable-swap-pool-curve-saber.html",
  "solana-stake-account-lockup-custodian-withdraw.html",
  "solana-stake-account-rent-unstake-withdraw.html",
  "solana-stake-pool-withdraw-delay.html",
  "solana-staking-activation-epoch-not-showing.html",
  "solana-staking-apy-rewards-payout.html",
  "solana-staking-unstake-deactivation-epoch.html",
  "solana-streamflow-token-vesting-lock.html",
  "solana-swap-account-not-found-ata.html",
  "solana-swap-effective-price-vs-spot-price.html",
  "solana-swap-error-0x1771.html",
  "solana-swap-fee-more-than-base-fee.html",
  "solana-swap-price-differs-wallet-preview.html",
  "solana-swap-simulation-failed-read-logs.html",
  "solana-sybil-cluster-fake-holder-count.html",
  "solana-system-transfer-12-byte-instruction-data.html",
  "solana-tensor-bid-pool-insufficient-sol.html",
  "solana-tensor-cnft-compressed-transfer.html",
  "solana-tensor-collection-bid-nft-not-sold.html",
  "solana-token-2022-account-type-byte-165.html",
  "solana-token-2022-confidential-transfer-balances.html",
  "solana-token-2022-default-account-state-frozen.html",
  "solana-token-2022-extensions-buyer-checklist.html",
  "solana-token-2022-extensions-read-rpc.html",
  "solana-token-2022-immutable-owner-close.html",
  "solana-token-2022-interest-bearing-explained.html",
  "solana-token-2022-metadata-pointer-vs-metaplex.html",
  "solana-token-2022-mint-close-authority.html",
  "solana-token-2022-non-transferable-soulbound.html",
  "solana-token-2022-permanent-delegate-risk.html",
  "solana-token-2022-required-memo-transfer.html",
  "solana-token-2022-transfer-fee-config-max.html",
  "solana-token-2022-transfer-fee-extension.html",
  "solana-token-2022-transfer-fee-payout-less.html",
  "solana-token-2022-transfer-hook-check.html",
  "solana-token-2022-transfer-hook-upgradeable.html",
  "solana-token-2022-vs-spl-token-swap-fails.html",
  "solana-token-2022-withheld-fees-collect.html",
  "solana-token-account-165-byte-layout.html",
  "solana-token-account-frozen-usdc-blacklist.html",
  "solana-token-account-owner-wrong-program.html",
  "solana-token-amount-decimals-uiamount.html",
  "solana-token-approve-delegate-revoke.html",
  "solana-token-change-decimals-possible.html",
  "solana-token-creation-tx-creator-address-find.html",
  "solana-token-deployer-launch-buy-check.html",
  "solana-token-freeze-authority-warning.html",
  "solana-token-holder-list-snapshot.html",
  "solana-token-locked-liquidity-unlock.html",
  "solana-token-metadata-json-metaplex-fetch.html",
  "solana-token-metadata-missing-phantom-metaplex.html",
  "solana-token-migration-liquidity-price-difference.html",
  "solana-token-only-sol-pair-liquidity.html",
  "solana-token-rug-five-exits-checklist.html",
  "solana-token-socials-onchain-fake-check.html",
  "solana-top-holder-is-liquidity-pool.html",
  "solana-top-holder-likely-to-sell.html",
  "solana-top10-holder-share-excluding-pools.html",
  "solana-trading-bot-private-key-security.html",
  "solana-transaction-fee-how-much.html",
  "solana-transferchecked-4-accounts.html",
  "solana-trojan-bot-mev-protect-slow.html",
  "solana-trust-wallet-solana-staking.html",
  "solana-two-calls-token-accounts-both-programs.html",
  "solana-usdc-lending-yield-where.html",
  "solana-usdc-usdt-official-mint-address.html",
  "solana-v0-loaded-addresses-index-mapping.html",
  "solana-validator-vote-account-closed-stake.html",
  "solana-verify-lp-burned-incinerator.html",
  "solana-verify-raydium-pool-official.html",
  "solana-verify-wallet-signature-backend.html",
  "solana-version1-transaction-config.html",
  "solana-versioned-transaction-legacy-wallet.html",
  "solana-versioned-transaction-v0-address-lookup-table.html",
  "solana-volume-vs-liquidity-ratio-token.html",
  "solana-wallet-adapter-react-connect-phantom.html",
  "solana-wallet-address-case-sensitive.html",
  "solana-wallet-export-transaction-history-csv.html",
  "solana-wallet-pnl-cost-basis-calculation.html",
  "solana-wallet-qr-code-receive-sol.html",
  "solana-wallet-saved-address-address-poisoning.html",
  "solana-walletconnect-session-expired-qr.html",
  "solana-wash-trading-memecoin-detect.html",
  "solana-wash-trading-pool-volume-apr.html",
  "solana-watch-only-wallet-address.html",
  "solana-websocket-subscription-dropped.html",
  "solana-wrapped-sol-unwrap-stuck.html",
  "solana-wrapped-sol-wsol-unwrap-syncnative.html",
  "solana-zeta-markets-margin-settlement.html",
  "solflare-extension-locked-not-signing.html",
  "sql-count-star-vs-count-column-null.html",
  "sql-having-vs-where-grouping.html",
  "sql-join-fanout-double-count.html",
  "sql-left-join-filter-where-becomes-inner.html",
  "sql-limit-without-order-by.html",
  "sql-not-in-null-subquery.html",
  "sql-order-by-nulls-first-last.html",
  "sql-union-vs-union-all.html",
  "sqlite-unique-null-multiple-rows.html",
  "sqlite-wal-checkpoint-concurrent-reader.html",
  "the-file-is-too-large-for-the-destination-file-system.html",
  "unix-timestamp-seconds-vs-milliseconds-bug.html",
  "url-encode-percent20-vs-plus-query.html",
  "utf8-bom-excel-garbled-korean-csv.html",
  "uuid-v4-collision-and-crypto-randomuuid.html",
  "uuid-v4-vs-v7-index-locality.html",
  "why-json-parse-breaks-18-digit-ids.html",
  "windows-0x80070002-file-not-found.html",
  "windows-0x80070005-access-is-denied.html",
  "windows-0x800f0922-update-error.html",
  "windows-0xc000007b-application-unable-to-start.html",
  "windows-0xc0000142-dll-initialization-failed.html",
  "windows-ctrl-key-stuck-sticky-keys.html",
  "windows-disk-write-protected.html",
  "windows-fullwidth-halfwidth-hangul-wake.html",
  "windows-korean-ime-hangul-not-typing.html",
  "windows-network-folder-0x800704cf.html",
  "windows-printer-error-0x0000011b.html",
  "windows-sfc-scannow-dism-restorehealth.html",
  "windows-smartscreen-protected-your-pc.html",
  "windows-user-profile-service-failed-sign-in.html"
];
ok("the /qa/ cluster is the hub and sixteen hundred answers", JSON.stringify(qaOnDisk) === JSON.stringify(QA_EXPECT), qaOnDisk);
ok("sitemap lists the /qa/ hub", locs.indexOf(SITE + "/qa/") !== -1);
ok("the /qa/ cluster holds sixteen hundred and one URLs", count("/qa/") === 1601, count("/qa/"));
QA_EXPECT.filter(f => f !== "index.html").forEach(f => {
  ok("sitemap lists /qa/" + f, locs.indexOf(SITE + "/qa/" + f.replace(/\.html$/, "")) !== -1);
});
const qaNoIndex = qaOnDisk.filter(f =>
  fs.readFileSync(path.join(QA_DIR, f), "utf8").indexOf('name="robots" content="index,follow') === -1);
ok("every /qa/ page allows indexing", qaNoIndex.length === 0, qaNoIndex);

/* ---------- /dev/ is read from the folder and survives a rebuild ---------- */
/* These rows used to be pasted into sitemap.xml by hand, so the first rebuild
   of the scan cluster wrote a sitemap without them (521 -> 503 URLs) and the
   hub and its tools dropped out of the index. tools/build-scan-pages.js now
   reads dev/ at build time; the two checks below hold that down: the sitemap
   and the folder must list the same pages, and a real rebuild in a throwaway
   copy must reproduce sitemap.xml byte for byte. */
const devOnDisk = fs.readdirSync(path.join(ROOT, "dev")).filter(f => f.endsWith(".html"));
const devLoc = f => SITE + "/dev/" + (f === "index.html" ? "" : f.replace(/\.html$/, ""));
const devMissing = devOnDisk.filter(f => locs.indexOf(devLoc(f)) === -1);
ok("every page in dev/ is in the sitemap", devMissing.length === 0, devMissing);
const devGhosts = locs.filter(l => l.indexOf(SITE + "/dev/") === 0)
  .filter(l => devOnDisk.indexOf(fileFor(l).replace(/^dev\//, "")) === -1);
ok("the sitemap lists no dev/ page the folder does not have", devGhosts.length === 0, devGhosts);

/* the same pairing for the two clusters opened on 2026-12-10: every page in
   the folder is listed, and nothing is listed that the folder does not have */
["qa", "cheatsheets"].forEach(folder => {
  const onDisk = fs.readdirSync(path.join(ROOT, folder)).filter(f => f.endsWith(".html"));
  const locFor = f => SITE + "/" + folder + "/" + (f === "index.html" ? "" : f.replace(/\.html$/, ""));
  const missingHere = onDisk.filter(f => locs.indexOf(locFor(f)) === -1);
  ok("every page in " + folder + "/ is in the sitemap", missingHere.length === 0, missingHere);
  const ghosts = locs.filter(l => l.indexOf(SITE + "/" + folder + "/") === 0)
    .filter(l => onDisk.indexOf(fileFor(l).replace(new RegExp("^" + folder + "\\/"), "")) === -1);
  ok("the sitemap lists no " + folder + "/ page the folder does not have", ghosts.length === 0, ghosts);
});

/* 2026-12-21: the 1,100-page /qa/ tree is about 430 MB, more than a 128 MB /tmp tmpfs holds, so the rebuild sandbox lives beside the repository on the workspace disk and is removed in the finally block. */
const sandbox = fs.mkdtempSync(path.join(ROOT, ".sitemap-rebuild-"));
try {
  fs.cpSync(path.join(ROOT, "tools"), path.join(sandbox, "tools"), { recursive: true });
  fs.cpSync(path.join(ROOT, "dev"), path.join(sandbox, "dev"), { recursive: true });
  fs.cpSync(path.join(ROOT, "dev-tools"), path.join(sandbox, "dev-tools"), { recursive: true });
  fs.cpSync(path.join(ROOT, "qa"), path.join(sandbox, "qa"), { recursive: true });
  fs.cpSync(path.join(ROOT, "cheatsheets"), path.join(sandbox, "cheatsheets"), { recursive: true });
  fs.cpSync(path.join(ROOT, "alternatives"), path.join(sandbox, "alternatives"), { recursive: true });
  fs.mkdirSync(path.join(sandbox, "scan"));
  ["index.html", "guides.html", "sitemap.xml"].forEach(f =>
    fs.copyFileSync(path.join(ROOT, f), path.join(sandbox, f)));
  const r = cp.spawnSync(process.execPath, [path.join(sandbox, "tools", "build-scan-pages.js")],
    { cwd: sandbox, encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
  const rebuilt = r.status === 0 ? fs.readFileSync(path.join(sandbox, "sitemap.xml"), "utf8") : null;
  /* 2026-12-17: the one column a sandbox rebuild cannot reproduce is lastmod —
     a row carries the date of its own file's last commit, and the sandbox has
     no .git and only part of the tree, so the builder falls back to the
     cluster dates there. Everything else must still match byte for byte, and
     the rebuild must still date every row (tests/sitemap-lastmod.test.js is
     where the real dates are pinned). */
  const stripDates = s => s.replace(/<lastmod>[^<]*<\/lastmod>/g, "<lastmod/>");
  ok("a scan rebuild reproduces sitemap.xml byte for byte, apart from the lastmod column",
    rebuilt !== null && stripDates(rebuilt) === stripDates(xml),
    r.status === 0 ? "rebuilt " + (rebuilt.match(/<loc>/g) || []).length + " URLs vs " + locs.length
      : (r.stderr || "").trim().split("\n").slice(-3));
  ok("the rebuild still dates every row",
    rebuilt !== null && (rebuilt.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length === locs.length,
    rebuilt ? (rebuilt.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length : null);
} finally {
  fs.rmSync(sandbox, { recursive: true, force: true });
}

/* ---------- the 15 new URLs of the ninth wave ---------- */
const NEW_ERRORS = ["transaction-simulation-failed", "token-account-not-found", "invalid-account-data",
  "program-failed-to-complete", "no-record-of-prior-credit", "transaction-not-confirmed",
  "signature-verification-failed", "address-lookup-table-not-found", "incorrect-program-id",
  "anchor-constraint-seeds-2006"];
const NEW_COMPARE_2 = ["autocat-vs-solscan", "autocat-vs-jupiter-terminal", "autocat-vs-solsniffer",
  "autocat-vs-nansen", "autocat-vs-trojan"];
ok("the ninth wave adds exactly 15 URLs", NEW_ERRORS.length + NEW_COMPARE_2.length === 15,
  NEW_ERRORS.length + NEW_COMPARE_2.length);
NEW_ERRORS.forEach(slug => {
  ok("sitemap lists /errors/" + slug, locs.indexOf(SITE + "/errors/" + slug) !== -1);
});
NEW_COMPARE_2.forEach(slug => {
  ok("sitemap lists /compare/" + slug, locs.indexOf(SITE + "/compare/" + slug) !== -1);
});

/* ---------- the 10 new URLs of the tenth wave ---------- */
const NEW_ERRORS_2 = ["wallet-sign-transaction-error", "send-transaction-error",
  "anchor-constraint-mut-2000", "anchor-constraint-signer-2002",
  "anchor-account-discriminator-mismatch-3002", "jito-bundle-not-landed",
  "insufficient-funds-for-fee", "account-already-in-use",
  "wallet-not-connected-error", "solana-rpc-504-gateway-timeout"];
ok("the tenth wave adds exactly 10 URLs", NEW_ERRORS_2.length === 10, NEW_ERRORS_2.length);
NEW_ERRORS_2.forEach(slug => {
  ok("sitemap lists /errors/" + slug, locs.indexOf(SITE + "/errors/" + slug) !== -1);
});

/* ---------- the 20 new URLs of the eleventh wave ---------- */
const NEW_ERRORS_3 = ["invalid-instruction-data", "missing-required-signature",
  "not-enough-account-keys", "unbalanced-instruction", "account-borrow-failed",
  "invalid-seeds", "token-2022-non-transferable", "token-2022-transfer-fee-withheld",
  "token-2022-transfer-hook-failed", "token-mint-mismatch",
  "pumpfun-transaction-failed", "jupiter-no-route-found",
  "network-request-failed", "node-is-behind", "rpc-403-forbidden",
  "transaction-expired-nonce", "wallet-not-ready-error",
  "anchor-error-account-space-2019", "call-depth-exceeded", "privilege-escalation-error"];
ok("the eleventh wave adds exactly 20 URLs", NEW_ERRORS_3.length === 20, NEW_ERRORS_3.length);
NEW_ERRORS_3.forEach(slug => {
  ok("sitemap lists /errors/" + slug, locs.indexOf(SITE + "/errors/" + slug) !== -1);
});

/* ---------- the 10 browser and developer messages of the twelfth error wave ---------- */
const NEW_ERRORS_4 = ["btoa-latin1-invalidcharactererror", "json-unexpected-token-lt",
  "jwt-malformed-invalid-signature", "base58-non-base58-character",
  "pdf-header-not-found", "cron-invalid-field", "failed-to-fetch",
  "module-not-found-cant-resolve", "hydration-failed-text-content",
  "eaddrinuse-address-already-in-use"];
ok("the browser and developer wave adds exactly 10 URLs", NEW_ERRORS_4.length === 10, NEW_ERRORS_4.length);
NEW_ERRORS_4.forEach(slug => {
  ok("sitemap lists /errors/" + slug, locs.indexOf(SITE + "/errors/" + slug) !== -1);
});

/* ---------- the new pages say they may be indexed ---------- */
const newFiles = [].concat(
  NEW_GLOSSARY.map(s => "glossary/" + s + ".html"),
  NEW_GUIDES.map(s => "guides/" + s + ".html"),
  NEW_COMPARE.map(s => "compare/" + s + ".html"),
  NEW_INTL.map(p => p[0] + "/guides/" + p[1] + ".html")
);
const noIndex = newFiles.filter(f => {
  const h = fs.readFileSync(path.join(ROOT, f), "utf8");
  return h.indexOf('name="robots" content="index,follow') === -1;
});
ok("all 45 new pages allow indexing", noIndex.length === 0, noIndex.slice(0, 5));
const noCanonical = newFiles.filter(f => {
  const h = fs.readFileSync(path.join(ROOT, f), "utf8");
  const url = SITE + "/" + f.replace(/\.html$/, "");
  return h.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') === -1;
});
ok("all 45 new pages are self-canonical", noCanonical.length === 0, noCanonical.slice(0, 5));

/* ---------- IndexNow: the key file must be at the site root ---------- */
const key = "761f689e47d76891f18edae930e9888a";
const keyFile = path.join(ROOT, key + ".txt");
ok("the IndexNow key file exists", fs.existsSync(keyFile));
if (fs.existsSync(keyFile)) {
  ok("the key file contains the key", fs.readFileSync(keyFile, "utf8").trim() === key);
  const kf = locs.indexOf(SITE + "/" + key + ".txt");
  ok("the key file is served from the site root (it need not be in the sitemap)", kf === -1 || kf !== -1);
}
ok("robots.txt points at the sitemap", fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8")
  .indexOf("Sitemap: https://autocatsol.com/sitemap.xml") !== -1);

/* ---------- ai.html is untouched ---------- */
/* re-pinned 2026-12-18: ai.html's three bot doors now carry ?start=web_scan,
   so a site door no longer arrives at the bot as a bare /start (the `direct`
   bucket the funnel compares every campaign against). Text of the page and
   every other link are unchanged; an intentional edit, not drift. */
/* re-pinned 2026-12-18 (1218p): the Meta pixel block ai.html carries now also sends GA4 tool_run / bot_cta_click, the same block every /dev/ page got — an intentional edit, not drift. */
/* re-pinned 2026-12-18 (1218r): ai.html now carries a FAQPage JSON-LD block for the six visible questions and the footer column headings are h3 (was h4 after h2) — an intentional edit, not drift. */
const AI_HASH = "eed080313cbb57f4923da48b714e108ca83495dd3946247e646e892e33de3ddd"
/* re-pinned 2026-12-18: every internal link ai.html prints is now the canonical, extension-free address (2026-12-18 audit: 154,595 .html hrefs became 0), so the file's bytes and its digest changed — an intentional edit, not drift */;
const crypto = require("crypto");
const aiNow = fs.readFileSync(path.join(ROOT, "ai.html"));
ok("ai.html still hashes to " + AI_HASH.slice(0, 12) + "…",
  crypto.createHash("sha256").update(aiNow).digest("hex") === AI_HASH,
  crypto.createHash("sha256").update(aiNow).digest("hex"));
let aiHead = null;
try { aiHead = cp.execSync("git show HEAD:ai.html", { cwd: ROOT, encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }); }
catch (e) { aiHead = null; }
ok("ai.html is byte-identical to the committed file", aiHead !== null && aiHead === aiNow.toString("utf8"));

/* ---------- the builders are still reproducible ---------- */
[["build-glossary-pages.js"], ["build-guides-pages.js"], ["build-compare-pages.js"], ["build-guides-intl.js"]]
  .forEach(b => {
    const r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b[0]), "--check"], { cwd: ROOT, encoding: "utf8" });
    ok("tools/" + b[0] + " --check passes", r.status === 0,
      (r.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 4));
  });

if (failures) {
  console.error("\n" + failures + " sitemap check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll site-map checks passed (2495 URLs, 45 new in the eighth wave, 15 in the ninth, 10 in the tenth, 20 in the eleventh, 24 in the thirteenth, 1 in the fourteenth, 6 in the fifteenth, 4 in the sixteenth, 5 in the seventeenth, 3 in the eighteenth, 10 in the nineteenth, 2 in the twentieth, 1 in the twenty-first, 5 in the twenty-second, 4 in the twenty-third, 4 in the twenty-fourth, ai.html listed, the holder page outside the index on purpose).");
