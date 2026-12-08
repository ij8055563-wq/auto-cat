/* =====================================================================
   AutoCat — the LIVE13 desks.

   This file used to sit inline in index.html (about 54 KB of it). On
   2026-12-08 it moved out so a phone paints the first screen without
   parsing it: index.html loads it only when its section comes near the
   viewport (see the LAZY DESKS loader at the end of the page). The code
   below is unchanged.
   ===================================================================== */
/* =====================================================================
   💎 Live 13 — five rare desks, pure math (core, no DOM)

   • Bundler forensics  early buys → same/consecutive-slot clusters, fresh
                        wallets, a shared funder, a 0–100 bundle risk
   • Token audit        RugCheck report → mint / freeze / mutable metadata,
                        LP lock, top-10 concentration, creator bag, 0–100
                        safety score
   • MEV scan           pool liquidity + tape → sandwich exposure 0–100
                        and the slippage a bot would try to take
   • Multi-DEX radar    every Solana pool for one mint → price gap, best
                        buy/sell route, net arbitrage after fees
   • Whale impact       top holders + pool reserves → x*y=k sell impact and
                        a break-even price for a given buy

   Every input is a shape a free public feed really returns; nothing here
   invents a number. A missing feed is an error key, never a zero.
   ===================================================================== */

/* >>> live13-bundler-core */
window.AutoCatBundler = (function () {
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

  /* x = {
       supply, launchTime (ms), freshWindowMs,
       partial (the launch tape was not reached),
       early: [{ owner, slot, time, amount }],
       wallets: { owner: { firstSeen, funder, sigCount, full } }
     } */
  function analyse(x) {
    x = x || {};
    var supply = num(x.supply);
    var rows = (Array.isArray(x.early) ? x.early : []).filter(function (r) {
      return r && r.owner && num(r.slot) !== null && num(r.amount) > 0;
    });
    if (!rows.length) return { ok: false, error: "bf.noBuys" };
    rows.sort(function (a, b) {
      var s = num(a.slot) - num(b.slot);
      if (s) return s;
      return (num(a.time) || 0) - (num(b.time) || 0);
    });

    /* the first buy of each wallet; later adds are counted on the wallet */
    var seen = {}, buyers = [];
    rows.forEach(function (r) {
      if (seen[r.owner]) { seen[r.owner].more += 1; return; }
      var b = {
        owner: r.owner,
        slot: num(r.slot),
        time: num(r.time),
        amount: num(r.amount),
        more: 0
      };
      seen[r.owner] = b;
      buyers.push(b);
    });

    /* a cluster = buys in the same slot or in consecutive slots, chained */
    var runs = [], cur = null;
    buyers.forEach(function (b) {
      if (cur && b.slot - cur.lastSlot <= 1) {
        cur.members.push(b);
        cur.lastSlot = b.slot;
        cur.buyers += 1;
      } else {
        cur = { members: [b], firstSlot: b.slot, lastSlot: b.slot, buyers: 1 };
        runs.push(cur);
      }
    });
    var groups = runs.filter(function (c) { return c.buyers >= 2; });
    groups.forEach(function (c) {
      c.tokens = 0;
      c.members.forEach(function (b) { c.tokens += b.amount; });
    });
    groups.sort(function (a, b) { return b.buyers - a.buyers || b.tokens - a.tokens; });

    var totalTokens = 0;
    buyers.forEach(function (b) { totalTokens += b.amount; });
    var bundledTokens = 0, bundledBuyers = 0;
    groups.forEach(function (c) { bundledTokens += c.tokens; bundledBuyers += c.buyers; });

    /* wallet age and funding source, where the page could read them */
    var fresh = 0, freshKnown = 0, freshTokens = 0;
    var funderMap = {}, fundedKnown = 0;
    buyers.forEach(function (b) {
      var w = x.wallets && x.wallets[b.owner];
      if (!w) return;
      var born = num(w.firstSeen);
      var launch = num(x.launchTime);
      if (born !== null && launch !== null) {
        freshKnown += 1;
        if (born >= launch - (num(x.freshWindowMs) || 3600000)) {
          fresh += 1;
          freshTokens += b.amount;
        }
      }
      if (w.funder) {
        fundedKnown += 1;
        if (!funderMap[w.funder]) funderMap[w.funder] = { count: 0, tokens: 0, wallets: [] };
        funderMap[w.funder].count += 1;
        funderMap[w.funder].tokens += b.amount;
        funderMap[w.funder].wallets.push(b.owner);
      }
    });
    var sharedFunder = null, sharedCount = 0, sharedTokens = 0;
    Object.keys(funderMap).forEach(function (f) {
      var g = funderMap[f];
      if (g.count >= 2 && (g.count > sharedCount || (g.count === sharedCount && g.tokens > sharedTokens))) {
        sharedFunder = f;
        sharedCount = g.count;
        sharedTokens = g.tokens;
      }
    });

    var bundleShare = supply > 0 ? round(bundledTokens / supply * 100, 3) : null;
    var largest = groups.length ? groups[0].buyers : 0;
    var freshShare = freshKnown ? round(fresh / freshKnown * 100, 1) : null;
    var freshTokenShare = totalTokens > 0 ? round(freshTokens / totalTokens * 100, 1) : null;
    var coverage = round(freshKnown / buyers.length * 100, 0);

    /* score only from what was read; each component is normalised by the
       weight that was actually available */
    var got = 0, max = 0;
    max += 40;
    if (bundleShare !== null) got += clamp(bundleShare / 10, 0, 1) * 40;
    max += 20;
    got += clamp((largest - 2) / 6, 0, 1) * 20;
    max += 20;
    if (freshShare !== null) got += clamp(freshShare / 100, 0, 1) * 20;
    max += 15;
    got += sharedCount >= 2 ? clamp((sharedCount - 1) / 3, 0, 1) * 15 : 0;
    max += 5;
    got += clamp(groups.length / 4, 0, 1) * 5;
    var score = max > 0 ? Math.round(clamp(got / max * 100, 0, 100)) : 0;
    var band = score >= 60 ? "high" : score >= 30 ? "mid" : "low";

    var notes = [];
    if (groups.length) {
      notes.push({ key: "bf.nBundled", vars: { n: groups.length, v: bundledBuyers } });
    } else {
      notes.push({ key: "bf.nClean" });
    }
    if (freshShare !== null) notes.push({ key: "bf.nFresh", vars: { v: freshShare, n: fresh } });
    else if (num(x.launchTime) === null) notes.push({ key: "bf.nNoLaunch" });
    else notes.push({ key: "bf.nNoWallet" });
    if (sharedCount >= 2) notes.push({ key: "bf.nFunder", vars: { n: sharedCount, a: sharedFunder.slice(0, 4) + "…" + sharedFunder.slice(-4) } });
    if (x.partial) notes.push({ key: "bf.nPartial" });

    return {
      ok: true,
      supply: supply,
      buyers: buyers.length,
      clusters: groups.length,
      largest: largest,
      bundleTokens: bundledTokens,
      bundleShare: bundleShare,
      bundledBuyers: bundledBuyers,
      fresh: fresh,
      freshKnown: freshKnown,
      freshShare: freshShare,
      freshTokenShare: freshTokenShare,
      coverage: coverage,
      sharedFunder: sharedFunder,
      sharedCount: sharedCount,
      sharedTokens: sharedTokens,
      score: score,
      band: band,
      partial: !!x.partial,
      firstSlot: buyers[0].slot,
      lastSlot: buyers[buyers.length - 1].slot,
      groups: groups.map(function (c) {
        return {
          buyers: c.buyers,
          firstSlot: c.firstSlot,
          lastSlot: c.lastSlot,
          tokens: c.tokens,
          share: supply > 0 ? round(c.tokens / supply * 100, 3) : null,
          wallets: c.members.map(function (b) {
            return { owner: b.owner, slot: b.slot, time: b.time, amount: b.amount, more: b.more };
          })
        };
      }),
      notes: notes
    };
  }

  return { isCa: isCa, num: num, round: round, analyse: analyse };
})();
/* <<< live13-bundler-core */

/* >>> live13-audit-core */
window.AutoCatTokenAudit = (function () {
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

  function poolOwners(report) {
    var out = {};
    (report && Array.isArray(report.markets) ? report.markets : []).forEach(function (m) {
      if (!m) return;
      var ids = [m.pubkey,
        m.liquidityAAccount && m.liquidityAAccount.owner,
        m.liquidityBAccount && m.liquidityBAccount.owner];
      ids.forEach(function (a) { if (a) out[a] = 1; });
    });
    return out;
  }

  function audit(report) {
    if (!report || !report.token) return { ok: false, error: "au.noData" };
    var supply = num(report.token.supply);
    var mintAuth = report.token.mintAuthority || report.mintAuthority || null;
    var freezeAuth = report.token.freezeAuthority || report.freezeAuthority || null;
    var ext = report.token_extensions || {};
    var meta = ext.tokenMetadata || {};
    var updateAuth = meta.authority || (ext.metadataPointer && ext.metadataPointer.authority) || null;
    var transferFee = ext.transferFeeConfig || null;
    var permDelegate = ext.permanentDelegate || null;
    var hook = ext.transferHook || null;
    var nonTransfer = !!ext.nonTransferable;
    var mutable = !!updateAuth;

    var pools = poolOwners(report);
    var holders = (Array.isArray(report.topHolders) ? report.topHolders : []).filter(function (h) {
      return h && !pools[h.owner] && !pools[h.address];
    });
    var top1 = holders.length ? num(holders[0].pct) || 0 : 0;
    var top10 = holders.slice(0, 10).reduce(function (s, h) { return s + (num(h.pct) || 0); }, 0);
    var creatorPct = (supply > 0 && num(report.creatorBalance) !== null)
      ? num(report.creatorBalance) / supply * 100 : null;

    var lpPools = [], lpLocked = null;
    (Array.isArray(report.markets) ? report.markets : []).forEach(function (m) {
      var lp = m && m.lp;
      if (!lp) return;
      var pct = num(lp.lpLockedPct);
      if (pct === null) return;
      var usd = (num(lp.quoteUSD) || 0) + (num(lp.baseUSD) || 0);
      lpPools.push({ pair: m.pubkey || null, type: m.marketType || "amm", pct: pct, usd: usd });
    });
    if (lpPools.length) {
      var tw = 0, sw = 0;
      lpPools.forEach(function (p) { var w = Math.max(p.usd, 1); tw += w; sw += p.pct * w; });
      lpLocked = tw > 0 ? sw / tw : null;
    }

    var risks = (Array.isArray(report.risks) ? report.risks : []).map(function (r) {
      return { name: String(r.name || ""), level: String(r.level || ""), score: num(r.score) };
    });
    var flags = risks.filter(function (r) { return r.level === "danger" || r.level === "warn"; }).length;

    var score = 100, notes = [];
    if (mintAuth) { score -= 25; notes.push({ key: "au.nMint" }); }
    else notes.push({ key: "au.nMintOff" });
    if (freezeAuth) { score -= 15; notes.push({ key: "au.nFreeze" }); }
    if (mutable) { score -= 8; notes.push({ key: "au.nMutable" }); }
    if (transferFee) { score -= 7; notes.push({ key: "au.nFee" }); }
    if (permDelegate) { score -= 15; notes.push({ key: "au.nDelegate" }); }
    if (hook) { score -= 10; notes.push({ key: "au.nHook" }); }
    if (nonTransfer) { score -= 20; notes.push({ key: "au.nNonTransfer" }); }

    if (lpLocked === null) { score -= 10; notes.push({ key: "au.nNoLp" }); }
    else if (lpLocked < 50) {
      score -= 20 * (1 - lpLocked / 100);
      notes.push({ key: "au.nLpLow", vars: { v: round(lpLocked, 1) } });
    } else notes.push({ key: "au.nLpOk", vars: { v: round(lpLocked, 1) } });

    if (top10 > 50) { score -= 15; notes.push({ key: "au.nTop10High", vars: { v: round(top10, 1) } }); }
    else if (top10 > 25) { score -= 8; notes.push({ key: "au.nTop10Mid", vars: { v: round(top10, 1) } }); }
    else notes.push({ key: "au.nTop10Low", vars: { v: round(top10, 1) } });

    if (creatorPct !== null) {
      if (creatorPct > 10) { score -= 10; notes.push({ key: "au.nCreatorHigh", vars: { v: round(creatorPct, 2) } }); }
      else if (creatorPct > 3) notes.push({ key: "au.nCreatorMid", vars: { v: round(creatorPct, 2) } });
      else notes.push({ key: "au.nCreatorLow", vars: { v: round(creatorPct, 2) } });
    }
    if (flags) { score -= Math.min(15, flags * 4); notes.push({ key: "au.nRugFlags", vars: { n: flags } }); }

    score = Math.round(clamp(score, 0, 100));
    return {
      ok: true,
      score: score,
      band: score >= 80 ? "safe" : score >= 55 ? "warn" : score >= 30 ? "risky" : "danger",
      supply: supply,
      mintAuth: !!mintAuth,
      freezeAuth: !!freezeAuth,
      mutable: mutable,
      updateAuth: updateAuth,
      transferFee: !!transferFee,
      permanentDelegate: !!permDelegate,
      transferHook: !!hook,
      nonTransferable: nonTransfer,
      lpLocked: lpLocked === null ? null : round(lpLocked, 2),
      lpPools: lpPools.length,
      top1: round(top1, 2),
      top10: round(top10, 2),
      creatorPct: creatorPct === null ? null : round(creatorPct, 3),
      holders: num(report.totalHolders),
      liquidity: num(report.totalMarketLiquidity),
      rugScore: num(report.score_normalised),
      risks: risks,
      notes: notes
    };
  }

  return { audit: audit };
})();
/* <<< live13-audit-core */

/* >>> live13-mev-core */
window.AutoCatMEV = (function () {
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

  /* x = { liquidity, vol24, vol5m, trades5m, chg5, chg1 } */
  function scan(x) {
    x = x || {};
    var liq = num(x.liquidity);
    if (!(liq > 0)) return { ok: false, error: "mv.noLiq" };
    var v24 = num(x.vol24), v5 = num(x.vol5m);
    var n5 = num(x.trades5m), n = n5 === null ? null : Math.max(0, n5);
    var turnover = v24 === null ? null : v24 / liq;
    var avg = (v5 !== null && n > 0) ? v5 / n : null;
    var side = liq / 2;
    function impact(a) { return a > 0 ? (a / (side + a)) * 100 : 0; }
    var fillShare = avg === null ? null : (avg / liq) * 100;
    /* a sandwich bot fronts roughly twice the average 5m fill and closes it:
       the trader pays the impact twice plus round-trip fees */
    var front = avg === null ? null : impact(avg * 2);
    var est = front === null ? null : round(front * 2 + 0.5, 2);
    var vol = Math.abs(num(x.chg5) || 0) * 0.5 + Math.abs(num(x.chg1) || 0) * 0.25;

    var got = 0, max = 0;
    max += 35;
    if (turnover !== null) got += clamp(turnover / 5, 0, 1) * 35;
    max += 30;
    if (fillShare !== null) got += clamp(fillShare / 3, 0, 1) * 30;
    max += 20;
    got += clamp(vol / 12, 0, 1) * 20;
    max += 15;
    if (n !== null) got += clamp(n / 120, 0, 1) * 15;
    var score = max > 0 ? Math.round(clamp(got / max * 100, 0, 100)) : 0;

    var notes = [];
    if (liq < 15000) notes.push({ key: "mv.nLowLiq", vars: { v: round(liq, 0) } });
    if (turnover !== null) {
      if (turnover >= 3) notes.push({ key: "mv.nHighTurn", vars: { v: round(turnover, 2) } });
      else if (turnover < 0.1) notes.push({ key: "mv.nQuiet", vars: { v: round(turnover, 2) } });
    }
    if (fillShare !== null && fillShare >= 0.5) notes.push({ key: "mv.nBigFill", vars: { v: round(fillShare, 2) } });
    if (vol >= 6) notes.push({ key: "mv.nVolatile", vars: { v: round(vol, 1) } });
    if (n !== null && n < 8) notes.push({ key: "mv.nThin", vars: { n: n } });

    return {
      ok: true,
      liquidity: liq,
      vol24: v24,
      turnover: turnover === null ? null : round(turnover, 2),
      avgFill: avg === null ? null : round(avg, 2),
      fillShare: fillShare === null ? null : round(fillShare, 2),
      trades5m: n,
      vol5m: v5,
      vol: round(vol, 1),
      est: est,
      score: score,
      band: score >= 60 ? "high" : score >= 30 ? "mid" : "low",
      notes: notes
    };
  }

  return { scan: scan };
})();
/* <<< live13-mev-core */

/* >>> live13-multidex-core */
window.AutoCatMultiDex = (function () {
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

  /* DexScreener /latest/dex/tokens/{ca} → every Solana pool for that mint */
  function radar(dex, ca) {
    ca = String(ca || "");
    var pairs = (dex && Array.isArray(dex.pairs)) ? dex.pairs : [];
    var seen = {}, pools = [];
    pairs.forEach(function (p) {
      if (!p || p.chainId !== "solana") return;
      var base = p.baseToken || {};
      if (String(base.address || "") !== ca) return;
      if (!p.pairAddress || seen[p.pairAddress]) return;
      seen[p.pairAddress] = 1;
      var price = num(p.priceUsd);
      if (!(price > 0)) return;
      pools.push({
        pair: p.pairAddress,
        dex: p.dexId || "amm",
        quote: String((p.quoteToken && p.quoteToken.symbol) || ""),
        price: price,
        liq: num(p.liquidity && p.liquidity.usd),
        vol24: num(p.volume && p.volume.h24),
        created: num(p.pairCreatedAt),
        url: p.url || null
      });
    });
    if (!pools.length) return { ok: false, error: "md.noPools" };
    pools.sort(function (a, b) { return (b.liq || 0) - (a.liq || 0); });

    /* a $300 dust pool with a broken price is not an arbitrage: ignore pools
       under 1% of the deepest pool and prices more than 3x off the median */
    var maxLiq = 0;
    pools.forEach(function (p) { if ((p.liq || 0) > maxLiq) maxLiq = p.liq; });
    var floor = Math.max(1000, maxLiq * 0.01);
    var depth = pools.filter(function (p) { return p.liq !== null && p.liq >= floor; });
    if (depth.length < 2) depth = pools.slice(0, Math.min(2, pools.length));
    var sorted = depth.slice().sort(function (a, b) { return a.price - b.price; });
    var med = sorted[Math.floor(sorted.length / 2)].price;
    var route = depth.filter(function (p) { return p.price >= med / 3 && p.price <= med * 3; });
    if (route.length < 2) route = depth;

    var min = route[0], max = route[0];
    route.forEach(function (p) {
      if (p.price < min.price) min = p;
      if (p.price > max.price) max = p;
    });
    var spread = min !== max ? (max.price / min.price - 1) * 100 : 0;
    var fees = 0.5; /* 0.25% LP fee each way on the two Solana swaps */
    var net = round(spread - fees, 2);
    var totalLiq = pools.reduce(function (s, p) { return s + (p.liq || 0); }, 0);

    var rows = pools.map(function (p) {
      return {
        pair: p.pair,
        dex: p.dex,
        quote: p.quote,
        price: p.price,
        liq: p.liq,
        vol24: p.vol24,
        created: p.created,
        url: p.url,
        gap: round((p.price / min.price - 1) * 100, 2)
      };
    });

    return {
      ok: true,
      pools: rows,
      count: rows.length,
      totalLiq: round(totalLiq, 2),
      min: { pair: min.pair, dex: min.dex, price: min.price, liq: min.liq },
      max: { pair: max.pair, dex: max.dex, price: max.price, liq: max.liq },
      spread: round(spread, 2),
      fees: fees,
      net: net,
      arb: min !== max && net > 0,
      onePool: rows.length === 1
    };
  }

  return { radar: radar };
})();
/* <<< live13-multidex-core */

/* >>> live13-whale-core */
window.AutoCatWhaleExit = (function () {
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

  /* constant product x*y=k: sell amountIn base tokens into the pool */
  function sellImpact(base, quote, amountIn) {
    base = num(base); quote = num(quote); amountIn = num(amountIn);
    if (!(base > 0) || !(quote > 0) || !(amountIn > 0)) return null;
    var spot = quote / base;
    var out = quote * amountIn / (base + amountIn);
    var exec = out / amountIn;
    return {
      spot: spot,
      out: out,
      exec: exec,
      impact: (1 - exec / spot) * 100,
      priceAfter: (quote - out) / (base + amountIn)
    };
  }

  /* x = { supply, base, quote, priceUsd, feePct, buyUsd,
           holders: [{ owner, pct, amount }] } */
  function simulate(x) {
    x = x || {};
    var base = num(x.base), quote = num(x.quote), priceUsd = num(x.priceUsd);
    if (!(base > 0) || !(quote > 0)) return { ok: false, error: "wh.noPool" };
    var supply = num(x.supply);
    var fee = num(x.feePct);
    if (fee === null) fee = 0.25;
    var f = fee / 100;
    var spot = quote / base;

    var holders = (Array.isArray(x.holders) ? x.holders : []).filter(function (h) {
      return h && (num(h.amount) > 0 || (supply > 0 && num(h.pct) > 0));
    }).map(function (h) {
      var amount = num(h.amount);
      if (!(amount > 0) && supply > 0) amount = num(h.pct) / 100 * supply;
      return { owner: String(h.owner || ""), pct: num(h.pct), amount: amount };
    }).filter(function (h) { return h.amount > 0; }).sort(function (a, b) { return b.amount - a.amount; });

    var top = holders.slice(0, 10).map(function (h) {
      var one = sellImpact(base, quote, h.amount);
      return {
        owner: h.owner,
        amount: h.amount,
        pct: h.pct,
        impact: one ? round(one.impact, 2) : null,
        priceAfter: one && priceUsd ? round(one.priceAfter / spot * priceUsd, 10) : null
      };
    });

    /* every top holder sells in turn into the same pool */
    var five = holders.slice(0, 5);
    var b = base, q = quote, fiveImpact = null, fivePrice = null;
    if (five.length) {
      five.forEach(function (h) {
        var out = q * h.amount / (b + h.amount);
        q -= out;
        b += h.amount;
      });
      var after = q / b;
      fiveImpact = round((1 - after / spot) * 100, 2);
      fivePrice = priceUsd ? round(after / spot * priceUsd, 10) : null;
    }

    var buyUsd = num(x.buyUsd), buyTokens = null, buyImpact = null,
      sellBack = null, breakEvenMultiple = null, breakEvenPrice = null, feesUsd = null;
    if (buyUsd > 0) {
      /* the buy arrives in USD; the pool quotes in its own quote token */
      var qp = num(x.quotePrice);
      if (!(qp > 0)) qp = 1;
      var eff = (buyUsd * (1 - f)) / qp;
      buyTokens = base * eff / (quote + eff);
      var execBuy = eff / buyTokens;
      buyImpact = (execBuy / spot - 1) * 100;
      var base1 = base - buyTokens, quote1 = quote + eff;
      var back = sellImpact(base1, quote1, buyTokens);
      sellBack = back ? back.impact : null;
      breakEvenMultiple = (1 + buyImpact / 100) / (Math.pow(1 - f, 2) * (1 - (sellBack || 0) / 100));
      breakEvenPrice = priceUsd ? priceUsd * breakEvenMultiple : null;
      feesUsd = buyUsd * f * 2;
    }

    return {
      ok: true,
      supply: supply,
      base: base,
      quote: quote,
      spot: spot,
      priceUsd: priceUsd,
      feePct: fee,
      top: top,
      holders: holders.length,
      five: five.length,
      fiveImpact: fiveImpact,
      fivePrice: fivePrice,
      buyUsd: buyUsd > 0 ? buyUsd : null,
      buyTokens: buyTokens === null ? null : round(buyTokens, 4),
      buyImpact: buyImpact === null ? null : round(buyImpact, 2),
      sellImpact: sellBack === null ? null : round(sellBack, 2),
      breakEvenMultiple: breakEvenMultiple === null ? null : round(breakEvenMultiple, 4),
      breakEvenPrice: breakEvenPrice === null ? null : round(breakEvenPrice, 10),
      feesUsd: feesUsd === null ? null : round(feesUsd, 2),
      deep: top.length ? top[0].impact >= 10 : false
    };
  }

  return { sellImpact: sellImpact, simulate: simulate };
})();
/* <<< live13-whale-core */

/* >>> live13-dom */
(function () {
  "use strict";

  var B = window.AutoCatBundler, AU = window.AutoCatTokenAudit, M = window.AutoCatMEV,
    MD = window.AutoCatMultiDex, W = window.AutoCatWhaleExit;
  if (!B || !AU || !M || !MD || !W) return;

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
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 12000);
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
    return band === "high" || band === "danger" || band === "risky" ? "down" : band === "mid" || band === "warn" ? "" : "up";
  }
  var last = { bf: null, au: null, mv: null, md: null, wh: null };

  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var RUG = "https://api.rugcheck.xyz/v1/tokens/";
  var COINS = [
    ["AUTOCAT", "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump"],
    ["BONK", "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263"],
    ["WIF", "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm"],
    ["POPCAT", "7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr"],
    ["TRUMP", "6p6xgHyF7AeE6TZkSmFsko444wqoP15icUSqi2jfGiPN"],
    ["FARTCOIN", "9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump"],
    ["PNUT", "2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump"],
    ["JUP", "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN"]
  ];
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
  function rugPoolSet(report) {
    var out = {};
    ((report && report.markets) || []).forEach(function (m) {
      [m.pubkey, m.liquidityAAccount && m.liquidityAAccount.owner,
        m.liquidityBAccount && m.liquidityBAccount.owner].forEach(function (a) { if (a) out[a] = 1; });
    });
    return out;
  }

  /* The pool reserves as the chain holds them. DexScreener sometimes omits
     liquidity.usd (pump.fun markets), so RugCheck's market lp is the fallback.
     When the reserve ratio disagrees with the live USD price by more than 2x
     the quote side is re-priced to the live price, so a dollar buy is never
     added to a SOL reserve as if they were the same unit. */
  function poolOf(rug, dex, priceUsd) {
    var best = null;
    ((rug && rug.markets) || []).forEach(function (m) {
      var lp = m && m.lp;
      if (!lp) return;
      var base = num(lp.base), quote = num(lp.quote);
      if (!(base > 0) || !(quote > 0)) return;
      var usd = (num(lp.baseUSD) || 0) + (num(lp.quoteUSD) || 0);
      if (!best || usd > best.usd) best = { base: base, quote: quote, quotePrice: num(lp.quotePrice), usd: usd, pair: m.pubkey };
    });
    if (!best) {
      var p = window.AutoCatAlerts ? window.AutoCatAlerts.bestPair(dex) : null;
      if (!p || !p.liquidity) return null;
      var base2 = num(p.liquidity.base), quote2 = num(p.liquidity.quote);
      if (!(base2 > 0) || !(quote2 > 0)) return null;
      best = { base: base2, quote: quote2, quotePrice: null, usd: num(p.liquidity.usd) || 0, pair: p.pairAddress };
    }
    var qp = best.quotePrice;
    if (!(qp > 0) && priceUsd > 0 && best.base > 0 && best.quote > 0) {
      /* no quote price: treat the quote as USD only when it is a stablecoin */
      qp = 1;
    }
    if (priceUsd > 0 && qp > 0) {
      var target = priceUsd / qp;
      var ratio = best.quote / best.base;
      if (ratio / target < 0.5 || ratio / target > 2) best.quote = best.base * target;
    }
    return { base: best.base, quote: best.quote, quotePrice: qp > 0 ? qp : 1, pair: best.pair };
  }

  /* =====================================================================
     🕵️ BUNDLER & FRESH-WALLET FORENSICS
     ===================================================================== */
  var bfForm = $("bfForm"), bfInput = $("bfInput"), bfOut = $("bfOut"), bfMsg = $("bfMsg"), bfChips = $("bfChips");

  function tokenDeltas(tx, mint) {
    var meta = tx && tx.meta;
    if (!meta) return [];
    var pre = {}, post = {};
    (meta.preTokenBalances || []).forEach(function (b) {
      if (b && b.mint === mint && b.owner) pre[b.owner] = (b.uiTokenAmount && b.uiTokenAmount.uiAmount) || 0;
    });
    (meta.postTokenBalances || []).forEach(function (b) {
      if (b && b.mint === mint && b.owner) post[b.owner] = (b.uiTokenAmount && b.uiTokenAmount.uiAmount) || 0;
    });
    var out = [];
    Object.keys(post).forEach(function (o) {
      var d = post[o] - (pre[o] || 0);
      if (d > 0) out.push({ owner: o, amount: d });
    });
    return out;
  }

  function funderOf(tx, owner) {
    if (!tx || !tx.transaction || !tx.meta) return null;
    var msg = tx.transaction.message || {};
    var keys = (msg.accountKeys || []).map(function (k) { return typeof k === "string" ? k : k.pubkey; });
    var i = keys.indexOf(owner);
    if (i < 0) return null;
    var pre = tx.meta.preBalances || [], post = tx.meta.postBalances || [];
    var gain = (post[i] || 0) - (pre[i] || 0);
    if (gain <= 0) return null;
    var best = null, loss = 0;
    for (var j = 0; j < keys.length; j += 1) {
      if (j === i) continue;
      var l = (pre[j] || 0) - (post[j] || 0);
      if (l > loss && l >= 5000) { loss = l; best = keys[j]; }
    }
    return best;
  }

  async function ownerMeta(owner) {
    try {
      var sigs = await window.AutoCatChain.call("getSignaturesForAddress", [owner, { limit: 250 }], 9000);
      if (!Array.isArray(sigs) || !sigs.length) return null;
      var full = sigs.length < 250;
      var oldest = sigs[sigs.length - 1];
      /* a wallet with 250 signatures in the window is busy, not necessarily
         new: its oldest read is one hour ago, not its birth. Leave it blank. */
      var firstSeen = full && oldest && oldest.blockTime ? oldest.blockTime * 1000 : null;
      var funder = null;
      if (full && firstSeen) {
        try {
          var tx = await window.AutoCatChain.call("getTransaction",
            [oldest.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 2, commitment: "confirmed" }], 9000);
          funder = funderOf(tx, owner);
        } catch (e) { funder = null; }
      }
      return { firstSeen: firstSeen, funder: funder, sigCount: sigs.length, full: full };
    } catch (e) { return null; }
  }

  async function readBundler(ca) {
    if (!B.isCa(ca)) { setMsg(bfMsg, "x.badCa", true); return; }
    if (!window.AutoCatChain) { setMsg(bfMsg, "x.fail", true); return; }
    setMsg(bfMsg, "x.loading", false);
    if (bfOut) bfOut.innerHTML = "";
    var rug = null, dex = null;
    try { rug = await getJson(RUG + encodeURIComponent(ca) + "/report", 12000); } catch (e) { rug = null; }
    try { dex = await getJson(DEX + encodeURIComponent(ca), 12000); } catch (e) { dex = null; }
    var snap = window.AutoCatAlerts ? window.AutoCatAlerts.snap(dex) : null;
    var supply = rug && rug.token ? num(rug.token.supply) / Math.pow(10, num(rug.token.decimals) || 0) : null;
    var pools = rugPoolSet(rug);
    var mint = ca;

    /* the mint account is not in every SPL transfer, but the launch pool is
       in every swap: read the pool that opened first (DexScreener createdAt,
       RugCheck's first market as the fallback). */
    var launchPool = null, bestCreated = null;
    ((dex && dex.pairs) || []).forEach(function (p) {
      if (!p || p.chainId !== "solana" || !p.pairAddress) return;
      if (String((p.baseToken && p.baseToken.address) || "") !== ca) return;
      var created = num(p.pairCreatedAt);
      if (created === null) return;
      if (bestCreated === null || created < bestCreated) { bestCreated = created; launchPool = p.pairAddress; }
    });
    if (!launchPool && rug && Array.isArray(rug.markets) && rug.markets[0] && rug.markets[0].pubkey) {
      launchPool = rug.markets[0].pubkey;
    }
    if (!launchPool) { setMsg(bfMsg, "bf.noData", true); return; }

    var win;
    try { win = await window.AutoCatChain.window_(launchPool, 6); }
    catch (e) { setMsg(bfMsg, "x.fail", true); return; }
    var tapeAll = win && Array.isArray(win.oldest) ? win.oldest.slice() : [];
    if (!tapeAll.length) { setMsg(bfMsg, "bf.noBuys", true); return; }

    var partial = !win.atStart;
    var tape = tapeAll.slice(-26).reverse(); /* oldest first */
    var early = [], launchTime = null;
    var step = 4;
    for (var i = 0; i < tape.length; i += step) {
      var batch = tape.slice(i, i + step);
      var got = await Promise.all(batch.map(async function (s) {
        try {
          var tx = await window.AutoCatChain.call("getTransaction",
            [s.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 2, commitment: "confirmed" }], 9000);
          var slot = num(tx && tx.slot) !== null ? num(tx.slot) : num(s.slot);
          var when = (tx && tx.blockTime ? tx.blockTime : s.blockTime) || null;
          if (launchTime === null && when) launchTime = when * 1000;
          var buys = tokenDeltas(tx, mint).filter(function (b) { return !pools[b.owner] && b.owner !== mint; });
          return buys.map(function (b) {
            return { owner: b.owner, slot: slot, time: when ? when * 1000 : null, amount: b.amount };
          });
        } catch (e) { return []; }
      }));
      got.forEach(function (rows) { early = early.concat(rows); });
    }
    if (!early.length) { setMsg(bfMsg, "bf.noBuys", true); return; }
    /* the oldest window reached on a busy token is not the launch: without a
       launch time a wallet's age cannot be scored, so fresh share stays blank */
    if (partial) launchTime = null;

    /* unique wallets, biggest first, for age + funder reads */
    var byOwner = {};
    early.forEach(function (r) {
      if (!byOwner[r.owner] || r.amount > byOwner[r.owner].amount) byOwner[r.owner] = r;
    });
    var wallets = {};
    var picks = Object.keys(byOwner).sort(function (a, b) { return byOwner[b].amount - byOwner[a].amount; }).slice(0, 6);
    for (var p = 0; p < picks.length; p += 3) {
      var group = picks.slice(p, p + 3);
      var metas = await Promise.all(group.map(ownerMeta));
      metas.forEach(function (m, k) { if (m) wallets[group[k]] = m; });
    }

    var model = B.analyse({
      supply: supply,
      launchTime: launchTime,
      freshWindowMs: 3600000,
      partial: partial,
      early: early,
      wallets: wallets
    });
    if (!model.ok) { setMsg(bfMsg, model.error, true); return; }
    last.bf = { model: model, snap: snap };
    renderBundler(model, snap, ca);
    setMsg(bfMsg, "bf.done", false, { n: model.buyers });
  }

  function renderBundler(m, snap, ca) {
    if (!bfOut) return;
    var bandKey = m.band === "high" ? "bf.bandHigh" : m.band === "mid" ? "bf.bandMid" : "bf.bandLow";
    var notes = (m.notes || []).map(function (n) { return "<li>" + esc(t(n.key, n.vars || {})) + "</li>"; }).join("");
    var groups = m.groups.length ? m.groups.map(function (g) {
      var head = t("bf.clusterHead", { n: g.buyers, a: g.firstSlot, b: g.lastSlot });
      var rows = g.wallets.map(function (w) {
        return '<div class="l13-row"><b>' + acct(w.owner) + "</b><span>" + esc(tokens(w.amount)) + " " + esc(t("g.tokens")) + "</span><em>" + esc(t("bf.slot", { n: w.slot })) + "</em></div>";
      }).join("");
      return '<div class="l13-cluster"><div class="l13-cluster-h"><b>' + esc(head) + "</b><span>" + (g.share === null ? "—" : g.share + "%") + "</span></div>" + rows + "</div>";
    }).join("") : '<div class="l12-empty">' + esc(t("bf.noCluster")) + "</div>";

    bfOut.innerHTML =
      '<div class="l12-score"><b class="' + bandClass(m.band) + '">' + m.score + '%</b><div><span>' + esc(t("bf.score")) + '</span><em>' + esc(t(bandKey)) + '</em></div></div>' +
      '<div class="l12-bar"><i style="width:' + m.score + '%"></i></div>' +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("bf.buyers")) + "</span><b>" + m.buyers + "</b></div>" +
        "<div><span>" + esc(t("bf.clusters")) + "</span><b>" + m.clusters + "</b></div>" +
        "<div><span>" + esc(t("bf.largest")) + "</span><b>" + m.largest + "</b></div>" +
        "<div><span>" + esc(t("bf.bundle")) + "</span><b>" + (m.bundleShare === null ? "—" : m.bundleShare.toFixed(2) + "%") + "</b></div>" +
        "<div><span>" + esc(t("bf.fresh")) + "</span><b>" + (m.freshShare === null ? "—" : m.freshShare + "%") + "</b></div>" +
        "<div><span>" + esc(t("bf.funder")) + "</span><b>" + (m.sharedCount >= 2 ? m.sharedCount : "—") + "</b></div>" +
      "</div>" +
      '<p class="l13-sub">' + esc(t("bf.coverage", { n: m.freshKnown, a: m.buyers })) + (snap && snap.sym ? " · $" + esc(snap.sym) : "") + "</p>" +
      '<div class="l13-list">' + groups + "</div>" +
      (notes ? '<ul class="l12-review">' + notes + "</ul>" : "");
  }

  if (bfForm) {
    bfForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readBundler(String(bfInput.value || "").trim());
    });
    chipRow(bfChips, function (ca) { bfInput.value = ca; readBundler(ca); });
  }

  /* =====================================================================
     🔓 TOKEN AUTHORITY & LP LOCK DEEP AUDIT
     ===================================================================== */
  var auForm = $("auForm"), auInput = $("auInput"), auOut = $("auOut"), auMsg = $("auMsg"), auChips = $("auChips");

  async function readAudit(ca) {
    if (!B.isCa(ca)) { setMsg(auMsg, "x.badCa", true); return; }
    setMsg(auMsg, "x.loading", false);
    if (auOut) auOut.innerHTML = "";
    var report = null;
    try { report = await getJson(RUG + encodeURIComponent(ca) + "/report", 12000); }
    catch (e) { setMsg(auMsg, "x.fail", true); return; }
    var model = AU.audit(report);
    if (!model.ok) { setMsg(auMsg, model.error, true); return; }
    last.au = { model: model, report: report };
    renderAudit(model, report);
    setMsg(auMsg, "au.done", false, { n: (report.tokenMeta && report.tokenMeta.symbol) || shortAddr(ca) });
  }

  function onOff(v) { return v ? t("g.on") : t("g.off"); }

  function renderAudit(m, report) {
    if (!auOut) return;
    var bandKey = m.band === "safe" ? "au.bandSafe" : m.band === "warn" ? "au.bandWarn" : m.band === "risky" ? "au.bandRisky" : "au.bandDanger";
    var notes = (m.notes || []).map(function (n) { return "<li>" + esc(t(n.key, n.vars || {})) + "</li>"; }).join("");
    var risks = (m.risks || []).map(function (r) {
      return '<li><b>' + esc(r.name) + "</b> · " + esc(r.level || "—") + (r.score === null ? "" : " · " + r.score) + "</li>";
    }).join("");
    var flagRows =
      "<div><span>" + esc(t("au.fee")) + "</span><b>" + esc(onOff(m.transferFee)) + "</b></div>" +
      "<div><span>" + esc(t("au.delegate")) + "</span><b>" + esc(onOff(m.permanentDelegate)) + "</b></div>" +
      "<div><span>" + esc(t("au.hook")) + "</span><b>" + esc(onOff(m.transferHook)) + "</b></div>" +
      "<div><span>" + esc(t("au.nonTransfer")) + "</span><b>" + esc(onOff(m.nonTransferable)) + "</b></div>";

    auOut.innerHTML =
      '<div class="l12-score"><b class="' + bandClass(m.band) + '">' + m.score + '</b><div><span>' + esc(t("au.score")) + '</span><em>' + esc(t(bandKey)) + '</em></div></div>' +
      '<div class="l12-bar"><i style="width:' + m.score + '%"></i></div>' +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("au.mint")) + "</span><b>" + esc(onOff(m.mintAuth)) + "</b></div>" +
        "<div><span>" + esc(t("au.freeze")) + "</span><b>" + esc(onOff(m.freezeAuth)) + "</b></div>" +
        "<div><span>" + esc(t("au.update")) + "</span><b>" + esc(m.mutable ? t("g.live") : t("g.burned")) + "</b></div>" +
        "<div><span>" + esc(t("au.lp")) + "</span><b>" + (m.lpLocked === null ? "—" : m.lpLocked + "%") + "</b></div>" +
        "<div><span>" + esc(t("au.top10")) + "</span><b>" + (m.top10 === null ? "—" : m.top10 + "%") + "</b></div>" +
        "<div><span>" + esc(t("au.creator")) + "</span><b>" + (m.creatorPct === null ? "—" : m.creatorPct + "%") + "</b></div>" +
        "<div><span>" + esc(t("au.holders")) + "</span><b>" + (m.holders === null ? "—" : m.holders) + "</b></div>" +
        "<div><span>" + esc(t("g.liq")) + "</span><b>" + usd(m.liquidity) + "</b></div>" +
      "</div>" +
      '<div class="l12-kv">' + flagRows + "</div>" +
      (risks ? '<div class="l13-sub">' + esc(t("au.risks")) + '</div><ul class="l12-review">' + risks + "</ul>" : "") +
      (notes ? '<ul class="l12-review">' + notes + "</ul>" : "");
  }

  if (auForm) {
    auForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readAudit(String(auInput.value || "").trim());
    });
    chipRow(auChips, function (ca) { auInput.value = ca; readAudit(ca); });
  }

  /* =====================================================================
     ⚡ MEV / SANDWICH VULNERABILITY SCANNER
     ===================================================================== */
  var mvForm = $("mvForm"), mvInput = $("mvInput"), mvOut = $("mvOut"), mvMsg = $("mvMsg"), mvChips = $("mvChips");

  async function readMev(ca) {
    if (!B.isCa(ca)) { setMsg(mvMsg, "x.badCa", true); return; }
    setMsg(mvMsg, "x.loading", false);
    if (mvOut) mvOut.innerHTML = "";
    var dex = null, rug = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 12000); }
    catch (e) { setMsg(mvMsg, "x.fail", true); return; }
    var snap = window.AutoCatAlerts ? window.AutoCatAlerts.snap(dex) : null;
    if (!snap) { setMsg(mvMsg, "mv.noLiq", true); return; }
    var liq = snap.liq;
    if (!(liq > 0)) {
      /* DexScreener leaves liquidity.usd blank on some pump.fun markets */
      try { rug = await getJson(RUG + encodeURIComponent(ca) + "/report", 12000); } catch (e) { rug = null; }
      liq = rug ? num(rug.totalMarketLiquidity) : null;
    }
    if (!(liq > 0)) { setMsg(mvMsg, "mv.noLiq", true); return; }
    var tx5 = (snap.txns && snap.txns.m5) || {};
    var model = M.scan({
      liquidity: liq,
      vol24: snap.vol.h24,
      vol5m: snap.vol.m5,
      trades5m: (num(tx5.buys) || 0) + (num(tx5.sells) || 0),
      chg5: snap.change.m5,
      chg1: snap.change.h1
    });
    if (!model.ok) { setMsg(mvMsg, model.error, true); return; }
    last.mv = { model: model, snap: snap };
    renderMev(model, snap);
    setMsg(mvMsg, "mv.done", false, { n: snap.sym });
  }

  function renderMev(m, snap) {
    if (!mvOut) return;
    var bandKey = m.band === "high" ? "mv.bandHigh" : m.band === "mid" ? "mv.bandMid" : "mv.bandLow";
    var notes = (m.notes || []).map(function (n) { return "<li>" + esc(t(n.key, n.vars || {})) + "</li>"; }).join("");
    mvOut.innerHTML =
      '<div class="l12-score"><b class="' + bandClass(m.band) + '">' + m.score + '</b><div><span>' + esc(t("mv.score")) + '</span><em>' + esc(t(bandKey)) + '</em></div></div>' +
      '<div class="l12-bar"><i style="width:' + m.score + '%"></i></div>' +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("g.liq")) + "</span><b>" + usd(m.liquidity) + "</b></div>" +
        "<div><span>" + esc(t("mv.turnover")) + "</span><b>" + (m.turnover === null ? "—" : m.turnover + "×") + "</b></div>" +
        "<div><span>" + esc(t("mv.avg")) + "</span><b>" + usd(m.avgFill) + "</b></div>" +
        "<div><span>" + esc(t("mv.depth")) + "</span><b>" + (m.fillShare === null ? "—" : m.fillShare + "%") + "</b></div>" +
        "<div><span>" + esc(t("mv.vol")) + "</span><b>" + (m.vol === null ? "—" : m.vol + "%") + "</b></div>" +
        "<div><span>" + esc(t("mv.trades")) + "</span><b>" + (m.trades5m === null ? "—" : m.trades5m) + "</b></div>" +
        "<div><span>" + esc(t("mv.est")) + "</span><b>" + (m.est === null ? "—" : m.est + "%") + "</b></div>" +
      "</div>" +
      (notes ? '<ul class="l12-review">' + notes + "</ul>" : "");
  }

  if (mvForm) {
    mvForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readMev(String(mvInput.value || "").trim());
    });
    chipRow(mvChips, function (ca) { mvInput.value = ca; readMev(ca); });
  }

  /* =====================================================================
     🌊 MULTI-DEX LIQUIDITY & ARBITRAGE RADAR
     ===================================================================== */
  var mdForm = $("mdForm"), mdInput = $("mdInput"), mdOut = $("mdOut"), mdMsg = $("mdMsg"), mdChips = $("mdChips");

  async function readMultiDex(ca) {
    if (!B.isCa(ca)) { setMsg(mdMsg, "x.badCa", true); return; }
    setMsg(mdMsg, "x.loading", false);
    if (mdOut) mdOut.innerHTML = "";
    var dex = null;
    try { dex = await getJson(DEX + encodeURIComponent(ca), 12000); }
    catch (e) { setMsg(mdMsg, "x.fail", true); return; }
    var model = MD.radar(dex, ca);
    if (!model.ok) { setMsg(mdMsg, model.error, true); return; }
    var mdSnap = window.AutoCatAlerts ? window.AutoCatAlerts.snap(dex) : null;
    last.md = { model: model, snap: mdSnap };
    renderMultiDex(model, mdSnap);
    setMsg(mdMsg, "md.done", false, { n: model.count });
  }

  function renderMultiDex(m, snap) {
    if (!mdOut) return;
    var route;
    if (m.onePool) {
      route = '<div class="l12-empty">' + esc(t("md.onePool")) + "</div>";
    } else {
      route =
        '<div class="l13-route">' +
          '<div><span>' + esc(t("md.bestBuy")) + "</span><b>" + esc(m.min.dex) + " · " + priceFmt(m.min.price) + "</b><em>" + esc(t("g.liq")) + " " + usd(m.min.liq) + "</em></div>" +
          '<div><span>' + esc(t("md.bestSell")) + "</span><b>" + esc(m.max.dex) + " · " + priceFmt(m.max.price) + "</b><em>" + esc(t("g.liq")) + " " + usd(m.max.liq) + "</em></div>" +
          '<div><span>' + esc(t("md.spread")) + "</span><b>" + m.spread + "%</b><em>" + esc(t("md.net")) + " " + (m.net > 0 ? "+" : "") + m.net + "%</em></div>" +
        "</div>" +
        '<p class="l13-sub">' + esc(t(m.arb ? "md.arb" : "md.noArb", { v: m.net })) + "</p>" +
        '<p class="l13-sub">' + esc(t("md.routeNote")) + "</p>";
    }
    var rows = m.pools.map(function (p) {
      var link = p.url || ("https://dexscreener.com/solana/" + p.pair);
      return "<tr>" +
        '<td><a href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' + esc(p.dex) + "</a></td>" +
        "<td>" + esc(p.quote) + "</td>" +
        "<td>" + priceFmt(p.price) + "</td>" +
        "<td>" + usd(p.liq) + "</td>" +
        "<td>" + usd(p.vol24) + "</td>" +
        '<td class="' + (p.gap > 0 ? "up" : "") + '">' + pctFmt(p.gap, 2) + "</td>" +
        "</tr>";
    }).join("");
    mdOut.innerHTML = route +
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("md.pools")) + "</span><b>" + m.count + "</b></div>" +
        "<div><span>" + esc(t("g.liq")) + "</span><b>" + usd(m.totalLiq) + "</b></div>" +
        "<div><span>" + esc(t("md.feeNote")) + "</span><b>" + m.fees + "%</b></div>" +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("md.dex")) + "</th><th>" + esc(t("md.quote")) + "</th><th>" + esc(t("md.price")) + "</th>" +
        "<th>" + esc(t("g.liq")) + "</th><th>" + esc(t("g.vol")) + "</th><th>" + esc(t("md.gap")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>";
  }

  if (mdForm) {
    mdForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readMultiDex(String(mdInput.value || "").trim());
    });
    chipRow(mdChips, function (ca) { mdInput.value = ca; readMultiDex(ca); });
  }

  /* =====================================================================
     🧮 WHALE EXIT IMPACT & BREAK-EVEN SIMULATOR
     ===================================================================== */
  var whForm = $("whForm"), whInput = $("whInput"), whAmount = $("whAmount"),
    whOut = $("whOut"), whMsg = $("whMsg"), whChips = $("whChips");

  async function readWhale(ca, amount) {
    if (!B.isCa(ca)) { setMsg(whMsg, "x.badCa", true); return; }
    var buy = num(amount);
    if (buy !== null && buy < 1) { setMsg(whMsg, "wh.badAmount", true); return; }
    setMsg(whMsg, "x.loading", false);
    if (whOut) whOut.innerHTML = "";
    var rug = null, dex = null;
    try { rug = await getJson(RUG + encodeURIComponent(ca) + "/report", 12000); } catch (e) { rug = null; }
    try { dex = await getJson(DEX + encodeURIComponent(ca), 12000); } catch (e) { dex = null; }
    var snap = window.AutoCatAlerts ? window.AutoCatAlerts.snap(dex) : null;
    var pool = poolOf(rug, dex, snap ? snap.price : null);
    if (!pool) { setMsg(whMsg, "wh.noPool", true); return; }
    var supply = rug && rug.token ? num(rug.token.supply) / Math.pow(10, num(rug.token.decimals) || 0) : null;
    var pools = rugPoolSet(rug);
    var holders = ((rug && rug.topHolders) || []).filter(function (h) {
      return h && !pools[h.owner] && !pools[h.address];
    }).map(function (h) {
      return { owner: h.owner || h.address, pct: num(h.pct), amount: num(h.uiAmount) };
    });
    var model = W.simulate({
      supply: supply, base: pool.base, quote: pool.quote, quotePrice: pool.quotePrice,
      priceUsd: snap ? snap.price : null, feePct: 0.25, buyUsd: buy, holders: holders
    });
    if (!model.ok) { setMsg(whMsg, model.error, true); return; }
    last.wh = { model: model, snap: snap };
    renderWhale(model, snap);
    setMsg(whMsg, "wh.done", false, { n: snap ? snap.sym : shortAddr(ca) });
  }

  function renderWhale(m, snap) {
    if (!whOut) return;
    var rows = m.top.map(function (h) {
      return "<tr>" +
        "<td>" + acct(h.owner) + "</td>" +
        "<td>" + (h.pct === null ? "—" : h.pct.toFixed(2) + "%") + "</td>" +
        "<td>" + esc(tokens(h.amount)) + "</td>" +
        '<td class="' + (h.impact >= 10 ? "down" : "") + '">' + (h.impact === null ? "—" : "−" + h.impact + "%") + "</td>" +
        "<td>" + priceFmt(h.priceAfter) + "</td>" +
        "</tr>";
    }).join("");
    var notes = [];
    if (m.deep) notes.push(t("wh.nDeep"));
    if (!m.holders) notes.push(t("wh.nNoHolders"));
    whOut.innerHTML =
      '<div class="l12-kv">' +
        "<div><span>" + esc(t("wh.five")) + "</span><b>" + (m.fiveImpact === null ? "—" : "−" + m.fiveImpact + "%") + "</b></div>" +
        "<div><span>" + esc(t("wh.fivePrice")) + "</span><b>" + priceFmt(m.fivePrice) + "</b></div>" +
        "<div><span>" + esc(t("wh.buyImpact")) + "</span><b>" + (m.buyImpact === null ? "—" : "+" + m.buyImpact + "%") + "</b></div>" +
        "<div><span>" + esc(t("wh.sellImpact")) + "</span><b>" + (m.sellImpact === null ? "—" : "−" + m.sellImpact + "%") + "</b></div>" +
        "<div><span>" + esc(t("wh.breakEven")) + "</span><b>" + (m.breakEvenMultiple === null ? "—" : m.breakEvenMultiple + "×") + "</b></div>" +
        "<div><span>" + esc(t("wh.breakEvenPx")) + "</span><b>" + priceFmt(m.breakEvenPrice) + "</b></div>" +
        "<div><span>" + esc(t("wh.fees")) + "</span><b>" + (m.feesUsd === null ? "—" : usd(m.feesUsd)) + "</b></div>" +
        "<div><span>" + esc(t("wh.tokens")) + "</span><b>" + (m.buyTokens === null ? "—" : tokens(m.buyTokens)) + "</b></div>" +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("wh.holder")) + "</th><th>" + esc(t("g.pct")) + "</th><th>" + esc(t("g.tokens")) + "</th>" +
        "<th>" + esc(t("wh.impact")) + "</th><th>" + esc(t("wh.exitPrice")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<p class="l13-sub">' + esc(t("wh.noteModel")) + "</p>" +
      (notes.length ? '<ul class="l12-review">' + notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" : "");
  }

  if (whForm) {
    whForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readWhale(String(whInput.value || "").trim(), whAmount.value);
    });
    chipRow(whChips, function (ca) { whInput.value = ca; readWhale(ca, whAmount.value); });
  }

  /* each desk keeps its last result so a language change repaints it */
  if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
    window.AutoCatI18n.onChange(function () {
      try { if (last.bf) renderBundler(last.bf.model, last.bf.snap); } catch (e) { /* one repaint never stops the rest */ }
      try { if (last.au) renderAudit(last.au.model, last.au.report); } catch (e) { /* */ }
      try { if (last.mv) renderMev(last.mv.model, last.mv.snap); } catch (e) { /* */ }
      try { if (last.md) renderMultiDex(last.md.model, last.md.snap); } catch (e) { /* */ }
      try { if (last.wh) renderWhale(last.wh.model, last.wh.snap); } catch (e) { /* */ }
    });
  }

  /* the scanner feeds every new desk the same CA it last scanned */
  window.AutoCatLive13 = {
    onScan: function (ca) {
      if (ca && bfInput && !bfInput.value) bfInput.value = ca;
      if (ca && auInput && !auInput.value) auInput.value = ca;
      if (ca && mvInput && !mvInput.value) mvInput.value = ca;
      if (ca && mdInput && !mdInput.value) mdInput.value = ca;
      if (ca && whInput && !whInput.value) whInput.value = ca;
    },
    bundler: readBundler,
    audit: readAudit,
    mev: readMev,
    multidex: readMultiDex,
    whale: readWhale
  };
})();
/* <<< live13-dom */
