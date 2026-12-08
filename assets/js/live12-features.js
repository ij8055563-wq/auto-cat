/* =====================================================================
   AutoCat — the LIVE12 desks.

   This file used to sit inline in index.html (about 71 KB of it). On
   2026-12-08 it moved out so a phone paints the first screen without
   parsing it: index.html loads it only when its section comes near the
   viewport (see the LAZY DESKS loader at the end of the page). The code
   below is unchanged.
   ===================================================================== */
/* =====================================================================
   💎 Live 12 — seven paid-grade desks on free public data.

   • Alerts      price / volume / block fills / dev exit, checked every 30s
   • Backtest    GeckoTerminal OHLCV walked candle by candle, TP/SL applied
   • Copy finder wallet history → copy score, saved in this browser
   • Dilution    supply + authorities from the chain, FDV vs market cap
   • Slippage    constant-product price impact from the real pool liquidity
   • Matrix      up to five coins side by side, cap concentration + agreement
   • Journal     closed trades in, win rate / ratio / review out

   Everything is read-only: no wallet is connected, nothing is signed, and
   no number is shown that a free feed did not produce.
   ===================================================================== */

/* >>> live12-alert-core */
/* =====================================================================
   🔔 Live 12 — Whale & Price Alert Radar (core, no DOM)

   A condition is evaluated against one snapshot of free data:

     above / below   DexScreener pair.priceUsd
     vol             1h volume against the hours before it:
                     (h6 − h1) ÷ 5, or (h24 − h1) ÷ 23 when h6 is not
                     published. No baseline means no reading, never a zero.
     whale           the 5-minute average fill: volume.m5 ÷ (buys + sells),
                     with at least three trades so one print is not a run.
     devexit         the creator's share of supply (RugCheck creatorBalance
                     ÷ token.supply) falling by N% against the share recorded
                     when the alert was armed.

   The core only decides met / not met and carries the numbers. The page
   decides how to say it and when to fire (canFire keeps a cooldown).
   ===================================================================== */
window.AutoCatAlerts = (function () {
  "use strict";

  var KINDS = ["above", "below", "vol", "whale", "devexit"];
  var DEFAULT = { above: 0, below: 0, vol: 200, whale: 1000, devexit: 50 };
  var COOL_MS = 15 * 60 * 1000;
  var COOL_DEV_MS = 30 * 60 * 1000;
  var LOG_CAP = 30;
  var MAX_ALERTS = 20;
  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function round(n, d) {
    if (n === null || !isFinite(n)) return null;
    var p = Math.pow(10, d === undefined ? 2 : d);
    return Math.round(n * p) / p;
  }
  function isCa(s) { return B58.test(String(s || "").trim()); }

  function bestPair(dex) {
    var pairs = ((dex && dex.pairs) || []).filter(function (p) { return p && p.chainId === "solana"; });
    pairs.sort(function (a, b) {
      return (num(b.liquidity && b.liquidity.usd) || 0) - (num(a.liquidity && a.liquidity.usd) || 0);
    });
    return pairs[0] || null;
  }

  /* the pair → one flat snapshot the evaluator can read */
  function snap(dex) {
    var p = bestPair(dex);
    if (!p) return null;
    var base = p.baseToken || {};
    return {
      ca: String(base.address || ""),
      sym: String(base.symbol || ""),
      price: num(p.priceUsd),
      liq: num(p.liquidity && p.liquidity.usd),
      fdv: num(p.fdv),
      mc: num(p.marketCap) !== null ? num(p.marketCap) : num(p.fdv),
      pair: p.pairAddress || null,
      dex: p.dexId || null,
      change: {
        m5: num(p.priceChange && p.priceChange.m5),
        h1: num(p.priceChange && p.priceChange.h1),
        h6: num(p.priceChange && p.priceChange.h6),
        h24: num(p.priceChange && p.priceChange.h24)
      },
      vol: {
        m5: num(p.volume && p.volume.m5),
        h1: num(p.volume && p.volume.h1),
        h6: num(p.volume && p.volume.h6),
        h24: num(p.volume && p.volume.h24)
      },
      txns: {
        m5: { buys: num(p.txns && p.txns.m5 && p.txns.m5.buys) || 0, sells: num(p.txns && p.txns.m5 && p.txns.m5.sells) || 0 },
        h1: { buys: num(p.txns && p.txns.h1 && p.txns.h1.buys) || 0, sells: num(p.txns && p.txns.h1 && p.txns.h1.sells) || 0 }
      }
    };
  }

  /* 1h volume vs the hourly average of the hours before it */
  function spike(vol) {
    var h1 = num(vol && vol.h1), h6 = num(vol && vol.h6), h24 = num(vol && vol.h24);
    if (h1 === null) return null;
    var base = null, win = null;
    if (h6 !== null && h6 > h1) { base = (h6 - h1) / 5; win = "h6"; }
    else if (h24 !== null && h24 > h1) { base = (h24 - h1) / 23; win = "h24"; }
    if (base === null || !(base > 0)) return null;
    return { pct: round((h1 / base - 1) * 100, 1), base: round(base, 2), win: win, h1: h1 };
  }

  function avgFill(s) {
    var v = num(s && s.vol && s.vol.m5);
    var tx = (s && s.txns && s.txns.m5) || {};
    var n = (num(tx.buys) || 0) + (num(tx.sells) || 0);
    if (v === null || n < 1) return null;
    return { usd: round(v / n, 2), trades: n, vol: v };
  }

  function devShare(report) {
    var supply = num(report && report.token && report.token.supply);
    var bal = num(report && report.creatorBalance);
    if (!supply || bal === null) return null;
    var p = round((bal / supply) * 100, 3);
    return p >= 0 && p <= 100 ? p : null;
  }

  /* alert + snapshot → { met, now, why } — never throws */
  function evaluate(a, ctx) {
    ctx = ctx || {};
    var out = { met: false, now: null, why: null };
    if (!a || KINDS.indexOf(a.kind) < 0) { out.why = "al.off"; return out; }
    var v = num(a.value);
    if (v === null) { out.why = "al.badVal"; return out; }

    if (a.kind === "above" || a.kind === "below") {
      var p = num(ctx.price);
      if (p === null) { out.why = "al.noFeed"; return out; }
      out.now = p;
      out.met = a.kind === "above" ? p >= v : p <= v;
      return out;
    }

    if (a.kind === "vol") {
      var sp = spike(ctx.vol);
      if (!sp) { out.why = "al.noBase"; return out; }
      out.now = sp.pct;
      out.met = sp.pct >= v;
      return out;
    }

    if (a.kind === "whale") {
      var f = avgFill({ vol: ctx.vol, txns: ctx.txns });
      if (!f) { out.why = "al.noBase"; return out; }
      out.now = f.usd;
      out.met = f.usd >= v && f.trades >= 3;
      return out;
    }

    /* devexit: the creator's share of supply, against its armed baseline */
    var devNow = num(ctx.devPct);
    if (devNow === null) { out.why = "al.devWait"; return out; }
    var base = num(a.base) !== null ? num(a.base) : num(ctx.devBase);
    if (base === null) { out.why = "al.devWait"; return out; }
    if (base < 0.01) { out.why = "al.devSmall"; out.base = base; return out; }
    var drop = round(((base - devNow) / base) * 100, 1);
    out.now = drop;
    out.base = base;
    out.devNow = devNow;
    out.met = drop >= v;
    return out;
  }

  function canFire(a, now) {
    if (!a || a.paused) return false;
    var last = num(a.lastFired) || 0;
    var cool = a.kind === "devexit" ? COOL_DEV_MS : COOL_MS;
    return (now || Date.now()) - last >= cool;
  }

  /* ---------- storage ---------- */
  function emptyState() { return { alerts: [], log: [] }; }

  function clean(a) {
    if (!a || !isCa(a.ca) || KINDS.indexOf(a.kind) < 0) return null;
    var v = num(a.value);
    if (v === null || v < 0) return null;
    return {
      id: String(a.id || ""),
      ca: String(a.ca),
      sym: String(a.sym || "").slice(0, 20),
      kind: a.kind,
      value: v,
      base: num(a.base),
      paused: !!a.paused,
      fires: num(a.fires) || 0,
      lastFired: num(a.lastFired) || 0,
      lastDev: num(a.lastDev),
      devAt: num(a.devAt) || 0,
      createdAt: num(a.createdAt) || Date.now()
    };
  }

  function parse(raw) {
    var out = emptyState();
    try {
      var s = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (!s) return out;
      (Array.isArray(s.alerts) ? s.alerts : []).forEach(function (a) {
        var c = clean(a);
        if (c && out.alerts.length < MAX_ALERTS) out.alerts.push(c);
      });
      (Array.isArray(s.log) ? s.log : []).forEach(function (e) {
        if (!e || typeof e !== "object") return;
        out.log.push({
          at: num(e.at) || 0,
          sym: String(e.sym || "").slice(0, 20),
          cond: String(e.cond || "").slice(0, 120),
          now: String(e.now || "").slice(0, 60)
        });
      });
      out.log = out.log.slice(0, LOG_CAP);
    } catch (err) { /* a broken blob starts clean rather than throwing */ }
    return out;
  }

  function makeAlert(ca, sym, kind, value, base) {
    return clean({
      id: "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      ca: ca, sym: sym, kind: kind, value: value, base: base,
      createdAt: Date.now()
    });
  }

  function pushLog(state, entry, cap) {
    if (!state) return state;
    state.log.unshift(entry);
    state.log = state.log.slice(0, cap || LOG_CAP);
    return state;
  }

  function serialize(state) {
    return JSON.stringify({
      v: 1,
      alerts: (state && state.alerts ? state.alerts : []).slice(0, MAX_ALERTS),
      log: (state && state.log ? state.log : []).slice(0, LOG_CAP)
    });
  }

  return {
    KINDS: KINDS, DEFAULT: DEFAULT, COOL_MS: COOL_MS, COOL_DEV_MS: COOL_DEV_MS,
    LOG_CAP: LOG_CAP, MAX_ALERTS: MAX_ALERTS,
    num: num, round: round, isCa: isCa,
    bestPair: bestPair, snap: snap, spike: spike, avgFill: avgFill, devShare: devShare,
    evaluate: evaluate, canFire: canFire,
    emptyState: emptyState, parse: parse, makeAlert: makeAlert, pushLog: pushLog, serialize: serialize
  };
})();
/* <<< live12-alert-core */

/* >>> live12-backtest-core */
/* =====================================================================
   🧪 Live 12 — Strategy Backtester & TP/SL Lab (core, no DOM)

   Input: GeckoTerminal OHLCV rows [ts, open, high, low, close, volume],
   in any order. Everything is walked in time order:

     one entry  the whole size at the first candle's open
     3× DCA     three equal slices at the opens of candles 0, 1 and 2

   From the candle where the last slice is bought, each candle is checked:
   a low at or under the stop takes the position out at the stop, a high
   at or over the target pays it out at the target. When both happen inside
   one candle the stop is assumed — the flattering order is never used.

   Returned: the return, the final value, the peak gain, the maximum
   drawdown of the equity curve, buy-and-hold for comparison, and the curve
   itself for the canvas. No fees or slippage are modelled, and the result
   says so.
   ===================================================================== */
window.AutoCatBacktest = (function () {
  "use strict";

  var TFS = {
    "5m": { tf: "minute", agg: 5, sec: 300 },
    "15m": { tf: "minute", agg: 15, sec: 900 },
    "1h": { tf: "hour", agg: 1, sec: 3600 },
    "4h": { tf: "hour", agg: 4, sec: 14400 },
    "1d": { tf: "day", agg: 1, sec: 86400 }
  };
  var MIN_ONE = 3, MIN_DCA = 6;

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function round(n, d) {
    if (n === null || !isFinite(n)) return null;
    var p = Math.pow(10, d === undefined ? 2 : d);
    return Math.round(n * p) / p;
  }
  function tfOf(k) { return TFS[k] || TFS["1h"]; }

  function norm(list) {
    var out = [];
    (Array.isArray(list) ? list : []).forEach(function (r) {
      if (!Array.isArray(r) || r.length < 5) return;
      var t = num(r[0]), o = num(r[1]), h = num(r[2]), l = num(r[3]), c = num(r[4]), v = num(r[5]);
      if (t === null || !(o > 0) || !(h > 0) || !(l > 0) || !(c > 0)) return;
      out.push({ t: t, o: o, h: h, l: l, c: c, v: v === null ? 0 : v });
    });
    out.sort(function (a, b) { return a.t - b.t; });
    var uniq = [];
    out.forEach(function (x) {
      if (!uniq.length || uniq[uniq.length - 1].t !== x.t) uniq.push(x);
    });
    return uniq;
  }

  function simulate(candles, opts) {
    opts = opts || {};
    var cs = norm(candles);
    var invest = num(opts.invest), tp = num(opts.tpPct), sl = num(opts.slPct);
    var dca = !!opts.dca;
    var res = {
      ok: false, error: null, tf: opts.tf || "1h", candles: cs.length,
      invest: invest, dca: dca, curve: [], notes: [], bothHit: false
    };
    if (invest === null || invest < 100 || invest > 10000) { res.error = "bt.badAmount"; return res; }
    if (tp === null || tp < 1 || sl === null || sl < 1 || sl >= 100) { res.error = "bt.badTp"; return res; }
    var need = dca ? MIN_DCA : MIN_ONE;
    if (cs.length < need) { res.error = "bt.thin"; return res; }

    var tranches = dca ? 3 : 1;
    var slice = invest / tranches;
    var cash = invest, tokens = 0, buys = [];
    for (var b = 0; b < tranches; b += 1) {
      var px = cs[b].o;
      tokens += slice / px;
      cash -= slice;
      buys.push({ t: cs[b].t, price: px, usd: round(slice, 2) });
    }
    var avgEntry = tokens > 0 ? invest / tokens : null;
    if (avgEntry === null) { res.error = "bt.thin"; return res; }

    var tpPrice = avgEntry * (1 + tp / 100);
    var slPrice = avgEntry * (1 - sl / 100);
    var exit = null, curve = [], peak = invest, mdd = 0, peakPct = 0;

    curve.push({ t: cs[0].t, eq: round(invest, 2) });
    for (var i = 0; i < cs.length; i += 1) {
      var c = cs[i];
      if (!exit && i >= tranches - 1) {
        var hitTp = c.h >= tpPrice, hitSl = c.l <= slPrice;
        if (hitSl) { exit = { idx: i, t: c.t, price: slPrice, why: "sl", both: hitTp }; if (hitTp) res.bothHit = true; }
        else if (hitTp) { exit = { idx: i, t: c.t, price: tpPrice, why: "tp" }; }
      }
      var eq = exit ? cash + tokens * exit.price : cash + tokens * c.c;
      curve.push({ t: c.t, eq: round(eq, 2) });
      if (eq > peak) peak = eq;
      var dd = peak > 0 ? ((peak - eq) / peak) * 100 : 0;
      if (dd > mdd) mdd = dd;
      if (!exit) {
        var up = ((eq - invest) / invest) * 100;
        if (up > peakPct) peakPct = up;
      }
    }

    if (!exit) {
      var last = cs[cs.length - 1];
      exit = { idx: cs.length - 1, t: last.t, price: last.c, why: "open", both: false };
    }

    var finalUsd = cash + tokens * exit.price;
    var pnlUsd = finalUsd - invest;
    var lastClose = cs[cs.length - 1].c;
    var buyHold = ((lastClose / cs[0].o) - 1) * 100;

    res.ok = true;
    res.tranches = tranches;
    res.buys = buys;
    res.avgEntry = avgEntry;
    res.tokenAmount = tokens;
    res.tpPrice = tpPrice;
    res.slPrice = slPrice;
    res.exit = exit;
    res.finalUsd = round(finalUsd, 2);
    res.pnlUsd = round(pnlUsd, 2);
    res.pnlPct = round((pnlUsd / invest) * 100, 2);
    res.mddPct = round(mdd, 1);
    res.peakPct = round(peakPct, 1);
    res.buyHoldPct = round(buyHold, 2);
    res.from = cs[0].t;
    res.to = cs[cs.length - 1].t;
    res.holdSec = Math.max(0, exit.t - cs[0].t);
    res.curve = curve;
    if (res.bothHit) res.notes.push({ key: "bt.both" });
    if (exit.why === "open") res.notes.push({ key: "bt.stillOpen" });
    if (cs.length < 12) res.notes.push({ key: "bt.fewCandles", vars: { n: cs.length } });
    if (buyHold > res.pnlPct && exit.why !== "open") res.notes.push({ key: "bt.beatByHold", vars: { v: round(buyHold, 1) } });
    if (res.mddPct > 50) res.notes.push({ key: "bt.deepDraw", vars: { v: res.mddPct } });
    return res;
  }

  return { TFS: TFS, MIN_ONE: MIN_ONE, MIN_DCA: MIN_DCA, tfOf: tfOf, norm: norm, simulate: simulate, num: num, round: round };
})();
/* <<< live12-backtest-core */

/* >>> live12-toolkit-core */
/* =====================================================================
   🧰 Live 12 — five desks, pure math (core, no DOM)

   copyScore   the Wallet X-Ray model in, a 0–100 copy score out
   dilution    supply / FDV / market cap / authorities → a dilution score
   slippage    constant-product price impact on the real pool liquidity
   corr        up to five coins → cap concentration + direction agreement
   journal     closed trades → win rate, win/loss ratio, review sentences
   ===================================================================== */
window.AutoCatToolkit = (function () {
  "use strict";

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function round(n, d) {
    if (n === null || !isFinite(n)) return null;
    var p = Math.pow(10, d === undefined ? 2 : d);
    return Math.round(n * p) / p;
  }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  /* ---------------- copy score ---------------- */
  function copyScore(x) {
    var st = x && x.stats;
    if (!st) return { ok: false, error: "x.fail" };
    var closed = num(st.closed) || 0;
    var wr = num(st.winRate), hold = num(st.medianHold), net = num(st.netSol);
    var out = {
      ok: true, closed: closed, winRate: wr, hold: hold, net: net,
      trades: (num(st.buys) || 0) + (num(st.sells) || 0),
      tokens: num(st.tokens) || 0, quick: num(st.quickShare),
      score: null, grade: "na"
    };
    if (closed < 3 || wr === null) return out;
    var s = wr * 0.45;
    s += (Math.min(closed, 10) / 10) * 20;
    if (hold !== null) s += Math.min(hold / 21600, 1) * 15;
    if (net !== null && net > 0) s += Math.min(net / 5, 1) * 20;
    out.score = Math.round(clamp(s, 0, 100));
    out.grade = out.score >= 70 ? "a" : out.score >= 50 ? "b" : out.score >= 30 ? "c" : "d";
    return out;
  }

  /* ---------------- dilution ---------------- */
  function dilution(m) {
    m = m || {};
    var fdv = num(m.fdv), mc = num(m.mc), supply = num(m.supply);
    var gap = null, ratio = null;
    if (fdv !== null && mc !== null && mc > 0 && fdv > 0) {
      ratio = round(fdv / mc, 3);
      gap = round((fdv / mc - 1) * 100, 1);
    }
    var score = 0, notes = [];
    if (gap !== null) { score += clamp(gap, 0, 100) / 100 * 45; notes.push({ key: "di.pGap", vars: { v: gap } }); }
    else notes.push({ key: "di.pNoFdv" });
    if (m.mintAuth === true) { score += 40; notes.push({ key: "di.pMint" }); }
    else if (m.mintAuth === false) notes.push({ key: "di.pMintOff" });
    if (m.freezeAuth === true) { score += 10; notes.push({ key: "di.pFreeze" }); }
    if (m.mintAuth === null && m.freezeAuth === null) notes.push({ key: "di.pNoAuth" });
    score = Math.round(clamp(score, 0, 100));
    return {
      ok: true, supply: supply, decimals: num(m.decimals), fdv: fdv, mc: mc,
      gap: gap, ratio: ratio, score: score,
      band: score >= 60 ? "high" : score >= 30 ? "mid" : "low",
      mintAuth: m.mintAuth === undefined ? null : m.mintAuth,
      freezeAuth: m.freezeAuth === undefined ? null : m.freezeAuth,
      notes: notes
    };
  }

  /* ---------------- slippage ---------------- */
  function slippage(m) {
    m = m || {};
    var liq = num(m.liquidity), amt = num(m.amount);
    var fee = num(m.feePct);
    if (fee === null) fee = 0.25;
    if (!(liq > 0)) return { ok: false, error: "sl.noLiq" };
    if (!(amt > 0)) return { ok: false, error: "sl.badAmount" };
    var side = liq / 2;
    var eff = amt * (1 - fee / 100);
    var impact = (eff / (side + eff)) * 100;
    var feeUsd = (amt * fee) / 100;
    var loss = (amt * impact) / 100;
    var max1 = (0.01 * side) / (0.99 * (1 - fee / 100));
    var splits = Math.max(1, Math.ceil(amt / Math.max(max1, 1)));
    var rec = Math.min(50, Math.ceil((impact * 1.5 + 0.5) * 10) / 10);
    return {
      ok: true, liquidity: liq, amount: amt, feePct: fee,
      impact: round(impact, 2), feeUsd: round(feeUsd, 2),
      lossUsd: round(loss, 2), totalCost: round(feeUsd + loss, 2),
      rec: rec, splits: splits, max1: round(max1, 0), side: round(side, 0),
      share: round((amt / liq) * 100, 2),
      band: impact < 1 ? "low" : impact < 5 ? "mid" : "high"
    };
  }

  /* ---------------- correlation / risk matrix ---------------- */
  function corr(rows) {
    var list = (rows || []).filter(function (r) { return r && r.ok !== false; });
    if (list.length < 2) return { ok: false, error: "cm.need2" };
    var caps = list.map(function (r) { return num(r.mc); });
    var total = caps.reduce(function (t, v) { return t + (v || 0); }, 0);
    var shares = caps.map(function (v, i) {
      return total > 0 ? (v || 0) / total : 1 / list.length;
    });
    var hhi = shares.reduce(function (t, s) { return t + s * s; }, 0);
    var n = list.length;
    var score = Math.round((1 - hhi) / (1 - 1 / n) * 100);
    var cells = [];
    for (var i = 0; i < n; i += 1) {
      for (var j = i + 1; j < n; j += 1) {
        var a = list[i].change || {}, b = list[j].change || {};
        var known = 0, agree = 0;
        ["h1", "h6", "h24"].forEach(function (k) {
          var x = num(a[k]), y = num(b[k]);
          if (x === null || y === null || x === 0 || y === 0) return;
          known += 1;
          if ((x > 0) === (y > 0)) agree += 1;
        });
        cells.push({ i: i, j: j, agree: agree, known: known });
      }
    }
    var up24 = list.filter(function (r) { return num(r.change && r.change.h24) > 0; }).length;
    return {
      ok: true, rows: list.map(function (r, i) { return { row: r, share: round(shares[i] * 100, 1) }; }),
      total: total, hhi: round(hhi, 4), score: clamp(score, 0, 100),
      band: score >= 70 ? "low" : score >= 40 ? "mid" : "high",
      top1: round(Math.max.apply(null, shares) * 100, 1),
      cells: cells, up24: up24, n: n
    };
  }

  /* ---------------- trade journal ---------------- */
  function pnlOf(e) {
    var entry = num(e && e.entry), exit = num(e && e.exit), size = num(e && e.size);
    if (!(entry > 0) || exit === null || !(size > 0)) return null;
    var pct = ((exit - entry) / entry) * 100;
    return { pct: pct, usd: (size * pct) / 100 };
  }

  function journalStats(entries) {
    var list = (entries || []).filter(function (e) {
      var p = pnlOf(e);
      return !!p;
    });
    var st = {
      n: list.length, wins: 0, losses: 0, flat: 0, winRate: null,
      sumWin: 0, sumLoss: 0, avgWin: null, avgLoss: null, ratio: null, pf: null,
      best: null, worst: null, deep: 0, maxDay: 0, days: 0
    };
    var byDay = {};
    list.forEach(function (e) {
      var p = pnlOf(e);
      if (p.usd > 0.0000001) { st.wins += 1; st.sumWin += p.usd; }
      else if (p.usd < -0.0000001) { st.losses += 1; st.sumLoss += Math.abs(p.usd); }
      else st.flat += 1;
      if (p.pct <= -30) st.deep += 1;
      st.best = st.best === null ? p.usd : Math.max(st.best, p.usd);
      st.worst = st.worst === null ? p.usd : Math.min(st.worst, p.usd);
      var at = num(e.at) || 0;
      if (at) {
        var d = new Date(at);
        var key = d.getUTCFullYear() + "-" + (d.getUTCMonth() + 1) + "-" + d.getUTCDate();
        byDay[key] = (byDay[key] || 0) + 1;
      }
    });
    st.days = Object.keys(byDay).length;
    st.maxDay = st.days ? Math.max.apply(null, Object.keys(byDay).map(function (k) { return byDay[k]; })) : 0;
    if (st.n) st.winRate = Math.round((st.wins / st.n) * 100);
    if (st.wins) st.avgWin = round(st.sumWin / st.wins, 2);
    if (st.losses) st.avgLoss = round(st.sumLoss / st.losses, 2);
    if (st.avgWin !== null && st.avgLoss) st.ratio = round(st.avgWin / st.avgLoss, 2);
    if (st.sumLoss > 0) st.pf = round(st.sumWin / st.sumLoss, 2);
    st.best = round(st.best, 2);
    st.worst = round(st.worst, 2);
    return st;
  }

  function review(st, list) {
    var out = [];
    if (!st || !st.n) return [{ key: "tj.rNone" }];
    if (st.n < 5) out.push({ key: "tj.rFew", vars: { n: st.n } });
    else {
      if (st.winRate !== null) out.push({ key: st.winRate >= 50 ? "tj.rGood" : "tj.rWeak", vars: { v: st.winRate } });
      if (st.ratio !== null) out.push({ key: st.ratio >= 1.5 ? "tj.rRatioGood" : "tj.rRatioLow", vars: { v: st.ratio } });
    }
    if (st.losses === 0 && st.wins > 0) out.push({ key: "tj.rNoLoss" });
    if (st.deep > 0) out.push({ key: "tj.rDeep", vars: { n: st.deep } });
    if (st.maxDay >= 10) out.push({ key: "tj.rOver", vars: { n: st.maxDay } });
    if (st.best !== null && st.worst !== null && Math.abs(st.worst) > Math.abs(st.best) && st.worst < 0) {
      out.push({ key: "tj.rTail", vars: { v: Math.abs(st.worst) } });
    }
    out.push({ key: "tj.rNote" });
    return out;
  }

  return {
    num: num, round: round, clamp: clamp,
    copyScore: copyScore, dilution: dilution, slippage: slippage, corr: corr,
    pnlOf: pnlOf, journalStats: journalStats, review: review
  };
})();
/* <<< live12-toolkit-core */

/* >>> live12-dom */
(function () {
  "use strict";

  var A = window.AutoCatAlerts, B = window.AutoCatBacktest, K = window.AutoCatToolkit;
  if (!A || !B || !K) return;

  function t(k, v) { return window.AutoCatI18n ? window.AutoCatI18n.t(k, v) : k; }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function num(v) { var n = Number(v); return isFinite(n) ? n : null; }
  function usd(n) {
    var v = num(n);
    if (v === null) return "—";
    var sign = v < 0 ? "−" : "";
    var a = Math.abs(v);
    if (a >= 1e9) return sign + "$" + (a / 1e9).toFixed(2) + "B";
    if (a >= 1e6) return sign + "$" + (a / 1e6).toFixed(2) + "M";
    if (a >= 1e3) return sign + "$" + (a / 1e3).toFixed(1) + "K";
    if (a >= 1) return sign + "$" + a.toFixed(2);
    if (a === 0) return "$0";
    return sign + "$" + a.toPrecision(3);
  }
  function priceFmt(n) {
    var v = num(n);
    if (v === null) return "—";
    if (v === 0) return "$0";
    var a = Math.abs(v);
    var sign = v < 0 ? "−" : "";
    if (a >= 1) return sign + "$" + a.toFixed(a >= 100 ? 2 : 3);
    if (a >= 0.0001) return sign + "$" + a.toFixed(8).replace(/0+$/, "").replace(/\.$/, "");
    return sign + "$" + a.toExponential(2);
  }
  function pctFmt(n, d) {
    var v = num(n);
    if (v === null) return "—";
    return (v > 0 ? "+" : "") + v.toFixed(d === undefined ? 1 : d) + "%";
  }
  function ago(ms) {
    if (!ms) return "—";
    var s = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (s < 60) return s + "s";
    if (s < 3600) return Math.round(s / 60) + "m";
    if (s < 86400) return Math.round(s / 3600) + "h";
    return Math.round(s / 86400) + "d";
  }
  function clock(ms) {
    var d = ms ? new Date(ms) : new Date();
    return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  function day(ms) {
    var d = new Date(ms);
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
  }
  function shortCa(ca) { var s = String(ca || ""); return s.length > 10 ? s.slice(0, 4) + "…" + s.slice(-4) : s; }
  function getJson(url, ms) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 12000);
    return fetch(url, { headers: { accept: "application/json" }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      })
      .finally(function () { clearTimeout(timer); });
  }

  var COINS = [
    ["AUTOCAT", "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump"],
    ["BONK", "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"],
    ["WIF", "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],
    ["POPCAT", "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr"],
    ["TRUMP", "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN"],
    ["FARTCOIN", "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump"],
    ["PNUT", "2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump"],
    ["JUP", "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN"],
    ["RAY", "4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R"],
    ["PENGU", "2zMMhcVQEXDtdE6vsFS7S7D5oUodfJHE8vd1gnBouauv"]
  ];
  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var RUG = "https://api.rugcheck.xyz/v1/tokens/";
  var GEO = "https://api.geckoterminal.com/api/v2/networks/solana";
  var LS_ALERTS = "autocat_alert_radar_v1";
  var LS_COPY = "autocat_copy_list_v1";
  var LS_JOURNAL = "autocat_trade_journal_v1";

  function load(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function store(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function symOf(ca) {
    for (var i = 0; i < COINS.length; i += 1) if (COINS[i][1] === ca) return COINS[i][0];
    return shortCa(ca);
  }
  function chipRow(box, onPick, selected) {
    if (!box) return;
    box.innerHTML = COINS.map(function (c) {
      return '<button type="button" class="l12-chip" data-ca="' + esc(c[1]) + '" data-sym="' + esc(c[0]) + '"' +
        (selected === c[1] ? ' aria-pressed="true"' : "") + '>' + esc(c[0]) + '</button>';
    }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-ca]") : null;
      if (!b) return;
      Array.prototype.forEach.call(box.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      onPick(b.getAttribute("data-ca"), b.getAttribute("data-sym"));
    });
  }

  /* =====================================================================
     🔔 ALERT RADAR
     ===================================================================== */
  var alState = A.parse(load(LS_ALERTS, null));
  var alList = $("alList"), alLog = $("alLog"), alMsg = $("alMsg"), alCount = $("alCount"), alTick = $("alTick");
  var alForm = $("alForm"), alCa = $("alCa"), alKind = $("alKind"), alValue = $("alValue"), alValueLabel = $("alValueLabel");

  function alSave() {
    var ok = store(LS_ALERTS, JSON.parse(A.serialize(alState)));
    if (!ok && alMsg) alMsg.textContent = t("al.noStore");
  }
  function kindUnit(kind) {
    if (kind === "above" || kind === "below") return "al.unitPrice";
    if (kind === "vol") return "al.unitPct";
    if (kind === "whale") return "al.unitUsd";
    return "al.unitPct";
  }
  var alAutoValue = "";
  function syncValueField() {
    var kind = alKind.value;
    if (alValueLabel) alValueLabel.textContent = t(kindUnit(kind));
    if (alValue) {
      var next = String(A.DEFAULT[kind]);
      if (!alValue.value || alValue.value === alAutoValue) alValue.value = next;
      alAutoValue = next;
      alValue.setAttribute("step", kind === "above" || kind === "below" ? "any" : "1");
    }
  }
  function condText(a) {
    var v = a.value;
    if (a.kind === "above") return t("al.listAbove", { v: priceFmt(v) });
    if (a.kind === "below") return t("al.listBelow", { v: priceFmt(v) });
    if (a.kind === "vol") return t("al.listVol", { v: v });
    if (a.kind === "whale") return t("al.listWhale", { v: usd(v) });
    return t("al.listDev", { v: v });
  }
  function nowText(a, now) {
    if (a.kind === "above" || a.kind === "below") return priceFmt(now);
    if (a.kind === "whale") return usd(now);
    return "+" + (num(now) === null ? "—" : now) + "%";
  }

  function paintAlerts() {
    if (!alList) return;
    if (!alState.alerts.length) {
      alList.innerHTML = '<div class="l12-empty">' + esc(t("al.empty")) + '</div>';
    } else {
      alList.innerHTML = alState.alerts.map(function (a) {
        var sub = a.fires
          ? t("al.fires", { n: a.fires, ago: ago(a.lastFired) })
          : t("al.never");
        if (a.why) sub += " · " + t(a.why, { p: a.base === undefined ? "" : a.base });
        return '<div class="l12-item' + (a.paused ? " is-off" : "") + '" data-id="' + esc(a.id) + '">' +
          '<div><b>' + esc(a.sym || symOf(a.ca)) + '</b><em>' + esc(condText(a)) + '</em><em>' + esc(sub) + '</em></div>' +
          '<div class="l12-item-btns">' +
            '<span class="l12-pill' + (a.paused ? " is-off" : "") + '">' + esc(a.paused ? t("x.paused") : t("x.armed")) + '</span>' +
            '<button type="button" class="l12-mini" data-act="toggle">' + esc(a.paused ? t("al.resume") : t("al.pause")) + '</button>' +
            '<button type="button" class="l12-mini is-danger" data-act="del" aria-label="' + esc(t("x.remove")) + '">×</button>' +
          '</div></div>';
      }).join("");
    }
    if (alCount) alCount.textContent = String(alState.alerts.length);
    paintLog();
  }

  function paintLog() {
    if (!alLog) return;
    if (!alState.log.length) {
      alLog.innerHTML = '<div class="l12-empty">' + esc(t("al.logEmpty")) + '</div>';
      return;
    }
    alLog.innerHTML = alState.log.slice(0, 12).map(function (e) {
      return '<div class="l12-log-row"><b>' + esc(e.sym) + ' · ' + esc(e.cond) + '</b>' +
        '<time datetime="' + new Date(e.at).toISOString() + '">' + esc(day(e.at) + " " + clock(e.at)) + '</time>' +
        '<span style="grid-column:1/-1">' + esc(e.now) + '</span></div>';
    }).join("");
  }

  function showToast(title, body) {
    var box = $("alToasts");
    if (!box) return;
    var el = document.createElement("div");
    el.className = "l12-toast";
    el.innerHTML = '<button type="button" aria-label="Close">×</button><b>' + esc(title) + '</b><span>' + esc(body) + '</span>';
    box.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("show"); });
    var kill = function () {
      el.classList.remove("show");
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 280);
    };
    var btn = el.querySelector("button");
    if (btn) btn.addEventListener("click", kill);
    setTimeout(kill, 9000);
    while (box.children.length > 4) box.removeChild(box.firstChild);
  }

  function notify(title, body) {
    try {
      if (!("Notification" in window) || Notification.permission !== "granted") return;
      new Notification(title, { body: body, tag: "autocat-live12", icon: "favicon-192.png" });
    } catch (e) { /* a blocked notification never breaks a firing alert */ }
  }

  function fire(a, now) {
    var entry = {
      at: Date.now(),
      sym: a.sym || symOf(a.ca),
      cond: condText(a),
      now: nowText(a, now)
    };
    a.lastFired = entry.at;
    a.fires = (a.fires || 0) + 1;
    A.pushLog(alState, entry, A.LOG_CAP);
    showToast(t("al.toastTitle", { sym: entry.sym }), entry.cond + " · " + entry.now);
    notify(t("al.toastTitle", { sym: entry.sym }), entry.cond + " · " + entry.now);
    return entry;
  }

  function groupSnapshots(dex) {
    var out = {};
    ((dex && dex.pairs) || []).forEach(function (p) {
      if (!p || p.chainId !== "solana") return;
      var ca = String(p.baseToken && p.baseToken.address || "");
      if (!ca) return;
      var cur = out[ca];
      var liq = num(p.liquidity && p.liquidity.usd) || 0;
      if (!cur || liq > (num(cur.liq) || 0)) {
        out[ca] = A.snap({ pairs: [p] });
      }
    });
    return out;
  }

  var alBusy = false;
  async function alTickOnce() {
    if (alBusy) return;
    var live = alState.alerts.filter(function (a) { return !a.paused; });
    if (!live.length) { if (alTick) alTick.textContent = "—"; return; }
    alBusy = true;
    var now = Date.now();
    try {
      var cas = [];
      live.forEach(function (a) { if (cas.indexOf(a.ca) < 0) cas.push(a.ca); });
      var dex = null;
      try { dex = await getJson(DEX + cas.map(encodeURIComponent).join(","), 12000); } catch (e) { dex = null; }
      var snaps = groupSnapshots(dex);

      /* the creator's bag, at most every five minutes per coin */
      var devDue = [];
      live.forEach(function (a) {
        if (a.kind !== "devexit") return;
        if (now - (a.devAt || 0) < 5 * 60 * 1000) return;
        if (devDue.indexOf(a.ca) < 0) devDue.push(a.ca);
      });
      var devs = {};
      for (var i = 0; i < devDue.length && i < 3; i += 1) {
        try {
          var rep = await getJson(RUG + encodeURIComponent(devDue[i]) + "/report", 10000);
          var d = A.devShare(rep);
          if (d !== null) devs[devDue[i]] = d;
        } catch (e) { /* a throttled report leaves the field unknown */ }
      }

      var fired = 0;
      live.forEach(function (a) {
        var s = snaps[a.ca] || {};
        if (devs[a.ca] !== undefined) { a.lastDev = devs[a.ca]; a.devAt = now; }
        if (a.kind === "devexit" && a.base === null && a.lastDev !== undefined && a.lastDev !== null && a.lastDev > 0) {
          a.base = a.lastDev;
        }
        var ctx = {
          price: s.price, vol: s.vol, txns: s.txns,
          devPct: a.lastDev === undefined ? null : a.lastDev,
          devBase: a.base
        };
        var r = A.evaluate(a, ctx);
        a.why = r && r.why ? r.why : null;
        if (r && r.met && A.canFire(a, now)) { fire(a, r.now); fired += 1; }
      });
      alState.alerts.forEach(function (a) { if (devs[a.ca] !== undefined) a.devAt = now; });
      if (alTick) alTick.textContent = t("al.tick", { t: clock() });
      alSave();
      paintAlerts();
    } finally {
      alBusy = false;
    }
  }

  if (alForm) {
    alKind.addEventListener("change", syncValueField);
    chipRow($("alPresets"), function (ca, sym) { alCa.value = ca; alCa.setAttribute("data-sym", sym); }, null);
    alCa.addEventListener("input", function () { alCa.removeAttribute("data-sym"); });
    alForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var ca = String(alCa.value || "").trim();
      if (!A.isCa(ca)) { if (alMsg) { alMsg.textContent = t("x.badCa"); alMsg.className = "scan-msg err"; } return; }
      var kind = alKind.value;
      var value = num(alValue.value);
      if (value === null || value <= 0) { if (alMsg) { alMsg.textContent = t("al.badVal"); alMsg.className = "scan-msg err"; } return; }
      if ((kind === "above" || kind === "below") && value <= 0) { if (alMsg) alMsg.textContent = t("al.badVal"); return; }
      var dup = alState.alerts.some(function (a) { return a.ca === ca && a.kind === kind && a.value === value; });
      if (dup) { if (alMsg) { alMsg.textContent = t("al.dup"); alMsg.className = "scan-msg err"; } return; }
      if (alState.alerts.length >= A.MAX_ALERTS) { if (alMsg) { alMsg.textContent = t("al.full"); alMsg.className = "scan-msg err"; } return; }
      var a = A.makeAlert(ca, alCa.getAttribute("data-sym") || symOf(ca), kind, value, null);
      alState.alerts.push(a);
      alSave();
      paintAlerts();
      if (alMsg) { alMsg.textContent = t("al.added", { sym: a.sym }); alMsg.className = "scan-msg"; }
      alCa.value = "";
      alTickOnce();
    });

    alList.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-act]") : null;
      if (!b) return;
      var row = b.closest("[data-id]");
      if (!row) return;
      var id = row.getAttribute("data-id");
      if (b.getAttribute("data-act") === "del") {
        alState.alerts = alState.alerts.filter(function (x) { return x.id !== id; });
        if (alMsg) alMsg.textContent = t("al.removed");
      } else {
        alState.alerts.forEach(function (x) { if (x.id === id) x.paused = !x.paused; });
      }
      alSave();
      paintAlerts();
    });

    var notifyBtn = $("alNotify");
    if (notifyBtn) {
      notifyBtn.addEventListener("click", async function () {
        if (!("Notification" in window)) { if (alMsg) alMsg.textContent = t("al.notifNo"); return; }
        try {
          var p = await Notification.requestPermission();
          if (alMsg) alMsg.textContent = p === "granted" ? t("al.notifOn") : t("al.notifDenied");
        } catch (e) { if (alMsg) alMsg.textContent = t("al.notifDenied"); }
      });
    }
    var testBtn = $("alTest");
    if (testBtn) testBtn.addEventListener("click", function () {
      showToast(t("al.testTitle"), t("al.testBody"));
      notify(t("al.testTitle"), t("al.testBody"));
    });
    var clearBtn = $("alClear");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      alState.log = [];
      alSave();
      paintLog();
      if (alMsg) alMsg.textContent = t("al.logCleared");
    });

    syncValueField();
    paintAlerts();
    setTimeout(alTickOnce, 2500);
    setInterval(alTickOnce, 30000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) setTimeout(alTickOnce, 800);
    });
  }

  /* =====================================================================
     🧪 BACKTESTER
     ===================================================================== */
  var btForm = $("btForm"), btCa = $("btCa"), btOut = $("btOut"), btMsg = $("btMsg");
  var btMode = "one", btLast = null;

  function bestPool(json) {
    var list = (json && json.data) || [];
    var best = null, score = -1;
    list.forEach(function (d) {
      var a = d.attributes || {};
      var s = (num(a.reserve_in_usd) || 0) + (num(a.volume_usd && a.volume_usd.h24) || 0) / 100;
      if (s > score) { score = s; best = a; }
    });
    return best;
  }

  function btTile(label, value, sub, cls) {
    return '<div class="bt-tile' + (cls ? " " + cls : "") + '"><span>' + esc(label) + '</span><b>' + esc(value) + '</b>' +
      (sub ? '<em>' + esc(sub) + '</em>' : "") + '</div>';
  }

  function drawCurve(res) {
    var cv = $("btChart");
    if (!cv) return;
    var cssW = cv.clientWidth || 600, cssH = 220;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(cssW * dpr);
    cv.height = Math.round(cssH * dpr);
    var g = cv.getContext("2d");
    if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cssW, cssH);
    var pts = res.curve || [];
    if (pts.length < 2) return;
    var pad = { l: 8, r: 8, t: 12, b: 22 };
    var min = Infinity, max = -Infinity;
    pts.forEach(function (p) { if (p.eq < min) min = p.eq; if (p.eq > max) max = p.eq; });
    min = Math.min(min, res.invest); max = Math.max(max, res.invest);
    if (max === min) { max += 1; min -= 1; }
    var w = cssW - pad.l - pad.r, h = cssH - pad.t - pad.b;
    function x(i) { return pad.l + (i / (pts.length - 1)) * w; }
    function y(v) { return pad.t + (1 - (v - min) / (max - min)) * h; }

    g.strokeStyle = "rgba(255,255,255,.08)";
    g.lineWidth = 1;
    for (var r = 0; r <= 4; r += 1) {
      var yy = pad.t + (r / 4) * h;
      g.beginPath(); g.moveTo(pad.l, yy); g.lineTo(pad.l + w, yy); g.stroke();
    }
    /* the break-even line */
    g.strokeStyle = "rgba(167,159,196,.55)";
    g.setLineDash([4, 4]);
    g.beginPath(); g.moveTo(pad.l, y(res.invest)); g.lineTo(pad.l + w, y(res.invest)); g.stroke();
    g.setLineDash([]);

    var win = (res.pnlPct || 0) >= 0;
    var line = win ? "#14F195" : "#ff7a7a";
    var fill = g.createLinearGradient(0, pad.t, 0, pad.t + h);
    fill.addColorStop(0, win ? "rgba(20,241,149,.28)" : "rgba(255,122,122,.26)");
    fill.addColorStop(1, "rgba(6,4,15,0)");

    g.beginPath();
    pts.forEach(function (p, i) { if (i === 0) g.moveTo(x(i), y(p.eq)); else g.lineTo(x(i), y(p.eq)); });
    g.lineTo(x(pts.length - 1), pad.t + h);
    g.lineTo(x(0), pad.t + h);
    g.closePath();
    g.fillStyle = fill;
    g.fill();

    g.beginPath();
    pts.forEach(function (p, i) { if (i === 0) g.moveTo(x(i), y(p.eq)); else g.lineTo(x(i), y(p.eq)); });
    g.strokeStyle = line;
    g.lineWidth = 2;
    g.lineJoin = "round";
    g.stroke();

    var ei = Math.min(pts.length - 1, Math.max(0, (res.exit && res.exit.idx !== undefined ? res.exit.idx + 1 : pts.length - 1)));
    g.beginPath();
    g.arc(x(ei), y(pts[ei].eq), 3.5, 0, Math.PI * 2);
    g.fillStyle = line;
    g.fill();

    g.fillStyle = "rgba(167,159,196,.85)";
    g.font = "10px ui-monospace, monospace";
    g.fillText(day(pts[0].t), pad.l, cssH - 6);
    var lastLabel = day(pts[pts.length - 1].t);
    g.fillText(lastLabel, pad.l + w - g.measureText(lastLabel).width, cssH - 6);
  }

  function renderBacktest(res, meta) {
    if (!btOut) return;
    if (!res.ok) {
      btOut.innerHTML = '<div class="l12-empty">' + esc(t(res.error, { n: res.candles })) + '</div>';
      return;
    }
    var why = res.exit.why;
    var resKey = why === "tp" ? "bt.tp" : why === "sl" ? "bt.sl" : "bt.open";
    var cls = why === "tp" ? "is-win" : why === "sl" ? "is-loss" : "";
    var holdTx = res.holdSec < 3600 ? Math.round(res.holdSec / 60) + "m"
      : res.holdSec < 86400 ? (res.holdSec / 3600).toFixed(1) + "h" : (res.holdSec / 86400).toFixed(1) + "d";
    var tiles =
      btTile(t("bt.result"), t(resKey), (why === "open" ? t("bt.mark") : priceFmt(res.exit.price)), cls) +
      btTile(t("bt.pnl"), pctFmt(res.pnlPct, 2), (res.pnlUsd >= 0 ? "+" : "") + usd(res.pnlUsd).replace("$", "$"), cls) +
      btTile(t("bt.final"), usd(res.finalUsd), t("bt.holdSec", { v: holdTx })) +
      btTile(t("bt.mdd"), "-" + res.mddPct + "%", t("bt.peak") + " " + pctFmt(res.peakPct, 1)) +
      btTile(t("bt.hold"), pctFmt(res.buyHoldPct, 1), t("bt.buyHoldNote")) +
      btTile(t("bt.avg"), priceFmt(res.avgEntry), t("bt.entries", { n: res.tranches }));

    var notes = (res.notes || []).map(function (n) {
      return '<li>' + esc(t(n.key, n.vars || {})) + '</li>';
    }).join("");

    btOut.innerHTML =
      '<div class="bt-tiles">' + tiles + '</div>' +
      '<div class="bt-chart-wrap"><canvas id="btChart" role="img" aria-label="Equity curve of the backtest"></canvas>' +
      '<div class="bt-legend"><span><i style="background:#14F195"></i>' + esc(t("bt.equity")) + '</span>' +
      '<span><i style="background:rgba(167,159,196,.7)"></i>' + esc(t("bt.breakEven")) + '</span></div></div>' +
      (notes ? '<ul class="bt-notes">' + notes + '</ul>' : "") +
      '<div class="bt-span">' + esc(t("bt.window", { from: day(res.from), to: day(res.to), n: res.candles, tf: res.tf })) + '</div>';
    drawCurve(res);
    if (btMsg) btMsg.textContent = t("bt.done", { sym: meta && meta.sym ? meta.sym : "" });
  }

  if (btForm) {
    chipRow($("btPresets"), function (ca, sym) { btCa.value = ca; btCa.setAttribute("data-sym", sym); }, null);
    btCa.addEventListener("input", function () { btCa.removeAttribute("data-sym"); });
    var modeBox = $("btMode");
    if (modeBox) modeBox.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-bt-mode]") : null;
      if (!b) return;
      btMode = b.getAttribute("data-bt-mode");
      Array.prototype.forEach.call(modeBox.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    });
    btForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      var ca = String(btCa.value || "").trim();
      if (!A.isCa(ca)) { if (btMsg) { btMsg.textContent = t("x.badCa"); btMsg.className = "scan-msg err"; } return; }
      var invest = num($("btAmount").value), tp = num($("btTp").value), sl = num($("btSl").value);
      if (invest === null || invest < 100 || invest > 10000) { if (btMsg) { btMsg.textContent = t("bt.badAmount"); btMsg.className = "scan-msg err"; } return; }
      if (tp === null || tp < 1 || sl === null || sl < 1 || sl >= 100) { if (btMsg) { btMsg.textContent = t("bt.badTp"); btMsg.className = "scan-msg err"; } return; }
      var tfKey = $("btTf").value, tf = B.tfOf(tfKey);
      if (btMsg) { btMsg.textContent = t("x.loading"); btMsg.className = "scan-msg"; }
      if (btOut) btOut.innerHTML = "";
      try {
        var pools = await getJson(GEO + "/tokens/" + encodeURIComponent(ca) + "/pools?page=1", 12000);
        var pool = bestPool(pools);
        if (!pool || !pool.address) { if (btMsg) { btMsg.textContent = t("bt.noPool"); btMsg.className = "scan-msg err"; } return; }
        var o = await getJson(GEO + "/pools/" + encodeURIComponent(pool.address) + "/ohlcv/" + tf.tf +
          "?aggregate=" + tf.agg + "&limit=1000&currency=usd", 16000);
        var list = (o && o.data && o.data.attributes && o.data.attributes.ohlcv_list) || [];
        if (!list.length) { if (btMsg) { btMsg.textContent = t("bt.noData"); btMsg.className = "scan-msg err"; } return; }
        var res = B.simulate(list, { invest: invest, tpPct: tp, slPct: sl, dca: btMode === "dca", tf: tfKey });
        if (btMsg) btMsg.className = "scan-msg" + (res.ok ? "" : " err");
        if (!res.ok && btMsg) btMsg.textContent = t(res.error, { n: res.candles });
        btLast = res;
        renderBacktest(res, { sym: pool.name || symOf(ca) });
      } catch (err) {
        if (btMsg) { btMsg.textContent = t("bt.apiFail"); btMsg.className = "scan-msg err"; }
      }
    });
    var retry = $("btRetry");
    if (retry) retry.addEventListener("click", function () { btForm.requestSubmit(); });
  }

  /* =====================================================================
     🕵️ COPY-TRADER FINDER
     ===================================================================== */
  var ctForm = $("ctForm"), ctInput = $("ctInput"), ctOut = $("ctOut"), ctMsg = $("ctMsg"), ctSaved = $("ctSaved"), ctCount = $("ctCount");
  var copyList = load(LS_COPY, []);
  if (!Array.isArray(copyList)) copyList = [];
  var ctLast = null;

  function paintCopy() {
    if (!ctSaved) return;
    if (ctCount) ctCount.textContent = String(copyList.length);
    if (!copyList.length) {
      ctSaved.innerHTML = '<div class="l12-empty">' + esc(t("ct.savedEmpty")) + '</div>';
      return;
    }
    ctSaved.innerHTML = copyList.map(function (w, i) {
      return '<span class="l12-chip" title="' + esc(w.addr) + '">' + esc(w.label || shortCa(w.addr)) +
        (w.score === null || w.score === undefined ? "" : ' <b style="font-family:var(--mono)">' + w.score + '</b>') +
        ' <button type="button" data-del="' + i + '" aria-label="' + esc(t("x.remove")) + '">×</button></span>';
    }).join("");
  }

  async function readWallet(addr) {
    if (!A.isCa(addr)) { if (ctMsg) { ctMsg.textContent = t("x.badCa"); ctMsg.className = "scan-msg err"; } return; }
    if (!window.AutoCatChain || !window.AutoCatWalletXray || !window.AutoCatSmartMoney) {
      if (ctMsg) { ctMsg.textContent = t("ct.noRpc"); ctMsg.className = "scan-msg err"; }
      return;
    }
    if (ctMsg) { ctMsg.textContent = t("x.loading"); ctMsg.className = "scan-msg"; }
    ctLast = null;
    try {
      var rows = await window.AutoCatChain.call("getSignaturesForAddress", [addr, { limit: 24 }], 10000);
      var picks = (rows || []).filter(function (s) { return s && !s.err; }).slice(0, 12);
      if (!picks.length) { if (ctMsg) { ctMsg.textContent = t("ct.noTx"); ctMsg.className = "scan-msg err"; } return; }
      var tape = [];
      for (var i = 0; i < picks.length; i += 4) {
        var batch = picks.slice(i, i + 4);
        var txs = await Promise.all(batch.map(function (s) {
          return window.AutoCatChain.call("getTransaction",
            [s.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 2, commitment: "confirmed" }], 9000)
            .catch(function () { return null; });
        }));
        txs.forEach(function (tx, j) {
          if (!tx) return;
          try { tape.push(window.AutoCatSmartMoney.record(batch[j].signature, batch[j].blockTime, tx, addr)); } catch (e) { /* one bad tx */ }
        });
      }
      var model = window.AutoCatWalletXray.read(addr, tape);
      var sc = K.copyScore(model);
      ctLast = { addr: addr, model: model, score: sc };
      renderCopy();
      if (ctMsg) { ctMsg.textContent = t("ct.read", { n: tape.length }); ctMsg.className = "scan-msg"; }
    } catch (e) {
      if (ctMsg) { ctMsg.textContent = t("ct.rpcFail"); ctMsg.className = "scan-msg err"; }
    }
  }

  var GRADE = { a: "ct.gA", b: "ct.gB", c: "ct.gC", d: "ct.gD", na: "ct.gNA" };

  function renderCopy() {
    if (!ctOut || !ctLast) return;
    var s = ctLast.score, m = ctLast.model;
    var grade = t(GRADE[s.grade] || "ct.gNA");
    var notes = (m.notes || []).map(function (n) { return '<li>' + esc(t(n.key, n.vars || {})) + '</li>'; }).join("");
    ctOut.innerHTML =
      '<div class="l12-score"><b>' + (s.score === null ? "—" : s.score) + '</b>' +
        '<div><span>' + esc(t("ct.score")) + '</span><em>' + esc(grade) + '</em></div></div>' +
      '<div class="l12-bar"><i style="width:' + (s.score === null ? 0 : s.score) + '%"></i></div>' +
      '<div class="l12-kv">' +
        '<div><span>' + esc(t("ct.trades")) + '</span><b>' + s.trades + '</b></div>' +
        '<div><span>' + esc(t("ct.closed")) + '</span><b>' + s.closed + '</b></div>' +
        '<div><span>' + esc(t("ct.winRate")) + '</span><b>' + (s.winRate === null ? "—" : s.winRate + "%") + '</b></div>' +
        '<div><span>' + esc(t("ct.tokens")) + '</span><b>' + s.tokens + '</b></div>' +
        '<div><span>' + esc(t("ct.hold")) + '</span><b>' + (s.hold === null ? "—" : window.AutoCatWalletXray.durationText(s.hold)) + '</b></div>' +
        '<div><span>' + esc(t("ct.net")) + '</span><b>' + (s.net === null ? "—" : (s.net > 0 ? "+" : "") + s.net + " SOL") + '</b></div>' +
      '</div>' +
      (notes ? '<ul class="l12-review">' + notes + '</ul>' : "") +
      '<div class="l12-row" style="margin-top:10px"><button class="l12-mini" id="ctSave" type="button">' + esc(t("ct.save")) + '</button></div>';
    var save = $("ctSave");
    if (save) save.addEventListener("click", function () {
      var exists = copyList.some(function (w) { return w.addr === ctLast.addr; });
      if (!exists && copyList.length < 12) {
        copyList.push({ addr: ctLast.addr, label: shortCa(ctLast.addr), score: ctLast.score.score, at: Date.now() });
        store(LS_COPY, copyList);
        paintCopy();
        save.textContent = t("ct.saved");
        save.disabled = true;
      } else if (exists) {
        save.textContent = t("ct.already");
      }
    });
  }

  if (ctForm) {
    var presets = [
      ["AUTOCAT dev", "CGzyccQcezsotff3ULYkkpPhcsTzkJhnhoqx5REdpasp"],
      ["Smart money", "DTNy7NVjAjrQYiKHzUT5AsFWEeKTrKuNhwHBsNsKFxRe"]
    ];
    var box = $("ctPresets");
    if (box) {
      box.innerHTML = presets.map(function (p) { return '<button type="button" class="l12-chip" data-w="' + esc(p[1]) + '">' + esc(p[0]) + '</button>'; }).join("");
      box.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest("[data-w]") : null;
        if (!b) return;
        ctInput.value = b.getAttribute("data-w");
        readWallet(ctInput.value);
      });
    }
    ctForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readWallet(String(ctInput.value || "").trim());
    });
    if (ctSaved) ctSaved.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-del]") : null;
      if (!b) return;
      copyList.splice(Number(b.getAttribute("data-del")), 1);
      store(LS_COPY, copyList);
      paintCopy();
    });
    paintCopy();
  }

  /* =====================================================================
     🔓 DILUTION
     ===================================================================== */
  var diForm = $("diForm"), diInput = $("diInput"), diOut = $("diOut"), diMsg = $("diMsg");

  function supplyText(n, dec) {
    var v = num(n);
    if (v === null) return "—";
    if (v >= 1e12) return (v / 1e12).toFixed(2) + "T";
    if (v >= 1e9) return (v / 1e9).toFixed(2) + "B";
    if (v >= 1e6) return (v / 1e6).toFixed(2) + "M";
    if (v >= 1e3) return (v / 1e3).toFixed(1) + "K";
    return String(Math.round(v));
  }

  async function readDilution(ca) {
    if (!A.isCa(ca)) { if (diMsg) { diMsg.textContent = t("x.badCa"); diMsg.className = "scan-msg err"; } return; }
    if (diMsg) { diMsg.textContent = t("x.loading"); diMsg.className = "scan-msg"; }
    if (diOut) diOut.innerHTML = "";
    var raw = null, dex = null;
    try {
      if (window.AutoCatChain) {
        var acc = await window.AutoCatChain.call("getAccountInfo", [ca, { encoding: "jsonParsed" }], 9000);
        var info = acc && acc.value && acc.value.data && acc.value.data.parsed && acc.value.data.parsed.info;
        if (info && info.supply) {
          var dec = num(info.decimals);
          raw = {
            supply: num(info.supply) / Math.pow(10, dec === null ? 0 : dec),
            decimals: dec,
            mintAuth: info.mintAuthority ? true : false,
            freezeAuth: info.freezeAuthority ? true : false
          };
        }
      }
    } catch (e) { /* the mint read failed; DexScreener can still answer */ }
    try { dex = await getJson(DEX + encodeURIComponent(ca), 10000); } catch (e) { dex = null; }
    var s = A.snap(dex);
    if (!raw && !s) { if (diMsg) { diMsg.textContent = t("di.noRead"); diMsg.className = "scan-msg err"; } return; }
    var model = K.dilution({
      supply: raw ? raw.supply : null,
      decimals: raw ? raw.decimals : null,
      fdv: s ? s.fdv : null,
      mc: s ? s.mc : null,
      mintAuth: raw ? raw.mintAuth : null,
      freezeAuth: raw ? raw.freezeAuth : null
    });
    renderDilution(model, s, raw);
    if (diMsg) { diMsg.textContent = t("di.done", { sym: s ? s.sym : shortCa(ca) }); diMsg.className = "scan-msg"; }
  }

  function renderDilution(m, s, raw) {
    if (!diOut) return;
    var bandKey = m.band === "high" ? "di.bandHigh" : m.band === "mid" ? "di.bandMid" : "di.bandLow";
    var auth = function (v) { return v === null || v === undefined ? t("x.unknown") : (v ? t("di.live") : t("di.off")); };
    var notes = (m.notes || []).map(function (n) { return '<li>' + esc(t(n.key, n.vars || {})) + '</li>'; }).join("");
    diOut.innerHTML =
      '<div class="l12-score"><b>' + m.score + '</b><div><span>' + esc(t("di.score")) + '</span><em>' + esc(t(bandKey)) + '</em></div></div>' +
      '<div class="l12-bar"><i style="width:' + m.score + '%"></i></div>' +
      '<div class="l12-kv">' +
        '<div><span>' + esc(t("di.supply")) + '</span><b>' + supplyText(m.supply, m.decimals) + '</b></div>' +
        '<div><span>' + esc(t("di.fdv")) + '</span><b>' + usd(m.fdv) + '</b></div>' +
        '<div><span>' + esc(t("di.mc")) + '</span><b>' + usd(m.mc) + '</b></div>' +
        '<div><span>' + esc(t("di.gap")) + '</span><b>' + (m.gap === null ? "—" : pctFmt(m.gap, 1)) + '</b></div>' +
        '<div><span>' + esc(t("di.mint")) + '</span><b>' + esc(auth(m.mintAuth)) + '</b></div>' +
        '<div><span>' + esc(t("di.freeze")) + '</span><b>' + esc(auth(m.freezeAuth)) + '</b></div>' +
      '</div>' + (notes ? '<ul class="l12-review">' + notes + '</ul>' : "");
  }

  if (diForm) diForm.addEventListener("submit", function (e) {
    e.preventDefault();
    readDilution(String(diInput.value || "").trim());
  });

  /* =====================================================================
     💧 SLIPPAGE
     ===================================================================== */
  var slForm = $("slForm"), slInput = $("slInput"), slAmount = $("slAmount"), slOut = $("slOut"), slMsg = $("slMsg");

  async function readSlippage(ca, amount) {
    if (!A.isCa(ca)) { if (slMsg) { slMsg.textContent = t("x.badCa"); slMsg.className = "scan-msg err"; } return; }
    var amt = num(amount);
    if (amt === null || amt < 1) { if (slMsg) { slMsg.textContent = t("sl.badAmount"); slMsg.className = "scan-msg err"; } return; }
    if (slMsg) { slMsg.textContent = t("x.loading"); slMsg.className = "scan-msg"; }
    if (slOut) slOut.innerHTML = "";
    var dex = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 10000); } catch (e) { dex = null; }
    var s = A.snap(dex);
    if (!s || !(s.liq > 0)) { if (slMsg) { slMsg.textContent = t("sl.noLiq"); slMsg.className = "scan-msg err"; } return; }
    var m = K.slippage({ liquidity: s.liq, amount: amt, feePct: 0.25 });
    renderSlippage(m, s);
    if (slMsg) { slMsg.textContent = t("sl.done", { sym: s.sym }); slMsg.className = "scan-msg"; }
  }

  function renderSlippage(m, s) {
    if (!slOut) return;
    var bandKey = m.band === "high" ? "sl.bandHigh" : m.band === "mid" ? "sl.bandMid" : "sl.bandLow";
    var warn = "";
    if (m.share > 5) warn += '<li>' + esc(t("sl.warnShare", { v: m.share })) + '</li>';
    if (m.impact >= 10) warn += '<li>' + esc(t("sl.warnDeep")) + '</li>';
    slOut.innerHTML =
      '<div class="l12-score"><b>' + m.impact.toFixed(2) + '%</b><div><span>' + esc(t("sl.impact")) + '</span><em>' + esc(t(bandKey)) + '</em></div></div>' +
      '<div class="l12-bar"><i style="width:' + Math.min(100, m.impact * 4) + '%"></i></div>' +
      '<div class="l12-kv">' +
        '<div><span>' + esc(t("sl.rec")) + '</span><b>' + m.rec + '%</b></div>' +
        '<div><span>' + esc(t("sl.splits")) + '</span><b>' + m.splits + '</b></div>' +
        '<div><span>' + esc(t("sl.max1")) + '</span><b>' + usd(m.max1) + '</b></div>' +
        '<div><span>' + esc(t("sl.fee")) + '</span><b>' + usd(m.feeUsd) + '</b></div>' +
        '<div><span>' + esc(t("sl.cost")) + '</span><b>' + usd(m.totalCost) + '</b></div>' +
        '<div><span>' + esc(t("sl.liq")) + '</span><b>' + usd(m.liquidity) + '</b></div>' +
      '</div>' +
      '<ul class="l12-review"><li>' + esc(t("sl.noteModel")) + '</li>' + warn + '</ul>';
  }

  if (slForm) slForm.addEventListener("submit", function (e) {
    e.preventDefault();
    readSlippage(String(slInput.value || "").trim(), slAmount.value);
  });

  /* =====================================================================
     📊 CORRELATION MATRIX
     ===================================================================== */
  var cmForm = $("cmForm"), cmInput = $("cmInput"), cmOut = $("cmOut"), cmMsg = $("cmMsg"), cmChips = $("cmChips");
  var cmList = [];

  function paintCmChips() {
    if (!cmChips) return;
    if (!cmList.length) { cmChips.innerHTML = ""; return; }
    cmChips.innerHTML = cmList.map(function (c, i) {
      return '<span class="l12-chip" aria-pressed="true" title="' + esc(c) + '">' + esc(symOf(c)) +
        ' <button type="button" data-cm-del="' + i + '" aria-label="' + esc(t("x.remove")) + '">×</button></span>';
    }).join("");
  }

  async function runMatrix() {
    if (cmList.length < 2) { if (cmMsg) { cmMsg.textContent = t("cm.need2"); cmMsg.className = "scan-msg err"; } return; }
    if (cmMsg) { cmMsg.textContent = t("x.loading"); cmMsg.className = "scan-msg"; }
    if (cmOut) cmOut.innerHTML = "";
    var dex = null;
    try { dex = await getJson(DEX + cmList.map(encodeURIComponent).join(","), 12000); } catch (e) { dex = null; }
    var snaps = groupSnapshots(dex);
    var rows = cmList.map(function (ca) {
      var s = snaps[ca];
      if (!s) return { ca: ca, ok: false };
      return {
        ca: ca, ok: true, sym: s.sym || symOf(ca), mc: s.mc, liq: s.liq,
        vol: s.vol, change: s.change,
        ratio: s.liq > 0 && s.vol.h24 !== null ? (s.vol.h24 / s.liq) * 100 : null
      };
    });
    var live = rows.filter(function (r) { return r.ok; });
    if (live.length < 2) { if (cmMsg) { cmMsg.textContent = t("cm.noData"); cmMsg.className = "scan-msg err"; } return; }
    var m = K.corr(live);
    renderMatrix(m, live);
    if (cmMsg) { cmMsg.textContent = t("cm.done", { n: live.length }); cmMsg.className = "scan-msg"; }
  }

  function renderMatrix(m, live) {
    if (!cmOut) return;
    var bandKey = m.band === "low" ? "cm.bandLow" : m.band === "mid" ? "cm.bandMid" : "cm.bandHigh";
    var head = '<tr><th>' + esc(t("cm.coin")) + '</th><th>1h</th><th>6h</th><th>24h</th><th>' + esc(t("cm.volLiq")) + '</th><th>' + esc(t("cm.mc")) + '</th><th>' + esc(t("cm.share")) + '</th></tr>';
    var body = m.rows.map(function (x) {
      var r = x.row;
      var cell = function (v) {
        var n = num(v);
        return '<td class="' + (n === null ? "" : n > 0 ? "up" : n < 0 ? "down" : "") + '">' + (n === null ? "—" : pctFmt(n, 1)) + '</td>';
      };
      return '<tr><td>' + esc(r.sym) + '</td>' + cell(r.change && r.change.h1) + cell(r.change && r.change.h6) +
        cell(r.change && r.change.h24) + '<td>' + (r.ratio === null ? "—" : r.ratio.toFixed(1) + "%") + '</td>' +
        '<td>' + usd(r.mc) + '</td><td>' + x.share + '%</td></tr>';
    }).join("");

    var labels = m.rows.map(function (x) { return x.row.sym; });
    var grid = '<div class="cm-grid" style="grid-template-columns:repeat(' + (labels.length + 1) + ',minmax(0,1fr))">' +
      '<div class="cm-head"></div>' + labels.map(function (l) { return '<div class="cm-head">' + esc(l) + '</div>'; }).join("");
    for (var i = 0; i < labels.length; i += 1) {
      grid += '<div class="cm-head">' + esc(labels[i]) + '</div>';
      for (var j = 0; j < labels.length; j += 1) {
        if (j === i) { grid += '<div class="cm-cell">·</div>'; continue; }
        var c = null;
        for (var k = 0; k < m.cells.length; k += 1) {
          if ((m.cells[k].i === i && m.cells[k].j === j) || (m.cells[k].i === j && m.cells[k].j === i)) { c = m.cells[k]; break; }
        }
        if (!c || !c.known) { grid += '<div class="cm-cell">—</div>'; continue; }
        grid += '<div class="cm-cell ' + (c.agree === 3 ? "h3" : c.agree === 0 ? "h0" : "") + '" title="' +
          esc(t("cm.agreeTip", { a: c.agree, n: c.known })) + '">' + c.agree + "/" + c.known + '</div>';
      }
    }
    grid += "</div>";

    cmOut.innerHTML =
      '<div class="l12-score"><b>' + m.score + '</b><div><span>' + esc(t("cm.score")) + '</span><em>' + esc(t(bandKey)) + '</em></div></div>' +
      '<div class="l12-bar"><i style="width:' + m.score + '%"></i></div>' +
      '<div class="l12-kv">' +
        '<div><span>' + esc(t("cm.top1")) + '</span><b>' + m.top1 + '%</b></div>' +
        '<div><span>' + esc(t("cm.hhi")) + '</span><b>' + Math.round(m.hhi * 10000) + '</b></div>' +
        '<div><span>' + esc(t("cm.up24")) + '</span><b>' + m.up24 + "/" + m.n + '</b></div>' +
      '</div>' +
      '<div class="l12-scroll"><table class="l12-table">' + head + body + '</table></div>' +
      grid +
      '<ul class="l12-review"><li>' + esc(t("cm.noteScore")) + '</li><li>' + esc(t("cm.noteAgree")) + '</li></ul>';
  }

  if (cmForm) {
    var addCm = function () {
      var ca = String(cmInput.value || "").trim();
      if (!A.isCa(ca)) { if (cmMsg) { cmMsg.textContent = t("x.badCa"); cmMsg.className = "scan-msg err"; } return; }
      if (cmList.indexOf(ca) >= 0) { if (cmMsg) { cmMsg.textContent = t("cm.dupe"); cmMsg.className = "scan-msg err"; } return; }
      if (cmList.length >= 5) { if (cmMsg) { cmMsg.textContent = t("cm.max5"); cmMsg.className = "scan-msg err"; } return; }
      cmList.push(ca);
      cmInput.value = "";
      paintCmChips();
      if (cmMsg) { cmMsg.textContent = t("cm.added", { n: cmList.length }); cmMsg.className = "scan-msg"; }
    };
    $("cmAdd").addEventListener("click", addCm);
    $("cmClear").addEventListener("click", function () {
      cmList = [];
      paintCmChips();
      if (cmOut) cmOut.innerHTML = "";
      if (cmMsg) { cmMsg.textContent = "—"; cmMsg.className = "scan-msg"; }
    });
    cmChips.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-cm-del]") : null;
      if (!b) return;
      cmList.splice(Number(b.getAttribute("data-cm-del")), 1);
      paintCmChips();
    });
    cmForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (cmInput.value.trim()) addCm();
      runMatrix();
    });
    paintCmChips();
  }

  /* =====================================================================
     🤖 TRADE JOURNAL
     ===================================================================== */
  var tjForm = $("tjForm"), tjOut = $("tjOut"), tjRows = $("tjRows"), tjMsg = $("tjMsg");
  var journal = load(LS_JOURNAL, []);
  if (!Array.isArray(journal)) journal = [];

  function saveJournal() { store(LS_JOURNAL, journal.slice(0, 300)); }

  function paintJournal() {
    if (!tjRows) return;
    if (!journal.length) {
      tjRows.innerHTML = '<div class="l12-empty">' + esc(t("tj.empty")) + '</div>';
    } else {
      tjRows.innerHTML = journal.slice().reverse().slice(0, 60).map(function (e) {
        var p = K.pnlOf(e);
        var pct = p ? p.pct : 0;
        var cls = pct > 0 ? "up" : pct < 0 ? "down" : "";
        return '<div class="tj-row" data-id="' + esc(e.id) + '">' +
          '<b>' + esc(e.sym) + '</b>' +
          '<span>' + (e.src === "xray" ? esc(t("tj.fromXray")) : esc(day(e.at))) + '</span>' +
          '<i class="' + cls + '">' + (p ? pctFmt(pct, 1) : "—") + '</i>' +
          '<button type="button" data-del="' + esc(e.id) + '" aria-label="' + esc(t("x.remove")) + '">×</button>' +
        '</div>';
      }).join("");
    }
    var st = K.journalStats(journal);
    var rev = K.review(st, journal).map(function (n) { return '<li>' + esc(t(n.key, n.vars || {})) + '</li>'; }).join("");
    if (tjOut) {
      tjOut.innerHTML =
        '<div class="l12-kv">' +
          '<div><span>' + esc(t("tj.trades")) + '</span><b>' + st.n + '</b></div>' +
          '<div><span>' + esc(t("tj.winRate")) + '</span><b>' + (st.winRate === null ? "—" : st.winRate + "%") + '</b></div>' +
          '<div><span>' + esc(t("tj.ratio")) + '</span><b>' + (st.ratio === null ? "—" : st.ratio) + '</b></div>' +
          '<div><span>' + esc(t("tj.best")) + '</span><b>' + usd(st.best) + '</b></div>' +
          '<div><span>' + esc(t("tj.worst")) + '</span><b>' + usd(st.worst) + '</b></div>' +
          '<div><span>' + esc(t("tj.avgWin")) + '</span><b>' + usd(st.avgWin) + '</b></div>' +
          '<div><span>' + esc(t("tj.avgLoss")) + '</span><b>' + usd(st.avgLoss) + '</b></div>' +
        '</div>' +
        '<ul class="l12-review">' + rev + '</ul>';
    }
  }

  if (tjForm) {
    tjForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var sym = String($("tjSym").value || "").trim().toUpperCase().slice(0, 16);
      var entry = num($("tjEntry").value), exit = num($("tjExit").value), size = num($("tjSize").value);
      if (!sym || !(entry > 0) || exit === null || exit < 0 || !(size > 0)) {
        if (tjMsg) { tjMsg.textContent = t("tj.badEntry"); tjMsg.className = "scan-msg err"; }
        return;
      }
      journal.push({ id: "j" + Date.now().toString(36), sym: sym, entry: entry, exit: exit, size: size, at: Date.now() });
      saveJournal();
      paintJournal();
      $("tjSym").value = ""; $("tjEntry").value = ""; $("tjExit").value = "";
      if (tjMsg) { tjMsg.textContent = t("tj.added"); tjMsg.className = "scan-msg"; }
    });

    if (tjRows) tjRows.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-del]") : null;
      if (!b) return;
      var id = b.getAttribute("data-del");
      journal = journal.filter(function (x) { return x.id !== id; });
      saveJournal();
      paintJournal();
    });

    $("tjClear").addEventListener("click", function () {
      journal = [];
      saveJournal();
      paintJournal();
      if (tjMsg) { tjMsg.textContent = t("tj.cleared"); tjMsg.className = "scan-msg"; }
    });

    $("tjImport").addEventListener("click", async function () {
      var wx = window.__wxLast;
      if (!wx || !wx.stats || !wx.rows) {
        if (tjMsg) { tjMsg.textContent = t("tj.importNeed"); tjMsg.className = "scan-msg err"; }
        return;
      }
      if (tjMsg) { tjMsg.textContent = t("x.loading"); tjMsg.className = "scan-msg"; }
      var solUsd = null;
      try {
        var d = await getJson(DEX + "So11111111111111111111111111111111111111112", 9000);
        var s = A.snap(d);
        solUsd = s ? s.price : null;
      } catch (e) { solUsd = null; }
      if (!(solUsd > 0)) {
        if (tjMsg) { tjMsg.textContent = t("tj.importNoSol"); tjMsg.className = "scan-msg err"; }
        return;
      }
      var added = 0;
      (wx.rows || []).forEach(function (p) {
        if (p.pnl === null || p.pnl === undefined) return;
        if (!(p.buySol > 0)) return;
        journal.push({
          id: "j" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
          sym: symOf(p.mint), entry: p.buySol, exit: p.buySol + p.pnl,
          size: p.buySol * solUsd, at: Date.now(), src: "xray"
        });
        added += 1;
      });
      if (!added) {
        if (tjMsg) { tjMsg.textContent = t("tj.importNone"); tjMsg.className = "scan-msg err"; }
        return;
      }
      saveJournal();
      paintJournal();
      if (tjMsg) { tjMsg.textContent = t("tj.importDone", { n: added, v: usd(solUsd) }); tjMsg.className = "scan-msg"; }
    });

    paintJournal();
  }

  /* ---------------------------------------------------------------- */
  var TOASTS = document.createElement("div");
  TOASTS.className = "l12-toasts";
  TOASTS.id = "alToasts";
  TOASTS.setAttribute("aria-live", "polite");
  document.body.appendChild(TOASTS);

  if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
    window.AutoCatI18n.onChange(function () {
      syncValueField();
      paintAlerts();
      paintCopy();
      paintCmChips();
      paintJournal();
      if (btLast) renderBacktest(btLast, {});
    });
  }

  window.AutoCatLive12 = {
    alerts: function () { return alState; },
    tick: alTickOnce,
    backtest: function () { return btLast; },
    copy: function () { return ctLast; },
    saved: function () { return copyList.slice(); },
    journal: function () { return journal.slice(); }
  };
})();
/* <<< live12-dom */
