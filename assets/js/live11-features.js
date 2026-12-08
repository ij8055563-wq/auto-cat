/* =====================================================================
   AutoCat — the LIVE11 desks.

   This file used to sit inline in index.html. On 2026-12-08 it moved out
   so a phone paints the first screen without parsing it: the page loads
   it when its section comes near the viewport (see the LAZY DESKS loader
   at the end of index.html). The code below is unchanged.
   ===================================================================== */
/* =====================================================================
   🎯 🧊 Live 11 — Early Sniper & Dev Exit Tracker + 🧠 Wallet Habit X-Ray
   ---------------------------------------------------------------------
   Two pro reads on free public data only:
   • the token's own launch wallets: dev bag now, dev sells in its last
     transactions, what RugCheck's insider networks took and still hold,
     and the buy/sell tape per window;
   • any wallet's win rate and dump habits from its own transactions.
   Neither invents a number; a silent feed is named, not zeroed.
   ===================================================================== */

/* >>> live11-dev-exit-core */
/* =====================================================================
   🎯 🧊 Live 11 — Early Sniper & Dev Exit Tracker (core, no DOM)
   ---------------------------------------------------------------------
   Every number here comes from one of two free public reads the page
   already trusts:

   • RugCheck /v1/tokens/{CA}/report
       creator              the deployer wallet
       creatorBalance       its current balance of this mint (raw units)
       token.supply         the mint's supply (raw units)
       topHolders[]         pct, owner, insider flag
       insiderNetworks[]    RugCheck's own graph: {size, type, tokenAmount,
                            currentHolding, activeAccounts} — tokenAmount is
                            what the network took at launch, currentHolding
                            what it still holds now.
       markets[]            pool addresses, so the pool never counts as a bag
       knownAccounts{}      pool / locker / burn labels

   • DexScreener /latest/dex/tokens/{CA}
       pairs[].txns.{m5,h1,h24}.{buys,sells}, volume, priceChange

   • optional: the dev wallet's own recent parsed transactions
     (opts.devTape), read from the public RPC, which is what turns
     "the dev holds 0%" into "the dev sold in the last hour".

   Nothing is invented: a missing feed leaves its field null and the
   card names the gap instead of printing a zero.
   ===================================================================== */
window.AutoCatDevExit = (function () {
  "use strict";

  var WINDOWS = [{ k: "m5", label: "5m" }, { k: "h1", label: "1h" }, { k: "h24", label: "24h" }];
  var POOL_TYPES = { AMM: 1, POOL: 1, LP: 1, MARKET: 1, VAULT: 1 };
  var SIGNIFICANT = 1;   /* under 1% of supply a wallet is not meaningfully holding */
  var SELL_RATIO = 1.5;  /* sells at 1.5x buys, on 3+ sells, reads as selling */
  var MIN_SIDE = 3;
  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function round(n, d) {
    if (n === null || !isFinite(n)) return null;
    var p = Math.pow(10, d === undefined ? 1 : d);
    return Math.round(n * p) / p;
  }
  function short(a, head, tail) {
    var s = String(a || "");
    var h = head || 5, t = tail || 4;
    return s.length > h + t + 1 ? s.slice(0, h) + "…" + s.slice(-t) : s;
  }
  function pctText(n) {
    if (n === null) return null;
    if (n === 0) return "0%";
    if (n < 0.01) return "<0.01%";
    if (n < 1) return round(n, 2) + "%";
    return round(n, 1) + "%";
  }
  function supplyOf(report) {
    return num(report && report.token && report.token.supply);
  }

  /* Every account a pool can sit behind, so it never counts as a bag. */
  function poolSet(report) {
    var set = {};
    var markets = (report && Array.isArray(report.markets)) ? report.markets : [];
    markets.forEach(function (m) {
      if (!m) return;
      ["pubkey", "liquidityA", "liquidityB", "lp"].forEach(function (f) {
        if (m[f] && B58.test(String(m[f]))) set[String(m[f])] = 1;
      });
    });
    var known = (report && report.knownAccounts) || {};
    Object.keys(known).forEach(function (addr) {
      var t = String((known[addr] && known[addr].type) || "").toUpperCase();
      if (POOL_TYPES[t]) set[addr] = 1;
    });
    return set;
  }

  /* Top holders, pool stripped, one row per wallet. */
  function holdersOf(report) {
    var list = (report && Array.isArray(report.topHolders)) ? report.topHolders : [];
    var pool = poolSet(report);
    var seen = {}, out = [];
    list.forEach(function (h) {
      if (!h) return;
      var wallet = String(h.owner || h.address || "");
      if (!B58.test(wallet) || pool[wallet] || seen[wallet]) return;
      seen[wallet] = 1;
      out.push({ wallet: wallet, name: (report.knownAccounts && report.knownAccounts[wallet] && report.knownAccounts[wallet].name) || "", pct: num(h.pct) || 0, insider: !!h.insider });
    });
    out.sort(function (a, b) { return b.pct - a.pct; });
    return out;
  }

  function sumPct(rows, n) {
    var t = 0;
    rows.slice(0, n).forEach(function (r) { t += r.pct; });
    return round(t, 2);
  }

  /* RugCheck's insider networks. Two networks can share a wallet, so the
     sum is printed as "network bags" and never as an exact supply share. */
  function insidersOf(report) {
    var supply = supplyOf(report);
    var nets = (report && Array.isArray(report.insiderNetworks)) ? report.insiderNetworks : [];
    var out = {
      count: nets.length, networks: [], active: 0,
      origTokens: 0, nowTokens: 0, origPct: null, nowPct: null, soldPct: null,
      graphFlag: num(report && report.graphInsidersDetected)
    };
    nets.forEach(function (n) {
      if (!n) return;
      var orig = num(n.tokenAmount);
      var now = num(n.currentHolding);
      if (orig === null && now === null) return;
      var o = orig === null ? 0 : orig;
      var c = now === null ? 0 : now;
      out.origTokens += o;
      out.nowTokens += c;
      out.active += num(n.activeAccounts) || num(n.size) || 0;
      out.networks.push({
        id: String(n.id || ""),
        type: n.type === "trade" ? "trade" : "transfer",
        size: num(n.size) || num(n.activeAccounts) || 0,
        origPct: supply && orig !== null ? round((o / supply) * 100, 3) : null,
        nowPct: supply && now !== null ? round((c / supply) * 100, 3) : null,
        soldPct: o > 0 ? round(Math.max(0, Math.min(1, 1 - c / o)) * 100, 1) : null
      });
    });
    out.networks.sort(function (a, b) { return (b.nowPct || 0) - (a.nowPct || 0); });
    if (supply && (out.origTokens || out.nowTokens)) {
      out.origPct = round((out.origTokens / supply) * 100, 2);
      out.nowPct = round((out.nowTokens / supply) * 100, 2);
      out.soldPct = out.origTokens > 0
        ? round(Math.max(0, Math.min(100, (1 - out.nowTokens / out.origTokens) * 100)), 1)
        : null;
    }
    return out;
  }

  /* The dev's own bag right now + what its last transactions show.
     devTape (optional) = {read, unread, buyCount, sellCount, soldTokens,
     boughtTokens, lastSellAt, lastMoveAt, error}. */
  function devOf(report, opts) {
    var supply = supplyOf(report);
    var creator = String((report && report.creator) || (opts && opts.creator) || "");
    var bal = num(report && report.creatorBalance);
    var holdingPct = supply && bal !== null ? round((bal / supply) * 100, 3) : null;
    if (holdingPct !== null && (holdingPct < 0 || holdingPct > 100)) holdingPct = null;
    var tape = (opts && opts.devTape) || null;
    var sold = tape ? num(tape.soldTokens) : null;
    var soldPct = sold !== null && supply ? round((sold / supply) * 100, 3) : null;
    var d = {
      creator: creator || null,
      creatorShort: creator ? short(creator) : "—",
      tokens: bal,
      holdingPct: holdingPct,
      holdingText: pctText(holdingPct),
      tape: tape || null,
      soldTokens: sold,
      soldPct: soldPct,
      soldPctText: pctText(soldPct),
      sellCount: tape ? (num(tape.sellCount) || 0) : null,
      buyCount: tape ? (num(tape.buyCount) || 0) : null,
      lastSellAt: tape ? num(tape.lastSellAt) : null,
      state: null
    };
    var sellsSeen = !!(tape && !tape.error && (num(tape.sellCount) || 0) > 0);
    if (!report) d.state = { key: "unread", cls: "de-unread" };
    else if (!creator) d.state = { key: "unread", cls: "de-unread" };
    else if (holdingPct === null) d.state = { key: "unread", cls: "de-unread" };
    else if (holdingPct < 0.01) d.state = { key: sellsSeen ? "exited" : "empty", cls: sellsSeen ? "de-exit" : "de-empty" };
    else if (sellsSeen) d.state = { key: "reduced", cls: "de-reduce" };
    else if (holdingPct >= SIGNIFICANT) d.state = { key: "holding", cls: "de-hold" };
    else d.state = { key: "dust", cls: "de-dust" };
    return d;
  }

  function bestPair(dex) {
    var pairs = ((dex && dex.pairs) || []).filter(function (p) { return p && p.chainId === "solana"; });
    pairs.sort(function (a, b) {
      return (num(b.liquidity && b.liquidity.usd) || 0) - (num(a.liquidity && a.liquidity.usd) || 0);
    });
    return pairs[0] || null;
  }

  function winState(buys, sells) {
    if (!buys && !sells) return "quiet";
    if (sells >= MIN_SIDE && sells >= buys * SELL_RATIO) return "sells";
    if (buys >= MIN_SIDE && buys >= sells * SELL_RATIO) return "buys";
    return "even";
  }

  function windowsOf(pair) {
    if (!pair) return [];
    return WINDOWS.map(function (w) {
      var t = (pair.txns && pair.txns[w.k]) || {};
      var buys = num(t.buys) || 0;
      var sells = num(t.sells) || 0;
      var total = buys + sells;
      return {
        k: w.k, label: w.label, buys: buys, sells: sells, total: total,
        vol: num(pair.volume && pair.volume[w.k]),
        ratio: total ? round((sells / total) * 100, 0) : null,   /* % of trades that were sells */
        change: num(pair.priceChange && pair.priceChange[w.k]),
        state: winState(buys, sells)
      };
    });
  }

  /* The verdict, in a fixed priority order, so the same reads always
     produce the same headline. */
  function verdict(m) {
    var w = m.windows;
    var short1 = w.filter(function (x) { return x.k !== "h24"; });
    var h24 = w.filter(function (x) { return x.k === "h24"; })[0] || null;
    if (!m.report && !m.pair) return { key: "unread", cls: "de-unread" };
    if (m.dev.state.key === "exited" || m.dev.state.key === "reduced") return { key: "devsell", cls: "de-exit" };
    if (m.insiders.soldPct !== null && m.insiders.origPct !== null && m.insiders.soldPct >= 50 && m.insiders.origPct >= 1) {
      return { key: "insiderdump", cls: "de-exit" };
    }
    if (short1.some(function (x) { return x.state === "sells"; }) && !(h24 && h24.state === "buys")) {
      return { key: "sellpressure", cls: "de-reduce" };
    }
    if (w.some(function (x) { return x.state === "sells"; })) return { key: "watch", cls: "de-reduce" };
    if (short1.some(function (x) { return x.state === "buys"; })) return { key: "accum", cls: "de-hold" };
    if (w.length && w.every(function (x) { return x.state === "quiet"; })) return { key: "quiet", cls: "de-empty" };
    return { key: "neutral", cls: "de-dust" };
  }

  /* Keyed sentences the card translates. vars carry the numbers. */
  function notesFor(m) {
    var out = [];
    var d = m.dev, ins = m.insiders, c = m.conc;
    if (d.state.key === "exited") out.push({ key: "de.nExited" });
    else if (d.state.key === "empty") out.push({ key: "de.nEmpty" });
    else if (d.holdingPct !== null) out.push({ key: "de.nDevHolds", vars: { p: d.holdingText } });
    if (d.tape && d.tape.error) out.push({ key: "de.nTapeFail" });
    else if (d.sellCount) {
      out.push({
        key: "de.nDevSold",
        vars: { n: d.sellCount, p: d.soldPctText || "—" }
      });
    }
    if (ins.error) out.push({ key: "de.nInsiderFail" });
    else if (ins.count && ins.soldPct !== null) out.push({ key: "de.nInsiderSold", vars: { p: round(ins.soldPct, 0) + "%", o: pctText(ins.origPct), n: pctText(ins.nowPct) } });
    else if (!ins.count && m.report) out.push({ key: "de.nNoInsider" });
    if (c.top5 !== null) out.push({ key: "de.nTop5", vars: { p: pctText(c.top5) } });
    var selling = m.windows.filter(function (x) { return x.state === "sells"; }).map(function (x) { return x.label; });
    if (selling.length) out.push({ key: "de.nSellWin", vars: { w: selling.join(" · ") } });
    var quiet = m.windows.length && m.windows.every(function (x) { return x.state === "quiet"; });
    if (quiet) out.push({ key: "de.nNoTrades" });
    return out;
  }

  /* report + dex + opts{devTape} → the whole card model. Never throws. */
  function read(report, dex, opts) {
    opts = opts || {};
    var pair = bestPair(dex);
    var m = {
      ok: !!(report || pair),
      report: report || null,
      pair: pair || null,
      supply: supplyOf(report),
      creator: null,
      dev: null,
      insiders: null,
      conc: null,
      windows: windowsOf(pair),
      liq: pair ? num(pair.liquidity && pair.liquidity.usd) : null,
      mc: pair ? (num(pair.marketCap) || num(pair.fdv)) : null
    };
    m.dev = devOf(report, opts);
    m.creator = m.dev.creator;
    m.insiders = insidersOf(report);
    if (opts.insiderError) m.insiders.error = String(opts.insiderError);
    var holders = holdersOf(report);
    m.conc = {
      holders: holders.length,
      top5: holders.length ? sumPct(holders, 5) : null,
      top10: holders.length ? sumPct(holders, 10) : null,
      flaggedPct: holders.length ? round(holders.filter(function (h) { return h.insider; }).reduce(function (t, h) { return t + h.pct; }, 0), 2) : null
    };
    m.alert = verdict(m);
    m.notes = notesFor(m);
    return m;
  }

  /* The scanner adds the dev tape later: recompute only what it changes. */
  function withDevTape(m, devTape) {
    if (!m) return m;
    var next = {};
    Object.keys(m).forEach(function (k) { next[k] = m[k]; });
    next.dev = devOf(m.report, { creator: m.creator, devTape: devTape });
    next.creator = next.dev.creator;
    next.alert = verdict(next);
    next.notes = notesFor(next);
    return next;
  }

  /* tok → human text used by both the card and the tests. */
  function tokenText(n) {
    var v = num(n);
    if (v === null) return null;
    if (v === 0) return "0";
    if (v >= 1e9) return round(v / 1e9, 2) + "B";
    if (v >= 1e6) return round(v / 1e6, 2) + "M";
    if (v >= 1e3) return round(v / 1e3, 1) + "K";
    if (v >= 1) return round(v, 0);
    return v.toPrecision(3);
  }

  return {
    read: read,
    withDevTape: withDevTape,
    devOf: devOf,
    insidersOf: insidersOf,
    holdersOf: holdersOf,
    windowsOf: windowsOf,
    winState: winState,
    verdict: verdict,
    tokenText: tokenText,
    pctText: pctText,
    short: short,
    SIGNIFICANT: SIGNIFICANT,
    SELL_RATIO: SELL_RATIO
  };
})();
/* <<< live11-dev-exit-core */

/* >>> live11-wallet-xray-core */
/* =====================================================================
   🧠 Live 11 — Wallet Win-Rate & Dump Habit X-Ray (core, no DOM)
   ---------------------------------------------------------------------
   Input is what the public RPC already gave us: the wallet's newest
   signatures, each one parsed into a record the smart-money tape uses
   ({ side, legs:[{mint, delta}], solDelta, blockTime }).

   What is measured, and only what the tape can prove:

   • buys / sells / token↔token swaps / plain transfers
   • per mint: SOL spent, SOL received, tokens bought and sold
   • a CLOSED position = the wallet sold ≥ 90% of the tokens it bought
     in this window, with no token↔token leg on that mint (a swap has no
     SOL price, so its PnL would be a guess). Realized PnL = SOL in − SOL out.
   • win rate = closed positions that ended above zero
   • median hold = first buy → last sell, seconds
   • quick flips = closed positions held ≤ 1 hour
   • wallet age floor = the oldest signature in the window (a floor, not
     the true birth date — the reader never claims more)

   Grade order, first match wins:
     FRESH    fewer than 5 readable swaps, or a wallet younger than 24h
     DUMPER   ≥ 3 closed, ≥ 60% of them flipped inside an hour
     DIAMOND  ≥ 3 closed, median hold ≥ 6h, ≤ 20% quick flips
     FLIPPER  ≥ 3 closed with ≥ 35% quick flips, or 12+ trades with a
              median hold under 2h
     UNRATED  anything the window cannot decide — named, never guessed
   ===================================================================== */
window.AutoCatWalletXray = (function () {
  "use strict";

  var UNIT = 0.000005;          /* one signature's fee: the spent / received line */
  var QUICK_SEC = 3600;         /* a flip inside an hour */
  var LONG_SEC = 6 * 3600;      /* a hold that counts as diamond behaviour */
  var FRESH_HOURS = 24;
  var MIN_SWAPS = 5;
  var CLOSE_SHARE = 0.9;        /* sold this much of the bag = a closed position */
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
  function short(a, head, tail) {
    var s = String(a || "");
    var h = head || 5, t = tail || 4;
    return s.length > h + t + 1 ? s.slice(0, h) + "…" + s.slice(-t) : s;
  }
  function median(list) {
    if (!list.length) return null;
    var a = list.slice().sort(function (x, y) { return x - y; });
    var mid = Math.floor(a.length / 2);
    return a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2;
  }
  function usdShort(v) {
    var n = num(v);
    if (n === null) return "—";
    var a = Math.abs(n);
    if (a >= 1e6) return (n < 0 ? "−" : "") + "$" + round(a / 1e6, 2) + "M";
    if (a >= 1e3) return (n < 0 ? "−" : "") + "$" + round(a / 1e3, 1) + "K";
    return (n < 0 ? "−" : "") + "$" + round(a, 2);
  }

  function blank(mint) {
    return {
      mint: mint, buyN: 0, sellN: 0, buySol: 0, sellSol: 0, buyTok: 0, sellTok: 0,
      firstBuy: null, lastSell: null, firstAt: null, lastAt: null, mixed: false
    };
  }

  function holdSec(p) {
    if (!p.firstBuy || !p.lastSell) return null;
    var s = (p.lastSell - p.firstBuy) / 1000;
    return s >= 0 ? s : 0;
  }

  /* wallet + parsed records → the whole X-ray model. Never throws. */
  function read(wallet, tape, opts) {
    opts = opts || {};
    var addr = String(wallet || "");
    var list = Array.isArray(tape) ? tape.filter(Boolean) : [];
    var now = num(opts.now) !== null ? num(opts.now) : Date.now();
    var m = {
      wallet: addr,
      short: short(addr),
      ok: false,
      error: opts.error ? String(opts.error) : null,
      grade: null,
      stats: {
        read: 0, unread: 0, buys: 0, sells: 0, swaps: 0, transfersIn: 0, transfersOut: 0,
        solSpent: 0, solGot: 0, netSol: null, closed: 0, wins: 0, winRate: null,
        medianHold: null, quickShare: null, quick: 0, tokens: 0, open: 0,
        ageFloorH: null, avgBuySol: null, biggestWin: null, biggestLoss: null
      },
      rows: [],
      span: { from: null, to: null, sigs: list.length },
      notes: []
    };

    var pos = {}, order = [];
    var times = [];
    var st = m.stats;

    function at(mint) {
      if (!pos[mint]) { pos[mint] = blank(mint); order.push(mint); }
      return pos[mint];
    }

    list.forEach(function (r) {
      var bt = num(r && r.blockTime);
      if (bt !== null) times.push(bt * 1000);
      if (!r) return;
      if (r.side === "unread") { st.unread += 1; return; }
      st.read += 1;
      var legs = Array.isArray(r.legs) ? r.legs : [];
      if (!legs.length) return;
      var ts = bt !== null ? bt * 1000 : null;

      if (legs.length > 1 || r.side === "swap") {
        st.swaps += 1;
        legs.forEach(function (leg) {
          if (!leg || !leg.mint) return;
          var p = at(String(leg.mint));
          p.mixed = true;
          if (ts !== null) {
            if (p.firstAt === null || ts < p.firstAt) p.firstAt = ts;
            if (p.lastAt === null || ts > p.lastAt) p.lastAt = ts;
          }
          if (num(leg.delta) < 0) {
            p.sellN += 1;
            p.sellTok += Math.abs(num(leg.delta) || 0);
            if (ts !== null && (p.lastSell === null || ts > p.lastSell)) p.lastSell = ts;
          } else {
            p.buyN += 1;
            p.buyTok += Math.abs(num(leg.delta) || 0);
            if (ts !== null && (p.firstBuy === null || ts < p.firstBuy)) p.firstBuy = ts;
          }
        });
        return;
      }

      var leg1 = legs[0];
      if (!leg1 || !leg1.mint) return;
      var q = at(String(leg1.mint));
      var sol = num(r.solDelta);
      if (ts !== null) {
        if (q.firstAt === null || ts < q.firstAt) q.firstAt = ts;
        if (q.lastAt === null || ts > q.lastAt) q.lastAt = ts;
      }
      var amt = Math.abs(num(leg1.delta) || 0);
      if (r.side === "buy") {
        st.buys += 1;
        var spent = sol !== null ? Math.abs(sol) : 0;
        q.buyN += 1; q.buySol += spent; q.buyTok += amt;
        if (ts !== null && (q.firstBuy === null || ts < q.firstBuy)) q.firstBuy = ts;
      } else if (r.side === "sell") {
        st.sells += 1;
        var got = sol !== null ? Math.max(0, sol) : 0;
        q.sellN += 1; q.sellSol += got; q.sellTok += amt;
        if (ts !== null && (q.lastSell === null || ts > q.lastSell)) q.lastSell = ts;
      } else if (r.side === "in") {
        st.transfersIn += 1;
      } else if (r.side === "out") {
        st.transfersOut += 1;
      }
    });

    var closed = [], open = [];
    order.forEach(function (mint) {
      var p = pos[mint];
      var soldEnough = p.buyTok > 0 && p.sellTok >= p.buyTok * CLOSE_SHARE;
      if (p.buyN > 0 && p.sellN > 0 && soldEnough && !p.mixed) closed.push(p);
      else if (p.buyN > 0) open.push(p);
      p.pnl = p.buyN && p.sellN && !p.mixed ? round(p.sellSol - p.buySol, 4) : null;
      p.hold = holdSec(p);
      p.pctSold = p.buyTok > 0 ? round(Math.min(100, (p.sellTok / p.buyTok) * 100), 0) : null;
      p.sizeSol = round(p.buySol, 4);
    });

    st.closed = closed.length;
    st.open = open.length;
    st.tokens = order.length;
    st.solSpent = round(order.reduce(function (t, k) { return t + pos[k].buySol; }, 0), 4);
    st.solGot = round(order.reduce(function (t, k) { return t + pos[k].sellSol; }, 0), 4);
    st.netSol = closed.length ? round(closed.reduce(function (t, p) { return t + (p.pnl || 0); }, 0), 4) : null;
    st.avgBuySol = st.buys ? round(st.solSpent / st.buys, 4) : null;

    var wins = closed.filter(function (p) { return (p.pnl || 0) > 0; });
    st.wins = wins.length;
    st.winRate = closed.length ? round((wins.length / closed.length) * 100, 0) : null;
    var holds = closed.map(function (p) { return p.hold; }).filter(function (h) { return h !== null; });
    st.medianHold = median(holds);
    st.quick = holds.filter(function (h) { return h <= QUICK_SEC; }).length;
    st.quickShare = holds.length ? round((st.quick / holds.length) * 100, 0) : null;
    var pnls = closed.map(function (p) { return p.pnl || 0; });
    st.biggestWin = pnls.length ? Math.max.apply(null, pnls.concat([0])) : null;
    st.biggestLoss = pnls.length ? Math.min.apply(null, pnls.concat([0])) : null;

    if (times.length) {
      m.span.from = Math.min.apply(null, times);
      m.span.to = Math.max.apply(null, times);
      st.ageFloorH = round((now - m.span.from) / 3600000, 1);
    }

    /* Rows: the biggest closed / open bags in the window. */
    m.rows = order.map(function (k) { return pos[k]; })
      .filter(function (p) { return p.buyN || p.sellN; })
      .sort(function (a, b) {
        var sa = Math.abs((a.pnl === null ? 0 : a.pnl)) + a.buySol;
        var sb = Math.abs((b.pnl === null ? 0 : b.pnl)) + b.buySol;
        return sb - sa;
      })
      .slice(0, 5);

    m.ok = st.read > 0;
    m.grade = gradeOf(m);
    m.notes = notesFor(m);
    return m;
  }

  function gradeOf(m) {
    var st = m.stats;
    if (st.read < MIN_SWAPS) return { key: m.error ? "error" : "fresh", cls: "wx-fresh" };
    if (st.ageFloorH !== null && st.ageFloorH < FRESH_HOURS) return { key: "fresh", cls: "wx-fresh" };
    if (st.closed >= 3 && st.quickShare !== null && st.quickShare >= 60) return { key: "dumper", cls: "wx-dump" };
    if (st.closed >= 3 && st.medianHold !== null && st.medianHold >= LONG_SEC &&
        (st.quickShare === null || st.quickShare <= 20)) {
      return { key: "diamond", cls: "wx-diamond" };
    }
    if ((st.closed >= 3 && st.quickShare !== null && st.quickShare >= 35) ||
        (st.buys + st.sells >= 12 && st.medianHold !== null && st.medianHold < 2 * 3600)) {
      return { key: "flipper", cls: "wx-flip" };
    }
    return { key: "unrated", cls: "wx-unrated" };
  }

  function notesFor(m) {
    var st = m.stats, out = [];
    if (m.error) out.push({ key: "wx.nError" });
    if (st.read < MIN_SWAPS && !m.error) out.push({ key: "wx.nThin", vars: { n: st.read } });
    if (st.ageFloorH !== null && st.ageFloorH < FRESH_HOURS && !m.error) out.push({ key: "wx.nYoung", vars: { h: st.ageFloorH } });
    if (st.closed >= 1) out.push({ key: "wx.nClosed", vars: { n: st.closed, w: st.winRate === null ? "—" : st.winRate + "%" } });
    if (st.medianHold !== null) out.push({ key: "wx.nHold", vars: { t: durationText(st.medianHold) } });
    if (st.quickShare !== null && st.quick >= 1) out.push({ key: "wx.nQuick", vars: { n: st.quick, p: st.quickShare + "%" } });
    if (st.open >= 1) out.push({ key: "wx.nOpen", vars: { n: st.open } });
    if (st.swaps >= 1) out.push({ key: "wx.nSwaps", vars: { n: st.swaps } });
    if (st.netSol !== null && st.closed >= 1) out.push({ key: "wx.nNet", vars: { s: solText(st.netSol) } });
    return out;
  }

  function durationText(sec) {
    var s = num(sec);
    if (s === null) return "—";
    if (s < 90) return Math.max(1, Math.round(s)) + "s";
    if (s < 5400) return Math.round(s / 60) + "m";
    if (s < 172800) return round(s / 3600, 1) + "h";
    return round(s / 86400, 1) + "d";
  }
  function solText(v) {
    var n = num(v);
    if (n === null) return "—";
    return (n > 0 ? "+" : "") + round(n, 3) + " SOL";
  }

  return {
    read: read,
    gradeOf: gradeOf,
    durationText: durationText,
    solText: solText,
    usdShort: usdShort,
    short: short,
    UNIT: UNIT,
    QUICK_SEC: QUICK_SEC,
    LONG_SEC: LONG_SEC
  };
})();
/* <<< live11-wallet-xray-core */

(function () {
  "use strict";

  var DE = window.AutoCatDevExit;
  var WX = window.AutoCatWalletXray;
  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

  var deOut = document.getElementById("devExitOut");
  var deMsg = document.getElementById("devExitMsg");
  var wxOut = document.getElementById("wxOut");
  var wxMsg = document.getElementById("wxMsg");
  var wxForm = document.getElementById("wxxForm");
  var wxInput = document.getElementById("wxxInput");
  var wxPresets = document.getElementById("wxxPresets");
  if (!DE || !WX || !deOut) return;

  var S = {
    ca: "", report: null, dex: null, model: null, tape: null, token: 0,
    holders: [], creator: "", wxToken: 0
  };

  function t(k, v) { return window.AutoCatI18n ? window.AutoCatI18n.t(k, v) : k; }
  /* One public RPC call with a single patient retry: the free nodes throttle
     a burst, and a panel that gives up on the first 429 is worse than one
     that waits 700ms and asks again. */
  async function rpc(method, params, ms) {
    try {
      return await window.AutoCatChain.call(method, params, ms || 8000);
    } catch (e) {
      if (e && (e.kind === "limit" || e.kind === "network")) {
        await new Promise(function (r) { setTimeout(r, 700); });
        return window.AutoCatChain.call(method, params, ms || 8000);
      }
      throw e;
    }
  }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function clock() {
    return new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  function ago(ms) {
    if (!ms) return "—";
    var s = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (s < 60) return s + "s";
    if (s < 3600) return Math.round(s / 60) + "m";
    if (s < 86400) return Math.round(s / 3600) + "h";
    return Math.round(s / 86400) + "d";
  }
  var STATE_KEY = { unread: "de.stateUnread", exited: "de.stateExited", empty: "de.stateEmpty", reduced: "de.stateReduced", holding: "de.stateHolding", dust: "de.stateDust" };
  var ALERT_KEY = { unread: "de.alarmUnread", devsell: "de.alarmDevsell", insiderdump: "de.alarmInsider", sellpressure: "de.alarmSell", watch: "de.alarmWatch", accum: "de.alarmAccum", quiet: "de.alarmQuiet", neutral: "de.alarmNeutral" };
  var WIN_KEY = { sells: "de.stSells", buys: "de.stBuys", even: "de.stEven", quiet: "de.stQuiet" };
  var GRADE_KEY = { diamond: "wx.gDiamond", flipper: "wx.gFlipper", dumper: "wx.gDumper", fresh: "wx.gFresh", unrated: "wx.gUnrated", error: "wx.gError" };

  /* ============================ dev exit card ============================ */

  function renderDevExit() {
    if (!deOut) return;
    var m = S.model;
    if (!m) { deOut.innerHTML = '<p class="bm-status">' + esc(t("de.loading")) + '</p>'; return; }
    var d = m.dev, ins = m.insiders || {}, c = m.conc || {};
    var alert = ALERT_KEY[m.alert.key] || "de.alarmUnread";
    var state = STATE_KEY[d.state.key] || "de.stateUnread";

    var tapeVal = "—", tapeSub = "";
    if (d.tape && d.tape.error) {
      tapeVal = "n/a";
      tapeSub = d.tape.error;
    } else if (d.tape && d.sellCount) {
      tapeVal = d.sellCount + "×";
      tapeSub = (d.soldPctText || "—") + " · " + ago(d.lastSellAt);
    } else if (d.tape) {
      tapeVal = "0";
      tapeSub = (d.tape.read || 0) + " txns read";
    } else {
      tapeVal = "…";
      tapeSub = "reading";
    }

    var insVal = "—", insSub = "";
    if (ins.error) { insVal = "n/a"; insSub = ins.error; }
    else if (ins.count) {
      insVal = ins.soldPct === null ? "—" : Math.round(ins.soldPct) + "%";
      insSub = (DE.pctText(ins.origPct) || "—") + " → " + (DE.pctText(ins.nowPct) || "—") + " · " + ins.count + " net";
    } else if (m.report) {
      insVal = "—";
      insSub = t("de.noneShort");
    } else {
      insVal = "—";
      insSub = t("de.noReportShort");
    }

    var wins = (m.windows || []).map(function (w) {
      return '<div class="de-win is-' + w.state + '">' +
        '<span>' + esc(w.label) + '</span>' +
        '<b>' + esc(t(WIN_KEY[w.state] || "de.stQuiet")) + '</b>' +
        '<em>' + (w.total ? w.buys + "/" + w.sells + " · " + (w.ratio === null ? "—" : w.ratio + "%") : t("de.noTrade")) + '</em>' +
      '</div>';
    }).join("");

    var notes = (m.notes || []).map(function (n) {
      return '<li>' + esc(t(n.key, n.vars || {})) + '</li>';
    }).join("");

    deOut.innerHTML =
      '<div class="de-top">' +
        '<span class="dev-badge ' + esc(m.alert.cls) + '" data-de-alert>' + esc(t(alert)) + '</span>' +
        '<span class="de-state ' + esc(d.state.cls) + '">' + esc(t(state)) + '</span>' +
      '</div>' +
      '<div class="dev-grid de-grid">' +
        '<div><span>' + esc(t("de.tDev")) + '</span><b>' + esc(d.holdingText || "—") + '</b><em>' +
          esc(d.tokens === null ? t("de.noReportShort") : (DE.tokenText(d.tokens) + " · supply ÷ holder")) + '</em></div>' +
        '<div><span>' + esc(t("de.tTapeTitle")) + '</span><b>' + esc(tapeVal) + '</b><em>' + esc(tapeSub) + '</em></div>' +
        '<div><span>' + esc(t("de.tInsider")) + '</span><b>' + esc(insVal) + '</b><em>' + esc(insSub) + '</em></div>' +
        '<div><span>' + esc(t("de.tTop5")) + '</span><b>' + esc(c.top5 === null || c.top5 === undefined ? "—" : DE.pctText(c.top5)) + '</b><em>' +
          esc((c.holders || 0) + " · " + t("de.poolOut")) + '</em></div>' +
      '</div>' +
      (wins ? '<div class="de-wins" role="group" aria-label="Buy versus sell pressure by window">' + wins + '</div>' : "") +
      (notes ? '<ul class="de-why">' + notes + '</ul>' : "") +
      '<div class="de-links">' +
        (d.creator ? '<a href="https://solscan.io/account/' + esc(d.creator) + '" target="_blank" rel="noopener noreferrer">' + esc(t("de.solscan")) + '</a>' : "") +
        (S.ca ? '<a href="https://rugcheck.xyz/tokens/' + esc(S.ca) + '" target="_blank" rel="noopener noreferrer">RugCheck ↗</a>' : "") +
      '</div>';

    if (deMsg) {
      deMsg.textContent = (S.ca ? S.ca.slice(0, 4) + "…" + S.ca.slice(-4) : "—") + " · " +
        t("de.updated") + " " + clock() + " · " + t("de.freeNote");
    }
  }

  function paintDevMsg(text) {
    if (deMsg) deMsg.textContent = text;
  }

  /* The dev's own last 12 transactions, parsed, so a 0% bag can be dated. */
  async function devTape(mint, creator) {
    var out = { read: 0, unread: 0, buyCount: 0, sellCount: 0, soldTokens: 0, boughtTokens: 0, lastSellAt: null, error: null };
    if (!window.AutoCatChain || !window.AutoCatSmartMoney) { out.error = "RPC module missing"; return out; }
    var t0 = Date.now();
    var rows;
    try {
      rows = await rpc("getSignaturesForAddress", [creator, { limit: 24 }], 9000);
    } catch (e) {
      out.error = e && e.kind === "network" ? t("de.tapeBlocked") : t("de.tapeLimit");
      return out;
    }
    var picks = (rows || []).filter(function (s) { return s && !s.err; }).slice(0, 12);
    if (!picks.length) { out.error = t("de.tapeEmpty"); return out; }
    for (var i = 0; i < picks.length; i += 4) {
      var batch = picks.slice(i, i + 4);
      var txs = await Promise.all(batch.map(function (s) {
        return rpc("getTransaction",
          [s.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 2, commitment: "confirmed" }], 8000)
          .catch(function () { return null; });
      }));
      txs.forEach(function (tx, j) {
        if (!tx) { out.unread += 1; return; }
        var rec = window.AutoCatSmartMoney.record(batch[j].signature, batch[j].blockTime, tx, creator);
        if (rec.side === "unread") { out.unread += 1; return; }
        out.read += 1;
        (rec.legs || []).forEach(function (leg) {
          if (!leg || leg.mint !== mint) return;
          if (leg.delta < 0) {
            out.sellCount += 1;
            out.soldTokens += Math.abs(leg.delta);
            if (batch[j].blockTime && (!out.lastSellAt || batch[j].blockTime * 1000 > out.lastSellAt)) {
              out.lastSellAt = batch[j].blockTime * 1000;
            }
          } else if (leg.delta > 0) {
            out.boughtTokens += leg.delta;
          }
        });
      });
      if (Date.now() - t0 > 7000) break;
    }
    return out;
  }

  /* ============================ wallet x-ray ============================ */

  function paintXrayMsg(text) { if (wxMsg) wxMsg.textContent = text; }

  function gradeBadge(g) {
    return '<span class="wx-grade ' + esc(g.cls) + '">' + esc(t(GRADE_KEY[g.key] || "wx.gUnrated")) + '</span>';
  }

  function renderXray(m, extra) {
    if (!wxOut) return;
    extra = extra || {};
    if (!m) {
      wxOut.innerHTML = '<p class="bm-status">' + esc(t("wx.loading")) + '</p>';
      return;
    }
    window.__wxLast = m;
    var st = m.stats;
    var tiles = [
      [t("wx.winRate"), st.winRate === null ? "—" : st.winRate + "%", st.closed ? t("wx.winRateSub", { w: st.wins, n: st.closed }) : t("wx.noClosed")],
      [t("wx.hold"), st.medianHold === null ? "—" : WX.durationText(st.medianHold), t("wx.holdSub")],
      [t("wx.quick"), st.quickShare === null ? "—" : st.quickShare + "%", st.quick ? t("wx.quickSub", { n: st.quick }) : t("wx.quickNone")],
      [t("wx.closed"), String(st.closed), t("wx.closedSub")],
      [t("wx.net"), st.netSol === null ? "—" : WX.solText(st.netSol), t("wx.netSub")],
      [t("wx.age"), st.ageFloorH === null ? "—" : WX.durationText(st.ageFloorH * 3600) + "+", t("wx.ageSub")],
    ].map(function (x) {
      return '<div><span>' + esc(x[0]) + '</span><b>' + esc(x[1]) + '</b><em>' + esc(x[2]) + '</em></div>';
    }).join("");

    var rows = (m.rows || []).map(function (p) {
      var pnl = p.pnl === null ? "—" : WX.solText(p.pnl);
      return '<div class="wx-row">' +
        '<b><a href="https://solscan.io/token/' + esc(p.mint) + '" target="_blank" rel="noopener noreferrer" title="' + esc(p.mint) + '">' + esc(WX.short(p.mint, 4, 4)) + '</a></b>' +
        '<span>' + (p.buyN || 0) + "B / " + (p.sellN || 0) + "S" + (p.mixed ? " · swap" : "") + '</span>' +
        '<em>' + esc(p.hold === null ? "—" : WX.durationText(p.hold)) + '</em>' +
        '<i class="' + ((p.pnl || 0) > 0 ? "is-win" : (p.pnl || 0) < 0 ? "is-loss" : "") + '">' + esc(pnl) + '</i>' +
      '</div>';
    }).join("");

    var notes = (m.notes || []).map(function (n) {
      return '<li>' + esc(t(n.key, n.vars || {})) + '</li>';
    }).join("");

    wxOut.innerHTML =
      '<div class="wx-top">' +
        gradeBadge(m.grade) +
        '<span class="wx-wallet">' + esc(m.short) + '</span>' +
        (extra.sol !== null && extra.sol !== undefined ? '<em class="wx-sol">' + esc(extra.sol) + ' SOL</em>' : "") +
      '</div>' +
      '<div class="dev-grid wx-grid">' + tiles + '</div>' +
      (rows ? '<div class="wx-rows"><p class="wx-rows-h">' + esc(t("wx.rows")) + '</p>' + rows + '</div>' : '<p class="bm-status">' + esc(t("wx.rowEmpty")) + '</p>') +
      (notes ? '<ul class="de-why">' + notes + '</ul>' : "") +
      '<p class="wx-note">' + esc(t("wx.note")) + '</p>' +
      '<div class="de-links">' +
        '<a href="https://solscan.io/account/' + esc(m.wallet) + '" target="_blank" rel="noopener noreferrer">Solscan ↗</a>' +
        (S.ca ? '<a href="https://rugcheck.xyz/tokens/' + esc(S.ca) + '" target="_blank" rel="noopener noreferrer">RugCheck ↗</a>' : "") +
      '</div>';

    paintXrayMsg(t("wx.tradesSub", { b: st.buys, s: st.sells, w: st.swaps }) + " · " +
      (m.span.from ? WX.durationText((Date.now() - m.span.from) / 1000) : "—") + " · " + clock());
  }

  async function runXray(raw) {
    var addr = String(raw || "").trim();
    if (!B58.test(addr)) {
      paintXrayMsg(t("wx.invalid"));
      if (wxOut) wxOut.innerHTML = "";
      return;
    }
    if (wxInput) wxInput.value = addr;
    var token = ++S.wxToken;
    if (wxOut) wxOut.innerHTML = '<p class="bm-status">' + esc(t("wx.loading")) + '</p>';
    paintXrayMsg(t("wx.loadingShort"));

    var records = [], error = null, sol = null;
    var budget = Date.now() + 12000;
    try {
      if (!window.AutoCatChain || !window.AutoCatSmartMoney) throw new Error("no rpc");
      var jobs = await Promise.all([
        rpc("getBalance", [addr], 8000).catch(function () { return null; }),
        rpc("getSignaturesForAddress", [addr, { limit: 60 }], 9000).catch(function (e) { error = e; return null; })
      ]);
      if (token !== S.wxToken) return;
      var bal = jobs[0];
      sol = bal && bal.value !== undefined && bal.value !== null ? (Number(bal.value) / 1e9) : null;
      if (sol !== null && isFinite(sol)) sol = sol.toFixed(sol >= 100 ? 0 : sol >= 1 ? 2 : 4);
      else sol = null;
      var rows = jobs[1];
      if (error && !rows) {
        paintXrayMsg(error.kind === "network" ? t("wx.fail") : t("wx.failLimit"));
        if (wxOut) wxOut.innerHTML = fallbackCard(addr);
        return;
      }
      var picks = (rows || []).filter(function (s) { return s && !s.err; }).slice(0, 16);
      for (var i = 0; i < picks.length; i += 4) {
        if (Date.now() > budget) break;
        var batch = picks.slice(i, i + 4);
        var txs = await Promise.all(batch.map(function (s) {
          return rpc("getTransaction",
            [s.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 2, commitment: "confirmed" }], 8000)
            .catch(function () { return null; });
        }));
        txs.forEach(function (tx, j) {
          if (!tx) { records.push({ sig: batch[j].signature, blockTime: batch[j].blockTime, side: "unread", legs: [], solDelta: null }); return; }
          records.push(window.AutoCatSmartMoney.record(batch[j].signature, batch[j].blockTime, tx, addr));
        });
      }
    } catch (e) {
      paintXrayMsg(t("wx.fail"));
      if (wxOut) wxOut.innerHTML = fallbackCard(addr);
      return;
    }
    if (token !== S.wxToken) return;
    var m = WX.read(addr, records, { error: records.length ? null : "no history" });
    renderXray(m, { sol: sol });
    if (m.stats.read < 5) paintXrayMsg(t("wx.thinMsg"));
  }

  function fallbackCard(addr) {
    return '<div class="scan-card"><div class="scan-head"><b>One-tap bot read</b></div>' +
      '<p class="scan-sub" style="margin:8px 0 0">' + esc(t("wx.fallback")) + '</p>' +
      '<div class="scan-cta">' +
        '<a href="https://t.me/autocat_sol_ai_bot?text=' + encodeURIComponent("/wallet " + addr) + '" target="_blank" rel="noopener noreferrer">👁 Open /wallet in the bot</a>' +
        '<a href="https://solscan.io/account/' + esc(addr) + '" target="_blank" rel="noopener noreferrer">Solscan</a>' +
      '</div></div>';
  }

  /* Presets follow the last scan, so the X-ray answers "who is this whale?"
     with one tap on the token the user is already looking at. */
  function paintPresets() {
    if (!wxPresets) return;
    var top = S.holders && S.holders[0] ? S.holders[0].wallet : "";
    var btns = [];
    if (top) btns.push('<button type="button" data-wxx="' + esc(top) + '">' + esc(t("wx.tryTop")) + '</button>');
    if (S.creator) btns.push('<button type="button" data-wxx="' + esc(S.creator) + '">' + esc(t("wx.tryDev")) + '</button>');
    if (!btns.length) btns.push('<button type="button" data-wxx="CGzyccQcezsotff3ULYkkpPhcsTzkJhnhoqx5REdpasp">🐱 $AUTOCAT Dev</button>');
    wxPresets.innerHTML = btns.join("");
  }

  /* ============================ wiring ============================ */

  function onScan(ca, report, dex, pools) {
    S.ca = ca || "";
    S.report = report || null;
    S.dex = (dex && dex.pairs) ? dex : null;
    S.tape = null;
    try { S.model = DE.read(S.report, S.dex, {}); } catch (e) { S.model = null; }
    try { S.holders = report ? DE.holdersOf(report) : []; } catch (e) { S.holders = []; }
    S.creator = (report && report.creator) ? String(report.creator) : "";
    renderDevExit();
    paintPresets();
    if (!S.report) paintDevMsg(t("de.noReportShort"));
    var token = ++S.token;
    if (S.creator) {
      devTape(S.ca, S.creator).then(function (tape) {
        if (token !== S.token) return;
        S.tape = tape;
        try { S.model = DE.withDevTape(S.model, tape); } catch (e) { /* keep the first paint */ }
        renderDevExit();
      });
    } else if (S.ca) {
      paintDevMsg(t("de.noDev"));
    }
  }

  if (wxForm) {
    wxForm.addEventListener("submit", function (e) {
      e.preventDefault();
      runXray(wxInput ? wxInput.value : "");
    });
  }
  if (wxPresets) {
    wxPresets.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-wxx]") : null;
      if (!b) return;
      runXray(b.getAttribute("data-wxx"));
      var panel = document.getElementById("wxPanel");
      if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* Any holder address rendered anywhere on the page can open the X-ray:
     the bubble map detail, the whale panel's holder list, the dev card. */
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-wx-ray]") : null;
    if (!b) return;
    e.preventDefault();
    var w = b.getAttribute("data-wx-ray");
    var panel = document.getElementById("wxPanel");
    if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: "smooth", block: "center" });
    runXray(w);
  });

  if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
    window.AutoCatI18n.onChange(function () {
      renderDevExit();
      paintPresets();
      if (wxOut && wxOut.getAttribute("data-wx-wallet") && window.__wxLast) renderXray(window.__wxLast);
    });
  }

  window.AutoCatLive11 = {
    onScan: onScan,
    xray: runXray,
    devExit: function () { return S.model; },
    rerender: function () { renderDevExit(); paintPresets(); }
  };
})();


