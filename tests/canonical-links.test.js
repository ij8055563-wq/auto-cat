#!/usr/bin/env node
/* =====================================================================
   Every link this site writes is the canonical address — the gate.

   The 2026-12-18 audit (drafts/internal-308-audit-1218.md) counted 154,595
   internal hrefs that ended in .html on 1,014 of 1,023 pages, and measured
   84 of 84 samples answering with a 308 whose Location was the same path
   without the extension. The sitemap has never carried the extension: 1,019
   <loc> entries, 0 of them .html. So the site linked itself in one form and
   asked search engines to index another, and every click paid a redirect.

   That audit was read-only and left the tree alone. This file is what keeps
   the fix from drifting back:

     1. No page prints a same-site .html href. The two exceptions are stated
        below and re-checked — the glossary's #rug-checklist deep links need
        the one address that carries that id.
     2. No page's JSON-LD "url" or "item" names a .html address: that is the
        address a search engine reads as the page's own.
     3. Every internal link still resolves — the same-page gain must not cost
        a click that goes nowhere.
     4. sitemap.xml still carries no .html address.
     5. The builders still reproduce the tree: tools/normalize-canonical-links.js
        --check exits 0, so a template that starts printing href="/qa/x.html"
        again fails here instead of shipping 150,000 redirects.

   Run:  node tests/canonical-links.test.js
         node --test tests/*.test.js        (the whole suite)
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
let failures = 0;

function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 300)));
}

/* ---------- the tree ---------- */

const SKIP_DIRS = new Set(["node_modules", ".git", ".github", "tests", "tools", "assets", "mcp", "cli", "action"]);

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(full, out);
    } else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const rel = full => path.relative(ROOT, full).split(path.sep).join("/");
const pages = walk(ROOT, []).sort();

/* Every file the repository serves, for the resolution check. */
const served = new Set();
(function walkServed(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkServed(full);
    else served.add(rel(full));
  }
})(ROOT);

function resolveSitePath(urlPath) {
  let p = urlPath;
  try { p = decodeURIComponent(p); } catch (e) { /* keep it as written */ }
  if (p === "") p = "/";
  const bare = p.replace(/^\/+/, "");
  const candidates = [];
  if (bare === "") candidates.push("index.html");
  else if (p.endsWith("/")) candidates.push(bare + "index.html");
  else {
    candidates.push(bare);
    if (!/\.[A-Za-z0-9]+$/.test(bare)) candidates.push(bare + ".html", bare + "/index.html");
  }
  for (const candidate of candidates) if (served.has(candidate)) return candidate;
  return null;
}

/* ---------- 1. no same-site .html href ---------- */

/* The one exception, twice: two glossary pages send the reader to
   guides.html#rug-checklist, and that id lives on guides.html alone. The old
   library stays served as a 200 alias (canonical /guides/) because this
   upload path has been measured ignoring _redirects, so deleting the file
   would 404 the links that still arrive from search results; the two deep
   links keep the address that carries the anchor. tests/guides-308.test.js
   pins the pair. */
const ANCHOR_LINK = "guides.html#rug-checklist";
const HREF = /\bhref\s*=\s*"([^"]*)"/gi;

let internalHtml = 0;
const strays = [];
const anchors = [];
pages.forEach(function (full) {
  const html = fs.readFileSync(full, "utf8");
  HREF.lastIndex = 0;
  let m;
  while ((m = HREF.exec(html))) {
    const href = m[1].trim();
    if (!/\.html(\?|#|$)/i.test(href)) continue;
    if (href.indexOf(ANCHOR_LINK) !== -1) { anchors.push(rel(full)); continue; }
    if (/^https?:\/\//i.test(href) && href.indexOf("autocatsol.com") === -1) continue;  /* another host */
    if (href.startsWith("//")) continue;
    internalHtml++;
    if (strays.length < 8) strays.push(rel(full) + "  " + href);
  }
});
ok("no page prints a same-site .html href (" + pages.length + " pages read)", internalHtml === 0, strays);
ok("the two #rug-checklist deep links are the only .html addresses left", anchors.length === 2, anchors);
ok("the anchor those deep links need is still on guides.html",
  fs.readFileSync(path.join(ROOT, "guides.html"), "utf8").indexOf('id="rug-checklist"') !== -1);

/* ---------- 2. structured data names the canonical address ---------- */

let jsonHtml = 0;
const jsonStrays = [];
pages.forEach(function (full) {
  const html = fs.readFileSync(full, "utf8");
  const re = /"(?:url|item)"\s*:\s*"([^"]*)"/g;
  let m;
  while ((m = re.exec(html))) {
    const value = m[1];
    if (!/\.html($|\?|#)/i.test(value)) continue;
    if (value.indexOf("autocatsol.com") === -1 && /^https?:\/\//i.test(value)) continue;
    jsonHtml++;
    if (jsonStrays.length < 8) jsonStrays.push(rel(full) + "  " + value);
  }
});
ok("no JSON-LD url or item names a .html address", jsonHtml === 0, jsonStrays);

/* ---------- 3. every internal link resolves ---------- */

let dead = 0;
const deadSamples = [];
pages.forEach(function (full) {
  const html = fs.readFileSync(full, "utf8");
  const baseDir = "/" + (rel(full).includes("/") ? rel(full).slice(0, rel(full).lastIndexOf("/") + 1) : "");
  HREF.lastIndex = 0;
  let m;
  while ((m = HREF.exec(html))) {
    const href = m[1].trim();
    if (!href || /^(#|mailto:|tel:|javascript:|data:)/i.test(href)) continue;
    /* an href built by concatenation in an inline script is not a link yet;
       internal-link-audit.test.js reads scripts out of the document too. */
    if (/['"`+{}]/.test(href)) continue;
    if (/^https?:\/\//i.test(href)) {
      let u;
      try { u = new URL(href); } catch (e) { dead++; continue; }
      /* another host — a share intent carries our text, not our address */
      if (u.hostname.replace(/^www\./, "") !== "autocatsol.com") continue;
      if (!resolveSitePath(u.pathname)) { dead++; if (deadSamples.length < 6) deadSamples.push(rel(full) + "  " + href); }
      continue;
    }
    if (href.startsWith("//")) continue;
    const clean = href.split("#")[0].split("?")[0];
    if (clean === "") continue;
    let resolved;
    try { resolved = new URL(clean, "https://x" + baseDir).pathname; } catch (e) { dead++; continue; }
    if (!resolveSitePath(resolved)) { dead++; if (deadSamples.length < 6) deadSamples.push(rel(full) + "  " + href); }
  }
});
ok("every internal link resolves to a file this repository serves", dead === 0, deadSamples);

/* ---------- 4. the sitemap is written the same way ---------- */

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = (sitemap.match(/<loc>([^<]+)<\/loc>/g) || []).map(l => l.replace(/<\/?loc>/g, ""));
ok("sitemap.xml carries no .html address", locs.every(l => !/\.html$/i.test(l)),
  locs.filter(l => /\.html$/i.test(l)).slice(0, 5));
ok("sitemap.xml still holds more than a thousand URLs", locs.length >= 1000, locs.length);

/* ---------- 5. a rebuild cannot drift back ---------- */

const check = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "normalize-canonical-links.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/normalize-canonical-links.js --check passes (a rebuild reproduces this tree)", check.status === 0,
  ((check.stdout || "") + (check.stderr || "")).split("\n").filter(l => /FAIL|changed/.test(l)).slice(0, 4));

/* ---------- report ---------- */

console.log("");
if (failures) {
  console.error(failures + " canonical-link check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("All canonical-link checks passed (" + pages.length + " pages, " + locs.length + " sitemap URLs).");
