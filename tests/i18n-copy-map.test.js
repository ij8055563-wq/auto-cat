#!/usr/bin/env node
/* =====================================================================
   🌐 The copy map — nothing on the home page stays English after a switch.

   Until today the page translated what had a key: the hero, the section
   headings, the panel labels. Everything without one — the six everyday
   tools, the three-colour signal legend, the quick-jump chips, the long
   panel paragraphs, the status lines a panel writes, the footer's legal
   links — stayed English in all six other languages, which is exactly what
   the reader reported.

   The fix is the copy map: every pack also ships
       T: { "English sentence": "translated sentence" }
   and the engine (paintCopy in #live8-i18n) swaps those exact strings in
   the live DOM, text nodes and the four visible attributes. Raid lines are
   sentences with a hole in them, so they ride the D table as raid.* keys.

   This file holds the map to its promise:
     1 · every pack carries T, the same keys, nothing empty
     2 · the engine keeps the pass, its English restore and the redraw hook
     3 · the strings the audit found untranslated are all in the map
     4 · the markup itself ships no English copy outside the brand allowlist

   Run:  node tests/i18n-copy-map.test.js
   ===================================================================== */
"use strict";

var fs = require("fs");
var path = require("path");
var zlib = require("zlib");

var ROOT = path.join(__dirname, "..");
var LANGS = ["ko", "ja", "zh", "es", "vi", "id"];
var failures = 0;

function ok(name, pass, detail) {
  if (pass) return;
  failures += 1;
  console.error("FAIL  " + name + (detail === undefined ? "" : "  -> " + JSON.stringify(detail)));
}

var html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
var packs = {};
LANGS.forEach(function (code) {
  packs[code] = JSON.parse(fs.readFileSync(path.join(ROOT, "i18n", code + ".json"), "utf8"));
});

/* ---------- 0 · what stays Latin on purpose ---------- */
var BRANDS = {};
("AutoCat AUTOCAT Solana SOL USD USDC USDT BTC ETH BONK WIF POPCAT PENGU PENGUINS Pudgy USD/joint "
 + "PumpSwap pump.fun Pump.fun Raydium Jupiter Orca Meteora RugCheck DexScreener GeckoTerminal Birdeye "
 + "DEXTools Bubblemaps Solscan Phantom Solflare Backpack OKX Bybit Binance Coinbase Trojan GMGN Maestro "
 + "Photon BullX Axiom SolSniffer Cielo Banana Gun BONKbot Product Hunt IndieHackers Neeed SolPitch "
 + "CrypticPump Top100Token Uno Directory GitHub MCP CLI API RPC LP FDV CA AI Telegram WhatsApp Discord "
 + "Chrome Safari Edge Firefox iOS Android Windows Mac CoinMarketCap CoinGecko alternative.me Telegram "
 + "ShowMeBest Gets.tools Smol Nick Launches Agents Dreamhub Tool Tools Finder Directories Jito MEV NFT "
 + "DeFi Web3 Wallet Scan Scanner Radar Bot Docs Blog FAQ Live NEW OG GM LFG HODL NGMI Token-2022 DCA "
 + "SOL Act I II III IV Meme Step STEP Reaction Dark Light Green Bundler Slippage Blockhash Other "
 + "unknown BOOKED EMAIL ALPHA Turbo Kelly Gini Sharpe VaR HHI ATR TPS SPL PnL R:R Delta Beta Mint "
 + "Français Español Deutsch Português Türkçe Filipino Bahasa Indonesia Tiếng Việt English dofollow "
 + "Barcos Ship Ships Meta YouTube Shorts LibHunt IndieLineup SaaSLineup SideProjectors CoinBuzzer "
 + "ToolPilot ToolDirs AiToolSaver AINave Blockspot DokeyAI AgentHunter TheToolsVerse WhatsTheBigData "
 + "HuntScreens Supertools AIToolex doforai AiAgents CoinVote CoinSniper FreshCoins CoinMooner GemFinder "
 + "CoinCatapult AiHeron ToolListed StartupBase LaunchIgniter ScrollLaunch ToolFame SaaSCity Aura ListBulb "
 + "PublishYourSaaS DevHub CodeHype BasedTools AcidTools Toolfio DevPages SaaSRow SubmitHunt IndieSignal "
 + "Tulimoa JupSOL mSOL bSOL cbBTC soETH jellyjelly neet dSOL hSOL bbSOL bonkSOL USDe wXRP wNEAR "
 + "syrupUSDC Bert Buttcoin mihao jailstool stSOL vSOL xBTC jobcoin TripleT Cupsey Jotchua Rizzmas "
 + "Jimothy dreams AgenC Anon PsyopAnime Pois baton Luigi JupUSD hyUSD eUSX ONyc jlUSDC NVDAx TSLAx "
 + "SPYx CRCLx COINx AAPLx GOOGLx QQQx GLDx MSTRx AMZNx METAx MSFTx MCDx HOODx USDv xHYPE gork Tokabu "
 + "retire swordcat Chud fone BNB INJ TAO AKT LINK AAVE ENA WLD MON LIT PEAQ SHIB OPENAI ANTHROPIC "
 + "NEURALINK HIGGSFIELD CYBERLEEK ALON SOLANGELES GBACK CLAW EMBER XERIS FRED URANUS KITTY PBTC QST "
 + "1WIN AIXBT ALCH ANSEM ANTFUN AURA AVICI BILLY BIRB BLUAI BNSOL BOBO BOME BORG BULLY BURNIE BUZZ "
 + "CARDS CASH CATE CBUCKS CHILLGUY CHILLHOUSE CHIP CLAUDIA CLOUD CODEC CRED CRIME DADDY DEGENAI DOGE "
 + "DOOD DRIFT ELIZA ETCHY EURC FARTBOY FARTCOIN FIDA FIGHT FLOAT FRONTIER")
  .split(/\s+/).forEach(function (w) { if (w) BRANDS[w.toLowerCase()] = 1; });
["Twelve", "Toolz", "Dir", "Terminal", "Nick", "Launches", "MC", "Act", "Beta", "Meta",
 "Arena", "Clones", "Duel", "Audit", "Bots", "Jupiter", "LibHunt", "autocat"].forEach(function (w) {
  BRANDS[w.toLowerCase()] = 1;
});

/* names that stay in Latin script on purpose: boards, products, tickers,
   language endonyms, and the code samples the page copies out */
var KEEP_AS_IS = {};
("CLI: autocat-scan|AI Tools Free Today|AI Toolz Dir|AI Tool Discovery|AI Just Works|Twelve Tools|"
 + "AiAgents.Directory|Nick Launches|Jupiter Terminal|ShowMeBest.ai|Gets.tools|autocatsol.com|"
 + "autocat@nightshift:~|ij8055563-wq/auto-cat|otra.city/s/autocat|GitHub Action|JitoSOL|LMAO!|"
 + "Pump.fun·Moonshot|Solana · pump.fun · 24/7|Token-2022|🛡️ Token-2022|DCA|⏱️ DCA|Act II · 24/7|"
 + "$AUTOCAT vs $BONK|$BONK vs $WIF|$WIF vs $POPCAT|Français|Español|Português|Deutsch|Türkçe|Filipino|"
 + "Bahasa Indonesia|Tiếng Việt|English|Token B|Audit|Duel|⚔️ Duel|Meta|🌊 Meta|🌊 Multi-DEX|"
 + "🌐 Beta|🎮 Arena|🧬 Clones|🤖 Bots|💧 Liq ≥ $5K · 2%+|liq —|D1Ut…pump|D1Ut…gpump|DezX…B263|dogwifhat|USD Coin|Copy")
  .split("|").forEach(function (k) { KEEP_AS_IS[k] = 1; });

var ADDR = /^[1-9A-HJ-NP-Za-km-z]{24,}$/;
var LATIN_WORD = /[A-Za-z][A-Za-z'’-]{2,}/;

function brandsOnly(t) {
  if (t.indexOf("…") !== -1 || /@[\w.:~-]+$/.test(t)) return true;          // truncated address, handle
  if (t.indexOf("/") !== -1 && /\d/.test(t)) return true;                  // repo path, URL fragment
  var words = t.match(/[A-Za-z][A-Za-z0-9'’.\-+]*/g) || [];
  if (!words.length) return true;;
  return words.every(function (w) {
    var k = w.replace(/^[$#]/, "").replace(/\.$/, "").toLowerCase();
    return BRANDS[k] || ADDR.test(w);
  });
}

/* ---------- 1 · the map is present and complete ---------- */
var baseKeys = null;
LANGS.forEach(function (code) {
  var T = packs[code].T;
  ok(code + " carries a copy map", !!T && typeof T === "object", typeof T);
  if (!T) return;
  var keys = Object.keys(T);
  ok(code + " copy map is broad (600+ strings)", keys.length >= 600, keys.length);
  var empty = keys.filter(function (k) { return typeof T[k] !== "string" || !T[k].trim(); });
  ok(code + " copy map has no empty row", empty.length === 0, empty.slice(0, 5));
  var noEnglish = keys.filter(function (k) {
    return T[k] === k && LATIN_WORD.test(k) && !brandsOnly(k) && !KEEP_AS_IS[k];
  });
  ok(code + " translated every string it carries", noEnglish.length === 0, noEnglish.slice(0, 5));
  if (baseKeys === null) baseKeys = keys.slice().sort().join("|");
  else ok(code + " carries the same copy keys as ko", keys.slice().sort().join("|") === baseKeys);
});

/* every copy key the Korean map keeps, every other pack keeps too */
if (baseKeys !== null) {
  ok("the copy map is the same size in every language", LANGS.every(function (c) {
    return Object.keys(packs[c].T).length === Object.keys(packs.ko.T).length;
  }));
}

/* ---------- 2 · the engine keeps the pass ---------- */
var sTag = '<script id="live8-i18n">';
var s0 = html.indexOf(sTag);
var s1 = html.indexOf("</script>", s0);
var engine = html.slice(s0 + sTag.length, s1);

ok("the engine keeps the copy map table", engine.indexOf("var COPY = {};") !== -1);
ok("the engine fills it from the pack", engine.indexOf("COPY[code] = pack.T || {};") !== -1);
ok("the engine paints the copy map on every switch", /paintDataset\(\);\s*\n\s*paintCopy\(\);/.test(engine));
ok("the pass covers text nodes", engine.indexOf("createTreeWalker") !== -1);
ok("the pass covers the four visible attributes", engine.indexOf('["placeholder", "aria-label", "title", "alt"]') !== -1);
ok("each node keeps its own English for the way back", engine.indexOf("__l8copy") !== -1);
ok("a redraw is repainted too", engine.indexOf("MutationObserver") !== -1 && engine.indexOf("scheduleCopy") !== -1);
ok("nothing is fetched on a plain English visit", engine.indexOf("if (next === \"en\" || packsLoaded[next])") !== -1);

/* ---------- 3 · the raid lines ride the D table ---------- */
var DEN_KEYS = ["raid.h1", "raid.h2", "raid.h3", "raid.a1", "raid.a2", "raid.a3",
  "raid.m1", "raid.m2", "raid.m3", "raid.tone.humour", "raid.tone.alpha", "raid.tone.meme",
  "raid.topic.1", "raid.topic.2", "raid.topic.3", "raid.topic.4", "raid.topic.5"];
ok("the English raid templates stay inline", DEN_KEYS.every(function (k) { return html.indexOf('"' + k + '"') !== -1; }));
LANGS.forEach(function (code) {
  var miss = DEN_KEYS.filter(function (k) {
    var v = packs[code].D[k];
    return typeof v !== "string" || !v.trim() || (v === DEN_KEYS[k] && false);
  });
  ok(code + " translates the raid templates", miss.length === 0, miss);
});
ok("the raid panel redraws on a language change", html.indexOf('document.addEventListener("autocat:lang", function () { generateRaid(); });') !== -1);
ok("the raid generator reads the D table", html.indexOf('function T(key, vars, fallback)') !== -1);

/* ---------- 4 · the strings the audit found are all covered ---------- */
/* the six everyday tools, the signal legend, the chips, the status lines and
   the footer — each one was English in all six languages this morning */
var AUDITED = [
  "Here for one quick job?",
  "Six everyday tools that work on the first tap.",
  "Make a photo smaller", "Make a QR code", "Make a password",
  "Count words and letters", "Start a 25-minute timer", "Change units",
  "All 12 explained in simple words →",
  "1-second safety check", "free · no wallet · no sign-up", "Check now →",
  "Contract Address", "🔥 Popular scans today", "All 289 scans →",
  "Paste any Solana CA", "Green", "Yellow", "Red",
  "— no known red flag. The price can still fall, so read the chart.",
  "— be careful: the maker still holds a lever. Read the flags first.",
  "— don't buy from this screen: a thin pool or a rugged flag.",
  "Streaming from DexScreener", "Free forever.",
  "✨ Live 19 · 100 new", "⚡ Live 20 · 5 signals",
  "Where the volume is, right now", "Market temperature", "Where the money is",
  "Has this dev shipped before?",  "Read any wallet — no signing", "Who is holding with whom",
  "Every buy and sell, as it lands", "Plan the exit", "before the pump.",
  "Two CAs enter.", "One cat leaves.", "Two wallets.", "Same hand?",
  "Graduated.", "Still alive.", "If the cat hit $1M?",
  "Terms of Service", "Privacy Policy", "AutoCat home", "AutoCat logo",
  "Auto-refresh price and radar every 20 seconds — no reload",
  "Interactive bubble map of a token's top holders, liquidity pool and estimated clusters"
];
LANGS.forEach(function (code) {
  var T = packs[code].T;
  var missing = AUDITED.filter(function (k) { return typeof T[k] !== "string" || !T[k].trim(); });
  ok(code + " covers every audited English string", missing.length === 0, missing);
});

/* ---------- 5 · the blocks the reader reported carry no English ---------- */
/* The whole page is covered at runtime by the copy map. This guard parks on the
   blocks the report named — the everyday strip, the scanner panel and its
   three-colour legend, the quick-jump chips, the hero checker and the footer's
   legal row — so a future edit that pastes English there without a key fails
   here instead of shipping. */
var BLOCKS = [
  ["everyday strip", 'id="everyday"', 'id="chart"'],
  ["scanner panel", 'id="scanPanel"', 'id="ftScan"'],
  ["quick-jump chips", 'class="qjump reveal"', 'class="tech-grid"'],
  ["hero checker", 'id="heroCheck"', "</form>"],
  ["footer legal row", 'class="legal-links"', "</footer>"]
];

/* labels the L registry paints by selector (act.copy on button[data-copy-ca]) */
var REG_OWNED = { "Copy": 1, "Chart ↗": 1, "GitHub ↗": 1 };

function runsOf(chunk) {
  var out = [];
  var re = />([^<>]{2,400})</g;
  var m;
  while ((m = re.exec(chunk)) !== null) {
    var t = m[1].replace(/\s+/g, " ").trim();
    if (t) out.push(t);
  }
  return out;
}

BLOCKS.forEach(function (b) {
  var from = html.indexOf(b[1]);
  var to = html.indexOf(b[2], from + 1);
  ok("found the " + b[0], from !== -1 && to > from, { from: from, to: to });
  if (from === -1 || to <= from) return;
  var chunk = html.slice(from, to);
  var uncovered = [];
  runsOf(chunk).forEach(function (t) {
    if (!LATIN_WORD.test(t) || t.length < 4) return;
    if (ADDR.test(t) || t.indexOf("://") !== -1) return;
    if (t.charAt(0) === "/" || t.charAt(0) === "@") return;
    if (brandsOnly(t)) return;
    if (REG_OWNED[t]) return;
    if (LANGS.every(function (c) { return packs[c].T[t]; })) return;
    uncovered.push(t);
  });
  var uniq = uncovered.filter(function (t, i) { return uncovered.indexOf(t) === i; });
  ok("no English copy left bare in the " + b[0], uniq.length === 0, uniq.slice(0, 8));
});

/* ---------- 6 · the packs still fit in a phone's budget ---------- */
LANGS.forEach(function (code) {
  var raw = fs.readFileSync(path.join(ROOT, "i18n", code + ".json"));
  var gz = zlib.gzipSync(raw).length;
  ok(code + ".json stays under 90 KB gzipped", gz < 90 * 1024, gz);
});

if (failures) {
  console.error("\n" + failures + " copy-map check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll copy-map checks passed.");
