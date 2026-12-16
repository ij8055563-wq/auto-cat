/* =====================================================================
   AutoCat — live data for the /scan/ token pages and the scan hub.

   One static page per token carries its own mint in <body data-mint>.
   This file reads free public APIs in the browser (the same ones the
   terminal uses) and paints the market panel and the risk table:

     • DexScreener  /latest/dex/tokens/<mint>   price, volume, liquidity, tape
     • RugCheck     /v1/tokens/<mint>/report    score, flags, authorities, holders

   Nothing here is a signal and nothing here is financial advice: every
   figure is printed with the source that produced it. When a feed fails
   the page says so instead of showing a stale or invented number.
   ===================================================================== */
(function () {
  "use strict";

  var DEX = "https://api.dexscreener.com/latest/dex/tokens/";
  var RUG = "https://api.rugcheck.xyz/v1/tokens/";
  var REFRESH_MS = 60000;
  /* set by initShare on a token page: paintMarket calls it so the share text
     can carry the live price without the share code knowing about the panel */
  var onMarket = null;
  /* Every number the panels last painted, kept for the PNG card. The card is
     built from this same object, so the picture can never disagree with the
     table above it. A feed that did not answer stays null and prints "—". */
  var lastRead = {
    symbol: null, px: null, chg24: null, vol24: null, liq: null, cap: null,
    buys: null, sells: null, risk: null, mintAuth: null, freezeAuth: null,
    holders: null, rugged: null
  };

  /* ---------------- formatting ---------------- */
  function num(n) {
    n = Number(n);
    return isFinite(n) ? n : null;
  }
  function usd(n) {
    n = num(n);
    if (n === null) return "—";
    var a = Math.abs(n);
    if (a >= 1e9) return "$" + trim(n / 1e9, 2) + "B";
    if (a >= 1e6) return "$" + trim(n / 1e6, 2) + "M";
    if (a >= 1e3) return "$" + trim(n / 1e3, 1) + "K";
    return "$" + trim(n, 2);
  }
  function trim(n, d) {
    var s = n.toFixed(d);
    return s.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
  }
  /* fixed(d) but never fewer than `min` decimals: 0.2 -> 0.20, 0.02426 -> 0.0243 */
  function fixmin(n, d, min) {
    var s = n.toFixed(d);
    var dot = s.indexOf(".");
    if (dot === -1) return s;
    var cut = s.length;
    while (cut > dot + 1 + min && s.charAt(cut - 1) === "0") cut--;
    return s.slice(0, cut);
  }
  function price(p) {
    p = num(p);
    if (p === null || p === 0) return "—";
    if (p >= 1000) return "$" + p.toLocaleString("en-US", { maximumFractionDigits: 0 });
    if (p >= 1) return "$" + trim(p, 2);
    if (p >= 0.01) return "$" + fixmin(p, 4, 2);
    if (p >= 0.0001) return "$" + fixmin(p, 6, 4);
    /* very small: keep four significant digits, no exponent soup */
    var s = p.toFixed(12).replace(/0+$/, "");
    var m = s.match(/^0\.(0*)(\d{1,4})/);
    if (m) return "$0." + m[1] + m[2];
    return "$" + s;
  }
  function pct(n) {
    n = num(n);
    if (n === null) return "—";
    return (n > 0 ? "+" : "") + trim(n, 2) + "%";
  }
  function int(n) {
    n = num(n);
    return n === null ? "—" : Math.round(n).toLocaleString("en-US");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(sel, root) { return (root || document).querySelector(sel); }
  function els(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function setText(sel, text) {
    els(sel).forEach(function (n) { n.textContent = text; });
  }
  function setClass(sel, cls) {
    els(sel).forEach(function (n) { n.className = cls; });
  }
  function badge(sel, text, kind) {
    els(sel).forEach(function (n) {
      n.textContent = text;
      n.className = "lv " + kind;
    });
  }

  /* ---------------- network ---------------- */
  function getJson(url, ms) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 12000);
    return fetch(url, {
      headers: { accept: "application/json" },
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (j) {
      clearTimeout(timer);
      return j;
    }, function (e) {
      clearTimeout(timer);
      throw e;
    });
  }

  /* ---------------- market panel ---------------- */
  /* Only a pair whose BASE token is this mint describes this token: the
     token endpoint also returns pools where the mint is the quote side and
     their numbers are the other coin's. A pair more than 5x away from the
     median price of the mint's own pairs is a skewed/mispriced pool, not the
     market (the $CATE scan of 2026-12-15 read a $338.6 price and a $326.42B
     cap from one such pool), so it is dropped instead of printed. */
  function bestPair(pairs, mint) {
    var want = String(mint || "");
    var list = (pairs || []).filter(function (p) {
      return p && p.chainId === "solana" && p.priceUsd && Number(p.liquidity && p.liquidity.usd) > 0 &&
        (!want || String((p.baseToken && p.baseToken.address) || "") === want);
    });
    if (!list.length) return null;
    var px = list.map(function (p) { return Number(p.priceUsd); })
      .filter(function (n) { return isFinite(n) && n > 0; })
      .sort(function (a, b) { return a - b; });
    var median = px.length ? px[Math.floor((px.length - 1) / 2)] : null;
    var sane = list.filter(function (p) {
      var v = Number(p.priceUsd);
      return median === null || (v <= median * 5 && v >= median / 5);
    });
    var pool = sane.length ? sane : list;
    pool.sort(function (a, b) {
      return Number(b.liquidity.usd) - Number(a.liquidity.usd);
    });
    return pool[0] || null;
  }

  function paintMarket(mint, pair, busy) {
    if (!pair) {
      setText("[data-price]", "—");
      setText("[data-price-note]", "no Solana pair with liquidity found");
      return null;
    }
    var px = num(pair.priceUsd);
    var chg = pair.priceChange || {};
    var vol = pair.volume || {};
    var liq = num(pair.liquidity && pair.liquidity.usd);
    var cap = num(pair.marketCap) || num(pair.fdv);
    var tx = (pair.txns && pair.txns.h24) || {};

    setText("[data-price]", price(px));
    var note = (pair.baseToken && pair.baseToken.symbol ? pair.baseToken.symbol : "") +
      " / " + (pair.quoteToken && pair.quoteToken.symbol ? pair.quoteToken.symbol : "") +
      " · " + (pair.dexId || "dex");
    setText("[data-price-note]", note);

    setText("[data-chg24]", pct(chg.h24));
    setClass("[data-chg24]", "chg24 " + (num(chg.h24) > 0 ? "up" : num(chg.h24) < 0 ? "down" : ""));
    setText("[data-chg-note]", "1h " + pct(chg.h1) + " · 6h " + pct(chg.h6));

    setText("[data-vol]", usd(vol.h24));
    setText("[data-vol-note]", "1h " + usd(vol.h1) + " · 6h " + usd(vol.h6));

    setText("[data-liq]", usd(liq));
    setText("[data-cap]", usd(cap));

    var ratio = liq !== null && cap ? (liq / cap) * 100 : null;
    setText("[data-liq-note]", ratio === null ? "pool depth from DexScreener" : trim(ratio, 2) + "% of market cap in the pool");
    setText("[data-cap-note]", pair.marketCap ? "market cap · FDV " + usd(pair.fdv) : "FDV from DexScreener");

    setText("[data-tape]", (tx.buys != null ? int(tx.buys) : "—") + " / " + (tx.sells != null ? int(tx.sells) : "—"));
    setText("[data-tape-note]", tx.buys != null && tx.sells != null
      ? (tx.buys >= tx.sells ? "buys lead on 24h" : "sells lead on 24h") : "24h trades");

    setText("[data-risk-liq]", ratio === null ? "—" : trim(ratio, 2) + "%");
    setText("[data-risk-tape]", tx.buys != null
      ? int(tx.buys) + " buys vs " + int(tx.sells) + " sells"
      : "—");
    if (!busy) setText("[data-updated]", "updated " + new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    if (onMarket) onMarket({ px: px, chg: num(chg.h24) });
    lastRead.symbol = (pair.baseToken && pair.baseToken.symbol) || lastRead.symbol;
    lastRead.px = px;
    lastRead.chg24 = num(chg.h24);
    lastRead.vol24 = num(vol.h24);
    lastRead.liq = liq;
    lastRead.cap = cap;
    lastRead.buys = tx.buys != null ? num(tx.buys) : null;
    lastRead.sells = tx.sells != null ? num(tx.sells) : null;
    return { px: px, chg: num(chg.h24), liq: liq, cap: cap };
  }

  /* ---------------- risk table ---------------- */
  function riskKind(score) {
    if (score === null) return "wait";
    if (score < 20) return "ok";
    if (score < 40) return "warn";
    return "bad";
  }
  function riskWord(score) {
    if (score === null) return "—";
    if (score < 20) return "Low";
    if (score < 40) return "Moderate";
    if (score < 60) return "Elevated";
    return "High";
  }

  function paintRisk(rep) {
    if (!rep || typeof rep !== "object") {
      badge("[data-risk-score]", "unavailable", "wait");
      setText("[data-risk-flags]", "RugCheck did not answer this time — open the terminal scan for a live read.");
      return;
    }
    var score = num(rep.score_normalised);
    badge("[data-risk-score]", riskWord(score) + (score === null ? "" : " " + Math.round(score) + "/100"), riskKind(score));

    var risks = (rep.risks || []).map(function (r) { return r && r.name; }).filter(Boolean);
    var box = el("[data-risk-flags]");
    if (box) {
      if (!risks.length) {
        box.textContent = rep.rugged ? "RugCheck marks this token as rugged." :
          "No flags on RugCheck's current list.";
      } else {
        box.innerHTML = risks.slice(0, 5).map(function (n) {
          return "<span class=\"flagchip\">" + esc(n) + "</span>";
        }).join(" ") + (risks.length > 5 ? " <span class=\"fine\">+" + (risks.length - 5) + " more</span>" : "");
      }
    }

    authority("[data-mint-auth]", rep.mintAuthority);
    authority("[data-freeze-auth]", rep.freezeAuthority);

    setText("[data-holders]", rep.totalHolders ? int(rep.totalHolders) : "—");
    setText("[data-insiders]", rep.graphInsidersDetected != null ? int(rep.graphInsidersDetected) : "—");
    setText("[data-rugged]", rep.rugged === true ? "yes" : "no");
    if (rep.rugged === true) setClass("[data-rugged]", "lv bad");
    else setClass("[data-rugged]", "lv ok");
    lastRead.risk = score;
    lastRead.holders = num(rep.totalHolders);
    lastRead.rugged = rep.rugged === true;
    lastRead.mintAuth = rep.mintAuthority == null ? "revoked" : "open";
    lastRead.freezeAuth = rep.freezeAuthority == null ? "revoked" : "open";
  }

  function authority(sel, v) {
    var node = el(sel);
    if (!node) return;
    if (v === null || v === undefined || v === "") {
      node.textContent = "revoked";
      node.className = "lv ok";
    } else {
      node.textContent = "open";
      node.className = "lv bad";
      node.title = String(v);
    }
  }

  /* ---------------- one-click PNG result card -------------
     The same receipt, as a 1200×630 picture a reader can save and post. Built
     in the tab from `lastRead` (the numbers the panels above already printed),
     drawn on a canvas and never sent anywhere: no upload, no third party, no
     cost. `cardLayout` is pure text, so the tests can read the card without a
     browser; `cardDraw` only paints what layout handed it. */
  /* >>> scan-card-core */
  function cardLayout(d, url) {
    d = d || {};
    var score = num(d.risk);
    var word = score === null ? "not read" :
      score < 20 ? "Low" : score < 40 ? "Moderate" : score < 60 ? "Elevated" : "High";
    return {
      sym: String(d.symbol || "TOKEN").toUpperCase(),
      price: price(d.px),
      chg: pct(d.chg24),
      dir: num(d.chg24) > 0 ? "up" : num(d.chg24) < 0 ? "down" : "flat",
      stats: [
        { k: "VOLUME 24H", v: usd(d.vol24) },
        { k: "LIQUIDITY", v: usd(d.liq) },
        { k: "MARKET CAP", v: usd(d.cap) },
        { k: "24H BUYS / SELLS", v: d.buys == null || d.sells == null ? "—" : int(d.buys) + " / " + int(d.sells) }
      ],
      risk: {
        label: word + (score === null ? "" : " " + Math.round(score) + "/100"),
        kind: score === null ? "wait" : score < 20 ? "ok" : score < 40 ? "warn" : "bad"
      },
      auth: "mint " + (d.mintAuth || "n/a") + " · freeze " + (d.freezeAuth || "n/a") +
        (d.rugged ? " · flagged rugged" : ""),
      holders: d.holders == null ? "holders —" : "holders " + int(d.holders),
      url: String(url || "https://autocatsol.com/scan/").replace(/^https?:\/\//, "").replace(/\/$/, ""),
      date: new Date().toISOString().slice(0, 10),
      tag: "SCAN CARD · FREE PUBLIC DATA"
    };
  }

  function cardFileName(L) {
    return "autocat-scan-" + String((L && L.sym) || "token").toLowerCase().replace(/[^a-z0-9]+/g, "-") +
      "-" + ((L && L.date) || new Date().toISOString().slice(0, 10)) + ".png";
  }

  function cardDraw(ctx, L, W, H) {
    W = W || 1200; H = H || 630;
    var SANS = "ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";
    var MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";
    function rr(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
    function text(s, x, y, size, weight, color, align, font) {
      ctx.font = weight + " " + size + "px " + (font || SANS);
      ctx.fillStyle = color;
      ctx.textAlign = align || "left";
      ctx.fillText(String(s), x, y);
    }
    ctx.textBaseline = "alphabetic";
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#0B0618"); g.addColorStop(0.55, "#0A0716"); g.addColorStop(1, "#071018");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var glow = ctx.createRadialGradient(W * 0.86, 0, 0, W * 0.86, 0, W * 0.62);
    glow.addColorStop(0, "rgba(153,69,255,.32)"); glow.addColorStop(1, "rgba(153,69,255,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    var glow2 = ctx.createRadialGradient(W * 0.08, H, 0, W * 0.08, H, W * 0.5);
    glow2.addColorStop(0, "rgba(20,241,149,.22)"); glow2.addColorStop(1, "rgba(20,241,149,0)");
    ctx.fillStyle = glow2; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(255,255,255,.10)"; ctx.lineWidth = 2;
    rr(1, 1, W - 2, H - 2, 28); ctx.stroke();

    /* head */
    text("AutoCat", 56, 74, 30, 800, "#ffffff");
    text("$AUTOCAT · autocatsol.com", 56 + 128, 74, 17, 700, "#8B84A6", "left", MONO);
    text(L.tag, W - 56, 70, 14, 800, "#6FE7FF", "right", MONO);
    text(L.date, W - 56, 92, 13, 700, "#6E688A", "right", MONO);

    /* symbol + price */
    text("$" + L.sym, 56, 190, 54, 800, "#ffffff");
    text(L.price, 56, 300, 76, 800, "#ffffff", "left", MONO);
    var chgColor = L.dir === "up" ? "#14F195" : L.dir === "down" ? "#FF6B63" : "#A7A0BC";
    text(L.chg + " 24h", 60, 340, 24, 700, chgColor, "left", MONO);

    /* four stat cells */
    L.stats.forEach(function (s, i) {
      var x = 56 + i * 208;
      rr(x, 380, 192, 96, 16);
      ctx.fillStyle = "rgba(255,255,255,.04)"; ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.10)"; ctx.lineWidth = 1.5; ctx.stroke();
      text(s.k, x + 16, 412, 12, 800, "#7E7799", "left", MONO);
      text(s.v, x + 16, 452, 25, 800, "#ffffff", "left", MONO);
    });

    /* risk strip */
    rr(56, 500, W - 112, 74, 18);
    ctx.fillStyle = "rgba(255,255,255,.03)"; ctx.fill();
    ctx.strokeStyle = L.risk.kind === "bad" ? "rgba(255,95,87,.55)" :
      L.risk.kind === "warn" ? "rgba(255,214,110,.5)" :
      L.risk.kind === "ok" ? "rgba(20,241,149,.5)" : "rgba(255,255,255,.14)";
    ctx.lineWidth = 2; ctx.stroke();
    text("RUGCHECK RISK", 80, 528, 12, 800, "#7E7799", "left", MONO);
    text(L.risk.label, 80, 558, 26, 800,
      L.risk.kind === "bad" ? "#FF8B85" : L.risk.kind === "warn" ? "#FFD66E" :
      L.risk.kind === "ok" ? "#14F195" : "#A7A0BC");
    text(L.auth, W - 80, 528, 14, 700, "#B9B2CE", "right", MONO);
    text(L.holders, W - 80, 556, 14, 700, "#8B84A6", "right", MONO);

    /* footer — the honest line, always */
    text(L.url, 56, H - 34, 15, 700, "#7E7799", "left", MONO);
    text("read-only · not financial advice", W - 56, H - 34, 14, 700, "#6E688A", "right", MONO);
  }
  /* <<< scan-card-core */

  /* Draw the card into a real canvas and hand the PNG to the browser's own
     downloader. Returns false when this browser has no canvas at all, so the
     share row can say so instead of doing nothing. */
  function saveCard(url, done) {
    var canvas;
    try {
      canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 630;
    } catch (e) { done(false, null); return; }
    var ctx = canvas.getContext ? canvas.getContext("2d") : null;
    if (!ctx) { done(false, null); return; }
    var L = cardLayout(lastRead, url);
    cardDraw(ctx, L, 1200, 630);
    function handOff(href) {
      var a = document.createElement("a");
      a.href = href;
      a.download = cardFileName(L);
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      done(true, cardFileName(L));
    }
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) { handOff(canvas.toDataURL("image/png")); return; }
        var href = URL.createObjectURL(blob);
        handOff(href);
        setTimeout(function () { URL.revokeObjectURL(href); }, 4000);
      }, "image/png");
    } else {
      handOff(canvas.toDataURL("image/png"));
    }
  }

  /* ---------------- share this scan ----------------
     Two controls under the live panel: an X intent (a plain link, so it
     works with no script at all) and a copy button. The text is a summary
     plus the canonical URL, and it is rebuilt with the live price once the
     feeds answer. Nothing here claims a direction or a return. */
  function canonicalUrl() {
    var link = document.querySelector ? document.querySelector('link[rel="canonical"]') : null;
    if (link && link.href) return link.href;
    if (typeof location !== "undefined" && location && location.origin) return location.origin + location.pathname;
    return "https://autocatsol.com/scan/";
  }

  function shareLine(sym, live) {
    var head = sym || "Solana token";
    if (live && live.px) {
      head += " " + price(live.px);
      if (live.chg !== null && live.chg !== undefined) head += " (" + pct(live.chg) + " 24h)";
    }
    return head + " — free rug check, whale map & sniper read on AutoCat @autocat_ai\n" + canonicalUrl();
  }

  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.left = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
    } else fallback();
  }

  function initShare(sym) {
    var x = el("[data-share-x]");
    var copy = el("[data-copy-link]");
    var note = el("[data-copy-note]");
    if (!x && !copy) return;    var baseNote = note ? note.textContent : "";
    var timer = null;

    function paint(live) {
      var text = shareLine(sym, live);
      if (x) x.setAttribute("href", "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text));
      if (copy) copy.setAttribute("data-copy-text", text);
    }

    function say(msg, kind) {
      if (!note) return;
      note.textContent = msg;
      note.className = "ss-note" + (kind ? " " + kind : "");
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        note.textContent = baseNote;
        note.className = "ss-note";
      }, 4000);
    }

    if (copy) copy.addEventListener("click", function () {
      copyText(copy.getAttribute("data-copy-text") || shareLine(sym, null), function (ok) {
        if (ok) say("Copied — paste it into X, Telegram or Discord.", "ok");
        else say("Copy is blocked in this browser; the link is in the address bar.", "err");
      });
    });

    /* 📸 the result card — added here, once, so all 151 token pages get the
       button from this one script and the page HTML stays byte-identical to
       what tools/build-scan-pages.js writes. It saves a PNG in the tab; the
       picture is the same receipt, so nothing can disagree with the table. */
    if (copy && copy.parentNode && document.createElement) {
      var png = document.createElement("button");
      png.type = "button";
      png.className = "ss-btn ss-png";
      png.setAttribute("data-scan-card", "");
      png.textContent = "📸 Save Result Card (PNG)";
      copy.parentNode.insertBefore(png, copy.nextSibling);
      png.addEventListener("click", function () {
        if (png.disabled) return;
        png.disabled = true;
        saveCard(canonicalUrl(), function (ok, name) {
          png.disabled = false;
          if (ok) say("Saved " + name + " — attach it to the post you are already writing.", "ok");
          else say("This browser cannot draw the card; the share text still works.", "err");
        });
      });
    }

    paint(null);
    onMarket = paint;
  }

  /* ---------------- the page ---------------- */
  function bootToken() {
    var body = document.body;
    var mint = body.getAttribute("data-mint");
    var sym = body.getAttribute("data-symbol") || "token";
    if (!mint) return;
    var busy = false;
    var msg = el("[data-live-msg]");

    function load(manual) {
      if (busy) return;
      busy = true;
      if (msg && manual) { msg.textContent = "Refreshing " + sym + "…"; msg.className = "live-msg"; }
      var dex = getJson(DEX + encodeURIComponent(mint), 12000).catch(function () { return null; });
      var rug = getJson(RUG + encodeURIComponent(mint) + "/report", 14000).catch(function () { return null; });

      Promise.all([dex, rug]).then(function (out) {
        var pair = bestPair(out[0] && out[0].pairs, mint);
        var m = paintMarket(mint, pair, false);
        paintRisk(out[1]);
        if (msg) {
          if (!pair && !out[1]) {
            msg.textContent = "Live feeds are not answering from this browser right now. The terminal scan and the RugCheck link below still work.";
            msg.className = "live-msg err";
          } else if (!pair) {
            msg.textContent = "DexScreener has no liquid Solana pair for this mint at the moment; the risk read below is RugCheck's.";
            msg.className = "live-msg err";
          } else {
            msg.textContent = pair.dexId ? "Live from DexScreener and RugCheck — free public data, refreshed every minute." :
              "Live from DexScreener and RugCheck.";
            msg.className = "live-msg ok";
          }
        }
        busy = false;
      });
    }

    var retry = el("[data-retry]");
    if (retry) retry.addEventListener("click", function () { load(true); });
    initShare(sym);
    load(false);
    setInterval(function () {
      if (document.hidden) return;
      load(false);
    }, REFRESH_MS);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) load(false);
    });
  }

  /* ---------------- hub page ---------------- */
  function bootHub() {
    var cards = els("[data-hub-mint]");
    if (!cards.length) return;
    var mints = cards.map(function (c) { return c.getAttribute("data-hub-mint"); });
    /* DexScreener answers up to 30 addresses per call, so the hub asks in
       batches and paints from everything that came back. */
    function batches(list, size) {
      var out = [];
      for (var i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
      return out;
    }
    function paint(list, minutes) {
      var byMint = {};
      (list || []).forEach(function (p) {
        if (!p || p.chainId !== "solana") return;
        var a = p.baseToken && p.baseToken.address;
        if (!a) return;
        var liq = Number(p.liquidity && p.liquidity.usd) || 0;
        if (!byMint[a] || liq > (byMint[a]._liq || 0)) { p._liq = liq; byMint[a] = p; }
      });
      cards.forEach(function (card) {
        var p = byMint[card.getAttribute("data-hub-mint")];
        var px = el("[data-hub-price]", card);
        var ch = el("[data-hub-chg]", card);
        if (!p) { if (px) px.textContent = "—"; return; }
        if (px) px.textContent = price(p.priceUsd);
        if (ch) {
          var c = num(p.priceChange && p.priceChange.h24);
          ch.textContent = (minutes ? "" : "24h ") + pct(c);
          ch.className = "px " + (c > 0 ? "up" : c < 0 ? "down" : "");
        }
      });
      var upd = el("[data-hub-updated]");
      if (upd) upd.textContent = "prices refreshed " + new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    }
    function load() {
      Promise.all(batches(mints, 24).map(function (group) {
        return getJson(DEX + group.map(encodeURIComponent).join(","), 16000).catch(function () { return null; });
      })).then(function (answers) {
        var pairs = [];
        answers.forEach(function (j) { if (j && j.pairs) pairs = pairs.concat(j.pairs); });
        if (!pairs.length) {
          var upd = el("[data-hub-updated]");
          if (upd) upd.textContent = "live prices are not answering right now — each scan page retries on its own";
          return;
        }
        paint(pairs, false);
      });
    }
    load();
    setInterval(function () { if (!document.hidden) load(); }, REFRESH_MS);
  }

  function boot() {
    if (document.body.hasAttribute("data-hub")) bootHub();
    else bootToken();
  }
  /* exposed for the test suite (and for anyone curious): the card the button
     builds is exactly `layout` fed to `draw`, both pure. */
  if (typeof window !== "undefined") {
    window.AutoCatScanCard = { layout: cardLayout, draw: cardDraw, fileName: cardFileName };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
