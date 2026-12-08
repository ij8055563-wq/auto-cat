/* =====================================================================
   AutoCat — the LIVE10 desks.

   This file used to sit inline in index.html. On 2026-12-08 it moved out
   so a phone paints the first screen without parsing it: the page loads
   it when its section comes near the viewport (see the LAZY DESKS loader
   at the end of index.html). The code below is unchanged.
   ===================================================================== */
/* =====================================================================
   🐋 Live 10 — the whale/smart-money panel and the cluster bubble map
   ---------------------------------------------------------------------
   Holders, labels, insider flags and the pool address come from
   RugCheck's free public report; buys/sells, volume, liquidity and
   market cap from DexScreener's free token endpoint. The scanner
   hands this panel the data it already fetched, so a hot-board tap,
   a pasted CA or a ?ca= link all update it in the same beat.
   ===================================================================== */

/* >>> whale-core */
window.AutoCatWhaleCore = (function () {
  "use strict";

  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  var POOL_TYPES = { AMM: 1, POOL: 1, LP: 1, MARKET: 1, VAULT: 1 };
  var ROLES = ["lp", "burn", "locker", "creator", "insider", "whale"];
  var WINDOWS = [
    { k: "m5", label: "5m" },
    { k: "h1", label: "1h" },
    { k: "h24", label: "24h" }
  ];

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function clamp(n, lo, hi) { return n < lo ? lo : n > hi ? hi : n; }
  function short(s, head, tail) {
    var a = String(s || "");
    var h = head || 4, t = tail || 4;
    return a.length > h + t + 1 ? a.slice(0, h) + "…" + a.slice(-t) : a;
  }
  function round(n, d) {
    var p = Math.pow(10, d === undefined ? 2 : d);
    return Math.round(n * p) / p;
  }

  /* ---------------- labels that come with the report ---------------- */

  function knownMap(report) {
    var map = {};
    var known = report && report.knownAccounts;
    if (known && typeof known === "object") {
      Object.keys(known).forEach(function (addr) {
        var meta = known[addr];
        if (!meta || typeof meta !== "object") return;
        map[addr] = { name: String(meta.name || ""), type: String(meta.type || "").toUpperCase() };
      });
    }
    return map;
  }

  /* Every account a pool can be paid to: the market's own address plus the
     liquidity vaults and LP mint owner listed in the report's markets. */
  function poolOwners(report, known) {
    var set = {};
    var markets = report && Array.isArray(report.markets) ? report.markets : [];
    markets.forEach(function (m) {
      if (!m) return;
      ["pubkey", "liquidityA", "liquidityB", "lp"].forEach(function (f) {
        if (m[f] && B58.test(String(m[f]))) set[String(m[f])] = 1;
      });
      if (m.owner && B58.test(String(m.owner))) set[String(m.owner)] = 1;
    });
    Object.keys(known || {}).forEach(function (addr) {
      if (POOL_TYPES[known[addr].type]) set[addr] = 1;
    });
    return set;
  }

  function roleOf(h, ctx) {
    var owner = h.owner || h.account;
    var meta = ctx.known[owner] || null;
    if (ctx.pools[owner]) return "lp";
    if (meta && meta.type === "BURN") return "burn";
    if (/^BURN/i.test(String(owner))) return "burn";
    if (meta && meta.type === "LOCKER") return "locker";
    if (ctx.creator && owner === ctx.creator) return "creator";
    if (meta && meta.type === "CREATOR") return "creator";
    if (h.insider) return "insider";
    return "whale";
  }

  /* RugCheck's topHolders → a list every panel reads. Nothing is added that
     the report did not state: pct, amount and the insider flag are as sent. */
  function holders(report, ca) {
    var known = knownMap(report);
    var ctx = {
      known: known,
      pools: poolOwners(report, known),
      creator: report && report.creator ? String(report.creator) : ""
    };
    var raw = report && Array.isArray(report.topHolders) ? report.topHolders : [];
    var out = [];
    raw.forEach(function (h) {
      if (!h) return;
      var account = String(h.address || h.owner || "");
      if (!B58.test(account)) return;
      var owner = String(h.owner || h.address || account);
      var pct = num(h.pct);
      if (pct === null) {
        var amount = num(h.uiAmount);
        var supply = num(report.token && report.token.supply);
        var dec = num(report.token && report.token.decimals);
        if (amount !== null && supply > 0) {
          var human = dec !== null ? supply / Math.pow(10, dec) : supply;
          pct = human > 0 ? (amount / human) * 100 : null;
        }
      }
      if (pct === null || pct <= 0) return;
      var item = {
        account: account,
        owner: owner,
        pct: pct,
        amount: num(h.uiAmount),
        insider: !!h.insider,
        tag: h.tag ? String(h.tag) : "",
        known: (known[owner] && known[owner].name) || ""
      };
      item.role = roleOf(item, ctx);
      out.push(item);
    });
    out.sort(function (a, b) { return b.pct - a.pct; });
    return { list: out, ctx: ctx, ca: String(ca || "") };
  }

  function sumPct(list) {
    var s = 0;
    for (var i = 0; i < (list || []).length; i += 1) s += list[i].pct;
    return s;
  }

  /* Concentration of what actually circulates: pools, burn and vault accounts
     are reported separately instead of inflating "top holders". */
  function concentration(list) {
    var circulating = (Array.isArray(list) ? list : []).filter(function (h) {
      return h.role !== "lp" && h.role !== "burn" && h.role !== "locker";
    });
    var lp = 0, burn = 0, locker = 0, creator = 0, insider = 0, insiderCount = 0;
    (Array.isArray(list) ? list : []).forEach(function (h) {
      if (h.role === "lp") lp += h.pct;
      else if (h.role === "burn") burn += h.pct;
      else if (h.role === "locker") locker += h.pct;
      if (h.role === "creator") creator += h.pct;
      if (h.insider) { insider += h.pct; insiderCount += 1; }
    });
    return {
      top10: round(sumPct(circulating.slice(0, 10)), 2),
      top20: round(sumPct(circulating.slice(0, 20), 0), 2),
      top1: circulating.length ? round(circulating[0].pct, 2) : 0,
      count: circulating.length,
      lpPct: round(lp, 2),
      burnPct: round(burn, 2),
      lockerPct: round(locker, 2),
      creatorPct: round(creator, 2),
      insiderPct: round(insider, 2),
      insiderCount: insiderCount,
      totalPct: round(sumPct(circulating), 2)
    };
  }

  /* ---------------- buy vs sell pressure ---------------- */

  function bestPair(pairs, ca) {
    var best = null;
    (Array.isArray(pairs) ? pairs : []).forEach(function (p) {
      if (!p || p.chainId !== "solana") return;
      var base = p.baseToken && String(p.baseToken.address || "");
      if (ca && base && base !== String(ca)) return;
      if (!best) { best = p; return; }
      var a = num(p.liquidity && p.liquidity.usd) || 0;
      var b = num(best.liquidity && best.liquidity.usd) || 0;
      if (a > b) best = p;
    });
    return best;
  }

  /* DexScreener counts trades per side (buys/sells) and volume per window.
     The share of trades is what this reads — it never claims a dollar split
     of volume that the free feed does not publish. */
  function flow(pairs, ca) {
    var pair = bestPair(pairs, ca);
    if (!pair) return { pair: null, wins: [], verdict: "none", window: "", pressure: null };
    var wins = WINDOWS.map(function (w) {
      var t = pair.txns && pair.txns[w.k] ? pair.txns[w.k] : null;
      var buys = t ? num(t.buys) || 0 : 0;
      var sells = t ? num(t.sells) || 0 : 0;
      var total = buys + sells;
      return {
        k: w.k,
        label: w.label,
        buys: buys,
        sells: sells,
        total: total,
        share: total > 0 ? round((buys / total) * 100, 1) : null,
        vol: num(pair.volume && pair.volume[w.k])
      };
    });
    var pick = null;
    ["h24", "h1", "m5"].forEach(function (k) {
      if (pick) return;
      for (var i = 0; i < wins.length; i += 1) if (wins[i].k === k && wins[i].total > 0) { pick = wins[i]; break; }
    });
    var pressure = pick ? pick.share : null;
    var verdict = pressure === null ? "none" : pressure >= 60 ? "acc" : pressure <= 40 ? "dist" : "bal";
    return {
      pair: pair,
      wins: wins,
      verdict: verdict,
      window: pick ? pick.k : "",
      pressure: pressure,
      liq: num(pair.liquidity && pair.liquidity.usd),
      mc: num(pair.marketCap) || num(pair.fdv),
      price: num(pair.priceUsd),
      chg24: num(pair.priceChange && pair.priceChange.h24),
      dex: pair.dexId ? String(pair.dexId) : ""
    };
  }

  /* ---------------- clusters ---------------- */

  /* Equal-sized bags in the top 20 are the classic pre-split bundle signature.
     This groups holders whose amounts sit within 4% of each other; it is an
     estimate from holder sizes and labels, not transaction tracing, and the
     page says so. */
  var COHORT_TOL = 0.04;
  var COHORT_MIN_PCT = 0.4;

  function clusters(list) {
    var byRole = { lp: [], burn: [], locker: [], creator: [], insider: [], whale: [] };
    (Array.isArray(list) ? list : []).forEach(function (h) {
      (byRole[h.role] || byRole.whale).push(h);
    });

    var nodes = [];
    function merged(kind, arr) {
      if (!arr.length) return;
      arr.sort(function (a, b) { return b.pct - a.pct; });
      nodes.push({
        id: kind,
        kind: kind,
        pct: round(sumPct(arr), 3),
        members: arr.slice()
      });
    }
    merged("lp", byRole.lp);
    merged("burn", byRole.burn);
    merged("locker", byRole.locker);
    merged("creator", byRole.creator);
    merged("insider", byRole.insider);

    var whales = byRole.whale.slice().sort(function (a, b) { return b.pct - a.pct; });
    var i = 0, group = 0;
    while (i < whales.length) {
      var base = whales[i].amount !== null ? whales[i].amount : whales[i].pct;
      var members = [whales[i]];
      var j = i + 1;
      while (j < whales.length && members.length < 6) {
        var v = whales[j].amount !== null ? whales[j].amount : whales[j].pct;
        var ref = base > 0 ? base : 1;
        if (Math.abs(v - base) / ref > COHORT_TOL) break;
        members.push(whales[j]);
        j += 1;
      }
      var pct = sumPct(members);
      if (members.length >= 2 && pct >= COHORT_MIN_PCT) {
        nodes.push({ id: "bundle-" + group, kind: "bundle", pct: round(pct, 3), members: members });
        group += 1;
      } else {
        members.forEach(function (m, idx) {
          nodes.push({ id: "whale-" + group + "-" + idx, kind: "whale", pct: round(m.pct, 3), members: [m] });
        });
      }
      i = j;
    }

    nodes.sort(function (a, b) { return b.pct - a.pct; });
    return nodes;
  }

  /* ---------------- the bubble map's geometry ---------------- */

  /* Deterministic: the same nodes always land in the same places, so a hover
     target never moves between paints. Area grows with holdings, and a short
     relaxation pass keeps bubbles from covering each other. Dust below 0.01%
     is left off the map (it is still counted in the data). */
  var DUST_PCT = 0.01;

  function relax(placed, width, height, iters) {
    var pad = 3;
    for (var t = 0; t < (iters || 70); t += 1) {
      for (var i = 0; i < placed.length; i += 1) {
        for (var j = i + 1; j < placed.length; j += 1) {
          var a = placed[i], b = placed[j];
          var dx = b.x - a.x, dy = b.y - a.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          var min = a.r + b.r + pad;
          if (d === 0) { dx = 0.01; dy = 0.01; d = 0.014; }
          if (d >= min) continue;
          var push = (min - d) / 2;
          var ux = dx / d, uy = dy / d;
          a.x -= ux * push; a.y -= uy * push;
          b.x += ux * push; b.y += uy * push;
        }
      }
      for (var k = 0; k < placed.length; k += 1) {
        var p = placed[k];
        p.x = clamp(p.x, p.r + 2, width - p.r - 2);
        p.y = clamp(p.y, p.r + 2, height - p.r - 2);
      }
    }
    return placed;
  }

  function layout(nodes, w, h, opts) {
    var width = num(w) || 640, height = num(h) || 380;
    var o = opts || {};
    var cx = width / 2, cy = height / 2;
    var all = Array.isArray(nodes) ? nodes : [];
    var list = all.filter(function (n) { return n.pct >= DUST_PCT; });
    var maxPct = 0;
    list.forEach(function (n) { if (n.pct > maxPct) maxPct = n.pct; });
    if (maxPct <= 0) maxPct = 1;
    var rMax = Math.min(width, height) * (o.maxRadius || 0.16);
    var rMin = Math.min(width, height) * 0.035;

    function radiusOf(pct) {
      var r = Math.sqrt(Math.max(pct, 0) / maxPct) * rMax;
      return clamp(r, rMin, rMax);
    }

    var pools = list.filter(function (n) { return n.kind === "lp" || n.kind === "burn" || n.kind === "locker"; });
    var bodies = list.filter(function (n) { return pools.indexOf(n) < 0; });

    var placed = [];
    /* Pools on the rim so supply reads as flowing outward into holders. */
    pools.forEach(function (n, i) {
      var ang = -Math.PI / 2 + (pools.length === 1 ? 0 : (i / pools.length) * Math.PI * 2);
      placed.push({
        node: n,
        x: cx + Math.cos(ang) * width * 0.33,
        y: cy + Math.sin(ang) * height * 0.32,
        r: radiusOf(n.pct)
      });
    });

    var rings = [
      { n: 6, rx: 0.34, ry: 0.33, shift: 0 },
      { n: 8, rx: 0.21, ry: 0.2, shift: Math.PI / 7 },
      { n: 8, rx: 0.1, ry: 0.09, shift: Math.PI / 3 }
    ];
    var idx = 0;
    rings.forEach(function (ring) {
      var take = bodies.slice(idx, idx + ring.n);
      take.forEach(function (n, i) {
        var ang = -Math.PI / 2 + ring.shift + (i / Math.max(take.length, 1)) * Math.PI * 2;
        placed.push({
          node: n,
          x: cx + Math.cos(ang) * width * ring.rx,
          y: cy + Math.sin(ang) * height * ring.ry,
          r: radiusOf(n.pct) * (ring.n === 6 ? 1 : 0.9)
        });
      });
      idx += take.length;
    });

    /* Anything past the rings returns in a small orbit instead of vanishing. */
    bodies.slice(idx).forEach(function (n, i, rest) {
      var ang = -Math.PI / 2 + (i / Math.max(rest.length, 1)) * Math.PI * 2;
      placed.push({
        node: n,
        x: cx + Math.cos(ang) * width * 0.06,
        y: cy + Math.sin(ang) * height * 0.06,
        r: Math.max(radiusOf(n.pct) * 0.6, 6)
      });
    });

    relax(placed, width, height, 80);
    return {
      cx: cx, cy: cy, w: width, h: height, nodes: placed,
      plotted: list.length, hidden: all.length - list.length
    };
  }

  function hitTest(geo, x, y) {
    if (!geo || !Array.isArray(geo.nodes)) return null;
    var best = null;
    geo.nodes.forEach(function (p) {
      var dx = x - p.x, dy = y - p.y;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d <= p.r + 4 && (!best || d - p.r < best.d)) best = { node: p.node, x: p.x, y: p.y, r: p.r, d: d - p.r };
    });
    return best;
  }

  /* ---------------- the risk read ---------------- */

  function risk(d) {
    var conc = (d && d.conc) || {};
    var f = (d && d.flow) || {};
    var reasons = [];
    var level = 0;
    if (conc.top10 >= 60) { level = 2; reasons.push("wc.rConc"); }
    else if (conc.top10 >= 35) { level = Math.max(level, 1); reasons.push("wc.rConc"); }
    if (conc.insiderCount > 0) { level = 2; reasons.push("wc.rInsider"); }
    if (conc.creatorPct >= 5) { level = Math.max(level, 1); reasons.push("wc.rCreator"); }
    var ratio = f.liq !== null && f.mc ? f.liq / f.mc : null;
    if (ratio !== null && ratio < 0.02) { level = Math.max(level, 1); reasons.push("wc.rThin"); }
    if (f.verdict === "dist") { level = Math.max(level, 1); reasons.push("wc.rDist"); }
    return {
      level: level,
      key: level === 2 ? "high" : level === 1 ? "watch" : "low",
      reasons: reasons
    };
  }

  function roleKey(role) {
    return "wc.role" + role.charAt(0).toUpperCase() + role.slice(1);
  }

  return {
    B58: B58, ROLES: ROLES, WINDOWS: WINDOWS, COHORT_TOL: COHORT_TOL,
    num: num, clamp: clamp, short: short, round: round,
    knownMap: knownMap, poolOwners: poolOwners, roleOf: roleOf, holders: holders,
    concentration: concentration, bestPair: bestPair, flow: flow,
    clusters: clusters, layout: layout, hitTest: hitTest, risk: risk, roleKey: roleKey
  };
})();
/* <<< whale-core */

/* =====================================================================
   🐋 Live 10 — whale & smart-money flow, and the cluster bubble map
   ---------------------------------------------------------------------
   One section, two panels, both fed by free public endpoints the page
   already trusts:

   • RugCheck /v1/tokens/{CA}/report → topHolders (pct, owner, insider),
     totalHolders, markets (pool address), knownAccounts (pool / creator /
     locker labels), creator balance.
   • DexScreener /latest/dex/tokens/{CA} → per-window buys vs sells, volume,
     liquidity and market cap of the deepest Solana pair.

   Nothing here invents a number: if a feed stays silent the panel says so
   and leaves a working Refresh. The scanner calls AutoCatWhaleFlow.render() with
   the data it already fetched, so tapping a coin on the hot board, pasting a
   CA, or opening ?ca= updates this section in the same beat.
   ===================================================================== */
(function () {
  "use strict";

  var core = window.AutoCatWhaleCore;
  var board = document.getElementById("wcBoard");
  if (!board || !core) return;

  var RC = "https://api.rugcheck.xyz/v1/tokens/";
  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var B58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

  var COLOR = {
    lp: "#14F195",
    burn: "#7C749B",
    locker: "#7C749B",
    creator: "#FFB020",
    insider: "#FF5C7A",
    bundle: "#9945FF",
    whale: "#4DA3FF"
  };

  var el = {
    src: document.getElementById("wcSrc"),
    sym: document.getElementById("wcSym"),
    ca: document.getElementById("wcCa"),
    retry: document.getElementById("wcRetry"),
    msg: document.getElementById("wcMsg"),
    pressure: document.getElementById("wcPressure"),
    wins: document.getElementById("wcWins"),
    stats: document.getElementById("wcStats"),
    winNote: document.getElementById("wcWinNote"),
    tiles: document.getElementById("wcTiles"),
    bars: document.getElementById("wcBars"),
    concNote: document.getElementById("wcConcNote"),
    stage: board.querySelector(".wc-stage"),
    canvas: document.getElementById("wcCanvas"),
    tip: document.getElementById("wcTip"),
    legend: document.getElementById("wcLegend"),
    detail: document.getElementById("wcDetail"),
    note: document.getElementById("wcNote"),
    stamp: document.getElementById("wcStamp"),
    risk: document.getElementById("wcRisk"),
    hint: document.getElementById("wcHint")
  };

  var S = {
    ca: "",
    report: null,
    dex: null,
    model: null,   /* { holders, conc, flow, clusters, risk, totalHolders } */
    geo: null,
    sel: null,
    hover: null,
    busy: false,
    stampAt: 0,
    msg: { key: "wc.loading", vars: null, kind: "" },
    tried: false
  };

  function t(key, vars) { return window.AutoCatI18n ? window.AutoCatI18n.t(key, vars) : key; }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function clock(d) {
    var x = d instanceof Date ? d : new Date();
    try { return x.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }); }
    catch (e) { return x.toISOString().slice(11, 16); }
  }
  function pctText(v) {
    var n = core.num(v);
    if (n === null) return "—";
    return (n >= 10 ? n.toFixed(1) : n.toFixed(2)) + "%";
  }
  function compact(v) {
    var n = core.num(v);
    if (n === null) return "—";
    if (Math.abs(n) >= 1e9) return (n / 1e9).toFixed(2) + "B";
    if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(2) + "M";
    if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(1) + "K";
    return n.toFixed(0);
  }

  function setMsg(key, vars, kind) {
    S.msg = key ? { key: key, vars: vars || null, kind: kind || "" } : null;
    paintMsg();
  }
  function paintMsg() {
    if (!el.msg) return;
    el.msg.textContent = S.msg ? t(S.msg.key, S.msg.vars) : "";
    el.msg.className = "wc-msg" + (S.msg && S.msg.kind ? " " + S.msg.kind : "");
  }

  /* ------------------------------ model ------------------------------ */

  function build(ca, report, dex) {
    var h = core.holders(report, ca);
    var list = h.list;
    var conc = core.concentration(list);
    var flow = core.flow(dex && dex.pairs, ca);
    var cl = core.clusters(list);
    var sym = (flow.pair && flow.pair.baseToken && flow.pair.baseToken.symbol)
      || (report && report.tokenMeta && report.tokenMeta.symbol) || "";
    var base = sym ? "$" + String(sym).replace(/^\$/, "") : "";
    return {
      ca: ca,
      symbol: base,
      name: (flow.pair && flow.pair.baseToken ? String(flow.pair.baseToken.name || "") : "")
        || (report && report.tokenMeta ? String(report.tokenMeta.name || "") : ""),
      holders: list,
      conc: conc,
      flow: flow,
      clusters: cl,
      risk: core.risk({ conc: conc, flow: flow }),
      totalHolders: core.num(report && report.totalHolders),
      supplyCount: list.length,
      report: report,
      at: Date.now()
    };
  }

  /* ------------------------------ paint ------------------------------ */

  function paintHead() {
    var m = S.model;
    if (el.ca) {
      el.ca.textContent = S.ca ? core.short(S.ca, 6, 6) : "—";
      el.ca.setAttribute("title", S.ca || "");
    }
    if (el.sym) {
      var sym = m && m.symbol ? m.symbol : "";
      el.sym.textContent = sym || "—";
      el.sym.style.display = sym ? "" : "none";
    }
    if (el.stamp) {
      el.stamp.textContent = S.stampAt
        ? t("wc.updated", { t: clock(new Date(S.stampAt)), n: (S.model && S.model.holders.length) || 0 })
        : "—";
    }
  }

  function paintFlow() {
    if (!el.wins) return;
    var m = S.model;
    if (!m) { el.wins.innerHTML = ""; if (el.pressure) el.pressure.innerHTML = ""; return; }
    var f = m.flow;
    if (!f.pair) {
      if (el.pressure) el.pressure.innerHTML = '<span class="wc-badge is-dim">' + esc(t("wc.noFlow")) + "</span>";
      el.wins.innerHTML = "";
      if (el.winNote) el.winNote.textContent = "";
      return;
    }
    var label = f.verdict === "acc" ? t("wc.acc") : f.verdict === "dist" ? t("wc.dist") : f.verdict === "bal" ? t("wc.bal") : t("wc.noFlow");
    var cls = f.verdict === "acc" ? "is-up" : f.verdict === "dist" ? "is-down" : "is-dim";
    if (el.pressure) {
      el.pressure.innerHTML =
        '<span class="wc-badge ' + cls + '">' + (f.verdict === "acc" ? "🐋 " : f.verdict === "dist" ? "🩸 " : "⚖️ ") + esc(label) + "</span>" +
        '<span class="wc-pressure-num">' + (f.pressure === null ? "—" : f.pressure.toFixed(1) + "% " + esc(t("wc.buy"))) + "</span>";
    }
    el.wins.innerHTML = f.wins.map(function (w) {
      var share = w.share === null ? 0 : w.share;
      var empty = w.total === 0;
      return '<div class="wc-win">' +
        '<span class="wc-win-k">' + esc(w.label) + "</span>" +
        '<span class="wc-win-bar' + (empty ? " is-empty" : "") + '">' +
          (empty ? "" : '<i class="b" style="width:' + share.toFixed(1) + '%"></i><i class="s" style="width:' + (100 - share).toFixed(1) + '%"></i>') +
        "</span>" +
        '<span class="wc-win-n">' + (empty ? "<em>—</em>" : "<b>" + w.buys + "</b>/<em>" + w.sells + "</em>") + "</span>" +
        '<span class="wc-win-v">' + (w.vol === null ? "—" : "$" + compact(w.vol)) + "</span>" +
        "</div>";
    }).join("");
    if (el.winNote) {
      el.winNote.textContent = f.window ? t("wc.winNote", { w: f.window === "h24" ? "24h" : f.window === "h1" ? "1h" : "5m" }) : "";
    }
    paintStats();
    paintRisk();
  }

  function paintStats() {
    if (!el.stats) return;
    var f = S.model ? S.model.flow : null;
    if (!f) { el.stats.innerHTML = ""; return; }
    var chg = f.chg24;
    var chgTxt = chg === null ? "—" : (chg >= 0 ? "+" : "−") + Math.abs(chg).toFixed(1) + "%";
    el.stats.innerHTML = [
      [t("hm.liq"), f.liq === null ? "—" : "$" + compact(f.liq), ""],
      [t("hm.mc"), f.mc === null ? "—" : "$" + compact(f.mc), ""],
      ["24h", chgTxt, chg === null ? "" : chg >= 0 ? "up" : "down"]
    ].map(function (x) {
      return '<div class="wc-stat"><span>' + esc(x[0]) + '</span><b class="' + x[2] + '">' + esc(x[1]) + "</b></div>";
    }).join("");
  }

  function paintRisk() {
    if (!el.risk) return;
    var m = S.model;
    if (!m) { el.risk.innerHTML = ""; return; }
    var r = m.risk;
    var txt = r.key === "high" ? t("wc.riskHigh") : r.key === "watch" ? t("wc.riskWatch") : t("wc.riskLow");
    var vars = {
      p: m.conc.top10 === undefined ? "—" : m.conc.top10.toFixed(1),
      n: m.conc.insiderCount
    };
    var reason = "";
    for (var i = 0; i < r.reasons.length; i += 1) {
      reason = t(r.reasons[i], vars);
      if (reason && reason !== r.reasons[i]) break;
    }
    el.risk.innerHTML = '<span class="wc-risk-badge is-' + r.key + '">' +
      (r.key === "high" ? "🔴 " : r.key === "watch" ? "🟠 " : "🟢 ") + esc(txt) + "</span>" +
      (reason ? '<em class="wc-risk-why">' + esc(reason) + "</em>" : "");
  }

  function paintConc() {
    if (!el.tiles) return;
    var m = S.model;
    if (!m) { el.tiles.innerHTML = ""; el.bars.innerHTML = ""; return; }
    var c = m.conc;
    var tiles = [
      [t("wc.top10"), pctText(c.top10), "is-key"],
      [t("wc.top20"), pctText(c.top20), ""],
      [t("wc.tileHolders"), m.totalHolders === null ? "—" : String(m.totalHolders), ""],
      [t("wc.tileLp"), pctText(c.lpPct + c.burnPct + c.lockerPct), ""]
    ];
    el.tiles.innerHTML = tiles.map(function (x) {
      return '<div class="wc-tile ' + x[2] + '"><span>' + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>";
    }).join("");

    var top = m.holders.filter(function (h) { return h.role !== "lp" && h.role !== "burn"; }).slice(0, 8);
    var max = top.length ? top[0].pct : 1;
    el.bars.innerHTML = top.map(function (h) {
      var w = max > 0 ? (h.pct / max) * 100 : 0;
      var nm = h.known || core.short(h.owner, 4, 4);
      return '<div class="wc-bar" data-owner="' + esc(h.owner) + '">' +
        '<span class="wc-bar-dot" style="background:' + (COLOR[h.role] || COLOR.whale) + '"></span>' +
        '<span class="wc-bar-nm">' + esc(nm) + "</span>" +
        '<span class="wc-bar-tr"><i style="width:' + w.toFixed(1) + "%;background:" + (COLOR[h.role] || COLOR.whale) + '"></i></span>' +
        '<span class="wc-bar-p">' + pctText(h.pct) + "</span>" +
        "</div>";
    }).join("");
    if (el.concNote) el.concNote.textContent = t("wc.lpExcl");
  }

  function paintLegend() {
    if (!el.legend) return;
    var m = S.model;
    if (!m) { el.legend.innerHTML = ""; return; }
    var kinds = [];
    m.clusters.forEach(function (n) { if (kinds.indexOf(n.kind) < 0) kinds.push(n.kind); });
    el.legend.innerHTML = kinds.map(function (k) {
      return '<span class="wc-lg"><i style="background:' + (COLOR[k] || COLOR.whale) + '"></i>' + esc(t(core.roleKey(k))) + "</span>";
    }).join("");
  }

  function paintNote() {
    if (el.note) el.note.textContent = S.model ? t("wc.note") : "";
  }

  function paintDetail(node) {
    if (!el.detail) return;
    if (!node) { el.detail.innerHTML = ""; return; }
    var m = S.model;
    var members = node.members || [];
    var rows = members.slice(0, 6).map(function (h) {
      return '<li><a href="https://solscan.io/account/' + esc(h.owner) + '" target="_blank" rel="noopener noreferrer">' +
        esc(h.known || core.short(h.owner, 6, 6)) + "</a> <b>" + pctText(h.pct) + "</b> " +
        '<button type="button" class="wx-mini" data-wx-ray="' + esc(h.owner) + '" aria-label="X-Ray this wallet">🧠</button></li>';
    }).join("");
    var roleName = t(core.roleKey(node.kind));
    el.detail.innerHTML =
      '<div class="wc-det-top"><span class="wc-badge" style="border-color:' + (COLOR[node.kind] || COLOR.whale) + '">' +
      esc(roleName) + "</span>" +
      "<b>" + pctText(node.pct) + "</b>" +
      (members.length > 1 ? '<em>' + esc(t("wc.member", { n: members.length })) + "</em>" : "") +
      "</div>" +
      '<ul class="wc-det-list">' + rows + "</ul>" +
      '<a class="wc-det-link" href="https://solscan.io/account/' + esc(members.length ? members[0].owner : "") +
      '" target="_blank" rel="noopener noreferrer">' + esc(t("wc.solscan")) + "</a>";
  }

  function paintAll() {
    paintHead(); paintFlow(); paintConc(); paintLegend(); paintNote();
    paintMsg();
    draw();
  }

  /* ------------------------------ canvas ------------------------------ */

  function sizeCanvas() {
    var cv = el.canvas;
    if (!cv || !el.stage) return null;
    var w = Math.max(280, Math.floor(el.stage.clientWidth || 640));
    var h = Math.round(Math.min(520, Math.max(300, w * 0.58)));
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.floor(w * dpr);
    cv.height = Math.floor(h * dpr);
    cv.style.width = w + "px";
    cv.style.height = h + "px";
    var ctx = cv.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w: w, h: h, ctx: ctx, dpr: dpr };
  }

  function draw() {
    var s = sizeCanvas();
    if (!s || !s.ctx) return;
    var ctx = s.ctx;
    var m = S.model;
    ctx.clearRect(0, 0, s.w, s.h);

    if (!m || !m.clusters.length) {
      S.geo = null;
      ctx.fillStyle = "#A79FC4";
      ctx.font = "600 13px ui-sans-serif, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(S.tried ? t("wc.noHolders") : t("wc.loading"), s.w / 2, s.h / 2);
      return;
    }

    var geo = core.layout(m.clusters, s.w, s.h);
    S.geo = geo;

    /* links: every bubble is tied to the token in the middle */
    ctx.lineWidth = 1;
    geo.nodes.forEach(function (p) {
      var strong = p.node.kind === "lp" || p.node.kind === "creator";
      ctx.strokeStyle = strong ? "rgba(20,241,149,.35)" : "rgba(167,159,196,.18)";
      ctx.beginPath();
      ctx.moveTo(geo.cx, geo.cy);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });

    /* the token itself */
    var cR = Math.min(30, Math.max(18, Math.min(s.w, s.h) * 0.052));
    var grd = ctx.createRadialGradient(geo.cx - cR * 0.3, geo.cy - cR * 0.3, 2, geo.cx, geo.cy, cR);
    grd.addColorStop(0, "rgba(201,168,255,.95)");
    grd.addColorStop(1, "rgba(153,69,255,.55)");
    ctx.fillStyle = grd;
    ctx.beginPath(); ctx.arc(geo.cx, geo.cy, cR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(243,240,255,.7)"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#0b0718";
    ctx.font = "800 " + Math.round(cR * 0.5) + "px ui-sans-serif, system-ui, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(shortSym(m.symbol), geo.cx, geo.cy);

    /* bubbles */
    geo.nodes.forEach(function (p) {
      var col = COLOR[p.node.kind] || COLOR.whale;
      var isSel = S.sel && S.sel.id === p.node.id;
      var isHov = S.hover && S.hover.id === p.node.id;
      var alpha = isHov || isSel ? 0.92 : 0.62;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = hexA(col, alpha);
      ctx.fill();
      ctx.lineWidth = isSel ? 2.5 : isHov ? 2 : 1;
      ctx.strokeStyle = isSel || isHov ? "#F3F0FF" : hexA(col, 0.9);
      ctx.stroke();

      /* a cluster shows its members as moons so the grouping is visible */
      if (p.node.members.length > 1) {
        var mo = Math.max(2.5, p.r * 0.16);
        p.node.members.slice(0, 6).forEach(function (mm, i, arr) {
          var a = -Math.PI / 2 + (i / arr.length) * Math.PI * 2;
          var mx = p.x + Math.cos(a) * (p.r + mo + 1);
          var my = p.y + Math.sin(a) * (p.r + mo + 1);
          ctx.beginPath(); ctx.arc(mx, my, mo, 0, Math.PI * 2);
          ctx.fillStyle = hexA(col, 0.85); ctx.fill();
        });
      }

      if (p.r >= 24) {
        ctx.fillStyle = "rgba(6,4,15,.86)";
        ctx.font = "800 " + clampFont(p.r) + "px ui-sans-serif, system-ui, sans-serif";
        ctx.fillText(pctText(p.node.pct), p.x, p.y);
      }
      /* a label that would land on the token in the middle is skipped */
      var awayFromCentre = Math.sqrt(Math.pow(p.x - geo.cx, 2) + Math.pow(p.y - geo.cy, 2)) > cR + p.r + 10;
      if (p.r >= 16 && awayFromCentre) {
        var label = p.node.members.length === 1 ? core.short(p.node.members[0].owner, 4, 4) : t(core.roleKey(p.node.kind));
        ctx.fillStyle = "#A79FC4";
        ctx.font = "600 10px ui-monospace, Menlo, monospace";
        /* the label sits on the side facing away from the token */
        ctx.fillText(label, p.x, p.y < geo.cy ? p.y - p.r - 6 : p.y + p.r + 11);
      }
    });
  }

  function clampFont(r) { return Math.max(9, Math.min(12, Math.round(r * 0.32))); }
  function shortSym(s) { return String(s || "?").replace(/^\$/, "").slice(0, 5); }
  function hexA(hex, a) {
    var h = hex.replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }

  /* ------------------------------ pointer ------------------------------ */

  function stagePoint(e) {
    var cv = el.canvas;
    var r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function nodeAt(e) {
    if (!S.geo) return null;
    var p = stagePoint(e);
    var hit = core.hitTest(S.geo, p.x, p.y);
    return hit ? hit.node : null;
  }
  function showTip(node, x, y) {
    if (!el.tip) return;
    if (!node) { el.tip.hidden = true; return; }
    var who = node.members.length === 1 ? node.members[0].owner : t("wc.member", { n: node.members.length });
    el.tip.innerHTML = '<b>' + esc(t(core.roleKey(node.kind))) + "</b>" +
      '<span class="wc-tip-p">' + pctText(node.pct) + "</span>" +
      '<code>' + esc(core.short(who, 8, 8)) + "</code>";
    el.tip.hidden = false;
    var tw = el.tip.offsetWidth || 160;
    var stageW = el.stage ? el.stage.clientWidth : 300;
    var left = Math.min(Math.max(6, x + 14), stageW - tw - 6);
    el.tip.style.left = left + "px";
    el.tip.style.top = Math.max(6, y - 10) + "px";
  }

  if (el.canvas) {
    el.canvas.addEventListener("mousemove", function (e) {
      var n = nodeAt(e);
      S.hover = n || null;
      if (n) {
        var p = stagePoint(e);
        showTip(n, p.x, p.y);
        el.canvas.style.cursor = "pointer";
      } else {
        showTip(null);
        el.canvas.style.cursor = "default";
      }
      draw();
    });
    el.canvas.addEventListener("mouseleave", function () { S.hover = null; showTip(null); draw(); });
    el.canvas.addEventListener("click", function (e) {
      var hit = nodeAt(e);
      if (!hit) return;
      S.sel = hit;
      paintDetail(hit);
      draw();
    });
    /* touch: the first tap selects and opens the card, exactly like a click */
    el.canvas.addEventListener("touchstart", function (e) {
      if (!e.touches || !e.touches.length) return;
      var touch = e.touches[0];
      var fake = { clientX: touch.clientX, clientY: touch.clientY };
      if (!S.geo) return;
      var p = { x: fake.clientX - el.canvas.getBoundingClientRect().left, y: fake.clientY - el.canvas.getBoundingClientRect().top };
      var hit = core.hitTest(S.geo, p.x, p.y);
      if (!hit) return;
      e.preventDefault();
      S.sel = hit.node;
      S.hover = null;
      showTip(null);
      paintDetail(hit.node);
      draw();
    }, { passive: false });
  }

  if (el.bars) {
    el.bars.addEventListener("click", function (e) {
      var row = e.target && e.target.closest ? e.target.closest("[data-owner]") : null;
      if (!row || !S.model) return;
      var owner = row.getAttribute("data-owner");
      var found = null;
      S.model.clusters.forEach(function (n) {
        if (found) return;
        n.members.forEach(function (h) { if (h.owner === owner) found = n; });
      });
      if (found) { S.sel = found; paintDetail(found); draw(); }
    });
  }

  /* ------------------------------ data ------------------------------ */

  function fetchJson(url, ms) {
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, ms || 12000) : 0;
    var opts = { headers: { accept: "application/json" }, cache: "no-store" };
    if (ctl) opts.signal = ctl.signal;
    return fetch(url, opts).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).finally(function () { if (timer) clearTimeout(timer); });
  }

  /* Called by the scanner with data it already has: no second RugCheck call. */
  function render(ca, report, dex) {
    if (!ca || !B58.test(String(ca))) return;
    S.ca = String(ca);
    S.report = report || null;
    S.dex = dex || null;
    S.tried = true;
    S.sel = null;
    S.hover = null;
    if (el.detail) el.detail.innerHTML = "";
    if (!report && !(dex && dex.pairs)) {
      S.model = null;
      setMsg("wc.failed", null, "err");
      paintHead(); if (el.wins) el.wins.innerHTML = ""; if (el.tiles) el.tiles.innerHTML = "";
      if (el.legend) el.legend.innerHTML = ""; if (el.detail) el.detail.innerHTML = "";
      draw();
      return;
    }
    if (!report || !report.topHolders || !report.topHolders.length) {
      S.model = build(S.ca, report, dex);
      setMsg("wc.noHolders", null, "");
    } else {
      S.model = build(S.ca, report, dex);
      setMsg(null);
    }
    S.stampAt = Date.now();
    paintAll();
  }

  async function load(ca, force) {
    var target = String(ca || S.ca || "");
    if (!B58.test(target)) return;
    if (S.busy) return;
    if (!force && S.stampAt && Date.now() - S.stampAt < 30000 && S.ca === target) return;
    S.busy = true;
    S.ca = target;
    S.tried = true;
    if (el.retry) el.retry.disabled = true;
    if (!S.model) setMsg("wc.loading", null, "");
    if (el.ca) { el.ca.textContent = core.short(target, 6, 6); el.ca.setAttribute("title", target); }
    var jobs = await Promise.allSettled([
      fetchJson(RC + target + "/report", 14000),
      fetchJson(DEX + target, 12000)
    ]);
    S.busy = false;
    if (el.retry) el.retry.disabled = false;
    var report = jobs[0].status === "fulfilled" ? jobs[0].value : null;
    var dex = jobs[1].status === "fulfilled" ? jobs[1].value : null;
    render(target, report, dex);
  }

  if (el.retry) el.retry.addEventListener("click", function () { load(S.ca, true); });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden || !S.stampAt) return;
    if (Date.now() - S.stampAt > 240000) load(S.ca, true);
  });

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { draw(); }, 180);
  });

  if (window.AutoCatI18n && typeof window.AutoCatI18n.onChange === "function") {
    window.AutoCatI18n.onChange(function () { paintAll(); });
  }

  /* First paint mirrors the scanner's default so the panel is never empty:
     the scanner's own first scan calls render() a moment later anyway. */
  paintMsg();
  paintHead();
  paintNote();
  draw();

  window.AutoCatWhaleFlow = {
    load: function (ca) { return load(ca, true); },
    render: render,
    state: function () { return S; },
    draw: draw,
    model: function () { return S.model; },
    geo: function () { return S.geo; }
  };
})();

