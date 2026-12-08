/* =====================================================================
   AutoCat — the LIVE17 desks.

   This file used to sit inline in index.html (about 79 KB of it). On
   2026-12-08 it moved out so a phone paints the first screen without
   parsing it: index.html loads it only when its section comes near the
   viewport (see the LAZY DESKS loader at the end of the page). The code
   below is unchanged.
   ===================================================================== */
/* =====================================================================
   LIVE 17 — ten more paid-grade desks, still free and still read-only

   Every core below is a pure function: it takes the shape the free feed
   really returns and hands back numbers, bands and translation keys. A
   feed that stays silent leaves the value null and names the reason —
   never a made-up zero, and never a "safe" verdict on a failed read.
   ===================================================================== */

/* >>> live17-priority-core */
window.AutoCatPriority = (function () {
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

  /* linear-interpolated percentile over an ascending list */
  function pct(list, p) {
    if (!list.length) return null;
    if (list.length === 1) return list[0];
    var i = (list.length - 1) * p;
    var lo = Math.floor(i), hi = Math.ceil(i);
    if (lo === hi) return list[lo];
    return list[lo] + (list[hi] - list[lo]) * (i - lo);
  }

  /* x = { fees: [{ slot, prioritizationFee }], samples: [{ numTransactions,
     numSlots, samplePeriodSecs }], cu }
     Fees come back in micro-lamports per compute unit, so a 200k-CU transfer
     costs fee × cu / 1e6 lamports. TPS is only what the samples themselves
     carry: transactions over slots × their sample period. */
  function assess(x) {
    x = x || {};
    var cu = num(x.cu);
    if (cu === null || cu <= 0) cu = 200000;

    var fees = [];
    (Array.isArray(x.fees) ? x.fees : []).forEach(function (f) {
      var v = num(f && f.prioritizationFee);
      if (v !== null && v >= 0) fees.push(v);
    });
    if (!fees.length) return { ok: false, error: "pf.noFees" };
    fees.sort(function (a, b) { return a - b; });

    var p50 = pct(fees, 0.5), p75 = pct(fees, 0.75), p90 = pct(fees, 0.9),
      p99 = pct(fees, 0.99), top = fees[fees.length - 1];

    var samples = Array.isArray(x.samples) ? x.samples : [];
    var tx = 0, secs = 0, used = 0;
    samples.forEach(function (s) {
      var t = num(s && s.numTransactions), sl = num(s && s.numSlots), per = num(s && s.samplePeriodSecs);
      if (t === null || sl === null || per === null || t < 0 || sl <= 0 || per <= 0) return;
      /* numTransactions is the whole sample window, so the rate divides by
         samplePeriodSecs alone; numSlots only proves the window is real. */
      tx += t; secs += per; used += 1;
    });
    var tps = secs > 0 ? round(tx / secs, 0) : null;

    var band = tps === null ? "unknown" : tps >= 3000 ? "congested" : tps >= 2000 ? "busy" : tps >= 900 ? "normal" : "quiet";
    var advice = tps === null ? "pf.aUnknown" : tps >= 3000 ? "pf.aCongested" : tps >= 2000 ? "pf.aBusy" : tps >= 900 ? "pf.aNormal" : "pf.aQuiet";

    function solOf(fee) { return fee === null ? null : round(fee * cu / 1e6 / 1e9, 8); }
    var tiers = [
      { key: "normal", fee: round(p50, 0), sol: solOf(p50) },
      { key: "fast", fee: round(p75, 0), sol: solOf(p75) },
      { key: "turbo", fee: round(p90, 0), sol: solOf(p90) }
    ];

    var notes = [];
    if (tps === null) notes.push({ key: "pf.nNoSamples" });
    if (fees.length < 8) notes.push({ key: "pf.nFew", vars: { n: fees.length } });
    if (p50 !== null && top !== null && p50 > 0 && top > p50 * 25 && top > 50000) {
      notes.push({ key: "pf.nSpike", vars: { v: Math.round(top) } });
    }
    if (p90 !== null && p90 < 1000) notes.push({ key: "pf.nCheap" });
    if (top !== null && top === 0) notes.push({ key: "pf.nZero" });

    return {
      ok: true,
      read: fees.length,
      samplesRead: used,
      cu: cu,
      tps: tps,
      band: band,
      advice: advice,
      p50: round(p50, 0),
      p75: round(p75, 0),
      p90: round(p90, 0),
      p99: round(p99, 0),
      top: round(top, 0),
      tiers: tiers,
      notes: notes
    };
  }

  return { assess: assess, pct: pct, num: num };
})();
/* <<< live17-priority-core */

/* >>> live17-cluster-core */
window.AutoCatCluster = (function () {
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

  /* x = { wallets: [{ addr, pct, firstSeen }], windowSec, minWallets }
     firstSeen is the block time of a wallet's oldest readable signature —
     when the wallet started touching the chain at all. Wallets that began
     inside the same short window are grouped; the group's share of supply
     is the warning. A wallet with no readable signature is counted as
     unread, never folded into a cluster. */
  function detect(x) {
    x = x || {};
    var windowSec = num(x.windowSec);
    if (windowSec === null || windowSec <= 0) windowSec = 90;
    var minWallets = num(x.minWallets);
    if (minWallets === null || minWallets < 2) minWallets = 3;

    var wallets = [], unread = 0, unreadPct = 0, totalPct = 0;
    (Array.isArray(x.wallets) ? x.wallets : []).forEach(function (w) {
      if (!w) return;
      var p = num(w.pct);
      if (p === null || p <= 0) return;
      totalPct += p;
      var f = num(w.firstSeen);
      if (f === null) { unread += 1; unreadPct += p; return; }
      wallets.push({ addr: w.addr ? String(w.addr) : "", pct: p, firstSeen: f });
    });
    if (!wallets.length) {
      return { ok: false, error: unread ? "ac.noTimes" : "ac.none", unread: unread };
    }

    wallets.sort(function (a, b) { return a.firstSeen - b.firstSeen || b.pct - a.pct; });

    var groups = [], cur = null;
    wallets.forEach(function (w) {
      if (!cur || w.firstSeen - cur.start > windowSec * 1000) {
        cur = { start: w.firstSeen, end: w.firstSeen, wallets: [] };
        groups.push(cur);
      }
      cur.wallets.push(w);
      cur.end = w.firstSeen;
    });

    var clusters = [], sameSecond = 0;
    groups.forEach(function (g) {
      var bySec = {}, dup = 0;
      g.wallets.forEach(function (w) {
        var s = Math.floor(w.firstSeen / 1000);
        bySec[s] = (bySec[s] || 0) + 1;
      });
      Object.keys(bySec).forEach(function (s) { if (bySec[s] >= 2) dup += 1; });
      if (g.wallets.length < minWallets) return;
      var share = 0, top = g.wallets[0];
      g.wallets.forEach(function (w) { share += w.pct; if (w.pct > top.pct) top = w; });
      sameSecond += dup;
      clusters.push({
        n: g.wallets.length,
        pct: round(share, 2),
        span: Math.round((g.end - g.start) / 1000),
        start: g.start,
        top: top.addr,
        sameSecond: dup
      });
    });
    clusters.sort(function (a, b) { return b.pct - a.pct || b.n - a.n; });

    var clusterPct = 0;
    clusters.forEach(function (c) { clusterPct += c.pct; });

    var score = null, verdict = "unknown";
    if (wallets.length >= 3) {
      score = clamp(Math.round(clusterPct * 4 + sameSecond * 3), 0, 100);
      verdict = clusterPct >= 25 ? "danger" : clusterPct >= 8 ? "caution" : "safe";
    }

    var notes = [];
    if (unread) notes.push({ key: "ac.nUnread", vars: { n: unread, p: round(unreadPct, 1) } });
    if (wallets.length < 5) notes.push({ key: "ac.nSmall", vars: { n: wallets.length } });
    if (!clusters.length) notes.push({ key: "ac.nNone", vars: { w: windowSec, m: minWallets } });
    else notes.push({ key: "ac.nClusters", vars: { n: clusters.length, p: round(clusterPct, 1) } });
    if (verdict === "unknown") notes.push({ key: "ac.nUnknown" });

    return {
      ok: true,
      read: wallets.length,
      unread: unread,
      readPct: round(totalPct - unreadPct, 2),
      clusterPct: round(clusterPct, 2),
      sameSecond: sameSecond,
      score: score,
      verdict: verdict,
      windowSec: windowSec,
      clusters: clusters.slice(0, 6),
      notes: notes
    };
  }

  return { detect: detect, num: num };
})();
/* <<< live17-cluster-core */

/* >>> live17-perp-core */
window.AutoCatPerp = (function () {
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

  /* x = { rows: [{ sym, funding, longRatio, chg24, markPrice }] }
     funding is the exchange's own per-interval rate (8h on most venues);
     longRatio is the long-account share in percent. Crowded longs paying
     for it is heat; so is crowded shorts paying. A row with neither field
     is skipped, and one with only one of them still scores on that one. */
  function read(x) {
    x = x || {};
    var rows = [], skipped = 0, noRatio = 0, noFunding = 0;
    (Array.isArray(x.rows) ? x.rows : []).forEach(function (r) {
      if (!r) return;
      var sym = r.sym ? String(r.sym) : "";
      if (!sym) return;
      var f = num(r.funding), lr = num(r.longRatio), chg = num(r.chg24), price = num(r.markPrice);
      if (f === null && lr === null) { skipped += 1; return; }
      if (lr === null) noRatio += 1;
      if (f === null) noFunding += 1;
      var iv = num(r.intervalHours);
      var perDay = (iv !== null && iv > 0) ? 24 / iv : 3;
      var apr = f === null ? null : round(f * perDay * 365 * 100, 2);
      var skew = lr === null ? null : round(lr - 50, 1);
      var fScore = apr === null ? null : clamp(Math.abs(apr) / 60 * 100, 0, 100);
      var sScore = skew === null ? null : clamp(Math.abs(skew) * 2, 0, 100);
      var heat = null;
      if (fScore !== null && sScore !== null) heat = Math.round(fScore * 0.5 + sScore * 0.5);
      else if (fScore !== null) heat = Math.round(fScore * 0.6);
      else if (sScore !== null) heat = Math.round(sScore * 0.6);
      var state = "balanced";
      if (f !== null && lr !== null) {
        if (f > 0 && lr > 52) state = "long";
        else if (f < 0 && lr < 48) state = "short";
      } else if (lr !== null) {
        if (lr > 60) state = "long";
        else if (lr < 40) state = "short";
      } else if (f !== null) {
        if (f > 0) state = "long";
        else if (f < 0) state = "short";
      }
      rows.push({
        sym: sym, funding: f, apr: apr, longRatio: lr, skew: skew,
        heat: heat, state: state, chg: chg, price: price
      });
    });
    if (!rows.length) return { ok: false, error: "ps.none" };

    var sum = 0, n = 0, longs = 0, shorts = 0;
    rows.forEach(function (r) {
      if (r.heat !== null) { sum += r.heat; n += 1; }
      if (r.state === "long") longs += 1;
      else if (r.state === "short") shorts += 1;
    });
    var marketHeat = n ? Math.round(sum / n) : null;
    var band = marketHeat === null ? "unknown" : marketHeat >= 70 ? "hot" : marketHeat >= 45 ? "warm" : "cool";
    rows.sort(function (a, b) { return (b.heat === null ? -1 : b.heat) - (a.heat === null ? -1 : a.heat); });

    var notes = [];
    if (skipped) notes.push({ key: "ps.nSkipped", vars: { n: skipped } });
    if (noRatio) notes.push({ key: "ps.nNoRatio", vars: { n: noRatio } });
    if (noFunding) notes.push({ key: "ps.nNoFunding", vars: { n: noFunding } });
    if (band === "hot") notes.push({ key: "ps.nHot" });
    if (marketHeat === null) notes.push({ key: "ps.nNoHeat" });

    return {
      ok: true,
      rows: rows,
      count: rows.length,
      marketHeat: marketHeat,
      band: band,
      longs: longs,
      shorts: shorts,
      notes: notes
    };
  }

  return { read: read, num: num };
})();
/* <<< live17-perp-core */

/* >>> live17-dex-core */
window.AutoCatDexSplit = (function () {
  "use strict";

  var ROUND_TRIP = 0.6; /* percent: 0.3 a side, the usual pool fee */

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

  /* x = { pairs: [{ dexId, liq, price, pairAddress }] }
     Share is dollar liquidity, not pool count, so a $2 pool cannot dilute a
     $2M one. The gap is the widest price between pools; what is left after
     a round trip of pool fees is the arbitrage that actually exists. */
  function split(x) {
    x = x || {};
    var pairs = [], noLiq = 0;
    (Array.isArray(x.pairs) ? x.pairs : []).forEach(function (p) {
      if (!p) return;
      var liq = num(p.liq), pr = num(p.price);
      if (liq === null || liq <= 0 || pr === null || pr <= 0) { noLiq += 1; return; }
      pairs.push({
        dex: String(p.dexId || p.dex || "?"),
        liq: liq,
        price: pr,
        addr: p.pairAddress ? String(p.pairAddress) : ""
      });
    });
    if (!pairs.length) return { ok: false, error: "dm.noPools" };

    var total = 0;
    pairs.forEach(function (p) { total += p.liq; });
    pairs.forEach(function (p) { p.share = round(p.liq / total * 100, 1); });
    pairs.sort(function (a, b) { return b.liq - a.liq; });

    var byDex = {}, order = [];
    pairs.forEach(function (p) {
      if (!byDex[p.dex]) { byDex[p.dex] = { dex: p.dex, liq: 0, pools: 0 }; order.push(p.dex); }
      byDex[p.dex].liq += p.liq;
      byDex[p.dex].pools += 1;
    });
    var dexes = order.map(function (d) {
      var o = byDex[d];
      return { dex: o.dex, liq: round(o.liq, 0), pools: o.pools, share: round(o.liq / total * 100, 1) };
    });
    dexes.sort(function (a, b) { return b.liq - a.liq; });

    var hi = pairs[0].price, lo = pairs[0].price, hiPool = pairs[0], loPool = pairs[0];
    pairs.forEach(function (p) {
      if (p.price > hi) { hi = p.price; hiPool = p; }
      if (p.price < lo) { lo = p.price; loPool = p; }
    });
    var gap = round((hi - lo) / lo * 100, 3);
    var net = round(gap - ROUND_TRIP, 3);

    var leader = pairs[0];
    var status = pairs.length < 2 ? "single" : leader.share >= 90 ? "concentrated" : leader.share >= 60 ? "leader" : "spread";

    var notes = [];
    if (pairs.length < 2) notes.push({ key: "dm.nSingle" });
    if (noLiq) notes.push({ key: "dm.nNoLiq", vars: { n: noLiq } });
    if (pairs.length > 1 && net <= 0) notes.push({ key: "dm.nNoArb", vars: { f: ROUND_TRIP } });
    if (pairs.length > 1 && net > 0) notes.push({ key: "dm.nArb", vars: { v: net } });
    if (status === "concentrated") notes.push({ key: "dm.nConcentrated", vars: { d: leader.dex, p: leader.share } });

    return {
      ok: true,
      total: round(total, 0),
      count: pairs.length,
      pools: pairs.slice(0, 8).map(function (p) {
        return { dex: p.dex, liq: round(p.liq, 0), price: p.price, share: p.share, addr: p.addr };
      }),
      dexes: dexes,
      leader: leader.dex,
      leaderShare: leader.share,
      gap: gap,
      net: net,
      fee: ROUND_TRIP,
      cheap: loPool.dex,
      deep: hiPool.dex,
      status: status,
      notes: notes
    };
  }

  return { split: split, ROUND_TRIP: ROUND_TRIP, num: num };
})();
/* <<< live17-dex-core */

/* >>> live17-t22-core */
window.AutoCatToken2022 = (function () {
  "use strict";

  var T22 = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
  var SPL = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";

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

  function listExtensions(x) {
    var raw = Array.isArray(x) ? x : (x && Array.isArray(x.extensions) ? x.extensions : []);
    var out = {};
    raw.forEach(function (e) {
      if (!e) return;
      var name = e.extension || e.name || "";
      if (!name) return;
      out[String(name)] = e.state || e;
    });
    return out;
  }

  /* x = { owner, mintAuthority, freezeAuthority, mintCloseAuthority, supply,
           decimals, extensions: getAccountInfo's jsonParsed extension list }
     Owner decides the program; only Token-2022 carries the extensions. The
     score counts what can move or block a wallet's tokens, so a clean plain
     SPL mint lands at 0 and a transfer fee plus a permanent delegate does
     not. */
  function audit(x) {
    x = x || {};
    var owner = x.owner ? String(x.owner) : "";
    if (!owner) return { ok: false, error: "t22.noAcct" };
    if (owner !== T22 && owner !== SPL) {
      return { ok: false, error: "t22.notMint", owner: owner };
    }
    var is2022 = owner === T22;
    var ext = listExtensions(x.extensions);
    var names = Object.keys(ext);
    var flags = [], score = 0;

    var feeBps = null, maxFee = null;
    if (ext.transferFeeConfig) {
      var cfg = ext.transferFeeConfig;
      var newer = cfg.newerTransferFee || cfg.olderTransferFee || cfg;
      var bps = num(newer.transferFeeBasisPoints);
      if (bps === null) bps = num(cfg.transferFeeBasisPoints);
      if (bps !== null) {
        feeBps = bps;
        maxFee = num(newer.maximumFee);
        var feePct = bps / 100;
        if (bps > 0) {
          score += clamp(Math.round(feePct * 8), 5, 40);
          flags.push({ key: "t22.flagFee", level: feePct >= 5 ? "danger" : "caution", vars: { p: round(feePct, 2) } });
        } else {
          flags.push({ key: "t22.feeZero", level: "safe" });
        }
      }
    }

    var delegate = "";
    if (ext.permanentDelegate) {
      var pd = ext.permanentDelegate;
      delegate = String((pd && (pd.delegate || pd.permanentDelegate)) || "");
      score += 30;
      flags.push({ key: "t22.delegate", level: "danger" });
    }
    if (ext.nonTransferable) {
      score += 15;
      flags.push({ key: "t22.nonTransfer", level: "caution" });
    }
    if (ext.defaultAccountState) {
      var state = String((ext.defaultAccountState && (ext.defaultAccountState.state || ext.defaultAccountState)) || "");
      if (/frozen/i.test(state)) {
        score += 25;
        flags.push({ key: "t22.frozen", level: "danger" });
      }
    }
    var hook = "";
    if (ext.transferHook) {
      var th = ext.transferHook;
      hook = String((th && th.programId) || "");
      score += 20;
      flags.push({ key: "t22.hook", level: "caution" });
    }
    if (ext.confidentialTransferMint || ext.confidentialTransferAccount) {
      score += 5;
      flags.push({ key: "t22.confidential", level: "safe" });
    }
    if (ext.metadataPointer) flags.push({ key: "t22.pointer", level: "safe" });
    if (ext.interestBearingConfig) flags.push({ key: "t22.interest", level: "safe" });

    if (x.mintAuthority) { score += 15; flags.push({ key: "t22.mintAuth", level: "caution" }); }
    if (x.freezeAuthority) { score += 10; flags.push({ key: "t22.freezeAuth", level: "caution" }); }
    var closeAuth = !!x.mintCloseAuthority || !!ext.mintCloseAuthority;
    if (closeAuth) { score += 10; flags.push({ key: "t22.closeAuth", level: "caution" }); }

    score = clamp(score, 0, 100);
    var verdict = score >= 55 ? "danger" : score >= 25 ? "caution" : "safe";

    var known = { transferFeeConfig: 1, permanentDelegate: 1, nonTransferable: 1, defaultAccountState: 1, transferHook: 1, confidentialTransferMint: 1, confidentialTransferAccount: 1, metadataPointer: 1, interestBearingConfig: 1, mintCloseAuthority: 1 };
    var unknown = names.filter(function (n) { return !known[n]; });

    var notes = [];
    if (!is2022) notes.push({ key: "t22.nSpl" });
    if (is2022 && !names.length) notes.push({ key: "t22.nNoExt" });
    if (unknown.length) notes.push({ key: "t22.nUnknown", vars: { n: unknown.length, e: unknown.slice(0, 3).join(", ") } });
    if (delegate) notes.push({ key: "t22.nDelegate", vars: { a: delegate.slice(0, 4) + "…" + delegate.slice(-4) } });
    if (hook) notes.push({ key: "t22.nHook" });

    return {
      ok: true,
      is2022: is2022,
      program: is2022 ? "token2022" : "spl",
      owner: owner,
      extensions: names,
      feeBps: feeBps,
      feePct: feeBps === null ? null : round(feeBps / 100, 2),
      maxFee: maxFee,
      delegate: delegate,
      hook: hook,
      score: score,
      verdict: verdict,
      flags: flags,
      notes: notes
    };
  }

  return { audit: audit, T22: T22, SPL: SPL, num: num };
})();
/* <<< live17-t22-core */

/* >>> live17-velocity-core */
window.AutoCatVelocity = (function () {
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

  /* x = { txns: { m5, h1, h6, h24 }, vol: { m5, h1, h6, h24 },
           chg: { m5, h1 }, boosts: { active, totalAmount } }
     Each window is turned into a per-hour rate before it is compared, so
     12 trades in five minutes (144/h) against 60 in an hour is 2.4×, not
     0.2×. A window the feed did not send stays null instead of zero. */
  function meter(x) {
    x = x || {};
    var t = x.txns || {}, v = x.vol || {}, c = x.chg || {}, b = x.boosts || {};
    var m5 = num(t.m5), h1 = num(t.h1), h6 = num(t.h6), h24 = num(t.h24);
    var v5 = num(v.m5), vh1 = num(v.h1), v6 = num(v.h6), v24 = num(v.h24);
    if (m5 === null && h1 === null && h6 === null && h24 === null && v5 === null && vh1 === null && v6 === null && v24 === null) {
      return { ok: false, error: "sv.none" };
    }

    function perHour(n, hours) { return n === null ? null : round(n / hours, 2); }
    var r5 = perHour(m5, 5 / 60), r1 = perHour(h1, 1), r6 = perHour(h6, 6), r24 = perHour(h24, 24);
    var q5 = perHour(v5, 5 / 60), q1 = perHour(vh1, 1), q6 = perHour(v6, 6), q24 = perHour(v24, 24);

    function accel(a, base) {
      if (a === null || base === null || base <= 0) return null;
      return round(a / base, 2);
    }
    var a5 = accel(r5, r1), a6 = accel(r1, r6), a24 = accel(r6, r24);
    var v5a = accel(q5, q1), v6a = accel(q1, q6);

    var score = 50, used = 0;
    if (a5 !== null) { score += clamp((a5 - 1) * 18, -25, 25); used += 1; }
    if (a6 !== null) { score += clamp((a6 - 1) * 8, -10, 10); used += 1; }
    if (v6a !== null) { score += clamp((v6a - 1) * 10, -15, 15); used += 1; }
    var boost = num(b.active) !== null ? num(b.active) : num(b.totalAmount);
    if (boost !== null && boost > 0) score += 8;
    var c5 = num(c.m5), c1 = num(c.h1);
    if (c5 !== null && c1 !== null) {
      if (c5 > 0 && c1 > 0) score += 5;
      else if (c5 < 0 && c1 < 0) score -= 5;
    }
    score = Math.round(clamp(score, 0, 100));

    var band = used || boost ? (score >= 72 ? "surging" : score >= 58 ? "heating" : score >= 42 ? "steady" : "cooling") : "unknown";

    var notes = [];
    if (!used) notes.push({ key: "sv.nNoAccel" });
    if (h1 === null) notes.push({ key: "sv.nNoHour" });
    if (boost !== null && boost > 0) notes.push({ key: "sv.nBoost" });
    if (band === "cooling") notes.push({ key: "sv.nCool" });
    if (band === "surging") notes.push({ key: "sv.nSurge" });

    return {
      ok: true,
      txn: { m5: m5, h1: h1, h6: h6, h24: h24 },
      vol: { m5: v5, h1: vh1, h6: v6, h24: v24 },
      txnHour: { m5: r5, h1: r1, h6: r6, h24: r24 },
      volHour: { m5: q5, h1: q1, h6: q6, h24: q24 },
      accel: { m5: a5, h1: a6, h6: a24 },
      volAccel: { m5: v5a, h1: v6a },
      boost: boost,
      score: score,
      band: band,
      notes: notes
    };
  }

  return { meter: meter, num: num };
})();
/* <<< live17-velocity-core */

/* >>> live17-hands-core */
window.AutoCatHands = (function () {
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

  /* x = { trades: [{ kind: "buy"|"sell", usd, ts }], vol24, mcap, liq }
     The dollar balance says which side is paying; turnover (24h volume over
     cap) says how often the same coins change hands; the average fill
     against pool depth says whether anyone is taking a real position. All
     three pull the same dial: 100 is a bag that does not move, 0 is a
     treadmill. */
  function index(x) {
    x = x || {};
    var trades = [];
    (Array.isArray(x.trades) ? x.trades : []).forEach(function (tr) {
      if (!tr) return;
      var kind = String(tr.kind || "").toLowerCase();
      if (kind !== "buy" && kind !== "sell") return;
      var usd = num(tr.usd);
      if (usd === null || usd < 0) return;
      trades.push({ kind: kind, usd: usd, ts: num(tr.ts) });
    });
    if (trades.length < 5) return { ok: false, error: "dh.need", count: trades.length };

    var buys = 0, sells = 0, buyUsd = 0, sellUsd = 0, sizes = [];
    trades.forEach(function (tr) {
      if (tr.kind === "buy") { buys += 1; buyUsd += tr.usd; }
      else { sells += 1; sellUsd += tr.usd; }
      sizes.push(tr.usd);
    });
    var totalUsd = buyUsd + sellUsd;
    if (!(totalUsd > 0)) return { ok: false, error: "dh.zero" };

    var buyShare = buyUsd / totalUsd;
    var avg = totalUsd / trades.length;
    sizes.sort(function (a, b) { return a - b; });
    var mid = sizes.length % 2 ? sizes[(sizes.length - 1) / 2] : (sizes[sizes.length / 2 - 1] + sizes[sizes.length / 2]) / 2;

    var vol24 = num(x.vol24), mcap = num(x.mcap), liq = num(x.liq);
    var turnover = (vol24 !== null && mcap !== null && mcap > 0) ? vol24 / mcap : null;
    var sizePct = (liq !== null && liq > 0) ? avg / liq * 100 : null;

    var score = 50 + (buyShare - 0.5) * 100;
    if (turnover !== null) score -= clamp(turnover * 8, 0, 30);
    if (sizePct !== null) score += clamp((sizePct - 0.1) * 20, -12, 12);
    score = Math.round(clamp(score, 0, 100));

    var band = score >= 70 ? "diamond" : score >= 55 ? "steady" : score >= 40 ? "mixed" : score >= 25 ? "paper" : "flip";

    var notes = [];
    if (trades.length < 20) notes.push({ key: "dh.nThin", vars: { n: trades.length } });
    if (turnover === null) notes.push({ key: "dh.nNoTurn" });
    else if (turnover >= 2) notes.push({ key: "dh.nTurn", vars: { v: round(turnover, 2) } });
    if (buyShare < 0.4) notes.push({ key: "dh.nSell", vars: { p: round(buyShare * 100, 1) } });
    else if (buyShare > 0.6) notes.push({ key: "dh.nBuy", vars: { p: round(buyShare * 100, 1) } });
    if (sizePct !== null && sizePct < 0.02) notes.push({ key: "dh.nDust" });

    return {
      ok: true,
      n: trades.length,
      buys: buys,
      sells: sells,
      buyUsd: round(buyUsd, 0),
      sellUsd: round(sellUsd, 0),
      buyShare: round(buyShare * 100, 1),
      avg: round(avg, 2),
      median: round(mid, 2),
      turnover: turnover === null ? null : round(turnover, 2),
      sizePct: sizePct === null ? null : round(sizePct, 3),
      score: score,
      band: band,
      notes: notes
    };
  }

  return { index: index, num: num };
})();
/* <<< live17-hands-core */

/* >>> live17-dca-core */
window.AutoCatDca = (function () {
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

  /* x = { candles: [{ c }], price, liq, budget, tranches }
     Realized hourly volatility sets the distance between tranches, so a coin
     that swings 8% an hour gets wider steps and more of the budget down low.
     Volatility is read from the closes the feed sent; a flat feed is named
     as flat instead of being turned into a plan. */
  function plan(x) {
    x = x || {};
    var c = [];
    (Array.isArray(x.candles) ? x.candles : []).forEach(function (k) {
      if (!k) return;
      var cl = num(k.c);
      if (cl === null || cl <= 0) return;
      c.push(cl);
    });
    if (c.length < 12) return { ok: false, error: "dca.need", count: c.length };

    var rets = [], sum = 0;
    for (var i = 1; i < c.length; i += 1) {
      var r = c[i] / c[i - 1] - 1;
      if (!isFinite(r)) continue;
      rets.push(r);
      sum += r;
    }
    if (rets.length < 5) return { ok: false, error: "dca.need", count: c.length };
    var mean = sum / rets.length;
    var varSum = 0;
    rets.forEach(function (r) { varSum += (r - mean) * (r - mean); });
    var sd = Math.sqrt(varSum / (rets.length - 1));
    var vol = sd * 100;

    var price = num(x.price);
    if (price === null || price <= 0) price = c[c.length - 1];

    var want = num(x.tranches);
    var n = want !== null && want >= 2 && want <= 6 ? Math.round(want) : (vol >= 6 ? 5 : vol >= 3 ? 4 : 3);

    var budget = num(x.budget);
    if (budget === null || budget <= 0) budget = 1000;

    var step = Math.max(vol * 0.6, 1.5);
    var levels = [], wsum = 0, avg = 0;
    for (var j = 0; j < n; j += 1) {
      var w = 1 + 0.5 * j;
      levels.push({ n: j + 1, drop: round(step * j, 2), w: w });
      wsum += w;
    }
    levels.forEach(function (l) {
      l.price = round(price * (1 - l.drop / 100), 12);
      l.usd = round(budget * l.w / wsum, 2);
      avg += l.price * l.w / wsum;
    });

    var discount = round((1 - avg / price) * 100, 2);
    var liq = num(x.liq);
    var depth = liq !== null && liq > 0 ? round(budget / liq * 100, 3) : null;

    var notes = [];
    notes.push({ key: "dca.nVol", vars: { v: round(vol, 2), n: n } });
    if (vol < 0.5) notes.push({ key: "dca.nFlat", vars: { v: round(vol, 2) } });
    if (vol >= 8) notes.push({ key: "dca.nWild", vars: { v: round(vol, 2) } });
    if (depth === null) notes.push({ key: "dca.nNoLiq" });
    else if (depth > 0.5) notes.push({ key: "dca.nDepth", vars: { p: depth } });
    notes.push({ key: "dca.nGuess" });

    return {
      ok: true,
      price: round(price, 12),
      vol: round(vol, 2),
      dailyVol: round(vol * Math.sqrt(24), 2),
      step: round(step, 2),
      tranches: n,
      budget: budget,
      levels: levels,
      avgEntry: round(avg, 12),
      discount: discount,
      depth: depth,
      notes: notes
    };
  }

  return { plan: plan, num: num };
})();
/* <<< live17-dca-core */

/* >>> live17-beta-core */
window.AutoCatSectorBeta = (function () {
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

  /* x = { token: [{ t, c }], sol: [{ t, c }] }
     Candles are matched on their second, then returns are compared: beta is
     covariance over SOL's variance, so 2.0 means the token has moved twice
     as far as SOL per 1% of SOL. The correlation says how much of that is
     actually SOL's doing; a low r² makes the beta a weak read and says so. */
  function beta(x) {
    x = x || {};
    var a = Array.isArray(x.token) ? x.token : [];
    var b = Array.isArray(x.sol) ? x.sol : [];
    var bm = {};
    b.forEach(function (k) {
      var t = num(k && k.t), c = num(k && k.c);
      if (t === null || c === null || c <= 0) return;
      bm[Math.round(t / 1000)] = c;
    });
    var pts = [];
    a.forEach(function (k) {
      var t = num(k && k.t), c = num(k && k.c);
      if (t === null || c === null || c <= 0) return;
      var s = bm[Math.round(t / 1000)];
      if (s === undefined) return;
      pts.push({ t: Math.round(t / 1000), a: c, s: s });
    });
    pts.sort(function (p, q) { return p.t - q.t; });
    if (pts.length < 10) return { ok: false, error: "sb.need", points: pts.length };

    var ra = [], rs = [], ma = 0, ms = 0;
    for (var i = 1; i < pts.length; i += 1) {
      var xa = pts[i].a / pts[i - 1].a - 1, xs = pts[i].s / pts[i - 1].s - 1;
      if (!isFinite(xa) || !isFinite(xs)) continue;
      ra.push(xa); rs.push(xs); ma += xa; ms += xs;
    }
    if (ra.length < 8) return { ok: false, error: "sb.need", points: ra.length };
    ma /= ra.length; ms /= rs.length;

    var cov = 0, va = 0, vs = 0;
    for (var j = 0; j < ra.length; j += 1) {
      var da = ra[j] - ma, ds = rs[j] - ms;
      cov += da * ds; va += da * da; vs += ds * ds;
    }
    var n = ra.length - 1;
    cov /= n; va /= n; vs /= n;
    if (!(vs > 0)) return { ok: false, error: "sb.flat", points: ra.length };

    var beta = cov / vs;
    var corr = va > 0 ? cov / Math.sqrt(va * vs) : null;
    var r2 = corr === null ? null : corr * corr;
    var alpha = ma - beta * ms;

    var band = beta >= 1.5 ? "high" : beta >= 0.8 ? "market" : beta >= 0.3 ? "defensive" : beta >= 0 ? "decoupled" : "inverse";

    var notes = [];
    if (ra.length < 24) notes.push({ key: "sb.nFew", vars: { n: ra.length } });
    if (r2 !== null && r2 < 0.2) notes.push({ key: "sb.nWeak", vars: { v: round(r2, 2) } });
    if (band === "inverse") notes.push({ key: "sb.nInverse" });
    if (band === "high") notes.push({ key: "sb.nHigh", vars: { v: round(beta, 2) } });

    return {
      ok: true,
      points: ra.length,
      tokenVol: round(Math.sqrt(va) * 100, 3),
      solVol: round(Math.sqrt(vs) * 100, 3),
      beta: round(beta, 3),
      corr: corr === null ? null : round(corr, 3),
      r2: r2 === null ? null : round(r2, 3),
      alpha: round(alpha * 100, 4),
      band: band,
      notes: notes
    };
  }

  return { beta: beta, num: num };
})();
/* <<< live17-beta-core */

/* >>> live17-report-core */
window.AutoCatReport = (function () {
  "use strict";

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }

  /* x = { sym, mint, at, price, mcap, liq, vol24, score, grade, rug,
           safety: { score, verdict }, t22, cluster, velocity, hands, beta, dca }
     Absent readings stay null in the structure and print as the caller's
     "not read" line, so a report never turns a missing feed into a zero. */
  function build(x) {
    x = x || {};
    var mint = x.mint ? String(x.mint) : "";
    var sym = x.sym ? String(x.sym) : "";
    if (!mint && !sym) return { ok: false, error: "rpe.none" };

    function row(label, value, kind) {
      return { label: label, value: value === undefined ? null : value, kind: kind || "text" };
    }
    var s = x.safety || {}, t = x.t22 || {}, c = x.cluster || {}, v = x.velocity || {},
      h = x.hands || {}, b = x.beta || {}, d = x.dca || {};

    var sections = [
      {
        key: "scan",
        rows: [
          row("rpe.score", num(x.score)),
          row("rpe.grade", x.grade || null),
          row("rpe.price", num(x.price), "price"),
          row("rpe.mcap", num(x.mcap), "usd"),
          row("rpe.liq", num(x.liq), "usd"),
          row("rpe.vol24", num(x.vol24), "usd")
        ]
      },
      {
        key: "risk",
        rows: [
          row("rpe.safety", num(s.score)),
          row("rpe.verdict", s.verdict || null),
          row("rpe.t22", num(t.score)),
          row("rpe.t22verdict", t.verdict || null),
          row("rpe.clusterPct", num(c.clusterPct), "pct"),
          row("rpe.clusterScore", num(c.score))
        ]
      },
      {
        key: "flow",
        rows: [
          row("rpe.velocity", num(v.score)),
          row("rpe.velocityBand", v.band || null),
          row("rpe.hands", num(h.score)),
          row("rpe.handsBand", h.band || null),
          row("rpe.turnover", num(h.turnover), "x")
        ]
      },
      {
        key: "sector",
        rows: [
          row("rpe.beta", num(b.beta)),
          row("rpe.corr", num(b.corr)),
          row("rpe.betaBand", b.band || null),
          row("rpe.dcaAvg", num(d.avgEntry), "price"),
          row("rpe.dcaVol", num(d.vol), "pct")
        ]
      }
    ];

    var read = 0, missing = 0;
    sections.forEach(function (sec) {
      sec.rows.forEach(function (r) {
        if (r.value === null) missing += 1;
        else read += 1;
      });
    });

    return {
      ok: true,
      sym: sym,
      mint: mint,
      at: num(x.at) || null,
      sections: sections,
      read: read,
      missing: missing,
      note: x.note || ""
    };
  }

  function fmtValue(row, f) {
    var v = row.value;
    if (v === null || v === undefined) return f.missing;
    if (row.kind === "usd") return f.usd(v);
    if (row.kind === "price") return f.price(v);
    if (row.kind === "pct") return f.pct(v);
    if (row.kind === "x") return v + "×";
    return String(v);
  }

  /* f = { t: fn(key, vars), usd: fn, price: fn, pct: fn, when: fn, missing,
           title: fn(rep), note: fn } */
  function markdown(rep, f) {
    if (!rep || !rep.ok) return "";
    var out = [];
    out.push("# " + f.title(rep));
    out.push("");
    if (rep.mint) out.push("- `" + rep.mint + "`");
    if (rep.at) out.push("- " + f.t("rpe.readAt", { t: f.when(rep.at) }));
    out.push("");
    rep.sections.forEach(function (sec) {
      out.push("## " + f.t("rpe.sec." + sec.key));
      sec.rows.forEach(function (r) {
        out.push("- **" + f.t(r.label) + "**: " + fmtValue(r, f));
      });
      out.push("");
    });
    out.push("---");
    out.push(f.t("rpe.foot"));
    if (rep.note) out.push(rep.note);
    return out.join("\n");
  }

  function json(rep) {
    var out = { sym: rep.sym, mint: rep.mint, readAt: rep.at, sections: {} };
    rep.sections.forEach(function (sec) {
      var box = {};
      sec.rows.forEach(function (r) { box[r.label] = r.value; });
      out.sections[sec.key] = box;
    });
    out.read = rep.read;
    out.missing = rep.missing;
    return out;
  }

  function filename(rep, ext) {
    var base = (rep.sym || rep.mint || "token").replace(/[^A-Za-z0-9_-]+/g, "").slice(0, 16) || "token";
    return "autocat-" + base + "-" + (ext || "md");
  }

  return { build: build, markdown: markdown, json: json, filename: filename, num: num };
})();
/* <<< live17-report-core */

/* >>> live17-dom */
(function () {
  "use strict";

  var PF = window.AutoCatPriority, AC = window.AutoCatCluster, PS = window.AutoCatPerp,
    DM = window.AutoCatDexSplit, T22 = window.AutoCatToken2022, SV = window.AutoCatVelocity,
    DH = window.AutoCatHands, DCA = window.AutoCatDca, SB = window.AutoCatSectorBeta,
    RPE = window.AutoCatReport;
  if (!PF || !AC || !PS || !DM || !T22 || !SV || !DH || !DCA || !SB || !RPE) return;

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
  function nFmt(n) {
    var v = num(n);
    if (v === null) return "—";
    return v.toLocaleString("en-US");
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
  function getJsonRetry(url, ms) {
    return getJson(url, ms).catch(function () {
      return new Promise(function (r) { setTimeout(r, 900); }).then(function () { return getJson(url, ms); });
    });
  }
  function setMsg(el, key, err, vars) {
    if (!el) return;
    el.textContent = t(key, vars);
    el.className = "scan-msg" + (err ? " err" : "");
  }
  function bandClass(band) {
    return band === "danger" ? "is-danger" : (band === "caution" || band === "unknown") ? "is-caution" : "is-safe";
  }
  function verdictBadge(v) {
    var k = v === "danger" ? "l17.danger" : v === "caution" ? "l17.caution" : v === "safe" ? "l17.safe" : "l17.unknown";
    return '<span class="l16-badge ' + bandClass(v) + '">' + esc(t(k)) + "</span>";
  }
  function noteList(notes) {
    if (!notes || !notes.length) return "";
    return '<ul class="l12-review">' + notes.map(function (n) {
      return "<li>" + esc(t(n.key, n.vars || {})) + "</li>";
    }).join("") + "</ul>";
  }
  function kv(label, value) {
    return "<div><span>" + esc(label) + "</span><b>" + esc(value) + "</b></div>";
  }
  function clock(ms) {
    var d = new Date(ms || Date.now());
    return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  function day(ms) {
    var d = new Date(ms);
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) + " " + clock(ms);
  }
  function meter(label, pct, band) {
    var w = Math.max(2, Math.min(100, num(pct) === null ? 0 : pct));
    return '<div class="l17-meter is-' + esc(band || "steady") + '">' +
      '<div class="l17-m-top"><span>' + esc(label) + "</span><b>" + esc(num(pct) === null ? "—" : String(pct)) + "</b></div>" +
      '<div class="l12-bar"><i style="width:' + w + '%"></i></div></div>';
  }

  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var RUG = "https://api.rugcheck.xyz/v1/tokens/";
  var GT = "https://api.geckoterminal.com/api/v2";
  var BONK = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
  var SOL_MINT = "So11111111111111111111111111111111111111112";
  var COINS = [
    ["AUTOCAT", "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump"],
    ["BONK", BONK],
    ["WIF", "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],
    ["POPCAT", "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr"],
    ["TRUMP", "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN"],
    ["FARTCOIN", "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump"]
  ];
  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  function isCa(s) { return B58.test(String(s || "").trim()); }
  var last = {};
  var store = {};  /* CA → what Live 17 has read about it this session */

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
  function solPairs(dex) {
    if (!dex || !Array.isArray(dex.pairs)) return [];
    return dex.pairs.filter(function (p) { return p && p.chainId === "solana"; });
  }

  var RPC_ENDPOINTS = [
    "https://solana-rpc.publicnode.com",
    "https://api.mainnet-beta.solana.com",
    "https://rpc.ankr.com/solana"
  ];

  function rpcOne(url, method, params, ms) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 9000);
    return fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: method, params: params }),
      signal: ctl ? ctl.signal : undefined
    }).then(function (res) {
      if (!res.ok) throw new Error("http " + res.status);
      return res.json();
    }).then(function (d) {
      if (d && d.error) throw new Error(d.error.message || "rpc error");
      return d ? d.result : null;
    }).finally(function () { clearTimeout(timer); });
  }

  async function rpc(method, params, ms) {
    var lastErr = null;
    for (var i = 0; i < RPC_ENDPOINTS.length; i += 1) {
      try {
        return await rpcOne(RPC_ENDPOINTS[i], method, params, ms);
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error("rpc unreachable");
  }

  /* =====================================================================
     ⚡ 1 · PRIORITY FEE & NETWORK CONGESTION
     ===================================================================== */
  var pfLoad = $("pfLoad"), pfMsg = $("pfMsg"), pfOut = $("pfOut"), pfPanel = $("priorityFeePanel");
  var pfOnce = false;

  async function readPriority() {
    if (!pfOut) return;
    setMsg(pfMsg, "x.loading");
    var jobs = await Promise.allSettled([
      rpc("getRecentPrioritizationFees", [[]], 9000),
      rpc("getRecentPerformanceSamples", [20], 9000)
    ]);
    var fees = jobs[0].status === "fulfilled" && Array.isArray(jobs[0].value) ? jobs[0].value : [];
    var samples = jobs[1].status === "fulfilled" && Array.isArray(jobs[1].value) ? jobs[1].value : [];
    var bothFailed = jobs[0].status !== "fulfilled" && jobs[1].status !== "fulfilled";
    if (bothFailed) { setMsg(pfMsg, "pf.noRpc", true); return; }
    var model = PF.assess({ fees: fees, samples: samples });
    if (!model.ok) { setMsg(pfMsg, model.error, true); if (pfOut) pfOut.innerHTML = ""; return; }
    last.pf = model;
    renderPriority(model);
    setMsg(pfMsg, "pf.done", false, { n: model.read, t: clock() });
  }

  function renderPriority(m) {
    if (!pfOut) return;
    var tiers = m.tiers.map(function (tier) {
      return '<div class="l17-tier">' +
        "<span>" + esc(t("pf.tier." + tier.key)) + "</span>" +
        "<b>" + esc(nFmt(tier.fee)) + "</b>" +
        "<em>" + esc(tier.sol === null ? "—" : tier.sol.toFixed(8) + " SOL") + "</em></div>";
    }).join("");
    var adviceKey = m.advice;
    pfOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("pf.tps"), m.tps === null ? "—" : nFmt(m.tps)) +
        kv(t("pf.band"), t("pf.band." + m.band)) +
        kv(t("pf.median"), nFmt(m.p50)) +
        kv(t("pf.top"), nFmt(m.top)) +
        kv(t("pf.samples"), String(m.samplesRead)) +
      "</div>" +
      '<div class="l17-tiers">' + tiers + "</div>" +
      '<p class="l17-advice">' + esc(t(adviceKey, { cu: nFmt(m.cu) })) + "</p>" +
      '<p class="l12-note">' + esc(t("pf.legend", { cu: nFmt(m.cu) })) + "</p>" +
      noteList(m.notes);
  }

  if (pfLoad) pfLoad.addEventListener("click", readPriority);
  if (pfPanel && "IntersectionObserver" in window) {
    var pfIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !pfOnce) { pfOnce = true; pfIO.disconnect(); readPriority(); }
      });
    }, { rootMargin: "240px" });
    pfIO.observe(pfPanel);
  }

  /* =====================================================================
     🎯 2 · SYBIL / AIRDROP CLUSTER DETECTOR
     ===================================================================== */
  var acForm = $("aclForm"), acInput = $("aclInput"), acChips = $("aclChips"), acMsg = $("aclMsg"), acOut = $("aclOut");

  async function firstSeen(owner) {
    var sigs = await rpc("getSignaturesForAddress", [owner, { limit: 1000, commitment: "confirmed" }], 9000);
    if (!Array.isArray(sigs) || !sigs.length) return null;
    for (var i = sigs.length - 1; i >= 0; i -= 1) {
      var bt = num(sigs[i] && sigs[i].blockTime);
      if (bt !== null) return bt * 1000;
    }
    return null;
  }

  async function readCluster(ca) {
    if (!isCa(ca)) { setMsg(acMsg, "x.badCa", true); return; }
    setMsg(acMsg, "x.loading");
    if (acOut) acOut.innerHTML = "";
    var rug = null;
    try { rug = await getJsonRetry(RUG + encodeURIComponent(ca) + "/report", 16000); } catch (e) { rug = null; }
    if (!rug) { setMsg(acMsg, "ac.noRug", true); return; }
    var tops = (Array.isArray(rug.topHolders) ? rug.topHolders : [])
      .filter(function (h) { return h && h.owner && B58.test(String(h.owner)); })
      .slice(0, 10);
    if (!tops.length) { setMsg(acMsg, "ac.noTops", true); return; }

    var wallets = [], i;
    for (i = 0; i < tops.length; i += 4) {
      var batch = tops.slice(i, i + 4);
      var seen = await Promise.all(batch.map(function (h) {
        return firstSeen(String(h.owner)).catch(function () { return null; });
      }));
      batch.forEach(function (h, k) {
        wallets.push({ addr: String(h.owner), pct: num(h.pct), firstSeen: seen[k] });
      });
    }
    var model = AC.detect({ wallets: wallets, windowSec: 90, minWallets: 3 });
    if (!model.ok) { setMsg(acMsg, model.error, true); return; }
    last.ac = model;
    renderCluster(model);
    setMsg(acMsg, "ac.done", false, { n: model.read, t: clock() });
    remember(ca, { cluster: model });
  }

  function renderCluster(m) {
    if (!acOut) return;
    var rows = m.clusters.map(function (c) {
      return "<tr><td>" + esc(c.n) + "</td><td>" + esc(c.pct + "%") + "</td>" +
        "<td>" + esc(c.span + "s") + "</td><td>" + acct(c.top) + "</td>" +
        "<td>" + esc(clock(c.start)) + "</td></tr>";
    }).join("");
    acOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("ac.read"), String(m.read)) +
        kv(t("ac.clusterPct"), m.clusterPct + "%") +
        kv(t("ac.sameSecond"), String(m.sameSecond)) +
        kv(t("ac.window"), m.windowSec + "s") +
        kv(t("ac.verdict"), t("l17." + (m.verdict === "unknown" ? "unknown" : m.verdict))) +
      "</div>" +
      meter(t("ac.score"), m.score, m.verdict === "danger" ? "danger" : m.verdict === "caution" ? "caution" : "safe") +
      (rows ? '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("ac.n")) + "</th><th>" + esc(t("ac.pct")) + "</th><th>" + esc(t("ac.span")) + "</th>" +
        "<th>" + esc(t("ac.biggest")) + "</th><th>" + esc(t("ac.start")) + "</th></tr></thead><tbody>" +
        rows + "</tbody></table></div>" : "") +
      '<p class="l12-note">' + esc(t("ac.updated", { t: clock() })) + "</p>" +
      noteList(m.notes);
  }

  chipRow(acChips, function (ca) { if (acInput) acInput.value = ca; readCluster(ca); });
  if (acForm) acForm.addEventListener("submit", function (e) { e.preventDefault(); readCluster(String(acInput.value || "").trim()); });

  /* =====================================================================
     📈 3 · PERP & OVERHEAT SENTIMENT
     ===================================================================== */
  var psLoad = $("psLoad"), psMsg = $("psMsg"), psOut = $("psOut"), psPanel = $("perpSentimentPanel");
  var psOnce = false;
  var PERP = [
    ["SOL", "SOLUSDT"], ["DOGE", "DOGEUSDT"], ["PEPE", "PEPEUSDT"],
    ["WIF", "WIFUSDT"], ["BONK×1000", "1000BONKUSDT"]
  ];

  /* Bitget's public mix endpoints answer a browser in Korea with CORS open,
     and publish both the funding rate and the account long/short ratio — the
     venues that block this region would leave the panel empty. */
  async function readPerp() {
    if (!psOut) return;
    setMsg(psMsg, "x.loading");
    var rows = [], answered = 0;
    for (var i = 0; i < PERP.length; i += 1) {
      var label = PERP[i][0], symbol = PERP[i][1];
      var jobs = await Promise.allSettled([
        getJson("https://api.bitget.com/api/v2/mix/market/current-fund-rate?symbol=" + symbol + "&productType=usdt-futures", 9000),
        getJsonRetry("https://api.bitget.com/api/v2/mix/market/account-long-short?symbol=" + symbol + "&period=1h&productType=usdt-futures", 9000)
      ]);
      var fund = jobs[0].status === "fulfilled" && jobs[0].value && Array.isArray(jobs[0].value.data) && jobs[0].value.data.length
        ? jobs[0].value.data[0] : null;
      var rat = jobs[1].status === "fulfilled" && jobs[1].value && Array.isArray(jobs[1].value.data) && jobs[1].value.data.length
        ? jobs[1].value.data[jobs[1].value.data.length - 1] : null;
      /* two calls per market; a short pause keeps the venue's 429 off the next one */
      await new Promise(function (res) { setTimeout(res, 260); });
      if (!fund && !rat) continue;
      answered += 1;
      var lr = rat && num(rat.longAccountRatio) !== null ? num(rat.longAccountRatio) * 100 : null;
      rows.push({
        sym: label,
        funding: fund ? num(fund.fundingRate) : null,
        intervalHours: fund ? num(fund.fundingRateInterval) : null,
        markPrice: null,
        longRatio: lr === null ? null : Math.round(lr * 10) / 10,
        chg24: null
      });
    }
    if (!answered) { setMsg(psMsg, "ps.noFeed", true); return; }
    var model = PS.read({ rows: rows });
    if (!model.ok) { setMsg(psMsg, model.error, true); return; }
    last.ps = model;
    renderPerp(model);
    setMsg(psMsg, "ps.done", false, { n: model.count, t: clock() });
  }

  function renderPerp(m) {
    if (!psOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr><td>" + esc(r.sym) + "</td>" +
        "<td>" + esc(r.funding === null ? "—" : (r.funding * 100).toFixed(4) + "%") + "</td>" +
        "<td>" + esc(r.apr === null ? "—" : pctFmt(r.apr)) + "</td>" +
        "<td>" + esc(r.longRatio === null ? "—" : r.longRatio.toFixed(1) + "%") + "</td>" +
        "<td>" + esc(num(r.heat) === null ? "—" : r.heat) + "</td>" +
        "<td>" + esc(t("ps.state." + r.state)) + "</td></tr>";
    }).join("");
    psOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("ps.heat"), num(m.marketHeat) === null ? "—" : m.marketHeat) +
        kv(t("ps.band"), t("ps.band." + m.band)) +
        kv(t("ps.longs"), String(m.longs)) +
        kv(t("ps.shorts"), String(m.shorts)) +
      "</div>" +
      meter(t("ps.heat"), m.marketHeat, m.band === "hot" ? "danger" : m.band === "warm" ? "caution" : "safe") +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("ps.coin")) + "</th><th>" + esc(t("ps.funding")) + "</th><th>" + esc(t("ps.apr")) + "</th>" +
        "<th>" + esc(t("ps.longShare")) + "</th><th>" + esc(t("ps.heat")) + "</th><th>" + esc(t("ps.state")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="l12-note">' + esc(t("ps.updated", { t: clock() })) + "</p>" +
      noteList(m.notes);
  }

  if (psLoad) psLoad.addEventListener("click", readPerp);
  if (psPanel && "IntersectionObserver" in window) {
    var psIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !psOnce) { psOnce = true; psIO.disconnect(); readPerp(); }
      });
    }, { rootMargin: "240px" });
    psIO.observe(psPanel);
  }

  /* =====================================================================
     🔄 4 · MULTI-DEX POOL SHARE & ARBITRAGE
     ===================================================================== */
  var dmForm = $("dmForm"), dmInput = $("dmInput"), dmChips = $("dmChips"), dmMsg = $("dmMsg"), dmOut = $("dmOut");

  async function readDex(ca) {
    if (!isCa(ca)) { setMsg(dmMsg, "x.badCa", true); return; }
    setMsg(dmMsg, "x.loading");
    if (dmOut) dmOut.innerHTML = "";
    var dex = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    if (!dex) { setMsg(dmMsg, "dm.noFeed", true); return; }
    var pairs = solPairs(dex).map(function (p) {
      return { dexId: p.dexId, liq: p.liquidity ? num(p.liquidity.usd) : null, price: num(p.priceUsd), pairAddress: p.pairAddress };
    });
    var model = DM.split({ pairs: pairs });
    if (!model.ok) { setMsg(dmMsg, model.error, true); return; }
    last.dm = model;
    renderDex(model);
    setMsg(dmMsg, "dm.done", false, { n: model.count, t: clock() });
  }

  function renderDex(m) {
    if (!dmOut) return;
    var rows = m.pools.map(function (p) {
      return "<tr><td>" + esc(p.dex) + "</td><td>" + esc(usd(p.liq)) + "</td>" +
        "<td>" + esc(p.share + "%") + "</td><td>" + esc(priceFmt(p.price)) + "</td>" +
        "<td>" + (p.addr ? '<a href="https://dexscreener.com/solana/' + esc(p.addr) + '" target="_blank" rel="noopener noreferrer">pool</a>' : "—") + "</td></tr>";
    }).join("");
    dmOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("dm.pools"), String(m.count)) +
        kv(t("dm.total"), usd(m.total)) +
        kv(t("dm.leader"), m.leader + " · " + m.leaderShare + "%") +
        kv(t("dm.gap"), m.gap + "%") +
        kv(t("dm.net"), m.net + "%") +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("dm.dex")) + "</th><th>" + esc(t("dm.liq")) + "</th><th>" + esc(t("dm.share")) + "</th>" +
        "<th>" + esc(t("dm.price")) + "</th><th>" + esc(t("dm.pool")) + "</th></tr></thead><tbody>" +
        rows + "</tbody></table></div>" +
      '<p class="l12-note">' + esc(t("dm.updated", { t: clock(), s: t("dm.status." + m.status) })) + "</p>" +
      noteList(m.notes);
  }

  chipRow(dmChips, function (ca) { if (dmInput) dmInput.value = ca; readDex(ca); });
  if (dmForm) dmForm.addEventListener("submit", function (e) { e.preventDefault(); readDex(String(dmInput.value || "").trim()); });

  /* =====================================================================
     🛡️ 5 · TOKEN-2022 EXTENSION AUDIT
     ===================================================================== */
  var t22Form = $("t22Form"), t22Input = $("t22Input"), t22Chips = $("t22Chips"), t22Msg = $("t22Msg"), t22Out = $("t22Out");

  async function readT22(ca) {
    if (!isCa(ca)) { setMsg(t22Msg, "x.badCa", true); return; }
    setMsg(t22Msg, "x.loading");
    if (t22Out) t22Out.innerHTML = "";
    var acctInfo = null;
    try { acctInfo = await rpc("getAccountInfo", [ca, { encoding: "jsonParsed" }], 9000); } catch (e) { acctInfo = null; }
    if (!acctInfo || !acctInfo.value) { setMsg(t22Msg, "t22.noAcct", true); return; }
    var val = acctInfo.value;
    var info = val.data && val.data.parsed && val.data.parsed.info ? val.data.parsed.info : {};
    var model = T22.audit({
      owner: val.owner,
      mintAuthority: info.mintAuthority || null,
      freezeAuthority: info.freezeAuthority || null,
      mintCloseAuthority: info.mintCloseAuthority || null,
      supply: info.supply,
      decimals: info.decimals,
      extensions: Array.isArray(info.extensions) ? info.extensions : []
    });
    if (!model.ok) { setMsg(t22Msg, model.error, true); return; }
    last.t22 = model;
    renderT22(model);
    setMsg(t22Msg, "t22.done", false, { p: model.is2022 ? "Token-2022" : "SPL Token", t: clock() });
    remember(ca, { t22: model });
  }

  function renderT22(m) {
    if (!t22Out) return;
    var flags = m.flags.length ? m.flags.map(function (f) {
      return '<li class="l17-flag ' + bandClass(f.level) + '">' + esc(t(f.key, f.vars || {})) + "</li>";
    }).join("") : "";
    t22Out.innerHTML =
      '<div class="l12-kv">' +
        kv(t("t22.program"), m.is2022 ? "Token-2022" : "SPL Token") +
        kv(t("t22.score"), String(m.score)) +
        kv(t("t22.fee"), m.feePct === null ? "—" : m.feePct + "%") +
        kv(t("t22.ext"), String(m.extensions.length)) +
      "</div>" +
      '<p class="l15-verdict">' + esc(t("t22.verdictLine")) + " " + verdictBadge(m.verdict) + "</p>" +
      (flags ? '<ul class="l17-flags">' + flags + "</ul>" : "") +
      '<p class="l12-note">' + esc(t("t22.updated", { t: clock() })) + "</p>" +
      noteList(m.notes);
  }

  chipRow(t22Chips, function (ca) { if (t22Input) t22Input.value = ca; readT22(ca); });
  if (t22Form) t22Form.addEventListener("submit", function (e) { e.preventDefault(); readT22(String(t22Input.value || "").trim()); });

  /* =====================================================================
     🔥 6 · VIRAL & TRADE VELOCITY
     ===================================================================== */
  var svForm = $("svForm"), svInput = $("svInput"), svChips = $("svChips"), svMsg = $("svMsg"), svOut = $("svOut");

  async function readVelocity(ca) {
    if (!isCa(ca)) { setMsg(svMsg, "x.badCa", true); return; }
    setMsg(svMsg, "x.loading");
    if (svOut) svOut.innerHTML = "";
    var dex = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    var pair = bestPair(dex);
    if (!pair) { setMsg(svMsg, "sv.noPair", true); return; }
    var t2 = pair.txns || {}, v2 = pair.volume || {}, ch2 = pair.priceChange || {};
    var model = SV.meter({
      txns: { m5: num(t2.m5), h1: num(t2.h1), h6: num(t2.h6), h24: num(t2.h24) },
      vol: { m5: num(v2.m5), h1: num(v2.h1), h6: num(v2.h6), h24: num(v2.h24) },
      chg: { m5: num(ch2.m5), h1: num(ch2.h1) },
      boosts: { active: pair.boosts ? num(pair.boosts.active) : null }
    });
    if (!model.ok) { setMsg(svMsg, model.error, true); return; }
    last.sv = model;
    renderVelocity(model);
    setMsg(svMsg, "sv.done", false, { t: clock() });
    remember(ca, { velocity: model, sym: pair.baseToken ? pair.baseToken.symbol : "" });
  }

  function renderVelocity(m) {
    if (!svOut) return;
    function row(label, a, b, c, d, fmt) {
      return "<tr><td>" + esc(label) + "</td>" +
        [a, b, c, d].map(function (v) { return "<td>" + esc(num(v) === null ? "—" : fmt(v)) + "</td>"; }).join("") +
        "</tr>";
    }
    svOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("sv.score"), String(m.score)) +
        kv(t("sv.band"), t("sv.band." + m.band)) +
        kv(t("sv.accel5"), num(m.accel.m5) === null ? "—" : m.accel.m5 + "×") +
        kv(t("sv.accel1"), num(m.accel.h1) === null ? "—" : m.accel.h1 + "×") +
        kv(t("sv.volAccel"), num(m.volAccel.h1) === null ? "—" : m.volAccel.h1 + "×") +
      "</div>" +
      meter(t("sv.score"), m.score, m.band === "surging" ? "danger" : m.band === "heating" ? "caution" : "safe") +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("sv.metric")) + "</th><th>5m</th><th>1h</th><th>6h</th><th>24h</th></tr></thead><tbody>" +
        row(t("sv.trades"), m.txn.m5, m.txn.h1, m.txn.h6, m.txn.h24, function (v) { return nFmt(v); }) +
        row(t("sv.perHour"), m.txnHour.m5, m.txnHour.h1, m.txnHour.h6, m.txnHour.h24, function (v) { return nFmt(v); }) +
        row(t("sv.volume"), m.vol.m5, m.vol.h1, m.vol.h6, m.vol.h24, function (v) { return usd(v); }) +
        "</tbody></table></div>" +
      '<p class="l12-note">' + esc(t("sv.updated", { t: clock() })) + "</p>" +
      noteList(m.notes);
  }

  chipRow(svChips, function (ca) { if (svInput) svInput.value = ca; readVelocity(ca); });
  if (svForm) svForm.addEventListener("submit", function (e) { e.preventDefault(); readVelocity(String(svInput.value || "").trim()); });

  /* =====================================================================
     💎 7 · DIAMOND HANDS vs PAPER HANDS
     ===================================================================== */
  var dhForm = $("dhForm"), dhInput = $("dhInput"), dhChips = $("dhChips"), dhMsg = $("dhMsg"), dhOut = $("dhOut");

  async function readHands(ca) {
    if (!isCa(ca)) { setMsg(dhMsg, "x.badCa", true); return; }
    setMsg(dhMsg, "x.loading");
    if (dhOut) dhOut.innerHTML = "";
    var dex = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    var pair = bestPair(dex);
    if (!pair || !pair.pairAddress) { setMsg(dhMsg, "dh.noPair", true); return; }
    var feed = null;
    try {
      feed = await getJson(GT + "/networks/solana/pools/" + encodeURIComponent(pair.pairAddress) + "/trades", 14000);
    } catch (e) { feed = null; }
    var list = feed && Array.isArray(feed.data) ? feed.data : [];
    if (!list.length) { setMsg(dhMsg, "dh.noFeed", true); return; }
    var trades = list.map(function (tr) {
      var a = tr && tr.attributes ? tr.attributes : {};
      return { kind: a.kind, usd: num(a.volume_in_usd), ts: a.block_timestamp ? Date.parse(a.block_timestamp) : null };
    });
    var model = DH.index({
      trades: trades,
      liq: pair.liquidity ? num(pair.liquidity.usd) : null,
      vol24: pair.volume ? num(pair.volume.h24) : null,
      mcap: num(pair.marketCap) !== null ? num(pair.marketCap) : num(pair.fdv)
    });
    if (!model.ok) { setMsg(dhMsg, model.error, true); return; }
    last.dh = model;
    renderHands(model);
    setMsg(dhMsg, "dh.done", false, { n: model.n, t: clock() });
    remember(ca, { hands: model });
  }

  function renderHands(m) {
    if (!dhOut) return;
    dhOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("dh.index"), String(m.score)) +
        kv(t("dh.band"), t("dh.band." + m.band)) +
        kv(t("dh.buyShare"), m.buyShare + "%") +
        kv(t("dh.avg"), usd(m.avg)) +
        kv(t("dh.median"), usd(m.median)) +
        kv(t("dh.turnover"), m.turnover === null ? "—" : m.turnover + "×") +
      "</div>" +
      meter(t("dh.index"), m.score, m.band === "diamond" || m.band === "steady" ? "safe" : m.band === "mixed" ? "caution" : "danger") +
      '<div class="l12-kv">' +
        kv(t("dh.buys"), String(m.buys)) +
        kv(t("dh.sells"), String(m.sells)) +
        kv(t("dh.buyUsd"), usd(m.buyUsd)) +
        kv(t("dh.sellUsd"), usd(m.sellUsd)) +
      "</div>" +
      '<p class="l12-note">' + esc(t("dh.updated", { t: clock(), n: m.n })) + "</p>" +
      noteList(m.notes);
  }

  chipRow(dhChips, function (ca) { if (dhInput) dhInput.value = ca; readHands(ca); });
  if (dhForm) dhForm.addEventListener("submit", function (e) { e.preventDefault(); readHands(String(dhInput.value || "").trim()); });

  /* =====================================================================
     ⏱️ 8 · VOLATILITY-AWARE DCA PLANNER
     ===================================================================== */
  var dcaForm = $("dcaForm"), dcaInput = $("dcaInput"), dcaChips = $("dcaChips"),
    dcaBudget = $("dcaBudget"), dcaTranches = $("dcaTranches"), dcaMsg = $("dcaMsg"), dcaOut = $("dcaOut");

  async function readDca(ca) {
    if (!isCa(ca)) { setMsg(dcaMsg, "x.badCa", true); return; }
    setMsg(dcaMsg, "x.loading");
    if (dcaOut) dcaOut.innerHTML = "";
    var dex = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    var pair = bestPair(dex);
    if (!pair || !pair.pairAddress) { setMsg(dcaMsg, "dca.noPair", true); return; }
    var feed = null;
    try { feed = await getJson(GT + "/networks/solana/pools/" + encodeURIComponent(pair.pairAddress) + "/ohlcv/hour?aggregate=1&limit=72", 14000); } catch (e) { feed = null; }
    var list = feed && feed.data && Array.isArray(feed.data.attributes && feed.data.attributes.ohlcv_list)
      ? feed.data.attributes.ohlcv_list : [];
    if (!list.length) { setMsg(dcaMsg, "dca.noFeed", true); return; }
    var candles = list.map(function (k) { return { t: k[0], c: k[4] }; });
    var budget = num(dcaBudget && dcaBudget.value);
    var want = num(dcaTranches && dcaTranches.value);
    var model = DCA.plan({
      candles: candles,
      price: num(pair.priceUsd),
      liq: pair.liquidity ? num(pair.liquidity.usd) : null,
      budget: budget,
      tranches: want
    });
    if (!model.ok) { setMsg(dcaMsg, model.error, true); return; }
    last.dca = model;
    renderDca(model);
    setMsg(dcaMsg, "dca.done", false, { n: model.tranches, t: clock() });
    remember(ca, { dca: model });
  }

  function renderDca(m) {
    if (!dcaOut) return;
    var rows = m.levels.map(function (l) {
      return "<tr><td>" + esc(t("dca.tranche", { n: l.n })) + "</td>" +
        "<td>" + esc(l.drop === 0 ? t("dca.now") : "−" + l.drop + "%") + "</td>" +
        "<td>" + esc(priceFmt(l.price)) + "</td>" +
        "<td>" + esc(usd(l.usd)) + "</td></tr>";
    }).join("");
    dcaOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("dca.vol"), m.vol + "%") +
        kv(t("dca.daily"), m.dailyVol + "%") +
        kv(t("dca.step"), m.step + "%") +
        kv(t("dca.avg"), priceFmt(m.avgEntry)) +
        kv(t("dca.discount"), m.discount + "%") +
        kv(t("dca.budget"), usd(m.budget)) +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("dca.trancheHead")) + "</th><th>" + esc(t("dca.drop")) + "</th>" +
        "<th>" + esc(t("dca.price")) + "</th><th>" + esc(t("dca.usd")) + "</th></tr></thead><tbody>" +
        rows + "</tbody></table></div>" +
      '<p class="l12-note">' + esc(t("dca.updated", { t: clock() })) + "</p>" +
      noteList(m.notes);
  }

  chipRow(dcaChips, function (ca) { if (dcaInput) dcaInput.value = ca; readDca(ca); });
  if (dcaForm) dcaForm.addEventListener("submit", function (e) { e.preventDefault(); readDca(String(dcaInput.value || "").trim()); });

  /* =====================================================================
     🌐 9 · BETA vs SOL
     ===================================================================== */
  var sbForm = $("sbForm"), sbInput = $("sbInput"), sbChips = $("sbChips"), sbMsg = $("sbMsg"), sbOut = $("sbOut");
  var solPool = null;

  async function solPoolAddress() {
    if (solPool) return solPool;
    var d = await getJson(GT + "/networks/solana/tokens/" + SOL_MINT + "/pools?page=1", 12000);
    var list = d && Array.isArray(d.data) ? d.data : [];
    if (!list.length) return null;
    var best = null, bestLiq = -1;
    list.forEach(function (p) {
      var liq = p && p.attributes ? num(p.attributes.reserve_in_usd) : null;
      if (!best || (liq || 0) > bestLiq) { best = p; bestLiq = liq || 0; }
    });
    solPool = best && best.id ? String(best.id).replace(/^solana_/, "") : null;
    return solPool;
  }

  async function readBeta(ca) {
    if (!isCa(ca)) { setMsg(sbMsg, "x.badCa", true); return; }
    setMsg(sbMsg, "x.loading");
    if (sbOut) sbOut.innerHTML = "";
    var dex = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    var pair = bestPair(dex);
    if (!pair || !pair.pairAddress) { setMsg(sbMsg, "sb.noPair", true); return; }
    var pool = null;
    try { pool = await solPoolAddress(); } catch (e) { pool = null; }
    if (!pool) { setMsg(sbMsg, "sb.noSol", true); return; }
    var urls = [
      GT + "/networks/solana/pools/" + encodeURIComponent(pair.pairAddress) + "/ohlcv/hour?aggregate=1&limit=72",
      GT + "/networks/solana/pools/" + encodeURIComponent(pool) + "/ohlcv/hour?aggregate=1&limit=72"
    ];
    var jobs = await Promise.allSettled([getJson(urls[0], 14000), getJson(urls[1], 14000)]);
    function candles(job) {
      if (job.status !== "fulfilled" || !job.value || !job.value.data) return [];
      var at = job.value.data.attributes || {};
      return Array.isArray(at.ohlcv_list) ? at.ohlcv_list.map(function (k) { return { t: k[0], c: k[4] }; }) : [];
    }
    var model = SB.beta({ token: candles(jobs[0]), sol: candles(jobs[1]) });
    if (!model.ok) { setMsg(sbMsg, model.error, true); return; }
    last.sb = model;
    renderBeta(model);
    setMsg(sbMsg, "sb.done", false, { n: model.points, t: clock() });
    remember(ca, { beta: model });
  }

  function renderBeta(m) {
    if (!sbOut) return;
    sbOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("sb.beta"), m.beta + "×") +
        kv(t("sb.corr"), m.corr === null ? "—" : m.corr) +
        kv(t("sb.r2"), m.r2 === null ? "—" : m.r2) +
        kv(t("sb.alpha"), m.alpha + "%") +
        kv(t("sb.vol"), m.tokenVol + "%") +
        kv(t("sb.solVol"), m.solVol + "%") +
      "</div>" +
      '<p class="l15-verdict">' + esc(t("sb.line", { b: m.beta, s: t("sb.band." + m.band) })) + "</p>" +
      '<p class="l12-note">' + esc(t("sb.updated", { t: clock(), n: m.points })) + "</p>" +
      noteList(m.notes);
  }

  chipRow(sbChips, function (ca) { if (sbInput) sbInput.value = ca; readBeta(ca); });
  if (sbForm) sbForm.addEventListener("submit", function (e) { e.preventDefault(); readBeta(String(sbInput.value || "").trim()); });

  /* =====================================================================
     📋 10 · ONE-CLICK RESEARCH REPORT
     ===================================================================== */
  var rpeForm = $("rpeForm"), rpeInput = $("rpeInput"), rpeChips = $("rpeChips"),
    rpeMsg = $("rpeMsg"), rpeOut = $("rpeOut"), rpeCopy = $("rpeCopy"), rpeMd = $("rpeMd"), rpeJson = $("rpeJson");
  var report = null;

  async function readReport(ca) {
    if (!isCa(ca)) { setMsg(rpeMsg, "x.badCa", true); return; }
    setMsg(rpeMsg, "x.loading");
    if (rpeOut) rpeOut.innerHTML = "";
    var jobs = await Promise.allSettled([
      getJson(DEX + encodeURIComponent(ca), 14000),
      getJsonRetry(RUG + encodeURIComponent(ca) + "/report", 16000)
    ]);
    var dex = jobs[0].status === "fulfilled" ? jobs[0].value : null;
    var rug = jobs[1].status === "fulfilled" ? jobs[1].value : null;
    var pair = bestPair(dex);
    if (!pair && !rug) { setMsg(rpeMsg, "rpe.noFeed", true); return; }
    var prev = store[ca] || {};
    var model = RPE.build({
      mint: ca,
      sym: pair && pair.baseToken ? pair.baseToken.symbol : (prev.sym || ""),
      at: Date.now(),
      price: pair ? num(pair.priceUsd) : null,
      mcap: pair ? (num(pair.marketCap) !== null ? num(pair.marketCap) : num(pair.fdv)) : null,
      liq: pair && pair.liquidity ? num(pair.liquidity.usd) : null,
      vol24: pair && pair.volume ? num(pair.volume.h24) : null,
      score: rug ? num(rug.score_normalised) : null,
      grade: null,
      safety: rug ? { score: num(rug.score_normalised), verdict: null } : null,
      t22: prev.t22 || null,
      cluster: prev.cluster || null,
      velocity: prev.velocity || null,
      hands: prev.hands || null,
      beta: prev.beta || null,
      dca: prev.dca || null
    });
    if (!model.ok) { setMsg(rpeMsg, model.error, true); return; }
    report = model;
    renderReport(model);
    setMsg(rpeMsg, "rpe.done", false, { r: model.read, m: model.missing, t: clock() });
  }

  function fmtBag() {
    return {
      t: t,
      usd: usd,
      price: priceFmt,
      pct: pctFmt,
      when: day,
      missing: t("rpe.notRead"),
      title: function (rep) { return t("rpe.title", { s: rep.sym || shortAddr(rep.mint) }); }
    };
  }

  function renderReport(rep) {
    if (!rpeOut) return;
    var blocks = rep.sections.map(function (sec) {
      var rows = sec.rows.map(function (r) {
        var v = r.value === null ? t("rpe.notRead")
          : r.kind === "usd" ? usd(r.value)
            : r.kind === "price" ? priceFmt(r.value)
              : r.kind === "pct" ? pctFmt(r.value)
                : r.kind === "x" ? r.value + "×" : String(r.value);
        return "<tr><td>" + esc(t(r.label)) + "</td><td>" + esc(v) + "</td></tr>";
      }).join("");
      return '<div class="l17-rep"><b>' + esc(t("rpe.sec." + sec.key)) + "</b>" +
        '<div class="l13-tablewrap"><table class="l12-table"><tbody>' + rows + "</tbody></table></div></div>";
    }).join("");
    rpeOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("rpe.readRows"), String(rep.read)) +
        kv(t("rpe.missingRows"), String(rep.missing)) +
        kv(t("rpe.when"), clock(rep.at)) +
      "</div>" +
      '<div class="l17-reps">' + blocks + "</div>" +
      '<p class="l12-note">' + esc(t("rpe.hintOut")) + "</p>";
    [rpeCopy, rpeMd, rpeJson].forEach(function (b) { if (b) b.disabled = false; });
  }

  function download(name, text, mime) {
    try {
      var blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      return true;
    } catch (e) { return false; }
  }

  function markdownNow() {
    return report ? RPE.markdown(report, fmtBag()) : "";
  }

  if (rpeCopy) rpeCopy.addEventListener("click", function () {
    if (!report) { setMsg(rpeMsg, "rpe.needRead", true); return; }
    var text = markdownNow();
    function done() { setMsg(rpeMsg, "rpe.copied", false, { n: text.length }); }
    function fail() { setMsg(rpeMsg, "rpe.copyFail", true); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fail);
    } else {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      } catch (e) { fail(); }
    }
  });
  if (rpeMd) rpeMd.addEventListener("click", function () {
    if (!report) { setMsg(rpeMsg, "rpe.needRead", true); return; }
    var okDl = download(RPE.filename(report, "md"), markdownNow(), "text/markdown;charset=utf-8");
    setMsg(rpeMsg, okDl ? "rpe.savedMd" : "rpe.saveFail", !okDl);
  });
  if (rpeJson) rpeJson.addEventListener("click", function () {
    if (!report) { setMsg(rpeMsg, "rpe.needRead", true); return; }
    var okDl = download(RPE.filename(report, "json"), JSON.stringify(RPE.json(report), null, 2), "application/json;charset=utf-8");
    setMsg(rpeMsg, okDl ? "rpe.savedJson" : "rpe.saveFail", !okDl);
  });

  chipRow(rpeChips, function (ca) { if (rpeInput) rpeInput.value = ca; readReport(ca); });
  if (rpeForm) rpeForm.addEventListener("submit", function (e) { e.preventDefault(); readReport(String(rpeInput.value || "").trim()); });
  [rpeCopy, rpeMd, rpeJson].forEach(function (b) { if (b) b.disabled = true; });

  /* ---------- a language change repaints what is already on screen ---------- */
  if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
    window.AutoCatI18n.onChange(function () {
      try { if (last.pf) renderPriority(last.pf); } catch (e) { /* */ }
      try { if (last.ac) renderCluster(last.ac); } catch (e) { /* */ }
      try { if (last.ps) renderPerp(last.ps); } catch (e) { /* */ }
      try { if (last.dm) renderDex(last.dm); } catch (e) { /* */ }
      try { if (last.t22) renderT22(last.t22); } catch (e) { /* */ }
      try { if (last.sv) renderVelocity(last.sv); } catch (e) { /* */ }
      try { if (last.dh) renderHands(last.dh); } catch (e) { /* */ }
      try { if (last.dca) renderDca(last.dca); } catch (e) { /* */ }
      try { if (last.sb) renderBeta(last.sb); } catch (e) { /* */ }
      try { if (report) renderReport(report); } catch (e) { /* */ }
    });
  }

  /* the scanner hands every Live 17 desk the CA it last scanned */
  window.AutoCatLive17 = {
    onScan: function (ca) {
      if (!ca) return;
      [acInput, dmInput, t22Input, svInput, dhInput, dcaInput, sbInput, rpeInput].forEach(function (el) {
        if (el && !el.value) el.value = ca;
      });
    },
    priority: readPriority,
    cluster: readCluster,
    perp: readPerp,
    dex: readDex,
    t22: readT22,
    velocity: readVelocity,
    hands: readHands,
    dca: readDca,
    beta: readBeta,
    report: readReport
  };
})();
/* <<< live17-dom */
