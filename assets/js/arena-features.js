/* =====================================================================
   AutoCat — ARENA.

   This file used to sit inline in index.html. On 2026-12-08 it moved out
   so a phone paints the first screen without parsing it: the page loads
   it when its section comes near the viewport (see the LAZY DESKS loader
   at the end of index.html). The code below is unchanged.
   ===================================================================== */
/* =====================================================================
   AutoCat Paper Trading Arena — $10,000 virtual USDC, live BTC / SOL /
   $AUTOCAT prices. 100% front-end: state lives in localStorage, prices
   come from free public APIs (Coinbase, DexScreener, GeckoTerminal).
   ===================================================================== */
(function () {
  "use strict";

  var START = 10000;
  var KEY = "autocat_arena_v1";
  var CA = "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump";
  var TICK_MS = 15000;
  var MAX_TICKS = 40;            /* the mini chart keeps the last 40 ticks   */
  var HIST_GAP_MS = 90000;       /* a longer silence breaks the line        */
  var ASSETS = [
    { k: "BTC", name: "Bitcoin", icon: "₿" },
    { k: "SOL", name: "Solana", icon: "◎" },
    { k: "AUTOCAT", name: "AutoCat", icon: "🐱" }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var root = $("arMarkets");
  if (!root) return;

  /* ----------------------------- state ----------------------------- */

  function blank() {
    var pos = {};
    var hist = {};
    ASSETS.forEach(function (a) { pos[a.k] = { q: 0, avg: 0 }; hist[a.k] = []; });
    return { cash: START, pos: pos, prices: {}, sel: "BTC", amt: "100", hist: hist };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var st = JSON.parse(raw);
      var base = blank();
      if (!st || typeof st !== "object") return base;
      base.cash = isFinite(st.cash) ? Number(st.cash) : START;
      base.prices = st.prices && typeof st.prices === "object" ? st.prices : {};
      base.sel = st.sel && base.pos[st.sel] ? st.sel : "BTC";
      base.amt = st.amt || "100";
      ASSETS.forEach(function (a) {
        var p = st.pos && st.pos[a.k];
        if (p && isFinite(p.q)) base.pos[a.k] = { q: Number(p.q), avg: Number(p.avg) || 0 };
      });
      /* The chart's tick history rides along with the run, so a reload keeps
         the line. A run left closed for more than a tick and a half starts a
         fresh line instead of drawing a straight edge across the silence. */
      ASSETS.forEach(function (a) {
        var rows = st.hist && st.hist[a.k];
        if (!Array.isArray(rows)) return;
        var clean = chartSeries(rows, MAX_TICKS);
        if (clean.length && Date.now() - clean[clean.length - 1].t > HIST_GAP_MS) clean = [];
        base.hist[a.k] = clean.map(function (r) { return [r.t, r.p]; });
      });
      return base;
    } catch (e) {
      return blank();
    }
  }

  var st = load();
  var busy = false;
  var resetArmed = false;

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  }

  /* ---------------------------- formatting -------------------------- */

  function money(v, digits) {
    var n = Number(v);
    if (!isFinite(n)) return "—";
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: digits == null ? 2 : digits, maximumFractionDigits: digits == null ? 2 : digits });
  }
  function price(v) {
    var n = Number(v);
    if (!isFinite(n) || n <= 0) return "—";
    if (n >= 1000) return "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
    if (n >= 1) return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (n >= 0.01) return "$" + n.toFixed(4);
    return "$" + n.toPrecision(3).replace(/0+$/, "").replace(/\.$/, "");
  }
  function qty(v, k) {
    var n = Number(v);
    if (!isFinite(n) || n <= 0) return "0";
    if (k === "AUTOCAT") return Math.round(n).toLocaleString("en-US");
    if (k === "SOL") return n.toFixed(n < 1 ? 4 : 3);
    return n.toFixed(n < 0.01 ? 8 : 4);
  }
  function signed(v) {
    var n = Number(v) || 0;
    return (n >= 0 ? "+" : "−") + money(Math.abs(n)).replace("$", "$");
  }

  function total() {
    var t = st.cash;
    ASSETS.forEach(function (a) {
      var p = Number(st.prices[a.k]) || 0;
      t += st.pos[a.k].q * p;
    });
    return t;
  }

  function rank(pct) {
    if (pct >= 100) return { emoji: "🐋", label: "Whale Cat" };
    if (pct >= 25) return { emoji: "😼", label: "Alpha Cat" };
    if (pct >= 5) return { emoji: "🐈", label: "Alley Trader" };
    return { emoji: "🐱", label: "Stray Cat" };
  }

  /* ----------------------------- prices ---------------------------- */

  async function getJson(url, ms) {
    var ctl = new AbortController();
    var timer = setTimeout(function () { ctl.abort(); }, ms || 8000);
    try {
      var res = await fetch(url, { headers: { accept: "application/json" }, signal: ctl.signal });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function spot(pair) {
    var d = await getJson("https://api.coinbase.com/v2/prices/" + pair + "/spot", 7000);
    var v = Number(d && d.data && d.data.amount);
    if (!(v > 0)) throw new Error("no price");
    return v;
  }

  async function autocatPrice() {
    try {
      var d = await getJson("https://api.dexscreener.com/latest/dex/tokens/" + CA, 8000);
      var pairs = ((d && d.pairs) || []).filter(function (p) { return p.chainId === "solana"; });
      if (pairs.length) {
        pairs.sort(function (a, b) { return (Number(b.liquidity && b.liquidity.usd) || 0) - (Number(a.liquidity && a.liquidity.usd) || 0); });
        var v = Number(pairs[0].priceUsd);
        if (v > 0) return v;
      }
    } catch (e) {}
    var g = await getJson("https://api.geckoterminal.com/api/v2/networks/solana/tokens/" + CA + "/pools?page=1", 8000);
    var pools = (g && g.data) || [];
    if (!pools.length) throw new Error("no pool");
    pools.sort(function (a, b) {
      return (Number(b.attributes && b.attributes.reserve_in_usd) || 0) - (Number(a.attributes && a.attributes.reserve_in_usd) || 0);
    });
    var v2 = Number(pools[0].attributes.base_token_price_usd);
    if (!(v2 > 0)) throw new Error("no price");
    return v2;
  }

  async function refresh(manual) {
    if (busy) return;
    busy = true;
    if (manual) $("arUpdated").textContent = "Refreshing prices…";
    var got = 0, missed = 0, fresh = {};
    async function one(key, fn) {
      try {
        var v = await fn();
        if (v > 0) { st.prices[key] = v; fresh[key] = v; got += 1; } else throw new Error("bad");
      } catch (e) {
        missed += 1;
      }
    }
    await Promise.all([
      one("BTC", function () { return spot("BTC-USD"); }),
      one("SOL", function () { return spot("SOL-USD"); }),
      one("AUTOCAT", autocatPrice)
    ]);
    pushTick(fresh);
    save();
    render();
    var clock = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    var node = $("arUpdated");
    if (got === 0) {
      node.className = "arena-live err";
      node.textContent = "Live prices did not answer — showing the last saved prices.";
    } else {
      node.className = "arena-live";
      node.textContent = "Prices " + clock + " · " + got + "/3 live" + (missed ? " · " + missed + " cached" : "") + " · refresh every 15s";
    }
    busy = false;
  }

  /* ----------------------------- chart ----------------------------- */
  /* One 40-tick mini chart on a single canvas, no library: the price line,
     the area under it, and the player's average entry as a dashed line.
     It repaints only when a refresh, a trade, a pick or a resize changes
     what it shows — there is no animation timer of its own. */

  var CHART_FONT = 'ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace';
  var chartCache = {};

  function setText(node, value) {
    if (!node || chartCache[node.id] === value) return;
    chartCache[node.id] = value;
    node.textContent = value;
  }

  function setClass(node, value) {
    if (node && node.className !== value) node.className = value;
  }

  /* >>> paper-chart-core
     Pure geometry for the mini chart. No DOM and no canvas, so the test
     file cuts this block out and runs it with fixture ticks. */
  function chartSeries(hist, maxTicks) {
    var out = [];
    var arr = Array.isArray(hist) ? hist : [];
    for (var i = 0; i < arr.length; i += 1) {
      var row = arr[i];
      if (!row || row.length < 2) continue;
      var t = Number(row[0]);
      var p = Number(row[1]);
      if (!isFinite(t) || !isFinite(p) || p <= 0) continue;
      out.push({ t: t, p: p });
    }
    return out.slice(-(maxTicks || MAX_TICKS));
  }

  /* Index ranges of unbroken runs. A silence longer than gapMs starts a new
     run, so the line never draws a straight edge over a missing tick. */
  function chartSegments(points, gapMs) {
    var out = [];
    if (!points || !points.length) return out;
    var start = 0;
    for (var i = 1; i < points.length; i += 1) {
      if (points[i].t - points[i - 1].t > gapMs) {
        out.push([start, i - 1]);
        start = i;
      }
    }
    out.push([start, points.length - 1]);
    return out;
  }

  /* The price domain always carries the average entry when a position is
     open, so the dashed line is on screen instead of clipped above or below. */
  function chartDomain(points, avg) {
    var lo = Infinity;
    var hi = -Infinity;
    for (var i = 0; points && i < points.length; i += 1) {
      if (points[i].p < lo) lo = points[i].p;
      if (points[i].p > hi) hi = points[i].p;
    }
    if (avg > 0) {
      if (avg < lo) lo = avg;
      if (avg > hi) hi = avg;
    }
    if (!isFinite(lo) || !isFinite(hi)) return null;
    if (hi === lo) {
      var pad = hi * 0.005 || 1e-9;
      lo -= pad;
      hi += pad;
    }
    var room = (hi - lo) * 0.12;
    return { lo: lo - room, hi: hi + room };
  }

  function chartPoint(i, n, p, box, dom) {
    var innerW = Math.max(1, box.w - box.l - box.r);
    var innerH = Math.max(1, box.h - box.t - box.b);
    var x = n > 1 ? box.l + (innerW * i) / (n - 1) : box.l + innerW / 2;
    var y = box.t + innerH * (1 - (p - dom.lo) / (dom.hi - dom.lo));
    return { x: x, y: y };
  }

  /* The sentence a screen reader gets instead of the picture. */
  function chartSummary(asset, points, avg, lastPrice) {
    if (!points || !points.length) {
      return asset + ": no price ticks yet — the line starts with the next 15 second refresh.";
    }
    var first = points[0].p;
    var move = first > 0 ? ((lastPrice - first) / first) * 100 : 0;
    var txt = asset + " price chart: " + points.length + " ticks, " +
      (move >= 0 ? "up " : "down ") + Math.abs(move).toFixed(1) + "% over the window, last " +
      (lastPrice > 0 ? "$" + lastPrice.toPrecision(4) : "unknown") + ".";
    if (avg > 0 && lastPrice > 0) {
      var vs = ((lastPrice - avg) / avg) * 100;
      txt += " Your average entry is $" + avg.toPrecision(4) + ", " + (vs >= 0 ? "up " : "down ") + Math.abs(vs).toFixed(1) + "% from it.";
    } else {
      txt += " No open position, so there is no average entry line.";
    }
    return txt;
  }
  /* <<< paper-chart-core */

  /* One sample per asset per successful refresh. A feed that did not answer
     adds nothing, so the line never invents a price. */
  function pushTick(fresh, at) {
    var t = at || Date.now();
    ASSETS.forEach(function (a) {
      var v = Number(fresh && fresh[a.k]);
      if (!(v > 0)) return;
      if (!st.hist) st.hist = {};
      var arr = Array.isArray(st.hist[a.k]) ? st.hist[a.k] : (st.hist[a.k] = []);
      var prev = arr.length ? arr[arr.length - 1] : null;
      /* a second refresh inside the same window must not double the tick */
      if (prev && t - prev[0] < TICK_MS && Math.abs(prev[1] - v) <= v * 1e-9) return;
      arr.push([t, v]);
      if (arr.length > MAX_TICKS) arr.splice(0, arr.length - MAX_TICKS);
    });
  }

  function paintChart() {
    var cv = $("arChart");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d");
    if (!ctx) return;

    var k = st.sel;
    var pts = chartSeries(st.hist && st.hist[k], MAX_TICKS);
    var pos = st.pos[k] || { q: 0, avg: 0 };
    var avg = pos.q > 0 ? Number(pos.avg) || 0 : 0;
    var lastP = pts.length ? pts[pts.length - 1].p : (Number(st.prices[k]) || 0);
    var firstP = pts.length ? pts[0].p : 0;
    var movePct = firstP > 0 ? ((lastP - firstP) / firstP) * 100 : 0;

    /* ---- the words around the canvas ---- */
    setText($("arChartSym"), k);
    setText($("arChartWin"), pts.length > 1
      ? "· " + pts.length + " ticks · " + Math.max(1, Math.round((pts[pts.length - 1].t - pts[0].t) / 60000)) + " min"
      : "· collecting ticks");
    setText($("arChartNow"), lastP > 0
      ? price(lastP) + (pts.length > 1 ? " · " + (movePct >= 0 ? "+" : "−") + Math.abs(movePct).toFixed(1) + "%" : "")
      : "—");
    setClass($("arChartNow"), "ac-now" + (pts.length > 1 && movePct > 0.005 ? " up" : pts.length > 1 && movePct < -0.005 ? " down" : ""));
    var entryTxt = $("arChartEntryTxt");
    if (avg > 0) {
      var vs = lastP > 0 ? ((lastP - avg) / avg) * 100 : 0;
      setText(entryTxt, "Avg entry " + price(avg) + " · " + (vs >= 0 ? "+" : "−") + Math.abs(vs).toFixed(1) + "% vs now");
      setClass($("arChartEntry"), "ac-legend " + (vs >= 0 ? "up" : "down"));
    } else {
      setText(entryTxt, "No position yet — buy " + k + " to plot your average entry line");
      setClass($("arChartEntry"), "ac-legend");
    }

    /* ---- canvas size, once per real size change ---- */
    var cssW = Math.round(cv.clientWidth || 0);
    if (!cssW) return;
    var cssH = Math.round(cv.clientHeight || 110);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var pixW = Math.round(cssW * dpr);
    var pixH = Math.round(cssH * dpr);
    if (cv.width !== pixW || cv.height !== pixH) {
      cv.width = pixW;
      cv.height = pixH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    /* the price tag on the right decides how much room the plot gives away */
    ctx.font = "9.5px " + CHART_FONT;
    var tag = lastP > 0 ? price(lastP) : "";
    var tagW = tag ? ctx.measureText(tag).width : 0;
    var box = {
      w: cssW,
      h: cssH,
      l: 4,
      r: Math.min(Math.max(Math.ceil(tagW) + 13, 40), Math.round(cssW * 0.42)),
      t: 11,
      b: 8
    };
    var innerW = Math.max(1, box.w - box.l - box.r);
    var innerH = Math.max(1, box.h - box.t - box.b);

    ctx.fillStyle = "rgba(255,255,255,.055)";
    for (var g = 1; g <= 3; g += 1) {
      ctx.fillRect(box.l, Math.round(box.t + (innerH * g) / 4), innerW, 1);
    }

    var dom = chartDomain(pts, avg);
    if (!dom) {
      ctx.fillStyle = "rgba(167,159,196,.6)";
      ctx.font = "10px " + CHART_FONT;
      ctx.textAlign = "center";
      ctx.fillText("Waiting for the next 15s price tick…", box.l + innerW / 2, box.t + innerH / 2 + 3);
      ctx.textAlign = "left";
      if (!cv.getAttribute("aria-label") || cv.getAttribute("aria-label") !== chartSummary(k, pts, avg, lastP)) {
        cv.setAttribute("aria-label", chartSummary(k, pts, avg, lastP));
      }
      return;
    }

    var up = pts.length < 2 || lastP >= firstP;
    var line = up ? "#14F195" : "#ff7b7b";

    var xy = [];
    for (var i = 0; i < pts.length; i += 1) {
      var point = chartPoint(i, pts.length, pts[i].p, box, dom);
      point.t = pts[i].t;
      xy.push(point);
    }
    var segs = chartSegments(pts, HIST_GAP_MS);
    var floor = box.h - box.b;

    /* ---- the area under the line ---- */
    var grad = ctx.createLinearGradient(0, box.t, 0, floor);
    grad.addColorStop(0, up ? "rgba(20,241,149,.26)" : "rgba(255,123,123,.24)");
    grad.addColorStop(1, up ? "rgba(20,241,149,0)" : "rgba(255,123,123,0)");
    ctx.fillStyle = grad;
    for (var s = 0; s < segs.length; s += 1) {
      var a = segs[s][0];
      var b = segs[s][1];
      if (a === b) continue;
      ctx.beginPath();
      ctx.moveTo(xy[a].x, floor);
      ctx.lineTo(xy[a].x, xy[a].y);
      for (var j = a + 1; j <= b; j += 1) {
        var pv = xy[j - 1];
        var cu = xy[j];
        ctx.quadraticCurveTo(pv.x, pv.y, (pv.x + cu.x) / 2, (pv.y + cu.y) / 2);
      }
      ctx.lineTo(xy[b].x, xy[b].y);
      ctx.lineTo(xy[b].x, floor);
      ctx.closePath();
      ctx.fill();
    }

    /* ---- the average entry line, dashed ---- */
    var avgY = -1;
    if (avg > 0) {
      avgY = box.t + innerH * (1 - (avg - dom.lo) / (dom.hi - dom.lo));
      var winning = lastP >= avg;
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = winning ? "rgba(20,241,149,.8)" : "rgba(255,123,123,.8)";
      ctx.beginPath();
      ctx.moveTo(box.l, avgY);
      ctx.lineTo(box.w - box.r + 5, avgY);
      ctx.stroke();
      ctx.restore();
    }

    /* ---- the neon price line, with a short glow ---- */
    ctx.save();
    ctx.lineWidth = 1.9;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = line;
    ctx.shadowColor = line;
    ctx.shadowBlur = 7;
    for (var s2 = 0; s2 < segs.length; s2 += 1) {
      var a2 = segs[s2][0];
      var b2 = segs[s2][1];
      ctx.beginPath();
      ctx.moveTo(xy[a2].x, xy[a2].y);
      for (var j2 = a2 + 1; j2 <= b2; j2 += 1) {
        var pv2 = xy[j2 - 1];
        var cu2 = xy[j2];
        ctx.quadraticCurveTo(pv2.x, pv2.y, (pv2.x + cu2.x) / 2, (pv2.y + cu2.y) / 2);
      }
      if (b2 > a2) ctx.lineTo(xy[b2].x, xy[b2].y);
      ctx.stroke();
    }
    ctx.restore();

    /* a lone tick still shows as a dot */
    for (var s3 = 0; s3 < segs.length; s3 += 1) {
      if (segs[s3][0] !== segs[s3][1]) continue;
      ctx.fillStyle = line;
      ctx.beginPath();
      ctx.arc(xy[segs[s3][0]].x, xy[segs[s3][0]].y, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    /* ---- the head of the line: dot plus its price ---- */
    var head = xy[xy.length - 1];
    ctx.save();
    ctx.fillStyle = line;
    ctx.shadowColor = line;
    ctx.shadowBlur = 9;
    ctx.beginPath();
    ctx.arc(head.x, head.y, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (tag) {
      ctx.font = "9.5px " + CHART_FONT;
      ctx.fillStyle = line;
      ctx.textAlign = "left";
      ctx.fillText(tag, box.w - box.r + 6, Math.min(Math.max(head.y + 3.2, box.t + 8), floor + 2));
    }

    /* the dashed line names itself when it is not on top of the price tag */
    if (avgY >= 0 && (!tag || Math.abs(avgY - head.y) > 10)) {
      ctx.font = "8.5px " + CHART_FONT;
      ctx.fillStyle = lastP >= avg ? "rgba(20,241,149,.9)" : "rgba(255,123,123,.9)";
      ctx.textAlign = "left";
      ctx.fillText("AVG", box.w - box.r + 7, Math.min(Math.max(avgY + 3, box.t + 7), floor));
    }

    var summary = chartSummary(k, pts, avg, lastP);
    if (cv.getAttribute("aria-label") !== summary) cv.setAttribute("aria-label", summary);
  }

  /* ----------------------------- render ---------------------------- */

  function render() {
    var t = total();
    var pnl = t - START;
    var pct = (pnl / START) * 100;
    var r = rank(pct);

    $("arTotal").textContent = money(t);
    var pnlNode = $("arPnl");
    pnlNode.className = pnl > 0.005 ? "up" : pnl < -0.005 ? "down" : "";
    pnlNode.textContent = (pnl >= 0 ? "+" : "−") + money(Math.abs(pnl)) + " · " + (pct >= 0 ? "+" : "−") + Math.abs(pct).toFixed(1) + "% since start";
    $("arRank").textContent = r.emoji + " " + r.label;

    root.innerHTML = ASSETS.map(function (a) {
      var p = Number(st.prices[a.k]) || 0;
      var held = st.pos[a.k].q;
      var on = st.sel === a.k;
      return '<button type="button" class="mkt' + (on ? " is-on" : "") + '" data-asset="' + a.k + '" aria-pressed="' + on + '">' +
        '<span class="m-pick">✓ Picked</span>' +
        '<span class="m-top"><span>' + a.icon + " " + a.k + '</span><span class="m-qty">' + (held > 0 ? qty(held, a.k) : "—") + '</span></span>' +
        '<span class="m-price">' + price(p) + '</span>' +
        '<span class="m-sub">' + a.name + (held > 0 && p > 0 ? " · " + money(held * p) : "") + '</span>' +
        '</button>';
    }).join("");

    Array.prototype.forEach.call(document.querySelectorAll("#arAmounts button"), function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-amt") === String(st.amt));
    });

    /* Step 3: the buttons always name the coin that is actually picked, and the
       sell side shows what that coin is worth right now. */
    var heldNow = st.pos[st.sel].q;
    var priceNow = Number(st.prices[st.sel]) || 0;
    var broke = st.cash < 1;
    var buyLabel = "Buy " + st.sel + (st.amt === "max" ? " · MAX" : " · $" + Number(st.amt).toLocaleString("en-US"));
    var buyNode = $("arBuy");
    buyNode.textContent = buyLabel;
    buyNode.disabled = broke;
    buyNode.title = broke ? "Out of cash — reset to $10,000 to keep playing" : "";
    var sellNode = $("arSell");
    sellNode.textContent = heldNow > 0 && priceNow > 0
      ? "Sell All " + st.sel + " · " + money(heldNow * priceNow, 0)
      : "Sell All " + st.sel;
    sellNode.disabled = !(heldNow > 0);
    sellNode.title = heldNow > 0 ? "" : "You do not hold any " + st.sel + " yet";

    var holds = ASSETS.filter(function (a) { return st.pos[a.k].q > 0; });
    var box = $("arHoldings");
    box.innerHTML = holds.length
      ? holds.map(function (a) {
          var pos = st.pos[a.k];
          var p = Number(st.prices[a.k]) || 0;
          var val = pos.q * p;
          var cost = pos.q * pos.avg;
          var gain = cost > 0 ? ((val - cost) / cost) * 100 : 0;
          return '<div class="hold"><span class="h-l">' + a.icon + " " + a.k + " · " + qty(pos.q, a.k) + '</span>' +
            '<span class="h-r"><span>' + money(val) + '</span><span>avg ' + price(pos.avg) + '</span>' +
            '<span class="' + (gain >= 0 ? "h-up" : "h-down") + '">' + (gain >= 0 ? "+" : "−") + Math.abs(gain).toFixed(1) + '%</span></span></div>';
        }).join("")
      : '<p class="arena-empty">No positions yet — ① pick a coin, ② pick an amount, ③ hit Buy. Your $10,000 is all cash.</p>';

    /* Only a real dead end gets a warning, not a permanent line on the page. */
    var notice = $("arNotice");
    if (broke) {
      notice.hidden = false;
      notice.innerHTML = '<span class="ni" aria-hidden="true">💸</span><span><b>Your virtual cash is used up (' + money(st.cash) + ' left).</b> Tap <b>Reset to $10,000</b> at the top to start a fresh run.' +
        (holds.length ? '<span class="nt">Tip: Select your coin &amp; click Sell to turn it back into cash!</span>' : '') +
        '</span>';
    } else {
      notice.hidden = true;
      notice.innerHTML = "";
    }

    var text = "I turned " + money(START, 0) + " into " + money(t, 0) + " (" + (pct >= 0 ? "+" : "−") + Math.abs(pct).toFixed(1) + "%) in the AutoCat Paper Trading Arena " + r.emoji + " " + r.label + ". BTC / SOL / $AUTOCAT at live prices, zero risk. Try it free: https://autocatsol.com #AUTOCAT #Solana";
    $("arShare").setAttribute("href", "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text));

    /* the mini chart reads exactly the state this render just wrote */
    paintChart();
  }

  function flash(msg) {
    var node = $("arUpdated");
    node.className = "arena-live err";
    node.textContent = msg;
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { node.className = "arena-live"; }, 3200);
  }

  /* ----------------------------- actions --------------------------- */

  root.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-asset]");
    if (!btn) return;
    st.sel = btn.getAttribute("data-asset");
    save();
    render();
  });

  $("arAmounts").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-amt]");
    if (!btn) return;
    st.amt = btn.getAttribute("data-amt");
    save();
    render();
  });

  $("arBuy").addEventListener("click", function () {
    var p = Number(st.prices[st.sel]) || 0;
    if (!(p > 0)) return flash("No price for " + st.sel + " yet — tap Refresh prices.");
    var want = st.amt === "max" ? st.cash : Number(st.amt);
    var amt = Math.min(want, st.cash);
    if (!(amt >= 1)) return flash("Out of cash — reset the arena to start again.");
    var pos = st.pos[st.sel];
    pos.avg = (pos.avg * pos.q + amt) / (pos.q + amt / p);
    pos.q += amt / p;
    st.cash -= amt;
    save();
    render();
    flash("Bought " + money(amt) + " of " + st.sel + " at " + price(p) + " 🐱");
  });

  $("arSell").addEventListener("click", function () {
    var pos = st.pos[st.sel];
    var p = Number(st.prices[st.sel]) || 0;
    if (!(pos.q > 0)) return flash("No " + st.sel + " to sell yet.");
    if (!(p > 0)) return flash("No price for " + st.sel + " — tap Refresh prices.");
    var got = pos.q * p;
    st.cash += got;
    pos.q = 0;
    pos.avg = 0;
    save();
    render();
    flash("Sold " + money(got) + " of " + st.sel + " at " + price(p) + " 🐱");
  });

  $("arReset").addEventListener("click", function () {
    var btn = $("arReset");
    if (!resetArmed) {
      resetArmed = true;
      btn.classList.add("armed");
      btn.textContent = "Tap again to reset";
      setTimeout(function () {
        resetArmed = false;
        btn.classList.remove("armed");
        btn.textContent = "Reset to $10,000";
      }, 4000);
      return;
    }
    resetArmed = false;
    btn.classList.remove("armed");
    btn.textContent = "Reset to $10,000";
    st = blank();
    save();
    render();
    flash("Fresh $10,000 — go make the cat proud.");
  });

  $("arRefresh").addEventListener("click", function () { refresh(true); });

  render();
  refresh(true);
  setInterval(function () { if (!document.hidden) refresh(); }, TICK_MS);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) refresh(); });
  window.addEventListener("resize", paintChart, { passive: true });
  if (window.ResizeObserver) {
    try { new ResizeObserver(paintChart).observe($("arChart")); } catch (e) { /* older browsers keep the resize listener */ }
  }

  /* The Hall of Fame below reads the same numbers this arena already shows. */
  window.AutoCatArena = {
    start: START,
    paint: paintChart,
    snapshot: function () {
      var t = total();
      var pctChange = ((t - START) / START) * 100;
      var positions = ASSETS.map(function (a) {
        var p = Number(st.prices[a.k]) || 0;
        var pos = st.pos[a.k];
        var val = pos.q * p;
        return {
          k: a.k,
          qty: pos.q,
          avg: pos.avg,
          value: Math.round(val * 100) / 100,
          gainPct: pos.avg > 0 && p > 0 ? ((p - pos.avg) / pos.avg) * 100 : null
        };
      }).filter(function (p) { return p.qty > 0 && p.value > 0; });
      return {
        equity: Math.round(t * 100) / 100,
        start: START,
        roiPct: Math.round(pctChange * 100) / 100,
        rank: rank(pctChange),
        cash: Math.round(st.cash * 100) / 100,
        positions: positions
      };
    }
  };
})();
