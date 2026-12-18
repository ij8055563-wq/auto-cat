#!/usr/bin/env node
/* =====================================================================
   The instant try bar on /easy/ — shipped 2026-12-15.

   The page is a Meta landing (campaign 15 December), and the brief that
   built it asked for one thing above the fold: a visitor who arrives from
   an ad should finish a job before scrolling, instead of hunting through
   twelve cards and bouncing. So a password is made in the tab in one
   press, and three pills open the three jobs people come for.

   What this holds down:

     1. It sits under the h1, above the lede, the chips and the cards —
        i.e. on the first screen of a phone, not below it.
     2. One press makes a 16-character password from the browser's own
        random source. Nothing is drawn before the press, nothing is sent,
        nothing is stored. A browser with no random source gets no
        password and no event, rather than an empty box.
     3. ToolRun goes out once per press, through the pixel block in the
        head. Never on load: a page open must not be counted as a tool use,
        or the rate the campaign is judged on would be 100% by construction.
     4. The page still fetches nothing (the /easy/ promise, and the check
        in easy-hub.test.js), still carries the five script blocks it had,
        and still carries the twelve cards.
     5. Both languages, a 320px phone, and every pill points at a page that
        exists on disk.

   The widget script is pulled out of the page and run in a stub DOM, so
   what is proven is the behaviour, not a string in the file.

   Run:  node tests/easy-quick-try.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var nodeCrypto = require("crypto");

var ROOT = path.join(__dirname, "..");
var POOL = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*-_=+?";
var MARKER = "/* ---- the instant try bar";

var failures = 0;
function ok(label, cond, extra) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label +
    (cond || extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400)));
}
function count(hay, needle) { return hay.split(needle).length - 1; }

var easy = fs.readFileSync(path.join(ROOT, "easy", "index.html"), "utf8");

/* ---------- the block as it stands in the page ---------- */
var at = easy.indexOf(MARKER);
var end = at === -1 ? -1 : easy.indexOf("</script>", at);
var widget = at === -1 || end === -1 ? "" : easy.slice(at, end);
ok("the widget script is in the page", widget.length > 500, widget.length);

var markupStart = easy.indexOf('<div class="quicktry"');
var markupEnd = easy.indexOf("</div>\n\n  <p class=\"lg-lede\">");
var block = markupStart === -1 ? "" : easy.slice(markupStart, markupEnd + 6);
ok("the bar's markup is in the page", block.length > 400, block.length);

/* ---------- 1. it is above the fold ---------- */
console.log("\n== above the fold ==");
ok("the bar sits under the h1", markupStart > easy.indexOf("</h1>"));
ok("the bar sits above the lede, so it comes before the explanation",
  markupStart < easy.indexOf('class="lg-lede"'));
ok("the bar sits above the chips", markupStart < easy.indexOf('class="chips"'));
ok("the bar sits above the thirteen cards", markupStart < easy.indexOf('<div class="grid">'));
ok("the bar is above the three-step how-to", markupStart < easy.indexOf('class="steps"'));
ok("the bar is the page's own section, not a new heading level",
  compressed(block).indexOf("<h1") === -1 && compressed(block).indexOf("<h2") === -1);
function compressed(s) { return s.replace(/\s+/g, " "); }

/* ---------- 2. one press, made inside the tab ---------- */
console.log("\n== the press ==");
ok("the button is a real button, not a link to another page",
  block.indexOf('<button type="button" class="qt-go" id="qtGo">') !== -1);
ok("the answer lands in an output element that a screen reader announces",
  block.indexOf('<output class="qt-out" id="qtPw" aria-live="polite">') !== -1);
ok("the copy button is hidden until there is something to copy",
  block.indexOf('class="qt-copy" id="qtCopy" hidden') !== -1);

/* ---------- 3. the behaviour, executed in a stub DOM ---------- */
function el(id) {
  return {
    id: id, textContent: "", className: "", hidden: id === "qtCopy",
    attrs: {}, listeners: {},
    addEventListener: function (t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); },
    setAttribute: function (k, v) { this.attrs[k] = String(v); },
    getAttribute: function (k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; },
    click: function () { (this.listeners.click || []).forEach(function (fn) { fn({}); }); }
  };
}
function run(opts) {
  opts = opts || {};
  var ids = { langEn: el("langEn"), langKo: el("langKo"), qtGo: el("qtGo"), qtPw: el("qtPw"), qtCopy: el("qtCopy") };
  var sent = [];
  var win = { acToolRun: function (name) { sent.push(name); },
    getSelection: function () { return { removeAllRanges: function () {}, addRange: function () {} }; } };
  if (opts.crypto !== false) win.crypto = nodeCrypto.webcrypto;
  if (opts.hook === false) delete win.acToolRun;
  var selected = 0;
  var doc = {
    documentElement: { getAttribute: function (k) { return k === "lang" ? (opts.lang || "en") : null; } },
    getElementById: function (id) { return Object.prototype.hasOwnProperty.call(ids, id) ? ids[id] : null; },
    createRange: function () { return { selectNodeContents: function () { selected++; } }; },
    execCommand: function (cmd) { return cmd === "copy" && opts.clipboard !== false; }
  };
  var nav = {
    clipboard: {
      writeText: function () {
        if (opts.clipboard === "reject") {
          return { then: function (ok, no) { no(new Error("not allowed")); } };
        }
        return { then: function (ok) { ok(); } };
      }
    }
  };
  if (opts.clipboard === "absent") nav = {};
  new Function("window", "document", "navigator", widget)(win, doc, nav);
  return { ids: ids, sent: sent, selected: function () { return selected; } };
}

var env = run();
ok("nothing is sent when the page opens", env.sent.length === 0, env.sent);
ok("nothing is on screen when the page opens",
  env.ids.qtPw.textContent === "" && env.ids.qtPw.className === "", [env.ids.qtPw.textContent, env.ids.qtPw.className]);
ok("the copy button is still hidden when the page opens", env.ids.qtCopy.hidden === true);

env.ids.qtGo.click();
var pw = env.ids.qtPw.textContent;
ok("one press sends exactly one ToolRun", env.sent.length === 1, env.sent);
ok("the ToolRun names the tool it ran", env.sent[0] === "password", env.sent[0]);
ok("the press draws 16 characters", typeof pw === "string" && pw.length === 16, pw);
ok("every character comes from the pool", pw.split("").every(function (c) { return POOL.indexOf(c) !== -1; }), pw);
ok("the pool leaves out the letters and digits that are misread",
  !/[Il1O0]/.test(pw) && POOL.indexOf("I") === -1 && POOL.indexOf("l") === -1 &&
  POOL.indexOf("1") === -1 && POOL.indexOf("O") === -1 && POOL.indexOf("0") === -1);
ok("the box says the answer is in it", env.ids.qtPw.className === "qt-out is-on", env.ids.qtPw.className);
ok("the copy button appears with the password", env.ids.qtCopy.hidden === false);

var first = pw;
env.ids.qtGo.click();
ok("a second press is a second ToolRun", env.sent.length === 2, env.sent.length);
ok("a second press is a new password, not the same one", env.ids.qtPw.textContent !== first);
ok("no two of twenty presses repeat", (function () {
  var seen = {}, i, p;
  for (i = 0; i < 20; i++) { env.ids.qtGo.click(); p = env.ids.qtPw.textContent; if (seen[p]) return false; seen[p] = 1; }
  return true;
})());
ok("twenty presses made twenty ToolRuns, one each", env.sent.length === 22, env.sent.length);

/* the copy button: the browser's own clipboard, and the label in the page's language */
console.log("\n== copy ==");
var en = run();
en.ids.qtGo.click();
en.ids.qtCopy.click();
ok("copy says Copied in English", en.ids.qtCopy.textContent === "Copied", en.ids.qtCopy.textContent);
var ko = run({ lang: "ko" });
ko.ids.qtGo.click();
ko.ids.qtCopy.click();
ok("copy says 복사됨 in Korean", ko.ids.qtCopy.textContent === "복사됨", ko.ids.qtCopy.textContent);
var early = run();
early.ids.qtCopy.click();
ok("a press on copy with nothing made says nothing", early.ids.qtCopy.textContent === "");
var refused = run({ clipboard: "reject" });
refused.ids.qtGo.click();
refused.ids.qtCopy.click();
ok("a browser that refuses the clipboard selects the password instead",
  refused.selected() === 1 && refused.ids.qtCopy.textContent === "Copied",
  [refused.selected(), refused.ids.qtCopy.textContent]);
var absent = run({ clipboard: "absent" });
var absentThrew = false;
try { absent.ids.qtGo.click(); absent.ids.qtCopy.click(); } catch (e) { absentThrew = true; }
ok("a browser with no clipboard at all still copies by selection and does not throw",
  absentThrew === false && absent.selected() === 1, [absentThrew, absent.selected()]);

/* ---------- 4. a browser without a random source ---------- */
console.log("\n== degradation ==");
var bare = run({ crypto: false });
var threw = false;
try { bare.ids.qtGo.click(); } catch (e) { threw = true; }
ok("a browser with no random source does not throw", threw === false);
ok("and it draws no password and sends no event",
  bare.ids.qtPw.textContent === "" && bare.sent.length === 0, bare.ids.qtPw.textContent);
var noHook = run({ hook: false });
var hookThrew = false;
try { noHook.ids.qtGo.click(); } catch (e) { hookThrew = true; }
ok("without the pixel the password is still made and nothing throws",
  hookThrew === false && noHook.ids.qtPw.textContent.length === 16);

/* ---------- 5. what the page still promises ---------- */
console.log("\n== the promises ==");
/* 2026-12-16: the page is now an ad landing, so it makes exactly one request —
   the site's anonymous page-view count in <head> (one POST per reader per KST
   day, keepalive, with a beacon where the request cannot be kept alive). The
   try bar itself still fetches nothing: no file, no XHR, no socket. */
ok("the page's only request is the visitor count",
  (easy.match(/fetch\(/g) || []).length === 1 && easy.indexOf("navigator.sendBeacon") !== -1 &&
  easy.indexOf("https://autocat-tg-bot.ij8055563.workers.dev/api/visit") !== -1 &&
  easy.indexOf("XMLHttpRequest") === -1 && easy.indexOf("WebSocket") === -1);
ok("the widget writes nothing to storage",
  widget.indexOf("localStorage") === -1 && widget.indexOf("sessionStorage") === -1 &&
  widget.indexOf("document.cookie") === -1);
ok("the ToolRun call is the page's own, once and only on the press",
  count(easy, 'window.acToolRun("password")') === 1 &&
  easy.indexOf('window.acToolRun("password")') > easy.indexOf('go.addEventListener("click"'),
  count(easy, 'window.acToolRun("password")'));
ok("the page keeps its seven plain script blocks, the strip and the search box",
  (easy.match(/<script([^>]*)>/g) || []).map(function (t) { return t; })
    .filter(function (t) { return t.indexOf("ld+json") === -1 && t.indexOf("pagead2") === -1; }).length === 7 &&
  count(easy, '<script src="/assets/js/pin-recent.js" defer></script>') === 1 &&
  (easy.match(/src="\/assets\/js\/tool-search\.js(\?[^"]*)?" defer/g) || []).length === 1);
ok("the thirteen cards are still thirteen",
  (easy.match(/<a class="card" href="/g) || []).length === 13);
ok("no pill reuses the card class", count(block, 'class="card"') === 0);

/* ---------- 6. the three doors ---------- */
console.log("\n== the pills ==");
var pills = Array.from(block.matchAll(/<a href="([^"]+)" data-ac-event="lead">/g)).map(function (m) { return m[1]; });
ok("three pills open a tool page", pills.length === 3, pills);
/* the pills link the canonical URL (2026-12-17, playbook "next ten" #6), so
   the file behind one is <path>.html */
ok("every pill points at a page that exists on disk",
  pills.every(function (h) { return fs.existsSync(path.join(ROOT, h.replace(/^\//, "") + ".html")); }), pills);
ok("the three are photo, QR and word count",
  ["/dev/image-compressor", "/dev/qr-generator", "/dev/word-counter"]
    .every(function (h) { return pills.indexOf(h) !== -1; }), pills);
ok("a pill tap is a Lead for the pixel, i.e. a next step and not a use",
  count(block, 'data-ac-event="lead"') === 3);

/* ---------- 7. both languages, and a 320px phone ---------- */
console.log("\n== language and phone ==");
ok("every label in the bar is written in both languages",
  count(block, 'class="t-en"') === count(block, 'class="t-ko"') && count(block, 'class="t-en"') >= 8,
  [count(block, 'class="t-en"'), count(block, 'class="t-ko"')]);
ok("the button's two labels are the pair",
  block.indexOf('<span class="t-en">Make me a password</span><span class="t-ko">비밀번호 바로 만들기</span>') !== -1);
ok("the bar wraps instead of overflowing", /\.qt-row\{display:flex;flex-wrap:wrap/.test(easy));
ok("the pills wrap too", /\.qt-links\{display:flex;flex-wrap:wrap/.test(easy));
ok("a phone puts the button on its own row and keeps copy beside the password",
  /@media \(max-width:560px\)\{\.qt-go\{flex:1 1 100%\}\.qt-out\{flex:1 1 0\}\.qt-out,\.qt-copy\{min-height:44px\}\.qt-copy\{padding:0 10px\}\}/.test(easy));
ok("nothing in the bar has a fixed px width",
  !/\.qt-go\{[^}]*[^-]width:\d+px/.test(easy) && !/\.qt-out\{[^}]*[^-]width:\d+px/.test(easy) &&
  !/\.quicktry\{[^}]*[^-]width:\d+px/.test(easy) && !/\.qt-copy\{[^}]*[^-]width:\d+px/.test(easy));
ok("the password can wrap rather than push the page sideways",
  /\.qt-out\{[^}]*overflow-wrap:anywhere/.test(easy));

if (failures) {
  console.log("\n" + failures + " check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll instant-try checks passed (one press, one ToolRun, nothing on load, one visitor count).");
