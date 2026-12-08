/* =====================================================================
   AutoCat — WASH.

   This file used to sit inline in index.html. On 2026-12-08 it moved out
   so a phone paints the first screen without parsing it: the page loads
   it when its section comes near the viewport (see the LAZY DESKS loader
   at the end of index.html). The code below is unchanged.
   ===================================================================== */
/* =====================================================================
   🔎 Wash-trade & bot-volume detector · ⚡ new-pool sniper filter ·
   🎯 take-profit planner. Three pure calculators plus the planner's own UI.

   Every number comes from the free public aggregates the page already reads
   (DexScreener volume + trade counts, GeckoTerminal pools, Jupiter token
   audit). Nothing is inflated and nothing is stored.
   ===================================================================== */

/* ---------------------------------------------------------------
   🔎 AUTO CAT WASH — organic vs bot volume

   Index 0–100 built from four shapes a wash bot leaves behind:
     • buy/sell counts converging on 1:1
     • 24h volume turning over the pool many times
     • a heavy tape whose price barely moves
     • the same average fill size in the 5m, 1h and 24h windows
   It is an estimate: a market maker or an airdrop farm can look identical.
   --------------------------------------------------------------- */
window.AutoCatWash = (function () {
  "use strict";

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function usd(v) {
    var n = num(v);
    if (n === null) return "—";
    var a = Math.abs(n);
    if (a >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    if (a >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (a >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    if (a >= 1) return "$" + n.toFixed(2);
    return "$0";
  }

  var WINS = ["m5", "h1", "h24"];

  /** DexScreener first; GeckoTerminal fills a hole window by window. */
  function read(dex, pools) {
    var pairs = ((dex && dex.pairs) || []).filter(function (p) { return p && p.chainId === "solana"; });
    pairs.sort(function (a, b) {
      return (num(b.liquidity && b.liquidity.usd) || 0) - (num(a.liquidity && a.liquidity.usd) || 0);
    });
    var pair = pairs[0] || null;
    var geo = (pools || []).slice().sort(function (a, b) {
      return (num(b.attributes && b.attributes.reserve_in_usd) || 0) - (num(a.attributes && a.attributes.reserve_in_usd) || 0);
    })[0] || null;
    var ga = (geo && geo.attributes) || {};
    if (!pair && !geo) return null;

    var liq = num(pair && pair.liquidity && pair.liquidity.usd);
    if (liq === null) liq = num(ga.reserve_in_usd);
    var out = {
      source: pair && geo ? "DexScreener + Gecko" : pair ? "DexScreener" : "GeckoTerminal",
      pairId: (pair && pair.pairAddress) || (ga.address || null),
      liq: liq,
      chg24: num(pair && pair.priceChange && pair.priceChange.h24),
      windows: {}
    };
    if (out.chg24 === null) out.chg24 = num(ga.price_change_percentage && ga.price_change_percentage.h24);
    var any = false;
    WINS.forEach(function (k) {
      var vol = num(pair && pair.volume && pair.volume[k]);
      var tx = pair && pair.txns && pair.txns[k];
      var buys = num(tx && tx.buys);
      var sells = num(tx && tx.sells);
      if (vol === null) vol = num(ga.volume_usd && ga.volume_usd[k]);
      if (buys === null) buys = num(ga.transactions && ga.transactions[k] && ga.transactions[k].buys);
      if (sells === null) sells = num(ga.transactions && ga.transactions[k] && ga.transactions[k].sells);
      var trades = buys !== null && sells !== null ? buys + sells : null;
      out.windows[k] = {
        vol: vol,
        buys: buys,
        sells: sells,
        trades: trades,
        avg: vol !== null && trades ? vol / trades : null
      };
      if (vol !== null || trades !== null) any = true;
    });
    return any ? out : null;
  }

  var BANDS = { organic: 35, bot: 65 };

  function score(x, opt) {
    if (!x) return null;
    opt = opt || {};
    var w24 = x.windows.h24 || {}, w1 = x.windows.h1 || {}, w5 = x.windows.m5 || {};
    var turnover = x.liq !== null && x.liq > 0 && w24.vol !== null && w24.vol > 0 ? w24.vol / x.liq : null;

    /* 1. buy/sell symmetry */
    var sym = null;
    var use = w24.trades !== null && w24.trades >= 40 ? w24 : (w1.trades !== null && w1.trades >= 20 ? w1 : null);
    if (use && use.buys !== null && use.sells !== null && Math.max(use.buys, use.sells) > 0) {
      sym = {
        ratio: Math.min(use.buys, use.sells) / Math.max(use.buys, use.sells),
        buys: use.buys,
        sells: use.sells,
        window: use === w24 ? "24h" : "1h"
      };
    }

    /* 2. turnover */
    var turnoverScore = turnover === null ? null : clamp((Math.log10(Math.max(turnover, 1)) / Math.log10(50)) * 100, 0, 100);

    /* 3. flat price on heavy volume */
    var flatScore = null;
    if (turnover !== null && turnover > 3 && x.chg24 !== null) {
      flatScore = clamp(((10 - Math.abs(x.chg24)) / 10) * 100, 0, 100) * clamp((turnover - 3) / 7, 0, 1);
    }

    /* 4. the same average fill in every window */
    var avgs = [w5.avg, w1.avg, w24.avg].filter(function (v) { return v !== null && v > 0; });
    var uniform = null;
    if (avgs.length >= 2) {
      var lo = Math.min.apply(null, avgs);
      var hi = Math.max.apply(null, avgs);
      uniform = clamp((1 - (hi - lo) / hi) * 100, 0, 100);
    }

    var total = 0, weight = 0, parts = {};
    function addPart(name, value, w) {
      if (value === null || !isFinite(value)) return;
      parts[name] = Math.round(value);
      total += value * w;
      weight += w;
    }
    /* A 1:1 split only means something on a busy tape: 80 buys and 75 sells on
       a quiet day is just a market. The symmetry is scaled by how many fills
       the window actually carries. */
    var tradeCount = use ? use.trades : null;
    var activity = tradeCount === null ? 0 : clamp((tradeCount - 40) / 400, 0, 1);
    addPart("symmetry", sym ? clamp(((sym.ratio - 0.5) / 0.48) * 100, 0, 100) * activity : null, 0.34);
    addPart("turnover", turnoverScore, 0.26);
    addPart("flat", flatScore, 0.22);
    addPart("uniform", uniform, 0.18);

    /* Optional: the RPC tape. Eight prints of one size is a bot signature. */
    var sameShare = null;
    var tape = (Array.isArray(opt.tape) ? opt.tape : []).map(function (t) { return num(t && t.usd); }).filter(function (v) { return v !== null && v > 0; }).sort(function (a, b) { return a - b; });
    if (tape.length >= 4) {
      var med = tape[Math.floor(tape.length / 2)];
      sameShare = tape.filter(function (v) { return Math.abs(v - med) / med <= 0.02; }).length / tape.length;
      addPart("tape", sameShare * 100, 0.15);
    }

    var evidence = Object.keys(parts).length;
    var index = weight ? Math.round(total / weight) : null;
    var capped = "";
    /* Without the pool's liquidity the main wash signal is missing, so the
       index can never reach the bot band — and never claims "organic" either. */
    if (index !== null && turnover === null) {
      index = Math.min(index, 38);
      capped = "liquidity";
    } else if (index !== null && evidence < 2) {
      index = Math.min(index, 45);
      capped = "aggregates";
    }
    var key = index === null || turnover === null ? "UNKNOWN" : index >= BANDS.bot ? "BOT-HEAVY" : index >= BANDS.organic ? "MIXED" : "ORGANIC";

    var why = [];
    if (sym) {
      why.push("buy/sell " + Math.round(sym.buys) + "/" + Math.round(sym.sells) +
        " in " + sym.window + " — " + Math.round(sym.ratio * 100) + "% symmetric");
    }
    if (turnover !== null) why.push("24h volume is " + turnover.toFixed(1) + "× the pool");
    if (flatScore !== null && flatScore >= 45 && x.chg24 !== null) {
      why.push("price only " + (x.chg24 >= 0 ? "+" : "") + x.chg24.toFixed(1) + "% on that volume");
    }
    if (uniform !== null && uniform >= 70) why.push("average fill nearly identical in every window");
    if (sameShare !== null && sameShare >= 0.5) why.push(Math.round(sameShare * 100) + "% of the tape prints the same size");
    if (capped === "liquidity") why.push("the pool's liquidity is unread here, so volume vs pool cannot be judged");
    else if (capped === "aggregates") why.push("too few public aggregates to judge — the index is capped");
    if (!why.length) why.push("too few public trade counts to judge this CA");

    return {
      index: index,
      key: key,
      capped: capped,
      why: why,
      parts: parts,
      turnover: turnover,
      sym: sym,
      avgFill: w1.avg !== null ? w1.avg : w24.avg,
      flat: flatScore,
      uniform: uniform,
      tapeSame: sameShare
    };
  }

  function badgeClass(key) {
    if (key === "BOT-HEAVY") return "wr-bot";
    if (key === "MIXED") return "wr-mixed";
    if (key === "ORGANIC") return "wr-organic";
    return "wr-unknown";
  }

  function blockHtml(x, s) {
    var top = '<div class="wash-top"><span class="wash-k"><span class="dot"></span>🔎 Wash-Trade &amp; Bot-Volume</span>' +
      '<span class="wash-badge ' + badgeClass(s && s.key) + '" data-wash-badge>' + (s ? esc(s.key) : "NO DATA") + '</span></div>';
    if (!x || !s) {
      return '<div class="wash" data-wash>' + top +
        '<p class="wash-why">DexScreener and GeckoTerminal returned no volume or trade counts for this CA, so bot volume here is <b>unknown</b> — not zero.</p>' +
        '<p class="wash-note">Estimated from public aggregates only.</p></div>';
    }
    var sym = s.sym;
    var grid =
      '<div class="wash-grid">' +
        '<div><span>Turnover 24h</span><b>' + (s.turnover === null ? "—" : s.turnover.toFixed(1) + "×") + '</b><em>' + (s.turnover === null ? "liquidity unread" : "volume ÷ liquidity") + '</em></div>' +
        '<div><span>Buy / sell</span><b>' + (sym ? Math.round(sym.buys) + "/" + Math.round(sym.sells) : "—") + '</b><em>' + (sym ? sym.window + " · " + Math.round(sym.ratio * 100) + "% symmetric" : "no counts") + '</em></div>' +
        '<div><span>Avg fill</span><b>' + usd(s.avgFill) + '</b><em>volume ÷ trades</em></div>' +
        '<div><span>Price 24h</span><b>' + (x.chg24 === null ? "—" : (x.chg24 >= 0 ? "+" : "") + x.chg24.toFixed(1) + "%") + '</b><em>flat + volume = odd</em></div>' +
      '</div>';
    return '<div class="wash" data-wash>' + top +
      '<div class="wash-index"><b data-wash-index>' + (s.index === null ? "—" : s.index) + '</b><span>bot turnover index /100</span><em>0 organic · 65+ bot</em></div>' +
      '<div class="wash-bar"><i style="left:' + (s.index === null ? 0 : s.index) + '%"></i></div>' +
      grid +
      '<p class="wash-why" data-wash-why>' + esc(s.why.join(" · ")) + '</p>' +
      '<p class="wash-note">Estimate from public aggregates (DexScreener volume and trade counts + pool liquidity' + (s.tapeSame !== null ? " + the RPC tape" : "") +
        '). A market maker, an airdrop farm or a very busy community can leave the same shape — this is a probability flag, never proof.</p></div>';
  }

  return { read: read, score: score, blockHtml: blockHtml, bands: BANDS, usd: usd };
})();

/* ---------------------------------------------------------------
   ⚡ AUTO CAT SNIPER — brand-new Solana pools, filtered honestly

   GeckoTerminal `new_pools` says what just opened; Jupiter's `recent` list
   supplies the mint/freeze/developer audit when it has indexed the token.
   A flag Jupiter does not have stays "unknown" and lands in CAUTION.
   --------------------------------------------------------------- */
window.AutoCatSniper = (function () {
  "use strict";

  var BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function usd(v) {
    var n = num(v);
    if (n === null) return "—";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    if (n >= 1) return "$" + n.toFixed(0);
    return "$" + n.toPrecision(2);
  }
  function ageText(sec) {
    if (sec === null) return "age —";
    if (sec < 1) return "just now";
    if (sec < 90) return Math.max(1, Math.round(sec)) + "s old";
    if (sec < 3600) return Math.round(sec / 60) + "m old";
    return (sec / 3600).toFixed(1) + "h old";
  }

  /** Copies Jupiter's audit onto one row. A missing field stays null. */
  function applyAudit(r, j) {
    if (!j) return r;
    r.indexed = true;
    var a = j.audit || {};
    if (a.mintAuthorityDisabled === true || a.mintAuthorityDisabled === false) r.mintRevoked = a.mintAuthorityDisabled === true;
    if (a.freezeAuthorityDisabled === true || a.freezeAuthorityDisabled === false) r.freezeRevoked = a.freezeAuthorityDisabled === true;
    var dev = num(a.devBalancePercentage);
    if (dev !== null) r.devPct = dev;
    var dm = num(a.devMints);
    if (dm !== null) r.devMints = dm;
    var om = num(j.organicScore);
    if (om !== null) {
      r.organic = om;
      if (j.organicScoreLabel) r.organicLabel = String(j.organicScoreLabel);
    }
    return r;
  }

  function rowsFrom(newPools, recent, nowMs) {
    var now = num(nowMs) === null ? Date.now() : nowMs;
    var jup = {};
    (recent || []).forEach(function (t) { if (t && t.id) jup[t.id] = t; });
    var out = [];
    (newPools || []).forEach(function (p) {
      var a = (p && p.attributes) || {};
      var rel = (p && p.relationships && p.relationships.base_token && p.relationships.base_token.data && p.relationships.base_token.data.id) || "";
      var mint = String(rel).indexOf("solana_") === 0 ? String(rel).slice(7) : "";
      if (!BASE58.test(mint)) return;
      var j = jup[mint] || null;
      var createdRaw = a.pool_created_at || (j && ((j.firstPool && j.firstPool.createdAt) || j.createdAt)) || "";
      var created = Date.parse(createdRaw);
      if (!isFinite(created)) created = null;
      var m5 = (a.transactions && a.transactions.m5) || {};
      var row = {
        mint: mint,
        symbol: String(a.name || (j && j.symbol) || "TOKEN").split("/")[0].trim() || "TOKEN",
        pool: a.address || (p && p.id) || "",
        dex: (p && p.relationships && p.relationships.dex && p.relationships.dex.data && p.relationships.dex.data.id) || "",
        createdAt: created,
        ageSec: created === null ? null : Math.max(0, Math.round((now - created) / 1000)),
        liq: num(a.reserve_in_usd),
        fdv: num(a.fdv_usd) !== null ? num(a.fdv_usd) : num(a.market_cap_usd),
        vol5: num(a.volume_usd && a.volume_usd.m5),
        chg5: num(a.price_change_percentage && a.price_change_percentage.m5),
        trades5: (num(m5.buys) || 0) + (num(m5.sells) || 0),
        mintRevoked: null,
        freezeRevoked: null,
        devPct: null,
        devMints: null,
        organic: null,
        organicLabel: "",
        indexed: false
      };
      out.push(applyAudit(row, j));
    });
    out.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    return out;
  }

  function verdict(r) {
    var why = [];
    if (r.mintRevoked !== true) why.push(r.mintRevoked === false ? "mint authority still open" : "mint flag unknown (Jupiter has not indexed it)");
    if (r.freezeRevoked !== true) why.push(r.freezeRevoked === false ? "freeze authority still open" : "freeze flag unknown");
    if (r.liq === null) why.push("liquidity unread");
    else if (r.liq < 3000) why.push("pool liquidity " + usd(r.liq) + " under $3K");
    if (r.devPct !== null && r.devPct >= 10) why.push("dev still holds " + r.devPct.toFixed(1) + "%");
    return { pass: why.length === 0, why: why };
  }

  /** Jupiter's recent list alone → rows (the fallback when GeckoTerminal is
      blocked by CORS or throttled). One row per mint, newest first. */
  function rowsFromJup(tokens, nowMs) {
    var now = num(nowMs) === null ? Date.now() : nowMs;
    var out = [];
    (tokens || []).forEach(function (t) {
      if (!t || !BASE58.test(String(t.id || ""))) return;
      var fp = t.firstPool || {};
      var created = Date.parse(fp.createdAt || t.createdAt || "");
      if (!isFinite(created)) created = null;
      var s5 = t.stats5m || {};
      var row = {
        mint: String(t.id),
        symbol: String(t.symbol || t.name || "TOKEN").slice(0, 18),
        pool: fp.id || "",
        dex: t.launchpad || "",
        createdAt: created,
        ageSec: created === null ? null : Math.max(0, Math.round((now - created) / 1000)),
        liq: num(t.liquidity),
        fdv: num(t.fdv) !== null ? num(t.fdv) : num(t.mcap),
        vol5: (num(s5.buyVolume) || 0) + (num(s5.sellVolume) || 0),
        chg5: num(s5.priceChange),
        trades5: (num(s5.numBuys) || 0) + (num(s5.numSells) || 0),
        mintRevoked: null,
        freezeRevoked: null,
        devPct: null,
        devMints: null,
        organic: null,
        organicLabel: "",
        indexed: false
      };
      out.push(applyAudit(row, t));
    });
    out.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    return out;
  }

  /** A second Jupiter pass (search by mint) fills rows the recent list missed. */
  function mergeAudit(rows, tokens) {
    var map = {};
    (tokens || []).forEach(function (t) { if (t && t.id) map[t.id] = t; });
    (rows || []).forEach(function (r) { applyAudit(r, map[r.mint]); });
    return rows;
  }

  /** Adds the verdict, keeps PASS rows first, newest first inside each band. */
  function filter(rows) {
    var list = (rows || []).map(function (r) {
      var v = verdict(r);
      var c = {};
      for (var k in r) if (Object.prototype.hasOwnProperty.call(r, k)) c[k] = r[k];
      c.pass = v.pass;
      c.why = v.why;
      return c;
    });
    list.sort(function (a, b) {
      if (a.pass !== b.pass) return a.pass ? -1 : 1;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
    return list;
  }

  function rowHtml(r) {
    var flags =
      '<span>mint ' + (r.mintRevoked === true ? "✅" : r.mintRevoked === false ? "⚠️" : "?") + '</span>' +
      '<span>freeze ' + (r.freezeRevoked === true ? "✅" : r.freezeRevoked === false ? "⚠️" : "?") + '</span>' +
      '<span>dev ' + (r.devPct === null ? "?" : r.devPct.toFixed(1) + "%") + '</span>';
    return '<div class="snipe-row ' + (r.pass ? "is-pass" : "is-caution") + '" data-snipe="' + esc(r.mint) + '" data-snipe-pass="' + (r.pass ? "1" : "0") + '">' +
      '<div class="snipe-head"><b class="snipe-sym">$' + esc(r.symbol) + '</b>' +
        '<span class="snipe-age">' + esc(ageText(r.ageSec)) + '</span>' +
        '<span class="snipe-badge ' + (r.pass ? "sn-pass" : "sn-caution") + '" data-snipe-badge>' + (r.pass ? "🟢 SAFE FILTER PASS" : "⚠️ CAUTION") + '</span></div>' +
      '<button type="button" class="snipe-scan" data-scan="' + esc(r.mint) + '">🔍 Scan &amp; Bubblemap</button>' +
      '<div class="snipe-meta"><span>liq <b>' + usd(r.liq) + '</b></span><span>5m <b>' + usd(r.vol5) + '</b></span>' + flags + '</div>' +
      (r.why.length ? '<div class="snipe-why is-caution">' + esc(r.why.join(" · ")) + '</div>' : '') +
    '</div>';
  }

  function html(list) {
    if (!list || !list.length) {
      return '<div class="scan-card"><div class="scan-head"><b>No brand-new pool just now</b></div>' +
        '<p class="scan-sub" style="margin:8px 0 0">GeckoTerminal and Jupiter did not answer this browser, or no pool opened in the last few minutes. Tap Refresh radar in a moment.</p></div>';
    }
    var pass = list.filter(function (r) { return r.pass; }).length;
    var head = '<p class="snipe-sum"><b>' + list.length + '</b> new pools read · <b>' + pass + '</b> SAFE FILTER PASS · <b>' + (list.length - pass) + '</b> CAUTION</p>';
    return head + list.map(rowHtml).join("");
  }

  return { rowsFrom: rowsFrom, rowsFromJup: rowsFromJup, mergeAudit: mergeAudit, verdict: verdict, filter: filter, rowHtml: rowHtml, html: html, ageText: ageText, usd: usd };
})();

/* ---------------------------------------------------------------
   🎯 AUTO CAT TP — take-profit ladder

   Entry market cap + money spent → three sells per target (50%, 80% and 100%
   of the move, sized 40 / 35 / 25 %). Token prices need the live supply;
   without it the ladder still shows multiples and cash, and says why.
   --------------------------------------------------------------- */
window.AutoCatTP = (function () {
  "use strict";

  var LADDER = [
    { at: 0.5, pct: 40 },
    { at: 0.8, pct: 35 },
    { at: 1, pct: 25 }
  ];

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }

  /** targets: [{key:'2'|'5'|'10'|'mc', mult, mc, label}] */
  function plan(o) {
    o = o || {};
    var entry = num(o.entryMc);
    var invest = num(o.invest);
    if (entry === null || entry <= 0 || invest === null || invest <= 0) return null;
    var supply = num(o.supply);
    var targets = (o.targets || [
      { key: "2", mult: 2, label: "2×" },
      { key: "5", mult: 5, label: "5×" },
      { key: "10", mult: 10, label: "10×" },
      { key: "mc", mc: 1000000, label: "$1M cap" }
    ]).map(function (t) {
      var mult = t.key === "mc" ? (num(t.mc) / entry) : num(t.mult);
      if (mult === null || !isFinite(mult) || mult <= 1) {
        return { key: t.key, label: t.label, mult: mult, off: true, steps: [], note: "already behind a " + labelOf(t) + " entry" };
      }
      var sold = 0;
      var total = 0;
      var steps = LADDER.map(function (l, i) {
        var m = 1 + (mult - 1) * l.at;
        var mc = entry * m;
        var proceeds = invest * (l.pct / 100) * m;
        sold += l.pct;
        total += proceeds;
        var leftPct = Math.max(0, 100 - sold);
        return {
          tag: "TP" + (i + 1),
          pct: l.pct,
          mult: m,
          mc: mc,
          price: supply ? mc / supply : null,
          proceeds: proceeds,
          profit: invest * (l.pct / 100) * (m - 1),
          leftPct: leftPct,
          leftValue: invest * (leftPct / 100) * m,
          tokensSold: supply ? (invest * supply / entry) * (l.pct / 100) : null
        };
      });
      return {
        key: t.key,
        label: t.label,
        mult: mult,
        targetMc: entry * mult,
        steps: steps,
        total: total,
        profit: total - invest,
        off: false
      };
    });
    return { entryMc: entry, invest: invest, supply: supply, tokens: supply ? invest * supply / entry : null, targets: targets };
  }

  function labelOf(t) {
    if (t.key === "mc") return "$1M";
    return String(t.mult) + "×";
  }

  function money(v) {
    var n = num(v);
    if (n === null) return "—";
    if (Math.abs(n) >= 1000) return "$" + Math.round(n).toLocaleString("en-US");
    return "$" + n.toFixed(2);
  }
  function cap(v) {
    var n = num(v);
    if (n === null || n <= 0) return "—";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    return "$" + Math.round(n);
  }
  function price(v) {
    var n = num(v);
    if (n === null || n <= 0) return "—";
    if (n >= 0.01) return "$" + n.toFixed(4);
    return "$" + n.toPrecision(3);
  }
  function tokens(v) {
    var n = num(v);
    if (n === null) return "—";
    if (n >= 1e9) return (n / 1e9).toFixed(2) + "B";
    if (n >= 1e6) return (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(1) + "K";
    return Math.round(n).toLocaleString("en-US");
  }

  function cardHtml(t, p) {
    if (t.off) {
      return '<div class="tp-card is-off" data-tp-card="' + t.key + '"><div class="tp-head"><b>' + t.label + '</b><span>off</span></div>' +
        '<p class="tp-note" style="margin-top:8px">' + (num(t.mult) !== null && t.mult <= 1 ? "Your entry is already at or above this target — pick a higher one." : "This target is not valid for the entry.") + '</p></div>';
    }
    var rows = t.steps.map(function (s) {
      return '<div class="tp-step">' +
        '<span class="tp-tag">' + s.tag + '</span>' +
        '<span class="tp-main"><b>Sell ' + s.pct + '% · ' + s.mult.toFixed(2) + '×</b><em>' + cap(s.mc) + ' cap · ' + price(s.price) + (s.tokensSold ? ' · ' + tokens(s.tokensSold) + ' tokens' : '') + '</em></span>' +
        '<span class="tp-val"><b>' + money(s.proceeds) + '</b><em>+ ' + money(s.profit) + ' · ' + s.leftPct + '% left</em></span>' +
      '</div>';
    }).join("");
    var gainPct = p.invest > 0 ? Math.round((t.profit / p.invest) * 100) : 0;
    return '<div class="tp-card is-target" data-tp-card="' + t.key + '">' +
      '<div class="tp-head"><b>' + t.label + '</b><span>' + cap(t.targetMc) + ' cap</span></div>' +
      '<div class="tp-steps">' + rows + '</div>' +
      '<p class="tp-total">Full ladder: <b>' + money(t.total) + '</b> back on ' + money(p.invest) + ' · <b>' + (t.profit >= 0 ? "+" : "") + money(t.profit) + '</b> (' + (gainPct >= 0 ? "+" : "") + gainPct + '%)</p>' +
    '</div>';
  }

  function html(p, on) {
    if (!p) {
      return '<p class="tp-note">Enter an entry market cap above $0 and the amount you bought — the ladder appears immediately.</p>';
    }
    var show = p.targets.filter(function (t) { return !on || on[t.key] !== false; });
    if (!show.length) return '<p class="tp-note">Pick at least one target above.</p>';
    return show.map(function (t) { return cardHtml(t, p); }).join("");
  }

  return { plan: plan, html: html, cardHtml: cardHtml, ladder: LADDER, money: money, cap: cap, price: price };
})();

/* ---- the take-profit panel: inputs, chips, the live supply ---- */
(function () {
  "use strict";
  var entryEl = document.getElementById("tpEntry");
  var investEl = document.getElementById("tpInvest");
  var outEl = document.getElementById("tpOut");
  var chipsEl = document.getElementById("tpChips");
  var noteEl = document.getElementById("tpNote");
  var CA = "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump";
  if (!entryEl || !outEl || !window.AutoCatTP) return;

  var state = { supply: null, on: { "2": true, "5": true, "10": true, "mc": true }, liveMc: null, touched: false };

  function render() {
    var p = window.AutoCatTP.plan({
      entryMc: entryEl.value,
      invest: investEl && investEl.value,
      supply: state.supply
    });
    outEl.innerHTML = window.AutoCatTP.html(p, state.on);
    if (noteEl) {
      noteEl.textContent = !p
        ? "The ladder sells 40% / 35% / 25% of the bag on the way to each target — 50%, 80% and 100% of the move. A target behind your entry is labelled, never quietly dropped."
        : (state.supply
          ? "Prices use the live $AUTOCAT supply from DexScreener, so a burn or a mint would shift them. Paper math, not advice."
          : "Supply is unavailable right now, so token prices are hidden — the multiples and the cash out still stand. Paper math, not advice.");
    }
  }

  entryEl.addEventListener("input", function () { state.touched = true; render(); });
  if (investEl) investEl.addEventListener("input", render);
  if (chipsEl) chipsEl.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-tp]") : null;
    if (!b) return;
    var k = b.getAttribute("data-tp");
    var key = k === "mc1m" ? "mc" : k;
    state.on[key] = !state.on[key];
    b.setAttribute("aria-pressed", state.on[key] ? "true" : "false");
    render();
  });

  async function boot() {
    render();
    try {
      var res = await fetch("https://api.dexscreener.com/latest/dex/tokens/" + CA, { headers: { accept: "application/json" } });
      if (!res.ok) return;
      var d = await res.json();
      var pairs = ((d && d.pairs) || []).filter(function (x) { return x && x.chainId === "solana"; });
      pairs.sort(function (a, b) {
        return (Number(b.liquidity && b.liquidity.usd) || 0) - (Number(a.liquidity && a.liquidity.usd) || 0);
      });
      var best = pairs[0];
      if (!best) return;
      var mc = Number(best.marketCap) || Number(best.fdv);
      var px = Number(best.priceUsd);
      if (px > 0 && mc > 0) state.supply = mc / px;
      if (mc > 0) {
        state.liveMc = mc;
        if (!state.touched && !entryEl.value) entryEl.value = String(Math.round(mc));
      }
      render();
    } catch (e) { /* the panel is fully usable without the price */ }
  }
  boot();
})();
