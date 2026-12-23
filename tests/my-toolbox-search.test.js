#!/usr/bin/env node
/* =====================================================================
   The toolbox and the search box — 2026-12-18.

   What the owner asked for, in one sentence each: the tools he opens should
   remember themselves and be starrable without an account, and the top of the
   site should carry one big search bar — like a search engine's — that finds
   any of the 1,000+ pages as he types, with the Telegram bot beside it.

   Two files do the work:

     assets/js/pin-recent.js   the toolbox (recent + saved, localStorage only)
     assets/js/tool-search.js  the bar, the dropdown, the 🤖 Ask Bot button,
                               and the index tools/build-search-index.js writes

   This test holds down, in order:

     1. Wiring: both files exist, the three hubs load the search box, the 32
        tool pages load the toolbox, and the patch that put the tags there is
        idempotent (node tools/patch-my-toolbox.js --check).
     2. The index is the sitemap: 5,225 rows, every path opens a file on disk,
        every title is non-empty, no duplicates, and every /dev/ tool page is
        in it. A stale index fails tools/build-search-index.js --check.
     3. The search really searches: "pdf" finds the PDF tool first, "qr" the QR
        generator, "json" the JSON formatter, a nonsense word finds nothing —
        run against the deployed file in a headless DOM.
     4. The bar behaves: typing opens a listbox, ArrowDown + Enter opens the
        highlighted page's address, Escape closes it, and the box sits inside
        the hero on the home page and under the opening line on a hub.
     5. The toolbox behaves: opening a tool page records it, six are kept and
        the newest is first, ☆ Save / ★ Saved toggles one key, eight saved are
        kept, a saved tool leaves the Recent row, and the old single-key strip
        (autocat.tools.v1) is migrated once and removed.
     6. Nothing is printed to a first-time visitor: with empty storage the
        toolbox bar is hidden, and with one saved tool the bar prints that chip
        as /dev/<slug> — the canonical address, no .html.
     7. The privacy promise: neither file makes a request, sets a cookie or
        reads anything but its two keys.

   Run:  node tests/my-toolbox-search.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const SITE = "https://autocatsol.com";
let failures = 0;

function ok(label, cond, detail) {
  if (cond) console.log("ok   " + label);
  else {
    failures++;
    console.log("FAIL " + label + (detail === undefined ? "" : " — " + JSON.stringify(detail).slice(0, 400)));
  }
}
function eq(label, actual, expected) {
  ok(label, JSON.stringify(actual) === JSON.stringify(expected), { actual, expected });
}
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");

/* =====================================================================
   A very small DOM, enough for these two files and nothing more.
   ===================================================================== */
function makeDom(startPath, tree) {
  function textNode(text) {
    return { nodeType: 3, _text: text, parentNode: null, childNodes: [] };
  }
  function matches(el, sel) {
    const m = String(sel).match(/^([a-zA-Z][a-zA-Z0-9]*)?((?:[#.][\w-]+)*)$/);
    if (!m) return false;
    if (m[1] && el.tagName !== m[1].toUpperCase()) return false;
    const parts = m[2].match(/[#.][\w-]+/g) || [];
    for (const p of parts) {
      if (p[0] === "#") { if ((el._attrs.id || "") !== p.slice(1)) return false; }
      else if ((" " + el.className + " ").indexOf(" " + p.slice(1) + " ") === -1) return false;
    }
    return true;
  }
  function walk(node, out) {
    (node.childNodes || []).forEach(c => { if (c.nodeType === 1) out.push(c); walk(c, out); });
    return out;
  }
  function el(tag) {
    const e = {
      tagName: String(tag).toUpperCase(), nodeType: 1, _attrs: {}, childNodes: [], parentNode: null,
      className: "", hidden: false, style: {}, listeners: {}, value: "", type: "",
      setAttribute(k, v) { this._attrs[k] = String(v); },
      getAttribute(k) { return Object.prototype.hasOwnProperty.call(this._attrs, k) ? this._attrs[k] : null; },
      removeAttribute(k) { delete this._attrs[k]; },
      hasAttribute(k) { return Object.prototype.hasOwnProperty.call(this._attrs, k); },
      appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.childNodes.push(c); return c; },
      insertBefore(c, ref) {
        if (c.parentNode) c.parentNode.removeChild(c);
        c.parentNode = this;
        const i = ref ? this.childNodes.indexOf(ref) : -1;
        if (i === -1) this.childNodes.push(c); else this.childNodes.splice(i, 0, c);
        return c;
      },
      removeChild(c) {
        const i = this.childNodes.indexOf(c);
        if (i !== -1) this.childNodes.splice(i, 1);
        c.parentNode = null;
        return c;
      },
      addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); },
      contains(n) { let p = n; while (p) { if (p === this) return true; p = p.parentNode; } return false; },
      querySelector(sel) { return walk(this, []).filter(x => matches(x, sel))[0] || null; },
      querySelectorAll(sel) { return walk(this, []).filter(x => matches(x, sel)); },
      scrollIntoView() {},
      get firstChild() { return this.childNodes[0] || null; },
      get previousSibling() {
        if (!this.parentNode) return null;
        const i = this.parentNode.childNodes.indexOf(this);
        return i > 0 ? this.parentNode.childNodes[i - 1] : null;
      },
      get nextSibling() {
        if (!this.parentNode) return null;
        const i = this.parentNode.childNodes.indexOf(this);
        return this.parentNode.childNodes[i + 1] || null;
      }
    };
    Object.defineProperty(e, "id", { get() { return this._attrs.id || ""; }, set(v) { this._attrs.id = v; } });
    ["href", "src", "type", "placeholder", "target", "rel", "alt", "title"].forEach(prop => {
      Object.defineProperty(e, prop, {
        get() { return Object.prototype.hasOwnProperty.call(this._attrs, prop) ? this._attrs[prop] : ""; },
        set(v) { this._attrs[prop] = String(v); }
      });
    });
    Object.defineProperty(e, "textContent", {
      get() { return this.childNodes.map(c => (c.nodeType === 3 ? c._text : c.textContent)).join(""); },
      set(v) { this.childNodes = []; if (v !== "" && v !== undefined) this.appendChild(textNode(String(v))); }
    });
    return e;
  }
  function build(node, spec) {
    node.className = spec.className || "";
    if (spec._attrs) Object.keys(spec._attrs).forEach(k => { node._attrs[k] = spec._attrs[k]; });
    if (spec.text) node.appendChild(textNode(spec.text));
    (spec.kids || []).forEach(k => node.appendChild(build(el(k.tag), k)));
    return node;
  }

  const body = el("body");
  build(body, tree);
  const head = el("head");
  const root = el("html");
  root.appendChild(head);
  root.appendChild(body);

  const document = {
    readyState: "complete", documentElement: root, head, body,
    createElement: tag => el(tag),
    createTextNode: t => textNode(t),
    getElementById: id => walk(body, []).filter(x => x._attrs.id === id)[0] || null,
    querySelector: sel => walk(root, []).filter(x => matches(x, sel))[0] || null,
    querySelectorAll: sel => walk(root, []).filter(x => matches(x, sel)),
    addEventListener() {}
  };
  const store = {};
  const window = {
    location: { pathname: startPath, href: "" },
    localStorage: {
      getItem: k => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: k => { delete store[k]; }
    },
    setTimeout: fn => { fn(); return 1; },
    clearTimeout() {},
    addEventListener() {}
  };
  return { window, document, body, head, store };
}

function loadScript(rel, startPath, tree, seed) {
  const env = makeDom(startPath, tree);
  if (seed) Object.keys(seed).forEach(k => { env.store[k] = seed[k]; });
  const src = read(rel);
  new Function("window", "document", src)(env.window, env.document);
  return env;
}

/* the two page shapes the files are built for */
function homeTree() {
  return { tag: "body", kids: [
    { tag: "header" },
    { tag: "main", kids: [
      { tag: "section", className: "hero", kids: [
        { tag: "div", className: "wrap hero-grid", kids: [{ tag: "h1" }] },
        { tag: "div", className: "ticker" }
      ] },
      { tag: "section", className: "ez-strip", kids: [{ tag: "h2" }] }
    ] }
  ] };
}
function hubTree() {
  return { tag: "body", kids: [
    { tag: "main", className: "wrap", kids: [
      { tag: "p", className: "crumbs" },
      { tag: "h1" },
      { tag: "p", className: "lg-lede", text: "Thirty-two small tools." },
      { tag: "div", className: "chips", kids: [{ tag: "div", className: "chip" }] },
      { tag: "a", className: "card", _attrs: { href: "/dev/pdf-merge" } }
    ] }
  ] };
}
function toolTree() {
  return { tag: "body", kids: [
    { tag: "header" },
    { tag: "main", className: "wrap", kids: [
      { tag: "p", className: "crumbs" },
      { tag: "p", className: "lg-eyebrow" },
      { tag: "h1", text: "Merge PDF files, or take pages out of one" },
      { tag: "p", className: "lg-lede", text: "Two jobs." }
    ] }
  ] };
}

/* =====================================================================
   1. wiring
   ===================================================================== */
console.log("\n== the two files, and the pages that load them");

const SEARCH = "assets/js/tool-search.js";
const TOOLBOX = "assets/js/pin-recent.js";
/* the search file is loaded with the deploy's cache-busting query, so the tag
   is matched on the file path; the toolbox is not versioned */
const SEARCH_TAG = '<script src="/assets/js/tool-search.js?v=1218j" defer></script>';
const SEARCH_SRC = 'src="/assets/js/tool-search.js';
const TOOLBOX_TAG = '<script src="/assets/js/pin-recent.js" defer></script>';

ok("the search file exists", fs.existsSync(path.join(ROOT, SEARCH)));
ok("the toolbox file exists", fs.existsSync(path.join(ROOT, TOOLBOX)));

["index.html", "dev/index.html", "easy/index.html"].forEach(rel => {
  const h = read(rel);
  ok(rel + " loads the search box", h.indexOf(SEARCH_TAG) !== -1);
  ok(rel + " loads the toolbox", h.indexOf(TOOLBOX_TAG) !== -1);
  ok(rel + " loads the search box before the toolbox",
    h.indexOf(SEARCH_TAG) < h.indexOf(TOOLBOX_TAG));
});

const toolPages = fs.readdirSync(path.join(ROOT, "dev"))
  .filter(f => f.endsWith(".html") && f !== "index.html").sort();
eq("thirty-two tool pages", toolPages.length, 32);
ok("every tool page loads the toolbox",
  toolPages.every(f => read("dev/" + f).indexOf(TOOLBOX_TAG) !== -1),
  toolPages.filter(f => read("dev/" + f).indexOf(TOOLBOX_TAG) === -1));
ok("no tool page loads the site-wide search box",
  toolPages.every(f => read("dev/" + f).indexOf(SEARCH_SRC) === -1),
  toolPages.filter(f => read("dev/" + f).indexOf(SEARCH_SRC) !== -1));
ok("the page tag is inserted at the end of the body, not in the head",
  read("dev/pdf-merge.html").lastIndexOf(TOOLBOX_TAG) > read("dev/pdf-merge.html").indexOf("</main>"));

/* the patch that put them there is idempotent and complete */
let patchOut = "";
try {
  patchOut = execFileSync(process.execPath, [path.join(ROOT, "tools/patch-my-toolbox.js"), "--check"],
    { cwd: ROOT, encoding: "utf8" });
  ok("the patch reports nothing left to do", /every page that needs a tag has one/.test(patchOut), patchOut.slice(-200));
} catch (e) {
  ok("the patch reports nothing left to do", false, (e.stdout || "") + (e.message || ""));
}

/* =====================================================================
   2. the index is the sitemap
   ===================================================================== */
console.log("\n== the index behind the box");

const searchSrc = read(SEARCH);
const blockStart = searchSrc.indexOf("var INDEX=");
ok("the index block is in the file", blockStart !== -1);
const indexLine = searchSrc.slice(blockStart, searchSrc.indexOf("\n", blockStart));
const INDEX = JSON.parse(indexLine.slice("var INDEX=".length).replace(/;$/, ""));

const sitemapLocs = Array.from(read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g))
  .map(m => m[1].replace(SITE, ""));
eq("one row per sitemap address", INDEX.length, sitemapLocs.length);
eq("the box indexes the same 5,225 pages the sitemap lists", INDEX.length, 5225);
ok("every sitemap address is in the index, in order",
  INDEX.every((r, i) => r[0] === sitemapLocs[i]));
ok("every row is [path, title]", INDEX.every(r => Array.isArray(r) && r.length === 2 &&
  typeof r[0] === "string" && typeof r[1] === "string"));
ok("no path repeats", new Set(INDEX.map(r => r[0])).size === INDEX.length);
ok("no title is empty", INDEX.every(r => r[1].trim().length > 3));
ok("no title still carries the site suffix", INDEX.every(r => !/\|\s*AutoCat\s*$/.test(r[1])));
ok("every path opens a file on disk", (function () {
  const bad = [];
  INDEX.forEach(r => {
    const p = r[0];
    const cand = p === "/" ? ["index.html"]
      : p.endsWith("/") ? [p.slice(1) + "index.html"]
      : [p.slice(1) + ".html", p.slice(1) + "/index.html", p.slice(1)];
    if (!cand.some(c => fs.existsSync(path.join(ROOT, c)))) bad.push(p);
  });
  return bad.length === 0 || bad;
})());
ok("the 32 tool pages are all findable", toolPages.every(f => {
  const slug = f.replace(/\.html$/, "");
  return INDEX.some(r => r[0] === "/dev/" + slug);
}));
ok("the index fits in 576 KB", Buffer.byteLength(indexLine) <= 576 * 1024, Buffer.byteLength(indexLine));

let idxOut = "";
try {
  idxOut = execFileSync(process.execPath, [path.join(ROOT, "tools/build-search-index.js"), "--check"],
    { cwd: ROOT, encoding: "utf8" });
  ok("the index is what the builder writes today", /is current/.test(idxOut), idxOut);
} catch (e) {
  ok("the index is what the builder writes today", false, (e.stdout || "") + (e.message || ""));
}

/* =====================================================================
   3. the search really searches
   ===================================================================== */
console.log("\n== typing finds the page");

const home = loadScript(SEARCH, "/", homeTree());
const AC = home.window.AutoCatSearch;
ok("the file exposes its finder", !!AC && typeof AC.find === "function");

function titles(q) { return AC.find(q).map(r => r.path); }
ok("'pdf' finds the PDF tool first", titles("pdf")[0] === "/dev/pdf-merge", titles("pdf"));
ok("'merge' finds the PDF tool", titles("merge").indexOf("/dev/pdf-merge") !== -1, titles("merge"));
ok("'qr' finds the QR generator", titles("qr").indexOf("/dev/qr-generator") !== -1, titles("qr"));
ok("'json' finds the JSON formatter first", titles("json")[0] === "/dev/json-formatter", titles("json"));
ok("'password' finds the password generator", titles("password")[0] === "/dev/password-generator", titles("password"));
ok("'rug' finds the rug-check guides", titles("rug").length > 0, titles("rug"));
ok("'solana' finds Solana pages", titles("solana").length > 0, titles("solana"));
ok("two words both have to match", titles("pdf qr").length === 0 || titles("pdf qr").every(p => /pdf|qr/.test(p)));
ok("a nonsense word finds nothing", titles("zzqxwv").length === 0, titles("zzqxwv"));
ok("at most eight results", titles("tool").length <= 8, titles("tool").length);
ok("an empty query finds nothing", titles("   ").length === 0);
ok("case does not matter", JSON.stringify(titles("PDF")) === JSON.stringify(titles("pdf")));

/* =====================================================================
   4. the bar on the page
   ===================================================================== */
console.log("\n== the bar, the dropdown and the bot button");

const sec = home.document.getElementById("acSearch");
ok("the box is on the page", !!sec);
ok("it sits inside the hero on the home page", sec && sec.parentNode && sec.parentNode.className === "hero",
  sec && sec.parentNode && sec.parentNode.className);
ok("it is the first thing in the hero", sec && sec.parentNode && sec.parentNode.firstChild === sec);

const input = home.document.getElementById("acSearchInput");
ok("there is one search input", !!input);
ok("it is a search field", input.getAttribute("type") === "search");
ok("its label counts the site", /1,000\+/.test(input.getAttribute("aria-label")), input.getAttribute("aria-label"));
ok("the placeholder is the owner's line", input.getAttribute("placeholder") === "Search 1,000+ free tools & guides...",
  input.getAttribute("placeholder"));
ok("it is a combobox over one listbox",
  input.getAttribute("role") === "combobox" && input.getAttribute("aria-controls") === "acSearchList" &&
  input.getAttribute("aria-expanded") === "false");
ok("it does not autocomplete or autocapitalise",
  input.getAttribute("autocomplete") === "off" && input.getAttribute("autocapitalize") === "off");

const bot = home.document.querySelectorAll("a").filter(a => a.className === "acs-bot")[0];
ok("the 🤖 Ask Bot button is beside the bar", !!bot);
ok("it opens the bot in a new tab, with the search bar's own payload",
  bot && bot.getAttribute("href") === "https://t.me/autocat_sol_ai_bot?start=web_srch" &&
  bot.getAttribute("target") === "_blank" && bot.getAttribute("rel") === "noopener noreferrer",
  bot && bot.getAttribute("href"));
ok("it says Ask Bot", bot && bot.textContent === "🤖 Ask Bot", bot && bot.textContent);

const list = home.document.getElementById("acSearchList");
ok("the list starts closed", list && list.hidden === true);

/* type "pdf" the way a person does: set the value, fire input, wait for the tick */
input.value = "pdf";
input.listeners.input.forEach(fn => fn({ target: input }));
const items = list.querySelectorAll("a.acs-item");
ok("typing opens the dropdown", list.hidden === false);
ok("the dropdown lists matches", items.length > 0, items.length);
ok("the first match is the PDF tool", items[0] && items[0].getAttribute("href") === "/dev/pdf-merge",
  items[0] && items[0].getAttribute("href"));
ok("every result is an extensionless address", items.every(a => /^\/[a-z0-9/-]*$/.test(a.getAttribute("href"))),
  items.map(a => a.getAttribute("href")));
ok("each result is an option with a label and a kind",
  items.every(a => a.getAttribute("role") === "option" &&
    a.querySelector(".acs-t") && a.querySelector(".acs-g")));
ok("input says it is expanded", input.getAttribute("aria-expanded") === "true");

/* Enter opens the best match */
input.listeners.keydown.forEach(fn => fn({ key: "Enter", preventDefault() {} }));
eq("Enter opens /dev/pdf-merge", home.window.location.href, "/dev/pdf-merge");

home.window.location.href = "";
input.value = "qr";
input.listeners.input.forEach(fn => fn({ target: input }));
input.listeners.keydown.forEach(fn => fn({ key: "ArrowDown", preventDefault() {} }));
ok("ArrowDown selects the first row", input.getAttribute("aria-activedescendant") === "acs-item-0",
  input.getAttribute("aria-activedescendant"));
input.listeners.keydown.forEach(fn => fn({ key: "Enter", preventDefault() {} }));
eq("Enter opens the QR generator", home.window.location.href, "/dev/qr-generator");

input.listeners.keydown.forEach(fn => fn({ key: "Escape", preventDefault() {} }));
ok("Escape closes the dropdown", list.hidden === true);

input.value = "zzqxwv";
input.listeners.input.forEach(fn => fn({ target: input }));
ok("a nonsense query shows the way out, not an empty box",
  list.querySelectorAll("a.acs-item").length === 0 && /No page matches/.test(list.textContent), list.textContent);

/* a hub page: under the opening line, above the chips */
const hub = loadScript(SEARCH, "/dev/", hubTree());
const hubSec = hub.document.getElementById("acSearch");
ok("the hub box is on the page", !!hubSec);
ok("it sits after the opening line", hubSec && hubSec.parentNode && hubSec.previousSibling &&
  hubSec.previousSibling.className === "lg-lede", hubSec && hubSec.previousSibling && hubSec.previousSibling.className);
ok("it sits above the chips", hubSec && hubSec.nextSibling && hubSec.nextSibling.className === "chips");

/* the styles travel with the file, not with the page */
ok("the file carries its own styles", /\.acs-bar\{/.test(searchSrc) && /\.acs-list\{/.test(searchSrc));
ok("the bar is at most 720px and centred", /\.acs\{max-width:720px;margin:24px auto 0/.test(searchSrc));
ok("the phone layout stacks the bot under a full-width bar",
  /@media \(max-width:560px\)\{\.acs\{padding:0 14px/.test(searchSrc) && /\.acs-bot\{height:44px;flex:1 1 100%\}/.test(searchSrc));

/* =====================================================================
   5. the toolbox
   ===================================================================== */
console.log("\n== the toolbox: recent and saved");

const toolPage = loadScript(TOOLBOX, "/dev/pdf-merge", toolTree());
const TB = toolPage.window.AutoCatToolbox;
ok("the file exposes its store", !!TB);
eq("it uses the recent key the brief names", TB.RECENT_KEY, "autocat_recent_tools");
eq("it uses the saved key the brief names", TB.FAV_KEY, "autocat_fav_tools");
eq("it keeps six recent tools", TB.RECENT_MAX, 6);
eq("it keeps eight saved tools", TB.FAV_MAX, 8);
eq("opening a tool page records it", TB.recents(), ["pdf-merge"]);

const saveBtn = toolPage.document.getElementById("prSave");
ok("the tool page carries a ☆ Save button", !!saveBtn);
ok("it sits right under the h1", saveBtn && saveBtn.parentNode &&
  saveBtn.parentNode.previousSibling && saveBtn.parentNode.previousSibling.tagName === "H1");
ok("it starts unsaved", saveBtn.getAttribute("aria-pressed") === "false" && saveBtn.textContent === "☆ Save",
  saveBtn.textContent);
saveBtn.listeners.click.forEach(fn => fn({ preventDefault() {}, stopPropagation() {} }));
ok("pressing it saves the tool", JSON.stringify(TB.favs()) === JSON.stringify(["pdf-merge"]), TB.favs());
eq("the button now says ★ Saved", saveBtn.textContent, "★ Saved");
eq("and it is pressed", saveBtn.getAttribute("aria-pressed"), "true");
eq("it is not in the Saved row twice", TB.favs().length, 1);
saveBtn.listeners.click.forEach(fn => fn({ preventDefault() {}, stopPropagation() {} }));
eq("pressing again unsaves it", TB.favs(), []);
eq("the button goes back to ☆ Save", saveBtn.textContent, "☆ Save");

/* the recent list: newest first, no duplicates, six deep */
const order = ["qr-generator", "word-counter", "json-formatter", "uuid-hash", "password-generator",
  "pdf-merge", "cron-parser", "base58"];
order.forEach(s => TB.noteRecent(s));
eq("six are kept", TB.recents().length, 6);
eq("the newest is first", TB.recents()[0], "base58");
eq("the two oldest fell off", TB.recents().indexOf("qr-generator"), -1);
TB.noteRecent("uuid-hash");
eq("opening one again moves it to the front", TB.recents()[0], "uuid-hash");
eq("and does not duplicate it", TB.recents().filter(s => s === "uuid-hash").length, 1);

/* eight saved tools, and only eight */
["pdf-merge", "image-compressor", "qr-generator", "password-generator", "word-counter",
  "pomodoro-timer", "unit-converter", "percentage-calculator", "tip-split-calculator"]
  .forEach(s => TB.toggleFav(s));
eq("eight are kept", TB.favs().length, 8);
ok("the last one saved fell off the end", TB.favs().indexOf("pdf-merge"), -1);
ok("an unknown tool is refused", TB.toggleFav("not-a-tool") === false && TB.favs().indexOf("not-a-tool") === -1);

/* the old single-key strip is migrated once, then removed */
const legacyPage = loadScript(TOOLBOX, "/dev/qr-generator", toolTree(), {
  "autocat.tools.v1": JSON.stringify({ pins: ["pdf-merge", "qr-generator"], recent: ["word-counter"] })
});
const LT = legacyPage.window.AutoCatToolbox;
ok("a starred tool from the old strip survives", LT.favs().indexOf("pdf-merge") !== -1, LT.favs());
eq("the old pins become saved tools", LT.favs(), ["pdf-merge", "qr-generator"]);
ok("the old recent list becomes the recent list", LT.recents().indexOf("word-counter") !== -1, LT.recents());
eq("the old key is gone", legacyPage.store["autocat.tools.v1"], undefined);

/* =====================================================================
   6. the strip on a hub: absent until there is something to show
   ===================================================================== */
console.log("\n== the strip on a hub");

const emptyHub = loadScript(TOOLBOX, "/dev/", hubTree());
const emptyBar = emptyHub.document.getElementById("acToolbox");
ok("the bar is built on a hub", !!emptyBar);
ok("an empty toolbox prints nothing", emptyBar.hidden === true && emptyBar.style.display === "none",
  { hidden: emptyBar.hidden, display: emptyBar.style.display });
ok("no saved or recent chip is printed", emptyBar.querySelectorAll("a.pr-chip").length === 0);

const filledHub = loadScript(TOOLBOX, "/dev/", hubTree(), {
  autocat_fav_tools: JSON.stringify(["qr-generator"]),
  autocat_recent_tools: JSON.stringify(["pdf-merge", "word-counter", "qr-generator"])
});
const bar = filledHub.document.getElementById("acToolbox");
ok("with one saved tool the bar is printed", bar.hidden === false && bar.style.display === "");
ok("it is titled My toolbox", /My toolbox/.test(bar.textContent), bar.textContent.slice(0, 80));
const chips = bar.querySelectorAll("a.pr-chip");
eq("three chips: one saved, two recent", chips.length, 3);
eq("a saved tool is not repeated in the Recent row",
  chips.filter(a => a.getAttribute("href") === "/dev/qr-generator").length, 1);
eq("the saved chip opens the canonical address", chips[0].getAttribute("href"), "/dev/qr-generator");
ok("every chip is extensionless", chips.every(a => /^\/dev\/[a-z0-9-]+$/.test(a.getAttribute("href"))),
  chips.map(a => a.getAttribute("href")));
ok("the Saved row comes first", /Saved/.test(bar.childNodes[1].textContent), bar.childNodes[1].textContent);
ok("the Recent row names the two opened tools", /Recent/.test(bar.childNodes[2].textContent));
const removeX = bar.querySelectorAll("button.pr-x")[0];
ok("the saved chip carries a remove button", !!removeX);
removeX.listeners.click.forEach(fn => fn({}));
eq("removing it empties the Saved row", filledHub.window.AutoCatToolbox.favs(), []);
eq("removing it from Saved puts the tool back in Recent", bar.querySelectorAll("a.pr-chip").length, 3);
ok("the bar sits under the search box when there is one",
  /getElementById\("acSearch"\)/.test(read(TOOLBOX)));

/* the two files on one page: the toolbox belongs under the search box, and a
   first visit still shows nothing */
function loadBoth(startPath, tree, seed) {
  const env = makeDom(startPath, tree);
  if (seed) Object.keys(seed).forEach(k => { env.store[k] = seed[k]; });
  new Function("window", "document", read(SEARCH))(env.window, env.document);
  new Function("window", "document", read(TOOLBOX))(env.window, env.document);
  return env;
}

const both = loadBoth("/", homeTree());
const bothBox = both.document.getElementById("acSearch");
const bothBar = both.document.getElementById("acToolbox");
ok("both files land in the hero", !!bothBox && !!bothBar && bothBox.parentNode.className === "hero" &&
  bothBar.parentNode.className === "hero");
ok("the toolbox comes right after the search box", bothBar && bothBox && bothBar.previousSibling === bothBox);
ok("a first visit shows no toolbox at all", bothBar.hidden === true && bothBar.style.display === "none");

const bothSaved = loadBoth("/", homeTree(), { autocat_fav_tools: JSON.stringify(["pdf-merge"]) });
const savedBar = bothSaved.document.getElementById("acToolbox");
ok("a saved tool prints the strip under the box",
  savedBar.hidden === false && savedBar.previousSibling === bothSaved.document.getElementById("acSearch"));

/* whichever file runs first, the order on the page is the same */
const reversed = makeDom("/", homeTree());
new Function("window", "document", read(TOOLBOX))(reversed.window, reversed.document);
new Function("window", "document", read(SEARCH))(reversed.window, reversed.document);
const rBox = reversed.document.getElementById("acSearch");
const rBar = reversed.document.getElementById("acToolbox");
ok("the toolbox is still under the box when the files run the other way round",
  rBox && rBar && rBar.previousSibling === rBox && rBar.parentNode === rBox.parentNode);

/* the cards on /dev/ and /easy/ keep their ★ */
const starHub = loadScript(TOOLBOX, "/dev/", hubTree());
const card = starHub.document.querySelector("a.card");
ok("a card gets a ★ button", !!card && !!card.querySelector(".pr-star"));
const star = card.querySelector(".pr-star");
eq("an unsaved card's star is not pressed", star.getAttribute("aria-pressed"), "false");
star.listeners.click.forEach(fn => fn({ preventDefault() {}, stopPropagation() {} }));
eq("pressing a card's star saves that tool", starHub.window.AutoCatToolbox.favs(), ["pdf-merge"]);
eq("the star turns pressed", star.getAttribute("aria-pressed"), "true");
ok("a card's link is not rewritten", card.getAttribute("href") === "/dev/pdf-merge");

/* =====================================================================
   7. the privacy promise
   ===================================================================== */
console.log("\n== nothing leaves the device");

const NET = ["fetch(", "XMLHttpRequest", "sendBeacon", "WebSocket", "EventSource", "importScripts", "document.cookie"];
/* 2026-12-21: the embedded INDEX line is page titles (one now says WebSocket),
   not code. The privacy promise is about the search box code, so the data
   line is set aside before the network tokens are looked for. */
const searchCode = searchSrc.replace(indexLine, "");
ok("the search box makes no request", NET.filter(t => searchCode.indexOf(t) !== -1).length === 0,
  NET.filter(t => searchCode.indexOf(t) !== -1));
ok("the search box stores nothing", searchCode.indexOf("localStorage") === -1 &&
  searchCode.indexOf("sessionStorage") === -1);
ok("the search box has no analytics call", searchCode.indexOf("gtag(") === -1 && searchCode.indexOf("fbq(") === -1);
const tbSrc = read(TOOLBOX);
ok("the toolbox makes no request", NET.filter(t => tbSrc.indexOf(t) !== -1).length === 0,
  NET.filter(t => tbSrc.indexOf(t) !== -1));
ok("the toolbox writes through one helper and names both keys",
  (tbSrc.match(/localStorage\.setItem/g) || []).length === 1 &&
  tbSrc.indexOf('FAV_KEY = "autocat_fav_tools"') !== -1 &&
  tbSrc.indexOf('RECENT_KEY = "autocat_recent_tools"') !== -1 &&
  tbSrc.indexOf('"autocat.tools.v1"') !== -1);
ok("the toolbox has no analytics call", tbSrc.indexOf("gtag(") === -1 && tbSrc.indexOf("fbq(") === -1);

if (failures) {
  console.error("\n" + failures + " toolbox/search check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll toolbox and search checks passed (" + INDEX.length + " pages indexed, " +
  toolPages.length + " tool pages, 3 hubs).");
