/* Cloudflare Pages Function — POST /api/ask
   ---------------------------------------------------------------------------
   The homepage AI Q&A (#l19Search → "Ask AI") posts { question, lang } here.
   This function keeps the shared relay token server-side and forwards the
   question to the private Gemini relay worker:

     POST https://autocat-gemini-relay.ij8055563.workers.dev/ask
     headers: Content-Type: application/json, X-Relay-Auth: env.GEMINI_RELAY_TOKEN
     body:    { "question": "...", "lang": "auto" | "en" | "ko" }
     200:     { "ok": true, "answer": "...", "model": "..." }

   The browser never sees GEMINI_RELAY_TOKEN. If the token is not configured
   (503 ai_not_configured), the relay fails or times out (502/504), or it
   answers with anything that is not a non-empty `answer`, the client falls
   back to its local smart-search results instead of showing an error.

   Environment: set GEMINI_RELAY_TOKEN on the Cloudflare Pages project
   `autocat-site` (Production) — the same shared value the relay worker
   checks in the X-Relay-Auth header. It is never sent to the browser.
   --------------------------------------------------------------------------- */

const RELAY_URL = "https://autocat-gemini-relay.ij8055563.workers.dev/ask";
const RELAY_TIMEOUT_MS = 4500;
const MAX_QUESTION = 400;
const LANGS = { auto: 1, en: 1, ko: 1 };
const RATE_MAX = 30;
const RATE_WINDOW_MS = 60000;
const ALLOWED_ORIGINS = [
  "https://autocatsol.com",
  "https://www.autocatsol.com",
  "https://autocat-site.pages.dev"
];

/* per-isolate, best-effort throttle keyed by CF-Connecting-IP */
const hits = new Map();
function allow(ip) {
  const now = Date.now();
  let arr = hits.get(ip);
  if (!arr) arr = [];
  else arr = arr.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (arr.length >= RATE_MAX) {
    hits.set(ip, arr);
    return false;
  }
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 1000) hits.clear();
  return true;
}

function corsHeaders(origin) {
  if (origin && ALLOWED_ORIGINS.indexOf(origin) !== -1) {
    return { "Access-Control-Allow-Origin": origin, "Vary": "Origin" };
  }
  return {};
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }, corsHeaders(origin))
  });
}

export async function onRequestOptions(context) {
  const origin = context.request.headers.get("Origin") || "";
  const headers = Object.assign({
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  }, corsHeaders(origin));
  return new Response(null, { status: 204, headers });
}

export async function onRequestPost(context) {
  const request = context.request;
  const env = context.env || {};
  const origin = request.headers.get("Origin") || "";
  const ip = request.headers.get("CF-Connecting-IP") || "anonymous";
  if (!allow(ip)) return json({ ok: false, error: "rate_limited" }, 429, origin);

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: "invalid JSON body" }, 400, origin);
  }
  const question = body && typeof body.question === "string" ? body.question.trim() : "";
  if (!question) return json({ ok: false, error: "question is required" }, 400, origin);
  if (question.length > MAX_QUESTION) {
    return json({ ok: false, error: `question is too long (max ${MAX_QUESTION} characters)` }, 400, origin);
  }
  const langRaw = body && typeof body.lang === "string" ? body.lang.trim().toLowerCase() : "auto";
  const lang = LANGS[langRaw] ? langRaw : "auto";

  const token = String(env.GEMINI_RELAY_TOKEN || "").trim();
  if (!token) return json({ ok: false, error: "ai_not_configured" }, 503, origin);

  let resp;
  try {
    resp = await fetch(RELAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Relay-Auth": token
      },
      body: JSON.stringify({ question, lang }),
      signal: AbortSignal.timeout(RELAY_TIMEOUT_MS)
    });
  } catch (e) {
    const timeout = e && (e.name === "TimeoutError" || e.name === "AbortError");
    return json({ ok: false, error: timeout ? "relay_timeout" : "relay_unreachable" }, timeout ? 504 : 502, origin);
  }

  if (resp.status === 401 || resp.status === 403) {
    return json({ ok: false, error: "relay_auth_failed" }, 502, origin);
  }
  let data = null;
  try {
    data = await resp.json();
  } catch (e) {
    data = null;
  }
  if (!resp.ok || !data || data.ok !== true || typeof data.answer !== "string" || !data.answer.trim()) {
    return json({ ok: false, error: "relay_unavailable" }, 502, origin);
  }
  return json({
    ok: true,
    answer: data.answer.trim(),
    model: typeof data.model === "string" ? data.model : ""
  }, 200, origin);
}

export async function onRequest(context) {
  if (context.request.method === "OPTIONS") return onRequestOptions(context);
  const origin = context.request.headers.get("Origin") || "";
  return new Response(JSON.stringify({ ok: false, error: "method not allowed" }), {
    status: 405,
    headers: Object.assign({
      "Content-Type": "application/json; charset=utf-8",
      "Allow": "POST, OPTIONS",
      "Cache-Control": "no-store"
    }, corsHeaders(origin))
  });
}
