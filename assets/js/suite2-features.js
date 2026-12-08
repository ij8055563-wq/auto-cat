/* =====================================================================
   AutoCat — SUITE2.

   This file used to sit inline in index.html. On 2026-12-08 it moved out
   so a phone paints the first screen without parsing it: the page loads
   it when its section comes near the viewport (see the LAZY DESKS loader
   at the end of index.html). The code below is unchanged.
   ===================================================================== */
/* =====================================================================
   AI suite 2.0 — Solana hot-pool radar, $AUTOCAT upside simulator and the
   wallet X-ray. Free public APIs only (GeckoTerminal, DexScreener,
   Coinbase, public Solana RPC). Read-only: nothing is stored or signed.
   ===================================================================== */
(function () {
  "use strict";

  var Q = window.AutoCatQuant;
  if (!Q) return;
  var CA = "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump";
  var BOT = "https://t.me/autocat_sol_ai_bot";
  var BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function usd(v) {
    var n = num(v);
    if (n === null) return "—";
    var a = Math.abs(n);
    if (a >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    if (a >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (a >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    if (a >= 1) return "$" + n.toFixed(2);
    return "$" + n.toPrecision(3);
  }
  function money(v) {
    var n = num(v);
    if (n === null) return "—";
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function fmtMc(v) {
    var n = num(v);
    if (n === null || n <= 0) return "—";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e4) return "$" + Math.round(n / 1e3) + "K";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(2) + "K";
    return "$" + Math.round(n);
  }
  function pct(v) {
    var n = num(v);
    if (n === null) return "—";
    return (n >= 0 ? "+" : "") + n.toFixed(2) + "%";
  }
  function priceText(v) {
    var n = num(v);
    if (n === null || n <= 0) return "—";
    if (n >= 1) return "$" + n.toFixed(2);
    if (n >= 0.01) return "$" + n.toFixed(4);
    return "$" + n.toPrecision(3);
  }
  function shortCa(ca) { return ca.length > 14 ? ca.slice(0, 6) + "…" + ca.slice(-4) : ca; }
  function clock() { return new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); }
  function ago(ms) {
    if (ms === null) return "—";
    var s = Math.max(0, (Date.now() - ms) / 1000);
    if (s < 60) return Math.round(s) + "s ago";
    if (s < 3600) return Math.round(s / 60) + "m ago";
    if (s < 86400) return Math.round(s / 3600) + "h ago";
    return Math.round(s / 86400) + "d ago";
  }
  function host(url) {
    try { return String(url).replace(/^https?:\/\//, "").split("/")[0]; } catch (e) { return ""; }
  }
  function fmtToken(n) {
    var v = num(n) || 0;
    if (v >= 1e6) return (v / 1e6).toFixed(2) + "M";
    if (v >= 1e3) return (v / 1e3).toFixed(2) + "K";
    return v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  }

  async function fetchJson(url, ms) {
    var ctl = new AbortController();
    var timer = setTimeout(function () { ctl.abort(); }, ms || 8000);
    try {
      var res = await fetch(url, { headers: { accept: "application/json" }, signal: ctl.signal });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  /* ---------------------- 2. hot pool radar ------------------------- */

  var radarOut = $("radarOut");
  var radarMsg = $("radarMsg");
  var radarBtn = $("radarRefresh");
  var radarTabHot = $("radarTabHot");
  var radarTabGrad = $("radarTabGrad");
  var radarTabSnipe = $("radarTabSnipe");
  var radarView = "hot";
  var radarBusy = false;

  function poolRowsFromGecko(data) {
    return (data || []).map(function (p) {
      var at = p.attributes || {};
      var rel = (p.relationships && p.relationships.base_token && p.relationships.base_token.data && p.relationships.base_token.data.id) || "";
      return {
        symbol: String(at.name || "TOKEN").split("/")[0].trim() || "TOKEN",
        mint: rel.indexOf("solana_") === 0 ? rel.slice(7) : "",
        price: num(at.base_token_price_usd),
        change: num(at.price_change_percentage && at.price_change_percentage.h24),
        volume: num(at.volume_usd && at.volume_usd.h24),
        liq: num(at.reserve_in_usd)
      };
    }).filter(function (r) { return r.mint; });
  }

  async function dexBoostRows() {
    var d = await fetchJson("https://api.dexscreener.com/token-boosts/top/v1", 9000);
    var list = (Array.isArray(d) ? d : []).filter(function (t) {
      return t && t.chainId === "solana" && t.tokenAddress;
    }).slice(0, 5);
    var out = await Promise.all(list.map(async function (t) {
      try {
        var p = await fetchJson("https://api.dexscreener.com/latest/dex/tokens/" + t.tokenAddress, 8000);
        var pairs = ((p && p.pairs) || []).filter(function (x) { return x && x.chainId === "solana"; });
        pairs.sort(function (a, b) {
          return (num(b.volume && b.volume.h24) || 0) - (num(a.volume && a.volume.h24) || 0);
        });
        var best = pairs[0];
        if (!best) return null;
        return {
          symbol: (best.baseToken && best.baseToken.symbol) || "TOKEN",
          mint: t.tokenAddress,
          price: num(best.priceUsd),
          change: num(best.priceChange && best.priceChange.h24),
          volume: num(best.volume && best.volume.h24),
          liq: num(best.liquidity && best.liquidity.usd)
        };
      } catch (e) { return null; }
    }));
    return out.filter(Boolean);
  }

  function topPools(rows) {
    return rows.slice().sort(function (a, b) { return (b.volume || 0) - (a.volume || 0); }).slice(0, 5);
  }

  function renderRadar(rows, source) {
    if (!radarOut) return;
    radarOut.innerHTML = rows.map(function (r, i) {
      var cls = r.change === null ? "" : r.change >= 0 ? "up" : "down";
      return '<div class="radar-row">' +
        '<span class="radar-rank">' + (i + 1) + '</span>' +
        '<span class="radar-sym"><b>$' + esc(r.symbol) + '</b><span>vol ' + usd(r.volume) + '</span></span>' +
        '<span class="radar-px"><b>' + priceText(r.price) + '</b><span class="' + cls + '">' + pct(r.change) + '</span></span>' +
        '<button type="button" class="radar-scan" data-scan="' + esc(r.mint) + '">Scan</button>' +
      '</div>';
    }).join("");
    if (radarMsg) radarMsg.textContent = "Top 5 by 24h volume · " + source + " · " + clock() + " · refreshes every 2 min";
  }

  function renderRadarFail() {
    if (!radarOut) return;
    radarOut.innerHTML =
      '<div class="scan-card">' +
        '<div class="scan-head"><b>Radar is throttled</b></div>' +
        '<p class="scan-sub" style="margin:8px 0 0">GeckoTerminal and DexScreener did not answer this browser just now. The bot runs the same radar server-side.</p>' +
        '<div class="scan-cta">' +
          '<a href="' + BOT + '?text=%2Ftrending" target="_blank" rel="noopener noreferrer">🔥 Open /trending in the bot</a>' +
          '<button type="button" class="radar-scan" data-retry="1">↻ Try again</button>' +
        '</div>' +
      '</div>';
    if (radarMsg) radarMsg.textContent = "No free feed answered · tap Try again in a moment";
  }

  /* ---------------- ⚡ Graduating Soon (80–95% bonded) ---------------- */

  /** The bot's own board, computed server-side (Jupiter-backed, KV-cached). */
  var GRAD_API = "https://autocat-tg-bot.ij8055563.workers.dev/api/graduating";

  /** /api/graduating rows → the row shape the radar already draws. */
  function gradRowsFromApi(d) {
    var out = [];
    ((d && d.rows) || []).forEach(function (r) {
      var pct = num(r && r.progress);
      if (pct === null || pct <= 0) return;
      if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(String((r && r.mint) || ""))) return;
      out.push({
        mint: String(r.mint),
        symbol: String(r.symbol || "TOKEN").slice(0, 18),
        progress: pct,
        mcap: num(r.mcapUsd),
        liq: num(r.liq),
        vol24: num(r.vol24),
        chg1: num(r.chg1),
        txns24: num(r.txns24) || 0,
        band: !!r.band
      });
    });
    return out;
  }

  async function gradPools() {
    var urls = [
      "https://api.geckoterminal.com/api/v2/networks/solana/dexes/pump-fun/pools?page=1&sort=h24_volume_usd_desc",
      "https://api.geckoterminal.com/api/v2/networks/solana/dexes/pump-fun/pools?page=1&sort=h24_tx_count_desc"
    ];
    var seen = {}, out = [];
    for (var i = 0; i < urls.length; i += 1) {
      try {
        var d = await fetchJson(urls[i], 9000);
        ((d && d.data) || []).forEach(function (p) {
          var a = (p && p.attributes) || {};
          if (a.address && seen[a.address]) return;
          if (a.address) seen[a.address] = 1;
          out.push(p);
        });
      } catch (e) { /* the next sort may still answer */ }
    }
    return out;
  }

  /** SOL's USD level, read off any SOL-quoted curve pool (no extra request). */
  function solFromPools(pools) {
    for (var i = 0; i < (pools || []).length; i += 1) {
      var a = pools[i].attributes || {};
      if (/\/\s*w?sol\s*$/i.test(String(a.name || "")) && num(a.quote_token_price_usd) > 0) return num(a.quote_token_price_usd);
    }
    return null;
  }

  function renderGraduating(rows, note) {
    if (!radarOut) return;
    if (!rows.length) {
      radarOut.innerHTML =
        '<div class="scan-card">' +
          '<div class="scan-head"><b>Nothing in the window right now</b></div>' +
          '<p class="scan-sub" style="margin:8px 0 0">pump.fun graduates a coin in about 4 minutes on average, so the 80–95% window empties fast. Refresh to catch the next curve.</p>' +
          '<div class="scan-cta">' +
            '<a href="' + BOT_TEXT("/graduating") + '" target="_blank" rel="noopener noreferrer">⚡ /graduating in the bot</a>' +
            '<button type="button" class="radar-scan" data-retry="1">↻ Try again</button>' +
          '</div>' +
        '</div>';
      if (radarMsg) radarMsg.textContent = note || "No curve token inside the 80–95% window just now";
      return;
    }
    var R = window.AutoCatRace;
    radarOut.innerHTML = rows.map(function (r, i) {
      if (R) return R.rowHtml(r, i);
      var w = Math.max(0, Math.min(100, r.progress));
      return '<div class="radar-row">' +
        '<span class="radar-rank">' + (i + 1) + '</span>' +
        '<span class="radar-sym"><b>$' + esc(r.symbol) + '</b><span>MC ' + usd(r.mcap) + ' · 24h ' + usd(r.vol24) + '</span></span>' +
        '<span class="radar-bond' + (r.band ? ' is-band' : '') + '"><b>' + w.toFixed(1) + '%</b><em><i style="width:' + w + '%"></i></em><span>' + (r.band ? 'bonded' : 'next in line') + '</span></span>' +
        '<button type="button" class="radar-scan" data-scan="' + esc(r.mint) + '">Scan</button>' +
      '</div>';
    }).join("");
    if (radarMsg) {
      radarMsg.textContent = (rows.some(function (r) { return r.band; })
        ? "pump.fun curve · 80–95% window first · "
        : "pump.fun curve · nothing in 80–95%, closest curves · ") + clock() +
        (note ? " · " + note : "") + " · live race refreshes every 20s";
    }
  }

  async function loadGraduating() {
    if (!radarOut || radarBusy) return;
    radarBusy = true;
    if (radarBtn) radarBtn.disabled = true;
    if (radarMsg) radarMsg.textContent = "Reading the pump.fun curve feed…";

    // The bot reads the curve server-side (GeckoTerminal → DexScreener → Jupiter)
    // and keeps the last good board in KV, so this tab shows a real list even
    // when the browser itself is throttled by GeckoTerminal.
    var fromBot = [], botNote = "";
    try {
      var bd = await fetchJson(GRAD_API + "?t=" + Date.now(), 12000);
      fromBot = gradRowsFromApi(bd);
      if (fromBot.length) botNote = (bd.source ? "via " + bd.source : "bot board") + (bd.stale ? " · cached" : "");
    } catch (e) { fromBot = []; }

    if (fromBot.length) {
      radarBusy = false;
      if (radarBtn) radarBtn.disabled = false;
      renderGraduating(fromBot, botNote);
      return;
    }

    var pools = [];
    try { pools = await gradPools(); } catch (e) { pools = []; }
    radarBusy = false;
    if (radarBtn) radarBtn.disabled = false;
    if (!pools.length) { renderGraduating([], "Neither the bot's server-side board nor GeckoTerminal answered just now — tap Try again in a moment"); return; }
    var G = window.AutoCatGraduating;
    var rows = G ? G.pick(G.rowsFrom(pools, solFromPools(pools))) : [];
    renderGraduating(rows);
  }

  async function loadRadar() {
    if (!radarOut || radarBusy) return;
    if (radarView === "grad") return loadGraduating();
    if (radarView === "snipe") return loadSniper();
    radarBusy = true;
    if (radarBtn) radarBtn.disabled = true;
    if (radarMsg) radarMsg.textContent = "Reading GeckoTerminal…";
    var rows = [], source = "";
    try {
      var d = await fetchJson("https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?page=1", 9000);
      rows = poolRowsFromGecko(d && d.data);
      source = "GeckoTerminal trending";
    } catch (e1) { rows = []; }
    if (!rows.length) {
      try {
        var d2 = await fetchJson("https://api.geckoterminal.com/api/v2/networks/solana/pools?page=1&sort=h24_volume_usd_desc", 9000);
        rows = poolRowsFromGecko(d2 && d2.data);
        source = "GeckoTerminal top volume";
      } catch (e2) { rows = []; }
    }
    if (!rows.length) {
      try {
        rows = await dexBoostRows();
        source = "DexScreener boosts";
      } catch (e3) { rows = []; }
    }
    radarBusy = false;
    if (radarBtn) radarBtn.disabled = false;
    if (!rows.length) { renderRadarFail(); return; }
    renderRadar(topPools(rows), source);
  }

  /* ---------------- ⚡ New Pool Sniper (just-opened pools) ----------------
     GeckoTerminal's new_pools feed says what opened seconds ago; Jupiter's
     recent list supplies the mint / freeze / dev audit for the same mint.
     The filter and the row markup live in window.AutoCatSniper. */
  var SNIPE_GEO = "https://api.geckoterminal.com/api/v2/networks/solana/new_pools?page=1";
  var SNIPE_JUP = "https://lite-api.jup.ag/tokens/v2/recent";
  var SNIPE_SEARCH = "https://lite-api.jup.ag/tokens/v2/search?query=";
  var snipeBusy = false;

  async function loadSniper() {
    if (!radarOut || snipeBusy || !window.AutoCatSniper) return;
    snipeBusy = true;
    if (radarBtn) radarBtn.disabled = true;
    if (radarMsg) radarMsg.textContent = "Reading the pools that just opened…";
    var S = window.AutoCatSniper;
    var geo = null, jup = null;
    try { geo = await fetchJson(SNIPE_GEO, 9000); } catch (e) { geo = null; }
    try { jup = await fetchJson(SNIPE_JUP, 9000); } catch (e) { jup = null; }
    /* A Jupiter-only board is honest about itself: when GeckoTerminal is
       blocked (CORS or a 429) the same rows come from Jupiter's own list. */
    var list;
    var fresh = function (r) { return r.ageSec === null || r.ageSec <= 2700; };
    var geoRows = S.rowsFrom((geo && geo.data) || [], Array.isArray(jup) ? jup : (jup && jup.data) || [], Date.now());
    if (geoRows.length) {
      list = geoRows.filter(fresh).slice(0, 10);
    } else {
      list = S.rowsFromJup(Array.isArray(jup) ? jup : (jup && jup.data) || [], Date.now()).filter(fresh).slice(0, 10);
    }

    /* Jupiter's recent list lags a brand-new mint by seconds; one search call
       for the mints it missed fills the audit so a row never stays unknown
       just because of the order of two lists. */
    var missing = list.filter(function (r) { return !r.indexed; }).map(function (r) { return r.mint; });
    if (missing.length) {
      try {
        var found = await fetchJson(SNIPE_SEARCH + encodeURIComponent(missing.join(",")), 9000);
        if (Array.isArray(found)) S.mergeAudit(list, found);
      } catch (e) { /* the row then says unknown, never safe */ }
    }

    snipeBusy = false;
    if (radarBtn) radarBtn.disabled = false;
    if (radarView !== "snipe") return;
    var out = S.filter(list);
    radarOut.innerHTML = S.html(out);
    var source = geoRows.length ? "GeckoTerminal new_pools + Jupiter audit" : "Jupiter recent (GeckoTerminal did not answer)";
    if (radarMsg) {
      radarMsg.textContent = out.length
        ? source + " · " + clock() + " · PASS needs mint & freeze revoked and $3K+ liquidity · refreshes every 20s"
        : "No brand-new pool answered just now — tap Refresh radar in a moment";
    }
  }

  if (radarOut) {
    var raceTimer = null;
    var setRadarView = function (view) {
      radarView = view;
      if (radarTabHot) radarTabHot.setAttribute("aria-selected", view === "hot" ? "true" : "false");
      if (radarTabGrad) radarTabGrad.setAttribute("aria-selected", view === "grad" ? "true" : "false");
      if (radarTabSnipe) radarTabSnipe.setAttribute("aria-selected", view === "snipe" ? "true" : "false");
      loadRadar();
      // While the race or the sniper tab is open the board re-reads itself
      // every 20s, so the runners move and new pools actually appear.
      if (raceTimer) { clearInterval(raceTimer); raceTimer = null; }
      if (view === "grad") {
        raceTimer = setInterval(function () { if (radarView === "grad") loadGraduating(); }, 20000);
      } else if (view === "snipe") {
        raceTimer = setInterval(function () { if (radarView === "snipe") loadSniper(); }, 20000);
      }
    };
    if (radarTabHot) radarTabHot.addEventListener("click", function () { setRadarView("hot"); });
    if (radarTabGrad) radarTabGrad.addEventListener("click", function () { setRadarView("grad"); });
    if (radarTabSnipe) radarTabSnipe.addEventListener("click", function () { setRadarView("snipe"); });
    radarOut.addEventListener("click", function (e) {
      var retry = e.target.closest("[data-retry]");
      if (retry) { loadRadar(); return; }
      var btn = e.target.closest("[data-scan]");
      if (!btn) return;
      var mint = btn.getAttribute("data-scan");
      if (!mint) return;
      var input = $("scanInput");
      if (input) input.value = mint;
      if (typeof window.AutoCatScan === "function") window.AutoCatScan(mint);
      var panel = $("scanPanel");
      if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    radarOut.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var row = e.target.closest ? e.target.closest("[data-scan]")
        : (e.target.getAttribute && e.target.getAttribute("data-scan") ? e.target : null);
      if (!row) return;
      e.preventDefault();
      var mint = row.getAttribute("data-scan");
      if (mint && typeof window.AutoCatScan === "function") window.AutoCatScan(mint);
      var panel = $("scanPanel");
      if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    if (radarBtn) radarBtn.addEventListener("click", function () { loadRadar(); });
    setTimeout(loadRadar, 900);
    setInterval(loadRadar, 120000);
    /* The 🟢 LIVE toggle re-reads the radar and the simulator every 20 s. */
    if (window.AutoCatLive) {
      window.AutoCatLive.add("radar", function () { loadRadar(); }, 20);
      window.AutoCatLive.add("sim", loadSimMc, 30);
    }

    /* 🧭 Quick jump — one row of chips over the live grid, plus the header's
       Graduating link: scroll to the tool, flash it, and switch the radar tab
       when the target lives behind it. */
    var flash = function (el) {
      if (!el || !el.classList) return;
      el.classList.remove("is-flash");
      void el.offsetWidth;
      el.classList.add("is-flash");
      setTimeout(function () { el.classList.remove("is-flash"); }, 1600);
    };
    var goTo = function (el) {
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    var receiptMap = { xray: "[data-xray]", whale: ".whale", wash: "[data-wash]", exit: ".exit", survive: "[data-survive]" };
    var jumpTo = function (kind) {
      if (kind === "race") {
        setRadarView("grad");
        var rp = $("radarPanel");
        goTo(rp); flash(rp);
        return;
      }
      if (kind === "snipe") { setRadarView("snipe"); var sn = $("radarPanel"); goTo(sn); flash(sn); return; }
      if (kind === "hot") { setRadarView("hot"); var hp = $("radarPanel"); goTo(hp); flash(hp); return; }
      if (kind === "scan") { goTo($("scanPanel")); flash($("scanPanel")); return; }
      if (kind === "wallet") { goTo($("walletPanel")); flash($("walletPanel")); return; }
      if (kind === "tp") { goTo($("tpPanel")); flash($("tpPanel")); return; }
      if (kind === "link") { goTo($("linkPanel")); flash($("linkPanel")); return; }
      if (kind === "themes") { goTo($("metaPanel")); flash($("metaPanel")); return; }
      if (kind === "battle") { goTo($("battle")); flash($("battle")); return; }
      if (kind === "arena") { goTo($("arena")); flash($("arena")); return; }
      if (kind === "smart") { goTo($("smPanel")); flash($("smPanel")); return; }
      if (kind === "gems") { goTo($("gemPanel")); flash($("gemPanel")); return; }
      if (kind === "audit") { goTo($("auditPanel")); flash($("auditPanel")); return; }
      if (kind === "bubble") { goTo($("bubblePanel")); flash($("bubblePanel")); return; }
      if (kind === "dev") { goTo($("devPanel")); flash($("devPanel")); return; }
      var sel = receiptMap[kind];
      if (!sel) return;
      var target = scanOut && scanOut.querySelector(sel);
      if (target) { goTo(target); flash(target); return; }
      // No receipt yet: scan the CA in the box (or $AUTOCAT), then land on the card.
      var ca = $("scanInput") && $("scanInput").value ? $("scanInput").value : CA;
      if (typeof window.AutoCatScan === "function") window.AutoCatScan(ca);
      goTo($("scanPanel")); flash($("scanPanel"));
      setTimeout(function () {
        var late = scanOut && scanOut.querySelector(sel);
        if (late) { goTo(late); flash(late); }
      }, 1600);
    };
    document.querySelectorAll("[data-jump]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        jumpTo(a.getAttribute("data-jump"));
      });
    });
    /* The header's mobile strip is built after this script runs, so it calls
       the same jump through this handle instead of a listener of its own. */
    window.AutoCatJump = jumpTo;
  }

  /* -------------------- 3. upside simulator ------------------------- */

  var simCurMc = $("simCurMc");
  var simCurNote = $("simCurNote");
  var simAmts = $("simAmts");
  var simCustom = $("simCustom");
  var simRange = $("simRange");
  var simTargetEl = $("simTarget");
  var simOut = $("simOut");
  var simShare = $("simShare");
  var simState = { mc: null, invest: 50, target: Q.sliderToMc(667) };

  function simShareUrl() {
    var r = Q.simulate({ currentMc: simState.mc, targetMc: simState.target, invest: simState.invest });
    var body = r
      ? "$AUTOCAT at " + fmtMc(r.targetMc) + " = " + r.multiple.toFixed(2) + "x on " + money(r.invest) + ". I'm watching. 🐱"
      : "Watching $AUTOCAT go up. 🐱";
    return "https://twitter.com/intent/tweet?text=" + encodeURIComponent(body + "\n\nhttps://autocatsol.com/#live");
  }

  function simRender() {
    if (simTargetEl) simTargetEl.textContent = fmtMc(simState.target);
    if (simShare) simShare.setAttribute("href", simShareUrl());
    if (!simOut) return;
    var r = Q.simulate({ currentMc: simState.mc, targetMc: simState.target, invest: simState.invest });
    if (!r) {
      simOut.innerHTML = '<p class="sim-note">Reading the live $AUTOCAT market cap — the math starts the moment it lands.</p>';
      return;
    }
    var up = r.multiple >= 1;
    var cls = up ? "up" : "down";
    var pctTxt = (r.gainPct >= 0 ? "+" : "") + r.gainPct.toFixed(1) + "%";
    simOut.innerHTML =
      '<div class="sim-big">' +
        '<div><span>Your bag becomes</span><b class="' + cls + '">' + money(r.value) + '</b></div>' +
        '<div><span>From ' + money(r.invest) + '</span><b class="' + cls + '">' + r.multiple.toFixed(2) + 'x</b></div>' +
      '</div>' +
      '<div class="sim-track"><i style="width:' + Q.clamp((r.currentMc / r.targetMc) * 100, 2, 100).toFixed(1) + '%"></i></div>' +
      '<p class="sim-note">' + (up
        ? 'That is ' + pctTxt + ' on ' + money(r.invest) + ' if $AUTOCAT trades at ' + fmtMc(r.targetMc) + '.'
        : 'That target sits below today\'s ' + fmtMc(r.currentMc) + ' — this slider only looks up.') + '</p>';
  }

  function setSimMc(mc, src) {
    simState.mc = mc;
    if (simCurMc) simCurMc.textContent = fmtMc(mc);
    if (simCurNote) simCurNote.textContent = src + " · " + clock();
    simRender();
  }

  async function loadSimMc() {
    try {
      var d = await fetchJson("https://api.dexscreener.com/latest/dex/tokens/" + CA, 9000);
      var pairs = ((d && d.pairs) || []).filter(function (p) { return p && p.chainId === "solana"; });
      pairs.sort(function (a, b) {
        return (num(b.liquidity && b.liquidity.usd) || 0) - (num(a.liquidity && a.liquidity.usd) || 0);
      });
      var best = pairs[0];
      var mc = best ? (num(best.marketCap) || num(best.fdv)) : null;
      if (mc) { setSimMc(mc, "DexScreener"); return; }
    } catch (e1) {}
    try {
      var g = await fetchJson("https://api.geckoterminal.com/api/v2/networks/solana/tokens/" + CA + "/pools?page=1", 9000);
      var pools = (g && g.data) || [];
      pools.sort(function (a, b) {
        return (num(b.attributes && b.attributes.reserve_in_usd) || 0) - (num(a.attributes && a.attributes.reserve_in_usd) || 0);
      });
      var attrs = (pools[0] && pools[0].attributes) || {};
      var mc2 = num(attrs.market_cap_usd) || num(attrs.fdv_usd);
      if (mc2) { setSimMc(mc2, "GeckoTerminal"); return; }
    } catch (e2) {}
    if (simCurMc) simCurMc.textContent = "—";
    if (simCurNote) simCurNote.textContent = "live MC unavailable";
    simRender();
  }

  if (simAmts) {
    simAmts.addEventListener("click", function (e) {
      var b = e.target.closest("[data-inv]");
      if (!b) return;
      Array.prototype.forEach.call(simAmts.querySelectorAll("[data-inv]"), function (n) { n.classList.remove("is-on"); });
      b.classList.add("is-on");
      simState.invest = Number(b.getAttribute("data-inv"));
      if (simCustom) simCustom.value = "";
      simRender();
    });
  }
  if (simCustom) {
    simCustom.addEventListener("input", function () {
      var v = num(simCustom.value);
      if (v === null || v <= 0) return;
      simState.invest = Math.min(1000000, v);
      if (simAmts) Array.prototype.forEach.call(simAmts.querySelectorAll("[data-inv]"), function (n) { n.classList.remove("is-on"); });
      simRender();
    });
  }
  if (simRange) {
    simRange.addEventListener("input", function () {
      simState.target = Q.sliderToMc(Number(simRange.value));
      simRender();
    });
  }
  if (simOut) {
    simRender();
    setTimeout(loadSimMc, 1200);
    setInterval(loadSimMc, 180000);
  }

  /* --------------------- 4. wallet x-ray ---------------------------- */

  var walletForm = $("walletForm");
  var walletInput = $("walletInput");
  var walletMsg = $("walletMsg");
  var walletOut = $("walletOut");
  var wxPresets = $("wxPresets");

  var RPCS = [
    "https://solana-rpc.publicnode.com",
    "https://rpc.ankr.com/solana",
    "https://api.mainnet-beta.solana.com"
  ];
  var TOKEN_PROGRAM = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";
  var TOKEN_2022 = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";

  function walletMsgSet(text, isErr) {
    if (!walletMsg) return;
    walletMsg.textContent = text;
    walletMsg.className = "scan-msg" + (isErr ? " err" : "");
  }

  function walletFallbackCard(addr) {
    return '<div class="scan-card">' +
      '<div class="scan-head"><b>One-tap bot read</b></div>' +
      '<p class="scan-sub" style="margin:8px 0 0">If a public RPC is blocked in your browser, the bot reads the same wallet server-side and replies in the chat.</p>' +
      '<div class="scan-cta">' +
        '<a href="' + BOT + '?text=' + encodeURIComponent("/wallet " + (addr || "")) + '" target="_blank" rel="noopener noreferrer">👁 Open /wallet in the bot</a>' +
        (addr ? '<a href="https://solscan.io/account/' + addr + '" target="_blank" rel="noopener noreferrer">Solscan</a>' : "") +
      '</div>' +
    '</div>';
  }

  async function rpcCall(base, method, params) {
    var ctl = new AbortController();
    var timer = setTimeout(function () { ctl.abort(); }, 7000);
    try {
      var res = await fetch(base, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: method, params: params }),
        signal: ctl.signal
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      var j = await res.json();
      if (j && j.error) throw new Error(j.error.message || "rpc error");
      return j ? j.result : null;
    } finally {
      clearTimeout(timer);
    }
  }

  async function inspectWallet(raw) {
    var addr = String(raw || "").trim();
    if (!BASE58.test(addr)) {
      walletMsgSet("That is not a Solana wallet address — 32 to 44 base58 characters.", true);
      return;
    }
    walletMsgSet("Reading the chain from public RPC nodes…", false);
    if (walletOut) walletOut.innerHTML = walletFallbackCard(addr);
    var t0 = performance.now();
    var used = null;
    var balResult = null;
    for (var i = 0; i < RPCS.length && balResult === null; i++) {
      try {
        balResult = await rpcCall(RPCS[i], "getBalance", [addr]);
        used = RPCS[i];
      } catch (e) { balResult = null; }
    }
    if (balResult === null) {
      walletMsgSet("Every public RPC refused this browser just now — the bot can still read the wallet.", true);
      if (walletOut) walletOut.innerHTML = walletFallbackCard(addr);
      return;
    }

    var lamports = Number(balResult && balResult.value != null ? balResult.value : 0) || 0;
    var sol = lamports / 1e9;

    var jobs = await Promise.allSettled([
      rpcCall(used, "getTokenAccountsByOwner", [addr, { programId: TOKEN_PROGRAM }, { encoding: "jsonParsed" }]),
      rpcCall(used, "getTokenAccountsByOwner", [addr, { programId: TOKEN_2022 }, { encoding: "jsonParsed" }]),
      rpcCall(used, "getSignaturesForAddress", [addr, { limit: 25 }]),
      fetchJson("https://api.dexscreener.com/latest/dex/tokens/" + CA, 8000),
      fetchJson("https://api.coinbase.com/v2/prices/SOL-USD/spot", 7000)
    ]);

    var mints = {};
    var autocat = 0;
    [jobs[0], jobs[1]].forEach(function (job) {
      if (job.status !== "fulfilled" || !job.value) return;
      var list = (job.value.value) || [];
      list.forEach(function (acc) {
        var info = acc && acc.account && acc.account.data && acc.account.data.parsed && acc.account.data.parsed.info;
        if (!info || !info.mint) return;
        var amt = info.tokenAmount ? Number(info.tokenAmount.uiAmount) : 0;
        if (!(amt > 0)) return;
        mints[info.mint] = true;
        if (info.mint === CA) autocat = amt;
      });
    });
    var tokenCount = Object.keys(mints).length;
    /* PublicNode now answers getTokenAccountsByOwner with 403 "indexed requests
       require a personal token", so a 0 here can mean "refused", not "empty".
       Jupiter's holdings index reads the same accounts; without it the panel
       would print "Tokens held 0" for a wallet holding a thousand. */
    var tokenVia = tokenCount ? "public RPC getTokenAccountsByOwner" : "";
    var rpcTokenReply = (jobs[0].status === "fulfilled" && !!jobs[0].value) || (jobs[1].status === "fulfilled" && !!jobs[1].value);
    if (!tokenCount) {
      try {
        var hold = await fetchJson("https://lite-api.jup.ag/ultra/v1/holdings/" + addr, 9000);
        var held = (hold && hold.tokens) || {};
        Object.keys(held).forEach(function (m) {
          (held[m] || []).forEach(function (a) {
            var amt2 = Number(a && a.uiAmount) || 0;
            if (!(amt2 > 0)) return;
            mints[m] = true;
            if (m === CA) autocat = amt2;
          });
        });
        tokenCount = Object.keys(mints).length;
        tokenVia = tokenCount
          ? "accounts via Jupiter holdings index — the free RPC refuses indexed reads"
          : (rpcTokenReply ? "no token balance on the RPC or Jupiter's index" : "token accounts unread — the free RPC refuses indexed reads");
      } catch (e) {
        tokenVia = rpcTokenReply ? "no token balance on the RPC" : "token accounts unread — the free RPC refuses indexed reads";
      }
    }

    var sigs = jobs[2].status === "fulfilled" && Array.isArray(jobs[2].value) ? jobs[2].value : null;
    var sigCount = sigs ? sigs.length : null;
    var lastMs = null;
    if (sigs && sigs.length && sigs[0] && sigs[0].blockTime) lastMs = sigs[0].blockTime * 1000;

    var solPrice = null;
    if (jobs[4].status === "fulfilled" && jobs[4].value && jobs[4].value.data) solPrice = num(jobs[4].value.data.amount);

    var catPrice = null;
    if (jobs[3].status === "fulfilled" && jobs[3].value) {
      var pairs = ((jobs[3].value.pairs) || []).filter(function (p) { return p && p.chainId === "solana"; });
      pairs.sort(function (a, b) {
        return (num(b.liquidity && b.liquidity.usd) || 0) - (num(a.liquidity && a.liquidity.usd) || 0);
      });
      if (pairs[0]) catPrice = num(pairs[0].priceUsd);
    }
    var catUsd = catPrice !== null ? autocat * catPrice : null;

    var grade = Q.walletGrade({
      sol: sol, solUsd: solPrice !== null ? sol * solPrice : null,
      tokenUsd: catUsd === null ? 0 : catUsd,
      tokenCount: tokenCount, autocat: autocat, signatures: sigCount,
      lastActiveMs: lastMs, nowMs: Date.now()
    });

    var ms = Math.round(performance.now() - t0);
    var rows = [
      ["SOL balance", sol >= 1 ? sol.toFixed(3) : sol.toFixed(6)],
      ["SOL value", solPrice !== null ? usd(sol * solPrice) : "—"],
      ["Tokens held", String(tokenCount)],
      ["$AUTOCAT", autocat > 0 ? fmtToken(autocat) : "none"],
      ["Recent txs", sigCount === null ? "—" : sigCount + (sigCount >= 25 ? "+" : "")],
      ["Last active", ago(lastMs)]
    ];
    if (catUsd !== null && autocat > 0) rows.push(["$AUTOCAT value", usd(catUsd)]);

    if (walletOut) {
      walletOut.innerHTML =
        '<div class="scan-card">' +
          '<div class="scan-head">' +
            '<b>' + esc(shortCa(addr)) + '</b>' +
            '<span class="wx-grade">' + esc(grade.label) + '</span>' +
          '</div>' +
          '<p class="scan-sub" style="margin:6px 0 0">' + esc(grade.note) + ' Graded from balance, token bag and recent activity.</p>' +
          '<div class="kv">' +
            rows.map(function (r) { return '<div><span>' + r[0] + '</span><b>' + esc(r[1]) + '</b></div>'; }).join("") +
          '</div>' +
          '<div class="wx-activity">' +
            '<span>Recent on-chain activity</span>' +
            '<b>' + esc(sigCount === null ? "history unavailable" : (sigCount >= 25 ? "25+" : String(sigCount)) + " recent txs · last move " + ago(lastMs)) + '</b>' +
            '<em>Whale tier: ' + esc(grade.label) + ' — ' + esc(grade.note) + '</em>' +
          '</div>' +
          '<div class="scan-cta">' +
            '<a href="' + BOT + '?text=' + encodeURIComponent("/wallet " + addr) + '" target="_blank" rel="noopener noreferrer">👁 Full /wallet in the bot</a>' +
            '<a href="https://solscan.io/account/' + addr + '" target="_blank" rel="noopener noreferrer">Solscan</a>' +
            '<a href="https://dexscreener.com/solana/' + CA + '" target="_blank" rel="noopener noreferrer">$AUTOCAT chart</a>' +
          '</div>' +
          '<div class="wx-alerts">' +
            '<a href="' + BOT + '?text=%2Fwhale" target="_blank" rel="noopener noreferrer">🔔 Telegram whale alerts (/whale)</a>' +
            '<a href="' + BOT + '?text=%2Falert" target="_blank" rel="noopener noreferrer">🚨 Set an /alert</a>' +
          '</div>' +
          '<div class="scan-sub" style="margin-top:10px">Read in ' + ms + 'ms · ' + esc(host(used)) + ' · read-only, nothing stored' +
            (tokenVia ? ' · ' + esc(tokenVia) : '') + '</div>' +
        '</div>';
    }
    walletMsgSet("Wallet read in " + ms + "ms · public RPC · no signature requested");
  }

  function markPreset(addr) {
    if (!wxPresets) return;
    Array.prototype.forEach.call(wxPresets.querySelectorAll("[data-wx]"), function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-wx") === addr);
    });
  }

  if (wxPresets) {
    wxPresets.addEventListener("click", function (e) {
      var b = e.target.closest("[data-wx]");
      if (!b) return;
      var addr = b.getAttribute("data-wx");
      if (walletInput) walletInput.value = addr;
      markPreset(addr);
      inspectWallet(addr);
    });
  }

  if (walletForm) {
    walletForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var addr = walletInput ? walletInput.value.trim() : "";
      markPreset(addr);
      inspectWallet(addr);
    });
  }
  if (walletInput) {
    walletInput.addEventListener("input", function () { markPreset(walletInput.value.trim()); });
  }
  if (walletOut) {
    // The bot fallback is on screen from the first paint, so a blocked RPC
    // still leaves one tap that works.
    walletOut.innerHTML = walletFallbackCard("");
  }
})();
