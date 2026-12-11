#!/usr/bin/env node
/* =====================================================================
   tests/scan-ca-deeplink.test.js

   The /scan/ hub is a grid of 289 token pages and has no scanner of its
   own; the terminal at / does. A mint pasted into a link — ?ca= from the
   site's own share cards and the bookmarklet, ?mint= from anything that
   names the parameter after what it found — used to land on the grid and
   die there. Since 2026-12-12 the hub's own <head> carries one small
   block that hands a valid address to /?ca= before the first paint.

   What this file holds down, because the block is four lines and the
   next rebuild of tools/build-scan-pages.js could drop it quietly:

     1. The block is on the hub exactly once, is written by the builder
        (so a rebuild keeps it), and no token page carries it.
     2. It is the same base58 test the terminal uses — a ?ca= the hub
        accepts is a ?ca= the terminal accepts, and one it rejects is
        left alone on the hub rather than redirected into an error.
     3. It reads ?ca= and ?mint=, prefers ?ca= when both are present.
     4. The handoff is a same-origin path that starts "/?ca=" — never a
        protocol-relative "//host" or an absolute URL a query could turn
        into an open redirect — and the value is percent-encoded.
     5. The hash is carried over, because the terminal answers deep links
        that live in the fragment too (#whale-cluster).
     6. It uses location.replace, not an assigned href: a reader who came
        from a share link does not get a back button that bounces.

   The block is cut out of the served hub and run against a fake
   location here, so the checks are the behaviour, not the source text.

   Run:  node tests/scan-ca-deeplink.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");

/* the mints the rest of the site deep-links to, so a real one is used */
const BONK = "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263";
const WIF = "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm";
const AUTOCAT = "D1UtZkqwNgo6nXzrxWqZAy3PSF64BsQE8hfbvH6gpump";

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("ok   " + name); }
  else { fail++; console.log("FAIL " + name + (extra === undefined ? "" : " — " + JSON.stringify(extra).slice(0, 300))); }
}

const hub = read("scan/index.html");
const builder = read("tools/build-scan-pages.js");
const home = read("index.html");

/* ---- 1. the block is where it should be, and only there ---- */
const BLOCK = /\/\* hub \?ca= handoff \*\/[\s\S]*?<\/script>/;
const found = hub.match(new RegExp(BLOCK.source, "g")) || [];
ok("the hub carries the ?ca= handoff block exactly once", found.length === 1, found.length);

const head = hub.slice(0, hub.indexOf("</head>"));
ok("the block sits inside <head>, before anything paints",
  head.indexOf("hub ?ca= handoff") !== -1 && head.indexOf("hub ?ca= handoff") > head.indexOf("<title>"));
ok("the builder writes the block, so a rebuild cannot drop it",
  builder.indexOf("hub ?ca= handoff") !== -1 && builder.indexOf('location.replace("/?ca="') !== -1);

/* no token page needs the handoff: every one of them is already the answer */
const tokenPages = fs.readdirSync(path.join(ROOT, "scan")).filter(f => f.endsWith(".html") && f !== "index.html");
const withBlock = tokenPages.filter(f => read("scan/" + f).indexOf("hub ?ca= handoff") !== -1);
ok("none of the " + tokenPages.length + " token pages carries the block", withBlock.length === 0, withBlock.slice(0, 5));

/* ---- the block itself, run against a fake location ---- */
const source = (hub.match(BLOCK) || [""])[0].replace(/<\/script>\s*$/, "");
ok("the block was extracted for execution", source.length > 120, source.length);

function run(search, hash, opts) {
  opts = opts || {};
  const calls = { replace: [], assigned: [] };
  const location = {
    search: search,
    hash: hash || "",
    get href() { return "https://autocatsol.com/scan/" + search + (hash || ""); },
    set href(v) { calls.assigned.push(v); },
    replace(v) { calls.replace.push(v); }
  };
  const savedUSP = globalThis.URLSearchParams;
  if (opts.noURLSearchParams) globalThis.URLSearchParams = function () { throw new Error("not supported"); };
  try {
    new Function("location", source)(location);
  } finally {
    globalThis.URLSearchParams = savedUSP;
  }
  return calls;
}

let r = run("?ca=" + BONK);
ok("?ca=<BONK> hands off to /?ca=<BONK>", r.replace.length === 1 && r.replace[0] === "/?ca=" + BONK, r.replace);
ok("the handoff does not assign location.href (no history entry)", r.assigned.length === 0, r.assigned);

r = run("?mint=" + WIF);
ok("?mint= is the same handoff", r.replace.length === 1 && r.replace[0] === "/?ca=" + WIF, r.replace);

r = run("?ca=" + BONK + "&mint=" + WIF);
ok("?ca= wins when both are present", r.replace.length === 1 && r.replace[0] === "/?ca=" + BONK, r.replace);

r = run("?utm_source=x&ca=" + AUTOCAT + "&utm_medium=y");
ok("other query keys are dropped, not forwarded", r.replace.length === 1 && r.replace[0] === "/?ca=" + AUTOCAT, r.replace);

r = run("?ca=" + BONK, "#whale-cluster");
ok("the fragment is carried over", r.replace.length === 1 && r.replace[0] === "/?ca=" + BONK + "#whale-cluster", r.replace);

r = run("?ca=%20%20" + BONK + "%20");
ok("surrounding whitespace is trimmed before the check", r.replace.length === 1 && r.replace[0] === "/?ca=" + BONK, r.replace);

/* ---- 4. the target is a path on this origin, and it is encoded ---- */
const targets = [run("?ca=" + BONK).replace[0] || "", run("?mint=" + WIF).replace[0] || ""];
ok("every target starts '/?ca=' and is not protocol-relative",
  targets.every(t => t.startsWith("/?ca=") && !t.startsWith("//")), targets);
ok("the value is percent-encoded (encodeURIComponent, not raw concatenation)",
  source.indexOf("encodeURIComponent(ca)") !== -1 && source.indexOf("/?ca=\" + ca") === -1);
ok("the block never writes query text into the document",
  !/innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(/.test(source));

/* ---- 2. what the hub refuses, the terminal refuses too ---- */
const HOME_TEST = home.match(/var BASE58 = (\/\^\[1-9A-HJ-NP-Za-km-z\]\{32,44\}\$\/);/);
ok("the terminal still declares the same base58 rule", !!HOME_TEST, HOME_TEST && HOME_TEST[1]);
ok("the hub uses the identical rule", source.indexOf(HOME_TEST ? HOME_TEST[1] : "\u0000") !== -1);

ok("the fixtures are real base58 addresses the site links to",
  [BONK, WIF, AUTOCAT].every(a => /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a)),
  [BONK.length, WIF.length, AUTOCAT.length]);

const bad = [
  ["", "no value"],
  ["?ca=", "empty ca"],
  ["?ca=bonk", "a ticker, not an address"],
  ["?ca=" + BONK.slice(0, 31), "31 characters"],
  ["?ca=" + BONK + "A", "45 characters"],
  ["?ca=" + BONK.replace(/B/, "0"), "a 0, which base58 excludes"],
  ["?ca=" + BONK.replace(/B/, "O"), "an O, which base58 excludes"],
  ["?ca=" + BONK.replace(/B/, "l"), "an l, which base58 excludes"],
  ["?ca=//evil.example/x", "a protocol-relative host"],
  ["?ca=https%3A%2F%2Fevil.example", "an absolute URL"],
  ["?ca=%3Cscript%3Ealert(1)%3C%2Fscript%3E", "markup"],
  ["?utm_source=x", "no address at all"]
];
const redirected = bad.filter(([q]) => run(q).replace.length !== 0).map(([q]) => q);
ok("nothing that is not a 32-44 character base58 address is redirected", redirected.length === 0, redirected);

/* ---- 5. the block survives a browser without URLSearchParams ---- */
r = run("?ca=" + BONK, "", { noURLSearchParams: true });
ok("a browser where URLSearchParams throws leaves the hub alone", r.replace.length === 0, r.replace);

/* ---- 6. the hub is still a hub ---- */
ok("the hub still offers the terminal door", hub.indexOf('class="all" href="/"') !== -1);
ok("the hub is still self-canonical (the query never becomes a second page)",
  hub.indexOf('<link rel="canonical" href="https://autocatsol.com/scan/">') !== -1);
ok("the hub still holds all 289 cards", (hub.match(/class="hub-card"/g) || []).length === 289,
  (hub.match(/class="hub-card"/g) || []).length);
ok("the page tells a reader what it does not do (no scanner here)", hub.indexOf("Scan your own CA") !== -1);

console.log("\n" + pass + " passed, " + fail + " failed");
if (fail) process.exit(1);
