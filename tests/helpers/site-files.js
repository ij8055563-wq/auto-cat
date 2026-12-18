"use strict";
/* =====================================================================
   Where a site URL lands in this tree — the one resolver the tests share.

   Since 2026-12-18 every link the site prints is the canonical, extension-
   free address (/qa/x, /about, /guides/), because Cloudflare Pages answers
   /x.html with a 308 to /x. A test that checks "every internal link
   resolves to a file" therefore has to resolve the way the host does:

     /qa/x        -> qa/x.html        (the pretty-URL form every page links)
     /qa/         -> qa/index.html
     /            -> index.html
     /about       -> about.html
     /assets/a.js -> assets/a.js      (a file keeps its name)

   Files keep their .html names on disk; only the addresses lost the
   extension. A resolver that joins ROOT + href and stops there calls every
   canonical link dead, so the checks that use it must not do that.
   ===================================================================== */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");

/* The file a site path is served from, or null when nothing is there.
   `href` may carry ?query and #fragment; both are dropped first. */
function resolveSitePath(href, root) {
  const siteRoot = root || ROOT;
  if (typeof href !== "string" || href.charAt(0) !== "/") return null;
  const clean = href.split("#")[0].split("?")[0];
  let bare = clean.replace(/^\/+/, "");
  const candidates = [];
  if (bare === "") candidates.push("index.html");
  else if (clean.endsWith("/")) candidates.push(bare + "index.html");
  else {
    candidates.push(bare);
    if (!/\.[A-Za-z0-9]+$/.test(bare)) candidates.push(bare + ".html", bare + "/index.html");
  }
  for (const candidate of candidates) {
    const full = path.join(siteRoot, candidate);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
  }
  return null;
}

/* true when the address is served from a file in this tree */
function serves(href, root) {
  return resolveSitePath(href, root) !== null;
}

module.exports = { ROOT: ROOT, resolveSitePath: resolveSitePath, serves: serves };
