/* =====================================================================
   AutoCat — the LIVE20 desks.

   This file used to sit inline in index.html. On 2026-12-08 it moved out
   so a phone paints the first screen without parsing it: the page loads
   it when its section comes near the viewport (see the LAZY DESKS loader
   at the end of index.html). The code below is unchanged.
   ===================================================================== */
/* =====================================================================
   ⚡ Live 20 — five signal desks that used to sit behind a paid terminal
   ---------------------------------------------------------------------
   Every panel reads the context Live 19 already built for the same CA
   (DexScreener pair, GeckoTerminal pools / candles / trades, RugCheck
   report) through window.AutoCatLive19State(), so one load lights all
   five and no feed is fetched twice.

     1 smart    whale vs retail prints, net bought dollars, buy share
     2 mtf      5m / 1h / 6h / 24h change, volume, buy share, traffic light
     3 liq      liq/cap, liq $, LP lock, mint+freeze, top-5, 5m crash, rug
     4 breakout 24h range, distance to high, volume multiple, coil test
     5 zone     support / resistance, ATR, 40-35-25 ladder, stop zone

   Rules kept everywhere: a feed that did not answer is UNREAD — never a
   zero and never a green light; nothing is a guarantee of profit; no
   wallet, no server, nothing stored.
   ===================================================================== */
(function () {
  "use strict";

  var K = window.AutoCatL19Core || null;

  /* ---------- numbers ---------- */
  function n(v) {
    if (v === null || v === undefined || v === "") return null;
    var x = Number(v);
    return isFinite(x) ? x : null;
  }
  function rd(v, d) {
    var x = n(v);
    if (x === null) return null;
    var p = Math.pow(10, d === undefined ? 2 : d);
    return Math.round(x * p) / p;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function avgOf(a) {
    var s = 0, c = 0;
    for (var i = 0; i < a.length; i += 1) { var x = n(a[i]); if (x !== null) { s += x; c += 1; } }
    return c ? s / c : null;
  }
  function usd(v) {
    if (K && K.usd) return K.usd(v);
    var x = n(v);
    if (x === null) return "—";
    var a = Math.abs(x), sign = x < 0 ? "−" : "";
    if (a >= 1e9) return sign + "$" + (a / 1e9).toFixed(2) + "B";
    if (a >= 1e6) return sign + "$" + (a / 1e6).toFixed(2) + "M";
    if (a >= 1e3) return sign + "$" + (a / 1e3).toFixed(1) + "K";
    if (a >= 1) return sign + "$" + a.toFixed(2);
    return x === 0 ? "$0" : sign + "$" + a.toPrecision(3);
  }
  function px(v) {
    if (K && K.price) return K.price(v);
    var x = n(v);
    if (x === null) return "—";
    var a = Math.abs(x);
    if (a >= 1) return "$" + a.toFixed(a >= 100 ? 2 : 4);
    if (a === 0) return "$0";
    return "$" + a.toFixed(10).replace(/0+$/, "").replace(/\.$/, "");
  }
  function pct(v) {
    var x = n(v);
    if (x === null) return "—";
    return (x > 0 ? "+" : "") + x.toFixed(2) + "%";
  }
  function shr(v) {
    var x = n(v);
    return x === null ? "—" : (x < 1 ? x.toFixed(2) : x.toFixed(1)) + "%";
  }
  function buyShareOf(x) {
    if (!x) return null;
    var b = n(x.b), s = n(x.s);
    if (b === null || s === null || b + s <= 0) return null;
    return b / (b + s) * 100;
  }

  /* ---------- 1 · smart money entry ---------- */
  var WHALE = 500, MID = 100;
  function smart(c) {
    c = c || {};
    var tape = Array.isArray(c.trades) ? c.trades : [];
    var rows = tape.filter(function (t) { return t && n(t.usd) !== null && n(t.usd) > 0; }).slice(0, 200);
    if (!c.tapeOk || rows.length < 8) return { ok: false, err: "s20.noTape" };

    var buy = 0, sell = 0, wBuy = 0, wSell = 0, midBuy = 0, midSell = 0, buyers = {}, sellers = {}, byWallet = {};
    rows.forEach(function (t) {
      var u = n(t.usd) || 0, isBuy = t.kind === "buy";
      if (isBuy) buy += u; else sell += u;
      if (u >= WHALE) { if (isBuy) wBuy += u; else wSell += u; }
      else if (u >= MID) { if (isBuy) midBuy += u; else midSell += u; }
      if (t.wallet) {
        if (isBuy) { buyers[t.wallet] = 1; byWallet[t.wallet] = (byWallet[t.wallet] || 0) + u; }
        else sellers[t.wallet] = 1;
      }
    });
    var total = buy + sell;
    var pressure = total > 0 ? (buy - sell) / total * 100 : null;
    var mix = total > 0 ? { whale: wBuy + wSell, mid: midBuy + midSell, retail: total - (wBuy + wSell) - (midBuy + midSell) } : null;
    if (mix) {
      mix = { whale: mix.whale / total * 100, mid: mix.mid / total * 100, retail: Math.max(0, mix.retail) / total * 100 };
    }
    var wNet = wBuy - wSell;
    var wShare = (wBuy + wSell) > 0 ? wBuy / (wBuy + wSell) * 100 : null;
    var bs5 = buyShareOf(c.tx && c.tx.m5);
    var bs1 = buyShareOf(c.tx && c.tx.h1);
    var bN = Object.keys(buyers).length, sN = Object.keys(sellers).length;

    var score = 50;
    if (pressure !== null) score += clamp(pressure * 0.30, -22, 22);
    if (wShare !== null) score += clamp((wShare - 50) * 0.25, -12, 12);
    if (bs5 !== null) score += clamp((bs5 - 50) * 0.20, -8, 8);
    if (bs1 !== null) score += clamp((bs1 - 50) * 0.12, -6, 6);
    if (bN > sN * 1.4) score += 4; else if (sN > bN * 1.4) score -= 4;
    score = Math.round(clamp(score, 0, 100));

    var state = score >= 62 ? "s20.accum" : score <= 38 ? "s20.distrib" : "s20.neutral";
    var tops = Object.keys(byWallet).map(function (w) { return { wallet: w, usd: byWallet[w] }; })
      .sort(function (a, b) { return b.usd - a.usd; }).slice(0, 3);
    var topSum = tops.length ? tops[0].usd : 0;
    return {
      ok: true, state: state, score: score, pressure: pressure, whaleNet: wNet,
      whaleShare: wShare, buyers: bN, sellers: sN, prints: rows.length, volume: total, mix: mix, tops: tops, topSum: topSum,
      rows: [
        { k: "s20.pressure", v: pressure === null ? "—" : pct(pressure), cls: pressure > 0 ? "up" : pressure < 0 ? "down" : "" },
        { k: "s20.whaleNet", v: wShare === null && wNet === 0 ? "—" : usd(wNet), cls: wNet > 0 ? "up" : wNet < 0 ? "down" : "" },
        { k: "s20.whaleShare", v: shr(wShare), cls: wShare === null ? "dim" : "" },
        { k: "s20.wallets", v: bN + " / " + sN, cls: "" },
        { k: "s20.tape", v: rows.length + " · " + usd(total), cls: "" },
        { k: "s20.m5buy", v: shr(bs5), cls: bs5 === null ? "dim" : "" }
      ]
    };
  }

  /* ---------- 2 · multi-timeframe momentum ---------- */
  var WINDOWS = [["m5", "5m"], ["h1", "1h"], ["h6", "6h"], ["h24", "24h"]];
  function mtf(c) {
    c = c || {};
    var rows = [], up = 0, down = 0, read = 0;
    WINDOWS.forEach(function (w) {
      var k = w[0], chg = n(c.chg && c.chg[k]), vol = n(c.vol && c.vol[k]);
      var bs = buyShareOf(c.tx && c.tx[k]);
      var light = "unread", label = "s20.unread";
      if (chg !== null || bs !== null) {
        read += 1;
        var g = chg === null ? 0 : chg;
        if (g > 0.5 && (bs === null || bs >= 50)) { light = "up"; label = "s20.up"; up += 1; }
        else if (g < -0.5 && (bs === null || bs < 50)) { light = "down"; label = "s20.down"; down += 1; }
        else { light = "flat"; label = "s20.flat"; }
      }
      rows.push({ w: w[1], chg: chg, vol: vol, bs: bs, light: light, label: label });
    });
    if (!read) return { ok: false, err: "s20.noTape" };

    var v1 = n(c.vol && c.vol.h1), v24 = n(c.vol && c.vol.h24);
    var accel = (v1 !== null && v24 !== null && v24 > 0) ? v1 / (v24 / 24) : null;
    var verdict = up >= 4 ? "s20.strong" : up === 3 ? "s20.firm" : up === 2 ? "s20.mixed" : "s20.weak";
    return {
      ok: true, rows: rows, up: up, down: down, read: read, accel: accel,
      verdict: verdict, score: Math.round(clamp((up / 4) * 100, 0, 100))
    };
  }

  /* ---------- 3 · liquidity & rug warning ---------- */
  var LVL = { ok: 0, warn: 1, high: 2, unread: 3 };
  function liq(c) {
    c = c || {};
    var checks = [];
    function add(key, value, level) { checks.push({ k: key, v: value, level: level }); }

    var liqUsd = n(c.liq), mcap = n(c.mcap);
    var lc = (liqUsd !== null && mcap !== null && mcap > 0) ? liqUsd / mcap * 100 : null;
    add("s20.cLiqCap", shr(lc), lc === null ? "unread" : lc >= 5 ? "ok" : lc >= 2 ? "warn" : "high");
    add("s20.cLiq", usd(liqUsd), liqUsd === null ? "unread" : liqUsd >= 20000 ? "ok" : liqUsd >= 5000 ? "warn" : "high");

    var lp = n(c.lpLockedPct);
    add("s20.cLp", shr(lp), lp === null ? "unread" : lp >= 90 ? "ok" : lp >= 50 ? "warn" : "high");

    var mint = c.mintAuth, freeze = c.freezeAuth;
    var authTxt = "—", authLvl = "unread";
    if (mint !== null && mint !== undefined) {
      if (!mint && !freeze) { authTxt = T_("s20.authOff", "off"); authLvl = "ok"; }
      else {
        var parts = [];
        if (mint) parts.push("mint");
        if (freeze) parts.push("freeze");
        authTxt = parts.length ? parts.join(" + ") : T_("s20.authOff", "off");
        authLvl = "high";
      }
    }
    add("s20.cAuth", authTxt, authLvl);

    var t5 = n(c.top5);
    add("s20.cConc", shr(t5), t5 === null ? "unread" : t5 <= 30 ? "ok" : t5 <= 50 ? "warn" : "high");

    var m5 = n(c.chg && c.chg.m5);
    add("s20.cCrash", m5 === null ? "—" : pct(m5), m5 === null ? "unread" : m5 <= -30 ? "high" : m5 <= -15 ? "warn" : "ok");

    var rug = c.rugged;
    add("s20.cRug", rug === true ? T_("s20.flagged", "flagged") : rug === false ? T_("s20.clean", "clean") : "—",
      rug === true ? "high" : rug === false ? "ok" : "unread");

    var high = 0, warn = 0, ok = 0, unread = 0;
    checks.forEach(function (x) {
      if (x.level === "high") high += 1; else if (x.level === "warn") warn += 1;
      else if (x.level === "ok") ok += 1; else unread += 1;
    });
    var verdict = high ? "s20.riskHigh" : warn ? "s20.riskCaution" : ok >= 4 ? "s20.riskClear" : "s20.riskUnknown";
    return { ok: true, checks: checks, high: high, warn: warn, ok: ok, unread: unread, verdict: verdict };
  }
  function T_(key, fb) {
    try { if (window.AutoCatI18n && window.AutoCatI18n.t) { var s = window.AutoCatI18n.t(key); if (s && s !== key) return s; } } catch (e) { /* keep the fallback */ }
    return fb === undefined ? key : fb;
  }

  /* ---------- 4 · breakout & volume spike ---------- */
  function candlesOf(c) {
    var cs = Array.isArray(c && c.candles) ? c.candles : [];
    return cs.filter(function (x) { return x && n(x.c) !== null; });
  }
  function breakout(c) {
    c = c || {};
    var cs = candlesOf(c);
    if (!c.candlesOk || cs.length < 12) return { ok: false, err: "s20.noCandles" };
    var win = cs.slice(-24);
    var price = n(c.price);
    if (price === null) price = n(win[win.length - 1].c);
    var hi = null, lo = null;
    win.forEach(function (x) {
      var h = n(x.h), l = n(x.l);
      if (h !== null && (hi === null || h > hi)) hi = h;
      if (l !== null && (lo === null || l < lo)) lo = l;
    });
    var dist = (hi !== null && hi > 0 && price) ? (hi - price) / price * 100 : null;
    var range = (hi !== null && lo !== null && price) ? (hi - lo) / price * 100 : null;

    var prev = cs.slice(-13, -1);
    var lastV = n(cs[cs.length - 1].v);
    var avgV = avgOf(prev.map(function (x) { return x.v; }));
    var volX = (avgV !== null && avgV > 0 && lastV !== null) ? lastV / avgV : null;

    var v5 = n(c.vol && c.vol.m5), v1 = n(c.vol && c.vol.h1);
    var v5to1 = (v5 !== null && v1 !== null && v1 > 0) ? (v5 * 12) / v1 : null;

    var state = "s20.none";
    if (dist !== null && dist <= 1 && volX !== null && volX >= 1.5) state = "s20.breakout";
    else if (volX !== null && volX >= 2.5) state = "s20.spike";
    else if (range !== null && range <= 12 && volX !== null && volX >= 1.1) state = "s20.coil";

    var meter = volX === null ? null : clamp(volX / 4 * 100, 0, 100);
    return {
      ok: true, state: state, price: price, high: hi, low: lo, dist: dist, range: range,
      volX: volX, v5to1: v5to1, bars: win.length, meter: meter,
      closes: win.map(function (x) { return n(x.c); }),
      rows: [
        { k: "s20.high24", v: px(hi), cls: "" },
        { k: "s20.low24", v: px(lo), cls: "" },
        { k: "s20.distHigh", v: dist === null ? "—" : shr(dist), cls: dist !== null && dist <= 1 ? "up" : "" },
        { k: "s20.volX", v: volX === null ? "—" : volX.toFixed(2) + "×", cls: volX !== null && volX >= 2.5 ? "up" : "" },
        { k: "s20.range24", v: range === null ? "—" : shr(range), cls: "" },
        { k: "s20.vol5", v: v5to1 === null ? "—" : v5to1.toFixed(2) + "×", cls: "" }
      ]
    };
  }

  /* ---------- 5 · take-profit / risk zone ---------- */
  function zone(c) {
    c = c || {};
    var cs = candlesOf(c);
    if (!c.candlesOk || cs.length < 12) return { ok: false, err: "s20.noCandles" };
    var win = cs.slice(-24);
    var price = n(c.price);
    if (price === null) price = n(win[win.length - 1].c);
    var hi = null, lo = null;
    win.forEach(function (x) {
      var h = n(x.h), l = n(x.l);
      if (h !== null && (hi === null || h > hi)) hi = h;
      if (l !== null && (lo === null || l < lo)) lo = l;
    });
    var atr = n(c.atrPct);
    if (atr === null) atr = 6;
    var pos = (hi !== null && lo !== null && hi > lo && price) ? (price - lo) / (hi - lo) * 100 : null;
    var step = atr / 100;

    var base = hi !== null && hi > price ? hi : price * (1 + step);
    var tp1 = Math.max(base, price * (1 + step * 0.8));
    var tp2 = tp1 * (1 + step);
    var tp3 = tp2 * (1 + step * 1.5);
    var stop = lo !== null && lo < price ? lo : price * (1 - step * 1.2);
    var hard = Math.min(stop, price * (1 - step * 1.5));

    var mcap = n(c.mcap);
    function cap(p) { return mcap !== null && price ? mcap * (p / price) : null; }
    function gain(p) { return price ? (p / price - 1) * 100 : null; }

    var state = pos === null ? "s20.sUnknown" : pos >= 85 ? "s20.overheat" : pos <= 25 ? "s20.valueZone" : "s20.midZone";
    var legs = [{ n: "TP1", w: 40, p: tp1 }, { n: "TP2", w: 35, p: tp2 }, { n: "TP3", w: 25, p: tp3 }].map(function (l) {
      return { n: l.n, w: l.w, price: l.p, cap: cap(l.p), gain: gain(l.p) };
    });
    return {
      ok: true, state: state, price: price, high: hi, low: lo, atr: atr, pos: pos,
      support: lo, resistance: hi, legs: legs, stop: stop, hard: hard,
      stopGain: gain(stop), hardGain: gain(hard), mcap: mcap,
      rows: [
        { k: "s20.price", v: px(price), cls: "" },
        { k: "s20.mcap", v: usd(mcap), cls: "" },
        { k: "s20.support", v: px(lo), cls: "" },
        { k: "s20.resistance", v: px(hi), cls: "" },
        { k: "s20.atr", v: atr.toFixed(1) + "%", cls: "" },
        { k: "s20.pos", v: pos === null ? "—" : pos.toFixed(0) + "%", cls: "" }
      ]
    };
  }

  var SIG = { smart: smart, mtf: mtf, liq: liq, breakout: breakout, zone: zone };

  /* ---------- render ---------- */
  var CTX = null;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function T(key, fb) { return T_(key, fb); }
  function Tv(key, vars) {
    var s = T(key);
    if (!vars) return s;
    return String(s).replace(/\{(\w+)\}/g, function (m, name) {
      return vars[name] === undefined || vars[name] === null ? m : String(vars[name]);
    });
  }

  function waitHtml(key) {
    return '<div class="l20-wait"><span class="sk"></span><span>' + esc(T(key)) + "</span></div>";
  }
  function topRow(stateKey, cls, scoreHtml) {
    return '<div class="l20-top"><span class="l20-state ' + cls + '"><span class="sd"></span>' + esc(T(stateKey)) + "</span>" +
      (scoreHtml ? '<span class="l20-score">' + scoreHtml + "</span>" : "") + "</div>";
  }
  function meterHtml(pctVal, cls) {
    var w = clamp(n(pctVal) === null ? 0 : n(pctVal), 0, 100);
    return '<div class="l20-meter' + (cls ? " " + cls : "") + '"><i style="width:' + w.toFixed(1) + '%"></i><span></span></div>';
  }
  function sparkHtml(closes) {
    var vals = (closes || []).filter(function (x) { return x !== null && isFinite(x); });
    if (vals.length < 6) return "";
    var w = 300, hh = 56, lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    var span = hi - lo || 1;
    var pts = vals.map(function (v, i) {
      var x = (i / (vals.length - 1)) * w;
      var y = hh - ((v - lo) / span) * (hh - 8) - 4;
      return x.toFixed(1) + "," + y.toFixed(1);
    });
    var last = pts[pts.length - 1].split(",");
    return '<div class="l20-spark" aria-hidden="true"><svg viewBox="0 0 ' + w + " " + hh + '" preserveAspectRatio="none">' +
      '<defs><linearGradient id="l20spark" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#14F195" stop-opacity=".35"/><stop offset="100%" stop-color="#14F195" stop-opacity="0"/>' +
      "</linearGradient></defs>" +
      '<polygon points="0,' + hh + " " + pts.join(" ") + " " + w + "," + hh + '" fill="url(#l20spark)"/>' +
      '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#14F195" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<circle cx="' + last[0] + '" cy="' + last[1] + '" r="2.6" fill="#14F195"/>' +
      "</svg></div>";
  }
  function tilesHtml(rows) {
    var h = '<div class="l20-grid is-3">';
    rows.forEach(function (r) {
      h += '<div class="l20-tile"><span>' + esc(T(r.k)) + '</span><b class="' + (r.cls || "") + '">' + esc(r.v) + "</b></div>";
    });
    return h + "</div>";
  }

  function paintSmart() {
    var box = $("smartEntryOut");
    if (!box) return;
    var s = CTX ? SIG.smart(CTX) : null;
    if (!s || !s.ok) { box.innerHTML = waitHtml(s ? s.err : "s20.waiting"); return; }
    var cls = s.state === "s20.accum" ? "is-good" : s.state === "s20.distrib" ? "is-bad" : "is-dim";
    var score = esc(T("s20.score")) + " <b>" + s.score + "</b><em>/100</em>";
    var h = topRow(s.state, cls, score) +
      meterHtml(s.score, s.state === "s20.distrib" ? "is-bad" : "") + tilesHtml(s.rows);
    if (s.mix) {
      h += '<div class="l20-mix"><div class="l20-mixbar" aria-hidden="true">' +
        '<i class="is-r" style="width:' + s.mix.retail.toFixed(1) + '%"></i>' +
        '<i class="is-m" style="width:' + s.mix.mid.toFixed(1) + '%"></i>' +
        '<i class="is-w" style="width:' + s.mix.whale.toFixed(1) + '%"></i></div>' +
        '<div class="l20-legend"><span>' + esc(T("s20.mix")) + "</span>" +
        '<b class="is-r">' + s.mix.retail.toFixed(0) + '% &lt;$100</b>' +
        '<b class="is-m">' + s.mix.mid.toFixed(0) + '% $100–500</b>' +
        '<b class="is-w">' + s.mix.whale.toFixed(0) + '% ≥$500</b></div></div>';
    }
    if (s.tops && s.tops.length) {
      h += '<div class="l20-list"><span class="l20-lhead">' + esc(T("s20.bigBuyers")) + "</span>" +
        s.tops.map(function (t, i) {
          var w = String(t.wallet || "");
          var short = w.length > 10 ? w.slice(0, 4) + "…" + w.slice(-4) : w || "—";
          var share = s.topSum > 0 ? t.usd / s.topSum * 100 : 0;
          return '<div class="l20-li"><i aria-hidden="true">' + (i + 1) + "</i><b>" + esc(short) + "</b>" +
            "<span>" + esc(usd(t.usd)) + "</span><em><u style='width:" + clamp(share, 6, 100).toFixed(0) + "%'></u></em></div>";
        }).join("") + "</div>";
    }
    box.innerHTML = h;
  }

  function paintMtf() {
    var box = $("mtfMomentumOut");
    if (!box) return;
    var m = CTX ? SIG.mtf(CTX) : null;
    if (!m || !m.ok) { box.innerHTML = waitHtml(m ? m.err : "s20.waiting"); return; }
    var cls = m.up >= 3 ? "is-good" : m.up <= 1 ? "is-bad" : "is-warn";
    var h = topRow(m.verdict, cls, "<b>" + m.up + "</b><em>/4</em>");
    h += '<div class="l20-matrix"><div class="l20-mrow is-head"><span>' + esc(T("s20.window")) +
      "</span><span>" + esc(T("s20.chg")) + '</span><span class="mvol">' + esc(T("s20.vol")) +
      "</span><span>" + esc(T("s20.buyShare")) + "</span><span>" + esc(T("s20.trend")) + "</span></div>";
    m.rows.forEach(function (r) {
      var cc = r.chg === null ? "dim" : r.chg > 0 ? "up" : r.chg < 0 ? "down" : "";
      h += '<div class="l20-mrow"><b class="w">' + esc(r.w) + "</b>" +
        '<em class="' + cc + '">' + esc(r.chg === null ? "—" : pct(r.chg)) + "</em>" +
        '<em class="mvol">' + esc(r.vol === null ? "—" : usd(r.vol)) + "</em>" +
        '<em class="' + (r.bs === null ? "dim" : "") + '">' + esc(shr(r.bs)) + "</em>" +
        '<span class="l20-trend"><span class="l20-light is-' + r.light + '"></span>' + esc(T(r.label)) + "</span></div>";
    });
    h += "</div>";
    if (m.accel !== null) {
      h += '<div class="l20-level"><span>' + esc(T("s20.accel")) + "</span><b class=\"" + (m.accel >= 1.3 ? "up" : m.accel < 0.7 ? "down" : "") + "\">" + m.accel.toFixed(2) + "×</b></div>";
    }
    box.innerHTML = h;
  }

  function paintLiq() {
    var box = $("liqWarningOut");
    if (!box) return;
    var L = CTX ? SIG.liq(CTX) : null;
    if (!L || !L.ok) { box.innerHTML = waitHtml(L ? L.err : "s20.waiting"); return; }
    var cls = L.verdict === "s20.riskHigh" ? "is-bad" : L.verdict === "s20.riskCaution" ? "is-warn"
      : L.verdict === "s20.riskClear" ? "is-good" : "is-dim";
    var read = L.ok + L.warn + L.high;
    var h = topRow(L.verdict, cls, "<b>" + read + "</b><em>/" + L.checks.length + "</em>");
    h += '<div class="l20-checks">';
    L.checks.forEach(function (x) {
      var lb = x.level === "ok" ? "s20.ok" : x.level === "warn" ? "s20.warn" : x.level === "high" ? "s20.high" : "s20.unknown";
      h += '<div class="l20-check is-' + x.level + '"><span class="l20-light is-' + x.level + '"></span>' +
        "<b>" + esc(T(x.k)) + "</b><em>" + esc(x.v) + "</em><i>" + esc(T(lb)) + "</i></div>";
    });
    h += "</div>";
    box.innerHTML = h;
  }

  function paintBreakout() {
    var box = $("breakoutOut");
    if (!box) return;
    var b = CTX ? SIG.breakout(CTX) : null;
    if (!b || !b.ok) { box.innerHTML = waitHtml(b ? b.err : "s20.waiting"); return; }
    var cls = b.state === "s20.breakout" ? "is-good" : b.state === "s20.spike" ? "is-good"
      : b.state === "s20.coil" ? "is-warn" : "is-dim";
    var score = b.volX === null ? "—" : b.volX.toFixed(2) + "×";
    var h = topRow(b.state, cls, "<b>" + esc(score) + "</b>");
    h += meterHtml(b.meter === null ? 0 : b.meter, b.volX !== null && b.volX >= 2.5 ? "" : "is-dim");
    h += tilesHtml(b.rows);
    if (b.range !== null) {
      var posr = (b.high !== null && b.low !== null && b.high > b.low) ? clamp((b.price - b.low) / (b.high - b.low) * 100, 0, 100) : null;
      h += '<div class="l20-rbar" aria-hidden="true"><i style="left:' + (posr === null ? 50 : posr).toFixed(1) + '%"></i></div>' +
        '<div class="l20-legend"><b>' + esc(px(b.low)) + "</b><span>" + esc(T("s20.range24")) + "</span><b>" + esc(px(b.high)) + "</b></div>";
    }
    h += sparkHtml(b.closes);
    box.innerHTML = h;
  }

  function paintZone() {
    var box = $("riskZoneOut");
    if (!box) return;
    var z = CTX ? SIG.zone(CTX) : null;
    if (!z || !z.ok) { box.innerHTML = waitHtml(z ? z.err : "s20.waiting"); return; }
    var cls = z.state === "s20.overheat" ? "is-warn" : z.state === "s20.valueZone" ? "is-good" : "is-dim";
    var h = topRow(z.state, cls, "<b>" + (z.pos === null ? "—" : z.pos.toFixed(0) + "%") + "</b>");
    h += meterHtml(z.pos, "is-zone");
    h += '<div class="l20-zone"><div>' + tilesHtml(z.rows) + "</div><div class=\"l20-ladder\">";
    z.legs.forEach(function (l, i) {
      var w = clamp(40 + l.gain / 3, 8, 100);
      h += '<div class="l20-lrow"><i style="width:' + w.toFixed(1) + '%"></i><b>' + l.n + " · " + l.w + "%</b>" +
        "<em>" + esc(px(l.price)) + "</em>" +
        '<span class="' + (l.gain > 0 ? "up" : "down") + '">' + esc(pct(l.gain)) + "</span>" +
        "<small>" + esc(l.cap === null ? "—" : usd(l.cap)) + "</small></div>";
    });
    h += '<div class="l20-lrow is-stop"><b>' + esc(T("s20.stop")) + "</b><em>" + esc(px(z.stop)) + "</em>" +
      '<span class="down">' + esc(pct(z.stopGain)) + "</span><small>" + esc(z.hard === null ? "—" : px(z.hard)) + "</small></div>";
    h += "</div></div>";
    box.innerHTML = h;
  }

  function paintAll() {
    paintSmart(); paintMtf(); paintLiq(); paintBreakout(); paintZone();
  }

  /* ---------- presets, messages ---------- */
  var PRESETS = [
    ["SOL", "So11111111111111111111111111111111111111112"],
    ["BONK", "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"],
    ["WIF", "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],
    ["AUTOCAT", "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump"],
    ["POPCAT", "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr"]
  ];
  function paintPresets() {
    var box = $("l20Presets");
    if (!box) return;
    box.innerHTML = PRESETS.map(function (p) {
      return '<button type="button" class="l20-preset" data-ca="' + esc(p[1]) + '">' + esc(p[0]) + "</button>";
    }).join("");
  }
  function setMsg(key, kind, fallback) {
    var t = $("l20MsgText"), wrap = $("l20Msg");
    if (!t) return;
    t.textContent = fallback !== undefined ? fallback : T(key);
    if (wrap) wrap.className = "l20-msg" + (kind ? " is-" + kind : "");
  }
  function markActive(ca) {
    var els = document.querySelectorAll("#l20Presets [data-ca]");
    for (var i = 0; i < els.length; i += 1) {
      els[i].setAttribute("aria-pressed", els[i].getAttribute("data-ca") === ca ? "true" : "false");
    }
  }

  /* ---------- load ---------- */
  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  var timer = 0;
  function load(ca) {
    ca = String(ca || "").trim();
    if (!B58.test(ca)) { setMsg("s20.badCa", "err", "That is not a Solana contract address — 32 to 44 base58 characters."); return; }
    setMsg("s20.loading", "");
    markActive(ca);
    var input = $("l20Ca");
    if (input) input.value = ca;
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      if (CTX && CTX.ca === ca) return;
      setMsg("s20.timeout", "err");
    }, 25000);
    try {
      if (window.AutoCatLive19 && window.AutoCatLive19.onScan) { window.AutoCatLive19.onScan(ca); return; }
      if (typeof window.AutoCatScan === "function") { window.AutoCatScan(ca); return; }
    } catch (e) { /* fall through to the message */ }
    setMsg("s20.timeout", "err");
  }

  function onCtx(c) {
    if (!c || !c.ca) return;
    if (timer) { clearTimeout(timer); timer = 0; }
    CTX = c;
    paintAll();
    markActive(c.ca);
    setMsg("s20.loaded", "live", Tv("s20.loaded", { sym: c.symbol || "—" }));
  }

  /* ---------- wire ---------- */
  function boot() {
    paintPresets();
    paintAll();
    var c0 = null;
    try { if (window.AutoCatLive19State) c0 = window.AutoCatLive19State(); } catch (e) { c0 = null; }
    if (c0) onCtx(c0);
    var form = $("l20Form");
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); load($("l20Ca") ? $("l20Ca").value : ""); });
    var box = $("l20Presets");
    if (box) box.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-ca]") : null;
      if (!b) return;
      load(b.getAttribute("data-ca"));
    });
    if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
      window.AutoCatI18n.onChange(function () { paintAll(); paintPresets(); markActive(CTX ? CTX.ca : ""); });
    }
  }

  window.AutoCatLive20 = {
    onCtx: onCtx, load: load, sig: SIG, render: paintAll, state: function () { return CTX; },
    fmt: { usd: usd, px: px, pct: pct, shr: shr }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
