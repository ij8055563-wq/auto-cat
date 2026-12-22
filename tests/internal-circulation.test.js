#!/usr/bin/env node
/* =====================================================================
   The internal circulation check — every read leads to two or three
   more.

   What this test pins:

     1. Every page the builders write into a content family (the 20
        English guides and their hub, the 38 localized guides, the 60
        glossary terms and hub, the 50 error pages and hub, the 31
        comparisons and hub, the 15 Q&A answers and hub, the 6 cheat
        sheets and hub, the 289 token scans and hub) carries one
        `ft-more` line in its footer, and that line links the eight
        doors: the Q&A shelf, the cheat sheets, the dev-tools hub, the
        thirty-one free browser tools under /dev/, the beginner shelf
        under /easy/ (added 2026-12-10 with playbook 708/718/731), the
        CLI, the guides and the 289 token scans.

        All eight are index,follow pages. They replaced the five noindex
        doors the line used to open (the week 50 report, the Telegram bot,
        the MCP server, the GitHub Action and the holder tools), so the
        539-page row stops spending its links on pages Google cannot
        index — the finding of the 210 audit on 2026-12-10.
     2. The hand-written pages that share the same footer (about,
        guides.html, privacy, terms, contact, bookmarklet, the badge
        generator, the JSON formatter) carry it too.
     3. The localized guides print the line in their own language.
     4. The home page carries the same tool doors in its own footer row,
        so the terminal — the site's biggest door — is no longer a dead
        end for the newer free products (the guides and the scans keep
        their own rows there).
     5. Each destination page links the other five from its footer, so a
        reader who lands on the report or the bot can keep moving.
     6. The line is links only: no script, no image, no referral chip,
        no target="_blank", and it fits on one line.
     7. ai.html is still byte-identical to its commit, and sitemap.xml
        holds 2995 URLs — 2995 since the old /guides row was dropped on
        2026-12-17 (guides.html now canonicalizes to /guides/); this work
        adds links, not pages.
     8. Every builder behind the families still reproduces its pages
        with `--check`, so the line cannot silently drift back out.

   Run:  node tests/internal-circulation.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const { TARGETS, LABELS } = require("../tools/footer-more.js");
/* re-pinned 2026-12-18: ai.html's three bot doors now carry ?start=web_scan,
   so a site door no longer arrives at the bot as a bare /start (the `direct`
   bucket the funnel compares every campaign against). Text of the page and
   every other link are unchanged; an intentional edit, not drift. */
/* re-pinned 2026-12-18 (1218r): ai.html now carries a FAQPage JSON-LD block for the six visible questions and the footer column headings are h3 (was h4 after h2) — an intentional edit, not drift. */
const AI_HASH = "9f310020b386e5b07ebeab97e89cd727eb4ecdc524f3b8414e058d83fd6d928a"
/* re-pinned 2026-12-18: every internal link ai.html prints is now the canonical, extension-free address (2026-12-18 audit: 154,595 .html hrefs became 0), so the file's bytes and its digest changed — an intentional edit, not drift */; /* re-pinned 2026-12-12 (stale counts on the free-shelf strip and the footer): the shelf said 31 /dev/ tools and 100 developer Q&A, and both /qa/ links said 100 — now 32 and 130, an intentional edit, not drift; re-pinned 2026-12-14: /ai.html's title, description, share cards and lede now name the 176-tool site instead of 61 research tools (the page's own 61 cards still read 61), and the terminal demo reports ToolRun after a run the visitor asked for — an intentional edit, not drift; re-pinned 2026-12-16: /ai.html's page-view counter and its hand-off listener moved from the end of the body into <head>, so a reader the ad sends to the landing is counted before the body is parsed — the counter was never reached on a one-second visit; an intentional edit, not drift; re-pinned 2026-12-16: /ai.html's <title> (73 → 55 chars) and meta description (163 → 153 chars) were shortened for the Google search snippet — an intentional edit, not drift; re-pinned 2026-12-17: /ai.html's rel=canonical and og:url now name the extension-free address (https://autocatsol.com/ai), because Cloudflare Pages answers /ai.html with a 308 to /ai, so the file's hash changed — an intentional edit, not drift */

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}
function read(f) { return fs.readFileSync(path.join(ROOT, f), "utf8"); }
function footerOf(html) {
  const i = html.indexOf('<footer class="lg-foot">');
  if (i === -1) return "";
  const j = html.indexOf("</footer>", i);
  return j === -1 ? "" : html.slice(i, j);
}
function moreLine(html) {
  const m = html.match(/<p class="ft-more">[\s\S]*?<\/p>/);
  return m ? m[0] : "";
}

/* ---------- 1. the seven doors ---------- */
ok("eight targets are declared", TARGETS.length === 8, TARGETS.length);
TARGETS.forEach(t => {
  ok("target file exists: " + t[0], fs.existsSync(path.join(ROOT, t[0].replace(/^\//, "").replace(/\/$/, "/index.html"))), t[0]);
});
ok("English labels cover all eight targets",
  TARGETS.every(t => typeof LABELS.en[t[1]] === "string" && LABELS.en[t[1]].length > 2));

/* ---------- 2. every generated family carries the line ---------- */
const LANGS = ["ko", "ja", "zh", "fr", "es", "de", "pt", "vi", "tr", "id", "hi"];
const FAMILIES = {
  guides: { dir: "guides", label: "en" },
  glossary: { dir: "glossary", label: "en" },
  errors: { dir: "errors", label: "en" },
  compare: { dir: "compare", label: "en" },
  scan: { dir: "scan", label: "en" }
};
const pages = [];
Object.keys(FAMILIES).forEach(k => {
  const dir = path.join(ROOT, FAMILIES[k].dir);
  fs.readdirSync(dir).filter(f => f.endsWith(".html")).forEach(f => {
    pages.push({ file: FAMILIES[k].dir + "/" + f, label: FAMILIES[k].label, family: k });
  });
});
LANGS.forEach(lang => {
  const dir = path.join(ROOT, lang, "guides");
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir).filter(f => f.endsWith(".html")).forEach(f => {
    pages.push({ file: lang + "/guides/" + f, label: lang, family: "intl" });
  });
});
ok("the families hold more than 450 pages", pages.length > 450, pages.length);
ok("all twelve languages are covered", LANGS.every(l => pages.some(p => p.label === l)),
  LANGS.filter(l => !pages.some(p => p.label === l)));

const missingLine = [], missingLink = [], englishOnIntl = [], outsideFooter = [];
pages.forEach(p => {
  const html = read(p.file);
  const foot = footerOf(html);
  const line = moreLine(html);
  if (!line) { missingLine.push(p.file); return; }
  if (foot.indexOf(line) === -1) outsideFooter.push(p.file);
  /* a door is the page it opens: the hubs dropped the .html extension on
     2026-12-17 (playbook "next ten" #6) while the shared footer row still
     prints /cli.html, and both land on the same page. */
  TARGETS.forEach(t => {
    if (line.indexOf('href="' + t[0] + '"') === -1 && line.indexOf('href="' + t[0].replace(/\.html$/, "") + '"') === -1)
      missingLink.push(p.file + " " + t[0]);
  });
  if (p.label !== "en" && line.indexOf(LABELS[p.label].lead) === -1) englishOnIntl.push(p.file);
});
ok("every page in the families has the ft-more line", missingLine.length === 0, missingLine.slice(0, 6));
ok("the line sits inside the footer", outsideFooter.length === 0, outsideFooter.slice(0, 6));
ok("the line links all eight doors on every page", missingLink.length === 0, missingLink.slice(0, 6));
ok("the localized guides print the line in their own language", englishOnIntl.length === 0, englishOnIntl.slice(0, 6));

/* nothing prints it twice */
const doubled = pages.filter(p => (read(p.file).match(/class="ft-more"/g) || []).length !== 1).map(p => p.file);
ok("exactly one line per page", doubled.length === 0, doubled.slice(0, 6));

/* ---------- 3. the hand-written pages that share the footer ---------- */
const HAND = ["about.html", "guides.html", "privacy.html", "terms.html", "contact.html",
  "bookmarklet.html", "badge/index.html", "dev/json-formatter.html"];
const handMissing = HAND.filter(f => {
  const html = read(f);
  const line = moreLine(html);
  return !line || footerOf(html).indexOf(line) === -1 ||
    TARGETS.some(t => line.indexOf('href="' + t[0] + '"') === -1);
});
ok("the hand-written footer pages carry the line", handMissing.length === 0, handMissing);

/* ---------- 4. the home page row ---------- */
const home = read("index.html");
const homeRow = (home.match(/<div class="foot-scans" aria-label="Free tools beyond the terminal">[\s\S]*?<\/div>/) || [""])[0];
ok("index.html has the free-tools footer row", homeRow.length > 0);
/* The row owns the five tool doors. /guides/ and /scan/ have their own
   footer rows on the terminal (the 21-guide row, the 289-scan row), so the
   row does not repeat them; both are still one hop from the home page. */
const ROW_DOORS = ["/qa/", "/cheatsheets/", "/dev-tools/", "/dev/", "/cli"];
ROW_DOORS.forEach(t => {
  const rel = t.replace(/^\/+/, "");
  ok("index.html row links " + rel, homeRow.indexOf('href="' + rel + '"') !== -1);
});
["guides/", "scan/"].forEach(rel => {
  ok("index.html reaches " + rel + " from another footer row", home.indexOf('href="' + rel + '"') !== -1);
});
ok("index.html loads no new script for the row", homeRow.indexOf("<script") === -1);

/* ---------- 5. the destinations link each other ---------- */
const DEST = ["bot.html", "cli.html", "mcp.html", "action.html", "holders/index.html",
  "reports/2026-w50.html", "reports/index.html"];
DEST.forEach(f => {
  const foot = footerOf(read(f));
  const gone = TARGETS.filter(t => foot.indexOf('href="' + t[0] + '"') === -1).map(t => t[0]);
  ok(f + " footer reaches the other doors", gone.length === 0, gone);
});

/* ---------- 6. the line is links only, and one line ---------- */
const sample = moreLine(read("guides/how-to-spot-solana-bundler.html"));
ok("the line is a single <p>", /^<p class="ft-more">[\s\S]*<\/p>$/.test(sample), sample.slice(0, 80));
ok("the line carries no script or image", !/<script|<img/i.test(sample));
ok("the line opens no new tab", sample.indexOf('target="_blank"') === -1);
ok("the line carries no referral link", !/t\.me\/|gmgn\.ai|okx\.com|bybit\.com/.test(sample));
ok("the line fits on one line", sample.length < 700, sample.length);
ok("legal.css styles the line", read("legal.css").indexOf("footer.lg-foot .ft-more{") !== -1);

/* ---------- 7. no page was added, ai.html untouched ---------- */
const sm = read("sitemap.xml");
ok("sitemap.xml still holds 2995 URLs", (sm.match(/<loc>/g) || []).length === 2995, (sm.match(/<loc>/g) || []).length);
ok("ai.html is byte-identical to its commit",
  crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "ai.html"))).digest("hex") === AI_HASH);

/* ---------- 8. the builders still reproduce ---------- */
["build-guides-pages.js", "build-guides-intl.js", "build-glossary-pages.js", "build-errors-pages.js",
  "build-compare-pages.js", "build-scan-pages.js", "build-badge-page.js", "build-bookmarklet-page.js"].forEach(b => {
  const r = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", b), "--check"], { cwd: ROOT, encoding: "utf8" });
  const bad = (r.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 3);
  ok("tools/" + b + " --check passes", r.status === 0, bad);
});

/* ---------- 9. the one-line brand footer (2026-12-18, playbook #12) ---------- */
/* Every footered page carries one plain-text line right under the copyright:
   "100% Free Forever · Powered by $AUTOCAT" on the ordinary pages, and the
   same line with the plain brand name (no "$AUTOCAT" ticker) on the 218
   no-ticker pages — dev/, dev-tools/, qa/, cheatsheets/ and hi/dev/, which a
   plain JavaScript newsletter editor or an AdSense reviewer reads without a
   coin ticker (dev-header-nocrypto.test.js, qa-pages.test.js,
   cheatsheets-pages.test.js). ai.html (the Meta landing) and embed.html (the
   widget, no footer) carry none. */
const BRAND_TICKER = "100% Free Forever · Powered by $AUTOCAT";
const BRAND_PLAIN = "100% Free Forever · Powered by AutoCat";
const ALL_HTML = [];
(function walkAll(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    if (e.name === ".git" || e.name === "node_modules" || e.name === "tests" || e.name === "tools") return;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkAll(full);
    else if (e.name.endsWith(".html")) ALL_HTML.push(path.relative(ROOT, full).split(path.sep).join("/"));
  });
})(ROOT);
const noTicker = f => f.startsWith("dev/") || f.startsWith("dev-tools/") || f.startsWith("qa/") ||
  f.startsWith("cheatsheets/") || f.startsWith("hi/dev/");
const brandMissing = [], brandWrong = [], brandLinked = [];
let brandPlainCount = 0, brandTickerCount = 0;
/* 2026-12-20: the StartUp Ranking ownership verification token carries no
   footer, like 404.html — it is not a footered page. */
ALL_HTML.filter(f => f !== "ai.html" && f !== "embed.html" && f !== "startupranking1372381722193010.html").forEach(f => {
  const html = read(f);
  const m = html.match(/<p class="ft-brand">[^<]*<\/p>/g) || [];
  if (m.length !== 1) { brandMissing.push(f + ":" + m.length); return; }
  if (/<a\b|<script|<img|target=/.test(m[0])) brandLinked.push(f);
  const want = noTicker(f) ? BRAND_PLAIN : BRAND_TICKER;
  if (m[0] !== '<p class="ft-brand">' + want + '</p>') brandWrong.push(f);
  if (want === BRAND_PLAIN) brandPlainCount++; else brandTickerCount++;
});
ok("every footered page carries the brand line exactly once", brandMissing.length === 0, brandMissing.slice(0, 6));
ok("the brand line is plain text, no link or script", brandLinked.length === 0, brandLinked.slice(0, 6));
ok("the no-ticker families take the plain brand text", brandWrong.length === 0, brandWrong.slice(0, 6));
ok("2188 no-ticker pages carry the plain brand", brandPlainCount === 2188, brandPlainCount);
ok("809 pages carry the ticker brand", brandTickerCount === 809, brandTickerCount);
ok("ai.html and embed.html carry no brand line",
  read("ai.html").indexOf('class="ft-brand"') === -1 && read("embed.html").indexOf('class="ft-brand"') === -1);
ok("legal.css styles the brand line", read("legal.css").indexOf("footer.lg-foot .ft-brand{") !== -1);

console.log(failures === 0
  ? "\nAll internal-circulation checks passed (" + pages.length + " family pages + " + HAND.length + " hand-written)."
  : "\n" + failures + " check(s) failed.");
process.exit(failures === 0 ? 0 : 1);
