#!/usr/bin/env node
/* =====================================================================
   The footer visitor counter stays off the screen.

   What happened on 2026-12-09: the home page footer carried a small
   "Live visitors · 1.2K today · 1.2K all time" badge (#visitBadge) that
   fetched https://autocat-tg-bot.…/api/visit on the first load of a tab
   session, painted the two totals and refreshed them with the 🟢 LIVE
   toggle. The owner asked for the counter to be taken off the screen —
   the number had stopped saying anything to a reader.

   So the badge, its CSS, its compact formatter and its /api/visit hit
   left index.html together (the back-to-top button that shared the
   block stayed), and the "anonymous page-view counter" bullet left
   privacy.html with it. This test holds that decision down:

     1. index.html draws no visitor number: no #visitBadge element, no
        .visit-badge rule, no AutoCatCount/compact formatter, and no
        fetch to /api/visit from the page.
     2. The rest of the footer block survived — back-to-top, the
        copyright line, the contract address and the disclaimer.
     3. privacy.html no longer promises a badge that is not there.
     4. ai.html is not part of this and still carries its own quiet
        ai_view / ai_cta hits (tests/ai-cta-tracking.test.js pins those);
        sitemap.xml still holds 535 URLs — this change adds and removes
        no page.

   Run:  node tests/no-visitor-counter.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const privacy = fs.readFileSync(path.join(ROOT, "privacy.html"), "utf8");
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}

/* ---------- 1. nothing on the home page draws the number ---------- */
ok("no #visitBadge element", home.indexOf('id="visitBadge"') === -1);
ok("no .visit-badge rule", home.indexOf(".visit-badge") === -1);
ok("no \"Live visitors\" copy", home.indexOf("Live visitors") === -1);
ok("no AutoCatCount formatter", home.indexOf("AutoCatCount") === -1);
ok("no compactCount helper", home.indexOf("compactCount") === -1);
ok("no /api/visit fetch", !/autocat-tg-bot[\s\S]{0,80}\/api\/visit/.test(home));
ok("no session flag for a counted view", home.indexOf("autocat_visit") === -1);
ok("the LIVE toggle no longer promises visitors",
  home.indexOf("radar and visitors") === -1);

/* ---------- 2. the neighbours in the footer block are untouched ---------- */
ok("back-to-top button is still there", home.indexOf('<a class="to-top" id="toTop"') !== -1);
ok("back-to-top still shows on scroll",
  home.indexOf('top.classList.toggle("is-on", y > 640)') !== -1);
ok("copyright line is still there",
  home.indexOf("© 2026 AutoCat. Built by a cat. Obviously.") !== -1);
ok("the contract address is still in the footer", home.indexOf("ca-foot") !== -1);
ok("the disclaimer is still there", home.indexOf('class="disclaimer"') !== -1);
ok("the LIVE toggle itself survived", home.indexOf('id="liveToggle"') !== -1);

/* ---------- 3. the policy no longer describes the badge ---------- */
ok("privacy.html has no page-view counter bullet",
  privacy.indexOf("page-view counter") === -1);
ok("privacy.html has no \"live visitors\" badge copy",
  privacy.indexOf("live visitors") === -1);
ok("privacy.html still lists its other automatic data",
  privacy.indexOf("<b>Server logs</b>") !== -1 && privacy.indexOf("<b>Analytics</b>") !== -1);

/* ---------- 4. the pages this change does not touch ---------- */
const ai = fs.readFileSync(path.join(ROOT, "ai.html"), "utf8");
ok("ai.html keeps its own quiet ai_view hit", ai.indexOf('VISIT_API + "?type=ai_view"') !== -1);
ok("sitemap.xml still holds 535 URLs", (sitemap.match(/<loc>/g) || []).length === 535,
  (sitemap.match(/<loc>/g) || []).length);

if (failures) {
  console.log("\n" + failures + " FAILED");
  process.exit(1);
}
console.log("\nall checks passed");
