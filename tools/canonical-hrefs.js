"use strict";
/* =====================================================================
   Every link this site writes, in one form: the canonical URL.

   The sitemap has never carried a .html address (1,025 <loc> entries,
   0 of them ending in .html), while the pages linked each other 154,595
   times in the .html form (2026-12-18 audit, drafts/internal-308-audit-1218.md).
   Cloudflare Pages answers /x.html with a 308 to /x, so every one of those
   clicks spent a redirect, a crawler spent a request, and the site's own
   link graph disagreed with the address it submits to search engines.

   Until 2026-12-18 only the hub pages of seven builders had the fix — a
   local canonicalHrefs() copy, ~8,000 links out of 154,595. This module is
   that function, once, with the cases the hubs never hit:

     1. href="..."           — every anchor a visitor can click or a crawler
                               can follow. Absolute (https://autocatsol.com/…),
                               root-relative (/qa/x.html) and page-relative
                               (x.html, ../x.html, x/index.html) forms all keep
                               the form they were written in; only the extension
                               goes. Another host is never touched.
     2. "url": "…" and        — the same address inside JSON-LD (2,339 "url"
        "item": "…"             and 912 breadcrumb "item" values on 2026-12-18),
                               which is what a search engine reads as the page's
                               own address.
     3. <link>/<guid> text    — RSS items, which a reader follows.
     4. a bare URL in a text  — llms.txt / llms-full*.txt, written for a model
        file                    that will cite the address it reads.

   The three cases that are left alone on purpose:

     - an asset. Only values ending in .html are candidates, so .css, .js,
       .png, .svg, .json, .xml and .txt addresses never reach the rewriter.
     - a fragment-only or non-navigational value (#id, mailto:, tel:,
       javascript:, data:), and any other host (calculator.net, cdc.gov,
       man7.org, rfc-editor.org …).
     - /guides.html with a fragment. Kept as a safety rule only: until
       2026-12-18 (1218v) two glossary pages linked guides.html#rug-checklist
       because that id exists nowhere else, but /guides.html answers with the
       host's .html 308 to /guides/ (no such id) so the anchor was lost. Those
       two links now name /guides/solana-rugpull-check; no page links
       guides.html with a fragment any more.

   Everything else that names guides.html becomes /guides/: the hub is the
   canonical address, and it is where the reader wanted to go.
   ===================================================================== */

const SITE_HOST = "autocatsol.com";

const ABSOLUTE = /^(https?:)?\/\/([^/?#]+)(.*)$/i;
const NOT_A_LINK = /^(?:mailto|tel|javascript|data|blob|ftp|sms|geo):/i;

/* The same-host prefix a value was written with, and the path that follows
   it. Returns null for another host, a protocol-relative address or a value
   that is not a navigation at all. */
function splitSiteUrl(value) {
  const v = value.trim();
  if (!v || v.charAt(0) === "#") return null;
  if (NOT_A_LINK.test(v)) return null;
  if (v.startsWith("//")) return null;              /* another host, unknown scheme */
  const m = ABSOLUTE.exec(v);
  if (!m) return { prefix: "", path: v };           /* root-relative or page-relative */
  const host = m[2].toLowerCase();
  if (host.replace(/^www\./, "") !== SITE_HOST) return null;
  return { prefix: v.slice(0, v.indexOf(m[2]) + m[2].length), path: m[3] || "/" };
}

/* One URL, canonicalised, or null when it is not ours to rewrite. */
function canonicalUrl(value) {
  if (typeof value !== "string") return null;
  const parts = splitSiteUrl(value);
  if (!parts) return null;
  const rest = parts.path;
  const cut = rest.search(/[?#]/);
  const path = cut === -1 ? rest : rest.slice(0, cut);
  const suffix = cut === -1 ? "" : rest.slice(cut);
  if (!/\.html$/i.test(path)) return null;

  let canon;
  if (/\/index\.html$/i.test(path)) {
    /* /qa/index.html and qa/index.html are the directory itself. */
    canon = path.slice(0, -"index.html".length);
  } else if (/^index\.html$/i.test(path)) {
    canon = "./";
  } else {
    canon = path.slice(0, -".html".length);
  }
  if (canon === "") canon = "/";

  /* guides.html is the old library; the hub holds the address. The old
     #rug-checklist fragment exception stays for a stray link, though since
     1218v no page in the tree uses it (tests/canonical-links.test.js). */
  const stem = canon.replace(/\/+$/, "");
  if (stem === "guides" || stem === "/guides") {
    if (suffix.indexOf("#") !== -1) return null;
    canon = "/guides/";
  }
  return parts.prefix + canon + suffix;
}

/* 1. the href attributes a browser and a crawler read */
function canonicalHrefAttrs(html) {
  return html.replace(/(\bhref\s*=\s*)("([^"]*)"|'([^']*)')/gi,
    function (whole, lead, quoted, doubleQuoted, singleQuoted) {
      const value = doubleQuoted !== undefined ? doubleQuoted : singleQuoted;
      const next = canonicalUrl(value);
      if (next === null) return whole;
      return lead + (doubleQuoted !== undefined ? '"' + next + '"' : "'" + next + "'");
    });
}

/* 2. the address a search engine reads out of structured data */
function canonicalJsonUrls(html) {
  /* "@id" too: it is the node's own name in the graph, and a page whose url
     says /qa/x while its @id says /qa/x.html#webpage names itself twice. */
  return html.replace(/("(?:url|item|scanPage|@id)"\s*:\s*")([^"]*)(")/g,
    function (whole, lead, value, tail) {
      const next = canonicalUrl(value);
      return next === null ? whole : lead + next + tail;
    });
}

/* 3. RSS: <link> and <guid> carry the address as text, not as an attribute */
function canonicalFeedUrls(xml) {
  return xml.replace(/(<(?:link|guid)\b[^>]*>)([^<]*?)(<\/guid>|<\/link>)/g,
    function (whole, open, value, close) {
      const next = canonicalUrl(value);
      return next === null ? whole : open + next + close;
    });
}

/* 4. a bare URL in a plain-text file (llms.txt, llms-full*.txt) */
function canonicalText(text) {
  return text.replace(/https?:\/\/autocatsol\.com[^\s<>"'()\[\]]*/gi,
    function (url) {
      /* a sentence ends "…/whitepaper.html." — the full stop is not part of
         the address, so it is set aside before the rule and put back after. */
      const stop = /[.,;:!?]+$/.exec(url);
      const address = stop ? url.slice(0, -stop[0].length) : url;
      const next = canonicalUrl(address);
      return next === null ? url : next + (stop ? stop[0] : "");
    });
}


/* 3b. a share link's own text: wa.me and the X intent carry this page's
   address percent-encoded in their ?text= parameter (448 anchors on
   2026-12-18). The reader who receives the share should land on the
   canonical address, not on one that answers 308. */
function canonicalEncodedUrls(text) {
  return text.replace(/https?%3A%2F%2F(?:www\.)?autocatsol\.com(%2F[^\s"'&<>]*)/gi,
    function (whole, encodedPath) {
      const cut = encodedPath.search(/%3F|%23/i);
      const head = cut === -1 ? encodedPath : encodedPath.slice(0, cut);
      if (!/\.html$/i.test(head)) return whole;
      let canon;
      if (/%2Findex\.html$/i.test(head)) canon = head.slice(0, -"%2Findex.html".length) + "%2F";
      else canon = head.slice(0, -".html".length);
      const stem = canon.replace(/%2F+$/i, "");
      if (stem === "%2Fguides" || stem === "guides") {
        if (cut !== -1 && /%23/.test(encodedPath.slice(cut))) return whole;
        canon = "%2Fguides%2F";
      }
      return whole.slice(0, whole.length - encodedPath.length) + canon + (cut === -1 ? "" : encodedPath.slice(cut));
    });
}

function canonicalizeHtml(html) {
  /* 2026-12-23: every rewriter below changes only a value that ends in .html
     (canonicalUrl returns null for anything else). A page with no ".html"
     anywhere — every /qa/ answer since 1218v, 4,100 of them — is returned
     unchanged without three full-text regex passes, so the --check gate and
     the builders stay inside the 300 CPU-second test cap as the cluster
     grows. Output is identical. */
  if (!/\.html/i.test(html)) return html;
  return canonicalEncodedUrls(canonicalJsonUrls(canonicalHrefAttrs(html)));
}

module.exports = {
  canonicalUrl: canonicalUrl,
  canonicalHrefAttrs: canonicalHrefAttrs,
  canonicalJsonUrls: canonicalJsonUrls,
  canonicalFeedUrls: canonicalFeedUrls,
  canonicalText: canonicalText,
  canonicalEncodedUrls: canonicalEncodedUrls,
  canonicalizeHtml: canonicalizeHtml,
  /* kept for the seven builders that already call canonicalHrefs() */
  canonicalHrefs: canonicalizeHtml
};
