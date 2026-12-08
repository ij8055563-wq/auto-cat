/* =====================================================================
   AutoCat — the LIVE18 desks.

   This file used to sit inline in index.html (about 79 KB of it). On
   2026-12-08 it moved out so a phone paints the first screen without
   parsing it: index.html loads it only when its section comes near the
   viewport (see the LAZY DESKS loader at the end of the page). The code
   below is unchanged.
   ===================================================================== */
/* =====================================================================
   LIVE 18 — ten more paid-grade desks, still free and still read-only

   Every core below is a pure function: it takes the shape the free feed
   really returns and hands back numbers, bands and translation keys. A feed
   that stays silent leaves the value null and names the reason — never a
   made-up zero, and never a "safe" verdict on a failed read.
   ===================================================================== */

/* >>> live18-matrix-core */
window.AutoCatMatrix = (function () {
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

  var HOURS = { m5: 5 / 60, h1: 1, h6: 6, h24: 24 };

  /* x = { windows: [{ key, change, vol, buys, sells, hours }], vol24 }
     Each window is scored on three things the tape really carries: the price
     move, the share of trades that bought, and how much faster dollars are
     arriving than the 24-hour average. The four scores then say whether the
     timeframes agree; agreement, not any single window, is the signal. */
  function assess(x) {
    x = x || {};
    var base = num(x.vol24);
    var baseRate = base !== null && base > 0 ? base / 24 : null;
    var rows = [], bull = 0, bear = 0, flat = 0;

    (Array.isArray(x.windows) ? x.windows : []).forEach(function (w) {
      if (!w) return;
      var chg = num(w.change);
      if (chg === null) return;
      var hours = num(w.hours);
      if (hours === null || hours <= 0) {
        hours = HOURS[String(w.key)] !== undefined ? HOURS[String(w.key)] : null;
      }
      var vol = num(w.vol), buys = num(w.buys), sells = num(w.sells);
      var flow = (buys !== null && sells !== null && buys + sells > 0)
        ? buys / (buys + sells) * 100 : null;
      var surge = (vol !== null && hours !== null && hours > 0 && baseRate !== null && baseRate > 0)
        ? (vol / hours) / baseRate : null;
      var score = clamp(50 + clamp(chg, -12, 12) * 2.5 +
        (flow === null ? 0 : (flow - 50) * 0.9) +
        (surge === null ? 0 : clamp((surge - 1) * 6, -10, 10)), 0, 100);
      var cell = score >= 58 ? "bull" : score <= 42 ? "bear" : "flat";
      if (cell === "bull") bull += 1; else if (cell === "bear") bear += 1; else flat += 1;
      rows.push({
        key: String(w.key || ""),
        change: round(chg, 2),
        flow: flow === null ? null : round(flow, 1),
        surge: surge === null ? null : round(surge, 2),
        score: Math.round(score),
        cell: cell
      });
    });

    if (rows.length < 2) return { ok: false, error: "mx.need" };

    var total = rows.length;
    var leadN = Math.max(bull, bear);
    var side = bull >= bear ? "bull" : "bear";
    var confluence = Math.round(leadN / total * 100);
    var avg = 0;
    rows.forEach(function (r) { avg += r.score; });
    avg = avg / total;
    var timing = Math.round(clamp(Math.abs(avg - 50) * 1.2 + confluence * 0.5, 0, 100));
    var band = (leadN >= 3 && confluence >= 75) ? (side === "bull" ? "up" : "down")
      : (confluence >= 60 ? (side === "bull" ? "lean-up" : "lean-down") : "mixed");

    var strongest = rows.slice().sort(function (a, b) {
      return Math.abs(b.score - 50) - Math.abs(a.score - 50);
    })[0];

    var notes = [];
    if (rows.length < 4) notes.push({ key: "mx.nThin", vars: { n: rows.length } });
    if (band === "mixed") notes.push({ key: "mx.nMixed", vars: { b: bull, r: bear } });
    else notes.push({ key: "mx.nSide", vars: { n: leadN, p: confluence } });
    notes.push({ key: "mx.nStrong", vars: { k: strongest.key, s: strongest.score } });
    if (baseRate === null) notes.push({ key: "mx.nNoBase" });

    return {
      ok: true,
      read: total,
      bull: bull,
      bear: bear,
      flat: flat,
      confluence: confluence,
      score: timing,
      band: band,
      rows: rows,
      notes: notes
    };
  }

  return { assess: assess, num: num };
})();
/* <<< live18-matrix-core */

/* >>> live18-vesting-core */
window.AutoCatVesting = (function () {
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
  function usdShort(n) {
    var v = num(n);
    if (v === null) return "—";
    var a = Math.abs(v), sign = v < 0 ? "−" : "";
    if (a >= 1e9) return sign + "$" + (a / 1e9).toFixed(2) + "B";
    if (a >= 1e6) return sign + "$" + (a / 1e6).toFixed(2) + "M";
    if (a >= 1e3) return sign + "$" + (a / 1e3).toFixed(1) + "K";
    return sign + "$" + a.toFixed(0);
  }

  /* x = { mcap, fdv, price, supply, mintAuthority, freezeAuthority,
           topHolders: [{ pct }], lockers: [{ unlockDate, usd }], now }
     FDV prices the whole supply and market cap only the circulating one, so
     mcap ÷ fdv is the share already in the market and the rest is the
     overhang. Locked tokens, an open mint and a lock expiring this week are
     what turn an overhang into a dilutable one. */
  function assess(x) {
    x = x || {};
    var mcap = num(x.mcap), fdv = num(x.fdv), price = num(x.price);
    if (mcap === null || fdv === null || fdv <= 0 || mcap < 0) return { ok: false, error: "ve.need" };

    var circ = clamp(mcap / fdv * 100, 0, 100);
    var lockedPct = 100 - circ;
    var lockedUsd = Math.max(0, fdv - mcap);
    var lockedTokens = (price !== null && price > 0) ? lockedUsd / price : null;

    var mintOpen = x.mintAuthority === true;
    var freezeOpen = x.freezeAuthority === true;

    var top10 = null;
    (Array.isArray(x.topHolders) ? x.topHolders : []).forEach(function (h) {
      var p = num(h && h.pct);
      if (p !== null && p > 0) top10 = (top10 === null ? 0 : top10) + p;
    });
    if (top10 !== null) top10 = round(Math.min(top10, 100), 2);

    var now = num(x.now) !== null ? num(x.now) : Date.now();
    var next = null;
    (Array.isArray(x.lockers) ? x.lockers : []).forEach(function (l) {
      if (!l) return;
      var at = num(l.unlockDate);
      if (at === null) return;
      var ms = at < 1e12 ? at * 1000 : at;
      if (ms <= now) return;
      var usd = num(l.usd);
      if (!next || ms < next.at) next = { at: ms, usd: usd };
    });
    var days = next ? Math.max(0, Math.round((next.at - now) / 86400000)) : null;

    var risk = 0;
    if (lockedPct >= 70) risk += 40;
    else if (lockedPct >= 50) risk += 30;
    else if (lockedPct >= 30) risk += 20;
    else if (lockedPct >= 10) risk += 10;
    if (mintOpen) risk += 25;
    if (freezeOpen) risk += 10;
    if (days !== null) risk += days <= 7 ? 15 : days <= 30 ? 8 : 0;
    if (top10 !== null) risk += top10 >= 40 ? 10 : top10 >= 25 ? 5 : 0;
    risk = clamp(Math.round(risk), 0, 100);

    var band = risk >= 70 ? "extreme" : risk >= 50 ? "high" : risk >= 25 ? "medium" : "low";

    var notes = [];
    if (mintOpen) notes.push({ key: "ve.nMint" });
    if (lockedPct >= 60) notes.push({ key: "ve.nOverhang", vars: { p: round(lockedPct, 1) } });
    else if (lockedPct < 5) notes.push({ key: "ve.nFloat", vars: { p: round(circ, 1) } });
    if (days !== null) notes.push({ key: "ve.nUnlock", vars: { d: days, u: next.usd === null ? "—" : usdShort(next.usd) } });
    else notes.push({ key: "ve.nNoLock" });
    if (top10 !== null) notes.push({ key: "ve.nTop", vars: { p: top10 } });

    return {
      ok: true,
      mcap: round(mcap, 0),
      fdv: round(fdv, 0),
      circ: round(circ, 2),
      lockedPct: round(lockedPct, 2),
      lockedUsd: round(lockedUsd, 0),
      lockedTokens: lockedTokens === null ? null : round(lockedTokens, 0),
      supply: num(x.supply),
      mintOpen: mintOpen,
      freezeOpen: freezeOpen,
      top10: top10,
      nextUnlock: next ? { days: days, usd: next.usd } : null,
      risk: risk,
      band: band,
      notes: notes
    };
  }

  return { assess: assess, num: num };
})();
/* <<< live18-vesting-core */

/* >>> live18-whalesell-core */
window.AutoCatWhaleSell = (function () {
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

  /* x = { trades: [{ kind, usd, ts }], liq }
     A "large" sell is one that moves at least 0.5% of the pool (and never
     under $250 to count dust on a tiny pool). What matters is not one sell
     but the dollars behind them against the pool, and whether they arrive
     back to back — a run of sells is a distribution, not a trade. */
  function radar(x) {
    x = x || {};
    var liq = num(x.liq);
    var list = [];
    (Array.isArray(x.trades) ? x.trades : []).forEach(function (tr, i) {
      if (!tr) return;
      var kind = String(tr.kind || "").toLowerCase();
      if (kind !== "buy" && kind !== "sell") return;
      var usd = num(tr.usd);
      if (usd === null || usd < 0) return;
      var ts = num(tr.ts);
      list.push({ kind: kind, usd: usd, ts: ts === null ? i : ts });
    });
    if (list.length < 3) return { ok: false, error: "ws.need", n: list.length };
    list.sort(function (a, b) { return a.ts - b.ts; });

    var threshold = (liq !== null && liq > 0) ? Math.max(250, liq * 0.005) : 1000;
    var buyUsd = 0, sellUsd = 0, bigUsd = 0, bigN = 0, largest = 0,
      run = 0, maxRun = 0, buys = 0, sells = 0;

    list.forEach(function (t) {
      if (t.kind === "buy") { buyUsd += t.usd; buys += 1; run = 0; return; }
      sells += 1;
      sellUsd += t.usd;
      if (t.usd > largest) largest = t.usd;
      if (t.usd >= threshold) { bigUsd += t.usd; bigN += 1; }
      run += 1;
      if (run > maxRun) maxRun = run;
    });

    var total = buyUsd + sellUsd;
    if (!(total > 0)) return { ok: false, error: "ws.zero" };

    var sellShare = sellUsd / total * 100;
    var poolPct = (liq !== null && liq > 0) ? bigUsd / liq * 100 : null;
    var bigShare = sellUsd > 0 ? bigUsd / sellUsd * 100 : null;

    var score = clamp((sellShare - 50) * 1.1 +
      (poolPct === null ? 0 : poolPct * 3) +
      Math.max(0, maxRun - 2) * 5 +
      (bigShare === null ? 0 : bigShare * 0.25), 0, 100);
    score = Math.round(score);
    var band = score >= 70 ? "exit" : score >= 45 ? "pressure" : score >= 20 ? "watch" : "calm";

    var notes = [];
    if (list.length < 15) notes.push({ key: "ws.nThin", vars: { n: list.length } });
    if (poolPct === null) notes.push({ key: "ws.nNoLiq" });
    if (bigN) notes.push({ key: "ws.nBig", vars: { n: bigN, e: round(bigUsd, 0) } });
    else notes.push({ key: "ws.nNoBig", vars: { e: round(threshold, 0) } });
    if (maxRun >= 4) notes.push({ key: "ws.nRun", vars: { n: maxRun } });
    if (sellShare >= 60) notes.push({ key: "ws.nSell", vars: { p: round(sellShare, 1) } });

    return {
      ok: true,
      n: list.length,
      buys: buys,
      sells: sells,
      buyUsd: round(buyUsd, 0),
      sellUsd: round(sellUsd, 0),
      sellShare: round(sellShare, 1),
      threshold: round(threshold, 0),
      bigN: bigN,
      bigUsd: round(bigUsd, 0),
      bigShare: bigShare === null ? null : round(bigShare, 1),
      poolPct: poolPct === null ? null : round(poolPct, 2),
      largest: round(largest, 0),
      maxRun: maxRun,
      score: score,
      band: band,
      notes: notes
    };
  }

  return { radar: radar, num: num };
})();
/* <<< live18-whalesell-core */

/* >>> live18-pool-core */
window.AutoCatPoolHealth = (function () {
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

  var GRADES = ["A", "B", "C", "D", "E", "F"];
  var AMOUNTS = [100, 500, 1000, 5000];

  /* Constant product: a buy of $a against a pool holding $R on the quote side
     moves the price by (1 + a/R)² − 1. Liquidity quoted in dollars is both
     sides, so R = liq / 2. The fee is added on top of the raw impact. */
  function impactOf(amount, reserve) {
    if (!(reserve > 0) || !(amount > 0)) return null;
    var r = amount / reserve;
    return ((1 + r) * (1 + r) - 1) * 100;
  }

  function assess(x) {
    x = x || {};
    var liq = num(x.liq);
    if (liq === null || liq <= 0) return { ok: false, error: "ph.need" };
    var feeBps = num(x.feeBps);
    if (feeBps === null || feeBps < 0) feeBps = 25;
    var reserve = liq / 2;

    var rows = AMOUNTS.map(function (a) {
      var im = impactOf(a, reserve);
      return {
        amount: a,
        impact: round(im, 3),
        total: round(im + feeBps / 100, 3)
      };
    });

    var i1000 = rows[2].impact;
    var gi = i1000 < 0.5 ? 0 : i1000 < 1.5 ? 1 : i1000 < 3 ? 2 : i1000 < 6 ? 3 : i1000 < 12 ? 4 : 5;
    if (liq < 15000 && gi < 4) gi = 4;
    if (liq < 5000) gi = 5;
    var grade = GRADES[gi];
    var band = gi <= 1 ? "healthy" : gi === 2 ? "ok" : gi === 3 ? "thin" : "fragile";

    var vol24 = num(x.vol24);
    var rot = (vol24 !== null && liq > 0) ? vol24 / liq : null;

    var notes = [];
    if (liq < 25000) notes.push({ key: "ph.nThin", vars: { e: Math.round(liq) } });
    if (rot !== null && rot >= 5) notes.push({ key: "ph.nRot", vars: { v: round(rot, 2) } });
    notes.push({ key: "ph.nFormula" });

    return {
      ok: true,
      liq: round(liq, 0),
      reserve: round(reserve, 0),
      feeBps: feeBps,
      rows: rows,
      impact1000: i1000,
      grade: grade,
      band: band,
      rot: rot === null ? null : round(rot, 2),
      notes: notes
    };
  }

  return { assess: assess, impactOf: impactOf, num: num };
})();
/* <<< live18-pool-core */

/* >>> live18-copycat-core */
window.AutoCatCopycat = (function () {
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
  function norm(s) { return String(s === null || s === undefined ? "" : s).toLowerCase().replace(/^\$/, "").replace(/[^a-z0-9]/g, ""); }

  /* x = { ca, symbol, markets: [{ addr, sym, name, liq, mcap, vol24, created, dex }] }
     Every Solana market carrying the same symbol is grouped by mint, keeping
     its deepest pool. The CA the reader asked about is the reference; the
     others are clones when their symbol or name matches and they are thinner,
     newer or both. A clone with comparable depth is a rival, not a copy. */
  function scan(x) {
    x = x || {};
    var markets = Array.isArray(x.markets) ? x.markets : [];
    var by = {};
    markets.forEach(function (m) {
      if (!m) return;
      var addr = String(m.addr || "");
      if (!addr) return;
      var liq = num(m.liq);
      var cur = by[addr];
      if (!cur || (liq || 0) > (cur.liq || 0)) {
        by[addr] = {
          addr: addr,
          sym: String(m.sym || ""),
          name: String(m.name || ""),
          liq: liq,
          mcap: num(m.mcap),
          vol24: num(m.vol24),
          created: num(m.created),
          dex: m.dex ? String(m.dex) : ""
        };
      }
    });
    var list = Object.keys(by).map(function (k) { return by[k]; });
    if (!list.length) return { ok: false, error: "cc.none" };

    var ca = String(x.ca || "");
    var target = by[ca] || null;
    /* a mint with no DexScreener pair (read through GeckoTerminal instead)
       is not in the search results; its own read still anchors the table */
    if (!target && x.target) {
      var tr = x.target;
      if (num(tr.liq) !== null || num(tr.mcap) !== null) {
        target = {
          addr: ca, sym: String(tr.sym || x.symbol || ""), name: String(tr.name || tr.sym || ""),
          liq: num(tr.liq), mcap: num(tr.mcap), vol24: num(tr.vol24),
          created: num(tr.created), dex: "geckoterminal"
        };
      }
    }
    var sym = String(x.symbol || (target ? target.sym : "") || "").trim();
    if (!target) {
      var want = norm(sym);
      var candidates = list.filter(function (m) { return want && norm(m.sym) === want; });
      if (!candidates.length) return { ok: false, error: "cc.noSelf" };
      candidates.sort(function (a, b) { return (b.liq || 0) - (a.liq || 0); });
      target = candidates[0];
    }

    var symKey = norm(target.sym), nameKey = norm(target.name);
    var clones = [], rivals = 0;
    list.forEach(function (m) {
      if (m.addr === target.addr) return;
      var sameSym = symKey && norm(m.sym) === symKey;
      var sameName = nameKey && norm(m.name) === nameKey;
      if (!sameSym && !sameName) return;
      var flags = [];
      if (sameSym) flags.push("cc.fSame");
      if (sameName && !sameSym) flags.push("cc.fName");
      var share = (target.liq !== null && target.liq > 0 && m.liq !== null) ? m.liq / target.liq * 100 : null;
      if (share !== null && share < 5) flags.push("cc.fThin");
      if (share !== null && share >= 50) { flags.push("cc.fDeep"); rivals += 1; }
      if (m.created !== null && target.created !== null && m.created > target.created) flags.push("cc.fNew");
      else if (m.created === null) flags.push("cc.fAge");
      clones.push({
        addr: m.addr, sym: m.sym, name: m.name, liq: m.liq, mcap: m.mcap,
        vol24: m.vol24, dex: m.dex, share: share === null ? null : round(share, 1), flags: flags
      });
    });
    clones.sort(function (a, b) { return (b.liq || 0) - (a.liq || 0); });

    var verdict = !clones.length ? "clean" : rivals ? "rival" : "clones";

    var notes = [];
    if (!clones.length) notes.push({ key: "cc.nClean", vars: { q: list.length } });
    else notes.push({ key: "cc.nClones", vars: { n: clones.length } });
    if (verdict === "rival") notes.push({ key: "cc.nRival" });
    if (clones.some(function (c) { return c.flags.indexOf("cc.fThin") !== -1; })) notes.push({ key: "cc.nThin" });
    if (target.mcap === null || target.liq === null) notes.push({ key: "cc.nPartial" });

    return {
      ok: true,
      ca: target.addr,
      symbol: target.sym || sym,
      target: target,
      markets: list.length,
      clones: clones.slice(0, 6),
      count: clones.length,
      verdict: verdict,
      notes: notes
    };
  }

  return { scan: scan, num: num };
})();
/* <<< live18-copycat-core */

/* >>> live18-divergence-core */
window.AutoCatDivergence = (function () {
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

  var HOURS = { m5: 5 / 60, h1: 1, h6: 6, h24: 24 };

  /* x = { windows: [{ key, change, vol, buys, sells, hours }], vol24 }
     A move is confirmed when price and the buy side agree. It diverges when
     they do not: price up while sells dominate is distribution into the
     bid; price down while buys dominate is accumulation into the offer; a
     rally on a fraction of the usual dollars is hollow. */
  function read(x) {
    x = x || {};
    var base = num(x.vol24);
    var baseRate = base !== null && base > 0 ? base / 24 : null;
    var rows = [];
    (Array.isArray(x.windows) ? x.windows : []).forEach(function (w) {
      if (!w) return;
      var chg = num(w.change);
      if (chg === null) return;
      var hours = num(w.hours);
      if (hours === null || hours <= 0) hours = HOURS[String(w.key)] !== undefined ? HOURS[String(w.key)] : null;
      var vol = num(w.vol), buys = num(w.buys), sells = num(w.sells);
      var flow = (buys !== null && sells !== null && buys + sells > 0) ? buys / (buys + sells) * 100 : null;
      var surge = (vol !== null && hours !== null && hours > 0 && baseRate !== null && baseRate > 0)
        ? (vol / hours) / baseRate : null;

      var type = "none", score = 0;
      if (chg >= 1 && flow !== null && flow < 47) {
        type = "bear-div"; score = -(20 + Math.min(chg, 12) * 3);
      } else if (chg <= -1 && flow !== null && flow > 53) {
        type = "bull-div"; score = 20 + Math.min(-chg, 12) * 3;
      } else if (chg >= 2 && surge !== null && surge < 0.6) {
        type = "hollow"; score = -(12 + Math.min(chg, 12) * 2);
      } else if (chg <= -2 && surge !== null && surge > 1.6) {
        type = "flush"; score = 12 + Math.min(-chg, 12) * 2;
      } else if (chg >= 1 && flow !== null && flow >= 53) {
        type = "confirm-up"; score = 8 + Math.min(chg, 12);
      } else if (chg <= -1 && flow !== null && flow <= 47) {
        type = "confirm-down"; score = -(8 + Math.min(-chg, 12));
      }
      rows.push({
        key: String(w.key || ""),
        change: round(chg, 2),
        flow: flow === null ? null : round(flow, 1),
        surge: surge === null ? null : round(surge, 2),
        type: type,
        score: Math.round(clamp(score, -60, 60))
      });
    });

    if (!rows.length) return { ok: false, error: "dv.need" };

    var top = rows.slice().sort(function (a, b) { return Math.abs(b.score) - Math.abs(a.score); })[0];
    var band = top.score >= 20 ? "bullish" : top.score <= -20 ? "bearish" : "none";
    var agree = rows.filter(function (r) {
      return band === "bullish" ? r.score >= 20 : band === "bearish" ? r.score <= -20 : true;
    }).length;

    var notes = [];
    if (rows.length < 3) notes.push({ key: "dv.nThin", vars: { n: rows.length } });
    if (band !== "none") notes.push({ key: "dv.nAgree", vars: { n: agree, t: rows.length } });
    if (rows.every(function (r) { return r.type === "none"; })) notes.push({ key: "dv.nQuiet" });

    return {
      ok: true,
      read: rows.length,
      rows: rows,
      top: top,
      score: top.score,
      type: top.type,
      band: band,
      notes: notes
    };
  }

  return { read: read, num: num };
})();
/* <<< live18-divergence-core */

/* >>> live18-bots-core */
window.AutoCatBots = (function () {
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

  /* x = { trades: [{ usd, ts }] }
     A human tape has irregular spacing and irregular sizes. A bot tape
     repeats: sub-2-second gaps, sizes clustering on the same rounded dollar
     figure, and a low spread of those sizes. None of these is proof on its
     own, so all three are weighed into one 0–100 estimate. */
  function estimate(x) {
    x = x || {};
    var list = [];
    (Array.isArray(x.trades) ? x.trades : []).forEach(function (tr, i) {
      if (!tr) return;
      var usd = num(tr.usd);
      if (usd === null || usd <= 0) return;
      var ts = num(tr.ts);
      if (ts !== null && ts > 1e12) ts = ts / 1000;
      list.push({ usd: usd, ts: ts === null ? i : ts });
    });
    if (list.length < 10) return { ok: false, error: "bo.need", n: list.length };
    list.sort(function (a, b) { return a.ts - b.ts; });

    var gaps = [], span = list[list.length - 1].ts - list[0].ts;
    for (var i = 1; i < list.length; i += 1) {
      var g = list[i].ts - list[i - 1].ts;
      if (isFinite(g) && g >= 0) gaps.push(g);
    }
    var medianGap = null;
    if (gaps.length) {
      gaps.sort(function (a, b) { return a - b; });
      var mid = gaps.length % 2 ? gaps[(gaps.length - 1) / 2] : (gaps[gaps.length / 2 - 1] + gaps[gaps.length / 2]) / 2;
      medianGap = mid;
    }
    var sub2 = gaps.length ? gaps.filter(function (g) { return g <= 2; }).length / gaps.length * 100 : null;

    var mean = 0, sizes = [];
    list.forEach(function (t) { mean += t.usd; sizes.push(t.usd); });
    mean = mean / list.length;
    var varc = 0;
    sizes.forEach(function (s) { varc += (s - mean) * (s - mean); });
    varc = varc / list.length;
    var cv = mean > 0 ? Math.sqrt(varc) / mean : null;

    var buckets = {}, modal = 0;
    sizes.forEach(function (s) {
      var k = String(Math.round(s));
      buckets[k] = (buckets[k] || 0) + 1;
      if (buckets[k] > modal) modal = buckets[k];
    });
    var modalPct = modal / list.length * 100;

    var score = clamp(
      (sub2 === null ? 0 : sub2 * 0.45) +
      (medianGap === null ? 0 : clamp((3 - medianGap) / 3, 0, 1) * 15) +
      (cv === null ? 0 : clamp((0.9 - cv) / 0.9, 0, 1) * 25) +
      modalPct * 0.15, 0, 100);
    score = Math.round(score);
    var band = score >= 65 ? "bots" : score >= 40 ? "mixed" : "humans";

    var notes = [];
    if (list.length < 30) notes.push({ key: "bo.nThin", vars: { n: list.length } });
    if (sub2 !== null && sub2 >= 40) notes.push({ key: "bo.nFast", vars: { p: Math.round(sub2) } });
    if (medianGap !== null && medianGap >= 30) notes.push({ key: "bo.nSlow", vars: { s: Math.round(medianGap) } });
    if (modalPct >= 25) notes.push({ key: "bo.nModal", vars: { p: Math.round(modalPct) } });

    return {
      ok: true,
      n: list.length,
      span: round(span, 0),
      gapN: gaps.length,
      medianGap: medianGap === null ? null : round(medianGap, 1),
      sub2: sub2 === null ? null : round(sub2, 0),
      cv: cv === null ? null : round(cv, 2),
      modalPct: round(modalPct, 1),
      score: score,
      band: band,
      notes: notes
    };
  }

  return { estimate: estimate, num: num };
})();
/* <<< live18-bots-core */

/* >>> live18-peers-core */
window.AutoCatPeers = (function () {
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
  function median(list) {
    if (!list.length) return null;
    var s = list.slice().sort(function (a, b) { return a - b; });
    var m = s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
    return m;
  }

  /* x = { target: { sym, mcap, liq, vol24 }, peers: [{ sym, mcap, liq, vol24 }] }
     Two ratios describe a meme coin's build: liquidity against market cap
     (how much of the price is actually supported) and 24h volume against
     market cap (how often it turns over). The target is placed against the
     live peer set on the first ratio. */
  function bench(x) {
    x = x || {};
    var t = x.target || {};
    var tm = num(t.mcap), tl = num(t.liq), tv = num(t.vol24);
    if (tm === null || tm <= 0 || tl === null) return { ok: false, error: "pr.need" };

    var rows = [];
    (Array.isArray(x.peers) ? x.peers : []).forEach(function (p) {
      if (!p) return;
      var pm = num(p.mcap), pl = num(p.liq), pv = num(p.vol24);
      if (pm === null || pm <= 0 || pl === null) return;
      rows.push({
        sym: String(p.sym || ""),
        mcap: pm,
        liq: pl,
        vol24: pv,
        liqPct: round(pl / pm * 100, 2),
        volPct: (pv === null ? null : round(pv / pm * 100, 2))
      });
    });
    if (rows.length < 3) return { ok: false, error: "pr.need", peers: rows.length };

    var tLiq = tl / tm * 100;
    var tVol = (tv !== null) ? tv / tm * 100 : null;
    var below = rows.filter(function (r) { return r.liqPct <= tLiq; }).length;
    var pct = Math.round(below / rows.length * 100);
    var band = pct >= 75 ? "top" : pct >= 50 ? "above" : pct >= 25 ? "below" : "bottom";

    var notes = [];
    if (rows.length < 5) notes.push({ key: "pr.nThin", vars: { n: rows.length } });
    notes.push({ key: "pr.nPct", vars: { p: pct, n: rows.length } });
    if (pct >= 75) notes.push({ key: "pr.nTop" });
    if (tVol === null) notes.push({ key: "pr.nNoVol" });

    return {
      ok: true,
      target: {
        sym: String(t.sym || ""),
        mcap: tm,
        liq: tl,
        vol24: tv,
        liqPct: round(tLiq, 2),
        volPct: tVol === null ? null : round(tVol, 2)
      },
      peers: rows,
      pct: pct,
      band: band,
      medianLiq: round(median(rows.map(function (r) { return r.liqPct; })), 2),
      medianVol: round(median(rows.filter(function (r) { return r.volPct !== null; }).map(function (r) { return r.volPct; })), 2),
      notes: notes
    };
  }

  return { bench: bench, num: num };
})();
/* <<< live18-peers-core */

/* >>> live18-netroi-core */
window.AutoCatNetRoi = (function () {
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

  /* x = { invest, entry, target, liq, feeBps, prioritySol, solUsd }
     The gross move is the easy number. What is left after a round trip is
     the honest one: impact on the way in, impact on the way out, the DEX
     fee twice and the priority fee on the two transactions. Impact uses the
     constant-product curve at the entry notional for both legs, with the
     pool held constant — the panel says so. */
  function plan(x) {
    x = x || {};
    var invest = num(x.invest), entry = num(x.entry), target = num(x.target);
    if (invest === null || invest <= 0) return { ok: false, error: "nr.need" };
    if (entry === null || entry <= 0 || target === null || target <= 0) return { ok: false, error: "nr.need" };

    var feeBps = num(x.feeBps);
    if (feeBps === null || feeBps < 0) feeBps = 25;
    var fee = feeBps / 10000;
    var liq = num(x.liq);
    var reserve = (liq !== null && liq > 0) ? liq / 2 : null;
    var impact = reserve === null ? 0 : clamp(Math.pow(1 + invest / reserve, 2) - 1, 0, 0.9);

    var tokens = invest * (1 - fee) * (1 - impact) / entry;
    var grossPct = (target / entry - 1) * 100;
    var grossValue = tokens * target;
    var proceeds = grossValue * (1 - fee) * (1 - impact);

    var psol = num(x.prioritySol);
    var solUsd = num(x.solUsd);
    var priorityUsd = null;
    if (psol !== null && psol >= 0) {
      priorityUsd = (solUsd !== null && solUsd > 0) ? psol * solUsd * 2 : 0;
    }
    var net = proceeds - invest - (priorityUsd || 0);
    var netPct = net / invest * 100;
    var feesUsd = invest * fee + proceeds * fee;
    var breakeven = tokens > 0 ? (invest + (priorityUsd || 0)) / (tokens * (1 - fee) * (1 - impact)) : null;

    var band = netPct >= 50 ? "strong" : netPct >= 10 ? "ok" : netPct >= 0 ? "thin" : "loss";

    var notes = [];
    if (reserve === null) notes.push({ key: "nr.nNoLiq" });
    else notes.push({ key: "nr.nImpact", vars: { p: round(impact * 100, 2) } });
    if (priorityUsd === null) notes.push({ key: "nr.nNoSol" });
    if (netPct <= 0) notes.push({ key: "nr.nLoss", vars: { p: round(netPct, 2) } });
    if (grossPct > 0 && netPct < grossPct * 0.5) notes.push({ key: "nr.nDrag", vars: { p: round(grossPct - netPct, 2) } });

    return {
      ok: true,
      invest: invest,
      entry: entry,
      target: target,
      tokens: tokens,
      impactPct: round(impact * 100, 3),
      feeBps: feeBps,
      feesUsd: round(feesUsd, 2),
      priorityUsd: priorityUsd === null ? null : round(priorityUsd, 2),
      grossPct: round(grossPct, 2),
      grossValue: round(grossValue, 2),
      proceeds: round(proceeds, 2),
      net: round(net, 2),
      netPct: round(netPct, 2),
      drag: round(grossPct - netPct, 2),
      breakeven: breakeven === null ? null : round(breakeven, 10),
      band: band,
      notes: notes
    };
  }

  return { plan: plan, num: num };
})();
/* <<< live18-netroi-core */

/* >>> live18-gate-core */
window.AutoCatGate = (function () {
  "use strict";

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  /* x = { mintAuthority, freezeAuthority, lpLockedPct, top10Pct, bundlePct,
           organic, token2022, t22Risk, impact1000, divergence }
     Eight checks, each pass / warn / fail / unknown. Unknown is a real
     state: a read that did not answer never becomes a pass, and a gate that
     cannot see enough says so instead of clearing the trade. */
  function gate(x) {
    x = x || {};
    var rows = [];
    function add(key, state, value) { rows.push({ key: key, state: state, value: value }); }
    function n(v) { return num(v); }

    if (x.mintAuthority === undefined || x.mintAuthority === null) add("pg.mint", "unknown", null);
    else if (x.mintAuthority === true) add("pg.mint", "fail", "pg.vMint");
    else if (x.freezeAuthority === true) add("pg.mint", "fail", "pg.vFreeze");
    else add("pg.mint", "pass", "pg.vOff");

    var lp = n(x.lpLockedPct);
    if (lp === null) add("pg.lp", "unknown", null);
    else if (lp >= 90) add("pg.lp", "pass", lp + "%");
    else if (lp >= 50) add("pg.lp", "warn", lp + "%");
    else add("pg.lp", "fail", lp + "%");

    var top = n(x.top10Pct);
    if (top === null) add("pg.conc", "unknown", null);
    else if (top <= 20) add("pg.conc", "pass", top + "%");
    else if (top <= 35) add("pg.conc", "warn", top + "%");
    else add("pg.conc", "fail", top + "%");

    var bun = n(x.bundlePct);
    if (bun === null) add("pg.bundle", "unknown", null);
    else if (bun <= 5) add("pg.bundle", "pass", bun + "%");
    else if (bun <= 15) add("pg.bundle", "warn", bun + "%");
    else add("pg.bundle", "fail", bun + "%");

    var org = n(x.organic);
    if (org === null) add("pg.wash", "unknown", null);
    else if (org >= 60) add("pg.wash", "pass", String(Math.round(org)));
    else if (org >= 40) add("pg.wash", "warn", String(Math.round(org)));
    else add("pg.wash", "fail", String(Math.round(org)));

    if (x.token2022 === undefined || x.token2022 === null) add("pg.t22", "unknown", null);
    else if (x.token2022 === false) add("pg.t22", "pass", "pg.vSpl");
    else {
      var r = n(x.t22Risk);
      if (r === null) add("pg.t22", "unknown", null);
      else if (r <= 15) add("pg.t22", "pass", String(Math.round(r)));
      else if (r <= 40) add("pg.t22", "warn", String(Math.round(r)));
      else add("pg.t22", "fail", String(Math.round(r)));
    }

    var imp = n(x.impact1000);
    if (imp === null) add("pg.depth", "unknown", null);
    else if (imp <= 0.5) add("pg.depth", "pass", imp + "%");
    else if (imp <= 2) add("pg.depth", "warn", imp + "%");
    else add("pg.depth", "fail", imp + "%");

    var div = n(x.divergence);
    if (div === null) add("pg.div", "unknown", null);
    else if (Math.abs(div) <= 20) add("pg.div", "pass", String(Math.round(div)));
    else if (Math.abs(div) <= 50) add("pg.div", "warn", String(Math.round(div)));
    else add("pg.div", "fail", String(Math.round(div)));

    var pass = 0, warn = 0, fail = 0, unknown = 0;
    rows.forEach(function (r) {
      if (r.state === "pass") pass += 1;
      else if (r.state === "warn") warn += 1;
      else if (r.state === "fail") fail += 1;
      else unknown += 1;
    });
    if (unknown === rows.length) return { ok: false, error: "pg.none", rows: rows };

    var verdict = fail ? "blocked" : unknown >= 2 ? "unknown"
      : (unknown === 1 || warn >= 2) ? "caution" : "clear";
    var score = clamp(Math.round(100 - fail * 25 - warn * 10 - unknown * 6), 0, 100);

    var notes = [];
    if (fail) notes.push({ key: "pg.nBlock", vars: { n: fail } });
    if (unknown) notes.push({ key: "pg.nUnknown", vars: { n: unknown } });
    if (!fail && !warn && !unknown) notes.push({ key: "pg.nAll" });

    return {
      ok: true,
      rows: rows,
      pass: pass,
      warn: warn,
      fail: fail,
      unknown: unknown,
      verdict: verdict,
      score: score,
      notes: notes
    };
  }

  return { gate: gate, num: num };
})();
/* <<< live18-gate-core */

/* >>> live18-dom */
(function () {
  "use strict";

  var MX = window.AutoCatMatrix, VE = window.AutoCatVesting, WS = window.AutoCatWhaleSell,
    PH = window.AutoCatPoolHealth, CC = window.AutoCatCopycat, DV = window.AutoCatDivergence,
    BT = window.AutoCatBots, PR = window.AutoCatPeers, NR = window.AutoCatNetRoi,
    PG = window.AutoCatGate;
  if (!MX || !VE || !WS || !PH || !CC || !DV || !BT || !PR || !NR || !PG) return;

  function t(k, v) { return window.AutoCatI18n ? window.AutoCatI18n.t(k, v) : k; }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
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
    var a = Math.abs(v), sign = v < 0 ? "−" : "";
    if (a >= 1) return sign + "$" + a.toFixed(a >= 100 ? 2 : 3);
    if (a >= 0.0001) return sign + "$" + a.toFixed(8).replace(/0+$/, "").replace(/\.$/, "");
    return sign + "$" + a.toExponential(2);
  }
  function pctFmt(n, d) {
    var v = num(n);
    if (v === null) return "—";
    return (v > 0 ? "+" : "") + v.toFixed(d === undefined ? 2 : d) + "%";
  }
  function nFmt(n) {
    var v = num(n);
    if (v === null) return "—";
    return v.toLocaleString("en-US");
  }
  function shortAddr(a) { var s = String(a || ""); return s.length > 10 ? s.slice(0, 4) + "…" + s.slice(-4) : s; }
  function acct(a) { return '<a href="https://solscan.io/account/' + esc(a) + '" target="_blank" rel="noopener noreferrer">' + esc(shortAddr(a)) + "</a>"; }
  function setMsg(el, key, err, vars) {
    if (!el) return;
    el.textContent = t(key, vars);
    el.className = "scan-msg" + (err ? " err" : "");
  }
  function kv(label, value) {
    return "<div><span>" + esc(label) + "</span><b>" + esc(value) + "</b></div>";
  }
  function clock(ms) {
    var d = new Date(ms || Date.now());
    return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  function meter(label, pct, tone) {
    var w = Math.max(2, Math.min(100, num(pct) === null ? 0 : pct));
    return '<div class="l17-meter is-' + esc(tone || "steady") + '">' +
      '<div class="l17-m-top"><span>' + esc(label) + "</span><b>" + esc(num(pct) === null ? "—" : String(pct)) + "</b></div>" +
      '<div class="l12-bar"><i style="width:' + w + '%"></i></div></div>';
  }
  function noteList(notes) {
    if (!notes || !notes.length) return "";
    return '<ul class="l12-review">' + notes.map(function (n) {
      return "<li>" + esc(t(n.key, n.vars || {})) + "</li>";
    }).join("") + "</ul>";
  }
  function badge(state) {
    var tone = state === "pass" ? "safe" : state === "warn" ? "caution" : state === "fail" ? "danger" : "unknown";
    return '<span class="l16-badge ' + (tone === "unknown" ? "" : "is-" + tone) + '">' + esc(t("pg." + state)) + "</span>";
  }
  function toneFor(band, good, bad) {
    return band === good ? "safe" : band === bad ? "danger" : "caution";
  }

  function getJson(url, ms) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 14000);
    return fetch(url, { headers: { accept: "application/json" }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      })
      .finally(function () { clearTimeout(timer); });
  }
  function getJsonRetry(url, ms) {
    return getJson(url, ms).catch(function () {
      return new Promise(function (r) { setTimeout(r, 900); }).then(function () { return getJson(url, ms); });
    });
  }

  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var SEARCH = "https://api.dexscreener.com/latest/dex/search?q=";
  var RUG = "https://api.rugcheck.xyz/v1/tokens/";
  var GT = "https://api.geckoterminal.com/api/v2";
  var SOL_MINT = "So11111111111111111111111111111111111111112";
  var COINS = [
    ["AUTOCAT", "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump"],
    ["BONK", "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"],
    ["WIF", "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],
    ["POPCAT", "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr"],
    ["TRUMP", "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN"],
    ["FARTCOIN", "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump"]
  ];
  var PEERS = [
    ["BONK", "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"],
    ["WIF", "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],
    ["POPCAT", "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr"],
    ["TRUMP", "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN"],
    ["FARTCOIN", "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump"]
  ];
  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  function isCa(s) { return B58.test(String(s || "").trim()); }
  var last = {}, store = {};

  function remember(ca, patch) {
    if (!ca) return;
    var cur = store[ca] || { at: Date.now() };
    Object.keys(patch || {}).forEach(function (k) { cur[k] = patch[k]; });
    cur.at = Date.now();
    store[ca] = cur;
  }

  function chipRow(box, onPick) {
    if (!box) return;
    box.innerHTML = COINS.map(function (c) {
      return '<button type="button" class="l12-chip" data-ca="' + esc(c[1]) + '" data-sym="' + esc(c[0]) + '">' + esc(c[0]) + "</button>";
    }).join("");
    box.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-ca]") : null;
      if (!b) return;
      Array.prototype.forEach.call(box.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      onPick(b.getAttribute("data-ca"), b.getAttribute("data-sym"));
    });
  }

  function bestPair(dex) {
    if (!dex || !Array.isArray(dex.pairs)) return null;
    var best = null, bestLiq = -1;
    dex.pairs.forEach(function (p) {
      if (!p || p.chainId !== "solana") return;
      var liq = p.liquidity ? num(p.liquidity.usd) : null;
      if (!best || (liq || 0) > bestLiq) { best = p; bestLiq = liq || 0; }
    });
    return best;
  }
  function windowsOf(pair) {
    var out = [];
    ["m5", "h1", "h6", "h24"].forEach(function (k) {
      var pc = pair.priceChange || {}, vol = pair.volume || {}, tx = pair.txns || {};
      out.push({
        key: k,
        change: num(pc[k]),
        vol: num(vol[k]),
        buys: num(tx[k] && tx[k].buys),
        sells: num(tx[k] && tx[k].sells)
      });
    });
    return out;
  }
  function mcapOf(pair) {
    if (!pair) return null;
    var mc = num(pair.marketCap);
    return mc !== null ? mc : num(pair.fdv);
  }
  /* DexScreener is the first read. Some mints — $AUTOCAT's own among them —
     no longer carry a DexScreener pair, so the token's deepest GeckoTerminal
     pool is folded into the same shape instead of leaving nine panels empty. */
  function poolToPair(a, ca) {
    if (!a) return null;
    var pc = a.price_change_percentage || {}, vol = a.volume_usd || {}, tx = a.transactions || {};
    function side(w) { return { buys: num(w && w.buys), sells: num(w && w.sells) }; }
    var sym = String(a.name || "").split("/")[0].trim();
    return {
      chainId: "solana",
      dexId: "geckoterminal",
      pairAddress: a.address,
      baseToken: { address: ca, symbol: sym, name: sym },
      priceUsd: a.base_token_price_usd,
      priceChange: { m5: num(pc.m5), h1: num(pc.h1), h6: num(pc.h6), h24: num(pc.h24) },
      volume: { m5: num(vol.m5), h1: num(vol.h1), h6: num(vol.h6), h24: num(vol.h24) },
      txns: { m5: side(tx.m5), h1: side(tx.h1), h6: side(tx.h6), h24: side(tx.h24) },
      liquidity: { usd: num(a.reserve_in_usd) },
      marketCap: num(a.market_cap_usd),
      fdv: num(a.fdv_usd),
      pairCreatedAt: a.pool_created_at ? Date.parse(a.pool_created_at) : null
    };
  }
  async function gtPools(ca) {
    var feed = null;
    try {
      feed = await getJson(GT + "/networks/solana/tokens/" + encodeURIComponent(ca) + "/pools?page=1", 14000);
    } catch (e) { feed = null; }
    var list = feed && Array.isArray(feed.data) ? feed.data : [];
    var best = null, bestRes = -1;
    list.forEach(function (p) {
      var a = p && p.attributes;
      if (!a) return;
      var r = num(a.reserve_in_usd);
      if (!best || (r || 0) > bestRes) { best = a; bestRes = r || 0; }
    });
    return best;
  }
  async function dexPair(ca) {
    var dex = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    var pair = bestPair(dex);
    if (pair) return { dex: dex, pair: pair, src: "dexscreener" };
    var fallback = poolToPair(await gtPools(ca), ca);
    return { dex: dex, pair: fallback, src: fallback ? "geckoterminal" : null };
  }
  async function gtMetrics(ca) {
    var a = await gtPools(ca);
    if (!a) return null;
    return {
      sym: String(a.name || "").split("/")[0].trim(),
      mcap: num(a.market_cap_usd) !== null ? num(a.market_cap_usd) : num(a.fdv_usd),
      liq: num(a.reserve_in_usd),
      vol24: a.volume_usd ? num(a.volume_usd.h24) : null
    };
  }
  async function gtTrades(pairAddress) {
    var feed = null;
    try {
      feed = await getJsonRetry(GT + "/networks/solana/pools/" + encodeURIComponent(pairAddress) + "/trades", 14000);
    } catch (e) { feed = null; }
    var list = feed && Array.isArray(feed.data) ? feed.data : [];
    return list.map(function (tr) {
      var a = tr && tr.attributes ? tr.attributes : {};
      return { kind: a.kind, usd: num(a.volume_in_usd), ts: a.block_timestamp ? Date.parse(a.block_timestamp) / 1000 : null };
    });
  }
  /* RugCheck's top list carries the AMM vaults themselves; counting those
     would label every token concentrated. Same exclusion the rest of the
     page uses. */
  function top10Of(rug) {
    if (!rug) return null;
    var holders = Array.isArray(rug.topHolders) ? rug.topHolders : [];
    if (!holders.length) return null;
    var markets = {}, known = rug.knownAccounts || {};
    (rug.markets || []).forEach(function (m) { if (m && m.pubkey) markets[m.pubkey] = 1; });
    function isPool(h) {
      var addr = h && h.address, owner = (h && (h.owner || h.address)) || "";
      if (!addr && !owner) return false;
      if (markets[owner] || markets[addr]) return true;
      var k = known[owner] || known[addr];
      return !!k && /amm|bonding|liquidity|pool|vault|market/i.test(String(k.type || "") + " " + String(k.name || ""));
    }
    var total = 0, counted = 0;
    for (var i = 0; i < holders.length && counted < 10; i += 1) {
      if (isPool(holders[i])) continue;
      var p = num(holders[i] && holders[i].pct);
      if (p === null) continue;
      total += p;
      counted += 1;
    }
    return counted ? Math.round(total * 100) / 100 : null;
  }
  function lpLockOf(rug) {
    var best = null;
    ((rug && rug.markets) || []).forEach(function (m) {
      var p = m && m.lp ? num(m.lp.lpLockedPct) : null;
      if (p !== null && (best === null || p > best)) best = p;
    });
    return best;
  }
  function bundleOf(rug) {
    if (!rug) return null;
    var supply = rug.token ? num(rug.token.supply) : null;
    var nets = Array.isArray(rug.insiderNetworks) ? rug.insiderNetworks : null;
    if (!nets && num(rug.graphInsidersDetected) === null) return null;
    if (!nets || !nets.length) return 0;
    var top = 0;
    nets.forEach(function (n) {
      var hold = num(n && n.currentHolding);
      if (hold !== null && hold > top) top = hold;
    });
    if (!(supply > 0) || top <= 0) return 0;
    return Math.round(top / supply * 100 * 100) / 100;
  }
  function organicOf(pair) {
    if (!pair) return null;
    var vol = num(pair.volume && pair.volume.h24);
    var txn = pair.txns && pair.txns.h24;
    var buys = num(txn && txn.buys), sells = num(txn && txn.sells);
    var mc = mcapOf(pair);
    if (vol === null || buys === null || sells === null || buys + sells <= 0) return null;
    var avg = vol / (buys + sells);
    var score = 100;
    if (avg < 20) score -= 25; else if (avg < 50) score -= 10;
    if (mc !== null && mc > 0) {
      var rot = vol / mc;
      if (rot > 5) score -= 20; else if (rot > 2) score -= 10;
    }
    if (buys + sells > 20000) score -= 10;
    return Math.max(0, Math.min(100, Math.round(score)));
  }
  function token2022Of(rug) {
    if (!rug) return { token2022: null, risk: null };
    var prog = String(rug.tokenProgram || "");
    var type = String(rug.tokenType || "");
    var is22 = /^Tokenz/.test(prog) || /2022/i.test(type);
    if (!is22) return { token2022: false, risk: null };
    var risk = 0;
    var blob = "";
    try { blob = JSON.stringify(rug.token_extensions || []).toLowerCase(); } catch (e) { blob = ""; }
    if (blob.indexOf("permanentdelegate") !== -1) risk += 40;
    if (blob.indexOf("transferhook") !== -1) risk += 20;
    if (blob.indexOf("transferfee") !== -1) risk += 20;
    if (blob.indexOf("defaultaccountstate") !== -1) risk += 10;
    if (blob.indexOf("nontransferable") !== -1) risk += 30;
    if (rug.transferFee && num(rug.transferFee.pct) > 0) risk += 20;
    return { token2022: true, risk: Math.min(100, risk) };
  }

  /* =====================================================================
     🎯 1 · MULTI-TIMEFRAME CONFLUENCE MATRIX
     ===================================================================== */
  var mxForm = $("mxForm"), mxInput = $("mxInput"), mxChips = $("mxChips"), mxMsg = $("mxMsg"), mxOut = $("mxOut");

  async function readMatrix(ca) {
    if (!isCa(ca)) { setMsg(mxMsg, "x.badCa", true); return; }
    setMsg(mxMsg, "x.loading");
    if (mxOut) mxOut.innerHTML = "";
    var got = await dexPair(ca);
    if (!got.pair) { setMsg(mxMsg, "mx.noPair", true); return; }
    var model = MX.assess({ windows: windowsOf(got.pair), vol24: num(got.pair.volume && got.pair.volume.h24) });
    if (!model.ok) { setMsg(mxMsg, model.error, true); return; }
    last.mx = model;
    remember(ca, { matrix: model });
    renderMatrix(model);
    setMsg(mxMsg, "mx.done", false, { n: model.read, t: clock() });
  }
  function renderMatrix(m) {
    if (!mxOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr><td>" + esc(t("mx.w." + r.key)) + "</td><td>" + esc(pctFmt(r.change)) + "</td>" +
        "<td>" + esc(r.flow === null ? "—" : r.flow + "%") + "</td>" +
        "<td>" + esc(r.surge === null ? "—" : r.surge + "×") + "</td>" +
        "<td>" + esc(r.score) + "</td><td>" + esc(t("mx.cell." + r.cell)) + "</td></tr>";
    }).join("");
    mxOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("mx.read"), String(m.read)) +
        kv(t("mx.bull"), String(m.bull)) +
        kv(t("mx.bear"), String(m.bear)) +
        kv(t("mx.flat"), String(m.flat)) +
        kv(t("mx.agree"), m.confluence + "%") +
      "</div>" +
      meter(t("mx.timing"), m.score, m.band === "up" || m.band === "lean-up" ? "safe" : m.band === "mixed" ? "caution" : "danger") +
      '<div class="l12-kv">' + kv(t("s.band"), t("mx.band." + m.band)) + "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("mx.window")) + "</th><th>" + esc(t("mx.change")) + "</th><th>" + esc(t("mx.flow")) + "</th>" +
        "<th>" + esc(t("mx.surge")) + "</th><th>" + esc(t("s.score")) + "</th><th>" + esc(t("mx.cell")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="l12-note">' + esc(t("mx.legend")) + "</p>" +
      noteList(m.notes);
  }
  chipRow(mxChips, function (ca) { if (mxInput) mxInput.value = ca; readMatrix(ca); });
  if (mxForm) mxForm.addEventListener("submit", function (e) { e.preventDefault(); readMatrix(String(mxInput.value || "").trim()); });

  /* =====================================================================
     ⏳ 2 · SUPPLY LOCK & DILUTION MONITOR
     ===================================================================== */
  var veForm = $("veForm"), veInput = $("veInput"), veChips = $("veChips"), veMsg = $("veMsg"), veOut = $("veOut");

  async function readVesting(ca) {
    if (!isCa(ca)) { setMsg(veMsg, "x.badCa", true); return; }
    setMsg(veMsg, "x.loading");
    if (veOut) veOut.innerHTML = "";
    var jobs = await Promise.allSettled([
      getJson(DEX + encodeURIComponent(ca), 14000),
      getJsonRetry(RUG + encodeURIComponent(ca) + "/report", 16000)
    ]);
    var pair = jobs[0].status === "fulfilled" ? bestPair(jobs[0].value) : null;
    var rug = jobs[1].status === "fulfilled" ? jobs[1].value : null;
    if (!pair) pair = poolToPair(await gtPools(ca), ca);
    if (!pair) { setMsg(veMsg, "ve.noPair", true); return; }
    var supply = null, decimals = 0;
    if (rug && rug.token) {
      var raw = num(rug.token.supply);
      decimals = num(rug.token.decimals) || 0;
      if (raw !== null) supply = raw / Math.pow(10, decimals);
    }
    var lockers = [];
    if (rug && rug.lockers) {
      Object.keys(rug.lockers).forEach(function (k) {
        var l = rug.lockers[k];
        if (l) lockers.push({ unlockDate: num(l.unlockDate), usd: num(l.usdcLocked) });
      });
    }
    var model = VE.assess({
      mcap: mcapOf(pair),
      fdv: num(pair.fdv),
      price: num(pair.priceUsd),
      supply: supply,
      mintAuthority: rug && rug.token ? !!rug.token.mintAuthority : null,
      freezeAuthority: rug && rug.token ? !!rug.token.freezeAuthority : null,
      topHolders: rug ? rug.topHolders : [],
      lockers: lockers,
      now: Date.now()
    });
    if (!model.ok) { setMsg(veMsg, model.error, true); return; }
    if (!rug) model.notes.unshift({ key: "ve.nNoRug" });
    last.ve = model;
    remember(ca, { vesting: model });
    renderVesting(model);
    setMsg(veMsg, "ve.done", false, { t: clock() });
  }
  function renderVesting(m) {
    if (!veOut) return;
    veOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("ve.circ"), m.circ + "%") +
        kv(t("ve.locked"), m.lockedPct + "%") +
        kv(t("ve.lockedUsd"), usd(m.lockedUsd)) +
        kv(t("ve.lockedTokens"), m.lockedTokens === null ? "—" : nFmt(m.lockedTokens)) +
        kv(t("ve.top10"), m.top10 === null ? "—" : m.top10 + "%") +
        kv(t("ve.unlock"), m.nextUnlock ? t("ve.inDays", { d: m.nextUnlock.days }) : t("ve.noLock")) +
      "</div>" +
      '<div class="l18-stack" role="img" aria-label="circulating versus locked supply">' +
        '<i style="width:' + Math.max(1, Math.min(100, m.circ)) + '%;background:rgba(20,241,149,.55)"></i>' +
        '<i style="width:' + Math.max(1, Math.min(100, m.lockedPct)) + '%;background:rgba(255,214,110,.55)"></i>' +
      "</div>" +
      '<p class="l18-verdict"><span class="l16-badge is-' + (m.band === "low" ? "safe" : m.band === "medium" ? "caution" : "danger") + '">' +
        esc(t("ve.band." + m.band)) + "</span> " + esc(t("ve.risk") + " " + m.risk + "/100") + "</p>" +
      meter(t("ve.risk"), m.risk, m.band === "low" ? "safe" : m.band === "medium" ? "caution" : "danger") +
      '<p class="l12-note">' + esc(t("ve.legend")) + "</p>" +
      noteList(m.notes);
  }
  chipRow(veChips, function (ca) { if (veInput) veInput.value = ca; readVesting(ca); });
  if (veForm) veForm.addEventListener("submit", function (e) { e.preventDefault(); readVesting(String(veInput.value || "").trim()); });

  /* =====================================================================
     🚨 3 · LARGE SELL PRESSURE RADAR
     ===================================================================== */
  var wsForm = $("wsForm"), wsInput = $("wsInput"), wsChips = $("wsChips"), wsMsg = $("wsMsg"), wsOut = $("wsOut");

  async function readWhaleSell(ca) {
    if (!isCa(ca)) { setMsg(wsMsg, "x.badCa", true); return; }
    setMsg(wsMsg, "x.loading");
    if (wsOut) wsOut.innerHTML = "";
    var got = await dexPair(ca);
    if (!got.pair || !got.pair.pairAddress) { setMsg(wsMsg, "ws.noPair", true); return; }
    var trades = await gtTrades(got.pair.pairAddress);
    if (!trades.length) { setMsg(wsMsg, "ws.noFeed", true); return; }
    var model = WS.radar({
      trades: trades,
      liq: got.pair.liquidity ? num(got.pair.liquidity.usd) : null
    });
    if (!model.ok) { setMsg(wsMsg, model.error, true); return; }
    last.ws = model;
    remember(ca, { sells: model });
    renderWhaleSell(model);
    setMsg(wsMsg, "ws.done", false, { n: model.n, t: clock() });
  }
  function renderWhaleSell(m) {
    if (!wsOut) return;
    wsOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("s.sell"), usd(m.sellUsd)) +
        kv(t("s.buy"), usd(m.buyUsd)) +
        kv(t("ws.sellShare"), m.sellShare + "%") +
        kv(t("ws.bigCount"), String(m.bigN)) +
        kv(t("ws.bigUsd"), usd(m.bigUsd)) +
        kv(t("ws.poolPct"), m.poolPct === null ? "—" : m.poolPct + "%") +
        kv(t("ws.largest"), usd(m.largest)) +
        kv(t("ws.run"), String(m.maxRun)) +
      "</div>" +
      meter(t("s.score"), m.score, m.band === "exit" ? "danger" : m.band === "pressure" ? "caution" : "safe") +
      '<div class="l12-kv">' +
        kv(t("s.band"), t("ws.band." + m.band)) +
        kv(t("ws.threshold"), usd(m.threshold)) +
      "</div>" +
      '<p class="l12-note">' + esc(t("ws.legend")) + "</p>" +
      noteList(m.notes);
  }
  chipRow(wsChips, function (ca) { if (wsInput) wsInput.value = ca; readWhaleSell(ca); });
  if (wsForm) wsForm.addEventListener("submit", function (e) { e.preventDefault(); readWhaleSell(String(wsInput.value || "").trim()); });

  /* =====================================================================
     🏥 4 · POOL DEPTH & SLIPPAGE HEALTH
     ===================================================================== */
  var phForm = $("phForm"), phInput = $("phInput"), phChips = $("phChips"), phMsg = $("phMsg"), phOut = $("phOut");

  async function readPool(ca) {
    if (!isCa(ca)) { setMsg(phMsg, "x.badCa", true); return; }
    setMsg(phMsg, "x.loading");
    if (phOut) phOut.innerHTML = "";
    var got = await dexPair(ca);
    if (!got.pair) { setMsg(phMsg, "ph.noPair", true); return; }
    var model = PH.assess({
      liq: got.pair.liquidity ? num(got.pair.liquidity.usd) : null,
      vol24: got.pair.volume ? num(got.pair.volume.h24) : null
    });
    if (!model.ok) { setMsg(phMsg, model.error, true); return; }
    last.ph = model;
    remember(ca, { pool: model });
    renderPool(model);
    setMsg(phMsg, "ph.done", false, { t: clock() });
  }
  function renderPool(m) {
    if (!phOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr><td>" + esc(usd(r.amount)) + "</td><td>" + esc(r.impact + "%") + "</td><td>" + esc(r.total + "%") + "</td></tr>";
    }).join("");
    phOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("s.liq"), usd(m.liq)) +
        kv(t("ph.reserve"), usd(m.reserve)) +
        kv(t("ph.fee"), (m.feeBps / 100) + "%") +
        kv(t("ph.rot"), m.rot === null ? "—" : m.rot + "×") +
        kv(t("ph.grade"), m.grade) +
      "</div>" +
      '<p class="l18-verdict"><span class="l16-badge is-' + (m.band === "healthy" ? "safe" : m.band === "ok" ? "caution" : "danger") + '">' +
        esc(t("ph.band." + m.band)) + "</span></p>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("ph.amount")) + "</th><th>" + esc(t("ph.impact")) + "</th><th>" + esc(t("ph.total")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="l12-note">' + esc(t("ph.legend")) + "</p>" +
      noteList(m.notes);
  }
  chipRow(phChips, function (ca) { if (phInput) phInput.value = ca; readPool(ca); });
  if (phForm) phForm.addEventListener("submit", function (e) { e.preventDefault(); readPool(String(phInput.value || "").trim()); });

  /* =====================================================================
     🧬 5 · IMPERSONATOR & CLONE SCANNER
     ===================================================================== */
  var ccForm = $("ccForm"), ccInput = $("ccInput"), ccChips = $("ccChips"), ccMsg = $("ccMsg"), ccOut = $("ccOut");

  async function readCopycat(ca) {
    if (!isCa(ca)) { setMsg(ccMsg, "x.badCa", true); return; }
    setMsg(ccMsg, "x.loading");
    if (ccOut) ccOut.innerHTML = "";
    var got = await dexPair(ca);
    if (!got.pair) { setMsg(ccMsg, "cc.noPair", true); return; }
    var sym = got.pair.baseToken ? String(got.pair.baseToken.symbol || "") : "";
    if (!sym) { setMsg(ccMsg, "cc.noSymbol", true); return; }
    var search = null;
    try { search = await getJson(SEARCH + encodeURIComponent(sym), 14000); } catch (e) { search = null; }
    var pairs = search && Array.isArray(search.pairs) ? search.pairs : [];
    if (!pairs.length) { setMsg(ccMsg, "cc.noSearch", true); return; }
    var markets = [];
    pairs.forEach(function (p) {
      if (!p || p.chainId !== "solana" || !p.baseToken) return;
      markets.push({
        addr: String(p.baseToken.address || ""),
        sym: p.baseToken.symbol,
        name: p.baseToken.name,
        liq: p.liquidity ? num(p.liquidity.usd) : null,
        mcap: num(p.marketCap) !== null ? num(p.marketCap) : num(p.fdv),
        vol24: p.volume ? num(p.volume.h24) : null,
        created: num(p.pairCreatedAt),
        dex: p.dexId
      });
    });
    var model = CC.scan({
      ca: ca, symbol: sym, markets: markets,
      target: {
        sym: sym, name: sym,
        liq: got.pair.liquidity ? num(got.pair.liquidity.usd) : null,
        mcap: mcapOf(got.pair),
        vol24: got.pair.volume ? num(got.pair.volume.h24) : null,
        created: num(got.pair.pairCreatedAt)
      }
    });
    if (!model.ok) { setMsg(ccMsg, model.error, true); return; }
    last.cc = model;
    remember(ca, { clones: model });
    renderCopycat(model);
    setMsg(ccMsg, "cc.done", false, { n: model.markets, t: clock() });
  }
  function renderCopycat(m) {
    if (!ccOut) return;
    var rows = m.clones.map(function (c) {
      var flags = c.flags.map(function (f) { return t(f); }).join(" · ");
      return "<tr><td>" + acct(c.addr) + "</td><td>" + esc(c.sym || "—") + "</td><td>" + esc(c.name || "—") + "</td>" +
        "<td>" + esc(usd(c.liq)) + "</td><td>" + esc(usd(c.mcap)) + "</td>" +
        "<td>" + esc(c.share === null ? "—" : c.share + "%") + "</td><td>" + esc(flags) + "</td></tr>";
    }).join("");
    ccOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("cc.symbol"), m.symbol || "—") +
        kv(t("cc.target"), usd(m.target.liq)) +
        kv(t("cc.markets"), String(m.markets)) +
        kv(t("cc.count"), String(m.count)) +
        kv(t("s.verdict"), t("cc.v." + m.verdict)) +
      "</div>" +
      (rows ? '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("cc.addr")) + "</th><th>" + esc(t("cc.sym")) + "</th><th>" + esc(t("cc.name")) + "</th>" +
        "<th>" + esc(t("s.liq")) + "</th><th>" + esc(t("s.mcap")) + "</th><th>" + esc(t("cc.share")) + "</th>" +
        "<th>" + esc(t("cc.flags")) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>" : "") +
      '<p class="l12-note">' + esc(t("cc.legend")) + "</p>" +
      noteList(m.notes);
  }
  chipRow(ccChips, function (ca) { if (ccInput) ccInput.value = ca; readCopycat(ca); });
  if (ccForm) ccForm.addEventListener("submit", function (e) { e.preventDefault(); readCopycat(String(ccInput.value || "").trim()); });

  /* =====================================================================
     📉 6 · PRICE–VOLUME DIVERGENCE
     ===================================================================== */
  var dvForm = $("dvForm"), dvInput = $("dvInput"), dvChips = $("dvChips"), dvMsg = $("dvMsg"), dvOut = $("dvOut");

  async function readDivergence(ca) {
    if (!isCa(ca)) { setMsg(dvMsg, "x.badCa", true); return; }
    setMsg(dvMsg, "x.loading");
    if (dvOut) dvOut.innerHTML = "";
    var got = await dexPair(ca);
    if (!got.pair) { setMsg(dvMsg, "dv.noPair", true); return; }
    var model = DV.read({ windows: windowsOf(got.pair), vol24: num(got.pair.volume && got.pair.volume.h24) });
    if (!model.ok) { setMsg(dvMsg, model.error, true); return; }
    last.dv = model;
    remember(ca, { divergence: model });
    renderDivergence(model);
    setMsg(dvMsg, "dv.done", false, { n: model.read, t: clock() });
  }
  function renderDivergence(m) {
    if (!dvOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr><td>" + esc(t("mx.w." + r.key)) + "</td><td>" + esc(pctFmt(r.change)) + "</td>" +
        "<td>" + esc(r.flow === null ? "—" : r.flow + "%") + "</td>" +
        "<td>" + esc(r.surge === null ? "—" : r.surge + "×") + "</td><td>" + esc(t("dv.t." + r.type)) + "</td></tr>";
    }).join("");
    dvOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("dv.top"), t("dv.t." + m.type) + " · " + t("mx.w." + m.top.key)) +
        kv(t("s.score"), String(m.score)) +
        kv(t("s.band"), t("dv.band." + m.band)) +
      "</div>" +
      meter(t("dv.pressure"), Math.abs(m.score), m.band === "bullish" ? "safe" : m.band === "bearish" ? "danger" : "caution") +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("mx.window")) + "</th><th>" + esc(t("mx.change")) + "</th><th>" + esc(t("mx.flow")) + "</th>" +
        "<th>" + esc(t("mx.surge")) + "</th><th>" + esc(t("dv.type")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="l12-note">' + esc(t("dv.legend")) + "</p>" +
      noteList(m.notes);
  }
  chipRow(dvChips, function (ca) { if (dvInput) dvInput.value = ca; readDivergence(ca); });
  if (dvForm) dvForm.addEventListener("submit", function (e) { e.preventDefault(); readDivergence(String(dvInput.value || "").trim()); });

  /* =====================================================================
     🤖 7 · BOT FOOTPRINT ESTIMATOR
     ===================================================================== */
  var boForm = $("boForm"), boInput = $("boInput"), boChips = $("boChips"), boMsg = $("boMsg"), boOut = $("boOut");

  async function readBots(ca) {
    if (!isCa(ca)) { setMsg(boMsg, "x.badCa", true); return; }
    setMsg(boMsg, "x.loading");
    if (boOut) boOut.innerHTML = "";
    var got = await dexPair(ca);
    if (!got.pair || !got.pair.pairAddress) { setMsg(boMsg, "bo.noPair", true); return; }
    var trades = await gtTrades(got.pair.pairAddress);
    if (!trades.length) { setMsg(boMsg, "bo.noFeed", true); return; }
    var model = BT.estimate({ trades: trades });
    if (!model.ok) { setMsg(boMsg, model.error, true); return; }
    last.bt = model;
    remember(ca, { bots: model });
    renderBots(model);
    setMsg(boMsg, "bo.done", false, { n: model.n, t: clock() });
  }
  function renderBots(m) {
    if (!boOut) return;
    boOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("bo.n"), String(m.n)) +
        kv(t("bo.span"), m.span === null ? "—" : nFmt(m.span) + "s") +
        kv(t("bo.gap"), m.medianGap === null ? "—" : m.medianGap + "s") +
        kv(t("bo.sub2"), m.sub2 === null ? "—" : m.sub2 + "%") +
        kv(t("bo.cv"), m.cv === null ? "—" : String(m.cv)) +
        kv(t("bo.modal"), m.modalPct + "%") +
      "</div>" +
      meter(t("s.score"), m.score, m.band === "bots" ? "danger" : m.band === "mixed" ? "caution" : "safe") +
      '<div class="l12-kv">' + kv(t("s.band"), t("bo.band." + m.band)) + "</div>" +
      '<p class="l12-note">' + esc(t("bo.legend")) + "</p>" +
      noteList(m.notes);
  }
  chipRow(boChips, function (ca) { if (boInput) boInput.value = ca; readBots(ca); });
  if (boForm) boForm.addEventListener("submit", function (e) { e.preventDefault(); readBots(String(boInput.value || "").trim()); });

  /* =====================================================================
     🏆 8 · PEER MARKET-CAP BENCHMARK
     ===================================================================== */
  var prForm = $("prForm"), prInput = $("prInput"), prChips = $("prChips"), prMsg = $("prMsg"), prOut = $("prOut");

  function metricFrom(dex, addr) {
    if (!dex || !Array.isArray(dex.pairs)) return null;
    var pair = null, bestLiq = -1;
    dex.pairs.forEach(function (p) {
      if (!p || p.chainId !== "solana") return;
      if (!p.baseToken || String(p.baseToken.address) !== String(addr)) return;
      var liq = p.liquidity ? num(p.liquidity.usd) : null;
      if (!pair || (liq || 0) > bestLiq) { pair = p; bestLiq = liq || 0; }
    });
    if (!pair) return null;
    return {
      sym: pair.baseToken.symbol,
      mcap: num(pair.marketCap) !== null ? num(pair.marketCap) : num(pair.fdv),
      liq: pair.liquidity ? num(pair.liquidity.usd) : null,
      vol24: pair.volume ? num(pair.volume.h24) : null
    };
  }

  async function readPeers(ca) {
    if (!isCa(ca)) { setMsg(prMsg, "x.badCa", true); return; }
    setMsg(prMsg, "x.loading");
    if (prOut) prOut.innerHTML = "";
    var addrs = [ca];
    PEERS.forEach(function (p) { if (p[1] !== ca && addrs.indexOf(p[1]) === -1) addrs.push(p[1]); });
    var dex = null;
    try { dex = await getJson(DEX + addrs.join(","), 16000); } catch (e) { dex = null; }
    if (!dex) { setMsg(prMsg, "pr.noFeed", true); return; }
    var target = metricFrom(dex, ca);
    if (!target) target = await gtMetrics(ca);
    if (!target) { setMsg(prMsg, "pr.noTarget", true); return; }
    var peers = [];
    PEERS.forEach(function (p) {
      if (p[1] === ca) return;
      var m = metricFrom(dex, p[1]);
      if (m) peers.push(m);
    });
    var model = PR.bench({ target: target, peers: peers });
    if (!model.ok) { setMsg(prMsg, model.error, true); return; }
    last.pr = model;
    remember(ca, { peers: model });
    renderPeers(model);
    setMsg(prMsg, "pr.done", false, { n: model.peers.length, t: clock() });
  }
  function renderPeers(m) {
    if (!prOut) return;
    var rows = m.peers.map(function (r) {
      return "<tr><td>" + esc(r.sym) + "</td><td>" + esc(usd(r.mcap)) + "</td><td>" + esc(usd(r.liq)) + "</td>" +
        "<td>" + esc(usd(r.vol24)) + "</td><td>" + esc(r.liqPct + "%") + "</td>" +
        "<td>" + esc(r.volPct === null ? "—" : r.volPct + "%") + "</td></tr>";
    }).join("");
    prOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("pr.selfLiq"), m.target.liqPct + "%") +
        kv(t("pr.selfVol"), m.target.volPct === null ? "—" : m.target.volPct + "%") +
        kv(t("pr.medianLiq"), m.medianLiq === null ? "—" : m.medianLiq + "%") +
        kv(t("pr.medianVol"), m.medianVol === null ? "—" : m.medianVol + "%") +
        kv(t("pr.pct"), m.pct + "%") +
        kv(t("s.band"), t("pr.band." + m.band)) +
      "</div>" +
      meter(t("pr.pct"), m.pct, m.band === "top" ? "safe" : m.band === "above" ? "safe" : m.band === "below" ? "caution" : "danger") +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("pr.peer")) + "</th><th>" + esc(t("s.mcap")) + "</th><th>" + esc(t("s.liq")) + "</th>" +
        "<th>" + esc(t("s.vol24")) + "</th><th>" + esc(t("pr.liqMcap")) + "</th><th>" + esc(t("pr.volMcap")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="l12-note">' + esc(t("pr.legend")) + "</p>" +
      noteList(m.notes);
  }
  chipRow(prChips, function (ca) { if (prInput) prInput.value = ca; readPeers(ca); });
  if (prForm) prForm.addEventListener("submit", function (e) { e.preventDefault(); readPeers(String(prInput.value || "").trim()); });

  /* =====================================================================
     ⛽ 9 · NET ROI AFTER SLIPPAGE & FEES
     ===================================================================== */
  var nrForm = $("nrForm"), nrInput = $("nrInput"), nrChips = $("nrChips"),
    nrInvest = $("nrInvest"), nrTarget = $("nrTarget"), nrPriority = $("nrPriority"),
    nrMsg = $("nrMsg"), nrOut = $("nrOut");
  var nrPair = null, nrSolUsd = null;

  async function readNetRoi(ca) {
    if (!isCa(ca)) { setMsg(nrMsg, "x.badCa", true); return; }
    setMsg(nrMsg, "x.loading");
    var got = await dexPair(ca);
    if (!got.pair) { setMsg(nrMsg, "nr.noPair", true); return; }
    nrPair = got.pair;
    if (nrSolUsd === null) {
      var sol = await dexPair(SOL_MINT);
      nrSolUsd = sol.pair ? num(sol.pair.priceUsd) : null;
    }
    var px = num(nrPair.priceUsd);
    if (px !== null && nrTarget && !nrTarget.value) nrTarget.value = px;
    renderNetRoi();
  }
  function renderNetRoi() {
    if (!nrOut || !nrPair) return;
    var invest = num(nrInvest && nrInvest.value);
    var target = num(nrTarget && nrTarget.value);
    var prioritySol = num(nrPriority && nrPriority.value);
    var entry = num(nrPair.priceUsd);
    var liq = nrPair.liquidity ? num(nrPair.liquidity.usd) : null;
    var model = NR.plan({
      invest: invest, entry: entry, target: target, liq: liq,
      prioritySol: prioritySol === null ? 0.0005 : prioritySol,
      solUsd: nrSolUsd
    });
    if (!model.ok) {
      setMsg(nrMsg, "nr.need", true);
      nrOut.innerHTML = "";
      return;
    }
    last.nr = model;
    nrOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("nr.invest"), usd(model.invest)) +
        kv(t("nr.entry"), priceFmt(model.entry)) +
        kv(t("nr.target"), priceFmt(model.target)) +
        kv(t("nr.tokens"), nFmt(model.tokens)) +
        kv(t("nr.impact"), model.impactPct + "%") +
        kv(t("nr.fees"), usd(model.feesUsd)) +
        kv(t("nr.priority"), model.priorityUsd === null ? "—" : usd(model.priorityUsd)) +
        kv(t("nr.gross"), pctFmt(model.grossPct)) +
        kv(t("nr.net"), usd(model.net)) +
        kv(t("nr.netPct"), pctFmt(model.netPct)) +
        kv(t("nr.breakeven"), priceFmt(model.breakeven)) +
      "</div>" +
      '<p class="l18-verdict"><span class="l16-badge is-' + (model.band === "strong" || model.band === "ok" ? "safe" : model.band === "thin" ? "caution" : "danger") + '">' +
        esc(t("nr.band." + model.band)) + "</span> " + esc(t("nr.drag") + " " + model.drag + "%") + "</p>" +
      meter(t("nr.netPct"), Math.max(0, Math.min(100, model.netPct)), model.netPct >= 10 ? "safe" : model.netPct >= 0 ? "caution" : "danger") +
      '<p class="l12-note">' + esc(t("nr.legend")) + "</p>" +
      noteList(model.notes);
    setMsg(nrMsg, "nr.done", false, { t: clock() });
  }
  chipRow(nrChips, function (ca) { if (nrInput) nrInput.value = ca; readNetRoi(ca); });
  if (nrForm) nrForm.addEventListener("submit", function (e) { e.preventDefault(); readNetRoi(String(nrInput.value || "").trim()); });
  [nrInvest, nrTarget, nrPriority].forEach(function (el) {
    if (el) el.addEventListener("input", function () { if (nrPair) renderNetRoi(); });
  });

  /* =====================================================================
     ✅ 10 · PRE-TRADE 8-POINT GATE
     ===================================================================== */
  var pgForm = $("pgForm"), pgInput = $("pgInput"), pgChips = $("pgChips"), pgMsg = $("pgMsg"), pgOut = $("pgOut");

  async function readGate(ca) {
    if (!isCa(ca)) { setMsg(pgMsg, "x.badCa", true); return; }
    setMsg(pgMsg, "x.loading");
    if (pgOut) pgOut.innerHTML = "";
    var jobs = await Promise.allSettled([
      getJson(DEX + encodeURIComponent(ca), 14000),
      getJsonRetry(RUG + encodeURIComponent(ca) + "/report", 16000)
    ]);
    var dex = jobs[0].status === "fulfilled" ? jobs[0].value : null;
    var rug = jobs[1].status === "fulfilled" ? jobs[1].value : null;
    var pair = bestPair(dex);
    if (!pair && !rug) { setMsg(pgMsg, "pg.noFeed", true); return; }
    var liq = pair && pair.liquidity ? num(pair.liquidity.usd) : null;
    var depth = liq !== null ? PH.assess({ liq: liq, vol24: pair && pair.volume ? num(pair.volume.h24) : null }) : null;
    var div = null;
    if (pair) {
      var d = DV.read({ windows: windowsOf(pair), vol24: num(pair.volume && pair.volume.h24) });
      if (d.ok) div = d.score;
    }
    var t22 = token2022Of(rug);
    var model = PG.gate({
      mintAuthority: rug && rug.token ? !!rug.token.mintAuthority : null,
      freezeAuthority: rug && rug.token ? !!rug.token.freezeAuthority : null,
      lpLockedPct: lpLockOf(rug),
      top10Pct: top10Of(rug),
      bundlePct: bundleOf(rug),
      organic: organicOf(pair),
      token2022: t22.token2022,
      t22Risk: t22.risk,
      impact1000: depth && depth.ok ? depth.impact1000 : null,
      divergence: div
    });
    if (!model.ok) { setMsg(pgMsg, model.error, true); return; }
    if (!rug) model.notes.unshift({ key: "pg.nNoRug" });
    last.pg = model;
    remember(ca, { gate: model });
    renderGate(model);
    setMsg(pgMsg, "pg.done", false, { t: clock() });
  }
  function renderGate(m) {
    if (!pgOut) return;
    var rows = m.rows.map(function (r) {
      var val = r.value === null ? "—" : (String(r.value).indexOf("pg.") === 0 ? t(r.value) : String(r.value));
      return '<div class="l18-grow"><b>' + esc(t(r.key)) + "</b><span>" + badge(r.state) + "</span><em>" + esc(val) + "</em></div>";
    }).join("");
    var tone = m.verdict === "clear" ? "safe" : m.verdict === "caution" ? "caution" : m.verdict === "blocked" ? "danger" : "unknown";
    pgOut.innerHTML =
      '<div class="l18-gate-head"><span class="l16-badge ' + (tone === "unknown" ? "" : "is-" + tone) + '">' +
        esc(t("pg.v." + m.verdict)) + '</span><b>' + esc(m.score) + "<small>/100</small></b></div>" +
      '<div class="l12-kv">' +
        kv(t("pg.pass"), String(m.pass)) + kv(t("pg.warn"), String(m.warn)) +
        kv(t("pg.fail"), String(m.fail)) + kv(t("pg.unknown"), String(m.unknown)) +
      "</div>" +
      '<div class="l18-gate">' + rows + "</div>" +
      '<p class="l12-note">' + esc(t("pg.legend")) + "</p>" +
      noteList(m.notes);
  }
  chipRow(pgChips, function (ca) { if (pgInput) pgInput.value = ca; readGate(ca); });
  if (pgForm) pgForm.addEventListener("submit", function (e) { e.preventDefault(); readGate(String(pgInput.value || "").trim()); });

  /* ---------- a language change repaints what is already on screen ---------- */
  if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
    window.AutoCatI18n.onChange(function () {
      try { if (last.mx) renderMatrix(last.mx); } catch (e) { /* */ }
      try { if (last.ve) renderVesting(last.ve); } catch (e) { /* */ }
      try { if (last.ws) renderWhaleSell(last.ws); } catch (e) { /* */ }
      try { if (last.ph) renderPool(last.ph); } catch (e) { /* */ }
      try { if (last.cc) renderCopycat(last.cc); } catch (e) { /* */ }
      try { if (last.dv) renderDivergence(last.dv); } catch (e) { /* */ }
      try { if (last.bt) renderBots(last.bt); } catch (e) { /* */ }
      try { if (last.pr) renderPeers(last.pr); } catch (e) { /* */ }
      try { if (last.nr) renderNetRoi(); } catch (e) { /* */ }
      try { if (last.pg) renderGate(last.pg); } catch (e) { /* */ }
    });
  }

  /* the scanner hands every Live 18 desk the CA it last scanned */
  window.AutoCatLive18 = {
    onScan: function (ca) {
      if (!ca) return;
      [mxInput, veInput, wsInput, phInput, ccInput, dvInput, boInput, prInput, nrInput, pgInput].forEach(function (el) {
        if (el && !el.value) el.value = ca;
      });
    },
    matrix: readMatrix,
    vesting: readVesting,
    sells: readWhaleSell,
    pool: readPool,
    clones: readCopycat,
    divergence: readDivergence,
    bots: readBots,
    peers: readPeers,
    netRoi: readNetRoi,
    gate: readGate
  };
})();
/* <<< live18-dom */

