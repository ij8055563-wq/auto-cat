/* Wave 1 speed work (2026-12-08): the seven-language tables left index.html.
   English paints from the markup plus the inline DEN table with no request;
   each other language ships as i18n/<lang>.json and is fetched once, on first use.
   These checks hold that split together: the packs must be complete, the page must
   stay small, and the engine must boot in English with zero fetches and switch on
   demand. */
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const ROOT = path.join(__dirname, "..");
const LANGS = ["ko", "ja", "zh", "es", "vi", "id"];
let failures = 0;
function ok(name, pass, detail) {
  if (pass) return;
  failures += 1;
  console.error("FAIL  " + name + (detail === undefined ? "" : "  -> " + JSON.stringify(detail)));
}

const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const gz = zlib.gzipSync(Buffer.from(html, "utf8"), { level: 9 }).length;

/* ---------------- 1 · the page is one language, not seven ---------------- */
ok("the inline dictionary is gone", html.indexOf("/* ---------- static copy: [ko, ja, zh, es, vi, id] ---------- */") === -1);
ok("the runtime table is gone", html.indexOf("/* ---------- runtime copy: [en, ko, ja, zh, es, vi, id] ---------- */") === -1);
ok("no var L = {...} table is left in the page", html.indexOf("var L = {\n    \"") === -1);
ok("no var D = {...} table is left in the page", html.indexOf("var D = {\n    \"") === -1);
ok("the English runtime copy stays inline", html.indexOf("var DEN = {") !== -1);
ok("index.html gzip under 500 KB", gz < 500 * 1024, gz);
ok("index.html gzip down at least 40% from 751,412 B", gz < 751412 * 0.6, gz);

/* ---------------- 2 · the engine fetches a pack, not a dictionary ---------------- */
const sTag = '<script id="live8-i18n">';
const s0 = html.indexOf(sTag);
const s1 = html.indexOf("</script>", s0);
const engine = html.slice(s0 + sTag.length, s1);
ok("the language engine is still inline", engine.length > 3000, engine.length);
ok("the engine fetches i18n/<lang>.json", engine.indexOf('fetch("i18n/" + code + ".json"') !== -1);
ok("the engine keeps the ?lang= deep link", engine.indexOf("URLSearchParams") !== -1);
ok("the engine keeps the stored choice", engine.indexOf("localStorage.getItem(KEY)") !== -1);

/* ---------------- 3 · every pack is complete ---------------- */
const packs = {};
LANGS.forEach((code) => {
  const file = path.join(ROOT, "i18n", code + ".json");
  ok(code + ".json exists", fs.existsSync(file));
  if (!fs.existsSync(file)) return;
  const raw = fs.readFileSync(file, "utf8");
  let pack = null;
  try { pack = JSON.parse(raw); } catch (e) { ok(code + ".json parses", false, e.message); return; }
  packs[code] = pack;
  ok(code + ".json names its language", pack.lang === code, pack.lang);
  ok(code + ".json carries static copy", !!pack.L && Object.keys(pack.L).length > 500, pack.L && Object.keys(pack.L).length);
  ok(code + ".json carries runtime copy", !!pack.D && Object.keys(pack.D).length > 1900, pack.D && Object.keys(pack.D).length);
  /* 2026-12-10: each pack also carries T, the copy map — the last mile of
     visible text that has no key of its own (long paragraphs, chips, status
     lines). That is ~640 strings per language, about 9 KB gzipped, so the fair
     size moves from 70 KB to 90 KB; the seven-language payload a reader pays
     for is still one pack, fetched only when that language is chosen. */
  ok(code + ".json is a fair size (gzip < 90 KB)", zlib.gzipSync(Buffer.from(raw)).length < 90 * 1024,
    zlib.gzipSync(Buffer.from(raw)).length);
});

const dKeys = Object.keys(packs.ko ? packs.ko.D : {});
const emptyD = [];
dKeys.forEach((k) => {
  LANGS.forEach((code) => {
    const v = packs[code] && packs[code].D[k];
    if (typeof v !== "string" || !v.trim()) emptyD.push(code + ":" + k);
  });
});
ok("every runtime key is translated six ways", emptyD.length === 0, emptyD.slice(0, 6));

const lKeys = Object.keys(packs.ko ? packs.ko.L : {});
const emptyL = [];
lKeys.forEach((k) => {
  LANGS.forEach((code) => {
    const v = packs[code] && packs[code].L[k];
    if (typeof v !== "string" || !v.trim()) emptyL.push(code + ":" + k);
  });
});
ok("every static key is translated six ways", emptyL.length === 0, emptyL.slice(0, 6));

LANGS.forEach((code) => {
  const a = Object.keys(packs[code].D).sort().join("|");
  const b = dKeys.slice().sort().join("|");
  ok(code + " ships the same runtime keys as ko", a === b);
});

/* the inline DEN table has to carry every key the panels ask t() for */
const denMatch = engine.match(/var DEN = \{([\s\S]*?)\n  \};/);
ok("DEN parses", !!denMatch);
if (denMatch) {
  let den = null;
  try { den = new Function("return {" + denMatch[1] + "};")(); } catch (e) { den = null; }
  ok("DEN is a plain table", !!den);
  if (den) {
    const missing = dKeys.filter((k) => typeof den[k] !== "string" || !den[k].trim());
    ok("DEN covers every runtime key with English", missing.length === 0, missing.slice(0, 6));
  }
}

/* ---------------- 4 · the engine boots English with no request, then switches ---------------- */
function boot(opts) {
  const calls = [];
  const store = Object.assign({}, (opts && opts.stored) || {});
  function fetchStub(url) {
    calls.push(url);
    if (opts && opts.fail) return Promise.reject(new Error("offline"));
    const code = String(url).replace("i18n/", "").replace(".json", "");
    return Promise.resolve({
      ok: !!packs[code],
      status: packs[code] ? 200 : 404,
      json: function () { return Promise.resolve(packs[code] || {}); }
    });
  }
  const document = {
    documentElement: {},
    title: "initial title",
    getElementById: function () { return null; },
    querySelectorAll: function () { return []; },
    addEventListener: function () {},
    dispatchEvent: function () {},
    createTextNode: function (t) { return { nodeType: 3, nodeValue: t }; }
  };
  const window = { fetch: fetchStub, URLSearchParams: URLSearchParams, addEventListener: function () {} };
  const location = { search: (opts && opts.search) || "" };
  const localStorage = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem: function (k, v) { store[k] = v; }
  };
  function CustomEvent(name, init) { this.type = name; this.detail = init && init.detail; }
  const fn = new Function("window", "document", "localStorage", "location", "CustomEvent", "fetch", engine);
  fn(window, document, localStorage, location, CustomEvent, fetchStub);
  return { api: window.AutoCatI18n, calls: calls, store: store, document: document };
}

function tick() { return new Promise(function (r) { setTimeout(r, 5); }); }

(async function main() {
  /* 4.1 plain English visit: no pack request at all */
  const en = boot({});
  ok("the engine exposes its API", !!en.api && typeof en.api.set === "function");
  ok("English boot fetches nothing", en.calls.length === 0, en.calls);
  ok("English boot leaves the page title alone", en.document.title.indexOf("AutoCat") !== -1, en.document.title);
  ok("English runtime copy reads from DEN", en.api.t("hm.liq") === "Liquidity", en.api.t("hm.liq"));
  ok("English is the reported language", en.api.lang === "en", en.api.lang);
  ok("a missing key falls back to itself", en.api.t("no.such.key") === "no.such.key");
  ok("English counts as ready", en.api.ready("en") === true);
  ok("Korean is not ready before it is asked for", en.api.ready("ko") === false);

  /* 4.2 the switch: one fetch, then Korean copy */
  en.api.set("ko");
  ok("switching to Korean fetches its pack", en.calls.length === 1 && en.calls[0] === "i18n/ko.json", en.calls);
  await tick();
  ok("Korean becomes the live language", en.api.lang === "ko", en.api.lang);
  ok("Korean.copy replaces the English runtime string", en.api.t("hm.liq") === packs.ko.D["hm.liq"], en.api.t("hm.liq"));
  ok("the page title switches to Korean", en.document.title === "AutoCat ($AUTOCAT) — 무료 솔라나 AI 툴 176개 · 페이퍼 트레이딩 아레나", en.document.title);
  ok("the html lang attribute follows", en.document.documentElement.lang === "ko", en.document.documentElement.lang);
  ok("the choice is stored", en.store.autocat_lang === "ko", en.store.autocat_lang);
  ok("a second switch to the same language fetches nothing new", (en.api.set("ko"), en.calls.length === 1), en.calls);
  ok("t() takes its variables", typeof en.api.t("sc.agoM", { n: 5 }) === "string" && en.api.t("sc.agoM", { n: 5 }).indexOf("5") !== -1);

  /* 4.3 going back to English needs nothing on the wire */
  en.api.set("en");
  ok("back to English fetches nothing", en.calls.length === 1, en.calls);
  ok("back to English restores the copy", en.api.t("hm.liq") === "Liquidity", en.api.t("hm.liq"));
  ok("back to English stores the choice", en.store.autocat_lang === "en", en.store.autocat_lang);

  /* 4.4 a stored language boots straight into it */
  const ko = boot({ stored: { autocat_lang: "ko" } });
  ok("a stored choice fetches only that pack", ko.calls.length === 1 && ko.calls[0] === "i18n/ko.json", ko.calls);
  await tick();
  ok("a stored choice lands on boot", ko.api.lang === "ko", ko.api.lang);

  /* 4.5 ?lang= wins over the stored value */
  const ja = boot({ stored: { autocat_lang: "ko" }, search: "?lang=ja" });
  ok("the deep link fetches its own pack", ja.calls.length === 1 && ja.calls[0] === "i18n/ja.json", ja.calls);
  await tick();
  ok("the deep link lands on boot", ja.api.lang === "ja", ja.api.lang);

  /* 4.6 an unknown code is English, and costs nothing */
  const xx = boot({});
  xx.api.set("xx");
  await tick();
  ok("an unknown language falls back to English", xx.api.lang === "en", xx.api.lang);
  ok("an unknown language fetches nothing", xx.calls.length === 0, xx.calls);

  /* 4.7 a failed fetch keeps the page English instead of blanking it */
  const broken = boot({ fail: true });
  broken.api.set("ko");
  await tick();
  ok("a failed pack keeps English", broken.api.lang === "en", broken.api.lang);
  ok("a failed pack stores nothing", broken.store.autocat_lang === undefined, broken.store.autocat_lang);
  ok("a failed fetch is remembered as not ready", broken.api.ready("ko") === false);

  if (failures) {
    console.error("\n" + failures + " i18n split check" + (failures === 1 ? "" : "s") + " failed.");
    process.exit(1);
  }
  console.log("\nAll i18n split checks passed.");
})();
