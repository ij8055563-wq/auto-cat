/* =====================================================================
   AutoCat — the LIVE14 desks.

   This file used to sit inline in index.html (about 54 KB of it). On
   2026-12-08 it moved out so a phone paints the first screen without
   parsing it: index.html loads it only when its section comes near the
   viewport (see the LAZY DESKS loader at the end of the page). The code
   below is unchanged.
   ===================================================================== */
/* =====================================================================
   💎 Live 14 — five more paid-grade desks, pure math (core, no DOM)

   • Float breakdown    RugCheck top holders + pool accounts → LP / burn /
                        dev / whales / retail shares and the real float
   • Cost basis         a holder's own swaps → weighted average entry, the
                        holding period and the live P&L on that bag
   • Slippage curve     real pool reserves → x*y=k price impact for
                        1/5/10/25/50 SOL buys and sells, both ways
   • Whale overlap      two mints' top holders → the wallets that hold both
   • Rug radar          liquidity, tape imbalance, authorities, dev bag and
                        LP protection → five checks and one 0–100 risk

   Every input is a shape a free public feed really returns; nothing here
   invents a number. A missing feed is an error key, never a zero.
   ===================================================================== */

/* >>> live14-float-core */
window.AutoCatFloat = (function () {
  "use strict";

  /* addresses the chain treats as gone. The system program account is the
     classic burn target; the incinerator is the other one. */
  var BURN = {
    "11111111111111111111111111111111": 1,
    "1nc1nerator11111111111111111111111111111111": 1,
    "dead111111111111111111111111111111111111111": 1,
    "burn1111111111111111111111111111111111111111": 1
  };
  var POOL_TYPE = /amm|pool|dlmm|market|liquidity|vault|farm|position/i;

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

  /* every account that is a pool or a pool vault: RugCheck lists the market
     keys and the two liquidity accounts, and knownAccounts names the rest. */
  function poolSet(x) {
    var out = {};
    ((x.markets) || []).forEach(function (m) {
      if (!m) return;
      out[m.pubkey] = 1;
      if (m.liquidityAAccount && m.liquidityAAccount.owner) out[m.liquidityAAccount.owner] = 1;
      if (m.liquidityBAccount && m.liquidityBAccount.owner) out[m.liquidityBAccount.owner] = 1;
    });
    var known = x.knownAccounts || {};
    Object.keys(known).forEach(function (a) {
      var k = known[a] || {};
      var type = String(k.type || "");
      var name = String(k.name || "");
      if (POOL_TYPE.test(type) || POOL_TYPE.test(name)) out[a] = 1;
    });
    return out;
  }

  /* x = {
       supply (UI tokens), priceUsd, marketCap, totalHolders,
       creator, creatorPct (the creator's whole bag, % of supply),
       topHolders: [{ owner|address, pct, uiAmount, insider }],
       markets: [...], knownAccounts: { addr: { name, type } }
     }
     The holder list is the top N (RugCheck returns 20/100); everything the
     list does not name is retail and is counted as the remainder. */
  function breakdown(x) {
    x = x || {};
    var supply = num(x.supply);
    var rows = (Array.isArray(x.topHolders) ? x.topHolders : []).filter(function (h) {
      return h && (h.owner || h.address) && num(h.pct) !== null && num(h.pct) > 0;
    });
    if (!rows.length) return { ok: false, error: "fl.noHolders" };

    var pools = poolSet(x);
    var creator = x.creator ? String(x.creator) : null;
    var sums = { lp: 0, burn: 0, dev: 0, whale: 0 };
    var counts = { lp: 0, burn: 0, dev: 0, whale: 0 };
    var top10 = 0, nonPool = 0, insider = 0, known = 0, devEntry = 0;
    var seen = {};

    rows.forEach(function (h) {
      var owner = String(h.owner || h.address);
      var pct = num(h.pct);
      if (pct === null) return;
      if (seen[owner]) { seen[owner] += pct; } else { seen[owner] = pct; }
    });

    Object.keys(seen).forEach(function (owner) {
      var pct = seen[owner];
      if (BURN[owner]) { sums.burn += pct; counts.burn += 1; return; }
      if (pools[owner]) { sums.lp += pct; counts.lp += 1; return; }
      nonPool += 1;
      known += 1;
      if (nonPool <= 10) top10 += pct;
      if (creator && owner === creator) { devEntry += pct; counts.dev += 1; return; }
      sums.whale += pct;
      counts.whale += 1;
    });

    /* insider flag lives on the raw rows, not the merged owner map */
    rows.forEach(function (h) {
      if (h.insider === true) {
        var owner = String(h.owner || h.address);
        if (!BURN[owner] && !pools[owner]) insider += num(h.pct) || 0;
      }
    });

    var givenDev = num(x.creatorPct);
    var dev = Math.max(devEntry, givenDev === null ? 0 : givenDev);
    var lp = sums.lp, burn = sums.burn, whale = sums.whale;
    var used = lp + burn + dev + whale;
    var retail = round(Math.max(0, 100 - used), 3);
    var over = used > 100.05;

    function bucket(key, pct, count) {
      return {
        key: key,
        pct: round(Math.max(0, pct), 3),
        amount: supply > 0 ? round(supply * Math.max(0, pct) / 100, 0) : null,
        count: count
      };
    }
    var buckets = [
      bucket("fl.bucketLp", lp, counts.lp),
      bucket("fl.bucketBurn", burn, counts.burn),
      bucket("fl.bucketDev", dev, counts.dev),
      bucket("fl.bucketWhale", whale, counts.whale),
      bucket("fl.bucketRetail", retail, null)
    ];

    var floatPct = round(Math.max(0, 100 - lp - burn), 3);
    var effective = round(Math.max(0, floatPct - dev), 3);
    var price = num(x.priceUsd);
    var mc = num(x.marketCap);
    if (mc === null && price !== null && supply !== null) mc = price * supply;

    var notes = [];
    if (counts.lp) notes.push({ key: "fl.nPool", vars: { n: counts.lp, v: round(lp, 2) } });
    else notes.push({ key: "fl.nNoPool" });
    if (counts.burn) notes.push({ key: "fl.nBurn", vars: { v: round(burn, 2) } });
    if (dev > 0) notes.push({ key: "fl.nDev", vars: { v: round(dev, 2) } });
    if (counts.whale) notes.push({ key: "fl.nWhale", vars: { v: round(whale, 2), n: counts.whale } });
    notes.push({ key: "fl.nRetail", vars: { v: retail } });
    if (top10 >= 30) notes.push({ key: "fl.nTop10", vars: { v: round(top10, 1) } });
    if (insider >= 5) notes.push({ key: "fl.nInsider", vars: { v: round(insider, 1) } });
    if (over) notes.push({ key: "fl.nOver" });
    if (rows.length <= 20) notes.push({ key: "fl.nList", vars: { n: rows.length } });

    return {
      ok: true,
      supply: supply,
      priceUsd: price,
      marketCap: mc,
      floatPct: floatPct,
      effectivePct: effective,
      floatUsd: mc !== null ? round(mc * floatPct / 100, 0) : null,
      effectiveUsd: mc !== null ? round(mc * effective / 100, 0) : null,
      lpPct: round(lp, 3),
      burnPct: round(burn, 3),
      devPct: round(dev, 3),
      whalePct: round(whale, 3),
      retailPct: retail,
      top10: round(top10, 2),
      insider: round(insider, 2),
      holders: num(x.totalHolders),
      listed: rows.length,
      buckets: buckets,
      notes: notes
    };
  }

  return { breakdown: breakdown, pools: poolSet, num: num, round: round };
})();
/* <<< live14-float-core */

/* >>> live14-cost-core */
window.AutoCatCostBasis = (function () {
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

  /* Weighted average cost on one wallet's own swaps.
     Buys add tokens and dollars; a sell takes tokens out at the running
     average, so the cost that is left is what the remaining bag cost and
     the realised part is booked separately. */
  function wallet(owner, list, priceUsd, bag, meta) {
    var rows = (Array.isArray(list) ? list : []).filter(function (t) {
      return t && (t.side === "buy" || t.side === "sell") && num(t.tokens) > 0;
    }).slice();
    rows.sort(function (a, b) { return (num(a.time) || 0) - (num(b.time) || 0); });

    var tokens = 0, cost = 0, realized = 0, bought = 0, sold = 0;
    var first = null, last = null, used = 0;
    rows.forEach(function (t) {
      var qty = num(t.tokens);
      var usd = num(t.usd);
      var when = num(t.time);
      if (qty === null || !(qty > 0)) return;
      if (t.side === "buy") {
        if (usd === null || usd < 0) return;       /* no dollars, no cost basis */
        tokens += qty;
        cost += usd;
        bought += qty;
        used += 1;
        if (when !== null) {
          if (first === null || when < first) first = when;
          if (last === null || when > last) last = when;
        }
      } else {
        if (!(tokens > 0)) return;
        var qtyOut = Math.min(qty, tokens);
        var unit = cost / tokens;
        cost -= qtyOut * unit;
        tokens -= qtyOut;
        sold += qtyOut;
        used += 1;
        if (usd !== null) realized += usd - qtyOut * unit;
        if (when !== null) {
          if (first === null || when < first) first = when;
          if (last === null || when > last) last = when;
        }
      }
    });

    var avg = tokens > 0 && cost > 0 ? cost / tokens : null;
    var pnlPct = avg !== null && priceUsd > 0 ? round((priceUsd / avg - 1) * 100, 1) : null;
    var open = bag !== null && bag > 0 ? bag : tokens;
    var complete = !!(meta && meta.complete);
    /* the list holds the top holders' shares; a bag larger than the swaps
       we could read means older buys sit outside the window */
    var partial = !complete || (bag !== null && bag > 0 && bag > tokens * 1.02);
    /* a partial cost basis prices only the swaps we read, so it is never
       multiplied by the whole bag: that would print a made-up dollar P&L */
    var openPnl = !partial && avg !== null && priceUsd > 0 ? (priceUsd - avg) * open : null;

    return {
      owner: owner,
      status: used ? "ok" : "noTrades",
      bag: open === 0 ? 0 : round(open, 0),
      tokens: round(tokens, 0),
      bought: round(bought, 0),
      sold: round(sold, 0),
      avgCost: avg === null ? null : Number(avg.toPrecision(6)),
      pnlPct: pnlPct,
      pnlUsd: openPnl === null ? null : round(openPnl + realized, 2),
      unrealized: openPnl === null ? null : round(openPnl, 2),
      realized: partial ? null : round(realized, 2),
      valueUsd: priceUsd > 0 && open > 0 ? round(open * priceUsd, 2) : null,
      holdMs: first !== null && last !== null ? Math.max(0, last - first) : null,
      firstBuy: first,
      lastTrade: last,
      trades: used,
      partial: partial
    };
  }

  /* x = {
       priceUsd,
       holders: [{ owner|address, pct, amount }],
       trades: { owner: [{ side, tokens, usd, time }] },
       scanned: { owner: { sigs, complete } }
     } */
  function track(x) {
    x = x || {};
    var price = num(x.priceUsd);
    var holders = (Array.isArray(x.holders) ? x.holders : []).filter(function (h) {
      return h && (h.owner || h.address);
    });
    if (!holders.length) return { ok: false, error: "cb.none" };
    if (!(price > 0)) return { ok: false, error: "cb.noPrice" };

    var trades = x.trades || {}, scanned = x.scanned || {};
    var rows = [], tracked = 0, withPnl = 0, total = 0, sumPct = 0, weighted = 0;
    holders.forEach(function (h) {
      var owner = String(h.owner || h.address);
      var bag = num(h.amount);
      var meta = scanned[owner] || null;
      var r = wallet(owner, trades[owner], price, bag, meta);
      r.pct = num(h.pct) === null ? null : round(num(h.pct), 3);
      r.scanned = meta ? num(meta.sigs) : null;
      rows.push(r);
      if (r.status === "ok" && r.avgCost !== null) {
        tracked += 1;
        if (r.pnlUsd !== null) { total += r.pnlUsd; withPnl += 1; }
        if (r.pnlPct !== null && !r.partial) {
          var w = bag !== null && bag > 0 ? bag : 1;
          sumPct += r.pnlPct * w;
          weighted += w;
        }
      }
    });

    var out = {
      ok: tracked > 0,
      price: price,
      rows: rows,
      tracked: tracked,
      held: holders.length,
      coverage: round(tracked / holders.length * 100, 0),
      totalPnlUsd: withPnl ? round(total, 2) : null,
      avgPnlPct: weighted > 0 ? round(sumPct / weighted, 1) : null
    };
    if (!tracked) out.error = "cb.noTrades";
    return out;
  }

  return { track: track, wallet: wallet, num: num, round: round };
})();
/* <<< live14-cost-core */

/* >>> live14-slippage-core */
window.AutoCatSlippageCurve = (function () {
  "use strict";

  var SIZES = [1, 5, 10, 25, 50];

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

  /* x = { base (token reserve), quote (SOL reserve), quoteUsd, priceUsd,
           feePct, sizes }
     One constant-product pool, measured in SOL not dollars: a 5 SOL order is
     5 SOL against a reserve that is also SOL, so the impact is unit-free. */
  function curve(x) {
    x = x || {};
    var base = num(x.base), quote = num(x.quote);
    var fee = num(x.feePct);
    if (fee === null || fee < 0 || fee > 10) fee = 0.25;
    if (!(base > 0) || !(quote > 0)) return { ok: false, error: "st.noPool" };

    var spot = quote / base;                       /* quote per token */
    var priceUsd = num(x.priceUsd);
    var quoteUsd = num(x.quoteUsd);
    if (quoteUsd === null && priceUsd !== null && spot > 0) quoteUsd = priceUsd / spot;
    if (quoteUsd === null || !(quoteUsd > 0)) quoteUsd = 1;
    var feeFrac = fee / 100;

    function buy(size) {
      var dx = size * (1 - feeFrac);
      var out = base - (base * quote) / (quote + dx);
      if (!(out > 0)) return { tokens: 0, px: null, impact: null };
      var px = (size * quoteUsd) / out;            /* USD paid per token */
      var spotUsd = spot * quoteUsd;
      return {
        tokens: out,
        px: px,
        impact: spotUsd > 0 ? (px / spotUsd - 1) * 100 : null
      };
    }
    function sell(size) {
      var tokens = spot > 0 ? size / spot : 0;     /* tokens sold for `size` SOL at spot */
      if (!(tokens > 0) || tokens >= base) return { quote: 0, px: null, impact: null };
      var dy = (quote * tokens) / (base + tokens) * (1 - feeFrac);
      if (!(dy > 0)) return { quote: 0, px: null, impact: null };
      var px = (dy * quoteUsd) / tokens;
      var spotUsd = spot * quoteUsd;
      return {
        quote: dy,
        px: px,
        impact: spotUsd > 0 ? (1 - px / spotUsd) * 100 : null
      };
    }

    var sizes = (Array.isArray(x.sizes) && x.sizes.length ? x.sizes : SIZES).map(num).filter(function (s) {
      return s !== null && s > 0;
    });
    if (!sizes.length) sizes = SIZES.slice();

    var rows = sizes.map(function (s) {
      var b = buy(s), sl = sell(s);
      return {
        size: s,
        buyTokens: round(b.tokens, 0),
        buyPx: b.px === null ? null : Number(b.px.toPrecision(6)),
        buyImpact: round(b.impact, 2),
        sellQuote: round(sl.quote, 4),
        sellPx: sl.px === null ? null : Number(sl.px.toPrecision(6)),
        sellImpact: round(sl.impact, 2)
      };
    });

    var maxSafe = null;
    rows.forEach(function (r) {
      if (r.buyImpact !== null && r.buyImpact < 2) maxSafe = r.size;
    });
    var worstBuy = rows.reduce(function (a, r) {
      return r.buyImpact !== null && (a === null || r.buyImpact > a) ? r.buyImpact : a;
    }, null);
    var worstSell = rows.reduce(function (a, r) {
      return r.sellImpact !== null && (a === null || r.sellImpact > a) ? r.sellImpact : a;
    }, null);
    var spotUsd = spot * quoteUsd;

    var notes = [];
    if (maxSafe === null) notes.push({ key: "st.nThin", vars: { v: round(rows[0] ? rows[0].buyImpact : 0, 2) } });
    else notes.push({ key: "st.nSafe", vars: { v: maxSafe } });
    if (quoteUsd === 1 && priceUsd === null) notes.push({ key: "st.nUsd" });

    return {
      ok: true,
      base: base,
      quote: quote,
      spot: Number(spot.toPrecision(8)),
      spotUsd: Number((spotUsd || 0).toPrecision(6)),
      quoteUsd: Number(quoteUsd.toPrecision(6)),
      priceUsd: priceUsd,
      fee: fee,
      poolUsd: round((base * spotUsd) + (quote * quoteUsd), 0),
      rows: rows,
      maxSafe: maxSafe,
      worstBuy: worstBuy,
      worstSell: worstSell,
      notes: notes
    };
  }

  return { curve: curve, SIZES: SIZES, num: num, round: round };
})();
/* <<< live14-slippage-core */

/* >>> live14-overlap-core */
window.AutoCatOverlap = (function () {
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
  function clean(holders) {
    var out = {}, order = [];
    (Array.isArray(holders) ? holders : []).forEach(function (h) {
      var a = h && String(h.owner || h.address || "");
      var p = h ? num(h.pct) : null;
      if (!a || p === null || p <= 0) return;
      if (out[a] === undefined) { out[a] = p; order.push(a); }
      else out[a] += p;
    });
    return { map: out, order: order };
  }

  /* x = { a: { sym, holders }, b: { sym, holders } } */
  function overlap(x) {
    x = x || {};
    var A = clean(x.a && x.a.holders), B = clean(x.b && x.b.holders);
    if (!A.order.length) return { ok: false, error: "ov.noA" };
    if (!B.order.length) return { ok: false, error: "ov.noB" };

    var common = [], sharedA = 0, sharedB = 0, bothPct = 0;
    A.order.forEach(function (owner) {
      if (B.map[owner] === undefined) return;
      var aPct = A.map[owner], bPct = B.map[owner];
      sharedA += aPct;
      sharedB += bPct;
      bothPct += Math.min(aPct, bPct);
      common.push({ owner: owner, aPct: round(aPct, 3), bPct: round(bPct, 3), sum: round(aPct + bPct, 3) });
    });
    common.sort(function (p, q) { return q.sum - p.sum; });

    var aSym = (x.a && x.a.sym) || "A";
    var bSym = (x.b && x.b.sym) || "B";
    var score = round(common.length / A.order.length * 100, 0);
    var notes = [];
    if (!common.length) notes.push({ key: "ov.nNone" });
    else notes.push({ key: "ov.nShared", vars: { a: aSym, b: bSym, v: round(sharedA, 2) } });
    if (B.order.length) notes.push({ key: "ov.nDepth", vars: { n: A.order.length, m: B.order.length } });

    return {
      ok: true,
      aSym: aSym,
      bSym: bSym,
      aCount: A.order.length,
      bCount: B.order.length,
      count: common.length,
      common: common.slice(0, 20),
      sharedA: round(sharedA, 3),
      sharedB: round(sharedB, 3),
      bothPct: round(bothPct, 3),
      score: score === null ? 0 : score,
      notes: notes
    };
  }

  return { overlap: overlap, num: num, round: round };
})();
/* <<< live14-overlap-core */

/* >>> live14-radar-core */
window.AutoCatRugRadar = (function () {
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

  /* x = {
       liq, mcap, fdv,
       txns: { h1:{buys,sells}, h6:{...}, h24:{...} },
       mintAuth, freezeAuth,           booleans, true = still live
       creatorPct, top10, lpLocked (%), holders
     }
     Five checks, each one of safe / warn / danger, never a silent pass:
     a feed that did not answer is "warn — unknown", not a green light. */
  function warn(x) {
    x = x || {};
    var checks = [];
    var hasTape = false;
    ["h1", "h6", "h24"].forEach(function (w) {
      var t = x.txns && x.txns[w];
      if (t && (num(t.buys) !== null || num(t.sells) !== null)) hasTape = true;
    });
    var hasFeed = num(x.liq) !== null || hasTape ||
      typeof x.mintAuth === "boolean" || typeof x.freezeAuth === "boolean" ||
      num(x.creatorPct) !== null || num(x.lpLocked) !== null;
    if (!hasFeed) return { ok: false, error: "rr.noData" };

    /* 1. liquidity against market cap */
    var liq = num(x.liq);
    var mc = num(x.mcap) !== null ? num(x.mcap) : num(x.fdv);
    var ratio = liq !== null && mc !== null && mc > 0 ? round(liq / mc * 100, 2) : null;
    checks.push({
      key: "rr.c1",
      status: ratio === null ? "warn" : ratio >= 3 ? "safe" : ratio >= 0.5 ? "warn" : "danger",
      value: ratio,
      unit: "%"
    });

    /* 2. sell pressure on the shortest window with real trade count */
    var win = null, tape = null;
    ["h1", "h6", "h24"].forEach(function (w) {
      if (win) return;
      var t = x.txns && x.txns[w];
      var b = t ? num(t.buys) : null, s = t ? num(t.sells) : null;
      if (b === null || s === null) return;
      if (b + s >= 10) { win = w; tape = { buys: b, sells: s, total: b + s }; }
    });
    var sellShare = tape ? round(tape.sells / tape.total * 100, 1) : null;
    checks.push({
      key: "rr.c2",
      status: sellShare === null ? "warn" : sellShare <= 50 ? "safe" : sellShare <= 60 ? "warn" : "danger",
      value: sellShare,
      unit: "%",
      window: win,
      buys: tape ? tape.buys : null,
      sells: tape ? tape.sells : null
    });

    /* 3. authorities: a live mint can print supply, a live freeze can lock bags */
    var mint = x.mintAuth === true, freeze = x.freezeAuth === true;
    checks.push({
      key: "rr.c3",
      status: mint ? "danger" : freeze ? "warn" : x.mintAuth === false && x.freezeAuth === false ? "safe" : "warn",
      value: (mint ? 1 : 0) + (freeze ? 1 : 0),
      unit: ""
    });

    /* 4. the creator's bag against supply */
    var dev = num(x.creatorPct);
    checks.push({
      key: "rr.c4",
      status: dev === null ? "warn" : dev >= 10 ? "danger" : dev >= 3 ? "warn" : "safe",
      value: dev,
      unit: "%"
    });

    /* 5. LP lock / burn */
    var lp = num(x.lpLocked);
    checks.push({
      key: "rr.c5",
      status: lp === null ? "warn" : lp >= 90 ? "safe" : lp >= 50 ? "warn" : "danger",
      value: lp,
      unit: "%"
    });

    var danger = 0, caution = 0, score = 0;
    checks.forEach(function (c) {
      if (c.status === "danger") { danger += 1; score += 100; }
      else if (c.status === "warn") { caution += 1; score += 45; }
    });
    var risk = Math.round(score / checks.length);
    var grade = danger > 0 || risk >= 60 ? "danger" : caution > 0 || risk >= 25 ? "caution" : "safe";

    var notes = [];
    if (danger) notes.push({ key: "rr.nDanger", vars: { n: danger } });
    else if (caution) notes.push({ key: "rr.nCaution", vars: { n: caution } });
    else notes.push({ key: "rr.nSafe" });
    if (tape) notes.push({ key: "rr.nTape", vars: { n: tape.total, w: win } });
    else notes.push({ key: "rr.nNoTape" });
    if (num(x.top10) !== null && num(x.top10) >= 40) notes.push({ key: "rr.nTop10", vars: { v: x.top10 } });
    if (num(x.holders) !== null && num(x.holders) < 100) notes.push({ key: "rr.nFewHolders", vars: { n: x.holders } });
    notes.push({ key: "rr.nModel" });

    return {
      ok: true,
      grade: grade,
      risk: risk,
      danger: danger,
      caution: caution,
      safe: checks.length - danger - caution,
      checks: checks,
      liqMcap: ratio,
      sellShare: sellShare,
      notes: notes
    };
  }

  return { warn: warn, num: num, round: round };
})();
/* <<< live14-radar-core */

/* >>> live14-dom */
(function () {
  "use strict";

  var F = window.AutoCatFloat, CB = window.AutoCatCostBasis, SC = window.AutoCatSlippageCurve,
    OV = window.AutoCatOverlap, RR = window.AutoCatRugRadar;
  if (!F || !CB || !SC || !OV || !RR) return;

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
    var a = Math.abs(v);
    var sign = v < 0 ? "−" : "";
    if (a >= 1) return sign + "$" + a.toFixed(a >= 100 ? 2 : 3);
    if (a >= 0.0001) return sign + "$" + a.toFixed(8).replace(/0+$/, "").replace(/\.$/, "");
    return sign + "$" + a.toExponential(2);
  }
  function pctFmt(n, d) {
    var v = num(n);
    if (v === null) return "—";
    return (v > 0 ? "+" : "") + v.toFixed(d === undefined ? 2 : d) + "%";
  }
  function tokens(n) {
    var v = num(n);
    if (v === null) return "—";
    if (v >= 1e12) return (v / 1e12).toFixed(2) + "T";
    if (v >= 1e9) return (v / 1e9).toFixed(2) + "B";
    if (v >= 1e6) return (v / 1e6).toFixed(2) + "M";
    if (v >= 1e3) return (v / 1e3).toFixed(1) + "K";
    return v.toFixed(v < 10 ? 2 : 0);
  }
  function shortAddr(a) { var s = String(a || ""); return s.length > 10 ? s.slice(0, 4) + "…" + s.slice(-4) : s; }
  function acct(a) { return '<a href="https://solscan.io/account/' + esc(a) + '" target="_blank" rel="noopener noreferrer">' + esc(shortAddr(a)) + "</a>"; }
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
  function setMsg(el, key, err, vars) {
    if (!el) return;
    el.textContent = t(key, vars);
    el.className = "scan-msg" + (err ? " err" : "");
  }
  function bandClass(band) {
    return band === "danger" || band === "high" || band === "risky" ? "down"
      : band === "caution" || band === "mid" || band === "warn" ? "" : "up";
  }
  function holdFmt(ms) {
    if (ms === null || !isFinite(ms)) return "—";
    var h = ms / 3600000;
    if (h < 1) return t("cb.m", { n: Math.max(1, Math.round(ms / 60000)) });
    if (h < 48) return t("cb.h", { n: Math.round(h) });
    return t("cb.d", { n: Math.round(h / 24) });
  }

  var last = { fl: null, cb: null, st: null, ov: null, rr: null };
  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var RUG = "https://api.rugcheck.xyz/v1/tokens/";
  var BONK = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
  var SOLMINT = "So11111111111111111111111111111111111111112";
  var COINS = [
    ["AUTOCAT", "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump"],
    ["BONK", BONK],
    ["WIF", "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],
    ["POPCAT", "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr"],
    ["TRUMP", "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN"],
    ["FARTCOIN", "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump"],
    ["PNUT", "2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump"],
    ["JUP", "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN"]
  ];
  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  function isCa(s) { return B58.test(String(s || "").trim()); }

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

  function supplyOf(rug) {
    if (!rug || !rug.token) return null;
    var raw = num(rug.token.supply), dec = num(rug.token.decimals);
    if (raw === null) return null;
    return raw / Math.pow(10, dec === null ? 0 : dec);
  }
  function creatorPctOf(rug) {
    var raw = num(rug && rug.creatorBalance), sup = num(rug && rug.token && rug.token.supply);
    if (raw === null || !(sup > 0)) return null;
    return raw / sup * 100;
  }

  /* The token's reserves, oriented token-first, from the deepest SOL pool:
     a 5 SOL order only means five SOL against a SOL reserve, so a USDC or
     stable-quoted pool is not used for the curve. */
  function reservesOf(rug, dex, ca, priceUsd) {
    var best = null;
    ((rug && rug.markets) || []).forEach(function (m) {
      var lp = m && m.lp;
      if (!lp) return;
      var b = num(lp.base), q = num(lp.quote);
      if (!(b > 0) || !(q > 0)) return;
      var token, sol, quoteUsd;
      if (String(lp.baseMint || "") === SOLMINT && String(lp.quoteMint || "") === ca) { token = q; sol = b; quoteUsd = num(lp.basePrice); }
      else if (String(lp.quoteMint || "") === SOLMINT && String(lp.baseMint || "") === ca) { token = b; sol = q; quoteUsd = num(lp.quotePrice); }
      else return;
      if (!(quoteUsd > 0) && priceUsd > 0 && token > 0) quoteUsd = priceUsd * token / sol;
      var usd = (num(lp.baseUSD) || 0) + (num(lp.quoteUSD) || 0);
      if (!best || usd > best.usd) {
        best = { token: token, sol: sol, quoteUsd: quoteUsd, usd: usd, pair: m.pubkey, lockedPct: num(lp.lpLockedPct), lpMint: lp.lpMint };
      }
    });
    if (!best && dex && window.AutoCatAlerts) {
      var pairs = ((dex && dex.pairs) || []).filter(function (x) {
        var q = x && x.quoteToken && x.quoteToken.address;
        return q === SOLMINT && num(x.priceNative) > 0;
      }).sort(function (x, y) { return (num(y.liquidity && y.liquidity.usd) || 0) - (num(x.liquidity && x.liquidity.usd) || 0); });
      var p = pairs[0];
      var liq = p && p.liquidity;
      if (liq && num(liq.base) > 0 && num(liq.quote) > 0) {
        var baseIsToken = String((p.baseToken && p.baseToken.address) || "") === ca;
        var tk = baseIsToken ? num(liq.base) : num(liq.quote);
        var qt = baseIsToken ? num(liq.quote) : num(liq.base);
        var qp = num(p.priceNative) > 0 && priceUsd > 0 ? priceUsd / num(p.priceNative) : null;
        best = { token: tk, sol: qt, quoteUsd: qp, usd: num(liq.usd), pair: p.pairAddress, lockedPct: null, lpMint: null };
      }
    }
    return best;
  }

  /* =====================================================================
     🌊 REAL FLOAT & HOLDER BREAKDOWN
     ===================================================================== */
  var flForm = $("flForm"), flInput = $("flInput"), flOut = $("flOut"), flMsg = $("flMsg"), flChips = $("flChips");
  var FL_COLORS = { "fl.bucketLp": "#5b8cff", "fl.bucketBurn": "#8b8b9e", "fl.bucketDev": "#ff9d9d", "fl.bucketWhale": "#ffd66e", "fl.bucketRetail": "#14f195" };

  async function readFloat(ca) {
    if (!isCa(ca)) { setMsg(flMsg, "x.badCa", true); return; }
    setMsg(flMsg, "x.loading", false);
    if (flOut) flOut.innerHTML = "";
    var rug = null, dex = null;
    try { rug = await getJson(RUG + encodeURIComponent(ca) + "/report", 14000); } catch (e) { rug = null; }
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    if (!rug) { setMsg(flMsg, "x.fail", true); return; }
    var snap = window.AutoCatAlerts ? window.AutoCatAlerts.snap(dex) : null;
    var model = F.breakdown({
      supply: supplyOf(rug),
      priceUsd: snap ? snap.price : null,
      marketCap: snap ? snap.mc : null,
      totalHolders: rug.totalHolders,
      creator: rug.creator,
      creatorPct: creatorPctOf(rug),
      topHolders: rug.topHolders,
      markets: rug.markets,
      knownAccounts: rug.knownAccounts
    });
    if (!model.ok) { setMsg(flMsg, model.error, true); return; }
    last.fl = { model: model, sym: (rug.tokenMeta && rug.tokenMeta.symbol) || (snap && snap.sym) || shortAddr(ca) };
    renderFloat(last.fl.model, last.fl.sym);
    setMsg(flMsg, "fl.done", false, { n: last.fl.sym });
  }

  function renderFloat(m, sym) {
    if (!flOut) return;
    var bar = m.buckets.map(function (b) {
      if (!(b.pct > 0)) return "";
      return '<i style="width:' + b.pct + "%;background:" + FL_COLORS[b.key] + '" title="' + esc(t(b.key)) + " " + b.pct + '%"></i>';
    }).join("");
    var legend = m.buckets.map(function (b) {
      return '<span><b style="background:' + FL_COLORS[b.key] + '"></b>' + esc(t(b.key)) + " " + b.pct.toFixed(2) + "%</span>";
    }).join("");
    var notes = (m.notes || []).map(function (n) { return "<li>" + esc(t(n.key, n.vars || {})) + "</li>"; }).join("");
    flOut.innerHTML =
      '<div class="l14-stack" role="img" aria-label="' + esc(t("fl.stackAria")) + '">' + bar + "</div>" +
      '<div class="l14-legend">' + legend + "</div>" +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("fl.float")) + "</span><b>" + m.floatPct + "%</b></div>" +
        "<div><span>" + esc(t("fl.effective")) + "</span><b>" + m.effectivePct + "%</b></div>" +
        "<div><span>" + esc(t("fl.floatUsd")) + "</span><b>" + usd(m.floatUsd) + "</b></div>" +
        "<div><span>" + esc(t("fl.top10")) + "</span><b>" + m.top10 + "%</b></div>" +
        "<div><span>" + esc(t("fl.insiders")) + "</span><b>" + m.insider + "%</b></div>" +
        "<div><span>" + esc(t("fl.holders")) + "</span><b>" + (m.holders === null ? "—" : m.holders) + "</b></div>" +
        "<div><span>" + esc(t("fl.supply")) + "</span><b>" + tokens(m.supply) + "</b></div>" +
        "<div><span>" + esc(t("fl.mcap")) + "</span><b>" + usd(m.marketCap) + "</b></div>" +
      "</div>" +
      (notes ? '<ul class="l12-review">' + notes + "</ul>" : "");
  }

  if (flForm) {
    flForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readFloat(String(flInput.value || "").trim());
    });
    chipRow(flChips, function (ca) { flInput.value = ca; readFloat(ca); });
  }

  /* =====================================================================
     🎯 WHALE ENTRY & COST-BASIS TRACKER
     ===================================================================== */
  var cbForm = $("cbForm"), cbInput = $("cbInput"), cbOut = $("cbOut"), cbMsg = $("cbMsg"), cbChips = $("cbChips");

  function swapFromTx(tx, mint, owner, quoteUsd) {
    var meta = tx && tx.meta;
    if (!meta) return null;
    var pre = 0, post = 0;
    (meta.preTokenBalances || []).forEach(function (b) {
      if (b && b.mint === mint && b.owner === owner) pre += (b.uiTokenAmount && num(b.uiTokenAmount.uiAmount)) || 0;
    });
    (meta.postTokenBalances || []).forEach(function (b) {
      if (b && b.mint === mint && b.owner === owner) post += (b.uiTokenAmount && num(b.uiTokenAmount.uiAmount)) || 0;
    });
    var delta = post - pre;
    if (!delta) return null;
    var keys = ((tx.transaction && tx.transaction.message && tx.transaction.message.accountKeys) || []).map(function (k) {
      return typeof k === "string" ? k : k.pubkey;
    });
    var i = keys.indexOf(owner);
    if (i < 0) return null;
    var sol = (((meta.postBalances || [])[i] || 0) - ((meta.preBalances || [])[i] || 0)) / 1e9;
    if (Math.abs(sol) < 0.0005 || !(quoteUsd > 0)) return null;
    return {
      side: delta > 0 ? "buy" : "sell",
      tokens: Math.abs(delta),
      usd: Math.abs(sol) * quoteUsd,
      time: tx.blockTime ? tx.blockTime * 1000 : null
    };
  }

  async function readCost(ca) {
    if (!isCa(ca)) { setMsg(cbMsg, "x.badCa", true); return; }
    if (!window.AutoCatChain) { setMsg(cbMsg, "x.fail", true); return; }
    setMsg(cbMsg, "x.loading", false);
    if (cbOut) cbOut.innerHTML = "";
    var rug = null, dex = null;
    try { rug = await getJson(RUG + encodeURIComponent(ca) + "/report", 14000); } catch (e) { rug = null; }
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    if (!rug) { setMsg(cbMsg, "x.fail", true); return; }
    var snap = window.AutoCatAlerts ? window.AutoCatAlerts.snap(dex) : null;
    if (!snap || !(snap.price > 0)) { setMsg(cbMsg, "cb.noPrice", true); return; }
    var price = snap.price;
    /* dollars per SOL from a SOL-quoted pair, so a USDC pair never prices a
       SOL leg as if it were a dollar */
    var solPair = ((dex && dex.pairs) || []).filter(function (x) {
      return x && x.quoteToken && x.quoteToken.address === SOLMINT && num(x.priceNative) > 0;
    })[0];
    var quoteUsd = solPair ? price / num(solPair.priceNative) : (reservesOf(rug, dex, ca, price) || {}).quoteUsd || null;
    var pools = F.pools(rug);
    var holders = ((rug.topHolders) || []).filter(function (h) {
      var a = String((h && (h.owner || h.address)) || "");
      return a && !pools[a] && h.pct > 0;
    }).slice(0, 3).map(function (h) {
      return { owner: String(h.owner || h.address), pct: num(h.pct), amount: num(h.uiAmount) };
    });
    if (!holders.length) { setMsg(cbMsg, "cb.none", true); return; }

    var trades = {}, scanned = {};
    for (var w = 0; w < holders.length; w += 1) {
      var owner = holders[w].owner;
      var sigs = null;
      try { sigs = await window.AutoCatChain.call("getSignaturesForAddress", [owner, { limit: 100 }], 9000); }
      catch (e) { sigs = null; }
      if (!Array.isArray(sigs)) { scanned[owner] = { sigs: 0, complete: false }; continue; }
      scanned[owner] = { sigs: sigs.length, complete: sigs.length < 100 };
      var picks = sigs.slice(0, 12), list = [];
      for (var i = 0; i < picks.length; i += 4) {
        var batch = picks.slice(i, i + 4);
        var got = await Promise.all(batch.map(async function (s) {
          try {
            var tx = await window.AutoCatChain.call("getTransaction",
              [s.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 2, commitment: "confirmed" }], 9000);
            return swapFromTx(tx, ca, owner, quoteUsd);
          } catch (e) { return null; }
        }));
        got.forEach(function (g) { if (g) list.push(g); });
      }
      trades[owner] = list;
    }

    var model = CB.track({ priceUsd: price, holders: holders, trades: trades, scanned: scanned });
    last.cb = { model: model, sym: snap.sym || shortAddr(ca) };
    renderCost(model, last.cb.sym);
    if (model.ok) setMsg(cbMsg, "cb.done", false, { n: model.tracked });
    else setMsg(cbMsg, "cb.noTrades", true);
  }

  function renderCost(m, sym) {
    if (!cbOut) return;
    var rows = (m.rows || []).map(function (r) {
      var pnl = r.pnlPct === null ? "—" : pctFmt(r.pnlPct, 1);
      var cls = r.pnlPct === null ? "" : r.pnlPct >= 0 ? "up" : "down";
      return "<tr>" +
        "<td>" + acct(r.owner) + (r.partial && r.status === "ok" ? ' <em class="l14-tag">' + esc(t("cb.partial")) + "</em>" : "") + "</td>" +
        "<td>" + (r.pct === null ? "—" : r.pct.toFixed(2) + "%") + "</td>" +
        "<td>" + (r.status === "noTrades" ? "—" : priceFmt(r.avgCost)) + "</td>" +
        "<td>" + priceFmt(m.price) + "</td>" +
        '<td class="' + cls + '">' + pnl + "</td>" +
        "<td>" + (r.valueUsd === null ? "—" : usd(r.valueUsd)) + "</td>" +
        "<td>" + (r.realized ? usd(r.realized) : "—") + "</td>" +
        "<td>" + holdFmt(r.holdMs) + "</td>" +
        "</tr>";
    }).join("");
    var notes = [];
    if (m.tracked === 0) notes.push(t("cb.nNoSwaps"));
    else {
      if (m.totalPnlUsd === null) notes.push(t("cb.nSummaryNo", { n: m.tracked, a: m.held }));
      else notes.push(t("cb.nSummary", { n: m.tracked, a: m.held, v: usd(m.totalPnlUsd) }));
      if (m.coverage < 100) notes.push(t("cb.nCoverage", { v: m.coverage }));
      notes.push(t("cb.nWindow"));
    }
    cbOut.innerHTML =
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("cb.tracked")) + "</span><b>" + m.tracked + "/" + m.held + "</b></div>" +
        "<div><span>" + esc(t("cb.avgPnl")) + "</span><b>" + (m.avgPnlPct === null ? "—" : pctFmt(m.avgPnlPct, 1)) + "</b></div>" +
        "<div><span>" + esc(t("cb.totalPnl")) + "</span><b>" + usd(m.totalPnlUsd) + "</b></div>" +
        "<div><span>" + esc(t("cb.price")) + "</span><b>" + priceFmt(m.price) + "</b></div>" +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("cb.holder")) + "</th><th>" + esc(t("g.pct")) + "</th><th>" + esc(t("cb.avgCost")) + "</th>" +
        "<th>" + esc(t("cb.nowPx")) + "</th><th>" + esc(t("cb.pnl")) + "</th><th>" + esc(t("cb.value")) + "</th>" +
        "<th>" + esc(t("cb.realized")) + "</th><th>" + esc(t("cb.hold")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      (notes.length ? '<ul class="l12-review">' + notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" : "");
  }

  if (cbForm) {
    cbForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readCost(String(cbInput.value || "").trim());
    });
    chipRow(cbChips, function (ca) { cbInput.value = ca; readCost(ca); });
  }

  /* =====================================================================
     ⚖️ ORDER-SIZE SLIPPAGE CURVE
     ===================================================================== */
  var stForm = $("stForm"), stInput = $("stInput"), stOut = $("stOut"), stMsg = $("stMsg"), stChips = $("stChips");

  async function readCurve(ca) {
    if (!isCa(ca)) { setMsg(stMsg, "x.badCa", true); return; }
    setMsg(stMsg, "x.loading", false);
    if (stOut) stOut.innerHTML = "";
    var rug = null, dex = null;
    try { rug = await getJson(RUG + encodeURIComponent(ca) + "/report", 14000); } catch (e) { rug = null; }
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    var snap = window.AutoCatAlerts ? window.AutoCatAlerts.snap(dex) : null;
    var price = snap ? snap.price : null;
    var pool = reservesOf(rug, dex, ca, price);
    if (!pool) { setMsg(stMsg, "st.noPool", true); return; }
    var model = SC.curve({
      base: pool.token, quote: pool.sol, quoteUsd: pool.quoteUsd,
      priceUsd: price, feePct: 0.25
    });
    if (!model.ok) { setMsg(stMsg, model.error, true); return; }
    last.st = { model: model, sym: (snap && snap.sym) || shortAddr(ca) };
    renderCurve(model, last.st.sym);
    setMsg(stMsg, "st.done", false, { n: last.st.sym });
  }

  function renderCurve(m, sym) {
    if (!stOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr>" +
        "<td>" + r.size + " SOL</td>" +
        "<td>" + tokens(r.buyTokens) + "</td>" +
        "<td>" + priceFmt(r.buyPx) + "</td>" +
        '<td class="' + (r.buyImpact >= 2 ? "down" : r.buyImpact === null ? "" : "up") + '">' + pctFmt(r.buyImpact, 2) + "</td>" +
        "<td>" + (r.sellQuote === null ? "—" : r.sellQuote.toFixed(3) + " SOL") + "</td>" +
        "<td>" + priceFmt(r.sellPx) + "</td>" +
        '<td class="' + (r.sellImpact >= 2 ? "down" : r.sellImpact === null ? "" : "up") + '">' + (r.sellImpact === null ? "—" : "−" + r.sellImpact.toFixed(2) + "%") + "</td>" +
        "</tr>";
    }).join("");
    var notes = (m.notes || []).map(function (n) { return "<li>" + esc(t(n.key, n.vars || {})) + "</li>"; }).join("");
    stOut.innerHTML =
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("st.spot")) + "</span><b>" + priceFmt(m.spotUsd) + "</b></div>" +
        "<div><span>" + esc(t("st.pool")) + "</span><b>" + usd(m.poolUsd) + "</b></div>" +
        "<div><span>" + esc(t("st.fee")) + "</span><b>" + m.fee + "%</b></div>" +
        "<div><span>" + esc(t("st.maxSafe")) + "</span><b>" + (m.maxSafe === null ? "—" : m.maxSafe + " SOL") + "</b></div>" +
        "<div><span>" + esc(t("st.worst")) + "</span><b>" + (m.worstBuy === null ? "—" : "+" + m.worstBuy + "%") + "</b></div>" +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("st.size")) + "</th><th>" + esc(t("st.buyTokens")) + "</th><th>" + esc(t("st.buyPx")) + "</th>" +
        "<th>" + esc(t("st.buyImpact")) + "</th><th>" + esc(t("st.sellOut")) + "</th><th>" + esc(t("st.sellPx")) + "</th><th>" + esc(t("st.sellImpact")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="l13-sub">' + esc(t("st.note", { n: sym })) + "</p>" +
      (notes ? '<ul class="l12-review">' + notes + "</ul>" : "");
  }

  if (stForm) {
    stForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readCurve(String(stInput.value || "").trim());
    });
    chipRow(stChips, function (ca) { stInput.value = ca; readCurve(ca); });
  }

  /* =====================================================================
     🔗 CROSS-TOKEN WHALE OVERLAP
     ===================================================================== */
  var ovForm = $("ovForm"), ovInput = $("ovInput"), ovCompare = $("ovCompare"),
    ovOut = $("ovOut"), ovMsg = $("ovMsg"), ovChips = $("ovChips");

  function holdersOf(rug) {
    var pools = F.pools(rug);
    return ((rug && rug.topHolders) || []).filter(function (h) {
      var a = String((h && (h.owner || h.address)) || "");
      return a && !pools[a] && num(h.pct) > 0;
    }).map(function (h) {
      return { owner: String(h.owner || h.address), pct: num(h.pct), insider: h.insider === true };
    });
  }
  function symOf(rug, ca) {
    return (rug && rug.tokenMeta && rug.tokenMeta.symbol) || shortAddr(ca);
  }

  async function readOverlap(ca, compare) {
    if (!isCa(ca)) { setMsg(ovMsg, "x.badCa", true); return; }
    var b = isCa(compare) ? String(compare).trim() : BONK;
    setMsg(ovMsg, "x.loading", false);
    if (ovOut) ovOut.innerHTML = "";
    var ra = null, rb = null;
    try { ra = await getJson(RUG + encodeURIComponent(ca) + "/report", 14000); } catch (e) { ra = null; }
    try { rb = await getJson(RUG + encodeURIComponent(b) + "/report", 14000); } catch (e) { rb = null; }
    if (!ra) { setMsg(ovMsg, "x.fail", true); return; }
    if (!rb) { setMsg(ovMsg, "ov.noB", true); return; }
    var model = OV.overlap({
      a: { sym: symOf(ra, ca), holders: holdersOf(ra) },
      b: { sym: symOf(rb, b), holders: holdersOf(rb) }
    });
    if (!model.ok) { setMsg(ovMsg, model.error, true); return; }
    last.ov = { model: model };
    renderOverlap(model);
    setMsg(ovMsg, "ov.done", false, { n: model.count });
  }

  function renderOverlap(m) {
    if (!ovOut) return;
    var rows = m.common.map(function (c) {
      return "<tr>" +
        "<td>" + acct(c.owner) + "</td>" +
        "<td>" + c.aPct.toFixed(3) + "%</td>" +
        "<td>" + c.bPct.toFixed(3) + "%</td>" +
        "<td>" + c.sum.toFixed(3) + "%</td>" +
        "<td>" + Math.min(c.aPct, c.bPct).toFixed(3) + "%</td>" +
        "</tr>";
    }).join("");
    var notes = (m.notes || []).map(function (n) { return "<li>" + esc(t(n.key, n.vars || {})) + "</li>"; }).join("");
    ovOut.innerHTML =
      '<div class="l12-score"><b class="' + (m.score >= 30 ? "down" : "up") + '">' + m.count + "</b><div><span>" +
        esc(t("ov.common")) + " · " + esc(m.aSym) + " × " + esc(m.bSym) + "</span><em>" + esc(t("ov.score", { v: m.score })) + "</em></div></div>" +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("ov.sharedA")) + "</span><b>" + m.sharedA + "%</b></div>" +
        "<div><span>" + esc(t("ov.sharedB")) + "</span><b>" + m.sharedB + "%</b></div>" +
        "<div><span>" + esc(t("ov.bothPct")) + "</span><b>" + m.bothPct + "%</b></div>" +
        "<div><span>" + esc(t("ov.aHolders")) + "</span><b>" + m.aCount + "</b></div>" +
        "<div><span>" + esc(t("ov.bHolders")) + "</span><b>" + m.bCount + "</b></div>" +
      "</div>" +
      (m.common.length ?
        '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
          "<th>" + esc(t("ov.wallet")) + "</th><th>" + esc(m.aSym) + "</th><th>" + esc(m.bSym) + "</th>" +
          "<th>" + esc(t("ov.sum")) + "</th><th>" + esc(t("ov.min")) + "</th>" +
        "</tr></thead><tbody>" + rows + "</tbody></table></div>"
        : '<div class="l12-empty">' + esc(t("ov.none")) + "</div>") +
      (notes ? '<ul class="l12-review">' + notes + "</ul>" : "");
  }

  if (ovForm) {
    ovForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readOverlap(String(ovInput.value || "").trim(), String(ovCompare.value || "").trim());
    });
    chipRow(ovChips, function (ca) { ovInput.value = ca; readOverlap(ca, String(ovCompare.value || "").trim()); });
  }

  /* =====================================================================
     🛡️ LIVE RUG-PULL EARLY WARNING RADAR
     ===================================================================== */
  var rrForm = $("rrForm"), rrInput = $("rrInput"), rrOut = $("rrOut"), rrMsg = $("rrMsg"), rrChips = $("rrChips");
  var BURN_ADDRS = { "11111111111111111111111111111111": 1, "1nc1nerator11111111111111111111111111111111": 1 };

  function lpLockedOf(rug) {
    var total = 0, locked = 0;
    ((rug && rug.markets) || []).forEach(function (m) {
      var lp = m && m.lp;
      if (!lp) return;
      var size = num(lp.lpTotalSupply);
      if (!(size > 0)) return;
      var pct = num(lp.lpLockedPct);
      if (BURN_ADDRS[String(lp.lpMint || "")]) pct = 100;
      if (pct === null) return;
      total += size;
      locked += size * pct / 100;
    });
    return total > 0 ? locked / total * 100 : null;
  }

  async function readRadar(ca) {
    if (!isCa(ca)) { setMsg(rrMsg, "x.badCa", true); return; }
    setMsg(rrMsg, "x.loading", false);
    if (rrOut) rrOut.innerHTML = "";
    var rug = null, dex = null;
    try { rug = await getJson(RUG + encodeURIComponent(ca) + "/report", 14000); } catch (e) { rug = null; }
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    if (!rug && !dex) { setMsg(rrMsg, "x.fail", true); return; }
    var snap = window.AutoCatAlerts ? window.AutoCatAlerts.snap(dex) : null;
    var pair = dex && window.AutoCatAlerts ? window.AutoCatAlerts.bestPair(dex) : null;
    /* every pool counts, not just the deepest one: a token with a dozen
       pools holds more exit liquidity than DexScreener's best pair shows */
    var liq = rug && num(rug.totalMarketLiquidity) !== null ? num(rug.totalMarketLiquidity)
      : (snap && snap.liq !== null ? snap.liq : null);
    var model = RR.warn({
      liq: liq,
      mcap: snap ? snap.mc : null,
      fdv: snap ? snap.fdv : null,
      txns: pair ? pair.txns : null,
      mintAuth: rug ? !!(rug.mintAuthority || (rug.token && rug.token.mintAuthority)) : null,
      freezeAuth: rug ? !!(rug.freezeAuthority || (rug.token && rug.token.freezeAuthority)) : null,
      creatorPct: rug ? creatorPctOf(rug) : null,
      lpLocked: rug ? lpLockedOf(rug) : null,
      top10: rug ? (function () {
        var bed = F.breakdown({
          supply: supplyOf(rug), creatorPct: creatorPctOf(rug), creator: rug.creator,
          topHolders: rug.topHolders, markets: rug.markets, knownAccounts: rug.knownAccounts
        });
        return bed.ok ? bed.top10 : null;
      })() : null,
      holders: rug ? num(rug.totalHolders) : null
    });
    if (!model.ok) { setMsg(rrMsg, model.error, true); return; }
    last.rr = { model: model, sym: (snap && snap.sym) || symOf(rug, ca) };
    renderRadar(model, last.rr.sym);
    setMsg(rrMsg, "rr.done", false, { n: last.rr.sym });
  }

  function checkValue(c) {
    if (c.key === "rr.c1") return c.value === null ? t("rr.unknown") : c.value + "% " + t("rr.ofMcap");
    if (c.key === "rr.c2") return c.value === null ? t("rr.unknown") : c.value + "% " + t("rr.sells") + (c.window ? " · " + c.window : "");
    if (c.key === "rr.c3") return c.value === 0 ? t("rr.none") : t("rr.live", { n: c.value });
    if (c.key === "rr.c4") return c.value === null ? t("rr.unknown") : c.value.toFixed(2) + "% " + t("rr.ofSupply");
    return c.value === null ? t("rr.unknown") : c.value.toFixed(0) + "% " + t("rr.locked");
  }

  function renderRadar(m, sym) {
    if (!rrOut) return;
    var gradeKey = m.grade === "danger" ? "rr.danger" : m.grade === "caution" ? "rr.caution" : "rr.safe";
    var checks = m.checks.map(function (c) {
      var cls = c.status === "danger" ? "is-danger" : c.status === "warn" ? "is-warn" : "is-safe";
      var statusKey = c.status === "danger" ? "rr.bad" : c.status === "warn" ? "rr.warn" : "rr.ok";
      return '<div class="l14-check">' +
        '<b class="' + cls + '">' + esc(t(statusKey)) + "</b>" +
        "<span>" + esc(t(c.key)) + "</span>" +
        "<em>" + esc(checkValue(c)) + "</em>" +
        "</div>";
    }).join("");
    var notes = (m.notes || []).map(function (n) { return "<li>" + esc(t(n.key, n.vars || {})) + "</li>"; }).join("");
    rrOut.innerHTML =
      '<div class="l12-score"><b class="' + bandClass(m.grade) + '">' + m.risk + "</b><div><span>" + esc(t("rr.risk")) +
        "</span><em>" + esc(t(gradeKey)) + " · " + esc(sym) + "</em></div></div>" +
      '<div class="l12-bar"><i style="width:' + m.risk + '%"></i></div>' +
      '<div class="l14-checks">' + checks + "</div>" +
      (notes ? '<ul class="l12-review">' + notes + "</ul>" : "") +
      '<p class="l13-sub">' + esc(t("rr.note")) + "</p>";
  }

  if (rrForm) {
    rrForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readRadar(String(rrInput.value || "").trim());
    });
    chipRow(rrChips, function (ca) { rrInput.value = ca; readRadar(ca); });
  }

  /* each desk keeps its last result so a language change repaints it */
  if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
    window.AutoCatI18n.onChange(function () {
      try { if (last.fl) renderFloat(last.fl.model, last.fl.sym); } catch (e) { /* */ }
      try { if (last.cb) renderCost(last.cb.model, last.cb.sym); } catch (e) { /* */ }
      try { if (last.st) renderCurve(last.st.model, last.st.sym); } catch (e) { /* */ }
      try { if (last.ov) renderOverlap(last.ov.model); } catch (e) { /* */ }
      try { if (last.rr) renderRadar(last.rr.model, last.rr.sym); } catch (e) { /* */ }
    });
  }

  /* the scanner feeds every new desk the same CA it last scanned */
  window.AutoCatLive14 = {
    onScan: function (ca) {
      if (!ca) return;
      [[flInput], [cbInput], [stInput], [ovInput], [rrInput]].forEach(function (pair) {
        var el = pair[0];
        if (el && !el.value) el.value = ca;
      });
    },
    float: readFloat,
    cost: readCost,
    curve: readCurve,
    overlap: readOverlap,
    radar: readRadar,
    reserves: reservesOf
  };
})();
/* <<< live14-dom */

