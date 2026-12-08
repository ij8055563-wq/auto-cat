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
    ASSETS.forEach(function (a) { pos[a.k] = { q: 0, avg: 0 }; });
    return { cash: START, pos: pos, prices: {}, sel: "BTC", amt: "100" };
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
    var got = 0, missed = 0;
    async function one(key, fn) {
      try {
        var v = await fn();
        if (v > 0) { st.prices[key] = v; got += 1; } else throw new Error("bad");
      } catch (e) {
        missed += 1;
      }
    }
    await Promise.all([
      one("BTC", function () { return spot("BTC-USD"); }),
      one("SOL", function () { return spot("SOL-USD"); }),
      one("AUTOCAT", autocatPrice)
    ]);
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

  /* The Hall of Fame below reads the same numbers this arena already shows. */
  window.AutoCatArena = {
    start: START,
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
