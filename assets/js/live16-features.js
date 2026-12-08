/* =====================================================================
   AutoCat — the LIVE16 desks.

   This file used to sit inline in index.html (about 53 KB of it). On
   2026-12-08 it moved out so a phone paints the first screen without
   parsing it: index.html loads it only when its section comes near the
   viewport (see the LAZY DESKS loader at the end of the page). The code
   below is unchanged.
   ===================================================================== */
/* >>> live16-narrative-core */
window.AutoCatNarrative = (function () {
  "use strict";

  var THEMES = ["agent", "ai", "cat", "dog", "frog", "meme"];
  var SETS = {
    agent: ["agent", "agents", "agentic", "swarm", "swarms", "autonomous", "robot", "robots", "eliza", "aixbt", "virtuals", "framework", "mcp"],
    ai: ["ai", "agi", "gpt", "gpts", "chatgpt", "openai", "llm", "llms", "neural", "deepseek", "artificial", "inference", "sentient", "compute", "model", "models"],
    cat: ["cat", "cats", "kitty", "kitten", "meow", "feline", "paw", "paws", "popcat", "mog", "mogs"],
    dog: ["dog", "dogs", "doge", "shib", "shiba", "puppy", "pup", "pups", "husky", "floki", "bonk", "wif", "woof", "fido"],
    frog: ["frog", "frogs", "pepe", "toad", "ribbit", "kek", "kermit"]
  };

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
  function tokens(s) {
    return String(s || "").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  }
  function has(tk, list) {
    for (var i = 0; i < tk.length; i += 1) if (list.indexOf(tk[i]) >= 0) return true;
    return false;
  }

  /* one theme per coin: an AI agent coin is an agent coin before it is an AI
     coin, and the cat that is also a model is still an AI coin. */
  function classify(text) {
    var tk = tokens(text);
    if (has(tk, SETS.agent)) return "agent";
    if (has(tk, SETS.ai) || tk.some(function (t) { return /^gpt/.test(t) || /^ai\d/.test(t); })) return "ai";
    if (has(tk, SETS.cat) || tk.some(function (t) { return /cat$/.test(t); })) return "cat";
    if (has(tk, SETS.dog) || tk.some(function (t) { return /dog$/.test(t) || t.indexOf("dog") === 0 || t.indexOf("doge") === 0; })) return "dog";
    if (has(tk, SETS.frog) || tk.some(function (t) { return /frog$/.test(t); })) return "frog";
    return "meme";
  }

  /* x = { tokens: [{ sym, name, desc, boost, liq, vol24, chg24, mint }] }
     Boost amounts and pairs come from DexScreener's free boost feed and the
     token reads behind it. A coin with no live pair still counts in its theme
     and its boost, but its volume stays null — never a made-up zero. */
  function heat(x) {
    x = x || {};
    var src = Array.isArray(x.tokens) ? x.tokens : [];
    var rows = [];
    src.forEach(function (t) {
      if (!t) return;
      var text = [t.sym, t.name, t.desc, t.text].filter(Boolean).join(" ");
      if (!String(text).trim()) return;
      var boost = num(t.boost), liq = num(t.liq), vol = num(t.vol24), chg = num(t.chg24);
      rows.push({
        sym: String(t.sym || t.mint || "").slice(0, 18),
        mint: t.mint ? String(t.mint) : "",
        theme: classify(text),
        boost: boost,
        liq: liq,
        vol: vol,
        chg: chg,
        live: liq !== null && liq > 0
      });
    });
    if (!rows.length) return { ok: false, error: "nh.none" };

    var totalBoost = 0, totalVol = 0, noPair = 0, up = 0, down = 0;
    rows.forEach(function (r) {
      totalBoost += r.boost || 0;
      if (r.vol !== null) totalVol += r.vol;
      if (!r.live) noPair += 1;
      if (r.chg !== null && r.chg > 0) up += 1;
      else if (r.chg !== null && r.chg < 0) down += 1;
    });

    var themes = THEMES.map(function (key) {
      var mine = rows.filter(function (r) { return r.theme === key; });
      var boost = 0, vol = null, liq = 0, live = 0, tu = 0, td = 0, top = null;
      mine.forEach(function (r) {
        boost += r.boost || 0;
        if (r.vol !== null) vol = (vol === null ? 0 : vol) + r.vol;
        if (r.live) { liq += r.liq; live += 1; }
        if (r.chg !== null && r.chg > 0) tu += 1;
        else if (r.chg !== null && r.chg < 0) td += 1;
        if (!top || (r.boost || 0) > (top.boost || 0) || ((r.boost || 0) === (top.boost || 0) && (r.vol || 0) > (top.vol || 0))) top = r;
      });
      var share = totalBoost > 0 ? round(boost / totalBoost * 100, 1) : (rows.length ? round(mine.length / rows.length * 100, 1) : 0);
      var band = share >= 25 ? "hot" : share >= 10 ? "warm" : "cool";
      return {
        key: key,
        count: mine.length,
        live: live,
        boost: round(boost, 0),
        vol: vol === null ? null : round(vol, 0),
        liq: live ? round(liq, 0) : null,
        up: tu,
        down: td,
        share: share,
        band: band,
        top: top ? top.sym : null
      };
    }).filter(function (th) { return th.count > 0; });

    themes.sort(function (a, b) {
      return (b.boost || 0) - (a.boost || 0) || b.count - a.count ||
        THEMES.indexOf(a.key) - THEMES.indexOf(b.key);
    });

    var notes = [];
    if (!totalBoost) notes.push({ key: "nh.nNoBoost" });
    if (noPair) notes.push({ key: "nh.nNoPair", vars: { n: noPair } });
    if (rows.length < 5) notes.push({ key: "nh.nSmall", vars: { n: rows.length } });

    return {
      ok: true,
      themes: themes,
      rows: rows,
      count: rows.length,
      noPair: noPair,
      up: up,
      down: down,
      totalBoost: round(totalBoost, 0),
      totalVol: round(totalVol, 0),
      leader: themes.length ? themes[0].key : null,
      notes: notes
    };
  }

  return { THEMES: THEMES, classify: classify, heat: heat, num: num };
})();
/* <<< live16-narrative-core */

/* >>> live16-deployer-core */
window.AutoCatDeployer = (function () {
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

  /* x = {
       creator, target,
       creatorBalancePct,        share of supply the creator still holds
       launchTime, firstSeen,    ms; firstSeen is the wallet's oldest signature
       readsBackToStart,         true when the signature window reached launch
       mints: [{ mint, liq, mcap, chg24, holders }]   mints the wallet touched
     }
     A mint with no live pair is "gone"; that is the free feed saying no pool
     answered, not a claim that the token was rugged. The score names which. */
  function history(x) {
    x = x || {};
    var creator = x.creator ? String(x.creator) : "";
    if (!creator) return { ok: false, error: "dp.noCreator" };
    if (!Array.isArray(x.mints)) return { ok: false, error: "dp.noMints" };

    var target = x.target ? String(x.target) : "";
    var prior = [], seen = {};
    x.mints.forEach(function (m) {
      if (!m || !m.mint) return;
      var mint = String(m.mint);
      if (mint === target || seen[mint]) return;
      seen[mint] = 1;
      var liq = num(m.liq);
      var state = liq === null ? "gone" : liq < 1000 ? "thin" : liq < 10000 ? "low" : "live";
      prior.push({
        mint: mint,
        liq: liq === null ? null : round(liq, 0),
        mcap: num(m.mcap) === null ? null : round(num(m.mcap), 0),
        chg24: num(m.chg24) === null ? null : round(num(m.chg24), 1),
        holders: num(m.holders) === null ? null : Math.round(num(m.holders)),
        state: state
      });
    });

    var live = 0, low = 0, thin = 0, gone = 0;
    prior.forEach(function (p) {
      if (p.state === "live") live += 1;
      else if (p.state === "low") low += 1;
      else if (p.state === "thin") thin += 1;
      else gone += 1;
    });

    var launch = num(x.launchTime), first = num(x.firstSeen);
    var now = num(x.now) === null ? Date.now() : num(x.now);
    var ageDays = (launch !== null && first !== null && launch > first) ? (launch - first) / 86400000 : null;
    var ageNow = (first !== null && now > first) ? (now - first) / 86400000 : null;
    var ageUsed = ageDays !== null ? ageDays : ageNow;
    var readsBack = x.readsBackToStart === true;
    /* a caller that never says otherwise gave us its mint list to read */
    var mintsRead = x.mintsRead === undefined ? true : x.mintsRead === true;

    var balance = num(x.creatorBalancePct);
    var dead = gone + thin;
    var launches = prior.length;
    var deadShare = launches ? dead / launches : 0;

    var s1 = clamp(deadShare / 0.6, 0, 1) * 45;
    var s2 = clamp((launches - 1) / 5, 0, 1) * 20;
    /* a wallet whose 1,000 signatures do not reach its first transaction has
       only a floor, not an age — a busy wallet is not a fresh one */
    var s3 = (!readsBack || ageUsed === null) ? 0 : ageUsed < 14 ? 20 : ageUsed < 60 ? 10 : 0;
    var s4 = balance === null ? 0 : balance >= 10 ? 15 : balance >= 3 ? 8 : 0;
    var readHistory = mintsRead && (launches > 0 || ageUsed !== null);
    var risk = readHistory ? Math.round(clamp(s1 + s2 + s3 + s4, 0, 100)) : null;
    var band = risk === null ? "unknown" : risk >= 60 ? "danger" : risk >= 30 ? "caution" : "safe";

    var notes = [];
    if (launches === 0 && mintsRead) notes.push({ key: "dp.nEmpty" });
    else if (launches > 0) notes.push({ key: "dp.nLaunches", vars: { n: launches, g: gone, t: thin } });
    if (launch === null) {
      if (ageNow === null) notes.push({ key: "dp.nNoLaunch" });
      else notes.push({ key: "dp.nAgeNow", vars: { d: round(ageNow, 1) } });
    } else if (first === null) notes.push({ key: "dp.nNoAge" });
    else if (ageDays === null) notes.push({ key: "dp.nOld" });
    else if (ageDays < 14) notes.push({ key: "dp.nFresh", vars: { d: round(ageDays, 1) } });
    if (ageDays !== null && !readsBack) notes.push({ key: "dp.nFloor", vars: { d: round(ageDays, 1) } });
    if (launches >= 3) notes.push({ key: "dp.nSerial", vars: { n: launches } });
    if (balance !== null && balance >= 3) notes.push({ key: "dp.nBag", vars: { v: round(balance, 2) } });
    if (gone) notes.push({ key: "dp.nGone", vars: { n: gone } });
    if (!prior.length) notes.push({ key: "dp.nNoMints" });
    if (!readHistory) notes.push({ key: "dp.nUnread" });

    prior.sort(function (a, b) {
      var rank = { live: 0, low: 1, thin: 2, gone: 3 };
      return rank[a.state] - rank[b.state] || (b.liq || 0) - (a.liq || 0);
    });

    return {
      ok: true,
      creator: creator,
      launches: launches,
      live: live,
      low: low,
      thin: thin,
      gone: gone,
      ageDays: ageDays === null ? null : round(ageDays, 1),
      ageNow: ageNow === null ? null : round(ageNow, 1),
      ageUsed: ageUsed === null ? null : round(ageUsed, 1),
      readHistory: readHistory,
      mintsRead: mintsRead,
      readsBack: readsBack,
      ageFloor: first !== null && !readsBack,
      creatorBalancePct: balance === null ? null : round(balance, 2),
      risk: risk,
      band: band,
      rows: prior,
      notes: notes
    };
  }

  return { history: history, num: num };
})();
/* <<< live16-deployer-core */

/* >>> live16-lp-core */
window.AutoCatLpLock = (function () {
  "use strict";

  var BURN = "11111111111111111111111111111111";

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

  /* x = { markets: [ report.markets[] ] }
     A pool's size is its two reserve sides in USD. Locked and unlocked are
     read from RugCheck's own lpLockedPct, so the two always add to 100.
     "Burned" only counts a pool whose LP mint account is the incinerator and
     whose supply RugCheck already reads as locked — pump-style launches. An
     Orca position is not called burned just because its LP is an NFT. */
  function verify(x) {
    x = x || {};
    var src = Array.isArray(x.markets) ? x.markets : [];
    var rows = [];
    src.forEach(function (m) {
      if (!m || !m.lp) return;
      var lp = m.lp;
      var usd = (num(lp.quoteUSD) || 0) + (num(lp.baseUSD) || 0);
      if (!(usd > 0)) return;
      var pct = num(lp.lpLockedPct);
      if (pct === null) pct = num(lp.lpTotalSupply) > 0 && num(lp.lpLocked) !== null
        ? clamp(num(lp.lpLocked) / num(lp.lpTotalSupply) * 100, 0, 100) : null;
      if (pct === null) return;
      var mintLp = String(m.mintLP || "");
      var burned = mintLp === BURN && pct >= 99;
      /* Orca and Meteora DLMM hold liquidity as position NFTs with the LP
         mint burned; a lock percentage has nothing to describe there, so
         those pools are reported apart instead of counted as unlocked. */
      var nft = mintLp === BURN && pct < 99;
      rows.push({
        pool: String(m.pubkey || ""),
        type: String(m.marketType || ""),
        usd: round(usd, 0),
        pct: round(pct, 2),
        burned: burned,
        nft: nft
      });
    });
    if (!rows.length) return { ok: false, error: "lp.noLp" };

    /* a $2 dust pool with an unlocked LP is not a liquidity risk on a $1M
       token; pools under $1,000 are dropped when anything larger exists */
    var material = rows.filter(function (r) { return r.usd >= 1000; });
    var dust = rows.length - material.length;
    if (material.length) rows = material;
    rows.sort(function (a, b) { return b.usd - a.usd; });

    var nftUsd = 0, weighted = [];
    rows.forEach(function (r) {
      if (r.nft) nftUsd += r.usd;
      else weighted.push(r);
    });

    var total = 0, lockedUsd = 0, burnedUsd = 0;
    weighted.forEach(function (r) {
      total += r.usd;
      lockedUsd += r.usd * r.pct / 100;
      if (r.burned) burnedUsd += r.usd;
    });

    var lockedPct = total > 0 ? lockedUsd / total * 100 : 0;
    var burnedPct = total > 0 ? burnedUsd / total * 100 : 0;
    var band = total <= 0 ? "unknown" : lockedPct >= 90 ? "safe" : lockedPct >= 50 ? "caution" : "danger";
    var top = weighted.length ? weighted[0] : null;

    var notes = [];
    if (total > 0) notes.push({ key: "lp.nPools", vars: { n: weighted.length, l: round(lockedPct, 1) } });
    else notes.push({ key: "lp.nOnlyNft", vars: { n: rows.length } });
    if (top && top.pct < 50) notes.push({ key: "lp.nTop", vars: { t: top.type || "pool", v: top.pct } });
    if (nftUsd > 0) notes.push({ key: "lp.nNft", vars: { v: round(nftUsd / (nftUsd + total) * 100, 1) } });
    if (burnedPct > 0) notes.push({ key: "lp.nBurn", vars: { v: round(burnedPct, 2) } });
    else if (rows.length && rows.every(function (r) { return r.pct < 99; })) notes.push({ key: "lp.nNoBurn" });
    if (rows.length > 6) notes.push({ key: "lp.nMany", vars: { n: rows.length } });
    if (dust > 0) notes.push({ key: "lp.nDust", vars: { n: dust } });

    return {
      ok: true,
      rows: rows.slice(0, 8),
      pools: rows.length,
      weighted: weighted.length,
      totalUsd: round(total, 0),
      nftUsd: round(nftUsd, 0),
      lockedPct: total > 0 ? round(lockedPct, 1) : null,
      unlockedPct: total > 0 ? round(100 - lockedPct, 1) : null,
      burnedPct: total > 0 ? round(burnedPct, 2) : null,
      burnedUsd: round(burnedUsd, 0),
      topType: top ? top.type : "",
      band: band,
      notes: notes
    };
  }

  return { verify: verify, BURN: BURN, num: num };
})();
/* <<< live16-lp-core */

/* >>> live16-wall-core */
window.AutoCatWalls = (function () {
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

  /* x = { candles: [{ t, h, l, c, v }], price, liq }
     24 equal price bands across the read window. Each candle's dollar volume
     lands in the band its close fell in; the price that stopped the most
     dollars is a wall. Support is the nearest band with volume under the
     price, resistance the nearest one above it. */
  function scan(x) {
    x = x || {};
    var src = Array.isArray(x.candles) ? x.candles : [];
    var c = [];
    src.forEach(function (k) {
      if (!k) return;
      var h = num(k.h), l = num(k.l), cl = num(k.c);
      if (h === null || l === null || cl === null) return;
      c.push({ h: h, l: l, c: cl, v: num(k.v) === null ? 0 : num(k.v) });
    });
    if (c.length < 12) return { ok: false, error: "wl.need", count: c.length };

    var hi = -Infinity, lo = Infinity;
    c.forEach(function (k) { if (k.h > hi) hi = k.h; if (k.l < lo) lo = k.l; });
    if (!(hi > lo)) return { ok: false, error: "wl.flat" };

    var N = 24, w = (hi - lo) / N;
    var bands = [];
    for (var i = 0; i < N; i += 1) bands.push({ i: i, lo: lo + i * w, hi: lo + (i + 1) * w, vol: 0, touches: 0 });

    var total = 0;
    c.forEach(function (k) {
      var idx = clamp(Math.floor((k.c - lo) / w), 0, N - 1);
      bands[idx].vol += k.v;
      bands[idx].touches += 1;
      total += k.v;
    });

    var price = num(x.price);
    if (price === null) price = c[c.length - 1].c;
    var pi = clamp(Math.floor((price - lo) / w), 0, N - 1);
    var lastVol = c[c.length - 1].v;

    function shape(b) {
      var share = total > 0 ? b.vol / total : 0;
      return {
        i: b.i,
        lo: round(b.lo, 8),
        hi: round(b.hi, 8),
        usd: round(b.vol, 0),
        touches: b.touches,
        share: round(share * 100, 1),
        strength: Math.round(clamp(share / 0.12, 0, 1) * 65 + clamp(b.touches / 5, 0, 1) * 35)
      };
    }

    var sup = null, res = null;
    for (var j = pi - 1; j >= 0; j -= 1) if (bands[j].vol > 0) { sup = shape(bands[j]); break; }
    for (var k2 = pi + 1; k2 < N; k2 += 1) if (bands[k2].vol > 0) { res = shape(bands[k2]); break; }

    var rangePos = round((price - lo) / (hi - lo) * 100, 1);
    var hours = (res && lastVol > 0) ? round(res.usd / lastVol, 2) : null;

    var rows = bands.filter(function (b) { return b.vol > 0; }).map(shape);
    rows.sort(function (a, b) { return (b.usd || 0) - (a.usd || 0); });
    rows = rows.slice(0, 6).map(function (r) {
      r.side = r.hi <= price ? "support" : r.lo >= price ? "resistance" : "current";
      return r;
    });

    var notes = [];
    if (c.length < 24) notes.push({ key: "wl.nThin", vars: { n: c.length } });
    if (!res) notes.push({ key: "wl.nNoRes" });
    if (!sup) notes.push({ key: "wl.nNoSup" });
    if (rangePos >= 85) notes.push({ key: "wl.nTop", vars: { v: rangePos } });
    else if (rangePos <= 15) notes.push({ key: "wl.nBottom", vars: { v: rangePos } });
    if (num(x.liq) === null) notes.push({ key: "wl.nNoLiq" });

    return {
      ok: true,
      price: round(price, 10),
      hi: round(hi, 10),
      lo: round(lo, 10),
      rangePos: rangePos,
      candles: c.length,
      totalVol: round(total, 0),
      support: sup,
      resistance: res,
      difficulty: res ? res.strength : null,
      hours: hours,
      rows: rows,
      notes: notes
    };
  }

  return { scan: scan, num: num };
})();
/* <<< live16-wall-core */

/* >>> live16-roi-core */
window.AutoCatRoi = (function () {
  "use strict";

  var DEF_TARGETS = [100000, 500000, 1000000, 10000000];
  var DEF_STAGES = [{ x: 2, share: 30 }, { x: 5, share: 40 }, { x: 10, share: 30 }];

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

  /* x = { mcap, invest, price, supply, targets: [usd mcap], stages: [{x, share}] }
     Multiples are market cap over market cap, so a target needs no price at
     all. Token amounts and per-stage prices do, and when the price feed stayed
     silent the planner says so instead of assuming one. */
  function plan(x) {
    x = x || {};
    var mcap = num(x.mcap);
    if (mcap === null || mcap <= 0) return { ok: false, error: "rp.noMcap" };
    var invest = num(x.invest);
    if (invest === null || invest <= 0) return { ok: false, error: "rp.noInvest" };
    var price = num(x.price);
    if (price !== null && price <= 0) price = null;

    var rawT = Array.isArray(x.targets) && x.targets.length ? x.targets : DEF_TARGETS;
    var targets = [], seen = {};
    rawT.forEach(function (t) {
      var v = num(t);
      if (v === null || v <= 0 || seen[v]) return;
      seen[v] = 1;
      targets.push(v);
    });
    targets.sort(function (a, b) { return a - b; });
    if (!targets.length) return { ok: false, error: "rp.noTarget" };

    var rows = targets.map(function (t) {
      var mult = t / mcap;
      return {
        mcap: t,
        x: round(mult, 2),
        value: round(invest * mult, 2),
        profit: round(invest * (mult - 1), 2)
      };
    });

    var rawS = Array.isArray(x.stages) && x.stages.length ? x.stages : DEF_STAGES;
    var stages = [];
    rawS.forEach(function (s, i) {
      if (!s) return;
      var mult = num(s.x), share = num(s.share);
      if (mult === null || mult <= 0 || share === null || share <= 0) return;
      stages.push({ n: i + 1, x: mult, share: share });
    });
    if (!stages.length) return { ok: false, error: "rp.noStage" };

    var tokens = price !== null ? invest / price : null;
    var cum = 0, cumShare = 0;
    stages = stages.map(function (s) {
      var usd = invest * s.x * s.share / 100;
      cum += usd;
      cumShare += s.share;
      return {
        n: s.n,
        x: s.x,
        share: s.share,
        price: price !== null ? round(price * s.x, 12) : null,
        tokens: tokens !== null ? Math.round(tokens * s.share / 100) : null,
        usd: round(usd, 2),
        cum: round(cum, 2),
        ofPrincipal: round(usd / invest * 100, 1)
      };
    });

    var total = invest * stages.reduce(function (a, s) { return a + s.x * s.share / 100; }, 0);
    var beX = stages[0].share > 0 ? 100 / stages[0].share : null;
    var below = rows.filter(function (r) { return r.mcap < mcap; }).length;

    var notes = [];
    if (price === null) notes.push({ key: "rp.nNoPrice" });
    if (below) notes.push({ key: "rp.nBelow", vars: { n: below } });
    if (Math.abs(cumShare - 100) > 0.01) notes.push({ key: "rp.nSum", vars: { v: round(cumShare, 1) } });
    notes.push({ key: "rp.nBe", vars: { x: round(beX, 2), p: stages[0].share } });
    notes.push({ key: "rp.nGuess" });

    return {
      ok: true,
      mcap: mcap,
      invest: invest,
      price: price,
      tokens: tokens !== null ? Math.round(tokens) : null,
      rows: rows,
      stages: stages,
      total: round(total, 2),
      profit: round(total - invest, 2),
      beX: round(beX, 2),
      notes: notes
    };
  }

  return { plan: plan, DEF_TARGETS: DEF_TARGETS, DEF_STAGES: DEF_STAGES, num: num };
})();
/* <<< live16-roi-core */

/* >>> live16-dom */
(function () {
  "use strict";

  var NH = window.AutoCatNarrative, DP = window.AutoCatDeployer, LP = window.AutoCatLpLock,
    WL = window.AutoCatWalls, RP = window.AutoCatRoi;
  if (!NH || !DP || !LP || !WL || !RP) return;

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

  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var RUG = "https://api.rugcheck.xyz/v1/tokens/";
  var GT = "https://api.geckoterminal.com/api/v2";
  var BOOST_LATEST = "https://api.dexscreener.com/token-boosts/latest/v1";
  var BOOST_TOP = "https://api.dexscreener.com/token-boosts/top/v1";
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
  var TOKEN_PROGRAM = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";
  var STABLE = {
    "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v": 1,
    "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB": 1,
    "So11111111111111111111111111111111111111112": 1
  };
  var last = {};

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

  function pairByMint(dex) {
    var map = {};
    if (!dex || !Array.isArray(dex.pairs)) return map;
    dex.pairs.forEach(function (p) {
      if (!p || p.chainId !== "solana" || !p.baseToken || !p.baseToken.address) return;
      var a = p.baseToken.address;
      var liq = p.liquidity ? num(p.liquidity.usd) : null;
      var cur = map[a] && map[a].liquidity ? num(map[a].liquidity.usd) : -1;
      if (!map[a] || (liq || 0) > (cur || 0)) map[a] = p;
    });
    return map;
  }

  /* The shared chain helper treats "this node answered with an error" as
     final, but publicnode blocks getTokenAccountsByOwner outright. This desk
     walks its own endpoint list, because a node that refuses one indexed read
     may still be the wrong node for it. */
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
     🌊 NARRATIVE & META HEATMAP
     ===================================================================== */
  var nhLoad = $("nhLoad"), nhMsg = $("nhMsg"), nhOut = $("nhOut"), nhPanel = $("narrativePanel");
  var nhOnce = false;

  async function readNarrative() {
    if (!nhOut) return;
    setMsg(nhMsg, "x.loading", false);
    var jobs = await Promise.allSettled([getJson(BOOST_LATEST, 12000), getJson(BOOST_TOP, 12000)]);
    var feed = [];
    jobs.forEach(function (j) {
      if (j.status === "fulfilled" && Array.isArray(j.value)) feed = feed.concat(j.value);
    });
    var picks = [], seen = {};
    feed.forEach(function (b) {
      if (!b || b.chainId !== "solana") return;
      var a = b.tokenAddress;
      if (!a || seen[a] || !B58.test(String(a))) return;
      seen[a] = 1;
      picks.push({ mint: a, boost: num(b.totalAmount) !== null ? num(b.totalAmount) : (num(b.amount) || 0), desc: b.description || "" });
    });
    if (!picks.length) { setMsg(nhMsg, "nh.none", true); return; }
    picks.sort(function (a, b) { return b.boost - a.boost; });
    picks = picks.slice(0, 30);

    var dex = null;
    try { dex = await getJson(DEX + picks.map(function (p) { return p.mint; }).join(","), 16000); } catch (e) { dex = null; }
    var pairs = pairByMint(dex);
    var tokens = picks.map(function (p) {
      var pair = pairs[p.mint] || null;
      return {
        mint: p.mint,
        sym: pair && pair.baseToken ? pair.baseToken.symbol : "",
        name: pair && pair.baseToken ? pair.baseToken.name : "",
        desc: p.desc,
        boost: p.boost,
        liq: pair && pair.liquidity ? num(pair.liquidity.usd) : null,
        vol24: pair && pair.volume ? num(pair.volume.h24) : null,
        chg24: pair && pair.priceChange ? num(pair.priceChange.h24) : null
      };
    });
    var model = NH.heat({ tokens: tokens });
    if (!model.ok) { setMsg(nhMsg, model.error, true); return; }
    last.nh = model;
    renderNarrative(model);
    setMsg(nhMsg, "nh.done", false, { n: model.count, t: model.themes.length });
  }

  function renderNarrative(m) {
    if (!nhOut) return;
    var themes = m.themes.map(function (th) {
      var width = Math.max(2, Math.min(100, th.share));
      return '<div class="l16-theme is-' + esc(th.band) + '">' +
        '<div class="l16-th-top"><b>' + esc(t("nh.theme." + th.key)) + "</b><span>" + th.share + "%</span></div>" +
        '<div class="l12-bar"><i style="width:' + width + '%"></i></div>' +
        '<div class="l16-th-meta">' + esc(t("nh.coins", { n: th.count })) +
          (th.boost ? " · " + esc(t("nh.boost")) + " " + nFmt(th.boost) : "") +
          (th.vol !== null ? " · " + esc(t("nh.vol")) + " " + usd(th.vol) : "") +
          (th.top ? " · " + esc(t("nh.top", { s: th.top })) : "") +
        "</div></div>";
    }).join("");
    nhOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("nh.themes"), String(m.themes.length)) +
        kv(t("nh.boost"), nFmt(m.totalBoost)) +
        kv(t("nh.vol"), usd(m.totalVol)) +
        kv(t("nh.pairs"), (m.count - m.noPair) + "/" + m.count) +
      "</div>" +
      '<div class="l16-themes">' + themes + "</div>" +
      '<p class="l12-note">' + esc(t("nh.updated", { t: clock() })) + "</p>" +
      noteList(m.notes);
  }

  if (nhLoad) nhLoad.addEventListener("click", readNarrative);
  if (nhPanel && "IntersectionObserver" in window) {
    var nhIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !nhOnce) { nhOnce = true; nhIO.disconnect(); readNarrative(); }
      });
    }, { rootMargin: "240px" });
    nhIO.observe(nhPanel);
  }

  /* =====================================================================
     🔍 DEPLOYER HISTORY & SERIAL RUG CHECK
     ===================================================================== */
  var dpForm = $("dpForm"), dpInput = $("dpInput"), dpChips = $("dpChips"), dpMsg = $("dpMsg"), dpOut = $("dpOut");

  /* When the indexed token-account read is blocked, the wallet's recent
     transactions still show mints it created: an initializeMint instruction,
     or a pump.fun create. Only traces actually present in the read window
     are returned — never a guess at a launch count. */
  var PUMP = "6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P";

  async function launchTraces(sigs, target) {
    var picks = sigs.slice(0, 8), out = [], seen = {};
    for (var i = 0; i < picks.length; i += 4) {
      var batch = picks.slice(i, i + 4);
      var got = await Promise.all(batch.map(function (s) {
        return rpc("getTransaction",
          [s.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 2, commitment: "confirmed" }], 9000)
          .catch(function () { return null; });
      }));
      got.forEach(function (tx) {
        if (!tx || !tx.transaction || !tx.transaction.message) return;
        var lists = [tx.transaction.message.instructions || []];
        ((tx.meta && tx.meta.innerInstructions) || []).forEach(function (ii) { lists.push(ii.instructions || []); });
        lists.forEach(function (list) {
          (list || []).forEach(function (ins) {
            var info = ins && ins.parsed && ins.parsed.info;
            var type = ins && ins.parsed && ins.parsed.type;
            if (!info || !info.mint) return;
            var mint = String(info.mint);
            if (mint === target || seen[mint]) return;
            if (/initializeMint/i.test(type || "") || (ins.programId === PUMP && /create/i.test(type || ""))) {
              seen[mint] = 1;
              out.push(mint);
            }
          });
        });
      });
    }
    return out.slice(0, 10);
  }

  async function readDeployer(ca) {
    if (!isCa(ca)) { setMsg(dpMsg, "x.badCa", true); return; }
    setMsg(dpMsg, "x.loading", false);
    if (dpOut) dpOut.innerHTML = "";
    var jobs = await Promise.allSettled([
      getJsonRetry(RUG + encodeURIComponent(ca) + "/report", 16000),
      getJsonRetry(DEX + encodeURIComponent(ca), 14000)
    ]);
    var rug = jobs[0].status === "fulfilled" ? jobs[0].value : null;
    var dex = jobs[1].status === "fulfilled" ? jobs[1].value : null;
    if (!rug) { setMsg(dpMsg, "dp.noRug", true); return; }
    var pair = bestPair(dex);
    var creator = rug.creator || (rug.token && rug.token.creator) || "";
    if (!creator) { setMsg(dpMsg, "dp.noCreator", true); return; }

    var sigs = null, accounts = null;
    try {
      var rows = await rpc("getSignaturesForAddress", [creator, { limit: 1000 }], 9000);
      if (Array.isArray(rows)) sigs = rows;
    } catch (e) { sigs = null; }
    try {
      var acc = await rpc("getTokenAccountsByOwner",
        [creator, { programId: TOKEN_PROGRAM }, { encoding: "jsonParsed" }], 9000);
      if (acc && Array.isArray(acc.value)) accounts = acc.value;
    } catch (e) { accounts = null; }

    var firstSeen = null;
    (sigs || []).forEach(function (s) {
      if (!s || !s.blockTime) return;
      var ms = Number(s.blockTime) * 1000;
      if (firstSeen === null || ms < firstSeen) firstSeen = ms;
    });

    var candidates = [], seen = {};
    (accounts || []).forEach(function (a) {
      var info = a && a.account && a.account.data && a.account.data.parsed && a.account.data.parsed.info;
      if (!info || !info.mint) return;
      var amount = info.tokenAmount ? num(info.tokenAmount.uiAmount) : null;
      if (amount === null || amount <= 0) return;
      var mint = String(info.mint);
      if (mint === ca || STABLE[mint] || seen[mint]) return;
      seen[mint] = 1;
      candidates.push(mint);
    });
    var traces = 0, traceRead = false;
    if (!accounts && sigs && sigs.length) {
      var found = await launchTraces(sigs, ca);
      traces = found.length;
      traceRead = true;
      found.forEach(function (mint) {
        if (mint === ca || STABLE[mint] || seen[mint] || candidates.length >= 12) return;
        seen[mint] = 1;
        candidates.push(mint);
      });
    }
    candidates = candidates.slice(0, 12);

    var mintDex = null;
    if (candidates.length) {
      try { mintDex = await getJson(DEX + candidates.join(","), 16000); } catch (e) { mintDex = null; }
    }
    var pmap = pairByMint(mintDex);
    var mints = candidates.map(function (mint) {
      var p = pmap[mint] || null;
      return {
        mint: mint,
        liq: p && p.liquidity ? num(p.liquidity.usd) : null,
        mcap: p ? num(p.marketCap) : null,
        chg24: p && p.priceChange ? num(p.priceChange.h24) : null,
        holders: null
      };
    });

    var supply = num(rug.token && rug.token.supply);
    var bag = num(rug.creatorBalance);
    var bagPct = (supply && bag !== null) ? bag / supply * 100 : null;

    var model = DP.history({
      creator: creator,
      target: ca,
      creatorBalancePct: bagPct,
      launchTime: pair ? num(pair.pairCreatedAt) : null,
      firstSeen: firstSeen,
      now: Date.now(),
      readsBackToStart: !!sigs && sigs.length < 1000,
      mintsRead: !!accounts,
      mints: mints
    });
    if (!model.ok) { setMsg(dpMsg, model.error, true); return; }
    if (!sigs && !accounts) model.notes.unshift({ key: "dp.noRpc" });
    else if (!accounts) model.notes.unshift(traces ? { key: "dp.nAccounts", vars: { n: traces } } : { key: "dp.nAccountsNone" });
    model.notes.push({ key: "dp.nTarget" });
    last.dp = { model: model, sym: (pair && pair.baseToken ? pair.baseToken.symbol : shortAddr(ca)) };
    renderDeployer(model);
    setMsg(dpMsg, "dp.done", false, { s: last.dp.sym });
  }

  var ST_KEY = { live: "dp.state.live", low: "dp.state.low", thin: "dp.state.thin", gone: "dp.state.gone" };

  function renderDeployer(m) {
    if (!dpOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr>" +
        "<td>" + acct(r.mint) + "</td>" +
        '<td class="' + (r.state === "live" ? "up" : r.state === "gone" ? "down" : "") + '">' + esc(t(ST_KEY[r.state])) + "</td>" +
        "<td>" + esc(r.liq === null ? "—" : usd(r.liq)) + "</td>" +
        "<td>" + esc(r.chg24 === null ? "—" : pctFmt(r.chg24)) + "</td>" +
        "</tr>";
    }).join("");
    var ageShown = m.ageDays !== null ? m.ageDays : m.ageNow;
    var age = ageShown === null ? t("dp.ageUnknown")
      : (m.ageFloor ? "≥ " : "") + t("dp.ageDays", { d: ageShown });
    var bag = m.creatorBalancePct === null ? "—" : m.creatorBalancePct + "%";
    dpOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("dp.creator"), shortAddr(m.creator)) +
        kv(t("dp.age"), age) +
        kv(t("dp.balance"), bag) +
        kv(t("dp.launches"), (m.launches || m.mintsRead) ? String(m.launches) : "—") +
        kv(t("dp.live"), (m.launches || m.mintsRead) ? String(m.live) : "—") +
        kv(t("dp.gone"), (m.launches || m.mintsRead) ? String(m.gone + m.thin) : "—") +
        kv(t("dp.risk"), m.risk === null ? "—" : m.risk + "/100") +
      "</div>" +
      '<div class="l12-bar"><i style="width:' + (m.risk || 0) + '%"></i></div>' +
      '<p class="l15-verdict"><span class="l16-badge ' + bandClass(m.band) + '">' + esc(m.band === "unknown" ? t("x.unknown") : t("rr." + m.band)) + "</span> " +
        esc(t("dp.creator")) + ": " + acct(m.creator) + "</p>" +
      (m.rows.length ?
        '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
          "<th>" + esc(t("dp.mint")) + "</th><th>" + esc(t("dp.state")) + "</th>" +
          "<th>" + esc(t("dp.pool")) + "</th><th>" + esc(t("rb.chg24")) + "</th>" +
        "</tr></thead><tbody>" + rows + "</tbody></table></div>" : "") +
      noteList(m.notes);
  }

  if (dpForm) {
    dpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readDeployer(String(dpInput.value || "").trim());
    });
    chipRow(dpChips, function (ca) { dpInput.value = ca; readDeployer(ca); });
  }

  /* =====================================================================
     🔒 LP LOCK & BURN VERIFIER
     ===================================================================== */
  var lpForm = $("lpForm"), lpInput = $("lpInput"), lpChips = $("lpChips"), lpMsg = $("lpMsg"), lpOut = $("lpOut");

  async function readLp(ca) {
    if (!isCa(ca)) { setMsg(lpMsg, "x.badCa", true); return; }
    setMsg(lpMsg, "x.loading", false);
    if (lpOut) lpOut.innerHTML = "";
    var rug = null;
    try { rug = await getJsonRetry(RUG + encodeURIComponent(ca) + "/report", 16000); } catch (e) { rug = null; }
    if (!rug) { setMsg(lpMsg, "lp.noLp", true); return; }
    var model = LP.verify({ markets: rug.markets || [] });
    if (!model.ok) { setMsg(lpMsg, model.error, true); return; }
    last.lp = { model: model, sym: (rug.tokenMeta && rug.tokenMeta.symbol) || shortAddr(ca) };
    renderLp(model);
    setMsg(lpMsg, "lp.done", false, { n: model.pools });
  }

  function renderLp(m) {
    if (!lpOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr>" +
        "<td>" + esc(r.type || "pool") + "</td>" +
        "<td>" + esc(usd(r.usd)) + "</td>" +
        '<td class="' + (r.nft ? "" : r.pct >= 90 ? "up" : r.pct < 50 ? "down" : "") + '">' +
          esc(r.nft ? t("lp.na") : r.pct + "%") + "</td>" +
        "<td>" + (r.burned ? esc(t("lp.burned")) : "—") + "</td>" +
        "</tr>";
    }).join("");
    lpOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("lp.locked"), m.lockedPct === null ? "—" : m.lockedPct + "%") +
        kv(t("lp.unlocked"), m.unlockedPct === null ? "—" : m.unlockedPct + "%") +
        kv(t("lp.burned"), m.burnedPct === null ? "—" : m.burnedPct + "%") +
        kv(t("lp.usd"), usd(m.totalUsd)) +
      "</div>" +
      '<div class="l12-bar"><i style="width:' + Math.max(0, Math.min(100, m.lockedPct || 0)) + '%"></i></div>' +
      '<p class="l15-verdict"><span class="l16-badge ' + bandClass(m.band) + '">' +
        esc(m.band === "unknown" ? t("x.unknown") : t("rr." + m.band)) + "</span> " +
        esc(t("lp.locked")) + " " + (m.lockedPct === null ? "—" : m.lockedPct + "%") + "</p>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("lp.type")) + "</th><th>" + esc(t("lp.usd")) + "</th>" +
        "<th>" + esc(t("lp.locked")) + "</th><th>" + esc(t("lp.burned")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      noteList(m.notes);
  }

  if (lpForm) {
    lpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readLp(String(lpInput.value || "").trim());
    });
    chipRow(lpChips, function (ca) { lpInput.value = ca; readLp(ca); });
  }

  /* =====================================================================
     📊 SUPPORT & LIQUIDITY WALL SCANNER
     ===================================================================== */
  var wlForm = $("wlForm"), wlInput = $("wlInput"), wlChips = $("wlChips"), wlMsg = $("wlMsg"), wlOut = $("wlOut");

  async function candlesOf(pool) {
    var url = GT + "/networks/solana/pools/" + encodeURIComponent(pool) + "/ohlcv/hour?limit=72";
    var d = null, limited = false, failed = false;
    try {
      d = await getJson(url, 14000);
    } catch (e) {
      failed = true;
      if (e && /429/.test(String(e.message || ""))) limited = true;
      d = null;
    }
    var list = d && d.data && d.data.attributes ? d.data.attributes.ohlcv_list : null;
    return {
      limited: limited,
      failed: failed,
      list: (Array.isArray(list) ? list : []).map(function (k) {
        return { t: k[0] * 1000, h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[5]) };
      })
    };
  }

  async function readWalls(ca) {
    if (!isCa(ca)) { setMsg(wlMsg, "x.badCa", true); return; }
    setMsg(wlMsg, "x.loading", false);
    if (wlOut) wlOut.innerHTML = "";
    var dex = null;
    try { dex = await getJsonRetry(DEX + encodeURIComponent(ca), 14000); } catch (e) { dex = null; }
    var pair = bestPair(dex);
    if (!pair) { setMsg(wlMsg, "wl.noPair", true); return; }
    var pool = pair.pairAddress || "";
    var got = pool ? await candlesOf(pool) : { limited: false, list: [] };
    if (!got.list.length && !got.limited) {
      var pools = null;
      try { pools = await getJson(GT + "/networks/solana/tokens/" + encodeURIComponent(ca) + "/pools?page=1", 12000); } catch (e) { pools = null; }
      var alt = pools && Array.isArray(pools.data) && pools.data[0] && pools.data[0].attributes ? pools.data[0].attributes.address : "";
      if (alt && alt !== pool) got = await candlesOf(alt);
    }
    if (!got.list.length) {
      setMsg(wlMsg, (got.limited || got.failed) ? "wl.limit" : "wl.noCandles", true);
      return;
    }
    var model = WL.scan({
      candles: got.list,
      price: num(pair.priceUsd),
      liq: pair.liquidity ? num(pair.liquidity.usd) : null
    });
    if (!model.ok) { setMsg(wlMsg, model.error, true); return; }
    last.wl = { model: model, sym: pair.baseToken ? pair.baseToken.symbol : shortAddr(ca) };
    renderWalls(model);
    setMsg(wlMsg, "wl.done", false, { s: last.wl.sym });
  }

  function renderWalls(m) {
    if (!wlOut) return;
    var rows = m.rows.map(function (r) {
      return "<tr>" +
        "<td>" + esc(priceFmt(r.lo)) + " – " + esc(priceFmt(r.hi)) + "</td>" +
        "<td>" + esc(t("wl." + r.side)) + "</td>" +
        "<td>" + esc(usd(r.usd)) + "</td>" +
        "<td>" + r.strength + "</td>" +
        "</tr>";
    }).join("");
    var sup = m.support, res = m.resistance;
    wlOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("wl.price"), priceFmt(m.price)) +
        kv(t("wl.support"), sup ? priceFmt(sup.lo) + " – " + priceFmt(sup.hi) : "—") +
        kv(t("wl.resistance"), res ? priceFmt(res.lo) + " – " + priceFmt(res.hi) : "—") +
        kv(t("wl.strength"), (m.difficulty === null ? "—" : m.difficulty + "/100")) +
        kv(t("wl.hours"), (m.hours === null ? "—" : m.hours + "h")) +
        kv(t("wl.range"), m.rangePos + "%") +
      "</div>" +
      '<div class="l16-range"><span class="l16-mark" style="left:' + Math.max(0, Math.min(100, m.rangePos)) + '%"><span>' + esc(priceFmt(m.price)) + "</span></span></div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("wl.band")) + "</th><th>" + esc(t("wl.side")) + "</th>" +
        "<th>" + esc(t("wl.vol")) + "</th><th>" + esc(t("wl.strength")) + "</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      noteList(m.notes);
  }

  if (wlForm) {
    wlForm.addEventListener("submit", function (e) {
      e.preventDefault();
      readWalls(String(wlInput.value || "").trim());
    });
    chipRow(wlChips, function (ca) { wlInput.value = ca; readWalls(ca); });
  }

  /* =====================================================================
     🧮 TARGET MCAP & EXIT ROI PLANNER
     ===================================================================== */
  var rpForm = $("rpForm"), rpCaForm = $("rpCaForm"), rpCaInput = $("rpCaInput"),
    rpMcap = $("rpMcap"), rpInvest = $("rpInvest"), rpPrice = $("rpPrice"),
    rpTargets = $("rpTargets"), rpMults = $("rpMults"), rpShares = $("rpShares"),
    rpMsg = $("rpMsg"), rpOut = $("rpOut");

  function listOf(v) {
    return String(v || "").split(/[^0-9.]+/).map(function (x) { return Number(x); })
      .filter(function (n) { return isFinite(n) && n > 0; });
  }

  function runRoi() {
    if (!rpOut) return false;
    var mults = listOf(rpMults.value), shares = listOf(rpShares.value);
    var stages = mults.map(function (x, i) { return { x: x, share: shares[i] }; })
      .filter(function (s) { return s.share !== undefined; });
    var model = RP.plan({
      mcap: num(rpMcap.value),
      invest: num(rpInvest.value),
      price: num(rpPrice.value),
      targets: listOf(rpTargets.value),
      stages: stages
    });
    if (!model.ok) { setMsg(rpMsg, model.error, true); if (rpOut) rpOut.innerHTML = ""; return false; }
    last.rp = { model: model };
    renderRoi(model);
    setMsg(rpMsg, "rp.done", false, { m: usd(model.mcap) });
    return true;
  }

  function renderRoi(m) {
    if (!rpOut) return;
    var trows = m.rows.map(function (r) {
      return "<tr>" +
        "<td>" + esc(usd(r.mcap)) + "</td>" +
        '<td class="' + (r.x >= 1 ? "up" : "down") + '">' + esc(r.x + "×") + "</td>" +
        "<td>" + esc(usd(r.value)) + "</td>" +
        '<td class="' + (r.profit >= 0 ? "up" : "down") + '">' + esc(usd(r.profit)) + "</td>" +
        "</tr>";
    }).join("");
    var srows = m.stages.map(function (s) {
      return "<tr>" +
        "<td>" + esc(t("rp.stage", { n: s.n }) + " · " + s.x + "× · " + s.share + "%") + "</td>" +
        "<td>" + esc(s.price === null ? "—" : priceFmt(s.price)) + "</td>" +
        "<td>" + esc(s.tokens === null ? "—" : nFmt(s.tokens)) + "</td>" +
        "<td>" + esc(usd(s.usd)) + "</td>" +
        "<td>" + esc(usd(s.cum)) + "</td>" +
        "</tr>";
    }).join("");
    rpOut.innerHTML =
      '<div class="l12-kv">' +
        kv(t("rp.total"), usd(m.total)) +
        kv(t("rp.profit"), usd(m.profit)) +
        kv(t("rp.be"), m.beX + "×") +
        kv(t("rp.tokens"), m.tokens === null ? "—" : nFmt(m.tokens)) +
      "</div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("rp.target")) + "</th><th>" + esc(t("rp.multiple")) + "</th>" +
        "<th>" + esc(t("rp.value")) + "</th><th>" + esc(t("rp.profit")) + "</th>" +
      "</tr></thead><tbody>" + trows + "</tbody></table></div>" +
      '<div class="l13-tablewrap"><table class="l12-table"><thead><tr>' +
        "<th>" + esc(t("rp.stage", { n: 1 })) + "</th><th>" + esc(t("wl.price")) + "</th>" +
        "<th>" + esc(t("rp.tokens")) + "</th><th>" + esc(t("rp.usd")) + "</th><th>" + esc(t("rp.cum")) + "</th>" +
      "</tr></thead><tbody>" + srows + "</tbody></table></div>" +
      noteList(m.notes);
  }

  if (rpForm) {
    rpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      runRoi();
    });
  }
  if (rpCaForm) {
    rpCaForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      var ca = String(rpCaInput.value || "").trim();
      if (!isCa(ca)) { setMsg(rpMsg, "x.badCa", true); return; }
      setMsg(rpMsg, "x.loading", false);
      var dex = null;
      try { dex = await getJson(DEX + encodeURIComponent(ca), 14000); } catch (err) { dex = null; }
      var pair = bestPair(dex);
      if (!pair) { setMsg(rpMsg, "rp.readFail", true); return; }
      var cap = num(pair.marketCap) !== null ? num(pair.marketCap) : num(pair.fdv);
      if (cap !== null) rpMcap.value = String(cap);
      if (num(pair.priceUsd) !== null) rpPrice.value = String(num(pair.priceUsd));
      if (runRoi()) {
        setMsg(rpMsg, "rp.readDone", false, { m: usd(cap), p: priceFmt(num(pair.priceUsd)) });
      }
    });
  }

  /* ---------- a language change repaints what is already on screen ---------- */
  if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
    window.AutoCatI18n.onChange(function () {
      try { if (last.nh) renderNarrative(last.nh); } catch (e) { /* */ }
      try { if (last.dp) renderDeployer(last.dp.model); } catch (e) { /* */ }
      try { if (last.lp) renderLp(last.lp.model); } catch (e) { /* */ }
      try { if (last.wl) renderWalls(last.wl.model); } catch (e) { /* */ }
      try { if (last.rp) renderRoi(last.rp.model); } catch (e) { /* */ }
    });
  }

  /* the scanner hands every new desk the CA it last scanned */
  window.AutoCatLive16 = {
    onScan: function (ca) {
      if (!ca) return;
      [[dpInput], [lpInput], [wlInput], [rpCaInput]].forEach(function (pair) {
        var el = pair[0];
        if (el && !el.value) el.value = ca;
      });
    },
    narrative: readNarrative,
    deployer: readDeployer,
    lp: readLp,
    walls: readWalls,
    roi: runRoi
  };
})();
/* <<< live16-dom */
