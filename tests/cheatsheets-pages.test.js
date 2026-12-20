#!/usr/bin/env node
/* =====================================================================
   /cheatsheets/ — fifty-one developer cheat sheets and their hub.

   What this cluster is for (playbook 1209 #116): a developer searching
   "cron expressions cheat sheet", "javascript regex cheat sheet" or "jwt
   claims" wants one page of tables and the traps, not a tutorial. Each
   sheet is that page — the shapes worth memorising, the lines that do not
   mean what they look like, and engine output read on 2026-12-10 — with a
   link into the free tool that does the work in the tab.

   This test holds down what makes those four safe to publish:

     1. Fifty-two files, and only fifty-two: the hub, the fifty-one
        sheets (TypeScript, Python, curl and Linux added 2026-12-10, beside
        the Git, Docker, SQL and Bash of the same day; jq, OpenSSH, Compose,
        journalctl, OpenSSL, tar/gzip, psql, chmod, sed and find added
        2026-12-12; awk, grep, sort/uniq/cut, git rebase and bisect, ssh
        tunnelling, ffmpeg, venv and pip, IPv4 subnets, npm and redis-cli
        added later the same day; ss, checksums, diff, file/iconv,
        tr/paste/join, df/du, nice, exit codes, /proc, dd and node — the
        eleven that took the shelf to fifty-one — added last), and
        cheatsheets.css.
     2. The head a search result and a link preview read: title, a
        description of the right length, self canonical, index,follow, an
        Open Graph card whose image exists in the repo, a Twitter card,
        the GA4 measurement exactly once with its deferred loader, and the
        AdSense site code once.
     3. The body holds up as a sheet: one h1, a three-line answer block, at
        least four section headings, a code block or a table, a FAQ with
        the questions printed on the page, and a disclaimer.
     4. The structured data matches the page: every JSON-LD block parses,
        the FAQPage asks exactly the questions the <summary> rows ask, and
        the BreadcrumbList ends at the page's own URL.
     5. The page is not a coin page: no "$AUTOCAT" ticker and no
        holder-count claim. Since 2026-12-11 it does carry the site's four
        referral desks (Trojan, GMGN, OKX, Bybit) as the standard card plus
        the footer chip row, and those four are the only outbound links it
        has — the sheet itself still sells nothing.
     6. Every internal link resolves to a file in this repository — the
        tool each sheet points at is really there.
     7. Sitemap and hub agree: 1095 URLs, the fifty-two /cheatsheets/ URLs once
        each carrying its own file's last commit date as lastmod since
        2026-12-17, the hub listing all fifty-one, and each
        sheet linking the hub and the other fifty.
     8. The builders are reproducible and the scan builder owns the rows:
        build-cheatsheets-pages.js --check passes, and build-scan-pages.js
        reads cheatsheets/ at build time and prints its block before the
        /qa/ and /dev/ blocks so /dev-tools/ stays last. llms.txt carries
        /qa/ and /cheatsheets/ and stays under its 24,576-byte cap.

   Run:  node tests/cheatsheets-pages.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { serves } = require("./helpers/site-files.js");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const { lastmodForLoc } = require("./helpers/lastmod.js");
const SHEETS = path.join(ROOT, "cheatsheets");
const SITE = "https://autocatsol.com";
const GA4 = "G-HHENTPNWC8";
const ADSENSE = "ca-pub-5516996710274122";
const TODAY = "2026-12-12";

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}

/* ---------- 0. the files ---------- */
const files = fs.readdirSync(SHEETS).sort();
const htmls = files.filter(f => f.endsWith(".html")).sort();
const SLUGS = [
  "awk-cheatsheet",
  "grep-cheatsheet",
  "sort-uniq-cut-cheatsheet",
  "git-rebase-bisect-cheatsheet",
  "ssh-tunneling-cheatsheet",
  "ffmpeg-cheatsheet",
  "python-pip-venv-cheatsheet",
  "ipv4-subnet-cidr-cheatsheet",
  "npm-cheatsheet",
  "redis-cli-cheatsheet",
  "jq-cheatsheet",
  "ssh-keys-config-cheatsheet",
  "docker-compose-cheatsheet",
  "systemd-journalctl-cheatsheet",
  "openssl-x509-cheatsheet",
  "tar-gzip-cheatsheet",
  "postgres-psql-cheatsheet",
  "chmod-permissions-cheatsheet",
  "sed-cheatsheet",
  "find-xargs-cheatsheet",
  "typescript-cheat-sheet",
  "python-cheat-sheet",
  "curl-cheat-sheet",
  "linux-cheat-sheet",
  "git-cheat-sheet",
  "docker-cheat-sheet",
  "sql-cheat-sheet",
  "bash-cheat-sheet",
  "cron-expressions-cheatsheet",
  "javascript-regex-cheatsheet",
  "jwt-claims-and-headers-cheatsheet",
  "base64-url-encoding-cheatsheet",
  "unix-timestamp-epoch-cheatsheet",
  "http-status-codes-cheatsheet",
  "semver-versioning-cheatsheet",
  "iso-8601-date-time-cheatsheet",
  "csv-escaping-rfc4180-cheatsheet",
  "shell-quoting-bash-cheatsheet",
  "http-headers-security-cheatsheet",
  "nginx-config-cheatsheet",
  "ss-sockets-cheatsheet",
  "checksums-sha256-cheatsheet",
  "diff-cmp-cheatsheet",
  "file-encoding-iconv-cheatsheet",
  "tr-paste-join-cheatsheet",
  "disk-usage-df-du-cheatsheet",
  "process-priority-nice-cheatsheet",
  "exit-codes-signals-cheatsheet",
  "proc-filesystem-cheatsheet",
  "dd-cheatsheet",
  "node-cli-cheatsheet"
];
ok("cheatsheets/ holds the hub and fifty-one sheets", htmls.length === 52, htmls);
ok("the fifty-one sheets are the ones the brief named",
  JSON.stringify(htmls.filter(f => f !== "index.html").map(f => f.replace(/\.html$/, "")).sort()) ===
  JSON.stringify(SLUGS.slice().sort()), htmls);
ok("cheatsheets/ holds one stylesheet and nothing else",
  JSON.stringify(files.filter(f => !f.endsWith(".html"))) === JSON.stringify(["cheatsheets.css"]), files);

/* each sheet points at the free tool the brief paired it with */
const TARGET = {
  "awk-cheatsheet": "/dev/csv-json-converter",
  "grep-cheatsheet": "/dev/regex-tester",
  "sort-uniq-cut-cheatsheet": "/dev/csv-json-converter",
  "git-rebase-bisect-cheatsheet": "/dev/diff-checker",
  "ssh-tunneling-cheatsheet": "/dev-tools/",
  "ffmpeg-cheatsheet": "/dev/image-compressor",
  "python-pip-venv-cheatsheet": "/dev-tools/",
  "ipv4-subnet-cidr-cheatsheet": "/dev-tools/",
  "npm-cheatsheet": "/dev/json-formatter",
  "redis-cli-cheatsheet": "/dev-tools/",
  "jq-cheatsheet": "/dev/json-formatter",
  "ssh-keys-config-cheatsheet": "/dev/base64-url",
  "docker-compose-cheatsheet": "/dev/diff-checker",
  "systemd-journalctl-cheatsheet": "/dev/timestamp-converter",
  "openssl-x509-cheatsheet": "/dev/timestamp-converter",
  "tar-gzip-cheatsheet": "/dev-tools/",
  "postgres-psql-cheatsheet": "/dev/sql-formatter",
  "chmod-permissions-cheatsheet": "/dev-tools/",
  "sed-cheatsheet": "/dev/regex-tester",
  "find-xargs-cheatsheet": "/dev-tools/",
  "typescript-cheat-sheet": "/dev/json-formatter",
  "python-cheat-sheet": "/dev/csv-json-converter",
  "curl-cheat-sheet": "/dev/json-formatter",
  "linux-cheat-sheet": "/dev/uuid-hash",
  "git-cheat-sheet": "/dev/diff-checker",
  "docker-cheat-sheet": "/dev/json-formatter",
  "sql-cheat-sheet": "/dev/sql-formatter",
  "bash-cheat-sheet": "/dev/regex-tester",
  "cron-expressions-cheatsheet": "/dev/cron-parser",
  "javascript-regex-cheatsheet": "/dev/regex-tester",
  "jwt-claims-and-headers-cheatsheet": "/dev/jwt-decoder",
  "base64-url-encoding-cheatsheet": "/dev/base64-url",
  "unix-timestamp-epoch-cheatsheet": "/dev/timestamp-converter",
  "http-status-codes-cheatsheet": "/dev/json-formatter",
  "semver-versioning-cheatsheet": "/dev/json-formatter",
  "iso-8601-date-time-cheatsheet": "/dev/timezone-converter",
  "csv-escaping-rfc4180-cheatsheet": "/dev/csv-json-converter",
  "shell-quoting-bash-cheatsheet": "/dev-tools/",
  "http-headers-security-cheatsheet": "/dev/jwt-decoder",
  "nginx-config-cheatsheet": "/dev/regex-tester",
  "ss-sockets-cheatsheet": "/cheatsheets/proc-filesystem-cheatsheet",
  "checksums-sha256-cheatsheet": "/dev/uuid-hash",
  "diff-cmp-cheatsheet": "/dev/diff-checker",
  "file-encoding-iconv-cheatsheet": "/cheatsheets/csv-escaping-rfc4180-cheatsheet",
  "tr-paste-join-cheatsheet": "/dev/csv-json-converter",
  "disk-usage-df-du-cheatsheet": "/cheatsheets/proc-filesystem-cheatsheet",
  "process-priority-nice-cheatsheet": "/cheatsheets/proc-filesystem-cheatsheet",
  "exit-codes-signals-cheatsheet": "/cheatsheets/bash-cheat-sheet",
  "proc-filesystem-cheatsheet": "/cheatsheets/ss-sockets-cheatsheet",
  "dd-cheatsheet": "/cheatsheets/disk-usage-df-du-cheatsheet",
  "node-cli-cheatsheet": "/dev-tools/"
};

function readHtml(rel) { return fs.readFileSync(path.join(SHEETS, rel), "utf8"); }
function headOf(html) { return html.slice(0, html.indexOf("</head>")); }
function metaProp(head, key) {
  const m = head.match(new RegExp('<meta\\s+property="' + key + '"\\s+content="([^"]*)"'));
  return m ? m[1] : "";
}
function metaName(head, key) {
  const m = head.match(new RegExp('<meta\\s+name="' + key + '"\\s+content="([^"]*)"'));
  return m ? m[1] : "";
}

const titles = [];

SLUGS.forEach(slug => {
  const rel = slug + ".html";              /* the file on disk keeps its name */
  const html = readHtml(rel);
  const head = headOf(html);
  const url = SITE + "/cheatsheets/" + slug;  /* the address is canonical */

  /* ---------- 1. the head ---------- */
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  titles.push(title);
  ok(slug + ": title is set and fits a result", title.length > 25 && title.length <= 75, title.length);
  ok(slug + ": description is 90-200 characters",
    metaName(head, "description").length >= 90 && metaName(head, "description").length <= 200,
    metaName(head, "description").length);
  ok(slug + ": the page is self-canonical",
    head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(slug + ": the page allows indexing",
    head.indexOf('<meta name="robots" content="index,follow,max-image-preview:large">') !== -1);
  ok(slug + ": og:url is the page itself", metaProp(head, "og:url") === url.replace(/\.html$/, ""), metaProp(head, "og:url"));
  ok(slug + ": og:image is absolute and exists in the repo",
    metaProp(head, "og:image") === SITE + "/og/autocat-og.png" &&
    fs.existsSync(path.join(ROOT, "og", "autocat-og.png")), metaProp(head, "og:image"));
  ok(slug + ": og:title and og:description are set",
    metaProp(head, "og:title").length > 10 && metaProp(head, "og:description").length > 80);
  ok(slug + ": the twitter card is a large image",
    metaName(head, "twitter:card") === "summary_large_image" &&
    metaName(head, "twitter:image") === metaProp(head, "og:image"));
  ok(slug + ": GA4 appears exactly once and is configured once",
    (head.split(GA4).length - 1) >= 2 && (html.split("gtag('config', '" + GA4 + "')").length - 1) === 1,
    html.split("gtag('config', '" + GA4 + "')").length - 1);
  ok(slug + ": the GA4 loader is deferred rather than blocking the first paint",
    head.indexOf("setTimeout(loadTag, 1200)") !== -1 && head.indexOf('document.createElement("script")') !== -1);
  ok(slug + ": the AdSense site code is on the page once",
    (html.split(ADSENSE).length - 1) === 1, html.split(ADSENSE).length - 1);
  ok(slug + ": the stylesheet is local",
    head.indexOf('href="cheatsheets.css"') !== -1 && head.indexOf("../legal.css") !== -1);
  ok(slug + ": no third-party font or image", !/fonts\.googleapis|fonts\.gstatic|<img/i.test(html));

  /* ---------- 2. the sheet itself ---------- */
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  ok(slug + ": exactly one h1", h1s === 1, h1s);
  const answer = (html.match(/<section class="answer"[\s\S]*?<\/section>/) || [""])[0];
  ok(slug + ": the three-line answer sits on the page", answer.length > 200);
  ok(slug + ": the answer is three lines", (answer.match(/<li>/g) || []).length === 3,
    (answer.match(/<li>/g) || []).length);
  ok(slug + ": every short line is a finished sentence",
    answer.split("<li>").slice(1).every(l => /\.\s*<\/li>/.test(l)));
  const h2s = (html.match(/<h2[ >]/g) || []).length;
  ok(slug + ": the page has at least four sections", h2s >= 4, h2s);
  ok(slug + ": the page carries evidence, not just prose",
    html.indexOf("<pre><code>") !== -1 && html.indexOf("<table>") !== -1);
  ok(slug + ": a disclaimer is printed", /class="disclaimer-box"/.test(html));
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  ok(slug + ": the page is long enough to be a sheet", words > 450, words);
  ok(slug + ": backticks from the data file never reach the page", html.indexOf("`") === -1);
  ok(slug + ": the table markup is wrapped so it can scroll", html.indexOf('<div class="tbl">') !== -1);

  /* ---------- 3. the structured data matches the page ---------- */
  const blocks = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
  ok(slug + ": one JSON-LD block", blocks.length === 1, blocks.length);
  let graph = null;
  try { graph = JSON.parse(blocks[0]); } catch (e) { graph = null; }
  ok(slug + ": the JSON-LD block parses", graph !== null);
  const nodes = graph && graph["@graph"] ? graph["@graph"] : [];
  const faq = nodes.find(n => n["@type"] === "FAQPage");
  const crumbs = nodes.find(n => n["@type"] === "BreadcrumbList");
  const web = nodes.find(n => n["@type"] === "WebPage");
  ok(slug + ": a FAQPage is in the graph", !!faq);
  ok(slug + ": a BreadcrumbList is in the graph", !!crumbs);
  ok(slug + ": a WebPage names the sheet",
    !!web && web.name === (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]);
  ok(slug + ": the page is dated " + TODAY, !!web && web.dateModified === TODAY, web && web.dateModified);

  const summaries = Array.from(html.matchAll(/<summary>([\s\S]*?)<\/summary>/g)).map(m => m[1]);
  const questions = faq ? faq.mainEntity.map(q => q.name) : [];
  ok(slug + ": the FAQPage asks at least three questions", questions.length >= 3, questions.length);
  ok(slug + ": the FAQPage asks exactly the questions printed on the page",
    JSON.stringify(questions) === JSON.stringify(summaries), { questions, summaries });
  ok(slug + ": every answer in the graph has text",
    faq ? faq.mainEntity.every(q => q.acceptedAnswer && q.acceptedAnswer.text.length > 60) : false);

  ok(slug + ": the breadcrumb ends at this page",
    !!crumbs && crumbs.itemListElement[crumbs.itemListElement.length - 1].item === url,
    crumbs && crumbs.itemListElement.map(i => i.item));
  ok(slug + ": the breadcrumb has three steps through /cheatsheets/",
    !!crumbs && crumbs.itemListElement.length === 3 &&
    crumbs.itemListElement[1].item === SITE + "/cheatsheets/");

  /* ---------- 4. not a coin page ---------- */
  ok(slug + ": no $AUTOCAT ticker", html.indexOf("$AUTOCAT") === -1);
  ok(slug + ": no holder-count claim", !/\b\d[\d,]*\s+(?:real\s+|actual\s+)?holders\b/i.test(html),
    (html.match(/\b\d[\d,]*\s+(?:real\s+|actual\s+)?holders\b/i) || [])[0]);
  /* the four desks joined this shelf on 2026-12-11 (owner's call after the
     placement audit): the sheet was referral-free on purpose when it shipped,
     and the block that lands here is not a second variant — the same four
     hrefs in the same order, the card and the footer chips, the "Referral"
     tag and the commission sentence the other 578 pages print. */
  const DESKS = [
    "https://t.me/solana_trojanbot?start=r-00junjne4u5",
    "https://gmgn.ai/?ref=jE7Ondch",
    "https://web3.okx.com/join/AUTOCAT",
    "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link"
  ];
  const card = (html.match(/<section class="fasttrade"[\s\S]*?<\/section>/) || [""])[0];
  const footRow = (html.match(/<div class="ft-foot"[\s\S]*?<\/div>/) || [""])[0];
  const cardAt = DESKS.map(h => card.indexOf('href="' + h + '"'));
  ok(slug + ": the four desks are in the card, Trojan to Bybit",
    cardAt.every(at => at !== -1) && cardAt.every((at, i) => i === 0 || cardAt[i - 1] < at), cardAt);
  ok(slug + ": the card holds four buttons and the footer four chips",
    (card.match(/class="ft-btn /g) || []).length === 4 &&
    (footRow.match(/class="ft-chip /g) || []).length === 4);
  ok(slug + ": every desk link is sponsored and opens a new tab",
    (html.match(/<a class="ft-(?:btn|chip)[^"]*"[^>]*>/g) || []).length === 8 &&
    (html.match(/<a class="ft-(?:btn|chip)[^"]*"[^>]*>/g) || [])
      .every(a => a.indexOf('rel="sponsored noopener noreferrer"') !== -1 && a.indexOf('target="_blank"') !== -1));
  ok(slug + ": the page prints the Referral tag and the commission",
    html.indexOf('<span class="ft-tag">Referral</span>') !== -1 &&
    html.indexOf("Referral links \u00b7 AutoCat earns a commission if you sign up; your fee is unchanged.") !== -1);
  const external = Array.from(html.matchAll(/<a\s[^>]*href="(https?:[^"]+)"/g)).map(m => m[1])
    .filter(h => h.indexOf(SITE + "/") !== 0);
  /* 2026-12-17: every page in the tree now carries the public news channel
     (https://t.me/autocat_sol_news) as the last item of its footer nav — see
     tools/footer-news.js. It is one link, in the footer, and it is not a
     referral: the four desks stay the only sponsored outbound links, which is
     what the check below still pins. */
  const NEWS_URL = "https://t.me/autocat_sol_news";
  ok(slug + ": the news channel is the one extra footer link",
    external.filter(h => h === NEWS_URL).length === 1, external.filter(h => h === NEWS_URL).length);
  /* 2026-12-18 (1218r): the 51 sheets now carry the .tgb bot door before the
     referral card, reusing the hub's web_cs_hub worker tag and the shared
     group link. The desks stay the only sponsored links. */
  const BOT_URL = "https://t.me/autocat_sol_ai_bot?start=web_cs_hub";
  const BOT_GROUP = "https://t.me/autocat_sol_ai_bot?startgroup=true";
  const botLinks = external.filter(h => h.indexOf("https://t.me/autocat_sol_ai_bot?") === 0);
  ok(slug + ": the only outbound links are the four desks, the news channel and the bot door",
    external.every(h => DESKS.indexOf(h) !== -1 || h === NEWS_URL || h === BOT_URL || h === BOT_GROUP), external);
  ok(slug + ": the bot door carries the hub tag and a group link, once each",
    botLinks.length === 2 && botLinks.filter(h => h === BOT_URL).length === 1 &&
    botLinks.filter(h => h === BOT_GROUP).length === 1, botLinks);
  const tgbAt = html.indexOf('class="tgb"');
  ok(slug + ": the bot block prints once before the referral card",
    tgbAt !== -1 && (html.match(/class="tgb"/g) || []).length === 1 && tgbAt < html.indexOf('class="fasttrade"'),
    [tgbAt, html.indexOf('class="fasttrade"')]);
  ok(slug + ": the channel link is not sold as a desk",
    (html.match(/<a class="ft-(?:btn|chip)[^"]*"[^>]*href="https:\/\/t\.me\/autocat_sol_news"/g) || []).length === 0);

  /* ---------- 5. the links resolve ---------- */
  const hrefs = Array.from(html.matchAll(/href="(\/[^"#?]*)"/g)).map(m => m[1]);
  /* 2026-12-18: a page links the canonical address (/dev/json-formatter, not
     .../json-formatter.html), so the check resolves the way the host does. */
  const dead = hrefs.filter(h => !serves(h));
  ok(slug + ": every internal link resolves to a file", dead.length === 0, dead.slice(0, 6));
  ok(slug + ": the sheet links the tool the brief paired it with (" + TARGET[slug] + ")",
    html.indexOf('href="' + TARGET[slug] + '"') !== -1);

  /* ---------- 6. circulation ---------- */
  ok(slug + ": the page links the hub", html.indexOf('href="/cheatsheets/"') !== -1);
  const sisters = SLUGS.filter(s => s !== slug)
    .filter(s => html.indexOf('href="/cheatsheets/' + s + '"') !== -1);
  ok(slug + ": the page links the other fifty sheets", sisters.length === 50, sisters);
  ok(slug + ": the footer reaches About, Contact, Privacy and Terms",
    ["/about", "/contact", "/privacy", "/terms"].every(h => html.indexOf('href="' + h + '"') !== -1));
  ok(slug + ": the footer carries the ft-more line", /<p class="ft-more">/.test(html));
});

ok("no two sheets share a title", new Set(titles).size === titles.length, titles);

/* ---------- 7. the hub ---------- */
const hub = readHtml("index.html");
const hubHead = headOf(hub);
ok("the hub is self-canonical", hubHead.indexOf('<link rel="canonical" href="' + SITE + "/cheatsheets/\">") !== -1);
ok("the hub allows indexing", hubHead.indexOf('name="robots" content="index,follow') !== -1);
ok("the hub names the subjects it covers in its head",
  ["TypeScript", "Python", "curl", "Linux", "Git", "Docker", "SQL", "Bash", "Cron", "Regex", "JWT", "Base64", "HTTP", "SemVer", "CSV",
    "jq", "OpenSSH", "Compose", "journalctl", "OpenSSL", "tar", "psql", "chmod", "sed", "find",
    "awk", "grep", "sort", "rebase", "tunnelling", "ffmpeg", "pip", "subnets", "npm", "redis-cli"]
    .every(w => hubHead.indexOf(w) !== -1));
/* the cards link the canonical URL (2026-12-17, playbook "next ten" #6) */
const hubCards = Array.from(hub.matchAll(/<a class="qa-card" href="\/cheatsheets\/([a-z0-9-]+)"/g)).map(m => m[1]);
ok("the hub carries one card per sheet", hubCards.length === 51, hubCards);
ok("the hub's h1 names the fifty-one subjects", ["typescript","python","curl","linux","git","docker","sql","bash","cron","regex","JWT","Base64","time","HTTP","SemVer","CSV","shell","jq","OpenSSH","Compose","journalctl","OpenSSL","tar","psql","chmod","sed","find","awk","grep","sort","rebase","tunnelling","ffmpeg","pip","subnets","npm","redis-cli","ss","checksums","diff","encodings","tr and paste","df and du","nice","exit codes","/proc","dd","node"].every(w => hub.indexOf(w) !== -1));
ok("the hub's cards are the fifty-one sheets",
  JSON.stringify(hubCards.slice().sort()) === JSON.stringify(SLUGS.slice().sort()), hubCards);
const cardDescs = Array.from(hub.matchAll(/<span class="desc">([\s\S]*?)<\/span>/g)).map(m => m[1]);
ok("every hub card carries one plain sentence",
  cardDescs.length === 51 && cardDescs.every(d => d.length > 60 && !/[<>`]/.test(d)), cardDescs);
const hubBlocks = Array.from(hub.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
let hubGraph = null;
try { hubGraph = JSON.parse(hubBlocks[0]); } catch (e) { hubGraph = null; }
ok("the hub's JSON-LD parses", hubGraph !== null);
const hubNodes = hubGraph && hubGraph["@graph"] ? hubGraph["@graph"] : [];
const list = hubNodes.find(n => n["@type"] === "ItemList");
ok("the hub's ItemList counts fifty-one", !!list && list.numberOfItems === 51, list && list.numberOfItems);
ok("the hub's ItemList lists the same URLs",
  !!list && JSON.stringify(list.itemListElement.map(i => i.url).sort()) ===
  JSON.stringify(SLUGS.map(s => SITE + "/cheatsheets/" + s).sort()),
  list && list.itemListElement.map(i => i.url));
ok("the hub is described as a CollectionPage", hubNodes.some(n => n["@type"] === "CollectionPage"));
/* the hub carries the same block as its thirty sheets (2026-12-11) */
const hubDesks = ["t.me/solana_trojanbot?start=r-00junjne4u5", "gmgn.ai/?ref=jE7Ondch",
  "web3.okx.com/join/AUTOCAT", "bybit.com/invite?ref=1ZV7NQ"];
ok("the hub carries the four referral desks",
  hubDesks.every(h => hub.indexOf(h) !== -1));
ok("the hub marks every desk link sponsored",
  (hub.match(/<a class="ft-(?:btn|chip)[^"]*"[^>]*>/g) || []).length >= 8 &&
  (hub.match(/<a class="ft-(?:btn|chip)[^"]*"[^>]*>/g) || [])
    .every(a => a.indexOf('rel="sponsored noopener noreferrer"') !== -1));

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
ok("sitemap.xml holds 1095 URLs", locs.length === 1095, locs.length);
const sheetUrls = locs.filter(l => l.indexOf(SITE + "/cheatsheets/") === 0);
ok("the sitemap lists the fifty-two /cheatsheets/ URLs", sheetUrls.length === 52, sheetUrls);
ok("each /cheatsheets/ URL is listed once", new Set(sheetUrls).size === 52, sheetUrls.length - new Set(sheetUrls).size);
ok("the hub is listed as a directory URL", sheetUrls.indexOf(SITE + "/cheatsheets/") !== -1);
SLUGS.forEach(s => ok("sitemap lists /cheatsheets/" + s + ".html",
  sheetUrls.indexOf(SITE + "/cheatsheets/" + s) !== -1));
/* 2026-12-17: lastmod is the date of the row's own file's last commit
   (tests/helpers/lastmod.js), not the day the cluster was built, so the 52
   rows are checked one by one against the repository. */
const sheetRows = Array.from(sitemap.matchAll(/<loc>(https:\/\/autocatsol\.com\/cheatsheets\/[^<]*)<\/loc>\n    <lastmod>([^<]+)<\/lastmod>/g));
ok("every /cheatsheets/ row carries its own page's last commit date",
  sheetRows.length === 52 && sheetRows.every(m => m[2] === lastmodForLoc(m[1])),
  sheetRows.filter(m => m[2] !== lastmodForLoc(m[1])).slice(0, 4).map(m => [m[1], m[2], lastmodForLoc(m[1])]));

/* ---------- 8. the builders ---------- */
const build = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-cheatsheets-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-cheatsheets-pages.js --check passes", build.status === 0,
  (build.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 4));
ok("the cheatsheet builder writes nothing in --check mode", !/ would change/.test(build.stdout || ""),
  (build.stdout || "").split("\n").filter(l => /would change/.test(l)));

const scanBuilder = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder reads cheatsheets/ at build time",
  scanBuilder.indexOf('path.join(ROOT, "cheatsheets")') !== -1 && scanBuilder.indexOf("cheatsheetsBlock()") !== -1);
ok("the cheatsheet block is printed before the qa, dev and alternatives blocks, so /dev-tools/ stays last",
  scanBuilder.indexOf("${cheatsheetsBlock()}${qaBlock()}${devBlock()}${alternativesBlock()}${devToolsBlock()}") !== -1);
ok("the sitemap's last URL is still /dev-tools/",
  /<loc>https:\/\/autocatsol\.com\/dev-tools\/<\/loc>[\s\S]*<\/urlset>$/.test(sitemap.trim()));

/* the /dev-tools/ hub is the one indexed page that links the cheat sheets, so
   the cluster has an inbound link from a page and not only the sitemap */
const devTools = fs.readFileSync(path.join(ROOT, "dev-tools", "index.html"), "utf8");
ok("the developer-tools hub links /cheatsheets/", devTools.indexOf('href="/cheatsheets/"') !== -1);

/* llms.txt: the one-page brief an answer engine fetches */
const llms = fs.readFileSync(path.join(ROOT, "llms.txt"), "utf8");
ok("llms.txt stays under its 24,576-byte cap", Buffer.byteLength(llms, "utf8") < 24576, Buffer.byteLength(llms, "utf8"));
ok("llms.txt links /qa/", llms.indexOf("(https://autocatsol.com/qa/)") !== -1);
ok("llms.txt links /cheatsheets/", llms.indexOf("(https://autocatsol.com/cheatsheets/)") !== -1);

if (failures) {
  console.error("\n" + failures + " /cheatsheets/ check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll /cheatsheets/ checks passed (hub + 51 sheets, FAQPage matches the page, 52 sitemap URLs, llms.txt carries both clusters).");
