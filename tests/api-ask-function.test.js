#!/usr/bin/env node
/* =====================================================================
   The Pages Function proxy — functions/api/ask.js, 2026-12-20.

   The homepage AI Q&A in #l19Search never holds a token. It posts
   { question, lang } to /api/ask, and this Cloudflare Pages Function
   forwards the question to the private Gemini relay worker:

     POST https://autocat-gemini-relay.ij8055563.workers.dev/ask
     X-Relay-Auth: env.GEMINI_RELAY_TOKEN
     { "question": "...", "lang": "auto" | "en" | "ko" }
     → { "ok": true, "answer": "...", "model": "..." }

   What this holds down:
     1. The token is read from env.GEMINI_RELAY_TOKEN only, is sent as the
        X-Relay-Auth header to the relay, and never appears in a response.
     2. Missing token → 503 ai_not_configured (the client falls back to its
        local smart search); bad JSON / empty / over-long question → 400;
        bad lang → auto; non-POST → 405.
     3. Relay 401/403, non-200, ok:false, missing/empty answer, non-JSON,
        network failure and timeout each map to 502/504 with ok:false.
     4. CORS answers the allowed origins (autocatsol.com, www, the pages.dev
        preview) and leaves every other origin without an allow header.
     5. A per-IP throttle answers 429 after 30 questions in a minute.

   Run:  node tests/api-ask-function.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var ROOT = path.join(__dirname, "..");
var FILE = path.join(ROOT, "functions", "api", "ask.js");
var failures = 0;

function ok(label, cond, detail) {
  if (!cond) failures++;
  console.log((cond ? "PASS  " : "FAIL  ") + label + (cond || detail === undefined ? "" : " -> " + JSON.stringify(detail).slice(0, 500)));
}
function check(label, actual, expected) {
  var good = JSON.stringify(actual) === JSON.stringify(expected);
  if (!good) failures++;
  console.log((good ? "PASS  " : "FAIL  ") + label + " -> " + JSON.stringify(actual) + (good ? "" : " (expected " + JSON.stringify(expected) + ")"));
}

/* ---------- 1. the file on disk ---------- */
ok("functions/api/ask.js exists", fs.existsSync(FILE));
var src = fs.readFileSync(FILE, "utf8");
ok("it exports onRequestPost, onRequestOptions and onRequest", /export\s+async\s+function\s+onRequestPost\b/.test(src) && /export\s+async\s+function\s+onRequestOptions\b/.test(src) && /export\s+async\s+function\s+onRequest\b/.test(src));
ok("it reads the token from env.GEMINI_RELAY_TOKEN", src.indexOf("env.GEMINI_RELAY_TOKEN") !== -1);
ok("it calls the relay /ask endpoint", src.indexOf("https://autocat-gemini-relay.ij8055563.workers.dev/ask") !== -1);
ok("it sends X-Relay-Auth to the relay", src.indexOf("\"X-Relay-Auth\": token") !== -1);
ok("it imports no secret literal", !/(RELAY_SECRET|relay-token-123|Bearer\s+[A-Za-z0-9_-]{16,})/.test(src));
ok("its timeout fits inside the client's 6 second budget", (function () {
  var m = src.match(/RELAY_TIMEOUT_MS\s*=\s*(\d+)/);
  return !!m && Number(m[1]) > 0 && Number(m[1]) <= 5000;
})());

/* ---------- load the module with an injected fetch / Response ---------- */
var body = src.replace(/export\s+async\s+function\s+/g, "async function ");
body += "\nreturn { onRequestPost: onRequestPost, onRequestOptions: onRequestOptions, onRequest: onRequest };\n";
var relayCalls = [];
var relayHandler = function () { return new Response(JSON.stringify({ ok: true, answer: "Default answer.", model: "gemini-flash-lite-latest" }), { status: 200, headers: { "Content-Type": "application/json" } }); };
function mockFetch(url, init) {
  relayCalls.push({ url: String(url), init: init });
  return Promise.resolve().then(function () { return relayHandler(url, init); });
}
var api = new Function("fetch", "Response", "AbortSignal", body)(mockFetch, Response, AbortSignal);

function post(bodyObj, headers) {
  var h = Object.assign({ "Content-Type": "application/json", "CF-Connecting-IP": "9.9.9.9" }, headers || {});
  var request = new Request("https://autocatsol.com/api/ask", {
    method: "POST",
    headers: h,
    body: typeof bodyObj === "string" ? bodyObj : JSON.stringify(bodyObj)
  });
  return api.onRequestPost({ request: request, env: { GEMINI_RELAY_TOKEN: "test-relay-token" } });
}
async function read(r) { return await r.json(); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

(async function () {
  /* ---------- 2. the happy path ---------- */
  relayCalls = [];
  var r = await post({ question: "how do I merge pdf?", lang: "en" }, { Origin: "https://autocatsol.com", "CF-Connecting-IP": "1.1.1.1" });
  var j = await read(r);
  check("valid question → 200", r.status, 200);
  check("answer and model are passed through", j, { ok: true, answer: "Default answer.", model: "gemini-flash-lite-latest" });
  check("the relay was called once", relayCalls.length, 1);
  check("relay URL", relayCalls[0].url, "https://autocat-gemini-relay.ij8055563.workers.dev/ask");
  check("relay method POST", relayCalls[0].init.method, "POST");
  check("relay auth header carries the env token", relayCalls[0].init.headers["X-Relay-Auth"], "test-relay-token");
  check("relay content type JSON", relayCalls[0].init.headers["Content-Type"], "application/json");
  check("relay body is question + lang only", JSON.parse(relayCalls[0].init.body), { question: "how do I merge pdf?", lang: "en" });
  ok("the response never echoes the token", JSON.stringify(j).indexOf("test-relay-token") === -1);
  check("CORS allows autocatsol.com", r.headers.get("Access-Control-Allow-Origin"), "https://autocatsol.com");
  check("and varies on Origin", r.headers.get("Vary"), "Origin");
  check("response is no-store JSON", r.headers.get("Cache-Control"), "no-store");

  /* www and the pages.dev preview are allowed too; a stranger origin is not */
  var r2 = await post({ question: "gm" }, { Origin: "https://www.autocatsol.com", "CF-Connecting-IP": "1.1.1.2" });
  check("CORS allows www", r2.headers.get("Access-Control-Allow-Origin"), "https://www.autocatsol.com");
  var r3 = await post({ question: "gm" }, { Origin: "https://autocat-site.pages.dev", "CF-Connecting-IP": "1.1.1.3" });
  check("CORS allows the pages.dev preview", r3.headers.get("Access-Control-Allow-Origin"), "https://autocat-site.pages.dev");
  var r4 = await post({ question: "gm" }, { Origin: "https://evil.example", "CF-Connecting-IP": "1.1.1.4" });
  check("CORS leaves a stranger origin without an allow header", r4.headers.get("Access-Control-Allow-Origin"), null);

  /* ---------- 3. input validation ---------- */
  relayCalls = [];
  var rBad = await post("{not json", { "CF-Connecting-IP": "2.2.2.1" });
  check("bad JSON → 400", rBad.status, 400);
  var rEmpty = await post({ question: "   " }, { "CF-Connecting-IP": "2.2.2.2" });
  check("empty question → 400", rEmpty.status, 400);
  var rLong = await post({ question: "a".repeat(401) }, { "CF-Connecting-IP": "2.2.2.3" });
  check("over-long question → 400", rLong.status, 400);
  var rLang = await post({ question: "gm", lang: "xx" }, { "CF-Connecting-IP": "2.2.2.4" });
  check("an unknown lang defaults to auto", JSON.parse(relayCalls[relayCalls.length - 1].init.body).lang, "auto");
  check("a valid question with an unknown lang still answers", rLang.status, 200);
  relayCalls = [];
  await post({ question: "   " }, { "CF-Connecting-IP": "2.2.2.5" });
  await post({ question: "a".repeat(401) }, { "CF-Connecting-IP": "2.2.2.6" });
  await post("{not json", { "CF-Connecting-IP": "2.2.2.7" });
  check("invalid inputs do not call the relay", relayCalls.length, 0);

  /* ---------- 4. missing token → 503 ai_not_configured ---------- */
  relayCalls = [];
  var rNoTok = await api.onRequestPost({
    request: new Request("https://autocatsol.com/api/ask", {
      method: "POST", headers: { "Content-Type": "application/json", "CF-Connecting-IP": "3.3.3.1" },
      body: JSON.stringify({ question: "hi" })
    }),
    env: {}
  });
  var jNoTok = await read(rNoTok);
  check("no env token → 503 ai_not_configured", [rNoTok.status, jNoTok.ok, jNoTok.error], [503, false, "ai_not_configured"]);
  check("and the relay is not called", relayCalls.length, 0);

  /* ---------- 5. relay failures ---------- */
  relayHandler = function () { return new Response(JSON.stringify({ ok: false, error: "unauthorized" }), { status: 401 }); };
  var r401 = await post({ question: "hi" }, { "CF-Connecting-IP": "4.4.4.1" });
  check("relay 401 → 502 relay_auth_failed", [r401.status, (await read(r401)).error], [502, "relay_auth_failed"]);

  relayHandler = function () { return new Response("nope", { status: 500 }); };
  var r500 = await post({ question: "hi" }, { "CF-Connecting-IP": "4.4.4.2" });
  check("relay 500 → 502 relay_unavailable", [r500.status, (await read(r500)).error], [502, "relay_unavailable"]);

  relayHandler = function () { return new Response(JSON.stringify({ ok: true, answer: "   " }), { status: 200 }); };
  var rBlank = await post({ question: "hi" }, { "CF-Connecting-IP": "4.4.4.3" });
  check("relay ok with an empty answer → 502", [rBlank.status, (await read(rBlank)).ok], [502, false]);

  relayHandler = function () { return new Response(JSON.stringify({ ok: true }), { status: 200 }); };
  var rNoAns = await post({ question: "hi" }, { "CF-Connecting-IP": "4.4.4.4" });
  check("relay ok without an answer → 502", [rNoAns.status, (await read(rNoAns)).error], [502, "relay_unavailable"]);

  relayHandler = function () { return new Response("not json", { status: 200 }); };
  var rNotJson = await post({ question: "hi" }, { "CF-Connecting-IP": "4.4.4.5" });
  check("relay non-JSON → 502", rNotJson.status, 502);

  relayHandler = function () { throw new TypeError("network down"); };
  var rNet = await post({ question: "hi" }, { "CF-Connecting-IP": "4.4.4.6" });
  check("relay network error → 502 relay_unreachable", [rNet.status, (await read(rNet)).error], [502, "relay_unreachable"]);

  relayHandler = function () { var e = new Error("timed out"); e.name = "TimeoutError"; throw e; };
  var rTo = await post({ question: "hi" }, { "CF-Connecting-IP": "4.4.4.7" });
  check("relay timeout → 504 relay_timeout", [rTo.status, (await read(rTo)).error], [504, "relay_timeout"]);

  relayHandler = function () { return new Response(JSON.stringify({ ok: true, answer: "Back on.", model: "m" }), { status: 200 }); };
  var rOk = await post({ question: "hi" }, { "CF-Connecting-IP": "4.4.4.8" });
  check("the relay answers again after failures", [rOk.status, (await read(rOk)).answer], [200, "Back on."]);

  /* ---------- 6. methods and CORS preflight ---------- */
  var rGet = await api.onRequest({ request: new Request("https://autocatsol.com/api/ask", { method: "GET", headers: { Origin: "https://autocatsol.com" } }) });
  check("GET → 405 with Allow", [rGet.status, rGet.headers.get("Allow")], [405, "POST, OPTIONS"]);
  var rOpt = await api.onRequestOptions({ request: new Request("https://autocatsol.com/api/ask", { method: "OPTIONS", headers: { Origin: "https://autocatsol.com" } }) });
  check("OPTIONS from autocatsol.com → 204 with CORS", [rOpt.status, rOpt.headers.get("Access-Control-Allow-Origin"), rOpt.headers.get("Access-Control-Allow-Headers")], [204, "https://autocatsol.com", "Content-Type"]);
  var rOpt2 = await api.onRequestOptions({ request: new Request("https://autocatsol.com/api/ask", { method: "OPTIONS", headers: { Origin: "https://evil.example" } }) });
  check("OPTIONS from a stranger origin gets no allow header", [rOpt2.status, rOpt2.headers.get("Access-Control-Allow-Origin")], [204, null]);
  var rOptionsVia = await api.onRequest({ request: new Request("https://autocatsol.com/api/ask", { method: "OPTIONS", headers: { Origin: "https://autocatsol.com" } }) });
  check("onRequest routes OPTIONS to the preflight", rOptionsVia.status, 204);

  /* ---------- 7. per-IP throttle ---------- */
  var last = null;
  for (var i = 0; i < 31; i++) {
    last = await post({ question: "q" + i }, { "CF-Connecting-IP": "7.7.7.7" });
    if (last.status === 429) break;
  }
  check("the 31st question in a minute from one IP → 429", [last.status, (await read(last)).error], [429, "rate_limited"]);
  var other = await post({ question: "hi" }, { "CF-Connecting-IP": "7.7.7.8" });
  check("another IP is not throttled", other.status, 200);

  await sleep(5);
  if (failures) {
    console.error("\n" + failures + " ask-function check" + (failures === 1 ? "" : "s") + " failed.");
    process.exit(1);
  }
  console.log("\nAll /api/ask Pages Function checks passed.");
})().catch(function (e) {
  console.error("FAIL  unexpected rejection -> " + (e && e.stack ? e.stack : e));
  process.exit(1);
});
