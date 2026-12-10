#!/usr/bin/env node
/* =====================================================================
   Tests for the Night Shift Meme Gallery clock.

   Half of the frames carry the time inside the artwork (the big white
   4:00 AM / 4:30 AM headline), the rest get it as a CSS overlay. This
   test keeps the two paths from drifting: every card must show a time
   exactly once, the overlay must agree with the caption, and a card
   whose art already has the clock must never get a second one on top.

   Run:  node tests/meme-time.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");

var html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

var failures = 0;
function check(label, actual, expected) {
  var ok = actual === expected;
  if (!ok) failures++;
  console.log((ok ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) +
    (ok ? "" : " (expected " + JSON.stringify(expected) + ")"));
}

/* ---- the gallery, cut out of the one page ---- */
var start = html.indexOf('<div class="memes">');
var end = html.indexOf('<p class="memes-note', start);
check("index.html carries the meme gallery", start !== -1 && end > start, true);
var gallery = html.slice(start, end);

var cards = gallery.split('<figure class="meme reveal"').slice(1).map(function (chunk) {
  var img = chunk.match(/src="(autocat_meme_\d+\.png)"/);
  var caption = chunk.match(/<p>([\s\S]*?)<\/p>/);
  var overlay = chunk.match(/<span class="meme-time"([^>]*)>([\s\S]*?)<\/span>/);
  var art = chunk.match(/data-time-art="([^"]+)"/);
  return {
    file: img ? img[1] : "(no image)",
    caption: caption ? caption[1].replace(/&amp;/g, "&").trim() : "",
    overlay: overlay ? overlay[2].trim() : null,
    overlayAttrs: overlay ? overlay[1] : "",
    art: art ? art[1].trim() : null
  };
});

check("the gallery holds every meme frame", cards.length, 13);

/* ---- the clock itself: HH:MM AM/PM, at the head of the caption ---- */
var TIME = /^(\d{1,2}):(\d{2}) (AM|PM)/;
function normalise(t) {                       /* 3:47 AM and 03:47 AM are one time */
  var m = String(t).trim().match(TIME);
  return m ? parseInt(m[1], 10) + ":" + m[2] + " " + m[3] : null;
}

var overlays = 0, baked = 0;
cards.forEach(function (card) {
  var capTime = normalise(card.caption);
  check(card.file + " caption opens with a time", capTime !== null, true);
  check(card.file + " shows the time exactly once", (card.overlay !== null) !== (card.art !== null), true);

  if (card.overlay !== null) {
    overlays++;
    check(card.file + " overlay matches its caption", normalise(card.overlay), capTime);
    check(card.file + " overlay is hidden from screen readers (the caption repeats it)",
      /aria-hidden="true"/.test(card.overlayAttrs), true);
  } else {
    baked++;
    check(card.file + " artwork clock matches its caption", normalise(card.art), capTime);
  }
});

check("frames that needed an overlay got one", overlays, 3);
check("frames with the clock in the art stay untouched", baked, 10);

/* ---- the exact request: the top row was the row without a time ---- */
var byFile = {};
cards.forEach(function (c) { byFile[c.file] = c; });
check("MEME 01 gets 3:47 AM on the image", byFile["autocat_meme_01.png"] && byFile["autocat_meme_01.png"].overlay, "3:47 AM");
check("MEME 02 gets 3:52 AM on the image", byFile["autocat_meme_02.png"] && byFile["autocat_meme_02.png"].overlay, "3:52 AM");
check("MEME 03 gets 3:56 AM on the image", byFile["autocat_meme_03.png"] && byFile["autocat_meme_03.png"].overlay, "3:56 AM");

/* ---- the overlay has to actually draw like the baked frames ---- */
check(".meme is a query container for the cqw type size",
  /\.meme\{[^}]*container-type:inline-size/.test(html), true);
var rule = html.match(/\.meme-time\{[\s\S]*?\n  \}/);
check(".meme-time rule exists", !!rule, true);
if (rule) {
  check(".meme-time sits over the frame", /position:absolute/.test(rule[0]), true);
  check(".meme-time does not eat the hover", /pointer-events:none/.test(rule[0]), true);
  check(".meme-time is heavy white type", /font-weight:900/.test(rule[0]) && /color:#fff/.test(rule[0]), true);
  check(".meme-time scales with the card", /cqw/.test(rule[0]), true);
}

if (failures) {
  console.error("\n" + failures + " check(s) failed");
  process.exit(1);
}
console.log("\nAll meme-time checks passed.");
