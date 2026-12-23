#!/usr/bin/env node
/* =====================================================================
   The Live 19 AI Q&A — Gemini answers in the #l19Search box, 2026-12-20.

   What the owner asked for: "홈페이지 챗봇으로 ai qna도해줘" — the home
   page's "Ask anything" box should answer real questions with the free
   Gemini relay, not only match local tools.

   What this holds down:
     1. MARKUP — the ✨ Ask AI button inside .l19-search and the #l19Ai
        answer card above #l19Results exist once, are styled, and no token
        or relay secret name lives in the shipped script (the browser only
        posts { question, lang } to /api/ask).
     2. ROUTING — a question (ends with ?, starts with how/what/why/…, or
        Korean question words) asks Gemini on Enter; a plain tool query
        ("combine pdf", "사기 디엠 확인", "check whale") still opens the #1
        match exactly as before. The Ask AI button and the in-results
        "✨ Ask Gemini AI" row ask any query.
     3. THE ANSWER — the loading card turns into the answer (HTML escaped,
        newlines as <br>), with Related pages buttons from the local smart
        matches, /qa/ answers, /errors/ pages and the AI note.
     4. FALLBACK — a slow relay (6 s budget), an unconfigured proxy (503),
        a broken response, or the bot worker's `{ok:true, bot:…}` reply
        never leaves a blank or an error: the card falls back to the
        closest local matches (already rendered under it) plus FAQ and the
        Telegram bot link when nothing matched. A second endpoint
        (autocat-site.pages.dev/api/ask) is tried inside the same budget
        when the first one answers with something that is not an answer.
     5. THE SMART SEARCH STAYS OFFLINE — no fetch on boot or typing, and
        the marked smart-search block still has none.

   Run:  node tests/live19-ai-qa.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var ROOT = path.join(__dirname, "..");
var html = require("./helpers/i18n-dict").readIndex(path.join(ROOT, "index.html"));
var rawHome = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
var failures = 0;

function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label + (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 600)));
}
function check(label, actual, expected) {
  var good = JSON.stringify(actual) === JSON.stringify(expected);
  if (!good) failures++;
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) + (good ? "" : " (expected " + JSON.stringify(expected) + ")"));
}

/* ---------- the Live 19 script as the page ships it ---------- */
var tag = '<script id="live19-features">';
var start = html.indexOf(tag) + tag.length;
var end = html.indexOf("</script>", start);
var script = html.slice(start, end);
ok("index.html ships the Live 19 script", start > tag.length && end > start);

/* ---------- tiny DOM / window for the page script ---------- */
function makeEl(id) {
  return {
    id: id, innerHTML: "", textContent: "", className: "", hidden: false, value: "", title: "",
    listeners: {}, style: {}, focused: false, attrs: {},
    classList: { _c: {}, add: function (c) { this._c[c] = 1; }, remove: function (c) { delete this._c[c]; } },
    addEventListener: function (t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); },
    setAttribute: function (k, v) { this.attrs[k] = String(v); },
    getAttribute: function (k) { return this.attrs[k] === undefined ? null : this.attrs[k]; },
    querySelector: function () { return null; },
    querySelectorAll: function () { return []; },
    scrollIntoView: function () {}, focus: function () { this.focused = true; }
  };
}
var els = {};
["l19Search", "l19Clear", "l19Results", "l19Panels", "l19Sugg", "l19Dash", "l19Presets", "l19Recent",
  "l19Filters", "l19Tabs", "l19Msg", "l19Star", "l19Ca", "l19Form", "l19AllBtn", "l19Ai", "l19Ask"].forEach(function (id) { els[id] = makeEl(id); });
els.l19Results.hidden = true;
els.l19Ai.hidden = true;
for (var i = 1; i <= 10; i++) { els["l19Grid" + i] = makeEl("l19Grid" + i); els["live19Suite" + i] = makeEl("live19Suite" + i); els["l19Tab" + i] = makeEl("l19Tab" + i); }

/* the 24 command cards from #tools in the real page */
var rawSecStart = rawHome.indexOf('<section id="tools"');
var rawSecEnd = rawHome.indexOf("</section>", rawSecStart);
var rawSec = rawHome.slice(rawSecStart, rawSecEnd);
var CMDS = [];
(rawSec.match(/<a class="tool[^"]*"[^>]*>[\s\S]*?<\/a>/g) || []).forEach(function (c) {
  var m = c.match(/class="cmd"[^>]*>([\s\S]*?)<\/span>\s*<p class="what">([\s\S]*?)<\/p>/);
  if (!m) return;
  var cmd = m[1].replace(/<[^>]+>/g, "").trim();
  var name = (cmd.match(/\/([a-z]+)/) || [])[1];
  if (name) CMDS.push({ cmd: "/" + name, what: m[2].replace(/<[^>]+>/g, "").trim(), at: "#tools" });
});
var toolCards = CMDS.map(function (c) {
  return { querySelector: function (sel) {
    if (sel === ".cmd") return { textContent: c.cmd };
    if (sel === ".what") return { textContent: c.what };
    return null;
  } };
});
var docListeners = {};
var fakeDocument = {
  readyState: "complete",
  getElementById: function (id) { return els[id] || null; },
  querySelectorAll: function (sel) { return sel === "#tools .tool" ? toolCards : []; },
  querySelector: function () { return null; },
  addEventListener: function (t, fn) { (docListeners[t] = docListeners[t] || []).push(fn); }
};

var LABELS = {
  "l19.best": "✨ Best match", "l19.top": "✨ Top pick", "l19.matchWhy": 'Matches "{terms}"', "l19.try": "Try",
  "l19.dev": "Dev tool", "l19.easy": "Easy tool", "l19.quick": "Quick tool", "l19.commands": "Commands",
  "l19.classic": "Classic desks", "l19.new": "Live 19", "l19.results": "tools matched", "l19.refine": "refine the search",
  "l19.searchEmpty": "No tool matches that. Try a suite name or /command.", "l19.recent": "Recent", "l19.all": "All",
  "l19.browse": "Browse", "l19.copy": "Copy", "l19.copied": "Copied", "l19.loaded": "{sym} loaded",
  "l19.ai.btn": "✨ Ask AI", "l19.ai.title": "Gemini AI answer", "l19.ai.thinking": "Gemini is thinking…",
  "l19.ai.fallback": "The AI answer is unavailable right now — here are the closest matches from this site.",
  "l19.ai.related": "Related pages", "l19.ai.note": "AI-generated answer — check on-chain before acting.",
  "l19.ai.ask": "Ask Gemini AI"
};
var win = {
  AutoCatI18n: {
    lang: "en",
    t: function (k, vars) {
      var s = LABELS[k] === undefined ? k : LABELS[k];
      if (vars) s = s.replace(/\{(\w+)\}/g, function (m, n) { return vars[n] === undefined ? m : vars[n]; });
      return s;
    },
    onChange: function (fn) { this._cb = fn; }
  },
  location: { href: "https://autocatsol.com/", hash: "", pathname: "/" }
};

/* mock fetch on window — the script prefers window.fetch */
var calls = [];
var responder = function () { return Promise.resolve({ ok: false, status: 500, json: function () { return Promise.resolve({}); } }); };
win.fetch = function (url, init) {
  calls.push({ url: url, init: init || {}, body: init && init.body ? JSON.parse(init.body) : null });
  return responder(url, init);
};
function okRes(data) {
  return Promise.resolve({ ok: true, status: 200, json: function () { return Promise.resolve(data); } });
}
function errRes(status, data) {
  return Promise.resolve({ ok: false, status: status, json: function () { return Promise.resolve(data || {}); } });
}
function tick(ms) { return new Promise(function (r) { setTimeout(r, ms || 15); }); }

new Function("window", "document", script)(win, fakeDocument);
var Ask = win.AutoCatL19Ask;
var S = win.AutoCatL19Search;
ok("window.AutoCatL19Ask is exported", !!Ask && typeof Ask.ask === "function" && typeof Ask.isQuestion === "function" && typeof Ask.linksFor === "function");
ok("the old floating chat engine is still not defined", win.AutoCatChat === undefined);
check("the ask timeout is 6 seconds", Ask.timeoutMs, 6000);
check("ask endpoints are the same-origin proxy with the pages.dev fallback", Ask.endpoints, ["/api/ask", "https://autocat-site.pages.dev/api/ask"]);

/* ---------- 1. markup, style and no secret in the browser ---------- */
ok("index.html carries one #l19Ai answer card", rawHome.split('id="l19Ai"').length - 1 === 1);
ok("index.html carries one #l19Ask button", rawHome.split('id="l19Ask"').length - 1 === 1);
ok("the Ask AI button sits inside the search bar with the i18n key", /<button id="l19Ask" type="button" class="l19-askbtn" data-i18n-key="l19\.ai\.btn"/.test(rawHome));
ok("the AI card sits above the results list", rawHome.indexOf('id="l19Ai"') > 0 && rawHome.indexOf('id="l19Ai"') < rawHome.indexOf('id="l19Results"'));
ok("the AI card styles exist", rawHome.indexOf(".l19-ai{") !== -1 && rawHome.indexOf(".l19-ai-link{") !== -1 && rawHome.indexOf(".l19-ai-go{") !== -1 && rawHome.indexOf(".l19-askbtn{") !== -1);
ok("the browser script carries no relay token name or header", script.indexOf("X-Relay-Auth") === -1 && script.indexOf("GEMINI_RELAY_TOKEN") === -1 && script.indexOf("RELAY_SECRET") === -1 && script.indexOf("autocat-gemini-relay") === -1, "secret leaked into the shipped script");
ok("the browser script posts only question and lang", /body: JSON\.stringify\(\{ question: q, lang: lang \}\)/.test(script));
ok("the smart-search block still has no fetch", (function () {
  var b = script.slice(script.indexOf("/* >>> live19-smart-search data */"), script.indexOf("/* <<< live19-smart-search engine */") + 36);
  return b.length > 10000 && b.indexOf("fetch(") === -1;
})());

/* i18n keys — seven languages each */
var dict = require("./helpers/i18n-dict").read(path.join(ROOT, "index.html"));
["l19.ai.btn", "l19.ai.title", "l19.ai.thinking", "l19.ai.fallback", "l19.ai.related", "l19.ai.note", "l19.ai.ask"].forEach(function (k) {
  var row = dict[k] || [];
  ok(k + " has seven translations", row.length === 7 && row.every(function (v) { return typeof v === "string" && v.trim().length > 0; }), row);
});
ok("the Korean Ask AI label is Korean", /AI/.test((dict["l19.ai.ask"] || [])[1] || "") && /질문/.test((dict["l19.ai.ask"] || [])[1] || ""), dict["l19.ai.ask"]);

/* ---------- 2. pure helpers ---------- */
["how do I merge a pdf?", "what is a rug pull", "why does my transaction fail", "사기 디엠 확인은 어떻게 하나요", "솔라나 지갑 뭐야", "is this token safe"].forEach(function (q) {
  ok("isQuestion true: " + q, Ask.isQuestion(q) === true);
});
["combine pdf", "scam DM", "check whale", "QR code", "사기 디엠 확인", "사진 용량 줄이기", "pdf merge", "check whale"].forEach(function (q) {
  ok("isQuestion false: " + q, Ask.isQuestion(q) === false);
});
ok("linksFor('combine pdf') includes the PDF merge page", Ask.linksFor("combine pdf").some(function (l) { return l.url === "/dev/pdf-merge"; }), Ask.linksFor("combine pdf"));
ok("pageMatches finds the JSON 18-digit Q&A page", Ask.pageMatches("why does JSON.parse corrupt 18 digit ids", 2).some(function (l) { return l.url === "/qa/why-json-parse-breaks-18-digit-ids"; }), Ask.pageMatches("why does JSON.parse corrupt 18 digit ids", 2));
ok("pageMatches finds the account-already-in-use error page", Ask.pageMatches("account already in use error on solana", 10).some(function (l) { return l.url === "/errors/account-already-in-use"; }), Ask.pageMatches("account already in use error on solana", 10));
ok("pageMatches returns nothing for a plain tool query", Ask.pageMatches("pdf merge", 2).length === 0, Ask.pageMatches("pdf merge", 2));
ok("every QA/errors row is a real path with a title", (function () {
  var m = script.match(/var L19_ASK_PAGES = \[([\s\S]*?)\n\];/);
  if (!m) return false;
  var rows = new Function("return [" + m[1] + "];")();
  return rows.length === 4450 && rows.every(function (r) { return (r[0] === "qa" || r[0] === "er") && /^\/(qa|errors)\/[a-z0-9-]+$/.test(r[1]) && r[2].length > 5; }) &&
    rows.some(function (r) { return r[1] === "/qa/why-json-parse-breaks-18-digit-ids"; }) &&
    rows.some(function (r) { return r[1] === "/errors/account-already-in-use"; });
})());

var search = els.l19Search;
var inputFn = (search.listeners.input || [])[0];
var keyFn = (search.listeners.keydown || [])[0];
var clickFn = (docListeners.click || [])[0];
ok("search binds input, keydown and document click", !!inputFn && !!keyFn && !!clickFn);
check("no fetch on boot", calls.length, 0);

/* ---------- 3. a plain tool query still opens the #1 tool (offline) ---------- */
search.value = "combine pdf";
inputFn();
keyFn({ key: "Enter", preventDefault: function () {} });
check("Enter on 'combine pdf' still opens /dev/pdf-merge", win.location.href, "/dev/pdf-merge");
check("no fetch for a plain tool query", calls.length, 0);
check("the AI card stays hidden", els.l19Ai.hidden, true);

/* ---------- 4. a question asks Gemini and renders the answer ---------- */
var prevented = 0;
var localBeneath = false;
tick(20).then(function () {
  calls = [];
  win.location.href = "https://autocatsol.com/";
  responder = function () { return okRes({ ok: true, answer: "Use the Merge & Split PDF page.\nIt runs in your tab.", model: "gemini-flash-lite-latest" }); };
  search.value = "how do I merge pdf?";
  inputFn();
  keyFn({ key: "Enter", preventDefault: function () { prevented++; } });
  ok("Enter on a question prevents the default at once", prevented === 1);
  ok("the loading card shows while waiting", els.l19Ai.hidden === false && els.l19Ai.className === "l19-ai is-loading" && els.l19Ai.innerHTML.indexOf("Gemini is thinking") !== -1, els.l19Ai.innerHTML.slice(0, 200));
  localBeneath = els.l19Results.hidden === false && els.l19Results.innerHTML.indexOf("Merge &amp; Split PDF Files") !== -1;
  return tick(20);
}).then(function () {
  ok("the ask went to /api/ask once", calls.length === 1);
  check("it posts to /api/ask", calls[0].url, "/api/ask");
  check("with POST", calls[0].init.method, "POST");
  check("with JSON content type", calls[0].init.headers["Content-Type"], "application/json");
  check("with the question and lang auto", calls[0].body, { question: "how do I merge pdf?", lang: "auto" });
  ok("no auth header is sent from the browser", !calls[0].init.headers["X-Relay-Auth"] && !calls[0].init.headers["Authorization"]);
  ok("the usual local results still render beneath", localBeneath);
  var st = Ask.state();
  ok("the answer state is done", st && st.status === "done" && st.model === "gemini-flash-lite-latest", st);
  ok("the card turns into the answer", els.l19Ai.className === "l19-ai is-done" && els.l19Ai.innerHTML.indexOf("Use the Merge &amp; Split PDF page.") !== -1 && els.l19Ai.innerHTML.indexOf("<br>It runs in your tab.") !== -1, els.l19Ai.innerHTML.slice(0, 300));
  ok("it labels itself Gemini AI", els.l19Ai.innerHTML.indexOf("Gemini AI answer") !== -1 && els.l19Ai.innerHTML.indexOf("✨ Gemini AI") !== -1);
  ok("it links the related tool page", els.l19Ai.innerHTML.indexOf('class="l19-ai-link" href="/dev/pdf-merge"') !== -1, els.l19Ai.innerHTML.slice(-400));
  ok("it shows the Related pages label and AI note", els.l19Ai.innerHTML.indexOf("Related pages") !== -1 && els.l19Ai.innerHTML.indexOf("AI-generated answer") !== -1);

  /* Escape clears the answer and hides the card */
  keyFn({ key: "Escape", preventDefault: function () {} });
  ok("Escape hides the AI card and clears state", els.l19Ai.hidden === true && Ask.state() === null && search.value === "");
  return tick(5);
}).then(function () {
  /* ---------- 5. HTML in the answer is escaped ---------- */
  calls = [];
  responder = function () { return okRes({ ok: true, answer: '<img src=x onerror=alert(1)>\nline two', model: "m" }); };
  return Ask.ask("what is a rug pull?", { timeoutMs: 3000 });
}).then(function (st) {
  ok("HTML in the answer is escaped", els.l19Ai.innerHTML.indexOf("&lt;img src=x onerror=alert(1)&gt;") !== -1 && els.l19Ai.innerHTML.indexOf("<img") === -1 && els.l19Ai.innerHTML.indexOf("<br>line two") !== -1, els.l19Ai.innerHTML.slice(0, 300));
  check("a third-person question still posts only the question", calls[0].body.question, "what is a rug pull?");

  /* ---------- 6. the bot worker's non-answer reply falls through to the pages.dev endpoint ---------- */
  calls = [];
  var seen = [];
  responder = function (url) {
    seen.push(url);
    if (url === "/api/ask") return okRes({ ok: true, bot: "@autocat_sol_ai_bot", command: "POST a Telegram update here" });
    return okRes({ ok: true, answer: "Fallback endpoint answered.", model: "gemini-3.5-flash-lite" });
  };
  return Ask.ask("what is a locked liquidity pool?", { timeoutMs: 3000 }).then(function (st2) {
    check("both endpoints were tried in order", seen, ["/api/ask", "https://autocat-site.pages.dev/api/ask"]);
    ok("the valid second answer is shown", st2 && st2.status === "done" && els.l19Ai.innerHTML.indexOf("Fallback endpoint answered.") !== -1, st2);
  });
}).then(function () {
  /* ---------- 7. unconfigured/failed relay → local fallback, never blank ---------- */
  calls = [];
  responder = function () { return errRes(503, { ok: false, error: "ai_not_configured" }); };
  return Ask.ask("how do I do zxqvbnm?", { timeoutMs: 3000 });
}).then(function (st) {
  ok("a failed relay lands in the fallback state", st && st.status === "fallback" && els.l19Ai.className === "l19-ai is-fallback", st);
  ok("the fallback card says so and does not throw an error", els.l19Ai.hidden === false && els.l19Ai.innerHTML.indexOf("unavailable right now") !== -1);
  ok("with no local match the card links the FAQ and the Telegram bot", els.l19Ai.innerHTML.indexOf('href="/#faqSection"') !== -1 && els.l19Ai.innerHTML.indexOf("t.me/autocat_sol_ai_bot") !== -1, els.l19Ai.innerHTML.slice(-400));
  ok("the local results box still answers the box", els.l19Results.hidden === false && els.l19Results.innerHTML.indexOf("No tool matches that") !== -1, els.l19Results.innerHTML.slice(0, 200));

  responder = function () { return errRes(502, { ok: false, error: "relay_unavailable" }); };
  return Ask.ask("how do I compress an image?", { timeoutMs: 3000 });
}).then(function (st) {
  ok("fallback with a local match links the Image Compressor", st && st.status === "fallback" && els.l19Ai.innerHTML.indexOf('href="/dev/image-compressor"') !== -1, els.l19Ai.innerHTML.slice(-400));
  ok("and the local results list the tool", els.l19Results.innerHTML.indexOf("Image Compressor") !== -1);

  /* ---------- 8. timeout: one hanging request, no second endpoint, fallback inside the budget ---------- */
  calls = [];
  responder = function () { return new Promise(function () {}); };
  var t0 = Date.now();
  return Ask.ask("what is solana?", { timeoutMs: 60 }).then(function (st3) {
    var dt = Date.now() - t0;
    ok("a hanging relay times out into the fallback state", st3 && st3.status === "fallback", st3);
    ok("the timeout respects the budget", dt >= 40 && dt < 1500, dt);
    check("a timed-out request does not spend the budget on the second endpoint", calls.length, 1);
  });
}).then(function () {
  /* ---------- 9. invalid JSON is not an answer ---------- */
  calls = [];
  responder = function () { return Promise.resolve({ ok: true, status: 200, json: function () { return Promise.reject(new Error("bad json")); } }); };
  return Ask.ask("why is the sky blue?", { timeoutMs: 3000 });
}).then(function (st) {
  ok("invalid JSON falls back cleanly", st && st.status === "fallback" && els.l19Ai.hidden === false, st);

  /* ---------- 10. the in-results Ask row and the ✨ Ask AI button ---------- */
  calls = [];
  responder = function () { return okRes({ ok: true, answer: "Button answer.", model: "m" }); };
  search.value = "pdf merge";
  inputFn();
  ok("a non-question query shows the ✨ Ask Gemini AI row", els.l19Results.innerHTML.indexOf('data-ask="pdf merge"') !== -1 && els.l19Results.innerHTML.indexOf("Ask Gemini AI") !== -1, els.l19Results.innerHTML.slice(0, 250));
  var rowBtn = { getAttribute: function (k) { return k === "data-ask" ? "pdf merge" : null; } };
  clickFn({ target: { closest: function (sel) { return sel === "[data-ask]" ? rowBtn : null; } }, preventDefault: function () {} });
  return tick(20).then(function () {
    check("the row button asks the same question", calls.length === 1 && calls[0].body.question, "pdf merge");
    ok("and renders the answer", Ask.state() && Ask.state().status === "done" && els.l19Ai.innerHTML.indexOf("Button answer.") !== -1, Ask.state());

    calls = [];
    search.value = "what is slippage?";
    inputFn();
    var btn = { getAttribute: function () { return null; } };
    clickFn({ target: { closest: function (sel) { return sel === "#l19Ask" ? btn : null; } }, preventDefault: function () {} });
    return tick(20);
  }).then(function () {
    check("the ✨ Ask AI button asks the typed question", calls.length === 1 && calls[0].body.question, "what is slippage?");
    ok("and renders the answer", els.l19Ai.innerHTML.indexOf("Button answer.") !== -1);

    /* ---------- 11. a stale answer never paints over a newer query ---------- */
    calls = [];
    var release;
    responder = function () { return new Promise(function (r) { release = r; }); };
    var pending = Ask.ask("how do I merge pdf?", { timeoutMs: 3000 });
    return tick(10).then(function () {
      search.value = "pdf";
      inputFn();
      ok("typing a different query hides the AI card at once", els.l19Ai.hidden === true && Ask.state() === null);
      release({ ok: true, status: 200, json: function () { return Promise.resolve({ ok: true, answer: "stale answer", model: "m" }); } });
      return pending;
    }).then(function () {
      ok("the late answer is ignored and never paints", els.l19Ai.hidden === true && Ask.state() === null && els.l19Ai.innerHTML.indexOf("stale answer") === -1);
    });
  });
}).then(function () {
  finish();
}).catch(function (e) {
  failures++;
  console.log("FAIL  unexpected rejection -> " + (e && e.stack ? e.stack : e));
  finish();
});

function finish() {
  if (failures) {
    console.error("\n" + failures + " AI Q&A check" + (failures === 1 ? "" : "s") + " failed.");
    process.exit(1);
  }
  console.log("\nAll Live 19 AI Q&A checks passed.");
  process.exit(0);
}
