#!/usr/bin/env node
/* =====================================================================
   Conversion guard for ai.html — the hand-off button and the first screen.

   Three things are checked, in the order they matter:

   1. SHAPE — the primary hand-off ("Open Full 176-Tool Terminal →") sits
      inside .hero-cta directly under the <h1>, above the paragraph and
      the quick doors, so a visitor sees the one button that matters
      before anything that has to be read.

   2. CLICK TRACKING — every link on the page that leaves for
      https://autocatsol.com/ gains ?from=ai and sends exactly one
      `type=ai_cta` hit to the visitor counter (/api/visit); a deep link
      keeps its #fragment in front of the query; in-page links (#demo)
      are never counted. The markup keeps plain hrefs — the tag is added
      at click time, which is what the ad review needs to see.

   3. FIRST SCREEN AT 375px — the page is rendered in a headless browser
      at 375x667 and 375x812 and the hand-off must be fully visible
      without scrolling, inside the viewport horizontally, with nothing
      covering it, and with no sideways scroll. This part needs
      python3 + playwright and is skipped unless AI_RENDER=1:

        AI_RENDER=1 node tests/ai-conversion.test.js

   Run:  node tests/ai-conversion.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var os = require("os");
var path = require("path");
var cp = require("child_process");

var FILE = path.join(__dirname, "..", "ai.html");
var html = fs.readFileSync(FILE, "utf8");
var failures = 0;
var skipped = 0;

function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail)));
}
function skip(label, why) {
  skipped++;
  console.log("SKIP  " + label + " -> " + why);
}

/* ------------------------------------------------------------------ */
/* 1. shape: the hand-off is the first thing after the headline        */
/* ------------------------------------------------------------------ */
var main = html.slice(html.indexOf("<main>"), html.indexOf("</main>"));
ok("hero block is inside <main>", main.indexOf('class="hero wrap"') !== -1);

var hero = main.slice(main.indexOf('<section class="hero wrap">'), main.indexOf('</section>', main.indexOf('<section class="hero wrap">')));
ok("hero section is found", hero.length > 500, hero.length);

var pos = {
  eyebrow: hero.indexOf('class="eyebrow"'),
  h1: hero.indexOf("<h1"),
  cta: hero.indexOf('class="hero-cta"'),
  note: hero.indexOf('class="hero-cta-note"'),
  lede: hero.indexOf('class="lede"'),
  quick: hero.indexOf('class="quick"')
};
ok("every hero part is present", Object.keys(pos).every(function (k) { return pos[k] !== -1; }), pos);
ok("the hand-off comes after the headline",
  pos.h1 !== -1 && pos.cta > pos.h1, [pos.h1, pos.cta]);
ok("the hand-off comes before the paragraph",
  pos.cta !== -1 && pos.lede > pos.cta, [pos.cta, pos.lede]);
ok("the hand-off comes before the quick doors",
  pos.cta !== -1 && pos.quick > pos.cta, [pos.cta, pos.quick]);
ok("the 176-tool line sits right under the hand-off", pos.note > pos.cta && pos.note < pos.lede, [pos.cta, pos.note, pos.lede]);

var ctaBlock = hero.slice(pos.cta, pos.note);
var primary = ctaBlock.match(/<a class="btn btn-primary btn-hub" href="([^"]+)">([\s\S]*?)<\/a>/);
ok("primary CTA is a .btn-hub link to the terminal", !!primary, ctaBlock.slice(0, 120));
ok("primary CTA href is the plain main site", primary && primary[1] === "https://autocatsol.com/", primary && primary[1]);
ok("primary CTA label reads Open Full 176-Tool Terminal",
  primary && /Open Full 176-Tool Terminal/.test(primary[2].replace(/<[^>]+>/g, "").trim()),
  primary && primary[2].replace(/<[^>]+>/g, "").trim());
ok("primary CTA carries the arrow", primary && /→/.test(primary[2]));

var secondary = ctaBlock.match(/<a class="btn btn-ghost" href="([^"]+)">/);
ok("secondary CTA stays on the page (#instant, the 1-press read)",
  secondary && secondary[1] === "#instant", secondary && secondary[1]);

/* the one-line promise under the button still says 176, free, no signup */
var note = (hero.match(/<p class="hero-cta-note">([\s\S]*?)<\/p>/) || [])[1] || "";
ok("the note under the button says 176 tools", /176 tools/.test(note), note.replace(/<[^>]+>/g, "").trim());
ok("the note under the button says no signup", /no signup/i.test(note));

/* the 375px rules that keep the button on one full-width row */
var mobile = html.slice(html.indexOf("@media (max-width:520px)"));
mobile = mobile.slice(0, mobile.indexOf("@media", 10) === -1 ? mobile.length : mobile.indexOf("@media", 10));
ok("375px block makes the hand-off full width (max 340px)",
  /\.btn-hub\{[^}]*width:100%[^}]*max-width:340px/.test(mobile), mobile.slice(0, 200));
ok("375px block keeps the hero padding small", /\.hero\{padding-top:34px\}/.test(mobile));
ok("the hero has no min-height that could push the button down",
  !/\.hero\{[^}]*min-height/.test(html));

/* ------------------------------------------------------------------ */
/* 1b. the instant preview and the three hand-off positions            */
/*     Playbook #401-425: a pressable sample on the page, its CTA right */
/*     under the result, and a hand-off at the top, the middle and the  */
/*     bottom of the page.                                              */
/* ------------------------------------------------------------------ */
var inst = main.slice(main.indexOf('<section class="instant wrap" id="instant">'));
inst = inst.slice(0, inst.indexOf("</section>"));
ok("the instant preview section is inside <main>", inst.length > 800, inst.length);
ok("it offers three sample tabs", (inst.match(/class="itab"/g) || []).length === 3,
  (inst.match(/class="itab"/g) || []).length);
ok("each tab names a record shape",
  /data-sample="link"/.test(inst) && /data-sample="json"/.test(inst) && /data-sample="log"/.test(inst));
ok("the box is a real textarea", /<textarea id="instantInput"/.test(inst));
ok("the sample link is already in the box", /<textarea id="instantInput"[^>]*>http:\/\//.test(inst));
ok("a Read it button runs the read", /id="instantRun"/.test(inst));
ok("the result prints a score, a grade and one sentence",
  /id="instantScore"/.test(inst) && /id="instantGrade"/.test(inst) && /id="instantSentence"/.test(inst));
var instCta = inst.slice(inst.indexOf('class="icta"'));
ok("the hand-off sits under the result",
  /class="btn btn-primary btn-hub" href="https:\/\/autocatsol\.com\/">Open Full 176-Tool Terminal/.test(instCta));
ok("the hand-off says the read is one of 176 tools", /one of 176 tools/.test(instCta));
ok("the section says the read stays in the tab", /nothing you paste leaves this page/i.test(inst));

var midStart = main.indexOf('class="midcta');
ok("a mid-page hand-off exists", midStart !== -1);
ok("the mid-page hand-off comes after the tool grid",
  midStart > main.indexOf('id="toolsEmpty"'), [main.indexOf('id="toolsEmpty"'), midStart]);
ok("it carries the same 176-tool button",
  /<a class="btn btn-primary btn-hub" href="https:\/\/autocatsol\.com\/">Open Full 176-Tool Terminal/.test(main.slice(midStart, midStart + 900)));
ok("the bottom CTA is still the last one", /<section class="cta-wrap wrap">/.test(main));
ok("an in-page jump lands below the sticky header", /#instant,#demo,#tools,#how,#faq\{scroll-margin-top:84px\}/.test(html));

/* ------------------------------------------------------------------ */
/* 2. click tracking: every outbound link, once, and nothing else      */
/* ------------------------------------------------------------------ */
var start = html.indexOf("var VISIT_API");
var end = html.indexOf("/* ---- the counted landing blocks end here ---- */");
ok("ai.html carries the counter block", start !== -1 && end > start, start + "/" + end);
var code = html.slice(start, end);

ok("the counter endpoint is the visitor worker",
  /var VISIT_API = "https:\/\/autocat-tg-bot\.ij8055563\.workers\.dev\/api\/visit"/.test(code));

function pageLoad(store) {
  var calls = { fetch: [], beacon: [] };
  var handlers = [];
  var nav = { webdriver: false, sendBeacon: function (u) { calls.beacon.push(u); return true; } };
  var win = {
    sessionStorage: {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
      setItem: function (k, v) { store[k] = String(v); }
    }
  };
  var doc = { addEventListener: function (type, fn) { if (type === "click") handlers.push(fn); } };
  var fetchStub = function (u) { calls.fetch.push(u); return { catch: function () {} }; };
  new Function("window", "document", "navigator", "fetch", code)(win, doc, nav, fetchStub);
  return { calls: calls, click: handlers[0] };
}
function anchor(href) {
  var attrs = { href: href };
  var el = {
    getAttribute: function (n) { return attrs[n]; },
    setAttribute: function (n, v) { attrs[n] = v; },
    closest: function () { return el; }
  };
  return el;
}

/* every outbound link the page actually carries, read from the markup */
var body = html.slice(html.indexOf("<body"), html.lastIndexOf("</body>"));
var outbound = (body.match(/href="https:\/\/autocatsol\.com\/[^"]*"/g) || [])
  .map(function (h) { return h.slice(6, -1); });
var plain = outbound.filter(function (h) { return h === "https://autocatsol.com/"; });
var deep = outbound.filter(function (h) { return h !== "https://autocatsol.com/"; });

ok("the page carries six plain hand-off buttons", plain.length === 6, plain.length);
/* The three doors under the hand-off were absolute deep links into the
   terminal (#scanPanel, #whale-cluster, #smartEntrySignalPanel) until
   2026-12-10; they are now the free shelves (/dev/, /scan/) and the AI bot,
   on site-relative paths, so no hand-off counter follows a shelf tap. What
   this block still holds is that nothing else leaves for the main site. */
ok("no absolute deep door is left to be tagged", deep.length === 0, deep);
var quick = (body.match(/<nav class="quick"[\s\S]*?<\/nav>/) || [""])[0];
var doors = (quick.match(/<a href="([^"]+)"/g) || []).map(function (a) {
  return a.slice(9, -1);
});
ok("three doors sit under the hand-off", doors.length === 3, doors);
/* 2026-12-18: the bot door now carries ?start=web_scan. A bare
   t.me/autocat_sol_ai_bot link arrives at the bot as a bare /start, which the
   funnel books as `direct` — the number it compares every campaign against —
   so the site's own doors name themselves. Same door, same destination. */
ok("the doors are the dev shelf, the risk read and the AI bot",
  JSON.stringify(doors.slice().sort()) === JSON.stringify(["/dev/", "/scan/", "https://t.me/autocat_sol_ai_bot?start=web_scan"].sort()), doors);
ok("every door is a plain link, not a hand-off button",
  !/<a href="[^"]+" class="btn/.test(quick), quick.slice(0, 120));
ok("the primary hand-off is one of them",
  outbound.indexOf("https://autocatsol.com/") !== -1);

var load = pageLoad({});
ok("a first load counts one ai_view", load.calls.fetch.length === 1 && /type=ai_view/.test(load.calls.fetch[0]), load.calls.fetch);

outbound.forEach(function (href, i) {
  var el = anchor(href);
  load.click({ target: el });
  var hashAt = href.indexOf("#");
  var want = hashAt === -1
    ? "https://autocatsol.com/?from=ai"
    : "https://autocatsol.com/?from=ai" + href.slice(hashAt);
  ok("outbound #" + (i + 1) + " (" + href + ") is tagged, fragment kept",
    el.getAttribute("href") === want, el.getAttribute("href"));
});
ok("one ai_cta beacon per outbound click", load.calls.beacon.length === outbound.length, load.calls.beacon.length);
ok("every beacon is the ai_cta type",
  load.calls.beacon.every(function (u) { return /\/api\/visit\?type=ai_cta$/.test(u); }), load.calls.beacon[0]);

/* already-tagged and internal links stay quiet */
var again = anchor("https://autocatsol.com/?from=ai#scanPanel");
var before = load.calls.beacon.length;
load.click({ target: again });
ok("an already-tagged deep link is not tagged twice",
  again.getAttribute("href") === "https://autocatsol.com/?from=ai#scanPanel", again.getAttribute("href"));
ok("but its click is still counted", load.calls.beacon.length === before + 1, load.calls.beacon.length);

var inner = anchor("#demo");
before = load.calls.beacon.length;
load.click({ target: inner });
ok("an in-page link is left alone", inner.getAttribute("href") === "#demo");
ok("an in-page click sends no beacon", load.calls.beacon.length === before, load.calls.beacon.length);

var navLink = anchor("https://autocatsol.com/ai.html");
before = load.calls.beacon.length;
load.click({ target: navLink });
ok("a link staying on ai.html is not counted",
  load.calls.beacon.length === before && navLink.getAttribute("href") === "https://autocatsol.com/ai.html");

/* a mid-page read that starts a second tab session counts nothing extra */
var quiet = pageLoad({ autocat_visit_ai: "1" });
ok("a second load in the same session sends no view", quiet.calls.fetch.length === 0, quiet.calls.fetch.length);

/* ------------------------------------------------------------------ */
/* 3. the real first screen at 375px (headless browser, opt-in)        */
/* ------------------------------------------------------------------ */
var PY = [
  "import json, sys",
  "from playwright.sync_api import sync_playwright",
  "url = 'file://' + sys.argv[1]",
  "out = []",
  "with sync_playwright() as p:",
  "    b = p.chromium.launch()",
  "    for h in (667, 812):",
  "        pg = b.new_page(viewport={'width': 375, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True)",
  "        pg.route('http://**', lambda r: r.abort())",
  "        pg.route('https://**', lambda r: r.abort())",
  "        pg.goto(url, wait_until='domcontentloaded')",
  "        pg.wait_for_timeout(700)",
  "        out.append(pg.evaluate('''(vh) => {",
  "          const rect = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return {top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right)}; };",
  "          const btn = document.querySelector('.btn-hub');",
  "          const r = btn.getBoundingClientRect();",
  "          const hit = document.elementFromPoint(Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2));",
  "          return {vh, hub: rect('.btn-hub'), ghost: rect('.hero-cta .btn-ghost'), h1: rect('.hero h1'),",
  "            doors: rect('.quick'), lang: rect('.hero-lang'),",
  "            scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,",
  "            covered: !(hit && hit.closest('a.btn-hub'))};",
  "        }''', h))",
  "        pg.close()",
  "    b.close()",
  "print(json.dumps(out))"
].join("\n");

if (process.env.AI_RENDER !== "1") {
  skip("real 375px first-screen render", "set AI_RENDER=1 (needs python3 + playwright)");
} else {
  var tmp = path.join(os.tmpdir(), "autocat-ai-fold-" + process.pid + ".py");
  fs.writeFileSync(tmp, PY);
  var res = cp.spawnSync("python3", [tmp, FILE], { encoding: "utf8", timeout: 120000 });
  try { fs.unlinkSync(tmp); } catch (e) { /* temp file, best effort */ }
  var shots = null;
  try { shots = JSON.parse((res.stdout || "").trim().split("\n").pop()); } catch (e) { shots = null; }
  if (!shots || !shots.length) {
    failures++;
    console.log("FAIL  the 375px render did not run -> " + ((res.stderr || "").trim().split("\n").pop() || "no output").slice(-300));
  } else {
    shots.forEach(function (s) {
      var h = s.vh;
      ok(h + "px: the primary hand-off is in the first screen",
        s.hub && s.hub.bottom <= h && s.hub.top >= 0, s.hub);
      ok(h + "px: the primary hand-off is inside the viewport width",
        s.hub && s.hub.left >= 0 && s.hub.right <= 375, s.hub);
      ok(h + "px: the secondary CTA is in the first screen too",
        s.ghost && s.ghost.bottom <= h, s.ghost);
      /* the 2026-12-10 pass put the three shelf doors above the paragraph so a
         phone shows all three without scrolling — that is the whole point of
         the edit, so it is measured rather than assumed */
      ok(h + "px: all three shelf doors are in the first screen",
        s.doors && s.doors.bottom <= h, s.doors);
      ok(h + "px: the Hindi and Q&A line follows them inside the first screen",
        s.lang && s.lang.bottom <= h, s.lang);
      ok(h + "px: nothing covers the button", s.covered === false);
      ok(h + "px: the page does not scroll sideways", s.scrollW <= s.clientW, [s.scrollW, s.clientW]);
    });
  }
}

console.log("\n" + (failures ? failures + " FAILED" : "ALL CHECKS PASSED" + (skipped ? " (" + skipped + " skipped)" : "")));
process.exit(failures ? 1 : 0);
