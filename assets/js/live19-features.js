/* =====================================================================
   AutoCat — the LIVE19 desks.

   This file used to sit inline in index.html (about 115 KB of it). On
   2026-12-08 it moved out so a phone paints the first screen without
   parsing it: index.html loads it only when its section comes near the
   viewport (see the LAZY DESKS loader at the end of the page). The code
   below is unchanged.
   ===================================================================== */
/* =====================================================================
   LIVE 19 — one hundred more free tools, grouped into ten suites.

   Every tool is a pure function over the shape the free feeds really
   return. A reading that is not there stays null and names its reason:
   no made-up zero, no "safe" verdict on a failed read. The DOM layer at
   the bottom renders the cards, the suite tabs and the search over all
   176 tools (30 Telegram bot commands, 24 of them with a card here, + 152 browser desks).
   ===================================================================== */

/* >>> live19-core */
window.AutoCatL19Core = (function () {
  "use strict";

  function n(v) {
    if (v === null || v === undefined || v === "") return null;
    var x = Number(v);
    return isFinite(x) ? x : null;
  }
  function round(v, d) {
    var x = n(v);
    if (x === null) return null;
    var p = Math.pow(10, d === undefined ? 2 : d);
    return Math.round(x * p) / p;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

  function usd(v) {
    var x = n(v);
    if (x === null) return "—";
    var sign = x < 0 ? "−" : "", a = Math.abs(x);
    if (a >= 1e9) return sign + "$" + (a / 1e9).toFixed(2) + "B";
    if (a >= 1e6) return sign + "$" + (a / 1e6).toFixed(2) + "M";
    if (a >= 1e3) return sign + "$" + (a / 1e3).toFixed(a >= 1e4 ? 0 : 1) + "K";
    if (a >= 1) return sign + "$" + a.toFixed(2);
    if (a === 0) return "$0";
    return sign + "$" + a.toPrecision(3);
  }
  function price(v) {
    var x = n(v);
    if (x === null) return "—";
    if (x === 0) return "$0";
    var a = Math.abs(x), sign = x < 0 ? "−" : "";
    if (a >= 1) return sign + "$" + a.toFixed(a >= 100 ? 2 : 4);
    if (a >= 0.00000001) return sign + "$" + a.toFixed(10).replace(/0+$/, "").replace(/\.$/, "");
    return sign + "$" + a.toExponential(2);
  }
  function pc(v, d) {
    var x = n(v);
    if (x === null) return "—";
    return (x > 0 ? "+" : "") + x.toFixed(d === undefined ? 2 : d) + "%";
  }
  function share(v, d) {
    var x = n(v);
    return x === null ? "—" : x.toFixed(d === undefined ? 1 : d) + "%";
  }
  function int(v) {
    var x = n(v);
    return x === null ? "—" : Math.round(x).toLocaleString("en-US");
  }
  function dur(h) {
    var x = n(h);
    if (x === null) return "—";
    if (x < 1) return Math.round(x * 60) + "m";
    if (x < 48) return x.toFixed(1) + "h";
    return (x / 24).toFixed(1) + "d";
  }
  function mult(v) {
    var x = n(v);
    return x === null ? "—" : x.toFixed(x >= 10 ? 0 : 2).replace(/\.00$/, "") + "×";
  }

  /* constant-product impact for an order against a pool whose quote side is
     half of the reported liquidity */
  function impact(order, liq) {
    var o = n(order), l = n(liq);
    if (o === null || l === null || o <= 0 || l <= 0) return null;
    var quote = l / 2;
    return round(o / (quote + o) * 100, 2);
  }
  /* dollars sellable before the pool gives up x% */
  function capacity(liq, pctLoss) {
    var l = n(liq), p = n(pctLoss);
    if (l === null || p === null || p <= 0 || p >= 100) return null;
    var quote = l / 2;
    return round(quote * (p / 100) / (1 - p / 100), 0);
  }
  function median(list) {
    var a = (list || []).filter(function (v) { return n(v) !== null; }).map(Number).sort(function (x, y) { return x - y; });
    if (!a.length) return null;
    var m = Math.floor(a.length / 2);
    return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
  }
  function mean(list) {
    var a = (list || []).filter(function (v) { return n(v) !== null; }).map(Number);
    if (!a.length) return null;
    var s = 0;
    a.forEach(function (v) { s += v; });
    return s / a.length;
  }
  function gini(values) {
    var a = (values || []).filter(function (v) { return n(v) !== null && v >= 0; }).map(Number).sort(function (x, y) { return x - y; });
    var m = a.length;
    if (m < 2) return null;
    var total = 0, weighted = 0;
    a.forEach(function (v, i) { total += v; weighted += (2 * (i + 1) - m - 1) * v; });
    if (total <= 0) return null;
    return round(weighted / (m * total), 3);
  }
  function stdev(list) {
    var a = (list || []).filter(function (v) { return n(v) !== null; }).map(Number);
    if (a.length < 2) return null;
    var mu = mean(a), s = 0;
    a.forEach(function (v) { s += (v - mu) * (v - mu); });
    return Math.sqrt(s / (a.length - 1));
  }
  function band(key, tone) { return { band: key, tone: tone || "neutral" }; }
  function out(rows, bandKey, tone, text, kind) {
    var o = { ok: true, rows: rows, band: bandKey || null, tone: tone || "neutral" };
    if (text) { o.text = text; o.kind = kind || "text"; }
    return o;
  }
  function miss(err) { return { ok: false, err: err || "l19.e.nodata" }; }
  function row(k, v) { return { k: k, v: v }; }

  /* one composite grade the dashboard and the desk-grade card share */
  function deskScore(c) {
    c = c || {};
    var S = {};
    var safety = 100, read = 0;
    if (c.mintAuth !== null && c.mintAuth !== undefined) { safety -= c.mintAuth ? 40 : 0; read += 1; }
    if (c.freezeAuth !== null && c.freezeAuth !== undefined) { safety -= c.freezeAuth ? 25 : 0; read += 1; }
    if (n(c.lpLockedPct) !== null) { safety -= c.lpLockedPct >= 90 ? 0 : c.lpLockedPct >= 50 ? 12 : 25; read += 1; }
    if (n(c.top20) !== null) { safety -= Math.max(0, Math.min(25, (c.top20 - 20) / 2)); read += 1; }
    if (c.rugged === true) safety -= 50;
    S.safety = read ? Math.round(clamp(safety, 0, 100)) : null;
    S.liquidity = (n(c.liq) !== null && n(c.mcap) > 0) ? Math.round(clamp(Math.sqrt((c.liq / c.mcap * 100) / 10) * 100, 0, 100)) : null;
    var x = c.tx && c.tx.h1, bs = null;
    if (x) { var b = n(x.b), s = n(x.s); if (b !== null && s !== null && b + s > 0) bs = b / (b + s) * 100; }
    S.flow = bs === null ? null : Math.round(clamp(bs, 0, 100));
    S.value = (n(c.fdv) !== null && n(c.mcap) !== null && n(c.fdv) > 0)
      ? Math.round(clamp(100 - (c.fdv - c.mcap) / c.fdv * 100, 0, 100)) : null;
    var w = c.net || {};
    S.network = n(w.tps) === null ? null
      : Math.round(clamp(100 - (w.tps >= 3000 ? 30 : w.tps >= 2000 ? 12 : 0) - (n(w.p90) >= 10000 ? 15 : 0), 0, 100));
    var vals = [], tot = 0;
    Object.keys(S).forEach(function (k) { if (S[k] !== null) { vals.push(S[k]); tot += S[k]; } });
    return { subs: S, score: vals.length ? Math.round(tot / vals.length) : null, read: vals.length };
  }
  return {
    n: n, round: round, clamp: clamp, usd: usd, price: price, pc: pc, share: share, deskScore: deskScore,
    int: int, dur: dur, mult: mult, impact: impact, capacity: capacity,
    median: median, mean: mean, gini: gini, stdev: stdev, band: band, out: out,
    miss: miss, row: row
  };
})();
/* <<< live19-core */

/* >>> live19-catalog */
window.AutoCatLive19 = (function () {
  "use strict";

  var K = window.AutoCatL19Core;
  var n = K.n, round = K.round, clamp = K.clamp, usd = K.usd, price = K.price,
    pc = K.pc, share = K.share, int = K.int, dur = K.dur, mult = K.mult,
    impact = K.impact, capacity = K.capacity, median = K.median, mean = K.mean,
    gini = K.gini, stdev = K.stdev, row = K.row;

  var SUITES = [
    { icon: "🔬", name: "l19.s1", desc: "l19.sd1" },
    { icon: "💧", name: "l19.s2", desc: "l19.sd2" },
    { icon: "📈", name: "l19.s3", desc: "l19.sd3" },
    { icon: "🐋", name: "l19.s4", desc: "l19.sd4" },
    { icon: "🛡️", name: "l19.s5", desc: "l19.sd5" },
    { icon: "🧮", name: "l19.s6", desc: "l19.sd6" },
    { icon: "🎯", name: "l19.s7", desc: "l19.sd7" },
    { icon: "⚡", name: "l19.s8", desc: "l19.sd8" },
    { icon: "🧯", name: "l19.s9", desc: "l19.sd9" },
    { icon: "📤", name: "l19.s10", desc: "l19.sd10" }
  ];
  var TOOLS = [], BY = {};
  function add(id, s, name, fields, run) {
    var t = { id: id, s: s, name: name, f: fields || [], run: run };
    TOOLS.push(t); BY[id] = t;
  }

  /* ---------- small shared readers ---------- */
  function hold(c) {
    var top = (c && Array.isArray(c.top)) ? c.top : [];
    if (!top.length) return null;
    var t1 = n(c.top1), t5 = n(c.top5), t20 = n(c.top20);
    if (t1 === null) t1 = top.length ? top[0].pct : null;
    if (t5 === null) t5 = sumTop(top, 5);
    if (t20 === null) t20 = sumTop(top, 20);
    return { t1: t1, t5: t5, t20: t20, list: top };
  }
  function sumTop(list, k) {
    var s = 0, seen = 0;
    for (var i = 0; i < list.length && seen < k; i += 1) {
      var p = n(list[i].pct);
      if (p === null) continue;
      s += p; seen += 1;
    }
    return seen ? round(s, 2) : null;
  }
  function buyShare(c, w) {
    var x = c && c.tx && c.tx[w];
    if (!x) return null;
    var b = n(x.b), s = n(x.s);
    if (b === null || s === null || b + s <= 0) return null;
    return round(b / (b + s) * 100, 1);
  }
  function volOf(c, w) {
    var v = c && c.vol ? n(c.vol[w]) : null;
    if (v !== null) return v;
    var b = c && c.tx && c.tx[w] ? c.tx[w] : null;
    return b ? null : null;
  }
  function tape(c, kind) {
    return ((c && c.trades) || []).filter(function (t) { return !kind || t.kind === kind; });
  }
  function hourOf(w) { return w === "m5" ? 5 / 60 : w === "h1" ? 1 : w === "h6" ? 6 : 24; }

  /* =====================================================================
     SUITE 1 · TOKEN FORENSICS LAB
     ===================================================================== */
  add("age", 0, "l19.t.age", [], function (c) {
    var h = n(c.ageH);
    if (h === null) return K.miss("l19.e.noage");
    var b = h < 24 ? "l19.b.new" : h < 168 ? "l19.b.young" : h < 720 ? "l19.b.settling" : "l19.b.seasoned";
    var tone = h < 24 ? "danger" : h < 168 ? "caution" : "safe";
    return K.out([row("l19.l.age", dur(h)), row("l19.l.day", dur(h / 24))], b, tone);
  });

  add("gini", 0, "l19.t.gini", [], function (c) {
    var h = hold(c);
    if (!h) return K.miss("l19.e.nohold");
    var rest = 100 - (n(h.t20) || 0);
    var list = h.list.slice(0, 20).map(function (x) { return n(x.pct) || 0; });
    if (rest > 0.01) list.push(rest);
    var g = gini(list);
    if (g === null) return K.miss("l19.e.nohold");
    var b = g < 0.45 ? "l19.b.even" : g < 0.6 ? "l19.b.midskew" : g < 0.72 ? "l19.b.skewed" : "l19.b.topheavy";
    return K.out([
      row("l19.l.gini", g.toFixed(3)),
      row("l19.l.top20", share(h.t20)),
      row("l19.l.holders", c.holders === null || c.holders === undefined ? "—" : int(c.holders))
    ], b, g < 0.45 ? "safe" : g < 0.6 ? "caution" : "danger");
  });

  add("ratios", 0, "l19.t.ratios", [], function (c) {
    var h = hold(c);
    if (!h) return K.miss("l19.e.nohold");
    var t20 = n(h.t20);
    var b = t20 === null ? "l19.b.unknown" : t20 <= 20 ? "l19.b.even" : t20 <= 35 ? "l19.b.midskew" : t20 <= 50 ? "l19.b.skewed" : "l19.b.topheavy";
    return K.out([
      row("l19.l.top1", share(h.t1)),
      row("l19.l.top5", share(h.t5)),
      row("l19.l.top20", share(t20))
    ], b, t20 === null ? "unknown" : t20 <= 20 ? "safe" : t20 <= 35 ? "caution" : "danger");
  });

  add("mint", 0, "l19.t.mint", [], function (c) {
    if (c.mintAuth === null || c.mintAuth === undefined) return K.miss("l19.e.norug");
    return K.out([
      row("l19.l.mint", c.mintAuth ? "l19.v.open" : "l19.v.revoked"),
      row("l19.l.risk", c.mintAuth ? "100/100" : "0/100")
    ], c.mintAuth ? "l19.b.extreme" : "l19.b.clear", c.mintAuth ? "danger" : "safe");
  });

  add("freeze", 0, "l19.t.freeze", [], function (c) {
    if (c.freezeAuth === null || c.freezeAuth === undefined) return K.miss("l19.e.norug");
    return K.out([
      row("l19.l.freeze", c.freezeAuth ? "l19.v.open" : "l19.v.revoked"),
      row("l19.l.risk", c.freezeAuth ? "100/100" : "0/100")
    ], c.freezeAuth ? "l19.b.extreme" : "l19.b.clear", c.freezeAuth ? "danger" : "safe");
  });

  add("meta", 0, "l19.t.meta", [], function (c) {
    if (c.metaMutable === null || c.metaMutable === undefined) return K.miss("l19.e.norug");
    return K.out([
      row("l19.l.metadata", c.metaMutable ? "l19.v.mutable" : "l19.v.fixed"),
      row("l19.l.update", c.updateAuth === null || c.updateAuth === undefined ? "—" : c.updateAuth ? "l19.v.held" : "l19.v.none")
    ], c.metaMutable ? "l19.b.high" : "l19.b.clear", c.metaMutable ? "caution" : "safe");
  });

  add("update", 0, "l19.t.update", [], function (c) {
    if (c.updateAuth === null || c.updateAuth === undefined) return K.miss("l19.e.norug");
    var openName = c.updateAuth && c.metaMutable;
    return K.out([
      row("l19.l.update", c.updateAuth ? "l19.v.held" : "l19.v.none"),
      row("l19.l.metadata", c.metaMutable ? "l19.v.mutable" : "l19.v.fixed")
    ], openName ? "l19.b.high" : c.updateAuth ? "l19.b.medium" : "l19.b.clear", openName ? "danger" : c.updateAuth ? "caution" : "safe");
  });

  add("burn", 0, "l19.t.burn", [], function (c) {
    var b = n(c.burnedPct);
    if (b === null) return K.miss("l19.e.noburn");
    return K.out([
      row("l19.l.burned", share(b)),
      row("l19.l.supply", c.uiSupply === null || c.uiSupply === undefined ? "—" : int(c.uiSupply))
    ], b >= 50 ? "l19.b.high" : b > 0 ? "l19.b.medium" : "l19.b.low", b >= 50 ? "safe" : "neutral");
  });

  add("decimals", 0, "l19.t.decimals", [], function (c) {
    var d = n(c.decimals);
    if (d === null) return K.miss("l19.e.norug");
    var risk = d === 6 || d === 9 ? "l19.b.low" : d >= 4 && d <= 9 ? "l19.b.medium" : "l19.b.high";
    var unit = d >= 0 && d <= 18 ? "1e-" + d : "—";
    return K.out([
      row("l19.l.decimals", String(d)),
      row("l19.l.unit", unit),
      row("l19.l.risk", String(d === 6 || d === 9 ? 5 : d >= 4 && d <= 9 ? 25 : 60) + "/100")
    ], risk, risk === "l19.b.low" ? "safe" : risk === "l19.b.medium" ? "caution" : "danger");
  });

  var GENERIC = ["sol", "usdc", "usdt", "bonk", "wif", "popcat", "trump", "moon", "cat", "dog", "ai", "pepe", "doge", "shib", "baby", "coin", "token", "meme", "pump"];
  add("symbol", 0, "l19.t.symbol", [{ k: "l19.f.copies", def: "" }], function (c, a) {
    var sym = String(c.symbol || "").trim().toLowerCase();
    if (!sym) return K.miss("l19.e.nosym");
    var copies = n(a["l19.f.copies"]);
    var risk = 10;
    var why = [];
    if (GENERIC.indexOf(sym) !== -1) { risk += 35; why.push("l19.v.generic"); }
    if (sym.length <= 3) { risk += 20; why.push("l19.v.short"); }
    if (copies !== null && copies > 0) risk += copies >= 10 ? 40 : copies >= 3 ? 25 : 10;
    risk = clamp(risk, 0, 100);
    var b = risk < 30 ? "l19.b.low" : risk < 60 ? "l19.b.medium" : "l19.b.high";
    return K.out([
      row("l19.l.symbol", String(c.symbol || "—")),
      row("l19.l.copies", copies === null ? "—" : int(copies)),
      row("l19.l.risk", Math.round(risk) + "/100")
    ], b, risk < 30 ? "safe" : risk < 60 ? "caution" : "danger");
  });

  /* =====================================================================
     SUITE 2 · LIQUIDITY & POOL DEPTH LAB
     ===================================================================== */
  add("lm", 1, "l19.t.lm", [], function (c) {
    var l = n(c.liq), m = n(c.mcap);
    if (l === null || m === null || m <= 0) return K.miss("l19.e.noliquid");
    var r = round(l / m * 100, 2);
    var b = r >= 15 ? "l19.b.healthy" : r >= 7 ? "l19.b.ok" : r >= 3 ? "l19.b.thin" : "l19.b.fragile";
    return K.out([
      row("l19.l.liq", usd(l)), row("l19.l.mcap", usd(m)), row("l19.l.ratio", share(r))
    ], b, r >= 15 ? "safe" : r >= 7 ? "caution" : "danger");
  });

  add("impact", 1, "l19.t.impact", [], function (c) {
    var l = n(c.liq);
    if (l === null || l <= 0) return K.miss("l19.e.noliquid");
    var i1 = impact(250, l), i2 = impact(1000, l), i3 = impact(2500, l), i4 = impact(10000, l);
    if (i1 === null) return K.miss("l19.e.noliquid");
    var b = i2 <= 0.5 ? "l19.b.healthy" : i2 <= 1.5 ? "l19.b.ok" : i2 <= 4 ? "l19.b.thin" : "l19.b.fragile";
    return K.out([
      row("l19.l.i250", share(i1, 2)), row("l19.l.i1k", share(i2, 2)),
      row("l19.l.i25k", share(i3, 2)), row("l19.l.i10k", share(i4, 2))
    ], b, i2 <= 0.5 ? "safe" : i2 <= 1.5 ? "caution" : "danger");
  });

  add("reserve", 1, "l19.t.reserve", [], function (c) {
    var b = n(c.baseUsd), q = n(c.quoteUsd);
    if (b === null || q === null || b + q <= 0) {
      var l = n(c.liq);
      if (l === null || l <= 0) return K.miss("l19.e.noliquid");
      b = l / 2; q = l / 2;
    }
    var tot = b + q;
    var bs = round(b / tot * 100, 1);
    var bal = bs >= 40 && bs <= 60;
    return K.out([
      row("l19.l.base", usd(b)), row("l19.l.quote", usd(q)), row("l19.l.ratio", share(bs))
    ], bal ? "l19.b.balanced" : "l19.b.skewed", bal ? "safe" : "caution");
  });

  add("cushion", 1, "l19.t.cushion", [], function (c) {
    var l = n(c.liq), f = n(c.fdv);
    if (l === null || f === null || f <= 0) return K.miss("l19.e.nofdv");
    var r = round(l / f * 100, 2);
    var b = r >= 10 ? "l19.b.healthy" : r >= 4 ? "l19.b.ok" : r >= 1.5 ? "l19.b.thin" : "l19.b.fragile";
    return K.out([row("l19.l.liq", usd(l)), row("l19.l.fdv", usd(f)), row("l19.l.ratio", share(r))],
      b, r >= 10 ? "safe" : r >= 4 ? "caution" : "danger");
  });

  add("virtual", 1, "l19.t.virtual", [], function (c) {
    var l = n(c.liq), sum = n(c.poolSum);
    if (l === null || sum === null || sum <= 0) return K.miss("l19.e.nopool");
    var r = round(l / sum, 3);
    var b = Math.abs(r - 1) <= 0.12 ? "l19.b.real" : r < 0.88 ? "l19.b.partial" : "l19.b.virtual";
    return K.out([
      row("l19.l.liq", usd(l)), row("l19.l.poolsum", usd(sum)), row("l19.l.ratio", r + "×")
    ], b, b === "l19.b.real" ? "safe" : "caution");
  });

  add("quote", 1, "l19.t.quote", [], function (c) {
    var b = n(c.baseUsd), q = n(c.quoteUsd);
    if (b === null || q === null || b + q <= 0) return K.miss("l19.e.nopool");
    var s = round(q / (b + q) * 100, 1);
    var bd = s >= 45 && s <= 55 ? "l19.b.balanced" : s < 45 ? "l19.b.under" : "l19.b.over";
    return K.out([row("l19.l.quote", share(s)), row("l19.l.base", share(100 - s))],
      bd, bd === "l19.b.balanced" ? "safe" : "caution");
  });

  add("pools", 1, "l19.t.pools", [], function (c) {
    var list = (c.pools || []).filter(function (p) { return n(p.liq) !== null; });
    if (!list.length) return K.miss("l19.e.nopool");
    var sum = 0; list.forEach(function (p) { sum += p.liq; });
    var top = 0; list.forEach(function (p) { if (p.liq > top) top = p.liq; });
    var s = sum > 0 ? round(top / sum * 100, 1) : null;
    var b = list.length === 1 ? "l19.b.single" : s !== null && s >= 85 ? "l19.b.tophot" : s !== null && s >= 60 ? "l19.b.concentrated" : "l19.b.spread";
    return K.out([
      row("l19.l.pools", String(list.length)), row("l19.l.topPool", share(s)), row("l19.l.liq", usd(sum))
    ], b, b === "l19.b.spread" || b === "l19.b.concentrated" ? "safe" : "caution");
  });

  add("thin", 1, "l19.t.thin", [], function (c) {
    var l = n(c.liq), m = n(c.mcap);
    if (l === null) return K.miss("l19.e.noliquid");
    var r = m !== null && m > 0 ? round(l / m * 100, 2) : null;
    var alert = l < 10000 || (r !== null && r < 3);
    var b = alert ? "l19.b.alert" : l < 50000 || (r !== null && r < 7) ? "l19.b.watch" : "l19.b.healthy";
    return K.out([
      row("l19.l.liq", usd(l)), row("l19.l.ratio", share(r)), row("l19.l.level", alert ? "l19.v.thinpool" : "l19.v.okpool")
    ], b, alert ? "danger" : b === "l19.b.watch" ? "caution" : "safe");
  });

  add("depth", 1, "l19.t.depth", [], function (c) {
    var t = tape(c);
    if (t.length < 8) return K.miss("l19.e.notape");
    var last = t.slice(-40);
    var buys = 0, sells = 0;
    last.forEach(function (x) { if (x.kind === "buy") buys += n(x.usd) || 0; else sells += n(x.usd) || 0; });
    var tot = buys + sells;
    if (tot <= 0) return K.miss("l19.e.notape");
    var s = round(buys / tot * 100, 1);
    var b = s >= 60 ? "l19.b.recovering" : s >= 45 ? "l19.b.steady" : s >= 30 ? "l19.b.slipping" : "l19.b.draining";
    return K.out([row("l19.l.buyshare", share(s)), row("l19.l.buy", usd(buys)), row("l19.l.sell", usd(sells))],
      b, s >= 60 ? "safe" : s >= 45 ? "neutral" : "danger");
  });

  add("exitcap", 1, "l19.t.exitcap", [], function (c) {
    var l = n(c.liq);
    if (l === null || l <= 0) return K.miss("l19.e.noliquid");
    var c5 = capacity(l, 5), c10 = capacity(l, 10), c2 = capacity(l, 2);
    return K.out([
      row("l19.l.cap2", usd(c2)), row("l19.l.cap5", usd(c5)), row("l19.l.cap10", usd(c10))
    ], c5 >= 25000 ? "l19.b.healthy" : c5 >= 5000 ? "l19.b.ok" : "l19.b.thin", c5 >= 25000 ? "safe" : c5 >= 5000 ? "caution" : "danger");
  });

  /* =====================================================================
     SUITE 3 · MOMENTUM & VOLUME LAB
     ===================================================================== */
  add("velocity", 2, "l19.t.velocity", [], function (c) {
    var m5 = n(c.chg && c.chg.m5), h1 = n(c.chg && c.chg.h1), h6 = n(c.chg && c.chg.h6), h24 = n(c.chg && c.chg.h24);
    if (m5 === null && h1 === null && h6 === null) return K.miss("l19.e.nomove");
    var lead = h1 !== null ? h1 : m5;
    var b = lead >= 15 ? "l19.b.hot" : lead >= 4 ? "l19.b.up" : lead <= -15 ? "l19.b.down" : lead <= -4 ? "l19.b.soft" : "l19.b.flat";
    return K.out([row("l19.l.m5", pc(m5)), row("l19.l.h1", pc(h1)), row("l19.l.h6", pc(h6)), row("l19.l.h24", pc(h24))],
      b, lead >= 15 ? "caution" : lead >= 4 ? "safe" : lead <= -15 ? "danger" : lead <= -4 ? "caution" : "neutral");
  });

  add("turnover", 2, "l19.t.turnover", [], function (c) {
    var v = n(c.vol && c.vol.h24), m = n(c.mcap);
    if (v === null || m === null || m <= 0) return K.miss("l19.e.novol");
    var x = round(v / m, 2);
    var b = x >= 3 ? "l19.b.hot" : x >= 1 ? "l19.b.active" : x >= 0.3 ? "l19.b.normal" : "l19.b.quiet";
    return K.out([row("l19.l.turnover", x + "×"), row("l19.l.vol", usd(v)), row("l19.l.mcap", usd(m))],
      b, x >= 5 ? "caution" : x >= 0.3 ? "safe" : "neutral");
  });

  add("txratio", 2, "l19.t.txratio", [], function (c) {
    var h1 = buyShare(c, "h1"), h24 = buyShare(c, "h24");
    if (h1 === null && h24 === null) return K.miss("l19.e.notx");
    var lead = h1 === null ? h24 : h1;
    var b = lead >= 62 ? "l19.b.buying" : lead >= 52 ? "l19.b.leanbuy" : lead >= 45 ? "l19.b.mixed" : lead >= 38 ? "l19.b.leansell" : "l19.b.selling";
    return K.out([row("l19.l.h1", share(h1)), row("l19.l.h24", share(h24))],
      b, lead >= 62 ? "safe" : lead >= 52 ? "neutral" : lead >= 45 ? "neutral" : "danger");
  });

  add("dollardelta", 2, "l19.t.dollardelta", [], function (c) {
    var v = n(c.vol && c.vol.h1), bs = buyShare(c, "h1");
    if (v === null || bs === null) return K.miss("l19.e.novol");
    var d = v * (2 * bs / 100 - 1);
    return K.out([row("l19.l.net", usd(d)), row("l19.l.buy", usd(v * bs / 100)), row("l19.l.sell", usd(v * (1 - bs / 100)))],
      d >= v * 0.15 ? "l19.b.buying" : d <= -v * 0.15 ? "l19.b.selling" : "l19.b.mixed",
      d >= v * 0.15 ? "safe" : d <= -v * 0.15 ? "danger" : "neutral");
  });

  add("avgsize", 2, "l19.t.avgsize", [], function (c) {
    var v = n(c.vol && c.vol.h24), t = c.tx && c.tx.h24;
    var n2 = t && n(t.b) !== null && n(t.s) !== null ? n(t.b) + n(t.s) : null;
    if (v === null || !(n2 > 0)) return K.miss("l19.e.notx");
    var a = round(v / n2, 2);
    var b = a >= 1000 ? "l19.b.whale" : a >= 100 ? "l19.b.healthy" : a >= 20 ? "l19.b.small" : "l19.b.dust";
    return K.out([row("l19.l.avgsize", usd(a)), row("l19.l.count", int(n2)), row("l19.l.vol", usd(v))],
      b, a >= 20 ? "neutral" : "caution");
  });

  add("micro", 2, "l19.t.micro", [], function (c) {
    var tt = tape(c);
    if (tt.length < 8) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var small = 0;
    tt.forEach(function (x) { if ((n(x.usd) || 0) < 20) small += 1; });
    var s = round(small / tt.length * 100, 1);
    return K.out([row("l19.l.micro", share(s)), row("l19.l.count", String(tt.length)), row("l19.l.avgsize", usd(mean(tt.map(function (x) { return x.usd; }))))],
      s >= 60 ? "l19.b.dusty" : s >= 30 ? "l19.b.mixed" : "l19.b.real",
      s >= 60 ? "danger" : s >= 30 ? "caution" : "safe");
  });

  add("accel", 2, "l19.t.accel", [], function (c) {
    var m5 = n(c.chg && c.chg.m5), h1 = n(c.chg && c.chg.h1);
    if (m5 === null || h1 === null) return K.miss("l19.e.nomove");
    var rate = m5 * 12;
    var d = rate - h1;
    return K.out([row("l19.l.m5rate", pc(rate)), row("l19.l.h1", pc(h1)), row("l19.l.diff", pc(d))],
      d >= 5 ? "l19.b.accel" : d <= -5 ? "l19.b.decel" : "l19.b.steady",
      d >= 5 ? "safe" : d <= -5 ? "danger" : "neutral");
  });

  add("exhaust", 2, "l19.t.exhaust", [], function (c) {
    var m5 = n(c.chg && c.chg.m5), h1 = n(c.chg && c.chg.h1), h6 = n(c.chg && c.chg.h6);
    var bs = buyShare(c, "m5"), v = n(c.vol && c.vol.h1), m = n(c.mcap);
    if (m5 === null || h1 === null || bs === null) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var s = 0;
    if (h6 !== null && h6 > 20) s += 15;
    if (h1 > 5 && m5 < 0) s += 25;
    if (bs < 40) s += 25;
    if (v !== null && m && m > 0 && v / (m / 24) > 3) s += 20;
    if (h1 < 0 && m5 < h1) s += 15;
    s = clamp(s, 0, 100);
    return K.out([row("l19.l.exhaust", s + "/100"), row("l19.l.m5", pc(m5)), row("l19.l.buyshare", share(bs))],
      s >= 60 ? "l19.b.extreme" : s >= 35 ? "l19.b.high" : "l19.b.low",
      s >= 60 ? "danger" : s >= 35 ? "caution" : "safe");
  });

  add("breakout", 2, "l19.t.breakout", [], function (c) {
    var h1 = n(c.chg && c.chg.h1), h6 = n(c.chg && c.chg.h6), m5 = n(c.chg && c.chg.m5);
    var v = n(c.vol && c.vol.h1), v24 = n(c.vol && c.vol.h24);
    if (h1 === null || h6 === null) return K.miss("l19.e.nomove");
    var surge = v !== null && v24 !== null && v24 > 0 ? (v * 24 / v24) : null;
    var ok = h6 > 3 && h1 > 0 && (surge === null || surge >= 1.2);
    var attempt = h6 > 0 && h1 > 0;
    return K.out([row("l19.l.h6", pc(h6)), row("l19.l.h1", pc(h1)), row("l19.l.m5", pc(m5)), row("l19.l.surge", surge === null ? "—" : surge.toFixed(2) + "×")],
      ok ? "l19.b.confirmed" : attempt ? "l19.b.attempt" : "l19.b.failed",
      ok ? "safe" : attempt ? "caution" : "neutral");
  });

  add("pullback", 2, "l19.t.pullback", [], function (c) {
    var cs = (c.candles || []).slice(-24);
    var h1 = n(c.chg && c.chg.h1), h6 = n(c.chg && c.chg.h6);
    var p = null;
    if (cs.length >= 4) {
      var hi = 0; cs.forEach(function (x) { if (x.h !== null && x.h > hi) hi = x.h; });
      var last = cs[cs.length - 1].c;
      if (hi > 0 && last !== null) p = round((hi - last) / hi * 100, 2);
    }
    if (p === null) {
      if (h6 === null || h1 === null) return K.miss(c.candlesOk === false ? "l19.e.nofeed" : "l19.e.nocandles");
      p = round(Math.max(0, h6 - h1), 2);
    }
    return K.out([row("l19.l.pullback", share(p)), row("l19.l.h1", pc(h1)), row("l19.l.h6", pc(h6))],
      p <= 5 ? "l19.b.shallow" : p <= 15 ? "l19.b.normal" : p <= 30 ? "l19.b.deep" : "l19.b.broken",
      p <= 5 ? "safe" : p <= 15 ? "neutral" : "danger");
  });

  /* =====================================================================
     SUITE 4 · WHALE & WALLET BEHAVIOUR LAB
     ===================================================================== */
  function big(list, min) {
    return list.filter(function (t) { return (n(t.usd) || 0) >= min; });
  }
  add("wentry", 3, "l19.t.wentry", [], function (c) {
    var t = tape(c);
    if (t.length < 5) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var buys = tape(c, "buy");
    var bigB = big(buys, 1000);
    var top = 0; buys.forEach(function (x) { if ((n(x.usd) || 0) > top) top = n(x.usd); });
    var total = 0; buys.forEach(function (x) { total += n(x.usd) || 0; });
    var s = total > 0 ? round(bigB.reduce(function (a, x) { return a + (n(x.usd) || 0); }, 0) / total * 100, 1) : null;
    return K.out([row("l19.l.largest", usd(top)), row("l19.l.count", String(bigB.length)), row("l19.l.whale", share(s))],
      bigB.length >= 3 ? "l19.b.whalein" : bigB.length >= 1 ? "l19.b.somein" : "l19.b.retail", bigB.length >= 3 ? "safe" : "neutral");
  });

  add("wexit", 3, "l19.t.wexit", [], function (c) {
    var sells = tape(c, "sell");
    if (sells.length < 3) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var bigS = big(sells, 1000);
    var top = 0; sells.forEach(function (x) { if ((n(x.usd) || 0) > top) top = n(x.usd); });
    var span = 1;
    if (sells.length > 1) {
      var ts = sells.map(function (x) { return n(x.ts); }).filter(function (v) { return v !== null; });
      if (ts.length > 1) span = Math.max((Math.max.apply(null, ts) - Math.min.apply(null, ts)) / 60, 1);
    }
    var pace = round(bigS.length / span, 2);
    return K.out([row("l19.l.largest", usd(top)), row("l19.l.count", String(bigS.length)), row("l19.l.pace", pace + "/min")],
      pace >= 0.5 ? "l19.b.fast" : pace >= 0.15 ? "l19.b.steady" : "l19.b.slow", pace >= 0.5 ? "danger" : pace >= 0.15 ? "caution" : "safe");
  });

  add("wnet", 3, "l19.t.wnet", [], function (c) {
    var t = tape(c);
    if (t.length < 5) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var b = 0, s = 0;
    big(tape(c, "buy"), 1000).forEach(function (x) { b += n(x.usd) || 0; });
    big(tape(c, "sell"), 1000).forEach(function (x) { s += n(x.usd) || 0; });
    var net = b - s;
    var mc = n(c.mcap);
    var p = mc && mc > 0 ? round(net / mc * 100, 2) : null;
    return K.out([row("l19.l.net", usd(net)), row("l19.l.buy", usd(b)), row("l19.l.sell", usd(s)), row("l19.l.share", share(p))],
      net > 0 ? "l19.b.accum" : net < 0 ? "l19.b.dist" : "l19.b.flat", net > 0 ? "safe" : net < 0 ? "danger" : "neutral");
  });

  add("split", 3, "l19.t.split", [], function (c) {
    var t = tape(c);
    if (t.length < 5) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var w = 0, r = 0, wc = 0;
    t.forEach(function (x) {
      var u = n(x.usd) || 0;
      if (u >= 1000) { w += u; wc += 1; } else r += u;
    });
    var tot = w + r;
    if (tot <= 0) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var ws = round(w / tot * 100, 1);
    var wcn = round(wc / t.length * 100, 1);
    return K.out([row("l19.l.whale", share(ws)), row("l19.l.retail", share(100 - ws)), row("l19.l.whalecount", share(wcn))],
      ws >= 60 ? "l19.b.whaledriven" : ws >= 35 ? "l19.b.mixed" : "l19.b.retaildriven", ws >= 80 ? "caution" : "neutral");
  });

  add("concdelta", 3, "l19.t.concdelta", [], function (c) {
    var t = tape(c);
    if (t.length < 5) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var net = 0;
    t.forEach(function (x) {
      var u = n(x.usd) || 0;
      if (u < 1000) return;
      net += x.kind === "buy" ? u : -u;
    });
    var mc = n(c.mcap);
    if (mc === null || mc <= 0) return K.miss("l19.e.nomcap");
    var d = round(net / mc * 100, 2);
    return K.out([row("l19.l.delta", pc(d)), row("l19.l.net", usd(net)), row("l19.l.est", "l19.v.estimate")],
      d >= 1 ? "l19.b.rising" : d <= -1 ? "l19.b.falling" : "l19.b.stable", d >= 1 ? "danger" : d <= -1 ? "safe" : "neutral");
  });

  add("fresh", 3, "l19.t.fresh", [], function (c) {
    var t = tape(c);
    if (t.length < 8) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var seen = {}, single = 0, total = 0, hasWallet = false;
    t.forEach(function (x) {
      if (!x.wallet) return;
      hasWallet = true;
      total += 1;
      if (!seen[x.wallet]) { seen[x.wallet] = 1; single += 1; } else if (seen[x.wallet] === 1) { seen[x.wallet] = 2; single -= 1; }
    });
    if (!hasWallet) {
      var small = 0;
      t.forEach(function (x) { if ((n(x.usd) || 0) < 25) small += 1; });
      var sp = round(small / t.length * 100, 1);
      return K.out([row("l19.l.fresh", share(sp)), row("l19.l.note", "l19.v.sizeProxy")],
        sp >= 35 ? "l19.b.fresh" : sp >= 15 ? "l19.b.mixed" : "l19.b.known", sp >= 35 ? "caution" : "neutral");
    }
    var fp = total > 0 ? round(single / total * 100, 1) : null;
    return K.out([row("l19.l.fresh", share(fp)), row("l19.l.wallets", int(Object.keys(seen).length))],
      fp >= 45 ? "l19.b.fresh" : fp >= 20 ? "l19.b.mixed" : "l19.b.known", fp >= 45 ? "caution" : "neutral");
  });

  add("dormant", 3, "l19.t.dormant", [], function (c) {
    var t = tape(c).filter(function (x) { return n(x.ts) !== null; }).sort(function (a, b) { return a.ts - b.ts; });
    if (t.length < 10) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var span = (t[t.length - 1].ts - t[0].ts) / 60;
    if (span < 20) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var by = {}, w = 0;
    t.forEach(function (x) {
      if (!x.wallet) return;
      w += 1;
      if (!by[x.wallet]) by[x.wallet] = [];
      by[x.wallet].push(x.ts);
    });
    var back = 0;
    if (w === 0) {
      for (var i = 1; i < t.length; i += 1) if (t[i].ts - t[i - 1].ts >= 30 * 60) back += 1;
    } else {
      Object.keys(by).forEach(function (k) {
        var a = by[k];
        for (var j = 1; j < a.length; j += 1) if (a[j] - a[j - 1] >= 30 * 60) { back += 1; break; }
      });
    }
    return K.out([row("l19.l.dormant", int(back)), row("l19.l.span", Math.round(span) + "m")],
      back >= 5 ? "l19.b.awake" : back >= 2 ? "l19.b.some" : "l19.b.quiet", back >= 5 ? "caution" : "neutral");
  });

  add("repeat", 3, "l19.t.repeat", [], function (c) {
    var t = tape(c, "buy");
    if (t.length < 6) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var seen = {}, multi = 0, wallets = 0;
    t.forEach(function (x) {
      if (!x.wallet) return;
      wallets += 1;
      if (!seen[x.wallet]) { seen[x.wallet] = 1; } else if (seen[x.wallet] === 1) { seen[x.wallet] = 2; multi += 1; }
    });
    if (!wallets) return K.out([row("l19.l.repeat", "—"), row("l19.l.note", "l19.v.noWallet")], "l19.b.unknown", "unknown");
    var p = round(multi / wallets * 100, 1);
    return K.out([row("l19.l.repeat", share(p)), row("l19.l.wallets", int(wallets))],
      p >= 40 ? "l19.b.sticky" : p >= 20 ? "l19.b.some" : "l19.b.once", p >= 40 ? "safe" : "neutral");
  });

  add("flip", 3, "l19.t.flip", [], function (c) {
    var t = tape(c).filter(function (x) { return n(x.ts) !== null && x.wallet; });
    if (t.length < 6) return K.out([row("l19.l.flip", "—"), row("l19.l.note", "l19.v.noWallet")], "l19.b.unknown", "unknown");
    t.sort(function (a, b) { return a.ts - b.ts; });
    var open = {}, gaps = [];
    t.forEach(function (x) {
      if (x.kind === "buy") { open[x.wallet] = x.ts; return; }
      if (open[x.wallet]) { gaps.push((x.ts - open[x.wallet]) / 60); delete open[x.wallet]; }
    });
    var m = median(gaps);
    if (m === null) return K.out([row("l19.l.flip", "—"), row("l19.l.note", "l19.v.noRound")], "l19.b.unknown", "unknown");
    return K.out([row("l19.l.flip", m >= 60 ? (m / 60).toFixed(1) + "h" : Math.round(m) + "m"), row("l19.l.rounds", String(gaps.length))],
      m < 10 ? "l19.b.scalp" : m < 120 ? "l19.b.swing" : "l19.b.hold", m < 10 ? "caution" : m >= 120 ? "safe" : "neutral");
  });

  add("conviction", 3, "l19.t.conviction", [], function (c) {
    var bs = buyShare(c, "h1");
    if (bs === null) return K.miss(c.tapeOk === false ? "l19.e.nofeed" : "l19.e.notape");
    var t = tape(c, "buy");
    var bigShare = 0, tot = 0;
    t.forEach(function (x) { var u = n(x.usd) || 0; tot += u; if (u >= 1000) bigShare += u; });
    var wp = tot > 0 ? bigShare / tot * 100 : 0;
    var h = hold(c);
    var conc = h && h.t20 !== null ? h.t20 : null;
    var s = clamp(Math.round((bs - 50) * 1.6 + wp * 0.5 + (conc === null ? 0 : (30 - conc) * 0.7) + 30), 0, 100);
    return K.out([row("l19.l.conviction", s + "/100"), row("l19.l.buyshare", share(bs)), row("l19.l.whale", share(round(wp, 1)))],
      s >= 70 ? "l19.b.strong" : s >= 50 ? "l19.b.mixed" : "l19.b.weak", s >= 70 ? "safe" : s >= 50 ? "caution" : "danger");
  });

  /* =====================================================================
     SUITE 5 · SECURITY & CONTRACT GUARD
     ===================================================================== */
  add("t22", 4, "l19.t.t22", [], function (c) {
    if (c.t22 === null || c.t22 === undefined) return K.miss("l19.e.norug");
    if (!c.t22) return K.out([row("l19.l.program", "l19.v.spl"), row("l19.l.risk", "0/100")], "l19.b.clear", "safe");
    var r = n(c.t22Risk);
    if (r === null) return K.out([row("l19.l.program", "l19.v.t22x"), row("l19.l.risk", "—")], "l19.b.unknown", "unknown");
    var b = r <= 15 ? "l19.b.low" : r <= 45 ? "l19.b.medium" : "l19.b.high";
    return K.out([row("l19.l.program", "l19.v.t22x"), row("l19.l.risk", Math.round(r) + "/100"), row("l19.l.ext", String((c.ext || []).length))],
      b, r <= 15 ? "safe" : r <= 45 ? "caution" : "danger");
  });

  add("tfee", 4, "l19.t.tfee", [], function (c) {
    var f = n(c.tfeeBps);
    if (f === null) return K.miss("l19.e.norug");
    var per1k = round(f / 10000 * 1000, 2);
    var b = f === 0 ? "l19.b.clear" : f <= 100 ? "l19.b.low" : f <= 300 ? "l19.b.medium" : "l19.b.extreme";
    return K.out([row("l19.l.fee", (f / 100).toFixed(2) + "%"), row("l19.l.fee1k", usd(per1k))],
      b, f === 0 ? "safe" : f <= 100 ? "caution" : "danger");
  });

  add("pdelegate", 4, "l19.t.pdelegate", [], function (c) {
    if (!c.ext) return K.miss("l19.e.norug");
    var on = c.ext.indexOf("permanentDelegate") !== -1;
    return K.out([row("l19.l.flag", on ? "l19.v.present" : "l19.v.absent"), row("l19.l.risk", on ? "90/100" : "0/100")],
      on ? "l19.b.extreme" : "l19.b.clear", on ? "danger" : "safe");
  });

  add("nontransfer", 4, "l19.t.nontransfer", [], function (c) {
    if (!c.ext) return K.miss("l19.e.norug");
    var on = c.ext.indexOf("nonTransferable") !== -1;
    return K.out([row("l19.l.flag", on ? "l19.v.present" : "l19.v.absent"), row("l19.l.risk", on ? "100/100" : "0/100")],
      on ? "l19.b.extreme" : "l19.b.clear", on ? "danger" : "safe");
  });

  add("frozen", 4, "l19.t.frozen", [], function (c) {
    if (!c.ext) return K.miss("l19.e.norug");
    var on = c.ext.indexOf("defaultFrozen") !== -1 || c.ext.indexOf("defaultAccountState") !== -1;
    return K.out([row("l19.l.flag", on ? "l19.v.present" : "l19.v.absent"), row("l19.l.risk", on ? "70/100" : "0/100")],
      on ? "l19.b.high" : "l19.b.clear", on ? "danger" : "safe");
  });

  add("closeauth", 4, "l19.t.closeauth", [], function (c) {
    if (c.closeAuth === null || c.closeAuth === undefined) return K.miss("l19.e.norug");
    return K.out([row("l19.l.close", c.closeAuth ? "l19.v.held" : "l19.v.none"), row("l19.l.risk", c.closeAuth ? "55/100" : "0/100")],
      c.closeAuth ? "l19.b.medium" : "l19.b.clear", c.closeAuth ? "caution" : "safe");
  });

  add("honeypot", 4, "l19.t.honeypot", [], function (c) {
    var fz = c.freezeAuth, fee = n(c.tfeeBps), hook = (c.ext || []).indexOf("transferHook") !== -1;
    if (fz === null || fz === undefined) return K.miss("l19.e.norug");
    var s = 0;
    if (fz) s += 40;
    if (fee !== null && fee > 500) s += 35; else if (fee !== null && fee > 100) s += 15;
    if (hook) s += 25;
    if ((c.ext || []).indexOf("nonTransferable") !== -1) s += 60;
    s = clamp(s, 0, 100);
    return K.out([row("l19.l.sellpath", s >= 60 ? "l19.v.blocked" : s >= 25 ? "l19.v.risky" : "l19.v.openpath"), row("l19.l.risk", Math.round(s) + "/100")],
      s >= 60 ? "l19.b.extreme" : s >= 25 ? "l19.b.high" : "l19.b.clear", s >= 60 ? "danger" : s >= 25 ? "caution" : "safe");
  });

  add("slippage", 4, "l19.t.slippage", [], function (c) {
    var i = c.liq !== null && c.liq !== undefined ? impact(1000, c.liq) : null;
    if (i === null) return K.miss("l19.e.noliquid");
    var fee = n(c.tfeeBps) !== null ? c.tfeeBps / 100 : 0;
    var total = round(i * 2 + fee, 2);
    var b = total <= 1 ? "l19.b.low" : total <= 3 ? "l19.b.medium" : total <= 8 ? "l19.b.high" : "l19.b.extreme";
    return K.out([row("l19.l.impact", share(i, 2)), row("l19.l.fee", fee.toFixed(2) + "%"), row("l19.l.total", share(total, 2))],
      b, total <= 1 ? "safe" : total <= 3 ? "caution" : "danger");
  });

  add("rugscore", 4, "l19.t.rugscore", [], function (c) {
    var parts = [], s = 0, read = 0;
    function add2(v, w) { if (v === null || v === undefined) return; read += 1; s += v * w; parts.push(v); }
    add2(c.rugged === true ? 1 : c.rugged === false ? 0 : null, 50);
    add2(c.mintAuth === true ? 1 : c.mintAuth === false ? 0 : null, 20);
    add2(c.freezeAuth === true ? 1 : c.freezeAuth === false ? 0 : null, 15);
    var lp = n(c.lpLockedPct);
    add2(lp === null ? null : lp >= 90 ? 0 : lp >= 50 ? 0.4 : 0.8, 10);
    var h = hold(c);
    add2(h && h.t20 !== null ? clamp((h.t20 - 20) / 60, 0, 1) : null, 15);
    if (!read) return K.miss("l19.e.norug");
    var risk = Math.round(clamp(50 + s - 12, 0, 100));
    var b = risk <= 25 ? "l19.b.low" : risk <= 50 ? "l19.b.medium" : risk <= 75 ? "l19.b.high" : "l19.b.extreme";
    return K.out([row("l19.l.risk", risk + "/100"), row("l19.l.reads", String(read) + "/5")],
      b, risk <= 25 ? "safe" : risk <= 50 ? "caution" : "danger");
  });

  add("gate", 4, "l19.t.gate", [], function (c) {
    var rows = [], pass = 0, warn = 0, fail = 0, unk = 0;
    function put(k, state, v) {
      rows.push({ k: k, v: v, st: state });
      if (state === "pass") pass += 1; else if (state === "warn") warn += 1; else if (state === "fail") fail += 1; else unk += 1;
    }
    put("l19.l.mint", c.mintAuth === true ? "fail" : c.mintAuth === false ? "pass" : "unknown", c.mintAuth === true ? "l19.v.open" : c.mintAuth === false ? "l19.v.revoked" : "—");
    put("l19.l.freeze", c.freezeAuth === true ? "fail" : c.freezeAuth === false ? "pass" : "unknown", c.freezeAuth === true ? "l19.v.open" : c.freezeAuth === false ? "l19.v.revoked" : "—");
    var lp = n(c.lpLockedPct);
    put("l19.l.lp", lp === null ? "unknown" : lp >= 90 ? "pass" : lp >= 50 ? "warn" : "fail", lp === null ? "—" : share(lp));
    var h = hold(c);
    put("l19.l.top20", !h || h.t20 === null ? "unknown" : h.t20 <= 20 ? "pass" : h.t20 <= 35 ? "warn" : "fail", h && h.t20 !== null ? share(h.t20) : "—");
    var i = c.liq !== null && c.liq !== undefined ? impact(1000, c.liq) : null;
    put("l19.l.i1k", i === null ? "unknown" : i <= 0.5 ? "pass" : i <= 2 ? "warn" : "fail", i === null ? "—" : share(i, 2));
    put("l19.l.t22", c.t22 === null || c.t22 === undefined ? "unknown" : c.t22 ? (n(c.t22Risk) !== null && c.t22Risk <= 15 ? "pass" : "warn") : "pass", c.t22 === null || c.t22 === undefined ? "—" : c.t22 ? "l19.v.t22x" : "l19.v.spl");
    if (unk === rows.length) return K.miss("l19.e.norug");
    var verdict = fail ? "fail" : unk >= 2 ? "unknown" : warn >= 2 || unk === 1 ? "warn" : "pass";
    return K.out(rows, "l19.b." + (verdict === "pass" ? "clear" : verdict === "warn" ? "medium" : verdict === "fail" ? "extreme" : "unknown"),
      verdict === "pass" ? "safe" : verdict === "warn" ? "caution" : verdict === "fail" ? "danger" : "unknown");
  });

  /* =====================================================================
     SUITE 6 · TRADING & EXECUTION MATH
     ===================================================================== */
  function fv(a, k) { return n(a[k]); }
  add("kelly", 5, "l19.t.kelly", [{ k: "l19.f.winrate", def: 55 }, { k: "l19.f.payoff", def: 2 }, { k: "l19.f.budget", def: 1000 }], function (c, a) {
    var w = fv(a, "l19.f.winrate"), r = fv(a, "l19.f.payoff"), b = fv(a, "l19.f.budget");
    if (w === null || r === null || r <= 0) return K.miss("l19.e.noinput");
    var p = w > 1 ? w / 100 : w;
    var k = p - (1 - p) / r;
    if (k <= 0) return K.out([row("l19.l.kelly", "0%"), row("l19.l.half", "0%"), row("l19.l.note", "l19.v.noedge")], "l19.b.none", "danger");
    var half = k / 2;
    return K.out([row("l19.l.kelly", share(k * 100)), row("l19.l.half", share(half * 100)),
      row("l19.l.size", b === null ? "—" : usd(b * half))], k >= 0.25 ? "l19.b.high" : k >= 0.1 ? "l19.b.medium" : "l19.b.low",
      k >= 0.25 ? "caution" : "neutral");
  });

  add("rr", 5, "l19.t.rr", [{ k: "l19.f.entry", def: 0.001 }, { k: "l19.f.stop", def: 0.0008 }, { k: "l19.f.target", def: 0.002 }], function (c, a) {
    var e = fv(a, "l19.f.entry"), s = fv(a, "l19.f.stop"), t = fv(a, "l19.f.target");
    if (e === null || s === null || t === null || e <= 0) return K.miss("l19.e.noinput");
    var risk = e - s, rew = t - e;
    if (risk <= 0) return K.out([row("l19.l.rr", "—"), row("l19.l.note", "l19.v.badstop")], "l19.b.none", "danger");
    var rr = rew / risk;
    var need = 1 / (1 + rr) * 100;
    return K.out([row("l19.l.rr", rr.toFixed(2) + ":1"), row("l19.l.riskpct", share(risk / e * 100, 2)),
      row("l19.l.rewardpct", share(rew / e * 100, 2)), row("l19.l.winneed", share(need))],
      rr >= 3 ? "l19.b.strong" : rr >= 1.5 ? "l19.b.ok" : "l19.b.weak", rr >= 3 ? "safe" : rr >= 1.5 ? "caution" : "danger");
  });

  add("stop", 5, "l19.t.stop", [{ k: "l19.f.entry", def: 0.001 }, { k: "l19.f.riskpct", def: 15 }], function (c, a) {
    var e = fv(a, "l19.f.entry"), r = fv(a, "l19.f.riskpct");
    if (e === null || r === null || r <= 0 || r >= 100) return K.miss("l19.e.noinput");
    var s = e * (1 - r / 100);
    var atr = n(c.atrPct);
    var wide = atr !== null && atr > r ? "l19.v.insideatr" : "l19.v.outsideatr";
    return K.out([row("l19.l.stop", price(s)), row("l19.l.drop", share(r)), row("l19.l.atr", atr === null ? "—" : share(atr)), row("l19.l.note", wide)],
      atr !== null && atr > r ? "l19.b.tight" : "l19.b.ok", atr !== null && atr > r ? "danger" : "neutral");
  });

  add("ladder", 5, "l19.t.ladder", [{ k: "l19.f.entry", def: 0.001 }, { k: "l19.f.budget", def: 1000 }], function (c, a) {
    var e = fv(a, "l19.f.entry"), b = fv(a, "l19.f.budget");
    if (e === null || e <= 0) return K.miss("l19.e.noinput");
    var lots = b === null ? null : [b * 0.25, b * 0.3, b * 0.25, b * 0.2];
    return K.out([
      row("l19.l.t2", price(e * 2)), row("l19.l.t5", price(e * 5)), row("l19.l.t10", price(e * 10)),
      row("l19.l.trim", lots === null ? "—" : usd(lots[0] * 2))
    ], "l19.b.ok", "neutral");
  });

  add("breakeven", 5, "l19.t.breakeven", [{ k: "l19.f.entry", def: 0.001 }, { k: "l19.f.fees", def: 60 }, { k: "l19.f.slip", def: 50 }], function (c, a) {
    var e = fv(a, "l19.f.entry"), f = fv(a, "l19.f.fees"), sl = fv(a, "l19.f.slip");
    if (e === null || e <= 0) return K.miss("l19.e.noinput");
    var bb = (f || 0) / 100, ss = (sl || 0) / 100;
    var net = e * (1 + ss / 100) / (1 - bb / 100 - ss / 100);
    var p = (net / e - 1) * 100;
    return K.out([row("l19.l.breakeven", price(net)), row("l19.l.move", pc(p)), row("l19.l.cost", share(bb + ss, 2))],
      p <= 1 ? "l19.b.low" : p <= 3 ? "l19.b.medium" : "l19.b.high", "neutral");
  });

  add("il", 5, "l19.t.il", [{ k: "l19.f.ratio", def: 2 }], function (c, a) {
    var r = fv(a, "l19.f.ratio");
    if (r === null || r <= 0) return K.miss("l19.e.noinput");
    function ilAt(k) { return (2 * Math.sqrt(k) / (1 + k) - 1) * 100; }
    return K.out([row("l19.l.il2", share(ilAt(r), 2)), row("l19.l.il5", share(ilAt(5), 2)), row("l19.l.ilDown", share(ilAt(1 / r), 2))],
      "l19.b.medium", "neutral");
  });

  add("dca", 5, "l19.t.dca", [{ k: "l19.f.budget", def: 1000 }, { k: "l19.f.tranches", def: 4 }, { k: "l19.f.drop", def: 8 }], function (c, a) {
    var b = fv(a, "l19.f.budget"), tr = fv(a, "l19.f.tranches"), d = fv(a, "l19.f.drop");
    var px = n(c.price);
    if (b === null || tr === null || d === null || tr < 2 || px === null) return K.miss("l19.e.noinput");
    var step = d / 100, tot = 0, tokens = 0;
    for (var i = 0; i < tr; i += 1) { var p = px * Math.pow(1 - step, i); tot += p; tokens += (b / tr) / p; }
    var avg = b / tokens;
    return K.out([row("l19.l.avgEntry", price(avg)), row("l19.l.discount", share((1 - avg / px) * 100, 2)),
      row("l19.l.tokens", int(tokens)), row("l19.l.last", price(px * Math.pow(1 - step, tr - 1)))],
      "l19.b.ok", "neutral");
  });

  add("partial", 5, "l19.t.partial", [{ k: "l19.f.position", def: 1000 }, { k: "l19.f.sold", def: 50 }, { k: "l19.f.ratio", def: 3 }], function (c, a) {
    var p = fv(a, "l19.f.position"), s = fv(a, "l19.f.sold"), r = fv(a, "l19.f.ratio");
    if (p === null || s === null || r === null) return K.miss("l19.e.noinput");
    var left = p * (1 - s / 100);
    return K.out([row("l19.l.remaining", usd(left)), row("l19.l.left", share(100 - s)),
      row("l19.l.value", usd(left * r)), row("l19.l.banked", usd(p * (s / 100) * r))],
      "l19.b.ok", "neutral");
  });

  add("maxorder", 5, "l19.t.maxorder", [{ k: "l19.f.liqin", def: "" }, { k: "l19.f.maximp", def: 2 }], function (c, a) {
    var l = fv(a, "l19.f.liqin"); if (l === null) l = n(c.liq);
    var m = fv(a, "l19.f.maximp");
    if (l === null || l <= 0 || m === null || m <= 0 || m >= 100) return K.miss("l19.e.noliquid");
    var max = (l / 2) * (m / 100) / (1 - m / 100);
    return K.out([row("l19.l.maxOrder", usd(max)), row("l19.l.impact", share(m)), row("l19.l.liq", usd(l))],
      m <= 1 ? "l19.b.low" : m <= 3 ? "l19.b.medium" : "l19.b.high", "neutral");
  });

  add("priority", 5, "l19.t.priority", [{ k: "l19.f.fee", def: 10000 }, { k: "l19.f.cu", def: 200000 }, { k: "l19.f.solprice", def: "" }], function (c, a) {
    var f = fv(a, "l19.f.fee"), cu = fv(a, "l19.f.cu"), sp = fv(a, "l19.f.solprice");
    if (sp === null) sp = n(c.solPrice);
    if (f === null || cu === null || cu <= 0) return K.miss("l19.e.noinput");
    var sol = f * cu / 1e6 / 1e9;
    var cost = sp === null ? null : sol * sp;
    return K.out([row("l19.l.fee", f + " µLam"), row("l19.l.cost", usd(cost)), row("l19.l.costpct", cost === null ? "—" : share(cost / 100 * 100, 3))],
      cost === null ? "l19.b.unknown" : cost <= 0.2 ? "l19.b.low" : cost <= 1 ? "l19.b.medium" : "l19.b.high",
      cost === null ? "unknown" : "neutral");
  });

  /* =====================================================================
     SUITE 7 · VALUATION & MCAP TARGETS
     ===================================================================== */
  add("fdv", 6, "l19.t.fdv", [], function (c) {
    var m = n(c.mcap), f = n(c.fdv);
    if (m === null || f === null || f <= 0) return K.miss("l19.e.nofdv");
    var g = round((f - m) / f * 100, 2);
    return K.out([row("l19.l.fdv", usd(f)), row("l19.l.mcap", usd(m)), row("l19.l.gap", share(g))],
      g <= 5 ? "l19.b.low" : g <= 25 ? "l19.b.medium" : g <= 60 ? "l19.b.high" : "l19.b.extreme",
      g <= 5 ? "safe" : g <= 25 ? "caution" : "danger");
  });

  add("targets", 6, "l19.t.targets", [], function (c) {
    var p = n(c.price), m = n(c.mcap);
    if (p === null || p <= 0) return K.miss("l19.e.noprice");
    return K.out([
      row("l19.l.t2", price(p * 2)), row("l19.l.t5", price(p * 5)), row("l19.l.t10", price(p * 10)),
      row("l19.l.t50", price(p * 50)), row("l19.l.t100", price(p * 100)), row("l19.l.mcap10", m === null ? "—" : usd(m * 10))
    ], "l19.b.ok", "neutral");
  });

  function vs(c, name, key) {
    var peer = c.peers && n(c.peers[key]);
    var m = n(c.mcap);
    if (peer === null || peer === undefined || m === null || m <= 0) return K.miss("l19.e.nopeer");
    var r = m / peer;
    var to = peer / m;
    var b = r >= 1 ? "l19.b.above" : r >= 0.3 ? "l19.b.near" : "l19.b.below";
    return K.out([row("l19.l.mcap", usd(m)), row("l19.l.peer", usd(peer)),
      row("l19.l.ratio", r >= 0.01 ? r.toFixed(3) + "×" : (r * 100).toFixed(3) + "%"),
      row("l19.l.to", to >= 100 ? Math.round(to).toLocaleString("en-US") + "×" : to.toFixed(1) + "×")],
      b, r >= 1 ? "caution" : "neutral");
  }
  add("vsbonk", 6, "l19.t.vsbonk", [], function (c) { return vs(c, "BONK", "BONK"); });
  add("vswif", 6, "l19.t.vswif", [], function (c) { return vs(c, "WIF", "WIF"); });
  add("vspopcat", 6, "l19.t.vspopcat", [], function (c) { return vs(c, "POPCAT", "POPCAT"); });

  add("bonding", 6, "l19.t.bonding", [], function (c) {
    var m = n(c.mcap);
    if (!c.pump) return K.miss("l19.e.nopump");
    if (m === null) return K.miss("l19.e.nomcap");
    var pct = clamp(round(m / 69000 * 100, 1), 0, 100);
    return K.out([row("l19.l.progress", share(pct)), row("l19.l.mcap", usd(m)), row("l19.l.goal", usd(69000))],
      pct >= 95 ? "l19.b.near" : pct >= 60 ? "l19.b.mid" : "l19.b.early", pct >= 95 ? "caution" : "neutral");
  });

  add("gradgap", 6, "l19.t.gradgap", [], function (c) {
    var m = n(c.mcap);
    if (!c.pump) return K.miss("l19.e.nopump");
    if (m === null) return K.miss("l19.e.nomcap");
    var gap = Math.max(0, 69000 - m);
    return K.out([row("l19.l.gap", usd(gap)), row("l19.l.move", share(gap / m * 100, 1)), row("l19.l.mcap", usd(m))],
      gap === 0 ? "l19.b.done" : gap < 15000 ? "l19.b.near" : "l19.b.far", gap === 0 ? "safe" : "neutral");
  });

  add("per100", 6, "l19.t.per100", [{ k: "l19.f.amount", def: 100 }], function (c, a) {
    var p = n(c.price), amt = fv(a, "l19.f.amount");
    if (p === null || p <= 0 || amt === null) return K.miss("l19.e.noprice");
    var tok = amt / p;
    return K.out([row("l19.l.tokens", int(tok)), row("l19.l.amount", usd(amt)), row("l19.l.price", price(p))],
      "l19.b.ok", "neutral");
  });

  add("dilution", 6, "l19.t.dilution", [{ k: "l19.f.months", def: 12 }], function (c, a) {
    var m = n(c.mcap), f = n(c.fdv), mo = fv(a, "l19.f.months");
    if (m === null || f === null || mo === null || mo <= 0) return K.miss("l19.e.nofdv");
    var extra = Math.max(0, f - m);
    var per = round(extra / mo, 0);
    var yr = m > 0 ? round(extra / m * 100, 1) : null;
    return K.out([row("l19.l.dilution", share(yr)), row("l19.l.monthly", usd(per)), row("l19.l.overhang", usd(extra))],
      yr === null ? "l19.b.unknown" : yr <= 10 ? "l19.b.low" : yr <= 50 ? "l19.b.medium" : "l19.b.high",
      yr === null ? "unknown" : yr <= 10 ? "safe" : yr <= 50 ? "caution" : "danger");
  });

  add("fair", 6, "l19.t.fair", [], function (c) {
    var m = n(c.mcap), l = n(c.liq), v = n(c.vol && c.vol.h24);
    if (m === null || l === null || m <= 0) return K.miss("l19.e.nomcap");
    var lm = l / m * 100;
    var turn = v !== null && m > 0 ? v / m : null;
    var score = clamp(Math.round(lm * 4 + (turn === null ? 0 : Math.min(turn, 3) * 10)), 0, 100);
    var lo = m * (1 - (100 - score) / 300), hi = m * (1 + score / 300);
    return K.out([row("l19.l.fair", usd(lo) + " – " + usd(hi)), row("l19.l.value", score + "/100"), row("l19.l.mcap", usd(m))],
      score >= 60 ? "l19.b.cheap" : score >= 35 ? "l19.b.fairp" : "l19.b.rich",
      score >= 60 ? "safe" : score >= 35 ? "neutral" : "caution");
  });

  /* =====================================================================
     SUITE 8 · SOLANA NETWORK & MICROSTRUCTURE
     ===================================================================== */
  function net(c) { return (c && c.net) || {}; }
  add("tps", 7, "l19.t.tps", [], function (c) {
    var v = n(net(c).tps);
    if (v === null) return K.miss("l19.e.nonet");
    var b = v >= 3000 ? "l19.b.congested" : v >= 2000 ? "l19.b.busy" : v >= 900 ? "l19.b.normal" : "l19.b.quiet";
    return K.out([row("l19.l.tps", int(v)), row("l19.l.load", b === "l19.b.congested" ? "l19.v.heavy" : b === "l19.b.busy" ? "l19.v.hi" : "l19.v.lo")],
      b, v >= 3000 ? "danger" : v >= 2000 ? "caution" : "safe");
  });

  add("slot", 7, "l19.t.slot", [], function (c) {
    var v = n(net(c).slotMs);
    if (v === null) return K.miss("l19.e.nonet");
    var b = v <= 450 ? "l19.b.normal" : v <= 700 ? "l19.b.busy" : "l19.b.congested";
    return K.out([row("l19.l.slot", Math.round(v) + "ms"), row("l19.l.load", b === "l19.b.normal" ? "l19.v.lo" : "l19.v.hi")],
      b, v <= 450 ? "safe" : v <= 700 ? "caution" : "danger");
  });

  add("pfee", 7, "l19.t.pfee", [{ k: "l19.f.cu", def: 200000 }], function (c, a) {
    var w = net(c), cu = fv(a, "l19.f.cu");
    if (n(w.p50) === null || cu === null) return K.miss("l19.e.nonet");
    function sol(f) { return f * cu / 1e6 / 1e9; }
    return K.out([row("l19.l.p50", n(w.p50) + " µLam"), row("l19.l.p75", n(w.p75) + " µLam"), row("l19.l.p90", n(w.p90) + " µLam"),
      row("l19.l.cost", sol(n(w.p50)).toFixed(6) + " SOL")], "l19.b.normal", "neutral");
  });

  add("cu", 7, "l19.t.cu", [{ k: "l19.f.cu", def: 200000 }], function (c, a) {
    var w = net(c), cu = fv(a, "l19.f.cu"), sp = n(c.solPrice);
    if (n(w.p50) === null || cu === null) return K.miss("l19.e.nonet");
    var sol = n(w.p50) * cu / 1e6 / 1e9;
    return K.out([row("l19.l.cu", int(cu)), row("l19.l.sol", sol.toFixed(6)), row("l19.l.cost", sp === null ? "—" : usd(sol * sp))],
      "l19.b.normal", "neutral");
  });

  add("congestion", 7, "l19.t.congestion", [], function (c) {
    var w = net(c), a = n(w.p50), b = n(w.p90);
    if (a === null || b === null || a <= 0) return K.miss("l19.e.nonet");
    var x = round(b / a, 2);
    return K.out([row("l19.l.mult", x + "×"), row("l19.l.p50", a + " µLam"), row("l19.l.p90", b + " µLam")],
      x >= 6 ? "l19.b.extreme" : x >= 3 ? "l19.b.high" : x >= 1.5 ? "l19.b.medium" : "l19.b.low",
      x >= 6 ? "danger" : x >= 3 ? "caution" : "safe");
  });

  add("jito", 7, "l19.t.jito", [{ k: "l19.f.tip", def: "" }], function (c, a) {
    var tip = fv(a, "l19.f.tip"); if (tip === null) tip = n(net(c).jitoTip);
    var sp = n(c.solPrice);
    if (tip === null) return K.miss("l19.e.nojito");
    return K.out([row("l19.l.jito", tip.toFixed(5) + " SOL"), row("l19.l.cost", sp === null ? "—" : usd(tip * sp))],
      tip <= 0.001 ? "l19.b.low" : tip <= 0.01 ? "l19.b.medium" : "l19.b.high", "neutral");
  });

  add("density", 7, "l19.t.density", [], function (c) {
    var w = net(c), t = n(w.txPerSlot);
    if (t === null) return K.miss("l19.e.nonet");
    return K.out([row("l19.l.density", t.toFixed(1)), row("l19.l.load", t >= 1200 ? "l19.v.heavy" : t >= 700 ? "l19.v.hi" : "l19.v.lo")],
      t >= 1200 ? "l19.b.congested" : t >= 700 ? "l19.b.busy" : "l19.b.normal",
      t >= 1200 ? "danger" : t >= 700 ? "caution" : "safe");
  });

  add("rpc", 7, "l19.t.rpc", [], function (c) {
    var v = n(net(c).rpcMs);
    if (v === null) return K.miss("l19.e.nonet");
    return K.out([row("l19.l.latency", Math.round(v) + "ms")],
      v <= 250 ? "l19.b.low" : v <= 600 ? "l19.b.medium" : "l19.b.high",
      v <= 250 ? "safe" : v <= 600 ? "caution" : "danger");
  });

  add("confirm", 7, "l19.t.confirm", [], function (c) {
    var w = net(c), s = n(w.slotMs), l = n(w.rpcMs);
    if (s === null) return K.miss("l19.e.nonet");
    var pts = n(w.p90), p50 = n(w.p50);
    var extra = pts !== null && p50 !== null && p50 > 0 ? clamp(pts / p50, 1, 4) : 1;
    var ms = round(s * 2 * extra + (l || 0), 0);
    return K.out([row("l19.l.confirm", (ms / 1000).toFixed(1) + "s"), row("l19.l.slot", Math.round(s) + "ms")],
      ms <= 1500 ? "l19.b.low" : ms <= 3500 ? "l19.b.medium" : "l19.b.high",
      ms <= 1500 ? "safe" : ms <= 3500 ? "caution" : "danger");
  });

  add("load", 7, "l19.t.load", [], function (c) {
    var w = net(c), t = n(w.tps), s = n(w.slotMs), f = n(w.p90), l = n(w.rpcMs);
    if (t === null && s === null) return K.miss("l19.e.nonet");
    var sc = 100;
    if (t !== null) sc -= t >= 3500 ? 30 : t >= 2800 ? 18 : t >= 2000 ? 8 : 0;
    if (s !== null) sc -= s >= 700 ? 20 : s >= 500 ? 10 : 0;
    if (f !== null) sc -= f >= 50000 ? 20 : f >= 10000 ? 10 : 0;
    if (l !== null) sc -= l >= 800 ? 15 : l >= 400 ? 7 : 0;
    sc = clamp(sc, 0, 100);
    var g = sc >= 90 ? "S" : sc >= 80 ? "A" : sc >= 70 ? "B" : sc >= 60 ? "C" : sc >= 45 ? "D" : "F";
    return K.out([row("l19.l.grade", g), row("l19.l.score", sc + "/100"), row("l19.l.tps", t === null ? "—" : int(t))],
      sc >= 80 ? "l19.b.clear" : sc >= 60 ? "l19.b.medium" : "l19.b.extreme",
      sc >= 80 ? "safe" : sc >= 60 ? "caution" : "danger");
  });

  /* =====================================================================
     SUITE 9 · PORTFOLIO & RISK CONTROL
     ===================================================================== */
  add("drawdown", 8, "l19.t.drawdown", [{ k: "l19.f.budget", def: 1000 }, { k: "l19.f.ddpct", def: 25 }, { k: "l19.f.riskpct", def: 2 }], function (c, a) {
    var b = fv(a, "l19.f.budget"), d = fv(a, "l19.f.ddpct"), r = fv(a, "l19.f.riskpct");
    if (b === null || d === null || r === null || r <= 0) return K.miss("l19.e.noinput");
    var risk = b * r / 100;
    var stop = risk / (b * d / 100) * 100;
    return K.out([row("l19.l.dd", usd(b * d / 100)), row("l19.l.risk", usd(risk)), row("l19.l.stop", share(stop, 2))],
      d <= 10 ? "l19.b.low" : d <= 30 ? "l19.b.medium" : "l19.b.high", d <= 30 ? "neutral" : "caution");
  });

  add("heat", 8, "l19.t.heat", [{ k: "l19.f.position", def: 100 }, { k: "l19.f.portfolio", def: 1000 }, { k: "l19.f.riskpct", def: 2 }], function (c, a) {
    var p = fv(a, "l19.f.position"), t = fv(a, "l19.f.portfolio"), r = fv(a, "l19.f.riskpct");
    if (p === null || t === null || t <= 0) return K.miss("l19.e.noinput");
    var w = p / t * 100, hp = r === null ? null : w * r / 100;
    return K.out([row("l19.l.exposure", share(w)), row("l19.l.heat", hp === null ? "—" : share(hp)), row("l19.l.risk", usd(p * (r || 0) / 100))],
      w <= 10 ? "l19.b.low" : w <= 25 ? "l19.b.medium" : "l19.b.high", w <= 25 ? "neutral" : "caution");
  });

  add("corr", 8, "l19.t.corr", [], function (c) {
    var v = n(c.corr);
    if (v === null) return K.miss(c.candlesOk === false ? "l19.e.nofeed" : "l19.e.nocandles");
    return K.out([row("l19.l.corr", v.toFixed(2)), row("l19.l.beta", n(c.beta) === null ? "—" : n(c.beta).toFixed(2))],
      v >= 0.7 ? "l19.b.high" : v >= 0.35 ? "l19.b.medium" : "l19.b.low", "neutral");
  });

  add("beta", 8, "l19.t.beta", [{ k: "l19.f.position", def: 100 }], function (c, a) {
    var b = n(c.beta), p = fv(a, "l19.f.position");
    if (b === null) return K.miss(c.candlesOk === false ? "l19.e.nofeed" : "l19.e.nocandles");
    if (p === null) return K.miss("l19.e.noinput");
    var adj = Math.abs(b) < 0.05 ? p : p / Math.max(Math.abs(b), 0.05);
    return K.out([row("l19.l.beta", b.toFixed(2)), row("l19.l.position", usd(p)), row("l19.l.adj", usd(adj))],
      Math.abs(b) >= 2 ? "l19.b.high" : Math.abs(b) >= 1 ? "l19.b.medium" : "l19.b.low",
      Math.abs(b) >= 2 ? "caution" : "neutral");
  });

  add("atr", 8, "l19.t.atr", [], function (c) {
    var v = n(c.atrPct);
    if (v === null) return K.miss(c.candlesOk === false ? "l19.e.nofeed" : "l19.e.nocandles");
    return K.out([row("l19.l.atr", share(v)), row("l19.l.band", v <= 4 ? "l19.v.tight" : v <= 10 ? "l19.v.normal" : "l19.v.wide")],
      v <= 4 ? "l19.b.low" : v <= 10 ? "l19.b.medium" : "l19.b.high",
      v <= 4 ? "safe" : v <= 10 ? "caution" : "danger");
  });

  add("sharpe", 8, "l19.t.sharpe", [], function (c) {
    var r = c.returns;
    if (!r || r.length < 8) return K.miss(c.candlesOk === false ? "l19.e.nofeed" : "l19.e.nocandles");
    var mu = mean(r), sd = stdev(r);
    if (mu === null || sd === null || sd <= 0) return K.miss(c.candlesOk === false ? "l19.e.nofeed" : "l19.e.nocandles");
    var sh = mu / sd * Math.sqrt(24);
    return K.out([row("l19.l.sharpe", sh.toFixed(2)), row("l19.l.hourly", share(mu * 100, 2)), row("l19.l.vol", share(sd * 100, 2))],
      sh >= 1 ? "l19.b.strong" : sh >= 0.3 ? "l19.b.mixed" : "l19.b.weak",
      sh >= 1 ? "safe" : sh >= 0.3 ? "caution" : "danger");
  });

  add("var", 8, "l19.t.var", [{ k: "l19.f.position", def: 100 }], function (c, a) {
    var p = fv(a, "l19.f.position"), r = c.returns;
    if (p === null) return K.miss("l19.e.noinput");
    if (!r || r.length < 8) return K.miss(c.candlesOk === false ? "l19.e.nofeed" : "l19.e.nocandles");
    var sd = stdev(r);
    if (sd === null) return K.miss(c.candlesOk === false ? "l19.e.nofeed" : "l19.e.nocandles");
    var v = 1.645 * sd * p;
    return K.out([row("l19.l.var", usd(v)), row("l19.l.vol", share(sd * 100, 2)), row("l19.l.position", usd(p))],
      v / p <= 0.08 ? "l19.b.low" : v / p <= 0.2 ? "l19.b.medium" : "l19.b.high",
      v / p <= 0.08 ? "safe" : v / p <= 0.2 ? "caution" : "danger");
  });

  add("exposure", 8, "l19.t.exposure", [{ k: "l19.f.position", def: 100 }, { k: "l19.f.portfolio", def: 1000 }, { k: "l19.f.cap", def: 20 }], function (c, a) {
    var p = fv(a, "l19.f.position"), t = fv(a, "l19.f.portfolio"), cap = fv(a, "l19.f.cap");
    if (p === null || t === null || t <= 0 || cap === null) return K.miss("l19.e.noinput");
    var w = p / t * 100;
    var over = w > cap;
    return K.out([row("l19.l.exposure", share(w)), row("l19.l.cap", share(cap)), row("l19.l.status", over ? "l19.v.over" : "l19.v.inside")],
      over ? "l19.b.high" : "l19.b.ok", over ? "danger" : "safe");
  });

  add("rebalance", 8, "l19.t.rebalance", [{ k: "l19.f.portfolio", def: 1000 }, { k: "l19.f.current", def: 30 }, { k: "l19.f.targetw", def: 20 }], function (c, a) {
    var t = fv(a, "l19.f.portfolio"), cu = fv(a, "l19.f.current"), tw = fv(a, "l19.f.targetw");
    if (t === null || cu === null || tw === null) return K.miss("l19.e.noinput");
    var d = (tw - cu) / 100 * t;
    return K.out([row("l19.l.rebalance", usd(d)), row("l19.l.current", share(cu)), row("l19.l.target", share(tw))],
      Math.abs(tw - cu) <= 2 ? "l19.b.ok" : Math.abs(tw - cu) <= 10 ? "l19.b.medium" : "l19.b.high",
      Math.abs(tw - cu) <= 2 ? "safe" : "neutral");
  });

  add("emergency", 8, "l19.t.emergency", [{ k: "l19.f.position", def: 100 }, { k: "l19.f.slip", def: 50 }], function (c, a) {
    var p = fv(a, "l19.f.position"), sl = fv(a, "l19.f.slip");
    var l = n(c.liq);
    if (p === null) return K.miss("l19.e.noinput");
    if (l === null || l <= 0) return K.miss("l19.e.noliquid");
    var i = impact(p, l);
    if (i === null) return K.miss("l19.e.noliquid");
    var cost = p * (i / 100) + p * ((sl || 0) / 100);
    return K.out([row("l19.l.exit", usd(cost)), row("l19.l.impact", share(i, 2)), row("l19.l.left", usd(p - cost))],
      i <= 1 ? "l19.b.low" : i <= 5 ? "l19.b.medium" : "l19.b.high",
      i <= 1 ? "safe" : i <= 5 ? "caution" : "danger");
  });

  /* =====================================================================
     SUITE 10 · EXPORT, ALERTS & BENCHMARKS
     ===================================================================== */
  function summary(c) {
    if (!c || !c.symbol) return null;
    return {
      ca: c.ca, symbol: c.symbol, price: n(c.price), mcap: n(c.mcap), fdv: n(c.fdv),
      liq: n(c.liq), vol24: n(c.vol && c.vol.h24), chg24: n(c.chg && c.chg.h24),
      top20: n(c.top20), lp: n(c.lpLockedPct), mint: c.mintAuth, freeze: c.freezeAuth,
      ageH: n(c.ageH), readAt: new Date().toISOString()
    };
  }
  add("json", 9, "l19.t.json", [], function (c) {
    var s = summary(c);
    if (!s) return K.miss("l19.e.notoken");
    var text = JSON.stringify({ token: s, tool: "AutoCat Live 20", build: "2026-12-08-live20a" }, null, 2);
    return K.out([row("l19.l.fields", String(Object.keys(s).length)), row("l19.l.size", int(text.length) + " B"),
      row("l19.l.symbol", s.symbol)], "l19.b.ok", "neutral", text, "json");
  });

  add("markdown", 9, "l19.t.markdown", [], function (c) {
    var s = summary(c);
    if (!s) return K.miss("l19.e.notoken");
    var L = [];
    L.push("# " + s.symbol + " — AutoCat Live 19 brief");
    L.push("");
    L.push("| Metric | Value |");
    L.push("| --- | --- |");
    L.push("| CA | `" + s.ca + "` |");
    L.push("| Price | " + price(s.price) + " |");
    L.push("| Market cap | " + usd(s.mcap) + " |");
    L.push("| Liquidity | " + usd(s.liq) + " |");
    L.push("| 24h volume | " + usd(s.vol24) + " |");
    L.push("| 24h move | " + pc(s.chg24) + " |");
    L.push("| Top-20 | " + share(s.top20) + " |");
    L.push("| LP locked | " + share(s.lp) + " |");
    L.push("| Mint / freeze | " + (s.mint ? "open" : "revoked") + " / " + (s.freeze ? "open" : "revoked") + " |");
    L.push("");
    L.push("_Read-only, free public feeds. Not financial advice._");
    var text = L.join("\n");
    return K.out([row("l19.l.lines", String(L.length)), row("l19.l.size", int(text.length) + " B"),
      row("l19.l.symbol", s.symbol)], "l19.b.ok", "neutral", text, "md");
  });

  add("csv", 9, "l19.t.csv", [], function (c) {
    var s = summary(c);
    if (!s) return K.miss("l19.e.notoken");
    var head = ["symbol", "ca", "price", "mcap", "fdv", "liq", "vol24", "chg24", "top20", "lp", "mint", "freeze", "ageH"];
    var vals = [s.symbol, s.ca, s.price, s.mcap, s.fdv, s.liq, s.vol24, s.chg24, s.top20, s.lp,
      s.mint === null ? "" : s.mint, s.freeze === null ? "" : s.freeze, s.ageH];
    var text = head.join(",") + "\n" + vals.map(function (v) { return v === null || v === undefined ? "" : String(v); }).join(",");
    return K.out([row("l19.l.header", String(head.length)), row("l19.l.size", int(text.length) + " B"),
      row("l19.l.symbol", s.symbol)], "l19.b.ok", "neutral", text, "csv");
  });

  add("card", 9, "l19.t.card", [], function (c) {
    var s = summary(c);
    if (!s) return K.miss("l19.e.notoken");
    var text = "🐱 AutoCat · " + s.symbol + "\n" + price(s.price) + " · " + usd(s.mcap) + " cap · " + usd(s.liq) + " liq\n24h " + pc(s.chg24) + " · vol " + usd(s.vol24) + "\nfree read at autocatsol.com";
    return K.out([row("l19.l.size", int(text.length) + " B"), row("l19.l.symbol", s.symbol)],
      "l19.b.ok", "neutral", text, "card");
  });

  add("alertprice", 9, "l19.t.alertprice", [{ k: "l19.f.movepct", def: 25 }, { k: "l19.f.dir", def: "up" }], function (c, a) {
    var p = n(c.price), m = fv(a, "l19.f.movepct"), d = String(a["l19.f.dir"] || "up");
    if (p === null || p <= 0 || m === null) return K.miss("l19.e.noprice");
    var lvl = d === "down" ? p * (1 - m / 100) : p * (1 + m / 100);
    var text = "alert when " + (c.symbol || "token") + " " + (d === "down" ? "falls to " : "reaches ") + price(lvl);
    return K.out([row("l19.l.trigger", price(lvl)), row("l19.l.move", share(m)), row("l19.l.price", price(p))],
      "l19.b.ok", "neutral", text, "alert");
  });

  add("alertvol", 9, "l19.t.alertvol", [{ k: "l19.f.mult", def: 3 }], function (c, a) {
    var v = n(c.vol && c.vol.h24), x = fv(a, "l19.f.mult");
    if (v === null || v <= 0 || x === null) return K.miss("l19.e.novol");
    var hourly = v / 24;
    var lvl = hourly * x;
    return K.out([row("l19.l.trigger", usd(lvl)), row("l19.l.avg", usd(hourly)), row("l19.l.mult", x + "×")],
      "l19.b.ok", "neutral", "export");
  });

  add("alertwhale", 9, "l19.t.alertwhale", [{ k: "l19.f.poolpct", def: 2 }], function (c, a) {
    var l = n(c.liq), p = fv(a, "l19.f.poolpct");
    if (l === null || l <= 0 || p === null) return K.miss("l19.e.noliquid");
    var lvl = l * p / 100;
    return K.out([row("l19.l.trigger", usd(lvl)), row("l19.l.liq", usd(l)), row("l19.l.poolpct", share(p))],
      "l19.b.ok", "neutral", "export");
  });

  add("alertliq", 9, "l19.t.alertliq", [{ k: "l19.f.droppct", def: 30 }], function (c, a) {
    var l = n(c.liq), d = fv(a, "l19.f.droppct");
    if (l === null || l <= 0 || d === null) return K.miss("l19.e.noliquid");
    var lvl = l * (1 - d / 100);
    return K.out([row("l19.l.trigger", usd(lvl)), row("l19.l.liq", usd(l)), row("l19.l.drop", share(d))],
      "l19.b.ok", "neutral", "export");
  });

  add("percentile", 9, "l19.t.percentile", [], function (c) {
    var m = n(c.mcap), l = n(c.liq), v = n(c.vol && c.vol.h24);
    var peers = c.peers;
    if (!peers || !(m > 0) || l === null) return K.miss("l19.e.nopeer");
    var lm = l / m * 100, turn = v !== null && m > 0 ? v / m : null;
    var ranks = [];
    [["BONK", "BONK"], ["WIF", "WIF"], ["POPCAT", "POPCAT"]].forEach(function (p) {
      var pm = n(peers[p[1]]);
      if (pm === null || pm <= 0) return;
      var pl = n(peers[p[1] + "_liq"]), pv = n(peers[p[1] + "_vol"]);
      if (pl === null) return;
      ranks.push(pl / pm * 100);
    });
    if (!ranks.length) return K.miss("l19.e.nopeer");
    var below = 0;
    ranks.forEach(function (r) { if (lm >= r) below += 1; });
    var pct = Math.round(below / ranks.length * 100);
    return K.out([row("l19.l.rank", pct + "%"), row("l19.l.ratio", share(lm)), row("l19.l.turnover", turn === null ? "—" : turn.toFixed(2) + "×")],
      pct >= 66 ? "l19.b.top" : pct >= 33 ? "l19.b.middle" : "l19.b.bottom",
      pct >= 66 ? "safe" : "caution");
  });

  add("grade", 9, "l19.t.grade", [], function (c) {
    var d = K.deskScore(c);
    if (d.score === null) return K.miss("l19.e.nodata");
    var sc = d.score;
    var g = sc >= 90 ? "S" : sc >= 80 ? "A" : sc >= 70 ? "B" : sc >= 60 ? "C" : sc >= 45 ? "D" : "F";
    var o = K.out([row("l19.l.grade", g), row("l19.l.score", sc + "/100"), row("l19.l.reads", String(d.read) + "/5"),
      row("l19.l.safety", (d.subs.safety === null ? "—" : d.subs.safety + "/100"))],
      sc >= 80 ? "l19.b.clear" : sc >= 65 ? "l19.b.medium" : "l19.b.extreme",
      sc >= 80 ? "safe" : sc >= 65 ? "caution" : "danger");
    o.score = sc;
    return o;
  });

  return {
    SUITES: SUITES, TOOLS: TOOLS, BY: BY,
    run: function (id, ctx, args) {
      var t = BY[id];
      if (!t) return K.miss("l19.e.notool");
      try { return t.run(ctx || {}, args || {}); }
      catch (e) { return K.miss("l19.e.err"); }
    },
    count: TOOLS.length
  };
})();
/* <<< live19-catalog */

/* >>> live19-dom */
(function () {
  "use strict";

  var L19 = window.AutoCatLive19, K = window.AutoCatL19Core;
  if (!L19 || !K) return;

  function t(k, v) { return window.AutoCatI18n ? window.AutoCatI18n.t(k, v) : k; }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function n(v) { var x = Number(v); return isFinite(x) ? x : null; }
  function store(k, v) {
    try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; }
  }
  function toneScore(tone) {
    return tone === "safe" ? 84 : tone === "caution" ? 56 : tone === "danger" ? 28 : tone === "unknown" ? null : 66;
  }
  /* a quality score per band word, so a card\x27s letter reflects its read */
  var BAND_SCORE = {
    "l19.b.clear": 92, "l19.b.low": 85, "l19.b.healthy": 90, "l19.b.balanced": 85, "l19.b.real": 84,
    "l19.b.even": 85, "l19.b.seasoned": 82, "l19.b.spread": 80, "l19.b.active": 78, "l19.b.recovering": 78,
    "l19.b.strong": 85, "l19.b.sticky": 78, "l19.b.whalein": 80, "l19.b.accum": 80, "l19.b.cheap": 82,
    "l19.b.top": 85, "l19.b.stable": 72, "l19.b.steady": 70, "l19.b.flat": 58,
    "l19.b.ok": 74, "l19.b.normal": 80, "l19.b.quiet": 72, "l19.b.near": 60, "l19.b.middle": 60,
    "l19.b.swing": 70, "l19.b.hold": 80, "l19.b.done": 90, "l19.b.confirmed": 82, "l19.b.attempt": 58,
    "l19.b.midskew": 62, "l19.b.medium": 60, "l19.b.settling": 68, "l19.b.young": 55, "l19.b.some": 55,
    "l19.b.mixed": 55, "l19.b.somein": 65, "l19.b.retail": 60, "l19.b.scalp": 55, "l19.b.tight": 55,
    "l19.b.mid": 55, "l19.b.fairp": 62, "l19.b.below": 65, "l19.b.above": 55, "l19.b.hot": 55,
    "l19.b.busy": 55, "l19.b.watch": 50, "l19.b.skewed": 50, "l19.b.single": 60, "l19.b.tophot": 50,
    "l19.b.fresh": 45, "l19.b.fast": 45, "l19.b.awake": 45, "l19.b.rising": 40, "l19.b.thin": 45,
    "l19.b.high": 40, "l19.b.concentrated": 65, "l19.b.partial": 55, "l19.b.virtual": 45,
    "l19.b.weak": 35, "l19.b.small": 55, "l19.b.dust": 35, "l19.b.dusty": 30, "l19.b.decel": 35,
    "l19.b.slipping": 45, "l19.b.falling": 30, "l19.b.dist": 30, "l19.b.congested": 35,
    "l19.b.new": 45, "l19.b.over": 30, "l19.b.rich": 38, "l19.b.deep": 55, "l19.b.broken": 25,
    "l19.b.draining": 25, "l19.b.fragile": 25, "l19.b.alert": 22, "l19.b.topheavy": 22,
    "l19.b.extreme": 20, "l19.b.none": 20, "l19.b.failed": 40, "l19.b.far": 65, "l19.b.early": 60,
    "l19.b.mid": 55, "l19.b.bottom": 35, "l19.b.leansell": 42, "l19.b.leanbuy": 72, "l19.b.buying": 85,
    "l19.b.selling": 25, "l19.b.whaledriven": 55, "l19.b.retaildriven": 62, "l19.b.whale": 70,
    "l19.b.accel": 82, "l19.b.soft": 45, "l19.b.up": 80, "l19.b.down": 30, "l19.b.tight": 55,
    "l19.b.hot": 55, "l19.b.shallow": 80
  };
  function scoreOf(res) {
    if (res && res.score !== undefined && res.score !== null) return res.score;
    var b = res && res.band ? BAND_SCORE[res.band] : null;
    if (b === undefined || b === null) return toneScore(res ? res.tone : null);
    return b;
  }
  function valOf(v) {
    var s = String(v === undefined || v === null ? "" : v);
    return s.indexOf("l19.") === 0 ? t(s) : s;
  }
  function letter(s) {
    if (s === null || s === undefined) return "—";
    return s >= 90 ? "S" : s >= 80 ? "A" : s >= 70 ? "B" : s >= 60 ? "C" : s >= 45 ? "D" : "F";
  }
  var FAMILY = ["forensics", "liquidity", "momentum", "whale", "security", "math", "value", "network", "portfolio", "export"];

/* >>> live19-smart-search data */
var L19_SMART_STOP = {};
("is this a an the to for of in on at my me i can do does how what where which that it please pls need want wanna with and or from any some there are be been being tool tools website site page online free best find get use using help tell show " +
 "해줘 해주세요 알려줘 찾아줘 부탁 좀 제발 하는법 하는 방법 어떻게 뭐 뭔가 있는 있어 이거 저거 그거 나 내 나의 제 우리 그리고 또는 혹은 때 위한 할 수 건 거 것 게").split(/\s+/).forEach(function (w) { if (w) L19_SMART_STOP[w] = 1; });

var L19_SMART_SYN = {
  combine: "merge join pdf", merge: "combine join pdf", join: "merge combine",
  "합치기": "merge combine", "합병": "merge combine", "병합": "merge combine", "합쳐": "merge combine", "합본": "merge combine", "합쳐줘": "merge combine",
  "pdf합치기": "pdf merge", "pdf병합": "pdf merge",
  photo: "image picture photo compress", image: "photo picture compress", picture: "image photo",
  "사진": "image photo picture", "이미지": "image photo picture", "짤": "image photo",
  compress: "shrink reduce smaller compress", shrink: "compress reduce smaller",
  "용량": "compress size shrink reduce", "줄이기": "compress shrink reduce smaller", "줄여": "compress shrink reduce", "압축": "compress shrink", "작게": "compress shrink smaller",
  resize: "compress image size",
  scam: "scam rug honeypot fake", "사기": "scam rug honeypot fake", rug: "rug scam", "러그": "rug scam",
  "디엠": "dm message scam telegram", dm: "dm message scam", message: "dm message", "메시지": "message dm",
  phishing: "scam phishing dm", "피싱": "phishing scam dm", "사칭": "clone impersonator fake scam",
  wallet: "wallet", "지갑": "wallet", "고래": "whale", whale: "whale",
  "솔라나": "solana sol", solana: "solana sol", sol: "sol solana",
  "주소": "address ca wallet", address: "address ca wallet", ca: "ca contract address",
  "토큰": "token coin", token: "token coin", coin: "token coin", "코인": "token coin",
  check: "check audit scan verify", "확인": "check audit verify scan", "검사": "check audit scan", "점검": "check audit", "분석": "analyze audit check",
  scan: "scan check audit", audit: "audit check scan",
  "수수료": "fee priority gas", fee: "fee priority gas", fees: "fee priority gas",
  "손절": "stop stop-loss", "익절": "take-profit ladder", "목표가": "target take-profit",
  "유동성": "liquidity liq pool depth", liquidity: "liquidity liq pool depth", liq: "liquidity pool depth",
  "시총": "mcap market cap valuation", "시가총액": "mcap market cap valuation", mcap: "mcap market cap valuation",
  "거래량": "volume turnover", volume: "volume turnover",
  "보유": "holder holdings wallet", holders: "holder holders", "홀더": "holder holders",
  "가격": "price", price: "price", "시세": "price",
  "알림": "alert", alert: "alert", "경고": "alert warning",
  "비교": "compare duel", compare: "compare duel",
  "계산": "calculator calc", calculator: "calculator calc", calc: "calculator calc",
  "변환": "converter convert", convert: "converter convert", converter: "converter convert",
  "생성": "generator generate", generator: "generator generate",
  "비밀번호": "password", password: "password", "패스워드": "password",
  "타이머": "timer pomodoro", timer: "timer pomodoro",
  "정규식": "regex regexp", regex: "regex regexp tester", regexp: "regex tester",
  "날짜": "date", "시간": "time timestamp timezone", "시간대": "timezone time zone",
  "단위": "unit", unit: "unit converter", "글자": "word character counter", "글자수": "word counter",
  "이자": "interest loan", "대출": "loan", "복리": "compound interest", "적금": "compound interest savings",
  "퍼센트": "percent percentage", "할인": "percent discount", "세금": "tax",
  "색상": "color colour", "색": "color colour", "대비": "contrast wcag",
  "마크다운": "markdown", "타임스탬프": "timestamp unix epoch", "유닉스": "unix timestamp",
  "인코딩": "encode base64 url", "디코딩": "decode base64 url jwt",
  "해시": "hash sha uuid", "고유": "uuid", "아이디": "uuid",
  "더치페이": "tip split bill", "팁": "tip", "나누기": "split",
  "스캔": "scan check", "안전": "safe safety gate",
  "번들": "bundler bundle", "스나이퍼": "sniper", "개발자": "dev deployer creator",
  "볼륨": "volume", "추세": "trend momentum", "모멘텀": "momentum",
  "변동성": "volatility atr", "포트폴리오": "portfolio", "리스크": "risk", "위험": "risk danger",
  "신호": "signal", "시그널": "signal", "공포": "fear", "탐욕": "greed",
  "질문": "ask question", "뉴스": "news", "링크": "links", "카드": "card share",
  "밈": "meme", "레이드": "raid reply", "예측": "predict", "손익": "pnl profit loss",
  "가스": "gas fee", "지연": "latency rpc", "네트워크": "network tps slot",
  "희석": "dilution fdv unlock", "언락": "unlock dilution", "락": "lock lp", "소각": "burn",
  "권한": "authority mint freeze", "민트": "mint", "프리즈": "freeze", "동결": "freeze frozen",
  "허니팟": "honeypot", "슬리피지": "slippage impact", "임팩트": "impact slippage",
  "테마": "narrative meta theme", "내러티브": "narrative theme", "트렌드": "trending hot",
  "신규": "new fresh", "졸업": "graduation bonding", "본딩": "bonding graduation",
  "렌트": "rent lamports", "임대": "rent", "회수": "rent recover",
  "점수": "score grade", "등급": "grade score"
};

var L19_SMART_TYPO = { scamm: "scam", wlaet: "whale wallet", pdff: "pdf", regx: "regex", whlae: "whale", wallett: "wallet", solna: "solana", pfd: "pdf", merg: "merge", scma: "scam" };

var L19_SMART_TOOL_KW = {
  age: "age old new launched created 신규 나이 오래",
  gini: "gini concentration inequality 집중 지니",
  ratios: "top holders ratio concentration 상위 비중 집중",
  mint: "mint authority risk 안전 민트 권한",
  freeze: "freeze authority frozen 동결 프리즈 권한",
  meta: "metadata mutable update 메타데이터 변경",
  update: "update authority metadata 업데이트 권한",
  burn: "burn supply burned 소각 공급",
  decimals: "decimals precision 소수 정밀",
  symbol: "symbol ticker collision copycat 심볼 티커 사칭",
  lm: "liquidity mcap ratio 유동성 시총 비율",
  impact: "slippage price impact order size 슬리피지 가격충격",
  reserve: "pool reserve balance 준비금 풀",
  cushion: "lp fdv cushion fdv 완충",
  virtual: "virtual real reserve 가상 실물",
  quote: "quote asset share 견적 자산",
  pools: "pool count fragmentation pools 풀 분산",
  thin: "thin pool alert low liquidity 얇은 풀 유동성 경고",
  depth: "depth recovery score 깊이 회복",
  exitcap: "exit capacity sell exit 출구 용량 매도",
  velocity: "velocity speed momentum 속도 가속",
  turnover: "volume mcap turnover 회전율 거래량",
  txratio: "buy sell ratio txns 매수 매도 비율",
  dollardelta: "buy sell dollar delta 매수 매도 금액",
  avgsize: "average trade size 평균 체결 크기",
  micro: "micro tx small trade 초소액 소액 체결",
  accel: "momentum acceleration 모멘텀 가속",
  exhaust: "exhaustion index 소진 지수",
  breakout: "breakout confirmation 돌파 확인",
  pullback: "pullback depth 조정 깊이",
  wentry: "whale entry size 고래 진입",
  wexit: "whale exit pace 고래 이탈 매도",
  wnet: "whale net flow netflow 고래 순유입",
  split: "retail whale split 소액 고래 분포",
  concdelta: "wallet concentration delta 지갑 집중도",
  fresh: "fresh wallet new wallet 신규 지갑",
  dormant: "dormant reactivation 휴면 지갑",
  repeat: "repeat buyer 재매수",
  flip: "flip duration hold time 보유 시간",
  conviction: "conviction index 확신",
  t22: "token-2022 token2022 extension 토큰2022 확장",
  tfee: "transfer fee tax bps 전송 수수료 세금",
  pdelegate: "permanent delegate 영구 대리인 위임",
  nontransfer: "non transferable 양도 불가",
  frozen: "default frozen 동결",
  closeauth: "close authority 닫기 권한",
  honeypot: "honeypot scam can't sell sell path rug 사기 허니팟 매도",
  slippage: "slippage trap risk 슬리피지 함정",
  rugscore: "rug scam risk score 러그 사기 종합 점수",
  gate: "safe entry gate check 매수 전 안전 게이트",
  kelly: "kelly position size 켈리 포지션",
  rr: "risk reward ratio 손익비",
  stop: "stop loss 손절가",
  ladder: "take profit ladder 익절 사다리 목표",
  breakeven: "breakeven fees 본전 수수료",
  il: "impermanent loss 비영구 손실",
  dca: "dca average entry 분할 매수 평균",
  partial: "partial exit 익절 잔량",
  maxorder: "max safe order 최대 주문",
  priority: "priority fee gpu fee 우선 수수료",
  fdv: "fdv mcap market cap dilution 시총 시가총액 격차",
  targets: "target multiple 2x 5x 10x 50x 100x 목표가 배수",
  vsbonk: "bonk target 벤치마크",
  vswif: "wif target",
  vspopcat: "popcat target",
  bonding: "bonding progress pump.fun 본딩 진행",
  gradgap: "graduation mcap 졸업 시총",
  per100: "supply per 100 수량",
  dilution: "dilution unlock emission 희석 언락",
  fair: "fair value band 적정가 밸류",
  tps: "tps transactions per second 실시간 처리량",
  slot: "slot time solana 슬롯",
  pfee: "priority fee normal fast turbo 우선 수수료",
  cu: "compute unit cost cu 컴퓨트 유닛",
  congestion: "congestion network 혼잡",
  jito: "jito tip bundle 팁",
  density: "block density block 밀도",
  rpc: "rpc latency lag 지연",
  confirm: "confirm window finality 확정 시간",
  load: "network load grade 네트워크 부하",
  drawdown: "drawdown loss 낙폭",
  heat: "portfolio heat exposure 히트",
  corr: "correlation sol 상관계수",
  beta: "beta volatility sol 베타",
  atr: "atr volatility band 변동성",
  sharpe: "sharpe ratio 샤프",
  var: "var value at risk 위험",
  exposure: "exposure cap limit 한도 노출",
  rebalance: "rebalance delta 리밸런스",
  emergency: "emergency exit cost 긴급 출구",
  json: "json snapshot export 내보내기",
  markdown: "markdown brief report 리포트",
  csv: "csv row export 내보내기",
  card: "share card image summary 공유 카드",
  alertprice: "price alert threshold 가격 알림",
  alertvol: "volume spike trigger 거래량 급증",
  alertwhale: "whale dump trigger 고래 매도",
  alertliq: "liquidity drop trigger 유동성 하락",
  percentile: "percentile peer rank 백분위 순위",
  grade: "desk grade overall score 종합 등급 점수"
};

var L19_SMART_CLASSIC_KO = [
  "고래 가격 알림 레이더 경보",
  "전략 백테스트 익절 손절 실험실",
  "스마트머니 카피 트레이더 따라하기 지갑",
  "토큰 희석 FDV 언락 레이더",
  "슬리피지 가격충격 시뮬레이터",
  "상관관계 리스크 매트릭스",
  "매매 일지 손익 리뷰",
  "번들러 신규 지갑 포렌식",
  "토큰 권한 LP 락 감사",
  "MEV 샌드위치 취약성 스캐너",
  "멀티덱스 유동성 차익거래 레이더",
  "고래 출구 충격 손익분기 시뮬레이터",
  "실유통량 홀더 구성",
  "고래 진입가 평단 추적",
  "주문 크기 슬리피지 곡선",
  "코인 간 고래 중복",
  "실시간 러그 조기경보 레이더 사기",
  "개발자 신규 지갑 자금 출처 추적",
  "고래 매집 분산 점수",
  "오가닉 워시 거래량 비율",
  "맞춤 알림 규칙 빌더",
  "토큰 1:1 비교 대결",
  "솔라나 내러티브 테마 히트맵",
  "개발자 dev deployer 이력 연속 러그 점검",
  "LP 락 소각 검증",
  "지지선 유동성 벽 스캐너",
  "목표 시총 익절 수익 계산기",
  "솔라나 우선 수수료 혼잡",
  "시빌 에어드랍 클러스터 탐지",
  "선물 펀딩 과열 게이지",
  "멀티덱스 풀 점유율 차익거래",
  "Token-2022 확장 감사",
  "바이럴 거래 속도",
  "다이아몬드핸즈 페이퍼핸즈 지수",
  "변동성 분할매수 DCA 플래너",
  "SOL 대비 베타",
  "원클릭 리서치 리포트",
  "멀티 타임프레임 신호 일치 매트릭스",
  "공급 락업 희석 모니터",
  "대형 매도 압력 레이더",
  "풀 깊이 슬리피지 건강",
  "사칭 클론 감지기 복제",
  "가격 거래량 다이버전스",
  "봇 MEV 점유율 추정",
  "동급 시총 벤치마크",
  "수수료 슬리피지 차감 순수익",
  "매수 전 8항목 안전 게이트",
  "스마트머니 진입 시그널",
  "멀티 타임프레임 모멘텀",
  "유동성 러그 경고",
  "돌파 거래량 급증",
  "익절 리스크 존 손절"
];


var L19_SMART_DEV = [
  ["🔢", "Base58 to Hex Converter", "/dev/base58", "base58 hex converter solana address bytes 주소 변환 16진수 솔라나"],
  ["🔐", "Base64 and URL Encoder / Decoder", "/dev/base64-url", "base64 url encode decode encoder decoder 인코딩 디코딩 변환"],
  ["⚖️", "BMI & Calorie Calculator", "/dev/bmi-calorie-calculator", "bmi calorie calories bmr tdee diet weight 칼로리 체중 다이어트 비만 기초대사량 easy"],
  ["🎨", "Color Converter & WCAG Contrast", "/dev/color-converter", "color colour hex rgb hsl wcag contrast 색상 색 변환 대비"],
  ["💰", "Compound Interest Calculator", "/dev/compound-interest-calculator", "compound interest growth monthly deposit savings invest 복리 이자 계산기 저축 적금 easy"],
  ["⏰", "Cron Expression Parser", "/dev/cron-parser", "cron crontab schedule parser next run 크론 스케줄 주기 시간"],
  ["📄", "CSV to JSON Converter", "/dev/csv-json-converter", "csv json converter table 변환 표"],
  ["📅", "Date Calculator", "/dev/date-calculator", "date days between add age 날짜 디데이 나이 기간 계산 easy"],
  ["🔍", "Diff Checker", "/dev/diff-checker", "diff compare text patch 차이 비교 텍스트 변경"],
  ["📊", "FDV & Market Cap Calculator", "/dev/fdv-calculator", "fdv market cap mcap dilution unlock 시총 시가총액 희석 언락 계산기"],
  ["🖼️", "Image Compressor", "/dev/image-compressor", "image photo picture compress compressor shrink jpg png webp jpeg resize reduce smaller 사진 이미지 용량 줄이기 압축 줄여 작게 화질 easy"],
  ["🧩", "JSON Formatter and Validator", "/dev/json-formatter", "json format formatter validate validator minify sort pretty 정렬 포맷 검증"],
  ["🎫", "JWT Decoder", "/dev/jwt-decoder", "jwt token decode decoder header payload exp nbf 디코딩 토큰"],
  ["🪙", "Lamports to SOL Converter & Rent", "/dev/lamports-rent", "lamports sol rent rent-exempt converter 램포트 렌트 임대 솔 면제"],
  ["🏦", "Loan Calculator", "/dev/loan-calculator", "loan monthly payment amortization mortgage interest 대출 이자 상환 월납입 계산기 easy"],
  ["📝", "Markdown Preview", "/dev/markdown-preview", "markdown preview editor html md 마크다운 미리보기 편집"],
  ["🔑", "Random Password Generator", "/dev/password-generator", "password passphrase random generator entropy secure 비밀번호 패스워드 랜덤 생성 보안 easy"],
  ["📑", "Merge & Split PDF Files", "/dev/pdf-merge", "pdf merge split combine join page pages 합치기 병합 합본 합쳐 나누기 분할 문서 easy"],
  ["％", "Percentage Calculator", "/dev/percentage-calculator", "percentage percent change tax 퍼센트 비율 할인 세금 계산 easy"],
  ["🍅", "Pomodoro Timer", "/dev/pomodoro-timer", "pomodoro timer focus clock 25 minute task 뽀모도로 타이머 집중 시계 시간 공부 easy"],
  ["⚡", "Solana Priority Fee Calculator", "/dev/priority-fee", "priority fee solana compute unit cu 우선수수료 수수료 계산 컴퓨트"],
  ["📱", "QR Code Generator", "/dev/qr-generator", "qr qr code generator wifi url png svg 큐알 코드 생성 와이파이 easy"],
  ["🧪", "Regex Tester", "/dev/regex-tester", "regex regexp tester test match pattern 정규식 정규표현식 패턴 테스트"],
  ["💧", "Slippage & Price Impact Calculator", "/dev/slippage-calculator", "slippage price impact pool depth dex 슬리피지 가격충격 유동성 풀 계산"],
  ["🗄️", "SQL Formatter", "/dev/sql-formatter", "sql query format formatter minify 쿼리 포맷 정리"],
  ["🕰️", "Unix Timestamp Converter", "/dev/timestamp-converter", "timestamp unix epoch date converter 타임스탬프 시간변환 날짜 유닉스"],
  ["🌍", "Time Zone Converter", "/dev/timezone-converter", "timezone time zone world clock meeting utc kst 시간대 시차 세계시간 회의 변환 easy"],
  ["💵", "Tip & Bill Split Calculator", "/dev/tip-split-calculator", "tip bill split calculator tax per person 팁 더치페이 n분의1 계산 나누기 세금 easy"],
  ["📏", "Unit Converter", "/dev/unit-converter", "unit converter length weight temperature data cm inch kg lb 단위 변환 길이 무게 온도 센티미터 인치 킬로그램 파운드 화씨 섭씨 easy"],
  ["🔗", "UTM Builder & QR Code", "/dev/utm-builder", "utm campaign link builder tracking url qr 마케팅 링크 캠페인 추적"],
  ["🆔", "UUID & SHA Hash Tool", "/dev/uuid-hash", "uuid guid v4 v7 sha sha256 hash generator 아이디 해시 생성 고유"],
  ["🔤", "Word Counter", "/dev/word-counter", "word character count counter reading time text 글자 단어 글자수 단어수 세기 카운트 원고지 easy"]
];
var L19_SMART_EXTRA = [
  ["🛡️", "Wallet Scam Audit", "#auditPanel", "wallet audit scam frozen bags live mint dust 사기 디엠 dm message 메시지 지갑 감사 동결 민트 더스트 피싱 phishing 텔레그램 telegram 확인 검사", "quick"],
  ["🧰", "Dev Tools — 32 browser tools", "/dev/", "dev developer tools free 개발 개발자 도구 32 도구모음", "dev"],
  ["🧰", "Easy Free Tools — 13 everyday tools", "/easy/", "easy everyday beginner simple tools 쉬운 초보 일상 생활 도구", "easy"]
];

var L19_SMART_CMD_KW = {"/price": "가격 시총 유동성 시세 마켓 오토캣", "/whale": "고래 지갑 확인 check 매수 매도 큰지갑 스마트머니", "/meta": "테마 내러티브 메타 트렌드", "/new": "신규 새풀 런칭", "/rent": "렌트 임대 빈계정 빈 토큰계정 회수", "/call": "콜 픽 기록 추천", "/check": "검사 확인 러그 안전 사기 rug", "/analyze": "분석 점수", "/signal": "시그널 신호 상승 하락", "/graduating": "졸업 본딩 pumpfun", "/trending": "트렌드 인기 급등", "/compare": "비교 대결", "/ask": "질문 물어보기", "/fear": "공포 탐욕 지수", "/card": "카드 공유", "/raid": "레이드 댓글 답글", "/meme": "밈 캡션 이미지", "/wallet": "지갑 보유 잔고 솔라나 월렛", "/calc": "계산 수익 배수", "/alert": "알림 목표 시총", "/predict": "예측 맞추기", "/pnl": "손익 승률 기록", "/news": "뉴스 헤드라인", "/links": "링크 공식 주소"};
var L19_SMART_EXAMPLES = ["pdf merge", "scam DM", "check whale", "QR code"];
var L19_SMART_TOOL_NAMES = {
  age: ["Token Age Decay", "토큰 나이 감쇠"],
  gini: ["Holder Gini Coeff", "홀더 지니 계수"],
  ratios: ["Top-1/5/20 Ratio", "상위 1/5/20 비중"],
  mint: ["Mint Authority Risk", "민트 권한 리스크"],
  freeze: ["Freeze Authority Risk", "프리즈 권한 리스크"],
  meta: ["Metadata Mutability", "메타데이터 변경성"],
  update: ["Update Authority Check", "업데이트 권한 점검"],
  burn: ["Supply Burn %", "공급 소각 %"],
  decimals: ["Decimal Precision Check", "소수 정밀도 점검"],
  symbol: ["Symbol Collision Risk", "심볼 충돌 리스크"],
  lm: ["Liq / MCAP Ratio", "유동성/시총 비율"],
  impact: ["$250 / $1k / $2.5k / $10k Impact", "임팩트 $250~$10k"],
  reserve: ["Pool Reserve Balance", "풀 준비금 균형"],
  cushion: ["LP / FDV Cushion", "LP/FDV 완충"],
  virtual: ["Virtual vs Real Reserve", "가상 vs 실물 준비금"],
  quote: ["Quote Asset Share", "견적 자산 비중"],
  pools: ["Pool Count Fragmentation", "풀 분산도"],
  thin: ["Thin Pool Alert", "얇은 풀 경보"],
  depth: ["Depth Recovery Score", "깊이 회복 점수"],
  exitcap: ["Exit Capacity $", "출구 용량 $"],
  velocity: ["5m / 1h / 6h / 24h Velocity", "5m~24h 속도"],
  turnover: ["Volume / MCAP Turnover", "거래량/시총 회전"],
  txratio: ["Buy / Sell Tx Ratio", "매수/매도 건수비"],
  dollardelta: ["Buy / Sell Dollar Delta", "매수/매도 금액 차"],
  avgsize: ["Avg Trade Size", "평균 체결 크기"],
  micro: ["Micro-Tx Ratio", "초소액 체결 비율"],
  accel: ["Momentum Acceleration", "모멘텀 가속"],
  exhaust: ["Exhaustion Index", "소진 지수"],
  breakout: ["Breakout Confirmation", "돌파 확인"],
  pullback: ["Pullback Depth", "조정 깊이"],
  wentry: ["Whale Entry Size", "고래 진입 규모"],
  wexit: ["Whale Exit Pace", "고래 이탈 속도"],
  wnet: ["Net Whale Flow", "고래 순유입"],
  split: ["Retail vs Whale Split", "소액 vs 고래 분포"],
  concdelta: ["Wallet Concentration Delta", "지갑 집중도 변화"],
  fresh: ["Fresh Wallet Share", "신규 지갑 비중"],
  dormant: ["Dormant Reactivation", "휴면 지갑 재활성"],
  repeat: ["Repeat Buyer Ratio", "재매수 비율"],
  flip: ["Flip Duration Est", "보유 시간 추정"],
  conviction: ["Conviction Index", "확신 지수"],
  t22: ["Token-2022 Flag", "Token-2022 플래그"],
  tfee: ["Transfer Fee Bps", "전송 수수료 bps"],
  pdelegate: ["Permanent Delegate", "영구 대리인"],
  nontransfer: ["Non-Transferable", "양도 불가"],
  frozen: ["Default Frozen", "기본 동결"],
  closeauth: ["Close Authority", "닫기 권한"],
  honeypot: ["Honeypot Sell-Path", "허니팟 매도 경로"],
  slippage: ["Slippage Trap Risk", "슬리피지 함정 리스크"],
  rugscore: ["Rug Composite Score", "러그 종합 점수"],
  gate: ["Safe-Entry Gate", "안전 진입 게이트"],
  kelly: ["Kelly Position Size", "켈리 포지션 크기"],
  rr: ["Risk-Reward Ratio", "손익비"],
  stop: ["Stop-Loss Price", "손절가"],
  ladder: ["Take-Profit Ladder", "익절 사다리"],
  breakeven: ["Breakeven After Fees", "수수료 후 본전"],
  il: ["Impermanent Loss Est", "비영구손실 추정"],
  dca: ["DCA Avg Entry", "DCA 평균 진입"],
  partial: ["Partial Exit Remaining", "부분 익절 잔량"],
  maxorder: ["Max Safe Order $", "최대 안전 주문 $"],
  priority: ["Priority Fee Impact %", "우선 수수료 영향 %"],
  fdv: ["FDV vs MCAP Gap", "FDV vs 시총 격차"],
  targets: ["2x/5x/10x/50x/100x Targets", "2~100배 목표가"],
  vsbonk: ["Target vs BONK %", "BONK 대비"],
  vswif: ["Target vs WIF %", "WIF 대비"],
  vspopcat: ["Target vs POPCAT %", "POPCAT 대비"],
  bonding: ["Bonding Progress %", "본딩 진행률"],
  gradgap: ["Graduation MCAP Gap", "졸업 시총 격차"],
  per100: ["Supply Per $100", "$100당 수량"],
  dilution: ["Dilution Per Year", "연간 희석"],
  fair: ["Fair Value Band", "적정가 밴드"],
  tps: ["Live TPS Gauge", "실시간 TPS"],
  slot: ["Slot Time Health", "슬롯 시간 상태"],
  pfee: ["Priority Fee Normal/Fast/Turbo", "우선 수수료 3단계"],
  cu: ["200k CU Cost $", "200k CU 비용"],
  congestion: ["Congestion Multiplier", "혼잡 배수"],
  jito: ["Jito Tip Benchmark", "Jito 팁 기준"],
  density: ["Block Density Score", "블록 밀도 점수"],
  rpc: ["RPC Latency Check", "RPC 지연 점검"],
  confirm: ["Confirm Window Est", "확정 시간 추정"],
  load: ["Network Load Grade", "네트워크 부하 등급"],
  drawdown: ["Max Drawdown Budget", "최대 낙폭 예산"],
  heat: ["Portfolio Heat %", "포트폴리오 히트 %"],
  corr: ["Correlation to SOL", "SOL 상관계수"],
  beta: ["Beta-Adjusted Size", "베타 조정 크기"],
  atr: ["Volatility Band (ATR%)", "변동성 밴드 (ATR%)"],
  sharpe: ["Sharpe Proxy", "샤프 대용"],
  var: ["VaR 95% Est", "VaR 95% 추정"],
  exposure: ["Exposure Cap Check", "노출 한도 점검"],
  rebalance: ["Rebalance Delta", "리밸런스 차이"],
  emergency: ["Emergency Exit Cost", "긴급 출구 비용"],
  json: ["JSON Snapshot", "JSON 스냅샷"],
  markdown: ["Markdown Brief", "마크다운 브리프"],
  csv: ["CSV Metrics Row", "CSV 지표 행"],
  card: ["Shareable Summary Card", "공유 요약 카드"],
  alertprice: ["Price Alert Threshold", "가격 알림 기준"],
  alertvol: ["Volume Spike Trigger", "거래량 급증 트리거"],
  alertwhale: ["Whale Dump Trigger", "고래 매도 트리거"],
  alertliq: ["Liq Drop Trigger", "유동성 하락 트리거"],
  percentile: ["Peer Percentile Rank", "동종 백분위"],
  grade: ["Overall Desk Grade (A–F)", "종합 데스크 등급"],
};
var L19_SMART_SUITES = [["Token Forensics Lab", "토큰 포렌식 랩"], ["Liquidity & Pool Depth Lab", "유동성·풀 깊이 랩"], ["Momentum & Volume Lab", "모멘텀·거래량 랩"], ["Whale & Wallet Behaviour Lab", "고래·지갑 행동 랩"], ["Security & Contract Guard", "보안·컨트랙트 가드"], ["Trading & Execution Math", "트레이딩·실행 수학"], ["Valuation & MCAP Targets", "밸류에이션·시총 목표"], ["Solana Network & Microstructure", "솔라나 네트워크·미시구조"], ["Portfolio & Risk Control", "포트폴리오·리스크 관리"], ["Export, Alerts & Benchmarks", "내보내기·알림·벤치마크"]];
/* <<< live19-smart-search data */

/* >>> live19-smart-search engine */
function smartNorm(s) {
  s = String(s == null ? "" : s);
  if (s.normalize) { try { s = s.normalize("NFKC"); } catch (e) {} }
  return s.toLowerCase().replace(/[^a-z0-9가-힣]+/g, " ").replace(/\s+/g, " ").trim();
}
function smartStripKo(w) {
  if (!/^[가-힣]+$/.test(w)) return w;
  var parts = ["에서는","에게서","으로는","으로","에서","에게","한테","까지","부터","처럼","보다","이나","해줘","해주세요","알려줘","하는법","하는","방법","은","는","이","가","을","를","의","에","로","도","만","과","와"];
  for (var i = 0; i < parts.length; i++) {
    var p = parts[i];
    if (w.length - p.length >= 2 && w.slice(-p.length) === p) return w.slice(0, -p.length);
  }
  return w;
}
function smartWordsOf(str, out) {
  var n = smartNorm(str);
  if (!n) return out;
  var arr = n.split(" ");
  for (var i = 0; i < arr.length; i++) if (arr[i] && out.indexOf(arr[i]) === -1) out.push(arr[i]);
  return out;
}
function smartTokenize(q) {
  var s = String(q == null ? "" : q);
  if (s.normalize) { try { s = s.normalize("NFKC"); } catch (e) {} }
  s = s.toLowerCase().replace(/[^a-z0-9가-힣]+/g, " ").trim();
  if (!s) return [];
  var parts = s.split(/\s+/), out = [];
  for (var i = 0; i < parts.length; i++) {
    var p = smartStripKo(parts[i].replace(/^\/+|\/+$/g, ""));
    if (!p || L19_SMART_STOP[p]) continue;
    if (out.indexOf(p) === -1) out.push(p);
  }
  return out;
}
function smartDamerau(a, b) {
  var la = a.length, lb = b.length;
  if (!la) return lb; if (!lb) return la;
  var d = [], i, j;
  for (i = 0; i <= la; i++) { d.push([]); for (j = 0; j <= lb; j++) d[i].push(i === 0 ? j : j === 0 ? i : 0); }
  for (i = 1; i <= la; i++) for (j = 1; j <= lb; j++) {
    var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
    var v = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + cost);
    if (i > 1 && j > 1 && a.charAt(i-1) === b.charAt(j-2) && a.charAt(i-2) === b.charAt(j-1)) v = Math.min(v, d[i-2][j-2] + 1);
    d[i][j] = v;
  }
  return d[la][lb];
}


function smartMakeItem(kind, icon, label, sub, at, kw, id, strongNames, subExtra) {
  var words = [], nw = [];
  smartWordsOf(label, words); smartWordsOf(strongNames || "", words); smartWordsOf(sub, words); smartWordsOf(subExtra || "", words); smartWordsOf(id || "", words); smartWordsOf(kw || "", words);
  smartWordsOf(label, nw); smartWordsOf(strongNames || "", nw);
  var set = {}; for (var i = 0; i < words.length; i++) set[words[i]] = 1;
  var nset = {}; for (var j = 0; j < nw.length; j++) nset[nw[j]] = 1;
  var idset = {}; var iw = []; smartWordsOf(id || "", iw); for (var k = 0; k < iw.length; k++) idset[iw[k]] = 1;
  return { kind: kind, id: id, icon: icon, name: label, sub: sub, at: at, words: words, wordSet: set, nameSet: nset, idSet: idset,
    keys: " " + words.join(" ") + " ", nameNorm: smartNorm(label), strongNorm: smartNorm(strongNames || "") };
}

function smartBuildCore(cmds) {
  var items = [];
  var i;
  for (i = 0; i < cmds.length; i++) {
    var c = cmds[i];
    var ck = L19_SMART_CMD_KW[c.cmd] || "";
    items.push(smartMakeItem("cmd", "🤖", c.cmd, c.what, c.at || "#tools", "명령 command " + ck, c.cmd.replace(/^\//, ""), ck, ""));
  }
  for (i = 0; i < CLASSIC.length; i++) {
    var ck2 = L19_SMART_CLASSIC_KO[i] || "";
    items.push(smartMakeItem("classic", CLASSIC[i][0], CLASSIC[i][1], t("l19.classic"), CLASSIC[i][2], ck2, CLASSIC[i][2].replace(/^#/, ""), ck2, ""));
  }
  for (i = 0; i < L19.TOOLS.length; i++) {
    var tool = L19.TOOLS[i];
    var pair = L19_SMART_TOOL_NAMES[tool.id] || ["", ""];
    var nm = t(tool.name);
    if (nm === tool.name) nm = pair[0] || tool.id;
    var sp = L19_SMART_SUITES[tool.s] || ["", ""];
    var sub = t(L19.SUITES[tool.s].name);
    if (sub === L19.SUITES[tool.s].name) sub = sp[0] || sub;
    items.push(smartMakeItem("tool", L19.SUITES[tool.s].icon, nm, sub, "#live19Suite" + (tool.s + 1),
      (L19_SMART_TOOL_KW[tool.id] || "") + " " + tool.id, tool.id, pair[0] + " " + pair[1], sp[0] + " " + sp[1]));
  }
  return items;
}

function smartBuildExtra() {
  var items = [];
  var i;
  for (i = 0; i < L19_SMART_DEV.length; i++) {
    var dv = L19_SMART_DEV[i];
    items.push(smartMakeItem("dev", dv[0], dv[1], t("l19.dev"), dv[2], dv[3], dv[2].split("/").pop(), "", ""));
  }
  for (i = 0; i < L19_SMART_EXTRA.length; i++) {
    var ex = L19_SMART_EXTRA[i];
    var kind = ex[4];
    var sub = t(kind === "quick" ? "l19.quick" : kind === "easy" ? "l19.easy" : "l19.dev");
    items.push(smartMakeItem(kind, ex[0], ex[1], sub, ex[2], ex[3], ex[1], "", ""));
  }
  return items;
}

function smartQueryInfo(q) {
  var toks = smartTokenize(q);
  var out = [];
  for (var i = 0; i < toks.length; i++) {
    var t = toks[i], alts = [t], kinds = [0];
    var addAlts = function (str, kind) { if (!str) return; var a = str.split(/\s+/); for (var j=0;j<a.length;j++) if (a[j] && alts.indexOf(a[j]) === -1) { alts.push(a[j]); kinds.push(kind); } };
    if (L19_SMART_SYN[t]) addAlts(L19_SMART_SYN[t], 1);
    if (L19_SMART_TYPO[t]) addAlts(L19_SMART_TYPO[t], 2);
    out.push({ raw: t, alts: alts, kinds: kinds });
  }
  return { tokens: out, phrase: smartNorm(q) };
}

function smartMatchToken(item, qt) {
  var best = 0, disp = null, corr = false;
  for (var a = 0; a < qt.alts.length; a++) {
    var alt = qt.alts[a], s = 0, dd = null, cc = false;
    if (item.wordSet[alt]) {
      s = item.nameSet[alt] ? 110 : item.idSet[alt] ? 95 : 70;
      if (qt.kinds[a] === 2) { s -= 4; cc = true; }
      dd = cc ? alt : qt.raw;
    } else if (alt.length >= 4) {
      var lim = qt.kinds[a] === 0 ? (alt.length <= 7 ? 1 : 2) : 0;
      for (var k = 0; k < item.words.length; k++) {
        var ww = item.words[k];
        if (ww.length < 4 || Math.abs(ww.length - alt.length) > lim) continue;
        if (ww.charAt(0) !== alt.charAt(0)) continue;
        if (/^[0-9]+$/.test(ww)) continue;
        var dist = smartDamerau(alt, ww);
        if (dist > 0 && dist <= lim) {
          var sc = 34 - dist * 10 - (alt.length <= 4 ? 4 : 0);
          if (sc > s) { s = sc; dd = ww; cc = true; }
        }
      }
      if (!s) {
        for (var i = 0; i < item.words.length; i++) {
          var w = item.words[i];
          if (w.length < 3) continue;
          if (w.indexOf(alt) === 0 || alt.indexOf(w) === 0) { if (50 > s) { s = 50; dd = qt.raw; cc = false; } }
        }
      }
    }
    if (s > best) { best = s; disp = dd; corr = cc; }
  }
  return best ? { score: best, disp: disp, corrected: corr } : null;
}

function smartRank(query, items) {
  var qi = smartQueryInfo(query);
  if (!qi.tokens.length) return [];
  var out = [];
  var qp = qi.tokens.map(function (x) { return x.raw; }).join(" ");
  for (var i = 0; i < items.length; i++) {
    var it = items[i], score = 0, matched = [], distinct = 0;
    for (var t = 0; t < qi.tokens.length; t++) {
      var m = smartMatchToken(it, qi.tokens[t]);
      if (m) { score += m.score; distinct++; var disp = m.disp || qi.tokens[t].raw; if (matched.indexOf(disp) === -1) matched.push(disp); }
    }
    if (!distinct) continue;
    if (distinct === qi.tokens.length) score += 60;
    if (distinct > 1) score += (distinct - 1) * 25;
    if (qp.length >= 2 && it.keys.indexOf(" " + qp + " ") !== -1) score += 120;
    if (qp && (it.nameNorm === qp || it.nameNorm.indexOf(qp + " ") === 0 || it.strongNorm === qp || it.strongNorm.indexOf(qp + " ") === 0)) score += 30;
    if (it.kind === "quick" || it.kind === "dev" || it.kind === "easy") score -= 15;
    out.push({ item: it, score: score, matched: matched });
  }
  out.sort(function (a, b) { return b.score - a.score || (a.item.name < b.item.name ? -1 : 1); });
  return out;
}
/* <<< live19-smart-search engine */

/* >>> live19-ai-ask */
/* Gemini AI Q&A for the #l19Search "Ask anything" box (2026-12-20).
   The browser posts { question, lang } to the same-origin Pages Function
   /api/ask, a Cloudflare Pages Function that holds any shared secret
   server-side and calls the AI relay. No token lives in this script.
   When the proxy or the relay is slow (6 s), unavailable, not configured,
   or answers with something that is not an answer, the card falls back to
   the local smart-search matches rendered right under it, so the box never
   shows an empty error. */
var L19_ASK_PATH = "/api/ask";
var L19_ASK_FALLBACK_PATH = "https://autocat-site.pages.dev/api/ask";
var L19_ASK_TIMEOUT_MS = 6000;
var L19_ASK_MAX_Q = 400;
var L19_ASK_STOP = {};
("a an the is are was were be been being am do does did can could should would will shall may might must have has had " +
 "what why how when where which who whom whose this that these those it its in on at to for of from with and or not no " +
 "my your our their me you we they i he she his her them as by about if then than so just please tell show give find get " +
 "use using know need want any some there here also very does too back more most much many one two really " +
 "error errors fix code message exception problem issue failing fails failed happen happens happening " +
 "알려줘 알려주세요 뭐야 뭐지 뭔가요 뭐예요 무엇 왜 어떻게 어케 어떤 방법 차이 있는 있어 하나요 인가요 맞나요 되나요 할까요 " +
 "해줘 해주세요 좀 제발 하는법 방법 설명 알려 설명해 추천해 언제 어디서 누가").split(/\s+/).forEach(function (w) { if (w) L19_ASK_STOP[w] = 1; });

/* [/qa/ 800 + /errors/ 120 — generated from the two hubs' ItemList JSON-LD.
   Each row: [kind, path, title]. Paths are the canonical extensionless URLs. */

var L19_ASK_PAGES = [
  ["qa","/qa/why-json-parse-breaks-18-digit-ids","Why does JSON.parse() corrupt 18-digit IDs?"],
  ["qa","/qa/jwt-decode-vs-verify-security","Is decoding a JWT in the browser safe, and why is decode not verify?"],
  ["qa","/qa/cron-day-of-month-day-of-week-or-rule","Why does cron run when either day-of-month or day-of-week matches?"],
  ["qa","/qa/solana-mint-authority-revoked-check","How do I verify a Solana mint authority is revoked without connecting a wallet?"],
  ["qa","/qa/solana-bundle-wallets-vs-organic-buyers","How can you tell 40 bundled wallets from real buyers on Solana?"],
  ["qa","/qa/base64-vs-base64url-jwt-padding","Why do JWTs use Base64URL without padding instead of standard Base64?"],
  ["qa","/qa/unix-timestamp-seconds-vs-milliseconds-bug","Why does Date.now() break an API that expects a 10-digit Unix timestamp?"],
  ["qa","/qa/uuid-v4-collision-and-crypto-randomuuid","Is Math.random() safe for generating UUIDs, and what does crypto.randomUUID() do differently?"],
  ["qa","/qa/solana-freeze-authority-honeypot-risk","What happens when a Solana token keeps its freeze authority enabled?"],
  ["qa","/qa/solana-token-2022-transfer-fee-extension","How does a Token-2022 transfer fee take a cut out of every swap?"],
  ["qa","/qa/jwt-exp-nbf-timezone-utc-bug","Why does a JWT expire the instant it is issued?"],
  ["qa","/qa/json-bigint-precision-loss-javascript","Why do token amounts and cents drift in JavaScript?"],
  ["qa","/qa/cors-preflight-options-403-404-fix","Why does a CORS preflight come back 404 or 403?"],
  ["qa","/qa/solana-priority-fee-cu-limit-explained","How is a Solana priority fee calculated, and why does a high CU limit overpay?"],
  ["qa","/qa/url-encode-percent20-vs-plus-query","Why does a signature break when %20 becomes +?"],
  ["qa","/qa/http-429-retry-after-header-handling","How should a client read a 429 Retry-After header?"],
  ["qa","/qa/http-502-bad-gateway-vs-504-timeout","When a gateway returns 502 or 504, what actually failed?"],
  ["qa","/qa/utf8-bom-excel-garbled-korean-csv","Why does Excel garble a UTF-8 CSV that has no BOM?"],
  ["qa","/qa/semver-caret-vs-tilde-0x-versions","Why do ^ and ~ give the same range on 0.2.3 but not on 0.0.3?"],
  ["qa","/qa/solana-rpc-429-rate-limit-backoff","How do you batch Solana account reads without hitting 429?"],
  ["qa","/qa/cron-every-5-minutes-vs-at-minute-5","Does */5 in the minute field mean every five minutes, or five past the hour?"],
  ["qa","/qa/http-401-vs-403-api-auth","Should an API answer a bad token with 401 or with 403?"],
  ["qa","/qa/json-stringify-undefined-nan-null","Why does JSON.stringify drop undefined keys but turn NaN into null?"],
  ["qa","/qa/curl-data-implies-post-vs-get","Why does curl send a POST as soon as I add -d?"],
  ["qa","/qa/regex-greedy-vs-lazy-matching","Why does a greedy .* swallow the whole line while a lazy .*? stops at the first tag?"],
  ["qa","/qa/solana-priority-fee-to-validator-simd-0096","Who receives the Solana priority fee, and is any of it burned any more?"],
  ["qa","/qa/solana-base58-no-checksum-pitfalls","Why do Solana Base58 addresses have no checksum, and what happens when one character is wrong?"],
  ["qa","/qa/solana-rent-2575-lamports-simd-0437","Why is a Solana token account's rent 754,475 lamports today when guides say 2,039,280?"],
  ["qa","/qa/solana-setauthority-drainer-signature-check","How does one SetAuthority signature empty a Solana wallet?"],
  ["qa","/qa/run-solana-mcp-deno-zero-install","How do I run a Solana MCP server with one Deno URL and no install?"],
  ["qa","/qa/solana-versioned-transaction-v0-address-lookup-table","Why does a v0 transaction need an address lookup table to fit?"],
  ["qa","/qa/solana-blockhash-not-found-150-blocks","Why does a transaction fail with BlockhashNotFound after a minute?"],
  ["qa","/qa/solana-commitment-processed-confirmed-finalized","What is the difference between processed, confirmed and finalized?"],
  ["qa","/qa/solana-associated-token-account-derivation","How is an associated token account address derived, and why do two exist?"],
  ["qa","/qa/solana-token-2022-vs-spl-token-swap-fails","Why does a Token-2022 token show a balance but fail to swap?"],
  ["qa","/qa/solana-jito-tip-vs-priority-fee","Do I need a Jito tip, a priority fee, or both?"],
  ["qa","/qa/solana-simulate-transaction-passes-onchain-fails","Why does a simulation pass when the same transaction fails on-chain?"],
  ["qa","/qa/solana-getprogramaccounts-dataslice-memcmp","Why does getProgramAccounts return half a gigabyte?"],
  ["qa","/qa/jwt-alg-none-verification-bypass","Why does a token with alg:none pass verification?"],
  ["qa","/qa/cron-five-vs-six-fields-seconds","Why does a six-field cron expression fire at the wrong time?"],
  ["qa","/qa/sql-left-join-filter-where-becomes-inner","Why does a LEFT JOIN drop rows as soon as I filter in WHERE?"],
  ["qa","/qa/csv-quoting-comma-quote-linebreak","Why does one comma or quote break a CSV import?"],
  ["qa","/qa/btoa-throws-utf8-base64","Why does btoa() throw on a non-ASCII string?"],
  ["qa","/qa/uuid-v4-vs-v7-index-locality","Why do random UUID primary keys slow down inserts?"],
  ["qa","/qa/http-304-no-body-conditional-request","Why does a 304 response have no body?"],
  ["qa","/qa/solana-gettransaction-null-status-confirmed","Why is my transaction confirmed but getTransaction returns null?"],
  ["qa","/qa/solana-instruction-error-index","In InstructionError: [4, { Custom: 95 }], which instruction failed?"],
  ["qa","/qa/solana-two-calls-token-accounts-both-programs","Why do I need two calls to list a wallet's token accounts?"],
  ["qa","/qa/solana-durable-nonce-first-instruction","Why must AdvanceNonceAccount be the first instruction?"],
  ["qa","/qa/solana-getmultipleaccounts-100-limit","Why does getMultipleAccounts reject 101 addresses?"],
  ["qa","/qa/solana-getbalance-mint-lamports-not-supply","Why does getBalance() on a token mint return SOL instead of its supply?"],
  ["qa","/qa/solana-token-amount-decimals-uiamount","Why does a token balance come back as a huge integer?"],
  ["qa","/qa/javascript-date-only-string-parsed-as-utc","Why is new Date('2026-12-10') a different moment from new Date('2026-12-10T00:00')?"],
  ["qa","/qa/sql-count-star-vs-count-column-null","Why does COUNT(column) return fewer rows than COUNT(*)?"],
  ["qa","/qa/shell-unquoted-variable-word-splitting","Why does an unquoted $VAR lose its spaces?"],
  ["qa","/qa/git-rebase-rewrites-commit-hashes","Why does git rebase change every commit hash?"],
  ["qa","/qa/javascript-sort-default-string-order","Why does [10, 9, 100].sort() return [1, 10, 100, 9]?"],
  ["qa","/qa/javascript-await-inside-foreach","Why doesn't await inside forEach wait?"],
  ["qa","/qa/javascript-tofixed-rounding-1-005","Why does (1.005).toFixed(2) return \"1.00\"?"],
  ["qa","/qa/javascript-regex-global-lastindex","Why does the same regex test() return true and then false?"],
  ["qa","/qa/solana-mint-account-82-byte-layout","Where do supply and decimals live in a Solana mint account?"],
  ["qa","/qa/solana-getsignaturesforaddress-before-until","How do I page through getSignaturesForAddress without missing rows?"],
  ["qa","/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed","base64+zstd or jsonParsed: which getAccountInfo encoding should I ask for?"],
  ["qa","/qa/solana-v0-loaded-addresses-index-mapping","Which account does index 44 mean in a v0 transaction?"],
  ["qa","/qa/solana-system-transfer-12-byte-instruction-data","What are the 12 bytes in a SystemProgram transfer instruction?"],
  ["qa","/qa/solana-memo-utf8-bytes-1232-limit","How many Korean characters fit in a Solana Memo instruction?"],
  ["qa","/qa/solana-getslot-vs-getblockheight-skipped-slots","Why is getSlot always ahead of getBlockHeight by millions?"],
  ["qa","/qa/solana-getblocktime-null-vs-skipped-slot","Why does getBlockTime return null or -32007 for a slot?"],
  ["qa","/qa/solana-token-2022-account-type-byte-165","Why is a Token-2022 account 187 bytes when the layout is 165?"],
  ["qa","/qa/solana-epochinfo-slotindex-432000","How far into an epoch are we, from getEpochInfo?"],
  ["qa","/qa/javascript-object-keys-integer-order","Why does my object's key order change when I add a number?"],
  ["qa","/qa/javascript-promise-all-vs-allsettled","Does Promise.all stop the other promises when one fails?"],
  ["qa","/qa/javascript-structuredclone-vs-json-roundtrip","Is JSON.parse(JSON.stringify(x)) a safe deep copy?"],
  ["qa","/qa/python-dict-insertion-order-defaultdict","When does a Python dict read change the dict?"],
  ["qa","/qa/sql-order-by-nulls-first-last","Where do NULLs sort, and why does it differ between databases?"],
  ["qa","/qa/sql-limit-without-order-by","Why does LIMIT 1 return a different row after a delete?"],
  ["qa","/qa/http-301-302-vs-307-308-post-body","Why does my POST arrive as a GET after a redirect?"],
  ["qa","/qa/http-content-length-vs-chunked-transfer","Why does a response have Transfer-Encoding and no Content-Length?"],
  ["qa","/qa/git-detached-head-commit-recovery","I committed on a detached HEAD — where did the commit go?"],
  ["qa","/qa/shell-set-e-does-not-exit","Why does set -e not stop my script when a command fails?"],
  ["qa","/qa/solana-computebudget-instruction-tags","What do the four ComputeBudget instruction tags mean?"],
  ["qa","/qa/solana-base-fee-5000-lamports-signature","Why is every Solana fee a multiple of 5,000 lamports?"],
  ["qa","/qa/solana-message-header-3-bytes","What do the three header bytes of a Solana message mean?"],
  ["qa","/qa/solana-token-account-165-byte-layout","Where does a token account keep its owner and its balance?"],
  ["qa","/qa/solana-transferchecked-4-accounts","Why does TransferChecked take four accounts and Transfer three?"],
  ["qa","/qa/solana-anchor-instruction-discriminator-8-bytes","How does an Anchor program know which instruction was called?"],
  ["qa","/qa/solana-getleaderschedule-432000-assignments","Why does getLeaderSchedule return 432,000 slot entries?"],
  ["qa","/qa/solana-getrecentprioritizationfees-zero-median","Why does getRecentPrioritizationFees return mostly zero?"],
  ["qa","/qa/solana-version1-transaction-config","What is a version 1 Solana transaction?"],
  ["qa","/qa/solana-failed-transaction-census","How many Solana transactions in a block actually fail?"],
  ["qa","/qa/node-readfile-vs-createreadstream","Why does fs.readFileSync run out of memory on a large file?"],
  ["qa","/qa/node-fetch-timeout-abortsignal","Why does fetch never time out?"],
  ["qa","/qa/python-mutable-default-argument","Why does a Python default argument keep its value between calls?"],
  ["qa","/qa/bash-double-bracket-vs-single-bracket","Why does [ $x = \"a b\" ] fail while [[ works?"],
  ["qa","/qa/curl-silent-vs-fail-flags","Why does curl -sf print nothing when the request fails?"],
  ["qa","/qa/git-revert-vs-reset-soft","Does git revert delete a commit?"],
  ["qa","/qa/sql-join-fanout-double-count","Why does a JOIN make my SUM too large?"],
  ["qa","/qa/node-event-loop-microtask-timer-order","Why does my 0 ms timer fire after 25 ms?"],
  ["qa","/qa/regex-catastrophic-backtracking","Why does this regex take 840 ms on 28 characters?"],
  ["qa","/qa/sql-union-vs-union-all","Why is UNION slower than UNION ALL?"],
  ["qa","/qa/node-readfile-eisdir-no-path","Why does fs.readFile on a directory say EISDIR with no path?"],
  ["qa","/qa/bash-kill-sigquit-background-ignored","Why is kill -QUIT silently ignored on a bash background job?"],
  ["qa","/qa/linux-timeout-kill-signal-exit-code","Why does timeout -s KILL return 137 instead of 124?"],
  ["qa","/qa/http-206-content-range-vs-416","When should a server answer 206 and when 416?"],
  ["qa","/qa/execve-arg-max-single-argument-limit","Why does one long argument fail with E2BIG below ARG_MAX?"],
  ["qa","/qa/javascript-array-at-negative-index","Why does arr[-1] return undefined when arr.at(-1) works?"],
  ["qa","/qa/git-cherry-pick-new-commit-hash","Does git cherry-pick keep the original commit hash?"],
  ["qa","/qa/sql-not-in-null-subquery","Why does NOT IN with a subquery return no rows?"],
  ["qa","/qa/python-round-half-even","Why does Python round(2.5) give 2 and not 3?"],
  ["qa","/qa/linux-chmod-x-directory-traversal","Why can I list a directory I cannot open a file from?"],
  ["qa","/qa/node-json-parse-prototype-pollution-proto","Does JSON.parse() keep a __proto__ key, or does it pollute the prototype?"],
  ["qa","/qa/node-buffer-alloc-vs-allocunsafe","What is the difference between Buffer.alloc and Buffer.allocUnsafe?"],
  ["qa","/qa/node-path-join-vs-resolve","Why does path.join('/a', '/b') give '/a/b' when path.resolve gives '/b'?"],
  ["qa","/qa/bash-subshell-pipe-variable-lost","Why is a variable set inside 'cmd | while read' empty afterwards?"],
  ["qa","/qa/git-reset-soft-mixed-hard-reflog","What do git reset --soft, --mixed and --hard each change?"],
  ["qa","/qa/sqlite-wal-checkpoint-concurrent-reader","Why does PRAGMA wal_checkpoint(TRUNCATE) return busy=1 and leave the WAL huge?"],
  ["qa","/qa/python-dict-iteration-runtimeerror-changed-size","Why does deleting from a dict in a for loop raise RuntimeError: dictionary changed size?"],
  ["qa","/qa/python-json-dumps-ensure-ascii-korean","Why does json.dumps turn Korean into \\uc548 escapes, and should I stop it?"],
  ["qa","/qa/linux-symlink-relative-target-resolution","Is the target of ln -s ../a b/c resolved from my shell's directory or from b?"],
  ["qa","/qa/sql-having-vs-where-grouping","Why can't COUNT(*) go in WHERE, and what does HAVING do instead?"],
  ["qa","/qa/javascript-object-freeze-shallow-nested","Does Object.freeze() stop a nested object from changing?"],
  ["qa","/qa/node-require-cache-module-reload","Why does editing a required module change nothing until I restart Node?"],
  ["qa","/qa/python-shallow-copy-nested-list","Why does a copied Python list of lists still change when I edit the copy?"],
  ["qa","/qa/bash-empty-array-set-u-quoting","Why does an empty array under set -u print one blank line and still fail on ${arr[0]}?"],
  ["qa","/qa/git-stash-untracked-files","Why does git stash leave my new files behind?"],
  ["qa","/qa/sqlite-unique-null-multiple-rows","Why does a UNIQUE column accept more than one NULL in SQLite?"],
  ["qa","/qa/http-expect-100-continue-delay","Why does a POST wait one second before its body is sent?"],
  ["qa","/qa/linux-hardlink-vs-symlink-delete","What happens to a hard link and a symlink when the original file is deleted?"],
  ["qa","/qa/node-writable-write-false-drain","Why does stream.write() return false, and what must happen before the next write?"],
  ["qa","/qa/python-int-interning-256","Why is 256 the same object as 256 but 257 is not?"],
  ["qa","/qa/solana-keypair-json-64-bytes-vs-32-seed","Why does my Solana keypair JSON have 64 numbers when the seed is 32 bytes?"],
  ["qa","/qa/solana-wrapped-sol-wsol-unwrap-syncnative","What is wrapped SOL (wSOL), and why does a swap ask for a token account?"],
  ["qa","/qa/solana-account-loaded-twice-duplicate-account-keys","Why does Solana reject my transaction with \"Account loaded twice\"?"],
  ["qa","/qa/solana-cannot-send-full-sol-balance-rent-exempt","Why can't I send my whole SOL balance from Phantom or another wallet?"],
  ["qa","/qa/solana-token-metadata-missing-phantom-metaplex","Why does my Solana token show as \"Unknown\" with no name or logo in Phantom?"],
  ["qa","/qa/solana-phantom-transaction-dropped-unconfirmed","Why did Phantom say my transaction may have been dropped, and did my money move?"],
  ["qa","/qa/crypto-usdt-sent-wrong-network-recovery","I sent USDT on the wrong network — can I get it back?"],
  ["qa","/qa/crypto-exchange-deposit-memo-tag-missing","I forgot the memo or tag on an exchange deposit — is my crypto lost?"],
  ["qa","/qa/crypto-metamask-nonce-too-low-stuck-transaction","Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?"],
  ["qa","/qa/crypto-bip39-mnemonic-checksum-invalid-word","Why does my wallet say my 12-word recovery phrase is invalid?"],
  ["qa","/qa/chrome-err-connection-timed-out","How do I fix ERR_CONNECTION_TIMED_OUT in Chrome or Edge?"],
  ["qa","/qa/chrome-err-ssl-protocol-error","How do I fix ERR_SSL_PROTOCOL_ERROR in Chrome?"],
  ["qa","/qa/chrome-dns-probe-finished-nxdomain","How do I fix DNS_PROBE_FINISHED_NXDOMAIN in Chrome?"],
  ["qa","/qa/chrome-status-access-violation","How do I fix STATUS_ACCESS_VIOLATION in Chrome or Edge?"],
  ["qa","/qa/chrome-aw-snap-page-crash","What does Aw, Snap! mean and how do I fix it in Chrome?"],
  ["qa","/qa/chrome-your-connection-is-not-private","How do I fix Your connection is not private in Chrome?"],
  ["qa","/qa/chrome-err-cache-miss-form-resubmission","How do I fix ERR_CACHE_MISS and Confirm Form Resubmission?"],
  ["qa","/qa/chrome-err-too-many-redirects","How do I fix ERR_TOO_MANY_REDIRECTS in Chrome?"],
  ["qa","/qa/chrome-webgl-not-supported","Why does Chrome say WebGL is not supported, and how do I fix it?"],
  ["qa","/qa/chrome-microphone-camera-permission-blocked","Why is my microphone or camera blocked in Chrome, and how do I allow it?"],
  ["qa","/qa/chrome-download-failed-network-error","How do I fix Download failed - Network error in Chrome?"],
  ["qa","/qa/chrome-extension-corrupted-could-not-load-manifest","How do I fix a corrupted Chrome extension or 'Could not load manifest'?"],
  ["qa","/qa/localstorage-quota-exceeded","Why does Local Storage throw QuotaExceededError, and how do I fix it?"],
  ["qa","/qa/chrome-err-connection-reset","How do I fix ERR_CONNECTION_RESET in Chrome or Edge?"],
  ["qa","/qa/windows-korean-ime-hangul-not-typing","Why can't I type Korean or switch with the Hangul key on Windows 11?"],
  ["qa","/qa/windows-fullwidth-halfwidth-hangul-wake","Why is my Korean keyboard typing full-width letters like ｗａｋｅ?"],
  ["qa","/qa/windows-ctrl-key-stuck-sticky-keys","Why is my Ctrl key stuck or are my shortcuts misfiring on Windows?"],
  ["qa","/qa/windows-0x80070005-access-is-denied","How do I fix Windows error 0x80070005 (Access is denied)?"],
  ["qa","/qa/windows-0x80070002-file-not-found","How do I fix Windows error 0x80070002 (The system cannot find the file specified)?"],
  ["qa","/qa/windows-0x800f0922-update-error","How do I fix Windows Update or .NET error 0x800f0922?"],
  ["qa","/qa/windows-sfc-scannow-dism-restorehealth","How do I repair Windows with SFC and DISM (scannow / RestoreHealth)?"],
  ["qa","/qa/the-file-is-too-large-for-the-destination-file-system","How do I fix 'The file is too large for the destination file system'?"],
  ["qa","/qa/another-program-is-currently-using-this-file","How do I fix 'Another program is currently using this file' in Windows?"],
  ["qa","/qa/windows-0xc000007b-application-unable-to-start","How do I fix 'The application was unable to start correctly (0xc000007b)'?"],
  ["qa","/qa/windows-0xc0000142-dll-initialization-failed","How do I fix 'The application was unable to start correctly (0xc0000142)'?"],
  ["qa","/qa/windows-smartscreen-protected-your-pc","How do I get past 'Windows protected your PC' SmartScreen?"],
  ["qa","/qa/windows-user-profile-service-failed-sign-in","How do I fix 'The User Profile Service failed the sign-in'?"],
  ["qa","/qa/windows-printer-error-0x0000011b","How do I fix printer error 0x0000011b when adding a network printer?"],
  ["qa","/qa/windows-network-folder-0x800704cf","How do I fix error 0x800704cf when opening a shared network folder?"],
  ["qa","/qa/windows-disk-write-protected","How do I remove write protection from a USB drive or disk on Windows?"],
  ["qa","/qa/solana-account-does-not-exist-new-wallet","Why does Solana Explorer say “Account does not exist” for a new wallet?"],
  ["qa","/qa/solana-phantom-balance-not-updating","Why is my Phantom balance wrong, stale or not updating?"],
  ["qa","/qa/solana-phantom-connect-popup-not-opening","Why won't Phantom connect or open a popup on a website?"],
  ["qa","/qa/solana-phantom-token-hidden-missing","Why is my token missing or flagged as spam in Phantom?"],
  ["qa","/qa/solana-phantom-no-quotes-available-swap","Why does Phantom say “No quotes available” when I swap?"],
  ["qa","/qa/solana-phantom-cant-send-or-sell-token","Why can't I send or sell a token in Phantom?"],
  ["qa","/qa/solana-ledger-blind-signing-required","Why does Ledger say blind signing is required for Solana?"],
  ["qa","/qa/solana-ledger-transport-error-device-not-found","How do I fix TransportError or “device not found” with Ledger on Solana?"],
  ["qa","/qa/solana-staking-unstake-deactivation-epoch","Why is my unstaked SOL still deactivating, and when can I withdraw it?"],
  ["qa","/qa/solana-usdc-usdt-official-mint-address","What is the official USDC or USDT mint address on Solana?"],
  ["qa","/qa/solana-airdrop-claim-failed","Why did my Solana airdrop claim transaction fail?"],
  ["qa","/qa/solana-solscan-transaction-not-found","Why doesn't my Solana transaction show on Solscan or Explorer yet?"],
  ["qa","/qa/solana-devnet-airdrop-faucet-410","Why does “solana airdrop” fail on devnet with a rate limit or HTTP 410?"],
  ["qa","/qa/solana-walletconnect-session-expired-qr","Why does WalletConnect say “session expired” or show a QR code that won't work?"],
  ["qa","/qa/solana-seed-phrase-restores-different-address","Why does my seed phrase restore a different address in another wallet?"],
  ["qa","/qa/crypto-metamask-execution-reverted","What does “execution reverted” mean in MetaMask?"],
  ["qa","/qa/crypto-metamask-gas-estimation-failed","Why does MetaMask say “Gas estimation failed”?"],
  ["qa","/qa/crypto-metamask-insufficient-funds-for-gas","How do I fix “insufficient funds for gas * price + value” in MetaMask?"],
  ["qa","/qa/crypto-metamask-unrecognized-chain-id","How do I fix “Unrecognized chain ID” in MetaMask?"],
  ["qa","/qa/crypto-metamask-token-not-showing-import","How do I add a token to MetaMask that isn't showing?"],
  ["qa","/qa/crypto-ethereum-transaction-out-of-gas","Why did my Ethereum transaction fail with “Out of Gas”?"],
  ["qa","/qa/crypto-uniswapv2router-expired-deadline","Why does Uniswap say “UniswapV2Router: EXPIRED”?"],
  ["qa","/qa/crypto-pancakeswap-insufficient-output-amount","Why does PancakeSwap say INSUFFICIENT_OUTPUT_AMOUNT?"],
  ["qa","/qa/crypto-binance-withdrawal-network-congestion","Why does Binance say network congestion and pause withdrawals?"],
  ["qa","/qa/crypto-exchange-minimum-deposit-not-credited","What happens if my deposit is below the exchange minimum?"],
  ["qa","/qa/crypto-coinbase-withdrawal-pending","Why is my Coinbase withdrawal still pending?"],
  ["qa","/qa/crypto-bitcoin-transaction-stuck-unconfirmed","Why is my Bitcoin transaction still unconfirmed, and how do I unstick it?"],
  ["qa","/qa/crypto-trc20-usdt-transfer-out-of-energy","Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?"],
  ["qa","/qa/crypto-arbitrum-withdrawal-7-days-challenge-period","Why does an Arbitrum withdrawal to Ethereum take about 7 days?"],
  ["qa","/qa/crypto-sent-wrong-address-recovery","I sent crypto to the wrong address — can it be recovered?"],
  ["qa","/qa/solana-priority-fee-too-low","Why is my Solana transaction not landing even with a priority fee?"],
  ["qa","/qa/solana-compute-unit-limit-exceeded","What does “exceeded maximum computation units” mean on Solana?"],
  ["qa","/qa/solana-jito-tip-not-landed","Why didn't my Jito bundle land even though I paid a tip?"],
  ["qa","/qa/pumpfun-bonding-curve-migration-paused","Why is a pump.fun token stuck on the bonding curve or its migration paused?"],
  ["qa","/qa/raydium-lp-remove-liquidity-failed","Why does removing liquidity from a Raydium pool fail?"],
  ["qa","/qa/solflare-extension-locked-not-signing","Why is my Solflare extension locked and not signing transactions?"],
  ["qa","/qa/solana-spl-token-burn-close-account-rent","How do I burn an SPL token and close the token account to get its rent back?"],
  ["qa","/qa/solana-wrapped-sol-unwrap-stuck","Why is my wrapped SOL stuck, and how do I unwrap it back to SOL?"],
  ["qa","/qa/solana-program-failed-to-complete-out-of-compute","What does “Program failed to complete: out of compute units” mean?"],
  ["qa","/qa/solana-signature-verification-failed","Why does Solana return “Signature verification failed”?"],
  ["qa","/qa/solana-anchor-account-discriminator-mismatch","What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?"],
  ["qa","/qa/solana-ata-already-exists-init-if-needed","Why does creating a token account fail with “account already in use”, and what does init_if_needed do?"],
  ["qa","/qa/solana-alt-lookup-table-not-found","What does “AddressTableLookupNotFound” or “lookup table not found” mean on Solana?"],
  ["qa","/qa/solana-versioned-transaction-legacy-wallet","Why does my wallet reject a versioned (v0) transaction?"],
  ["qa","/qa/solana-nft-compressed-cnft-not-showing","Why isn't my compressed NFT (cNFT) showing in my wallet or on Solscan?"],
  ["qa","/qa/solana-token-freeze-authority-warning","What does the “freeze authority is active” warning mean when buying a Solana token?"],
  ["qa","/qa/solana-rpc-node-behind-slots","What does “Node is behind” or a stale slot from a Solana RPC mean?"],
  ["qa","/qa/solana-memo-program-invalid-utf8","Why does a Solana Memo program transaction fail with “Invalid UTF-8” or invalid instruction data?"],
  ["qa","/qa/solana-stake-pool-withdraw-delay","Why is my Solana stake pool withdrawal taking so long?"],
  ["qa","/qa/solana-jupiter-limit-order-not-filling","Why isn't my Jupiter limit order filling?"],
  ["qa","/qa/crypto-base-network-eth-not-showing","Why is my ETH on Base not showing in MetaMask or my wallet?"],
  ["qa","/qa/crypto-polygon-matic-pol-migration-stuck","Why is my MATIC to POL migration stuck or my POL not showing?"],
  ["qa","/qa/crypto-optimism-withdrawal-7-days","Why does an Optimism withdrawal to Ethereum take 7 days?"],
  ["qa","/qa/crypto-usdc-erc20-vs-native-bridge","What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?"],
  ["qa","/qa/crypto-approve-unlimited-token-allowance-revoke","Should I revoke unlimited token approvals, and how do I do it?"],
  ["qa","/qa/crypto-hardware-wallet-contract-data-disabled","Why does my hardware wallet say contract data or blind signing is disabled?"],
  ["qa","/qa/crypto-okx-withdrawal-suspended-maintenance","Why is my OKX withdrawal suspended for maintenance or network congestion?"],
  ["qa","/qa/crypto-bybit-2fa-lost-reset","How do I reset Bybit 2FA if I lost my authenticator or phone?"],
  ["qa","/qa/crypto-upbit-travel-rule-deposit-blocked","Why is my deposit to Upbit blocked by the Travel Rule?"],
  ["qa","/qa/crypto-bithumb-external-wallet-whitelist","Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?"],
  ["qa","/qa/crypto-krw-exchange-memo-missing","I sent crypto to Upbit or Bithumb without the memo or tag — can I recover it?"],
  ["qa","/qa/crypto-ton-tonkeeper-comment-missing","Why was my TON deposit not credited because the comment was missing?"],
  ["qa","/qa/crypto-sui-gas-object-locked","Why does Sui say my gas object is locked or unavailable?"],
  ["qa","/qa/crypto-aptos-sequence-number-too-old","Why does Aptos say “sequence number too old” or reject a transaction?"],
  ["qa","/qa/crypto-tron-trc20-bandwidth-insufficient","Why does my TRC-20 transfer fail with insufficient bandwidth?"],
  ["qa","/qa/crypto-avalanche-c-chain-vs-x-chain","What is the difference between Avalanche’s C-Chain and X-Chain, and why did my transfer go to the wrong one?"],
  ["qa","/qa/crypto-cosmos-ibc-timeout-refund","Why is my Cosmos IBC transfer stuck, and will a timed-out transfer be refunded?"],
  ["qa","/qa/crypto-uniswap-permit2-signature-error","Why does Uniswap say my Permit2 signature expired or is invalid?"],
  ["qa","/qa/crypto-aave-health-factor-liquidation-threshold","How is the Aave health factor calculated, and when is a position liquidated?"],
  ["qa","/qa/crypto-ens-domain-resolver-not-set","Why does my ENS name say the resolver is not set or resolve to nothing?"],
  ["qa","/qa/crypto-ledger-live-synchronization-error","How do I fix a Ledger Live synchronization error?"],
  ["qa","/qa/crypto-trezor-passphrase-hidden-wallet","Why does my Trezor show an empty wallet after I enter my seed phrase or passphrase?"],
  ["qa","/qa/crypto-metamask-pending-transaction-cancel-nonce","How do I cancel or speed up a stuck pending MetaMask transaction?"],
  ["qa","/qa/crypto-erc20-transfer-from-exceeds-allowance","What does “ERC20: transfer amount exceeds allowance” mean?"],
  ["qa","/qa/crypto-solidity-arithmetic-overflow-panic-0x11","What is Solidity panic 0x11, and why does my contract revert with arithmetic overflow?"],
  ["qa","/qa/crypto-wrapped-eth-weth-unwrap-gas","Why do I have WETH instead of ETH, and how do I unwrap it?"],
  ["qa","/qa/crypto-stablecoin-depeg-curve-slippage","Why did my stablecoin swap on Curve lose money when the peg slipped?"],
  ["qa","/qa/crypto-dusting-attack-unknown-token-wallet","What is a dusting attack, and is an unknown token in my wallet dangerous?"],
  ["qa","/qa/crypto-fake-airdrop-nft-burn-scam","Is a “burn this NFT to claim an airdrop” site a scam?"],
  ["qa","/qa/crypto-seed-phrase-phishing-typed-on-site","I typed my seed phrase into a website — what should I do right now?"],
  ["qa","/qa/solana-raydium-clmm-position-out-of-range","What does “position is out of range” mean on a Raydium CLMM pool?"],
  ["qa","/qa/solana-orca-whirlpool-tick-array-error","Why does Orca Whirlpool return “TickArrayNotFound” or a tick-array error?"],
  ["qa","/qa/solana-kamino-vault-withdraw-paused","Why is my Kamino vault withdrawal paused or delayed?"],
  ["qa","/qa/solana-marginfi-health-factor-borrow-limit","How do MarginFi health factor and borrow limits work on Solana?"],
  ["qa","/qa/solana-jito-sol-unstake-delayed-ticket","Why is my Jito SOL unstake delayed or still showing a ticket?"],
  ["qa","/qa/solana-marinade-msol-delayed-unstake","Why does Marinade mSOL take days to unstake, and where is my SOL?"],
  ["qa","/qa/solana-pyth-oracle-price-stale-error","What does a stale price from a Pyth oracle mean on Solana?"],
  ["qa","/qa/solana-metaplex-core-nft-freeze","Why is my Metaplex Core NFT frozen, and how is Core different from Token Metadata?"],
  ["qa","/qa/solana-tensor-bid-pool-insufficient-sol","Why does Tensor say I have insufficient SOL to place a bid pool or buy now?"],
  ["qa","/qa/solana-magic-eden-listing-expired","Why did my Magic Eden NFT listing expire or not sell?"],
  ["qa","/qa/solana-token-2022-permanent-delegate-risk","What is a Token-2022 permanent delegate, and why is it a risk?"],
  ["qa","/qa/solana-token-2022-non-transferable-soulbound","Why can't I send or sell a Token-2022 non-transferable token?"],
  ["qa","/qa/solana-rpc-getprogramaccounts-disabled","Why does my Solana RPC return “getProgramAccounts is disabled”?"],
  ["qa","/qa/solana-websocket-subscription-dropped","Why does my Solana WebSocket subscription keep dropping or go silent?"],
  ["qa","/qa/solana-durable-nonce-already-used","Why does a durable nonce transaction fail with “nonce already used” or an expired blockhash?"],
  ["qa","/qa/solana-phantom-hardware-ledger-usb-hid","Why won't Phantom detect my Ledger over USB (HID) on Chrome or Firefox?"],
  ["qa","/qa/solana-backpack-xft-session-error","Why does Backpack show an XFT session error or fail to sign in?"],
  ["qa","/qa/solana-jupiter-dca-order-skipped","Why was my Jupiter DCA order skipped or not executed?"],
  ["qa","/qa/solana-jupiter-perps-liquidation-price","How does Jupiter Perps calculate liquidation price and keep my position safe?"],
  ["qa","/qa/solana-pumpfun-comment-thread-spam-hidden","Why is my comment hidden or marked as spam on a pump.fun thread?"],
  ["qa","/qa/crypto-wormhole-vaa-redeem-not-found","Why does Wormhole say the VAA is not found or already redeemed?"],
  ["qa","/qa/crypto-layerzero-lz-scan-inflight-stuck","Why is my LayerZero transfer stuck as Inflight on LayerZero Scan?"],
  ["qa","/qa/crypto-stargate-bridge-dst-gas-low","Why does a Stargate bridge transaction fail with “dst gas too low” or deploy/get stuck on the destination?"],
  ["qa","/qa/crypto-across-bridge-relayer-fill-delay","Why is my Across bridge transfer taking longer than the usual few seconds?"],
  ["qa","/qa/crypto-binance-p2p-appeal-frozen-order","How do I appeal a Binance P2P order that is frozen or disputed?"],
  ["qa","/qa/crypto-binance-futures-adl-auto-deleveraging","What is Binance Futures ADL (auto-deleveraging), and why was my position closed?"],
  ["qa","/qa/crypto-okx-unified-account-margin-ratio","How is the OKX unified account margin ratio calculated, and when is it liquidated?"],
  ["qa","/qa/crypto-bybit-copy-trading-slippage","Why does Bybit copy trading fill at a worse price or show slippage?"],
  ["qa","/qa/crypto-kucoin-trading-password-reset","How do I reset my KuCoin trading password if I forgot it?"],
  ["qa","/qa/crypto-gateio-startup-kyc-restricted","Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?"],
  ["qa","/qa/crypto-coinbase-account-under-review-hold","Why is my Coinbase account under review or my funds on hold?"],
  ["qa","/qa/crypto-kraken-ach-withdrawal-7-day-hold","Why does Kraken hold my USD deposit or withdrawal for 7 days after an ACH transfer?"],
  ["qa","/qa/crypto-upbit-withdraw-limit-24h-first-deposit","Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?"],
  ["qa","/qa/crypto-bithumb-travel-rule-metamask-verify","Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?"],
  ["qa","/qa/crypto-metamask-snap-permission-blocked","Why does MetaMask say a Snap is blocked or I don't have permission?"],
  ["qa","/qa/crypto-rabby-wallet-simulation-mismatch","Why does Rabby's simulation show a different result from what happens on-chain?"],
  ["qa","/qa/crypto-safe-multisig-threshold-not-met","Why can't a Safe multisig transaction execute — what does “threshold not met” mean?"],
  ["qa","/qa/crypto-gnosis-safe-nonce-out-of-order","Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?"],
  ["qa","/qa/crypto-eip-1559-max-fee-below-base-fee","Why is my Ethereum transaction rejected with “max fee per gas less than block base fee”?"],
  ["qa","/qa/crypto-eip-712-typed-data-domain-mismatch","What does an EIP-712 typed data domain mismatch mean when a signature is rejected?"],
  ["qa","/qa/crypto-eth-validator-exit-queue-days","How long is the Ethereum validator exit queue, and where does my ETH go after exiting?"],
  ["qa","/qa/crypto-lido-steth-withdrawal-queue-time","Why does a Lido stETH withdrawal take days, and how do I claim my ETH?"],
  ["qa","/qa/crypto-eigenlayer-restaking-7-day-escrow","Why is my restaked ETH locked in an EigenLayer 7-day withdrawal escrow?"],
  ["qa","/qa/crypto-pendle-pt-yt-maturity-redemption","What happens to Pendle PT and YT at maturity, and how do I redeem them?"],
  ["qa","/qa/crypto-hyperliquid-usdc-arbitrum-bridge","How do I bridge USDC from Arbitrum to Hyperliquid, and why is my deposit missing?"],
  ["qa","/qa/crypto-ton-jetton-wallet-not-deployed","Why does my TON wallet say the Jetton wallet is not deployed, and can I still receive or send?"],
  ["qa","/qa/crypto-btc-ordinals-brc20-dust-utxo","What is a dust UTXO, and why won't my Bitcoin Ordinals or BRC-20 transaction broadcast?"],
  ["qa","/qa/crypto-btc-rbf-replace-by-fee-stuck","How does Replace-by-Fee (RBF) unstick a Bitcoin transaction, and why is RBF not available?"],
  ["qa","/qa/crypto-wallet-drainer-setapprovalforall-nft","How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?"],
  ["qa","/qa/crypto-exchange-api-key-ip-whitelist-error","Why does my exchange API key fail with an IP whitelist or valid-permission error?"],
  ["qa","/qa/solana-drift-perp-margin-liquidation","Why was my Drift perp position liquidated, and how does Drift calculate margin?"],
  ["qa","/qa/solana-sanctum-lst-infinity-swap","Why does my Sanctum Infinity (INF) swap or withdrawal take longer than expected?"],
  ["qa","/qa/solana-squads-multisig-threshold-execute","Why won't my Squads multisig transaction execute after enough members approved?"],
  ["qa","/qa/solana-dialect-blinks-action-failed","Why does a Solana Blink or Solana Action fail with “action failed” when I press it?"],
  ["qa","/qa/solana-helius-das-api-asset-not-found","Why does the Helius DAS API return “asset not found” for a Solana NFT or token?"],
  ["qa","/qa/solana-quicknode-add-on-rate-limit","Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?"],
  ["qa","/qa/solana-anchor-idl-account-not-found","Why does Anchor say “Account Not Found” or fail to load the IDL for my program?"],
  ["qa","/qa/solana-spl-governance-realm-vote-weight","How is voting weight counted in an SPL Governance realm, and why didn't my vote count?"],
  ["qa","/qa/solana-bonkbot-buy-failed-slippage","Why does BONKbot say my buy failed because of slippage or “too much slippage”?"],
  ["qa","/qa/solana-trojan-bot-mev-protect-slow","Why is Trojan Bot with MEV Protect on so much slower than a normal buy?"],
  ["qa","/qa/solana-photon-sol-priority-fee-setting","How do I set the priority fee in Photon, and why is my swap paying too much SOL?"],
  ["qa","/qa/solana-bullx-limit-order-not-triggered","Why didn't my BullX limit order trigger even though the price hit my target?"],
  ["qa","/qa/solana-dexscreener-token-info-update-paid","Why does DexScreener ask me to pay to update my token's info or socials?"],
  ["qa","/qa/solana-rugcheck-danger-top-holders-pct","What does a “Danger” top-holders percentage mean on RugCheck?"],
  ["qa","/qa/solana-sol-incinerator-burn-scam-nft","Is the “burn this NFT with sol-incinerator” airdrop a scam?"],
  ["qa","/qa/solana-jupiter-swap-insufficient-sol-rent","Why does Jupiter say “insufficient SOL” when I have SOL, or fail on rent for a new token account?"],
  ["qa","/qa/solana-phantom-browser-extension-freeze","Why does my Phantom browser extension freeze or make the whole browser unresponsive?"],
  ["qa","/qa/solana-solflare-staking-reward-not-showing","Why don't my Solflare staking rewards show up in the wallet?"],
  ["qa","/qa/solana-ledger-solana-app-update-required","Why does Phantom or Solflare say the Ledger Solana app must be updated?"],
  ["qa","/qa/solana-pumpfun-dev-sold-all-warning","What does the “dev sold all” warning on pump.fun mean for a token?"],
  ["qa","/qa/crypto-gmx-v2-order-execution-fee","What is the GMX V2 order execution fee, and why was my swap charged an extra fee?"],
  ["qa","/qa/crypto-dydx-v4-usdc-ibc-deposit","Why didn't my USDC deposit arrive on dYdX v4, or why does it say the IBC transfer failed?"],
  ["qa","/qa/crypto-ethena-usde-cooldown-7-days","Why does Ethena USDe redemption take 7 days, and can I get out sooner?"],
  ["qa","/qa/crypto-makerdao-sky-usds-upgrade","How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?"],
  ["qa","/qa/crypto-curve-3pool-imbalance-slippage","Why is swapping in Curve 3pool giving me more slippage than the fee suggests?"],
  ["qa","/qa/crypto-1inch-fusion-order-expired","Why did my 1inch Fusion order expire or not get filled?"],
  ["qa","/qa/crypto-cowswap-mev-protection-pending","Why is my CoW Swap order pending so long, and is it stuck?"],
  ["qa","/qa/crypto-polymarket-usdc-e-vs-native","Why can't I deposit to Polymarket with native USDC, or why must I use USDC.e?"],
  ["qa","/qa/crypto-zksync-era-withdrawal-delay","Why does a zkSync Era withdrawal to Ethereum take hours or days?"],
  ["qa","/qa/crypto-starknet-braavos-argent-deploy","Why does my Starknet account show “deploy” or fail in Braavos or Argent?"],
  ["qa","/qa/crypto-scroll-l2-bridge-claim-gas","Why can't I claim my Scroll bridge withdrawal, or why does it say insufficient gas?"],
  ["qa","/qa/crypto-linea-bridge-manual-claim","How do I manually claim a Linea withdrawal after it is ready?"],
  ["qa","/qa/crypto-blast-eth-yield-claim-gas","Why can't I claim my Blast ETH yield or gas revenue, and what gas does it need?"],
  ["qa","/qa/crypto-solana-to-base-usdc-cctp","How do I move USDC from Solana to Base with CCTP, and why did it fail?"],
  ["qa","/qa/crypto-circle-cctp-attestation-pending","Why is my Circle CCTP attestation still pending, and how long does it take?"],
  ["qa","/qa/crypto-coinbase-wallet-smart-wallet-passkey","How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?"],
  ["qa","/qa/crypto-trust-wallet-bnb-beacon-migration","How do I migrate my BNB Beacon Chain tokens in Trust Wallet before the chain shuts down?"],
  ["qa","/qa/crypto-exodus-wallet-high-btc-fee","Why is Exodus quoting such a high Bitcoin network fee, and how do I lower it?"],
  ["qa","/qa/crypto-bitget-withdrawal-risk-control","Why is my Bitget withdrawal frozen under risk control, and how do I release it?"],
  ["qa","/qa/crypto-mexc-assessment-zone-delist","What does it mean when MEXC puts a token in the “assessment zone” or announces a delisting?"],
  ["qa","/qa/crypto-htx-kyc-level-withdraw-limit","Why does HTX limit my withdrawal because of my KYC verification level?"],
  ["qa","/qa/crypto-korbit-travel-rule-whitelist","Why can't I withdraw from Korbit to an external wallet without registering it first?"],
  ["qa","/qa/crypto-coinone-kakao-bank-limit-krw","Why is there a KakaoBank KRW deposit or withdrawal limit on Coinone, and how do I lift it?"],
  ["qa","/qa/crypto-eip-7702-delegation-phishing-sweep","What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?"],
  ["qa","/qa/crypto-crypto-tax-fifo-cost-basis-error","Why is my crypto tax cost basis wrong when I use FIFO?"],
  ["qa","/qa/crypto-koinly-api-sync-missing-tx","Why are transactions missing after Koinly's API sync, and how do I fix it?"],
  ["qa","/qa/crypto-hardware-wallet-fake-tampered-seed","How do I spot a fake or tampered hardware wallet seed before the first withdrawal?"],
  ["qa","/qa/crypto-clipboard-hijacker-malware-address","Why did my crypto go to a different address than the one I copied?"],
  ["qa","/qa/crypto-discord-fake-collab-land-verify","Is the “collab” or “land the role, verify here” message in a Discord server a scam?"],
  ["qa","/qa/crypto-telegram-fake-safeguard-bot-scam","Is a Telegram “safeguard” or “security” bot asking me to verify my wallet a scam?"],
  ["qa","/qa/solana-mobile-saga-seeker-seed-vault","How does the Seed Vault on a Solana Seeker (or Saga) store my seed phrase, and why will my wallet not import it?"],
  ["qa","/qa/solana-phantom-mobile-inapp-browser-connect","Why won't a dApp connect to my Phantom mobile wallet in the in-app browser?"],
  ["qa","/qa/solana-solflare-burner-wallet-create","How do I create and use a Solflare burner wallet, and why is it not showing up?"],
  ["qa","/qa/solana-backpack-mad-lads-staking","Why can't I stake or unstake my Mad Lads in Backpack, or where are my staking rewards?"],
  ["qa","/qa/solana-meteora-dlmm-bin-out-of-range","Why does my Meteora DLMM position show out of range or fail with InvalidPosition when I add liquidity?"],
  ["qa","/qa/solana-meteora-dynamic-vault-withdraw","Why does my Meteora Dynamic Vault withdrawal fail with ExceededSlippage or return less than expected?"],
  ["qa","/qa/solana-phoenix-clob-limit-order-cancel","How do I cancel a limit order on Phoenix, and why does my cancel transaction fail?"],
  ["qa","/qa/solana-zeta-markets-margin-settlement","How does a Zeta Markets margin account settle, and why was my position liquidated or my margin locked?"],
  ["qa","/qa/solana-parcl-lp-30-day-lock","Why can't I withdraw my Parcl LP position before 30 days, and why is my USDC still pending?"],
  ["qa","/qa/solana-tensor-cnft-compressed-transfer","Why does my Tensor compressed NFT (cNFT) transfer fail, and why doesn't it show in my wallet?"],
  ["qa","/qa/solana-pumpfun-king-of-the-hill-threshold","What does King of the Hill mean on pump.fun, and how much SOL does it take to reach it or graduate?"],
  ["qa","/qa/solana-raydium-cpmm-pool-create-fee","How much does it cost to create a Raydium CPMM pool, and why did my pool creation fail?"],
  ["qa","/qa/solana-jito-mev-bundle-dropped","Why was my Jito bundle dropped, and how do I get it to land?"],
  ["qa","/qa/solana-blinks-twitter-x-extension-not-showing","Why isn't my Solana Blink showing on X, and how do I make an Action unfurl?"],
  ["qa","/qa/solana-spl-token-metadata-update-authority","Who can change my SPL token's name, symbol or logo, and how do I check the metadata update authority?"],
  ["qa","/qa/solana-sns-bonfida-domain-resolver-expired","Why does my .sol domain not resolve, and how do I renew an expired Bonfida SNS domain?"],
  ["qa","/qa/solana-alldomains-sol-domain-renew","How do I renew an AllDomains .sol PLUS domain, and why can I not renew it for free?"],
  ["qa","/qa/solana-solana-cli-airdrop-rate-limit","Why does solana airdrop fail with a rate limit on devnet, and how do I get test SOL?"],
  ["qa","/qa/solana-keypair-json-permission-denied","Why does the Solana CLI say Permission denied when it reads my keypair JSON?"],
  ["qa","/qa/solana-token-account-frozen-usdc-blacklist","Why is my USDC token account frozen on Solana, and can it be unfrozen?"],
  ["qa","/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported","Why does my exchange reject a bc1p Taproot address, and how do I send Bitcoin to it?"],
  ["qa","/qa/crypto-lightning-network-channel-force-close","What happens when a Lightning channel force closes, and when will my funds be available?"],
  ["qa","/qa/crypto-electrum-wallet-server-not-connected","Why does Electrum say it is not connected to a server, and how do I fix it?"],
  ["qa","/qa/crypto-sparrow-wallet-psbt-multisig-error","Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?"],
  ["qa","/qa/crypto-ethereum-blob-fee-eip-4844-spike","Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?"],
  ["qa","/qa/crypto-arbitrum-stylus-contract-revert","Why does my Arbitrum Stylus (Rust/WASM) contract revert even though simulation passes?"],
  ["qa","/qa/crypto-base-smart-wallet-gas-sponsorship","Why did gas sponsorship fail on my Base smart wallet, and when do I need ETH?"],
  ["qa","/qa/crypto-morpho-blue-vault-supply-cap","Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?"],
  ["qa","/qa/crypto-compound-v3-comet-collateral-factor","Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?"],
  ["qa","/qa/crypto-yearn-v3-vault-withdrawal-slippage","Why does my Yearn v3 vault withdrawal revert with too much loss or insufficient assets?"],
  ["qa","/qa/crypto-lido-wsteth-unwrapping-rate","Why does unwrapping wstETH give me more than 1 stETH, and how do I turn it into ETH?"],
  ["qa","/qa/crypto-rocketpool-reth-mint-pool-full","Why does Rocket Pool say the deposit pool is full when I try to mint rETH?"],
  ["qa","/qa/crypto-frax-sfrxeth-cooldown-withdraw","Why does withdrawing sfrxETH take a cooldown, and how do I get ETH back from sfrxETH?"],
  ["qa","/qa/crypto-solana-wormhole-ntt-transfer-stuck","Why is my Wormhole NTT token transfer stuck, and how do I release it from the queue?"],
  ["qa","/qa/crypto-debridge-dln-order-cancel-refund","How do I cancel an unfilled deBridge DLN order and get my refund?"],
  ["qa","/qa/crypto-jumper-lifi-bridge-route-failed","Why did my Jumper (LI.FI) bridge route fail, and what happens to my funds?"],
  ["qa","/qa/crypto-thorchain-streaming-swap-refund","Why did my THORChain streaming swap refund only part of the amount, or get refunded completely?"],
  ["qa","/qa/crypto-chainlink-ccip-message-execution-failed","Why did my Chainlink CCIP transfer fail execution on the destination chain, and how do I retry it?"],
  ["qa","/qa/crypto-binance-earn-locked-staking-early-redeem","Why can I not redeem my Binance Earn locked staking early, and when does it unlock?"],
  ["qa","/qa/crypto-okx-web3-wallet-swap-slippage","Why does my OKX Web3 Wallet swap fail with a slippage or transaction reverted error?"],
  ["qa","/qa/crypto-bybit-unified-trading-margin-liq","How does liquidation work in a Bybit Unified Trading Account, and why is my margin ratio near 100%?"],
  ["qa","/qa/crypto-kraken-pro-api-invalid-nonce","Why does the Kraken Pro API return EAPI:Invalid nonce, and how do I fix it?"],
  ["qa","/qa/crypto-gemini-active-trader-withdrawal-hold","Why is my Gemini withdrawal on hold, including on ActiveTrader, and how long does it last?"],
  ["qa","/qa/crypto-crypto-com-app-cronos-chain-memo","Why does my Crypto.com App deposit need a memo on the Cronos POS chain, and what happens if I forget it?"],
  ["qa","/qa/crypto-metamask-portfolio-bridge-pending","Why is my MetaMask Portfolio bridge still pending, and what can I do?"],
  ["qa","/qa/crypto-phantom-multichain-eth-polygon-gas","Why does Phantom say I don't have enough ETH or POL for gas on Ethereum or Polygon?"],
  ["qa","/qa/crypto-revoke-cash-gas-estimation-high","Why does Revoke.cash show a high gas estimate or fail when revoking an approval?"],
  ["qa","/qa/crypto-multisig-address-poisoning-zero-transfer","How does address poisoning target a multisig wallet, and how do signers spot a zero-value transfer?"],
  ["qa","/qa/crypto-malicious-browser-extension-drain","How can a malicious browser extension drain a crypto wallet, and what do I do after it happens?"],
  ["qa","/qa/crypto-sim-swap-sms-2fa-recovery-lock","My phone number was SIM swapped and my exchange account is locked — how do I recover it?"],
  ["qa","/qa/solana-orca-whirlpool-harvest-rewards-fail","Why does Orca Whirlpool show no rewards to harvest, or fail when I collect fees?"],
  ["qa","/qa/solana-raydium-openbook-market-not-found","Why does Raydium reject my pool creation with 'Invalid market' or market not found?"],
  ["qa","/qa/solana-kamino-lend-withdraw-liquidity-error","Why does Kamino Lend say 'Withdraw exceeds available liquidity' or fail to withdraw my deposit?"],
  ["qa","/qa/solana-drift-deposit-not-credited-account","Why is my USDC deposit to Drift not showing, and does my Drift account need to be initialised first?"],
  ["qa","/qa/solana-marginfi-withdraw-collateral-health","Why can't I withdraw my collateral on MarginFi after borrowing?"],
  ["qa","/qa/solana-sanctum-lst-price-depeg","Why is my Sanctum LST worth less than SOL, and can I unstake it instantly?"],
  ["qa","/qa/solana-magic-eden-nft-escrow-settlement","Why didn't my Magic Eden NFT show up after purchase, or where is it held in escrow?"],
  ["qa","/qa/solana-tensor-collection-bid-nft-not-sold","Why did my Tensor collection bid not buy the NFT I expected, or why am I stuck with one I did not want?"],
  ["qa","/qa/solana-ledger-6985-denied-by-user","Why does Ledger show 'Transaction rejected' or status 6985 when I approve a Solana swap?"],
  ["qa","/qa/solana-sign-in-with-solana-siws-domain-mismatch","Why does 'Sign in with Solana' fail verification or show the wrong domain?"],
  ["qa","/qa/solana-stake-account-rent-unstake-withdraw","Why is my unstaked SOL less than I staked, and how do I get the rent back from a stake account?"],
  ["qa","/qa/solana-mobile-wallet-adapter-not-found","Why does an Android app say 'No wallet found' or fail to connect over Solana Mobile Wallet Adapter?"],
  ["qa","/qa/solana-address-lookup-table-deactivate-close-rent","How do I deactivate a Solana address lookup table and reclaim its rent?"],
  ["qa","/qa/solana-token-account-owner-wrong-program","Why does selling a Token-2022 token fail with 'owner does not match' or pick the wrong token account?"],
  ["qa","/qa/solana-cli-genesis-hash-mismatch-cluster","Why does Solana CLI fail with a genesis hash mismatch or talk to the wrong cluster?"],
  ["qa","/qa/solana-anchor-deploy-program-id-mismatch","Why does anchor deploy change my program ID or fail with 'program already in use'?"],
  ["qa","/qa/solana-metaplex-token-metadata-mismatch-error","Why does Metaplex Token Metadata say 'metadata does not match' or refuse to update my NFT?"],
  ["qa","/qa/solana-helius-webhook-not-firing","Why is my Helius webhook not firing, and how do I verify its auth header?"],
  ["qa","/qa/solana-priority-fee-api-no-estimate","Why does the Solana priority fee API return nothing or an absurdly high number?"],
  ["qa","/qa/solana-validator-vote-account-closed-stake","Why did my delegated stake get deactivated after a validator closed its vote account?"],
  ["qa","/qa/crypto-bitcoin-min-relay-fee-not-met","Why does my Bitcoin transaction fail with 'min relay fee not met'?"],
  ["qa","/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo","Why does my Bitcoin wallet say 'Insufficient funds' when I have enough balance?"],
  ["qa","/qa/crypto-bitcoin-core-wallet-not-loaded-rescan","Why does Bitcoin Core say 'Wallet file not found', or need a rescan or reindex?"],
  ["qa","/qa/crypto-btc-dust-limit-546-sat","Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?"],
  ["qa","/qa/crypto-ethereum-usdt-approve-zero-first","Why does USDT on Ethereum require resetting approval to 0 before changing it?"],
  ["qa","/qa/crypto-uniswap-v3-stf-transfer-from-failed","Why does a Uniswap V3 swap revert with 'TransferHelper: TRANSFER_FROM_FAILED' or 'STF'?"],
  ["qa","/qa/crypto-uniswap-insufficient-liquidity-route","Why does Uniswap say 'Insufficient liquidity for this trade'?"],
  ["qa","/qa/crypto-erc20-fee-on-transfer-swap-fails","Why do fee-on-transfer tokens fail when swapping on a DEX?"],
  ["qa","/qa/crypto-erc4337-aa21-didnt-pay-prefund","Why does an ERC-4337 smart-account transaction fail with AA21 'didn't pay prefund'?"],
  ["qa","/qa/crypto-ethereum-nonce-too-high-reset","Why does MetaMask or Rabby say 'Nonce too high' and how do I reset the account?"],
  ["qa","/qa/crypto-etherscan-bytecode-verification-mismatch","Why does Etherscan say the bytecode does not match when I verify a contract?"],
  ["qa","/qa/crypto-arbitrum-retryable-ticket-expired","Why did my Arbitrum retryable ticket expire, and how do I redeem it manually?"],
  ["qa","/qa/crypto-optimism-cross-domain-deposit-not-credited","Why has my Optimism (OP Stack) deposit not shown up on L2 yet?"],
  ["qa","/qa/crypto-polygon-pos-withdrawal-checkpoint-claim","Why is my Polygon PoS withdrawal waiting for a checkpoint, and how do I claim it on Ethereum?"],
  ["qa","/qa/crypto-binance-filter-failure-min-notional","Why does Binance reject my order with 'Filter failure: MIN_NOTIONAL' or LOT_SIZE?"],
  ["qa","/qa/crypto-bybit-order-price-limit-exceeded","Why does Bybit say 'Order price is not within the price limit' or reject my limit order?"],
  ["qa","/qa/crypto-okx-insufficient-margin-mode","Why does OKX say 'Insufficient margin' when I have a balance in another account mode?"],
  ["qa","/qa/crypto-upbit-market-order-amount-limit","Why does Upbit reject an order for being below the minimum amount or off the tick size?"],
  ["qa","/qa/crypto-coinbase-ach-insufficient-funds-reversal","Why did Coinbase reverse my buy or say 'Insufficient funds' during an ACH purchase?"],
  ["qa","/qa/crypto-trezor-bridge-device-not-recognized","Why does Trezor Suite say 'Device not recognized' or fail to connect on Windows or Linux?"],
  ["qa","/qa/crypto-crypto-com-withdrawal-whitelist-24h","Why can't I withdraw from Crypto.com to a new address for 24 hours?"],
  ["qa","/qa/crypto-fixer-recovery-agent-scam","Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?"],
  ["qa","/qa/crypto-fake-ledger-live-popup-seed","Is a popup or email asking me to 'verify Ledger Live' or enter my recovery phrase a scam?"],
  ["qa","/qa/crypto-android-apk-fake-wallet-clone","Is an APK download or side-loaded wallet app safe, and how do I spot a fake wallet clone?"],
  ["qa","/qa/crypto-ledger-forgot-pin-three-attempts","What happens if I forget my Ledger PIN or enter it wrong three times?"],
  ["qa","/qa/crypto-ethereum-ens-reverse-record-missing","Why does my ENS name not display for my address even though forward resolution works?"],
  ["qa","/qa/crypto-ethereum-mev-sandwich-slippage","Why did my swap get sandwiched, and how do I stop it?"],
  ["qa","/qa/crypto-zksync-fee-estimation-failed","Why does zkSync Era say 'Fee estimation failed' or reject a transaction for low gas?"],
  ["qa","/qa/crypto-vpn-region-restricted-exchange","Why does an exchange say 'Service unavailable in your region' when I use a VPN?"],
  ["qa","/qa/crypto-keystore-json-password-forgotten","How do I recover a geth keystore JSON wallet if I forgot the password?"],
  ["er","/errors/custom-program-error-0x1","0x1 — Custom Program Error 0x1 on Solana: Insufficient Funds Fix"],
  ["er","/errors/slippage-tolerance-exceeded-6001","6001 — Slippage Tolerance Exceeded (0x1771 / 6001): Solana Swap Fix"],
  ["er","/errors/blockhash-not-found-expired","Blockhash — Blockhash Not Found or Transaction Expired: Solana Fix"],
  ["er","/errors/account-not-initialized","3012 — AccountNotInitialized on Solana: Cause and Fix (3012)"],
  ["er","/errors/account-owned-by-wrong-program","Owner — AccountOwnedByWrongProgram: Token vs Token-2022 on Solana"],
  ["er","/errors/compute-budget-exceeded","CU — Compute Budget Exceeded on Solana: CU Limits and Fees"],
  ["er","/errors/insufficient-lamports-for-rent","Rent — Insufficient Lamports for Rent: Solana Simulation Failed"],
  ["er","/errors/transaction-too-large","1232 B — Transaction Too Large: 1232 Bytes and Lookup Tables"],
  ["er","/errors/account-frozen-error","17 — Account Frozen on Solana: Freeze Authority and the Fix"],
  ["er","/errors/rpc-429-rate-limit","429 — Solana RPC 429 Too Many Requests: Free Endpoint Limits"],
  ["er","/errors/transaction-simulation-failed","SIM — Transaction Simulation Failed: Read the Inner Error"],
  ["er","/errors/token-account-not-found","TANF — TokenAccountNotFoundError: Create the Token Account"],
  ["er","/errors/invalid-account-data","IAD — InvalidAccountData on Solana: The Account Is the Wrong Type"],
  ["er","/errors/program-failed-to-complete","PFC — Program Failed to Complete on Solana: Compute and Panics"],
  ["er","/errors/no-record-of-prior-credit","NRC — No Record of a Prior Credit: Solana's Empty Wallet Error"],
  ["er","/errors/transaction-not-confirmed","NCF — Transaction Not Confirmed in 30 Seconds: What to Check"],
  ["er","/errors/signature-verification-failed","SVF — Signature Verification Failed: Why the Bytes Did Not Match"],
  ["er","/errors/address-lookup-table-not-found","ALT — Address Lookup Table Not Found: Fix a Versioned Transaction"],
  ["er","/errors/incorrect-program-id","IPI — IncorrectProgramId: Token vs Token-2022 and Other Mix-Ups"],
  ["er","/errors/anchor-constraint-seeds-2006","2006 — AnchorError 2006 ConstraintSeeds: The PDA and Seed Mismatch"],
  ["er","/errors/wallet-sign-transaction-error","WS — WalletSignTransactionError: Rejected or Signing Failed"],
  ["er","/errors/send-transaction-error","STE — SendTransactionError in web3.js: Read the Logs It Throws"],
  ["er","/errors/anchor-constraint-mut-2000","2000 — AnchorError 2000 ConstraintMut: The Account Was Not Writable"],
  ["er","/errors/anchor-constraint-signer-2002","2002 — AnchorError 2002 ConstraintSigner: The Account Did Not Sign"],
  ["er","/errors/anchor-account-discriminator-mismatch-3002","3002 — AnchorError 3002: AccountDiscriminatorMismatch Explained"],
  ["er","/errors/jito-bundle-not-landed","JITO — Jito Bundle Not Landed: Expired, Underpaid or Failed Sim"],
  ["er","/errors/insufficient-funds-for-fee","FEE — Insufficient Funds for Fee: the Payer Is Short of SOL"],
  ["er","/errors/account-already-in-use","0x0 — Account Already in Use (Custom 0): Create a Fresh Keypair"],
  ["er","/errors/wallet-not-connected-error","WNC — WalletNotConnectedError: No Account Was Connected to Sign"],
  ["er","/errors/solana-rpc-504-gateway-timeout","504 — Solana RPC 504 Gateway Timeout: Did My Transaction Land?"],
  ["er","/errors/invalid-instruction-data","IID — Invalid instruction data: the program rejected your bytes"],
  ["er","/errors/missing-required-signature","MRS — MissingRequiredSignature: the signer was never sent"],
  ["er","/errors/not-enough-account-keys","NEAK — NotEnoughAccountKeys: an account you did not send"],
  ["er","/errors/unbalanced-instruction","UNB — UnbalancedInstruction: lamports that appeared or vanished"],
  ["er","/errors/account-borrow-failed","ABF — AccountBorrowFailed: one account borrowed twice in a call"],
  ["er","/errors/invalid-seeds","ISD — InvalidSeeds: a PDA seed that cannot derive an address"],
  ["er","/errors/token-2022-non-transferable","T22N — Token-2022 non-transferable: the token that cannot be sold"],
  ["er","/errors/token-2022-transfer-fee-withheld","T22F — Token-2022 transfer fee: the balance you receive is smaller"],
  ["er","/errors/token-2022-transfer-hook-failed","T22H — Token-2022 transfer hook failed: the token's program said no"],
  ["er","/errors/token-mint-mismatch","MINT — Mint mismatch: the token account is not the mint"],
  ["er","/errors/pumpfun-transaction-failed","PUMP — pump.fun transaction failed: six causes behind one toast"],
  ["er","/errors/jupiter-no-route-found","JUP — Jupiter: could not find any route — what that means"],
  ["er","/errors/network-request-failed","NET — Network request failed: Failed to fetch, explained"],
  ["er","/errors/node-is-behind","BEHIND — Node is behind: when the RPC you trust is the stale one"],
  ["er","/errors/rpc-403-forbidden","403 — 403 Forbidden from a Solana RPC: key, domain or block"],
  ["er","/errors/transaction-expired-nonce","NONCE — Nonce has already been used: durable nonces are one-shot"],
  ["er","/errors/wallet-not-ready-error","WNR — WalletNotReadyError: the wallet is not installed here"],
  ["er","/errors/anchor-error-account-space-2019","2019 — AnchorError 2019 ConstraintSpace: Wrong Account Size"],
  ["er","/errors/call-depth-exceeded","CPI — Exceeded max call depth: the CPI limit is four levels deep"],
  ["er","/errors/privilege-escalation-error","PRIV — PrivilegeEscalation: an instruction widened account rights"],
  ["er","/errors/custom-program-error-0x1770","0x1770 — Custom Program Error 0x1770 (6000): Which Program Said No"],
  ["er","/errors/anchor-account-did-not-deserialize-3003","3003 — AnchorError 3003 AccountDidNotDeserialize: Layout Fix"],
  ["er","/errors/token-error-0x4-owner-mismatch","0x4 — Custom Program Error 0x4: SPL Token OwnerMismatch Fix"],
  ["er","/errors/program-does-not-exist","PRG — Attempt to Load a Program That Does Not Exist: Solana Fix"],
  ["er","/errors/unknown-signer-error","SIGN — Solana unknown signer: the keypair has no signature slot"],
  ["er","/errors/already-processed","Processed — Already processed: why a resend of the transaction fails"],
  ["er","/errors/anchor-instruction-fallback-not-found-101","101 — AnchorError 101: the instruction matched no handler"],
  ["er","/errors/instruction-error-arithmetic-overflow","Arith — ArithmeticOverflow: the program's sum did not fit its type"],
  ["er","/errors/instruction-error-reentrancy-not-allowed","Reentry — Reentrancy not allowed: A cannot call B that calls A back"],
  ["er","/errors/instruction-error-account-not-executable","NotExec — Account not executable: the CPI target holds no code"],
  ["er","/errors/json-rpc-method-not-found-32601","-32601 — Method not found: the endpoint does not serve that call"],
  ["er","/errors/json-rpc-invalid-params-32602","-32602 — Invalid params: the call arrived, the values did not fit"],
  ["er","/errors/block-not-available-for-slot-32004","-32004 — Block not available for slot: asking for a block too early"],
  ["er","/errors/unsupported-transaction-version-32015","-32015 — Transaction version (0) is not supported by this client"],
  ["er","/errors/transaction-history-not-available-32011","-32011 — Transaction history is not available from this node"],
  ["er","/errors/sanitize-failure","Sanitize — Sanitize failure: the message points at an account it lacks"],
  ["er","/errors/max-loaded-accounts-data-size-exceeded","MLA — Max loaded accounts data exceeded: the 64 MiB read cap"],
  ["er","/errors/anchor-constraint-raw-2003","2003 — Anchor 2003 ConstraintRaw: a constraint returned false"],
  ["er","/errors/json-rpc-internal-error-32603","-32603 — -32603 Internal error: the server broke on a valid call"],
  ["er","/errors/external-account-data-modified","EADM — ExternalAccountDataModified: Data Written by Another Program"],
  ["er","/errors/btoa-latin1-invalidcharactererror","btoa — btoa InvalidCharacterError: Characters Outside of Latin1"],
  ["er","/errors/json-unexpected-token-lt","JSON — Unexpected Token '<' in JSON: You Parsed an HTML Page"],
  ["er","/errors/jwt-malformed-invalid-signature","JWT — jwt malformed or invalid signature: Which Part Is Wrong"],
  ["er","/errors/base58-non-base58-character","base58 — Non-base58 Character: 0, O, I and l Are Not in Base58"],
  ["er","/errors/pdf-header-not-found","%PDF — PDF Header Not Found: The Bytes Do Not Start With %PDF"],
  ["er","/errors/cron-invalid-field","cron — crontab: bad minute and Invalid Cron Expression Fixes"],
  ["er","/errors/failed-to-fetch","fetch — TypeError: Failed to fetch: What fetch Will Not Tell You"],
  ["er","/errors/module-not-found-cant-resolve","module — Module Not Found: Path, Case or Alias to Check | AutoCat"],
  ["er","/errors/hydration-failed-text-content","hydrate — Hydration Failed: Server HTML Did Not Match the Client"],
  ["er","/errors/eaddrinuse-address-already-in-use","EADDRINUSE — EADDRINUSE on Port 3000: Who Holds the Port | AutoCat"],
  ["er","/errors/json-unexpected-end-of-input","JSON.parse — Unexpected End of JSON Input: The Body Was Empty or Cut"],
  ["er","/errors/err-connection-refused","Conn refused — net::ERR_CONNECTION_REFUSED: Nothing Accepted the Connection"],
  ["er","/errors/cors-missing-allow-origin","CORS — CORS Policy: No 'Access-Control-Allow-Origin' Header"],
  ["er","/errors/maximum-call-stack-size-exceeded","RangeError — Maximum Call Stack Size Exceeded: Three Causes | AutoCat"],
  ["er","/errors/cannot-read-properties-of-undefined","TypeError — Cannot Read Properties of Undefined: Find It | AutoCat"],
  ["er","/errors/enoent-no-such-file-or-directory","ENOENT — ENOENT: No Such File or Directory — Which Path Actually Ran?"],
  ["er","/errors/rangeerror-invalid-time-value","Invalid Date — RangeError: Invalid Time Value — The Date Holds NaN"],
  ["er","/errors/err-ossl-evp-unsupported","OpenSSL 3 — error:0308010C:digital envelope routines::unsupported"],
  ["er","/errors/javascript-heap-out-of-memory","Heap OOM — JavaScript Heap Out of Memory: Where the Allocation Went"],
  ["er","/errors/chunk-load-error","ChunkLoad — ChunkLoadError: Loading Chunk Failed After a Deploy"],
  ["er","/errors/err-module-not-found-esm","ERR_MODULE_NOT_FOUND — ERR_MODULE_NOT_FOUND: the Path Node Actually Resolved"],
  ["er","/errors/econnreset","ECONNRESET — read ECONNRESET and socket hang up: Which Side Reset It"],
  ["er","/errors/etimedout","ETIMEDOUT — connect ETIMEDOUT: the 133 Seconds Behind a Silent Connect"],
  ["er","/errors/http-413-payload-too-large","413 — 413 Payload Too Large or Content Too Large: Which Limit"],
  ["er","/errors/http-405-method-not-allowed","405 — 405 Method Not Allowed: the Allow Header Is the Answer"],
  ["er","/errors/window-is-not-defined","window — ReferenceError: window is not defined — Where It Ran"],
  ["er","/errors/assignment-to-constant-variable","const — Assignment to Constant Variable: Which const Moved"],
  ["er","/errors/domexception-the-operation-was-aborted","AbortError — The Operation Was Aborted: AbortError vs Timeout"],
  ["er","/errors/json-unexpected-string-in-json","Unexpected string — SyntaxError: Unexpected string in JSON at Position N"],
  ["er","/errors/err-cert-date-invalid","ERR_CERT_DATE_INVALID — net::ERR_CERT_DATE_INVALID: Expired Cert or Wrong Clock"],
  ["er","/errors/enoexec-exec-format-error","ENOEXEC — ENOEXEC: Exec Format Error — When a File Is Not a Program"],
  ["er","/errors/enotdir-not-a-directory","ENOTDIR — ENOTDIR: Not a Directory — Which Part of the Path Is a File"],
  ["er","/errors/erofs-read-only-file-system","EROFS — EROFS: Read-Only File System — the Mount Said No"],
  ["er","/errors/exdev-cross-device-link","EXDEV — EXDEV: Cross-Device Link — Hard Links and Renames"],
  ["er","/errors/eaddrnotavail-cannot-assign-requested-address","EADDRNOTAVAIL — EADDRNOTAVAIL: Cannot Assign Requested Address, and the Fix"],
  ["er","/errors/enetunreach-network-is-unreachable","ENETUNREACH — ENETUNREACH: Network Is Unreachable — No Route From Here"],
  ["er","/errors/sqlite-busy-database-is-locked","SQLITE_BUSY — SQLITE_BUSY: database is locked — Who Holds the Write Lock"],
  ["er","/errors/enospc-no-space-left-on-device","ENOSPC — ENOSPC: No Space Left on Device, Failing on write | AutoCat"],
  ["er","/errors/epipe-broken-pipe","EPIPE — EPIPE: Broken Pipe — The Reader Left Before the Write"],
  ["er","/errors/emfile-too-many-open-files","EMFILE — EMFILE: Too Many Open Files — Find the Leaked Descriptor"],
  ["er","/errors/eexist-file-exists","EEXIST — EEXIST: File exists — the Path Already Has Something There"],
  ["er","/errors/eacces-permission-denied","EACCES — EACCES: Permission Denied and Which Bit Refused | AutoCat"],
  ["er","/errors/esrch-no-such-process","ESRCH — ESRCH: No such process — the PID Was Already Gone"],
  ["er","/errors/efbig-file-too-large","EFBIG — EFBIG: File Too Large — the Limit Is the Process"],
  ["er","/errors/espipe-illegal-seek","ESPIPE — ESPIPE: Illegal seek — a Pipe Has No Offset to Seek"],
  ["er","/errors/enametoolong-file-name-too-long","ENAMETOOLONG — ENAMETOOLONG: File name too long — 255 Bytes, Then 4096"],
  ["er","/errors/python-unicodedecodeerror","UnicodeDecodeError — UnicodeDecodeError: The Byte, Position and Reason | AutoCat"],
  ["er","/errors/python-keyerror","KeyError — KeyError in Python: Which Lookup Failed, Quotes | AutoCat"],
  ["er","/errors/sqlite-constraint-unique","UNIQUE — UNIQUE Constraint Failed: Which Column, and Which Code"],
  ["er","/errors/http-431-request-header-fields-too-large","431 — HTTP 431: Request Header Fields Too Large — Where the Cap Is"],
  ["qa","/qa/solana-moonshot-token-migrated-raydium-sell","My Moonshot token migrated — where did it go, and how do I sell it?"],
  ["qa","/qa/solana-pumpfun-creator-fee-not-showing","Why is my pump.fun creator fee not showing, or why can't I claim it?"],
  ["qa","/qa/solana-blinks-actions-domain-verification-failed","Why does my Solana Blink fail to register or show 'invalid domain' in a wallet?"],
  ["qa","/qa/solana-jupiter-perps-collateral-request-pending","Why is my Jupiter Perps deposit or withdrawal request still pending or cancelled?"],
  ["qa","/qa/solana-solflare-failed-to-fetch-rpc","Why does Solflare say 'Failed to fetch' or show zero balance?"],
  ["qa","/qa/solana-jito-restaking-vault-withdraw-delay","Why can't I withdraw from a Jito Restaking vault right away?"],
  ["qa","/qa/solana-solana-pay-qr-expired-message","Why does my Solana Pay QR code say 'transaction expired' or fail to scan?"],
  ["qa","/qa/solana-openbook-v2-order-not-filling","Why isn't my OpenBook order filling even though the price crossed?"],
  ["qa","/qa/solana-staking-activation-epoch-not-showing","Why does my newly staked SOL show as inactive or not earning rewards yet?"],
  ["qa","/qa/solana-rpc-cors-403-browser-dapp","Why does my browser get a CORS error or 403 from a Solana RPC endpoint?"],
  ["qa","/qa/solana-jupiter-dca-cancel-refund-sol","How do I cancel a Jupiter DCA order and get my SOL and tokens back?"],
  ["qa","/qa/solana-jupiter-limit-order-cancel-refund","How do I cancel a Jupiter limit order, and why didn't I get all my tokens back?"],
  ["qa","/qa/solana-squads-multisig-cancel-proposal-expired","How do I cancel or close an expired proposal in Squads multisig, and why won't it disappear?"],
  ["qa","/qa/solana-spl-governance-proposal-execute-failed","Why did my SPL Governance proposal fail to execute after the vote passed?"],
  ["qa","/qa/solana-dexscreener-new-pair-not-showing","How long does DexScreener take to list a new Solana pair, and why isn't my token showing?"],
  ["qa","/qa/solana-kamino-lend-borrow-capacity-exceeded","Why can't I borrow on Kamino Lend even with enough collateral?"],
  ["qa","/qa/solana-meteora-dlmm-swap-slippage-exceeded","Why does a Meteora DLMM swap fail with slippage exceeded, and how do I set it?"],
  ["qa","/qa/solana-solflare-forgot-password-reset","I forgot my Solflare wallet password — how do I reset it or get my funds back?"],
  ["qa","/qa/solana-phantom-forgot-password-reset","I forgot my Phantom wallet password — can I reset it without my seed phrase?"],
  ["qa","/qa/solana-stake-account-lockup-custodian-withdraw","Why can't I withdraw from a Solana stake account because of a lockup or custodian?"],
  ["qa","/qa/crypto-bitcoin-runes-etching-premine-mint-ended","Why can't I mint this Rune, and what do etching, premine and 'mint ended' mean?"],
  ["qa","/qa/crypto-ordinals-inscription-not-showing-wallet","Why isn't my Ordinals inscription showing in my Bitcoin wallet?"],
  ["qa","/qa/crypto-brc20-transfer-not-credited-exchange","Why hasn't my BRC-20 token transfer arrived at the exchange?"],
  ["qa","/qa/crypto-ton-storage-fee-wallet-frozen","Why is my TON wallet frozen or inactive, and how do I unfreeze it with storage fees?"],
  ["qa","/qa/crypto-sui-staking-unstake-epoch-rewards","Why aren't my Sui staking rewards showing, or why can't I withdraw unstaked SUI?"],
  ["qa","/qa/crypto-bnb-opbnb-withdrawal-challenge-period","Why is my opBNB withdrawal to BNB Chain taking 7 days, and how do I claim it?"],
  ["qa","/qa/crypto-base-bridge-withdrawal-prove-7-days","How do I withdraw ETH or USDC from Base to Ethereum, and why does it take 7 days?"],
  ["qa","/qa/crypto-arbitrum-transaction-stuck-pending-fee","Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?"],
  ["qa","/qa/crypto-ethereum-validator-slashing-penalty","Can an Ethereum validator be slashed, and what happens to staked ETH?"],
  ["qa","/qa/crypto-ethereum-withdrawal-credentials-mismatch","How do I change Ethereum validator withdrawal credentials from 0x00 to 0x01 or 0x02?"],
  ["qa","/qa/crypto-erc4626-vault-share-price-donation-attack","Why does an ERC-4626 vault share price jump after a donation, and how does the inflation attack work?"],
  ["qa","/qa/crypto-uniswap-v4-pool-not-found-hooks","Why can't I find or swap a Uniswap v4 pool, and what are hooks and the PoolManager?"],
  ["qa","/qa/crypto-ethereum-address-bad-checksum-invalid","Why does my wallet say 'invalid address' or 'bad checksum' for an Ethereum address?"],
  ["qa","/qa/crypto-eip-2612-permit-deadline-expired","Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?"],
  ["qa","/qa/crypto-cosmos-staking-unbonding-21-days","Why can't I withdraw staked ATOM or Cosmos tokens for 21 days after unbonding?"],
  ["qa","/qa/crypto-aptos-coin-store-not-found-register","Why does Aptos say my account does not exist or the coin store is not found?"],
  ["qa","/qa/crypto-axelar-bridge-transfer-stuck","Why is my Axelar bridge transfer stuck, and how do I track or recover it?"],
  ["qa","/qa/crypto-upbit-krw-deposit-account-name-mismatch","Why can't I deposit or withdraw KRW on Upbit because of the bank account name?"],
  ["qa","/qa/crypto-kucoin-deposit-not-credited","Why hasn't my deposit arrived on KuCoin yet?"],
  ["qa","/qa/crypto-coinbase-id-verification-failed-retry","Why does Coinbase keep asking me to re-verify my identity or fail my ID upload?"],
  ["qa","/qa/crypto-kraken-withdrawal-limit-tier-verification","Why is my Kraken withdrawal limit lower than expected, and how do I raise it?"],
  ["qa","/qa/crypto-mexc-deposit-not-credited-memo","My MEXC deposit hasn't shown up — is it the memo, network, or confirmations?"],
  ["qa","/qa/crypto-htx-withdrawal-address-whitelist-2fa","Why can't I withdraw from HTX to a new address, or why does it ask for extra verification?"],
  ["qa","/qa/crypto-pig-butchering-romance-investment-scam","What is a pig-butchering crypto scam, and what are the warning signs?"],
  ["qa","/qa/crypto-job-offer-scam-receive-transfer-crypto","Is a remote job that asks me to receive money or crypto and transfer it a scam?"],
  ["qa","/qa/crypto-fake-exchange-support-telegram-dm","Someone messaged me on Telegram claiming to be exchange support — what should I do?"],
  ["qa","/qa/crypto-google-search-ad-fake-wallet-site","I clicked a search ad for MetaMask or Ledger and landed on a fake site — how do I spot it?"],
  ["qa","/qa/crypto-tainted-usdt-exchange-freeze","Why did an exchange freeze my USDT deposit as 'tainted' or high-risk?"],
  ["qa","/qa/crypto-okx-2fa-reset-withdrawal-24h","Why is my OKX withdrawal suspended for 24 hours after I changed security settings?"],
  ["qa","/qa/crypto-fake-staking-platform-withdrawal-fee","My staking platform says I must pay a fee or tax before withdrawing — is this a scam?"],
  ["qa","/qa/solana-phantom-export-private-key-json","How do I export my private key from Phantom, and what is the JSON file it gives me?"],
  ["qa","/qa/solana-phantom-manage-multiple-wallets","How do I add, rename or switch between several wallets in Phantom?"],
  ["qa","/qa/solana-phantom-change-network-devnet","How do I switch Phantom between mainnet and devnet, and why do my balances disappear?"],
  ["qa","/qa/solana-phantom-add-custom-rpc","How do I add a custom RPC endpoint in Phantom, and should I?"],
  ["qa","/qa/solana-phantom-disconnect-connected-apps","How do I disconnect a website or revoke an app's access in Phantom?"],
  ["qa","/qa/solana-phantom-buy-sol-with-card","How do I buy SOL in Phantom with a card or Apple Pay, and where does the SOL come from?"],
  ["qa","/qa/solana-solflare-import-phantom-seed","How do I import my Phantom wallet into Solflare?"],
  ["qa","/qa/solana-solflare-connect-ledger","How do I connect a Ledger to Solflare, and why does it show a different address?"],
  ["qa","/qa/solana-backpack-import-recovery-phrase","How do I import or restore a wallet in Backpack using a secret recovery phrase?"],
  ["qa","/qa/solana-trust-wallet-solana-staking","How do I stake SOL in Trust Wallet, and when do the rewards and unstaked SOL arrive?"],
  ["qa","/qa/solana-coinbase-wallet-solana-network","Why is my SOL not showing in Coinbase Wallet or after a Coinbase withdrawal?"],
  ["qa","/qa/solana-metamask-solana-import-phantom","Can MetaMask hold SOL, and how do I import my Phantom wallet into MetaMask?"],
  ["qa","/qa/solana-watch-only-wallet-address","How do I watch a Solana wallet or track an address without holding its private key?"],
  ["qa","/qa/solana-wallet-saved-address-address-poisoning","How do I save an address in Phantom or Solflare so I don't fall for address poisoning?"],
  ["qa","/qa/solana-wallet-qr-code-receive-sol","How do I show my Solana address as a QR code to receive SOL, and why won't it scan?"],
  ["qa","/qa/solana-wallet-export-transaction-history-csv","How do I export my Solana wallet's transaction history to CSV for taxes or records?"],
  ["qa","/qa/solana-phantom-activity-pending-stuck","Why is my Phantom activity stuck on 'pending', and did my transaction go through?"],
  ["qa","/qa/solana-ledger-live-solana-account-missing","Why doesn't my Ledger Live app show my Solana account or balance?"],
  ["qa","/qa/solana-wallet-address-case-sensitive","Are Solana addresses case-sensitive, and what happens if I change the capitalisation?"],
  ["qa","/qa/solana-send-sol-between-wallets-steps","How do I send SOL from one wallet to another, and what do I need to check before confirming?"],
  ["qa","/qa/solana-sent-sol-wrong-address-recovery","I sent SOL to the wrong address — can I get it back?"],
  ["qa","/qa/solana-sent-usdc-wrong-wallet-recovery","I sent USDC or another token to the wrong Solana wallet — can I get it back?"],
  ["qa","/qa/solana-sent-sol-to-token-account-recovery","I sent SOL to a token account address by mistake — is that SOL lost?"],
  ["qa","/qa/solana-transaction-fee-how-much","How much does a Solana transaction cost in 2026?"],
  ["qa","/qa/solana-phantom-set-priority-fee-lower","How do I change the priority fee in Phantom, and why is my transaction paying too much SOL?"],
  ["qa","/qa/solana-cancel-pending-transaction-replace","Can I cancel or speed up a pending Solana transaction?"],
  ["qa","/qa/solana-exchange-sol-withdrawal-not-arrived","The exchange says my SOL withdrawal is complete, but it hasn't arrived in my wallet. Why?"],
  ["qa","/qa/solana-network-congestion-priority-fee","Solana is congested and my transaction keeps failing — how much priority fee should I add?"],
  ["qa","/qa/solana-resend-transaction-duplicate-risk","Is it safe to resend the same Solana transaction when it seems stuck?"],
  ["qa","/qa/solana-balance-drop-more-than-fee","Why did my SOL balance drop by more than the amount I sent?"],
  ["qa","/qa/solana-create-spl-token-cli","How do I create an SPL token on Solana with the spl-token CLI?"],
  ["qa","/qa/solana-add-token-name-symbol-logo-metadata","How do I add a name, symbol and logo to my SPL token so wallets stop showing it as Unknown?"],
  ["qa","/qa/solana-increase-token-supply-mint-more","How do I mint more supply of my SPL token, and why does the mint fail?"],
  ["qa","/qa/solana-revoke-mint-authority-steps","How do I revoke the mint authority on my SPL token?"],
  ["qa","/qa/solana-revoke-freeze-authority-steps","How do I revoke the freeze authority on my SPL token?"],
  ["qa","/qa/solana-airdrop-token-many-wallets-batch","How do I airdrop an SPL token to hundreds or thousands of Solana wallets?"],
  ["qa","/qa/solana-token-holder-list-snapshot","How do I list the holders of an SPL token to take a snapshot or check distribution?"],
  ["qa","/qa/solana-token-approve-delegate-revoke","How do I approve or revoke a delegate on an SPL token account?"],
  ["qa","/qa/solana-token-2022-interest-bearing-explained","What is Token-2022's interest-bearing extension, and why does my token balance keep growing?"],
  ["qa","/qa/solana-token-2022-default-account-state-frozen","What is Token-2022's default account state, and why is my new token account frozen?"],
  ["qa","/qa/solana-token-change-decimals-possible","Can I change my SPL token's decimals after it was created?"],
  ["qa","/qa/solana-freeze-token-account-owner-steps","How do I freeze or unfreeze a token account for my own SPL token?"],
  ["qa","/qa/solana-mint-vs-token-account-address-difference","What is the difference between a token's mint address and my token account address?"],
  ["qa","/qa/solana-nft-burn-reclaim-rent-metaplex","How do I burn a Solana NFT and reclaim its rent?"],
  ["qa","/qa/solana-metaplex-core-create-collection","How do I create an NFT collection with Metaplex Core?"],
  ["qa","/qa/solana-jupiter-slippage-setting-memecoin","What slippage should I set in Jupiter when swapping a new Solana memecoin?"],
  ["qa","/qa/solana-jupiter-price-impact-too-high","What does 'price impact too high' mean in Jupiter, and should I still swap?"],
  ["qa","/qa/solana-jupiter-swap-quote-expired-retry","Why does Jupiter say my swap quote expired, and what should I do?"],
  ["qa","/qa/solana-jupiter-ultra-gasless-swap-sol","What is Jupiter Ultra, and why does it say my swap is gasless?"],
  ["qa","/qa/solana-jupiter-referral-fee-integration","How do I add a referral or platform fee to Jupiter swaps as an integrator?"],
  ["qa","/qa/solana-jupiter-limit-order-place-steps","How do I place a Jupiter limit order, and how do I set the price and expiry?"],
  ["qa","/qa/solana-jupiter-dca-setup-frequency","How do I set up a Jupiter DCA order, and how do I choose the amount and frequency?"],
  ["qa","/qa/solana-jupiter-perps-open-position-fees","What fees does Jupiter Perps charge to open and close a leveraged position?"],
  ["qa","/qa/solana-jupiter-perps-borrow-fee-funding","How does the Jupiter Perps borrow fee (funding) work, and why is my position losing value while the price is flat?"],
  ["qa","/qa/solana-raydium-swap-slippage-error-fix","Why does my Raydium swap fail with a slippage error, and how do I fix it?"],
  ["qa","/qa/solana-raydium-amm-v4-vs-cpmm-vs-clmm","Raydium AMM v4, CPMM and CLMM — what is the difference and which pool should I use?"],
  ["qa","/qa/solana-raydium-clmm-collect-fees-position","How do I collect fees from my Raydium CLMM liquidity position?"],
  ["qa","/qa/solana-orca-swap-slippage-failed","Why does my Orca swap fail with slippage exceeded, and how do I fix it?"],
  ["qa","/qa/solana-orca-whirlpool-choose-price-range","How do I choose a price range for an Orca Whirlpool liquidity position?"],
  ["qa","/qa/solana-raydium-pool-apr-fees-calculation","How is a Raydium pool's APR calculated, and why is my LP earning much less?"],
  ["qa","/qa/solana-meteora-dlmm-dynamic-fee-explained","How does Meteora DLMM's dynamic fee work, and why does my LP fee income change so much?"],
  ["qa","/qa/solana-pumpfun-create-token-cost-fees","How much does it cost to create a token on pump.fun, and what fees will I pay?"],
  ["qa","/qa/solana-pumpfun-buy-sell-fee-percent","What fee does pump.fun take on every buy and sell, and who gets it?"],
  ["qa","/qa/solana-pumpswap-migration-after-pumpfun","What is PumpSwap, and what happens to a pump.fun coin after it graduates?"],
  ["qa","/qa/solana-moonshot-create-token-cost","How much does it cost to launch a token on Moonshot, and what happens after it graduates?"],
  ["qa","/qa/solana-dex-add-liquidity-initial-price","How do I add liquidity to a Solana DEX pool and set the starting price for my token?"],
  ["qa","/qa/solana-liquidity-locked-burn-check","Does locked or burned liquidity prove a Solana token is safe from a rug pull?"],
  ["qa","/qa/solana-price-different-jupiter-raydium-photon","Why does the same token show different prices on Jupiter, Raydium and Photon?"],
  ["qa","/qa/solana-birdeye-api-key-token-price","How do I get a Birdeye API key and fetch a Solana token's price with it?"],
  ["qa","/qa/solana-copy-trade-follow-wallet-realtime","How do I follow or copy-trade a Solana wallet in real time?"],
  ["qa","/qa/solana-wallet-pnl-cost-basis-calculation","How do I calculate my Solana wallet's real profit and loss, and where do trackers get it wrong?"],
  ["qa","/qa/solana-mev-sandwich-protection-setting","How do I protect my Solana swaps from MEV sandwich attacks?"],
  ["qa","/qa/solana-cant-sell-token-no-liquidity","Why can't I sell a Solana token even though the chart shows a price?"],
  ["qa","/qa/solana-native-staking-choose-validator","How do I choose a Solana validator to stake with, and what should I check?"],
  ["qa","/qa/solana-staking-apy-rewards-payout","How is Solana staking APY calculated, and when are rewards paid out?"],
  ["qa","/qa/solana-liquid-staking-jitosol-msol-bsol-compare","JitoSOL, mSOL and bSOL — what is the difference between Solana's liquid staking tokens?"],
  ["qa","/qa/solana-lst-sol-rate-redeem-unstake","Why is 1 JitoSOL or mSOL worth more than 1 SOL, and how do I redeem at that rate?"],
  ["qa","/qa/solana-kamino-multiply-leverage-liquidation","How does Kamino Multiply work, and how do I avoid liquidation on a leveraged position?"],
  ["qa","/qa/solana-kamino-lend-apy-utilization-change","Why does my Kamino Lend supply APY change every hour?"],
  ["qa","/qa/solana-kamino-points-rewards-check","How do Kamino points work, and where can I see or claim them?"],
  ["qa","/qa/solana-solend-save-rebrand-withdraw","Solend is now Save — how do I withdraw my deposit from the old Solend app?"],
  ["qa","/qa/solana-drift-funding-rate-payments","How do Drift's funding rate payments work, and who pays whom?"],
  ["qa","/qa/solana-drift-subaccount-transfer-collateral","How do I create a Drift subaccount and move collateral between mine?"],
  ["qa","/qa/solana-marginfi-points-rewards-claim","How do I check and claim MarginFi points or rewards?"],
  ["qa","/qa/solana-jito-restaking-vrt-explained","What is Jito Restaking and a VRT token, and how do I get my restaked SOL back?"],
  ["qa","/qa/solana-sanctum-infinity-lst-explained","What is Sanctum Infinity (INF), and how does it hold many Solana LSTs in one token?"],
  ["qa","/qa/solana-marinade-native-staking-auction","What is Marinade Native staking, and why is it described as an auction?"],
  ["qa","/qa/solana-squads-create-multisig-treasury","How do I create a multisig wallet on Squads for a team treasury?"],
  ["qa","/qa/solana-squads-add-remove-member","How do I add or remove a member on a Squads multisig, and why does it need a proposal?"],
  ["qa","/qa/solana-spl-governance-create-dao-proposal","How do I create a DAO and a proposal with SPL Governance?"],
  ["qa","/qa/solana-streamflow-token-vesting-lock","How do I lock or stream team tokens with Streamflow on Solana?"],
  ["qa","/qa/solana-usdc-lending-yield-where","Where can I earn yield on USDC on Solana, and which option is safest?"],
  ["qa","/qa/solana-perp-dex-fees-compare-jupiter-drift","Jupiter Perps vs Drift vs Zeta: how do their fees and funding compare?"],
  ["qa","/qa/solana-trading-bot-private-key-security","How do I keep my Solana trading bot's private key safe if I run it myself?"],
  ["qa","/qa/solana-bonkbot-import-wallet-seed-risk","BONKbot or Trojan Bot asks to import my wallet — is giving a trading bot my seed phrase safe?"],
  ["qa","/qa/solana-jupiter-quote-swap-api-integration","How do I call the Jupiter quote and swap API to build a swap in my own app?"],
  ["qa","/qa/solana-helius-das-getassetsbyowner-nfts","How do I list a Solana wallet's NFTs with Helius DAS getAssetsByOwner?"],
  ["qa","/qa/solana-wallet-adapter-react-connect-phantom","How do I add a Phantom connect button to a React dApp with Solana wallet adapter?"],
  ["qa","/qa/solana-verify-wallet-signature-backend","How do I verify a Solana wallet signature on my backend to sign a user in?"],
  ["qa","/qa/solana-program-deploy-cost-upgrade-authority","How much does it cost to deploy a Solana program, and who can upgrade it later?"],
  ["qa","/qa/crypto-btc-cpfp-child-pays-for-parent","My Bitcoin transaction is stuck and it does not signal RBF — how does CPFP work?"],
  ["qa","/qa/crypto-btc-batch-transaction-multiple-outputs","How does a Bitcoin batching transaction pay many recipients, and how much does it save?"],
  ["qa","/qa/crypto-btc-psbt-partially-signed-explained","What is a PSBT in Bitcoin, and why does a transaction pass between wallets before it is signed?"],
  ["qa","/qa/crypto-btc-segwit-vs-taproot-address-types","Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?"],
  ["qa","/qa/crypto-btc-utxo-consolidation-fee","When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?"],
  ["qa","/qa/crypto-btc-txid-vs-wtxid-witness","Why is my Bitcoin transaction ID different from the wtxid in the block explorer?"],
  ["qa","/qa/crypto-btc-nlocktime-sequence-anti-fee-sniping","What are nLockTime and nSequence in a Bitcoin transaction, and why is locktime set to a recent block?"],
  ["qa","/qa/crypto-btc-ln-inbound-liquidity-receive","Why can't I receive Lightning payments even though my node has channels open?"],
  ["qa","/qa/crypto-btc-ln-invoice-expired-not-paid","My Lightning invoice expired before it was paid — what happens to the payment now?"],
  ["qa","/qa/crypto-btc-ln-watchtower-justice-transaction","What is a Lightning watchtower, and what happens if my node is offline when a channel is closed?"],
  ["qa","/qa/crypto-btc-mempool-fee-tiers-sat-vb","How do I read Bitcoin mempool fee estimates in sat/vB and choose a confirmation target?"],
  ["qa","/qa/crypto-btc-confirmations-reorg-depth","How many Bitcoin confirmations are safe, and what happens to my deposit in a chain reorg?"],
  ["qa","/qa/crypto-btc-multisig-2of3-recovery","How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?"],
  ["qa","/qa/crypto-btc-zero-conf-double-spend-risk","Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?"],
  ["qa","/qa/crypto-btc-bip32-derivation-path-wallets","What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?"],
  ["qa","/qa/crypto-btc-decoderawtransaction-fields","How do I decode a raw Bitcoin transaction and read its inputs, outputs and witness?"],
  ["qa","/qa/crypto-btc-ln-channel-reserve-balance","Why can't I spend my whole Lightning channel balance, and what is a channel reserve?"],
  ["qa","/qa/crypto-btc-taproot-script-path-spend","What is the difference between a Taproot key-path spend and a script-path spend?"],
  ["qa","/qa/crypto-eth-base-fee-burn-vs-priority-tip","After EIP-1559, where does my Ethereum gas fee go — how much is burned and how much goes to the validator?"],
  ["qa","/qa/crypto-eth-calldata-gas-zero-vs-nonzero-byte","Why does calldata cost so much gas, and how much is a zero byte versus a non-zero byte since EIP-7623?"],
  ["qa","/qa/crypto-eth-access-list-eip-2930-gas","What is an EIP-2930 access list transaction, and does adding an access list save gas?"],
  ["qa","/qa/crypto-eth-finality-epochs-reorg","How long does Ethereum take to finalize a transaction, and what is a reorg?"],
  ["qa","/qa/crypto-eth-validator-deposit-32-eth-activation","How do I deposit 32 ETH to become a validator, and how long is the activation queue?"],
  ["qa","/qa/crypto-eth-validator-consolidation-eip-7251","What is EIP-7251 validator consolidation and the 2048 ETH maximum effective balance?"],
  ["qa","/qa/crypto-eth-compounding-credentials-0x02","What are 0x02 compounding withdrawal credentials, and how do I switch a 0x01 validator to 0x02?"],
  ["qa","/qa/crypto-eth-missed-attestation-penalty","How much does a validator lose for missing an attestation, and what triggers the inactivity leak?"],
  ["qa","/qa/crypto-eth-transaction-types-0x0-to-0x4","What are Ethereum transaction types 0x0, 0x1, 0x2, 0x3 and 0x4?"],
  ["qa","/qa/crypto-eth-selfdestruct-eip-6780","Why doesn't SELFDESTRUCT delete my contract anymore after EIP-6780?"],
  ["qa","/qa/crypto-eth-create-vs-create2-contract-address","How is an Ethereum contract address calculated with CREATE versus CREATE2?"],
  ["qa","/qa/crypto-eth-erc1967-proxy-storage-slot","How do ERC-1967 proxy contracts store the implementation address, and how do I read it?"],
  ["qa","/qa/crypto-eth-erc721-vs-erc1155","What is the difference between ERC-721 and ERC-1155 NFTs?"],
  ["qa","/qa/crypto-eth-erc1271-contract-signature","How does a smart contract wallet validate a signature with ERC-1271?"],
  ["qa","/qa/crypto-eth-eip-191-personal-sign-hash","What exactly does personal_sign hash under EIP-191, and why doesn't it match a plain keccak256?"],
  ["qa","/qa/crypto-eth-debug-trace-transaction-revert","How do I trace a failed Ethereum transaction to find where and why it reverted?"],
  ["qa","/qa/crypto-eth-eth-getlogs-topics-events","How do eth_getLogs and topics work, and how do I decode a contract event?"],
  ["qa","/qa/crypto-eth-eip-4788-beacon-block-root","What is EIP-4788 and the beacon block root available to Ethereum contracts?"],
  ["qa","/qa/crypto-eth-eip-1153-transient-storage","What is EIP-1153 transient storage (TSTORE and TLOAD), and why does it cost 100 gas?"],
  ["qa","/qa/crypto-eth-send-eth-to-contract-no-receive","I sent ETH directly to a smart contract and it is stuck — how do I check whether the contract can receive ETH?"],
  ["qa","/qa/crypto-l2-rollup-vs-validium-vs-zk","What is the difference between optimistic rollups, ZK rollups and validiums?"],
  ["qa","/qa/crypto-l2-canonical-bridge-vs-third-party","Should I move funds with the official L2 bridge or a third-party bridge?"],
  ["qa","/qa/crypto-l2-sequencer-downtime-forced-inclusion","What happens to my transaction when an L2 sequencer goes down, and can I force it through?"],
  ["qa","/qa/crypto-l2-l1-data-fee-vs-execution-gas","Why is most of my L2 transaction fee an L1 data fee instead of execution gas?"],
  ["qa","/qa/crypto-l2-preconfirmation-soft-confirmation","What does preconfirmed or soft confirmation mean on an L2, and is it final?"],
  ["qa","/qa/crypto-l2-custom-gas-token-opbnb","Why do some L2s like opBNB use a different token for gas, and how does a custom gas token work?"],
  ["qa","/qa/crypto-l2-address-same-on-all-evm-chains","Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?"],
  ["qa","/qa/crypto-l2-arbitrum-one-vs-nova","What is the difference between Arbitrum One and Arbitrum Nova?"],
  ["qa","/qa/crypto-l2-optimism-superchain-op-stack","What is the Superchain, and which chains run on the OP Stack?"],
  ["qa","/qa/crypto-l2-zk-rollup-withdrawal-finality-time","How long does a withdrawal from a ZK rollup like zkSync Era or Starknet take?"],
  ["qa","/qa/crypto-l2-chain-ids-rpc-urls-major-l2s","What are the chain IDs and RPC URLs for the major Ethereum L2s?"],
  ["qa","/qa/crypto-l2-confirmed-vs-finalized-l1","What is the difference between confirmed, safe and finalized on an L2 and on L1?"],
  ["qa","/qa/crypto-l2-min-base-fee-idle-network","Why can't my L2 transaction cost zero gas even when the network is idle?"],
  ["qa","/qa/crypto-l2-evm-equivalence-vs-compatibility","What is EVM equivalence versus EVM compatibility on an L2?"],
  ["qa","/qa/crypto-l2-l2beat-stages-decentralization","What do Stage 0, Stage 1 and Stage 2 mean on L2BEAT?"],
  ["qa","/qa/crypto-l2-blob-expiry-18-days-eip-4844","EIP-4844 blobs expire after about 18 days — what does that mean for L2 data availability?"],
  ["qa","/qa/crypto-l2-avalanche-subnet-l1","What is an Avalanche L1 (formerly subnet), and how is it different from the C-Chain?"],
  ["qa","/qa/crypto-l2-escape-hatch-forced-withdrawal","What is a rollup escape hatch, and can I withdraw without the sequencer?"],
  ["qa","/qa/crypto-bridge-stuck-transfer-how-to-trace","My cross-chain bridge transfer has not arrived — how do I trace it?"],
  ["qa","/qa/crypto-bridge-approve-and-bridge-two-transactions","Why does bridging a token require two transactions — an approve and then the bridge?"],
  ["qa","/qa/crypto-bridge-wrapped-vs-native-asset","What is the difference between a bridged wrapped token and a native token on the destination chain?"],
  ["qa","/qa/crypto-bridge-lock-and-mint-vs-burn-and-mint","What is the difference between a lock-and-mint bridge and a burn-and-mint bridge?"],
  ["qa","/qa/crypto-bridge-destination-gas-fee-relayer","Why does the bridge quote an extra fee for gas on the destination chain?"],
  ["qa","/qa/crypto-bridge-slippage-tolerance-cross-chain-swap","How should I set slippage tolerance on a cross-chain bridge swap?"],
  ["qa","/qa/crypto-bridge-wrong-chain-wrong-address-recovery","I bridged to the wrong chain or the wrong address — can I recover the funds?"],
  ["qa","/qa/crypto-bridge-cctp-v2-fast-transfer","How does Circle CCTP V2 Fast Transfer work, and what does it cost to move USDC across chains?"],
  ["qa","/qa/crypto-bridge-wormhole-guardian-vaa-quorum","How do Wormhole's Guardians sign a VAA, and how many signatures does a transfer need?"],
  ["qa","/qa/crypto-bridge-layerzero-oft-dvn-verification","What is a LayerZero OFT, and how do DVNs verify a cross-chain message?"],
  ["qa","/qa/crypto-bridge-destination-message-out-of-gas","Why did my cross-chain message run out of gas on the destination chain?"],
  ["qa","/qa/crypto-bridge-official-bridged-token-contract","How do I find the official bridged token contract for a chain and avoid a fake one?"],
  ["qa","/qa/crypto-bridge-ibc-channel-transfer-route","How does a Cosmos IBC transfer pick a channel, and what is an IBC denom?"],
  ["qa","/qa/crypto-bridge-arbitrary-message-passing-contract","What is arbitrary cross-chain message passing, and how does a contract call another chain?"],
  ["qa","/qa/crypto-bridge-source-chain-confirmations","How many confirmations does a bridge wait for on the source chain before it releases funds?"],
  ["qa","/qa/crypto-bridge-liquidity-intent-order-filler","What is an intent-based bridge order and who is the filler?"],
  ["qa","/qa/crypto-bridge-wrapped-btc-wbtc-custodian","What is wrapped Bitcoin (WBTC), and who holds the BTC behind it?"],
  ["qa","/qa/crypto-bridge-tron-usdt-to-ethereum-chain","How do I move USDT from Tron (TRC-20) to Ethereum (ERC-20) safely?"],
  ["qa","/qa/crypto-bridge-chainlink-ccip-lane-token-pool","What is a Chainlink CCIP lane and token pool, and how does a cross-chain token transfer work?"],
  ["qa","/qa/crypto-staking-eth-native-vs-liquid-staking","Should I stake ETH natively with 32 ETH or use a liquid staking token?"],
  ["qa","/qa/crypto-staking-liquid-staking-token-depeg","Why is stETH or another liquid staking token trading below ETH?"],
  ["qa","/qa/crypto-staking-steth-rebase-vs-wsteth","What is the difference between stETH and wstETH, and why does one balance grow?"],
  ["qa","/qa/crypto-staking-rocketpool-minipool-8-eth","How does a Rocket Pool minipool work with 8 ETH from the node operator?"],
  ["qa","/qa/crypto-staking-eigenlayer-operator-delegation","How does EigenLayer delegation to an operator work, and what can be slashed?"],
  ["qa","/qa/crypto-staking-avs-restaking-rewards","What is an AVS in EigenLayer restaking, and where do restaking rewards come from?"],
  ["qa","/qa/crypto-staking-validator-rewards-attestation-weights","How are Ethereum validator rewards split between attestations, sync committees and blocks?"],
  ["qa","/qa/crypto-staking-pool-vs-solo-validator","What is the difference between a staking pool and running a solo Ethereum validator?"],
  ["qa","/qa/crypto-staking-slashing-protection-interchange","What is validator slashing protection, and why does a backup machine need it?"],
  ["qa","/qa/crypto-staking-curve-gauge-crv-boost","How does Curve gauge voting work, and how does locking CRV boost LP rewards?"],
  ["qa","/qa/crypto-staking-aave-safety-module-stkaave","What is Aave's Safety Module, and can staked AAVE be slashed?"],
  ["qa","/qa/crypto-staking-lido-oracle-quorum-reporting","How does Lido's oracle quorum report validator balances to the stETH contract?"],
  ["qa","/qa/crypto-staking-lrt-leverage-loop-liquidation","What is a liquid restaking token (LRT) leverage loop, and how does it get liquidated?"],
  ["qa","/qa/crypto-staking-unbonding-cooldown-why-locked","Why does unstaking leave my tokens locked for a cooldown or unbonding period?"],
  ["qa","/qa/crypto-chain-cosmos-ibc-denom-trace","How do I find the right IBC denom for a token on Cosmos, and what is a denom trace?"],
  ["qa","/qa/crypto-chain-cosmos-redelegation-lock","How does Cosmos redelegation work, and why are redelegated tokens locked?"],
  ["qa","/qa/crypto-chain-polkadot-nominator-unbonding-28-days","How does Polkadot nominator staking work, and why is the unbonding period 28 days?"],
  ["qa","/qa/crypto-chain-polkadot-crowdloan-unlock-claim","How do I claim my DOT back from a Polkadot crowdloan after the lease ends?"],
  ["qa","/qa/crypto-chain-cardano-staking-delegation","How does Cardano staking delegation work, and why does it take several epochs for rewards?"],
  ["qa","/qa/crypto-chain-cardano-min-ada-utxo","Why does every Cardano output need a minimum amount of ADA?"],
  ["qa","/qa/crypto-chain-near-staking-named-account","How do NEAR named accounts and staking access keys work?"],
  ["qa","/qa/crypto-chain-tron-energy-staking-rent","How does staking TRX for energy and bandwidth work on TRON?"],
  ["qa","/qa/crypto-chain-avalanche-validator-stake-2000-avax","How much AVAX do I need to validate or delegate on Avalanche?"],
  ["qa","/qa/crypto-chain-ton-bounceable-non-bounceable-address","Why do TON wallets show bounceable and non-bounceable addresses, and which one should I use?"],
  ["qa","/qa/crypto-chain-algorand-governance-staking","How does Algorand governance staking work, and why are my ALGO locked?"],
  ["qa","/qa/crypto-cex-binance-api-key-inactive-deleted","Why did my Binance API key stop working or disappear?"],
  ["qa","/qa/crypto-cex-binance-deposit-address-changed","Why does Binance give me a new deposit address for the same coin?"],
  ["qa","/qa/crypto-cex-binance-kyc-reverification-required","Why is Binance asking me to verify my identity again?"],
  ["qa","/qa/crypto-cex-binance-withdrawal-fee-vs-network-fee","Why is Binance's withdrawal fee different from the network fee?"],
  ["qa","/qa/crypto-cex-binance-convert-small-balance-dust","How do I convert small leftover balances to BNB on Binance?"],
  ["qa","/qa/crypto-cex-binance-api-2015-invalid-apikey-ip","What does Binance error -2015 'Invalid API-key, IP, or permissions for action' mean?"],
  ["qa","/qa/crypto-cex-okx-kucoin-api-passphrase-invalid","Why does OKX or KuCoin say my API passphrase is invalid or missing?"],
  ["qa","/qa/crypto-cex-okx-funding-vs-trading-account-transfer","Why can't I trade or withdraw my balance on OKX? (Funding vs Trading account)"],
  ["qa","/qa/crypto-cex-upbit-one-account-per-bank-realname","Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?"],
  ["qa","/qa/crypto-cex-upbit-foreigner-nonresident-account","Can a foreigner or non-resident open a KRW trading account on Upbit?"],
  ["qa","/qa/crypto-cex-coinbase-exchange-vs-wallet-transfer","Why can't I see my Coinbase Wallet funds in my Coinbase exchange account?"],
  ["qa","/qa/crypto-cex-deposit-confirmations-pending","Why is my crypto deposit still pending after the transaction is confirmed?"],
  ["qa","/qa/crypto-cex-deposit-suspended-wallet-maintenance","The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?"],
  ["qa","/qa/crypto-cex-withdrawal-address-invalid-contract","Why does the exchange say my withdrawal address is invalid for this token?"],
  ["qa","/qa/crypto-cex-anti-phishing-code-email","What is an exchange anti-phishing code, and should I set one?"],
  ["qa","/qa/crypto-cex-email-change-withdrawal-frozen","I changed my email or password and now withdrawals are frozen — why?"],
  ["qa","/qa/crypto-cex-authenticator-code-invalid-time","Why does my authenticator 2FA code say invalid or expired?"],
  ["qa","/qa/crypto-cex-api-signature-timestamp-recvwindow","Why does my exchange API fail with timestamp outside recvWindow or invalid signature?"],
  ["qa","/qa/crypto-cex-api-key-permission-trading-disabled","Why does my exchange API key read balances but fail to place an order?"],
  ["qa","/qa/crypto-cex-fee-tier-vip-maker-taker","What are maker and taker fees, and how does an exchange's VIP fee tier work?"],
  ["qa","/qa/crypto-cex-funding-rate-payment-perp","Why was I charged a funding fee on my perpetual futures position?"],
  ["qa","/qa/crypto-cex-liquidation-mark-price-insurance","Why was my futures position liquidated when the price never touched my liquidation price?"],
  ["qa","/qa/crypto-cex-p2p-bank-account-frozen","My bank account was frozen after a P2P crypto trade — why, and what now?"],
  ["qa","/qa/crypto-cex-fiat-bank-transfer-delayed","Why hasn't my bank transfer to or from the exchange arrived yet?"],
  ["qa","/qa/crypto-cex-delist-withdrawal-deadline","An exchange is delisting my token — do I lose my coins if I don't withdraw by the deadline?"],
  ["qa","/qa/crypto-cex-available-vs-frozen-balance","Why can't I withdraw my full balance when the exchange shows it? (available vs frozen)"],
  ["qa","/qa/crypto-cex-source-of-funds-request","Why is the exchange asking for proof of my source of funds, and how do I answer it?"],
  ["qa","/qa/crypto-cex-proof-of-address-verification","What counts as proof of address for crypto exchange verification, and why is mine rejected?"],
  ["qa","/qa/crypto-cex-kyc-liveness-video-fail","Why does my KYC liveness selfie or video keep failing?"],
  ["qa","/qa/crypto-cex-kyc-name-mismatch","Why does my exchange KYC fail with a name mismatch, and how do I fix it?"],
  ["qa","/qa/crypto-cex-travel-rule-destination-exchange-name","Why does my exchange ask for the name of the exchange I'm sending to?"],
  ["qa","/qa/crypto-cex-hard-fork-withdrawal-suspension","Why does the exchange suspend deposits and withdrawals around a hard fork?"],
  ["qa","/qa/crypto-cex-deposit-fee-less-arrived","Why did my crypto deposit arrive short of the amount I sent?"],
  ["qa","/qa/crypto-cex-internal-transfer-vs-onchain","What is an exchange internal transfer, and why is there no transaction hash?"],
  ["qa","/qa/crypto-cex-tax-form-w8ben-crs","Why is the exchange asking me to fill in a W-8BEN or CRS tax form?"],
  ["qa","/qa/crypto-cex-proof-of-reserves-merkle","How do I read an exchange's proof of reserves and Merkle tree report?"],
  ["qa","/qa/crypto-cex-exchange-halted-withdrawals","An exchange has halted withdrawals — what should I do right now?"],
  ["qa","/qa/crypto-cex-market-order-slippage","Why did my market order fill at a much worse price than the chart showed?"],
  ["qa","/qa/crypto-cex-negative-balance-margin","Why does my exchange account show a negative balance, and how do I clear it?"],
  ["qa","/qa/crypto-cex-2fa-backup-codes-lost","I lost my authenticator and the 2FA backup codes — can I recover my exchange account?"],
  ["qa","/qa/crypto-sec-seed-phrase-storage-offline","How should I store my crypto seed phrase offline safely?"],
  ["qa","/qa/crypto-sec-private-key-seed-keystore-difference","What is the difference between a private key, a seed phrase and a keystore JSON file?"],
  ["qa","/qa/crypto-sec-permit2-signature-phishing","What is a malicious Permit2 signature, and how do I recognise one?"],
  ["qa","/qa/crypto-sec-sign-typed-data-message-phishing","Is signing a message with my wallet dangerous? What is the difference between sign-in and typed data?"],
  ["qa","/qa/crypto-sec-punycode-homoglyph-domain-lookalike","How can I spot a fake crypto site with a lookalike or punycode domain?"],
  ["qa","/qa/crypto-sec-dns-hijack-defi-frontend","Can a DNS hijack make a real DeFi website load a drainer?"],
  ["qa","/qa/crypto-sec-walletconnect-unknown-dapp-request","Is a WalletConnect request from an unknown dApp safe to approve?"],
  ["qa","/qa/crypto-sec-qr-code-phishing-wallet","Can a QR code in an email or a sticker steal crypto? How do I check before scanning?"],
  ["qa","/qa/crypto-sec-clickfix-fake-captcha-command","A site told me to paste a command to prove I'm human — is that a crypto malware trick?"],
  ["qa","/qa/crypto-sec-google-authenticator-cloud-sync","Is it safe to let Google Authenticator sync my 2FA codes to my Google account?"],
  ["qa","/qa/crypto-sec-sms-2fa-exchange-risk","Is SMS 2FA safe for a crypto exchange account?"],
  ["qa","/qa/crypto-sec-passkey-security-key-exchange","Should I use a passkey or security key to log in to my crypto exchange?"],
  ["qa","/qa/crypto-sec-address-poisoning-invoice-history","Why does a lookalike address appear in my transaction history, and could it redirect a payment?"],
  ["qa","/qa/crypto-sec-2fa-code-share-phishing","Someone asked me to read out my 2FA code to verify a transaction — should I?"],
  ["qa","/qa/crypto-sec-unique-email-exchange-account","Should I use a separate email address for my crypto exchange accounts?"],
  ["qa","/qa/crypto-sec-public-wifi-exchange-login","Is it safe to log in to my crypto exchange on public Wi-Fi?"],
  ["qa","/qa/crypto-sec-phishing-email-display-name-spoof","The email says it's from my exchange — how can I tell it's fake if the sender name looks right?"],
  ["qa","/qa/crypto-sec-seed-phrase-screenshot-icloud","I took a screenshot of my seed phrase — is it still safe after I delete it?"],
  ["qa","/qa/crypto-sec-password-manager-seed-storage","Is it safe to keep my crypto seed phrase in a password manager?"],
  ["qa","/qa/crypto-sec-browser-cpu-cryptojacking","Why is my browser using 100% CPU on some websites — is it mining crypto?"],
  ["qa","/qa/crypto-sec-malicious-usb-device-crypto","Someone gave me a USB drive or a hardware wallet — could it steal my crypto?"],
  ["qa","/qa/crypto-sec-exchange-new-device-login-alert","I got a 'new device login' alert from my exchange — is it me or an attacker?"],
  ["qa","/qa/crypto-sec-leaked-api-key-response","My exchange API key leaked — what do I do first, and can funds be stolen?"],
  ["qa","/qa/crypto-sec-email-hacked-exchange-account-lockdown","My email account was hacked — how do I protect my crypto exchange accounts?"],
  ["qa","/qa/crypto-sec-cold-storage-offline-wallet","What is cold storage, and how do I set up an offline crypto wallet?"],
  ["qa","/qa/crypto-hw-ledger-genuine-device-check","How do I check that a Ledger hardware wallet is genuine before using it?"],
  ["qa","/qa/crypto-hw-ledger-firmware-update-interrupted","My Ledger firmware update was interrupted or failed — is my crypto safe?"],
  ["qa","/qa/crypto-hw-ledger-nano-wont-turn-on-charge","My Ledger Nano won't turn on or charge — what can I do?"],
  ["qa","/qa/crypto-hw-ledger-restore-new-device-24-words","How do I restore my Ledger wallet to a new device with the 24-word phrase?"],
  ["qa","/qa/crypto-hw-ledger-passphrase-25th-word","What is a Ledger passphrase (the 25th word), and how do I not lose it?"],
  ["qa","/qa/crypto-hw-ledger-recover-subscription-service","What is Ledger Recover, and should I subscribe to the seed backup service?"],
  ["qa","/qa/crypto-hw-ledger-live-missing-account-derivation","Why is my account or balance missing in Ledger Live after connecting my Ledger?"],
  ["qa","/qa/crypto-hw-trezor-firmware-update-interrupted","My Trezor firmware update failed or froze — is my crypto safe and how do I fix it?"],
  ["qa","/qa/crypto-hw-trezor-shamir-backup-shares","What is a Trezor Shamir backup, and how do the share words work?"],
  ["qa","/qa/crypto-hw-trezor-restore-seed-word-order","How do I restore my Trezor from its recovery seed, and does word order matter?"],
  ["qa","/qa/crypto-hw-keystone-airgapped-qr-signing","How does a Keystone air-gapped wallet sign transactions with QR codes?"],
  ["qa","/qa/crypto-hw-coldcard-airgapped-psbt-microsd","How does a Coldcard sign Bitcoin transactions air-gapped with a microSD card?"],
  ["qa","/qa/crypto-hw-lost-hardware-wallet-seed-recovery","I lost my hardware wallet — how do I get my crypto back?"],
  ["qa","/qa/crypto-hw-same-seed-two-hardware-wallets","Can I use the same seed phrase on two hardware wallets, and is that a backup?"],
  ["qa","/qa/crypto-hw-secure-element-chip-wallet","What is a secure element chip in a hardware wallet, and does it matter?"],
  ["qa","/qa/crypto-scam-youtube-giveaway-doubling","Is a YouTube livestream crypto giveaway that doubles my BTC real?"],
  ["qa","/qa/crypto-scam-whatsapp-telegram-vip-signal-group","Is a WhatsApp or Telegram 'VIP signal group' with a paid trading group a scam?"],
  ["qa","/qa/crypto-scam-task-like-subscribe-deposit","Is a job paying me to like videos or complete tasks and then asking for a crypto deposit a scam?"],
  ["qa","/qa/crypto-scam-cloud-mining-daily-returns","Is a cloud mining contract that promises daily returns a scam?"],
  ["qa","/qa/crypto-scam-arbitrage-bot-guaranteed-profit","Is an automated crypto arbitrage or AI trading bot that guarantees profit real?"],
  ["qa","/qa/crypto-scam-copy-trading-guru-promise","A 'copy trading guru' promises to trade for me with a high win rate — is it a scam?"],
  ["qa","/qa/crypto-scam-telegram-airdrop-connect-wallet-sign","Is a Telegram airdrop that asks me to connect my wallet and sign a message a scam?"],
  ["qa","/qa/crypto-scam-overpayment-refund-usdt","Someone sent me more USDT than agreed and asks me to send the difference back — scam?"],
  ["qa","/qa/crypto-scam-p2p-bank-transfer-screenshot","A P2P buyer sent a bank transfer screenshot — should I release the crypto?"],
  ["qa","/qa/crypto-scam-remote-access-screen-share-security","A 'security team' asked me to install AnyDesk or share my screen to fix my exchange — is that a scam?"],
  ["qa","/qa/crypto-scam-collateral-loan-insurance-deposit","A crypto loan platform says I must pay an insurance deposit first — is it a scam?"],
  ["qa","/qa/crypto-scam-gift-card-steam-code-payment","Someone asked me to pay in gift cards or Steam codes — why is that always a scam?"],
  ["qa","/qa/crypto-scam-bitcoin-atm-payment","Someone told me to pay at a Bitcoin ATM to fix my account — is that a scam?"],
  ["qa","/qa/crypto-scam-fake-kyc-deposit-unlock","A site says my account is frozen and I must deposit to complete KYC — is that real?"],
  ["qa","/qa/crypto-scam-mev-bot-frontrun-code","Is the 'MEV bot' or 'front-running bot' code on YouTube and GitHub a scam?"],
  ["qa","/qa/crypto-scam-rug-pull-liquidity-locked-presale","A presale token says its liquidity is locked — how do rug pulls still happen?"],
  ["qa","/qa/crypto-scam-honeypot-token-cannot-sell","Why can I buy this token but not sell it — is it a honeypot?"],
  ["qa","/qa/crypto-scam-ponzi-mlm-matrix","How do I spot a crypto Ponzi or MLM 'matrix' scheme?"],
  ["qa","/qa/crypto-scam-escrow-service-third-party","A trader in Telegram suggests a 'trusted escrow' middleman — is that safe?"],
  ["qa","/qa/crypto-scam-police-prosecutor-safety-account","Someone claiming to be police or a prosecutor says my account is linked to a crime and I must move my crypto to a 'safe account' — is it real?"],
  ["qa","/qa/solana-jupiter-split-route-multiple-pools","Why does Jupiter split my swap across several pools instead of using one?"],
  ["qa","/qa/solana-jupiter-exact-out-swap","What is an exact-out swap on Jupiter, and when should I use it?"],
  ["qa","/qa/solana-jupiter-route-not-found","Why does Jupiter say it cannot find a route for my token?"],
  ["qa","/qa/solana-jupiter-expected-output-vs-minimum-received","What is the difference between expected output and minimum received on a Jupiter swap?"],
  ["qa","/qa/solana-jupiter-swap-fee-breakdown","What fees are included in a Jupiter swap, and who keeps each one?"],
  ["qa","/qa/solana-jupiter-priority-fee-auto-setting","How does Jupiter choose the priority fee for a swap, and what does the auto setting do?"],
  ["qa","/qa/solana-jupiter-api-429-rate-limit","Why is the Jupiter API returning 429 Too Many Requests?"],
  ["qa","/qa/solana-jupiter-price-api-v3","How do I get the current USD price of a Solana token from Jupiter's Price API?"],
  ["qa","/qa/solana-jupiter-onlydirectroutes-restrict-intermediate","What do onlyDirectRoutes and restrictIntermediateTokens do in a Jupiter quote?"],
  ["qa","/qa/solana-jupiter-route-plan-read","How do I read the routePlan in a Jupiter quote response?"],
  ["qa","/qa/solana-dex-aggregator-vs-direct-pool-swap","Is swapping through Jupiter better than swapping directly on Raydium or Orca?"],
  ["qa","/qa/solana-swap-price-differs-wallet-preview","Why did my Solana swap execute at a different price than the wallet preview showed?"],
  ["qa","/qa/solana-swap-effective-price-vs-spot-price","What is the effective price of a swap, and why is it worse than the spot price?"],
  ["qa","/qa/solana-router-program-id-verify","How do I check which DEX program a swap transaction actually calls?"],
  ["qa","/qa/solana-swap-fee-more-than-base-fee","Why does a Solana swap cost more than the 0.000005 SOL base fee?"],
  ["qa","/qa/solana-raydium-amm-v4-constant-product","How does a Raydium AMM v4 pool price a token with x × y = k?"],
  ["qa","/qa/solana-raydium-clmm-tick-spacing","What is tick spacing on a Raydium CLMM pool, and how does it limit my range?"],
  ["qa","/qa/solana-raydium-clmm-fee-tier-how-to-pick","How do I choose a fee tier for a Raydium CLMM pool?"],
  ["qa","/qa/solana-raydium-clmm-price-out-of-bounds-deposit","Why does Raydium CLMM say my deposit price is out of bounds?"],
  ["qa","/qa/solana-raydium-clmm-increase-liquidity-same-position","How do I add more liquidity to an existing Raydium CLMM position?"],
  ["qa","/qa/solana-raydium-clmm-rebalance-position-cost","What does rebalancing a Raydium CLMM position cost in fees and slippage?"],
  ["qa","/qa/solana-raydium-clmm-position-nft-transfer","What is a Raydium CLMM position NFT, and how do I transfer or burn it?"],
  ["qa","/qa/solana-raydium-farm-staking-lp-rewards","How does Raydium farm staking work for LP tokens, and how do I claim rewards?"],
  ["qa","/qa/solana-raydium-pool-reserves-onchain-read","How do I read a Raydium pool's reserves and price on-chain?"],
  ["qa","/qa/solana-raydium-clmm-position-value-different-deposit","Why is my Raydium CLMM position worth less than what I deposited?"],
  ["qa","/qa/solana-orca-whirlpool-fee-tier-tick-spacing","Which fee tier and tick spacing should I pick for an Orca Whirlpool?"],
  ["qa","/qa/solana-orca-whirlpool-position-nft-transfer","How do I transfer or sell an Orca Whirlpool liquidity position?"],
  ["qa","/qa/solana-orca-whirlpool-ticks-to-price-calc","How do I convert Orca Whirlpool ticks into a lower and upper price?"],
  ["qa","/qa/solana-orca-whirlpool-deposit-token-ratio","Why does Orca ask for a different ratio of tokens than I planned when depositing?"],
  ["qa","/qa/solana-orca-whirlpool-fee-apr-calculation","How is an Orca Whirlpool's APR calculated, and why does it drop out of range?"],
  ["qa","/qa/solana-orca-whirlpool-close-position-rent","How do I close an Orca Whirlpool position and reclaim its rent?"],
  ["qa","/qa/solana-orca-whirlpool-oracle-price","What is the Orca Whirlpool oracle, and why do other Solana protocols read it?"],
  ["qa","/qa/solana-orca-whirlpool-position-unclaimed-fees","Why are my earned fees not included in my Orca position value?"],
  ["qa","/qa/solana-meteora-dlmm-bin-step-meaning","What is bin step in a Meteora DLMM pool, and how does it move the price?"],
  ["qa","/qa/solana-meteora-dlmm-liquidity-shape-strategy","What are Spot, Curve and Bid-Ask shapes in Meteora DLMM?"],
  ["qa","/qa/solana-meteora-dlmm-vs-orca-whirlpool-lp","Meteora DLMM or Orca Whirlpool — which is better for a liquidity provider?"],
  ["qa","/qa/solana-meteora-dlmm-rebalance-position","How do I rebalance a Meteora DLMM position, and what does it cost?"],
  ["qa","/qa/solana-meteora-dlmm-claim-fees-rewards","How do I claim fees and rewards from a Meteora DLMM position?"],
  ["qa","/qa/solana-meteora-dlmm-single-token-deposit","Can I deposit a single token into a Meteora DLMM position?"],
  ["qa","/qa/solana-meteora-dlmm-impermanent-loss-bins","How does impermanent loss work in Meteora DLMM bins?"],
  ["qa","/qa/solana-meteora-damm-vs-dlmm","What is the difference between Meteora's DAMM and DLMM pools?"],
  ["qa","/qa/solana-constant-product-price-impact-formula","How do I calculate the price impact of a swap on a constant-product pool?"],
  ["qa","/qa/solana-impermanent-loss-formula-50-50","How do I calculate impermanent loss for a 50/50 Solana liquidity pool?"],
  ["qa","/qa/solana-concentrated-liquidity-impermanent-loss","How is impermanent loss different in a concentrated liquidity position?"],
  ["qa","/qa/solana-lp-fees-beat-impermanent-loss","How much fee income does a Solana LP need to beat impermanent loss?"],
  ["qa","/qa/solana-pool-deposit-both-tokens-ratio","Why do I have to deposit both tokens in a fixed ratio to a Solana pool?"],
  ["qa","/qa/solana-lp-token-vs-position-nft","What is the difference between an LP token and a liquidity position NFT?"],
  ["qa","/qa/solana-dex-swap-fee-who-gets-lp-protocol","Who gets the swap fee on a Solana DEX pool — LPs or the protocol?"],
  ["qa","/qa/solana-dex-tvl-calculation-token-price","How is a Solana DEX's TVL calculated, and why does it drop when prices fall?"],
  ["qa","/qa/solana-liquidity-depth-vs-market-cap","How much liquidity depth should a Solana token have relative to its market cap?"],
  ["qa","/qa/solana-round-trip-swap-cost-thin-pool","Why does a buy-then-sell round trip on a thin Solana pool lose so much?"],
  ["qa","/qa/solana-pool-supply-percentage-liquidity-locked","Why does the share of a token's supply sitting in the liquidity pool matter?"],
  ["qa","/qa/solana-stable-swap-pool-curve-saber","How does a stable swap pool on Solana keep a dollar pair close to $1?"],
  ["qa","/qa/solana-order-book-dex-vs-amm","What is the difference between an order-book DEX and an AMM on Solana?"],
  ["qa","/qa/solana-clmm-narrow-range-fee-apr-risk","Why does a narrow CLMM range earn more fees but fail more often?"],
  ["qa","/qa/solana-wash-trading-pool-volume-apr","How does wash trading inflate a Solana pool's volume and APR?"],
  ["qa","/qa/solana-jito-tip-accounts-gettipaccounts","How do I get Jito's current tip accounts and add a tip to my transaction?"],
  ["qa","/qa/solana-jito-tip-floor-api","What is Jito's tip floor API, and how do I use it to size a tip?"],
  ["qa","/qa/solana-jito-bundle-auction-per-slot","How does Jito's block engine auction decide which bundles land?"],
  ["qa","/qa/solana-jito-bundle-status-check-rpc","How do I check whether my Jito bundle landed?"],
  ["qa","/qa/solana-jito-tip-how-much-to-pay","How much should I tip a Jito bundle for a normal swap?"],
  ["qa","/qa/solana-jito-shredstream-low-latency","What is Jito ShredStream, and why do trading bots use it?"],
  ["qa","/qa/solana-backrunning-vs-sandwiching-jito-bundle","What is backrunning versus sandwiching, and which one does a Jito bundle stop?"],
  ["qa","/qa/solana-jito-block-engine-endpoint-region","Which Jito block engine endpoint should I submit a bundle to?"],
  ["qa","/qa/solana-priority-fee-local-fee-market","What is a local fee market on Solana, and why does your fee depend on the accounts you write?"],
  ["qa","/qa/solana-priority-fee-failed-transaction-charged","Do I still pay the priority fee when a Solana transaction fails?"],
  ["qa","/qa/solana-priority-fee-next-block-how-much","How much priority fee does a Solana swap need to land in the next block?"],
  ["qa","/qa/solana-solscan-swap-fee-breakdown-read","How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?"],
  ["qa","/qa/solana-estimate-priority-fee-getrecentprioritizationfees","How do I turn getRecentPrioritizationFees samples into a priority fee for a swap?"],
  ["qa","/qa/solana-priority-fee-spike-nft-mint","Why does my swap's priority fee jump when a popular NFT mint is running?"],
  ["qa","/qa/solana-fee-payer-priority-fee-sponsored","Who pays the priority fee when a dApp pays the fee for my transaction?"],
  ["qa","/qa/solana-lst-stake-pool-deposit-activation-epoch","Why does SOL deposited into a liquid staking pool take an epoch to earn?"],
  ["qa","/qa/solana-jitosol-stake-pool-management-fee","What fee does the JitoSOL stake pool charge, and how is it taken?"],
  ["qa","/qa/solana-jitosol-mev-tip-yield-share","How much of JitoSOL's yield comes from Jito MEV tips rather than inflation?"],
  ["qa","/qa/solana-jitosol-buy-dex-vs-deposit-stake-pool","Is it cheaper to buy JitoSOL on a DEX or mint it through the stake pool?"],
  ["qa","/qa/solana-jitosol-collateral-kamino-liquidation","Can I borrow against JitoSOL on Kamino, and how does liquidation work?"],
  ["qa","/qa/solana-marinade-instant-unstake-vs-delayed-fee","What is the difference between Marinade's instant unstake and delayed unstake?"],
  ["qa","/qa/solana-blazestake-bsol-validator-selection","What is bSOL, and how does BlazeStake choose validators?"],
  ["qa","/qa/solana-sanctum-infinity-price-calculation","How is Sanctum's INF price calculated across the LSTs it holds?"],
  ["qa","/qa/solana-sanctum-redeem-inf-to-lst","How do I redeem INF for a specific LST like JitoSOL or mSOL?"],
  ["qa","/qa/solana-lst-mint-address-verify-real","How do I verify the real JitoSOL, mSOL or bSOL mint address?"],
  ["qa","/qa/solana-lst-looping-leverage-liquidation","How does looping an LST on Solana work, and when does it get liquidated?"],
  ["qa","/qa/solana-lst-exchange-rate-not-rebasing","Why does my JitoSOL balance stay the same while its SOL value grows?"],
  ["qa","/qa/solana-lst-onchain-exchange-rate-read","How do I read an LST's exchange rate on-chain from its stake pool?"],
  ["qa","/qa/solana-lst-validator-commission-yield","How do validator commissions change an LST's yield and exchange rate?"],
  ["qa","/qa/solana-phoenix-clob-order-matching","How does Phoenix's on-chain order book match a limit order?"],
  ["qa","/qa/solana-onchain-orderbook-vs-jupiter-limit-order","How does an on-chain order book limit order compare with a Jupiter limit order?"],
  ["qa","/qa/solana-lifinity-oracle-amm-explained","What is Lifinity, and how does an oracle-based DEX differ from an AMM?"],
  ["qa","/qa/solana-mint-address-vs-pool-address","How do I tell a token's mint address apart from its Raydium or Orca pool address?"],
  ["qa","/qa/solana-verify-raydium-pool-official","How do I verify that a Raydium pool is the official one and not a copycat?"],
  ["qa","/qa/solana-dex-pool-vault-pda","What is a DEX pool vault, and who can move the tokens inside it?"],
  ["qa","/qa/solana-swap-simulation-failed-read-logs","How do I find out why a Solana swap failed from its simulation logs?"],
  ["qa","/qa/solana-swap-error-0x1771","What does custom program error 0x1771 mean when a Solana swap fails?"],
  ["qa","/qa/solana-swap-account-not-found-ata","What does 'Account not found' mean when a Solana swap fails?"],
  ["qa","/qa/solana-defi-program-ids-jupiter-raydium-orca-meteora","Which program IDs identify Jupiter, Raydium, Orca and Meteora swaps?"],
  ["qa","/qa/solana-sell-large-position-without-price-impact","How do I sell a large Solana token position without crashing the price?"],
  ["qa","/qa/solana-decode-swap-transaction-tokens-amounts","How do I decode a Solana swap transaction to see the tokens and amounts?"],
  ["qa","/qa/solana-dex-pool-arbitrage-price-gap","Why do the same token's prices differ between two Solana pools, and who closes the gap?"],
  ["qa","/qa/solana-token-only-sol-pair-liquidity","Why does a new Solana token have only a SOL pair and no USDC pool?"],
  ["qa","/qa/solana-anyone-can-create-pool-my-token","Can anyone create a liquidity pool for my token on a Solana DEX?"],
  ["qa","/qa/solana-pumpfun-bonding-curve-price-formula","How does a pump.fun bonding curve calculate a token's price from its virtual reserves?"],
  ["qa","/qa/solana-letsbonk-launchpad-bonding-curve","What is LetsBonk.fun (BONK.fun), and how does its launchpad bonding curve work?"],
  ["qa","/qa/solana-raydium-launchlab-bonding-curve","What is Raydium LaunchLab, and how does its bonding curve differ from pump.fun's?"],
  ["qa","/qa/solana-moonshot-launchpad-how-it-works","How does the Moonshot launchpad work, and what happens to a token after it graduates?"],
  ["qa","/qa/solana-launchpad-graduation-raydium-or-pumpswap","How do I tell whether a graduated Solana launchpad token migrated to Raydium or PumpSwap?"],
  ["qa","/qa/solana-pumpfun-migration-transaction-slot-find","How do I find the exact slot and transaction where a pump.fun token migrated?"],
  ["qa","/qa/solana-bonding-curve-progress-percentage-meaning","What does the bonding curve progress percentage on a Solana launchpad actually mean?"],
  ["qa","/qa/solana-token-deployer-launch-buy-check","How do I check how much of a new Solana token the deployer bought in the launch transaction?"],
  ["qa","/qa/solana-letsbonk-create-token-fee","How much does it cost to create a token on LetsBonk.fun, and what fee does it take on trades?"],
  ["qa","/qa/solana-pumpfun-price-jump-at-migration","Why does a pump.fun token's price jump or drop when it migrates into a pool?"],
  ["qa","/qa/solana-bonding-curve-never-completes-tokens","What happens to my tokens if a Solana launchpad bonding curve never reaches 100%?"],
  ["qa","/qa/solana-meteora-dynamic-bonding-curve-dbc","What is Meteora's Dynamic Bonding Curve (DBC), and how does a token graduate from it?"],
  ["qa","/qa/solana-pumpfun-token-supply-1-billion","Why does a pump.fun token always show a total supply of 1 billion, and can it change?"],
  ["qa","/qa/solana-launchpad-token-trades-before-pool","How can a Solana token be trading before it has its own liquidity pool?"],
  ["qa","/qa/solana-pumpfun-sell-back-bonding-curve","Can I always sell a pump.fun token back to the bonding curve, and at what price?"],
  ["qa","/qa/solana-first-slot-token-buyers-find","How do I find the wallets that bought in the first slot of a new Solana token?"],
  ["qa","/qa/solana-sniper-wallet-funder-trace","How do I trace which wallet funded a Solana sniper or early buyer?"],
  ["qa","/qa/solana-jito-bundle-launch-buy-spot","What does a Jito bundle buy look like at token launch, and how can I spot it?"],
  ["qa","/qa/solana-fresh-wallet-memecoin-buy-meaning","What is a fresh wallet on Solana, and why do fresh wallets buying a new token matter?"],
  ["qa","/qa/solana-insider-wallet-holder-list-trace","What is an insider wallet on Solana, and how do I trace one in a token's holder list?"],
  ["qa","/qa/solana-linked-wallets-identical-priority-fee","Can identical priority fees or compute settings reveal linked Solana wallets?"],
  ["qa","/qa/solana-bundle-supply-remaining-after-launch","How do I calculate how much supply a launch bundle still holds after the first hour?"],
  ["qa","/qa/solana-deployer-funded-first-buyers-check","How do I check whether a token deployer funded the first buyer wallets?"],
  ["qa","/qa/solana-sniper-sold-or-still-holding","How do I tell a Solana sniper that already sold from one that is still holding?"],
  ["qa","/qa/solana-same-slot-buy-sell-roundtrip","What is a same-slot buy and sell, and what does it say about a Solana token?"],
  ["qa","/qa/solana-holders-vs-real-owners-clusters","Why can a Solana token show hundreds of holders but only a few real owners?"],
  ["qa","/qa/solana-sniper-activity-launch-cost-signal","How much does sniper activity cost a new Solana token, and is it a rug signal?"],
  ["qa","/qa/solana-deployer-dev-wallet-team-wallet-difference","What is the difference between the deployer, the dev wallet and a team wallet on Solana?"],
  ["qa","/qa/solana-exchange-hot-wallet-funded-buyers","Early buyers were funded from an exchange hot wallet — does that prove a bundle?"],
  ["qa","/qa/solana-deployer-previous-tokens-rugged","How do I check whether a Solana deployer has launched and dumped tokens before?"],
  ["qa","/qa/solana-token-2022-extensions-read-rpc","How do I list a Token-2022 mint's extensions from the RPC account data?"],
  ["qa","/qa/solana-token-2022-transfer-hook-check","What is a Token-2022 transfer hook, and how do I check whether a memecoin has one?"],
  ["qa","/qa/solana-token-2022-transfer-fee-config-max","What is Token-2022's transfer fee config, and where do I read the current fee and maximum?"],
  ["qa","/qa/solana-token-2022-mint-close-authority","What is a Token-2022 mint close authority, and what happens if one is set?"],
  ["qa","/qa/solana-token-2022-metadata-pointer-vs-metaplex","What is the Token-2022 metadata pointer extension, and how does it differ from Metaplex metadata?"],
  ["qa","/qa/solana-token-2022-confidential-transfer-balances","What are Token-2022 confidential transfers, and why can't a scanner see the balances?"],
  ["qa","/qa/solana-token-2022-extensions-buyer-checklist","Which Token-2022 extensions should a memecoin buyer check before swapping?"],
  ["qa","/qa/solana-mint-owner-spl-vs-token-2022","How do I tell whether a Solana token uses the SPL Token program or Token-2022?"],
  ["qa","/qa/solana-token-2022-transfer-fee-payout-less","Why does a Token-2022 token quote one price but pay out less after the transfer fee?"],
  ["qa","/qa/solana-token-2022-immutable-owner-close","What is an immutable owner on a Token-2022 token account, and who can close the account?"],
  ["qa","/qa/solana-token-metadata-json-metaplex-fetch","How do I fetch a Solana token's metadata JSON from its on-chain Metaplex account?"],
  ["qa","/qa/solana-token-2022-transfer-hook-upgradeable","A Token-2022 transfer hook program is upgradeable — why does that matter to a buyer?"],
  ["qa","/qa/solana-token-2022-withheld-fees-collect","Where do Token-2022 withheld transfer fees go, and who can withdraw them?"],
  ["qa","/qa/solana-mint-authority-wallet-or-program","How do I check whether a token's mint authority is a plain wallet or a program address?"],
  ["qa","/qa/solana-token-2022-required-memo-transfer","What is the Token-2022 required-memo extension, and why do transfers fail without a memo?"],
  ["qa","/qa/solana-simulate-sell-before-buy-token","How do I simulate a sell on a Solana token before buying it?"],
  ["qa","/qa/solana-soft-rug-vs-liquidity-pull","What is a soft rug on Solana, and how is it different from a liquidity pull?"],
  ["qa","/qa/solana-verify-lp-burned-incinerator","How do I verify that a Solana pool's LP tokens are burned at the incinerator address?"],
  ["qa","/qa/solana-copy-ticker-fake-mint-address-check","A Solana token uses the same name and ticker as a real one — how do I tell which mint is real?"],
  ["qa","/qa/solana-wash-trading-memecoin-detect","What is wash trading on a Solana memecoin, and how do I detect it?"],
  ["qa","/qa/solana-volume-vs-liquidity-ratio-token","How can a Solana token show huge volume with a tiny pool, and what does that mean?"],
  ["qa","/qa/solana-token-rug-five-exits-checklist","What are the five ways a Solana token can rug, and how do I check each one?"],
  ["qa","/qa/solana-rugcheck-good-score-still-rug","Why does RugCheck show a good score on a Solana token that later rugs?"],
  ["qa","/qa/solana-honeypot-small-sell-works-large-fails","My tiny test sell worked but a larger sell fails — is the token a honeypot?"],
  ["qa","/qa/solana-lp-locked-who-can-unlock","What does 'LP locked' mean on Solana, and how do I check who can unlock it?"],
  ["qa","/qa/solana-dexscreener-liquidity-both-sides","Does the liquidity number on DexScreener count both sides of a Solana pool?"],
  ["qa","/qa/solana-cto-community-takeover-verify","What is a CTO (community takeover) token on Solana, and how do I verify the claim?"],
  ["qa","/qa/solana-fake-burned-liquidity-second-pool","How do projects fake burned liquidity by burning a second, tiny pool?"],
  ["qa","/qa/solana-post-migration-dump-sell-wall","Why do new Solana tokens often dump right after migration, and how do I spot the sell wall?"],
  ["qa","/qa/solana-failed-sell-honeypot-or-slippage","Is my failed sell a honeypot or just slippage? How do I read the transaction error?"],
  ["qa","/qa/solana-top-holder-is-liquidity-pool","Why is the largest holder of a Solana token often the liquidity pool?"],
  ["qa","/qa/solana-top10-holder-share-excluding-pools","How do I calculate a Solana token's top-10 holder share excluding pools and exchanges?"],
  ["qa","/qa/solana-sybil-cluster-fake-holder-count","What is a sybil cluster on Solana, and how can it fake a token's holder count?"],
  ["qa","/qa/solana-dust-accounts-holder-count","How do tiny dust token accounts inflate a Solana token's holder count?"],
  ["qa","/qa/solana-holder-list-whale-or-exchange-vault","Is the biggest wallet on a Solana token's holder list a whale or an exchange vault?"],
  ["qa","/qa/solana-holder-count-rising-price-falling","Why is a Solana token's holder count growing while its price keeps falling?"],
  ["qa","/qa/solana-insider-share-before-migration","How do I estimate the insider share of a launchpad token before it migrates?"],
  ["qa","/qa/solana-holder-list-pool-burn-vesting-accounts","Which accounts on a Solana holder list are the pool, the burn address or vesting?"],
  ["qa","/qa/solana-locked-vested-supply-circulating","Should locked or vested tokens count in a Solana token's circulating supply?"],
  ["qa","/qa/solana-top-holder-likely-to-sell","How do I judge whether a top holder of a Solana memecoin is likely to sell?"],
  ["qa","/qa/solana-pumpswap-migration-liquidity-owner","When pump.fun migrates a token to PumpSwap, who owns the liquidity?"],
  ["qa","/qa/solana-identify-pool-pumpswap-raydium-orca","How do I tell whether a Solana pool belongs to PumpSwap, Raydium or Orca from its address?"],
  ["qa","/qa/solana-multiple-pools-different-prices-real","A Solana token has several pools with different prices — which one is the real market?"],
  ["qa","/qa/solana-find-first-liquidity-pool-creation-tx","How do I find the transaction that created a Solana token's first liquidity pool?"],
  ["qa","/qa/solana-lp-mint-authority-new-liquidity","How do I check an LP token's mint authority to see if new liquidity can still be minted?"],
  ["qa","/qa/solana-migrated-pool-thinnest-first-hour","Why is a newly migrated Solana pool at its thinnest during the first hour?"],
  ["qa","/qa/solana-token-locked-liquidity-unlock","What happens to a Solana token when its locked liquidity unlocks?"],
  ["qa","/qa/solana-launchpad-quote-mint-usd1-bonk-sol","Why do some new Solana tokens launch against USD1 or BONK instead of SOL?"],
  ["qa","/qa/solana-pumpfun-unsold-curve-tokens-migration","Where do the pump.fun tokens that never go on sale on the curve end up?"],
  ["qa","/qa/solana-token-migration-liquidity-price-difference","Why does a freshly migrated token show a different price on the launchpad and the DEX?"],
  ["qa","/qa/solana-gmgn-bundled-insider-tag-meaning","What do GMGN's 'bundled' and 'insider' tags mean for a Solana token?"],
  ["qa","/qa/solana-photon-dev-sniper-badge-meaning","What do the dev-holding and sniper badges on Photon mean for a new Solana token?"],
  ["qa","/qa/solana-bubblemaps-cluster-meaning","What does a connected cluster on Bubblemaps mean for a Solana token?"],
  ["qa","/qa/solana-dexscreener-boost-what-it-proves","What does a DexScreener token boost do, and does it mean the token is legitimate?"],
  ["qa","/qa/solana-dexscreener-makers-buyers-sellers","What do DexScreener's makers, buyers and sellers numbers mean on a new Solana pair?"],
  ["qa","/qa/solana-rugcheck-lp-burned-locked-check","How does RugCheck decide whether a Solana token's LP is burned or locked?"],
  ["qa","/qa/solana-moonshot-bonding-curve-progress-check","How do I see how far along a Moonshot token is on its bonding curve?"],
  ["qa","/qa/solana-token-creation-tx-creator-address-find","How do I find the creation transaction and creator address of a Solana token?"],
  ["qa","/qa/solana-token-socials-onchain-fake-check","Are a Solana token's website and social links stored on-chain, and can they be faked?"],
  ["qa","/qa/solana-gettokenlargestaccounts-20-limit","What does getTokenLargestAccounts return, and why does it show only 20 accounts?"],
  ["qa","/qa/solana-random-memecoin-wallet-safe-to-swap","Is it safe to swap a random Solana memecoin that appeared in my wallet?"],
  ["qa","/qa/solana-liquidity-pull-in-progress-spot","How do I recognise a liquidity pull as it happens on Solana?"],
  ["qa","/qa/solana-early-wallets-sell-same-slot-dump","Several early wallets sell in the same slot — what is a coordinated dump and how do I see it?"],
  ["qa","/qa/solana-memecoin-influencer-call-coordinated-wallets","What does a big account's 'call' do to a Solana memecoin, and how do I check if it is coordinated?"],
  ["qa","/qa/solana-pumpfun-creator-fee-after-migration","What happens to pump.fun creator fees after a token migrates to PumpSwap?"],
  ["qa","/qa/solana-pumpswap-lp-fee-who-earns","On PumpSwap, who earns the trading fee on a migrated pump.fun token?"],
  ["qa","/qa/solana-deployer-burn-dev-allocation-check","How do I verify that a token deployer actually burned their own allocation?"],
  ["qa","/qa/solana-metaplex-creators-verified-check","What is the 'verified creator' field on a Solana token's metadata, and does it prove the token is official?"],
  ["qa","/qa/solana-goplus-token-sniffer-solana-check","Do Token Sniffer or GoPlus cover Solana tokens, and how reliable is the score?"],
  ["qa","/qa/solana-authority-renounced-vs-revoked","What is the difference between a renounced and a revoked Solana token authority?"],
  ["qa","/qa/crypto-futures-funding-rate-formula-premium-index","How is the funding rate on a perpetual futures contract calculated?"],
  ["qa","/qa/crypto-futures-funding-rate-who-pays-whom","When the funding rate is positive, who pays whom on a perpetual futures position?"],
  ["qa","/qa/crypto-futures-funding-rate-cap-clamp-why","Why did the funding rate hit its cap or multiply on my perpetual position?"],
  ["qa","/qa/crypto-futures-mark-price-vs-index-vs-last","What is the difference between mark price, index price and last price in futures?"],
  ["qa","/qa/crypto-futures-basis-spot-perp-annualized","What is crypto futures basis and how is the annualized basis calculated?"],
  ["qa","/qa/crypto-futures-contango-vs-backwardation","What do contango and backwardation mean in crypto futures markets?"],
  ["qa","/qa/crypto-futures-open-interest-meaning-change","What does open interest mean in crypto futures, and what does a rise or fall signal?"],
  ["qa","/qa/crypto-futures-long-short-ratio-account-vs-position","Why does the Binance long/short ratio disagree with what the chart shows?"],
  ["qa","/qa/crypto-futures-isolated-vs-cross-margin","Should I use isolated or cross margin for a futures position?"],
  ["qa","/qa/crypto-futures-leverage-liquidation-distance","How does leverage change the distance to liquidation on a futures position?"],
  ["qa","/qa/crypto-futures-maintenance-margin-risk-limit-tier","What is maintenance margin, and how do risk limit tiers change it?"],
  ["qa","/qa/crypto-futures-liquidation-price-formula-long-short","How is the liquidation price of a long or short futures position calculated?"],
  ["qa","/qa/crypto-futures-negative-wallet-balance-bankruptcy","Why is my futures wallet balance negative, and what is the bankruptcy price?"],
  ["qa","/qa/crypto-futures-insurance-fund-purpose","What is the futures insurance fund, and when is it used?"],
  ["qa","/qa/crypto-futures-adl-indicator-5-bars","Why is my futures ADL indicator showing five bars, and how do I lower the risk?"],
  ["qa","/qa/crypto-futures-auto-add-margin-binance-mode","Is there an auto-add margin feature on Binance futures, and how does it work?"],
  ["qa","/qa/crypto-futures-margin-ratio-formula-binance","How is the futures margin ratio calculated on Binance?"],
  ["qa","/qa/crypto-futures-one-way-vs-hedge-position-mode","What is the difference between one-way mode and hedge mode in futures?"],
  ["qa","/qa/crypto-futures-multi-assets-mode-collateral-haircut","What is multi-assets mode in Binance futures, and how does the collateral haircut work?"],
  ["qa","/qa/crypto-futures-realized-vs-unrealized-pnl-average-cost","What is the difference between realized and unrealized PnL, and how is the average entry price set?"],
  ["qa","/qa/crypto-futures-entry-price-changed-after-adding-margin","Why did my futures entry price change after I added margin or partially closed?"],
  ["qa","/qa/crypto-futures-liquidation-clearance-fee","How much is the liquidation fee on a futures position, and who receives it?"],
  ["qa","/qa/crypto-futures-stop-loss-vs-liquidation-order","What is the difference between a stop-loss order and liquidation in futures?"],
  ["qa","/qa/crypto-futures-trailing-stop-how-triggers","How does a trailing stop order work in crypto futures?"],
  ["qa","/qa/crypto-futures-post-only-ioc-fok-gtc-orders","What do Post Only, IOC, FOK and GTC mean in futures order types?"],
  ["qa","/qa/crypto-futures-reduce-only-order-rejected","Why was my reduce-only futures order rejected or cancelled?"],
  ["qa","/qa/crypto-futures-last-price-protection-trigger","Why didn't my Binance futures stop order trigger when the price touched it?"],
  ["qa","/qa/crypto-futures-price-limit-up-down-band","Why is a futures order rejected for being outside the price limit?"],
  ["qa","/qa/crypto-futures-index-price-component-exchanges","Why is the same coin's index price different on Binance, Bybit and OKX?"],
  ["qa","/qa/crypto-futures-hyperliquid-funding-hourly-formula","How does Hyperliquid calculate its hourly funding rate?"],
  ["qa","/qa/crypto-futures-hyperliquid-cross-vs-isolated-margin","How do cross and isolated margin work on Hyperliquid?"],
  ["qa","/qa/crypto-futures-hyperliquid-hlp-vault-how-it-works","What is the Hyperliquid HLP vault, and how does it earn or lose money?"],
  ["qa","/qa/crypto-futures-hyperliquid-liquidation-mechanism","How does liquidation work on Hyperliquid?"],
  ["qa","/qa/crypto-futures-hyperliquid-orderbook-onchain-vs-amm","Is Hyperliquid's order book on-chain, and how does it differ from an AMM perp?"],
  ["qa","/qa/crypto-futures-drift-vamm-jit-auction","How do Drift's vAMM and JIT auction fill a perp order on Solana?"],
  ["qa","/qa/crypto-futures-dydx-v4-hourly-funding-rate","How does dYdX v4 set its hourly funding rate?"],
  ["qa","/qa/crypto-futures-gmx-v2-borrowing-fee-price-impact","What is GMX's borrowing fee, and how does price impact affect a GMX perp position?"],
  ["qa","/qa/crypto-futures-okx-contract-face-value-pnl","How do OKX futures contract size and face value affect my order and PnL?"],
  ["qa","/qa/crypto-futures-coin-margined-inverse-vs-usdt","What is the difference between coin-margined (inverse) and USDT-margined futures?"],
  ["qa","/qa/crypto-futures-funding-rate-arbitrage-cash-carry","How does a funding-rate arbitrage (cash-and-carry) trade work in perps?"],
  ["qa","/qa/crypto-airdrop-points-program-how-works","How do crypto points programs work before a token launch?"],
  ["qa","/qa/crypto-airdrop-sybil-filter-how-detected","How do crypto airdrops detect sybil wallets?"],
  ["qa","/qa/crypto-airdrop-sybil-cluster-same-funding-source","Does funding many wallets from the same source flag them as sybil?"],
  ["qa","/qa/crypto-airdrop-fresh-wallet-cex-withdrawal-sybil","Is a fresh wallet funded from an exchange withdrawal flagged as sybil?"],
  ["qa","/qa/crypto-airdrop-bridge-back-forth-volume-farming","Does bridging the same funds back and forth count toward airdrop volume?"],
  ["qa","/qa/crypto-airdrop-tvl-loophole-borrow-deposit-loop","Why doesn't looping the same funds across protocols count as real TVL for airdrops?"],
  ["qa","/qa/crypto-airdrop-testnet-sybil-farming-risk","Can testnet activity get me an airdrop, and does sybil filtering apply there too?"],
  ["qa","/qa/crypto-airdrop-wallet-age-transaction-criteria","Does wallet age or transaction count matter for airdrop eligibility?"],
  ["qa","/qa/crypto-airdrop-claim-window-deadline-unclaimed","What happens if I miss an airdrop claim deadline?"],
  ["qa","/qa/crypto-airdrop-merkle-tree-proof-mechanism","How does a Merkle-tree airdrop let me claim without a list on-chain?"],
  ["qa","/qa/crypto-airdrop-claim-says-not-eligible-but-listed","Why does an airdrop say my wallet is not eligible when my address is on the list?"],
  ["qa","/qa/crypto-airdrop-tax-how-taxed","How are crypto airdrops taxed?"],
  ["qa","/qa/crypto-airdrop-official-contract-check-fake-site","How do I verify that an airdrop claim site is the official one?"],
  ["qa","/qa/crypto-airdrop-hardware-wallet-claim-safety","Can I claim an airdrop safely with a hardware wallet?"],
  ["qa","/qa/crypto-airdrop-why-need-native-gas-to-claim","Why does an airdrop claim fail when I have no gas?"],
  ["qa","/qa/crypto-airdrop-claim-frontrun-mev-slippage","Why did my airdrop claim transaction fail or get front-run?"],
  ["qa","/qa/crypto-airdrop-vesting-cliff-unlock-sell-pressure","What is an airdrop vesting cliff, and how does an unlock affect price?"],
  ["qa","/qa/crypto-airdrop-tge-circulating-supply-fdv","Why is a token's FDV so much larger than its market cap after an airdrop?"],
  ["qa","/qa/crypto-airdrop-binance-launchpool-megadrop-rules","How do Binance Launchpool and Megadrop airdrops work?"],
  ["qa","/qa/crypto-airdrop-retroactive-vs-points-ex-ante","What is the difference between a retroactive airdrop and a points program?"],
  ["qa","/qa/crypto-airdrop-snapshot-block-timing-check","At which block is an airdrop snapshot taken, and how do I check if I was included?"],
  ["qa","/qa/crypto-airdrop-sybil-appeal-false-positive","My wallet was flagged as sybil by mistake — can I appeal?"],
  ["qa","/qa/crypto-airdrop-quest-platform-galxe-zealy-value","Are quest-platform airdrops like Galxe and Zealy worth doing?"],
  ["qa","/qa/crypto-airdrop-referral-multi-account-farming","Is it safe to open multiple accounts to farm a referral airdrop bonus?"],
  ["qa","/qa/crypto-airdrop-hyperliquid-hype-distribution-history","How did Hyperliquid distribute HYPE at its token launch?"],
  ["qa","/qa/crypto-airdrop-dydx-trading-rewards-epochs","How do dYdX v4 trading rewards work?"],
  ["qa","/qa/crypto-airdrop-restaking-points-on-points-double-count","Why do restaking and LP positions earn points on top of points?"],
  ["qa","/qa/crypto-airdrop-proof-of-personhood-verification","What is proof of personhood, and how do airdrops use it to stop sybils?"],
  ["qa","/qa/crypto-airdrop-wash-trading-volume-detection","How do projects spot wash trading in airdrop volume?"],
  ["qa","/qa/crypto-airdrop-multiple-wallets-one-person-allowed","Is it allowed to farm an airdrop with several wallets owned by one person?"],
  ["qa","/qa/crypto-stable-usdc-depeg-svb-cause","Why did USDC depeg from the dollar in March 2023?"],
  ["qa","/qa/crypto-stable-usdt-depeg-below-dollar-cause","Why does USDT sometimes trade below $1 on exchanges?"],
  ["qa","/qa/crypto-stable-usde-delta-neutral-funding-negative","Why does Ethena's USDe depeg when funding rates turn negative?"],
  ["qa","/qa/crypto-stable-usde-mint-redeem-arbitrage-peg","How does Ethena keep USDe near $1 through mint and redeem arbitrage?"],
  ["qa","/qa/crypto-stable-pyusd-paxos-backing-chains","What backs PayPal's PYUSD, and which chains does it run on?"],
  ["qa","/qa/crypto-stable-pyusd-solana-token-2022","Why is PYUSD on Solana a Token-2022 token, and what difference does that make?"],
  ["qa","/qa/crypto-stable-fdusd-first-digital-backing","What backs FDUSD, and why does it trade at a discount sometimes?"],
  ["qa","/qa/crypto-stable-usdc-vs-usdt-which-safer","USDC vs USDT: what are the real differences between the two biggest stablecoins?"],
  ["qa","/qa/crypto-stable-dai-peg-stability-module-psm","How does DAI keep its $1 peg with the Peg Stability Module?"],
  ["qa","/qa/crypto-stable-dai-collateral-liquidation-risk","Can DAI lose its peg if MakerDAO vaults are liquidated?"],
  ["qa","/qa/crypto-stable-algorithmic-ust-collapse","Why did UST and LUNA collapse, and are algorithmic stablecoins safe?"],
  ["qa","/qa/crypto-stable-stablecoin-types-fiat-crypto-algo","What are the three types of stablecoins and how do their pegs work?"],
  ["qa","/qa/crypto-stable-peg-arbitrage-how-it-works","How does arbitrage bring a depegged stablecoin back to $1?"],
  ["qa","/qa/crypto-stable-attestation-vs-audit-reserves","What is the difference between a stablecoin attestation and a full audit?"],
  ["qa","/qa/crypto-stable-usdt-treasury-reserves-composition","What is USDT backed by, and how do Tether's reserves work?"],
  ["qa","/qa/crypto-stable-usdc-reserves-blackrock-fund","How are USDC's reserves invested, and who holds them?"],
  ["qa","/qa/crypto-stable-usdc-circle-freeze-blacklist","Can Circle freeze or blacklist USDC in my wallet?"],
  ["qa","/qa/crypto-stable-usdt-tether-freeze-trc20","Can Tether freeze USDT in a personal wallet, and how would I know?"],
  ["qa","/qa/crypto-stable-usdt-trc20-vs-erc20-difference","What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?"],
  ["qa","/qa/crypto-stable-decimals-6-vs-18-why","Why do USDC and USDT use 6 decimals while DAI uses 18?"],
  ["qa","/qa/crypto-stable-eip-3009-transfer-with-authorization","How does USDC's transferWithAuthorization (EIP-3009) move tokens without the sender paying gas?"],
  ["qa","/qa/crypto-stable-usdc-eip-2612-permit-support","Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?"],
  ["qa","/qa/crypto-stable-usdt-permit-missing-why","Why can't I use permit() with USDT on Ethereum?"],
  ["qa","/qa/crypto-stable-usdt0-omnichain-oft-explained","What is USDT0, and how is it different from bridged USDT?"],
  ["qa","/qa/crypto-stable-usds-savings-rate-dai-difference","What is the difference between USDS and DAI, and where does the savings rate come from?"],
  ["qa","/qa/crypto-stable-gho-aave-stablecoin-mint","How does Aave's GHO stablecoin work and what backs it?"],
  ["qa","/qa/crypto-stable-crvusd-llamma-soft-liquidation","How does crvUSD's LLAMMA soft liquidation keep its peg?"],
  ["qa","/qa/crypto-stable-busd-wind-down-convert","What happened to BUSD, and what should holders do with leftover BUSD?"],
  ["qa","/qa/crypto-stable-oracle-hardcoded-1-dollar-risk","Why can a stablecoin depeg cause liquidations and bad debt in DeFi protocols?"],
  ["qa","/qa/crypto-stable-issuer-bankruptcy-redemption-rights","What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?"],
  ["qa","/qa/crypto-soldev-token-accounts-by-delegate","What is getTokenAccountsByDelegate used for on Solana?"],
  ["qa","/qa/crypto-soldev-getsupply-noncirculating-accounts","What do total, circulating and nonCirculating in Solana getSupply mean?"],
  ["qa","/qa/crypto-soldev-getvoteaccounts-delinquent-current","How do I read current and delinquent validators from getVoteAccounts?"],
  ["qa","/qa/crypto-soldev-getclusternodes-sockets-fields","What do the gossip, tpu and rpc sockets in getClusterNodes mean?"],
  ["qa","/qa/crypto-soldev-getepochschedule-warmup-slots","How do Solana epoch warmup slots work in getEpochSchedule?"],
  ["qa","/qa/crypto-soldev-getinflationrate-initial-annual","How do I read Solana's current inflation rate from RPC?"],
  ["qa","/qa/crypto-soldev-getinflationreward-epoch-staker","How do I check a stake account's reward for an epoch?"],
  ["qa","/qa/crypto-soldev-getblockproduction-leader-slots","What does Solana getBlockProduction return for a validator?"],
  ["qa","/qa/crypto-soldev-getblocks-skipped-slot-gaps","Why does getBlocks skip numbers in its slot list?"],
  ["qa","/qa/crypto-soldev-getblock-maxsupportedtransactionversion","Why does getBlock fail with unsupported transaction version?"],
  ["qa","/qa/crypto-soldev-getblock-rewards-priority-fees","How do I read a block's fee and staking rewards from getBlock?"],
  ["qa","/qa/crypto-soldev-getblockcommitment-confirmation-counts","What does getBlockCommitment return for a recent slot?"],
  ["qa","/qa/crypto-soldev-getsignaturestatuses-history-null","Why does getSignatureStatuses return null for an old transaction?"],
  ["qa","/qa/crypto-soldev-getfeeformessage-fee-calc","How do I calculate a transaction fee from a compiled message?"],
  ["qa","/qa/crypto-soldev-isblockhashvalid-before-send","How do I check whether a blockhash is still valid before sending?"],
  ["qa","/qa/crypto-soldev-getgenesishash-cluster-check","Why check getGenesisHash when connecting to an RPC endpoint?"],
  ["qa","/qa/crypto-soldev-gethealth-getversion-node-check","What does a healthy Solana RPC answer to getHealth and getVersion?"],
  ["qa","/qa/crypto-soldev-getfirstavailableblock-min-ledger","What are getFirstAvailableBlock and minimumLedgerSlot for?"],
  ["qa","/qa/crypto-soldev-getslotleaders-upcoming-leaders","How do I get the upcoming block producers with getSlotLeaders?"],
  ["qa","/qa/crypto-soldev-gettransactioncount-block-count","What does getTransactionCount count on Solana?"],
  ["qa","/qa/crypto-soldev-getparsedtransaction-token-balances","Why do parsed token balances differ from raw getTransaction amounts?"],
  ["qa","/qa/crypto-soldev-mincontextslot-stale-reads","What does minContextSlot do in a Solana RPC request?"],
  ["qa","/qa/crypto-soldev-unitsconsumed-compute-used","How do I read unitsConsumed to see compute units used?"],
  ["qa","/qa/crypto-soldev-getrecentblockhash-deprecated","Why is getRecentBlockhash deprecated in @solana/web3.js?"],
  ["qa","/qa/crypto-soldev-public-rpc-rate-limit-403","Why does api.mainnet-beta.solana.com rate-limit or block requests?"],
  ["qa","/qa/crypto-soldev-logssubscribe-mentions-wallet","How do I watch a wallet's swaps with logsSubscribe and mentions?"],
  ["qa","/qa/crypto-soldev-accountsubscribe-token-balance","Why does accountSubscribe fire on every token balance change?"],
  ["qa","/qa/crypto-soldev-signaturesubscribe-never-fires","Why does signatureSubscribe never fire for a dropped transaction?"],
  ["qa","/qa/crypto-soldev-slotsubscribe-vs-rootsubscribe","What is the difference between slotSubscribe and rootSubscribe?"],
  ["qa","/qa/crypto-soldev-enable-blocksubscribe-disabled","Why is blockSubscribe rejected or disabled on my RPC?"],
  ["qa","/qa/crypto-soldev-websocket-ping-keepalive-idle","Why does my Solana WebSocket connection drop when idle?"],
  ["qa","/qa/crypto-soldev-web3js-v2-solana-kit-rpc","What replaced Connection in @solana/kit (web3.js v2)?"],
  ["qa","/qa/crypto-soldev-legacy-vs-versioned-transaction","Should I send a legacy Transaction or a VersionedTransaction?"],
  ["qa","/qa/crypto-soldev-setcomputeunitprice-units","Is setComputeUnitPrice in lamports or microLamports?"],
  ["qa","/qa/crypto-soldev-default-compute-unit-limit","How many compute units does a Solana instruction get by default?"],
  ["qa","/qa/crypto-soldev-max-writable-accounts-lock","What causes 'Too many account locks' (TooManyAccountLocks) on Solana?"],
  ["qa","/qa/crypto-soldev-transaction-size-check-1232","How do I measure a Solana transaction's serialized size?"],
  ["qa","/qa/crypto-soldev-fee-payer-first-signer","Which signer pays the fee on a Solana transaction?"],
  ["qa","/qa/crypto-soldev-multi-signer-partial-sign","How do I collect several signatures for one transaction?"],
  ["qa","/qa/crypto-soldev-create-address-lookup-table","How do I create and extend an address lookup table?"],
  ["qa","/qa/crypto-soldev-alt-deactivate-cooldown","How long after deactivation is a lookup table unusable?"],
  ["qa","/qa/crypto-soldev-versioned-tx-max-accounts","How many accounts can a v0 transaction load with lookup tables?"],
  ["qa","/qa/crypto-soldev-messagev0-lookup-keys-order","How are lookup table keys ordered in a v0 message?"],
  ["qa","/qa/crypto-soldev-transaction-too-large-lookup","Why is my transaction too large even after adding a lookup table?"],
  ["qa","/qa/crypto-soldev-createaccount-vs-transfer-system","What is the difference between SystemProgram createAccount and transfer?"],
  ["qa","/qa/crypto-soldev-createaccountwithseed-address","How does createAccountWithSeed derive the new address?"],
  ["qa","/qa/crypto-soldev-assign-allocate-system-account","How do I assign a Solana account to a program and allocate space?"],
  ["qa","/qa/crypto-soldev-system-close-account-rent","How do I close a system account and get its rent back?"],
  ["qa","/qa/crypto-soldev-sendtransactionerror-sanitize-failure","Why does sendTransaction fail with 'Transaction failed to sanitize'?"],
  ["qa","/qa/crypto-soldev-versioned-transaction-base64-send","How do I serialize a VersionedTransaction to base64 for sendTransaction?"],
  ["qa","/qa/crypto-soldev-findprogramaddress-canonical-bump","Why does findProgramAddress pick a bump your code did not expect?"],
  ["qa","/qa/crypto-soldev-pda-canonical-bump-signing","Why must a PDA be signed with its canonical bump seed?"],
  ["qa","/qa/crypto-soldev-pda-seed-length-limit","How long can each seed be, and how many seeds can a PDA have?"],
  ["qa","/qa/crypto-soldev-invoke-signed-signer-seeds","How do I sign a CPI call on behalf of a PDA?"],
  ["qa","/qa/crypto-soldev-anchor-init-rent-lamports-error","Why does Anchor init fail with insufficient lamports for rent?"],
  ["qa","/qa/crypto-soldev-anchor-init-if-needed-reinit-attack","Is init_if_needed safe against reinitialization?"],
  ["qa","/qa/crypto-soldev-anchor-realloc-zero-init","How do I grow an Anchor account safely with realloc?"],
  ["qa","/qa/crypto-soldev-anchor-close-lamports-target","Where do the lamports go when an Anchor account closes?"],
  ["qa","/qa/crypto-soldev-anchor-events-logs-emit-cpi","Why do my Anchor events not show up in transaction logs?"],
  ["qa","/qa/crypto-soldev-anchor-idl-030-client-format","Why does my Anchor IDL fail to load after an upgrade?"],
  ["qa","/qa/crypto-soldev-close-program-recover-rent","How do I close a deployed Solana program and recover its rent?"],
  ["qa","/qa/crypto-soldev-extend-program-account-limit","How do I deploy a Solana program bigger than one account limit?"],
  ["qa","/qa/crypto-soldev-test-validator-clone-mainnet","How do I clone a mainnet account into solana-test-validator?"],
  ["qa","/qa/crypto-soldev-litesvm-unit-test-program","How do I test a Solana program with LiteSVM instead of a validator?"],
  ["qa","/qa/crypto-soldev-anchor-test-validator-port-busy","Why does anchor test fail saying the validator port is in use?"],
  ["qa","/qa/crypto-soldev-sysvar-clock-slot-timestamp","How do I read the slot and timestamp inside a Solana program?"],
  ["qa","/qa/crypto-soldev-sysvar-rent-exempt-program","How do I calculate rent-exempt lamports inside a program?"],
  ["qa","/qa/crypto-soldev-access-violation-program-failure","What causes 'Program failed to complete: Access violation'?"],
  ["qa","/qa/crypto-soldev-elf-header-invalid-deploy","Why does deployment fail with 'ELF error: Invalid ELF header'?"],
  ["qa","/qa/crypto-soldev-cargo-build-sbf-vs-bpf","Why does Solana now use cargo build-sbf instead of build-bpf?"],
  ["qa","/qa/crypto-soldev-anchor-version-solana-cli-mismatch","How do I match Anchor and Solana CLI versions?"],
  ["qa","/qa/crypto-soldev-stack-offset-4096-exceeded","Why does build-sbf fail with 'stack offset of 4096 exceeded'?"],
  ["qa","/qa/crypto-soldev-borsh-io-error-deserialization","What does BorshIoError mean in a Solana program?"],
  ["qa","/qa/crypto-soldev-token-account-owner-token-program","Why is a token account's owner the Token Program, not my wallet?"],
  ["qa","/qa/crypto-soldev-jsonparsed-token-2022-fail","Why does jsonParsed fail on a Token-2022 account?"],
  ["qa","/qa/crypto-soldev-account-data-slice-large-account","How do I fetch only part of a large Solana account's data?"],
  ["qa","/qa/crypto-soldev-program-signatures-getsignatures","How do I list recent transactions that touched a program address?"],
  ["qa","/qa/crypto-soldev-helius-enhanced-transactions-api","How do I get readable Solana transaction history from Helius?"],
  ["qa","/qa/crypto-soldev-helius-webhook-setup-auth","How do I set up a Helius webhook for incoming transfers?"],
  ["qa","/qa/crypto-soldev-helius-das-getassetsbygroup-collection","How do I list a Solana collection's NFTs with Helius DAS?"],
  ["qa","/qa/crypto-soldev-solscan-inner-instructions-read","How do I read inner instructions for a transaction on Solscan?"],
  ["qa","/qa/crypto-soldev-rpc-provider-das-websocket-compare","Which Solana RPC providers support DAS and WebSockets?"],
  ["qa","/qa/crypto-soldev-different-commitment-per-method","Why do Solana RPC methods accept different commitment levels?"],
  ["qa","/qa/crypto-soldev-gettokenaccountbalance-vs-account","Why is getTokenAccountBalance simpler than parsing account data?"],
  ["qa","/qa/crypto-soldev-token-2022-extensions-jsonparsed","How do I read Token-2022 extensions from jsonParsed RPC data?"],
  ["qa","/qa/crypto-soldev-metaplex-core-asset-fetch-api","How do I fetch a Metaplex Core asset's data with the SDK?"],
  ["qa","/qa/crypto-soldev-gettransaction-meta-err-failed","Where do I see why a landed Solana transaction failed in getTransaction?"],
  ["qa","/qa/crypto-soldev-getaccountinfo-before-create","How do I check whether a Solana account already exists?"],
  ["qa","/qa/crypto-soldev-slotsubscribe-no-commitment-finalized","How do I subscribe to only rooted or finalized slot updates?"],
  ["qa","/qa/crypto-soldev-solana-transaction-decode-call","How do I decode a raw Solana transaction from a wallet?"],
  ["qa","/qa/crypto-soldev-solana-block-height-expired-retry","What should my code do when the block height has expired?"],
  ["qa","/qa/crypto-soldev-solana-fee-too-low-retry-strategy","How do I retry a Solana transaction without double-spending?"],
  ["qa","/qa/crypto-soldev-solana-transaction-status-poll-pattern","What is the correct polling pattern after sendTransaction?"],
  ["qa","/qa/crypto-soldev-solana-batch-parallel-transactions","How do I send many Solana transactions in parallel safely?"],
  ["qa","/qa/crypto-soldev-solana-anchor-idl-typescript-client","How do I generate an Anchor TypeScript client from an IDL?"],
  ["qa","/qa/crypto-soldev-solana-anchor-idl-fetch-onchain","How do I fetch an Anchor program's IDL from the chain?"],
  ["qa","/qa/crypto-soldev-solana-node-docker-version-sync","Which Agave validator version matches the mainnet feature set?"],
  ["qa","/qa/crypto-soldev-solana-fee-payer-rent-exempt","Why must a fresh fee payer hold rent-exempt lamports?"],
  ["qa","/qa/crypto-soldev-solana-system-program-err-custom","What do SystemProgram custom errors 0 to 8 mean?"],
  ["qa","/qa/crypto-soldev-getaccountinfo-data-tuple","Why does getAccountInfo return account data as a two-element array?"],
  ["qa","/qa/crypto-soldefi-t22-create-transfer-fee-cli","How do I create a Token-2022 mint with a transfer fee using spl-token?"],
  ["qa","/qa/crypto-soldefi-t22-transfer-fee-formula-rounding","How is the Token-2022 transfer fee calculated and rounded?"],
  ["qa","/qa/crypto-soldefi-t22-update-transfer-fee-authority","How do I change the transfer fee on an existing Token-2022 mint?"],
  ["qa","/qa/crypto-soldefi-t22-interest-rate-cli-basis-points","How do I set the interest-bearing rate on a Token-2022 mint?"],
  ["qa","/qa/crypto-soldefi-t22-scaled-ui-amount-multiplier","What is Token-2022 scaled UI amount, and how do I set the multiplier?"],
  ["qa","/qa/crypto-soldefi-t22-scaling-ui-vs-interest","Can scaled UI amount and interest-bearing be combined on one mint?"],
  ["qa","/qa/crypto-soldefi-t22-token-group-create","How do I create a Token-2022 token group and add members?"],
  ["qa","/qa/crypto-soldefi-t22-pausable-extension","How does the Token-2022 pausable extension work, and who can pause?"],
  ["qa","/qa/crypto-soldefi-t22-permissioned-burn","What is Token-2022 permissioned burn, and how does burning need approval?"],
  ["qa","/qa/crypto-soldefi-t22-cpi-guard","What is the Token-2022 CPI Guard extension and why does it block programs?"],
  ["qa","/qa/crypto-soldefi-t22-metadata-embedded-mint","How do I embed token metadata directly in a Token-2022 mint?"],
  ["qa","/qa/crypto-soldefi-t22-default-account-state-update","Can I change the default account state of a Token-2022 mint later?"],
  ["qa","/qa/crypto-soldefi-t22-transfer-hook-extra-account-meta","What is a transfer hook ExtraAccountMetaList PDA?"],
  ["qa","/qa/crypto-soldefi-t22-transfer-hook-account-validation","Why does my transfer hook get called twice or fail validation?"],
  ["qa","/qa/crypto-soldefi-t22-confidential-transfer-enable-steps","How do I enable confidential transfers on a Token-2022 account?"],
  ["qa","/qa/crypto-soldefi-t22-confidential-transfer-fee","What is Token-2022 confidential transfer fee, and why is it required?"],
  ["qa","/qa/crypto-soldefi-t22-confidential-mint-burn","What is Token-2022 confidential mint and burn?"],
  ["qa","/qa/crypto-soldefi-t22-required-memo-format","What memo does the Token-2022 required-memo extension accept?"],
  ["qa","/qa/crypto-soldefi-t22-rent-larger-account","Why is a Token-2022 token account's rent higher than a 165-byte SPL account?"],
  ["qa","/qa/crypto-soldefi-t22-invalid-extension-combination","Why does Token-2022 mint creation fail with InvalidExtensionCombination?"],
  ["qa","/qa/crypto-soldefi-t22-js-spl-token-create-mint","How do I create a Token-2022 mint in JavaScript with @solana/spl-token?"],
  ["qa","/qa/crypto-soldefi-t22-get-extension-types-cli","How do I list the extensions on a Token-2022 mint with spl-token display?"],
  ["qa","/qa/crypto-soldefi-t22-reallocate-account-extension","How do I add an account extension with the Reallocate instruction?"],
  ["qa","/qa/crypto-soldefi-t22-mint-with-close-authority-close","How do I close a Token-2022 mint and reclaim its rent?"],
  ["qa","/qa/crypto-soldefi-t22-authority-transfer-multisig","How do I move a Token-2022 mint authority to a multisig?"],
  ["qa","/qa/crypto-soldefi-t22-non-transferable-create-cli","How do I create a non-transferable Token-2022 token (soulbound)?"],
  ["qa","/qa/crypto-soldefi-t22-permanent-delegate-remove","Can a permanent delegate be removed from a Token-2022 mint?"],
  ["qa","/qa/crypto-soldefi-t22-immutable-owner-set","What sets immutable owner on a Token-2022 token account, and why?"],
  ["qa","/qa/crypto-soldefi-t22-one-extensions-compatibility","Which Token-2022 extensions can be combined on one mint?"],
  ["qa","/qa/crypto-soldefi-t22-wallet-unsupported-extension","Why does my wallet or DEX refuse a Token-2022 token with extensions?"],
  ["qa","/qa/crypto-soldefi-spl-cli-create-account-owner","How do I create an SPL token account for a different owner with spl-token?"],
  ["qa","/qa/crypto-soldefi-spl-cli-multisig-authority","How do I use the SPL Token off-chain multisig as a mint authority?"],
  ["qa","/qa/crypto-soldefi-spl-cli-create-multisig","How do I create a spl-token multisig with spl-token create-multisig?"],
  ["qa","/qa/crypto-soldefi-spl-fixed-supply-no-mint-authority","How do I create a fixed-supply SPL token with no mint authority?"],
  ["qa","/qa/crypto-soldefi-spl-token-account-rent-reclaim","Why does my SPL token account hold rent, and when can I close it?"],
  ["qa","/qa/crypto-soldefi-spl-mint-account-rent","Who pays rent for an SPL mint, and can it be recovered?"],
  ["qa","/qa/crypto-soldefi-spl-token-total-supply-get","How do I read an SPL token's total supply and decimals with getTokenSupply?"],
  ["qa","/qa/crypto-soldefi-spl-approve-revoke-delegate-cli","How do I approve and revoke an SPL token delegate from the CLI?"],
  ["qa","/qa/crypto-soldefi-spl-delegate-allowance-decrease","Why is my token delegate still able to move tokens after a revoke?"],
  ["qa","/qa/crypto-soldefi-spl-account-frozen-by-issuer","My SPL token account is frozen — who froze it and what can I do?"],
  ["qa","/qa/crypto-soldefi-spl-token-max-supply-u64","What is the maximum supply an SPL token mint can hold?"],
  ["qa","/qa/crypto-soldefi-spl-token-decimals-0-pricing","How do I price a 0-decimal or 9-decimal SPL token?"],
  ["qa","/qa/crypto-soldefi-spl-token-metadata-immutable","How do I make my SPL token metadata immutable?"],
  ["qa","/qa/crypto-soldefi-spl-token-metadata-program-account-rent","Who pays for a token's Metaplex metadata account?"],
  ["qa","/qa/crypto-soldefi-spl-token-legacy-verified-creator","What do creator and collection verification mean in Token Metadata?"],
  ["qa","/qa/crypto-soldefi-spl-token-update-name-after-listing","Can I change my SPL token name after it is listed on exchanges?"],
  ["qa","/qa/crypto-soldefi-spl-token-burn-from-delegate","Can a delegate burn tokens, and how?"],
  ["qa","/qa/crypto-soldefi-spl-token-close-mint","How do I close a mint with zero supply?"],
  ["qa","/qa/crypto-soldefi-spl-token-authority-type-set","What authority types can spl-token authorize change?"],
  ["qa","/qa/crypto-soldefi-spl-token-create-token-with-metadata-umi","How do I create an SPL token with metadata using Metaplex Umi?"],
  ["qa","/qa/crypto-soldefi-metaplex-coremachine-what","What is the Core Candy Machine, and how does it differ from Candy Machine v3?"],
  ["qa","/qa/crypto-soldefi-metaplex-candy-machine-guards","What are Candy Machine guards, and how do allow lists and mint limits work?"],
  ["qa","/qa/crypto-soldefi-metaplex-sugar-cli-deploy","How do I upload assets and deploy a Candy Machine with Sugar?"],
  ["qa","/qa/crypto-soldefi-metaplex-candy-machine-withdraw-rent","How do I withdraw rent after a Candy Machine mint ends?"],
  ["qa","/qa/crypto-soldefi-metaplex-core-plugins-list","How do Metaplex Core plugins work for royalties, attributes and delegates?"],
  ["qa","/qa/crypto-soldefi-metaplex-core-freeze-vs-permanent-freeze","What is the difference between a Core freeze delegate and permanent freeze delegate?"],
  ["qa","/qa/crypto-soldefi-metaplex-core-attributes-plugin","How do I attach an attributes plugin to a Metaplex Core asset?"],
  ["qa","/qa/crypto-soldefi-metaplex-core-collection-verify","How do I verify an NFT as a member of a Metaplex Core collection?"],
  ["qa","/qa/crypto-soldefi-metaplex-bubblegum-tree-depth-cost","How much SOL does a Bubblegum tree cost at each depth and canopy?"],
  ["qa","/qa/crypto-soldefi-metaplex-bubblegum-create-tree","How do I create a Bubblegum V2 compressed NFT tree?"],
  ["qa","/qa/crypto-soldefi-metaplex-bubblegum-mint-cnft","How do I mint a compressed NFT with Bubblegum V2?"],
  ["qa","/qa/crypto-soldefi-metaplex-bubblegum-proof-retrieve","How do I get a cNFT proof from DAS and transfer it?"],
  ["qa","/qa/crypto-soldefi-metaplex-bubblegum-tree-full","What happens when a compressed NFT tree is full?"],
  ["qa","/qa/crypto-soldefi-metaplex-token-metadata-create-vs-mpl-core","Should a new Solana NFT collection use Token Metadata or Metaplex Core?"],
  ["qa","/qa/crypto-soldefi-metaplex-core-collection-plugin","How do I add a collection-level royalty plugin in Metaplex Core?"],
  ["qa","/qa/crypto-soldefi-metaplex-umi-rpc-config","Why does Metaplex Umi fail with a missing RPC or signer?"],
  ["qa","/qa/crypto-soldefi-metaplex-core-burn-asset-rent","How do I burn a Metaplex Core NFT and reclaim its rent?"],
  ["qa","/qa/crypto-soldefi-metaplex-token-metadata-collection-size","How do I size a Token Metadata collection and what are verified items?"],
  ["qa","/qa/crypto-soldefi-metaplex-core-das-index","Why doesn't my Metaplex Core NFT show on an explorer or DAS API?"],
  ["qa","/qa/crypto-soldefi-metaplex-cnft-index-unsigned","What is the cNFT index and how is it computed from the asset proof?"],
  ["qa","/qa/crypto-soldefi-stake-account-merge-two","How do I merge two Solana stake accounts?"],
  ["qa","/qa/crypto-soldefi-stake-account-split","How do I split a Solana stake account?"],
  ["qa","/qa/crypto-soldefi-stake-account-reactivate","How do I reactivate a deactivated Solana stake account?"],
  ["qa","/qa/crypto-soldefi-stake-minimum-1-sol","What is the minimum delegation to stake SOL?"],
  ["qa","/qa/crypto-soldefi-stake-warmup-activation-rate","How does a stake account warm up over an epoch?"],
  ["qa","/qa/crypto-soldefi-stake-authorize-staker-withdrawer","How do I change the staker or withdrawer authority of a stake account?"],
  ["qa","/qa/crypto-soldefi-stake-lockup-set-change","How do I set or change a stake account lockup and custodian?"],
  ["qa","/qa/crypto-soldefi-stake-which-validator-delegated","How do I check which validator my stake account is delegated to?"],
  ["qa","/qa/crypto-soldefi-vote-account-rent-cost","What is a Solana vote account, and who pays to run one?"],
  ["qa","/qa/crypto-soldefi-vote-commission-change-epoch","When does a changed validator commission take effect?"],
  ["qa","/qa/crypto-soldefi-vote-credits-epoch-explained","What are vote credits and epoch credits on a Solana vote account?"],
  ["qa","/qa/crypto-soldefi-validator-delinquent-stake","What happens to my stake when a validator becomes delinquent?"],
  ["qa","/qa/crypto-soldefi-validator-zero-commission-trust","Should I choose a 0% commission validator?"],
  ["qa","/qa/crypto-soldefi-stake-account-address-find","How do I find my stake accounts for a wallet?"],
  ["qa","/qa/crypto-soldefi-stake-delegation-vs-delegated","Why does my stake account show activating vs active?"],
  ["qa","/qa/crypto-soldefi-stake-account-epoch-rewards-claim","Do I need to claim staking rewards on Solana?"],
  ["qa","/qa/crypto-soldefi-vote-account-withdraw-authority","Who controls a validator's vote account and rewards?"],
  ["qa","/qa/crypto-soldefi-stake-program-lockup-custodian-role","What can a lockup custodian do on a Solana stake account?"],
  ["qa","/qa/crypto-soldefi-stake-account-split-while-active","Why does splitting an active stake account fail?"],
  ["qa","/qa/crypto-soldefi-validator-warmup-epoch-schedule","Why does the first epoch of a new validator earn less?"],
  ["qa","/qa/crypto-soldefi-kamino-lend-health-liquidation","How does Kamino Lend calculate liquidation threshold and health?"],
  ["qa","/qa/crypto-soldefi-kamino-ktoken-exchange-rate","What is a Kamino kToken, and why does its exchange rate rise?"],
  ["qa","/qa/crypto-soldefi-kamino-multiply-fees","What fees does Kamino Multiply charge on a leveraged position?"],
  ["qa","/qa/crypto-soldefi-kamino-flash-loan-fee","How do Solana flash loans work and what fee do they charge?"],
  ["qa","/qa/crypto-soldefi-marginfi-liquidation-mechanics","How does MarginFi liquidation work, and what triggers it?"],
  ["qa","/qa/crypto-soldefi-marginfi-account-rent-create","Why does MarginFi ask me to create an account, and how much SOL does it cost?"],
  ["qa","/qa/crypto-soldefi-pyth-pull-oracle-update","How do Pyth pull oracles post price updates on Solana?"],
  ["qa","/qa/crypto-soldefi-switchboard-on-demand-explained","What is Switchboard On-Demand, and how does it differ from Pyth?"],
  ["qa","/qa/crypto-soldefi-sanctum-create-lst","How do I create a new liquid staking token with Sanctum?"],
  ["qa","/qa/crypto-soldefi-jito-restaking-slashing-cooldown","How does slashing and the cooldown work in Jito Restaking?"],
  ["qa","/qa/crypto-evmdev-wallet-4001-user-rejected-handle","How do I handle MetaMask error code 4001 (user rejected the request)?"],
  ["qa","/qa/crypto-evmdev-wallet-4100-unauthorized-request","What does wallet provider error 4100 (unauthorized) mean?"],
  ["qa","/qa/crypto-evmdev-wallet-4200-unsupported-method","Why does a wallet return error 4200 unsupported method?"],
  ["qa","/qa/crypto-evmdev-wallet-4900-disconnected-provider","What does provider error 4900 disconnected mean?"],
  ["qa","/qa/crypto-evmdev-wallet-4901-chain-disconnected","What does provider error 4901 chain disconnected mean?"],
  ["qa","/qa/crypto-evmdev-wallet-4902-unrecognized-chain-add","What does error 4902 unrecognized chain mean, and how do I add the chain?"],
  ["qa","/qa/crypto-evmdev-wallet-32603-internal-json-rpc","Why does MetaMask show Internal JSON-RPC error -32603?"],
  ["qa","/qa/crypto-evmdev-wallet-32700-parse-error","Why does a JSON-RPC request fail with -32700 parse error?"],
  ["qa","/qa/crypto-evmdev-wallet-32000-invalid-input-gas","What does RPC error -32000 invalid input or gas error mean?"],
  ["qa","/qa/crypto-evmdev-wallet-32005-limit-exceeded","What does RPC error -32005 limit exceeded mean?"],
  ["qa","/qa/crypto-evmdev-wallet-provider-not-found-window-ethereum","Why is window.ethereum undefined when my dApp loads?"],
  ["qa","/qa/crypto-evmdev-wallet-accounts-empty-connect-required","Why does eth_accounts return an empty array before eth_requestAccounts?"],
  ["qa","/qa/crypto-evmdev-wallet-chainchanged-event-handle","How do I handle chainChanged and accountsChanged events correctly?"],
  ["qa","/qa/crypto-evmdev-wallet-ledger-metamask-open-app-error","Why does MetaMask say the Ledger app is closed or the device is locked?"],
  ["qa","/qa/crypto-evmdev-wallet-already-processing-request","Why does MetaMask say a request is already pending?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-missing-revert-data","Why does ethers throw 'missing revert data' on a failed call?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-call-exception-reason","How do I read the revert reason from an ethers v6 CALL_EXCEPTION?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-unpredictable-gas-limit","Why does ethers throw UNPREDICTABLE_GAS_LIMIT?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-insufficient-funds-code","What does ethers INSUFFICIENT_FUNDS mean when sending a transaction?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-replacement-underpriced","Why does ethers say replacement transaction underpriced?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-nonce-expired-retry","How do I retry after ethers NONCE_EXPIRED?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-transaction-replaced","What does ethers TRANSACTION_REPLACED mean?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-timeout-vs-network-error","What is the difference between ethers TIMEOUT and NETWORK_ERROR?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-bad-data-hex-decode","Why does ethers throw BAD_DATA when decoding a contract response?"],
  ["qa","/qa/crypto-evmdev-ethers-v6-numeric-fault-overflow","Why does ethers throw NUMERIC_FAULT overflow?"],
  ["qa","/qa/crypto-evmdev-viem-insufficient-funds-gas-message","Why does viem throw 'insufficient funds for gas * price + value'?"],
  ["qa","/qa/crypto-evmdev-viem-chain-mismatch-wallet","How do I fix viem ChainMismatchError?"],
  ["qa","/qa/crypto-evmdev-viem-contract-function-reverted-decode","How do I decode a viem ContractFunctionExecutionError revert?"],
  ["qa","/qa/crypto-evmdev-viem-wait-for-transaction-replaced","Why does viem waitForTransactionReceipt time out or see a replacement?"],
  ["qa","/qa/crypto-evmdev-wagmi-connector-not-connected-error","Why does wagmi throw ConnectorNotConnectedError?"],
  ["qa","/qa/crypto-evmdev-wagmi-hydration-ssr-disconnected","Why does wagmi show disconnected during server-side rendering?"],
  ["qa","/qa/crypto-evmdev-hardhat-network-not-defined-config","Why does Hardhat say network hardhat is not defined?"],
  ["qa","/qa/crypto-evmdev-hardhat-nonce-already-used-local","Why does Hardhat throw nonce has already been used?"],
  ["qa","/qa/crypto-evmdev-hardhat-fork-block-not-found","Why does a Hardhat fork fail with block not found?"],
  ["qa","/qa/crypto-evmdev-foundry-fork-url-missing-error","Why does forge test fail with failed to get chain id or missing fork URL?"],
  ["qa","/qa/crypto-evmdev-foundry-cast-send-gas-estimate-fail","Why does cast send fail with gas required exceeds allowance?"],
  ["qa","/qa/crypto-evmdev-foundry-evm-error-revert-decode","How do I decode EvmError: Revert in a Foundry trace?"],
  ["qa","/qa/crypto-evmdev-etherscan-already-verified-constructor-args","Why does Etherscan say contract already verified or constructor args fail?"],
  ["qa","/qa/crypto-evmdev-uniswap-v2-insufficient-liquidity","What does 'UniswapV2: INSUFFICIENT_LIQUIDITY' mean?"],
  ["qa","/qa/crypto-evmdev-uniswap-v2-k-invariant-fee-token","Why does a swap revert with 'UniswapV2: K' for a fee-on-transfer token?"],
  ["qa","/qa/crypto-evmdev-transferhelper-transfer-from-failed","Why does a token swap fail with TransferHelper: TRANSFER_FROM_FAILED?"],
  ["qa","/qa/crypto-evmdev-uniswap-v2-locked-reentrancy","What does 'UniswapV2: LOCKED' mean?"],
  ["qa","/qa/crypto-evmdev-uniswap-v3-stf-safe-transfer-failed","What does Uniswap V3 'STF' or Safe Transfer Failed mean?"],
  ["qa","/qa/crypto-evmdev-uniswap-v3-spl-slippage-check","What does Uniswap V3 'SPL' mean on a swap?"],
  ["qa","/qa/crypto-evmdev-uniswap-universal-router-too-little-received","Why does a Uniswap Universal Router swap revert with 'Too little received'?"],
  ["qa","/qa/crypto-evmdev-uniswap-v3-as-lok-errors","What do Uniswap V3 'AS' and 'LOK' revert codes mean?"],
  ["qa","/qa/crypto-evmdev-uniswap-v3-tick-out-of-bounds","Why does a Uniswap V3 mint fail with 'tick out of bounds'?"],
  ["qa","/qa/crypto-evmdev-uniswap-v3-price-limit-exceeded","Why is my Uniswap V3 swap stopped by the price limit?"],
  ["qa","/qa/crypto-evmdev-uniswap-v4-currency-not-settled","What does CurrencyNotSettled mean in a Uniswap v4 swap?"],
  ["qa","/qa/crypto-evmdev-uniswap-v4-manager-locked","Why does Uniswap v4 revert with ManagerLocked?"],
  ["qa","/qa/crypto-evmdev-uniswap-v4-hook-call-failed","Why does a Uniswap v4 pool revert with HookCallFailed?"],
  ["qa","/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert","Why does Aave V3 revert with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD?"],
  ["qa","/qa/crypto-evmdev-aave-v3-collateral-cannot-cover-borrow","What does Aave V3 COLLATERAL_CANNOT_COVER_NEW_BORROW mean?"],
  ["qa","/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded","Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?"],
  ["qa","/qa/crypto-evmdev-aave-v3-reserve-inactive-frozen","What do Aave V3 RESERVE_INACTIVE and RESERVE_FROZEN mean?"],
  ["qa","/qa/crypto-evmdev-aave-v3-isolation-mode-borrow-error","Why can't I borrow an asset in Aave V3 isolation mode?"],
  ["qa","/qa/crypto-evmdev-aave-v3-flashloan-executor-return","What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?"],
  ["qa","/qa/crypto-evmdev-aave-v3-no-debt-selected-type","Why does Aave V3 say NO_DEBT_OF_SELECTED_TYPE when repaying?"],
  ["qa","/qa/crypto-evmdev-compound-v3-too-much-repay","Why does Compound v3 revert with TOO_MUCH_REPAY?"],
  ["qa","/qa/crypto-evmdev-compound-v3-insufficient-supply","What does Compound v3 INSUFFICIENT_SUPPLY mean?"],
  ["qa","/qa/crypto-evmdev-compound-v3-transfer-not-allowed-paused","Why does Compound v3 revert with TRANSFER_NOT_ALLOWED or PAUSED?"],
  ["qa","/qa/crypto-evmdev-compound-v3-not-touched-account","What does Compound v3 NOT_TOUCHED mean?"],
  ["qa","/qa/crypto-evmdev-reentrancy-guard-reentrant-call","What does 'ReentrancyGuard: reentrant call' mean?"],
  ["qa","/qa/crypto-evmdev-ownable-caller-not-owner","Why does my contract revert with 'Ownable: caller is not the owner'?"],
  ["qa","/qa/crypto-evmdev-accesscontrol-missing-role","How do I fix 'AccessControl: account is missing role'?"],
  ["qa","/qa/crypto-evmdev-erc20-transfer-amount-exceeds-balance","Why does an ERC-20 transfer revert with 'transfer amount exceeds balance'?"],
  ["qa","/qa/crypto-evmdev-erc721-invalid-token-id","What does 'ERC721: invalid token ID' mean?"],
  ["qa","/qa/crypto-evmdev-erc1155-insufficient-balance-transfer","Why does an ERC-1155 transfer revert with insufficient balance?"],
  ["qa","/qa/crypto-evmdev-safeerc20-low-level-call-failed","What does SafeERC20: low-level call failed mean?"],
  ["qa","/qa/crypto-evmdev-ecdsa-invalid-signature-recover","Why does ECDSA.recover revert with 'invalid signature'?"],
  ["qa","/qa/crypto-evmdev-safecast-value-does-not-fit","What does SafeCast 'value doesn't fit' mean?"],
  ["qa","/qa/crypto-evmdev-math-muldiv-overflow","Why does OpenZeppelin Math.mulDiv revert with overflow?"],
  ["qa","/qa/crypto-evmdev-initializable-already-initialized","Why does my proxy contract revert with 'already initialized'?"],
  ["qa","/qa/crypto-evmdev-uups-unauthorized-call-context","What does UUPSUnauthorizedCallContext mean?"],
  ["qa","/qa/crypto-evmdev-transparent-proxy-admin-fallback","Why does TransparentUpgradeableProxy say the admin cannot fall back?"],
  ["qa","/qa/crypto-evmdev-merkle-proof-invalid-whitelist","Why does my Merkle proof fail with 'invalid proof'?"],
  ["qa","/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51","What do Solidity Panic codes 0x21, 0x22, 0x31, 0x41 and 0x51 mean?"],
  ["qa","/qa/crypto-evmdev-contract-code-size-24576-limit","Why does deployment fail with contract code size over 24576 bytes?"],
  ["qa","/qa/crypto-evmdev-stack-too-deep-via-ir-fix","How do I fix 'Stack too deep' in Solidity?"],
  ["qa","/qa/crypto-evmdev-data-location-must-be-memory-calldata","Why does Solidity say data location must be memory or calldata?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa10-sender-already-constructed","What does ERC-4337 error AA10 sender already constructed mean?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa13-aa14-initcode-failed","What do ERC-4337 errors AA13 and AA14 mean?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa22-expired-not-due","What does ERC-4337 AA22 expired or not due mean?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa23-reverted-or-oog","What does ERC-4337 AA23 reverted (or OOG) mean?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa24-signature-error","How do I fix ERC-4337 AA24 signature error?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa25-invalid-account-nonce","What does ERC-4337 AA25 invalid account nonce mean?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa31-paymaster-deposit-low","Why does a paymaster fail with AA31 deposit too low?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa33-aa34-paymaster-reverted","What do ERC-4337 AA33 and AA34 mean?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa40-aa41-gas-limit","What do ERC-4337 AA40 and AA41 mean?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa51-prefund-below-actual","Why does ERC-4337 return AA51 prefund below actual gas cost?"],
  ["qa","/qa/crypto-evmdev-erc4337-aa94-aa95-gas-overflow","What do ERC-4337 AA94 and AA95 mean?"],
  ["qa","/qa/crypto-evmdev-mev-boost-relay-role-validator","What does MEV-Boost do for an Ethereum validator?"],
  ["qa","/qa/crypto-evmdev-pbs-proposer-builder-separation","What is proposer-builder separation (PBS) on Ethereum?"],
  ["qa","/qa/crypto-evmdev-mev-boost-relay-trust-header","Why does a validator trust a relay's block header in MEV-Boost?"],
  ["qa","/qa/crypto-evmdev-mev-boost-builder-payment-proposer","How does a block builder pay the proposer in MEV-Boost?"],
  ["qa","/qa/crypto-evmdev-flashbots-protect-rpc-private-tx","How does the Flashbots Protect RPC hide a transaction from the mempool?"],
  ["qa","/qa/crypto-evmdev-mev-blocker-rpc-sandwich-protection","How does MEV Blocker protect against sandwich attacks?"],
  ["qa","/qa/crypto-evmdev-mev-share-order-flow-auction","What is MEV-Share and an order-flow auction?"],
  ["qa","/qa/crypto-evmdev-l2-mev-sequencer-ordering","Is there MEV on Ethereum L2s, and how does sequencer ordering create it?"],
  ["qa","/qa/crypto-evmdev-uniswap-v3-jit-liquidity-mev","What is JIT (just-in-time) liquidity on Uniswap V3?"],
  ["qa","/qa/crypto-exchops-binance-1013-filter-failure","What does Binance error -1013 INVALID_MESSAGE or a filter failure mean?"],
  ["qa","/qa/crypto-exchops-binance-1102-mandatory-param","Why does Binance return -1102 mandatory parameter missing or malformed?"],
  ["qa","/qa/crypto-exchops-binance-1121-invalid-symbol","Why does Binance return -1121 invalid symbol for a pair I can see?"],
  ["qa","/qa/crypto-exchops-binance-1015-too-many-orders","What triggers Binance -1015 TOO_MANY_ORDERS and how long is the block?"],
  ["qa","/qa/crypto-exchops-binance-1111-bad-precision","How do I fix Binance -1111 BAD_PRECISION on price or quantity?"],
  ["qa","/qa/crypto-exchops-binance-2013-no-such-order","Why does cancelling an order return Binance -2013 NO_SUCH_ORDER?"],
  ["qa","/qa/crypto-exchops-binance-2010-new-order-rejected","How do I read the real reason behind Binance -2010 NEW_ORDER_REJECTED?"],
  ["qa","/qa/crypto-exchops-binance-2021-cancel-replace-failed","What do Binance -2021 and -2022 cancel-replace errors mean?"],
  ["qa","/qa/crypto-exchops-binance-1103-unknown-param","Why does Binance reject a request with -1103 unknown parameter?"],
  ["qa","/qa/crypto-exchops-binance-1003-too-many-requests","Why does Binance return -1003 TOO_MANY_REQUESTS and how is weight counted?"],
  ["qa","/qa/crypto-exchops-binance-1130-invalid-parameter","What does Binance -1130 INVALID_PARAMETER mean?"],
  ["qa","/qa/crypto-exchops-binance-1018-param-overflow","Why does Binance return -1018 PARAM_OVERFLOW?"],
  ["qa","/qa/crypto-exchops-okx-50102-timestamp-expired","How do I fix OKX error 50102 timestamp request expired?"],
  ["qa","/qa/crypto-exchops-okx-50101-apikey-environment-mismatch","What does OKX 50101 API key does not match environment mean?"],
  ["qa","/qa/crypto-exchops-okx-50113-invalid-signature","Why does OKX return 50113 invalid signature?"],
  ["qa","/qa/crypto-exchops-okx-50110-ip-not-in-whitelist","Why does OKX return 50110 IP not in API key whitelist?"],
  ["qa","/qa/crypto-exchops-okx-50120-api-permission","What does OKX 50120 API key permission insufficient mean?"],
  ["qa","/qa/crypto-exchops-okx-51008-insufficient-balance","How do I fix OKX 51008 insufficient balance on an order?"],
  ["qa","/qa/crypto-exchops-okx-51020-min-order-size","What does OKX 51020 order amount below minimum mean?"],
  ["qa","/qa/crypto-exchops-okx-51400-cancel-failed-not-exist","Why does OKX cancel return 51400 order already filled or not found?"],
  ["qa","/qa/crypto-exchops-okx-51001-instrument-not-found","What does OKX 51001 instrument ID does not exist mean?"],
  ["qa","/qa/crypto-exchops-okx-51010-account-mode-unsupported","Why does OKX return 51010 account mode does not support this operation?"],
  ["qa","/qa/crypto-exchops-bybit-10001-request-param-error","How do I debug Bybit V5 retCode 10001 request parameter error?"],
  ["qa","/qa/crypto-exchops-bybit-10002-time-window","Why does Bybit return 10002 request time exceeds recvWindow?"],
  ["qa","/qa/crypto-exchops-bybit-10003-10004-apikey-sign","What do Bybit codes 10003 and 10004 mean for an API key or signature?"],
  ["qa","/qa/crypto-exchops-bybit-10006-10018-rate-limit","What is the difference between Bybit rate limit codes 10006 and 10018?"],
  ["qa","/qa/crypto-exchops-bybit-10005-10010-permission-ip","Why does Bybit return 10005 or 10010 despite a valid API key?"],
  ["qa","/qa/crypto-exchops-bybit-110001-order-not-exist","Why does Bybit say 110001 order does not exist?"],
  ["qa","/qa/crypto-exchops-bybit-110007-110012-insufficient-balance","What is the difference between Bybit 110007, 110012 and 170131?"],
  ["qa","/qa/crypto-exchops-bybit-110017-reduce-only-zero","Why does Bybit reject a reduce-only order with 110017?"],
  ["qa","/qa/crypto-exchops-bybit-110043-leverage-not-modified","Why does Bybit return 110043 when setting leverage?"],
  ["qa","/qa/crypto-exchops-bybit-110020-110025-110045-limits","What do Bybit 110020, 110025 and 110045 mean?"],
  ["qa","/qa/crypto-exchops-upbit-jwt-hs256-authorization","How do I build the Upbit JWT Authorization header correctly?"],
  ["qa","/qa/crypto-exchops-upbit-remaining-volume-partial-fill","What does remaining_volume mean on an Upbit order?"],
  ["qa","/qa/crypto-exchops-upbit-api-invalid-parameter","Why does Upbit API return an invalid_parameter error?"],
  ["qa","/qa/crypto-exchops-upbit-rate-limit-group","What are Upbit's API rate limits, and why am I getting 429?"],
  ["qa","/qa/crypto-exchops-bithumb-api-jwt-v2-migrate","How do I migrate to Bithumb's new API v2 authentication?"],
  ["qa","/qa/crypto-exchops-kraken-eapi-invalid-key-signature","Why does Kraken return EAPI:Invalid key or EAPI:Invalid signature?"],
  ["qa","/qa/crypto-exchops-kraken-eorder-insufficient-funds","What does Kraken EOrder:Insufficient funds mean?"],
  ["qa","/qa/crypto-exchops-kraken-equery-unknown-asset-pair","Why does Kraken return EQuery:Unknown asset pair?"],
  ["qa","/qa/crypto-exchops-moonpay-card-purchase-fee","What fees does MoonPay charge for a card crypto purchase?"],
  ["qa","/qa/crypto-exchops-moonpay-transaction-failed-refund","Why did my MoonPay purchase fail or get cancelled, and how do refunds work?"],
  ["qa","/qa/crypto-exchops-ramp-network-bank-vs-card-limit","How do Ramp Network's limits and KYC work for a first purchase?"],
  ["qa","/qa/crypto-exchops-transak-bank-transfer-less-fee","Why is Transak's bank transfer cheaper than a card purchase?"],
  ["qa","/qa/crypto-exchops-banxa-partner-onramp-kyc","Who is Banxa and why does a wallet send me to its checkout?"],
  ["qa","/qa/crypto-exchops-onramper-aggregator-quotes","How does an on-ramp aggregator like Onramper compare quotes?"],
  ["qa","/qa/crypto-exchops-coinbase-onramp-fiat-usdc-base","How does Coinbase Onramp move a user from fiat to USDC on Base?"],
  ["qa","/qa/crypto-exchops-bank-card-declined-buying-crypto","Why was my debit card declined when buying crypto?"],
  ["qa","/qa/crypto-exchops-sepa-transfer-crypto-exchange-time","How long does a SEPA transfer take to reach a crypto exchange?"],
  ["qa","/qa/crypto-exchops-ach-transfer-exchange-reversal","Why can an ACH transfer to a crypto exchange be reversed months later?"],
  ["qa","/qa/crypto-exchops-wise-revolut-exchange-reference-memo","What reference should I put on a Wise or Revolut transfer to an exchange?"],
  ["qa","/qa/crypto-exchops-crypto-card-settlement-purchase","How does a crypto debit card settle a purchase against my balance?"],
  ["qa","/qa/crypto-exchops-crypto-card-payment-declined-merchant","Why is my crypto card payment declined at some merchants?"],
  ["qa","/qa/crypto-exchops-redotpay-card-kyc-recharge","How does a RedotPay crypto card work, and why does it require KYC?"],
  ["qa","/qa/crypto-exchops-bybit-card-available-balance-funding","Why does my Bybit card show less available balance than my account?"],
  ["qa","/qa/crypto-exchops-nexo-card-credit-mode-collateral","How does the Nexo Card's credit mode borrow against crypto?"],
  ["qa","/qa/crypto-exchops-bitpay-invoice-paid-vs-confirmed","Why does a BitPay invoice say paid but still unconfirmed?"],
  ["qa","/qa/crypto-exchops-coinbase-commerce-webhook-confirm","How do I confirm a Coinbase Commerce payment from its webhook?"],
  ["qa","/qa/crypto-exchops-btcpay-server-lightning-node","How does BTCPay Server accept Bitcoin and Lightning without a custodian?"],
  ["qa","/qa/crypto-exchops-solana-pay-transfer-request-url","What is in a Solana Pay transfer request URL?"],
  ["qa","/qa/crypto-exchops-solana-pay-verification-replay","Why must I check a Solana Pay reference and amount before marking paid?"],
  ["qa","/qa/crypto-exchops-lightning-invoice-settled-vs-accepted","When is a Lightning invoice considered paid for a merchant?"],
  ["qa","/qa/crypto-exchops-stablecoin-merchant-invoice-refund","How does a merchant invoice in USDC and handle refunds?"],
  ["qa","/qa/crypto-exchops-crypto-payment-chargeback-reversal","Can a crypto payment be reversed by a chargeback?"],
  ["qa","/qa/crypto-mining-bitcoin-difficulty-adjustment-2016","How does Bitcoin's difficulty adjustment every 2016 blocks work?"],
  ["qa","/qa/crypto-mining-halving-subsidy-schedule-2028","When is the next Bitcoin halving and how does the block subsidy change?"],
  ["qa","/qa/crypto-mining-pool-pps-fpps-pplns-payout","What is the difference between PPS, FPPS and PPLNS mining pool payouts?"],
  ["qa","/qa/crypto-mining-hashprice-joules-per-th","What is hashprice, and why do miners track J/TH efficiency?"],
  ["qa","/qa/crypto-mining-solo-lottery-block-chance","How do solo mining lotteries work, and what is the chance of finding a block?"],
  ["qa","/qa/crypto-mining-asic-firmware-immersion-risks","Can I change my ASIC firmware, and what risks come with it?"],
  ["qa","/qa/crypto-mining-electricity-cost-kwh-calculation","How do I estimate mining electricity cost per day from wattage?"],
  ["qa","/qa/crypto-mining-antminer-noise-heat-ventilation","How much noise and heat does a home ASIC miner produce?"],
  ["qa","/qa/crypto-mining-stratum-v2-job-negotiation","What does Stratum V2 add over Stratum V1 for miners?"],
  ["qa","/qa/crypto-mining-pool-minimum-payout-threshold","Why is my mining pool payout below the threshold or not arriving?"],
  ["qa","/qa/crypto-mining-bitcoin-block-reward-fees","How much of a mined Bitcoin block comes from transaction fees?"],
  ["qa","/qa/crypto-mining-at-home-profitability-breakeven","How do I calculate whether a Bitcoin miner is profitable at home?"],
  ["qa","/qa/crypto-mining-miner-reject-rate-stale-share","Why does my miner show rejected or stale shares, and does it matter?"],
  ["qa","/qa/crypto-mining-usb-miner-hashrate-reality","Is a cheap plug-in USB miner worth running?"],
  ["qa","/qa/crypto-mining-pool-luck-payout-variance","Why does pool luck change payout variance for small miners?"],
  ["qa","/qa/crypto-nodeops-bitcoin-full-node-requirements","What hardware and bandwidth do I need for a Bitcoin full node?"],
  ["qa","/qa/crypto-nodeops-bitcoin-pruned-node-limits","Why can't I query old transactions on a pruned Bitcoin node?"],
  ["qa","/qa/crypto-nodeops-bitcoin-core-initial-block-download","Why does Bitcoin Core's initial block download take days?"],
  ["qa","/qa/crypto-nodeops-bitcoin-core-tor-onion-node","How does a Bitcoin node run over Tor and advertise an onion address?"],
  ["qa","/qa/crypto-nodeops-bitcoin-knots-vs-core-policy","What is Bitcoin Knots, and how does it differ from Bitcoin Core policy?"],
  ["qa","/qa/crypto-nodeops-ethereum-validator-client-pairing","Which consensus and execution clients do I pair for an Ethereum validator?"],
  ["qa","/qa/crypto-nodeops-ethereum-checkpoint-sync-fast","How does checkpoint sync speed up a new Ethereum node?"],
  ["qa","/qa/crypto-nodeops-ethereum-validator-uptime-missed","What uptime does an Ethereum validator need to stay profitable?"],
  ["qa","/qa/crypto-nodeops-ethereum-dvt-ssv-obol","What is distributed validator technology (DVT) with SSV or Obol?"],
  ["qa","/qa/crypto-nodeops-ethereum-archive-node-disk-size","How much disk space does an Ethereum archive node need?"],
  ["qa","/qa/crypto-nodeops-ethereum-rpc-node-vs-validator","Should I run a separate RPC node instead of exposing my validator?"],
  ["qa","/qa/crypto-nodeops-ethereum-client-diversity-slashing","Why does Ethereum client diversity matter for slashing risk?"],
  ["qa","/qa/crypto-nodeops-solana-validator-hardware-spec","What hardware does a Solana Agave validator require in 2026?"],
  ["qa","/qa/crypto-nodeops-solana-validator-identity-vote","How do I create a Solana validator identity and vote account?"],
  ["qa","/qa/crypto-nodeops-solana-agave-frankendancer-firedancer","Agave vs Frankendancer vs Firedancer: what is the difference?"],
  ["qa","/qa/crypto-nodeops-solana-jito-solana-client","What does the Jito-Solana validator client add?"],
  ["qa","/qa/crypto-nodeops-solana-rpc-node-bandwidth","How much bandwidth and storage does a Solana RPC node need?"],
  ["qa","/qa/crypto-nodeops-solana-validator-startup-snapshot","Why does a Solana validator start from a snapshot, and how do I pick one?"],
  ["qa","/qa/crypto-nodeops-solana-validator-downtime-rewards","How much rewards does a Solana validator lose while offline?"],
  ["qa","/qa/crypto-nodeops-validator-server-ssh-firewall","How do I harden a crypto validator server's SSH and firewall?"],
  ["qa","/qa/crypto-exchops-coinbase-advanced-trade-insufficient-fund","Why does Coinbase Advanced Trade reject an order with INSUFFICIENT_FUND?"],
  ["qa","/qa/crypto-tax-korea-2029-deferral-schedule","When does crypto tax actually start in Korea after the 2026 deferral?"],
  ["qa","/qa/crypto-tax-korea-250-deduction-calculation","How does Korea's 2.5 million won crypto deduction work?"],
  ["qa","/qa/crypto-tax-korea-20-percent-22-local","Is Korea's crypto tax rate 20% or 22%?"],
  ["qa","/qa/crypto-tax-korea-separate-other-income","How is crypto income classified in Korea (other income, separate taxation)?"],
  ["qa","/qa/crypto-tax-korea-total-average-cost-method","Which cost-basis method does Korea require for crypto?"],
  ["qa","/qa/crypto-tax-korea-pre-2029-holdings-valuation","How is acquisition cost set for crypto already held when Korea's tax starts?"],
  ["qa","/qa/crypto-tax-korea-unverifiable-cost-50-percent","What happens in Korea if my crypto acquisition cost cannot be proven?"],
  ["qa","/qa/crypto-tax-korea-loss-carryforward-proposal","Can crypto losses be carried forward in Korea?"],
  ["qa","/qa/crypto-tax-korea-filing-may-next-year","When and how do Korean residents file crypto tax?"],
  ["qa","/qa/crypto-tax-korea-nonresident-withholding","How is a non-resident's Korean crypto gain withheld?"],
  ["qa","/qa/crypto-tax-korea-exchange-trade-to-coin-swap","Is a coin-to-coin swap taxed in Korea?"],
  ["qa","/qa/crypto-tax-korea-exchange-reporting-during-deferral","Does Korea's exchange reporting identify my trades while tax is deferred?"],
  ["qa","/qa/crypto-tax-korea-upbit-statement-download","How do I download my Upbit tax statement and transaction file?"],
  ["qa","/qa/crypto-tax-korea-bithumb-statement-download","How do I download a Bithumb transaction statement?"],
  ["qa","/qa/crypto-tax-korea-staking-reward-tax","How are staking rewards treated under Korea's crypto tax plan?"],
  ["qa","/qa/crypto-tax-korea-airdrop-tax","Is an airdrop taxable in Korea?"],
  ["qa","/qa/crypto-tax-korea-mining-income-tax","Is mining income taxable in Korea?"],
  ["qa","/qa/crypto-tax-korea-defi-lending-tax","How would DeFi lending and LP income be taxed in Korea?"],
  ["qa","/qa/crypto-tax-korea-futures-derivatives-tax","How are crypto futures gains taxed in Korea?"],
  ["qa","/qa/crypto-tax-korea-overseas-exchange-reporting","Must I report overseas crypto exchange accounts to Korea?"],
  ["qa","/qa/crypto-tax-korea-hard-fork-coin-tax","Are hard fork coins taxed in Korea when received?"],
  ["qa","/qa/crypto-tax-korea-gift-to-family-tax","If I send crypto to family in Korea, is it a gift subject to gift tax?"],
  ["qa","/qa/crypto-tax-korea-inheritance-crypto-procedure","How is crypto inherited in Korea, and what does the family need?"],
  ["qa","/qa/crypto-tax-korea-corporate-crypto-tax","How are crypto holdings and gains taxed for Korean companies?"],
  ["qa","/qa/crypto-tax-korea-vat-on-exchange-fees","Is VAT charged on Korean exchange trading fees?"],
  ["qa","/qa/crypto-tax-us-1099-da-what-is-reported","What does Form 1099-DA report for 2025 and 2026 sales?"],
  ["qa","/qa/crypto-tax-us-1099-da-basis-gaps","Why is my 1099-DA basis blank or wrong, and what do I do?"],
  ["qa","/qa/crypto-tax-us-form-8949-schedule-d","Where do I report crypto sales on Form 8949 and Schedule D?"],
  ["qa","/qa/crypto-tax-us-wash-sale-rule-crypto","Does the wash-sale rule apply to crypto losses in the US?"],
  ["qa","/qa/crypto-tax-us-fbar-overseas-exchange","When must US taxpayers file FBAR for an overseas crypto exchange?"],
  ["qa","/qa/crypto-tax-us-form-8938-foreign-assets","Does Form 8938 include crypto held at foreign exchanges?"],
  ["qa","/qa/crypto-tax-us-staking-revenue-ruling-2023-14","When is staking income taxable in the US under Rev. Rul. 2023-14?"],
  ["qa","/qa/crypto-tax-us-airdrop-revenue-ruling-2019-24","How are airdrops taxed in the US under Rev. Rul. 2019-24?"],
  ["qa","/qa/crypto-tax-us-hard-fork-coin-tax","Is a hard fork coin taxable in the US when it is received?"],
  ["qa","/qa/crypto-tax-us-nft-collectible-28-percent","Why are NFTs taxed at 28% in the US?"],
  ["qa","/qa/crypto-tax-us-crypto-to-crypto-swap","Is swapping one crypto for another a taxable event in the US?"],
  ["qa","/qa/crypto-tax-us-wallet-transfer-not-taxable","Is moving crypto between my own wallets taxable in the US?"],
  ["qa","/qa/crypto-tax-us-mining-income-self-employment","How is mining income taxed in the US, including self-employment tax?"],
  ["qa","/qa/crypto-tax-us-defi-lending-interest-tax","Is DeFi lending interest taxable in the US?"],
  ["qa","/qa/crypto-tax-us-margin-futures-1256","How are crypto futures taxed under Section 1256 in the US?"],
  ["qa","/qa/crypto-tax-us-specific-id-cost-basis","Can I use specific identification for crypto cost basis in the US?"],
  ["qa","/qa/crypto-tax-us-charitable-donation-crypto","What tax deduction do I get for donating crypto in the US?"],
  ["qa","/qa/crypto-tax-us-gift-tax-form-709","Do I need Form 709 to gift crypto in the US?"],
  ["qa","/qa/crypto-tax-us-theft-loss-deduction","Can I deduct crypto lost to a scam or hack in the US?"],
  ["qa","/qa/crypto-tax-us-estimated-tax-penalty","Why do I owe an estimated tax penalty on crypto gains?"],
  ["qa","/qa/crypto-tax-us-crypto-ira-prohibited","Can I hold crypto in an IRA, and which transactions are prohibited?"],
  ["qa","/qa/crypto-tax-us-state-tax-new-york","Do US states tax crypto separately, like New York?"],
  ["qa","/qa/crypto-tax-uk-cgt-rate-allowance","What CGT rate and annual allowance apply to UK crypto gains?"],
  ["qa","/qa/crypto-tax-uk-bed-and-breakfast-30-days","How does the UK 30-day bed and breakfast rule affect crypto CGT?"],
  ["qa","/qa/crypto-tax-uk-pooling-cost-basis","How does HMRC's pooled cost basis work for crypto?"],
  ["qa","/qa/crypto-tax-japan-miscellaneous-income-rate","How is crypto taxed in Japan today, and why is it called miscellaneous income?"],
  ["qa","/qa/crypto-tax-germany-one-year-holding-exemption","Is crypto tax-free in Germany after one year?"],
  ["qa","/qa/crypto-tax-australia-cgt-discount","How does Australia tax crypto capital gains and the CGT discount?"],
  ["qa","/qa/crypto-tax-canada-50-percent-inclusion","How are crypto capital gains taxed in Canada?"],
  ["qa","/qa/crypto-tax-portugal-28-percent-holding","How does Portugal tax crypto gains after 2023?"],
  ["qa","/qa/crypto-tax-france-30-percent-pfu","How is crypto taxed in France under the PFU flat tax?"],
  ["qa","/qa/crypto-tax-eu-dac8-carf-2026","What is DAC8, and how does EU crypto reporting start in 2026?"],
  ["qa","/qa/crypto-tax-oecd-carf-korea-us-2027","What is the OECD CARF, and when does Korea exchange crypto data?"],
  ["qa","/qa/crypto-tax-singapore-no-capital-gains","Does Singapore tax crypto capital gains?"],
  ["qa","/qa/crypto-tax-uae-no-personal-income","Does the UAE tax personal crypto gains?"],
  ["qa","/qa/crypto-portfolio-koinly-vs-cointracker-choose","How do Koinly and CoinTracker differ for crypto tax reports?"],
  ["qa","/qa/crypto-portfolio-import-wallet-csv-tax-tool","How do I import a wallet's transactions into a tax tool with CSV?"],
  ["qa","/qa/crypto-portfolio-coinledger-import-exchange","How do I import exchange history into CoinLedger?"],
  ["qa","/qa/crypto-portfolio-awaken-tax-defi-import","How does Awaken Tax handle DeFi and NFT transactions?"],
  ["qa","/qa/crypto-portfolio-turbotax-1099-da-import","Can I import 1099-DA or exchange reports into TurboTax?"],
  ["qa","/qa/crypto-portfolio-internal-transfer-false-gains","Why does my tax tool show huge gains from transfers between my own wallets?"],
  ["qa","/qa/crypto-portfolio-wrapped-sol-tax","Is wrapping SOL into wSOL a taxable trade?"],
  ["qa","/qa/crypto-portfolio-bridge-transfer-cost-basis","How do I record a cross-chain bridge transfer for taxes?"],
  ["qa","/qa/crypto-portfolio-gas-fee-cost-basis","Are gas fees added to cost basis or deducted from proceeds?"],
  ["qa","/qa/crypto-portfolio-failed-transaction-gas","Can I deduct gas from a failed transaction?"],
  ["qa","/qa/crypto-portfolio-lp-deposit-not-sale","Is adding liquidity to a DeFi pool a taxable sale?"],
  ["qa","/qa/crypto-portfolio-lp-rewards-tax","How are LP trading fees taxed?"],
  ["qa","/qa/crypto-portfolio-lending-interest-tax","How is interest earned from crypto lending taxed?"],
  ["qa","/qa/crypto-portfolio-liquidation-tax-loss","Can I claim a loss on a crypto liquidation?"],
  ["qa","/qa/crypto-portfolio-airdrop-cost-basis","What cost basis do airdropped tokens have when I sell them?"],
  ["qa","/qa/crypto-portfolio-spam-token-airdrop-ignore","Are spam tokens airdropped to my wallet taxable income?"],
  ["qa","/qa/crypto-portfolio-scam-rug-loss-record","How do I record a rug pull or scam token loss for taxes?"],
  ["qa","/qa/crypto-portfolio-tracker-wrong-pnl","Why does my portfolio tracker show the wrong PnL?"],
  ["qa","/qa/crypto-portfolio-average-cost-vs-fifo","Average cost vs FIFO vs LIFO: which crypto cost basis method fits?"],
  ["qa","/qa/crypto-portfolio-exchange-history-csv-format","What columns should a crypto tax CSV contain?"],
  ["qa","/qa/crypto-portfolio-metamask-export-history","How do I export MetaMask transaction history?"],
  ["qa","/qa/crypto-portfolio-solana-export-csv","How do I export Solana wallet transactions for a tax report?"],
  ["qa","/qa/crypto-portfolio-ledger-live-export","How do I export Ledger Live account history?"],
  ["qa","/qa/crypto-portfolio-reconcile-exchange-balance","How do I reconcile a tax report with exchange balances?"],
  ["qa","/qa/crypto-portfolio-token-migration-tax","Is a token migration or swap like MATIC to POL taxable?"],
  ["qa","/qa/crypto-portfolio-rebase-token-tax","How are rebasing tokens like stETH taxed?"],
  ["qa","/qa/crypto-portfolio-staking-reward-cost-basis","What cost basis do staking rewards get when later sold?"],
  ["qa","/qa/crypto-portfolio-nft-mint-fee-basis","Are NFT mint fees part of the NFT cost basis?"],
  ["qa","/qa/crypto-portfolio-nft-sale-tax","How is the sale of an NFT taxed?"],
  ["qa","/qa/crypto-portfolio-dust-small-balance-report","Do I have to report tiny dust trades?"],
  ["qa","/qa/crypto-portfolio-p2p-trade-record","How do I document a P2P or OTC crypto trade for taxes?"],
  ["qa","/qa/crypto-portfolio-lost-wallet-funds","What happens tax-wise when crypto is lost in an inaccessible wallet?"],
  ["qa","/qa/crypto-portfolio-realized-vs-unrealized-pnl","Why does my portfolio show unrealized gains but no tax?"],
  ["qa","/qa/crypto-portfolio-year-end-snapshot","How do I take a year-end crypto holdings snapshot for taxes?"],
  ["qa","/qa/crypto-portfolio-record-retention-period","How long should I keep crypto tax records?"],
  ["qa","/qa/crypto-tax-us-nonresident-alien-crypto","How are nonresident aliens taxed on US crypto exchange gains?"],
  ["qa","/qa/crypto-tax-uk-staking-rewards-income","Are UK staking rewards taxed as income or capital gains?"],
  ["qa","/qa/crypto-tax-japan-2028-reform-20-percent","What changes for Japanese crypto tax in 2028?"],
  ["qa","/qa/crypto-portfolio-tax-tool-readonly-api-key","Is it safe to give a tax tool a read-only exchange API key?"],
  ["qa","/qa/crypto-tax-hongkong-no-capital-gains","Does Hong Kong tax crypto capital gains?"],
  ["qa","/qa/crypto-mica-casp-authorisation-scope","Which crypto services need a MiCA CASP authorisation in the EU?"],
  ["qa","/qa/crypto-mica-casp-application-documents","What documents does a MiCA CASP authorisation application require?"],
  ["qa","/qa/crypto-mica-casp-passporting-notification","How does a MiCA CASP passport into another EU member state?"],
  ["qa","/qa/crypto-mica-grandfathering-transitional-period","Can a crypto firm still operate under MiCA grandfathering after December 2025?"],
  ["qa","/qa/crypto-mica-white-paper-notification","When must a crypto-asset white paper be notified under MiCA?"],
  ["qa","/qa/crypto-mica-white-paper-content-requirements","What must a MiCA crypto-asset white paper contain?"],
  ["qa","/qa/crypto-mica-marketing-communications-rules","What marketing rules apply to crypto promotions under MiCA?"],
  ["qa","/qa/crypto-mica-stablecoin-emt-authorisation","Who can issue an e-money token (EMT) under MiCA?"],
  ["qa","/qa/crypto-mica-asset-referenced-token-art","What is an asset-referenced token (ART) under MiCA and when is authorisation needed?"],
  ["qa","/qa/crypto-mica-emt-reserve-requirements","What reserve assets must back an e-money token under MiCA?"],
  ["qa","/qa/crypto-mica-significant-emt-thresholds","When does a stablecoin become significant under MiCA?"],
  ["qa","/qa/crypto-mica-interest-on-stablecoins-ban","Does MiCA allow interest or rewards on e-money tokens?"],
  ["qa","/qa/crypto-mica-custody-segregation-assets","How must a MiCA CASP segregate client crypto assets from its own?"],
  ["qa","/qa/crypto-mica-casp-liability-custody-loss","Is a MiCA custody provider liable if client crypto assets are lost?"],
  ["qa","/qa/crypto-mica-complaints-handling-deadlines","How must a MiCA CASP handle client complaints and what are the deadlines?"],
  ["qa","/qa/crypto-mica-conflicts-of-interest-policy","What conflicts-of-interest rules bind a MiCA CASP?"],
  ["qa","/qa/crypto-mica-casp-capital-requirements","What minimum capital does a MiCA CASP need by service class?"],
  ["qa","/qa/crypto-mica-casp-own-funds-class-1","How do fixed overheads change a MiCA CASP's own funds requirement?"],
  ["qa","/qa/crypto-mica-casp-liability-insurance","Does a MiCA CASP need professional liability insurance?"],
  ["qa","/qa/crypto-mica-casp-trading-platform-rules","What operating rules apply to a MiCA crypto trading platform?"],
  ["qa","/qa/crypto-mica-casp-order-execution-best-execution","Does MiCA require best execution for crypto orders?"],
  ["qa","/qa/crypto-mica-casp-appropriateness-test","When must a MiCA CASP test a client's knowledge and risk tolerance?"],
  ["qa","/qa/crypto-mica-casp-client-agreement-terms","What must a MiCA CASP client agreement contain?"],
  ["qa","/qa/crypto-mica-casp-record-retention-five-years","How long must a MiCA CASP keep records?"],
  ["qa","/qa/crypto-mica-casp-outsourcing-requirements","What rules apply when a MiCA CASP outsources operations?"],
  ["qa","/qa/crypto-mica-casp-dora-ict-overlap","How do MiCA and DORA overlap for crypto service providers?"],
  ["qa","/qa/crypto-mica-reverse-solicitation-non-eu-firm","Can a non-EU crypto firm serve EU clients by reverse solicitation?"],
  ["qa","/qa/crypto-mica-third-country-equivalence","Is there a MiCA equivalence regime for non-EU crypto firms?"],
  ["qa","/qa/crypto-mica-nft-fungibility-exemption","Are NFTs exempt from MiCA?"],
  ["qa","/qa/crypto-mica-fractional-nft-classification","When do fractional NFTs become crypto-assets under MiCA?"],
  ["qa","/qa/crypto-mica-airdrop-free-distribution-rules","Do free token airdrops need a MiCA white paper?"],
  ["qa","/qa/crypto-mica-benchmark-administrator-rules","Does MiCA regulate crypto price benchmarks?"],
  ["qa","/qa/crypto-mica-trading-platform-own-account-segregation","Must a MiCA trading platform separate its own trading from client orders?"],
  ["qa","/qa/crypto-mica-market-abuse-prohibitions","Which market abuse rules apply to crypto trading under MiCA?"],
  ["qa","/qa/crypto-mica-inside-information-disclosure","When must a MiCA crypto issuer disclose inside information?"],
  ["qa","/qa/crypto-mica-market-manipulation-examples","What counts as market manipulation for crypto assets under MiCA?"],
  ["qa","/qa/crypto-mica-stablecoin-fallback-measures","What fallback measures must a MiCA stablecoin issuer have?"],
  ["qa","/qa/crypto-mica-stablecoin-redemption-right","Do MiCA EMT and ART holders have a right to redeem at par?"],
  ["qa","/qa/crypto-mica-casp-withdraw-authorisation-conditions","When can a regulator withdraw a MiCA CASP authorisation?"],
  ["qa","/qa/crypto-mica-supervisors-esma-eba-eiopa","Who supervises crypto firms under MiCA: ESMA, EBA or the national regulators?"],
  ["qa","/qa/crypto-mica-casp-authorisation-40-working-days","How long does a MiCA CASP authorisation review take?"],
  ["qa","/qa/crypto-mica-casp-cease-service-client-assets","What must a MiCA CASP do with client assets when it stops a service?"],
  ["qa","/qa/crypto-mica-casp-staking-client-assets","Can a MiCA CASP stake client crypto assets?"],
  ["qa","/qa/crypto-mica-casp-lending-client-assets","Can a MiCA CASP lend out client crypto assets?"],
  ["qa","/qa/crypto-mica-art-reserve-segregation","How are asset-referenced token reserves held and segregated?"],
  ["qa","/qa/crypto-mica-significant-art-eba-supervision","How does EBA supervision work for a significant asset-referenced token?"],
  ["qa","/qa/crypto-mica-casp-business-continuity-plan","What business continuity plan does a MiCA CASP need?"],
  ["qa","/qa/crypto-mica-casp-qualifying-holdings-assessment","How are qualifying shareholders assessed in a MiCA CASP authorisation?"],
  ["qa","/qa/crypto-mica-casp-agents-tied-agents","Can a MiCA CASP use agents or tied agents to sell its services?"],
  ["qa","/qa/crypto-mica-mifid-financial-instrument-boundary","When is a crypto-asset a MiCA token or a MiFID financial instrument?"],
  ["qa","/qa/crypto-reg-travel-rule-what-data-exchange","What information must accompany a crypto transfer under the Travel Rule?"],
  ["qa","/qa/crypto-reg-eu-transfer-of-funds-regulation-scope","Which crypto transfers are covered by the EU Transfer of Funds Regulation?"],
  ["qa","/qa/crypto-reg-self-hosted-wallet-transfer-verification","How do EU rules treat transfers to or from self-hosted wallets?"],
  ["qa","/qa/crypto-reg-fatf-recommendation-16-vasp","What does FATF Recommendation 16 require of crypto VASPs?"],
  ["qa","/qa/crypto-reg-fatf-recommendation-15-licensing","What does FATF Recommendation 15 require countries to license for crypto?"],
  ["qa","/qa/crypto-reg-ofac-sanctioned-address-screening","How should a crypto business screen for OFAC sanctions?"],
  ["qa","/qa/crypto-reg-tornado-cash-sanctions-status","What is the current US sanctions status of Tornado Cash?"],
  ["qa","/qa/crypto-reg-korea-vasp-fiu-registration","How does a Korean crypto exchange register with the FIU?"],
  ["qa","/qa/crypto-reg-korea-user-protection-act-2024","What does Korea's Virtual Asset User Protection Act require?"],
  ["qa","/qa/crypto-reg-korea-real-name-account-rule","Why must Korean exchange customers use a real-name bank account?"],
  ["qa","/qa/crypto-reg-korea-daxa-coin-review","What is DAXA's role in Korean crypto exchange listings?"],
  ["qa","/qa/crypto-reg-korea-coin-market-reporting-fiu","Does a Korean exchange report its coin markets to the FIU?"],
  ["qa","/qa/crypto-reg-korea-crypto-cross-border-reporting","Who must report cross-border crypto transfers in Korea?"],
  ["qa","/qa/crypto-reg-korea-exchange-insurance-reserve-fund","What insurance or reserve fund must a Korean exchange hold?"],
  ["qa","/qa/crypto-reg-us-sec-crypto-asset-securities-framework","How does the US SEC decide whether a token is a security?"],
  ["qa","/qa/crypto-reg-us-cftc-crypto-derivatives-jurisdiction","When does the CFTC regulate a crypto product instead of the SEC?"],
  ["qa","/qa/crypto-reg-us-genius-act-stablecoin-issuers","What does the US GENIUS Act require of payment stablecoin issuers?"],
  ["qa","/qa/crypto-reg-us-bitlicense-state-license","When does a US crypto business need state money transmitter licences?"],
  ["qa","/qa/crypto-reg-us-ny-bitlicense-capital-requirements","What does a New York BitLicense require of crypto firms?"],
  ["qa","/qa/crypto-reg-singapore-mas-psa-licence-scope","Which crypto services need a Singapore MAS licence?"],
  ["qa","/qa/crypto-reg-singapore-dtsp-regime","What is Singapore's DTSP regime and who must be licensed?"],
  ["qa","/qa/crypto-reg-hongkong-sfc-vatp-licence","Which platforms need a Hong Kong SFC VATP licence?"],
  ["qa","/qa/crypto-reg-hongkong-stablecoin-ordinance","What does Hong Kong's Stablecoins Ordinance require of issuers?"],
  ["qa","/qa/crypto-reg-uae-vara-virtual-asset-licence","What activities need a Dubai VARA licence?"],
  ["qa","/qa/crypto-reg-adgm-fsra-crypto-permission","How does Abu Dhabi's ADGM regulate crypto firms?"],
  ["qa","/qa/crypto-reg-uk-fca-cryptoasset-regime","How does the UK FCA regulate cryptoasset businesses?"],
  ["qa","/qa/crypto-reg-uk-financial-promotion-crypto-ads","What must UK crypto ads include to comply with FCA rules?"],
  ["qa","/qa/crypto-reg-japan-psa-crypto-exchange-licence","What licence does a Japanese crypto exchange need?"],
  ["qa","/qa/crypto-reg-japan-fiea-token-securities","When is a Japanese token treated as a security under FIEA?"],
  ["qa","/qa/crypto-reg-japan-travel-rule-self-hosted","How does Japan's Travel Rule handle transfers to self-hosted wallets?"],
  ["qa","/qa/crypto-reg-switzerland-finma-vasp-licence","When does a Swiss crypto business need FINMA authorisation?"],
  ["qa","/qa/crypto-reg-switzerland-dlt-act-licence","What does Switzerland's DLT Act change for crypto trading venues and custody?"],
  ["qa","/qa/crypto-reg-australia-asic-crypto-asset-rules","What licence does an Australian crypto exchange need?"],
  ["qa","/qa/crypto-reg-canada-fintrac-vasp-registration","What does FINTRAC require of a Canadian crypto firm?"],
  ["qa","/qa/crypto-reg-india-fiu-vasp-reporting","What does India require of crypto exchanges under FIU-IND?"],
  ["qa","/qa/crypto-reg-brazil-banxico-vasp-rules","How does Brazil regulate crypto exchanges and custodians?"],
  ["qa","/qa/crypto-reg-turkey-cmb-crypto-service-rules","What rules does Turkey's CMB apply to crypto service providers?"],
  ["qa","/qa/crypto-reg-nigeria-sec-crypto-listing-rules","What does Nigeria's SEC require of crypto platforms?"],
  ["qa","/qa/crypto-reg-south-africa-fsca-cryptoasset-provider","Who must apply as a South African FSCA crypto asset service provider?"],
  ["qa","/qa/crypto-reg-eu-aml-regulation-2027-crypto-casp","How does the EU AML Regulation change crypto firm duties from 2027?"],
  ["qa","/qa/crypto-reg-eu-aml-authority-crypto-supervision","What does the EU Anti-Money Laundering Authority do for crypto firms?"],
  ["qa","/qa/crypto-reg-us-bsa-msb-crypto-registration","When must a US crypto exchange register as a money services business with FinCEN?"],
  ["qa","/qa/crypto-reg-us-ofac-crypto-facilitation-liability","What liability does an exchange face for facilitating sanctioned crypto?"],
  ["qa","/qa/crypto-reg-us-qualified-custodian-crypto","What makes a crypto custodian 'qualified' under US rules?"],
  ["qa","/qa/crypto-reg-us-bank-crypto-custody-occ","Can US national banks hold crypto for clients?"],
  ["qa","/qa/crypto-reg-stablecoin-issuer-licensing-global","Which countries require a licence to issue a stablecoin?"],
  ["qa","/qa/crypto-reg-crypto-aml-risk-assessment-steps","How does a crypto business build an AML risk assessment?"],
  ["qa","/qa/crypto-reg-crypto-kyt-blockchain-analytics","What does KYT blockchain analytics check on crypto transfers?"],
  ["qa","/qa/crypto-reg-crypto-source-of-funds-request","Why does a crypto exchange ask for source of funds, and what proof works?"],
  ["qa","/qa/crypto-reg-pig-butchering-victim-vasp-freeze","What should a crypto exchange do when a customer looks like a scam victim?"],
  ["qa","/qa/crypto-forensic-funds-tracing-start","How do I start tracing stolen crypto funds on-chain?"],
  ["qa","/qa/crypto-forensic-wallet-funding-source-trace","How do I find who funded a wallet on Solana or Ethereum?"],
  ["qa","/qa/crypto-forensic-hop-analysis-exchange-deposit","How do investigators follow stolen funds through exchange deposits?"],
  ["qa","/qa/crypto-forensic-mixer-exposure-analysis","Can stolen crypto be traced after it passes through a mixer?"],
  ["qa","/qa/crypto-forensic-bridge-cross-chain-trace","How do I trace stolen funds that crossed a bridge?"],
  ["qa","/qa/crypto-forensic-address-clustering-common-input","What is address clustering and how does it work for crypto tracing?"],
  ["qa","/qa/crypto-forensic-chain-analytics-vendors","What can Chainalysis, TRM or Elliptic data actually show?"],
  ["qa","/qa/crypto-forensic-report-content-police","What should an on-chain tracing report for police include?"],
  ["qa","/qa/crypto-forensic-police-report-evidence-export","How do I export wallet and transaction evidence for a criminal report?"],
  ["qa","/qa/crypto-forensic-exchange-freeze-request-letter","How do I write an exchange freeze request for stolen funds?"],
  ["qa","/qa/crypto-forensic-circle-usdc-freeze-request","How can a theft victim ask Circle or Tether to freeze stolen stablecoins?"],
  ["qa","/qa/crypto-forensic-stablecoin-issuer-freeze-legal","Can a stablecoin issuer freeze stolen USDC without a court order?"],
  ["qa","/qa/crypto-forensic-law-enforcement-mutual-legal-assistance","How does a cross-border MLAT help recover stolen crypto?"],
  ["qa","/qa/crypto-forensic-civil-recovery-tracing-cost","What does a private crypto tracing investigation cost?"],
  ["qa","/qa/crypto-forensic-time-zone-timestamp-correlation","How do on-chain timestamps map to the time of a crypto theft?"],
  ["qa","/qa/crypto-forensic-etherscan-read-internal-transactions","Why are Ethereum transfers missing from the main transaction list?"],
  ["qa","/qa/crypto-forensic-solana-transaction-inner-instructions","How do I read Solana inner instructions during a theft investigation?"],
  ["qa","/qa/crypto-forensic-memo-and-transfer-instruction","How do I find a memo or transfer instruction in a Solana transaction?"],
  ["qa","/qa/crypto-forensic-crypto-drainer-approval-transaction","How do I find which token approval a crypto drainer used?"],
  ["qa","/qa/crypto-forensic-address-poisoning-match-lookalike","How do I identify an address-poisoning lookalike wallet?"],
  ["qa","/qa/crypto-forensic-dusting-attack-paper-trail","What is a dusting attack and how can I trace it?"],
  ["qa","/qa/crypto-forensic-tornado-cash-deposit-withdrawal-link","Can a Tornado Cash deposit be linked to a withdrawal?"],
  ["qa","/qa/crypto-forensic-p2p-bank-account-fraud-trace","How do I trace a P2P crypto scam to a bank account?"],
  ["qa","/qa/crypto-forensic-romance-scam-wallet-cluster","How do I spot a pig-butchering wallet cluster?"],
  ["qa","/qa/crypto-forensic-rugpull-liquidity-removal-trace","How do I trace a rug pull's liquidity removal?"],
  ["qa","/qa/crypto-forensic-honeypot-token-deployer-wallet","How do I find the deployer of a honeypot token?"],
  ["qa","/qa/crypto-forensic-private-key-compromise-fund-movement","After a private key compromise, how do I trace the first transfer out?"],
  ["qa","/qa/crypto-forensic-sim-swap-phone-theft-crypto-trace","How is a SIM-swap crypto theft traced through the exchange?"],
  ["qa","/qa/crypto-forensic-otc-cash-out-mule-wallet","How do investigators follow stolen funds to an OTC cash-out?"],
  ["qa","/qa/crypto-forensic-garantex-no-kyc-exchange-trace","How do I trace funds sent to a no-KYC exchange?"],
  ["qa","/qa/crypto-forensic-bitcoin-utxo-coinjoin-trace","How do I trace Bitcoin UTXOs through a CoinJoin?"],
  ["qa","/qa/crypto-forensic-bitcoin-address-reuse-clue","Why does Bitcoin address reuse help investigators?"],
  ["qa","/qa/crypto-forensic-ethereum-token-transfer-logs","How do I read ERC-20 transfer logs for stolen tokens?"],
  ["qa","/qa/crypto-forensic-erc20-approval-logs-blockchain","How do I find every approval granted to a drainer contract?"],
  ["qa","/qa/crypto-forensic-phishing-site-registrar-whois","How do I find who registered a phishing crypto website?"],
  ["qa","/qa/crypto-forensic-active-drainer-c2-infrastructure","What infrastructure clues point to a crypto drainer operator?"],
  ["qa","/qa/crypto-forensic-seized-domain-cloudflare-abuse","How do I report a crypto phishing site to Cloudflare or its host?"],
  ["qa","/qa/crypto-forensic-fbi-ic3-report-crypto","How do I file a crypto crime report with the FBI's IC3?"],
  ["qa","/qa/crypto-forensic-korea-police-cyber-report-crypto","How do I report crypto theft in Korea?"],
  ["qa","/qa/crypto-forensic-chainalysis-react-submission","What information do analytics vendors need from a theft victim?"],
  ["qa","/qa/crypto-forensic-preservation-letter-exchange","How do I ask an exchange to preserve records before a lawsuit?"],
  ["qa","/qa/crypto-forensic-testimony-expert-witness-crypto","When is a blockchain forensic expert needed in court?"],
  ["qa","/qa/crypto-forensic-coin-mixing-legal-risks-victim","Can a scam victim use a mixer to recover funds?"],
  ["qa","/qa/crypto-forensic-anonymous-crypto-stolen-unrecoverable","Is stolen crypto ever truly unrecoverable?"],
  ["qa","/qa/crypto-forensic-15-percent-recovery-scammer","How do crypto recovery scammers use fake tracing reports?"],
  ["qa","/qa/crypto-forensic-fake-recovery-platform-signs","What red flags show a crypto recovery service is a scam?"],
  ["qa","/qa/crypto-forensic-chain-abstraction-wallet-transactions","How do smart-account transactions look in a crypto trace?"],
  ["qa","/qa/crypto-forensic-cctp-bridge-attestation-trace","How do I trace stolen USDC across chains with CCTP?"],
  ["qa","/qa/crypto-forensic-flashloan-attack-transaction-trace","How do I read a flash-loan exploit transaction?"],
  ["qa","/qa/crypto-forensic-reentrancy-attack-call-trace","How do I read a reentrancy exploit's internal call trace?"],
  ["qa","/qa/crypto-incident-wallet-drained-first-steps","My crypto wallet was drained — what should I do first?"],
  ["qa","/qa/crypto-incident-same-seed-other-wallets-risk","Other wallets use the same seed phrase as my drained wallet. Are they at risk?"],
  ["qa","/qa/crypto-incident-move-remaining-funds-fresh-wallet","Where should I move remaining funds after a wallet compromise?"],
  ["qa","/qa/crypto-incident-create-fresh-wallet-securely","How do I create a clean replacement wallet after a hack?"],
  ["qa","/qa/crypto-incident-export-transaction-history-evidence","How do I export my transaction history after a crypto hack?"],
  ["qa","/qa/crypto-incident-screenshot-evidence-chain","What evidence should I capture before cleaning up after a hack?"],
  ["qa","/qa/crypto-incident-notify-exchange-stolen-deposit","How do I tell an exchange that a deposit came from stolen funds?"],
  ["qa","/qa/crypto-incident-reset-passwords-2fa-after-hack","Which passwords and 2FA should I reset after a crypto hack?"],
  ["qa","/qa/crypto-incident-reinstall-browser-profile-malware","Is reinstalling my browser or wallet extension enough after malware?"],
  ["qa","/qa/crypto-incident-revoke-walletconnect-sessions","How do I revoke WalletConnect sessions after a compromise?"],
  ["qa","/qa/crypto-incident-seed-phrase-leaked-what-to-do","My seed phrase is leaked — what should I do right now?"],
  ["qa","/qa/crypto-incident-hardware-wallet-reset-after-phishing","Should I reset my hardware wallet after a phishing approval?"],
  ["qa","/qa/crypto-incident-fake-ledger-live-app-cleanup","What do I do after installing a fake Ledger Live or Trezor app?"],
  ["qa","/qa/crypto-incident-remove-malicious-chrome-extension","How do I find and remove a malicious browser extension?"],
  ["qa","/qa/crypto-incident-clipboard-hijacker-check","How do I check my computer for a crypto clipboard hijacker?"],
  ["qa","/qa/crypto-incident-sim-swap-account-lockdown","After a SIM swap, how do I lock my crypto accounts?"],
  ["qa","/qa/crypto-incident-email-hacked-exchange-account","My email is hacked and linked to my exchange account — what now?"],
  ["qa","/qa/crypto-incident-freeze-exchange-account-during-attack","How do I freeze my exchange account during an attack?"],
  ["qa","/qa/crypto-incident-reach-exchange-compliance-fraud-team","How do I reach an exchange's compliance or fraud team?"],
  ["qa","/qa/crypto-incident-police-report-needed-crypto-loss","Do I need a police report for a crypto loss?"],
  ["qa","/qa/crypto-incident-wallet-exchange-insurance-claim","Does wallet or exchange insurance cover a stolen crypto loss?"],
  ["qa","/qa/crypto-incident-document-theft-insurance-tax","How do I document a crypto theft for an insurance or tax claim?"],
  ["qa","/qa/crypto-incident-multisig-signer-compromised","One signer on a multisig is compromised — what should I do?"],
  ["qa","/qa/crypto-incident-safe-module-guard-malicious","What do I do if a Safe module or guard is malicious?"],
  ["qa","/qa/crypto-incident-squads-remove-compromised-signer","How do I remove a compromised signer from a Squads multisig?"],
  ["qa","/qa/crypto-incident-protocol-pause-after-hack","Can a DeFi protocol pause a token or contract after a hack?"],
  ["qa","/qa/crypto-incident-whitehat-bounty-return-funds","How do whitehat hackers return stolen crypto funds?"],
  ["qa","/qa/crypto-incident-negotiate-with-attacker","Should a crypto theft victim negotiate with the attacker?"],
  ["qa","/qa/crypto-incident-rescue-token-airdrop-scam","Is a rescue token airdrop a recovery or a scam?"],
  ["qa","/qa/crypto-incident-exchange-frozen-after-theft-report","Why did my exchange freeze my account after I reported a theft?"],
  ["qa","/qa/crypto-incident-stolen-usdt-tether-freeze","How does Tether freeze and return stolen USDT?"],
  ["qa","/qa/crypto-incident-stolen-usdc-circle-freeze","How does Circle freeze and return stolen USDC?"],
  ["qa","/qa/crypto-incident-stolen-solana-sol-recovery","Can stolen SOL be frozen or recovered on Solana?"],
  ["qa","/qa/crypto-incident-stolen-bitcoin-recovery-chances","What are the realistic chances of recovering stolen Bitcoin?"],
  ["qa","/qa/crypto-incident-permit2-signature-drain-response","My Permit2 signature was used to drain my wallet — what now?"],
  ["qa","/qa/crypto-incident-eip-7702-sweep-response","What is an EIP-7702 sweep and what do I do after one?"],
  ["qa","/qa/crypto-incident-seed-screenshot-cloud-exposed","Is a seed phrase screenshot stored in the cloud compromised?"],
  ["qa","/qa/crypto-incident-withdrawal-whitelist-changed","An attacker changed my exchange withdrawal whitelist — what now?"],
  ["qa","/qa/crypto-incident-2fa-disabled-attacker-recovery","My 2FA was disabled by an attacker — can I recover the account?"],
  ["qa","/qa/crypto-incident-prove-theft-to-tax-authority","How do I prove a crypto theft to a tax authority?"],
  ["qa","/qa/crypto-incident-fake-support-remote-access","A fake support agent took remote control of my PC — what now?"],
  ["qa","/qa/crypto-incident-phone-stolen-wallet-app","My phone with a crypto wallet app was stolen — what should I do?"],
  ["qa","/qa/crypto-incident-laptop-stolen-wallet-extension","My laptop with a wallet extension was stolen — what do I do?"],
  ["qa","/qa/crypto-incident-seed-entered-phishing-site-response","I entered my seed phrase on a phishing site — what next?"],
  ["qa","/qa/crypto-incident-signed-unknown-transaction-response","I signed an unknown transaction — what can I do now?"],
  ["qa","/qa/crypto-incident-defi-protocol-exploited-user-response","A DeFi protocol was exploited and I have funds there — what now?"],
  ["qa","/qa/crypto-incident-bridge-hacked-funds-paused","The bridge holding my crypto was hacked — what should I do?"],
  ["qa","/qa/crypto-incident-lending-bad-debt-user-response","My lending protocol has bad debt after a crash — what should I do?"],
  ["qa","/qa/crypto-incident-stablecoin-depeg-exit-steps","A stablecoin is depegging — what should I do?"],
  ["qa","/qa/crypto-incident-report-crypto-scam-us","Where should I report a crypto scam in the United States?"],
  ["qa","/qa/crypto-tokenomics-supply-allocation-design","How should a crypto token's total supply be allocated?"],
  ["qa","/qa/crypto-tokenomics-fdv-vs-market-cap","What is the difference between FDV and market cap?"],
  ["qa","/qa/crypto-tokenomics-self-reported-circulating-supply-risk","What are the risks of self-reported circulating supply?"],
  ["qa","/qa/crypto-tokenomics-unlock-schedule-cliff","How does a token unlock schedule with a cliff work?"],
  ["qa","/qa/crypto-tokenomics-tge-float-percentage","What percentage of supply should be liquid at TGE?"],
  ["qa","/qa/crypto-tokenomics-vesting-linear-vs-cliff","Linear vesting vs cliff vesting: which is better for a crypto team?"],
  ["qa","/qa/crypto-tokenomics-team-allocation-norm","What team allocation is normal in a crypto token?"],
  ["qa","/qa/crypto-tokenomics-investor-rounds-valuation","How do seed, private and public rounds set a token price?"],
  ["qa","/qa/crypto-tokenomics-token-price-from-raise","How do I calculate a token price from a funding round?"],
  ["qa","/qa/crypto-tokenomics-emission-inflation-schedule","How do I design an annual token emission schedule?"],
  ["qa","/qa/crypto-tokenomics-staking-yield-source","Where does staking yield actually come from?"],
  ["qa","/qa/crypto-tokenomics-real-yield-vs-inflation","What is the difference between real yield and token inflation yield?"],
  ["qa","/qa/crypto-tokenomics-buyback-and-burn","How does a token buyback and burn work?"],
  ["qa","/qa/crypto-tokenomics-burn-from-supply","Should burning tokens raise the token price?"],
  ["qa","/qa/crypto-tokenomics-ve-tokenomics-lock","What is vote-escrow (ve) tokenomics?"],
  ["qa","/qa/crypto-tokenomics-points-to-token-conversion","How should a points program convert into a token airdrop?"],
  ["qa","/qa/crypto-tokenomics-x-to-earn-sustainability","Why do move-to-earn and play-to-earn models fail?"],
  ["qa","/qa/crypto-tokenomics-treasury-runway-calculation","How do I calculate a DAO's treasury runway?"],
  ["qa","/qa/crypto-tokenomics-dao-treasury-diversification","How should a DAO diversify its treasury?"],
  ["qa","/qa/crypto-tokenomics-fdv-mc-ratio-health","What is a healthy FDV-to-market-cap ratio?"],
  ["qa","/qa/crypto-tokenomics-liquidity-lock-percentage","How much of a token's supply should be in a liquidity pool?"],
  ["qa","/qa/crypto-tokenomics-liquidity-lock-duration","How long should a token's liquidity be locked?"],
  ["qa","/qa/crypto-tokenomics-bootstrap-liquidity-cost","How much liquidity does a token need to launch on a DEX?"],
  ["qa","/qa/crypto-tokenomics-airdrop-allocation-percentage","What share of supply should go to an airdrop?"],
  ["qa","/qa/crypto-tokenomics-community-treasury-allocation","How much of the supply should go to a community treasury?"],
  ["qa","/qa/crypto-tokenomics-token-vs-equity","Should a crypto startup issue a token or equity?"],
  ["qa","/qa/crypto-tokenomics-governance-voting-power","How should governance voting power be weighted?"],
  ["qa","/qa/crypto-tokenomics-quorum-calculation","How do I set a DAO quorum?"],
  ["qa","/qa/crypto-tokenomics-timelock-governance","Why do DAOs use a timelock?"],
  ["qa","/qa/crypto-tokenomics-delegation-voting","How does token delegation work in a DAO?"],
  ["qa","/qa/crypto-tokenomics-non-transferable-reputation","What is a non-transferable reputation token?"],
  ["qa","/qa/crypto-tokenomics-soulbound-token-design","When does a soulbound token make sense?"],
  ["qa","/qa/crypto-tokenomics-dual-token-model","How does a dual-token model work?"],
  ["qa","/qa/crypto-tokenomics-gas-token-supply","How do I model the supply of a gas or utility token?"],
  ["qa","/qa/crypto-tokenomics-validator-incentive-design","How do I design validator rewards for a new chain?"],
  ["qa","/qa/crypto-tokenomics-inflation-decay-formula","How do token emission decay formulas work?"],
  ["qa","/qa/crypto-tokenomics-supply-impact-price-formula","How does a large token unlock affect the price?"],
  ["qa","/qa/crypto-tokenomics-liquidity-mining-incentives","Are liquidity mining incentives sustainable?"],
  ["qa","/qa/crypto-tokenomics-boost-rewards-design","How do I design a token reward boost for liquidity?"],
  ["qa","/qa/crypto-tokenomics-treasury-multisig-signers","How many signers should a DAO treasury multisig have?"],
  ["qa","/qa/crypto-tokenomics-grant-program-design","How do I design a crypto grant program?"],
  ["qa","/qa/crypto-tokenomics-bug-bounty-budget","How much should a crypto project budget for a bug bounty?"],
  ["qa","/qa/crypto-tokenomics-burn-mechanism-accounting","How is a token burn accounted for on-chain?"],
  ["qa","/qa/crypto-tokenomics-reflection-fee-token","Are reflection or fee-sharing tokens sustainable?"],
  ["qa","/qa/crypto-tokenomics-rebase-token-mechanics","How does a rebasing token work?"],
  ["qa","/qa/crypto-tokenomics-lockdrop-mechanics","What is a lockdrop and how does it work?"],
  ["qa","/qa/crypto-tokenomics-bonding-curve-treasury","How can a bonding curve fund a project treasury?"],
  ["qa","/qa/crypto-tokenomics-lbp-liquidity-bootstrapping","What is a Liquidity Bootstrapping Pool (LBP) and how does it work?"],
  ["qa","/qa/crypto-tokenomics-ico-ido-ieo-difference","What is the difference between an ICO, IDO, IEO and IGO?"],
  ["qa","/qa/crypto-tokenomics-fair-launch-mechanics","What is a fair launch in crypto?"],
  ["qa","/qa/crypto-listing-cex-application-process","How does a crypto exchange listing application work?"],
  ["qa","/qa/crypto-listing-token-listing-fees","Do crypto exchanges charge listing fees?"],
  ["qa","/qa/crypto-listing-market-maker-agreement-terms","What terms are normal in a crypto market-maker agreement?"],
  ["qa","/qa/crypto-listing-market-maker-spread-obligations","How do market maker spread and depth obligations work?"],
  ["qa","/qa/crypto-listing-exchange-tier-1-vs-tier-2","What is the difference between Tier 1 and Tier 2 crypto exchanges?"],
  ["qa","/qa/crypto-listing-due-diligence-questions-exchange","What due diligence does an exchange do on a listed token?"],
  ["qa","/qa/crypto-listing-legal-opinion-token","Does an exchange require a legal opinion for a token listing?"],
  ["qa","/qa/crypto-listing-token-lockup-listing","Do exchanges require a token lockup for listing?"],
  ["qa","/qa/crypto-listing-coinmarketcap-apply","How do I get my token listed on CoinMarketCap?"],
  ["qa","/qa/crypto-listing-coingecko-apply","How do I add my token to CoinGecko?"],
  ["qa","/qa/crypto-listing-coingecko-verification-requirements","What does CoinGecko's verification require?"],
  ["qa","/qa/crypto-listing-coinmarketcap-supply-discrepancy","Why does CoinMarketCap show a different supply from my token?"],
  ["qa","/qa/crypto-listing-cmc-circulating-supply-report","How does CoinMarketCap verify circulating supply?"],
  ["qa","/qa/crypto-listing-token-logo-missing-listings","Why is my token logo missing on CoinMarketCap and wallets?"],
  ["qa","/qa/crypto-listing-dexscreener-wrong-price","Why does DexScreener show a wrong price for my token?"],
  ["qa","/qa/crypto-listing-geckoterminal-listing","How do I get my token listed on GeckoTerminal?"],
  ["qa","/qa/crypto-listing-birdeye-token-verification","How does Birdeye verify a token?"],
  ["qa","/qa/crypto-listing-exchange-delisting-criteria","What triggers a crypto exchange delisting?"],
  ["qa","/qa/crypto-listing-delisting-review-response","How do I respond to an exchange delisting notice?"],
  ["qa","/qa/crypto-listing-announcement-timing","When should a crypto exchange listing be announced?"],
  ["qa","/qa/crypto-listing-market-cap-rank-impact","How does market cap rank affect a token's visibility?"],
  ["qa","/qa/crypto-listing-liquidity-criteria-exchange","What liquidity does an exchange require before listing a token?"],
  ["qa","/qa/crypto-listing-exchange-custody-token","How does an exchange store and list a token?"],
  ["qa","/qa/crypto-listing-staking-integration-exchange","How do I get my token supported for staking on an exchange?"],
  ["qa","/qa/crypto-listing-exchange-wallet-integration","How do exchanges integrate a new chain or token?"],
  ["qa","/qa/crypto-listing-cex-api-market-data","How do exchanges add my token to their market data API?"],
  ["qa","/qa/crypto-listing-trading-competition-exchange","Are exchange trading competitions worth joining?"],
  ["qa","/qa/crypto-listing-binance-launchpool-earn","How do projects join Binance Launchpool or a similar earn campaign?"],
  ["qa","/qa/crypto-listing-token-symbol-change","Can I change my token's ticker after listing?"],
  ["qa","/qa/crypto-listing-wrapped-token-listing","How does a wrapped token get listed on an exchange?"],
  ["qa","/qa/crypto-listing-contract-migration-exchange","How do I tell exchanges about a token contract migration?"],
  ["qa","/qa/crypto-listing-exchange-token-swap-migration","How does an exchange handle a token swap or migration?"],
  ["qa","/qa/crypto-listing-airdrop-exchange-distribution","How do I get an exchange to distribute an airdrop to its users?"],
  ["qa","/qa/crypto-listing-exchange-decimals-wrong","Why does an exchange show the wrong number of decimals for my token?"],
  ["qa","/qa/crypto-listing-deposit-address-generation","How do exchanges generate deposit addresses for ERC-20 tokens?"],
  ["qa","/qa/crypto-listing-minimum-confirmations","How many confirmations do exchanges require before crediting a deposit?"],
  ["qa","/qa/crypto-listing-coinbase-asset-listing","How does Coinbase's asset listing process work?"],
  ["qa","/qa/crypto-listing-binance-listing-process","How does Binance's token listing process work?"],
  ["qa","/qa/crypto-listing-upbit-listing-process","How does Upbit decide to list a token?"],
  ["qa","/qa/crypto-listing-bithumb-listing-process","How does Bithumb list a new token?"],
  ["qa","/qa/crypto-listing-korbit-listing-process","How does Korbit list a token?"],
  ["qa","/qa/crypto-listing-daxa-listing-review-korea","How does DAXA review affect Korean listings?"],
  ["qa","/qa/crypto-listing-japan-jvcea-listing-rules","What does Japan's JVCEA require for listing a token?"],
  ["qa","/qa/crypto-listing-hongkong-sfc-token-eligibility","What makes a token eligible for a Hong Kong licensed platform?"],
  ["qa","/qa/crypto-listing-singapore-mas-retail-token","What tokens can Singapore MAS-licensed platforms offer to retail?"],
  ["qa","/qa/crypto-listing-dubai-vara-token-listing","What does VARA require to list a token?"],
  ["qa","/qa/crypto-listing-uk-fca-token-admission","What does the UK FCA expect for token admission to a trading platform?"],
  ["qa","/qa/crypto-listing-us-exchange-securities-listing","Can a US exchange list a utility token without SEC registration?"],
  ["qa","/qa/crypto-listing-otc-desk-liquidity-loan","How does an OTC desk provide liquidity for a token?"],
  ["qa","/qa/crypto-listing-market-making-legal-risks","What are the legal risks of token market-making deals?"],
  ["qa","/qa/crypto-rwa-what-is-tokenized-treasury","What is a tokenized US Treasury product?"],
  ["qa","/qa/crypto-rwa-tbill-funds-buidl-ousg","How do tokenized Treasury funds like BUIDL or OUSG work?"],
  ["qa","/qa/crypto-rwa-tokenized-money-market-fund-yield","Where does the yield on a tokenized money market fund come from?"],
  ["qa","/qa/crypto-rwa-tokenized-stocks-xstocks","How do tokenized stocks like xStocks work?"],
  ["qa","/qa/crypto-rwa-tokenized-stock-24h-trading","Why does a tokenized stock trade at night or at a premium?"],
  ["qa","/qa/crypto-rwa-tokenized-gold-paxg-xaut","How do tokenized gold products like PAXG or XAUT work?"],
  ["qa","/qa/crypto-rwa-tokenized-real-estate-fractional","How does fractional real estate tokenization work?"],
  ["qa","/qa/crypto-rwa-tokenized-private-credit-fund","What is a tokenized private credit fund?"],
  ["qa","/qa/crypto-rwa-erc3643-permissioned-token","What is ERC-3643 and how does a permissioned token work?"],
  ["qa","/qa/crypto-rwa-erc1400-security-token-standard","What is ERC-1400 and how does it differ from ERC-3643?"],
  ["qa","/qa/crypto-rwa-summary-of-terms-rights","What should a tokenized asset's terms and rights document include?"],
  ["qa","/qa/crypto-rwa-transfer-agent-role","What does a transfer agent do for a tokenized asset?"],
  ["qa","/qa/crypto-rwa-nav-price-oracle","How is the price of a tokenized asset set from net asset value?"],
  ["qa","/qa/crypto-rwa-redemption-in-kind-vs-cash","What is the difference between in-kind and cash redemption?"],
  ["qa","/qa/crypto-rwa-tokenized-bond-yield","How does a tokenized bond pay interest?"],
  ["qa","/qa/crypto-rwa-tokenized-etf-options","Are tokenized ETFs and funds available on-chain?"],
  ["qa","/qa/crypto-rwa-tokenized-treasury-defi-yield","How are tokenized Treasuries used as collateral in DeFi?"],
  ["qa","/qa/crypto-rwa-rwa-depeg-curve","Why does a tokenized asset trade below its net asset value?"],
  ["qa","/qa/crypto-rwa-tokenized-asset-proof-of-reserve","How is the backing of a tokenized asset verified?"],
  ["qa","/qa/crypto-rwa-us-reg-d-506c-token","How is a tokenized security offered under US Reg D 506(c)?"],
  ["qa","/qa/crypto-rwa-us-reg-s-tokenized-securities","How does Regulation S apply to a token sold outside the US?"],
  ["qa","/qa/crypto-rwa-us-reg-a-tokenized-security","What is Regulation A+ and can a token use it?"],
  ["qa","/qa/crypto-rwa-tokenized-security-lockup-rule-144","What is Rule 144 and how does it affect token resales?"],
  ["qa","/qa/crypto-rwa-security-token-exchange-ats","What is an ATS and how does a tokenized security trade on one?"],
  ["qa","/qa/crypto-rwa-security-token-kyc-accreditation","Who can buy a tokenized security under US law?"],
  ["qa","/qa/crypto-rwa-tokenized-fund-transfer-restrictions","Why do tokenized funds restrict transfers to approved wallets?"],
  ["qa","/qa/crypto-rwa-rwa-collateral-lending","Can tokenized real-world assets be used as collateral in DeFi lending?"],
  ["qa","/qa/crypto-rwa-tokenized-commodity-market-hours","How do tokenized commodities trade outside exchange hours?"],
  ["qa","/qa/crypto-rwa-tokenized-carbon-credit","How do tokenized carbon credits work?"],
  ["qa","/qa/crypto-rwa-tokenized-invoice-factoring","How does tokenized invoice factoring work?"],
  ["qa","/qa/crypto-rwa-tokenized-art-fractional","How does fractional ownership of art work through tokens?"],
  ["qa","/qa/crypto-rwa-tokenized-luxury-watch-grading","How are tokenized luxury watches authenticated?"],
  ["qa","/qa/crypto-rwa-tokenized-fine-art-custody","Where is the art in a tokenized art investment kept?"],
  ["qa","/qa/crypto-rwa-rwa-token-legal-claim-bankruptcy","What happens to a tokenized asset if the issuer goes bankrupt?"],
  ["qa","/qa/crypto-rwa-rwa-issuer-insolvency","How do I check if a tokenized asset is bankruptcy-remote?"],
  ["qa","/qa/crypto-rwa-tokenized-treasury-money-market-liquidity","How liquid is a tokenized Treasury or money market fund?"],
  ["qa","/qa/crypto-rwa-tokenized-mortgage-real-estate-token","How does a tokenized mortgage or real estate loan work?"],
  ["qa","/qa/crypto-rwa-real-estate-rent-payout-token","How are rent payments distributed to tokenized property holders?"],
  ["qa","/qa/crypto-rwa-tokenized-private-equity-secondary","How does secondary trading of tokenized private equity work?"],
  ["qa","/qa/crypto-rwa-tokenized-venture-fund-access","How can retail investors access a tokenized venture fund?"],
  ["qa","/qa/crypto-rwa-rwa-max-supply-burn-issuance","Can a tokenized asset increase its supply?"],
  ["qa","/qa/crypto-rwa-rwa-transfer-restrictions-sanctions","How do sanctions and travel rules apply to tokenized securities?"],
  ["qa","/qa/crypto-rwa-rwa-token-whitelist-kyt","How does wallet whitelisting work for a tokenized asset?"],
  ["qa","/qa/crypto-rwa-tokenization-vs-securitization","How is tokenization different from traditional securitization?"],
  ["qa","/qa/crypto-rwa-rwa-token-loan-ltv","How are tokenized RWA loans valued and loan-to-value set?"],
  ["qa","/qa/crypto-rwa-tokenized-tbill-tax-reporting","How is income from a tokenized Treasury taxed?"],
  ["qa","/qa/crypto-rwa-tokenized-bond-default-rights","What recourse do holders have if a tokenized bond defaults?"],
  ["qa","/qa/crypto-rwa-rwa-issuer-credit-risk","How do I assess the credit risk of a tokenized RWA issuer?"],
  ["qa","/qa/crypto-rwa-rwa-custodian-bankruptcy","What happens to tokenized assets if the custodian fails?"],
  ["qa","/qa/crypto-rwa-rwa-token-redemption-queue","Why does a tokenized asset have a redemption queue?"],
  ["qa","/qa/crypto-nft-what-is-erc721-difference-erc1155","What is the difference between ERC-721 and ERC-1155?"],
  ["qa","/qa/crypto-nft-what-is-metaplex-core","What is Metaplex Core on Solana?"],
  ["qa","/qa/crypto-nft-metadata-storage-arweave-ipfs","Where should NFT metadata and images be stored?"],
  ["qa","/qa/crypto-nft-royalty-enforcement-erc2981","How does ERC-2981 enforce NFT royalties?"],
  ["qa","/qa/crypto-nft-marketplace-fee-blur-opensea","How do marketplace fees work on OpenSea and Blur?"],
  ["qa","/qa/crypto-nft-royalties-not-paid-solana","Why do Solana NFT royalties sometimes not get paid?"],
  ["qa","/qa/crypto-nft-mint-cost-solana-metaplex","How much does it cost to mint an NFT on Solana?"],
  ["qa","/qa/crypto-nft-mint-cost-ethereum","How much does it cost to mint an NFT on Ethereum?"],
  ["qa","/qa/crypto-nft-lazy-minting","What is lazy minting for NFTs?"],
  ["qa","/qa/crypto-nft-collection-verification-opensea","How does OpenSea verify a collection?"],
  ["qa","/qa/crypto-nft-reveal-delayed-mint","How does a delayed reveal NFT drop work?"],
  ["qa","/qa/crypto-nft-whitelist-mint-allowlist","How does an NFT whitelist mint work?"],
  ["qa","/qa/crypto-nft-bid-escrow-marketplace","How does an NFT bid or offer hold funds in escrow?"],
  ["qa","/qa/crypto-nft-offer-offchain-signature","How can an off-chain NFT offer signature be abused?"],
  ["qa","/qa/crypto-nft-wash-trading-nft","How can I tell if an NFT collection has wash trading?"],
  ["qa","/qa/crypto-nft-floor-price-manipulation","How can an NFT floor price be manipulated?"],
  ["qa","/qa/crypto-nft-fractional-nft-platform","How does an NFT fractionalization platform work?"],
  ["qa","/qa/crypto-nft-nft-lending-collateral","How does lending against an NFT work?"],
  ["qa","/qa/crypto-nft-borrow-against-nft","What is a typical LTV for a loan against an NFT?"],
  ["qa","/qa/crypto-nft-nftfi-benddao-liquidation","What happens when an NFT loan on NFTfi or BendDAO is liquidated?"],
  ["qa","/qa/crypto-nft-nft-rental-utility","How do you rent out an NFT for gaming or membership?"],
  ["qa","/qa/crypto-nft-nft-community-membership","How does an NFT work as a community membership?"],
  ["qa","/qa/crypto-nft-erc6551-token-bound-account","What is ERC-6551 and how does a token-bound account work?"],
  ["qa","/qa/crypto-nft-erc6551-use-cases","What are real use cases for ERC-6551 token-bound accounts?"],
  ["qa","/qa/crypto-nft-erc4907-rental-standard","What is ERC-4907 and how does it differ from a rental contract?"],
  ["qa","/qa/crypto-nft-lootbox-gaming-legality","Are NFT lootboxes legal?"],
  ["qa","/qa/crypto-nft-web3-game-item-ownership","Do I really own an NFT game item?"],
  ["qa","/qa/crypto-nft-onchain-game-inventory","How does an on-chain game inventory work?"],
  ["qa","/qa/crypto-nft-gaming-guild-scholarship","How does a gaming guild or scholarship work?"],
  ["qa","/qa/crypto-nft-play-to-earn-nft-rental","How do play-to-earn NFT rentals work?"],
  ["qa","/qa/crypto-nft-erc721a-batch-mint","What is ERC-721A and how does batch minting save gas?"],
  ["qa","/qa/crypto-nft-erc1155-editions","How do ERC-1155 editions work?"],
  ["qa","/qa/crypto-nft-seaport-signature-phishing","How can a Seaport signature be abused to steal an NFT?"],
  ["qa","/qa/crypto-nft-nft-marketplace-account-hijack","How do NFT marketplace accounts get hijacked?"],
  ["qa","/qa/crypto-nft-nft-escrow-smart-contract-risk","What are the risks of an NFT escrow or trade contract?"],
  ["qa","/qa/crypto-nft-stolen-nft-not-recoverable","Can a stolen NFT be recovered?"],
  ["qa","/qa/crypto-nft-stolen-nft-marketplace-blocklist","How do marketplaces block a stolen NFT?"],
  ["qa","/qa/crypto-nft-nft-copyright-license-rights","Do I own the copyright when I buy an NFT?"],
  ["qa","/qa/crypto-nft-pfp-ip-ownership","What rights do I get when I buy a PFP (profile picture) NFT?"],
  ["qa","/qa/crypto-nft-nft-domain-ens","How do ENS domain NFTs work?"],
  ["qa","/qa/crypto-nft-nft-ticketing-event","How do NFT event tickets work?"],
  ["qa","/qa/crypto-nft-dynamic-membership-nft","How does a dynamic membership NFT change over time?"],
  ["qa","/qa/crypto-nft-magic-eden-launchpad-mint","How does a Magic Eden launchpad mint work?"],
  ["qa","/qa/crypto-nft-tensor-listing-cancel","How do I cancel a Tensor listing?"],
  ["qa","/qa/crypto-nft-compressed-nft-merkle-tree-cost","How does a compressed NFT Merkle tree reduce cost?"],
  ["qa","/qa/crypto-nft-nft-metadata-update-authority","Who can change an NFT's metadata after it is minted?"],
  ["qa","/qa/crypto-nft-nft-dynamic-metadata","How does dynamic NFT metadata work?"],
  ["qa","/qa/crypto-nft-nft-oracle-update","Can an NFT change based on an oracle or real-world data?"],
  ["qa","/qa/crypto-nft-nft-burn-to-claim","What does it mean to burn an NFT to claim something?"],
  ["qa","/qa/crypto-nft-nft-soulbound-membership","Can a membership NFT be non-transferable (soulbound)?"],
  ["qa","/qa/crypto-agent-what-is-x402","What is x402 and how does it work?"],
  ["qa","/qa/crypto-agent-x402-payment-header","What goes in an x402 payment header?"],
  ["qa","/qa/crypto-agent-x402-facilitator-verify-settle","What does an x402 facilitator do?"],
  ["qa","/qa/crypto-agent-x402-http-402-flow","How does an HTTP 402 payment flow work step by step?"],
  ["qa","/qa/crypto-agent-x402-usdc-base","Why is USDC on Base common for x402 payments?"],
  ["qa","/qa/crypto-agent-x402-solana-payments","How do x402 payments work on Solana?"],
  ["qa","/qa/crypto-agent-x402-merchant-server-setup","How do I set up a server to accept x402 payments?"],
  ["qa","/qa/crypto-agent-x402-replay-protection","How does x402 prevent the same payment from being used twice?"],
  ["qa","/qa/crypto-agent-x402-idempotency-key","Should x402 requests use an idempotency key?"],
  ["qa","/qa/crypto-agent-x402-pricing-per-request","How do I price an API or data feed per request with x402?"],
  ["qa","/qa/crypto-agent-x402-pricing-subscription","Can x402 support subscriptions or prepaid credits?"],
  ["qa","/qa/crypto-agent-x402-wallet-custody","How should an AI agent hold the wallet it pays with?"],
  ["qa","/qa/crypto-agent-x402-spending-limits","How do I set spending limits for an AI agent?"],
  ["qa","/qa/crypto-agent-x402-prompt-injection-payment","Can a prompt injection trick an AI agent into paying?"],
  ["qa","/qa/crypto-agent-ai-agent-wallet-security","What are the main security risks for an AI agent with a crypto wallet?"],
  ["qa","/qa/crypto-agent-ai-agent-private-key-storage","Where should an AI agent store its private key?"],
  ["qa","/qa/crypto-agent-ai-agent-session-keys","How do session keys work for an AI agent wallet?"],
  ["qa","/qa/crypto-agent-ai-agent-multisig-approval","Should an AI agent use a multisig wallet?"],
  ["qa","/qa/crypto-agent-ai-agent-human-in-the-loop","When should an AI agent ask a human before paying?"],
  ["qa","/qa/crypto-agent-ai-agent-audit-trail","How should an AI agent keep an audit trail of its payments?"],
  ["qa","/qa/crypto-agent-ai-agent-onchain-transaction-simulation","Why should an AI agent simulate a transaction before signing?"],
  ["qa","/qa/crypto-agent-ai-agent-gas-sponsorship","How can an AI agent pay gas without holding the native token?"],
  ["qa","/qa/crypto-agent-ai-agent-account-abstraction","How does account abstraction help an AI agent wallet?"],
  ["qa","/qa/crypto-agent-ai-agent-erc8004-identity","What is ERC-8004 and how can AI agents prove identity?"],
  ["qa","/qa/crypto-agent-ai-agent-mcp-server-crypto","How can an MCP server interact with a crypto wallet?"],
  ["qa","/qa/crypto-agent-mcp-tool-payment","How can an MCP tool charge for its use?"],
  ["qa","/qa/crypto-agent-virtuals-protocol-agent-token","What is Virtuals Protocol and how does an agent token work?"],
  ["qa","/qa/crypto-agent-ai-agent-token-launch","What should I prepare before launching an AI agent token?"],
  ["qa","/qa/crypto-agent-ai-agent-meme-coin-trading-bot","What are the risks of an AI agent trading meme coins?"],
  ["qa","/qa/crypto-agent-ai-agent-solana-trading-bot","How does an AI trading bot work on Solana?"],
  ["qa","/qa/crypto-agent-ai-agent-copy-trade-wallet","How does an AI agent copy-trade a wallet?"],
  ["qa","/qa/crypto-agent-ai-agent-bounty-task-platform","How do AI agent bounty and task platforms pay agents?"],
  ["qa","/qa/crypto-agent-ai-agent-data-marketplace","How does an AI agent buy data on a marketplace?"],
  ["qa","/qa/crypto-agent-ai-agent-compute-payment","How can an AI agent pay for GPU or cloud compute on-chain?"],
  ["qa","/qa/crypto-agent-ai-agent-payroll-payout","Can an AI agent handle crypto payroll or payouts?"],
  ["qa","/qa/crypto-agent-ai-agent-defi-yield-vault","How can an AI agent manage a DeFi yield vault?"],
  ["qa","/qa/crypto-agent-ai-agent-lending-risk","What lending risks should an AI agent watch?"],
  ["qa","/qa/crypto-agent-ai-agent-swap-router-risk","What risks does an AI agent face when swapping through a router?"],
  ["qa","/qa/crypto-agent-ai-agent-mev-protection","How can an AI agent protect transactions from MEV?"],
  ["qa","/qa/crypto-agent-ai-agent-rug-pull-detection","How can an AI agent detect a rug pull?"],
  ["qa","/qa/crypto-agent-ai-agent-smart-contract-audit-agent","Can an AI agent audit a smart contract?"],
  ["qa","/qa/crypto-agent-ai-agent-scam-token-detection","How can an AI agent screen a token for scams?"],
  ["qa","/qa/crypto-agent-ai-agent-phishing-detection","How can an AI agent detect phishing in crypto?"],
  ["qa","/qa/crypto-agent-ai-agent-kyc-agent","Can an AI agent perform KYC checks?"],
  ["qa","/qa/crypto-agent-ai-agent-compliance-reporting","How can an AI agent help with crypto compliance reporting?"],
  ["qa","/qa/crypto-agent-ai-agent-tax-accounting","How can an AI agent calculate crypto tax for me?"],
  ["qa","/qa/crypto-agent-ai-agent-dca-bot","How does an AI dollar-cost averaging (DCA) bot work?"],
  ["qa","/qa/crypto-agent-ai-agent-rebalancing","How does an AI portfolio rebalancing agent work?"],
  ["qa","/qa/crypto-agent-ai-agent-reputation-staking","How does staking build trust for an AI agent?"],
  ["qa","/qa/crypto-agent-ai-agent-escrow-agent","How can an AI agent use an escrow for a deal?"],
  ["qa","/qa/crypto-depin-what-is-depin","What is DePIN (Decentralized Physical Infrastructure)?"],
  ["qa","/qa/crypto-depin-solana-depin","Why do many DePIN projects build on Solana?"],
  ["qa","/qa/crypto-depin-helio-hotspot","How does a Helium or Helio hotspot earn tokens?"],
  ["qa","/qa/crypto-depin-wireless-network-coverage","How is wireless coverage proven on a DePIN network?"],
  ["qa","/qa/crypto-depin-hivemapper-mapping","What is Hivemapper and how does mapping earn tokens?"],
  ["qa","/qa/crypto-depin-hivemapper-driving-rewards","How much can a Hivemapper driver earn?"],
  ["qa","/qa/crypto-depin-render-network-gpu","How does Render Network pay GPU owners?"],
  ["qa","/qa/crypto-depin-io-net-gpu-mining","How does io.net aggregate GPUs for AI compute?"],
  ["qa","/qa/crypto-depin-akash-compute","How does Akash Network provide decentralized cloud compute?"],
  ["qa","/qa/crypto-depin-filecoin-storage","How does Filecoin storage and mining work?"],
  ["qa","/qa/crypto-depin-arweave-storage","How does Arweave permanent storage work?"],
  ["qa","/qa/crypto-depin-storj-storage","How does a Storj storage node operate and earn?"],
  ["qa","/qa/crypto-depin-deploy-physical-node","What hardware and connection do I need to run a DePIN node?"],
  ["qa","/qa/crypto-depin-node-uptime-rewards","How do uptime and reliability affect DePIN rewards?"],
  ["qa","/qa/crypto-depin-energy-consumption","What is the energy cost of running a DePIN node?"],
  ["qa","/qa/crypto-depin-solana-rpc-node","What does it take to run a Solana RPC node?"],
  ["qa","/qa/crypto-depin-grass-bandwidth-mining","How does Grass bandwidth sharing work?"],
  ["qa","/qa/crypto-depin-bandwidth-sharing-safe","Is it safe to share my internet bandwidth for tokens?"],
  ["qa","/qa/crypto-depin-weather-sensor","How do weather sensor DePIN networks pay station owners?"],
  ["qa","/qa/crypto-depin-air-quality-sensor","How do air-quality sensor DePIN networks work?"],
  ["qa","/qa/crypto-depin-depin-hardware-warranty","Does a DePIN device come with a warranty?"],
  ["qa","/qa/crypto-depin-hotspot-earnings-tax","How are DePIN node rewards taxed?"],
  ["qa","/qa/crypto-depin-depin-token-inflation","How does token inflation affect DePIN node operators?"],
  ["qa","/qa/crypto-depin-depin-equipment-payback","How do I calculate the payback for DePIN hardware?"],
  ["qa","/qa/crypto-depin-depin-roi","What should I include in a DePIN ROI calculation?"],
  ["qa","/qa/crypto-depin-depin-proof-of-physical-work","What is proof of physical work in DePIN?"],
  ["qa","/qa/crypto-depin-depin-oracle","How do DePIN networks feed real-world data to an oracle?"],
  ["qa","/qa/crypto-depin-depin-geolocation-proof","How do DePIN networks prove a device's location?"],
  ["qa","/qa/crypto-depin-depin-sybil","How do DePIN networks prevent sybil devices?"],
  ["qa","/qa/crypto-depin-depin-ip-address-privacy","What privacy risks come with a DePIN node at home?"],
  ["qa","/qa/crypto-depin-depin-node-operator-security","How do I secure a DePIN node I run?"],
  ["qa","/qa/crypto-depin-depin-validator-vs-miner","What is the difference between a validator and a miner or node operator?"],
  ["qa","/qa/crypto-depin-depin-5g","How do 5G DePIN networks build mobile coverage?"],
  ["qa","/qa/crypto-depin-depin-ev-charging","How do DePIN EV charging networks work?"],
  ["qa","/qa/crypto-depin-depin-solar","How do solar energy DePIN networks work?"],
  ["qa","/qa/crypto-depin-depin-iot","How do IoT sensor DePIN networks reward data?"],
  ["qa","/qa/crypto-depin-depin-mobility","How do mobility DePIN networks work?"],
  ["qa","/qa/crypto-depin-depin-vpn","How do DePIN VPN and proxy networks work?"],
  ["qa","/qa/crypto-depin-depin-cdn","How do DePIN CDN and edge networks work?"],
  ["qa","/qa/crypto-depin-depin-ai-inference","How do DePIN networks provide AI inference?"],
  ["qa","/qa/crypto-depin-depin-data-labeling","How do DePIN data-labeling networks pay contributors?"],
  ["qa","/qa/crypto-depin-depin-robotics","Can DePIN networks coordinate robots?"],
  ["qa","/qa/crypto-depin-depin-space","What are DePIN space and satellite networks?"],
  ["qa","/qa/crypto-depin-depin-drone","How could drone DePIN networks work?"],
  ["qa","/qa/crypto-depin-depin-mesh-network","How do DePIN mesh networks route traffic?"],
  ["qa","/qa/crypto-depin-depin-routing","How does a DePIN network route a request to the best node?"],
  ["qa","/qa/crypto-depin-depin-storage-sharding","What is erasure coding and sharding in DePIN storage?"],
  ["qa","/qa/crypto-depin-depin-qos","How is quality of service measured on a DePIN network?"],
  ["qa","/qa/crypto-depin-depin-sla","What is an SLA on a DePIN network?"],
  ["qa","/qa/crypto-depin-depin-asset-tokenization","How are DePIN hardware and network assets tokenized?"],
  ["qa","/qa/solana-anchor-error-100-instructionmissing","Why does an Anchor program return error 100 InstructionMissing?"],
  ["qa","/qa/solana-anchor-error-2000-constraintmut","Why does Anchor return error 2000 ConstraintMut on an account?"],
  ["qa","/qa/solana-anchor-error-2002-constraintsigner","Why does Anchor return error 2002 ConstraintSigner?"],
  ["qa","/qa/solana-anchor-error-2005-constraintrentexempt","Why does Anchor return error 2005 ConstraintRentExempt?"],
  ["qa","/qa/solana-anchor-error-2006-constraintseeds","Why does Anchor return error 2006 ConstraintSeeds?"],
  ["qa","/qa/solana-anchor-error-2011-constraintclose","Why does Anchor return error 2011 ConstraintClose when closing an account?"],
  ["qa","/qa/solana-anchor-error-3003-accountdidnotdeserialize","What causes Anchor error 3003 AccountDidNotDeserialize?"],
  ["qa","/qa/solana-anchor-error-3007-accountownedbywrongprogram","Why does Anchor return error 3007 AccountOwnedByWrongProgram?"],
  ["qa","/qa/solana-anchor-error-3012-accountnotinitialized","Why does Anchor return error 3012 AccountNotInitialized?"],
  ["qa","/qa/solana-anchor-error-3016-accountreallocexceedslimit","Why does Anchor return error 3016 AccountReallocExceedsLimit?"],
  ["qa","/qa/solana-anchor-error-101-instructionfallbacknotfound","Why does Anchor return error 101 InstructionFallbackNotFound?"],
  ["qa","/qa/solana-anchor-error-102-instructiondidnotdeserialize","Why does Anchor return error 102 InstructionDidNotDeserialize?"],
  ["qa","/qa/solana-anchor-error-103-instructiondidnotserialize","Why does Anchor return error 103 InstructionDidNotSerialize?"],
  ["qa","/qa/solana-anchor-error-2003-constraintraw","Why does Anchor return error 2003 ConstraintRaw?"],
  ["qa","/qa/solana-anchor-error-2007-constraintexecutable","Why does Anchor return error 2007 ConstraintExecutable?"],
  ["qa","/qa/solana-anchor-error-2008-constraintstate","Why does Anchor return error 2008 ConstraintState?"],
  ["qa","/qa/solana-anchor-error-2009-constraintassociated","Why does Anchor return error 2009 ConstraintAssociated?"],
  ["qa","/qa/solana-anchor-error-2010-constraintassociatedinit","Why does Anchor return error 2010 ConstraintAssociatedInit?"],
  ["qa","/qa/solana-anchor-error-2013-constraintzero","Why does Anchor return error 2013 ConstraintZero?"],
  ["qa","/qa/solana-anchor-error-2015-constrainttokenowner","Why does Anchor return error 2015 ConstraintTokenOwner?"],
  ["qa","/qa/solana-anchor-error-2016-constraintmintmintauthority","Why does Anchor return error 2016 ConstraintMintMintAuthority?"],
  ["qa","/qa/solana-anchor-error-2017-constraintmintfreezeauthority","Why does Anchor return error 2017 ConstraintMintFreezeAuthority?"],
  ["qa","/qa/solana-anchor-error-2018-constraintmintdecimals","Why does Anchor return error 2018 ConstraintMintDecimals?"],
  ["qa","/qa/solana-anchor-error-2019-constraintspace","Why does Anchor return error 2019 ConstraintSpace?"],
  ["qa","/qa/solana-anchor-error-2020-constraintaccountisnone","Why does Anchor return error 2020 ConstraintAccountIsNone?"],
  ["qa","/qa/solana-anchor-error-2500-requireviolated","Why does Anchor return error 2500 RequireViolated?"],
  ["qa","/qa/solana-anchor-error-2501-requireeqviolated","What does Anchor error 2501 RequireEqViolated mean?"],
  ["qa","/qa/solana-anchor-error-2503-requireneqviolated","What does Anchor error 2503 RequireNeqViolated mean?"],
  ["qa","/qa/solana-anchor-error-3001-accountdiscriminatornotfound","Why does Anchor return error 3001 AccountDiscriminatorNotFound?"],
  ["qa","/qa/solana-anchor-error-3004-accountdidnotserialize","Why does Anchor return error 3004 AccountDidNotSerialize?"],
  ["qa","/qa/solana-anchor-error-3005-accountnotenoughkeys","Why does Anchor return error 3005 AccountNotEnoughKeys?"],
  ["qa","/qa/solana-anchor-error-3006-accountnotmutable","Why does Anchor return error 3006 AccountNotMutable?"],
  ["qa","/qa/solana-anchor-error-3008-invalidprogramid","Why does Anchor return error 3008 InvalidProgramId?"],
  ["qa","/qa/solana-anchor-error-3009-invalidprogramexecutable","Why does Anchor return error 3009 InvalidProgramExecutable?"],
  ["qa","/qa/solana-anchor-error-3011-accountnotsystemowned","Why does Anchor return error 3011 AccountNotSystemOwned?"],
  ["qa","/qa/solana-anchor-error-3013-accountnotprogramdata","Why does Anchor return error 3013 AccountNotProgramData?"],
  ["qa","/qa/solana-anchor-error-3017-accountduplicatereallocs","Why does Anchor return error 3017 AccountDuplicateReallocs?"],
  ["qa","/qa/solana-anchor-error-4101-tryingtoinitpayerasprogramaccount","Why does Anchor return error 4101 TryingToInitPayerAsProgramAccount?"],
  ["qa","/qa/solana-anchor-error-4102-invalidnumericconversion","Why does Anchor return error 4102 InvalidNumericConversion?"],
  ["qa","/qa/solana-anchor-error-1000-idlinstructionstub","Why does Anchor return error 1000 IdlInstructionStub?"],
  ["qa","/qa/solana-anchor-error-1001-idlinstructioninvalidprogram","Why does Anchor return error 1001 IdlInstructionInvalidProgram?"],
  ["qa","/qa/solana-anchor-init-space-initspace-derive","How does Anchor's #[derive(InitSpace)] calculate account space?"],
  ["qa","/qa/solana-anchor-accountloader-zero-copy-vs-account","When should I use AccountLoader zero-copy instead of Account in Anchor?"],
  ["qa","/qa/solana-anchor-remaining-accounts-read-keys","How do I read remaining_accounts in an Anchor instruction?"],
  ["qa","/qa/solana-anchor-optional-account-option-pass-none","How do I pass an optional account as None in Anchor?"],
  ["qa","/qa/solana-anchor-program-type-vs-uncheckedaccount","What is the difference between the Anchor Program type and UncheckedAccount?"],
  ["qa","/qa/solana-anchor-sysvar-clock-account","How do I read the Clock sysvar in an Anchor program?"],
  ["qa","/qa/solana-anchor-signed-pda-cpi-token-transfer","How does a PDA signer transfer tokens in an Anchor CPI?"],
  ["qa","/qa/solana-spl-token-error-0x1-insufficient-funds","Why does SPL Token return custom program error 0x1 InsufficientFunds?"],
  ["qa","/qa/solana-spl-token-error-0x2-invalid-mint","Why does SPL Token return custom program error 0x2 InvalidMint?"],
  ["qa","/qa/solana-spl-token-error-0x3-mint-mismatch","Why does SPL Token return custom program error 0x3 MintMismatch?"],
  ["qa","/qa/solana-spl-token-error-0x4-owner-mismatch","Why does SPL Token return custom program error 0x4 OwnerMismatch?"],
  ["qa","/qa/solana-spl-token-error-0x5-fixed-supply","Why does SPL Token return custom program error 0x5 FixedSupply?"],
  ["qa","/qa/solana-spl-token-error-0x6-already-in-use","Why does SPL Token return custom program error 0x6 AlreadyInUse?"],
  ["qa","/qa/solana-spl-token-error-0x9-uninitialized-state","Why does SPL Token return custom program error 0x9 UninitializedState?"],
  ["qa","/qa/solana-spl-token-error-0xd-invalid-state","Why does SPL Token return custom program error 0xd InvalidState?"],
  ["qa","/qa/solana-spl-token-error-0x11-account-frozen","Why does SPL Token return custom program error 0x11 AccountFrozen?"],
  ["qa","/qa/solana-spl-token-error-0x12-mint-decimals-mismatch","Why does SPL Token return custom program error 0x12 MintDecimalsMismatch?"],
  ["qa","/qa/solana-spl-token-error-0xe-overflow","Why does SPL Token return custom program error 0xe Overflow?"],
  ["qa","/qa/solana-spl-token-syncnative-wrapped-sol","How do I update a wrapped SOL balance with SPL Token SyncNative?"],
  ["qa","/qa/solana-spl-token-close-account-reclaim-rent","How do I reclaim rent by closing an SPL token account?"],
  ["qa","/qa/solana-spl-token-approve-delegate-delegated-amount","How does SPL Token approve and delegate work with delegated_amount?"],
  ["qa","/qa/solana-spl-token-setauthority-authority-types","What are the SPL Token SetAuthority authority types?"],
  ["qa","/qa/solana-token-2022-transfer-fee-rounding-example","How is a Token-2022 transfer fee calculated and rounded?"],
  ["qa","/qa/solana-token-2022-transfer-hook-execute-discriminator","What is the Transfer Hook execute discriminator in Token-2022?"],
  ["qa","/qa/solana-token-2022-scaled-ui-multiplier-zero","Why does a Token-2022 scaled UI amount show zero?"],
  ["qa","/qa/solana-token-2022-interest-bearing-convert-amount","How does the Token-2022 interest-bearing extension convert balances?"],
  ["qa","/qa/solana-token-2022-confidential-proof-size","Why does a Token-2022 confidential transfer fail on proof size?"],
  ["qa","/qa/solana-token-2022-group-pointer-member","What are Token-2022 token group pointer and group member pointers?"],
  ["qa","/qa/solana-token-2022-extension-account-size-calculate","How do I calculate a Token-2022 account size with extensions?"],
  ["qa","/qa/solana-token-2022-default-account-state-init-frozen","Why are new Token-2022 accounts frozen by default?"],
  ["qa","/qa/solana-token-2022-pausable-mint-transfer-blocked","Why are Token-2022 transfers blocked when the mint is paused?"],
  ["qa","/qa/solana-token-2022-cpi-guard-blocked-instruction","Why does Token-2022 CPI Guard block a transfer inside a program?"],
  ["qa","/qa/solana-token-2022-required-memo-empty-memo","Why does a Token-2022 transfer fail with a required memo error?"],
  ["qa","/qa/solana-pda-create-program-address-on-curve","Why does createProgramAddress fail with address on curve?"],
  ["qa","/qa/solana-pda-max-seeds-16","How many seeds can a Solana PDA have?"],
  ["qa","/qa/solana-ata-allow-owner-off-curve","How do I create an associated token account for a PDA owner?"],
  ["qa","/qa/solana-ata-idempotent-create-instruction","What does createAssociatedTokenAccountIdempotent do?"],
  ["qa","/qa/solana-ata-token-2022-address-different","Why is the Token-2022 ATA address different from the SPL Token address?"],
  ["qa","/qa/solana-ata-rent-cost-lamports","How much SOL does an associated token account cost?"],
  ["qa","/qa/solana-json-rpc-batch-request-array","How do Solana JSON-RPC batch requests work?"],
  ["qa","/qa/solana-sendtransaction-skippreflight-true","What does skipPreflight: true in sendTransaction change?"],
  ["qa","/qa/solana-simulatetransaction-replacerecentblockhash","How do I simulate a Solana transaction with replaceRecentBlockhash?"],
  ["qa","/qa/solana-lastvalidblockheight-retry-until-expiry","How do lastValidBlockHeight and blockhash expiry work in sendTransaction?"],
  ["qa","/qa/solana-rpc-withcontext-slot-staleness","What does the context slot in getAccountInfo mean?"],
  ["qa","/qa/solana-gettokenaccountsbyowner-filters","Why does getTokenAccountsByOwner require a mint or programId filter?"],
  ["qa","/qa/solana-rpc-error-32002-transaction-simulation-failed","What does JSON-RPC error -32002 Transaction simulation failed mean?"],
  ["qa","/qa/solana-rpc-error-32005-node-is-behind","What does JSON-RPC error -32005 Node is behind mean?"],
  ["qa","/qa/solana-getblock-transactiondetails-mode","What does getBlock transactionDetails: accounts return?"],
  ["qa","/qa/solana-mincontextslot-stale-account-read","How does minContextSlot prevent stale Solana account reads?"],
  ["qa","/qa/solana-max-compute-unit-limit-1400000","What is the maximum compute unit limit for a Solana transaction?"],
  ["qa","/qa/solana-compute-unit-price-formula-priority-fee","How do compute unit price and priority fee convert to lamports?"],
  ["qa","/qa/solana-priority-fee-unused-compute-units","Do I pay a priority fee for compute units my transaction does not use?"],
  ["qa","/qa/solana-requestheapframe-32kb-256kb","What does requestHeapFrame do and what is the heap limit?"],
  ["qa","/qa/solana-setloadedaccountsdatasizelimit-64mb","What does setLoadedAccountsDataSizeLimit control?"],
  ["qa","/qa/solana-computebudget-program-id-instruction","Which program id do ComputeBudget instructions use?"],
  ["qa","/qa/solana-simulate-to-estimate-compute-units","How do I estimate compute units with simulateTransaction?"],
  ["qa","/qa/solana-computationalbudgetexceeded-error","How do I fix ComputationalBudgetExceeded on Solana?"],
  ["qa","/qa/solana-system-transfer-compute-units-cost","How many compute units does a simple SOL transfer use?"],
  ["qa","/qa/solana-cpi-compute-units-shared-caller-budget","Do CPI calls get their own compute unit budget?"],
  ["qa","/qa/solana-jupiter-swap-api-dynamic-slippage-report","What is dynamicSlippageReport in the Jupiter quote API?"],
  ["qa","/qa/solana-jupiter-swap-instructions-endpoint-manual-build","How do I use Jupiter's /swap-instructions endpoint?"],
  ["qa","/qa/solana-jupiter-swap-wrapandunwrapsol-false","What does wrapAndUnwrapSol: false do in Jupiter swaps?"],
  ["qa","/qa/solana-jupiter-swap-maxaccounts-param","How does the maxAccounts parameter in Jupiter swaps work?"],
  ["qa","/qa/solana-jupiter-swap-destinationtokenaccount","How do I send Jupiter swap output to a specific token account?"],
  ["qa","/qa/solana-jupiter-swap-compute-unit-price-micro-lamports","What does computeUnitPriceMicroLamports do in Jupiter swaps?"],
  ["qa","/qa/solana-jupiter-swap-jito-tip-transaction","How do I add a Jito tip to a Jupiter swap transaction?"],
  ["qa","/qa/solana-jupiter-token-api-v2-search","How do I search tokens with the Jupiter Token API v2?"],
  ["qa","/qa/solana-jupiter-price-api-showextrainfo","What does showExtraInfo add to the Jupiter Price API v3?"],
  ["qa","/qa/solana-jupiter-swapresponse-base64-versioned-tx","How do I decode and sign the Jupiter swapTransaction?"],
  ["qa","/qa/solana-jupiter-quote-routeplan-feeamount","What is feeAmount in each Jupiter routePlan leg?"],
  ["qa","/qa/solana-jupiter-swap-api-tokenledger-param","What is the tokenLedger parameter in the Jupiter swap API?"],
  ["qa","/qa/solana-jupiter-limit-order-expiry-time","How does expiry work on Jupiter limit orders?"],
  ["qa","/qa/solana-jupiter-perps-jlp-pool-token","What is JLP in Jupiter Perps and how does it earn?"],
  ["qa","/qa/solana-raydium-amm-v4-pool-pda-seeds","How is a Raydium AMM v4 pool address derived from its seeds?"],
  ["qa","/qa/solana-raydium-clmm-tick-array-initialization","How and when are Raydium CLMM tick arrays initialized?"],
  ["qa","/qa/solana-raydium-clmm-swap-v2-instruction","What is Raydium CLMM swap_v2 and how is it different from swap?"],
  ["qa","/qa/solana-raydium-clmm-observation-account","What does the observation account hold in Raydium CLMM?"],
  ["qa","/qa/solana-raydium-remove-liquidity-slippage-min-amount","How do I set slippage on Raydium remove liquidity instructions?"],
  ["qa","/qa/solana-raydium-burn-lp-tokens-remove-liquidity","How do Raydium LP tokens map to removing liquidity?"],
  ["qa","/qa/solana-raydium-cpmm-pool-observation","What is the observation account in a Raydium CPMM pool?"],
  ["qa","/qa/solana-raydium-farm-reward-emission-rate","How do Raydium farm reward emission rates work?"],
  ["qa","/qa/solana-raydium-sdk-load-pool-keys","How do I load Raydium pool data with the Raydium SDK?"],
  ["qa","/qa/solana-raydium-clmm-position-tick-spacing-multiple","Why must Raydium CLMM position ticks be multiples of tick spacing?"],
  ["qa","/qa/solana-orca-whirlpool-position-bundle","What is a Whirlpool position bundle on Orca?"],
  ["qa","/qa/solana-orca-whirlpool-init-tick-array","When do I need initTickArray on an Orca Whirlpool?"],
  ["qa","/qa/solana-orca-whirlpool-other-amount-threshold","What is otherAmountThreshold in an Orca Whirlpool swap?"],
  ["qa","/qa/solana-orca-whirlpool-sqrt-price-limit","How do I set sqrtPriceLimit in an Orca Whirlpool swap?"],
  ["qa","/qa/solana-orca-whirlpool-deposit-token-max-slippage","How do tokenMaxA and tokenMaxB work in an Orca Whirlpool deposit?"],
  ["qa","/qa/solana-orca-whirlpool-reward-emissions","How are Orca Whirlpool reward emissions tracked per position?"],
  ["qa","/qa/solana-orca-whirlpool-tick-spacing-price-range","How does tick spacing affect an Orca Whirlpool price range?"],
  ["qa","/qa/solana-orca-whirlpool-pool-account-layout","How do I read an Orca Whirlpool account's state layout?"],
  ["qa","/qa/solana-orca-whirlpool-fee-tier-config","Where are Orca Whirlpool fee tiers configured?"],
  ["qa","/qa/solana-orca-whirlpool-swap-estimate-instruction","How do I simulate an Orca Whirlpool swap before sending it?"],
  ["qa","/qa/solana-meteora-dlmm-bin-array-bitmap","How do DLMM bin arrays and their bitmap work?"],
  ["qa","/qa/solana-meteora-dlmm-swap2-instruction","What is the swap2 instruction in Meteora DLMM?"],
  ["qa","/qa/solana-meteora-dlmm-variable-parameters","What are variable parameters in a Meteora DLMM pool?"],
  ["qa","/qa/solana-meteora-dlmm-close-position-rent","How do I close a Meteora DLMM position and reclaim rent?"],
  ["qa","/qa/solana-meteora-dlmm-initialize-position-bin-range","How do I choose the bin range when opening a Meteora DLMM position?"],
  ["qa","/qa/solana-meteora-dlmm-claim-position-fee","How do I claim fees from a Meteora DLMM position?"],
  ["qa","/qa/solana-meteora-dbc-creator-fee","Who earns creator fees on a Meteora Dynamic Bonding Curve token?"],
  ["qa","/qa/solana-meteora-dlmm-swap-allow-partial-fill","What does allowPartialFill do in a Meteora DLMM swap?"],
  ["qa","/qa/solana-meteora-dlmm-position-width","What is the maximum width of a Meteora DLMM position?"],
  ["qa","/qa/solana-meteora-dlmm-lock-release-points","What are lock release points in a Meteora DLMM position?"],
  ["qa","/qa/solana-drift-initialize-user-account","How do I create a Drift user account and deposit?"],
  ["qa","/qa/solana-drift-deposit-collateral-instruction","Why is my Drift deposit not credited to my margin?"],
  ["qa","/qa/solana-drift-order-types-oracle-limit","What order types does Drift support (market, limit, oracle, trigger)?"],
  ["qa","/qa/solana-drift-reduce-only-order","How does a reduce-only order work on Drift?"],
  ["qa","/qa/solana-drift-collateral-asset-weight","What is asset weight in Drift collateral calculations?"],
  ["qa","/qa/solana-drift-maintenance-margin-ratio","What is Drift's maintenance margin ratio and when does liquidation start?"],
  ["qa","/qa/solana-drift-funding-rate-hour-update","How often does Drift update its funding rate?"],
  ["qa","/qa/solana-drift-spot-swap-instruction","How does a spot swap work on Drift?"],
  ["qa","/qa/solana-kamino-lend-init-obligation","What is a Kamino Lend obligation account and how do I create one?"],
  ["qa","/qa/solana-kamino-lend-refresh-obligation-reserve","Why does Kamino Lend ask me to refresh reserves before borrowing?"],
  ["qa","/qa/solana-kamino-lend-liquidate-obligation-steps","How does liquidating an unhealthy Kamino Lend obligation work?"],
  ["qa","/qa/solana-kamino-lend-elevation-group-ltv","What is an elevation group in Kamino Lend?"],
  ["qa","/qa/solana-kamino-lend-borrow-rate-curve","How is the Kamino Lend borrow rate determined?"],
  ["qa","/qa/solana-kamino-lend-reserve-liquidity-supply","What is liquidity_supply and liquidity_available in a Kamino reserve?"],
  ["qa","/qa/solana-kamino-vault-withdraw-shares","How do Kamino Vault withdrawals convert shares to tokens?"],
  ["qa","/qa/solana-kamino-multiply-leverage-math","How does leverage work in Kamino Multiply?"],
  ["qa","/qa/solana-jito-bundle-max-5-transactions","How many transactions can a Jito bundle contain?"],
  ["qa","/qa/solana-jito-bundle-atomic-all-or-nothing","Is a Jito bundle atomic if one transaction fails?"],
  ["qa","/qa/solana-jito-sendbundle-auth-uuid","How does Jito Block Engine authentication work for sendBundle?"],
  ["qa","/qa/solana-jito-tip-account-one-of-eight","Which account should receive a Jito tip and how do I check the list?"],
  ["qa","/qa/solana-jito-getinflightbundlestatuses","How do I check whether a Jito bundle landed?"],
  ["qa","/qa/solana-jito-block-engine-rate-limit-429","Why is Jito's block engine returning 429 rate limits?"],
  ["qa","/qa/solana-jito-bundle-tip-must-be-in-bundle","Why did my Jito bundle get dropped even though I sent a tip?"],
  ["qa","/qa/solana-sandwich-attack-how-it-works","How does a sandwich attack work on Solana?"],
  ["qa","/qa/solana-sandwich-detection-inner-instructions","How do I detect a sandwich attack in Solana transaction data?"],
  ["qa","/qa/solana-mev-backrun-arbitrage-bundle","How does a backrun arbitrage bundle work on Solana?"],
  ["qa","/qa/solana-mev-protection-rpc-endpoint","How do MEV-protected RPC endpoints protect a swap on Solana?"],
  ["qa","/qa/solana-leader-slot-jito-auction-window","How long does the Jito bundle auction last for a slot?"],
  ["qa","/qa/solana-mev-extractors-jito-searchers","Who are searchers and validators in Jito's MEV model?"],
  ["qa","/qa/solana-sandwich-profit-formula","How is the profit of a sandwich attack calculated?"],
  ["qa","/qa/solana-jupiter-price-api-v3-vs-v2-deprecated","Why is the Jupiter Price API v2 no longer working?"],
  ["qa","/qa/solana-slippage-tolerance-formula-minimum-received","How do I calculate minimum received from a slippage tolerance?"],
  ["qa","/qa/solana-price-impact-vs-slippage-difference","What is the difference between price impact and slippage?"],
  ["qa","/qa/solana-price-impact-formula-swap","How is price impact calculated for a constant-product swap?"],
  ["qa","/qa/solana-constant-product-fee-invariant-k","How do swap fees change the x*y=k invariant over time?"],
  ["qa","/qa/solana-clmm-tick-price-1-0001","How do I convert between a CLMM tick and a price?"],
  ["qa","/qa/solana-clmm-sqrtpricex96-decode","How do I decode sqrtPriceX96 into a CLMM price?"],
  ["qa","/qa/solana-clmm-fee-growth-inside-outside","What are fee growth inside and outside in a CLMM position?"],
  ["qa","/qa/solana-clmm-range-order-liquidity","How does liquidity in a CLMM range behave like a limit order?"],
  ["qa","/qa/solana-dlmm-bin-price-formula","How is a Meteora DLMM bin price calculated from the bin id?"],
  ["qa","/qa/solana-dlmm-bin-step-vs-fee","How is the bin step different from the DLMM swap fee?"],
  ["qa","/qa/solana-lp-round-trip-loss-formula","How do I calculate the round-trip loss of a swap through a pool?"],
  ["qa","/qa/solana-pool-tvl-vs-liquidity-depth","Why is TVL not the same as liquidity depth in a pool?"],
  ["qa","/qa/solana-liquidity-utilization-swap","What does liquidity utilization mean for a DEX pool?"],
  ["qa","/qa/solana-oracle-twap-onchain-amm","How does a CLMM's on-chain oracle compute TWAP?"],
  ["qa","/qa/solana-amm-fee-apr-calculation","How do I calculate LP fee APR for an AMM pool?"],
  ["qa","/qa/solana-slippage-bps-10000-meaning","What does slippage in basis points (10,000) mean?"],
  ["qa","/qa/solana-swap-min-out-zero-risk","Why is setting the swap minimum output to zero dangerous?"],
  ["qa","/qa/solana-lp-position-fee-apr-compound","Should LP fees be compounded by adding to the position or claimed?"],
  ["qa","/qa/solana-clmm-liquidity-to-amounts","How do I convert CLMM liquidity to token amounts?"],
  ["qa","/qa/solana-dlmm-fee-calculation","How are fees calculated for a Meteora DLMM swap?"],
  ["qa","/qa/solana-clmm-position-fee-owed-calculation","How do I calculate fees owed to a CLMM position?"],
  ["qa","/qa/solana-pool-invariant-constant-product-lp-mint","How many LP tokens are minted when I add liquidity to a constant-product pool?"],
  ["qa","/qa/solana-jupiter-dca-in-amount-per-cycle","How is the per-cycle amount set in a Jupiter DCA order?"],
  ["qa","/qa/solana-jupiter-limit-order-making-amount-decimals","Why is my Jupiter limit order price wrong (makingAmount decimals)?"],
  ["qa","/qa/solana-jupiter-swap-api-slippage-vs-priority","Are slippage and priority fee separate settings in the Jupiter swap API?"],
  ["qa","/qa/solana-pumpfun-bonding-curve-initial-virtual-reserves","What are the initial virtual token and SOL reserves on a pump.fun bonding curve?"],
  ["qa","/qa/solana-pumpfun-buy-instruction-accounts","What accounts does a pump.fun buy instruction require?"],
  ["qa","/qa/solana-pumpfun-sell-instruction-accounts","What accounts does a pump.fun sell instruction require?"],
  ["qa","/qa/solana-pumpfun-buy-amount-maxsolcost","How do amount and maxSolCost work in a pump.fun buy?"],
  ["qa","/qa/solana-pumpfun-sell-solamount-mintokensout","How do amount and minSolOutput work in a pump.fun sell?"],
  ["qa","/qa/solana-pumpfun-create-instruction-args-uri","What arguments does the pump.fun create instruction take?"],
  ["qa","/qa/solana-pumpfun-bonding-curve-pda-seeds","How is the pump.fun bonding curve account address derived?"],
  ["qa","/qa/solana-pumpfun-associated-bonding-curve-ata","What is the associated bonding curve token account on pump.fun?"],
  ["qa","/qa/solana-pumpfun-global-account-fee-basis-points","What does the pump.fun global account store?"],
  ["qa","/qa/solana-pumpfun-fee-recipient-account","Why must a pump.fun trade pass the fee recipient account?"],
  ["qa","/qa/solana-pumpfun-complete-flag-migration-trigger","What does the complete flag mean on a pump.fun bonding curve?"],
  ["qa","/qa/solana-pumpfun-trade-event-decoding","How do I decode a pump.fun TradeEvent from transaction logs?"],
  ["qa","/qa/solana-pumpfun-price-from-virtual-reserves","How do I calculate the pump.fun token price from the virtual reserves?"],
  ["qa","/qa/solana-pumpfun-market-cap-formula","How do I compute a pump.fun token's market cap from its price?"],
  ["qa","/qa/solana-pumpfun-dev-buy-same-transaction","How does a pump.fun dev buy in the same transaction work?"],
  ["qa","/qa/solana-pumpfun-mint-authority-bonding-curve-pda","Who holds the mint authority on a pump.fun token?"],
  ["qa","/qa/solana-pumpfun-token-program-spl-not-token-2022","Does pump.fun use the classic SPL Token program or Token-2022?"],
  ["qa","/qa/solana-pumpfun-creator-fee-claim-instruction","How do I claim pump.fun creator fees?"],
  ["qa","/qa/solana-pumpfun-sell-after-migration-pumpswap","How do I sell a pump.fun token after it migrates to PumpSwap?"],
  ["qa","/qa/solana-letsbonk-migrate-meteora-damm-pool","Where does a LetsBonk token go after graduation?"],
  ["qa","/qa/solana-moonshot-migrate-raydium-pool","What happens when a Moonshot token fills its bonding curve?"],
  ["qa","/qa/solana-raydium-launchlab-pool-state","What does a Raydium LaunchLab pool state store?"],
  ["qa","/qa/solana-raydium-launchlab-curve-types","Which bonding curve types does Raydium LaunchLab support?"],
  ["qa","/qa/solana-meteora-dbc-virtual-pool-migration","What triggers migration on a Meteora Dynamic Bonding Curve pool?"],
  ["qa","/qa/solana-meteora-dbc-partner-config","What does a Meteora DBC partner config control?"],
  ["qa","/qa/solana-rugcheck-api-report-summary","How do I read a RugCheck API summary report for a token?"],
  ["qa","/qa/solana-rugcheck-risks-array-levels","What do the risk levels in RugCheck's risks array mean?"],
  ["qa","/qa/solana-rugcheck-mint-authority-null-check","How do I check whether a Solana token's mint authority is revoked?"],
  ["qa","/qa/solana-rugcheck-freeze-authority-null-check","How do I check the freeze authority on a Solana token?"],
  ["qa","/qa/solana-rugcheck-top-holders-insider-field","What does the insider flag on RugCheck top holders mean?"],
  ["qa","/qa/solana-rugcheck-graph-insiders-detected","What is graphInsidersDetected in a RugCheck report?"],
  ["qa","/qa/solana-rugcheck-lp-locked-pct-lockers","What does lpLockedPct mean in a RugCheck report?"],
  ["qa","/qa/solana-rugcheck-transfer-fee-check","How does RugCheck flag a token transfer fee?"],
  ["qa","/qa/solana-rugcheck-mutable-metadata-flag","What does mutable metadata mean on a Solana token?"],
  ["qa","/qa/solana-rugcheck-creator-balance-check","Why does the creator's token balance matter in a rug check?"],
  ["qa","/qa/solana-rugcheck-score-weights","How is the RugCheck score computed?"],
  ["qa","/qa/solana-bubblemaps-bubble-size-holder-balance","What does bubble size mean on a Bubblemaps token map?"],
  ["qa","/qa/solana-bubblemaps-links-funding-transactions","What do the links between bubbles on Bubblemaps represent?"],
  ["qa","/qa/solana-bubblemaps-transfer-vs-funding-mode","What is the difference between Transfer and Funding mode on Bubblemaps?"],
  ["qa","/qa/solana-bubblemaps-magic-nodes-explained","What are the highlighted (magic) nodes on Bubblemaps?"],
  ["qa","/qa/solana-bubblemaps-cluster-percentage-supply","How is the connected cluster percentage on Bubblemaps calculated?"],
  ["qa","/qa/solana-bubblemaps-connected-wallets-detection","How does Bubblemaps detect wallets controlled by the same person?"],
  ["qa","/qa/solana-bubblemaps-exchange-wallet-hidden-links","Why do some wallets look unlinked on Bubblemaps when they might be related?"],
  ["qa","/qa/solana-bubblemaps-solana-token-map","How do I read a Solana SPL token's map on Bubblemaps?"],
  ["qa","/qa/solana-bundled-launch-create-buy-same-slot","What is a bundled token launch on Solana?"],
  ["qa","/qa/solana-detecting-same-block-buyers","How do I find wallets that bought a token in the same slot as its launch?"],
  ["qa","/qa/solana-fresh-wallet-funding-source-cluster","How do I trace a cluster of fresh wallets to one funding source?"],
  ["qa","/qa/solana-sniper-wallet-identify-first-buyers","How do I identify sniper wallets on a new Solana token?"],
  ["qa","/qa/solana-insider-share-calculation-first-slots","How do I calculate insider share from the first slots of a token launch?"],
  ["qa","/qa/solana-bundle-wallet-balance-sell-risk","How do I estimate the sell risk from bundled wallets?"],
  ["qa","/qa/solana-jito-bundle-launch-buy-detection","How do I detect a Jito bundle launch on a Solana token?"],
  ["qa","/qa/solana-launch-buyer-count-vs-holders","Why can a token show thousands of buyers but few real holders?"],
  ["qa","/qa/solana-verify-lp-burned-largest-accounts","How do I verify that a Solana pool's LP tokens are actually burned?"],
  ["qa","/qa/solana-lp-lock-vs-burn-difference","Is locked liquidity as safe as burned liquidity?"],
  ["qa","/qa/solana-lp-lock-unlock-date-check","How do I check when locked liquidity unlocks on Solana?"],
  ["qa","/qa/solana-remove-liquidity-pool-drained","What happens to a token's price when liquidity is removed from a Solana pool?"],
  ["qa","/qa/solana-pool-sol-vault-balance-check","How do I read a Solana pool's SOL and token reserves directly?"],
  ["qa","/qa/solana-lp-mint-supply-zero-meaning","What does it mean if a pool's LP mint supply is zero?"],
  ["qa","/qa/solana-dexscreener-liquidity-vs-fdv","What do liquidity and FDV mean on a DexScreener pair?"],
  ["qa","/qa/solana-dexscreener-pair-created-at-age","How do I find a new Solana pair's age on DexScreener?"],
  ["qa","/qa/solana-dexscreener-pairs-api","What fields does the DexScreener pairs API return for a Solana token?"],
  ["qa","/qa/solana-dexscreener-token-profile-update","How do I update a token's profile on DexScreener?"],
  ["qa","/qa/solana-new-pool-first-buy-price-impact","Why does the first buy in a new Solana pool get a bad price?"],
  ["qa","/qa/solana-pool-lp-token-holders-concentration","How concentrated can a pool's LP token holders be?"],
  ["qa","/qa/solana-honeypot-test-simulate-sell","How do I test whether a Solana token is a honeypot before buying?"],
  ["qa","/qa/solana-token-2022-permanent-delegate-check","How do I check for a Token-2022 permanent delegate on a token?"],
  ["qa","/qa/solana-token-2022-transfer-hook-mint-check","What is a Token-2022 transfer hook and why is it risky?"],
  ["qa","/qa/solana-token-2022-pausable-mint-check","How do I check whether a Token-2022 mint can be paused?"],
  ["qa","/qa/solana-metadata-update-authority-check","Who can change a Solana token's metadata and how do I check?"],
  ["qa","/qa/solana-token-account-close-authority-risk","What is a token account's close authority and why does it matter?"],
  ["qa","/qa/solana-token-total-supply-mismatch-rug","Why does a mismatch between total supply and circulating supply matter?"],
  ["qa","/qa/solana-token-liquidity-to-market-cap-ratio","What liquidity-to-market-cap ratio is normal for a Solana token?"],
  ["qa","/qa/solana-freeze-authority-test-buy-sell","How can I test whether a token can freeze my account after I buy?"],
  ["qa","/qa/solana-token-authority-set-null-meaning","What does it mean when a token authority is set to null?"],
  ["qa","/qa/solana-delegated-token-approval-risk-scan","How do I scan my Solana wallet for risky token approvals?"],
  ["qa","/qa/solana-token-account-delegate-check","How do I check who is the delegate on my SPL token account?"],
  ["qa","/qa/solana-mint-authority-squads-multisig-risk","Is a multisig mint authority safe for a Solana token?"],
  ["qa","/qa/solana-token-holders-concentration-metric","How do I measure token holder concentration on Solana?"],
  ["qa","/qa/solana-token-simulate-buy-sell-roundtrip","How can I simulate a buy and sell round trip before trading a Solana token?"],
  ["qa","/qa/solana-token-vesting-unlock-dump-risk","How do token vesting unlocks create dump risk on Solana?"],
  ["qa","/qa/solana-token-rugcheck-vs-simulate-trade","Should I trust RugCheck or a live trade simulation more?"],
  ["qa","/qa/solana-token-immutable-owner-extension-check","What is the immutable owner extension on a Token-2022 account?"],
  ["qa","/qa/solana-token-2022-mint-close-authority-check","What does a Token-2022 mint close authority mean for holders?"],
  ["qa","/qa/solana-token-mint-to-top-holder-inflation","Can a token with an active mint authority inflate into one wallet?"],
  ["qa","/qa/solana-memecoin-slippage-setting-percent","What slippage should I set for a Solana memecoin trade?"],
  ["qa","/qa/solana-memecoin-priority-fee-setting-trade","How do I choose a priority fee for a memecoin trade on Solana?"],
  ["qa","/qa/solana-memecoin-jito-tip-snipe","How does a Jito tip help when sniping a Solana memecoin launch?"],
  ["qa","/qa/solana-memecoin-fee-route-compare","How do I compare swap fees across routes for a memecoin?"],
  ["qa","/qa/solana-memecoin-round-trip-tax-cost","What is the real cost of a memecoin round trip (buy then sell)?"],
  ["qa","/qa/solana-memecoin-price-difference-wallets","Why does the same memecoin show different prices in different wallets?"],
  ["qa","/qa/solana-memecoin-limit-order-no-trigger","Why didn't my Jupiter limit order on a memecoin trigger?"],
  ["qa","/qa/solana-memecoin-dca-memecoin","Does DCA work for a new memecoin on Solana?"],
  ["qa","/qa/solana-memecoin-buy-tax-token","How do I know if a memecoin has a buy or sell tax?"],
  ["qa","/qa/solana-memecoin-sell-into-bonding-curve","What happens when everyone sells into a bonding curve?"],
  ["qa","/qa/solana-memecoin-snipe-first-block-slippage","Why do launch snipes often fail with slippage errors?"],
  ["qa","/qa/solana-memecoin-liquidity-migration-buy","Should I buy a memecoin before or after its liquidity migrates?"],
  ["qa","/qa/solana-memecoin-wash-volume-detection","How do I detect wash trading volume on a Solana memecoin?"],
  ["qa","/qa/solana-memecoin-holder-count-vs-price","Why is the holder count rising while the memecoin price is falling?"],
  ["qa","/qa/solana-memecoin-copy-trade-follow-risk","What are the risks of copy trading a Solana memecoin wallet?"],
  ["qa","/qa/solana-memecoin-token-age-filter","How do I filter Solana memecoins by token age?"],
  ["qa","/qa/crypto-arbitrum-l1-data-cost-gas-per-byte","How does Arbitrum charge for L1 data and how is the fee calculated?"],
  ["qa","/qa/crypto-arbitrum-timeboost-auction","What is Arbitrum Timeboost and how does it affect transaction ordering?"],
  ["qa","/qa/crypto-arbitrum-retryable-ticket-redeem","How do I redeem an Arbitrum retryable ticket that failed to auto-redeem?"],
  ["qa","/qa/crypto-arbitrum-outbox-execute-transaction","How do I finalize an Arbitrum withdrawal with the Outbox?"],
  ["qa","/qa/crypto-arbitrum-nova-data-availability-committee","What is Arbitrum Nova's Data Availability Committee?"],
  ["qa","/qa/crypto-arbitrum-stylus-wasm-contract-gas","How does Arbitrum Stylus change gas costs for contract developers?"],
  ["qa","/qa/crypto-arbitrum-deposit-alias-l1-address","Why do Arbitrum deposits from an L1 contract show an aliased L2 sender address?"],
  ["qa","/qa/crypto-arbitrum-block-number-vs-l1-block","Why is the block number on Arbitrum different from Ethereum's?"],
  ["qa","/qa/crypto-arbitrum-gas-price-floor-arbos","What sets the minimum gas price on Arbitrum?"],
  ["qa","/qa/crypto-arbitrum-receipt-l1-block-number","Why is my Arbitrum transaction receipt missing or not final?"],
  ["qa","/qa/crypto-arbitrum-eth-deposit-how-long","How long does an ETH deposit from Ethereum to Arbitrum take?"],
  ["qa","/qa/crypto-arbitrum-arbos-upgrade-effect","How does an ArbOS upgrade change fees or behavior on Arbitrum?"],
  ["qa","/qa/crypto-arbitrum-sequencer-feed-inbox","How does the Arbitrum sequencer order transactions and post them to Ethereum?"],
  ["qa","/qa/crypto-arbitrum-token-deposit-wrong-network","I sent a token from Ethereum to Arbitrum with the wrong bridge — can I recover it?"],
  ["qa","/qa/crypto-arbitrum-withdraw-eth-vs-token-difference","Does withdrawing an ERC-20 from Arbitrum to Ethereum take the same time as ETH?"],
  ["qa","/qa/crypto-base-op-stack-deposit-transaction-type","What is the deposit transaction type 0x7e on Base and Optimism?"],
  ["qa","/qa/crypto-base-l1-fee-component-gas","Why is there an extra L1 fee on Base transactions?"],
  ["qa","/qa/crypto-base-block-time-2-seconds","What is Base's block time and why do confirmations feel instant?"],
  ["qa","/qa/crypto-base-sequencer-fee-vault","Where do Base's transaction fees go?"],
  ["qa","/qa/crypto-base-native-usdc-vs-bridged-usdc","What is the difference between native USDC and bridged USDC on Base?"],
  ["qa","/qa/crypto-base-cdp-paymaster-usdc-gas","How does a Base paymaster let users pay gas in USDC or get sponsored?"],
  ["qa","/qa/crypto-base-coinbase-smart-wallet-passkey-address","How does a Coinbase Smart Wallet address relate to my passkey?"],
  ["qa","/qa/crypto-base-withdrawal-prove-finalize-fault-proof","What are the prove and finalize steps for a Base withdrawal?"],
  ["qa","/qa/crypto-base-deposit-eth-from-l1-portal","How do I deposit ETH from Ethereum to Base directly?"],
  ["qa","/qa/crypto-base-chain-id-rpc-network-settings","What network settings do I need to add Base to a wallet?"],
  ["qa","/qa/crypto-base-bridged-token-withdraw-l1-gateway","Why can't I withdraw a token from Base to Ethereum with the standard bridge?"],
  ["qa","/qa/crypto-base-coinbase-exchange-withdrawal-eth","I withdrew ETH from Coinbase to Base — where did it go?"],
  ["qa","/qa/crypto-optimism-gaspriceoracle-l1-fee-precompile","How do I calculate the L1 data fee on Optimism with the GasPriceOracle?"],
  ["qa","/qa/crypto-optimism-sequencer-batch-submission","How does the Optimism sequencer submit batches to Ethereum?"],
  ["qa","/qa/crypto-optimism-fault-proof-dispute-game","What is a fault proof dispute game on Optimism?"],
  ["qa","/qa/crypto-optimism-l2-to-l1-message-cross-tx","How do I send a message from Optimism to Ethereum using the CrossDomainMessenger?"],
  ["qa","/qa/crypto-optimism-withdrawal-finalize-after-proven","How do I finalize an Optimism withdrawal after proving it?"],
  ["qa","/qa/crypto-optimism-deposit-erc20-standard-bridge","How do I deposit an ERC-20 token from Ethereum to Optimism?"],
  ["qa","/qa/crypto-optimism-l1block-number-predeploy","How do I read the latest L1 block number inside an Optimism contract?"],
  ["qa","/qa/crypto-optimism-block-explorer-etherscan","Which block explorer shows Optimism transactions and their L1 batch?"],
  ["qa","/qa/crypto-optimism-superchain-shared-sequencer","What is the Optimism Superchain and how do its chains relate?"],
  ["qa","/qa/crypto-optimism-l2-base-fee-burn","Is the L2 base fee burned on Optimism?"],
  ["qa","/qa/crypto-scroll-bytecode-evm-compatibility","Does Scroll require special compilation like zkSync Era?"],
  ["qa","/qa/crypto-scroll-bridge-claim-message-proof","How do I claim a Scroll withdrawal on Ethereum?"],
  ["qa","/qa/crypto-scroll-block-time-finality","What is Scroll's block time and when is a transaction final?"],
  ["qa","/qa/crypto-scroll-gas-fee-estimation-l1-fee","How is the gas fee calculated on Scroll and why is it higher than expected?"],
  ["qa","/qa/crypto-scroll-bridge-eth-deposit-time","How long does a deposit from Ethereum to Scroll take?"],
  ["qa","/qa/crypto-scroll-same-address-l1-l2","Is my Ethereum address the same on Scroll?"],
  ["qa","/qa/crypto-scroll-zk-prover-batch-finality","What is a zk proof batch on Scroll and when is it finalized?"],
  ["qa","/qa/crypto-scroll-message-passing-l2-to-l1-contract","How do contracts pass messages from Scroll back to Ethereum?"],
  ["qa","/qa/crypto-zksync-era-native-account-abstraction","How does native account abstraction work on zkSync Era?"],
  ["qa","/qa/crypto-zksync-era-zksolc-compiler-difference","Why does zkSync Era need a different compiler (zksolc)?"],
  ["qa","/qa/crypto-zksync-era-withdrawal-finalize-l1","How do I finalize a zkSync Era withdrawal on Ethereum?"],
  ["qa","/qa/crypto-zksync-era-approval-based-paymaster","What is an approval-based paymaster input on zkSync Era?"],
  ["qa","/qa/crypto-zksync-era-bootloader-system-contracts","What are the bootloader and system contracts on zkSync Era?"],
  ["qa","/qa/crypto-zksync-era-fee-estimation-failed-causes","Why does fee estimation fail on zkSync Era?"],
  ["qa","/qa/crypto-zksync-era-transaction-type-113","What is zkSync Era's transaction type 113?"],
  ["qa","/qa/crypto-zksync-era-contract-deploy-create2-address","How is a contract address derived on zkSync Era?"],
  ["qa","/qa/crypto-zksync-era-batch-commit-prove-execute","What are the commit, prove and execute phases of a zkSync batch?"],
  ["qa","/qa/crypto-zksync-era-pubdata-gas-limit","What is gasPerPubdataByteLimit on zkSync Era?"],
  ["qa","/qa/crypto-eip-4844-blob-versioned-hash","How is a blob's versioned hash computed (EIP-4844)?"],
  ["qa","/qa/crypto-eip-4844-type-3-blob-transaction-fields","What fields does an EIP-4844 blob transaction (type 3) contain?"],
  ["qa","/qa/crypto-eip-4844-kzg-proof-verify","How does KZG proof verification work for EIP-4844 blobs?"],
  ["qa","/qa/crypto-eip-4844-kzg-trusted-setup-ceremony","Where does the KZG trusted setup for blobs come from?"],
  ["qa","/qa/crypto-eip-4844-blob-gas-vs-execution-gas","How is blob gas different from execution gas in EIP-4844?"],
  ["qa","/qa/crypto-eip-4844-blob-calldata-cost-comparison","Are blobs cheaper than calldata for posting L2 data?"],
  ["qa","/qa/crypto-eip-4844-blob-tx-replacement-rbf","Can a blob transaction be replaced or sped up?"],
  ["qa","/qa/crypto-eip-4844-blob-beacon-api-download","How do I download a blob's data from a beacon node?"],
  ["qa","/qa/crypto-eip-1559-optimal-priority-fee-estimation","How do I estimate maxPriorityFeePerGas for an Ethereum transaction?"],
  ["qa","/qa/crypto-eip-3529-gas-refund-cap-20-percent","How does the EIP-3529 gas refund cap work?"],
  ["qa","/qa/crypto-eip-2200-sstore-gas-20000","How much gas does SSTORE cost after EIP-2200 and EIP-2929?"],
  ["qa","/qa/crypto-eip-6780-selfdestruct-same-transaction","What changed in SELFDESTRUCT with EIP-6780?"],
  ["qa","/qa/crypto-eip-2929-cold-warm-access-gas","What are cold and warm access costs in EIP-2929?"],
  ["qa","/qa/crypto-eip-3860-initcode-gas-limit","What is the initcode limit and gas cost in EIP-3860?"],
  ["qa","/qa/crypto-eth-maxfee-priority-fee-set-method","How should I set maxFeePerGas and maxPriorityFeePerGas together?"],
  ["qa","/qa/crypto-eth-replacement-fee-bump-10-percent","How much must I bump the fee to replace a stuck Ethereum transaction?"],
  ["qa","/qa/crypto-eth-access-list-eip-2930-savings","When does an EIP-2930 access list save gas on Ethereum?"],
  ["qa","/qa/crypto-eth-base-fee-increase-12-5-percent","How much can Ethereum's base fee change in one block?"],
  ["qa","/qa/crypto-eth-transaction-stuck-low-gas-limit","Why is my Ethereum transaction stuck even with a high gas price?"],
  ["qa","/qa/crypto-erc-4337-bundler-rpc-endpoints","Which RPC methods does an ERC-4337 bundler expose?"],
  ["qa","/qa/crypto-erc-4337-v0-7-vs-v0-6-useroperation","What changed between EntryPoint v0.6 and v0.7 UserOperations?"],
  ["qa","/qa/crypto-erc-4337-useroperation-fields-explained","What are the UserOperation fields and what does each control?"],
  ["qa","/qa/crypto-erc-4337-account-factory-salt-create2","How does an ERC-4337 account factory use a salt to set the account address?"],
  ["qa","/qa/crypto-erc-4337-paymaster-erc20-fee","How does an ERC-4337 paymaster accept fees in an ERC-20 token?"],
  ["qa","/qa/crypto-erc-4337-signature-aggregator","What is a signature aggregator in ERC-4337?"],
  ["qa","/qa/crypto-erc-4337-bundler-validation-rules-7562","What are the ERC-7562 bundler validation rules?"],
  ["qa","/qa/crypto-erc-4337-nonce-key-2d","How does the 2D nonce work in EntryPoint v0.7?"],
  ["qa","/qa/crypto-erc-4337-prefund-missingaccountfunds","What is missingAccountFunds in ERC-4337 validation?"],
  ["qa","/qa/crypto-erc-4337-simulate-validation-vs-simulatehandleop","How do I simulate a UserOperation validation before sending it?"],
  ["qa","/qa/crypto-erc-4337-entrypoint-deposit-withdraw","How do I deposit to or withdraw from an ERC-4337 EntryPoint?"],
  ["qa","/qa/crypto-erc-4337-aa32-paymaster-expired","Why do I get ERC-4337 error AA32 paymaster expired or not due?"],
  ["qa","/qa/crypto-eth-block-gas-limit-target-30m","What is the block gas limit and the EIP-1559 target on Ethereum?"],
  ["qa","/qa/crypto-eth-gas-estimate-add-margin","Should I add a margin to estimateGas before setting the gas limit?"],
  ["qa","/qa/crypto-bridge-canonical-vs-third-party-token","Is a canonically bridged token the same as a third-party bridged token?"],
  ["qa","/qa/crypto-bridge-approval-revoke-after-bridge","Do I need to revoke token approvals after using a bridge?"],
  ["qa","/qa/crypto-bridge-layerzero-oft-dvn-nonce","How does LayerZero's DVN and nonce system verify a cross-chain message?"],
  ["qa","/qa/crypto-bridge-wormhole-vaa-signed-unlock","How does a Wormhole VAA unlock tokens on the destination chain?"],
  ["qa","/qa/crypto-bridge-ccip-execute-revert-recovery","What happens when a Chainlink CCIP message reverts on the destination chain?"],
  ["qa","/qa/crypto-bridge-across-fill-deadline-expired","What does the fill deadline mean in an Across bridge deposit?"],
  ["qa","/qa/crypto-bridge-stargate-compose-message-fail","Why did my Stargate compose message fail on the destination?"],
  ["qa","/qa/crypto-bridge-debridge-dln-secret-reveal","How does deBridge DLN's secret and order cancellation work?"],
  ["qa","/qa/crypto-bridge-message-status-cross-chain-explorer","How do I check the status of a cross-chain bridge transfer when it seems stuck?"],
  ["qa","/qa/crypto-eth-calldata-batch-bloating-gas","Why does calldata size affect my Ethereum transaction fee so much?"],
  ["qa","/qa/crypto-eth-contract-creation-gas-intrinsic","What is the base gas cost to create an Ethereum contract?"],
  ["qa","/qa/crypto-eth-priority-fee-zero-base-fee-only","Can I send an Ethereum transaction with a zero priority fee?"],
  ["qa","/qa/crypto-btc-taproot-internal-key-tweak","How does the Taproot internal key tweak create the output key?"],
  ["qa","/qa/crypto-btc-taproot-key-path-spend-sighash","What is the default sighash for a Taproot key path spend?"],
  ["qa","/qa/crypto-btc-taproot-bech32m-address-format","Why do Taproot addresses start with bc1p and use bech32m?"],
  ["qa","/qa/crypto-btc-taproot-control-block-merkle","What is in a Taproot control block for a script path spend?"],
  ["qa","/qa/crypto-btc-taproot-annex-field","What is the annex in a Taproot witness?"],
  ["qa","/qa/crypto-btc-taproot-sigops-budget","How does the Taproot script sigops budget work?"],
  ["qa","/qa/crypto-btc-taproot-musig2-key-aggregation","How does MuSig2 aggregate keys for a Taproot multisig?"],
  ["qa","/qa/crypto-btc-taproot-witness-v1-version-byte","How does a Bitcoin node recognize a Taproot output from its scriptPubKey?"],
  ["qa","/qa/crypto-btc-segwit-p2wpkh-vs-p2sh-p2wpkh","What is the difference between P2WPKH and P2SH-P2WPKH addresses?"],
  ["qa","/qa/crypto-btc-segwit-p2wsh-script-hash","How does P2WSH commit to a witness script?"],
  ["qa","/qa/crypto-btc-segwit-witness-discount-formula","How is SegWit witness discount calculated in transaction weight?"],
  ["qa","/qa/crypto-btc-segwit-malleability-wtxid-benefit","How does SegWit fix transaction malleability and what is wtxid?"],
  ["qa","/qa/crypto-btc-script-checksig-vs-checksigverify","What is the difference between OP_CHECKSIG and OP_CHECKSIGVERIFY?"],
  ["qa","/qa/crypto-btc-script-csv-cltv-relative-locktime","What is the difference between CLTV and CSV in Bitcoin scripts?"],
  ["qa","/qa/crypto-btc-script-op-return-80-bytes","What is the OP_RETURN data limit and what is it used for?"],
  ["qa","/qa/crypto-btc-script-1-of-2-multisig-taproot","How do I build a 1-of-2 multisig in Taproot?"],
  ["qa","/qa/crypto-btc-script-miniscript-descriptor-policy","What does Miniscript add to Bitcoin script and descriptors?"],
  ["qa","/qa/crypto-btc-descriptor-p2tr-output-key","What does a tr() descriptor look like for a Taproot output?"],
  ["qa","/qa/crypto-btc-bip86-taproot-derivation-path","What derivation path do Taproot wallets use (BIP-86)?"],
  ["qa","/qa/crypto-btc-bip84-bip86-bip44-derivation-difference","Why do BIP-44, BIP-84 and BIP-86 give different Bitcoin addresses?"],
  ["qa","/qa/crypto-btc-utxo-receive-vs-change-chain","Why does my Bitcoin wallet use two different address chains (receive and change)?"],
  ["qa","/qa/crypto-btc-utxo-frozen-coin-control","What does freezing a coin (UTXO) in a Bitcoin wallet do?"],
  ["qa","/qa/crypto-btc-utxo-dust-threshold-by-script-type","What is the Bitcoin dust limit for P2PKH, P2WPKH and P2TR outputs?"],
  ["qa","/qa/crypto-btc-utxo-pending-change-cpfp","Can I spend the change output of an unconfirmed Bitcoin transaction?"],
  ["qa","/qa/crypto-btc-utxo-consolidation-timing","When is the best time to consolidate Bitcoin UTXOs?"],
  ["qa","/qa/crypto-btc-outpoint-txid-vout-explained","What is a transaction outpoint (txid and vout) in Bitcoin?"],
  ["qa","/qa/crypto-btc-fee-rate-vbytes-formula-inputs","How do I estimate a Bitcoin transaction fee from inputs, outputs and sat/vB?"],
  ["qa","/qa/crypto-btc-vsize-calc-overhead","Why does my Bitcoin transaction's virtual size differ from its byte size?"],
  ["qa","/qa/crypto-btc-rbf-bump-fee-rule-calculation","What fee does a Bitcoin RBF replacement need to pay?"],
  ["qa","/qa/crypto-btc-sequence-rbf-signal-0xfffffffd","How do I signal RBF in a Bitcoin transaction's nSequence?"],
  ["qa","/qa/crypto-btc-nlocktime-blockheight-vs-timestamp","Does nLockTime use a block height or a timestamp?"],
  ["qa","/qa/crypto-btc-bip68-relative-locktime-16bit","How does BIP-68 relative locktime encode a delay in nSequence?"],
  ["qa","/qa/crypto-btc-tx-standardness-100kvb-weight","What makes a Bitcoin transaction non-standard and refuse to relay?"],
  ["qa","/qa/crypto-btc-high-fee-transaction-not-confirming","Why is my high-fee Bitcoin transaction still unconfirmed?"],
  ["qa","/qa/crypto-btc-sendrawtransaction-maxfeerate-error","Why does sendrawtransaction reject my transaction with max feerate exceeded?"],
  ["qa","/qa/crypto-btc-bumpfee-wallet-rbf-command","How do I bump the fee of a stuck transaction in Bitcoin Core or a wallet?"],
  ["qa","/qa/crypto-btc-replacement-already-confirmed-error","Why can I not replace my Bitcoin transaction anymore?"],
  ["qa","/qa/crypto-btc-fee-sniping-wallet-locktime","What is fee sniping and why do wallets set nLockTime to the current block?"],
  ["qa","/qa/crypto-btc-batch-payout-many-outputs-fee","How much does a Bitcoin batch payout with many outputs cost?"],
  ["qa","/qa/crypto-btc-fee-estimation-economical-vs-fastest","How do Bitcoin fee estimators pick an economical vs fastest fee rate?"],
  ["qa","/qa/crypto-btc-ln-channel-capacity-local-remote-balance","What do channel capacity, local balance and remote balance mean in Lightning?"],
  ["qa","/qa/crypto-btc-ln-channel-funding-2of2-multisig","How is a Lightning channel funded on-chain?"],
  ["qa","/qa/crypto-btc-ln-bolt11-invoice-fields","What do the fields in a BOLT11 Lightning invoice mean?"],
  ["qa","/qa/crypto-btc-ln-rebalance-payment-fee","What does rebalancing a Lightning channel cost?"],
  ["qa","/qa/crypto-btc-ln-watchtower-setup","How does a Lightning watchtower protect my channel?"],
  ["qa","/qa/crypto-btc-ln-channel-splice","What is a Lightning channel splice and how does it work?"],
  ["qa","/qa/crypto-btc-ln-bolt12-offer","What is a BOLT12 offer and how is it different from a BOLT11 invoice?"],
  ["qa","/qa/crypto-btc-ln-channel-dust-limit","What happens to HTLCs below the Lightning dust limit?"],
  ["qa","/qa/crypto-btc-ln-holding-invoice-hodl","What is a Lightning hold (HODL) invoice?"],
  ["qa","/qa/crypto-btc-ln-mpp-multipart-payment","How does a multi-path payment (MPP) work in Lightning?"],
  ["qa","/qa/crypto-btc-ln-trampoline-routing","What is trampoline routing in Lightning?"],
  ["qa","/qa/crypto-btc-ln-keysend-tlv","How does keysend (spontaneous payment) work in Lightning?"],
  ["qa","/qa/crypto-btc-ln-channel-cooperative-close","What happens in a cooperative channel close?"],
  ["qa","/qa/crypto-btc-ln-penalty-transaction-breach","What is a breach (penalty) transaction in Lightning?"],
  ["qa","/qa/crypto-btc-ln-scb-static-channel-backup","What does a static channel backup (SCB) restore in Lightning?"],
  ["qa","/qa/crypto-btc-ln-onchain-sweep-delay-csv","Why does my force-closed Lightning balance take time to be spendable on-chain?"],
  ["qa","/qa/crypto-btc-ln-inbound-channel-fee-lsps","What is an inbound channel fee from a Lightning service provider (LSP)?"],
  ["qa","/qa/crypto-btc-ln-node-alias-peer-connect","How do I connect my Lightning node to a peer?"],
  ["qa","/qa/crypto-btc-ln-payment-failed-incorrect-or-unknown","What does Lightning payment failed with INCORRECT_PAYMENT_AMOUNT or UNKNOWN_PAYMENT_HASH mean?"],
  ["qa","/qa/crypto-btc-ln-max-payment-size-limit","Why does my Lightning payment fail for being over the maximum payment size?"],
  ["qa","/qa/crypto-btc-ordinals-content-type-text-html","How does an Ordinals inscription store its content type and data?"],
  ["qa","/qa/crypto-btc-ordinals-sat-rarity","What are sat rarity classifications in Ordinal Theory?"],
  ["qa","/qa/crypto-btc-ordinals-parent-child-provenance","What are parent and child inscriptions in Ordinals?"],
  ["qa","/qa/crypto-btc-ordinals-recursive-inscription","What is a recursive Ordinals inscription?"],
  ["qa","/qa/crypto-btc-ordinals-batch-inscription","Can one transaction contain several Ordinals inscriptions?"],
  ["qa","/qa/crypto-btc-ordinals-marketplace-escrow","How do Ordinals marketplaces handle escrow and sales?"],
  ["qa","/qa/crypto-btc-ordinals-utxo-postage-fee","How big is the UTXO output for an inscription and what fee does it need?"],
  ["qa","/qa/crypto-btc-runes-rune-name-reservation","How are Runes names reserved and shortened over time?"],
  ["qa","/qa/crypto-btc-runes-etching-terms-cap","What are the etching terms fields in a Runes runestone?"],
  ["qa","/qa/crypto-btc-runes-rune-id-block-txindex","How is a Rune ID formatted and derived?"],
  ["qa","/qa/crypto-btc-runes-supply-divisibility","How do divisibility and supply work for a Rune?"],
  ["qa","/qa/crypto-btc-runes-runestone-pointer-field","What does the pointer field do in a Runes runestone?"],
  ["qa","/qa/crypto-btc-runes-edicts-output-range","How do Runes edicts assign runes to outputs?"],
  ["qa","/qa/crypto-btc-runes-cenotaph-burn","What is a Runes cenotaph and why are runes burned?"],
  ["qa","/qa/crypto-btc-runes-premine-etching","How does premine work when etching a Rune?"],
  ["qa","/qa/crypto-btc-runes-amount-format-letters","How are Rune amounts encoded and displayed (letters and spacers)?"],
  ["qa","/qa/crypto-btc-runes-rune-transfer-validity","How do I send a Rune to another Bitcoin address?"],
  ["qa","/qa/crypto-btc-runes-etching-reserved-name","Why are some Rune names reserved by the protocol?"],
  ["qa","/qa/crypto-btc-brc20-transfer-inscribe","How does a BRC-20 transfer work (inscribe then send)?"],
  ["qa","/qa/crypto-btc-extended-key-xpub-tpub-zpub","What is the difference between xpub, tpub and zpub extended keys?"],
  ["qa","/qa/crypto-btc-wif-private-key-format","What is a Bitcoin WIF private key format?"],
  ["qa","/qa/crypto-btc-p2pkh-base58-checksum","How is a legacy Bitcoin address (starting with 1) constructed?"],
  ["qa","/qa/crypto-btc-bip39-passphrase-25th-word","How does the BIP-39 passphrase (25th word) change a wallet?"],
  ["qa","/qa/crypto-btc-seed-entropy-12-vs-24-words","Is a 12-word seed less secure than a 24-word seed?"],
  ["qa","/qa/crypto-btc-importdescriptors-rescan-blockheight","Why does importdescriptors need a timestamp and rescan for a wallet?"],
  ["qa","/qa/crypto-btc-deriveaddresses-range-descriptor","How do I derive addresses from a Bitcoin descriptor in Bitcoin Core?"],
  ["qa","/qa/crypto-btc-mempool-broadcast-unconfirmed-tx","How do I broadcast a raw Bitcoin transaction that is not spreading?"],
  ["qa","/qa/crypto-btc-mempool-min-relay-fee-1-sat-vb","What is Bitcoin's minimum relay fee and how is it enforced?"],
  ["qa","/qa/crypto-btc-mempool-explorer-not-showing-tx","Why does my broadcast Bitcoin transaction not show on an explorer?"],
  ["qa","/qa/crypto-btc-mempool-full-eviction-fee","What happens to low-fee transactions when the Bitcoin mempool is full?"],
  ["qa","/qa/crypto-btc-anchor-output-330-sat","What is a Lightning anchor output and why 330 sats?"],
  ["qa","/qa/crypto-btc-block-subsidy-3-125-btc-2024","What is the Bitcoin block subsidy after the 2024 halving?"],
  ["qa","/qa/crypto-btc-fee-market-halving-long-term","How does the Bitcoin fee market sustain miners after multiple halvings?"],
  ["qa","/qa/crypto-btc-signet-vs-testnet4-difference","What is the difference between Bitcoin signet and testnet4?"],
  ["qa","/qa/crypto-btc-exchange-deposit-address-reuse","Is it safe to reuse my exchange's Bitcoin deposit address?"],
  ["qa","/qa/crypto-btc-confirmations-exchange-credits","How many confirmations do Bitcoin exchanges require before crediting a deposit?"],
  ["qa","/qa/crypto-btc-address-format-conversion-between-types","Can I convert a Bitcoin address from one format to another?"],
  ["qa","/qa/crypto-btc-multisig-p2wsh-vs-p2tr-descriptor","How do P2WSH and Taproot multisig descriptors differ?"],
  ["qa","/qa/crypto-btc-double-spend-zero-conf-risk","Can a zero-confirmation Bitcoin payment be double-spent?"],
  ["qa","/qa/crypto-btc-utxo-spent-check-gettxout","How do I check whether a Bitcoin UTXO is spent?"],
  ["qa","/qa/crypto-aave-v3-supply-apy-formula","How is the supply APY calculated on Aave v3?"],
  ["qa","/qa/crypto-aave-v3-borrow-apy-optimal-utilization","Why does the borrow rate jump sharply above optimal utilization on Aave?"],
  ["qa","/qa/crypto-aave-v3-health-factor-calculation","How is the health factor calculated on Aave v3?"],
  ["qa","/qa/crypto-aave-v3-liquidation-bonus-close-factor","How does Aave v3 liquidation bonus and close factor work?"],
  ["qa","/qa/crypto-aave-v3-supply-borrow-cap","What happens when an Aave reserve hits its supply cap or borrow cap?"],
  ["qa","/qa/crypto-aave-v3-e-mode-liquidation-threshold","How does E-Mode change LTV and liquidation thresholds on Aave v3?"],
  ["qa","/qa/crypto-aave-v3-isolation-mode-debt-ceiling","What is isolation mode and the debt ceiling on Aave v3?"],
  ["qa","/qa/crypto-aave-v3-reserve-factor-treasury","Where does the reserve factor on Aave v3 send fees?"],
  ["qa","/qa/crypto-aave-v3-flashloan-premium-fee","What is the flash loan fee on Aave v3?"],
  ["qa","/qa/crypto-aave-v3-credit-delegation-allowance","How does credit delegation work on Aave v3?"],
  ["qa","/qa/crypto-aave-v3-oracle-chainlink-fallback","How does Aave v3 price collateral with its oracle?"],
  ["qa","/qa/crypto-aave-v3-atoken-rebasing-balance","Why does my aToken balance grow on Aave?"],
  ["qa","/qa/crypto-aave-v3-withdraw-max-remaining-debt","Why can't I withdraw all my collateral from Aave while I have debt?"],
  ["qa","/qa/crypto-aave-v3-borrow-origination-fee","Does Aave v3 charge an origination fee on borrows?"],
  ["qa","/qa/crypto-aave-v3-ltv-vs-liquidation-threshold","What is the difference between LTV and liquidation threshold on Aave?"],
  ["qa","/qa/crypto-aave-v3-portal-cross-chain-bridge","What is Aave v3's Portal and cross-chain supply?"],
  ["qa","/qa/crypto-aave-v3-umbrella-safety-module","How does the Aave safety module / Umbrella cover bad debt?"],
  ["qa","/qa/crypto-aave-v3-liquidation-call-threshold","What is the close factor threshold (HF 0.95) in Aave v3 liquidation?"],
  ["qa","/qa/crypto-aave-v3-collateral-swap-repay-flow","Can I swap my Aave collateral to repay debt in one transaction?"],
  ["qa","/qa/crypto-aave-v3-cross-chain-debt-repay","How do I repay an Aave v3 loan on the correct chain?"],
  ["qa","/qa/crypto-compound-v3-comet-base-asset-interest","How does Compound v3 (Comet) pay interest on the base asset?"],
  ["qa","/qa/crypto-compound-v3-supply-collateral-asset","How do I supply collateral to Compound v3 and what is its collateral factor?"],
  ["qa","/qa/crypto-compound-v3-withdraw-base-vs-collateral","What is the difference between withdrawing base and withdrawing collateral in Compound v3?"],
  ["qa","/qa/crypto-compound-v3-supply-rate-utilization","How does utilization set the borrow and supply rate in Compound v3?"],
  ["qa","/qa/crypto-compound-v3-repay-full-account","How do I fully repay a Compound v3 borrow including accrued interest?"],
  ["qa","/qa/crypto-compound-v3-liquidation-absorb-account","What does absorb (liquidation) do in Compound v3?"],
  ["qa","/qa/crypto-compound-v3-comet-rewards-comp","How do I claim COMP rewards from Compound v3?"],
  ["qa","/qa/crypto-compound-v3-bulker-multicall","How does Compound v3 Bulker batch transactions?"],
  ["qa","/qa/crypto-compound-v3-permit-supply-with-signature","Can I supply or repay to Compound v3 with a permit signature?"],
  ["qa","/qa/crypto-morpho-blue-lltv-liquidation-loan-to-value","What is LLTV in a Morpho Blue market?"],
  ["qa","/qa/crypto-morpho-blue-utilization-idle-supply","Why is my Morpho Blue supply not earning yield?"],
  ["qa","/qa/crypto-morpho-blue-vault-curator-allocation","What does a Morpho vault curator do?"],
  ["qa","/qa/crypto-morpho-blue-health-factor-liquidation","How is health factor and liquidation checked in Morpho Blue?"],
  ["qa","/qa/crypto-morpho-blue-accrue-interest-timestamp","How does interest accrue in Morpho Blue?"],
  ["qa","/qa/crypto-morpho-blue-permissionless-market-creation","Can anyone create a Morpho Blue market?"],
  ["qa","/qa/crypto-morpho-blue-supply-collateral-withdraw","How do supply, collateral and withdraw work in Morpho Blue?"],
  ["qa","/qa/crypto-spark-susds-savings-rate","What is the Sky Savings Rate (sUSDS) and how does it work?"],
  ["qa","/qa/crypto-euler-v2-evc-account-vault","What is Euler v2's EVC (Ethereum Vault Connector)?"],
  ["qa","/qa/crypto-euler-v2-liquidation-health","How does liquidation work in Euler v2 vaults?"],
  ["qa","/qa/crypto-uniswap-v3-lp-position-tick-range","How does a Uniswap v3 LP position's tick range work?"],
  ["qa","/qa/crypto-uniswap-v3-collect-fees-nft","How do I collect fees from a Uniswap v3 LP NFT?"],
  ["qa","/qa/crypto-uniswap-v3-increase-liquidity-approval","Why do I need two approvals to add liquidity on Uniswap v3?"],
  ["qa","/qa/crypto-uniswap-v3-fee-tiers-tick-spacing","Which fee tiers and tick spacing does Uniswap v3 use?"],
  ["qa","/qa/crypto-uniswap-v3-price-impact-liquidity-depth","Why is Uniswap v3 price impact different for the same trade size?"],
  ["qa","/qa/crypto-uniswap-v3-concentrated-impermanent-loss","Is impermanent loss higher for concentrated liquidity on Uniswap v3?"],
  ["qa","/qa/crypto-uniswap-v3-position-manager-tokenid","What is the tokenId of a Uniswap v3 LP position and how do I find it?"],
  ["qa","/qa/crypto-uniswap-v4-singleton-poolmanager","How does Uniswap v4's singleton PoolManager differ from v3?"],
  ["qa","/qa/crypto-uniswap-v4-hooks-before-swap-after-swap","What can Uniswap v4 hooks do in a swap?"],
  ["qa","/qa/crypto-uniswap-v4-flash-accounting-settle-take","What is flash accounting and how do I settle a v4 swap?"],
  ["qa","/qa/crypto-uniswap-v4-dynamic-fee-pool","How does a dynamic fee pool work in Uniswap v4?"],
  ["qa","/qa/crypto-uniswap-v4-erc6909-claims","What are ERC-6909 claims in Uniswap v4?"],
  ["qa","/qa/crypto-uniswap-v4-native-eth-currency0","How does Uniswap v4 handle native ETH instead of WETH?"],
  ["qa","/qa/crypto-uniswap-universal-router-v4-actions","How does the Universal Router encode v4 swaps?"],
  ["qa","/qa/crypto-uniswap-v3-quoter-contract-quote","Why does the Uniswap v3 Quoter revert when I call it?"],
  ["qa","/qa/crypto-uniswap-permit2-signature-transfer","How does Permit2 work for Uniswap approvals?"],
  ["qa","/qa/crypto-curve-stableswap-invariant-amp","How does Curve StableSwap's amplification factor A work?"],
  ["qa","/qa/crypto-curve-tricrypto-ng-pool","What is a Curve tricrypto-ng pool and how is it priced?"],
  ["qa","/qa/crypto-curve-gauge-crv-emissions-boost","How does the Curve gauge boost (veCRV) work for LPs?"],
  ["qa","/qa/crypto-convex-vlcvx-voting-lock","What is Convex's vlCVX and how does voting and bribes work?"],
  ["qa","/qa/crypto-pendle-pt-yt-sy-lp-components","What are PT, YT, SY and LP tokens in Pendle?"],
  ["qa","/qa/crypto-pendle-fixed-yield-implied-apy","How is the fixed APY (implied yield) calculated on Pendle?"],
  ["qa","/qa/crypto-pendle-yt-leverage-maturity-zero","Why does YT on Pendle decay to zero at maturity?"],
  ["qa","/qa/crypto-pendle-market-expiry-settlement","What happens when a Pendle market expires?"],
  ["qa","/qa/crypto-ethena-usde-delta-neutral-hedge","How does Ethena's USDe stay pegged using a delta-neutral hedge?"],
  ["qa","/qa/crypto-ethena-susde-funding-rate-yield","Where does sUSDe yield come from and why does it change?"],
  ["qa","/qa/crypto-ethena-usde-mint-redeem-minimum","How do I mint or redeem USDe and are there minimums and cooldowns?"],
  ["qa","/qa/crypto-ethena-usde-custodian-off-exchange","Why does Ethena keep backing assets with off-exchange custodians?"],
  ["qa","/qa/crypto-lido-steth-rebase-rewards","How does stETH rebase and pay staking rewards?"],
  ["qa","/qa/crypto-lido-steth-submit-vs-swap","Should I stake ETH with Lido (submit) or buy stETH on a DEX?"],
  ["qa","/qa/crypto-lido-wsteth-exchange-rate-wrap","How is the wstETH rate to stETH determined?"],
  ["qa","/qa/crypto-rocketpool-reth-exchange-rate","How does Rocket Pool's rETH exchange rate grow?"],
  ["qa","/qa/crypto-eigenlayer-restaking-slashing-risk","What is slashing risk in EigenLayer restaking?"],
  ["qa","/qa/crypto-eigenlayer-withdrawal-delay-escrow","How does the EigenLayer withdrawal delay work?"],
  ["qa","/qa/crypto-etherfi-weeth-restaking","What is ether.fi's weETH and how does it earn rewards?"],
  ["qa","/qa/crypto-lrt-depeg-during-liquidation","Why do LRTs depeg when the market drops or liquidations happen?"],
  ["qa","/qa/crypto-lrt-withdrawal-claim-nft","How does the LRT withdrawal NFT claim work (ether.fi / Renzo etc.)?"],
  ["qa","/qa/crypto-restaking-points-avs-rewards","How do restaking points and AVS rewards work for delegators?"],
  ["qa","/qa/crypto-lido-withdrawal-queue-nft-claim","How do I withdraw ETH from Lido using the withdrawal queue?"],
  ["qa","/qa/crypto-steth-eth-peg-arbitrage","Why does stETH trade slightly below or above ETH and who arbitrages it?"],
  ["qa","/qa/crypto-impermanent-loss-formula-price-ratio","How is impermanent loss calculated from the price ratio?"],
  ["qa","/qa/crypto-il-vs-lp-fees-breakeven","How do I know if LP fees beat impermanent loss?"],
  ["qa","/qa/crypto-lp-fee-apr-tvl-calculation","How is LP fee APR calculated from volume and TVL?"],
  ["qa","/qa/crypto-il-concentrated-range-risk","How does a narrow Uniswap v3 range increase impermanent loss?"],
  ["qa","/qa/crypto-single-sided-lp-impermanent-loss","Can I provide single-sided liquidity and how does it affect impermanent loss?"],
  ["qa","/qa/crypto-liquidation-health-factor-mechanic","What happens step by step when a DeFi loan gets liquidated?"],
  ["qa","/qa/crypto-liquidation-bonus-profit-formula","How do liquidators calculate profit from a liquidation bonus?"],
  ["qa","/qa/crypto-liquidation-price-impact-dex","Why does a large liquidation move DEX prices?"],
  ["qa","/qa/crypto-flashloan-arbitrage-repay-same-tx","How does a flash loan arbitrage work and repay the same transaction?"],
  ["qa","/qa/crypto-flashloan-fee-balancer-zero","Are Balancer flash loans free and how do they compare with Aave?"],
  ["qa","/qa/crypto-flashloan-attack-oracle-manipulation","How can flash loans be used to manipulate a price oracle?"],
  ["qa","/qa/crypto-oracle-manipulation-twap-window","How does a TWAP oracle reduce manipulation and what window should it use?"],
  ["qa","/qa/crypto-lending-utilization-rate-jump","Why did the borrow rate suddenly jump after a large withdrawal from a lending pool?"],
  ["qa","/qa/crypto-borrow-cap-interest-rate-model-kink","What is the kink (optimal utilization) in lending interest rate models?"],
  ["qa","/qa/crypto-recursive-leverage-loop-steth","How does recursive leverage looping on stETH work and what are the risks?"],
  ["qa","/qa/crypto-deleverage-carry-trade-unwind","How do I unwind a leveraged staking position without triggering liquidations?"],
  ["qa","/qa/crypto-funding-cost-borrow-loop-profit","How do funding costs affect the profit of a staking leverage loop?"],
  ["qa","/qa/crypto-defi-liquidation-cascade","What is a liquidation cascade in DeFi and how does it start?"],
  ["qa","/qa/crypto-slippage-mev-sandwich-dex","How does a sandwich attack work against a DEX swap?"],
  ["qa","/qa/crypto-dex-twap-oracle-manipulation-cost","How much does it cost to manipulate a DEX TWAP oracle?"],
  ["qa","/qa/crypto-lp-position-out-of-range-rebalance","What should I do when my Uniswap v3 LP position goes out of range?"],
  ["qa","/qa/crypto-hyperliquid-order-types-ioc-gtc-alo","What order types (IOC, GTC, ALO) does Hyperliquid support?"],
  ["qa","/qa/crypto-hyperliquid-tpsl-trigger-orders","How do take-profit and stop-loss trigger orders work on Hyperliquid?"],
  ["qa","/qa/crypto-hyperliquid-cloid-cancel-order","How do I cancel a Hyperliquid order by client order ID (cloid)?"],
  ["qa","/qa/crypto-hyperliquid-funding-rate-hourly-formula","How is the hourly funding rate calculated on Hyperliquid?"],
  ["qa","/qa/crypto-hyperliquid-mark-price-vs-oracle-price","What is the difference between mark price and oracle price on Hyperliquid?"],
  ["qa","/qa/crypto-hyperliquid-cross-margin-leverage-max","What is the maximum leverage on Hyperliquid and how does cross margin work?"],
  ["qa","/qa/crypto-hyperliquid-api-agent-wallet-setup","How do I set up an API wallet (agent) for trading on Hyperliquid?"],
  ["qa","/qa/crypto-hyperliquid-l1-action-signature-error","Why does my Hyperliquid API request fail with a signing or nonce error?"],
  ["qa","/qa/crypto-hyperliquid-usdc-deposit-withdraw-arbitrum","How do I deposit USDC to and withdraw from Hyperliquid?"],
  ["qa","/qa/crypto-hyperliquid-spot-perp-usdc-transfer","How do I transfer USDC between my Hyperliquid spot and perp accounts?"],
  ["qa","/qa/crypto-hyperliquid-hlp-vault-lockup-withdraw","How does the HLP vault work and what is its lockup period?"],
  ["qa","/qa/crypto-hyperliquid-subaccount-create-transfer","How do Hyperliquid subaccounts work and how do I move funds to them?"],
  ["qa","/qa/crypto-hyperliquid-l2-book-websocket","How do I subscribe to Hyperliquid's L2 order book and trades via WebSocket?"],
  ["qa","/qa/crypto-hyperliquid-open-interest-funding-impact","How do open interest and funding interact on Hyperliquid?"],
  ["qa","/qa/crypto-hyperliquid-validator-staking-hype","How does staking HYPE for Hyperliquid validator delegation work?"],
  ["qa","/qa/crypto-hyperliquid-fee-tiers-volume-rebate","How do Hyperliquid trading fees and volume tiers work?"],
  ["qa","/qa/crypto-hyperliquid-rate-limits-api","What are Hyperliquid API rate limits and how do I avoid 429 errors?"],
  ["qa","/qa/crypto-hyperliquid-testnet-faucet","How do I get testnet USDC on Hyperliquid testnet?"],
  ["qa","/qa/crypto-hyperliquid-hyperevm-hype-gas","What is HyperEVM and how is HYPE used as gas?"],
  ["qa","/qa/crypto-dydx-v4-subaccount-number","What is a subaccount number on dYdX v4?"],
  ["qa","/qa/crypto-dydx-v4-indexer-api-endpoints","What are the dYdX v4 indexer API endpoints for markets and subaccounts?"],
  ["qa","/qa/crypto-dydx-v4-short-term-vs-long-term-order","What is the difference between short-term and long-term orders on dYdX v4?"],
  ["qa","/qa/crypto-dydx-v4-funding-rate-hourly","How does dYdX v4 funding work and when is it paid?"],
  ["qa","/qa/crypto-dydx-v4-withdraw-ibc-noble-usdc","How do I withdraw USDC from dYdX v4 to another chain?"],
  ["qa","/qa/crypto-dydx-v4-leverage-isolated-cross-margin","How does margin work across subaccounts and positions on dYdX v4?"],
  ["qa","/qa/crypto-dydx-v4-order-flags-post-only-ioc","How do post-only, IOC and reduce-only work on dYdX v4 orders?"],
  ["qa","/qa/crypto-dydx-v4-validator-staking-dydx","How do I stake DYDX on dYdX Chain and what rewards do I get?"],
  ["qa","/qa/crypto-dydx-v4-gas-fee-dydx","How much does gas cost on dYdX v4 and why do I need DYDX?"],
  ["qa","/qa/crypto-dydx-v4-indexer-websocket-subaccounts","How do I get real-time fills and positions from the dYdX v4 WebSocket?"],
  ["qa","/qa/crypto-dydx-v4-deposit-noble-ibc","How do I deposit USDC into dYdX v4?"],
  ["qa","/qa/crypto-dydx-v4-taker-maker-fee-tier","What are dYdX v4 trading fees and volume tiers?"],
  ["qa","/qa/crypto-gmx-v2-market-order-execution","How does a GMX v2 market order execute through the ExchangeRouter?"],
  ["qa","/qa/crypto-gmx-v2-limit-order-trigger-price","How do limit and stop orders work on GMX v2?"],
  ["qa","/qa/crypto-gmx-v2-funding-fee-borrowing-fee","What are borrowing fees and funding fees on GMX v2?"],
  ["qa","/qa/crypto-gmx-v2-gm-pool-deposit-withdraw","How does depositing into a GM pool work on GMX v2?"],
  ["qa","/qa/crypto-gmx-v2-swap-fee-price-impact","How are swap fees and price impact calculated on GMX v2?"],
  ["qa","/qa/crypto-gmx-v2-position-router-collateral","How do I manage collateral and leverage on a GMX v2 position?"],
  ["qa","/qa/crypto-gmx-v2-liquidation-price-chainlink","How is the liquidation price calculated on GMX v2?"],
  ["qa","/qa/crypto-gmx-v2-chainlink-data-streams-gasless","How does GMX v2 use Chainlink Data Streams for prices?"],
  ["qa","/qa/crypto-perp-funding-premium-index-formula","How is the perpetual funding rate calculated from the premium index?"],
  ["qa","/qa/crypto-perp-funding-rate-cap-exchange","Why do exchanges cap the funding rate per interval?"],
  ["qa","/qa/crypto-perp-funding-payment-timing-interval","When is funding paid and what happens if I close before the funding timestamp?"],
  ["qa","/qa/crypto-perp-funding-arbitrage-delta-neutral","How does delta-neutral funding arbitrage work?"],
  ["qa","/qa/crypto-perp-cash-and-carry-basis-trade","What is a cash-and-carry basis trade in crypto?"],
  ["qa","/qa/crypto-perp-basis-annualized-formula","How do I annualize the futures basis?"],
  ["qa","/qa/crypto-perp-contango-backwardation-crypto","What do contango and backwardation mean in crypto futures?"],
  ["qa","/qa/crypto-perp-mark-vs-index-divergence-trade","Why does the perp price differ from the index and mark price?"],
  ["qa","/qa/crypto-perp-open-interest-price-divergence","How do I read open interest rising while price falls?"],
  ["qa","/qa/crypto-perp-long-short-ratio-interpretation","How do I interpret the long/short ratio on a perp exchange?"],
  ["qa","/qa/crypto-perp-oi-weighted-funding-squeeze","How does high open interest with extreme funding lead to a squeeze?"],
  ["qa","/qa/crypto-perp-index-price-weights-exchanges","How is the index price for a crypto perp calculated?"],
  ["qa","/qa/crypto-perp-funding-liquidation-price-effect","Does funding affect my liquidation price on a perp?"],
  ["qa","/qa/crypto-perp-borrow-cost-annualized-carry","How do I calculate the annualized borrow cost of a leveraged perp position?"],
  ["qa","/qa/crypto-perp-delta-neutral-hedge-ratio","How do I calculate the hedge ratio for a delta-neutral position?"],
  ["qa","/qa/crypto-perp-basis-trade-unwind-risk","What risks remain when unwinding a basis trade?"],
  ["qa","/qa/crypto-perp-funding-spread-venues-arbitrage","How does cross-exchange funding arbitrage work?"],
  ["qa","/qa/crypto-perp-hedging-spot-with-short-perp","How do I hedge a spot position with a short perp?"],
  ["qa","/qa/crypto-perp-funding-negative-usde-delta-neutral","What happens to a delta-neutral stablecoin yield (USDe) when funding turns negative?"],
  ["qa","/qa/crypto-perp-oi-decline-short-covering","Why did price rise while open interest fell?"],
  ["qa","/qa/crypto-perp-orderbook-bid-ask-spread-cost","How much does the bid-ask spread cost on a perp order?"],
  ["qa","/qa/crypto-perp-market-order-slippage-size","How do I avoid slippage on a large perp market order?"],
  ["qa","/qa/crypto-perp-limit-order-post-only-maker","What is a post-only limit order and why use it on perps?"],
  ["qa","/qa/crypto-perp-ioc-fok-order-types","What are IOC and FOK orders on perps?"],
  ["qa","/qa/crypto-perp-stop-limit-vs-stop-market","Should I use a stop-market or stop-limit order on perps?"],
  ["qa","/qa/crypto-perp-trailing-stop-distance-percent","How does a trailing stop percentage work on perps?"],
  ["qa","/qa/crypto-perp-twap-order-slicing","How does a TWAP order work on perps and when should I use it?"],
  ["qa","/qa/crypto-perp-minimum-order-size-notional","Why does a perp order get rejected for minimum size or notional?"],
  ["qa","/qa/crypto-perp-reduce-only-order-explained","What does reduce-only mean on a perp order?"],
  ["qa","/qa/crypto-perp-position-sizing-risk-percent","How do I size a perp position so a stop-loss risks a fixed percentage of my account?"],
  ["qa","/qa/crypto-perp-maker-taker-fee-rebate","How do maker and taker fees and rebates work on perp exchanges?"],
  ["qa","/qa/crypto-perp-rate-limit-order-cancel-api","Why does my perp trading bot get rate-limited or rejected orders?"],
  ["qa","/qa/crypto-perp-api-key-ip-whitelist","Should I whitelist IP addresses on perp API keys?"],
  ["qa","/qa/crypto-perp-order-cancel-already-filled","Why does my cancel request say order not found or already filled?"],
  ["qa","/qa/crypto-perp-ordertypes-gtc-day-expire","What is a GTC or GTD (day) order on perps?"],
  ["qa","/qa/crypto-perp-liquidation-fee-cost","What fees do I pay when my perp position is liquidated?"],
  ["qa","/qa/crypto-perp-leverage-change-position-margin","What happens when I change leverage on an open perp position?"],
  ["qa","/qa/crypto-perp-account-leverage-tier-limit","Why is my max leverage lower than the advertised maximum?"],
  ["qa","/qa/crypto-perp-order-book-depth-imbalance","How do I read order book depth imbalance on a perp?"],
  ["qa","/qa/crypto-perp-iceberg-order-hidden-size","What is an iceberg order and how does it hide size on perps?"],
  ["qa","/qa/crypto-perp-trading-hours-24-7","Are crypto perps traded 24/7 and are there funding or maintenance windows?"],
  ["qa","/qa/crypto-options-black-scholes-inputs-iv","What inputs does the Black-Scholes model take for a crypto option?"],
  ["qa","/qa/crypto-options-greeks-delta-meaning","What does delta mean for a crypto option and how is it used for hedging?"],
  ["qa","/qa/crypto-options-gamma-convexity-delta-change","What is gamma in options and why does it spike near expiry?"],
  ["qa","/qa/crypto-options-theta-time-decay-profile","How does theta (time decay) work for crypto options?"],
  ["qa","/qa/crypto-options-vega-iv-sensitivity","What is vega and how does implied volatility change option prices?"],
  ["qa","/qa/crypto-options-rho-interest-rate-minor","Does rho (interest rate sensitivity) matter for crypto options?"],
  ["qa","/qa/crypto-options-implied-volatility-calculation","How is implied volatility calculated from an option price?"],
  ["qa","/qa/crypto-options-dvol-index-deribit","What is the DVOL index and how is it used?"],
  ["qa","/qa/crypto-options-put-call-parity-arbitrage","What is put-call parity and how does it apply to crypto options?"],
  ["qa","/qa/crypto-options-iv-skew-put-call","What is implied volatility skew in crypto options?"],
  ["qa","/qa/crypto-options-straddle-strangle-strategy","What is a long straddle vs long strangle in options?"],
  ["qa","/qa/crypto-options-covered-call-collateral","What collateral is needed to sell a covered call on crypto options?"],
  ["qa","/qa/crypto-options-cash-secured-put","How does a cash-secured put work in crypto options?"],
  ["qa","/qa/crypto-options-protective-put-collar","How does a protective put or collar hedge a crypto position?"],
  ["qa","/qa/crypto-options-coin-margined-settlement","How do coin-margined (inverse) crypto options settle?"],
  ["qa","/qa/crypto-options-exercise-payoff-calculation","How do I calculate the payoff of an option at expiry?"],
  ["qa","/qa/crypto-options-american-vs-european-exercise","Are crypto options European or American style?"],
  ["qa","/qa/crypto-options-option-chain-bid-ask-liquidity","Why is the bid-ask spread so wide on crypto option chains?"],
  ["qa","/qa/crypto-options-moneyness-itm-atm-otm","What do in-the-money, at-the-money and out-of-the-money mean for options?"],
  ["qa","/qa/crypto-options-expiry-time-deribit-8am-utc","When do crypto options expire and how is the settlement price set?"],
  ["qa","/qa/crypto-metamask-siwe-sign-in-message","What is a Sign-In with Ethereum (SIWE) message and is it safe to sign?"],
  ["qa","/qa/crypto-metamask-multiple-secret-recovery-phrases","Can MetaMask hold more than one secret recovery phrase?"],
  ["qa","/qa/crypto-metamask-smart-account-eip7702","What is a MetaMask Smart Account and how does EIP-7702 upgrade work?"],
  ["qa","/qa/crypto-metamask-swap-slippage-settings","How do I set slippage for a MetaMask swap and what is safe?"],
  ["qa","/qa/crypto-metamask-bridge-fee-route","Why does the MetaMask Bridge quote include several fees?"],
  ["qa","/qa/crypto-metamask-hardware-wallet-wrong-address","Why does MetaMask show different addresses for my Ledger/Trezor than Ledger Live?"],
  ["qa","/qa/crypto-metamask-legacy-vs-eip1559-gas","Why does MetaMask show a legacy gas price instead of EIP-1559 fees?"],
  ["qa","/qa/crypto-metamask-import-token-custom-address","How do I add a custom token to MetaMask correctly?"],
  ["qa","/qa/crypto-metamask-reset-account-activity","What does clearing MetaMask's activity tab data do?"],
  ["qa","/qa/crypto-metamask-ens-name-resolution","How does MetaMask resolve ENS names when I send to someone?"],
  ["qa","/qa/crypto-metamask-auto-lock-timer","How do I set MetaMask's auto-lock timer and why does it matter?"],
  ["qa","/qa/crypto-metamask-phishing-warning-missed","Why didn't MetaMask warn me about a phishing site?"],
  ["qa","/qa/crypto-metamask-snap-install-permissions","Is it safe to install a MetaMask Snap? What permissions does it get?"],
  ["qa","/qa/crypto-metamask-ledger-live-bridge-conflict","Why does MetaMask say it can't connect to my Ledger while Ledger Live is open?"],
  ["qa","/qa/crypto-metamask-forgot-vault-password","I forgot my MetaMask password — how do I get back in?"],
  ["qa","/qa/crypto-metamask-custom-nonce-replace-pending","How do I use a custom nonce in MetaMask to replace a pending transaction?"],
  ["qa","/qa/crypto-rabby-wallet-simulation-popup","What does Rabby's transaction simulation popup show and can I trust it?"],
  ["qa","/qa/crypto-rabby-approvals-dashboard-revoke","How do I use Rabby's approval dashboard to revoke token allowances?"],
  ["qa","/qa/crypto-rabby-chain-aggregation-swap","What does Rabby's multi-chain swap aggregation mean?"],
  ["qa","/qa/crypto-rabby-import-metamask-accounts","How do I import my MetaMask accounts into Rabby Wallet?"],
  ["qa","/qa/crypto-ledger-restore-24-words-process","How do I restore a Ledger wallet from its 24-word recovery phrase?"],
  ["qa","/qa/crypto-ledger-passphrase-pin-attached-temporary","What is the difference between a temporary and an attached passphrase on Ledger?"],
  ["qa","/qa/crypto-ledger-recover-subscription-service","What is Ledger Recover and do I have to use it?"],
  ["qa","/qa/crypto-ledger-connect-kit-supply-chain-attack","What was the Ledger Connect Kit incident and what does it teach?"],
  ["qa","/qa/crypto-ledger-stax-screen-verify-address","How do I verify an address on a Ledger Stax before sending?"],
  ["qa","/qa/crypto-ledger-paraswap-swap-sign","How do I sign a ParaSwap swap with a Ledger hardware wallet?"],
  ["qa","/qa/crypto-trezor-one-vs-safe-3","What is the difference between Trezor One and Trezor Safe 3?"],
  ["qa","/qa/crypto-trezor-hidden-wallet-passphrase","How does the hidden wallet passphrase work on Trezor?"],
  ["qa","/qa/crypto-trezor-firmware-verify-signature","How do I verify Trezor firmware is genuine before updating?"],
  ["qa","/qa/crypto-trezor-suite-bridge-troubleshoot","Why can't Trezor Suite find my device (bridge/connection error)?"],
  ["qa","/qa/crypto-keystone-qr-airgapped-sign","How does QR-based air-gapped signing work on Keystone?"],
  ["qa","/qa/crypto-ellipal-airgapped-qr","How does Ellipal's air-gapped wallet work?"],
  ["qa","/qa/crypto-safepal-airgapped-s1-wallet","How does SafePal's air-gapped S1 wallet work?"],
  ["qa","/qa/crypto-slip39-shamir-shares-backup","What is SLIP-39 Shamir backup and how do shares work?"],
  ["qa","/qa/crypto-steel-plate-seed-stamp-guide","How do I back up a seed phrase on a steel plate safely?"],
  ["qa","/qa/crypto-inheritance-crypto-seed-plan","How do I set up a crypto inheritance plan for my seed phrase?"],
  ["qa","/qa/crypto-memorizing-seed-phrase-danger","Can I just memorize my seed phrase instead of writing it down?"],
  ["qa","/qa/crypto-seed-split-encrypted-usb-backup","Is an encrypted USB drive a good way to back up a seed phrase?"],
  ["qa","/qa/crypto-approval-revoke-multicall-batch-gas","Can I revoke several token approvals in one transaction?"],
  ["qa","/qa/crypto-approval-unlimited-vs-exact-allowance","Is an unlimited token approval dangerous?"],
  ["qa","/qa/crypto-approval-permit-signature-nonce-replay","Why can't an EIP-2612 permit signature be replayed?"],
  ["qa","/qa/crypto-approval-erc20-allowance-read-onchain","How do I check the token allowance I've granted to a spender?"],
  ["qa","/qa/crypto-approval-permit2-allowance-transfer-expiry","How does Permit2's AllowanceTransfer expiration work?"],
  ["qa","/qa/crypto-approval-usdc-transferwithauthorization-eip3009","What is EIP-3009 transferWithAuthorization and does USDC support it?"],
  ["qa","/qa/crypto-approval-setapprovalforall-nft-revoke","How do I revoke setApprovalForAll on NFTs?"],
  ["qa","/qa/crypto-approval-token-approval-deadline-swap","What is the deadline in a token swap and why did my swap expire?"],
  ["qa","/qa/crypto-phishing-punycode-homograph-domain","What is a punycode homograph domain attack and how do I spot it?"],
  ["qa","/qa/crypto-phishing-fake-wallet-extension-chrome","How do I spot a fake MetaMask or Phantom extension in Chrome?"],
  ["qa","/qa/crypto-phishing-google-ads-fake-site","Are Google search ads for crypto sites safe to click?"],
  ["qa","/qa/crypto-phishing-fake-job-interview-escrow","How does the fake job interview / task scam work?"],
  ["qa","/qa/crypto-phishing-seed-qr-code-scanner","Is it safe to scan a QR code with my hardware wallet's camera?"],
  ["qa","/qa/crypto-phishing-address-book-spoof-ledger","How does malware change a copied wallet address and how do I defend against it?"],
  ["qa","/qa/crypto-phishing-fake-firmware-update-popup","What should I do if a website or popup says my hardware wallet needs a firmware update?"],
  ["qa","/qa/crypto-phishing-telegram-bot-wallet-connect","Is it safe to connect my wallet through a Telegram bot?"],
  ["qa","/qa/crypto-phishing-x-twitter-impersonation-support","How do I spot fake support accounts on X (Twitter) for crypto wallets?"],
  ["qa","/qa/crypto-phishing-fake-exchange-login-email","How do I recognize a fake exchange login email?"],
  ["qa","/qa/crypto-approval-address-poisoning-vanity-match","How does address poisoning use lookalike addresses in transaction history?"],
  ["qa","/qa/crypto-phishing-walletconnect-session-scam","What is a malicious WalletConnect session and how do I revoke it?"],
  ["qa","/qa/crypto-safe-tx-hash-signature-verify","How do I verify a Safe transaction hash before signing?"],
  ["qa","/qa/crypto-safe-owner-addition-phishing","How can a Safe multisig be phished by adding an attacker owner?"],
  ["qa","/qa/crypto-safe-guard-delegatecall-risk","What is a Safe Guard and why is a malicious guard dangerous?"],
  ["qa","/qa/crypto-safe-recovery-module-upside","How does a Safe recovery module help if an owner key is lost?"],
  ["qa","/qa/crypto-safe-create2-deterministic-deploy","Why does my Safe have the same address on every chain?"],
  ["qa","/qa/crypto-safe-nonce-increment-cancel-tx","How do I cancel a pending Safe transaction?"],
  ["qa","/qa/crypto-multisig-3-of-5-signer-loss","What happens if I lose signer keys in a 3-of-5 multisig?"],
  ["qa","/qa/crypto-multisig-key-rotation-procedure","How do I rotate a signer key in a multisig safely?"],
  ["qa","/qa/crypto-multisig-timelock-delay-benefit","Why add a timelock to a multisig treasury?"],
  ["qa","/qa/crypto-multisig-keys-geography-split","Should multisig signer keys be stored in different locations?"],
  ["qa","/qa/crypto-multisig-signing-ceremony-secure","How do I run a secure multisig signing ceremony?"],
  ["qa","/qa/crypto-multisig-erc1271-contract-signature","How does a multisig sign messages for dApps (ERC-1271)?"],
  ["qa","/qa/crypto-multisig-guardian-social-recovery","How does guardian-based social recovery work for a wallet?"],
  ["qa","/qa/crypto-recovery-wallet-drainer-agent-scam","Is a 'crypto recovery agent' or 'hacker for hire' ever legitimate?"],
  ["qa","/qa/crypto-recovery-seed-missing-last-word-brute","Can I recover a seed phrase if one word is missing or wrong?"],
  ["qa","/qa/crypto-recovery-wallet-dat-brute-force-password","Why is a weak password on a wallet.dat or keystore file so dangerous?"],
  ["qa","/qa/crypto-recovery-shamir-shares-distribute","How should I distribute Shamir backup shares to family or an executor?"],
  ["qa","/qa/crypto-recovery-exchange-frozen-funds-proof","My exchange account is frozen — how do I prove the funds are mine?"],
  ["qa","/qa/crypto-recovery-paper-wallet-sweep-funds","How do I safely sweep funds from an old paper wallet?"],
  ["qa","/qa/crypto-recovery-seed-checksum-verify-word","How do I verify a seed phrase checksum is valid?"],
  ["qa","/qa/crypto-signing-siwe-eip4361-nonce","How does the nonce prevent replay in Sign-In with Ethereum (EIP-4361)?"],
  ["qa","/qa/crypto-signing-eip712-domain-chainid-verify","Why does the EIP-712 domain include chainId and verifyingContract?"],
  ["qa","/qa/crypto-signing-personal-sign-prefix-hash","What does personal_sign actually sign?"],
  ["qa","/qa/crypto-signing-eip712-blind-signing-fields","Why does my hardware wallet show 'blind signing' for EIP-712 typed data?"],
  ["qa","/qa/crypto-signing-permit2-witness-transfer","What is Permit2's witness transfer signature (PermitWitnessTransferFrom)?"],
  ["qa","/qa/crypto-signing-eip7702-authorization-tuple","What does signing an EIP-7702 authorization actually let someone do?"],
  ["qa","/qa/crypto-signing-session-key-account-permissions","What is a session key in a smart account wallet?"],
  ["qa","/qa/crypto-signing-batch-signature-requests-wallet","Why does a site send several signature requests in a row?"],
  ["qa","/qa/crypto-signing-seaport-offer-counter","How does the Seaport counter invalidate NFT orders?"],
  ["qa","/qa/crypto-signing-counterfactual-eip6492-verification","How can a dApp verify a signature from a smart wallet that isn't deployed yet?"],
  ["qa","/qa/crypto-signing-verify-message-ethers-viem","How do I verify a signed message in code (ethers / viem)?"],
  ["qa","/qa/crypto-signing-recover-address-from-signature","How do I recover a wallet address from a signature?"],
  ["qa","/qa/crypto-signing-compromised-key-sweep-priority","My private key is compromised — how do I sweep funds before the attacker?"],
  ["qa","/qa/crypto-signing-eip55-checksum-address","What is an EIP-55 checksummed address and why does capitalization matter?"],
  ["qa","/qa/crypto-keys-password-manager-master-password","How should I protect my password manager if it holds wallet passwords?"],
  ["qa","/qa/crypto-keys-browser-extension-isolation-profile","Should I use a separate browser profile for crypto wallets?"],
  ["qa","/qa/crypto-keys-clipboard-clear-after-paste","Why should I clear the clipboard after copying a seed or private key?"],
  ["qa","/qa/crypto-keys-rogue-rpc-endpoint-simulation","Can a malicious RPC endpoint lie about my balance or a transaction simulation?"],
  ["qa","/qa/crypto-keys-passkey-credential-backup","How are passkeys backed up and what happens if I lose my device?"],
  ["qa","/qa/crypto-keys-hardware-wallet-sign-typed-data","How do hardware wallets sign EIP-712 typed data vs raw hashes?"],
  ["qa","/qa/crypto-keys-mnemonic-passphrase-derivation","How does BIP-39 derive a seed and wallet keys from a mnemonic?"],
  ["qa","/qa/crypto-keys-airgap-qr-signing-ethereum","How does air-gapped QR signing work for an Ethereum transaction?"],
  ["qa","/qa/crypto-stablecoin-usdc-blacklist-freeze-process","How can Circle freeze USDC in a wallet and why does it happen?"],
  ["qa","/qa/crypto-stablecoin-usdt-freeze-process","How does Tether freeze USDT and what happens to the frozen funds?"],
  ["qa","/qa/crypto-stablecoin-busd-wind-down-paxos","What happened to BUSD and is it still safe to hold?"],
  ["qa","/qa/crypto-stablecoin-fdusd-first-digital","What backs FDUSD and what are the risks of holding it?"],
  ["qa","/qa/crypto-stablecoin-pyusd-paypal","What is PayPal's PYUSD and how is it backed?"],
  ["qa","/qa/crypto-stablecoin-rlusd-ripple","What is Ripple's RLUSD and where does it run?"],
  ["qa","/qa/crypto-stablecoin-usde-synthetic-backing","How is USDe backed differently from USDC?"],
  ["qa","/qa/crypto-stablecoin-frax-collateral-backing","What backs FRAX and how does Fraxlend work?"],
  ["qa","/qa/crypto-stablecoin-lusd-liquity-stability-pool","How does Liquity's LUSD stay at $1 and what is the Stability Pool?"],
  ["qa","/qa/crypto-stablecoin-crvusd-llamma-soft-liquidation","How does crvUSD's LLAMMA soft liquidation work?"],
  ["qa","/qa/crypto-stablecoin-overcollateralized-vault-mint","How does minting a stablecoin against overcollateralized vaults work (Sky/DAI model)?"],
  ["qa","/qa/crypto-stablecoin-ust-collapse-lesson","Why did UST collapse and how do I spot algorithmic stablecoin risk?"],
  ["qa","/qa/crypto-stablecoin-yield-bearing-tokens-compare","What are yield-bearing stablecoins like sUSDe, sUSDS and sDAI?"],
  ["qa","/qa/crypto-stablecoin-onchain-proof-reserves-merkle","What is proof-of-reserves and how does an on-chain Merkle proof work?"],
  ["qa","/qa/crypto-stablecoin-issuer-bank-failure-risk","How did the Silicon Valley Bank failure affect USDC and what does it teach?"],
  ["qa","/qa/crypto-stablecoin-primary-redemption-fee","How do I redeem USDC or USDT at $1 and are there fees?"],
  ["qa","/qa/crypto-stablecoin-mint-burn-issuer-supply","What do stablecoin mint and burn transactions mean for supply?"],
  ["qa","/qa/crypto-stablecoin-bridged-vs-issuer-native","What is the difference between bridged USDC (USDC.e) and native USDC?"],
  ["qa","/qa/crypto-stablecoin-pool-imbalance-depeg-slippage","Why do stablecoin swaps on Curve have high slippage during a depeg?"],
  ["qa","/qa/crypto-depeg-early-warning-indicators","What are the early warning signs that a stablecoin is about to depeg?"],
  ["qa","/qa/crypto-depeg-arbitrage-mechanics-peg-restoration","How does arbitrage restore a stablecoin's peg?"],
  ["qa","/qa/crypto-depeg-psm-peg-stability-module-fee","How does the Peg Stability Module (PSM) keep DAI/USDS at $1?"],
  ["qa","/qa/crypto-depeg-curve-imbalance-price-signal","How do I read Curve pool imbalance as a depeg signal?"],
  ["qa","/qa/crypto-depeg-exchange-price-vs-onchain-price","Why does a stablecoin's exchange price differ from its on-chain DEX price during a depeg?"],
  ["qa","/qa/crypto-depeg-uniswap-usdc-usdt-pool","How do Uniswap's USDC/USDT pools behave during a stablecoin depeg?"],
  ["qa","/qa/crypto-depeg-redemption-par-arbitrage","Can I profit from a stablecoin depeg by redeeming at par?"],
  ["qa","/qa/crypto-depeg-issuer-shortfall-risk","What happens if a stablecoin issuer has a real reserve shortfall?"],
  ["qa","/qa/crypto-depeg-algorithmic-peg-arbitrage","How does algorithmic stablecoin arbitrage differ from fiat-backed arbitrage?"],
  ["qa","/qa/crypto-depeg-stablecoin-pool-yield-spike","Why do stablecoin yields spike during a depeg?"],
  ["qa","/qa/crypto-depeg-collateral-liquidation-stablecoin","What happens to loans collateralized by a depegging stablecoin?"],
  ["qa","/qa/crypto-depeg-oracle-stablecoin-price-source","Should a DeFi protocol price stablecoins at $1 or use an oracle?"],
  ["qa","/qa/crypto-depeg-stablecoin-borrow-rate-spike","Why did my stablecoin borrow rate jump to 100% during a depeg scare?"],
  ["qa","/qa/crypto-depeg-stablecoin-lending-ltv","How should I set LTV when using stablecoins as collateral in DeFi?"],
  ["qa","/qa/crypto-depeg-tether-premium-arbitrage","Why does USDT sometimes trade at a premium or discount in some markets?"],
  ["qa","/qa/crypto-depeg-redemption-gate","What does it mean when a stablecoin issuer gates or pauses redemptions?"],
  ["qa","/qa/crypto-depeg-insurance-nexus-mutual","Can I insure my stablecoin holdings against depeg (Nexus Mutual etc.)?"],
  ["qa","/qa/crypto-depeg-diversify-stables-checklist","How should I diversify stablecoins to reduce depeg risk?"],
  ["qa","/qa/crypto-depeg-peg-defense-buyback","What actions can a stablecoin issuer take to defend the peg?"],
  ["qa","/qa/crypto-depeg-contingency-checklist","What should I do if a stablecoin I hold depegs?"],
  ["qa","/qa/crypto-rwa-tokenized-treasury-vs-tbill-etf","How does a tokenized Treasury fund differ from a T-bill ETF?"],
  ["qa","/qa/crypto-rwa-onchain-yield-spread-risk-free","What is the risk-free rate in crypto and how do RWA yields compare?"],
  ["qa","/qa/crypto-rwa-nav-accounting-daily","How is the NAV of a tokenized RWA fund calculated and priced?"],
  ["qa","/qa/crypto-rwa-buidl-dividend-rebase-mechanics","How does BlackRock's BUIDL token pay yield to holders?"],
  ["qa","/qa/crypto-rwa-ondo-ousg-yield-mechanism","How does Ondo's OUSG generate yield and who can hold it?"],
  ["qa","/qa/crypto-rwa-usdy-paypal-yield-distribution","How does PayPal's USDY / PYUSD yield work?"],
  ["qa","/qa/crypto-rwa-superstate-ustb-yield","How does Superstate's USTB token work?"],
  ["qa","/qa/crypto-rwa-franklin-benji-daily-accrual","How does Franklin Templeton's BENJI token accrue yield?"],
  ["qa","/qa/crypto-rwa-tokenized-money-market-liquidity-risk","Are tokenized money market funds risk-free and liquid?"],
  ["qa","/qa/crypto-rwa-treasury-token-curve-depeg","Why would a tokenized Treasury token trade below its NAV?"],
  ["qa","/qa/crypto-rwa-permissioned-kyc-transfer","How does KYC/allowlisting work for permissioned RWA tokens?"],
  ["qa","/qa/crypto-rwa-erc7540-async-redeem","What is ERC-7540 asynchronous redemption for tokenized funds?"],
  ["qa","/qa/crypto-rwa-tokenized-repo-collateral","What is tokenized repo and how does it work as collateral?"],
  ["qa","/qa/crypto-rwa-tokenized-gold-liquidity-premium","Why do tokenized gold tokens trade at a premium or discount to spot gold?"],
  ["qa","/qa/crypto-rwa-tokenized-private-credit-default","What are the risks of tokenized private credit funds?"],
  ["qa","/qa/crypto-rwa-tokenized-fund-nav-stale","Why does my tokenized fund's price not update on weekends?"],
  ["qa","/qa/crypto-rwa-accredited-investor-verification","How do I get verified as an accredited or eligible investor for tokenized RWAs?"],
  ["qa","/qa/crypto-rwa-custody-crypto-vs-bank-trust","Who holds the assets behind an RWA token and what if the custodian fails?"],
  ["qa","/qa/crypto-rwa-onchain-treasury-collateral-ltv","How much can I borrow against tokenized Treasury collateral in DeFi?"],
  ["qa","/qa/crypto-rwa-tokenized-bond-duration-rate-risk","How do interest rate changes affect tokenized bonds and Treasury tokens?"],
  ["qa","/qa/crypto-macro-cpi-report-release-time-impact","When is US CPI released and why does it move crypto prices?"],
  ["qa","/qa/crypto-macro-cpi-core-vs-headline","What is the difference between headline CPI and core CPI?"],
  ["qa","/qa/crypto-macro-fomc-meeting-schedule-dot-plot","What is the FOMC schedule and what is the dot plot?"],
  ["qa","/qa/crypto-macro-fed-rate-decision-crypto-impact","How does a Fed rate hike or cut affect crypto?"],
  ["qa","/qa/crypto-macro-powell-press-conference-volatility","Why is there volatility during the Fed chair's press conference?"],
  ["qa","/qa/crypto-macro-pce-inflation-vs-cpi","What is PCE inflation and why does the Fed prefer it over CPI?"],
  ["qa","/qa/crypto-macro-nonfarm-payrolls-release","What is the nonfarm payrolls report and how does it affect crypto?"],
  ["qa","/qa/crypto-macro-unemployment-rate-recession-signal","How does a rising unemployment rate signal recession and affect crypto?"],
  ["qa","/qa/crypto-macro-real-yield-tips-crypto","What are real yields (TIPS) and why do they matter for crypto?"],
  ["qa","/qa/crypto-macro-dxy-dollar-index-crypto","How does the US Dollar Index (DXY) affect Bitcoin and crypto?"],
  ["qa","/qa/crypto-macro-us-10y-treasury-yield-crypto","Why do rising 10-year Treasury yields pressure crypto?"],
  ["qa","/qa/crypto-macro-balance-sheet-qt-liquidity","How does Fed quantitative tightening (QT) affect crypto liquidity?"],
  ["qa","/qa/crypto-macro-reverse-repo-tga-liquidity","What are the reverse repo (RRP) and Treasury General Account (TGA) and why do they matter?"],
  ["qa","/qa/crypto-macro-m2-money-supply-bitcoin","Is Bitcoin correlated with global M2 money supply?"],
  ["qa","/qa/crypto-macro-risk-on-risk-off-regime","What does risk-on / risk-off mean and how does crypto fit in?"],
  ["qa","/qa/crypto-macro-china-stimulus-crypto","How does China's economic stimulus affect crypto markets?"],
  ["qa","/qa/crypto-macro-boj-yen-carry-trade-unwind","What is the yen carry trade and how did its unwind hit crypto?"],
  ["qa","/qa/crypto-macro-etf-net-flows-price-impact","Do spot Bitcoin ETF net inflows drive the BTC price?"],
  ["qa","/qa/crypto-macro-basis-trade-treasury-yield","How is the Treasury basis trade linked to crypto markets?"],
  ["qa","/qa/crypto-macro-halving-supply-cycle","How does the Bitcoin halving interact with macro liquidity cycles?"],
  ["qa","/qa/crypto-dominance-btc-dominance-formula","How is Bitcoin dominance calculated and what does it mean?"],
  ["qa","/qa/crypto-dominance-eth-btc-ratio","What does the ETH/BTC ratio tell me about the market?"],
  ["qa","/qa/crypto-dominance-altseason-indicator","What are the signs of an altseason and how is it measured?"],
  ["qa","/qa/crypto-dominance-stablecoin-dominance-meaning","What does stablecoin dominance mean for the crypto market?"],
  ["qa","/qa/crypto-dominance-total-crypto-market-cap","How is total crypto market cap calculated and why does it matter?"],
  ["qa","/qa/crypto-dominance-excluding-stablecoins","Why do analysts sometimes exclude stablecoins from dominance calculations?"],
  ["qa","/qa/crypto-flows-etf-net-inflow-impact","How do ETF net flows relate to ETH/BTC and altcoin prices?"],
  ["qa","/qa/crypto-flows-stablecoin-supply-change","Why does stablecoin supply growth matter as a liquidity signal?"],
  ["qa","/qa/crypto-flows-exchange-netflow-reserves","What do exchange netflows and reserves mean for price?"],
  ["qa","/qa/crypto-flows-whale-wallet-transfers","How do I interpret large whale wallet transfers?"],
  ["qa","/qa/crypto-flows-futures-oi-leverage-ratio","What is the OI/market cap or leverage ratio and why does it matter?"],
  ["qa","/qa/crypto-flows-funding-rate-macro","How do aggregate funding rates indicate market sentiment?"],
  ["qa","/qa/crypto-flows-onchain-mvrv-z-score","What is the MVRV Z-Score and how is it interpreted?"],
  ["qa","/qa/crypto-flows-sopr-realized-profit","What does SOPR (Spent Output Profit Ratio) tell me?"],
  ["qa","/qa/crypto-flows-nupl-holder-loss","What is NUPL and how does it read market sentiment?"],
  ["qa","/qa/crypto-flows-long-term-holder-supply","What does long-term holder supply tell me about the market?"],
  ["qa","/qa/crypto-flows-hash-ribbon-miner","What is the Hash Ribbon indicator and what does it signal?"],
  ["qa","/qa/crypto-flows-puell-multiple-miner-revenue","What is the Puell Multiple and how is it used?"],
  ["qa","/qa/crypto-flows-cdd-dormancy","What are Coin Days Destroyed and dormancy in on-chain analysis?"],
  ["qa","/qa/crypto-flows-exchange-inflow-spike-drop","Why do exchange inflows spike before price drops?"],
  ["qa","/qa/crypto-flows-etf-premium-nav","What is an ETF premium/discount to NAV and why did GBTC trade at a discount?"],
  ["qa","/qa/crypto-cex2-binance-withdraw-min-network","Why does Binance reject my withdrawal for being below the minimum or the wrong network?"],
  ["qa","/qa/crypto-cex2-binance-fee-bnb-discount-vip","How does Binance's BNB fee discount and VIP tier work?"],
  ["qa","/qa/crypto-cex2-binance-cancel-replace-api","How do I cancel and replace an order with the Binance API?"],
  ["qa","/qa/crypto-cex2-binance-listenkey-websocket-stream","How does Binance's listenKey user data stream work?"],
  ["qa","/qa/crypto-cex2-binance-orderbook-snapshot-diff-sync","How do I sync a local order book with Binance depth snapshot plus diff stream?"],
  ["qa","/qa/crypto-cex2-binance-testnet-futures-api","How do I test my Binance bot on testnet before using mainnet?"],
  ["qa","/qa/crypto-cex2-binance-subaccount-transfer","How do I move funds between Binance master account and sub-accounts?"],
  ["qa","/qa/crypto-cex2-binance-position-mode-one-way-hedge","What is the difference between one-way and hedge position mode on Binance futures?"],
  ["qa","/qa/crypto-cex2-binance-tpsl-stop-orders-query","How do Binance futures stop/TP orders work and how do I list them?"],
  ["qa","/qa/crypto-cex2-binance-bracket-oco-order","How do I place an OCO or bracket order on Binance?"],
  ["qa","/qa/crypto-cex2-binance-kyc-address-proof","When does Binance ask for proof of address and what documents work?"],
  ["qa","/qa/crypto-cex2-binance-deposit-memo-erc20-no-tag","Do ERC-20 deposits need a memo/tag on Binance?"],
  ["qa","/qa/crypto-cex2-bybit-2fa-google-lost","What do I do if I lose my Bybit Google Authenticator?"],
  ["qa","/qa/crypto-cex2-bybit-unified-trading-account","How does Bybit's Unified Trading Account (UTA) work and should I upgrade?"],
  ["qa","/qa/crypto-cex2-bybit-kyc-liveness-failed","Why did Bybit's KYC liveness check fail and how do I pass it?"],
  ["qa","/qa/crypto-cex2-bybit-copy-trading-lead-fee","How do Bybit copy trading fees and profit sharing work for lead traders?"],
  ["qa","/qa/crypto-cex2-bybit-spot-oco-order","How do I place a spot OCO order on Bybit?"],
  ["qa","/qa/crypto-cex2-okx-trading-password-set","What is OKX's trading password and when do I need it?"],
  ["qa","/qa/crypto-cex2-okx-account-mode-multi-currency","What are OKX's account modes (spot, single-currency margin, multi-currency margin, portfolio margin)?"],
  ["qa","/qa/crypto-cex2-okx-withdrawal-email-verification","Why does OKX ask for email verification on every withdrawal?"],
  ["qa","/qa/crypto-cex2-coinbase-advanced-trade-vs-simple","What is the difference between Coinbase Simple Trade and Advanced Trade?"],
  ["qa","/qa/crypto-cex2-coinbase-earn-staking-opt-in","How does Coinbase staking (Earn) work and how do I opt out?"],
  ["qa","/qa/crypto-cex2-coinbase-withdrawal-address-book","How does Coinbase's address book / trusted address whitelist work?"],
  ["qa","/qa/crypto-cex2-coinbase-recurring-buy-schedule","How do recurring buys work on Coinbase and what do they cost?"],
  ["qa","/qa/crypto-cex2-coinbase-tax-csv-export","How do I export my Coinbase transaction history for taxes?"],
  ["qa","/qa/crypto-cex2-coinbase-case-review-wait","Why is my Coinbase account under review and how long does it take?"],
  ["qa","/qa/crypto-cex2-coinbase-deposit-pending-eth","Why is my ETH deposit to Coinbase still pending?"],
  ["qa","/qa/crypto-cex2-upbit-krw-fee-schedule","What are Upbit's trading fees on KRW and crypto markets?"],
  ["qa","/qa/crypto-cex2-upbit-orderbook-api-websocket","How do I get Upbit order book data via the API?"],
  ["qa","/qa/crypto-cex2-upbit-krw-withdraw-bank-account","How do I withdraw KRW from Upbit to my bank account?"],
  ["qa","/qa/crypto-cex2-upbit-deposit-address-memo","Does Upbit require a memo/tag for crypto deposits?"],
  ["qa","/qa/crypto-cex2-upbit-investment-warning-token","What does Upbit's 'investment warning' designation mean?"],
  ["qa","/qa/crypto-cex2-bithumb-account-verify-deposit","How do I verify my bank account on Bithumb (1-won deposit)?"],
  ["qa","/qa/crypto-cex2-bithumb-krw-withdraw-account","Why is my Bithumb KRW withdrawal blocked or delayed?"],
  ["qa","/qa/crypto-cex2-bithumb-fee-rate-actual","What is Bithumb's trading fee and are there discounts?"],
  ["qa","/qa/crypto-cex2-kraken-2fa-master-key","How does Kraken's 2FA and master key work?"],
  ["qa","/qa/crypto-cex2-kraken-xrp-withdrawal-memo","How do I withdraw XRP from Kraken and what memo/tag do I need?"],
  ["qa","/qa/crypto-cex2-kraken-pro-api-rate-limit","How do Kraken Pro API rate limits and call counters work?"],
  ["qa","/qa/crypto-cex2-kraken-staking-opt-out","How do I opt out of or unstake from Kraken staking?"],
  ["qa","/qa/crypto-cex2-gateio-kucoin-mexc-fee-compare","How do Gate.io, KuCoin and MEXC fees compare for small traders?"],
  ["qa","/qa/crypto-cex2-api-order-filter-lot-size-tick","Why does my order fail the LOT_SIZE or PRICE_FILTER check on the exchange API?"],
  ["qa","/qa/crypto-cex2-api-order-status-values","What do the order status values NEW, PARTIALLY_FILLED, FILLED, CANCELED, EXPIRED mean?"],
  ["qa","/qa/crypto-cex2-api-cancel-all-open-orders","How do I cancel all open orders for a symbol with the exchange API?"],
  ["qa","/qa/crypto-cex2-api-rate-limit-weight-headers","How do exchange API rate-limit weight headers work?"],
  ["qa","/qa/crypto-cex2-api-hmac-sha256-signature","How is the Binance HMAC-SHA256 API signature built?"],
  ["qa","/qa/crypto-cex2-api-ed25519-key-okx","Does OKX support Ed25519 or RSA API keys instead of HMAC?"],
  ["qa","/qa/crypto-cex2-api-passphrase-header-okx-kucoin","How does the API passphrase work on OKX and KuCoin?"],
  ["qa","/qa/crypto-cex2-api-user-data-stream-listen","How do I subscribe to private account events (fills, balances) via WebSocket?"],
  ["qa","/qa/crypto-cex2-api-ws-ping-pong-keepalive","Why does my exchange WebSocket disconnect after a few minutes?"],
  ["qa","/qa/crypto-cex2-api-clock-skew-recvwindow","Why do I get timestamp or recvWindow errors from the exchange API?"],
  ["qa","/qa/crypto-cex2-api-testnet-faucet-funds","Where do I get test funds for exchange API testnets?"],
  ["qa","/qa/crypto-cex2-api-key-permissions-trade-only","What permissions should a trading bot's API key have?"],
  ["qa","/qa/crypto-cex2-api-key-ip-whitelist-change","Why did my API key stop working after I changed my server IP?"],
  ["qa","/qa/crypto-cex2-api-readonly-key-tax-tool","Is a read-only API key safe to connect to a tax or portfolio tool?"],
  ["qa","/qa/crypto-cex2-api-request-timeout-idempotency","How do I retry exchange API orders safely without duplicating them?"],
  ["qa","/qa/crypto-cex2-api-order-reject-post-only","Why does my post-only order come back EXPIRED or rejected on the API?"],
  ["qa","/qa/crypto-cex2-api-reduce-only-futures-order","How does reduceOnly work in futures API orders?"],
  ["qa","/qa/crypto-cex2-api-max-open-orders-limit","Why does the exchange reject my order with 'too many open orders'?"],
  ["qa","/qa/crypto-cex2-api-futures-leverage-endpoint","How do I change leverage and margin type via the futures API?"],
  ["qa","/qa/crypto-cex2-2fa-authenticator-new-phone","How do I move my exchange Google Authenticator 2FA to a new phone?"],
  ["qa","/qa/crypto-cex2-2fa-hardware-security-key-yubikey","Can I use a hardware security key (YubiKey) as exchange 2FA?"],
  ["qa","/qa/crypto-cex2-2fa-app-push-verification","Is app-based push 2FA safer than SMS or an authenticator app?"],
  ["qa","/qa/crypto-cex2-withdrawal-whitelist-wait-period","Why do exchanges hold withdrawals to newly added addresses for 24-48 hours?"],
  ["qa","/qa/crypto-cex2-email-confirm-withdrawal-link","How does email confirmation on withdrawals work and what are the risks?"],
  ["qa","/qa/crypto-cex2-session-device-logout","How do I see and log out active sessions and devices on my exchange account?"],
  ["qa","/qa/crypto-cex2-anti-phishing-code-email","What is an anti-phishing code and how do I use it?"],
  ["qa","/qa/crypto-cex2-account-frozen-appeal-steps","My exchange account is frozen — what are the steps to appeal?"],
  ["qa","/qa/crypto-cex2-kyc-address-proof-document","What documents are accepted as proof of address for exchange KYC?"],
  ["qa","/qa/crypto-cex2-travel-rule-self-hosted-proof","What information do exchanges require for a withdrawal to my own wallet (travel rule)?"],
  ["qa","/qa/crypto-cex2-proof-of-address-signed-message","How do I sign a message to prove I own a wallet address for an exchange?"],
  ["qa","/qa/crypto-cex2-source-of-funds-verification","What is a source-of-funds request and what documents satisfy it?"],
  ["qa","/qa/crypto-cex2-deposit-source-exchange-proof","How do I prove the source of a crypto deposit from another exchange?"],
  ["qa","/qa/crypto-cex2-sim-swap-hardware-key-protect","How do I protect my exchange account from SIM swap attacks?"],
  ["qa","/qa/crypto-cex2-passkey-login-support","Can I log in to my exchange account with a passkey?"],
  ["qa","/qa/crypto-cex2-browser-extension-session-risk","Can a malicious browser extension steal my exchange session?"],
  ["qa","/qa/crypto-cex2-account-closure-process","How do I close my exchange account?"],
  ["qa","/qa/crypto-cex2-inactive-account-fee","Do exchanges charge fees on inactive accounts?"],
  ["qa","/qa/crypto-cex2-card-payment-credit-fee","What fees apply when I buy crypto with a credit or debit card?"],
  ["qa","/qa/crypto-cex2-p2p-escrow-release-steps","How do I complete a P2P trade on an exchange safely (escrow release)?"],
  ["qa","/qa/crypto-cex2-tax-trade-history-export-method","How do I export and format my exchange trade history for taxes?"],
  ["qa","/qa/crypto-cex2-tax-lot-tracking-average-cost","How do I track cost basis lots when the exchange only shows an average price?"],
  ["qa","/qa/crypto-cex2-tax-transfer-between-own-accounts","Is moving crypto between my own accounts or exchanges taxable?"],
  ["qa","/qa/crypto-cex2-tax-fee-deductibility-cost-basis","Are trading fees and network fees deductible from crypto taxes?"],
  ["qa","/qa/crypto-cex2-tax-referral-rebate-income","How are exchange referral rebates and commissions taxed?"],
  ["qa","/qa/crypto-cex2-tax-staking-reward-exchange-report","How are staking rewards on an exchange reported for tax?"],
  ["qa","/qa/crypto-cex2-tax-futures-pnl-report","How do I get my futures PnL report for taxes from an exchange?"],
  ["qa","/qa/crypto-cex2-tax-convert-trade-event","Is using an exchange's Convert function a taxable trade?"],
  ["qa","/qa/crypto-cex2-tax-small-balance-dust-convert","Is converting small dust balances on an exchange taxable?"],
  ["qa","/qa/crypto-cex2-tax-earn-flexible-redemption","Is redeeming from exchange Earn (flexible/locked) a taxable event?"],
  ["qa","/qa/crypto-cex2-tax-withdrawal-fee-record","How do I record exchange withdrawal fees for tax purposes?"],
  ["qa","/qa/crypto-cex2-tax-deposit-fee-record","Do crypto deposits to an exchange have fees, and how are they recorded?"],
  ["qa","/qa/crypto-cex2-accounting-reconcile-ledger","How do I reconcile my crypto ledger across exchanges and wallets?"],
  ["qa","/qa/crypto-cex2-tax-pnl-api-vs-export-difference","Why does my exchange's PnL display differ from my tax report?"],
  ["qa","/qa/crypto-cex2-tax-1099-da-exchange-reports","What does a 1099-DA from a US exchange report?"],
  ["qa","/qa/crypto-cex2-tax-w8ben-nonresident-exchange","What is a W-8BEN and when does an exchange ask for it?"],
  ["qa","/qa/crypto-cex2-tax-korea-overseas-exchange-reporting","Do I need to report overseas crypto exchange accounts to the Korean tax authority?"],
  ["qa","/qa/crypto-cex2-tax-bank-transfer-purchase-record","What records do I need for crypto bought by bank transfer?"],
  ["qa","/qa/crypto-cex2-tax-p2p-trade-record-verification","What records should I keep for P2P crypto trades for tax and audit?"],
  ["qa","/qa/crypto-cex2-tax-csv-import-cointracking","How do I import exchange CSVs into a tax tool like CoinTracking without errors?"],
  ["qa","/qa/crypto-cex2-tax-audit-trail-records","What records should I keep and how long for a crypto tax audit?"],
  ["qa","/qa/solana-phantom-second-account-address","Why does Phantom show a different address for my second account?"],
  ["qa","/qa/solana-phantom-swap-fee-who-charges","Who charges the fee when I swap inside Phantom?"],
  ["qa","/qa/solana-phantom-sell-button-converts-to-usdc","Why does Phantom's Sell button convert my token to USDC?"],
  ["qa","/qa/solana-phantom-user-rejected-4001","What does Phantom's error 4001 User rejected the request mean?"],
  ["qa","/qa/solana-phantom-dapp-blocked-settings","Why does Phantom say this site is not allowed to connect?"],
  ["qa","/qa/solana-phantom-watch-only-address-import","Can Phantom import a watch-only address without the seed phrase?"],
  ["qa","/qa/solana-phantom-two-seeds-merge-accounts","How do I use two different Phantom recovery phrases in one install?"],
  ["qa","/qa/solana-phantom-mobile-passcode-biometrics","How does Phantom's mobile passcode or Face ID lock work?"],
  ["qa","/qa/solana-phantom-extension-reset-cache","How do I reset the Phantom extension without losing my wallet?"],
  ["qa","/qa/solana-phantom-mobile-safari-deeplink-connect","Why does a dapp in mobile Safari fail to open Phantom?"],
  ["qa","/qa/solana-phantom-mobile-redirect-return-fail","Why does Phantom not return to the dapp after I approve a transaction?"],
  ["qa","/qa/solana-phantom-iframe-ui-unsupported","Why does Phantom not open when a dapp runs inside an iframe?"],
  ["qa","/qa/solana-phantom-token-specific-slippage","How do I set a different slippage limit for one token in Phantom?"],
  ["qa","/qa/solana-phantom-devnet-tokens-vanish-mainnet-switch","Why do my Phantom tokens disappear after switching back to mainnet?"],
  ["qa","/qa/solana-phantom-spam-token-airdrop-hide","Why did a token I never bought appear in my Phantom wallet?"],
  ["qa","/qa/solana-phantom-nft-not-showing-compressed","Why is my compressed NFT missing from Phantom?"],
  ["qa","/qa/solana-phantom-price-feed-source","Where does Phantom get the token price it displays?"],
  ["qa","/qa/solana-phantom-offramp-bank-withdraw","How does Phantom's cash-out to a bank work, and what can fail?"],
  ["qa","/qa/solana-phantom-send-to-sol-domain-resolve","Does Phantom resolve a .sol name when I paste it in Send?"],
  ["qa","/qa/solana-phantom-mobile-sync-qr-extension","How do I move a Phantom wallet from the extension to the phone app?"],
  ["qa","/qa/solana-phantom-extension-state-stale-tabs","Why does Phantom show my old balance in one browser tab?"],
  ["qa","/qa/solana-phantom-session-expired-browser-restart","Why do I have to reconnect after restarting the browser?"],
  ["qa","/qa/solana-phantom-ledger-blind-signing-enable","Why does Phantom say blind signing must be enabled on my Ledger?"],
  ["qa","/qa/solana-solflare-ledger-passphrase-address","Why does Solflare show a different address for my Ledger with a passphrase?"],
  ["qa","/qa/solana-solflare-stake-minimum-validator","Why does Solflare refuse to stake a small amount of SOL?"],
  ["qa","/qa/solana-solflare-earn-apy-source","Where does the APY in Solflare Earn come from?"],
  ["qa","/qa/solana-solflare-qr-pair-web-mobile","How does Solflare's QR pairing link the mobile app to the web wallet?"],
  ["qa","/qa/solana-solflare-network-cluster-switch","How do I switch Solflare to mainnet, devnet or a custom cluster?"],
  ["qa","/qa/solana-solflare-add-custom-token-mint","How do I add a token to Solflare by its mint address?"],
  ["qa","/qa/solana-solflare-passphrase-derivation-index","Why does importing my seed into Solflare land on an empty account?"],
  ["qa","/qa/solana-solflare-add-account-derivation","What is the difference between creating a new wallet and adding an account in Solflare?"],
  ["qa","/qa/solana-solflare-spl-send-no-sol-fee","Why can't Solflare send an SPL token when the wallet has no SOL?"],
  ["qa","/qa/solana-solflare-priority-fee-preset","How do I set a custom priority fee in Solflare?"],
  ["qa","/qa/solana-solflare-onramp-payment-declined","Why did my Solflare card purchase fail at the payment step?"],
  ["qa","/qa/solana-solflare-import-keystore-json","Can Solflare import a Solana CLI keypair JSON file?"],
  ["qa","/qa/solana-solflare-ledger-derivation-path-change","Why did my Ledger address change in Solflare after a firmware update?"],
  ["qa","/qa/solana-solflare-dust-token-sweep","How do I close empty token accounts in Solflare to reclaim SOL?"],
  ["qa","/qa/solana-solflare-shield-warning","What does Solflare do when it flags a transaction as risky?"],
  ["qa","/qa/solana-solflare-multiple-devices-conflict","What happens if the same Solflare wallet is open on two devices?"],
  ["qa","/qa/solana-solflare-extension-not-injected","Why doesn't a dapp detect Solflare in my browser?"],
  ["qa","/qa/solana-token-2022-withdraw-excess-lamports-instruction","How does the WithdrawExcessLamports instruction work on a Token-2022 mint?"],
  ["qa","/qa/solana-token-2022-transfer-fee-authority-change","How do I change or remove a Token-2022 transfer fee after minting?"],
  ["qa","/qa/solana-token-2022-whole-balance-transfer-fee-error","Why does transferring my whole Token-2022 fee-token balance fail?"],
  ["qa","/qa/solana-spl-token-close-account-authority-owner","Who can close an SPL token account, the owner or the close authority?"],
  ["qa","/qa/solana-spl-token-delegate-cleared-after-transfer","Why did my token delegate disappear after a transfer?"],
  ["qa","/qa/solana-spl-token-max-decimals","Is there a maximum number of decimals for an SPL token mint?"],
  ["qa","/qa/solana-spl-token-metadata-byte-limits","What are the byte limits for a token name, symbol and URI?"],
  ["qa","/qa/solana-spl-token-metadata-json-required-fields","Which fields must a token metadata JSON file include?"],
  ["qa","/qa/solana-spl-token-freeze-authority-revoked-thaw","Can a frozen SPL account be thawed after the freeze authority is revoked?"],
  ["qa","/qa/solana-spl-token-transferchecked-adds-decimals-check","What does TransferChecked check that a plain Transfer does not?"],
  ["qa","/qa/solana-spl-token-burn-full-supply-mint-open","Does burning the entire supply close the mint account?"],
  ["qa","/qa/solana-spl-token-approve-zero-address-delegate","What happens if I approve the zero address or the owner as a delegate?"],
  ["qa","/qa/solana-token-2022-balance-shows-less-than-sent","Why does my Token-2022 balance show less than I sent?"],
  ["qa","/qa/solana-spl-token-mintto-multisig-missing-signature","Why does MintTo fail when the mint authority is a multisig?"],
  ["qa","/qa/solana-spl-token-zero-amount-transfer-fee","Does a zero-amount SPL transfer cost a fee?"],
  ["qa","/qa/solana-token-2022-extension-init-order","In what order must Token-2022 mint extensions be initialized?"],
  ["qa","/qa/solana-token-2022-wallet-zero-balance-extension","Why does my Token-2022 token show a zero balance in some wallets?"],
  ["qa","/qa/solana-token-2022-tlv-uninitialized-padding","What is the uninitialized padding in a Token-2022 account?"],
  ["qa","/qa/solana-spl-token-metadata-update-authority-none","What happens if I set a token's metadata update authority to none?"],
  ["qa","/qa/solana-spl-token-emoji-symbol-metadata","How are emoji symbols stored in a token's metadata?"],
  ["qa","/qa/solana-spl-token-arithmetic-overflow-mintto","Why does MintTo fail with an arithmetic overflow error?"],
  ["qa","/qa/solana-spl-token-mintto-frozen-account-error","Why does MintTo fail when the destination token account is frozen?"],
  ["qa","/qa/solana-spl-token-send-to-address-without-ata","Can I send an SPL token to an address that has no token account yet?"],
  ["qa","/qa/solana-token-2022-required-memo-instruction-order","Where must the memo instruction go for a Token-2022 required memo token?"],
  ["qa","/qa/solana-token-2022-embedded-metadata-max-length","How much data can Token-2022 embedded metadata hold?"],
  ["qa","/qa/solana-token-2022-confidential-pending-balance","What are pending and available balances in a confidential transfer account?"],
  ["qa","/qa/solana-spl-token-metadata-creator-verified-limit","Why does a token's creator show as unverified on an explorer?"],
  ["qa","/qa/solana-spl-token-approve-checked-vs-approve","What is the difference between Approve and ApproveChecked?"],
  ["qa","/qa/solana-spl-token-t22-transfer-hook-accounts-missing","Why does a Token-2022 transfer hook fail with a missing account?"],
  ["qa","/qa/solana-spl-token-mint-already-initialized-error","Why does InitializeMint fail with account already in use?"],
  ["qa","/qa/solana-rent-exempt-minimum-formula","How is the rent-exempt minimum calculated from an account's size?"],
  ["qa","/qa/solana-rent-ata-creation-sender-pays","Who pays when an exchange withdrawal creates a new token account for me?"],
  ["qa","/qa/solana-rent-epoch-collection-paying-account","Why is my account paying rent every epoch?"],
  ["qa","/qa/solana-rent-reclaim-closed-token-account","How do I get back the SOL locked in a closed token account?"],
  ["qa","/qa/solana-ata-derivation-token-2022-program","How do I compute the correct ATA address for a Token-2022 mint?"],
  ["qa","/qa/solana-ata-one-per-owner-mint","Can two token accounts for the same mint belong to one wallet?"],
  ["qa","/qa/solana-ata-close-rent-destination-owner","Can an ATA be closed to a different destination than the owner?"],
  ["qa","/qa/solana-rent-token-2022-account-higher","Why does a Token-2022 token account need more rent than an SPL one?"],
  ["qa","/qa/solana-rent-epoch-field-explained","What does the rentEpoch field in a Solana account mean?"],
  ["qa","/qa/solana-rent-stake-account-reserve-amount","How much SOL is reserved for a stake account's rent?"],
  ["qa","/qa/solana-rent-topup-below-exempt-transfer-fails","Why does a SOL transfer fail when it would leave an account below rent-exempt?"],
  ["qa","/qa/solana-rent-zero-lamports-account-purged","When does Solana delete an account whose balance reaches zero?"],
  ["qa","/qa/solana-ata-derivation-seed-order-wrong-owner","Why does my derived associated token account address not match the wallet's?"],
  ["qa","/qa/solana-ata-create-and-transfer-one-transaction","How do I create an ATA and send tokens in the same transaction?"],
  ["qa","/qa/solana-rent-dust-ata-locked-sol","Why do many small airdrops lock up my SOL in rent?"],
  ["qa","/qa/solana-rent-exempt-minimum-empty-wallet","What is the rent-exempt minimum for a wallet with no data?"],
  ["qa","/qa/solana-rent-mint-account-create-insufficient-lamports","Why does creating an SPL mint fail with insufficient lamports for rent?"],
  ["qa","/qa/solana-rent-batch-close-empty-token-accounts","How can I close many empty token accounts in one transaction?"],
  ["qa","/qa/solana-token-account-vs-wallet-account","What is the difference between a wallet account and a token account?"],
  ["qa","/qa/solana-rent-exempt-lamports-spendable-below-minimum","Are the lamports that make up the rent-exempt minimum spendable?"],
  ["qa","/qa/solana-rent-close-token-2022-mint","How do I close a Token-2022 mint account and get its rent back?"],
  ["qa","/qa/solana-ata-account-not-found-token-send","What does account not found mean when sending an SPL token?"],
  ["qa","/qa/solana-ata-idempotent-existing-account-result","Does createIdempotent fail if the associated token account already exists?"],
  ["qa","/qa/solana-rent-stake-withdraw-remaining-lamports","Why are lamports still in my stake account after I withdraw?"],
  ["qa","/qa/solana-rent-locked-sol-not-in-wallet-balance","Why is some of my SOL not available to spend even though the wallet shows it?"],
  ["qa","/qa/solana-ata-create-missing-system-program","Why does createAssociatedTokenAccount fail without the System Program account?"],
  ["qa","/qa/solana-ata-create-owner-different-from-payer","How do I create a token account owned by another address?"],
  ["qa","/qa/solana-rent-lamports-per-sol-conversion","How many lamports are in one SOL?"],
  ["qa","/qa/solana-ata-close-frozen-token-account","Why can't I close a frozen token account?"],
  ["qa","/qa/solana-rent-charged-on-128-byte-overhead","Why is rent charged for 128 extra bytes on every account?"],
  ["qa","/qa/solana-jupiter-swap-failed-custom-error-6001","Why does a Jupiter swap land as failed with custom error 6001?"],
  ["qa","/qa/solana-jupiter-maxhops-param-quote","What does the maxHops parameter change in a Jupiter quote?"],
  ["qa","/qa/solana-jupiter-exclude-dexes-param","How do I exclude a specific DEX from a Jupiter route?"],
  ["qa","/qa/solana-jupiter-quote-minimum-received-zero","Why is the minimum received amount zero in my Jupiter quote?"],
  ["qa","/qa/solana-jupiter-swap-two-transactions-route","Why does Jupiter split my swap into two transactions?"],
  ["qa","/qa/solana-jupiter-limit-order-close-rent-refund","How do I close a finished Jupiter limit order and get its rent back?"],
  ["qa","/qa/solana-jupiter-dca-close-rent-refund","How do I close a finished Jupiter DCA order to reclaim its rent?"],
  ["qa","/qa/solana-jupiter-perps-add-collateral-instruction","How do I add collateral to a Jupiter Perps position?"],
  ["qa","/qa/solana-jupiter-perps-decrease-position-instruction","How does decreasing a Jupiter Perps position work?"],
  ["qa","/qa/solana-jupiter-perps-jlp-deposit-withdraw","How do I deposit into or withdraw from the Jupiter JLP pool?"],
  ["qa","/qa/solana-jupiter-price-api-v3-no-price","Why does the Jupiter Price API v3 return no price for a token?"],
  ["qa","/qa/solana-jupiter-token-api-v2-tags","What do the tag lists on Jupiter Token API v2 mean?"],
  ["qa","/qa/solana-jupiter-swap-feeaccount-param","What does the feeAccount parameter do on the Jupiter swap request?"],
  ["qa","/qa/solana-jupiter-api-key-rate-limit-headers","How do Jupiter API keys change rate limits and which endpoints need one?"],
  ["qa","/qa/solana-jupiter-limit-order-cancel-authority","Who can cancel my Jupiter limit order?"],
  ["qa","/qa/solana-raydium-clmm-collect-fees-owner-only","Who can collect the fees from a Raydium CLMM position?"],
  ["qa","/qa/solana-raydium-launchlab-migration-pool","What happens when a Raydium LaunchLab token completes its curve?"],
  ["qa","/qa/solana-raydium-cpmm-create-pool-permissionless","Why can't I create a Raydium pool for my token?"],
  ["qa","/qa/solana-jupiter-dynamic-compute-unit-limit","What does dynamicComputeUnitLimit do in a Jupiter swap request?"],
  ["qa","/qa/solana-raydium-amm-v4-deposit-slippage","How do I add liquidity to a Raydium AMM v4 pool without a slippage error?"],
  ["qa","/qa/solana-jupiter-prioritization-fee-lamports-object","What does prioritizationFeeLamports accept in a Jupiter swap request?"],
  ["qa","/qa/solana-jupiter-swapmode-exactout-fields","What changes in a Jupiter quote when swapMode is ExactOut?"],
  ["qa","/qa/solana-raydium-clmm-close-position-rent-refund","How do I close a Raydium CLMM position and reclaim its rent?"],
  ["qa","/qa/solana-raydium-clmm-rewards-not-claiming","Why can't I claim rewards from my Raydium CLMM position?"],
  ["qa","/qa/solana-raydium-farm-vs-clmm-reward","What is the difference between a Raydium farm and CLMM reward?"],
  ["qa","/qa/solana-raydium-sdk-v1-vs-v2","What is the difference between Raydium SDK v1 and v2?"],
  ["qa","/qa/solana-raydium-amm-v4-swap-fee-split","What fees does a Raydium AMM v4 pool charge on each swap?"],
  ["qa","/qa/solana-meteora-dlmm-position-owner-nft","Who owns a Meteora DLMM position and how do I transfer it?"],
  ["qa","/qa/solana-jupiter-swap-sol-vs-wsol-route","Why does a Jupiter swap route through wrapped SOL when I swap native SOL?"],
  ["qa","/qa/solana-jupiter-dca-cycle-number-count","How many DCA cycles does one Jupiter DCA order allow?"],
  ["qa","/qa/solana-pumpfun-token-decimals-6","How many decimals does a pump.fun token use and how does that change my price math?"],
  ["qa","/qa/solana-pumpfun-buy-with-usdc-not-supported","Can I buy a pump.fun bonding curve token with USDC?"],
  ["qa","/qa/solana-pumpfun-trade-during-migration-window","What happens if my pump.fun trade lands while the token is migrating?"],
  ["qa","/qa/solana-pumpfun-name-symbol-uri-byte-limits","How long can a pump.fun token's name, symbol and metadata URI be?"],
  ["qa","/qa/solana-pumpfun-price-impact-sell-vs-buy","Why is the price impact larger when selling a pump.fun token than when buying it?"],
  ["qa","/qa/solana-pumpswap-coin-creator-vault","What is the coin creator vault on PumpSwap?"],
  ["qa","/qa/solana-pumpfun-minimum-buy-amount","Is there a minimum SOL amount to buy a pump.fun token?"],
  ["qa","/qa/solana-pumpfun-token-social-links-source","Where does a pump.fun token's website or X link come from?"],
  ["qa","/qa/solana-launchpad-fair-launch-vs-presale","What is a fair launch on a Solana launchpad?"],
  ["qa","/qa/solana-jupiter-swap-api-platform-fee-bps-zero","Can I send a Jupiter swap with platformFeeBps set to zero?"],
  ["qa","/qa/solana-pumpfun-token-mint-authority-none","Does a pump.fun token have a mint authority or a freeze authority?"],
  ["qa","/qa/solana-pumpfun-creator-field-onchain","Where is a pump.fun token's creator stored on chain?"],
  ["qa","/qa/solana-pumpfun-logs-subscribe-new-tokens","How do I listen for new pump.fun token creations in real time?"],
  ["qa","/qa/solana-pumpfun-vs-launchlab-fees","How do pump.fun and Raydium LaunchLab fees compare?"],
  ["qa","/qa/solana-pumpswap-vs-raydium-migrated-token","What is different about trading a pump.fun token on PumpSwap compared with Raydium?"],
  ["qa","/qa/solana-pumpfun-sell-preview-zero-sol-output","Why does a pump.fun sell preview show zero SOL output?"],
  ["qa","/qa/solana-pumpfun-metadata-image-storage","How does pump.fun store a token's image and metadata?"],
  ["qa","/qa/solana-pumpfun-holder-count-source","Where does the holder count on a pump.fun token page come from?"],
  ["qa","/qa/solana-pumpfun-usdc-pair-after-migration","Does a migrated pump.fun token ever trade against USDC?"],
  ["qa","/qa/solana-pumpfun-trading-bot-wallet-isolation","How should I isolate a wallet used for pump.fun trading bots?"],
  ["qa","/qa/solana-compute-budget-instructions-must-be-first","Do compute budget instructions have to be first in a transaction?"],
  ["qa","/qa/solana-compute-budget-duplicate-instruction-error","What happens if a transaction has two ComputeBudget instructions of the same type?"],
  ["qa","/qa/solana-compute-unit-price-zero-no-priority-fee","What does a compute unit price of zero mean for the priority fee?"],
  ["qa","/qa/solana-getrecentprioritizationfees-no-samples","What does getRecentPrioritizationFees return when there are no samples?"],
  ["qa","/qa/solana-priority-fee-multiple-signatures","Is the priority fee multiplied by the number of signatures?"],
  ["qa","/qa/solana-durable-nonce-compute-budget-order","Can a compute budget instruction come before a durable nonce advance?"],
  ["qa","/qa/solana-jito-tip-lamports-units","Is the Jito tip amount in lamports?"],
  ["qa","/qa/solana-jito-bundle-failure-fee-charged","If a Jito bundle fails, are transaction fees charged?"],
  ["qa","/qa/solana-jito-bundle-invalid-tip-rejected","Why was my Jito bundle rejected for an invalid tip?"],
  ["qa","/qa/solana-jito-tip-accounts-rotation","Why do the Jito tip accounts change and how do I pick one?"],
  ["qa","/qa/solana-jito-getinflightbundlestatuses-not-found","What does a Jito bundle status of not_found mean?"],
  ["qa","/qa/solana-helius-sender-vs-jito-bundle","What is Helius Sender and how does it compare with a Jito bundle?"],
  ["qa","/qa/solana-jito-bundle-timeout-retry","Should I retry a Jito bundle that timed out?"],
  ["qa","/qa/solana-priority-fee-percentile-select","Which percentile should I use from getRecentPrioritizationFees?"],
  ["qa","/qa/solana-max-priority-fee-per-transaction","Is there a maximum priority fee a transaction can pay?"],
  ["qa","/qa/solana-jito-bundle-durable-nonce","Can a Jito bundle contain a durable nonce transaction?"],
  ["qa","/qa/solana-jito-bundle-landing-slots","How many slots does a Jito bundle try to land in?"],
  ["qa","/qa/solana-jito-bundle-plus-priority-fee","Do I still need a priority fee if I send a Jito bundle?"],
  ["qa","/qa/solana-jito-bundle-transaction-order","Does the order of transactions inside a Jito bundle matter?"],
  ["qa","/qa/solana-compute-budget-request-heap-frame","What does the requestHeapFrame compute budget instruction do?"],
  ["qa","/qa/solana-memo-compute-units-cost","How many compute units does a memo instruction cost?"],
  ["qa","/qa/solana-jito-tip-instruction-not-writable","Why does a Jito bundle fail when the tip account is not writable?"],
  ["qa","/qa/solana-jito-bundle-same-account-conflict","Why does a Jito bundle fail when two transactions write the same account?"],
  ["qa","/qa/solana-priority-fee-explorer-not-shown","Why doesn't the explorer show the priority fee I paid?"],
  ["qa","/qa/solana-compute-unit-limit-max-per-transaction","What is the maximum compute unit limit for one Solana transaction?"],
  ["qa","/qa/solana-jito-bundle-vs-normal-send","Should I use a Jito bundle or a normal sendTransaction for a regular swap?"],
  ["qa","/qa/solana-compute-unit-cost-simple-transfers","How many compute units does a simple SOL or SPL transfer use?"],
  ["qa","/qa/solana-rpc-getleaderschedule-epoch","How do I get the validator leader schedule for an epoch?"],
  ["qa","/qa/solana-rpc-getblocks-with-limit","How do I list confirmed blocks with getBlocks and a limit?"],
  ["qa","/qa/solana-rpc-sendtransaction-skip-preflight","What does skipPreflight do in sendTransaction?"],
  ["qa","/qa/solana-rpc-sendtransaction-max-retries","What does maxRetries control in sendTransaction?"],
  ["qa","/qa/solana-rpc-getsignaturesforaddress-limit-1000","What is the request limit on getSignaturesForAddress?"],
  ["qa","/qa/solana-rpc-getsignaturestatuses-batch-limit","How many signatures can I check at once with getSignatureStatuses?"],
  ["qa","/qa/solana-rpc-gettokenaccountsbyowner-limit","Why does getTokenAccountsByOwner return so many accounts or fail on a limit?"],
  ["qa","/qa/solana-rpc-jsonrpc-batch-request","Can I send multiple JSON-RPC requests in one HTTP call?"],
  ["qa","/qa/solana-rpc-ws-account-subscribe-encoding","How do I subscribe to an account over websocket and pick the encoding?"],
  ["qa","/qa/solana-rpc-ws-unsubscribe-not-found","Why does accountUnsubscribe return subscription not found?"],
  ["qa","/qa/solana-rpc-ws-port-8900-vs-8899","Which port does a Solana validator use for websocket versus HTTP?"],
  ["qa","/qa/solana-rpc-gethealth-error","What does getHealth returning an error mean?"],
  ["qa","/qa/solana-rpc-getversion-solana-core","How do I check which Solana node version an RPC is running?"],
  ["qa","/qa/solana-rpc-getclusternodes-fields","What fields does getClusterNodes return for each validator?"],
  ["qa","/qa/solana-rpc-getstake-minimum-delegation","How do I query the stake minimum delegation from an RPC node?"],
  ["qa","/qa/solana-rpc-getrecentblockhash-confirmations","How long is a recent blockhash valid and how do I know when it expires?"],
  ["qa","/qa/solana-rpc-getfeeformessage-signature-count","How do I estimate a transaction's fee before sending it with getFeeForMessage?"],
  ["qa","/qa/solana-rpc-response-context-api-version","What does the context field in a Solana RPC response mean?"],
  ["qa","/qa/solana-rpc-yellowstone-geyser-grpc","What is the Yellowstone Geyser gRPC interface for Solana data?"],
  ["qa","/qa/solana-rpc-gettransaction-jsonparsed-encoding","Should I request a transaction with jsonParsed encoding or base64?"],
  ["qa","/qa/solana-rpc-simulate-inner-instructions","How do I see inner CPI instructions from a simulation?"],
  ["qa","/qa/solana-rpc-getprogramaccounts-context-slot","Why doesn't getProgramAccounts return the same context slot as other calls?"],
  ["qa","/qa/solana-rpc-getslot-is-not-getblockheight","What is the difference between getSlot and getBlockHeight?"],
  ["qa","/qa/solana-anchor-custom-error-6000-mapping","How do Anchor custom error numbers 6000 and above map to my error enum?"],
  ["qa","/qa/solana-anchor-declare-id-pda-derivation","What does the declare_id macro affect besides the program id check?"],
  ["qa","/qa/solana-anchor-event-cpi-2201","What is Anchor's event CPI error 2201 and how do I fix it?"],
  ["qa","/qa/solana-anchor-realloc-exceeds-limit","Why does Anchor realloc fail with account realloc exceeds limit?"],
  ["qa","/qa/solana-anchor-accountinfo-lifetimes","What are the AccountInfo lifetimes in an Anchor Accounts struct for?"],
  ["qa","/qa/solana-anchor-constraint-both-token-programs","How do I make an Anchor account constraint accept both SPL Token and Token-2022?"],
  ["qa","/qa/solana-anchor-duplicate-mutable-accounts","Why does Anchor reject an instruction that passes the same account twice?"],
  ["qa","/qa/solana-anchor-test-provider-env-url","How do I point anchor test at a specific cluster or RPC endpoint?"],
  ["qa","/qa/solana-anchor-solana-bankrun-speed-tests","What is solana-bankrun and how does it speed up Anchor tests?"],
  ["qa","/qa/solana-anchor-litesvm-vs-bankrun","What is the difference between LiteSVM and solana-bankrun for Solana tests?"],
  ["qa","/qa/solana-anchor-pda-account-init-create","How do I initialize an account at a PDA in Anchor?"],
  ["qa","/qa/solana-anchor-has-one-multiple-accounts","How does Anchor's has_one constraint work with several accounts?"],
  ["qa","/qa/solana-anchor-cpi-signed-sol-transfer","How do I send SOL from a PDA with Anchor's invoke_signed?"],
  ["qa","/qa/solana-anchor-client-bn-u64-conversion","Why do Anchor TypeScript clients use BN for u64 values and how do I convert them?"],
  ["qa","/qa/solana-anchor-bump-store-or-canonical","Should I store the PDA bump on chain or always use the canonical bump?"],
  ["qa","/qa/solana-anchor-token-interface-crate","What is the SPL Token Interface crate used for?"],
  ["qa","/qa/solana-anchor-spl-token-2022-anchor-cpi","How do I call Token-2022 instructions from an Anchor program?"],
  ["qa","/qa/solana-anchor-is-signer-check","How do I require a signature in an Anchor instruction without using Signer?"],
  ["qa","/qa/solana-anchor-close-constraint-rent","What does Anchor's close constraint do with the account's lamports?"],
  ["qa","/qa/solana-anchor-provider-commitment-confirm-options","How do I set the commitment level for an AnchorProvider?"],
  ["qa","/qa/solana-anchor-cpi-accounts-list","How do I pass accounts to a CPI in Anchor?"],
  ["qa","/qa/solana-anchor-transfer-upgrade-authority","How do I transfer or revoke the upgrade authority of an Anchor program?"],
  ["qa","/qa/solana-anchor-account-discriminator-collision","Can two Anchor account types share the same 8-byte discriminator?"],
  ["qa","/qa/solana-anchor-serialize-borsh-vs-zero-copy","What is the difference between AnchorSerialize and zero-copy accounts in Anchor?"],
  ["qa","/qa/solana-anchor-program-size-limit-deploy","Why does my Anchor program fail to deploy with a program too large error?"],
  ["qa","/qa/solana-lookup-table-max-addresses-256","How many addresses can one Solana address lookup table hold?"],
  ["qa","/qa/solana-lookup-table-extend-addresses","How do I add addresses to an existing lookup table?"],
  ["qa","/qa/solana-lookup-table-authority-close-transfer","Who can close or transfer authority of a lookup table?"],
  ["qa","/qa/solana-lookup-table-freeze-authority","What does freezing an address lookup table do?"],
  ["qa","/qa/solana-lookup-table-warmup-slot","Why does a transaction fail to use a lookup table created in the same slot?"],
  ["qa","/qa/solana-durable-nonce-account-rent","How much rent does a durable nonce account need?"],
  ["qa","/qa/solana-durable-nonce-create-initialize","How do I create and initialize a durable nonce account?"],
  ["qa","/qa/solana-durable-nonce-advance-invalid-nonce","Why does a durable nonce advance fail with an invalid nonce?"],
  ["qa","/qa/solana-compile-v0-message-lookup-tables","How do I compile a version 0 message that uses address lookup tables?"],
  ["qa","/qa/solana-sendrawtransaction-base64-encoding","Why does sendRawTransaction reject my transaction string?"],
  ["qa","/qa/solana-transaction-too-large-shrink","What makes a Solana transaction too large and how do I shrink it?"],
  ["qa","/qa/solana-transaction-instruction-failure-atomic","If one instruction in a Solana transaction fails, do the earlier ones revert?"],
  ["qa","/qa/solana-transaction-same-blockhash-twice","Can I send two different transactions with the same recent blockhash?"],
  ["qa","/qa/solana-transaction-rebuild-before-expiry","How long should I wait before rebuilding a transaction with a fresh blockhash?"],
  ["qa","/qa/solana-transaction-account-not-writable-error","Why does a Solana transaction fail with account not writable?"],
  ["qa","/qa/solana-reserialize-transaction-signature-mismatch","Why does signature verification fail after I deserialize and reserialize a transaction?"],
  ["qa","/qa/solana-fee-payer-sponsored-transaction","Can one wallet pay fees for another wallet's transaction on Solana?"],
  ["qa","/qa/solana-transaction-max-signers","How many signers can a Solana transaction have?"],
  ["qa","/qa/solana-read-lookup-tables-used-transaction","How do I read which lookup tables a transaction used?"],
  ["qa","/qa/solana-simulation-account-in-use-error","What does an AccountInUse error mean during simulation?"],
  ["qa","/qa/solana-durable-nonce-multisig-authority","Can a durable nonce authority be a multisig or a PDA?"],
  ["qa","/qa/solana-transaction-exceeds-account-lock-limit","What is the would exceed account lock limit error?"],
  ["qa","/qa/solana-compiled-message-writable-flags-check","How do I check which accounts are writable in a compiled message?"],
  ["qa","/qa/solana-transaction-confirm-polling-strategy","What is the right way to poll for a Solana transaction confirmation?"],
  ["qa","/qa/solana-transaction-system-assign-allocate","What do the System Program allocate and assign instructions do?"],
  ["qa","/qa/solana-kit-package-rename-address-types","What is @solana/kit and how does it relate to @solana/web3.js v2?"],
  ["qa","/qa/solana-kit-address-branded-type","What is the Address type in @solana/kit?"],
  ["qa","/qa/solana-kit-create-rpc-transport","How do I create an RPC client with @solana/kit and configure its transport?"],
  ["qa","/qa/solana-kit-transaction-message-fee-payer-lifetime","How do I set the fee payer and lifetime when building a transaction with @solana/kit?"],
  ["qa","/qa/solana-kit-sign-transaction-signer","How do I sign a compiled transaction with a KeyPairSigner in @solana/kit?"],
  ["qa","/qa/solana-kit-fixed-size-account-decode","How do I decode an account's data in @solana/kit without web3.js structs?"],
  ["qa","/qa/solana-codama-generated-client","How do I generate a typed TypeScript client for my Anchor program with Codama?"],
  ["qa","/qa/solana-kit-compute-budget-instructions","How do I add compute budget instructions in @solana/kit?"],
  ["qa","/qa/solana-kit-sol-transfer-instruction","How do I build a SOL transfer instruction with @solana/kit?"],
  ["qa","/qa/solana-kit-spl-token-transfer-source-signer","How do I send an SPL token with @solana-program/token in kit?"],
  ["qa","/qa/solana-web3js-confirm-transaction-strategy","How do I confirm a transaction with web3.js Connection.confirmTransaction?"],
  ["qa","/qa/solana-web3js-versioned-transaction-sign","How do I sign and send a VersionedTransaction in web3.js v1?"],
  ["qa","/qa/solana-web3js-get-associated-token-address","How do I derive an associated token account address in web3.js?"],
  ["qa","/qa/solana-web3js-createwithseed-vs-findprogramaddress","What is the difference between PublicKey.createWithSeed and findProgramAddress?"],
  ["qa","/qa/solana-web3js-keypair-from-secret-key","How do I create a web3.js Keypair from a secret key array or a base58 string?"],
  ["qa","/qa/solana-web3js-buffer-layout-decode","How do I decode an account with BufferLayout in web3.js?"],
  ["qa","/qa/solana-web3js-onaccountchange-unsubscribe","How do I stop an onAccountChange subscription in web3.js?"],
  ["qa","/qa/solana-web3js-stale-read-after-confirm","Why does a read right after confirmation still show the old state?"],
  ["qa","/qa/solana-anchor-ts-program-methods-accounts","How do I call an Anchor program from TypeScript with program.methods?"],
  ["qa","/qa/solana-anchor-ts-event-listener","How do I listen for Anchor events in TypeScript?"],
  ["qa","/qa/solana-anchor-ts-account-does-not-exist","Why does program.account.pool.fetch throw AccountDoesNotExist?"],
  ["qa","/qa/solana-anchor-ts-program-id-from-idl","How do I read the program id from an Anchor IDL in TypeScript?"],
  ["qa","/qa/solana-umi-metaplex-client","What is Umi and when do I need it for Metaplex?"],
  ["qa","/qa/solana-wallet-adapter-error-4001-handling","How do I handle wallet adapter errors in TypeScript?"],
  ["qa","/qa/solana-ts-bigint-token-amount-math","Why should token amounts use bigint in TypeScript on Solana?"],
  ["qa","/qa/solana-stake-staker-withdrawer-authority","What are the staker and withdrawer authorities on a Solana stake account?"],
  ["qa","/qa/solana-stake-account-states-initialized-stake","What are the states of a Solana stake account?"],
  ["qa","/qa/solana-stake-pool-vs-native-stake","What is the difference between a stake pool and a native stake account?"],
  ["qa","/qa/solana-stake-redelegate-instruction","How do I redelegate an active stake account to another validator?"],
  ["qa","/qa/solana-stake-warmup-cooldown-rate","How fast does staked SOL activate and deactivate?"],
  ["qa","/qa/solana-stake-minimum-delegation-1-sol","What is the minimum amount of SOL that can be delegated?"],
  ["qa","/qa/solana-stake-rewards-not-showing-epoch","Why haven't I received staking rewards yet?"],
  ["qa","/qa/solana-stake-vote-commission-check","How do I check a validator's commission before delegating?"],
  ["qa","/qa/solana-stake-withdraw-locked-inactive","Why can't I withdraw from my stake account?"],
  ["qa","/qa/solana-stake-lockup-custodian","What is a lockup on a Solana stake account?"],
  ["qa","/qa/solana-stake-rewards-calculation-points","How are Solana staking rewards calculated for each epoch?"],
  ["qa","/qa/solana-stake-close-after-withdraw","How do I close a Solana stake account after withdrawing?"],
  ["qa","/qa/solana-validator-identity-vs-vote-account","What is the difference between a validator identity and its vote account?"],
  ["qa","/qa/solana-validator-vote-account-rent","How much rent does a Solana vote account need?"],
  ["qa","/qa/solana-validator-commission-change-rules","How does a validator change its commission, and why is there a delay?"],
  ["qa","/qa/solana-validator-vote-credits-meaning","What are vote credits on a Solana vote account?"],
  ["qa","/qa/solana-validator-delinquent-stake","What does it mean when a Solana validator is delinquent?"],
  ["qa","/qa/solana-validator-skip-rate","What is a Solana validator's skip rate?"],
  ["qa","/qa/solana-validator-slashing-enabled","Does Solana slash validators for misbehaving?"],
  ["qa","/qa/solana-validator-quic-transport","What is QUIC in Solana validator networking?"],
  ["qa","/qa/solana-stake-rewards-compound-manual","Do staking rewards compound automatically in a native Solana stake account?"],
  ["qa","/qa/solana-validator-testnet-staking-setup","How do I run a staking validator on testnet safely?"],
  ["qa","/qa/solana-validator-gossip-port-firewall","Which ports does a Solana validator need open?"],
  ["qa","/qa/solana-vote-account-withdraw-authority-set","How do I change the withdraw authority on a Solana vote account?"],
  ["qa","/qa/solana-getstakeaccounts-by-voter","How do I list every stake account delegated to a validator?"],
  ["qa","/qa/crypto-base-eth-is-bridged-asset-not-l1-eth","Is ETH on Base the same ETH as on Ethereum mainnet?"],
  ["qa","/qa/crypto-base-transaction-pending-sequencer","Why is my Base transaction pending for a long time?"],
  ["qa","/qa/crypto-base-flashblocks-preconfirmation","What are Base Flashblocks and 200 ms preconfirmations?"],
  ["qa","/qa/crypto-base-l1-fee-ecotone-blob-gas","How is the L1 data fee calculated on Base after Ecotone?"],
  ["qa","/qa/crypto-base-gas-price-low-gwei","Why is the gas price on Base so much lower than on Ethereum?"],
  ["qa","/qa/crypto-base-deposit-token-l1-contract","Which L1 contract do I call to deposit a token to Base?"],
  ["qa","/qa/crypto-base-superchain-erc20-interop","What is SuperchainERC20 and how does cross-chain transfer between OP Stack chains work?"],
  ["qa","/qa/crypto-base-erc8021-builder-code","What is an ERC-8021 builder code on Base?"],
  ["qa","/qa/crypto-base-transaction-reverted-preconfirmation","Why did my Base transaction say success and then revert?"],
  ["qa","/qa/crypto-base-usdc-native-vs-bridged-gas","Why do I have two different USDC balances on Base?"],
  ["qa","/qa/crypto-base-paymaster-usdc-spend-permit","How do I pay Base gas with USDC using a paymaster?"],
  ["qa","/qa/crypto-optimism-deposit-two-transactions","Why does an L1 to Optimism deposit show as two transactions?"],
  ["qa","/qa/crypto-optimism-read-l2-output-root","How do I read the L2 output root on Optimism to prove a withdrawal?"],
  ["qa","/qa/crypto-optimism-bedrock-canyon-upgrades","What did the Bedrock and Canyon upgrades change on Optimism?"],
  ["qa","/qa/crypto-optimism-verify-contract-op-sepolia","How do I verify a contract on Optimism Sepolia or Base Sepolia?"],
  ["qa","/qa/crypto-optimism-system-config-contract","What is the OP Stack SystemConfig contract?"],
  ["qa","/qa/crypto-optimism-sepolia-testnet-faucet","How do I get test ETH on OP Sepolia or Base Sepolia?"],
  ["qa","/qa/crypto-base-builder-codes-attribution","Why does my Base transaction include extra bytes at the end of the calldata?"],
  ["qa","/qa/crypto-base-out-of-gas-transfer-eth","Why does a simple ETH transfer on Base fail with out of gas?"],
  ["qa","/qa/crypto-base-l1block-predeploy-read","How do I read the L1 block number from a Base contract?"],
  ["qa","/qa/crypto-base-sequencer-down-deposit-queued","What happens to my deposit if the Base sequencer is down?"],
  ["qa","/qa/crypto-base-anvil-fork-mainnet-local","How do I fork Base mainnet locally for testing with Anvil?"],
  ["qa","/qa/crypto-base-basename-reverse-record","How do I set my Basename so my Base address shows a name?"],
  ["qa","/qa/crypto-base-eip7702-delegation-support","Does Base support EIP-7702 account delegation?"],
  ["qa","/qa/crypto-base-erc4337-bundler-endpoint","Which bundler endpoints work with ERC-4337 smart accounts on Base?"],
  ["qa","/qa/crypto-arbitrum-transaction-queued-before-sequenced","Why does an Arbitrum transaction show queued before it is sequenced?"],
  ["qa","/qa/crypto-arbitrum-nova-eth-gas-token","Does Arbitrum Nova use ETH for gas the same way as Arbitrum One?"],
  ["qa","/qa/crypto-arbitrum-stylus-cache-manager","What is the Arbitrum Stylus cache manager and do I need to register my program?"],
  ["qa","/qa/crypto-arbitrum-retryable-auto-redeem","What does auto-redeem mean for an Arbitrum retryable ticket?"],
  ["qa","/qa/crypto-arbitrum-excess-l1-fee-refund","Does Arbitrum refund the excess L1 data fee I overpaid?"],
  ["qa","/qa/crypto-arbitrum-usdc-native-vs-bridged","Which USDC is the real one on Arbitrum, native or bridged?"],
  ["qa","/qa/crypto-arbitrum-orbit-chain-explained","What is Arbitrum Orbit and how does it relate to Arbitrum One?"],
  ["qa","/qa/crypto-arbitrum-orbit-custom-gas-token","Can an Arbitrum Orbit chain use a custom gas token?"],
  ["qa","/qa/crypto-arbitrum-retryable-expired-refund","What happens to a failed Arbitrum retryable ticket's deposit?"],
  ["qa","/qa/crypto-arbitrum-block-time-quarter-second","Why is Arbitrum's block time about 0.25 seconds and is that final?"],
  ["qa","/qa/crypto-arbitrum-deposit-internal-transaction","Why does my Arbitrum deposit show as an internal transaction on L1?"],
  ["qa","/qa/crypto-optimism-superchain-registry-chains","How do I get the list of OP Stack chains in the Superchain registry?"],
  ["qa","/qa/crypto-optimism-cross-domain-messenger-send","How do I send a message from Optimism to L1 with the CrossDomainMessenger?"],
  ["qa","/qa/crypto-optimism-block-time-2-seconds","Why does Optimism confirm blocks every two seconds?"],
  ["qa","/qa/crypto-optimism-ecotone-l1-fee-drop","Why did the L1 fee drop on Optimism after the Ecotone upgrade?"],
  ["qa","/qa/crypto-arbitrum-nitro-evm-compatible-how","What makes Arbitrum Nitro EVM compatible?"],
  ["qa","/qa/crypto-arbitrum-bridge-usdc-native-to-l2","How do I bridge USDC from Ethereum to Arbitrum with the native USDC flow?"],
  ["qa","/qa/crypto-arbitrum-no-public-mempool-frontrun","Why can't I front-run a transaction on Arbitrum like on Ethereum?"],
  ["qa","/qa/crypto-optimism-op-token-not-gas-token","Is the OP token used for gas on Optimism?"],
  ["qa","/qa/crypto-optimism-withdraw-erc20-steps","How do I withdraw an ERC-20 token from Optimism to Ethereum?"],
  ["qa","/qa/crypto-optimism-challenge-withdrawal-dispute-game","How does the dispute game work when a withdrawal is challenged on Optimism?"],
  ["qa","/qa/crypto-optimism-l1-fee-exceeds-balance","Why does a transaction on Optimism fail with the L1 fee exceeding the balance?"],
  ["qa","/qa/crypto-optimism-sequencer-fee-vault-revenue","Where do Optimism's sequencer fees go?"],
  ["qa","/qa/crypto-arbitrum-estimate-gas-fails-but-tx-succeeds","Why does eth_estimateGas fail on Arbitrum while the transaction still succeeds?"],
  ["qa","/qa/crypto-polygon-pos-pol-gas-token-after-migration","Does Polygon use MATIC or POL for gas after the token migration?"],
  ["qa","/qa/crypto-polygon-pos-withdrawal-duration","How long does a Polygon PoS withdrawal to Ethereum take?"],
  ["qa","/qa/crypto-polygon-pos-vs-zkevm-difference","What is the difference between Polygon PoS and Polygon zkEVM?"],
  ["qa","/qa/crypto-polygon-minimum-gas-price-30-gwei","Why does Polygon PoS have a minimum gas price around 30 gwei?"],
  ["qa","/qa/crypto-bsc-validator-count-posa","Why does BNB Smart Chain have only 21 validators?"],
  ["qa","/qa/crypto-bsc-opbnb-l2-vs-bsc","What is opBNB and how does it differ from BNB Smart Chain?"],
  ["qa","/qa/crypto-bsc-sandwich-attacks-common","Why are sandwich attacks so common on BSC?"],
  ["qa","/qa/crypto-bsc-pancakeswap-v2-vs-v3","What is the difference between PancakeSwap v2 and v3 pools?"],
  ["qa","/qa/crypto-tron-energy-rental-market","How does Tron energy rental work for TRC-20 transfers?"],
  ["qa","/qa/crypto-gnosis-chain-xdai-gas-token","What token pays gas on the Gnosis Chain?"],
  ["qa","/qa/crypto-avalanche-c-chain-gas-token-avax","What token pays gas on the Avalanche C-Chain?"],
  ["qa","/qa/crypto-optimism-l2outputoracle-replaced-dispute-game","What replaced the L2OutputOracle on Optimism?"],
  ["qa","/qa/crypto-polygon-pos-rpc-block-lag","Why is my Polygon PoS RPC a few blocks behind other explorers?"],
  ["qa","/qa/crypto-polygon-bor-heimdall-architecture","What are Bor and Heimdall in Polygon PoS?"],
  ["qa","/qa/crypto-polygon-usdc-native-vs-bridged","Is Polygon's USDC the native Circle token or bridged from Ethereum?"],
  ["qa","/qa/crypto-polygon-pos-eip1559-base-fee","Does Polygon PoS use EIP-1559 base fees?"],
  ["qa","/qa/crypto-polygon-deposit-from-ethereum-time","How long does a deposit from Ethereum to Polygon PoS take?"],
  ["qa","/qa/crypto-bsc-wbnb-wrapped-bnb","What is WBNB and why do BSC DEXs use it?"],
  ["qa","/qa/crypto-bsc-bridge-eth-to-bsc","How do I bridge ETH from Ethereum to BNB Smart Chain?"],
  ["qa","/qa/crypto-bsc-validator-slashing-double-sign","Are BSC validators slashed for double signing or downtime?"],
  ["qa","/qa/crypto-bsc-finality-block-time","How long does it take for a BSC transaction to be final?"],
  ["qa","/qa/crypto-tron-free-bandwidth-600","How much free bandwidth does a Tron account get each day?"],
  ["qa","/qa/crypto-tron-new-address-activation-trx","Why does a new Tron address need TRX before it can hold USDT?"],
  ["qa","/qa/crypto-tron-vote-super-representative","How does voting for Super Representatives work on Tron?"],
  ["qa","/qa/crypto-avalanche-x-chain-to-c-chain-transfer","How do I move AVAX from the X-Chain to the C-Chain?"],
  ["qa","/qa/crypto-gnosis-chain-validators-aura","Who validates the Gnosis Chain blocks?"],
  ["qa","/qa/crypto-unichain-sequencer-uvn","What is Unichain and who runs its sequencer?"],
  ["qa","/qa/crypto-ink-chain-kraken-op-stack","What is Ink and what is it built on?"],
  ["qa","/qa/crypto-soneium-op-stack-sony","What is Soneium and which stack does it use?"],
  ["qa","/qa/crypto-berachain-proof-of-liquidity","What is Berachain's Proof of Liquidity consensus?"],
  ["qa","/qa/crypto-berachain-honey-stablecoin","What is HONEY, the stablecoin on Berachain?"],
  ["qa","/qa/crypto-zora-network-op-stack","What is Zora Network?"],
  ["qa","/qa/crypto-world-chain-world-id-gas","What is World Chain and how does World ID affect fees?"],
  ["qa","/qa/crypto-abstract-chain-zksync-stack","What is Abstract chain built on?"],
  ["qa","/qa/crypto-mantle-mnt-gas-token","Does Mantle use MNT as its gas token instead of ETH?"],
  ["qa","/qa/crypto-mantle-meth-liquid-staking","What is mETH on Mantle?"],
  ["qa","/qa/crypto-mode-network-fee-share","What is Mode Network's app fee sharing?"],
  ["qa","/qa/crypto-blast-native-yield-eth","How does Blast's native yield on ETH work?"],
  ["qa","/qa/crypto-blast-usdb-stablecoin","What is USDB on Blast and why is it not called USDC?"],
  ["qa","/qa/crypto-linea-l1-fee-component","Does Linea charge an L1 data fee on top of L2 gas?"],
  ["qa","/qa/crypto-linea-withdrawal-time","How long does a Linea withdrawal to Ethereum take?"],
  ["qa","/qa/crypto-taiko-based-rollup","What is a based rollup like Taiko?"],
  ["qa","/qa/crypto-celo-stablecoin-gas-fees","How does Celo let users pay gas fees in stablecoins?"],
  ["qa","/qa/crypto-sonic-fee-monetization","What is Sonic's fee monetization for apps?"],
  ["qa","/qa/crypto-ronin-passkey-gasless-onboarding","How does Ronin let new users transact without paying gas first?"],
  ["qa","/qa/crypto-starknet-v3-transaction-gas","What changed with Starknet v3 transactions for fees?"],
  ["qa","/qa/crypto-starknet-account-contract-required","Why does every Starknet address need an account contract?"],
  ["qa","/qa/crypto-sei-v2-parallel-evm","How does Sei V2 run EVM transactions alongside CosmWasm?"],
  ["qa","/qa/crypto-cronos-evmos-gas-token","What is Cronos EVM and what is its gas token?"],
  ["qa","/qa/crypto-zkstack-hyperchain-interop","What is a ZK Stack hyperchain and how do its chains connect?"],
  ["qa","/qa/crypto-kaia-chain-evm-gas","What is Kaia and what token pays its gas?"],
  ["qa","/qa/crypto-gas-upfront-cost-check-maxfee-limit","How does the EVM check that a sender can pay for a transaction before it runs?"],
  ["qa","/qa/crypto-gas-refund-cap-eip-3529","Why is my gas refund capped at 20 percent after London?"],
  ["qa","/qa/crypto-gas-sstore-zero-to-nonzero-20000","What does writing a new non-zero storage slot cost?"],
  ["qa","/qa/crypto-gas-calldata-zero-byte-discount","How do zero and non-zero calldata bytes differ in gas cost?"],
  ["qa","/qa/crypto-gas-intrinsic-21000-breakdown","What makes up the 21,000 intrinsic gas of a simple Ethereum transfer?"],
  ["qa","/qa/crypto-gas-pay-limit-or-used","Do I pay for the gas limit I set or the gas actually used?"],
  ["qa","/qa/crypto-gas-charge-less-than-maxfee-times-limit","Why do I pay less than maxFeePerGas times the gas limit?"],
  ["qa","/qa/crypto-gas-estimategas-buffer-how-much","How much buffer should I add to eth_estimateGas?"],
  ["qa","/qa/crypto-gas-basefee-12-5-rise","Why can the Ethereum base fee rise by at most 12.5 percent per block?"],
  ["qa","/qa/crypto-gas-blob-base-fee-update","How does the blob base fee change from block to block after EIP-4844?"],
  ["qa","/qa/crypto-gas-priority-fee-goes-to-validator","Where does the priority fee go after EIP-1559?"],
  ["qa","/qa/crypto-gas-legacy-type-0-tx-after-1559","How does a legacy type 0 transaction work after EIP-1559?"],
  ["qa","/qa/crypto-gas-type-2-maxfee-below-basefee","Why is my type 2 transaction not mined when maxFeePerGas is below the base fee?"],
  ["qa","/qa/crypto-gas-access-list-type-1-savings","When does an EIP-2930 access list transaction save money?"],
  ["qa","/qa/crypto-gas-calldata-floor-eip-7623","What is EIP-7623's calldata floor and when does it apply?"],
  ["qa","/qa/crypto-gas-exceeds-block-gas-limit","Why is my transaction rejected for exceeding the block gas limit?"],
  ["qa","/qa/crypto-gas-contract-deployment-base-cost","What is the base gas cost of deploying a contract on Ethereum?"],
  ["qa","/qa/crypto-gas-transfer-to-new-address-cost","Does sending ETH to a brand-new address cost more gas?"],
  ["qa","/qa/crypto-gas-eth-maxpriorityfeepergas-source","Where does eth_maxPriorityFeePerGas get its value?"],
  ["qa","/qa/crypto-gas-feehistory-reward-percentiles","How do I read eth_feeHistory reward percentiles?"],
  ["qa","/qa/crypto-gas-wallet-gwei-display-l2","Why does gas in gwei look different between Ethereum and an L2 in my wallet?"],
  ["qa","/qa/crypto-gas-transfer-contract-fallback-out-of-gas","Why does an ETH transfer to a contract run out of gas with 21,000?"],
  ["qa","/qa/crypto-gas-zero-priority-fee-still-included","Will a transaction with zero priority fee still be included?"],
  ["qa","/qa/crypto-gas-basefee-falls-below-target","Why does the Ethereum base fee drop when blocks are below target?"],
  ["qa","/qa/crypto-gas-block-gas-target-vs-limit","What is the difference between the block gas limit and the gas target?"],
  ["qa","/qa/crypto-nonce-pending-vs-latest-gettransactioncount","What is the difference between the pending and latest block tags in eth_getTransactionCount?"],
  ["qa","/qa/crypto-nonce-gap-blocks-all-transactions","Why are all my later Ethereum transactions stuck behind one pending one?"],
  ["qa","/qa/crypto-nonce-replace-pending-same-nonce-higher-fee","How do I replace a pending transaction with a higher fee?"],
  ["qa","/qa/crypto-nonce-replacement-underpriced-error","What does 'replacement transaction underpriced' mean?"],
  ["qa","/qa/crypto-nonce-cancel-zero-value-self-transfer","How do I cancel a pending transaction with a zero-value transfer to myself?"],
  ["qa","/qa/crypto-nonce-set-custom-nonce-metamask","How do I set a custom nonce in MetaMask?"],
  ["qa","/qa/crypto-nonce-too-high-reset","What does a nonce too high error mean and how do I fix it?"],
  ["qa","/qa/crypto-nonce-too-low-error","What does a nonce too low error mean?"],
  ["qa","/qa/crypto-nonce-skipped-fill-gap-manually","I skipped a nonce by mistake; how do I fill the gap?"],
  ["qa","/qa/crypto-nonce-new-account-starts-zero","Why does a new Ethereum account start at nonce zero?"],
  ["qa","/qa/crypto-nonce-contract-address-deployment","How does the sender nonce decide a deployed contract's address?"],
  ["qa","/qa/crypto-nonce-mempool-pending-expiry-hours","How long does a pending Ethereum transaction stay in the mempool?"],
  ["qa","/qa/crypto-nonce-replace-vs-bitcoin-rbf","How does replacing a pending transaction on Ethereum compare with Bitcoin RBF?"],
  ["qa","/qa/crypto-nonce-cancel-costs-gas","Does canceling a pending transaction cost gas?"],
  ["qa","/qa/crypto-nonce-arbitrum-ordering","How do nonces work on Arbitrum?"],
  ["qa","/qa/crypto-nonce-l2-nonce-model","Do L2 chains use the same nonce model as Ethereum?"],
  ["qa","/qa/crypto-nonce-pending-forever-no-block","Why does my transaction show pending forever?"],
  ["qa","/qa/crypto-nonce-already-known-error","What does 'already known' mean when I resend a transaction?"],
  ["qa","/qa/crypto-nonce-already-processed-error","What does 'already processed' mean on Ethereum?"],
  ["qa","/qa/crypto-nonce-stuck-hardware-wallet-clear","How do I clear a stuck transaction sent from a hardware wallet?"],
  ["qa","/qa/crypto-nonce-bot-concurrent-management","How should a bot manage nonces for concurrent Ethereum transactions?"],
  ["qa","/qa/crypto-nonce-pending-differs-rpc-nodes","Why does the pending nonce differ between RPC nodes?"],
  ["qa","/qa/crypto-nonce-blob-transaction-replacement","How do I replace a pending blob transaction?"],
  ["qa","/qa/crypto-nonce-zero-balance-account-first-send","Why can't a new Ethereum account with zero ETH send a transaction?"],
  ["qa","/qa/crypto-nonce-mempool-disappeared-balance","Why did my pending transaction disappear from the mempool without being mined?"],
  ["qa","/qa/crypto-approve-usdt-allowance-reset-zero","Why must I set USDT allowance to zero before changing it?"],
  ["qa","/qa/crypto-approve-permit2-approve-vs-approveall","What is the difference between Permit2 approve and approveAll in Permit2?"],
  ["qa","/qa/crypto-approve-permit2-expiration","How does the expiration timestamp work in Permit2 approvals?"],
  ["qa","/qa/crypto-approve-permit2-nonce-bitmap","How does Permit2's nonce bitmap work for signatures?"],
  ["qa","/qa/crypto-approve-permit2-signature-expired","Why does Permit2 say my signature is expired or invalid?"],
  ["qa","/qa/crypto-approve-token-no-permit-support","Why can't I use a permit signature with some ERC-20 tokens?"],
  ["qa","/qa/crypto-approve-permit2-lockdown-approval","What does Permit2's lockdown function do?"],
  ["qa","/qa/crypto-approve-increaseallowance-vs-approve","Should I use increaseAllowance or approve to change a token allowance?"],
  ["qa","/qa/crypto-approve-allowance-race-condition","Is the ERC-20 approve front-running race still a problem?"],
  ["qa","/qa/crypto-approve-swap-deadline-expired","Why do swaps have a deadline and what happens when it expires?"],
  ["qa","/qa/crypto-approve-exact-vs-unlimited-gas","Does approving an exact amount cost more gas than an unlimited approval?"],
  ["qa","/qa/crypto-approve-which-spenders-revoke","Which token approvals should I revoke?"],
  ["qa","/qa/crypto-approve-eth-no-approval-needed","Why does ETH not need an approval before a swap or transfer?"],
  ["qa","/qa/crypto-approve-weth-approval-needed","Do I need to approve WETH before a DEX can spend it?"],
  ["qa","/qa/crypto-approve-setapprovalforall-nft-operator","How does setApprovalForAll work for NFTs?"],
  ["qa","/qa/crypto-approve-erc1155-setapprovalforall","How do approvals work for ERC-1155 tokens?"],
  ["qa","/qa/crypto-approve-seaport-conduit","What is the Seaport conduit approval for NFT marketplaces?"],
  ["qa","/qa/crypto-approve-spender-upgraded-contract","If a spender contract is upgraded, is my old approval still valid?"],
  ["qa","/qa/crypto-approve-check-allowance-explorer","How do I check my token allowance to a spender?"],
  ["qa","/qa/crypto-approve-permit-replay-revoked","Can a permit signature be used again after an approval is revoked?"],
  ["qa","/qa/crypto-approve-dai-permit-allowed-flag","Why does DAI's permit function have an allowed boolean?"],
  ["qa","/qa/crypto-approve-delegate-change-allowance","Can an approved delegate change my ERC-20 allowance?"],
  ["qa","/qa/crypto-approve-uint256-max-risks","Is approving the maximum uint256 allowance dangerous?"],
  ["qa","/qa/crypto-approve-gasless-approval-relayer","Can a token approval be done without the user paying gas?"],
  ["qa","/qa/crypto-approve-permit2-first-time-approval","Why does Permit2 still need an approval transaction the first time?"],
  ["qa","/qa/crypto-7702-authorization-tuple-signing","How do I sign an EIP-7702 authorization tuple?"],
  ["qa","/qa/crypto-7702-delegation-designator-code-ef0100","What does the 0xef0100 prefix in an EIP-7702 account's code mean?"],
  ["qa","/qa/crypto-7702-chain-id-zero-authorization","What does a chainId of 0 mean in an EIP-7702 authorization?"],
  ["qa","/qa/crypto-7702-authorization-nonce-rule","Which nonce does an EIP-7702 authorization use?"],
  ["qa","/qa/crypto-7702-revoke-delegation-zero-address","How do I revoke an EIP-7702 delegation?"],
  ["qa","/qa/crypto-7702-delegated-account-gas-payment","Who pays gas when a 7702-delegated EOA sends a transaction?"],
  ["qa","/qa/crypto-7702-delegate-implementation-security","How do I choose a safe EIP-7702 delegate implementation?"],
  ["qa","/qa/crypto-4337-entrypoint-address-versions","Which ERC-4337 EntryPoint addresses exist and how do I pick one?"],
  ["qa","/qa/crypto-4337-bundler-mempool-useroperation","How does the ERC-4337 bundler mempool work?"],
  ["qa","/qa/crypto-4337-simple-account-vs-safe","How does a SimpleAccount compare with a Safe as an ERC-4337 smart account?"],
  ["qa","/qa/crypto-4337-passkey-signer-webauthn","How do passkey signers work in ERC-4337 smart accounts?"],
  ["qa","/qa/crypto-4337-session-keys-permissions","What are session keys in ERC-4337 smart accounts?"],
  ["qa","/qa/crypto-4337-paymaster-postop-step","What is the paymaster postOp step in ERC-4337?"],
  ["qa","/qa/crypto-4337-batching-multicall-userop","How do I batch several calls in one ERC-4337 user operation?"],
  ["qa","/qa/crypto-4337-signature-encoding-userop","How is the signature field encoded in an ERC-4337 user operation?"],
  ["qa","/qa/crypto-4337-delegatecall-validation-phase","Why can't an account delegatecall during the validation phase of a user operation?"],
  ["qa","/qa/crypto-4337-gas-refund-unused-userop","How do gas refunds work for an ERC-4337 user operation?"],
  ["qa","/qa/crypto-4337-account-address-salt-chains","Can a smart account have the same address on every chain?"],
  ["qa","/qa/crypto-4337-paymaster-validuntil-validafter","What are validUntil and validAfter in a paymaster context?"],
  ["qa","/qa/crypto-4337-token-paymaster-permit","How can a user operation pay gas with a permit signature?"],
  ["qa","/qa/crypto-4337-account-upgradeable-proxy","Can an ERC-4337 smart account be upgradeable?"],
  ["qa","/qa/crypto-4337-bundler-eth-send-userop-errors","What do common eth_sendUserOperation errors mean?"],
  ["qa","/qa/crypto-4337-account-deposit-entrypoint-withdraw","How do I manage the EntryPoint deposit for my smart account?"],
  ["qa","/qa/crypto-7702-and-4337-combination","How do EIP-7702 and ERC-4337 work together?"],
  ["qa","/qa/crypto-7702-eoa-batch-type4-transaction","Can a 7702-delegated EOA send a batch of calls in one transaction?"],
  ["qa","/qa/crypto-bridge-message-replay-protection","How do bridges prevent the same deposit message from being redeemed twice?"],
  ["qa","/qa/crypto-bridge-optimism-withdraw-prove-finalize","What are prove and finalize in an Optimism style withdrawal?"],
  ["qa","/qa/crypto-bridge-op-stack-7-day-challenge-window","Why does an OP Stack withdrawal take 7 days?"],
  ["qa","/qa/crypto-bridge-arbitrum-claim-withdrawal-outbox","How do I claim an Arbitrum withdrawal on Ethereum?"],
  ["qa","/qa/crypto-bridge-arbitrum-retryable-ticket-expiry","What happens when an Arbitrum retryable ticket expires?"],
  ["qa","/qa/crypto-bridge-retryable-ticket-auto-redeem","How does an Arbitrum retryable ticket auto redeem on L2?"],
  ["qa","/qa/crypto-bridge-zksync-withdrawal-delay","How long does a zkSync withdrawal to Ethereum take?"],
  ["qa","/qa/crypto-bridge-base-to-ethereum-native-withdraw","How do I move ETH from Base to Ethereum using the native bridge?"],
  ["qa","/qa/crypto-bridge-l2-to-l1-withdrawal-fees","What fees do L2 to L1 withdrawals cost?"],
  ["qa","/qa/crypto-bridge-l1-to-l2-deposit-arrival-time","How long does an L1 to L2 deposit take to arrive?"],
  ["qa","/qa/crypto-bridge-layerzero-oft-send-options","What are LayerZero send options and how are they encoded?"],
  ["qa","/qa/crypto-bridge-layerzero-oft-quote-fee","How do I quote a LayerZero OFT bridge fee?"],
  ["qa","/qa/crypto-bridge-wormhole-vaa-redeem-fee","How do I redeem a Wormhole token bridge VAA on the destination chain?"],
  ["qa","/qa/crypto-bridge-wormhole-vaa-emitter-address","What does the VAA emitter address check mean in Wormhole?"],
  ["qa","/qa/crypto-bridge-across-relayer-repayment","How does Across repay its relayer?"],
  ["qa","/qa/crypto-bridge-across-insufficient-liquidity-route","Why does an Across route say there is insufficient liquidity?"],
  ["qa","/qa/crypto-bridge-stargate-taxi-vs-bus","What is the difference between Stargate's taxi and bus modes?"],
  ["qa","/qa/crypto-bridge-hop-bonder-role","What does a bonder do in Hop Protocol?"],
  ["qa","/qa/crypto-bridge-cctp-message-hash-attestation","How do I get the CCTP attestation for my burn transaction?"],
  ["qa","/qa/crypto-bridge-cctp-transfer-limit-per-message","Is there a maximum amount per CCTP transfer?"],
  ["qa","/qa/crypto-bridge-cctp-mint-to-contract-receiver","Can CCTP mint USDC directly to a contract on the destination?"],
  ["qa","/qa/crypto-bridge-debridge-dln-preparation-order","How do debridge DLN orders get prepared and executed?"],
  ["qa","/qa/crypto-bridge-intent-vs-lock-mint","What is the difference between intent bridges and lock-and-mint bridges?"],
  ["qa","/qa/crypto-bridge-ccip-extra-args-v2","What are CCIP extraArgs and how are they built?"],
  ["qa","/qa/crypto-bridge-sandwich-mev-bridge-deposit","Can a bridge deposit transaction be sandwiched by MEV bots?"],
  ["qa","/qa/crypto-bridge-wormhole-ntt-native-token-transfers","What is Wormhole NTT and how is it different from the token bridge?"],
  ["qa","/qa/crypto-bridge-wormhole-legacy-spl-conversion","How do I convert a legacy Wormhole-wrapped SPL token to its native version?"],
  ["qa","/qa/crypto-bridge-solana-debridge-send","How do I bridge SOL or an SPL token from Solana to another chain?"],
  ["qa","/qa/crypto-bridge-solana-allbridge-core-stablecoins","What is Allbridge Core and how does it move stablecoins to Solana?"],
  ["qa","/qa/crypto-bridge-jupiter-solana-cross-chain-route","Which bridge does Jupiter use to route cross-chain swaps to Solana?"],
  ["qa","/qa/crypto-bridge-canonical-bridge-escrow-hold","Where do my funds wait while an L2 deposit is being processed?"],
  ["qa","/qa/crypto-bridge-l2-faucet-testnet-usdc","How do I get testnet USDC on an L2 for testing?"],
  ["qa","/qa/crypto-bridge-stablecoin-slippage-amount-out","Why did I receive less stablecoin after bridging than I sent?"],
  ["qa","/qa/crypto-bridge-check-bridge-liquidity-tvl","How do I check a bridge's liquidity or TVL before using it?"],
  ["qa","/qa/crypto-bridge-aggregator-fee-comparison","How do bridge aggregators compare fees across routes?"],
  ["qa","/qa/crypto-bridge-axelar-execute-failed-message","How do I execute a failed Axelar cross-chain message?"],
  ["qa","/qa/crypto-bridge-ccip-destination-gas-estimate","How do I estimate destination gas for a CCIP message?"],
  ["qa","/qa/crypto-bridge-destination-gas-paid-by-relayer","How do bridges pay destination gas when the user has no native token there?"],
  ["qa","/qa/crypto-bridge-unused-destination-gas-refund","What happens to unused destination gas on a bridge transfer?"],
  ["qa","/qa/crypto-bridge-approve-plus-bridge-two-tx","Why does bridging need an approval transaction and then the bridge transaction?"],
  ["qa","/qa/crypto-bridge-explorer-pending-after-burn","Why does the bridge explorer show pending after my funds already left?"],
  ["qa","/qa/crypto-bridge-eta-changes-congestion","Why is a bridge's ETA often inaccurate during congestion?"],
  ["qa","/qa/crypto-bridge-route-paused-direction","Why has a bridge paused transfers in one direction?"],
  ["qa","/qa/crypto-bridge-coinbase-wrapped-asset-canonical","Is a bridged asset from Coinbase always the canonical token on that chain?"],
  ["qa","/qa/crypto-bridge-native-vs-bridged-usdc-l2","Why is USDC on an L2 sometimes native USDC and sometimes bridged USDC?"],
  ["qa","/qa/crypto-bridge-usdt-bridged-l2-liquidity","Why is USDT on some L2s a bridged token with low liquidity?"],
  ["qa","/qa/crypto-bridge-wrapped-btc-trust-tbtc-cbbtc","What is the trust model behind wrapped BTC tokens on Solana?"],
  ["qa","/qa/crypto-bridge-message-size-too-large","Why is my cross-chain message too large or too expensive?"],
  ["qa","/qa/crypto-bridge-retry-message-stored-payload","How do I retry a failed cross-chain message with a stored payload?"],
  ["qa","/qa/crypto-bridge-ccip-manual-execution-failure","How do I manually execute a failed CCIP message?"],
  ["qa","/qa/crypto-lending-borrow-limit-below-collateral-ltv","Why is my borrow limit lower than my collateral times the LTV?"],
  ["qa","/qa/crypto-lending-collateral-not-enabled-borrow","Why can't I borrow against an asset I supplied?"],
  ["qa","/qa/crypto-lending-oracle-stale-price-revert","Why does my lending borrow revert with a stale price error?"],
  ["qa","/qa/crypto-lending-oracle-heartbeat-explained","What is an oracle heartbeat in a lending protocol?"],
  ["qa","/qa/crypto-lending-isolation-mode-debt-ceiling","What is isolation mode and its debt ceiling in lending?"],
  ["qa","/qa/crypto-lending-siloed-borrowing","What is siloed borrowing in a lending protocol?"],
  ["qa","/qa/crypto-lending-e-mode-asset-not-eligible","Why is my asset not eligible for e-mode?"],
  ["qa","/qa/crypto-lending-withdraw-blocked-by-debt","Why can't I withdraw my collateral while I have debt?"],
  ["qa","/qa/crypto-lending-oracle-price-drop-health-factor","Can oracle price moves push my health factor below one?"],
  ["qa","/qa/crypto-lending-liquidation-bonus-paid-by-borrower","Who pays the liquidation bonus?"],
  ["qa","/qa/crypto-lending-partial-liquidation-close-factor","Why was only part of my debt liquidated?"],
  ["qa","/qa/crypto-lending-flashloan-liquidation-how","How do liquidators use flash loans to liquidate a position?"],
  ["qa","/qa/crypto-lending-debt-token-balance-growth","Why does my variable debt balance keep growing on its own?"],
  ["qa","/qa/crypto-lending-interest-accrual-index","How do lending protocols accrue interest with an index?"],
  ["qa","/qa/crypto-lending-withdraw-fails-100-utilization","Why can't I withdraw my supplied asset when utilization is 100 percent?"],
  ["qa","/qa/crypto-lending-flashloan-not-repaid-result","What happens if a flash loan is not repaid in the same transaction?"],
  ["qa","/qa/crypto-vault-virtual-shares-inflation-defense","How do virtual shares prevent an ERC-4626 vault inflation attack?"],
  ["qa","/qa/crypto-vault-dead-shares-first-deposit","What are dead shares in a vault's first deposit?"],
  ["qa","/qa/crypto-vault-converttoshares-rounds-down","Why do ERC-4626 previewDeposit and convertToShares round down?"],
  ["qa","/qa/crypto-vault-withdraw-vs-redeem-erc4626","What is the difference between withdraw and redeem in ERC-4626?"],
  ["qa","/qa/crypto-vault-withdraw-slippage-limit-revert","Why does my vault withdrawal revert with a slippage limit error?"],
  ["qa","/qa/crypto-vault-locked-profit-earned-meaning","What does locked profit mean in a vault?"],
  ["qa","/qa/crypto-vault-deposit-cap-reached","Why does my deposit revert because the vault cap is reached?"],
  ["qa","/qa/crypto-vault-management-performance-fee","What are management and performance fees in a DeFi vault?"],
  ["qa","/qa/crypto-vault-withdraw-queue-timelock","Why does a vault have a withdrawal queue or timelock?"],
  ["qa","/qa/crypto-dex-router-exactinput-vs-exactoutput","What is the difference between exactInput and exactOutput swap functions?"],
  ["qa","/qa/crypto-dex-swap-minimum-amount-out-slippage","How do I set amountOutMinimum to protect a swap without failing often?"],
  ["qa","/qa/crypto-dex-price-impact-vs-slippage","What is the difference between price impact and slippage on a DEX?"],
  ["qa","/qa/crypto-dex-lp-fees-accrual-calculation","How do liquidity providers earn fees and how is it calculated?"],
  ["qa","/qa/crypto-dex-add-liquidity-ratio-tokens","Why does adding liquidity need two tokens in a specific ratio?"],
  ["qa","/qa/crypto-dex-remove-liquidity-impermanent-loss","Why do I get fewer tokens than I deposited when removing liquidity?"],
  ["qa","/qa/crypto-dex-v3-fee-tiers-choose","How do I choose the fee tier for a Uniswap v3 pool?"],
  ["qa","/qa/crypto-dex-v3-tick-spacing-range","Why must a Uniswap v3 range align to the tick spacing?"],
  ["qa","/qa/crypto-dex-concentrated-liquidity-out-of-range","What does my Uniswap v3 position holding only one token mean?"],
  ["qa","/qa/crypto-dex-v3-collect-fees-not-in-balance","Why don't my Uniswap v3 fees show in my wallet balance?"],
  ["qa","/qa/crypto-dex-stableswap-curve-low-slippage","Why do stablecoin AMMs use a different curve than x times y equals k?"],
  ["qa","/qa/crypto-dex-sandwich-attack-how-it-works","How does a sandwich attack work on a DEX trade?"],
  ["qa","/qa/crypto-dex-jupiter-route-slippage-account","How does Jupiter's swap route and slippage setting affect my trade?"],
  ["qa","/qa/crypto-dex-lp-position-nft-transfer","What happens to my liquidity when I transfer a Uniswap v3 position NFT?"],
  ["qa","/qa/crypto-dex-uniswap-v4-hook-fee-taken","How can a Uniswap v4 hook take a fee on swaps?"],
  ["qa","/qa/crypto-dex-orderbook-vs-amm","When should I use an order book DEX instead of an AMM?"],
  ["qa","/qa/crypto-dex-limit-order-defi-protocol","How do limit orders work on a DeFi limit order protocol?"],
  ["qa","/qa/crypto-dex-mev-protected-rpc-swap","How does an MEV-protected RPC protect my swap?"],
  ["qa","/qa/crypto-dex-route-split-across-pools","Why do aggregators split a trade across several pools?"],
  ["qa","/qa/crypto-dex-pool-reserves-getreserves","How do I read a DEX pool's reserves on chain?"],
  ["qa","/qa/crypto-dex-flash-swap-uniswap-v3","How does a Uniswap v3 flash swap work?"],
  ["qa","/qa/crypto-dex-uniswap-v4-singleton-benefit","What does Uniswap v4's singleton PoolManager design change for traders and LPs?"],
  ["qa","/qa/crypto-dex-cowswap-batch-auction","How does CoW Swap's batch auction protect trades from MEV?"],
  ["qa","/qa/crypto-dex-1inch-fusion-resolver","How does 1inch Fusion use resolvers for gasless swaps?"],
  ["qa","/qa/crypto-dex-liquidity-pool-token-burn","What happens when I burn my LP tokens to remove liquidity?"],
  ["qa","/qa/crypto-yield-restaking-withdrawal-escrow-delay","Why does withdrawing from a restaking protocol take several days?"],
  ["qa","/qa/crypto-yield-eigenlayer-operator-exit-queue","How long does an EigenLayer operator exit take?"],
  ["qa","/qa/crypto-yield-restaking-slashing-avs","What happens to my restaked funds if an AVS slashes them?"],
  ["qa","/qa/crypto-yield-symbiotic-vs-eigenlayer","How does Symbiotic restaking differ from EigenLayer?"],
  ["qa","/qa/crypto-yield-karak-restaking-vault","What is Karak and how does its restaking work?"],
  ["qa","/qa/crypto-yield-restaking-points-airdrop","How do points programs work for restaking protocols?"],
  ["qa","/qa/crypto-yield-lst-depeg-below-peg","Why does a liquid staking token sometimes trade below its peg?"],
  ["qa","/qa/crypto-yield-lrt-nav-discount","Why does a liquid restaking token trade below its net asset value?"],
  ["qa","/qa/crypto-yield-gauge-bribes-curve-voting","How do bribes work with Curve gauge votes?"],
  ["qa","/qa/crypto-yield-lst-exchange-rate-increase","Why does a rebasing liquid staking token's balance grow over time?"],
  ["qa","/qa/crypto-yield-lido-withdrawal-queue-nft","How does the Lido withdrawal queue work?"],
  ["qa","/qa/crypto-yield-apr-vs-apy-compounding","What is the difference between APR and APY in DeFi?"],
  ["qa","/qa/crypto-yield-vault-autocompound-rewards","How does an auto-compounding vault work?"],
  ["qa","/qa/crypto-yield-vote-escrow-locking","How does vote escrow locking work for governance and boost?"],
  ["qa","/qa/crypto-yield-real-yield-vs-emissions","How do I tell real yield from unsustainable emissions?"],
  ["qa","/qa/crypto-yield-restaking-double-rewards","Can the same ETH earn both staking and restaking rewards?"],
  ["qa","/qa/crypto-yield-ethena-susde-backing","How does Ethena's sUSDe earn yield?"],
  ["qa","/qa/crypto-yield-tokenized-tbill-yield-source","Where does the yield on a tokenized T-bill come from?"],
  ["qa","/qa/crypto-yield-lending-leverage-loop","How does looping a lending position increase yield and risk?"],
  ["qa","/qa/crypto-yield-funding-rate-arbitrage","How does funding rate arbitrage produce yield?"],
  ["qa","/qa/crypto-yield-pendle-pt-maturity-realized","How is a Pendle PT's fixed yield realized at maturity?"],
  ["qa","/qa/crypto-yield-restaking-insurance-coverage","Is there insurance for restaked funds that get slashed?"],
  ["qa","/qa/crypto-yield-avs-rewards-split","How are AVS rewards split between operators and delegators?"],
  ["qa","/qa/crypto-yield-native-restaking-pre-stake","Do I need to stake ETH before restaking it natively?"],
  ["qa","/qa/crypto-yield-savings-rate-source","Where does a protocol savings rate like the DAI Savings Rate come from?"],
  ["qa","/qa/crypto-perps-funding-rate-formula","How is the perpetual funding rate calculated?"],
  ["qa","/qa/crypto-perps-funding-payment-timing","When are funding payments exchanged on perpetual futures?"],
  ["qa","/qa/crypto-perps-mark-price-vs-index","What is the difference between mark price and index price on a perp?"],
  ["qa","/qa/crypto-perps-isolated-vs-cross-liquidation","How do isolated and cross margin change the liquidation price?"],
  ["qa","/qa/crypto-perps-maintenance-margin-ratio","What is the maintenance margin ratio on a perpetual position?"],
  ["qa","/qa/crypto-perps-leverage-initial-margin","How does leverage relate to initial margin on a perp?"],
  ["qa","/qa/crypto-perps-open-interest-long-short","How does open interest relate to long and short positions in perps?"],
  ["qa","/qa/crypto-perps-basis-meaning","What is basis in futures and perpetuals?"],
  ["qa","/qa/crypto-perps-liquidation-cascade","How do liquidation cascades happen in perpetual markets?"],
  ["qa","/qa/crypto-perps-insurance-fund-role","What does a perp exchange's insurance fund cover?"],
  ["qa","/qa/crypto-perps-funding-rate-cap","Why is the funding rate capped on most perp venues?"],
  ["qa","/qa/crypto-perps-prediction-market-settlement","How do prediction market outcome tokens settle?"],
  ["qa","/qa/crypto-perps-prediction-market-dispute","What happens when a prediction market outcome is disputed?"],
  ["qa","/qa/crypto-perps-options-delta-gamma","What do delta and gamma mean for crypto options?"],
  ["qa","/qa/crypto-perps-options-implied-volatility","What is implied volatility and where does it come from in crypto options?"],
  ["qa","/qa/crypto-perps-options-theta-decay","Why do options lose value as time passes?"],
  ["qa","/qa/crypto-perps-options-american-european","Are crypto options American or European style?"],
  ["qa","/qa/crypto-perps-options-settlement-deribit","How are crypto options settled at expiration?"],
  ["qa","/qa/crypto-perps-vamm-vs-orderbook","How do vAMM perpetuals like GMX differ from order book perps?"],
  ["qa","/qa/crypto-perps-gmx-lp-counterparty","Who is the counterparty to a GMX trader and how do LPs earn?"],
  ["qa","/qa/crypto-perps-dydx-orderbook-matching","How does dYdX v4 match orders off chain and settle on chain?"],
  ["qa","/qa/crypto-perps-hyperliquid-funding-hourly","How does Hyperliquid's funding rate work?"],
  ["qa","/qa/crypto-perps-position-roe","What does ROE mean on a leveraged perp position?"],
  ["qa","/qa/crypto-perps-liquidation-fees","What fees apply when a perp position is liquidated?"],
  ["qa","/qa/crypto-perps-funding-skew-bull-market","Why does funding skew positive in a bull market?"],
  ["qa","/qa/crypto-cex-deposit-memo-missing","What happens if I forget the memo or tag on an exchange deposit?"],
  ["qa","/qa/crypto-cex-deposit-wrong-memo-recovery","How do I recover a deposit credited to the wrong memo?"],
  ["qa","/qa/crypto-cex-xrp-destination-tag","Why does XRP need a destination tag on exchange deposits?"],
  ["qa","/qa/crypto-cex-ton-comment-memo","Why does a TON deposit to an exchange need a comment?"],
  ["qa","/qa/crypto-cex-cosmos-memo-required","Why do Cosmos chain deposits need a memo on exchanges?"],
  ["qa","/qa/crypto-cex-eos-memo-required","Why does an EOS deposit need a memo?"],
  ["qa","/qa/crypto-cex-hbar-memo-required","Does HBAR need a memo for exchange deposits?"],
  ["qa","/qa/crypto-cex-deposit-below-minimum","What happens if I deposit less than the minimum amount?"],
  ["qa","/qa/crypto-cex-deposit-confirmations-btc","How many confirmations does a BTC deposit need on an exchange?"],
  ["qa","/qa/crypto-cex-withdrawal-address-whitelist-delay","Why is there a delay after adding a new withdrawal address?"],
  ["qa","/qa/crypto-cex-withdrawal-email-confirmation","Why does a withdrawal need an email confirmation?"],
  ["qa","/qa/crypto-cex-withdrawal-risk-review","Why is my withdrawal under risk review?"],
  ["qa","/qa/crypto-cex-internal-transfer-vs-withdrawal","What is the difference between an exchange internal transfer and a withdrawal?"],
  ["qa","/qa/crypto-cex-same-address-different-networks","Why does the exchange give a different deposit address for each network?"],
  ["qa","/qa/crypto-cex-withdrawal-fee-changes","Why does the withdrawal fee change from time to time?"],
  ["qa","/qa/crypto-cex-deposit-address-rotates","Why does my deposit address change for each deposit?"],
  ["qa","/qa/crypto-cex-deposit-from-smart-contract","Why does an exchange reject a deposit sent from a smart contract?"],
  ["qa","/qa/crypto-cex-deposit-address-history","How do I find my old deposit addresses on an exchange?"],
  ["qa","/qa/crypto-cex-withdrawal-cancel-pending","Can I cancel a pending withdrawal on an exchange?"],
  ["qa","/qa/crypto-cex-deposit-pending-after-confirmations","Why is my deposit still pending after it has confirmations?"],
  ["qa","/qa/crypto-cex-fiat-deposit-processing","Why hasn't my fiat deposit been credited to the exchange yet?"],
  ["qa","/qa/crypto-cex-bank-name-match-withdrawal","Why must the bank account name match the exchange account holder?"],
  ["qa","/qa/crypto-cex-deposit-fee-free","Do exchanges charge a fee for crypto deposits?"],
  ["qa","/qa/crypto-cex-withdrawal-min-amount","Why is my withdrawal amount below the minimum?"],
  ["qa","/qa/crypto-cex-withdrawal-2fa-email-code-missing","Why isn't my withdrawal verification email or code arriving?"],
  ["qa","/qa/crypto-recovery-usdt-tron-sent-to-erc20-address","Can I recover USDT sent from Tron to an ERC-20 address?"],
  ["qa","/qa/crypto-recovery-wrong-network-exchange-info","What information does an exchange need to recover a wrong-network deposit?"],
  ["qa","/qa/crypto-recovery-bsc-usdt-to-erc20-exchange-address","I sent USDT on BSC to an exchange's ERC-20 deposit address; can it be recovered?"],
  ["qa","/qa/crypto-recovery-tokens-to-contract-no-withdraw","Can tokens sent to a contract with no withdraw function be recovered?"],
  ["qa","/qa/crypto-recovery-btc-sent-to-bch-address","Can BTC sent to a Bitcoin Cash address be recovered?"],
  ["qa","/qa/crypto-recovery-bep20-erc20-binance","How does Binance handle BEP-20 tokens sent to an ERC-20 address?"],
  ["qa","/qa/crypto-recovery-usdc-solana-to-ethereum-address","Can USDC sent on Solana be recovered if it went to an Ethereum address?"],
  ["qa","/qa/crypto-recovery-wrong-l2-bridge-deposit","I sent assets to the wrong L2 bridge or chain; how do I recover?"],
  ["qa","/qa/crypto-recovery-op-stack-bridge-wrong-chain","What happens if I bridge to the wrong OP Stack chain?"],
  ["qa","/qa/crypto-recovery-polygon-pos-bridge-stuck","Why is my Polygon PoS bridge withdrawal stuck pending?"],
  ["qa","/qa/crypto-recovery-exchange-wrong-chain-fee","How does an exchange decide whether to recover wrong-chain funds?"],
  ["qa","/qa/crypto-recovery-bsc-balance-missing-metamask","My BSC balance doesn't show in MetaMask; what's wrong?"],
  ["qa","/qa/crypto-recovery-unlisted-token-exchange-deposit","What happens if I deposit a token the exchange does not list?"],
  ["qa","/qa/crypto-recovery-deposit-not-in-history","Why doesn't my deposit show up in the exchange history?"],
  ["qa","/qa/crypto-recovery-eth-sent-contract-reject","Why is my ETH stuck in a contract that rejects ETH?"],
  ["qa","/qa/crypto-recovery-tron-address-typo","What if I made a typo in a Tron address and it still was a valid address?"],
  ["qa","/qa/crypto-recovery-solana-spl-wrong-token-account","I sent an SPL token to a Solana wallet that has no token account; can I recover it?"],
  ["qa","/qa/crypto-recovery-wsol-unwrap-mistake","I received wSOL instead of SOL; how do I unwrap it?"],
  ["qa","/qa/crypto-recovery-solana-wrong-mint-fake-token","I sent a token to my Solana wallet but the balance shows a different token; what happened?"],
  ["qa","/qa/crypto-recovery-deleted-whitelist-address","I deleted a whitelisted withdrawal address; did I lose the funds?"],
  ["qa","/qa/crypto-recovery-address-poisoning","What is address poisoning and how do I spot a poisoned address?"],
  ["qa","/qa/crypto-recovery-old-deposit-address-retired","I deposited to an old exchange address after it was retired; what now?"],
  ["qa","/qa/crypto-recovery-exchange-shutdown-withdrawal","What should I do if an exchange is winding down and I haven't withdrawn?"],
  ["qa","/qa/crypto-recovery-selfdestruct-forced-eth-exchange","Can ETH sent by selfdestruct to an exchange deposit address be credited?"],
  ["qa","/qa/crypto-recovery-withdrawal-address-typo","I typed the wrong address in my withdrawal; can the exchange cancel it?"],
  ["qa","/qa/crypto-sec-eth-sign-blind-sign-drainer","Why does eth_sign let a drainer take funds while personal_sign does not?"],
  ["qa","/qa/crypto-sec-walletconnect-session-hijack","How can a WalletConnect session be hijacked?"],
  ["qa","/qa/crypto-sec-fake-google-ads-wallet-drain","Why do fake Google Ads links for wallet sites drain funds?"],
  ["qa","/qa/crypto-sec-discord-moderator-compromise-phishing","How do compromised Discord moderators phish wallets?"],
  ["qa","/qa/crypto-sec-hidden-malicious-address-simulation","How do drainers hide a malicious address in a transaction that looks normal?"],
  ["qa","/qa/crypto-sec-drainer-as-a-service","What is drainer-as-a-service and how do attackers use it?"],
  ["qa","/qa/crypto-sec-clone-wallet-extension-store","How do clone wallet extensions in browser stores drain wallets?"],
  ["qa","/qa/crypto-sec-airdrop-dust-token-drainer","How do unsolicited airdrop tokens drain wallets when you claim or sell them?"],
  ["qa","/qa/crypto-sec-vanity-create2-future-address","What is the future-address vanity drain attack?"],
  ["qa","/qa/crypto-sec-fake-revoke-site-phishing","How do fake revoke sites phish users?"],
  ["qa","/qa/crypto-sec-delegatecall-scam-token-router","Why do scam tokens ask for an approval to a router that uses delegatecall?"],
  ["qa","/qa/crypto-sec-liquidity-lock-audit-scam","What do 'audit passed' and 'liquidity locked' badges actually prove in a new token scam?"],
  ["qa","/qa/crypto-sec-hacked-x-account-drainer-links","How do hacked social media accounts promote wallet drainers?"],
  ["qa","/qa/crypto-sec-calendar-invite-phishing","Can calendar invites be used for crypto phishing?"],
  ["qa","/qa/crypto-sec-fake-docusign-signature-phish","How do fake document-signing requests target crypto users?"],
  ["qa","/qa/crypto-sec-fake-job-interview-phishing","How do fake job offers and interviews target crypto users?"],
  ["qa","/qa/crypto-sec-otp-bot-brute-force","How do OTP bots brute force one-time codes?"],
  ["qa","/qa/crypto-sec-sim-swap-sms-otp","What is a SIM swap and how does it bypass SMS codes?"],
  ["qa","/qa/crypto-sec-fake-wallet-mobile-app","How do fake wallet apps on mobile app stores drain funds?"],
  ["qa","/qa/crypto-sec-fake-hardware-wallet-site-seed","How do fake hardware wallet websites ship tampered devices?"],
  ["qa","/qa/crypto-sec-infostealer-browser-wallet-data","What does an infostealer steal from a crypto user's computer?"],
  ["qa","/qa/crypto-sec-lumma-stealer-crypto-targets","What does the Lumma stealer target on a crypto user's machine?"],
  ["qa","/qa/crypto-sec-homoglyph-ens-lookalike","How do homoglyph ENS names and wallet aliases phish users?"],
  ["qa","/qa/crypto-sec-seed-phrase-verify-request-never-legit","Is there ever a legitimate reason a site asks for my seed phrase to verify or restore?"],
  ["qa","/qa/crypto-sec-android-accessibility-malware-wallet","How does Android malware use accessibility permissions to drain wallets?"],
  ["qa","/qa/crypto-revoke-erc20-approval-gas-payer","Who pays gas to revoke an ERC-20 approval?"],
  ["qa","/qa/crypto-revoke-setapprovalforall-gas","How much gas does revoking an NFT operator approval cost?"],
  ["qa","/qa/crypto-revoke-already-spent-approval","Do I need to revoke an approval that was already fully spent?"],
  ["qa","/qa/crypto-revoke-how-often-unlimited","How often should I revoke unlimited approvals?"],
  ["qa","/qa/crypto-revoke-permit2-allowance","How do I revoke a Permit2 approval?"],
  ["qa","/qa/crypto-revoke-on-behalf-of-owner","Can someone else revoke my approvals?"],
  ["qa","/qa/crypto-revoke-safe-multisig-approvals","How do I revoke approvals for a Safe multisig?"],
  ["qa","/qa/crypto-revoke-batch-multiple-tokens","How do I batch revoke many approvals in one transaction?"],
  ["qa","/qa/crypto-revoke-transaction-simulation-fail","Why does my revoke transaction fail?"],
  ["qa","/qa/crypto-revoke-kyber-exploit-approvals","What did the KyberSwap-style exploit mean for user approvals?"],
  ["qa","/qa/crypto-revoke-tool-safety","How do revoke tools work and are they safe to use?"],
  ["qa","/qa/crypto-revoke-telegram-bot-approvals","How do Telegram bots abuse token approvals?"],
  ["qa","/qa/crypto-revoke-approvals-follow-wallet","Do token approvals follow me if I move to a new wallet or seed?"],
  ["qa","/qa/crypto-revoke-approve-zero-address","What does approving the zero address do?"],
  ["qa","/qa/crypto-revoke-cancel-signed-permit","Can I cancel a permit signature I already signed but nobody used?"],
  ["qa","/qa/crypto-revoke-7702-delegation-approvals","Does an EIP-7702 delegation affect my existing token approvals?"],
  ["qa","/qa/crypto-revoke-honeypot-approval","Why can't I revoke an approval on a honeypot or scam token?"],
  ["qa","/qa/crypto-revoke-expensive-token-approve","Why is revoking some token approvals much more expensive?"],
  ["qa","/qa/crypto-revoke-check-multiple-wallets","How do I check approvals across several wallets?"],
  ["qa","/qa/crypto-revoke-read-approval-log-spender","How do I read an approval transaction log to find the spender?"],
  ["qa","/qa/crypto-revoke-approval-event-meaning","What does the Approval event in a transaction mean?"],
  ["qa","/qa/crypto-revoke-staking-contract-approval","Do staking or restaking deposits leave token approvals behind?"],
  ["qa","/qa/crypto-revoke-key-leaked-is-enough","My wallet key leaked; is revoking approvals enough?"],
  ["qa","/qa/crypto-revoke-etherscan-approvals-view","Does Etherscan show my token approvals?"],
  ["qa","/qa/crypto-revoke-approval-contract-upgrade-risk","Why do approvals to upgradeable contracts carry extra risk?"],
  ["qa","/qa/crypto-wallet-seed-12-vs-24-words","Is a 12-word seed phrase less secure than 24 words?"],
  ["qa","/qa/crypto-wallet-seed-checksum-invalid","Why does my seed phrase show an invalid checksum error?"],
  ["qa","/qa/crypto-wallet-seed-word-not-in-list","Why is my seed word not in the BIP39 word list?"],
  ["qa","/qa/crypto-wallet-bip39-passphrase-25th-word","What is a BIP39 passphrase (25th word)?"],
  ["qa","/qa/crypto-wallet-passphrase-lost-recovery","What happens if I lose a BIP39 passphrase?"],
  ["qa","/qa/crypto-wallet-seed-language-wordlist","Does the language of a seed phrase matter?"],
  ["qa","/qa/crypto-wallet-seed-metal-plate-backup","Why use a metal plate to back up a seed phrase?"],
  ["qa","/qa/crypto-wallet-shamir-secret-sharing-seed","How does Shamir secret sharing split a seed phrase?"],
  ["qa","/qa/crypto-wallet-seed-backup-multiple-locations","How should I store seed backups in multiple locations?"],
  ["qa","/qa/crypto-wallet-ledger-seed-import-hot-wallet","Can I import a hardware wallet seed into a hot wallet safely?"],
  ["qa","/qa/crypto-wallet-hardware-device-lost","What should I do if my hardware wallet is lost?"],
  ["qa","/qa/crypto-wallet-ledger-recovery-check-phrase","What does a hardware wallet's recovery check feature do?"],
  ["qa","/qa/crypto-wallet-trezor-single-use-backup","What is a single-use seed backup on a hardware wallet?"],
  ["qa","/qa/crypto-wallet-hardware-clear-vs-blind-signing","What is clear signing and why is blind signing riskier?"],
  ["qa","/qa/crypto-wallet-hardware-firmware-update-safety","Is it safe to update hardware wallet firmware?"],
  ["qa","/qa/crypto-wallet-ledger-address-change-firmware","Why did my hardware wallet address change after a firmware update or app change?"],
  ["qa","/qa/crypto-wallet-passphrase-attached-to-pin","How does attaching a passphrase to a PIN on a hardware wallet work?"],
  ["qa","/qa/crypto-wallet-keystore-json-password","What is a keystore JSON file and how does its password protect it?"],
  ["qa","/qa/crypto-wallet-seed-letter-scam-mail","Why do scammers mail physical letters asking to 'verify' my seed words?"],
  ["qa","/qa/crypto-wallet-fake-firmware-update-email","How do fake 'important update' emails target hardware wallet owners?"],
  ["qa","/qa/crypto-wallet-ledger-breach-phishing-targeting","How did the Ledger data breach enable phishing?"],
  ["qa","/qa/crypto-wallet-airgapped-hardware-signing","What is an air-gapped hardware wallet?"],
  ["qa","/qa/crypto-wallet-multisig-seed-distribution","How does a multisig reduce seed phrase single-point-of-failure risk?"],
  ["qa","/qa/crypto-wallet-social-recovery-guardians","How does social recovery work for a wallet?"],
  ["qa","/qa/crypto-wallet-inheritance-seed-planning","How should I plan crypto inheritance for seed phrases?"],
  ["qa","/qa/crypto-incident-first-30-minutes-drained-wallet","What should I do in the first minutes after my wallet is drained?"],
  ["qa","/qa/crypto-incident-preserve-evidence-before-moving","Should I move funds before gathering evidence after a hack?"],
  ["qa","/qa/crypto-incident-exchange-support-message","What should I include in a message to exchange support after a hack?"],
  ["qa","/qa/crypto-incident-new-addresses-after-compromise","Should I generate new addresses after a wallet compromise?"],
  ["qa","/qa/crypto-incident-seed-vs-approval-drained","How do I tell whether my seed was stolen or just an approval was drained?"],
  ["qa","/qa/crypto-incident-report-time-limit","Is there a time limit to report stolen crypto?"],
  ["qa","/qa/crypto-incident-report-scam-address-explorer","How do I report a scam or attacker address to a block explorer?"],
  ["qa","/qa/crypto-incident-chainabuse-report","What is Chainabuse and how do I file a report there?"],
  ["qa","/qa/crypto-incident-korea-cybercrime-report","How do I report crypto fraud to the police in Korea?"],
  ["qa","/qa/crypto-incident-ic3-fbi-report","How do I file a crypto scam complaint with the FBI IC3?"],
  ["qa","/qa/crypto-incident-whitehat-bounty-recovery","Can a whitehat or security firm recover funds after an exploit?"],
  ["qa","/qa/crypto-incident-mixer-taint-exchange-freeze","Why can an exchange freeze my account because of mixer taint?"],
  ["qa","/qa/crypto-incident-debug-solana-drain-transaction","How do I find what drained my Solana wallet?"],
  ["qa","/qa/crypto-incident-sweeper-bot-gas-drain","How do sweeper bots drain a compromised wallet within seconds?"],
  ["qa","/qa/crypto-incident-tether-freeze-stolen-usdt","Can Tether freeze stolen USDT?"],
  ["qa","/qa/crypto-incident-usdc-blacklist-freeze","How does Circle's USDC blacklist apply to stolen funds?"],
  ["qa","/qa/crypto-incident-cashing-out-stolen-crypto","Why is it hard for attackers to cash out stolen crypto?"],
  ["qa","/qa/crypto-incident-whitehat-bounty-negotiation","What is the norm for a whitehat bounty after an exploit?"],
  ["qa","/qa/crypto-incident-email-hacked-crypto-checklist","What should I do if my email account was hacked and my crypto accounts use it?"],
  ["qa","/qa/crypto-incident-check-device-infection","How do I check whether my computer is infected after a wallet drain?"],
  ["qa","/qa/crypto-incident-fork-reorg-reverse-stolen","Can a chain reorg reverse stolen crypto transactions?"],
  ["qa","/qa/crypto-incident-insurance-crypto-loss","Are crypto losses covered by insurance?"],
  ["qa","/qa/crypto-incident-report-stolen-deposit-exchange","How do I report a stolen deposit to an exchange like Binance?"],
  ["qa","/qa/crypto-incident-txhash-vs-screenshot-evidence","Why is a transaction hash better than a screenshot as evidence?"],
  ["qa","/qa/crypto-incident-sequencer-censor-attacker","Can an L2 sequencer censor an attacker's transaction?"],
  ["qa","/qa/crypto-dexscreener-token-vs-pair-address","What is the difference between a token address and a pair address on DexScreener?"],
  ["qa","/qa/crypto-dexscreener-liquidity-locked-percent","What does the liquidity locked percentage on DexScreener mean?"],
  ["qa","/qa/crypto-dexscreener-boosted-token-meaning","What does a boosted token on DexScreener mean?"],
  ["qa","/qa/crypto-dexscreener-ads-paid-placement","How do paid ads and sponsored placements work on DexScreener?"],
  ["qa","/qa/crypto-dexscreener-badges-meaning","What do DexScreener's badges and profile updates mean?"],
  ["qa","/qa/crypto-dexscreener-min-liquidity-filters","How do I filter DexScreener results for liquidity and safety?"],
  ["qa","/qa/crypto-dexscreener-buys-sells-counting","How are buys and sells counted on DexScreener?"],
  ["qa","/qa/crypto-dexscreener-price-discrepancy","Why does DexScreener show a different price than my wallet or the DEX?"],
  ["qa","/qa/crypto-dexscreener-api-pairs-endpoint","How do I use the DexScreener API to get token pairs?"],
  ["qa","/qa/crypto-dexscreener-api-rate-limits","What are the DexScreener API rate limits?"],
  ["qa","/qa/crypto-dexscreener-multiple-pools-summary","Why does DexScreener show several pools for the same token?"],
  ["qa","/qa/crypto-dexscreener-wash-trading-volume","How can wash trading inflate a DEX pair's volume?"],
  ["qa","/qa/crypto-birdeye-security-score-checks","What does Birdeye's token security check look for?"],
  ["qa","/qa/crypto-birdeye-wallet-pnl-calculation","How does Birdeye calculate a wallet's PnL on tokens?"],
  ["qa","/qa/crypto-birdeye-wallet-tracking-alerts","How do I track wallets with Birdeye and set alerts?"],
  ["qa","/qa/crypto-birdeye-api-token-overview","How do I get a token overview from the Birdeye API?"],
  ["qa","/qa/crypto-birdeye-api-ohlcv-timeframes","What timeframes does Birdeye's OHLCV API support?"],
  ["qa","/qa/crypto-birdeye-holder-count-top-holders","How does Birdeye count token holders and top holders?"],
  ["qa","/qa/crypto-birdeye-liquidity-drop-sudden","Why did a pool's liquidity drop suddenly on Birdeye?"],
  ["qa","/qa/crypto-birdeye-price-vs-pool-reserves","Why does Birdeye's price differ from the pool's reserves ratio?"],
  ["qa","/qa/crypto-dexscreener-chart-data-source","Where does DexScreener's chart data come from?"],
  ["qa","/qa/crypto-dexscreener-honeypot-detection","Does DexScreener detect honeypot tokens?"],
  ["qa","/qa/crypto-birdeye-wash-trading-filter","How does Birdeye filter wash trades in its volume?"],
  ["qa","/qa/crypto-dexscreener-copy-trade-link","What happens when I use a 'copy trade' style link from a token page?"],
  ["qa","/qa/crypto-birdeye-claim-token-profile","How do I claim or update my token's profile on Birdeye or DexScreener?"],
  ["qa","/qa/crypto-chart-funding-rate-reading","How do I read a funding rate chart?"],
  ["qa","/qa/crypto-chart-open-interest-interpretation","How do I read an open interest chart with price?"],
  ["qa","/qa/crypto-chart-liquidation-heatmap","What does a liquidation heatmap show?"],
  ["qa","/qa/crypto-chart-market-cap-vs-fdv","What is the difference between market cap and fully diluted valuation?"],
  ["qa","/qa/crypto-chart-circulating-vs-total-supply","Why does market cap use circulating supply instead of total supply?"],
  ["qa","/qa/crypto-chart-total-market-cap-ex-btc","What does total crypto market cap excluding BTC and ETH show?"],
  ["qa","/qa/crypto-chart-btc-dominance-meaning","What does Bitcoin dominance mean?"],
  ["qa","/qa/crypto-chart-volume-profile-poc","What is the point of control in a volume profile?"],
  ["qa","/qa/crypto-chart-vwap-anchored","How is an anchored VWAP calculated?"],
  ["qa","/qa/crypto-chart-bollinger-squeeze","What does a Bollinger Band squeeze mean in crypto?"],
  ["qa","/qa/crypto-chart-rsi-divergence-limits","Why does RSI divergence fail during strong trends?"],
  ["qa","/qa/crypto-chart-ema-vs-sma","What is the difference between an EMA and an SMA?"],
  ["qa","/qa/crypto-chart-tradingview-import-data","How do I import crypto chart data into TradingView?"],
  ["qa","/qa/crypto-chart-coinglass-use","What is CoinGlass used for in crypto data?"],
  ["qa","/qa/crypto-chart-coingecko-historical-api","How do I get historical prices from the CoinGecko API?"],
  ["qa","/qa/crypto-chart-cmc-vs-coingecko-price","Why do CoinMarketCap and CoinGecko show different prices for a token?"],
  ["qa","/qa/crypto-chart-new-token-no-chart","Why does a new token show no chart data?"],
  ["qa","/qa/crypto-chart-dex-liquidity-depth","How do I read a DEX liquidity depth chart?"],
  ["qa","/qa/crypto-chart-orderbook-depth-spread","How do I read an order book depth chart and spread?"],
  ["qa","/qa/crypto-chart-liquidation-price-leverage","How do liquidation price levels relate to leverage?"],
  ["qa","/qa/crypto-chart-long-wick-thin-liquidity","Why do crypto charts show long wicks?"],
  ["qa","/qa/crypto-chart-daily-candle-close-time","Why do daily crypto candles close at a different time than I expect?"],
  ["qa","/qa/crypto-chart-indicator-repaint","What does 'repaint' mean for a chart indicator?"],
  ["qa","/qa/crypto-chart-api-candle-pagination","How do I paginate candle data from an exchange API?"],
  ["qa","/qa/crypto-chart-stablecoin-netflow","What does stablecoin netflow on an exchange chart mean?"],
  ["qa","/qa/crypto-tax-average-cost-vs-fifo","Average cost vs FIFO: which cost basis method does a tax tool use?"],
  ["qa","/qa/crypto-tax-lifo-allowed","Can I use LIFO cost basis for crypto taxes?"],
  ["qa","/qa/crypto-portfolio-pnl-futures-unrealized","How is unrealized PnL on a futures position reported differently from a spot holding?"],
  ["qa","/qa/crypto-portfolio-pnl-price-source-discrepancy","Why does my PnL differ between portfolio tools?"],
  ["qa","/qa/crypto-portfolio-rebasing-token-cost-basis","How are rebasing token balances handled in cost basis?"],
  ["qa","/qa/crypto-portfolio-lp-deposit-withdraw-basis","How do I track cost basis for liquidity pool deposits and withdrawals?"],
  ["qa","/qa/crypto-portfolio-claim-rewards-tax","How are claimed farming rewards recorded in a portfolio tracker?"],
  ["qa","/qa/crypto-portfolio-own-transfer-false-gain","Why does a transfer between my own wallets show as a gain or loss?"],
  ["qa","/qa/crypto-portfolio-lot-selection-same-day","How does a tax tool decide which lots were sold when I buy and sell the same day?"],
  ["qa","/qa/crypto-portfolio-nft-mint-cost-basis","What is the cost basis of a self-minted NFT?"],
  ["qa","/qa/crypto-portfolio-liquidation-loss-deduction","Is a liquidation loss tax-deductible?"],
  ["qa","/qa/crypto-portfolio-fees-deductible","Are trading and gas fees deductible for crypto taxes?"],
  ["qa","/qa/crypto-portfolio-inherited-step-up-basis","How does inherited crypto get its cost basis?"],
  ["qa","/qa/crypto-portfolio-stablecoin-depeg-loss","How do I record a loss from a stablecoin depeg?"],
  ["qa","/qa/crypto-portfolio-airdrop-zero-basis","Why do airdrops show with zero cost basis in my portfolio tool?"],
  ["qa","/qa/crypto-portfolio-spam-token-tax","Should I track spam airdrop tokens for tax?"],
  ["qa","/qa/crypto-portfolio-defi-liquidation-record","How do I record a DeFi liquidation in a tax tool?"],
  ["qa","/qa/crypto-portfolio-liquid-staking-rewards-tax","How are liquid staking rewards recognized for tax?"],
  ["qa","/qa/crypto-portfolio-perp-pnl-record","How are perpetual futures gains recorded in portfolio tools?"],
  ["qa","/qa/crypto-portfolio-withdrawal-fee-basis","Are exchange withdrawal fees part of cost basis?"],
  ["qa","/qa/crypto-portfolio-csv-import-duplicates","Why does my CSV import create duplicate trades?"],
  ["qa","/qa/crypto-portfolio-api-sync-history","How do exchange API syncs handle deposits and withdrawals?"],
  ["qa","/qa/crypto-portfolio-partial-fills-lots","How should partial fills be aggregated into tax lots?"],
  ["qa","/qa/crypto-portfolio-untagged-transfers-fix","How do I fix untagged transfers in my portfolio tool?"],
  ["qa","/qa/crypto-portfolio-token-burn-tax","How is a token burn recorded for tax?"],
  ["qa","/qa/crypto-explorer-read-token-transfer-logs","How do I read a token transfer in an explorer's event logs?"],
  ["qa","/qa/crypto-explorer-internal-tx-vs-trace","What is the difference between internal transactions and a transaction trace?"],
  ["qa","/qa/crypto-explorer-decode-input-data","How do I decode a transaction's input data on an explorer?"],
  ["qa","/qa/crypto-explorer-confirmations-different","Why does the same transaction show different confirmation counts on different explorers?"],
  ["qa","/qa/crypto-explorer-read-write-contract-tab","How do I use the Read and Write tabs of a verified contract on an explorer?"],
  ["qa","/qa/crypto-explorer-beacon-validator-withdrawal","How do I read an Ethereum validator withdrawal on the beacon chain explorer?"],
  ["qa","/qa/crypto-explorer-pending-ethereum-tx","Why does my Ethereum transaction show pending on Etherscan?"],
  ["qa","/qa/crypto-explorer-erc20-transfer-logs-filter","How do I find an address's token transfers using Transfer logs?"],
  ["qa","/qa/crypto-explorer-eth-getlogs-topics","How do eth_getLogs topic filters work?"],
  ["qa","/qa/crypto-explorer-etherscan-api-v2-multichain","How do I use the Etherscan API and its multichain version?"],
  ["qa","/qa/crypto-explorer-api-get-abi-source","How do I fetch a contract's ABI from the explorer API?"],
  ["qa","/qa/crypto-explorer-solscan-inner-instructions","How do I read inner instructions on Solscan?"],
  ["qa","/qa/crypto-explorer-solana-token-balance-change","How do I read Solana token balance changes in a transaction?"],
  ["qa","/qa/crypto-explorer-bscscan-token-approvals","How do I find token approvals on BscScan?"],
  ["qa","/qa/crypto-explorer-block-timestamp-vs-tx-time","Why does a block timestamp differ from when I sent my transaction?"],
  ["qa","/qa/crypto-explorer-reorged-transaction","How does an explorer show a reorged transaction?"],
  ["qa","/qa/crypto-explorer-check-create2-deployment","How do I check whether a contract was deployed with CREATE2?"],
  ["qa","/qa/crypto-explorer-proxy-implementation-address","How do I find a proxy contract's implementation address on an explorer?"],
  ["qa","/qa/crypto-explorer-eip1967-slots","What are the EIP-1967 storage slots for a proxy?"],
  ["qa","/qa/crypto-explorer-sourcify-verification","What is Sourcify and how does it differ from explorer verification?"],
  ["qa","/qa/crypto-explorer-dune-dashboard-query","How do I query on-chain data with Dune?"],
  ["qa","/qa/crypto-explorer-dune-decoded-tables","What are Dune's decoded tables and spells?"],
  ["qa","/qa/crypto-explorer-flipside-data","What is Flipside and how is its data accessed?"],
  ["qa","/qa/crypto-explorer-thegraph-subgraph-query","How do I query on-chain data with a The Graph subgraph?"],
  ["qa","/qa/crypto-explorer-address-labels","How do block explorers label addresses?"],
  ["qa","/qa/crypto-rpc-helius-dedicated-node-plan","What is Helius and what does a dedicated node include?"],
  ["qa","/qa/crypto-rpc-helius-das-getassetsbyowner","How do I use Helius DAS getAssetsByOwner?"],
  ["qa","/qa/crypto-rpc-helius-webhook-types","What transaction types can Helius webhooks send?"],
  ["qa","/qa/crypto-rpc-helius-sender-staked-connection","What is Helius Sender and why stake the connection?"],
  ["qa","/qa/crypto-rpc-helius-laserstream-grpc","What is Helius LaserStream gRPC?"],
  ["qa","/qa/crypto-rpc-quicknode-solana","What does QuickNode provide for Solana?"],
  ["qa","/qa/crypto-rpc-triton-one-solana","What is Triton One's Solana RPC?"],
  ["qa","/qa/crypto-rpc-alchemy-solana-support","Does Alchemy support Solana?"],
  ["qa","/qa/crypto-rpc-ankr-multichain","What is Ankr's multichain RPC?"],
  ["qa","/qa/crypto-rpc-public-endpoint-429","Why does the public Solana RPC return 429 errors?"],
  ["qa","/qa/crypto-rpc-getslot-commitment-processed","What does processed commitment mean for getSlot and other Solana reads?"],
  ["qa","/qa/crypto-rpc-getlatestblockhash-lastvalidblockheight","How do I use getLatestBlockhash with lastValidBlockHeight?"],
  ["qa","/qa/crypto-rpc-getsignaturesforaddress-pagination","How does getSignaturesForAddress paginate on Solana?"],
  ["qa","/qa/crypto-rpc-gettransaction-encoding","Which encoding should I use for getTransaction?"],
  ["qa","/qa/crypto-rpc-getblock-transactions","How do I read the transactions in a getBlock response?"],
  ["qa","/qa/crypto-rpc-batch-request-limit","What is the JSON-RPC batch request limit on Solana providers?"],
  ["qa","/qa/crypto-rpc-logs-subscribe-disconnect","Why does my logsSubscribe websocket keep disconnecting?"],
  ["qa","/qa/crypto-rpc-node-health-check","How do I check if my Solana RPC node is healthy and in sync?"],
  ["qa","/qa/crypto-rpc-provider-failover","How do I fail over between Solana RPC providers?"],
  ["qa","/qa/crypto-rpc-getprogramaccounts-dataslice","Why is getProgramAccounts slow and how does dataSlice help?"],
  ["qa","/qa/crypto-rpc-token-accounts-by-owner","How do I list all token accounts for an owner with getTokenAccountsByOwner?"],
  ["qa","/qa/crypto-rpc-simulate-replacerecentblockhash","What does simulateTransaction's replaceRecentBlockhash option do?"],
  ["qa","/qa/crypto-rpc-getfeeformessage","How do I estimate a Solana transaction fee with getFeeForMessage?"],
  ["qa","/qa/crypto-rpc-mincontextslot","What does the minContextSlot parameter do in Solana RPC?"],
  ["qa","/qa/crypto-rpc-api-key-leak-frontend","How do I stop leaking my RPC API key in a frontend?"],
  ["qa","/qa/crypto-api-jupiter-quote-params","What parameters does the Jupiter quote API require?"],
  ["qa","/qa/crypto-api-jupiter-swap-versioned-tx","How do I use the Jupiter swap API with a versioned transaction?"],
  ["qa","/qa/crypto-api-jupiter-price-api","How do I get token prices from the Jupiter price API?"],
  ["qa","/qa/crypto-api-jupiter-token-search","How do I search Solana tokens with the Jupiter token API?"],
  ["qa","/qa/crypto-api-jupiter-api-key-plan","Does the Jupiter API require an API key?"],
  ["qa","/qa/crypto-api-raydium-pools-api","How do I list Raydium pools with the API?"],
  ["qa","/qa/crypto-api-birdeye-multi-price","How do I get multiple token prices from the Birdeye API?"],
  ["qa","/qa/crypto-api-coingecko-onchain-token-price","How do I use CoinGecko's onchain API for DEX token prices?"],
  ["qa","/qa/crypto-api-coingecko-simple-price","How do I get simple prices from the CoinGecko API?"],
  ["qa","/qa/crypto-api-coingecko-429-rate-limit","How do I handle CoinGecko 429 rate limit errors?"],
  ["qa","/qa/crypto-api-coinmarketcap-quotes-latest","How do I get quotes from the CoinMarketCap API?"],
  ["qa","/qa/crypto-api-binance-klines","How do I fetch candlestick klines from the Binance API?"],
  ["qa","/qa/crypto-api-binance-websocket-ticker","How do I use Binance's websocket ticker stream?"],
  ["qa","/qa/crypto-api-binance-filter-min-notional","Why does the Binance API reject my order with a filter error?"],
  ["qa","/qa/crypto-api-binance-weight-rate-limit","How do Binance API weight and rate limits work?"],
  ["qa","/qa/crypto-api-okx-market-tickers","How do I get OKX market tickers through its API?"],
  ["qa","/qa/crypto-api-bybit-kline","How do I fetch Bybit klines through its API?"],
  ["qa","/qa/crypto-api-dexscreener-boosts-profiles","How do I query DexScreener's boosts and token profiles API?"],
  ["qa","/qa/crypto-api-moralis-token-price","How do I get token prices from the Moralis API?"],
  ["qa","/qa/crypto-api-covalent-historical-balances","How do I get historical token balances with Covalent?"],
  ["qa","/qa/crypto-api-helius-das-token-metadata","How do I fetch token metadata from the Helius DAS API?"],
  ["qa","/qa/crypto-api-etherscan-token-supply","How do I get a token's total supply from the Etherscan API?"],
  ["qa","/qa/crypto-api-etherscan-txlist","How do I fetch an address's transactions with Etherscan's txlist?"],
  ["qa","/qa/crypto-api-jupiter-quote-slippage-bps","How does slippageBps change a Jupiter quote?"],
  ["qa","/qa/crypto-api-jupiter-swap-instructions-endpoint","When should I use Jupiter's swap-instructions endpoint instead of the swap endpoint?"],
  ["qa","/qa/crypto-bot-telegram-bots-fee-structure","How do Telegram trading bots like Trojan and BonkBot charge fees?"],
  ["qa","/qa/crypto-bot-telegram-private-key-custody","Where does a Telegram trading bot keep my private key?"],
  ["qa","/qa/crypto-bot-telegram-slippage-setting","How do I set slippage in a Telegram trading bot?"],
  ["qa","/qa/crypto-bot-telegram-export-wallet","How do I export the wallet from a Telegram trading bot?"],
  ["qa","/qa/crypto-bot-telegram-mev-protection","How do Telegram bots protect trades from MEV?"],
  ["qa","/qa/crypto-bot-telegram-copy-trade","How does copy trading a wallet through a Telegram bot work?"],
  ["qa","/qa/crypto-bot-telegram-rate-limited","Why does a Telegram bot say I am rate limited?"],
  ["qa","/qa/crypto-bot-telegram-fake-bot-impersonation","How do I spot a fake Telegram trading bot?"],
  ["qa","/qa/crypto-bot-telegram-polling-vs-webhook","Should a Telegram bot use long polling or a webhook?"],
  ["qa","/qa/crypto-bot-telegram-setmycommands","How do I register my Telegram bot's commands with setMyCommands?"],
  ["qa","/qa/crypto-bot-telegram-webhook-secret-token","How do I secure a Telegram bot webhook with secret_token?"],
  ["qa","/qa/crypto-bot-telegram-inline-keyboard-callback","How do Telegram inline buttons and callback queries work?"],
  ["qa","/qa/crypto-bot-telegram-channel-post-permission","How does a bot get permission to post in a Telegram channel?"],
  ["qa","/qa/crypto-bot-telegram-price-alert-bot","How do I build a price alert Telegram bot?"],
  ["qa","/qa/crypto-bot-telegram-message-rate-limits","What are Telegram's message rate limits for bots?"],
  ["qa","/qa/crypto-bot-telegram-conversation-state","How do I keep conversation state in a Telegram bot?"],
  ["qa","/qa/crypto-bot-sniper-jito-bundle","How do sniper bots use Jito bundles and tips?"],
  ["qa","/qa/crypto-bot-pumpfun-sniper-risks","What are the risks of using a sniper bot on pump.fun tokens?"],
  ["qa","/qa/crypto-bot-solana-triangle-arbitrage","How does a Solana triangular arbitrage bot work?"],
  ["qa","/qa/crypto-bot-arbitrage-fees-slippage-loss","Why do most arbitrage bots lose money after fees?"],
  ["qa","/qa/crypto-bot-copy-trade-wallet-latency","Why does copy trading a wallet lag behind the original?"],
  ["qa","/qa/crypto-bot-store-api-keys-securely","How should a trading bot store API keys and private keys?"],
  ["qa","/qa/crypto-bot-telegram-getupdates-offset","How does the offset in Telegram's getUpdates work?"],
  ["qa","/qa/crypto-bot-backtest-overfitting","Why does a backtested trading bot fail live?"],
  ["qa","/qa/crypto-bot-telegram-inline-mode","How does Telegram inline mode work for bots?"],
  ["qa","/qa/crypto-webhook-helius-verify-authentication","How do I verify that a Helius webhook request is genuine?"],
  ["qa","/qa/crypto-webhook-idempotency-dedupe","How do I make a webhook handler idempotent?"],
  ["qa","/qa/crypto-webhook-hmac-signature","How do I verify an HMAC webhook signature?"],
  ["qa","/qa/crypto-webhook-raw-body-verification","Why does my HMAC verification fail when I use req.body JSON?"],
  ["qa","/qa/crypto-webhook-alchemy-address-activity","How do Alchemy address activity webhooks work?"],
  ["qa","/qa/crypto-webhook-quicknode-streams","How do QuickNode Streams deliver webhook data?"],
  ["qa","/qa/crypto-webhook-moralis-streams","What are Moralis Streams webhooks?"],
  ["qa","/qa/crypto-webhook-tenderly-alerts","How do Tenderly alerts and webhooks work?"],
  ["qa","/qa/crypto-webhook-covalent-notify","What is Covalent's webhook notification service?"],
  ["qa","/qa/crypto-webhook-burst-backpressure","How do I handle webhook bursts without dropping events?"],
  ["qa","/qa/crypto-webhook-https-tls-required","Why do webhook providers require HTTPS?"],
  ["qa","/qa/crypto-webhook-response-timeout","How fast must a webhook endpoint respond?"],
  ["qa","/qa/crypto-webhook-replay-attack","How do I prevent webhook replay attacks?"],
  ["qa","/qa/crypto-soldev-create-helius-webhook-api","How do I create a Helius webhook through the API?"],
  ["qa","/qa/crypto-soldev-parse-helius-enhanced-webhook","How do I parse a Helius enhanced webhook payload?"],
  ["qa","/qa/crypto-soldev-schedule-recurring-transactions","How do I schedule recurring Solana transactions?"],
  ["qa","/qa/crypto-soldev-durable-nonce-scheduled-payments","How do durable nonces help scheduled payments on Solana?"],
  ["qa","/qa/crypto-soldev-recurring-payment-automation","How do I automate recurring crypto payments on Solana?"],
  ["qa","/qa/crypto-soldev-solana-actions-blinks","What are Solana Actions and Blinks?"],
  ["qa","/qa/crypto-soldev-solana-pay-request","How does Solana Pay work for payment requests?"],
  ["qa","/qa/crypto-soldev-solana-pay-transaction-request","How do I build a Solana Pay transaction request URL?"],
  ["qa","/qa/crypto-soldev-clockwork-automation-status","What happened to Clockwork automation on Solana?"],
  ["qa","/qa/crypto-soldev-github-actions-cron-solana","How do I run a Solana script on a schedule with GitHub Actions?"],
  ["qa","/qa/crypto-soldev-serverless-cron-secrets","How do I store secrets in a scheduled serverless function?"],
  ["qa","/qa/crypto-soldev-subscription-resubscribe-restart","How do I keep a Solana websocket subscription alive across restarts?"],
  ["qa","/qa/solana-phantom-provider-not-found-window-solana","Why is window.solana undefined ('Phantom provider not found') in my dApp?"],
  ["qa","/qa/solana-wallet-adapter-null-publickey-account-switch","Why does my Solana dApp throw 'Cannot read properties of null (reading toBase58)' after an account switch?"],
  ["qa","/qa/solana-wallet-adapter-sign-message-unsupported","What does 'Wallet does not support signMessage' mean in Solana Wallet Adapter?"],
  ["qa","/qa/solana-ledger-status-0x6e00-0x6d00-error","What do Ledger status words 0x6e00, 0x6d00 and 0x5515 mean on Solana?"],
  ["qa","/qa/solana-ledger-device-busy-claim-interface","Why does my Ledger say 'device is busy' or 'Unable to claim interface' on Chrome?"],
  ["qa","/qa/solana-phantom-custom-rpc-failed-to-fetch","Why does Phantom say 'Failed to fetch' after I add a custom RPC endpoint?"],
  ["qa","/qa/solana-phantom-showed-failed-but-transaction-succeeded","Why did Phantom say my transaction failed when it succeeded on Solana?"],
  ["qa","/qa/solana-transaction-account-in-use-error","What does 'Account in use' (AccountInUse) mean on Solana?"],
  ["qa","/qa/solana-rpc-502-bad-gateway","Why is my Solana RPC returning 502 Bad Gateway or 503 Service Unavailable?"],
  ["qa","/qa/solana-jupiter-quote-api-504-timeout","Why does the Jupiter quote API return 504 Gateway Timeout, and how do I retry?"],
  ["qa","/qa/solana-jupiter-api-key-401-403-error","Why does the Jupiter API return 401 or 403 with an x-api-key header?"],
  ["qa","/qa/solana-orca-whirlpool-zero-tradable-amount","What does Orca error 6035 (0x1793) ZeroTradableAmount mean?"],
  ["qa","/qa/solana-raydium-pool-not-found-error","Why does Raydium say 'Pool not found' or fail to load a pool?"],
  ["qa","/qa/solana-kamino-lend-deposit-limit-exceeded","Why does a Kamino Lend deposit fail with 'Cannot deposit above deposit limit'?"],
  ["qa","/qa/solana-kamino-lend-reserve-stale-error","Why does Kamino say 'Reserve is stale and must be refreshed'?"],
  ["qa","/qa/solana-drift-insufficient-collateral-order-error","Why does a Drift order fail with InsufficientCollateral or 'not enough free collateral'?"],
  ["qa","/qa/solana-pumpfun-slippage-error-6002-6003","Why does pump.fun fail with custom program error 6002 or 6003?"],
  ["qa","/qa/solana-jupiter-perps-order-cancelled-slippage","Why was my Jupiter Perps order cancelled or not filled?"],
  ["qa","/qa/solana-anchor-error-3014-accountnotassociatedtokenaccount","What is Anchor error 3014 AccountNotAssociatedTokenAccount and how do I fix it?"],
  ["qa","/qa/solana-anchor-error-3015-accountsysvarmismatch","What is Anchor error 3015 AccountSysvarMismatch and how do I fix it?"],
  ["qa","/qa/solana-stake-withdraw-still-active-error","Why does withdrawing from a Solana stake account fail with 'stake is still active'?"],
  ["qa","/qa/solana-helius-rpc-429-too-many-requests","Why is my Helius RPC returning 429 Too Many Requests, and how do I fix it?"],
  ["qa","/qa/solana-dexscreener-api-429-rate-limit","Why does the DexScreener API return 429, and what are its rate limits?"],
  ["qa","/qa/solana-birdeye-api-401-429-error","Why does the Birdeye API return 401 Unauthorized or 429 Too Many Requests?"],
  ["qa","/qa/crypto-coingecko-api-429-rate-limit","Why does the CoinGecko API return 429 Too Many Requests?"],
  ["qa","/qa/crypto-metamask-rpc-request-rate-exceeded-429","Why does MetaMask say 'Request-Rate Exceeded' or the RPC endpoint returned HTTP 429?"],
  ["qa","/qa/crypto-hyperliquid-order-rejected-minimum-size","Why does Hyperliquid reject my order with 'Order must have minimum value of $10'?"],
  ["qa","/qa/crypto-hyperliquid-insufficient-margin-order-rejected","Why does Hyperliquid say 'Insufficient margin to place order'?"],
  ["qa","/qa/crypto-gmx-v2-order-could-not-be-executed","Why does a GMX V2 order say 'could not be executed' or get cancelled?"],
  ["qa","/qa/solana-kamino-lend-withdrawal-cap-reached","Why does a Kamino Lend withdrawal fail with WithdrawalCapReached?"],
  ["qa","/qa/crypto-wallet-bip44-account-index-path-different-address","Why does the same seed phrase show a different address for account 2 in another wallet?"],
  ["qa","/qa/crypto-wallet-bip39-wordlist-non-english-import","Can a BIP-39 recovery phrase use a non-English word list, and why does it fail to import?"],
  ["qa","/qa/crypto-wallet-bip39-passphrase-wallet-support","Does the BIP-39 passphrase work the same across MetaMask, Phantom and Ledger?"],
  ["qa","/qa/crypto-wallet-12-vs-24-word-seed-restore","Is a 12-word recovery phrase less safe than 24 words, and can they restore each other?"],
  ["qa","/qa/crypto-wallet-same-seed-solana-ethereum-wallet","Should I use the same recovery phrase for my Solana and Ethereum wallets?"],
  ["qa","/qa/crypto-wallet-brainwallet-paper-wallet-safety","Are brainwallets and paper wallets still safe ways to store crypto?"],
  ["qa","/qa/crypto-wallet-verify-seed-backup-second-device","How do I verify my seed phrase backup is correct without exposing it?"],
  ["qa","/qa/crypto-wallet-phantom-move-new-phone","How do I move my Phantom wallet to a new phone without losing funds?"],
  ["qa","/qa/crypto-wallet-metamask-export-private-key-per-account","How do I export a private key from MetaMask, and why is each account different?"],
  ["qa","/qa/crypto-wallet-metamask-account-types-hardware-watch","What are the imported, watch-only and hardware account types in MetaMask?"],
  ["qa","/qa/crypto-wallet-social-login-google-apple-recovery-phrase","If I created my wallet with Sign in with Google or Apple, where is my recovery phrase?"],
  ["qa","/qa/crypto-wallet-connect-site-access-what-it-grants","Does connecting my wallet to a website give it access to my funds?"],
  ["qa","/qa/crypto-wallet-custom-rpc-endpoint-metamask-risk","What can a custom RPC URL see or change when I add it to MetaMask?"],
  ["qa","/qa/crypto-wallet-phantom-transaction-risky-warning","What does Phantom's “This transaction could be risky” warning mean?"],
  ["qa","/qa/crypto-wallet-metamask-security-alert-blockaid","Why does MetaMask show a security alert or mark a transaction as malicious?"],
  ["qa","/qa/crypto-wallet-verified-token-badge-safe","Does a verified badge or blue check on a token in my wallet mean it is safe?"],
  ["qa","/qa/crypto-wallet-solana-revoke-approval-delegate","How do I revoke a token approval or delegate in a Solana wallet?"],
  ["qa","/qa/crypto-wallet-phantom-simulate-instructions-read","How do I read the instructions in a Solana transaction before signing in Phantom?"],
  ["qa","/qa/crypto-wallet-solflare-import-derivation-option","When importing a seed phrase into Solflare, which derivation option should I choose?"],
  ["qa","/qa/crypto-wallet-backpack-multichain-accounts","Why does Backpack show separate Ethereum and Solana accounts from one wallet?"],
  ["qa","/qa/crypto-wallet-keplr-seed-multiple-cosmos-addresses","Why does one seed phrase create several Cosmos addresses in Keplr?"],
  ["qa","/qa/crypto-wallet-okx-import-derivation-path-choice","Which derivation path should I pick when importing a seed phrase into OKX Wallet?"],
  ["qa","/qa/crypto-wallet-xpub-watch-only-share-privacy","Can I share my Bitcoin xpub to watch a wallet without giving spending access?"],
  ["qa","/qa/crypto-wallet-separate-browser-profile-isolation","Is a separate browser profile enough to isolate my hot wallet from risky sites?"],
  ["qa","/qa/crypto-wallet-evm-address-same-all-chains","Is it safe to receive crypto on the same 0x address on Ethereum, BNB Chain and Base?"],
  ["qa","/qa/crypto-wallet-walletconnect-v2-pairing-exposure","What does a WalletConnect v2 pairing request expose to the dApp?"],
  ["qa","/qa/crypto-wallet-smart-account-vs-eoa-recovery","What is a smart account wallet, and what happens if I lose its signer?"],
  ["qa","/qa/crypto-wallet-approvals-across-multiple-chains","How do I find and revoke token approvals my address has on other EVM chains?"],
  ["qa","/qa/crypto-wallet-seed-phrase-steel-plate-split-backup","Is a steel plate or split seed backup safer than paper, and how does a split work?"],
  ["qa","/qa/crypto-wallet-imported-wallet-zero-balance-right-address","My imported wallet has the right address but shows zero balance — what should I check?"],
  ["qa","/qa/crypto-wallet-two-wallets-different-balance-same-address","Why do two wallet apps show different balances for the same address?"],
  ["qa","/qa/crypto-wallet-hot-cold-split-how-much","How much should I keep in a hot wallet versus a hardware wallet?"],
  ["qa","/qa/crypto-wallet-uninstalled-app-recover-funds","I uninstalled my wallet app — can I still recover my crypto?"],
  ["qa","/qa/crypto-wallet-address-book-whitelist-best-practice","Should I use my wallet's address book to whitelist withdrawal addresses?"],
  ["qa","/qa/crypto-wallet-ens-name-expired-resolves-new-address","What happens if I send crypto to an ENS name that has expired?"],
  ["qa","/qa/crypto-hardware-blind-signing-enable-risk","What is blind signing, and how risky is it to leave it enabled on my hardware wallet?"],
  ["qa","/qa/crypto-hardware-clear-signing-ledger-screen-decode","How do I know my hardware wallet is showing the real contract details instead of raw data?"],
  ["qa","/qa/crypto-hardware-passphrase-attached-to-pin","How does a hardware wallet attach the passphrase to a PIN, and what happens if I forget both?"],
  ["qa","/qa/crypto-hardware-ledger-nano-s-app-storage-limit","Why won't my Ledger Nano S install a new coin app, and what can I do?"],
  ["qa","/qa/crypto-hardware-trezor-safe-3-pin-failed-attempts","What happens after wrong PIN attempts on a Trezor Safe 3 or Safe 5?"],
  ["qa","/qa/crypto-hardware-ledger-firmware-update-how","How do I safely update my Ledger firmware, and what must I check before starting?"],
  ["qa","/qa/crypto-hardware-wallet-reset-wipe-crypto-safe","If I reset or wipe my hardware wallet, do I lose my crypto?"],
  ["qa","/qa/crypto-hardware-wallet-sell-buy-used-risks","Is it safe to buy a used hardware wallet and restore your own seed on it?"],
  ["qa","/qa/crypto-hardware-trezor-passphrase-on-device-entry","Should I enter my Trezor passphrase on the device or in the computer app?"],
  ["qa","/qa/crypto-hardware-bluetooth-wallet-vs-usb-security","Is a Bluetooth hardware wallet like Ledger Nano X or Flex as safe as a USB-only one?"],
  ["qa","/qa/crypto-hardware-wallet-address-verify-screen-match","How do I verify a receiving address on the hardware wallet screen before sending?"],
  ["qa","/qa/crypto-hardware-wallet-erc20-approval-screen","When I approve an ERC-20 token with a hardware wallet, does the screen show the contract and amount?"],
  ["qa","/qa/crypto-hardware-wallet-sd-card-backup-encryption","Is a hardware wallet's SD card backup or encrypted file backup safe to keep?"],
  ["qa","/qa/crypto-hardware-wallet-linux-udev-not-detected","Why can't my browser or Ledger Live find my hardware wallet on Linux?"],
  ["qa","/qa/crypto-hardware-wallet-usb-disconnect-mid-transaction","Why does my Ledger or Trezor disconnect in the middle of a transaction over USB?"],
  ["qa","/qa/crypto-hardware-wallet-open-source-attestation-proof","What does open-source firmware or attestation actually prove on a hardware wallet?"],
  ["qa","/qa/crypto-hardware-wallet-fake-online-store-avoid","How do I avoid buying a hardware wallet from a fake online store?"],
  ["qa","/qa/crypto-hardware-wallet-seed-never-typed-computer","Should a hardware wallet seed phrase ever be typed on a computer keyboard?"],
  ["qa","/qa/crypto-hardware-wallet-contract-call-zero-value-unknown","Why does my hardware wallet show a contract call with 0 value and no recipient I recognize?"],
  ["qa","/qa/crypto-hardware-wallet-vendor-seed-card-backup","I wrote my 24-word seed on the card that came with the wallet — is that enough?"],
  ["qa","/qa/crypto-multisig-squads-v3-to-v4-migration","How do I move my Squads V3 multisig to Squads V4 (SquadsX)?"],
  ["qa","/qa/crypto-multisig-squads-spending-limit-policy","How do Squads spending limits work, and what can a member do under one?"],
  ["qa","/qa/crypto-multisig-squads-time-lock-delay","What does a time lock on a Squads multisig proposal actually block?"],
  ["qa","/qa/crypto-multisig-squads-remove-last-owner-threshold","Why can't I remove the last owner or lower the threshold in Squads?"],
  ["qa","/qa/crypto-multisig-squads-program-upgrade-authority","How do I set or hand over program upgrade authority to a Squads multisig?"],
  ["qa","/qa/crypto-multisig-squads-proposal-rejected","What happens when one signer rejects a Squads proposal, and can it be re-proposed?"],
  ["qa","/qa/crypto-multisig-squads-change-threshold-owners","How do I change the threshold or owners of a Squads multisig?"],
  ["qa","/qa/crypto-multisig-squads-member-signer-permissions","What is the difference between a Squads member, a signer and a watch-only member?"],
  ["qa","/qa/crypto-multisig-squads-hardware-wallet-signing","Can Squads signers sign proposals offline or with a hardware wallet?"],
  ["qa","/qa/crypto-multisig-safe-modules-without-signatures","What are Safe modules, and why was a module transaction allowed without signatures?"],
  ["qa","/qa/crypto-multisig-safe-guard-transaction-check","What is a Safe guard, and how could a malicious guard block or alter transactions?"],
  ["qa","/qa/crypto-multisig-safe-fallback-handler-malicious","Why does my Safe have a fallback handler, and can a malicious one drain funds?"],
  ["qa","/qa/crypto-multisig-safe-add-remove-owners-threshold","How do I add or remove owners and change the threshold on a Safe?"],
  ["qa","/qa/crypto-multisig-safe-hardware-wallet-full-transaction","Why doesn't my hardware wallet show the full Safe transaction when signing?"],
  ["qa","/qa/crypto-multisig-safe-signature-types-approved-hash","What are the different signature types in a Safe transaction (approved hash, contract, prevalidated)?"],
  ["qa","/qa/crypto-multisig-safe-transaction-service-offchain","What is the Safe Transaction Service, and does a pending transaction exist on-chain yet?"],
  ["qa","/qa/crypto-multisig-safe-same-address-every-network","Is my Safe address the same on every network, and where is the balance?"],
  ["qa","/qa/crypto-multisig-safe-social-recovery-guardians","How does Safe social recovery (guardians) work, and what are the risks?"],
  ["qa","/qa/crypto-multisig-bitcoin-restore-descriptor-xpubs","How do I restore a 2-of-3 Bitcoin multisig wallet from a descriptor or xpubs?"],
  ["qa","/qa/crypto-multisig-signers-different-people-devices","Do multisig keys need to be held by different people or different devices?"],
  ["qa","/qa/crypto-signing-personal-sign-vs-eth-sign-typed-data","What is the difference between eth_sign, personal_sign and eth_signTypedData?"],
  ["qa","/qa/crypto-signing-read-eip712-signature-request","How do I read an EIP-712 signature request in my wallet before approving?"],
  ["qa","/qa/crypto-signing-permit2-what-it-allows","What does signing a Permit2 signature actually allow a contract to do?"],
  ["qa","/qa/crypto-signing-permit-replay-cross-chain-domain","Can a signed Permit be replayed on another chain or in a later transaction?"],
  ["qa","/qa/crypto-signing-simulation-balance-diff-read","How do I read the balance changes and warnings in a wallet transaction simulation?"],
  ["qa","/qa/crypto-signing-simulation-clean-but-drain","Why can a transaction pass wallet simulation and still drain my funds?"],
  ["qa","/qa/crypto-signing-approve-swap-multicall","Why does a single transaction ask me to approve and swap at the same time?"],
  ["qa","/qa/crypto-signing-infinite-approval-vs-exact-amount","Should I approve an exact token amount instead of an unlimited allowance?"],
  ["qa","/qa/crypto-signing-unknown-spender-approval-check","The approval popup shows a contract name I don't recognize — how do I check the spender address?"],
  ["qa","/qa/crypto-signing-solana-spl-approve-delegate","What does the Approve instruction on an SPL token let a delegate do?"],
  ["qa","/qa/crypto-signing-solana-close-account-instruction","Can a CloseAccount instruction in a transaction empty my Solana wallet?"],
  ["qa","/qa/crypto-signing-offchain-message-cannot-move-funds","Can signing a plain text message ever move funds out of my wallet?"],
  ["qa","/qa/crypto-signing-solana-sign-message-vs-transaction","What can a Solana Sign Message request do compared with a transaction?"],
  ["qa","/qa/crypto-signing-siwe-message-checklist","What should I check in a Sign-In with Ethereum (SIWE) message before signing?"],
  ["qa","/qa/crypto-signing-hex-data-transaction-decode","My wallet shows only 'Hex data' for a transaction — how do I decode it before signing?"],
  ["qa","/qa/crypto-signing-contract-function-selector-check","How do I check which function a contract call selector actually invokes?"],
  ["qa","/qa/crypto-signing-recover-signer-address-ecrecover","How do I recover the address from a signature to verify who signed a message?"],
  ["qa","/qa/crypto-signing-hardware-wallet-unreadable-sign-message","Why does a hardware wallet show 'Sign message' with no readable text?"],
  ["qa","/qa/crypto-signing-after-drain-leftover-approvals","A wallet was drained — why do leftover token approvals still matter afterward?"],
  ["qa","/qa/crypto-signing-drainer-signature-request-fake-reward","A dApp asks me to sign a message with a 'reward' attached — how do I tell if it is a drainer?"],
  ["qa","/qa/crypto-signing-zero-value-contract-transaction","Why does a transaction with 0 ETH value still need attention before I sign?"],
  ["qa","/qa/crypto-signing-eip2612-permit-vs-approve-flow","What is the difference between an EIP-2612 permit and a normal approve transaction?"],
  ["qa","/qa/crypto-signing-solana-durable-nonce-presigned-risk","Can a pre-signed Solana transaction with a durable nonce be broadcast later without me?"],
  ["qa","/qa/crypto-signing-multiple-signature-requests-batch","Why did a website send several signature requests in a row, and should I approve each one?"],
  ["qa","/qa/crypto-signing-approval-event-check-explorer-logs","How do I check on an explorer what my approval transaction actually changed?"],
  ["qa","/qa/crypto-btc-full-rbf-opt-in-bip125","Why can a Bitcoin transaction that never signaled RBF still be replaced?"],
  ["qa","/qa/crypto-btc-rbf-insufficient-fee-incremental-relay","Why does my Bitcoin RBF replacement get rejected with 'insufficient fee'?"],
  ["qa","/qa/crypto-btc-mempool-expiry-rebroadcast-raw-tx","My Bitcoin transaction vanished from the mempool — did it fail, and can I rebroadcast it?"],
  ["qa","/qa/crypto-btc-virtual-size-weight-units-segwit-fee","Why does a SegWit Bitcoin transaction pay by vbytes instead of its raw size?"],
  ["qa","/qa/crypto-btc-coin-selection-change-output-branch-bound","Why did my Bitcoin wallet create a change output, and how does coin selection pick UTXOs?"],
  ["qa","/qa/crypto-btc-gap-limit-restored-wallet-missing-balance","Why does my restored Bitcoin wallet show a zero or missing balance?"],
  ["qa","/qa/crypto-btc-descriptor-checksum-invalid-import","Why does my Bitcoin wallet reject a descriptor with an invalid checksum?"],
  ["qa","/qa/crypto-btc-inscription-utxo-burned-as-fee","How do I stop my wallet from spending an Ordinals inscription UTXO as a fee?"],
  ["qa","/qa/crypto-btc-runes-runestone-op-return-utxo","How does a Runes transfer attach to a Bitcoin UTXO, and what is a runestone?"],
  ["qa","/qa/crypto-btc-sighash-single-anyonecanpay-warning","Why does my Bitcoin wallet warn about SIGHASH_SINGLE or ANYONECANPAY?"],
  ["qa","/qa/crypto-btc-v3-truc-package-relay-cpfp","What is a v3 (TRUC) Bitcoin transaction, and how does package relay change CPFP?"],
  ["qa","/qa/crypto-btc-lightning-no-route-found","Why does a Lightning payment fail with 'no route found'?"],
  ["qa","/qa/crypto-btc-lightning-htlc-in-flight-pending","My Lightning payment has been pending for minutes — what is an in-flight HTLC?"],
  ["qa","/qa/crypto-btc-lightning-channel-open-push-private","What happens when a Lightning channel opens — push_msat, confirmations and private channels?"],
  ["qa","/qa/crypto-btc-assumeutxo-snapshot-initial-sync","What is assumeutxo, and how does a Bitcoin Core snapshot speed up sync?"],
  ["qa","/qa/crypto-btc-getrawtransaction-txindex-required","Why can't my Bitcoin node find a transaction with getrawtransaction?"],
  ["qa","/qa/crypto-btc-stale-block-orphan-explorer-reorg","Why did a block shown on a Bitcoin explorer later disappear?"],
  ["qa","/qa/crypto-btc-mempool-propagation-explorer-not-found","My Bitcoin transaction is broadcast but no explorer shows it — how does propagation work?"],
  ["qa","/qa/crypto-btc-transaction-already-in-blockchain","Why does rebroadcasting a Bitcoin transaction say 'already in block chain'?"],
  ["qa","/qa/crypto-btc-no-change-output-dust-into-fee","Why is there no change output on my Bitcoin transaction, and where did the leftover go?"],
  ["qa","/qa/crypto-btc-estimatesmartfee-vs-explorer-estimate","Why does my Bitcoin wallet's fee estimate differ from mempool.space?"],
  ["qa","/qa/crypto-btc-paid-accelerator-viabtc-mara-risk","Do paid Bitcoin transaction accelerators work, and what is the risk?"],
  ["qa","/qa/crypto-btc-coinbase-maturity-100-blocks","Why is a mined Bitcoin payout unspendable for 100 blocks?"],
  ["qa","/qa/crypto-btc-brc20-commit-reveal-two-transactions","Why does a BRC-20 transfer need two Bitcoin transactions (commit and reveal)?"],
  ["qa","/qa/crypto-btc-taproot-script-tree-merkle-mast","How does a Taproot script tree hide the spending paths a transaction never uses?"],
  ["qa","/qa/crypto-btc-lightning-payment-hash-preimage-proof","How does a Lightning payment prove it reached the destination (payment hash and preimage)?"],
  ["qa","/qa/crypto-btc-assumevalid-minimumchainwork-sync","What do assumevalid and minimumchainwork do during Bitcoin Core initial sync?"],
  ["qa","/qa/crypto-eth-base-fee-formula-block-adjustment","How is Ethereum's base fee calculated from one block to the next?"],
  ["qa","/qa/crypto-eth-max-fee-vs-max-priority-fee-effective-price","Why does my wallet show a max fee much higher than the gas price I pay?"],
  ["qa","/qa/crypto-eth-upfront-balance-check-pending-lock","Why does a pending Ethereum transaction lock more ETH than its final fee?"],
  ["qa","/qa/crypto-eth-intrinsic-gas-21000-erc20-transfer","Why does a plain ETH transfer cost 21,000 gas while an ERC-20 transfer costs more?"],
  ["qa","/qa/crypto-eth-blob-gas-price-excess-blob-gas-formula","How is the EIP-4844 blob gas price calculated, and why does it step up exponentially?"],
  ["qa","/qa/crypto-eth-blob-target-max-bpo-schedule","How many blobs per block does Ethereum allow now, and what changed with BPO forks?"],
  ["qa","/qa/crypto-eth-nonce-gap-queued-pending-transaction","Why is my Ethereum transaction stuck in 'queued' while a higher nonce confirms?"],
  ["qa","/qa/crypto-eth-revert-custom-error-selector-decode","How do I decode a Solidity custom error from 'execution reverted' data?"],
  ["qa","/qa/crypto-eth-panic-codes-0x11-0x12-0x32","What do Solidity Panic codes 0x01, 0x11, 0x12, 0x32 and 0x4e mean?"],
  ["qa","/qa/crypto-eth-sstore-clear-refund-4800-eip-3529","Why does clearing a storage slot only refund 4,800 gas instead of 15,000?"],
  ["qa","/qa/crypto-eth-failed-reverted-transaction-still-pays-gas","Why do I still pay gas when my Ethereum transaction fails or reverts?"],
  ["qa","/qa/crypto-eth-eip-150-63-64-gas-forwarding","Why does an inner call run out of gas when the outer transaction has plenty?"],
  ["qa","/qa/crypto-eth-transfer-2300-stipend-receive-reverts","Why does Solidity's transfer() fail when receive() writes to storage?"],
  ["qa","/qa/crypto-eth-sstore-20000-new-slot-cold-warm","Why does writing a new Ethereum storage slot cost 20,000 gas?"],
  ["qa","/qa/crypto-eth-intrinsic-gas-too-low-error","Why does my Ethereum transaction fail with 'intrinsic gas too low'?"],
  ["qa","/qa/crypto-eth-eip-3860-initcode-49152-limit","Why does deploying a large contract fail with 'max initcode size exceeded'?"],
  ["qa","/qa/crypto-eth-private-mempool-flashbots-protect","Why doesn't my Ethereum transaction appear in the public mempool?"],
  ["qa","/qa/crypto-eth-already-known-raw-transaction","Why does eth_sendRawTransaction return 'already known'?"],
  ["qa","/qa/crypto-eth-max-priority-fee-higher-than-max-fee","Why does MetaMask say max priority fee per gas is higher than max fee per gas?"],
  ["qa","/qa/crypto-eth-type-2-not-supported-legacy-fallback","Why does my Ethereum transaction fail with 'transaction type not supported'?"],
  ["qa","/qa/crypto-eth-invalid-sender-chain-id-eip155","Why does a signed Ethereum transaction fail with 'invalid sender' on another chain?"],
  ["qa","/qa/crypto-eth-estimate-gas-vs-eth-call-revert","Why does eth_estimateGas fail with 'execution reverted' when my transaction would succeed?"],
  ["qa","/qa/crypto-eth-block-gas-limit-exceeded-tx","Why does my transaction fail with 'exceeds block gas limit'?"],
  ["qa","/qa/crypto-eth-erc20-approve-swap-gas-difference","Why do an ERC-20 approval and a swap cost such different amounts of gas?"],
  ["qa","/qa/crypto-eth-base-fee-floor-7-wei-zero","Can Ethereum's base fee drop to zero when the network is empty?"],
  ["qa","/qa/crypto-eth-wei-gwei-gas-fee-conversion","How do I convert a gas price in gwei into the actual fee in ETH?"],
  ["qa","/qa/crypto-eth-blob-sidecar-missing-rejected","Why does a blob transaction fail with 'blob sidecar not found' or get rejected?"],
  ["qa","/qa/crypto-eth-peer-das-eip-7594-data-availability","What is PeerDAS (EIP-7594), and how does it change Ethereum blob data availability?"],
  ["qa","/qa/crypto-eth-erc4337-userop-gas-fields","What do verificationGasLimit, callGasLimit and preVerificationGas mean in ERC-4337?"],
  ["qa","/qa/crypto-eth-eip-7702-authorization-gas-cost","What does an EIP-7702 authorization cost in gas?"],
  ["qa","/qa/crypto-eth-low-priority-fee-stuck-pending","Why is my Ethereum transaction stuck pending with a low priority fee?"],
  ["qa","/qa/crypto-eth-blob-base-fee-rpc-eth-blobbasefee","How do I read the current blob base fee from the Ethereum RPC?"],
  ["qa","/qa/crypto-rpc-evm-429-rate-limit-compute-units","Why does my Ethereum RPC return 429 Too Many Requests, and what is a compute unit?"],
  ["qa","/qa/crypto-rpc-evm-getlogs-result-limit-block-range","Why does eth_getLogs fail with 'query returned more than 10000 results'?"],
  ["qa","/qa/crypto-rpc-etherscan-api-rate-limit-5-per-second","Why is the Etherscan API returning 'Max rate limit reached', and how do I stay under it?"],
  ["qa","/qa/crypto-rpc-infura-alchemy-403-project-id-not-allowed","Why does my RPC endpoint return 403 'project ID not allowed'?"],
  ["qa","/qa/crypto-rpc-solana-credit-cost-by-method","What is a Solana RPC credit, and why do some methods cost more?"],
  ["qa","/qa/crypto-rpc-solana-lastvalidblockheight-vs-slot","What is lastValidBlockHeight, and why isn't it just slot + 150?"],
  ["qa","/qa/crypto-rpc-solana-transactionexpiredblockheightexceeded","What does TransactionExpiredBlockheightExceededError mean in @solana/web3.js?"],
  ["qa","/qa/crypto-rpc-solana-replace-recent-blockhash-simulate","Why does simulating a Solana transaction fail with 'Blockhash not found', and what does replaceRecentBlockhash do?"],
  ["qa","/qa/crypto-rpc-solana-skip-preflight-max-retries","What do skipPreflight and maxRetries actually do in Solana sendTransaction?"],
  ["qa","/qa/crypto-rpc-solana-getsignaturestatuses-confirm-loop","How do I reliably confirm a Solana transaction with getSignatureStatuses?"],
  ["qa","/qa/crypto-rpc-solana-json-rpc-error-codes-32001-32016","What do Solana JSON-RPC error codes -32001 to -32016 mean?"],
  ["qa","/qa/crypto-rpc-solana-simulation-inner-instructions-err","How do I read innerInstructions and err from a Solana simulateTransaction result?"],
  ["qa","/qa/crypto-rpc-solana-minimum-context-slot-32016","What does 'Minimum context slot has not been reached' mean on Solana?"],
  ["qa","/qa/crypto-rpc-solana-signature-returned-not-landed","My Solana sendTransaction returned a signature — does that mean it landed?"],
  ["qa","/qa/crypto-rpc-evm-nonce-too-low-already-known-underpriced","What is the difference between 'nonce too low', 'already known' and 'replacement transaction underpriced'?"],
  ["qa","/qa/crypto-rpc-evm-eth-call-succeeds-tx-fails","Why did my eth_call simulation pass but the real Ethereum transaction fail?"],
  ["qa","/qa/crypto-rpc-evm-eth-sendtransaction-method-not-found","Why does eth_sendTransaction fail while eth_sendRawTransaction works?"],
  ["qa","/qa/crypto-rpc-evm-getlogs-reorg-disappear-indexer","Why did logs disappear from my Ethereum indexer after a reorg?"],
  ["qa","/qa/crypto-rpc-evm-getblock-latest-stale-load-balancer","Why does eth_getBlockByNumber('latest') return a stale block or null from a load-balanced RPC?"],
  ["qa","/qa/crypto-rpc-missing-trie-node-archive-required","Why does eth_getBalance at an old block fail with 'missing trie node'?"],
  ["qa","/qa/crypto-rpc-header-not-found-l2-rpc","Why does my L2 RPC return 'header not found' or a block not found error?"],
  ["qa","/qa/crypto-rpc-chain-id-mismatch-wrong-network","Why does my RPC say the chain ID does not match, or my tx go to the wrong chain?"],
  ["qa","/qa/crypto-rpc-eth-gettransactionreceipt-null-pending","Why does eth_getTransactionReceipt return null after I send a transaction?"],
  ["qa","/qa/crypto-rpc-json-rpc-batch-requests-order-limit","How do JSON-RPC batch requests count toward rate limits, and why are results unordered?"],
  ["qa","/qa/crypto-rpc-evm-websocket-disconnect-resubscribe","Why does my Ethereum WebSocket subscription disconnect or miss events?"],
  ["qa","/qa/crypto-rpc-evm-error-codes-32000-32003-3","What do Ethereum JSON-RPC error codes like 3, -32000 and -32003 mean?"],
  ["qa","/qa/crypto-rpc-solana-instruction-error-variants-list","What do the Solana InstructionError names like AccountNotExecutable and ArithmeticOverflow mean?"],
  ["qa","/qa/crypto-rpc-solana-instruction-error-nested-cpi","Why is there a second InstructionError array nested inside the first?"],
  ["qa","/qa/crypto-rpc-solana-anchor-custom-error-6000-idl","InstructionError: [3, { Custom: 6001 }] — how do I map a 6000+ code to an Anchor error?"],
  ["qa","/qa/crypto-rpc-solana-anchor-constraint-hasone-2001","What does AnchorError 2001 ConstraintHasOne mean?"],
  ["qa","/qa/crypto-rpc-solana-anchor-constraint-owner-2004","What does AnchorError 2004 ConstraintOwner mean?"],
  ["qa","/qa/crypto-rpc-solana-anchor-constraint-address-2012","What does AnchorError 2012 ConstraintAddress mean?"],
  ["qa","/qa/crypto-rpc-solana-anchor-constraint-token-mint-2014","What does AnchorError 2014 ConstraintTokenMint mean?"],
  ["qa","/qa/crypto-rpc-solana-anchor-account-not-signer-3010","What does AnchorError 3010 AccountNotSigner mean?"],
  ["qa","/qa/crypto-rpc-solana-anchor-declared-program-id-mismatch-4100","What does AnchorError 4100 DeclaredProgramIdMismatch mean?"],
  ["qa","/qa/crypto-rpc-solana-anchor-discriminator-set-3000","What does AnchorError 3000 AccountDiscriminatorAlreadySet mean?"],
  ["qa","/qa/crypto-rpc-solana-readonly-lamport-change-14","What is ReadonlyLamportChange (InstructionError 14) or ExternalAccountLamportSpend (12)?"],
  ["qa","/qa/crypto-rpc-solana-invalid-realloc-36-10240-limit","What is InvalidRealloc (InstructionError 36) and the 10 KiB realloc limit?"],
  ["qa","/qa/crypto-rpc-solana-max-seed-length-exceeded-34","Why does a PDA derivation fail with MaxSeedLengthExceeded (34)?"],
  ["qa","/qa/crypto-rpc-solana-spl-token-error-codes-list","What do SPL Token 'custom program error' codes like 0x1, 0x4 and 0x11 mean?"],
  ["qa","/qa/crypto-rpc-solana-sendtransactionerror-logs-decode","How do I get a readable error from a Solana SendTransactionError?"]
];

var aiState = null;
var aiSeq = 0;

function askIsQuestion(q) {
  var s = String(q || "").trim();
  if (!s) return false;
  if (/[?？]/.test(s)) return true;
  if (/^(how|what|why|when|where|which|who|whom|whose|can|could|do|does|did|is|are|am|was|were|should|would|will|may|might|must|have|has)\b/i.test(s)) return true;
  if (/(알려\s*줘|알려\s*주|뭐야|뭐지|뭔가요|뭐예요|무엇|왜|어떻게|어케|어떤|차이|방법|있나요|인가요|하나요|할까요|되나요|맞나요|하는\s*법|쓰는\s*법|사용법|설명해|추천해)/.test(s)) return true;
  return false;
}

function askTokens(s) {
  s = String(s || "").toLowerCase();
  if (s.normalize) { try { s = s.normalize("NFKC"); } catch (e) {} }
  s = s.replace(/[^a-z0-9가-힣]+/g, " ").trim();
  if (!s) return [];
  var parts = s.split(/\s+/), out = [];
  for (var i = 0; i < parts.length; i += 1) {
    var w = parts[i];
    if (!w || L19_ASK_STOP[w]) continue;
    if (w.length < 2 && !/[가-힣]/.test(w)) continue;
    if (/^[0-9]+$/.test(w) && w.length < 3) continue;
    if (out.indexOf(w) === -1) out.push(w);
  }
  return out;
}

function askPageMatches(q, limit) {
  var toks = askTokens(q);
  if (!toks.length) return [];
  var scored = [];
  for (var i = 0; i < L19_ASK_PAGES.length; i += 1) {
    var row = L19_ASK_PAGES[i];
    var title = String(row[2] || "").toLowerCase(), slug = String(row[1] || "").toLowerCase();
    var score = 0;
    for (var j = 0; j < toks.length; j += 1) {
      var w = toks[j];
      var hitT = title.indexOf(w) !== -1, hitS = slug.indexOf(w) !== -1;
      if (!hitT && !hitS) continue;
      var weight = w.length >= 6 ? 4 : w.length >= 4 ? 3 : /[가-힣]/.test(w) ? 2 : 1;
      score += weight + (hitT ? 1 : 0);
    }
    /* 2026-12-21: one 4-5 letter word in a title (score 4) used to be enough,
       so with 1,600 answers the plain tool query "pdf merge" hit a stake
       account merge page. Require score 5: two matching words, or one long
       one. */
    if (score >= 5) scored.push({ score: score, row: row });
  }
  scored.sort(function (a, b) { return b.score - a.score || (a.row[1] < b.row[1] ? -1 : 1); });
  var out = [], seen = {};
  for (var k = 0; k < scored.length && out.length < (limit || 2); k += 1) {
    var r = scored[k].row;
    if (seen[r[1]]) continue;
    seen[r[1]] = 1;
    out.push({ title: r[2], url: r[1], kind: r[0] });
  }
  return out;
}

function askLinkFor(it) {
  if (!it) return null;
  var at = String(it.at || "");
  if (it.kind === "tool") return { title: it.name, url: "/" + (at || "#live19Kit"), open: it.id };
  if (it.kind === "cmd") return { title: it.name, url: "/" + (at || "#tools") };
  if (at.charAt(0) === "/") return { title: it.name, url: at };
  if (at.charAt(0) === "#") return { title: it.name, url: "/" + at };
  return null;
}

function askLinksFor(q) {
  var out = [], seen = {};
  function push(l) { if (!l || !l.url || seen[l.url]) return; seen[l.url] = 1; out.push(l); }
  try {
    var ranked = smartRank(String(q || ""), index.concat(extraIndex));
    for (var i = 0; i < ranked.length && out.length < 3; i += 1) push(askLinkFor(ranked[i].item));
  } catch (e) { /* link hints never block the ask */ }
  try {
    var pages = askPageMatches(q, 2);
    for (var j = 0; j < pages.length && out.length < 5; j += 1) push(pages[j]);
  } catch (e) {}
  return out;
}

function askFallbackLinks(links) {
  if (links && links.length) return links;
  return [
    { title: "FAQ", url: "/#faqSection" },
    { title: "@autocat_sol_ai_bot", url: "https://t.me/autocat_sol_ai_bot?start=web_scan" }
  ];
}

function askLang() {
  try {
    var l = window.AutoCatI18n ? window.AutoCatI18n.lang : "";
    return l === "ko" ? "ko" : "auto";
  } catch (e) { return "auto"; }
}

function askHttp(url, init) {
  try {
    if (window && typeof window.fetch === "function") return window.fetch(url, init);
    if (typeof fetch === "function") return fetch(url, init);
  } catch (e) { /* falls through to the rejected promise */ }
  return Promise.reject(new Error("fetch unavailable"));
}

function askNewController() {
  try {
    if (window && typeof window.AbortController === "function") return new window.AbortController();
    if (typeof AbortController === "function") return new AbortController();
  } catch (e) {}
  return null;
}

function askRender() {
  var box = $("l19Ai");
  if (!box) return;
  var st = aiState;
  if (!st || !st.q) { box.hidden = true; box.innerHTML = ""; return; }
  box.hidden = false;
  var links = st.status === "fallback" ? askFallbackLinks(st.links) : (st.links || []);
  var linkHtml = links.length
    ? '<div class="l19-ai-links"><span class="l19-ai-lbl">' + esc(t("l19.ai.related")) + "</span>" +
      links.map(function (l) {
        return '<a class="l19-ai-link" href="' + esc(l.url) + '"' +
          (l.open ? ' data-open="' + esc(l.open) + '"' : "") + ">" + esc(l.title) + "</a>";
      }).join("") + "</div>"
    : "";
  var head = '<div class="l19-ai-head"><span class="l19-ai-badge">✨ Gemini AI</span><b>' + esc(t("l19.ai.title")) + "</b></div>";
  if (st.status === "loading") {
    box.className = "l19-ai is-loading";
    box.innerHTML = head + '<p class="l19-ai-body">' + esc(t("l19.ai.thinking")) +
      ' <span class="l19-ai-q">“' + esc(st.q) + "”</span></p>";
    return;
  }
  if (st.status === "done") {
    box.className = "l19-ai is-done";
    var body = esc(String(st.answer || "").slice(0, 2400)).replace(/\r?\n/g, "<br>");
    box.innerHTML = head + '<p class="l19-ai-body">' + body + "</p>" + linkHtml +
      '<p class="l19-ai-note">' + esc(t("l19.ai.note")) + "</p>";
    return;
  }
  box.className = "l19-ai is-fallback";
  box.innerHTML = head + '<p class="l19-ai-body">' + esc(t("l19.ai.fallback")) + "</p>" + linkHtml;
}

function askHide() {
  if (aiState) { aiSeq += 1; aiState = null; }
  askRender();
}

function askAi(q, opts) {
  q = String(q == null ? "" : q).trim().slice(0, L19_ASK_MAX_Q);
  if (!q) return Promise.resolve(null);
  opts = opts || {};
  var timeoutMs = typeof opts.timeoutMs === "number" && opts.timeoutMs > 0 ? opts.timeoutMs : L19_ASK_TIMEOUT_MS;
  var endpoints = opts.endpoints || [L19_ASK_PATH, L19_ASK_FALLBACK_PATH];
  var lang = opts.lang || askLang();
  var seq = ++aiSeq;
  var links = askLinksFor(q);
  aiState = { seq: seq, q: q, status: "loading", answer: "", model: "", links: links };
  var search = $("l19Search");
  if (search && search.value !== q) search.value = q;
  renderResults(q);
  askRender();
  var deadline = Date.now() + timeoutMs;

  function attempt(i) {
    if (seq !== aiSeq) return Promise.resolve(null);
    if (i >= endpoints.length) return Promise.resolve(null);
    var left = deadline - Date.now();
    if (left <= 0) return Promise.resolve(null);
    if (i > 0 && left < 250) return Promise.resolve(null);
    var ctl = askNewController();
    var timer = null, timedOut = false;
    var timerP = new Promise(function (resolve) {
      timer = setTimeout(function () { timedOut = true; if (ctl) { try { ctl.abort(); } catch (e) {} } resolve(null); }, left);
    });
    var reqP = Promise.resolve().then(function () {
      return askHttp(endpoints[i], {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, lang: lang }),
        signal: ctl ? ctl.signal : undefined
      });
    }).then(function (res) {
      if (!res || !res.ok) return null;
      var parse = typeof res.json === "function" ? res.json() : Promise.resolve(null);
      return Promise.resolve(parse).then(function (data) {
        return data && data.ok === true && typeof data.answer === "string" && data.answer.trim() ? data : null;
      }, function () { return null; });
    }).catch(function () { return null; });
    return Promise.race([reqP, timerP]).then(function (data) {
      if (timer) clearTimeout(timer);
      if (seq !== aiSeq) return null;
      if (data) return data;
      if (timedOut) return null;
      return attempt(i + 1);
    });
  }

  return attempt(0).then(function (data) {
    if (seq !== aiSeq) return aiState;
    if (data) {
      aiState = { seq: seq, q: q, status: "done", answer: String(data.answer).trim().slice(0, 4000), model: data.model ? String(data.model) : "", links: links };
    } else {
      aiState = { seq: seq, q: q, status: "fallback", answer: "", model: "", links: links };
    }
    askRender();
    return aiState;
  });
}
/* <<< live19-ai-ask */


  /* ---------- index of all 176 tools ---------- */
  var CLASSIC = [
    ["🔔", "Whale & Price Alert Radar", "#alertRadar"],
    ["🧪", "Strategy Backtester & TP/SL Lab", "#backtestLab"],
    ["🕵️", "Smart Money Copy-Trader Finder", "#copyTraderPanel"],
    ["🔓", "Token Dilution & FDV Unlock Radar", "#dilutionPanel"],
    ["💧", "DEX Slippage & Price Impact Simulator", "#slippagePanel"],
    ["📊", "Multi-Token Correlation & Risk Matrix", "#corrMatrixPanel"],
    ["🤖", "AI Trade Journal & PnL Reviewer", "#tradeJournalPanel"],
    ["🕵️", "Bundler & Fresh-Wallet Forensics", "#bundlerPanel"],
    ["🔓", "Token Authority & LP Lock Deep Audit", "#tokenAuditPanel"],
    ["⚡", "MEV / Sandwich Vulnerability Scanner", "#mevPanel"],
    ["🌊", "Multi-DEX Liquidity & Arbitrage Radar", "#multiDexPanel"],
    ["🧮", "Whale Exit Impact & Break-Even Simulator", "#whaleImpactPanel"],
    ["🌊", "Real Float & Holder Breakdown", "#lpHeatmapPanel"],
    ["🎯", "Whale Entry & Cost-Basis Tracker", "#costBasisPanel"],
    ["⚖️", "Order-Size Slippage Curve", "#stressTestPanel"],
    ["🔗", "Cross-Token Whale Overlap", "#overlapPanel"],
    ["🛡️", "Live Rug-Pull Early Warning Radar", "#rugRadarPanel"],
    ["🧬", "Dev & Fresh-Wallet Funding Tracer", "#fundingPanel"],
    ["🐋", "Whale Accumulation vs Distribution Score", "#accumPanel"],
    ["🤖", "Organic vs Wash Volume Ratio", "#organicPanel"],
    ["🔔", "Custom Alert Rule Builder", "#rulePanel"],
    ["⚔️", "Side-by-Side Token Duel", "#duelPanel"],
    ["🌊", "Solana Narrative & Meta Heatmap", "#narrativePanel"],
    ["🔍", "Deployer History & Serial Rug Check", "#deployerPanel"],
    ["🔒", "LP Lock & Burn Verifier", "#lpLockPanel"],
    ["📊", "Support & Liquidity Wall Scanner", "#wallPanel"],
    ["🧮", "Target MCAP & Exit ROI Planner", "#roiPlannerPanel"],
    ["⚡", "Solana Priority Fee & Congestion", "#priorityFeePanel"],
    ["🎯", "Sybil & Airdrop Cluster Detector", "#airdropClusterPanel"],
    ["📈", "Perp Funding & Overheat Gauge", "#perpSentimentPanel"],
    ["🔄", "Multi-DEX Pool Share & Arbitrage", "#dexMigrationPanel"],
    ["🛡️", "Token-2022 Extension Audit", "#token2022Panel"],
    ["🔥", "Viral & Trade Velocity", "#socialVelocityPanel"],
    ["💎", "Diamond vs Paper Hands Index", "#diamondHandsPanel"],
    ["⏱️", "Volatility-Aware DCA Planner", "#dcaPlannerPanel"],
    ["🌐", "Beta vs SOL", "#sectorBetaPanel"],
    ["📋", "One-Click Research Report", "#reportExportPanel"],
    ["🎯", "Multi-Timeframe Signal Confluence Matrix", "#smartAlertMatrixPanel"],
    ["⏳", "Supply Lock & Dilution Monitor", "#unlockVestingPanel"],
    ["🚨", "Large Sell Pressure Radar", "#whaleExitAlertPanel"],
    ["🏥", "Pool Depth & Slippage Health", "#poolHealthPanel"],
    ["🧬", "Impersonator & Clone Scanner", "#copycatDetectorPanel"],
    ["📉", "Price–Volume Divergence", "#momentumDivergencePanel"],
    ["🤖", "Bot & MEV Footprint Estimator", "#botActivityPanel"],
    ["🏆", "Peer Market-Cap Benchmark", "#marketCapPeerPanel"],
    ["⛽", "Net ROI After Slippage & Fees", "#gasProfitPanel"],
    ["✅", "Pre-Trade 8-Point Gate", "#quickChecklistPanel"],
    ["⚡", "Smart Money Entry Signal", "#smartEntrySignalPanel"],
    ["📈", "Multi-Timeframe Momentum", "#mtfMomentumPanel"],
    ["💧", "Liquidity & Rug Warning", "#liqWarningSignalPanel"],
    ["🚀", "Breakout & Volume Spike", "#breakoutSignalPanel"],
    ["🎯", "Take-Profit / Risk Zone", "#riskZoneSignalPanel"]
  ];
  var CMDS = [];
  function readCmds() {
    var cards = document.querySelectorAll("#tools .tool");
    for (var i = 0; i < cards.length; i += 1) {
      var cmd = cards[i].querySelector(".cmd");
      var what = cards[i].querySelector(".what");
      if (!cmd) continue;
      var text = String(cmd.textContent || "").replace(/\s+/g, " ").trim();
      var m = text.match(/\/([a-z]+)/);
      if (!m) continue;
      CMDS.push({ cmd: "/" + m[1], what: what ? String(what.textContent || "").trim() : "", at: "#tools" });
    }
  }

  var index = [], extraIndex = [], lastRanked = [];
  function buildIndex() {
    index = smartBuildCore(CMDS);
    extraIndex = smartBuildExtra();
  }

  /* ---------- markup ---------- */
  var ICONS = ["🔬", "💧", "📈", "🐋", "🛡️", "🧮", "🎯", "⚡", "🧯", "📤"];

  function fieldsHtml(tool) {
    if (!tool.f.length) return "";
    return '<div class="l19-fields">' + tool.f.map(function (f) {
      if (f.opt) {
        return '<label class="l19-f"><span>' + esc(t(f.k)) + "</span><select data-f=\"" + esc(f.k) + "\">" +
          f.opt.map(function (o) {
            return '<option value="' + esc(o) + '"' + (String(f.def) === o ? " selected" : "") + ">" + esc(t("l19.v." + o)) + "</option>";
          }).join("") + "</select></label>";
      }
      return '<label class="l19-f"><span>' + esc(t(f.k)) + "</span><input type=\"number\" step=\"any\" inputmode=\"decimal\" data-f=\"" +
        esc(f.k) + '" value="' + esc(f.def) + '"></label>';
    }).join("") + "</div>";
  }

  function cardHtml(tool, i) {
    return '<article class="l19-card" id="l19t-' + tool.id + '" data-tool="' + tool.id + '">' +
      '<header class="l19-ct"><span class="l19-idx">' + (i + 1 < 10 ? "0" : "") + (i + 1) + "</span>" +
      '<h3>' + esc(t(tool.name)) + "</h3>" +
      '<span class="l19-grade" data-grade>—</span></header>' +
      '<div class="l19-signal" data-signal aria-hidden="true"></div>' +
      fieldsHtml(tool) +
      '<div class="l19-metrics" data-metrics><div class="l19-empty">—</div></div>' +
      '<div class="l19-gauge" aria-hidden="true"><i data-gauge style="width:0%"></i></div>' +
      '<p class="l19-ins" data-ins>' + esc(t("l19.i.idle")) + "</p>" +
      "</article>";
  }

  function buildGrids() {
    for (var s = 0; s < 10; s += 1) {
      var grid = $("l19Grid" + (s + 1));
      var head = document.querySelector('[data-suite-title="' + s + '"]');
      var desc = document.querySelector('[data-suite-desc="' + s + '"]');
      if (head) head.textContent = L19.SUITES[s].icon + " " + t(L19.SUITES[s].name);
      if (desc) desc.textContent = t(L19.SUITES[s].desc);
      if (!grid) continue;
      var tools = L19.TOOLS.filter(function (x) { return x.s === s; });
      grid.innerHTML = tools.map(function (tool, i) { return cardHtml(tool, i); }).join("");
    }
  }

  function buildTabs() {
    var box = $("l19Tabs");
    if (!box) return;
    box.innerHTML = L19.SUITES.map(function (s, i) {
      return '<button type="button" class="l19-tab" role="tab" id="l19Tab' + (i + 1) + '" data-suite="' + i +
        '" aria-controls="live19Suite' + (i + 1) + '" aria-selected="' + (i === 0 ? "true" : "false") + '">' +
        '<span class="l19-ticon">' + s.icon + "</span><span>" + esc(t(s.name)) + "</span><em>10</em></button>";
    }).join("");
  }

  function showSuite(s) {
    for (var i = 0; i < 10; i += 1) {
      var p = $("live19Suite" + (i + 1)), b = $("l19Tab" + (i + 1));
      if (p) p.hidden = i !== s;
      if (b) b.setAttribute("aria-selected", i === s ? "true" : "false");
    }
  }

  /* ---------- paint one card ---------- */
  function argsOf(card) {
    var a = {};
    var els = card.querySelectorAll("[data-f]");
    for (var i = 0; i < els.length; i += 1) {
      var v = els[i].value;
      a[els[i].getAttribute("data-f")] = v === "" ? null : (els[i].tagName === "SELECT" ? v : Number(v));
    }
    return a;
  }

  function paintCard(tool) {
    var card = $("l19t-" + tool.id);
    if (!card) return null;
    var res = L19.run(tool.id, ctx, argsOf(card));
    var met = card.querySelector("[data-metrics]");
    var gd = card.querySelector("[data-grade]");
    var sig = card.querySelector("[data-signal]");
    var gauge = card.querySelector("[data-gauge]");
    var ins = card.querySelector("[data-ins]");
    if (!res || !res.ok) {
      met.innerHTML = '<div class="l19-empty">' + esc(t(res && res.err ? res.err : "l19.e.nodata")) + "</div>";
      gd.textContent = "—"; gd.className = "l19-grade";
      sig.className = "l19-signal";
      gauge.style.width = "0%";
      ins.textContent = t("l19.i.idle");
      card.setAttribute("data-state", "idle");
      return res;
    }
    var sc = scoreOf(res);
    met.innerHTML = res.rows.map(function (r) {
      return '<div class="l19-m"' + (r.st ? ' data-st="' + esc(r.st) + '"' : "") + "><span>" + esc(t(r.k)) + "</span><b>" + esc(valOf(r.v)) + "</b></div>";
    }).join("");
    var g = letter(sc);
    gd.textContent = g;
    gd.className = "l19-grade g-" + (g === "—" ? "x" : g);
    sig.className = "l19-signal is-" + (res.tone || "neutral");
    gauge.style.width = (sc === null ? 0 : Math.max(3, sc)) + "%";
    gauge.parentNode.className = "l19-gauge is-" + (res.tone || "neutral");
    var pick = res.rows[0];
    for (var ri = 0; ri < res.rows.length; ri += 1) {
      if (res.rows[ri].st === "fail") { pick = res.rows[ri]; break; }
      if (!pick.st && res.rows[ri].st === "warn") pick = res.rows[ri];
    }
    var first = pick ? t(pick.k) + " " + valOf(pick.v) : "";
    ins.textContent = t("l19.i." + FAMILY[tool.s] + "." + (res.tone || "neutral"), { v: first });
    card.setAttribute("data-state", res.tone || "neutral");
    if (res.text) {
      var bar = card.querySelector(".l19-copy");
      if (!bar) {
        bar = document.createElement("div");
        bar.className = "l19-copy";
        bar.innerHTML = '<button type="button" class="btn btn-ghost btn-sm" data-copy="' + tool.id + '">' + esc(t("l19.copy")) + "</button>";
        card.appendChild(bar);
      }
      bar.setAttribute("data-text", res.text);
    }
    return res;
  }

  function paintAll() {
    L19.TOOLS.forEach(paintCard);
    paintDashboard();
  }

  /* ---------- dashboard ---------- */
  function subScores(c) { return K.deskScore(c).subs; }
  function dashHtml(c) {
    var S = subScores(c);
    var keys = [["safety", "l19.l.safety"], ["liquidity", "l19.l.liq"], ["flow", "l19.l.flow"], ["value", "l19.l.value"], ["network", "l19.l.load"]];
    var vals = [], total = 0;
    keys.forEach(function (k) { var v = S[k[0]]; if (v !== null) { vals.push(v); total += v; } });
    var overall = vals.length ? Math.round(total / vals.length) : null;
    var g = letter(overall);
    var meters = keys.map(function (k) {
      var v = S[k[0]];
      return '<div class="l19-dm"><div class="l19-dmt"><span>' + esc(t(k[1])) + "</span><b>" + (v === null ? "—" : v) + "</b></div>" +
        '<div class="l19-gauge is-' + (v === null ? "neutral" : v >= 70 ? "safe" : v >= 50 ? "caution" : "danger") + '"><i style="width:' +
        (v === null ? 0 : Math.max(3, v)) + '%"></i></div></div>';
    }).join("");
    return '<div class="l19-dhead">' +
      '<div class="l19-dgrade g-' + (g === "—" ? "x" : g) + '"><b>' + g + '</b><span>' + esc(t("l19.dash.grade")) + "</span></div>" +
      '<div class="l19-dtoken"><h3>' + esc(c.symbol || "—") + "</h3>" +
      '<p>' + esc(K.price(c.price)) + " · " + esc(K.usd(c.mcap)) + " cap · " + esc(K.usd(c.liq)) + " liq · " + esc(K.pc(c.chg && c.chg.h24)) + " 24h</p>" +
      '<span class="l19-dscore">' + (overall === null ? "—" : overall + "/100") + "</span></div>" +
      '<div class="l19-dmeta">' + esc(t("l19.dash.read")) + "</div></div>" +
      '<div class="l19-dmeters">' + meters + "</div>";
  }
  function paintDashboard() {
    var box = $("l19Dash");
    if (!box) return;
    if (!ctx || !ctx.symbol) {
      box.innerHTML = '<div class="l19-dempty"><b>—</b><p>' + esc(t("l19.dash.empty")) + "</p></div>";
      return;
    }
    box.innerHTML = dashHtml(ctx);
  }

  /* ---------- search ---------- */
  var filter = "all";
  function passFilter(it) {
    if (filter === "cmd") return it.kind === "cmd";
    if (filter === "classic") return it.kind === "classic";
    if (filter === "new") return it.kind === "tool";
    return true;
  }
  function tagOf(it) {
    if (it.kind === "cmd") return t("l19.commands");
    if (it.kind === "classic") return t("l19.classic");
    if (it.kind === "dev") return t("l19.dev");
    if (it.kind === "easy") return t("l19.easy");
    if (it.kind === "quick") return t("l19.quick");
    if (it.kind === "tool") {
      var tr = L19.BY[it.id];
      return tr ? t(L19.SUITES[tr.s].name) : t("l19.new");
    }
    return "";
  }
  function renderExamples() {
    var box = $("l19Sugg");
    if (!box) return;
    box.innerHTML = '<span class="l19-rlabel">' + esc(t("l19.try")) + "</span>" + L19_SMART_EXAMPLES.map(function (q) {
      return '<button type="button" class="l19-sg" data-example="' + esc(q) + '">' + esc(q) + "</button>";
    }).join("");
  }
  function renderResults(q) {
    var box = $("l19Results"), panels = $("l19Panels");
    if (!box) return;
    var raw = String(q || "").trim();
    var query = raw.toLowerCase();
    var open = !!query || filter !== "all";
    box.hidden = !open;
    if (panels) panels.hidden = open;
    var sugg = $("l19Sugg");
    if (sugg) sugg.hidden = open;
    /* a different query (or an empty box) drops the stale AI answer */
    if (aiState && aiState.q !== raw) askHide();
    if (!open) { lastRanked = []; return; }
    var list;
    if (!query) {
      list = index.filter(passFilter).map(function (it) { return { item: it, score: 0, matched: [] }; });
    } else {
      var pool = index.concat(filter === "all" ? extraIndex : []).filter(passFilter);
      list = smartRank(raw, pool);
    }
    lastRanked = list;
    var askRow = query && !(aiState && aiState.q === raw)
      ? '<div class="l19-airow"><button type="button" class="l19-ai-go" data-ask="' + esc(raw) + '">✨ ' + esc(t("l19.ai.ask")) + "</button></div>"
      : "";
    if (!list.length) {
      box.innerHTML = askRow + '<p class="l19-nores">' + esc(t("l19.searchEmpty")) + "</p>";
      return;
    }
    var shown = list.slice(0, 60);
    box.innerHTML = askRow + '<div class="l19-rhead"><b>' + list.length + "</b> " + esc(t("l19.results")) + "</div>" +
      '<div class="l19-rlist">' + shown.map(function (r, idx) {
        var it = r.item || r;
        var top = query ? idx : -1;
        var cls = "l19-r" + (top === 0 ? " is-best" : top > 0 && top < 3 ? " is-top" : "");
        var why = "";
        if (top >= 0 && top < 3) {
          var terms = (r.matched || []).slice(0, 3).join(" · ");
          why = '<em class="l19-why"><span class="l19-badge">' + esc(t(top === 0 ? "l19.best" : "l19.top")) + "</span>" +
            (terms ? " " + esc(t("l19.matchWhy", { terms: terms })) : "") + "</em>";
        }
        return '<a class="' + cls + '" href="' + esc(it.at) + '"' +
          (it.kind === "tool" ? ' data-open="' + esc(it.id) + '"' : "") +
          (it.kind === "cmd" ? ' data-cmd="' + esc(it.name) + '"' : "") + ">" +
          '<span class="l19-ricon">' + it.icon + "</span>" +
          '<span class="l19-rmain"><b>' + esc(it.name) + "</b>" + why + "<em>" + esc(it.sub || "") + "</em></span>" +
          '<span class="l19-rtag">' + esc(tagOf(it)) + "</span></a>";
      }).join("") + "</div>" +
      (list.length > shown.length ? '<p class="l19-nores">+' + (list.length - shown.length) + " · " + esc(t("l19.refine")) + "</p>" : "");
  }

  function flashEl(el) {
    if (!el) return;
    if (el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "center" });
    if (el.classList) {
      el.classList.add("is-flash");
      setTimeout(function () { el.classList.remove("is-flash"); }, 1600);
    }
  }
  function jumpCmd(cmd) {
    var cards = document.querySelectorAll("#tools .tool");
    for (var i = 0; i < cards.length; i += 1) {
      var c = cards[i].querySelector ? cards[i].querySelector(".cmd") : null;
      if (c && String(c.textContent || "").replace(/\s+/g, " ").indexOf(cmd) !== -1) { flashEl(cards[i]); return; }
    }
    var sec = $("tools");
    if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function activateResult(r) {
    if (!r) return;
    var it = r.item || r;
    if (it.kind === "tool") { openTool(it.id); return; }
    var search = $("l19Search");
    if (search) search.value = "";
    filter = "all";
    syncFilters();
    renderResults("");
    if (it.kind === "cmd") { jumpCmd(it.name); return; }
    if (it.at && it.at.charAt(0) === "#") {
      var el = document.getElementById ? document.getElementById(it.at.slice(1)) : null;
      if (el) {
        flashEl(el);
        if (typeof history !== "undefined" && history.pushState) { try { history.pushState(null, "", it.at); } catch (e) {} }
      } else if (window.location) window.location.hash = it.at;
      return;
    }
    if (window.location) window.location.href = it.at;
  }

  function openTool(id) {
    var tool = L19.BY[id];
    if (!tool) return;
    var search = $("l19Search");
    if (search) search.value = "";
    filter = "all";
    syncFilters();
    renderResults("");
    showSuite(tool.s);
    var card = $("l19t-" + id);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("is-flash");
      setTimeout(function () { card.classList.remove("is-flash"); }, 1600);
    }
  }

  /* ---------- filters ---------- */
  var FILTERS = [["all", "l19.all"], ["cmd", "l19.commands"], ["classic", "l19.classic"], ["new", "l19.new"]];
  function buildFilters() {
    var box = $("l19Filters");
    if (!box) return;
    function count(k) {
      if (k === "all") return index.length;
      if (k === "cmd") return CMDS.length;
      if (k === "classic") return CLASSIC.length;
      return L19.TOOLS.length;
    }
    box.innerHTML = FILTERS.map(function (f) {
      return '<button type="button" class="l19-chip" data-filter="' + f[0] + '" aria-pressed="' + (f[0] === "all" ? "true" : "false") + '">' +
        esc(t(f[1])) + " <em>" + count(f[0]) + "</em></button>";
    }).join("");
  }
  function syncFilters() {
    var box = $("l19Filters");
    if (!box) return;
    var els = box.querySelectorAll("[data-filter]");
    for (var i = 0; i < els.length; i += 1) {
      els[i].setAttribute("aria-pressed", els[i].getAttribute("data-filter") === filter ? "true" : "false");
    }
  }

  /* ---------- context & feeds ---------- */
  var ctx = null, lastCa = "";
  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var SEARCH = "https://api.dexscreener.com/latest/dex/search?q=";
  var RUG = "https://api.rugcheck.xyz/v1/tokens/";
  var GT = "https://api.geckoterminal.com/api/v2";
  var SOL = "So11111111111111111111111111111111111111112";
  var PRESETS = [
    ["SOL", "So11111111111111111111111111111111111111112"],
    ["BONK", "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"],
    ["WIF", "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],
    ["AUTOCAT", "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump"],
    ["POPCAT", "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr"]
  ];
  var PEER = {
    BONK: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
    WIF: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm",
    POPCAT: "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr"
  };
  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

  function getJson(url, ms) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 12000);
    return fetch(url, { headers: { accept: "application/json" }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .finally(function () { clearTimeout(timer); });
  }
  async function rpc(method, params) {
    var urls = ["https://solana-rpc.publicnode.com", "https://api.mainnet-beta.solana.com"];
    var err = null;
    for (var i = 0; i < urls.length; i += 1) {
      try {
        var r = await fetch(urls[i], {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: method, params: params || [] })
        });
        if (!r.ok) throw new Error("http " + r.status);
        var d = await r.json();
        if (d && d.error) throw new Error(d.error.message);
        return d ? d.result : null;
      } catch (e) { err = e; }
    }
    throw err || new Error("rpc");
  }
  function bestPair(dex) {
    if (!dex || !Array.isArray(dex.pairs)) return null;
    var best = null, bl = -1;
    dex.pairs.forEach(function (p) {
      if (!p || p.chainId !== "solana") return;
      var l = p.liquidity ? n(p.liquidity.usd) : null;
      if (!best || (l || 0) > bl) { best = p; bl = l || 0; }
    });
    return best;
  }
  function poolPair(a, ca) {
    if (!a) return null;
    var pcx = a.price_change_percentage || {}, vol = a.volume_usd || {}, tx = a.transactions || {};
    var sym = String(a.name || "").split("/")[0].trim();
    function side(w) { return { b: n(w && w.buys), s: n(w && w.sells) }; }
    return {
      chainId: "solana", dexId: "geckoterminal", pairAddress: a.address,
      baseToken: { address: ca, symbol: sym, name: sym },
      priceUsd: a.base_token_price_usd,
      priceChange: { m5: n(pcx.m5), h1: n(pcx.h1), h6: n(pcx.h6), h24: n(pcx.h24) },
      volume: { m5: n(vol.m5), h1: n(vol.h1), h6: n(vol.h6), h24: n(vol.h24) },
      txns: { m5: side(tx.m5), h1: side(tx.h1), h6: side(tx.h6), h24: side(tx.h24) },
      liquidity: { usd: n(a.reserve_in_usd) },
      marketCap: n(a.market_cap_usd), fdv: n(a.fdv_usd),
      pairCreatedAt: a.pool_created_at ? Date.parse(a.pool_created_at) : null
    };
  }
  var gtCache = {};
  function gtCached(url, ttl) {
    var c = gtCache[url];
    if (c && Date.now() - c.at < (ttl || 60000)) return Promise.resolve(c.data);
    return getJson(url, 12000).then(function (d) {
      gtCache[url] = { at: Date.now(), data: d };
      return d;
    }, function (e) {
      return new Promise(function (r) { setTimeout(r, 1400); }).then(function () { return getJson(url, 12000); })
        .then(function (d) { gtCache[url] = { at: Date.now(), data: d }; return d; });
    });
  }
  async function gtPools(ca) {
    var url = GT + "/networks/solana/tokens/" + encodeURIComponent(ca) + "/pools?page=1";
    var feed = null;
    try { feed = await gtCached(url); } catch (e) { feed = null; }
    return feed && Array.isArray(feed.data) ? feed.data : [];
  }
  function poolAttrs(list) {
    var out = [];
    list.forEach(function (p) {
      var a = p && p.attributes;
      if (!a) return;
      out.push({ pairAddress: a.address, dex: a.dex_id, liq: n(a.reserve_in_usd), name: a.name, createdAt: a.pool_created_at ? Date.parse(a.pool_created_at) : null });
    });
    out.sort(function (x, y) { return (y.liq || 0) - (x.liq || 0); });
    return out;
  }
  async function gtTrades(addr) {
    if (!addr) return null;
    try {
      var feed = await gtCached(GT + "/networks/solana/pools/" + encodeURIComponent(addr) + "/trades", 45000);
      var list = feed && Array.isArray(feed.data) ? feed.data : [];
      return list.map(function (tr) {
        var a = tr && tr.attributes ? tr.attributes : {};
        return { kind: a.kind, usd: n(a.volume_in_usd), ts: a.block_timestamp ? Date.parse(a.block_timestamp) / 1000 : null,
          wallet: a.tx_from_address || a.from_address || null };
      });
    } catch (e) { return null; }
  }
  async function gtCandles(addr) {
    if (!addr) return null;
    try {
      var feed = await gtCached(GT + "/networks/solana/pools/" + encodeURIComponent(addr) + "/ohlcv/hour?aggregate=1&limit=72", 300000);
      var list = feed && feed.data && feed.data.attributes && Array.isArray(feed.data.attributes.ohlcv_list)
        ? feed.data.attributes.ohlcv_list : [];
      return list.map(function (r) { return { t: r[0] * 1000, o: n(r[1]), h: n(r[2]), l: n(r[3]), c: n(r[4]), v: n(r[5]) }; }).filter(function (x) { return x.c !== null; });
    } catch (e) { return null; }
  }
  function tradesOk(t) { return Array.isArray(t) ? t : []; }
  function candlesOk2(cs) { return Array.isArray(cs) ? cs : []; }
  function returnsOf(candles) {
    var out = [];
    for (var i = 1; i < candles.length; i += 1) {
      var a = candles[i - 1].c, b = candles[i].c;
      if (a > 0 && b > 0) out.push((b - a) / a);
    }
    return out;
  }
  function atrOf(candles) {
    if (!candles || candles.length < 8) return null;
    var trs = [];
    for (var i = 1; i < candles.length; i += 1) {
      var c = candles[i], p = candles[i - 1];
      if (c.h === null || c.l === null || p.c === null) continue;
      trs.push(Math.max(c.h - c.l, Math.abs(c.h - p.c), Math.abs(c.l - p.c)) / p.c * 100);
    }
    return trs.length >= 5 ? K.round(K.mean(trs.slice(-24)), 2) : null;
  }
  function betaOf(a, b) {
    var m = Math.min(a.length, b.length);
    if (m < 8) return { beta: null, corr: null };
    var x = a.slice(-m), y = b.slice(-m);
    var mx = K.mean(x), my = K.mean(y), sxy = 0, sxx = 0, syy = 0;
    for (var i = 0; i < m; i += 1) { var dx = x[i] - mx, dy = y[i] - my; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; }
    if (sxx <= 0 || syy <= 0) return { beta: null, corr: null };
    return { beta: sxy / sxx, corr: sxy / Math.sqrt(sxx * syy) };
  }
  function topOf(rug) {
    if (!rug) return null;
    var holders = Array.isArray(rug.topHolders) ? rug.topHolders : [];
    if (!holders.length) return null;
    var markets = {}, known = rug.knownAccounts || {};
    (rug.markets || []).forEach(function (m) { if (m && m.pubkey) markets[m.pubkey] = 1; });
    function isPool(h) {
      var addr = h && h.address, owner = (h && (h.owner || h.address)) || "";
      if (markets[owner] || markets[addr]) return true;
      var k = known[owner] || known[addr];
      return !!k && /amm|bonding|liquidity|pool|vault|market/i.test(String(k.type || "") + " " + String(k.name || ""));
    }
    var list = [], sum = 0;
    holders.forEach(function (h) {
      if (isPool(h)) return;
      var p = n(h && h.pct);
      if (p === null) return;
      list.push({ pct: p, owner: h.owner || h.address, insider: !!h.insider });
    });
    list.sort(function (a, b) { return b.pct - a.pct; });
    function top(k) { var s = 0, c = 0; for (var i = 0; i < list.length && c < k; i += 1) { s += list[i].pct; c += 1; } return c ? K.round(s, 2) : null; }
    return { list: list, top1: top(1), top5: top(5), top20: top(20) };
  }
  function extOf(rug) {
    var blob = "";
    try { blob = JSON.stringify(rug && rug.token_extensions ? rug.token_extensions : []).toLowerCase(); } catch (e) { blob = ""; }
    var out = [];
    if (blob.indexOf("permanentdelegate") !== -1) out.push("permanentDelegate");
    if (blob.indexOf("transferhook") !== -1) out.push("transferHook");
    if (blob.indexOf("nontransferable") !== -1) out.push("nonTransferable");
    if (blob.indexOf("defaultaccountstate") !== -1 || blob.indexOf("frozen") !== -1) out.push("defaultFrozen");
    if (rug && rug.token && rug.token.closeAuthority !== undefined) out.push("closeAuthority");
    return out;
  }

  async function buildCtx(ca) {
    var started = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    var jobs = await Promise.allSettled([
      getJson(DEX + encodeURIComponent(ca), 12000),
      getJson(RUG + encodeURIComponent(ca) + "/report", 12000),
      gtPools(ca),
      getJson(DEX + encodeURIComponent(SOL), 12000),
      getJson(DEX + "/" + encodeURIComponent(Object.keys(PEER).map(function (k) { return PEER[k]; }).join(",")), 12000),
      rpc("getRecentPrioritizationFees", [[]]),
      rpc("getRecentPerformanceSamples", [12]),
      getJson("https://bundles.jito.wtf/api/v1/bundles/tip_floor", 9000).catch(function () { return null; })
    ]);
    var dex = jobs[0].status === "fulfilled" ? jobs[0].value : null;
    var rug = jobs[1].status === "fulfilled" ? jobs[1].value : null;
    var pools = jobs[2].status === "fulfilled" ? jobs[2].value : [];
    var solDex = jobs[3].status === "fulfilled" ? jobs[3].value : null;
    var peerDex = jobs[4].status === "fulfilled" ? jobs[4].value : null;
    var fees = jobs[5].status === "fulfilled" && Array.isArray(jobs[5].value) ? jobs[5].value : [];
    var samples = jobs[6].status === "fulfilled" && Array.isArray(jobs[6].value) ? jobs[6].value : [];
    var jito = jobs[7] && jobs[7].status === "fulfilled" ? jobs[7].value : null;
    var jitoTip = null;
    if (Array.isArray(jito) && jito[0]) {
      jitoTip = n(jito[0].landed_tips_50th_percentile);
      if (jitoTip === null) jitoTip = n(jito[0].landed_tips_75th_percentile);
    }

    var pair = bestPair(dex);
    var pa = poolAttrs(pools);
    var src = "dexscreener";
    if (!pair && pools.length) {
      var raw = pools.map(function (p) { return p && p.attributes; }).filter(Boolean)
        .sort(function (a, b) { return (n(b.reserve_in_usd) || 0) - (n(a.reserve_in_usd) || 0); })[0];
      pair = poolPair(raw, ca); src = "geckoterminal";
    }
    if (!pair) return null;

    var candles = await gtCandles(pair.pairAddress);
    var solPair = bestPair(solDex);
    var solCandles = null;
    if (solPair) {
      var nowMs = Date.now();
      if (window.__l19sol && nowMs - window.__l19sol.at < 600000) solCandles = window.__l19sol.data;
      else {
        solCandles = await gtCandles(solPair.pairAddress);
        if (Array.isArray(solCandles)) window.__l19sol = { at: nowMs, data: solCandles };
      }
    }
    var trades = await gtTrades(pair.pairAddress);

    var sym = pair.baseToken ? String(pair.baseToken.symbol || "") : "";
    var created = n(pair.pairCreatedAt);
    var dec = rug && rug.token ? n(rug.token.decimals) : null;
    var supply = rug && rug.token ? n(rug.token.supply) : null;
    var top = topOf(rug);
    var burned = null;
    if (top) {
      var burn = top.list.filter(function (x) { return /1nc1nerator|burn|dead/i.test(String(x.owner || "")); })[0];
      if (burn) burned = burn.pct;
    }
    var peers = {};
    if (peerDex && Array.isArray(peerDex.pairs)) {
      peerDex.pairs.forEach(function (p) {
        if (!p || !p.baseToken) return;
        var s = String(p.baseToken.symbol || "").toUpperCase();
        if (!PEER[s]) return;
        var mc = n(p.marketCap) !== null ? n(p.marketCap) : n(p.fdv);
        if (mc === null) return;
        if (!peers[s] || mc > peers[s]) {
          peers[s] = mc;
          peers[s + "_liq"] = p.liquidity ? n(p.liquidity.usd) : null;
          peers[s + "_vol"] = p.volume ? n(p.volume.h24) : null;
        }
      });
    }
    var tps = null, slotMs = null, txPerSlot = null;
    if (samples.length) {
      var tx = 0, secs = 0, slots = 0;
      samples.forEach(function (s) {
        var a = n(s.numTransactions), b = n(s.numSlots), c = n(s.samplePeriodSecs);
        if (a === null || b === null || c === null || b <= 0 || c <= 0) return;
        tx += a; slots += b; secs += c;
      });
      if (secs > 0) tps = K.round(tx / secs, 0);
      if (slots > 0) { slotMs = K.round(secs * 1000 / slots, 0); txPerSlot = K.round(tx / slots, 1); }
    }
    var feeVals = fees.map(function (f) { return n(f && f.prioritizationFee); }).filter(function (v) { return v !== null; }).sort(function (a, b) { return a - b; });
    function q(p) { if (!feeVals.length) return null; var i = (feeVals.length - 1) * p; return feeVals[Math.floor(i)]; }
    var rpcMs = Math.round(((typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now()) - started);
    var tapeOk = Array.isArray(trades);
    var candlesOk = Array.isArray(candles);
    trades = tradesOk(trades);
    candles = candlesOk2(candles);
    solCandles = candlesOk2(solCandles);
    var ret = returnsOf(candles), solRet = returnsOf(solCandles);
    var bc = betaOf(ret, solRet);

    var lids = pa.map(function (p) { return p.liq || 0; });
    var poolSum = lids.length ? lids.reduce(function (a, b) { return a + b; }, 0) : null;
    var pairLiq = pair.liquidity ? n(pair.liquidity.usd) : null;
    var liqAll = Math.max(pairLiq || 0, poolSum || 0) || null;
    var lp = null;
    ((rug && rug.markets) || []).forEach(function (m) { var v = m && m.lp ? n(m.lp.lpLockedPct) : null; if (v !== null && (lp === null || v > lp)) lp = v; });
    var baseUsd = null, quoteUsd = null;
    ((rug && rug.markets) || []).forEach(function (m) {
      if (!m || !m.lp) return;
      if (baseUsd === null) baseUsd = n(m.lp.baseUSD);
      if (quoteUsd === null) quoteUsd = n(m.lp.quoteUSD);
    });

    return {
      ca: ca, symbol: sym, src: src, price: n(pair.priceUsd),
      mcap: n(pair.marketCap) !== null ? n(pair.marketCap) : n(pair.fdv),
      fdv: n(pair.fdv), liq: liqAll, pairLiq: pairLiq,
      vol: { m5: n(pair.volume && pair.volume.m5), h1: n(pair.volume && pair.volume.h1), h6: n(pair.volume && pair.volume.h6), h24: n(pair.volume && pair.volume.h24) },
      chg: { m5: n(pair.priceChange && pair.priceChange.m5), h1: n(pair.priceChange && pair.priceChange.h1), h6: n(pair.priceChange && pair.priceChange.h6), h24: n(pair.priceChange && pair.priceChange.h24) },
      tx: {
        m5: rx(pair, "m5"), h1: rx(pair, "h1"), h6: rx(pair, "h6"), h24: rx(pair, "h24")
      },
      createdAt: created, ageH: created ? (Date.now() - created) / 3600000 : null,
      supply: supply, uiSupply: supply !== null && dec !== null ? supply / Math.pow(10, dec) : null, decimals: dec,
      mintAuth: rug && rug.token ? !!rug.token.mintAuthority : null,
      freezeAuth: rug && rug.token ? !!rug.token.freezeAuthority : null,
      updateAuth: rug && rug.tokenMeta ? !!rug.tokenMeta.updateAuthority : null,
      metaMutable: rug && rug.tokenMeta && rug.tokenMeta.mutable !== undefined ? !!rug.tokenMeta.mutable : null,
      rugged: rug ? (rug.rugged === true ? true : rug.rugged === false ? false : null) : null,
      riskScore: rug ? n(rug.score) : null,
      top: top ? top.list : null, top1: top ? top.top1 : null, top5: top ? top.top5 : null, top20: top ? top.top20 : null,
      holders: rug ? n(rug.totalHolders) : null,
      t22: rug ? (/^Tokenz/.test(String(rug.tokenProgram || "")) || /2022/i.test(String(rug.tokenType || ""))) : null,
      tfeeBps: rug && rug.transferFee && n(rug.transferFee.pct) !== null ? n(rug.transferFee.pct) * 100 : (rug ? 0 : null),
      ext: rug ? extOf(rug) : null,
      closeAuth: rug && rug.token && rug.token.closeAuthority !== undefined ? !!rug.token.closeAuthority : null,
      t22Risk: rug ? (function () {
        var r = 0, x = extOf(rug);
        if (x.indexOf("permanentDelegate") !== -1) r += 40;
        if (x.indexOf("transferHook") !== -1) r += 20;
        if (x.indexOf("nonTransferable") !== -1) r += 30;
        if (x.indexOf("defaultFrozen") !== -1) r += 10;
        if (n(rug.transferFee && rug.transferFee.pct) > 0) r += 20;
        return Math.min(100, r);
      })() : null,
      lpLockedPct: lp, burnedPct: burned,
      pools: pa, poolSum: poolSum,
      baseUsd: baseUsd, quoteUsd: quoteUsd,
      trades: trades, tapeOk: tapeOk, candlesOk: candlesOk, candles: candles, returns: ret,
      atrPct: atrOf(candles), beta: bc.beta, corr: bc.corr,
      pump: /pump$/i.test(ca) || /pump/i.test(sym),
      peers: peers,
      solPrice: solPair ? n(solPair.priceUsd) : null,
      net: {
        tps: tps, slotMs: slotMs, txPerSlot: txPerSlot,
        p50: q(0.5), p75: q(0.75), p90: q(0.9),
        rpcMs: rpcMs, jitoTip: jitoTip
      }
    };
  }
  function rx(pair, w) {
    var x = pair && pair.txns ? pair.txns[w] : null;
    if (!x) return null;
    var b = n(x.buys !== undefined ? x.buys : x.b), s = n(x.sells !== undefined ? x.sells : x.s);
    if (b === null || s === null) return null;
    return { b: b, s: s };
  }

  /* ---------- presets, recent, stars ---------- */
  function renderPresets() {
    var box = $("l19Presets");
    if (!box) return;
    var stars = store("autocat_l19_stars") || [];
    var recent = store("autocat_l19_recent") || [];
    var html = PRESETS.map(function (p) {
      return '<button type="button" class="l19-chip l19-preset" data-ca="' + esc(p[1]) + '" data-sym="' + esc(p[0]) + '">' + esc(p[0]) + "</button>";
    }).join("");
    html += stars.map(function (s) {
      return '<button type="button" class="l19-chip is-star" data-ca="' + esc(s.ca) + '" data-sym="' + esc(s.sym) + '">★ ' + esc(s.sym) + "</button>";
    }).join("");
    box.innerHTML = html;
    var rb = $("l19Recent");
    if (rb) {
      rb.innerHTML = recent.length ? '<span class="l19-rlabel">' + esc(t("l19.recent")) + "</span>" + recent.slice(0, 6).map(function (r) {
        return '<button type="button" class="l19-chip is-recent" data-ca="' + esc(r.ca) + '" data-sym="' + esc(r.sym) + '">' + esc(r.sym || "CA") + "</button>";
      }).join("") : "";
    }
  }
  function rememberToken(c) {
    var recent = store("autocat_l19_recent") || [];
    recent = recent.filter(function (r) { return r.ca !== c.ca; });
    recent.unshift({ ca: c.ca, sym: c.symbol, at: Date.now() });
    store("autocat_l19_recent", recent.slice(0, 8));
    var star = $("l19Star");
    if (star) star.setAttribute("data-ca", c.ca);
    renderPresets();
    syncStar();
  }
  function syncStar() {
    var star = $("l19Star");
    if (!star) return;
    var ca = star.getAttribute("data-ca");
    var stars = store("autocat_l19_stars") || [];
    var on = stars.some(function (s) { return s.ca === ca; });
    star.setAttribute("aria-pressed", on ? "true" : "false");
    star.textContent = on ? "★" : "☆";
    star.title = t(on ? "l19.unstar" : "l19.star");
  }
  function toggleStar() {
    var star = $("l19Star");
    if (!star) return;
    var ca = star.getAttribute("data-ca");
    if (!ca) return;
    var stars = store("autocat_l19_stars") || [];
    var has = stars.some(function (s) { return s.ca === ca; });
    if (has) stars = stars.filter(function (s) { return s.ca !== ca; });
    else if (ctx) stars.unshift({ ca: ca, sym: ctx.symbol });
    store("autocat_l19_stars", stars.slice(0, 12));
    renderPresets();
    syncStar();
  }

  /* ---------- load ---------- */
  var busy = false;
  function setMsg(key, err, vars) {
    var el = $("l19Msg");
    if (!el) return;
    el.textContent = t(key, vars);
    el.className = "scan-msg" + (err ? " err" : "");
  }
  async function load(ca) {
    ca = String(ca || "").trim();
    if (!B58.test(ca)) { setMsg("x.badCa", true); return; }
    if (busy) return;
    busy = true;
    setMsg("x.loading");
    var box = $("l19Dash");
    if (box) box.classList.add("is-loading");
    try {
      var c = await buildCtx(ca);
      if (!c) { setMsg("l19.e.notoken", true); busy = false; if (box) box.classList.remove("is-loading"); return; }
      ctx = c; lastCa = ca;
      paintAll();
      rememberToken(c);
      try { if (window.AutoCatLive20 && window.AutoCatLive20.onCtx) window.AutoCatLive20.onCtx(c); } catch (e) { /* Live 20 never breaks a scan */ }
      var input = $("l19Ca");
      if (input) input.value = ca;
      setMsg("l19.loaded", false, { sym: c.symbol || "—", src: c.src });
    } catch (e) {
      window.AutoCatLive19LastError = e && (e.stack || e.message);
      setMsg("l19.e.feed", true);
    }
    busy = false;
    if (box) box.classList.remove("is-loading");
  }

  /* ---------- wiring ---------- */
  function onClick(e) {
    var target = e.target && e.target.closest ? e.target : null;
    if (!target) return;
    var askGo = target.closest("[data-ask]");
    if (askGo) {
      e.preventDefault();
      askAi(askGo.getAttribute("data-ask"));
      return;
    }
    var askBtn = target.closest("#l19Ask");
    if (askBtn) {
      e.preventDefault();
      var aq = $("l19Search");
      var aqv = aq ? String(aq.value || "").trim() : "";
      if (aqv) askAi(aqv);
      else if (aq && aq.focus) aq.focus();
      return;
    }
    var ex = target.closest("[data-example]");
    if (ex) {
      e.preventDefault();
      var sq = $("l19Search");
      if (sq) { sq.value = ex.getAttribute("data-example"); renderResults(sq.value); if (sq.focus) sq.focus(); }
      return;
    }
    var chip = target.closest("[data-ca]");
    if (chip && chip.classList.contains("l19-chip")) {
      e.preventDefault();
      var ca = chip.getAttribute("data-ca");
      var inp = $("l19Ca");
      if (inp) inp.value = ca;
      load(ca);
      return;
    }
    var jump = target.closest("[data-l19-open-suite]");
    if (jump) {
      e.preventDefault();
      showSuite(Number(jump.getAttribute("data-l19-open-suite")));
      var desk = $("live19Kit");
      if (desk) desk.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    var tab = target.closest("[data-suite]");
    if (tab) {
      var s = Number(tab.getAttribute("data-suite"));
      showSuite(s);
      var search = $("l19Search");
      if (search) search.value = "";
      filter = "all"; syncFilters(); renderResults("");
      return;
    }
    var f = target.closest("[data-filter]");
    if (f) {
      filter = f.getAttribute("data-filter");
      syncFilters();
      renderResults($("l19Search") ? $("l19Search").value : "");
      return;
    }
    var open = target.closest("[data-open]");
    if (open) {
      e.preventDefault();
      openTool(open.getAttribute("data-open"));
      return;
    }
    var cp = target.closest("[data-copy]");
    if (cp) {
      var card = cp.closest(".l19-card");
      var bar = card ? card.querySelector(".l19-copy") : null;
      var text = bar ? bar.getAttribute("data-text") : "";
      if (text && navigator.clipboard) navigator.clipboard.writeText(text);
      cp.textContent = t("l19.copied");
      setTimeout(function () { cp.textContent = t("l19.copy"); }, 1500);
      return;
    }
  }

  function boot() {
    readCmds();
    buildIndex();
    buildTabs();
    buildGrids();
    buildFilters();
    buildIndexCount();
    renderPresets();
    showSuite(0);
    renderResults("");
    paintDashboard();
    renderAllBtn();
    var form = $("l19Form");
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); load($("l19Ca") ? $("l19Ca").value : ""); });
    var search = $("l19Search");
    if (search) {
      search.addEventListener("input", function () { renderResults(search.value); });
      search.addEventListener("keydown", function (e) {
        var key = e.key || "";
        var code = e.keyCode || e.which || 0;
        if (key === "Enter" || code === 13) {
          var aq = String(search.value || "").trim();
          if (aq && askIsQuestion(aq)) { e.preventDefault(); askAi(aq); }
          else if (lastRanked && lastRanked.length) { e.preventDefault(); activateResult(lastRanked[0]); }
          else if (aq) { e.preventDefault(); askAi(aq); }
        } else if (key === "Escape" || code === 27) {
          if (search.value) { search.value = ""; filter = "all"; syncFilters(); renderResults(""); }
        }
      });
    }
    renderExamples();
    var clear = $("l19Clear");
    if (clear) clear.addEventListener("click", function () { if (search) search.value = ""; filter = "all"; syncFilters(); renderResults(""); });
    document.addEventListener("click", onClick);
    var star = $("l19Star");
    if (star) star.addEventListener("click", toggleStar);
    document.addEventListener("input", function (e) {
      var el = e.target;
      if (!el || !el.getAttribute || !el.getAttribute("data-f")) return;
      var card = el.closest(".l19-card");
      if (!card) return;
      paintCard(L19.BY[card.getAttribute("data-tool")]);
    });
    document.addEventListener("change", function (e) {
      var el = e.target;
      if (!el || !el.getAttribute || !el.getAttribute("data-f")) return;
      var card = el.closest(".l19-card");
      if (card) paintCard(L19.BY[card.getAttribute("data-tool")]);
    });
    if (window.AutoCatI18n && window.AutoCatI18n.onChange) {
      window.AutoCatI18n.onChange(function () {
        buildTabs(); buildFilters(); buildGrids(); renderPresets();
        buildIndex(); renderExamples(); renderResults($("l19Search") ? $("l19Search").value : "");
        paintAll();
      });
    }
    var tab = $("l19AllBtn");
    if (tab) tab.addEventListener("click", function () {
      filter = "new"; syncFilters(); renderResults("");
      var box = $("l19Results");
      if (box) box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  function buildIndexCount() {
    var els = document.querySelectorAll("[data-l19-count]");
    for (var i = 0; i < els.length; i += 1) els[i].textContent = String(index.length);
  }
  function renderAllBtn() {
    var b = $("l19AllBtn");
    if (b) b.textContent = t("l19.browse") + " " + index.length;
  }

  window.AutoCatLive19State = function () { return ctx; };
  if (window.AutoCatLive19) {
    window.AutoCatLive19.onScan = function (ca) {
      if (!ca) return;
      var i = $("l19Ca");
      if (i) i.value = ca;
      load(ca);
    };
  }
  window.AutoCatLive19Fetch = function (u) { return getJson(u, 10000); };
  window.AutoCatL19Ask = {
    ask: askAi,
    isQuestion: askIsQuestion,
    linksFor: askLinksFor,
    pageMatches: askPageMatches,
    state: function () { return aiState; },
    endpoints: [L19_ASK_PATH, L19_ASK_FALLBACK_PATH],
    timeoutMs: L19_ASK_TIMEOUT_MS
  };
  window.AutoCatL19Search = {
    tokenize: smartTokenize,
    distance: smartDamerau,
    rank: smartRank,
    core: function (cmds) { return smartBuildCore(cmds || CMDS); },
    extra: smartBuildExtra,
    build: function (cmds) { return smartBuildCore(cmds || CMDS).concat(smartBuildExtra()); },
    examples: L19_SMART_EXAMPLES
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
/* <<< live19-dom */

