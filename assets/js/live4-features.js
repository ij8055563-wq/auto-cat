/* =====================================================================
   AutoCat — LIVE4.

   This file used to sit inline in index.html. On 2026-12-08 it moved out
   so a phone paints the first screen without parsing it: the page loads
   it when its section comes near the viewport (see the LAZY DESKS loader
   at the end of index.html). The code below is unchanged.
   ===================================================================== */
/* =====================================================================
   Live 4.0 — Mini bubblemap, dev history radar and the graduation race.

   1) AutoCatBubble turns the RugCheck report the scanner already holds into
      a promise-free SVG bubble graph: top holders (pool wallets stripped),
      RugCheck's insider graph as the edges, and a small public-RPC funder
      read for the wallets the graph does not cover. A wallet we could not
      place stays a loose grey node — the map never invents a stem.

   2) AutoCatDev reads the creator wallet: RugCheck's creatorTokens (every
      other mint tied to the same dev) plus getBalance / getSignaturesForAddress.
      The badge is a rule over those reads, and an unread creator says so.

   3) AutoCatRace draws the pump.fun curve as a 0–100 track with the 80 gate,
      the 95 final flag and the GRADUATE! line.

   Pure: JSON in, numbers/strings out — unit-tested without a browser.
   ===================================================================== */
window.AutoCatBubble = (function () {
  "use strict";

  var PALETTE = ["#14F195", "#9945FF", "#FFD66E", "#5AC8FA", "#FF7B7B", "#A8F0C8", "#C9A8FF", "#FFA24D"];
  var R_HUB = 92, R_LEAF = 152, R_TOKEN = 27, RING = 226;
  var BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function short(a) { var s = String(a || ""); return s.length > 12 ? s.slice(0, 4) + "…" + s.slice(-4) : s; }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function radiusFor(pct) { return r1(clamp(4.5 + Math.sqrt(Math.max(0, pct)) * 2.4, 5, 18)); }
  /* Tiny bags are the norm after the pool is stripped, so the label keeps
     enough decimals to say what the wallet really holds. */
  function pctLabel(p) {
    var n = num(p);
    if (n === null || n <= 0) return "0%";
    if (n >= 1) return n.toFixed(1) + "%";
    if (n >= 0.1) return n.toFixed(2) + "%";
    if (n >= 0.01) return n.toFixed(3) + "%";
    return "<0.01%";
  }

  /* Same exclusion the X-ray uses: the bonding curve and AMM vaults sit in
     topHolders holding most of the supply, so they never become bubbles. */
  var POOL_RE = /amm|bonding|liquidity|pool|vault|market|curve/i;
  function isPool(h, markets, known) {
    if (!h) return false;
    var addr = h.address, owner = h.owner || h.address || "";
    if (!addr && !owner) return false;
    if (markets[owner] || markets[addr]) return true;
    var k = known[owner] || known[addr];
    return !!k && POOL_RE.test(String(k.type || "") + " " + String(k.name || ""));
  }

  /* Top holders, pool wallets excluded. */
  function holdersOf(report, max) {
    if (!report) return [];
    var list = Array.isArray(report.topHolders) ? report.topHolders : [];
    var markets = {}, known = report.knownAccounts || {};
    ((report.markets) || []).forEach(function (m) { if (m && m.pubkey) markets[m.pubkey] = 1; });
    var out = [];
    for (var i = 0; i < list.length && out.length < (max || 12); i += 1) {
      var h = list[i] || {};
      if (isPool(h, markets, known)) continue;
      var wallet = String(h.owner || h.address || "");
      if (!BASE58.test(wallet)) continue;
      if (out.some(function (x) { return x.wallet === wallet; })) continue;
      out.push({ wallet: wallet, pct: num(h.pct) || 0, insider: !!h.insider });
    }
    return out;
  }

  function shareOf(holders, wallets) {
    var want = {};
    wallets.forEach(function (w) { want[w] = 1; });
    var s = 0;
    holders.forEach(function (h) { if (want[h.wallet]) s += h.pct; });
    return Math.round(s * 100) / 100;
  }

  /* report + {graph, funders, symbol} → nodes/links/clusters laid out in a
     fixed 460×460 box centred on (0,0). Deterministic: the same reads always
     draw the same map. */
  function model(report, opts) {
    opts = opts || {};
    var holders = holdersOf(report, opts.maxHolders || 12);
    var nets = Array.isArray(opts.graph) ? opts.graph : [];
    var clusters = [], byWallet = {};

    nets.forEach(function (n) {
      if (!n || !Array.isArray(n.nodes) || !n.nodes.length) return;
      var ids = {};
      n.nodes.forEach(function (nd) { if (nd && nd.id) ids[String(nd.id)] = 1; });
      var members = [];
      holders.forEach(function (h) { if (ids[h.wallet] && !byWallet[h.wallet]) members.push(h.wallet); });
      if (!members.length) return;
      var kind = n.network_type === "trade" ? "trade" : "transfer";
      var c = {
        id: "net" + (clusters.length + 1),
        via: "graph",
        kind: kind,
        label: kind + " network " + (clusters.length + 1),
        size: num(n.activeAccounts) || num(n.size) || n.nodes.length,
        color: PALETTE[clusters.length % PALETTE.length],
        members: members,
        share: shareOf(holders, members)
      };
      members.forEach(function (w) { byWallet[w] = c; });
      clusters.push(c);
    });

    /* Funder stems: only for holders the insider graph did not already cover. */
    var funders = opts.funders || {};
    var groups = {}, order = [];
    holders.forEach(function (h) {
      if (byWallet[h.wallet]) return;
      var f = String(funders[h.wallet] || "");
      if (!BASE58.test(f) || f === h.wallet) return;
      if (!groups[f]) { groups[f] = []; order.push(f); }
      groups[f].push(h.wallet);
    });
    order.forEach(function (f) {
      var c = {
        id: "fund" + (clusters.length + 1),
        via: "funder",
        kind: "funder",
        addr: f,
        label: "funded by " + short(f),
        size: groups[f].length,
        color: PALETTE[clusters.length % PALETTE.length],
        members: groups[f].slice(),
        share: shareOf(holders, groups[f])
      };
      groups[f].forEach(function (w) { byWallet[w] = c; });
      clusters.push(c);
    });

    /* The graph endpoint can be empty while the report still counts insider
       networks. Those are drawn as size-only hubs, labelled as such — never
       as if their members were known. */
    if (!clusters.length) {
      (Array.isArray(report && report.insiderNetworks) ? report.insiderNetworks : []).forEach(function (n) {
        var size = num(n && (n.activeAccounts || n.size)) || 0;
        if (!size) return;
        var gk = n && n.type === "trade" ? "trade" : "transfer";
        clusters.push({
          id: "net" + (clusters.length + 1),
          via: "size",
          kind: gk,
          label: gk + " network " + (clusters.length + 1),
          size: size,
          color: PALETTE[clusters.length % PALETTE.length],
          members: [],
          share: 0,
          ghost: true
        });
      });
    }

    var loose = holders.filter(function (h) { return !byWallet[h.wallet]; });
    var groupsN = clusters.length + (loose.length ? 1 : 0);
    var sector = (Math.PI * 2) / Math.max(groupsN, 1);
    var start = -Math.PI / 2;
    var nodes = [{ id: "token", kind: "token", label: String(opts.symbol || "TOKEN"), x: 0, y: 0, r: R_TOKEN, color: "#9945FF" }];
    var links = [];

    clusters.forEach(function (c, i) {
      var a = start + sector * (i + 0.5);
      var n = c.members.length;
      var step = n > 1 ? Math.min(0.30, (sector * 0.66) / (n - 1)) : 0;
      nodes.push({
        id: c.id, kind: "hub", label: c.via === "funder" ? "funder" : "net " + (i + 1),
        x: r1(Math.cos(a) * R_HUB), y: r1(Math.sin(a) * R_HUB), r: 11, color: c.color, cluster: c.id
      });
      links.push({ source: "token", target: c.id, kind: "stem", color: c.color });
      c.members.forEach(function (w, j) {
        var h = holders.filter(function (x) { return x.wallet === w; })[0];
        var ang = a + (n > 1 ? (j - (n - 1) / 2) * step : 0);
        var id = "h:" + w;
        nodes.push({
          id: id, wallet: w, kind: "holder", label: pctLabel(h ? h.pct : 0),
          x: r1(Math.cos(ang) * R_LEAF), y: r1(Math.sin(ang) * R_LEAF), r: radiusFor(h ? h.pct : 0),
          color: c.color, cluster: c.id, pct: h ? h.pct : 0, insider: !!(h && h.insider)
        });
        links.push({ source: c.id, target: id, kind: c.via, color: c.color });
      });
    });

    if (loose.length) {
      var a0 = start + sector * (clusters.length + 0.5);
      var step2 = loose.length > 1 ? Math.min(0.34, (sector * 0.78) / (loose.length - 1)) : 0;
      loose.forEach(function (h, j) {
        var ang = a0 + (loose.length > 1 ? (j - (loose.length - 1) / 2) * step2 : 0);
        var rad = j % 2 ? R_LEAF - 30 : R_LEAF;
        nodes.push({
          id: "h:" + h.wallet, wallet: h.wallet, kind: "holder", label: pctLabel(h.pct),
          x: r1(Math.cos(ang) * rad), y: r1(Math.sin(ang) * rad), r: radiusFor(h.pct),
          color: "#6f6a86", cluster: null, pct: h.pct, insider: h.insider
        });
      });
    }

    var linked = holders.length - loose.length;
    return {
      nodes: nodes,
      links: links,
      clusters: clusters,
      box: { min: -RING, size: RING * 2 },
      stats: {
        holders: holders.length,
        linked: linked,
        loose: loose.length,
        clusters: clusters.length,
        ghosts: clusters.filter(function (c) { return c.ghost; }).length,
        networks: nets.length,
        funderLinks: holders.filter(function (h) { return byWallet[h.wallet] && byWallet[h.wallet].via === "funder"; }).length,
        shareLinked: r1(holders.reduce(function (s, h) { return s + (byWallet[h.wallet] ? h.pct : 0); }, 0))
      }
    };
  }

  function nodeTitle(n) {
    if (n.kind === "token") return n.label + " — the token";
    if (n.kind === "hub") return n.label;
    return n.wallet + " · " + pctLabel(n.pct) + (n.cluster ? " · " + n.cluster : " · no shared stem found");
  }

  function svg(m) {
    if (!m || !m.nodes || m.nodes.length < 2) return "";
    var at = {};
    m.nodes.forEach(function (n) { at[n.id] = n; });
    var out = ['<svg class="bm-svg" viewBox="' + m.box.min + ' ' + m.box.min + ' ' + m.box.size + ' ' + m.box.size + '" role="img" aria-label="Holder cluster and funding map">'];
    m.links.forEach(function (l) {
      var a = at[l.source], b = at[l.target];
      if (!a || !b) return;
      out.push('<line class="bm-link" data-bm-link="' + esc(l.kind) + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + l.color + '" stroke-width="' + (l.kind === "stem" ? "0.9" : "1.4") + '"/>');
    });
    m.nodes.forEach(function (n) {
      var cls = "bm-node" + (n.kind === "token" ? " bm-token" : "") + (n.kind === "hub" ? " bm-hub" : "");
      var ty = n.y + n.r + (n.kind === "token" ? 12 : 8);
      out.push('<g class="' + cls + '" data-bm="' + esc(n.wallet || n.id) + '" data-bm-kind="' + n.kind + '"' +
        (n.cluster ? ' data-bm-cluster="' + esc(n.cluster) + '"' : "") +
        (n.pct !== undefined ? ' data-bm-pct="' + n.pct + '"' : "") + '>' +
        '<title>' + esc(nodeTitle(n)) + '</title>' +
        '<circle cx="' + n.x + '" cy="' + n.y + '" r="' + n.r + '" fill="' + n.color + '" fill-opacity="' + (n.kind === "hub" ? "0.92" : "0.82") + '"/>' +
        '<text x="' + n.x + '" y="' + r1(ty) + '" text-anchor="middle">' + esc(n.label) + '</text>' +
      '</g>');
    });
    out.push('</svg>');
    return out.join("");
  }

  function legend(m) {
    if (!m) return "";
    function keysHtml(c) {
      return '<span class="bm-key"><i style="background:' + c.color + '"></i><b>' + esc(c.label) + '</b> · ' +
        (c.ghost
          ? c.size + ' wallets · members not exposed'
          : c.members.length + ' wallet' + (c.members.length === 1 ? "" : "s") + ' · ' + pctLabel(c.share)) +
        '</span>';
    }
    var keys = m.clusters.map(keysHtml);
    if (m.stats.loose) {
      keys.push('<span class="bm-key"><i style="background:#6f6a86"></i><b>no shared stem</b> · ' + m.stats.loose + ' wallet' + (m.stats.loose === 1 ? "" : "s") + '</span>');
    }
    if (!keys.length) {
      keys.push('<span class="bm-key"><i style="background:#6f6a86"></i><b>no cluster found</b> · every wallet stands alone</span>');
    }
    return '<div class="bm-legend">' + keys.join("") + '</div>';
  }

  function html(m, opts) {
    opts = opts || {};
    if (!m || !m.stats.holders) {
      return '<p class="bm-status">' + esc(opts.empty || "No holder detail on the free feed for this CA — the map stays empty rather than guessed.") + '</p>';
    }
    return '<div class="bm-wrap">' + svg(m) + '</div>' +
      '<div class="bm-side">' + legend(m) +
        '<p class="bm-detail" data-bm-detail>Tap a bubble to see the wallet behind it.</p>' +
        (opts.status ? '<p class="bm-status" data-bm-status>' + esc(opts.status) + '</p>' : "") +
      '</div>';
  }

  return { model: model, svg: svg, html: html, legend: legend, holdersOf: holdersOf, isPool: isPool, radiusFor: radiusFor, pctLabel: pctLabel, short: short };
})();

window.AutoCatDev = (function () {
  "use strict";

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function short(a) { var s = String(a || ""); return s.length > 14 ? s.slice(0, 6) + "…" + s.slice(-4) : s; }
  function usdShort(v) {
    var n = num(v);
    if (n === null || n <= 0) return "—";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + "K";
    return "$" + Math.round(n);
  }
  function ago(ms) {
    var n = num(ms);
    if (n === null) return null;
    var s = Math.max(0, (Date.now() - n) / 1000);
    if (s < 60) return Math.round(s) + "s ago";
    if (s < 3600) return Math.round(s / 60) + "m ago";
    if (s < 86400) return Math.round(s / 3600) + "h ago";
    return Math.round(s / 86400) + "d ago";
  }
  function solText(v) {
    var n = num(v);
    if (n === null) return "—";
    if (n >= 100) return Math.round(n).toLocaleString("en-US") + " SOL";
    if (n >= 1) return n.toFixed(2) + " SOL";
    return n.toPrecision(2) + " SOL";
  }
  function holdText(v) {
    var n = num(v);
    if (n === null) return "—";
    if (n === 0) return "0%";
    if (n < 0.1) return "<0.1%";
    return n.toFixed(1) + "%";
  }

  /* report: the RugCheck report the scanner already holds.
     chain:  {balanceSol, sigs:[{blockTime, err}], error} from public RPC.

     Badge rules, in order:
       no report            → CREATOR UNREAD (nothing is known, not clean)
       ≥ 2 other mints      → SERIAL DEPLOYER
       exactly 1 other mint → REPEAT LAUNCH
       0 mints, 0% held     → CLEAN
       otherwise            → SINGLE LAUNCH */
  function analyze(report, chain, opts) {
    opts = opts || {};
    chain = chain || {};
    var creator = String((report && report.creator) || opts.creator || "");
    var prior = Array.isArray(report && report.creatorTokens) ? report.creatorTokens.slice() : [];
    prior = prior.filter(function (t) { return t && t.mint; })
      .sort(function (a, b) { return String(b.createdAt || "").localeCompare(String(a.createdAt || "")); })
      .map(function (t) {
        var mc = num(t.marketCap);
        return { mint: String(t.mint), mcap: mc, createdAt: t.createdAt || null, dead: mc === null || mc < 5000 };
      });
    var dead = prior.filter(function (t) { return t.dead; }).length;
    var supply = num(report && report.token && report.token.supply);
    var cBal = num(report && report.creatorBalance);
    var holdingPct = supply && cBal !== null ? Math.round((cBal / supply) * 1000) / 10 : null;
    if (holdingPct !== null && (holdingPct < 0 || holdingPct > 100)) holdingPct = null;
    var launcher = String((report && report.deployPlatform) || "");
    if (!launcher || launcher === "unknown") launcher = "";

    var sigs = Array.isArray(chain.sigs) ? chain.sigs : [];
    var now = Date.now();
    var tx24 = 0, errs = 0, lastMove = null;
    sigs.forEach(function (s) {
      if (!s) return;
      if (num(s.blockTime) !== null) {
        var ms = num(s.blockTime) * 1000;
        if (lastMove === null || ms > lastMove) lastMove = ms;
        if (now - ms <= 86400000) tx24 += 1;
      }
      if (s.err) errs += 1;
    });

    var badge, why = [];
    if (!report) {
      badge = { key: "UNREAD", label: "CREATOR UNREAD", cls: "dev-none" };
      why.push("RugCheck did not answer for this CA, so the creator's launch history is unknown — not clean.");
    } else if (!creator) {
      badge = { key: "UNREAD", label: "CREATOR UNREAD", cls: "dev-none" };
      why.push("RugCheck returned no creator for this CA, so its launch history is unknown — not clean.");
    } else if (prior.length >= 2) {
      badge = { key: "SERIAL", label: "SERIAL DEPLOYER", cls: "dev-serial" };
      why.push(prior.length + " other mints are tied to this creator" + (dead ? " and " + dead + " of them sit under $5K mcap" : "") + ".");
    } else if (prior.length === 1) {
      badge = { key: "REPEAT", label: "REPEAT LAUNCH", cls: "dev-repeat" };
      why.push("One other mint is tied to this creator" + (dead ? " and it sits under $5K mcap" : "") + ".");
    } else if (holdingPct !== null && holdingPct === 0 && !launcher) {
      badge = { key: "CLEAN", label: "CLEAN", cls: "dev-clean" };
      why.push("No other mint is tied to this creator and the dev holds none of the supply.");
    } else {
      badge = { key: "SINGLE", label: "SINGLE LAUNCH", cls: "dev-single" };
      why.push(prior.length ? "" : "RugCheck ties no other mint to this creator — this looks like a first launch.");
    }
    if (holdingPct !== null && holdingPct > 0) why.push("The dev still holds " + holdText(holdingPct) + " of the supply.");
    if (launcher) why.push("Launched through an automated tool (" + launcher + ").");
    if (chain.error) why.push(chain.error + " — creator balance unread.");

    return {
      creator: creator || null,
      creatorShort: creator ? short(creator) : "—",
      creatorTokens: prior,
      priorCount: prior.length,
      deadCount: dead,
      holdingPct: holdingPct,
      balanceSol: num(chain.balanceSol),
      lastMove: lastMove,
      tx24: tx24,
      errs: errs,
      sigs: sigs.length,
      launcher: launcher,
      badge: badge,
      why: why.filter(Boolean).join(" "),
      error: chain.error || null
    };
  }

  function html(d, ctx) {
    ctx = ctx || {};
    if (!d) return '<p class="bm-status">No creator on the free feed for this CA.</p>';
    var priors = d.creatorTokens.slice(0, 4).map(function (t) {
      var when = t.createdAt ? String(t.createdAt).slice(0, 10) : "";
      return '<li><b>' + esc(short(t.mint)) + '</b><span>' + esc(usdShort(t.mcap)) + ' mcap</span><em>' + esc(when) + '</em></li>';
    }).join("");
    var more = d.priorCount > 4 ? '<p class="dev-why">+' + (d.priorCount - 4) + ' more mints on RugCheck</p>' : "";
    return '<div class="dev-top">' +
        '<span class="dev-badge ' + d.badge.cls + '" data-dev-badge>' + esc(d.badge.label) + '</span>' +
        '<span class="scan-sub">creator <b>' + esc(d.creatorShort) + '</b></span>' +
      '</div>' +
      '<div class="dev-grid">' +
        '<div><span>Dev SOL</span><b data-dev-sol>' + esc(solText(d.balanceSol)) + '</b><em>' + (d.error ? esc(d.error) : "public RPC") + '</em></div>' +
        '<div><span>Dev holding</span><b data-dev-hold>' + holdText(d.holdingPct) + '</b><em>creatorBalance ÷ supply</em></div>' +
        '<div><span>Prior launches</span><b data-dev-prior>' + d.priorCount + '</b><em>RugCheck creatorTokens</em></div>' +
        '<div><span>Last move</span><b data-dev-move>' + (d.lastMove ? esc(ago(d.lastMove)) : "—") + '</b><em>' + (d.sigs ? d.sigs + " sigs · " + d.tx24 + " in 24h" : "RPC unread") + '</em></div>' +
      '</div>' +
      (priors ? '<ul class="dev-priors" data-dev-priors>' + priors + '</ul>' : "") +
      more +
      '<p class="dev-why" data-dev-why>' + esc(d.why) + '</p>' +
      '<div class="dev-cta">' +
        (d.creator ? '<a href="https://solscan.io/account/' + esc(d.creator) + '" target="_blank" rel="noopener noreferrer">Solscan the dev</a>' : "") +
        (d.creator ? '<a href="https://solscan.io/account/' + esc(d.creator) + '" target="_blank" rel="noopener noreferrer">Solscan the dev</a>' : "") +
        (d.creator ? '<button type="button" class="wx-mini" data-wx-ray="' + esc(d.creator) + '">🧠 X-Ray the dev</button>' : "") +
        (ctx.ca ? '<a href="https://rugcheck.xyz/tokens/' + esc(ctx.ca) + '" target="_blank" rel="noopener noreferrer">Full RugCheck</a>' : "") +
      '</div>';
  }

  return { analyze: analyze, html: html, solText: solText, short: short };
})();

window.AutoCatRace = (function () {
  "use strict";
  var GATE = 80, FINAL = 95;

  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function usd(v) {
    var n = num(v);
    if (n === null || n <= 0) return "—";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    return "$" + n.toPrecision(3);
  }

  /** Where a copy of the curve stands: 80 gate, 95 final flag, 100 graduate. */
  function status(p) {
    var n = clamp(num(p) || 0, 0, 100);
    if (n >= 100) return { key: "DONE", label: "GRADUATED", cls: "rc-done", toGo: 0 };
    if (n >= FINAL) return { key: "GO", label: "GRADUATE!", cls: "rc-go", toGo: 0 };
    if (n >= 90) return { key: "FINAL", label: "FINAL 5%", cls: "rc-final", toGo: Math.round((100 - n) * 10) / 10 };
    if (n >= GATE) return { key: "WINDOW", label: "IN THE WINDOW", cls: "rc-window", toGo: 0 };
    return { key: "NEXT", label: "APPROACHING", cls: "rc-next", toGo: Math.round((GATE - n) * 10) / 10 };
  }

  function rowHtml(r, i) {
    var p = clamp(num(r && r.progress) || 0, 0, 100);
    var w = p.toFixed(1);
    var st = status(p);
    var sym = esc(r && r.symbol);
    var mint = esc(r && r.mint);
    var tail = p >= 100 ? "graduated"
      : p < GATE ? (GATE - p).toFixed(1) + "% to the gate"
      : (100 - p).toFixed(1) + "% to graduate";
    return '<div class="radar-row race-row" data-scan="' + mint + '" data-race-mint="' + mint + '" role="button" tabindex="0" aria-label="Scan $' + sym + ', ' + w + '% bonded">' +
      '<div class="race-head">' +
        '<span class="radar-rank">' + (i + 1) + '</span>' +
        '<span class="radar-sym"><b>$' + sym + '</b><span>MC ' + usd(r && r.mcap) + ' · 24h ' + usd(r && r.vol24) + '</span></span>' +
        '<span class="race-pct" data-race-pct>' + w + '%</span>' +
        '<span class="race-chip ' + st.cls + '" data-race-chip>' + st.label + '</span>' +
      '</div>' +
      '<div class="race-track" aria-hidden="true">' +
        '<span class="race-zone"></span>' +
        '<i class="race-fill" style="width:' + w + '%"></i>' +
        '<span class="race-runner" style="left:' + w + '%">🏎️</span>' +
        '<span class="race-mark" style="left:' + GATE + '%"></span>' +
        '<span class="race-mark is-final" style="left:' + FINAL + '%"></span>' +
        '<span class="race-mark is-goal" style="left:100%"></span>' +
      '</div>' +
      '<div class="race-scale" aria-hidden="true">' +
        '<span style="left:' + GATE + '%">' + GATE + '</span>' +
        '<span style="left:' + FINAL + '%">' + FINAL + '</span>' +
        '<span class="is-goal" style="left:100%">100</span>' +
      '</div>' +
      '<div class="race-meta"><span>' + (r && r.band ? "bonded" : "next in line") + '</span><span>· ' + tail + '</span>' +
        '<button type="button" class="radar-scan" data-scan="' + mint + '">Scan</button>' +
      '</div>' +
    '</div>';
  }

  return { rowHtml: rowHtml, status: status, GATE: GATE, FINAL: FINAL };
})();
