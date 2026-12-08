/* =====================================================================
   AutoCat — THE LIVE 5 PANELS.

   This file used to sit inline in index.html. On 2026-12-08 it moved out
   so a phone paints the first screen without parsing it: the page loads
   it when its section comes near the viewport (see the LAZY DESKS loader
   at the end of index.html). The code below is unchanged.
   ===================================================================== */
/* =====================================================================
   Live 5.0 panels — the DOM half of the smart money tape, the gem finder,
   the wallet risk / dust audit and the two 📸 card buttons.

   Every panel reads a free public feed and prints its own reason when that
   feed does not answer; none of them fills a hole with a guess.
   ===================================================================== */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  var BOT = "https://t.me/autocat_sol_ai_bot";
  var TOKEN_PROGRAM = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";
  var TOKEN_2022 = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
  /* A whale can hold 1,000+ token accounts. The audit reads the largest 40
     mints and says what it left out, instead of firing 1,000 API calls. */
  var MAX_TOKENS = 40;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function usd(v) {
    var n = num(v);
    if (n === null) return "—";
    var a = Math.abs(n);
    if (a >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
    if (a >= 1e3) return "$" + (n / 1e3).toFixed(1) + "K";
    if (a >= 1) return "$" + n.toFixed(2);
    return "$" + n.toPrecision(2);
  }
  function short(a) {
    var s = String(a || "");
    return s.length > 14 ? s.slice(0, 4) + "…" + s.slice(-4) : s;
  }
  function clock() {
    return new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  function setMsg(el, text, err) {
    if (!el) return;
    el.textContent = text;
    el.className = "scan-msg" + (err ? " err" : "");
  }
  function toast(text) {
    var t = $("toast");
    if (!t) return;
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }
  async function getJson(url, ms) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, ms || 9000);
    try {
      var res = await fetch(url, { headers: { accept: "application/json" }, signal: ctl ? ctl.signal : undefined });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  /* ================= 1. 📡 Smart Money Watchlist ================= */
  var smForm = $("smForm");
  var smInput = $("smInput");
  var smOut = $("smOut");
  var smMsg = $("smMsg");
  var smPresets = $("smPresets");
  var smToken = 0;

  function smSkeleton(addr) {
    return '<div class="scan-card"><div class="scan-head"><b>' + esc(short(addr)) + '</b><span class="wx-grade">reading…</span></div>' +
      '<p class="scan-sub" style="margin:8px 0 0">Public RPC: the last signatures, then every swap parsed from its own transaction.</p></div>';
  }

  async function readSwaps(addr) {
    var chain = window.AutoCatChain;
    if (!chain) throw new Error("rpc module missing");
    var sigs = await chain.call("getSignaturesForAddress", [addr, { limit: 12 }], 9000);
    if (!Array.isArray(sigs) || !sigs.length) return { sigs: [], records: [], mints: [] };
    var picks = sigs.slice(0, 8);
    var records = [];
    for (var i = 0; i < picks.length; i += 4) {
      var batch = picks.slice(i, i + 4);
      var got = await Promise.all(batch.map(function (s) {
        return chain.call("getTransaction", [s.signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 2, commitment: "confirmed" }], 9000)
          .then(function (tx) { return window.AutoCatSmartMoney.record(s.signature, s.blockTime, tx, addr); })
          .catch(function () { return { sig: s.signature, blockTime: s.blockTime, side: "unread", legs: [], solDelta: null }; });
      }));
      records = records.concat(got);
    }
    records.forEach(function (r) {
      (r.legs || []).sort(function (a, b) { return b.delta - a.delta; });
    });
    var mints = [];
    records.forEach(function (r) {
      (r.legs || []).forEach(function (l) { if (mints.indexOf(l.mint) < 0) mints.push(l.mint); });
    });
    return { sigs: sigs, records: records, mints: mints };
  }

  /* Symbols + prices for the traded mints: Jupiter's index first (one call),
     DexScreener for whatever it does not know. */
  async function namesFor(mints) {
    var names = {};
    if (!mints.length) return names;
    try {
      var j = await getJson("https://lite-api.jup.ag/tokens/v2/search?query=" + encodeURIComponent(mints.slice(0, 20).join(",")), 9000);
      (Array.isArray(j) ? j : []).forEach(function (t) {
        if (t && t.id) names[t.id] = { symbol: t.symbol || null, price: num(t.usdPrice) };
      });
    } catch (e) { /* DexScreener below still names what it can */ }
    var missing = mints.filter(function (m) { return !names[m]; });
    if (missing.length) {
      try {
        var d = await getJson("https://api.dexscreener.com/latest/dex/tokens/" + missing.slice(0, 20).join(","), 9000);
        ((d && d.pairs) || []).forEach(function (p) {
          if (!p || p.chainId !== "solana" || !p.baseToken || !p.baseToken.address) return;
          var m = p.baseToken.address;
          if (names[m]) return;
          names[m] = { symbol: p.baseToken.symbol || null, price: num(p.priceUsd) };
        });
      } catch (e2) { /* the mint stays in short form */ }
    }
    return names;
  }

  async function watch(addr) {
    addr = String(addr || "").trim();
    if (!BASE58.test(addr)) {
      setMsg(smMsg, "That is not a Solana wallet address — 32 to 44 base58 characters.", true);
      return;
    }
    var token = ++smToken;
    setMsg(smMsg, "Reading the last signatures from the public RPC…");
    if (smOut) smOut.innerHTML = smSkeleton(addr);
    var got;
    try {
      got = await readSwaps(addr);
    } catch (e) {
      if (token !== smToken) return;
      var why = e && /429|limit/i.test(e.message || "") ? "the free RPC is rate-limiting this browser" : "the public RPC did not answer";
      if (smOut) {
        smOut.innerHTML = '<div class="scan-card"><div class="scan-head"><b>Could not read the wallet</b></div>' +
          '<p class="scan-sub" style="margin:8px 0 0">' + esc(why) + ' — no timeline is invented here.</p>' +
          '<div class="scan-cta"><a href="' + BOT + '?text=' + encodeURIComponent("/wallet " + addr) + '" target="_blank" rel="noopener noreferrer">👁 Open /wallet in the bot</a></div></div>';
      }
      setMsg(smMsg, why + " · the bot reads the same wallet server-side", true);
      return;
    }
    if (token !== smToken) return;
    if (!got.sigs.length) {
      if (smOut) {
        smOut.innerHTML = '<div class="scan-card"><div class="scan-head"><b>No history</b></div>' +
          '<p class="scan-sub" style="margin:8px 0 0">The public RPC returned no transaction for this address — a brand-new wallet, or not a wallet at all.</p></div>';
      }
      setMsg(smMsg, "Public RPC returned no history for this address.", true);
      return;
    }
    var names = await namesFor(got.mints);
    if (token !== smToken) return;
    var buys = 0, sells = 0, unread = 0, swaps = 0;
    got.records.forEach(function (r) {
      if (r.side === "buy") buys += 1;
      else if (r.side === "sell") sells += 1;
      else if (r.side === "swap") swaps += 1;
      else if (r.side === "unread") unread += 1;
    });
    var head = buys > 0 && sells === 0 ? "accumulating" : sells > 0 && buys === 0 ? "selling" : buys + sells + swaps > 0 ? "trading" : "quiet";
    if (smOut) {
      smOut.innerHTML = '<div class="scan-card">' +
        '<div class="scan-head"><b>' + esc(short(addr)) + '</b><span class="wx-grade">' + esc(head) + '</span></div>' +
        '<div class="sm-sum">' +
          '<span><b>' + got.records.length + '</b> of ' + got.sigs.length + ' txs read</span>' +
          '<span><b>' + buys + '</b> ' + (buys === 1 ? "buy" : "buys") + '</span>' +
          '<span><b>' + sells + '</b> ' + (sells === 1 ? "sell" : "sells") + '</span>' +
          (swaps ? '<span><b>' + swaps + '</b> ' + (swaps === 1 ? "swap" : "swaps") + '</span>' : "") +
          (unread ? '<span><b>' + unread + '</b> unreadable</span>' : "") +
          '<span>' + esc(clock()) + '</span>' +
        '</div>' +
        '<div class="sm-list">' + got.records.map(function (r) { return window.AutoCatSmartMoney.rowHtml(r, names); }).join("") + '</div>' +
        '<div class="scan-cta">' +
          '<a href="https://solscan.io/account/' + esc(addr) + '" target="_blank" rel="noopener noreferrer">Solscan wallet</a>' +
          '<a href="' + BOT + '?text=' + encodeURIComponent("/wallet " + addr) + '" target="_blank" rel="noopener noreferrer">👁 /wallet in the bot</a>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-sm-refresh>↻ Refresh</button>' +
        '</div>' +
        '<p class="scan-sub" style="margin-top:10px">getSignaturesForAddress + getTransaction(jsonParsed) · read-only</p>' +
      '</div>';
    }
    setMsg(smMsg, "Read " + got.records.length + " transactions of the last " + got.sigs.length + " signatures · read-only, nothing signed");
  }

  function markSm(addr) {
    if (!smPresets) return;
    Array.prototype.forEach.call(smPresets.querySelectorAll("[data-sm]"), function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-sm") === addr);
    });
  }

  if (smPresets) {
    smPresets.addEventListener("click", function (e) {
      var b = e.target.closest("[data-sm]");
      if (!b) return;
      var addr = b.getAttribute("data-sm");
      if (smInput) smInput.value = addr;
      markSm(addr);
      watch(addr);
    });
  }
  if (smForm) {
    smForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var addr = smInput ? smInput.value.trim() : "";
      markSm(addr);
      watch(addr);
    });
  }
  if (smOut) {
    smOut.addEventListener("click", function (e) {
      var r = e.target.closest("[data-sm-refresh]");
      if (!r) return;
      watch(smInput && smInput.value ? smInput.value : "");
    });
  }

  /* ================= 2. 💎 Post-Graduation Gem Finder ================= */
  var gemOut = $("gemOut");
  var gemMsg = $("gemMsg");
  var gemBtn = $("gemRefresh");
  var gemBusy = false;

  async function loadGems() {
    if (gemBusy) return;
    gemBusy = true;
    if (gemBtn) gemBtn.disabled = true;
    setMsg(gemMsg, "Reading DexScreener + GeckoTerminal…");
    if (gemOut) gemOut.innerHTML = '<p class="radar-msg">Reading the graduated pools…</p>';
    var jobs = await Promise.allSettled([
      getJson("https://api.dexscreener.com/latest/dex/search?q=pumpswap", 11000),
      getJson("https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?page=1&duration=1h", 11000),
      getJson("https://api.geckoterminal.com/api/v2/networks/solana/trending_pools?page=2&duration=1h", 11000),
      getJson("https://api.geckoterminal.com/api/v2/networks/solana/dexes/pumpswap/pools?page=1&sort=h24_volume_usd_desc", 11000)
    ]);
    var list = [];
    var feeds = 0;
    if (jobs[0].status === "fulfilled" && jobs[0].value) {
      var dexRows = window.AutoCatGems.fromDex(jobs[0].value.pairs);
      if (dexRows.length) feeds += 1;
      list = list.concat(dexRows);
    }
    [1, 2, 3].forEach(function (i) {
      if (jobs[i].status === "fulfilled" && jobs[i].value) {
        var rows = window.AutoCatGems.fromGecko(jobs[i].value.data);
        if (rows.length) feeds += 1;
        list = list.concat(rows);
      }
    });
    gemBusy = false;
    if (gemBtn) gemBtn.disabled = false;
    var now = Date.now();
    var all = window.AutoCatGems.merge(list);
    if (!list.length) {
      if (gemOut) gemOut.innerHTML = '<p class="radar-msg">DexScreener and GeckoTerminal both refused this browser just now — nothing is listed rather than a made-up list.</p>' +
        '<div class="radar-actions"><button type="button" data-gem-retry>↻ Try again</button></div>';
      setMsg(gemMsg, "No gem list: the free feeds did not answer.", true);
      return;
    }
    var picked = window.AutoCatGems.pick(list, now);
    if (!picked.length) {
      var miss = window.AutoCatGems.nearMiss(list, now);
      if (gemOut) {
        gemOut.innerHTML = '<p class="radar-msg">' + all.length + ' graduated pools read — none passed all four filters right now.</p>' +
          (miss ? '<div class="gem-row"><div class="gem-rank">—</div><div class="gem-main"><b>$' + esc(miss.row.symbol) + '</b>' +
            '<span>MC ' + usd(miss.row.mcap) + ' · Liq ' + usd(miss.row.liq) + ' · ' + esc(miss.row.dex) + '</span>' +
            '<i>closest miss: ' + esc(miss.why) + '</i></div></div>' : "") +
          '<div class="radar-actions"><button type="button" data-gem-retry>↻ Re-scan</button></div>';
      }
      setMsg(gemMsg, all.length + " pools read · 0 passed the filter · " + clock());
      return;
    }
    if (gemOut) {
      gemOut.innerHTML = picked.map(function (c, i) { return window.AutoCatGems.rowHtml(c, i); }).join("") +
        '<p class="gem-note">' + picked.length + ' of ' + all.length + ' graduated pools passed · ' + feeds + ' of 4 feeds answered · read at ' + clock() + '</p>';
    }
    setMsg(gemMsg, picked.length + " gems from " + all.length + " graduated pools · DexScreener + GeckoTerminal · " + clock());
  }

  if (gemBtn) gemBtn.addEventListener("click", loadGems);
  if (gemOut) {
    gemOut.addEventListener("click", function (e) {
      var retry = e.target.closest("[data-gem-retry]");
      if (retry) { loadGems(); return; }
      var btn = e.target.closest("[data-scan]");
      if (!btn) return;
      var mint = btn.getAttribute("data-scan");
      if (!mint) return;
      var input = $("scanInput");
      if (input) input.value = mint;
      if (typeof window.AutoCatScan === "function") window.AutoCatScan(mint);
      var panel = $("scanPanel");
      if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ================= 3. 🛡️ Wallet Risk & Dust Audit ================= */
  var auditForm = $("auditForm");
  var auditInput = $("auditInput");
  var auditOut = $("auditOut");
  var auditMsg = $("auditMsg");
  var auditToken = 0;

  /* Token accounts first from the RPC the brief names; when that node refuses
     the indexed read, Jupiter's holdings index answers with the same facts. */
  async function readAccounts(addr) {
    var chain = window.AutoCatChain;
    var out = { accounts: [], via: null, note: "" };
    if (chain) {
      try {
        var jobs = await Promise.all([
          chain.call("getTokenAccountsByOwner", [addr, { programId: TOKEN_PROGRAM }, { encoding: "jsonParsed" }], 9000),
          chain.call("getTokenAccountsByOwner", [addr, { programId: TOKEN_2022 }, { encoding: "jsonParsed" }], 9000)
        ]);
        jobs.forEach(function (j) {
          out.accounts = out.accounts.concat(window.AutoCatDust.accountsFromRpc((j && j.value) || []));
        });
        out.via = "public RPC getTokenAccountsByOwner";
        return out;
      } catch (e) {
        out.note = e && /personal token|indexed|blocked|not allowed|403|-32602/i.test(e.message || "")
          ? "the free RPC now wants a personal token for indexed reads (HTTP 403)"
          : "the public RPC refused the indexed read";
      }
    }
    try {
      var h = await getJson("https://lite-api.jup.ag/ultra/v1/holdings/" + addr, 10000);
      out.accounts = window.AutoCatDust.accountsFromHoldings(h || {});
      out.via = "Jupiter holdings index";
      return out;
    } catch (e2) {
      out.note += " · Jupiter's index did not answer either";
    }
    return out;
  }

  /* Per-mint intel: Jupiter knows the authorities, the holders and the
     liquidity; DexScreener fills in tokens Jupiter has not indexed. */
  async function intelFor(mints) {
    var intel = {};
    var sources = [];
    if (!mints.length) return { intel: intel, sources: sources };
    var chunks = [];
    for (var i = 0; i < mints.length; i += 20) chunks.push(mints.slice(i, i + 20));
    var jupOk = false;
    for (var c = 0; c < chunks.length; c += 1) {
      try {
        var j = await getJson("https://lite-api.jup.ag/tokens/v2/search?query=" + encodeURIComponent(chunks[c].join(",")), 10000);
        (Array.isArray(j) ? j : []).forEach(function (t) {
          if (!t || !t.id) return;
          var au = t.audit || {};
          intel[t.id] = {
            symbol: t.symbol || null,
            price: num(t.usdPrice),
            liquidity: num(t.liquidity),
            holders: num(t.holderCount),
            top10: num(au.topHoldersPercentage),
            mintAuthDisabled: au.mintAuthorityDisabled === undefined ? null : !!au.mintAuthorityDisabled,
            freezeAuthDisabled: au.freezeAuthorityDisabled === undefined ? null : !!au.freezeAuthorityDisabled,
            organic: num(t.organicScore),
            verified: t.isVerified === undefined ? null : !!t.isVerified
          };
        });
        jupOk = true;
      } catch (e) { /* the DexScreener pass below still prices what it can */ }
    }
    if (jupOk) sources.push("Jupiter token index");
    var missing = mints.filter(function (m) { return !intel[m]; });
    if (missing.length) {
      for (var k = 0; k < missing.length; k += 20) {
        var part = missing.slice(k, k + 20);
        try {
          var d = await getJson("https://api.dexscreener.com/latest/dex/tokens/" + part.join(","), 10000);
          var best = {};
          ((d && d.pairs) || []).forEach(function (p) {
            if (!p || p.chainId !== "solana" || !p.baseToken || !p.baseToken.address) return;
            var m = p.baseToken.address;
            var liq = num(p.liquidity && p.liquidity.usd) || 0;
            if (!best[m] || liq > best[m].liq) best[m] = { liq: liq, price: num(p.priceUsd), symbol: p.baseToken.symbol || null };
          });
          Object.keys(best).forEach(function (m) {
            intel[m] = {
              symbol: best[m].symbol,
              price: best[m].price,
              liquidity: best[m].liq,
              holders: null,
              top10: null,
              mintAuthDisabled: null,
              freezeAuthDisabled: null,
              organic: null,
              verified: null
            };
          });
          if (Object.keys(best).length) sources.push("DexScreener");
        } catch (e2) { /* that token stays NO MARKET FOUND */ }
      }
    }
    return { intel: intel, sources: sources };
  }

  function auditSkeleton(addr) {
    return '<div class="scan-card"><div class="scan-head"><b>' + esc(short(addr)) + '</b><span class="wx-grade">auditing…</span></div>' +
      '<p class="scan-sub" style="margin:8px 0 0">Token accounts (Token + Token-2022), then each mint and its market.</p></div>';
  }

  async function auditWallet(addr) {
    addr = String(addr || "").trim();
    if (!BASE58.test(addr)) {
      setMsg(auditMsg, "That is not a Solana wallet address — 32 to 44 base58 characters.", true);
      return;
    }
    var token = ++auditToken;
    setMsg(auditMsg, "Reading the token accounts…");
    if (auditOut) auditOut.innerHTML = auditSkeleton(addr);
    var acc = await readAccounts(addr);
    if (token !== auditToken) return;
    if (!acc.accounts.length) {
      if (auditOut) {
        auditOut.innerHTML = '<div class="scan-card"><div class="scan-head"><b>No readable token account</b></div>' +
          '<p class="scan-sub" style="margin:8px 0 0">' + esc(acc.note || "this wallet holds no SPL token account, or every free read was refused") + '.</p>' +
          '<div class="scan-cta"><a href="' + BOT + '?text=' + encodeURIComponent("/wallet " + addr) + '" target="_blank" rel="noopener noreferrer">👁 /wallet in the bot</a>' +
          '<a href="https://solscan.io/account/' + esc(addr) + '" target="_blank" rel="noopener noreferrer">Solscan</a></div></div>';
      }
      setMsg(auditMsg, (acc.note || "no token account read") + " · nothing invented", true);
      return;
    }
    setMsg(auditMsg, acc.accounts.length + " token accounts read · checking the largest " + MAX_TOKENS + " mints…");
    var byMint = {};
    acc.accounts.forEach(function (a) {
      var g = byMint[a.mint] || (byMint[a.mint] = { mint: a.mint, amount: 0, list: [] });
      g.amount += a.amount || 0;
      g.list.push(a);
    });
    var groups = Object.keys(byMint).map(function (m) { return byMint[m]; });
    groups.sort(function (a, b) {
      var an = a.amount > 0 ? 1 : 0, bn = b.amount > 0 ? 1 : 0;
      if (an !== bn) return bn - an;
      return b.list.length - a.list.length;
    });
    var shownGroups = groups.slice(0, MAX_TOKENS);
    var omittedGroups = groups.slice(MAX_TOKENS);
    var omittedZero = omittedGroups.filter(function (g) { return !(g.amount > 0); }).length;
    var shownAccounts = [];
    shownGroups.forEach(function (g) { shownAccounts = shownAccounts.concat(g.list); });
    var mints = shownGroups.map(function (g) { return g.mint; });
    var got = await intelFor(mints);
    if (token !== auditToken) return;

    /* Mint accounts on chain give the authorities even when no index knows
       the token: one getMultipleAccounts call, parsed. */
    var chain = window.AutoCatChain;
    var chainNote = "";
    if (chain) {
      try {
        for (var i = 0; i < mints.length; i += 100) {
          var part = mints.slice(i, i + 100);
          var res = await chain.call("getMultipleAccounts", [part, { encoding: "jsonParsed" }], 12000);
          var vals = (res && res.value) || [];
          vals.forEach(function (v, idx) {
            var mint = part[idx];
            var info = v && v.data && v.data.parsed && v.data.parsed.info;
            if (!info) return;
            var cur = got.intel[mint] || { symbol: null, price: null, liquidity: null, holders: null, top10: null };
            cur.mintAuthorityOnChain = !!info.mintAuthority;
            cur.freezeAuthorityOnChain = !!info.freezeAuthority;
            cur.decimals = num(info.decimals);
            got.intel[mint] = cur;
          });
        }
      } catch (e) {
        chainNote = "the mint accounts could not be re-read on chain";
      }
    }

    var result = window.AutoCatDust.audit({ accounts: shownAccounts, intel: got.intel });
    var via = acc.via ? "accounts: " + acc.via : "accounts: unreadable";
    var srcs = got.sources.length ? "market: " + got.sources.join(" + ") : "market: no index answered";
    var scopeNote = omittedGroups.length
      ? " · audited the largest " + shownGroups.length + " of " + groups.length + " tokens (" + omittedGroups.length + " left out, " + omittedZero + " of them with a zero balance)"
      : "";
    if (omittedGroups.length) result.sum.allTokens = groups.length;
    if (auditOut) {
      var mainRows = result.rows.filter(function (r) { return !(r.dust && r.level !== "risk"); });
      var dustRows = result.rows.filter(function (r) { return r.dust && r.level !== "risk"; });
      var shownRows = mainRows.slice(0, 24);
      var dustLine = dustRows.length
        ? '<p class="wa-dust">🗑 ' + result.sum.dust + ' dust account' + (result.sum.dust === 1 ? "" : "s") +
          ' under $1' + (dustRows.length ? " (" + dustRows.slice(0, 4).map(function (r) {
            var s2 = String(r.symbol || "").replace(/^\$+/, "");
            return s2 ? "$" + s2 : String(r.mint).slice(0, 4) + "…";
          }).join(", ") + (dustRows.length > 4 ? " +" + (dustRows.length - 4) : "") + ")" : "") +
          ' · ' + result.sum.rentSol.toFixed(5) + ' SOL of rent locked</p>'
        : "";
      auditOut.innerHTML = '<div class="scan-card">' +
        '<div class="scan-head"><b>' + esc(short(addr)) + '</b><span class="wx-grade">' + result.sum.tokens + ' tokens</span></div>' +
        window.AutoCatDust.summaryHtml(result.sum) +
        '<div class="wa-list">' + shownRows.map(function (r) { return window.AutoCatDust.rowHtml(r); }).join("") + '</div>' +
        (mainRows.length > shownRows.length ? '<p class="wa-dust">+' + (mainRows.length - shownRows.length) + ' more priced tokens below the top ' + shownRows.length + '</p>' : "") +
        dustLine +
        '<div class="scan-cta">' +
          '<a href="https://solscan.io/account/' + esc(addr) + '" target="_blank" rel="noopener noreferrer">Solscan wallet</a>' +
          '<a href="' + BOT + '?text=' + encodeURIComponent("/wallet " + addr) + '" target="_blank" rel="noopener noreferrer">👁 /wallet in the bot</a>' +
        '</div>' +
        '<p class="scan-sub" style="margin-top:10px">' + esc(via) + ' · ' + esc(srcs) +
          (acc.note ? ' · ' + esc(acc.note) : "") + (chainNote ? ' · ' + esc(chainNote) : "") +
          ' · priced ' + result.sum.priced + ' of ' + result.sum.tokens + ' tokens' + esc(scopeNote) + '</p>' +
      '</div>';
    }
    setMsg(auditMsg, result.sum.tokens + " tokens · " + result.sum.risk + " at risk · " + result.sum.dust + " dust accounts · " + clock());
  }

  if (auditForm) {
    auditForm.addEventListener("submit", function (e) {
      e.preventDefault();
      auditWallet(auditInput ? auditInput.value : "");
    });
  }

  /* ================= 4. 📸 Save PNG Card ================= */
  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-png]") : null;
    if (!btn) return;
    var attr = btn.getAttribute("data-png");
    var kind = attr === "battle" ? "battle" : attr === "arena" ? "arena" : "scan";
    /* The arena card is built from the live portfolio the moment it is asked for. */
    if (kind === "arena" && window.AutoCatArena && window.AutoCatCard) {
      try { window.AutoCatCard.setArena(window.AutoCatArena.snapshot()); } catch (err) { /* the toast below says it */ }
    }
    if (!window.AutoCatCard || !window.AutoCatCard.has(kind)) {
      toast(kind === "arena" ? "The arena is still loading its first price — try again in a moment." : "Scan something first — the card follows the last result.");
      return;
    }
    /* One tap: the card saves, and X opens with the same numbers already written. */
    if (btn.hasAttribute("data-share-x") && window.AutoCatShareCore) {
      var core = window.AutoCatShareCore;
      var lang = window.AutoCatI18n ? window.AutoCatI18n.lang : "en";
      var payload = window.AutoCatCard.data(kind);
      var text = kind === "arena" ? core.arenaText(core.arenaLayout(payload, lang)) : core.scanText(payload);
      var win = window.open(core.intent(text), "_blank", "noopener,noreferrer");
      if (win && win.focus) win.focus();
    }
    btn.disabled = true;
    var ok = window.AutoCatCard.save(kind);
    setTimeout(function () { btn.disabled = false; }, 1200);
    if (!ok) toast("This browser could not draw the card — no file was saved.");
  });

  /* ================= boot ================= */
  setTimeout(loadGems, 1600);
  setInterval(loadGems, 180000);
  if (window.AutoCatLive) window.AutoCatLive.add("gems", loadGems, 90);
})();
