/*!
 * My toolbox — the tools you used, kept at the top of the page.
 *
 * What it does, in three lines:
 *
 *   · open any of the 32 tool pages (/dev/pdf-merge, /dev/qr-generator, …) and
 *     it goes into "Recent", newest first, six deep;
 *   · press ☆ Save on a tool page — or ★ on a card on /dev/ or /easy/ — and it
 *     goes into "Saved", eight deep, and stays there;
 *   · on /, /dev/ and /easy/ the two rows are printed as chips under the
 *     search box, and they are not printed at all until one of them has
 *     something in it, so a first visit looks exactly as it did before.
 *
 * Where it lives: two localStorage keys on this device, nothing else. No
 * request, no account, no cookie, no analytics event. Clearing site data
 * clears the toolbox. The two keys are
 *
 *   autocat_recent_tools = ["uuid-hash", "pdf-merge", …]   (max 6)
 *   autocat_fav_tools    = ["qr-generator", …]              (max 8)
 *
 * The strip this replaced kept both lists in one key (autocat.tools.v1); a
 * visitor who starred a tool before 2026-12-18 has that key read once, merged
 * into the two above and removed, so nothing anyone saved is lost.
 *
 * Progressive: with the script blocked, every page is exactly what it was.
 */
(function () {
  "use strict";

  var FAV_KEY = "autocat_fav_tools";
  var RECENT_KEY = "autocat_recent_tools";
  var LEGACY_KEY = "autocat.tools.v1";
  var FAV_MAX = 8;
  var RECENT_MAX = 6;

  /* Short names for the chips — the cards carry marketing headings ("Make a
     photo smaller") and a chip needs a label that fits one line. Only a tool
     listed here can be saved or remembered. */
  var TOOLS = {
    "pdf-merge": "Merge & split PDFs",
    "image-compressor": "Shrink a photo",
    "qr-generator": "QR code",
    "password-generator": "Password",
    "word-counter": "Word & letter count",
    "pomodoro-timer": "25-minute timer",
    "unit-converter": "Unit converter",
    "percentage-calculator": "Percentages",
    "tip-split-calculator": "Tip & bill split",
    "date-calculator": "Date calculator",
    "loan-calculator": "Loan calculator",
    "bmi-calorie-calculator": "BMI & calories",
    "timezone-converter": "Time zones",
    "compound-interest-calculator": "Compound interest",
    "json-formatter": "JSON formatter",
    "regex-tester": "Regex tester",
    "jwt-decoder": "JWT decoder",
    "base64-url": "Base64 / URL",
    "base58": "Base58 & hex",
    "cron-parser": "Cron parser",
    "csv-json-converter": "CSV ⇄ JSON",
    "sql-formatter": "SQL formatter",
    "timestamp-converter": "Timestamps",
    "uuid-hash": "UUID & hash",
    "diff-checker": "Diff checker",
    "markdown-preview": "Markdown preview",
    "utm-builder": "UTM builder",
    "color-converter": "Colour converter",
    "slippage-calculator": "Swap slippage",
    "fdv-calculator": "FDV & dilution",
    "lamports-rent": "Lamports & rent",
    "priority-fee": "Priority fee"
  };

  function known(slug) { return Object.prototype.hasOwnProperty.call(TOOLS, slug); }

  function list(key, max) {
    try {
      var raw = window.localStorage.getItem(key);
      var data = raw ? JSON.parse(raw) : null;
      if (!Array.isArray(data)) return [];
      var out = [];
      data.forEach(function (s) {
        if (typeof s === "string" && known(s) && out.indexOf(s) === -1) out.push(s);
      });
      return out.slice(0, max);
    } catch (e) {
      return [];
    }
  }
  function store(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }

  /* one-time move out of the key the old strip wrote */
  function migrate() {
    try {
      var raw = window.localStorage.getItem(LEGACY_KEY);
      if (!raw) return;
      var old = JSON.parse(raw) || {};
      var favs = list(FAV_KEY, FAV_MAX);
      var recent = list(RECENT_KEY, RECENT_MAX);
      (Array.isArray(old.pins) ? old.pins : []).concat(favs).forEach(function (s) {
        if (known(s) && favs.indexOf(s) === -1) favs.push(s);
      });
      (Array.isArray(old.recent) ? old.recent : []).concat(recent).forEach(function (s) {
        if (known(s) && recent.indexOf(s) === -1) recent.push(s);
      });
      store(FAV_KEY, favs.slice(0, FAV_MAX));
      store(RECENT_KEY, recent.slice(0, RECENT_MAX));
      window.localStorage.removeItem(LEGACY_KEY);
    } catch (e) { /* unreadable legacy value: leave it alone */ }
  }

  function favs() { return list(FAV_KEY, FAV_MAX); }
  function recents() { return list(RECENT_KEY, RECENT_MAX); }
  function isFav(slug) { return favs().indexOf(slug) !== -1; }

  function toggleFav(slug) {
    if (!known(slug)) return false;
    var all = favs();
    var on = all.indexOf(slug) !== -1;
    if (on) all = all.filter(function (s) { return s !== slug; });
    else all.unshift(slug);
    store(FAV_KEY, all.slice(0, FAV_MAX));
    return !on;
  }

  function noteRecent(slug) {
    if (!known(slug)) return;
    var all = recents().filter(function (s) { return s !== slug; });
    all.unshift(slug);
    store(RECENT_KEY, all.slice(0, RECENT_MAX));
  }

  /* ---- which page is this? --------------------------------------------- */
  var HUB = { "/": 1, "/index.html": 1, "/dev/": 1, "/dev/index.html": 1, "/easy/": 1, "/easy/index.html": 1 };
  function here() {
    var p = window.location.pathname || "/";
    return { path: p, isHub: !!HUB[p], slug: (p.match(/^\/dev\/([a-z0-9-]+)(?:\.html)?$/) || [])[1] || "" };
  }

  /* ---- styles ----------------------------------------------------------- */
  var CSS = [
    ".pr-bar{margin:16px auto 8px;max-width:720px;border:1px solid rgba(153,69,255,.26);border-radius:16px;",
    "background:linear-gradient(180deg,rgba(153,69,255,.10),rgba(255,255,255,.02));padding:12px 14px;text-align:left}",
    ".pr-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px;margin:0 0 9px}",
    ".pr-title{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#14F195}",
    ".pr-note{font-size:11.5px;color:#8C84A8}",
    ".pr-row{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:0 0 7px;min-width:0}",
    ".pr-row:last-child{margin-bottom:0}",
    ".pr-lab{flex:0 0 auto;font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;",
    "color:#A79FC4;margin:0 2px 0 0}",
    ".pr-chipwrap{display:inline-flex;align-items:center;max-width:100%;min-width:0;",
    "border:1px solid rgba(255,255,255,.12);border-radius:999px;background:rgba(255,255,255,.05);overflow:hidden}",
    ".pr-chip{display:block;padding:6px 11px;font-size:12.5px;font-weight:700;color:#F3F0FF;",
    "text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62vw}",
    ".pr-chip:hover{color:#c9a8ff;text-decoration:none}",
    ".pr-x{border:0;background:transparent;color:#A79FC4;font-size:11px;line-height:1;padding:6px 9px 6px 4px;",
    "cursor:pointer;font-family:inherit}",
    ".pr-x:hover{color:#FFB3B3}",
    ".pr-save{margin:2px 0 14px}",
    ".pr-save-btn{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 14px;cursor:pointer;",
    "border:1px solid rgba(255,255,255,.16);border-radius:999px;background:rgba(255,255,255,.04);",
    "color:#CFC8E6;font:inherit;font-size:13px;font-weight:700;line-height:1}",
    ".pr-save-btn:hover{border-color:#9945FF;color:#E6DCFF}",
    ".pr-save-btn[aria-pressed=\"true\"]{color:#FFD166;border-color:rgba(255,209,102,.55);background:rgba(255,209,102,.12)}",
    ".pr-star{position:absolute;top:7px;right:7px;z-index:2;width:30px;height:30px;display:inline-flex;",
    "align-items:center;justify-content:center;border:1px solid rgba(255,255,255,.14);border-radius:9px;",
    "background:rgba(6,4,15,.72);color:#7C749B;font-size:14px;line-height:1;cursor:pointer;padding:0}",
    ".pr-star:hover{border-color:#9945FF;color:#c9a8ff}",
    ".pr-star[aria-pressed=\"true\"]{color:#FFD166;border-color:rgba(255,209,102,.55);background:rgba(255,209,102,.12)}",
    ".card.pr-hasstar{position:relative}",
    ".card.pr-hasstar .go{padding-right:38px}",
    "@media (max-width:520px){.pr-chip{max-width:70vw}.pr-bar{padding:11px 12px}}"
  ].join("");

  function injectStyle() {
    if (document.getElementById("pr-style")) return;
    var st = document.createElement("style");
    st.id = "pr-style";
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ---- the strip on a hub ---------------------------------------------- */
  var ui = null;

  function chip(slug, removable) {
    var wrap = document.createElement("span");
    wrap.className = "pr-chipwrap";
    var a = document.createElement("a");
    a.className = "pr-chip";
    a.href = "/dev/" + slug;
    a.textContent = TOOLS[slug];
    wrap.appendChild(a);
    if (removable) {
      var x = document.createElement("button");
      x.type = "button";
      x.className = "pr-x";
      x.setAttribute("aria-label", "Remove " + TOOLS[slug] + " from saved");
      x.textContent = "✕";
      x.addEventListener("click", function () { toggleFav(slug); render(); });
      wrap.appendChild(x);
    }
    return wrap;
  }

  function row(label, slugs, removable) {
    var el = document.createElement("div");
    el.className = "pr-row";
    if (!slugs.length) { el.hidden = true; return el; }
    var lab = document.createElement("span");
    lab.className = "pr-lab";
    lab.textContent = label;
    el.appendChild(lab);
    slugs.forEach(function (s) { el.appendChild(chip(s, removable)); });
    return el;
  }

  function build() {
    var main = document.querySelector("main");
    if (!main) return false;
    var bar = document.createElement("section");
    bar.className = "pr-bar";
    bar.id = "acToolbox";
    bar.setAttribute("aria-label", "My toolbox");

    var head = document.createElement("div");
    head.className = "pr-head";
    var title = document.createElement("span");
    title.className = "pr-title";
    title.textContent = "My toolbox";
    var note = document.createElement("span");
    note.className = "pr-note";
    note.textContent = "Kept in this browser only — nothing is sent anywhere.";
    head.appendChild(title);
    head.appendChild(note);
    bar.appendChild(head);

    var favRow = document.createElement("div");
    favRow.id = "prFavRow";
    var recRow = document.createElement("div");
    recRow.id = "prRecentRow";
    bar.appendChild(favRow);
    bar.appendChild(recRow);

    /* under the search box when there is one — the box may sit inside the
       hero rather than in <main>, so the bar follows it wherever it is —
       otherwise the first thing under the title block */
    var anchor = document.getElementById("acSearch");
    if (anchor && anchor.parentNode) {
      if (anchor.nextSibling) anchor.parentNode.insertBefore(bar, anchor.nextSibling);
      else anchor.parentNode.appendChild(bar);
    } else {
      var first = main.querySelector(".chips") || main.querySelector("section") || main.firstChild;
      if (first && first.parentNode === main) main.insertBefore(bar, first);
      else main.appendChild(bar);
    }

    ui = { bar: bar, favs: favRow, recent: recRow };
    return true;
  }

  function render() {
    if (!ui) return;
    var saved = favs();
    var recent = recents().filter(function (s) { return saved.indexOf(s) === -1; });

    [ui.favs, ui.recent].forEach(function (el) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });
    ui.favs = row("Saved", saved, true);
    ui.recent = row("Recent", recent, false);
    ui.bar.appendChild(ui.favs);
    ui.bar.appendChild(ui.recent);

    /* an empty toolbox is not printed at all: a first visit must look exactly
       like the page did before this feature existed */
    var any = saved.length > 0 || recent.length > 0;
    ui.bar.hidden = !any;
    if (ui.bar.style) ui.bar.style.display = any ? "" : "none";
  }

  /* ---- the ☆ Save button on a tool page -------------------------------- */
  function saveButton(slug) {
    var main = document.querySelector("main");
    if (!main) return;
    var h1 = main.querySelector("h1");
    if (!h1 || !h1.parentNode) return;
    if (document.getElementById("prSave")) return;

    var wrap = document.createElement("div");
    wrap.className = "pr-save";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "prSave";
    btn.className = "pr-save-btn";
    btn.setAttribute("aria-pressed", isFav(slug) ? "true" : "false");
    btn.textContent = isFav(slug) ? "★ Saved" : "☆ Save";
    btn.addEventListener("click", function () {
      var on = toggleFav(slug);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.textContent = on ? "★ Saved" : "☆ Save";
    });
    wrap.appendChild(btn);
    h1.parentNode.insertBefore(wrap, h1.nextSibling);
  }

  /* ---- ★ on the cards of /dev/ and /easy/ ------------------------------- */
  function slugOf(a) {
    var m = (a.getAttribute("href") || "").match(/^\/dev\/([a-z0-9-]+)(?:\.html)?(?:[?#].*)?$/);
    return m ? m[1] : "";
  }

  function decorate() {
    Array.prototype.forEach.call(document.querySelectorAll("a.card"), function (card) {
      var slug = slugOf(card);
      if (!slug || !known(slug) || card.getAttribute("data-pr-slug")) return;
      card.setAttribute("data-pr-slug", slug);
      card.className += " pr-hasstar";
      var star = document.createElement("button");
      star.type = "button";
      star.className = "pr-star";
      star.textContent = "★";
      star.setAttribute("aria-pressed", isFav(slug) ? "true" : "false");
      star.setAttribute("aria-label", (isFav(slug) ? "Remove " : "Save ") + TOOLS[slug]);
      star.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var on = toggleFav(slug);
        star.setAttribute("aria-pressed", on ? "true" : "false");
        star.setAttribute("aria-label", (on ? "Remove " : "Save ") + TOOLS[slug]);
        render();
      });
      card.appendChild(star);
      card.addEventListener("click", function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest(".pr-star")) return;
        noteRecent(slug);
      });
    });
  }

  function start() {
    try { if (!window.localStorage) return; } catch (e) { return; }
    migrate();
    injectStyle();
    var page = here();
    if (page.slug && known(page.slug)) {
      noteRecent(page.slug);
      saveButton(page.slug);
    }
    if (page.isHub) {
      decorate();
      if (build()) render();
    }
  }

  /* a small handle for the tests, not used by the page itself */
  window.AutoCatToolbox = {
    TOOLS: TOOLS, FAV_KEY: FAV_KEY, RECENT_KEY: RECENT_KEY, LEGACY_KEY: LEGACY_KEY,
    FAV_MAX: FAV_MAX, RECENT_MAX: RECENT_MAX,
    favs: favs, recents: recents, toggleFav: toggleFav, noteRecent: noteRecent,
    isFav: isFav, migrate: migrate, here: here, render: render
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
