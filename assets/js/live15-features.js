/* =====================================================================
   AutoCat — the LIVE15 desks.

   This file used to sit inline in index.html (about 57 KB of it). On
   2026-12-08 it moved out so a phone paints the first screen without
   parsing it: index.html loads it only when its section comes near the
   viewport (see the LAZY DESKS loader at the end of the page). The code
   below is unchanged.
   ===================================================================== */
/* =====================================================================
   💎 Live 15 — five more paid-grade desks, pure math (core, no DOM)

   • Funding trace     the wallets behind a launch and who paid them →
                       exchange / bridge / one hand / fresh-wallet reading
   • Accumulation      buys vs sells, dollars of net flow against the pool
                       and the price behind it → one 0–100 score
   • Organic ratio     average ticket, turnover, trades per holder and a
                       flat price on big volume → organic vs wash volume
   • Rule builder      a saved alert rule set evaluated against one live
                       snapshot, every field optional and never guessed
   • Token duel        two mints, seven fields, one risk-weighted winner

   Every input is a shape a free public feed really returns; nothing here
   invents a number. A missing feed is an error key, never a zero.
   ===================================================================== */

/* >>> live15-funding-core */
window.AutoCatFundTrace = (function () {
  "use strict";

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
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function isCa(s) { return B58.test(String(s || "").trim()); }

  /* RugCheck's knownAccounts labels, read as words — the page never maps an
     address to an exchange on its own guess. */
  var CEX = /binance|coinbase|\bokx\b|bybit|kraken|gate\.io|gateio|\bgate\b|mexc|kucoin|bitget|\bhtx\b|huobi|crypto\.com|robinhood|upbit|bithumb|exchange|\bcex\b|hot ?wallet/i;
  var BRIDGE = /bridge|wormhole|portal|debridge|allbridge|axelar|layerzero|stargate|mayan|symbiosis/i;
  var POOL = /pool|\bamm\b|dlmm|liquidity|market|vault|farm|position/i;

  function kindOf(label) {
    var s = String(label || "").trim();
    if (!s) return null;
    if (BRIDGE.test(s)) return "bridge";
    if (CEX.test(s)) return "cex";
    if (POOL.test(s)) return "pool";
    return "other";
  }

  /* x = {
       holders: [{ owner, pct }]                      top holders, pools removed
       wallets: { owner: { funder, funderLabel, firstSeen, sigs, complete } }
       labels:  { address: "Binance hot wallet" }     RugCheck knownAccounts
       launchTime (ms), freshWindowMs
     }
     A wallet the page could not read stays "unread" and is counted against
     the score as unknown — never as clean. */
  function trace(x) {
    x = x || {};
    var holders = (Array.isArray(x.holders) ? x.holders : []).filter(function (h) {
      var own = h && (h.owner || h.address);
      return own && num(h.pct) !== null && num(h.pct) > 0;
    });
    if (!holders.length) return { ok: false, error: "fu.noHolders" };

    var wallets = x.wallets || {};
    var labels = x.labels || {};
    var launch = num(x.launchTime);
    var win = num(x.freshWindowMs) === null ? 24 * 3600000 : num(x.freshWindowMs);

    var rows = [], groups = {};
    var sampled = 0, freshKnown = 0, freshCount = 0, partial = 0;
    var sumPct = 0, freshPct = 0, cexPct = 0, bridgePct = 0, poolPct = 0, unknownPct = 0;
    var funderSeen = 0;

    holders.forEach(function (h) {
      var owner = String(h.owner || h.address);
      var pct = num(h.pct);
      var w = wallets[owner] || null;
      var funder = w && w.funder ? String(w.funder) : null;
      var label = "";
      if (w && w.funderLabel) label = String(w.funderLabel);
      else if (funder && labels[funder]) label = String(labels[funder]);
      var kind = kindOf(label) || "unknown";
      var firstSeen = w ? num(w.firstSeen) : null;
      var known = firstSeen !== null && launch !== null;
      var fresh = false;

      sumPct += pct;
      if (!w) {
        rows.push({
          owner: owner, pct: round(pct, 3), funder: null, label: "", kind: "unread",
          fresh: false, known: false, sigs: null, complete: false, firstSeen: null
        });
        return;
      }
      sampled += 1;
      if (w.complete === false) partial += 1;
      if (known) {
        freshKnown += 1;
        fresh = firstSeen >= launch - win;
        if (fresh) {
          freshCount += 1;
          freshPct += pct;
        }
      }
      if (funder) {
        funderSeen += 1;
        if (!groups[funder]) groups[funder] = { funder: funder, kind: kind, wallets: [], pct: 0 };
        groups[funder].wallets.push(owner);
        groups[funder].pct += pct;
      }
      if (kind === "cex") cexPct += pct;
      else if (kind === "bridge") bridgePct += pct;
      else if (kind === "pool") poolPct += pct;

      rows.push({
        owner: owner, pct: round(pct, 3), funder: funder, label: label, kind: kind,
        fresh: fresh, known: known, sigs: w.sigs === undefined || w.sigs === null ? null : num(w.sigs),
        complete: w.complete === true, firstSeen: firstSeen
      });
    });

    if (!sampled) return { ok: false, error: "fu.noData" };

    /* one hand behind several wallets: only an unlabelled or "other" funder
       that paid two or more of the sampled wallets counts — an exchange hot
       wallet paying twenty strangers is normal. */
    var list = [];
    Object.keys(groups).forEach(function (f) {
      var g = groups[f];
      if (g.wallets.length >= 2 && (g.kind === "unknown" || g.kind === "other")) list.push(g);
    });
    list.sort(function (a, b) { return b.wallets.length - a.wallets.length || b.pct - a.pct; });
    var hubPct = 0;
    var inCluster = {};
    list.forEach(function (g) {
      hubPct += g.pct;
      g.wallets.forEach(function (w) { inCluster[w] = 1; });
    });
    var biggest = list.length ? list[0].wallets.length : 0;

    /* what is left unexplained: an unread wallet, an unlabelled funder that is
       not a fresh wallet and not part of a one-hand cluster */
    unknownPct = 0;
    rows.forEach(function (r) {
      if (r.kind === "unread") { unknownPct += r.pct; return; }
      if (r.kind !== "unknown") return;
      if (r.fresh) return;
      if (r.funder && inCluster[r.funder]) return;
      unknownPct += r.pct;
    });

    var r1 = clamp(freshPct / 25, 0, 1) * 40;
    var r2 = clamp(hubPct / 20, 0, 1) * 30;
    var r3 = clamp(list.length / 3, 0, 1) * 10;
    var r4 = clamp(unknownPct / 40, 0, 1) * 20;
    var risk = Math.round(clamp(r1 + r2 + r3 + r4, 0, 100));
    var band = risk >= 60 ? "danger" : risk >= 30 ? "caution" : "safe";

    var notes = [];
    if (freshKnown) notes.push({ key: "fu.nFresh", vars: { n: freshCount, v: round(freshPct, 2) } });
    else if (launch === null) notes.push({ key: "fu.nNoLaunch" });
    else notes.push({ key: "fu.nNoAge" });
    if (list.length) notes.push({ key: "fu.nHub", vars: { n: list.length, v: round(hubPct, 2), c: biggest } });
    else notes.push({ key: "fu.nNoHub" });
    if (cexPct > 0) notes.push({ key: "fu.nCex", vars: { v: round(cexPct, 2) } });
    if (bridgePct > 0) notes.push({ key: "fu.nBridge", vars: { v: round(bridgePct, 2) } });
    if (poolPct > 0) notes.push({ key: "fu.nPool", vars: { v: round(poolPct, 2) } });
    if (unknownPct > 0) notes.push({ key: "fu.nUnknown", vars: { v: round(unknownPct, 2) } });
    if (funderSeen === 0) notes.push({ key: "fu.nNoFunder" });
    if (partial) notes.push({ key: "fu.nPartial", vars: { n: partial } });
    if (holders.length <= 20) notes.push({ key: "fu.nList", vars: { n: holders.length } });

    return {
      ok: true,
      rows: rows,
      sampled: sampled,
      listed: holders.length,
      launchTime: launch,
      freshCount: freshCount,
      freshKnown: freshKnown,
      freshPct: round(freshPct, 2),
      freshWalletPct: freshKnown ? round(freshCount / freshKnown * 100, 0) : null,
      cexPct: round(cexPct, 2),
      bridgePct: round(bridgePct, 2),
      poolPct: round(poolPct, 2),
      unknownPct: round(unknownPct, 2),
      clusters: list.map(function (g) {
        return { funder: g.funder, wallets: g.wallets.slice(), pct: round(g.pct, 3), count: g.wallets.length };
      }),
      clusterCount: list.length,
      hubPct: round(hubPct, 2),
      biggest: biggest,
      coverage: round(sampled / holders.length * 100, 0),
      risk: risk,
      band: band,
      notes: notes
    };
  }

  return { isCa: isCa, num: num, round: round, kindOf: kindOf, trace: trace };
})();
/* <<< live15-funding-core */

/* >>> live15-accum-core */
window.AutoCatAccumScore = (function () {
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

  /* x = { liq, mcap, priceUsd,
           txns:   { m5|h1|h6|h24: { buys, sells } },
           volume: { m5|h1|h6|h24 },
           change: { m5|h1|h6|h24 } }

     Buy dollars are not published per side, so each window's volume is split
     by its own trade count — an estimate the panel names out loud. */
  function score(x) {
    x = x || {};
    var txns = x.txns || {}, volume = x.volume || {}, change = x.change || {};
    var W = ["m5", "h1", "h6", "h24"];
    var rows = [], byKey = {};

    W.forEach(function (k) {
      var t = txns[k] || null;
      var b = t ? num(t.buys) : null;
      var s = t ? num(t.sells) : null;
      if (b === null || s === null || (b + s) <= 0) return;
      var v = num(volume[k]);
      var imb = (b - s) / (b + s);
      var r = {
        key: k,
        buys: b,
        sells: s,
        trades: b + s,
        vol: v,
        imb: round(imb * 100, 1),
        netUsd: v === null ? null : round(v * imb, 0),
        chg: num(change[k])
      };
      rows.push(r);
      byKey[k] = r;
    });
    if (!rows.length) return { ok: false, error: "ac.noTape" };

    /* the read window: an hour of tape if it has one, else the shortest
       window with enough trades to mean anything */
    var pick = null;
    [["h1", 20], ["m5", 8], ["h6", 30], ["h24", 40]].forEach(function (p) {
      if (pick) return;
      var r = byKey[p[0]];
      if (r && r.trades >= p[1]) pick = r;
    });
    if (!pick) {
      pick = rows.slice().sort(function (a, b) { return b.trades - a.trades; })[0];
    }

    var liq = num(x.liq);
    var imb = pick.imb / 100;
    var netUsd = pick.netUsd;
    var netToLiq = (netUsd !== null && liq !== null && liq > 0) ? netUsd / liq * 100 : null;

    var short = byKey.m5 || byKey.h1 || null;
    var long = byKey.h24 || byKey.h6 || null;
    var trend = (short && long && short !== long) ? (short.imb - long.imb) / 100 : null;

    var c1 = clamp(imb / 0.35, -1, 1) * 45;
    var c2 = netToLiq === null ? 0 : clamp(netToLiq / 5, -1, 1) * 30;
    var c3 = trend === null ? 0 : clamp(trend / 0.4, -1, 1) * 15;
    var div = null;
    if (pick.chg !== null) {
      if (imb > 0.08 && pick.chg <= -2) div = "ac.nDiv1";
      else if (imb < -0.08 && pick.chg >= 2) div = "ac.nDiv2";
    }
    var c4 = div ? (imb > 0 ? 10 : -10) : 0;

    var thin = pick.trades < 10;
    var conf = thin ? 0.5 : 1;
    var total = Math.round(clamp(50 + (c1 + c2 + c3 + c4) / 2 * conf, 0, 100));
    var band = total >= 70 ? "strongUp" : total >= 57 ? "up" : total >= 43 ? "neutral"
      : total >= 30 ? "down" : "strongDown";

    var notes = [];
    notes.push({ key: "ac.nPrimary", vars: { w: t(pick.key) } });
    notes.push({ key: "ac.nEst" });
    if (thin) notes.push({ key: "ac.nThin", vars: { n: pick.trades } });
    if (netToLiq === null) notes.push({ key: "ac.nNoLiq" });
    if (div) notes.push({ key: div });
    if (trend !== null) notes.push({ key: "ac.nTrend", vars: { v: round(trend * 100, 1) } });

    function t(k) {
      return k === "m5" ? "5m" : k === "h1" ? "1h" : k === "h6" ? "6h" : "24h";
    }

    return {
      ok: true,
      score: total,
      accumulator: total >= 50,
      band: band,
      primary: pick.key,
      imb: pick.imb,
      netUsd: netUsd,
      netToLiq: netToLiq === null ? null : round(netToLiq, 2),
      trend: trend === null ? null : round(trend * 100, 1),
      divergence: div,
      thin: thin,
      liq: liq,
      rows: rows,
      notes: notes
    };
  }

  return { score: score, num: num, round: round };
})();
/* <<< live15-accum-core */

/* >>> live15-organic-core */
window.AutoCatOrganic = (function () {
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

  /* x = { liq, mcap, holders,
           txns:   { m5|h1|h6|h24: { buys, sells } },
           volume: { m5|h1|h6|h24 },
           change: { h24 } }

     Five reads, each one 0–100 organic, weighted by the ones that answered.
     A wash ring leaves four marks: a tiny average ticket, turnover far above
     the pool, thousands of trades on a small holder base, and a flat price
     carried by all that volume. */
  function ratio(x) {
    x = x || {};
    var txns = x.txns || {}, volume = x.volume || {}, change = x.change || {};
    var t24 = txns.h24 || null;
    var n24 = null;
    if (t24) {
      var b24 = num(t24.buys), s24 = num(t24.sells);
      if (b24 !== null && s24 !== null) n24 = b24 + s24;
    }
    var v24 = num(volume.h24);
    if (!n24 && v24 === null) return { ok: false, error: "og.noTape" };

    var liq = num(x.liq), holders = num(x.holders);
    var avgSize = (v24 !== null && n24) ? v24 / n24 : null;
    var turnover = (v24 !== null && liq !== null && liq > 0) ? v24 / liq : null;
    var perHolder = (n24 && holders !== null && holders > 0) ? n24 / holders : null;
    var imb = null;
    if (n24) imb = (num(t24.buys) - num(t24.sells)) / n24;
    var chg24 = num(change.h24);

    function sizeScore(a) {
      if (a === null || a <= 0) return a === null ? null : 0;
      var lg = Math.log(a) / Math.LN10;
      return clamp((lg - 0.3) / 1.9, 0, 1) * 100;
    }
    function turnScore(t) {
      if (t === null) return null;
      return clamp(1 - (t - 5) / 45, 0, 1) * 100;
    }
    function holderScore(p) {
      if (p === null) return null;
      return clamp(1 - (p - 2) / 25, 0, 1) * 100;
    }
    function balScore(b) {
      if (b === null) return null;
      /* a perfectly even buy/sell split on a busy tape is the bot's signature;
         a real crowd leans one way */
      return clamp(Math.abs(b) / 0.3, 0, 1) * 60 + 30;
    }
    function flatScore() {
      if (chg24 === null || turnover === null) return null;
      return (Math.abs(chg24) < 2 && turnover > 10) ? 25 : 95;
    }

    var parts = [
      { key: "og.avgSize", score: sizeScore(avgSize), weight: 30 },
      { key: "og.turnover", score: turnScore(turnover), weight: 20 },
      { key: "og.perHolder", score: holderScore(perHolder), weight: 20 },
      { key: "og.balance", score: balScore(imb), weight: 20 },
      { key: "og.flat", score: flatScore(), weight: 10 }
    ];
    var sum = 0, used = 0;
    parts.forEach(function (p) {
      if (p.score === null) return;
      sum += p.score * p.weight;
      used += p.weight;
    });
    var organic = used > 0 ? Math.round(sum / used) : null;
    if (organic === null) return { ok: false, error: "og.noTape" };
    var wash = 100 - organic;
    var band = organic >= 70 ? "clean" : organic >= 45 ? "mixed" : "botHeavy";

    var rows = [];
    ["m5", "h1", "h6", "h24"].forEach(function (k) {
      var t = txns[k] || null;
      var b = t ? num(t.buys) : null;
      var s = t ? num(t.sells) : null;
      if (b === null || s === null) return;
      var v = num(volume[k]);
      rows.push({
        key: k,
        buys: b,
        sells: s,
        trades: b + s,
        vol: v,
        avg: (v !== null && (b + s) > 0) ? round(v / (b + s), 2) : null
      });
    });

    var notes = [];
    if (avgSize !== null) notes.push({ key: "og.nSize", vars: { v: round(avgSize, 2) } });
    if (turnover !== null) notes.push({ key: "og.nTurn", vars: { v: round(turnover, 1) } });
    if (perHolder !== null) notes.push({ key: "og.nPer", vars: { v: round(perHolder, 1) } });
    if (parts[4].score !== null && parts[4].score < 50) notes.push({ key: "og.nFlat", vars: { v: chg24 } });
    if (holders === null) notes.push({ key: "og.nNoHolders" });
    notes.push({ key: "og.note" });

    return {
      ok: true,
      organic: organic,
      wash: wash,
      band: band,
      avgSize: avgSize === null ? null : round(avgSize, 2),
      turnover: turnover === null ? null : round(turnover, 2),
      perHolder: perHolder === null ? null : round(perHolder, 2),
      imbalance: imb === null ? null : round(imb * 100, 1),
      parts: parts.map(function (p) {
        return { key: p.key, score: p.score === null ? null : Math.round(p.score), weight: p.weight };
      }),
      rows: rows,
      notes: notes
    };
  }

  return { ratio: ratio, num: num, round: round };
})();
/* <<< live15-organic-core */

/* >>> live15-rule-core */
window.AutoCatRuleBuilder = (function () {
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

  var METRICS = [
    { id: "vol5", key: "rb.vol5", unit: "usd" },
    { id: "volX", key: "rb.volX", unit: "x" },
    { id: "mcap", key: "rb.mcap", unit: "usd" },
    { id: "liq", key: "rb.liq", unit: "usd" },
    { id: "chg5", key: "rb.chg5", unit: "pct" },
    { id: "chg1h", key: "rb.chg1h", unit: "pct" },
    { id: "chg24", key: "rb.chg24", unit: "pct" },
    { id: "score", key: "rb.score", unit: "n" },
    { id: "bs", key: "rb.bs", unit: "x" },
    { id: "price", key: "rb.price", unit: "usd" }
  ];
  var OPS = [">=", "<=", ">", "<"];

  function metricOf(id) {
    for (var i = 0; i < METRICS.length; i += 1) if (METRICS[i].id === id) return METRICS[i];
    return null;
  }

  function bestPair(dex) {
    var pairs = ((dex && dex.pairs) || []).filter(function (p) { return p && p.chainId === "solana"; });
    pairs.sort(function (a, b) {
      return (num(b.liquidity && b.liquidity.usd) || 0) - (num(a.liquidity && a.liquidity.usd) || 0);
    });
    return pairs[0] || null;
  }

  /* Safety 0–100 from the RugCheck report, the same reading the page's AI
     score uses: score_normalised is a risk number, so it is subtracted. */
  function safetyOf(report) {
    if (!report) return null;
    var rug = num(report.score_normalised);
    if (rug === null) rug = num(report.score);
    if (rug === null) return null;
    return Math.round(clamp(100 - rug, 0, 100));
  }

  /* one CA's two free reads → the numbers a rule can ask about */
  function snapshot(src) {
    src = src || {};
    var dex = src.dex || null, report = src.report || null;
    var pair = bestPair(dex);
    var vol5 = num(pair && pair.volume && pair.volume.m5);
    var vol24 = num(pair && pair.volume && pair.volume.h24);
    var h1 = pair && pair.txns && pair.txns.h1;
    var b = h1 ? num(h1.buys) : null;
    var s = h1 ? num(h1.sells) : null;
    var price = num(pair && pair.priceUsd);
    if (price === null && report) price = num(report.priceUsd);
    var liq = num(pair && pair.liquidity && pair.liquidity.usd);
    if (liq === null && report) liq = num(report.totalMarketLiquidity);
    var mc = num(pair && pair.marketCap);
    if (mc === null) mc = num(pair && pair.fdv);
    if (mc === null && report) mc = num(report.marketCap);
    return {
      ca: src.ca || "",
      sym: (report && report.tokenMeta && (report.tokenMeta.symbol || report.tokenMeta.name)) ||
        (pair && pair.baseToken && pair.baseToken.symbol) || "",
      price: price,
      liq: liq,
      mcap: mc,
      vol5: vol5,
      vol24: vol24,
      volX: (vol5 !== null && vol24 !== null && vol24 > 0) ? round(vol5 / (vol24 / 288), 2) : null,
      chg5: num(pair && pair.priceChange && pair.priceChange.m5),
      chg1h: num(pair && pair.priceChange && pair.priceChange.h1),
      chg24: num(pair && pair.priceChange && pair.priceChange.h24),
      holders: report ? num(report.totalHolders) : null,
      score: safetyOf(report),
      bs: (b !== null && s !== null && s > 0) ? round(b / s, 2) : null,
      at: Date.now()
    };
  }

  /* a rule is { metric, op, value } — anything else is dropped, so a bad
     stored rule can never fire */
  function clean(rule) {
    if (!rule) return null;
    var m = metricOf(rule.metric);
    if (!m) return null;
    var op = String(rule.op || "");
    if (OPS.indexOf(op) === -1) return null;
    var v = num(rule.value);
    if (v === null) return null;
    return { metric: m.id, op: op, value: v };
  }
  function cleanAll(rules) {
    return (Array.isArray(rules) ? rules : []).map(clean).filter(Boolean);
  }

  function testOp(op, a, b) {
    if (op === ">=") return a >= b;
    if (op === "<=") return a <= b;
    if (op === ">") return a > b;
    return a < b;
  }

  function evaluate(rules, snap) {
    var list = cleanAll(rules);
    if (!list.length) return { ok: false, error: "rb.empty" };
    snap = snap || {};
    var rows = [], hit = 0, unknown = 0;
    list.forEach(function (r) {
      var m = metricOf(r.metric);
      var actual = num(snap[r.metric]);
      var row = {
        metric: r.metric,
        key: m.key,
        op: r.op,
        value: r.value,
        unit: m.unit,
        actual: actual,
        state: "unknown"
      };
      if (actual !== null) {
        row.state = testOp(r.op, actual, r.value) ? "hit" : "miss";
        if (row.state === "hit") hit += 1;
      } else {
        unknown += 1;
      }
      rows.push(row);
    });
    return { ok: true, rows: rows, hit: hit, total: rows.length, unknown: unknown, snap: snap };
  }

  return {
    METRICS: METRICS,
    OPS: OPS,
    metricOf: metricOf,
    bestPair: bestPair,
    safetyOf: safetyOf,
    snapshot: snapshot,
    clean: clean,
    cleanAll: cleanAll,
    evaluate: evaluate,
    num: num
  };
})();
/* <<< live15-rule-core */

/* >>> live15-duel-core */
window.AutoCatDuel = (function () {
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

  /* side = { ca, sym, safety, risk, liq, vol24, chg1h, mcap, holders } */
  var DEFS = [
    { key: "du.safety", id: "safety", weight: 30, dir: 1, fmt: "n100" },
    { key: "du.risk", id: "risk", weight: 25, dir: -1, fmt: "n100" },
    { key: "du.liq", id: "liq", weight: 15, dir: 1, fmt: "usd" },
    { key: "du.vol", id: "vol24", weight: 10, dir: 1, fmt: "usd" },
    { key: "du.mom", id: "chg1h", weight: 10, dir: 1, fmt: "pct" },
    { key: "du.depth", id: "depth", weight: 5, dir: 1, fmt: "pct" },
    { key: "du.turn", id: "turnover", weight: 5, dir: 1, fmt: "x" }
  ];

  function depthOf(side) {
    var liq = num(side.liq), mc = num(side.mcap);
    if (liq === null || mc === null || mc <= 0) return null;
    return round(liq / mc * 100, 2);
  }
  /* how many times the pool turned over in a day */
  function turnoverOf(side) {
    var liq = num(side.liq), vol = num(side.vol24);
    if (liq === null || vol === null || liq <= 0) return null;
    return round(vol / liq, 2);
  }
  function valueOf(side, id) {
    if (id === "depth") return depthOf(side);
    if (id === "turnover") return turnoverOf(side);
    return num(side[id]);
  }

  function compare(x) {
    x = x || {};
    var a = x.a || {}, b = x.b || {};
    if (!a.ca && !a.sym) return { ok: false, error: "du.noA" };
    if (!b.ca && !b.sym) return { ok: false, error: "du.noB" };

    var rows = [], wins = { a: 0, b: 0, tie: 0, none: 0 };
    var sumA = 0, sumB = 0, used = 0;

    DEFS.forEach(function (d) {
      var va = valueOf(a, d.id);
      var vb = valueOf(b, d.id);
      var win = "none";
      if (va !== null && vb !== null) {
        if (va === vb) win = "tie";
        else win = ((va > vb) === (d.dir === 1)) ? "a" : "b";
      }
      wins[win] += 1;
      if (va !== null && vb !== null) {
        var tot = Math.abs(va) + Math.abs(vb);
        var share = tot > 0 ? (d.dir === 1 ? va : vb) / tot : 0.5;
        share = clamp(share, 0, 1);
        sumA += share * d.weight;
        sumB += (1 - share) * d.weight;
        used += d.weight;
      }
      rows.push({
        key: d.key,
        id: d.id,
        fmt: d.fmt,
        weight: d.weight,
        a: va,
        b: vb,
        win: win
      });
    });

    if (!used) return { ok: false, error: "du.noRows", rows: rows };
    var scoreA = Math.round(sumA / used * 100);
    var scoreB = Math.round(sumB / used * 100);
    var diff = scoreA - scoreB;
    /* one field is not a duel: below 40 of 100 weight the table says so */
    var winner = used < 40 ? "few"
      : Math.abs(diff) >= 5 ? (diff > 0 ? "a" : "b") : "tie";

    var notes = [];
    notes.push({ key: "du.nWeight" });
    if (winner === "few") notes.push({ key: "du.nThin", vars: { n: used } });
    if (used < 100) notes.push({ key: "du.nPartial", vars: { n: used } });
    if (rows.some(function (r) { return r.win === "none"; })) notes.push({ key: "du.nNone" });
    notes.push({ key: "du.note" });

    return {
      ok: true,
      rows: rows,
      wins: wins,
      scoreA: scoreA,
      scoreB: scoreB,
      diff: diff,
      used: used,
      winner: winner,
      aSym: a.sym || "A",
      bSym: b.sym || "B",
      a: a,
      b: b,
      notes: notes
    };
  }

  return { compare: compare, DEFS: DEFS, depthOf: depthOf, turnoverOf: turnoverOf, num: num };
})();
/* <<< live15-duel-core */

/* >>> live15-dom */
(function () {
  "use strict";

  var FT = window.AutoCatFundTrace, AC = window.AutoCatAccumScore, OG = window.AutoCatOrganic,
    RB = window.AutoCatRuleBuilder, DU = window.AutoCatDuel;
  if (!FT || !AC || !OG || !RB || !DU) return;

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
  function setMsg(el, key, err, vars) {
    if (!el) return;
    el.textContent = t(key, vars);
    el.className = "scan-msg" + (err ? " err" : "");
  }
  function bandClass(band) {
    return band === "danger" || band === "high" || band === "risky" || band === "botHeavy" || band === "strongDown" || band === "down"
      ? "down"
      : band === "caution" || band === "mid" || band === "warn" || band === "mixed" || band === "neutral" ? "" : "up";
  }
  function noteList(notes) {
    if (!notes || !notes.length) return "";
    return '<ul class="l12-review">' + notes.map(function (n) {
      return "<li>" + esc(t(n.key, n.vars || {})) + "</li>";
    }).join("") + "</ul>";
  }

  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var RUG = "https://api.rugcheck.xyz/v1/tokens/";
  var BONK = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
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

  function bestPair(dex) { return RB.bestPair(dex); }
  function symOf(dex, report, ca) {
    var pair = bestPair(dex);
    return (report && report.tokenMeta && (report.tokenMeta.symbol || report.tokenMeta.name)) ||
      (pair && pair.baseToken && pair.baseToken.symbol) || shortAddr(ca);
  }
  function launchOf(dex, report) {
    var pair = bestPair(dex);
    var ms = num(pair && pair.pairCreatedAt);
    if (ms !== null) return ms;
    var mk = (report && report.markets) || [];
    for (var i = 0; i < mk.length; i += 1) {
      var at = mk[i] && mk[i].lp && num(mk[i].lp.createdAt);
      if (at !== null) return at > 1e11 ? at : at * 1000;
    }
    /* RugCheck's first sighting of the mint, when no pair time exists */
    var det = report && report.detectedAt ? String(report.detectedAt).replace(/(\.\d{3})\d+/, "$1") : "";
    if (det) {
      var dms = Date.parse(det);
      if (isFinite(dms)) return dms;
    }
    return null;
  }
  function safetyOf(report) { return RB.safetyOf(report); }
  function riskOf(report) {
    if (!report) return null;
    var rug = num(report.score_normalised);
    if (rug === null) rug = num(report.score);
    if (rug === null) return null;
    return Math.round(Math.min(100, Math.max(0, rug)));
  }

  var last = { fu: null, ac: null, og: null, rb: null, du: null };

  /* =====================================================================
     🧬 DEV & FRESH-WALLET FUNDING TRACER
     ===================================================================== */
  var fuForm = $("fuForm"), fuInput = $("fuInput"), fuOut = $("fuOut"), fuMsg = $("fuMsg"), fuChips = $("fuChips");

  async function readWallet(owner) {
    try {
      var rows = await window.AutoCatChain.call("getSignaturesForAddress", [owner, { limit: 1000 }], 9000);
      if (!Array.isArray(rows) || !rows.length) return null;
      var complete = rows.length < 1000;
      var first = rows[rows.length - 1];
      var out = {
        sigs: rows.length,
        complete: complete,
        firstSeen: num(first.blockTime) === null ? null : num(first.blockTime) * 1000,
        funder: null,
        funderLabel: ""
      };
      if (complete && first.signature) {
        try {
          var tx = await window.AutoCatChain.call("getTransaction",
            [first.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 2, commitment: "confirmed" }], 9000);
          var keys = tx && tx.transaction && tx.transaction.message && tx.transaction.message.accountKeys;
          var payer = keys && keys[0] && (keys[0].pubkey || keys[0]);
          if (payer && String(payer) !== owner) out.funder = String(payer);
        } catch (e) { /* the age still stands; the funder stays unknown */ }
      }
      return out;
    } catch (e) { return null; }
  }

  async function readFunding(ca) {
    if (!isCa(ca)) { setMsg(fuMsg, "x.badCa", true); return; }
    setMsg(fuMsg, "x.loading", false);
    if (fuOut) fuOut.innerHTML = "";
    var report = null, dex = null;
    try { report = await getJson(RUG + encodeURIComponent(ca) + "/report", 16000); } catch (e) { report = null; }
    try { dex = await getJson(DEX + encodeURIComponent(ca), 12000); } catch (e) { dex = null; }
    if (!report) { setMsg(fuMsg, "x.fail", true); return; }

    var pools = window.AutoCatFloat ? window.AutoCatFloat.pools(report) : {};
    var holders = (Array.isArray(report.topHolders) ? report.topHolders : []).filter(function (h) {
      var a = String((h && (h.owner || h.address)) || "");
      return a && !pools[a] && num(h.pct) > 0;
    }).sort(function (a, b) { return num(b.pct) - num(a.pct); }).slice(0, 5)
      .map(function (h) { return { owner: String(h.owner || h.address), pct: num(h.pct) }; });
    if (!holders.length) { setMsg(fuMsg, "fu.noHolders", true); return; }

    var wallets = {};
    for (var i = 0; i < holders.length; i += 1) {
      setMsg(fuMsg, "fu.reading", false, { i: i + 1, n: holders.length });
      var w = await readWallet(holders[i].owner);
      if (w) wallets[holders[i].owner] = w;
    }
    var labels = {};
    var known = report.knownAccounts || {};
    Object.keys(known).forEach(function (a) {
      if (known[a] && known[a].name) labels[a] = String(known[a].name);
    });

    var model = FT.trace({
      holders: holders,
      wallets: wallets,
      labels: labels,
      launchTime: launchOf(dex, report),
      freshWindowMs: 24 * 3600000
    });
    if (!model.ok) { setMsg(fuMsg, model.error, true); return; }
    last.fu = { model: model, sym: symOf(dex, report, ca) };
    renderFunding(model, last.fu.sym);
    setMsg(fuMsg, "fu.done", false, { n: model.sampled, a: model.listed });
  }

  function kindLabel(kind) {
    if (kind === "cex") return t("fu.kCex");
    if (kind === "bridge") return t("fu.kBridge");
    if (kind === "pool") return t("fu.kPool");
    if (kind === "other") return t("fu.kOther");
    if (kind === "unread") return t("fu.kUnread");
    return t("fu.kUnknown");
  }

  function renderFunding(m, sym) {
    if (!fuOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr>" +
        "<td>" + acct(r.owner) + "</td>" +
        "<td>" + r.pct.toFixed(2) + "%</td>" +
        "<td>" + (r.funder ? acct(r.funder) + (r.label ? ' <span class="l15-tag">' + esc(r.label) + "</span>" : "") : t("fu.none")) + "</td>" +
        "<td>" + esc(kindLabel(r.kind)) + "</td>" +
        '<td class="' + (r.fresh ? "down" : "") + '">' + (r.known ? (r.fresh ? t("fu.yes") : t("fu.no")) : "—") + "</td>" +
        "<td>" + (r.sigs === null ? "—" : nFmt(r.sigs) + (r.complete ? "" : "+")) + "</td>" +
        "</tr>";
    }).join("");
    var gradeKey = m.band === "danger" ? "fu.gDanger" : m.band === "caution" ? "fu.gCaution" : "fu.gSafe";
    fuOut.innerHTML =
      '<div class="l12-score"><b class="' + bandClass(m.band) + '">' + m.risk + '</b><div><span>' + esc(t("fu.risk")) +
        "</span><em>" + esc(t(gradeKey)) + " · " + esc(sym) + "</em></div></div>" +
      '<div class="l12-bar"><i style="width:' + m.risk + '%"></i></div>' +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("fu.fresh")) + "</span><b>" + (m.freshKnown ? m.freshPct.toFixed(2) + "%" : "—") + "</b></div>" +
        "<div><span>" + esc(t("fu.cex")) + "</span><b>" + (m.cexPct > 0 ? m.cexPct.toFixed(2) + "%" : "—") + "</b></div>" +
        "<div><span>" + esc(t("fu.bridge")) + "</span><b>" + (m.bridgePct > 0 ? m.bridgePct.toFixed(2) + "%" : "—") + "</b></div>" +
        "<div><span>" + esc(t("fu.hub")) + "</span><b>" + (m.hubPct > 0 ? m.hubPct.toFixed(2) + "%" : "—") + "</b></div>" +
        "<div><span>" + esc(t("fu.coverage")) + "</span><b>" + m.coverage + "%</b></div>" +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("fu.wallet")) + "</th><th>" + esc(t("fu.share")) + "</th><th>" + esc(t("fu.funder")) +
        "</th><th>" + esc(t("fu.kind")) + "</th><th>" + esc(t("fu.freshQ")) + "</th><th>" + esc(t("fu.sigs")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      noteList(m.notes);
  }

  if (fuForm) {
    fuForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readFunding(String(fuInput.value || "").trim());
    });
    chipRow(fuChips, function (ca) { fuInput.value = ca; readFunding(ca); });
  }

  /* =====================================================================
     🐋 WHALE ACCUMULATION vs DISTRIBUTION SCORE
     ===================================================================== */
  var acForm = $("acForm"), acInput = $("acInput"), acOut = $("acOut"), acMsg = $("acMsg"), acChips = $("acChips");

  function dexShape(dex) {
    var pair = bestPair(dex);
    if (!pair) return null;
    return {
      liq: num(pair.liquidity && pair.liquidity.usd),
      mcap: num(pair.marketCap) === null ? num(pair.fdv) : num(pair.marketCap),
      priceUsd: num(pair.priceUsd),
      txns: pair.txns || {},
      volume: pair.volume || {},
      change: pair.priceChange || {}
    };
  }

  async function readAccum(ca) {
    if (!isCa(ca)) { setMsg(acMsg, "x.badCa", true); return; }
    setMsg(acMsg, "x.loading", false);
    if (acOut) acOut.innerHTML = "";
    var dex = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    var shape = dexShape(dex);
    if (!shape) { setMsg(acMsg, "ac.noTape", true); return; }
    var model = AC.score(shape);
    if (!model.ok) { setMsg(acMsg, model.error, true); return; }
    last.ac = { model: model, sym: symOf(dex, null, ca) };
    renderAccum(model, last.ac.sym);
    setMsg(acMsg, "ac.done", false, { n: last.ac.sym });
  }

  function bandLabel(band) {
    if (band === "strongUp") return t("ac.strongUp");
    if (band === "up") return t("ac.up");
    if (band === "down") return t("ac.down");
    if (band === "strongDown") return t("ac.strongDown");
    return t("ac.neutral");
  }

  function renderAccum(m, sym) {
    if (!acOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr>" +
        "<td>" + esc(r.key) + "</td>" +
        "<td>" + nFmt(r.buys) + "</td>" +
        "<td>" + nFmt(r.sells) + "</td>" +
        "<td>" + usd(r.vol) + "</td>" +
        '<td class="' + (r.imb >= 0 ? "up" : "down") + '">' + pctFmt(r.imb, 1) + "</td>" +
        "<td>" + (r.netUsd === null ? "—" : usd(r.netUsd)) + "</td>" +
        "<td>" + pctFmt(r.chg, 2) + "</td>" +
        "</tr>";
    }).join("");
    acOut.innerHTML =
      '<div class="l12-score"><b class="' + bandClass(m.band) + '">' + m.score + '</b><div><span>' + esc(t("ac.score")) +
        "</span><em>" + esc(bandLabel(m.band)) + " · " + esc(sym) + "</em></div></div>" +
      '<div class="l12-bar"><i style="width:' + m.score + '%"></i></div>' +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("ac.window")) + "</span><b>" + esc(m.primary) + "</b></div>" +
        "<div><span>" + esc(t("ac.side")) + "</span><b>" + pctFmt(m.imb, 1) + "</b></div>" +
        "<div><span>" + esc(t("ac.net")) + "</span><b>" + (m.netUsd === null ? "—" : usd(m.netUsd)) + "</b></div>" +
        "<div><span>" + esc(t("ac.vsLiq")) + "</span><b>" + (m.netToLiq === null ? "—" : pctFmt(m.netToLiq, 2)) + "</b></div>" +
        "<div><span>" + esc(t("ac.trend")) + "</span><b>" + (m.trend === null ? "—" : pctFmt(m.trend, 1)) + "</b></div>" +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("ac.tWindow")) + "</th><th>" + esc(t("ac.buys")) + "</th><th>" + esc(t("ac.sells")) +
        "</th><th>" + esc(t("ac.vol")) + "</th><th>" + esc(t("ac.side")) + "</th><th>" + esc(t("ac.net")) +
        "</th><th>" + esc(t("ac.chg")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      noteList(m.notes);
  }

  if (acForm) {
    acForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readAccum(String(acInput.value || "").trim());
    });
    chipRow(acChips, function (ca) { acInput.value = ca; readAccum(ca); });
  }

  /* =====================================================================
     🤖 ORGANIC vs WASH VOLUME RATIO
     ===================================================================== */
  var ogForm = $("ogForm"), ogInput = $("ogInput"), ogOut = $("ogOut"), ogMsg = $("ogMsg"), ogChips = $("ogChips");

  async function readOrganic(ca) {
    if (!isCa(ca)) { setMsg(ogMsg, "x.badCa", true); return; }
    setMsg(ogMsg, "x.loading", false);
    if (ogOut) ogOut.innerHTML = "";
    var dex = null, report = null;
    var jobs = await Promise.allSettled([
      getJson(DEX + encodeURIComponent(ca), 14000),
      getJson(RUG + encodeURIComponent(ca) + "/report", 16000)
    ]);
    if (jobs[0].status === "fulfilled") dex = jobs[0].value;
    if (jobs[1].status === "fulfilled") report = jobs[1].value;
    var shape = dexShape(dex);
    if (!shape) { setMsg(ogMsg, "og.noTape", true); return; }
    shape.holders = report ? num(report.totalHolders) : null;
    var model = OG.ratio(shape);
    if (!model.ok) { setMsg(ogMsg, model.error, true); return; }
    last.og = { model: model, sym: symOf(dex, report, ca) };
    renderOrganic(model, last.og.sym);
    setMsg(ogMsg, "og.done", false, { n: last.og.sym });
  }

  function renderOrganic(m, sym) {
    if (!ogOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr>" +
        "<td>" + esc(r.key) + "</td>" +
        "<td>" + nFmt(r.trades) + "</td>" +
        "<td>" + usd(r.vol) + "</td>" +
        "<td>" + (r.avg === null ? "—" : usd(r.avg)) + "</td>" +
        "<td>" + nFmt(r.buys) + " / " + nFmt(r.sells) + "</td>" +
        "</tr>";
    }).join("");
    var grade = m.band === "clean" ? t("og.clean") : m.band === "mixed" ? t("og.mixed") : t("og.botHeavy");
    ogOut.innerHTML =
      '<div class="l12-score"><b class="' + bandClass(m.band) + '">' + m.organic + '</b><div><span>' + esc(t("og.organic")) +
        "</span><em>" + esc(grade) + " · " + esc(sym) + "</em></div></div>" +
      '<div class="l14-stack" role="img" aria-label="' + esc(t("og.split")) + '">' +
        '<i style="width:' + m.organic + '%;background:var(--green)"></i>' +
        '<i style="width:' + m.wash + '%;background:#ff7b7b"></i>' +
      "</div>" +
      '<div class="l14-legend"><span><b style="background:var(--green)"></b>' + esc(t("og.organic")) + " " + m.organic +
        '%</span><span><b style="background:#ff7b7b"></b>' + esc(t("og.bot")) + " " + m.wash + "%</span></div>" +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("og.avgSize")) + "</span><b>" + (m.avgSize === null ? "—" : usd(m.avgSize)) + "</b></div>" +
        "<div><span>" + esc(t("og.turnover")) + "</span><b>" + (m.turnover === null ? "—" : m.turnover.toFixed(1) + "×") + "</b></div>" +
        "<div><span>" + esc(t("og.perHolder")) + "</span><b>" + (m.perHolder === null ? "—" : m.perHolder < 1 ? m.perHolder.toFixed(2) : m.perHolder.toFixed(1)) + "</b></div>" +
        "<div><span>" + esc(t("og.balance")) + "</span><b>" + (m.imbalance === null ? "—" : pctFmt(m.imbalance, 1)) + "</b></div>" +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("og.tWindow")) + "</th><th>" + esc(t("og.txns")) + "</th><th>" + esc(t("og.vol")) +
        "</th><th>" + esc(t("og.avg")) + "</th><th>" + esc(t("og.sides")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      noteList(m.notes);
  }

  if (ogForm) {
    ogForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readOrganic(String(ogInput.value || "").trim());
    });
    chipRow(ogChips, function (ca) { ogInput.value = ca; readOrganic(ca); });
  }

  /* =====================================================================
     🔔 CUSTOM ALERT RULE BUILDER
     ===================================================================== */
  var rbForm = $("rbForm"), rbMetric = $("rbMetric"), rbOp = $("rbOp"), rbValue = $("rbValue"),
    rbList = $("rbList"), rbTestForm = $("rbTestForm"), rbInput = $("rbInput"),
    rbOut = $("rbOut"), rbMsg = $("rbMsg"), rbArm = $("rbArm"), rbClear = $("rbClear");
  var LS_RULES = "autocat_rule_builder_v1";
  var rules = [], armTimer = null, armed = false, lastHits = {};

  function loadRules() {
    try {
      var raw = localStorage.getItem(LS_RULES);
      var parsed = raw ? JSON.parse(raw) : [];
      rules = RB.cleanAll(parsed);
    } catch (e) { rules = []; }
  }
  function saveRules() {
    try { localStorage.setItem(LS_RULES, JSON.stringify(rules)); return true; } catch (e) { return false; }
  }
  function fillSelects() {
    if (rbMetric && !rbMetric.options.length) {
      RB.METRICS.forEach(function (m) {
        var o = document.createElement("option");
        o.value = m.id;
        o.textContent = t(m.key);
        rbMetric.appendChild(o);
      });
    }
    if (rbOp && !rbOp.options.length) {
      RB.OPS.forEach(function (op) {
        var o = document.createElement("option");
        o.value = op;
        o.textContent = op;
        rbOp.appendChild(o);
      });
    }
  }
  function fmtByUnit(v, unit) {
    if (v === null) return "—";
    if (unit === "usd") return usd(v);
    if (unit === "pct") return pctFmt(v, 2);
    if (unit === "x") return v.toFixed(2) + "×";
    return nFmt(v);
  }
  function renderRules() {
    if (!rbList) return;
    if (!rules.length) {
      /* no rules, no list: an empty role="list" is what an accessibility audit
         reports, and there is nothing here to list yet */
      rbList.removeAttribute("role");
      rbList.innerHTML = '<p class="l13-sub">' + esc(t("rb.empty")) + "</p>";
      return;
    }
    /* the items below carry role="listitem", so the container needs its list
       role exactly while they exist */
    rbList.setAttribute("role", "list");
    rbList.innerHTML = rules.map(function (r, i) {
      var m = RB.metricOf(r.metric);
      return '<div class="l15-rule" role="listitem" data-i="' + i + '">' +
        '<b>' + esc(m ? t(m.key) : r.metric) + "</b>" +
        "<span>" + esc(r.op) + " " + esc(fmtByUnit(r.value, m ? m.unit : "n")) + "</span>" +
        '<button type="button" class="l15-x" data-del="' + i + '" aria-label="' + esc(t("rb.remove")) + '">×</button>' +
        "</div>";
    }).join("");
  }
  if (rbList) {
    rbList.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-del]") : null;
      if (!b) return;
      var i = Number(b.getAttribute("data-del"));
      rules.splice(i, 1);
      saveRules();
      renderRules();
    });
  }
  if (rbForm) {
    rbForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var rule = RB.clean({
        metric: rbMetric ? rbMetric.value : "",
        op: rbOp ? rbOp.value : ">=",
        value: rbValue ? rbValue.value : ""
      });
      if (!rule) { setMsg(rbMsg, "rb.badRule", true); return; }
      rules.push(rule);
      saveRules();
      renderRules();
      setMsg(rbMsg, "rb.saved", false, { n: rules.length });
    });
  }
  if (rbClear) {
    rbClear.addEventListener("click", function () {
      rules = [];
      saveRules();
      renderRules();
      if (rbOut) rbOut.innerHTML = "";
      setMsg(rbMsg, "rb.cleared", false);
    });
  }

  async function snapOf(ca) {
    var dex = null, report = null;
    var jobs = await Promise.allSettled([
      getJson(DEX + encodeURIComponent(ca), 14000),
      getJson(RUG + encodeURIComponent(ca) + "/report", 16000)
    ]);
    if (jobs[0].status === "fulfilled") dex = jobs[0].value;
    if (jobs[1].status === "fulfilled") report = jobs[1].value;
    if (!dex && !report) return null;
    return RB.snapshot({ ca: ca, dex: dex, report: report });
  }

  async function testRules(quiet) {
    var ca = String(rbInput ? rbInput.value : "").trim();
    if (!isCa(ca)) { if (!quiet) setMsg(rbMsg, "x.badCa", true); return null; }
    if (!rules.length) { if (!quiet) setMsg(rbMsg, "rb.empty", true); return null; }
    if (!quiet) setMsg(rbMsg, "x.loading", false);
    var snap = await snapOf(ca);
    if (!snap) { if (!quiet) setMsg(rbMsg, "rb.snapFail", true); return null; }
    var res = RB.evaluate(rules, snap);
    if (!res.ok) { if (!quiet) setMsg(rbMsg, res.error, true); return null; }
    last.rb = { res: res, sym: snap.sym || shortAddr(ca) };
    renderRules2(res, last.rb.sym);
    var fresh = [];
    res.rows.forEach(function (r, i) {
      if (r.state === "hit" && !lastHits[i]) fresh.push(r);
    });
    var hits = {};
    res.rows.forEach(function (r, i) { if (r.state === "hit") hits[i] = 1; });
    lastHits = hits;
    if (quiet) {
      if (fresh.length) {
        setMsg(rbMsg, "rb.fired", false, { n: fresh.length, s: last.rb.sym });
        notify(fresh.length, last.rb.sym);
      }
    } else {
      setMsg(rbMsg, "rb.done", false, { n: res.hit, t: res.total });
    }
    return res;
  }

  function notify(n, sym) {
    try {
      if (typeof Notification === "function" && Notification.permission === "granted") {
        new Notification("AutoCat alert", { body: t("rb.notify", { n: n, s: sym }) });
      }
    } catch (e) { /* the on-page line still shows it */ }
  }

  function renderRules2(res, sym) {
    if (!rbOut) return;
    var rows = res.rows.map(function (r) {
      var cls = r.state === "hit" ? "is-safe" : r.state === "miss" ? "is-danger" : "is-warn";
      var stateKey = r.state === "hit" ? "rb.hit" : r.state === "miss" ? "rb.miss" : "rb.unknown";
      return '<div class="l14-check">' +
        '<b class="' + cls + '">' + esc(t(stateKey)) + "</b>" +
        "<span>" + esc(t(r.key)) + " " + esc(r.op) + " " + esc(fmtByUnit(r.value, r.unit)) + "</span>" +
        "<em>" + esc(fmtByUnit(r.actual, r.unit)) + "</em>" +
        "</div>";
    }).join("");
    rbOut.innerHTML =
      '<div class="l12-score"><b class="' + (res.hit ? "up" : "") + '">' + res.hit + "/" + res.total + "</b><div><span>" +
        esc(t("rb.firedHead")) + "</span><em>" + esc(sym) + " · " + esc(t("rb.asOf", { t: clockTime(res.snap.at) })) + "</em></div></div>" +
      '<div class="l14-checks">' + rows + "</div>" +
      (res.unknown ? '<p class="l13-sub">' + esc(t("rb.nUnknown", { n: res.unknown })) + "</p>" : "");
  }
  function clockTime(ms) {
    try { return new Date(ms || Date.now()).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); }
    catch (e) { return "—"; }
  }

  if (rbTestForm) {
    rbTestForm.addEventListener("submit", function (e) {
      e.preventDefault();
      testRules(false);
    });
  }
  if (rbArm) {
    rbArm.addEventListener("click", function () {
      if (armed) {
        armed = false;
        if (armTimer) clearInterval(armTimer);
        armTimer = null;
        rbArm.textContent = t("rb.arm");
        rbArm.setAttribute("aria-pressed", "false");
        setMsg(rbMsg, "rb.disarmed", false);
        return;
      }
      if (!rules.length) { setMsg(rbMsg, "rb.empty", true); return; }
      armed = true;
      rbArm.textContent = t("rb.disarm");
      rbArm.setAttribute("aria-pressed", "true");
      rbArm.className = "btn btn-primary btn-sm";
      setMsg(rbMsg, "rb.armed", false);
      try {
        if (typeof Notification === "function" && Notification.permission === "default") Notification.requestPermission();
      } catch (e) { /* in-page line only */ }
      lastHits = {};
      testRules(true);
      armTimer = setInterval(function () { if (document.hidden) return; testRules(true); }, 60000);
    });
  }
  fillSelects();
  loadRules();
  renderRules();

  /* =====================================================================
     ⚔️ SIDE-BY-SIDE TOKEN DUEL
     ===================================================================== */
  var duForm = $("duForm"), duA = $("duA"), duB = $("duB"), duOut = $("duOut"), duMsg = $("duMsg"), duChips = $("duChips");

  async function readSide(ca) {
    var dex = null, report = null;
    var jobs = await Promise.allSettled([
      getJson(DEX + encodeURIComponent(ca), 14000),
      getJson(RUG + encodeURIComponent(ca) + "/report", 16000)
    ]);
    if (jobs[0].status === "fulfilled") dex = jobs[0].value;
    if (jobs[1].status === "fulfilled") report = jobs[1].value;
    if (!dex && !report) return null;
    var shape = dexShape(dex) || {};
    return {
      ca: ca,
      sym: symOf(dex, report, ca),
      safety: safetyOf(report),
      risk: riskOf(report),
      liq: shape.liq === undefined ? (report ? num(report.totalMarketLiquidity) : null) : shape.liq,
      vol24: shape.volume ? num(shape.volume.h24) : null,
      chg1h: shape.change ? num(shape.change.h1) : null,
      mcap: shape.mcap,
      holders: report ? num(report.totalHolders) : null
    };
  }

  async function readDuel(a, b) {
    if (!isCa(a)) { setMsg(duMsg, "du.noA", true); return; }
    if (!isCa(b)) { setMsg(duMsg, "du.noB", true); return; }
    setMsg(duMsg, "x.loading", false);
    if (duOut) duOut.innerHTML = "";
    var jobs = await Promise.allSettled([readSide(a), readSide(b)]);
    var sa = jobs[0].status === "fulfilled" ? jobs[0].value : null;
    var sb = jobs[1].status === "fulfilled" ? jobs[1].value : null;
    if (!sa || !sb) { setMsg(duMsg, "x.fail", true); return; }
    var model = DU.compare({ a: sa, b: sb });
    if (!model.ok) { setMsg(duMsg, model.error, true); return; }
    last.du = { model: model };
    renderDuel(model);
    setMsg(duMsg, "du.done", false, { a: model.aSym, b: model.bSym });
  }

  function fmtCell(v, fmt) {
    if (v === null) return "—";
    if (fmt === "usd") return usd(v);
    if (fmt === "pct") return pctFmt(v, 2);
    if (fmt === "n100") return Math.round(v) + "/100";
    if (fmt === "x") return v.toFixed(2) + "×";
    return nFmt(v);
  }

  function renderDuel(m) {
    if (!duOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr>" +
        '<td class="' + (r.win === "a" ? "up" : r.win === "b" ? "dim" : "") + '">' + esc(fmtCell(r.a, r.fmt)) + "</td>" +
        "<th>" + esc(t(r.key)) + "</th>" +
        '<td class="' + (r.win === "b" ? "up" : r.win === "a" ? "dim" : "") + '">' + esc(fmtCell(r.b, r.fmt)) + "</td>" +
        "</tr>";
    }).join("");
    var verdict = m.winner === "tie" ? t("du.close")
      : m.winner === "few" ? t("du.few", { n: Math.round(m.used) })
      : t("du.vWinner", { s: m.winner === "a" ? m.aSym : m.bSym, d: Math.abs(m.diff) });
    duOut.innerHTML =
      '<div class="l15-duel">' +
        '<div class="l15-side' + (m.winner === "a" ? " is-win" : "") + '"><span>' + esc(m.aSym) + "</span><b>" + m.scoreA + "</b></div>" +
        '<div class="l15-vs">VS</div>' +
        '<div class="l15-side' + (m.winner === "b" ? " is-win" : "") + '"><span>' + esc(m.bSym) + "</span><b>" + m.scoreB + "</b></div>" +
      "</div>" +
      '<p class="l15-verdict">' + esc(verdict) + "</p>" +
      '<div class="l12-bar"><i style="width:' + m.scoreA + '%"></i></div>' +
      '<div class="l13-tablewrap"><table class="l12-table l15-duel-table"><thead><tr>' +
        "<th>" + esc(m.aSym) + "</th><th>" + esc(t("du.field")) + "</th><th>" + esc(m.bSym) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("du.wins", { s: m.aSym })) + "</span><b>" + m.wins.a + "</b></div>" +
        "<div><span>" + esc(t("du.wins", { s: m.bSym })) + "</span><b>" + m.wins.b + "</b></div>" +
        "<div><span>" + esc(t("du.ties")) + "</span><b>" + m.wins.tie + "</b></div>" +
      "</div>" +
      noteList(m.notes);
  }

  if (duForm) {
    duForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readDuel(String(duA.value || "").trim(), String(duB.value || "").trim());
    });
    chipRow(duChips, function (ca) { duA.value = ca; readDuel(ca, String(duB.value || "").trim() || BONK); });
  }

  /* each desk keeps its last result so a language change repaints it */
  if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
    window.AutoCatI18n.onChange(function () {
      try { if (last.fu) renderFunding(last.fu.model, last.fu.sym); } catch (e) { /* */ }
      try { if (last.ac) renderAccum(last.ac.model, last.ac.sym); } catch (e) { /* */ }
      try { if (last.og) renderOrganic(last.og.model, last.og.sym); } catch (e) { /* */ }
      try { if (last.rb) renderRules2(last.rb.res, last.rb.sym); } catch (e) { /* */ }
      try { if (last.du) renderDuel(last.du.model); } catch (e) { /* */ }
      try {
        if (rbMetric) {
          Array.prototype.forEach.call(rbMetric.options, function (o) {
            var m = RB.metricOf(o.value);
            if (m) o.textContent = t(m.key);
          });
        }
        renderRules();
        if (rbArm) rbArm.textContent = t(armed ? "rb.disarm" : "rb.arm");
      } catch (e) { /* */ }
    });
  }

  /* the scanner hands every new desk the CA it last scanned */
  window.AutoCatLive15 = {
    onScan: function (ca) {
      if (!ca) return;
      [[fuInput], [acInput], [ogInput], [rbInput], [duA]].forEach(function (pair) {
        var el = pair[0];
        if (el && !el.value) el.value = ca;
      });
    },
    funding: readFunding,
    accum: readAccum,
    organic: readOrganic,
    rules: testRules,
    duel: readDuel
  };
})();
/* <<< live15-dom */
