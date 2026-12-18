#!/usr/bin/env node
/* =====================================================================
   Eight /dev/ tools that were wrong at a value a reader actually types,
   2026-12-12. Each case came out of the unattended channel's static pass
   over the served HTML, and each is fixed in the page and pinned here:

     dev/markdown-preview.html            [![alt](img)](url) built an <a>
                                          inside an <a>, which a browser
                                          closes early, leaving the rest of
                                          the line as stray text. The label
                                          of a link is now rendered as a
                                          label: one anchor, to the outer
                                          address, with the image as a chip.
                                          This file also carries the repair
                                          of its own UI script: the sponsor
                                          row's injection on 2026-12-12
                                          landed inside the export template
                                          string and killed the whole block
                                          (see the note at the end).
     dev/pomodoro-timer.html              a block length changed while paused
                                          rewrote the block in progress — its
                                          progress, its remaining time and
                                          the minutes it banked — although
                                          the page says the change is for
                                          the next block; and a record dated
                                          yesterday took the task list down
                                          with it at midnight.
     dev/compound-interest-calculator.html  a chart label that rounded to a
                                          thousand of one unit printed it:
                                          $999,999 read "$1000K" and
                                          $999,999,999 read "$1000M".
     dev/tip-split-calculator.html        rounding each share up to a step
                                          larger than the share collected
                                          many times the bill with no word
                                          about it: 1.00 split ten ways at
                                          a 1.00 step collects 10.00.
     dev/utm-builder.html                 UTM_SOURCE from a partner's link is
                                          not utm_source to a report, and
                                          the builder appended the standard
                                          key beside it without a warning.
     dev/date-calculator.html             24-1-1 is the year 24, not 2024,
                                          and the page said nothing.
     dev/unit-converter.html              1,5 was read as 15: every comma was
                                          dropped, wherever it sat.
     dev/word-counter.html                1. Buy milk. 2. Call mom. counted
                                          four sentences: the list numbers
                                          closed sentences of their own.

   Every check cuts the engine out of the served file and runs it in a plain
   VM — no browser, no network, no dependencies.

   Run:  node tests/dev-tools-defects.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 300))); }
}

function read(file) { return fs.readFileSync(path.join(ROOT, file), "utf8"); }

/* Every inline script of a page, as text. A <script src> or a JSON-LD block is
   not JavaScript and is skipped. */
function scripts(file) {
  const h = read(file);
  const out = [];
  const re = /<script([^>]*)>([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(h))) {
    const attrs = m[1] || "";
    if (/\bsrc\s*=/.test(attrs)) continue;
    if (/type\s*=\s*["'](?!text\/javascript|module)/.test(attrs)) continue;
    out.push(m[2]);
  }
  return out;
}

/* The block that defines `exportName`, run with the globals a page assumes. */
function engine(file, exportName) {
  const block = scripts(file).find(b => b.indexOf("root." + exportName + " =") !== -1);
  if (!block) throw new Error(file + " has no block exporting " + exportName);
  const sandbox = { URL: URL, URLSearchParams: URLSearchParams, Date: Date, Math: Math, JSON: JSON };
  vm.createContext(sandbox);
  vm.runInContext(block, sandbox, { filename: file });
  return sandbox[exportName];
}

const hrefs = html => Array.from(html.matchAll(/<a\s[^>]*href="([^"]*)"/g)).map(m => m[1]);
const anchors = html => (html.match(/<a\s/g) || []).length;

/* ------------------------------------------------------------------ 1 */
console.log("\n== markdown-preview: a linked image is one link ==");
{
  const file = "dev/markdown-preview.html";
  const M = engine(file, "MarkdownEngine");
  const OUT = "https://example.com/page";
  const IMG = "https://cdn.example.com/badge.png";

  const linked = M.render("[![Build passing](" + IMG + ")](" + OUT + ")", {});
  ok("a linked image draws one anchor", anchors(linked.html) === 1, linked.html);
  ok("that anchor goes to the outer address", hrefs(linked.html)[0] === OUT, hrefs(linked.html));
  ok("no anchor is nested inside another", linked.html.indexOf("<a") === linked.html.lastIndexOf("<a"), linked.html);
  ok("the image address survives as the chip's tooltip", linked.html.indexOf('title="' + IMG + '"') !== -1, linked.html);
  ok("the alt text is still the visible label", linked.html.indexOf("Image: Build passing") !== -1, linked.html);

  const broken = M.render("[![alt](javascript:alert(1))](" + OUT + ")", {});
  ok("the image address is still checked when it sits in a link",
    broken.html.indexOf("javascript:") === -1 && anchors(broken.html) === 1, broken.html);

  const plain = M.render("![Standalone](" + IMG + ")", {});
  ok("an image on its own is still a link to the image", anchors(plain.html) === 1 && hrefs(plain.html)[0] === IMG, plain.html);
  ok("and says what the click does", plain.html.indexOf("opens the image; nothing loads here") !== -1, plain.html);

  const withText = M.render("[![alt](" + IMG + ") and a caption](" + OUT + ")", {});
  ok("a link label holding an image and words is one anchor", anchors(withText.html) === 1, withText.html);
  ok("the words stay inside that anchor", withText.html.indexOf("and a caption</a>") !== -1, withText.html);

  const auto = M.render("[<https://inner.example>](" + OUT + ")", {});
  ok("an autolink inside a link label does not nest either", anchors(auto.html) === 1, auto.html);
  ok("the outer address still wins", hrefs(auto.html)[0] === OUT, hrefs(auto.html));

  const ordinary = M.render("See [the **docs**](" + OUT + ") now.", {});
  ok("an ordinary link is untouched", anchors(ordinary.html) === 1 &&
    ordinary.html.indexOf("<strong>docs</strong>") !== -1, ordinary.html);

  const unsafe = M.render("[![alt](" + IMG + ")](" + "javascript:alert(1))", {});
  ok("a blocked outer link keeps its label and adds no anchor", anchors(unsafe.html) === 0, unsafe.html);
  ok("the page says the link was removed", unsafe.html.indexOf("link removed") !== -1, unsafe.html);

  ok("the syntax table documents the linked image",
    /Inside a link/.test(read(file)) && read(file).indexOf("[![alt](a.png)]") !== -1);
}

/* ------------------------------------------------------------------ 2 */
console.log("\n== pomodoro-timer: a length change reaches the next block only ==");
{
  const file = "dev/pomodoro-timer.html";
  const E = engine(file, "PomodoroEngine");
  const M = E.MINUTE;

  const s = E.createState({ focus: 25 });
  ok("a new block starts at 25 minutes", s.blockMs === 25 * M && s.remaining === 25 * M, [s.blockMs, s.remaining]);
  E.start(s, 0);
  E.pause(s, 5 * M);
  ok("five minutes into the block, twenty remain", E.remainingMs(s, 5 * M) === 20 * M);
  ok("the ring shows five of twenty-five used", Math.abs(E.progress(s, 5 * M) - 0.2) < 1e-9, E.progress(s, 5 * M));

  E.setConfig(s, { focus: 50 });
  ok("a paused block keeps its remaining time", E.remainingMs(s, 5 * M) === 20 * M, E.remainingMs(s, 5 * M));
  ok("and the length it is being measured against", s.blockMs === 25 * M, s.blockMs);
  ok("so the ring still says five of twenty-five used", Math.abs(E.progress(s, 5 * M) - 0.2) < 1e-9, E.progress(s, 5 * M));

  E.start(s, 10 * M);
  const done = E.complete(s, 30 * M);
  ok("the block banks the minutes it ran, not the new setting", done.minutes === 25 && s.focusedMs === 25 * M, [done.minutes, s.focusedMs]);
  ok("the next block is the new length", s.blockMs === 5 * M && s.remaining === 5 * M, [s.blockMs, s.remaining]);

  const next = E.complete; // a focus block after the break picks 50 up
  const b = E.createState({ focus: 25 });
  E.start(b, 0);
  E.setConfig(b, { focus: 50 });
  const info = E.complete(b, 25 * M);
  ok("a running block is not rewritten mid-flight either", info.minutes === 25 && b.blockMs === 5 * M, [info.minutes, b.blockMs]);

  const idle = E.createState({ focus: 25 });
  E.setConfig(idle, { focus: 50 });
  ok("an untouched button takes the new length at once", idle.blockMs === 50 * M && idle.remaining === 50 * M, [idle.blockMs, idle.remaining]);

  const long = E.createState({ focus: 25 });
  E.start(long, 0);
  E.pause(long, 0);
  E.setConfig(long, { focus: 40 });
  ok("a block paused before any work snaps to the new length", long.blockMs === 40 * M && long.remaining === 40 * M, [long.blockMs, long.remaining]);

  const shorter = E.createState({ focus: 25 });
  E.start(shorter, 0);
  E.pause(shorter, 5 * M);
  E.setConfig(shorter, { focus: 10 });
  ok("a shorter setting leaves a longer block alone", E.remainingMs(shorter, 5 * M) === 20 * M && shorter.blockMs === 25 * M);
  ok("its ring cannot go negative", E.progress(shorter, 95 * M) <= 1 && E.progress(shorter, 95 * M) >= 0, E.progress(shorter, 95 * M));

  /* ---- midnight ---- */
  const store = E.memoryStore();
  const tonight = new Date(2026, 11, 11, 23, 40).getTime();
  const afterMidnight = new Date(2026, 11, 12, 0, 10).getTime();
  E.writeDay(store, {
    date: E.todayKey(tonight), completed: 4, focusedMs: 100 * M,
    tasks: [{ id: "t1", text: "write the report", done: true }, { id: "t2", text: "call the bank", done: false }]
  });
  const today = E.readDay(store, tonight);
  ok("today's record keeps its count", today.completed === 4 && today.focusedMs === 100 * M, today);
  ok("and its tasks", today.tasks.length === 2 && today.tasks[0].text === "write the report", today.tasks);

  const tomorrow = E.readDay(store, afterMidnight);
  ok("after midnight the count starts again", tomorrow.completed === 0 && tomorrow.focusedMs === 0, tomorrow);
  ok("but the task list comes back", tomorrow.tasks.length === 2 && tomorrow.tasks[1].text === "call the bank", tomorrow.tasks);
  ok("with the ticks as they were", tomorrow.tasks[0].done === true && tomorrow.tasks[1].done === false, tomorrow.tasks);
  ok("the record is dated to the new day", tomorrow.date === E.todayKey(afterMidnight), tomorrow.date);

  const same = E.rollDay(today, tonight);
  ok("rollDay leaves a record of today alone", same === today);
  const rolled = E.rollDay(today, afterMidnight);
  ok("rollDay turns the counts over and keeps the tasks", rolled !== today && rolled.completed === 0 &&
    rolled.tasks.length === 2, rolled);

  E.writeDay(store, { date: E.todayKey(afterMidnight), completed: 1, focusedMs: 25 * M, tasks: [] });
  const emptyList = E.readDay(store, afterMidnight);
  ok("an emptied list stays empty", emptyList.tasks.length === 0 && emptyList.completed === 1, emptyList);

  const page = read(file);
  ok("the page rolls the day over before it paints or saves",
    page.indexOf("E.rollDay(day, Date.now())") !== -1 && /function save\(\) \{\s*syncDay\(\);/.test(page));
  ok("the settings line speaks for a paused timer too", page.indexOf("running or paused is not cut short") !== -1);
}

/* ------------------------------------------------------------------ 3 */
console.log("\n== compound-interest-calculator: a chart label never says 1000K ==");
{
  const file = "dev/compound-interest-calculator.html";
  const E = engine(file, "CompoundEngine");
  const at = units => E.shortMoney(Math.round(units * 100), "$");

  ok("$999 prints as dollars", at(999) === "$999", at(999));
  ok("$999,999 is a million, not a thousand thousands", at(999999) === "$1.0M", at(999999));
  ok("$999,999,999 is a billion", at(999999999) === "$1.0B", at(999999999));
  ok("exactly $1M", at(1000000) === "$1.0M", at(1000000));
  ok("$1,234.5 keeps one decimal", at(1234.5) === "$1.2K", at(1234.5));
  ok("$12,000 drops the decimal", at(12000) === "$12K", at(12000));
  ok("$999.99 rounds up into the next unit", at(999.99) === "$1.0K", at(999.99));
  ok("zero is zero", at(0) === "$0", at(0));
  ok("a negative balance keeps its sign", at(-999999) === "$-1.0M", at(-999999));
  ok("a trillion is a T", at(1e12) === "$1.0T", at(1e12));
  ok("no currency symbol is added when none is given",
    E.shortMoney(99999900, "") === "1.0M", E.shortMoney(99999900, ""));

  const bad = [];
  for (let i = 1; i <= 800; i++) {
    const units = i * 1234.567;                     // sweeps every boundary
    const label = E.shortMoney(Math.round(units * 100), "$");
    if (/^\-?\$?1000(\.0)?[KMB]$/.test(label.replace("$", ""))) bad.push([units, label]);
    if (/\$1,000[KMB]/.test(label)) bad.push([units, label]);
  }
  ok("no value in an eight-hundred-step sweep prints 1000 of a unit", bad.length === 0, bad.slice(0, 5));
  ok("the axis label function is the one the chart draws with",
    read(file).indexOf("shortMoney(max * ticks[i], symbol)") !== -1);
}

/* ------------------------------------------------------------------ 4 */
console.log("\n== tip-split-calculator: a step larger than the share is a warning ==");
{
  const file = "dev/tip-split-calculator.html";
  const E = engine(file, "TipEngine");

  const wide = E.compute({ bill: 1, people: 10, step: 1, symbol: "$" });
  const wideWarn = E.roundingWarning(wide);
  ok("1.00 split ten ways at a 1.00 step collects 10.00", wide.collected === 1000 && wide.extra === 900, [wide.collected, wide.extra]);
  ok("and that is warned about", !!wideWarn, wideWarn);
  ok("the warning counts the multiple", wideWarn.multiple === 10, wideWarn);
  ok("and the percentage", wideWarn.pct === 900, wideWarn);

  const dinner = E.compute({ bill: "85.50", people: 3, step: 1, tipPct: 18, taxPct: "8.875", symbol: "$" });
  ok("an ordinary dinner rounds up by a couple of dollars and is not warned about",
    dinner.extra > 0 && dinner.extra < 500 && E.roundingWarning(dinner) === null, [dinner.extra, E.roundingWarning(dinner)]);

  const double = E.compute({ bill: 1, people: 2, step: 1, symbol: "$" });
  ok("exactly double the bill is the line", !!E.roundingWarning(double) && E.roundingWarning(double).multiple === 2,
    E.roundingWarning(double));

  const exact = E.compute({ bill: 49500, people: 3, step: 100, symbol: "₩" });
  ok("a won bill that divides exactly is never warned about", exact.extra === 0 && E.roundingWarning(exact) === null, exact.extra);

  const empty = E.compute({ bill: 0, people: 2, step: 1, symbol: "$" });
  ok("a zero bill has nothing to warn about", E.roundingWarning(empty) === null);

  const page = read(file);
  ok("the page asks the engine", page.indexOf("E.roundingWarning(result)") !== -1);
  ok("the line turns into a warning when it fires", page.indexOf("hintline warn") !== -1 && /\.hintline\.warn\{/.test(page));
  ok("and points at the exact split and a smaller step",
    page.indexOf("Choose Exact, or a smaller step") !== -1);
  ok("the explanation says what the warning is for",
    page.indexOf("the table would collect ten times what is owed") !== -1);
}

/* ------------------------------------------------------------------ 5 */
console.log("\n== utm-builder: a capitalised UTM key is a second parameter ==");
{
  const file = "dev/utm-builder.html";
  const E = engine(file, "UTMEngine");
  const values = { source: "google", medium: "cpc", campaign: "launch" };

  const parsed = E.parseUrl("https://autocatsol.com/?UTM_SOURCE=facebook&aff=12");
  ok("the pasted address parses", parsed.ok === true, parsed);
  const warnings = E.validate(values, parsed);
  ok("the capitalised key is warned about", warnings.length === 1 && warnings[0].level === "warn", warnings);
  ok("the warning names both spellings", warnings.length === 1 &&
    warnings[0].text.indexOf("UTM_SOURCE") !== -1 && warnings[0].text.indexOf("utm_source") !== -1, warnings[0] && warnings[0].text);

  const built = E.buildUrl("https://autocatsol.com/?UTM_SOURCE=facebook&aff=12", values);
  ok("the builder would write both keys, which is the point of the warning",
    built.url.indexOf("UTM_SOURCE=facebook") !== -1 && built.url.indexOf("utm_source=google") !== -1, built.url);

  const clean = E.validate(values, E.parseUrl("https://autocatsol.com/?aff=12&lang=en"));
  ok("plain custom parameters are not warned about", clean.length === 0, clean);

  const lower = E.validate(values, E.parseUrl("https://autocatsol.com/?utm_source=facebook&aff=12"));
  ok("a lowercase utm_source is not a case clash", lower.length === 0, lower);

  const mixed = E.validate(values, E.parseUrl("https://autocatsol.com/?Utm_Medium=email"));
  ok("a mixed-case key is caught too", mixed.length === 1 && mixed[0].text.indexOf("Utm_Medium") !== -1, mixed);

  const page = read(file);
  ok("the parameter table labels the row instead of calling it a plain keep",
    page.indexOf("kept · wrong case") !== -1);
  ok("the explainer says parameter names are case-sensitive",
    page.indexOf("parameter names are case-sensitive") !== -1);
}

/* ------------------------------------------------------------------ 6 */
console.log("\n== date-calculator: 24-1-1 is the year 24 ==");
{
  const file = "dev/date-calculator.html";
  const E = engine(file, "DateEngine");

  const d = E.parse("24-1-1");
  ok("the two-digit year is still a date the page can compute", d && d.y === 24 && d.m === 1 && d.d === 1, d);
  ok("and is reported as a short year", E.shortYear("24-1-1") === 24, E.shortYear("24-1-1"));
  ok("a one-digit year is short too", E.shortYear("9-5-4") === 9, E.shortYear("9-5-4"));
  ok("four digits are fine", E.shortYear("2024-01-01") === null && E.shortYear("0024-01-01") === null);
  ok("a three-digit year is a real year, not a typo", E.shortYear("972-05-04") === null);
  ok("text that is not a date has no year", E.shortYear("next tuesday") === null && E.shortYear("") === null);
  ok("a missing year is not a short year", E.shortYear("-1-1") === null, E.shortYear("-1-1"));

  const page = read(file);
  ok("the page has a note to put this in", page.indexOf('id="yearNote"') !== -1);
  ok("the note is painted from the fields in view", page.indexOf("paintYearNote()") !== -1 &&
    page.indexOf("E.shortYear(input.value)") !== -1);
  ok("the note is hidden when nothing is short", /el\.yearNote\.hidden = lines\.length === 0/.test(page));
  ok("the guide says to write four digits", page.indexOf("Write the year in four digits") !== -1);
}

/* ------------------------------------------------------------------ 7 */
console.log("\n== unit-converter: 1,5 is one and a half ==");
{
  const file = "dev/unit-converter.html";
  const E = engine(file, "UnitEngine");

  ok("1,5 is 1.5", E.parseNumber("1,5") === 1.5, E.parseNumber("1,5"));
  ok("0,25 is a quarter", E.parseNumber("0,25") === 0.25, E.parseNumber("0,25"));
  ok("12,75 is 12.75", E.parseNumber("12,75") === 12.75, E.parseNumber("12,75"));
  ok("1,5e3 is 1500", E.parseNumber("1,5e3") === 1500, E.parseNumber("1,5e3"));
  ok("1,234 is a thousand", E.parseNumber("1,234") === 1234, E.parseNumber("1,234"));
  ok("1,234.5 is a thousand two hundred", E.parseNumber("1,234.5") === 1234.5, E.parseNumber("1,234.5"));
  ok("1,234,567 is a million", E.parseNumber("1,234,567") === 1234567, E.parseNumber("1,234,567"));
  ok("four digits after a comma are refused, not guessed", E.parseNumber("1,2345") === null, E.parseNumber("1,2345"));
  ok("a space inside a number is still refused", E.parseNumber("1 2") === null);
  ok("plain numbers and exponents are untouched", E.parseNumber("12.5") === 12.5 && E.parseNumber("1e9") === 1e9);
  ok("a negative keeps its sign", E.parseNumber("-3,5") === -3.5, E.parseNumber("-3,5"));

  ok("1,234 says which way it read the comma", /read as 1234/.test(E.commaNote("1,234")), E.commaNote("1,234"));
  ok("and offers the other reading", /1\.234/.test(E.commaNote("1,234")), E.commaNote("1,234"));
  ok("1,5 needs no note: only one reading is plausible", E.commaNote("1,5") === "", E.commaNote("1,5"));
  ok("1,234.5 needs none either", E.commaNote("1,234.5") === "", E.commaNote("1,234.5"));
  ok("no comma, no note", E.commaNote("1234") === "" && E.commaNote("") === "");

  const page = read(file);
  ok("the page shows the note", page.indexOf('id="numNote"') !== -1 && page.indexOf("E.commaNote(conf.value)") !== -1);
  ok("the guide explains the two readings", page.indexOf("A comma that groups three digits") !== -1);
}

/* ------------------------------------------------------------------ 8 */
console.log("\n== word-counter: a list number is not a sentence ==");
{
  const file = "dev/word-counter.html";
  const E = engine(file, "WordEngine");
  const s = t => E.summarize(t).sentences;

  ok("1. Buy milk. 2. Call mom. is two sentences", s("1. Buy milk. 2. Call mom.") === 2, s("1. Buy milk. 2. Call mom."));
  ok("one numbered item is one sentence", s("1. Buy milk.") === 1, s("1. Buy milk."));
  ok("three items are three", s("1. Buy milk. 2. Call mom. 3. Sleep.") === 3, s("1. Buy milk. 2. Call mom. 3. Sleep."));
  ok("a number inside a sentence still closes it", s("He scored 5. Then he left.") === 2, s("He scored 5. Then he left."));
  ok("a year at the start of a sentence is not a list number", s("2024. We shipped.") === 2, s("2024. We shipped."));
  ok("two-digit list numbers work", s("10. Ship it. 11. Sleep.") === 2, s("10. Ship it. 11. Sleep."));
  ok("a bulleted list counts once per item", s("- Buy milk.\n- Call mom.") === 2, s("- Buy milk.\n- Call mom."));
  ok("a number at the end of a line still ends a sentence", s("Buy milk. 2") === 2, s("Buy milk. 2"));
  ok("prose without numbers is unchanged", s("Buy milk. Call mom.") === 2, s("Buy milk. Call mom."));
  ok("abbreviations still do not close a sentence", s("Dr. Kim arrived.") === 1, s("Dr. Kim arrived."));
  ok("the word count is untouched", E.summarize("1. Buy milk. 2. Call mom.").words === 6,
    E.summarize("1. Buy milk. 2. Call mom.").words);
  ok("empty text is no sentences", s("") === 0 && s("   ") === 0);
  ok("punctuation alone is no sentences", s("...") === 0 && s("?!") === 0);
  ok("the rules table mentions the list number", read(file).indexOf("neither does a list number") !== -1);
}

/* ------------------------------------------------------------------ 9 */
console.log("\n== the eight pages still load ==");
{
  const pages = [
    "dev/markdown-preview.html", "dev/pomodoro-timer.html", "dev/compound-interest-calculator.html",
    "dev/tip-split-calculator.html", "dev/utm-builder.html", "dev/date-calculator.html",
    "dev/unit-converter.html", "dev/word-counter.html"
  ];
  pages.forEach(f => {
    const blocks = scripts(f);
    const broken = [];
    blocks.forEach((b, i) => {
      try { new vm.Script(b, { filename: f + " block " + i }); } catch (e) { broken.push(i + ": " + e.message); }
    });
    ok(f + ": every inline script parses", blocks.length > 0 && broken.length === 0, broken);
  });

  /* The 2026-12-12 repair itself: the sponsor row's injection put the card and
     its stylesheet in the middle of the export template's string literal, which
     ended the block with a SyntaxError and left the tool dead on the live site.
     The template is one line again, the card and the stylesheet are in the body,
     and the four desks appear once each in the card and once each in the footer. */
  const md = read("dev/markdown-preview.html");
  ok("the export template is one string again",
    md.indexOf("'</style>\\n</head>\\n<body>\\n<main>\\n' + result.html + '\\n</main>\\n</body>\\n</html>\\n';") !== -1);
  ok("the sponsor card is in the page body", (md.match(/class="fasttrade"/g) || []).length === 1 &&
    md.indexOf('<p class="next">Also in this pack: UTM builder · color converter.</p>') !== -1, (md.match(/class="fasttrade"/g) || []).length);
  ok("its stylesheet is in the body, so the footer chips are styled",
    (md.match(/\.ft-chip\{font-family:var\(--mono\)/g) || []).length === 1 && (md.match(/\.fasttrade\{/g) || []).length === 1);
  ok("the card still carries the four desks, once each",
    ["t.me/solana_trojanbot", "gmgn.ai/?ref=", "web3.okx.com/join/AUTOCAT", "bybit.com/invite?ref="]
      .every(href => (md.match(new RegExp(href.replace(/[.?]/g, "\\$&"), "g")) || []).length === 2), "card + chips");
  ok("no sponsored link is unlabelled", (md.match(/rel="sponsored noopener noreferrer"/g) || []).length === 8);
}

/* ------------------------------------------------------------------ 10 */
console.log("\n== the suite and its README ==");
{
  const readme = read("README.md");
  ok("README names this guard", /dev-tools-defects/.test(readme));
  const files = fs.readdirSync(path.join(ROOT, "tests")).filter(f => /\.test\.js$/.test(f));
  const pin = read("tests/dev-tool-edge-cases.test.js");
  const claimed = parseInt((pin.match(/the suite is (\d+) files/) || [])[1], 10);
  ok("the file count the other guard pins is the count on disk", claimed === files.length, [claimed, files.length]);
}

if (failures) {
  console.error("\n" + failures + " check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll eight fixes hold (nested image link, paused block length, chart label boundary, rounding warning, UTM case clash, short year, decimal comma, list number).");
