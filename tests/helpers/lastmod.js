/* The date a page carries in sitemap.xml — since 2026-12-17 that is the date
   of the file's own last commit, not the day its cluster was built.

   The builder (tools/build-scan-pages.js, withGitLastmod) reads the same
   history in one pass: newest commit first, so the first time a path appears
   is its last commit. These helpers read it again, independently, so a check
   that says "this row carries its page's date" is comparing the sitemap with
   the repository rather than with a constant somebody has to remember to
   update. Before this, seventeen test files pinned a literal — "2026-12-12 as
   lastmod" — and every page edit meant editing the pinned string as well.

   Two functions do the work:
     lastmodOf(file)     the last commit date of a repository path
     lastmodForLoc(loc)  the same, for a sitemap <loc>
     lastmodIn(xml, loc) the date the given sitemap actually prints for a loc,
                         or null when the row, or its date, is not there

   A checkout without .git has no dates to read: the map comes back empty and
   the checks that use it report a mismatch rather than passing quietly. */
"use strict";

const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");
const SITE = "https://autocatsol.com";

let map = null;

function dates() {
  if (map) return map;
  map = new Map();
  let log = "";
  try {
    log = execFileSync("git", ["log", "--pretty=format:C%cs", "--name-only", "--no-renames"],
      { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  } catch (e) {
    return map;
  }
  let day = null;
  for (const line of log.split("\n")) {
    if (/^C\d{4}-\d{2}-\d{2}$/.test(line)) { day = line.slice(1); continue; }
    const p = line.trim();
    if (p && day && !map.has(p)) map.set(p, day);
  }
  return map;
}

function lastmodOf(file) {
  return dates().get(String(file).replace(/^\.?\//, "")) || null;
}

/* the file a <loc> opens: "/" is index.html, a trailing slash is a directory
   index, and /x is x.html unless only x/index.html exists */
function fileForLoc(loc) {
  const p = String(loc).replace(SITE, "");
  if (p === "" || p === "/") return "index.html";
  if (p.endsWith("/")) return p.slice(1) + "index.html";
  const q = p.slice(1);
  for (const cand of [q + ".html", q + "/index.html", q]) {
    if (fs.existsSync(path.join(ROOT, cand))) return cand;
  }
  return null;
}

function lastmodForLoc(loc) {
  const f = fileForLoc(loc);
  return f ? lastmodOf(f) : null;
}

function lastmodIn(xml, loc) {
  const re = new RegExp("<loc>" + String(loc).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
    "</loc>\\s*<lastmod>([^<]*)</lastmod>");
  const m = re.exec(xml);
  return m ? m[1] : null;
}

module.exports = { dates, lastmodOf, fileForLoc, lastmodForLoc, lastmodIn, SITE };
