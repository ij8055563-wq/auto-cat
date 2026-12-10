/*!
 * Pinned & recent — the strip at the top of /dev/ and /easy/.
 *
 * What it does: remembers the tools you open on this site and the ones you
 * star, and puts them at the top of both hub pages. Both lists live in
 * localStorage on this device and nothing else: there is no request, no
 * account, no cookie, and clearing site data clears them.
 *
 *   autocat.tools.v1 = { pins: [slug, …], recent: [slug, …] }
 *
 * Slugs are the file names under /dev/, so a link is rebuilt as
 * /dev/<slug>.html. The script is progressive: with it blocked, both hubs
 * are exactly what they were.
 */
(function () {
  "use strict";

  var KEY = "autocat.tools.v1";
  var RECENT_MAX = 4;
  var PINS_MAX = 8;

  /* Short names for the cards on both hubs — the card headings carry
     marketing words ("Make a photo smaller") and the finder needs a label
     that fits one line. Only a tool that is listed here can be pinned. */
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

  function read() {
    try {
      var raw = window.localStorage.getItem(KEY);
      var data = raw ? JSON.parse(raw) : null;
      if (!data || typeof data !== "object") return { pins: [], recent: [] };
      return {
        pins: Array.isArray(data.pins) ? data.pins.filter(known).slice(0, PINS_MAX) : [],
        recent: Array.isArray(data.recent) ? data.recent.filter(known).slice(0, RECENT_MAX) : []
      };
    } catch (e) {
      return { pins: [], recent: [] };
    }
  }
  function known(slug) { return Object.prototype.hasOwnProperty.call(TOOLS, slug); }
  function write(data) {
    try { window.localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* private mode: keep the page working */ }
  }
  function slugOf(a) {
    var m = (a.getAttribute("href") || "").match(/^\/dev\/([a-z0-9-]+)\.html(?:[?#].*)?$/);
    return m ? m[1] : "";
  }

  /* ---------------- styles ---------------- */
  var CSS = [
    ".pr-bar{margin:18px 0 6px;border:1px solid rgba(153,69,255,.28);border-radius:16px;",
    "background:linear-gradient(180deg,rgba(153,69,255,.10),rgba(255,255,255,.02));padding:12px 14px}",
    ".pr-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px;margin:0 0 8px}",
    ".pr-title{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#14F195}",
    ".pr-note{font-size:11.5px;color:#7C749B}",
    ".pr-row{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 7px;min-width:0}",
    ".pr-row:last-child{margin-bottom:0}",
    ".pr-lab{flex:0 0 100%;font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#A79FC4;",
    "margin:0 0 -1px}",
    ".pr-chipwrap{display:inline-flex;align-items:center;max-width:100%;min-width:0;",
    "border:1px solid rgba(255,255,255,.12);border-radius:999px;background:rgba(255,255,255,.05);overflow:hidden}",
    ".pr-chip{display:block;padding:6px 4px 6px 11px;font-size:12.5px;font-weight:700;color:#F3F0FF;",
    "text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:60vw}",
    ".pr-chip:hover{color:#c9a8ff}",
    ".pr-x{border:0;background:transparent;color:#A79FC4;font-size:11px;line-height:1;padding:6px 9px 6px 6px;cursor:pointer;font-family:inherit}",
    ".pr-x:hover{color:#FFB3B3}",
    ".pr-empty{font-size:12.5px;color:#A79FC4;margin:0}",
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

  /* ---------------- the strip ---------------- */
  var ui = null;

  function build() {
    var main = document.querySelector("main");
    if (!main) return false;
    var bar = document.createElement("section");
    bar.className = "pr-bar";
    bar.id = "prBar";
    bar.setAttribute("aria-label", "Pinned and recent tools");
    bar.innerHTML =
      '<div class="pr-head"><span class="pr-title">Pinned &amp; recent</span>' +
      '<span class="pr-note">Kept in this browser only — nothing is sent anywhere.</span></div>' +
      '<div class="pr-row" id="prPinsRow" hidden><span class="pr-lab">Pinned</span></div>' +
      '<div class="pr-row" id="prRecentRow" hidden><span class="pr-lab">Recent</span></div>' +
      '<p class="pr-empty" id="prEmpty">Tap ★ on any card to keep it here. The last four tools you open show up under Recent.</p>';

    /* first thing under the title block: before the chips on both hubs,
       otherwise before the first section */
    var anchor = main.querySelector(".chips") || main.querySelector("section") || main.firstChild;
    if (anchor && anchor.parentNode === main) main.insertBefore(bar, anchor);
    else main.insertBefore(bar, main.firstChild);

    ui = {
      bar: bar,
      pins: bar.querySelector("#prPinsRow"),
      recent: bar.querySelector("#prRecentRow"),
      empty: bar.querySelector("#prEmpty")
    };
    return true;
  }

  function chip(slug, removable) {
    var wrap = document.createElement("span");
    wrap.className = "pr-chipwrap";
    var a = document.createElement("a");
    a.className = "pr-chip";
    a.href = "/dev/" + slug + ".html";
    a.textContent = TOOLS[slug];
    wrap.appendChild(a);
    if (removable) {
      var x = document.createElement("button");
      x.type = "button";
      x.className = "pr-x";
      x.setAttribute("aria-label", "Remove " + TOOLS[slug] + " from pinned");
      x.textContent = "✕";
      x.addEventListener("click", function () { togglePin(slug, false); });
      wrap.appendChild(x);
    }
    return wrap;
  }

  function render() {
    if (!ui) return;
    var data = read();
    var recent = data.recent.filter(function (s) { return data.pins.indexOf(s) === -1; });

    ui.pins.innerHTML = "";
    ui.pins.hidden = data.pins.length === 0;
    if (data.pins.length) {
      var lab = document.createElement("span");
      lab.className = "pr-lab";
      lab.textContent = "Pinned";
      ui.pins.appendChild(lab);
      data.pins.forEach(function (s) { ui.pins.appendChild(chip(s, true)); });
    }

    ui.recent.innerHTML = "";
    ui.recent.hidden = recent.length === 0;
    if (recent.length) {
      var lab2 = document.createElement("span");
      lab2.className = "pr-lab";
      lab2.textContent = "Recent";
      ui.recent.appendChild(lab2);
      recent.forEach(function (s) { ui.recent.appendChild(chip(s, false)); });
    }

    ui.empty.hidden = data.pins.length > 0 || recent.length > 0;

    /* keep the stars on the cards in step */
    Array.prototype.forEach.call(document.querySelectorAll("a.card[data-pr-slug]"), function (card) {
      var star = card.querySelector(".pr-star");
      if (star) star.setAttribute("aria-pressed", data.pins.indexOf(card.getAttribute("data-pr-slug")) === -1 ? "false" : "true");
    });
  }

  function togglePin(slug, force) {
    var data = read();
    var on = data.pins.indexOf(slug) !== -1;
    var next = typeof force === "boolean" ? force : !on;
    if (next && !on) data.pins.unshift(slug);
    if (!next) data.pins = data.pins.filter(function (s) { return s !== slug; });
    data.pins = data.pins.slice(0, PINS_MAX);
    write(data);
    render();
  }

  function noteRecent(slug) {
    var data = read();
    data.recent = [slug].concat(data.recent.filter(function (s) { return s !== slug; })).slice(0, RECENT_MAX);
    write(data);
    /* no render: the click is already navigating away */
  }

  /* ---------------- stars on the cards ---------------- */
  function decorate() {
    Array.prototype.forEach.call(document.querySelectorAll("a.card"), function (card) {
      var slug = slugOf(card);
      if (!slug || !known(slug) || card.hasAttribute("data-pr-slug")) return;
      card.setAttribute("data-pr-slug", slug);
      card.classList.add("pr-hasstar");
      var star = document.createElement("button");
      star.type = "button";
      star.className = "pr-star";
      star.textContent = "★";
      star.setAttribute("aria-pressed", "false");
      star.setAttribute("aria-label", "Pin " + TOOLS[slug] + " to the top of this page");
      star.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        togglePin(slug);
        star.setAttribute("aria-label", (star.getAttribute("aria-pressed") === "true" ? "Unpin " : "Pin ") + TOOLS[slug] + " to the top of this page");
      });
      card.appendChild(star);
      card.addEventListener("click", function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest(".pr-star")) return;
        noteRecent(slug);
      });
    });
  }

  function start() {
    if (!window.localStorage) return;
    injectStyle();
    decorate();
    if (build()) render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
