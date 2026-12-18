#!/usr/bin/env node
/* =====================================================================
   The two shared files that make the toolbox and the top search box work,
   on every page that needs them.

   What it does — one line of HTML per page, nothing else:

     /                         adds /assets/js/tool-search.js and pin-recent.js
     /dev/, /easy/             adds tool-search.js (pin-recent.js is already there)
     /dev/<tool>.html (32)     adds pin-recent.js

   Why a patch pass and not a template: the /dev/ tool pages are hand-written
   originals, not generator output — there is no build-*.js that prints them.
   The site's convention for a change that touches a family of hand-written
   pages is a script like this one (see tools/patch-popular-scan-faq.js): it is
   idempotent, it takes --check, and it prints what it would do before doing
   it. A rebuild cannot undo it, because no rebuild writes these files.

   The tags go last, just before </body>, next to the scripts already there:
   both files are `defer`, so nothing waits on them, and a page whose script is
   blocked or missing is exactly what it was before.

     node tools/patch-my-toolbox.js            # patch in place
     node tools/patch-my-toolbox.js --check    # report only, exit 1 on a gap
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const CHECK_ONLY = process.argv.indexOf("--check") !== -1;
/* the search file carries the deploy's cache-busting query, so a browser that
   already holds an older copy fetches this one; the file it points at is the
   same one path, and a page that already loads it with any query counts */
const SEARCH_SRC = '/assets/js/tool-search.js';
const SEARCH_TAG = '<script src="' + SEARCH_SRC + '?v=1218j" defer></script>';
const TOOLBOX_TAG = '<script src="/assets/js/pin-recent.js" defer></script>';

const HUBS = ["index.html", "dev/index.html", "easy/index.html"];
const tools = fs.readdirSync(path.join(ROOT, "dev"))
  .filter(f => f.endsWith(".html") && f !== "index.html")
  .sort()
  .map(f => "dev/" + f);

let changed = 0, missing = 0, problems = 0;

function addTag(html, tag, beforeTag, present) {
  if (present ? present(html) : html.indexOf(tag) !== -1) return html;
  if (beforeTag && html.indexOf(beforeTag) !== -1) return html.replace(beforeTag, tag + "\n" + beforeTag);
  const close = html.lastIndexOf("</body>");
  if (close === -1) return null;
  return html.slice(0, close) + tag + "\n" + html.slice(close);
}

/* a page "has the search box" when it loads that file, whatever query it
   carries — the version string moves with a deploy, the file does not */
function hasSearchTag(html) {
  return html.indexOf('src="' + SEARCH_SRC) !== -1;
}

/* the three hubs: the search box on all of them, the toolbox where it is new */
HUBS.forEach(rel => {
  const file = path.join(ROOT, rel);
  const before = fs.readFileSync(file, "utf8");
  const hadSearch = hasSearchTag(before);
  const hadToolbox = before.indexOf(TOOLBOX_TAG) !== -1;

  if (CHECK_ONLY) {
    if (!hadSearch || !hadToolbox) { console.log("  ~ " + rel + " is missing a tag"); missing++; }
    else console.log("  = " + rel + " carries both tags");
    return;
  }

  let html = addTag(before, SEARCH_TAG, TOOLBOX_TAG, hasSearchTag);
  if (html === null) { console.log("  ! " + rel + " has no </body>"); problems++; return; }
  html = addTag(html, TOOLBOX_TAG, null);
  if (html === null) { console.log("  ! " + rel + " has no </body>"); problems++; return; }
  if (html === before) { console.log("  = " + rel + " already carried both tags"); return; }
  fs.writeFileSync(file, html);
  changed++;
  console.log("  + " + rel + " loads " + (hadSearch ? "" : "the search box") +
    (hadSearch || hadToolbox ? "" : " and ") + (hadToolbox ? "" : "the toolbox"));
});

/* the 32 tool pages: the toolbox only (the search box is a hub thing) */
tools.forEach(rel => {
  const file = path.join(ROOT, rel);
  const html = fs.readFileSync(file, "utf8");
  const after = addTag(html, TOOLBOX_TAG, null);
  if (after === null) { console.log("  ! " + rel + " has no </body>"); problems++; return; }
  if (CHECK_ONLY) {
    if (after === html) console.log("  = " + rel + " loads the toolbox");
    else { console.log("  ~ " + rel + " is missing the toolbox tag"); missing++; }
    return;
  }
  if (after === html) return;
  fs.writeFileSync(file, after);
  changed++;
});

console.log("\n" + (CHECK_ONLY
  ? (missing ? missing + " file(s) need the patch" : "every page that needs a tag has one (" + tools.length + " tool pages, " + HUBS.length + " hubs)")
  : changed + " file(s) patched · " + tools.length + " tool pages, " + HUBS.length + " hubs"));
process.exit(problems || (CHECK_ONLY && missing) ? 1 : 0);
