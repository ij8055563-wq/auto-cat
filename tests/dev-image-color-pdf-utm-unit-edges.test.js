#!/usr/bin/env node
/* =====================================================================
   Five /dev/ tools at the value a reader types while the page is watching,
   2026-12-12. Each one is a small contradiction between what the page
   promises and what it does at an edge, and each is fixed in the served
   page and pinned here:

     dev/image-compressor.html   the quality box: Number('') is 0, so an
                                 empty field fell to the bottom of the range
                                 and encoded at 10 — the smallest file the
                                 slider can make — for a reader who had
                                 simply cleared it. Nothing typed now means
                                 the default 80.
                                 Its ZIP names: a duplicate of a name that
                                 already ends in a counter was given a
                                 second one, so two photo-2.jpg files left
                                 as photo-2.jpg and photo-2-2.jpg. The
                                 counter continues instead.

     dev/color-converter.html    contrastRatio() measured the channels and
                                 ignored alpha, so #00000000 on white —
                                 invisible text — read 21:1, the ratio of
                                 black on white. A translucent colour is
                                 blended over white before it is measured,
                                 which is what the page's own FAQ already
                                 says it does.

     dev/pdf-merge.html          1-99 on a five-page file was clamped to 1-5
                                 without a word, and 1-3, 2-4 copied pages 2
                                 and 3 twice. A range that runs past the
                                 last page now says so under the box, a
                                 page that appears twice is copied once
                                 with a note saying which pages those were,
                                 and a range outside the file is named with
                                 the page count instead of "Those pages are
                                 outside this file".

     dev/utm-builder.html        https://user:pw@example.com/ was rebuilt as
                                 https://example.com/ with the sign-in gone
                                 and nothing said. parseUrl keeps it apart
                                 and the checks panel says it was left out —
                                 with the password masked, not printed.

     dev/unit-converter.html     -5 GB converted to -4.657 GiB and a whole
                                 table of negative sizes. A data size is a
                                 magnitude, so a negative byte count is now
                                 an error line; every other category keeps
                                 its sign (a temperature, a displacement).

   Every engine is cut out of the served file and run in a plain VM, the way
   dev-tools-defects and dev-bmi-loan-defects do it, and the unit converter's
   UI is booted against a stub DOM so the error is checked where it prints.
   0 browser runs, 0 network, 0 dependencies.

   Run:  node tests/dev-image-color-pdf-utm-unit-edges.test.js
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
function near(a, b, tol) {
  return typeof a === "number" && isFinite(a) && Math.abs(a - b) <= (tol === undefined ? 1e-6 : tol);
}
function read(file) { return fs.readFileSync(path.join(ROOT, file), "utf8"); }

/* Every inline script of a page, as text: a <script src> and a JSON-LD block
   are not JavaScript and are skipped. */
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

/* The block that exports `name`, run with the globals a page assumes. The
   newer engines hang off `root` (globalThis); pdf-merge hangs off `window`. */
function engine(file, name, extra) {
  const block = scripts(file).find(b => b.indexOf("root." + name + " =") !== -1 || b.indexOf("." + name + " =") !== -1);
  if (!block) throw new Error(file + " has no block exporting " + name);
  const sandbox = Object.assign({ URL, URLSearchParams, Date, Math, JSON }, extra || {});
  if (!sandbox.window) sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(block, sandbox, { filename: file });
  const found = sandbox[name] || (sandbox.window && sandbox.window[name]);
  if (!found) throw new Error(file + " did not export " + name);
  return found;
}

/* A stand-in element, enough for a page's own wiring. */
function element(id) {
  return {
    id, value: "", textContent: "", innerHTML: "", hidden: false, disabled: false, className: "",
    style: {}, appendChild() {}, removeChild() {}, addEventListener() {}, setAttribute() {},
    getAttribute() { return null; }, querySelectorAll() { return []; }, focus() {},
    classList: { add() {}, remove() {}, toggle() {} }
  };
}
function stubDoc(ids) {
  const nodes = {};
  ids.forEach(id => { nodes[id] = element(id); });
  return {
    nodes,
    getElementById(id) { if (!nodes[id]) nodes[id] = element(id); return nodes[id]; },
    createElement(tag) { return element("new:" + tag); },
    addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; },
    body: { appendChild() {} }
  };
}

/* ------------------------------------------------------------------ 1 */
console.log("\n== image-compressor: an empty quality box is the default, not the floor ==");
{
  const E = engine("dev/image-compressor.html", "ImageEngine");

  ok("an empty quality box is the default 80", E.clampQuality("") === 80, E.clampQuality(""));
  ok("so is a box holding only spaces", E.clampQuality("   ") === 80, E.clampQuality("   "));
  ok("so is a missing value", E.clampQuality(null) === 80 && E.clampQuality(undefined) === 80,
    [E.clampQuality(null), E.clampQuality(undefined)]);
  ok("a typed 0 is still the floor", E.clampQuality(0) === E.QUALITY_MIN && E.clampQuality("0") === E.QUALITY_MIN,
    [E.clampQuality(0), E.clampQuality("0")]);
  ok("5 is still the floor", E.clampQuality(5) === 10, E.clampQuality(5));
  ok("999 is still the ceiling", E.clampQuality(999) === 100, E.clampQuality(999));
  ok("a word is the default, not a crash", E.clampQuality("abc") === 80, E.clampQuality("abc"));
  ok("a slider value in the middle is kept", E.clampQuality("55") === 55 && E.clampQuality(62) === 62);
  ok("the range still starts at 10, so the floor is the bottom of the slider",
    E.QUALITY_MIN === 10 && E.QUALITY_DEFAULT === 80, [E.QUALITY_MIN, E.QUALITY_DEFAULT]);

  /* the ZIP names */
  const z = E.uniqueZipNames;
  ok("three files of one name become name, -2, -3",
    JSON.stringify(z(["a.jpg", "a.jpg", "a.jpg"])) === JSON.stringify(["a.jpg", "a-2.jpg", "a-3.jpg"]),
    z(["a.jpg", "a.jpg", "a.jpg"]));
  ok("two photo-2.jpg files become photo-2 and photo-3, not photo-2-2",
    JSON.stringify(z(["photo-2.jpg", "photo-2.jpg"])) === JSON.stringify(["photo-2.jpg", "photo-3.jpg"]),
    z(["photo-2.jpg", "photo-2.jpg"]));
  ok("no name in a set is a doubled suffix",
    z(["a-2.jpg", "a-2.jpg", "a-2.jpg"]).every(n => n.indexOf("-2-2") === -1), z(["a-2.jpg", "a-2.jpg", "a-2.jpg"]));
  ok("a counter already taken is stepped over",
    JSON.stringify(z(["a.jpg", "a-2.jpg", "a.jpg"])) === JSON.stringify(["a.jpg", "a-2.jpg", "a-3.jpg"]),
    z(["a.jpg", "a-2.jpg", "a.jpg"]));
  ok("a second pair of duplicates keeps counting",
    JSON.stringify(z(["photo.png", "photo.png", "photo-2.png", "photo-2.png"])) ===
      JSON.stringify(["photo.png", "photo-2.png", "photo-3.png", "photo-4.png"]),
    z(["photo.png", "photo.png", "photo-2.png", "photo-2.png"]));
  ok("every name in a set is different",
    new Set(z(["a.jpg", "a.jpg", "a-2.jpg", "a-2.jpg", "a-3.jpg", "a-3.jpg"])).size === 6);
  ok("an extension-less duplicate still gets a counter",
    JSON.stringify(z(["a", "a"])) === JSON.stringify(["a", "a-2"]), z(["a", "a"]));
  ok("an empty name still becomes a file name", z(["", "image.jpg"])[0] === "image.jpg", z(["", "image.jpg"]));
  ok("the page still asks the engine for the quality",
    read("dev/image-compressor.html").indexOf("E.clampQuality(el.quality.value)") !== -1);
}

/* ------------------------------------------------------------------ 2 */
console.log("\n== color-converter: #00000000 is not black ==");
{
  const E = engine("dev/color-converter.html", "ColorEngine");
  const P = s => E.parse(s);
  const ratio = (a, b) => E.contrastRatio(P(a), P(b));

  ok("fully transparent text on white is 1:1", near(ratio("#00000000", "#ffffff"), 1), ratio("#00000000", "#ffffff"));
  ok("fully transparent text on black is 1:1", near(ratio("#00000000", "#000000"), 1), ratio("#00000000", "#000000"));
  ok("a fully transparent background is the white page", near(ratio("#000000", "#FFFFFF00"), 21), ratio("#000000", "#FFFFFF00"));
  ok("black on white is still 21:1", near(ratio("#000000", "#ffffff"), 21), ratio("#000000", "#ffffff"));
  ok("white on black is still 21:1", near(ratio("#ffffff", "#000000"), 21), ratio("#ffffff", "#000000"));
  ok("half-transparent black on white is about 4:1", near(ratio("#00000080", "#ffffff"), 4.0, 0.05),
    ratio("#00000080", "#ffffff"));
  ok("a quarter-transparent black is lighter than half-transparent black, and both lighter than solid",
    ratio("#00000040", "#ffffff") < ratio("#00000080", "#ffffff") && ratio("#00000080", "#ffffff") < ratio("#000000", "#ffffff"),
    [ratio("#00000040", "#ffffff"), ratio("#00000080", "#ffffff")]);
  ok("the same colour above and below the threshold agrees",
    near(ratio("#00000000", "#ffffff"), ratio("#ffffff00", "#ffffff")), ratio("#ffffff00", "#ffffff"));
  ok("an opaque pair is untouched by the blending",
    near(ratio("#14F195", "#06040F"), 13.61, 0.01), ratio("#14F195", "#06040F"));
  ok("flatten() is the blending, and leaves an opaque colour alone",
    E.flatten(P("#00000000")).r === 255 && E.flatten(P("#14F195")).a === 1,
    [E.flatten(P("#00000000")), E.flatten(P("#14F195"))]);
  ok("flatten() takes the colour behind it", E.flatten(P("#00000000"), P("#FF0000")).r === 255 &&
    E.flatten(P("#00000080"), P("#000000")).r < 128, E.flatten(P("#00000080"), P("#000000")));
  ok("the best text colour on a transparent background is black, not white",
    E.readableOn(P("#00000000")) === "#000000", E.readableOn(P("#00000000")));
  ok("rgba() alpha is read the same way", near(ratio("rgba(0, 0, 0, 0)", "#ffffff"), 1), ratio("rgba(0, 0, 0, 0)", "#ffffff"));
  ok("the page's own panel blends before it measures",
    read("dev/color-converter.html").indexOf("E.flatten(bg, white)") !== -1 &&
    read("dev/color-converter.html").indexOf("E.flatten(fg, bgSolid)") !== -1);
}

/* ------------------------------------------------------------------ 3 */
console.log("\n== pdf-merge: a range says what it did ==");
{
  const pdf = engine("dev/pdf-merge.html", "AutoCatPdf", {
    TextEncoder, TextDecoder, Uint8Array, Promise, setTimeout,
    document: { addEventListener() {}, getElementById() { return null; }, querySelector() { return null; },
      querySelectorAll() { return []; }, createElement() { return { style: {}, classList: { add() {} }, appendChild() {} }; }, body: {} },
    navigator: {}
  });
  const R = pdf.parseRanges;

  ok("the old reading is unchanged",
    JSON.stringify(R("1-3, 5, 8-", 10).pages) === JSON.stringify([0, 1, 2, 4, 7, 8, 9]), R("1-3, 5, 8-", 10));
  ok("an exact range says nothing", R("1-3, 5, 8-", 10).notes.length === 0, R("1-3, 5, 8-", 10).notes);
  ok("the order typed is the order kept", JSON.stringify(R("5, 1", 10).pages) === JSON.stringify([4, 0]));

  const past = R("1-99", 5);
  ok("1-99 on a five-page file is still pages 1-5", JSON.stringify(past.pages) === JSON.stringify([0, 1, 2, 3, 4]), past.pages);
  ok("and the clamp is said out loud", past.notes.length === 1 && /1-99/.test(past.notes[0]) && /1-5/.test(past.notes[0]),
    past.notes);
  ok("nothing is refused for it", past.bad.length === 0, past.bad);

  const outside = R("10-20", 5);
  ok("10-20 on a five-page file takes nothing", outside.pages.length === 0, outside.pages);
  ok("and the token is named as the one that does not fit", JSON.stringify(outside.bad) === JSON.stringify(["10-20"]), outside.bad);

  const dup = R("1-3,2-4", 10);
  ok("1-3,2-4 is pages 1-4, each once", JSON.stringify(dup.pages) === JSON.stringify([0, 1, 2, 3]), dup.pages);
  ok("and the overlap is said out loud", dup.notes.length === 1 && /2-3/.test(dup.notes[0]) && /once/.test(dup.notes[0]),
    dup.notes);
  ok("one page typed twice is copied once, with a singular note",
    JSON.stringify(R("5, 5", 10).pages) === JSON.stringify([4]) && /Page 5 /.test(R("5, 5", 10).notes[0]),
    [R("5, 5", 10).pages, R("5, 5", 10).notes]);
  ok("no duplicates, no note", R("1-3, 5", 10).notes.length === 0, R("1-3, 5", 10).notes);
  ok("'all' is every page once", JSON.stringify(R("all", 3).pages) === JSON.stringify([0, 1, 2]) && R("all", 3).notes.length === 0);
  ok("an open range to the end needs no note", R("8-", 10).notes.length === 0 && R("8-", 10).pages.length === 3, R("8-", 10));
  ok("a backwards range is still refused", JSON.stringify(R("3-1", 5).bad) === JSON.stringify(["3-1"]));
  ok("a page outside the file is still refused", JSON.stringify(R("0, 11, x", 10).bad) === JSON.stringify(["0", "11", "x"]));
  ok("an empty box asks for nothing and says nothing",
    R("", 5).pages.length === 0 && R("", 5).bad.length === 0 && R("", 5).notes.length === 0);

  const page = read("dev/pdf-merge.html");
  ok("the box carries a note line of its own", page.indexOf('id="rangeHint"') !== -1);
  ok("the note is filled while the range is typed", page.indexOf("updateRangeHint()") !== -1 &&
    /ranges"\)\.addEventListener\("input", function \(\) \{\s*updateRangeHint\(\);/.test(page));
  ok("the extract button names the file's page count instead of a generic refusal",
    page.indexOf("this file has \" + f.pages") !== -1);
}

/* ------------------------------------------------------------------ 4 */
console.log("\n== utm-builder: a sign-in before the domain is dropped out loud ==");
{
  const E = engine("dev/utm-builder.html", "UTMEngine");
  const vals = { source: "google", medium: "cpc", campaign: "spring-sale" };

  const parsed = E.parseUrl("https://user:pw@example.com/sale?ref=x");
  ok("the address parses", parsed.ok === true);
  ok("the sign-in is kept apart", !!parsed.userinfo && parsed.userinfo.username === "user" &&
    parsed.userinfo.password === "pw", parsed.userinfo);
  ok("an address without one has no userinfo", E.parseUrl("https://example.com/sale").userinfo === null);

  const built = E.buildUrl("https://user:pw@example.com/sale?ref=x", vals);
  ok("the tagged link is built", built.ok === true, built);
  ok("and the sign-in is not in it", built.url.indexOf("user") === -1 && built.url.indexOf("pw@") === -1, built.url);
  ok("the address and its other parameter survive",
    built.url === "https://example.com/sale?ref=x&utm_source=google&utm_medium=cpc&utm_campaign=spring-sale", built.url);

  const warned = E.validate(vals, parsed);
  ok("the checks panel has a warning about it", warned.some(w => /sign-in/.test(w.text)), warned.map(w => w.text));
  ok("the warning says the link leaves it out", warned.some(w => /leaves it out/.test(w.text)), warned.map(w => w.text));
  ok("the password is masked, never printed", warned.every(w => w.text.indexOf("pw") === -1 && w.text.indexOf("••••") !== -1),
    warned.map(w => w.text));
  ok("the warning is a warning, not an error", warned.filter(w => /sign-in/.test(w.text)).every(w => w.level === "warn"));
  ok("an ordinary address gets no such warning",
    E.validate(vals, E.parseUrl("https://example.com/sale")).every(w => !/sign-in/.test(w.text)));
  ok("a username with no password is still named",
    /user@/.test(E.validate(vals, E.parseUrl("https://user@example.com/")).map(w => w.text).join(" ")),
    E.validate(vals, E.parseUrl("https://user@example.com/")).map(w => w.text));
  ok("the page shows the checks it is given",
    read("dev/utm-builder.html").indexOf("E.validate(vals, parsed)") !== -1);
}

/* ------------------------------------------------------------------ 5 */
console.log("\n== unit-converter: a size cannot be negative ==");
{
  const E = engine("dev/unit-converter.html", "UnitEngine");

  ok("a negative number is still read", E.parseNumber("-5") === -5, E.parseNumber("-5"));
  ok("a negative data size is refused", /cannot be negative/.test(E.magnitudeError("data", -5)), E.magnitudeError("data", -5));
  ok("zero is a size", E.magnitudeError("data", 0) === "" && E.magnitudeError("data", 1e15) === "");
  ok("a temperature below zero is not refused", E.magnitudeError("temperature", -40) === "");
  ok("a length keeps its sign", E.magnitudeError("length", -5) === "");
  ok("the arithmetic itself is untouched", E.convert("data", "gb", "gib", 5) === 5 * 1e9 / 1073741824 &&
    E.convert("data", "gb", "gib", -5) === -5 * 1e9 / 1073741824, E.convert("data", "gb", "gib", -5));
  ok("the data category is the one named", E.category("data") && E.category("data").name === "Data size");

  /* the page, booted with a stub DOM: where the message actually prints */
  const doc = stubDoc(["catTabs", "fromValue", "toValue", "fromUnit", "toUnit", "precision", "convLine",
    "unitBody", "catHint", "numNote", "baseNote", "status", "statusText", "btnSwap", "btnCopy"]);
  const win = {
    document: doc, setTimeout, clearTimeout, navigator: { clipboard: { writeText: () => Promise.resolve() } },
    addEventListener() {}
  };
  win.window = win;
  const sandbox = { window: win, document: doc, setTimeout, clearTimeout, Math, JSON, Number, parseFloat, parseInt, isFinite, String, Promise };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  scripts("dev/unit-converter.html").forEach(b => { try { vm.runInContext(b, sandbox, { filename: "unit-converter" }); } catch (e) { /* JSON-LD */ } });
  const conv = win.initUnitConverter(doc, win);
  ok("the page boots", !!conv && typeof conv.setCategory === "function");

  conv.setCategory("data");
  doc.nodes.fromValue.value = "-5";
  conv.typeInto("from");
  ok("a negative size is an error line, not a conversion", /cannot be negative/.test(doc.nodes.convLine.textContent),
    doc.nodes.convLine.textContent);
  ok("the table is emptied rather than filled with negative sizes",
    (doc.nodes.unitBody.innerHTML.match(/<tr/g) || []).length === 1, doc.nodes.unitBody.innerHTML.slice(0, 120));
  ok("no negative number is left in the table", doc.nodes.unitBody.innerHTML.indexOf("-") === -1,
    doc.nodes.unitBody.innerHTML.slice(0, 200));
  ok("the status pill says it was refused", doc.nodes.status.className.indexOf("bad") !== -1 &&
    /negative/.test(doc.nodes.statusText.textContent), [doc.nodes.status.className, doc.nodes.statusText.textContent]);
  ok("the result box does not receive a negative size", doc.nodes.toValue.value.indexOf("-") === -1,
    doc.nodes.toValue.value);

  doc.nodes.fromValue.value = "5";
  conv.typeInto("from");
  ok("a positive size converts again", /5 GB = 4.656612873 GiB/.test(doc.nodes.convLine.textContent),
    doc.nodes.convLine.textContent);
  ok("and the whole table comes back", (doc.nodes.unitBody.innerHTML.match(/<tr/g) || []).length === 12,
    (doc.nodes.unitBody.innerHTML.match(/<tr/g) || []).length);

  conv.setCategory("temperature");
  doc.nodes.fromValue.value = "-40";
  conv.typeInto("from");
  ok("minus forty still converts", /-40 °C = -40 °F/.test(doc.nodes.convLine.textContent),
    doc.nodes.convLine.textContent);
}

/* ------------------------------------------------------------------ 6 */
console.log("\n== the five pages are still one page each ==");
{
  const pages = ["dev/image-compressor.html", "dev/color-converter.html", "dev/pdf-merge.html",
    "dev/utm-builder.html", "dev/unit-converter.html"];
  pages.forEach(f => {
    const h = read(f);
    ok(f + " parses as one HTML document", h.indexOf("<!DOCTYPE html>") === 0 && h.trim().endsWith("</html>"));
    ok(f + " has no syntax error in its own inline scripts", (() => {
      try {
        scripts(f).forEach((src, i) => { new vm.Script(src, { filename: f + "#" + i }); });
        return true;
      } catch (e) { return false; }
    })());
  });
}

console.log("\n" + (failures === 0 ? "All checks passed." : failures + " check(s) failed."));
process.exit(failures === 0 ? 0 : 1);
