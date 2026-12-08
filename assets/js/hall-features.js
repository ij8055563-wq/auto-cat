/* =====================================================================
   AutoCat — HALL.

   This file used to sit inline in index.html. On 2026-12-08 it moved out
   so a phone paints the first screen without parsing it: the page loads
   it when its section comes near the viewport (see the LAZY DESKS loader
   at the end of index.html). The code below is unchanged.
   ===================================================================== */
/* =====================================================================
   Weekly Arena Hall of Fame — reads and writes the free leaderboard API
   (Cloudflare Worker: GET/POST /api/leaderboard). If that API is not
   answering, the board falls back to the house seed and the X proof flow,
   so the page never breaks and never shows a fake rank.
   ===================================================================== */
(function () {
  "use strict";

  var API = "https://autocat-tg-bot.ij8055563.workers.dev/api/leaderboard";
  var SITE = "https://autocatsol.com";
  var INTENT = "https://twitter.com/intent/tweet";
  var SEED = [
    { rank: 1, nickname: "AutoCat (house seed)", equity: 12480, roiPct: 24.8, seed: true },
    { rank: 2, nickname: "NightShift (house seed)", equity: 10950, roiPct: 9.5, seed: true },
    { rank: 3, nickname: "WhaleCat (house seed)", equity: 10120, roiPct: 1.2, seed: true }
  ];

  var list = document.getElementById("hofList");
  if (!list) return;
  var live = document.getElementById("hofLive");
  var foot = document.getElementById("hofFoot");
  var nameIn = document.getElementById("hofName");
  var submit = document.getElementById("hofSubmit");
  var msg = document.getElementById("hofMsg");
  var me = document.getElementById("hofMe");
  var tweet = document.getElementById("hofTweet");
  var seeds = SEED;
  var busy = false;

  function money(n, d) {
    var v = Number(n);
    if (!isFinite(v)) return "—";
    return "$" + v.toLocaleString("en-US", { minimumFractionDigits: d == null ? 2 : d, maximumFractionDigits: d == null ? 2 : d });
  }
  function pct(n) {
    var v = Number(n) || 0;
    return (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(1) + "%";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function medal(r) {
    return r === 1 ? "🥇" : r === 2 ? "🥈" : r === 3 ? "🥉" : String(r);
  }
  function snap() {
    try {
      return window.AutoCatArena ? window.AutoCatArena.snapshot() : null;
    } catch (e) {
      return null;
    }
  }

  function row(e) {
    var roi = Number(e.roiPct) || 0;
    return (
      '<div class="hof-row' + (e.seed ? " is-seed" : "") + (e.rank <= 3 ? " is-top" : "") + '" role="listitem">' +
      '<span class="hof-rank">' + medal(e.rank) + "</span>" +
      '<span class="hof-name">' + esc(e.nickname) + (e.seed ? " <em>house seed</em>" : "") + "</span>" +
      '<span class="hof-eq">' + money(e.equity, 0) + "</span>" +
      '<span class="hof-roi ' + (roi >= 0 ? "up" : "down") + '">' + pct(roi) + "</span>" +
      "</div>"
    );
  }

  function paint(entries, seedList, note) {
    var html = "";
    var top = seedList && seedList.length ? seedList : seeds;
    if (entries && entries.length) {
      html += entries.map(row).join("");
      if (top.length) html += '<div class="hof-sep">House seed to beat · ' + money(top[0].equity, 0) + " (" + pct(top[0].roiPct) + ")</div>";
    } else {
      html += top.map(row).join("");
      html += '<p class="hof-empty">No player has posted yet — the top house seed is the number to beat. Play a round above and take the slot.</p>';
    }
    /* role="list" only while the rows are there: an empty list is an audit
       failure, and the rows themselves carry role="listitem" */
    list.setAttribute("role", "list");
    list.innerHTML = html;
    if (note) foot.textContent = note;
  }

  function setMsg(text, kind) {
    msg.textContent = text;
    msg.className = "hof-msg" + (kind ? " " + kind : "");
  }

  function tweetUrl() {
    var s = snap();
    var nick = (nameIn.value || "").trim();
    var body;
    if (s) {
      body =
        "I turned $" + Number(s.start).toLocaleString("en-US") + " into " + money(s.equity, 0) + " (" + pct(s.roiPct) + ") in the AutoCat Paper Trading Arena 🐱" +
        (nick ? " — " + nick + " on the weekly board." : "") +
        " @autocat_ai Hall of Fame: " + SITE + "/#arena #AUTOCAT #Solana";
    } else {
      body = "Trading the AutoCat Paper Trading Arena — $10,000 virtual, live BTC / SOL / $AUTOCAT prices, zero risk 🐱 @autocat_ai " + SITE + "/#arena #AUTOCAT #Solana";
    }
    return INTENT + "?text=" + encodeURIComponent(body);
  }

  function paintMe() {
    var s = snap();
    if (!s) {
      me.textContent = "Your arena run: open the arena above to start";
    } else {
      me.innerHTML = "Your arena run: <b>" + money(s.equity, 0) + "</b> · " + pct(s.roiPct);
    }
    tweet.href = tweetUrl();
  }

  function load() {
    var ctl = new AbortController();
    var timer = setTimeout(function () { ctl.abort(); }, 7000);
    fetch(API, { headers: { accept: "application/json" }, signal: ctl.signal })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (d) {
        clearTimeout(timer);
        // An old/unrouted worker still answers {ok:true}; only a real board has arrays.
        if (!d || d.ok !== true || !Array.isArray(d.entries)) throw new Error("bad board");
        seeds = Array.isArray(d.seed) && d.seed.length ? d.seed : seeds;
        var n = d.entries.length;
        paint(d.entries, seeds, "House seed rides beside the board — a real player is ranked only against real players.");
        live.className = "hof-live";
        live.textContent = "live · " + n + (n === 1 ? " player" : " players") + " this week";
      })
      .catch(function () {
        clearTimeout(timer);
        paint([], seeds, "The live board is warming up. Post your rank proof on X and this week's top runs are added by hand.");
        live.className = "hof-live err";
        live.textContent = "live board offline · X proof only";
      });
  }

  submit.addEventListener("click", function () {
    if (busy) return;
    var s = snap();
    var nick = (nameIn.value || "").trim();
    if (!s) {
      setMsg("Play one trade in the arena above first — your return comes straight from there.", "err");
      return;
    }
    if (nick.length < 2) {
      setMsg("Pick a nickname with at least 2 characters.", "err");
      nameIn.focus();
      return;
    }
    busy = true;
    submit.disabled = true;
    setMsg("Saving your run…");
    fetch(API, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ nickname: nick, equity: s.equity, roiPct: s.roiPct })
    })
      .then(function (res) {
        return res.json().then(function (d) {
          if (!res.ok || !d || d.ok !== true || !Array.isArray(d.entries) || !d.me) throw new Error((d && d.error) || "HTTP " + res.status);
          return d;
        });
      })
      .then(function (d) {
        seeds = d.seed && d.seed.length ? d.seed : seeds;
        paint(d.entries || [], seeds);
        live.className = "hof-live";
        live.textContent = "live · just updated";
        if (d.kept) setMsg("Your best score for this week was already higher — we kept that one.", "ok");
        else setMsg("Saved! You are #" + (d.me ? d.me.rank : "—") + " on this week's board. Post the receipt on X for the shoutout.", "ok");
        tweet.href = tweetUrl();
      })
      .catch(function (err) {
        setMsg("The live board did not answer (" + err.message + "). Post your rank proof on X instead — that still counts for this week's Hall of Fame.", "err");
      })
      .finally(function () {
        busy = false;
        submit.disabled = false;
      });
  });

  nameIn.addEventListener("input", function () { tweet.href = tweetUrl(); });

  paint([], seeds);
  paintMe();
  load();
  setInterval(paintMe, 15000);
  setInterval(function () { if (!document.hidden) load(); }, 90000);
})();
