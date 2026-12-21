#!/usr/bin/env node
/* =====================================================================
   The link-and-meta audit check — the whole site, every edit, no browser.

   The 2026-12-11 audit scanned all 902 served pages of autocatsol.com
   from the file tree alone (GitHub Pages serves this repository as-is
   under .nojekyll, so the tree IS the deployment) and found 0 broken
   things: 145,396 anchors of which 139,213 are internal, 0 broken; 1,699
   #fragments, 0 missing; 5,188 asset references, 0 broken; 2495 sitemap
   URLs, all served. (The sitemap is 2495 URLs since 2026-12-17, when the old
   /guides row was dropped: guides.html is the research-library page, kept as a
   200 for its deep links, and its canonical now names the /guides/ hub — see
   the exceptions below.) That result is worth nothing tomorrow unless
   something keeps re-checking it, because every page family here is
   written by a builder and every builder is one edit away from emitting
   a link that goes nowhere. This file is that something: the audit's
   rules as a permanent gate, run in two or three seconds, no network, no
   dependencies.

   What it pins, across every served page in the tree:

     1. Internal links. Every <a href> that points at autocatsol.com —
        absolute, root-relative or relative — resolves to a file this
        repository serves, under GitHub Pages' own rules: "/foo/" ->
        foo/index.html, "/foo" -> foo.html or foo/index.html, a missing
        .html, "../", %-encoding, with ?query and #fragment removed.

     2. Fragments. Every "#id" — same-page or on another page — names an
        id the target page really carries.

     3. Canonical. Every page declares exactly one rel=canonical and it is
        the page's own URL, written without the .html extension since
        2026-12-17 (Cloudflare Pages answers /x.html with a 308 to /x), and
        a directory written with its trailing "/".
        Two pages carry no canonical and one names the hub it duplicates
        (see the exceptions below).

     4. Social images. Every page carries an og:image and it resolves to a
        real file; every twitter:image that is declared resolves too
        (declaring one is optional — X falls back to og:image — but a
        declared one must not be broken). og:url, where declared, equals
        the canonical.

     5. hreflang. Every hreflang link on every page points at a page this
        repository serves (2,154 links at audit time).

     6. Assets. Every <img src>, <script src> and <link href> a visitor's
        browser fetches (stylesheet, icon, apple-touch-icon, preload,
        manifest, alternate) resolves; an <img> whose src is a same-site
        file is an image file, not an HTML page behind an image tag.

     7. sitemap.xml. 2495 <loc> entries, no duplicates, every one served
        here, every one agreeing with its page's canonical and none of
        them noindex; and every indexable page on disk is listed.

   The exceptions, each deliberate, each stated here so the list cannot
   grow quietly — and each one re-checked below, so an entry that stops
   being true is reported too:

     - 404.html carries no canonical. It is the noindex,follow error page
       GitHub Pages serves for any missing URL; a canonical on an error
       page points a crawler at a URL that is not a document at all.
     - embed.html carries no canonical, and so differs from its own
       sitemap entry. It is the iframe widget other sites embed, and a
       self-canonical would make the widget compete with the page that
       embeds it; tests/embed-widget.test.js pins the absence, so adding
       one would break that test as well.
     - ai.html is listed in the sitemap since 2026-12-16. It was the one
       indexable page kept out before that: index,follow, its own
       canonical and 448 inbound links, but no row, so a crawler reached it
       only by following a link. The Product Hunt launch points at it, so
       it was listed with lastmod 2026-12-16 — and that is pinned here, so
       a later edit cannot quietly drop it again.
     - guides.html is the old research-library page at /guides (67,721 B),
       kept in the tree for the two glossary deep links that need its
       #rug-checklist anchor and the 13 test files that read it. Two guide
       hubs existed (guides.html and guides/index.html, both self-canonical
       and both in the sitemap) until 2026-12-17: now guides.html's
       rel=canonical and og:url name https://autocatsol.com/guides/, its
       sitemap row is gone, and only the /guides/ hub is listed. The location
       is pinned below so a rebuild cannot quietly revert it.
       The same day the address itself was settled in two moves. First the
       file left the deploy folder and _redirects sent /guides.html to the hub
       in one hop — which never fired on this upload path, so 376 links across
       326 pages went to a 404. Then, playbook "next ten" #2 and #3, the links
       themselves were repointed: every "Guides" and "Research library" anchor
       in the tree names /guides/ now, the file ships again so the old address
       answers 200 behind its canonical, and _redirects keeps the one-hop rule
       for whatever still arrives from a search result (tests/guides-308.test.js
       pins the rule; this audit pins that no page links the old address).

   Anywhere else, a new canonical problem, a new sitemap mismatch or a
   new broken link fails this file rather than shipping.

   Run:  node --test tests/internal-link-audit.test.js
         node --test tests/*.test.js          (the whole suite)
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { test } = require("node:test");
const assert = require("node:assert/strict");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
const HOST = "autocatsol.com";
const SITEMAP_SIZE = 2495;

/* Directories that hold HTML but publish no page: the test suite, the
   builders, the MCP server, the CLI, the GitHub Action and packed asset
   folders. Every file in the tree — these included — stays available as a
   link target, because Pages serves it all. */
const PAGE_SKIP_DIRS = new Set(["node_modules", ".git", ".github", "tests", "tools", "assets", "mcp", "cli", "action"]);
/* Files that hold HTML but publish no page: the StartUp Ranking ownership
   verification token added on 2026-12-20 (1219d) is one line of text, not a
   page — it has no canonical, no og:image and no sitemap row, like 404.html. */
const PAGE_SKIP_FILES = new Set(["startupranking1372381722193010.html"]);

/* Documented exceptions — see the header. Keyed by repository path. */
const NO_CANONICAL = new Set(["404.html", "embed.html"]);
const SITEMAP_CANONICAL_DIFFERS = new Set(["embed.html"]);
/* guides.html canonicalizes to the /guides/ hub since 2026-12-17 (the two
   guide hubs no longer compete), and its sitemap row was removed; it is not
   noindex, so it is exempt from "every indexable page is listed". */
const CANONICAL_NAMES = new Map([["guides.html", SITE + "/guides/"],
  /* 2026-12-18 (playbook #034): /search/ is a door to the search box, which
     lives on /easy/. Its canonical and og:url both name /easy/ so the two
     never compete, the way guides.html defers to the /guides/ hub above. */
  ["search/index.html", SITE + "/easy/"]]);
const SITEMAP_MAY_OMIT = new Set(["guides.html"]);

/* ---------- the tree ---------- */

function walkPages(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (PAGE_SKIP_DIRS.has(entry.name)) continue;
      walkPages(full, out);
    } else if (entry.name.endsWith(".html") && !PAGE_SKIP_FILES.has(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const rel = full => path.relative(ROOT, full).split(path.sep).join("/");

const pageFiles = walkPages(ROOT, []).sort();

/* every file the repository serves, for link and asset resolution */
const served = new Set();
(function walkServed(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkServed(full);
    else served.add(path.relative(ROOT, full).split(path.sep).join("/"));
  }
})(ROOT);

/* ---------- path -> served file ---------- */

function decode(value) {
  try { return decodeURIComponent(value); } catch { return value; }
}

const fileCache = new Map();
function resolvePath(urlPath) {
  const hit = fileCache.get(urlPath);
  if (hit !== undefined) return hit;
  const result = resolvePathUncached(urlPath);
  fileCache.set(urlPath, result);
  return result;
}
function resolvePathUncached(urlPath) {
  let p = decode(urlPath);
  if (p === "") p = "/";
  if (!p.startsWith("/")) p = "/" + p;
  const bare = p.replace(/^\/+/, "");
  if (bare === "") return served.has("index.html") ? "index.html" : null;
  const candidates = [];
  if (p.endsWith("/")) {
    candidates.push(bare + "index.html");
  } else {
    candidates.push(bare);
    if (!/\.[A-Za-z0-9]+$/.test(bare)) candidates.push(bare + ".html", bare + "/index.html");
    if (bare.endsWith(".html")) candidates.push(bare.replace(/\.html$/, "/index.html"));
  }
  for (const candidate of candidates) if (served.has(candidate)) return candidate;
  return null;
}

/* ---------- href classification ---------- */

const SKIP_SCHEME = /^(mailto:|tel:|javascript:|data:|#)/i;
const classCache = new Map();

/* { kind: "internal", path } for a same-site URL, "external" for another
   host, "skip" for a fragment-only or non-fetchable href, "bad" when the
   href cannot be parsed at all. */
function classify(href, fromRel) {
  /* 2026-12-21: an absolute or root-relative href resolves the same from every
     page, so it is cached by href alone (2,500 entries instead of 2.5 million
     page+href pairs). Relative hrefs still include the page. */
  const h = href == null ? "" : String(href).trim();
  const rootBased = h === "" || h.charAt(0) === "/" || h.charAt(0) === "#" || /^[a-zA-Z][a-zA-Z0-9+.\-]*:/.test(h);
  const key = rootBased ? "\u0000" + h : fromRel + "\u0000" + h;
  const hit = classCache.get(key);
  if (hit !== undefined) return hit;
  const result = classifyUncached(href, fromRel);
  classCache.set(key, result);
  return result;
}
function classifyUncached(href, fromRel) {
  if (href == null) return { kind: "empty" };
  const h = href.trim();
  if (h === "" || SKIP_SCHEME.test(h)) return { kind: "skip" };
  if (/^\/\//.test(h)) return { kind: "external" };
  if (/^https?:\/\//i.test(h)) {
    let u;
    try { u = new URL(h); } catch { return { kind: "bad" }; }
    if (u.hostname.replace(/^www\./, "") !== HOST) return { kind: "external" };
    return { kind: "internal", path: u.pathname };
  }
  const noFragment = h.split("#")[0].split("?")[0];
  if (noFragment === "") return { kind: "skip" };
  const baseDir = "/" + (fromRel.includes("/") ? fromRel.slice(0, fromRel.lastIndexOf("/") + 1) : "");
  let resolved;
  try { resolved = new URL(noFragment, "https://x" + baseDir).pathname; } catch { return { kind: "bad" }; }
  return { kind: "internal", path: resolved };
}

/* ---------- page parse ---------- */

/* Each document is read once as a token stream: a comment, a script element
   (its body must not be read as markup — inline JS builds href strings by
   concatenation), a style element, or a tag. A script's own opening tag is
   kept, so its src is still checked as an asset. */
const TOKEN = /<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<[a-zA-Z][^>]*>/gi;

/* Attribute readers, compiled once. Each runs only on a token whose raw text
   already contains the attribute name, which keeps this to a few thousand
   regex calls instead of one per tag. */
const ATTR = {
  href: /(?:^|[\s"'])href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i,
  src: /(?:^|[\s"'])src\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i,
  rel: /(?:^|[\s"'])rel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i,
  content: /(?:^|[\s"'])content\s*=\s*(?:"([^"]*)"|'([^']*)')/i,
  id: /(?:^|[\s"'])id\s*=\s*(?:"([^"]*)"|'([^']*)')/i
};
function attribute(text, name) {
  const m = ATTR[name].exec(text);
  if (!m) return undefined;
  return m[1] !== undefined ? m[1] : m[2] !== undefined ? m[2] : m[3];
}
function tagNameOf(token) {
  const stop = token.search(/[\s>/]/);
  return token.slice(1, stop === -1 ? token.length : stop).toLowerCase();
}

const CANONICAL = /<link\b[^>]*rel\s*=\s*["']?canonical["']?[^>]*>/gi;
const OG = /<meta\b[^>]*(?:property|name)\s*=\s*["'](og:image|og:url|twitter:image)["'][^>]*>/gi;
const HREFLANG = /<link\b[^>]*hreflang\s*=\s*["']([^"']+)["'][^>]*>/gi;
const ROBOTS = /<meta\b[^>]*name\s*=\s*["']robots["'][^>]*>/i;
const FETCHABLE_REL = /\b(stylesheet|icon|apple-touch-icon|preload|manifest|alternate)\b/i;

function parsePage(full, html) {
  const page = {
    file: rel(full),
    anchors: [],
    assets: [],
    ids: new Set(),
    canonical: [],
    ogImage: [],
    ogUrl: [],
    twImage: [],
    hreflangs: [],
    robots: ""
  };

  /* metadata lives in <head>; reading that slice keeps four full-document
     scans off the 33 MB the site weighs */
  const headEnd = html.search(/<\/head\s*>/i);
  const head = headEnd === -1 ? html : html.slice(0, headEnd);

  CANONICAL.lastIndex = 0;
  let m;
  while ((m = CANONICAL.exec(head))) page.canonical.push(attribute(m[0], "href"));

  OG.lastIndex = 0;
  while ((m = OG.exec(head))) {
    const value = attribute(m[0], "content");
    const key = m[1].toLowerCase();
    if (key === "og:image") page.ogImage.push(value);
    else if (key === "og:url") page.ogUrl.push(value);
    else page.twImage.push(value);
  }

  HREFLANG.lastIndex = 0;
  while ((m = HREFLANG.exec(head))) page.hreflangs.push([m[1], attribute(m[0], "href")]);

  const robots = head.match(ROBOTS);
  page.robots = robots ? attribute(robots[0], "content") || "" : "";

  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(html))) {
    const token = m[0];

    if (token.charCodeAt(1) === 33) continue;            /* '!' — a comment */
    const name = tagNameOf(token);
    if (name === "style") continue;                      /* style body */

    if (name === "script") {                             /* opening tag only */
      const open = token.slice(0, token.indexOf(">") + 1);
      if (open.indexOf("src") !== -1) {
        const src = attribute(open, "src");
        if (src != null) page.assets.push(["script", src]);
      }
      continue;
    }

    if (token.indexOf("id=") !== -1 || token.indexOf("id =") !== -1) {
      const value = attribute(token, "id");
      if (value) page.ids.add(value);
    }

    if (name === "a") {
      if (token.indexOf("href") !== -1) {
        const href = attribute(token, "href");
        if (href !== undefined) page.anchors.push(href);
      }
      continue;
    }

    if (name === "img") {
      if (token.indexOf("src") === -1) continue;
      const src = attribute(token, "src");
      if (src != null) page.assets.push(["img", src]);
      continue;
    }

    if (name === "link") {
      if (token.indexOf("href") === -1) continue;
      const relValue = (attribute(token, "rel") || "").trim().toLowerCase();
      if (!FETCHABLE_REL.test(relValue)) continue;                                /* nothing a browser fetches */
      if (relValue === "alternate" && /\bhreflang\b/i.test(token)) continue;      /* read as hreflang */
      if (relValue === "alternate" && /\brss\b|application\/(?:rss|atom)/i.test(token)) continue;
      if (relValue.indexOf("canonical") !== -1) continue;                         /* read as canonical */
      const href = attribute(token, "href");
      if (href != null) page.assets.push(["link", href]);
    }
  }

  /* 2026-12-21: a RegExp match / slice keeps the whole page HTML alive through
     its SlicedString parent. With 1,600 /qa/ pages of ~600 KB and 2,500 anchor
     strings each, copying each kept string out of it keeps the audit inside
     the default heap. */
  const own = (v) => (v == null ? v : Buffer.from(String(v), "utf8").toString("utf8"));
  page.anchors = page.anchors.map(own);
  page.assets = page.assets.map((a) => [a[0], own(a[1])]);
  page.canonical = page.canonical.map(own);
  page.ogImage = page.ogImage.map(own);
  page.ogUrl = page.ogUrl.map(own);
  page.twImage = page.twImage.map(own);
  page.hreflangs = page.hreflangs.map((h) => [h[0], own(h[1])]);
  page.ids = new Set([...page.ids].map(own));
  page.robots = own(page.robots);
  return page;
}

/* ---------- run the audit once ---------- */

function selfUrl(file) {
  if (file === "index.html") return SITE + "/";
  if (file.endsWith("/index.html")) return SITE + "/" + file.slice(0, -"index.html".length);
  return SITE + "/" + file.replace(/\.html$/, "");
}
function imageProblem(url) {
  if (url == null || url.trim() === "") return "empty";
  const h = url.trim();
  if (/^https?:\/\//i.test(h)) {
    let u;
    try { u = new URL(h); } catch { return "unparsable"; }
    if (u.hostname.replace(/^www\./, "") !== HOST) return null; /* an off-site image is not ours to check */
    return resolvePath(u.pathname) ? null : "no such file: " + u.pathname;
  }
  if (h.startsWith("//")) return null; /* protocol-relative, off-site */
  const c = classify(h, "index.html");
  if (c.kind === "internal") return resolvePath(c.path) ? null : "no such file: " + c.path;
  return "not a url";
}

/* 33 MB across 912 files is the slowest part of this check by far, and one
   read at a time spends most of it waiting. Thirty-two in flight cut the
   wall clock roughly in half on the machine this was written on. */
async function readAll(files) {
  const out = new Array(files.length);
  let next = 0;
  async function worker() {
    while (next < files.length) {
      const i = next;
      next += 1;
      out[i] = await fs.promises.readFile(files[i], "utf8");
    }
  }
  await Promise.all(Array.from({ length: Math.min(32, files.length) }, worker));
  return out;
}

let cachedAudit = null;
function audit() {
  if (!cachedAudit) cachedAudit = runAudit();
  return cachedAudit;
}

async function runAudit() {
  /* 2026-12-21: reading every page into one array first held ~1 GB of raw
     HTML at once. Eight reads in flight, each page parsed and dropped as soon
     as it is read, keeps the raw text out of the heap. */
  const pages = new Array(pageFiles.length);
  let nextPage = 0;
  async function worker() {
    while (nextPage < pageFiles.length) {
      const i = nextPage;
      nextPage += 1;
      const html = await fs.promises.readFile(pageFiles[i], "utf8");
      pages[i] = parsePage(pageFiles[i], html);
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  const byFile = new Map(pages.map(p => [p.file, p]));

  const counts = { pages: pages.length, anchors: 0, internalAnchors: 0, assets: 0, fragments: 0 };
  const brokenAnchors = [];
  const brokenFragments = [];
  const canonicalProblems = [];
  const imageProblems = [];
  const ogUrlProblems = [];
  const hreflangProblems = [];
  const assetProblems = [];
  const notAnImage = [];

  for (const p of pages) {
    for (const href of p.anchors) {
      counts.anchors += 1;
      const c = classify(href, p.file);
      if (c.kind !== "internal") continue;
      counts.internalAnchors += 1;
      if (!resolvePath(c.path)) brokenAnchors.push({ page: p.file, href });
    }
  }

  for (const p of pages) {
    for (const href of p.anchors) {
      if (!href || href.indexOf("#") === -1) continue;
      const h = href.trim();
      const at = h.indexOf("#");
      const before = h.slice(0, at);
      const fragment = h.slice(at + 1);
      if (fragment === "" || fragment.toLowerCase() === "top") continue;
      let targetFile = p.file;
      if (before !== "") {
        const c = classify(before, p.file);
        if (c.kind !== "internal") continue;
        targetFile = resolvePath(c.path);
        if (!targetFile) continue; /* already reported above */
      }
      const targetPage = byFile.get(targetFile);
      if (!targetPage) continue;
      counts.fragments += 1;
      const id = decode(fragment);
      if (!targetPage.ids.has(id) && !targetPage.ids.has(fragment)) {
        brokenFragments.push({ page: p.file, href, target: targetFile });
      }
    }
  }

  for (const p of pages) {
    const expect = CANONICAL_NAMES.get(p.file) || selfUrl(p.file);
    if (p.canonical.length === 0) {
      if (!NO_CANONICAL.has(p.file)) canonicalProblems.push({ page: p.file, issue: "no canonical", expect });
      continue;
    }
    if (NO_CANONICAL.has(p.file)) {
      canonicalProblems.push({ page: p.file, issue: "canonical on an exempt page", got: p.canonical[0] });
      continue;
    }
    if (p.canonical.length > 1) {
      canonicalProblems.push({ page: p.file, issue: "duplicate canonical", expect, got: p.canonical });
      continue;
    }
    const got = p.canonical[0];
    if (got == null) canonicalProblems.push({ page: p.file, issue: "canonical without href", expect });
    else if (got.trim() !== expect) canonicalProblems.push({ page: p.file, issue: "canonical is not its own URL", expect, got: got.trim() });
  }

  for (const p of pages) {
    if (p.ogImage.length === 0) imageProblems.push({ page: p.file, issue: "no og:image" });
    for (const url of p.ogImage) {
      const why = imageProblem(url);
      if (why) imageProblems.push({ page: p.file, issue: "og:image " + why, got: url });
    }
    for (const url of p.twImage) {
      const why = imageProblem(url);
      if (why) imageProblems.push({ page: p.file, issue: "twitter:image " + why, got: url });
    }
    if (p.ogUrl.length > 1) ogUrlProblems.push({ page: p.file, issue: "duplicate og:url", got: p.ogUrl });
    if (p.ogUrl.length === 0) {
      if (p.canonical.length) ogUrlProblems.push({ page: p.file, issue: "no og:url beside a canonical" });
      continue;
    }
    if (p.canonical.length === 1 && p.ogUrl[0] !== p.canonical[0]) {
      ogUrlProblems.push({ page: p.file, issue: "og:url is not the canonical", canonical: p.canonical[0], got: p.ogUrl[0] });
    }
  }

  for (const p of pages) {
    for (const [lang, href] of p.hreflangs) {
      if (!href) { hreflangProblems.push({ page: p.file, lang, issue: "hreflang without href" }); continue; }
      const c = classify(href, p.file);
      if (c.kind !== "internal") { hreflangProblems.push({ page: p.file, lang, href, issue: "not a same-site url" }); continue; }
      if (!resolvePath(c.path)) hreflangProblems.push({ page: p.file, lang, href, issue: "no such file" });
    }
  }

  for (const p of pages) {
    for (const [tag, href] of p.assets) {
      counts.assets += 1;
      if (href == null || href.trim() === "" || /^(data:|javascript:|mailto:|#)/i.test(href.trim())) continue;
      const c = classify(href, p.file);
      if (c.kind === "external") continue;
      if (c.kind !== "internal") { assetProblems.push({ page: p.file, tag, href, issue: "unparsable" }); continue; }
      const target = resolvePath(c.path);
      if (!target) { assetProblems.push({ page: p.file, tag, href, issue: "no such file" }); continue; }
      if (tag === "img" && !/\.(png|jpe?g|webp|gif|svg|avif|ico)$/i.test(target)) {
        notAnImage.push({ page: p.file, href, file: target });
      }
    }
  }

  /* ---------- sitemap ---------- */
  const sitemapXml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  const locs = Array.from(sitemapXml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)).map(m => m[1]);
  const sitemapProblems = [];
  const listed = new Set();
  for (const loc of locs) {
    if (!loc.startsWith(SITE)) { sitemapProblems.push({ loc, issue: "not on " + HOST }); continue; }
    const urlPath = loc.slice(SITE.length) || "/";
    const file = resolvePath(urlPath);
    if (!file) { sitemapProblems.push({ loc, issue: "no such file" }); continue; }
    listed.add(file);
    const page = byFile.get(file);
    if (!page) { sitemapProblems.push({ loc, file, issue: "page not walked" }); continue; }
    if (/noindex/i.test(page.robots)) sitemapProblems.push({ loc, file, issue: "listed but noindex" });
    const canonical = page.canonical[0];
    if (canonical !== loc && !SITEMAP_CANONICAL_DIFFERS.has(file)) {
      sitemapProblems.push({ loc, file, issue: "canonical differs: " + canonical });
    }
  }
  const duplicateLocs = [...new Set(locs.filter((loc, i) => locs.indexOf(loc) !== i))];
  const missingFromSitemap = pages
    .filter(p => !listed.has(p.file) && !/noindex/i.test(p.robots) && !SITEMAP_MAY_OMIT.has(p.file))
    .map(p => p.file);

  return {
    pages, byFile, counts,
    brokenAnchors, brokenFragments, canonicalProblems, imageProblems, ogUrlProblems,
    hreflangProblems, assetProblems, notAnImage,
    locs, sitemapProblems, duplicateLocs, missingFromSitemap
  };
}

/* ---------- reporting ---------- */

function nothing(list, what) {
  const shown = list.slice(0, 6);
  assert.equal(list.length, 0, list.length + " " + what + (shown.length ? ", first few: " + JSON.stringify(shown) : ""));
}

/* ---------- the checks ---------- */

test("the walk covers every served page", async (t) => {
  const a = await audit();
  for (const known of ["index.html", "404.html", "embed.html", "ai.html"]) {
    assert.ok(a.byFile.has(known), known + " was not walked");
  }
  t.diagnostic(a.counts.pages + " pages, " + a.counts.anchors + " anchors (" + a.counts.internalAnchors +
    " internal), " + a.counts.fragments + " fragments, " + a.counts.assets + " assets, " + a.locs.length + " sitemap URLs");
  assert.ok(a.counts.pages >= 700, "only " + a.counts.pages + " pages walked — the walk lost most of the site");
  assert.ok(a.counts.internalAnchors >= 100000, "only " + a.counts.internalAnchors + " internal links read");
  assert.ok(a.counts.assets >= 4000, "only " + a.counts.assets + " asset references read");
  assert.ok(a.counts.fragments >= 1000, "only " + a.counts.fragments + " #fragments read");
});

test("every internal link lands on a file this repository serves", async () => {
  const a = await audit();
  nothing(a.brokenAnchors, "internal links point at no file");
});

test("every #fragment names an id its target page carries", async () => {
  const a = await audit();
  nothing(a.brokenFragments, "fragments name no id");
});

test("every page declares one canonical that is its own URL", async () => {
  const a = await audit();
  nothing(a.canonicalProblems, "pages have no single self-canonical");
});

test("every page carries an og:image that resolves", async () => {
  const a = await audit();
  nothing(a.imageProblems, "social images do not resolve");
});

test("og:url is the canonical", async () => {
  const a = await audit();
  nothing(a.ogUrlProblems, "pages have an og:url that is not their canonical");
});

test("every hreflang link points at a page served here", async () => {
  const a = await audit();
  nothing(a.hreflangProblems, "hreflang links do not resolve");
});

/* A bot link with no query is a reader the bot cannot name. The bot counts a
   bare /start as `direct` — the same pile as someone who typed the handle by
   hand — so every link the site prints has to carry one of three forms:
   ?start=<campaign tag>, ?startgroup=true (add to a group) or ?text=<command>
   (a command already typed out). This was found on 2026-12-18: the shipped
   bookmarklet page carried ?start=web_bkm, but the builder that prints it
   still emitted the bare URL, so one rerun would have folded that page's
   traffic into `direct` without any page changing by hand. */
test("every Telegram bot link on every page hands out a payload", async () => {
  const a = await audit();
  const bare = [];
  for (const p of a.byFile.values()) {
    for (const href of p.anchors) {
      if (href.indexOf("t.me/autocat_sol_ai_bot") === -1) continue;
      const query = href.split("?")[1] || "";
      if (!/(^|&)(start|startgroup|text)=/.test(query)) bare.push({ page: p.file, href });
    }
  }
  nothing(bare, "bot links carry no ?start= / ?startgroup= / ?text= payload");
});

test("every asset a visitor fetches resolves", async () => {
  const a = await audit();
  nothing(a.assetProblems, "asset references point at no file");
});

test("an <img> pointing at this site points at an image", async () => {
  const a = await audit();
  nothing(a.notAnImage, "img src is not an image file");
});

test("sitemap.xml lists 2495 URLs, all served, all canonical, none noindex", async () => {
  const a = await audit();
  assert.equal(a.locs.length, SITEMAP_SIZE, "sitemap.xml holds " + a.locs.length + " URLs, not " + SITEMAP_SIZE);
  nothing(a.duplicateLocs.map(loc => ({ loc })), "sitemap entries are duplicated");
  nothing(a.sitemapProblems, "sitemap entries break a rule");
  nothing(a.missingFromSitemap.map(file => ({ file })), "indexable pages are missing from the sitemap");
});

test("the documented exceptions are still what the header says", async () => {
  const a = await audit();

  const errorPage = a.byFile.get("404.html");
  assert.ok(errorPage, "404.html is gone");
  assert.match(errorPage.robots, /noindex/i, "404.html is no longer noindex");
  assert.equal(errorPage.canonical.length, 0, "404.html gained a canonical — update the header and NO_CANONICAL");

  const widget = a.byFile.get("embed.html");
  assert.ok(widget, "embed.html is gone");
  assert.equal(widget.canonical.length, 0, "embed.html gained a canonical — the widget must not compete with its host");
  assert.ok(a.locs.includes(SITE + "/embed"), "embed.html left the sitemap");

  const landing = a.byFile.get("ai.html");
  assert.ok(landing, "ai.html is gone");
  assert.ok(a.locs.includes(SITE + "/ai"), "ai.html left the sitemap — it was listed on 2026-12-16 and the header says so");

  const library = a.byFile.get("guides.html");
  assert.ok(library, "guides.html is gone");
  assert.equal(library.canonical[0], SITE + "/guides/", "guides.html canonical must name the /guides/ hub");
  assert.ok(!a.locs.includes(SITE + "/guides"), "/guides is back in the sitemap — it would compete with /guides/");
  assert.ok(a.locs.includes(SITE + "/guides/"), "/guides/ left the sitemap");
});
